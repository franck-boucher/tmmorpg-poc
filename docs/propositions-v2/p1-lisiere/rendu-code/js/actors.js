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
const TAR = ramp(0x0e0c10, 0x1e1a1e, 0x2e2828, 0x443a36);
const OCHRE = ramp(0x2e1e12, 0x52361c, 0x7a5428, 0xa27838);
const MASK = ramp(0x7a7060, 0xb0a68c, 0xd8cfb4);
const STAKE = ramp(0x1e140c, 0x3a2716, 0x5a3e22, 0x7c5a32);
const ROPE = ramp(0x4a3a24, 0x7a6640, 0xa8925c);
const SLATE = ramp(0x1a2230, 0x2c3a4c, 0x445a6e, 0x66808e);
const INDIGO = ramp(0x120e22, 0x221c40, 0x342c5e, 0x4c4480);
const AMBERV = ramp(0xb05a18, 0xf09a30, 0xffd27a, 0xfff2c8);
const BARKR = ramp(0x120c0c, 0x231816, 0x382822, 0x52403a);
const STONEW = ramp(0x8a8680, 0xbcb8ae, 0xe2ded2, 0xfaf8f0);
const MOTH = ramp(0x2a2a30, 0x46464c, 0x6a6862, 0x8e8a7c);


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

  // ======== LISIÈRE : la compagnie de colons et les créatures de la Rive ========
  // PALISSADIER (protection) : manteau goudronné, masque de toile, palissade portée comme un bouclier
  palissadier: { w: 32, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN, pants: TAR, boots: LEATHER, sleeve: OCHRE, top: OCHRE, belt: LEATHER, hair: HAIR_DARK, eye: hex(0x3a5a6a),
      back(p, b, s) { p.rect(9, 18 + b, 14, 10, ramp(0x2a1e14, 0x4a3420, 0x6a4c2c), 0, { cyl: 0.6, bias: -0.1 }); }, // gros sac
      chest(p, b) { p.line(12, 21 + b, 19, 29 + b, LEATHER[0], 2.6); },
      head(p, b) { p.rect(11, 16 + b, 10, 4, MASK, 3.6, { cyl: 0.8 }); p.line(11, 16 + b, 20, 16 + b, MASK[0], 3.7); }, // masque de toile
      front(p, b) {
        // palissade : 4 pieux taillés en pointe, liés par deux traverses
        for (let i = 0; i < 4; i++) { const x = 2 + i * 3.4; p.poly([[x, 40], [x, 18 + b + (i % 2)], [x + 1.5, 15 + b + (i % 2)], [x + 3, 18 + b + (i % 2)], [x + 3, 40]], STAKE, 7 + i * 0.01, { dome: 0.5 }); }
        p.rect(1, 23 + b, 15, 2, ROPE, 7.3, { cyl: 0.2 }); p.rect(1, 33 + b, 15, 2, ROPE, 7.3, { cyl: 0.2 });
      },
    });
  } },
  // VIGIE (distance) : capuche sarcelle, arbalète tenue à l'horizontale
  vigie: { w: 34, h: 40, draw(p, f) {
    biped(p, f, {
      skin: SKIN2, pants: LEATHER, boots: LEATHER, sleeve: TEAL, top: LEATHER, belt: WOOD, hair: HAIR_DARK, eye: hex(0x8ab8a0),
      back(p, b, s) { p.poly([[9, 19 + b], [23, 19 + b], [24 + s, 36], [8 + s, 36]], TEAL, 0, { dome: 0.5, bias: -0.15 }); p.rect(20, 14 + b, 3, 12, WOOD, 0.5); },
      head(p, b) {
        p.blob(16, 12.4 + b, 7, 5.8, TEAL, 4.2, { clip: (x, y) => y < 13 + b || x < 11 || x > 20 });
        p.poly([[9, 13 + b], [11, 13 + b], [11, 21 + b], [9, 19 + b]], TEAL, 4.1, { dome: 0.5 });
      },
      front(p, b) {
        p.rect(15, 26 + b, 17, 2, WOOD, 6, { cyl: 0.4 }); // fût
        p.line(29, 21 + b, 31, 27 + b, STEEL[2], 6.2); p.line(29, 32 + b, 31, 27 + b, STEEL[2], 6.2); // arc d'acier
        p.line(29, 21 + b, 27, 27 + b, CREAM[2], 6.1); p.line(29, 32 + b, 27, 27 + b, CREAM[2], 6.1); // corde
        p.rect(17, 25 + b, 8, 1, STEEL, 6.3); // carreau
      },
    });
  } },
  // CALFAT (soin) : bonnet de marin, tablier de brai, seau de brai chaud et pinceau
  calfat: { w: 32, h: 40, draw(p, f) {
    const steam = [0, 1, 2, 1][f];
    biped(p, f, {
      skin: SKIN, pants: SLATE, boots: TAR, sleeve: CREAM, top: CREAM, belt: TAR, eye: hex(0x2a3a5a),
      chest(p, b) { p.poly([[11, 24 + b], [21, 24 + b], [22, 34], [10, 34]], TAR, 2.4, { dome: 0.4 }); for (let y = 22; y < 24; y++) p.rect(11, y + b, 10, 1, [SLATE[1]], 2.3); },
      head(p, b) { p.blob(16, 11.2 + b, 6.2, 3.6, SLATE, 4.4, { clip: (x, y) => y < 12 + b }); p.rect(10, 12 + b, 12, 2, SLATE, 4.5, { cyl: 0.7 }); },
      front(p, b) {
        p.rect(23, 31 + b, 6, 6, ramp(0x2a2226, 0x4a3e3e, 0x6a5c58), 6, { cyl: 0.7 }); p.line(23, 30 + b, 28, 30 + b, STEEL[1], 6.1); // seau
        p.rect(24, 31 + b, 4, 1, ramp(0x0e0a0c, 0x2a2024), 6.2); p.px(25, 31 + b, hex(0x8a7a6a), 6.3); // brai luisant
        p.px(25 + (steam % 2), 28 - steam + b, CREAM[1], 6.4); p.px(26, 26 - steam + b, CREAM[0], 6.4); // vapeur
        p.line(6, 22 + b, 9, 31 + b, WOOD[2], 6); p.rect(4, 19 + b, 3, 4, TAR, 6.1); // pinceau
      },
    });
  } },
  // SAIGNE-PIERRE (mage de zone) : capuche indigo, veinures d'ambre aux bras, flamme de Sève dans la main
  saignepierre: { w: 32, h: 40, draw(p, f) {
    const pulse = [0.75, 0.9, 1.0, 0.9][f];
    biped(p, f, {
      skin: SKIN2, sleeve: INDIGO, top: INDIGO, robe: INDIGO, eye: hex(0xffb050),
      back(p, b, s) { p.poly([[9, 19 + b], [23, 19 + b], [25 + s, 39], [7 + s, 39]], INDIGO, 0, { dome: 0.5, bias: -0.15 }); },
      chest(p, b) { p.rect(10, 29 + b, 12, 2, LEATHER, 2.5, { cyl: 0.9 }); },
      head(p, b) { p.blob(16, 12.4 + b, 7, 6.2, INDIGO, 4.2, { clip: (x, y) => y < 13 + b || x < 11 || x > 20 }); p.poly([[16, 4 + b], [20, 7 + b], [18, 9 + b]], INDIGO, 4.3, { dome: 0.4 }); },
      front(p, b) {
        for (const [x, y] of [[22, 24], [23, 26], [22, 27], [9, 25], [10, 27]]) p.px(x, y + b, AMBERV[2], 5.5, 0.8); // veinures
        p.blob(26, 25 + b, 2.6, 3.4, AMBERV, 6.5, { em: pulse, bias: 0.15 });
        p.px(26, 21 + b, AMBERV[3], 6.6, 1); p.px(27, 22 + b, AMBERV[2], 6.6, 1);
      },
    });
  } },
  // RESTÉ : colon qui a « pris racine ». Écorce et pierre blanche, visage sans bouche, cœur d'ambre visible.
  reste: { w: 52, h: 66, draw(p, f) {
    const br = f === 1 || f === 2 ? 1 : 0, beat = [0.55, 0.8, 1.0, 0.7][f];
    // racines au sol
    for (const [x0, x1] of [[18, 6], [24, 16], [30, 38], [34, 47]]) { p.line(x0, 60, x1, 65, BARKR[1], 1); p.line(x0 + 1, 60, x1 + 1, 65, BARKR[2], 1.1); }
    // jambes-troncs
    p.rect(17, 44, 7, 20, BARKR, 1, { cyl: 0.8 }); p.rect(29, 44, 7, 20, BARKR, 1, { cyl: 0.8 });
    // bras arrière, long, finissant en griffes de racine
    p.poly([[11, 26 + br], [16, 24 + br], [14, 50 + br], [9, 56 + br], [8, 50 + br]], BARKR, 1.5, { dome: 0.5, bias: -0.12 });
    // torse : écorce, plaques de pierre blanche
    p.blob(26, 34 + br, 13, 14, BARKR, 2, { dither: true });
    p.poly([[17, 24 + br], [24, 21 + br], [27, 28 + br], [19, 31 + br]], STONEW, 2.6, { dome: 0.6 });
    p.poly([[30, 40 + br], [37, 37 + br], [37, 45 + br], [31, 46 + br]], STONEW, 2.6, { dome: 0.6 });
    // cœur d'ambre (émissif, il bat)
    p.blob(27, 34 + br, 4.2, 4.6, ramp(0x3a1808, 0x6a2a0a), 2.8);
    p.blob(27, 34 + br, 2.4, 2.8, AMBERV, 3, { em: beat * 0.6, bias: 0.2 });
    for (const [x, y] of [[23, 30], [31, 38], [22, 39], [32, 29]]) p.px(x, y + br, AMBERV[1], 2.9, beat * 0.6); // filaments
    // tête : masque de pierre blanche, deux fentes, PAS de bouche
    p.blob(26, 14 + br, 7.5, 8.5, STONEW, 4);
    p.rect(21, 13 + br, 3, 1, [hex(0x2a2430)], 4.5); p.rect(29, 13 + br, 3, 1, [hex(0x2a2430)], 4.5);
    p.px(22, 13 + br, AMBERV[1], 4.6, 0.5); p.px(30, 13 + br, AMBERV[1], 4.6, 0.5);
    // branches cassées sur le crâne
    p.line(21, 7 + br, 15, 0 + br, BARKR[2], 4.2); p.line(15, 0 + br, 13, 2 + br, BARKR[2], 4.2); p.line(31, 7 + br, 37, 1 + br, BARKR[2], 4.2); p.line(35, 3 + br, 40, 3 + br, BARKR[1], 4.2);
    // bras avant
    p.poly([[36, 25 + br], [42, 27 + br], [45, 50 + br], [47, 57 + br], [41, 54 + br], [38, 46 + br]], BARKR, 5, { dome: 0.5 });
    p.poly([[38, 30 + br], [42, 31 + br], [41, 36 + br]], STONEW, 5.2, { dome: 0.4 });
  } },
  // RONGE-MÈCHE : papillon de nuit géant qui mange la lumière des lanternes
  rongemeche: { w: 36, h: 28, draw(p, f) {
    const up = [0, -2, -3, -1][f], dn = [0, 1, 2, 1][f];
    // ailes arrière
    p.poly([[18, 13], [3, 4 + up], [1, 12 + up], [6, 20 + dn], [16, 17]], MOTH, 0.5, { dome: 0.4, bias: -0.15, dither: true });
    p.poly([[18, 13], [33, 4 + up], [35, 12 + up], [30, 20 + dn], [20, 17]], MOTH, 0.5, { dome: 0.4, bias: -0.15, dither: true });
    // déchirures
    const cut = (x, y) => { if (x < 0 || y < 0 || x >= p.w || y >= p.h) return; const i = y * p.w + x; p.c[i] = null; p.z[i] = -1e9; };
    for (const [x, y] of [[2, 6 + up], [3, 7 + up], [2, 7 + up], [33, 17 + dn], [32, 18 + dn], [5, 19 + dn]]) cut(x, y);
    // ocelles pâles
    p.blob(8, 11 + up, 2, 1.6, ramp(0x8a8478, 0xc8c0a8), 0.7); p.blob(28, 11 + up, 2, 1.6, ramp(0x8a8478, 0xc8c0a8), 0.7);
    // corps velu
    p.blob(18, 15, 3.2, 7, ramp(0x2a2428, 0x4a4040, 0x6e6458, 0x948870), 2, { dither: true });
    p.blob(18, 8, 2.8, 2.6, ramp(0x2a2428, 0x4a4040, 0x6e6458), 2.5);
    p.line(17, 6, 13, 1, MOTH[1], 2.6); p.line(19, 6, 23, 1, MOTH[1], 2.6); // antennes
    p.px(17, 8, hex(0xffd27a), 3, 0.9); p.px(19, 8, hex(0xffd27a), 3, 0.9); // yeux qui reflètent la lanterne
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
    if (kind !== 'bourbe' && kind !== 'rongemeche') p.innerLines(0.9);
    p.outline(kind === 'curseur' ? 0.3 : 0.55);
    frames.push(p);
  }
  return bake(frames);
}

export const ACTOR_KINDS = Object.keys(DESIGNS);
