/*
 * Jeu « Les lettres en désordre 3 » de la semaine 13 bis (mots de la dictée : in et im).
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
    { mot: 'inviter',   image: 'inviter.jpg',                   dire: 'Elle va inviter ses amis à son anniversaire.' },
    { mot: 'enfin',     image: 'enfin.jpg',                     dire: 'Enfin, les vacances !' },
    { mot: 'important', image: 'important.jpg', avant: "c'est", dire: "Se laver les mains, c'est important." },
  ],
});
