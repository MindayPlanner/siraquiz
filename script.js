/* ==========================================================================
   SiraQuiz — Logique de l'application
   --------------------------------------------------------------------------
   Aucune donnée ne quitte l'appareil : ce fichier n'effectue aucune requête
   réseau. Toute la persistance passe par localStorage (module Store).

   Sommaire :
     1. Configuration
     2. Utilitaires
     3. Store (localStorage)
     4. Statistiques
     5. Sélection des questions (rotation sans répétition immédiate)
     6. Navigation (routes par #ancre)
     7. Écrans : accueil, niveaux, quiz, bilan, revue, résultats, paramètres
     8. Fenêtre de confirmation & notifications
     9. Installation (PWA) & service worker
    10. Démarrage
   ========================================================================== */
(function () {
  'use strict';

  /* 1. Configuration ------------------------------------------------------ */
  var QUESTIONS_PER_GAME = 10;
  var STORAGE_KEY = 'siraquiz.data.v1';
  var BANK = window.SIRA_QUESTIONS || { facile: [], moyen: [], difficile: [] };

  var LEVELS = {
    facile: {
      label: 'Facile', pips: 1,
      desc: "Les grands repères : naissance, révélation, Hégire et principaux compagnons."
    },
    moyen: {
      label: 'Moyen', pips: 2,
      desc: "L'entourage du Prophète ﷺ, les batailles et les grandes étapes à La Mecque et à Médine."
    },
    difficile: {
      label: 'Difficile', pips: 3,
      desc: "Chronologie fine, épisodes précis, ambassades et figures moins connues de la Sîra."
    }
  };
  var LEVEL_ORDER = ['facile', 'moyen', 'difficile'];

  var ERAS = {
    avant:  'Avant la prophétie',
    mecque: 'Période mecquoise',
    hijra:  "L'Hégire",
    medine: 'Période médinoise',
    fin:    'Dernières années'
  };

  /* 2. Utilitaires -------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k]; // uniquement pour du contenu interne de confiance
        else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', name === 'star8' ? '0 0 100 100' : '0 0 24 24');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + name);
    svg.appendChild(use);
    return svg;
  }

  /** Mélange de Fisher-Yates (copie). */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pct(score, total) { return total ? Math.round((score / total) * 100) : 0; }

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  var dateFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  var timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
  function fmtDate(ts) { var d = new Date(ts); return dateFmt.format(d) + ' à ' + timeFmt.format(d); }

  function fmtNum(n, digits) {
    return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
  }

  /** Retrouve une question par son identifiant (tous niveaux). */
  var QUESTION_INDEX = {};
  LEVEL_ORDER.forEach(function (lv) {
    (BANK[lv] || []).forEach(function (q) { QUESTION_INDEX[q.id] = q; });
  });

  /* 3. Store (localStorage) ---------------------------------------------- */
  var Store = {
    available: false,
    data: null,

    init: function () {
      try {
        var k = '__siraquiz_test__';
        window.localStorage.setItem(k, '1');
        window.localStorage.removeItem(k);
        this.available = true;
      } catch (e) {
        this.available = false;
      }
      this.data = this.load();
    },

    defaults: function () {
      return { version: 1, createdAt: Date.now(), history: [], seen: { facile: [], moyen: [], difficile: [] } };
    },

    /** Lecture + validation défensive (données corrompues => valeurs par défaut). */
    load: function () {
      var d = this.defaults();
      if (!this.available) return d;
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return d;
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.history)) {
          d.history = parsed.history.filter(function (h) {
            return h && LEVELS[h.level] && typeof h.score === 'number' && typeof h.date === 'number';
          });
        }
        if (parsed && parsed.seen) {
          LEVEL_ORDER.forEach(function (lv) {
            if (Array.isArray(parsed.seen[lv])) d.seen[lv] = parsed.seen[lv].filter(function (id) { return !!QUESTION_INDEX[id]; });
          });
        }
        if (parsed && parsed.createdAt) d.createdAt = parsed.createdAt;
      } catch (e) { /* données illisibles : on repart de zéro sans planter */ }
      return d;
    },

    save: function () {
      if (!this.available) return false;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        return true;
      } catch (e) {
        toast("Impossible d'enregistrer : la mémoire du navigateur est pleine ou bloquée.");
        return false;
      }
    },

    addResult: function (entry) {
      this.data.history.push(entry); // aucune limite : chaque partie crée une nouvelle entrée
      this.save();
    },

    markSeen: function (level, id) {
      var list = this.data.seen[level];
      var i = list.indexOf(id);
      if (i !== -1) list.splice(i, 1);
      list.push(id); // la fin de la liste = les plus récemment vues
      this.save();
    },

    resetSeen: function () {
      this.data.seen = { facile: [], moyen: [], difficile: [] };
      this.save();
    },

    clearAll: function () {
      if (this.available) {
        try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
      }
      this.data = this.defaults();
    },

    sizeInBytes: function () {
      if (!this.available) return 0;
      try { return (window.localStorage.getItem(STORAGE_KEY) || '').length * 2; } catch (e) { return 0; }
    }
  };

  /* 4. Statistiques ------------------------------------------------------- */
  function computeStats() {
    var h = Store.data.history;
    var s = {
      total: h.length, totalCorrect: 0, totalWrong: 0, avgScore: 0, avgPct: 0,
      byLevel: {}
    };
    LEVEL_ORDER.forEach(function (lv) { s.byLevel[lv] = { count: 0, best: null, avg: 0, sum: 0 }; });
    var sumPct = 0, sumScore = 0;
    h.forEach(function (e) {
      s.totalCorrect += e.score;
      s.totalWrong += (e.total - e.score);
      sumScore += e.score;
      sumPct += e.percent;
      var b = s.byLevel[e.level];
      b.count++;
      b.sum += e.score;
      if (!b.best || e.percent > b.best.percent || (e.percent === b.best.percent && e.date < b.best.date)) b.best = e;
    });
    if (h.length) { s.avgScore = sumScore / h.length; s.avgPct = Math.round(sumPct / h.length); }
    LEVEL_ORDER.forEach(function (lv) { var b = s.byLevel[lv]; b.avg = b.count ? b.sum / b.count : 0; });
    return s;
  }

  /* 5. Sélection des questions ------------------------------------------- */
  /**
   * Tire 10 questions pour un niveau :
   *  - jamais deux fois la même question dans une partie ;
   *  - priorité aux questions jamais vues (ou pas vues depuis le dernier cycle) ;
   *  - si le stock de questions « neuves » est insuffisant, on complète avec
   *    les questions vues IL Y A LE PLUS LONGTEMPS, puis un nouveau cycle commence.
   */
  function pickQuestions(level) {
    var pool = BANK[level] || [];
    var seen = Store.data.seen[level] || [];
    var seenSet = {};
    seen.forEach(function (id) { seenSet[id] = true; });

    var fresh = shuffle(pool.filter(function (q) { return !seenSet[q.id]; }));
    var chosen = fresh.slice(0, QUESTIONS_PER_GAME);

    if (chosen.length < QUESTIONS_PER_GAME) {
      var chosenSet = {};
      chosen.forEach(function (q) { chosenSet[q.id] = true; });
      // « seen » est ordonné de la plus ancienne à la plus récente
      var oldest = seen.map(function (id) { return QUESTION_INDEX[id]; })
        .filter(function (q) { return q && !chosenSet[q.id]; });
      var need = QUESTIONS_PER_GAME - chosen.length;
      // on mélange légèrement parmi les plus anciennes pour garder de la variété
      var candidates = shuffle(oldest.slice(0, Math.max(need, Math.ceil(oldest.length / 2))));
      chosen = chosen.concat(candidates.slice(0, need));
      // nouveau cycle : on oublie l'historique de rotation de ce niveau
      Store.data.seen[level] = [];
      Store.save();
    }
    return shuffle(chosen).map(function (q) {
      return { q: q, order: shuffle([0, 1, 2, 3]) }; // ordre d'affichage des réponses
    });
  }

  /* 6. Navigation --------------------------------------------------------- */
  var ROUTES = ['accueil', 'niveaux', 'quiz', 'bilan', 'revue', 'resultats', 'parametres'];
  var currentRoute = null;
  var suppressHashGuard = false;

  function go(route) {
    if (location.hash === '#' + route) render(route);
    else location.hash = route;
  }

  function onHashChange() {
    var route = (location.hash || '').replace('#', '') || 'accueil';
    if (ROUTES.indexOf(route) === -1) route = 'accueil';

    // Protection : quitter une partie en cours demande confirmation
    if (!suppressHashGuard && currentRoute === 'quiz' && route !== 'quiz' && game && !game.finished) {
      var target = route;
      history.replaceState(null, '', '#quiz');
      confirmDialog({
        title: 'Quitter la partie ?',
        text: "Votre progression dans cette partie sera perdue. Les parties terminées restent enregistrées.",
        ok: 'Quitter', cancel: 'Continuer la partie'
      }).then(function (yes) {
        if (yes) { game = null; go(target); }
      });
      return;
    }
    suppressHashGuard = false;
    render(route);
  }

  function render(route) {
    // Écrans dépendant d'un état en mémoire
    if (route === 'quiz' && !game) route = 'niveaux';
    if (route === 'bilan' && !lastResult) route = 'accueil';
    if (route === 'revue' && !reviewEntry) route = 'resultats';
    if (location.hash !== '#' + route) history.replaceState(null, '', '#' + route);

    currentRoute = route;
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove('is-active');
    var screen = $('screen-' + route);
    screen.classList.add('is-active');

    var navs = document.querySelectorAll('[data-nav]');
    for (var j = 0; j < navs.length; j++) {
      var on = navs[j].getAttribute('data-nav') === route;
      navs[j].classList.toggle('is-current', on);
      if (on) navs[j].setAttribute('aria-current', 'page'); else navs[j].removeAttribute('aria-current');
    }

    document.title = (route === 'accueil' ? '' : screen.getAttribute('data-title') + ' · ') + 'SiraQuiz';
    window.scrollTo(0, 0);

    switch (route) {
      case 'accueil': renderHome(); break;
      case 'niveaux': renderLevels(); break;
      case 'quiz': renderQuestion(); break;
      case 'bilan': renderResult(); break;
      case 'revue': renderReview(); break;
      case 'resultats': renderHistory(); break;
      case 'parametres': renderSettings(); break;
    }
  }

  /* 7a. Accueil ----------------------------------------------------------- */
  function levelCard(lv, stats, asButton) {
    var info = LEVELS[lv];
    var b = stats.byLevel[lv];
    var pips = el('span', { class: 'level-pips', 'aria-hidden': 'true' });
    for (var i = 1; i <= 3; i++) pips.appendChild(el('i', { class: i <= info.pips ? 'on' : '' }));

    var bestTxt = b.best
      ? el('span', { class: 'level-best' }, ['Meilleur : ', el('strong', { text: b.best.score + '/' + b.best.total })])
      : el('span', { class: 'level-best', text: 'Pas encore joué' });

    var children = [
      el('div', { class: 'level-top' }, [el('span', { class: 'chip', 'data-level': lv, text: (BANK[lv] || []).length + ' questions' }), pips]),
      el('h3', { text: info.label }),
      el('p', { class: 'level-desc', text: info.desc }),
      el('div', { class: 'level-foot' }, [bestTxt, el('span', { class: 'level-go' }, [asButton ? 'Jouer' : 'Découvrir', icon('i-arrow')])])
    ];

    if (asButton) {
      return el('button', {
        type: 'button', class: 'level-card',
        'aria-label': 'Jouer au niveau ' + info.label + (b.best ? ', meilleur score ' + b.best.score + ' sur ' + b.best.total : ''),
        onclick: function () { startGame(lv); }
      }, children);
    }
    return el('a', { href: '#niveaux', class: 'level-card' }, children);
  }

  function renderHome() {
    var s = computeStats();
    var best = null;
    Store.data.history.forEach(function (e) { if (!best || e.percent > best.percent) best = e; });

    var box = $('homeStats');
    box.innerHTML = '';
    [
      [fmtNum(s.total), s.total > 1 ? 'parties jouées' : 'partie jouée'],
      [best ? best.score + '/10' : '—', best ? 'meilleur score (' + LEVELS[best.level].label.toLowerCase() + ')' : 'meilleur score'],
      [s.total ? s.avgPct + ' %' : '—', 'réussite moyenne']
    ].forEach(function (d) {
      box.appendChild(el('div', { class: 'home-stat' }, [el('strong', { text: d[0] }), el('span', { text: d[1] })]));
    });

    var grid = $('homeLevels');
    grid.innerHTML = '';
    LEVEL_ORDER.forEach(function (lv) { grid.appendChild(levelCard(lv, s, false)); });
  }

  /* 7b. Choix du niveau ---------------------------------------------------- */
  function renderLevels() {
    var s = computeStats();
    var grid = $('levelCards');
    grid.innerHTML = '';
    LEVEL_ORDER.forEach(function (lv) { grid.appendChild(levelCard(lv, s, true)); });
  }

  /* 7c. Quiz -------------------------------------------------------------- */
  var game = null;        // partie en cours
  var lastResult = null;  // dernière partie terminée (pour l'écran bilan)
  var reviewEntry = null; // partie affichée dans l'écran de revue
  var reviewReturn = 'bilan';

  function startGame(level) {
    var qs = pickQuestions(level);
    if (qs.length < QUESTIONS_PER_GAME) {
      toast("Ce niveau ne contient pas assez de questions.");
      return;
    }
    game = { id: uid(), level: level, questions: qs, index: 0, answers: [], locked: false, finished: false, startedAt: Date.now() };
    buildPath();
    if (location.hash === '#quiz') render('quiz');
    else { suppressHashGuard = true; location.hash = 'quiz'; }
  }

  function buildPath() {
    var path = $('quizPath');
    path.innerHTML = '';
    for (var i = 0; i < QUESTIONS_PER_GAME; i++) path.appendChild(el('li', null, [icon('star8')]));
  }

  function updatePath() {
    var items = $('quizPath').children;
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      li.classList.remove('is-current', 'is-ok', 'is-ko');
      if (game.answers[i]) li.classList.add(game.answers[i].ok ? 'is-ok' : 'is-ko');
      else if (i === game.index) li.classList.add('is-current');
    }
  }

  function renderQuestion() {
    if (!game) return;
    var item = game.questions[game.index];
    var n = game.index + 1;
    var lvl = LEVELS[game.level];

    $('quizLevel').textContent = lvl.label;
    $('quizLevel').setAttribute('data-level', game.level);
    $('quizCount').textContent = 'Question ' + n + ' / ' + QUESTIONS_PER_GAME;
    $('quizScore').textContent = correctCount() + ' ✓';
    $('quizScore').setAttribute('aria-label', correctCount() + ' bonne(s) réponse(s)');
    var answered = game.answers.length;
    $('quizProgressFill').style.width = (answered / QUESTIONS_PER_GAME * 100) + '%';
    $('quizProgress').setAttribute('aria-valuenow', String(answered));
    updatePath();

    $('quizEra').textContent = ERAS[item.q.era] || '';
    $('quiz-question').textContent = item.q.q;

    var box = $('quizOptions');
    box.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    item.order.forEach(function (origIdx, pos) {
      var btn = el('button', {
        type: 'button', class: 'option', 'data-orig': String(origIdx),
        onclick: function () { answer(origIdx); }
      }, [
        el('span', { class: 'option-letter', 'aria-hidden': 'true', text: letters[pos] }),
        el('span', { class: 'option-text', text: item.q.a[origIdx] }),
        el('span', { class: 'option-icon' }, [icon('i-check')])
      ]);
      box.appendChild(btn);
    });

    $('quizFeedback').hidden = true;
    $('nextBtn').hidden = true;
    game.locked = false;

    var card = $('qcard');
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    $('quiz-question').focus({ preventScroll: true });
  }

  function correctCount() {
    return game ? game.answers.filter(function (a) { return a.ok; }).length : 0;
  }

  function answer(origIdx) {
    if (!game || game.locked) return;
    game.locked = true;
    var item = game.questions[game.index];
    var ok = origIdx === 0; // dans la banque, la bonne réponse est toujours la première
    game.answers.push({ id: item.q.id, chosen: origIdx, ok: ok });
    Store.markSeen(game.level, item.q.id);

    var buttons = $('quizOptions').querySelectorAll('.option');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var o = Number(b.getAttribute('data-orig'));
      b.disabled = true;
      if (o === 0) b.classList.add('is-correct');
      else if (o === origIdx) {
        b.classList.add('is-wrong');
        b.querySelector('.option-icon use').setAttribute('href', '#i-cross');
      } else b.classList.add('is-dim');
    }

    var fb = $('quizFeedback');
    fb.classList.toggle('is-ko', !ok);
    $('feedbackTitle').textContent = ok
      ? pickOne(['Bonne réponse !', 'Exactement !', 'Bien vu !', 'Tout à fait !'])
      : 'Pas tout à fait… La bonne réponse : ' + item.q.a[0];
    $('feedbackText').textContent = item.q.x;
    fb.hidden = false;

    var li = $('quizPath').children[game.index];
    li.classList.remove('is-current');
    li.classList.add(ok ? 'is-ok' : 'is-ko', 'pop');
    $('quizScore').textContent = correctCount() + ' ✓';
    $('quizProgressFill').style.width = (game.answers.length / QUESTIONS_PER_GAME * 100) + '%';
    $('quizProgress').setAttribute('aria-valuenow', String(game.answers.length));

    var next = $('nextBtn');
    var last = game.index === QUESTIONS_PER_GAME - 1;
    next.innerHTML = '';
    next.appendChild(document.createTextNode(last ? 'Voir mon résultat ' : 'Question suivante '));
    next.appendChild(icon('i-arrow'));
    next.hidden = false;
    next.focus({ preventScroll: true });
    // sur mobile, on fait défiler jusqu'à l'explication
    setTimeout(function () { fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
  }

  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }

  function nextQuestion() {
    if (!game || !game.locked) return;
    if (game.index < QUESTIONS_PER_GAME - 1) {
      game.index++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishGame();
    }
  }

  function finishGame() {
    var score = correctCount();
    var prevStats = computeStats().byLevel[game.level];
    var entry = {
      id: game.id,
      date: Date.now(),
      level: game.level,
      score: score,
      total: QUESTIONS_PER_GAME,
      percent: pct(score, QUESTIONS_PER_GAME),
      correct: score,
      wrong: QUESTIONS_PER_GAME - score,
      durationSec: Math.round((Date.now() - game.startedAt) / 1000),
      answers: game.answers.map(function (a) {
        var q = QUESTION_INDEX[a.id];
        // on garde aussi le texte : la revue reste lisible même si la banque évolue
        return { id: a.id, chosen: a.chosen, ok: a.ok, q: q.q, given: q.a[a.chosen], right: q.a[0] };
      })
    };
    Store.addResult(entry);
    game.finished = true;
    lastResult = { entry: entry, isNewBest: !prevStats.best || entry.percent > prevStats.best.percent, hadPrevious: !!prevStats.best };
    game = null;
    suppressHashGuard = true;
    location.hash = 'bilan';
  }

  function quitGame() {
    go('niveaux'); // la garde de navigation demande confirmation
  }

  /* 7d. Bilan ------------------------------------------------------------- */
  function resultMessage(p) {
    if (p === 100) return ['Mâshâ’Allâh, sans faute !', "Un parcours parfait. Vos connaissances de la Sîra sont remarquables : essayez le niveau supérieur ou une nouvelle série."];
    if (p >= 80)   return ['Excellent !', "Vous maîtrisez très bien ce niveau. Quelques détails à revoir dans la revue des réponses, et ce sera parfait."];
    if (p >= 60)   return ['Très bien !', "De solides bases. Relisez les explications des questions manquées : c'est ainsi que l'on progresse le plus."];
    if (p >= 40)   return ['Bon début', "Vous êtes sur le bon chemin. Chaque partie apporte de nouvelles connaissances : continuez !"];
    return ['Chaque pas compte', "La Sîra est riche et se découvre peu à peu. Lisez les explications, puis rejouez : les progrès viendront vite, in shâ’ Allâh."];
  }

  function renderResult() {
    var e = lastResult.entry;
    var msg = resultMessage(e.percent);
    $('resultLevel').textContent = 'Niveau ' + LEVELS[e.level].label.toLowerCase();
    $('resultScore').innerHTML = '';
    $('resultScore').appendChild(document.createTextNode(String(e.score)));
    $('resultScore').appendChild(el('small', { text: '/' + e.total }));
    $('resultPct').textContent = e.percent + ' %';
    $('result-title').textContent = msg[0];
    $('resultMsg').textContent = msg[1];
    $('resultOk').textContent = e.correct;
    $('resultKo').textContent = e.wrong;
    $('resultBest').textContent = lastResult.isNewBest
      ? (lastResult.hadPrevious ? '✦ Nouveau meilleur score pour ce niveau ✦' : '✦ Premier score enregistré pour ce niveau ✦')
      : '';

    var arc = $('rosetteArc');
    var C = 2 * Math.PI * 70;
    arc.style.transition = 'none';
    arc.style.strokeDashoffset = String(C);
    void arc.getBoundingClientRect();
    arc.style.transition = '';
    requestAnimationFrame(function () {
      arc.style.strokeDashoffset = String(C * (1 - e.percent / 100));
    });
    $('replayBtn').focus({ preventScroll: true });
  }

  /* 7e. Revue ------------------------------------------------------------- */
  function openReview(entry, from) {
    reviewEntry = entry;
    reviewReturn = from;
    go('revue');
  }

  function renderReview() {
    var e = reviewEntry;
    $('reviewMeta').textContent = 'Niveau ' + LEVELS[e.level].label.toLowerCase() + ' · ' + fmtDate(e.date) + ' · ' + e.score + '/' + e.total + ' (' + e.percent + ' %)';
    $('reviewBack').lastChild.textContent = reviewReturn === 'bilan' && lastResult && lastResult.entry.id === e.id ? ' Retour au bilan' : ' Retour à mes résultats';
    var list = $('reviewList');
    list.innerHTML = '';
    e.answers.forEach(function (a, i) {
      var q = QUESTION_INDEX[a.id];
      var qText = q ? q.q : a.q;
      var right = q ? q.a[0] : a.right;
      var given = q ? q.a[a.chosen] : a.given;
      var lines = [];
      if (a.ok) {
        lines.push(el('p', { class: 'ans-ok' }, [icon('i-check'), el('span', null, ['Votre réponse : ', el('strong', { text: given })])]));
      } else {
        lines.push(el('p', { class: 'ans-ko' }, [icon('i-cross'), el('span', null, ['Votre réponse : ', el('strong', { text: given || '—' })])]));
        lines.push(el('p', { class: 'ans-ok' }, [icon('i-check'), el('span', null, ['Bonne réponse : ', el('strong', { text: right })])]));
      }
      list.appendChild(el('li', { class: 'review-item' + (a.ok ? '' : ' is-ko') }, [
        el('div', { class: 'review-head' }, [el('span', { class: 'review-num', text: String(i + 1).padStart(2, '0') }), el('p', { class: 'review-q', text: qText })]),
        el('div', { class: 'review-ans' }, lines),
        q ? el('p', { class: 'review-x', text: q.x }) : null
      ]));
    });
  }

  /* 7f. Mes résultats ----------------------------------------------------- */
  var historyFilter = 'all';

  function ring(percent) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 56 56');
    svg.setAttribute('class', 'best-ring');
    svg.setAttribute('aria-hidden', 'true');
    var r = 24, C = 2 * Math.PI * r;
    var t = document.createElementNS(ns, 'circle');
    t.setAttribute('cx', '28'); t.setAttribute('cy', '28'); t.setAttribute('r', String(r)); t.setAttribute('class', 'trk');
    var v = document.createElementNS(ns, 'circle');
    v.setAttribute('cx', '28'); v.setAttribute('cy', '28'); v.setAttribute('r', String(r)); v.setAttribute('class', 'val');
    v.setAttribute('stroke-dasharray', String(C));
    v.setAttribute('stroke-dashoffset', String(C * (1 - (percent || 0) / 100)));
    v.setAttribute('transform', 'rotate(-90 28 28)');
    var tx = document.createElementNS(ns, 'text');
    tx.setAttribute('x', '28'); tx.setAttribute('y', '33'); tx.setAttribute('text-anchor', 'middle');
    tx.textContent = percent == null ? '—' : percent + '%';
    svg.appendChild(t); svg.appendChild(v); svg.appendChild(tx);
    return svg;
  }

  function renderHistory() {
    var s = computeStats();

    var grid = $('statGrid');
    grid.innerHTML = '';
    [
      [fmtNum(s.total), 'quiz effectués'],
      [s.total ? fmtNum(s.avgScore, 1) + '/10' : '—', 'moyenne générale'],
      [fmtNum(s.totalCorrect), 'bonnes réponses au total'],
      [s.total ? s.avgPct + ' %' : '—', 'taux de réussite moyen']
    ].forEach(function (d) {
      grid.appendChild(el('div', { class: 'stat' }, [el('strong', { text: d[0] }), el('span', { text: d[1] })]));
    });

    var bg = $('bestGrid');
    bg.innerHTML = '';
    LEVEL_ORDER.forEach(function (lv) {
      var b = s.byLevel[lv];
      bg.appendChild(el('div', { class: 'best' }, [
        ring(b.best ? b.best.percent : null),
        el('div', null, [
          el('h3', { text: LEVELS[lv].label }),
          el('p', { text: b.best ? 'Meilleur : ' + b.best.score + '/10' : 'Pas encore joué' }),
          el('p', { text: b.count ? b.count + ' partie' + (b.count > 1 ? 's' : '') + ' · moyenne ' + fmtNum(b.avg, 1) + '/10' : 'Lancez une partie pour commencer' })
        ])
      ]));
    });

    var btns = $('historyFilter').querySelectorAll('.filter-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-filter') === historyFilter;
      btns[i].classList.toggle('is-active', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    var list = $('historyList');
    list.innerHTML = '';
    var items = Store.data.history.slice().reverse().filter(function (e) {
      return historyFilter === 'all' || e.level === historyFilter;
    });
    items.forEach(function (e) {
      var btn = el('button', {
        type: 'button', class: 'history-item',
        'aria-label': 'Partie du ' + fmtDate(e.date) + ', niveau ' + LEVELS[e.level].label + ', ' + e.score + ' sur 10. Voir le détail',
        onclick: function () { openReview(e, 'resultats'); }
      }, [
        el('span', { class: 'h-score' }, [String(e.score), el('small', { text: '/10' })]),
        el('span', { class: 'h-main' }, [
          el('span', { class: 'h-date', text: fmtDate(e.date) }),
          el('span', { class: 'h-sub', text: LEVELS[e.level].label + ' · ' + e.percent + ' % · ' + e.correct + ' juste' + (e.correct > 1 ? 's' : '') + ', ' + e.wrong + ' erreur' + (e.wrong > 1 ? 's' : '') })
        ]),
        el('span', { class: 'h-bar', 'aria-hidden': 'true' }, [el('i', { style: 'width:' + e.percent + '%' })]),
        el('span', { class: 'h-go' }, [icon('i-arrow')])
      ]);
      list.appendChild(el('li', null, [btn]));
    });

    var empty = $('historyEmpty');
    empty.hidden = items.length > 0;
    if (!items.length) {
      empty.querySelector('p').textContent = Store.data.history.length
        ? 'Aucune partie à ce niveau pour le moment.'
        : 'Aucune partie pour le moment. Vos résultats apparaîtront ici.';
    }
  }

  /* 7g. Paramètres -------------------------------------------------------- */
  function renderSettings() {
    var s = computeStats();
    var info = $('storageInfo');
    info.innerHTML = '';
    var seenCount = LEVEL_ORDER.reduce(function (n, lv) { return n + Store.data.seen[lv].length; }, 0);
    [
      ['Sauvegarde locale', Store.available ? 'Active' : 'Indisponible'],
      ['Parties enregistrées', fmtNum(s.total)],
      ['Questions en rotation', fmtNum(seenCount)],
      ['Espace utilisé', fmtNum(Store.sizeInBytes() / 1024, 1) + ' Ko']
    ].forEach(function (kv) {
      info.appendChild(el('dt', { text: kv[0] }));
      info.appendChild(el('dd', { text: kv[1] }));
    });
    var total = LEVEL_ORDER.reduce(function (n, lv) { return n + (BANK[lv] || []).length; }, 0);
    $('bankInfo').textContent = 'Banque actuelle : ' + total + ' questions (' + LEVEL_ORDER.map(function (lv) { return (BANK[lv] || []).length + ' ' + LEVELS[lv].label.toLowerCase(); }).join(', ') + ').';
    renderInstall();
  }

  /* 8. Confirmation & notifications -------------------------------------- */
  var confirmResolve = null;

  function confirmDialog(opts) {
    var dlg = $('confirmDialog');
    $('confirmTitle').textContent = opts.title;
    $('confirmText').textContent = opts.text;
    $('confirmOk').textContent = opts.ok || 'Confirmer';
    $('confirmCancel').textContent = opts.cancel || 'Annuler';
    return new Promise(function (resolve) {
      confirmResolve = resolve;
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else { // très vieux navigateurs : repli natif
        closeConfirm(window.confirm(opts.title + '\n\n' + opts.text));
        return;
      }
      $('confirmCancel').focus();
    });
  }

  function closeConfirm(value) {
    var dlg = $('confirmDialog');
    if (dlg.open) dlg.close();
    if (confirmResolve) { var r = confirmResolve; confirmResolve = null; r(value); }
  }

  var toastTimer = null;
  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }

  /* 9. Installation (PWA) & service worker -------------------------------- */
  var deferredInstall = null;
  var isHttp = location.protocol === 'https:' || location.protocol === 'http:';

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function renderInstall() {
    var box = $('installBox');
    box.innerHTML = '';
    if (isStandalone()) {
      box.appendChild(el('p', { text: "SiraQuiz est installée sur cet appareil et fonctionne hors connexion." }));
      return;
    }
    if (!isHttp) {
      box.appendChild(el('p', { text: "Vous utilisez SiraQuiz en ouvrant directement le fichier index.html : l'application fonctionne pleinement, hors connexion, et vos résultats sont sauvegardés." }));
      box.appendChild(el('p', { class: 'install-note', text: "L'installation sur l'écran d'accueil n'est pas possible dans ce mode : les navigateurs l'exigent depuis une adresse web sécurisée (https). Pour l'activer, publiez le dossier sur un hébergement statique (voir le guide PDF). Vous pouvez aussi simplement ajouter ce fichier à vos favoris." }));
      return;
    }
    if (deferredInstall) {
      box.appendChild(el('p', { text: "Installez SiraQuiz comme une application : icône sur l'écran d'accueil, plein écran et fonctionnement hors connexion." }));
      box.appendChild(el('button', { type: 'button', class: 'btn btn-primary', text: 'Installer SiraQuiz', onclick: doInstall }));
      return;
    }
    if (isIOS()) {
      box.appendChild(el('p', { text: 'Sur iPhone ou iPad, dans Safari :' }));
      box.appendChild(el('ol', null, [
        el('li', { text: 'Touchez le bouton Partager (carré avec une flèche vers le haut).' }),
        el('li', { text: '« Sur l’écran d’accueil ».' }),
        el('li', { text: 'Validez avec « Ajouter ».' })
      ]));
      return;
    }
    box.appendChild(el('p', { text: "Ouvrez le menu de votre navigateur et choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ». Si l'option n'apparaît pas, votre navigateur ne prend pas en charge l'installation : SiraQuiz reste utilisable normalement." }));
  }

  function doInstall() {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function (choice) {
      if (choice && choice.outcome === 'accepted') toast('SiraQuiz est en cours d’installation.');
      deferredInstall = null;
      if (currentRoute === 'parametres') renderInstall();
    });
  }

  function setupPWA() {
    if (!isHttp) return; // en file:// : pas de manifeste ni de service worker (non pris en charge)
    var link = document.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.webmanifest';
    document.head.appendChild(link);

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstall = e;
      if (currentRoute === 'parametres') renderInstall();
    });
    window.addEventListener('appinstalled', function () {
      deferredInstall = null;
      if (currentRoute === 'parametres') renderInstall();
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () { /* hors ligne non disponible : sans incidence */ });
      });
    }
  }

  /* 10. Démarrage --------------------------------------------------------- */
  function bindEvents() {
    $('nextBtn').addEventListener('click', nextQuestion);
    $('quitQuiz').addEventListener('click', quitGame);
    $('replayBtn').addEventListener('click', function () { if (lastResult) startGame(lastResult.entry.level); });
    $('reviewBtn').addEventListener('click', function () { if (lastResult) openReview(lastResult.entry, 'bilan'); });
    $('reviewBack').addEventListener('click', function () {
      go(reviewReturn === 'bilan' && lastResult && reviewEntry && lastResult.entry.id === reviewEntry.id ? 'bilan' : 'resultats');
    });
    $('reviewReplay').addEventListener('click', function () { if (reviewEntry) startGame(reviewEntry.level); });

    $('historyFilter').addEventListener('click', function (ev) {
      var b = ev.target.closest('.filter-btn');
      if (!b) return;
      historyFilter = b.getAttribute('data-filter');
      renderHistory();
    });

    $('clearBtn').addEventListener('click', function () {
      confirmDialog({
        title: 'Effacer toutes vos données ?',
        text: "L'historique, les meilleurs scores et la progression enregistrés sur cet appareil seront définitivement supprimés. Cette action est irréversible.",
        ok: 'Tout effacer', cancel: 'Annuler'
      }).then(function (yes) {
        if (!yes) return;
        Store.clearAll();
        lastResult = null; reviewEntry = null;
        renderSettings();
        toast('Vos données ont été effacées.');
      });
    });

    $('resetSeenBtn').addEventListener('click', function () {
      confirmDialog({
        title: 'Réinitialiser la rotation ?',
        text: 'Toutes les questions pourront de nouveau être tirées. Vos résultats ne sont pas modifiés.',
        ok: 'Réinitialiser', cancel: 'Annuler'
      }).then(function (yes) {
        if (!yes) return;
        Store.resetSeen();
        renderSettings();
        toast('La rotation des questions a été réinitialisée.');
      });
    });

    // Fenêtre de confirmation
    $('confirmOk').addEventListener('click', function () { closeConfirm(true); });
    $('confirmCancel').addEventListener('click', function () { closeConfirm(false); });
    $('confirmDialog').addEventListener('cancel', function (e) { e.preventDefault(); closeConfirm(false); }); // touche Échap
    $('confirmDialog').addEventListener('click', function (e) { if (e.target === this) closeConfirm(false); }); // clic sur le fond

    // Raccourcis clavier pendant le quiz
    document.addEventListener('keydown', function (e) {
      if (currentRoute !== 'quiz' || !game || $('confirmDialog').open) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (!game.locked && /^[1-4]$/.test(k)) {
        var btn = $('quizOptions').children[Number(k) - 1];
        if (btn) btn.click();
      } else if (!game.locked && /^[a-dA-D]$/.test(k)) {
        var b2 = $('quizOptions').children['abcd'.indexOf(k.toLowerCase())];
        if (b2) b2.click();
      } else if (game.locked && (k === 'Enter' || k === 'ArrowRight') && document.activeElement !== $('nextBtn')) {
        e.preventDefault();
        nextQuestion();
      }
    });

    // Synchronisation si l'application est ouverte dans plusieurs onglets
    window.addEventListener('storage', function (e) {
      if (e.key !== STORAGE_KEY && e.key !== null) return;
      Store.data = Store.load();
      if (currentRoute && currentRoute !== 'quiz') render(currentRoute);
    });

    window.addEventListener('hashchange', onHashChange);
  }

  function boot() {
    Store.init();
    if (!Store.available) $('storageWarning').hidden = false;
    bindEvents();
    setupPWA();
    onHashChange();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
