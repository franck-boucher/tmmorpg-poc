// Diorama HD-2D : assemblage de la scène, lumière, unités, boucle de rendu.
import * as THREE from 'three';
import { ChunkWorld, SHADOW_ONLY, H, STEP, PS, ZONE, inZone, isPath, riverX, makeWater, makeHull, makeMastLamp, makeWhite, makeBridge, makeFence, makeCrates, flameSheet, spriteMaterials, spriteGeo } from './world.js';
import { makeActorSheet } from './actors.js';
import { makeGrid, moveRange } from './grid.js';
import { makeParticles } from './fx.js';
import { makeComposer } from './post.js';
import { T } from './textures.js';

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
renderer.toneMappingExposure = num('exposure', 1.45);
renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);

const FOG = 0x24344c; // LISIÈRE : nuit froide, la brume prend la couleur du ciel
const scene = new THREE.Scene();
scene.background = new THREE.Color(FOG);
scene.fog = new THREE.Fog(FOG, num('fogNear', 36), num('fogFar', 84));

// caméra : focale longue (angle étroit), perspective douce, vue plongeante en diagonale (comme une maquette)
const yaw = THREE.MathUtils.degToRad(num('yaw', 26)), pitch = THREE.MathUtils.degToRad(num('pitch', 29)), dist = num('dist', 31);
const camera = new THREE.PerspectiveCamera(num('fov', 20), W / Hh, 1, 300);
const target = new THREE.Vector3(num('tx', -1.5), 1.0, num('tz', -3));
function placeCamera() {
  camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(target);
}
placeCamera();

// ---- lumière : nuit à lanternes. Lune froide pour les volumes, lanternes chaudes et Sève ambrée -----------
const hemi = new THREE.HemisphereLight(0x6a8cc8, 0x2c2638, num('hemi', 1.05));
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xa6c0ff, num('sun', 1.7)); // la lune
const sunDir = new THREE.Vector3(num('sx', -0.62), num('sy', 0.5), num('sz', 0.7)).normalize();
const sunYaw = Math.atan2(sunDir.x, sunDir.z); // orientation des doubles d'ombre
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 });
sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.025;
scene.add(sun, sun.target);
// lumière de remplissage froide, à l'opposé du soleil : les faces à l'ombre gardent leur modelé (bleu-violet)
const fill = new THREE.DirectionalLight(0x6a5aa8, num('fill', 0.35));
fill.position.set(30, 18, -20); scene.add(fill);
function placeSun() { sun.target.position.copy(target); sun.position.copy(target).addScaledVector(sunDir, 45); sun.shadow.camera.updateProjectionMatrix(); }
placeSun();

// ---- monde ------------------------------------------------------------------------------------------
// les « coques » du camp : navires retournés devenus maisons (w, d = emprise au sol, pour réserver les tuiles)
const houses = [
  { x: -6.5, z: -10.4, w: 3.2, d: 5.8, len: 3.8, r: 1.2, ry: Math.PI / 2 + 0.15, seed: 3 },
  { x: 2.4, z: -10.8, w: 3.2, d: 6.2, len: 4.2, r: 1.3, ry: Math.PI / 2 - 0.2, seed: 8 },
  { x: -2.6, z: -15.0, w: 6.4, d: 3.2, len: 4.6, r: 1.4, ry: 0.1, seed: 13 },
];
const CAMP = { x: -8, z: 3 };
const reserved = (x, z) => {
  if (isPath(x, z)) return true;
  for (const h of houses) if (Math.abs(x + 0.5 - h.x) < h.w / 2 + 0.8 && Math.abs(z + 0.5 - h.z) < h.d / 2 + 0.8) return true;
  if (Math.abs(x - CAMP.x) <= 1 && Math.abs(z - CAMP.z) <= 1) return true;
  return false;
};
const world = new ChunkWorld(scene, yaw, reserved, num('radius', 2), sunYaw);
world.update(target.x, target.z);

let water = makeWater(Math.round(target.x), Math.round(target.z));
scene.add(water);

const smokeOrigins = [];
for (const h of houses) { const g = makeHull(h); scene.add(g); }
scene.add(makeBridge(2, Math.floor(riverX(3)) - 3, Math.floor(riverX(3)) + 3));
scene.add(makeFence([[-9.2, -8.2], [-8.2, -8.2], [-7.2, -8.2], [-6.2, -8.2], [-5.4, -8.2]]));
scene.add(makeCrates([[0.9, -8.6, 0.42, 0.3, 2], [1.5, -8.4, 0.36, 1.1, 1], [-8.6, 1.4, 0.34, 0.5, 1]]));

// mâts-réverbères du camp, et le CERCLE DE LANTERNES planté autour du combat (l'image signature)
const lanterns = [];
for (const [x, z, ry] of [[-2.2, -7.6, 0.4], [1.4, -7.8, 2.6], [-8.4, -8.6, 0.2], [6.6, 1.4, 3.6]]) { const m = makeMastLamp(x, z, 2.6, ry); scene.add(m); lanterns.push(m.userData.light); }
for (const [x, z, ry] of num('ring', 1) ? [[-8.6, -4.4, 0.5], [-4.6, -6.4, 1.2], [1.6, -5.4, 2.4], [4.4, 0.6, 3.0], [2.6, 6.6, 3.9], [-4.2, 7.2, 4.6], [-9.4, 4.6, 5.6]] : []) { const m = makeMastLamp(x, z, 2.0, ry); scene.add(m); lanterns.push(m.userData.light); }

// le Blanc : la brume du pays inexploré, au fond du décor
// à gauche et au fond : la brume « mange » la forêt, le camp reste à droite, dans la lumière
const white = makeWhite(new THREE.Vector3(0, 0.5, 0), num('ww', 14), num('wh', 11));
white.rotation.y = yaw + 0.35; white.position.set(num('wx', -9), 0, num('wz', -11));
if (Q.get('white') !== '0') scene.add(white);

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
// la compagnie de l'exemple du dossier (§4.1) : Nora, Sam, Iban, Joss, contre un Resté et deux Ronge-Mèches
const UNITS = [
  { kind: 'palissadier', x: -3, z: 1, team: 'A', name: 'Nora', role: 'Palissadière' },
  { kind: 'vigie', x: -3, z: -3, team: 'A', name: 'Sam', role: 'Vigie' },
  { kind: 'saignepierre', x: -6, z: -1, team: 'A', name: 'Joss', role: 'Saigne-Pierre' },
  { kind: 'calfat', x: -6, z: 2, team: 'A', name: 'Iban', role: 'Calfat' },
  { kind: 'reste', x: 1, z: 1, team: 'B' },
  { kind: 'rongemeche', x: 0, z: -2, team: 'B', fly: 0.7 },
  { kind: 'rongemeche', x: 1, z: 4, team: 'B', fly: 0.55 },
];
const actors = [];
const blobGeo = new THREE.CircleGeometry(0.34, 16); blobGeo.rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: 0x1a0e18, transparent: true, opacity: 0.32, depthWrite: false });
UNITS.forEach((u, i) => {
  const sh = makeActorSheet(u.kind, u.v);
  const m = spriteMaterials(sh, { emissive: 3.5 });
  const mesh = new THREE.Mesh(spriteGeo(sh, PS), m.mat);
  const y = H(u.x, u.z) * STEP;
  mesh.position.set(u.x + 0.5, y + (u.fly || 0), u.z + 0.5 + 0.05); mesh.rotation.y = yaw;
  mesh.castShadow = false; mesh.receiveShadow = false;
  scene.add(mesh);
  const caster = new THREE.Mesh(mesh.geometry, SHADOW_ONLY); caster.position.copy(mesh.position); caster.rotation.y = sunYaw;
  caster.castShadow = true; caster.customDepthMaterial = m.depth; scene.add(caster);
  const blob = new THREE.Mesh(blobGeo, blobMat); blob.position.set(u.x + 0.5, y + 0.01, u.z + 0.5); blob.scale.setScalar(u.kind === 'reste' ? 1.8 : u.fly ? 0.7 : 1); scene.add(blob);
  if (u.kind === 'reste') { mesh.scale.setScalar(1.25); caster.scale.setScalar(1.25); }
  actors.push({ ...u, mesh, mats: m, sheet: sh, phase: i * 0.37 });
});
// lumières portées : la flamme de Sève de la Saigne-Pierre, le cœur d'ambre du Resté
const orbLight = new THREE.PointLight(0xffa040, 1.8, 3.5, 1.6);
const lampLight = new THREE.PointLight(0xff9a30, 2.4, 4.5, 1.6);
{ const m = actors[2], s = actors[4]; orbLight.position.set(m.x + 0.5 + Math.cos(yaw) * 0.45, H(m.x, m.z) * STEP + 0.7, m.z + 0.5 - Math.sin(yaw) * 0.45 + 0.3); lampLight.position.set(s.x + 0.5, H(s.x, s.z) * STEP + 1.3, s.z + 0.9); scene.add(orbLight, lampLight); }

// ANNONCES des monstres : une veine de lumière court au sol jusqu'à la case visée (dossier §4.1)
const telegraphs = new THREE.Group();
{
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.62, 0.2), transparent: true, opacity: 0.75, fog: false });
  const markMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 0.8, 0.25), transparent: true, opacity: 0.55, side: THREE.DoubleSide, fog: false });
  const lines = [[4, 3], [4, 2], [5, 1]]; // Resté -> Iban, Resté -> Joss, Ronge-Mèches -> Sam
  for (const [a, b] of lines) {
    const A = actors[a], B = actors[b];
    const pa = new THREE.Vector3(A.x + 0.5, H(A.x, A.z) * STEP + 0.04, A.z + 0.5), pb = new THREE.Vector3(B.x + 0.5, H(B.x, B.z) * STEP + 0.04, B.z + 0.5);
    const pts = []; const N = 40;
    for (let i = 0; i <= N; i++) { const t = i / N; const x = pa.x + (pb.x - pa.x) * t + Math.sin(t * 9 + a) * 0.08 * Math.sin(t * Math.PI), z = pa.z + (pb.z - pa.z) * t + Math.cos(t * 7 + b) * 0.08 * Math.sin(t * Math.PI); pts.push(new THREE.Vector3(x, H(Math.floor(x), Math.floor(z)) * STEP + 0.035, z)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.013, 4), mat); telegraphs.add(tube);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 4, 1), markMat); ring.rotation.x = -Math.PI / 2; ring.rotation.z = Math.PI / 4; ring.position.copy(pb).setY(pb.y + 0.01); telegraphs.add(ring);
  }
}
if (Q.get('tele') !== '0') scene.add(telegraphs);

// curseur au-dessus de l'unité active
const cur = makeActorSheet('curseur');
const curM = spriteMaterials(cur);
const curMat = new THREE.MeshBasicMaterial({ map: curM.map, alphaTest: 0.5, color: new THREE.Color(1.6, 1.4, 1.0), side: THREE.DoubleSide, fog: false });
const cursor = new THREE.Mesh(spriteGeo(cur), curMat); cursor.rotation.y = yaw; scene.add(cursor);

// ---- grille tactique ----------------------------------------------------------------------------------
const occupied = new Set(UNITS.map(u => `${u.x},${u.z}`));
const walk = (x, z) => inZone(x, z) && H(x, z) > 0 && !occupied.has(`${x},${z}`) && !(Math.abs(x - CAMP.x) < 1 && Math.abs(z - CAMP.z) < 1) && !(x === CAMP.x && z === CAMP.z);
const hero = UNITS[0];
const range = moveRange(hero, num('move', 4), walk);
const target1 = UNITS[4];
const tiles = [];
for (let z = ZONE.z0; z <= ZONE.z1; z++) for (let x = ZONE.x0; x <= ZONE.x1; x++) {
  if (H(x, z) === 0 || (x === CAMP.x && z === CAMP.z)) continue;
  let state = 0;
  const k = `${x},${z}`;
  if (range.has(k) && range.get(k) > 0) state = 1;
  const dT = Math.abs(x - target1.x) + Math.abs(z - target1.z);
  if (dT === 1) state = 2;
  if (dT === 0) state = 3;
  if (x === hero.x && z === hero.z) state = 4;
  tiles.push({ x, z, state });
}
const grid = makeGrid(tiles, [hero.x + 0.5, hero.z + 0.5]);
if (Q.get('grid') !== '0') scene.add(grid);

// ---- particules ------------------------------------------------------------------------------------------
const fx = [
  makeParticles({ kind: 'fireflies', count: 34, origin: [target.x - 2, 1.4, target.z + 1], area: [26, 2.0, 20], color: [0.9, 2.2, 1.7], size: 2.2 }),
  makeParticles({ kind: 'embers', count: 50, origin: [CAMP.x + 0.5, campY + 0.3, CAMP.z + 0.5], color: [4.0, 1.8, 0.6], size: 2.2 }),
  makeParticles({ kind: 'dust', count: 90, origin: [target.x - 4, 2.2, target.z - 8], area: [30, 3.0, 14], color: [0.45, 0.5, 0.58], size: 1.6 }),
  ...smokeOrigins.map(o => makeParticles({ kind: 'smoke', count: 26, origin: [o.x, o.y, o.z], color: [0.82, 0.78, 0.76], size: 5 })),
];
fx.forEach(p => scene.add(p));

// rais de lumière (faux volumétrique) : panneaux additifs alignés sur la direction du soleil
const shaftMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.55, 0.65, 1.0) }, uStr: { value: num('shafts', 0.04) } },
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

// ---- post-traitement ------------------------------------------------------------------------------------
const post = makeComposer(renderer, scene, camera, W * renderer.getPixelRatio(), Hh * renderer.getPixelRatio(), {
  bloom: num('bloom', 0.6), blur: num('blur', 6), focusY: num('focus', 0.46), vignette: num('vig', 0.26), tilt: Q.get('tilt') !== '0',
});

// ---- interface -------------------------------------------------------------------------------------------
if (Q.get('hud') !== '0') buildHud(); else document.getElementById('hud').remove();
function buildHud() {
  const portrait = (u, s) => { const c = document.createElement('canvas'); const sh = actors.find(a => a.kind === u)?.sheet; c.width = sh.w * s; c.height = Math.round(sh.h * 0.55) * s; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(sh.albedo, 0, 4, sh.w, Math.round(sh.h * 0.55), 0, 0, c.width, c.height); return c; };
  const team = document.getElementById('team');
  for (const [i, k] of ['palissadier', 'vigie', 'saignepierre', 'calfat'].entries()) { const d = document.createElement('div'); d.className = 'pt' + (i === 0 ? ' on' : i === 2 ? ' done' : ''); d.append(portrait(k, 2)); team.append(d); }
  document.getElementById('card-portrait').append(portrait('palissadier', 4));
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
  lampLight.intensity = 2.0 + Math.sin(t * 2.4) * 0.6; // le cœur du Resté bat
  lanterns.forEach((L, i) => { L.intensity = 3.0 + Math.sin(t * 9 + i * 1.7) * 0.25 + Math.sin(t * 5.3 + i) * 0.15; });
  white.userData.mat.uniforms.uTime.value = t;
  const hy = H(hero.x, hero.z) * STEP;
  cursor.position.set(hero.x + 0.5, hy + 1.75 + Math.round(Math.abs(Math.sin(t * 3)) * 4) * PS, hero.z + 0.55);
  grid.material.uniforms.uTime.value = t; shaftMat.uniforms.uTime.value = t;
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
