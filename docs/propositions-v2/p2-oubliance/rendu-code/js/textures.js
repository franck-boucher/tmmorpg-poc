// Textures pixel art générées par le code : atlas de tuiles 16x16, façades de maisons, arbres et touffes.
import * as THREE from 'three';
import { mulberry32 } from './rng.js';
import { Painter, ramp, bake, hex } from './painter.js';

export const TILE = 16; // pixels par unité de monde au sol
const COLS = 8, ROWS = 8; // lignes 0-3 : tuiles 16x16 ; lignes 4-7 : textures « macro » 64x64 sans raccord

// OUBLIANCE : herbe d'automne (olive passée, ocre), pas le vert vif de la prairie
const GRASS = ramp(0x2a2e22, 0x434a2e, 0x606538, 0x868246, 0xb0a05a);
const DIRT = ramp(0x4a3022, 0x6b4a30, 0x8a6643, 0xa98458, 0xc8a673);
const STONE = ramp(0x343a44, 0x58606a, 0x7e848a, 0xa4a6a6, 0xc8c6be); // pavés et pierre de taille : ardoise et calcaire
const ROCK = ramp(0x2e323a, 0x4a4e56, 0x6a6c6e, 0x8e8c86, 0xb2ac9e);
const SAND = ramp(0x8a6a48, 0xae8a5c, 0xcaa874, 0xe2c894);
const BED = ramp(0x1e2c2e, 0x2a3a3a, 0x3e5450, 0x56706a, 0x6e8a80);
const PLANK = ramp(0x2e1c12, 0x51321f, 0x76492c, 0x9a663c, 0xb8844e);
const ROOF = ramp(0x2a1218, 0x4e1e26, 0x7a2e30, 0xa04434, 0xc4643e);
const ROOF_B = ramp(0x1a2230, 0x2a3646, 0x3c4a5c, 0x566678, 0x7a8a98); // ardoise
const PLASTER = ramp(0x6a665e, 0x9a958a, 0xc2bcae, 0xe2ddd0); // calcaire pâle
const TIMBER = ramp(0x241610, 0x3c2618, 0x5a3a22);

export const T = { GRASS1: 0, GRASS2: 1, GRASS3: 2, PATH: 3, COBBLE: 4, SAND: 5, BED: 6, LEAF: 7,
  CLIFF_LIP: 8, CLIFF: 9, CLIFF2: 10, SANDCLIFF: 11, PLANK: 12, ROOF: 13, ROOF_B: 14, SOIL: 15 };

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
    const cols = [hex(0xb0502a), hex(0xd09038), hex(0x8a2e3a), hex(0xc87038)]; // feuilles mortes : rouille, ocre, lie-de-vin
    for (let i = 0; i < 9; i++) { // petits bouquets de fleurs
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
const MOSS3 = hex(0x4a6a34);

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
    const cols = [hex(0xb0502a), hex(0xd09038), hex(0x8a2e3a), hex(0xc87038)]; // feuilles mortes : rouille, ocre, lie-de-vin
    for (let i = 0; i < 4; i++) { const x = Math.floor(r() * 15), y = Math.floor(r() * 15), c = cols[Math.floor(r() * cols.length)]; t.put(x, y, c); t.put(x + 1, y, c); t.put(x, y + 1, GRASS[0]); }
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

let ATLAS = null;
export function tileAtlas() {
  if (ATLAS) return ATLAS;
  const cv = document.createElement('canvas'); cv.width = COLS * TILE; cv.height = ROWS * TILE;
  const ctx = cv.getContext('2d'); const img = ctx.createImageData(cv.width, cv.height);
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
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  ATLAS = { tex, canvas: cv };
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

// ---- façade de maison de ville (OUBLIANCE) : pierre de taille, corniche, hautes fenêtres à fronton ----------
// opts.light = 'nacre' (quartier riche, éclairé au lustre) ou 'candle' (quartier pauvre, à la chandelle) :
// la lumière a un propriétaire, l'inégalité se lit sur une capture.
export function facadeTexture(wTiles, hTiles, opts = {}) {
  const W = Math.round(wTiles * TILE), H = Math.round(hTiles * TILE), r = mulberry32(opts.seed || 7);
  const p = new Painter(W, H);
  const nacre = [hex(0xf6c6d8), hex(0xc6f2e0), hex(0xc8dcfa), hex(0xf8eec8)];
  // pierre de taille : assises de 4 px, joints décalés, blocs légèrement différents
  for (let y = 0; y < H; y++) {
    const row = Math.floor(y / 4), yy = y % 4, off = (row % 2) * 5;
    for (let x = 0; x < W; x++) {
      const bx = (x + off) % 10, blk = Math.floor((x + off) / 10) + row * 31;
      const tone = mulberry32(blk * 7 + 3)();
      let c = tone < 0.2 ? PLASTER[1] : tone < 0.85 ? PLASTER[2] : PLASTER[3];
      if (yy === 3 || bx === 9) c = PLASTER[0];
      else if (yy === 0) c = PLASTER[3];
      p.set(x, y, 0, c);
    }
  }
  // soubassement d'ardoise et corniche sous le toit
  for (let y = H - 5; y < H; y++) for (let x = 0; x < W; x++) p.set(x, y, 1, y === H - 5 ? STONE[3] : (x + y) % 7 === 0 ? STONE[0] : STONE[1]);
  for (let x = 0; x < W; x++) { p.set(x, 0, 1, STONE[1]); p.set(x, 1, 1, PLASTER[3]); p.set(x, 2, 1, STONE[2]); p.set(x, 3, 1, x % 3 === 0 ? STONE[0] : PLASTER[1]); }
  const band = Math.floor(H * 0.5); for (let x = 0; x < W; x++) { p.set(x, band, 1, PLASTER[3]); p.set(x, band + 1, 1, STONE[1]); }
  // hautes fenêtres sur deux étages, fronton au-dessus, appui de laiton
  const nWin = opts.windows ?? Math.max(1, Math.floor(wTiles / 1.2));
  const floors = [Math.floor(H * 0.12), band + 4];
  for (const fy of floors) for (let i = 0; i < nWin; i++) {
    const cx = Math.floor(((i + 0.5) / nWin) * W) - 3, cy = fy + 2, wh = Math.min(10, Math.floor(H * 0.3));
    if (opts.door && fy !== floors[0] && Math.abs(cx + 3 - W / 2) < 7) continue;
    p.rect(cx - 1, cy - 1, 8, wh + 2, STONE, 3, { cyl: 0 });
    for (let x = -2; x < 9; x++) p.set(cx + x, cy - 2 - (x > 0 && x < 6 ? 1 : 0), 3, PLASTER[3]); // fronton
    const on = opts.lit !== false && r() < (opts.light === 'nacre' ? 0.9 : 0.6);
    const tint = opts.light === 'nacre' ? nacre[Math.floor(r() * 4)] : null;
    for (let y = 0; y < wh; y++) for (let x = 0; x < 6; x++) {
      const bar = x === 2 || y === Math.floor(wh / 2);
      let c = bar ? STONE[1] : hex(0x2a3442);
      if (on && !bar) c = tint ? tint : (y < 2 ? hex(0xffe6a8) : hex(0xf2b45a));
      p.set(cx + x, cy + y, 4, c, 0, 0, 1, on && !bar ? 1 : 0);
    }
    for (let x = -1; x < 7; x++) p.set(cx + x, cy + wh + 1, 4, x % 2 ? hex(0xb08a44) : hex(0x6e5428)); // appui de laiton
  }
  if (opts.door) {
    const dx = Math.floor(W / 2) - 4, dy = H - 16;
    p.rect(dx - 2, dy - 2, 12, 18, STONE, 3, { cyl: 0 });
    p.rect(dx, dy, 8, 15, ramp(0x260d16, 0x461824, 0x6a2534, 0x8e3846), 4, { cyl: 0.5 }); // porte lie-de-vin
    p.px(dx + 6, dy + 8, hex(0xdcc078), 5);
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
const CANOPY = [ramp(0x2a1a14, 0x55301c, 0x8a4a22, 0xc0742e, 0xe4a448), ramp(0x2e2614, 0x5a4a1e, 0x8a7228, 0xbc9a34, 0xe0c45a), ramp(0x26101a, 0x481c26, 0x702a32, 0x9a4436, 0xc4683e)]; // automne : rouille, ocre, lie-de-vin
const BARK = ramp(0x1e140e, 0x3a2618, 0x5a3c24, 0x7a5434);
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
