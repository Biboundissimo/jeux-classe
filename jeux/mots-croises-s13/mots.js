/*
 * Jeu « Mots croisés » de la semaine 13 : les 8 mots de la dictée (révisions de la période 2).
 * La grille est construite automatiquement à partir des mots (et change à chaque partie).
 * Les définitions sont lues à voix haute quand l'enfant les touche.
 */
lancerMotsCroises({
  titre: 'Mots croisés',
  accueil: '../../semaine-13.html',
  consigne: 'Touche une définition ou une case, puis écris la lettre avec le stylet dans le cadre blanc.',

  mots: [
    { mot: 'peau',    definition: 'Elle recouvre notre corps. Le phoque a de la graisse sous sa …' },
    { mot: 'aile',    definition: "L'oiseau en a deux pour voler." },
    { mot: 'plaine',  definition: 'Un grand terrain plat, où le bison broute de l\'herbe.' },
    { mot: 'sauvage', definition: "Un animal qui vit en liberté dans la nature, pas à la maison." },
    { mot: 'soudain', definition: 'Tout à coup.' },
    { mot: 'loin',    definition: 'Le contraire de près.' },
    { mot: 'champ',   definition: 'Le fermier y fait pousser le blé.' },
    { mot: 'cherche', definition: 'Le chien … son os dans le jardin.' },
  ],
});
