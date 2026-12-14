// Local persistence for favorites, quiz results and exploration progress.
// Every method returns plain data and never throws, so pages stay simple.
const FAV_KEY = 'cie_favorites';
const BEST_KEY = 'cie_best_score';
const EXPLORED_KEY = 'cie_explored';
const CHAPTER_KEY = 'cie_chapters';
const LOOKUP_KEY = 'cie_lookup_count';

function readArray(key) {
    try {
        const list = wx.getStorageSync(key);
        return Array.isArray(list) ? list : [];
    } catch (error) {
        return [];
    }
}

function readObject(key) {
    try {
        const value = wx.getStorageSync(key);
        return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) {
        return {};
    }
}

function getFavorites() {
    return readArray(FAV_KEY);
}

function isFavorite(id) {
    return getFavorites().indexOf(id) !== -1;
}

function toggleFavorite(id) {
    const list = getFavorites();
    const index = list.indexOf(id);
    if (index >= 0) {
        list.splice(index, 1);
    } else {
        list.unshift(id);
    }
    try {
        wx.setStorageSync(FAV_KEY, list);
    } catch (error) {
        return { data: getFavorites(), error: 'CLIENT_EXCEPTION' };
    }
    return { data: list, error: null };
}

function getBestScore() {
    try {
        const score = wx.getStorageSync(BEST_KEY);
        return typeof score === 'number' ? score : 0;
    } catch (error) {
        return 0;
    }
}

function saveBestScore(score) {
    if (score <= getBestScore()) {
        return { data: getBestScore(), error: null };
    }
    try {
        wx.setStorageSync(BEST_KEY, score);
    } catch (error) {
        return { data: getBestScore(), error: 'CLIENT_EXCEPTION' };
    }
    return { data: score, error: null };
}

// A city counts as explored once its last chapter is finished.
function getExplored() {
    return readArray(EXPLORED_KEY);
}

function markExplored(id) {
    const list = getExplored();
    if (list.indexOf(id) === -1) {
        list.unshift(id);
        try {
            wx.setStorageSync(EXPLORED_KEY, list);
        } catch (error) {
            return { data: getExplored(), error: 'CLIENT_EXCEPTION' };
        }
    }
    return { data: list, error: null };
}

// Remembers how far the reader got in each city, so returning resumes there.
function getChapter(id) {
    const value = readObject(CHAPTER_KEY)[id];
    return typeof value === 'number' && value > 0 ? value : 0;
}

function setChapter(id, index) {
    const all = readObject(CHAPTER_KEY);
    if (typeof index === 'number' && index > (all[id] || 0)) {
        all[id] = index;
        try {
            wx.setStorageSync(CHAPTER_KEY, all);
        } catch (error) {
            return { data: getChapter(id), error: 'CLIENT_EXCEPTION' };
        }
    }
    return { data: getChapter(id), error: null };
}

function getLookupCount() {
    try {
        const value = wx.getStorageSync(LOOKUP_KEY);
        return typeof value === 'number' ? value : 0;
    } catch (error) {
        return 0;
    }
}

function addLookup() {
    const next = getLookupCount() + 1;
    try {
        wx.setStorageSync(LOOKUP_KEY, next);
    } catch (error) {
        return getLookupCount();
    }
    return next;
}

module.exports = {
    getFavorites,
    isFavorite,
    toggleFavorite,
    getBestScore,
    saveBestScore,
    getExplored,
    markExplored,
    getChapter,
    setChapter,
    getLookupCount,
    addLookup,
};
