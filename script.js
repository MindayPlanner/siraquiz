/* ==========================================================================
   SiraQuiz — Logique de l'application (version 2 : niveaux 1 à 100)
   --------------------------------------------------------------------------
   Aucune donnée ne quitte l'appareil : ce fichier n'effectue aucune requête
   réseau. Toute la persistance passe par localStorage (module Store).
   Les règles de progression (XP, niveaux, tirage) sont dans progression.js ;
   les questions sont dans le dossier data/.

   Sommaire :
     1. Configuration
     2. Utilitaires
     3. Store (localStorage) + migration des données de la version 1
     4. Progression (XP, niveau) et statistiques
     5. Navigation (routes par #ancre)
     6. Écrans : accueil, nouvelle partie, quiz, bilan, revue, résultats, paramètres
     7. Passage de niveau, fenêtre de confirmation, notifications
     8. Installation (PWA) & service worker
     9. Démarrage
   ========================================================================== */
(function () {
  'use strict';

  /* 1. Configuration ------------------------------------------------------ */
  var C = window.SIRAQUIZ_CONFIG;
  var BANK = window.SIRAQUIZ_BANK || [];
  var THEMES = C.THEMES, THEME_ORDER = C.THEME_ORDER;
  var QUESTIONS_PER_GAME = C.SELECTION.QUESTIONS_PER_GAME;
  var STORAGE_KEY = 'siraquiz.data.v2';
  var LEGACY_KEY = 'siraquiz.data.v1';      // données de la première version
  var LEGACY_LEVELS = { facile: 'Facile', moyen: 'Moyen', difficile: 'Difficile' };

  var ERAS = {
    avant:  'Avant la prophétie',
    mecque: 'Période mecquoise',
    hijra:  "L'Hégire",
    medine: 'Période médinoise',
    fin:    'Dernières années'
  };

  /* Index des questions par identifiant, et nombre de questions par thème */
  var QUESTION_INDEX = {}, THEME_COUNT = {};
  BANK.forEach(function (q) {
    if (!q.s) return; // sécurité : une question sans source n'est jamais utilisée
    QUESTION_INDEX[q.id] = q;
    THEME_COUNT[q.theme] = (THEME_COUNT[q.theme] || 0) + 1;
  });
  BANK = BANK.filter(function (q) { return !!q.s; });

  /* 2. Utilitaires -------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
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
  function pickOne(list) { return list[Math.floor(Math.random() * list.length)]; }

  var dateFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  var timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
  function fmtDate(ts) { var d = new Date(ts); return dateFmt.format(d) + ' à ' + timeFmt.format(d); }
  function fmtNum(n, digits) {
    return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
  }
  function themeLabel(key) { return key === 'all' ? 'Tous les thèmes' : (THEMES[key] ? THEMES[key].label : key); }
  function themeShort(key) { return key === 'all' ? 'Tous les thèmes' : (THEMES[key] ? THEMES[key].short : key); }

  /* 3. Store (localStorage) ---------------------------------------------- */
  var Store = {
    available: false,
    data: null,
    migrated: null, // informations sur une migration effectuée à ce démarrage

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
      return { version: 2, createdAt: Date.now(), xp: 0, level: 1, validated: {}, recent: [], history: [] };
    },

    read: function (key) {
      try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    },

    /** Lecture + validation défensive ; migration automatique depuis la version 1. */
    load: function () {
      var d = this.defaults();
      if (!this.available) return d;
      var parsed = this.read(STORAGE_KEY);
      if (!parsed) {
        var legacy = this.read(LEGACY_KEY);
        if (legacy && Array.isArray(legacy.history)) {
          d = this.migrateFromV1(legacy);
          if (this.persist(d)) {
            try { window.localStorage.removeItem(LEGACY_KEY); } catch (e) { /* ignore */ }
          }
        }
        return d;
      }
      if (typeof parsed.xp === 'number' && parsed.xp >= 0) d.xp = parsed.xp;
      if (typeof parsed.level === 'number') d.level = Math.min(C.MAX_LEVEL, Math.max(1, Math.floor(parsed.level)));
      if (parsed.validated && typeof parsed.validated === 'object') d.validated = parsed.validated;
      if (Array.isArray(parsed.recent)) d.recent = parsed.recent.slice(-C.SELECTION.RECENT_MEMORY);
      if (Array.isArray(parsed.history)) d.history = parsed.history.filter(function (h) { return h && typeof h.score === 'number' && typeof h.date === 'number'; });
      if (parsed.createdAt) d.createdAt = parsed.createdAt;
      if (parsed.migration) d.migration = parsed.migration;
      // Le niveau ne diminue jamais, même si les barèmes changent
      d.level = Math.max(d.level, C.levelFromXp(d.xp));
      return d;
    },

    /**
     * Migration des données de la version 1 (niveaux Facile/Moyen/Difficile).
     * - Toutes les anciennes parties sont conservées dans l'historique.
     * - Les bonnes réponses passées sur des questions toujours présentes sont
     *   comptées comme « validées » et rapportent leurs XP (une seule fois).
     */
    migrateFromV1: function (old) {
      var d = this.defaults();
      var gained = 0;
      d.history = old.history.filter(function (h) { return h && typeof h.score === 'number' && typeof h.date === 'number'; })
        .map(function (h) {
          (h.answers || []).forEach(function (a) {
            var q = QUESTION_INDEX[a.id];
            if (a.ok && q && !d.validated[a.id]) {
              d.validated[a.id] = 1;
              gained += C.XP_BY_TIER[q.t];
            }
          });
          return {
            id: h.id || uid(), v: 1, date: h.date, legacyLevel: h.level,
            theme: 'sira', themes: ['sira'],
            score: h.score, total: h.total || 10, percent: h.percent, correct: h.correct, wrong: h.wrong,
            durationSec: h.durationSec, xpGained: 0, levelStart: null, levelEnd: null,
            answers: (h.answers || []).map(function (a) {
              return { id: a.id, chosen: a.chosen, ok: a.ok, theme: 'sira', xp: 0, q: a.q, given: a.given, right: a.right };
            })
          };
        });
      var seen = [];
      if (old.seen) Object.keys(old.seen).forEach(function (k) { if (Array.isArray(old.seen[k])) seen = seen.concat(old.seen[k]); });
      d.recent = seen.filter(function (id) { return QUESTION_INDEX[id]; }).slice(-C.SELECTION.RECENT_MEMORY);
      d.xp = gained;
      d.level = C.levelFromXp(gained);
      if (old.createdAt) d.createdAt = old.createdAt;
      d.migration = { from: 1, date: Date.now(), games: d.history.length, xp: gained };
      this.migrated = d.migration;
      return d;
    },

    persist: function (data) {
      if (!this.available) return false;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
      } catch (e) {
        // Mémoire pleine : on allège les plus anciennes parties (textes recopiés),
        // sans jamais supprimer une partie ni ses identifiants de questions.
        if (this.compact(data)) {
          try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; } catch (e2) { /* suite */ }
        }
        toast("Impossible d'enregistrer : la mémoire du navigateur est pleine ou bloquée.");
        return false;
      }
    },

    compact: function (data) {
      var changed = false;
      var half = Math.floor(data.history.length / 2);
      for (var i = 0; i < half; i++) {
        (data.history[i].answers || []).forEach(function (a) {
          if (a.q || a.given || a.right || a.s) { delete a.q; delete a.given; delete a.right; delete a.s; changed = true; }
        });
      }
      return changed;
    },

    save: function () { return this.persist(this.data); },

    /** Ajoute des XP ; le niveau est recalculé et ne peut jamais baisser. */
    addXp: function (amount) {
      var before = this.data.level;
      this.data.xp += Math.max(0, amount);
      this.data.level = Math.min(C.MAX_LEVEL, Math.max(this.data.level, C.levelFromXp(this.data.xp)));
      return { before: before, after: this.data.level };
    },

    markAnswered: function (id, ok) {
      var r = this.data.recent;
      var i = r.indexOf(id);
      if (i !== -1) r.splice(i, 1);
      r.push(id);
      if (r.length > C.SELECTION.RECENT_MEMORY) r.splice(0, r.length - C.SELECTION.RECENT_MEMORY);
      if (ok) this.data.validated[id] = (this.data.validated[id] || 0) + 1;
    },

    addResult: function (entry) {
      this.data.history.push(entry); // aucune limite : chaque partie crée une nouvelle entrée
      this.save();
    },

    resetRecent: function () {
      this.data.recent = [];
      this.save();
    },

    clearAll: function () {
      if (this.available) {
        try { window.localStorage.removeItem(STORAGE_KEY); window.localStorage.removeItem(LEGACY_KEY); } catch (e) { /* ignore */ }
      }
      this.data = this.defaults();
    },

    sizeInBytes: function () {
      if (!this.available) return 0;
      try { return (window.localStorage.getItem(STORAGE_KEY) || '').length * 2; } catch (e) { return 0; }
    }
  };

  /* 4. Progression & statistiques ---------------------------------------- */
  function computeStats() {
    var h = Store.data.history;
    var s = { total: h.length, totalCorrect: 0, avgScore: 0, avgPct: 0, best: null, byTheme: {} };
    THEME_ORDER.forEach(function (t) { s.byTheme[t] = { answered: 0, correct: 0, validated: 0, total: THEME_COUNT[t] || 0 }; });
    var sumPct = 0, sumScore = 0;
    h.forEach(function (e) {
      s.totalCorrect += e.score;
      sumScore += e.score;
      sumPct += e.percent;
      if (!s.best || e.percent > s.best.percent) s.best = e;
      (e.answers || []).forEach(function (a) {
        var th = a.theme || (QUESTION_INDEX[a.id] && QUESTION_INDEX[a.id].theme) || 'sira';
        if (!s.byTheme[th]) return;
        s.byTheme[th].answered++;
        if (a.ok) s.byTheme[th].correct++;
      });
    });
    Object.keys(Store.data.validated).forEach(function (id) {
      var q = QUESTION_INDEX[id];
      if (q && s.byTheme[q.theme]) s.byTheme[q.theme].validated++;
    });
    if (h.length) { s.avgScore = sumScore / h.length; s.avgPct = Math.round(sumPct / h.length); }
    return s;
  }

  function validatedCount() {
    return Object.keys(Store.data.validated).filter(function (id) { return QUESTION_INDEX[id]; }).length;
  }

  /* Indicateur de niveau en haut à droite (en-tête) ---------------------
     Créé par ce script avec ses propres styles, pour ne modifier qu'un fichier. */
  var LEVEL_BADGE_CSS =
    '.level-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 6px;margin-right:4px;border-radius:999px;' +
    'background:var(--paper);border:1px solid var(--line);color:var(--olive-900);text-decoration:none;font-size:.88rem;font-weight:600;' +
    'box-shadow:var(--shadow-1);position:relative;overflow:hidden;transition:border-color .2s,transform .2s;-webkit-tap-highlight-color:transparent}' +
    '.level-badge:hover{border-color:var(--sage-400)}' +
    '.level-badge svg{width:26px;height:26px;flex:none}' +
    '.level-badge svg use{fill:var(--sage-100);stroke:var(--olive);stroke-width:7}' +
    '.level-badge-num{font-family:var(--serif);font-size:1rem;font-variant-numeric:tabular-nums}' +
    '.level-badge-lbl{color:var(--muted);font-weight:500}' +
    '.level-badge-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,var(--olive),var(--gold));transition:width .6s var(--ease)}' +
    '.level-badge.is-up{animation:levelBadgeUp .7s var(--ease)}' +
    '@keyframes levelBadgeUp{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}' +
    '@media (max-width:560px){.level-badge{padding:4px 10px 4px 5px;margin-right:2px}.level-badge svg{width:22px;height:22px}}';

  var levelBadge = null, levelBadgeShown = null;

  function createLevelBadge() {
    var style = document.createElement('style');
    style.textContent = LEVEL_BADGE_CSS;
    document.head.appendChild(style);
    levelBadge = el('a', { href: '#resultats', class: 'level-badge' }, [
      icon('star8'),
      el('span', { class: 'level-badge-lbl', text: 'Niv.' }),
      el('span', { class: 'level-badge-num', text: '1' }),
      el('span', { class: 'level-badge-bar', 'aria-hidden': 'true' })
    ]);
    var nav = document.querySelector('.topnav');
    nav.insertBefore(levelBadge, nav.firstChild);
  }

  function updateLevelBadge() {
    if (!levelBadge) return;
    var d = Store.data, p = C.levelProgress(d.xp, d.level);
    levelBadge.querySelector('.level-badge-num').textContent = String(d.level);
    levelBadge.querySelector('.level-badge-bar').style.width = p.pct + '%';
    var label = 'Niveau ' + d.level + ' sur ' + C.MAX_LEVEL + (p.max ? ' (niveau maximal)' : ', ' + p.pct + ' % vers le niveau ' + (d.level + 1)) + ' · ' + fmtNum(d.xp) + ' XP';
    levelBadge.setAttribute('aria-label', label + '. Voir mes résultats');
    levelBadge.title = label;
    if (levelBadgeShown !== null && d.level > levelBadgeShown) {
      levelBadge.classList.remove('is-up'); void levelBadge.offsetWidth; levelBadge.classList.add('is-up');
    }
    levelBadgeShown = d.level;
  }

  /** Carte de progression (niveau, étape, barre d'XP). */
  function progressCard(container, compact) {
    var d = Store.data;
    var p = C.levelProgress(d.xp, d.level);
    var phase = C.phaseForLevel(d.level);
    var phaseIdx = C.PHASES.indexOf(phase) + 1;
    container.innerHTML = '';
    var emblem = el('div', { class: 'pc-emblem', 'aria-hidden': 'true' }, [icon('star8'), el('span', { text: String(d.level) })]);
    var meta = p.max
      ? [el('span', { text: fmtNum(d.xp) + ' XP au total' }), el('span', { text: 'Niveau maximal atteint' })]
      : [el('span', { text: fmtNum(p.into) + ' / ' + fmtNum(p.needed) + ' XP' }), el('span', { text: p.pct + ' % vers le niveau ' + (d.level + 1) })];
    container.appendChild(emblem);
    container.appendChild(el('div', { class: 'pc-body' }, [
      el('p', { class: 'pc-phase', text: 'Étape ' + phaseIdx + ' / ' + C.PHASES.length + ' · ' + phase.name }),
      el('h2', { class: 'pc-level', text: 'Niveau ' + d.level + (compact ? '' : ' sur ' + C.MAX_LEVEL) }),
      el('div', { class: 'xpbar', role: 'progressbar', 'aria-label': 'Progression vers le niveau suivant', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(p.pct) }, [el('i', { style: 'width:' + p.pct + '%' })]),
      el('p', { class: 'pc-meta' }, meta),
      compact ? null : el('p', { class: 'pc-desc', text: phase.desc })
    ]));
  }

  /* 5. Navigation --------------------------------------------------------- */
  var ROUTES = ['accueil', 'jouer', 'quiz', 'bilan', 'revue', 'resultats', 'parametres'];
  var ALIASES = { niveaux: 'jouer' };
  var currentRoute = null;
  var suppressHashGuard = false;

  function go(route) {
    if (location.hash === '#' + route) render(route);
    else location.hash = route;
  }

  function onHashChange() {
    var route = (location.hash || '').replace('#', '') || 'accueil';
    if (ALIASES[route]) route = ALIASES[route];
    if (ROUTES.indexOf(route) === -1) route = 'accueil';

    // Protection : quitter une partie en cours demande confirmation
    if (!suppressHashGuard && currentRoute === 'quiz' && route !== 'quiz' && game && !game.finished) {
      var target = route;
      history.replaceState(null, '', '#quiz');
      confirmDialog({
        title: 'Quitter la partie ?',
        text: "Cette partie ne sera pas enregistrée dans l'historique. Les XP déjà gagnés restent acquis.",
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
    if (route === 'quiz' && !game) route = 'jouer';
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

    updateLevelBadge();
    switch (route) {
      case 'accueil': renderHome(); break;
      case 'jouer': renderPlay(); break;
      case 'quiz': renderQuestion(); break;
      case 'bilan': renderResult(); break;
      case 'revue': renderReview(); break;
      case 'resultats': renderHistory(); break;
      case 'parametres': renderSettings(); break;
    }
  }

  /* 6a. Accueil ----------------------------------------------------------- */
  function themeCard(key, stats, primary) {
    var isAll = key === 'all';
    var b = isAll ? null : stats.byTheme[key];
    var done = isAll ? validatedCount() : b.validated;
    var total = isAll ? BANK.length : b.total;
    var ratio = total ? Math.round(done / total * 100) : 0;
    return el('button', {
      type: 'button', class: 'level-card theme-card' + (primary ? ' theme-card--all' : ''), 'data-theme': key,
      'aria-label': 'Jouer : ' + themeLabel(key) + '. ' + done + ' questions validées sur ' + total + '.',
      onclick: function () { startGame(key); }
    }, [
      el('div', { class: 'level-top' }, [
        el('span', { class: 'chip', 'data-theme': key, text: primary ? 'Recommandé' : (total + ' questions') }),
        el('span', { class: 'theme-icon' }, [icon(isAll ? 'th-all' : 'th-' + key)])
      ]),
      el('h3', { text: themeLabel(key) }),
      el('p', { class: 'level-desc', text: isAll ? 'Un mélange équilibré des cinq thèmes, adapté à votre niveau. Le mode conseillé pour progresser.' : THEMES[key].desc }),
      el('div', { class: 'theme-progress', 'aria-hidden': 'true' }, [el('i', { style: 'width:' + ratio + '%' })]),
      el('div', { class: 'level-foot' }, [
        el('span', { class: 'level-best' }, [el('strong', { text: String(done) }), ' / ' + total + ' validées']),
        el('span', { class: 'level-go' }, ['Jouer', icon('i-arrow')])
      ])
    ]);
  }

  function renderHome() {
    var s = computeStats();
    progressCard($('homeProgress'), false);

    var box = $('homeStats');
    box.innerHTML = '';
    [
      [fmtNum(s.total), s.total > 1 ? 'quiz terminés' : 'quiz terminé'],
      [fmtNum(s.totalCorrect), s.totalCorrect > 1 ? 'bonnes réponses' : 'bonne réponse'],
      [fmtNum(Store.data.xp), 'XP au total']
    ].forEach(function (d) {
      box.appendChild(el('div', { class: 'home-stat' }, [el('strong', { text: d[0] }), el('span', { text: d[1] })]));
    });

    var grid = $('homeThemes');
    grid.innerHTML = '';
    THEME_ORDER.forEach(function (t) { grid.appendChild(themeCard(t, s, false)); });
  }

  /* 6b. Nouvelle partie --------------------------------------------------- */
  function renderPlay() {
    var s = computeStats();
    progressCard($('playProgress'), true);
    var all = $('playAll');
    all.innerHTML = '';
    all.appendChild(themeCard('all', s, true));
    var grid = $('themeCards');
    grid.innerHTML = '';
    THEME_ORDER.forEach(function (t) { grid.appendChild(themeCard(t, s, false)); });
  }

  /* 6c. Quiz -------------------------------------------------------------- */
  var game = null;        // partie en cours
  var lastResult = null;  // dernière partie terminée (pour l'écran bilan)
  var reviewEntry = null; // partie affichée dans l'écran de revue
  var reviewReturn = 'bilan';

  function startGame(theme) {
    theme = theme || 'all';
    var qs = C.pickQuestions(BANK, {
      level: Store.data.level, theme: theme, validated: Store.data.validated, recent: Store.data.recent
    });
    if (qs.length < QUESTIONS_PER_GAME) {
      toast("Ce thème ne contient pas assez de questions.");
      return;
    }
    game = {
      id: uid(), theme: theme, index: 0, answers: [], locked: false, finished: false, startedAt: Date.now(),
      levelStart: Store.data.level, xpStart: Store.data.xp, xpGained: 0,
      questions: qs.map(function (q) { return { q: q, order: shuffle([0, 1, 2, 3]) }; })
    };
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

  function correctCount() {
    return game ? game.answers.filter(function (a) { return a.ok; }).length : 0;
  }

  function updateQuizCounters() {
    $('quizScore').textContent = correctCount() + ' ✓';
    $('quizScore').setAttribute('aria-label', correctCount() + ' bonne(s) réponse(s)');
    $('quizXp').textContent = '+' + game.xpGained + ' XP';
    var answered = game.answers.length;
    $('quizProgressFill').style.width = (answered / QUESTIONS_PER_GAME * 100) + '%';
    $('quizProgress').setAttribute('aria-valuenow', String(answered));
  }

  function renderQuestion() {
    if (!game) return;
    var item = game.questions[game.index];
    var q = item.q;

    $('quizLevel').textContent = 'Niv. ' + Store.data.level;
    $('quizCount').textContent = 'Question ' + (game.index + 1) + ' / ' + QUESTIONS_PER_GAME;
    updateQuizCounters();
    updatePath();

    var eraTxt = themeShort(q.theme) + (q.era && ERAS[q.era] ? ' · ' + ERAS[q.era] : '');
    $('quizEra').textContent = eraTxt;
    $('quizEra').setAttribute('data-theme', q.theme);
    $('quiz-question').textContent = q.q;

    var box = $('quizOptions');
    box.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    item.order.forEach(function (origIdx, pos) {
      box.appendChild(el('button', {
        type: 'button', class: 'option', 'data-orig': String(origIdx),
        onclick: function () { answer(origIdx); }
      }, [
        el('span', { class: 'option-letter', 'aria-hidden': 'true', text: letters[pos] }),
        el('span', { class: 'option-text', text: q.a[origIdx] }),
        el('span', { class: 'option-icon' }, [icon('i-check')])
      ]));
    });

    $('quizFeedback').hidden = true;
    $('nextBtn').hidden = true;
    game.locked = false;

    var card = $('qcard');
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    $('quiz-question').focus({ preventScroll: true });
  }

  function answer(origIdx) {
    if (!game || game.locked) return;
    game.locked = true;
    var item = game.questions[game.index];
    var q = item.q;
    var ok = origIdx === 0; // dans la banque, la bonne réponse est toujours la première
    var alreadyValidated = !!Store.data.validated[q.id];
    var xp = ok ? C.xpForQuestion(q, alreadyValidated ? 1 : 0) : 0;

    game.answers.push({ id: q.id, chosen: origIdx, ok: ok, xp: xp, theme: q.theme, t: q.t });
    game.xpGained += xp;
    Store.markAnswered(q.id, ok);
    var lv = Store.addXp(xp);
    updateLevelBadge();
    Store.save(); // XP et niveau sauvegardés immédiatement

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
    $('feedbackTitle').textContent = ok ? pickOne(['Bonne réponse !', 'Exactement !', 'Bien vu !', 'Tout à fait !']) : 'Mauvaise réponse';
    $('feedbackAnswer').innerHTML = '';
    $('feedbackAnswer').appendChild(document.createTextNode('La bonne réponse : '));
    $('feedbackAnswer').appendChild(el('strong', { text: q.a[0] }));
    $('feedbackText').textContent = q.x;
    $('feedbackSource').textContent = q.s;
    var fxp = $('feedbackXp');
    fxp.className = 'feedback-xp' + (xp ? ' is-gain' : '');
    fxp.textContent = xp ? '+' + xp + ' XP' : (ok ? 'Déjà validée · 0 XP' : '0 XP');
    fxp.title = ok && !xp ? 'Cette question avait déjà été réussie : elle compte pour la révision, sans XP.' : '';
    fb.hidden = false;

    var li = $('quizPath').children[game.index];
    li.classList.remove('is-current');
    li.classList.add(ok ? 'is-ok' : 'is-ko', 'pop');
    updateQuizCounters();
    $('quizLevel').textContent = 'Niv. ' + Store.data.level;

    var next = $('nextBtn');
    var last = game.index === QUESTIONS_PER_GAME - 1;
    next.innerHTML = '';
    next.appendChild(document.createTextNode(last ? 'Voir mon résultat ' : 'Question suivante '));
    next.appendChild(icon('i-arrow'));
    next.hidden = false;
    next.focus({ preventScroll: true });
    setTimeout(function () { fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);

    if (lv.after > lv.before) showLevelUp(lv.before, lv.after);
  }

  function nextQuestion() {
    if (!game || !game.locked || !$('levelUp').hidden) return;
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
    var prevStats = computeStats();
    var themesMet = [];
    game.answers.forEach(function (a) { if (themesMet.indexOf(a.theme) === -1) themesMet.push(a.theme); });
    var entry = {
      id: game.id, v: 2,
      date: Date.now(),
      theme: game.theme,
      themes: themesMet,
      levelStart: game.levelStart,
      levelEnd: Store.data.level,
      xpStart: game.xpStart,
      xpEnd: Store.data.xp,
      xpGained: game.xpGained,
      score: score,
      total: QUESTIONS_PER_GAME,
      percent: pct(score, QUESTIONS_PER_GAME),
      correct: score,
      wrong: QUESTIONS_PER_GAME - score,
      durationSec: Math.round((Date.now() - game.startedAt) / 1000),
      answers: game.answers.map(function (a) {
        var q = QUESTION_INDEX[a.id];
        // Explication et source restent liées à la question par son identifiant ;
        // le texte de la question, des réponses et la source sont aussi recopiés.
        return { id: a.id, chosen: a.chosen, ok: a.ok, xp: a.xp, theme: a.theme, t: a.t, q: q.q, given: q.a[a.chosen], right: q.a[0], s: q.s };
      })
    };
    Store.addResult(entry);
    game.finished = true;
    lastResult = { entry: entry, isNewBest: !!prevStats.best && entry.percent > prevStats.best.percent };
    game = null;
    suppressHashGuard = true;
    location.hash = 'bilan';
  }

  function quitGame() { go('jouer'); }

  /* 6d. Bilan ------------------------------------------------------------- */
  function resultMessage(p) {
    if (p === 100) return ['Mâshâ’Allâh, sans faute !', "Un parcours parfait. Continuez : les prochaines questions seront plus exigeantes."];
    if (p >= 80)   return ['Excellent !', "Très belle partie. Quelques détails à revoir dans la revue des réponses, et ce sera parfait."];
    if (p >= 60)   return ['Très bien !', "De solides connaissances. Relisez les explications et les sources des questions manquées : c'est ainsi que l'on progresse le plus."];
    if (p >= 40)   return ['Bon début', "Vous êtes sur le bon chemin. Les questions manquées reviendront plus tard et rapporteront encore leurs XP."];
    return ['Chaque pas compte', "Le savoir s'acquiert peu à peu. Lisez les explications, puis rejouez : les progrès viendront vite, in shâ’ Allâh."];
  }

  function renderResult() {
    var e = lastResult.entry;
    var msg = resultMessage(e.percent);
    $('resultLevel').textContent = themeLabel(e.theme);
    $('resultScore').innerHTML = '';
    $('resultScore').appendChild(document.createTextNode(String(e.score)));
    $('resultScore').appendChild(el('small', { text: '/' + e.total }));
    $('resultPct').textContent = e.percent + ' %';
    $('result-title').textContent = msg[0];
    $('resultMsg').textContent = msg[1];
    $('resultOk').textContent = e.correct;
    $('resultKo').textContent = e.wrong;
    $('resultBest').textContent = e.levelEnd > e.levelStart
      ? '✦ Niveau ' + e.levelEnd + ' atteint ✦'
      : (lastResult.isNewBest ? '✦ Nouveau meilleur score ✦' : '');

    // Bloc d'expérience
    var d = Store.data;
    var p = C.levelProgress(d.xp, d.level);
    $('resultXp').textContent = '+' + e.xpGained + ' XP';
    $('resultLevelLine').textContent = e.levelEnd > e.levelStart ? 'Niveau ' + e.levelStart + ' → ' + e.levelEnd : 'Niveau ' + e.levelEnd;
    $('resultXpBar').style.width = p.pct + '%';
    var revised = e.answers.filter(function (a) { return a.ok && !a.xp; }).length;
    var note = p.max ? 'Niveau maximal atteint · ' + fmtNum(d.xp) + ' XP au total'
      : fmtNum(p.remaining) + ' XP avant le niveau ' + (d.level + 1) + ' · ' + fmtNum(d.xp) + ' XP au total';
    if (revised) note += ' · ' + revised + ' question' + (revised > 1 ? 's' : '') + ' déjà validée' + (revised > 1 ? 's' : '') + ' (révision, sans XP)';
    $('resultXpNote').textContent = note;

    var arc = $('rosetteArc');
    var Cc = 2 * Math.PI * 70;
    arc.style.transition = 'none';
    arc.style.strokeDashoffset = String(Cc);
    void arc.getBoundingClientRect();
    arc.style.transition = '';
    requestAnimationFrame(function () { arc.style.strokeDashoffset = String(Cc * (1 - e.percent / 100)); });
    $('replayBtn').focus({ preventScroll: true });
  }

  /* 6e. Revue ------------------------------------------------------------- */
  function openReview(entry, from) {
    reviewEntry = entry;
    reviewReturn = from;
    go('revue');
  }

  function entryLabel(e) {
    return e.v === 1 ? 'Ancienne version · ' + (LEGACY_LEVELS[e.legacyLevel] || '') : themeLabel(e.theme);
  }

  function renderReview() {
    var e = reviewEntry;
    var lvl = e.v === 2 ? ' · Niveau ' + e.levelStart + (e.levelEnd > e.levelStart ? ' → ' + e.levelEnd : '') + ' · +' + e.xpGained + ' XP' : '';
    $('reviewMeta').textContent = entryLabel(e) + ' · ' + fmtDate(e.date) + ' · ' + e.score + '/' + e.total + ' (' + e.percent + ' %)' + lvl;
    $('reviewBack').lastChild.textContent = reviewReturn === 'bilan' && lastResult && lastResult.entry.id === e.id ? ' Retour au bilan' : ' Retour à mes résultats';
    var list = $('reviewList');
    list.innerHTML = '';
    (e.answers || []).forEach(function (a, i) {
      var q = QUESTION_INDEX[a.id];
      var qText = q ? q.q : a.q;
      var right = q ? q.a[0] : a.right;
      var given = q ? q.a[a.chosen] : a.given;
      var src = q ? q.s : a.s;
      var th = a.theme || (q && q.theme);
      var lines = [];
      if (a.ok) {
        lines.push(el('p', { class: 'ans-ok' }, [icon('i-check'), el('span', null, ['Votre réponse : ', el('strong', { text: given || '—' })])]));
      } else {
        lines.push(el('p', { class: 'ans-ko' }, [icon('i-cross'), el('span', null, ['Votre réponse : ', el('strong', { text: given || '—' })])]));
        lines.push(el('p', { class: 'ans-ok' }, [icon('i-check'), el('span', null, ['Bonne réponse : ', el('strong', { text: right || '—' })])]));
      }
      list.appendChild(el('li', { class: 'review-item' + (a.ok ? '' : ' is-ko') }, [
        el('div', { class: 'review-head' }, [
          el('span', { class: 'review-num', text: String(i + 1).padStart(2, '0') }),
          el('div', { class: 'review-qwrap' }, [
            th ? el('span', { class: 'review-theme', 'data-theme': th, text: themeShort(th) + (a.xp ? ' · +' + a.xp + ' XP' : '') }) : null,
            el('p', { class: 'review-q', text: qText || 'Question retirée de la banque' })
          ])
        ]),
        el('div', { class: 'review-ans' }, lines),
        q ? el('p', { class: 'review-x', text: q.x }) : null,
        src ? el('p', { class: 'review-src' }, [el('span', { class: 'source-label', text: 'Source' }), ' ' + src]) : null
      ]));
    });
  }

  /* 6f. Mes résultats ----------------------------------------------------- */
  var historyFilter = 'all';

  function ring(percent) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 56 56');
    svg.setAttribute('class', 'best-ring');
    svg.setAttribute('aria-hidden', 'true');
    var r = 24, Cc = 2 * Math.PI * r;
    var t = document.createElementNS(ns, 'circle');
    t.setAttribute('cx', '28'); t.setAttribute('cy', '28'); t.setAttribute('r', String(r)); t.setAttribute('class', 'trk');
    var v = document.createElementNS(ns, 'circle');
    v.setAttribute('cx', '28'); v.setAttribute('cy', '28'); v.setAttribute('r', String(r)); v.setAttribute('class', 'val');
    v.setAttribute('stroke-dasharray', String(Cc));
    v.setAttribute('stroke-dashoffset', String(Cc * (1 - (percent || 0) / 100)));
    v.setAttribute('transform', 'rotate(-90 28 28)');
    var tx = document.createElementNS(ns, 'text');
    tx.setAttribute('x', '28'); tx.setAttribute('y', '33'); tx.setAttribute('text-anchor', 'middle');
    tx.textContent = percent == null ? '—' : percent + '%';
    svg.appendChild(t); svg.appendChild(v); svg.appendChild(tx);
    return svg;
  }

  function renderHistory() {
    var s = computeStats();
    var d = Store.data;

    var grid = $('statGrid');
    grid.innerHTML = '';
    [
      [String(d.level), 'niveau actuel'],
      [fmtNum(d.xp), 'XP totaux'],
      [fmtNum(s.total), s.total > 1 ? 'quiz terminés' : 'quiz terminé'],
      [fmtNum(s.totalCorrect), s.totalCorrect > 1 ? 'bonnes réponses' : 'bonne réponse'],
      [s.total ? fmtNum(s.avgScore, 1) + '/10' : '—', 'moyenne générale'],
      [s.best ? s.best.score + '/10' : '—', 'meilleur score']
    ].forEach(function (x) {
      grid.appendChild(el('div', { class: 'stat' }, [el('strong', { text: x[0] }), el('span', { text: x[1] })]));
    });

    var bg = $('bestGrid');
    bg.innerHTML = '';
    THEME_ORDER.forEach(function (t) {
      var b = s.byTheme[t];
      var ratio = b.total ? Math.round(b.validated / b.total * 100) : 0;
      bg.appendChild(el('div', { class: 'best' }, [
        ring(ratio),
        el('div', null, [
          el('h3', { class: 'best-theme' }, [el('span', { class: 'theme-icon theme-icon--sm' }, [icon('th-' + t)]), THEMES[t].short]),
          el('p', { text: b.validated + ' / ' + b.total + ' questions validées' }),
          el('p', { text: b.answered ? 'Taux de réussite : ' + pct(b.correct, b.answered) + ' %' : 'Pas encore de réponse' })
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
    var items = d.history.slice().reverse().filter(function (e) {
      return historyFilter === 'all' || e.theme === historyFilter || (e.themes || []).indexOf(historyFilter) !== -1;
    });
    items.forEach(function (e) {
      var sub = e.v === 2
        ? 'Niv. ' + e.levelStart + (e.levelEnd > e.levelStart ? ' → ' + e.levelEnd : '') + ' · ' + themeShort(e.theme) + ' · ' + e.percent + ' % · +' + e.xpGained + ' XP'
        : 'Ancienne version · ' + (LEGACY_LEVELS[e.legacyLevel] || '') + ' · ' + e.percent + ' %';
      var btn = el('button', {
        type: 'button', class: 'history-item',
        'aria-label': 'Partie du ' + fmtDate(e.date) + ', ' + entryLabel(e) + ', ' + e.score + ' sur 10. Voir le détail',
        onclick: function () { openReview(e, 'resultats'); }
      }, [
        el('span', { class: 'h-score' }, [String(e.score), el('small', { text: '/10' })]),
        el('span', { class: 'h-main' }, [
          el('span', { class: 'h-date', text: fmtDate(e.date) }),
          el('span', { class: 'h-sub', text: sub })
        ]),
        el('span', { class: 'h-bar', 'aria-hidden': 'true' }, [el('i', { style: 'width:' + e.percent + '%' })]),
        el('span', { class: 'h-go' }, [icon('i-arrow')])
      ]);
      list.appendChild(el('li', null, [btn]));
    });

    var empty = $('historyEmpty');
    empty.hidden = items.length > 0;
    if (!items.length) {
      empty.querySelector('p').textContent = d.history.length
        ? 'Aucune partie avec ce thème pour le moment.'
        : 'Aucune partie pour le moment. Vos résultats apparaîtront ici.';
    }
  }

  /* 6g. Paramètres -------------------------------------------------------- */
  function renderSettings() {
    var s = computeStats();
    var info = $('storageInfo');
    info.innerHTML = '';
    [
      ['Sauvegarde locale', Store.available ? 'Active' : 'Indisponible'],
      ['Niveau', Store.data.level + ' / ' + C.MAX_LEVEL],
      ['XP totaux', fmtNum(Store.data.xp)],
      ['Questions validées', fmtNum(validatedCount()) + ' / ' + BANK.length],
      ['Parties enregistrées', fmtNum(s.total)],
      ['Espace utilisé', fmtNum(Store.sizeInBytes() / 1024, 1) + ' Ko']
    ].forEach(function (kv) {
      info.appendChild(el('dt', { text: kv[0] }));
      info.appendChild(el('dd', { text: kv[1] }));
    });
    $('bankInfo').textContent = 'Banque actuelle : ' + BANK.length + ' questions (' + THEME_ORDER.map(function (t) { return (THEME_COUNT[t] || 0) + ' ' + THEMES[t].short.toLowerCase(); }).join(', ') + '), réparties sur six paliers de difficulté.';
    renderInstall();
  }

  /* 7. Passage de niveau, confirmation, notifications --------------------- */
  var levelUpTimer = null;
  function showLevelUp(before, after) {
    var box = $('levelUp');
    var phaseBefore = C.phaseForLevel(before), phase = C.phaseForLevel(after);
    $('levelUpNum').textContent = String(after);
    if (after >= C.MAX_LEVEL) {
      $('levelUpTitle').textContent = 'Niveau 100 : maîtrise atteinte !';
      $('levelUpText').textContent = "Mâshâ’Allâh ! Vous avez atteint le niveau maximal. Il vous est acquis définitivement ; continuez à réviser pour consolider votre savoir.";
    } else if (phase !== phaseBefore) {
      $('levelUpTitle').textContent = 'Nouvelle étape : ' + phase.name;
      $('levelUpText').textContent = phase.desc + ' Les questions deviennent plus exigeantes.';
    } else {
      $('levelUpTitle').textContent = pickOne(['Mâshâ’Allâh !', 'Bârak Allâhu fîk !', 'Belle progression !']);
      $('levelUpText').textContent = 'Vous passez au niveau ' + after + (after - before > 1 ? ' (+' + (after - before) + ' niveaux)' : '') + '. Continuez ainsi.';
    }
    box.hidden = false;
    box.classList.remove('is-in'); void box.offsetWidth; box.classList.add('is-in');
    $('levelUpOk').focus({ preventScroll: true });
    clearTimeout(levelUpTimer);
    levelUpTimer = setTimeout(closeLevelUp, 4500);
  }

  function closeLevelUp() {
    clearTimeout(levelUpTimer);
    var box = $('levelUp');
    if (box.hidden) return;
    box.hidden = true;
    var next = $('nextBtn');
    if (currentRoute === 'quiz' && !next.hidden) next.focus({ preventScroll: true });
  }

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
      else { closeConfirm(window.confirm(opts.title + '\n\n' + opts.text)); return; }
      $('confirmCancel').focus();
    });
  }

  function closeConfirm(value) {
    var dlg = $('confirmDialog');
    if (dlg.open) dlg.close();
    if (confirmResolve) { var r = confirmResolve; confirmResolve = null; r(value); }
  }

  var toastTimer = null;
  function toast(text, ms) {
    var t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, ms || 2800);
  }

  /* 8. Installation (PWA) & service worker -------------------------------- */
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
      box.appendChild(el('p', { class: 'install-note', text: "L'installation sur l'écran d'accueil n'est pas possible dans ce mode : les navigateurs l'exigent depuis une adresse web sécurisée (https). Pour l'activer, publiez le dossier sur un hébergement statique (voir le guide PDF)." }));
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

  /* 9. Démarrage ---------------------------------------------------------- */
  function bindEvents() {
    $('nextBtn').addEventListener('click', nextQuestion);
    $('quitQuiz').addEventListener('click', quitGame);
    $('replayBtn').addEventListener('click', function () { if (lastResult) startGame(lastResult.entry.theme); });
    $('reviewBtn').addEventListener('click', function () { if (lastResult) openReview(lastResult.entry, 'bilan'); });
    $('reviewBack').addEventListener('click', function () {
      go(reviewReturn === 'bilan' && lastResult && reviewEntry && lastResult.entry.id === reviewEntry.id ? 'bilan' : 'resultats');
    });
    $('reviewReplay').addEventListener('click', function () {
      if (reviewEntry) startGame(reviewEntry.v === 2 ? reviewEntry.theme : 'sira');
    });
    $('levelUpOk').addEventListener('click', closeLevelUp);
    $('levelUp').addEventListener('click', function (e) { if (e.target === this) closeLevelUp(); });

    $('historyFilter').addEventListener('click', function (ev) {
      var b = ev.target.closest('.filter-btn');
      if (!b) return;
      historyFilter = b.getAttribute('data-filter');
      renderHistory();
    });

    $('clearBtn').addEventListener('click', function () {
      confirmDialog({
        title: 'Effacer toutes vos données ?',
        text: "Votre niveau, vos XP, l'historique et les statistiques enregistrés sur cet appareil seront définitivement supprimés. Vous repartirez du niveau 1. Cette action est irréversible.",
        ok: 'Tout effacer', cancel: 'Annuler'
      }).then(function (yes) {
        if (!yes) return;
        Store.clearAll();
        levelBadgeShown = null;
        updateLevelBadge();
        lastResult = null; reviewEntry = null;
        renderSettings();
        toast('Vos données ont été effacées.');
      });
    });

    $('resetSeenBtn').addEventListener('click', function () {
      confirmDialog({
        title: 'Réinitialiser la rotation ?',
        text: "Les questions posées récemment pourront de nouveau être tirées tout de suite. Votre niveau, vos XP et vos résultats ne sont pas modifiés.",
        ok: 'Réinitialiser', cancel: 'Annuler'
      }).then(function (yes) {
        if (!yes) return;
        Store.resetRecent();
        renderSettings();
        toast('La rotation des questions a été réinitialisée.');
      });
    });

    $('confirmOk').addEventListener('click', function () { closeConfirm(true); });
    $('confirmCancel').addEventListener('click', function () { closeConfirm(false); });
    $('confirmDialog').addEventListener('cancel', function (e) { e.preventDefault(); closeConfirm(false); });
    $('confirmDialog').addEventListener('click', function (e) { if (e.target === this) closeConfirm(false); });

    // Raccourcis clavier
    document.addEventListener('keydown', function (e) {
      if (!$('levelUp').hidden) {
        if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') { e.preventDefault(); closeLevelUp(); }
        return;
      }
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
      updateLevelBadge();
      if (currentRoute && currentRoute !== 'quiz') render(currentRoute);
    });

    window.addEventListener('hashchange', onHashChange);
  }

  function boot() {
    Store.init();
    if (!Store.available) $('storageWarning').hidden = false;
    createLevelBadge();
    bindEvents();
    setupPWA();
    onHashChange();
    if (Store.migrated) {
      var m = Store.migrated;
      toast('Mise à jour : vos ' + m.games + ' partie' + (m.games > 1 ? 's' : '') + ' précédente' + (m.games > 1 ? 's sont conservées' : ' est conservée') + ' (+' + m.xp + ' XP).', 5000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
