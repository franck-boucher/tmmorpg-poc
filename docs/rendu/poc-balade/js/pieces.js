// Pièces du kit : maison (étages, colombages, encorbellement, toit à coyau, lucarnes, cheminées), escalier,
// balustrade, réverbère, tonneau, caisse, étal, arbre, vigne. Tout est paramétrique : une graine = une variante.
import { face, windowPiece, doorPiece, leafCard, nrm } from './kit.js';
import { mulberry } from './rng.js';
import * as THREE from 'three';

const sides = (hw, hd, y) => [
  [[-hw, y, hd], [1, 0, 0], [0, 0, 1], 2 * hw], [[hw, y, hd], [0, 0, -1], [1, 0, 0], 2 * hd],
  [[hw, y, -hd], [-1, 0, 0], [0, 0, -1], 2 * hw], [[-hw, y, -hd], [0, 0, 1], [-1, 0, 0], 2 * hd]];

export function house(b, s) {
  const r = mulberry(s.seed || 1), out = { lanterns: [], chimneys: [] };
  b.at(s.x, s.y || 0, s.z, s.ry || 0, () => {
    let hw = s.w / 2, hd = s.d / 2, y = 0;
    s.floors.forEach((f, fi) => {
      if (f.jet) {
        for (const [O, R, N, L] of sides(hw, hd, y)) { const F = face(b, O, R, N); for (let u = 0.12; u < L; u += 0.44) F.box('wood', u - 0.065, -0.17, u + 0.065, 0, -0.02, f.jet + 0.05, { grain: true, c: 0.85 }); }
        hw += f.jet; hd += f.jet;
      }
      sides(hw, hd, y).forEach(([O, R, N, L], si) => {
        const F = face(b, O, R, N), nm = 'frbl'[si], lo = fi ? 0.86 : 0.58;
        { const hm = Math.max(f.h - 0.75, f.h * 0.6), tp = fi === s.floors.length - 1 ? 0.6 : 0.72; F.quad(f.mat, 0, 0, L, hm, 0, { c: [lo, lo, 1, 1] }); F.quad(f.mat, 0, hm, L, f.h, 0, { c: [1, 1, tp, tp] }); }
        if (s.lod && si > 1) return;
        decorate(b, F, L, f, fi, (f.pat && f.pat[nm]) || '', r, s, out);
      });
      y += f.h;
    });
    roof(b, hw, hd, y, s.roof, r, out, s);
    if (s.turret) { // tourelle d'angle en encorbellement : casse la boîte
      const [tx, tz, tr = 0.95, y0 = 2.5, hh = y - 2.5 + 1.2] = s.turret, P = [[0.15, -0.9], [tr * 0.6, -0.5], [tr, 0], [tr, hh]];
      b.lathe('trim', tx, y0, tz, [[0.15, -0.9], [tr * 0.6, -0.5], [tr + 0.05, 0], [tr + 0.05, 0.14], [tr, 0.14]], 10);
      b.lathe(s.turretMat || 'plaster', tx, y0 + 0.14, tz, [[tr, 0], [tr, hh]], 10, { c: 0.95 });
      for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832; b.tube('wood', [tx + Math.cos(a) * (tr + 0.01), y0 + 0.14, tz + Math.sin(a) * (tr + 0.01)], [tx + Math.cos(a) * (tr + 0.01), y0 + 0.14 + hh, tz + Math.sin(a) * (tr + 0.01)], 0.05, 0.05, 4); }
      for (const v of [0.14, hh * 0.45, hh + 0.08]) b.lathe('wood', tx, y0 + v, tz, [[tr + 0.03, -0.06], [tr + 0.06, -0.06], [tr + 0.06, 0.06], [tr + 0.03, 0.06]], 10);
      for (const [a, v] of [[1.0, 0.55], [2.15, 0.55], [1.55, hh * 0.45 + 0.4]]) { const N = [Math.cos(a), 0, Math.sin(a)], R = [-Math.sin(a), 0, Math.cos(a)], F = face(b, [tx + N[0] * (tr - 0.03) - R[0] * 0.3, y0, tz + N[2] * (tr - 0.03) - R[2] * 0.3], R, N), lit = r() < 0.5; windowPiece(b, F, 0.3, v, 0.42, 0.8, { style: 'wood', k: lit ? Math.floor(r() * 4) : 4, tint: winTint(lit, r) }); }
      b.lathe(s.roof.mat || 'slate', tx, y0 + 0.14 + hh, tz, [[tr + 0.28, -0.1], [tr * 0.7, 0.7], [tr * 0.3, 1.7], [0.04, 2.5]], 10, { flat: true });
      b.lathe('brass', tx, y0 + 0.14 + hh + 2.5, tz, [[0.04, 0], [0.1, 0.12], [0.02, 0.3], [0, 0.8]], 5);
    }
  });
  return out;
}

// teinte d'une fenêtre : allumée (ambre, paille, rosé, plus ou moins fort) ou éteinte (reflet froid du ciel)
export function winTint(lit, r) {
  if (!lit) { const k = 0.8 + r() * 0.7; return [0.88 * k, 1.0 * k, 1.16 * k]; }
  const k = 0.35 + Math.pow(r(), 1.6) * 0.95, t = r();
  return t < 0.5 ? [k, k * 0.9, k * 0.72] : t < 0.8 ? [k * 1.05, k * 1.02, k * 0.95] : [k, k * 0.8, k * 0.85];
}
function decorate(b, F, L, f, fi, pat, r, s, out) {
  const nb = pat.length || Math.max(1, Math.round(L / 1.5)), bw = L / nb, timber = f.kind === 'timber';
  if (!timber) {
    if (fi === 0) F.box('trimDark', -0.08, 0, L + 0.08, 0.44, 0, 0.1, { cb: 0.55, ct: 0.95 });
    if (!s.lod) for (let v = fi === 0 ? 0.44 : 0, j = 0; v < f.h - 0.5; v += 0.35, j++) { const q = j % 2 ? 0.48 : 0.3, c = 0.9 + 0.14 * r(); F.box('trim', -0.045, v, q, v + 0.32, 0, 0.055, { c }); F.box('trim', L - q, v, L + 0.045, v + 0.32, 0, 0.055, { c }); }
    F.box('trim', -0.11, f.h - 0.15, L + 0.11, f.h, 0, 0.14, { cb: 0.75 }); F.box('trim', -0.07, f.h - 0.25, L + 0.07, f.h - 0.15, 0, 0.075, { c: 0.82 });
  } else {
    F.box('wood', -0.02, 0, L + 0.02, 0.2, 0, 0.075, { grain: true }); F.box('wood', -0.02, f.h - 0.18, L + 0.02, f.h, 0, 0.075, { grain: true });
    F.box('wood', 0, 0.74, L, 0.85, 0, 0.055, { grain: true });
    for (let i = 0; i <= nb; i++) { const u = Math.min(L - 0.1, Math.max(0.1, i * bw)); F.box('wood', u - 0.1, 0.2, u + 0.1, f.h - 0.18, 0, 0.065, { grain: true, c: 0.9 + 0.2 * r() }); }
  }
  for (let i = 0; i < nb; i++) {
    const ch = pat[i] || '-', uc = (i + 0.5) * bw;
    if (ch === 'w' || ch === 'W' || ch === 'o') {
      const lit = r() < (f.dim ?? (ch === 'W' ? 0.62 : 0.14)), k = lit ? Math.floor(r() * 4) : 4 + Math.floor(r() * 2), tint = s.nacre && lit && r() < 0.45 ? (r() < 0.5 ? [1.0, 0.78, 0.92] : [0.78, 1.0, 0.9]).map(v => v * (0.5 + 0.4 * r())) : winTint(lit, r);   // nacre : pastel, pas plus d'une fenêtre allumée sur deux
      const vr = r(), variant = s.mid || s.lod ? '' : vr < 0.16 ? 'planter' : vr < 0.3 ? 'linge' : vr < 0.44 && !lit ? 'closed' : '';
      if (timber) windowPiece(b, F, uc, 0.85, Math.min(0.82, bw - 0.36), f.h - 0.85 - 0.42, { style: 'wood', k, tint, shutters: f.shut && bw > 1.5 && r() < 0.6 ? f.shut : (variant === 'closed' ? 'planksDark' : null), variant, planter: variant === 'planter' });
      else windowPiece(b, F, uc, fi === 0 ? 1.0 : 0.72, 0.84, Math.min(1.3, f.h - 1.55), { style: 'stone', k, tint, shutters: f.shut && r() < 0.7 ? f.shut : (variant === 'closed' ? 'planksDark' : null), variant, planter: variant === 'planter' });
    } else if (ch === 'd') {
      doorPiece(b, F, uc, 1.02, 2.08, { k: f.door || 0 });
      // lanterne de porte
      const p = F.P(uc + 0.85, 2.25, 0.3); b.box('iron', p[0] - 0.03, p[1] + 0.2, p[2] - 0.03, p[0] + 0.03, p[1] + 0.26, p[2] + 0.03);
      const q = F.P(uc + 0.85, 2.45, 0); b.tube('iron', q, [p[0], p[1] + 0.24, p[2]], 0.018, 0.018, 4);
      b.box('lampGlass', p[0] - 0.07, p[1], p[2] - 0.07, p[0] + 0.07, p[1] + 0.2, p[2] + 0.07); b.box('iron', p[0] - 0.09, p[1] - 0.03, p[2] - 0.09, p[0] + 0.09, p[1], p[2] + 0.09);
      out.lanterns.push(b._w(p));
    } else if (timber && (ch === 'x' || ch === '/' || ch === '\\')) {
      const a = [uc - bw / 2 + 0.1, 0.85], c = [uc + bw / 2 - 0.1, f.h - 0.18];
      if (ch !== '\\') F.beam('wood', a, c, 0.12, 0, 0.055); if (ch !== '/') F.beam('wood', [a[0], c[1]], [c[0], a[1]], 0.12, 0, 0.05);
      F.box('wood', uc - 0.06, 0.2, uc + 0.06, 0.74, 0, 0.05, { grain: true });
    } else if (timber) { F.box('wood', uc - 0.06, 0.2, uc + 0.06, 0.74, 0, 0.05, { grain: true }); if (ch === '|') F.box('wood', uc - 0.06, 0.85, uc + 0.06, f.h - 0.18, 0, 0.05, { grain: true }); }
    if (ch === 'v' || (f.ivy && f.ivy.includes('frbl'[0]))) { }
  }
}
// vigne vierge qui grimpe sur une façade : u0..u1, hauteur max h
export function ivy(b, F, u0, u1, h, r, k = 2, n = 26) {
  const rot = Math.atan2(F.R[2], F.R[0]);
  for (let i = 0; i < n; i++) { const t = r(), v = Math.pow(r(), 1.5) * h, u = u0 + (u1 - u0) * (0.5 + (t - 0.5) * (1 - 0.6 * v / h)); leafCard(b, F.P(u, v + 0.2, 0.07 + r() * 0.12), 0.55 + r() * 0.4, r() < 0.75 ? k : 0, rot + (r() - 0.5) * 0.5, F.N, 0.75 + 0.4 * r(), true); }
}

function roof(b, hw, hd, y, o, r, out, s) {
  if (o.axis === 'z') b.at(0, 0, 0, Math.PI / 2, () => roofX(b, hd, hw, y, o, r, out, s)); else roofX(b, hw, hd, y, o, r, out, s);
}
function roofX(b, hw, hd, y0, o, r, out, s) {
  const h = o.h, ov = o.ov ?? 0.4, og = o.og ?? 0.3, X = hw + og, mat = o.mat || 'slate', T = 0.12;
  const z1 = hd * 0.56, yk = y0 + h * 0.36, ye = y0 - 0.15, yr = y0 + h, ze = hd + ov;
  const NS = s.lod ? 1 : 6, sag = s.lod ? 0 : (o.sag ?? 0.07 + 0.08 * r()), tilt = s.lod ? 0 : (r() - 0.5) * 0.08, SAG = x => sag * Math.sin(Math.PI * (x + X) / (2 * X)) + tilt * x / X, MM = b.mats[mat].userData.m || 1;
  for (const sg of [1, -1]) {
    const prof = [[ze * sg, ye], [z1 * sg, yk], [0, yr]]; let vo = 0;
    for (let j = 0; j < 2; j++) {
      const [za, ya] = prof[j], [zb, yb] = prof[j + 1];
      // pan découpé en tranches : le faîte s'affaisse au milieu (vieille charpente), le brisis à moitié, l'égout reste droit
      for (let q = 0; q < NS; q++) { const xa = -X + (2 * X * q) / NS, xb = -X + (2 * X * (q + 1)) / NS, la = SAG(xa), lb = SAG(xb), ka = j ? 0.5 : 0, kb = j ? 1 : 0.5;
        b.poly(mat, [[xa, ya - la * ka, za], [xb, ya - lb * ka, za], [xb, yb - lb * kb, zb], [xa, yb - la * kb, zb]], { out: [0, 1, 0.5 * sg], uv: [[(xa + X + 3.3 * j + (sg > 0 ? 0 : 5.1) + hw) / MM, vo / MM], [(xb + X + 3.3 * j + (sg > 0 ? 0 : 5.1) + hw) / MM, vo / MM], [(xb + X + 3.3 * j + (sg > 0 ? 0 : 5.1) + hw) / MM, (vo + Math.hypot(zb - za, yb - ya)) / MM], [(xa + X + 3.3 * j + (sg > 0 ? 0 : 5.1) + hw) / MM, (vo + Math.hypot(zb - za, yb - ya)) / MM]], c: j ? [0.95, 0.95, 1.05, 1.05] : [0.78, 0.78, 0.95, 0.95] }); }
      b.quad('wood', [-X, ya - T, za], [X, ya - T, za], [X, yb - T - (j ? 0.1 : 0.05), zb], [-X, yb - T - (j ? 0.1 : 0.05), zb], { out: [0, -1, -0.5 * sg], c: 0.55 });
      for (const sx of [-1, 1]) b.quad('wood', [sx * X, ya, za], [sx * X, yb, zb], [sx * X, yb - T - 0.04, zb], [sx * X, ya - T - 0.04, za], { out: [sx, 0, 0], c: 0.9, edge: true });
      vo += Math.hypot(zb - za, yb - ya);
    }
    // rang d'égout doublé : une épaisseur d'ardoise en relief au bord du toit
    if (!s.lod) { const t = 0.3 / Math.hypot(ze - z1, yk - ye), zq = (ze + (z1 - ze) * t) * sg, yq = ye + (yk - ye) * t; b.quad(mat, [-X - 0.02, ye + 0.035, (ze + 0.03) * sg], [X + 0.02, ye + 0.035, (ze + 0.03) * sg], [X + 0.02, yq + 0.035, zq], [-X - 0.02, yq + 0.035, zq], { out: [0, 1, 0.5 * sg], edge: true, uo: 1.7 + hw, c: 0.86 }); b.quad(mat, [-X - 0.02, ye + 0.035, (ze + 0.03) * sg], [X + 0.02, ye + 0.035, (ze + 0.03) * sg], [X + 0.02, ye - 0.01, (ze + 0.03) * sg], [-X - 0.02, ye - 0.01, (ze + 0.03) * sg], { out: [0, 0, sg], c: 0.6 }); }
    b.quad('wood', [-X, ye, ze * sg], [X, ye, ze * sg], [X, ye - T, ze * sg], [-X, ye - T, ze * sg], { out: [0, 0, sg], c: 0.8, edge: true });
    if (!s.lod) b.tube('lead', [-X + 0.05, ye - 0.05, (ze + 0.06) * sg], [X - 0.05, ye - 0.05, (ze + 0.06) * sg], 0.065, 0.065, 5, { c: 0.8 });
  }
  for (let q = 0; q < NS; q++) { const xa = -X - 0.03 + ((2 * X + 0.06) * q) / NS, xb = -X - 0.03 + ((2 * X + 0.06) * (q + 1)) / NS; b.tube('lead', [xa, yr + 0.02 - SAG(xa), 0], [xb, yr + 0.02 - SAG(xb), 0], 0.11, 0.11, 4); }
  const yAt = z => ye + (ze - z) * (yk - ye) / (ze - z1), gm = o.gmat || 'plaster';
  for (const sx of [1, -1]) {
    const ring = [[hd, y0], [hd, yAt(hd)], [z1, yk - 0.02], [0, yr - 0.03], [-z1, yk - 0.02], [-hd, yAt(hd)], [-hd, y0]];
    for (let i = 0; i < ring.length - 1; i++) b.poly(gm, [[sx * hw, y0, 0], [sx * hw, ring[i][1], ring[i][0]], [sx * hw, ring[i + 1][1], ring[i + 1][0]]], { out: [sx, 0, 0], c: 0.92 });
    if (s.lod) continue;
    const F = sx > 0 ? face(b, [hw, y0, hd], [0, 0, -1], [1, 0, 0]) : face(b, [-hw, y0, -hd], [0, 0, 1], [-1, 0, 0]), L = 2 * hd, ua = hd - z1;
    if (o.gtimber !== false) {
      F.box('wood', -0.02, 0, L + 0.02, 0.17, 0, 0.075, { grain: true });
      for (const m of [0, 1]) { const U = u => (m ? L - u : u); F.beam('wood', [U(0.05), yAt(hd) - y0 - 0.12], [U(ua), yk - y0 - 0.14], 0.17, 0, 0.065); F.beam('wood', [U(ua), yk - y0 - 0.14], [U(hd), h - 0.16], 0.17, 0, 0.065); F.beam('wood', [U(hd * 0.42), 0.17], [U(hd * 0.42), yAt(hd - hd * 0.42) - y0 - 0.2], 0.13, 0, 0.055); }
      F.box('wood', ua - 0.1, h * 0.36 - 0.22, L - ua + 0.1, h * 0.36 - 0.08, 0, 0.065, { grain: true });
      F.box('wood', hd - 0.075, h * 0.36 - 0.08, hd + 0.075, h - 0.25, 0, 0.055, { grain: true });
    } else { F.box('trim', -0.1, -0.15, L + 0.1, 0, 0, 0.14, { cb: 0.75 }); }
    if (h > 2.1) { const lit = r() < 0.3; windowPiece(b, F, hd, 0.3, 0.6, Math.min(0.85, h * 0.36 - 0.6), { style: o.gtimber !== false ? 'wood' : 'stone', k: lit ? Math.floor(r() * 4) : 4, tint: winTint(lit, r) }); }
  }
  for (const du of o.dormers || []) {
    const x = du * hw, zf = z1 + 0.35, yb = yAt(zf) - 0.05, w2 = 0.5, H = 0.92, rh = 0.5, back = zf - 1.7, dl = r() < 0.3, k = dl ? Math.floor(r() * 4) : 4;
    const F = face(b, [x - w2, yb, zf], [1, 0, 0], [0, 0, 1]);
    F.quad('planksDark', 0, 0, 2 * w2, H, 0, { c: 0.9 }); windowPiece(b, F, w2, 0.16, 0.56, 0.64, { style: 'wood', k, tint: winTint(dl, r) });
    for (const sx of [-1, 1]) {
      b.quad('planksDark', [x + sx * w2, yb, zf], [x + sx * w2, yb, back], [x + sx * w2, yb + H, back], [x + sx * w2, yb + H, zf], { out: [sx, 0, 0], c: 0.8 });
      b.quad(mat, [x + sx * (w2 + 0.16), yb + H - 0.07, zf + 0.16], [x + sx * (w2 + 0.16), yb + H - 0.07, back], [x, yb + H + rh, back], [x, yb + H + rh, zf + 0.16], { out: [sx, 1, 0], edge: true, uo: x });
      b.quad('wood', [x + sx * (w2 + 0.16), yb + H - 0.07, zf + 0.16], [x, yb + H + rh, zf + 0.16], [x, yb + H + rh - 0.1, zf + 0.16], [x + sx * (w2 + 0.16), yb + H - 0.17, zf + 0.16], { out: [0, 0, 1], c: 0.9 });
    }
    b.poly('planksDark', [[x - w2, yb + H, zf], [x + w2, yb + H, zf], [x, yb + H + rh - 0.08, zf]], { out: [0, 0, 1], c: 0.85 });
  }
  for (const [cx, cz, top, w = 0.62] of o.chimneys || []) {
    const yb = y0 + 0.2, yt = y0 + h + top;
    b.box('brick', cx - w / 2, yb, cz - w / 2, cx + w / 2, yt, cz + w / 2, { skip: 'bt', cb: 0.8 });
    b.box('trim', cx - w / 2 - 0.04, yt - 0.42, cz - w / 2 - 0.04, cx + w / 2 + 0.04, yt - 0.34, cz + w / 2 + 0.04, { c: 0.85 });
    b.bevel('trim', cx - w / 2 - 0.08, yt, cz - w / 2 - 0.08, cx + w / 2 + 0.08, yt + 0.15, cz + w / 2 + 0.08, 0.05);
    for (const dx of w > 0.7 ? [-0.2, 0.2] : [0]) b.lathe('terra', cx + dx, yt + 0.15, cz, [[0.1, 0], [0.08, 0.3], [0.11, 0.33], [0.11, 0.38], [0.07, 0.38]], 6);
    out.chimneys.push(b._w([cx, yt + 0.55, cz]));
  }
}

export function stairs(b, x0, x1, zTop, yTop, n, run) {
  const rise = yTop / n, r = mulberry(4), t = 0.36, zEnd = zTop + (n - 1) * run + 0.25;
  for (let k = 1; k < n; k++) b.bevel('flag', x0, 0, zTop + (k - 1) * run, x1, yTop - k * rise, zTop + k * run + 0.035, 0.022, { skip: 'b', tint: [0.9 + 0.12 * r(), 0.9 + 0.1 * r(), 0.9 + 0.1 * r()], cb: 0.7 });
  const posts = [];
  for (const [xa, xb, sx] of [[x0 - t, x0, -1], [x1, x1 + t, 1]]) {
    const A = z => [[xa, 0, z], [xb, 0, z]], yA = yTop + 0.52, yB = 0.52;
    b.quad('rubble', [xa, 0, zTop], [xa, 0, zEnd], [xa, yB, zEnd], [xa, yA, zTop], { out: [-1, 0, 0], c: [0.6, 0.6, 1, 1] });
    b.quad('rubble', [xb, 0, zTop], [xb, 0, zEnd], [xb, yB, zEnd], [xb, yA, zTop], { out: [1, 0, 0], c: [0.6, 0.6, 1, 1] });
    b.quad('rubble', [xa, 0, zEnd], [xb, 0, zEnd], [xb, yB, zEnd], [xa, yB, zEnd], { out: [0, 0, 1] });
    // chaperon incliné
    const dz = zEnd - zTop, dy = yB - yA, L = Math.hypot(dz, dy), ux = [0, dy / L, dz / L], up = [0, dz / L, -dy / L];
    b.obox('trim', [(xa + xb) / 2, (yA + yB) / 2 + 0.05, (zTop + zEnd) / 2], [t / 2 + 0.06, 0, 0], [up[0] * 0.07, up[1] * 0.07, up[2] * 0.07], [0, ux[1] * (L / 2 + 0.05), ux[2] * (L / 2 + 0.05)]);
    // poteau de départ, avec sa lanterne
    b.box('ashlar', xa - 0.07, 0, zEnd - 0.02, xb + 0.07, 0.82, zEnd + 0.48, { cb: 0.6 });
    b.box('trimDark', xa - 0.1, 0, zEnd - 0.05, xb + 0.1, 0.16, zEnd + 0.51, { cb: 0.6 });
    b.bevel('trim', xa - 0.12, 0.82, zEnd - 0.07, xb + 0.12, 0.97, zEnd + 0.53, 0.05);
    posts.push([(xa + xb) / 2, 0.97, zEnd + 0.23]);
  }
  return posts;
}

export function balustrade(b, x0, z0, x1, z1, y, o = {}) {
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), np = Math.max(1, Math.round(L / (o.span || 2.8)));
  b.at(x0, y, z0, Math.atan2(-dz, dx), () => b.xf(new THREE.Matrix4().makeScale(1, o.hs || 1, 1), () => {
    b.bevel('trim', -0.1, 0, -0.17, L + 0.1, 0.11, 0.17, 0.025, { cb: 0.8 });
    for (let i = 0; i <= np; i++) {
      const u = (i * L) / np;
      b.box('trim', u - 0.17, 0.11, -0.17, u + 0.17, 0.88, 0.17, { cb: 0.82 }); b.bevel('trim', u - 0.22, 0.88, -0.22, u + 0.22, 1.0, 0.22, 0.05);
      b.box('trim', u - 0.2, 0.11, -0.2, u + 0.2, 0.2, 0.2, { c: 0.9 });
      if (i < np) { const a = u + 0.17, e = u + L / np - 0.17, nbal = Math.max(1, Math.round((e - a) / 0.27)); for (let k = 0; k < nbal; k++) b.lathe('trim', a + ((k + 0.5) * (e - a)) / nbal, 0.11, 0, [[0.075, 0], [0.08, 0.04], [0.045, 0.085], [0.07, 0.17], [0.095, 0.27], [0.085, 0.34], [0.05, 0.5], [0.04, 0.56], [0.07, 0.6], [0.07, 0.64]], 6, { c: 0.95 }); }
    }
    b.bevel('trim', -0.05, 0.75, -0.15, L + 0.05, 0.88, 0.15, 0.03);
  }));
}

// mur bas ou de soutènement, avec chaperon et contreforts ; N = côté visible
export function wall(b, x0, z0, x1, z1, y0, y1, o = {}) {
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), th = o.th ?? 0.4, mat = o.mat || 'rubble';
  b.at(x0, y0, z0, Math.atan2(-dz, dx), () => {
    const h = y1 - y0;
    b.box(mat, 0, 0, -th, L, h, 0, { skip: 'b' + (o.skip || ''), cb: 0.55, ct: 1 });
    if (o.plinth !== false) b.box('trimDark', -0.02, 0, -0.02, L + 0.02, 0.2, 0.07, { cb: 0.55 });
    if (o.cope !== false) b.bevel('trim', -0.06, h - 0.02, -th - 0.07, L + 0.06, h + 0.13, 0.08, 0.035);
    if (o.butt) for (let u = o.butt / 2; u < L; u += o.butt) { b.box(mat, u - 0.24, 0, 0, u + 0.24, h - 0.18, 0.18, { skip: 'bk', cb: 0.55 }); b.poly('trim', [[u - 0.26, h - 0.18, 0.2], [u + 0.26, h - 0.18, 0.2], [u + 0.26, h - 0.02, 0], [u - 0.26, h - 0.02, 0]], { out: [0, 1, 1] }); b.box('trimDark', u - 0.27, 0, 0, u + 0.27, 0.22, 0.22, { cb: 0.55 }); }
  });
}

export function lamp(b, x, y, z, twin = false, rot = 0) {
  b.lathe('iron', x, y, z, [[0.17, 0], [0.17, 0.07], [0.11, 0.13], [0.1, 0.48], [0.06, 0.56], [0.05, 1.1], [0.065, 1.13], [0.045, 1.17], [0.04, 2.62], [0.065, 2.66], [0.065, 2.72], [0.03, 2.76]], 8);
  const lights = [];
  const lantern = (lx, ly, lz) => {
    b.lathe('iron', lx, ly, lz, [[0.04, 0], [0.12, 0.07], [0.12, 0.09]], 4, { rot: 0.785, flat: true });
    b.lathe('lampGlass', lx, ly + 0.09, lz, [[0.1, 0], [0.16, 0.3]], 4, { rot: 0.785, flat: true });
    b.lathe('iron', lx, ly + 0.39, lz, [[0.2, 0], [0.09, 0.12], [0.035, 0.17], [0.035, 0.22], [0, 0.27]], 4, { rot: 0.785, flat: true });
    for (let i = 0; i < 4; i++) { const a = 0.785 + i * 1.5708; b.tube('iron', [lx + Math.cos(a) * 0.1, ly + 0.09, lz + Math.sin(a) * 0.1], [lx + Math.cos(a) * 0.16, ly + 0.39, lz + Math.sin(a) * 0.16], 0.012, 0.012, 3); }
    lights.push([lx, ly + 0.24, lz]);
  };
  if (!twin) lantern(x, y + 2.76, z);
  else {
    const c = Math.cos(rot), s = Math.sin(rot);
    for (const sg of [-1, 1]) {
      const ex = x + c * 0.52 * sg, ez = z + s * 0.52 * sg;
      b.tube('iron', [x, y + 2.3, z], [x + c * 0.3 * sg, y + 2.52, z + s * 0.3 * sg], 0.022, 0.02, 4); b.tube('iron', [x + c * 0.3 * sg, y + 2.52, z + s * 0.3 * sg], [ex, y + 2.42, ez], 0.02, 0.018, 4);
      b.tube('iron', [x, y + 2.0, z], [x + c * 0.36 * sg, y + 2.3, z + s * 0.36 * sg], 0.016, 0.014, 4); b.tube('iron', [x + c * 0.36 * sg, y + 2.3, z + s * 0.36 * sg], [ex, y + 2.42, ez], 0.014, 0.014, 4);
      lantern(ex, y + 2.42, ez);
    }
    b.lathe('iron', x, y + 2.76, z, [[0.03, 0], [0.06, 0.05], [0.02, 0.12], [0, 0.3]], 6);
  }
  return lights;
}

export function barrel(b, x, y, z, s = 1, tint = [1, 1, 1]) {
  const P = [[0.25, 0], [0.31, 0.16], [0.345, 0.42], [0.345, 0.5], [0.31, 0.76], [0.25, 0.92], [0.225, 0.92], [0.22, 0.87], [0, 0.87]].map(([r, h]) => [r * s, h * s]);
  b.lathe('planks', x, y, z, P, 10, { tint, uo: x });
  for (const [h, rr] of [[0.1, 0.292], [0.3, 0.338], [0.62, 0.338], [0.82, 0.292]]) b.lathe('iron', x, y, z, [[rr * s, (h - 0.03) * s], [(rr + 0.012) * s, (h - 0.03) * s], [(rr + 0.012) * s, (h + 0.03) * s], [rr * s, (h + 0.03) * s]], 10, { flat: true });
}
export function crate(b, x, y, z, s = 0.6, ry = 0, mat = 'planks') {
  b.at(x, y, z, ry, () => {
    const h = s / 2; b.box(mat, -h, 0, -h, h, s, h, { grain: true, cb: 0.7, skip: 'b' });
    const e = 0.05, o = 0.012;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const cx = sx * (h - e / 2 + o), cz = sz * (h - e / 2 + o); b.box('planksDark', cx - e / 2, 0, cz - e / 2, cx + e / 2, s + o, cz + e / 2, { grain: true, c: 0.8 }); }
    for (const yy of [0, s - e]) { b.box('planksDark', -h - o, yy, h - e, h + o, yy + e, h + o, { grain: true, c: 0.85 }); b.box('planksDark', -h - o, yy, -h - o, h + o, yy + e, -h + e, { grain: true, c: 0.85 }); b.box('planksDark', h - e, yy, -h, h + o, yy + e, h, { grain: true, c: 0.85 }); b.box('planksDark', -h - o, yy, -h, -h + e, yy + e, h, { grain: true, c: 0.85 }); }
  });
}
export function sack(b, x, y, z, s = 1, rot = 0) { b.lathe('cloth2', x, y, z, [[0.16, 0], [0.24, 0.1], [0.25, 0.3], [0.18, 0.46], [0.07, 0.52], [0.1, 0.6], [0, 0.58]].map(([r, h]) => [r * s, h * s]), 7, { rot }); }
export function basket(b, x, y, z, s = 1, fill = null) { b.lathe('planks', x, y, z, [[0.18, 0], [0.26, 0.26], [0.27, 0.3], [0.24, 0.3], [0.22, 0.22], [0, 0.2]].map(([r, h]) => [r * s, h * s]), 8, { tint: [1.2, 1.05, 0.8] }); if (fill) for (let i = 0; i < 5; i++) b.lathe('terra', x + Math.cos(i * 1.3) * 0.1 * s, y + 0.2 * s, z + Math.sin(i * 1.3) * 0.1 * s, [[0, 0], [0.07 * s, 0.05 * s], [0.07 * s, 0.1 * s], [0, 0.15 * s]], 5, { tint: fill }); }

export function stall(b, x, y, z, ry = 0) {
  b.at(x, y, z, ry, () => {
    for (const [px, pz, h] of [[-1.1, 0.6, 2.0], [1.1, 0.6, 2.0], [-1.1, -0.6, 2.45], [1.1, -0.6, 2.45]]) b.box('wood', px - 0.05, 0, pz - 0.05, px + 0.05, h, pz + 0.05, { grain: true });
    b.box('planks', -1.15, 0.78, -0.45, 1.15, 0.86, 0.6, { grain: true }); b.box('planksDark', -1.1, 0.2, 0.5, 1.1, 0.78, 0.55, { grain: true, cb: 0.6 });
    for (let i = 0; i < 6; i++) { const u0 = -1.3 + i * 0.4333, c = i % 2 ? 'cloth2' : 'cloth'; b.quad(c, [u0, 1.9, 0.95], [u0 + 0.4333, 1.9, 0.95], [u0 + 0.4333, 2.5, -0.75], [u0, 2.5, -0.75], { out: [0, 1, 0.3] }); b.quad(c, [u0, 1.9, 0.95], [u0 + 0.4333, 1.9, 0.95], [u0 + 0.4333, 1.72, 0.96], [u0, 1.72, 0.96], { out: [0, 0, 1], c: 0.85 }); }
    crate(b, -0.7, 0.86, 0.05, 0.42, 0.2); basket(b, 0, 0.86, 0.1, 1, [1.3, 0.5, 0.3]); basket(b, 0.6, 0.86, 0, 0.9, [1.2, 1.0, 0.4]);
  });
}

export function tree(b, x, y, z, s, k, seed) {
  // tronc épais à empattement et racines, 4 branches maîtresses en 3D, puis un bouquet de cartes autour de chaque bout de branche
  // (20 cartes en tout). Cœur brun-rouge sombre, pourtour ocre clair, dessus doré côté soleil.
  const r = mulberry(seed), tw = [0.62, 0.52, 0.45], top = [x + 0.12 * s, y + 1.75 * s, z + 0.05 * s];
  b.lathe('wood', x, y, z, [[0.58 * s, 0], [0.36 * s, 0.2 * s], [0.29 * s, 0.5 * s]], 8, { tint: tw });
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + r() * 0.6; b.tube('wood', [x + Math.cos(a) * 0.2 * s, y + 0.28 * s, z + Math.sin(a) * 0.2 * s], [x + Math.cos(a) * (0.75 + 0.3 * r()) * s, y - 0.03, z + Math.sin(a) * (0.75 + 0.3 * r()) * s], 0.13 * s, 0.05 * s, 5, { tint: tw }); }
  b.tube('wood', [x, y + 0.4 * s, z], [x + 0.07 * s, y + 1.1 * s, z + 0.03 * s], 0.29 * s, 0.22 * s, 8, { tint: tw }); b.tube('wood', [x + 0.07 * s, y + 1.1 * s, z + 0.03 * s], top, 0.22 * s, 0.17 * s, 7, { tint: tw });
  const C = [top[0], y + 3.35 * s, top[2]], tips = [];
  for (let i = 0; i < 4; i++) {
    const a = i * 1.5708 + 0.5 + r() * 0.7, rad = (1.15 + 0.45 * r()) * s, hh = (2.55 + 0.75 * r()) * s, mid = [top[0] + Math.cos(a) * rad * 0.45, y + (hh / s * 0.72 + 0.35) * s, top[2] + Math.sin(a) * rad * 0.45], tip = [top[0] + Math.cos(a) * rad, y + hh, top[2] + Math.sin(a) * rad];
    b.tube('wood', top, mid, 0.14 * s, 0.09 * s, 5, { tint: tw }); b.tube('wood', mid, tip, 0.09 * s, 0.035 * s, 4, { tint: tw });
    const a2 = a + 0.9, t2 = [mid[0] + Math.cos(a2) * 0.7 * s, mid[1] + 0.45 * s, mid[2] + Math.sin(a2) * 0.7 * s]; b.tube('wood', mid, t2, 0.06 * s, 0.025 * s, 4, { tint: tw });
    tips.push(tip, t2);
  }
  tips.push([C[0], y + 4.1 * s, C[2]], [C[0] + 0.3 * s, y + 3.1 * s, C[2] + 0.2 * s]);
  // feuillage : beaucoup de petites cartes en grappes (9 par bout de branche + un remplissage de la couronne).
  // Trois tons : cœur sombre brun-rouge, milieu roux, pointes claires côté soleil. Normales vers l'extérieur de la couronne.
  const card = (p, sz) => {
    const d = nrm([p[0] - C[0], (p[1] - C[1]) * 1.1 + 0.2 * s, p[2] - C[2]]), out = Math.min(1, Math.hypot(p[0] - C[0], (p[1] - C[1]) * 1.2, p[2] - C[2]) / (1.9 * s)), sun = Math.max(0, d[0] * -0.75 + d[1] * 0.45 + d[2] * 0.3);
    const tone = out < 0.45 ? 0 : sun > 0.45 && out > 0.7 ? 2 : 1, j = 0.9 + 0.2 * r();
    const t = tone === 0 ? [0.42 * j, 0.34 * j, 0.33 * j] : tone === 1 ? [0.78 * j, 0.66 * j, 0.56 * j] : [0.84 * j, 0.66 * j, 0.42 * j];
    const half = r() < 0.4, qa = Math.floor(r() * 2) * 0.5, qb = Math.floor(r() * 2) * 0.5;
    leafCard(b, p, sz * (half ? 0.8 : 1), r() < 0.25 + 0.4 * sun ? 1 : k, r() * 3.14, d, t, false, half ? [qa, qb, qa + 0.5, qb + 0.5] : null);
  };
  tips.forEach(tp => { for (let j = 0; j < 9; j++) { const a = r() * 6.283, e = Math.acos(2 * r() - 1), rr = Math.cbrt(r()) * 0.85 * s; card([tp[0] + Math.sin(e) * Math.cos(a) * rr, tp[1] + Math.cos(e) * rr * 0.7 + 0.1 * s, tp[2] + Math.sin(e) * Math.sin(a) * rr], (0.62 + 0.3 * r()) * s); } });
  for (let j = 0; j < 26; j++) { const a = r() * 6.283, e = Math.acos(2 * r() - 1), rr = (0.55 + 0.45 * r()); card([C[0] + Math.sin(e) * Math.cos(a) * rr * 1.75 * s, C[1] + Math.cos(e) * rr * 1.05 * s, C[2] + Math.sin(e) * Math.sin(a) * rr * 1.75 * s], (0.6 + 0.3 * r()) * s); }
}
export function bush(b, x, y, z, s, k, seed, n = 9) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, rad = r() * 0.5 * s, d = [Math.cos(a), 0.6, Math.sin(a)], sh = 0.7 + 0.45 * r(); leafCard(b, [x + Math.cos(a) * rad, y + (0.3 + r() * 0.45) * s, z + Math.sin(a) * rad], (0.8 + 0.5 * r()) * s, r() < 0.8 ? k : 0, r() * 3.14, d, [sh, sh, sh]); }
}
// rang de vigne, tout en géométrie : piquets de bois, deux fils de fer, ceps bruns tordus, feuilles clairsemées (petites cartes)
export function vineRow(b, x0, z0, x1, z1, y, seed, k = 0) {
  const r = mulberry(seed), L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 1.7)), ux = (x1 - x0) / L, uz = (z1 - z0) / L, rot = Math.atan2(uz, ux);
  const bark = [0.5, 0.42, 0.38]; let prev = null;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t + (r() - 0.5) * 0.08, z = z0 + (z1 - z0) * t + (r() - 0.5) * 0.08, h = 1.15 + r() * 0.3, lx = (r() - 0.5) * 0.14, lz = (r() - 0.5) * 0.14;
    const at = v => [x + lx * v / h, y + v, z + lz * v / h];
    b.tube('wood', [x, y - 0.02, z], at(h), 0.05, 0.036, 5, { tint: [0.9, 0.84, 0.78] });
    if (prev) {
      for (const v of [0.6, 1.02]) b.tube('iron', prev(v), at(v), 0.007, 0.007, 3, { tint: [1.6, 1.6, 1.7] });
      const A = prev(0), ns = 2;
      for (let q = 0; q < ns; q++) { // un cep : pied noueux, coude, deux bras couchés sur le fil
        const f = (q + 0.5) / ns + (r() - 0.5) * 0.15, bx = A[0] + (x - A[0]) * f, bz = A[2] + (z - A[2]) * f, p0 = [bx, y - 0.02, bz], p1 = [bx + (r() - 0.5) * 0.16, y + 0.24 + r() * 0.08, bz + (r() - 0.5) * 0.16], p2 = [p1[0] + (r() - 0.5) * 0.2, y + 0.5 + r() * 0.08, p1[2] + (r() - 0.5) * 0.14];
        b.tube('wood', p0, p1, 0.055, 0.042, 5, { tint: bark }); b.tube('wood', p1, p2, 0.042, 0.03, 5, { tint: bark });
        for (const sg of [-1, 1]) { const len = 0.3 + r() * 0.25, e = [p2[0] + ux * len * sg, y + 0.6 + (r() - 0.5) * 0.06, p2[2] + uz * len * sg]; b.tube('wood', p2, e, 0.026, 0.014, 4, { tint: bark });
          if (r() < 0.6) b.tube('wood', e, [e[0] + ux * 0.1 * sg + (r() - 0.5) * 0.1, y + 0.9 + r() * 0.2, e[2] + uz * 0.1 * sg + (r() - 0.5) * 0.1], 0.012, 0.006, 3, { tint: bark });
          for (let m = 0; m < 3; m++) { if (r() < 0.3) continue; const u = r(), sh = 0.55 + 0.6 * r(), red = r() < 0.3, qa = Math.floor(r() * 3) / 3 * 0.66, qb = Math.floor(r() * 3) / 3 * 0.66;
            leafCard(b, [p2[0] + (e[0] - p2[0]) * u + (r() - 0.5) * 0.12, y + 0.55 + r() * 0.5, p2[2] + (e[2] - p2[2]) * u + (r() - 0.5) * 0.12], 0.24 + r() * 0.14, 3, rot + (r() - 0.5) * 1.2, [0, 0.4, 0.6], red ? [sh * 0.9, sh * 0.5, sh * 0.45] : [sh, sh * 0.9, sh * 0.7], true, [qa, qb, qa + 0.34, qb + 0.34]); }
        }
      }
    }
    prev = at;
  }
}
// tour à flèche ou à dôme (silhouettes du fond)
export function tower(b, x, y, z, w, h, kind, seed) {
  const r = mulberry(seed), hw = w / 2, h1 = h * 0.62, hw2 = hw * 0.8, N = b.mats.glass.userData.N;
  b.box('ashlar', x - hw, y, z - hw, x + hw, y + h1, z + hw, { skip: 'bt', cb: 0.6 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('trim', x + sx * hw - 0.35, y, z + sz * hw - 0.35, x + sx * hw + 0.35, y + h1, z + sz * hw + 0.35, { skip: 'bt', cb: 0.7 });
  b.bevel('trim', x - hw - 0.3, y + h1 - 0.3, z - hw - 0.3, x + hw + 0.3, y + h1 + 0.25, z + hw + 0.3, 0.2);
  b.box('ashlar', x - hw2, y + h1, z - hw2, x + hw2, y + h, z + hw2, { skip: 'bt' });
  b.bevel('trim', x - hw2 - 0.22, y + h - 0.25, z - hw2 - 0.22, x + hw2 + 0.22, y + h + 0.15, z + hw2 + 0.22, 0.15);
  for (const [O, R, Nn] of [[[x - hw2, y + h1, z + hw2], [1, 0, 0], [0, 0, 1]], [[x + hw2, y + h1, z + hw2], [0, 0, -1], [1, 0, 0]]]) {
    const F = face(b, O, R, Nn), k = r() < 0.5 ? Math.floor(r() * 4) : 4, ww = Math.min(1.1, hw2 * 0.7), hh = (h - h1) * 0.6;
    F.quad('glass', hw2 - ww / 2, (h - h1) * 0.15, hw2 + ww / 2, (h - h1) * 0.15 + hh, 0.03, { uv: [[k / N, 0], [(k + 1) / N, 0], [(k + 1) / N, 1], [k / N, 1]] });
    F.box('trim', hw2 - ww / 2 - 0.15, (h - h1) * 0.15 + hh, hw2 + ww / 2 + 0.15, (h - h1) * 0.15 + hh + 0.3, 0, 0.12); F.box('trim', hw2 - ww / 2 - 0.2, (h - h1) * 0.15 - 0.18, hw2 + ww / 2 + 0.2, (h - h1) * 0.15, 0, 0.18);
  }
  for (const [O, R, Nn] of [[[x - hw, y, z + hw], [1, 0, 0], [0, 0, 1]], [[x + hw, y, z + hw], [0, 0, -1], [1, 0, 0]]]) { const F = face(b, O, R, Nn); for (const v of [0.3, 0.65]) { const k = r() < 0.5 ? Math.floor(r() * 4) : 4; F.quad('glass', hw - 0.4, h1 * v, hw + 0.4, h1 * v + 1.5, 0.03, { uv: [[k / N, 0], [(k + 1) / N, 0], [(k + 1) / N, 1], [k / N, 1]] }); F.box('trim', hw - 0.55, h1 * v + 1.5, hw + 0.55, h1 * v + 1.75, 0, 0.1); } }
  const yt = y + h + 0.15;
  if (kind === 'spire') { b.lathe('slate', x, yt, z, [[hw2 * 1.3, 0], [hw2 * 0.85, h * 0.1], [hw2 * 0.3, h * 0.5], [0.06, h * 0.95]], 8, { flat: true }); b.lathe('brass', x, yt + h * 0.95, z, [[0.06, 0], [0.18, 0.22], [0.03, 0.5], [0, 1.4]], 6); }
  else { const P = []; for (let i = 0; i <= 7; i++) { const a = (i / 7) * 1.5708; P.push([Math.cos(a) * hw2 * 1.08, Math.sin(a) * hw2 * 1.15]); } b.lathe('brass', x, yt, z, P, 14, { tint: [0.9, 0.95, 0.8] }); for (let i = 0; i < 8; i++) { const a = i * 0.7854, Q = P.map(([rr, yy]) => [x + Math.cos(a) * (rr + 0.04), yt + yy + 0.02, z + Math.sin(a) * (rr + 0.04)]); for (let j = 0; j < Q.length - 1; j++) b.tube('brass', Q[j], Q[j + 1], 0.07, 0.07, 3, { tint: [1.15, 1.1, 0.9] }); } b.lathe('trim', x, yt + hw2 * 1.15 - 0.1, z, [[0.45, 0], [0.45, 1.0], [0.56, 1.06]], 8); b.lathe('brass', x, yt + hw2 * 1.15 + 0.95, z, [[0.58, 0], [0.34, 0.55], [0.07, 0.9], [0, 2.4]], 8); }
}
// charrette à bras
export function cart(b, x, y, z, ry = 0) {
  b.at(x, y, z, ry, () => {
    b.box('planks', -0.9, 0.55, -0.5, 0.9, 0.62, 0.5, { grain: true }); for (const sz of [-1, 1]) b.box('planksDark', -0.9, 0.62, sz * 0.5 - 0.03, 0.9, 0.95, sz * 0.5 + 0.03, { grain: true }); b.box('planksDark', -0.93, 0.62, -0.5, -0.87, 0.95, 0.5, { grain: true });
    for (const sz of [-1, 1]) { b.tube('wood', [0.9, 0.6, sz * 0.42], [1.9, 0.78, sz * 0.42], 0.035, 0.03, 5); b.xf(new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-0.1, 0.48, sz * 0.6), () => { b.lathe('wood', 0, -0.035, 0, [[0.48, 0], [0.48, 0.07], [0.4, 0.07], [0.4, 0]], 12, { flat: true }); b.lathe('iron', 0, -0.05, 0, [[0.09, 0], [0.09, 0.1], [0, 0.1]], 6); for (let i = 0; i < 6; i++) { const a = i * 1.047; b.tube('wood', [0, 0, 0], [Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42], 0.025, 0.025, 4); } }); }
    b.box('wood', 0.75, 0, -0.04, 0.83, 0.55, 0.04, { grain: true });
    sack(b, -0.4, 0.62, 0.05, 0.9, 1); sack(b, 0.2, 0.62, -0.1, 0.8, 2); barrel(b, -0.55, 0.62, -0.2, 0.55);
  });
}
// tas de bûches
export function logs(b, x, y, z, n = 4, ry = 0) {
  b.at(x, y, z, ry, () => { let k = 0; for (let row = 0; row < 3; row++) for (let i = 0; i < n - row; i++) { const cx = (i - (n - row - 1) / 2) * 0.24, cy = 0.11 + row * 0.2; b.tube('planks', [cx, cy, -0.4], [cx, cy, 0.4], 0.11, 0.11, 6, { tint: [0.8 + (k % 3) * 0.1, 0.75, 0.7] }); b.poly('planks', [[cx - 0.08, cy - 0.08, 0.4], [cx + 0.08, cy - 0.08, 0.4], [cx + 0.08, cy + 0.08, 0.4], [cx - 0.08, cy + 0.08, 0.4]], { out: [0, 0, 1], tint: [1.5, 1.3, 1.0] }); k++; } });
}

// Rotonde à dôme doré et lanternon (le monument du second plan). Renvoie le point d'où sort la fumée.
export function monument(b, x, y, z) {
  const r = mulberry(91), N = b.mats.glass.userData.N, R0 = 4.6, R1 = 3.75, hb = 1.9, hd = 2.0;
  b.lathe('rubble', x, y, z, [[R0 + 0.25, 0], [R0 + 0.25, 0.5], [R0, 0.6], [R0, hb]], 16, { c: 0.9 });
  b.lathe('trim', x, y + hb, z, [[R0 + 0.05, 0], [R0 + 0.3, 0.14], [R0 + 0.3, 0.3], [R1 + 0.3, 0.42], [R1 + 0.3, 0.62]], 16);
  const yd = y + hb + 0.62;
  b.lathe('ashlar', x, yd, z, [[R1, 0], [R1, hd]], 16, { c: 0.96 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.2832 + 0.196, Nn = [Math.cos(a), 0, Math.sin(a)], Rr = [-Math.sin(a), 0, Math.cos(a)];
    // pilastres du tambour, contreforts du socle
    b.tube('trim', [x + Nn[0] * (R1 + 0.06), yd, z + Nn[2] * (R1 + 0.06)], [x + Nn[0] * (R1 + 0.06), yd + hd, z + Nn[2] * (R1 + 0.06)], 0.17, 0.15, 5);
    if (i % 2 === 0) b.obox('rubble', [x + Nn[0] * (R0 + 0.25), y + hb * 0.45, z + Nn[2] * (R0 + 0.25)], [Rr[0] * 0.4, 0, Rr[2] * 0.4], [0, hb * 0.45, 0], [Nn[0] * 0.3, 0, Nn[2] * 0.3], { cb: 0.6 });
    const am = a + 0.196, Nm = [Math.cos(am), 0, Math.sin(am)], Rm = [-Math.sin(am), 0, Math.cos(am)], lit = r() < 0.55, k = lit ? Math.floor(r() * 4) : 4;
    const F = face(b, [x + Nm[0] * (R1 * 0.981 - 0.0) - Rm[0] * 0.5, yd, z + Nm[2] * (R1 * 0.981) - Rm[2] * 0.5], Rm, Nm);
    windowPiece(b, F, 0.5, 0.5, 0.56, 1.35, { style: 'stone', k, tint: lit ? [0.9, 0.75, 1.0] : winTint(false, r) });
    if (i % 4 === 1) { const G = face(b, [x + Nm[0] * (R0 * 0.981) - Rm[0] * 0.6, y, z + Nm[2] * (R0 * 0.981) - Rm[2] * 0.6], Rm, Nm); doorPiece(b, G, 0.6, 0.9, 1.9, { k: 1 }); }
  }
  b.lathe('trim', x, yd + hd, z, [[R1 + 0.05, 0], [R1 + 0.32, 0.16], [R1 + 0.32, 0.34], [R1 - 0.1, 0.46]], 16);
  // dôme : laiton doré, côtes en relief
  const y2 = yd + hd + 0.46, RD = R1 - 0.12, HD = 2.8, P = [];
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * 1.4; P.push([Math.cos(a) * RD, Math.sin(a) * HD / Math.sin(1.4)]); }
  b.lathe('brass', x, y2, z, P, 20, { tint: [1.0, 0.95, 0.72] });
  for (let i = 0; i < 10; i++) { const a = i * 0.62832, Q = P.map(([rr, yy]) => [x + Math.cos(a) * (rr + 0.05), y2 + yy + 0.02, z + Math.sin(a) * (rr + 0.05)]); for (let j = 0; j < Q.length - 1; j++) b.tube('brass', Q[j], Q[j + 1], 0.085, 0.085, 4, { tint: [1.25, 1.15, 0.8] }); }
  // lanternon vitré, calotte, flèche
  const y3 = y2 + HD - 0.05, rl = RD * Math.cos(1.4) + 0.12;
  b.lathe('trim', x, y3, z, [[rl + 0.14, 0], [rl + 0.14, 0.12], [rl, 0.16], [rl, 1.15], [rl + 0.14, 1.2], [rl + 0.14, 1.32]], 8);
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) * 0.7854, Nn = [Math.cos(a), 0, Math.sin(a)], Rr = [-Math.sin(a), 0, Math.cos(a)], F = face(b, [x + Nn[0] * rl * 0.93 - Rr[0] * 0.17, y3, z + Nn[2] * rl * 0.93 - Rr[2] * 0.17], Rr, Nn); F.quad('glass', 0, 0.28, 0.34, 1.05, 0.01, { uv: [[1 / N, 0], [2 / N, 0], [2 / N, 1], [1 / N, 1]], tint: [0.95, 0.7, 1.1] }); }
  b.lathe('brass', x, y3 + 1.32, z, [[rl + 0.18, 0], [rl * 0.75, 0.42], [0.16, 0.8], [0.1, 0.95], [0.2, 1.05], [0.05, 1.25], [0, 2.0]], 8, { tint: [1.1, 1.0, 0.75] });
  return [x, y3 + 1.9, z];
}

// Le pressoir géant de la ville haute : socle de pierre, cuve à douelles cerclée de laiton, deux montants, traverse bardée de laiton,
// vis de fer qui dépasse et fume. Renvoie le point d'où sort la fumée irisée.
export function press(b, x, y, z, s = 1) {
  let top;
  b.at(x, y, z, 0, () => b.xf(new THREE.Matrix4().makeScale(s, s, s), () => {
    b.lathe('rubble', 0, 0, 0, [[5.3, 0], [5.3, 0.5], [5.0, 0.6], [5.0, 1.0]], 8, { rot: 0.3927, c: 0.85 });
    b.lathe('trim', 0, 1.0, 0, [[5.15, 0], [5.15, 0.18], [3.3, 0.22], [0, 0.22]], 8, { rot: 0.3927 });
    const y0 = 1.2, wt = [0.74, 0.66, 0.6], dk = [0.58, 0.52, 0.5];
    b.lathe('planks', 0, y0, 0, [[3.0, 0], [3.18, 1.5], [3.18, 2.7], [3.05, 4.2], [2.82, 4.2], [2.82, 3.9], [0, 3.9]], 22, { tint: wt });
    for (const [h, rr] of [[0.3, 3.05], [1.5, 3.2], [2.8, 3.2], [3.95, 3.09]]) b.lathe('brass', 0, y0 + h, 0, [[rr, -0.16], [rr + 0.07, -0.16], [rr + 0.07, 0.16], [rr, 0.16]], 22, { flat: true });
    // bec verseur et rigole de laiton, devant
    b.box('brass', -0.5, y0 + 0.1, 3.0, 0.5, y0 + 0.45, 4.3); b.box('brass', -0.75, y0 - 0.2, 4.1, 0.75, y0 + 0.2, 4.6, { c: 0.85 });
    for (const sx of [-1, 1]) {
      b.box('wood', sx * 4.1 - 0.55, 0.3, -0.6, sx * 4.1 + 0.55, 10.4, 0.6, { grain: true, cb: 0.6, tint: dk });
      b.box('brass', sx * 4.1 - 0.63, 0.3, -0.68, sx * 4.1 + 0.63, 1.7, 0.68, { cb: 0.7 }); b.box('brass', sx * 4.1 - 0.61, 5.5, -0.66, sx * 4.1 + 0.61, 6.0, 0.66); b.box('brass', sx * 4.1 - 0.63, 9.5, -0.68, sx * 4.1 + 0.63, 10.45, 0.68);
      // jambes de force
      b.obox('wood', [sx * 2.9, 9.3, 0], [sx * 0.75, 0.75, 0], [-sx * 0.16, 0.16, 0], [0, 0, 0.3], { grain: true, tint: dk });
      b.obox('wood', [sx * 4.9, 1.6, 0], [sx * 0.6, -1.0, 0], [sx * 0.2, 0.12, 0], [0, 0, 0.3], { grain: true, tint: dk });
      // guides de la traverse mobile
      b.box('brass', sx * 4.1 - 0.7, 7.25, -0.75, sx * 4.1 + 0.7, 8.15, 0.75);
      b.box('brass', sx * 5.25 - 0.2, 10.3, -0.9, sx * 5.25 + 0.2, 12.0, 0.9);
    }
    b.box('wood', -5.2, 10.4, -0.82, 5.2, 11.9, 0.82, { grain: true, tint: wt, cb: 0.7 });
    b.box('brass', -2.4, 10.3, -0.9, 2.4, 12.0, 0.9, { cb: 0.8 });
    b.bevel('wood', -5.45, 11.9, -1.0, 5.45, 12.25, 1.0, 0.12, { tint: dk });
    for (const sz of [-1, 1]) for (let i = 0; i < 9; i++) { const u = -4.6 + i * 1.15; if (Math.abs(u) < 2.5) { b.box('iron', u - 0.07, 10.5, sz * 0.9, u + 0.07, 10.64, sz * 0.96); b.box('iron', u - 0.07, 11.66, sz * 0.9, u + 0.07, 11.8, sz * 0.96); } else b.box('brass', u - 0.09, 11.05, sz * 0.82, u + 0.09, 11.23, sz * 0.9); }
    b.box('wood', -3.5, 7.3, -0.62, 3.5, 8.1, 0.62, { grain: true, tint: wt });
    b.box('brass', -1.0, 7.22, -0.7, 1.0, 8.18, 0.7);
    // plateau, moyeu, barres
    b.lathe('wood', 0, 0, 0, [[2.7, 5.15], [2.7, 5.7], [0, 5.7]], 22, { tint: dk }); b.lathe('brass', 0, 0, 0, [[2.72, 5.5], [2.78, 5.5], [2.78, 5.72], [2.72, 5.72]], 22, { flat: true });
    b.lathe('brass', 0, 0, 0, [[1.0, 5.7], [1.0, 6.2], [0.7, 6.5], [0.7, 7.25]], 12);
    b.tube('wood', [-3.1, 6.8, 0.25], [3.1, 6.8, -0.25], 0.13, 0.13, 6, { tint: dk }); b.tube('wood', [-0.2, 6.8, -2.4], [0.2, 6.8, 2.4], 0.13, 0.13, 6, { tint: dk });
    // vis : filet en dents de scie
    const P = []; for (let v = 8.1; v < 13.5; v += 0.24) { P.push([0.34, v], [0.5, v + 0.12]); } P.push([0.34, 13.6]);
    b.lathe('iron', 0, 0, 0, P, 10, { tint: [1.5, 1.5, 1.6] });
    b.lathe('iron', 0, 0, 0, [[0.62, 13.6], [0.72, 13.7], [0.72, 14.05], [0.5, 14.05], [0.5, 13.6]], 10, { tint: [1.3, 1.3, 1.4] });
    b.lathe('brass', 0, 0, 0, [[0.9, 12.25], [0.9, 12.5], [0.6, 12.8], [0.52, 12.8]], 10);
    top = b._w([0, 14.1, 0]);
  }));
  return top;
}
