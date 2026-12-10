// Assemblage de la finale : kit 3D (piste A) + matières IA (piste B) + sprites IA animés (piste F), brume, ciel peint, grille, interface.
import * as THREE from 'three';
import { makeMaterials } from './tex.js';
import { buildWorld, cellPos, isStair, CELL, COLS, ROWS, TY } from './scene.js';
import { makePost } from './post.js';
import { mulberry } from './rng.js';

const Q = new URLSearchParams(location.search), num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
const NUIT = Q.get('nuit') === '1', VUE = Q.get('vue') || '1';
// vue 2 : la même place vue d'ailleurs (autre angle, autre cadrage), pour vérifier que rien n'est truqué pour un seul point de vue
// tour de correction 2 : caméra reculée et moins plongeante, pour que le pressoir de la ville haute tienne dans le tiers haut de l'image
const CAM = VUE === '2' ? { yaw: -26, pitch: 17, dist: 26, fov: 52.7, tx: 4.6, ty: 0.6, tz: 0.2 } : { yaw: 9, pitch: 15, dist: 26, fov: 52.7, tx: -0.2, ty: 0.6, tz: -0.6 };
const meta = (await (await fetch('assets/sprites/sprites.json')).json()).persos;
const manager = new THREE.LoadingManager();
let W = num('w', innerWidth), H = num('h', innerHeight); const t0 = performance.now();
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(num('dpr', 1)); renderer.setSize(W, H);
renderer.shadowMap.enabled = Q.get('shadows') !== '0'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
document.getElementById('view').appendChild(renderer.domElement);

const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8a96a2);
const yaw = THREE.MathUtils.degToRad(num('yaw', CAM.yaw)), pitch = THREE.MathUtils.degToRad(num('pitch', CAM.pitch)), dist = num('dist', CAM.dist);
// objectif à décentrement : le plan de l'image reste incliné comme une vue en plongée, mais on ne garde que le haut du champ,
// ce qui laisse entrer le ciel sans coucher la caméra (astuce de photo d'architecture, et de maquette)
const SHIFT = num('shift', 1.725), OY = () => Math.round(num('oy', 0.07) * H);
const camera = new THREE.PerspectiveCamera(num('fov', CAM.fov), W / (H * SHIFT), 2, 400); camera.setViewOffset(W, H * SHIFT, 0, OY(), W, H);
const target = new THREE.Vector3(num('tx', CAM.tx), num('ty', CAM.ty), num('tz', CAM.tz));
camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist); camera.lookAt(target);
camera.updateMatrixWorld();

// ---- lumière : ciel couvert de fin de journée. Beaucoup de ciel froid, un soleil pâle et bas, des lampes chaudes ----
scene.add(new THREE.HemisphereLight(NUIT ? 0x3a4a78 : 0xaab6c8, NUIT ? 0x1a1820 : 0x5c5e62, num('hemi', NUIT ? 1.7 : 3.0)));
const sun = new THREE.DirectionalLight(NUIT ? 0x8fa8e8 : 0xfff0dc, num('sun', NUIT ? 0.7 : 5.4));
const sunDir = new THREE.Vector3(num('sx', -0.78), num('sy', 0.52), num('sz', 0.30)).normalize(), sunYaw = Math.atan2(sunDir.x, sunDir.z);
sun.position.copy(target).addScaledVector(sunDir, 50); sun.target.position.copy(target); sun.castShadow = true; sun.shadow.mapSize.set(num('sm', 4096), num('sm', 4096));
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight(0x8fa4c8, num('fill', NUIT ? 0.1 : 0.8)); fill.position.set(30, 14, 10); scene.add(fill);
if (NUIT) { // la nuit, un peu de lumière chaude renvoyée vers la caméra : sans elle les sprites, éclairés de dos, sont noirs
  const back = new THREE.DirectionalLight(0xffb478, num('back', 1.1)); back.position.copy(camera.position); back.target.position.copy(target); scene.add(back, back.target); }

// ---- ciel peint, dessiné dans la scène en premier (plein écran, à l'infini) : fumées et halos peuvent passer devant ----
const skyU = { tSky: { value: null }, uInvPV: { value: new THREE.Matrix4() }, uCam: { value: camera.position }, uSky: { value: new THREE.Vector4() }, uSkyK: { value: new THREE.Color() }, uFog: { value: new THREE.Color() } };
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: skyU,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform sampler2D tSky; uniform mat4 uInvPV; uniform vec3 uCam, uSkyK, uFog; uniform vec4 uSky;
      void main(){ vec4 w = uInvPV * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 rd = normalize(w.xyz / w.w - uCam);
        float az = atan(rd.x, -rd.z) - uSky.x; vec2 suv = vec2(0.5 + az / uSky.y, (rd.y - uSky.z) / (uSky.w - uSky.z));
        vec3 c = texture2D(tSky, clamp(suv, 0.002, 0.998)).rgb * uSkyK; c = mix(c, uFog, 0.8 * (1.0 - smoothstep(-0.05, 0.03, rd.y)));
        gl_FragColor = vec4(c, 1.0); }` }));
  m.frustumCulled = false; m.renderOrder = -1000; scene.add(m); }

// ---- monde ----
const { M, ex } = makeMaterials(manager);
if (NUIT) { M.glass.emissiveIntensity = 3.4; M.lampGlass.emissiveIntensity = 8; }
const tTex = performance.now();
const world = buildWorld(M);
world.meshes.forEach(m => scene.add(m));
const tGeo = performance.now();

// lampes : une lumière ponctuelle par réverbère, un petit halo, et une flamme nette au centre. Force tirée au hasard (plus ou moins 30 %).
// Ville basse : orange. Ville haute (esplanade du pressoir) : halo nacré, rose d'un côté, vert d'eau de l'autre.
const glowMat = c => new THREE.SpriteMaterial({ map: ex.glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
const flameTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(16, 3); x.bezierCurveTo(24, 14, 23, 22, 16, 28); x.bezierCurveTo(9, 22, 8, 14, 16, 3); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const flameMat = c => new THREE.SpriteMaterial({ map: flameTex, color: c, depthWrite: false, transparent: true });
const lamps = [], rl = mulberry(31);
for (const l of world.lights) {
  const kv = 0.7 + 0.6 * rl();
  if (!l.noPost && l.i) { const L = new THREE.PointLight(0xffa85a, l.i * kv * num('lampK', NUIT ? 2.4 : 0.3), l.d, 1.7); L.position.set(...l.p); scene.add(L); lamps.push(L); }
  let hi = 0; for (const hp of l.heads || [l.p]) {
    const fl = new THREE.Sprite(flameMat(l.nacre ? new THREE.Color(2.4, 2.2, 2.6) : new THREE.Color(3.2, 2.2, 1.0).multiplyScalar(0.7 + 0.5 * kv))); fl.position.set(...hp); fl.scale.set(0.13, 0.2, 1); scene.add(fl);
    if (l.nacre) {
      for (const [c, dx, sc] of [[[1.0, 0.4, 0.85], -0.42, 3.6], [[0.3, 1.0, 0.7], 0.42, 3.6]]) { const s = new THREE.Sprite(glowMat(new THREE.Color(...c).multiplyScalar(0.5 * kv))); s.position.set(hp[0] + dx * (hi % 2 ? -1 : 1), hp[1], hp[2]); s.scale.setScalar(sc); scene.add(s); } hi++; continue; }
    const s = new THREE.Sprite(glowMat(new THREE.Color(1.0, 0.58, 0.26).multiplyScalar((l.noPost ? 0.3 : 0.42) * kv))); s.position.set(...hp); s.scale.setScalar(l.noPost ? 0.8 : 1.3); scene.add(s); }
}

// ---- unités : sprites pixel art IA (planches nettoyées par outils/fabrique.py), éclairés par les lumières de la scène ----
// Tour de correction 2 : tous les personnages sortent de la fabrique à la même échelle (34 pixels par mètre), sont affichés
// au plus proche voisin, et chaque pixel de sprite couvre exactement un nombre entier de pixels d'écran (2 en 1600 x 900).
// Pour cela le panneau est parallèle à l'écran, sa taille est calée sur sa distance, et son pied est posé sur un pixel entier.
// Convention HD-2D assumée : les personnages sont dessinés un peu plus grands que nature par rapport aux maisons.
const PPM = num('ppm', 29);
const UNITS = [
  { kind: 'gardien', c: 3, r: 3, team: 'A', name: 'Le Gardien', act: 'attaque', fige: ['attaque', 3] }, { kind: 'archere', c: 1, r: 0, team: 'A', name: "L'Archère", act: 'tir', fige: ['tir', 2] },
  { kind: 'mage', c: 0, r: 4, team: 'A', name: 'Le Mage', act: 'sort', fige: ['attente', 0] }, { kind: 'soigneuse', c: 1, r: 3, team: 'A', name: 'La Soigneuse', act: 'soin', fige: ['soin', 1] },
  { kind: 'oublie', c: 5, r: 3, team: 'B', name: 'Oublié', act: 'attaque', fige: ['attente', 1], tint: 0xd2d6d4, sunTint: 0, cool: [0.97, 1.0, 0.99], rim: 0.5 }, { kind: 'oubliee', c: 7, r: 4, team: 'B', name: 'Oubliée', act: 'attaque', fige: ['attente', 2], tint: 0xd2d6d4, sunTint: 0, cool: [0.97, 1.0, 0.99], rim: 0.5 },
  { kind: 'chevalier', c: 4, r: 1, team: 'B', name: 'Chevalier du Roi', act: 'attaque', fige: ['attente', 0], tint: 0xb2b5bd, em: 0.9 },
];
const TL = new THREE.TextureLoader(manager);
const sprTex = (f, srgb) => { const t = TL.load('assets/sprites/' + f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
const actors = [], sprBlob = M.blob.clone(); sprBlob.opacity = 0.75; sprBlob.color.set(0x050408);
const sprContact = M.blob.clone(); sprContact.opacity = 1; sprContact.color.set(0x020203);
const camR = new THREE.Vector3(), camU = new THREE.Vector3(), camF = new THREE.Vector3(); camera.matrixWorld.extractBasis(camR, camU, camF);
for (const u of UNITS) {
  const m = meta[u.kind], names = Object.keys(m.anims), cols = Math.max(...names.map(n => m.anims[n].n)), rows = names.length;
  const map = sprTex(u.kind + '.png', true), nm = sprTex(u.kind + '_n.png', false), em = sprTex(u.kind + '_e.png', true);
  for (const t of [map, nm, em]) t.repeat.set(1 / cols, 1 / rows);
  const mat = new THREE.MeshStandardMaterial({ map, normalMap: nm, emissiveMap: em, emissive: u.em ? 0xe6d4ff : 0xffffff, emissiveIntensity: u.em ?? num('sprEm', 2.4), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9, color: new THREE.Color(u.tint ?? 0xffffff).multiplyScalar(num('sprK', NUIT ? 1.45 : 0.9)) });
  mat.normalScale.set(0.3, 0.3);
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTexSize = { value: new THREE.Vector2(m.celluleL * cols, m.celluleH * rows) };
    sh.uniforms.uSunTint = { value: u.sunTint ?? num('sunTint', 0.4) }; sh.uniforms.uCool = { value: new THREE.Color(...(u.cool || [0.96, 1.0, 1.06])) }; sh.uniforms.uRim = { value: new THREE.Color(0.42, 0.55, 0.8).multiplyScalar(num('rim', NUIT ? 0.1 : 0.2) * (u.rim ?? 1)) };
    // lumière du soleil : on garde sa force (ombres, modelé) mais seulement 40 % de sa teinte ; liseré froid du côté opposé au soleil
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uTexSize; uniform float uSunTint; uniform vec3 uCool, uRim;')
      .replace('#include <opaque_fragment>', `{ vec3 lit = outgoingLight - totalEmissiveRadiance; float L = dot(lit, vec3(0.2126, 0.7152, 0.0722)), aL = max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.03);
        lit = mix(diffuseColor.rgb * min(L / aL, 6.0) * uCool, lit, uSunTint);
        vec2 px = 1.0 / uTexSize; float aR = texture2D(map, vMapUv + vec2(px.x, 0.0)).a, aU = texture2D(map, vMapUv + vec2(0.0, px.y)).a;
        lit += uRim * clamp((1.0 - aR) + 0.6 * (1.0 - aU), 0.0, 1.0);
        outgoingLight = lit + totalEmissiveRadiance; }
        #include <opaque_fragment>`);
  };
  const geo = new THREE.PlaneGeometry(m.celluleL, m.celluleH); geo.translate(0, m.celluleH / 2 - 1, 0);
  const p = cellPos(u.c, u.r), mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
  // panneau invisible tourné vers le soleil : il ne sert qu'à projeter l'ombre découpée du personnage
  const caster = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide })); caster.rotation.y = sunYaw; caster.castShadow = true; scene.add(caster);
  // normales du sprite penchées vers le soleil : le personnage prend le modelé de la lumière du décor
  { const wn = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(0.6).addScaledVector(sunDir, NUIT ? 0 : 0.5).add(new THREE.Vector3(0, 0.15, 0)).normalize().applyQuaternion(camera.quaternion.clone().invert()), na = geo.attributes.normal; for (let i = 0; i < na.count; i++) na.setXYZ(i, wn.x, wn.y, wn.z); }
  // au sol : une ombre douce large + une ombre de contact ovale, sombre et serrée, juste sous les pieds
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9), sprBlob); blob.rotation.x = -Math.PI / 2; blob.position.set(p.x, p.y + 0.03, p.z + 0.1); blob.renderOrder = 2; scene.add(blob);
  const wpx = m.celluleL < 60 ? 0.7 : 0.95, contact = new THREE.Mesh(new THREE.PlaneGeometry(wpx, 0.36), sprContact); contact.rotation.x = -Math.PI / 2; contact.position.set(p.x, p.y + 0.035, p.z + 0.1); contact.renderOrder = 3; scene.add(contact);
  actors.push({ ...u, m, cols, rows, names, mesh, caster, texs: [map, nm, em], pos: p, phase: actors.length * 1.37 });
}
function placeSprites() {
  const f = (H * SHIFT / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  for (const a of actors) {
    const base = new THREE.Vector3(a.pos.x, a.pos.y + 0.02, a.pos.z + 0.1), depth = -base.clone().applyMatrix4(camera.matrixWorldInverse).z;
    const K = Math.max(1, Math.round(f / depth / PPM)), ps = K * depth / f, n = base.clone().project(camera), sx = (n.x * 0.5 + 0.5) * W, sy = (n.y * 0.5 + 0.5) * H;
    base.addScaledVector(camR, (Math.round(sx) - sx) * depth / f).addScaledVector(camU, (Math.round(sy) - sy) * depth / f);
    a.mesh.position.copy(base); a.mesh.scale.setScalar(ps); a.mesh.quaternion.copy(camera.quaternion); a.caster.position.copy(base); a.caster.scale.setScalar(ps); a.K = K; a.ps = ps;
  }
}
placeSprites();
// image à afficher : attente en boucle, puis l'action de l'unité de temps en temps (chacune à son tour) ; ?fige=1 : poses choisies
const FIGE = Q.get('fige') === '1', CYCLE = 9;
function pose(a, t) {
  let name = 'attente', i;
  if (FIGE) { name = a.fige[0]; i = a.fige[1]; }
  else {
    const A = a.m.anims[a.act], dur = A.n / A.ips, tt = (t + a.phase * 1.3) % (a.act === 'marche' ? 1e9 : CYCLE);
    if (a.act === 'marche') { name = 'marche'; i = Math.floor(t * A.ips) % A.n; }
    else if (tt < dur) { name = a.act; i = Math.min(A.n - 1, Math.floor(tt * A.ips)); }
    else { const I = a.m.anims.attente; i = Math.floor((t + a.phase) * I.ips) % I.n; }
  }
  a.cur = name; const row = a.m.anims[name].ligne;
  for (const x of a.texs) x.offset.set(i / a.cols, 1 - (row + 1) / a.rows);
}
// lumières portées : cristal du bâton, lanterne de la soigneuse, lame du chevalier (Souvenir)
const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
const carry = (kind, dx, dy, color, power, d, gs = 1.1) => { const a = actors.find(q => q.kind === kind), L = new THREE.PointLight(color, power, d, 1.6); L.position.set(a.pos.x, a.pos.y + dy, a.pos.z + 0.4).addScaledVector(right, dx); scene.add(L); const s = new THREE.Sprite(glowMat(new THREE.Color(color).multiplyScalar(0.5))); s.position.copy(L.position); s.scale.setScalar(gs); scene.add(s); L.userData.glow = s; return L; };
carry('mage', 0.5, 1.9, 0xffb060, 0.6, 3.5, 0.35); carry('soigneuse', 0.45, 0.85, 0xffb060, 1.4, 4.5, 0.55); const knight = actors.find(q => q.kind === 'chevalier'), blade = carry('chevalier', -0.42, 1.75, 0xe4c8f4, 2.4, 4.5, 0.7);
{ const g2 = new THREE.Sprite(glowMat(new THREE.Color(0.3, 1.0, 0.7).multiplyScalar(0.22))); g2.position.copy(blade.position).add(new THREE.Vector3(0, -0.4, 0)); g2.scale.setScalar(0.8); scene.add(g2); blade.userData.glow2 = g2; }

// ---- grille tactique : traits fins, discrets ; portée, cible, unité active ----
{
  const occ = new Set(UNITS.map(u => u.c + ',' + u.r)), obst = new Set(['1,2', '2,2', '5,2', '6,2', '7,2']);
  const hero = UNITS[0], rangeOf = new Map([[hero.c + ',' + hero.r, 0]]), q = [[hero.c, hero.r]];
  while (q.length) { const [c, r] = q.shift(), d = rangeOf.get(c + ',' + r); if (d >= 3) continue; for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const C = c + dc, R = r + dr, k = C + ',' + R; if (C < 0 || R < 0 || C >= COLS || R >= ROWS || rangeOf.has(k) || occ.has(k) || obst.has(k)) continue; if ((r === 2 && R === 1 || r === 1 && R === 2) && !(c === 3 || c === 4)) continue; rangeOf.set(k, d + 1); q.push([C, R]); } }
  const tgt = UNITS[4], pos = [], uv = [], st = [], fade = [], idx = []; let v = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (isStair(c, r)) continue;
    const p = cellPos(c, r), y = p.y + 0.03, h = CELL / 2, k = c + ',' + r;
    let s = 0; if (rangeOf.has(k) && rangeOf.get(k) > 0) s = 1; if (c === tgt.c && r === tgt.r) s = 3; if (c === hero.c && r === hero.r) s = 4;
    const fd = Math.max(Math.abs(c - hero.c), Math.abs(r - hero.r)); pos.push(p.x - h, y, p.z + h, p.x + h, y, p.z + h, p.x + h, y, p.z - h, p.x - h, y, p.z - h); uv.push(0, 0, 1, 0, 1, 1, 0, 1); st.push(s, s, s, s); fade.push(fd, fd, fd, fd); idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(st, 1)); g.setAttribute('aD', new THREE.Float32BufferAttribute(fade, 1)); g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: `attribute float aS, aD; varying vec2 vUv; varying float vS, vD; void main(){ vUv = uv; vS = aS; vD = aD; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    uniforms: { uK: { value: NUIT ? 0.6 : 1 } },
    // grille discrète : un trait d'environ un pixel et demi, à peine visible partout, un peu plus net sur les cases atteignables
    // (voile bleu de 10 %, qui laisse voir le pavé, fondu avec la distance) ; cadre franc pour la case active et la cible seulement
    fragmentShader: `uniform float uK; varying vec2 vUv; varying float vS, vD;
      void main(){
        vec2 e2 = min(vUv, 1.0 - vUv), fw2 = fwidth(vUv); vec2 q = e2 / max(fw2, vec2(1e-5)); float e = min(q.x, q.y);   // distance au bord, en pixels d'écran
        float line = 1.0 - smoothstep(0.55, 1.05, e), frame = 1.0 - smoothstep(1.6, 2.2, e);
        float corner = step(max(e2.x, e2.y), 0.28) * (1.0 - smoothstep(3.2, 3.8, e));
        float far = 1.0 - smoothstep(1.5, 4.5, vD);
        vec3 c = vec3(0.86, 0.9, 1.0); float a = line * 0.16;
        if (vS > 0.5 && vS < 1.5) { c = vec3(0.62, 0.8, 1.0); a = (0.09 + line * 0.4) * (0.45 + 0.55 * far); }
        else if (vS > 2.5 && vS < 3.5) { c = vec3(1.0, 0.34, 0.24); a = 0.12 + frame * 0.75 + corner * 0.5; }
        else if (vS > 3.5) { c = vec3(1.0, 0.84, 0.5); a = 0.10 + frame * 0.8 + corner * 0.5; }
        gl_FragColor = vec4(c * 1.15, a * uK);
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
{ const sm = new THREE.SpriteMaterial({ map: ex.puff, color: 0x8a9098, transparent: true, opacity: 0.5, depthWrite: false });
  for (const o of world.smoke) for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(sm.clone()); s.userData = { o, ph: i / 7, k: 1, op: 0.3 }; scene.add(s); smokes.push(s); }
}
// panache du pressoir : fumée irisée (rose, vert d'eau, blanc), 4 cartes qui défilent. C'est la seule couleur vive de l'image.
const plumes = [];
{ const o = world.press, pg = new THREE.PlaneGeometry(1, 1); pg.translate(0, 0.5, 0);
  for (let i = 0; i < 4; i++) {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { tN: { value: ex.noise }, uT: { value: 0 }, uSeed: { value: i * 0.37 + 0.11 }, uOp: { value: num('plume', NUIT ? 0.7 : 0.66) }, uK: { value: NUIT ? 0.8 : 1.0 }, uSp: { value: 0.8 + i * 0.22 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D tN; uniform float uT, uSeed, uOp, uK, uSp; varying vec2 vUv;
        void main(){
          float y = vUv.y, x = (vUv.x - 0.5) * 2.0, t = uT * 0.045 * uSp;
          float n1 = texture2D(tN, vec2(x * 0.2 + uSeed, y * 0.45 - t)).r, n2 = texture2D(tN, vec2(x * 0.45 + uSeed * 1.7, y * 1.0 - t * 1.7)).g, n3 = texture2D(tN, vec2(x * 1.1 - uSeed, y * 2.1 - t * 2.6)).b;
          float cx = 0.3 * pow(y, 1.4) + (n1 - 0.5) * 0.8 * y, w = mix(0.06, 0.5, pow(y, 0.6));
          float d = abs(x - cx) / w, body = smoothstep(1.0, 0.3, d + (n2 - 0.5) * 0.9 + (n3 - 0.5) * 0.5);
          float a = body * smoothstep(0.0, 0.01, y) * (1.0 - smoothstep(0.55, 0.97, y));
          float h = n1 * 2.2 + y * 1.6 + x * 0.7 + uSeed * 3.0;
          vec3 c = mix(vec3(1.0, 0.5, 0.84), vec3(0.42, 1.0, 0.78), smoothstep(0.3, 0.7, 0.5 + 0.5 * sin(h * 6.2832)));
          c = mix(c, vec3(1.0), clamp(smoothstep(0.42, 0.75, n2) * 0.75 + 0.35 * (1.0 - smoothstep(0.0, 0.25, y)), 0.0, 1.0));
          gl_FragColor = vec4(c * uK, a * uOp);
        }` });
    const mesh = new THREE.Mesh(pg, m); mesh.position.set(o[0] + (i - 1.5) * 0.12, o[1] - 0.15, o[2] + (i - 1.5) * 0.2); mesh.rotation.set(0, yaw, num('pz', -1.15) - i * 0.04); mesh.scale.set(8 + i * 0.8, 13 + i * 1.0, 1); mesh.renderOrder = 5; scene.add(mesh); plumes.push(m);
  }
}

// ---- post-traitement ----
let post;
const mkPost = () => {
  post = makePost(renderer, W, H, { noise: ex.noise, dof: Q.get('dof') !== '0', thr: num('thr', 1.5), start: num('start', 50), warm: num('warm', NUIT ? 0.2 : 0.3), rayC: 0xe9e6e0, bloom: num('bloom', 0.42), exposure: num('exposure', NUIT ? 1.25 : 1.3), vig: num('vig', 0.42), blur: num('blur', 9), dens: num('dens', 0.04), y0: num('y0', -8.5), fogLo: NUIT ? 0x161d34 : 0x64748c, fogHi: NUIT ? 0x27325a : 0x9aa8bc, ray: num('ray', NUIT ? 0.05 : 0.22), sky: ex.sky, skyAz: -yaw + num('skyAz', 0), skySpan: num('skySpan', 1.25), skyLo: num('skyLo', -0.10), skyHi: num('skyHi', 0.21), skyK: NUIT ? 0x2c3654 : 0xa4aec2, con: num('con', 0.55), sat: num('sat', 0.94), dist: num('fogd', 0.02), nearS: num('nearS', 7), nearR: num('nearR', 14), farS: num('farS', 15), farR: num('farR', 85), msaa: num('msaa', 4), ao: num('ao', 0.6), edge: num('edge', 0.4), fov: camera.fov });
  post.fog.uniforms.uNear.value = camera.near; post.fog.uniforms.uFar.value = camera.far;
  post.fog.uniforms.uFocus.value = camera.position.distanceTo(new THREE.Vector3(0, 0.8, -1.5));
  const fu = post.fog.uniforms; skyU.tSky.value = ex.sky; skyU.uSky.value.copy(fu.uSky.value); skyU.uSkyK.value.copy(fu.uSkyK.value); skyU.uFog.value.copy(fu.uFogHi.value).lerp(fu.uFogLo.value, 0.4); skyU.uInvPV.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert();
};
mkPost();
// la fenêtre change de taille (ou le navigateur corrige sa taille après le chargement) : on refait les tampons
addEventListener('resize', () => { if (Q.has('w')) return; W = innerWidth; H = innerHeight; renderer.setSize(W, H); camera.setViewOffset(W, H * SHIFT, 0, OY(), W, H); camera.updateMatrixWorld(); placeSprites(); mkPost(); });

// ---- interface ----
const hud = document.getElementById('hud');
if (Q.get('hud') === '0') hud.style.display = 'none';
else {
  const order = [0, 4, 1, 6, 2, 5, 3], bar = document.getElementById('order');
  order.forEach((ix, n) => { const a = actors[ix], c = document.createElement('canvas'); c.width = 30; c.height = 30; a.portrait = c; const d = document.createElement('div'); d.className = 'pt ' + (a.team === 'B' ? 'foe' : 'ally') + (n === 0 ? ' on' : ''); d.appendChild(c); bar.appendChild(d); });
}

// ---- boucle ----
const bench = num('bench', 0), times = []; let frame = 0;
const fpsEl = document.getElementById('fps');
function tick(now) {
  const t = now / 1000;
  for (const a of actors) pose(a, t);
  lamps.forEach((L, i) => { L.userData.b = L.userData.b || L.intensity; L.intensity = L.userData.b * (0.94 + 0.06 * Math.sin(t * 9 + i * 2.1) * Math.sin(t * 3.3 + i)); });
  blade.intensity = 2.2 + Math.sin(t * 2.2) * 0.5; blade.userData.glow.visible = blade.userData.glow2.visible = knight.cur === 'attente';
  for (const m of leaves) { const u = m.userData, yy = 7 - ((u.y + t * u.v) % 7); m.position.set(u.x + Math.sin(t * 0.8 + u.ph) * 0.5 + t * 0.15 % 3, yy, u.z + Math.cos(t * 0.6 + u.ph) * 0.3); m.rotation.set(t * 1.3 + u.ph, t * 0.9 + u.ph, u.ph); }
  for (const m of plumes) m.uniforms.uT.value = t;
  for (const s of smokes) { const u = s.userData, k = (u.ph + t * 0.06) % 1; if (u.k > 1) { s.position.set(u.o[0] + k * 8.5 + Math.sin(k * 7 + u.ph * 20) * 0.45, u.o[1] - 0.5 + Math.sqrt(k) * 2.2 + Math.sin(k * 11 + u.ph * 9) * 0.3, u.o[2] + k * 4.0); s.scale.setScalar(0.7 + k * 2.7); } else { s.position.set(u.o[0] + k * k * 2.6 + Math.sin(k * 9 + u.ph * 20) * 0.15, u.o[1] + k * 4.2, u.o[2] - k * 0.6); s.scale.setScalar(0.7 + k * 3.2); } s.material.opacity = u.op * (1 - k) * Math.min(1, k * 6); }
  const a = performance.now();
  renderer.info.reset(); post.render(scene, camera, t);
  if (bench && frame === 3) { // banc d'essai : N images d'affilée, on attend le GPU après chacune
    const gl = renderer.getContext(), px = new Uint8Array(4);
    for (let i = 0; i < bench; i++) { const q = performance.now(); post.render(scene, camera, t + i / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); times.push(performance.now() - q); }
    const s2 = times.slice(3).sort((x, y) => x - y), med = s2[s2.length >> 1]; document.title = `mediane ${med.toFixed(2)} ms`; fpsEl.textContent = `médiane ${med.toFixed(2)} ms/image`; window.__bench = ['BENCH', med.toFixed(2), 'ms', Math.round(renderer.info.render.calls / (bench + 1)), 'appels', Math.round(renderer.info.render.triangles / (bench + 1)), 'triangles', (gl.getExtension('WEBGL_debug_renderer_info') ? gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))].join(' '); console.log(window.__bench); }
  if (frame === 2) { window.__stats = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, texMs: Math.round(tTex - t0), geoMs: Math.round(tGeo - tTex), builtTris: world.tris }; console.log('STATS', JSON.stringify(window.__stats)); if (fpsEl && !bench && Q.has('stats')) fpsEl.textContent = `${window.__stats.calls} appels · ${Math.round(window.__stats.tris / 1000)}k triangles`; }
  frame++; requestAnimationFrame(tick);
}
manager.onLoad = () => {
  for (const a of actors) if (a.portrait) { const x = a.portrait.getContext('2d'), im = a.texs[0].image, row = a.m.anims.attente.ligne; x.imageSmoothingEnabled = false; // portrait : on cherche la tête dans l'image (premières lignes opaques de la pose d'attente), au lieu de coordonnées écrites à la main
    const cw = a.m.celluleL, chh = a.m.celluleH, tc = document.createElement('canvas'); tc.width = cw; tc.height = chh; const tx = tc.getContext('2d', { willReadFrequently: true }); tx.drawImage(im, 0, row * chh, cw, chh, 0, 0, cw, chh); const px = tx.getImageData(0, 0, cw, chh).data;
    const cnt = y => { let n = 0; for (let xx = 0; xx < cw; xx++) if (px[(y * cw + xx) * 4 + 3] > 128) n++; return n; };
    let top = 0; while (top < chh - 1 && cnt(top) < (a.kind === 'chevalier' ? 9 : 4)) top++;
    let sxm = 0, nn = 0; for (let y = top + 3; y < Math.min(chh, top + 13); y++) for (let xx = 0; xx < cw; xx++) if (px[(y * cw + xx) * 4 + 3] > 128) { sxm += xx; nn++; }
    const cx = nn ? sxm / nn : cw / 2; x.drawImage(tc, Math.round(cx - 10), Math.max(0, top - 2), 20, 20, 0, 0, 30, 30); }
  window.__pret = true; requestAnimationFrame(tick);
};
