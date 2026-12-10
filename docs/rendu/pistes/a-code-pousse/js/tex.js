// Textures procédurales : 64 pixels par mètre partout, filtrées (pas de gros pixels), avec relief (normal map).
// Chaque matière = une carte de hauteur + une couleur par pixel ; la normal map et un léger relief cuit en sortent.
import * as THREE from 'three';
import { mulberry, fbm, vnoise, hash2, clamp, sstep, lerp, hex3, mix3 } from './rng.js';

export const PXM = 64;

class Field {
  constructor(S) { this.S = S; this.h = new Float32Array(S * S); this.c = new Float32Array(S * S * 3); }
  put(x, y, h, col) { const i = y * this.S + x; this.h[i] = h; this.c[i * 3] = col[0]; this.c[i * 3 + 1] = col[1]; this.c[i * 3 + 2] = col[2]; }
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function texOf(cv, srgb, repeat = true) {
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  return t;
}
function finish(F, o = {}) {
  const S = F.S, bump = o.bump ?? 3, relief = o.relief ?? 0.3;
  const ca = canvas(S, S), cn = canvas(S, S);
  const xa = ca.getContext('2d'), xn = cn.getContext('2d');
  const ia = xa.createImageData(S, S), inn = xn.createImageData(S, S);
  const H = F.h, C = F.c;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, xl = (x + S - 1) % S, xr = (x + 1) % S, yu = (y + S - 1) % S, yd = (y + 1) % S;
    let nx = -(H[y * S + xr] - H[y * S + xl]) * bump, ny = -(H[yu * S + x] - H[yd * S + x]) * bump;
    const l = Math.hypot(nx, ny, 1); nx /= l; ny /= l; const nz = 1 / l;
    const lit = 1 + relief * (-nx * 0.55 + ny * 0.85);
    ia.data[i * 4] = clamp(C[i * 3] * lit, 0, 255); ia.data[i * 4 + 1] = clamp(C[i * 3 + 1] * lit, 0, 255); ia.data[i * 4 + 2] = clamp(C[i * 3 + 2] * lit, 0, 255); ia.data[i * 4 + 3] = 255;
    inn.data[i * 4] = (nx * 0.5 + 0.5) * 255; inn.data[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; inn.data[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; inn.data[i * 4 + 3] = 255;
  }
  xa.putImageData(ia, 0, 0); xn.putImageData(inn, 0, 0);
  return { map: texOf(ca, true), normalMap: texOf(cn, false), meters: S / PXM, canvas: ca };
}

// ---- maçonnerie : assises de hauteurs inégales, pierres de largeurs inégales, joints, mousse, coulures -----------
function masonry(o) {
  const S = o.S, r = mulberry(o.seed), F = new Field(S);
  const cols = o.cols.map(hex3), mortar = hex3(o.mortar), mossC = hex3(o.mossCol ?? 0x4d5230), litter = (o.litter || []).map(hex3);
  const rows = []; let y = 0;
  while (y < S) {
    let h = Math.round(lerp(o.hmin, o.hmax, r())); if (S - y - h < o.hmin) h = S - y;
    const off = Math.floor(r() * o.wmax), st = []; let x = 0;
    while (x < S) { let w = Math.round(lerp(o.wmin, o.wmax, r())); if (S - x - w < o.wmin) w = S - x; st.push({ x0: x, x1: x + w, t: r(), k: Math.floor(r() * cols.length), l: r(), dx: r() - 0.5, dy: r() - 0.5 }); x += w; }
    const lut = new Uint16Array(S); st.forEach((s, i) => { for (let q = s.x0; q < s.x1; q++) lut[q] = i; });
    rows.push({ y0: y, y1: y + h, off, st, lut }); y += h;
  }
  const rowLut = new Uint16Array(S); rows.forEach((R, i) => { for (let q = R.y0; q < R.y1; q++) rowLut[q] = i; });
  const vT = o.varTone ?? 0.16, tilt = o.tilt ?? 0.12, rough = o.rough ?? 0.25, moss = o.moss ?? 0.5, mossT = o.mossT ?? 0.52;
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const R = rows[rowLut[py]], xx = (px - R.off + S) % S, s = R.st[R.lut[xx]];
    const hw = (s.x1 - s.x0) / 2, hh = (R.y1 - R.y0) / 2, lx = xx + 0.5 - s.x0 - hw, ly = py + 0.5 - R.y0 - hh;
    const rc = Math.min(o.rc, hw, hh), qx = Math.abs(lx) - (hw - rc), qy = Math.abs(ly) - (hh - rc);
    const dIn = rc - (Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0));
    const u = px / S, v = py / S;
    const n1 = fbm(u, v, S / 6, 3, o.seed + 1), n2 = fbm(u, v, S / 40, 3, o.seed + 2), n3 = fbm(u, v, 5, 3, o.seed + 3);
    const d = dIn + (n1 - 0.5) * o.wob - o.gap / 2;
    const m = sstep(0, o.bevel, d);
    const dome = o.dome ? (1 - (lx * lx / (hw * hw) + ly * ly / (hh * hh)) * 0.5) * o.dome : 0;
    const h = m * (0.5 + 0.22 * s.l + dome + (n1 - 0.5) * rough + (lx / hw * s.dx + ly / hh * s.dy) * tilt) + (1 - m) * 0.1 * n1;
    const tone = lerp(1 - vT, 1 + vT, s.t) * (0.84 + 0.32 * n1) * (0.9 + 0.2 * n2);
    let col = [cols[s.k][0] * tone, cols[s.k][1] * tone, cols[s.k][2] * tone];
    const ed = sstep(0, o.bevel * 2.2, d); col = mix3([col[0] * 0.72, col[1] * 0.72, col[2] * 0.74], col, ed);
    const mk = 0.7 + 0.6 * n1; col = mix3([mortar[0] * mk, mortar[1] * mk, mortar[2] * mk], col, m);
    const mo = sstep(mossT, mossT + 0.14, n3 * 0.65 + n2 * 0.35) * (1 - 0.7 * ed) * moss;
    col = mix3(col, [mossC[0] * mk, mossC[1] * mk, mossC[2] * mk], mo);
    if (o.stain) { const st = vnoise(u * Math.round(S / 10), v * 3, Math.round(S / 10), o.seed + 9, 3); col = col.map(c => c * (1 - o.stain * sstep(0.55, 0.9, st))); }
    if (litter.length) { // feuilles mortes et brindilles collées au sol
      const cx = Math.floor(px / 5), cy = Math.floor(py / 5), hq = hash2(cx, cy, o.seed + 30);
      if (hq > 1 - (o.litterAmt ?? 0.05) * (0.4 + 1.6 * n3)) {
        const ox = hash2(cx, cy, o.seed + 31) * 3, oy = hash2(cx, cy, o.seed + 32) * 3, ddx = px - cx * 5 - ox, ddy = py - cy * 5 - oy;
        const ang = hash2(cx, cy, o.seed + 33) * 3.14, a = ddx * Math.cos(ang) + ddy * Math.sin(ang), b = -ddx * Math.sin(ang) + ddy * Math.cos(ang);
        if (a * a / 5.5 + b * b / 1.6 < 1) { const lc = litter[Math.floor(hash2(cx, cy, o.seed + 34) * litter.length)]; col = mix3(col, lc, 0.85); }
      }
    }
    F.put(px, py, h, col);
  }
  return finish(F, { bump: o.bump ?? 3.2, relief: o.relief ?? 0.32 });
}

function slate(S, seed, pal) {
  const F = new Field(S), cols = pal.map(hex3), NR = Math.round(S / 10.6), NC = Math.round(S / 15), rh = S / NR, cw = S / NC;
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const row = Math.floor(py / rh), fy = py / rh - row;
    const xo = px / cw + (row % 2) * 0.5 + hash2(row, 7, seed) * 0.3, col0 = Math.floor(xo), fx = xo - col0, ci = ((col0 % NC) + NC) % NC;
    const id = hash2(ci, row, seed), id2 = hash2(ci, row, seed + 5);
    const u = px / S, v = py / S, n1 = fbm(u, v, S / 5, 3, seed + 1), n3 = fbm(u, v, 6, 3, seed + 3);
    const edge = 1 - id2 * 0.16; // bord bas irrégulier
    const joint = Math.abs(fx - 0.5) > 0.47 ? 0 : 1;
    const broken = id > 0.965 ? 0.45 : 1;
    let h = (0.25 + 0.6 * Math.min(fy / edge, 1)) * joint * broken + (n1 - 0.5) * 0.12; if (fy > edge) h = 0.12;
    const tone = (0.8 + 0.4 * id) * (0.88 + 0.24 * n1) * lerp(0.6, 1, sstep(0, 0.35, fy)) * (fy > edge ? 0.55 : 1) * (joint ? 1 : 0.6) * broken;
    const b = cols[Math.floor(id2 * cols.length)];
    let c = [b[0] * tone, b[1] * tone, b[2] * tone];
    const li = sstep(0.6, 0.72, n3) * 0.55; c = mix3(c, [112 * (0.7 + 0.6 * n1), 108 * (0.7 + 0.6 * n1), 62], li * (0.4 + 0.6 * id));
    F.put(px, py, h, c);
  }
  return finish(F, { bump: 3.5, relief: 0.4 });
}

function plaster(S, seed, base, under) {
  const F = new Field(S), b = hex3(base), un = hex3(under);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const u = px / S, v = py / S, n1 = fbm(u, v, S / 5, 3, seed + 1), n2 = fbm(u, v, S / 36, 4, seed + 2), n3 = fbm(u, v, 4, 4, seed + 3);
    let t = (0.86 + 0.2 * n3) * (0.92 + 0.16 * n1) * (0.94 + 0.12 * n2);
    let c = [b[0] * t, b[1] * t, b[2] * t], h = 0.5 + n1 * 0.12 + n2 * 0.1;
    const crack = Math.abs(fbm(u, v, 7, 4, seed + 8) - 0.5); if (crack < 0.0035) { c = c.map(q => q * 0.7); h -= 0.2; }
    const pa = sstep(0.69, 0.72, n3 * 0.7 + n2 * 0.3); if (pa > 0) { const k = 0.75 + 0.5 * n1; c = mix3(c, [un[0] * k, un[1] * k, un[2] * k], pa); h -= 0.25 * pa; }
    const st = vnoise(u * Math.round(S / 12), v * 3, Math.round(S / 12), seed + 9, 3); c = c.map(q => q * (1 - 0.22 * sstep(0.5, 0.9, st)));
    F.put(px, py, h, c);
  }
  return finish(F, { bump: 2.2, relief: 0.2 });
}

function wood(S, seed, base, plank = 0) {
  const F = new Field(S), b = hex3(base);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const u = px / S, v = py / S;
    const pid = plank ? Math.floor(py / plank) : 0, fy = plank ? py / plank - pid : 0.5, pt = plank ? hash2(pid, 3, seed) : 0.5;
    const g = vnoise(u * Math.round(S / 48) + pt * 9, v * Math.round(S / 2.2), 4096, seed + 1, Math.round(S / 2.2)), g2 = vnoise(u * Math.round(S / 14), v * (S / 4), Math.round(S / 14), seed + 2, S / 4), n1 = fbm(u, v, S / 4, 2, seed + 4);
    let t = (0.72 + 0.4 * g) * (0.9 + 0.2 * g2) * (0.92 + 0.16 * n1) * (0.85 + 0.3 * pt);
    let h = 0.5 + (g - 0.5) * 0.35 + (g2 - 0.5) * 0.2;
    if (plank) { const e = Math.min(fy, 1 - fy) * plank; if (e < 1.2) { t *= 0.45; h -= 0.4; } else if (e < 2.4) t *= 0.85; const nail = (px + pid * 37) % 64; if (nail < 2 && Math.abs(fy - 0.5) < 0.12) t *= 0.4; }
    F.put(px, py, h, [b[0] * t, b[1] * t, b[2] * t]);
  }
  return finish(F, { bump: 2.5, relief: 0.3 });
}

function ground(S, seed, pal, o = {}) {
  const F = new Field(S), cols = pal.map(hex3), lit = (o.litter || []).map(hex3);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const u = px / S, v = py / S, n1 = fbm(u, v, S / 4, 3, seed + 1), n2 = fbm(u, v, S / 28, 4, seed + 2), n3 = fbm(u, v, 5, 4, seed + 3);
    let c = mix3(cols[0], cols[1], sstep(0.3, 0.7, n3)); c = mix3(c, cols[2] || cols[1], sstep(0.45, 0.8, n2) * 0.7);
    const t = 0.8 + 0.4 * n1; c = c.map(q => q * t); let h = n2 * 0.5 + n1 * 0.3;
    const cx = Math.floor(px / 7), cy = Math.floor(py / 7), hq = hash2(cx, cy, seed + 20);
    if (hq > 0.86) { const ox = 1.5 + hash2(cx, cy, seed + 21) * 4, oy = 1.5 + hash2(cx, cy, seed + 22) * 4, rr = 0.8 + hash2(cx, cy, seed + 23) * 1.8, dd = Math.hypot(px - cx * 7 - ox, py - cy * 7 - oy); if (dd < rr) { const k = 1.15 + 0.5 * hq - dd / rr * 0.4; c = [118 * k * 0.8, 110 * k * 0.8, 98 * k * 0.8]; h += 0.4 * (1 - dd / rr); } }
    if (lit.length) { const lx = Math.floor(px / 5), ly = Math.floor(py / 5), hl = hash2(lx, ly, seed + 30); if (hl > 1 - (o.litterAmt ?? 0.1) * (0.3 + 1.7 * n3)) { const ox = hash2(lx, ly, seed + 31) * 3, oy = hash2(lx, ly, seed + 32) * 3, ddx = px - lx * 5 - ox, ddy = py - ly * 5 - oy, ang = hash2(lx, ly, seed + 33) * 3.14, a = ddx * Math.cos(ang) + ddy * Math.sin(ang), b = -ddx * Math.sin(ang) + ddy * Math.cos(ang); if (a * a / 5.5 + b * b / 1.6 < 1) { c = mix3(c, lit[Math.floor(hash2(lx, ly, seed + 34) * lit.length)], 0.9); h += 0.15; } } }
    F.put(px, py, h, c);
  }
  return finish(F, { bump: 2.5, relief: 0.3 });
}

function plain(S, seed, base, v = 0.2, bump = 1.5) {
  const F = new Field(S), b = hex3(base);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const u = px / S, w = py / S, n1 = fbm(u, w, S / 4, 3, seed + 1), n2 = fbm(u, w, 6, 4, seed + 2), t = (1 - v + 2 * v * n2) * (0.92 + 0.16 * n1);
    F.put(px, py, n1 * 0.4 + n2 * 0.4, [b[0] * t, b[1] * t, b[2] * t]);
  }
  return finish(F, { bump, relief: 0.2 });
}

// ---- fenêtres : atlas 4 variantes (couleur + émissif) -----------------------------------------------------------
function windows() {
  const W = 64, Hh = 96, N = 6, ca = canvas(W * N, Hh), ce = canvas(W * N, Hh), a = ca.getContext('2d'), e = ce.getContext('2d');
  e.fillStyle = '#000'; e.fillRect(0, 0, W * N, Hh);
  const r = mulberry(77);
  for (let i = 0; i < N; i++) {
    const x0 = i * W, lit = i < 4;
    a.fillStyle = '#1b1612'; a.fillRect(x0, 0, W, Hh);
    const gx = x0 + 5, gy = 5, gw = W - 10, gh = Hh - 10;
    if (lit) {
      const warm = [['#ffe8b4', '#eeb060', '#96562a'], ['#ffdc9c', '#e09c50', '#74442a'], ['#fff2d2', '#f0c078', '#a06a38'], ['#f6d2a0', '#c88a50', '#644028']][i];
      for (const [cx, k] of [[a, 0.55], [e, 1]]) {
        const g = cx.createRadialGradient(x0 + W * (0.4 + 0.2 * r()), Hh * 0.62, 3, x0 + W / 2, Hh * 0.55, Hh * 0.62);
        g.addColorStop(0, warm[0]); g.addColorStop(0.5, warm[1]); g.addColorStop(1, warm[2]);
        cx.globalAlpha = 1; cx.fillStyle = '#1a0e08'; cx.fillRect(gx, gy, gw, gh); cx.globalAlpha = [1, 0.62, 0.85, 0.45][i]; cx.fillStyle = g; cx.fillRect(gx, gy, gw, gh); cx.globalAlpha = 1;
        // rideaux, silhouettes d'objets : la fenêtre n'est pas un rectangle uni
        cx.fillStyle = cx === a ? 'rgba(70,30,14,.75)' : 'rgba(40,14,4,.72)';
        if (i % 2 === 0) { cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx + gw * 0.42, gy); cx.quadraticCurveTo(gx + gw * 0.2, gy + gh * 0.5, gx, gy + gh * 0.8); cx.fill(); cx.beginPath(); cx.moveTo(gx + gw, gy); cx.lineTo(gx + gw * 0.58, gy); cx.quadraticCurveTo(gx + gw * 0.8, gy + gh * 0.5, gx + gw, gy + gh * 0.8); cx.fill(); }
        else { cx.fillRect(gx, gy, gw, gh * 0.22); cx.fillRect(gx + gw * 0.55, gy + gh * 0.72, gw * 0.3, gh * 0.28); cx.beginPath(); cx.arc(gx + gw * 0.3, gy + gh * 0.86, 6, 0, 7); cx.fill(); }
      }
    } else {
      const g = a.createLinearGradient(x0, 0, x0 + W, Hh); g.addColorStop(0, '#2a323c'); g.addColorStop(0.5, '#47525e'); g.addColorStop(0.52, '#2c343e'); g.addColorStop(1, '#1c2128');
      a.fillStyle = g; a.fillRect(gx, gy, gw, gh);
      e.fillStyle = '#0a0d12'; e.fillRect(gx, gy, gw, gh);
    }
    // petits bois (croisillons) : 3 colonnes x 4 rangées de carreaux
    for (const cx of [a, e]) {
      cx.fillStyle = cx === a ? '#241b14' : '#000';
      for (let k = 1; k < 3; k++) cx.fillRect(Math.round(gx + (gw * k) / 3) - 1, gy, 2, gh);
      for (let k = 1; k < 4; k++) cx.fillRect(gx, Math.round(gy + (gh * k) / 4) - 1, gw, 2);
      cx.fillRect(x0 + W / 2 - 2, gy, 3, gh);
      cx.strokeStyle = cx === a ? '#3a2c20' : '#000'; cx.lineWidth = 2; cx.strokeRect(gx - 1, gy - 1, gw + 2, gh + 2);
    }
  }
  const map = texOf(ca, true, false), em = texOf(ce, true, false);
  return { map, em, N };
}
function door() {
  const W = 64, Hh = 128, c = canvas(W * 2, Hh), x = c.getContext('2d'), r = mulberry(5);
  for (let k = 0; k < 2; k++) {
    const x0 = k * W;
    for (let i = 0; i < 6; i++) { const v = 0.8 + r() * 0.35; x.fillStyle = k ? `rgb(${52 * v},${60 * v},${50 * v})` : `rgb(${74 * v},${48 * v},${30 * v})`; x.fillRect(x0 + i * 11 - 1, 0, 11, Hh); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(x0 + i * 11 - 1, 0, 1, Hh); }
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,220,170'},${r() * 0.1})`; x.fillRect(x0 + r() * W, r() * Hh, 1, 3 + r() * 14); }
    x.fillStyle = '#17161a'; for (const y of [16, 62, 108]) { x.fillRect(x0 + 2, y, W - 12, 5); for (let i = 0; i < 6; i++) { x.fillStyle = '#4a4a52'; x.fillRect(x0 + 5 + i * 8, y + 1, 2, 2); x.fillStyle = '#17161a'; } }
    x.fillStyle = '#8a7340'; x.beginPath(); x.arc(x0 + W - 12, 70, 3, 0, 7); x.fill(); x.fillStyle = '#2a2018'; x.fillRect(x0 + W - 13, 74, 2, 6);
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(x0, 0, W, 3); x.fillRect(x0, 0, 2, Hh); x.fillRect(x0 + W - 2, 0, 2, Hh);
  }
  return texOf(c, true, false);
}

// ---- feuillages : cartes de feuilles (alpha), 4 cases de 128 px ---------------------------------------------------
function leaves() {
  const C = 128, c = canvas(C * 4, C), x = c.getContext('2d'), r = mulberry(31);
  const pals = [
    ['#56280f', '#7c3a14', '#9c4e1a', '#b86a24', '#c88a38', '#6a3014', '#8e4218'],        // roux (vigne, arbre)
    ['#5e481a', '#84641f', '#a8872c', '#c4a240', '#a47a2a', '#6e521c', '#967026'],        // jaune d'or terni
    ['#421a12', '#682016', '#8a2a1a', '#a84026', '#762418', '#521c14', '#983420'],        // rouge vigne vierge
    ['#4a2412', '#76591f', '#8c461c', '#55522a', '#5a4a22', '#74602c', '#93702c'],        // litière : feuilles éparses
  ];
  for (let k = 0; k < 4; k++) {
    const pal = pals[k], n = k === 2 ? 300 : k === 3 ? 46 : 420;
    const L = [];
    for (let i = 0; i < n; i++) { const a = r() * 6.283, rad = Math.pow(r(), k === 3 ? 0.5 : 0.65) * (C * 0.46); L.push({ x: C / 2 + Math.cos(a) * rad * (k === 2 ? 0.75 : 1), y: C / 2 + Math.sin(a) * rad, a: r() * 3.14, s: (k === 3 ? 3.2 : 2.6) + r() * 3.2, c: 0 }); }
    L.forEach((l, i) => { const depth = i / n; l.c = pal[Math.min(pal.length - 1, Math.floor((depth * 0.75 + r() * 0.5) * 4.6))]; });
    // brindilles
    x.strokeStyle = '#2a1a12'; x.lineWidth = 1.5;
    for (let i = 0; i < (k === 3 ? 0 : 9); i++) { x.beginPath(); x.moveTo(k * C + C / 2, C / 2 + 10); const a = r() * 6.283; x.quadraticCurveTo(k * C + C / 2 + Math.cos(a) * 20, C / 2 + Math.sin(a) * 20, k * C + C / 2 + Math.cos(a + 0.4) * 50, C / 2 + Math.sin(a + 0.4) * 50); x.stroke(); }
    for (const l of L) {
      x.save(); x.translate(k * C + l.x, l.y); x.rotate(l.a);
      x.fillStyle = 'rgba(20,10,8,.55)'; x.beginPath(); x.ellipse(0.8, 1.2, l.s, l.s * 0.55, 0, 0, 7); x.fill();
      x.fillStyle = l.c; x.beginPath(); x.moveTo(-l.s, 0); x.quadraticCurveTo(0, -l.s * 0.75, l.s, 0); x.quadraticCurveTo(0, l.s * 0.75, -l.s, 0); x.fill();
      x.strokeStyle = 'rgba(255,225,150,.28)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(-l.s * 0.8, 0); x.lineTo(l.s * 0.8, 0); x.stroke();
      x.restore();
    }
  }
  // seuil alpha net
  const im = x.getImageData(0, 0, C * 4, C); for (let i = 3; i < im.data.length; i += 4) im.data[i] = im.data[i] > 110 ? 255 : 0; x.putImageData(im, 0, 0);
  const t = texOf(c, true, false); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}
function glow() {
  const c = canvas(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,.55)'); g.addColorStop(0.4, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); return texOf(c, true, false);
}
function noiseTex() {
  const S = 256, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) { const i = (py * S + px) * 4, u = px / S, v = py / S; im.data[i] = fbm(u, v, 4, 5, 3) * 255; im.data[i + 1] = fbm(u, v, 8, 4, 9) * 255; im.data[i + 2] = fbm(u, v, 16, 3, 5) * 255; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); const t = texOf(c, false); return t;
}

const LITTER = [0x9a4a1c, 0xb8662a, 0x7a3418, 0xc08a34, 0x5e3a1c];
export function makeMaterials() {
  const M = {};
  const std = (name, T, o = {}) => { const m = new THREE.MeshStandardMaterial({ map: T.map, normalMap: T.normalMap, vertexColors: true, roughness: o.rough ?? 0.92, metalness: o.metal ?? 0, color: o.color ?? 0xffffff, side: o.side ?? THREE.FrontSide }); m.normalScale.set(o.ns ?? 1, o.ns ?? 1); m.userData.m = T.meters; m.shadowSide = THREE.DoubleSide; M[name] = m; return m; };
  // pierre de taille des maisons (blocs moyens, gris chaud)
  const ashlar = masonry({ S: 512, seed: 11, hmin: 15, hmax: 24, wmin: 22, wmax: 52, gap: 2.2, bevel: 2.6, rc: 3, wob: 1.6, cols: [0x857b6c, 0x7a7264, 0x8f8676, 0x6f6a62, 0x94866e], mortar: 0x3f3a33, moss: 0.35, stain: 0.25, mossT: 0.56 });
  std('ashlar', ashlar);
  // moellons des murs de soutènement (petits, sombres, moussus)
  const rubble = masonry({ S: 512, seed: 23, hmin: 10, hmax: 19, wmin: 13, wmax: 36, gap: 2.6, bevel: 3.2, rc: 5, wob: 2.6, cols: [0x6a655c, 0x5c5850, 0x77705f, 0x55524e, 0x7d735f, 0x62604f], mortar: 0x2e2b27, moss: 0.75, mossT: 0.47, stain: 0.3, rough: 0.4, tilt: 0.25, bump: 4 });
  std('rubble', rubble);
  // pavés ronds de la place
  const cobble = masonry({ S: 512, seed: 37, hmin: 9, hmax: 13, wmin: 9, wmax: 16, gap: 2.4, bevel: 3.4, rc: 5, wob: 1.8, dome: 0.35, cols: [0xb0a288, 0x9e937c, 0xbaa98a, 0x928876, 0xc4b28e, 0xa2957a, 0x8c8880], mortar: 0x6e604a, moss: 0.4, mossT: 0.5, mossCol: 0x4a4426, rough: 0.3, tilt: 0.3, litter: LITTER, litterAmt: 0.012, bump: 3.0, varTone: 0.2 });
  std('cobble', cobble, { rough: 0.8 });
  // dalles de la terrasse et des marches
  const flag = masonry({ S: 512, seed: 41, hmin: 28, hmax: 46, wmin: 34, wmax: 72, gap: 2.2, bevel: 2.4, rc: 3, wob: 2.2, cols: [0x8a8172, 0x7d766a, 0x93897a, 0x757068], mortar: 0x3a352d, moss: 0.5, mossT: 0.5, rough: 0.3, tilt: 0.08, litter: LITTER, litterAmt: 0.01 });
  std('flag', flag, { rough: 0.85 });
  const brick = masonry({ S: 256, seed: 53, hmin: 5, hmax: 5, wmin: 13, wmax: 15, gap: 1.4, bevel: 1.2, rc: 1, wob: 0.8, cols: [0x7a4436, 0x6a3a30, 0x86503c, 0x5e3630, 0x744a3e], mortar: 0x4a433c, moss: 0.25, stain: 0.3, varTone: 0.2 });
  std('brick', brick);
  std('trim', plain(256, 61, 0x8a8170, 0.2, 2.4));            // pierre taillée lisse : encadrements, corniches, chaperons
  std('trimDark', plain(256, 62, 0x6b665d, 0.16, 2));
  const pl = plaster(512, 71, 0xb6a888, 0x6a5444);
  std('plaster', pl); std('plaster2', pl, { color: 0xd9b7a2 }); std('plaster3', pl, { color: 0xb8c0b4 });
  std('wood', wood(256, 81, 0x4a3526), { ns: 0.8 });          // colombages, poutres
  const planks = wood(256, 83, 0x7a5a3c, 16);
  std('planks', planks); std('planksDark', planks, { color: 0x8a7a70 }); std('planksGreen', planks, { color: 0x7f9a84 }); std('planksRed', planks, { color: 0xb07060 });
  const sl = slate(512, 91, [0x505a66, 0x464f5a, 0x5c6672, 0x4a525c, 0x605f68, 0x545c5e]);
  std('slate', sl, { color: 0xf2eeea, rough: 0.7 }); std('slate2', sl, { color: 0xc6b6a8, rough: 0.75 });
  std('dirt', ground(512, 101, [0x6a573c, 0x54452f, 0x7a6848], { litter: LITTER, litterAmt: 0.16 }));
  std('iron', plain(64, 111, 0x26262b, 0.2, 1), { rough: 0.55, metal: 0.6 });
  std('brass', plain(128, 113, 0x9a8240, 0.3, 1), { rough: 0.5, metal: 0.7 });
  std('lead', plain(64, 115, 0x565c64, 0.2, 1), { rough: 0.6, metal: 0.3 });
  std('terra', plain(64, 117, 0x9a5a3c, 0.2, 1));
  std('cloth', plain(128, 119, 0x5e2422, 0.22, 1.5), { side: THREE.DoubleSide });
  std('cloth2', plain(128, 120, 0x6e6654, 0.22, 1.5), { side: THREE.DoubleSide });
  const win = windows();
  M.glass = new THREE.MeshStandardMaterial({ map: win.map, emissiveMap: win.em, emissive: 0xffffff, emissiveIntensity: 1.1, roughness: 0.35, vertexColors: true }); M.glass.userData.m = 1; M.glass.userData.N = win.N;
  M.door = new THREE.MeshStandardMaterial({ map: door(), roughness: 0.9, vertexColors: true }); M.door.userData.m = 1;
  M.leaf = new THREE.MeshStandardMaterial({ color: 0xd6c6ae, map: leaves(), alphaTest: 0.5, side: THREE.FrontSide, roughness: 1, vertexColors: true }); M.leaf.userData.m = 1; M.leaf.shadowSide = THREE.DoubleSide;
  M.lampGlass = new THREE.MeshStandardMaterial({ color: 0x3a2a14, emissive: 0xffc070, emissiveIntensity: 5, vertexColors: true }); M.lampGlass.userData.m = 1;
  const ex = { glow: glow(), noise: noiseTex(), leafTex: M.leaf.map };
  // ombres de contact peintes (bandes au pied des murs, ronds sous les objets) : ancrent tout au sol pour presque rien
  { const c = canvas(64, 64), x = c.getContext('2d'), g = x.createLinearGradient(0, 64, 0, 0); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(0.35, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    M.ao = new THREE.MeshBasicMaterial({ map: texOf(c, true, false), transparent: true, depthWrite: false, color: 0x0c0a10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); M.ao.userData.m = 1; }
  { const c = canvas(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(0.6, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    M.blob = new THREE.MeshBasicMaterial({ map: texOf(c, true, false), transparent: true, depthWrite: false, color: 0x0c0a10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); M.blob.userData.m = 1; ex.blobTex = M.blob.map; }
  return { M, ex };
}
