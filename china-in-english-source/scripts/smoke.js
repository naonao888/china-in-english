/**
 * Headless behaviour test for the mini program pages.
 * Mocks the wx/Page runtime, then exercises the journey map, chapter
 * navigation and the double-tap word lookup. No dependencies, no network.
 * Usage: node scripts/smoke.js
 */
const path = require('path');
const assert = require('assert');

const storage = {};
const navigation = [];

global.wx = {
  getStorageSync: (key) => storage[key],
  setStorageSync: (key, value) => { storage[key] = value; },
  setNavigationBarTitle: () => {},
  pageScrollTo: () => {},
  showToast: () => {},
  navigateTo: (opts) => navigation.push(opts.url),
  redirectTo: (opts) => navigation.push(opts.url),
  reLaunch: (opts) => navigation.push(opts.url),
};

let captured = null;
global.Page = (config) => { captured = config; };

function loadPage(file) {
  captured = null;
  delete require.cache[require.resolve(file)];
  require(file);
  assert(captured, 'Page() was not called by ' + file);
  const page = Object.assign({}, captured);
  page.data = JSON.parse(JSON.stringify(captured.data || {}));
  page.setData = function (patch) { Object.assign(this.data, patch); };
  return page;
}

const root = path.resolve(__dirname, '..', 'miniprogram', 'pages');

// --- Journey map ---------------------------------------------------------
const map = loadPage(path.join(root, 'map', 'map.js'));
map.onLoad();
map.refresh();
assert.strictEqual(map.data.viewState, 'ready');
assert.strictEqual(map.data.points.length, 12);
assert.strictEqual(map.data.routes.length, 14);
assert.strictEqual(map.data.points.filter((p) => p.explored).length, 0);
map.onNodeTap({ currentTarget: { dataset: { id: 'beijing' } } });
assert.strictEqual(map.data.selected.id, 'beijing');
map.openDetail();
assert(navigation[navigation.length - 1].endsWith('id=beijing'), 'node should open the city');
map.closePreview();
map.startExplore();
assert.strictEqual(map.data.selected.name, 'Beijing', 'start exploring suggests the first unvisited city');
console.log('map ok: 12 nodes, 14 routes, node selection + start exploring');

// --- City chapters -------------------------------------------------------
const detail = loadPage(path.join(root, 'detail', 'detail.js'));
detail.onLoad({ id: 'beijing' });
assert.strictEqual(detail.data.viewState, 'ready');
assert.strictEqual(detail.data.chapterCount, 5);
assert.strictEqual(detail.data.chapter.title, 'First Look');
assert(detail.data.chapter.blocks.length >= 2, 'first chapter has paragraphs');
const tokens = detail.data.chapter.blocks[0].tokens;
assert(tokens.some((t) => t.known), 'some words should be marked as look-up-able');
assert.strictEqual(tokens.map((t) => t.t).join(''), require(path.resolve(__dirname, '..', 'miniprogram', 'data', 'places.js')).places[0].intro[0]);
console.log('chapters ok: 5 chapters, ' + tokens.length + ' tappable tokens in chapter 1');

// --- Double-tap lookup ---------------------------------------------------
const known = tokens.filter((t) => t.known)[0];
const event = { currentTarget: { dataset: { key: known.k, word: known.w, ci: 0 } } };
detail.onTokenTap(event);
assert.strictEqual(detail.data.lookup, null, 'single tap must not open the overlay');
detail.onTokenTap(event);
assert(detail.data.lookup, 'double tap opens the lookup overlay');
assert.strictEqual(detail.data.lookup.en, detail.data.lookup.en.toLowerCase());
assert(detail.data.lookup.note.length > 10, 'culture note is present');
assert(detail.data.lookup.context.length > 20, 'context sentence is present');
assert.strictEqual(detail.data.lookupCount, 1);
detail.onWordChipTap({ currentTarget: { dataset: { word: 'calligraphy' } } });
assert.strictEqual(detail.data.lookup.cn, '书法');
detail.closeLookup();
assert.strictEqual(detail.data.lookup, null);
console.log('double-tap ok: single tap ignored, "' + known.w + '" -> ' + detail.data.lookupCount + ' lookups, culture note + context');

// --- Chapter navigation + completion ------------------------------------
detail.nextChapter();
assert.strictEqual(detail.data.chapter.title, 'City Story');
detail.nextChapter();
detail.nextChapter();
detail.nextChapter();
assert.strictEqual(detail.data.chapterNo, 5);
assert.strictEqual(storage.cie_chapters.beijing, 4, 'progress is saved locally');
detail.nextChapter();
assert.strictEqual(detail.data.completed, true);
assert(storage.cie_explored.indexOf('beijing') !== -1, 'city marked as explored');
assert(detail.data.nextPlace, 'a next stop is suggested');
detail.exploreNext();
assert(navigation[navigation.length - 1].endsWith('id=' + detail.data.nextPlace.id));
map.refresh();
assert.strictEqual(map.data.exploredCount, 1, 'map reflects exploration progress');
console.log('completion ok: progress saved, city explored, map progress updated');

console.log('All smoke checks passed.');
