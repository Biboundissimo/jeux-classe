/*
 * Jeu « an ou am ? » (semaine 12, lecture « La lettre a : an et am »).
 * an et am se disent pareil ([an]) : on ne peut pas choisir à l'oreille.
 * Sous la photo, le mot est écrit avec un trou (« la l__pe ») : l'enfant regarde la lettre
 * qui vient après le trou. Règle de la fiche : devant m, b, p, an s'écrit am.
 * 23 mots : un par élève de la classe, pour que chacun passe au tableau.
 * Chaque mot ne contient qu'un seul an ou am (pas de « ambulance » ; « pantalon » oui : « al » ne fait pas [an]).
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse à la place de la voix de synthèse :
 * enregistrer un fichier (ex. « sons/lampe.mp3 ») et ajouter  son: 'sons/lampe.mp3'  au mot.
 */
lancerJeuTri({
  titre: 'an ou am ?',
  accueil: '../../semaine-12.html',
  consigne: "Écoute le mot et regarde le trou. Faut-il écrire an ou am ? Fais glisser la photo dans la bonne case. Attention : devant m, b, p, on écrit am !",
  dossierImages: '../../images/cartes/',
  trous: true,

  cases: [
    // Même son entendu dans les deux cases : c'est l'écriture qui change.
    { id: 'an', lettre: 'an', prononce: '[an]', couleur: '#e76f51' },
    { id: 'am', lettre: 'am', prononce: '[an]', couleur: '#3a86ff' },
  ],

  mots: [
    // an
    { mot: 'une orange',    trou: 'une or__ge',    image: 'orange.jpg',     case: 'an' },
    { mot: 'un pantalon',   trou: 'un p__talon',   image: 'pantalon.jpg',   case: 'an' },
    { mot: 'une plante',    trou: 'une pl__te',    image: 'plante.jpg',     case: 'an' },
    { mot: 'un éléphant',   trou: 'un éléph__t',   image: 'elephant.jpg',   case: 'an' },
    { mot: 'un gant',       trou: 'un g__t',       image: 'gant.jpg',       case: 'an' },
    { mot: 'une branche',   trou: 'une br__che',   image: 'branche.jpg',    case: 'an' },
    { mot: 'un manteau',    trou: 'un m__teau',    image: 'manteau.jpg',    case: 'an' },
    { mot: 'le toucan',     trou: 'le touc__',     image: '../animaux/toucan.jpg', case: 'an' },
    { mot: 'un kangourou',  trou: 'un k__gourou',  image: 'kangourou.jpg',  case: 'an' },
    { mot: 'un volcan',     trou: 'un volc__',     image: 'volcan.jpg',     case: 'an' },
    { mot: 'un pélican',    trou: 'un pélic__',    image: 'pelican.jpg',    case: 'an' },
    { mot: 'un ruban',      trou: 'un rub__',      image: 'ruban.png',      case: 'an' },
    // am : devant m, b, p
    { mot: 'la lampe',      trou: 'la l__pe',      image: 'lampe.jpg',      case: 'am' },
    { mot: 'la chambre',    trou: 'la ch__bre',    image: 'chambre.jpg',    case: 'am' },
    { mot: 'le tambour',    trou: 'le t__bour',    image: 'tambour.jpg',    case: 'am' },
    { mot: 'un champignon', trou: 'un ch__pignon', image: 'champignon.jpg', case: 'am' },
    { mot: 'une framboise', trou: 'une fr__boise', image: 'framboise.jpg',  case: 'am' },
    { mot: 'une ampoule',   trou: 'une __poule',   image: 'ampoule.jpg',    case: 'am' },
    { mot: 'du jambon',     trou: 'du j__bon',     image: 'jambon.jpg',     case: 'am' },
    { mot: 'un champ',      trou: 'un ch__p',      image: 'champ.jpg',      case: 'am' },
    { mot: 'un trampoline', trou: 'un tr__poline', image: 'trampoline.png', case: 'am' },
    { mot: 'un pamplemousse', trou: 'un p__plemousse', image: 'pamplemousse.jpg', case: 'am' },
    { mot: 'un lampadaire', trou: 'un l__padaire', image: 'lampadaire.jpg', case: 'am' },
  ],
});
