// La place de la ville basse : assemblage du kit. Unités en mètres. x vers la droite, z vers la caméra.
import * as THREE from 'three';
import { Builder, face, leafCard } from './kit.js';
import { house, stairs, balustrade, wall, lamp, barrel, crate, sack, basket, stall, tree, bush, vineRow, tower, ivy, cart, logs } from './pieces.js';
import { mulberry, fbm } from './rng.js';

export const CELL = 1.4, GX0 = -5.6, GZ0 = -5.6, TY = 1.2, COLS = 8, ROWS = 6;
export const cellPos = (c, r) => ({ x: GX0 + CELL * (c + 0.5), z: GZ0 + CELL * (r + 0.5), y: r < 2 ? TY : 0 });
export const isStair = (c, r) => r === 2 && (c === 3 || c === 4);
const XL = -7.6, XR = 6.3, ZB = -13.6, VY = -11;

export function buildWorld(M) {
  const b = new Builder(M), d = new Builder(M), r = mulberry(9);
  const g = (mat, x0, z0, x1, z1, y, o = {}) => b.quad(mat, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], { out: [0, 1, 0], ...o });
  const ao = (x0, z0, x1, z1, y, wx, wz, k = 1) => d.quad('ao', [x0, y + 0.012, z0], [x1, y + 0.012, z1], [x1 + wx, y + 0.012, z1 + wz], [x0 + wx, y + 0.012, z0 + wz], { uv: [[0, 0], [1, 0], [1, 1], [0, 1]], c: k, out: [0, 1, 0] });
  const blob = (x, z, y, s) => d.quad('blob', [x - s, y + 0.014, z + s], [x + s, y + 0.014, z + s], [x + s, y + 0.014, z - s], [x - s, y + 0.014, z - s], { uv: [[0, 0], [1, 0], [1, 1], [0, 1]], out: [0, 1, 0] });
  const lights = [], smoke = [];
  // sol maillé : teinte par sommet (usure claire au milieu, humidité sombre près des murs, taches) pour casser l'uniformité
  const gg = (mat, x0, z0, x1, z1, y, shade) => { const nx = Math.ceil((x1 - x0) / 0.7), nz = Math.ceil((z1 - z0) / 0.7), T = (x, z) => { const n = fbm((x + 40) / 64, (z + 40) / 64, 14, 3, 5), n2 = fbm((x + 40) / 64, (z + 40) / 64, 5, 2, 9); return (0.98 + 0.42 * n + 0.2 * n2) * shade(x, z); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const xa = x0 + (x1 - x0) * i / nx, xb = x0 + (x1 - x0) * (i + 1) / nx, za = z0 + (z1 - z0) * j / nz, zb = z0 + (z1 - z0) * (j + 1) / nz; b.quad(mat, [xa, y, zb], [xb, y, zb], [xb, y, za], [xa, y, za], { out: [0, 1, 0], c: [T(xa, zb), T(xb, zb), T(xb, za), T(xa, za)] }); } };
  const nearWall = (x, z) => Math.min(1, 0.62 + 0.38 * Math.min((z + 2.8) / 2.2, (x - XL) / 2.5, 1));

  // ---- sols ----
  gg('cobble', XL, -2.8, 17, 15, 0, nearWall); gg('cobble', XR, -16, 17, -2.8, 0, (x, z) => Math.min(1, 0.65 + 0.35 * (x - XR) / 2));
  gg('flag', XL, ZB, XR, -2.8, TY, (x, z) => Math.min(1, 0.7 + 0.3 * (z + 6.6) / 1.6));
  g('dirt', -140, -140, 60, 40, VY, { c: 0.7 });
  // plate-bande le long du muret de gauche, bordée de pierre
  g('dirt', XL + 0.45, -2.3, XL + 1.6, 15, 0.06); b.bevel('trim', XL + 1.6, 0, -2.3, XL + 1.78, 0.13, 15, 0.03, { cb: 0.7 });
  // caniveau de dalles au pied de la terrasse
  g('flag', XL, -2.8, XR + 1.2, -2.02, 0.004, { c: 0.82 });

  // ---- murs, escalier, balustrades ----
  wall(b, XL, -2.8, -1.76, -2.8, 0, TY, { butt: 2.8 }); wall(b, 1.76, -2.8, XR, -2.8, 0, TY, { butt: 2.8 });
  wall(b, XR, -2.8, XR, ZB - 0.5, 0, TY, { butt: 2.8 });
  wall(b, XL, 15, XL, -2.8, 0, 0.95, { th: 0.45, butt: 4.2 });
  b.box('rubble', XL - 0.45, VY, ZB, XL, TY, 15, { skip: 'tbr', cb: 0.5 }); b.box('rubble', XL, VY, ZB - 0.5, XR + 0.4, TY, ZB, { skip: 'tbf', cb: 0.5 });
  const posts = stairs(b, -1.4, 1.4, -2.8, TY, 6, 0.27);
  balustrade(b, XL + 0.2, -2.98, -1.58, -2.98, TY, { span: 2.8 }); balustrade(b, 1.58, -2.98, XR - 0.18, -2.98, TY, { span: 2.3 });
  balustrade(b, XR - 0.18, -3.4, XR - 0.18, -6.3, TY); balustrade(b, XL + 0.2, -3.4, XL + 0.2, ZB + 0.2, TY, { span: 2.5 });
  balustrade(b, -0.95, ZB + 0.2, 0.8, ZB + 0.2, TY);
  ao(XL, -2.8, -1.76, -2.8, 0, 0, 0.9); ao(1.76, -2.8, XR, -2.8, 0, 0, 0.9); ao(XR, -2.8, XR, ZB, 0, 0.9, 0); ao(XL, 15, XL, -2.8, 0, 0.8, 0, 0.8);
  ao(-1.76, -1.2, -1.76, -2.8, 0, -0.5, 0, 0.7); ao(1.76, -2.8, 1.76, -1.2, 0, 0.5, 0, 0.7); ao(-1.4, -1.42, 1.4, -1.42, 0, 0, 0.5, 0.7);
  ao(XL + 0.37, -3.15, XR - 0.35, -3.15, TY, 0, -0.45, 0.6);
  for (const p of posts) { b.lathe('iron', p[0], p[1], p[2], [[0.08, 0], [0.03, 0.05], [0.025, 0.42], [0.06, 0.45]], 6); const l = lampHead(b, p[0], p[1] + 0.45, p[2]); lights.push({ p: l, i: 5, d: 6.5 }); }

  // ---- maisons ----
  const A = house(b, { x: -3.6, y: TY, z: -8.9, w: 5.6, d: 4.6, seed: 3, floors: [
    { h: 2.5, kind: 'stone', mat: 'ashlar', pat: { f: 'wdWw', r: 'w-w' }, shut: 'planksGreen' },
    { h: 2.25, kind: 'timber', mat: 'plaster', jet: 0.22, pat: { f: 'W/wxW', r: 'x|w\\' } }],
    roof: { h: 2.6, axis: 'x', mat: 'slate', gmat: 'plaster', dormers: [-0.48, 0.42], chimneys: [[1.7, -0.7, 0.55, 0.8]] } });
  const B = house(b, { x: 3.3, y: TY, z: -9.8, w: 5.2, d: 6.0, seed: 8, floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'Wdw', r: 'w-Ww' }, door: 1 },
    { h: 2.4, kind: 'brick', mat: 'brick', pat: { f: 'wWw', r: 'Ww-w' }, shut: 'planksRed' }],
    roof: { h: 3.1, axis: 'z', mat: 'slate2', gmat: 'plaster2', dormers: [0.15], chimneys: [[1.6, -1.2, 0.5, 0.62]] } });
  const C = house(b, { x: 10.7, y: 0, z: -7.8, w: 5.8, d: 6.2, seed: 12, floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'wWdw', r: 'ww-w' }, shut: 'planksDark' },
    { h: 2.3, kind: 'timber', mat: 'plaster3', jet: 0.25, pat: { f: 'W\\w/W', r: '/w|x' } },
    { h: 2.0, kind: 'timber', mat: 'plaster3', jet: 0.2, pat: { f: 'xWwx', r: 'w/\\w' } }],
    roof: { h: 2.6, axis: 'x', mat: 'slate', gmat: 'plaster3', dormers: [0], chimneys: [[-1.6, -0.8, 0.6, 0.8]] } });
  for (const h of [A, B, C]) { smoke.push(...h.chimneys); for (const l of h.lanterns) lights.push({ p: l, i: 3, d: 5, noPost: true }); }
  ao(-6.4, -6.6, -0.8, -6.6, TY, 0, 0.7); ao(0.7, -6.8, 5.9, -6.8, TY, 0, 0.7); ao(-0.8, -6.6, -0.8, -11.2, TY, 0.6, 0); ao(5.9, -6.8, 5.9, -12.8, TY, 0.35, 0);
  ao(7.8, -4.7, 13.6, -4.7, 0, 0, 0.8); ao(13.6, -4.7, 13.6, -10.9, 0, 0.7, 0);
  // vigne vierge
  ivy(b, face(b, [-6.4, TY, -6.6], [1, 0, 0], [0, 0, 1]), 0, 1.3, 3.6, r, 2, 30); ivy(b, face(b, [-0.8 + 0.22, TY, -6.6 + 0.22], [0, 0, -1], [1, 0, 0]), 2.4, 4.6, 4.4, r, 2, 34);
  ivy(b, face(b, [XL, 0, -2.8], [1, 0, 0], [0, 0, 1]), 0.2, 2.6, 1.5, r, 2, 26); ivy(b, face(b, [XL, 0, -2.8], [1, 0, 0], [0, 0, 1]), 11.3, 13.6, 1.6, r, 0, 26);
  ivy(b, face(b, [XR, 0, -2.8], [0, 0, -1], [1, 0, 0]), 0.2, 3.2, 1.7, r, 2, 30); ivy(b, face(b, [5.9, TY, -6.8], [0, 0, -1], [1, 0, 0]), 0, 1.6, 3.2, r, 0, 24);
  // enseigne de la maison B
  { const F = face(b, [0.7, TY, -6.8], [1, 0, 0], [0, 0, 1]); b.tube('iron', F.P(0.3, 2.55, 0), F.P(0.3, 2.55, 0.95), 0.02, 0.02, 4); b.tube('iron', F.P(0.3, 2.2, 0), F.P(0.3, 2.55, 0.5), 0.015, 0.015, 4); b.box('planksDark', 0.7 + 0.27, TY + 1.9, -6.8 + 0.3, 0.7 + 0.33, TY + 2.45, -6.8 + 0.9, { grain: true }); b.box('brass', 0.7 + 0.255, TY + 2.05, -6.8 + 0.45, 0.7 + 0.345, TY + 2.3, -6.8 + 0.75); }

  // ---- réverbères ----
  for (const [x, y, z, tw, rot] of [[-6.6, 0, -1.75, true, 0], [7.0, 0, -1.6, true, 1.57], [-6.9, TY, -5.6, false, 0], [-0.15, TY, -6.2, false, 0], [6.9, 0, 4.4, true, 0.4], [-5.9, 0, 5.2, false, 0]]) {
    const L = lamp(b, x, y, z, tw, rot); blob(x, z, y, 0.42);
    lights.push({ p: [x, L[0][1], z], i: tw ? 11 : 8, d: tw ? 10 : 8.5, heads: L });
  }

  // ---- petits objets ----
  barrel(b, 3.15, 0, -2.3); barrel(b, 3.95, 0, -2.25, 0.92, [0.85, 0.8, 0.8]); barrel(b, 3.55, 0, -1.72, 0.8, [1.05, 0.95, 0.85]); crate(b, 4.95, 0, -2.3, 0.66, 0.1); crate(b, 4.9, 0.66, -2.32, 0.5, 0.5, 'planksDark'); sack(b, 5.6, 0, -2.2, 1.1, 1); sack(b, 5.3, 0, -1.75, 0.9, 2);
  crate(b, -2.5, 0, -2.3, 0.62, -0.15); sack(b, -3.15, 0, -2.25, 1, 0.5); basket(b, -2.0, 0, -1.95, 1, [0.9, 0.35, 0.25]); barrel(b, -4.1, 0, -2.3, 0.95);
  for (const [x, z, s] of [[3.15, -2.3, 0.5], [3.95, -2.25, 0.46], [3.55, -1.72, 0.42], [4.95, -2.3, 0.6], [5.5, -2.0, 0.55], [-2.5, -2.3, 0.56], [-3.15, -2.25, 0.4], [-4.1, -2.3, 0.5], [-2, -1.95, 0.36]]) blob(x, z, 0, s);
  barrel(b, -6.0, TY, -6.1, 0.9); crate(b, -0.35, TY, -7.3, 0.55, 0.3); barrel(b, 6.0 - 0.45, TY, -6.35, 0.85, [0.9, 0.85, 0.8]); sack(b, 0.1, TY, -7.0, 0.9, 0);
  stall(b, 9.2, 0, -2.6, 0.12); blob(9.2, -2.6, 0, 1.6); barrel(b, 11.2, 0, -3.9); crate(b, 7.9, 0, -3.9, 0.6, 0.4); barrel(b, 12.2, 0, -3.6, 0.85);
  cart(b, -4.6, 0, 4.9, 0.5); blob(-4.6, 4.9, 0, 1.3); logs(b, 6.9, 0, -3.0, 4, 1.57); blob(6.9, -3.0, 0, 0.7); logs(b, -1.2, TY, -6.95, 3, 0.1);
  // linge entre les deux maisons
  { const a = [-0.8, TY + 3.6, -7.0], c = [0.7, TY + 3.75, -7.2]; b.tube('iron', a, c, 0.012, 0.012, 3); for (let i = 0; i < 4; i++) { const t = 0.14 + i * 0.22, x = a[0] + (c[0] - a[0]) * t, y = a[1] + (c[1] - a[1]) * t - 0.02, z = a[2] + (c[2] - a[2]) * t, w = 0.26, hh = 0.42 + (i % 2) * 0.2; b.poly(i % 2 ? 'cloth2' : 'cloth', [[x, y - hh, z], [x + w, y - hh, z - 0.03], [x + w, y, z - 0.03], [x, y, z]], { out: [0, 0, 1], tint: i === 2 ? [1.6, 1.7, 1.9] : [1.5, 1.4, 1.3] }); } }
  // puits, au premier plan
  { const x = 10.2, z = 3.3; b.lathe('rubble', x, 0, z, [[0.95, 0], [0.95, 0.12], [0.86, 0.14], [0.86, 0.78]], 12, { c: 0.9 }); b.lathe('trim', x, 0.78, z, [[0.92, 0], [0.92, 0.1], [0.62, 0.1], [0.62, -0.5]], 12); b.lathe('iron', x, 0.3, z, [[0.62, 0], [0, 0]], 12, { tint: [0.3, 0.4, 0.5] });
    for (const sx of [-1, 1]) b.box('wood', x + sx * 0.8 - 0.06, 0.88, z - 0.06, x + sx * 0.8 + 0.06, 2.35, z + 0.06, { grain: true });
    b.tube('wood', [x - 0.8, 1.75, z], [x + 0.8, 1.75, z], 0.07, 0.07, 6); b.tube('iron', [x + 0.8, 1.75, z], [x + 1.05, 1.75, z], 0.02, 0.02, 4); b.tube('iron', [x + 1.05, 1.75, z], [x + 1.05, 1.5, z], 0.02, 0.02, 4); b.tube('iron', [x + 0.1, 1.7, z], [x + 0.1, 1.05, z], 0.012, 0.012, 3);
    b.lathe('planks', x + 0.1, 0.82, z, [[0.1, 0], [0.14, 0.24], [0.12, 0.24], [0.09, 0.03], [0, 0.03]], 8);
    for (const sg of [1, -1]) { b.quad('slate', [x - 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.78, z], [x - 1.05, 2.78, z], { out: [0, 1, sg * 0.5], edge: true }); b.quad('wood', [x - 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.73, z], [x - 1.05, 2.73, z], { out: [0, -1, -sg * 0.5], c: 0.6 }); }
    blob(x, z, 0, 1.5); bush(b, x - 0.9, 0, z + 0.5, 0.4, 1, 71, 3); barrel(b, x + 1.5, 0, z + 0.3, 0.9); blob(x + 1.5, z + 0.3, 0, 0.5); }
  crate(b, -3.2, 0, 5.6, 0.6, 0.3); crate(b, -3.0, 0, 6.3, 0.5, 1.1, 'planksDark'); blob(-3.1, 5.9, 0, 0.8); sack(b, -5.6, 0, 3.9, 1.1, 1.2);
  // banc de pierre sur la terrasse
  b.bevel('trim', -5.2, TY + 0.38, -6.25, -3.9, TY + 0.5, -5.85, 0.03); b.box('trimDark', -5.1, TY, -6.2, -4.85, TY + 0.38, -5.9); b.box('trimDark', -4.25, TY, -6.2, -4.0, TY + 0.38, -5.9);

  // ---- végétation ----
  tree(b, -7.05, TY, -9.3, 1.05, 0, 21); tree(b, 7.4, 0, -13.2, 1.35, 1, 22); tree(b, 13.5, 0, 1.5, 1.2, 0, 23); tree(b, -9.9, VY + 6.5, 7.5, 1.5, 1, 24);
  vineRow(b, XL + 1.0, 14, XL + 1.0, -1.6, 0.06, 31, 0);
  vineRow(b, -3, 8.2, 12, 8.2, 0, 32, 0); vineRow(b, -5, 9.6, 12, 9.6, 0, 33, 1);
  for (let i = 0; i < 11; i++) { const x = XL + 0.5 + r() * 1.0, z = -2 + r() * 16; bush(b, x, 0.06, z, 0.45 + r() * 0.3, r() < 0.5 ? 1 : 0, 100 + i, 3); }
  for (let i = 0; i < 16; i++) { const u = r(); bush(b, XL + 0.3 + u * 12.5, 0, -2.62 + r() * 0.2, 0.3 + r() * 0.2, 1, 200 + i, 2); }
  // feuilles mortes en tas (cartes à plat) : cassent la répétition des pavés
  for (let i = 0; i < 26; i++) {
    const zone = r(), x = zone < 0.5 ? XL + 1 + r() * 13 : -6 + r() * 20, z = zone < 0.5 ? -2 + Math.pow(r(), 2) * 2.2 : -1 + r() * 9, y = 0.02 + r() * 0.01, s = 0.4 + r() * 0.6, k = 3, a = r() * 6.28, c = Math.cos(a) * s, sn = Math.sin(a) * s, sh = 0.75 + 0.3 * r();
    if (x > -1.8 && x < 1.8 && z < -1.3) continue;
    b.poly('leaf', [[x - c + sn, y, z - sn - c], [x + c + sn, y, z + sn - c], [x + c - sn, y, z + sn + c], [x - c - sn, y, z - sn + c]], { uv: [[k / 4 + 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.88], [k / 4 + 0.03, 0.88]], out: [0, 1, 0], tint: [sh, sh, sh] });
  }
  for (let i = 0; i < 12; i++) { const x = XL + 0.6 + r() * 13, z = ZB + 7.2 + r() * 3.4, y = TY + 0.02, s = 0.35 + r() * 0.5, k = 3, sh = 0.75 + 0.3 * r(); b.poly('leaf', [[x - s, y, z + s], [x + s, y, z + s], [x + s, y, z - s], [x - s, y, z - s]], { uv: [[k / 4 + 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.88], [k / 4 + 0.03, 0.88]], out: [0, 1, 0], tint: [sh, sh, sh] }); }

  // ---- ville basse dans la brume : maisons simplifiées (mêmes pièces, moins de détails), flèches et dômes ----
  const bg = new Builder(M), rb = mulberry(77);
  const mats = ['plaster', 'plaster2', 'plaster3', 'ashlar', 'brick'];
  const spots = [];
  for (let i = 0; i < 150; i++) {
    let x, z; if (rb() < 0.62) { x = -15 - rb() * 70; z = 16 - rb() * 100; } else { x = -15 + rb() * 55; z = -21 - rb() * 65; }
    if (spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 7.6)) continue; spots.push([x, z]);
    const w = 5 + rb() * 3.5, dd = 5 + rb() * 2.5, nf = 1 + Math.floor(rb() * 2.4), y = VY + Math.floor(rb() * 3) * 1.2;
    const floors = []; for (let k = 0; k < nf; k++) floors.push({ h: 2.6, kind: k ? 'timber' : 'stone', mat: k ? mats[Math.floor(rb() * 3)] : (rb() < 0.6 ? 'ashlar' : 'brick'), pat: { f: 'wWw', r: 'wWw' } });
    house(bg, { x, y, z, w, d: dd, seed: 300 + i, lod: x < -34 || z < -40, ry: Math.floor(rb() * 2) * Math.PI / 2 + (rb() - 0.5) * 0.3, floors, roof: { h: 2.4 + rb() * 1.4, axis: rb() < 0.5 ? 'x' : 'z', mat: rb() < 0.7 ? 'slate' : 'slate2', gmat: 'plaster', dormers: rb() < 0.4 ? [0] : [], chimneys: [[1, 0.5, 0.5, 0.6]] } });
  }
  for (const [x, z, w, h, kind] of [[-28, -25, 4.8, 9, 'dome'], [-19, 1, 3, 13, 'spire'], [-33, 9, 3.4, 10, 'spire'], [-17, -34, 3.6, 14, 'spire'], [-36, -8, 3.2, 12, 'spire'], [-46, -34, 7, 11, 'dome'], [-30, -52, 4, 18, 'spire'], [-2, -32, 3.4, 13, 'spire'], [12, -40, 6.5, 10, 'dome'], [-58, -14, 4, 15, 'spire'], [-14, -62, 5, 20, 'spire'], [24, -30, 3.4, 13, 'spire']])
    tower(bg, x, VY, z, w, h + 2, kind, x * 7 + z);

  const meshes = [...b.build(), ...d.build({ cast: false }), ...bg.build({ cast: false })];
  return { meshes, lights, smoke, tris: b.tris + d.tris + bg.tris };
}

function lampHead(b, lx, ly, lz) {
  b.lathe('iron', lx, ly, lz, [[0.04, 0], [0.11, 0.06], [0.11, 0.08]], 4, { rot: 0.785, flat: true });
  b.lathe('lampGlass', lx, ly + 0.08, lz, [[0.09, 0], [0.14, 0.26]], 4, { rot: 0.785, flat: true });
  b.lathe('iron', lx, ly + 0.34, lz, [[0.18, 0], [0.08, 0.1], [0.03, 0.15], [0, 0.24]], 4, { rot: 0.785, flat: true });
  return [lx, ly + 0.2, lz];
}
