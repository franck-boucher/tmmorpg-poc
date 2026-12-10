// Diorama HD-2D, version OUBLIANCE : faubourg de Saint-Gris à l'heure grise, quartier en Brume à moitié rendu,
// lustre nacré en rotation de palette. Tout est dessiné par le code (aucune image, aucune génération IA dans le rendu).
import * as THREE from 'three';
import { ChunkWorld, SHADOW_ONLY, H, STEP, PS, ZONE, inZone, isPath, riverX, makeWater, makeHouse, makeBridge, makeFence, makeCrates, flameSheet, spriteMaterials, spriteGeo, makePress, makeVines } from './world.js';
import { makeActorSheet } from './actors.js';
import { makeGrid, moveRange, makeArrow } from './grid.js';
import { makeParticles } from './fx.js';
import { makeComposer } from './post.js';
import { T } from './textures.js';

const Q = new URLSearchParams(location.search);
const num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
let W = innerWidth, Hh = innerHeight;

// ---- LA BRUME : un quartier qui s'efface ---------------------------------------------------------------
// Désaturation + TRAMAGE calculés dans le monde (pas à l'écran) : la trame est accrochée aux murs et ne
// « grouille » pas quand la caméra bouge. On l'injecte dans le morceau de shader du brouillard de Three.js,
// donc tous les matériaux du décor, l'eau et les sprites la reçoivent sans rien changer d'autre. Coût : quelques
// instructions par pixel. Le taux de couleur du quartier est un simple paramètre (?brume=0 à 1).
const BRUME = num('brume', 1);
const f1 = v => (+v).toFixed(3);
THREE.ShaderChunk.fog_pars_vertex = 'varying vec3 vBrumeW;\n' + THREE.ShaderChunk.fog_pars_vertex;
THREE.ShaderChunk.fog_vertex = THREE.ShaderChunk.fog_vertex + '\nvBrumeW = (inverse(viewMatrix) * mvPosition).xyz;\n';
THREE.ShaderChunk.fog_pars_fragment = `varying vec3 vBrumeW;
float brH(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float brN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(brH(i),brH(i+vec2(1,0)),f.x), mix(brH(i+vec2(0,1)),brH(i+vec2(1,1)),f.x), f.y); }
float brBayer(vec2 q){ int x = int(mod(q.x,4.0)), y = int(mod(q.y,4.0)); float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[x + y*4] + 0.5) / 16.0; }
vec3 applyBrume(vec3 c){
  vec3 w = vBrumeW;
  float back = 1.0 - smoothstep(${f1(num('bz1', -10))}, ${f1(num('bz0', -5.5))}, w.z);      // le quartier, derrière le terrain de combat
  float side = 1.0 - smoothstep(${f1(num('bx1', -9))}, ${f1(num('bx0', 2))}, w.x);          // à gauche : effacé ; à droite : déjà « rendu »
  float base = back * mix(0.22, 1.0, side);
  base = max(base, (1.0 - smoothstep(-16.0, -12.0, w.x)) * (1.0 - smoothstep(4.0, 9.0, w.z))); // la Brume déborde à gauche
  float amt = smoothstep(0.22, 0.78, base + (brN(w.xz * 0.45) - 0.5) * 0.36) * ${f1(BRUME)};  // bord déchiqueté, mais nul hors du quartier
  // la trame suit la surface (sol, mur face au sud, mur face à l'est) : normale tirée des dérivées écran
  vec3 nn = abs(normalize(cross(dFdx(w), dFdy(w))));
  vec3 q = floor(w * 12.0);                                                                   // 12 points par unité
  vec2 uvq = nn.y > max(nn.x, nn.z) ? q.xz : (nn.z > nn.x ? q.xy : q.zy);
  float thr = brBayer(uvq);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float lv = clamp(l * 2.6, 0.0, 1.999);                                                      // trois tons tramés : la couleur est partie
  vec3 pale = lv + thr < 1.0 ? mix(vec3(0.40, 0.44, 0.50), vec3(0.68, 0.70, 0.73), step(thr, lv)) : mix(vec3(0.68, 0.70, 0.73), vec3(0.93, 0.93, 0.91), step(thr, lv - 1.0));
  return mix(c, pale, step(thr, amt));                                                        // transition tramée, pixel par pixel
}
` + THREE.ShaderChunk.fog_pars_fragment;
THREE.ShaderChunk.fog_fragment = 'gl_FragColor.rgb = applyBrume(gl_FragColor.rgb);\n' + THREE.ShaderChunk.fog_fragment;

// ---- LE LUSTRE : nacre en rotation de palette (5 marches qui tournent, technique des jeux 16 bits) ------------
const NACRE = [0xf4a8c8, 0xa8f0d6, 0xb0ccff, 0xf8e8b4, 0xe8d4ff].map(c => new THREE.Color(c));
const nacreAt = (t, k = 0) => NACRE[(Math.floor(t * 2.5) + k) % NACRE.length];

// ---- rendu -------------------------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, num('dpr', 1)));
renderer.setSize(W, Hh);
renderer.shadowMap.enabled = Q.get('shadows') !== '0';
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = num('exposure', 1.15);
renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);

const FOG = 0xb4bac2; // heure grise : ciel couvert, lumineux, gris-bleu ardoise
const scene = new THREE.Scene();
scene.background = new THREE.Color(FOG);
scene.fog = new THREE.Fog(FOG, num('fogNear', 36), num('fogFar', 96));

// caméra : focale longue (angle étroit), perspective douce, vue plongeante en diagonale (comme une maquette)
const yaw = THREE.MathUtils.degToRad(num('yaw', 24)), pitch = THREE.MathUtils.degToRad(num('pitch', 27)), dist = num('dist', 35);
const camera = new THREE.PerspectiveCamera(num('fov', 20), W / Hh, 1, 300);
const target = new THREE.Vector3(num('tx', -1.2), 1.0, num('tz', -4.6));
function placeCamera() {
  camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(target);
}
placeCamera();

// ---- lumière : heure grise. Ciel couvert lumineux (hémisphère fort), soleil voilé (ombres douces) --------
const hemi = new THREE.HemisphereLight(0xc4d0e0, 0x5e5044, num('hemi', 1.35));
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xf4e6d2, num('sun', 2.3));
const sunDir = new THREE.Vector3(num('sx', -0.62), num('sy', 0.5), num('sz', 0.7)).normalize();
const sunYaw = Math.atan2(sunDir.x, sunDir.z); // orientation des doubles d'ombre
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 });
sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.025;
scene.add(sun, sun.target);
// lumière de remplissage froide, à l'opposé du soleil : les faces à l'ombre gardent leur modelé (bleu-violet)
const fill = new THREE.DirectionalLight(0x9cb0cc, num('fill', 0.6));
fill.position.set(30, 18, -20); scene.add(fill);
function placeSun() { sun.target.position.copy(target); sun.position.copy(target).addScaledVector(sunDir, 45); sun.shadow.camera.updateProjectionMatrix(); }
placeSun();

// ---- monde ------------------------------------------------------------------------------------------
// maisons de ville : à gauche le quartier des Cuves (chandelle, en Brume), à droite la rue rendue (lustre)
const houses = [
  { x: -6.6, z: -10.2, w: 3, d: 2.4, wallH: 2.5, roofH: 1.2, roof: T.ROOF_B, seed: 3, light: 'candle' },
  { x: -10.0, z: -11.0, w: 2.6, d: 2.4, wallH: 2.2, roofH: 1.1, roof: T.ROOF_B, seed: 21, light: 'candle' },
  { x: 2.7, z: -10.6, w: 3.4, d: 2.6, wallH: 2.8, roofH: 1.3, roof: T.ROOF_B, seed: 8, light: 'nacre' },
  { x: 5.6, z: -12.4, w: 2.2, d: 2.4, wallH: 3.1, roofH: 1.3, roof: T.ROOF_B, seed: 17, light: 'nacre' },
  { x: -7.6, z: -15.0, w: 3.6, d: 2.8, wallH: 3.0, roofH: 1.4, roof: T.ROOF_B, seed: 13, light: 'candle' },
];
const PRESS = { x: num('px', -1.0), z: num('pz', -9.5), s: num('ps', 0.66) }; // le pressoir du quartier, au bout du chemin
const CAMP = { x: -8, z: 3 };
const VINE_AREA = (x, z) => (z >= 8 && z <= 13 && x >= -12 && x <= 3) || (x >= 11 && x <= 17 && z >= -8 && z <= 6);
const reserved = (x, z) => {
  if (isPath(x, z)) return true;
  for (const h of houses) if (Math.abs(x + 0.5 - h.x) < h.w / 2 + 0.8 && Math.abs(z + 0.5 - h.z) < h.d / 2 + 0.8) return true;
  if (Math.abs(x - CAMP.x) <= 1 && Math.abs(z - CAMP.z) <= 1) return true;
  if (Math.hypot(x + 0.5 - PRESS.x, z + 0.5 - PRESS.z) < 2.6) return true;
  if (VINE_AREA(x, z)) return true;
  return false;
};
const world = new ChunkWorld(scene, yaw, reserved, num('radius', 2), sunYaw);
world.update(target.x, target.z);

let water = makeWater(Math.round(target.x), Math.round(target.z));
scene.add(water);

const smokeOrigins = [];
for (const h of houses) { const g = makeHouse(h); scene.add(g); smokeOrigins.push(g.userData.chimney); }
const press = makePress(PRESS.x, PRESS.z, PRESS.s); scene.add(press);
// rangs de vigne d'automne devant la scène et sur l'autre rive
const vineRows = [];
for (let z = 8.5; z <= 12.5; z += 1.3) vineRows.push([-12, z, 3, z]);
for (let x = 11.5; x <= 16.5; x += 1.3) vineRows.push([x, -7.5, x, 5.5]);
scene.add(makeVines(vineRows));
scene.add(makeBridge(2, Math.floor(riverX(3)) - 3, Math.floor(riverX(3)) + 3));
scene.add(makeFence([[-9.2, -8.2], [-8.2, -8.2], [-7.2, -8.2], [-6.2, -8.2], [-5.4, -8.2]]));
scene.add(makeCrates([[0.9, -8.6, 0.42, 0.3, 2], [1.5, -8.4, 0.36, 1.1, 1], [-8.6, 1.4, 0.34, 0.5, 1]]));

// lanternes du village
const lanterns = [];
const lampMats = [];
for (const [x, z] of [[-2.3, -7.6], [1.2, -7.6], [4.4, -8.2], [7.0, 1.6]]) {
  const y = H(Math.floor(x), Math.floor(z)) * STEP;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.5, 0.09), new THREE.MeshStandardMaterial({ color: 0x2c3440, roughness: 0.7, metalness: 0.3 }));
  post.position.set(x, y + 0.75, z); post.castShadow = true; scene.add(post);
  const bm = new THREE.MeshStandardMaterial({ color: 0x2a2a30, emissive: 0xffffff, emissiveIntensity: 3.0 }); lampMats.push(bm);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.22), bm);
  box.position.set(x, y + 1.62, z); scene.add(box);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 4), new THREE.MeshStandardMaterial({ color: 0xa88642, roughness: 0.4, metalness: 0.6 })); cap.position.set(x, y + 1.85, z); cap.rotation.y = Math.PI / 4; scene.add(cap);
  const L = new THREE.PointLight(0xffffff, 2.4, 5.5, 1.6); L.position.set(x, y + 1.5, z); scene.add(L); lanterns.push(L);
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
  { kind: 'emaille', x: -3, z: 1, team: 'A', name: 'Agathe', role: 'Émaillée' },
  { kind: 'decouseur', x: -3, z: -3, team: 'A', name: 'Brasque', role: 'Découseur' },
  { kind: 'lustrier', x: -6, z: -1, team: 'A', name: 'Oriel', role: 'Lustrier' },
  { kind: 'ravaudeuse', x: -5, z: 2, team: 'A', name: 'Mireille', role: 'Ravaudeuse' },
  { kind: 'chien', v: 'a', x: 1, z: -1, team: 'B' },
  { kind: 'chien', v: 'b', x: 2, z: 1, team: 'B' },
  { kind: 'pleureuse', x: 0, z: 3, team: 'B' },
];
const actors = [];
const blobGeo = new THREE.CircleGeometry(0.34, 16); blobGeo.rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: 0x1a0e18, transparent: true, opacity: 0.32, depthWrite: false });
UNITS.forEach((u, i) => {
  const sh = makeActorSheet(u.kind, u.v);
  const m = spriteMaterials(sh, { emissive: u.kind === 'lustrier' ? 1.5 : u.kind === 'ravaudeuse' ? 1.2 : 2.2 });
  const mesh = new THREE.Mesh(spriteGeo(sh, PS), m.mat);
  const y = H(u.x, u.z) * STEP;
  mesh.position.set(u.x + 0.5, y, u.z + 0.5 + 0.05); mesh.rotation.y = yaw;
  mesh.castShadow = false; mesh.receiveShadow = false;
  scene.add(mesh);
  const caster = new THREE.Mesh(mesh.geometry, SHADOW_ONLY); caster.position.copy(mesh.position); caster.rotation.y = sunYaw;
  caster.castShadow = true; caster.customDepthMaterial = m.depth; scene.add(caster);
  const blob = new THREE.Mesh(blobGeo, blobMat); blob.position.set(u.x + 0.5, y + 0.01, u.z + 0.5); blob.scale.setScalar(u.kind === 'chien' ? 1.7 : u.kind === 'pleureuse' ? 1.3 : 1); scene.add(blob);
  actors.push({ ...u, mesh, mats: m, sheet: sh, phase: i * 0.37 });
});
// lumière portée par la mage (orbe) et la soigneuse (lanterne)
const orbLight = new THREE.PointLight(0xffffff, 2.2, 4, 1.6);   // lanterne de lustre du Lustrier
const lampLight = new THREE.PointLight(0xc8d8ff, 0.9, 2.5, 1.6); // bobine de fil de la Ravaudeuse
{ const m = actors[2], s = actors[3]; orbLight.position.set(m.x + 0.5 + Math.cos(yaw) * 0.5, H(m.x, m.z) * STEP + 0.4, m.z + 0.5 - Math.sin(yaw) * 0.5 + 0.2); lampLight.position.set(s.x + 0.5 - Math.cos(yaw) * 0.45, H(s.x, s.z) * STEP + 0.5, s.z + 0.5 + Math.sin(yaw) * 0.45 + 0.2); scene.add(orbLight, lampLight); }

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
const target1 = { x: 999, z: 999 }; // pas de sort ciblé : l'Émaillée prépare « Appel du frère » (provocation)
const TELE = { x: -4, z: 2 };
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
  if (Math.abs(x - TELE.x) + Math.abs(z - TELE.z) <= 1) state = 5; // la Complainte annoncée par la Pleureuse
  tiles.push({ x, z, state });
}
const grid = makeGrid(tiles, [hero.x + 0.5, hero.z + 0.5]);
if (Q.get('grid') !== '0') {
  scene.add(grid);
  // les deux chiens-de-cent-chiens ont annoncé qu'ils mordront le Lustrier
  const lu = UNITS[2];
  for (const d of [UNITS[4], UNITS[5]]) scene.add(makeArrow([d.x + 0.5, d.z + 0.5], [lu.x + 0.5, lu.z + 0.5]));
}

// ---- particules ------------------------------------------------------------------------------------------
const fx = [
  makeParticles({ kind: 'dust', count: 70, origin: [target.x, 2.2, target.z + 2], area: [30, 3.0, 22], color: [0.55, 0.24, 0.1], size: 2.2 }), // feuilles mortes qui dérivent
  makeParticles({ kind: 'embers', count: 50, origin: [CAMP.x + 0.5, campY + 0.3, CAMP.z + 0.5], color: [4.0, 1.8, 0.6], size: 2.2 }),
  makeParticles({ kind: 'dust', count: 90, origin: [target.x, 2.6, target.z], area: [30, 3.5, 24], color: [0.5, 0.5, 0.52], size: 1.6 }),
  makeParticles({ kind: 'smoke', count: 40, origin: [press.userData.vent.x, press.userData.vent.y, press.userData.vent.z], color: [0.98, 0.94, 1.0], size: 9 }), // vapeur nacrée du grand pressoir
  ...[[-9, 1.8, -9], [-5, 1.8, -12], [-12, 1.6, -4], [-4, 2.0, -9]].map(o => makeParticles({ kind: 'smoke', count: 18, origin: o, color: [0.94, 0.95, 0.96], size: 16 })), // nappes de Brume
  ...smokeOrigins.map(o => makeParticles({ kind: 'smoke', count: 26, origin: [o.x, o.y, o.z], color: [0.82, 0.78, 0.76], size: 5 })),
];
fx.forEach(p => scene.add(p));

// rais de lumière (faux volumétrique) : panneaux additifs alignés sur la direction du soleil
const shaftMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.9, 0.92, 1.0) }, uStr: { value: num('shafts', 0.06) } },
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
  bloom: num('bloom', 0.55), blur: num('blur', 5), focusY: num('focus', 0.5), vignette: num('vig', 0.26), tilt: Q.get('tilt') !== '0',
});

// ---- interface -------------------------------------------------------------------------------------------
if (Q.get('hud') !== '0') buildHud(); else document.getElementById('hud').remove();
function buildHud() {
  const portrait = (u, s) => { const c = document.createElement('canvas'); const sh = actors.find(a => a.kind === u)?.sheet; c.width = sh.w * s; c.height = Math.round(sh.h * 0.55) * s; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(sh.albedo, 0, 4, sh.w, Math.round(sh.h * 0.55), 0, 0, c.width, c.height); return c; };
  const team = document.getElementById('team');
  for (const [i, k] of ['emaille', 'decouseur', 'lustrier', 'ravaudeuse'].entries()) { const d = document.createElement('div'); d.className = 'pt' + (i === 0 ? ' on' : i === 2 ? ' done' : ''); d.append(portrait(k, 2)); team.append(d); }
  document.getElementById('card-portrait').append(portrait('emaille', 4));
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
  fireLight.intensity = 5 + Math.sin(t * 13) * 0.8 + Math.sin(t * 7.3) * 0.6;
  lampMats.forEach((m, i) => { m.emissive.copy(nacreAt(t, i)); lanterns[i].color.copy(nacreAt(t, i)); }); // rotation de palette du lustre
  orbLight.color.copy(nacreAt(t, 2));
  lampLight.intensity = 0.8 + Math.sin(t * 5) * 0.1;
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
