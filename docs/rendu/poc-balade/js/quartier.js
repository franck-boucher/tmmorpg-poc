// Le quartier de la balade : une place, trois rues, une ruelle, une cour, l'esplanade du pressoir, un bout de vigne.
// Environ 56 x 56 m marchables. Tout sort du kit (pieces.js). Unités en mètres. x vers l'est, z vers le sud.
// Ce fichier fournit aussi ce qu'il faut pour marcher : hauteur du sol (zones), obstacles, volumes (pour la caméra).
import { Builder, face } from './kit.js';
import { press, house, stairs, balustrade, wall, lamp, barrel, crate, sack, basket, stall, tree, bush, vineRow, tower, ivy, cart, logs } from './pieces.js';
import { mulberry, fbm } from './rng.js';

export const YE = 4, YC = 2, YV = -0.4, VY = -14;      // esplanade, cour, vigne, fond de vallée
// départ dans la vigne : la vue d'ouverture montre le ciel, la place, l'escalier et le pressoir, comme l'image cible
export const DEPART = { x: 0, z: 13.6, regard: 0, lacet: -35, tangage: 3, zoom: 13 };

// ---------------------------------------------------------------------------------------------------------------
// Sol marchable : des zones rectangulaires, plates ou en pente. La dernière zone qui contient le point gagne.
// ---------------------------------------------------------------------------------------------------------------
const ZONES = [];
const plat = (x0, z0, x1, z1, y) => ZONES.push({ x0, z0, x1, z1, f: () => y });
const clampY = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
// escalier le long de z : haut en zH (hauteur yH), n marches de giron `run` vers +z, pied à yB
const pente = (x0, x1, zH, yH, yB, n, run) => { const rise = (yH - yB) / n; ZONES.push({ x0, z0: zH, x1, z1: zH + (n - 1) * run + 0.3, f: (x, z) => clampY(yH - rise * ((z - zH) / run + 0.5), yB, yH) }); };
// escalier le long de x : haut en xH, descend vers -x
const penteX = (z0, z1, xH, yH, yB, n, run) => { const rise = (yH - yB) / n; ZONES.push({ x0: xH - (n - 1) * run - 0.3, z0, x1: xH, z1, f: x => clampY(yH - rise * ((xH - x) / run + 0.5), yB, yH) }); };

plat(-12, -6, 12, 10.3, 0);            // la place
plat(-7.1, -14, 7.1, -6, 0);           // fond de la place, au pied du mur de l'esplanade
plat(-28, -1, -12, 4, 0);              // rue de l'Ouest
plat(12, -3, 28, 3, 0);                // rue de l'Est
plat(-12, 10.3, 12, 24, YV);           // la vigne
ZONES.push({ x0: -1.6, z0: 9.9, x1: 1.6, z1: 10.7, f: (x, z) => clampY(-(z - 9.9) / 0.8 * 0.4, YV, 0) });
plat(-13.5, -31.5, 13.5, -14.5, YE);   // l'esplanade du pressoir : s'arrête 28 cm avant les balustrades (tour 2 : on passait derrière)
plat(-2.9, -14.5, 2.9, -14, YE); plat(13.5, -22.2, 14, -14.5, YE); plat(-14, -18.5, -13.5, -16.5, YE);   // les trois ouvertures : grand escalier, terrasse de l'Est, escalier de la cour
pente(-2.5, 2.5, -14, YE, 0, 24, 0.34);// le grand escalier
plat(14, -22, 28, -13.5, YE); plat(23.4, -13.5, 27.6, -13, YE);   // terrasse de l'Est (balustrade au sud, sauf devant la rue montante)
pente(23.4, 27.6, -13, YE, 0, 21, 0.5);// rue montante
plat(-21.2, -3, -18.8, -1, 0);         // la ruelle : bas
ZONES.push({ x0: -21.2, z0: -11, x1: -18.8, z1: -3, f: (x, z) => clampY(YC * (-3 - z) / 8, 0, YC) });
plat(-21.2, -13.05, -18.8, -11, YC);
plat(-28, -20, -18, -13, YC);          // la cour
plat(-18, -20, -14.3, -18.5, YC);
plat(-18.8, -16.2, -14.3, -13, YC);      // recoin de la cour, contre le mur de l'esplanade
penteX(-18.5, -16.5, -14, YE, YC, 10, 0.42); // de la cour à l'esplanade

export function hauteurSol(x, z) {
  for (let i = ZONES.length - 1; i >= 0; i--) { const q = ZONES[i]; if (x >= q.x0 && x <= q.x1 && z >= q.z0 && z <= q.z1) return q.f(x, z); }
  return null;
}
// volumes pleins (maisons, murs) : boîtes alignées, h = hauteur du dessus. obstacles ronds : tonneaux, réverbères, arbres.
export const VOLUMES = [], RONDS = [], BOULES = [];   // BOULES : couronnes des arbres, pour la caméra seulement
const vol = (x0, z0, x1, z1, h, cam = true, y0 = 0) => VOLUMES.push({ x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), h, cam, y0 });
const rond = (x, z, r, h = 99) => RONDS.push({ x, z, r, h });

// Déplace un disque de rayon R de (x, z) vers (nx, nz) : glisse le long des murs, refuse les sauts de plus de 45 cm.
// Découpé en sous-pas de 15 cm : même à 10 images par seconde en courant, on ne traverse ni un coin de maison ni une balustrade.
export function deplacer(x, z, y, nx, nz, R = 0.3) {
  const n = Math.max(1, Math.ceil(Math.hypot(nx - x, nz - z) / 0.15)), dx = (nx - x) / n, dz = (nz - z) / n;
  for (let i = 0; i < n; i++) { [x, z] = unPas(x, z, i ? hauteurSol(x, z) ?? y : y, x + dx, z + dz, R); }
  return [x, z];
}
function unPas(x, z, y, nx, nz, R) {
  const ok = (px, pz) => { const h = hauteurSol(px, pz); return h !== null && Math.abs(h - y) <= 0.45; };
  let px = nx, pz = nz;
  if (!ok(px, pz)) { if (ok(nx, z)) { px = nx; pz = z; } else if (ok(x, nz)) { px = x; pz = nz; } else { px = x; pz = z; } }
  for (let it = 0; it < 3; it++) {
    for (const v of VOLUMES) {
      if (v.h < y + 0.35 || v.y0 > y + 1.6) continue;      // sous nos pieds, ou nettement au-dessus de nous (balustrade d'une terrasse vue d'en bas)
      const cx = Math.max(v.x0, Math.min(px, v.x1)), cz = Math.max(v.z0, Math.min(pz, v.z1)); let dx = px - cx, dz = pz - cz; const d2 = dx * dx + dz * dz;
      if (d2 >= R * R) continue;
      if (d2 > 1e-8) { const d = Math.sqrt(d2); px = cx + dx / d * R; pz = cz + dz / d * R; }
      else { const ex = [px - v.x0, v.x1 - px, pz - v.z0, v.z1 - pz], m = Math.min(...ex); if (m === ex[0]) px = v.x0 - R; else if (m === ex[1]) px = v.x1 + R; else if (m === ex[2]) pz = v.z0 - R; else pz = v.z1 + R; }
    }
    for (const c of RONDS) { if (c.h < y + 0.35) continue; const dx = px - c.x, dz = pz - c.z, d = Math.hypot(dx, dz), m = c.r + R; if (d < m && d > 1e-6) { px = c.x + dx / d * m; pz = c.z + dz / d * m; } }
  }
  if (!ok(px, pz)) return [x, z];
  return [px, pz];
}
// La caméra peut-elle être en (x, y, z) ? Non si elle est dans une maison, sous le sol, ou dans un mur de terrasse.
export function bouche(x, y, z) {
  const h = hauteurSol(x, z); if (h !== null && y < h + 0.35) return true;
  for (const v of VOLUMES) if (v.cam && y < v.h && x > v.x0 && x < v.x1 && z > v.z0 && z < v.z1) return true;
  for (const c of RONDS) if (c.r >= 2 && y < c.h && Math.hypot(x - c.x, z - c.z) < c.r) return true;   // le pressoir
  for (const c of BOULES) if (Math.hypot(x - c.x, (y - c.y) * 1.3, z - c.z) < c.r) return true;
  return false;
}
// hauteur du sol hors de la zone jouable (terrasses de la ville haute, vallée) ; null = zone construite à la main
export function solLointain(x, z) {
  if (x > -29.5 && x < 35.5 && z > -33 && z < 25.5) return null;
  if (z <= -33) return z > -47 ? 7.5 : z > -66 ? 11 : 14.5;
  if (z >= 25.5) return z < 42 ? -6 : -9.5;
  if (x <= -29.5) return x > -46 ? -5 : -9;
  return x < 52 ? -5 : -9;
}

// Hauteur du terrain partout (pour la caméra) : sol marchable, sinon terrasses pleines du quartier, sinon gradins et vallée.
export function solCamera(x, z) {
  const h = hauteurSol(x, z); if (h !== null) return h;
  const l = solLointain(x, z); if (l !== null) return l;
  if (z <= -14 && x >= -14 && x <= 14) return YE;
  if (z <= -13 && x > 14) return YE;
  if (z <= -13 && x < -14) return YC;
  if (z >= 10.3) return YV;
  return 0;
}
// La boîte où la caméra a le droit d'être : le quartier et une petite marge (au-delà on voit l'envers du décor).
export const dansQuartier = (x, z) => x > -35 && x < 41 && z > -38 && z < 31;
dansQuartier.boite = [-35, -38, 41, 31];

export function construireQuartier(M) {
  const b = new Builder(M), d = new Builder(M), bg = new Builder(M), r = mulberry(9);
  const lights = [], smoke = [];
  const g = (mat, x0, z0, x1, z1, y, o = {}) => b.quad(mat, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], { out: [0, 1, 0], ...o });
  const ao = (x0, z0, x1, z1, y, wx, wz, k = 1) => d.quad('ao', [x0, y + 0.012, z0], [x1, y + 0.012, z1], [x1 + wx, y + 0.012, z1 + wz], [x0 + wx, y + 0.012, z0 + wz], { uv: [[0, 0], [1, 0], [1, 1], [0, 1]], c: k, out: [0, 1, 0] });
  const blob = (x, z, y, s) => d.quad('blob', [x - s, y + 0.014, z + s], [x + s, y + 0.014, z + s], [x + s, y + 0.014, z - s], [x - s, y + 0.014, z - s], { uv: [[0, 0], [1, 0], [1, 1], [0, 1]], out: [0, 1, 0] });
  // sol maillé : teinte par sommet (usure, humidité, taches) pour casser l'uniformité
  const gg = (mat, x0, z0, x1, z1, y, k = 1, pas = 0.8) => { const nx = Math.ceil((x1 - x0) / pas), nz = Math.ceil((z1 - z0) / pas), T = (x, z) => (0.9 + 0.42 * fbm((x + 60) / 96, (z + 60) / 96, 20, 3, 5) + 0.2 * fbm((x + 60) / 96, (z + 60) / 96, 7, 2, 9)) * k;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const xa = x0 + (x1 - x0) * i / nx, xb = x0 + (x1 - x0) * (i + 1) / nx, za = z0 + (z1 - z0) * j / nz, zb = z0 + (z1 - z0) * (j + 1) / nz; b.quad(mat, [xa, y, zb], [xb, y, zb], [xb, y, za], [xa, y, za], { out: [0, 1, 0], c: [T(xa, zb), T(xb, zb), T(xb, za), T(xa, za)] }); } };
  const terr = (B, x0, z0, x1, z1, y, top = 'cobble', c = 0.75, bas = VY) => { B.box('rubble', x0, bas, z0, x1, y, z1, { skip: 'tb', cb: 0.42 }); B.quad(top, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], { out: [0, 1, 0], c }); };
  const lampe = (x, y, z, tw = false, rot = 0, o = {}) => { const L = lamp(b, x, y, z, tw, rot); blob(x, z, y, 0.42); rond(x, z, 0.16, y + 3); lights.push({ p: [x, L[0][1], z], i: o.i ?? (tw ? 11 : 8), d: tw ? 10 : 8.5, heads: L, nacre: o.nacre, point: o.point }); };
  const fut = (x, y, z, s = 1, t) => { barrel(b, x, y, z, s, t); blob(x, z, y, 0.5 * s); rond(x, z, 0.34 * s, y + 0.9 * s); };
  const caisse = (x, y, z, s = 0.6, ry = 0, mat) => { crate(b, x, y, z, s, ry, mat); blob(x, z, y, 0.62 * s); rond(x, z, 0.55 * s, y + s); };
  const arbre = (x, y, z, s, k, seed) => { tree(b, x, y, z, s, k, seed); blob(x, z, y, 1.3 * s); rond(x, z, 0.4 * s, y + 4); BOULES.push({ x, y: y + 3.3 * s, z, r: 2.3 * s }); };
  const lampHead = (lx, ly, lz) => { b.lathe('iron', lx, ly, lz, [[0.08, -0.45], [0.03, -0.4], [0.025, -0.03], [0.06, 0]], 6); b.lathe('iron', lx, ly, lz, [[0.04, 0], [0.11, 0.06], [0.11, 0.08]], 4, { rot: 0.785, flat: true }); b.lathe('lampGlass', lx, ly + 0.08, lz, [[0.09, 0], [0.14, 0.26]], 4, { rot: 0.785, flat: true }); b.lathe('iron', lx, ly + 0.34, lz, [[0.18, 0], [0.08, 0.1], [0.03, 0.15], [0, 0.24]], 4, { rot: 0.785, flat: true }); return [lx, ly + 0.2, lz]; };

  // ---- maisons : une boîte au sol, un style, une graine. Les façades sont tirées au hasard, la porte est du côté demandé ----
  const PL = ['plaster', 'plaster2', 'plaster3'];
  function etages(seed, w, dd, nf, o = {}) {
    const q = mulberry(seed * 7 + 3), pick = a => a[Math.floor(q() * a.length)], fl = []; let cw = w, cd = dd;
    for (let k = 0; k < nf; k++) {
      const tim = k > 0 && q() < (o.tim ?? 0.7), kind = tim ? 'timber' : k === 0 || q() < 0.5 ? 'stone' : 'brick', jet = tim && q() < 0.75 ? 0.2 + q() * 0.05 : 0; cw += 2 * jet; cd += 2 * jet;
      const pat = (L, side) => { const n = Math.max(2, Math.round(L / 1.5)); let s = ''; for (let i = 0; i < n; i++) s += (k === 0 && (o.aveugle || '').includes(side)) ? '-' : (k === 0 && o.porte === side && i === (n >> 1)) ? 'd' : tim ? pick(['W', 'w', 'x', '/', '\\', 'w', '|', 'W']) : pick(['w', 'W', 'w', '-', 'W', 'w']); return s; };
      fl.push({ h: k ? 2.3 + q() * 0.3 : 2.7, kind, mat: tim ? (o.enduit || pick(PL)) : kind === 'brick' ? 'brick' : (o.rdc || 'ashlar'), jet, pat: { f: pat(cw, 'f'), r: pat(cd, 'r'), b: pat(cw, 'b'), l: pat(cd, 'l') }, shut: pick([null, 'planksGreen', 'planksRed', 'planksDark']), door: q() < 0.5 ? 0 : 1, dim: o.dim });
    }
    return fl;
  }
  maison.n = 0;      // chaque maison a un numéro, écrit dans ses sommets : on peut l'effacer seule, sans toucher à ses voisines
  function maison(x0, z0, x1, z1, y, nf, seed, o = {}) {
    const w = x1 - x0, dd = z1 - z0, q = mulberry(seed * 13 + 1), floors = o.floors || etages(seed, w, dd, nf, o), axis = o.axis || (w >= dd ? 'x' : 'z'), half = (axis === 'x' ? w : dd) / 2, rh = o.rh ?? (2.2 + q() * 0.9);
    const BB = o.B || b, id = ++maison.n; BB.dur = id; const out = house(BB, { x: (x0 + x1) / 2, y, z: (z0 + z1) / 2, w, d: dd, seed, floors, mid: o.mid, nacre: o.nacre, lod: o.lod, turret: o.turret, turretMat: o.turretMat,
      roof: { h: rh, axis, mat: o.toit || (q() < 0.7 ? 'slate' : 'slate2'), gmat: o.pignon || floors[floors.length - 1].mat, gtimber: o.gtimber, dormers: o.lucarnes ?? (q() < 0.7 ? [q() * 0.5 - 0.6, q() * 0.5 + 0.1].slice(0, half > 3 ? 2 : 1) : []), chimneys: o.cheminees ?? [[(q() - 0.5) * half, (q() - 0.5) * 1.6, 0.5 + q() * 0.2, 0.62 + (q() < 0.4 ? 0.18 : 0)]] } }); BB.dur = 0;
    const H = y + floors.reduce((a, f) => a + f.h, 0);
    vol(x0 - 0.28, z0 - 0.28, x1 + 0.28, z1 + 0.28, H + rh * 0.9, !o.B, y); VOLUMES[VOLUMES.length - 1].marge = o.turret ? 2.0 : 0.85; VOLUMES[VOLUMES.length - 1].maison = !o.B || !!o.efface; VOLUMES[VOLUMES.length - 1].id = id; out.id = id;   // marge : encorbellements, débords de toit, tourelle
    if (!o.lod && !o.sansAo) { ao(x0, z1, x1, z1, y, 0, 0.8); ao(x1, z1, x1, z0, y, 0.8, 0); ao(x1, z0, x0, z0, y, 0, -0.8); ao(x0, z0, x0, z1, y, -0.8, 0); }
    smoke.push(...out.chimneys); for (const l of out.lanterns) lights.push({ p: l, i: 0, noPost: true });
    return out;
  }

  // =================================================== SOLS ===================================================
  gg('cobble', -28.4, -14, 28.4, 10.3, 0);
  gg('dirt', -28.4, 10.3, 34.4, 24.4, YV, 0.95);
  g('cobble', 28.4, -14, 34.4, 10.3, 0, { c: 0.7 });
  // bord de la place côté vigne : muret de pierre sèche à ras du pavé, deux marches au milieu
  for (const [xa, xb] of [[-28.4, -1.6], [1.6, 34.4]]) { b.box('rubble', xa, YV, 10.0, xb, 0.0, 10.3, { skip: 'bt', cb: 0.6 }); b.bevel('trim', xa, -0.06, 9.9, xb, 0.05, 10.34, 0.03, { cb: 0.8 }); ao(xa, 10.3, xb, 10.3, YV, 0, 0.6, 0.8); }
  b.bevel('flag', -1.6, YV, 9.95, 1.6, 0.015, 10.32, 0.02, { cb: 0.7 }); b.bevel('flag', -1.6, YV, 10.3, 1.6, YV + 0.2, 10.7, 0.02, { cb: 0.7 });
  // rigoles de dalles : cassent la nappe de pavés
  g('flag', -12, 9.2, 12, 9.5, 0.012, { c: 0.72 }); g('flag', -28, 1.3, -12, 1.7, 0.012, { c: 0.8 }); g('flag', 12, -0.2, 28, 0.2, 0.012, { c: 0.8 }); g('flag', -7, -6.4, 7, -5.9, 0.012, { c: 0.8 });
  g('dirt', -11.6, -5.2, -10.2, 9.0, 0.05, { c: 0.9 }); b.bevel('trim', -10.2, 0, -5.2, -10.02, 0.13, 9.0, 0.03, { cb: 0.7 }); vol(-11.6, -5.2, -10.2, 9.0, 0.5, false); // plate-bande à l'ouest de la place : on n'y marche pas

  // ======================================= ESPLANADE DU PRESSOIR (ville haute) ================================
  b.box('rubble', -13.97, VY, -32, 14, YE, -14.03, { skip: 'tb', cb: 0.5 });   // en retrait de 3 cm : les murs de parement passent devant sans se battre
  b.box('ashlar', -2.86, 0, -14.3, 2.86, YE - 0.002, -14.0, { skip: 'tbk' });
  gg('flag', -14, -32, 14, -14, YE, 0.95);
  wall(b, -7.1, -14, -2.86, -14, 0, YE, { butt: 2.1, mat: 'ashlar', cope: false }); wall(b, 2.86, -14, 7.1, -14, 0, YE, { butt: 2.1, mat: 'ashlar', cope: false });
  ao(-7.1, -14, -2.86, -14, 0, 0, 1.0); ao(2.86, -14, 7.1, -14, 0, 0, 1.0);
  { const P = stairs(b, -2.5, 2.5, -14, YE, 24, 0.34); vol(-2.9, -14, -2.5, -5.7, 1.0, false); vol(2.5, -14, 2.9, -5.7, 1.0, false);
    // les murs latéraux de l'escalier montent : on les découpe en tronçons pour la collision
    for (let k = 0; k < 8; k++) { const za = -14 + k, hh = YE * (1 - k / 8) + 0.6; vol(-2.9, za, -2.5, za + 1, hh, false); vol(2.5, za, 2.9, za + 1, hh, false); }
    for (const p of P) lights.push({ p: lampHead(p[0], p[1] + 0.45, p[2]), i: 5, d: 6.5, point: true });
    ao(-2.86, -5.9, -2.86, -14, 0, -0.5, 0, 0.8); ao(2.86, -14, 2.86, -5.9, 0, 0.5, 0, 0.8); ao(-2.5, -6.15, 2.5, -6.15, 0, 0, 0.5, 0.7); }
  balustrade(b, -13.8, -14.22, -2.95, -14.22, YE, { span: 2.3 }); balustrade(b, 2.95, -14.22, 13.8, -14.22, YE, { span: 2.3 });
  balustrade(b, -13.78, -31.8, -13.78, -18.7, YE, { span: 2.6 }); balustrade(b, -13.78, -16.3, -13.78, -14.5, YE, { span: 1.8 }); wall(b, -14, -16.14, -14, -13, YC, YE, { mat: 'ashlar', cope: false });
  fut(-15.0, YC, -13.7, 0.95); caisse(-16.1, YC, -13.6, 0.62, 0.3); sack(b, -17.0, YC, -13.6, 1, 0.7); rond(-17.0, -13.6, 0.3, YC + 0.6);
  balustrade(b, -13.8, -31.78, 13.8, -31.78, YE, { span: 2.5 }); balustrade(b, 13.78, -31.8, 13.78, -22.3, YE, { span: 2.4 });
  wall(b, -14, -32, -14, -18.5, YC, YE, { butt: 2.6, mat: 'ashlar', cope: false });
  // les balustrades arrêtent le personnage (tour 2 : on passait derrière)
  for (const [xa, za, xb, zb] of [[-13.8, -14.22, -2.95, -14.22], [2.95, -14.22, 13.8, -14.22], [-13.78, -31.8, -13.78, -18.7], [-13.78, -16.3, -13.78, -14.5], [-13.8, -31.78, 13.8, -31.78], [13.78, -31.8, 13.78, -22.3], [14.2, -13.2, 22.9, -13.2]])
    vol(xa - 0.14, za - 0.14, xb + 0.14, zb + 0.14, YE + 1.0, false, YE);
  // le pressoir géant, dans l'axe du grand escalier
  b.dur = 999; const PRESS = press(b, 0, YE, -23, 0.86); b.dur = 0; blob(0, -23, YE, 5.6); rond(0, -23, 4.45, YE + 12);   // socle octogonal : sommets à 4,56 m, plats à 4,21 m
  for (const [x, z, tw] of [[-4.6, -15.6, true], [4.6, -15.6, true], [-11.5, -17.5, false], [11.5, -17.5, false], [-9.5, -28.5, true], [9.5, -28.5, true]]) lampe(x, YE, z, tw, 0, { nacre: true, i: 0 });
  fut(-8.4, YE, -15.3, 0.95, [0.8, 0.75, 0.72]); fut(-7.6, YE, -15.5, 0.8); caisse(-6.6, YE, -15.3, 0.7, 0.2); caisse(7.2, YE, -15.4, 0.62, 0.5, 'planksDark'); fut(8.3, YE, -15.3, 0.95, [0.8, 0.75, 0.72]);
  fut(-5.6, YE, -24.5, 1.1); fut(-6.5, YE, -23.6, 0.9, [0.85, 0.8, 0.8]); caisse(6.0, YE, -25.2, 0.8, 0.4); sack(b, 6.9, YE, -24.4, 1.1, 1); rond(6.9, -24.4, 0.3, YE + 0.6);

  // ============================================ TERRASSE ET RUE DE L'EST ======================================
  b.box('rubble', 14, VY, -32, 34.4, YE, -13.03, { skip: 'tb', cb: 0.5 }); gg('cobble', 14, -22.2, 28.4, -13, YE, 0.92, 1.0);
  g('cobble', 14, -32, 34.4, -22.2, YE, { c: 0.7 }); g('cobble', 28.4, -22.2, 34.4, -13, YE, { c: 0.7 });
  { const P = stairs(b, 23.4, 27.6, -13, YE, 21, 0.5); for (let k = 0; k < 10; k++) { const za = -13 + k, hh = YE * (1 - k / 10) + 0.6; vol(23.04, za, 23.4, za + 1, hh, false); vol(27.6, za, 27.96, za + 1, hh, false); }
    for (const p of P) lights.push({ p: lampHead(p[0], p[1] + 0.45, p[2]), i: 4, d: 6, point: false });
    ao(23.4, -2.75, 27.6, -2.75, 0, 0, 0.5, 0.7); }
  wall(b, 14, -13, 23.04, -13, 0, YE, { mat: 'ashlar', cope: false });
  balustrade(b, 14.2, -13.2, 22.9, -13.2, YE, { span: 2.2 });
  lampe(18.5, YE, -14.2, false, 0, { i: 6, point: true }); lampe(26.5, YE, -21.2, true, 0, { i: 0 });
  fut(15.2, YE, -21.4, 0.9); caisse(16.2, YE, -21.5, 0.6, 0.3); arbre(20.6, YE, -17.6, 0.95, 1, 61);

  // ================================================= COUR ET RUELLE ===========================================
  terr(b, -28.4, -32.4, -14, -13, YC, 'flag', 0.9);
  gg('flag', -28, -20, -18, -13.01, YC + 0.02, 0.95, 1.0); gg('flag', -18, -20, -14.02, -13.01, YC + 0.02, 0.9, 1.0);
  terr(b, -21.2, -13.0, -18.8, -11, YC, 'flag', 0.85);
  // ruelle en pas d'âne : 10 marches basses entre deux maisons
  for (let k = 0; k < 10; k++) { const za = -11 + k * 0.8, top = YC - (k + 0.5) * 0.2; b.bevel('flag', -21.2, -0.2, za, -18.8, top, za + 0.83, 0.025, { skip: 'b', cb: 0.7, tint: [0.92 + 0.1 * r(), 0.92 + 0.08 * r(), 0.9 + 0.1 * r()] }); }
  ao(-21.2, -3, -21.2, -1, 0, 0.5, 0, 0.8); ao(-18.8, -1, -18.8, -3, 0, -0.5, 0, 0.8);
  b.at(-14, YC, -17.5, -Math.PI / 2, () => { const P = stairs(b, -1, 1, 0, YE - YC, 10, 0.42); });
  vol(-18.2, -16.5, -14, -16.2, YE + 0.4, false); vol(-18.2, -18.8, -14, -18.5, YE + 0.4, false);
  wall(b, -28.4, -13, -28.4, -20.2, YC, YC + 0.95, { th: 0.4 }); vol(-28.4, -20.2, -28, -13, YC + 1, false);
  { // puits de la cour
    const x = -24.5, z = -16.2, y = YC; b.lathe('rubble', x, y, z, [[0.95, 0], [0.95, 0.12], [0.86, 0.14], [0.86, 0.78]], 12, { c: 0.9 }); b.lathe('trim', x, y + 0.78, z, [[0.92, 0], [0.92, 0.1], [0.62, 0.1], [0.62, -0.5]], 12); b.lathe('iron', x, y + 0.3, z, [[0.62, 0], [0, 0]], 12, { tint: [0.3, 0.4, 0.5] });
    for (const sx of [-1, 1]) b.box('wood', x + sx * 0.8 - 0.06, y + 0.88, z - 0.06, x + sx * 0.8 + 0.06, y + 2.35, z + 0.06, { grain: true });
    b.tube('wood', [x - 0.8, y + 1.75, z], [x + 0.8, y + 1.75, z], 0.07, 0.07, 6); b.tube('iron', [x + 0.1, y + 1.7, z], [x + 0.1, y + 1.05, z], 0.012, 0.012, 3); b.lathe('planks', x + 0.1, y + 0.82, z, [[0.1, 0], [0.14, 0.24], [0.12, 0.24], [0.09, 0.03], [0, 0.03]], 8);
    for (const sg of [1, -1]) { b.quad('slate', [x - 1.05, y + 2.3, z + sg * 0.62], [x + 1.05, y + 2.3, z + sg * 0.62], [x + 1.05, y + 2.78, z], [x - 1.05, y + 2.78, z], { out: [0, 1, sg * 0.5], edge: true }); b.quad('wood', [x - 1.05, y + 2.25, z + sg * 0.62], [x + 1.05, y + 2.25, z + sg * 0.62], [x + 1.05, y + 2.73, z], [x - 1.05, y + 2.73, z], { out: [0, -1, -sg * 0.5], c: 0.6 }); }
    blob(x, z, y, 1.5); rond(x, z, 1.0, y + 2.5); }
  arbre(-16.2, YC, -22.6, 1.15, 0, 26); lampe(-22.2, YC, -19.2, false, 0, { i: 7, point: true }); fut(-27.2, YC, -19.3, 0.9); caisse(-26.3, YC, -19.4, 0.6, 0.3); logs(b, -18.6, YC, -19.4, 4, 0); rond(-18.6, -19.4, 0.6, YC + 0.7);
  bush(b, -27.4, YC, -14.2, 0.7, 1, 71, 5); bush(b, -19.6, YC, -19.6, 0.5, 0, 72, 4);

  // ================================================== MAISONS =================================================
  // autour de la place
  const H1 = maison(-14, -13.8, -7.1, -6.5, 0, 2, 3, { porte: 'f', axis: 'x', rh: 2.6, floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'wdWw', r: 'w-Ww', l: 'ww-w' }, shut: 'planksGreen' },
    { h: 2.35, kind: 'timber', mat: 'plaster', jet: 0.22, pat: { f: 'W/wxW', r: 'x|w\\w', l: 'w/|x' } }], lucarnes: [-0.48, 0.42], cheminees: [[1.9, -0.7, 0.55, 0.8]] });
  const H2 = maison(7.1, -13.8, 12.2, -6.5, 0, 3, 12, { porte: 'f', axis: 'z', rh: 2.5, turret: [-2.55 - 0.45, 3.65 + 0.45, 0.95, 2.7, 6.0], turretMat: 'plaster3', floors: [
    { h: 2.7, kind: 'stone', mat: 'ashlar', pat: { f: 'Wdw', r: 'ww-w', l: 'w-Ww' }, shut: 'planksDark', door: 1 },
    { h: 2.3, kind: 'timber', mat: 'plaster3', jet: 0.25, pat: { f: 'W\\w/', r: '/w|xw', l: 'wx|w/' } },
    { h: 2.0, kind: 'timber', mat: 'plaster3', jet: 0.2, pat: { f: 'xWwx', r: 'w/\\ww', l: 'Ww/\\w' } }], lucarnes: [0.3], cheminees: [[1.6, -0.8, 0.6, 0.8]] });
  maison(-18.2, 4.2, -12.2, 10.1, 0, 2, 21, { porte: 'r', enduit: 'plaster2' });
  const H22 = maison(-18.8, -6.3, -12.2, -1.4, 0, 3, 22, { porte: 'f', enduit: 'plaster' });
  maison(-18.8, -13.0, -14.2, -6.5, 0, 2, 23, { axis: 'z', rdc: 'brick', tim: 0.2, aveugle: 'bl' });   // adossée à la cour (plus haute) et à la ruelle : rez-de-chaussée aveugle de ces côtés
  // rue de l'Ouest et ruelle
  maison(-27.6, -7, -21.2, -1.2, 0, 2, 24, { porte: 'f', enduit: 'plaster3' });
  maison(-27.6, -13.0, -21.2, -7.2, 0, 3, 25, { axis: 'x', tim: 0.9, aveugle: 'br' });
  maison(-27.6, 4.2, -18.5, 9.6, 0, 2, 26, { porte: 'b', axis: 'x', rh: 3.0 });
  maison(-27.5, -27, -18.6, -20.2, YC, 2, 27, { porte: 'f', axis: 'x', rdc: 'ashlar', tim: 0.3, rh: 2.8 });
  // rue de l'Est et rue montante
  maison(12.4, -12.6, 17.6, -3.2, 0, 2, 31, { porte: 'f', axis: 'z', enduit: 'plaster2' });
  maison(17.8, -12.6, 22.8, -3.2, 0, 3, 32, { porte: 'f', axis: 'z', rdc: 'brick' });
  const H33 = maison(12.2, 3.2, 19.4, 9.8, 0, 2, 33, { porte: 'b', axis: 'x' });
  maison(19.7, 3.2, 28.2, 9.2, 0, 3, 34, { porte: 'b', axis: 'x', enduit: 'plaster', rh: 2.4 });
  maison(28.2, -13, 34.2, -5, 0, 3, 35, { axis: 'z', tim: 0.5 });
  maison(28.2, -4.8, 34.2, 3.6, 0, 2, 36, { porte: 'l', axis: 'z' });
  // hôtels de pierre de la ville haute, sur la terrasse de l'Est : fenêtres nacrées
  const hotel = (x0, z0, x1, z1, y, seed, porte, o = {}) => maison(x0, z0, x1, z1, y, 3, seed, { porte, nacre: true, tim: 0, rdc: 'ashlar', dim: 0.42, gtimber: false, pignon: 'ashlar', rh: 2.7, ...o });
  hotel(14.5, -29.5, 21, -22.4, YE, 41, 'f'); hotel(21.3, -30, 28.2, -22.4, YE, 42, 'f', { axis: 'z' }); hotel(28.4, -22, 34.2, -13.2, YE, 43, 'l');
  b.dur = H1.id; ivy(b, face(b, [-14, 0, -6.5], [1, 0, 0], [0, 0, 1]), 0, 1.4, 3.6, r, 2, 28); b.dur = 0; ivy(b, face(b, [-7.1, 0, -14], [1, 0, 0], [0, 0, 1]), 0.1, 2.2, 3.4, r, 2, 30); ivy(b, face(b, [2.86, 0, -14], [1, 0, 0], [0, 0, 1]), 2.4, 4.2, 3.0, r, 0, 24);
  b.dur = H22.id; ivy(b, face(b, [-18.8, 0, -1.4], [1, 0, 0], [0, 0, 1]), 4.6, 6.5, 3.2, r, 2, 24); b.dur = H33.id; ivy(b, face(b, [12.2, 0, 9.8], [0, 0, -1], [-1, 0, 0]), 0.2, 2.6, 2.8, r, 0, 22); b.dur = 0;

  // ============================================ OBJETS DE LA PLACE ET DES RUES ================================
  lampe(-9.4, 0, -4.6, true, 0, { point: true }); lampe(9.6, 0, -4.4, true, 1.57, { point: true }); lampe(-10.9, 0, 8.6, false, 0, { point: true }); lampe(10.8, 0, 8.4, false, 0, { point: true });
  lampe(-23.5, 0, 3.4, false, 0, { point: true }); lampe(20.5, 0, -2.5, false, 0, { point: true }); lampe(-9.5, YV, 12.2, false, 0, { i: 0 });
  // au pied du mur de l'esplanade : étal, tonneaux, caisses
  stall(b, -5.0, 0, -12.6, 0); blob(-5.0, -12.6, 0, 1.6); vol(-6.2, -13.3, -3.8, -11.9, 2.3, false);
  fut(3.7, 0, -13.3); fut(4.5, 0, -13.25, 0.92, [0.85, 0.8, 0.8]); fut(4.1, 0, -12.7, 0.8, [1.05, 0.95, 0.85]); caisse(5.6, 0, -13.2, 0.66, 0.1); crate(b, 5.55, 0.66, -13.22, 0.5, 0.5, 'planksDark'); sack(b, 6.4, 0, -13.2, 1.1, 1); rond(6.4, -13.2, 0.3, 0.6);
  caisse(-6.5, 0, -7.0, 0.62, -0.15); sack(b, -6.4, 0, -7.9, 1, 0.5); rond(-6.4, -7.9, 0.28, 0.6); fut(6.5, 0, -7.1, 0.95);
  // puits de la place, charrette, tas de bûches, arbre
  { const x = 6.2, z = 4.6; b.lathe('rubble', x, 0, z, [[0.95, 0], [0.95, 0.12], [0.86, 0.14], [0.86, 0.78]], 12, { c: 0.9 }); b.lathe('trim', x, 0.78, z, [[0.92, 0], [0.92, 0.1], [0.62, 0.1], [0.62, -0.5]], 12); b.lathe('iron', x, 0.3, z, [[0.62, 0], [0, 0]], 12, { tint: [0.3, 0.4, 0.5] });
    for (const sx of [-1, 1]) b.box('wood', x + sx * 0.8 - 0.06, 0.88, z - 0.06, x + sx * 0.8 + 0.06, 2.35, z + 0.06, { grain: true });
    b.tube('wood', [x - 0.8, 1.75, z], [x + 0.8, 1.75, z], 0.07, 0.07, 6); b.tube('iron', [x + 0.8, 1.75, z], [x + 1.05, 1.75, z], 0.02, 0.02, 4); b.tube('iron', [x + 1.05, 1.75, z], [x + 1.05, 1.5, z], 0.02, 0.02, 4); b.tube('iron', [x + 0.1, 1.7, z], [x + 0.1, 1.05, z], 0.012, 0.012, 3);
    b.lathe('planks', x + 0.1, 0.82, z, [[0.1, 0], [0.14, 0.24], [0.12, 0.24], [0.09, 0.03], [0, 0.03]], 8);
    for (const sg of [1, -1]) { b.quad('slate', [x - 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.3, z + sg * 0.62], [x + 1.05, 2.78, z], [x - 1.05, 2.78, z], { out: [0, 1, sg * 0.5], edge: true }); b.quad('wood', [x - 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.25, z + sg * 0.62], [x + 1.05, 2.73, z], [x - 1.05, 2.73, z], { out: [0, -1, -sg * 0.5], c: 0.6 }); }
    blob(x, z, 0, 1.5); rond(x, z, 1.0, 2.5); fut(x + 1.5, 0, z + 0.4, 0.9); }
  cart(b, -6.8, 0, 6.2, 0.5); blob(-6.8, 6.2, 0, 1.3); rond(-6.9, 6.1, 0.9, 1.0); rond(-5.8, 6.7, 0.5, 1.0);
  logs(b, 11.3, 0, 1.2, 4, 0); blob(11.3, 1.2, 0, 0.7); rond(11.3, 1.2, 0.55, 0.7);
  arbre(-10.9, 0.05, 2.0, 1.15, 0, 21); arbre(9.4, 0, 7.2, 1.0, 1, 23);
  fut(-13.2, 0, 3.6, 0.9); caisse(-14.2, 0, 3.55, 0.6, 0.2); fut(-26.8, 0, -0.6, 0.95); sack(b, -25.9, 0, -0.6, 1, 1); rond(-25.9, -0.6, 0.3, 0.6);
  fut(13.4, 0, 2.6, 0.9); caisse(14.4, 0, 2.55, 0.55, 0.4, 'planksDark'); caisse(26.9, 0, 2.3, 0.7, 0.2); fut(22.6, 0, 2.6, 0.85, [0.9, 0.85, 0.8]);
  for (let i = 0; i < 26; i++) { const u = r(); bush(b, -11.6 + r() * 1.2, 0.05, -5 + u * 13.6, 0.4 + r() * 0.3, r() < 0.5 ? 1 : 0, 100 + i, 3); }
  // belvédères au bout des rues : parapet, vue sur la vallée
  wall(b, -28.4, 4.4, -28.4, -1.4, 0, 0.95, { th: 0.4 }); vol(-28.4, -1.4, -28, 4.4, 1, false); ao(-28, -1, -28, 4, 0, 0.6, 0, 0.8);
  b.box('rubble', -28.4, VY, -14, -28.4 - 0.01, 0, 10.3, { skip: 'tb', cb: 0.5 });

  // ==================================================== VIGNE =================================================
  for (let i = 0; i < 8; i++) { const z = 12.0 + i * 1.55;
    vineRow(b, -11.4, z, -1.5 - (i % 2) * 0.5, z, YV, 32 + i, i % 2); vol(-11.5, z - 0.13, -1.4 - (i % 2) * 0.5, z + 0.13, YV + 1.2, false);
    vineRow(b, 1.5 + (i % 2) * 0.5, z + 0.2, 11.4, z + 0.2, YV, 42 + i, (i + 1) % 2); vol(1.4 + (i % 2) * 0.5, z + 0.07, 11.5, z + 0.33, YV + 1.2, false);
    if (i % 2 === 0) { vineRow(b, 13, z, 27, z, YV, 52 + i, 0); vineRow(b, -27, z + 0.3, -13, z + 0.3, YV, 62 + i, 1); } }
  wall(b, -12.2, 24.4, -12.2, 10.3, YV, 0.55, { th: 0.4, butt: 4.6 }); wall(b, 12.2, 10.3, 12.2, 24.4, YV, 0.55, { th: 0.4, butt: 4.6 }); wall(b, 12.2, 24.4, -12.2, 24.4, YV, 0.55, { th: 0.4, butt: 4.2 });
  vol(-12.6, 10.3, -12, 24.4, 1, false); vol(12, 10.3, 12.6, 24.4, 1, false); vol(-12.6, 24, 12.6, 24.6, 1, false);
  ao(-12.2, 24, -12.2, 10.3, YV, 0.7, 0, 0.8); ao(12.2, 10.3, 12.2, 24, YV, -0.7, 0, 0.8); ao(12.2, 24, -12.2, 24, YV, 0, -0.7, 0.8);
  // murets de pierre sèche en travers, comme sur l'image cible
  for (const [xa, xb, z] of [[-11.4, -4.2, 18.05], [3.6, 9.4, 21.2]]) { b.at(xa, YV, z, 0, () => { b.box('rubble', 0, 0, -0.25, xb - xa, 0.62, 0.25, { skip: 'b', cb: 0.55 }); b.bevel('rubble', -0.04, 0.6, -0.29, xb - xa + 0.04, 0.74, 0.29, 0.06, { ct: 1.1 }); }); vol(xa, z - 0.3, xb, z + 0.3, YV + 0.75, false); ao(xa, z + 0.25, xb, z + 0.25, YV, 0, 0.5, 0.8); ao(xb, z - 0.25, xa, z - 0.25, YV, 0, -0.5, 0.8); }
  cart(b, 4.6, YV, 11.6, 2.9); blob(4.6, 11.6, YV, 1.3); rond(4.6, 11.6, 0.95, 1); basket(b, -2.4, YV, 11.2, 1.1, [0.5, 0.2, 0.35]); rond(-2.4, 11.2, 0.3, 0.2); fut(2.4, YV, 23.2, 0.9); caisse(-3, YV, 23.3, 0.6, 0.4);
  arbre(-20, YV, 14.5, 1.3, 1, 24); arbre(19.5, YV, 17, 1.25, 0, 28); arbre(-24.5, YV, 21, 1.1, 0, 29); arbre(30, YV, 13.5, 1.2, 1, 30);
  wall(b, 34.4, 24.4, -28.4, 24.4, YV, 0.5, { th: 0.4, butt: 5 }); b.box('rubble', -28.4, VY, 24.4, 34.4, YV, 24.8, { skip: 'tb', cb: 0.5 });
  b.box('rubble', -28.8, VY, 10.3, -28.4, YV + 0.9, 24.8, { skip: 'b', cb: 0.5 }); b.box('rubble', 34.4, VY, -32, 34.8, 0, 24.8, { skip: 'tb', cb: 0.5 });
  // feuilles mortes en tas (cartes à plat)
  for (let i = 0; i < 90; i++) {
    const zone = r(), x = zone < 0.4 ? -11.5 + r() * 23 : zone < 0.7 ? -11.5 + r() * 23 : -27 + r() * 54, z = zone < 0.4 ? -5.5 + r() * 15 : zone < 0.7 ? 10.8 + r() * 13 : (r() < 0.5 ? -0.8 + r() * 4.6 : -2.8 + r() * 5.6);
    const h = hauteurSol(x, z); if (h === null || (zone >= 0.7 && Math.abs(x) < 12)) continue;
    const y = h + 0.02 + r() * 0.01, s = 0.22 + r() * 0.3, k = 3, a = r() * 6.28, c = Math.cos(a) * s, sn = Math.sin(a) * s, sh = 0.6 + 0.25 * r();
    b.poly('leaf', [[x - c + sn, y, z - sn - c], [x + c + sn, y, z + sn - c], [x + c - sn, y, z + sn + c], [x - c - sn, y, z - sn + c]], { uv: [[k / 4 + 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.12], [(k + 1) / 4 - 0.03, 0.88], [k / 4 + 0.03, 0.88]], out: [0, 1, 0], tint: [sh, sh, sh] });
  }

  // ===================================== LE MONDE AUTOUR : VILLE HAUTE ET VALLÉE ==============================
  // gradins : la ville haute monte derrière l'esplanade, la vallée descend des trois autres côtés
  terr(bg, -70, -47, 80, -32.4, 7.5); terr(bg, -90, -66, 100, -47, 11); terr(bg, -110, -130, 120, -66, 14.5);
  terr(bg, -46, -32.4, -28.8, 60, -5); terr(bg, -120, -32.4, -46, 80, -9); terr(bg, 34.8, -32, 52, 60, -5); terr(bg, 52, -32, 130, 80, -9);
  terr(bg, -28.8, 24.8, 34.8, 42, -6); terr(bg, -46, 42, 52, 90, -9.5);
  bg.quad('dirt', [-200, VY, 160], [200, VY, 160], [200, VY, -200], [-200, VY, -200], { out: [0, 1, 0], c: 0.6 });
  // premier rang de la ville haute : grands hôtels de pierre, juste derrière la balustrade (laissent le pressoir se détacher sur le ciel)
  for (const [x0, x1, z0, nf, sd] of [[-27, -18.5, -41, 3, 51], [-17.5, -9.5, -42, 4, 52], [9, 16.5, -41.5, 4, 53], [17.5, 26, -42.5, 3, 54], [27, 35, -41, 4, 55], [-37, -28, -42, 3, 56]])
    hotel(x0, z0, x1, -34.2, 7.5, sd, '', { B: bg, efface: true, mid: true, sansAo: true, floors: Array.from({ length: nf }, (_, k) => ({ h: k ? 2.7 : 3.0, kind: 'stone', mat: k === nf - 1 && sd % 2 ? 'brick' : 'ashlar', pat: { f: 'WWWWW'.slice(0, Math.round((x1 - x0) / 1.7)), r: 'WWW', l: 'WWW' }, dim: 0.4 })) });
  wall(bg, -60, -33.2, -14.5, -33.2, 7.5, 8.4, { th: 0.4, butt: 5 }); wall(bg, 14.5, -33.2, 70, -33.2, 7.5, 8.4, { th: 0.4, butt: 5 }); balustrade(bg, -14.4, -33.2, 14.4, -33.2, 7.5, { span: 2.6 });
  // dômes et flèches : les silhouettes de la ville haute dans la brume
  for (const [x, z, w, h, kind] of [[-4, -44, 6.5, 12, 'dome'], [6.5, -56, 4, 19, 'spire'], [-22, -52, 4.2, 17, 'spire'], [24, -54, 7, 13, 'dome'], [-38, -58, 6, 12, 'dome'], [40, -60, 4, 20, 'spire'], [-10, -72, 8, 15, 'dome'], [12, -78, 4.4, 24, 'spire'], [-30, -80, 4.4, 22, 'spire'], [34, -84, 8, 16, 'dome'], [-54, -74, 4, 20, 'spire'], [58, -76, 4.2, 21, 'spire'], [0, -100, 9, 18, 'dome'], [-70, -50, 5, 14, 'dome'], [72, -52, 3.8, 18, 'spire']])
    tower(bg, x, solLointain(x, z), z, w, h, kind, x * 7 + z);
  for (const [x, z, w, h, kind] of [[-52, 8, 3.2, 12, 'spire'], [-62, -18, 4.6, 9, 'dome'], [-74, 26, 3.4, 13, 'spire'], [60, 6, 3.2, 12, 'spire'], [70, -14, 5, 9, 'dome'], [-30, 62, 3.4, 12, 'spire'], [24, 70, 5, 9, 'dome']])
    tower(bg, x, solLointain(x, z), z, w, h + 2, kind, x * 3 + z);
  // maisons de second rang (mêmes pièces, moins de détails) : toits en contrebas, étagement de la ville haute
  const rb = mulberry(77), spots = [], mats = ['plaster', 'plaster2', 'plaster3', 'ashlar', 'brick'];
  for (let i = 0; i < 1100; i++) {
    const x = -105 + rb() * 215, z = -120 + rb() * 195, w = 5 + rb() * 3, dd = 5 + rb() * 2.5, y = solLointain(x, z);
    if (y === null || [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]].some(([dx, dz]) => solLointain(x + dx, z + dz) !== y)) continue;
    if (z < -33 && z > -43.5 && x > -38 && x < 36) continue;
    if (spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 4.4 + s[2])) continue;
    const loin = Math.hypot(x, z + 4) > 62, nf = 1 + Math.floor(rb() * (z < -33 ? 3.4 : 2.6)), floors = [];
    for (let k = 0; k < nf; k++) { const tim = k > 0 && rb() < (z < -33 ? 0.3 : 0.75); floors.push({ h: k ? 2.3 + rb() * 0.3 : 2.6, kind: tim ? 'timber' : (rb() < 0.6 || !k ? 'stone' : 'brick'), mat: tim ? mats[Math.floor(rb() * 3)] : (rb() < 0.6 ? 'ashlar' : 'brick'), jet: tim && rb() < 0.6 ? 0.2 : 0, pat: { f: rb() < 0.5 ? 'wWw' : 'w/wx', r: rb() < 0.5 ? 'ww' : 'x|w', b: 'w-w', l: 'ww' }, dim: 0.3 }); }
    spots.push([x, z, Math.max(w, dd) * 0.75]);
    house(bg, { x, y, z, w, d: dd, seed: Math.floor(300 + x * 7 + z * 13), lod: loin, mid: true, ry: Math.floor(rb() * 2) * Math.PI / 2 + (rb() - 0.5) * 0.16, floors, roof: { h: 2.3 + rb() * 1.3, axis: rb() < 0.5 ? 'x' : 'z', mat: rb() < 0.65 ? 'slate' : 'slate2', gmat: mats[Math.floor(rb() * 3)], dormers: rb() < 0.5 ? [rb() * 0.6 - 0.3] : [], chimneys: [[(rb() - 0.5) * 2, 0.5, 0.5, 0.6]] } });
  }
  for (const [x, z, s, k] of [[-34, 8, 1.4, 1], [-36, -12, 1.3, 0], [40, 2, 1.4, 1], [38, 18, 1.3, 0], [4, 30, 1.4, 1], [-16, 31, 1.3, 0], [22, 32, 1.2, 1]]) tree(bg, x, solLointain(x, z), z, s, k, 80 + x);

  const meshes = [...b.build(), ...d.build({ cast: false }), ...bg.build({ cast: true }).map(m => { m.userData.fond = true; return m; })];
  return { meshes, lights, smoke, press: PRESS, tris: b.tris + d.tris + bg.tris };
}
