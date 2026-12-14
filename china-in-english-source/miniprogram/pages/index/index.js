const content = require('../../data/places.js');
const store = require('../../utils/store.js');

const places = content.places;
const regions = content.regions;

Page({
    data: {
        title: 'China in English',
        subtitle: 'Explore the places, flavours and stories of China — one region at a time, all in English.',
        regions: regions,
        activeRegion: 'All',
        keyword: '',
        places: [],
        totalCount: places.length,
        regionCount: regions.length - 1,
        favoritesCount: 0,
        bestScore: 0,
        viewState: 'loading',
    },

    onLoad() {
        this.load();
    },

    onShow() {
        if (this.data.viewState !== 'loading') {
            this.refresh();
        }
    },

    load() {
        this.setData({ viewState: 'loading' });
        setTimeout(() => {
            try {
                this.refresh();
            } catch (error) {
                this.setData({ viewState: 'error' });
            }
        }, 160);
    },

    handleRetry() {
        this.load();
    },

    refresh() {
        const keyword = (this.data.keyword || '').trim().toLowerCase();
        const region = this.data.activeRegion;
        const favorites = store.getFavorites();
        const list = places.filter(function (place) {
            if (region !== 'All' && place.region !== region) {
                return false;
            }
            if (!keyword) {
                return true;
            }
            const haystack = [
                place.name,
                place.cn,
                place.region,
                place.tagline,
                place.hero,
                place.culture,
                place.intro.join(' '),
                place.highlights.map(function (h) { return h.title + ' ' + h.desc; }).join(' '),
                place.words.map(function (w) { return w.en; }).join(' '),
            ].join(' ').toLowerCase();
            return haystack.indexOf(keyword) !== -1;
        }).map(function (place) {
            return {
                id: place.id,
                name: place.name,
                cn: place.cn,
                region: place.region,
                tagline: place.tagline,
                hero: place.hero,
                emoji: place.emoji,
                color: place.color,
                fav: favorites.indexOf(place.id) !== -1,
            };
        });
        this.setData({
            places: list,
            favoritesCount: favorites.length,
            bestScore: store.getBestScore(),
            viewState: list.length ? 'ready' : 'empty',
        });
    },

    onKeywordInput(event) {
        this.setData({ keyword: event.detail.value }, this.refresh.bind(this));
    },

    clearKeyword() {
        this.setData({ keyword: '' }, this.refresh.bind(this));
    },

    onRegionTap(event) {
        const key = event.currentTarget.dataset.key;
        this.setData({ activeRegion: key }, this.refresh.bind(this));
    },

    openDetail(event) {
        const id = event.currentTarget.dataset.id;
        wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
    },

    openQuiz() {
        wx.navigateTo({ url: '/pages/quiz/quiz' });
    },

    openFavorites() {
        wx.navigateTo({ url: '/pages/favorites/favorites' });
    },

    goMap() {
        wx.reLaunch({ url: '/pages/map/map' });
    },

    onShareAppMessage() {
        return {
            title: 'China in English — explore China, one place at a time',
            path: '/pages/index/index',
        };
    },
});
