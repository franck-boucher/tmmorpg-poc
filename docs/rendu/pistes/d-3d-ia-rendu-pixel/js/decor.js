// Le décor : modèles 3D générés par IA (maisons, terrasse à escalier, réverbère, tonneau, caisse) posés et
// assemblés par le code, plus ce que le code dessine seul (sol pavé, gradins du fond, vigne, arbres, flèches).
import * as THREE from 'three';
import { chargerGLB, decouperObjets, extraire, normaliser, masqueEmissif, reteinter } from './modeles.js';
import { cuireSprites, materiauSprite, QUAD } from './sprites.js';
import { chargerPersos } from './persos.js';
import { texSol, texMur, texFeuillage, texHalo } from './textures.js';
import { rng } from './outils.js';

export const HAUT = 1.64;          // hauteur de la terrasse (2e niveau de la grille)
export const hauteurCase = (x, z) => (z < 0 ? HAUT : 0);

const matIA = (map, o = {}) => {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 0 });
  if (o.emissif) { m.emissiveMap = masqueEmissif(map, { mode: o.mode ?? 'vitre' }); m.emissive = new THREE.Color(1.0, 0.85, 0.6); m.emissiveIntensity = o.emissif; }
  return m;
};
const poser = (scene, geo, mat, x, y, z, ry = 0, s = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };

export async function construireDecor(scene, P) {
  const persosP = chargerPersos(P.chibi);      // tous les fichiers partent en même temps
  const [mA, mB, mT, mX] = await Promise.all(['maison-a', 'maison-b', 'terrasse', 'accessoires'].map(n => chargerGLB(`assets/glb/${n}.glb`)));
  const R = rng(11), out = { lampes: [], fumees: [] };

  // ---- sol : deux niveaux --------------------------------------------------------------------------------
  const amasBas = [[-3.5, 0.6, 2.2, 3], [3.2, 0.6, 2.2, 3], [-9, 7.5, 3, 2.5], [-6, 9, 3, 2], [9.5, 6.5, 2.2], [-7, 1.5, 1.5], [7, 2, 1.5]];
  const solBas = new THREE.Mesh(new THREE.PlaneGeometry(40, 16).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: texSol({ w: 40, h: 16, seed: 4, terre: 0.535, amas: amasBas, feuilles: 3200, x0: -20, z0: 0 }), roughness: 1 }));
  solBas.position.set(0, 0, 8); solBas.receiveShadow = true; scene.add(solBas);
  const amasHaut = [[-6.3, -2.6, 2.4], [7.2, -3.2, 2.4], [-3, -3.6, 1.6, 2], [3.4, -3.9, 1.6, 2], [0, -0.6, 3.5, 3]];
  const solHaut = new THREE.Mesh(new THREE.PlaneGeometry(40, 12).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: texSol({ w: 40, h: 12, seed: 9, rang: 0.36, taille: [0.45, 0.8], terre: 0.6, amas: amasHaut, feuilles: 1500, teinte: [0.96, 0.97, 1.02], x0: -20, z0: -12 }), roughness: 1 }));
  solHaut.position.set(0, HAUT - 0.02, -6.1); solHaut.receiveShadow = true; scene.add(solHaut);

  // ---- terrasse à escalier (modèle IA) : nettoyée, puis prolongée en répétant son tronçon de mur ---------
  const gT = extraire(mT.geometry, (x, y, z) => z > -0.095);                 // on retire les retours latéraux et un débris
  const prep = g => { g.translate(0, 0.1975, 0.085); g.scale(8, 8, 8); g.computeBoundingBox(); g.computeBoundingSphere(); return g; };
  const matT = matIA(mT.material.map);
  const segD = prep(extraire(gT, (x, y, z) => x > 0.104 && z < 0.0)), segG = prep(extraire(gT, (x, y, z) => x < -0.104 && z < 0.0));
  poser(scene, prep(gT), matT, 0, 0, -0.2);
  for (let k = 1; k <= 3; k++) { poser(scene, segD, matT, 2.82 * k, 0, -0.2); poser(scene, segG, matT, -2.82 * k, 0, -0.2); }
  { const t = texMur(5); t.repeat.set(5, HAUT / 4); const b = new THREE.Mesh(new THREE.BoxGeometry(40, HAUT - 0.06, 0.3), new THREE.MeshStandardMaterial({ map: t, roughness: 1, color: 0x9a948c })); b.position.set(0, (HAUT - 0.06) / 2, -0.12); scene.add(b); }

  // ---- maisons (modèles IA) --------------------------------------------------------------------------------
  const gA = normaliser(mA.geometry, { hauteur: 4.6 }), gB = normaliser(mB.geometry, { hauteur: 4.15 });
  const matA = matIA(mA.material.map, { emissif: 6.5 }), matB = matIA(mB.material.map, { emissif: 6.5 });
  matA.map = reteinter(mA.material.map); matB.map = reteinter(mB.material.map);          // l'émissif est repéré sur la texture d'origine
  out.maisons = [{ geo: gA, map: matA.map }, { geo: gB, map: matB.map }];
  const maisons = [
    [gA, matA, -3.3, HAUT, -5.2, 0, 1], [gB, matB, 3.7, HAUT, -5.7, 0, 1],
    [gB, matB, -9.4, HAUT, -5.6, Math.PI / 2, 0.95], [gA, matA, 9.2, HAUT, -5.0, -Math.PI / 2, 1.02],
    [gA, matA, -9.6, 0, 3.4, Math.PI / 2, 0.95], [gB, matB, 10.0, 0, 3.6, -Math.PI / 2, 1.0],
  ];
  for (const [g, m, x, y, z, ry, s] of maisons) { poser(scene, g, m, x, y, z, ry, s); }
  out.fumees.push([-3.9, HAUT + 5.0, -6.0], [4.1, HAUT + 4.5, -6.9]);

  // ---- ombres de contact (code) : un dégradé sombre au pied des murs et des maisons ancre le décor au sol ------
  { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 10, 32, 32, 32); g.addColorStop(0, 'rgba(18,14,24,0.62)'); g.addColorStop(0.55, 'rgba(18,14,24,0.4)'); g.addColorStop(1, 'rgba(18,14,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c), mo = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
    const tache = (x0, y, z0, w, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, p).rotateX(-Math.PI / 2), mo); m.position.set(x0, y + 0.02, z0); m.renderOrder = 1; scene.add(m); };
    for (const [g, m, x, y, z, ry, s] of maisons) { g.computeBoundingBox(); const b = g.boundingBox, w = (b.max.x - b.min.x) * s, p = (b.max.z - b.min.z) * s, tourne = Math.abs(Math.sin(ry)) > 0.5; tache(x, y, z, (tourne ? p : w) + 1.8, (tourne ? w : p) + 1.8); }
    for (let x = -18; x <= 18; x += 3) tache(x, 0, 0.7, 4.5, 1.9);
    tache(0, 0, 1.9, 3.6, 3.4); }

  // ---- réverbères, tonneaux, caisses (une seule planche IA, découpée par le code) -----------------------------
  const [gLampe, gTonneau, gCaisse] = decouperObjets(mX.geometry, 3);
  normaliser(gLampe, { hauteur: 2.7 }); normaliser(gTonneau, { hauteur: 0.74 }); normaliser(gCaisse, { hauteur: 0.7 });
  const matX = matIA(mX.material.map, { emissif: 3.6, mode: 'lampe' });
  const halo = texHalo();
  const lampes = [[-1.95, 0, 0.85, 1], [1.95, 0, 0.85, 1], [-5.6, HAUT, -1.25, 1], [5.5, HAUT, -1.45, 1], [-6.4, 0, 5.3, 0], [6.6, 0, 5.1, 0], [0.4, HAUT, -3.7, 0]];
  for (const [x, y, z, fort] of lampes) {
    poser(scene, gLampe, matX, x, y, z, R() * 6.28);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: new THREE.Color(2.6, 1.5, 0.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.3 }));
    s.position.set(x, y + 2.28, z); s.scale.setScalar(1.25); scene.add(s);
    const L = new THREE.PointLight(0xffa85a, fort ? 5.5 : 3.6, 7, 1.8); L.position.set(x, y + 2.2, z + 0.15); scene.add(L);
    out.lampes.push({ pos: L.position.clone(), light: L, base: L.intensity, col: new THREE.Color(1.0, 0.6, 0.26).multiplyScalar(fort ? 2.0 : 1.4) });
  }
  const tonneaux = [[-6.3, 0, 1.0, 1], [-5.6, 0, 0.95, 0.9], [-5.95, 0.72, 0.98, 0.8], [6.2, 0, 1.05, 1], [2.3, HAUT, -3.9, 0.95], [-7.4, HAUT, -3.6, 1], [7.5, 0, 6.3, 1.05], [-4.9, HAUT, -4.2, 0.9]];
  for (const [x, y, z, s] of tonneaux) poser(scene, gTonneau, matX, x, y, z, R() * 6.28, s);
  const caisses = [[6.95, 0, 1.25, 0.4, 1], [-4.9, 0, 1.0, 2.2, 0.9], [5.6, HAUT, -4.3, 1.2, 1], [-7.2, 0, 5.9, 3.4, 1], [1.5, HAUT, -4.1, 5.0, 0.85]];
  for (const [x, y, z, ry, s] of caisses) poser(scene, gCaisse, matX, x, y, z, ry, s);

  // ---- fond : la ville qui s'éloigne dans la brume. Les maisons lointaines sont des imposteurs : le même modèle
  // 3D, photographié une fois en sprite pixel (8 directions, 3 tailles), puis posé par dizaines pour presque rien.
  { const t = texMur(8); t.repeat.set(10, 5); const loin = new THREE.Mesh(new THREE.PlaneGeometry(80, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: t, roughness: 1, color: 0x8a8580 })); loin.position.set(0, HAUT - 0.05, -30); scene.add(loin); }
  const vitre = (r, g, b) => (r > 0.44 && b < 0.2 && g / r > 0.5 && g / r < 0.74 && r - b > 0.33 ? 1 : 0);
  const ctxLoin = { ...P.ctx, uAmb: { value: new THREE.Color(0.7, 0.74, 0.84) } };
  const rangs = [{ z: -10.6, y: HAUT + 0.3, e: 0.82, pas: 3.5 }, { z: -14.6, y: HAUT + 0.9, e: 0.74, pas: 3.1 }, { z: -19, y: HAUT + 1.4, e: 0.66, pas: 2.8 }, { z: -24, y: HAUT + 1.8, e: 0.6, pas: 2.6 }];
  for (const rg of rangs) {
    const pp = P.ppu * rg.e, planches = out.maisons.map(m => {
      m.geo.computeBoundingBox(); const b = m.geo.boundingBox, diag = Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z), h = b.max.y;
      return cuireSprites(P.renderer, m.geo, m.map, { ppu: pp, pitch: P.pitch, Lview: P.Lvue, ss: 2, emissif: vitre, cellW: Math.ceil(diag * pp * 1.06 / 2) * 2 + 4, cellH: Math.ceil((h * Math.cos(P.pitch) + diag * Math.sin(P.pitch)) * pp) + 10, pivotY: Math.ceil(diag / 2 * Math.sin(P.pitch) * pp) + 4 });
    });
    for (let x = -19 + R() * 2; x < 19; x += rg.pas * (0.85 + R() * 0.3)) {
      const k = R() < 0.5 ? 0 : 1, mat = materiauSprite(planches[k], ctxLoin); mat.uniforms.uFrame.value.x = [0, 0, 1, 7, 2, 6, 4][Math.floor(R() * 7)]; mat.uniforms.uEmi.value = 2.2;
      const m = new THREE.Mesh(QUAD, mat); m.frustumCulled = false; m.position.set(x, rg.y, rg.z + (R() - 0.5) * 1.6); scene.add(m);
    }
  }
  // flèches et dômes : silhouettes simples, la brume fait le reste
  const ardoise = new THREE.MeshStandardMaterial({ color: 0x4d586b, roughness: 1, flatShading: true }), laiton = new THREE.MeshStandardMaterial({ color: 0x8a7440, roughness: 0.8, flatShading: true }), pierre = new THREE.MeshStandardMaterial({ color: 0x77706a, roughness: 1, flatShading: true });
  const fleche = (x, y, z, h, r, mat) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, h * 0.55, 8), pierre); b.position.set(x, y + h * 0.275, z); const c = new THREE.Mesh(new THREE.ConeGeometry(r * 1.25, h * 0.6, 8), mat); c.position.set(x, y + h * 0.55 + h * 0.3, z); scene.add(b, c); };
  const dome = (x, y, z, r) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, r * 1.6, 10), pierre); b.position.set(x, y + r * 0.8, z); const dd = new THREE.Mesh(new THREE.SphereGeometry(r * 1.08, 10, 6, 0, 6.283, 0, 1.571), laiton); dd.position.set(x, y + r * 1.6, z); const l = new THREE.Mesh(new THREE.ConeGeometry(r * 0.25, r * 1.1, 6), laiton); l.position.set(x, y + r * 2.9, z); scene.add(b, dd, l); };
  fleche(-7.2, HAUT, -12.6, 7.5, 0.8, laiton); fleche(0.6, HAUT, -13.2, 8.5, 0.85, ardoise); fleche(12.2, HAUT, -13.5, 7, 0.8, laiton); dome(6.6, HAUT, -16.8, 1.7); dome(-13.5, HAUT, -17.5, 1.9);
  fleche(-2.4, HAUT, -18.5, 9.5, 0.9, laiton); fleche(16, HAUT, -20, 9, 0.9, ardoise); fleche(-18, HAUT, -21, 8, 0.8, ardoise); dome(1.5, HAUT, -23, 2.2); fleche(9, HAUT, -24, 10, 0.9, laiton); fleche(-9, HAUT, -25, 10, 0.9, ardoise);

  // ---- vigne et arbres d'automne (code) ----------------------------------------------------------------------
  const quad = new THREE.PlaneGeometry(1, 1);
  const feuillage = (variante, n) => { const m = new THREE.InstancedMesh(quad, new THREE.MeshLambertMaterial({ map: texFeuillage(7 + variante, variante), alphaTest: 0.5, side: THREE.DoubleSide }), n); m.count = 0; m.castShadow = true; scene.add(m); return m; };
  const F = [feuillage(0, 900), feuillage(1, 900), feuillage(2, 500)], M4 = new THREE.Matrix4(), Qr = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
  const feuille = (v, x, y, z, s, lum = 1, ry = null) => { const f = F[v]; if (f.count >= f.instanceMatrix.count) return; E.set((R() - 0.5) * 0.7, ry ?? (P.yaw + (R() - 0.5) * 1.2), (R() - 0.5) * 0.8); M4.compose(V.set(x, y, z), Qr.setFromEuler(E), S.set(s, s, s)); f.setMatrixAt(f.count, M4); f.setColorAt(f.count, C.setRGB(lum * 0.78, lum * 0.76, lum * 0.8)); f.count++; };
  const bois = new THREE.MeshStandardMaterial({ color: 0x3f2c20, roughness: 1 }), boisClair = new THREE.MeshStandardMaterial({ color: 0x5a4330, roughness: 1 });
  const piquetG = new THREE.BoxGeometry(0.08, 1.15, 0.08).translate(0, 0.575, 0), cepG = new THREE.CylinderGeometry(0.035, 0.06, 0.7, 5).translate(0, 0.35, 0);
  const rangVigne = (x0, z0, x1, z1, y = 0) => {
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.85);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      const p = new THREE.Mesh(piquetG, i % 2 ? bois : boisClair); p.position.set(x, y, z); p.rotation.set((R() - 0.5) * 0.12, R() * 3, (R() - 0.5) * 0.12); p.castShadow = true; scene.add(p);
      if (i < n) { const c = new THREE.Mesh(cepG, bois); c.position.set(x + (x1 - x0) / n * 0.5, y, z + (z1 - z0) / n * 0.5); c.rotation.z = (R() - 0.5) * 0.5; scene.add(c);
        for (let k = 0; k < 6; k++) feuille(R() < 0.55 ? 0 : R() < 0.6 ? 1 : 2, x + (x1 - x0) / n * R(), y + 0.45 + R() * 0.55, z + (z1 - z0) / n * R() + (R() - 0.5) * 0.25, 0.42 + R() * 0.3, 0.75 + R() * 0.4); }
    }
  };
  rangVigne(-13.5, 7.4, -4.6, 7.4); rangVigne(-13.5, 8.9, -5.6, 8.9); rangVigne(-13, 10.4, -6.5, 10.4); rangVigne(4.2, 8.2, 12.5, 8.2); rangVigne(5.2, 9.8, 13, 9.8);
  // lierre roux sur le mur de la terrasse
  for (const [xa, xb] of [[1.5, 4.1], [-4.0, -2.3], [5.2, 7.2]]) for (let i = 0; i < 60; i++) { const u = R(), x = xa + (xb - xa) * u, h = (0.25 + 1.25 * Math.pow(R(), 0.7)) * (0.5 + 0.5 * Math.sin(u * 3.14)); feuille(R() < 0.7 ? 0 : 2, x, h, 0.36 + R() * 0.06, 0.3 + R() * 0.22, 0.7 + R() * 0.45, (R() - 0.5) * 0.5); }
  // herbes sèches et feuilles amassées au pied du mur et des maisons
  for (let i = 0; i < 150; i++) { const x = -15 + R() * 30; if (Math.abs(x) < 1.3) continue; feuille(R() < 0.7 ? 1 : 2, x, 0.1 + R() * 0.12, 0.42 + R() * 0.35, 0.22 + R() * 0.2, 0.6 + R() * 0.35); }
  for (let i = 0; i < 90; i++) { const x = -15 + R() * 30; feuille(R() < 0.6 ? 1 : 0, x, HAUT + 0.1 + R() * 0.1, -0.42 - R() * 0.3, 0.2 + R() * 0.18, 0.6 + R() * 0.35); }
  const arbre = (x, y, z, h, v) => {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.24, h * 0.5, 6).translate(0, h * 0.25, 0), bois); tr.position.set(x, y, z); tr.rotation.z = (R() - 0.5) * 0.12; tr.castShadow = true; scene.add(tr);
    for (let b = 0; b < 3; b++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, h * 0.4, 5).translate(0, h * 0.2, 0), bois); br.position.set(x, y + h * 0.36, z); br.rotation.set((R() - 0.5) * 1.3, R() * 6, (R() - 0.5) * 1.3); scene.add(br); }
    for (let i = 0; i < 110; i++) {
      const a = R() * 6.283, e = Math.acos(1 - R() * 1.6), r = h * 0.4 * (0.5 + 0.5 * R());
      const fx = Math.sin(e) * Math.cos(a) * r * 1.15, fy = Math.cos(e) * r * 0.8, fz = Math.sin(e) * Math.sin(a) * r * 1.15;
      feuille(R() < 0.6 ? v : (v + 1) % 3, x + fx, y + h * 0.6 + fy, z + fz, 0.6 + R() * 0.5, 0.62 + 0.5 * (fy / (h * 0.3) * 0.5 + 0.5) + R() * 0.15);
    }
  };
  arbre(-6.4, HAUT, -2.9, 3.6, 0); arbre(7.3, HAUT, -3.4, 3.9, 1); arbre(10.6, 0, 6.9, 3.4, 0); arbre(-13.2, HAUT, -3.2, 4.2, 1); arbre(13.6, HAUT, -3.0, 3.8, 0);
  for (const f of F) { f.instanceMatrix.needsUpdate = true; if (f.instanceColor) f.instanceColor.needsUpdate = true; }

  out.persos = await persosP;
  return out;
}
