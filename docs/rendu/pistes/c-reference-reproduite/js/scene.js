// La scène commune : place de la ville basse, fin de journée d'automne, ciel couvert. Tout est assemblé à partir
// des assets de assets.js (reproduits d'après les références IA) et des sprites de sprites.js.
import * as THREE from 'three';
import { makeRenderer, lights, makePost, Q, num } from './rig.js';
import { Kit, mats } from './kit.js';
import * as A from './assets.js';
import { rng, fbm } from './tex.js';
import { sheet, SW, SH } from './sprites.js';

const view = document.getElementById('view');
let W = innerWidth, H = innerHeight;
const renderer = makeRenderer(W, H); view.appendChild(renderer.domElement);
const SOFT = renderer.userData.soft;
const FOGC = new THREE.Color(0x9ca8b8);
const scene = new THREE.Scene(); scene.background = FOGC.clone(); scene.fog = new THREE.Fog(FOGC, num('fogNear', 39), num('fogFar', 64));

// caméra : focale étroite, trois quarts en plongée
const yaw = THREE.MathUtils.degToRad(num('yaw', 17)), pitch = THREE.MathUtils.degToRad(num('pitch', 13.5)), dist = num('dist', 41);
const camera = new THREE.PerspectiveCamera(num('fov', 23), W / H, 2, 200), target = new THREE.Vector3(num('tx', 0.4), 1.0, num('tz', -6.6));
camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist); camera.lookAt(target);
const L = lights(scene, target, { span: 17 });
const noAO = o => { o.isLine = true; return o; }; // ces objets sont ignorés par la passe d'occlusion ambiante

// ---- sol : deux hauteurs ---------------------------------------------------------------------------------
const HT = 1.0; // hauteur de la terrasse
function dalle(x0, z0, x1, z1, y, mat, seed, tint = 1) {
  const nx = Math.ceil(x1 - x0), nz = Math.ceil(z1 - z0), g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx * 2, nz * 2); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
  const P = g.attributes.position, uv = g.attributes.uv, col = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); uv.setXY(i, x / 2, -z / 2); const n = fbm(x / 32 + 0.5, z / 32 + 0.5, 12, 12, seed, 3), k = tint * (0.62 + n * 0.75); col[i * 3] = k * 1.02; col[i * 3 + 1] = k; col[i * 3 + 2] = k * 0.96; }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, mats()[mat]); m.receiveShadow = true; scene.add(m); return m;
}
dalle(-30, 0, 30, 18, 0, 'setts', 3, 0.92); dalle(-30, -22, 30, 0, HT, 'setts', 5, 1.0);
const put = (g, x, y, z, ry = 0, s = 1) => { g.position.set(x, y, z); g.rotation.y = ry; g.scale.multiplyScalar(s); scene.add(g); return g; };

// ---- mur de soutènement, escalier, balustrades ------------------------------------------------------------
put(A.escalier({ w: 2, h: HT, run: 2, n: 8 }), 0, 0, 0);
put(A.mur({ len: 14.7, h: HT, bal: false, seed: 2, th: 0.6 }), -8.61, 0, 0); put(A.mur({ len: 14.7, h: HT, bal: false, seed: 3, th: 0.6 }), 8.61, 0, 0);
put(A.mur({ len: 12, h: HT, bal: true, seed: 12, th: 0.6 }), -21.95, 0, 0); put(A.mur({ len: 12, h: HT, bal: true, seed: 13, th: 0.6 }), 21.95, 0, 0);
put(A.mur({ len: 9.4, h: 0.02, bal: true, seed: 4, th: 0.01 }), -11.2, HT - 0.02, 0.0); put(A.mur({ len: 9.4, h: 0.02, bal: true, seed: 5, th: 0.01 }), 11.3, HT - 0.02, 0.0);

// ---- maisons : mêmes pièces, variantes par paramètres (taille, étages, orientation, enduit, graine) ---------
const HS = 1.15;
put(A.maison({ seed: 1, w: 2.8, lit: [1, 1, 0, 1, 1, 0, 1, 1] }), -6.9, HT, -6.3, 0.1, HS);
put(A.maison({ seed: 2, w: 3.3, d: 2.6, h2: 1.15, rh: 1.4, etages: 2, lierre: false, lit: [1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0], doorU: -0.5, chim: -1, pierre: true, tintP: [0.95, 0.9, 0.84], tintR: [1.0, 1.2, 1.5] }), -1.3, HT, -7.4, -0.04, HS);
put(A.maison({ seed: 3, w: 2.6, d: 2.5, h1: 1.5, h2: 1.2, rh: 1.2, lit: [0, 1, 1, 1, 0, 1, 1, 1], dormer: false, tintP: [1.0, 0.88, 0.82] }), 3.9, HT, -6.1, Math.PI / 2 - 0.1, HS);
put(A.maison({ seed: 4, w: 3.1, d: 2.5, h2: 1.3, lit: [1, 0, 0, 0, 1, 0, 1, 0], lierre: false, doorU: -0.3, pierre: true, tintP: [1.05, 0.92, 0.82], tintR: [1.45, 1.25, 1.1] }), 8.7, HT, -7.3, 0.06, HS);
put(A.maison({ seed: 5, w: 3.0, d: 2.6, lit: [1, 0, 1, 1, 1, 0, 1, 1], chim: -1 }), -12.4, 0, 3.4, Math.PI / 2 - 0.1, HS);
put(A.maison({ seed: 6, w: 2.8, d: 2.5, h2: 1.1, etages: 2, lit: [0, 1, 1, 0, 1, 1, 0, 1], lierre: false, tintP: [0.95, 0.9, 0.8] }), -12.6, HT, -7.9, 0.2, HS);
put(A.maison({ seed: 7, w: 3.2, d: 2.6, h2: 1.2, etages: 2, rh: 1.5, lit: [1, 1, 0, 1, 0, 1], lierre: false, tintP: [0.8, 0.8, 0.84] }), 13.6, HT, -6.2, -0.2, HS);

// troisième gradin, dans la brume : mur à balustres, maisons hautes, tours à flèche
const H3 = HT + 1.5; dalle(-32, -24, 32, -9.9, H3, 'setts', 9, 0.9); put(A.mur({ len: 62, h: 1.5, bal: true, seed: 6, th: 0.5 }), 0, HT, -9.9);
put(A.maison({ seed: 8, w: 3.2, d: 2.6, h2: 1.2, etages: 2, lierre: false, lit: [1, 0, 0, 1, 0, 0], pierre: true, tintP: [0.9, 0.9, 0.92], tintR: [1.0, 1.2, 1.5] }), -4.3, H3, -12.6, 0.05, 0.95);
put(A.maison({ seed: 9, w: 2.8, d: 2.5, h2: 1.3, lierre: false, lit: [0, 1, 1, 0, 1, 1], tintP: [0.95, 0.88, 0.8] }), 1.2, H3, -12.9, Math.PI / 2, 0.95);
put(A.maison({ seed: 10, w: 3.4, d: 2.6, h2: 1.15, etages: 2, lierre: false, lit: [1, 0, 0, 0, 1, 0], pierre: true, tintP: [1.0, 0.94, 0.86] }), 6.6, H3, -12.4, -0.08, 0.95);
put(A.maison({ seed: 11, w: 3.0, d: 2.6, h2: 1.2, etages: 2, lierre: false, lit: [1, 0, 1, 1, 0, 1] }), -10.4, H3, -12.8, 0.1, 0.95);
put(A.maison({ seed: 12, w: 3.0, d: 2.6, h2: 1.3, etages: 2, lierre: false, lit: [0, 1, 0, 0, 0, 1], pierre: true, tintP: [0.86, 0.86, 0.9], tintR: [1.0, 1.2, 1.5] }), 12.4, H3, -13.0, -0.1, 0.95);

for (const [x, z, w, h, fl, sd] of [[-1.6, -15.5, 1.7, 4.2, 3.4, 31], [4.0, -17, 2.2, 3.4, 4.2, 32], [-7.6, -16.5, 1.6, 3.6, 3.0, 33], [9.6, -15.8, 1.5, 3.9, 2.8, 34], [-14.5, -17, 2.0, 3.4, 3.6, 35], [15.5, -17.5, 2.0, 3.8, 3.4, 36], [-20, -15, 1.6, 3.2, 3.0, 37], [20.5, -15.5, 1.7, 3.5, 3.0, 38]]) put(A.tour({ seed: sd, w, h, fl }), x, H3, z, sd);
put(A.maison({ seed: 14, w: 3.0, d: 2.6, lierre: false, lit: [0, 1, 0, 0, 1, 0], pierre: true }), -17.5, H3, -12.6, 0.1, 0.95); put(A.maison({ seed: 15, w: 3.0, d: 2.6, lierre: false, lit: [1, 0, 0, 0, 1, 0] }), 18.5, H3, -12.8, -0.1, 0.95);
put(A.maison({ seed: 16, w: 3.0, d: 2.6, h2: 1.2, etages: 2, lierre: false, lit: [1, 0, 1, 0, 1, 0], tintP: [0.9, 0.86, 0.8] }), -18.6, HT, -6.4, 0.15, HS); put(A.maison({ seed: 17, w: 3.0, d: 2.6, lierre: false, lit: [1, 0, 0, 1, 1, 0], pierre: true, tintP: [0.95, 0.9, 0.85] }), 19.2, HT, -7.0, -0.12, HS);

// ---- réverbères (avec leur lumière et leur halo) ----------------------------------------------------------
const LAMPS = [[-6.3, 0, 0.75], [6.3, 0, 0.75], [-3.4, HT, -4.3], [2.3, HT, -4.4]], lampPos = [];
const haloTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,226,170,.85)'); g.addColorStop(0.25, 'rgba(255,200,130,.32)'); g.addColorStop(1, 'rgba(255,180,110,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
for (const [x, y, z] of LAMPS) {
  const g = put(A.reverbere({ seed: 4 + x }), x, y, z, 0.3), p = g.userData.lamp.clone().add(g.position); lampPos.push(p);
  const pl = new THREE.PointLight(0xffc98a, num('lamp', 11), 7.5, 1.7); pl.position.copy(p); scene.add(pl);
  const h = noAO(new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, fog: false }))); h.scale.set(2.6, 2.6, 1); h.position.copy(p); scene.add(h);
}

// ---- petits objets : tonneaux, caisses, murets, arbres, vignes, feuilles ----------------------------------
for (const [x, y, z, s] of [[-7.3, 0, 1.0, 1.25], [-7.9, 0, 1.75, 1.1], [5.5, HT, -4.5, 1.2], [8.2, 0, 1.1, 1.2], [-9.2, HT, -4.6, 1.15]]) put(A.tonneau({ seed: 5 + x }), x, y, z, x, s);
for (const [x, y, z, ry, s, sd] of [[-8.3, 0, 0.9, 0.2, 0.7, 6], [-8.25, 0.7, 0.9, -0.1, 0.6, 7], [7.3, 0, 1.0, 0.1, 0.75, 8], [7.45, 0, 1.95, 0.5, 0.55, 9], [6.3, HT, -4.4, 0.3, 0.6, 10], [-9.9, HT, -4.3, 0.1, 0.7, 11], [7.3, 0.75, 1.0, 0.4, 0.5, 12]]) put(A.caisse({ s, seed: sd }), x, y, z, ry);
put(A.muret({ len: 4.6, h: 0.55, seed: 7 }), 7.6, 0, 6.3, 0.08); put(A.muret({ len: 3.8, h: 0.5, seed: 8 }), -7.2, 0, 6.6, -0.1); put(A.muret({ len: 2.4, h: 0.45, seed: 9 }), 9.4, HT, -3.6, 0.3);
put(A.arbre({ seed: 8, h: 3.0 }), -3.6, HT, -6.3, 0, 1.25); put(A.arbre({ seed: 12, h: 2.8 }), 7.2, HT, -5.4, 1, 1.2); put(A.arbre({ seed: 15, h: 2.6 }), 9.4, 0, 3.6, 2, 1.3); put(A.arbre({ seed: 21, h: 2.4 }), -9.3, 0, 6.0, 0.5, 1.2);
for (const [x, z, sd] of [[-4.6, 0.28, 9], [-2.9, 0.28, 10], [3.0, 0.28, 11], [4.7, 0.28, 12], [9.5, 0.28, 13], [-9.6, 0.28, 14]]) put(A.vigne({ seed: sd, len: 1.5 }), x, 0, z, 0, 1.1);
{ const K = new Kit(77), R = rng(771); A.feuillesAuSol(K, R, 130, -11, 0.3, 11, 7.5, 0.014); const g = K.build(); scene.add(g); const K2 = new Kit(78); A.feuillesAuSol(K2, R, 90, -11, -5.2, 11, -0.3, HT + 0.014); scene.add(K2.build()); }
for (const [x, z, sd] of [[-11.5, 6.9, 21], [-9.6, 7.0, 22], [-5.2, 7.3, 23], [-3.4, 7.3, 24], [4.4, 7.2, 25], [6.2, 7.1, 26], [10.4, 6.9, 27], [12.2, 6.9, 28]]) put(A.vigne({ seed: sd, len: 1.6 }), x, 0, z, 0, 1.25);
// flaques : plaques sombres et lisses, qui accrochent la lumière des réverbères
for (const [x, z, r, sd] of [[-4.3, 2.2, 0.75, 1], [4.2, 3.7, 0.9, 2], [1.6, 5.6, 0.6, 3]]) { const sh = new THREE.Shape(), R = rng(sd * 7 + 1); for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2, rr = r * (0.7 + 0.3 * Math.sin(a * 3 + sd) + R() * 0.12); i ? sh.lineTo(Math.cos(a) * rr * 1.4, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr * 1.4, Math.sin(a) * rr); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0x4a5560, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.45 })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.006, z); m.receiveShadow = true; noAO(m); scene.add(m); }

// taches de terre et de mousse : cassent la répétition du pavage (un seul masque, une matière)
{ const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), im = x.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let xx = 0; xx < 128; xx++) { const d = Math.hypot(xx - 64, y - 64) / 64, n = fbm(xx / 128, y / 128, 5, 5, 91, 4), a = Math.max(0, Math.min(1, (1 - d) * 2.2 - 0.25 + (n - 0.5) * 1.6)); const i = (y * 128 + xx) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = a * 255; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); const alpha = new THREE.CanvasTexture(c); alpha.channel = 1;
  const earth = mats().earth, mat = new THREE.MeshStandardMaterial({ map: earth.map, normalMap: earth.normalMap, alphaMap: alpha, transparent: true, depthWrite: false, roughness: 0.95, opacity: 0.92 });
  const R = rng(4242), geos = [];
  const spot = (x, y, z, r, rz) => { const g = new THREE.PlaneGeometry(r * 2, r * 1.5); g.setAttribute('uv1', g.attributes.uv.clone()); g.rotateX(-Math.PI / 2); g.rotateY(rz); g.translate(x, y + 0.008, z); const P = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < P.count; i++) uv.setXY(i, P.getX(i) / 2, -P.getZ(i) / 2); geos.push(g); };
  for (const [x, y, z, r] of [[9.4, 0, 3.6, 1.7], [-9.3, 0, 6.0, 1.6], [-3.6, HT, -6.3, 1.5], [7.2, HT, -5.4, 1.4], [-3.8, 0, 0.6, 1.9], [3.9, 0, 0.6, 2.0], [9.5, 0, 0.7, 1.6], [-9.6, 0, 0.7, 1.6], [0.5, 0, 6.5, 2.4], [-5.5, 0, 5.3, 1.5], [6.2, 0, 4.9, 1.3], [1.5, HT, -4.6, 1.6], [-6.0, HT, -3.9, 1.4], [6.5, HT, -2.6, 1.5], [-9.5, HT, -2.0, 1.8], [10.5, HT, -4.4, 1.6]]) spot(x, y, z, r, R() * 6.28);
  for (let i = 0; i < 16; i++) { const lo = R() < 0.5; spot(-12 + R() * 24, lo ? 0 : HT, lo ? 1.2 + R() * 6.3 : -5 + R() * 3.8, 0.6 + R() * 0.8, R() * 6.28); }
  import('three/addons/utils/BufferGeometryUtils.js').then(({ mergeGeometries }) => { const lo = [], hi = []; const m = noAO(new THREE.Mesh(mergeGeometries(geos), mat)); m.receiveShadow = true; m.renderOrder = 1; scene.add(m); }); }

// ciel couvert : un grand panneau de nuages derrière tout le reste
{ const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'), im = x.createImageData(512, 256);
  for (let y = 0; y < 256; y++) for (let xx = 0; xx < 512; xx++) { const n = fbm(xx / 512, y / 256, 5, 4, 301, 5), n2 = fbm(xx / 512 + 0.3, y / 256, 9, 3, 307, 4), t = y / 256, k = 0.55 + (n - 0.5) * 1.1 + (n2 - 0.5) * 0.4 + t * 0.25; const i = (y * 512 + xx) * 4;
    im.data[i] = 150 * k + 20; im.data[i + 1] = 160 * k + 22; im.data[i + 2] = 176 * k + 26; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = noAO(new THREE.Mesh(new THREE.PlaneGeometry(170, 60), new THREE.MeshBasicMaterial({ map: t, fog: false }))); m.position.set(0, 12, -48); scene.add(m); }

// ---- fond : silhouettes de toits et de flèches dans la brume ----------------------------------------------
function skyline(seed, col, wUnits, hUnits, opts = {}) {
  const Wc = 1536, Hc = Math.round(Wc * hUnits / wUnits), c = document.createElement('canvas'); c.width = Wc; c.height = Hc; const x = c.getContext('2d'), R = rng(seed);
  x.fillStyle = col; const base = Hc;
  for (let px = -20; px < Wc;) {
    const w = 46 + R() * 80, h = Hc * (0.28 + R() * 0.3), t = R();
    x.fillRect(px, base - h, w, h);
    if (t < 0.5) { x.beginPath(); x.moveTo(px - 5, base - h); x.lineTo(px + w / 2, base - h - w * (0.45 + R() * 0.3)); x.lineTo(px + w + 5, base - h); x.fill(); }
    else if (t < 0.75) { x.beginPath(); x.moveTo(px - 4, base - h); x.lineTo(px + w * 0.18, base - h - w * 0.42); x.lineTo(px + w * 0.82, base - h - w * 0.42); x.lineTo(px + w + 4, base - h); x.fill(); }
    else if (opts.spires !== false && t < 0.9) { const sw = w * 0.34, sx = px + w / 2; x.fillRect(sx - sw / 2, base - h - Hc * 0.14, sw, Hc * 0.14); x.beginPath(); x.moveTo(sx - sw / 2 - 3, base - h - Hc * 0.14); x.lineTo(sx, base - h - Hc * (0.4 + R() * 0.2)); x.lineTo(sx + sw / 2 + 3, base - h - Hc * 0.14); x.fill(); x.beginPath(); x.arc(sx, base - h - Hc * 0.14, sw * 0.2, 0, 7); x.fill(); }
    else { const r = w * 0.36, sx = px + w / 2; x.beginPath(); x.arc(sx, base - h, r, Math.PI, 0); x.fill(); x.fillRect(sx - 5, base - h - r - 16, 10, 18); x.beginPath(); x.moveTo(sx - 6, base - h - r - 14); x.lineTo(sx, base - h - r - 44); x.lineTo(sx + 6, base - h - r - 14); x.fill(); }
    for (let i = 0; i < 2; i++) if (R() < 0.6) x.fillRect(px + R() * (w - 10), base - h - 14 - R() * 16, 7, 30);
    x.fillStyle = opts.win || 'rgba(255,196,120,.5)'; for (let i = 0; i < 5; i++) if (R() < 0.5) x.fillRect(px + 8 + R() * (w - 20), base - h + 10 + R() * (h * 0.5), 4, 6); x.fillStyle = col;
    px += w * (0.8 + R() * 0.35);
  }
  // le bas se dissout en trame (comme une brume dessinée), le haut reste net
  const im = x.getImageData(0, 0, Wc, Hc), D = im.data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < Hc; y++) { const f = Math.min(1, (Hc - y) / (Hc * 0.42)); for (let xx = 0; xx < Wc; xx++) { const i = (y * Wc + xx) * 4; if (D[i + 3] && (B[((y >> 1) & 3) * 4 + ((xx >> 1) & 3)] + 0.5) / 16 > f * 1.15) D[i + 3] = 0; } }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = noAO(new THREE.Mesh(new THREE.PlaneGeometry(wUnits, hUnits), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.5, fog: true }))); return m;
}
{ const a = skyline(11, '#3f4856', 46, 11); a.position.set(1, HT + 7.0, -19.5); scene.add(a); const b = skyline(23, '#515c6b', 60, 16, { win: 'rgba(255,210,150,.3)' }); b.position.set(-3, HT + 9, -24); scene.add(b); const c = skyline(37, '#6f7a87', 80, 22, { win: 'rgba(255,210,150,0)' }); c.position.set(4, HT + 9, -30); scene.add(c);
  // nappes de brume entre les plans
  const mk = (z, y, h, o) => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 64; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, 'rgba(156,168,184,0)'); g.addColorStop(0.55, `rgba(156,168,184,${o})`); g.addColorStop(1, `rgba(156,168,184,${o})`); x.fillStyle = g; x.fillRect(0, 0, 4, 64); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    const m = noAO(new THREE.Mesh(new THREE.PlaneGeometry(90, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }))); m.position.set(0, y, z); m.renderOrder = 2; scene.add(m); };
  mk(-9.6, HT + 2.6, 6.5, 0.36); mk(-15, HT + 5, 9, 0.4); mk(-18.5, HT + 6, 12, 0.4); mk(-23, HT + 8, 14, 0.4); mk(-28, HT + 9, 16, 0.45); }

// fumée des cheminées : quelques panneaux doux, empilés, tournés vers la caméra
{ const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(214,218,224,.5)'); g.addColorStop(1, 'rgba(214,218,224,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c), R = rng(555);
  for (const [x0, y0, z0] of [[-5.9, 7.4, -6.7], [-2.9, 8.9, -7.8], [9.9, 7.5, -7.7]]) for (let i = 0; i < 7; i++) { const s = noAO(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.5 - i * 0.055, fog: false }))); const k = 0.5 + i * 0.32; s.scale.set(k, k, 1); s.position.set(x0 + i * 0.22 + (R() - 0.5) * 0.2, y0 + i * 0.42, z0 + (R() - 0.5) * 0.2); scene.add(s); } }
// feuilles qui tombent
{ const K = new Kit(91), R = rng(911), P = new THREE.Matrix4(); for (let i = 0; i < 46; i++) { const g = new THREE.BufferGeometry(), sz = 0.045 + R() * 0.03; g.setAttribute('position', new THREE.Float32BufferAttribute([0, -sz, 0, sz * 0.6, 0, 0, 0, sz, 0, 0, -sz, 0, 0, sz, 0, -sz * 0.6, 0, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals();
    const c = [[0.3, 0.07, 0.02], [0.4, 0.15, 0.03], [0.45, 0.25, 0.05]][i % 3]; K.add('leaf', g, -11 + R() * 22, 0.5 + R() * 4.5, -6 + R() * 12, { rx: R() * 6, ry: R() * 6, rz: R() * 6, tint: c }); } const g = K.build(); g.children.forEach(m => { m.castShadow = false; }); scene.add(g); }

// ---- grille tactique : 10 x 8 cases sur deux hauteurs (dont 4 cases d'escalier en pente) ------------------
const GX0 = -5, GX1 = 5, GZ0 = -3, GZ1 = 5;
const cellY = (x, z) => (z < 0 ? HT : (x >= -1 && x < 1 && z < 2) ? HT * (1 - (z + 0.5) / 2) : 0);
const isStair = (x, z) => x >= -1 && x < 1 && z >= 0 && z < 2;
const UNITS = [
  { n: 'gardien', x: -3, z: 2, flip: 1, team: 0, nom: 'Le gardien' }, { n: 'archere', x: -1, z: 4, flip: 1, team: 0 }, { n: 'mage', x: -5, z: 1, flip: 1, team: 0 }, { n: 'soigneuse', x: -5, z: 3, flip: 1, team: 0 },
  { n: 'chevalier', x: 0, z: -1, flip: 0, team: 1 }, { n: 'oublieA', x: 2, z: 2, flip: 0, team: 1 }, { n: 'oublieB', x: 3, z: -2, flip: 0, team: 1 },
];
const cellTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(3, 3, 58, 58); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 2.5; x.strokeRect(3.5, 3.5, 57, 57); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; })();
const gridGroup = new THREE.Group(); scene.add(gridGroup);
function cells(list, color, opacity) {
  const pos = [], uv = [];
  for (const [x, z] of list) { const st = isStair(x, z), y0 = st ? HT * (1 - z / 2) : cellY(x, z), y1 = st ? HT * (1 - (z + 1) / 2) : y0, e = 0.03, o = st ? 0.075 : 0.02;
    const a = [x + e, y0 + o, z + e], b = [x + 1 - e, y0 + o, z + e], c = [x + 1 - e, y1 + o, z + 1 - e], d = [x + e, y1 + o, z + 1 - e];
    pos.push(...a, ...d, ...c, ...a, ...c, ...b); uv.push(0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const m = noAO(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: cellTex, color, transparent: true, opacity, depthWrite: false, fog: false }))); m.renderOrder = 3; gridGroup.add(m); return m;
}
{ const all = [], move = [], act = UNITS[0], occ = new Set(UNITS.map(u => u.x + ',' + u.z));
  for (let z = GZ0; z < GZ1; z++) for (let x = GX0; x < GX1; x++) { const d = Math.abs(x - act.x) + Math.abs(z - act.z); if (d > 0 && d <= 3 && z >= 0 && !occ.has(x + ',' + z) && !(z < 2 && !isStair(x, z) && Math.abs(x - act.x) + Math.abs(z - act.z) > 3)) move.push([x, z]); else all.push([x, z]); }
  cells(all, 0xf2ecda, 0.42); cells(move, 0x7fb4e8, 0.55); cells([[act.x, act.z]], 0xffd070, 0.95); cells([[2, 2], [0, -1]], 0xe86a5a, 0.75); }
gridGroup.visible = Q.get('grid') !== '0';

// ---- personnages : sprites pixel art, tournés vers la caméra, éclairés par l'ambiance et les réverbères ----
const PS = num('ps', 1.95 / 72), camR = new THREE.Vector3(), camU = new THREE.Vector3(), camB = new THREE.Vector3(); camera.updateMatrixWorld(); camera.matrixWorld.extractBasis(camR, camU, camB);
const SPR_VS = `varying vec2 vUv; varying vec3 vW; varying float vD; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
const SPR_FS = `uniform sampler2D map, nmap, emap; uniform float frame, frames, flip, emI; uniform vec3 amb, keyDir, keyCol, camR, camU, camB, fogC; uniform vec2 fogNF; uniform vec3 lpos[4]; uniform vec3 lcol;
  varying vec2 vUv; varying vec3 vW; varying float vD;
  void main(){ vec2 uv = vec2(((flip > 0.5 ? 1.0 - vUv.x : vUv.x) + frame) / frames, vUv.y); vec4 t = texture2D(map, uv); if (t.a < 0.5) discard;
    vec3 n = texture2D(nmap, uv).xyz * 2.0 - 1.0; if (flip > 0.5) n.x = -n.x; vec3 N = normalize(camR * n.x + camU * n.y + camB * n.z);
    vec3 l = amb + keyCol * max(dot(N, keyDir), 0.0);
    for (int i = 0; i < 4; i++) { vec3 d = lpos[i] - vW; float r = length(d); float a = pow(clamp(1.0 - r / 7.5, 0.0, 1.0), 1.7); l += lcol * a * (0.3 + 0.7 * max(dot(N, d / r), 0.0)); }
    vec3 c = t.rgb * l + texture2D(emap, uv).rgb * emI; c = mix(c, fogC, clamp((vD - fogNF.x) / (fogNF.y - fogNF.x), 0.0, 1.0)); gl_FragColor = vec4(c, 1.0); }`;
const up4 = cv => { const c = document.createElement('canvas'); c.width = cv.width * 4; c.height = cv.height * 4; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cv, 0, 0, c.width, c.height); return c; };
const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(6,6,12,.8)'); g.addColorStop(0.55, 'rgba(6,6,12,.45)'); g.addColorStop(1, 'rgba(8,8,14,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const sprites = [], black = (() => { const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 2, 2); return new THREE.CanvasTexture(c); })();
const sprGeo = new THREE.PlaneGeometry(SW * PS, SH * PS); sprGeo.translate(0, SH * PS / 2 - 4 * PS, 0);
for (const u of UNITS) {
  const s = sheet(u.n), map = new THREE.CanvasTexture(up4(s.albedo)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const nmap = new THREE.CanvasTexture(s.normal); nmap.magFilter = nmap.minFilter = THREE.NearestFilter; nmap.generateMipmaps = false;
  let emap = black; if (s.emissive) { emap = new THREE.CanvasTexture(s.emissive); emap.colorSpace = THREE.SRGBColorSpace; emap.magFilter = emap.minFilter = THREE.NearestFilter; emap.generateMipmaps = false; }
  const mat = new THREE.ShaderMaterial({ vertexShader: SPR_VS, fragmentShader: SPR_FS, uniforms: { map: { value: map }, nmap: { value: nmap }, emap: { value: emap }, frame: { value: 0 }, frames: { value: s.frames }, flip: { value: u.flip }, emI: { value: num('emI', 2.6) },
    amb: { value: new THREE.Color(num('sAmb', 0.62), num('sAmb', 0.62) * 1.0, num('sAmb', 0.62) * 1.04) }, keyDir: { value: L.dir }, keyCol: { value: new THREE.Color(0.36, 0.34, 0.31) }, camR: { value: camR }, camU: { value: camU }, camB: { value: camB }, fogC: { value: FOGC }, fogNF: { value: new THREE.Vector2(scene.fog.near, scene.fog.far) }, lpos: { value: lampPos }, lcol: { value: new THREE.Color(1.0, 0.72, 0.42).multiplyScalar(num('sLamp', 0.75)) } } });
  const m = noAO(new THREE.Mesh(sprGeo, mat)); const y = cellY(u.x, u.z); m.position.set(u.x + 0.5, y, u.z + 0.5); m.quaternion.copy(camera.quaternion); scene.add(m); u.mesh = m; sprites.push(u);
  const sh = noAO(new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.8), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: false }))); sh.rotation.x = -Math.PI / 2; sh.rotation.z = -0.3; sh.position.set(u.x + 0.56, y + 0.03, u.z + 0.47); sh.renderOrder = 4; scene.add(sh);
}

// ---- rendu ------------------------------------------------------------------------------------------------
let post = makePost(renderer, scene, camera, W, H, {});
function resize() { W = innerWidth; H = innerHeight; renderer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix(); post = makePost(renderer, scene, camera, W, H, {}); }
let n = 0, t0 = performance.now(); const times = [], BENCH = num('bench', 0), fpsEl = document.getElementById('fps');
// banc d'essai (?bench=60) : coût réel d'une image. On relit un pixel après le rendu : cela force le GPU à finir son travail.
const gl = renderer.getContext(), TQ = null, pending = [], px1 = new Uint8Array(4); let info = '';
renderer.info.autoReset = false;
function frame(now) {
  if (innerWidth !== W || innerHeight !== H) resize();
  const f = Math.floor(now / 260) % 4; for (const u of sprites) u.mesh.material.uniforms.frame.value = (((f + u.x) % 4) + 4) % 4;
  renderer.info.reset(); let q = null; const a = performance.now();
  if (BENCH && TQ) { q = gl.createQuery(); gl.beginQuery(TQ.TIME_ELAPSED_EXT, q); }
  post.composer.render();
  if (q) { gl.endQuery(TQ.TIME_ELAPSED_EXT); pending.push(q); } else if (BENCH) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px1); times.push(performance.now() - a); }
  for (let i = pending.length - 1; i >= 0; i--) if (gl.getQueryParameter(pending[i], gl.QUERY_RESULT_AVAILABLE)) { times.push(gl.getQueryParameter(pending[i], gl.QUERY_RESULT) / 1e6); gl.deleteQuery(pending[i]); pending.splice(i, 1); }
  n++; info = `appels ${renderer.info.render.calls} | triangles ${renderer.info.render.triangles}`;
  if (BENCH && times.length >= BENCH && !document.title.startsWith('bench')) { const t = times.slice(5).sort((x, y) => x - y); document.title = `bench mediane ${t[t.length >> 1].toFixed(2)} ms | max ${t[t.length - 1].toFixed(2)} ms | ${info} | ${W}x${H}`; if (fpsEl) fpsEl.textContent = document.title; }
  if (fpsEl && !BENCH && n % 30 === 0) { fpsEl.textContent = `${(30000 / (now - t0)).toFixed(0)} img/s · ${info}`; t0 = now; }
  if (SOFT && n >= 3 && !BENCH) { renderer.setAnimationLoop(null); document.title = 'pret'; } // rendu logiciel : on fige l'image
}
renderer.setAnimationLoop(frame);
addEventListener('resize', () => { resize(); post.composer.render(); });
if (Q.get('hud') === '0') document.getElementById('hud').style.display = 'none';
// portraits du bandeau de tour
const team = document.getElementById('ordre'); if (team) for (const u of UNITS) { const s = sheet(u.n), c = document.createElement('canvas'); c.width = 30; c.height = 30; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; if (u.flip) { x.translate(30, 0); x.scale(-1, 1); } x.drawImage(s.albedo, 15, u.n.startsWith('oublie') ? 22 : u.n === 'chevalier' ? 12 : 20, 30, 30, 0, 0, 30, 30); const d = document.createElement('div'); d.className = 'pt' + (u === UNITS[0] ? ' on' : '') + (u.team ? ' en' : ''); d.appendChild(c); team.appendChild(d); }
