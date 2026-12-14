const content = require('../../data/places.js');
const explore = require('../../data/explore.js');
const store = require('../../utils/store.js');

function makeChapter(no, title, tip) {
    return {
        no: no,
        title: title,
        tip: tip,
        blocks: [],
        contexts: []
    };
}

function addText(chapter, text, type, head) {
    const ci = chapter.contexts.length;
    chapter.contexts.push(text);
    chapter.blocks.push({
        id: 'c' + chapter.no + '-b' + chapter.blocks.length,
        type: type || 'para',
        ci: ci,
        head: head || '',
        text: text,
        tokens: explore.tokenize(text, 'c' + chapter.no + '-' + ci)
    });
}

function buildChapters(place) {
    const chapters = [];

    const first = makeChapter('01', 'First Look', '双击高亮的英文单词，可查看词义与文化注解。');
    place.intro.forEach(function (text) { addText(first, text, 'para'); });
    chapters.push(first);

    const story = makeChapter('02', 'City Story', '这一章讲当地文化：戏曲、饮食、手艺与节庆。');
    addText(story, place.culture, 'para');
    chapters.push(story);

    const highlights = makeChapter('03', 'Highlights', '四处值得了解的地标与风味，描述同样可以双击查词。');
    place.highlights.forEach(function (item) {
        addText(highlights, item.title, 'head');
        addText(highlights, item.desc, 'note');
    });
    chapters.push(highlights);

    const words = makeChapter('04', 'Culture Words', '点击词条卡片也能直接打开解释。');
    words.blocks.push({
        id: 'c4-words',
        type: 'words',
        items: place.words.map(function (w) { return { en: w.en, cn: w.cn }; })
    });
    chapters.push(words);

    const fact = makeChapter('05', 'Did You Know?', '读完这一章，这座城市就算探索完成。');
    addText(fact, place.fact, 'fact');
    chapters.push(fact);

    return chapters;
}

Page({
    data: {
        place: null,
        accent: '#B23A2E',
        isFav: false,
        viewState: 'loading',
        chapters: [],
        chapter: null,
        chapterIndex: 0,
        chapterCount: 5,
        chapterNo: 1,
        progressPct: 0,
        lookup: null,
        lookupCount: 0,
        completed: false,
        exploredCount: 0,
        nextPlace: null,
    },

    onLoad(options) {
        const id = options.id || '';
        const place = content.places.filter(function (item) { return item.id === id; })[0];
        if (!place) {
            this.setData({ viewState: 'error' });
            return;
        }
        wx.setNavigationBarTitle({ title: place.name + ' · ' + place.cn });
        const chapters = buildChapters(place);
        const saved = Math.min(store.getChapter(place.id), chapters.length - 1);
        this.setData({
            place: place,
            accent: place.color,
            isFav: store.isFavorite(place.id),
            chapters: chapters,
            chapterCount: chapters.length,
            lookupCount: store.getLookupCount(),
            viewState: 'ready',
        });
        this.showChapter(saved, false);
    },

    showChapter(index, remember) {
        const chapters = this.data.chapters;
        if (!chapters.length) {
            return;
        }
        const safe = Math.max(0, Math.min(index, chapters.length - 1));
        if (remember !== false && this.data.place) {
            store.setChapter(this.data.place.id, safe);
        }
        this._lastTap = null;
        this.setData({
            chapterIndex: safe,
            chapter: chapters[safe],
            chapterNo: safe + 1,
            progressPct: Math.round((safe + 1) / chapters.length * 100),
            completed: false,
            lookup: null,
        });
        wx.pageScrollTo({ scrollTop: 0, duration: 200 });
    },

    prevChapter() {
        if (this.data.chapterIndex > 0) {
            this.showChapter(this.data.chapterIndex - 1);
        }
    },

    nextChapter() {
        if (this.data.chapterIndex < this.data.chapterCount - 1) {
            this.showChapter(this.data.chapterIndex + 1);
        } else {
            this.finishExploring();
        }
    },

    finishExploring() {
        const place = this.data.place;
        if (!place) {
            return;
        }
        store.markExplored(place.id);
        const explored = store.getExplored();
        const next = content.places.filter(function (item) {
            return item.id !== place.id && explored.indexOf(item.id) === -1;
        })[0];
        this._lastTap = null;
        this.setData({
            completed: true,
            exploredCount: explored.length,
            nextPlace: next ? { id: next.id, name: next.name, cn: next.cn } : null,
            progressPct: 100,
            lookup: null,
        });
        wx.pageScrollTo({ scrollTop: 0, duration: 200 });
    },

    // Double-tap detection for inline word tokens (WXML has no dblclick event).
    onTokenTap(event) {
        const dataset = event.currentTarget.dataset;
        const now = Date.now();
        const last = this._lastTap;
        this._lastTap = { key: dataset.key, time: now };
        if (last && last.key === dataset.key && now - last.time < 400) {
            this._lastTap = null;
            this.openLookup(dataset.word, Number(dataset.ci || 0));
        }
    },

    onWordChipTap(event) {
        this.openLookup(event.currentTarget.dataset.word, -1);
    },

    openLookup(word, ci) {
        const chapter = this.data.chapter;
        const entry = explore.lookup(word);
        const place = this.data.place;
        const context = ci >= 0 && chapter ? (chapter.contexts[ci] || '') : '';
        const lookup = entry ? {
            en: entry.en,
            cn: entry.cn,
            note: entry.note,
            tag: entry.tag,
            topic: entry.topic,
            missing: false,
            context: context,
        } : {
            en: word,
            cn: '暂未收录',
            note: '这个常用词不在离线文化词典中。可结合下方句子猜测词义，或点选本城关键词查看文化注解。',
            tag: 'GENERAL',
            topic: '离线词典',
            missing: true,
            context: context,
        };
        this.setData({
            lookup: lookup,
            lookupCount: store.addLookup(),
        });
    },

    closeLookup() {
        this.setData({ lookup: null });
    },

    noop() {},

    toggleFav() {
        if (!this.data.place) {
            return;
        }
        const result = store.toggleFavorite(this.data.place.id);
        this.setData({ isFav: result.data.indexOf(this.data.place.id) !== -1 });
        wx.showToast({
            title: this.data.isFav ? 'Saved to My Places' : 'Removed',
            icon: 'none',
        });
    },

    openQuiz() {
        wx.navigateTo({ url: '/pages/quiz/quiz' });
    },

    exploreNext() {
        const next = this.data.nextPlace;
        if (next) {
            wx.redirectTo({ url: '/pages/detail/detail?id=' + next.id });
        } else {
            this.goMap();
        }
    },

    goMap() {
        wx.reLaunch({ url: '/pages/map/map' });
    },

    onShareAppMessage() {
        const place = this.data.place;
        return {
            title: place ? 'Explore ' + place.name + ' in English' : 'China in English',
            path: '/pages/detail/detail?id=' + (place ? place.id : ''),
        };
    },
});
