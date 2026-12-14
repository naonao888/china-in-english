const content = require('../../data/places.js');
const explore = require('../../data/explore.js');
const store = require('../../utils/store.js');

const places = content.places;

Page({
    data: {
        title: 'The Journey Map',
        subtitle: 'Twelve cities, one English adventure. Tap a stop on the map, then start exploring.',
        hint: explore.MAP.hint,
        routes: explore.MAP.routes,
        zones: explore.MAP.zones,
        points: [],
        selected: null,
        activeId: '',
        totalCount: places.length,
        exploredCount: 0,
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
        const explored = store.getExplored();
        const favorites = store.getFavorites();
        const points = explore.MAP.points.map(function (point) {
            const place = places.filter(function (item) { return item.id === point.id; })[0];
            return {
                id: point.id,
                x: point.x,
                y: point.y,
                name: place.name,
                cn: place.cn,
                region: place.region,
                regionCn: place.regionCn,
                tagline: place.tagline,
                emoji: place.emoji,
                color: place.color,
                explored: explored.indexOf(point.id) !== -1,
                fav: favorites.indexOf(point.id) !== -1,
            };
        });
        this.setData({
            points: points,
            exploredCount: explored.length,
            favoritesCount: favorites.length,
            bestScore: store.getBestScore(),
            viewState: points.length ? 'ready' : 'error',
        });
    },

    onNodeTap(event) {
        const id = event.currentTarget.dataset.id;
        const point = this.data.points.filter(function (item) { return item.id === id; })[0];
        if (!point) {
            return;
        }
        this.setData({ selected: point, activeId: id });
    },

    closePreview() {
        this.setData({ selected: null, activeId: '' });
    },

    openDetail(event) {
        const id = event && event.currentTarget.dataset.id ? event.currentTarget.dataset.id : (this.data.selected ? this.data.selected.id : '');
        if (!id) {
            return;
        }
        wx.navigateTo({ url: '/pages/detail/detail?id=' + id });
    },

    // "Start exploring" picks the selected city, or suggests the next unvisited stop.
    startExplore() {
        if (this.data.selected) {
            this.openDetail();
            return;
        }
        const explored = store.getExplored();
        const nextPlace = places.filter(function (item) {
            return explored.indexOf(item.id) === -1;
        })[0] || places[0];
        const next = this.data.points.filter(function (item) {
            return item.id === nextPlace.id;
        })[0];
        if (!next) {
            return;
        }
        this.setData({ selected: next, activeId: next.id });
        wx.showToast({ title: 'Next stop: ' + next.name, icon: 'none' });
    },

    openList() {
        wx.navigateTo({ url: '/pages/index/index' });
    },

    openQuiz() {
        wx.navigateTo({ url: '/pages/quiz/quiz' });
    },

    openFavorites() {
        wx.navigateTo({ url: '/pages/favorites/favorites' });
    },

    onShareAppMessage() {
        return {
            title: 'China in English — tap the journey map and explore',
            path: '/pages/map/map',
        };
    },
});
