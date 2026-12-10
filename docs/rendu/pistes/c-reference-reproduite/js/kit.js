// Kit d'assemblage : on empile des pièces simples (boîtes, prismes, tours) dans des "matières",
// puis tout est fusionné : un asset = une poignée d'appels de dessin, quel que soit le nombre de pièces.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tex, windowTex, rng, TS } from './tex.js';

let MATS = null;
export function mats() {
  if (MATS) return MATS;
  const std = (name, o = {}) => { const t = tex(name); const m = new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, vertexColors: true, roughness: o.rough ?? 0.92, metalness: o.metal ?? 0 }); m.normalScale.set(o.ns ?? 1, o.ns ?? 1); return m; };
  MATS = {
    rubble: std('rubble'), cobble: std('cobble', { rough: 0.8 }), setts: std('setts', { rough: 0.82 }), ashlar: std('ashlar'), stone: std('stone'), slate: std('slate', { rough: 0.9 }),
    plaster: std('plaster'), beam: std('beam'), planks: std('planks'), brick: std('brick'), earth: std('earth'), iron: std('iron', { rough: 0.55, metal: 0.35 }), bark: std('bark'),
    flat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }),
    leaf: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide }),
    winLit: new THREE.MeshStandardMaterial({ map: windowTex(true, 5), emissiveMap: windowTex(true, 5), emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.4 }),
    winDark: new THREE.MeshStandardMaterial({ map: windowTex(false, 6), roughness: 0.25, metalness: 0.2 }),
    glow: new THREE.MeshStandardMaterial({ color: 0xffe6b0, emissive: 0xffd08a, emissiveIntensity: 1.25, roughness: 0.5 }),
  };
  return MATS;
}

const V = new THREE.Vector3(), N3 = new THREE.Vector3();
export class Kit {
  constructor(seed = 1) { this.parts = {}; this.R = rng(seed * 7919 + 13); }
  // ajoute une géométrie quelconque (déjà munie d'UV)
  add(mat, g0, x = 0, y = 0, z = 0, o = {}) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    const P = g.attributes.position, n = P.count, col = new Float32Array(n * 3), t = o.tint ?? 1, tc = Array.isArray(t) ? t : [t, t, t];
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
    for (let i = 0; i < n; i++) { const f = o.grad ? o.grad[0] + (o.grad[1] - o.grad[0]) * ((P.getY(i) - y0) / Math.max(1e-6, y1 - y0)) : 1; col[i * 3] = tc[0] * f; col[i * 3 + 1] = tc[1] * f; col[i * 3 + 2] = tc[2] * f; }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), o.q || new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'YXZ')), new THREE.Vector3(1, 1, 1));
    if (o.parent) m.premultiply(o.parent);
    g.applyMatrix4(m);
    (this.parts[mat] ||= []).push(g);
    return this;
  }
  // boîte avec UV à l'échelle du monde. long:true = le fil de la texture suit le grand côté.
  box(mat, w, h, d, x, y, z, o = {}) {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(), P = g.attributes.position, Nn = g.attributes.normal, uv = g.attributes.uv;
    const dims = [w, h, d], L = dims.indexOf(Math.max(w, h, d)), ou = o.uvo ? o.uvo[0] : this.R() * TS, ov = o.uvo ? o.uvo[1] : this.R() * TS;
    for (let i = 0; i < P.count; i++) {
      const p = [P.getX(i), P.getY(i), P.getZ(i)], nx = Math.abs(Nn.getX(i)), ny = Math.abs(Nn.getY(i));
      let a, b; if (nx > 0.5) { a = 2; b = 1; } else if (ny > 0.5) { a = 0; b = 2; } else { a = 0; b = 1; }
      if (o.long && b === L) { const t = a; a = b; b = t; }
      if (o.vert && a === L) { const t = a; a = b; b = t; }
      uv.setXY(i, (p[a] + ou) / TS, (p[b] + ov) / TS);
    }
    return this.add(mat, g, x, y, z, o);
  }
  // prisme : un contour 2D (x, y) extrudé sur une épaisseur (centrée en z)
  prism(mat, pts, th, x, y, z, o = {}) {
    const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
    const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.translate(0, 0, -th / 2);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / TS, uv.getY(i) / TS);
    return this.add(mat, g, x, y, z, o);
  }
  // cylindre / cône (rt = rayon haut, rb = rayon bas)
  cyl(mat, rt, rb, h, seg, x, y, z, o = {}) {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open); const uv = g.attributes.uv, c = Math.PI * (rt + rb);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * c / TS, uv.getY(i) * h / TS);
    if (o.flatShade) { const g2 = g.toNonIndexed(); g2.computeVertexNormals(); return this.add(mat, g2, x, y, z, o); }
    return this.add(mat, g, x, y, z, o);
  }
  // solide de révolution à partir d'un profil [(rayon, hauteur)...]
  lathe(mat, prof, seg, x, y, z, o = {}) {
    const g = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), seg); const uv = g.attributes.uv;
    const hh = prof[prof.length - 1][1] - prof[0][1], rr = Math.max(...prof.map(p => p[0]));
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * Math.PI * rr / TS, uv.getY(i) * hh / TS);
    return this.add(mat, g, x, y, z, o);
  }
  // fusionne tout : un maillage par matière
  build(o = {}) {
    const M = mats(), grp = new THREE.Group(); let tris = 0;
    for (const [name, list] of Object.entries(this.parts)) {
      const g = mergeGeometries(list, false); for (const l of list) l.dispose();
      const mesh = new THREE.Mesh(g, M[name]); mesh.castShadow = name !== 'glow' && name !== 'winLit'; mesh.receiveShadow = true; mesh.name = name;
      grp.add(mesh); tris += g.attributes.position.count / 3;
    }
    grp.userData.tris = tris; grp.userData.calls = grp.children.length;
    return grp;
  }
}
export const faceM = (x, y, z, yaw) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
