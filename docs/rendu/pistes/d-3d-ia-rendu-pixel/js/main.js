// Piste D : modèles 3D générés par IA, rendus en pixel art éclairé. Assemblage de la scène, unités, boucle.
import * as THREE from 'three';
import { Chaine } from './rendu.js';
import { construireDecor, HAUT, hauteurCase } from './decor.js';
import { cuireSprites, materiauSprite, QUAD } from './sprites.js';
import { faireGrille, portee } from './grille.js';
import { tenirEveille } from './modeles.js';
import { texHalo } from './textures.js';

const finVeille = tenirEveille();

const Q = new URLSearchParams(location.search), num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
const taille = () => [document.documentElement.clientWidth || innerWidth, document.documentElement.clientHeight || innerHeight];
let [W, H] = taille(); const PX = num('px', 2);
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.shadowMap.enabled = Q.get('ombres') !== '0'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
document.getElementById('vue').appendChild(renderer.domElement);
const erreurs = []; addEventListener('error', e => erreurs.push(e.message)); addEventListener('unhandledrejection', e => erreurs.push(String(e.reason)));

// ---- caméra : focale étroite, plongée de trois quarts ------------------------------------------------------
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8793a6);
const yaw = THREE.MathUtils.degToRad(num('yaw', -14)), pitch = THREE.MathUtils.degToRad(num('pitch', 22)), fov = num('fov', 18);
let hBas = Math.round(H / PX), dist = 0; const ppu = num('ppu', 40 * 2 / PX);
const camera = new THREE.PerspectiveCamera(fov, W / H, 4, 140);
const cible = new THREE.Vector3(num('tx', 0.3), num('ty', 2.0), num('tz', 0.3));
function cadrer() {   // la distance est réglée pour qu'un pixel d'art vaille toujours 1/ppu unité de monde au point visé
  hBas = Math.round(H / PX); dist = (hBas / 2) / (ppu * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
  camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.set(cible.x + Math.sin(yaw) * Math.cos(pitch) * dist, cible.y + Math.sin(pitch) * dist, cible.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(cible); camera.updateMatrixWorld();
}
cadrer();

// ---- lumière : fin de journée couverte. Ciel froid et doux, peu d'ombres ; les réverbères font le chaud. ----
scene.add(new THREE.HemisphereLight(0xb8c6de, 0x7a6e62, num('hemi', 2.6)));
const soleilDir = new THREE.Vector3(-0.55, 0.72, 0.42).normalize();
const soleil = new THREE.DirectionalLight(0xffe9cf, num('soleil', 1.5));
soleil.position.copy(cible).addScaledVector(soleilDir, 40); soleil.target.position.copy(cible); soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048);
Object.assign(soleil.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 }); soleil.shadow.bias = -0.0006; soleil.shadow.normalBias = 0.04; soleil.shadow.radius = 5;
scene.add(soleil, soleil.target);
const Lvue = soleilDir.clone().transformDirection(camera.matrixWorldInverse);

// ---- décor ------------------------------------------------------------------------------------------------------
const ctx = { uRes: { value: new THREE.Vector2(Math.round(W / PX), hBas) }, uPpuV: { value: ppu * Math.cos(pitch) }, uAmb: { value: new THREE.Color(num('amb', 0.9), num('amb', 0.9) * 1.0, num('amb', 0.9) * 1.04) }, uLPos: { value: [] }, uLCol: { value: [] } };
for (let k = 0; k < 6; k++) { ctx.uLPos.value.push(new THREE.Vector3(0, -99, 0)); ctx.uLCol.value.push(new THREE.Vector3()); }
const decor = await construireDecor(scene, { yaw, pitch, ppu, renderer, Lvue, ctx, chibi: Q.get('chibi') !== '0' });

// ---- unités -----------------------------------------------------------------------------------------------------
const UNITES = [
  { id: 'gardien', nom: 'Gardien', x: 0, z: 3, face: 30, camp: 'A' }, { id: 'archere', nom: 'Archère', x: -4, z: 2, face: 70, camp: 'A' },
  { id: 'mage', nom: 'Mage', x: -3, z: 4, face: 30, camp: 'A' }, { id: 'soigneuse', nom: 'Soigneuse', x: -2, z: 5, face: 25, camp: 'A' },
  { id: 'oublie', nom: 'Oublié', x: 1, z: 3, face: -80, camp: 'B' }, { id: 'oublie', nom: 'Oublié', x: 3, z: -2, face: -45, camp: 'B', penche: 0.2 },
  { id: 'chevalier', nom: 'Chevalier du Roi', x: 0, z: -1, face: -15, camp: 'B' },
];
const mode3D = Q.get('persos') === '3d';
const CW = Math.round(ppu * 2.1 / 2) * 2, CH = Math.round(ppu * 3.0 / 2) * 2, PIV = Math.round(CH * 0.13);
const planches = {};
const t0 = performance.now();
for (const id of new Set(UNITES.map(u => u.id))) planches[id] = cuireSprites(renderer, decor.persos[id].geo, decor.persos[id].map, { ppu, pitch, cellW: CW, cellH: CH, pivotY: PIV, Lview: Lvue, emissif: decor.persos[id].fiche.emissif, gain: decor.persos[id].fiche.gain ?? 1, ss: 4 });
const tCuisson = performance.now() - t0;
const ombreG = new THREE.CircleGeometry(0.46, 20).rotateX(-Math.PI / 2), ombreM = new THREE.MeshBasicMaterial({ color: 0x15101c, transparent: true, opacity: 0.42, depthWrite: false });
const acteurs = [];
for (const u of UNITES) {
  const y = hauteurCase(u.x, u.z), px = u.x + 0.5, pz = u.z + 0.5, face = THREE.MathUtils.degToRad(u.face);
  let mesh;
  if (mode3D) { mesh = new THREE.Mesh(decor.persos[u.id].geo, new THREE.MeshStandardMaterial({ map: decor.persos[u.id].map, roughness: 1, metalness: 0 })); mesh.rotation.y = face; mesh.castShadow = true; }
  else {
    const sh = planches[u.id], mat = materiauSprite(sh, ctx); mesh = new THREE.Mesh(QUAD, mat); mesh.frustumCulled = false;
    mat.uniforms.uFrame.value.x = ((Math.round((face - yaw) / (Math.PI / 4)) % 8) + 8) % 8;
  }
  mesh.position.set(px, y, pz); scene.add(mesh);
  const o = new THREE.Mesh(ombreG, ombreM); o.position.set(px, y + 0.035, pz); o.renderOrder = 2; scene.add(o);
  acteurs.push({ ...u, mesh, y });
}
// lumières portées par les personnages : lame du chevalier (froide), lanterne de la soigneuse (chaude)
const chev = acteurs.find(a => a.id === 'chevalier'), soin = acteurs.find(a => a.id === 'soigneuse');
const lame = new THREE.PointLight(0x7fe0ff, 4, 5, 1.8); lame.position.set(chev.x + 0.5 - 0.5, chev.y + 0.9, chev.z + 0.5 + 0.45); scene.add(lame);
const lanterne = new THREE.PointLight(0xffb060, 2.5, 4, 1.8); lanterne.position.set(soin.x + 0.5 + 0.45, soin.y + 0.75, soin.z + 0.5 + 0.3); scene.add(lanterne);
{ const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: texHalo(), color: new THREE.Color(0.5, 1.5, 2.2), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0.15 })); h.position.set(chev.x + 0.5 + 0.12, chev.y + 0.55, chev.z + 0.5 + 0.3); h.scale.set(1.3, 0.9, 1); scene.add(h); }
const sources = [...decor.lampes.slice(0, 4).map(l => ({ pos: l.pos, col: l.col })), { pos: lame.position, col: new THREE.Color(0.35, 0.95, 1.2).multiplyScalar(1.3) }, { pos: lanterne.position, col: new THREE.Color(1.0, 0.62, 0.3).multiplyScalar(1.6) }];
sources.forEach((s, i) => { ctx.uLPos.value[i].copy(s.pos); ctx.uLCol.value[i].set(s.col.r, s.col.g, s.col.b); });

// ---- grille tactique : 8 x 8 cases sur deux hauteurs ---------------------------------------------------------
const escalier = (x, z) => (x === -1 || x === 0) && (z === 1 || z === 2);
const dansGrille = (x, z) => x >= -4 && x < 4 && z >= -3 && z < 6 && z !== 0 && !escalier(x, z);
const occupe = new Set(UNITES.map(u => `${u.x},${u.z}`));
const actif = UNITES[0], ciblee = UNITES[4];
const range = portee(actif, 3, (x, z) => dansGrille(x, z) && !occupe.has(`${x},${z}`), hauteurCase);
const cases = [];
for (let z = -3; z < 6; z++) for (let x = -4; x < 4; x++) {
  if (!dansGrille(x, z)) continue; const k = `${x},${z}`; let etat = 0;
  if (range.has(k) && range.get(k) > 0) etat = 1;
  if (x === ciblee.x && z === ciblee.z) etat = 3;
  if (x === actif.x && z === actif.z) etat = 4;
  cases.push({ x, z, y: hauteurCase(x, z), etat });
}
const grille = faireGrille(cases); if (Q.get('grille') !== '0') scene.add(grille);

// ---- fumée des cheminées : quelques bouffées qui montent et s'effacent ---------------------------------------
const bouffees = [];
{ const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  const tf = new THREE.CanvasTexture(c);
  for (const o of decor.fumees) for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tf, color: 0xc4c8d0, transparent: true, depthWrite: false })); scene.add(s); bouffees.push({ s, o, ph: i / 7 }); } }

// ---- chaîne de rendu -------------------------------------------------------------------------------------------
const optsChaine = { px: PX, pal: num('pal', 1), outline: num('contour', 1), dither: num('trame', 0.05), exposure: num('expo', 1.12), bloom: num('bloom', 0.55), blur: num('flou', 7), focusY: num('net', 0.4), band: num('bande', 0.25), tilt: Q.get('tilt') !== '0', vignette: num('vig', 0.3), fogZ0: num('b0', 5.5), fogZ1: num('b1', 21), fogCol: Q.has('fc') ? parseInt(Q.get('fc'), 16) : 0xc6ccd4, fogCol2: Q.has('fc2') ? parseInt(Q.get('fc2'), 16) : 0x9ba5b3 };
let chaine = new Chaine(renderer, W, H, optsChaine);
const recaler = () => {
  const [w, h] = taille(); if (w === W && h === H) return; W = w; H = h; renderer.setSize(W, H); cadrer();
  ctx.uRes.value.set(Math.round(W / PX), hBas); chaine.liberer(); chaine = new Chaine(renderer, W, H, optsChaine);
};
addEventListener('resize', recaler);

// ---- interface minimale -----------------------------------------------------------------------------------------
if (Q.get('hud') === '0') document.getElementById('hud').remove(); else {
  const portrait = (id, s) => {
    const sh = planches[id], w = 30, h = 26, c = document.createElement('canvas'); c.width = w * s; c.height = h * s;
    const d = sh.couleur.getContext('2d').getImageData(0, 0, sh.cellW, sh.cellH).data; let top = 0, sx = 0, n = 0;
    haut: for (let y = 0; y < sh.cellH; y++) for (let x = 0; x < sh.cellW; x++) if (d[(y * sh.cellW + x) * 4 + 3]) { top = y; break haut; }
    for (let y = top; y < top + 14; y++) for (let x = 0; x < sh.cellW; x++) if (d[(y * sh.cellW + x) * 4 + 3]) { sx += x; n++; }
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(sh.couleur, Math.round(sx / n - w / 2), top - 3, w, h, 0, 0, c.width, c.height); return c;
  };
  const ordre = document.getElementById('ordre');
  ['gardien', 'archere', 'mage', 'soigneuse', 'oublie', 'chevalier', 'oublie'].forEach((id, i) => { const d = document.createElement('div'); d.className = 'pt' + (i === 0 ? ' on' : '') + (i > 3 ? ' ennemi' : ''); d.append(portrait(id, 2)); ordre.append(d); });
}

// ---- boucle ----------------------------------------------------------------------------------------------------------
const clock = new THREE.Clock();
function image() {
  recaler();
  const t = clock.getElapsedTime();
  grille.material.uniforms.uTime.value = t;
  decor.lampes.forEach((l, i) => { l.light.intensity = l.base * (0.94 + 0.06 * Math.sin(t * 9 + i * 2.1) * Math.sin(t * 5.3 + i)); });
  lame.intensity = 4 + Math.sin(t * 2.2) * 0.6;
  for (const b of bouffees) { const v = (t * 0.09 + b.ph) % 1; b.s.position.set(b.o[0] + v * 1.3 + Math.sin(v * 9 + b.ph * 20) * 0.12, b.o[1] + v * 2.6, b.o[2] - v * 0.4); b.s.scale.setScalar(0.35 + v * 1.3); b.s.material.opacity = 0.5 * (1 - v) * Math.min(1, v * 8); }
  renderer.info.reset();
  chaine.render(scene, camera, t);
}
if (Q.get('bench')) {
  const gl = renderer.getContext(), buf = new Uint8Array(4), N = num('bench', 40), res = [];
  for (let i = 0; i < 5; i++) image();
  for (let i = 0; i < N; i++) { const a = performance.now(); image(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf); res.push(performance.now() - a); }
  res.sort((a, b) => a - b); const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const out = { gpu: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?', taille: `${W}x${H}`, px: PX, mediane_ms: +res[N >> 1].toFixed(2), p90_ms: +res[Math.floor(N * 0.9)].toFixed(2), appels: renderer.info.render.calls, triangles: renderer.info.render.triangles, cuisson_sprites_ms: Math.round(tCuisson) };
  console.log('BENCH ' + JSON.stringify(out)); document.title = 'BENCH ' + JSON.stringify(out); if (Q.get('rapport')) fetch('/__bench?' + encodeURIComponent(JSON.stringify(out))).catch(() => {});
} else { const boucle = () => { image(); requestAnimationFrame(boucle); }; boucle(); }
finVeille();
console.log(`pret : cuisson des sprites ${Math.round(tCuisson)} ms, cellule ${CW}x${CH}, ppu ${ppu.toFixed(1)}, dist ${dist.toFixed(1)}, erreurs ${erreurs.length}`);
window.__piste = { renderer, scene, camera, planches, decor, erreurs };
