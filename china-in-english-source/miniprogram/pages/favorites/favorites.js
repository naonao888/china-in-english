const content = require('../../data/places.js');
const store = require('../../utils/store.js');

Page({
    data: {
        list: [],
        count: 0,
        viewState: 'loading',
    },

    onLoad() {
        this.load();
    },

    onShow() {
        if (this.data.viewState !== 'loading') {
            this.load();
        }
    },

    load() {
        const ids = store.getFavorites();
        const list = ids.map(function (id) {
            return content.places.filter(function (p) { return p.id === id; })[0];
        }).filter(function (p) { return !!p; }).map(function (p) {
            return {
                id: p.id,
                name: p.name,
                cn: p.cn,
                region: p.region,
                tagline: p.tagline,
                emoji: p.emoji,
                color: p.color,
            };
        });
        this.setData({
            list: list,
            count: list.length,
            viewState: list.length ? 'ready' : 'empty',
        });
    },

    openDetail(event) {
        wx.navigateTo({ url: '/pages/detail/detail?id=' + event.currentTarget.dataset.id });
    },

    goHome() {
        wx.reLaunch({ url: '/pages/map/map' });
    },
});
