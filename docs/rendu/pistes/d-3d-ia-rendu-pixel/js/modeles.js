// Chargement des modèles 3D générés par IA (GLB de Trellis 2) et préparation par le code :
// découpe d'une planche en plusieurs objets, mise à l'échelle, pieds au sol, masque émissif des fenêtres.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const cache = new Map();

export function chargerGLB(url) {
  if (!cache.has(url)) cache.set(url, new Promise((ok, ko) => loader.load(url, g => {
    let mesh = null; g.scene.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
    ok(mesh);
  }, undefined, ko)));
  return cache.get(url);
}

// Découpe une géométrie en morceaux le long de X : on cherche les bandes vides entre les objets.
// Renvoie des géométries triées de gauche à droite (vue de face).
export function decouperEnX(geo, { bins = 500, vide = 3, minTris = 300 } = {}) {
  const pos = geo.attributes.position, idx = geo.index.array;
  geo.computeBoundingBox();
  const x0 = geo.boundingBox.min.x, x1 = geo.boundingBox.max.x, k = bins / (x1 - x0 + 1e-6);
  const occ = new Uint8Array(bins + 1);
  for (let t = 0; t < idx.length; t += 3) {
    let a = Infinity, b = -Infinity;
    for (let j = 0; j < 3; j++) { const x = pos.getX(idx[t + j]); if (x < a) a = x; if (x > b) b = x; }
    for (let i = Math.floor((a - x0) * k); i <= Math.floor((b - x0) * k); i++) occ[i] = 1;
  }
  const coupes = []; let run = 0;
  for (let i = 0; i <= bins; i++) {
    if (!occ[i]) run++; else { if (run >= vide && i - run > 0) coupes.push(x0 + (i - run / 2) / k); run = 0; }
  }
  const bornes = [-Infinity, ...coupes, Infinity], parts = [];
  for (let p = 0; p < bornes.length - 1; p++) {
    const sel = [];
    for (let t = 0; t < idx.length; t += 3) {
      const cx = (pos.getX(idx[t]) + pos.getX(idx[t + 1]) + pos.getX(idx[t + 2])) / 3;
      if (cx > bornes[p] && cx <= bornes[p + 1]) sel.push(idx[t], idx[t + 1], idx[t + 2]);
    }
    if (sel.length / 3 < minTris) continue;
    // on recompacte les sommets utilisés
    const map = new Map(), ni = new Uint32Array(sel.length); let n = 0;
    for (let i = 0; i < sel.length; i++) { let v = map.get(sel[i]); if (v === undefined) { v = n++; map.set(sel[i], v); } ni[i] = v; }
    const g = new THREE.BufferGeometry();
    for (const name of ['position', 'normal', 'uv']) {
      const src = geo.attributes[name], sz = src.itemSize, arr = new Float32Array(n * sz);
      for (const [o, v] of map) for (let c = 0; c < sz; c++) arr[v * sz + c] = src.array[o * sz + c];
      g.setAttribute(name, new THREE.BufferAttribute(arr, sz));
    }
    g.setIndex(new THREE.BufferAttribute(ni, 1));
    parts.push(g);
  }
  return parts;
}

// Recentre en X/Z, pose la base à y = 0 et met à l'échelle (hauteur ou largeur imposée).
export function normaliser(geo, { hauteur, largeur, rotY = 0 } = {}) {
  if (rotY) geo.rotateY(rotY);
  geo.computeBoundingBox();
  const b = geo.boundingBox, c = b.getCenter(new THREE.Vector3());
  geo.translate(-c.x, -b.min.y, -c.z);
  const s = hauteur ? hauteur / (b.max.y - b.min.y) : largeur ? largeur / (b.max.x - b.min.x) : 1;
  geo.scale(s, s, s);
  geo.computeBoundingBox(); geo.computeBoundingSphere();
  return geo;
}

// Masque émissif tiré de la texture. Deux réglages : 'vitre' pour les carreaux orangés des maisons (le modèle 3D
// généré les rend ternes : on les repère à leur teinte, orange saturé presque sans bleu), 'lampe' pour le verre vif.
export function masqueEmissif(tex, { mode = 'vitre', taille = 2048 } = {}) {
  const img = tex.image, c = document.createElement('canvas'); c.width = c.height = taille;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, taille, taille);
  const d = x.getImageData(0, 0, taille, taille), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i] / 255, g = p[i + 1] / 255, b = p[i + 2] / 255, q = g / (r + 1e-5);
    let e = 0;
    if (mode === 'vitre') { if (r > 0.5 && b < 0.2 && q > 0.545 && q < 0.7 && r - b > 0.42) e = 1; }
    else if (r > 0.8 && g > 0.45 && r - b > 0.38) e = Math.min(1, (0.5 * r + 0.4 * g + 0.1 * b - 0.5) * 5 + 0.35);
    if (e > 0 && mode === 'vitre') { p[i] = 255; p[i + 1] = 190; p[i + 2] = 96; } else { p[i] *= e; p[i + 1] *= e; p[i + 2] *= e; }
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = tex.flipY; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT;
  return t;
}

// Sous-géométrie faite d'une liste de triangles (indices de triangles), sommets recompactés.
export function sousGeometrie(geo, tris) {
  const idx = geo.index.array, map = new Map(), ni = new Uint32Array(tris.length * 3); let n = 0, k = 0;
  for (const t of tris) for (let j = 0; j < 3; j++) { const o = idx[t * 3 + j]; let v = map.get(o); if (v === undefined) { v = n++; map.set(o, v); } ni[k++] = v; }
  const g = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const src = geo.attributes[name], sz = src.itemSize, arr = new Float32Array(n * sz);
    for (const [o, v] of map) for (let c = 0; c < sz; c++) arr[v * sz + c] = src.array[o * sz + c];
    g.setAttribute(name, new THREE.BufferAttribute(arr, sz));
  }
  g.setIndex(new THREE.BufferAttribute(ni, 1));
  return g;
}

// Garde les triangles dont le centre vérifie un test (sert à couper un mur, à retirer un débris).
export function extraire(geo, test) {
  const pos = geo.attributes.position, idx = geo.index.array, tris = [];
  for (let t = 0; t < idx.length / 3; t++) {
    const a = idx[t * 3], b = idx[t * 3 + 1], c = idx[t * 3 + 2];
    if (test((pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3, (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3, (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3)) tris.push(t);
  }
  return sousGeometrie(geo, tris);
}

// Composantes connexes (les sommets au même endroit sont soudés). Une planche de 3 personnages = 3 grosses composantes.
function composantes(geo, eps = 2e-4) {
  const pos = geo.attributes.position, idx = geo.index.array, nV = pos.count;
  const soud = new Int32Array(nV), cle = new Map();
  for (let i = 0; i < nV; i++) {
    const k = `${Math.round(pos.getX(i) / eps)},${Math.round(pos.getY(i) / eps)},${Math.round(pos.getZ(i) / eps)}`;
    let v = cle.get(k); if (v === undefined) { v = i; cle.set(k, v); } soud[i] = v;
  }
  const par = new Int32Array(nV); for (let i = 0; i < nV; i++) par[i] = i;
  const find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  for (let t = 0; t < idx.length; t += 3) { const a = find(soud[idx[t]]), b = find(soud[idx[t + 1]]), c = find(soud[idx[t + 2]]); par[b] = a; par[find(c)] = a; }
  const comps = new Map();
  for (let t = 0; t < idx.length / 3; t++) {
    const r = find(soud[idx[t * 3]]); let c = comps.get(r);
    if (!c) { c = { tris: [], min: new THREE.Vector3(Infinity, Infinity, Infinity), max: new THREE.Vector3(-Infinity, -Infinity, -Infinity) }; comps.set(r, c); }
    c.tris.push(t);
    for (let j = 0; j < 3; j++) { const o = idx[t * 3 + j]; const x = pos.getX(o), y = pos.getY(o), z = pos.getZ(o); c.min.min(new THREE.Vector3(x, y, z)); c.max.max(new THREE.Vector3(x, y, z)); }
  }
  return [...comps.values()].sort((a, b) => b.tris.length - a.tris.length);
}

// Découpe une planche en n objets : les n plus grosses composantes, plus les petits morceaux qui les touchent
// (arc, bâton, lanterne). Les débris isolés sont jetés. Résultat trié de gauche à droite.
export function decouperObjets(geo, n, { marge = 0.03 } = {}) {
  const comps = composantes(geo), graines = comps.slice(0, n), groupes = graines.map(c => [...c.tris]);
  const pos = geo.attributes.position, idx = geo.index.array;
  const echantillon = (c, m) => { const pts = [], pas = Math.max(1, Math.floor(c.tris.length / m)); for (let i = 0; i < c.tris.length; i += pas) { const v = idx[c.tris[i] * 3]; pts.push(pos.getX(v), pos.getY(v), pos.getZ(v)); } return pts; };
  const ptsG = graines.map(c => echantillon(c, 2500));
  for (const c of comps.slice(n)) {
    if (c.tris.length < 8) continue;
    const p = echantillon(c, 60); let best = -1, bd = Infinity;
    ptsG.forEach((g, i) => {   // distance réelle entre sommets : un arc tenu en main touche sa propriétaire, pas son voisin
      let d = Infinity;
      for (let a = 0; a < p.length; a += 3) for (let b = 0; b < g.length; b += 3) { const dx = p[a] - g[b], dy = p[a + 1] - g[b + 1], dz = p[a + 2] - g[b + 2], q = dx * dx + dy * dy + dz * dz; if (q < d) d = q; }
      if (d < bd) { bd = d; best = i; }
    });
    if (Math.sqrt(bd) < marge) groupes[best].push(...c.tris);
  }
  return graines.map((g, i) => ({ cx: (g.min.x + g.max.x) / 2, geo: sousGeometrie(geo, groupes[i]) })).sort((a, b) => a.cx - b.cx).map(o => o.geo);
}

// Proportions façon sprite de RPG : jambes raccourcies, tête grossie, silhouette épaissie. Le modèle généré est
// réaliste (5 à 6 têtes de haut) ; à 70 pixels de haut il devient un bâton illisible. On le déforme donc par le code.
export function chibi(geo, { cou = 0.8, tete = 1.32, jambes = 0.8, large = 1.12 } = {}) {
  geo.computeBoundingBox(); const b = geo.boundingBox, h = b.max.y - b.min.y, y0 = b.min.y, pos = geo.attributes.position;
  let sx = 0, sz = 0, n = 0;
  for (let i = 0; i < pos.count; i++) if ((pos.getY(i) - y0) / h > cou + 0.03) { sx += pos.getX(i); sz += pos.getZ(i); n++; }
  const cx = n ? sx / n : 0, cz = n ? sz / n : 0, sm = (a, c, x) => { const t = Math.min(1, Math.max(0, (x - a) / (c - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - y0) / h, w = sm(cou - 0.05, cou + 0.03, t), k = large * (1 - w) + tete * w;
    const ox = cx * w, oz = cz * w;
    const x = ox + (pos.getX(i) - ox) * k, z = oz + (pos.getZ(i) - oz) * k;
    let y = t < 0.42 ? t * jambes : 0.42 * jambes + (t - 0.42); if (t > cou) y += (t - cou) * (tete - 1) * 0.8;
    pos.setXYZ(i, x, y0 + y * h, z);
  }
  pos.needsUpdate = true; geo.computeVertexNormals(); return geo;
}

// Requantification d'une texture générée : on la ramène vers les teintes de la cible avant tout rendu.
// Les toits « bleu jouet » deviennent ardoise (bleu-gris), les enduits orange sont calmés, le tout un peu assombri.
export function reteinter(tex, { bleu = 0.42, chaud = 0.82, lum = 0.94, taille = 2048 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = taille;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(tex.image, 0, 0, taille, taille);
  const d = x.getImageData(0, 0, taille, taille), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], g = p[i + 1], b = p[i + 2], m = 0.3 * r + 0.55 * g + 0.15 * b;
    const froid = Math.min(1, Math.max(0, (b - r) / 40)), s = (bleu * froid + chaud * (1 - froid)), k = lum * (1 - 0.08 * froid);
    p[i] = (m + (r - m) * s) * k + 6 * froid; p[i + 1] = (m + (g - m) * s) * k + 4 * froid; p[i + 2] = (m + (b - m) * s) * k;
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = tex.flipY; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.anisotropy = 4;
  return t;
}

// Garde-fou pour les captures automatiques (Chrome sans écran, temps virtuel) : tant que la scène se prépare,
// on garde une petite requête locale en cours, sinon la capture peut partir pendant le décodage des images.
export function tenirEveille() {
  let actif = true;
  (async () => { while (actif) { try { await fetch('index.html?veille=' + Math.random(), { method: 'HEAD', cache: 'no-store' }); } catch (e) { break; } } })();
  return () => { actif = false; };
}
