/**
 * Headless behaviour test for the web edition (no browser / no jsdom).
 * Mocks just enough DOM to exercise the journey map, city guide rendering and
 * the double-tap word lookup. Usage: node scripts/smoke-web.js
 */
const assert = require('assert');
const path = require('path');

class El {
  constructor(id) {
    this.id = id;
    this.innerHTML = '';
    this.textContent = '';
    this.hidden = false;
    this.style = {};
    this.dataset = {};
    this.handlers = {};
    this.classList = { toggle() {}, add() {}, remove() {} };
  }
  addEventListener(type, fn) { (this.handlers[type] = this.handlers[type] || []).push(fn); }
  fire(type, event) { (this.handlers[type] || []).forEach((fn) => fn(event || { target: this })); }
  querySelectorAll() { return []; }
  scrollIntoView() {}
  closest() { return null; }
}

const els = {};
global.document = {
  querySelector(sel) {
    const id = sel.replace('#', '');
    if (!els[id]) { els[id] = new El(id); }
    return els[id];
  },
  querySelectorAll() { return []; },
  addEventListener() {},
  body: { style: {} }
};

const mem = {};
global.localStorage = {
  getItem: (k) => (k in mem ? mem[k] : null),
  setItem: (k, v) => { mem[k] = String(v); }
};

const root = path.resolve(__dirname, '..');
global.window = {
  PAYLOAD: require(path.join(root, 'miniprogram', 'data', 'places.js')),
  EXPLORE: require(path.join(root, 'miniprogram', 'data', 'explore.js'))
};

function fakeTarget(selector, dataset) {
  const hit = { dataset: dataset };
  return { closest: (sel) => (sel === selector ? hit : null) };
}

require(path.join(root, 'web', 'app.js'));

// Journey map rendered on load
const board = els.journeyBoard.innerHTML;
assert.strictEqual((board.match(/class="j-node/g) || []).length, 12, '12 map nodes');
assert.strictEqual((board.match(/class="j-route/g) || []).length, 14, '14 routes');
assert.strictEqual(els.journeyCount.textContent, '0 / 12 cities explored');
console.log('journey map ok: 12 nodes, 14 routes, progress 0/12');

// Tap a node -> preview -> open the city guide
els.journeyBoard.fire('click', { target: fakeTarget('.j-node', { id: 'beijing' }) });
assert(els.journeyPreview.innerHTML.indexOf('Explore city') !== -1, 'preview shows explore button');
els.journeyPreview.fire('click', { target: fakeTarget('#jpGo', { id: 'beijing' }) });
const guide = els.modalContent.innerHTML;
assert(guide.indexOf('class="w known"') !== -1, 'guide has tappable words');
assert(guide.indexOf('Double-tap any English word') !== -1, 'double-tap hint is visible');
assert.strictEqual(els.journeyCount.textContent, '1 / 12 cities explored', 'opening a city marks it explored');
console.log('city guide ok: tokenized paragraphs + progress updated');

// Single tap ignored, double tap opens the culture note
const wordTarget = fakeTarget('.w', { word: 'hutong', context: 'Beijing has hutongs and courtyards.' });
els.modalContent.fire('click', { target: wordTarget });
assert.strictEqual(els.lookupContent.innerHTML, '', 'single tap must not open the note');
els.modalContent.fire('click', { target: wordTarget });
const note = els.lookupContent.innerHTML;
assert(note.indexOf('胡同') !== -1, 'Chinese meaning shown');
assert(note.indexOf('CULTURE NOTE') !== -1, 'culture note badge shown');
assert(note.indexOf('Beijing has hutongs') !== -1, 'context sentence shown');
assert(note.indexOf('lookup-chip') !== -1, 'city key words offered');
els.lookupContent.fire('click', { target: fakeTarget('.lookup-chip', { word: 'calligraphy' }) });
assert(els.lookupContent.innerHTML.indexOf('书法') !== -1, 'chip switches to another word');
els.lookupClose.fire('click');
assert.strictEqual(els.lookupModal.hidden, true, 'note closes');
console.log('double-tap ok: single tap ignored, culture note + context + word chips');

console.log('All web smoke checks passed.');
