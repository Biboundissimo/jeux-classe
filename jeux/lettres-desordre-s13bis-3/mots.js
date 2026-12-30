/*
 * Jeu « Les lettres en désordre 3 » de la semaine 13 bis (mots de la dictée : in et im, colonne 3 de la fiche).
 * avant : petit mot affiché devant, déjà dans l'ordre et qu'on ne peut pas déplacer (facultatif).
 * dire  : phrase lue à voix haute à la place du mot, pour les mots difficiles à montrer en photo.
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse : ajouter  son: 'sons/matin.mp3'  au mot.
 */
lancerJeuLettres({
  titre: 'Les lettres en désordre 3',
  accueil: '../../semaine-13bis.html',
  consigne: "Écoute le mot, puis fais glisser les lettres pour les remettre dans l'ordre.",
  dossierImages: '../../images/cartes/',
  // Nombre minimum de lettres que l'enfant devra déplacer pour remettre le mot en ordre.
  mouvementsMin: 2,

  mots: [
    { mot: 'matin',     image: 'matin.jpg',     avant: 'le',    dire: 'Le matin, le soleil se lève.' },
    { mot: 'lapin',  image: '../animaux/lapin.jpg', avant: 'un' },
    { mot: 'chemin', image: 'chemin.jpg',           avant: 'un' },
    { mot: 'dessin', image: 'dessin.jpg', avant: 'un' },
  ],
});
