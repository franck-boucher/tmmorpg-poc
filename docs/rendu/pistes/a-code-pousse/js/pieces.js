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
        F.quad(f.mat, 0, 0, L, f.h, 0, { c: [lo, lo, 1, 1] });
        if (s.lod && si > 1) return;
        decorate(b, F, L, f, fi, (f.pat && f.pat[nm]) || '', r, s, out);
      });
      y += f.h;
    });
    roof(b, hw, hd, y, s.roof, r, out, s);
  });
  return out;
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
      const lit = ch === 'W' || (ch === 'w' && r() < 0.6), k = lit ? Math.floor(r() * 4) : 4 + Math.floor(r() * 2);
      if (timber) windowPiece(b, F, uc, 0.85, Math.min(0.82, bw - 0.36), f.h - 0.85 - 0.42, { style: 'wood', k, shutters: f.shut && bw > 1.5 && r() < 0.6 ? f.shut : null, planter: r() < 0.3 });
      else windowPiece(b, F, uc, fi === 0 ? 1.0 : 0.72, 0.84, Math.min(1.3, f.h - 1.55), { style: 'stone', k, shutters: f.shut && r() < 0.7 ? f.shut : null, planter: !s.lod && r() < 0.25 });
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
  for (const sg of [1, -1]) {
    const prof = [[ze * sg, ye], [z1 * sg, yk], [0, yr]]; let vo = 0;
    for (let j = 0; j < 2; j++) {
      const [za, ya] = prof[j], [zb, yb] = prof[j + 1];
      b.quad(mat, [-X, ya, za], [X, ya, za], [X, yb, zb], [-X, yb, zb], { out: [0, 1, 0.5 * sg], edge: true, vo, uo: 3.3 * j + (sg > 0 ? 0 : 5.1) + hw, c: j ? [0.95, 0.95, 1.05, 1.05] : [0.78, 0.78, 0.95, 0.95] });
      b.quad('wood', [-X, ya - T, za], [X, ya - T, za], [X, yb - T, zb], [-X, yb - T, zb], { out: [0, -1, -0.5 * sg], c: 0.55 });
      for (const sx of [-1, 1]) b.quad('wood', [sx * X, ya, za], [sx * X, yb, zb], [sx * X, yb - T - 0.04, zb], [sx * X, ya - T - 0.04, za], { out: [sx, 0, 0], c: 0.9, edge: true });
      vo += Math.hypot(zb - za, yb - ya);
    }
    b.quad('wood', [-X, ye, ze * sg], [X, ye, ze * sg], [X, ye - T, ze * sg], [-X, ye - T, ze * sg], { out: [0, 0, sg], c: 0.8, edge: true });
    if (!s.lod) b.tube('lead', [-X + 0.05, ye - 0.05, (ze + 0.06) * sg], [X - 0.05, ye - 0.05, (ze + 0.06) * sg], 0.065, 0.065, 5, { c: 0.8 });
  }
  b.bevel('lead', -X - 0.03, yr - 0.07, -0.14, X + 0.03, yr + 0.07, 0.14, 0.07);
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
    if (h > 2.1) windowPiece(b, F, hd, 0.3, 0.6, Math.min(0.85, h * 0.36 - 0.6), { style: o.gtimber !== false ? 'wood' : 'stone', k: r() < 0.6 ? Math.floor(r() * 4) : 4 });
  }
  for (const du of o.dormers || []) {
    const x = du * hw, zf = z1 + 0.35, yb = yAt(zf) - 0.05, w2 = 0.5, H = 0.92, rh = 0.5, back = zf - 1.7, k = r() < 0.7 ? Math.floor(r() * 4) : 4;
    const F = face(b, [x - w2, yb, zf], [1, 0, 0], [0, 0, 1]);
    F.quad('planksDark', 0, 0, 2 * w2, H, 0, { c: 0.9 }); windowPiece(b, F, w2, 0.16, 0.56, 0.64, { style: 'wood', k });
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
  b.at(x0, y, z0, Math.atan2(-dz, dx), () => {
    b.bevel('trim', -0.1, 0, -0.17, L + 0.1, 0.11, 0.17, 0.025, { cb: 0.8 });
    for (let i = 0; i <= np; i++) {
      const u = (i * L) / np;
      b.box('trim', u - 0.17, 0.11, -0.17, u + 0.17, 0.88, 0.17, { cb: 0.82 }); b.bevel('trim', u - 0.22, 0.88, -0.22, u + 0.22, 1.0, 0.22, 0.05);
      b.box('trim', u - 0.2, 0.11, -0.2, u + 0.2, 0.2, 0.2, { c: 0.9 });
      if (i < np) { const a = u + 0.17, e = u + L / np - 0.17, nbal = Math.max(1, Math.round((e - a) / 0.27)); for (let k = 0; k < nbal; k++) b.lathe('trim', a + ((k + 0.5) * (e - a)) / nbal, 0.11, 0, [[0.075, 0], [0.08, 0.04], [0.045, 0.085], [0.07, 0.17], [0.095, 0.27], [0.085, 0.34], [0.05, 0.5], [0.04, 0.56], [0.07, 0.6], [0.07, 0.64]], 6, { c: 0.95 }); }
    }
    b.bevel('trim', -0.05, 0.75, -0.15, L + 0.05, 0.88, 0.15, 0.03);
  });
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
  const r = mulberry(seed), C = [x + 0.15 * s, y + 3.3 * s, z], tw = [0.62, 0.52, 0.45];
  b.tube('wood', [x, y, z], [x + 0.08 * s, y + 1.2 * s, z + 0.04], 0.22 * s, 0.15 * s, 7, { tint: tw });
  b.tube('wood', [x + 0.08 * s, y + 1.2 * s, z + 0.04], [x + 0.15 * s, y + 2.3 * s, z], 0.15 * s, 0.1 * s, 6, { tint: tw });
  b.lathe('wood', x, y, z, [[0.36 * s, 0], [0.24 * s, 0.22 * s]], 7, { tint: tw });
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + r(), e = [C[0] + Math.cos(a) * 1.1 * s, C[1] - 0.2 * s + r() * 0.8 * s, C[2] + Math.sin(a) * 1.1 * s]; b.tube('wood', [x + 0.13 * s, y + (1.7 + 0.15 * i) * s, z], e, 0.07 * s, 0.025 * s, 4, { tint: tw }); }
  // houppier en 3 masses (pas une boule) ; le haut et le côté du soleil sont clairs et dorés, le dessous sombre et roux
  const lobes = [[0, 0, 0, 1], [-0.9, -0.35, 0.3, 0.72], [0.85, -0.25, -0.35, 0.78], [0.1, 0.55, 0.2, 0.6]];
  for (let i = 0; i < 84; i++) {
    const L = lobes[i % 4], a = r() * 6.283, el = Math.asin(Math.min(1, r() * 1.4 - 0.4)), rad = 0.55 + 0.5 * r(), d = [Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)];
    const p = [C[0] + (L[0] + d[0] * 1.3 * rad * L[3]) * s, C[1] + (L[1] + d[1] * 1.05 * rad * L[3]) * s, C[2] + (L[2] + d[2] * 1.3 * rad * L[3]) * s];
    const up = (p[1] - C[1]) / (1.3 * s) * 0.5 + 0.5, sun = d[0] * -0.5 + d[2] * 0.4, sh = 0.5 + 0.75 * Math.max(0, Math.min(1, up)) + 0.2 * sun + 0.2 * r();
    const kk = up > 0.62 && r() < 0.55 ? 1 : r() < 0.8 ? k : (r() < 0.5 ? 2 : (k + 1) % 2);
    leafCard(b, p, (0.95 + 0.6 * r()) * s, kk, r() * 3.14, d, [sh * 1.06, sh, sh * 0.86]);
  }
}
export function bush(b, x, y, z, s, k, seed, n = 9) {
  const r = mulberry(seed);
  for (let i = 0; i < n; i++) { const a = r() * 6.283, rad = r() * 0.5 * s, d = [Math.cos(a), 0.6, Math.sin(a)], sh = 0.7 + 0.45 * r(); leafCard(b, [x + Math.cos(a) * rad, y + (0.3 + r() * 0.45) * s, z + Math.sin(a) * rad], (0.8 + 0.5 * r()) * s, r() < 0.8 ? k : 0, r() * 3.14, d, [sh, sh, sh]); }
}
// rang de vigne : piquets, fil, pampres roux
export function vineRow(b, x0, z0, x1, z1, y, seed, k = 0) {
  const r = mulberry(seed), L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 1.1));
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t + (r() - 0.5) * 0.08, z = z0 + (z1 - z0) * t + (r() - 0.5) * 0.08, h = 1.15 + r() * 0.3;
    b.tube('wood', [x, y, z], [x + (r() - 0.5) * 0.1, y + h, z + (r() - 0.5) * 0.1], 0.045, 0.035, 5, { tint: [0.9, 0.85, 0.8] });
    if (i < n) { const xm = x0 + (x1 - x0) * (t + 0.5 / n), zm = z0 + (z1 - z0) * (t + 0.5 / n); b.tube('wood', [xm, y, zm], [xm + (r() - 0.5) * 0.3, y + 0.55, zm + (r() - 0.5) * 0.2], 0.05, 0.03, 4, { tint: [0.6, 0.5, 0.45] }); for (let j = 0; j < 3; j++) { const sh = 0.55 + 0.6 * r(); leafCard(b, [xm + (r() - 0.5) * 0.9, y + 0.45 + r() * 0.6, zm + (r() - 0.5) * 0.35], 0.4 + r() * 0.5, r() < 0.7 ? k : 2, r() * 3.14, [0, 1, 0], [sh, sh, sh]); } }
  }
  b.tube('iron', [x0, y + 0.95, z0], [x1, y + 0.95, z1], 0.008, 0.008, 3);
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
