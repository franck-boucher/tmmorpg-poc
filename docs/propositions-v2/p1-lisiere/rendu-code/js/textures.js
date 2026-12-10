// Textures pixel art générées par le code : atlas de tuiles 16x16, façades de maisons, arbres et touffes.
import * as THREE from 'three';
import { mulberry32 } from './rng.js';
import { Painter, ramp, bake, hex } from './painter.js';

export const TILE = 16; // pixels par unité de monde au sol
const COLS = 8, ROWS = 8; // lignes 0-3 : tuiles 16x16 ; lignes 4-7 : textures « macro » 64x64 sans raccord

// LISIÈRE : herbe de la Rive, froide (sarcelle, mousse, indigo)
const GRASS = ramp(0x1a3434, 0x244a48, 0x33645a, 0x4a8266, 0x74a874);
const DIRT = ramp(0x2a1e1c, 0x3e2c26, 0x56402f, 0x6e563c, 0x8a7050); // boue des Brûlis
const STONE = ramp(0x2c3038, 0x4a5058, 0x6a7276, 0x8e9690, 0xb6bcae);
const ROCK = ramp(0x222c3a, 0x34444e, 0x4c6064, 0x687e78, 0x8c9e90); // roche ardoise-sarcelle
const SAND = ramp(0x4a4a4c, 0x66645e, 0x86806e, 0xa69c82); // galets gris de la grève
const BED = ramp(0x10181e, 0x18262c, 0x26383a, 0x36504c, 0x4a6660);
const PLANK = ramp(0x1a120e, 0x2e2018, 0x463024, 0x5e4430, 0x7a5a3e); // bois goudronné des coques
const ROOF = ramp(0x2a1218, 0x4e1e26, 0x7a2e30, 0xa04434, 0xc4643e);
const ROOF_B = ramp(0x14202e, 0x203448, 0x2f4c64, 0x46687e, 0x6a8c9a);
const PLASTER = ramp(0x6a5a52, 0x9a8676, 0xc6b49c, 0xe6d8bc);
const TIMBER = ramp(0x241610, 0x3c2618, 0x5a3a22);

export const T = { GRASS1: 0, GRASS2: 1, GRASS3: 2, PATH: 3, COBBLE: 4, SAND: 5, BED: 6, LEAF: 7,
  CLIFF_LIP: 8, CLIFF: 9, CLIFF2: 10, SANDCLIFF: 11, PLANK: 12, ROOF: 13, ROOF_B: 14, SOIL: 15, VEIN: 16, VEIN_LIP: 17 };

function regionCtx(img, ox, oy, S) {
  return {
    S,
    put(x, y, c) { x = ((x % S) + S) % S; y = ((y % S) + S) % S; const o = ((oy + y) * COLS * TILE + ox + x) * 4; img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255; },
    get(x, y) { x = ((x % S) + S) % S; y = ((y % S) + S) % S; const o = ((oy + y) * COLS * TILE + ox + x) * 4; return [img.data[o], img.data[o + 1], img.data[o + 2]]; },
    fill(c) { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) this.put(x, y, c); },
  };
}
function tileCtx(img, idx) { return regionCtx(img, (idx % COLS) * TILE, Math.floor(idx / COLS) * TILE, TILE); }
export const MACRO = { GRASS: 0, GRASS_DARK: 1 };
function macroCtx(img, k) { return regionCtx(img, k * 64, 64, 64); }

// pelouse « macro » 64x64 qui se raccorde sur ses 4 bords : le sol ne montre plus la grille des tuiles
function grassMacro(t, r, dark) {
  const S = t.S, G = GRASS, base = dark ? 1 : 2;
  t.fill(G[base]);
  // grandes plaques plus claires / plus sombres (bruit toroïdal)
  for (let i = 0; i < 26; i++) {
    const cx = r() * S, cy = r() * S, rad = 3 + r() * 6, c = r() < 0.5 ? G[base - 1] : G[base + 1];
    for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) {
      const d = (x * x) / (rad * rad) + (y * y) / (rad * rad * 0.6);
      if (d < 1 && ((Math.floor(cx + x) + Math.floor(cy + y)) % 2 === 0 || d < 0.55)) t.put(Math.floor(cx + x), Math.floor(cy + y), c);
    }
  }
  for (let i = 0; i < 260; i++) { // grappes
    const x = Math.floor(r() * S), y = Math.floor(r() * S), k = r();
    const c = k < 0.45 ? G[base - 1] : G[base + 1];
    t.put(x, y, c); t.put(x + 1, y, c); if (k > 0.8) t.put(x, y - 1, c);
  }
  for (let i = 0; i < 90; i++) { // brins
    const x = Math.floor(r() * S), y = Math.floor(r() * S);
    t.put(x, y, G[base + 2]); t.put(x, y + 1, G[base + 1]); t.put(x, y + 2, G[base - 1]);
  }
  if (!dark) {
    const cols = [hex(0xd8e2d0), hex(0x8ab8c8), hex(0x6a8ad0)];
    for (let i = 0; i < 4; i++) { // petits bouquets de fleurs
      const cx = Math.floor(r() * S), cy = Math.floor(r() * S), c = cols[Math.floor(r() * cols.length)];
      for (let j = 0; j < 4; j++) { const x = cx + Math.floor(r() * 5), y = cy + Math.floor(r() * 4); t.put(x, y, c); t.put(x + 1, y, c); t.put(x, y + 1, G[0]); }
    }
  }
}

// paroi rocheuse : cellules de Voronoï (blocs), arête haute éclairée, joints sombres, mousse
function rockVoronoi(t, r, lip, R = ROCK, seedPts = 9) {
  const S = t.S, pts = [];
  for (let i = 0; i < seedPts; i++) pts.push([r() * S, r() * S, r()]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let d1 = 1e9, d2 = 1e9, best = null;
    for (const p of pts) for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const dx = x + 0.5 - (p[0] + ox), dy = (y + 0.5 - (p[1] + oy)) * 1.5, d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; best = [dx, dy, p[2]]; } else if (d < d2) d2 = d;
    }
    const edge = Math.sqrt(d2) - Math.sqrt(d1);
    let c;
    if (edge < 0.9) c = R[0];
    else {
      const lit = -best[1] * 0.5 - best[0] * 0.25 + (best[2] - 0.5) * 2.2; // bloc éclairé par le haut-gauche
      c = lit > 1.6 ? R[4] : lit > 0.2 ? R[3] : lit > -1.6 ? R[2] : R[1];
      if (edge < 1.8 && lit > 0.2) c = R[3];
    }
    t.put(x, y, c);
  }
  if (lip) {
    for (let x = 0; x < S; x++) {
      const d = 2 + ((x * 7 + 3) % 5 === 0 ? 2 : 0) + (x % 3 === 0 ? 1 : 0);
      for (let yy = 0; yy < d; yy++) t.put(x, yy, yy === 0 ? GRASS[3] : yy === d - 1 ? GRASS[1] : GRASS[2]);
      t.put(x, d, R[0]);
    }
  }
  for (let i = 0; i < 5; i++) { const x = Math.floor(r() * S), y = Math.floor(r() * S * 0.8); if (t.get(x, y)[0] !== R[0][0]) { t.put(x, y, MOSS3); t.put(x + 1, y, MOSS3); } }
}
const MOSS3 = hex(0x3e6a4e);

function grass(t, r, flowers, dark) {
  t.fill(GRASS[dark ? 1 : 2]);
  // grappes de 2 px minimum, jamais de pixel isolé (loi pixelcore « clusters, not speckle »)
  for (let i = 0; i < 22; i++) {
    const x = Math.floor(r() * 16), y = Math.floor(r() * 16), k = r();
    const c = k < 0.45 ? GRASS[dark ? 0 : 1] : GRASS[dark ? 2 : 3];
    t.put(x, y, c); t.put(x + 1, y, c); if (k > 0.75) t.put(x, y - 1, c);
  }
  for (let i = 0; i < 7; i++) { // brins : clair au-dessus, sombre en dessous
    const x = Math.floor(r() * 16), y = Math.floor(r() * 16);
    t.put(x, y, GRASS[dark ? 3 : 4]); t.put(x, y + 1, GRASS[dark ? 2 : 3]); t.put(x, y + 2, GRASS[dark ? 0 : 1]);
  }
  if (flowers) {
    const cols = [hex(0xd8e2d0), hex(0x8ab8c8), hex(0x6a8ad0)];
    for (let i = 0; i < 2; i++) { const x = Math.floor(r() * 15), y = Math.floor(r() * 15), c = cols[Math.floor(r() * cols.length)]; t.put(x, y, c); t.put(x + 1, y, c); t.put(x, y + 1, GRASS[0]); }
  }
}

function dirt(t, r, R = DIRT) {
  t.fill(R[2]);
  for (let i = 0; i < 26; i++) { const x = Math.floor(r() * 16), y = Math.floor(r() * 16), c = r() < 0.5 ? R[1] : R[3]; t.put(x, y, c); t.put(x + 1, y, c); }
  for (let i = 0; i < 5; i++) { const x = Math.floor(r() * 16), y = Math.floor(r() * 16); t.put(x, y, R[R.length - 1]); t.put(x + 1, y, R[3]); t.put(x, y + 1, R[0]); t.put(x + 1, y + 1, R[1]); }
}

function cobble(t, r) {
  t.fill(STONE[0]);
  const stones = [[0, 0, 7, 5], [8, 0, 8, 6], [0, 6, 5, 5], [6, 7, 6, 4], [12, 7, 4, 5], [0, 12, 8, 4], [9, 12, 7, 4]];
  for (const [x0, y0, w, h] of stones) for (let y = y0; y < y0 + h - 1; y++) for (let x = x0; x < x0 + w - 1; x++) {
    const top = y === y0, left = x === x0, bot = y === y0 + h - 2;
    t.put(x, y, top || left ? STONE[3] : bot ? STONE[1] : (r() < 0.15 ? STONE[1] : STONE[2]));
  }
}

function rock(t, r, lip, R = ROCK) {
  t.fill(R[1]);
  // strates : blocs irréguliers, arête supérieure éclairée, fissures sombres
  let y = 0;
  while (y < 16) {
    const h = 3 + Math.floor(r() * 3); let x = -Math.floor(r() * 6);
    while (x < 16) {
      const w = 4 + Math.floor(r() * 6);
      for (let yy = y; yy < Math.min(16, y + h - 1); yy++) for (let xx = x; xx < x + w - 1; xx++) {
        const c = yy === y ? R[3] : yy === y + h - 2 ? R[1] : (r() < 0.12 ? R[3] : R[2]);
        t.put(xx, yy, c);
      }
      for (let yy = y; yy < y + h; yy++) t.put(x + w - 1, yy, R[0]);
      x += w;
    }
    for (let xx = 0; xx < 16; xx++) t.put(xx, y + h - 1, R[0]);
    y += h;
  }
  if (lip) { // la pelouse déborde sur le haut de la falaise, en franges
    for (let x = 0; x < 16; x++) {
      const d = 2 + ((x * 7 + 3) % 5 === 0 ? 2 : 0) + (x % 3 === 0 ? 1 : 0);
      for (let yy = 0; yy < d; yy++) t.put(x, yy, yy === 0 ? GRASS[3] : yy === d - 1 ? GRASS[1] : GRASS[2]);
      t.put(x, d, ROCK[0]);
    }
  }
}

function planks(t) {
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const row = Math.floor(y / 4), yy = y % 4, off = (row * 5) % 16, xx = (x + off) % 16;
    t.put(x, y, yy === 3 ? PLANK[0] : xx === 0 ? PLANK[1] : yy === 0 ? PLANK[4] : (xx * 7 + row) % 11 === 0 ? PLANK[2] : PLANK[3]);
  }
}

function roof(t, R) {
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const row = Math.floor(y / 4), yy = y % 4, off = row % 2 ? 2 : 0, xx = (x + off) % 4;
    t.put(x, y, yy === 3 ? R[0] : xx === 3 ? R[1] : yy === 0 ? R[4] : yy === 1 ? R[3] : R[2]);
  }
}

function leaf(t, r) {
  const L = ramp(0x10261c, 0x1c3e28, 0x2c5a32, 0x46783c);
  t.fill(L[1]);
  for (let i = 0; i < 30; i++) { const x = Math.floor(r() * 16), y = Math.floor(r() * 16), c = L[Math.floor(r() * 4)]; t.put(x, y, c); t.put(x + 1, y, c); t.put(x, y + 1, c); }
}


// ---- veines d'ambre (la Sève) : seule couleur vraiment lumineuse, sur une carte émissive à part -------
const AMBER = ramp(0x6a2a08, 0xc0601a, 0xf09a30, 0xffd27a);
function vein(t, e, r) {
  // une fissure qui serpente du haut vers le bas, 1 à 2 px de large, cœur clair, bords sombres
  // fissure en diagonale, le long des strates (une fissure verticale se lirait comme une flamme)
  let x = Math.floor(r() * 4), dir = 1;
  for (let y = 2; y < 14; y++) {
    x += dir * (1 + (r() < 0.5 ? 1 : 0));
    if (x > 14) { x = 14; dir = -1; }
    const core = y > 5 && y < 11 ? AMBER[3] : AMBER[2];
    t.put(x - 1, y, AMBER[1]); e.put(x - 1, y, AMBER[0]);
    t.put(x, y, core); e.put(x, y, core);
    t.put(x + 1, y, AMBER[1]); e.put(x + 1, y, AMBER[0]);
    if (r() < 0.18) { const bx = x + (r() < 0.5 ? -1 : 2); t.put(bx, y, AMBER[1]); e.put(bx, y, AMBER[0]); }
  }
}

let ATLAS = null;
export function tileAtlas() {
  if (ATLAS) return ATLAS;
  const cv = document.createElement('canvas'); cv.width = COLS * TILE; cv.height = ROWS * TILE;
  const ctx = cv.getContext('2d'); const img = ctx.createImageData(cv.width, cv.height);
  const cvE = document.createElement('canvas'); cvE.width = cv.width; cvE.height = cv.height;
  const ctxE = cvE.getContext('2d'); const imgE = ctxE.createImageData(cv.width, cv.height);
  for (let i = 3; i < imgE.data.length; i += 4) imgE.data[i] = 255; // émissif noir partout par défaut
  const r = mulberry32(1234);
  grass(tileCtx(img, T.GRASS1), r, false, false);
  grass(tileCtx(img, T.GRASS2), r, true, false);
  grass(tileCtx(img, T.GRASS3), r, false, true);
  dirt(tileCtx(img, T.PATH), r);
  cobble(tileCtx(img, T.COBBLE), r);
  dirt(tileCtx(img, T.SAND), r, SAND);
  dirt(tileCtx(img, T.BED), r, BED);
  leaf(tileCtx(img, T.LEAF), r);
  rockVoronoi(tileCtx(img, T.CLIFF_LIP), r, true);
  rockVoronoi(tileCtx(img, T.CLIFF), r, false);
  rockVoronoi(tileCtx(img, T.CLIFF2), r, false);
  grassMacro(macroCtx(img, MACRO.GRASS), r, false);
  grassMacro(macroCtx(img, MACRO.GRASS_DARK), r, true);
  rock(tileCtx(img, T.SANDCLIFF), r, false, ramp(0x5a4030, 0x7a5a40, 0x9a7a54, 0xb89668, 0xd2b07a));
  planks(tileCtx(img, T.PLANK));
  roof(tileCtx(img, T.ROOF), ROOF);
  roof(tileCtx(img, T.ROOF_B), ROOF_B);
  dirt(tileCtx(img, T.SOIL), r, ramp(0x2a1c16, 0x3e2a1e, 0x543a28, 0x6a4a32));
  rockVoronoi(tileCtx(img, T.VEIN), r, false); vein(tileCtx(img, T.VEIN), tileCtx(imgE, T.VEIN), r);
  rockVoronoi(tileCtx(img, T.VEIN_LIP), r, true); vein(tileCtx(img, T.VEIN_LIP), tileCtx(imgE, T.VEIN_LIP), r);
  ctx.putImageData(img, 0, 0); ctxE.putImageData(imgE, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  const em = new THREE.CanvasTexture(cvE);
  em.magFilter = THREE.NearestFilter; em.minFilter = THREE.NearestFilter; em.generateMipmaps = false; em.colorSpace = THREE.SRGBColorSpace;
  ATLAS = { tex, em, canvas: cv };
  return ATLAS;
}

// UV d'un morceau 16x16 d'une texture macro (sx, sz = position de la tuile modulo 4)
export function macroUV(k, sx, sz) {
  const W = COLS * TILE, H = ROWS * TILE, e = 0.02;
  const x0 = k * 64 + (sx & 3) * TILE, y0 = 64 + (sz & 3) * TILE;
  return [(x0 + e) / W, 1 - (y0 + TILE - e) / H, (x0 + TILE - e) / W, 1 - (y0 + e) / H];
}

// coordonnées UV d'une tuile (avec un demi-texel de marge pour éviter les fuites)
export function tileUV(idx, u0 = 0, v0 = 0, u1 = 1, v1 = 1) {
  const W = COLS * TILE, H = ROWS * TILE, e = 0.5;
  const x0 = (idx % COLS) * TILE, y0 = Math.floor(idx / COLS) * TILE;
  const U = u => (x0 + e + u * (TILE - 2 * e)) / W;
  const V = v => 1 - (y0 + e + (1 - v) * (TILE - 2 * e)) / H;
  return [U(u0), V(v0), U(u1), V(v1)];
}

// ---- façade de maison : colombages, fenêtres éclairées (carte émissive séparée) ---------------------
export function facadeTexture(wTiles, hTiles, opts = {}) {
  const W = Math.round(wTiles * TILE), H = Math.round(hTiles * TILE), r = mulberry32(opts.seed || 7);
  const p = new Painter(W, H);
  const lit = [];
  // enduit
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = r(); p.set(x, y, 0, n < 0.08 ? PLASTER[1] : n < 0.8 ? PLASTER[2] : PLASTER[3]);
  }
  // soubassement de pierre
  for (let y = H - 6; y < H; y++) for (let x = 0; x < W; x++) {
    const bx = (x + (Math.floor((y - H + 6) / 3) % 2) * 3) % 6, by = (y - H + 6) % 3;
    p.set(x, y, 1, by === 2 || bx === 5 ? STONE[0] : by === 0 ? STONE[3] : STONE[2]);
  }
  // colombages
  const beam = (x0, y0, x1, y1) => { p.line(x0, y0, x1, y1, TIMBER[1], 2); p.line(x0 + 1, y0, x1 + 1, y1, TIMBER[0], 2); };
  for (let x = 0; x < W; x += 12) { p.rect(x, 0, 2, H - 6, TIMBER, 2, { cyl: 0.4 }); }
  p.rect(0, 0, W, 2, TIMBER, 2, { cyl: 0, tilt: 0.3 }); p.rect(0, Math.floor(H * 0.45), W, 2, TIMBER, 2, { cyl: 0, tilt: 0.3 });
  for (let x = 0; x + 12 <= W; x += 12) { if (r() < 0.5) beam(x + 2, Math.floor(H * 0.45), x + 11, 2); else beam(x + 2, 2, x + 11, Math.floor(H * 0.45)); }
  // fenêtres
  const nWin = opts.windows ?? Math.max(1, Math.floor(wTiles / 1.5));
  for (let i = 0; i < nWin; i++) {
    const cx = Math.floor(((i + 0.5) / nWin) * W) - 3, cy = Math.floor(H * 0.55);
    if (opts.door && Math.abs(cx + 3 - W / 2) < 6) continue;
    p.rect(cx - 1, cy - 1, 8, 9, TIMBER, 3, { cyl: 0 });
    const on = opts.lit !== false && r() < 0.8;
    for (let y = 0; y < 7; y++) for (let x = 0; x < 6; x++) {
      const bar = x === 2 || y === 3;
      const c = bar ? TIMBER[2] : on ? (y < 2 ? hex(0xfff0b0) : hex(0xffc860)) : hex(0x2a3442);
      p.set(cx + x, cy + y, 4, c, 0, 0, 1, on && !bar ? 1 : 0);
    }
    p.rect(cx - 2, cy + 7, 10, 2, PLANK, 4, { cyl: 0, tilt: 0.6 }); // appui
    // jardinière
    if (r() < 0.6) for (let x = 0; x < 8; x++) { p.set(cx - 1 + x, cy + 9, 5, x % 2 ? hex(0xd8506a) : GRASS[3]); p.set(cx - 1 + x, cy + 10, 5, PLANK[1]); }
    lit.push(on);
  }
  if (opts.door) {
    const dx = Math.floor(W / 2) - 4, dy = H - 15;
    p.rect(dx - 1, dy - 1, 10, 16, TIMBER, 3, { cyl: 0 });
    p.rect(dx, dy, 8, 15, PLANK, 4, { cyl: 0.5 });
    p.px(dx + 6, dy + 8, hex(0xe2c070), 5);
  }
  const sh = bake([p]);
  const mk = cv => { const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
  const map = mk(sh.albedo); map.colorSpace = THREE.SRGBColorSpace;
  const em = sh.emissive ? mk(sh.emissive) : null; if (em) em.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap: em, normalMap: mk(sh.normal) };
}

export function repeatTexture(idx, rx, ry) {
  // texture d'une seule tuile, répétée (toits, planches)
  const atlas = tileAtlas().canvas;
  const cv = document.createElement('canvas'); cv.width = TILE; cv.height = TILE;
  cv.getContext('2d').drawImage(atlas, (idx % COLS) * TILE, Math.floor(idx / COLS) * TILE, TILE, TILE, 0, 0, TILE, TILE);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---- arbres feuillus en sprites (comme les arbres « en relief » d'Octopath) -------------------------
const CANOPY = [ramp(0x0c1e22, 0x14343a, 0x1f504e, 0x34725e, 0x5a9a72), ramp(0x101a2a, 0x1a2c44, 0x26445c, 0x3a6474, 0x5e8c8c), ramp(0x14201a, 0x203a2a, 0x30563a, 0x4a7446, 0x7a9a58)];
const BARK = ramp(0x140e10, 0x261a1a, 0x3a2a26, 0x544036);
export function treeSheet(seed, kind = 0) {
  const r = mulberry32(seed);
  const W = 48, H = 64, p = new Painter(W, H);
  const C = CANOPY[kind];
  // tronc et racines
  p.rect(21, 34, 6, 30, BARK, 1, { cyl: 0.85 });
  p.poly([[17, 63], [21, 56], [27, 56], [31, 63]], BARK, 1.1, { dome: 0.5 });
  p.line(24, 40, 15, 31, BARK[2], 1.2); p.line(25, 40, 16, 31, BARK[1], 1.2);
  p.line(25, 38, 33, 30, BARK[2], 1.2);
  // houppier : grappes d'ellipsoïdes, ombrées et tramées
  const blobs = [[24, 22, 15, 13]];
  for (let i = 0; i < 9; i++) { const a = r() * Math.PI * 2, d = 6 + r() * 7; blobs.push([24 + Math.cos(a) * d * 1.1, 22 + Math.sin(a) * d * 0.8 - 2, 5 + r() * 4, 4.5 + r() * 3.5]); }
  blobs.sort((a, b) => a[1] - b[1]);
  blobs.forEach(([x, y, rx, ry], i) => p.blob(x, y, rx, ry, C, 3 + i * 0.1 + y * 0.01, { dither: true, flat: 0.9 }));
  // touches de lumière en petits amas
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(10 + r() * 22), y = Math.floor(8 + r() * 18); const i0 = y * W + x;
    if (p.c[i0] && p.c[i0] !== C[0] && x < 30) { p.px(x, y, C[4], 10); p.px(x + 1, y, C[3], 10); }
  }
  p.innerLines(0.4, 0.75);
  p.outline(0.5);
  return bake([p]);
}

export function tuftSheet(seed) {
  const r = mulberry32(seed); const p = new Painter(12, 8);
  const G = [GRASS[1], GRASS[2], GRASS[3], GRASS[4]];
  for (let i = 0; i < 6; i++) {
    const x = 2 + Math.floor(r() * 8), h = 2 + Math.floor(r() * 4), lean = r() < 0.5 ? -1 : 1, k = r() < 0.5 ? 0.5 : 0.75;
    for (let y = 0; y < h; y++) p.set(x + (y >= h * k ? lean : 0) + (y >= h - 1 && h > 3 ? lean : 0), 7 - y, 1, G[Math.min(3, Math.floor((y / h) * 4))]);
  }
  if (r() < 0.35) { const x = 3 + Math.floor(r() * 6); const c = [hex(0xf4e8c8), hex(0xf0b84a), hex(0xe07890)][Math.floor(r() * 3)]; p.px(x, 2, c, 5); p.px(x + 1, 2, c, 5); p.px(x, 3, c, 5); }
  return bake([p]);
}
