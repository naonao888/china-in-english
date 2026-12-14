/**
 * Static checks for the native WeChat mini program in ./miniprogram.
 * Usage: node scripts/validate.js
 * No dependencies, no network. Exits with code 1 when a check fails.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', 'miniprogram');
const errors = [];
const notes = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root).map((f) => path.relative(root, f).replace(/\\/g, '/'));

// 1. Strict JSON
files.filter((f) => f.endsWith('.json')).forEach((f) => {
  try {
    JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
    notes.push('JSON ok: ' + f);
  } catch (e) {
    errors.push('Invalid JSON in ' + f + ': ' + e.message);
  }
});

const appConfig = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
if (!appConfig.pages || appConfig.pages.length === 0) errors.push('app.json.pages must not be empty');
if (appConfig.lazyCodeLoading !== 'requiredComponents') errors.push('app.json must keep lazyCodeLoading');
if (JSON.parse(fs.readFileSync(path.join(root, 'project.config.json'), 'utf8')).miniprogramRoot !== './') {
  errors.push('project.config.json miniprogramRoot must point at the source root');
}
if (appConfig.pages[0] !== 'pages/map/map') errors.push('The journey map must be the launch page');
if (appConfig.tabBar && appConfig.tabBar.list) {
  appConfig.tabBar.list.forEach((item) => {
    if (appConfig.pages.indexOf(item.pagePath) === -1) errors.push('tabBar page missing: ' + item.pagePath);
    if (item.iconPath && !fs.existsSync(path.join(root, item.iconPath))) errors.push('missing icon: ' + item.iconPath);
  });
}

// 2. Every declared page has all four files
appConfig.pages.forEach((p) => {
  ['.wxml', '.js', '.json', '.wxss'].forEach((ext) => {
    if (files.indexOf(p + ext) === -1) errors.push('Missing page file: ' + p + ext);
  });
});

// 3. WXML / WXSS / JS rules
files.forEach((f) => {
  const text = fs.readFileSync(path.join(root, f), 'utf8');
  if (f.endsWith('.wxml')) {
    if (/<div|<span|<p>|<a\s|<img|<button\s[^>]*onclick/i.test(text)) errors.push('HTML tag in ' + f);
    if (/\?\?|\?\.|=>/.test(text)) errors.push('Unsupported WXML operator in ' + f);
    (text.match(/\b(src|include|import)\s*=\s*"([^"]+)"/g) || []).forEach((m) => {
      const rel = m.match(/"([^"]+)"\s*$/);
      if (rel && rel[1].startsWith('.') && !fs.existsSync(path.resolve(path.dirname(path.join(root, f)), rel[1]))) {
        errors.push('Broken local reference in ' + f + ': ' + rel[1]);
      }
    });
  }
  if (f.endsWith('.wxss') && /background-image\s*:\s*url\(/.test(text)) {
    errors.push('Local image used as WXSS background in ' + f);
  }
  if (f.endsWith('.js')) {
    if (/\b(document|window|localStorage|fetch)\s*\./.test(text)) errors.push('Browser API in ' + f);
  }
});

// 4. Content sanity
const content = require(path.join(root, 'data', 'places.js'));
if (content.places.length < 10) errors.push('Expected at least 10 places');
content.places.forEach((p) => {
  ['id', 'name', 'cn', 'region', 'tagline', 'emoji', 'color', 'hero', 'culture', 'fact'].forEach((k) => {
    if (!p[k]) errors.push('Place ' + p.id + ' missing field ' + k);
  });
  if (!Array.isArray(p.intro) || p.intro.length < 2) errors.push('Place ' + p.id + ' needs 2 intro paragraphs');
  if (!Array.isArray(p.highlights) || p.highlights.length < 3) errors.push('Place ' + p.id + ' needs 3 highlights');
  if (!Array.isArray(p.words) || p.words.length < 4) errors.push('Place ' + p.id + ' needs 4 key words');
});
content.quiz.forEach((q, i) => {
  if (!q.options || q.options.length !== 4 || q.answer < 0 || q.answer > 3) errors.push('Bad quiz question ' + i);
});
notes.push('Content ok: ' + content.places.length + ' places, ' + content.quiz.length + ' quiz questions, ' + content.regions.length + ' region filters');

// 4b. Exploration map + double-tap glossary
const explore = require(path.join(root, 'data', 'explore.js'));
const placeIds = content.places.map((p) => p.id);
explore.MAP.points.forEach((point) => {
  if (placeIds.indexOf(point.id) === -1) errors.push('Map node has no place: ' + point.id);
  if (point.x < 0 || point.x > 100 || point.y < 0 || point.y > 100) errors.push('Map node out of board: ' + point.id);
});
if (explore.MAP.points.length !== content.places.length) errors.push('Every place needs a map node');
if (explore.MAP.routes.length < 10) errors.push('Expected a connected journey map');
const uniqueWords = [...new Set(content.places.flatMap((p) => p.words.map((w) => w.en.toLowerCase())))];
uniqueWords.forEach((word) => {
  if (!explore.lookup(explore.normalize(word.split(' ')[0]))) errors.push('Glossary missing key word: ' + word);
});
explore.GLOSSARY.forEach((entry) => {
  ['en', 'cn', 'note', 'tag', 'topic'].forEach((k) => {
    if (!entry[k]) errors.push('Glossary entry ' + entry.en + ' missing ' + k);
  });
});
const sample = content.places[0].intro[0];
const tokens = explore.tokenize(sample, 'check');
if (tokens.map((t) => t.t).join('') !== sample) errors.push('Tokenizing loses original text');
if (new Set(tokens.map((t) => t.k)).size !== tokens.length) errors.push('Token keys must be unique for double-tap');
if (!explore.lookup('pagodas') || !explore.lookup('"gardens,"')) errors.push('Word-form lookup failed');
const detailWxml = fs.readFileSync(path.join(root, 'pages', 'detail', 'detail.wxml'), 'utf8');
if (!/onTokenTap/.test(detailWxml) || !/lookup-mask/.test(detailWxml)) errors.push('Detail page lost the double-tap lookup overlay');
notes.push('Explore ok: ' + explore.MAP.points.length + ' nodes, ' + explore.MAP.routes.length + ' routes, ' + explore.GLOSSARY.length + ' glossary entries, ' + uniqueWords.length + ' key words covered');

// 5. JS syntax
files.filter((f) => f.endsWith('.js')).forEach((f) => {
  try {
    new (require('vm').Script)(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
    notes.push('Syntax ok: ' + f);
  } catch (e) {
    errors.push('Syntax error in ' + f + ': ' + e.message);
  }
});

if (errors.length) {
  console.error('FAILED (' + errors.length + ')');
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('All static checks passed. ' + notes.length + ' files/items checked.');
console.log(notes.filter((n) => n.startsWith('Content')).join('\n'));
