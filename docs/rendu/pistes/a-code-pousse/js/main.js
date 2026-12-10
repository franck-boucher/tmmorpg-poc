// Assemblage : rendu, lumière d'automne couverte, unités, grille tactique, interface, boucle.
import * as THREE from 'three';
import { makeMaterials } from './tex.js';
import { buildWorld, cellPos, isStair, CELL, COLS, ROWS, TY } from './scene.js';
import { makeSheet, SW, SH, GY } from './actors.js';
import { makePost } from './post.js';
import { mulberry } from './rng.js';

const Q = new URLSearchParams(location.search), num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
let W = num('w', innerWidth), H = num('h', innerHeight); const t0 = performance.now();
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(num('dpr', 1)); renderer.setSize(W, H);
renderer.shadowMap.enabled = Q.get('shadows') !== '0'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);

const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8a96a2);
const yaw = THREE.MathUtils.degToRad(num('yaw', 22)), pitch = THREE.MathUtils.degToRad(num('pitch', 21)), dist = num('dist', 39);
const camera = new THREE.PerspectiveCamera(num('fov', 24), W / H, 2, 400);
const target = new THREE.Vector3(num('tx', -0.4), num('ty', 3.9), num('tz', -2.6));
camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist); camera.lookAt(target);
camera.updateMatrixWorld();

// ---- lumière : ciel couvert de fin de journée. Beaucoup de ciel froid, un soleil pâle et bas, des lampes chaudes ----
scene.add(new THREE.HemisphereLight(0xb6bfca, 0x6e5e4c, num('hemi', 2.7)));
const sun = new THREE.DirectionalLight(0xffdcb0, num('sun', 2.6));
const sunDir = new THREE.Vector3(num('sx', -0.55), num('sy', 0.7), num('sz', 0.46)).normalize(), sunYaw = Math.atan2(sunDir.x, sunDir.z);
sun.position.copy(target).addScaledVector(sunDir, 50); sun.target.position.copy(target); sun.castShadow = true; sun.shadow.mapSize.set(num('sm', 2048), num('sm', 2048));
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 110 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight(0x8fa4c8, num('fill', 0.45)); fill.position.set(30, 14, 10); scene.add(fill);

// ---- monde ----
const { M, ex } = makeMaterials();
const tTex = performance.now();
const world = buildWorld(M);
world.meshes.forEach(m => scene.add(m));
const tGeo = performance.now();

// lampes : une lumière ponctuelle par réverbère + un halo additif (la brume s'allume autour)
const glowMat = c => new THREE.SpriteMaterial({ map: ex.glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
const lamps = [];
for (const l of world.lights) {
  if (!l.noPost) { const L = new THREE.PointLight(0xffa85a, l.i * num('lampK', 0.45), l.d, 1.7); L.position.set(...l.p); scene.add(L); lamps.push(L); }
  for (const hp of l.heads || [l.p]) { const s = new THREE.Sprite(glowMat(new THREE.Color(1.0, 0.62, 0.3).multiplyScalar(l.noPost ? 0.4 : 0.6))); s.position.set(...hp); s.scale.setScalar(l.noPost ? 1.2 : 2.0); scene.add(s); }
}

// ---- unités ----
const PS = 1 / num('ppm', 30);
const UNITS = [
  { kind: 'gardien', c: 3, r: 3, team: 'A', name: 'Le Gardien' }, { kind: 'archere', c: 1, r: 1, team: 'A', name: "L'Archère" },
  { kind: 'mage', c: 2, r: 5, team: 'A', name: 'Le Mage' }, { kind: 'soigneuse', c: 0, r: 3, team: 'A', name: 'La Soigneuse' },
  { kind: 'oublie1', c: 5, r: 3, team: 'B', name: 'Oublié' }, { kind: 'oublie2', c: 6, r: 4, team: 'B', name: 'Oublié' },
  { kind: 'chevalier', c: 4, r: 1, team: 'B', name: 'Chevalier du Roi' },
];
const SHADOW_ONLY = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
const sprTex = (cv, srgb) => { const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t; };
const actors = [];
const geo = new THREE.PlaneGeometry(SW * PS, SH * PS); geo.translate(0, (SH / 2 - (SH - GY)) * PS, 0);
for (const u of UNITS) {
  const sh = makeSheet(u.kind, u.team === 'B'), map = sprTex(sh.albedo, true), nm = sprTex(sh.normal, false), em = sprTex(sh.emissive, true);
  for (const t of [map, nm, em]) t.repeat.set(1 / sh.frames, 1);
  const mat = new THREE.MeshStandardMaterial({ map, normalMap: nm, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: num('sprEm', 2.6), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.88, color: new THREE.Color().setScalar(num('sprK', 0.95)) });
  mat.normalScale.set(0.8, 0.8);
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
  const p = cellPos(u.c, u.r), mesh = new THREE.Mesh(geo, mat); mesh.position.set(p.x, p.y, p.z + 0.1); mesh.rotation.y = yaw; scene.add(mesh);
  const caster = new THREE.Mesh(geo, SHADOW_ONLY); caster.position.copy(mesh.position); caster.rotation.y = sunYaw; caster.castShadow = true; caster.customDepthMaterial = depth; scene.add(caster);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), M.blob); blob.rotation.x = -Math.PI / 2; blob.position.set(p.x, p.y + 0.03, p.z + 0.08); blob.renderOrder = 2; scene.add(blob);
  actors.push({ ...u, mesh, sh, texs: [map, nm, em], pos: p, phase: actors.length * 0.31 });
}
// lumières portées : éclat du bâton, lanterne de la soigneuse, lame du chevalier (Souvenir)
const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
const carry = (kind, dx, dy, color, power, d) => { const a = actors.find(q => q.kind === kind), L = new THREE.PointLight(color, power, d, 1.6); L.position.set(a.pos.x, a.pos.y + dy, a.pos.z + 0.35).addScaledVector(right, dx); scene.add(L); const s = new THREE.Sprite(glowMat(new THREE.Color(color).multiplyScalar(0.55))); s.position.copy(L.position); s.scale.setScalar(1.1); scene.add(s); return L; };
carry('mage', 0.38, 2.05, 0x9adfe8, 1.0, 3.5); carry('soigneuse', 0.5, 1.4, 0xffb060, 3.2, 4.5); const blade = carry('chevalier', -0.75, 1.0, 0xa8f0ee, 5, 5.5);

// ---- grille tactique : traits fins, discrets ; portée, cible, unité active ----
{
  const occ = new Set(UNITS.map(u => u.c + ',' + u.r)), obst = new Set(['1,2', '2,2', '6,2', '7,2']);
  const hero = UNITS[0], rangeOf = new Map([[hero.c + ',' + hero.r, 0]]), q = [[hero.c, hero.r]];
  while (q.length) { const [c, r] = q.shift(), d = rangeOf.get(c + ',' + r); if (d >= 3) continue; for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const C = c + dc, R = r + dr, k = C + ',' + R; if (C < 0 || R < 0 || C >= COLS || R >= ROWS || rangeOf.has(k) || occ.has(k) || obst.has(k)) continue; if ((r === 2 && R === 1 || r === 1 && R === 2) && !(c === 3 || c === 4)) continue; rangeOf.set(k, d + 1); q.push([C, R]); } }
  const tgt = UNITS[4], pos = [], uv = [], st = [], idx = []; let v = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (isStair(c, r)) continue;
    const p = cellPos(c, r), y = p.y + 0.03, h = CELL / 2, k = c + ',' + r;
    let s = 0; if (rangeOf.has(k) && rangeOf.get(k) > 0) s = 1; if (c === tgt.c && r === tgt.r) s = 3; if (c === hero.c && r === hero.r) s = 4;
    pos.push(p.x - h, y, p.z + h, p.x + h, y, p.z + h, p.x + h, y, p.z - h, p.x - h, y, p.z - h); uv.push(0, 0, 1, 0, 1, 1, 0, 1); st.push(s, s, s, s); idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(st, 1)); g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: `attribute float aS; varying vec2 vUv; varying float vS; void main(){ vUv = uv; vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 vUv; varying float vS;
      void main(){
        vec2 e2 = min(vUv, 1.0 - vUv); float e = min(e2.x, e2.y), fw = fwidth(vUv.x) + fwidth(vUv.y);
        float line = 1.0 - smoothstep(0.010, 0.010 + fw, e);
        float inner = (1.0 - smoothstep(0.05, 0.05 + fw, e)) * (1.0 - line);
        float corner = step(max(e2.x, e2.y), 0.26) * (1.0 - smoothstep(0.045, 0.045 + fw, e));
        float band = 1.0 - smoothstep(0.026, 0.026 + fw, e);
        vec3 c = mix(vec3(0.07, 0.05, 0.05), vec3(1.0, 0.92, 0.74), smoothstep(0.008, 0.016, e)); float a = band * mix(0.6, 0.3, smoothstep(0.008, 0.016, e));
        if (vS > 0.5 && vS < 1.5) { c = vec3(0.36, 0.68, 1.0); a = 0.10 + line * 0.75 + inner * 0.2; }
        else if (vS > 2.5 && vS < 3.5) { c = vec3(1.0, 0.36, 0.22); a = 0.26 + line * 0.5 + corner * 0.6; }
        else if (vS > 3.5) { c = vec3(1.0, 0.82, 0.42); a = 0.16 + corner * 0.8 + line * 0.4; }
        gl_FragColor = vec4(c * 1.3, a);
      }` });
  const grid = new THREE.Mesh(g, mat); grid.renderOrder = 1; if (Q.get('grid') !== '0') scene.add(grid);
}

// ---- particules : feuilles qui tombent, fumée des cheminées ----
const leaves = [];
{
  const r = mulberry(5), lm = new THREE.MeshBasicMaterial({ map: ex.leafTex, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xd8c0a8 });
  for (let i = 0; i < 34; i++) { const g = new THREE.PlaneGeometry(0.11, 0.11), k = Math.floor(r() * 2), u = g.attributes.uv; const cx = k / 4 + 0.08 + r() * 0.08, cy = 0.35 + r() * 0.3, s = 0.022; u.setXY(0, cx, cy + s * 4); u.setXY(1, cx + s, cy + s * 4); u.setXY(2, cx, cy); u.setXY(3, cx + s, cy); const m = new THREE.Mesh(g, lm); m.userData = { x: -9 + r() * 20, z: -8 + r() * 14, y: r() * 7, v: 0.35 + r() * 0.5, ph: r() * 6.28 }; scene.add(m); leaves.push(m); }
}
const smokes = [];
{ const sm = new THREE.SpriteMaterial({ map: ex.glow, color: 0x9aa2aa, transparent: true, opacity: 0.5, depthWrite: false });
  for (const o of world.smoke) for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(sm.clone()); s.userData = { o, ph: i / 7 }; scene.add(s); smokes.push(s); } }

// ---- post-traitement ----
let post;
const mkPost = () => {
  post = makePost(renderer, W, H, { noise: ex.noise, dof: Q.get('dof') !== '0', bloom: num('bloom', 0.42), exposure: num('exposure', 1.12), vig: num('vig', 0.3), blur: num('blur', 9), dens: num('dens', 0.048), y0: num('y0', -8.5), fogLo: 0x76859a, fogHi: 0xb4c0cc, con: num('con', 0.55), sat: num('sat', 0.94), dist: num('fogd', 0.012), nearS: num('nearS', 3.5), nearR: num('nearR', 5), msaa: num('msaa', 4), ao: num('ao', 0.6), fov: camera.fov });
  post.fog.uniforms.uNear.value = camera.near; post.fog.uniforms.uFar.value = camera.far;
  post.fog.uniforms.uFocus.value = camera.position.distanceTo(new THREE.Vector3(0, 0.8, -1));
};
mkPost();
// la fenêtre change de taille (ou le navigateur corrige sa taille après le chargement) : on refait les tampons
addEventListener('resize', () => { if (Q.has('w')) return; W = innerWidth; H = innerHeight; renderer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix(); mkPost(); });

// ---- interface ----
const hud = document.getElementById('hud');
if (Q.get('hud') === '0') hud.style.display = 'none';
else {
  const order = [0, 4, 1, 6, 2, 5, 3], bar = document.getElementById('order');
  order.forEach((ix, n) => { const a = actors[ix], c = document.createElement('canvas'); c.width = 30; c.height = 30; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; const flipped = a.team === 'B', sx = a.kind.startsWith('oublie') ? (flipped ? 6 : 28) : (flipped ? 20 : 14), sy = a.kind.startsWith('oublie') ? 16 : 5; x.drawImage(a.sh.albedo1, sx, sy, 30, 30, 0, 0, 30, 30); const d = document.createElement('div'); d.className = 'pt ' + (a.team === 'B' ? 'foe' : 'ally') + (n === 0 ? ' on' : ''); d.appendChild(c); bar.appendChild(d); });
}

// ---- boucle ----
const bench = num('bench', 0), times = []; let frame = 0;
const fpsEl = document.getElementById('fps');
function tick(now) {
  const t = now / 1000;
  for (const a of actors) { const f = Math.floor(t * 3 + a.phase * 4) % 4; for (const x of a.texs) x.offset.x = f / 4; }
  lamps.forEach((L, i) => { L.userData.b = L.userData.b || L.intensity; L.intensity = L.userData.b * (0.94 + 0.06 * Math.sin(t * 9 + i * 2.1) * Math.sin(t * 3.3 + i)); });
  blade.intensity = 5 + Math.sin(t * 2.2) * 1.2;
  for (const m of leaves) { const u = m.userData, yy = 7 - ((u.y + t * u.v) % 7); m.position.set(u.x + Math.sin(t * 0.8 + u.ph) * 0.5 + t * 0.15 % 3, yy, u.z + Math.cos(t * 0.6 + u.ph) * 0.3); m.rotation.set(t * 1.3 + u.ph, t * 0.9 + u.ph, u.ph); }
  for (const s of smokes) { const u = s.userData, k = (u.ph + t * 0.06) % 1; s.position.set(u.o[0] + k * k * 2.6 + Math.sin(k * 9 + u.ph * 20) * 0.15, u.o[1] + k * 4.2, u.o[2] - k * 0.6); s.scale.setScalar(0.7 + k * 3.2); s.material.opacity = 0.42 * (1 - k) * Math.min(1, k * 6); }
  const a = performance.now();
  renderer.info.reset(); post.render(scene, camera, t);
  if (bench && frame === 3) { // banc d'essai : N images d'affilée, on attend le GPU après chacune
    const gl = renderer.getContext(), px = new Uint8Array(4);
    for (let i = 0; i < bench; i++) { const q = performance.now(); post.render(scene, camera, t + i / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); times.push(performance.now() - q); }
    const s2 = times.slice(3).sort((x, y) => x - y), med = s2[s2.length >> 1]; document.title = `mediane ${med.toFixed(2)} ms`; fpsEl.textContent = `médiane ${med.toFixed(2)} ms/image`; console.log('BENCH', med.toFixed(2), 'ms', Math.round(renderer.info.render.calls / (bench + 1)), 'appels', Math.round(renderer.info.render.triangles / (bench + 1)), 'triangles', (gl.getExtension('WEBGL_debug_renderer_info') ? gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))); }
  if (frame === 2) { window.__stats = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, texMs: Math.round(tTex - t0), geoMs: Math.round(tGeo - tTex), builtTris: world.tris }; console.log('STATS', JSON.stringify(window.__stats)); if (fpsEl && !bench && Q.has('stats')) fpsEl.textContent = `${window.__stats.calls} appels · ${Math.round(window.__stats.tris / 1000)}k triangles`; }
  frame++; requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
