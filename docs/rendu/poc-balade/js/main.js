// POC balade : UN personnage qui se promène dans un petit quartier, caméra libre, réglages de rendu en direct.
// Méthode de la finale : volumes par le code (kit), matières peintes par l'IA, personnage en pixel art IA éclairé par la scène.
import * as THREE from 'three';
import { makeMaterials } from './tex.js';
import { construireQuartier, hauteurSol, deplacer, bouche, solCamera, dansQuartier, VOLUMES, DEPART } from './quartier.js';
import { brancher, UM } from './monde.js';
import { makePost, CIEL } from './post.js';
import { chargerPersonnage, Personnage } from './personnage.js';
import { Orbite } from './camera.js';
import { Mesures } from './mesures.js';
import { chargerReglages, creerPanneau } from './reglages.js';
import { panneaux, fumees, feuilles, panache } from './effets.js';
import { mulberry } from './rng.js';

const Q = new URLSearchParams(location.search), num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
const UI = Q.get('ui') !== '0', BENCH = Q.get('bench') === '1';
const S = chargerReglages(Q);
// où on en était (position, caméra) : gardé d'une visite à l'autre, sauf si l'URL dit autre chose
const CLE_POS = 'poc-balade-position-v1', MEMO = (() => { if (Q.get('defaut') === '1' || Q.get('ui') === '0' || Q.get('bench') === '1' || ['x', 'z', 'lacet', 'tangage', 'zoom'].some(k => Q.has(k))) return {}; try { return JSON.parse(localStorage.getItem(CLE_POS) || '{}') || {}; } catch { return {}; } })();
const dep = (k, d) => (Q.has(k) ? +Q.get(k) : Number.isFinite(MEMO[k]) ? MEMO[k] : d);
const $ = id => document.getElementById(id);
const t0 = performance.now();

const manager = new THREE.LoadingManager();
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
$('view').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8a96a2);
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.2, 520);

// ---- lumière : beaucoup de ciel froid, un soleil bas et doré, des lampes chaudes ----
const hemi = new THREE.HemisphereLight(0xaab6c8, 0x5c5e62, 3); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0dc, 5.4), sunDir = new THREE.Vector3(), CENTRE = new THREE.Vector3(0, 0, -4);
sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 220 });
sun.shadow.autoUpdate = false;      // l'ombre n'est recalculée que si quelque chose a bougé (personnage, soleil)
scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight(0x8fa4c8, 0.8); fill.position.set(30, 14, 10); scene.add(fill);

// ---- ciel peint, dessiné dans la scène en premier (plein écran, à l'infini). Répété en miroir tout autour de l'horizon. ----
const skyU = { tSky: { value: null }, uInvPV: { value: new THREE.Matrix4() }, uCam: { value: camera.position }, uSkyK: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSkySat: { value: 0.6 }, uSunDir: { value: sunDir }, uSunCol: { value: new THREE.Color() }, uGlow: { value: 0.3 } };
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: skyU,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform mat4 uInvPV; uniform vec3 uCam, uSunDir, uSunCol; uniform float uGlow; ${CIEL}
      void main(){ vec4 w = uInvPV * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); gl_FragColor = vec4(cielPeint(normalize(w.xyz / w.w - uCam), uSunDir, uSunCol, uGlow), 1.0); }` }));
  m.frustumCulled = false; m.renderOrder = -1000; scene.add(m); }

// ---- monde ----
const { M, ex } = makeMaterials(manager);
skyU.tSky.value = ex.sky;
for (const n in M) if (M[n].isMeshStandardMaterial) brancher(M[n], { sol: n === 'cobble' || n === 'flag' || n === 'dirt', dur: n === 'rubble' || n === 'ashlar' });   // trou autour du personnage, fondu de près, ombre du personnage
const tTex = performance.now();
const world = construireQuartier(M);
world.meshes.forEach(m => scene.add(m));
const tGeo = performance.now();

// lanternes : quelques vraies lumières ponctuelles (les plus proches des lieux de passage), un halo et une flamme pour toutes.
// Ville basse : orange. Esplanade du pressoir : halo nacré, rose d'un côté, vert d'eau de l'autre.
const lamps = [], rl = mulberry(31), halos = [], flammes = [];
for (const l of world.lights) {
  const kv = 0.7 + 0.6 * rl();
  if (l.point && l.i) { const L = new THREE.PointLight(0xffa85a, 1, l.d, 1.7); L.position.set(...l.p); L.userData.base = l.i * kv; scene.add(L); lamps.push(L); }
  let hi = 0; for (const hp of l.heads || [l.p]) {
    flammes.push({ p: hp, c: l.nacre ? [2.4, 2.2, 2.6] : [3.2 * (0.7 + 0.5 * kv), 2.2 * (0.7 + 0.5 * kv), 1.0 * (0.7 + 0.5 * kv)], s: [0.13, 0.2] });
    if (l.nacre) { for (const [c, dx] of [[[1.0, 0.4, 0.85], -0.42], [[0.3, 1.0, 0.7], 0.42]]) halos.push({ p: [hp[0] + dx * 0.7 * (hi % 2 ? -1 : 1), hp[1], hp[2]], c: c.map(v => v * 0.34 * kv), s: [1.3, 1.3] }); hi++; continue; }
    const k = (l.noPost ? 0.3 : 0.42) * kv, sz = l.noPost ? 0.8 : 1.3; halos.push({ p: hp, c: [1.0 * k, 0.58 * k, 0.26 * k], s: [sz, sz] });
  }
}
const flameTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(16, 3); x.bezierCurveTo(24, 14, 23, 22, 16, 28); x.bezierCurveTo(9, 22, 8, 14, 16, 3); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const halosMesh = panneaux(ex.glow, halos, true), flammesMesh = panneaux(flameTex, flammes, false); scene.add(halosMesh, flammesMesh);
const fumee = fumees(ex.puff, world.smoke), feuil = feuilles(ex.leafTex), plume = panache(ex.noise, world.press); scene.add(fumee, feuil, plume.groupe);

// ---- le personnage ----
// deux jeux d'images du même Gardien en 8 directions, un par méthode de fabrication (voir docs/rendu/personnage-8dir/CHOIX.md)
const perso = new Personnage(await chargerPersonnage({ m2: 'assets/personnage/gardien-m2.json', m1: 'assets/personnage/gardien-m1.json' }, manager), scene, M.blob, S.perso.methode);
perso.pos.set(dep('x', DEPART.x), 0, dep('z', DEPART.z)); if (hauteurSol(perso.pos.x, perso.pos.z) === null) perso.pos.set(DEPART.x, 0, DEPART.z);
perso.pos.y = hauteurSol(perso.pos.x, perso.pos.z) ?? 0; perso.regard = THREE.MathUtils.degToRad(dep('regard', DEPART.regard));
if (Q.has('anim')) perso.anim = Q.get('anim');
if (Q.has('phase')) perso.phase = num('phase', 0);
perso.regardBut = perso.regard;
const orb = new Orbite(camera, renderer.domElement, (Q.has('x') || Q.has('z')) ? { lacet: num('lacet', 0), tangage: num('tangage', 9), zoom: num('zoom', 18.5) } : { lacet: dep('lacet', DEPART.lacet), tangage: dep('tangage', DEPART.tangage), zoom: dep('zoom', DEPART.zoom) });

// ---- post-traitement, tailles ----
const post = makePost(renderer, { noise: ex.noise, sky: ex.sky, skyU });
const gl = renderer.getContext(), MSAA_MAX = gl.getParameter(gl.MAX_SAMPLES) || 4;
let W = 1, H = 1, bw = 1, bh = 1;
function tailles() {
  W = num('w', innerWidth); H = num('h', innerHeight);
  renderer.setPixelRatio(S.qualite.echelle); renderer.setSize(W, H);
  const v = renderer.getDrawingBufferSize(new THREE.Vector2()); bw = v.x; bh = v.y;
  post.resize(bw, bh, Math.min(+S.qualite.anticrenelage, MSAA_MAX)); cadre(); flou();
}
// le flou de profondeur se règle en pixels : il dépend de la hauteur réelle de l'image, donc on le recalcule à chaque changement de taille
function flou() { post.flou = S.flou.actif && S.flou.force > 0.05; post.dof.uniforms.uMax.value = S.flou.force * bh / 900; }
// objectif à décentrement : on ne garde que le haut d'un champ plus grand. Le personnage est plus bas que le centre, le ciel entre
// dans l'image, et les verticales des maisons restent droites.
// De près (zoom sous 9 m) le décentrement se réduit, sinon les pieds du personnage sortent par le bas de l'image.
function cadre(k) {
  if (k !== undefined) cadre.k = k;
  const c = S.camera.cadrage * (cadre.k ?? 1), full = 1 + 2 * c;
  camera.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(S.camera.champ) / 2) * full));
  camera.aspect = W / (H * full); camera.setViewOffset(W, H * full, 0, 0, W, H); camera.updateProjectionMatrix(); post.fov(camera.fov);
}

// ---- les réglages vers le rendu ----
const col = new THREE.Color();
function appliquer(cle = 'tout') {
  const f = post.fin.uniforms, g = post.fog.uniforms, T = S.teinte, I = S.image, B = S.brume, SO = S.soleil;
  f.uGold.value = T.dore; f.uTemp.value = T.temperature; f.uShTint.value.set(T.ombres); f.uHiTint.value.set(T.lumieres); f.uShK.value = T.forceOmbres; f.uHiK.value = T.forceLumieres; f.uWarm.value = T.orangesTernes;
  f.uCon.value = I.contraste; f.uPiv.value = I.pivot; f.uSat.value = I.saturation; f.uExp.value = I.exposition; f.uGamma.value = I.gamma; f.uVig.value = I.vignettage; f.uGrain.value = I.grain;
  f.uBloom.value = S.bloom.force; post.bright.uniforms.uThr.value = S.bloom.seuil;
  flou(); post.setTaps(+S.qualite.finesseFlou); post.setAo(S.qualite.occlusion);
  g.uDens.value = B.densite; g.uDist.value = B.lointain; g.uStart.value = B.debut; g.uFogLo.value.set(B.couleurBas); g.uFogHi.value.set(B.couleurHaut); g.uRay.value = B.rayons; g.uGlow.value = B.lueur; skyU.uGlow.value = B.lueur;
  // soleil : angle (autour de la verticale) et hauteur
  const az = THREE.MathUtils.degToRad(SO.angle), el = THREE.MathUtils.degToRad(SO.hauteur);
  sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  sun.position.copy(CENTRE).addScaledVector(sunDir, 110); sun.target.position.copy(CENTRE); sun.target.updateMatrixWorld();
  sun.color.set(SO.couleur); sun.intensity = SO.intensite; hemi.color.set(SO.ciel); hemi.groundColor.set(SO.sol); hemi.intensity = SO.ambiance; fill.intensity = 0.27 * SO.ambiance * Math.min(1, SO.intensite / 3);
  g.uSunDir.value.copy(sunDir); col.set(SO.couleur).multiplyScalar(Math.min(1, SO.intensite / 5)); g.uSunCol.value.copy(col); skyU.uSunCol.value.copy(col); g.uRayC.value.set(SO.couleur).lerp(col.set(0xffffff), 0.35);
  skyU.uSkyK.value.set(0xa4aec2).multiplyScalar(SO.luminositeCiel); ex.pudSky.value.set(0.30, 0.335, 0.39).multiplyScalar(SO.luminositeCiel); skyU.uSkySat.value = SO.saturationCiel; skyU.uHorizon.value.set(B.couleurHaut).lerp(col.set(B.couleurBas), 0.4);
  perso.changer(S.perso.methode);
  UM.uTrou.value.w = S.camera.trou; UM.uTrou.value.x = S.camera.tailleTrou; UM.uPres.value = S.camera.fonduPres ? 1 : 0; UM.uOmF.value.w = S.ombres.perso; UM.uOmA.value.w = S.ombres.perso > 0.01 ? 1 : 0;
  for (const L of lamps) { L.userData.b = L.userData.base * SO.lanternes; L.visible = S.qualite.lampes; }
  M.glass.emissiveIntensity = SO.fenetres; M.lampGlass.emissiveIntensity = 4 + 1.5 * SO.lanternes; halosMesh.material.uniforms.uK.value = 0.8 + 0.35 * SO.lanternes;
  // ombres
  const sz = +S.ombres.qualite;
  if (sun.castShadow !== S.ombres.actives) sun.castShadow = S.ombres.actives;
  if (sun.shadow.mapSize.x !== sz) { sun.shadow.mapSize.set(sz, sz); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  sun.shadow.radius = S.ombres.douceur * sz / 4096 + 0.6; sun.shadow.bias = -0.0006 * 4096 / sz; sun.shadow.normalBias = 0.03 * Math.sqrt(4096 / sz); sun.shadow.needsUpdate = true;
  if (cle === 'tout' || cle === 'taille') tailles(); else if (cle === 'camera') cadre();
  $('stats').style.display = UI && S.affichage.compteur ? '' : 'none'; $('aide').style.display = UI && S.affichage.aide ? '' : 'none';
}
let panneau = null;
// retour au point de départ (bouton du panneau, touche R) : position, regard et caméra d'ouverture
function retour() { perso.pos.set(DEPART.x, hauteurSol(DEPART.x, DEPART.z) ?? 0, DEPART.z); perso.regard = perso.regardBut = THREE.MathUtils.degToRad(DEPART.regard);
  orb.lacet = THREE.MathUtils.degToRad(DEPART.lacet); orb.tangage = THREE.MathUtils.degToRad(DEPART.tangage); orb.zoom = DEPART.zoom; orb.pret = false; orb.ratio = 1; orb.leve = orb.leveBut = orb.dev = orb.devBut = 0; message('Retour au départ'); }
const message = t => { const m = $('message'); m.textContent = t; m.style.opacity = 1; clearTimeout(message.t); message.t = setTimeout(() => (m.style.opacity = 0), 1800); };
if (UI) { panneau = creerPanneau(S, appliquer, { message, depart: retour, msaaMax: MSAA_MAX, touche: c => { orb.touches.add(c); addEventListener('keyup', e => orb.touches.delete(e.code), { once: true }); } }); if (BENCH) panneau.gui.close(); }
appliquer('tout');
addEventListener('resize', () => { if (!Q.has('w')) tailles(); });
addEventListener('keydown', ev => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || ev.metaKey || ev.ctrlKey) return;
  if (ev.code === 'KeyH') { S.affichage.aide = !S.affichage.aide; appliquer(''); panneau?.rafraichir(); panneau?.sauver(); }
  if (ev.code === 'KeyT') { S.perso.tourner = !S.perso.tourner; panneau?.rafraichir(); panneau?.sauver(); message(S.perso.tourner ? 'Le personnage tourne sur place (T pour arrêter)' : 'Rotation arrêtée'); }
  if (ev.code === 'KeyM') { S.perso.methode = S.perso.methode === 'm2' ? 'm1' : 'm2'; appliquer(''); panneau?.rafraichir(); panneau?.sauver(); message('Personnage : ' + perso.def.methode); }
  if (ev.code === 'KeyR') retour();
  if (ev.code === 'KeyP' && panneau) panneau.gui.domElement.style.display = panneau.gui.domElement.style.display === 'none' ? '' : 'none';
});

// ---- boucle ----
const mes = new Mesures($('stats')), vdir = new THREE.Vector3(), vsun = new THREE.Vector3(), tete = new THREE.Vector3();
const MAISONS = VOLUMES.filter(v => v.maison);
let dernier = 0, frame = 0, tBench = 0, benchFini = false, bloque = 0, tMemo = 0;
const GPU = (() => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); })();
const FIGE = Q.has('t');        // ?t=12 : temps des effets figé (captures reproductibles)

function scenario(T) {   // parcours automatique du banc de mesure : tour complet, zoom, puis course jusqu'en haut du grand escalier
  orb.touches.clear();
  if (T < 6) { orb.lacet = T / 6 * Math.PI * 2; orb.zoom = 17; orb.tangage = 0.3; }
  else if (T < 11) { const k = (T - 6) / 5; orb.lacet = 0; orb.zoom = 17 * Math.exp(Math.sin(k * Math.PI * 2) * 1.1); orb.tangage = 0.3 + 0.5 * Math.sin(k * Math.PI); }
  else if (T < 19) { orb.zoom = 14; orb.tangage = 0.26; orb.lacet = (T - 11) * 0.12; orb.touches.add('ShiftLeft'); const but = T < 15.5 ? [0, -16] : [9, -27], dx = but[0] - perso.pos.x, dz = but[1] - perso.pos.z;
    if (Math.hypot(dx, dz) > 0.6) scenario.dir = [dx, dz]; else scenario.dir = null; }
  else return true;
  return false;
}

function tick(now) {
  const dtMs = dernier ? now - dernier : 16.7, dt = Math.min(0.1, dtMs / 1000); dernier = now;
  const tt = FIGE ? num('t', 0) : now / 1000, c0 = performance.now();
  if (BENCH && !benchFini && frame > 20) { if (!tBench) { tBench = now; mes.enregistre = true; } if (scenario((now - tBench) / 1000)) finBanc(); }
  // déplacement : relatif à la caméra, glisse le long des murs, suit la hauteur du sol
  orb.direction(vdir);
  if (BENCH && scenario.dir && !benchFini) vdir.set(scenario.dir[0], 0, scenario.dir[1]).normalize(); else if (BENCH) vdir.set(0, 0, 0);
  let bouge = false;
  if (vdir.lengthSq() > 0) {
    const v = orb.course ? S.perso.vitesseCourse : S.perso.vitesseMarche, ox = perso.pos.x, oz = perso.pos.z;
    const [nx, nz] = deplacer(ox, oz, hauteurSol(ox, oz) ?? perso.pos.y, ox + vdir.x * v * dt, oz + vdir.z * v * dt);   // (découpé en sous-pas de 15 cm dans deplacer)
    perso.pos.x = nx; perso.pos.z = nz; perso.regardBut = Math.atan2(vdir.x, vdir.z); perso.vitesse = dt > 0 ? Math.hypot(nx - ox, nz - oz) / dt : 0; perso.course = orb.course; bouge = true;
    // contre un mur : si on n'avance plus depuis 0,15 s, on repasse en attente au lieu de rester figé en pleine foulée
    bloque = perso.vitesse < 0.2 ? bloque + dt : 0; const a = bloque > 0.15 ? 'attente' : 'marche';
    if (!Q.has('anim')) { if (perso.anim !== a) perso.phase = 0; perso.anim = a; }
  } else {
    // à l'arrêt : attente. Mode d'inspection : le personnage tourne sur place (et peut marcher sur place) pour montrer ses 8 directions.
    bloque = 0; perso.course = false; const surPlace = S.perso.surPlace || Q.has('anim');
    if (S.perso.tourner && !FIGE) perso.regardBut += dt * THREE.MathUtils.degToRad(S.perso.vitesseTour);
    const a = Q.get('anim') || (surPlace ? 'marche' : 'attente'); if (perso.anim !== a) perso.phase = 0; perso.anim = a; perso.vitesse = a === 'marche' ? S.perso.vitesseMarche : 0;
  }
  // le regard rejoint vite la direction voulue (un demi-tour passe par les directions intermédiaires au lieu de sauter)
  { const T = Math.PI * 2, e = ((perso.regardBut - perso.regard + Math.PI) % T + T) % T - Math.PI; perso.regard += e * (frame < 2 || FIGE ? 1 : 1 - Math.exp(-dt * 18)); }
  const hs = hauteurSol(perso.pos.x, perso.pos.z) ?? perso.pos.y, dy = hs - perso.pos.y;
  if (Math.abs(dy) > 1e-4) { perso.pos.y += dy * (frame < 2 ? 1 : 1 - Math.exp(-dt * 18)); bouge = true; }
  const kz = THREE.MathUtils.smoothstep(frame < 2 ? orb.zoom : orb.dist, 3.5, 9); if (Math.abs(kz - (cadre.k ?? 1)) > 0.002) cadre(kz);
  orb.maj(frame < 2 ? 0 : dt, perso.pos, S.camera, solCamera, 0.85 + 0.4 * kz, dansQuartier);
  const change = perso.maj(FIGE ? 0 : dt, camera, orb.lacetVu, bh, bw, sunDir, S.perso);
  if (frame < 4) sun.shadow.needsUpdate = true;      // la carte d'ombre du décor n'est calculée qu'au début et quand un réglage change
  // ce que le décor sait du personnage : centre du trou (repère caméra), et la carte qui projette son ombre
  UM.uPersoV.value.copy(perso.pos).setY(perso.pos.y + 1.15 * S.perso.taille).applyMatrix4(camera.matrixWorldInverse);
  UM.uOmMap.value = perso.map; UM.uOmPos.value.copy(perso.pos); UM.uOmSun.value.copy(sunDir); UM.uOmA.value.set(perso.mpp, perso.def.ancrage[0], perso.def.ancrage[1], UM.uOmA.value.w);
  UM.uOmF.value.set(perso.caseAtlas[0], perso.caseAtlas[1], perso.caseAtlas[2], UM.uOmF.value.w); UM.uOmCell.value.set(...perso.def.cellule); UM.uOmAtlas.value.set(perso.def.cellule[0] * perso.def.colonnes, perso.def.cellule[1] * perso.def.lignes);
  // maisons qui s'effacent EN ENTIER (fondu de 0,35 s, cinq au plus à la fois) : celle où se trouve la caméra, et toutes celles que
  // traverse la ligne caméra-personnage. Plus de trou partiel dans une maison : il laissait des cadres de fenêtres flottants.
  { const c = camera.position, on = S.camera.trou > 0.01; let n = 0;
    const dx = perso.pos.x - c.x, dz = perso.pos.z - c.z, dy = perso.pos.y + 0.9 - c.y, G = 0.22;
    for (const v of MAISONS) {
      let de = on && c.x > v.x0 - 0.8 && c.x < v.x1 + 0.8 && c.z > v.z0 - 0.8 && c.z < v.z1 + 0.8 && c.y < v.h + 0.8 && c.y > v.y0 - 1;
      if (on && !de) { let t0 = 0, t1 = 1; for (const [o, d, a, b] of [[c.x, dx, v.x0 - G, v.x1 + G], [c.z, dz, v.z0 - G, v.z1 + G]]) { if (Math.abs(d) < 1e-6) { if (o < a || o > b) t0 = 2; } else { const ta = (a - o) / d, tb = (b - o) / d; t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb)); } }
        de = t0 < t1 && Math.min(c.y + dy * t0, c.y + dy * t1) < v.h - 0.6 && Math.max(c.y + dy * t0, c.y + dy * t1) > v.y0 + 0.3; }
      v.f = Math.min(1, Math.max(0, (v.f || 0) + (de ? 1 : -1) * (frame < 3 ? 9 : dt / 0.35))); }
    for (const v of MAISONS.filter(v => v.f > 0).sort((a, b) => b.f - a.f).slice(0, 5)) { UM.uBoite.value[n].set(v.id, 0, 0, 0); UM.uBoiteY.value[n++].set(v.y0, v.f * S.camera.trou); }
    for (; n < 5; n++) UM.uBoiteY.value[n].set(0, 0); }
  if (UI && !BENCH && now - tMemo > 1000) { tMemo = now; try { localStorage.setItem(CLE_POS, JSON.stringify({ x: +perso.pos.x.toFixed(2), z: +perso.pos.z.toFixed(2), regard: Math.round(THREE.MathUtils.radToDeg(perso.regard)), lacet: +THREE.MathUtils.radToDeg(orb.lacet).toFixed(1), tangage: +THREE.MathUtils.radToDeg(orb.tangage).toFixed(1), zoom: +orb.zoom.toFixed(2) })); } catch { /* stockage indisponible */ } }
  // uniformes qui suivent la caméra
  skyU.uInvPV.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert();
  const g = post.fog.uniforms, pe = camera.projectionMatrix.elements;
  vsun.copy(sunDir).transformDirection(camera.matrixWorldInverse); const dv = Math.max(-vsun.z, 0.35);
  g.uSunUv.value.set(0.5 + 0.5 * (pe[0] * vsun.x + pe[8] * vsun.z) / dv, 0.5 + 0.5 * (pe[5] * vsun.y + pe[9] * vsun.z) / dv); g.uSunVis.value = 0.7 + 0.3 * THREE.MathUtils.smoothstep(-vsun.z, -0.6, 0.35);
  // mise au point sur le personnage ; la zone nette s'élargit avec la distance
  const foc = camera.position.distanceTo(tete.copy(perso.pos).setY(perso.pos.y + 0.9)), z = S.flou.zoneNette;
  g.uFocus.value = foc; g.uNearS.value = (0.25 * foc + 0.6) * z; g.uNearR.value = 0.6 * foc + 2; g.uFarS.value = (0.55 * foc + 3) * z; g.uFarR.value = 3.2 * foc + 25;
  // effets animés
  lamps.forEach((L, i) => { L.intensity = L.userData.b * (0.94 + 0.06 * Math.sin(tt * 9 + i * 2.1) * Math.sin(tt * 3.3 + i)); });
  fumee.material.uniforms.uT.value = tt; feuil.material.uniforms.uT.value = tt; for (const m of plume.mats) m.uniforms.uT.value = tt;
  plume.groupe.rotation.y = orb.lacetVu;
  const cpu0 = performance.now() - c0, r0 = performance.now();
  renderer.info.reset(); post.render(scene, camera, tt);
  const cpu = cpu0 + performance.now() - r0;
  mes.image(dtMs, cpu, now, renderer.info.render, [bw, bh], `\n${perso.jeu} · ${perso.anim} ${perso.info.direction}${perso.info.miroir ? ' (miroir)' : ''} ${perso.info.image + 1}/${perso.info.n} · ${perso.vitesse.toFixed(1)} m/s · 1 pixel du dessin = ${perso.info.echelle.toFixed(2)} px d'écran${S.perso.calage !== 'lisse' && S.perso.calage !== 'libre' ? ' → affiché à ' + perso.info.affiche.toFixed(2) : ''}`);
  if (frame === 3) { window.__stats = { appels: renderer.info.render.calls, triangles: renderer.info.render.triangles, texMs: Math.round(tTex - t0), geoMs: Math.round(tGeo - tTex), trisConstruits: world.tris, gpu: GPU, taille: [bw, bh] }; console.log('STATS', JSON.stringify(window.__stats)); }
  const pe2 = tete.copy(perso.pos).project(camera); window.__perso = perso; window.__S = S; window.__orb = orb; window.__dbg = { post, UM, sun, renderer, MSAA_MAX }; window.__marche = { deplacer, hauteurSol, bouche, solCamera }; window.__etat = { x: perso.pos.x, y: perso.pos.y, z: perso.pos.z, lacet: orb.lacet, tangage: orb.tangage, zoom: orb.zoom, dist: orb.dist, leve: orb.leve, dev: orb.dev, camY: camera.position.y, camSol: solCamera(camera.position.x, camera.position.z), dir: perso.info.direction, anim: perso.anim, regard: perso.regard, jeu: perso.jeu, ex: (pe2.x * 0.5 + 0.5) * W, ey: (0.5 - pe2.y * 0.5) * H, img: perso.info.image, nImg: perso.info.n, phase: perso.phase, vitesse: perso.vitesse, echelle: perso.info.echelle, affiche: perso.info.affiche, calX: perso.info.calX, calY: perso.info.calY, image: frame, mes: mes.etat };
  frame++; requestAnimationFrame(tick);
}

function finBanc() {
  benchFini = true; mes.enregistre = false; orb.touches.clear(); scenario.dir = null;
  const b = mes.bilan(), px = new Uint8Array(4), ts = [];
  // coût réel d'une image, hors synchro de l'écran : on rend 40 images d'affilée en attendant la carte graphique après chacune
  for (let i = 0; i < 40; i++) { const q = performance.now(); post.render(scene, camera, i / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); ts.push(performance.now() - q); }
  ts.sort((a, c) => a - c); const med = ts[ts.length >> 1];
  renderer.info.reset(); post.render(scene, camera, 0);
  const txt = `BILAN DU PARCOURS (${(b.images ? 19 : 0)} s : tour complet, zoom, course dans l'escalier)\n\n` +
    `images par seconde, moyenne   ${(1000 / b.moy).toFixed(1)}\n` + `temps par image, moyenne      ${b.moy.toFixed(2)} ms\n` + `temps par image, médiane      ${b.mediane.toFixed(2)} ms\n` + `95 % des images sous          ${b.p95.toFixed(2)} ms\n` + `99 % des images sous          ${b.p99.toFixed(2)} ms\n` + `pire image                    ${b.pire.toFixed(2)} ms\n` + `images tenues à 60 par s      ${(b.sous16 * 100).toFixed(1)} %\n\n` +
    `coût réel d'une image         ${med.toFixed(2)} ms (sans attendre l'écran)\n` + `appels de dessin              ${renderer.info.render.calls}\n` + `triangles                     ${Math.round(renderer.info.render.triangles / 1000)}k\n` + `résolution réelle             ${bw} × ${bh}\n` + `qualité                       ${S.qualite.preset} · MSAA ${S.qualite.anticrenelage} · ombres ${S.ombres.actives ? S.ombres.qualite : 'coupées'} · flou ${S.flou.actif ? 'oui' : 'non'}\n` + `carte graphique               ${GPU}`;
  $('bilan').textContent = txt; $('bilan').style.display = UI ? 'block' : 'none';
  window.__bench = { ...b, coutImage: med, appels: renderer.info.render.calls, triangles: renderer.info.render.triangles, taille: [bw, bh], gpu: GPU, preset: S.qualite.preset, texte: txt }; console.log('BENCH ' + JSON.stringify(window.__bench));
}

manager.onLoad = () => { $('charge').style.display = 'none'; window.__pret = true; requestAnimationFrame(tick); };
