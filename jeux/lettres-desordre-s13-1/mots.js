/*
 * Jeu « Les lettres en désordre 1 » de la semaine 13 (révisions de la période 2 : mots de la dictée).
 * avant : petit mot affiché devant, déjà dans l'ordre et qu'on ne peut pas déplacer (facultatif).
 * dire  : phrase lue à voix haute à la place du mot, pour les mots difficiles à montrer en photo.
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse : ajouter  son: 'sons/peau.mp3'  au mot.
 */
lancerJeuLettres({
  titre: 'Les lettres en désordre 1',
  accueil: '../../semaine-13.html',
  consigne: "Écoute le mot, puis fais glisser les lettres pour les remettre dans l'ordre.",
  dossierImages: '../../images/cartes/',
  // Nombre minimum de lettres que l'enfant devra déplacer pour remettre le mot en ordre.
  mouvementsMin: 2,

  mots: [
    { mot: 'peau',    image: 'peau.jpg',    avant: 'la' },
    { mot: 'aile',    image: 'aile.jpg',    avant: 'une' },
    { mot: 'plaine',  image: 'plaine.jpg',  avant: 'la', dire: 'Le bison vit dans la plaine.' },
    { mot: 'sauvage', image: 'sauvage.jpg', dire: 'Le jaguar est un animal sauvage.' },
  ],
});
