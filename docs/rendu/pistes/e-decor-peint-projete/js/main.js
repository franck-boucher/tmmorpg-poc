// Piste E : un décor peint par IA, projeté sur un relief calculé à partir de sa carte de profondeur.
// Par-dessus : grille tactique, sprites, lumières dynamiques, brume, profondeur de champ.
import * as THREE from 'three';
import { creerCamera, cases, hauteurSol, LAMPES, VUE, TERRASSE_Y, DX_VOISIN } from './scene.js';

const Q = new URLSearchParams(location.search);
const SANS_UI = Q.get('ui') === '0';
const NUIT = Q.get('heure') === 'nuit';
const DEBUG = Q.get('debug') || '';            // relief | profondeur | plat
const DECAL = Q.has('decal') ? parseFloat(Q.get('decal')) : null; // décalage fixe de caméra (preuve de parallaxe)
const MONDE = Q.has('monde');                 // test de raccord : deux morceaux de décor côte à côte
const COUPE = parseFloat(Q.get('coupe') || '5.5'), FONDU = parseFloat(Q.get('fondu') || '0');
const CX = parseFloat(Q.get('cx') || (MONDE ? '5.5' : '0')); // position de la caméra le long de la place
if (SANS_UI) document.body.classList.add('sansui');

// ---------- taille de la scène (16:9) ----------
let W = innerWidth, H = Math.round(W * 9 / 16);
if (H > innerHeight + 110) { H = innerHeight; W = Math.round(H * 16 / 9); }
const conteneur = document.getElementById('scene');
conteneur.style.width = W + 'px'; conteneur.style.height = H + 'px';
const DPR = Math.min(devicePixelRatio || 1, 1.5);

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(DPR); renderer.setSize(W, H);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // la conversion sRGB est faite à la main dans la passe finale
conteneur.insertBefore(renderer.domElement, conteneur.firstChild);
const RW = Math.round(W * DPR), RH = Math.round(H * DPR);

// ---------- chargement ----------
const charger = (src) => new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = ko; im.src = src; });
const [imDecor, imProf, imSprites, infoSprites, imDecor2, imProf2] = await Promise.all([
  charger('assets/decor.jpg'), charger('assets/profondeur.png'), charger('assets/sprites.png'),
  fetch('assets/sprites.json').then((r) => r.json()),
  MONDE ? charger('assets/decor2.jpg') : null, MONDE ? charger('assets/profondeur2.png') : null,
]);
const PW = imProf.width, PH = imProf.height;
function texDecor(im) { const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }
// profondeur : PNG 16 bits (R poids fort, V poids faible) -> texture flottante, filtrée
function texProf(im) {
  const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
  const brut = cx.getImageData(0, 0, PW, PH).data, prof = new Float32Array(PW * PH);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
    const k = (y * PW + x) * 4;
    prof[(PH - 1 - y) * PW + x] = (brut[k] * 256 + brut[k + 1]) / 65535 * 80 + 10; // profondeur vue, en unités
  }
  const t = new THREE.DataTexture(prof, PW, PH, THREE.RedFormat, THREE.FloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

const tSprites = new THREE.Texture(imSprites);
tSprites.colorSpace = THREE.SRGBColorSpace; tSprites.generateMipmaps = false;
tSprites.minFilter = tSprites.magFilter = THREE.LinearFilter; tSprites.needsUpdate = true;

// ---------- caméras ----------
const camRef = creerCamera(W / H);   // la caméra sous laquelle le décor a été peint
const cam = creerCamera(W / H);      // la caméra du jeu (bouge un peu : parallaxe)
const ZOOM = 1.04; cam.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(VUE.fov / 2)) / ZOOM)); cam.updateProjectionMatrix(); // marge : le bord du décor ne doit jamais entrer dans l'image
const CIBLE = new THREE.Vector3(CX, 1.5, -3.5);
const scene = new THREE.Scene();

// ---------- lumières dynamiques ----------
const NL = 8;
const lumPos = Array.from({ length: NL }, () => new THREE.Vector4(0, -100, 0, 1));
const lumCol = Array.from({ length: NL }, () => new THREE.Color(0, 0, 0));
const AMB = NUIT ? new THREE.Color(0.20, 0.27, 0.46) : new THREE.Color(0.80, 0.84, 0.93);
const BRUME = NUIT ? new THREE.Color(0.10, 0.14, 0.24) : new THREE.Color(0.52, 0.61, 0.75);
const U = { // uniformes partagés
  uTemps: { value: 0 }, uAmb: { value: AMB }, uBrume: { value: BRUME },
  uLumPos: { value: lumPos }, uLumCol: { value: lumCol }, uNuit: { value: NUIT ? 1 : 0 },
};
const GLSL_LUM = /* glsl */`
  uniform vec4 uLumPos[${NL}]; uniform vec3 uLumCol[${NL}];
  vec3 eclairage(vec3 P, vec3 N, float enveloppe) {
    vec3 s = vec3(0.);
    for (int i = 0; i < ${NL}; i++) {
      vec3 L = uLumPos[i].xyz - P; float d = length(L); float r = uLumPos[i].w;
      float att = 1. / (1. + (d * d) / (r * r)); att *= att;
      float nl = clamp((dot(N, L / d) + enveloppe) / (1. + enveloppe), 0., 1.);
      s += uLumCol[i] * att * nl;
    }
    return s;
  }
  float bruit(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453),
          c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
  float fbm(vec2 p) { return bruit(p) * .55 + bruit(p * 2.1 + 7.) * .3 + bruit(p * 4.3 + 19.) * .15; }
`;

// ---------- le relief : une grille de points, chacun repoussé à sa profondeur ----------
const PAS = 2; // un sommet tous les 2 pixels de la carte de profondeur
const geoRelief = new THREE.PlaneGeometry(2, 2, PW / PAS, PH / PAS);
const creerRelief = (tDecor, tProf, camPeinte, xMin, xMax) => { const matRelief = new THREE.ShaderMaterial({
  uniforms: { ...U, tDecor: { value: tDecor }, tProf: { value: tProf }, uInvProj: { value: camPeinte.projectionMatrixInverse }, uMonde: { value: camPeinte.matrixWorld }, uBornes: { value: new THREE.Vector3(xMin, xMax, FONDU) },
    uTexel: { value: new THREE.Vector2(1 / PW, 1 / PH) }, uDebug: { value: DEBUG === 'relief' ? 1 : DEBUG === 'profondeur' ? 2 : 0 }, uPlat: { value: DEBUG === 'plat' ? 1 : 0 } },
  vertexShader: /* glsl */`
    uniform sampler2D tProf; uniform mat4 uInvProj, uMonde; uniform float uPlat;
    varying vec2 vUv; varying vec3 vP; varying float vZ;
    vec3 pointMonde(vec2 uv) {
      float z = mix(texture2D(tProf, uv).r, 34., uPlat);
      vec4 r = uInvProj * vec4(uv * 2. - 1., .5, 1.); vec3 d = r.xyz / r.w;
      return (uMonde * vec4(d * (z / -d.z), 1.)).xyz;
    }
    void main() { vUv = uv; vP = pointMonde(uv); vec4 mv = viewMatrix * vec4(vP, 1.); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDecor, tProf; uniform mat4 uInvProj, uMonde; uniform vec2 uTexel; uniform vec3 uAmb, uBrume, uBornes; uniform float uTemps, uDebug, uNuit;
    varying vec2 vUv; varying vec3 vP; varying float vZ;
    ${GLSL_LUM}
    vec3 pointMonde(vec2 uv) {
      float z = texture2D(tProf, uv).r;
      vec4 r = uInvProj * vec4(uv * 2. - 1., .5, 1.); vec3 d = r.xyz / r.w;
      return (uMonde * vec4(d * (z / -d.z), 1.)).xyz;
    }
    void main() {
      // raccord entre deux morceaux : coupe franche, ou fondu tramé sur une bande
      float h = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) - .5;
      float xr = vP.x + h * uBornes.z; if (xr < uBornes.x || xr >= uBornes.y) discard;
      vec3 alb = texture2D(tDecor, vUv).rgb;
      // normale reconstruite depuis la profondeur (la peinture n'en a pas)
      vec2 e = uTexel * 2.5;
      vec3 dx = pointMonde(vUv + vec2(e.x, 0.)) - pointMonde(vUv - vec2(e.x, 0.));
      vec3 dy = pointMonde(vUv + vec2(0., e.y)) - pointMonde(vUv - vec2(0., e.y));
      vec3 N = normalize(cross(dx, dy)); if (dot(N, cameraPosition - vP) < 0.) N = -N;
      // ce qui émet déjà de la lumière dans la peinture (fenêtres, lanternes) reste allumé la nuit
      float chaud = smoothstep(.16, .42, alb.r - alb.b) * smoothstep(.30, .52, alb.g);
      chaud *= .9 + .1 * sin(uTemps * 2.3 + floor(vUv.x * 40.) * 1.7); // les fenêtres vivent un peu
      vec3 col = alb * uAmb;
      col = mix(col, alb * (1. + .6 * uNuit) , chaud);
      col += alb * eclairage(vP, N, .35);
      // brume : avec la distance, et en nappes basses qui dérivent dans le fond
      float loin = smoothstep(40., 72., vZ);
      float nappe = fbm(vP.xz * .22 + vec2(uTemps * .05, 0.)) * smoothstep(-6., -13., vP.z) * (1. - smoothstep(2.5, 8.5, vP.y));
      col = mix(col, uBrume, clamp(loin * .62 + nappe * .42, 0., .9));
      if (uDebug > 1.5) col = vec3(1. - clamp((vZ - 24.) / 30., 0., 1.));
      else if (uDebug > .5) col = (N * .5 + .5) * .8;
      gl_FragColor = vec4(col, 1.);
    }`,
});
const relief = new THREE.Mesh(geoRelief, matRelief); relief.frustumCulled = false; scene.add(relief); return relief; };
creerRelief(texDecor(imDecor), texProf(imProf), camRef, -1e3, MONDE ? COUPE : 1e3);
if (MONDE) creerRelief(texDecor(imDecor2), texProf(imProf2), creerCamera(W / H, DX_VOISIN), COUPE, 1e3);

// ---------- la grille tactique, posée aux vraies hauteurs du sol ----------
const HEROS = [
  { nom: 'gardien', i: 2, j: 3 }, { nom: 'archere', i: 0, j: 5 }, { nom: 'mage', i: 1, j: 4 }, { nom: 'soigneuse', i: 0, j: 3 },
];
const ENNEMIS = [
  { nom: 'oublie1', i: 4, j: 4 }, { nom: 'oublie2', i: 6, j: 3 }, { nom: 'chevalier', i: 5, j: 1 },
];
const ACTIF = HEROS[0];
const typeCase = (c) => {
  if (c.i === ACTIF.i && c.j === ACTIF.j) return 3;
  if (ENNEMIS.some((e) => Math.abs(e.i - c.i) + Math.abs(e.j - c.j) <= (e.nom === 'chevalier' ? 0 : 1))) return 2;
  const d = Math.abs(c.i - ACTIF.i) + Math.abs(c.j - ACTIF.j);
  if (d <= 3 && c.j >= 2 && !HEROS.some((h) => h.i === c.i && h.j === c.j)) return 1;
  return 0;
};
{
  const pos = [], uvs = [], typ = [], idx = []; let n = 0;
  for (const c of cases()) {
    const m = 0.03, x0 = c.x + m, x1 = c.x + 1 - m, z0 = c.z + m, z1 = c.z + 1 - m;
    const h = (x, z) => (c.escalier ? hauteurSol(c.x + .5, z) : c.y) + 0.02;
    pos.push(x0, h(x0, z0), z0, x1, h(x1, z0), z0, x1, h(x1, z1), z1, x0, h(x0, z1), z1);
    uvs.push(0, 0, 1, 0, 1, 1, 0, 1); const t = typeCase(c); typ.push(t, t, t, t);
    idx.push(n, n + 2, n + 1, n, n + 3, n + 2); n += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('type', new THREE.Float32BufferAttribute(typ, 1)); g.setIndex(idx);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { ...U, uSurvol: { value: new THREE.Vector2(-99, -99) } },
    vertexShader: /* glsl */`attribute float type; varying vec2 vUv; varying float vT; varying vec3 vP;
      void main() { vUv = uv; vT = type; vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz *= 1. - .16 / length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`varying vec2 vUv; varying float vT; varying vec3 vP; uniform float uTemps; uniform vec2 uSurvol;
      void main() {
        vec2 b = min(vUv, 1. - vUv); float bord = min(b.x, b.y);
        float trait = 1. - smoothstep(.0, .045, bord);            // liseré fin
        float coin = (1. - smoothstep(.0, .05, bord)) * step(max(b.x, b.y), .26); // coins renforcés
        vec3 c = vec3(.92, .9, .82); float a = trait * .28 + coin * .36;
        if (vT > 2.5) { c = vec3(1., .82, .42); a = trait * .9 + .16 + .06 * sin(uTemps * 3.); }
        else if (vT > 1.5) { c = vec3(.95, .32, .26); a = trait * .55 + coin * .3 + .13; }
        else if (vT > .5) { c = vec3(.50, .78, .98); a = trait * .5 + coin * .3 + .10; }
        if (floor(vP.x) == uSurvol.x && floor(vP.z) == uSurvol.y) a += .22;
        gl_FragColor = vec4(c, a);
      }`,
  });
  const grille = new THREE.Mesh(g, m); grille.renderOrder = 1; scene.add(grille);
  // survol à la souris : rayon contre les deux hauteurs de sol
  const rc = new THREE.Raycaster(), souris = new THREE.Vector2();
  addEventListener('mousemove', (ev) => {
    const r = renderer.domElement.getBoundingClientRect();
    souris.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(souris, cam);
    let trouve = false;
    for (const y of [TERRASSE_Y, 0]) {
      const t = (y - rc.ray.origin.y) / rc.ray.direction.y; const p = rc.ray.origin.clone().addScaledVector(rc.ray.direction, t);
      const okHaut = y === TERRASSE_Y && p.z < 0 && p.z >= -2, okBas = y === 0 && p.z >= 0 && p.z < 4;
      if ((okHaut || okBas) && p.x >= -4 && p.x < 4) { m.uniforms.uSurvol.value.set(Math.floor(p.x), Math.floor(p.z)); trouve = true; break; }
    }
    if (!trouve) m.uniforms.uSurvol.value.set(-99, -99);
  });
}

// ---------- les sprites ----------
const ECH = 0.95 / ZOOM / (VUE.hauteur / (2 * 34 * Math.tan(THREE.MathUtils.degToRad(VUE.fov / 2)))); // 1 pixel d'art = 0,85 pixel d'écran (à 900 px de haut)
const { caseL, caseH, n: NS, sprites: SP } = infoSprites;
const geoSprite = new THREE.PlaneGeometry(1, 1); geoSprite.translate(0, 0.5, 0);
const matOmbre = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz *= 1. - .4 / length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
  fragmentShader: /* glsl */`varying vec2 vUv; void main() { float d = length((vUv - .5) * 2.); gl_FragColor = vec4(.02, .02, .05, .72 * (1. - smoothstep(.2, 1., d))); }`,
});
const unites = [];
function poserUnite(u, ennemi) {
  const s = SP[u.nom], x = -4 + u.i + .5, z = -2 + u.j + .5, y = hauteurSol(x, z);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, tAtlas: { value: tSprites }, uCase: { value: s.case }, uNb: { value: NS }, uTaille: { value: new THREE.Vector2(caseL, caseH) },
      uPhase: { value: Math.random() * 6 }, uH: { value: s.h }, uEmis: { value: u.nom === 'chevalier' ? 1 : .0 } },
    vertexShader: /* glsl */`varying vec2 vUv; varying vec3 vP; varying float vZ;
      void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.); vP = wp.xyz; vec4 mv = viewMatrix * wp; vZ = -mv.z; mv.xyz *= 1. - .55 / length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tAtlas; uniform float uCase, uNb, uTemps, uPhase, uH, uEmis, uNuit; uniform vec2 uTaille; uniform vec3 uAmb, uBrume;
      varying vec2 vUv; varying vec3 vP; varying float vZ;
      ${GLSL_LUM}
      void main() {
        vec2 px = vUv * uTaille;
        // respiration : le haut du corps descend d'un pixel d'art, par à-coups
        float souffle = step(.5, fract(uTemps * .55 + uPhase));
        if (px.y > uH * .42) px.y = min(px.y + souffle, uTaille.y - .5);
        // filtrage net : pixels carrés sans scintillement, même à une échelle non entière
        vec2 c = floor(px) + .5, d = px - c; vec2 fw = max(fwidth(px), vec2(1e-4)); px = c + clamp(d / fw, -.5, .5);
        vec4 t = texture2D(tAtlas, vec2((uCase + px.x / uTaille.x) / uNb, px.y / uTaille.y));
        if (t.a < .5) discard;
        vec3 alb = t.rgb / max(t.a, .001);
        float lum = dot(alb, vec3(.2126, .7152, .0722));
        // lame qui luit (chevalier) : les pixels très clairs et froids ne sont pas assombris
        float lame = uEmis * smoothstep(.38, .62, alb.b) * smoothstep(-.02, .08, alb.b - alb.r);
        // lanterne et cristal : petits pixels chauds très clairs
        float braise = smoothstep(.55, .85, alb.r) * smoothstep(.18, .4, alb.r - alb.b) * (1. - uEmis);
        vec3 N = normalize(vec3(0., .35, 1.));
        vec3 col = alb * uAmb * .80 + alb * eclairage(vP + vec3(0., .2, .3), N, .6) * 1.5;
        col *= mix(.72, 1., smoothstep(0., uH * .22, vUv.y * uTaille.y));     // les pieds dans l'ombre : le sprite touche le sol
        col = mix(col, vec3(dot(col, vec3(.3, .6, .1))), .10);          // un peu moins saturé que la planche d'origine
        col = mix(col, alb * vec3(1.5, 1.9, 2.3), lame);
        col = mix(col, alb * 1.5, braise * .8);
        col = mix(col, uBrume, smoothstep(37., 60., vZ) * .8);
        gl_FragColor = vec4(col, 1.);
      }`,
  });
  const m = new THREE.Mesh(geoSprite, mat);
  m.scale.set(caseL * ECH, caseH * ECH, 1);
  m.userData = { ancre: new THREE.Vector3(x, y, z), dx: (caseL / 2 - s.pied) * ECH };
  m.renderOrder = 3; scene.add(m);
  const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matOmbre); o.rotation.x = -Math.PI / 2;
  o.scale.set(s.l * ECH * (ennemi ? 1.0 : .92), .52, 1); o.position.set(x, y + .03, z + .02); o.renderOrder = 2; scene.add(o);
  unites.push({ ...u, mesh: m, x, y, z, s });
}
HEROS.forEach((u) => poserUnite(u, false)); ENNEMIS.forEach((u) => poserUnite(u, true));
const trouver = (nom) => unites.find((u) => u.nom === nom);

// ---------- feuilles qui tombent, fumée des cheminées ----------
{
  const N = 90, base = new Float32Array(N * 3), alea = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) { base.set([-13 + Math.random() * 26, 0, -8 + Math.random() * 15], k * 3); alea.set([Math.random(), Math.random(), Math.random()], k * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(base, 3)); g.setAttribute('alea', new THREE.BufferAttribute(alea, 3));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: RH / 900 } }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`attribute vec3 alea; uniform float uTemps, uPx; varying vec3 vC; varying float vR;
      void main() { float t = uTemps * (.25 + alea.x * .25) + alea.y * 40.; float h = 7.5 * (1. - fract(t * .12));
        vec3 p = position + vec3(sin(t * 1.3 + alea.z * 6.) * .5 + t * .08 * (alea.z - .3), h, cos(t * .9 + alea.x * 6.) * .3);
        vC = mix(vec3(.62, .20, .05), vec3(.80, .50, .10), alea.z); vR = t * 2. + alea.x * 6.;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (3. + alea.y * 2.5) * uPx; }`,
    fragmentShader: /* glsl */`varying vec3 vC; varying float vR; uniform vec3 uAmb;
      void main() { vec2 q = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
        if (abs(q.x) > .46 || abs(q.y) > .26) discard; gl_FragColor = vec4(vC * uAmb * .55, .95); }` });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 4; scene.add(p);
}
{
  const cheminees = [[-8.0, 6.9, -6.6], [1.45, 6.6, -7.75], [8.3, 7.5, -6.7]], N = 8;
  const pos = [], alea = [];
  for (const c of cheminees) for (let k = 0; k < N; k++) { pos.push(...c); alea.push(k / N, Math.random(), Math.random()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('alea', new THREE.Float32BufferAttribute(alea, 3));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: RH / 900 } }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`attribute vec3 alea; uniform float uTemps, uPx; varying float vA;
      void main() { float a = fract(alea.x + uTemps * .07); vec3 p = position + vec3(a * 1.6 + sin(a * 5. + alea.y * 6.) * .25, a * 3.2, 0.);
        vA = sin(a * 3.1416) * .34; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (14. + a * 46.) * uPx; }`,
    fragmentShader: /* glsl */`varying float vA; uniform vec3 uBrume; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(uBrume * 1.08, vA * (1. - smoothstep(.2, 1., d))); }` });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 4; scene.add(p);
}

// ---------- halos des réverbères (petits disques additifs qui vacillent) ----------
{
  const pos = []; LAMPES.forEach((l) => pos.push(l[0], l[1] + 2.07, l[2]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: RH / 900 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`uniform float uTemps, uPx, uNuit; varying float vF;
      void main() { vF = .8 + .2 * sin(uTemps * 9. + position.x * 3.) * sin(uTemps * 5.3 + position.z); vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz *= 1. - .6 / length(mv.xyz); gl_Position = projectionMatrix * mv; gl_PointSize = (70. + 50. * uNuit) * uPx; }`,
    fragmentShader: /* glsl */`varying float vF; uniform float uNuit; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(1. - clamp(d, 0., 1.), 2.6); gl_FragColor = vec4(vec3(1., .62, .26) * a * vF * (.34 + .5 * uNuit), 1.); }` });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 5; scene.add(p);
}

// ---------- la lame du chevalier : un halo froid ----------
{
  const ch = trouver('chevalier');
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([ch.x - .62, ch.y + .42, ch.z + .05], 3));
  const m = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: RH / 900 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`uniform float uPx; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 120. * uPx; }`,
    fragmentShader: /* glsl */`uniform float uTemps; void main() { vec2 q = (gl_PointCoord - .5) * 2.; q = vec2(q.x * .8 + q.y * .45, (q.y * .8 - q.x * .45) * 2.2); float a = pow(1. - clamp(length(q), 0., 1.), 2.2);
      gl_FragColor = vec4(vec3(.25, .7, 1.) * a * (.5 + .08 * sin(uTemps * 2.3)), 1.); }` });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 6; scene.add(p);
}

// ---------- post-traitement : profondeur de champ, halo, étalonnage ----------
const cible = new THREE.WebGLRenderTarget(RW, RH, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(RW, RH) });
const ciblePdc = new THREE.WebGLRenderTarget(RW, RH, { type: THREE.HalfFloatType });
const q4 = () => new THREE.WebGLRenderTarget(RW >> 2, RH >> 2, { type: THREE.HalfFloatType });
const haloA = q4(), haloB = q4();
const ecran = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); const scEcran = new THREE.Scene(); scEcran.add(ecran); const camEcran = new THREE.Camera();
const VS = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const passe = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });
const matPdc = passe(/* glsl */`
  uniform sampler2D tCol, tZ; uniform vec2 uPx; uniform float uPres, uLoin, uActif; varying vec2 vUv;
  float zVue(vec2 uv) { float d = texture2D(tZ, uv).r; return (uPres * uLoin) / (uLoin - d * (uLoin - uPres)); }
  float flouA(float z) { return clamp(max(min((z - 36.) / 14., .6), (27.5 - z) / 2.4), 0., 1.); } // net sur la zone de combat
  void main() {
    float c0 = flouA(zVue(vUv)); vec3 s = texture2D(tCol, vUv).rgb; float w = 1.;
    if (uActif > .5) for (int i = 1; i <= 22; i++) {
      float a = float(i) * 2.39996, r = sqrt(float(i) / 22.);
      vec2 o = vec2(cos(a), sin(a)) * r * 6.5 * uPx;
      float ci = flouA(zVue(vUv + o));
      float p = max(c0, ci) >= r ? 1. : 0.;   // un voisin n'est compté que si l'un des deux est assez flou pour l'atteindre
      s += texture2D(tCol, vUv + o * c0).rgb * p; w += p; // un pixel net ne va pas chercher loin : il reste net
    }
    gl_FragColor = vec4(s / w, 1.);
  }`, { tCol: { value: cible.texture }, tZ: { value: cible.depthTexture }, uPx: { value: new THREE.Vector2(RH / 900 / RW, RH / 900 / RH) }, uPres: { value: VUE.pres }, uLoin: { value: VUE.loin }, uActif: { value: Q.get('pdc') === '0' ? 0 : 1 } });
const matSeuil = passe(/* glsl */`uniform sampler2D tCol; varying vec2 vUv;
  void main() { vec3 c = texture2D(tCol, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.42, .9, l), 1.); }`, { tCol: { value: ciblePdc.texture } });
const matFlou = passe(/* glsl */`uniform sampler2D tCol; uniform vec2 uDir; varying vec2 vUv;
  void main() { vec3 s = texture2D(tCol, vUv).rgb * .2; for (int i = 1; i <= 6; i++) { float w = .4 * exp(-float(i * i) / 14.) / 2.6; s += (texture2D(tCol, vUv + uDir * float(i) * 1.5).rgb + texture2D(tCol, vUv - uDir * float(i) * 1.5).rgb) * w; } gl_FragColor = vec4(s, 1.); }`,
  { tCol: { value: null }, uDir: { value: new THREE.Vector2() } });
const matFinal = passe(/* glsl */`uniform sampler2D tCol, tHalo; uniform float uTemps, uNuit; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tCol, vUv).rgb + texture2D(tHalo, vUv).rgb * .55;
    float l = dot(c, vec3(.2126, .7152, .0722));
    c = mix(vec3(l), c, .92);                                   // légère désaturation
    c *= mix(vec3(.90, .96, 1.08), vec3(1.06, 1., .93), smoothstep(.02, .5, l)); // ombres froides, lumières chaudes
    c = c * (1. + c * .12) / (1. + c * .32) * 1.22;             // épaule douce
    vec2 v = vUv - .5; c *= 1. - dot(v, v) * .75;               // vignette
    c = pow(max(c, 0.), vec3(1. / 2.2));
    c += (fract(sin(dot(vUv * 913. + uTemps, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .012; // grain
    gl_FragColor = vec4(c, 1.);
  }`, { tCol: { value: ciblePdc.texture }, tHalo: { value: haloA.texture }, uTemps: U.uTemps, uNuit: U.uNuit });
function jouer(mat, vers) { ecran.material = mat; renderer.setRenderTarget(vers); renderer.render(scEcran, camEcran); }

// ---------- boucle ----------
const mesure = document.getElementById('mesure'); if (!Q.has('mesure')) mesure.style.display = 'none';
let dernier = performance.now(), lisse = 0, nImg = 0;
const CHARGE = Math.max(1, parseInt(Q.get('charge') || '1', 10));
const droite = new THREE.Vector3();
function image(maint) {
  const t = maint / 1000; U.uTemps.value = t;
  // la caméra dérive doucement : c'est le relief qui donne la parallaxe
  const dxCam = DECAL !== null ? DECAL : Math.sin(t * 0.25) * 0.45, dyCam = DECAL !== null ? 0 : Math.sin(t * 0.17 + 1.) * 0.15;
  cam.position.copy(camRef.position).add(new THREE.Vector3(dxCam + CX, dyCam, 0)); cam.lookAt(CIBLE); cam.updateMatrixWorld();
  // sprites face à la caméra, pivot aux pieds
  droite.setFromMatrixColumn(cam.matrixWorld, 0);
  for (const u of unites) { u.mesh.quaternion.copy(cam.quaternion); u.mesh.position.copy(u.mesh.userData.ancre).addScaledVector(droite, u.mesh.userData.dx); }
  // lumières : réverbères qui vacillent, lame du chevalier, lanterne, cristal
  let k = 0;
  for (const l of LAMPES) {
    const f = .85 + .15 * Math.sin(t * 9 + k * 2.1) * Math.sin(t * 5.3 + k) ;
    lumPos[k].set(l[0], l[1] + 2.05, l[2] + .15, NUIT ? 3.4 : 2.4); lumCol[k].setRGB(1.0, .62, .28).multiplyScalar((NUIT ? 2.6 : .55) * f); k++;
  }
  const ch = trouver('chevalier'); lumPos[k].set(ch.x - .7, ch.y + .35, ch.z + .5, 2.0); lumCol[k].setRGB(.30, .78, 1.0).multiplyScalar((NUIT ? 2.4 : 1.1) * (.9 + .1 * Math.sin(t * 2.3))); k++;
  const so = trouver('soigneuse'); lumPos[k].set(so.x - .45, so.y + .5, so.z + .3, 1.3); lumCol[k].setRGB(1.0, .66, .3).multiplyScalar(NUIT ? 1.6 : .6); k++;
  const ma = trouver('mage'); lumPos[k].set(ma.x - .5, ma.y + 1.4, ma.z + .3, 1.1); lumCol[k].setRGB(1.0, .7, .3).multiplyScalar(NUIT ? 1.2 : .4); k++;

  let appels = 0;
  for (let c = 0; c < CHARGE; c++) { // CHARGE > 1 : on rend plusieurs fois la même image pour mesurer le coût réel
  renderer.setRenderTarget(cible); renderer.render(scene, cam); appels = renderer.info.render.calls;
  jouer(matPdc, ciblePdc);
  jouer(matSeuil, haloA);
  matFlou.uniforms.tCol.value = haloA.texture; matFlou.uniforms.uDir.value.set(4 / RW, 0); jouer(matFlou, haloB);
  matFlou.uniforms.tCol.value = haloB.texture; matFlou.uniforms.uDir.value.set(0, 4 / RH); jouer(matFlou, haloA);
  jouer(matFinal, null);
  }

  const dt = maint - dernier; dernier = maint; nImg++;
  if (nImg > 5) lisse = lisse ? lisse * .95 + dt * .05 : dt;
  if (nImg % 5 === 0) { const txt = `${lisse.toFixed(1)} ms entre images${CHARGE > 1 ? ' (rendu x' + CHARGE + ')' : ''} · ${appels + 5} appels · ${Math.round(geoRelief.index.count / 3 / 1000)} k triangles`; mesure.textContent = txt; document.documentElement.dataset.mesure = txt; }
  requestAnimationFrame(image);
}

// ordre de jeu : têtes découpées dans l'atlas
{
  const ordre = document.getElementById('ordre');
  const tete = (u, ennemi, actif) => { const s = SP[u.nom], d = document.createElement('div'); d.className = 'tete' + (ennemi ? ' ennemi' : '') + (actif ? ' actif' : '');
    d.style.backgroundImage = 'url(assets/sprites.png)'; d.style.backgroundPosition = `${-(s.case * caseL + s.pied - 17)}px ${-(caseH - s.h + (u.nom === 'gardien' ? 14 : u.nom === 'mage' ? 16 : 2))}px`; return d; };
  HEROS.forEach((u, k) => ordre.appendChild(tete(u, false, k === 0)));
  const sep = document.createElement('div'); sep.className = 'sep'; ordre.appendChild(sep);
  ENNEMIS.forEach((u) => ordre.appendChild(tete(u, true, false)));
}
window.addEventListener('error', (e) => { document.documentElement.dataset.erreur = String(e.message); });
requestAnimationFrame(image);
