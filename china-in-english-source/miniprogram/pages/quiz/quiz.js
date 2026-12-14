const content = require('../../data/places.js');
const store = require('../../utils/store.js');

const questions = content.quiz;

function placeName(id) {
    const hit = content.places.filter(function (p) { return p.id === id; })[0];
    return hit ? hit.name : 'China';
}

Page({
    data: {
        total: questions.length,
        index: 0,
        question: '',
        optionList: [],
        selected: -1,
        correct: 0,
        finished: false,
        feedback: '',
        nextLabel: 'Next question',
        progressText: '',
        bestScore: 0,
    },

    onLoad() {
        this.start();
    },

    start() {
        this.setData({
            index: 0,
            correct: 0,
            finished: false,
            selected: -1,
            feedback: '',
            bestScore: store.getBestScore(),
        }, this.loadQuestion.bind(this));
    },

    loadQuestion() {
        const q = questions[this.data.index];
        const letters = ['A', 'B', 'C', 'D'];
        const optionList = q.options.map(function (text, index) {
            return { text: text, index: index, letter: letters[index], state: 'idle' };
        });
        this.setData({
            question: q.q,
            optionList: optionList,
            selected: -1,
            feedback: '',
            progressText: 'Question ' + (this.data.index + 1) + ' / ' + questions.length,
            nextLabel: this.data.index === questions.length - 1 ? 'See my score' : 'Next question',
        });
    },

    choose(event) {
        if (this.data.selected !== -1) {
            return;
        }
        const chosen = Number(event.currentTarget.dataset.index);
        const q = questions[this.data.index];
        const right = chosen === q.answer;
        const optionList = this.data.optionList.map(function (option) {
            let state = 'dim';
            if (option.index === q.answer) {
                state = 'correct';
            } else if (option.index === chosen) {
                state = 'wrong';
            }
            return { text: option.text, index: option.index, letter: option.letter, state: state };
        });
        this.setData({
            selected: chosen,
            optionList: optionList,
            correct: this.data.correct + (right ? 1 : 0),
            feedback: right
                ? 'Correct! ' + placeName(q.place) + ' is waiting for you in the guide.'
                : 'Not quite — the answer is "' + q.options[q.answer] + '".',
        });
    },

    next() {
        if (this.data.selected === -1) {
            wx.showToast({ title: 'Pick an answer first', icon: 'none' });
            return;
        }
        if (this.data.index === questions.length - 1) {
            const saved = store.saveBestScore(this.data.correct);
            this.setData({ finished: true, bestScore: saved.data });
            return;
        }
        this.setData({ index: this.data.index + 1 }, this.loadQuestion.bind(this));
    },

    restart() {
        this.start();
    },

    goHome() {
        wx.reLaunch({ url: '/pages/map/map' });
    },

    onShareAppMessage() {
        return { title: 'How well do you know China? Take the culture quiz', path: '/pages/quiz/quiz' };
    },
});
