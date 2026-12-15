/* ==========================================================================
   SiraQuiz — Thème 3 : Le Coran et les invocations
   Uniquement des invocations et des mérites de sourates dont la source
   est authentique (Sahîh) ou jugée bonne (hasan) ; le degré est indiqué
   pour les recueils autres qu'al-Bukhârî et Muslim.
   ========================================================================== */
(function () {
  var ITQAN = "As-Suyûtî, Al-Itqân fî 'ulûm al-Qur'ân";

  window.SIRAQUIZ_BANK = (window.SIRAQUIZ_BANK || []).concat([
    /* ---------------------------- palier 1 ---------------------------- */
    { id: "c01", t: 1,
      q: "Combien de sourates compte le Coran ?",
      a: ["114", "99", "110", "120"],
      x: "Le Coran compte 114 sourates, de longueurs très variées, de la Fâtiha à An-Nâs.",
      s: "Le Mushaf d'après la recension de 'Uthmân ; " + ITQAN + ", chapitre du nombre des sourates." },

    { id: "c02", t: 1,
      q: "Quelle est la première sourate du Mushaf ?",
      a: ["Al-Fâtiha", "Al-Baqara", "Al-'Alaq", "An-Nâs"],
      x: "Al-Fâtiha (« l'Ouverture ») ouvre le Mushaf. Le Prophète ﷺ l'a désignée comme la plus grande sourate du Coran.",
      s: "Sahîh al-Bukhârî n°4474 (hadith d'Abû Sa'îd ibn al-Mu'allâ)." },

    { id: "c03", t: 1,
      q: "Quelle est la plus longue sourate du Coran ?",
      a: ["Al-Baqara", "Âl 'Imrân", "An-Nisâ'", "Yâ-Sîn"],
      x: "Al-Baqara (« la Vache ») compte 286 versets.",
      s: "Le Mushaf, sourate 2 ; " + ITQAN + "." },

    { id: "c04", t: 1,
      q: "Quelle est la plus courte sourate du Coran ?",
      a: ["Al-Kawthar", "Al-Ikhlâs", "An-Nâs", "Al-Fîl"],
      x: "Al-Kawthar (sourate 108) ne compte que trois versets courts.",
      s: "Le Mushaf, sourate 108." },

    { id: "c05", t: 1,
      q: "Quelle est la dernière sourate du Mushaf ?",
      a: ["An-Nâs", "Al-Falaq", "Al-Ikhlâs", "Al-Fâtiha"],
      x: "An-Nâs (« les Hommes ») est la 114e et dernière sourate.",
      s: "Le Mushaf, sourate 114." },

    { id: "c06", t: 1,
      q: "Dans quelle sourate se trouve le Verset du Trône (Âyat al-Kursî) ?",
      a: ["Al-Baqara", "Al-Fâtiha", "Yâ-Sîn", "Al-Mulk"],
      x: "C'est le verset 255 d'Al-Baqara. Le Prophète ﷺ l'a désigné comme le plus grand verset du Livre d'Allah.",
      s: "Coran, sourate Al-Baqara (2), verset 255 ; Sahîh Muslim n°810 (hadith d'Ubayy ibn Ka'b)." },

    { id: "c07", t: 1,
      q: "À quelle part du Coran la sourate Al-Ikhlâs équivaut-elle ?",
      a: ["Au tiers", "À la moitié", "Au quart", "Au dixième"],
      x: "« Par Celui qui tient mon âme dans Sa main, elle équivaut au tiers du Coran. »",
      s: "Sahîh al-Bukhârî n°5013 ; Sahîh Muslim n°811." },

    { id: "c08", t: 1,
      q: "Que dit-on avant de commencer à manger ?",
      a: ["« Bismillâh »", "« Al-hamdu lillâh »", "« Subhân Allâh »", "« Âmîn »"],
      x: "Le Prophète ﷺ dit à 'Umar ibn Abî Salama : « Mon enfant, prononce le nom d'Allah, mange de ta main droite et mange de ce qui est devant toi. »",
      s: "Sahîh al-Bukhârî n°5376 ; Sahîh Muslim n°2022." },

    { id: "c09", t: 1,
      q: "Que dit-on à celui qui éternue et dit « Al-hamdu lillâh » ?",
      a: ["« Yarhamuka-llâh »", "« Bismillâh »", "« Subhân Allâh »", "« Allâhu akbar »"],
      x: "Puis celui qui a éternué répond : « Yahdîkumu-llâhu wa yuslihu bâlakum » (qu'Allah vous guide et améliore votre état).",
      s: "Sahîh al-Bukhârî n°6224 (hadith d'Abû Hurayra)." },

    { id: "c10", t: 1,
      q: "Durant quel mois le Coran a-t-il commencé à être révélé ?",
      a: ["Ramadan", "Muharram", "Rajab", "Dhû l-Hijja"],
      x: "« Le mois de Ramadan, au cours duquel le Coran a été descendu comme guide pour les gens. »",
      s: "Coran, sourate Al-Baqara (2), verset 185." },

    { id: "c42", t: 1,
      q: "Combien de versets compte la sourate Al-Fâtiha ?",
      a: ["Sept", "Cinq", "Dix", "Douze"],
      x: "Elle est appelée « les sept versets répétés » (as-sab' al-mathânî), car on la récite à chaque rak'a.",
      s: "Coran, sourate Al-Hijr (15), verset 87 ; Sahîh al-Bukhârî n°4474." },

    /* ---------------------------- palier 2 ---------------------------- */
    { id: "c13", t: 2,
      q: "Quelle sourate ne commence pas par la formule « Bismillâh ar-Rahmân ar-Rahîm » ?",
      a: ["At-Tawba", "Al-Baqara", "Al-Kahf", "Yâ-Sîn"],
      x: "At-Tawba (sourate 9) est la seule sourate du Mushaf qui ne s'ouvre pas par la basmala.",
      s: "Le Mushaf d'après la recension de 'Uthmân ; " + ITQAN + "." },

    { id: "c15", t: 2,
      q: "Selon al-Bukhârî, quels versets suffisent à celui qui les récite la nuit ?",
      a: ["Les deux derniers versets d'Al-Baqara", "Les trois premiers versets d'Al-Kahf", "Le dernier verset d'Al-Hashr", "Les cinq premiers versets d'Al-'Alaq"],
      x: "« Celui qui récite les deux derniers versets de la sourate Al-Baqara la nuit, ils lui suffiront. » Il s'agit des versets 285 et 286.",
      s: "Sahîh al-Bukhârî n°5009 ; Sahîh Muslim n°807 (hadith d'Abû Mas'ûd)." },

    { id: "c16", t: 2,
      q: "Comment appelle-t-on ensemble les sourates Al-Falaq et An-Nâs ?",
      a: ["Al-Mu'awwidhatân (les deux protectrices)", "Az-Zahrâwân (les deux lumineuses)", "Al-Hawâmîm", "As-Sab' at-Tiwâl"],
      x: "Elles commencent toutes deux par « Dis : je cherche refuge… ». Az-Zahrâwân désigne Al-Baqara et Âl 'Imrân.",
      s: "Sahîh Muslim n°814 (hadith de 'Uqba ibn 'Âmir)." },

    { id: "c17", t: 2,
      q: "Quelle invocation dit-on avant d'entrer aux toilettes ?",
      a: ["« Allâhumma innî a'ûdhu bika mina l-khubuthi wa l-khabâ'ith »", "« Allâhumma-ftah lî abwâba rahmatik »", "« Bismillâhi tawakkaltu 'ala-llâh »", "« Subhâna-lladhî sakhkhara lanâ hâdhâ »"],
      x: "« Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles. »",
      s: "Sahîh al-Bukhârî n°142 ; Sahîh Muslim n°375 (hadith d'Anas)." },

    { id: "c19", t: 2,
      q: "Quelle invocation dit-on en entrant dans la mosquée ?",
      a: ["« Allâhumma-ftah lî abwâba rahmatik »", "« Allâhumma innî as'aluka min fadlik »", "« Ghufrânak »", "« Bismika Allâhumma amûtu wa ahyâ »"],
      x: "« Ô Allah, ouvre-moi les portes de Ta miséricorde. » En sortant, on dit : « Ô Allah, je Te demande de Ta grâce. »",
      s: "Sahîh Muslim n°713 (hadith d'Abû Humayd ou d'Abû Usayd)." },

    { id: "c22", t: 2,
      q: "Quelles paroles le Prophète ﷺ a-t-il décrites comme « légères sur la langue, lourdes dans la balance, aimées du Tout-Miséricordieux » ?",
      a: ["« Subhâna-llâhi wa bi-hamdih, subhâna-llâhi l-'adhîm »", "« Allâhu akbar kabîrâ »", "« Astaghfiru-llâh »", "« Âmîn »"],
      x: "C'est le dernier hadith du Sahîh d'al-Bukhârî.",
      s: "Sahîh al-Bukhârî n°7563 (et n°6406) ; Sahîh Muslim n°2694." },

    { id: "c28", t: 2,
      q: "Selon al-Bukhârî, qui est le meilleur d'entre vous ?",
      a: ["Celui qui apprend le Coran et l'enseigne", "Celui qui jeûne le plus", "Le plus riche", "Celui qui voyage le plus"],
      x: "« Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne. »",
      s: "Sahîh al-Bukhârî n°5027 (hadith de 'Uthmân)." },

    { id: "c35", t: 2,
      q: "Quel prophète invoqua dans le ventre du poisson : « Lâ ilâha illâ anta, subhânaka, innî kuntu mina z-zâlimîn » ?",
      a: ["Yûnus", "Mûsâ", "Ayyûb", "Ibrâhîm"],
      x: "« Pas de divinité à part Toi ! Gloire à Toi ! J'ai été parmi les injustes. » Allah l'exauça et le sauva de l'angoisse.",
      s: "Coran, sourate Al-Anbiyâ' (21), versets 87-88." },

    { id: "c36", t: 2,
      q: "Quelle sourate est appelée « la Mère du Coran » (Umm al-Qur'ân) ?",
      a: ["Al-Fâtiha", "Al-Baqara", "Al-Ikhlâs", "Yâ-Sîn"],
      x: "« Umm al-Qur'ân, ce sont les sept versets répétés et le Coran sublime. »",
      s: "Sahîh al-Bukhârî n°4704 (hadith d'Abû Hurayra)." },

    { id: "c37", t: 2,
      q: "Quelle sourate porte le nom d'une femme ?",
      a: ["Maryam", "Âl 'Imrân", "An-Nisâ'", "Al-Mujâdila"],
      x: "Maryam (Marie) est la seule femme nommée dans le Coran, et une sourate entière porte son nom. An-Nisâ' signifie « les femmes » en général.",
      s: "Coran, sourate Maryam (19)." },

    { id: "c61", t: 2,
      q: "Quelle invocation pour les parents le Coran enseigne-t-il ?",
      a: ["« Rabbi rhamhumâ kamâ rabbayânî saghîrâ »", "« Rabbi zidnî 'ilmâ »", "« Rabbi-shrah lî sadrî »", "« Rabbanâ lâ tuzigh qulûbanâ »"],
      x: "« Seigneur, fais-leur miséricorde comme ils m'ont élevé quand j'étais petit. »",
      s: "Coran, sourate Al-Isrâ' (17), verset 24." },

    { id: "c64", t: 2,
      q: "Comment appelle-t-on la prière de deux rak'at suivie d'une invocation pour demander à Allah de guider un choix ?",
      a: ["Salât al-istikhâra", "Salât ad-duhâ", "Salât al-istisqâ'", "Salât at-tasâbîh"],
      x: "Jâbir rapporte que le Prophète ﷺ l'enseignait pour toutes les affaires, comme il enseignait une sourate du Coran.",
      s: "Sahîh al-Bukhârî n°1162 (hadith de Jâbir)." },

    { id: "c51", t: 2,
      q: "Le Coran est couramment divisé en combien de parties (juz') de longueur égale ?",
      a: ["30", "7", "40", "114"],
      x: "Cette division, utile pour la lecture régulière (par exemple un juz' par jour de Ramadan), est une organisation pratique postérieure à la révélation.",
      s: ITQAN + ", chapitre des divisions du Coran." },

    /* ---------------------------- palier 3 ---------------------------- */
    { id: "c14", t: 3,
      q: "Dans quelle sourate la basmala apparaît-elle deux fois, dont une à l'intérieur d'un verset ?",
      a: ["An-Naml", "Al-Fâtiha", "At-Tawba", "Al-Baqara"],
      x: "Dans la lettre de Sulaymân à la reine de Saba : « Elle vient de Sulaymân, et c'est : Au nom d'Allah, le Tout-Miséricordieux, le Très-Miséricordieux. »",
      s: "Coran, sourate An-Naml (27), verset 30." },

    { id: "c18", t: 3,
      q: "Que dit-on en sortant des toilettes ?",
      a: ["« Ghufrânak »", "« Bismillâh »", "« Al-hamdu lillâh rabbi l-'âlamîn » trois fois", "« Allâhu akbar »"],
      x: "« (Je Te demande) Ton pardon. » 'Âisha rapporte que le Prophète ﷺ le disait en sortant.",
      s: "Sunan at-Tirmidhî n°7 ; Sunan Abî Dâwûd n°30 (hadith de 'Âisha, authentique)." },

    { id: "c20", t: 3,
      q: "Quelle invocation le Prophète ﷺ enseigna-t-il à 'Âisha pour la Nuit du Destin ?",
      a: ["« Allâhumma innaka 'afuwwun tuhibbu l-'afwa fa'fu 'annî »", "« Rabbanâ âtinâ fi d-dunyâ hasanah »", "« Hasbiya-llâhu lâ ilâha illâ huw »", "« Lâ hawla wa lâ quwwata illâ billâh »"],
      x: "« Ô Allah, Tu es Celui qui pardonne et Tu aimes le pardon, alors pardonne-moi. »",
      s: "Sunan at-Tirmidhî n°3513 (hadith de 'Âisha, hasan sahîh)." },

    { id: "c21", t: 3,
      q: "Quel nom le Prophète ﷺ a-t-il donné à l'invocation « Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa anâ 'abduk… » ?",
      a: ["Sayyid al-istighfâr (le maître des demandes de pardon)", "Du'â' al-qunût", "Du'â' al-istiftâh", "Du'â' as-safar"],
      x: "Celui qui la dit le jour avec conviction et meurt avant le soir fait partie des gens du Paradis ; de même pour la nuit.",
      s: "Sahîh al-Bukhârî n°6306 (hadith de Shaddâd ibn Aws)." },

    { id: "c24", t: 3,
      q: "Selon Muslim, la mémorisation des dix premiers versets de quelle sourate protège de l'Antéchrist (ad-Dajjâl) ?",
      a: ["Al-Kahf", "Al-Mulk", "Yâ-Sîn", "Al-Baqara"],
      x: "« Celui qui mémorise dix versets du début de la sourate Al-Kahf sera protégé du Dajjâl. »",
      s: "Sahîh Muslim n°809 (hadith d'Abû d-Dardâ')." },

    { id: "c25", t: 3,
      q: "Selon Muslim, de quelle maison Satan s'enfuit-il ?",
      a: ["Celle où l'on récite la sourate Al-Baqara", "Celle où l'on récite la sourate Al-Fîl", "Celle où l'on allume une lampe", "Celle où l'on brûle de l'encens"],
      x: "« Ne faites pas de vos maisons des tombes : Satan s'enfuit de la maison où l'on récite la sourate Al-Baqara. »",
      s: "Sahîh Muslim n°780 (hadith d'Abû Hurayra)." },

    { id: "c27", t: 3,
      q: "Selon at-Tirmidhî, combien de bonnes actions vaut chaque lettre récitée du Coran ?",
      a: ["Dix", "Une", "Cent", "Sept cents"],
      x: "« Celui qui lit une lettre du Livre d'Allah obtient une bonne action, et la bonne action est multipliée par dix. Je ne dis pas que alif-lâm-mîm est une lettre… »",
      s: "Sunan at-Tirmidhî n°2910 (hadith d'Ibn Mas'ûd, hasan sahîh)." },

    { id: "c29", t: 3,
      q: "Avant de dormir, le Prophète ﷺ soufflait dans ses mains jointes en récitant quelles sourates ?",
      a: ["Al-Ikhlâs, Al-Falaq et An-Nâs", "Al-Fâtiha seule", "Al-Mulk et As-Sajda", "Yâ-Sîn et Ar-Rahmân"],
      x: "Puis il passait ses mains sur ce qu'il pouvait de son corps, en commençant par la tête et le visage, trois fois.",
      s: "Sahîh al-Bukhârî n°5017 (hadith de 'Âisha)." },

    { id: "c30", t: 3,
      q: "Selon le récit d'Abû Hurayra (al-Bukhârî), quel verset réciter avant de dormir pour être protégé jusqu'au matin ?",
      a: ["Âyat al-Kursî", "Le premier verset d'Al-Fâtiha", "Le dernier verset d'At-Tawba", "Le verset de la Lumière (24:35)"],
      x: "Le Prophète ﷺ confirma ce conseil, tout en précisant que celui qui l'avait donné était un menteur… un démon.",
      s: "Sahîh al-Bukhârî n°2311 (hadith d'Abû Hurayra)." },

    { id: "c33", t: 3,
      q: "Combien de fois faut-il dire « Subhâna-llâhi wa bi-hamdih » dans la journée pour que les péchés soient effacés, même nombreux comme l'écume de la mer ?",
      a: ["100 fois", "3 fois", "33 fois", "1 000 fois"],
      x: "Une parole simple dont la récompense est immense.",
      s: "Sahîh al-Bukhârî n°6405 ; Sahîh Muslim n°2691 (hadith d'Abû Hurayra)." },

    { id: "c41", t: 3,
      q: "Dans quelle sourate revient le refrain : « Lequel donc des bienfaits de votre Seigneur nierez-vous ? »",
      a: ["Ar-Rahmân", "Al-Wâqi'a", "Al-Mulk", "Yâ-Sîn"],
      x: "Ce verset revient 31 fois dans la sourate Ar-Rahmân, qui énumère les bienfaits d'Allah.",
      s: "Coran, sourate Ar-Rahmân (55), verset 13 et suivants." },

    { id: "c45", t: 3,
      q: "Selon la sourate Al-Qadr, durant quelle nuit le Coran a-t-il été descendu ?",
      a: ["La Nuit du Destin (Laylat al-Qadr)", "La nuit du voyage nocturne", "La nuit de l'Hégire", "La nuit de l'Aïd"],
      x: "« Nous l'avons fait descendre pendant la Nuit du Destin. » Les savants situent cette nuit dans les dix dernières nuits de Ramadan.",
      s: "Coran, sourate Al-Qadr (97), verset 1 ; Sahîh al-Bukhârî n°2017." },

    { id: "c63", t: 3,
      q: "Selon al-Bukhârî et Muslim, à quel moment Allah dit-Il : « Qui M'invoque, que Je l'exauce ? »",
      a: ["Au dernier tiers de chaque nuit", "Au lever du soleil", "Au moment de l'Asr uniquement", "Seulement le vendredi midi"],
      x: "Un moment privilégié pour l'invocation et la demande de pardon.",
      s: "Sahîh al-Bukhârî n°1145 ; Sahîh Muslim n°758 (hadith d'Abû Hurayra)." },

    /* ---------------------------- palier 4 ---------------------------- */
    { id: "c23", t: 4,
      q: "Quelle sourate de trente versets, selon at-Tirmidhî, intercéda pour un homme jusqu'à ce qu'il soit pardonné ?",
      a: ["Al-Mulk", "Yâ-Sîn", "Al-Kahf", "Ar-Rahmân"],
      x: "« Une sourate du Coran de trente versets a intercédé pour un homme jusqu'à ce qu'il soit pardonné : Tabâraka-lladhî bi-yadihi l-mulk. »",
      s: "Sunan at-Tirmidhî n°2891 (hadith d'Abû Hurayra, hasan)." },

    { id: "c26", t: 4,
      q: "Quelles sourates le Prophète ﷺ a-t-il appelées « az-Zahrâwân » (les deux lumineuses) ?",
      a: ["Al-Baqara et Âl 'Imrân", "Al-Falaq et An-Nâs", "Al-Mulk et As-Sajda", "Al-Fâtiha et Al-Ikhlâs"],
      x: "« Récitez les deux lumineuses… elles viendront le Jour de la Résurrection comme deux nuages, plaidant pour leurs compagnons. »",
      s: "Sahîh Muslim n°804 (hadith d'Abû Umâma)." },

    { id: "c32", t: 4,
      q: "Combien de fois dit-on, matin et soir, « Bismillâhi-lladhî lâ yadurru ma'a-smihi shay'un… » pour que rien ne nous nuise ?",
      a: ["Trois fois", "Une fois", "Sept fois", "Cent fois"],
      x: "« Au nom d'Allah, avec le nom duquel rien ne peut nuire, ni sur terre ni dans le ciel, et Il est l'Audient, l'Omniscient. »",
      s: "Sunan Abî Dâwûd n°5088 ; Sunan at-Tirmidhî n°3388 (hadith de 'Uthmân, hasan sahîh)." },

    { id: "c34", t: 4,
      q: "Quelle parole dit-on en sortant de chez soi, selon Abû Dâwûd et at-Tirmidhî ?",
      a: ["« Bismillâh, tawakkaltu 'ala-llâh, lâ hawla wa lâ quwwata illâ billâh »", "« Allâhumma-ftah lî abwâba rahmatik »", "« Ghufrânak »", "« Subhâna rabbiya l-a'lâ »"],
      x: "Il lui est alors dit : « Tu es guidé, suffi et protégé. »",
      s: "Sunan Abî Dâwûd n°5095 ; Sunan at-Tirmidhî n°3426 (hadith d'Anas, authentique)." },

    { id: "c39", t: 4,
      q: "Quel compagnon fut chargé de rassembler le Coran en un seul recueil sous le califat d'Abû Bakr ?",
      a: ["Zayd ibn Thâbit", "Ubayy ibn Ka'b", "'Abd Allâh ibn Mas'ûd", "Abû Hurayra"],
      x: "Après la bataille de Yamâma, où de nombreux récitateurs tombèrent, 'Umar suggéra la compilation ; Abû Bakr la confia à Zayd, scribe de la révélation.",
      s: "Sahîh al-Bukhârî n°4986 (récit de Zayd ibn Thâbit)." },

    { id: "c40", t: 4,
      q: "Sous quel calife des copies officielles du Mushaf furent-elles envoyées dans les grandes provinces ?",
      a: ["'Uthmân ibn 'Affân", "Abû Bakr as-Siddîq", "'Umar ibn al-Khattâb", "'Alî ibn Abî Tâlib"],
      x: "Inquiet des différences de lecture, Hudhayfa alerta 'Uthmân, qui fit établir des copies à partir du recueil conservé chez Hafsa.",
      s: "Sahîh al-Bukhârî n°4987 (hadith d'Anas ibn Mâlik)." },

    { id: "c53", t: 4,
      q: "Selon al-Bukhârî, qu'obtient celui qui dit après l'appel à la prière : « Allâhumma rabba hâdhihi d-da'wati t-tâmma… » ?",
      a: ["L'intercession du Prophète ﷺ le Jour de la Résurrection", "La récompense d'un pèlerinage", "Le pardon de tous les péchés de l'année", "Une demeure au Paradis"],
      x: "On y demande pour le Prophète ﷺ al-wasîla, al-fadîla et la station louable qui lui a été promise.",
      s: "Sahîh al-Bukhârî n°614 (hadith de Jâbir)." },

    { id: "c55", t: 4,
      q: "Selon al-Bukhârî, que se passe-t-il pour celui dont le « âmîn » après Al-Fâtiha coïncide avec celui des anges ?",
      a: ["Ses péchés passés lui sont pardonnés", "Sa prière compte double", "Il entre au Paradis sans jugement", "Il est exaucé pour toute chose"],
      x: "« Lorsque l'imam dit âmîn, dites âmîn… »",
      s: "Sahîh al-Bukhârî n°780 ; Sahîh Muslim n°410 (hadith d'Abû Hurayra)." },

    { id: "c62", t: 4,
      q: "Selon Anas (al-Bukhârî), quelle était l'invocation la plus fréquente du Prophète ﷺ ?",
      a: ["« Rabbanâ âtinâ fi d-dunyâ hasanatan wa fi l-âkhirati hasanatan wa qinâ 'adhâba n-nâr »", "« Rabbi zidnî 'ilmâ »", "« Allâhumma innî as'aluka l-jannah »", "« Rabbi-ghfir lî »"],
      x: "« Seigneur, accorde-nous une belle part ici-bas et une belle part dans l'au-delà, et protège-nous du châtiment du Feu. »",
      s: "Sahîh al-Bukhârî n°6389 ; Coran, sourate Al-Baqara (2), verset 201." },

    /* ---------------------------- palier 5 ---------------------------- */
    { id: "c31", t: 5,
      q: "Le verset « Gloire à Celui qui nous a soumis ceci… », dit en montant sur une monture, provient de quelle sourate ?",
      a: ["Az-Zukhruf", "Yâ-Sîn", "Al-Baqara", "Al-Kahf"],
      x: "Le Prophète ﷺ le récitait au début de ses voyages, dans l'invocation du voyage rapportée par Ibn 'Umar.",
      s: "Coran, sourate Az-Zukhruf (43), versets 13-14 ; Sahîh Muslim n°1342." },

    { id: "c43", t: 5,
      q: "Quel est le plus long verset du Coran ?",
      a: ["Le verset de la dette (2:282)", "Âyat al-Kursî (2:255)", "Le verset de la Lumière (24:35)", "Le dernier verset d'Al-Baqara (2:286)"],
      x: "Il fixe des règles précises pour la mise par écrit des dettes et le recours aux témoins.",
      s: "Coran, sourate Al-Baqara (2), verset 282." },

    { id: "c54", t: 5,
      q: "Quand le muezzin dit « Hayya 'ala s-salâh », que répond-on selon le hadith rapporté par Muslim ?",
      a: ["« Lâ hawla wa lâ quwwata illâ billâh »", "On répète « Hayya 'ala s-salâh »", "« Allâhu akbar »", "« Âmîn »"],
      x: "On répète les phrases du muezzin, sauf « Hayya 'ala s-salâh » et « Hayya 'ala l-falâh », auxquelles on répond « Il n'y a de force ni de puissance qu'en Allah ».",
      s: "Sahîh Muslim n°385 (hadith de 'Umar)." },

    { id: "c59", t: 5,
      q: "Dans le hadith qudsî rapporté par Muslim, qu'Allah dit-Il avoir partagé en deux moitiés entre Lui et Son serviteur ?",
      a: ["La prière (la récitation de la Fâtiha)", "Le Coran entier", "Le jour et la nuit", "Le mois de Ramadan"],
      x: "À chaque verset de la Fâtiha, Allah répond à Son serviteur : « Mon serviteur M'a loué… Mon serviteur M'a glorifié… »",
      s: "Sahîh Muslim n°395 (hadith d'Abû Hurayra)." },

    { id: "c65", t: 5,
      q: "Selon Ibn 'Abbâs (al-Bukhârî), quelle parole Ibrâhîm prononça-t-il lorsqu'il fut jeté dans le feu ?",
      a: ["« Hasbunâ-llâhu wa ni'ma l-wakîl »", "« Innâ lillâhi wa innâ ilayhi râji'ûn »", "« Rabbi-ghfir lî »", "« Allâhu akbar »"],
      x: "« Allah nous suffit, et quel excellent garant ! » Le Prophète ﷺ et ses compagnons la dirent aussi après Uhud.",
      s: "Sahîh al-Bukhârî n°4563 ; Coran, sourate Âl 'Imrân (3), verset 173." },

    { id: "c66", t: 5,
      q: "Que récite-t-on trois fois matin et soir, selon Abû Dâwûd et at-Tirmidhî, pour être protégé de toute chose ?",
      a: ["Al-Ikhlâs, Al-Falaq et An-Nâs", "Al-Fâtiha et Âyat al-Kursî", "Les dix premiers versets d'Al-Kahf", "Les deux derniers versets d'Al-Baqara"],
      x: "« Récite Qul huwa-llâhu ahad et les deux protectrices, matin et soir, trois fois : elles te suffiront contre toute chose. »",
      s: "Sunan Abî Dâwûd n°5082 ; Sunan at-Tirmidhî n°3575 (hadith de 'Abd Allâh ibn Khubayb, hasan sahîh)." },

    /* ---------------------------- palier 6 ---------------------------- */
    { id: "c47", t: 6,
      q: "Combien de fois le nom « Muhammad » apparaît-il dans le Coran ?",
      a: ["Quatre fois", "Une fois", "Sept fois", "Vingt-cinq fois"],
      x: "En 3:144, 33:40, 47:2 et 48:29. Le nom « Ahmad » apparaît une fois, dans l'annonce de 'Îsâ (61:6).",
      s: "Coran, sourates Âl 'Imrân (3:144), Al-Ahzâb (33:40), Muhammad (47:2), Al-Fath (48:29)." },

    { id: "c58", t: 6,
      q: "Dans quelle sourate le Prophète ﷺ se prosterna-t-il à La Mecque, suivi de tous ceux présents, sauf un vieillard ?",
      a: ["An-Najm", "Al-'Alaq", "As-Sajda", "Maryam"],
      x: "Ibn Mas'ûd rapporte qu'elle fut la première sourate révélée comportant une prosternation. Le vieillard se contenta de porter de la terre à son front.",
      s: "Sahîh al-Bukhârî n°1067 (hadith d'Ibn Mas'ûd)." },

    { id: "c67", t: 6,
      q: "Selon Muslim, que disait le Prophète ﷺ juste avant de dormir, et en se réveillant ?",
      a: ["« Bismika Allâhumma amûtu wa ahyâ » puis « Al-hamdu lillâhi-lladhî ahyânâ ba'da mâ amâtanâ wa ilayhi n-nushûr »", "« Subhâna rabbiya l-'adhîm » puis « Subhâna rabbiya l-a'lâ »", "« Allâhu akbar » puis « Lâ ilâha illâ-llâh »", "« Âmîn » puis « Âmîn »"],
      x: "« En Ton nom, ô Allah, je meurs et je vis » ; « Louange à Allah qui nous a rendus à la vie après nous avoir fait mourir, et c'est vers Lui la résurrection. »",
      s: "Sahîh al-Bukhârî n°6312 (hadith de Hudhayfa) ; Sahîh Muslim n°2711 (hadith d'al-Barâ')." },

    { id: "c68", t: 6,
      q: "Selon Muslim, quelle parole est « un trésor parmi les trésors du Paradis » ?",
      a: ["« Lâ hawla wa lâ quwwata illâ billâh »", "« Subhân Allâh »", "« Astaghfiru-llâh »", "« Bismillâh »"],
      x: "Le Prophète ﷺ l'enseigna à Abû Mûsâ al-Ash'arî : « Il n'y a de force ni de puissance qu'en Allah. »",
      s: "Sahîh Muslim n°2704 (hadith d'Abû Mûsâ al-Ash'arî)." },

    { id: "c69", t: 6,
      q: "Selon Muslim, quelle sourate le Prophète ﷺ avait-il l'habitude de réciter, avec Al-Insân, dans la prière du Fajr du vendredi ?",
      a: ["As-Sajda", "Al-Kahf", "Al-Jumu'a", "Al-Mulk"],
      x: "Ibn 'Abbâs rapporte qu'il récitait « Alif-lâm-mîm, tanzîl » (As-Sajda) et « Hal atâ 'ala l-insân » (Al-Insân).",
      s: "Sahîh Muslim n°879 (hadith d'Ibn 'Abbâs) ; Sahîh al-Bukhârî n°891 (hadith d'Abû Hurayra)." }
  ].map(function (q) { q.theme = 'coran'; return q; }));
})();
