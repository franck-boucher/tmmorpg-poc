// La place de la ville basse : assemblage du kit. Unités en mètres. x vers la droite, z vers la caméra.
import * as THREE from 'three';
import { Builder, face, leafCard } from './kit.js';
import { press, monument, house, stairs, balustrade, wall, lamp, barrel, crate, sack, basket, stall, tree, bush, vineRow, tower, ivy, cart, logs } from './pieces.js';
import { mulberry, fbm } from './rng.js';

export const CELL = 1.4, GX0 = -5.6, GZ0 = -5.6, TY = 1.2, COLS = 8, ROWS = 6;
// trois hauteurs jouables : la terrasse (1,2 m), la place (0), et un perron de pierre (0,5 m) dans le coin avant droit
export const PY = 0.5, isPerron = (c, r) => c >= 6 && r >= 4;
export const cellPos = (c, r) => ({ x: GX0 + CELL * (c + 0.5), z: GZ0 + CELL * (r + 0.5), y: r < 2 ? TY : isPerron(c, r) ? PY : 0 });
export const isStair = (c, r) => r === 2 && (c === 3 || c === 4);
export const ZT = -13.6, PT = 3.4, SX0 = -1.6, SX1 = 1.2; // terrasse du pressoir (ville haute) et grand escalier central
const XL = -7.6, XR = 6.3, ZB = -13.6, VY = -11, XE = 17, ZF = 3.6, FY = -0.35, U1 = 2.8, BY = -1.0;
// hauteur du sol autour de la place : la ville est en gradins (plus haut vers le fond, plus bas vers la vallée). null = la place elle-même
export function groundY(x, z) {
  if (x >= XL - 0.45 && x <= XE + 0.4 && z <= 15.4 && z >= (x > XR ? -16 : ZB - 0.5)) return null;
  if (x >= XL - 0.45) { if (z > -16) return x > XE ? (x < 33 ? -3.0 : -6.6) : -3.0; return z > -27.5 ? U1 : 6.2; }
  if (z < ZB - 0.5 && z > -27.5 && x > -24.5) return BY;
  if (z > ZB - 0.5 && x > -22) return -3.2;
  if (x > -37 && z > -40) return -6.8;
  return VY;
}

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
  gg('cobble', XL, -2.8, XE, ZF, 0, nearWall); gg('cobble', XR, -16, XE, -2.8, 0, (x, z) => Math.min(1, 0.65 + 0.35 * (x - XR) / 2));
  // contrebas de terre et de vigne au premier plan (35 cm plus bas) : muret de pierre sèche, deux marches
  gg('dirt', XL, ZF, XE, 15, FY, (x, z) => Math.min(1, 0.6 + 0.4 * (z - ZF) / 1.2) * 0.92);
  b.box('rubble', XL, FY, ZF - 0.3, -1.1, 0.0, ZF, { skip: 'bt', cb: 0.6 }); b.box('rubble', 1.1, FY, ZF - 0.3, XE, 0.0, ZF, { skip: 'bt', cb: 0.6 });
  b.bevel('trim', XL, -0.06, ZF - 0.42, -1.1, 0.05, ZF + 0.04, 0.03, { cb: 0.8 }); b.bevel('trim', 1.1, -0.06, ZF - 0.42, XE, 0.05, ZF + 0.04, 0.03, { cb: 0.8 });
  b.bevel('flag', -1.1, FY, ZF - 0.32, 1.1, 0.0, ZF + 0.02, 0.02, { cb: 0.7 }); b.bevel('flag', -1.1, FY, ZF, 1.1, FY + 0.18, ZF + 0.36, 0.02, { cb: 0.7 });
  ao(XL, ZF, -1.1, ZF, FY, 0, 0.6, 0.8); ao(1.1, ZF, XE, ZF, FY, 0, 0.6, 0.8);
  // rigole de dalles en travers de la place, et dalles de bordure au pied de la maison C
  g('flag', XL + 1.8, 3.0, XE, 3.28, 0.006, { c: 0.7 }); g('flag', XR + 0.2, -4.7, XE, -4.0, 0.006, { c: 0.85 }); g('flag', 6.5, -16, 7.2, -2.8, 0.006, { c: 0.72 });
  gg('flag', XL, ZB, XR, -2.8, TY, (x, z) => Math.min(1, 0.7 + 0.3 * (z + 6.6) / 1.6));
  g('dirt', -160, -160, 90, 60, VY, { c: 0.7 });
  // plate-bande le long du muret de gauche, bordée de pierre
  g('dirt', XL + 0.45, -2.3, XL + 1.6, ZF - 0.3, 0.06); b.bevel('trim', XL + 1.6, 0, -2.3, XL + 1.78, 0.13, ZF - 0.3, 0.03, { cb: 0.7 });
  // caniveau de dalles au pied de la terrasse
  g('flag', XL, -2.8, XR + 1.2, -2.02, 0.004, { c: 0.82 });

  // perron de pierre (troisième hauteur jouable) : dalles, côtés en moellons, deux marches
  { const x0 = 2.8, x1 = 5.6, z0 = 0, z1 = 2.8; b.box('rubble', x0, 0, z0, x1, PY - 0.08, z1, { skip: 'bt', cb: 0.55 }); b.bevel('flag', x0 - 0.06, PY - 0.08, z0 - 0.06, x1 + 0.06, PY, z1 + 0.06, 0.03, { cb: 0.8 });
    b.bevel('flag', x0 - 0.42, 0, z0 + 0.5, x0, PY * 0.5, z1 - 0.5, 0.02, { cb: 0.7 }); b.bevel('flag', x0 + 0.5, 0, z1, x1 - 0.5, PY * 0.5, z1 + 0.42, 0.02, { cb: 0.7 });
    ao(x0, z1, x1, z1, 0, 0, 0.6, 0.8); ao(x0, z0, x0, z1, 0, -0.6, 0, 0.8); ao(x1, z1, x1, z0, 0, 0.5, 0, 0.7); ao(x1, z0, x0, z0, 0, 0, -0.4, 0.6);
    barrel(b, x1 - 0.35, PY, z0 + 0.35, 0.8); crate(b, x1 + 0.5, 0, z0 + 0.6, 0.6, 0.4); }

  // ---- murs, escalier, balustrades ----
  wall(b, XL, -2.8, -1.76, -2.8, 0, TY, { butt: 2.8 }); wall(b, 1.76, -2.8, XR, -2.8, 0, TY, { butt: 2.8 });
  wall(b, XR, -2.8, XR, ZB - 0.5, 0, TY, { butt: 2.8 });
  wall(b, XL, 15, XL, -2.8, FY, 0.95, { th: 0.45, butt: 4.2 });
  b.box('rubble', XL - 0.45, VY, ZB, XL, TY, -2.8, { skip: 'tbr', cb: 0.5 }); b.box('rubble', XL - 0.45, VY, -2.8, XL, FY, 15.4, { skip: 'tbr', cb: 0.5 }); b.box('rubble', XL, VY, ZB - 0.5, XR + 0.4, TY, ZB, { skip: 'tbf', cb: 0.5 });
  const posts = stairs(b, -1.4, 1.4, -2.8, TY, 6, 0.27);
  balustrade(b, XL + 0.2, -2.98, -1.58, -2.98, TY, { span: 2.8, hs: 0.66 }); balustrade(b, 1.58, -2.98, XR - 0.18, -2.98, TY, { span: 2.3, hs: 0.66 });
  balustrade(b, XR - 0.18, -3.4, XR - 0.18, -6.3, TY); balustrade(b, XL + 0.2, -3.4, XL + 0.2, ZB + 0.2, TY, { span: 2.5 });
  
  ao(XL, -2.8, -1.76, -2.8, 0, 0, 0.9); ao(1.76, -2.8, XR, -2.8, 0, 0, 0.9); ao(XR, -2.8, XR, ZB, 0, 0.9, 0); ao(XL, 15, XL, -2.8, 0, 0.8, 0, 0.8);
  ao(-1.76, -1.2, -1.76, -2.8, 0, -0.5, 0, 0.7); ao(1.76, -2.8, 1.76, -1.2, 0, 0.5, 0, 0.7); ao(-1.4, -1.42, 1.4, -1.42, 0, 0, 0.5, 0.7);
  ao(XL + 0.37, -3.15, XR - 0.35, -3.15, TY, 0, -0.45, 0.6);
  for (const p of posts) { b.lathe('iron', p[0], p[1], p[2], [[0.08, 0], [0.03, 0.05], [0.025, 0.42], [0.06, 0.45]], 6); const l = lampHead(b, p[0], p[1] + 0.45, p[2]); lights.push({ p: l, i: 5, d: 6.5 }); }

  // ---- maisons ----
  const A = house(b, { x: -4.75, y: TY, z: -8.9, w: 4.7, d: 4.6, seed: 3, floors: [
    { h: 2.5, kind: 'stone', mat: 'ashlar', pat: { f: 'wdWw', r: 'w-w' }, shut: 'planksGreen' },
    { h: 2.25, kind: 'timber', mat: 'plaster', jet: 0.22, pat: { f: 'W/wxW', r: 'x|w\\' } }],
    roof: { h: 2.6, axis: 'x', mat: 'slate', gmat: 'plaster', dormers: [-0.48, 0.42], chimneys: [[1.7, -0.7, 0.55, 0.8]] } });
  const B = house(b, { x: 4.05, y: TY, z: -9.8, w: 4.3, d: 6.0, seed: 8, floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'Wdw', r: 'w-Ww' }, door: 1 },
    { h: 2.4, kind: 'brick', mat: 'brick', pat: { f: 'wWw', r: 'Ww-w' }, shut: 'planksRed' }],
    roof: { h: 2.3, axis: 'x', mat: 'slate', gmat: 'plaster2', dormers: [-0.35, 0.4], chimneys: [[1.6, -1.2, 0.5, 0.62]] } });
  const C = house(b, { x: 10.7, y: 0, z: -7.8, w: 5.8, d: 6.2, seed: 12, floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'wWdw', r: 'ww-w' }, shut: 'planksDark' },
    { h: 2.3, kind: 'timber', mat: 'plaster3', jet: 0.25, pat: { f: 'W\\w/W', r: '/w|x' } },
    { h: 2.0, kind: 'timber', mat: 'plaster3', jet: 0.2, pat: { f: 'xWwx', r: 'w/\\w' } }],
    turret: [-3.25, 3.45, 1.0, 2.7, 3.7], turretMat: 'plaster3', roof: { h: 2.6, axis: 'x', mat: 'slate', gmat: 'plaster3', dormers: [0.3], chimneys: [[1.6, -0.8, 0.6, 0.8]] } });
  for (const h of [A, B, C]) { smoke.push(...h.chimneys); for (const l of h.lanterns) lights.push({ p: l, i: 3, d: 5, noPost: true }); }
  ao(-7.1, -6.6, -2.4, -6.6, TY, 0, 0.7); ao(1.9, -6.8, 6.2, -6.8, TY, 0, 0.7);
  ao(7.8, -4.7, 13.6, -4.7, 0, 0, 0.8); ao(13.6, -4.7, 13.6, -10.9, 0, 0.7, 0);
  // vigne vierge
  ivy(b, face(b, [-7.1, TY, -6.6], [1, 0, 0], [0, 0, 1]), 0, 1.2, 3.4, r, 2, 26);
  ivy(b, face(b, [XL, 0, -2.8], [1, 0, 0], [0, 0, 1]), 0.2, 2.6, 1.5, r, 2, 26); ivy(b, face(b, [XL, 0, -2.8], [1, 0, 0], [0, 0, 1]), 11.3, 13.6, 1.6, r, 0, 26);
  ivy(b, face(b, [XR, 0, -2.8], [0, 0, -1], [1, 0, 0]), 0.2, 3.2, 1.7, r, 2, 30); 
  // ---- grand escalier central : de la terrasse de la ville basse à l'esplanade du pressoir (ville haute), entre les deux maisons ----
  { const EX1 = XR + 0.4; let P; b.at(0, TY, 0, 0, () => { P = stairs(b, SX0, SX1, ZT, PT - TY, 11, 0.42); });
    for (const p of P) { const q = [p[0], p[1] + TY, p[2]]; b.lathe('iron', q[0], q[1], q[2], [[0.08, 0], [0.03, 0.05], [0.025, 0.42], [0.06, 0.45]], 6); lights.push({ p: lampHead(b, q[0], q[1] + 0.45, q[2]), i: 5, d: 6.5 }); }
    ao(SX0 - 0.36, -9.1, SX0 - 0.36, -13.6, TY, -0.5, 0, 0.8); ao(SX1 + 0.36, -13.6, SX1 + 0.36, -9.1, TY, 0.5, 0, 0.8); ao(SX0, -9.1, SX1, -9.1, TY, 0, 0.5, 0.7);
    // esplanade : mur de soutènement en pierre de taille, contreforts, balustrade, dallage
    b.box('rubble', -10, U1, -27.5, EX1, PT, ZT, { skip: 'tbf', cb: 0.5 });
    wall(b, -10, ZT, SX0 - 0.36, ZT, U1, PT, { butt: 2.3, mat: 'ashlar', cope: false }); wall(b, SX1 + 0.36, ZT, EX1, ZT, U1, PT, { butt: 2.3, mat: 'ashlar', cope: false });
    b.box('ashlar', SX0 - 0.36, U1, ZT - 0.4, SX1 + 0.36, PT - 0.2, ZT, { skip: 'tb' });
    gg('flag', -10, -27.5, EX1, ZT, PT, (x, z) => Math.min(1, 0.72 + 0.28 * (z + 27.5) / 3) * (0.8 + 0.2 * Math.min(1, Math.hypot(x + 0.2, z + 21) / 6)));
    balustrade(b, -9.8, ZT - 0.22, SX0 - 0.4, ZT - 0.22, PT, { span: 2.3 }); balustrade(b, SX1 + 0.4, ZT - 0.22, EX1 - 0.2, ZT - 0.22, PT, { span: 2.3 });
    balustrade(b, -9.8, ZT - 0.6, -9.8, -27.3, PT, { span: 2.6 }); balustrade(b, EX1 - 0.2, -27.3, EX1 - 0.2, ZT - 0.6, PT, { span: 2.6 });
    for (const x of [-8.6, -5.6, 4.9]) barrel(b, x, PT, ZT - 1.0 - (x * x) % 0.4, 0.95, [0.8, 0.75, 0.72]); crate(b, -7.0, PT, ZT - 1.1, 0.7, 0.2); crate(b, 5.6, PT, ZT - 1.2, 0.62, 0.5, 'planksDark'); }
  // objets au pied de l'escalier
  barrel(b, -2.35, TY, -6.25, 0.9); crate(b, 1.95, TY, -6.35, 0.55, 0.3); sack(b, 2.5, TY, -6.3, 0.9, 0);

  // ---- réverbères ----
  for (const [x, y, z, tw, rot] of [[-6.6, 0, -1.75, true, 0], [7.0, 0, -1.6, true, 1.57], [-6.9, TY, -5.6, false, 0], [-5.9, FY, 4.5, false, 0], [12.6, 0, -3.3, false, 0]]) {
    const L = lamp(b, x, y, z, tw, rot); blob(x, z, y, 0.42);
    lights.push({ p: [x, L[0][1], z], i: tw ? 11 : 8, d: tw ? 10 : 8.5, heads: L });
  }

  // ---- petits objets ----
  barrel(b, 3.15, 0, -2.3); barrel(b, 3.95, 0, -2.25, 0.92, [0.85, 0.8, 0.8]); barrel(b, 3.55, 0, -1.72, 0.8, [1.05, 0.95, 0.85]); crate(b, 4.95, 0, -2.3, 0.66, 0.1); crate(b, 4.9, 0.66, -2.32, 0.5, 0.5, 'planksDark'); sack(b, 5.6, 0, -2.2, 1.1, 1); sack(b, 5.3, 0, -1.75, 0.9, 2);
  crate(b, -2.5, 0, -2.3, 0.62, -0.15); sack(b, -3.15, 0, -2.25, 1, 0.5); basket(b, -2.0, 0, -1.95, 1, [0.9, 0.35, 0.25]); barrel(b, -4.1, 0, -2.3, 0.95);
  for (const [x, z, s] of [[3.15, -2.3, 0.5], [3.95, -2.25, 0.46], [3.55, -1.72, 0.42], [4.95, -2.3, 0.6], [5.5, -2.0, 0.55], [-2.5, -2.3, 0.56], [-3.15, -2.25, 0.4], [-4.1, -2.3, 0.5], [-2, -1.95, 0.36]]) blob(x, z, 0, s);
  barrel(b, -6.9, TY, -6.1, 0.9); barrel(b, 6.0 - 0.3, TY, -6.35, 0.85, [0.9, 0.85, 0.8]);
  stall(b, 9.2, 0, -2.6, 0.12); blob(9.2, -2.6, 0, 1.6); barrel(b, 11.2, 0, -3.9); crate(b, 7.9, 0, -3.9, 0.6, 0.4); barrel(b, 12.2, 0, -3.6, 0.85);
  cart(b, -4.3, FY, 4.6, 0.35); blob(-4.3, 4.6, FY, 1.3); logs(b, 6.9, 0, -3.0, 4, 1.57); blob(6.9, -3.0, 0, 0.7); 
  // puits, au premier plan
  { const x = 11.6, z = 1.2; b.lathe('rubble', x, 0, z, [[0.95, 0], [0.95, 0.12], [0.86, 0.14], [0.86, 0.78]], 12, { c: 0.9 }); b.lathe('trim', x, 0.78, z, [[0.92, 0], [0.92, 0.1], [0.62, 0.1], [0.62, -0.5]], 12); b.lathe('iron', x, 0.3, z, [[0.62, 0], [0, 0]], 12, { tint: [0.3, 0.4, 0.5] });
    for (const sx of [-1, 1]) b.box('wood', x + sx * 0.8 - 0.06, 0.88, z - 0.06, x + sx * 0.8 + 0.06, 2.35, z + 0.06, { grain: true });
    b.tube('wood', [x - 0.8, 1.75, z], [x + 0.8, 1.75, z], 0.07, 0.07, 6); b.tube('iron', [x + 0.8, 1.75, z], [x + 1.05, 1.75, z], 0.02, 0.02, 4); b.tube('iron', [x + 1.05, 1.75, z], [x + 1.05, 1.5, z], 0.02, 0.02, 4); b.tube('iron', [x + 0.1, 1.7, z], [x + 0.1, 1.05, z], 0.012, 0.012, 3);
    b.lathe('planks', x + 0.1, 0.82, z, [[0.1, 0], [0.14, 0.24], [0.12, 0.24], [0.09, 0.03], [0, 0.03]], 8);
    for (const sg of [1, -1]) { b.quad('slate', [x - 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.78, z], [x - 1.05, 2.78, z], { out: [0, 1, sg * 0.5], edge: true }); b.quad('wood', [x - 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.73, z], [x - 1.05, 2.73, z], { out: [0, -1, -sg * 0.5], c: 0.6 }); }
    blob(x, z, 0, 1.5); bush(b, x - 0.9, 0, z + 0.5, 0.4, 1, 71, 3); barrel(b, x + 1.5, 0, z + 0.3, 0.9); blob(x + 1.5, z + 0.3, 0, 0.5); }
  crate(b, 3.4, FY, 4.3, 0.6, 0.3); crate(b, 4.1, FY, 4.5, 0.5, 1.1, 'planksDark'); blob(3.7, 4.4, FY, 0.9); sack(b, -6.4, FY, 4.1, 1.1, 1.2); barrel(b, 2.6, FY, 4.25, 0.8); basket(b, 5.0, FY, 4.4, 1.1, [0.5, 0.2, 0.35]);
  // banc de pierre sur la terrasse
  

  // ---- végétation ----
  tree(b, -7.0, TY, -11.6, 1.0, 0, 21); tree(b, -11.5, BY, -16.5, 1.15, 0, 26); tree(b, 11.8, 0, -13.6, 1.3, 1, 22); tree(b, 13.5, 0, 1.5, 1.2, 0, 23); tree(b, -11.5, -3.2, 5.5, 1.35, 1, 24); tree(b, -17, -3.2, -9, 1.2, 0, 27); tree(b, 21, -3, -6, 1.3, 1, 28);
  vineRow(b, XL + 1.0, ZF - 0.5, XL + 1.0, -1.6, 0.06, 31, 0);
  for (let i = 0; i < 5; i++) { const z = 5.7 + i * 1.45; vineRow(b, XL + 0.8, z, -1.5 - (i % 2) * 0.6, z, FY, 32 + i, i % 2); vineRow(b, 1.5 + (i % 2) * 0.5, z + 0.2, XE - 0.6, z + 0.2, FY, 42 + i, (i + 1) % 2); }
  for (let i = 0; i < 11; i++) { const x = XL + 0.5 + r() * 1.0, z = -2 + r() * 16; bush(b, x, z > ZF - 0.3 ? FY : 0.06, z, 0.45 + r() * 0.3, r() < 0.5 ? 1 : 0, 100 + i, 3); }
  for (let i = 0; i < 16; i++) { const u = r(); bush(b, XL + 0.3 + u * 12.5, 0, -2.62 + r() * 0.2, 0.3 + r() * 0.2, 1, 200 + i, 2); }
  // feuilles mortes en tas (cartes à plat) : cassent la répétition des pavés
  for (let i = 0; i < 30; i++) {
    const zone = r(), x = zone < 0.5 ? XL + 1 + r() * 13 : -6 + r() * 20, z = zone < 0.5 ? -2 + Math.pow(r(), 2) * 2.2 : -1 + r() * 9, y = (z > ZF ? FY : 0) + 0.02 + r() * 0.01, s = 0.22 + r() * 0.3, k = 3, a = r() * 6.28, c = Math.cos(a) * s, sn = Math.sin(a) * s, sh = 0.6 + 0.25 * r();
    if ((x > -1.8 && x < 1.8 && z < -1.3) || Math.abs(z - ZF) < 0.6) continue;
    b.poly('leaf', [[x - c + sn, y, z - sn - c], [x + c + sn, y, z + sn - c], [x + c - sn, y, z + sn + c], [x - c - sn, y, z - sn + c]], { uv: [[k / 4 + 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.88], [k / 4 + 0.03, 0.88]], out: [0, 1, 0], tint: [sh, sh, sh] });
  }
  for (let i = 0; i < 12; i++) { const x = XL + 0.6 + r() * 13, z = ZB + 7.2 + r() * 3.4, y = TY + 0.02, s = 0.2 + r() * 0.3, k = 3, sh = 0.6 + 0.25 * r(); b.poly('leaf', [[x - s, y, z + s], [x + s, y, z + s], [x + s, y, z - s], [x - s, y, z - s]], { uv: [[k / 4 + 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.88], [k / 4 + 0.03, 0.88]], out: [0, 1, 0], tint: [sh, sh, sh] }); }

  // ---- le monde autour : gradins de pierre, murs de soutènement, parapets (aucun bord de sol ne touche la brume) ----
  const terr = (x0, z0, x1, z1, y, top = 'cobble', c = 0.72) => { b.box('rubble', x0, VY, z0, x1, y, z1, { skip: 'tb', cb: 0.42 }); g(top, x0, z0, x1, z1, y, { c }); };
  terr(XL - 0.45, -27.5, XR + 0.4, ZB - 0.5, U1); terr(XR + 0.4, -27.5, 80, -16, U1); terr(XL - 0.45, -120, 80, -27.5, 6.2);
  terr(-24.5, -27.5, XL - 0.45, ZB - 0.5, BY, 'flag', 0.85);
  terr(-22, ZB - 0.5, XL - 0.45, 50, -3.2); terr(-37, ZB - 0.5, -22, 50, -6.8); terr(-37, -40, XL - 0.45, ZB - 0.5, -6.8);
  terr(XE, -16, 33, 50, -3.0); terr(33, -16, 80, 50, -6.6); terr(XL - 0.45, 15.4, XE, 50, -3.0);
  b.box('rubble', XE, VY, -16, XE + 0.4, 0, 15.4, { skip: 'tb', cb: 0.5 }); b.box('rubble', XL, VY, 15, XE + 0.4, FY, 15.4, { skip: 'tb', cb: 0.5 });
  // parapets et balustrades au bord de chaque gradin
  wall(b, XE, -16, XE, ZF - 0.3, 0, 0.95, { th: 0.4, butt: 4.2 }); wall(b, XE, ZF - 0.3, XE, 15.2, FY, 0.75, { th: 0.4, butt: 4.2 }); ao(XE, ZF, XE, -16, 0, -0.8, 0, 0.8);
   wall(b, 8.9, -16.2, 80, -16.2, U1, U1 + 0.9, { th: 0.4, butt: 5 }); 
  balustrade(b, -24.2, ZB - 0.8, XL - 0.7, ZB - 0.8, BY, { span: 2.4 }); balustrade(b, -24.2, -27.2, -24.2, ZB - 0.8, BY, { span: 2.6 });
  wall(b, -21.8, 50, -21.8, ZB - 0.5, -3.2, -2.3, { th: 0.4, butt: 5 }); wall(b, -36.8, 50, -36.8, -40, -6.8, -5.9, { th: 0.4, butt: 6 });
  wall(b, XR + 0.4, -27.7, 80, -27.7, 6.2, 7.1, { th: 0.4, butt: 6 }); wall(b, 33, -16, 33, 50, -3, -2.1, { th: 0.4, butt: 6 });
  // rue en escalier qui monte vers la ville haute, entre les maisons B et C
  { const P = stairs(b, 6.75, 8.55, -16, U1, 14, 0.3); for (const p of P) { b.lathe('iron', p[0], p[1], p[2], [[0.08, 0], [0.03, 0.05], [0.025, 0.42], [0.06, 0.45]], 6); lights.push({ p: lampHead(b, p[0], p[1] + 0.45, p[2]), i: 0, d: 0, noPost: true }); }
    ao(6.4, -11.4, 6.4, -16, 0, 0.5, 0, 0.8); ao(8.9, -16, 8.9, -11.4, 0, 0.5, 0, 0.6); ao(8.9, -16, XE, -16, 0, 0, 0.9, 0.9); }
  // escalier qui descend de l'esplanade du monument vers les toits d'en bas
  b.at(-25.6, -6.8, -27.5, 0, () => stairs(b, -0.8, 0.8, 0, BY + 6.8, 22, 0.3));

  // ---- le monument : rotonde des Souvenirs, dôme doré à lanternon (dépasse les toits, fume en nacre) ----
  const MON = monument(b, -18.4, BY, -21.6);
  for (const [x, z] of [[-11.5, -15.6], [-23, -15.6]]) { const L = lamp(b, x, BY, z, true, 0.4); lights.push({ p: [x, L[0][1], z], i: 0, heads: L }); }
  // ---- le pressoir géant, dans l'axe de la place, sur l'esplanade de la ville haute ; ses réverbères sont les seuls à luire en nacre ----
  const PRESS = press(b, -0.2, PT, -18.0, 0.64); blob(-0.2, -18.0, PT, 4.6);
  for (const [x, z, tw] of [[-3.2, ZT - 0.9, true], [2.8, ZT - 0.9, true], [-8.9, ZT - 2.5, false], [5.9, ZT - 2.2, false], [-6.6, -19.0, true], [5.4, -20.4, true]]) { const L = lamp(b, x, PT, z, tw, 0); lights.push({ p: [x, L[0][1], z], i: 0, heads: L, nacre: true }); }
  // hôtels de la ville haute, de part et d'autre du pressoir : pierre de taille, fenêtres nacrées
  for (const [x, z, w, dd, sd, ax] of [[-7.2, -25.1, 5.4, 4.2, 51, 'x']]) house(b, { x, y: PT, z, w, d: dd, seed: sd, mid: true, nacre: true, floors: [{ h: 2.8, kind: 'stone', mat: 'ashlar', pat: { f: 'WWdW', r: 'WW', l: 'WW' }, dim: 0.7 }, { h: 2.6, kind: 'stone', mat: 'ashlar', pat: { f: 'WWWW', r: 'WW', l: 'WW' }, dim: 0.8 }, { h: 2.3, kind: 'stone', mat: sd === 51 ? 'ashlar' : 'brick', pat: { f: 'WWWW', r: 'WW', l: 'WW' }, dim: 0.7 }], roof: { h: 2.6, axis: ax, mat: 'slate', gmat: 'ashlar', gtimber: false, dormers: [-0.45, 0.45], chimneys: [[1.8, -0.6, 0.6, 0.7], [-1.9, 0.5, 0.5, 0.6]] } });

  // ---- maisons de second rang (mêmes pièces, moins de détails) : bouchent les trous, donnent l'étagement ----
  const bg = new Builder(M), rb = mulberry(77);
  const mats = ['plaster', 'plaster2', 'plaster3', 'ashlar', 'brick'];
  const spots = [[-18.2, -20.6, 9], [7.6, -14, 4], [-25.6, -23, 4], [0, -21.5, 9]];
  const far = (x, z) => Math.hypot(x - 2, z + 4) > 46;
  const put = (x, z, w, dd, nf, o = {}) => {
    const y = groundY(x, z); if (y === null) return; spots.push([x, z, Math.max(w, dd) * 0.75]);
    const floors = []; for (let k = 0; k < nf; k++) { const tim = k > 0 && rb() < 0.75; floors.push({ h: k ? 2.3 + rb() * 0.3 : 2.6, kind: tim ? 'timber' : (rb() < 0.6 || !k ? 'stone' : 'brick'), mat: tim ? mats[Math.floor(rb() * 3)] : (rb() < 0.6 ? 'ashlar' : 'brick'), jet: tim && rb() < 0.6 ? 0.2 : 0, pat: { f: rb() < 0.5 ? 'wWw' : 'w/wx', r: rb() < 0.5 ? 'ww' : 'x|w', b: 'w-w', l: 'ww' }, dim: 0.3 }); }
    house(far(x, z) ? bg : b, { x, y, z, w, d: dd, seed: Math.floor(300 + x * 7 + z * 13), lod: far(x, z), mid: true, ry: o.ry ?? (Math.floor(rb() * 2) * Math.PI / 2 + (rb() - 0.5) * 0.16), floors, roof: { h: o.rh ?? (2.3 + rb() * 1.3), axis: o.axis ?? (rb() < 0.5 ? 'x' : 'z'), mat: rb() < 0.65 ? 'slate' : 'slate2', gmat: mats[Math.floor(rb() * 3)], dormers: rb() < 0.5 ? [rb() * 0.6 - 0.3] : [], chimneys: [[(rb() - 0.5) * 2, 0.5, 0.5, 0.6]] } });
  };
  // second rang posé à la main : ville haute derrière la place, toits en contrebas à gauche et à droite
  spots.push([0, -34, 9], [0, -46, 7]); put(13.4, -21.2, 6.2, 5.4, 1, { axis: 'x', ry: 0, rh: 2.6 }); put(19.6, -20.4, 5.4, 5.6, 2, { axis: 'z', ry: 0, rh: 2.4 }); put(26.5, -21, 6.4, 5.2, 2, { ry: 0 });
  put(-11.4, -1.2, 5.2, 6.2, 1, { axis: 'z', ry: 0, rh: 2.6 }); spots.push([-12, -10, 5]); put(-11.8, 9.5, 5.4, 6.4, 1, { axis: 'z', ry: 0, rh: 3 }); put(-18.2, 2.6, 5.6, 5.4, 2, { axis: 'x', ry: 0 }); put(-18, 11.5, 5.2, 6, 1, { axis: 'z', ry: 0 }); put(-17.6, -6.5, 5.4, 5.2, 1, { axis: 'x', ry: 0 });
  put(20.6, 1.5, 5.4, 6.2, 2, { axis: 'z', ry: 0 }); put(20.8, -10.6, 5.6, 5.6, 3, { axis: 'x', ry: 0, rh: 2.2 }); put(21, 9.5, 5.6, 6, 2, { axis: 'z', ry: 0 }); put(28, -3.5, 6, 5.4, 2, { axis: 'x', ry: 0 }); put(27.6, 5.5, 5.2, 6, 1, { ry: 0 });
  for (let i = 0; i < 900; i++) {
    const x = -95 + rb() * 170, z = -105 + rb() * 150, w = 5 + rb() * 3, dd = 5 + rb() * 2.5, y = groundY(x, z);
    if (y === null || [[-4, -4], [4, -4], [-4, 4], [4, 4]].some(([dx, dz]) => groundY(x + dx, z + dz) !== y)) continue;
    if (spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 4.2 + (s[2] || 3.6))) continue;
    put(x, z, w, dd, 1 + Math.floor(rb() * 2.6));
  }
  for (const [x, z, w, h, kind] of [[-52, -30, 4.8, 9, 'dome'], [-44, 6, 3, 13, 'spire'], [-60, 16, 3.4, 10, 'spire'], [-47, -52, 3.6, 14, 'spire'], [-66, -10, 3.2, 12, 'spire'], [-76, -44, 7, 11, 'dome'], [-58, -72, 4, 18, 'spire'], [-88, -18, 4, 15, 'spire'], [40, 6, 3.2, 10, 'spire'], [52, -8, 5, 8, 'dome']])
    tower(bg, x, groundY(x, z), z, w, h + 2, kind, x * 7 + z);
  // ville haute, loin derrière : dômes et flèches qui dépassent des toits
  for (const [x, z, w, h, kind] of [[8, -50, 6, 7, 'dome'], [22, -44, 3.2, 10, 'spire'], [36, -40, 5, 6.5, 'dome'], [-3, -46, 3.2, 9.5, 'spire'], [48, -52, 3.4, 11, 'spire'], [-2, -70, 5, 10, 'dome'], [20, -74, 3.6, 13, 'spire']]) tower(bg, x, 6.2, z, w, h, kind, x * 3 + z);

  const meshes = [...b.build(), ...d.build({ cast: false }), ...bg.build({ cast: false })];
  return { meshes, lights, smoke, mon: MON, press: PRESS, tris: b.tris + d.tris + bg.tris };
}

function lampHead(b, lx, ly, lz) {
  b.lathe('iron', lx, ly, lz, [[0.04, 0], [0.11, 0.06], [0.11, 0.08]], 4, { rot: 0.785, flat: true });
  b.lathe('lampGlass', lx, ly + 0.08, lz, [[0.09, 0], [0.14, 0.26]], 4, { rot: 0.785, flat: true });
  b.lathe('iron', lx, ly + 0.34, lz, [[0.18, 0], [0.08, 0.1], [0.03, 0.15], [0, 0.24]], 4, { rot: 0.785, flat: true });
  return [lx, ly + 0.2, lz];
}
