// Réglages de rendu : valeurs par défaut, préréglages (heure, qualité), sauvegarde locale, paramètres d'URL, panneau lil-gui.
import GUI from 'lil-gui';

export const CLE = 'poc-balade-reglages-v6';
const copie = o => JSON.parse(JSON.stringify(o));

// Le look par défaut : fin de journée. Tour 2 : ombres chaudes et lumières neutres (avant c'était l'inverse : un voile sépia),
// ciel gris-bleu plus saturé, doré sur les tons moyens seulement, contraste monté pour retrouver les blancs et les noirs de la cible.
export const DEFAUT = {
  heure: 'fin de journée',
  teinte: { dore: 0.28, temperature: -0.05, ombres: '#8a6a48', forceOmbres: 0.16, lumieres: '#ffe6b0', forceLumieres: 0.05, orangesTernes: 0.36 },
  image: { contraste: 1.3, pivot: 0.40, saturation: 0.88, exposition: 1.7, gamma: 1.0, vignettage: 0.40, grain: 0.012 },
  bloom: { force: 0.5, seuil: 0.95 },
  flou: { actif: true, force: 8, zoneNette: 1.0 },
  brume: { densite: 0.04, lointain: 0.018, debut: 45, couleurBas: '#62728c', couleurHaut: '#9ba8bb', rayons: 0.18, lueur: 0.18 },
  soleil: { angle: -69, hauteur: 31, intensite: 5.4, couleur: '#fff2e0', ambiance: 3.0, ciel: '#aeb6c6', sol: '#6c645a', lanternes: 0.3, fenetres: 2.2, luminositeCiel: 1.0, saturationCiel: 0.7 },
  ombres: { actives: true, qualite: 4096, douceur: 1.6, perso: 0.85 },
  perso: { taille: 0.92, calage: 'adaptatif', eclairage: 1.0, lumiereMin: 0.2, luminosite: 0.88, teinteSoleil: 0.8, lisere: 0.3, penche: 22, fantome: 0.35, contour: false, vitesseMarche: 1.9, vitesseCourse: 4.6, methode: 'm2', animVitesse: 1.0, fouleeCourse: 1.6, tourner: false, vitesseTour: 45, surPlace: false },
  camera: { champ: 36, cadrage: 0.14, lissage: 0.10, evitement: true, trou: 1.0, tailleTrou: 1.0, fonduPres: true },
  qualite: { preset: 'haut', echelle: 1.0, anticrenelage: 4, occlusion: true, lampes: true, finesseFlou: 32 },
  affichage: { compteur: true, aide: true },
};

export const HEURES = {
  'fin de journée': {},
  'jour gris': { teinte: { dore: 0.10, temperature: -0.05, forceLumieres: 0.08 }, image: { exposition: 1.2, contraste: 0.6, saturation: 0.9 }, brume: { densite: 0.055, lointain: 0.026, rayons: 0.04, lueur: 0.05, couleurBas: '#6b7684', couleurHaut: '#a4abb4' },
    soleil: { hauteur: 58, intensite: 2.4, couleur: '#eef0f4', ambiance: 4.4, ciel: '#b4bcc8', lanternes: 0.15, fenetres: 1.3, luminositeCiel: 1.05 } },
  'nuit aux lanternes': { teinte: { dore: 0.16, temperature: 0.0, ombres: '#6f86d0', forceOmbres: 0.45, lumieres: '#ffc890', forceLumieres: 0.25 }, image: { exposition: 1.55, contraste: 0.62 }, bloom: { force: 0.6, seuil: 1.2 },
    brume: { densite: 0.045, rayons: 0.03, lueur: 0.04, couleurBas: '#161d34', couleurHaut: '#27325a' },
    soleil: { angle: -40, hauteur: 46, intensite: 1.5, couleur: '#8fa8e8', ambiance: 2.7, ciel: '#44558a', sol: '#22202a', lanternes: 3.6, fenetres: 3.6, luminositeCiel: 0.30 }, perso: { lumiereMin: 0.34 } },
};
export const QUALITES = {
  // « bas » garde le flou de profondeur (16 échantillons) et MSAA x2 : c'est le flou qui cache le scintillement des lointains (mesuré au tour 2)
  bas: { qualite: { echelle: 0.75, anticrenelage: 2, occlusion: false, lampes: false, finesseFlou: 16 }, flou: { actif: true }, ombres: { actives: true, qualite: 1024 } },
  moyen: { qualite: { echelle: 0.85, anticrenelage: 2, occlusion: true, lampes: true, finesseFlou: 16 }, flou: { actif: true }, ombres: { actives: true, qualite: 2048 } },
  haut: { qualite: { echelle: 1.0, anticrenelage: 4, occlusion: true, lampes: true, finesseFlou: 32 }, flou: { actif: true }, ombres: { actives: true, qualite: 4096 } },
};
const ALIAS_HEURE = { jour: 'fin de journée', fin: 'fin de journée', 'fin-de-journee': 'fin de journée', gris: 'jour gris', 'jour-gris': 'jour gris', nuit: 'nuit aux lanternes' };

function fusion(dst, src) { for (const k in src) { if (src[k] && typeof src[k] === 'object') fusion(dst[k] = dst[k] || {}, src[k]); else dst[k] = src[k]; } return dst; }
export function appliquerHeure(S, nom) { const d = copie(DEFAUT); for (const k of ['teinte', 'image', 'bloom', 'brume', 'soleil']) fusion(S[k], d[k]); S.perso.lumiereMin = d.perso.lumiereMin; fusion(S, copie(HEURES[nom] || {})); S.heure = nom; }
export function appliquerQualite(S, nom) { fusion(S, copie(QUALITES[nom])); S.qualite.preset = nom; }

// Ordre : défauts, puis sauvegarde locale (sauf ?defaut=1), puis l'URL (preset, heure, et n'importe quel réglage « section.cle=valeur »).
export function chargerReglages(Q) {
  const S = copie(DEFAUT);
  if (Q.get('defaut') !== '1' && Q.get('ui') !== '0') { try { const s = JSON.parse(localStorage.getItem(CLE) || 'null'); if (s) fusion(S, s); } catch { /* sauvegarde illisible : on garde les défauts */ } }
  if (Q.has('heure')) { const h = Q.get('heure'); appliquerHeure(S, ALIAS_HEURE[h] || h); }
  if (Q.has('preset')) appliquerQualite(S, Q.get('preset'));
  for (const [k, v] of Q) { const [a, c] = k.split('.'); if (c && S[a] && c in S[a]) { const t = typeof DEFAUT[a][c]; S[a][c] = t === 'number' ? +v : t === 'boolean' ? (v === '1' || v === 'true') : v.replace(/^x/, '#'); } }
  return S;
}

export function creerPanneau(S, onChange, actions = {}) {
  const gui = new GUI({ title: 'Réglages de rendu', width: 300 });
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { /* stockage indisponible */ } };
  const ch = cle => () => { onChange(cle); sauver(); };
  const rafraichir = () => gui.controllersRecursive().forEach(c => c.updateDisplay());
  const O = { heure: S.heure, 'Réinitialiser': () => { fusion(S, copie(DEFAUT)); O.heure = S.heure; rafraichir(); onChange('tout'); sauver(); },
    'Copier les réglages': async () => { const txt = JSON.stringify(S, null, 2); try { await navigator.clipboard.writeText(txt); etat('Réglages copiés dans le presse-papiers'); } catch { window.prompt('Copie manuelle :', txt); } } };
  const etat = t => { actions.message?.(t); };
  gui.add(O, 'Réinitialiser').name('Réinitialiser les réglages'); gui.add(O, 'Copier les réglages');
  gui.add({ d: () => actions.depart?.() }, 'd').name('Revenir au départ (R)');
  gui.add(O, 'heure', Object.keys(HEURES)).name('Heure (change tout le look)').onChange(v => { appliquerHeure(S, v); rafraichir(); onChange('tout'); sauver(); etat('Heure « ' + v + ' » : les réglages de Teinte, Image, Bloom, Brume et Soleil ont été remplacés'); });
  let f = gui.addFolder('Teinte');
  f.add(S.teinte, 'dore', 0, 1, 0.01).name('doré (filtre de film)').onChange(ch()); f.add(S.teinte, 'temperature', -1, 1, 0.01).name('température').onChange(ch());
  f.addColor(S.teinte, 'ombres').name('teinte des ombres').onChange(ch()); f.add(S.teinte, 'forceOmbres', 0, 1, 0.01).name('force (ombres)').onChange(ch());
  f.addColor(S.teinte, 'lumieres').name('teinte des lumières').onChange(ch()); f.add(S.teinte, 'forceLumieres', 0, 1, 0.01).name('force (lumières)').onChange(ch());
  f.add(S.teinte, 'orangesTernes', 0, 0.6, 0.01).name('oranges ternis').onChange(ch());
  f = gui.addFolder('Image');
  f.add(S.image, 'contraste', 0, 1.6, 0.01).onChange(ch()); f.add(S.image, 'pivot', 0.25, 0.6, 0.01).name('pivot du contraste (bas = plus de clairs)').onChange(ch()); f.add(S.image, 'saturation', 0, 1.6, 0.01).onChange(ch()); f.add(S.image, 'exposition', 0.4, 2.5, 0.01).onChange(ch()); f.add(S.image, 'gamma', 0.6, 1.5, 0.01).onChange(ch());
  f.add(S.image, 'vignettage', 0, 1, 0.01).onChange(ch()); f.add(S.image, 'grain', 0, 0.06, 0.001).onChange(ch());
  f = gui.addFolder('Bloom'); f.add(S.bloom, 'force', 0, 3, 0.01).name('force (halo des clairs)').onChange(ch()); f.add(S.bloom, 'seuil', 0.3, 3, 0.01).name('seuil (bas = tout brille)').onChange(ch());
  f = gui.addFolder('Flou de profondeur'); f.add(S.flou, 'actif').onChange(ch()); f.add(S.flou, 'force', 0, 16, 0.1).onChange(ch()); f.add(S.flou, 'zoneNette', 0.2, 3, 0.01).name('zone nette').onChange(ch());
  f = gui.addFolder('Brume');
  f.add(S.brume, 'densite', 0, 0.15, 0.001).name('densité (vallée)').onChange(ch()); f.add(S.brume, 'lointain', 0, 0.08, 0.001).name('densité (lointain)').onChange(ch()); f.add(S.brume, 'debut', 0, 120, 1).name('début (m)').onChange(ch());
  f.addColor(S.brume, 'couleurBas').name('couleur basse').onChange(ch()); f.addColor(S.brume, 'couleurHaut').name('couleur haute').onChange(ch());
  f.add(S.brume, 'rayons', 0, 1, 0.01).name('rayons de soleil').onChange(ch()); f.add(S.brume, 'lueur', 0, 1, 0.01).name('lueur (visible face au soleil)').onChange(ch());
  f = gui.addFolder('Soleil et ambiance');
  f.add(S.soleil, 'angle', -180, 180, 1).name('angle (°)').onChange(ch('soleil')); f.add(S.soleil, 'hauteur', 4, 85, 1).name('hauteur (°)').onChange(ch('soleil')); f.add(S.soleil, 'intensite', 0, 10, 0.05).name('intensité').onChange(ch('soleil')); f.addColor(S.soleil, 'couleur').onChange(ch('soleil'));
  f.add(S.soleil, 'ambiance', 0, 8, 0.05).name("lumière d'ambiance").onChange(ch('soleil')); f.addColor(S.soleil, 'ciel').name('ambiance : ciel').onChange(ch('soleil')); f.addColor(S.soleil, 'sol').name('ambiance : sol').onChange(ch('soleil'));
  f.add(S.soleil, 'luminositeCiel', 0, 2, 0.01).name('luminosité du ciel').onChange(ch()); f.add(S.soleil, 'saturationCiel', 0, 1.2, 0.01).name('saturation du ciel').onChange(ch()); f.add(S.soleil, 'lanternes', 0, 5, 0.05).name('lanternes (surtout la nuit)').onChange(ch('soleil')); f.add(S.soleil, 'fenetres', 0, 6, 0.05).name('fenêtres (surtout la nuit)').onChange(ch('soleil'));
  f = gui.addFolder('Ombres'); f.add(S.ombres, 'actives').onChange(ch('ombres')); f.add(S.ombres, 'qualite', { 'basse (1024)': 1024, 'moyenne (2048)': 2048, 'haute (4096)': 4096 }).name('qualité').onChange(ch('ombres')); f.add(S.ombres, 'douceur', 0, 5, 0.1).onChange(ch('ombres')); f.add(S.ombres, 'perso', 0, 1, 0.01).name('ombre du personnage').onChange(ch());
  f = gui.addFolder('Personnage');
  f.add(S.perso, 'methode', { 'm2 : mannequin 3D redessiné par l\'IA': 'm2', 'm1 : planches IA directes': 'm1' }).name('méthode (M)').onChange(ch());
  f.add({ b: () => { S.perso.methode = S.perso.methode === 'm2' ? 'm1' : 'm2'; rafraichir(); onChange(''); sauver(); } }, 'b').name('Basculer m1 ↔ m2');
  f.add(S.perso, 'tourner').name('tourner sur place (T)').onChange(ch()); f.add(S.perso, 'vitesseTour', -180, 180, 1).name('vitesse du tour (°/s)').onChange(ch()); f.add(S.perso, 'surPlace').name('marcher sur place').onChange(ch());
  f.add(S.perso, 'animVitesse', 0, 2, 0.01).name("vitesse d'animation (1 = pieds calés)").onChange(ch()); f.add(S.perso, 'fouleeCourse', 1, 2.5, 0.01).name('foulée en course (x)').onChange(ch());
  f.add(S.perso, 'taille', 0.6, 1.6, 0.01).name('taille (1 = 1,70 m)').onChange(ch()); f.add(S.perso, 'calage', { 'adaptatif (net à l\'arrêt, fluide en mouvement)': 'adaptatif', 'net lissé, taille libre': 'lisse', 'paliers entiers, lissé': 'paliers', 'pixel entier (finale)': 'entier', 'aucun (témoin)': 'libre' }).name('calage au pixel').onChange(ch());
  f.add(S.perso, 'eclairage', 0, 1, 0.01).name('éclairage par la scène').onChange(ch()); f.add(S.perso, 'luminosite', 0.2, 1.4, 0.01).name('luminosité').onChange(ch()); f.add(S.perso, 'teinteSoleil', 0, 1, 0.01).name('prend la couleur du soleil').onChange(ch()); f.add(S.perso, 'lumiereMin', 0, 0.6, 0.01).name('lumière minimale').onChange(ch()); f.add(S.perso, 'lisere', 0, 1, 0.01).name('liseré chaud côté soleil').onChange(ch());
  f.add(S.perso, 'penche', 0, 55, 1).name('penche vers la caméra (° max)').onChange(ch()); f.add(S.perso, 'fantome', 0, 1, 0.01).name('silhouette si caché').onChange(ch()); f.add(S.perso, 'contour').name('contour renforcé').onChange(ch());
  f.add(S.perso, 'vitesseMarche', 0.5, 6, 0.1).name('vitesse de marche').onChange(ch()); f.add(S.perso, 'vitesseCourse', 2, 12, 0.1).name('vitesse de course').onChange(ch());
  f = gui.addFolder('Caméra'); f.add(S.camera, 'champ', 20, 70, 1).name('champ (°)').onChange(ch('camera')); f.add(S.camera, 'cadrage', 0, 0.3, 0.01).name('personnage plus bas').onChange(ch('camera')); f.add(S.camera, 'lissage', 0, 0.5, 0.01).name('lissage du suivi (s)').onChange(ch()); f.add(S.camera, 'evitement').name('évite le sol et les terrasses').onChange(ch());
  f.add(S.camera, 'trou', 0, 1, 0.01).name('efface ce qui cache le personnage').onChange(ch()); f.add(S.camera, 'tailleTrou', 0.5, 2, 0.01).name('taille du trou').onChange(ch()); f.add(S.camera, 'fonduPres').name('efface ce qui touche la caméra').onChange(ch());
  f = gui.addFolder('Qualité');
  f.add(S.qualite, 'preset', ['bas', 'moyen', 'haut']).name('préréglage').onChange(v => { appliquerQualite(S, v); rafraichir(); onChange('tout'); sauver(); });
  f.add(S.qualite, 'echelle', 0.5, 2, 0.05).name('échelle de résolution').onChange(ch('taille')); f.add(S.qualite, 'anticrenelage', Object.fromEntries([['aucun', 0], ['MSAA x2', 2], ['MSAA x4', 4], ['MSAA x8', 8]].filter(e => e[1] <= (actions.msaaMax ?? 4)))).name('anticrénelage').onChange(ch('taille'));
  f.add(S.qualite, 'occlusion').name('occlusion des creux').onChange(ch()); f.add(S.qualite, 'lampes').name('lumières des lanternes').onChange(ch('soleil')); f.add(S.qualite, 'finesseFlou', { 'rapide (16)': 16, 'moyenne (20)': 20, 'fine (32)': 32, 'très fine (44)': 44 }).name('finesse du flou').onChange(ch());
  f = gui.addFolder('Affichage'); f.add(S.affichage, 'compteur').onChange(ch()); f.add(S.affichage, 'aide').name('aide des touches (H)').onChange(ch());
  // dossiers : repliés au départ, puis on se souvient de ceux qui sont ouverts
  let ouverts = []; try { ouverts = JSON.parse(localStorage.getItem(CLE + '-dossiers') || '[]'); } catch { /* rien */ }
  gui.folders.forEach(x => (ouverts.includes(x._title) ? x.open() : x.close()));
  gui.onOpenClose(() => { try { localStorage.setItem(CLE + '-dossiers', JSON.stringify(gui.folders.filter(x => !x._closed).map(x => x._title))); } catch { /* rien */ } });
  // pièges de focus : après un choix dans le panneau, le clavier revient au jeu ; dans une liste, les lettres ne changent pas la valeur
  const el = gui.domElement;
  el.addEventListener('change', e => e.target.blur?.());
  el.addEventListener('keydown', e => { const lettre = /^Key[A-Z]$/.test(e.code) && !e.metaKey && !e.ctrlKey, nombre = e.target.tagName === 'INPUT' && !!e.target.closest('.number, .lil-number');
    if (lettre && (e.target.tagName === 'SELECT' || nombre)) { e.preventDefault(); e.target.blur(); actions.touche?.(e.code); }   // une lettre dans une liste ou un champ de nombre : c'est pour le jeu
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); }, true);
  el.addEventListener('focusin', e => { if (e.target.tagName === 'INPUT' && e.target.type === 'text') setTimeout(() => e.target.select(), 0); });   // un clic dans un champ sélectionne tout : on tape la nouvelle valeur directement
  el.addEventListener('pointerup', e => { if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'SELECT') document.activeElement?.blur?.(); });
  return { gui, rafraichir, sauver };
}
