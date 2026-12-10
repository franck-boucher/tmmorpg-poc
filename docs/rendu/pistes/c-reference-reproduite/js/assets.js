// Les assets, reproduits un par un d'après les planches de référence (assets/refs/). Tout est du code.
import * as THREE from 'three';
import { Kit, faceM } from './kit.js';
import { rng } from './tex.js';

const PI = Math.PI;
// couleur sRGB 0..255 -> linéaire (les couleurs de sommets sont linéaires)
export const lin = (r, g, b) => [r, g, b].map(v => Math.pow(v / 255, 2.2));
const LEAVES = [lin(150, 62, 34), lin(170, 92, 40), lin(112, 44, 30), lin(176, 122, 52), lin(124, 78, 42), lin(92, 80, 44)].map(c => c.map(v => v * 0.6));
const LEAVES_T = [lin(196, 110, 46), lin(176, 86, 38), lin(205, 140, 60), lin(150, 70, 36), lin(120, 96, 48)].map(c => c.map(v => v * 0.75));
function leafGeo(s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, -s, 0, s * 0.62, 0, 0.012, 0, s, 0, 0, -s, 0, 0, s, 0, -s * 0.62, 0, 0.012], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals(); return g;
}
function leaf(K, R, x, y, z, s, o = {}) {
  const pal = o.pal || LEAVES, c = pal[Math.floor(R() * R() * pal.length)], k = 0.7 + R() * 0.6;
  K.add('leaf', leafGeo(s), x, y, z, { rz: R() * 6.28, rx: (R() - 0.5) * (o.flat ? 0.3 : 1.1), ry: (R() - 0.5) * (o.flat ? 0.3 : 1.1), tint: c.map(v => v * k), ...o });
}
// feuilles mortes posées au sol
export function feuillesAuSol(K, R, n, x0, z0, x1, z1, y = 0.012) {
  const P = new THREE.Matrix4().makeRotationX(-PI / 2);
  for (let i = 0; i < n; i++) { const cx = x0 + R() * (x1 - x0), cz = z0 + R() * (z1 - z0), m = 1 + Math.floor(R() * 4); for (let j = 0; j < m; j++) leaf(K, R, cx + (R() - 0.5) * 0.3, -(cz + (R() - 0.5) * 0.3), y + R() * 0.01, 0.035 + R() * 0.03, { parent: P, flat: true }); }
}
// lierre d'automne sur un mur (repère du mur : u le long, v vers le haut)
function ivy(K, R, P, u0, u1, vmax, off, n = 9) {
  for (let s = 0; s < n; s++) {
    let u = u0 + R() * (u1 - u0), v = 0; const top = vmax * (0.35 + R() * 0.65);
    while (v < top) {
      v += 0.05 + R() * 0.06; u += (R() - 0.5) * 0.14; u = Math.max(u0 - 0.1, Math.min(u1 + 0.1, u));
      const m = 2 + Math.floor(R() * 3); for (let j = 0; j < m; j++) leaf(K, R, u + (R() - 0.5) * 0.22, v + (R() - 0.5) * 0.14, off + 0.02 + R() * 0.07, 0.06 + R() * 0.045, { parent: P });
    }
  }
}
// fenêtre : vitre (éclairée ou non), cadre, croisée, appui
function fenetre(K, P, u, v, ww, wh, off, lit, stone) {
  const fm = stone ? 'ashlar' : 'beam', t = stone ? 0.08 : 0.055, pr = stone ? 0.05 : 0.075;
  K.add(lit ? 'winLit' : 'winDark', new THREE.PlaneGeometry(ww, wh), u, v, off + 0.012, { parent: P });
  K.box(fm, ww + 2 * t, t, pr * 2, u, v + wh / 2 + t / 2, off, { parent: P, long: true, tint: stone ? 1.1 : 0.8 });
  K.box(fm, ww + 2 * t + 0.08, t * 0.9, pr * 2 + 0.07, u, v - wh / 2 - t / 2, off, { parent: P, long: true, tint: stone ? 1.15 : 0.9 });
  for (const s of [-1, 1]) K.box(fm, t, wh, pr * 2, u + s * (ww / 2 + t / 2), v, off, { parent: P, long: true, tint: stone ? 1.05 : 0.8 });
  K.box('beam', 0.028, wh, 0.05, u, v, off + 0.01, { parent: P, long: true, tint: 0.6 });
  K.box('beam', ww, 0.028, 0.05, u, v + wh * 0.12, off + 0.01, { parent: P, long: true, tint: 0.6 });
}

// ---------------------------------------------------------------------------------------------------
// MAISON (référence : ref-maison.png) : rez-de-chaussée en moellons à chaînes d'angle, étage à colombages
// en léger encorbellement, toit d'ardoises posées une à une, lucarne, cheminée de brique, lierre.
export function maison(o = {}) {
  const { w = 2.7, d = 2.4, h1 = 1.55, h2 = 1.4, rh = 1.3, jet = 0.1, seed = 1, dormer = true, lierre = true, lit = [1, 1, 1, 0, 1, 1, 0, 1], doorU = 0.35, chim = 1, tintP = [1, 1, 1], etages = 1, pierre = false, tintR = [1.55, 1.6, 1.75] } = o;
  const K = new Kit(seed), R = rng(seed * 31 + 5), W2 = w + 2 * jet * etages, D2 = d + 2 * jet * etages, yTop = h1 + etages * (h2 + 0.14);
  let li = 0; const L = () => lit[(li++) % lit.length];
  K.box('ashlar', w + 0.14, 0.16, d + 0.14, 0, 0.08, 0, { tint: 0.75 });
  K.box('rubble', w, h1, d, 0, h1 / 2, 0, { grad: [0.6, 1.02] });
  const nq = 6, qh = h1 / nq;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < nq; i++) {
    const lg = (i + (sx * sz > 0 ? 0 : 1)) % 2 === 0, a = lg ? 0.46 : 0.29, b = lg ? 0.29 : 0.46;
    K.box('ashlar', a, qh - 0.014, b, sx * (w / 2 - a / 2 + 0.035), qh * (i + 0.5), sz * (d / 2 - b / 2 + 0.035), { tint: 0.95 + R() * 0.25 });
  }
  // étages à colombages, chacun en léger encorbellement sur le précédent
  for (let e = 0; e < etages; e++) {
    const je = jet * (e + 1), We = w + 2 * je, De = d + 2 * je, yb = h1 + e * (h2 + 0.14), y1e = yb + 0.14, last = e === etages - 1;
    for (const s of [-1, 1]) { K.box('beam', We + 0.08, 0.16, 0.17, 0, yb + 0.06, s * (De / 2 - 0.045), { long: true, tint: 0.95 }); K.box('beam', 0.17, 0.16, De + 0.08, s * (We / 2 - 0.045), yb + 0.06, 0, { long: true, tint: 0.95 }); }
    for (let x = -We / 2 + 0.3; x < We / 2 - 0.2; x += 0.34) for (const s of [-1, 1]) K.box('beam', 0.09, 0.1, 0.22, x, yb - 0.06, s * (De / 2 - jet + 0.07), { tint: 0.7 });
    K.box(pierre ? 'ashlar' : 'plaster', We, h2, De, 0, y1e + h2 / 2, 0, { grad: [0.82, 1.0], tint: tintP });
    const faces = [[0, We, De / 2, w, d / 2], [PI / 2, De, We / 2, d, w / 2], [PI, We, De / 2, w, d / 2], [-PI / 2, De, We / 2, d, w / 2]];
    faces.forEach(([yaw, len, off, len0, off0], fi) => {
      const P = faceM(0, y1e, 0, yaw), P0 = faceM(0, 0, 0, yaw);
      const bm = (u, v, bw, bh, rz = 0) => { if (pierre && (rz || bh > bw * 3 && Math.abs(u) < len / 2 - 0.1 && bw < 0.1)) return; K.box(pierre ? 'stone' : 'beam', bw, bh, 0.075, u, v, off + 0.018, { parent: P, rz, long: true, tint: pierre ? 1.05 + R() * 0.2 : 0.8 + R() * 0.35 }); };
      bm(0, h2 - 0.065, len + 0.05, 0.13);
      for (const s of [-1, 1]) bm(s * (len / 2 - 0.07), h2 / 2, 0.14, h2);
      if (fi % 2 === 0) { // grandes façades : deux fenêtres, écharpes aux extrémités
        const wu = len * 0.235, wv = h2 * 0.52, ww = 0.5, wh = Math.min(0.66, h2 - 0.5);
        for (const s of [-1, 1]) {
          fenetre(K, P, s * wu, wv, ww, wh, off + 0.02, L(), false);
          for (const t of [-1, 1]) bm(s * wu + t * (ww / 2 + 0.115), h2 / 2, 0.09, h2);
          bm(s * wu, wv - wh / 2 - 0.15, ww + 0.2, 0.08);
          bm(s * (len / 2 - 0.27), h2 * 0.45, 0.085, h2 * 1.02, s * 0.3);
        }
        bm(0, h2 * 0.5, 0.11, h2); bm(-0.14, h2 * 0.3, 0.07, h2 * 0.62, 0.42); bm(0.14, h2 * 0.3, 0.07, h2 * 0.62, -0.42);
      } else { // pignons : une fenêtre, écharpes
        const ww = 0.46, wh = Math.min(0.62, h2 - 0.5), wv = h2 * 0.52;
        fenetre(K, P, 0, wv, ww, wh, off + 0.02, L(), false);
        for (const t of [-1, 1]) { bm(t * (ww / 2 + 0.115), h2 / 2, 0.09, h2); bm(t * (len / 2 - 0.42), h2 * 0.47, 0.085, h2 * 1.05, t * 0.48); }
        bm(0, wv - wh / 2 - 0.15, ww + 0.2, 0.08);
        if (last) { // pignon en planches + ferme apparente + petite ouverture
          K.prism('planks', [[-De / 2, 0], [De / 2, 0], [0, rh]], 0.06, 0, h2, off - 0.03, { parent: P, tint: 0.7 });
          bm(0, h2 + rh * 0.32, len * 0.62, 0.09); bm(0, h2 + rh * 0.45, 0.09, rh * 0.75);
          K.add('winDark', new THREE.PlaneGeometry(0.26, 0.3), 0.32, h2 + rh * 0.16, off + 0.012, { parent: P });
          for (const [du, dv, bw, bh] of [[0, 0.17, 0.34, 0.04], [0, -0.17, 0.38, 0.05], [-0.15, 0, 0.04, 0.3], [0.15, 0, 0.04, 0.3]]) K.box('beam', bw, bh, 0.1, 0.32 + du, h2 + rh * 0.16 + dv, off, { parent: P, long: true, tint: 0.9 });
        }
      }
      if (e > 0) return;
      // rez-de-chaussée : fenêtres à encadrement de pierre, porte sur la façade avant
      if (fi === 0) {
        fenetre(K, P0, -len0 * 0.27 * Math.sign(doorU || 1), h1 * 0.56, 0.5, 0.62, off0 + 0.005, L(), true);
        const du = doorU, dw = 0.7, dh = 1.08, y0 = 0.16;
        K.box('planks', dw, dh, 0.06, du, y0 + dh / 2, off0 + 0.0, { parent: P0, tint: 0.72 });
        for (const s of [-1, 1]) K.box('beam', 0.1, dh + 0.05, 0.16, du + s * (dw / 2 + 0.05), y0 + dh / 2, off0 + 0.01, { parent: P0, long: true, tint: 0.85 });
        K.box('beam', dw + 0.3, 0.13, 0.18, du, y0 + dh + 0.065, off0 + 0.01, { parent: P0, long: true, tint: 0.9 });
        for (const hy of [0.3, 0.8]) { K.box('flat', 0.4, 0.05, 0.02, du - 0.09, y0 + hy, off0 + 0.04, { parent: P0, tint: lin(26, 26, 30) }); K.box('flat', 0.05, 0.09, 0.025, du - 0.27, y0 + hy, off0 + 0.04, { parent: P0, tint: lin(20, 20, 24) }); }
        K.add('flat', new THREE.TorusGeometry(0.035, 0.01, 5, 10), du + 0.2, y0 + 0.5, off0 + 0.045, { parent: P0, tint: lin(22, 22, 26) });
        K.box('stone', 0.92, 0.16, 0.34, du, 0.08, off0 + 0.17, { parent: P0, tint: 1.0 });
        K.box('stone', 1.12, 0.08, 0.34, du - 0.03, 0.04, off0 + 0.42, { parent: P0, tint: 0.92, ry: 0.03 });
      } else if (fi === 1 || fi === 3) fenetre(K, P0, fi === 1 ? 0.2 : -0.1, h1 * 0.56, 0.46, 0.6, off0 + 0.005, L(), true);
      if (lierre && fi === 1) ivy(K, R, P0, -len0 * 0.5, len0 * 0.5, (h1 + h2) * 0.82, off0 + 0.03, 12);
      if (lierre && fi === 0) ivy(K, R, P0, len0 * 0.42, len0 * 0.52, h1 * 1.2, off0 + 0.04, 4);
    });
  }
  // toit : deux pans, ardoises une à une
  const tanA = rh / (D2 / 2), over = 0.3, zE = D2 / 2 + over, rh2 = rh + over * tanA, yE = yTop - over * tanA, sl = Math.hypot(zE, rh2), go = 0.22, RL = W2 + 2 * go;
  const Mf = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, zE / sl, rh2 / sl), new THREE.Vector3(0, -rh2 / sl, zE / sl)).setPosition(0, yE, zE);
  const Mb = new THREE.Matrix4().makeRotationY(PI).multiply(Mf);
  const rows = Math.ceil(sl / 0.27), rl = sl / rows, cols = Math.round(RL / 0.31), cw = RL / cols;
  for (const M of [Mf, Mb]) {
    K.box('beam', RL - 0.04, 0.05, sl, 0, -0.04, -sl / 2, { parent: M, tint: 0.35 });
    for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) {
      if (R() < 0.012) continue;
      let x = -RL / 2 + (c + (r % 2 ? 0 : 0.5)) * cw, ww = cw * (0.96 + R() * 0.035); if (x - ww / 2 < -RL / 2) { ww = x + ww / 2 + RL / 2; x = -RL / 2 + ww / 2; } if (x + ww / 2 > RL / 2) { ww = RL / 2 - (x - ww / 2); x = RL / 2 - ww / 2; } if (ww < 0.04) continue;
      const k = 0.72 + R() * 0.5, moss = R() < 0.07, slip = R() < 0.05 ? 0.05 : 0;
      const tint = moss ? [k * 0.75, k * 1.05, k * 0.5] : [k * (0.95 + R() * 0.1) * tintR[0], k * tintR[1], k * (0.95 + R() * 0.12) * tintR[2]];
      K.box('slate', ww, 0.04, rl * 1.3, x, 0.03 + R() * 0.012, -(r + 0.5) * rl + rl * 0.1 + slip, { parent: M, rx: 0.11 + R() * 0.05, ry: (R() - 0.5) * 0.09, rz: (R() - 0.5) * 0.03, tint });
    }
    for (const s of [-1, 1]) K.box('planks', 0.07, 0.15, sl + 0.05, s * (RL / 2 + 0.01), -0.07, -sl / 2, { parent: M, tint: 0.62, vert: true });
  }
  for (let x = -RL / 2 + 0.16; x < RL / 2; x += 0.31) K.box('slate', 0.3, 0.05, 0.26, x, yTop + rh + 0.07, 0, { tint: 0.62 + R() * 0.2, rz: (R() - 0.5) * 0.06, ry: (R() - 0.5) * 0.05 });
  K.box('beam', RL + 0.1, 0.1, 0.12, 0, yTop + rh + 0.0, 0, { long: true, tint: 0.6 });
  // lucarne
  if (dormer) {
    const xd = -w * 0.2, zf = D2 / 2 * 0.68, yb = yTop + rh * (1 - zf / (D2 / 2)) - 0.04, bw = 0.52, bh = 0.5, P = faceM(xd, yb, 0, 0);
    K.box('plaster', bw, bh, 0.9, xd, yb + bh / 2, zf - 0.45, { tint: 0.8 });
    fenetre(K, P, 0, bh * 0.5, 0.26, 0.3, zf + 0.01, L(), false);
    for (const s of [-1, 1]) { K.box('beam', 0.07, bh, 0.07, xd + s * (bw / 2 - 0.03), yb + bh / 2, zf + 0.01, { long: true, tint: 0.8 }); K.box('slate', 0.5, 0.04, 1.02, xd + s * 0.165, yb + bh + 0.13, zf - 0.42, { rz: -s * 0.78, tint: 0.85 }); K.box('planks', 0.5, 0.05, 0.05, xd + s * 0.165, yb + bh + 0.12, zf + 0.1, { rz: -s * 0.78, tint: 0.6, long: true }); }
    K.prism('planks', [[-bw / 2, 0], [bw / 2, 0], [0, 0.26]], 0.05, xd, yb + bh, zf, { tint: 0.7 });
  }
  // cheminée
  if (chim) {
    const cx = chim * (w / 2 - 0.72), cz = -0.34, cb = yTop + rh * 0.45, ct = yTop + rh + 0.55;
    K.box('brick', 0.48, ct - cb, 0.48, cx, (cb + ct) / 2, cz, { grad: [1, 0.72] });
    K.box('stone', 0.6, 0.09, 0.6, cx, ct + 0.045, cz, { tint: 0.85 }); K.box('brick', 0.52, 0.07, 0.52, cx, ct - 0.12, cz, { tint: 0.8 });
    for (const [px, pz, ph] of [[-0.13, -0.12, 0.26], [0.13, -0.1, 0.2], [-0.1, 0.13, 0.2], [0.12, 0.13, 0.3]]) {
      K.cyl('flat', 0.06, 0.07, ph, 8, cx + px, ct + 0.09 + ph / 2, cz + pz, { tint: lin(170 + R() * 30, 100, 66), open: true });
      K.cyl('flat', 0.05, 0.05, 0.01, 8, cx + px, ct + 0.085 + ph, cz + pz, { tint: lin(18, 14, 12) });
    }
  }
  const g = K.build(); g.userData.size = [W2, yTop + rh, D2];
  return g;
}

// ---------------------------------------------------------------------------------------------------
// balustrade de pierre le long de x (de x0 à x1), posée à la hauteur y, dans le plan z
function balustrade(K, x0, x1, y, z, P, R) {
  const len = x1 - x0, cx = (x0 + x1) / 2, prof = [[0.055, 0], [0.055, 0.035], [0.03, 0.055], [0.036, 0.085], [0.07, 0.17], [0.062, 0.21], [0.03, 0.3], [0.027, 0.325], [0.05, 0.345], [0.05, 0.38]];
  K.box('stone', len, 0.07, 0.26, cx, y + 0.035, z, { parent: P, tint: 0.95, uvo: [0, 0] });
  K.box('stone', len + 0.04, 0.09, 0.3, cx, y + 0.07 + 0.38 + 0.045, z, { parent: P, tint: 1.08 });
  const np = Math.max(2, Math.round(len / 2.2) + 1);
  for (let i = 0; i < np; i++) { const px = x0 + 0.14 + (len - 0.28) * i / (np - 1); K.box('ashlar', 0.28, 0.5, 0.3, px, y + 0.25, z, { parent: P, tint: 1.05 }); K.box('stone', 0.36, 0.07, 0.38, px, y + 0.535, z, { parent: P, tint: 1.12 }); }
  for (let x = x0 + 0.2; x < x1 - 0.1; x += 0.21) { let near = false; for (let i = 0; i < np; i++) if (Math.abs(x - (x0 + 0.14 + (len - 0.28) * i / (np - 1))) < 0.2) near = true; if (!near) K.lathe('stone', prof, 8, x, y + 0.07, z, { parent: P, tint: 0.9 + R() * 0.25 }); }
}
// MUR de soutènement en pierre de taille, corniche, balustrade optionnelle. Face visible en z = 0, tournée vers +z.
export function mur(o = {}) {
  const { len = 4, h = 1, bal = true, seed = 2, th = 0.5 } = o; const K = new Kit(seed), R = rng(seed * 17 + 3);
  K.box('ashlar', len, h, th, 0, h / 2, -th / 2, { grad: [0.62, 1.0], uvo: [seed * 0.37, 0] });
  for (let x = -len / 2, i = 0; x < len / 2 - 0.01; i++) { const sw = Math.min(0.7 + R() * 0.5, len / 2 - x); K.box('stone', sw - 0.012, 0.13, th + 0.1, x + sw / 2, h - 0.03, -th / 2 + 0.03, { tint: 0.95 + R() * 0.2 }); x += sw; }
  if (bal) balustrade(K, -len / 2, len / 2, h + 0.035, -0.19, null, R);
  return K.build();
}
// ESCALIER (référence : ref-escalier.png). Haut en z = 0 (hauteur h), bas en z = run. Largeur w.
export function escalier(o = {}) {
  const { w = 2, h = 1, run = 2, n = 8, seed = 3 } = o; const K = new Kit(seed), R = rng(seed * 13 + 1), rise = h / n, td = run / (n - 1);
  for (let k = 0; k < n - 1; k++) {
    const top = h - (k + 1) * rise; K.box('ashlar', w, top, td, 0, top / 2 - 0.01, (k + 0.5) * td, { tint: 0.5 });
    let x = -w / 2; const cuts = 2 + Math.floor(R() * 2);
    for (let c = 0; c < cuts; c++) { const sw = c === cuts - 1 ? w / 2 - x : (w / cuts) * (0.75 + R() * 0.5); K.box('stone', sw - 0.014, rise, td + 0.035, x + sw / 2, top - rise / 2, (k + 0.5) * td + 0.0175, { tint: 0.92 + R() * 0.22, grad: [0.78, 1] }); x += sw; }
  }
  const a = Math.atan2(h, run), Ls = Math.hypot(run + 0.1, h * (run + 0.1) / run), sw = 0.26;
  for (const s of [-1, 1]) {
    const x = s * (w / 2 + sw / 2);
    K.prism('ashlar', [[-0.02, 0], [run + 0.12, 0], [run + 0.12, 0.26], [-0.02, h + 0.3]], sw, x, 0, 0, { ry: -PI / 2, tint: 0.95, grad: [0.7, 1] });
    for (let i = 0; i < 3; i++) { const t = (i + 0.5) / 3, z = -0.02 + t * (run + 0.14), y = h + 0.3 - t * (h + 0.04) + 0.035; K.box('stone', sw + 0.1, 0.085, Ls / 3 - 0.02, x, y, z, { rx: a, tint: 1.0 + R() * 0.15 }); }
    const nz = run + 0.12 + 0.19;
    K.box('stone', 0.46, 0.08, 0.46, x, 0.04, nz, { tint: 0.9 }); K.box('ashlar', 0.36, 0.56, 0.36, x, 0.08 + 0.28, nz, { tint: 1.0, grad: [0.75, 1] });
    K.box('stone', 0.46, 0.08, 0.46, x, 0.68, nz, { tint: 1.1 }); K.cyl('stone', 0.0, 0.3, 0.1, 4, x, 0.77, nz, { ry: PI / 4, tint: 1.1, flatShade: true });
  }
  feuillesAuSol(K, R, 6, -w / 2, 0.2, w / 2, run, 0.01);
  return K.build();
}

// ---------------------------------------------------------------------------------------------------
// RÉVERBÈRE en fonte (référence : ref-props.png). Renvoie aussi la position de la lanterne.
export function reverbere(o = {}) {
  const { seed = 4, h = 2.5 } = o; const K = new Kit(seed), q = PI / 4;
  K.box('stone', 0.36, 0.1, 0.36, 0, 0.05, 0, { tint: 0.9 });
  K.cyl('iron', 0.1, 0.15, 0.4, 4, 0, 0.3, 0, { ry: q, flatShade: true }); K.cyl('iron', 0.13, 0.13, 0.04, 4, 0, 0.52, 0, { ry: q, flatShade: true });
  K.lathe('iron', [[0.05, 0], [0.085, 0.06], [0.09, 0.14], [0.05, 0.24], [0.04, 0.27], [0.06, 0.29], [0.04, 0.31]], 8, 0, 0.54, 0);
  K.cyl('iron', 0.03, 0.04, h - 0.85 - 0.35, 8, 0, 0.85 + (h - 1.2) / 2, 0);
  for (const y of [1.15, h - 0.62, h - 0.4]) K.cyl('iron', 0.05, 0.05, 0.035, 8, 0, y, 0);
  // traverse et volutes
  K.cyl('iron', 0.014, 0.014, 0.74, 6, 0, h - 0.55, 0, { rz: PI / 2 });
  for (const s of [-1, 1]) { K.add('iron', new THREE.TorusGeometry(0.075, 0.012, 5, 12, PI * 1.5), s * 0.13, h - 0.65, 0, { rz: s > 0 ? PI : PI * 1.5 }); K.add('iron', new THREE.SphereGeometry(0.025, 6, 5), s * 0.38, h - 0.55, 0); K.add('iron', new THREE.TorusGeometry(0.04, 0.01, 5, 10, PI * 1.5), s * 0.27, h - 0.61, 0, { rz: s > 0 ? 0 : PI / 2 }); }
  // lanterne
  const ly = h - 0.35; K.cyl('iron', 0.045, 0.03, 0.1, 6, 0, ly + 0.03, 0);
  K.cyl('glow', 0.135, 0.08, 0.27, 4, 0, ly + 0.22, 0, { ry: q, flatShade: true });
  for (let i = 0; i < 4; i++) { const a2 = q + i * PI / 2; K.box('iron', 0.018, 0.29, 0.018, Math.cos(a2) * 0.108, ly + 0.22, Math.sin(a2) * 0.108, { rz: -Math.cos(a2) * 0.2, rx: Math.sin(a2) * 0.2 }); }
  K.cyl('iron', 0.1, 0.1, 0.02, 4, 0, ly + 0.085, 0, { ry: q, flatShade: true }); K.cyl('iron', 0.16, 0.16, 0.025, 4, 0, ly + 0.365, 0, { ry: q, flatShade: true });
  K.cyl('iron', 0.03, 0.17, 0.12, 4, 0, ly + 0.43, 0, { ry: q, flatShade: true });
  K.lathe('iron', [[0.03, 0], [0.045, 0.03], [0.02, 0.06], [0.03, 0.09], [0.0, 0.17]], 6, 0, ly + 0.48, 0);
  const g = K.build(); g.scale.set(1.45, 1, 1.45); g.userData.lamp = new THREE.Vector3(0, ly + 0.22, 0); return g;
}
export function tonneau(o = {}) {
  const { seed = 5 } = o; const K = new Kit(seed);
  K.lathe('planks', [[0.0, 0.0], [0.2, 0.0], [0.25, 0.15], [0.268, 0.33], [0.25, 0.51], [0.2, 0.66], [0.18, 0.66], [0.18, 0.63], [0.0, 0.63]], 14, 0, 0, 0, { tint: 0.85 });
  for (const [r, y] of [[0.212, 0.05], [0.258, 0.2], [0.258, 0.46], [0.212, 0.61]]) K.add('iron', new THREE.TorusGeometry(r, 0.014, 5, 16), 0, y, 0, { rx: PI / 2, tint: [1.9, 1.15, 0.9] });
  return K.build();
}
export function caisse(o = {}) {
  const { s = 0.6, seed = 6 } = o; const K = new Kit(seed), e = 0.055, R = rng(seed);
  K.box('planks', s - 0.03, s - 0.03, s - 0.03, 0, s / 2, 0, { tint: 0.78 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) { K.box('planks', e, s, e, a * (s / 2 - e / 2), s / 2, b * (s / 2 - e / 2), { tint: 1.0, vert: true }); K.box('planks', s, e, e, 0, s / 2 + a * (s / 2 - e / 2), b * (s / 2 - e / 2), { tint: 1.05, long: true, vert: true }); K.box('planks', e, e, s, a * (s / 2 - e / 2), s / 2 + b * (s / 2 - e / 2), 0, { tint: 1.05, vert: true }); }
  for (let f = 0; f < 4; f++) { const P = faceM(0, s / 2, 0, f * PI / 2); K.box('planks', s * 1.25, 0.06, 0.02, 0, 0, s / 2 - 0.005, { parent: P, rz: (f % 2 ? 1 : -1) * PI / 4, tint: 0.95, vert: true }); }
  return K.build();
}
// MURET de pierres sèches
export function muret(o = {}) {
  const { len = 2, h = 0.5, seed = 7 } = o; const K = new Kit(seed), R = rng(seed * 5 + 2), rows = Math.round(h / 0.11);
  const TINTS = [[1, 1, 0.95], [0.8, 0.85, 0.95], [1.1, 1.0, 0.85], [0.5, 0.54, 0.62], [0.95, 0.98, 0.8]].map(t => [t[0] * 0.8, t[1] * 0.76, t[2] * 0.68]);
  for (let r = 0; r < rows; r++) for (let x = -len / 2 + R() * 0.1; x < len / 2;) {
    const sx = 0.1 + R() * 0.1, sy = 0.06 + R() * 0.03, sz = 0.15 + R() * 0.05, g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const k = 0.82 + 0.3 * Math.abs(Math.sin(P.getX(i) * 12.9 + P.getY(i) * 78.2 + P.getZ(i) * 37.7 + x * 9)); P.setXYZ(i, P.getX(i) * k * sx, Math.max(-0.75, Math.min(0.75, P.getY(i) * k)) * sy * 1.3, P.getZ(i) * k * sz); }
    g.computeVertexNormals(); const t = TINTS[Math.floor(R() * TINTS.length)], k = 0.85 + R() * 0.4;
    K.add('stone', g, x + sx, 0.05 + r * (h / rows) + (R() - 0.5) * 0.02, (R() - 0.5) * 0.06, { ry: (R() - 0.5) * 0.5, tint: t.map(v => v * k) }); x += sx * 1.55;
  }
  return K.build();
}
// ARBRE d'automne noueux, feuillage clairsemé (référence : ref-vegetal.png)
export function arbre(o = {}) {
  const { seed = 8, h = 2.6, leaves = 0.5 } = o; const K = new Kit(seed), R = rng(seed * 11 + 7), UP = new THREE.Vector3(0, 1, 0);
  const seg = (p, d, l, r0, r1, sides) => { const g = new THREE.CylinderGeometry(r1, r0, l, sides, 1, true); g.translate(0, l / 2, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r0 * 4, uv.getY(i) * l / 2);
    K.add('bark', g, p.x, p.y, p.z, { q: new THREE.Quaternion().setFromUnitVectors(UP, d), tint: 0.8 + R() * 0.35 }); return p.clone().addScaledVector(d, l * 0.96); };
  const side = (d, a0, a1) => { const ax = new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).cross(d).normalize(); const d2 = d.clone().applyAxisAngle(ax, a0 + R() * (a1 - a0)); if (d2.y < 0.05) d2.y = 0.05 + R() * 0.2; return d2.normalize(); };
  const br = (p, dir, len, rad, depth) => {
    let d = dir.clone(), r = rad; const ns = depth === 0 ? 4 : 3, tw = depth === 0 ? 0.4 : 0.7;
    for (let i = 0; i < ns; i++) { const r1 = r * 0.88; p = seg(p, d, len / ns, r, r1, depth < 2 ? 7 : depth < 3 ? 5 : 4); r = r1;
      d = d.clone().add(new THREE.Vector3((R() - 0.5) * tw, (R() - 0.45) * tw * 0.6, (R() - 0.5) * tw)).normalize();
      if (depth > 0 && depth < 5 && i < ns - 1 && R() < 0.55) br(p, side(d, 0.6, 1.2), len * 0.55, r * 0.6, depth + 1);
      if (depth >= 3 && R() < 0.07 * leaves) leaf(K, R, p.x + (R() - 0.5) * 0.1, p.y + 0.04, p.z + (R() - 0.5) * 0.1, 0.07 + R() * 0.04, { pal: LEAVES_T }); }
    if (depth >= 5 || r < 0.011) { const m = Math.floor((0.3 + R() * 1.5) * leaves); for (let j = 0; j < m; j++) leaf(K, R, p.x + (R() - 0.5) * 0.14, p.y + (R() - 0.5) * 0.12, p.z + (R() - 0.5) * 0.14, 0.07 + R() * 0.05, { pal: LEAVES_T }); return; }
    const nb = depth === 0 ? 4 : 2;
    for (let i = 0; i < nb; i++) br(p, depth === 0 ? side(d, 0.65, 1.2) : side(d, 0.4, 1.0), len * (0.68 + R() * 0.2), r * 0.74, depth + 1);
  };
  br(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 1, 0.04).normalize(), h * 0.36, h * 0.062, 0);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + R(); K.cyl('bark', 0.025, 0.09, 0.42, 5, Math.cos(a) * 0.15, 0.08, Math.sin(a) * 0.15, { rz: Math.cos(a) * 1.05, rx: -Math.sin(a) * 1.05, open: true }); }
  return K.build();
}
// VIGNE sur échalas
export function vigne(o = {}) {
  const { seed = 9, len = 1.4 } = o; const K = new Kit(seed), R = rng(seed * 3 + 11), UP = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 4; i++) { const x = -len / 2 + i * len / 3; K.box('beam', 0.05, 1.0 + R() * 0.3, 0.05, x, 0.55, (R() - 0.5) * 0.05, { long: true, rz: (R() - 0.5) * 0.16, rx: (R() - 0.5) * 0.1, tint: 1.1 + R() * 0.4 }); }
  K.box('beam', len + 0.2, 0.045, 0.03, 0, 0.55, 0.035, { long: true, rz: 0.05, tint: 1.3 }); K.box('beam', len + 0.1, 0.045, 0.03, 0, 0.92, 0.035, { long: true, rz: -0.04, tint: 1.2 });
  for (let s = 0; s < 3; s++) { let p = new THREE.Vector3(-len / 2 + 0.25 + s * len / 3, 0, 0.05), d = new THREE.Vector3(0, 1, 0), rad = 0.035;
    for (let i = 0; i < 16; i++) { d.add(new THREE.Vector3((R() - 0.5) * 0.9, (R() - 0.35) * 0.5, (R() - 0.5) * 0.25)).normalize(); const l = 0.1 + R() * 0.05, g = new THREE.CylinderGeometry(rad * 0.85, rad, l, 5, 1, true); g.translate(0, l / 2, 0);
      K.add('bark', g, p.x, p.y, p.z, { q: new THREE.Quaternion().setFromUnitVectors(UP, d), tint: 1.1 }); p = p.clone().addScaledVector(d, l * 0.95); rad *= 0.87; if (p.y > 1.15) d.y -= 0.6; if (p.y < 0.15) d.y += 0.5;
      if (i > 3 && R() < 0.75) leaf(K, R, p.x + (R() - 0.5) * 0.1, p.y + (R() - 0.5) * 0.1, p.z + 0.03, 0.06 + R() * 0.04); } }
  return K.build();
}
// morceau de sol pavé sur son lit de terre (pour les planches d'asset)
export function socle(r = 3, seed = 1) {
  const K = new Kit(seed), R = rng(seed + 99);
  const top = new THREE.CircleGeometry(r, 40); top.rotateX(-PI / 2); const uv = top.attributes.uv, P = top.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, P.getX(i) / 2, P.getZ(i) / 2);
  K.add('cobble', top, 0, 0, 0); K.cyl('earth', r, r * 0.96, 0.4, 40, 0, -0.2, 0, { open: true, grad: [0.6, 1] });
  feuillesAuSol(K, R, 14, -r * 0.6, -r * 0.6, r * 0.6, r * 0.6);
  return K.build();
}

// TOUR à flèche (arrière-plan) : fût de pierre de taille, corniches, baies sombres, flèche d'ardoise
export function tour(o = {}) {
  const { w = 2.2, h = 8, fl = 4.5, seed = 31 } = o; const K = new Kit(seed);
  K.box('ashlar', w, h, w, 0, h / 2, 0, { grad: [0.7, 1] });
  for (const y of [h * 0.45, h * 0.72, h]) K.box('stone', w + 0.24, 0.16, w + 0.24, 0, y, 0, { tint: 1.05 });
  for (let f = 0; f < 4; f++) { const P = faceM(0, 0, 0, f * PI / 2); for (const y of [h * 0.58, h * 0.86]) { K.add('winDark', new THREE.PlaneGeometry(0.4, 0.9), 0, y, w / 2 + 0.012, { parent: P }); K.box('stone', 0.56, 0.1, 0.1, 0, y - 0.5, w / 2, { parent: P }); } }
  K.cyl('slate', 0.0, w * 0.78, fl, 4, 0, h + 0.08 + fl / 2, 0, { ry: PI / 4, flatShade: true, tint: 1.3 });
  K.cyl('flat', 0.0, 0.07, 0.5, 6, 0, h + fl + 0.2, 0, { tint: lin(150, 120, 60) });
  return K.build();
}
