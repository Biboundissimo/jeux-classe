/*
 * Jeu « Mots croisés » de la semaine 12 : les 8 mots de la dictée (an et am).
 * La grille est construite automatiquement à partir des mots (et change à chaque partie).
 * Les définitions sont lues à voix haute quand l'enfant les touche.
 */
lancerMotsCroises({
  titre: 'Mots croisés',
  accueil: '../../semaine-12.html',
  consigne: 'Touche une définition ou une case, puis écris la lettre avec le stylet dans le cadre blanc.',

  mots: [
    { mot: 'tambour', definition: 'Instrument de musique : on tape dessus avec des baguettes.' },
    { mot: 'chanson', definition: 'Elle a des paroles et une musique. On la chante.' },
    { mot: 'chante',  definition: 'Le chanteur … une chanson.' },
    { mot: 'orange',  definition: "C'est un fruit, et c'est aussi une couleur." },
    { mot: 'plante',  definition: "Elle pousse dans la terre. Il faut l'arroser." },
    { mot: 'grand',   definition: 'Le contraire de petit.' },
    { mot: 'mange',   definition: 'À midi, il … à la cantine.' },
    { mot: 'lampe',   definition: "On l'allume pour avoir de la lumière." },
  ],
});
