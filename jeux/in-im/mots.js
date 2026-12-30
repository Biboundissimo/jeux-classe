/*
 * Jeu « in ou im ? » (semaine 13 bis, lecture « La lettre i : in et im »).
 * in et im se disent pareil ([in]) : on ne peut pas choisir à l'oreille.
 * Sous la photo, le mot est écrit avec un trou (« un t__bre ») : l'enfant regarde la lettre
 * qui vient après le trou. Règle de la fiche : devant m, b, p, in s'écrit im.
 * 23 mots : un par élève de la classe, pour que chacun passe au tableau.
 * Chaque mot ne contient qu'un seul in ou im (pas de « pingouin »).
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse à la place de la voix de synthèse :
 * enregistrer un fichier (ex. « sons/timbre.mp3 ») et ajouter  son: 'sons/timbre.mp3'  au mot.
 */
lancerJeuTri({
  titre: 'in ou im ?',
  accueil: '../../semaine-13bis.html',
  consigne: "Écoute le mot et regarde le trou. Faut-il écrire in ou im ? Fais glisser la photo dans la bonne case. Attention : devant m, b, p, on écrit im !",
  dossierImages: '../../images/cartes/',
  trous: true,

  cases: [
    // Même son entendu dans les deux cases : c'est l'écriture qui change.
    { id: 'in', lettre: 'in', prononce: '[in]', couleur: '#e76f51' },
    { id: 'im', lettre: 'im', prononce: '[in]', couleur: '#3a86ff' },
  ],

  mots: [
    // in
    { mot: 'un jardin',       trou: 'un jard__',       image: 'jardin.jpg',      case: 'in' },
    { mot: 'un lapin',        trou: 'un lap__',        image: '../animaux/lapin.jpg', case: 'in' },
    { mot: 'un sapin',        trou: 'un sap__',        image: 'sapin.jpg',       case: 'in' },
    { mot: 'un singe',        trou: 'un s__ge',        image: 'singe.jpg',       case: 'in' },
    { mot: 'un lutin',        trou: 'un lut__',        image: 'lutin.jpg',       case: 'in' },
    { mot: 'un chemin',       trou: 'un chem__',       image: 'chemin.jpg',      case: 'in' },
    { mot: 'un dessin',       trou: 'un dess__',       image: 'dessin.jpg',      case: 'in' },
    { mot: 'un insecte',      trou: 'un __secte',      image: 'insecte.jpg',     case: 'in' },
    { mot: 'un poussin',      trou: 'un pouss__',      image: 'poussin.jpg',     case: 'in' },
    { mot: 'un requin',       trou: 'un requ__',       image: 'requin.jpg',      case: 'in' },
    { mot: 'un moulin',       trou: 'un moul__',       image: 'moulin.jpg',      case: 'in' },
    { mot: 'du raisin',       trou: 'du rais__',       image: 'raisin.jpg',      case: 'in' },
    { mot: 'un dauphin',      trou: 'un dauph__',      image: '../animaux/dauphin.jpg', case: 'in' },
    // im : devant m, b, p
    { mot: 'un timbre',       trou: 'un t__bre',       image: 'timbre.jpg',      case: 'im' },
    { mot: 'des timbales',    trou: 'des t__bales',    image: 'timbales.jpg',    case: 'im' },
    { mot: 'un chimpanzé',    trou: 'un ch__panzé',    image: 'chimpanze.jpg',   case: 'im' },
    { mot: 'elle grimpe',     trou: 'elle gr__pe',     image: 'grimpe.jpg',      case: 'im' },
    { mot: 'un imperméable',  trou: 'un __perméable',  image: 'impermeable.jpg', case: 'im' },
    { mot: 'une impasse',     trou: 'une __passe',     image: 'impasse.jpg',     case: 'im' },
    { mot: 'une imprimante',  trou: 'une __primante',  image: 'imprimante.jpg',  case: 'im' },
    { mot: 'une impératrice', trou: 'une __pératrice', image: 'imperatrice.jpg', case: 'im' },
    { mot: "l'eau est limpide", trou: "l'eau est l__pide", image: 'limpide.jpg', case: 'im' },
    { mot: "c'est important", trou: "c'est __portant", image: 'important.jpg',   case: 'im' },
  ],
});
