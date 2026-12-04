/*
 * Jeu « Les lettres en désordre 1 » de la semaine 12 (mots de la dictée : an et am).
 * avant : petit mot affiché devant, déjà dans l'ordre et qu'on ne peut pas déplacer (facultatif).
 * Photos : Wikimedia Commons (auteurs et licences dans credits.html à la racine du site).
 *
 * Pour utiliser la voix de la maîtresse : ajouter  son: 'sons/tambour.mp3'  au mot.
 */
lancerJeuLettres({
  titre: 'Les lettres en désordre 1',
  accueil: '../../semaine-12.html',
  consigne: "Écoute le mot, puis fais glisser les lettres pour les remettre dans l'ordre.",
  dossierImages: '../../images/cartes/',
  // Nombre minimum de lettres que l'enfant devra déplacer pour remettre le mot en ordre.
  mouvementsMin: 2,

  mots: [
    { mot: 'tambour', image: 'tambour.jpg', avant: 'le' },
    { mot: 'lampe',   image: 'lampe.jpg',   avant: 'la' },
    { mot: 'orange',  image: 'orange.jpg',  avant: 'une' },
    { mot: 'plante',  image: 'plante.jpg',  avant: 'une' },
  ],
});
