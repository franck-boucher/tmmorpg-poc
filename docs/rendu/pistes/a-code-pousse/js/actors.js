// Personnages peints par le code, méthode pixelcore : chaque partie = une FORME + un RELIEF (normale par pixel)
// + une MATIÈRE (rampe du sombre au clair). Toile 64 x 84, personnage d'environ 70 px de haut (4 têtes).
// Sortie : couleur + normal map + émissif, pour que la lumière du décor éclaire vraiment le sprite.
import { Painter, ramp, hex, KEY, INK } from './painter.js';

export const SW = 64, SH = 84, GY = 80, UP = 4; // UP : agrandissement net des textures (pixels carrés, bords propres)

class P2 extends Painter {
  // membre : capsule de A à B, largeur w0 -> w1, ombrée comme un cylindre
  limb(x0, y0, x1, y1, w0, w1, rmp, z = 0, o = {}) {
    const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 1, L = Math.sqrt(L2), px = -dy / L, py = dx / L, m = Math.max(w0, w1) / 2 + 1;
    for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.ceil(Math.max(y0, y1) + m); y++)
      for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.ceil(Math.max(x0, x1) + m); x++) {
        let t = ((x + 0.5 - x0) * dx + (y + 0.5 - y0) * dy) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const cx = x0 + dx * t, cy = y0 + dy * t, ex = x + 0.5 - cx, ey = y + 0.5 - cy, d = Math.hypot(ex, ey), hw = (w0 + (w1 - w0) * t) / 2;
        if (d > hw) continue;
        const s = (ex * px + ey * py) / hw, a = Math.max(-1, Math.min(1, s)) * 0.85, nz = Math.sqrt(1 - a * a), nx = px * a, ny = -py * a, l = Math.hypot(nx, ny, nz);
        this.set(x, y, z + nz * 0.01, this.shade(x, y, [nx / l, ny / l, nz / l], rmp, o.bias ?? 0, o.dither), nx / l, ny / l, nz / l, o.em || 0);
      }
  }
  mul(x, y, k) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (this.c[i]) this.c[i] = this.c[i].map(v => Math.max(0, Math.min(255, v * k))); }
  fold(x0, y0, x1, y1, k = 0.78) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) this.mul(Math.round(x0 + ((x1 - x0) * i) / (n || 1)), Math.round(y0 + ((y1 - y0) * i) / (n || 1)), k); }
  dot(x, y, col, em = 0) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (!this.c[i]) return; this.c[i] = col; this.e[i] = em; }
  // lumière de bord : arêtes tournées vers la lumière éclaircies, arêtes opposées assombries
  rim(a = 1.16, d = 0.8) {
    const { w, h, c } = this, op = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!c[i] || this.e[i] > 0) continue; const E = (X, Y) => X < 0 || Y < 0 || X >= w || Y >= h || !c[Y * w + X]; if (E(x - 1, y) || E(x, y - 1)) op.push([x, y, a]); else if (E(x + 1, y) || E(x, y + 1)) op.push([x, y, d]); }
    for (const [x, y, k] of op) this.mul(x, y, k);
  }
}

// ---- rampes (matières) : tons moyens et un peu éteints, pour que le sprite ne soit jamais plus clair que le décor ----
const SKIN = ramp(0x4a2a26, 0x7d4c3c, 0xa87458, 0xc99878, 0xe0b898);
const SKIN_D = ramp(0x35201e, 0x5c382c, 0x83553f, 0xa87656, 0xc29470);
const PALE = ramp(0x33373f, 0x596069, 0x818890, 0xa4aaac, 0xc2c6c2);      // peau d'Oublié : gris cendre
const PALE2 = ramp(0x383640, 0x5e5a66, 0x878290, 0xaaa5ae, 0xc8c4c6);
const STEEL = ramp(0x1c1f29, 0x353a49, 0x555c6e, 0x7c8598, 0xa8b1bf);
const DSTEEL = ramp(0x14161d, 0x262a36, 0x3c4252, 0x596173, 0x808a9a);     // acier sombre du chevalier
const BRONZE = ramp(0x33200f, 0x5e4019, 0x8c6626, 0xb89040, 0xdcbc6e);
const GOLD = ramp(0x4a3010, 0x7e5a18, 0xb0882c, 0xd8b450, 0xf0d888);
const TEAL = ramp(0x10242a, 0x1c3d44, 0x2c5a5e, 0x457c7a, 0x6a9e94);
const CRIM = ramp(0x260a12, 0x4a1220, 0x741c2a, 0x9c2c32, 0xbe4a42);
const LEATH = ramp(0x221510, 0x3e281c, 0x5e3e28, 0x80583a, 0xa07850);
const LEATH_D = ramp(0x17100e, 0x2a1c17, 0x402c22, 0x584032, 0x705646);
const GREEN = ramp(0x121f18, 0x203626, 0x345034, 0x4e6e44, 0x6e8c58);
const INDIGO = ramp(0x12121f, 0x20223a, 0x323558, 0x484e78, 0x6670a0);
const OCHRE = ramp(0x3a2610, 0x66461a, 0x946a26, 0xbc9240, 0xd8b868);
const LINEN = ramp(0x3e3830, 0x6a6052, 0x968a76, 0xbcb09a, 0xd8cfba);
const ROSE = ramp(0x2e1a20, 0x532e36, 0x7c4a50, 0xa26a6a, 0xc08e88);
const RAG = ramp(0x1e1a18, 0x383028, 0x54483a, 0x70624e, 0x8a7c64);
const RAG2 = ramp(0x1a1c20, 0x2e3238, 0x464b50, 0x60666a, 0x7c8284);
const HAIR_AUB = ramp(0x2a100c, 0x521e12, 0x7e3418, 0xa85024, 0xc87438);
const HAIR_DK = ramp(0x120e12, 0x241a20, 0x3a2a30, 0x544044);
const HAIR_GREY = ramp(0x2a2a30, 0x4c4c56, 0x74747e, 0x9c9ca4, 0xbebec2);
const HAIR_BL = ramp(0x4a3a1c, 0x7a6230, 0xa88c48, 0xcbb06a, 0xe2cf94);
const WOODR = ramp(0x1e120c, 0x3a2416, 0x5a3a22, 0x7c5632, 0x9a7446);
const WHITE = ramp(0x4a4a50, 0x7c7c80, 0xa8a8a6, 0xcac8c0, 0xe4e0d4);
const SOUV = ramp(0x4aa0b0, 0x8ad8dc, 0xc8f4f0, 0xffffff);                 // lueur de Souvenir : opale froide
const WARM = ramp(0xc86a20, 0xf0a030, 0xffd070, 0xfff0c0);
const EYE = hex(0x18121c), EYEW = hex(0xd8d4cc);

function eye(p, x, y, iris, near = true) {
  p.dot(x, y, EYE); p.dot(x + 1, y, EYE); p.dot(x, y + 1, iris); p.dot(x + 1, y + 1, EYE); p.dot(x, y + 2, iris.map(v => Math.min(255, v * 1.35))); p.dot(x + 1, y + 2, iris);
  if (near) { p.dot(x - 1, y + 1, EYEW); p.dot(x - 1, y + 2, EYEW.map(v => v * 0.82)); }
}

// ---- silhouette commune d'un humain vu de trois quarts, tourné vers la droite -------------------------------------
function human(p, f, d) {
  const b = f === 1 || f === 2 ? 1 : 0, sw = [0, 1, 1, 0][f], cx = d.cx ?? 29, W = d.bulk ?? 0, hy = (d.headY ?? 19) + b, tall = d.tall ?? 0;
  const sk = d.skin || SKIN;
  if (d.back) d.back(p, b, sw, cx);
  // jambes : cuisse, tibia, botte (la jambe du fond est plus sombre)
  if (!d.skirt) {
    for (const [lx, z, bias, st] of [[cx + 5, 1.2, -0.12, d.stance ?? 2], [cx - 4, 2, 0, 0]]) {
      p.limb(lx, 51, lx + st * 0.5, 64, 7.5 + W, 6.5 + W * 0.6, d.pants || LEATH_D, z, { bias });
      p.limb(lx + st * 0.5, 63, lx + st, 73, 6.5 + W * 0.6, 5.5, d.shin || d.pants || LEATH_D, z + 0.1, { bias });
      if (d.knee) p.blob(lx + st * 0.5 + 0.5, 63.5, 3.6, 3.2, d.knee, z + 0.2, { bias });
      p.poly([[lx + st - 3.5, 71], [lx + st + 3, 71], [lx + st + 6.5, 77.5], [lx + st + 6.5, GY], [lx + st - 3.5, GY]], d.boots || LEATH, z + 0.3, { dome: 0.7, bias });
      p.fold(lx + st - 3, 75, lx + st + 3, 75, 0.82);
    }
  }
  // bras du fond
  const aB = d.armB || { el: [cx + 11, 42], ha: [cx + 12, 52] };
  p.limb(cx + 8 + W, 33 + b, aB.el[0], aB.el[1] + b, 6 + W * 0.5, 5.2, d.sleeve || d.top, 1.6, { bias: -0.14 });
  p.limb(aB.el[0], aB.el[1] + b, aB.ha[0], aB.ha[1] + b, 5.2, 4.4, d.fore || d.sleeve || d.top, 1.7, { bias: -0.14 });
  p.blob(aB.ha[0], aB.ha[1] + b, 2.6, 2.6, d.glove || sk, 1.8, { bias: -0.1 });
  // torse
  p.poly([[cx - 9 - W, 31 + b], [cx - 5, 29 + b], [cx + 5, 29 + b], [cx + 9 + W, 31 + b], [cx + 8 + W * 0.6, 44 + b], [cx + 7 + W * 0.4, 53], [cx - 7 - W * 0.4, 53], [cx - 8 - W * 0.6, 44 + b]], d.top, 3, { dome: 0.85 });
  if (d.skirt) { const s = d.skirt; p.poly([[cx - 8 - W, 47 + b], [cx + 8 + W, 47 + b], [cx + (s.w ?? 11) + sw, s.len ?? 78], [cx - (s.w ?? 11) - 1, s.len ?? 78]], s.r, 2.6, { dome: 0.6 }); for (const fx of s.folds || [-6, -1, 4, 8]) p.fold(cx + fx, 54 + b, cx + fx * 1.35 + sw, (s.len ?? 78) - 1, 0.8); if ((s.len ?? 78) < 76) for (const lx of [cx - 4, cx + 4]) { p.limb(lx, (s.len ?? 78) - 3, lx + 1, 73, 5.5, 5, d.pants || LEATH_D, 2, {}); p.poly([[lx - 2.5, 71], [lx + 4, 71], [lx + 7.5, 77.5], [lx + 7.5, GY], [lx - 2.5, GY]], d.boots || LEATH, 2.3, { dome: 0.7 }); } else for (const lx of [cx - 5, cx + 4]) p.poly([[lx - 2, 76], [lx + 4, 76], [lx + 7, 78.5], [lx + 7, GY], [lx - 2, GY]], d.boots || LEATH, 2.3, { dome: 0.7 }); }
  if (d.belt) { p.rect(cx - 8 - W * 0.5, 48 + b, 16 + W, 3, d.belt, 3.4, { cyl: 0.9 }); p.dot(cx + 2, 49 + b, GOLD[3]); p.dot(cx + 3, 49 + b, GOLD[2]); p.dot(cx + 2, 50 + b, GOLD[1]); }
  if (d.chest) d.chest(p, b, cx);
  // cou et tête
  p.rect(cx - 2, 26 + b, 6, 4, sk, 3.5, { bias: -0.18 });
  if (!d.noHead) {
    p.blob(cx + 1, hy, 9, 9.3, sk, 5);
    p.blob(cx - 6.5, hy + 1.5, 1.8, 2.6, sk, 5.05, { bias: -0.12 });                         // oreille
    p.blob(cx + 5, hy + 5.5, 4.4, 3.6, sk, 5.02, { bias: 0.04 });                             // mâchoire
    if (!d.noFace) {
      eye(p, cx + 2, hy, d.iris || hex(0x4a3020)); eye(p, cx + 7, hy, d.iris || hex(0x4a3020), false);
      if (f === 3) for (const ex of [cx + 2, cx + 7]) for (let k = 0; k < 2; k++) { p.dot(ex + k, hy, sk[2]); p.dot(ex + k, hy + 1, sk[0]); p.dot(ex + k, hy + 2, sk[2]); p.dot(cx + 1, hy + 1, sk[2]); p.dot(cx + 1, hy + 2, sk[2]); }
      const br = d.brow || HAIR_DK[1]; p.dot(cx + 1, hy - 2, br); p.dot(cx + 2, hy - 2, br); p.dot(cx + 3, hy - 3, br); p.dot(cx + 7, hy - 3, br); p.dot(cx + 8, hy - 2, br);
      p.dot(cx + 9, hy + 3, sk[1]); p.dot(cx + 9, hy + 2, sk[4]);                              // nez
      p.dot(cx + 5, hy + 6, sk[0]); p.dot(cx + 6, hy + 6, sk[0]); p.dot(cx + 7, hy + 6, sk[1]); // bouche
      p.mul(cx + 2, hy + 4, 1.06); p.mul(cx + 3, hy + 4, 1.06);
    }
  }
  if (d.head) d.head(p, b, f, cx, hy);
  // bras de devant
  const aF = d.armF || { el: [cx - 11, 43], ha: [cx - 9, 53] };
  p.limb(cx - 8 - W, 33 + b, aF.el[0], aF.el[1] + b, 6.6 + W * 0.5, 5.6, d.sleeve || d.top, 7);
  p.limb(aF.el[0], aF.el[1] + b, aF.ha[0], aF.ha[1] + b, 5.6, 4.6, d.fore || d.sleeve || d.top, 7.1);
  p.blob(aF.ha[0], aF.ha[1] + b, 2.8, 2.8, d.glove || sk, 7.2);
  if (d.pauldron) { p.blob(cx - 9 - W, 32 + b, 5.2 + W * 0.4, 4.6, d.pauldron, 7.3); p.blob(cx + 9 + W, 32 + b, 4.4, 4, d.pauldron, 3.3, { bias: -0.1 }); }
  if (d.front) d.front(p, b, f, sw, cx);
}
function hairCap(p, cx, hy, r, o = {}) {
  p.blob(cx - 0.5, hy - 3.5, 10.4, 8.4, r, 6, { clip: (x, y) => y < hy - 3 || x < cx - 3 || (o.fringe && y < hy - 1 && x < cx + 4) });
  for (const [x0, x1] of [[cx - 7, cx - 9], [cx - 3, cx - 4], [cx + 2, cx + 3], [cx + 6, cx + 8]]) p.fold(x0, hy - 11, x1, hy - 4, 0.8);
  for (let x = cx - 5; x < cx + 5; x++) p.mul(x, hy - 9 + ((x * 7) % 2), 1.18);
}
function sword(p, x, y, dx, dy, len, bl, z, em = 0) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, tip = [x + ux * len, y + uy * len];
  p.poly([[x + px * 1.8, y + py * 1.8], [tip[0] - ux * 4 + px * 1.6, tip[1] - uy * 4 + py * 1.6], tip, [tip[0] - ux * 4 - px * 1.6, tip[1] - uy * 4 - py * 1.6], [x - px * 1.8, y - py * 1.8]], bl, z, { dome: 0.5, em, bias: em ? 0.2 : 0.05 });
  for (let i = 2; i < len - 4; i++) p.set(x + ux * i, y + uy * i, z + 0.05, bl[Math.min(bl.length - 1, em ? 3 : 4)], 0, 0, 1, em);
  p.limb(x + px * 4.5, y + py * 4.5, x - px * 4.5, y - py * 4.5, 2.6, 2.6, GOLD, z + 0.1);
  p.limb(x - ux * 1, y - uy * 1, x - ux * 6, y - uy * 6, 2.2, 2.2, LEATH_D, z + 0.05); p.blob(x - ux * 7, y - uy * 7, 1.8, 1.8, GOLD, z + 0.1);
}

const DESIGNS = {
  // GARDIEN : armure cabossée, tabard sarcelle, grand pavois, masse courte
  gardien(p, f) {
    human(p, f, {
      bulk: 2, top: STEEL, sleeve: STEEL, fore: STEEL, glove: LEATH_D, pants: LEATH_D, shin: STEEL, knee: STEEL, boots: STEEL, belt: LEATH, pauldron: STEEL, iris: hex(0x3a5a70), brow: HAIR_DK[2],
      armB: { el: [43, 41], ha: [46, 49] }, armF: { el: [17, 42], ha: [16, 51] },
      back(p, b, sw, cx) { p.poly([[cx - 10, 31 + b], [cx + 8, 31 + b], [cx + 9 + sw, 68], [cx - 14 + sw, 66]], TEAL, 0.2, { dome: 0.5, bias: -0.12 }); p.fold(cx - 7, 36, cx - 9 + sw, 64, 0.8); p.fold(cx + 1, 40, cx + 2 + sw, 66, 0.8); },
      chest(p, b, cx) {
        p.poly([[cx - 5, 30 + b], [cx + 5, 30 + b], [cx + 5, 56], [cx, 59], [cx - 5, 56]], TEAL, 3.5, { dome: 0.5 }); p.fold(cx - 2, 38 + b, cx - 3, 56, 0.84); p.fold(cx + 3, 40 + b, cx + 3, 56, 0.84);
        for (let i = 0; i < 3; i++) { p.dot(cx - 1 + i, 37 + b - Math.abs(i - 1), BRONZE[3]); p.dot(cx - 1 + i, 39 + b - Math.abs(i - 1), BRONZE[2]); }
        for (let x = cx - 9; x <= cx + 9; x++) p.mul(x, 46 + b, 0.8);
        p.dot(cx - 8, 36 + b, STEEL[4]); p.dot(cx + 7, 36 + b, STEEL[4]);
      },
      head(p, b, f, cx, hy) {
        p.blob(cx, hy - 3.5, 10.6, 8.6, STEEL, 6, { clip: (x, y) => y < hy - 2 || x < cx - 4 });       // salade
        p.rect(cx - 9, hy - 3, 20, 2, [STEEL[1], STEEL[3], STEEL[2]], 6.2, { cyl: 0.9 }); p.rect(cx + 8, hy - 2, 2, 6, [STEEL[1], STEEL[3]], 6.3);      // bord, nasal
        for (let x = cx - 6; x < cx + 6; x += 3) p.dot(x, hy - 4, STEEL[4]);
        p.fold(cx - 2, hy - 12, cx - 2, hy - 5, 0.85);
        for (let x = cx + 1; x < cx + 9; x++) for (let y = hy + 5; y < hy + 9; y++) if ((x + y) % 2 === 0 || y > hy + 6) p.mul(x, y, 0.62);                  // barbe
        p.blob(cx - 6, hy + 5, 4, 5, STEEL, 5.5, { bias: -0.1 });                                       // couvre-nuque
      },
      front(p, b, f, sw, cx) {
        // masse (bras de devant, tenue basse)
        p.limb(16, 50 + b, 9, 62 + b, 2.4, 2.4, WOODR, 7.4); p.blob(8, 64 + b, 4.2, 4.2, DSTEEL, 7.5); for (const [dx, dy] of [[-4, 0], [3, 2], [0, 4], [-2, -4]]) p.dot(8 + dx, 64 + b + dy, STEEL[4]);
        // pavois, porté par le bras du fond, tourné vers l'ennemi
        const s = [[41, 33 + b], [53, 35 + b], [54, 58 + b], [48, 68 + b], [41, 62 + b]];
        p.poly(s, WOODR, 8, { dome: 0.55 }); p.poly([[43, 36 + b], [51, 37.5 + b], [52, 57 + b], [47.5, 64 + b], [43, 60 + b]], TEAL, 8.1, { dome: 0.5 });
        for (let i = 0; i < 4; i++) { p.dot(46 + i, 46 + b - Math.abs(i - 1.5) * 2 + 3, BRONZE[3]); p.dot(46 + i, 47 + b - Math.abs(i - 1.5) * 2 + 3, BRONZE[2]); p.dot(46 + i, 51 + b - Math.abs(i - 1.5) * 2 + 3, BRONZE[3]); }
        for (const [x, y] of [[42, 35], [52, 37], [53, 56], [48, 66], [42, 60]]) p.dot(x, y + b, STEEL[4]);
        p.fold(41, 34 + b, 41, 61 + b, 0.7);
      },
    });
  },
  // ARCHÈRE : capuche vert mousse, tresse rousse, arc long, carquois
  archere(p, f) {
    human(p, f, {
      top: LEATH, sleeve: GREEN, fore: LEATH_D, glove: LEATH_D, pants: RAG, boots: LEATH_D, belt: LEATH_D, iris: hex(0x4a6a3a), brow: HAIR_AUB[1],
      armB: { el: [41, 38], ha: [47, 40] }, armF: { el: [19, 41], ha: [24, 47] },
      back(p, b, sw, cx) {
        p.limb(cx - 12, 30 + b, cx - 6, 50 + b, 6, 5.5, LEATH, 0.4); for (const [dx, c] of [[-14, WHITE[3]], [-12, CRIM[3]], [-10, WHITE[2]]]) { p.line(cx + dx, 22 + b, cx + dx + 2, 30 + b, WOODR[2], 0.3); p.dot(cx + dx, 21 + b, c); p.dot(cx + dx - 1, 22 + b, c); p.dot(cx + dx + 1, 22 + b, c); }
        p.poly([[cx - 9, 31 + b], [cx + 3, 31 + b], [cx + 2 + sw, 60], [cx - 12 + sw, 58]], GREEN, 0.5, { dome: 0.5, bias: -0.15 }); p.fold(cx - 6, 36, cx - 8 + sw, 57, 0.8);
      },
      chest(p, b, cx) {
        p.poly([[cx - 9, 30 + b], [cx + 9, 30 + b], [cx + 6, 37 + b], [cx - 6, 37 + b]], GREEN, 3.6, { dome: 0.6 });   // camail de la capuche
        p.line(cx - 6, 33 + b, cx + 6, 46 + b, LEATH_D[1], 3.7); p.line(cx - 6, 34 + b, cx + 6, 47 + b, LEATH_D[3], 3.7); // sangle du carquois
        for (let y = 39; y < 47; y += 3) { p.dot(cx + 1, y + b, LEATH[4]); p.dot(cx, y + b + 1, LEATH[0]); }
        p.rect(cx + 4, 50 + b, 5, 6, LEATH_D, 3.6, { cyl: 0.7 }); p.dot(cx + 6, 52 + b, BRONZE[3]);
      },
      head(p, b, f, cx, hy) {
        hairCap(p, cx, hy, HAIR_AUB, { fringe: true });
        p.blob(cx - 2.5, hy - 2, 10.8, 10, GREEN, 5.6, { clip: (x, y) => x < cx - 5 || y < hy - 9 }); // capuche rabattue sur l'arrière
        p.limb(cx - 5, hy + 6, cx - 8, hy + 20 + [0, 0, 1, 1][f], 4, 2.6, HAIR_AUB, 6.6); for (let y = hy + 8; y < hy + 20; y += 3) p.fold(cx - 8, y, cx - 5, y + 1, 0.72); p.dot(cx - 8, hy + 21, CRIM[3]);
      },
      front(p, b, f, sw, cx) {
        // arc long tenu par la main du fond
        const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, y = 16 + b + t * 54, x = 47 + Math.sin(t * Math.PI) * 6.5; pts.push([x, y]); }
        for (let i = 0; i < 20; i++) p.limb(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 2.6 - Math.abs(i - 10) * 0.07, 2.6 - Math.abs(i - 9) * 0.07, WOODR, 8);
        p.line(47, 16 + b, 47, 70 + b, [150, 144, 128], 0.9); p.rect(51, 40 + b, 4, 6, LEATH, 8.2, { cyl: 0.8 });
        p.blob(49.5, 43 + b, 2.6, 2.8, LEATH_D, 8.3);
        // flèche encochée tenue par la main de devant
        p.line(24, 47 + b, 50, 43 + b, WOODR[3], 7.5); p.dot(22, 47 + b, WHITE[3]); p.dot(23, 46 + b, WHITE[3]); p.dot(23, 48 + b, WHITE[2]);
      },
    });
  },
  // MAGE : long manteau indigo, écharpe ocre, bâton à cage de cuivre où dort un éclat
  mage(p, f) {
    human(p, f, {
      top: INDIGO, sleeve: INDIGO, glove: SKIN, boots: LEATH_D, pants: RAG2, belt: LEATH, iris: hex(0x5a5a7a), brow: HAIR_GREY[1], skin: SKIN,
      skirt: { r: INDIGO, w: 10, len: 72, folds: [-6, -2, 5] },
      armB: { el: [41, 40], ha: [45, 37] }, armF: { el: [18, 43], ha: [22, 50] },
      chest(p, b, cx) {
        for (let y = 31; y < 70; y += 1) p.mul(cx + 1, y + b * (y < 48 ? 1 : 0), 0.7);                       // fente du manteau
        for (let y = 33; y < 47; y += 4) { p.dot(cx + 3, y + b, BRONZE[4]); p.dot(cx + 3, y + b + 1, BRONZE[2]); }
        p.poly([[cx - 8, 28 + b], [cx + 8, 28 + b], [cx + 9, 33 + b], [cx - 9, 34 + b]], OCHRE, 3.8, { dome: 0.6 }); p.fold(cx - 6, 31 + b, cx + 7, 30 + b, 0.82);
        p.poly([[cx - 7, 32 + b], [cx - 2, 33 + b], [cx - 3, 50 + b], [cx - 8, 48 + b]], OCHRE, 3.7, { dome: 0.5, bias: -0.05 }); p.fold(cx - 5, 35 + b, cx - 6, 48 + b, 0.82);
        for (let x = cx - 8; x < cx - 2; x++) if (x % 2) p.dot(x, 50 + b, OCHRE[1]);
        p.rect(cx - 11, 50 + b, 6, 7, LEATH, 3.6, { cyl: 0.6 }); p.dot(cx - 8, 52 + b, BRONZE[3]); p.fold(cx - 11, 53 + b, cx - 6, 53 + b, 0.8); // grimoire à la ceinture
      },
      head(p, b, f, cx, hy) {
        hairCap(p, cx, hy, HAIR_GREY, {}); p.blob(cx - 7, hy + 2, 3.6, 6, HAIR_GREY, 5.8, { bias: -0.1 });
        for (const ex of [cx + 2, cx + 7]) { p.dot(ex - 1, hy - 1, BRONZE[3]); p.dot(ex + 2, hy - 1, BRONZE[3]); p.dot(ex - 1, hy + 3, BRONZE[2]); p.dot(ex + 2, hy + 3, BRONZE[2]); } p.dot(cx + 5, hy + 1, BRONZE[3]); // lunettes
        for (let x = cx + 2; x < cx + 9; x++) for (let y = hy + 7; y < hy + 11; y++) if (x - cx < 12 - (y - hy)) p.set(x, y, 5.5, HAIR_GREY[(x + y) % 2 ? 2 : 3]);   // barbiche
      },
      front(p, b, f, sw, cx) {
        p.limb(46, 14 + b, 44, GY - 1, 2.6, 2.6, WOODR, 1.75);
        for (const a of [-1, 1]) p.limb(46 + a * 1, 15 + b, 46 + a * 4.5, 8 + b, 1.6, 1.4, BRONZE, 8); p.limb(41.5, 8 + b, 50.5, 8 + b, 1.6, 1.6, BRONZE, 8); p.limb(46, 8 + b, 46, 3 + b, 1.4, 1, BRONZE, 8);
        p.blob(46, 11.5 + b, 2.6, 3, SOUV, 8.2, { em: 0.9 + 0.1 * (f % 2) });
      },
    });
  },
  // SOIGNEUSE : robe de lin, châle vieux rose, coiffe, lanterne-encensoir au bout d'une hampe
  soigneuse(p, f) {
    human(p, f, {
      top: LINEN, sleeve: LINEN, glove: SKIN, boots: LEATH, iris: hex(0x5a4030), brow: HAIR_BL[1],
      skirt: { r: LINEN, w: 12, len: 78, folds: [-7, -3, 2, 7] },
      armB: { el: [40, 41], ha: [45, 44] }, armF: { el: [19, 42], ha: [23, 50] },
      chest(p, b, cx) {
        p.poly([[cx - 10, 30 + b], [cx + 10, 30 + b], [cx + 9, 40 + b], [cx + 1, 46 + b], [cx - 9, 41 + b]], ROSE, 3.6, { dome: 0.7 }); p.fold(cx - 6, 33 + b, cx, 44 + b, 0.82); p.fold(cx + 6, 33 + b, cx + 2, 44 + b, 0.82);
        for (let x = cx - 9; x <= cx + 9; x += 2) p.dot(x, 41 + b - Math.round(Math.abs(x - cx - 1) * -0.5) - 5 + (x < cx ? 5 : 4), ROSE[4]);
        p.poly([[cx - 5, 48 + b], [cx + 6, 48 + b], [cx + 8, 74], [cx - 7, 74]], WHITE, 3.5, { dome: 0.5, bias: -0.08 }); p.fold(cx - 1, 52, cx - 1, 73, 0.86); p.fold(cx + 4, 52, cx + 5, 73, 0.86); // tablier
        p.rect(cx - 8, 47 + b, 16, 2, ROSE, 3.7, { cyl: 0.9 });
        p.rect(cx - 13, 50 + b, 7, 7, LEATH, 7.6, { cyl: 0.6 }); p.line(cx - 9, 32 + b, cx - 10, 50 + b, LEATH_D[2], 3.9); p.dot(cx - 10, 49 + b, GREEN[4]); p.dot(cx - 9, 48 + b, GREEN[3]); p.dot(cx - 11, 48 + b, GREEN[4]);
      },
      head(p, b, f, cx, hy) {
        hairCap(p, cx, hy, HAIR_BL, { fringe: true });
        p.blob(cx - 1.5, hy - 4, 10.6, 8.6, WHITE, 6.2, { clip: (x, y) => y < hy - 5 + (x - cx) * 0.25 || x < cx - 6 });   // coiffe
        p.poly([[cx - 10, hy - 2], [cx - 5, hy - 2], [cx - 6, hy + 12], [cx - 11, hy + 10]], WHITE, 5.7, { dome: 0.6, bias: -0.1 }); p.fold(cx - 8, hy, cx - 9, hy + 10, 0.85);
      },
      front(p, b, f, sw, cx) {
        p.limb(45, 20 + b, 45, GY - 1, 2.4, 2.4, WOODR, 1.75); p.limb(45, 20 + b, 50, 18 + b, 1.6, 1.4, BRONZE, 8);
        p.line(50, 18 + b, 50 + sw * 0.5, 24 + b, BRONZE[1], 8);
        p.poly([[47 + sw * 0.5, 24 + b], [53 + sw * 0.5, 24 + b], [54 + sw * 0.5, 31 + b], [46 + sw * 0.5, 31 + b]], WARM, 8.1, { em: 1, dome: 0.3, bias: 0.2 });
        p.rect(46 + sw * 0.5, 23 + b, 8, 1, [BRONZE[2]], 8.2); p.rect(46 + sw * 0.5, 31 + b, 8, 1, [BRONZE[1]], 8.2); p.rect(49.5 + sw * 0.5, 24 + b, 1, 7, [BRONZE[1]], 8.2); p.dot(50 + sw * 0.5, 22 + b, BRONZE[3]);
      },
    });
  },
  // CHEVALIER DU ROI : harnois sombre liseré d'or, tabard cramoisi, heaume clos, espadon dont la lame luit (Souvenir)
  chevalier(p, f) {
    human(p, f, {
      bulk: 2.5, headY: 17, top: DSTEEL, sleeve: DSTEEL, fore: DSTEEL, glove: DSTEEL, pants: DSTEEL, shin: DSTEEL, knee: DSTEEL, boots: DSTEEL, pauldron: DSTEEL, noFace: true, skin: DSTEEL, stance: 3,
      armB: { el: [43, 42], ha: [41, 50] }, armF: { el: [18, 43], ha: [27, 50] },
      back(p, b, sw, cx) { p.poly([[cx - 11, 30 + b], [cx + 9, 30 + b], [cx + 6 + sw, 76], [cx - 17 + sw, 73]], CRIM, 0.2, { dome: 0.5, bias: -0.14 }); for (const x of [-9, -3, 3]) p.fold(cx + x, 36, cx + x * 1.4 - 2 + sw, 72, 0.76); for (let x = cx - 16; x < cx + 6; x++) if (x % 3 === 0) p.set(x + sw, 74 + ((x >> 1) & 1), 0.25, null); },
      chest(p, b, cx) {
        p.poly([[cx - 6, 31 + b], [cx + 6, 31 + b], [cx + 7, 60], [cx + 1, 64], [cx - 6, 60]], CRIM, 3.5, { dome: 0.5 }); p.fold(cx - 3, 40 + b, cx - 4, 60, 0.8); p.fold(cx + 3, 42 + b, cx + 4, 61, 0.8);
        for (let x = cx - 6; x <= cx + 7; x++) { p.dot(x, 60 + (x > cx + 1 ? Math.min(3, cx + 7 - x) : Math.min(3, x - cx + 6) > 3 ? 3 : 0) * 0 + 0, GOLD[2]); }
        // couronne brisée : emblème simple, propre au projet
        for (const [dx, dy] of [[-2, 0], [0, -1], [2, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1], [-2, 2], [2, 2]]) p.dot(cx + dx, 40 + b + dy, GOLD[3]);
        for (let x = cx - 10; x <= cx + 10; x++) p.mul(x, 47 + b, 0.72);
        for (const x of [cx - 10, cx + 9]) { p.dot(x, 35 + b, GOLD[3]); p.dot(x, 44 + b, GOLD[2]); }
      },
      head(p, b, f, cx, hy) {
        p.blob(cx + 0.5, hy, 9.6, 10, DSTEEL, 6); p.poly([[cx + 3, hy - 2], [cx + 11, hy + 1], [cx + 10, hy + 9], [cx + 3, hy + 9]], DSTEEL, 6.1, { dome: 0.7, bias: 0.06 });   // mézail en bec
        for (let x = cx + 1; x < cx + 10; x++) { p.dot(x, hy, hex(0x08080c)); } p.dot(cx + 3, hy, SOUV[1], 0.8); p.dot(cx + 7, hy, SOUV[1], 0.8);               // fente, regard qui luit
        for (let y = hy + 3; y < hy + 8; y += 2) for (let x = cx + 5; x < cx + 9; x += 2) p.dot(x, y, hex(0x0c0c12));
        for (let y = hy - 9; y < hy + 9; y++) p.mul(cx + 1, y, 1.25);                                        // arête du timbre
        p.rect(cx - 8, hy + 8, 17, 2, [GOLD[1], GOLD[3], GOLD[2]], 6.3, { cyl: 0.9 });
        p.poly([[cx - 2, hy - 9], [cx - 8, hy - 16], [cx - 14, hy - 12], [cx - 15, hy - 2], [cx - 11, hy - 6], [cx - 7, hy - 8]], CRIM, 6.4, { dome: 0.7 }); p.fold(cx - 5, hy - 11, cx - 12, hy - 5, 0.8); p.fold(cx - 8, hy - 14, cx - 14, hy - 8, 0.8);
      },
      front(p, b, f, sw, cx) {
        for (const [x, y] of [[cx - 12, 30], [cx + 11, 30]]) { for (let k = -3; k <= 3; k++) p.dot(x + k, y + b + 4 - Math.round(Math.sqrt(Math.max(0, 16 - k * k * 1.2)) * 0.3), GOLD[2]); }
        for (const lx of [cx - 4, cx + 6]) { p.dot(lx, 61, GOLD[3]); p.dot(lx + 1, 62, GOLD[2]); }
        sword(p, 29, 49 + b, 0.94, -0.34, 31, SOUV, 9, 1); // espadon tenu en garde, pointe vers l'ennemi
        p.blob(27, 50 + b, 3, 3, DSTEEL, 9.2);
      },
    });
  },
};

// OUBLIÉ : humain vidé de son âme. Cendre, voûté, bras trop longs, haillons. Deux variantes.
function oublie(p, f, v) {
  const b = f === 1 || f === 2 ? 1 : 0, sw = [0, 1, 1, 0][f], sk = v ? PALE2 : PALE, rag = v ? RAG2 : RAG, low = v ? 5 : 0;
  // jambes fléchies
  for (const [hx, kx, fx, z, bias] of [[27, 34, 30, 1.2, -0.14], [20, 25 - low * 0.4, 19, 2, 0]]) {
    p.limb(hx, 52 + low, kx, 63 + low * 0.6, 6.5, 5.2, z > 1.5 ? rag : sk, z, { bias }); p.limb(kx, 63 + low * 0.6, fx, 76, 5, 3.8, sk, z + 0.1, { bias });
    p.poly([[fx - 2, 75], [fx + 3, 74], [fx + 8, 78], [fx + 8, GY], [fx - 2, GY]], sk, z + 0.2, { dome: 0.6, bias }); p.dot(fx + 8, 79, sk[0]); p.dot(fx + 6, 79, sk[0]);
  }
  // bras du fond, pendant
  p.limb(38, 36 + b + low, 44, 50 + b + low, 4.6, 3.8, sk, 1.5, { bias: -0.15 }); p.limb(44, 50 + b + low, 45 + sw, 64 + low * 0.5, 3.8, 3, sk, 1.6, { bias: -0.15 });
  for (let k = 0; k < 3; k++) p.line(44 + sw + k * 1.5, 64 + low * 0.5, 44 + sw + k * 2, 69 + low * 0.5, sk[1], 1.7);
  // dos voûté : le torse part en avant
  p.poly([[14, 50 + low], [15, 38 + b + low], [22, 29 + b + low], [34, 28 + b + low], [41, 34 + b + low], [38, 46 + low], [30, 55 + low], [18, 56 + low]], sk, 3, { dome: 0.9 });
  for (let i = 0; i < 4; i++) { p.fold(27 + i * 3, 38 + b + low + i, 31 + i * 3, 37 + b + low + i * 1.5, 0.74); p.mul(28 + i * 3, 37 + b + low + i, 1.1); }      // côtes
  for (let i = 0; i < 5; i++) p.mul(17 + i * 2, 36 + b + low - i * 1.6, 1.2);                                                                                  // vertèbres
  p.poly([[13, 49 + low], [22, 44 + low], [33, 47 + low], [36, 52 + low], [31, 62 + low], [24, 58 + low], [18, 64 + low], [13, 58 + low]], rag, 3.4, { dome: 0.6 });
  p.fold(20, 47 + low, 19, 62 + low, 0.78); p.fold(28, 49 + low, 29, 59 + low, 0.78); p.set(22, 61 + low, 3.5, null); p.set(26, 59 + low, 3.5, null);
  if (!v) { p.poly([[17, 34 + b], [26, 29 + b], [29, 33 + b], [24, 46], [17, 47]], rag, 3.5, { dome: 0.6, bias: -0.05 }); p.fold(21, 35 + b, 21, 45, 0.78); }
  // tête basse, en avant
  const hx = 43, hy = 27 + b + low;
  p.limb(36, 31 + b + low, 41, 28 + b + low, 5, 4.4, sk, 4.5, { bias: -0.1 });
  p.blob(hx, hy, 7.6, 8, sk, 5); p.blob(hx + 3.5, hy + 5, 4.2, 3.4, sk, 5.02);
  for (const ex of [hx + 1, hx + 6]) { p.blob(ex + 0.5, hy + 0.5, 2.2, 2.4, [sk[0], sk[0], sk[1]], 5.1); p.dot(ex, hy, hex(0xd8e4e4), 0.25); p.dot(ex + 1, hy + 1, hex(0x9ab0b4)); }
  p.dot(hx + 8, hy + 3, sk[1]); for (let x = hx + 2; x < hx + 8; x++) p.dot(x, hy + 6, hex(0x1a1418)); p.dot(hx + 3, hy + 7, sk[4]); p.dot(hx + 5, hy + 7, sk[4]); p.dot(hx + 7, hy + 7, sk[4]); // bouche ouverte, dents
  p.mul(hx - 2, hy + 3, 0.8); p.mul(hx - 1, hy + 4, 0.8);
  if (v) { for (let i = 0; i < 9; i++) p.limb(hx - 5 + i, hy - 7 + Math.abs(i - 3) * 0.5, hx - 8 + i * 0.6, hy + 4 + (i % 3) * 3, 1.3, 1, HAIR_DK, 5.5); }
  else { for (let i = 0; i < 4; i++) p.limb(hx - 4 + i * 2, hy - 7, hx - 6 + i, hy - 2 + (i % 2) * 3, 1.2, 1, HAIR_GREY, 5.5); }
  // bras de devant, trop long, griffes
  p.limb(22, 35 + b + low, 15 - low * 0.3, 50 + b + low, 5.2, 4.2, sk, 7); p.limb(15 - low * 0.3, 50 + b + low, 21 + sw, 66 + low * 0.6, 4.2, 3.2, sk, 7.1);
  p.blob(21.5 + sw, 67 + low * 0.6, 2.6, 2.4, sk, 7.2); for (let k = 0; k < 4; k++) p.line(20 + sw + k * 1.4, 68 + low * 0.6, 20 + sw + k * 2, 73 + low * 0.5, sk[k % 2 ? 1 : 3], 7.3);
  p.blob(22, 35 + b + low, 3.6, 3.4, sk, 7.05, { bias: 0.05 });
  for (let k = 0; k < 4; k++) { const x0 = 15 + k * 5 + (v ? 2 : 0), L = 5 + ((k * 7) % 5); p.limb(x0, 60 + low, x0 + sw - 1, 60 + low + L, 2.2, 1, rag, 3.45, { bias: -0.08 }); }   // lambeaux
  for (let y = 56; y < GY; y++) for (let x = 0; x < SW; x++) p.mul(x, y, 1 - (y - 56) / 24 * 0.34);                                                    // crasse vers le bas
  for (let y = 0; y < GY; y++) for (let x = 0; x < SW; x++) p.mul(x, y, 0.9);
}

function paint(kind, f) {
  const p = new P2(SW, SH);
  if (kind === 'oublie1') oublie(p, f, 0); else if (kind === 'oublie2') oublie(p, f, 1); else DESIGNS[kind](p, f);
  for (let i = 0; i < p.c.length; i++) if (p.c[i] === null && p.z[i] > -1e8) { p.z[i] = -1e9; } // trous volontaires
  p.rim(); p.innerLines(0.45, 0.6); p.outline(0.7);
  return p;
}
function flip(p) {
  const { w, h } = p, q = new P2(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, j = y * w + (w - 1 - x); q.c[j] = p.c[i]; q.z[j] = p.z[i]; q.e[j] = p.e[i]; q.n[j * 3] = -p.n[i * 3]; q.n[j * 3 + 1] = p.n[i * 3 + 1]; q.n[j * 3 + 2] = p.n[i * 3 + 2]; }
  return q;
}
export function makeSheet(kind, flipX = false, NF = 4) {
  const fr = []; for (let f = 0; f < NF; f++) { let p = paint(kind, f); if (flipX) p = flip(p); fr.push(p); }
  const mk = () => { const c = document.createElement('canvas'); c.width = SW * NF; c.height = SH; return c; };
  const ca = mk(), cn = mk(), ce = mk(), xa = ca.getContext('2d'), xn = cn.getContext('2d'), xe = ce.getContext('2d');
  const ia = xa.createImageData(SW * NF, SH), inn = xn.createImageData(SW * NF, SH), ie = xe.createImageData(SW * NF, SH);
  fr.forEach((p, f) => { for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { const i = y * SW + x, o = (y * SW * NF + f * SW + x) * 4, c = p.c[i]; if (c) { ia.data[o] = c[0]; ia.data[o + 1] = c[1]; ia.data[o + 2] = c[2]; ia.data[o + 3] = 255; inn.data[o] = (p.n[i * 3] * 0.5 + 0.5) * 255; inn.data[o + 1] = (p.n[i * 3 + 1] * 0.5 + 0.5) * 255; inn.data[o + 2] = (p.n[i * 3 + 2] * 0.5 + 0.5) * 255; inn.data[o + 3] = 255; const e = p.e[i]; ie.data[o] = c[0] * e; ie.data[o + 1] = c[1] * e; ie.data[o + 2] = c[2] * e; ie.data[o + 3] = 255; } else { inn.data[o] = 128; inn.data[o + 1] = 128; inn.data[o + 2] = 255; inn.data[o + 3] = 255; ie.data[o + 3] = 255; } } });
  xa.putImageData(ia, 0, 0); xn.putImageData(inn, 0, 0); xe.putImageData(ie, 0, 0);
  const up = c => { const u = document.createElement('canvas'); u.width = c.width * UP; u.height = c.height * UP; const x = u.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, u.width, u.height); return u; };
  return { albedo1: ca, albedo: up(ca), normal: up(cn), emissive: up(ce), frames: NF };
}
