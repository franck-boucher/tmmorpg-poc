// Peintre de pixel art par le code (repris du premier prototype hd2d-poc, complété par les membres en capsule).
// Idée reprise de pixelcore (xikhar) : on ne dessine pas des pixels un par un, on compose des FORMES
// (ellipsoïdes, cylindres, polygones) qui ont une forme 3D (une normale par pixel) et une MATIÈRE (une rampe
// de 3 à 6 couleurs, du sombre au clair). La lumière choisit la marche de la rampe : l'ombrage est cohérent
// partout, et on obtient GRATUITEMENT une normal map pour l'éclairage dynamique du moteur 3D (recette HD-2D).

export const KEY = norm3([-0.55, 0.62, 0.56]); // lumière de dessin : haut-gauche-avant (comme les sprites d'Octopath)
export const INK = [26, 16, 34]; // encre des contours : violet très sombre, jamais noir pur

function norm3(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
export function hex(c) { return [(c >> 16) & 255, (c >> 8) & 255, c & 255]; }
export function ramp(...h) { return h.map(hex); }
const BAYER = [0, 2, 3, 1]; // 2x2

export class Painter {
  constructor(w, h) {
    this.w = w; this.h = h;
    this.c = new Array(w * h).fill(null);
    this.n = new Float32Array(w * h * 3);
    this.z = new Float32Array(w * h).fill(-1e9);
    this.e = new Float32Array(w * h); // émissif 0..1
    this.noOutline = new Uint8Array(w * h);
  }
  set(x, y, z, col, nx = 0, ny = 0, nz = 1, em = 0) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = y * this.w + x;
    if (z < this.z[i]) return;
    this.z[i] = z; this.c[i] = col;
    this.n[i * 3] = nx; this.n[i * 3 + 1] = ny; this.n[i * 3 + 2] = nz; this.e[i] = em;
  }
  // choisit la marche de rampe d'après la normale
  shade(x, y, n, rmp, bias = 0, dither = false) {
    let s = n[0] * KEY[0] + n[1] * KEY[1] + n[2] * KEY[2];
    s = s * 0.66 + 0.44 + bias;
    let f = s * rmp.length;
    if (dither) { const t = (BAYER[(y & 1) * 2 + (x & 1)] + 0.5) / 4 - 0.5; f += t * 0.6; }
    let k = Math.floor(f);
    if (k < 0) k = 0; if (k > rmp.length - 1) k = rmp.length - 1;
    return rmp[k];
  }
  // ellipsoïde (tête, torse, bourbe, feuillage...)
  blob(cx, cy, rx, ry, rmp, z = 0, o = {}) {
    const flat = o.flat ?? 1, bias = o.bias ?? 0;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy;
        if (d > 1) continue;
        if (o.clip && !o.clip(x, y)) continue;
        const nz = Math.sqrt(1 - d);
        const n = norm3([dx * flat, -dy * flat, nz]);
        this.set(x, y, z + nz * 0.01, this.shade(x, y, n, rmp, bias, o.dither), n[0], n[1], n[2], o.em || 0);
      }
  }
  // rectangle, plat ou cylindrique (bras, jambes, manche, pierre taillée)
  rect(x0, y0, w, h, rmp, z = 0, o = {}) {
    const bias = o.bias ?? 0, cyl = o.cyl ?? 0.8, tilt = o.tilt ?? 0;
    for (let y = Math.floor(y0); y < y0 + h; y++)
      for (let x = Math.floor(x0); x < x0 + w; x++) {
        const u = w <= 1 ? 0 : ((x + 0.5 - x0) / w) * 2 - 1;
        const n = norm3([u * cyl, tilt, Math.sqrt(Math.max(0.05, 1 - u * u * cyl * cyl))]);
        this.set(x, y, z, this.shade(x, y, n, rmp, bias, o.dither), n[0], n[1], n[2], o.em || 0);
      }
  }
  // polygone quelconque, en dôme doux (capes, chapeaux, lames, cornes)
  poly(pts, rmp, z = 0, o = {}) {
    let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    for (const [x, y] of pts) { minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x); maxy = Math.max(maxy, y); }
    const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2, rx = (maxx - minx) / 2 + 0.5, ry = (maxy - miny) / 2 + 0.5;
    const dome = o.dome ?? 0.7, bias = o.bias ?? 0;
    for (let y = Math.floor(miny); y <= Math.ceil(maxy); y++)
      for (let x = Math.floor(minx); x <= Math.ceil(maxx); x++) {
        if (!inPoly(x + 0.5, y + 0.5, pts)) continue;
        const dx = ((x + 0.5 - cx) / rx) * dome, dy = ((y + 0.5 - cy) / ry) * dome;
        const n = o.n ? o.n : norm3([dx, -dy + (o.tilt ?? 0), Math.sqrt(Math.max(0.05, 1 - dx * dx - dy * dy))]);
        this.set(x, y, z, this.shade(x, y, n, rmp, bias, o.dither), n[0], n[1], n[2], o.em || 0);
      }
  }
  // membre : capsule effilée entre deux points (bras, jambes, manches, hampes)
  limb(x0, y0, x1, y1, r0, r1, rmp, z = 0, o = {}) {
    const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2), px = -dy / L, py = dx / L, R = Math.max(r0, r1) + 1, bias = o.bias ?? 0, cyl = o.cyl ?? 0.9;
    for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.ceil(Math.max(y0, y1) + R); y++)
      for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.ceil(Math.max(x0, x1) + R); x++) {
        const qx = x + 0.5 - x0, qy = y + 0.5 - y0; let t = (qx * dx + qy * dy) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = qx - dx * t, ey = qy - dy * t, d = Math.hypot(ex, ey), r = r0 + (r1 - r0) * t; if (d > r) continue;
        const sd = (ex * px + ey * py) / r, n = norm3([px * sd * cyl, -py * sd * cyl, Math.sqrt(Math.max(0.05, 1 - sd * sd * cyl * cyl))]);
        this.set(x, y, z + (1 - d / r) * 0.01, this.shade(x, y, n, rmp, bias, o.dither), n[0], n[1], n[2], o.em || 0);
      }
  }
  px(x, y, col, z = 50, em = 0) { this.set(x, y, z, col, 0, 0, 1, em); }
  line(x0, y0, x1, y1, col, z = 0, em = 0) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      this.set(x0, y0, z, col, 0, 0, 1, em);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  // contour sélectif : la couleur voisine assombrie, mêlée à l'encre (jamais un trait noir uniforme)
  outline(strength = 0.55) {
    const { w, h, c } = this; const out = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (c[i]) continue;
      let nb = null;
      for (const [ox, oy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const X = x + ox, Y = y + oy;
        if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const j = Y * w + X; if (c[j] && !this.noOutline[j]) { nb = c[j]; break; }
      }
      if (nb) out.push([i, [0, 1, 2].map(k => Math.round(nb[k] * (1 - strength) * 0.5 + INK[k] * (0.5 + strength * 0.5)))]);
    }
    for (const [i, col] of out) { this.c[i] = col; this.n[i * 3 + 2] = 1; this.z[i] = -1e8; }
  }
  // lignes intérieures : sépare deux parties de profondeurs très différentes (bras devant le torse...)
  innerLines(dz = 0.5, k = 0.62) {
    const { w, h, c, z } = this; const out = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!c[i]) continue;
      for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1]]) {
        const X = x + ox, Y = y + oy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const j = Y * w + X;
        if (c[j] && z[j] - z[i] > dz) { out.push(i); break; }
      }
    }
    for (const i of out) this.c[i] = this.c[i].map((v, t) => Math.round(v * k + INK[t] * (1 - k) * 0.6));
  }
}

function inPoly(x, y, pts) {
  let ins = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) ins = !ins;
  }
  return ins;
}

// Assemble des images (frames) en atlas horizontal : couleur, normal map, émissif.
export function bake(frames) {
  const w = frames[0].w, h = frames[0].h, N = frames.length;
  const mk = () => { const cv = document.createElement('canvas'); cv.width = w * N; cv.height = h; return cv; };
  const ca = mk(), cn = mk(), ce = mk();
  const xa = ca.getContext('2d'), xn = cn.getContext('2d'), xe = ce.getContext('2d');
  const ia = xa.createImageData(w * N, h), inn = xn.createImageData(w * N, h), ie = xe.createImageData(w * N, h);
  let anyEm = false;
  frames.forEach((p, f) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, o = (y * w * N + f * w + x) * 4, col = p.c[i];
      if (col) {
        ia.data[o] = col[0]; ia.data[o + 1] = col[1]; ia.data[o + 2] = col[2]; ia.data[o + 3] = 255;
        inn.data[o] = Math.round((p.n[i * 3] * 0.5 + 0.5) * 255);
        inn.data[o + 1] = Math.round((p.n[i * 3 + 1] * 0.5 + 0.5) * 255);
        inn.data[o + 2] = Math.round((p.n[i * 3 + 2] * 0.5 + 0.5) * 255);
        inn.data[o + 3] = 255;
        const e = p.e[i]; if (e > 0) anyEm = true;
        ie.data[o] = Math.round(col[0] * e); ie.data[o + 1] = Math.round(col[1] * e); ie.data[o + 2] = Math.round(col[2] * e); ie.data[o + 3] = 255;
      } else { inn.data[o] = 128; inn.data[o + 1] = 128; inn.data[o + 2] = 255; ie.data[o + 3] = 255; }
    }
  });
  xa.putImageData(ia, 0, 0); xn.putImageData(inn, 0, 0); xe.putImageData(ie, 0, 0);
  return { albedo: ca, normal: cn, emissive: anyEm ? ce : null, w, h, frames: N };
}
