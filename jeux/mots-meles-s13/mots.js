/*
 * Jeu « Mots mêlés » de la semaine 13 : les 8 mots de la dictée (révisions de la période 2).
 * Pour changer les mots, modifier simplement la liste ci-dessous (les accents sont retirés dans la grille).
 * Une nouvelle grille est créée au hasard à chaque partie.
 */
lancerMotsMeles({
  titre: 'Mots mêlés',
  accueil: '../../semaine-13.html',
  consigne: 'Retrouve les mots cachés dans la grille. Fais glisser ton doigt de la première à la dernière lettre du mot.',
  // Nombre de lettres par côté de la grille, selon le niveau.
  tailles: { facile: 12, moyen: 12, difficile: 15 },
  mots: [
    'peau', 'aile', 'plaine', 'sauvage', 'soudain', 'loin', 'champ', 'cherche',
  ],
});
