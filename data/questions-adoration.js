/* ==========================================================================
   SiraQuiz — Thème 2 : La prière et les actes d'adoration
   Même format que questions-sira.js. Pour les questions de jurisprudence,
   les divergences reconnues entre écoles sont signalées dans l'explication.
   ========================================================================== */
(function () {
  var MUGHNI = "Ibn Qudâma, Al-Mughnî";
  var BIDAYA = "Ibn Rushd, Bidâyat al-Mujtahid";

  window.SIRAQUIZ_BANK = (window.SIRAQUIZ_BANK || []).concat([
    /* ---------------------------- palier 1 ---------------------------- */
    { id: "a01", t: 1,
      q: "Combien de prières obligatoires un musulman accomplit-il chaque jour ?",
      a: ["Cinq", "Trois", "Quatre", "Six"],
      x: "Les cinq prières quotidiennes furent prescrites lors du Mi'râj, l'ascension céleste du Prophète ﷺ.",
      s: "Sahîh al-Bukhârî n°349 ; Sahîh Muslim n°162-163." },

    { id: "a02", t: 1,
      q: "Sur combien de piliers l'islam est-il bâti ?",
      a: ["Cinq", "Trois", "Six", "Sept"],
      x: "L'attestation de foi, la prière, la zakat, le pèlerinage et le jeûne du Ramadan.",
      s: "Sahîh al-Bukhârî n°8 ; Sahîh Muslim n°16 (hadith d'Ibn 'Umar)." },

    { id: "a03", t: 1,
      q: "Quel est le premier pilier de l'islam ?",
      a: ["L'attestation de foi (shahâda)", "La prière", "La zakat", "Le jeûne"],
      x: "Témoigner qu'il n'y a de divinité qu'Allah et que Muhammad est le Messager d'Allah est cité en premier dans le hadith des piliers.",
      s: "Sahîh al-Bukhârî n°8 ; Sahîh Muslim n°16." },

    { id: "a04", t: 1,
      q: "Durant quel mois le jeûne est-il obligatoire ?",
      a: ["Ramadan", "Sha'bân", "Muharram", "Dhû l-Hijja"],
      x: "« Ô vous qui croyez ! Le jeûne vous a été prescrit… » ; « Le mois de Ramadan, au cours duquel le Coran a été descendu… »",
      s: "Coran, sourate Al-Baqara (2), versets 183 et 185." },

    { id: "a05", t: 1,
      q: "Comment appelle-t-on les petites ablutions faites avant la prière ?",
      a: ["Al-wudû'", "Al-ghusl", "At-tayammum", "Al-i'tikâf"],
      x: "Le wudû' consiste à laver le visage, les avant-bras, à passer les mains mouillées sur la tête et à laver les pieds. Le ghusl est la grande ablution.",
      s: "Coran, sourate Al-Mâ'ida (5), verset 6 ; Sahîh al-Bukhârî n°135." },

    { id: "a06", t: 1,
      q: "Combien de rak'at compte la prière obligatoire de l'aube (Fajr) ?",
      a: ["Deux", "Trois", "Quatre", "Une"],
      x: "Le Fajr compte deux rak'at, le Maghrib trois, le Dhuhr, l'Asr et l'Ichâ' quatre chacune, selon la pratique transmise du Prophète ﷺ.",
      s: "Consensus des savants (ijmâ') rapporté par " + MUGHNI + ", Livre de la prière ; Sahîh al-Bukhârî n°350." },

    { id: "a07", t: 1,
      q: "Combien de rak'at compte la prière obligatoire du coucher du soleil (Maghrib) ?",
      a: ["Trois", "Deux", "Quatre", "Cinq"],
      x: "Le Maghrib est la seule prière obligatoire de trois rak'at ; il n'est jamais raccourci en voyage.",
      s: "Consensus des savants rapporté par " + MUGHNI + ", Livre de la prière ; Sahîh al-Bukhârî n°1090." },

    { id: "a08", t: 1,
      q: "Vers quelle direction les musulmans se tournent-ils pour prier ?",
      a: ["La Ka'ba, à La Mecque", "Jérusalem", "Médine", "Le soleil levant"],
      x: "« Tourne ton visage vers la Mosquée sacrée. Où que vous soyez, tournez-y vos visages. »",
      s: "Coran, sourate Al-Baqara (2), verset 144." },

    { id: "a09", t: 1,
      q: "Comment appelle-t-on le pèlerinage obligatoire à La Mecque, accompli au mois de Dhû l-Hijja ?",
      a: ["Al-Hajj", "Al-'Umra", "Al-I'tikâf", "As-Sa'y"],
      x: "Le Hajj est obligatoire pour celui qui en a la capacité. La 'Umra est le « petit pèlerinage », possible toute l'année.",
      s: "Coran, sourate Âl 'Imrân (3), verset 97." },

    { id: "a10", t: 1,
      q: "Qu'est-ce que la zakat ?",
      a: ["Une aumône obligatoire prélevée sur certains biens", "Une aumône facultative", "Une prière de nuit", "Un jeûne volontaire"],
      x: "Le Prophète ﷺ chargea Mu'âdh d'enseigner aux gens du Yémen qu'Allah leur a prescrit une aumône prise de leurs riches et rendue à leurs pauvres.",
      s: "Sahîh al-Bukhârî n°1395 ; Sahîh Muslim n°19 (hadith d'Ibn 'Abbâs)." },

    { id: "a11", t: 1,
      q: "À quel moment se termine le jeûne de chaque journée de Ramadan ?",
      a: ["Au coucher du soleil", "À midi", "À la prière de l'Ichâ'", "À minuit"],
      x: "« Lorsque la nuit arrive d'ici et que le jour s'en va d'ici, et que le soleil s'est couché, le jeûneur rompt son jeûne. »",
      s: "Sahîh al-Bukhârî n°1954 ; Coran, sourate Al-Baqara (2), verset 187." },

    { id: "a12", t: 1,
      q: "Quelle fête marque la fin du mois de Ramadan ?",
      a: ["'Îd al-Fitr", "'Îd al-Adhâ", "'Âchûrâ'", "La nuit du Destin"],
      x: "Le Prophète ﷺ dit aux Médinois qu'Allah leur avait donné en remplacement de leurs fêtes deux jours meilleurs : le jour du Fitr et le jour de l'Adhâ.",
      s: "Sunan Abî Dâwûd n°1134 (hadith d'Anas, authentique)." },

    /* ---------------------------- palier 2 ---------------------------- */
    { id: "a13", t: 2,
      q: "Lors des ablutions (wudû'), quelle partie du corps est essuyée avec les mains mouillées, et non lavée ?",
      a: ["La tête", "Le visage", "Les avant-bras", "Les pieds"],
      x: "Le verset des ablutions ordonne de laver le visage et les mains jusqu'aux coudes, de passer les mains mouillées sur la tête, et de laver les pieds jusqu'aux chevilles.",
      s: "Coran, sourate Al-Mâ'ida (5), verset 6." },

    { id: "a14", t: 2,
      q: "Après quel état le grand lavage (ghusl) est-il obligatoire ?",
      a: ["L'état d'impureté majeure (janâba)", "Après avoir mangé", "Après avoir dormi", "Après chaque prière"],
      x: "« Si vous êtes en état d'impureté majeure, purifiez-vous. » Les menstrues et les lochies imposent aussi le ghusl.",
      s: "Coran, sourate Al-Mâ'ida (5), verset 6 ; Sahîh al-Bukhârî n°248 (description du ghusl)." },

    { id: "a15", t: 2,
      q: "En l'absence d'eau, avec quoi effectue-t-on la purification sèche (tayammum) ?",
      a: ["De la terre pure (sa'îd)", "Du lait", "De l'huile", "Du parfum"],
      x: "« Si vous ne trouvez pas d'eau, recourez à une terre pure. » 'Ammâr ibn Yâsir rapporte comment le Prophète ﷺ lui montra le geste.",
      s: "Coran, sourate An-Nisâ' (4), verset 43 ; Sahîh al-Bukhârî n°338." },

    { id: "a16", t: 2,
      q: "La prière du vendredi (Jumu'a) remplace quelle prière ?",
      a: ["Le Dhuhr", "Le Fajr", "L'Asr", "L'Ichâ'"],
      x: "« Lorsqu'on appelle à la prière du vendredi, accourez à l'invocation d'Allah. » Elle se fait à l'heure du Dhuhr et le remplace.",
      s: "Coran, sourate Al-Jumu'a (62), verset 9 ; " + MUGHNI + ", Livre de la prière du vendredi." },

    { id: "a17", t: 2,
      q: "Quel est le taux de la zakat sur l'argent épargné (or, argent, monnaie) ?",
      a: ["2,5 %", "5 %", "10 %", "20 %"],
      x: "La lettre d'Abû Bakr fixe la zakat de l'argent au quart du dixième, soit 2,5 %.",
      s: "Sahîh al-Bukhârî n°1454 (lettre d'Abû Bakr rapportée par Anas)." },

    { id: "a18", t: 2,
      q: "De quel repas le Prophète ﷺ a-t-il dit : « Prenez-le, car il contient une bénédiction » ?",
      a: ["Le repas de l'aube (suhûr)", "Le repas de rupture du jeûne (iftâr)", "Le repas de mariage (walîma)", "Le repas de l''aqîqa"],
      x: "Le suhûr est le repas pris avant l'aube par celui qui jeûne.",
      s: "Sahîh al-Bukhârî n°1923 ; Sahîh Muslim n°1095 (hadith d'Anas)." },

    { id: "a19", t: 2,
      q: "Que doit faire celui qui mange ou boit par oubli pendant qu'il jeûne ?",
      a: ["Poursuivre son jeûne, qui reste valable", "Rompre son jeûne", "Le rattraper le lendemain", "Nourrir un pauvre"],
      x: "« Qu'il complète son jeûne, car c'est Allah qui l'a nourri et abreuvé. »",
      s: "Sahîh al-Bukhârî n°1933 ; Sahîh Muslim n°1155 (hadith d'Abû Hurayra)." },

    { id: "a20", t: 2,
      q: "Selon le Coran, la Nuit du Destin (Laylat al-Qadr) est meilleure que…",
      a: ["Mille mois", "Cent nuits", "Une année", "Soixante-dix ans"],
      x: "« La Nuit du Destin est meilleure que mille mois. »",
      s: "Coran, sourate Al-Qadr (97), verset 3." },

    { id: "a21", t: 2,
      q: "À quelle occasion prononce-t-on la talbiya : « Labbayka Allâhumma labbayk… » ?",
      a: ["Pendant l'état de sacralisation (ihrâm) du Hajj ou de la 'Umra", "Le jour de l'Aïd", "Après chaque prière", "En entrant à la mosquée"],
      x: "Ibn 'Umar rapporte la formule exacte de la talbiya du Prophète ﷺ, prononcée par le pèlerin en état d'ihrâm.",
      s: "Sahîh al-Bukhârî n°1549 ; Sahîh Muslim n°1184." },

    { id: "a22", t: 2,
      q: "Dans l'appel à quelle prière ajoute-t-on « As-salâtu khayrun mina n-nawm » (la prière est meilleure que le sommeil) ?",
      a: ["Le Fajr", "Le Dhuhr", "Le Maghrib", "L'Ichâ'"],
      x: "Cette formule fut enseignée par le Prophète ﷺ à Abû Mahdhûra pour le premier appel de l'aube.",
      s: "Sunan Abî Dâwûd n°500-501 (hadith d'Abû Mahdhûra, authentique)." },

    { id: "a23", t: 2,
      q: "Quel jour de Dhû l-Hijja les pèlerins se tiennent-ils à 'Arafa ?",
      a: ["Le 9", "Le 1er", "Le 10", "Le 27"],
      x: "La station à 'Arafa, le 9 Dhû l-Hijja, est le cœur du pèlerinage : « Le pèlerinage, c'est 'Arafa. »",
      s: "Sunan at-Tirmidhî n°889 (hadith de 'Abd ar-Rahmân ibn Ya'mar, authentique) ; Sahîh Muslim n°1218." },

    { id: "a24", t: 2,
      q: "Comment appelle-t-on les deux prosternations faites pour réparer un oubli dans la prière ?",
      a: ["Sujûd as-sahw", "Sujûd at-tilâwa", "Sujûd ash-shukr", "Salât al-istikhâra"],
      x: "Si l'on doute du nombre de rak'at, on retient la certitude puis on fait deux prosternations avant le salut.",
      s: "Sahîh Muslim n°571 (hadith d'Abû Sa'îd al-Khudrî)." },

    /* ---------------------------- palier 3 ---------------------------- */
    { id: "a25", t: 3,
      q: "Selon le hadith rapporté par Muslim, combien de fois dit-on « Subhân Allâh » après la prière obligatoire ?",
      a: ["33 fois", "10 fois", "7 fois", "100 fois"],
      x: "33 fois Subhân Allâh, 33 fois Al-hamdu lillâh, 33 fois Allâhu akbar, et l'on complète la centaine par « Lâ ilâha illâ-llâh wahdahu lâ sharîka lah… ».",
      s: "Sahîh Muslim n°597 (hadith d'Abû Hurayra)." },

    { id: "a26", t: 3,
      q: "Combien de catégories de bénéficiaires de la zakat le Coran énumère-t-il ?",
      a: ["Huit", "Quatre", "Cinq", "Douze"],
      x: "Les pauvres, les nécessiteux, ceux qui la collectent, ceux dont on gagne les cœurs, l'affranchissement, les endettés, la cause d'Allah et le voyageur.",
      s: "Coran, sourate At-Tawba (9), verset 60." },

    { id: "a27", t: 3,
      q: "Quelle quantité le Prophète ﷺ a-t-il prescrite pour la zakat al-fitr, par personne ?",
      a: ["Un sâ' de dattes ou d'orge", "Un dinar d'or", "Un dirham d'argent", "Un repas complet"],
      x: "Le sâ' est une mesure de volume d'environ quatre doubles poignées. La zakat al-fitr doit être versée avant la prière de l'Aïd.",
      s: "Sahîh al-Bukhârî n°1503 ; Sahîh Muslim n°984 (hadith d'Ibn 'Umar)." },

    { id: "a28", t: 3,
      q: "Combien de fois le Hajj est-il obligatoire dans la vie, pour celui qui en a la capacité ?",
      a: ["Une seule fois", "Chaque année", "Deux fois", "Sept fois"],
      x: "Interrogé « Chaque année ? », le Prophète ﷺ répondit que s'il disait oui, cela deviendrait obligatoire et qu'ils n'en seraient pas capables.",
      s: "Sahîh Muslim n°1337 (hadith d'Abû Hurayra)." },

    { id: "a29", t: 3,
      q: "Que doit rattraper une femme après ses menstrues survenues pendant le Ramadan ?",
      a: ["Les jours de jeûne, mais pas les prières", "Les prières et les jours de jeûne", "Ni les prières ni le jeûne", "Les prières seulement"],
      x: "'Âisha dit : « Il nous était ordonné de rattraper le jeûne, et non de rattraper la prière. »",
      s: "Sahîh Muslim n°335 ; Sahîh al-Bukhârî n°321." },

    { id: "a30", t: 3,
      q: "Selon le Coran, qui peut ne pas jeûner pendant le Ramadan à condition de rattraper les jours plus tard ?",
      a: ["Le malade et le voyageur", "Le commerçant et l'artisan", "L'étudiant et l'enseignant", "Toute personne qui travaille"],
      x: "« Quiconque d'entre vous est malade ou en voyage devra jeûner un nombre égal d'autres jours. »",
      s: "Coran, sourate Al-Baqara (2), versets 184-185." },

    { id: "a31", t: 3,
      q: "Selon le hadith d'Ibn 'Umar, la prière en groupe surpasse la prière seule de combien de degrés ?",
      a: ["27 degrés", "2 degrés", "10 degrés", "70 degrés"],
      x: "Une autre version authentique, d'Abû Sa'îd, parle de 25 degrés ; les savants ont proposé plusieurs manières de les concilier.",
      s: "Sahîh al-Bukhârî n°645 ; Sahîh Muslim n°650 (hadith d'Ibn 'Umar). Version de 25 degrés : Sahîh al-Bukhârî n°646." },

    { id: "a32", t: 3,
      q: "Que recommande le Prophète ﷺ à celui qui entre dans une mosquée, avant de s'asseoir ?",
      a: ["Prier deux rak'at", "Réciter Al-Fâtiha", "Dire « Allâhu akbar » trois fois", "Faire le tour de la mosquée"],
      x: "« Lorsque l'un de vous entre dans la mosquée, qu'il prie deux rak'at avant de s'asseoir. » C'est la prière de salutation de la mosquée.",
      s: "Sahîh al-Bukhârî n°444 ; Sahîh Muslim n°714 (hadith d'Abû Qatâda)." },

    { id: "a33", t: 3,
      q: "Quel est le lieu de sacralisation (mîqât) fixé pour les gens de Médine ?",
      a: ["Dhû l-Hulayfa", "Yalamlam", "Qarn al-Manâzil", "Al-Juhfa"],
      x: "Dhû l-Hulayfa pour Médine, Al-Juhfa pour le Châm, Qarn al-Manâzil pour le Najd, Yalamlam pour le Yémen.",
      s: "Sahîh al-Bukhârî n°1524 ; Sahîh Muslim n°1181 (hadith d'Ibn 'Abbâs)." },

    { id: "a34", t: 3,
      q: "Le jeûne du jour de 'Arafa, pour celui qui n'est pas en pèlerinage, expie les péchés de combien d'années ?",
      a: ["Deux années : la précédente et la suivante", "Une seule année", "Trois années", "Dix années"],
      x: "Le jeûne de 'Âchûrâ', lui, expie l'année précédente.",
      s: "Sahîh Muslim n°1162 (hadith d'Abû Qatâda)." },

    { id: "a56", t: 3,
      q: "Selon Muslim, les deux rak'at surérogatoires avant la prière de l'aube sont meilleures que…",
      a: ["Le bas monde et ce qu'il contient", "Une nuit de prière", "Un jour de jeûne", "Mille aumônes"],
      x: "Le Prophète ﷺ ne les délaissait ni en résidence ni en voyage.",
      s: "Sahîh Muslim n°725 (hadith de 'Âisha)." },

    /* ---------------------------- palier 4 ---------------------------- */
    { id: "a35", t: 4,
      q: "Combien de temps le voyageur peut-il essuyer ses chaussons de cuir (khuff) au lieu de laver ses pieds ?",
      a: ["Trois jours et trois nuits", "Un jour et une nuit", "Sept jours", "Sans limite"],
      x: "Le Prophète ﷺ fixa trois jours et trois nuits pour le voyageur, un jour et une nuit pour le résident.",
      s: "Sahîh Muslim n°276 (hadith de 'Alî)." },

    { id: "a36", t: 4,
      q: "En voyage, quelles prières obligatoires ne sont jamais raccourcies ?",
      a: ["Le Fajr et le Maghrib", "Le Dhuhr et l'Asr", "L'Asr et l'Ichâ'", "Aucune"],
      x: "Seules les prières de quatre rak'at (Dhuhr, Asr, Ichâ') sont ramenées à deux. Le Fajr reste à deux et le Maghrib à trois.",
      s: "Coran, sourate An-Nisâ' (4), verset 101 ; Sahîh al-Bukhârî n°1090 ; consensus rapporté par " + MUGHNI + "." },

    { id: "a37", t: 4,
      q: "Selon Muslim, jeûner le Ramadan puis six jours du mois de Shawwâl équivaut à…",
      a: ["Jeûner toute l'année", "Jeûner deux mois", "Accomplir une 'Umra", "Prier toute une nuit"],
      x: "« Celui qui jeûne le Ramadan, puis le fait suivre de six jours de Shawwâl, c'est comme s'il avait jeûné toute l'année. »",
      s: "Sahîh Muslim n°1164 (hadith d'Abû Ayyûb al-Ansârî)." },

    { id: "a38", t: 4,
      q: "Quelle est la particularité de la prière funéraire (salât al-janâza) ?",
      a: ["Elle se fait debout, sans inclinaison ni prosternation", "Elle se fait assis", "Elle se fait uniquement à la mosquée", "Elle compte deux prosternations seulement"],
      x: "Elle comporte quatre takbîr, prononcés debout. Le Prophète ﷺ l'accomplit ainsi pour le Négus.",
      s: "Sahîh al-Bukhârî n°1245 ; Sahîh Muslim n°951 (hadith d'Abû Hurayra)." },

    { id: "a39", t: 4,
      q: "Pendant quelle période du Ramadan le Prophète ﷺ faisait-il sa retraite spirituelle (i'tikâf) à la mosquée ?",
      a: ["Les dix derniers jours", "Les dix premiers jours", "Le jour du milieu", "Le mois entier chaque année"],
      x: "'Âisha rapporte qu'il fit l'i'tikâf les dix derniers jours jusqu'à son décès, puis ses épouses le firent après lui.",
      s: "Sahîh al-Bukhârî n°2026 ; Sahîh Muslim n°1172." },

    { id: "a40", t: 4,
      q: "Dans l'expiation de celui qui a rompu le jeûne du Ramadan par un rapport intime, le jeûne exigé dure combien de mois consécutifs ?",
      a: ["Deux mois", "Un mois", "Trois mois", "Six mois"],
      x: "L'expiation : affranchir un esclave, sinon jeûner deux mois consécutifs, sinon nourrir soixante pauvres.",
      s: "Sahîh al-Bukhârî n°1936 ; Sahîh Muslim n°1111 (hadith d'Abû Hurayra)." },

    { id: "a41", t: 4,
      q: "Quel est le statut de la prière du witr ?",
      a: ["Sunna fortement recommandée selon la majorité ; obligatoire (wâjib) chez les hanafites", "Obligatoire à l'unanimité", "Interdite après minuit", "Réservée au mois de Ramadan"],
      x: "Le Prophète ﷺ a dit : « Faites du witr votre dernière prière de la nuit. » Les écoles divergent sur son degré d'obligation.",
      s: "Sahîh al-Bukhârî n°998 ; Sahîh Muslim n°751 ; " + BIDAYA + ", chapitre du witr." },

    { id: "a42", t: 4,
      q: "Selon la majorité des savants, le grand lavage (ghusl) du vendredi est…",
      a: ["Fortement recommandé", "Une condition de validité de la prière", "Interdit", "Sans fondement"],
      x: "Un hadith le qualifie de « wâjib » ; un autre précise que celui qui fait seulement le wudû' a bien agi et que le ghusl est meilleur. Une minorité le juge obligatoire.",
      s: "Sahîh al-Bukhârî n°879 ; Sunan at-Tirmidhî n°497 (hadith de Samura, hasan) ; " + BIDAYA + "." },

    { id: "a55", t: 4,
      q: "Selon Muslim, combien de rak'at surérogatoires accomplies chaque jour valent une demeure au Paradis ?",
      a: ["Douze", "Deux", "Six", "Vingt"],
      x: "Selon le détail rapporté par at-Tirmidhî : 4 avant le Dhuhr, 2 après, 2 après le Maghrib, 2 après l'Ichâ' et 2 avant le Fajr.",
      s: "Sahîh Muslim n°728 (hadith d'Umm Habîba) ; Sunan at-Tirmidhî n°415." },

    { id: "a57", t: 4,
      q: "Selon Muslim, quelle prière suffit à acquitter l'aumône due chaque matin pour chacune des articulations du corps ?",
      a: ["Deux rak'at de duhâ (le matin)", "La prière du witr", "La prière de l'Asr", "La prière funéraire"],
      x: "Chaque glorification, louange ou bonne action est une aumône, et deux rak'at de duhâ suffisent pour tout cela.",
      s: "Sahîh Muslim n°720 (hadith d'Abû Dharr)." },

    /* ---------------------------- palier 5 ---------------------------- */
    { id: "a43", t: 5,
      q: "Selon le hadith de Muslim, après avoir mangé quelle viande le Prophète ﷺ a-t-il ordonné de refaire ses ablutions ?",
      a: ["La viande de chameau", "La viande de mouton", "La viande de bœuf", "La volaille"],
      x: "Pour le mouton, il laissa le choix. Les hanbalites considèrent que la viande de chameau annule les ablutions ; la majorité y voit une recommandation ou un avis abrogé.",
      s: "Sahîh Muslim n°360 (hadith de Jâbir ibn Samura) ; " + BIDAYA + "." },

    { id: "a44", t: 5,
      q: "Selon les sources, à combien de dinars d'or le seuil (nisâb) de la zakat sur l'or a-t-il été fixé ?",
      a: ["20 dinars (mithqâl)", "5 dinars", "50 dinars", "100 dinars"],
      x: "Cela correspond à environ 85 g d'or ; la conversion moderne varie légèrement selon les estimations.",
      s: "Sunan Abî Dâwûd n°1573 (hadith de 'Alî, jugé authentique par al-Albânî) ; " + MUGHNI + ", Livre de la zakat." },

    { id: "a45", t: 5,
      q: "En dessous de combien d'awâq d'argent n'y a-t-il pas de zakat, selon al-Bukhârî et Muslim ?",
      a: ["5 awâq (200 dirhams)", "3 awâq", "10 awâq", "20 awâq"],
      x: "« Il n'y a pas de zakat sur moins de cinq awâq d'argent. » Une ûqiya valait 40 dirhams.",
      s: "Sahîh al-Bukhârî n°1447 ; Sahîh Muslim n°979 (hadith d'Abû Sa'îd)." },

    { id: "a46", t: 5,
      q: "Quelle est la particularité de la prière de l'éclipse (salât al-kusûf) décrite par 'Âisha ?",
      a: ["Deux inclinaisons (rukû') dans chaque rak'a", "Aucune inclinaison", "Une seule rak'a", "Elle se prie assis"],
      x: "Le Prophète ﷺ y fit de longues récitations et deux inclinaisons par rak'a, puis rappela que le soleil et la lune sont des signes d'Allah.",
      s: "Sahîh al-Bukhârî n°1044 ; Sahîh Muslim n°901." },

    { id: "a47", t: 5,
      q: "Lors de la prière pour demander la pluie (istisqâ'), quel geste le Prophète ﷺ a-t-il fait ?",
      a: ["Il retourna son manteau", "Il se rasa la tête", "Il jeûna sept jours", "Il égorgea une bête"],
      x: "'Abd Allâh ibn Zayd rapporte qu'il sortit, pria, se tourna vers la qibla et retourna son manteau.",
      s: "Sahîh al-Bukhârî n°1012 ; Sahîh Muslim n°894." },

    { id: "a48", t: 5,
      q: "Lequel de ces actes est un pilier (rukn) du Hajj, sans lequel le pèlerinage n'est pas valide ?",
      a: ["Le tawâf al-ifâda", "Le tawâf d'adieu", "Boire l'eau de Zamzam", "Le pas accéléré (ramal)"],
      x: "Les écoles s'accordent sur ce pilier. Le tawâf d'adieu est obligatoire ou recommandé selon les écoles ; Zamzam et le ramal sont des sunnas.",
      s: "Coran, sourate Al-Hajj (22), verset 29 ; " + BIDAYA + ", Livre du pèlerinage." },

    /* ---------------------------- palier 6 ---------------------------- */
    { id: "a49", t: 6,
      q: "Quelle distance minimale la majorité des savants (malikites, chaféites, hanbalites) retient-elle pour raccourcir la prière ?",
      a: ["Quatre burud, soit environ 80 km", "Environ 10 km", "Environ 500 km", "Aucune distance : toute sortie de la ville"],
      x: "Ibn 'Umar et Ibn 'Abbâs raccourcissaient pour quatre burud. Les hanafites retiennent trois jours de marche ; d'autres savants s'en remettent à l'usage.",
      s: "Sahîh al-Bukhârî, Livre du raccourcissement de la prière, chapitre « Sur quelle distance raccourcit-on ? » ; " + MUGHNI + "." },

    { id: "a51", t: 6,
      q: "À Muzdalifa, lors du pèlerinage d'adieu, quelles prières le Prophète ﷺ a-t-il regroupées ?",
      a: ["Le Maghrib et l'Ichâ'", "Le Dhuhr et l'Asr", "Le Fajr et le Dhuhr", "L'Asr et le Maghrib"],
      x: "À 'Arafa, il avait regroupé le Dhuhr et l'Asr ; à Muzdalifa, il regroupa le Maghrib et l'Ichâ'.",
      s: "Sahîh Muslim n°1218 (hadith de Jâbir)." },

    { id: "a52", t: 6,
      q: "Quel est le taux de zakat sur les récoltes irriguées par un effort humain (et non par la pluie) ?",
      a: ["5 % (la moitié du dixième)", "10 %", "2,5 %", "20 %"],
      x: "Ce qu'arrosent le ciel et les sources est soumis au dixième ; ce qui est irrigué par un effort, à la moitié du dixième.",
      s: "Sahîh al-Bukhârî n°1483 (hadith d'Ibn 'Umar)." },

    { id: "a53", t: 6,
      q: "Quelle quantité d'eau le Prophète ﷺ utilisait-il habituellement pour ses ablutions (wudû') ?",
      a: ["Un mudd (environ deux poignées jointes)", "Un sâ'", "Un seau entier", "Trois sâ'"],
      x: "Anas rapporte qu'il faisait ses ablutions avec un mudd et le ghusl avec un sâ' jusqu'à cinq mudd : un modèle de sobriété.",
      s: "Sahîh al-Bukhârî n°201 ; Sahîh Muslim n°325." },

    { id: "a58", t: 6,
      q: "Selon le hadith rapporté par Muslim, que fait celui qui doute du nombre de rak'at accomplies ?",
      a: ["Il écarte le doute, retient ce dont il est certain, puis fait deux prosternations", "Il recommence toute la prière", "Il s'arrête et demande aux autres", "Il ajoute une rak'a sans prosternation"],
      x: "Si sa prière était complète, les deux prosternations constituent une humiliation pour Satan ; sinon, elles la complètent.",
      s: "Sahîh Muslim n°571 (hadith d'Abû Sa'îd al-Khudrî)." },

    { id: "a59", t: 6,
      q: "Que dit le Prophète ﷺ de celui qui ne délaisse pas la parole mensongère et les actes qui y correspondent pendant son jeûne ?",
      a: ["Allah n'a pas besoin qu'il délaisse sa nourriture et sa boisson", "Son jeûne vaut double", "Il doit jeûner deux jours de plus", "Il doit nourrir un pauvre"],
      x: "Le jeûne est aussi une discipline de la langue et du comportement.",
      s: "Sahîh al-Bukhârî n°1903 (hadith d'Abû Hurayra)." }
  ].map(function (q) { q.theme = 'adoration'; return q; }));
})();
