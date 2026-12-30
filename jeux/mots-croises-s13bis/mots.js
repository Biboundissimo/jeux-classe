/*
 * Jeu « Mots croisés » de la semaine 13 bis : les 12 mots de la dictée (in et im).
 * La grille est construite automatiquement à partir des mots (et change à chaque partie).
 * Les définitions sont lues à voix haute quand l'enfant les touche.
 */
lancerMotsCroises({
  titre: 'Mots croisés',
  accueil: '../../semaine-13bis.html',
  consigne: 'Touche une définition ou une case, puis écris la lettre avec le stylet dans le cadre blanc.',

  mots: [
    { mot: 'jardin',    definition: 'On y fait pousser des fleurs et des légumes.' },
    { mot: 'lutin',     definition: 'Petit personnage des contes. Il aide le Père Noël.' },
    { mot: 'singe',     definition: 'Animal qui grimpe aux arbres et adore les bananes.' },
    { mot: 'voisin',    definition: "Il habite la maison d'à côté." },
    { mot: 'important', definition: "Se laver les mains, c'est très…" },
    { mot: 'timbre',    definition: "On le colle sur l'enveloppe avant de poster la lettre." },
    { mot: 'inviter',   definition: "Demander à ses amis de venir à son anniversaire, c'est les…" },
    { mot: 'enfin',     definition: "Un mot pour dire « ce n'est pas trop tôt ! » : … les vacances !" },
    { mot: 'matin',     definition: 'Le début de la journée, quand le soleil se lève.' },
    { mot: 'lapin',     definition: 'Il a de grandes oreilles et vit dans un terrier.' },
    { mot: 'chemin',    definition: 'On le suit pour se promener dans la forêt.' },
    { mot: 'dessin',    definition: 'On le fait avec des crayons de couleur sur une feuille.' },
  ],
});
