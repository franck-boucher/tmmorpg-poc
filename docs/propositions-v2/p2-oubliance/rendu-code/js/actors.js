// Personnages et monstres DESSINÉS PAR LE CODE (aucune image, aucune IA d'image).
// Version OUBLIANCE : Émaillée, Découseur, Ravaudeuse, Lustrier ; orphelins : chien-de-cent-chiens (collage), Pleureuse.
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
  // curseur de sélection
  curseur: { w: 11, h: 9, draw(p, f) {
    p.poly([[0, 0], [10, 0], [5, 7]], GOLD, 1, { dome: 0.3, em: 0.9, bias: 0.15 });
    p.noOutline.fill(0);
  } },
};


// ================= OUBLIANCE =================================================================================
const ENAMEL = ramp(0x48526a, 0x7a8498, 0xaeb6c2, 0xdde1e4, 0xffffff); // émail blanc, ombres ardoise
const BRASS = ramp(0x3a2a14, 0x6e5428, 0xa88642, 0xdcc078);
const WINE = ramp(0x260d16, 0x461824, 0x6a2534, 0x8e3846);
const SLATE = ramp(0x1a222e, 0x2b3646, 0x435266, 0x627488);
const LINEN = ramp(0x4a4642, 0x77736b, 0xa39e92, 0xcfcabd);
const APRON = ramp(0x6a6458, 0x9c968a, 0xccc6b8, 0xeeeade);
const HAIR_GREY = ramp(0x4a4a50, 0x7a7a82, 0xaeaeb4, 0xdadade);
const NACRE5 = [0xf2a6c4, 0xa6ecd2, 0xaccaf6, 0xf6e6b0, 0xffffff].map(hex); // le lustre : rose, menthe, bleu pâle, or pâle
const nacreRamp = f => [0, 1, 2, 3].map(i => NACRE5[(i + f) % 4]).concat([NACRE5[4]]); // rotation de palette par frame
const FURS = [ramp(0x2a1a12, 0x4e3020, 0x7a4c30, 0xa06a44), ramp(0x5e5446, 0x948a76, 0xc4b89e, 0xe6dcc4), ramp(0x24242a, 0x3c3c46, 0x5a5a66, 0x80808c),
  ramp(0x3e1e0c, 0x74381a, 0xa85a28, 0xd0843e), ramp(0x30261c, 0x52463a, 0x7a6c5a, 0xa4947a)];
const DRY = ramp(0x3a2418, 0x6e3a26, 0x9a5a34, 0xc48a4a); // fleurs séchées
const PALE = ramp(0x5a6070, 0x8c92a0, 0xbcc0c8, 0xe2e4e6);

// Le « collage » : un orphelin est recousu à partir de morceaux d'autres bêtes. Le code tire des pièces au sort.
function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

Object.assign(DESIGNS, {
  // ÉMAILLÉE (protection) : armure d'émail blanc, bouclier en cloche, nœuds au poignet
  emaille: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN, pants: SLATE, boots: ENAMEL, sleeve: ENAMEL, top: ENAMEL, belt: BRASS, noEyes: true,
      back(p, b, s) { p.poly([[11, 20 + b], [21, 20 + b], [22 + s, 37], [10 + s, 37]], SLATE, 0, { dome: 0.5, bias: -0.1 }); },
      chest(p, b) { p.poly([[13, 21 + b], [19, 21 + b], [20, 36], [12, 36]], SLATE, 2.4, { dome: 0.4 }); p.rect(15, 22 + b, 2, 13, BRASS, 2.5, { cyl: 0.4 }); p.rect(13, 25 + b, 6, 1, BRASS, 2.5, { cyl: 0.3 }); p.px(12, 22 + b, hex(0xffffff), 2.6); },
      head(p, b) {
        p.blob(16, 13.5 + b, 6.2, 6.4, ENAMEL, 4.2, { bias: 0.05 });           // heaume plein, émail
        p.rect(12, 15 + b, 8, 1, [SLATE[0]], 4.6); p.px(13, 16 + b, SLATE[1], 4.6); p.px(18, 16 + b, SLATE[1], 4.6); // fente de vision
        p.rect(15, 8 + b, 2, 12, BRASS, 4.5, { cyl: 0.5 });                     // crête de laiton
        p.px(12, 10 + b, hex(0xffffff), 4.7); p.px(13, 10 + b, hex(0xffffff), 4.7); // reflet de l'émail
      },
      front(p, b) {
        // masse d'armes courte
        p.rect(24, 16 + b, 2, 14, WOOD, 6, { cyl: 0.8 }); p.blob(25, 15 + b, 2.6, 2.6, ENAMEL, 6.2); p.px(24, 14 + b, hex(0xffffff), 6.3);
        p.rect(22, 29 + b, 5, 1, [INKB], 6.1); // nœuds tatoués (bande sombre au poignet)
        // bouclier en cloche : étroit en haut, évasé en bas
        const sh = [[5, 16 + b], [12, 16 + b], [13.5, 20 + b], [14, 28 + b], [17, 37], [0, 37], [3, 28 + b], [3.5, 20 + b]];
        p.poly(sh, ENAMEL, 7, { dome: 0.75, bias: 0.05 });
        p.poly([[8, 18 + b], [10, 18 + b], [10, 34], [8, 34]], BRASS, 7.2, { dome: 0.3 }); // bande de laiton
        p.rect(1, 35, 15, 2, BRASS, 7.25, { cyl: 0.2 });
        p.px(6, 20 + b, hex(0xffffff), 7.4); p.px(6, 21 + b, hex(0xffffff), 7.4); p.px(5, 23 + b, hex(0xffffff), 7.4); // éclat
        p.px(12, 30 + b, ENAMEL[1], 7.4); p.px(13, 31 + b, ENAMEL[0], 7.4); // émail écaillé
      },
    });
  } },
  // DÉCOUSEUR (assassin) : capuche lie-de-vin rapiécée, foulard, deux lames courtes
  decouseur: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN2, pants: SLATE, boots: LEATHER, sleeve: WINE, top: LEATHER, belt: LEATHER, eye: hex(0xd8c890),
      back(p, b, s) { p.poly([[10, 19 + b], [22, 19 + b], [23 + s, 34], [9 + s, 34]], WINE, 0, { dome: 0.5, bias: -0.1 }); },
      chest(p, b) { p.rect(17, 23 + b, 3, 3, LINEN, 2.6, { cyl: 0.2 }); p.line(17, 23 + b, 19, 23 + b, WINE[0], 2.7); p.line(11, 21 + b, 20, 29 + b, LEATHER[0], 2.6); },
      head(p, b) {
        p.blob(16, 13 + b, 7, 6.2, WINE, 4.2, { clip: (x, y) => y < 14 + b || x < 11 || x > 20 });
        p.rect(19, 9 + b, 3, 3, LINEN, 4.4, { cyl: 0.3 }); // pièce recousue sur la capuche
        p.rect(11, 17 + b, 10, 4, SLATE, 4.5, { cyl: 0.7 }); // foulard
      },
      front(p, b) {
        p.line(24, 28 + b, 29, 23 + b, STEEL[3], 6); p.line(24, 29 + b, 29, 24 + b, STEEL[1], 6); p.rect(22, 29 + b, 3, 2, LEATHER, 6.1);
        p.line(6, 31 + b, 2, 26 + b, STEEL[3], 1.8); p.line(7, 31 + b, 3, 26 + b, STEEL[1], 1.8);
      },
    });
  } },
  // RAVAUDEUSE (soin) : tablier de lin, aiguille géante en bâton, bobine de fil pâle qui luit
  ravaudeuse: { w: 32, h: 40, draw(p, f) {
    const glow = [0.55, 0.7, 0.8, 0.7][f];
    biped(p, f, {
      skin: SKIN, sleeve: LINEN, top: LINEN, robe: SLATE, belt: WINE, hair: HAIR_GREY, eye: hex(0x46566a),
      back(p, b) { p.blob(16, 11 + b, 4, 3, HAIR_GREY, 0.2); },
      chest(p, b) { p.poly([[12, 24 + b], [20, 24 + b], [21, 38], [11, 38]], APRON, 2.4, { dome: 0.5 }); p.rect(13, 29 + b, 4, 3, APRON, 2.5, { cyl: 0.2 }); },
      head(p, b) { p.rect(11, 10 + b, 10, 2, APRON, 4.5, { cyl: 0.6 }); },
      front(p, b, f, s) {
        p.rect(25, 3 + b, 2, 36 - b, STEEL, 4.8, { cyl: 0.9, bias: 0.05 }); // aiguille
        p.rect(25, 3 + b, 2, 1, [STEEL[4]], 4.9); p.px(25, 5 + b, SLATE[0], 5); p.px(25, 6 + b, SLATE[0], 5); // chas
        p.blob(5, 30 + b, 2.6, 3.2, PALE, 6.5, { em: glow }); p.rect(3, 27 + b, 5, 1, WOOD, 6.6); p.rect(3, 33 + b, 5, 1, WOOD, 6.6); // bobine
        p.line(6, 29 + b, 25, 5 + b + s, PALE[3], 0.5, glow * 0.8); // le fil qui court jusqu'au chas
      },
    });
  } },
  // LUSTRIER (mage) : manteau ardoise à boutons de laiton, lanterne de lustre (nacre en rotation de palette)
  lustrier: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN, sleeve: SLATE, top: SLATE, robe: SLATE, belt: BRASS, hair: HAIR_DARK, eye: hex(0x9ee0c8),
      chest(p, b) { for (const y of [23, 26, 29]) p.px(17, y + b, BRASS[3], 2.6); p.poly([[12, 21 + b], [15, 21 + b], [16, 27 + b]], WINE, 2.5, { dome: 0.2 }); p.rect(15, 28 + b, 2, 11 - b, SLATE, 2.3, { cyl: 0.3, bias: -0.2 }); },
      head(p, b) { p.rect(11, 9 + b, 10, 2, SLATE, 5, { cyl: 0.5 }); p.rect(12, 6 + b, 8, 3, SLATE, 5.1, { cyl: 0.6 }); p.rect(12, 8 + b, 8, 1, BRASS, 5.2); },
      front(p, b, f, s) {
        p.line(24, 30 + b, 27, 30 + b, BRASS[1], 5);
        p.rect(25 + s, 31 + b, 5, 6, nacreRamp(f), 6, { em: 1, cyl: 0.6 }); // verre de la lanterne : le lustre
        p.rect(25 + s, 30 + b, 5, 1, BRASS, 6.1); p.rect(25 + s, 37 + b, 5, 1, BRASS, 6.1); p.px(27 + s, 29 + b, BRASS[2], 6.1);
        p.blob(7, 26 + b, 2.2, 2.2, nacreRamp((f + 2) % 4), 1.9, { em: 0.9 }); // flamme de nacre dans la main arrière
      },
    });
  } },
  // CHIEN-DE-CENT-CHIENS : collage de morceaux de chiens recousus. Le code découpe le corps en pièces
  // (cellules) et donne à chacune un pelage tiré au sort ; les coutures laissent fuir un peu de lustre.
  chien: { w: 48, h: 36, draw(p, f, v) {
    const r = mulberry(v === 'b' ? 91 : 37);
    const br = f === 1 || f === 2 ? 0.6 : 0;
    const cells = []; for (let i = 0; i < 7; i++) cells.push([6 + r() * 38, 8 + r() * 22, FURS[Math.floor(r() * FURS.length)]]);
    const furAt = (x, y) => { let best = 1e9, k = 0, second = 1e9; cells.forEach((c, i) => { const d = (x - c[0]) ** 2 + (y - c[1]) ** 2; if (d < best) { second = best; best = d; k = i; } else if (d < second) second = d; }); return [cells[k][2], Math.sqrt(second) - Math.sqrt(best)]; };
    const legs = [[14, 0.5, 8], [34, 0.5, 8], [18, 3, 7], [38, 3, 8]]; // une patte plus courte
    for (const [x, z, h] of legs) { const [F] = furAt(x, 30); p.rect(x, 34 - h, 4, h, F, z, { cyl: 0.7, bias: z < 1 ? -0.15 : 0 }); }
    // corps et tête, puis repeints pièce par pièce
    p.blob(28, 20, 15, 8.5 + br, FURS[0], 2, { dither: true });
    p.blob(11, 19, 7.5, 6.5, FURS[0], 4);
    p.blob(19, 14, 3, 2.5, FURS[0], 4.4); // un deuxième museau greffé sur le cou
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
      const i = y * p.w + x; if (!p.c[i] || p.z[i] < 1.9) continue;
      const [F, edge] = furAt(x, y);
      const n = [p.n[i * 3], p.n[i * 3 + 1], p.n[i * 3 + 2]];
      if (edge < 1.1) { p.c[i] = (x + y) % 2 ? LINEN[3] : NACRE5[(x + f) % 4]; p.e[i] = (x + y) % 2 ? 0 : 0.5; } // couture
      else p.c[i] = p.shade(x, y, n, F, 0, true);
    }
    p.rect(2, 19, 5, 5, ramp(0x2e2024, 0x5a3c3a, 0x7e5650), 4.5, { cyl: 0.5 }); p.px(3, 20, EYE, 5); // truffe
    p.poly([[18, 13], [21, 12], [22, 16]], ramp(0x2e2024, 0x5a3c3a, 0x7e5650), 4.6, { dome: 0.3 });
    // trois oreilles de tailles différentes
    p.poly([[8, 14], [11, 13], [9, 6]], FURS[1], 4.6, { dome: 0.4 }); p.poly([[12, 14], [15, 14], [16, 9]], FURS[3], 4.3, { dome: 0.4 }); p.poly([[17, 12], [19, 11], [18, 8]], FURS[2], 4.7, { dome: 0.4 });
    p.px(8, 17, hex(0xc8e8ff), 6, 1); p.px(9, 17, EYE, 6); p.px(12, 17, EYE, 6); // yeux dépareillés (un pâle, émissif)
    p.line(43, 15, 46, 11, FURS[4][1], 2); // queue
  } },
  // PLEUREUSE : orpheline faite de souvenirs d'enterrements. Haute et mince, voile de deuil en dentelle,
  // visage pâle, couronne de fleurs séchées, larmes de lustre, pétales qui flottent autour d'elle.
  pleureuse: { w: 30, h: 56, draw(p, f) {
    const fl = [0, 1, 1, 0][f], bob = f === 1 || f === 2 ? 1 : 0;
    const VEIL = ramp(0x3e4656, 0x667082, 0x939cab, 0xc2c8d0, 0xe4e6ea); // voile de dentelle pâle
    const GOWN = ramp(0x1e2430, 0x2e3746, 0x46526a, 0x5e6c80);           // robe de deuil ardoise
    p.poly([[11, 14 + bob], [19, 14 + bob], [22, 30], [24 - fl, 55], [6 + fl, 55], [8, 30]], GOWN, 1, { dome: 0.65, bias: -0.05 });   // robe
    for (let x = 7 + fl; x < 24 - fl; x += 2) p.px(x, 54, VEIL[2], 1.3); // ourlet de dentelle
    p.poly([[10, 3 + bob], [20, 3 + bob], [22, 12 + bob], [23, 32 + fl], [20, 27], [15, 29], [10, 27], [7, 32 + fl], [8, 12 + bob]], VEIL, 2, { dome: 0.6, dither: true }); // voile
    p.blob(15, 11 + bob, 3.4, 4.4, ramp(0x8a8e98, 0xb8bcc4, 0xdcdfe2, 0xf2f2f0), 2.6, { bias: 0.1 }); // visage
    p.px(13, 11 + bob, GOWN[1], 2.7); p.px(17, 11 + bob, GOWN[1], 2.7); p.px(15, 14 + bob, PALE[0], 2.7); // yeux clos, bouche
    p.px(13, 12 + bob, NACRE5[1], 2.8, 0.9); p.px(13, 13 + bob, NACRE5[2], 2.8, 0.9); p.px(17, 13 + bob, NACRE5[0], 2.8, 0.9); // larmes de lustre
    const cols = [DRY, ramp(0x3e3020, 0x6e5a30, 0x9a8240, 0xc4aa58), ramp(0x40202c, 0x6e3a46, 0x985666, 0xbe7a86)];
    for (let i = 0; i < 8; i++) { const a = Math.PI * (1.05 + i * 0.13); p.blob(15 + Math.cos(a) * 7, 6 + bob + Math.sin(a) * 3.2, 1.7, 1.6, cols[i % 3], 3); } // couronne
    p.rect(9, 26, 3, 5, PALE, 3, { cyl: 0.6 }); p.rect(18, 26, 3, 5, PALE, 3, { cyl: 0.6 }); // mains jointes
    p.blob(15, 29, 2.2, 2.2, cols[0], 3.2); // un bouquet fané entre les mains
    for (let i = 0; i < 4; i++) { const x = 1 + ((i * 7 + f * 2) % 27), y = 16 + ((i * 11 + f * 3) % 26); if (x > 7 && x < 23 && y > 14) continue; p.blob(x, y, 1.2, 1, cols[i % 3], 4); } // pétales
  } },
});
const INKB = hex(0x26303c);

export function makeActorSheet(kind, variant) {
  const d = DESIGNS[kind];
  const frames = [];
  for (let f = 0; f < 4; f++) {
    const p = new Painter(d.w, d.h);
    d.draw(p, f, variant);
    if (kind !== 'bourbe' && kind !== 'chien' && kind !== 'pleureuse') p.innerLines(0.9);
    p.outline(kind === 'curseur' ? 0.3 : 0.55);
    frames.push(p);
  }
  return bake(frames);
}

export const ACTOR_KINDS = Object.keys(DESIGNS);
