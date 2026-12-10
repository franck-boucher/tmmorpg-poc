// Monde : terrain en tuiles à hauteurs (comme l'éditeur de cases d'Octopath : 1 case = 1 m), découpé en
// chunks de 16 x 16 chargés autour de la caméra. Tout est déterministe : un serveur et un client qui
// connaissent la graine calculent le même monde.
import * as THREE from 'three';
import { fbm, hash2, clamp } from './rng.js';
import { tileAtlas, tileUV, macroUV, MACRO, T, treeSheet, tuftSheet, facadeTexture, repeatTexture } from './textures.js';
import { Painter, ramp, bake, hex } from './painter.js';

export const CHUNK = 16;
export const STEP = 0.5; // hauteur d'un niveau
export const PS = 1 / 24; // taille d'un pixel de sprite, en unités de monde
export const WATER_Y = 0.3;

// ---- géographie --------------------------------------------------------------------------------
export function riverX(z) { return 8 + 2.0 * Math.sin(z * 0.15 + 0.6) + 0.8 * Math.sin(z * 0.045 + 2.0); }
export const ZONE = { x0: -9, x1: 4, z0: -6, z1: 7 }; // zone de combat (grille tactique)
export const inZone = (x, z) => x >= ZONE.x0 && x <= ZONE.x1 && z >= ZONE.z0 && z <= ZONE.z1;
const inVillage = (x, z) => x >= -11 && x <= 6 && z >= -17 && z <= -7;

function plateau(x, z) {
  let h = 2;
  if (x >= -4 && x <= -2 && z >= -5 && z <= -1) h = 3; // crête : avantage de hauteur
  if (x >= -9 && x <= -8 && z >= -6 && z <= -4) h = 4; // piton rocheux
  if (x === -7 && z >= -6 && z <= -5) h = 3;
  if (x >= 0 && x <= 1 && z >= 4 && z <= 5) h = 3; // rocher
  if (x >= 3) h = Math.min(h, 1);
  if (z >= 6) h = Math.min(h, 1);
  return h;
}

const Hcache = new Map();
export function H(x, z) {
  const k = x * 100003 + z; const c = Hcache.get(k); if (c !== undefined) return c;
  const v = Hraw(x, z); Hcache.set(k, v); return v;
}
function Hraw(x, z) {
  const d = Math.abs(x + 0.5 - riverX(z + 0.5));
  if (d < 1.7) return 0;
  if (d < 2.8) return 1;
  if (inZone(x, z)) return plateau(x, z);
  if (inVillage(x, z)) return z < -13 ? 4 : 3;
  let h = Math.floor(fbm(x * 0.05, z * 0.05, 7) * 8) - 1;
  // les berges montent doucement
  h = Math.min(h, 1 + Math.floor((d - 2.8) / 1.6) + 1);
  // devant la caméra (z grand) : on garde bas pour ne pas masquer la scène
  if (z > 7 && z < 26 && x > -16 && x < 14) h = Math.min(h, 1 + Math.floor((z - 7) / 9));
  // derrière le village : collines
  if (z < -17) h = Math.max(h, 4 + Math.floor((-17 - z) / 5));
  // autour de la zone de combat : pas de falaise géante qui couperait la vue
  if (x >= -13 && x <= 7 && z >= -8 && z <= 8) h = Math.min(h, 3);
  return clamp(h, 1, 7);
}

function pathCenter(z) { return -1 + Math.round(Math.sin(z * 0.35) * 0.8); }
export function isPath(x, z) {
  if (z >= -17 && z <= 2) { const c = pathCenter(z); if (x === c || x === c + 1) return true; }
  if ((z === 2 || z === 3) && x >= -1 && x <= 9) return true;
  return false;
}

export function tileType(x, z, h) {
  if (h === 0) return T.BED;
  const d = Math.abs(x + 0.5 - riverX(z + 0.5));
  if (d < 2.8) return T.SAND;
  if (isPath(x, z)) return T.PATH;
  if (inVillage(x, z) && z >= -10 && z <= -7) return T.PLANK; // le quai de planches du camp
  const r = hash2(x, z, 3);
  const forest = fbm(x * 0.08, z * 0.08, 11);
  return forest > 0.6 ? T.GRASS3 : T.GRASS1;
}
// filons de Sève : quelques bandes du terrain, pas partout (bloom avare)
export function veinAt(x, z) { return fbm(x * 0.09 + 40, z * 0.09 - 13, 5) > 0.64; }
export const isGrass = t => t === T.GRASS1 || t === T.GRASS2 || t === T.GRASS3;

// ---- sprites partagés ----------------------------------------------------------------------------
function spriteTex(cv) {
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  return t;
}
export function spriteMaterials(sheet, opts = {}) {
  const map = spriteTex(sheet.albedo); map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = spriteTex(sheet.normal);
  if (sheet.frames > 1) for (const t of [map, normalMap]) { t.repeat.set(1 / sheet.frames, 1); }
  const mat = new THREE.MeshStandardMaterial({ map, normalMap, alphaTest: 0.5, side: THREE.DoubleSide, roughness: opts.roughness ?? 0.85, metalness: 0 });
  mat.normalScale.set(opts.normalScale ?? 0.9, opts.normalScale ?? 0.9);
  if (sheet.emissive) { const e = spriteTex(sheet.emissive); e.colorSpace = THREE.SRGBColorSpace; if (sheet.frames > 1) e.repeat.set(1 / sheet.frames, 1); mat.emissiveMap = e; mat.emissive = new THREE.Color(1, 1, 1); mat.emissiveIntensity = opts.emissive ?? 3.0; }
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
  return { mat, depth, map, normalMap };
}
export function spriteGeo(sheet, anchorY = 0) {
  const g = new THREE.PlaneGeometry(sheet.w * PS, sheet.h * PS);
  g.translate(0, (sheet.h * PS) / 2 - anchorY, 0);
  return g;
}

let SHARED = null;
function shared() {
  if (SHARED) return SHARED;
  const atlas = tileAtlas();
  const terrainMat = new THREE.MeshStandardMaterial({ map: atlas.tex, vertexColors: true, roughness: 0.95, metalness: 0, emissiveMap: atlas.em, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 2.6 });
  const trees = [[11, 0], [23, 0], [37, 1], [51, 0], [64, 2]].map(([s, k]) => { const sh = treeSheet(s, k); return { sh, ...spriteMaterials(sh, { normalScale: 0.8 }), geo: spriteGeo(sh, 2 * PS) }; });
  const tufts = [3, 5, 8, 13].map(s => { const sh = tuftSheet(s); const m = spriteMaterials(sh, { normalScale: 0.3 }); return { sh, ...m, geo: spriteGeo(sh) }; });
  // sapins low-poly à facettes (fond du décor)
  const pineGeo = new THREE.BufferGeometry();
  {
    const parts = [];
    const trunk = new THREE.CylinderGeometry(0.07, 0.1, 0.6, 5); trunk.translate(0, 0.3, 0); parts.push([trunk, 0]);
    for (const [y, r, h] of [[0.5, 0.75, 1.0], [1.05, 0.58, 0.9], [1.55, 0.4, 0.8]]) { const c = new THREE.ConeGeometry(r, h, 7); c.translate(0, y + h / 2, 0); parts.push([c, 1]); }
    const pos = [], col = [], nrm = [];
    for (const [g0, kind] of parts) {
      const g = g0.toNonIndexed(); g.computeVertexNormals();
      const p = g.attributes.position, n = g.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i)); nrm.push(n.getX(i), n.getY(i), n.getZ(i));
        const c = kind === 0 ? [0.25, 0.16, 0.1] : [0.11 + (i % 7) * 0.006, 0.24 + (i % 5) * 0.01, 0.17];
        col.push(...c);
      }
    }
    pineGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    pineGeo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    pineGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  }
  const pineMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 });
  const rockGeo = new THREE.DodecahedronGeometry(0.22, 0); rockGeo.scale(1, 0.6, 1);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8a7a76, flatShading: true, roughness: 1 });
  SHARED = { atlas, terrainMat, trees, tufts, pineGeo, pineMat, rockGeo, rockMat };
  return SHARED;
}

// ---- construction d'un chunk ---------------------------------------------------------------------
export function buildChunk(cx, cz, yaw, reserved, shadowYaw = yaw) {
  const S = shared();
  const group = new THREE.Group(); group.name = `chunk ${cx},${cz}`;
  const pos = [], uv = [], col = [], nrm = [], idx = [];
  let v = 0;
  const quad = (p, n, u, c) => { pos.push(...p); nrm.push(...n, ...n, ...n, ...n); uv.push(...u); col.push(...c); idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4; };
  const x0 = cx * CHUNK, z0 = cz * CHUNK;
  const treeLists = S.trees.map(() => []), tuftLists = S.tufts.map(() => []), pines = [], rocks = [];
  for (let z = z0; z < z0 + CHUNK; z++) for (let x = x0; x < x0 + CHUNK; x++) {
    const h = H(x, z), y = h * STEP, t = tileType(x, z, h);
    // occlusion ambiante aux coins : un voisin plus haut assombrit le coin
    const ao = (ox, oz) => { let k = 0; for (const [a, b] of [[ox - 1, oz - 1], [ox, oz - 1], [ox - 1, oz], [ox, oz]]) if (H(x + a, z + b) > h) k++; return k ? 0.62 + (2 - Math.min(2, k)) * 0.08 : 1; };
    const patch = 0.84 + 0.26 * fbm(x * 0.11, z * 0.11, 21);
    const tint = (a) => [patch * a, patch * a, patch * a * (t === T.SAND ? 0.98 : 1)];
    const [u0, v0, u1, v1] = isGrass(t) ? macroUV(t === T.GRASS3 ? MACRO.GRASS_DARK : MACRO.GRASS, x, z) : tileUV(t);
    const flip = !isGrass(t) && hash2(x, z, 5) < 0.5; // variation : miroir horizontal
    const U0 = flip ? u1 : u0, U1 = flip ? u0 : u1;
    quad([x, y, z + 1, x + 1, y, z + 1, x + 1, y, z, x, y, z], [0, 1, 0], [U0, v0, U1, v0, U1, v1, U0, v1],
      [...tint(ao(0, 1)), ...tint(ao(1, 1)), ...tint(ao(1, 0)), ...tint(ao(0, 0))]);
    // faces de falaise vers les voisins plus bas
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const h2 = H(x + dx, z + dz); if (h2 >= h) continue;
      for (let k = h2; k < h; k++) {
        const yb = k * STEP, yt = (k + 1) * STEP, top = k === h - 1;
        const hv = hash2(x * 3 + dx, z * 3 + dz + k, 4), veined = veinAt(x, z) && hash2(x + dx * 7, z + dz * 5 + k, 9) < 0.4; // la Sève affleure par endroits seulement
        let tt = t === T.SAND || t === T.BED ? T.SANDCLIFF : top && isGrass(t) ? (veined ? T.VEIN_LIP : T.CLIFF_LIP) : veined ? T.VEIN : hv < 0.5 ? T.CLIFF : T.CLIFF2;
        const half = tt === T.CLIFF_LIP || tt === T.VEIN_LIP ? 1 : k % 2;
        const [a0, b0, a1, b1] = tileUV(tt, 0, half ? 0.5 : 0, 1, half ? 1 : 0.5);
        const dark = 0.68 + 0.32 * ((k - h2 + 1) / (h - h2 + 0.0001)) ** 0.8, darkB = 0.68 + 0.32 * ((k - h2) / (h - h2 + 0.0001)) ** 0.8;
        const cT = [dark, dark * 0.97, dark * 0.95], cB = [darkB * 0.9, darkB * 0.86, darkB * 0.9];
        let p;
        if (dx === 1) p = [x + 1, yb, z + 1, x + 1, yb, z, x + 1, yt, z, x + 1, yt, z + 1];
        else if (dx === -1) p = [x, yb, z, x, yb, z + 1, x, yt, z + 1, x, yt, z];
        else if (dz === 1) p = [x, yb, z + 1, x + 1, yb, z + 1, x + 1, yt, z + 1, x, yt, z + 1];
        else p = [x + 1, yb, z, x, yb, z, x, yt, z, x + 1, yt, z];
        quad(p, [dx, 0, dz], [a0, b0, a1, b0, a1, b1, a0, b1], [...cB, ...cB, ...cT, ...cT]);
      }
    }
    // décor
    if (reserved(x, z)) continue;
    const r = hash2(x, z, 77), r2 = hash2(x, z, 78), r3 = hash2(x, z, 79);
    if (isGrass(t)) {
      const forest = fbm(x * 0.08, z * 0.08, 11);
      const zone = inZone(x, z), vil = inVillage(x, z);
      const pTree = zone ? 0 : vil ? 0.05 : forest > 0.58 ? 0.55 : 0.06;
      if (h >= 5 || z < -22) { if (r < 0.45) pines.push([x + 0.5 + (r2 - 0.5) * 0.5, y, z + 0.5 + (r3 - 0.5) * 0.5, 0.8 + r2 * 0.6]); }
      else if (r < pTree) { const k = r3 < 0.08 ? 4 : Math.floor(r2 * 4); treeLists[k].push([x + 0.5 + (r2 - 0.5) * 0.5, y, z + 0.5 + (r3 - 0.5) * 0.4, 0.85 + r * 0.6]); }
      const nt = zone ? (r2 < 0.35 ? 1 : 0) : Math.floor(r2 * 3.2);
      for (let i = 0; i < nt; i++) { const a = hash2(x, z, 100 + i), b = hash2(x, z, 200 + i); tuftLists[i % 4].push([x + 0.1 + a * 0.8, y, z + 0.1 + b * 0.8, 0.9 + a * 0.4]); }
    }
    if ((isGrass(t) || t === T.SAND) && !inZone(x, z) && r3 > 0.965) rocks.push([x + 0.5, y + 0.05, z + 0.5, 0.7 + r * 0.9, r2 * 6]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, S.terrainMat); mesh.receiveShadow = true; mesh.castShadow = true;
  group.add(mesh);

  // instanciation : un seul appel de dessin par type de décor et par chunk
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)), s = new THREE.Vector3(), p = new THREE.Vector3();
  const inst = (geo, mat, depth, list, shadow, rot = true, quat = q) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, y, z, sc, ry], i) => { p.set(x, y, z); s.set(sc, sc, sc); m4.compose(p, rot ? quat : new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry || 0, 0)), s); im.setMatrixAt(i, m4); });
    im.castShadow = shadow; im.receiveShadow = true; if (depth) im.customDepthMaterial = depth;
    group.add(im);
    return im;
  };
  // Astuce HD-2D : le sprite visible regarde la caméra, mais l'ombre est projetée par un double invisible
  // tourné vers le soleil (sinon un panneau vu de profil par le soleil ne projette qu'un trait).
  const qs = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, shadowYaw, 0));
  S.trees.forEach((tr, i) => { inst(tr.geo, tr.mat, tr.depth, treeLists[i], false); inst(tr.geo, SHADOW_ONLY, tr.depth, treeLists[i], true, true, qs); });
  S.tufts.forEach((tf, i) => inst(tf.geo, tf.mat, null, tuftLists[i], false));
  inst(S.pineGeo, S.pineMat, null, pines, true, false);
  inst(S.rockGeo, S.rockMat, null, rocks, true, false);
  return group;
}

// ---- gestionnaire de chunks (streaming) -------------------------------------------------------------
export const SHADOW_ONLY = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
export class ChunkWorld {
  constructor(scene, yaw, reserved, radius = 2, shadowYaw = yaw) { this.scene = scene; this.yaw = yaw; this.shadowYaw = shadowYaw; this.reserved = reserved; this.radius = radius; this.chunks = new Map(); this.loaded = 0; }
  update(tx, tz) {
    const ccx = Math.floor(tx / CHUNK), ccz = Math.floor(tz / CHUNK), R = this.radius;
    const want = new Set();
    for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) want.add(`${ccx + dx},${ccz + dz}`);
    for (const [k, g] of this.chunks) if (!want.has(k)) { this.scene.remove(g); g.traverse(o => { if (o.geometry && o.isMesh && !o.isInstancedMesh) o.geometry.dispose(); }); this.chunks.delete(k); }
    let built = 0;
    for (const k of want) if (!this.chunks.has(k)) {
      const [a, b] = k.split(',').map(Number);
      const g = buildChunk(a, b, this.yaw, this.reserved, this.shadowYaw); this.scene.add(g); this.chunks.set(k, g); built++; this.loaded++;
    }
    return built;
  }
}

// ---- eau : shader pixelisé (vagues en bandes, écume sur les berges, reflets qui déclenchent le bloom) --
export function makeWater(cxT, czT, size = 128) {
  const N = size, data = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) data[j * N + i] = H(cxT - N / 2 + i, czT - N / 2 + j) > 0 ? 255 : 0;
  // flou léger pour obtenir une distance à la rive
  const blur = (src) => { const out = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0, c = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= N || J >= N) continue; s += src[J * N + I]; c++; } out[j * N + i] = s / c; } return out; };
  const land = new THREE.DataTexture(blur(data), N, N, THREE.RedFormat, THREE.UnsignedByteType);
  land.magFilter = THREE.LinearFilter; land.minFilter = THREE.LinearFilter; land.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uTime: { value: 0 }, uLand: { value: null }, uOrigin: { value: new THREE.Vector2(cxT - N / 2, czT - N / 2) }, uSize: { value: N }, uSun: { value: new THREE.Color(1.0, 0.78, 0.5) } }]),
    vertexShader: `
      varying vec3 vW;
      #include <fog_pars_vertex>
      void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform float uTime; uniform sampler2D uLand; uniform vec2 uOrigin; uniform float uSize; uniform vec3 uSun;
      varying vec3 vW;
      #include <fog_pars_fragment>
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      void main(){
        vec2 p = floor(vW.xz*16.)/16.;                    // accrochage à la grille de pixels du monde
        float land = texture2D(uLand, (p - uOrigin + 0.5)/uSize).r;
        float t = floor(uTime*6.)/6.;                       // animation par paliers, comme du pixel art
        float w = n(p*vec2(1.2,3.0) + vec2(t*0.35, t*0.9)) * 0.65 + n(p*vec2(3.1,6.0) - vec2(t*0.5, t*0.2))*0.35;
        vec3 deep = vec3(0.035,0.12,0.17), mid = vec3(0.07,0.27,0.31), shallow = vec3(0.16,0.45,0.44);
        float sh = smoothstep(0.05, 0.55, land);
        vec3 c = mix(deep, mid, smoothstep(0.35,0.75,w));
        c = mix(c, shallow, sh*0.85);
        float band = step(0.74, fract(w*3.0 + p.y*0.15));
        c = mix(c, vec3(0.38,0.62,0.6), band*0.55*(1.-sh*0.5));
        float foam = step(0.5, land + (n(p*4.0 + t)*0.16 - 0.08));
        float wave = fract(t*0.25 + land*2.0);                       // vaguelette qui remonte vers la rive
        float line2 = step(0.30, land) * step(land, 0.40) * step(0.55, n(p*3.0 - t*0.5)) * step(0.5, wave);
        c = mix(c, vec3(0.86,0.92,0.86), foam*0.9);
        c = mix(c, vec3(0.6,0.8,0.78), line2*0.5);
        float sp = step(0.986, h(floor(p*1.0) + floor(uTime*3.0))) * step(0.6, w);
        c += uSun * sp * 2.6;                               // paillettes de soleil -> bloom
        c += uSun * 0.10 * smoothstep(0.55,0.9,w);
        gl_FragColor = vec4(c, mix(0.82, 0.95, foam));
        #include <fog_fragment>
      }`,
  });
  mat.uniforms.uLand.value = land;
  const geo = new THREE.PlaneGeometry(N, N); geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat); mesh.position.set(cxT, WATER_Y, czT); mesh.renderOrder = 2;
  return mesh;
}

// ---- maisons low-poly texturées pixel ---------------------------------------------------------------
export function makeHouse({ x, z, w = 3, d = 2.5, wallH = 1.8, roofH = 1.2, roof = T.ROOF, seed = 1, door = true }) {
  const g = new THREE.Group();
  const y0 = H(Math.floor(x), Math.floor(z)) * STEP;
  const front = facadeTexture(w, wallH, { seed, door, windows: Math.max(1, Math.round(w / 1.4)) });
  const back = facadeTexture(w, wallH, { seed: seed + 5, door: false, windows: 1 });
  const side = facadeTexture(d, wallH, { seed: seed + 9, door: false, windows: 1 });
  const mk = (tx) => new THREE.MeshStandardMaterial({ map: tx.map, normalMap: tx.normalMap, emissiveMap: tx.emissiveMap, emissive: tx.emissiveMap ? new THREE.Color(1, 0.85, 0.6) : new THREE.Color(0), emissiveIntensity: tx.emissiveMap ? 2.2 : 0, roughness: 0.95 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), [mk(side), mk(side), mk(side), mk(side), mk(front), mk(back)]);
  box.position.set(x, y0 + wallH / 2, z); box.castShadow = box.receiveShadow = true; g.add(box);
  // toit à deux pans (débord de 0.25)
  const o = 0.25, len = w + 2 * o, slope = Math.hypot(d / 2 + o, roofH);
  const rt = repeatTexture(roof, len, slope); const rmat = new THREE.MeshStandardMaterial({ map: rt, roughness: 0.9, side: THREE.DoubleSide });
  for (const sgn of [1, -1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, slope), rmat);
    const ang = Math.atan2(roofH, d / 2 + o);
    pl.position.set(x, y0 + wallH + roofH / 2 - 0.05, z + sgn * (d / 4 + o / 2));
    pl.rotation.set(-sgn * (Math.PI / 2 - ang), 0, 0); if (sgn < 0) pl.rotation.y = Math.PI;
    pl.castShadow = pl.receiveShadow = true; g.add(pl);
  }
  // pignons
  const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, roofH); tri.lineTo(-d / 2, 0);
  const gmat = new THREE.MeshStandardMaterial({ map: side.map, roughness: 0.95 });
  for (const sgn of [1, -1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), gmat); m.position.set(x + sgn * w / 2, y0 + wallH, z); m.rotation.y = sgn * Math.PI / 2; m.castShadow = true; g.add(m); }
  // cheminée
  const ch = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.9, 0.35), new THREE.MeshStandardMaterial({ map: repeatTexture(T.COBBLE, 0.7, 1.6), roughness: 1 }));
  ch.position.set(x + w * 0.28, y0 + wallH + roofH * 0.75, z - d * 0.15); ch.castShadow = true; g.add(ch);
  g.userData.chimney = new THREE.Vector3(x + w * 0.28, y0 + wallH + roofH * 0.75 + 0.5, z - d * 0.15);
  return g;
}


// ---- coque : navire retourné sur la grève, devenu maison (le kit modulaire de Carène) -----------------
export function makeHull({ x, z, len = 4.2, r = 1.25, ry = 0, seed = 1 }) {
  const g = new THREE.Group();
  const y0 = H(Math.floor(x), Math.floor(z)) * STEP;
  const plank = repeatTexture(T.PLANK, len * 1.2, 3);
  const wood = new THREE.MeshStandardMaterial({ map: plank, roughness: 0.92, side: THREE.DoubleSide });
  // carène : demi-cylindre ouvert, quille en l'air
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 14, 1, true, 0, Math.PI), wood);
  body.rotation.z = Math.PI / 2; body.scale.set(1, 1, 0.82); body.position.y = 0;
  // proue : demi-cône
  const bow = new THREE.Mesh(new THREE.ConeGeometry(r, 1.5, 14, 1, true, Math.PI, Math.PI), wood);
  bow.rotation.z = -Math.PI / 2; bow.scale.set(1, 1, 0.82); bow.position.x = len / 2 + 0.75;
  const keel = new THREE.Mesh(new THREE.BoxGeometry(len + 1.6, 0.14, 0.14), new THREE.MeshStandardMaterial({ color: 0x1a120e, roughness: 1 }));
  keel.position.set(0.5, r + 0.02, 0);
  // poupe : la façade, avec porte et hublot éclairé
  const fac = facadeHull(r, seed);
  const cg = new THREE.CircleGeometry(r, 14, 0, Math.PI);
  { const P = cg.attributes.position, U = cg.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) / r + 1) / 2, P.getY(i) / r); }
  const back = new THREE.Mesh(cg, fac);
  back.scale.set(0.82, 1, 1); back.rotation.y = -Math.PI / 2; back.position.x = -len / 2;
  const inner = new THREE.Group(); inner.add(body, bow, keel, back);
  inner.rotation.y = ry; inner.position.set(x, y0, z);
  inner.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.add(inner);
  // voile rapiécée tendue en auvent devant la porte
  const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1), new THREE.MeshStandardMaterial({ color: 0x5e584a, roughness: 1, side: THREE.DoubleSide }));
  const sp = new THREE.Vector3(-len / 2 - 0.55, 1.15, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
  sail.position.set(x + sp.x, y0 + sp.y, z + sp.z); sail.rotation.set(-0.35, ry - Math.PI / 2, 0, 'YXZ'); sail.castShadow = true; g.add(sail);
  g.userData.door = new THREE.Vector3(x, y0, z).add(new THREE.Vector3(-len / 2 - 0.3, 0.6, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry));
  return g;
}
function facadeHull(r, seed) {
  const W = Math.round(r * 2 * TILE_PX * 0.82), Hh = Math.round(r * TILE_PX);
  const p = new Painter(W, Hh), rr = mulberryLocal(seed);
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const row = Math.floor(y / 4); p.set(x, y, 0, y % 4 === 3 ? PLANKR[0] : (x + row * 5) % 13 === 0 ? PLANKR[1] : rr() < 0.1 ? PLANKR[3] : PLANKR[2]); }
  const dx = Math.floor(W / 2) - 4; // porte (en bas : y inversé sur le disque)
  p.rect(dx - 1, Hh - 15, 10, 15, PLANKR, 2, { cyl: 0 }); p.rect(dx, Hh - 14, 8, 14, ramp(0x140c08, 0x24160e, 0x34220e), 3, { cyl: 0.5 });
  p.px(dx + 6, Hh - 7, hex(0xc89a50), 4);
  // hublot rond, éclairé de l'intérieur
  const hx = Math.floor(W * 0.22), hy = Hh - 12;
  p.blob(hx, hy, 3.2, 3.2, ramp(0x3a2a18, 0x6a5030, 0x8a6a3a), 2);
  p.blob(hx, hy, 2.1, 2.1, ramp(0xd07a28, 0xffb048, 0xffe0a0), 3, { em: 1 });
  const sh = bake([p]);
  const mk = cv => { const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
  const map = mk(sh.albedo); map.colorSpace = THREE.SRGBColorSpace;
  const em = mk(sh.emissive); em.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: new THREE.Color(1, 0.9, 0.7), emissiveIntensity: 2.4, roughness: 0.95, side: THREE.DoubleSide });
}
const TILE_PX = 16;
const PLANKR = ramp(0x1a120e, 0x2e2018, 0x463024, 0x5e4430);
function mulberryLocal(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---- mât-réverbère : un mât de navire recyclé, lanterne pendue à la vergue -----------------------------
export function makeMastLamp(x, z, h = 2.6, ry = 0) {
  const g = new THREE.Group(); const y0 = H(Math.floor(x), Math.floor(z)) * STEP;
  const wood = new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 1 });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, h, 6), wood); mast.position.set(x, y0 + h / 2, z); mast.castShadow = true; g.add(mast);
  const yard = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), wood);
  const off = new THREE.Vector3(0.32, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
  yard.position.set(x + off.x, y0 + h - 0.15, z + off.z); yard.rotation.y = ry; yard.castShadow = true; g.add(yard);
  const lx = x + off.x * 2, lz = z + off.z * 2, ly = y0 + h - 0.55;
  const rope = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.3, 0.015), wood); rope.position.set(lx, ly + 0.25, lz); g.add(rope);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), new THREE.MeshStandardMaterial({ color: 0x2a1a10, emissive: 0xffa048, emissiveIntensity: 3.4 }));
  box.position.set(lx, ly, lz); g.add(box);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.1, 4), wood); cap.position.set(lx, ly + 0.18, lz); cap.rotation.y = Math.PI / 4; g.add(cap);
  const L = new THREE.PointLight(0xff9a48, 3.2, 6.5, 1.5); L.position.set(lx, ly - 0.05, lz); g.add(L);
  g.userData.light = L;
  return g;
}

// ---- le Blanc : la brume du pays inexploré, un mur de brouillard qui « respire » au bord du monde --------
export function makeWhite(center, radius = 30, height = 9) {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    uniforms: { uTime: { value: 0 }, uCol: { value: new THREE.Color(0.40, 0.47, 0.58) }, uGlow: { value: new THREE.Color(0.80, 0.82, 0.84) } },
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uCol; uniform vec3 uGlow; varying vec2 vUv; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      void main(){
        vec2 q = floor(vec2(vW.x + vW.z, vW.y) * 8.0) / 8.0;            // grille de pixels du monde
        float t = floor(uTime * 4.0) / 4.0;
        float m = n(q * 0.35 + vec2(t * 0.05, 0.0)) * 0.6 + n(q * 0.9 - vec2(t * 0.08, t * 0.02)) * 0.4;
        float m2 = n(q * 0.18 + vec2(-t * 0.03, 3.0));
        float ex = vUv.x + (m2 - 0.5) * 0.35, ey = vUv.y + (m - 0.5) * 0.25;  // bords déchiquetés par le bruit
        float a = smoothstep(0.0, 0.3, ey) * (1.0 - smoothstep(0.45, 0.95, ey));
        a *= smoothstep(0.02, 0.4, ex) * (1.0 - smoothstep(0.6, 0.98, ex));
        a *= 0.45 + 0.55 * m;
        a = floor(a * 7.0) / 7.0;                                          // paliers, comme une rampe de pixel art
        vec3 c = mix(uCol, uGlow, smoothstep(0.35, 0.85, m * 0.6 + m2 * 0.4 + ey * 0.2));
        gl_FragColor = vec4(c, a * 0.88);
      }`,
  });
  // trois couches décalées pour donner du volume
  for (const [k, off, sc] of [[0, 0, 1], [1, 2.5, 1.15], [2, 5, 1.3]]) {
    const geo = new THREE.PlaneGeometry(radius * 2.4 * sc, height * sc);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(center.x, center.y + height * sc * 0.42, center.z - off);
    m.renderOrder = 7 + k; g.add(m);
  }
  g.userData.mat = mat;
  return g;
}

// ---- petits accessoires ---------------------------------------------------------------------------
export function makeBridge(z, x0, x1) {
  const g = new THREE.Group();
  const len = x1 - x0, y = 0.62;
  const plank = repeatTexture(T.PLANK, len, 2);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 0.12, 2), new THREE.MeshStandardMaterial({ map: plank, roughness: 0.9 }));
  deck.position.set(x0 + len / 2, y, z + 1); deck.castShadow = deck.receiveShadow = true; g.add(deck);
  const wood = new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: 1 });
  for (let x = x0 + 0.3; x <= x1 - 0.2; x += 1.2) for (const zz of [z + 0.05, z + 1.95]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), wood); post.position.set(x, y + 0.1, zz); post.castShadow = true; g.add(post);
  }
  for (const zz of [z + 0.05, z + 1.95]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), wood); rail.position.set(x0 + len / 2, y + 0.5, zz); rail.castShadow = true; g.add(rail); }
  return g;
}

export function makeFence(points) {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: 0x6a4630, roughness: 1 });
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1]; const y = H(Math.floor(ax), Math.floor(az)) * STEP;
    const len = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bz - az, bx - ax);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.1), wood); post.position.set(ax, y + 0.27, az); post.castShadow = true; g.add(post);
    for (const hy of [0.22, 0.42]) { const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.05), wood); r.position.set((ax + bx) / 2, y + hy, (az + bz) / 2); r.rotation.y = -ang; r.castShadow = true; g.add(r); }
  }
  return g;
}

export function makeCrates(list) {
  const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ map: repeatTexture(T.PLANK, 1, 1), roughness: 0.9 });
  for (const [x, z, s, ry, stack] of list) {
    const y = H(Math.floor(x), Math.floor(z)) * STEP;
    for (let k = 0; k < (stack || 1); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), mat); b.position.set(x + k * 0.08, y + s / 2 + k * s, z); b.rotation.y = ry + k * 0.4; b.castShadow = b.receiveShadow = true; g.add(b); }
  }
  return g;
}

// flamme de feu de camp dessinée par le code (4 frames)
export function flameSheet() {
  const FL = ramp(0xa02a10, 0xe0601c, 0xffa83a, 0xffe08a, 0xfff8e0);
  const frames = [];
  for (let f = 0; f < 4; f++) {
    const p = new Painter(16, 20);
    const sway = [0, 1, 0, -1][f], hgt = [0, 1, 2, 1][f];
    p.poly([[2, 19], [14, 19], [12 + sway, 9 - hgt], [8 + sway, 1 - hgt], [4 + sway, 9 - hgt]], FL.slice(0, 3), 1, { dome: 0.4, em: 1 });
    p.poly([[5, 19], [11, 19], [10 + sway, 12 - hgt], [8 + sway, 6 - hgt], [6, 12 - hgt]], FL.slice(2, 4), 2, { dome: 0.3, em: 1 });
    p.poly([[7, 19], [10, 19], [9, 14 - hgt], [8, 11 - hgt]], [FL[4]], 3, { em: 1 });
    frames.push(p);
  }
  return bake(frames);
}
