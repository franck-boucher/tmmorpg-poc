// Piste B : l'IA fournit la matière (textures, façades, objets, sprites), le code assemble.
// Tout ce qui est image vient de assets/propre/ (sorti de outils/nettoie.py). Ici : géométrie, lumière, grille, brume, post-traitement.
import * as THREE from 'three';
import { makeComposer } from './post.js';

const Q = new URLSearchParams(location.search);
const num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
let W = innerWidth, Hh = innerHeight;
const A = './assets/propre/';

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, num('dpr', 1)));
renderer.setSize(W, Hh);
renderer.shadowMap.enabled = Q.get('shadows') !== '0';
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = num('exposure', 1.45);
renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);
const MAXA = renderer.capabilities.getMaxAnisotropy();

const FOG = new THREE.Color(num('fogc', 0x9aa7b8));
const scene = new THREE.Scene();
scene.background = FOG.clone();
scene.fog = new THREE.Fog(FOG, num('fogNear', 41), num('fogFar', 78));

// ---- dimensions du monde ---------------------------------------------------------------------------
const TS = 1.25;            // côté d'une case
const PS = num('ps', 0.0185);   // taille d'un pixel de sprite, en unités monde
const H1 = 1.1;             // hauteur de la terrasse
const COLS = 8, ROWS = 6, UP = 2;                 // 8 x 6 cases, les 2 rangées du fond sont sur la terrasse
const X0 = -COLS * TS / 2, ZW = 1.5;              // ZW : position du mur de soutènement
const Z0 = ZW - UP * TS;                          // bord arrière de la grille
const STAIR = [3, 4];                             // colonnes de l'escalier (rangée 2)
const tileX = c => X0 + (c + 0.5) * TS, tileZ = r => Z0 + (r + 0.5) * TS;
const tileY = (c, r) => (r < UP ? H1 : (r === UP && STAIR.includes(c) ? H1 / 2 : 0));

// ---- caméra : focale étroite, plongée douce, de face --------------------------------------------------
const pitch = THREE.MathUtils.degToRad(num('pitch', 20)), yaw = THREE.MathUtils.degToRad(num('yaw', 12)), dist = num('dist', 36);
const camera = new THREE.PerspectiveCamera(num('fov', 18), W / Hh, 1, 400);
const target = new THREE.Vector3(num('tx', 1.0), num('ty', 2.9), num('tz', 1.7));
camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
camera.lookAt(target);

// ---- lumière : ciel couvert de fin de journée, réverbères chauds ----------------------------------------
scene.add(new THREE.HemisphereLight(0xbcc8dc, 0x6a5d55, num('hemi', 3.4)));
const sun = new THREE.DirectionalLight(0xe6e9f2, num('sun', 2.5));
const sunDir = new THREE.Vector3(num('sx', -0.55), num('sy', 0.75), num('sz', 0.6)).normalize();
sun.position.copy(target).addScaledVector(sunDir, 50); sun.target.position.copy(target);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 22, bottom: -16, near: 1, far: 110 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
scene.add(sun, sun.target);

// ---- chargement ------------------------------------------------------------------------------------------
const TL = new THREE.TextureLoader();
const load = (f, srgb = true) => new Promise((ok, ko) => TL.load(A + f, t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXA; ok(t); }, undefined, () => ko(new Error('image manquante : ' + f))));
const tile = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const img = f => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('image manquante : ' + f)); i.src = A + f; });

// variation à basse fréquence (casse la répétition des textures) + salissure, injectée dans le shader standard
function vary(mat, amp = 0.34, scale = 0.23) {
  mat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(position,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWP;
      float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x), mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ return vn(p)*0.55 + vn(p*2.3+7.1)*0.3 + vn(p*5.1+3.3)*0.15; }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 q = vWP.xz + vWP.y * vec2(0.37, 0.61); float n = fbm(q * ${scale.toFixed(3)});
        diffuseColor.rgb *= ${(1 - amp * 0.55).toFixed(3)} + ${amp.toFixed(3)} * n;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.82, 0.9, 0.78), smoothstep(0.55, 0.8, fbm(q * 0.6 + 11.0)) * 0.5); }`);
  };
  return mat;
}
// UV calculés depuis la position monde (les textures raccordables se suivent d'un objet à l'autre)
function worldUV(geo, s, m = new THREE.Matrix4()) {
  geo = geo.index ? geo.toNonIndexed() : geo; geo.applyMatrix4(m); geo.computeVertexNormals();
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = -p.getZ(i); } else if (az >= ax) { u = p.getX(i); v = p.getY(i); } else { u = p.getZ(i); v = p.getY(i); }
    uv[i * 2] = u / s; uv[i * 2 + 1] = v / s;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}
const boxAt = (w, h, d, x, y, z, s) => worldUV(new THREE.BoxGeometry(w, h, d), s, new THREE.Matrix4().makeTranslation(x, y + h / 2, z));
function add(geo, mat, cast = true, recv = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; scene.add(m); return m; }

// texture dessinée par le code : tache douce (ombres de contact, brume, fumée)
function blobTex(fn, w = 128, h = 128) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const d = x.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = fn(i / (w - 1), j / (h - 1)); const k = (j * w + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = Math.max(0, Math.min(1, a)) * 255; }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); return t;
}
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(1234);

async function build() {
  const names = ['pave', 'pierre', 'ardoise', 'terre'];
  const T = {};
  await Promise.all(names.flatMap(n => [load(`tex_${n}.jpg`).then(t => (T[n] = tile(t))), load(`tex_${n}_n.jpg`, false).then(t => (T[n + 'N'] = tile(t)))]));
  const meta = await (await fetch(A + 'meta.json')).json();
  const std = (n, o = {}) => vary(new THREE.MeshStandardMaterial({ map: T[n], normalMap: T[n + 'N'], normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.95, metalness: 0, ...o }), o.amp ?? 0.34);
  const M = { pave: std('pave', { color: 0xd8d2cc }), pierre: std('pierre', { color: 0xb9b4ad }), dalle: std('pierre', { color: 0xd6d0c6, amp: 0.2 }), terre: std('terre', { color: 0xbfb3a4 }) };

  // ---- sol en gradins --------------------------------------------------------------------------------------
  const plane = (x0, x1, z0, z1, y, s) => worldUV(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), s, new THREE.Matrix4().makeTranslation((x0 + x1) / 2, y, (z0 + z1) / 2));
  const XL = -26, XR = 26, ZB = -3.4, H2 = 2.4, ZB2 = -7.2;
  add(plane(XL, XR, ZW, 16, 0, 2.1), M.pave, false);                        // place basse
  add(plane(XL, XR, ZB, ZW, H1, 2.1), M.pave, false);                       // terrasse
  add(plane(XL, XR, ZB2, ZB, H2, 2.1), M.pave, false);                      // rue haute, derrière les maisons
  // terre et feuilles au premier plan et sur les côtés (plaque à bords fondus)
  const dirtA = blobTex((u, v) => { const e = Math.min(u, 1 - u, v, 1 - v) * 5; return Math.min(1, e) * (0.75 + 0.25 * Math.sin(u * 23) * Math.sin(v * 17)); });
  const dirtM = vary(new THREE.MeshStandardMaterial({ map: T.terre, normalMap: T.terreN, alphaMap: dirtA, transparent: true, roughness: 1, color: 0xd6cabb, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  for (const [x0, x1, z0, z1, y] of [[XL, XR, 7.3, 16, 0], [-14, -6.2, 1.9, 8.5, 0], [6.3, 14, 2.4, 8.5, 0], [-13, -7.2, -2.6, 1.0, H1]]) {
    const g = plane(x0, x1, z0, z1, y + 0.004, 2.6); const uv2 = g.attributes.uv.clone(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) uv2.setXY(i, (p.getX(i) - x0) / (x1 - x0), (p.getZ(i) - z0) / (z1 - z0));
    g.setAttribute('uv1', uv2); dirtM.alphaMap.channel = 1; add(g, dirtM, false);
  }
  // feuilles mortes et terre en taches irrégulières par-dessus les pavés (bruit dessiné par le code)
  const NG = 24, ng = Array.from({ length: NG * NG }, () => rnd());
  const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy); const g = (a, b) => ng[((b % NG + NG) % NG) * NG + ((a % NG + NG) % NG)]; return (g(xi, yi) * (1 - sx) + g(xi + 1, yi) * sx) * (1 - sy) + (g(xi, yi + 1) * (1 - sx) + g(xi + 1, yi + 1) * sx) * sy; };
  const litT = blobTex((u, v) => { const n = vnoise(u * 9, v * 9) * 0.6 + vnoise(u * 21 + 5, v * 21) * 0.4; return Math.min(0.85, Math.max(0, (n - 0.6) * 5)) * Math.min(1, Math.min(u, 1 - u, v, 1 - v) * 8); }, 256, 256);
  const litM = vary(new THREE.MeshStandardMaterial({ map: T.terre, normalMap: T.terreN, alphaMap: litT, transparent: true, roughness: 1, color: 0xd9cdbd, polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -1.5 })); litM.alphaMap.channel = 1;
  for (const [x0, x1, z0, z1, y] of [[-14, 14, ZW, 9.5, 0], [-14, 14, ZB, ZW, H1], [-14, 14, ZB2, ZB, H2]]) {
    const g = plane(x0, x1, z0, z1, y + 0.006, 2.2); const uv2 = g.attributes.uv.clone(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) uv2.setXY(i, (p.getX(i) - x0) / (x1 - x0), (p.getZ(i) - z0) / (z1 - z0) * 0.45 + y * 0.2);
    g.setAttribute('uv1', uv2); add(g, litM, false);
  }
  // murs de soutènement + couronnement
  const wallG = (x0, x1, y0, y1, z, s = 2.0) => worldUV(new THREE.PlaneGeometry(x1 - x0, y1 - y0), s, new THREE.Matrix4().makeTranslation((x0 + x1) / 2, (y0 + y1) / 2, z));
  const SX0 = X0 + STAIR[0] * TS, SX1 = SX0 + 2 * TS;
  add(wallG(XL, SX0, 0, H1, ZW), M.pierre); add(wallG(SX1, XR, 0, H1, ZW), M.pierre);
  add(wallG(XL, XR, H1, H2, ZB), M.pierre);
  for (const [x0, x1] of [[XL, SX0 - 0.02], [SX1 + 0.02, XR]]) add(boxAt(x1 - x0, 0.1, 0.34, (x0 + x1) / 2, H1 - 0.02, ZW - 0.06, 1.3), M.dalle);
  add(boxAt(XR - XL, 0.1, 0.3, 0, H2 - 0.02, ZB - 0.05, 1.3), M.dalle);
  // escalier : marches + limons inclinés + dés d'extrémité (pas de cubes nus)
  const NS = 5, sd = TS / NS, sh = H1 / NS;
  for (let i = 0; i < NS; i++) add(boxAt(2 * TS, H1 - sh * i, sd + 0.03, (SX0 + SX1) / 2, 0, ZW + sd * (i + 0.5), 1.6), M.dalle);
  const prof = new THREE.Shape([[0, 0], [0, H1 + 0.42], [0.12, H1 + 0.42], [TS + 0.1, 0.5], [TS + 0.1, 0]].map(p => new THREE.Vector2(p[0], p[1])));
  for (const x of [SX0 - 0.24, SX1]) {
    const g = new THREE.ExtrudeGeometry(prof, { depth: 0.24, bevelEnabled: false });
    add(worldUV(g, 1.5, new THREE.Matrix4().makeTranslation(x + 0.24, 0, ZW).multiply(new THREE.Matrix4().makeRotationY(-Math.PI / 2))), M.dalle);
    add(boxAt(0.36, 0.62, 0.36, x + 0.12, 0, ZW + TS + 0.26, 1.2), M.dalle); add(boxAt(0.46, 0.08, 0.46, x + 0.12, 0.62, ZW + TS + 0.26, 1.2), M.dalle);
    add(boxAt(0.36, 0.5, 0.36, x + 0.12, H1, ZW - 0.1, 1.2), M.dalle); add(boxAt(0.46, 0.08, 0.46, x + 0.12, H1 + 0.5, ZW - 0.1, 1.2), M.dalle);
  }
  // murets bas entre la place et les vignes
  for (const [x0, x1, z] of [[-15, -6.4, 7.35], [6.6, 15, 7.5]]) { add(boxAt(x1 - x0, 0.46, 0.42, (x0 + x1) / 2, 0, z, 1.1), M.pierre); add(boxAt(x1 - x0 + 0.06, 0.07, 0.5, (x0 + x1) / 2, 0.46, z, 1.3), M.dalle); }
  // ombres de contact (dégradés sombres au pied des murs)
  const aoT = blobTex((u, v) => (1 - v) ** 2.2 * 0.75, 4, 64);
  const aoM = new THREE.MeshBasicMaterial({ map: aoT, color: 0x0b0a10, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const ao = (x0, x1, z, y, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, d).rotateX(-Math.PI / 2), aoM); m.position.set((x0 + x1) / 2, y + 0.008, z + d / 2); m.renderOrder = 1; scene.add(m); };
  for (let i = 1; i < NS; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * TS, sd * 0.8).rotateX(-Math.PI / 2), aoM); m.position.set((SX0 + SX1) / 2, H1 - sh * i + 0.006, ZW + sd * i + sd * 0.4 + 0.015); m.renderOrder = 1; scene.add(m); }
  ao(-15, -6.4, 7.56, 0, 0.6); ao(6.6, 15, 7.71, 0, 0.6);
  ao(XL, SX0 - 0.24, ZW, 0, 1.1); ao(SX1 + 0.24, XR, ZW, 0, 1.1); ao(XL, XR, ZB, H1, 1.3);

  // ---- plans découpés : façades, objets ------------------------------------------------------------------
  const cut = {};
  async function cutMat(n) {
    if (cut[n]) return cut[n];
    const [map, nrm, em] = await Promise.all([load(n + '.png'), load(n + '_n.jpg', false), meta[n].emissive ? load(n + '_e.jpg', false) : null]);
    const mat = new THREE.MeshStandardMaterial({ map, normalMap: nrm, normalScale: new THREE.Vector2(1.5, 1.5), alphaTest: 0.5, roughness: 0.9, side: THREE.DoubleSide });
    if (em) { mat.emissiveMap = em; mat.emissive = new THREE.Color(1.0, 0.56, 0.2); mat.emissiveIntensity = num('emis', 3.2); }
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 });
    return (cut[n] = { mat, depth, ar: meta[n].w / meta[n].h });
  }
  async function card(n, x, y, z, h, o = {}) {
    const c = await cutMat(n); const w = h * c.ar;
    const g = new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0);
    let mat = c.mat; if (o.tint) { mat = c.mat.clone(); mat.color.set(o.tint); }
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); if (o.flip) m.scale.x = -1; if (o.bb) m.rotation.y = yaw;
    m.castShadow = o.cast !== false; m.receiveShadow = false; m.customDepthMaterial = c.depth; scene.add(m);
    if (o.ao !== false) { const s = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.05, o.aod ?? 0.9).rotateX(-Math.PI / 2), aoM); s.position.set(x, y + 0.01, z + (o.aod ?? 0.9) / 2); s.renderOrder = 1; scene.add(s); }
    return { m, w, h };
  }
  const HS = num('hs', 0.93);
  // rang 1 : sur la terrasse, juste derrière la zone de combat
  const row1 = [['maison_colombages', -5.4, 6.0], ['maison_pierre', -1.3, 6.3], ['taverne', 3.6, 4.7], ['maison_bleue', 7.6, 6.4]];
  // volume derrière chaque façade : murs latéraux en pierre teintée + pan de toit en ardoise (visibles dès que la caméra tourne un peu)
  const VOL = { maison_colombages: [0.9, 0.63, 0x9c8a70], maison_pierre: [0.9, 0.72, 0xb3aca0], taverne: [0.9, 0.5, 0x94806f], maison_bleue: [0.86, 0.6, 0x98a0aa], chapelle: [0.62, 0.42, 0xb3aca0], chai: [0.9, 0.55, 0xb3aca0] };
  const sideM = {}, roofM = vary(new THREE.MeshStandardMaterial({ map: T.ardoise, normalMap: T.ardoiseN, roughness: 0.8, color: 0xb9bcc6 }), 0.25);
  async function house(n, x, y, z, h, o = {}) {
    const c = await card(n, x, y, z, h, o); const [wf, ef, col] = VOL[n], D = o.depth ?? 2.3, w = c.w * wf;
    sideM[n] ??= std('pierre', { color: col });
    add(boxAt(w, h * ef, D, x, y, z - D / 2 - 0.03, 1.8), sideM[n], true, true);
    if (n === 'chapelle') return;                                                              // pignon + clocher : pas de pan de toit simple possible
    const rh = h * (1 - ef) * 0.66, rg = new THREE.BoxGeometry(w * 0.98, rh, D * 0.96); const p = rg.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setZ(i, p.getZ(i) * 0.2); p.setX(i, p.getX(i) * 0.5); }            // toit : boîte resserrée vers le faîte
    add(worldUV(rg, 1.4, new THREE.Matrix4().makeTranslation(x, y + h * ef + rh / 2, z - D / 2 - 0.03)), roofM, true, true);
  }
  for (const [n, x, h] of row1) await house(n, x, H1, ZB + 0.9, h * HS);
  // rang 2 : rue haute, plus loin, dans la brume
  for (const [n, x, h, o] of [['chapelle', -10.4, 5.6, {}], ['chai', 12.4, 4.4, {}], ['maison_colombages', -15.6, 5.4, { flip: true }], ['maison_pierre', 16.2, 5.6, { flip: true }]])
    await house(n, x, H2, ZB2 + 1.2, h, { ...o, ao: false, depth: 1.4 });
  // balustrades sur le mur de soutènement
  { const c = await cutMat('balustrade'), c2 = await cutMat('balustrade2'); const bh = 0.62, bw = bh * c.ar * 0.97; let k = 0;
    for (const [x0, x1] of [[XL, X0 - 0.05], [X0 + COLS * TS + 0.05, XR]]) { const n = Math.round((x1 - x0) / bw), w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) { const cc = (k++ % 3 === 1) ? c2 : c; const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.03, bh).translate(0, bh / 2, 0), cc.mat); m.position.set(x0 + w * (i + 0.5), H1 + 0.06, ZW - 0.08); m.castShadow = true; m.customDepthMaterial = cc.depth; scene.add(m); } }
    for (let x = XL; x < XR; x += bw) { const m = new THREE.Mesh(new THREE.PlaneGeometry(bw * 1.03, bh).translate(0, bh / 2, 0), c.mat); m.position.set(x + bw / 2, H2 + 0.06, ZB - 0.06); scene.add(m); } }
  // réverbères (image + vraie lumière ponctuelle)
  const lamps = [[-5.9, H1, 0.9], [5.9, H1, 0.9], [-8.2, 0, 5.2], [8.6, 0, 4.6], [1.2, H1, -1.9], [-9.5, H1, -2.2]];
  const haloT = blobTex((u, v) => Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) * 2) ** 2.4);
  for (const [x, y, z] of lamps) {
    const { h } = await card('reverbere', x, y, z, 3.3, { aod: 0.5, bb: true });
    const L = new THREE.PointLight(0xffa35a, num('lamp', 5.5), 9, 1.7); L.position.set(x, y + h * 0.8, z + 0.35); scene.add(L);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: haloT, color: 0xff9a50, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    halo.position.set(x, y + h * 0.84, z + 0.1); halo.rotation.y = yaw; halo.renderOrder = 5; scene.add(halo);
  }
  // petits objets
  const props = [
    ['tonneau', 2.2, H1, ZB + 1.45, 0.95], ['tonneau', 2.95, H1, ZB + 1.6, 0.85], ['caisses', 5.6, H1, ZB + 1.5, 1.0], ['tonneau', -3.6, H1, ZB + 1.4, 0.9],
    ['caisses', -7.2, 0, ZW + 0.75, 1.05], ['tonneau', -6.1, 0, ZW + 0.7, 0.95], ['tonneau', 6.2, 0, ZW + 0.65, 0.95], ['tonneau', 6.9, 0, ZW + 0.8, 0.85],
    ['charrette', 8.4, 0, 6.3, 1.5], ['caisses', 9.9, 0, 3.2, 1.0, { flip: true }],
    ['arbre', -8.6, H1, -1.6, 3.6], ['arbre', 10.6, H1, -0.6, 3.9, { flip: true }], ['arbre', -11.6, 0, 3.6, 3.4, { flip: true }], ['arbre', 12.2, 0, 7.4, 3.6],
    ['vigne_vierge', -7.6, 0.12, ZW + 0.03, 1.05, { ao: false, cast: false }], ['vigne_vierge', 3.6, 0.1, ZW + 0.03, 1.05, { ao: false, cast: false, flip: true }], ['vigne_vierge', 9.3, 0.15, ZW + 0.03, 1.0, { ao: false, cast: false }], ['vigne_vierge', -2.6, 0.12, ZW + 0.03, 0.95, { ao: false, cast: false, flip: true }],
    ['vigne_vierge', -11, H1 + 0.2, ZB + 0.03, 1.2, { ao: false, cast: false }], ['vigne_vierge', 10.2, H1 + 0.15, ZB + 0.03, 1.2, { ao: false, cast: false, flip: true }],
  ];
  // vignes au premier plan (floues, comme dans la cible) et sur les côtés
  for (let i = 0; i < 9; i++) props.push(['vigne', -11 + i * 2.75 + (rnd() - 0.5) * 0.5, 0, 8.4 + (rnd() - 0.5) * 0.4, 1.3 + rnd() * 0.2, { flip: rnd() > 0.5, aod: 0.5 }]);
  for (let i = 0; i < 8; i++) props.push(['vigne', -10 + i * 2.9 + (rnd() - 0.5) * 0.5, 0, 9.7, 1.5, { flip: rnd() > 0.5, aod: 0.5 }]);
  for (const z of [3.4, 5.4, 7.2]) { props.push(['vigne', -9.6 + rnd(), 0, z, 1.25, { flip: rnd() > 0.5, aod: 0.5 }]); props.push(['vigne', -12.4 + rnd(), 0, z + 0.4, 1.25, { aod: 0.5 }]); props.push(['vigne', 11.4 + rnd(), 0, z + 0.2, 1.25, { flip: true, aod: 0.5 }]); }
  const TINT = { vigne: 0xdcefc4, vigne_vierge: 0xd2e6bc, arbre: 0xe2f0cc };
  for (const [n, x, y, z, h, o] of props) await card(n, x, y, z, h, { bb: n !== 'vigne_vierge', tint: TINT[n], ...(o || {}) });

  // ---- fond : ciel et toits lointains (image), brume en plans (code) ------------------------------------------
  { const t = await load('fond.jpg'); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = 4; t.offset.x = 0.5; const m = new THREE.Mesh(new THREE.PlaneGeometry(132, 33 * 869 / 2048), new THREE.MeshBasicMaterial({ map: t, fog: false, depthWrite: false, color: num('skyc', 0xb9bec8) }));
    m.position.set(camera.position.x - Math.tan(yaw) * (camera.position.z + 60), num('by', -4.9), -60); m.rotation.y = yaw; m.renderOrder = -10; scene.add(m); scene.background = new THREE.Color(0x8e9bae); }
  const mistT = blobTex((u, v) => { const n = 0.5 + 0.5 * Math.sin(u * 9 + Math.sin(u * 23) * 0.7); return Math.max(0, 1 - Math.abs(v - 0.62) * 2.2) ** 1.6 * (0.7 + 0.3 * n) * Math.min(1, Math.min(u, 1 - u) * 6); }, 256, 64);
  for (const [z, y, h, op] of [[ZB2 + 2.4, H2 + 0.6, 6, 0.3], [ZB2 - 1.5, H2 + 1.0, 9, 0.55], [-30, -1, 16, 0.8]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(90, h), new THREE.MeshBasicMaterial({ map: mistT, color: 0xb9c3d1, transparent: true, opacity: op * num('mist', 1), depthWrite: false, fog: false }));
    m.position.set(0, y, z); m.renderOrder = 2; scene.add(m);
  }
  // fumée des cheminées
  const smokeT = blobTex((u, v) => Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) * 2) ** 1.5 * 0.9);
  const smokes = [];
  for (const [x, y, z] of [[-2.85, H1 + 5.75, ZB + 0.95], [4.62, H1 + 4.3, ZB + 0.95], [-4.75, H1 + 5.5, ZB + 0.95]]) for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: smokeT, color: 0xd5d8de, transparent: true, depthWrite: false, opacity: 0.3, fog: false }));
    m.userData = { x, y, z, k: i / 7 }; m.renderOrder = 3; scene.add(m); smokes.push(m);
  }
  // feuilles qui tombent
  const leafN = 140, lp = new Float32Array(leafN * 3), lc = new Float32Array(leafN * 3), lseed = [];
  for (let i = 0; i < leafN; i++) { lseed.push([rnd() * 30 - 15, rnd() * 7, rnd() * 16 - 4, rnd() * 6.28, 0.3 + rnd() * 0.5]); const c = new THREE.Color().setHSL(0.04 + rnd() * 0.06, 0.6, 0.3 + rnd() * 0.15); lc.set([c.r, c.g, c.b], i * 3); }
  const leafG = new THREE.BufferGeometry(); leafG.setAttribute('position', new THREE.BufferAttribute(lp, 3)); leafG.setAttribute('color', new THREE.BufferAttribute(lc, 3));
  const leaves = new THREE.Points(leafG, new THREE.PointsMaterial({ size: 0.09, vertexColors: true, sizeAttenuation: true })); scene.add(leaves);

  // ---- personnages : sprites pixel art éclairés par la scène ----------------------------------------------------
  const UNITS = [
    { k: 'gardien', c: 3, r: 4, team: 'A' }, { k: 'archere', c: 1, r: 5, team: 'A' }, { k: 'mage', c: 1, r: 3, team: 'A' }, { k: 'soigneuse', c: 0, r: 4, team: 'A' },
    { k: 'chevalier', c: 4, r: 1, team: 'B' }, { k: 'oublie1', c: 5, r: 3, team: 'B' }, { k: 'oublie2', c: 6, r: 1, team: 'B' },
  ];
  const up4 = (im, smooth) => { const c = document.createElement('canvas'); c.width = im.width * 4; c.height = im.height * 4; const x = c.getContext('2d'); x.imageSmoothingEnabled = !!smooth; x.drawImage(im, 0, 0, c.width, c.height); return c; };
  const blobM = new THREE.MeshBasicMaterial({ map: haloT, color: 0x08070c, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const actors = [];
  for (const u of UNITS) {
    const [im, ie] = await Promise.all([img(`sp_${u.k}.png`), img(`sp_${u.k}_e.png`)]); const nrm = await load(`sp_${u.k}_n.png`, false);
    const map = new THREE.CanvasTexture(up4(im)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = MAXA;   // agrandi x4 sans lissage puis filtré : pixels nets à toute échelle
    const mat = new THREE.MeshStandardMaterial({ map, normalMap: nrm, normalScale: new THREE.Vector2(0.8, 0.8), alphaTest: 0.5, roughness: 0.85, color: new THREE.Color(num('spc', 1.25), num('spc', 1.25), num('spc', 1.25)) });
    if (meta['sp_' + u.k].emissive) { mat.emissiveMap = new THREE.CanvasTexture(up4(ie)); mat.emissive = u.k === 'chevalier' ? new THREE.Color(0.45, 1.0, 0.95) : new THREE.Color(1, 0.6, 0.25); mat.emissiveIntensity = u.k === 'chevalier' ? 2.6 : 2.2; }
    const w = im.width * PS, h = im.height * PS, x = tileX(u.c), y = tileY(u.c, u.r), z = tileZ(u.r);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), mat); m.position.set(x, y, z + 0.1); m.rotation.y = yaw;
    m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 }); scene.add(m);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.1, 0.55).rotateX(-Math.PI / 2), blobM); b.position.set(x, y + 0.012, z + 0.12); b.renderOrder = 2; scene.add(b);
    actors.push({ ...u, m, h, y });
  }
  { const k = actors.find(a => a.k === 'chevalier'); const L = new THREE.PointLight(0x7fe8e0, 3.5, 4.5, 1.8); L.position.set(k.m.position.x + 0.5, k.y + 0.7, k.m.position.z + 0.5); scene.add(L);
    const s = actors.find(a => a.k === 'soigneuse'); const L2 = new THREE.PointLight(0xffa860, 3, 4, 1.8); L2.position.set(s.m.position.x + 0.5, s.y + 0.9, s.m.position.z + 0.4); scene.add(L2); }

  // ---- grille tactique discrète ----------------------------------------------------------------------------------
  const occ = new Set(UNITS.map(u => u.c + ',' + u.r)); const hero = UNITS[0], foe = UNITS[5];
  const pos = [], uv = [], st = [], idx = []; let v = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x0 = X0 + c * TS, x1 = x0 + TS, z0 = Z0 + r * TS, z1 = z0 + TS; const stair = r === UP && STAIR.includes(c);
    const yb = (stair ? H1 : tileY(c, r)) + 0.03, yf = (stair ? 0 : tileY(c, r)) + 0.03;
    pos.push(x0, yf, z1, x1, yf, z1, x1, yb, z0, x0, yb, z0); uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    const d = Math.abs(c - hero.c) + Math.abs(r - hero.r); let s = 0;
    if (d > 0 && d <= 3 && !occ.has(c + ',' + r) && r >= UP) s = 1;
    if (c === foe.c && r === foe.r) s = 2; if (c === hero.c && r === hero.r) s = 3;
    st.push(s, s, s, s); idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4;
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); gg.setAttribute('aS', new THREE.Float32BufferAttribute(st, 1)); gg.setIndex(idx);
  const gridM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { uT: { value: 0 } },
    vertexShader: 'attribute float aS; varying vec2 vUv; varying float vS; void main(){ vUv=uv; vS=aS; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform float uT; varying vec2 vUv; varying float vS;
      void main(){ vec2 d = min(vUv, 1.0 - vUv); float e = min(d.x, d.y);
        float line = 1.0 - smoothstep(0.012, 0.03, e); float corner = (1.0 - smoothstep(0.02, 0.05, e)) * step(max(d.x, d.y), 0.22);
        vec3 c = vec3(0.93, 0.9, 0.82); float a = line * 0.1 + corner * 0.22;
        if (vS > 0.5 && vS < 1.5) { c = vec3(0.55, 0.75, 0.95); a = 0.07 + line * 0.28 + corner * 0.3; }
        else if (vS > 1.5 && vS < 2.5) { c = vec3(0.95, 0.4, 0.3); a = 0.2 + 0.05 * sin(uT * 3.0) + line * 0.5 + corner * 0.4; }
        else if (vS > 2.5) { c = vec3(0.98, 0.84, 0.5); a = 0.14 + line * 0.5 + corner * 0.45; }
        gl_FragColor = vec4(c, a); }` });
  const grid = new THREE.Mesh(gg, gridM); grid.renderOrder = 3; if (Q.get('grid') !== '0') scene.add(grid);

  return { smokes, leaves, lseed, actors, gridM };
}

// ---- interface minimale ----------------------------------------------------------------------------------------
if (Q.get('hud') === '0') document.getElementById('hud').remove();
else { const o = document.getElementById('ordre');
  for (const [k, cls] of [['gardien', 'on'], ['chevalier', 'en'], ['archere', ''], ['oublie1', 'en'], ['mage', ''], ['soigneuse', ''], ['oublie2', 'en']]) { const d = document.createElement('div'); d.className = 'pt ' + cls; d.style.backgroundImage = `url(${A}sp_${k}.png)`; d.style.backgroundSize = 'auto 250%'; d.style.backgroundPosition = '50% 4%'; o.append(d); } }

const post = makeComposer(renderer, scene, camera, W * renderer.getPixelRatio(), Hh * renderer.getPixelRatio(), { bloom: num('bloom', 0.45), blur: num('blur', 4.5), focusY: num('focus', 0.42), vignette: num('vig', 0.18), tilt: Q.get('tilt') !== '0' });
post.bloom.threshold = num('bth', 0.82); post.bloom.radius = 0.7;
for (const p of post.tilt) { p.uniforms.band.value = num('band', 0.2); p.uniforms.falloff.value = 0.36; }
post.grade.uniforms.sat.value = num('sat', 0.96);

build().then(S => {
  const clock = new THREE.Clock();
  function update(t) {
    for (const m of S.smokes) { const d = m.userData, k = (d.k + t * 0.05) % 1; m.position.set(d.x + k * k * 2.2 + Math.sin(k * 9 + d.x) * 0.15, d.y + k * 3.4, d.z); m.scale.setScalar(0.5 + k * 2.2); m.material.opacity = 0.62 * (1 - k) * Math.min(1, k * 6); }
    const p = S.leaves.geometry.attributes.position;
    S.lseed.forEach((s, i) => { const y = 7 - ((s[1] + t * s[4]) % 7); p.setXYZ(i, s[0] + Math.sin(t * 0.8 + s[3]) * 0.5 + t * 0.2 % 3, y, s[2] + Math.cos(t * 0.6 + s[3]) * 0.3); }); p.needsUpdate = true;
    for (const [i, a] of S.actors.entries()) a.m.position.y = a.y + (Math.floor(t * 2.2 + i * 0.4) % 2) * PS;       // respiration : un pixel entier
    S.gridM.uniforms.uT.value = t;
  }
  if (Q.get('bench')) {
    const gl = renderer.getContext(), px = new Uint8Array(4), N = num('bench', 60), res = []; update(1);
    for (let i = 0; i < 5; i++) post.composer.render();
    renderer.info.reset();
    for (let i = 0; i < N; i++) { const t0 = performance.now(); post.composer.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); res.push(performance.now() - t0); }
    res.sort((a, b) => a - b); const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const out = { gpu: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?', taille: `${W}x${Hh}`, mediane_ms: +res[N >> 1].toFixed(2), p90_ms: +res[Math.floor(N * 0.9)].toFixed(2), appels: Math.round(renderer.info.render.calls / N), triangles: Math.round(renderer.info.render.triangles / N), textures: renderer.info.memory.textures };
    const pre = document.createElement('pre'); pre.id = 'bench'; pre.textContent = 'BENCH ' + JSON.stringify(out); pre.style.cssText = 'position:fixed;top:0;left:0;color:#fff;background:#000;z-index:9'; document.body.append(pre);
    return;
  }
  (function frame() { update(clock.getElapsedTime() + num('t', 3)); post.composer.render(); requestAnimationFrame(frame); })();
  document.body.dataset.pret = '1';
});
addEventListener('resize', () => { W = innerWidth; Hh = innerHeight; renderer.setSize(W, Hh); camera.aspect = W / Hh; camera.updateProjectionMatrix(); post.composer.setSize(W, Hh); for (const p of post.tilt) p.uniforms.res.value.set(W * renderer.getPixelRatio(), Hh * renderer.getPixelRatio()); });
