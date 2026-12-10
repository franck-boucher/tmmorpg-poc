// Description commune de la scène : caméra du jeu, sol jouable, volumes simples.
// Sert à la fois au gabarit donné à l'IA (outils/gabarit.html) et au jeu (index.html).
import * as THREE from 'three';

export const VUE = { largeur: 1600, hauteur: 900, fov: 24, pres: 10, loin: 90 };

export const DX_VOISIN = 11; // le morceau voisin est peint depuis la même caméra, décalée de 11 unités vers l'est
export function creerCamera(aspect = VUE.largeur / VUE.hauteur, dx = 0) {
  const cam = new THREE.PerspectiveCamera(VUE.fov, aspect, VUE.pres, VUE.loin);
  const cible = new THREE.Vector3(dx, 1.5, -3.5);
  const elev = THREE.MathUtils.degToRad(30), d = 34;
  cam.position.set(dx, cible.y + d * Math.sin(elev), cible.z + d * Math.cos(elev));
  cam.lookAt(cible);
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return cam;
}

// Sol jouable : 8 x 6 cases. 4 rangées en bas (y=0), 2 rangées sur la terrasse (y=1).
// L'escalier occupe x 1..3, z 0..2 (cases en pente, hauteur intermédiaire).
export const TERRASSE_Y = 1;
export function cases() {
  const out = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) {
    const x = -4 + i, z = -2 + j; // coin de la case (x..x+1, z..z+1)
    let y = j < 2 ? TERRASSE_Y : 0, escalier = false;
    if (j >= 2 && j < 4 && i >= 5 && i < 7) { escalier = true; y = j === 2 ? 0.75 : 0.25; }
    out.push({ i, j, x, z, y, escalier });
  }
  return out;
}
export function hauteurSol(x, z) {
  if (z < 0) return TERRASSE_Y;
  if (x >= 1 && x <= 3 && z < 2) return TERRASSE_Y * (1 - z / 2);
  return 0;
}

const C = {
  sol: 0x8a7a5e, terrasse: 0x9a8a70, mur: 0x77746c, pierre: 0x8d8a82, bois: 0x6b4a2e, crepi: 0xcdbf9f,
  toit: 0x3d4656, fenetre: 0xffc45a, porte: 0x4a3020, lampe: 0xffe08a, fer: 0x2a2a2e,
  feuille: 0xc0621e, feuille2: 0xd99a2a, loin: 0x9aa3b0, tonneau: 0x7a5230, vigne: 0x8f3a1e,
};

export function construireGabarit(scene, voisin = false) {
  const g = new THREE.Group(); scene.add(g);
  const mat = (c) => new THREE.MeshLambertMaterial({ color: c });
  const boite = (x0, x1, y0, y1, z0, z1, c) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat(c));
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m;
  };
  // sols
  boite(-16, voisin ? 40 : 16, -1, 0, 0, 14, C.sol);
  boite(-16, voisin ? 40 : 16, -1, TERRASSE_Y, -3.6, 0, C.mur); // terrasse + mur de soutènement
  boite(-16, 16, TERRASSE_Y - 0.02, TERRASSE_Y, -3.6, 0, C.terrasse);
  boite(-16, voisin ? 40 : 16, -1, TERRASSE_Y + 0.6, -12, -3.6, C.mur); // gradin des maisons (plus haut)
  boite(-16, voisin ? 40 : 16, -1, 1.2, -22, -9.5, C.loin); // gradin du fond
  // escalier : 4 marches, x 1..3, z 0..2
  for (let k = 0; k < 4; k++) boite(1, 3, 0, 0.25 * (4 - k), k * 0.5, (k + 1) * 0.5, C.pierre);
  boite(0.8, 1, 0, 1.25, 0, 2.1, C.pierre); boite(3, 3.2, 0, 1.25, 0, 2.1, C.pierre); // limons
  // muret à balustres en haut du mur (sauf devant l'escalier)
  const balustrade = (xa, xb) => {
    boite(xa, xb, TERRASSE_Y + 0.42, TERRASSE_Y + 0.5, -0.16, 0.02, C.pierre);
    boite(xa, xb, TERRASSE_Y, TERRASSE_Y + 0.08, -0.16, 0.02, C.pierre);
    for (let x = xa + 0.15; x < xb; x += 0.3) boite(x - 0.05, x + 0.05, TERRASSE_Y, TERRASSE_Y + 0.45, -0.12, -0.02, C.pierre);
    boite(xa, xa + 0.2, TERRASSE_Y, TERRASSE_Y + 0.65, -0.2, 0.04, C.pierre);
    boite(xb - 0.2, xb, TERRASSE_Y, TERRASSE_Y + 0.65, -0.2, 0.04, C.pierre);
  };
  balustrade(-9.5, 0.8); balustrade(3.2, voisin ? 16.5 : 9.5); if (voisin) balustrade(19, 30);
  // petit escalier vers le gradin des maisons
  for (let k = 0; k < 4; k++) boite(-1.2, 0.4, TERRASSE_Y, TERRASSE_Y + 0.15 * (4 - k), -3.6 + k * 0.3 - 0.0, -3.6 + (k + 1) * 0.3, C.pierre);

  // maisons
  const Y0 = TERRASSE_Y + 0.6;
  const toitX = (x0, x1, y, h, z0, z1) => { // faîtage le long de x
    const s = new THREE.Shape(); const zc = (z0 + z1) / 2;
    s.moveTo(z0 - 0.3, 0); s.lineTo(zc, h); s.lineTo(z1 + 0.3, 0); s.lineTo(z0 - 0.3, 0);
    const geo = new THREE.ExtrudeGeometry(s, { depth: x1 - x0 + 0.6, bevelEnabled: false });
    const m = new THREE.Mesh(geo, mat(C.toit)); m.rotation.y = -Math.PI / 2; m.position.set(x1 + 0.3, y, 0); g.add(m);
  };
  const toitZ = (x0, x1, y, h, z0, z1) => { // pignon face caméra
    const s = new THREE.Shape(); const xc = (x0 + x1) / 2;
    s.moveTo(x0 - 0.3, 0); s.lineTo(xc, h); s.lineTo(x1 + 0.3, 0); s.lineTo(x0 - 0.3, 0);
    const geo = new THREE.ExtrudeGeometry(s, { depth: z1 - z0 + 0.5, bevelEnabled: false });
    const m = new THREE.Mesh(geo, mat(C.toit)); m.position.set(0, y, z0); g.add(m);
    // pignon crépi
    const s2 = new THREE.Shape(); s2.moveTo(x0, 0); s2.lineTo(xc, h * 0.88); s2.lineTo(x1, 0); s2.lineTo(x0, 0);
    const m2 = new THREE.Mesh(new THREE.ShapeGeometry(s2), mat(C.crepi)); m2.position.set(0, y, z1 + 0.52); g.add(m2);
  };
  const fenetres = (x0, x1, y, z, n, w = 0.55, h = 0.8) => {
    for (let k = 0; k < n; k++) { const x = x0 + (k + 0.5) * (x1 - x0) / n; boite(x - w / 2, x + w / 2, y, y + h, z, z + 0.05, C.fenetre); }
  };
  // A : gauche, pierre en bas, colombage en haut
  boite(-9, -3.4, Y0, Y0 + 1.5, -9, -4.2, C.pierre);
  boite(-9.2, -3.2, Y0 + 1.5, Y0 + 2.9, -9, -4.0, C.crepi);
  for (let x = -9.2; x <= -3.2; x += 1.0) boite(x - 0.06, x + 0.06, Y0 + 1.5, Y0 + 2.9, -4.0, -3.95, C.bois);
  boite(-9.2, -3.2, Y0 + 1.5, Y0 + 1.62, -4.0, -3.94, C.bois); boite(-9.2, -3.2, Y0 + 2.4, Y0 + 2.5, -4.0, -3.94, C.bois);
  toitX(-9.2, -3.2, Y0 + 2.9, 1.6, -9, -4.0);
  fenetres(-8.8, -3.6, Y0 + 1.9, -3.95, 4, 0.5, 0.45); fenetres(-8.8, -5.2, Y0 + 0.5, -4.2, 2); boite(-4.7, -3.9, Y0, Y0 + 1.15, -4.2, -4.15, C.porte);
  boite(-8.3, -7.7, Y0 + 3.2, Y0 + 5.2, -6.9, -6.3, C.pierre); // cheminée
  // B : centre, pignon en colombage face caméra
  boite(-2.4, 2.2, Y0, Y0 + 2.6, -9.5, -5.0, C.crepi);
  boite(-2.4, 2.2, Y0, Y0 + 0.9, -5.0, -4.95, C.pierre);
  for (let x = -2.4; x <= 2.2; x += 0.92) boite(x - 0.06, x + 0.06, Y0 + 0.9, Y0 + 2.6, -5.0, -4.93, C.bois);
  boite(-2.4, 2.2, Y0 + 0.9, Y0 + 1.02, -5.0, -4.92, C.bois); boite(-2.4, 2.2, Y0 + 2.5, Y0 + 2.62, -5.0, -4.92, C.bois);
  toitZ(-2.4, 2.2, Y0 + 2.6, 1.9, -9.5, -5.0);
  fenetres(-2.0, 1.8, Y0 + 1.3, -4.93, 3, 0.55, 0.75); boite(-0.75, 0.05, Y0, Y0 + 1.1, -4.95, -4.9, C.porte);
  fenetres(-0.6, 0.4, Y0 + 2.95, -4.4, 1, 0.45, 0.55);
  boite(1.2, 1.7, Y0 + 3.0, Y0 + 4.9, -8, -7.5, C.pierre);
  // C : droite, grande maison de pierre
  boite(3.6, 9.4, Y0, Y0 + 3.3, -9, -4.2, C.pierre);
  toitX(3.6, 9.4, Y0 + 3.3, 1.7, -9, -4.2);
  fenetres(4.0, 9.0, Y0 + 2.1, -4.2, 4, 0.55, 0.8); fenetres(5.6, 9.0, Y0 + 0.6, -4.2, 2, 0.6, 0.9);
  boite(4.2, 5.1, Y0, Y0 + 1.3, -4.2, -4.15, C.porte);
  boite(8.0, 8.6, Y0 + 3.8, Y0 + 5.8, -7, -6.4, C.pierre);
  boite(5.0, 5.6, Y0 + 3.9, Y0 + 4.7, -5.4, -4.7, C.toit); // lucarne
  // silhouettes du fond (toits et flèches dans la brume)
  const fleche = (x, z, y, r, h) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), mat(C.loin)); m.position.set(x, y + h / 2, z); m.rotation.y = Math.PI / 4; g.add(m); };
  [[-13, 3], [-6.5, 4.2], [-2.6, 3.2], [2.8, 4.6], [7, 3], [12.5, 4]].forEach(([x, h0], k) => { let h = h0;
    h *= 0.45; const b = 1.2;
    boite(x - 1.6, x + 1.6, b, b + h, -16, -13, C.loin);
    if (k % 2) { boite(x - 0.5, x + 0.5, b + h, b + h + 1.0, -15, -14, C.loin); fleche(x, -14.5, b + h + 1.0, 0.7, 2.6); }
    else toitX(x - 1.6, x + 1.6, b + h, 1.1, -16, -13);
  });
  // réverbères
  const reverbere = (x, y, z) => {
    boite(x - 0.05, x + 0.05, y, y + 1.9, z - 0.05, z + 0.05, C.fer);
    boite(x - 0.14, x + 0.14, y + 1.9, y + 2.25, z - 0.14, z + 0.14, C.lampe);
    boite(x - 0.18, x + 0.18, y + 2.25, y + 2.32, z - 0.18, z + 0.18, C.fer);
  };
  LAMPES.forEach((l) => reverbere(l[0], l[1], l[2]));
  // tonneaux et caisses
  const tonneau = (x, y, z, r = 0.36, h = 0.85) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), mat(C.tonneau)); m.position.set(x, y + h / 2, z); g.add(m); };
  tonneau(-6.3, 0, 0.5); tonneau(-5.5, 0, 0.45); tonneau(-5.9, 0, 1.15, 0.33, 0.7); tonneau(6.6, TERRASSE_Y, -2.9);
  boite(-7.6, -6.8, 0, 0.7, 0.2, 1.0, C.bois); boite(-7.4, -6.9, 0.7, 1.15, 0.3, 0.8, C.bois);
  boite(5.3, 6.1, 0, 0.7, 4.6, 5.4, C.bois); boite(6.2, 6.8, 0, 0.5, 4.9, 5.5, C.bois); tonneau(5.0, 0, 5.6, 0.34, 0.8);
  boite(7.3, 8.0, TERRASSE_Y, TERRASSE_Y + 0.6, -3.2, -2.5, C.bois);
  // vigne sur le mur de soutènement
  boite(-3.6, -0.2, 0.05, 0.95, 0.0, 0.12, C.vigne); boite(4.2, 7.4, 0.1, 0.9, 0.0, 0.12, C.vigne);
  // arbres d'automne
  const arbre = (x, y, z, s) => {
    boite(x - 0.14 * s, x + 0.14 * s, y, y + 1.9 * s, z - 0.14 * s, z + 0.14 * s, C.bois);
    [[0, 2.6, 0, 1.25, C.feuille], [-0.8, 2.1, 0.2, 0.85, C.feuille2], [0.75, 2.2, -0.1, 0.9, C.feuille], [0.1, 3.3, 0, 0.8, C.feuille2]].forEach(([dx, dy, dz, r, c]) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), mat(c)); m.position.set(x + dx * s, y + dy * s, z + dz * s); g.add(m);
    });
  };
  arbre(-8.6, 0, 3.4, 1.15); arbre(9.2, 0, 2.2, 1.0); arbre(-11.5, TERRASSE_Y, -2.2, 1.0);
  // muret bas au premier plan (bord de la place)
  boite(-16, -5.5, 0, 0.55, 5.9, 6.4, C.pierre); boite(-1.5, 16, 0, 0.55, 5.9, 6.4, C.pierre);
  boite(-5.5, -5.1, 0, 0.8, 5.8, 6.5, C.pierre); boite(-1.9, -1.5, 0, 0.8, 5.8, 6.5, C.pierre);
  if (voisin) { // la suite de la place, vers l'est
    for (let k = 0; k < 4; k++) boite(16.5, 19, 0, 0.25 * (4 - k), k * 0.5, (k + 1) * 0.5, C.pierre); // second escalier
    boite(11, 16, Y0, Y0 + 1.4, -9, -4.2, C.pierre); boite(10.8, 16.2, Y0 + 1.4, Y0 + 3.0, -9, -4.0, C.crepi); // maison D
    for (let x = 10.8; x <= 16.2; x += 0.9) boite(x - 0.06, x + 0.06, Y0 + 1.4, Y0 + 3.0, -4.0, -3.95, C.bois);
    toitX(10.8, 16.2, Y0 + 3.0, 1.7, -9, -4.0); fenetres(11.2, 15.8, Y0 + 1.8, -3.95, 4, 0.5, 0.5); fenetres(12.6, 15.8, Y0 + 0.4, -4.2, 2); boite(11.4, 12.2, Y0, Y0 + 1.15, -4.2, -4.15, C.porte);
    boite(14.6, 15.2, Y0 + 3.3, Y0 + 5.2, -7, -6.4, C.pierre);
    boite(17.4, 23, Y0, Y0 + 2.7, -9.5, -4.6, C.pierre); toitZ(17.4, 23, Y0 + 2.7, 2.0, -9.5, -4.6); // maison E, pignon de face
    fenetres(17.9, 22.5, Y0 + 1.4, -4.6, 3, 0.55, 0.75); boite(19.8, 20.6, Y0, Y0 + 1.15, -4.6, -4.55, C.porte);
    const puits = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.7, 14), mat(C.pierre)); puits.position.set(13, 0.35, 3.2); g.add(puits); // puits
    boite(12.2, 12.35, 0, 2.1, 3.1, 3.3, C.bois); boite(13.65, 13.8, 0, 2.1, 3.1, 3.3, C.bois); boite(12.0, 14.0, 2.1, 2.4, 2.7, 3.7, C.toit);
    arbre(21.5, 0, 2.6, 1.1); reverbere(15.2, 0, 1.2); reverbere(20.2, 0, 2.4); reverbere(17.2, TERRASSE_Y, -3.0);
    tonneau(10.4, 0, 0.6); tonneau(11.2, 0, 0.5); boite(22.6, 23.4, 0, 0.7, 0.3, 1.1, C.bois);
    boite(8.0, 12.0, 0.1, 0.9, 0.0, 0.12, C.vigne);
    [[17, 3.4], [21.5, 4.4], [26, 3]].forEach(([x, h0], k) => { const h = h0 * 0.45, b = 1.2; boite(x - 1.6, x + 1.6, b, b + h, -16, -13, C.loin);
      if (k % 2) { boite(x - 0.5, x + 0.5, b + h, b + h + 1.0, -15, -14, C.loin); fleche(x, -14.5, b + h + 1.0, 0.7, 2.6); } else toitX(x - 1.6, x + 1.6, b + h, 1.1, -16, -13); });
    boite(16, 30, 0, 0.55, 5.9, 6.4, C.pierre);
  }
  return g;
}

export const LAMPES = [ // x, y sol, z
  [0.55, 0, 2.35], [3.45, 0, 2.35], [-6.6, TERRASSE_Y, -3.1], [8.6, TERRASSE_Y, -0.6], [-7.8, 0, 5.4],
];
