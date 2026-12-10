// Piste F : place de la ville basse, personnages en pixel art (issus d'images et de vidéos IA nettoyées par le code),
// animés et éclairés par la scène. Décor volontairement simple : sol et marches par le code, fond et objets peints par IA.
import * as THREE from 'three';
import { pierres, disqueDoux, brume, feuille } from './textures.js';
import { Perso, materiauSprite, lumieres, PX, NB_LAMPES } from './sprites.js';
import { makeComposer } from './post.js';

const Q = new URLSearchParams(location.search);
const num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
const BANC = Q.get('vue') === 'banc';
const L = num('l', innerWidth), H = num('h', innerHeight);
for (const id of ['hud', 'banc']) { const e = document.getElementById(id); e.style.inset = 'auto'; e.style.left = e.style.top = '0'; e.style.width = L + 'px'; e.style.height = H + 'px'; }

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(L, H); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
document.getElementById('vue').appendChild(renderer.domElement);

const BRUME = new THREE.Color(num('brume', 0x8d98a8));
const scene = new THREE.Scene(); scene.background = BRUME.clone().multiplyScalar(BANC ? 0.16 : 1);
const brumeDebut = num('brumeDebut', 25), brumeFin = num('brumeFin', 62);
if (!BANC) scene.fog = new THREE.Fog(BRUME, brumeDebut, brumeFin);

// ---- caméra : focale étroite, plongée douce --------------------------------------------------------------------
const tangage = THREE.MathUtils.degToRad(num('tangage', 26)), dist = num('dist', 25.5);
const camera = new THREE.PerspectiveCamera(num('fov', 20), L / H, 1, 200);
const cible = new THREE.Vector3(num('cx', -0.2), num('cy', 1.97), num('cz', -1.2));
camera.position.set(cible.x, cible.y + Math.sin(tangage) * dist, cible.z + Math.cos(tangage) * dist); camera.lookAt(cible);
const ETIRE = 1 / Math.cos(tangage); // les sprites restent verticaux mais gardent des pixels carrés à l'écran

// ---- lumière : ciel couvert (froid), soleil voilé, réverbères -------------------------------------------------
const A = { ciel: new THREE.Color(0.80, 0.87, 1.0).multiplyScalar(num('ciel', 1.0)), sol: new THREE.Color(0.50, 0.45, 0.42).multiplyScalar(num('sol', 0.8)), soleil: new THREE.Color(1.0, 0.93, 0.84).multiplyScalar(num('soleil', 0.46)) };
const soleilDir = new THREE.Vector3(-0.45, 0.72, 0.52).normalize();
const hemi = new THREE.HemisphereLight(A.ciel, A.sol, Math.PI); scene.add(hemi);
const soleil = new THREE.DirectionalLight(A.soleil, Math.PI); soleil.position.copy(soleilDir).multiplyScalar(30); scene.add(soleil);
lumieres.ciel.value.copy(A.ciel); lumieres.sol.value.copy(A.sol); lumieres.soleil.value.copy(A.soleil); lumieres.soleilDir.value.copy(soleilDir);
lumieres.brumeC.value.copy(BRUME); lumieres.brumeDebut.value = brumeDebut; lumieres.brumeFin.value = brumeFin;
let nLampes = 0;
function lampe(x, y, z, couleur, force, portee) {
  const c = new THREE.Color(couleur);
  const p = new THREE.PointLight(c, force * 9, portee, 1.6); p.position.set(x, y, z); scene.add(p);
  if (nLampes < NB_LAMPES) { lumieres.lPos.value[nLampes].set(x, y, z); lumieres.lCol.value[nLampes].copy(c).multiplyScalar(force); lumieres.lPortee.value[nLampes] = portee; nLampes++; }
  return p;
}

// ---- chargement -----------------------------------------------------------------------------------------------
const chargeur = new THREE.TextureLoader();
const tex = (url, o = {}) => new Promise((ok, ko) => chargeur.load(url, t => {
  if (o.couleur !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.pixel) { t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; } else { t.anisotropy = 8; }
  ok(t);
}, undefined, ko));
const NOMS = ['gardien', 'oublie', 'archere', 'mage', 'soigneuse', 'chevalier'];
const OBJETS = ['reverbere', 'arbre', 'tonneau', 'tonneaux', 'caisses', 'muret', 'vigne', 'charrette'];
const data = await (await fetch('./assets/sprites.json')).json();
const T = {};
await Promise.all([
  ...NOMS.flatMap(n => [tex(`./assets/${n}.png`, { pixel: true }).then(t => (T[n] = t)), tex(`./assets/${n}_n.png`, { pixel: true, couleur: false }).then(t => (T[n + '_n'] = t))]),
  ...OBJETS.map(n => tex(`./assets/objet-${n}.png`).then(t => (T['o_' + n] = t))),
  tex('./assets/fond.jpg').then(t => (T.fond = t)),
]);
const perso = (nom, etire = ETIRE) => new Perso(data.persos[nom], T[nom], T[nom + '_n'], etire);

const HT = 0.8; // hauteur de la terrasse
const hauteur = (i, k) => (k <= -2 ? HT : 0);
const ombreTex = disqueDoux(128, '4,4,12', 0.85, 1.0);
function ombre(x, y, z, l, p, o = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(l, p), new THREE.MeshBasicMaterial({ map: ombreTex, transparent: true, depthWrite: false, opacity: o }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y + 0.015, z); m.renderOrder = 2; scene.add(m); return m;
}
let unites = [], animer = () => {};
const fige = Q.has('temps') ? +Q.get('temps') : null; // ?temps=2.9 fige l'animation (pour les captures)

if (!BANC) {
  // ---- sol, terrasse, marches (par le code) --------------------------------------------------------------------
  const pave = pierres({ rangs: 13, largeur: [0.8, 1.5], joint: 6, rayon: 10, graine: 11, feuilles: 46, teintes: [[104, 100, 96], [116, 110, 102], [92, 90, 90], [124, 116, 104], [86, 84, 88], [110, 98, 88]] });
  const mur = pierres({ rangs: 8, largeur: [1.3, 2.6], joint: 7, rayon: 5, graine: 5, mousse: 0.5, relief: 3, teintes: [[120, 116, 110], [104, 102, 100], [132, 124, 112], [96, 94, 96]] });
  const matSol = new THREE.MeshStandardMaterial({ map: pave.map, normalMap: pave.normalMap, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.93, metalness: 0, color: num('teinteSol', 0xc6b9a6) });
  const plan = (l, p, mat, rep) => { const g = new THREE.PlaneGeometry(l, p); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * l / rep, uv.getY(i) * p / rep); return new THREE.Mesh(g, mat); };
  const bas = plan(60, 22, matSol, 3.2); bas.rotation.x = -Math.PI / 2; bas.position.set(0, 0, 10); scene.add(bas);
  const haut = plan(60, 3.6, matSol, 3.2); haut.rotation.x = -Math.PI / 2; haut.position.set(0.7, HT, -2.8); scene.add(haut);
  const matMur = new THREE.MeshStandardMaterial({ map: mur.map, normalMap: mur.normalMap, roughness: 0.95, color: 0xa9a49e });
  const face = plan(60, HT, matMur, 2.4); face.position.set(0, HT / 2, -1); scene.add(face);
  const dalle = pierres({ rangs: 5, largeur: [1.6, 3.2], joint: 5, rayon: 4, graine: 21, mousse: 0.15, relief: 1.6, teintes: [[176, 170, 160], [164, 160, 154], [186, 178, 164]] });
  const matDalle = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, map: dalle.map, normalMap: dalle.normalMap });
  const boite = (l, h, p, x, y, z, mat = matDalle) => {  // boîte dont la texture garde la même échelle sur toutes les faces
    const g = new THREE.BoxGeometry(l, h, p), uv = g.attributes.uv, dims = [[p, h], [p, h], [l, p], [l, p], [l, h], [l, h]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / 2.4 + x * 0.37 + f * 0.13, uv.getY(i) * dims[f][1] / 2.4 + y * 0.41); }
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); scene.add(m); return m; };
  boite(60, 0.07, 0.2, 0, HT + 0.005, -1.02);                                   // nez de terrasse
  const matMarche = new THREE.MeshStandardMaterial({ color: 0xd6d0c8, roughness: 0.92, map: mur.map, normalMap: mur.normalMap });
  for (let j = 0; j < 3; j++) { const h = HT * (3 - j) / 4, z = -0.86 - 0 + j * 0.3; boite(2.0, h, 0.3, 0, h / 2, z, matMarche); boite(2.06, 0.03, 0.33, 0, h + 0.005, z, matDalle); } // trois marches
  for (const s of [-1, 1]) { boite(0.22, HT + 0.16, 1.05, s * 1.12, (HT + 0.16) / 2, -0.52, matDalle); boite(0.3, 0.07, 1.12, s * 1.12, HT + 0.18, -0.52, matMarche); } // limons
  ombre(0, 0, -0.2, 3.2, 1.0, 0.5);
  // ombre douce au pied du mur (occlusion)
  { const g = document.createElement('canvas'); g.width = 4; g.height = 64; const c = g.getContext('2d'); const gr = c.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(8,8,16,.55)'); gr.addColorStop(1, 'rgba(8,8,16,0)'); c.fillStyle = gr; c.fillRect(0, 0, 4, 64);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(g), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.012, -0.55); m.renderOrder = 1; scene.add(m);
    const m2 = m.clone(); m2.position.set(0, HT + 0.012, -4.12); scene.add(m2); }

  // ---- fond peint (image IA) : maisons, mur de soutènement, escalier, brume, flèches -----------------------------
  const LF = num('fondL', 11.5), HF = LF * 1143 / 2048, ZF = -4.55;
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(LF, HF), new THREE.MeshBasicMaterial({ map: T.fond, fog: false, color: new THREE.Color(num('fondTeinte', 0.9), num('fondTeinte', 0.9), num('fondTeinte', 0.9) * 1.03) }));
  fond.scale.y = ETIRE; fond.position.set(0, HT - 0.108 * HF * ETIRE + HF * ETIRE / 2, ZF); scene.add(fond);
  // prolongements flous du fond sur les côtés (hors du cadre utile)
  for (const s of [-1, 1]) { const m = fond.clone(); m.scale.x = -1; m.position.x = s * LF; scene.add(m); }
  const texBrume = brume(4);
  for (const [x, y, z, l, h, o] of [[-3, HT + 1.0, ZF + 0.05, 16, 2.2, 0.5], [5, HT + 0.6, ZF + 0.08, 14, 1.6, 0.4], [0, 0.5, -1.02 + 0.03, 22, 1.3, 0.22]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshBasicMaterial({ map: texBrume, transparent: true, depthWrite: false, color: BRUME.clone().multiplyScalar(1.12), opacity: o, fog: false })); m.position.set(x, y, z); m.renderOrder = 4; m.userData.derive = 0.05 + Math.random() * 0.05; scene.add(m);
  }

  // ---- objets peints (image IA détourée), posés debout et éclairés par les réverbères -----------------------------
  const halo = disqueDoux(128, '255,255,255', 1);
  function objet(nom, x, z, haut, o = {}) {
    const t = T['o_' + nom], y = o.y ?? (z < -1 ? HT : 0), l = haut * t.image.width / t.image.height;
    const mat = materiauSprite(t, { transparent: true, coupe: 0.02, teinte: o.teinte ?? 0xd8d4d0 }); if (o.miroir) mat.uniforms.miroir.value = -1;
    const g = new THREE.PlaneGeometry(l, haut); g.translate(0, haut / 2, 0);
    const m = new THREE.Mesh(g, mat); m.scale.y = ETIRE; m.position.set(x, y - (o.enfonce ?? 0.04), z); m.renderOrder = 3; scene.add(m);
    if (o.ombre !== false) ombre(x + (o.ox ?? 0), y, z + 0.05, l * (o.ol ?? 1.0), l * 0.38, 0.8);
    return m;
  }
  const lampes = [];
  function reverbere(x, z, couleur) {
    const y = z < -1 ? HT : 0; objet('reverbere', x, z, 3.0, { ol: 0.35, teinte: 0xffffff });
    const c = new THREE.Color(couleur);
    const p = lampe(x, y + 2.35, z + 0.35, couleur, 0.95, 6.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: c.clone().multiplyScalar(0.5), fog: false }));
    g.position.set(x, y + 2.45 * ETIRE, z + 0.02); g.renderOrder = 6; scene.add(g);
    const noyau = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.3), new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(2.4), fog: false, transparent: true, map: halo, depthWrite: false })); noyau.position.set(x, y + 2.47 * ETIRE, z + 0.03); noyau.renderOrder = 7; scene.add(noyau);
    const flaque = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.2), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: c.clone().multiplyScalar(0.10), fog: false })); flaque.rotation.x = -Math.PI / 2; flaque.position.set(x, y + 0.02, z + 0.5); flaque.renderOrder = 2; scene.add(flaque);
    lampes.push({ p, g, base: p.intensity });
  }
  reverbere(-5.75, -1.75, 0xffd9e6); reverbere(5.6, -3.2, 0xc8ffe9); reverbere(5.75, 2.2, 0xffe2c4);
  objet('arbre', -8.0, -3.2, 4.6, { ol: 0.5 }); objet('arbre', 8.3, 0.3, 4.2, { miroir: true, ol: 0.5 });
  objet('vigne', -7.0, -1.9, 1.9); objet('vigne', 7.3, -3.6, 1.8, { miroir: true }); objet('vigne', -8.9, 1.2, 2.0, { miroir: true });
  objet('tonneaux', 4.75, -1.6, 1.25); objet('tonneau', -6.5, 0.25, 1.0); objet('tonneau', 7.0, -1.55, 1.0);
  objet('caisses', 6.6, 1.1, 1.5); objet('caisses', -6.9, 2.9, 1.45, { miroir: true });
  objet('charrette', -7.6, 5.0, 2.0, { ol: 0.9 }); objet('muret', 8.0, 4.6, 1.9, { ol: 0.9 });
  // premier plan flou (hors mise au point) : vigne et piquets, comme dans l'image cible
  objet('vigne', -5.4, 5.5, 2.5, { teinte: 0x8f8885, ombre: false }); objet('vigne', 6.7, 5.4, 2.6, { miroir: true, teinte: 0x8f8885, ombre: false }); objet('vigne', 4.2, 6.2, 2.4, { teinte: 0x857e7b, ombre: false });

  // feuilles mortes (petits quadrilatères posés au sol)
  { const n = 520, g = new THREE.PlaneGeometry(0.085, 0.055); g.rotateX(-Math.PI / 2);
    const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, map: feuille(), alphaTest: 0.5 }), n); const o = new THREE.Object3D(); const cs = [0x9a4a1e, 0xb8692a, 0x6e3418, 0x8a5a2c, 0xc98a3a]; let s = 9; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) { let x = (R() - 0.5) * 20, z = -4.8 + R() * 10.5; if (R() < 0.45) z = -0.95 + R() * 0.6 + (R() < 0.5 ? 0 : -3.9); if (R() < 0.3) x = (R() < 0.5 ? -1 : 1) * (5.2 + R() * 4);
      if (Math.abs(x) < 1.3 && z > -1 && z < -0.3) z = 0.2; o.position.set(x, (z < -1 ? HT : 0) + 0.012 + R() * 0.004, z); o.rotation.set(0, R() * 6.3, 0); o.scale.setScalar(0.6 + R() * 0.8); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, new THREE.Color(cs[R() * cs.length | 0]).multiplyScalar(0.55 + R() * 0.3)); }
    scene.add(im); }

  // ---- unités ---------------------------------------------------------------------------------------------------
  const U = [
    { nom: 'gardien', i: -1, k: 1, camp: 'A' }, { nom: 'archere', i: -4, k: -3, camp: 'A' }, { nom: 'mage', i: -4, k: 0, camp: 'A' }, { nom: 'soigneuse', i: -3, k: 3, camp: 'A' },
    { nom: 'oublie', i: 1, k: 1, camp: 'B' }, { nom: 'oublie', i: 3, k: 2, camp: 'B', variante: true }, { nom: 'chevalier', i: 3, k: -3, camp: 'B' },
  ];
  for (const [n, u] of U.entries()) {
    const p = perso(u.nom); const y = hauteur(u.i, u.k);
    p.mesh.position.set(u.i + 0.5, y, u.k + 0.56); scene.add(p.mesh);
    if (u.variante) p.mat.uniforms.teinte.value.setRGB(0.86, 0.9, 0.84);
    ombre(u.i + 0.5, y, u.k + 0.62, 1.35, 0.62, 1);
    unites.push({ ...u, p, phase: n * 0.31 });
  }
  const [gardien, archere, mage, soigneuse, oublieA, oublieB, chevalier] = unites;
  // lumières portées par les personnages : lanterne, cristal, lame à Souvenir
  lampe(soigneuse.i + 0.95, 0.75, soigneuse.k + 0.9, 0xffb060, 0.7, 3.2);
  lampe(mage.i + 0.85, 1.6, mage.k + 0.9, 0xffc070, 0.35, 2.6);
  const lame = lampe(chevalier.i + 0.02, HT + 1.3, chevalier.k + 1.0, 0xf2c8ff, 0.9, 4.2);
  chevalier.p.mat.uniforms.emForce.value = 1.55;
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 3.4), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(0.42, 0.32, 0.5), fog: false })); g.position.set(chevalier.i + 0.03, HT + 1.25 * ETIRE, chevalier.k + 0.58); g.renderOrder = 6; scene.add(g); chevalier.halo = g; }

  // ---- grille tactique discrète ---------------------------------------------------------------------------------
  const texCase = (trait, fond) => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); if (fond) { c.fillStyle = fond; c.fillRect(5, 5, 118, 118); } c.strokeStyle = trait; c.lineWidth = 3; c.strokeRect(4.5, 4.5, 119, 119); const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t; };
  const cases = { vide: texCase('rgba(235,228,210,.17)'), marche: texCase('rgba(170,214,255,.42)', 'rgba(110,170,235,.13)'), cible: texCase('rgba(255,150,130,.8)', 'rgba(225,80,70,.26)') };
  const occupe = new Set(U.map(u => `${u.i},${u.k}`)); const gCase = new THREE.PlaneGeometry(0.97, 0.97); gCase.rotateX(-Math.PI / 2);
  for (let i = -5; i <= 4; i++) for (let k = -4; k <= 3; k++) {
    if (k === -1 && (i === -1 || i === 0)) continue; // marches
    const d = Math.abs(i - gardien.i) + Math.abs(k - gardien.k) + (hauteur(i, k) > 0 ? 1 : 0);
    const etat = i === oublieA.i && k === oublieA.k ? 'cible' : d <= 3 && !occupe.has(`${i},${k}`) ? 'marche' : 'vide';
    const m = new THREE.Mesh(gCase, new THREE.MeshBasicMaterial({ map: cases[etat], transparent: true, depthWrite: false, fog: false })); m.position.set(i + 0.5, hauteur(i, k) + 0.02, k + 0.5); m.renderOrder = 1; scene.add(m);
  }

  // ---- animation de la scène : boucle de 4 s ----------------------------------------------------------------------
  animer = t => {
    const c = t % 4;
    if (c >= 2.4 && c < 3.25) gardien.p.joue(Q.get('attaque') === 'video' ? 'attaque_video' : 'attaque_planche', t - (c - 2.4)); else gardien.p.joue('attente_planche', 0);
    if (c >= 0.6 && c < 1.46) oublieA.p.joue('attaque_planche', t - (c - 0.6)); else oublieA.p.joue('attente_planche', 0);
    oublieA.p.mat.uniforms.eclat.value = fige === null && c >= 2.83 && c < 2.98 ? 0.06 : 0; oublieA.p.mesh.position.x = oublieA.i + 0.5 + (c >= 2.83 && c < 3.15 ? 0.08 : 0);
    oublieB.p.joue('marche_video', 0);
    for (const u of [archere, mage, soigneuse, chevalier]) u.p.joue('attente_os', -u.phase);
    for (const u of unites) u.p.maj(t);
    const s = 0.9 + 0.1 * Math.sin(t * 2.3) + 0.04 * Math.sin(t * 7.1); chevalier.halo.material.opacity = s; lame.intensity = 8.1 * s;
    for (const [n, l] of lampes.entries()) { const f = 0.96 + 0.04 * Math.sin(t * 9 + n * 2); l.p.intensity = l.base * f; }
    scene.traverse(o => { if (o.userData.derive) o.position.x += Math.sin(t * 0.2 + o.position.y) * 0.0006; });
  };

  // ordre de jeu (portraits découpés dans les planches)
  const ordre = document.getElementById('ordre');
  for (const [n, u] of [gardien, oublieA, archere, chevalier, mage, oublieB, soigneuse].entries()) {
    const m = data.persos[u.nom], cv = document.createElement('canvas'); cv.width = cv.height = 20; const c = cv.getContext('2d'); const img = T[u.nom].image;
    const tmp = document.createElement('canvas'); tmp.width = m.celluleL; tmp.height = m.celluleH; const tc = tmp.getContext('2d'); tc.drawImage(img, 0, 0); const d = tc.getImageData(0, 0, m.celluleL, m.celluleH).data;
    let haut = 0, g = m.celluleL, dr = 0; bcl: for (let y = 0; y < m.celluleH; y++) for (let x = 0; x < m.celluleL; x++) if (d[(y * m.celluleL + x) * 4 + 3] > 128) { haut = y; break bcl; }
    for (let y = haut; y < haut + 14; y++) for (let x = 0; x < m.celluleL; x++) if (d[(y * m.celluleL + x) * 4 + 3] > 128) { g = Math.min(g, x); dr = Math.max(dr, x); }
    c.imageSmoothingEnabled = false; c.drawImage(img, Math.round((g + dr) / 2) - 10, haut - 1, 20, 20, 0, 0, 20, 20);
    if (n === 0) cv.className = 'actif'; else if (u.camp === 'B') cv.className = 'ennemi'; ordre.appendChild(cv);
  }
}

// ---- banc d'animation : chaque clip en grand (pixels ×4) et à la taille du jeu (pixels ×2), mêmes lumières ---------
let cameraBanc = null;
if (BANC) {
  document.getElementById('hud').style.display = 'none'; const dom = document.getElementById('banc'); dom.style.display = 'block';
  cameraBanc = new THREE.OrthographicCamera(0, L / 100, 0, -H / 100, 1, 100); cameraBanc.position.set(200, 0, 50);
  const clips = [['gardien', 'attente_video'], ['gardien', 'attente_planche'], ['gardien', 'attente_os'], ['gardien', 'attaque_video'], ['gardien', 'attaque_planche'], ['gardien', 'marche_poses'],
    ['oublie', 'marche_video'], ['oublie', 'marche_planche'], ['gardien', 'marche_planche'], ['oublie', 'attaque_planche'], ['oublie', 'attente_planche'], ['oublie', 'attente_os'],
    ['chevalier', 'attente_os'], ['soigneuse', 'attente_os'], ['archere', 'attente_os']];
  const titres = { attente: 'Attente', marche: 'Marche', attaque: 'Attaque' }, noms = { gardien: 'Gardien', oublie: 'Oublié', chevalier: 'Chevalier du Roi', soigneuse: 'Soigneuse', archere: 'Archère' };
  const pave = pierres({ rangs: 13, largeur: [0.8, 1.5], joint: 6, rayon: 10, graine: 11, teintes: [[104, 100, 96], [116, 110, 102], [92, 90, 90], [124, 116, 104]] });
  const LT = L / 3, HTu = 650, HAUT = 78;
  clips.forEach(([nom, anim], n) => {
    const col = n % 3, rang = Math.floor(n / 3), x0 = col * LT, y0 = HAUT + rang * HTu, m = data.persos[nom], a = m.anims[anim];
    const monde = (px, py) => [200 + px / 100, -py / 100];
    const fondT = new THREE.Mesh(new THREE.PlaneGeometry((LT - 16) / 100, (HTu - 16) / 100), new THREE.MeshBasicMaterial({ color: 0x23262d })); fondT.position.set(...monde(x0 + LT / 2, y0 + HTu / 2 - 4), -2); scene.add(fondT);
    const solT = new THREE.Mesh(new THREE.PlaneGeometry((LT - 16) / 100, 0.6), new THREE.MeshBasicMaterial({ map: pave.map, color: 0x8a8782 })); pave.map.repeat.set(1.6, 0.2); solT.position.set(...monde(x0 + LT / 2, y0 + 452 + 22), -1.5); scene.add(solT);
    const lum = { lPos: { value: lumieres.lPos.value.map(() => new THREE.Vector3(0, -99, 0)) }, lCol: { value: lumieres.lCol.value.map(() => new THREE.Color(0)) }, lPortee: { value: new Array(NB_LAMPES).fill(1) } };
    const [lx, ly] = monde(x0 + LT / 2 - 190, y0 + 110); lum.lPos.value[0].set(lx, ly, 1.6); lum.lCol.value[0].set(1.0, 0.85, 0.9).multiplyScalar(0.95); lum.lPortee.value[0] = 6.5;
    for (const [ech, px, py] of [[2, x0 + LT / 2, y0 + 452], [1, x0 + 112, y0 + 626]]) {
      const p = perso(nom, 1); Object.assign(p.mat.uniforms, lum); p.mat.uniforms.sansBrume.value = 1; p.mesh.scale.set(ech, ech, 1); p.mesh.position.set(...monde(px, py), ech); p.joue(anim, 0); scene.add(p.mesh); unites.push({ p });
      if (nom === 'chevalier') p.mat.uniforms.emForce.value = 1.55;
    }
    const f = document.createElement('div'); f.className = 'fiche'; f.style.cssText = `left:${x0 + 190}px;top:${y0 + 500}px;width:${LT - 210}px`;
    f.innerHTML = `<span class="m">méthode ${a.methode}</span><b>${noms[nom]} · ${titres[anim.split('_')[0]]}</b><div class="c">${a.n} images · ${a.ips} images/s · ${m.hauteurPx} px de haut · ${m.couleurs} couleurs<br>couleurs communes avec la référence : ${a.couleurs_communes} % (pire image ${a.pire_image} %)<br>variation de surface de la silhouette : ±${a.variation_surface} %<br>traitement par le code : ${a.secondesCode} s${a.note ? '<br>' + a.note : ''}</div>`; dom.appendChild(f);
    const e1 = document.createElement('div'); e1.className = 'etiq'; e1.style.cssText = `left:${x0 + 20}px;top:${y0 + 16}px`; e1.textContent = 'pixels ×4'; dom.appendChild(e1);
    const e2 = document.createElement('div'); e2.className = 'etiq'; e2.style.cssText = `left:${x0 + 20}px;top:${y0 + 632}px`; e2.textContent = 'taille du jeu'; dom.appendChild(e2);
  });
  animer = t => { for (const u of unites) u.p.maj(t); };
}

// ---- rendu ------------------------------------------------------------------------------------------------------
const post = makeComposer(renderer, scene, BANC ? cameraBanc : camera, L, H, { bloom: num('bloom', BANC ? 0.25 : 0.42), seuil: num('seuil', 0.8), flou: BANC ? 0 : num('flou', 4.5), focusY: num('focus', 0.36), vignette: BANC ? 0 : num('vignette', 0.24), sat: num('sat', 1.04), contraste: num('contraste', 1.06) });
if (Q.get('ui') === '0') document.getElementById('hud').style.display = 'none';
addEventListener('keydown', e => { if (e.key === 'b' || e.key === 'B') { const q = new URLSearchParams(location.search); if (BANC) q.delete('vue'); else q.set('vue', 'banc'); location.search = q.toString(); } });

const horloge = new THREE.Clock(); const mesure = document.getElementById('mesure');
let cumul = 0, nb = 0, cumulImg = 0, dernier = performance.now();
function boucle() {
  const t = fige ?? horloge.getElapsedTime(); animer(t);
  const d0 = performance.now(); renderer.info.reset(); for (let r = num('rep', 1); r > 0; r--) post.composer.render(); /* ?rep=N : N rendus par image, pour mesurer le coût réel */ if (Q.has('fin')) renderer.getContext().finish(); const d1 = performance.now();
  cumul += d1 - d0; cumulImg += d1 - dernier; dernier = d1; nb++;
  if (nb === 12) { mesure.style.display = 'block'; mesure.innerHTML = `rendu ${(cumul / nb).toFixed(1)} ms · image ${(cumulImg / nb).toFixed(1)} ms<br>${renderer.info.render.calls} appels de dessin · ${L}×${H}`; window.__mesure = { rendu: cumul / nb, image: cumulImg / nb, appels: renderer.info.render.calls }; cumul = cumulImg = nb = 0; }
  requestAnimationFrame(boucle);
}
boucle();
