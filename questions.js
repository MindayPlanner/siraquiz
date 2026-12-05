/* ==========================================================================
   SiraQuiz — Banque de questions
   --------------------------------------------------------------------------
   Format de chaque question :
     id   : identifiant unique et stable (sert à l'historique et à la rotation)
     era  : période de la Sîra (voir ERAS dans script.js)
     q    : énoncé
     a    : 4 propositions — LA PREMIÈRE EST TOUJOURS LA BONNE RÉPONSE
            (l'ordre est mélangé automatiquement à l'affichage)
     x    : explication pédagogique affichée après la réponse

   Sources principales : Sîra d'Ibn Hishâm (d'après Ibn Ishâq), Tabaqât
   d'Ibn Sa'd, Sahîh al-Bukhârî, Sahîh Muslim, « Ar-Rahîq al-Makhtûm »
   d'al-Mubârakfûrî, « Zâd al-Ma'âd » d'Ibn al-Qayyim.
   Lorsque les sources divergent, l'explication le précise.

   Pour ajouter une question : copier un bloc, lui donner un nouvel id
   unique (ex. "f33"), placer la bonne réponse en premier.
   ========================================================================== */

window.SIRA_QUESTIONS = {

  /* ------------------------------------------------------------------ */
  /*  NIVEAU FACILE                                                      */
  /* ------------------------------------------------------------------ */
  facile: [
    { id: "f01", era: "avant",
      q: "Dans quelle ville le Prophète Muhammad ﷺ est-il né ?",
      a: ["La Mecque", "Médine", "Tâ'if", "Jérusalem"],
      x: "Il est né à La Mecque, au sein de la tribu de Quraysh, vers l'an 570, appelé « l'année de l'Éléphant »." },

    { id: "f02", era: "avant",
      q: "Comment s'appelait la mère du Prophète ﷺ ?",
      a: ["Âmina bint Wahb", "Khadîja bint Khuwaylid", "Halîma as-Sa'diyya", "Fâtima bint Asad"],
      x: "Âmina bint Wahb était issue du clan des Banû Zuhra. Elle mourut alors que son fils n'avait qu'environ six ans." },

    { id: "f03", era: "avant",
      q: "Comment s'appelait le père du Prophète ﷺ ?",
      a: ["'Abd Allâh ibn 'Abd al-Muttalib", "Abû Tâlib", "Al-'Abbâs", "Hamza"],
      x: "Selon l'avis le plus répandu, 'Abd Allâh mourut à Yathrib avant la naissance de son fils. Le Prophète ﷺ naquit donc orphelin de père." },

    { id: "f04", era: "avant",
      q: "Quelle nourrice du désert s'occupa du Prophète ﷺ durant ses premières années ?",
      a: ["Halîma as-Sa'diyya", "Umm Ayman", "Sawda bint Zam'a", "Asmâ' bint Abî Bakr"],
      x: "Selon une coutume des familles mecquoises, l'enfant fut confié à Halîma, de la tribu des Banû Sa'd, chez qui il grandit dans le désert." },

    { id: "f05", era: "avant",
      q: "Qui fut la première épouse du Prophète ﷺ ?",
      a: ["Khadîja bint Khuwaylid", "'Âisha bint Abî Bakr", "Sawda bint Zam'a", "Hafsa bint 'Umar"],
      x: "Khadîja, commerçante respectée, fut sa première épouse et la première à croire en son message. Il ne prit aucune autre épouse de son vivant." },

    { id: "f06", era: "mecque",
      q: "Dans quelle grotte le Prophète ﷺ reçut-il la première révélation ?",
      a: ["La grotte de Hirâ'", "La grotte de Thawr", "Une grotte du mont Uhud", "Une grotte du mont 'Arafat"],
      x: "Il se retirait pour méditer dans la grotte de Hirâ', sur le Jabal an-Nûr près de La Mecque. C'est là que l'ange Jibrîl vint à lui, au mois de Ramadan." },

    { id: "f07", era: "mecque",
      q: "Quel ange transmit la révélation au Prophète ﷺ ?",
      a: ["Jibrîl (Gabriel)", "Mîkâ'îl (Michel)", "Isrâfîl", "Mâlik"],
      x: "Jibrîl est l'ange chargé de transmettre la révélation divine aux prophètes." },

    { id: "f08", era: "mecque",
      q: "Quel fut le premier mot révélé au Prophète ﷺ ?",
      a: ["« Iqra' » — Lis !", "« Qul » — Dis !", "« Bismillâh »", "« Al-hamdu lillâh »"],
      x: "Les premiers versets révélés sont le début de la sourate Al-'Alaq (96:1-5) : « Lis, au nom de ton Seigneur qui a créé… » (al-Bukhârî et Muslim)." },

    { id: "f09", era: "hijra",
      q: "Vers quelle ville le Prophète ﷺ effectua-t-il l'Hégire en 622 ?",
      a: ["Yathrib, la future Médine", "Tâ'if", "Jérusalem", "Damas"],
      x: "Yathrib prit ensuite le nom de Madînat an-Nabî, « la ville du Prophète », abrégé en Médine." },

    { id: "f10", era: "hijra",
      q: "Quel compagnon accompagna le Prophète ﷺ lors de l'Hégire ?",
      a: ["Abû Bakr as-Siddîq", "'Umar ibn al-Khattâb", "'Uthmân ibn 'Affân", "Bilâl ibn Rabâh"],
      x: "Abû Bakr se cacha avec lui dans la grotte de Thawr. Le Coran y fait allusion : « le second de deux, quand ils étaient dans la grotte » (9:40)." },

    { id: "f11", era: "avant",
      q: "À quelle tribu appartenait le Prophète ﷺ ?",
      a: ["Quraysh", "Banû Sa'd", "Aws", "Thaqîf"],
      x: "Il appartenait au clan des Banû Hâshim, de la tribu de Quraysh, qui avait la garde de la Ka'ba." },

    { id: "f12", era: "avant",
      q: "Qui prit en charge le Prophète ﷺ juste après la mort de sa mère ?",
      a: ["Son grand-père 'Abd al-Muttalib", "Son oncle Abû Lahab", "Sa nourrice Halîma", "Son oncle Al-'Abbâs"],
      x: "Son grand-père 'Abd al-Muttalib le recueillit. À la mort de celui-ci, environ deux ans plus tard, son oncle Abû Tâlib prit le relais." },

    { id: "f13", era: "avant",
      q: "Quel oncle éleva le Prophète ﷺ et le protégea longtemps face à Quraysh ?",
      a: ["Abû Tâlib", "Abû Lahab", "Al-'Abbâs", "Al-Hârith"],
      x: "Abû Tâlib le protégea toute sa vie, même sans embrasser l'islam. Sa mort, vers la 10e année de la prophétie, laissa le Prophète ﷺ plus exposé." },

    { id: "f14", era: "avant",
      q: "Quel surnom les Mecquois donnaient-ils au Prophète ﷺ avant même la prophétie ?",
      a: ["Al-Amîn, « le digne de confiance »", "As-Siddîq, « le véridique »", "Al-Fârûq, « celui qui distingue »", "Sayf Allâh, « le sabre d'Allah »"],
      x: "Son honnêteté était reconnue de tous. Les autres surnoms appartiennent à des compagnons : As-Siddîq (Abû Bakr), Al-Fârûq ('Umar), Sayf Allâh (Khâlid)." },

    { id: "f15", era: "mecque",
      q: "Vers quel âge le Prophète ﷺ reçut-il la première révélation ?",
      a: ["Environ 40 ans", "Environ 25 ans", "Environ 33 ans", "Environ 50 ans"],
      x: "Il avait environ 40 ans, vers l'an 610. Il prêcha ensuite pendant environ 23 ans." },

    { id: "f16", era: "mecque",
      q: "Comment appelle-t-on le voyage nocturne du Prophète ﷺ de La Mecque à Jérusalem ?",
      a: ["Al-Isrâ'", "Al-Hijra", "Al-Fath", "Al-Mu'âkhât"],
      x: "L'Isrâ' mena le Prophète ﷺ à la mosquée Al-Aqsâ ; il fut suivi du Mi'râj, l'ascension céleste. La sourate 17 porte ce nom. Sa date exacte fait l'objet de divergences." },

    { id: "f17", era: "medine",
      q: "Quelle fut la première mosquée fondée par le Prophète ﷺ ?",
      a: ["La mosquée de Qubâ'", "La mosquée du Prophète", "La mosquée Al-Aqsâ", "La mosquée des Deux Qiblas"],
      x: "En arrivant près de Médine, il séjourna quelques jours à Qubâ' et y fonda la première mosquée, avant de bâtir sa mosquée au cœur de Médine." },

    { id: "f18", era: "medine",
      q: "Quelle fut la première grande bataille des musulmans ?",
      a: ["Badr", "Uhud", "Le Fossé (al-Khandaq)", "Hunayn"],
      x: "La bataille de Badr eut lieu en Ramadan de l'an 2 H (624). Les musulmans, bien moins nombreux, l'emportèrent face à Quraysh." },

    { id: "f19", era: "medine",
      q: "Qui fut le premier muezzin de l'islam ?",
      a: ["Bilâl ibn Rabâh", "'Ammâr ibn Yâsir", "Salmân al-Fârisî", "Abû Hurayra"],
      x: "Ancien esclave torturé pour sa foi puis affranchi par Abû Bakr, Bilâl fut choisi pour sa belle voix afin d'appeler à la prière." },

    { id: "f20", era: "mecque",
      q: "Quel jeune cousin, qui vivait dans le foyer du Prophète ﷺ, fut parmi les tout premiers à embrasser l'islam ?",
      a: ["'Alî ibn Abî Tâlib", "Ja'far ibn Abî Tâlib", "'Aqîl ibn Abî Tâlib", "'Abd Allâh ibn 'Abbâs"],
      x: "Le Prophète ﷺ avait pris 'Alî en charge dans son enfance. Il fut parmi les premiers croyants, avec Khadîja, Abû Bakr et Zayd ibn Hâritha." },

    { id: "f21", era: "hijra",
      q: "Quel événement marque le début du calendrier musulman (hégirien) ?",
      a: ["L'Hégire", "La naissance du Prophète ﷺ", "La première révélation", "La conquête de La Mecque"],
      x: "Le calendrier hégirien, institué sous le califat de 'Umar, part de l'année de l'Hégire (622)." },

    { id: "f22", era: "mecque",
      q: "Vers quel pays les premiers musulmans persécutés émigrèrent-ils ?",
      a: ["L'Abyssinie (actuelle Éthiopie)", "La Perse", "L'Égypte", "Le Yémen"],
      x: "Vers 615, un groupe de musulmans trouva refuge en Abyssinie, dont le roi chrétien était réputé juste." },

    { id: "f23", era: "mecque",
      q: "Quel souverain accueillit et protégea les musulmans réfugiés en Abyssinie ?",
      a: ["An-Najâshî (le Négus)", "Héraclius", "Kisrâ (Chosroès)", "Al-Muqawqis"],
      x: "Le Négus refusa de livrer les musulmans aux émissaires de Quraysh venus réclamer leur retour." },

    { id: "f24", era: "avant",
      q: "Quelle activité le Prophète ﷺ exerça-t-il dans sa jeunesse, avant de se consacrer au commerce ?",
      a: ["Berger", "Forgeron", "Scribe", "Pêcheur"],
      x: "Il garda les moutons pour des gens de La Mecque. Selon un hadith rapporté par al-Bukhârî, tous les prophètes ont été bergers." },

    { id: "f25", era: "medine",
      q: "Avec qui le traité d'Al-Hudaybiya fut-il conclu en l'an 6 H ?",
      a: ["Quraysh", "Les Byzantins", "Les Perses", "La tribu de Hawâzin"],
      x: "Les musulmans, venus accomplir la 'Umra, furent arrêtés à Al-Hudaybiya. Une trêve fut alors conclue avec Quraysh." },

    { id: "f26", era: "medine",
      q: "En quelle année de l'Hégire La Mecque fut-elle conquise ?",
      a: ["8 H (630)", "2 H (624)", "5 H (627)", "10 H (632)"],
      x: "La Mecque fut conquise en Ramadan de l'an 8 H, presque sans combat. Le Prophète ﷺ accorda un pardon général à ses habitants." },

    { id: "f27", era: "medine",
      q: "Quelle fille du Prophète ﷺ épousa 'Alî ibn Abî Tâlib ?",
      a: ["Fâtima", "Zaynab", "Ruqayya", "Umm Kulthûm"],
      x: "Fâtima, fille du Prophète ﷺ et de Khadîja, épousa 'Alî. Ils eurent pour fils al-Hasan et al-Husayn." },

    { id: "f28", era: "fin",
      q: "Où le Prophète ﷺ est-il enterré ?",
      a: ["À Médine", "À La Mecque", "À Jérusalem", "À Tâ'if"],
      x: "Il fut enterré dans la chambre de 'Âisha, où il s'était éteint. Cet emplacement est aujourd'hui intégré à la mosquée du Prophète." },

    { id: "f29", era: "fin",
      q: "À quel âge le Prophète ﷺ est-il décédé ?",
      a: ["63 ans", "60 ans", "65 ans", "70 ans"],
      x: "Selon l'avis le plus solide (al-Bukhârî et Muslim), il s'éteignit à 63 ans (années lunaires), en l'an 11 H (632)." },

    { id: "f30", era: "fin",
      q: "En quelle année de l'Hégire eut lieu le pèlerinage d'adieu ?",
      a: ["10 H", "6 H", "8 H", "11 H"],
      x: "En 10 H (632), il accomplit son unique pèlerinage après l'Hégire, appelé « pèlerinage d'adieu », durant lequel il prononça un sermon célèbre." },

    { id: "f31", era: "mecque",
      q: "Quel est le nom de la monture du Prophète ﷺ lors du voyage nocturne (Isrâ') ?",
      a: ["Al-Burâq", "Al-Qaswâ'", "Duldul", "Ya'fûr"],
      x: "Les hadiths authentiques décrivent Al-Burâq comme une monture blanche, plus grande qu'un âne et plus petite qu'une mule. Al-Qaswâ' était sa chamelle, Duldul sa mule." },

    { id: "f32", era: "mecque",
      q: "Quelle fut la première personne à croire au message du Prophète ﷺ ?",
      a: ["Khadîja, son épouse", "Abû Bakr, son ami", "Abû Tâlib, son oncle", "'Umar ibn al-Khattâb"],
      x: "Khadîja le réconforta dès la première révélation et crut en lui. 'Umar n'embrassa l'islam que plusieurs années plus tard ; Abû Tâlib, lui, ne se convertit pas." }
  ],

  /* ------------------------------------------------------------------ */
  /*  NIVEAU MOYEN                                                       */
  /* ------------------------------------------------------------------ */
  moyen: [
    { id: "m01", era: "avant",
      q: "Le Prophète ﷺ est né « l'année de l'Éléphant ». À quoi ce nom fait-il référence ?",
      a: ["À l'expédition d'Abraha contre la Ka'ba", "À la naissance d'un éléphant blanc à La Mecque", "À une caravane venue d'Inde", "À une victoire de Quraysh sur la Perse"],
      x: "Abraha, gouverneur du Yémen pour le royaume d'Aksoum, marcha sur La Mecque avec un éléphant pour détruire la Ka'ba. Son armée fut anéantie, comme le relate la sourate Al-Fîl (105)." },

    { id: "m02", era: "avant",
      q: "Où mourut Âmina, la mère du Prophète ﷺ ?",
      a: ["À Al-Abwâ'", "À Tâ'if", "À Badr", "À La Mecque"],
      x: "Elle mourut à Al-Abwâ', entre Médine et La Mecque, au retour d'une visite à Yathrib. Umm Ayman ramena l'enfant, âgé d'environ six ans, à La Mecque." },

    { id: "m03", era: "avant",
      q: "Lors d'un voyage vers le Châm avec Abû Tâlib, quel moine chrétien aurait reconnu en lui les signes d'un futur prophète ?",
      a: ["Bahîrâ", "Waraqa ibn Nawfal", "'Addâs", "Tamîm ad-Dârî"],
      x: "Le récit de Bahîrâ, à Busrâ, est rapporté par les biographes et par at-Tirmidhî. Certains savants ont toutefois discuté l'authenticité de quelques détails de ce récit." },

    { id: "m04", era: "mecque",
      q: "Après la première révélation, Khadîja emmena le Prophète ﷺ chez son cousin, connaisseur des Écritures. Qui était-il ?",
      a: ["Waraqa ibn Nawfal", "Bahîrâ", "'Uthmân ibn Maz'ûn", "Abû Tâlib"],
      x: "Waraqa confirma qu'il s'agissait du même messager céleste envoyé à Moïse, et prédit que son peuple le chasserait (al-Bukhârî)." },

    { id: "m05", era: "mecque",
      q: "Qui est considérée comme la première martyre de l'islam ?",
      a: ["Sumayya bint Khayyât", "Khadîja bint Khuwaylid", "Umm 'Ammâra", "Asmâ' bint Abî Bakr"],
      x: "Sumayya, mère de 'Ammâr ibn Yâsir, fut tuée par Abû Jahl à cause de sa foi, durant les persécutions à La Mecque." },

    { id: "m06", era: "mecque",
      q: "Qu'appelle-t-on « l'année de la tristesse » ('Âm al-Huzn) ?",
      a: ["L'année des décès de Khadîja et d'Abû Tâlib", "L'année de la défaite d'Uhud", "L'année de l'exil en Abyssinie", "L'année du décès du Prophète ﷺ"],
      x: "Vers la 10e année de la prophétie, il perdit coup sur coup son épouse Khadîja et son oncle protecteur Abû Tâlib." },

    { id: "m07", era: "mecque",
      q: "Dans quelle ville le Prophète ﷺ alla-t-il prêcher avant l'Hégire, avant d'en être chassé à coups de pierres ?",
      a: ["Tâ'if", "Médine", "Khaybar", "Jedda"],
      x: "Il se rendit à Tâ'if auprès de la tribu de Thaqîf. Rejeté et blessé, il refusa pourtant que ses habitants soient punis, espérant que leurs descendants croiraient." },

    { id: "m08", era: "mecque",
      q: "Comment appelle-t-on les pactes d'allégeance conclus près de Minâ avec des habitants de Yathrib avant l'Hégire ?",
      a: ["Les serments d'Al-'Aqaba", "Le serment d'ar-Ridwân", "Le Hilf al-Fudûl", "Le traité d'Al-Hudaybiya"],
      x: "Deux serments furent prêtés à Al-'Aqaba, lors des pèlerinages de deux années successives. Ils ouvrirent la voie à l'Hégire." },

    { id: "m09", era: "mecque",
      q: "Quel compagnon fut envoyé à Yathrib après le premier serment d'Al-'Aqaba pour y enseigner l'islam ?",
      a: ["Mus'ab ibn 'Umayr", "Mu'âdh ibn Jabal", "Abû Hurayra", "'Abd Allâh ibn Mas'ûd"],
      x: "Grâce à Mus'ab, de nombreux membres des Aws et des Khazraj embrassèrent l'islam. Il tomba en martyr à Uhud." },

    { id: "m10", era: "medine",
      q: "Quelles étaient les deux grandes tribus arabes de Yathrib ?",
      a: ["Les Aws et les Khazraj", "Quraysh et Thaqîf", "Hawâzin et Ghatafân", "Les Banû Sa'd et les Banû Bakr"],
      x: "Longtemps rivales, ces deux tribus formèrent les Ansâr (« les auxiliaires ») en accueillant le Prophète ﷺ et les émigrés." },

    { id: "m11", era: "medine",
      q: "Après l'Hégire, entre qui le Prophète ﷺ établit-il un lien de fraternité (al-mu'âkhât) ?",
      a: ["Entre les Muhâjirûn et les Ansâr", "Entre les Aws et Quraysh", "Entre les musulmans et les Byzantins", "Entre les clans de Quraysh"],
      x: "Chaque émigré mecquois fut lié à un Médinois, qui partagea souvent ses biens avec lui. Exemple célèbre : 'Abd ar-Rahmân ibn 'Awf et Sa'd ibn ar-Rabî'." },

    { id: "m12", era: "medine",
      q: "Vers quelle ville les musulmans s'orientaient-ils pour prier avant que la qibla ne soit fixée vers La Mecque ?",
      a: ["Jérusalem", "Médine", "Damas", "Sanaa"],
      x: "Ils priaient vers Jérusalem (Bayt al-Maqdis). Environ seize ou dix-sept mois après l'Hégire, la qibla fut orientée vers la Ka'ba (2:144)." },

    { id: "m13", era: "medine",
      q: "Combien de musulmans environ participèrent à la bataille de Badr ?",
      a: ["Un peu plus de 300", "Environ 100", "Environ 700", "Environ 3 000"],
      x: "Les sources citent généralement 313 à 317 combattants, face à environ un millier de Qurayshites." },

    { id: "m14", era: "medine",
      q: "Quel oncle du Prophète ﷺ, surnommé « le lion d'Allah », tomba en martyr à Uhud ?",
      a: ["Hamza ibn 'Abd al-Muttalib", "Al-'Abbâs ibn 'Abd al-Muttalib", "Abû Tâlib", "Az-Zubayr ibn 'Abd al-Muttalib"],
      x: "Hamza fut tué à Uhud (3 H). Le Prophète ﷺ le qualifia de « maître des martyrs »." },

    { id: "m15", era: "medine",
      q: "Quelle erreur renversa le cours de la bataille d'Uhud ?",
      a: ["Des archers quittèrent la colline où ils étaient postés", "Les musulmans arrivèrent en retard", "Une tempête dispersa l'armée", "Les Byzantins vinrent soutenir Quraysh"],
      x: "Le Prophète ﷺ avait ordonné aux archers de ne pas quitter leur poste. Croyant la victoire acquise, beaucoup descendirent ; la cavalerie de Khâlid ibn al-Walîd, alors non musulman, contourna les lignes." },

    { id: "m16", era: "medine",
      q: "Quel compagnon proposa de creuser un fossé pour défendre Médine ?",
      a: ["Salmân al-Fârisî", "Sa'd ibn Mu'âdh", "'Umar ibn al-Khattâb", "Abû Bakr as-Siddîq"],
      x: "Salmân, d'origine perse, suggéra cette technique connue dans son pays. Les musulmans creusèrent le fossé aux côtés du Prophète ﷺ (5 H)." },

    { id: "m17", era: "medine",
      q: "Sous quel autre nom connaît-on la bataille du Fossé (al-Khandaq) ?",
      a: ["La bataille des Coalisés (al-Ahzâb)", "La bataille de la Victoire (al-Fath)", "La bataille de Hunayn", "La bataille du Butin (al-Anfâl)"],
      x: "Quraysh s'était alliée à plusieurs tribus, dont Ghatafân, pour assiéger Médine. La sourate 33 porte le nom d'Al-Ahzâb." },

    { id: "m18", era: "medine",
      q: "Quelle sourate, révélée au retour d'Al-Hudaybiya, qualifie ce traité de « victoire éclatante » ?",
      a: ["Al-Fath (La Victoire)", "An-Nasr (Le Secours)", "Al-Anfâl (Le Butin)", "At-Tawba (Le Repentir)"],
      x: "La sourate 48 s'ouvre sur ces mots. La trêve permit à l'islam de se diffuser largement dans la péninsule." },

    { id: "m19", era: "medine",
      q: "Quelle oasis fortifiée, au nord de Médine, fut conquise par les musulmans en l'an 7 H ?",
      a: ["Khaybar", "Tabûk", "Tâ'if", "Mu'ta"],
      x: "Après la prise de ses forteresses, ses habitants conservèrent l'exploitation de leurs terres contre la moitié des récoltes." },

    { id: "m20", era: "medine",
      q: "Lors de quelle bataille Zayd ibn Hâritha, Ja'far ibn Abî Tâlib et 'Abd Allâh ibn Rawâha tombèrent-ils successivement ?",
      a: ["Mu'ta", "Tabûk", "Le Yarmouk", "Hunayn"],
      x: "À Mu'ta (8 H), face à une armée byzantine et alliée bien plus nombreuse, les trois chefs désignés tombèrent l'un après l'autre. Khâlid ibn al-Walîd organisa ensuite le repli." },

    { id: "m21", era: "medine",
      q: "Quel compagnon le Prophète ﷺ surnomma-t-il « Sayf Allâh » (le sabre d'Allah) ?",
      a: ["Khâlid ibn al-Walîd", "Hamza ibn 'Abd al-Muttalib", "'Amr ibn al-'Âs", "Sa'd ibn Abî Waqqâs"],
      x: "Khâlid reçut ce surnom à la suite de Mu'ta. Il avait embrassé l'islam peu avant, vers l'an 8 H." },

    { id: "m22", era: "medine",
      q: "Quelle bataille opposa les musulmans aux Hawâzin, peu après la conquête de La Mecque ?",
      a: ["Hunayn", "Badr", "Tabûk", "Khaybar"],
      x: "À Hunayn (8 H), les musulmans, très nombreux, furent d'abord surpris et dispersés avant de l'emporter. Le Coran évoque cet épisode (9:25)." },

    { id: "m23", era: "fin",
      q: "Quelle fut la dernière grande expédition menée en personne par le Prophète ﷺ, en l'an 9 H ?",
      a: ["Tabûk", "Mu'ta", "Khaybar", "Hunayn"],
      x: "L'expédition de Tabûk, vers la frontière byzantine, eut lieu en pleine chaleur et en période de disette. Elle se termina sans combat." },

    { id: "m24", era: "avant",
      q: "Quel compagnon, offert comme esclave à Khadîja, fut affranchi puis adopté par le Prophète ﷺ ?",
      a: ["Zayd ibn Hâritha", "Anas ibn Mâlik", "Bilâl ibn Rabâh", "Usâma ibn Zayd"],
      x: "Zayd préféra rester auprès du Prophète ﷺ plutôt que de repartir avec sa famille. Il est le seul compagnon nommé dans le Coran (33:37)." },

    { id: "m25", era: "fin",
      q: "Chez quelle épouse le Prophète ﷺ passa-t-il ses derniers jours ?",
      a: ["'Âisha", "Hafsa", "Umm Salama", "Maymûna"],
      x: "Durant sa maladie, il demanda à ses épouses la permission d'être soigné chez 'Âisha. C'est là qu'il s'éteignit et fut enterré." },

    { id: "m26", era: "fin",
      q: "Qui devint le premier calife après le décès du Prophète ﷺ ?",
      a: ["Abû Bakr as-Siddîq", "'Umar ibn al-Khattâb", "'Alî ibn Abî Tâlib", "'Uthmân ibn 'Affân"],
      x: "Abû Bakr reçut l'allégeance des musulmans à la Saqîfa des Banû Sâ'ida. Pendant la maladie du Prophète ﷺ, c'est lui qui avait dirigé la prière." },

    { id: "m27", era: "mecque",
      q: "Pendant combien d'années environ le Prophète ﷺ prêcha-t-il à La Mecque avant l'Hégire ?",
      a: ["Environ 13 ans", "Environ 3 ans", "Environ 7 ans", "Environ 23 ans"],
      x: "Environ 13 ans à La Mecque, puis environ 10 ans à Médine, soit environ 23 ans de révélation." },

    { id: "m28", era: "mecque",
      q: "Quel compagnon prit la parole devant le Négus pour défendre les musulmans réfugiés en Abyssinie ?",
      a: ["Ja'far ibn Abî Tâlib", "Abû Bakr as-Siddîq", "'Uthmân ibn 'Affân", "Mus'ab ibn 'Umayr"],
      x: "Ja'far, cousin du Prophète ﷺ, présenta l'islam au Négus et répondit aux émissaires de Quraysh, menés par 'Amr ibn al-'Âs." },

    { id: "m29", era: "mecque",
      q: "Quelle sourate Ja'far récita-t-il devant le Négus, l'émouvant aux larmes ?",
      a: ["Maryam", "Yâ-Sîn", "Al-Kahf", "Al-Fâtiha"],
      x: "Il récita le début de la sourate Maryam (19), qui évoque Marie et la naissance de Jésus. Le Négus déclara que ce message et celui de Jésus venaient d'une même source." },

    { id: "m30", era: "mecque",
      q: "Combien de temps dura environ le boycott imposé par Quraysh aux Banû Hâshim ?",
      a: ["Environ trois ans", "Environ trois mois", "Environ un an", "Environ dix ans"],
      x: "Vers la 7e année de la prophétie, Quraysh interdit tout commerce et tout mariage avec les Banû Hâshim, confinés dans le vallon d'Abû Tâlib. Le boycott causa de grandes privations." },

    { id: "m31", era: "medine",
      q: "En quelle année de l'Hégire eut lieu la bataille d'Uhud ?",
      a: ["3 H", "1 H", "5 H", "7 H"],
      x: "Uhud eut lieu en Shawwâl de l'an 3 H (625), au pied du mont Uhud, au nord de Médine." },

    { id: "m32", era: "medine",
      q: "Combien de temps environ après l'Hégire la qibla fut-elle orientée vers la Ka'ba ?",
      a: ["Environ 16 à 17 mois", "Environ 3 jours", "Environ 5 ans", "Environ 10 ans"],
      x: "Al-Bukhârî rapporte, d'après al-Barâ' ibn 'Âzib, que les musulmans prièrent vers Jérusalem seize ou dix-sept mois avant le changement de qibla." }
  ],

  /* ------------------------------------------------------------------ */
  /*  NIVEAU DIFFICILE                                                   */
  /* ------------------------------------------------------------------ */
  difficile: [
    { id: "d01", era: "avant",
      q: "Selon l'avis majoritaire, en quel mois lunaire le Prophète ﷺ est-il né ?",
      a: ["Rabî' al-Awwal", "Ramadan", "Muharram", "Rajab"],
      x: "La majorité le fait naître un lundi de Rabî' al-Awwal (le lundi est attesté chez Muslim). Le jour exact diverge : le 12 est le plus cité, d'autres avancent le 2, le 8 ou le 9." },

    { id: "d02", era: "avant",
      q: "Selon l'avis le plus répandu, quel âge avait le Prophète ﷺ lors de son mariage avec Khadîja ?",
      a: ["25 ans", "20 ans", "30 ans", "40 ans"],
      x: "Il avait 25 ans selon l'avis le plus répandu. L'âge de Khadîja est plus discuté : on cite souvent 40 ans, mais certains rapports donnent un âge plus jeune." },

    { id: "d03", era: "avant",
      q: "Dans sa jeunesse, le Prophète ﷺ assista à un pacte entre clans de Quraysh pour défendre les opprimés. Comment s'appelle-t-il ?",
      a: ["Hilf al-Fudûl", "Bay'at ar-Ridwân", "La Sahîfa de Médine", "Le pacte d'Al-'Aqaba"],
      x: "Conclu dans la maison de 'Abd Allâh ibn Jud'ân, ce pacte engageait à secourir toute victime d'injustice à La Mecque. Le Prophète ﷺ dit plus tard qu'il y répondrait encore en islam." },

    { id: "d04", era: "avant",
      q: "Lors de la reconstruction de la Ka'ba, quel litige entre clans de Quraysh le Prophète ﷺ résolut-il ?",
      a: ["Qui replacerait la Pierre noire", "Le partage de l'eau de Zamzam", "La garde des clés de la Ka'ba", "Le tracé des limites du territoire sacré"],
      x: "Il posa la Pierre noire sur un manteau dont chaque chef de clan tint un pan, puis la remit lui-même en place. Il avait alors environ 35 ans." },

    { id: "d05", era: "mecque",
      q: "Combien d'hommes de Yathrib prêtèrent le premier serment d'Al-'Aqaba ?",
      a: ["12", "3", "40", "73"],
      x: "Douze hommes prêtèrent le premier serment. L'année suivante, au second serment, ils étaient environ 73 hommes et 2 femmes." },

    { id: "d06", era: "hijra",
      q: "Combien de nuits le Prophète ﷺ et Abû Bakr restèrent-ils cachés dans la grotte de Thawr ?",
      a: ["Trois nuits", "Une nuit", "Sept nuits", "Dix nuits"],
      x: "Selon al-Bukhârî, 'Abd Allâh, fils d'Abû Bakr, leur rapportait chaque nuit les nouvelles de La Mecque, et 'Âmir ibn Fuhayra effaçait leurs traces avec son troupeau." },

    { id: "d07", era: "hijra",
      q: "Quel guide, alors non musulman, conduisit le Prophète ﷺ et Abû Bakr vers Yathrib par une route peu fréquentée ?",
      a: ["'Abd Allâh ibn Urayqit", "Surâqa ibn Mâlik", "'Âmir ibn Fuhayra", "Mus'ab ibn 'Umayr"],
      x: "Réputé compétent et digne de confiance, il fut engagé comme guide. 'Âmir ibn Fuhayra, affranchi d'Abû Bakr, voyageait aussi avec eux." },

    { id: "d08", era: "hijra",
      q: "Quel cavalier poursuivit le Prophète ﷺ durant l'Hégire, avant que sa monture ne s'enfonce dans le sol ?",
      a: ["Surâqa ibn Mâlik", "Abû Jahl", "Khâlid ibn al-Walîd", "'Ikrima ibn Abî Jahl"],
      x: "Attiré par la récompense promise par Quraysh, Surâqa renonça à sa poursuite et reçut un écrit de sauvegarde. Il embrassa l'islam après la conquête de La Mecque." },

    { id: "d09", era: "hijra",
      q: "Quelle compagne fut surnommée « Dhât an-Nitâqayn » (celle aux deux ceintures) ?",
      a: ["Asmâ' bint Abî Bakr", "'Âisha bint Abî Bakr", "Umm Kulthûm", "Fâtima bint Muhammad"],
      x: "Pendant l'Hégire, Asmâ' coupa sa ceinture en deux pour attacher les provisions du Prophète ﷺ et de son père. Elle était l'épouse d'az-Zubayr ibn al-'Awwâm." },

    { id: "d10", era: "hijra",
      q: "Chez quel compagnon médinois le Prophète ﷺ logea-t-il en attendant la construction de sa mosquée et de ses appartements ?",
      a: ["Abû Ayyûb al-Ansârî", "Sa'd ibn 'Ubâda", "Sa'd ibn Mu'âdh", "Ubayy ibn Ka'b"],
      x: "Abû Ayyûb l'hébergea plusieurs mois. Il mourut bien plus tard, âgé, lors d'une expédition vers Constantinople, où se trouve sa tombe." },

    { id: "d11", era: "hijra",
      q: "Comment s'appelait la chamelle du Prophète ﷺ, qui s'agenouilla à Médine à l'emplacement de la future mosquée ?",
      a: ["Al-Qaswâ'", "Al-Burâq", "Duldul", "Ya'fûr"],
      x: "Il la laissa avancer librement. Le terrain où elle s'agenouilla, qui appartenait à deux orphelins, fut acheté pour y bâtir la mosquée." },

    { id: "d12", era: "medine",
      q: "Quel chef de Quraysh, persécuteur acharné des premiers musulmans, fut tué à la bataille de Badr ?",
      a: ["Abû Jahl", "Abû Lahab", "Abû Sufyân", "Suhayl ibn 'Amr"],
      x: "'Amr ibn Hishâm, surnommé Abû Jahl, fut mortellement blessé par deux jeunes Ansâr (al-Bukhârî). Abû Lahab n'était pas à Badr ; Abû Sufyân et Suhayl embrassèrent plus tard l'islam." },

    { id: "d13", era: "medine",
      q: "Qui commandait les archers postés sur la colline lors de la bataille d'Uhud ?",
      a: ["'Abd Allâh ibn Jubayr", "Az-Zubayr ibn al-'Awwâm", "Sa'd ibn Abî Waqqâs", "'Alî ibn Abî Tâlib"],
      x: "Il commandait une cinquantaine d'archers (al-Bukhârî). Resté à son poste avec quelques hommes, il tomba en martyr lors de la contre-attaque." },

    { id: "d14", era: "medine",
      q: "Qui tua Hamza, l'oncle du Prophète ﷺ, à la bataille d'Uhud ?",
      a: ["Wahshî ibn Harb", "Khâlid ibn al-Walîd", "'Ikrima ibn Abî Jahl", "Abû Sufyân"],
      x: "Wahshî, esclave abyssin à qui l'on avait promis la liberté, le tua d'un coup de lance. Il embrassa l'islam plus tard (récit rapporté par al-Bukhârî)." },

    { id: "d15", era: "medine",
      q: "Comment s'appelle le serment que les compagnons prêtèrent sous un arbre à Al-Hudaybiya ?",
      a: ["Bay'at ar-Ridwân", "Le serment d'Al-'Aqaba", "Le Hilf al-Fudûl", "Al-Mu'âkhât"],
      x: "Croyant 'Uthmân tué à La Mecque, les compagnons (environ 1 400 selon l'avis le plus courant) prêtèrent ce serment. Le Coran évoque la satisfaction d'Allah envers eux (48:18)." },

    { id: "d16", era: "medine",
      q: "Qui le Prophète ﷺ envoya-t-il négocier auprès de Quraysh à Al-Hudaybiya ?",
      a: ["'Uthmân ibn 'Affân", "'Umar ibn al-Khattâb", "Abû Bakr as-Siddîq", "Khâlid ibn al-Walîd"],
      x: "'Uthmân fut choisi en raison de ses appuis familiaux à La Mecque. La fausse rumeur de sa mort provoqua le serment d'ar-Ridwân." },

    { id: "d17", era: "medine",
      q: "Quelle durée de trêve le traité d'Al-Hudaybiya prévoyait-il ?",
      a: ["10 ans", "2 ans", "5 ans", "20 ans"],
      x: "La trêve devait durer dix ans. Elle fut rompue moins de deux ans plus tard, ce qui mena à la conquête de La Mecque." },

    { id: "d18", era: "medine",
      q: "Quel événement entraîna la rupture du traité d'Al-Hudaybiya ?",
      a: ["L'attaque des Banû Bakr, alliés de Quraysh, contre les Khuzâ'a, alliés des musulmans", "L'assassinat d'un émissaire musulman à La Mecque", "Une attaque de Quraysh contre Médine", "Le refus de Quraysh de laisser les musulmans accomplir la 'Umra"],
      x: "Les Banû Bakr attaquèrent les Khuzâ'a avec l'aide de certains Qurayshites, en violation du traité. Le Prophète ﷺ prépara alors la marche sur La Mecque (8 H)." },

    { id: "d19", era: "medine",
      q: "Lors de la conquête de La Mecque, la maison de quel chef qurayshite fut déclarée lieu de sécurité ?",
      a: ["Abû Sufyân", "Abû Lahab", "Suhayl ibn 'Amr", "'Ikrima ibn Abî Jahl"],
      x: "Selon Muslim, quiconque entrait dans la maison d'Abû Sufyân, restait chez lui portes fermées ou entrait dans la Mosquée sacrée était en sécurité. Abû Sufyân venait d'embrasser l'islam." },

    { id: "d20", era: "medine",
      q: "Environ combien de combattants accompagnèrent le Prophète ﷺ lors de la conquête de La Mecque ?",
      a: ["Environ 10 000", "Environ 1 400", "Environ 3 000", "Environ 30 000"],
      x: "Environ 10 000 hommes marchèrent sur La Mecque. À Al-Hudaybiya, deux ans plus tôt, ils étaient environ 1 400 ; à Tabûk, l'année suivante, environ 30 000." },

    { id: "d21", era: "medine",
      q: "Selon le hadith rapporté par al-Bukhârî, combien d'idoles entouraient la Ka'ba lors de la conquête ?",
      a: ["360", "7", "40", "1 000"],
      x: "Le Prophète ﷺ les renversa en récitant : « La vérité est venue et le faux a disparu » (17:81)." },

    { id: "d22", era: "medine",
      q: "Quel compagnon porta la lettre du Prophète ﷺ destinée à l'empereur byzantin Héraclius ?",
      a: ["Dihya al-Kalbî", "'Abd Allâh ibn Hudhâfa", "Hâtib ibn Abî Balta'a", "'Amr ibn Umayya ad-Damrî"],
      x: "Dihya remit la lettre au gouverneur de Busrâ, qui la transmit à Héraclius (al-Bukhârî). Les autres furent envoyés au roi de Perse, au Muqawqis et au Négus." },

    { id: "d23", era: "medine",
      q: "Quel dirigeant d'Égypte répondit courtoisement à la lettre du Prophète ﷺ et lui envoya des présents, dont Mâriya ?",
      a: ["Al-Muqawqis", "Héraclius", "Kisrâ (Chosroès)", "An-Najâshî (le Négus)"],
      x: "Al-Muqawqis ne se convertit pas, mais répondit avec respect. Mâriya la Copte donna au Prophète ﷺ un fils, Ibrâhîm." },

    { id: "d24", era: "fin",
      q: "Quel fils du Prophète ﷺ mourut en bas âge à Médine, le jour d'une éclipse solaire ?",
      a: ["Ibrâhîm", "Al-Qâsim", "'Abd Allâh", "Al-Hasan"],
      x: "Des gens attribuèrent l'éclipse à sa mort. Le Prophète ﷺ les corrigea : le soleil et la lune ne s'éclipsent pour la mort de personne (al-Bukhârî). Al-Qâsim et 'Abd Allâh étaient morts à La Mecque." },

    { id: "d25", era: "fin",
      q: "Où le Prophète ﷺ prononça-t-il le grand sermon du pèlerinage d'adieu, rapporté par Jâbir dans Sahîh Muslim ?",
      a: ["À 'Arafa", "Dans la mosquée de Médine", "À Qubâ'", "À Al-Hudaybiya"],
      x: "Il y rappela le caractère sacré de la vie et des biens, les droits des femmes et l'abolition de l'usure. D'autres allocutions furent prononcées à Minâ." },

    { id: "d26", era: "fin",
      q: "À qui le Prophète ﷺ confia-t-il, peu avant sa mort, le commandement d'une armée vers les terres byzantines ?",
      a: ["Usâma ibn Zayd", "Khâlid ibn al-Walîd", "'Amr ibn al-'Âs", "Abû 'Ubayda ibn al-Jarrâh"],
      x: "Usâma, fils de Zayd ibn Hâritha, n'avait pas vingt ans. Abû Bakr maintint l'envoi de cette armée après le décès du Prophète ﷺ." },

    { id: "d27", era: "fin",
      q: "Quel jour de la semaine le Prophète ﷺ est-il décédé ?",
      a: ["Un lundi", "Un vendredi", "Un jeudi", "Un samedi"],
      x: "Il s'éteignit un lundi de Rabî' al-Awwal 11 H (al-Bukhârî). Le 12 du mois est la date la plus citée, mais elle reste discutée par les historiens." },

    { id: "d28", era: "medine",
      q: "Juste après quelle bataille eut lieu le siège des Banû Qurayza ?",
      a: ["La bataille du Fossé (al-Khandaq)", "Badr", "Uhud", "Khaybar"],
      x: "Après le siège de Médine (5 H), les musulmans assiégèrent les Banû Qurayza, qui avaient rompu leur alliance. Sa'd ibn Mu'âdh fut désigné comme arbitre." },

    { id: "d29", era: "medine",
      q: "Au retour de quelle expédition eut lieu l'épisode de la calomnie (al-ifk) contre 'Âisha ?",
      a: ["L'expédition contre les Banû al-Mustaliq", "Tabûk", "Badr", "Hunayn"],
      x: "'Âisha fut accusée à tort au retour de cette expédition (dite aussi d'al-Muraysî'). Son innocence fut proclamée par des versets de la sourate An-Nûr (24:11-20)." },

    { id: "d30", era: "medine",
      q: "Comment appelle-t-on le document qui organisa, après l'Hégire, les relations entre les différentes communautés de Médine ?",
      a: ["La Sahîfa (Charte de Médine)", "Le Hilf al-Fudûl", "Le traité d'Al-Hudaybiya", "Le serment d'Al-'Aqaba"],
      x: "Rapportée notamment par Ibn Ishâq, la Sahîfa définissait les droits et devoirs des musulmans, des tribus et des communautés juives, ainsi que la défense commune de la cité." },

    { id: "d31", era: "fin",
      q: "Quel compagnon, l'un des trois restés à Médine sans excuse lors de Tabûk, raconta en détail son histoire et son repentir ?",
      a: ["Ka'b ibn Mâlik", "Hassân ibn Thâbit", "Abû Dharr al-Ghifârî", "Mu'âdh ibn Jabal"],
      x: "Ka'b ibn Mâlik, Murâra ibn ar-Rabî' et Hilâl ibn Umayya furent mis à l'écart cinquante nuits avant que leur repentir soit accepté (9:118). Le récit de Ka'b figure chez al-Bukhârî." }
  ]
};
