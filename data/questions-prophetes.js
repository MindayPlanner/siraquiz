/* ==========================================================================
   SiraQuiz — Thème 4 : Les prophètes et l'histoire de l'islam
   Récits des prophètes : références coraniques. Histoire : Ibn Kathîr,
   Al-Bidâya wa n-Nihâya (année indiquée) et recueils de hadiths.
   Les dates de l'ère chrétienne sont approximatives.
   ========================================================================== */
(function () {
  var BID = "Ibn Kathîr, Al-Bidâya wa n-Nihâya";
  var QISAS = "Ibn Kathîr, Qisas al-Anbiyâ' (Histoires des prophètes)";

  window.SIRAQUIZ_BANK = (window.SIRAQUIZ_BANK || []).concat([
    /* ---------------------------- palier 1 ---------------------------- */
    { id: "p01", t: 1,
      q: "Qui fut le premier homme créé par Allah ?",
      a: ["Âdam", "Nûh", "Ibrâhîm", "Idrîs"],
      x: "Allah annonça aux anges qu'Il allait établir sur terre un successeur, puis enseigna à Âdam les noms de toutes choses.",
      s: "Coran, sourate Al-Baqara (2), versets 30-31." },

    { id: "p02", t: 1,
      q: "Quel prophète construisit l'Arche sur ordre d'Allah ?",
      a: ["Nûh", "Ibrâhîm", "Mûsâ", "Yûnus"],
      x: "« Construis l'arche sous Nos yeux et d'après Notre révélation. » Ses détracteurs se moquaient de lui en passant.",
      s: "Coran, sourate Hûd (11), versets 37-38." },

    { id: "p03", t: 1,
      q: "Quel prophète fut jeté dans un feu qu'Allah rendit frais et sans danger ?",
      a: ["Ibrâhîm", "Mûsâ", "Lût", "Yûsuf"],
      x: "« Ô feu, sois fraîcheur et salut pour Ibrâhîm ! »",
      s: "Coran, sourate Al-Anbiyâ' (21), versets 68-69." },

    { id: "p04", t: 1,
      q: "Quel prophète fut avalé par un grand poisson ?",
      a: ["Yûnus", "Nûh", "Ayyûb", "Zakariyyâ"],
      x: "Yûnus, surnommé Dhû n-Nûn (« l'homme du poisson »), glorifia Allah dans le ventre du poisson et fut sauvé.",
      s: "Coran, sourate As-Sâffât (37), versets 139-145." },

    { id: "p05", t: 1,
      q: "Le bâton de quel prophète se transforma en serpent, puis lui permit de fendre la mer ?",
      a: ["Mûsâ", "'Îsâ", "Sulaymân", "Dâwûd"],
      x: "Allah lui ordonna de jeter son bâton, qui devint un serpent ; plus tard, la mer se fendit lorsqu'il la frappa.",
      s: "Coran, sourate Tâ-Hâ (20), versets 17-21 ; sourate Ash-Shu'arâ' (26), verset 63." },

    { id: "p06", t: 1,
      q: "Quel prophète parla alors qu'il était encore un nourrisson au berceau ?",
      a: ["'Îsâ", "Yahyâ", "Mûsâ", "Ismâ'îl"],
      x: "« Je suis vraiment le serviteur d'Allah. Il m'a donné le Livre et m'a désigné prophète. »",
      s: "Coran, sourate Maryam (19), versets 29-30." },

    { id: "p07", t: 1,
      q: "Qui refusa de se prosterner devant Âdam lorsque Allah l'ordonna ?",
      a: ["Iblîs", "Jibrîl", "Mîkâ'îl", "Qâbîl"],
      x: "Iblîs refusa par orgueil, prétendant être meilleur qu'Âdam car créé de feu.",
      s: "Coran, sourate Al-Baqara (2), verset 34 ; sourate Al-A'râf (7), versets 11-12." },

    { id: "p08", t: 1,
      q: "Quel prophète est appelé « le sceau des prophètes » ?",
      a: ["Muhammad ﷺ", "'Îsâ", "Mûsâ", "Ibrâhîm"],
      x: "« Muhammad n'est le père d'aucun de vos hommes, mais le Messager d'Allah et le sceau des prophètes. »",
      s: "Coran, sourate Al-Ahzâb (33), verset 40." },

    { id: "p09", t: 1,
      q: "Qui est la mère du prophète 'Îsâ ?",
      a: ["Maryam", "Âsiya", "Sâra", "Hâjar"],
      x: "Maryam, fille de 'Imrân, mit au monde 'Îsâ sans père, par un miracle d'Allah.",
      s: "Coran, sourate Maryam (19), versets 16-34." },

    { id: "p10", t: 1,
      q: "Quel prophète fut jeté dans un puits par ses frères jaloux ?",
      a: ["Yûsuf", "Yûnus", "Ya'qûb", "Ismâ'îl"],
      x: "Ses frères le jetèrent au fond d'un puits, puis prétendirent qu'un loup l'avait dévoré.",
      s: "Coran, sourate Yûsuf (12), versets 10-18." },

    /* ---------------------------- palier 2 ---------------------------- */
    { id: "p11", t: 2,
      q: "Avec quel fils Ibrâhîm éleva-t-il les fondations de la Ka'ba ?",
      a: ["Ismâ'îl", "Ishâq", "Ya'qûb", "Lût"],
      x: "« Et quand Ibrâhîm et Ismâ'îl élevaient les assises de la Maison : Seigneur, accepte ceci de notre part ! »",
      s: "Coran, sourate Al-Baqara (2), verset 127." },

    { id: "p12", t: 2,
      q: "Quel prophète comprenait le langage des oiseaux et entendit parler une fourmi ?",
      a: ["Sulaymân", "Dâwûd", "Nûh", "Hûd"],
      x: "« Ô fourmis, entrez dans vos demeures, de peur que Sulaymân et ses armées ne vous écrasent sans s'en rendre compte. » Il sourit et remercia Allah.",
      s: "Coran, sourate An-Naml (27), versets 16-19." },

    { id: "p13", t: 2,
      q: "Quel livre fut révélé à Dâwûd ?",
      a: ["Az-Zabûr (les Psaumes)", "At-Tawrât (la Torah)", "Al-Injîl (l'Évangile)", "Les Feuillets d'Ibrâhîm"],
      x: "« Et Nous avons donné à Dâwûd le Zabûr. »",
      s: "Coran, sourate An-Nisâ' (4), verset 163 ; sourate Al-Isrâ' (17), verset 55." },

    { id: "p14", t: 2,
      q: "Quel livre fut révélé à 'Îsâ ?",
      a: ["Al-Injîl (l'Évangile)", "At-Tawrât (la Torah)", "Az-Zabûr (les Psaumes)", "Le Coran"],
      x: "« Et Nous lui avons donné l'Évangile, où il y a guidée et lumière. »",
      s: "Coran, sourate Al-Mâ'ida (5), verset 46." },

    { id: "p15", t: 2,
      q: "Quel prophète est cité en exemple pour sa patience face à une longue maladie ?",
      a: ["Ayyûb", "Sulaymân", "Yûsuf", "Hûd"],
      x: "« Nous l'avons trouvé vraiment patient. Quel bon serviteur ! Il était plein de repentir. »",
      s: "Coran, sourate Sâd (38), versets 41-44 ; sourate Al-Anbiyâ' (21), versets 83-84." },

    { id: "p17", t: 2,
      q: "Quel frère Mûsâ demanda-t-il à Allah de lui donner comme assistant ?",
      a: ["Hârûn", "Yûsha'", "Shu'ayb", "Al-Khidr"],
      x: "« Et donne-moi un assistant de ma famille : Hârûn, mon frère. »",
      s: "Coran, sourate Tâ-Hâ (20), versets 29-32." },

    { id: "p19", t: 2,
      q: "Quel prophète fut envoyé au peuple de Thamûd, avec pour signe une chamelle ?",
      a: ["Sâlih", "Hûd", "Shu'ayb", "Lût"],
      x: "« Voici la chamelle d'Allah, un signe pour vous. Laissez-la manger sur la terre d'Allah. » Ils la tuèrent et furent anéantis.",
      s: "Coran, sourate Al-A'râf (7), versets 73-79." },

    { id: "p23", t: 2,
      q: "Dans le rêve de Yûsuf enfant, quels astres se prosternaient devant lui ?",
      a: ["Onze étoiles, le soleil et la lune", "Sept étoiles et la lune", "Douze étoiles", "Le soleil seul"],
      x: "Le rêve se réalisa des années plus tard, lorsque ses parents et ses onze frères vinrent à lui en Égypte.",
      s: "Coran, sourate Yûsuf (12), versets 4 et 100." },

    { id: "p24", t: 2,
      q: "Quel fils Allah accorda-t-il à Zakariyyâ dans sa vieillesse ?",
      a: ["Yahyâ", "'Îsâ", "Ishâq", "Ismâ'îl"],
      x: "« Nous t'annonçons la bonne nouvelle d'un fils : son nom sera Yahyâ. Nous ne lui avons pas donné auparavant d'homonyme. »",
      s: "Coran, sourate Maryam (19), verset 7." },

    { id: "p28", t: 2,
      q: "Quel prophète Allah a-t-Il pris pour « ami intime » (khalîl) ?",
      a: ["Ibrâhîm", "Mûsâ", "Nûh", "Âdam"],
      x: "« Et Allah a pris Ibrâhîm pour ami intime. »",
      s: "Coran, sourate An-Nisâ' (4), verset 125." },

    { id: "p48", t: 2,
      q: "Qui succéda à Abû Bakr comme calife ?",
      a: ["'Umar ibn al-Khattâb", "'Uthmân ibn 'Affân", "'Alî ibn Abî Tâlib", "Abû 'Ubayda ibn al-Jarrâh"],
      x: "Avant sa mort en 13 H, Abû Bakr désigna 'Umar, qui gouverna une dizaine d'années.",
      s: BID + ", année 13 de l'Hégire." },

    { id: "p49", t: 2,
      q: "Quel est l'ordre des quatre califes bien guidés ?",
      a: ["Abû Bakr, 'Umar, 'Uthmân, 'Alî", "'Umar, Abû Bakr, 'Alî, 'Uthmân", "Abû Bakr, 'Alî, 'Umar, 'Uthmân", "'Alî, 'Uthmân, 'Umar, Abû Bakr"],
      x: "Ils se succédèrent de 11 H à 40 H. Ibn 'Umar rapporte que, du vivant du Prophète ﷺ, les compagnons plaçaient Abû Bakr en premier, puis 'Umar, puis 'Uthmân.",
      s: "Sahîh al-Bukhârî n°3655 ; " + BID + "." },

    /* ---------------------------- palier 3 ---------------------------- */
    { id: "p16", t: 3,
      q: "Quelle femme, épouse de Pharaon, recueillit Mûsâ bébé et est citée parmi les femmes parfaites ?",
      a: ["Âsiya", "Maryam", "Sâra", "Bilqîs"],
      x: "Le Coran évoque son invocation : « Seigneur, construis-moi auprès de Toi une maison au Paradis. » Son nom est donné dans le hadith.",
      s: "Coran, sourate Al-Qasas (28), verset 9 et sourate At-Tahrîm (66), verset 11 ; Sahîh al-Bukhârî n°3411." },

    { id: "p18", t: 3,
      q: "Selon le Coran, combien de temps Nûh resta-t-il parmi son peuple ?",
      a: ["Mille ans moins cinquante", "Cent ans", "Trois cents ans", "Quarante ans"],
      x: "« Il demeura parmi eux mille ans moins cinquante années. »",
      s: "Coran, sourate Al-'Ankabût (29), verset 14." },

    { id: "p20", t: 3,
      q: "À quel peuple le prophète Hûd fut-il envoyé ?",
      a: ["Le peuple de 'Âd", "Le peuple de Thamûd", "Le peuple de Madyan", "Le peuple de Lût"],
      x: "« Et aux 'Âd, leur frère Hûd. » Ils furent anéantis par un vent violent.",
      s: "Coran, sourate Al-A'râf (7), verset 65 ; sourate Al-Hâqqa (69), verset 6." },

    { id: "p21", t: 3,
      q: "Quel prophète reprocha à son peuple de tricher sur les poids et les mesures ?",
      a: ["Shu'ayb, envoyé à Madyan", "Sâlih, envoyé à Thamûd", "Hûd, envoyé à 'Âd", "Yûnus"],
      x: "« Donnez la juste mesure et le bon poids, et ne dépréciez pas les biens des gens. »",
      s: "Coran, sourate Al-A'râf (7), verset 85 ; sourate Hûd (11), versets 84-85." },

    { id: "p22", t: 3,
      q: "Quel membre de la famille de Lût ne fut pas sauvé lors de la destruction de son peuple ?",
      a: ["Sa femme", "Ses filles", "Son frère", "Son père"],
      x: "« Nous le sauvâmes, lui et sa famille, sauf sa femme, qui fut du nombre de ceux qui restèrent. »",
      s: "Coran, sourate Al-A'râf (7), verset 83 ; sourate Hûd (11), verset 81." },

    { id: "p25", t: 3,
      q: "Combien de temps les gens de la Caverne dormirent-ils, selon le Coran ?",
      a: ["Trois cents ans, et neuf de plus", "Quarante ans", "Cent ans", "Mille ans"],
      x: "« Ils demeurèrent dans leur caverne trois cents ans, et en ajoutèrent neuf. »",
      s: "Coran, sourate Al-Kahf (18), verset 25." },

    { id: "p29", t: 3,
      q: "Quel prophète est appelé « Kalîm Allâh », car Allah lui parla directement ?",
      a: ["Mûsâ", "Ibrâhîm", "Nûh", "'Îsâ"],
      x: "« Et Allah a parlé à Mûsâ de vive voix. »",
      s: "Coran, sourate An-Nisâ' (4), verset 164." },

    { id: "p37", t: 3,
      q: "Quel oiseau apporta à Sulaymân des nouvelles de la reine de Saba ?",
      a: ["La huppe (al-hudhud)", "Le corbeau", "La colombe", "L'aigle"],
      x: "« J'ai trouvé une femme qui règne sur eux… Elle et son peuple se prosternent devant le soleil. »",
      s: "Coran, sourate An-Naml (27), versets 20-24." },

    { id: "p50", t: 3,
      q: "Quel calife fut surnommé « Dhû n-Nûrayn » (l'homme aux deux lumières) ?",
      a: ["'Uthmân ibn 'Affân", "'Alî ibn Abî Tâlib", "'Umar ibn al-Khattâb", "Abû Bakr as-Siddîq"],
      x: "Il épousa successivement deux filles du Prophète ﷺ : Ruqayya, puis Umm Kulthûm.",
      s: "Ibn Hajar, Al-Isâba fî tamyîz as-Sahâba, biographie de 'Uthmân ; " + BID + "." },

    { id: "p53", t: 3,
      q: "Quel compagnon a rapporté le plus grand nombre de hadiths ?",
      a: ["Abû Hurayra", "Anas ibn Mâlik", "Bilâl ibn Rabâh", "Khâlid ibn al-Walîd"],
      x: "Il précise lui-même que seul 'Abd Allâh ibn 'Amr en avait davantage, car il les mettait par écrit.",
      s: "Sahîh al-Bukhârî n°113." },

    { id: "p64", t: 3,
      q: "D'où l'imam al-Bukhârî tire-t-il son nom ?",
      a: ["De Boukhara, sa ville natale (Ouzbékistan actuel)", "D'une tribu arabe du Hijaz", "D'un quartier de Bagdad", "D'une montagne du Yémen"],
      x: "Muhammad ibn Ismâ'îl al-Bukhârî (194-256 H) compila le Sahîh, le recueil de hadiths le plus reconnu.",
      s: "Adh-Dhahabî, Siyar a'lâm an-nubalâ', biographie d'al-Bukhârî." },

    /* ---------------------------- palier 4 ---------------------------- */
    { id: "p26", t: 4,
      q: "Quel personnage du Coran bâtit une barrière de fer et de cuivre contre Ya'jûj et Ma'jûj ?",
      a: ["Dhû l-Qarnayn", "Sulaymân", "Dâwûd", "Luqmân"],
      x: "« Apportez-moi des blocs de fer… Apportez-moi du cuivre fondu, que je le déverse dessus. »",
      s: "Coran, sourate Al-Kahf (18), versets 94-97." },

    { id: "p27", t: 4,
      q: "Quel homme orgueilleux du peuple de Mûsâ fut englouti par la terre avec ses trésors ?",
      a: ["Qârûn", "Hâmân", "As-Sâmirî", "Fir'awn"],
      x: "Il attribuait sa richesse à sa seule science. « Nous le fîmes engloutir, lui et sa demeure, par la terre. »",
      s: "Coran, sourate Al-Qasas (28), versets 76-81." },

    { id: "p30", t: 4,
      q: "Qui fabriqua le veau d'or que les Israélites adorèrent en l'absence de Mûsâ ?",
      a: ["As-Sâmirî", "Hârûn", "Qârûn", "Hâmân"],
      x: "Hârûn tenta de les en empêcher ; Mûsâ revint en colère et fit détruire le veau.",
      s: "Coran, sourate Tâ-Hâ (20), versets 85-97." },

    { id: "p35", t: 4,
      q: "Quel prophète, encore jeune, tua le géant Jâlût (Goliath) ?",
      a: ["Dâwûd", "Sulaymân", "Mûsâ", "Yûsha'"],
      x: "« Et Dâwûd tua Jâlût, et Allah lui donna la royauté et la sagesse. »",
      s: "Coran, sourate Al-Baqara (2), verset 251." },

    { id: "p36", t: 4,
      q: "Pour quel prophète Allah rendit-Il le fer malléable afin qu'il fabrique des cottes de mailles ?",
      a: ["Dâwûd", "Nûh", "Dhû l-Qarnayn", "Hûd"],
      x: "« Et Nous lui avons rendu le fer malléable : fabrique des cottes de mailles complètes. »",
      s: "Coran, sourate Saba' (34), versets 10-11." },

    { id: "p42", t: 4,
      q: "Combien de prophètes sont nommément cités dans le Coran, selon le décompte habituel des savants ?",
      a: ["25", "7", "12", "124"],
      x: "Le Coran précise lui-même qu'il n'a pas raconté l'histoire de tous les messagers.",
      s: "Coran, sourate Ghâfir (40), verset 78 ; " + QISAS + "." },

    { id: "p43", t: 4,
      q: "Sous quel nom 'Îsâ annonça-t-il la venue d'un messager après lui ?",
      a: ["Ahmad", "Mahmûd", "Hâmid", "Mustafâ"],
      x: "« …et annonciateur d'un Messager qui viendra après moi, dont le nom sera Ahmad. »",
      s: "Coran, sourate As-Saff (61), verset 6." },

    { id: "p44", t: 4,
      q: "Comment Ya'qûb recouvra-t-il la vue, perdue à force de chagrin ?",
      a: ["La tunique de Yûsuf fut posée sur son visage", "Il se lava dans une source", "Jibrîl toucha ses yeux", "Il jeûna quarante jours"],
      x: "« Partez avec ma tunique que voici, et appliquez-la sur le visage de mon père : il recouvrera la vue. »",
      s: "Coran, sourate Yûsuf (12), versets 84, 93 et 96." },

    { id: "p51", t: 4,
      q: "Lequel de ces compagnons fait partie des dix à qui le Paradis fut annoncé, dans le hadith de 'Abd ar-Rahmân ibn 'Awf ?",
      a: ["Abû 'Ubayda ibn al-Jarrâh", "Abû Hurayra", "Anas ibn Mâlik", "Khâlid ibn al-Walîd"],
      x: "Les dix : Abû Bakr, 'Umar, 'Uthmân, 'Alî, Talha, az-Zubayr, 'Abd ar-Rahmân ibn 'Awf, Sa'd ibn Abî Waqqâs, Sa'îd ibn Zayd et Abû 'Ubayda.",
      s: "Sunan at-Tirmidhî n°3747 (authentique)." },

    { id: "p52", t: 4,
      q: "Quel compagnon le Prophète ﷺ a-t-il appelé « le digne de confiance de cette communauté » ?",
      a: ["Abû 'Ubayda ibn al-Jarrâh", "Abû Bakr as-Siddîq", "Mu'âdh ibn Jabal", "Salmân al-Fârisî"],
      x: "« Chaque communauté a un homme de confiance, et l'homme de confiance de cette communauté est Abû 'Ubayda ibn al-Jarrâh. »",
      s: "Sahîh al-Bukhârî n°3744 ; Sahîh Muslim n°2419." },

    { id: "p54", t: 4,
      q: "Quel compagnon poète défendait le Prophète ﷺ par ses vers, soutenu par Jibrîl selon le hadith ?",
      a: ["Hassân ibn Thâbit", "Ka'b ibn Mâlik", "Labîd", "Zayd ibn Thâbit"],
      x: "« Ô Hassân, réponds au nom du Messager d'Allah ! Ô Allah, soutiens-le par l'Esprit saint. »",
      s: "Sahîh al-Bukhârî n°453 ; Sahîh Muslim n°2485." },

    { id: "p55", t: 4,
      q: "Sous quel calife Jérusalem fut-elle remise aux musulmans, le calife venant en personne la recevoir ?",
      a: ["'Umar ibn al-Khattâb", "Abû Bakr as-Siddîq", "'Uthmân ibn 'Affân", "Mu'âwiya"],
      x: "Vers 15-16 H (636-637), 'Umar se rendit à Jérusalem et accorda aux habitants un pacte de sécurité.",
      s: BID + ", années 15-16 de l'Hégire." },

    { id: "p59", t: 4,
      q: "Quelle ville fut la capitale du califat omeyyade ?",
      a: ["Damas", "Bagdad", "Le Caire", "Cordoue"],
      x: "Les Omeyyades gouvernèrent depuis Damas de 41 H à 132 H. Bagdad fut ensuite la capitale des Abbassides.",
      s: BID + ", années 41 et 132 de l'Hégire." },

    { id: "p69", t: 4,
      q: "Qui le Prophète ﷺ a-t-il désignés comme « les maîtres des jeunes gens du Paradis » ?",
      a: ["Al-Hasan et al-Husayn", "Zayd et Usâma", "'Abd Allâh ibn 'Umar et 'Abd Allâh ibn 'Abbâs", "Anas et Mu'âdh"],
      x: "Ses deux petits-fils, enfants de Fâtima et de 'Alî.",
      s: "Sunan at-Tirmidhî n°3768 (hadith d'Abû Sa'îd, authentique)." },

    { id: "p66", t: 4,
      q: "À quelle épouse du Prophète ﷺ Jibrîl transmit-il le salut d'Allah et l'annonce d'une demeure au Paradis ?",
      a: ["Khadîja", "'Âisha", "Umm Salama", "Zaynab bint Jahsh"],
      x: "Jibrîl dit : « Transmets-lui le salut de son Seigneur et le mien, et annonce-lui une maison au Paradis faite de perle creuse. »",
      s: "Sahîh al-Bukhârî n°3820 ; Sahîh Muslim n°2432." },

    /* ---------------------------- palier 5 ---------------------------- */
    { id: "p31", t: 5,
      q: "Dans la sourate Al-Kahf, quel est le premier acte surprenant d'al-Khidr que Mûsâ lui reprocha ?",
      a: ["Percer le bateau qui les transportait", "Tuer un jeune garçon", "Redresser un mur sans salaire", "Briser des idoles"],
      x: "Al-Khidr expliqua ensuite : un roi s'emparait de tout bateau en bon état ; l'endommager le sauvait pour ses propriétaires pauvres.",
      s: "Coran, sourate Al-Kahf (18), versets 71 et 79 ; Sahîh al-Bukhârî n°122 (le nom d'al-Khidr)." },

    { id: "p32", t: 5,
      q: "Combien d'années Mûsâ s'engagea-t-il à travailler à Madyan pour épouser la fille du vieil homme ?",
      a: ["Huit ans, ou dix s'il le voulait", "Deux ans", "Quarante ans", "Un an"],
      x: "« Je voudrais te marier à l'une de mes deux filles que voici, à condition que tu travailles pour moi huit ans. Si tu en fais dix, ce sera de ta part. »",
      s: "Coran, sourate Al-Qasas (28), versets 27-28." },

    { id: "p33", t: 5,
      q: "Lequel de ces prophètes ne fait PAS partie des cinq « prophètes doués de fermeté » (ulû l-'azm), selon l'avis le plus répandu ?",
      a: ["Yûsuf", "Nûh", "Ibrâhîm", "'Îsâ"],
      x: "Selon l'avis le plus répandu : Nûh, Ibrâhîm, Mûsâ, 'Îsâ et Muhammad ﷺ, cités ensemble dans deux versets.",
      s: "Coran, sourate Al-Ahqâf (46), verset 35 ; sourate Al-Ahzâb (33), verset 7 ; sourate Ash-Shûrâ (42), verset 13 ; Ibn Kathîr, Tafsîr." },

    { id: "p38", t: 5,
      q: "De quel prophète le Coran dit-il : « Nous l'avons élevé à un haut rang » ?",
      a: ["Idrîs", "Hûd", "Sâlih", "Lût"],
      x: "« Et mentionne Idrîs dans le Livre. C'était un véridique et un prophète. Et Nous l'avons élevé à un haut rang. »",
      s: "Coran, sourate Maryam (19), versets 56-57." },

    { id: "p41", t: 5,
      q: "Selon le Coran, que fit Allah du corps de Pharaon après sa noyade ?",
      a: ["Il le sauva pour qu'il soit un signe pour ceux qui viendraient après", "Il le fit disparaître sans trace", "Il le transforma en pierre", "Il le fit enterrer en Égypte par Mûsâ"],
      x: "« Aujourd'hui, Nous allons épargner ton corps, afin que tu deviennes un signe pour tes successeurs. »",
      s: "Coran, sourate Yûnus (10), verset 92." },

    { id: "p45", t: 5,
      q: "Comment le Coran nomme-t-il le père d'Ibrâhîm ?",
      a: ["Âzar", "Târikh", "Imrân", "Nâhûr"],
      x: "« Et lorsqu'Ibrâhîm dit à Âzar, son père : Prends-tu des idoles comme divinités ? »",
      s: "Coran, sourate Al-An'âm (6), verset 74." },

    { id: "p56", t: 5,
      q: "Quelle grande bataille de 15 H (636) ouvrit le Châm aux musulmans face à l'armée byzantine ?",
      a: ["Le Yarmouk", "Al-Qâdisiyya", "Nahâwand", "Hattîn"],
      x: "Khâlid ibn al-Walîd y joua un rôle déterminant. Al-Qâdisiyya et Nahâwand furent livrées contre les Perses ; Hattîn bien plus tard, contre les croisés. Certains historiens datent le Yarmouk de 13 H.",
      s: BID + ", année 15 de l'Hégire." },

    { id: "p57", t: 5,
      q: "Quel compagnon commanda l'armée musulmane à la bataille d'Al-Qâdisiyya contre les Perses ?",
      a: ["Sa'd ibn Abî Waqqâs", "Khâlid ibn al-Walîd", "'Amr ibn al-'Âs", "Abû 'Ubayda ibn al-Jarrâh"],
      x: "Cette victoire (vers 15 H / 636) ouvrit l'Irak aux musulmans, sous le califat de 'Umar.",
      s: BID + ", année 14-15 de l'Hégire." },

    { id: "p60", t: 5,
      q: "Quel calife abbasside fonda la ville de Bagdad ?",
      a: ["Abû Ja'far al-Mansûr", "Hârûn ar-Rashîd", "Al-Ma'mûn", "'Umar ibn 'Abd al-'Azîz"],
      x: "Il la fonda vers 145 H (762) sur les rives du Tigre, sous le nom de Madînat as-Salâm.",
      s: BID + ", année 145 de l'Hégire." },

    { id: "p61", t: 5,
      q: "Quel chef musulman traversa le détroit qui porte aujourd'hui son nom, en 92 H (711), vers la péninsule Ibérique ?",
      a: ["Târiq ibn Ziyâd", "Mûsâ ibn Nusayr", "'Uqba ibn Nâfi'", "Salâh ad-Dîn"],
      x: "Gibraltar vient de « Jabal Târiq », la montagne de Târiq.",
      s: BID + ", année 92 de l'Hégire." },

    { id: "p62", t: 5,
      q: "Qui reprit Jérusalem en 583 H (1187), après la bataille de Hattîn ?",
      a: ["Salâh ad-Dîn al-Ayyûbî", "Nûr ad-Dîn Zankî", "Baybars", "Hârûn ar-Rashîd"],
      x: "Il entra dans la ville en accordant la sécurité à ses habitants.",
      s: BID + ", année 583 de l'Hégire." },

    { id: "p67", t: 5,
      q: "De quel compagnon le Prophète ﷺ a-t-il dit que Satan, le croisant sur un chemin, en prenait un autre ?",
      a: ["'Umar ibn al-Khattâb", "Abû Bakr as-Siddîq", "Bilâl ibn Rabâh", "Abû Dharr al-Ghifârî"],
      x: "« Par Celui qui tient mon âme dans Sa main, jamais Satan ne te croise sur un chemin sans en prendre un autre. »",
      s: "Sahîh al-Bukhârî n°3683 ; Sahîh Muslim n°2396." },

    { id: "p68", t: 5,
      q: "À qui le Prophète ﷺ a-t-il dit : « Tu es pour moi ce que Hârûn était pour Mûsâ, sauf qu'il n'y aura pas de prophète après moi » ?",
      a: ["'Alî ibn Abî Tâlib", "Abû Bakr as-Siddîq", "Zayd ibn Hâritha", "'Uthmân ibn 'Affân"],
      x: "Il le lui dit en le laissant à Médine lors de l'expédition de Tabûk.",
      s: "Sahîh al-Bukhârî n°3706 et n°4416 ; Sahîh Muslim n°2404." },

    { id: "p72", t: 5,
      q: "De quel compagnon le Prophète ﷺ a-t-il dit : « Si je devais prendre un ami intime (khalîl), je prendrais Abû Bakr » ?",
      a: ["Abû Bakr as-Siddîq", "'Umar ibn al-Khattâb", "'Alî ibn Abî Tâlib", "'Uthmân ibn 'Affân"],
      x: "Il ajouta : « mais c'est la fraternité de l'islam ».",
      s: "Sahîh al-Bukhârî n°3654 ; Sahîh Muslim n°2382." },

    /* ---------------------------- palier 6 ---------------------------- */
    { id: "p39", t: 6,
      q: "Selon le Coran, quel est le seul peuple qui crut à temps et dont la foi lui profita, évitant le châtiment ?",
      a: ["Le peuple de Yûnus", "Le peuple de Nûh", "Le peuple de 'Âd", "Le peuple de Pharaon"],
      x: "« Si seulement il y avait eu une cité qui crût et à qui sa foi eût profité, excepté le peuple de Yûnus ! »",
      s: "Coran, sourate Yûnus (10), verset 98." },

    { id: "p40", t: 6,
      q: "Combien de temps dura le vent glacial qui anéantit le peuple de 'Âd ?",
      a: ["Sept nuits et huit jours", "Trois jours", "Quarante jours", "Une seule nuit"],
      x: "« Il le déchaîna contre eux pendant sept nuits et huit jours consécutifs. »",
      s: "Coran, sourate Al-Hâqqa (69), versets 6-7." },

    { id: "p46", t: 6,
      q: "Selon le Coran, quel signe fut donné à Zakariyyâ pour confirmer l'annonce de son fils ?",
      a: ["Ne pas pouvoir parler aux gens pendant trois nuits, bien que sain", "Voir une étoile nouvelle", "Recevoir un bâton qui fleurit", "Entendre parler un oiseau"],
      x: "« Ton signe sera que tu ne pourras parler aux gens pendant trois nuits, tout en étant bien portant. »",
      s: "Coran, sourate Maryam (19), verset 10." },

    { id: "p47", t: 6,
      q: "Dans le Coran, où l'Arche de Nûh s'immobilisa-t-elle ?",
      a: ["Sur le mont Al-Jûdî", "Sur le mont Sinaï", "Sur le mont Uhud", "Sur le mont 'Arafat"],
      x: "« L'arche s'installa sur le Jûdî. »",
      s: "Coran, sourate Hûd (11), verset 44." },

    { id: "p63", t: 6,
      q: "Quel calife omeyyade, réputé pour sa justice et son ascétisme, ne régna qu'environ deux ans et demi (99-101 H) ?",
      a: ["'Umar ibn 'Abd al-'Azîz", "'Abd al-Malik ibn Marwân", "Al-Walîd ibn 'Abd al-Malik", "Hishâm ibn 'Abd al-Malik"],
      x: "Il est souvent appelé « le cinquième calife bien guidé » pour la qualité de son gouvernement.",
      s: BID + ", années 99-101 de l'Hégire." },

    { id: "p65", t: 6,
      q: "Quel imam est l'auteur d'Al-Muwatta', l'un des premiers recueils de hadiths et de jurisprudence ?",
      a: ["Mâlik ibn Anas", "Ahmad ibn Hanbal", "Ash-Shâfi'î", "Abû Hanîfa"],
      x: "L'imam de Médine (mort en 179 H) y réunit hadiths, avis des compagnons et pratique des Médinois. Ahmad ibn Hanbal est l'auteur du Musnad.",
      s: "Adh-Dhahabî, Siyar a'lâm an-nubalâ', biographie de l'imam Mâlik." },

    { id: "p70", t: 6,
      q: "Qui le Prophète ﷺ a-t-il désigné comme le plus savant de sa communauté sur le licite et l'illicite ?",
      a: ["Mu'âdh ibn Jabal", "Abû Hurayra", "Zayd ibn Thâbit", "Ubayy ibn Ka'b"],
      x: "Dans le même hadith, Zayd ibn Thâbit est cité pour les parts d'héritage et Ubayy ibn Ka'b pour la récitation du Coran.",
      s: "Sunan at-Tirmidhî n°3790 (hadith d'Anas, authentique)." },

    { id: "p71", t: 6,
      q: "Quel prophète, selon al-Bukhârî, priait la moitié de la nuit et jeûnait un jour sur deux ?",
      a: ["Dâwûd", "Sulaymân", "Yahyâ", "Ayyûb"],
      x: "« La prière la plus aimée d'Allah est celle de Dâwûd… et le jeûne le plus aimé d'Allah est celui de Dâwûd. »",
      s: "Sahîh al-Bukhârî n°1131 ; Sahîh Muslim n°1159." }
  ].map(function (q) { q.theme = 'prophetes'; return q; }));
})();
