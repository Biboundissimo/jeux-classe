# Les jeux de la classe

Petits jeux pédagogiques pour des élèves de CE1 (8 ans), utilisables dans un navigateur, à la souris ou sur écran tactile.
Aucun serveur ni installation : il suffit d'ouvrir `index.html` (ou de déposer le dossier sur n'importe quel hébergement de pages statiques).

## Organisation

```
index.html                  page d'accueil (liste des semaines)
semaine-revision.html       jeux de la semaine Révision
semaine-7.html              jeux de la semaine 7
semaine-8.html              jeux de la semaine 8
semaine-9.html              jeux de la semaine 9
semaine-10.html             jeux de la semaine 10
semaine-11.html             jeux de la semaine 11
semaine-12.html             jeux de la semaine 12
semaine-13.html             jeux de la semaine 13 (révisions de la période 2)
semaine-13bis.html          jeux de la semaine 13 bis
css/commun.css              styles communs
js/commun.js                voix, bruitages, glisser-déposer
js/jeu-tri.js               moteur réutilisable « ranger des images dans des cases »
js/jeu-mots-meles.js        moteur du jeu de mots mêlés
css/mots-meles.css          styles du jeu de mots mêlés
js/jeu-lettres.js           moteur du jeu « lettres en désordre »
css/jeu-lettres.css         styles du jeu « lettres en désordre »
js/jeu-mots-croises.js      moteur du jeu de mots croisés
js/reconnaissance-lettres.js  reconnaissance des lettres CAPITALES écrites au stylet (sans Internet)
css/mots-croises.css        styles du jeu de mots croisés
images/animaux/             photos des animaux (Wikimedia Commons, voir credits.html)
images/cartes/              photos des jeux « lettres en désordre » et « ch, ph, h »
jeux/sons-t-b-p-d/          jeu « J'entends t, b, p ou d ? »
  index.html
  mots.js                   la liste des 22 mots : c'est le seul fichier à modifier
jeux/mots-meles/            jeu « Mots mêlés »
  index.html
  mots.js                   la liste des mots cachés et la taille de la grille par niveau
jeux/lettres-desordre/      jeu « Les lettres en désordre 1 » (terrier, museau, plume, poisson)
  index.html
  mots.js                   les mots, leur photo et le petit mot devant (« elle », « il »)
jeux/lettres-desordre-2/    jeu « Les lettres en désordre 2 » (insecte, tige, il chasse, elle grimpe)
  index.html
  mots.js
jeux/mots-croises/          jeu « Mots croisés »
  index.html
  mots.js                   les mots et leurs définitions (la grille est construite automatiquement)
jeux/sons-ch-ph-h/          semaine 7 : jeu « ch, ph ou h : qu'est-ce que j'entends ? » (3 cases)
jeux/lettres-desordre-s7-1/ semaine 7 : une tache, une moustache, le chat, il cherche
jeux/lettres-desordre-s7-2/ semaine 7 : chez, il habite, une photo, le phoque
jeux/mots-meles-s7/         semaine 7 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s7/       semaine 7 : mots croisés avec les 8 mots de la dictée
jeux/sons-o-ou-on-om/       semaine 8 : jeu « o, ou, on et om : qu'est-ce que j'entends ? » (4 cases)
jeux/lettres-desordre-s8-1/ semaine 8 : un mouton, le monde, le bison, une carotte
jeux/lettres-desordre-s8-2/ semaine 8 : onze, il tombe, il trouve, trop
jeux/mots-meles-s8/         semaine 8 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s8/       semaine 8 : mots croisés avec les 8 mots de la dictée
jeux/sons-oi-oin/           semaine 9 : jeu « oi et oin : qu'est-ce que j'entends ? » (2 cases)
jeux/lettres-desordre-s9-1/ semaine 9 : le soir, la voiture, une histoire, une poire
jeux/lettres-desordre-s9-2/ semaine 9 : il boite, la soif, le foin, un coin
jeux/mots-meles-s9/         semaine 9 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s9/       semaine 9 : mots croisés avec les 8 mots de la dictée
jeux/lecture-a-o/          semaine 10 : jeu de LECTURE « La lettre a : quel son ? » ([a], [o] ou autre son), mot écrit, pas lu
jeux/lettres-desordre-s10-1/ semaine 10 : mots avec au (jaune, c'est chaud, elle saute, aussi)
jeux/lettres-desordre-s10-2/ semaine 10 : mots avec eau (l'eau, un bateau, il est beau, un oiseau)
jeux/mots-meles-s10/        semaine 10 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s10/      semaine 10 : mots croisés avec les 8 mots de la dictée
jeux/lecture-ai-ain-au/     semaine 11 : jeu de LECTURE « J'entends [è], [in] ou [o] ? »
jeux/lettres-desordre-s11-1/ semaine 11 : la chaise, une maîtresse, une maison, la semaine
jeux/lettres-desordre-s11-2/ semaine 11 : elle aime, un aigle, jamais, demain (phrases lues pour les mots abstraits)
jeux/mots-meles-s11/        semaine 11 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s11/      semaine 11 : mots croisés avec les 8 mots de la dictée
jeux/an-am/                 semaine 12 : jeu « an ou am ? », 23 mots (photo + mot à trou, option trous: true du moteur de tri)
jeux/lettres-desordre-s12-1/ semaine 12 : le tambour, la lampe, une orange, une plante
jeux/lettres-desordre-s12-2/ semaine 12 : une chanson, il chante, il est grand, il mange
jeux/mots-meles-s12/        semaine 12 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s12/      semaine 12 : mots croisés avec les 8 mots de la dictée
jeux/lecture-h-o-a/         semaine 13 (révisions période 2) : jeu « Les lettres h, o et a », 3 manches : h et o à l'écoute, a en lecture (options manches et lecture par manche du moteur de tri)
jeux/lettres-desordre-s13-1/ semaine 13 : la peau, une aile, la plaine, sauvage
jeux/lettres-desordre-s13-2/ semaine 13 : soudain, loin, un champ, elle cherche (phrases lues pour les mots abstraits)
jeux/mots-meles-s13/        semaine 13 : mots mêlés avec les 8 mots de la dictée
jeux/mots-croises-s13/      semaine 13 : mots croisés avec les 8 mots de la dictée
jeux/in-im/                 semaine 13 bis : jeu « in ou im ? », 23 mots (photo + mot à trou, comme an-am)
jeux/lettres-desordre-s13bis-1/ semaine 13 bis : un jardin, un lutin, le singe, le voisin (colonne 1 de la fiche)
jeux/lettres-desordre-s13bis-2/ semaine 13 bis : important, un timbre, inviter, enfin (colonne 2)
jeux/lettres-desordre-s13bis-3/ semaine 13 bis : le matin, un lapin, un chemin, un dessin (colonne 3)
jeux/mots-meles-s13bis/     semaine 13 bis : mots mêlés avec les 12 mots de la dictée
jeux/mots-croises-s13bis/   semaine 13 bis : mots croisés avec les 12 mots de la dictée
credits.html                auteurs et licences des photos
```

## Modifier les mots

Dans `jeux/sons-t-b-p-d/mots.js`, chaque mot est une ligne :

```js
{ mot: 'tortue', image: 'tortue.jpg', case: 't' },
```

Choisir des mots qui ne contiennent qu'**un seul** des sons à l'oral (ex. « bateau » contient à la fois [b] et [t]).

## Utiliser sa propre voix

Par défaut, les mots sont lus par la voix française du navigateur (meilleure sur Edge ou Chrome).
Pour utiliser un enregistrement : placer le fichier dans `jeux/sons-t-b-p-d/sons/` et ajouter `son: 'sons/tortue.mp3'` au mot.

## Ajouter un nouveau jeu de tri (ex. « J'entends f ou v »)

1. Copier le dossier `jeux/sons-t-b-p-d/` en `jeux/sons-f-v/`.
2. Modifier `mots.js` (titre, cases, mots) et ajouter les images dans `images/` (et leurs auteurs dans `credits.html`).
3. Ajouter une tuile dans la page de la semaine (`semaine-7.html`…).

## Écriture au stylet (mots croisés)

Les lettres doivent être écrites en CAPITALES. La reconnaissance compare le dessin à des modèles de lettres,
sans connexion Internet. Si une lettre est mal reconnue, l'enfant touche la bonne lettre parmi les propositions
« Pas la bonne lettre ? » : le dessin est alors mémorisé sur cet appareil pour mieux reconnaître cette écriture.
Un clavier à l'écran est aussi disponible (bouton « Clavier »).

## Ajouter une nouvelle semaine

1. Copier `semaine-7.html` en `semaine-8.html` et y mettre les tuiles des nouveaux jeux.
2. Ajouter une tuile « Semaine 8 » dans `index.html`.
3. Créer les jeux en copiant un dossier existant (ex. `jeux/mots-meles-s7/` → `jeux/mots-meles-s8/`) et changer `mots.js`,
   sans oublier `accueil: '../../semaine-8.html'` pour que le bouton ⌂ ramène à la bonne semaine.

## Mettre en ligne une modification

Les pages appellent leurs fichiers CSS et JavaScript avec un numéro de version (`commun.js?v=202610301619`).
Après une modification d'un fichier `.css` ou `.js` (y compris un `mots.js`), changer ce numéro dans toutes les pages,
pour que les navigateurs reprennent les nouveaux fichiers au lieu de leur ancienne copie :

```sh
V=$(date +%Y%m%d%H%M); find . -name "*.html" -not -path "./.git/*" -print0 | xargs -0 sed -i -E "s#\?v=[0-9]+\"#?v=$V\"#g"
```

Les pages elles-mêmes peuvent rester en mémoire jusqu'à 10 minutes chez GitHub Pages : Ctrl + F5 pour les voir tout de suite.
