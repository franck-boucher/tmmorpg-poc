// CLAMEUR — diorama HD-2D du Champ Muet : la franche, la Sape, un Fracas pétrifié au loin, l'anneau du Vœu.
// Tout est dessiné par le code (aucune image, aucune IA d'image dans le rendu).
import * as THREE from 'three';
import { ChunkWorld, SHADOW_ONLY, H, STEP, PS, ZONE, inZone, isPath, riverX, makeWater, makeHouse, makeBridge, makeFence, makeCrates, flameSheet, spriteMaterials, spriteGeo } from './world.js';
import { makeActorSheet, makeFracasSheet } from './actors.js';
import { makeGrid, moveRange } from './grid.js';
import { makeParticles } from './fx.js';
import { makeComposer } from './post.js';
import { T } from './textures.js';
import { makeVowRing, makeVerseRing, makeChevalDeFrise, makeStakes, makeWarHorn } from './p3.js';
import { makeGiant3D, makeNoiseRipples } from './giant.js';
const GIANT3D = new URLSearchParams(location.search).get('giant') !== 'sprite'; // v2 : géant en vraie 3D par défaut

const Q = new URLSearchParams(location.search);
const num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
let W = innerWidth, Hh = innerHeight;

// ---- rendu -------------------------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, num('dpr', 1)));
renderer.setSize(W, Hh);
renderer.shadowMap.enabled = Q.get('shadows') !== '0';
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = num('exposure', 1.22);
renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);

const FOG = GIANT3D ? 0xb4b9b6 : 0xd9b27c; // v2 : ciel couvert neutre (v1 : voile doré du Vacarme, abandonné)
const scene = new THREE.Scene();
scene.background = new THREE.Color(FOG);
scene.fog = new THREE.Fog(FOG, num('fogNear', 34), num('fogFar', 96));

// caméra : focale longue (angle étroit), perspective douce, vue plongeante en diagonale (comme une maquette)
const yaw = THREE.MathUtils.degToRad(num('yaw', 26)), pitch = THREE.MathUtils.degToRad(num('pitch', GIANT3D ? 18 : 22)), dist = num('dist', 42);
const camera = new THREE.PerspectiveCamera(num('fov', 20), W / Hh, 1, 300);
const target = new THREE.Vector3(num('tx', -3.5), 1.0, num('tz', -6.2));
function placeCamera() {
  camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(target);
}
placeCamera();

// ---- lumière : soleil de fin d'après-midi, ciel froid pour les ombres ---------------------------------
const hemi = new THREE.HemisphereLight(0x9fb6ff, 0x6a4a3a, num('hemi', 1.1));
scene.add(hemi);
const sun = new THREE.DirectionalLight(GIANT3D ? 0xffe6cc : 0xffc98c, num('sun', GIANT3D ? 2.7 : 3.0));
const sunDir = new THREE.Vector3(num('sx', -0.62), num('sy', 0.5), num('sz', 0.7)).normalize();
const sunYaw = Math.atan2(sunDir.x, sunDir.z); // orientation des doubles d'ombre
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 });
sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.025;
scene.add(sun, sun.target);
// lumière de remplissage froide, à l'opposé du soleil : les faces à l'ombre gardent leur modelé (bleu-violet)
const fill = new THREE.DirectionalLight(0x8a9cff, num('fill', 0.55));
fill.position.set(30, 18, -20); scene.add(fill);
function placeSun() { sun.target.position.copy(target); sun.position.copy(target).addScaledVector(sunDir, 45); sun.shadow.camera.updateProjectionMatrix(); }
placeSun();

// ---- monde ------------------------------------------------------------------------------------------
// au front, le village a été rasé : il ne reste qu'une maison au toit de cuivre, sur le côté ; le Fracas occupe le fond
const houses = [
  { x: 4.2, z: -10.6, w: 3.0, d: 2.4, wallH: 1.7, roofH: 1.2, roof: T.ROOF_B, seed: 8 },
];
const CAMP = { x: -8, z: 3 };
// emplacement du Fracas pétrifié : derrière la zone de combat, dans l'axe de la caméra ; on y dégage les arbres
const camDirH = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
const gPos = target.clone().addScaledVector(camDirH, -num('gd', GIANT3D ? 12 : 3.5));
if (GIANT3D) gPos.addScaledVector(new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), num('glat', 0)); // décalage latéral (à droite si positif)
const reserved = (x, z) => {
  if (isPath(x, z)) return true;
  for (const h of houses) if (Math.abs(x + 0.5 - h.x) < h.w / 2 + 0.8 && Math.abs(z + 0.5 - h.z) < h.d / 2 + 0.8) return true;
  if (Math.abs(x - CAMP.x) <= 1 && Math.abs(z - CAMP.z) <= 1) return true;
  if (Math.hypot(x + 0.5 - gPos.x, (z + 0.5 - gPos.z) * 0.8) < num('clear', 13)) return true; // champ de ruines autour du géant
  return false;
};
const world = new ChunkWorld(scene, yaw, reserved, num('radius', 2), sunYaw);
world.update(target.x, target.z);

let water = makeWater(Math.round(target.x), Math.round(target.z));
scene.add(water);

const smokeOrigins = [];
for (const h of houses) { const g = makeHouse(h); scene.add(g); smokeOrigins.push(g.userData.chimney); }
scene.add(makeBridge(2, Math.floor(riverX(3)) - 3, Math.floor(riverX(3)) + 3));
scene.add(makeFence([[-9.2, -8.2], [-8.2, -8.2], [-7.2, -8.2], [-6.2, -8.2], [-5.4, -8.2]]));
scene.add(makeCrates([[0.9, -8.6, 0.42, 0.3, 2], [1.5, -8.4, 0.36, 1.1, 1], [-8.6, 1.4, 0.34, 0.5, 1]]));

// lanternes du village
const lanterns = [];
for (const [x, z] of [[-2.3, -7.6], [1.2, -7.6], [7.0, 1.6]]) {
  const y = H(Math.floor(x), Math.floor(z)) * STEP;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.3, 0.1), new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 1 }));
  post.position.set(x, y + 0.65, z); post.castShadow = true; scene.add(post);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.22), new THREE.MeshStandardMaterial({ color: 0x2a1a10, emissive: 0xffb050, emissiveIntensity: 3.2 }));
  box.position.set(x, y + 1.38, z); scene.add(box);
  const L = new THREE.PointLight(0xffa850, 2.2, 5, 1.6); L.position.set(x, y + 1.3, z); scene.add(L); lanterns.push(L);
}

// feu de camp
const campY = H(CAMP.x, CAMP.z) * STEP;
{
  const wood = new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 1 });
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.7, 5), wood); l.rotation.set(Math.PI / 2, 0, (i * Math.PI) / 3); l.position.set(CAMP.x + 0.5, campY + 0.07, CAMP.z + 0.5); l.castShadow = true; scene.add(l); }
  const stone = new THREE.MeshStandardMaterial({ color: 0x6e6470, flatShading: true, roughness: 1 });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1, 0), stone); s.position.set(CAMP.x + 0.5 + Math.cos(a) * 0.42, campY + 0.05, CAMP.z + 0.5 + Math.sin(a) * 0.42); scene.add(s); }
}
const flame = flameSheet();
const flameMats = spriteMaterials(flame);
const flameMat = new THREE.MeshBasicMaterial({ map: flameMats.map, transparent: true, alphaTest: 0.4, color: new THREE.Color(3.2, 2.3, 1.6), side: THREE.DoubleSide, fog: false });
const flameMesh = new THREE.Mesh(spriteGeo(flame), flameMat);
flameMesh.position.set(CAMP.x + 0.5, campY + 0.02, CAMP.z + 0.5); flameMesh.rotation.y = yaw; flameMesh.scale.setScalar(1.15);
scene.add(flameMesh);
const fireLight = new THREE.PointLight(0xff8a3a, 7, 8, 1.5); fireLight.position.set(CAMP.x + 0.5, campY + 0.7, CAMP.z + 0.5); scene.add(fireLight);

// ---- unités : 4 héros, 3 monstres -------------------------------------------------------------------
const UNITS = [
  { kind: 'portePavois', x: -3, z: 1, team: 'A', name: 'Garance', role: 'Protecteur — Porte-Pavois' },
  { kind: 'sansBruit', x: 3, z: -3, team: 'A', name: 'Trois-Fois-Debout', role: 'Écho — Sans-Bruit' },
  { kind: 'fulminant', x: -5, z: -2, team: 'A', name: 'Noé', role: 'Distance — Fulminant' },
  { kind: 'accordeur', x: -5, z: 2, team: 'A', name: 'Sami', role: 'Soin — Accordeur' },
  { kind: 'gueulard', x: 2, z: -1, team: 'B' },
  { kind: 'chienSape', x: 1, z: 2, team: 'B' },
  { kind: 'chienSape', x: 0, z: 4, team: 'B' },
  { kind: 'banniere', x: -6, z: 0, team: 'X' },
];
const actors = [];
const blobGeo = new THREE.CircleGeometry(0.34, 16); blobGeo.rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: 0x1a0e18, transparent: true, opacity: 0.32, depthWrite: false });
UNITS.forEach((u, i) => {
  const sh = makeActorSheet(u.kind, u.v);
  const m = spriteMaterials(sh, { emissive: 3.5 });
  const mesh = new THREE.Mesh(spriteGeo(sh, PS), m.mat);
  const y = H(u.x, u.z) * STEP;
  mesh.position.set(u.x + 0.5, y, u.z + 0.5 + 0.05); mesh.rotation.y = yaw;
  mesh.castShadow = false; mesh.receiveShadow = false;
  scene.add(mesh);
  const caster = new THREE.Mesh(mesh.geometry, SHADOW_ONLY); caster.position.copy(mesh.position); caster.rotation.y = sunYaw;
  caster.castShadow = true; caster.customDepthMaterial = m.depth; scene.add(caster);
  const blob = new THREE.Mesh(blobGeo, blobMat); blob.position.set(u.x + 0.5, y + 0.01, u.z + 0.5); blob.scale.setScalar(u.kind === 'chienSape' ? 1.4 : u.kind === 'gueulard' ? 1.5 : u.kind === 'banniere' ? 0.4 : 1); scene.add(blob);
  actors.push({ ...u, mesh, mats: m, sheet: sh, phase: i * 0.37 });
});
// lumière portée par la mage (orbe) et la soigneuse (lanterne)
const orbLight = new THREE.PointLight(0x8ab8ff, 2.4, 4, 1.6);   // l'éclair du Fulminant
const lampLight = new THREE.PointLight(0xffc060, 1.6, 3.5, 1.6); // la note du diapason
{ const m = actors[2], s = actors[3]; orbLight.position.set(m.x + 0.5 + Math.cos(yaw) * 0.4, H(m.x, m.z) * STEP + 1.4, m.z + 0.5 - Math.sin(yaw) * 0.4); lampLight.position.set(s.x + 0.5 + Math.cos(yaw) * 0.55, H(s.x, s.z) * STEP + 1.0, s.z + 0.5 - Math.sin(yaw) * 0.55); scene.add(orbLight, lampLight); }

// curseur au-dessus de l'unité active
const cur = makeActorSheet('curseur');
const curM = spriteMaterials(cur);
const curMat = new THREE.MeshBasicMaterial({ map: curM.map, alphaTest: 0.5, color: new THREE.Color(1.6, 1.4, 1.0), side: THREE.DoubleSide, fog: false });
const cursor = new THREE.Mesh(spriteGeo(cur), curMat); cursor.rotation.y = yaw; scene.add(cursor);

// ---- grille tactique ----------------------------------------------------------------------------------
const occupied = new Set(UNITS.map(u => `${u.x},${u.z}`));
const walk = (x, z) => inZone(x, z) && H(x, z) > 0 && !occupied.has(`${x},${z}`) && !(Math.abs(x - CAMP.x) < 1 && Math.abs(z - CAMP.z) < 1) && !(x === CAMP.x && z === CAMP.z);
const hero = UNITS[0];
const range = moveRange(hero, num('move', 3), walk);
// télégraphes : les Chiens mordront Sami, le Gueulard soufflera un cône vers Garance et Noé
const TELE = new Set(['-2,1', '-3,2', '-5,2']);
for (const [x, z] of [[1, -1], [0, -2], [0, -1], [0, 0], [-1, -2], [-1, -1], [-1, 0]]) TELE.add(`${x},${z}`);
const STORM = (x, z) => x >= -1 && x <= 1 && z >= 2 && z <= 4; // Clameur « Le ciel répond » : orage de 3 x 3 cases
const target1 = UNITS[5];
const tiles = [];
for (let z = ZONE.z0; z <= ZONE.z1; z++) for (let x = ZONE.x0; x <= ZONE.x1; x++) {
  if (H(x, z) === 0 || (x === CAMP.x && z === CAMP.z)) continue;
  let state = 0;
  const k = `${x},${z}`;
  if (range.has(k) && range.get(k) > 0) state = 1;
  if (TELE.has(k)) state = 5;
  if (STORM(x, z)) state = 6;
  if (x === hero.x && z === hero.z) state = 4;
  tiles.push({ x, z, state });
}
const grid = makeGrid(tiles, [hero.x + 0.5, hero.z + 0.5]);
if (Q.get('grid') !== '0') scene.add(grid);

// ---- particules ------------------------------------------------------------------------------------------
const fx = [
  makeParticles({ kind: 'fireflies', count: 90, origin: [target.x - 2, 1.8, target.z + 1], area: [26, 2.4, 20], color: [3.0, 2.2, 0.8], size: 2.4 }), // poussière de Bruit dorée
  makeParticles({ kind: 'embers', count: 50, origin: [CAMP.x + 0.5, campY + 0.3, CAMP.z + 0.5], color: [4.0, 1.8, 0.6], size: 2.2 }),
  makeParticles({ kind: 'dust', count: 160, origin: [target.x, 2.6, target.z], area: [30, 3.5, 24], color: [0.9, 0.75, 0.5], size: 1.6 }),
  ...smokeOrigins.map(o => makeParticles({ kind: 'smoke', count: 26, origin: [o.x, o.y, o.z], color: [0.82, 0.78, 0.76], size: 5 })),
  ...[[-12, -6], [-9, -13], [8, -4]].map(([x, z]) => makeParticles({ kind: 'smoke', count: 30, origin: [x, H(x, z) * STEP + 0.2, z], color: [0.55, 0.5, 0.52], size: 6 })),
];
fx.forEach(p => scene.add(p));

// rais de lumière (faux volumétrique) : panneaux additifs alignés sur la direction du soleil
const shaftMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(1.0, 0.72, 0.42) }, uStr: { value: num('shafts', 0.08) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform float uTime; uniform vec3 uColor; uniform float uStr; varying vec2 vUv;
    void main(){ float a = smoothstep(0.0,0.35,vUv.x)*(1.0-smoothstep(0.65,1.0,vUv.x)) * smoothstep(0.0,0.25,vUv.y)*(1.0-smoothstep(0.4,1.0,vUv.y));
      a *= 0.75 + 0.25*sin(uTime*0.7 + vUv.y*3.0); gl_FragColor = vec4(uColor * a * uStr, 1.0); }`,
});
{
  const camDir = new THREE.Vector3().subVectors(camera.position, target).normalize();
  const up = sunDir.clone(), nrm = camDir.clone().addScaledVector(up, -camDir.dot(up)).normalize(), side = new THREE.Vector3().crossVectors(up, nrm);
  const basis = new THREE.Matrix4().makeBasis(side, up, nrm);
  for (const [x, z, w] of [[-9.5, -3, 1.6], [-7.2, -6.5, 1.1], [-11, 1.5, 2.0], [-5.5, -9, 1.3], [4.5, -5.5, 1.2], [-12, 6, 1.6]]) {
    const len = 9, pl = new THREE.Mesh(new THREE.PlaneGeometry(w, len), shaftMat);
    pl.quaternion.setFromRotationMatrix(basis);
    pl.position.set(x, H(Math.floor(x), Math.floor(z)) * STEP, z).addScaledVector(sunDir, len / 2);
    pl.renderOrder = 6; scene.add(pl);
  }
}

// ---- CLAMEUR : le Fracas pétrifié au fond, l'anneau du Vœu, l'onde d'un vers, la Sape -------------------
// Astuce de diorama : le géant est incliné vers l'arrière de l'angle de la caméra, pour se présenter de face
// comme un décor de fond de scène ; teinte et émissif « voile doré » simulent la distance.
const fracasSheet = makeFracasSheet();
const fracasM = spriteMaterials(fracasSheet, { emissive: num('gem', 2.6), normalScale: 0.6 });
const GS = num('gs', 1.06);
let giant, ripples = null;
if (GIANT3D) {
  // v2 : géant en volume, éclairé par le même soleil, qui projette son ombre ; tourné de 3/4 pour lire la trompe
  giant = makeGiant3D();
  giant.scale.setScalar(num('gs', 0.45));
  giant.rotation.y = yaw + num('grot', 0.9);
  giant.position.set(gPos.x, H(Math.floor(gPos.x), Math.floor(gPos.z)) * STEP - num('gsink', 0.2), gPos.z);
  scene.add(giant);
  giant.updateMatrixWorld(true);
  const mouth = giant.localToWorld(giant.userData.bellMouth.clone());
  ripples = makeNoiseRipples(4); ripples.position.set(mouth.x, H(Math.floor(mouth.x), Math.floor(mouth.z)) * STEP + 0.3, mouth.z); scene.add(ripples);
} else {
  giant = new THREE.Mesh(spriteGeo(fracasSheet), fracasM.mat);
  giant.scale.setScalar(GS);
  giant.rotation.order = 'YXZ'; giant.rotation.set(-THREE.MathUtils.degToRad(num('gtilt', 22)), yaw, 0);
  giant.position.set(gPos.x, H(Math.floor(gPos.x), Math.floor(gPos.z)) * STEP - num('gsink', 1.9), gPos.z);
  scene.add(giant);
}
const vow = makeVowRing(-2.5, 0.8, num('vowR', 7.4)); scene.add(vow);
const verse = makeVerseRing(UNITS[1].x + 0.5, UNITS[1].z + 0.5, H(UNITS[1].x, UNITS[1].z) * STEP + 0.5); scene.add(verse);
// la Sape : chevaux de frise le long de la tranchée, pieux, et un Porte-Voix au village
for (const [x, z, ry] of [[-0.5, -6.2, 1.57], [0.6, 5.6, 0.2], [-10.5, 4.5, 0.9], [-11, -2, 1.4], [4.6, 5.2, 0.6], [-6.5, 6.6, 0.1]]) scene.add(makeChevalDeFrise(x, z, ry));
scene.add(makeStakes([[-0.15, -5.4, 0.9, 0.5], [-0.2, -4.2, 0.7, -0.4], [-0.1, -3.1, 0.85, 0.6], [-0.2, -0.6, 0.8, -0.5], [-1.85, -4.8, 0.7, -0.6], [-1.9, -2.2, 0.75, 0.5], [-9.6, -6.4, 0.9, 0.3], [-9.9, 7.0, 0.8, -0.4], [3.8, -6.5, 0.9, 0.2]]));
scene.add(makeWarHorn(5.2, -9.3, 2.3, 1.15));
// nuage d'orage de la Clameur au-dessus des 3 x 3 cases
const cloudSheet = makeActorSheet('nuage');
const cloudM = spriteMaterials(cloudSheet, { emissive: 4.0 });
const cloud = new THREE.Mesh(spriteGeo(cloudSheet), cloudM.mat); cloud.position.set(0.5, H(0, 3) * STEP + 2.4, 3.5); cloud.rotation.y = yaw; cloud.scale.setScalar(0.62); scene.add(cloud);
const stormLight = new THREE.PointLight(0x9ac8ff, 3.5, 6, 1.5); stormLight.position.set(0.5, H(0, 3) * STEP + 1.6, 3.5); scene.add(stormLight);

// ---- post-traitement ------------------------------------------------------------------------------------
const post = makeComposer(renderer, scene, camera, W * renderer.getPixelRatio(), Hh * renderer.getPixelRatio(), {
  bloom: num('bloom', 0.6), blur: num('blur', 5), focusY: num('focus', 0.5), vignette: num('vig', 0), tilt: Q.get('tilt') !== '0',
});

// ---- interface -------------------------------------------------------------------------------------------
if (Q.get('hud') !== '0') buildHud(); else document.getElementById('hud').remove();
function buildHud() {
  const portrait = (u, s) => { const c = document.createElement('canvas'); const sh = actors.find(a => a.kind === u)?.sheet; c.width = sh.w * s; c.height = Math.round(sh.h * 0.55) * s; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(sh.albedo, 0, 4, sh.w, Math.round(sh.h * 0.55), 0, 0, c.width, c.height); return c; };
  const team = document.getElementById('team');
  for (const [i, k] of ['portePavois', 'sansBruit', 'fulminant', 'accordeur'].entries()) { const d = document.createElement('div'); d.className = 'pt' + (i === 0 ? ' on' : i === 1 ? ' done echo' : i === 2 ? ' done' : ''); d.append(portrait(k, 2)); team.append(d); }
  document.getElementById('card-portrait').append(portrait('portePavois', 4));
}

// ---- mode exploration : déplacement libre, chunks chargés à la volée ---------------------------------------
const explore = Q.get('explore') === '1';
const keys = new Set();
if (explore) {
  addEventListener('keydown', e => keys.add(e.key.toLowerCase()));
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
}

function resize() {
  W = innerWidth; Hh = innerHeight;
  renderer.setSize(W, Hh); camera.aspect = W / Hh; camera.updateProjectionMatrix();
  const pr = renderer.getPixelRatio(); post.composer.setSize(W, Hh);
  for (const p of post.tilt) p.uniforms.res.value.set(W * pr, Hh * pr);
}
addEventListener('resize', resize);

// ---- boucle ---------------------------------------------------------------------------------------------------
const clock = new THREE.Clock();
const fpsEl = document.getElementById('fps');
let frames = 0, lastFps = 0, fps = 0;
function frame() {
  const t = clock.getElapsedTime() + num('t', 0);
  const dt = Math.min(0.05, t - (frame.last ?? t)); frame.last = t;
  if (explore) {
    const sp = 8 * dt, f = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)), r = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    if (keys.has('z') || keys.has('w') || keys.has('arrowup')) target.addScaledVector(f, sp);
    if (keys.has('s') || keys.has('arrowdown')) target.addScaledVector(f, -sp);
    if (keys.has('d') || keys.has('arrowright')) target.addScaledVector(r, sp);
    if (keys.has('q') || keys.has('a') || keys.has('arrowleft')) target.addScaledVector(r, -sp);
    placeCamera(); placeSun();
    world.update(target.x, target.z);
    if (Math.hypot(target.x - water.position.x, target.z - water.position.z) > 30) { scene.remove(water); water = makeWater(Math.round(target.x), Math.round(target.z)); scene.add(water); }
  }
  for (const a of actors) {
    const f = Math.floor(t * 3.2 + a.phase * 4) % 4;
    for (const tx of [a.mats.map, a.mats.normalMap, a.mats.mat.emissiveMap]) if (tx) tx.offset.x = f / a.sheet.frames;
  }
  const ff = Math.floor(t * 9) % 4; flameMats.map.offset.x = ff / 4;
  fireLight.intensity = 6 + Math.sin(t * 13) * 0.8 + Math.sin(t * 7.3) * 0.6;
  lampLight.intensity = 1.7 + Math.sin(t * 11) * 0.2;
  const hy = H(hero.x, hero.z) * STEP;
  cursor.position.set(hero.x + 0.5, hy + 1.75 + Math.round(Math.abs(Math.sin(t * 3)) * 4) * PS, hero.z + 0.55);
  grid.material.uniforms.uTime.value = t; shaftMat.uniforms.uTime.value = t;
  vow.material.uniforms.uTime.value = t; verse.userData.tick(t); if (ripples) ripples.userData.tick(t);
  { const cf = Math.floor(t * 6) % 4; for (const tx of [cloudM.map, cloudM.normalMap, cloudM.mat.emissiveMap]) if (tx) tx.offset.x = cf / 4; stormLight.intensity = 2.5 + (cf % 2) * 2.5; }
  water.material.uniforms.uTime.value = t;
  for (const p of fx) p.material.uniforms.uTime.value = t;
  if (innerWidth !== W || innerHeight !== Hh) resize();
  renderer.info.reset();
  post.composer.render();
  frames++;
  if (t - lastFps > 1) { fps = frames / (t - lastFps); frames = 0; lastFps = t; if (fpsEl) fpsEl.textContent = `${fps >= 1 ? fps.toFixed(0) + ' i/s · ' : ''}${world.chunks.size} chunks · ${renderer.info.render.calls} appels de dessin`; }
  requestAnimationFrame(frame);
}
if (Q.get('bench')) {
  // banc d'essai : N images rendues d'affilée, synchronisées par une lecture de pixel (mesure le coût GPU réel)
  const gl = renderer.getContext(), px = new Uint8Array(4), N = num('bench', 60), res = [];
  for (let i = 0; i < 5; i++) post.composer.render();
  for (let i = 0; i < N; i++) { const t0 = performance.now(); post.composer.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); res.push(performance.now() - t0); }
  res.sort((a, b) => a - b);
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const out = { gpu: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?', size: `${W}x${Hh}@${renderer.getPixelRatio()}`, median_ms: +res[N >> 1].toFixed(2), p90_ms: +res[Math.floor(N * 0.9)].toFixed(2), calls_per_frame: Math.round(renderer.info.render.calls / (N + 5)), triangles_per_frame: Math.round(renderer.info.render.triangles / (N + 5)) };
  document.title = 'BENCH ' + JSON.stringify(out);
  const pre = document.createElement('pre'); pre.id = 'bench'; pre.textContent = JSON.stringify(out); document.body.append(pre);
} else frame();
window.__hd2d = { renderer, scene, camera, world };
