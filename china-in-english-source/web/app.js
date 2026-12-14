/* China in English — web edition. No framework, no network, no build step. */
(function () {
  'use strict';

  var DATA = window.PAYLOAD;
  var EX = window.EXPLORE;
  var places = DATA.places;
  var regions = DATA.regions;
  var quiz = DATA.quiz;
  var letters = ['A', 'B', 'C', 'D'];

  var FAV_KEY = 'cie_web_favorites';
  var BEST_KEY = 'cie_web_best_score';
  var EXPLORED_KEY = 'cie_web_explored';

  var state = {
    keyword: '',
    region: 'All',
    favOnly: false,
    quizIndex: 0,
    quizScore: 0,
    quizSelected: -1,
    quizDone: false
  };

  function $(sel) { return document.querySelector(sel); }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readFavs() {
    try {
      var list = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  function writeFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) { /* storage disabled */ }
  }

  function isFav(id) { return readFavs().indexOf(id) !== -1; }

  function toggleFav(id) {
    var list = readFavs();
    var i = list.indexOf(id);
    if (i >= 0) { list.splice(i, 1); } else { list.unshift(id); }
    writeFavs(list);
  }

  function bestScore() {
    try { return Number(localStorage.getItem(BEST_KEY) || 0); } catch (e) { return 0; }
  }

  function setBestScore(score) {
    if (score > bestScore()) {
      try { localStorage.setItem(BEST_KEY, String(score)); } catch (e) { /* ignore */ }
    }
  }

  function readExplored() {
    try {
      var list = JSON.parse(localStorage.getItem(EXPLORED_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  function markExplored(id) {
    var list = readExplored();
    if (list.indexOf(id) === -1) {
      list.unshift(id);
      try { localStorage.setItem(EXPLORED_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
    }
  }

  /* Turns an English paragraph into individually double-tappable words. */
  function wordHtml(text) {
    return EX.tokenize(text, 'w').map(function (tok) {
      return '<span class="w' + (tok.known ? ' known' : '') + '" data-word="' + esc(tok.w) +
        '" data-context="' + esc(text) + '"' + (tok.known ? ' title="Double-tap for meaning / culture note"' : '') +
        '>' + esc(tok.t) + '</span>';
    }).join('');
  }

  /* ---------- Journey map ---------- */

  function renderJourney() {
    var explored = readExplored();
    var board = $('#journeyBoard');
    var zones = EX.MAP.zones.map(function (z) {
      return '<span class="j-zone" style="left:' + z.x + '%;top:' + z.y + '%">' + esc(z.label) + '</span>';
    }).join('');
    var routes = EX.MAP.routes.map(function (r) {
      return '<i class="j-route" style="left:' + r.x + '%;top:' + r.y + '%;width:' +
        (r.length / EX.MAP.board * 100).toFixed(2) + '%;transform:rotate(' + r.angle + 'deg)"></i>';
    }).join('');
    var nodes = EX.MAP.points.map(function (point) {
      var p = places.filter(function (x) { return x.id === point.id; })[0];
      var done = explored.indexOf(point.id) !== -1;
      return '<button class="j-node' + (done ? ' done' : '') + '" data-id="' + esc(point.id) +
        '" style="left:' + point.x + '%;top:' + point.y + '%" title="' + esc(p.name + ' · ' + p.cn) + '">' +
        '<i class="j-dot" style="background-color:' + esc(p.color) + '">' + (done ? '✓' : '') + '</i>' +
        '<span class="j-label">' + esc(p.name) + '</span></button>';
    }).join('');
    board.innerHTML = zones + routes + nodes;
    $('#journeyCount').textContent = explored.length + ' / ' + places.length + ' cities explored';
    $('#journeyFill').style.width = (explored.length * 100 / places.length) + '%';
  }

  function showJourneyPreview(id) {
    var p = places.filter(function (x) { return x.id === id; })[0];
    if (!p) { return; }
    var done = readExplored().indexOf(id) !== -1;
    $('#journeyPreview').hidden = false;
    $('#journeyPreview').innerHTML =
      '<div class="jp-emoji">' + esc(p.emoji) + '</div>' +
      '<div class="jp-body"><strong>' + esc(p.name) + ' · ' + esc(p.cn) + '</strong>' +
      '<span>' + esc(p.region) + ' · ' + esc(p.regionCn) + '</span>' +
      '<p>' + esc(p.tagline) + '</p></div>' +
      '<button class="btn btn-primary" id="jpGo" data-id="' + esc(p.id) + '">' +
      (done ? 'Revisit city →' : 'Explore city →') + '</button>';
    document.querySelectorAll('.j-node').forEach(function (n) {
      n.classList.toggle('active', n.dataset.id === id);
    });
  }

  /* ---------- Double-tap word / culture lookup ---------- */

  var lookupPlace = null;
  var lastTap = null;

  function openLookup(word, context) {
    var entry = EX.lookup(word);
    var info = entry || {
      en: word, cn: '暂未收录',
      note: '这个常用词不在离线文化词典中。可结合下方句子猜测词义，或点选本城关键词查看文化注解。',
      tag: 'GENERAL', topic: '离线词典'
    };
    var chips = '';
    if (lookupPlace) {
      chips = lookupPlace.words.map(function (w) {
        return '<button class="lookup-chip" data-word="' + esc(w.en) + '">' + esc(w.en) + '</button>';
      }).join('');
    }
    $('#lookupContent').innerHTML =
      '<div class="lookup-tag">' + (info.tag === 'CULTURE' ? 'CULTURE NOTE' :
        (info.tag === 'VOCAB' ? 'WORD NOTE' : 'GENERAL WORD')) + '</div>' +
      '<h3>' + esc(info.en) + '</h3><div class="lookup-cn">' + esc(info.cn) + '</div>' +
      '<p class="lookup-note">' + esc(info.note) + '</p>' +
      '<div class="lookup-topic">TOPIC · ' + esc(info.topic) + '</div>' +
      (context ? '<div class="lookup-context"><span>IN CONTEXT</span><p>' + esc(context) + '</p></div>' : '') +
      (chips ? '<div class="lookup-related"><span>KEY WORDS IN THIS CITY</span><div>' + chips + '</div></div>' : '');
    $('#lookupModal').hidden = false;
  }

  function closeLookup() { $('#lookupModal').hidden = true; }

  /* ---------- Explore ---------- */

  function renderChips() {
    $('#regionChips').innerHTML = regions.map(function (r) {
      return '<button class="chip' + (r.key === state.region && !state.favOnly ? ' active' : '') +
        '" data-region="' + esc(r.key) + '">' + esc(r.label) + '</button>';
    }).join('');
  }

  function filtered() {
    var kw = state.keyword.trim().toLowerCase();
    return places.filter(function (p) {
      if (state.favOnly && !isFav(p.id)) { return false; }
      if (state.region !== 'All' && p.region !== state.region) { return false; }
      if (!kw) { return true; }
      var hay = [p.name, p.cn, p.region, p.tagline, p.hero, p.culture, p.fact,
        p.intro.join(' '),
        p.highlights.map(function (h) { return h.title + ' ' + h.desc; }).join(' '),
        p.words.map(function (w) { return w.en; }).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(kw) !== -1;
    });
  }

  function renderGrid() {
    var list = filtered();
    $('#resultCount').textContent = list.length + ' of ' + places.length + ' places' +
      (state.favOnly ? ' · My Places only' : '');
    $('#favCount').textContent = readFavs().length;
    $('#statPlaces').textContent = places.length;
    $('#placeGrid').innerHTML = list.map(function (p) {
      return '<article class="place-card" data-id="' + esc(p.id) + '">' +
        '<div class="card-cover" style="background-color:' + esc(p.color) + '">' +
          '<span class="card-emoji">' + esc(p.emoji) + '</span>' +
          '<span class="card-region">' + esc(p.region.toUpperCase()) + '</span>' +
          (isFav(p.id) ? '<span class="card-fav">★</span>' : '') +
        '</div>' +
        '<div class="card-body">' +
          '<div><span class="card-name">' + esc(p.name) + '</span><span class="card-cn">' + esc(p.cn) + '</span></div>' +
          '<p class="card-tagline">' + esc(p.tagline) + '</p>' +
          '<div class="card-foot"><span>' + esc(p.hero) + '</span><span class="card-arrow">→</span></div>' +
        '</div></article>';
    }).join('');
    $('#emptyState').hidden = list.length !== 0;
  }

  function renderAll() { renderChips(); renderGrid(); }

  function openDetail(id) {
    var p = places.filter(function (x) { return x.id === id; })[0];
    if (!p) { return; }
    lookupPlace = p;
    lastTap = null;
    markExplored(id);
    renderJourney();
    var html =
      '<div class="detail-hero" style="background-color:' + esc(p.color) + '">' +
        '<div class="emoji">' + esc(p.emoji) + '</div>' +
        '<div class="region">' + esc(p.region.toUpperCase()) + ' · ' + esc(p.cn) + '</div>' +
        '<h2>' + esc(p.name) + '</h2>' +
        '<div class="tagline">' + esc(p.tagline) + '</div>' +
        '<div class="pill">' + esc(p.hero) + '</div>' +
      '</div>' +
      '<div class="detail-tip">✦ Double-tap any English word below to see its meaning or the culture behind it. Highlighted words have an offline note.</div>' +
      '<div class="detail-body">' +
        '<div class="detail-section"><h3><span>01</span>Overview</h3>' +
          p.intro.map(function (t) { return '<p>' + wordHtml(t) + '</p>'; }).join('') + '</div>' +
        '<div class="detail-section"><h3><span>02</span>Highlights</h3>' +
          p.highlights.map(function (h) {
            return '<div class="highlight"><i class="dot" style="background-color:' + esc(p.color) + '"></i>' +
              '<div><strong>' + esc(h.title) + '</strong><p>' + wordHtml(h.desc) + '</p></div></div>';
          }).join('') + '</div>' +
        '<div class="detail-section"><h3><span>03</span>Culture and Heritage</h3><p>' + wordHtml(p.culture) + '</p></div>' +
        '<div class="detail-section"><h3><span>04</span>Key Words</h3>' +
          p.words.map(function (w) {
            return '<div class="word-row lookup-chip" data-word="' + esc(w.en) + '"><span>' + esc(w.en) + '</span><span>' + esc(w.cn) + '</span></div>';
          }).join('') + '</div>' +
        '<div class="fact-box" style="border-color:' + esc(p.color) + '"><div class="label">DID YOU KNOW?</div>' +
          '<p>' + wordHtml(p.fact) + '</p></div>' +
        '<div class="detail-actions">' +
          '<button class="btn ' + (isFav(p.id) ? 'btn-primary' : 'btn-ghost') + '" id="favToggle">' +
            (isFav(p.id) ? '★ Saved' : '☆ Save this place') + '</button>' +
          '<button class="btn btn-ghost" id="toQuiz">Take the quiz →</button>' +
        '</div>' +
      '</div>';
    $('#modalContent').innerHTML = html;
    $('#detailModal').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#favToggle').addEventListener('click', function () {
      toggleFav(p.id);
      openDetail(p.id);
      renderAll();
    });
    $('#toQuiz').addEventListener('click', function () {
      closeDetail();
      $('#quiz').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function closeDetail() {
    $('#detailModal').hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- Quiz ---------- */

  function placeName(id) {
    var p = places.filter(function (x) { return x.id === id; })[0];
    return p ? p.name : 'China';
  }

  function renderQuiz() {
    $('#bestScore').textContent = bestScore();
    var card = $('#quizCard');
    if (state.quizDone) {
      card.innerHTML = '<div class="q-result"><div class="emoji">🎉</div><h3>Quiz complete!</h3>' +
        '<div class="score">' + state.quizScore + ' / ' + quiz.length + '</div>' +
        '<p>Your best score: ' + bestScore() + ' / ' + quiz.length + '</p>' +
        '<button class="btn btn-light" id="quizRestart">Try again</button></div>';
      $('#quizRestart').addEventListener('click', function () {
        state.quizIndex = 0; state.quizScore = 0; state.quizSelected = -1; state.quizDone = false;
        renderQuiz();
      });
      return;
    }
    var q = quiz[state.quizIndex];
    var options = q.options.map(function (text, i) {
      var cls = '';
      if (state.quizSelected !== -1) {
        if (i === q.answer) { cls = ' correct'; }
        else if (i === state.quizSelected) { cls = ' wrong'; }
        else { cls = ' dim'; }
      }
      return '<button class="q-option' + cls + '" data-index="' + i + '"' +
        (state.quizSelected !== -1 ? ' disabled' : '') + '>' +
        '<span class="q-letter">' + letters[i] + '</span><span>' + esc(text) + '</span></button>';
    }).join('');
    var feedback = '';
    if (state.quizSelected !== -1) {
      var right = state.quizSelected === q.answer;
      feedback = '<p class="q-feedback">' + (right
        ? 'Correct! ' + esc(placeName(q.place)) + ' is waiting for you in the guide.'
        : 'Not quite — the answer is "' + esc(q.options[q.answer]) + '".') + '</p>';
    }
    card.innerHTML =
      '<div class="q-progress"><span>Question ' + (state.quizIndex + 1) + ' / ' + quiz.length +
        '</span><span>Score ' + state.quizScore + '</span></div>' +
      '<div class="q-track"><div class="q-fill" style="width:' +
        ((state.quizIndex + 1) * 100 / quiz.length) + '%"></div></div>' +
      '<div class="q-question">' + esc(q.q) + '</div>' + options + feedback +
      '<button class="btn btn-light" id="quizNext">' +
        (state.quizIndex === quiz.length - 1 ? 'See my score' : 'Next question') + '</button>';
    card.querySelectorAll('.q-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.quizSelected !== -1) { return; }
        var chosen = Number(btn.dataset.index);
        state.quizSelected = chosen;
        if (chosen === q.answer) { state.quizScore += 1; }
        renderQuiz();
      });
    });
    $('#quizNext').addEventListener('click', function () {
      if (state.quizSelected === -1) { return; }
      if (state.quizIndex === quiz.length - 1) {
        setBestScore(state.quizScore);
        state.quizDone = true;
      } else {
        state.quizIndex += 1;
        state.quizSelected = -1;
      }
      renderQuiz();
    });
  }

  /* ---------- Events ---------- */

  $('#searchInput').addEventListener('input', function (e) {
    state.keyword = e.target.value;
    renderGrid();
  });
  $('#clearSearch').addEventListener('click', function () {
    state.keyword = '';
    state.region = 'All';
    state.favOnly = false;
    $('#searchInput').value = '';
    renderAll();
  });
  $('#regionChips').addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (!chip) { return; }
    state.region = chip.dataset.region;
    state.favOnly = false;
    renderAll();
  });
  $('#placeGrid').addEventListener('click', function (e) {
    var card = e.target.closest('.place-card');
    if (card) { openDetail(card.dataset.id); }
  });
  $('#navFavorites').addEventListener('click', function (e) {
    e.preventDefault();
    state.favOnly = !state.favOnly;
    state.region = 'All';
    renderAll();
    $('#explore').scrollIntoView({ behavior: 'smooth' });
  });
  $('#journeyBoard').addEventListener('click', function (e) {
    var node = e.target.closest('.j-node');
    if (node) { showJourneyPreview(node.dataset.id); }
  });
  $('#journeyStart').addEventListener('click', function () {
    var explored = readExplored();
    var next = places.filter(function (p) { return explored.indexOf(p.id) === -1; })[0] || places[0];
    showJourneyPreview(next.id);
    $('#journeyPreview').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#journeyPreview').addEventListener('click', function (e) {
    var btn = e.target.closest('#jpGo');
    if (btn) { openDetail(btn.dataset.id); }
  });
  $('#modalContent').addEventListener('click', function (e) {
    var chip = e.target.closest('.lookup-chip');
    if (chip) { openLookup(chip.dataset.word, ''); return; }
    var word = e.target.closest('.w');
    if (!word) { return; }
    var now = Date.now();
    if (lastTap && lastTap.el === word && now - lastTap.time < 400) {
      lastTap = null;
      openLookup(word.dataset.word, word.dataset.context || '');
    } else {
      lastTap = { el: word, time: now };
    }
  });
  $('#lookupContent').addEventListener('click', function (e) {
    var chip = e.target.closest('.lookup-chip');
    if (chip) { openLookup(chip.dataset.word, ''); }
  });
  $('#lookupClose').addEventListener('click', closeLookup);
  $('#lookupBackdrop').addEventListener('click', closeLookup);
  $('#modalClose').addEventListener('click', closeDetail);
  $('#modalBackdrop').addEventListener('click', closeDetail);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    if (!$('#lookupModal').hidden) { closeLookup(); }
    else { closeDetail(); }
  });

  renderAll();
  renderJourney();
  renderQuiz();
})();
