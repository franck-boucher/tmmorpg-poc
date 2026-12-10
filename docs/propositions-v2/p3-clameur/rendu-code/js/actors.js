// Personnages et monstres DESSINÉS PAR LE CODE (aucune image, aucune IA d'image).
// Chaque design = une fonction (peintre, frame) -> formes. 4 frames d'attente : respiration, balancement, clignement.
import { Painter, ramp, bake, hex } from './painter.js';

// ---- palettes (rampes sombre -> clair) ------------------------------------------------------------
const SKIN = ramp(0x5a2f2a, 0x9a5b45, 0xd08c68, 0xf0bf93);
const SKIN2 = ramp(0x3a2220, 0x6e4031, 0xa36a4c, 0xcf9670);
const STEEL = ramp(0x232533, 0x464b63, 0x7a829c, 0xb7c0d2, 0xeef2f6);
const RED = ramp(0x3a0f1c, 0x6e1a26, 0xa8302e, 0xd9573f);
const GOLD = ramp(0x4a2a12, 0x8a5a1c, 0xc99234, 0xf2d27a);
const LEATHER = ramp(0x2a1a14, 0x4f3123, 0x7a4e32, 0xa57549);
const GREEN = ramp(0x14261e, 0x24452e, 0x3c6b3a, 0x6b9a4c);
const MOSS = ramp(0x1d2a1a, 0x34472a, 0x56683a, 0x83905a);
const PURPLE = ramp(0x1e1230, 0x37204f, 0x573579, 0x8a5aa6);
const NIGHT = ramp(0x120c1e, 0x241838, 0x3a2a55);
const CREAM = ramp(0x5c5048, 0x9a8c7a, 0xcfc2a8, 0xf4ecd8);
const TEAL = ramp(0x0f2d33, 0x1b5258, 0x2f8682, 0x5fbfae);
const HAIR_DARK = ramp(0x1a1014, 0x35202a, 0x55343a);
const HAIR_RED = ramp(0x3a120e, 0x76261a, 0xb0482a, 0xdc7440);
const HAIR_PALE = ramp(0x6a5636, 0xa88c58, 0xdcc48a, 0xf6e8b8);
const WOOD = ramp(0x2a170e, 0x4d2c18, 0x744827, 0x9a6a3a);
const BONE = ramp(0x5a5040, 0x9a8a6a, 0xd2c4a0, 0xf4ecd2);
const FUR = ramp(0x1a1110, 0x33211b, 0x523528, 0x77513a);
const SLIME_G = ramp(0x10332a, 0x1d5a44, 0x2f8c5c, 0x5fc07a, 0xa8e8a0);
const SLIME_V = ramp(0x2a1036, 0x4a1d5c, 0x7a3488, 0xb062b0, 0xe6a6d8);
const ORB = ramp(0x3a7ac8, 0x6ab8f0, 0xb8f0ff, 0xffffff);
const FLAME = ramp(0xb0401a, 0xf08a2a, 0xffd060, 0xfff4c0);
const EYE = hex(0x1a1222), WHITE = hex(0xf4f0ea);
// ---- palettes CLAMEUR : une matière par peuple ----------------------------------------------------
const COPPER = ramp(0x3a1a10, 0x6e3418, 0xa85a26, 0xd88a3c, 0xf6c070);     // cuivre martelé (Hautegueules)
const VERDI = ramp(0x1c3430, 0x2e5a4e, 0x4a8a72, 0x7cbc98);                 // vert-de-gris des trompes
const FELT = ramp(0x120f26, 0x221c46, 0x343070, 0x4c4a9c, 0x7470c0);        // feutre indigo (Feutrés)
const CRIMSON = ramp(0x3a0a14, 0x6e1420, 0xa8242a, 0xd8443a);
const SAFFRON = ramp(0x6a3a0a, 0xb06a14, 0xe8a42a, 0xffd460);
const BRONZE = ramp(0x3a2410, 0x6a4a1c, 0xa47a30, 0xd8b058, 0xfae6a0);
const STONEP = ramp(0x3a3436, 0x5e5654, 0x8a7e72, 0xb2a490, 0xd6c8ae);     // pierre gris-ocre (Burinés)
const MUDFUR = ramp(0x1e1618, 0x3a2e2c, 0x5e5048, 0x8a7a68, 0xb0a08a);
const BANDAGE = ramp(0x6a5e50, 0xa89a82, 0xd8ccb2, 0xf4ecd8);
const STORM = ramp(0x4a6ad0, 0x8ab8ff, 0xd8f0ff, 0xffffff);
const AMBER = ramp(0x8a3a0a, 0xe07a1c, 0xffb040, 0xffe6a0);

// ---- squelette commun d'un bipède (32 x 40, pieds en y = 39) ---------------------------------------
function biped(p, f, d) {
  const b = f === 1 || f === 2 ? 1 : 0; // respiration : le haut du corps descend d'1 px
  const sway = [0, 1, 1, 0][f];
  if (d.back) d.back(p, b, sway);
  // jambes et bottes
  if (!d.robe) {
    p.rect(12, 30, 3, 6, d.pants, 1, { cyl: 0.7 });
    p.rect(17, 30, 3, 6, d.pants, 1, { cyl: 0.7 });
    p.rect(11, 35, 4, 5, d.boots, 1.2, { cyl: 0.6, bias: -0.05 });
    p.rect(17, 35, 4, 5, d.boots, 1.2, { cyl: 0.6, bias: -0.05 });
  }
  // bras arrière
  p.rect(8, 22 + b, 3, 8, d.sleeve, 1.5, { cyl: 0.8, bias: -0.12 });
  p.blob(9.5, 30.5 + b, 1.7, 1.7, d.skin, 1.6, { bias: -0.1 });
  // torse
  p.blob(16, 25.5 + b, 6.6, 6.2, d.top, 2, { clip: (x, y) => y <= 31 + b });
  if (d.robe) p.poly([[10, 27 + b], [22, 27 + b], [24, 39], [8, 39]], d.robe, 2.1, { dome: 0.6 });
  if (d.belt) p.rect(10, 29 + b, 12, 2, d.belt, 2.5, { cyl: 0.9 });
  if (d.chest) d.chest(p, b);
  // tête
  p.blob(16, 15 + b, 5.6, 5.4, d.skin, 3);
  if (d.hair) p.blob(16, 12.6 + b, 6.3, 4.8, d.hair, 4, { clip: (x, y) => y < 14 + b || x < 11 || x > 20 });
  // yeux (2 px de haut ; clignement en frame 3)
  if (!d.noEyes) {
    if (f === 3) { p.px(14, 16 + b, d.skin[0], 60); p.px(18, 16 + b, d.skin[0], 60); }
    else { for (const ex of [14, 18]) { p.px(ex, 15 + b, EYE, 60); p.px(ex, 16 + b, d.eye || EYE, 60); } }
  }
  if (d.head) d.head(p, b, f);
  // bras avant
  p.rect(21.5, 22 + b, 3, 8, d.sleeve, 5, { cyl: 0.8 });
  p.blob(23, 30.5 + b, 1.8, 1.8, d.skin, 5.1);
  if (d.front) d.front(p, b, f, sway);
}

const DESIGNS = {
  // GUERRIER (tank) : armure, cape rouge, bouclier, épée
  guerrier: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN, pants: LEATHER, boots: STEEL, sleeve: STEEL, top: STEEL, belt: LEATHER, noEyes: false, eye: hex(0x3a6ea8),
      back(p, b, s) { p.poly([[10, 20 + b], [22, 20 + b], [24 + s, 37], [8 + s, 37]], RED, 0, { dome: 0.5, bias: -0.1 }); },
      chest(p, b) { p.poly([[13, 22 + b], [19, 22 + b], [18, 29 + b], [14, 29 + b]], RED, 2.4, { dome: 0.4 }); p.px(16, 24 + b, GOLD[3], 2.6); p.px(16, 25 + b, GOLD[2], 2.6); },
      head(p, b) {
        p.blob(16, 12.8 + b, 6.4, 5.4, STEEL, 4, { clip: (x, y) => y < 14 + b || x < 12 || x > 19 });
        p.rect(11, 14 + b, 10, 1, [STEEL[1]], 4.5); // bord du heaume
        p.poly([[16, 3 + b], [19, 2 + b], [21, 6 + b], [17, 8 + b]], RED, 4.6, { dome: 0.6 }); // plumet
      },
      front(p, b, f) {
        // épée tenue droite
        p.rect(24, 9 + b, 2, 19, STEEL, 6, { cyl: 0.9, bias: 0.05 });
        p.px(24, 8 + b, STEEL[3], 6); p.rect(21, 27 + b, 8, 2, GOLD, 6.2, { cyl: 0.3 }); p.rect(24, 29 + b, 2, 3, LEATHER, 6.1);
        // bouclier côté gauche, devant le corps
        p.blob(9, 27 + b, 5.6, 6.8, STEEL, 7, { flat: 0.8 });
        p.blob(9, 27 + b, 4.3, 5.4, RED, 7.2, { flat: 0.6 });
        p.poly([[5, 24 + b], [9, 28 + b], [13, 24 + b], [13, 26 + b], [9, 30 + b], [5, 26 + b]], GOLD, 7.3, { dome: 0.3 }); p.blob(9, 31.5 + b, 1.4, 1.4, GOLD, 7.35); // chevron + rivet
      },
    });
  } },
  // ARCHÈRE : capuche et cape vertes, cuir, arc, carquois
  archere: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN, pants: LEATHER, boots: LEATHER, sleeve: GREEN, top: LEATHER, belt: WOOD, hair: HAIR_RED, eye: hex(0x2f6a3a),
      back(p, b, s) {
        p.poly([[9, 19 + b], [23, 19 + b], [24 + s, 36], [8 + s, 36]], GREEN, 0, { dome: 0.5, bias: -0.1 });
        p.rect(19, 15 + b, 4, 11, WOOD, 0.5, { cyl: 0.7 }); // carquois
        for (const [x, c] of [[19, CREAM[3]], [20, RED[3]], [22, CREAM[2]]]) { p.px(x, 13 + b, c, 0.6); p.px(x, 14 + b, c, 0.6); }
      },
      chest(p, b) { p.line(11, 22 + b, 20, 30 + b, WOOD[1], 2.6); },
      head(p, b) {
        p.blob(16, 12.4 + b, 7, 5.6, GREEN, 4.2, { clip: (x, y) => y < 13 + b || x < 11 || x > 20 });
        p.poly([[9, 13 + b], [11, 13 + b], [11, 21 + b], [9, 19 + b]], GREEN, 4.1, { dome: 0.5 });
        p.rect(11, 13 + b, 2, 6, HAIR_RED, 3.5, { cyl: 0.5 }); // mèche
      },
      front(p, b) {
        // arc tenu verticalement
        const pts = []; for (let t = 0; t <= 1.0001; t += 0.04) { const y = 8 + t * 30, x = 25 + Math.sin(t * Math.PI) * 4.5; pts.push([x, y + b]); }
        for (let i = 0; i < pts.length - 1; i++) { p.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], WOOD[2], 6); p.line(pts[i][0] + 1, pts[i][1], pts[i + 1][0] + 1, pts[i + 1][1], WOOD[1], 5.9); }
        p.line(25, 8 + b, 25, 38 + b, CREAM[2], 5.8);
        p.rect(28, 21 + b, 2, 4, LEATHER, 6.2);
      },
    });
  } },
  // MAGE : robe nocturne, grand chapeau, bâton à orbe lumineuse (émissif -> bloom)
  mage: { w: 32, h: 40, draw(p, f) {
    const pulse = [0.7, 0.85, 1.0, 0.85][f];
    biped(p, f, {
      skin: SKIN2, sleeve: PURPLE, top: PURPLE, robe: PURPLE, hair: HAIR_DARK, eye: hex(0x8a6ad0),
      chest(p, b) { p.line(12, 22 + b, 16, 27 + b, GOLD[2], 2.3); p.line(20, 22 + b, 16, 27 + b, GOLD[2], 2.3); p.rect(15, 28 + b, 2, 11 - b, GOLD, 2.3, { cyl: 0.3 }); },
      head(p, b, f) {
        p.blob(16, 11 + b, 9.5, 2.4, NIGHT, 5, { flat: 0.5 }); // bord du chapeau
        p.poly([[11, 11 + b], [21, 11 + b], [19, 3 + b], [23 + (f === 2 ? 1 : 0), 0 + b], [16, 2 + b]], NIGHT, 5.2, { dome: 0.6 });
        p.rect(11, 9 + b, 10, 1, GOLD, 5.3, { cyl: 0.5 });
      },
      front(p, b) {
        p.rect(24, 10 + b, 2, 29 - b, WOOD, 4.8, { cyl: 0.8 });
        p.blob(25, 8 + b, 2.6, 2.6, ORB, 6.5, { em: pulse, bias: 0.15 });
        p.px(24, 7 + b, hex(0xffffff), 7, 1);
      },
    });
  } },
  // SOIGNEUSE : robe claire, liseré sarcelle, lanterne au bâton (émissive, chaude)
  soigneuse: { w: 32, h: 40, draw(p, f) {
    const flick = [0.85, 1.0, 0.8, 0.95][f];
    biped(p, f, {
      skin: SKIN, sleeve: CREAM, top: CREAM, robe: CREAM, belt: TEAL, hair: HAIR_PALE, eye: hex(0x2f8682),
      back(p, b) { p.rect(10, 13 + b, 12, 15, HAIR_PALE, 0, { cyl: 0.6, bias: -0.15 }); }, // cheveux longs
      chest(p, b) { p.rect(10, 37, 12, 2, TEAL, 2.4, { cyl: 0.9 }); p.blob(16, 24 + b, 1.5, 1.5, TEAL, 2.5); },
      head(p, b) { p.rect(11, 11 + b, 10, 1, GOLD, 4.5, { cyl: 0.6 }); p.px(16, 10 + b, TEAL[3], 4.6); },
      front(p, b, f, s) {
        p.rect(25, 8 + b, 2, 31 - b, WOOD, 4.8, { cyl: 0.8 });
        p.line(26, 9 + b, 29, 9 + b, WOOD[2], 5);
        p.line(29, 10 + b, 29 + s, 12 + b, GOLD[1], 5);
        p.rect(28 + s, 13 + b, 3, 4, FLAME, 6, { em: flick, cyl: 0.5 });
        p.rect(28 + s, 12 + b, 3, 1, GOLD, 6.1); p.rect(28 + s, 17 + b, 3, 1, GOLD, 6.1);
      },
    });
  } },
  // BOURBE : gelée, écrasement-étirement en attente
  bourbe: { w: 30, h: 24, draw(p, f, v) {
    const R = v === 'v' ? SLIME_V : SLIME_G;
    const sq = [0, 1, 2, 1][f];
    const rx = 11 + sq * 0.7, ry = 9 - sq * 0.5, cy = 23 - ry;
    p.blob(15, cy, rx, ry, R, 1, { clip: (x, y) => y <= 22, dither: true });
    p.blob(13, cy + 1, 4.5, 3.5, v === 'v' ? FLAME : GOLD, 1.5, { em: 0.35, bias: 0.1 }); // noyau
    p.blob(10, cy - ry * 0.5, 2.2, 1.4, [R[4]], 2); // reflet
    const ey = Math.round(cy - 1);
    for (const ex of [11, 18]) { p.rect(ex, ey - 1, 3, 3, [WHITE], 3); p.px(ex + (ex < 15 ? 0 : 0), ey, EYE, 4); p.px(ex, ey - 1, EYE, 4); }
  } },
  // SANGLIER CORNU (monstre lourd) : vue de profil vers la gauche
  sanglier: { w: 48, h: 36, draw(p, f) {
    const br = f === 1 || f === 2 ? 0.6 : 0;
    // pattes
    for (const [x, z] of [[14, 0.5], [34, 0.5], [18, 3], [38, 3]]) { p.rect(x, 26, 4, 8, FUR, z, { cyl: 0.7, bias: z < 1 ? -0.15 : 0 }); p.rect(x, 33, 4, 2, BONE, z + 0.1, { cyl: 0.4 }); }
    // corps
    p.blob(28, 19, 15, 9 + br, FUR, 2, { dither: true });
    p.poly([[16, 12], [24, 7 - br], [34, 7 - br], [42, 12], [30, 13]], ramp(0x0f0a0a, 0x2a1a16, 0x47302a), 2.6, { dome: 0.5 }); // crinière
    p.line(43, 16, 46, 13, FUR[1], 2); // queue
    // tête
    p.blob(11, 21, 7.5, 6.5, FUR, 4);
    p.rect(2, 21, 6, 5, ramp(0x3a2420, 0x6a4034, 0x8a5848), 4.5, { cyl: 0.5 }); // groin
    p.px(3, 23, EYE, 5); p.px(5, 23, EYE, 5);
    p.poly([[5, 25], [7, 25], [4, 19], [3, 20]], BONE, 5, { dome: 0.4 }); // défense
    p.poly([[12, 15], [15, 14], [19, 6], [22, 3], [20, 9], [16, 16]], BONE, 3.5, { dome: 0.5 }); // corne arrière
    p.poly([[8, 15], [11, 14], [12, 8], [9, 4], [10, 9], [7, 15]], BONE, 4.2, { dome: 0.5 }); // corne avant
    p.px(9, 19, hex(0xff5a2a), 6, 1); p.px(10, 19, hex(0xffb050), 6, 1); // oeil braise (émissif)
  } },
  // ===== CLAMEUR : les métiers de franche ===================================================
  // PORTE-PAVOIS (protection) : grand pavois rectangulaire rayé cramoisi et safran, cuivre, gorge peinte
  portePavois: { w: 34, h: 42, draw(p, f) {
    biped(p, f, {
      skin: SKIN, pants: LEATHER, boots: COPPER, sleeve: COPPER, top: COPPER, belt: LEATHER, eye: hex(0x3a2a20),
      back(p, b, s) { p.poly([[10, 20 + b], [22, 20 + b], [23 + s, 34], [9 + s, 34]], CRIMSON, 0, { dome: 0.5, bias: -0.12 }); },
      chest(p, b) { p.rect(13, 21 + b, 6, 1, [CRIMSON[2]], 2.5); p.rect(14, 22 + b, 4, 1, [CRIMSON[1]], 2.5); }, // gorge peinte
      head(p, b) {
        p.blob(16, 12.4 + b, 6.2, 5.0, STEEL, 4, { clip: (x, y) => y < 13 + b || x < 12 || x > 19 }); // cabasset d'acier
        p.rect(10, 13 + b, 12, 1, [STEEL[1]], 4.5);
        p.poly([[15, 8 + b], [17, 8 + b], [18, 2 + b], [16, 1 + b]], CRIMSON, 4.6, { dome: 0.5 }); // plumet cramoisi
      },
      front(p, b) {
        // lance courte derrière le pavois
        p.rect(25, 4 + b, 1, 30, WOOD, 6, { cyl: 0.5 }); p.poly([[24, 4 + b], [26, 4 + b], [25, 0 + b]], STEEL, 6.1, { dome: 0.3 });
        // PAVOIS : grand bouclier rectangulaire, bords de cuivre, bandes cramoisi / safran
        p.rect(3, 19 + b, 14, 22 - b, COPPER, 7, { cyl: 0.35 });
        for (let i = 0; i < 4; i++) p.rect(4 + i * 3.25, 20 + b, 3.25, 20 - b, i % 2 ? SAFFRON : CRIMSON, 7.2, { cyl: 0.3, tilt: 0.05 });
        p.rect(4, 29 + b, 12, 2, COPPER, 7.3, { cyl: 0.2 });
        p.blob(10, 30 + b, 1.6, 1.6, BRONZE, 7.4);
      },
    });
  } },
  // SANS-BRUIT (lame) : feutre indigo, capuche, foulard sur la bouche, deux dagues
  sansBruit: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN2, pants: FELT, boots: LEATHER, sleeve: FELT, top: FELT, belt: LEATHER, eye: hex(0xd8c070),
      back(p, b, s) { p.poly([[9, 19 + b], [23, 19 + b], [25 + s, 37], [7 + s, 37]], FELT, 0, { dome: 0.5, bias: -0.15 }); },
      chest(p, b) { p.line(11, 23 + b, 20, 29 + b, LEATHER[1], 2.6); },
      head(p, b) {
        p.blob(16, 12.6 + b, 7.0, 6.2, FELT, 4.2, { clip: (x, y) => y < 14 + b || x < 11 || x > 20 }); // capuche
        p.poly([[9, 13 + b], [11, 13 + b], [11, 22 + b], [9, 20 + b]], FELT, 4.1, { dome: 0.5 });
        p.rect(11, 17 + b, 10, 3, ramp(0x241e3c, 0x3a3460, 0x58528a), 4.3, { cyl: 0.6 }); // foulard
      },
      front(p, b) {
        p.line(24, 27 + b, 29, 21 + b, STEEL[3], 6); p.line(25, 27 + b, 30, 21 + b, STEEL[2], 5.9); p.rect(22, 28 + b, 3, 2, LEATHER, 6.1);
        p.line(6, 30 + b, 2, 25 + b, STEEL[3], 1.4);
      },
    });
  } },
  // ACCORDEUR (soin) : robe claire, liseré safran, grand diapason de bronze qui vibre (émissif)
  accordeur: { w: 32, h: 42, draw(p, f) {
    const hum = [0.55, 0.8, 1.0, 0.8][f];
    biped(p, f, {
      skin: SKIN, sleeve: CREAM, top: CREAM, robe: CREAM, belt: SAFFRON, hair: HAIR_RED, eye: hex(0x2f6a3a),
      back(p, b) { p.rect(10, 13 + b, 12, 12, HAIR_RED, 0, { cyl: 0.6, bias: -0.15 }); },
      chest(p, b) { p.rect(10, 37, 12, 2, SAFFRON, 2.4, { cyl: 0.9 }); p.blob(16, 24 + b, 1.5, 1.5, BRONZE, 2.5); },
      head(p, b) { p.rect(11, 11 + b, 10, 1, BRONZE, 4.5, { cyl: 0.6 }); },
      front(p, b) {
        p.rect(25, 14 + b, 2, 27 - b, BRONZE, 4.8, { cyl: 0.8 });        // manche
        p.rect(22, 6 + b, 2, 9, BRONZE, 5, { cyl: 0.7, em: hum * 0.5 }); // branches du diapason
        p.rect(28, 6 + b, 2, 9, BRONZE, 5, { cyl: 0.7, em: hum * 0.5 });
        p.rect(22, 14 + b, 8, 2, BRONZE, 5.1, { cyl: 0.3 });
        p.px(21, 7 + b, AMBER[3], 5.2, hum); p.px(31, 9 + b, AMBER[3], 5.2, hum); // la note qui vibre
      },
    });
  } },
  // FULMINANT (mage) : manteau cuivré, col haut, éclair tenu dans la main (émissif)
  fulminant: { w: 32, h: 40, draw(p, f) {
    const zap = [0.6, 1.0, 0.7, 0.9][f];
    biped(p, f, {
      skin: SKIN2, sleeve: COPPER, top: COPPER, robe: ramp(0x3a1a10, 0x6e3418, 0x9a5022, 0xc8762e), belt: LEATHER, hair: HAIR_DARK, eye: hex(0x8ab8ff),
      chest(p, b) { p.rect(15, 22 + b, 2, 17 - b, BRONZE, 2.3, { cyl: 0.3 }); p.rect(11, 20 + b, 10, 2, COPPER, 2.4, { cyl: 0.5 }); },
      head(p, b, f) { p.rect(11, 9 + b, 10, 2, HAIR_DARK, 4.4, { cyl: 0.5 }); p.px(12 + (f % 2), 8 + b, HAIR_DARK[2], 4.5); },
      front(p, b, f) {
        const z = [[26, 18], [24, 22], [27, 24], [25, 29]];
        for (let i = 0; i < z.length - 1; i++) p.line(z[i][0] + (f % 2), z[i][1] + b, z[i + 1][0] + (f % 2), z[i + 1][1] + b, STORM[2], 7, zap);
        p.blob(25 + (f % 2), 18 + b, 1.6, 1.6, STORM, 7.1, { em: zap });
      },
    });
  } },
  // CHIEN DE SAPE : chien de tranchée maigre, poil boueux, oreilles bandées (profil vers la droite)
  chienSape: { w: 38, h: 28, draw(p, f) {
    const br = f === 1 || f === 2 ? 0.5 : 0;
    for (const [x, z] of [[8, 0.5], [24, 0.5], [11, 3], [27, 3]]) { p.rect(x, 18, 3, 9, MUDFUR, z, { cyl: 0.7, bias: z < 1 ? -0.15 : 0 }); }
    p.blob(18, 15, 12, 5.5 + br, MUDFUR, 2, { dither: true });
    for (let i = 0; i < 4; i++) p.line(10 + i * 4, 12, 11 + i * 4, 17, MUDFUR[1], 2.2); // côtes
    p.line(5, 13, 1, 8 + (f % 2), MUDFUR[2], 1.5); // queue
    p.blob(30, 11, 5.5, 4.5, MUDFUR, 4);
    p.rect(33, 11, 5, 3.5, MUDFUR, 4.4, { cyl: 0.5 }); // museau
    p.px(37, 11, EYE, 5);
    p.rect(26, 5, 4, 3, BANDAGE, 4.6, { cyl: 0.5 }); p.rect(27, 4, 2, 2, BANDAGE, 4.6); // oreille bandée
    p.px(31, 9, hex(0xffc040), 5, 0.8); // oeil
    p.line(33, 14, 37, 14, BONE[3], 4.6); // crocs
  } },
  // GUEULARD DÉSERTEUR : grand soldat en cuivre cabossé, trompe de guerre tordue
  gueulard: { w: 40, h: 48, draw(p, f) {
    const b = f === 1 || f === 2 ? 1 : 0;
    p.rect(14, 36, 5, 12, LEATHER, 1, { cyl: 0.7 }); p.rect(21, 36, 5, 12, LEATHER, 1, { cyl: 0.7 });
    p.rect(13, 44, 6, 4, COPPER, 1.2); p.rect(21, 44, 6, 4, COPPER, 1.2);
    p.rect(9, 22 + b, 4, 12, COPPER, 1.5, { cyl: 0.8, bias: -0.1 });
    p.blob(20, 29 + b, 10, 9, COPPER, 2, { clip: (x, y) => y <= 38, dither: true }); // cuirasse cabossée
    p.line(14, 26 + b, 19, 33 + b, COPPER[0], 2.1); p.line(23, 25 + b, 25, 30 + b, COPPER[0], 2.1);
    p.rect(11, 36, 18, 3, LEATHER, 2.3, { cyl: 0.9 });
    p.blob(20, 16 + b, 6, 6, SKIN2, 3);
    p.blob(20, 13 + b, 6.6, 4.6, COPPER, 3.5, { clip: (x, y) => y < 14 + b || x < 15 || x > 24 });
    p.rect(15, 19 + b, 10, 2, [CRIMSON[2]], 3.6); // gorge peinte
    p.px(18, 16 + b, EYE, 4); p.px(22, 16 + b, EYE, 4);
    // trompe de guerre : embouchure à la bouche, pavillon vers la droite
    const pts = [[22, 18], [27, 15], [31, 10], [34, 6]];
    for (let i = 0; i < pts.length - 1; i++) { p.line(pts[i][0], pts[i][1] + b, pts[i + 1][0], pts[i + 1][1] + b, VERDI[2], 5); p.line(pts[i][0], pts[i][1] + 1 + b, pts[i + 1][0], pts[i + 1][1] + 1 + b, VERDI[1], 4.9); }
    p.blob(36, 4 + b, 4, 4, VERDI, 5.2, { flat: 0.6 });
    p.blob(36.5, 4 + b, 2.2, 2.2, ramp(0x0a1410, 0x14281e), 5.3);
    p.rect(27, 22 + b, 4, 10, COPPER, 5, { cyl: 0.8 }); p.blob(29, 21 + b, 2, 2, SKIN2, 5.1);
  } },
  // BANNIÈRE de franche (cramoisi et safran, frange dorée), 4 frames de vent
  banniere: { w: 30, h: 60, draw(p, f) {
    p.rect(3, 2, 2, 58, WOOD, 1, { cyl: 0.6 }); p.poly([[2, 3], [6, 3], [4, 0]], BRONZE, 1.1, { dome: 0.3 });
    const wv = (x) => Math.round(Math.sin(x * 0.35 + f * 1.6) * 1.6);
    for (let x = 5; x < 29; x++) {
      const y0 = 5 + wv(x), len = 22 - Math.floor((x - 5) * 0.18);
      for (let y = 0; y < len; y++) {
        const band = Math.floor((y + (x - 5) * 0.25) / 4) % 2;
        const R = band ? SAFFRON : CRIMSON;
        const sh = Math.sin(x * 0.35 + f * 1.6 + 1.2) * 0.4;
        p.set(x, y0 + y, 2, p.shade(x, y0 + y, [sh, 0.2, 0.9], R, 0, true), sh, 0.2, 0.9);
      }
      if (x % 2 === 0) p.px(x, y0 + len, BRONZE[3], 3);
    }
  } },
  // NUAGE D'ORAGE (Clameur du Fulminant « Le ciel répond ») : masse sombre, éclairs émissifs
  nuage: { w: 72, h: 34, draw(p, f) {
    const C = ramp(0x1a1428, 0x2e2644, 0x4a4064, 0x6e6488, 0x9a90b0);
    for (const [x, y, rx, ry] of [[36, 20, 24, 9], [20, 18, 12, 9], [52, 17, 13, 10], [30, 10, 12, 10], [45, 8, 12, 9], [37, 4, 9, 6]]) p.blob(x, y, rx, ry, C, 1 + y * 0.01, { dither: true, flat: 0.8 });
    const bolts = [[[22, 22], [19, 27], [23, 29], [20, 34]], [[40, 24], [43, 28], [39, 30], [42, 34]], [[55, 21], [52, 26], [56, 28]]];
    bolts.forEach((bl, k) => { if ((f + k) % 2 === 0) for (let i = 0; i < bl.length - 1; i++) { p.line(bl[i][0], bl[i][1], bl[i + 1][0], bl[i + 1][1], STORM[3], 5, 1); p.line(bl[i][0] + 1, bl[i][1], bl[i + 1][0] + 1, bl[i + 1][1], STORM[2], 4.9, 1); } });
    for (let i = 0; i < 12; i++) { const x = 14 + ((i * 37 + f * 11) % 46), y = 18 + ((i * 13) % 6); if ((i + f) % 3 === 0) p.px(x, y, STORM[1], 4, 0.7); }
  } },
  // curseur de sélection
  curseur: { w: 11, h: 9, draw(p, f) {
    p.poly([[0, 0], [10, 0], [5, 7]], GOLD, 1, { dome: 0.3, em: 0.9, bias: 0.15 });
    p.noOutline.fill(0);
  } },
};

export function makeActorSheet(kind, variant) {
  const d = DESIGNS[kind];
  const frames = [];
  for (let f = 0; f < 4; f++) {
    const p = new Painter(d.w, d.h);
    d.draw(p, f, variant);
    if (!['bourbe', 'banniere', 'nuage'].includes(kind)) p.innerLines(0.9);
    p.outline(kind === 'curseur' ? 0.3 : kind === 'nuage' ? 0.25 : 0.55);
    frames.push(p);
  }
  return bake(frames);
}

export const ACTOR_KINDS = Object.keys(DESIGNS);

// ---- le Fracas pétrifié : grand décor de fond, peint par le code comme les sprites -------------------------
// Un héros du Grand Fracas, agenouillé, une main au sol, l'autre portant sa trompe de guerre à la bouche.
// Palette « perspective atmosphérique » : pierre pâle et chaude, peu de contraste ; gravures d'ambre émissives.
export function makeFracasSheet() {
  const W = 132, Hh = 168, p = new Painter(W, Hh);
  const ST = ramp(0x8a7a70, 0xa29282, 0xbaa892, 0xd0bea2, 0xe2d2b4);
  const STD = ramp(0x7a6c66, 0x928274, 0xa89886, 0xbeac94);
  const VG = ramp(0x6a8a7c, 0x84a690, 0x9ebea4, 0xbcd4b8);
  const MOSSP = ramp(0x7e8456, 0x969a64, 0xaeb072);
  const AMB = ramp(0xc06a20, 0xf09a38, 0xffc860, 0xfff0b0);
  // éboulis et tertre
  p.poly([[6, 167], [20, 150], [44, 144], [92, 144], [116, 152], [128, 167]], STD, 0, { dome: 0.5, dither: true });
  for (const [x, y, r] of [[18, 158, 6], [30, 152, 5], [104, 156, 7], [116, 160, 5], [80, 150, 4]]) p.blob(x, y, r, r * 0.7, ST, 1 + y * 0.001, { dither: true });
  // jambe gauche (côté gauche de l'image) : genou à terre, cuisse vers l'avant
  p.poly([[34, 150], [44, 118], [58, 116], [62, 128], [50, 152]], STD, 2, { dome: 0.6 });
  p.blob(46, 148, 12, 7, ST, 2.2, { flat: 0.8 });
  // jambe droite : genou levé
  p.poly([[70, 118], [86, 104], [100, 108], [96, 122], [84, 128]], ST, 3, { dome: 0.6 });  // cuisse
  p.blob(95, 110, 8, 8, ST, 3.3);                                                          // genou
  p.poly([[88, 112], [102, 112], [106, 148], [90, 150]], STD, 3.1, { dome: 0.5 });          // tibia
  p.blob(98, 150, 11, 5, STD, 3.2, { flat: 0.6 });                                          // pied
  // bassin, torse penché, plaques d'armure
  p.blob(66, 112, 20, 13, STD, 4, { flat: 0.8 });
  p.poly([[42, 104], [46, 66], [60, 54], [84, 54], [96, 66], [92, 106], [66, 116]], ST, 5, { dome: 0.7 });
  p.poly([[50, 86], [90, 86], [88, 92], [52, 92]], STD, 5.2, { dome: 0.3 }); // ceinturon
  p.blob(46, 62, 13, 10, STD, 6, { flat: 0.9 });  // épaulière gauche
  p.blob(92, 60, 13, 10, STD, 6, { flat: 0.9 });  // épaulière droite
  // bras gauche : descend, main posée au sol
  p.poly([[34, 64], [44, 66], [40, 104], [30, 104]], ST, 5.5, { dome: 0.6 });
  p.poly([[30, 102], [40, 102], [36, 138], [26, 136]], STD, 5.6, { dome: 0.6 });
  p.blob(30, 142, 9, 6, ST, 5.7, { flat: 0.7 });
  // tête (casque à crête), relevée vers le ciel
  p.blob(70, 40, 11, 13, ST, 7);
  p.poly([[60, 34], [80, 34], [79, 47], [61, 47]], STD, 7.2, { dome: 0.4 }); // visière
  p.rect(63, 39, 14, 2, [hex(0x5a4c48)], 7.3);                            // fente du heaume
  p.poly([[66, 30], [72, 8], [78, 6], [76, 30]], STD, 7.1, { dome: 0.5 });  // crête
  // bras droit levé : coude à droite, main à la bouche
  p.poly([[94, 62], [106, 60], [110, 82], [98, 86]], ST, 8, { dome: 0.6 });     // bras
  p.poly([[98, 84], [110, 80], [88, 52], [80, 56]], STD, 8.1, { dome: 0.6 });   // avant-bras vers la bouche
  p.blob(82, 52, 6, 6, ST, 8.2);                                                // poing
  // la trompe de guerre : de la bouche vers le ciel, en vert-de-gris, pavillon évasé
  const horn = []; for (let t = 0; t <= 1.0001; t += 0.04) horn.push([82 + t * 34 + Math.sin(t * 2.6) * 6, 50 - t * 38 - Math.sin(t * 3.1) * 4, 3 + t * t * 7]);
  horn.forEach(([x, y, r], i) => p.blob(x, y, r, r, VG, 9 + i * 0.01));
  p.blob(118, 10, 12, 8, VG, 9.5, { flat: 0.6 });
  p.blob(119, 9, 8, 4.5, ramp(0x3e5a50, 0x4e6e60), 9.6);
  for (const t of [0.3, 0.62]) { const x = 82 + t * 34 + Math.sin(t * 2.6) * 6, y = 50 - t * 38 - Math.sin(t * 3.1) * 4; p.blob(x, y, 3.5 + t * t * 7, 1.6, ramp(0xa06a3a, 0xc88a4a, 0xe0aa64), 9.4); } // bagues de cuivre
  // mousse sur les épaules et la tête (trois siècles de pierre)
  for (const [x, y, rx] of [[44, 55, 8], [92, 53, 7], [70, 28, 5], [50, 140, 7], [100, 103, 5]]) p.blob(x, y, rx, rx * 0.45, MOSSP, 10, { dither: true });
  // gravures d'ambre (exploits gravés, toujours chauds) : émissives -> bloom
  const eng = [[[56, 64], [62, 76], [58, 88]], [[74, 60], [72, 72], [78, 82]], [[84, 66], [88, 76]], [[48, 118], [52, 130], [48, 142]], [[90, 116], [96, 132]], [[66, 98], [74, 104], [82, 100]]];
  for (const e of eng) for (let i = 0; i < e.length - 1; i++) p.line(e[i][0], e[i][1], e[i + 1][0], e[i + 1][1], AMB[2], 11, 0.9);
  for (const [x, y] of [[60, 70], [76, 76], [50, 124], [94, 124], [70, 101]]) { p.px(x, y, AMB[3], 11, 1); p.px(x + 1, y, AMB[2], 11, 0.8); }
  // fissures
  for (const e of [[[46, 74], [50, 82], [47, 92]], [[86, 92], [82, 100]], [[38, 112], [36, 124]]]) for (let i = 0; i < e.length - 1; i++) p.line(e[i][0], e[i][1], e[i + 1][0], e[i + 1][1], hex(0x6a5a54), 10.5);
  p.innerLines(1.5, 0.82);
  p.outline(0.28);
  return bake([p]);
}
