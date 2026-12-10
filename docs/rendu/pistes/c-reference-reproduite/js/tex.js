// Textures procédurales "haute densité" : chaque matière est calculée pixel par pixel (hauteur + couleur),
// puis la normal map est déduite de la hauteur. Aucune image n'est chargée.
// Une texture couvre TS x TS unités du monde (1 unité = 1 case), en 512 px : environ 256 px par case.
import * as THREE from 'three';

export const TS = 2; // unités du monde couvertes par une texture
export function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
export function hash2(x, y, s = 0) { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
const mod = (a, P) => ((a % P) + P) % P;
function vnoise(x, y, P, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(mod(xi, P), mod(yi, P), s), b = hash2(mod(xi + 1, P), mod(yi, P), s), c = hash2(mod(xi, P), mod(yi + 1, P), s), d = hash2(mod(xi + 1, P), mod(yi + 1, P), s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// bruit fractal qui se raccorde sur ses bords (u, v dans 0..1), fx/fy = fréquences de base
export function fbm(u, v, fx, fy, s, oct = 4) {
  let a = 0, amp = 0.5, t = 0, X = fx, Y = fy;
  for (let o = 0; o < oct; o++) { a += amp * vnoiseXY(u * X, v * Y, X, Y, s + o * 17); t += amp; amp *= 0.5; X *= 2; Y *= 2; }
  return a / t;
}
function vnoiseXY(x, y, PX, PY, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(mod(xi, PX), mod(yi, PY), s), b = hash2(mod(xi + 1, PX), mod(yi, PY), s), c = hash2(mod(xi, PX), mod(yi + 1, PY), s), d = hash2(mod(xi + 1, PX), mod(yi + 1, PY), s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

// cellules de Voronoï raccordées : renvoie [bord, id, d1]
function cells(x, y, GX, GY, jit, s, sq = 0) {
  const yi = Math.floor(y); let d1 = 9, d2 = 9, id = 0;
  for (let j = -1; j <= 1; j++) { const cy = yi + j, my = mod(cy, GY), sh = sq ? (my % 2) * 0.5 + (hash2(my, 3, s) - 0.5) * 0.3 : 0, xi = Math.floor(x - sh); for (let i = -1; i <= 1; i++) {
    const cx = xi + i, mx = mod(cx, GX);
    const px = cx + sh + 0.5 + (hash2(mx, my, s) - 0.5) * jit, py = cy + 0.5 + (hash2(mx, my, s + 7) - 0.5) * jit * (sq ? 0.5 : 1);
    const ax = Math.abs(px - x), ay = Math.abs(py - y), d = sq ? Math.pow(ax * ax * ax * ax + ay * ay * ay * ay, 0.25) : Math.hypot(ax, ay);
    if (d < d1) { d2 = d1; d1 = d; id = mx * 131 + my * 17 + 1; } else if (d < d2) d2 = d;
  } }
  return [d2 - d1, id, d1];
}

function make(n, fn, o = {}) {
  const H = new Float32Array(n * n), cv = document.createElement('canvas'); cv.width = cv.height = n;
  const ctx = cv.getContext('2d'), im = ctx.createImageData(n, n), D = im.data;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const r = fn((x + 0.5) / n, (y + 0.5) / n), i = y * n + x;
    H[i] = r[3];
    D[i * 4] = Math.max(0, Math.min(255, r[0] * 255)); D[i * 4 + 1] = Math.max(0, Math.min(255, r[1] * 255)); D[i * 4 + 2] = Math.max(0, Math.min(255, r[2] * 255)); D[i * 4 + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
  const cn = document.createElement('canvas'); cn.width = cn.height = n;
  const xn = cn.getContext('2d'), imn = xn.createImageData(n, n), N = imn.data, k = (o.bump ?? 3) * n / 512;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const l = H[y * n + mod(x - 1, n)], r = H[y * n + mod(x + 1, n)], u = H[mod(y - 1, n) * n + x], d = H[mod(y + 1, n) * n + x];
    let nx = (l - r) * k, ny = (d - u) * k, nz = 1; const L = Math.hypot(nx, ny, nz); nx /= L; ny /= L; nz /= L;
    const i = (y * n + x) * 4; N[i] = (nx * 0.5 + 0.5) * 255; N[i + 1] = (ny * 0.5 + 0.5) * 255; N[i + 2] = (nz * 0.5 + 0.5) * 255; N[i + 3] = 255;
  }
  xn.putImageData(imn, 0, 0);
  const map = new THREE.CanvasTexture(cv), normalMap = new THREE.CanvasTexture(cn);
  for (const t of [map, normalMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; }
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, normalMap, canvas: cv };
}

const MOSS = [0.30, 0.34, 0.15];
const defs = {
  // moellons : pierres irrégulières plus larges que hautes, joints creusés et sombres
  rubble: [(u, v) => {
    const [e, id, d1] = cells(u * 8, v * 13, 8, 13, 0.7, 3, 1);
    const k = hash2(id, 1, 5), k2 = hash2(id, 2, 5), g = fbm(u, v, 48, 48, 9, 3), big = fbm(u, v, 3, 3, 21, 3);
    const stone = sst(0.03, 0.2, e), L = 0.36 + k * 0.2;
    let c = [L * (1.0 + (k2 - 0.5) * 0.1), L * 0.985, L * (0.94 - (k2 - 0.5) * 0.14)];
    c = c.map(x => x * (0.78 + g * 0.44) * (0.85 + big * 0.3) * (0.75 + 0.25 * sst(0.0, 0.5, e)));
    c = mix3([0.11, 0.10, 0.095], c, stone);
    const m = sst(0.56, 0.72, fbm(u, v, 4, 4, 33, 4)) * (1 - stone * 0.65); c = mix3(c, MOSS, m * 0.8);
    return [...c, stone * (0.7 + k * 0.3) + g * 0.12];
  }, { bump: 5 }],
  // pavés : cellules plus rondes, bombées, joints de terre
  cobble: [(u, v) => {
    const [e, id, d1] = cells(u * 8, v * 10, 8, 10, 0.62, 11, 1);
    const k = hash2(id, 1, 15), k2 = hash2(id, 2, 15), g = fbm(u, v, 64, 64, 19, 3), big = fbm(u, v, 2, 2, 41, 4);
    const stone = sst(0.05, 0.24, e), L = 0.3 + k * 0.11;
    let c = [L * (1.0 + (k2 - 0.5) * 0.12), L, L * (1.0 - (k2 - 0.5) * 0.16)];
    c = c.map(x => x * (0.85 + g * 0.3) * (0.78 + big * 0.4) * (0.8 + 0.2 * sst(0.0, 0.55, e)));
    c = mix3([0.17, 0.15, 0.125], c, stone);
    const m = sst(0.6, 0.75, fbm(u, v, 3, 3, 53, 4)) * (1 - stone * 0.8); c = mix3(c, MOSS, m * 0.7);
    return [...c, stone * (0.6 + 0.4 * (1 - d1 * d1 * 2)) + g * 0.08];
  }, { bump: 4 }],
  // pierre de taille : assises régulières, blocs de largeurs variées, chanfrein, coulures, mousse dans les joints
  ashlar: [(u, v) => {
    const R = 6, ry = v * R, row = Math.floor(ry), fy = ry - row;
    const N = 2, off = hash2(row, 3, 71) * 2.0; let x = mod(u * N + off, N); const bi = Math.floor(x); let fx = x - bi;
    const split = 0.35 + hash2(row, bi, 77) * 0.3, sub = fx < split ? 0 : 1;
    const w = sub ? 1 - split : split; fx = sub ? (fx - split) : fx;
    const ex = Math.min(fx, w - fx) * (TS / N), ey = Math.min(fy, 1 - fy) * (TS / R), e = Math.min(ex, ey);
    const id = row * 37 + bi * 5 + sub + 1, k = hash2(id, 1, 81), k2 = hash2(id, 2, 81);
    const g = fbm(u, v, 56, 56, 87, 3), streak = fbm(u, v, 14, 2, 91, 3), big = fbm(u, v, 3, 3, 95, 3);
    const stone = sst(0.004, 0.03, e), L = 0.36 + k * 0.12;
    let c = [L * (1.01 + (k2 - 0.5) * 0.06), L, L * (0.94 - (k2 - 0.5) * 0.08)];
    c = c.map(x => x * (0.84 + g * 0.3) * (0.74 + streak * 0.5) * (0.85 + big * 0.3));
    c = mix3([0.13, 0.12, 0.105], c, stone);
    const m = sst(0.5, 0.7, fbm(u, v, 5, 5, 99, 4)) * (1 - sst(0.0, 0.07, e) * 0.75); c = mix3(c, MOSS, m * 0.85);
    return [...c, stone * 0.8 + g * 0.1];
  }, { bump: 4 }],
  // pavés équarris posés en rangs (terrasse haute), d'après le carré de sol de ref-vegetal.png
  setts: [(u, v) => {
    const R = 9, ry = v * R + (fbm(u, v, 4, 4, 201, 2) - 0.5) * 0.25, row = Math.floor(ry), fy = ry - row, rm = mod(row, R);
    const N = 7, off = hash2(rm, 3, 203) * N; let x = mod(u * N + off, N); const bi = Math.floor(x); let fx = x - bi;
    const split = 0.38 + hash2(rm, bi, 205) * 0.24, sub = fx < split ? 0 : 1, w = sub ? 1 - split : split; fx = sub ? fx - split : fx;
    const ex = Math.min(fx, w - fx) * (TS / N), ey = Math.min(fy, 1 - fy) * (TS / R), e = Math.min(ex, ey), cr = Math.min(ex, ey) + 0.6 * Math.max(0, 0.03 - Math.max(ex, ey) * 0.0);
    const id = rm * 37 + bi * 5 + sub + 1, k = hash2(id, 1, 207), k2 = hash2(id, 2, 207), g = fbm(u, v, 60, 60, 209, 3), big = fbm(u, v, 3, 3, 211, 4);
    const rnd = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - ex / 0.03), 2) - Math.pow(Math.max(0, 1 - ey / 0.03), 2)));
    const stone = sst(0.25, 0.75, rnd), L = 0.31 + k * 0.13;
    let c = [L * (1.0 + (k2 - 0.5) * 0.1), L, L * (1.0 - (k2 - 0.5) * 0.14)].map(x => x * (0.84 + g * 0.3) * (0.76 + big * 0.45) * (0.8 + 0.2 * rnd));
    c = mix3([0.16, 0.14, 0.115], c, stone);
    const m = sst(0.58, 0.74, fbm(u, v, 4, 4, 213, 4)) * (1 - stone * 0.8); c = mix3(c, MOSS, m * 0.75);
    return [...c, stone * 0.7 + rnd * 0.2 + g * 0.08];
  }, { bump: 4 }],
  // pierre lisse (marches, couronnements, balustres)
  stone: [(u, v) => {
    const g = fbm(u, v, 40, 40, 101, 4), big = fbm(u, v, 4, 4, 103, 4), pit = sst(0.72, 0.8, fbm(u, v, 90, 90, 107, 2));
    const L = 0.39 * (0.8 + g * 0.3) * (0.72 + big * 0.55) * (1 - pit * 0.35);
    let c = [L * 1.01, L, L * 0.94]; c = mix3(c, MOSS, sst(0.62, 0.8, fbm(u, v, 6, 6, 109, 4)) * 0.6);
    return [...c, g * 0.25 - pit * 0.3];
  }, { bump: 2.5 }],
  // ardoise : bleu-gris, stries dans le sens de la pente
  slate: [(u, v) => {
    const g = fbm(u, v, 60, 8, 111, 3), big = fbm(u, v, 5, 5, 113, 3), f = fbm(u, v, 80, 80, 115, 2);
    const L = 0.155 * (0.7 + g * 0.6) * (0.75 + big * 0.5) * (0.85 + f * 0.3);
    return [L * 0.8, L * 1.0, L * 1.3, g * 0.3 + f * 0.15];
  }, { bump: 2.5 }],
  // enduit ocre sale, taches, fissures, plaques tombées
  plaster: [(u, v) => {
    const big = fbm(u, v, 3, 3, 121, 4), g = fbm(u, v, 48, 48, 123, 3), st = fbm(u, v, 10, 2, 125, 3);
    const cr = Math.abs(fbm(u, v, 7, 7, 127, 4) - 0.5), crack = 1 - sst(0.0, 0.012, cr);
    const fall = sst(0.60, 0.63, fbm(u, v, 5, 5, 129, 4)), edge = sst(0.57, 0.60, fbm(u, v, 5, 5, 129, 4)) - fall;
    let c = [0.66, 0.55, 0.38].map(x => x * (0.72 + big * 0.45) * (0.9 + g * 0.2) * (0.8 + st * 0.35));
    c = mix3(c, [0.5, 0.44, 0.36].map(x => x * (0.8 + g * 0.4)), fall); c = c.map(x => x * (1 - crack * 0.5) * (1 - edge * 0.45));
    return [...c, g * 0.15 - crack * 0.5 - fall * 0.5];
  }, { bump: 3 }],
  // bois sombre des colombages : fil dans le sens U
  beam: [(u, v) => {
    const gr = fbm(u, v, 3, 70, 131, 3), g2 = fbm(u, v, 30, 120, 133, 2), big = fbm(u, v, 3, 5, 135, 3);
    const cr = 1 - sst(0.0, 0.03, Math.abs(fbm(u, v, 2, 26, 137, 2) - 0.5));
    const L = 0.34 * (0.5 + gr * 0.9) * (0.85 + g2 * 0.3) * (0.8 + big * 0.4) * (1 - cr * 0.55);
    return [L * 1.1, L * 0.96, L * 0.82, gr * 0.5 - cr * 0.6];
  }, { bump: 4 }],
  // planches verticales (portes, pignons, caisses, tonneaux) : fil dans le sens V
  planks: [(u, v) => {
    const P = 14, x = u * P, pi = Math.floor(x), fx = x - pi, k = hash2(pi, 1, 141);
    const gr = fbm(u + k, v, 90, 3, 143, 3), big = fbm(u, v + k * 3, 6, 3, 145, 3), seam = sst(0.0, 0.07, Math.min(fx, 1 - fx));
    const knot = sst(0.8, 0.86, fbm(u, v + k, 20, 9, 147, 2));
    const L = (0.29 + k * 0.09) * (0.62 + gr * 0.7) * (0.8 + big * 0.4) * (0.35 + seam * 0.65) * (1 - knot * 0.4);
    return [L * 1.07, L * 0.96, L * 0.81, seam * 0.7 + gr * 0.3];
  }, { bump: 4 }],
  // brique de cheminée
  brick: [(u, v) => {
    const R = 16, ry = v * R, row = Math.floor(ry), fy = ry - row, x = mod(u * 8 + (row % 2) * 0.5, 8), bi = Math.floor(x), fx = x - bi;
    const e = Math.min(Math.min(fx, 1 - fx) * 2, Math.min(fy, 1 - fy)), br = sst(0.06, 0.16, e), k = hash2(row, bi, 151), g = fbm(u, v, 64, 64, 153, 3), big = fbm(u, v, 3, 3, 155, 3);
    let c = [0.5 + k * 0.12, 0.29 + k * 0.05, 0.22].map(x => x * (0.75 + g * 0.45) * (0.75 + big * 0.5));
    if (k > 0.82) c = c.map(x => x * 0.62);
    c = mix3([0.44, 0.41, 0.36].map(x => x * (0.7 + g * 0.5)), c, br);
    return [...c, br * 0.7 + g * 0.15];
  }, { bump: 4 }],
  // terre battue
  earth: [(u, v) => {
    const g = fbm(u, v, 50, 50, 161, 4), big = fbm(u, v, 4, 4, 163, 4), [e, id] = cells(u * 26, v * 26, 26, 26, 0.9, 165);
    const peb = hash2(id, 3, 167) > 0.8 ? sst(0.15, 0.3, e) : 0;
    let c = [0.33, 0.26, 0.18].map(x => x * (0.65 + g * 0.6) * (0.7 + big * 0.6)); c = mix3(c, [0.42, 0.4, 0.37], peb * 0.8);
    return [...c, g * 0.3 + peb * 0.6];
  }, { bump: 3 }],
  // fonte vert-noir, piquée de rouille
  iron: [(u, v) => {
    const g = fbm(u, v, 40, 40, 171, 4), rust = sst(0.6, 0.75, fbm(u, v, 9, 9, 173, 4));
    let c = [0.10, 0.15, 0.13].map(x => x * (0.7 + g * 0.7)); c = mix3(c, [0.36, 0.2, 0.12], rust * 0.6);
    return [...c, g * 0.3];
  }, { bump: 2 }],
  // écorce
  bark: [(u, v) => {
    const gr = fbm(u, v, 36, 4, 181, 4), g = fbm(u, v, 60, 60, 183, 2), cr = 1 - sst(0.0, 0.05, Math.abs(fbm(u, v, 14, 3, 185, 3) - 0.5));
    const L = 0.26 * (0.6 + gr * 0.8) * (0.85 + g * 0.3) * (1 - cr * 0.6);
    return [L * 1.05, L * 0.96, L * 0.88, gr * 0.5 - cr * 0.7];
  }, { bump: 5 }],
};

const cache = {};
export function tex(name) { if (!cache[name]) { const [fn, o] = defs[name]; cache[name] = make(o.size || 512, fn, o); } return cache[name]; }

// vitre : croisillons de plomb en losange, lumière chaude derrière (carte de couleur + carte émissive)
export function windowTex(lit, seed) {
  const n = 64, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d'), R = rng(seed);
  const g = x.createLinearGradient(0, 0, 0, n);
  if (lit) { g.addColorStop(0, '#ffd08a'); g.addColorStop(0.55, '#f09a48'); g.addColorStop(1, '#a85424'); } else { g.addColorStop(0, '#2c3848'); g.addColorStop(1, '#141a22'); }
  x.fillStyle = g; x.fillRect(0, 0, n, n);
  if (lit) { x.fillStyle = 'rgba(120,50,20,.55)'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(18, 30, 0, n); x.fill(); x.beginPath(); x.moveTo(n, 0); x.quadraticCurveTo(n - 16, 34, n, n); x.fill(); // rideaux
    for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(255,${200 + R() * 55 | 0},150,${0.1 + R() * 0.2})`; x.fillRect(R() * n, R() * n, 8 + R() * 14, 8 + R() * 14); } }
  x.strokeStyle = lit ? 'rgba(40,22,14,.9)' : 'rgba(8,10,14,.9)'; x.lineWidth = 2.2;
  for (let i = -n; i < n * 2; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + n, n); x.stroke(); x.beginPath(); x.moveTo(i, 0); x.lineTo(i - n, n); x.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
