/*
 * Jeu « Les lettres h, o et a » (semaine 13, révisions de la période 2).
 * Trois manches à la suite, une par lettre, avec les valeurs vues dans les lectures 7 à 12 :
 *   La lettre h : ch → [ch], ph → [f], h tout seul → on ne l'entend pas
 *   La lettre o : o → [o], ou → [ou], oi → [oua], oin → [ouin]
 *   La lettre a : a → [a], au/eau → [o], ai → [è], ain → [in], an/am → [an]
 * Manches du h et du o (ÉCOUTE) : la photo est montrée et la voix dit le mot ; l'enfant le range
 *   selon ce qu'il entend. Le mot écrit n'apparaît qu'une fois la photo rangée, sous sa vignette.
 * Manche du a (LECTURE, lecture: true) : à l'oreille, « le seau » ne fait pas travailler la lettre a ;
 *   le mot est donc écrit, sans voix, l'enfant le lit et le range ; la photo apparaît une fois rangé.
 * (Le dossier s'appelle lecture-h-o-a : ne pas le renommer, les paperboards de la maîtresse y renvoient.)
 * Manche du h : chaque case montre la lettre, puis l'oreille et le son (comme en semaine 7).
 * Manche du o : les cases montrent seulement l'écriture (o, ou, oi, oin), sans transcription phonétique.
 * Manche du a : les cases montrent seulement le son entendu.
 * Dans une manche, chaque mot ne fait entendre qu'un seul des sons de ses cases.
 * Attention aux petits mots dans la manche du a : « la » fait entendre [a], « un » presque [in]
 * → on écrit le, une, du.
 * 24 mots : un par élève de la classe (et un de plus). Mots de la dictée : elle cherche, une aile, le champ.
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 */
lancerJeuTri({
  titre: 'Les lettres h, o et a',
  accueil: '../../semaine-13.html',
  consigne: "Trois manches : la lettre h, puis la lettre o, puis la lettre a. Qu'est-ce que tu entends dans le mot ? Fais glisser la carte dans la bonne case !",
  dossierImages: '../../images/cartes/',

  manches: [
    {
      nom: 'La lettre h',
      consigne: "ch se dit [ch], ph se dit [f], et h tout seul ne s'entend pas : c'est l'oreille barrée !",
      cases: [
        { id: 'ch', lettre: 'ch', prononce: '[ch]', couleur: '#e76f51' },
        { id: 'ph', lettre: 'ph', prononce: '[f]',  couleur: '#2a9d8f' },
        { id: 'h',  lettre: 'h',  prononce: null,   couleur: '#9b5de5' }, // oreille barrée : h muet
      ],
      mots: [
        { mot: 'une branche',  image: 'branche.jpg',  case: 'ch' },
        { mot: 'elle cherche', image: 'cherche.jpg',  case: 'ch' },
        { mot: 'le phoque',    image: 'phoque.jpg',   case: 'ph' },
        { mot: 'un éléphant',  image: 'elephant.jpg', case: 'ph' },
        { mot: 'une histoire', image: 'histoire.jpg', case: 'h' },
        { mot: 'un homme',     image: 'homme.jpg',    case: 'h' },
      ],
    },
    {
      nom: 'La lettre o',
      consigne: "Écoute bien le mot : faut-il écrire o, ou, oi ou oin ?",
      cases: [
        { id: 'o',   lettre: 'o',   couleur: '#3a86ff' },
        { id: 'ou',  lettre: 'ou',  couleur: '#e76f51' },
        { id: 'oi',  lettre: 'oi',  couleur: '#9b5de5' },
        { id: 'oin', lettre: 'oin', couleur: '#2a9d8f' },
      ],
      mots: [
        { mot: 'une moto',  image: 'moto.jpg',  case: 'o' },
        { mot: 'un vélo',   image: 'velo.jpg',  case: 'o' },
        { mot: 'une poule', image: 'poule.jpg', case: 'ou' },
        { mot: 'un loup',   image: 'loup.jpg',  case: 'ou' },
        { mot: 'le soir',   image: 'soir.jpg',  case: 'oi' },
        { mot: 'une poire', image: 'poire.jpg', case: 'oi' },
        { mot: 'le foin',   image: 'foin.jpg',  case: 'oin' },
        { mot: 'un coin',   image: 'coin.jpg',  case: 'oin' },
      ],
    },
    {
      nom: 'La lettre a',
      lecture: true, // le mot est écrit, sans voix : il faut le lire
      consigne: "Cette fois, lis le mot tout seul ! Entends-tu [a], [o], [è], [in] ou [an] ? Fais glisser le mot dans la bonne case : sa photo apparaîtra !",
      cases: [
        { id: 'a',   entendu: '[a]',  couleur: '#e76f51' },
        { id: 'au',  entendu: '[o]',  couleur: '#3a86ff' },
        { id: 'ai',  entendu: '[è]',  couleur: '#f4a261' },
        { id: 'ain', entendu: '[in]', couleur: '#2a9d8f' },
        { id: 'an',  entendu: '[an]', couleur: '#9b5de5' },
      ],
      mots: [
        { mot: 'le chat',     image: 'chat.jpg',    case: 'a' },
        { mot: 'le phare',    image: 'phare.jpg',   case: 'a' },
        { mot: 'le seau',     image: 'seau.jpg',    case: 'au' },
        { mot: 'le museau',   image: 'museau.jpg',  case: 'au' },
        { mot: 'une aile',    image: 'aile.jpg',    case: 'ai' },
        { mot: 'une chaise',  image: 'chaise.jpg',  case: 'ai' },
        { mot: 'le pain',     image: 'pain.jpg',    case: 'ain' },
        { mot: 'demain',      image: 'demain.jpg',  case: 'ain' },
        { mot: 'le champ',    image: 'champ.jpg',   case: 'an' },
        { mot: 'une lampe',   image: 'lampe.jpg',   case: 'an' },
      ],
    },
  ],
});
