/* ==========================================================================
   SiraQuiz — Règles de progression (configuration centralisée)
   --------------------------------------------------------------------------
   Tout le barème se règle ici, sans toucher à la logique de l'application :
     • THEMES        : les cinq thèmes (nom, description)
     • PHASES        : les grandes étapes du niveau 1 au niveau 100 et le
                       palier de difficulté des questions associé
     • XP_BY_TIER    : XP gagnés pour une bonne réponse selon la difficulté
     • LEVEL_COST    : coût en XP de chaque niveau (augmente progressivement)
     • SELECTION     : réglages du tirage des 10 questions d'une partie

   Règle anti-répétition : une question ne rapporte des XP qu'à la PREMIÈRE
   bonne réponse. Une question déjà validée peut revenir (révision) mais
   rapporte 0 XP. Une question manquée reste « à valider » et rapporte ses
   XP complets lorsqu'elle est réussie plus tard.

   Si vous ajoutez beaucoup de questions, vous pouvez augmenter LEVEL_COST.
   Le niveau déjà atteint par un joueur ne diminue jamais (voir script.js).
   ========================================================================== */
(function () {
  'use strict';

  var THEMES = {
    sira:      { label: 'La vie du Prophète ﷺ',        short: 'Sîra',        desc: "Naissance, révélation, Hégire, batailles et vie à Médine." },
    adoration: { label: "La prière et l'adoration",      short: 'Adoration',   desc: "Prière, ablutions, jeûne, zakat et pèlerinage." },
    coran:     { label: 'Le Coran et les invocations',   short: 'Coran',       desc: "Sourates, versets, invocations et adhkâr authentiques." },
    prophetes: { label: "Les prophètes et l'histoire",   short: 'Prophètes',   desc: "Les prophètes du Coran, les compagnons et l'histoire de l'islam." },
    ethique:   { label: 'Éthique et comportement',       short: 'Éthique',     desc: "Patience, sincérité, parents, langue et droits d'autrui." }
  };
  var THEME_ORDER = ['sira', 'adoration', 'coran', 'prophetes', 'ethique'];

  /* Étapes de progression : chaque étape correspond à un palier de difficulté. */
  var PHASES = [
    { tier: 1, from: 1,  to: 10,  name: 'Découverte',              desc: "Les notions fondamentales de l'islam." },
    { tier: 2, from: 11, to: 25,  name: 'Connaissances générales',  desc: 'Les grands repères, les personnages et les pratiques essentielles.' },
    { tier: 3, from: 26, to: 40,  name: 'Approfondissement',        desc: 'Des détails, des hadiths et des versets plus précis.' },
    { tier: 4, from: 41, to: 60,  name: 'Connaissances précises',   desc: 'Chronologie, compagnons, règles de jurisprudence.' },
    { tier: 5, from: 61, to: 80,  name: 'Connaissances avancées',   desc: 'Épisodes précis, divergences entre écoles, histoire.' },
    { tier: 6, from: 81, to: 100, name: 'Maîtrise',                 desc: 'Questions difficiles demandant une excellente maîtrise.' }
  ];

  var MAX_LEVEL = 100;

  /* XP par bonne réponse (première validation uniquement), selon le palier. */
  var XP_BY_TIER = { 1: 10, 2: 15, 3: 20, 4: 25, 5: 30, 6: 40 };

  /* Coût du passage au niveau L (L = 2…100) : BASE + STEP × (L − 2).
     Niveau 2 : 30 XP … niveau 100 : ≈ 104 XP. Total pour le niveau 100 : ≈ 6 600 XP,
     soit environ 88 % de tous les XP de la banque actuelle (≈ 7 500 XP). */
  var LEVEL_COST = { BASE: 30, STEP: 0.754 };

  var SELECTION = {
    QUESTIONS_PER_GAME: 10,
    MAX_PER_THEME: 3,        // en mode « Tous les thèmes » : au plus 3 questions d'un même thème
    RECENT_MEMORY: 80,       // nombre de questions récentes évitées autant que possible
    PENALTY_TIER_BELOW: 1.0, // palier inférieur au niveau actuel
    PENALTY_TIER_ABOVE: 1.6, // palier supérieur (défi)
    PENALTY_TIER_FAR: 3.0,   // + 1 par palier d'écart supplémentaire
    PENALTY_VALIDATED: 6.0,  // question déjà réussie (0 XP) : passe après toute question encore à valider proche du niveau
    PENALTY_RECENT: 4.0      // question posée récemment
  };

  /* ---------------------------------------------------------------------- */
  /* Seuils cumulés : THRESHOLDS[L] = XP totaux nécessaires pour atteindre L. */
  var THRESHOLDS = [0, 0];
  for (var L = 2; L <= MAX_LEVEL; L++) {
    THRESHOLDS[L] = THRESHOLDS[L - 1] + Math.round(LEVEL_COST.BASE + LEVEL_COST.STEP * (L - 2));
  }

  function levelFromXp(xp) {
    var lvl = 1;
    while (lvl < MAX_LEVEL && xp >= THRESHOLDS[lvl + 1]) lvl++;
    return lvl;
  }

  function phaseForLevel(level) {
    for (var i = 0; i < PHASES.length; i++) if (level <= PHASES[i].to) return PHASES[i];
    return PHASES[PHASES.length - 1];
  }

  /** Progression dans le niveau courant (pour la barre d'XP). */
  function levelProgress(xp, level) {
    if (level >= MAX_LEVEL) return { level: MAX_LEVEL, into: 0, needed: 0, pct: 100, max: true };
    var start = THRESHOLDS[level], next = THRESHOLDS[level + 1];
    var into = Math.max(0, xp - start), needed = next - start;
    return { level: level, into: into, needed: needed, remaining: Math.max(0, next - xp), pct: Math.min(100, Math.floor(into / needed * 100)), max: false };
  }

  function xpForQuestion(q, validatedCount) {
    return validatedCount ? 0 : (XP_BY_TIER[q.t] || 10);
  }

  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /**
   * Tire les questions d'une partie.
   *  bank      : toutes les questions
   *  opts      : { level, theme ('all' ou clé), validated: {id: n}, recent: [ids], random }
   * Chaque question reçoit un score (plus bas = prioritaire) selon l'écart à la
   * difficulté du niveau, sa validation et sa récence, plus une part de hasard.
   * Les questions sont ensuite présentées de la plus facile à la plus difficile.
   */
  function pickQuestions(bank, opts) {
    var S = SELECTION, rnd = opts.random || Math.random;
    var tier = phaseForLevel(opts.level).tier;
    var recentSet = {};
    (opts.recent || []).forEach(function (id) { recentSet[id] = true; });
    var validated = opts.validated || {};
    var pool = bank.filter(function (q) { return opts.theme === 'all' || !opts.theme || q.theme === opts.theme; });

    var scored = pool.map(function (q) {
      var d = q.t - tier, p = 0;
      if (d === -1) p += S.PENALTY_TIER_BELOW;
      else if (d === 1) p += S.PENALTY_TIER_ABOVE;
      else if (d !== 0) p += S.PENALTY_TIER_FAR + Math.abs(d) - 1 + (d > 0 ? 1 : 0);
      if (validated[q.id]) p += S.PENALTY_VALIDATED;
      if (recentSet[q.id]) p += S.PENALTY_RECENT;
      return { q: q, score: p + rnd() * 1.2 };
    }).sort(function (a, b) { return a.score - b.score; });

    var chosen = [], perTheme = {}, cap = (opts.theme === 'all' || !opts.theme) ? S.MAX_PER_THEME : Infinity;
    for (var i = 0; i < scored.length && chosen.length < S.QUESTIONS_PER_GAME; i++) {
      var th = scored[i].q.theme;
      if ((perTheme[th] || 0) >= cap) continue;
      perTheme[th] = (perTheme[th] || 0) + 1;
      chosen.push(scored[i].q);
    }
    // Filet de sécurité : compléter sans plafond si nécessaire
    for (var k = 0; k < scored.length && chosen.length < S.QUESTIONS_PER_GAME; k++) {
      if (chosen.indexOf(scored[k].q) === -1) chosen.push(scored[k].q);
    }
    // Du plus facile au plus difficile ; hasard à palier égal
    chosen = shuffle(chosen, rnd).sort(function (a, b) { return a.t - b.t; });
    return chosen;
  }

  window.SIRAQUIZ_CONFIG = {
    THEMES: THEMES, THEME_ORDER: THEME_ORDER, PHASES: PHASES, MAX_LEVEL: MAX_LEVEL,
    XP_BY_TIER: XP_BY_TIER, LEVEL_COST: LEVEL_COST, SELECTION: SELECTION, THRESHOLDS: THRESHOLDS,
    levelFromXp: levelFromXp, phaseForLevel: phaseForLevel, levelProgress: levelProgress,
    xpForQuestion: xpForQuestion, pickQuestions: pickQuestions
  };
})();
