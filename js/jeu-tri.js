/*
 * Moteur de jeu « trier des images dans des cases ».
 * Réutilisable : chaque jeu fournit sa propre configuration (voir jeux/sons-t-b-p-d/mots.js).
 *
 * configuration = {
 *   titre: "J'entends t, b, p ou d ?",
 *   consigne: "Écoute le mot et glisse l'image dans la bonne case.",
 *   dossierImages: "../../images/animaux/",
 *   cases: [ { id: 't', etiquette: "J'entends", lettre: 't', couleur: '#e76f51' }, ... ],
 *   (variante : { id: 'ph', lettre: 'ph', prononce: '[f]', couleur: ... } affiche la lettre
 *    dans une carte, puis une oreille et le son entendu ; prononce: null = oreille barrée, lettre muette)
 *   mots:  [ { mot: 'tortue', image: 'tortue.jpg', case: 't', son: 'facultatif.mp3' }, ... ]
 *   lecture: true   (facultatif) jeu de LECTURE : la carte montre seulement le mot écrit (pas de photo), sans le lire ;
 *                   l'enfant le lit et le range ; la photo apparaît dans la vignette rangée (touchée : le mot est lu).
 *   (variante de case : { id: 'a', entendu: '[a]', couleur: ... } affiche seulement une oreille et le son entendu)
 *   trous: true   (facultatif) sous la photo, le mot est écrit avec un trou : { mot: 'la lampe', trou: 'la l__pe', ... }
 *                 (les « __ » deviennent une case vide) ; l'enfant range la photo selon ce qui manque (ex. an ou am).
 *   (variante de case : { id: 'h', entendu: null, ... } affiche une oreille barrée : on n'entend rien)
 *   (variante de case : { id: 'ou', lettre: 'ou', couleur: ... } sans etiquette : seulement la lettre, dans un cadre)
 *   manches: [ { nom: 'La lettre h', consigne: '…', cases: [...], mots: [...], lecture: true } , ... ]
 *                 (facultatif, à la place de cases et mots) : la partie enchaîne plusieurs manches,
 *                 chacune avec ses propres cases (et, si on veut, son propre mode lecture ou écoute) ;
 *                 un écran annonce la manche suivante.
 * }
 */
function lancerJeuTri(config) {
  const $ = sel => document.querySelector(sel);
  const ICONE_SON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor"/>' +
    '<path d="M16.5 12A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z" fill="currentColor"/>' +
    '<path d="M14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor"/></svg>';
  // Oreille avec des traits de son ; barrée en rouge quand la lettre est muette.
  const iconeOreille = barree =>
    '<svg class="oreille" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 15l6 3M2 24h7M3 33l6-3"/>' +
    '<path d="M16 19a12 12 0 0 1 24 0c0 6-4 8-6 11s-2 11-9 11a6 6 0 0 1-6-5"/>' +
    '<path d="M22 19a6 6 0 0 1 12 0c0 3-3 4-4 6"/>' +
    (barree ? '<path d="M12 44L44 6" stroke="#e63946" stroke-width="4"/>' : '') +
    '</svg>';

  document.title = config.titre;
  // Page de la semaine où revenir avec le bouton ⌂ (sinon la page d'accueil).
  const accueil = config.accueil || '../../index.html';
  // Mot à trou sous la photo (ex. « la l__pe ») : l'enfant choisit ce qui manque.
  const trous = !!config.trous;
  // Sans manches, le jeu est une seule manche avec les cases et les mots de la configuration.
  const manches = config.manches || [{ cases: config.cases, mots: config.mots }];
  const tousLesMots = manches.flatMap(m => m.mots);
  // Jeu de lecture : le mot est écrit sur la carte, sans bouton pour l'écouter.
  // Chaque manche peut choisir son mode (lecture: true ou false), sinon celui du jeu.
  const lectureDe = manche => manche.lecture ?? !!config.lecture;
  const avecLecture = manches.some(lectureDe);
  const avecEcoute = manches.some(m => !lectureDe(m));
  const mixte = avecLecture && avecEcoute;
  let lecture = lectureDe(manches[0]);
  document.body.innerHTML = `
    <div class="jeu">
      <header class="bandeau">
        <a class="retour" href="${accueil}" aria-label="Retour à la liste des jeux">⌂</a>
        <h1>${config.titre}</h1>
        <div class="progression" aria-label="Progression"></div>
      </header>

      <main class="scene">
        <div class="emplacement-carte">
          <div class="carte${trous ? ' carte-trou' : ''}" aria-live="polite">${avecLecture ? '<div class="mot-carte"></div>' : ''}${avecEcoute ? '<img alt="">' + (trous ? '<div class="mot-trou"></div>' : '') : ''}</div>
          ${avecEcoute ? `<button class="bouton-son" aria-label="Réécouter le mot">${ICONE_SON}</button>` : ''}
        </div>
      </main>

      <section class="cases"></section>

      ${avecLecture ? '<div class="photo-gagnee cache" aria-hidden="true"><img alt=""><span></span></div>' : ''}

      <div class="ecran" id="ecran-debut">
        <div class="boite">
          <h2>${config.titre}</h2>
          <p>${config.consigne}</p>
          ${avecEcoute ? `<p class="petit">Appuie sur ${ICONE_SON.replace('<svg', '<svg class="inline"')} pour réécouter le mot.</p>` : ''}
          ${Ecole.syntheseDispo || !avecEcoute ? '' :'<p class="alerte">Ce navigateur ne sait pas lire les mots à voix haute. Essaie avec Chrome ou Edge.</p>'}
          <button class="gros-bouton" id="commencer">Commencer</button>
        </div>
      </div>

      <div class="ecran cache" id="ecran-manche">
        <div class="boite">
          <p class="petit">Bravo ! Maintenant :</p>
          <h2></h2>
          <p class="consigne-manche"></p>
          <button class="gros-bouton" id="continuer">Continuer</button>
        </div>
      </div>

      <div class="ecran cache" id="ecran-fin">
        <div class="boite">
          <div class="etoiles"></div>
          <h2>Bravo !</h2>
          <p class="resultat"></p>
          <div class="a-revoir"></div>
          <div class="boutons">
            <button class="gros-bouton" id="rejouer">Rejouer</button>
            <a class="gros-bouton secondaire" href="${accueil}">Accueil</a>
          </div>
        </div>
      </div>
    </div>`;

  const carte = $('.carte');
  const imageCarte = $('.carte img');
  const progression = $('.progression');

  // Montre la carte de lecture (mot écrit) ou d'écoute (photo + bouton son) selon la manche.
  function appliquerMode(n) {
    lecture = lectureDe(manches[n]);
    carte.classList.toggle('carte-lecture', lecture);
    if (!mixte) return;
    $('.mot-carte').style.display = lecture ? '' : 'none';
    imageCarte.style.display = lecture ? 'none' : '';
    $('.bouton-son').style.display = lecture ? 'none' : '';
  }

  // ----- Construction des cases (refaite à chaque manche) -----
  let cases = [];
  function construireCases(definitions) {
    $('.cases').innerHTML = '';
    // Une colonne par case (3 cases restent sur une ligne même sur écran étroit).
    const nbCases = definitions.length;
    $('.cases').style.setProperty('--nb-cases', nbCases);
    $('.cases').style.setProperty('--nb-cases-etroit', nbCases <= 3 ? nbCases : 2);
    cases = definitions.map(creerCase);
  }

  function creerCase(c) {
    const el = document.createElement('div');
    el.className = 'case';
    el.style.setProperty('--couleur', c.couleur);
    // entendu: null → oreille barrée (lettre muette : on n'entend rien)
    const titre = 'entendu' in c
      ? `<div class="titre-case titre-son">
           ${iconeOreille(!c.entendu)}
           ${c.entendu ? `<span class="son-entendu">${c.entendu}</span>` : ''}
         </div>`
      : 'prononce' in c
      ? `<div class="titre-case titre-son">
           <strong class="carte-lettre">${c.lettre}</strong>
           ${iconeOreille(!c.prononce)}
           ${c.prononce ? `<span class="son-entendu">${c.prononce}</span>` : ''}
         </div>`
      : c.etiquette
      ? `<div class="titre-case"><span>${c.etiquette}</span><strong>${c.lettre}</strong></div>`
      // seulement la lettre, dans son cadre (ex. « ou »), sans oreille ni son entendu
      : `<div class="titre-case"><strong class="carte-lettre">${c.lettre}</strong></div>`;
    el.innerHTML = `${titre}<div class="contenu"></div>`;
    $('.cases').appendChild(el);
    return { ...c, el, contenu: el.querySelector('.contenu') };
  }

  function caseSous(x, y) {
    return cases.find(c => {
      const r = c.el.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
  }

  // ----- État de la partie -----
  let liste = [];
  let rang = 0;
  let erreursMot = 0;
  let resultats = []; // nombre d'erreurs pour chaque mot

  const motActuel = () => liste[rang];
  // En lecture, le mot n'est jamais lu pendant que l'enfant le cherche.
  const direMot = () => { if (!lecture) Ecole.dire(motActuel().mot, motActuel().son); };

  function dessinerProgression() {
    progression.innerHTML = liste.map((_, i) => {
      let classe = 'point';
      if (i < resultats.length) classe += resultats[i] === 0 ? ' reussi' : ' aide';
      if (i === rang && i >= resultats.length) classe += ' actuel';
      return `<span class="${classe}"></span>`;
    }).join('');
  }

  // Numéro de la manche de chaque mot de la liste.
  let mancheDuMot = [];

  function nouvellePartie() {
    // Les mots de chaque manche sont mélangés, mais les manches restent dans l'ordre.
    const melanges = manches.map(m => Ecole.melanger(m.mots));
    liste = melanges.flat();
    mancheDuMot = melanges.flatMap((mots, n) => mots.map(() => n));
    rang = 0;
    resultats = [];
    $('#ecran-fin').classList.add('cache');
    commencerManche(0);
  }

  function commencerManche(n) {
    appliquerMode(n);
    construireCases(manches[n].cases);
    // Avec plusieurs manches, le bandeau rappelle la manche en cours (ex. « La lettre o »).
    if (manches[n].nom) $('.bandeau h1').textContent = manches[n].nom;
    montrerMot();
  }

  function annoncerManche(n) {
    const ecran = $('#ecran-manche');
    ecran.querySelector('h2').textContent = manches[n].nom;
    ecran.querySelector('.consigne-manche').textContent = manches[n].consigne || '';
    ecran.classList.remove('cache');
    Ecole.dire('Bravo ! Maintenant : ' + manches[n].nom);
  }

  $('#continuer').addEventListener('click', () => {
    $('#ecran-manche').classList.add('cache');
    commencerManche(mancheDuMot[rang]);
  });

  function montrerMot() {
    erreursMot = 0;
    cases.forEach(c => c.el.classList.remove('indice'));
    const m = motActuel();
    // En lecture, seul le mot est montré : la photo n'apparaît qu'une fois le mot bien rangé.
    if (lecture) $('.mot-carte').textContent = m.mot;
    else {
      imageCarte.src = config.dossierImages + m.image;
      imageCarte.alt = m.mot;
      if (trous) $('.mot-trou').innerHTML = m.trou.replace('__', '<span class="trou"></span>');
    }
    carte.classList.remove('bloque', 'partie');
    carte.style.transition = 'none';
    carte.style.transform = '';
    // relance l'animation d'apparition
    carte.classList.remove('apparait');
    void carte.offsetWidth;
    carte.classList.add('apparait');
    dessinerProgression();
    setTimeout(direMot, 350);
  }

  // ----- Glisser-déposer -----
  Ecole.rendreDeplacable(carte, {
    surToucher: direMot,
    surDeplacer(x, y) {
      const survol = caseSous(x, y);
      cases.forEach(c => c.el.classList.toggle('survol', c === survol));
    },
    surLacher(x, y) {
      cases.forEach(c => c.el.classList.remove('survol'));
      const cible = caseSous(x, y);
      if (!cible) return Ecole.remettreEnPlace(carte);
      if (cible.id === motActuel().case) bonneReponse(cible);
      else mauvaiseReponse(cible);
    },
  });

  // L'animation d'apparition bloquerait le déplacement : on la retire dès qu'elle est finie.
  carte.addEventListener('animationend', () => carte.classList.remove('apparait'));
  if (avecEcoute) $('.bouton-son').addEventListener('click', direMot);

  function bonneReponse(cible) {
    Ecole.bruitage('bravo');
    carte.classList.add('bloque', 'partie');
    resultats.push(erreursMot);

    const m = motActuel();
    const vignette = document.createElement('button');
    vignette.className = 'vignette' + (erreursMot ? ' aide' : '');
    vignette.innerHTML = `<img src="${config.dossierImages + m.image}" alt=""><span>${m.mot}</span>`;
    vignette.addEventListener('click', () => Ecole.dire(m.mot, m.son));
    cible.contenu.appendChild(vignette);
    cible.el.classList.remove('indice');

    // En lecture, la photo du mot bien rangé s'affiche en grand un moment, en récompense.
    const grande = lecture && $('.photo-gagnee');
    if (grande) {
      grande.querySelector('img').src = config.dossierImages + m.image;
      grande.querySelector('span').textContent = m.mot;
      grande.classList.remove('cache');
    }

    setTimeout(() => {
      if (grande) grande.classList.add('cache');
      rang++;
      if (rang >= liste.length) finDePartie();
      else if (mancheDuMot[rang] !== mancheDuMot[rang - 1]) annoncerManche(mancheDuMot[rang]);
      else montrerMot();
    }, grande ? 1600 : 900);
  }

  function mauvaiseReponse(cible) {
    Ecole.bruitage('oups');
    erreursMot++;
    Ecole.remettreEnPlace(carte);
    cible.el.classList.remove('secoue');
    void cible.el.offsetWidth;
    cible.el.classList.add('secoue');
    setTimeout(direMot, 600);
    // Après 2 erreurs, la bonne case clignote pour aider l'enfant.
    if (erreursMot >= 2) {
      cases.find(c => c.id === motActuel().case).el.classList.add('indice');
    }
  }

  function finDePartie() {
    dessinerProgression();
    Ecole.bruitage('fin');
    const duPremierCoup = resultats.filter(e => e === 0).length;
    const total = liste.length;
    const nbEtoiles = duPremierCoup === total ? 3 : duPremierCoup >= total * 0.75 ? 2 : 1;
    $('.etoiles').innerHTML = [1, 2, 3]
      .map(i => `<span class="${i <= nbEtoiles ? 'pleine' : ''}">★</span>`).join('');
    $('.resultat').textContent =
      `Tu as trouvé ${duPremierCoup} mot${duPremierCoup > 1 ? 's' : ''} sur ${total} du premier coup.`;

    const aRevoir = liste.filter((_, i) => resultats[i] > 0);
    $('.a-revoir').innerHTML = aRevoir.length
      ? `<p>${mixte ? 'Mots à revoir (touche-les pour les entendre)' : lecture ? 'Mots à relire (touche-les pour les entendre)' : 'Mots à réécouter'} :</p><div class="liste-revoir"></div>`
      : '';
    aRevoir.forEach(m => {
      const b = document.createElement('button');
      b.className = 'vignette';
      b.innerHTML = `<img src="${config.dossierImages + m.image}" alt=""><span>${m.mot}</span>`;
      b.addEventListener('click', () => Ecole.dire(m.mot, m.son));
      $('.liste-revoir').appendChild(b);
    });

    setTimeout(() => {
      $('#ecran-fin').classList.remove('cache');
      Ecole.dire('Bravo !');
    }, 700);
  }

  $('#commencer').addEventListener('click', () => {
    $('#ecran-debut').classList.add('cache');
    nouvellePartie();
  });
  $('#rejouer').addEventListener('click', nouvellePartie);

  // Les cases de la première manche sont visibles derrière l'écran de départ.
  appliquerMode(0);
  construireCases(manches[0].cases);
  if (manches[0].nom) $('.bandeau h1').textContent = manches[0].nom;

  // Précharge les images pour un affichage instantané.
  tousLesMots.forEach(m => { new Image().src = config.dossierImages + m.image; });
}
