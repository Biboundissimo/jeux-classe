/*
 * Jeu « Les lettres en désordre 2 » de la semaine 12 (mots de la dictée : an).
 * avant : petit mot affiché devant, déjà dans l'ordre et qu'on ne peut pas déplacer (facultatif).
 * dire  : phrase lue à voix haute à la place du mot, pour les mots difficiles à montrer en photo.
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse : ajouter  son: 'sons/chanson.mp3'  au mot.
 */
lancerJeuLettres({
  titre: 'Les lettres en désordre 2',
  accueil: '../../semaine-12.html',
  consigne: "Écoute le mot, puis fais glisser les lettres pour les remettre dans l'ordre.",
  dossierImages: '../../images/cartes/',
  // Nombre minimum de lettres que l'enfant devra déplacer pour remettre le mot en ordre.
  mouvementsMin: 2,

  mots: [
    { mot: 'chanson', image: 'chanson.jpg',  avant: 'une', dire: 'Les enfants chantent une chanson.' },
    { mot: 'chante',  image: 'chante.jpg',   avant: 'il' },
    { mot: 'grand',   image: 'elephant.jpg', avant: 'il est', dire: "L'éléphant est grand." },
    { mot: 'mange',   image: 'mange.jpg',    avant: 'il' },
  ],
});
