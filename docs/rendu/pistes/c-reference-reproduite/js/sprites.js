// Personnages en pixel art, dessinés par le code d'après les planches ref-heros.png et ref-ennemis.png.
// Chaque sprite fait 64 x 96 pixels d'art (personnage de 70 à 80 px de haut), 4 images d'attente.
// On compose des formes (têtes, capsules, polygones) qui portent chacune une rampe de 4 à 5 teintes : la lumière
// choisit la teinte, le contour est la couleur voisine assombrie. La normal map sort en même temps.
import { Painter, ramp, hex, bake } from './painter.js';

export const SW = 64, SH = 96;
const C = {
  skin: ramp(0x54342e, 0x80523f, 0xa87459, 0xc49476, 0xd9b091),
  steel: ramp(0x1f222a, 0x343944, 0x4d545f, 0x69717b, 0x8b9399), steelL: ramp(0x2a2e37, 0x444a55, 0x616873, 0x7f878f, 0xa0a7aa), steelD: ramp(0x101218, 0x1c1f27, 0x2b2f39, 0x3c414c),
  gun: ramp(0x101117, 0x1c1e26, 0x2b2e38, 0x3e424d, 0x565b67), gunL: ramp(0x181a21, 0x282b34, 0x3a3e49, 0x51566200 >> 8, 0x6c727d),
  blue: ramp(0x121829, 0x1c2540, 0x293558, 0x384870), rust: ramp(0x30170f, 0x4e2416, 0x6e371f, 0x8a4c2b, 0xa3653c), rustD: ramp(0x241009, 0x3c1a10, 0x562817, 0x6e371f),
  teal: ramp(0x0c1c1f, 0x14292c, 0x1e3b3e, 0x2c5052, 0x3f6a68), tealD: ramp(0x081315, 0x0f1f22, 0x172d30, 0x21403f),
  white: ramp(0x4c4c44, 0x74746a, 0x989688, 0xb3b1a0, 0xc9c6b4), sage: ramp(0x263027, 0x384538, 0x4e5c4c, 0x687865, 0x80907b),
  leather: ramp(0x21130c, 0x372013, 0x4f301d, 0x694529, 0x825a38), hairD: ramp(0x0e0e14, 0x1a1a23, 0x2a2a35, 0x3c3c48), hairB: ramp(0x21130e, 0x3a2116, 0x543423, 0x6c4630),
  crimson: ramp(0x1e080c, 0x340d15, 0x4c141e, 0x661e29, 0x7c2e36), pale: ramp(0x3f4548, 0x61686a, 0x868d8b, 0xa6aba5, 0xc0c3b9), paleB: ramp(0x45423f, 0x696560, 0x8d8982, 0xaca89e, 0xc4c0b3),
  ragBr: ramp(0x21180f, 0x352718, 0x4c3a25, 0x625035), ragGr: ramp(0x162016, 0x243222, 0x33462f, 0x47593f), ragGy: ramp(0x1c1e20, 0x2e3133, 0x44484a, 0x5b6060), ragBe: ramp(0x3a3226, 0x574c3a, 0x73664f, 0x8a7d64),
  wood: ramp(0x24150b, 0x3d2614, 0x593a1f, 0x76502d), gold: ramp(0x4a3410, 0x7a5a1c, 0xa8842f, 0xc9a84c), blade: ramp(0x4a505a, 0x707882, 0x98a0a6, 0xbcc2c4),
  dark: ramp(0x0c0c12, 0x16161e, 0x22222c), glowV: ramp(0xa890f0, 0xcfc0ff, 0xf0e8ff), glowC: ramp(0x58b0c4, 0x9adfe6, 0xd8f8f6), glowL: ramp(0xe89a3c, 0xffc870, 0xffe9b0),
};
const INKF = hex(0x16101c);
function eyes(p, cx, cy, o = {}) {
  const dk = o.dark || INKF, br = o.brow || hex(0x3a2418);
  for (const ex of [cx - 5, cx + 2]) { for (let j = 0; j < 3; j++) { p.px(ex, cy + j, dk, 40); p.px(ex + 1, cy + j, dk, 40); } if (!o.noHi) p.px(ex, cy, hex(0x7c7480), 41); if (!o.noBrow) { p.px(ex, cy - 2, br, 40); p.px(ex + 1, cy - 2, br, 40); } }
  if (!o.noMouth) { p.px(cx - 2, cy + 6, hex(0x7a4638), 40); p.px(cx - 1, cy + 6, hex(0x7a4638), 40); }
  p.px(cx - 2, cy + 3, C.skin[1], 40);
}
function legs(p, cx, hipY, r, rmpLeg, rmpBoot, o = {}) {
  const sp = o.sp ?? 5;
  for (const s of [-1, 1]) { const hx = cx + s * (sp - 1.5), fx = cx + s * sp;
    p.limb(hx, hipY, fx, 80, r, r - 0.5, rmpLeg, 2 + (s < 0 ? 0.2 : 0)); p.limb(fx, 80, fx, 89, r - 0.4, r - 0.6, rmpBoot, 2.5); p.blob(fx - 1, 90, r + 1.2, 2.6, rmpBoot, 3, { flat: 0.7 }); }
}
const rimPoly = (p, pts, col, z) => { for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; p.line(a[0], a[1], b[0], b[1], col, z); } };
// plis de tissu : un trait sombre légèrement penché, doublé d'un trait clair (tour 2, d'après les manteaux des références)
function plis(p, list, rmp, z) { for (const [x, y0, y1, sl = 0] of list) { p.line(x, y0, x + sl, y1, rmp[0], z); p.line(x + 1, y0 + 2, x + 1 + sl, y1 - 3, rmp[Math.min(rmp.length - 1, 3)], z - 0.01); } }
// visage : ombre portée par la capuche ou les cheveux, joue dans l'ombre, nez
function visage(p, cx, cy, w = 6) { for (let x = cx - w + 1; x <= cx + w - 2; x++) p.px(x, cy - 4, C.skin[2], 39); for (let y = cy - 3; y <= cy + 5; y++) p.px(cx + w - 1, y, C.skin[2], 39); p.px(cx - 2, cy + 2, C.skin[4], 39.5); p.px(cx - 6, cy + 4, C.skin[3], 39); }
const BOB = [0, 0, 1, 1], SWAY = [0, 1, 1, 0];

// --- le gardien : armure de plates terne, grand écu, épée courte, tabard bleu nuit -------------------------
function gardien(f) {
  const p = new Painter(SW, SH), b = BOB[f], cx = 30;
  legs(p, cx, 66, 4.4, C.steel, C.steel, { sp: 6 }); for (const s of [-1, 1]) p.blob(cx + s * 6, 79, 4.2, 3.2, C.steelL, 3.2);
  p.poly([[cx - 9, 60 + b], [cx + 9, 60 + b], [cx + 10, 77], [cx + 4, 80], [cx, 76], [cx - 4, 81], [cx - 10, 77]], C.blue, 5, { dome: 0.5 });
  p.blob(cx, 54 + b, 11.5, 10.5, C.steel, 6); p.rect(cx - 5, 45 + b, 10, 17, C.blue, 7, { cyl: 0.6 });
  p.rect(cx - 10, 61 + b, 20, 3, C.leather, 8, { cyl: 0.4 }); p.rect(cx - 2, 60 + b, 4, 5, C.gold, 9, { cyl: 0.5 });
  p.blob(cx + 12, 48 + b, 7, 6.2, C.steelL, 9); p.blob(cx - 12, 48 + b, 7.5, 6.5, C.steelL, 12); p.blob(cx - 13, 46 + b, 4, 3, C.steelL, 12.5, { bias: 0.12 });
  p.limb(cx - 13, 52 + b, cx - 15, 60 + b, 3.8, 3.4, C.steel, 10); p.limb(cx - 15, 60 + b, cx - 12, 67 + b, 3.5, 3.1, C.steelL, 11); p.blob(cx - 12, 69 + b, 3.4, 3.2, C.steel, 13);
  p.limb(cx - 10, 71 + b, cx + 6, 85 + b, 1.5, 1.0, C.blade, 14, { cyl: 0.4 }); p.limb(cx - 15, 73 + b, cx - 8, 66 + b, 1.3, 1.3, C.gold, 15); p.blob(cx - 15, 65 + b, 1.6, 1.6, C.gold, 15);
  const sh = [[cx + 6, 49 + b], [cx + 25, 46 + b], [cx + 26, 64 + b], [cx + 19, 83 + b], [cx + 8, 69 + b]];
  p.poly(sh, C.steelD, 16, { dome: 0.5, bias: 0.16 }); rimPoly(p, sh, C.steelL[3], 16.5); rimPoly(p, sh.map(([x, y]) => [x + (x > cx + 15 ? -1 : 1), y + 1]), C.steel[2], 16.4);
  p.line(cx + 16, 50 + b, cx + 15, 78 + b, C.steel[2], 16.6); p.line(cx + 9, 60 + b, cx + 24, 58 + b, C.steel[2], 16.6);
  p.blob(cx, 43 + b, 7.5, 4, C.steel, 19); p.blob(cx, 31 + b, 10.5, 11.5, C.steel, 20);
  p.rect(cx - 9, 29 + b, 16, 9, C.steelD, 21, { cyl: 0.85 }); for (let x = cx - 7; x <= cx + 5; x += 2) p.line(x, 31 + b, x, 36 + b, hex(0x0a0b10), 22);
  p.line(cx - 9, 28 + b, cx + 7, 28 + b, C.steelL[3], 22); p.line(cx - 1, 20 + b, cx - 1, 27 + b, C.steelL[4], 23); p.line(cx, 20 + b, cx, 27 + b, C.steel[2], 23);
  for (const [x, y] of [[cx - 6, 50], [cx + 6, 50], [cx - 7, 57], [cx + 7, 57]]) p.px(x, y + b, C.steelL[4], 7.5);
  for (const [x, y] of [[cx - 15, 46], [cx + 14, 46], [cx - 5, 24], [cx + 3, 24], [cx - 7, 82], [cx + 5, 82]]) p.px(x, y + (y < 80 ? b : 0), C.steelL[4], 24);
  for (const [x, y] of [[cx + 10, 52], [cx + 22, 50], [cx + 22, 62], [cx + 18, 76]]) p.px(x, y + b, C.steelL[4], 17);
  p.line(cx - 4, 64 + b, cx - 3, 76, C.blue[0], 5.5); p.line(cx + 4, 64 + b, cx + 5, 76, C.blue[0], 5.5); p.line(cx - 9, 40 + b, cx + 8, 40 + b, C.steelD[0], 19.5);
  p.innerLines(0.4, 0.5); p.outline(0.85); return p;
}
// --- l'archère : manteau de cuir rouille à capuche, arc long, carquois ---------------------------------------
function archere(f) {
  const p = new Painter(SW, SH), b = BOB[f], cx = 30;
  // carquois et empennages (derrière l'épaule)
  p.limb(cx - 8, 54 + b, cx - 15, 36 + b, 3.2, 2.8, C.leather, 1); for (const [dx, dy] of [[-17, 33], [-14, 31], [-19, 36]]) { p.line(cx + dx, dy + b, cx + dx - 2, dy - 5 + b, C.white[2], 1.2); p.line(cx + dx + 1, dy + b, cx + dx - 1, dy - 5 + b, C.ragGy[2], 1.1); }
  legs(p, cx, 68, 3.6, C.leather, C.rustD, { sp: 5 });
  p.poly([[cx - 9, 58 + b], [cx + 9, 58 + b], [cx + 11, 79], [cx + 5, 81], [cx + 1, 72], [cx - 3, 81], [cx - 11, 78]], C.rust, 5, { dome: 0.55 });
  p.blob(cx, 54 + b, 9.5, 10, C.rust, 6); p.line(cx, 50 + b, cx + 1, 78, C.rustD[1], 6.5);
  p.limb(cx - 8, 46 + b, cx + 8, 62 + b, 1.2, 1.2, C.leather, 8, { bias: 0.1 }); p.rect(cx - 9, 62 + b, 18, 3, C.leather, 8.5, { cyl: 0.4 }); p.rect(cx - 1, 61 + b, 4, 5, C.gold, 9, { cyl: 0.5 }); p.blob(cx - 7, 67 + b, 3.4, 3.2, C.leather, 9, { bias: 0.1 });
  p.limb(cx - 10, 49 + b, cx - 13, 59 + b, 3.4, 3.1, C.rust, 10); p.limb(cx - 13, 59 + b, cx - 10, 66 + b, 3.1, 2.8, C.rust, 11); p.blob(cx - 10, 68 + b, 2.6, 2.6, C.leather, 12);
  // arc (devant), tenu par la main droite
  const bow = t => [cx + 13 + Math.sin(t * Math.PI) * 9, 36 + t * 50 + b]; let pr = bow(0);
  for (let i = 1; i <= 24; i++) { const q = bow(i / 24); p.limb(pr[0], pr[1], q[0], q[1], 1.3, 1.3, C.wood, 15, { bias: 0.15 }); pr = q; }
  p.line(cx + 13, 36 + b, cx + 13, 86 + b, hex(0x8c8678), 14.5);
  p.limb(cx + 10, 49 + b, cx + 16, 57 + b, 3.3, 3.0, C.rust, 13); p.limb(cx + 16, 57 + b, cx + 21, 61 + b, 3.0, 2.7, C.rust, 13.5); p.blob(cx + 22, 61 + b, 2.6, 2.6, C.leather, 16);
  // tête : capuche, visage, mèche
  p.blob(cx - 1, 33 + b, 9, 10, C.skin, 20); p.blob(cx, 30 + b, 12, 12.5, C.rust, 19); p.poly([[cx + 6, 20 + b], [cx + 14, 24 + b], [cx + 12, 36 + b], [cx + 6, 40 + b]], C.rustD, 18.5);
  p.blob(cx - 1, 35 + b, 7.5, 8, C.skin, 21); p.blob(cx - 1, 27 + b, 8, 3.6, C.hairB, 22); p.blob(cx + 5, 31 + b, 2.6, 5, C.hairB, 22);
  p.blob(cx, 45 + b, 9, 3.6, C.rust, 18, { bias: -0.1 });
  eyes(p, cx - 1, 33 + b); visage(p, cx - 1, 33 + b);
  plis(p, [[cx - 6, 66 + b, 78, -1], [cx + 5, 65 + b, 78, 1], [cx - 4, 50 + b, 58 + b, 0]], C.rust, 6.6);
  for (const x of [cx - 9, cx - 5, cx + 4, cx + 8]) p.px(x, 79, C.rust[0], 6.7); p.rect(cx + 4, 64 + b, 4, 4, C.leather, 9.2, { cyl: 0.5 }); p.px(cx + 5, 65 + b, C.gold[2], 9.3);
  for (const s of [-1, 1]) { p.line(cx + s * 5 - 3, 84, cx + s * 5 + 2, 84, C.rustD[0], 3.5); p.px(cx + s * 5 - 2, 88, C.rustD[3], 3.5); }
  p.innerLines(0.4, 0.5); p.outline(0.85); return p;
}
// --- le mage : long manteau sarcelle sombre, col haut, bâton à cristal --------------------------------------
function mage(f) {
  const p = new Painter(SW, SH), b = BOB[f], cx = 34, sw = SWAY[f];
  for (const s of [-1, 1]) { p.limb(cx + s * 4, 80, cx + s * 4, 89, 3, 2.8, C.leather, 2); p.blob(cx + s * 4 - 1, 90, 4.4, 2.6, C.leather, 3, { flat: 0.7 }); }
  p.poly([[cx - 9, 50 + b], [cx + 9, 50 + b], [cx + 13 + sw, 84], [cx + 6, 87], [cx + 1, 85], [cx - 5, 87], [cx - 12, 84]], C.teal, 5, { dome: 0.6 });
  p.line(cx, 52 + b, cx + 1, 86, C.tealD[0], 5.5); p.line(cx + 1, 52 + b, cx + 2, 86, C.teal[3], 5.4);
  p.blob(cx, 53 + b, 10, 9, C.teal, 6); p.rect(cx - 8, 63 + b, 16, 3, C.leather, 8, { cyl: 0.4 }); p.rect(cx - 1, 62 + b, 3, 5, C.gold, 9);
  p.blob(cx, 46 + b, 12.5, 5.5, C.teal, 17, { bias: 0.08 }); p.poly([[cx - 7, 44 + b], [cx - 9, 38 + b], [cx - 4, 41 + b]], C.tealD, 17.5); p.poly([[cx + 7, 44 + b], [cx + 9, 38 + b], [cx + 4, 41 + b]], C.tealD, 17.5);
  // bâton torsadé et cristal
  p.limb(cx - 17, 30 + b, cx - 15, 91, 1.4, 1.5, C.wood, 12, { bias: 0.12 }); p.limb(cx - 17, 30 + b, cx - 20, 25 + b, 1.2, 1, C.wood, 12); p.limb(cx - 17, 30 + b, cx - 14, 25 + b, 1.2, 1, C.wood, 12);
  p.poly([[cx - 17, 17 + b], [cx - 14, 22 + b], [cx - 17, 28 + b], [cx - 20, 22 + b]], C.glowC, 13, { em: 0.9, dome: 0.9 });
  p.limb(cx - 10, 50 + b, cx - 15, 57 + b, 3.4, 3.1, C.teal, 13); p.limb(cx - 15, 57 + b, cx - 16, 60 + b, 3.1, 3, C.teal, 13.5); p.blob(cx - 16, 61 + b, 2.6, 2.6, C.skin, 14);
  p.limb(cx + 10, 50 + b, cx + 13, 60 + b, 3.4, 3.1, C.teal, 10); p.limb(cx + 13, 60 + b, cx + 12, 67 + b, 3.1, 3.2, C.teal, 11); p.blob(cx + 12, 69 + b, 2.5, 2.5, C.skin, 12);
  p.blob(cx - 1, 33 + b, 9, 10, C.skin, 20); p.blob(cx, 26 + b, 10.5, 6.5, C.hairD, 21); p.blob(cx + 7, 31 + b, 3.4, 7, C.hairD, 21); p.blob(cx - 9, 29 + b, 2.2, 4.5, C.hairD, 21.5);
  for (const [x, y] of [[cx - 6, 30], [cx - 3, 31], [cx, 30], [cx + 3, 31]]) { p.px(x, y + b, C.hairD[1], 22); p.px(x + 1, y + b, C.hairD[1], 22); }
  eyes(p, cx - 1, 34 + b, { brow: C.hairD[0] }); visage(p, cx - 1, 34 + b);
  plis(p, [[cx - 7, 66 + b, 84, -2], [cx - 3, 67 + b, 85, -1], [cx + 5, 66 + b, 85, 2], [cx + 9, 68 + b, 83, 2]], C.teal, 5.6);
  for (let x = cx - 11; x <= cx + 12; x++) if ((x + 99) % 3) p.px(x, 85 + (Math.abs(x - cx) < 6 ? 1 : 0), C.tealD[0], 5.7);
  for (const [x, y] of [[cx - 9, 46], [cx - 4, 48], [cx + 3, 48], [cx + 8, 46]]) p.px(x, y + b, C.teal[4], 17.6); p.px(cx, 49 + b, C.gold[3], 17.7);
  p.innerLines(0.4, 0.5); p.outline(0.85); return p;
}
// --- la soigneuse : robe blanc cassé et gris-vert, voile, lanterne, sacoche ---------------------------------
function soigneuse(f) {
  const p = new Painter(SW, SH), b = BOB[f], cx = 31, sw = SWAY[f];
  for (const s of [-1, 1]) p.blob(cx + s * 4 - 1, 90, 4, 2.4, C.leather, 3, { flat: 0.7 });
  p.poly([[cx - 9, 50 + b], [cx + 9, 50 + b], [cx + 13, 86], [cx + 5, 89], [cx - 4, 89], [cx - 13 - sw, 86]], C.white, 5, { dome: 0.6 });
  p.poly([[cx - 5, 56 + b], [cx + 5, 56 + b], [cx + 6, 85], [cx - 6, 85]], C.sage, 5.5, { dome: 0.5 }); for (const y of [78, 82]) p.line(cx - 5, y, cx + 5, y, C.sage[0], 5.6);
  p.blob(cx, 53 + b, 9.5, 9, C.white, 6); p.rect(cx - 8, 62 + b, 16, 2, C.leather, 8, { cyl: 0.4 });
  p.limb(cx - 8, 47 + b, cx + 10, 66 + b, 1.2, 1.2, C.leather, 9, { bias: 0.1 }); p.blob(cx + 13, 70 + b, 6, 5.5, C.leather, 15); p.poly([[cx + 7, 66 + b], [cx + 19, 66 + b], [cx + 18, 71 + b], [cx + 8, 71 + b]], C.leather, 15.5, { bias: 0.15 }); p.px(cx + 13, 71 + b, C.gold[2], 16);
  p.blob(cx, 46 + b, 12, 5.5, C.sage, 17, { bias: 0.05 }); p.blob(cx - 3, 49 + b, 6, 3.4, C.sage, 17.5, { bias: 0.14 });
  // bras gauche tendu, lanterne
  p.limb(cx - 10, 50 + b, cx - 14, 60 + b, 3.4, 3.4, C.white, 12); p.limb(cx - 14, 60 + b, cx - 16, 66 + b, 3.4, 3.6, C.white, 12.5); p.blob(cx - 16, 68 + b, 2.5, 2.5, C.skin, 13);
  p.line(cx - 16, 70 + b, cx - 16, 73 + b, C.dark[1], 13); p.poly([[cx - 19, 73 + b], [cx - 13, 73 + b], [cx - 16, 70 + b]], C.dark, 13.5); p.rect(cx - 19, 74 + b, 6, 7, C.glowL, 14, { em: 0.85, cyl: 0.7 }); p.rect(cx - 20, 81 + b, 8, 2, C.dark, 14.5);
  p.line(cx - 19, 74 + b, cx - 19, 80 + b, C.dark[1], 14.6); p.line(cx - 14, 74 + b, cx - 14, 80 + b, C.dark[1], 14.6);
  p.limb(cx + 10, 50 + b, cx + 12, 59 + b, 3.4, 3.3, C.white, 10); p.limb(cx + 12, 59 + b, cx + 8, 64 + b, 3.3, 3.2, C.white, 14); p.blob(cx + 7, 65 + b, 2.5, 2.5, C.skin, 14.5);
  p.blob(cx - 1, 34 + b, 8.6, 9.6, C.skin, 20); p.blob(cx, 30 + b, 11.5, 12, C.white, 19); p.poly([[cx + 5, 22 + b], [cx + 12, 27 + b], [cx + 12, 44 + b], [cx + 5, 42 + b]], C.white, 18.6, { bias: -0.12 });
  p.blob(cx - 1, 36 + b, 7, 7.6, C.skin, 21); p.blob(cx - 1, 28 + b, 7.5, 3.2, C.hairB, 22); p.blob(cx - 8, 34 + b, 2, 6, C.hairB, 21.5); p.blob(cx + 5, 33 + b, 2.2, 6, C.hairB, 22);
  eyes(p, cx - 1, 34 + b); visage(p, cx - 1, 34 + b, 5);
  plis(p, [[cx - 9, 66 + b, 85, -2], [cx + 8, 66 + b, 86, 2], [cx - 6, 51 + b, 60 + b, 0]], C.white, 5.2);
  for (let x = cx - 12; x <= cx + 12; x++) if ((x + 99) % 4) p.px(x, 87, C.white[0], 5.3);
  for (const y of [24, 28, 40]) p.px(cx + 9, y + b, C.white[1], 19.5); p.line(cx - 9, 22 + b, cx - 4, 19 + b, C.white[4], 19.4);
  p.innerLines(0.4, 0.5); p.outline(0.85); return p;
}
// --- l'Oublié : humanoïde pâle, voûté, bras ballants, haillons ---------------------------------------------
function oublie(f, v) {
  const p = new Painter(SW, SH), b = BOB[f], sk = v ? C.paleB : C.pale, top = v ? C.ragGy : C.ragBr, bot = v ? C.ragBe : C.ragGr, hx = 24 - (v ? 1 : 0), hy = 34 + (v ? 3 : 0) + b, sw = SWAY[f];
  // jambes fléchies, pieds nus
  const L = [[36, 68, 30, 79, 31, 89], [41, 68, 45, 80, 44, 89]];
  for (const [x0, y0, x1, y1, x2, y2] of L) { p.limb(x0, y0, x1, y1, 3.8, 3.2, bot, 2); p.limb(x1, y1, x2, y2 - 4, 3.0, 2.2, bot, 2.2); p.limb(x2, y2 - 5, x2, y2, 2.0, 1.9, sk, 2.1); p.blob(x2 - 2.5, y2 + 1.2, 4.6, 2.2, sk, 3, { flat: 0.7 }); p.px(x1 - 1, y1, sk[2], 2.6); p.px(x1, y1 + 1, sk[2], 2.6); }
  for (const [x, y] of [[29, 84], [32, 85], [43, 85], [46, 84], [34, 83]]) p.poly([[x - 1.5, y - 3], [x + 1.5, y - 3], [x, y + 2]], bot, 2.3);
  // torse penché : ventre, cage thoracique
  p.blob(36, 62 + b, 8.5, 8.5, top, 5); p.blob(31, 52 + b, 9.5, 9, top, 6);
  const hem = [[27, 64 + b], [45, 62 + b], [46, 71], [43, 68], [41, 74], [38, 69], [35, 75], [32, 69], [29, 73]]; p.poly(hem, top, 6.5, { dome: 0.4, bias: -0.08 });
  p.poly([[26, 47 + b], [33, 50 + b], [29, 58 + b]], sk, 7, { bias: -0.05 }); p.line(28, 52 + b, 31, 52 + b, sk[1], 7.2); p.line(28, 55 + b, 30, 55 + b, sk[1], 7.2);
  p.limb(30, 62 + b, 44, 60 + b, 1.2, 1.2, C.leather, 7.5);
  // bras arrière puis bras avant, longs, mains griffues
  const arm = (sx, sy, ex, ey, hx2, hy2, z) => { p.limb(sx, sy, ex, ey, 2.6, 2.2, sk, z); p.limb(ex, ey, hx2, hy2, 2.2, 1.8, sk, z + 0.2); p.blob(hx2, hy2 + 1.5, 2.8, 2.6, sk, z + 0.4); for (const d of [-2.5, -0.5, 1.5]) p.line(hx2 + d, hy2 + 3, hx2 + d - 0.5, hy2 + 6.5, sk[2], z + 0.5); };
  if (v) { arm(39, 50 + b, 44, 62 + b, 50 + sw, 66 + b, 4); arm(26, 51 + b, 18, 60 + b, 12, 66 + b - sw, 12); }
  else { arm(39, 51 + b, 43, 65 + b, 40, 78 + b + sw, 4); arm(26, 51 + b, 20, 65 + b, 18, 78 + b - sw, 12); }
  p.blob(27, 48 + b, 4.6, 4, top, 11, { bias: -0.05 }); p.poly([[23, 50 + b], [31, 50 + b], [29, 56 + b], [26, 53 + b], [24, 57 + b]], top, 11.2, { bias: -0.1 });
  // cou tendu, tête en avant : orbites creuses, bouche ouverte
  p.limb(30, 45 + b, hx + 3, hy + 6, 3, 2.8, sk, 15); p.blob(hx, hy, 8.6, 9.6, sk, 20); p.blob(hx + 1, hy - 3, 8, 6.5, sk, 20.5, { bias: 0.06 });
  for (const ex of [hx - 6, hx]) { p.blob(ex + 1.5, hy + 1.8, 2.1, 1.7, C.dark, 22, { bias: -0.3 }); p.px(ex + 1, hy + 2, hex(0x8a3a3a), 23); p.line(ex - 1, hy - 1, ex + 3, hy - 1 + (ex < hx - 3 ? 1 : -1) * 0 , sk[1], 22.5); p.line(ex - 1, hy - 2, ex + 3, hy - 2, sk[4], 22.4); }
  p.px(hx - 3, hy + 3, C.dark[1], 23); p.px(hx - 2, hy + 4, C.dark[1], 23); p.line(hx + 3, hy + 2, hx + 2, hy + 8, sk[1], 22.2); p.line(hx - 8, hy + 3, hx - 7, hy + 7, sk[1], 22.2); p.line(hx - 4, hy - 8, hx + 3, hy - 9, sk[4], 22.2); p.line(hx + 6, hy - 5, hx + 8, hy + 1, sk[0], 22.2);
  p.poly([[hx - 6, hy + 6], [hx, hy + 6], [hx - 0.5, hy + 9.6], [hx - 5, hy + 9.6]], C.dark, 22, { bias: -0.3 }); for (const x of [hx - 5, hx - 3, hx - 1]) p.px(x, hy + 6, sk[4], 23); p.px(hx - 4, hy + 9, sk[3], 23); p.px(hx - 2, hy + 9, sk[3], 23);
  p.px(hx - 2, hy + 3, sk[1], 22); p.line(hx + 4, hy + 3, hx + 5, hy + 6, sk[1], 21);
  if (!v) for (const [x, y, l] of [[hx + 2, hy - 10, 4], [hx + 5, hy - 9, 6], [hx + 7, hy - 6, 7], [hx - 1, hy - 10, 3], [hx + 8, hy - 2, 5]]) p.line(x, y, x + 2, y - l * 0.3 + l, C.white[2], 21.5);
  for (const y of [49, 52, 55, 58]) p.line(27, y + b, 31 + (y > 54 ? 2 : 0), y + b + 1, sk[1], 7.3);
  for (const [x, y] of [[33, 55], [38, 60], [35, 66], [41, 57], [30, 59]]) { p.px(x, y + b, C.dark[1], 6.8); p.px(x + 1, y + b, top[0], 6.8); }
  for (const [x, y] of [[33, 47], [36, 46], [39, 47], [41, 49]]) p.px(x, y + b, sk[3], 11.5); // vertèbres qui saillent sous la peau
  for (const [x0, y0, x1, y1] of L.map(l => [l[2], l[3], l[4], l[5] - 5])) p.line(x0 + 1, y0 + 2, x1 + 1, y1, bot[0], 2.25);
  p.innerLines(0.35, 0.5); p.outline(0.85); return p;
}
// --- le chevalier du Roi : plates gris canon, heaume fermé à cimier, cape cramoisie, épée à Souvenir qui luit ---
function chevalier(f) {
  const p = new Painter(SW, SH), b = BOB[f], cx = 30, sw = SWAY[f];
  p.poly([[cx - 12, 40 + b], [cx + 12, 40 + b], [cx + 19 + sw, 86], [cx + 10, 90], [cx - 10, 90], [cx - 18 - sw, 85]], C.crimson, 0.5, { dome: 0.55, bias: -0.1 });
  for (let x = cx - 14; x <= cx + 15; x += 5) p.line(x, 56, x + (x - cx) * 0.12, 88, C.crimson[0], 0.6);
  legs(p, cx, 62, 4.4, C.gun, C.gun, { sp: 6 }); for (const s of [-1, 1]) { p.blob(cx + s * 6, 77, 4.2, 3.2, C.gunL, 3.2); p.blob(cx + s * 5, 66, 4.8, 5, C.gunL, 3.1); }
  p.poly([[cx - 4, 60 + b], [cx + 4, 60 + b], [cx + 3, 71], [cx - 3, 71]], C.crimson, 4.5, { dome: 0.4 });
  p.blob(cx, 50 + b, 11.5, 11, C.gun, 6); p.blob(cx, 47 + b, 9, 7, C.gunL, 6.5); p.line(cx, 42 + b, cx, 58 + b, C.gun[1], 7); p.rect(cx - 10, 59 + b, 20, 3, C.leather, 8, { cyl: 0.4 });
  for (const y of [53, 56]) p.line(cx - 8, y + b, cx + 8, y + b, C.gun[1], 7);
  p.blob(cx + 13, 43 + b, 7.5, 6.5, C.gunL, 9); p.blob(cx - 13, 43 + b, 8, 7, C.gunL, 12); p.blob(cx - 14, 41 + b, 4.4, 3.2, C.gunL, 12.5, { bias: 0.14 });
  p.limb(cx + 14, 47 + b, cx + 17, 57 + b, 3.8, 3.5, C.gun, 8.5); p.limb(cx + 17, 57 + b, cx + 16, 66 + b, 3.5, 3.3, C.gunL, 8.6); p.blob(cx + 16, 68 + b, 3.4, 3.2, C.gun, 8.7);
  p.limb(cx - 14, 47 + b, cx - 16, 57 + b, 3.8, 3.5, C.gun, 10); p.limb(cx - 16, 57 + b, cx - 11, 65 + b, 3.5, 3.2, C.gunL, 11); p.blob(cx - 10, 66 + b, 3.6, 3.4, C.gun, 14);
  // l'épée : lame large, pointée vers le bas, qui luit d'un violet pâle
  p.limb(cx - 14, 62 + b, cx - 6, 70 + b, 1.5, 1.5, C.steelD, 13); p.limb(cx - 5, 60 + b, cx - 13, 71 + b, 1.6, 1.6, C.gun, 15);
  p.limb(cx - 7, 68 + b, cx + 20, 90 + b, 2.6, 1.2, C.glowV, 16, { em: 1, cyl: 0.5 });
  p.blob(cx, 38 + b, 8, 4, C.crimson, 18, { bias: 0.05 }); p.blob(cx + 6, 40 + b, 6, 3.6, C.crimson, 18.2);
  p.blob(cx, 25 + b, 10, 11.5, C.gun, 20); p.rect(cx - 8, 23 + b, 15, 9, C.steelD, 21, { cyl: 0.9 }); for (let x = cx - 6; x <= cx + 4; x += 2) p.line(x, 26 + b, x, 30 + b, hex(0x07080c), 22);
  p.line(cx - 8, 22 + b, cx + 6, 22 + b, C.gunL[4], 22); p.line(cx - 1, 14 + b, cx - 1, 21 + b, C.gunL[4], 23);
  p.poly([[cx - 2, 15 + b], [cx + 2, 10 + b], [cx + 9, 9 + b], [cx + 12 + sw, 13 + b], [cx + 7, 13 + b], [cx + 3, 16 + b]], C.hairD, 23.5, { bias: 0.1 });
  for (const [x, y] of [[cx - 15, 41], [cx + 15, 41], [cx - 4, 18], [cx + 3, 18], [cx - 4, 46], [cx + 5, 46]]) p.px(x, y + b, C.gunL[4], 24);
  p.line(cx - 9, 34 + b, cx + 8, 34 + b, C.steelD[0], 19.5); for (const s of [-1, 1]) { p.line(cx + s * 6 - 2, 72, cx + s * 6 + 2, 72, C.gun[0], 3.3); p.px(cx + s * 6, 78, C.gunL[4], 3.4); }
  p.innerLines(0.4, 0.5); p.outline(0.85); return p;
}

const DEFS = { gardien, archere, mage, soigneuse, oublieA: f => oublie(f, 0), oublieB: f => oublie(f, 1), chevalier };
export const NOMS = Object.keys(DEFS);
const cache = {};
// renvoie l'atlas (couleur, normal map, émissif) des 4 images d'attente
export function sheet(name) { if (!cache[name]) cache[name] = bake([0, 1, 2, 3].map(f => DEFS[name](f))); return cache[name]; }
