// Kit modulaire d'architecture : un "constructeur" qui accumule des triangles par matière (un seul appel de
// dessin par matière), avec des UV en mètres (densité de texels constante) et une teinte par sommet (salissure, AO).
import * as THREE from 'three';

const V = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = a => Math.hypot(a[0], a[1], a[2]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const sc = (a, s) => [a[0] * s, a[1] * s, a[2] * s];

export class Builder {
  constructor(mats) { this.mats = mats; this.G = {}; this.M = [new THREE.Matrix4()]; this.tris = 0; this.dur = 0; }   // dur = 1 : gros volume (maison, pressoir), jamais troué par le cône autour du personnage
  at(x, y, z, ry, fn) { const m = this.M[this.M.length - 1].clone().multiply(new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z)); this.M.push(m); fn(); this.M.pop(); }
  xf(m4, fn) { const m = this.M[this.M.length - 1].clone().multiply(m4); this.M.push(m); fn(); this.M.pop(); }
  _w(p) { const e = this.M[this.M.length - 1].elements; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]]; }
  _d(p) { const e = this.M[this.M.length - 1].elements; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2], e[1] * p[0] + e[5] * p[1] + e[9] * p[2], e[2] * p[0] + e[6] * p[1] + e[10] * p[2]]; }
  _g(name) { if (!this.mats[name]) throw new Error('matière inconnue : ' + name); return this.G[name] || (this.G[name] = { p: [], n: [], u: [], c: [], d: [] }); }
  // polygone convexe (3 ou 4 points). o.out : direction extérieure ; o.uv : UV explicites ; o.edge : UV le long des arêtes ;
  // o.c : teinte (nombre ou tableau par sommet) ; o.tint : [r,g,b] ; o.n : normales par sommet (lissage)
  poly(mat, pts, o = {}) {
    const g = this._g(mat), m = this.mats[mat].userData.m || 1;
    let P = pts.map(p => this._w(p)), idx = pts.map((_, i) => i);
    let n = nrm(cross(sub(P[1], P[0]), sub(P[P.length - 1], P[0])));
    if (o.out && dot(n, this._d(o.out)) < 0) { idx.reverse(); n = sc(n, -1); }
    let uv;
    if (o.uv) uv = o.uv;
    else if (o.edge) {
      const A = P[0], eu = nrm(sub(P[1], A)); let ev = sub(P[P.length - 1], A); ev = nrm(sub(ev, sc(eu, dot(ev, eu))));
      uv = P.map(p => { const d = sub(p, A); return [(dot(d, eu) + (o.uo || 0)) / m, (dot(d, ev) + (o.vo || 0)) / m]; });
    } else {
      const ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]);
      uv = P.map(p => (ay > 0.7 ? [p[0] / m, -p[2] / m] : ax > az ? [-p[2] * Math.sign(n[0]) / m, p[1] / m] : [p[0] * Math.sign(n[2]) / m, p[1] / m]));
    }
    const t = o.tint || [1, 1, 1];
    const emit = k => {
      const i = idx[k]; g.p.push(P[i][0], P[i][1], P[i][2]);
      const nn = o.n ? nrm(this._d(o.n[i])) : n; g.n.push(nn[0], nn[1], nn[2]);
      g.u.push(uv[i][0], uv[i][1]);
      const c = Array.isArray(o.c) ? o.c[i] : (o.c ?? 1); g.c.push(t[0] * c, t[1] * c, t[2] * c); g.d.push(this.dur);
    };
    for (let k = 1; k < P.length - 1; k++) { emit(0); emit(k); emit(k + 1); this.tris++; }
  }
  quad(mat, a, b, c, d, o) { this.poly(mat, [a, b, c, d], o); }
  // boîte orientée : centre + 3 demi-vecteurs. o.skip : faces à ne pas créer ('t','b','f','k','r','l'), o.cb/o.ct : teinte bas/haut
  obox(mat, C, X, Y, Z, o = {}) {
    const P = (sx, sy, sz) => [C[0] + X[0] * sx + Y[0] * sy + Z[0] * sz, C[1] + X[1] * sx + Y[1] * sy + Z[1] * sz, C[2] + X[2] * sx + Y[2] * sy + Z[2] * sz];
    const skip = o.skip || '', cb = o.cb ?? o.c ?? 1, ct = o.ct ?? o.c ?? 1;
    const F = [['t', [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], Y], ['b', [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], sc(Y, -1)],
      ['f', [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], Z], ['k', [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]], sc(Z, -1)],
      ['r', [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], X], ['l', [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], sc(X, -1)]];
    for (const [k, cs, out] of F) {
      if (skip.includes(k)) continue;
      let pts = cs.map(s => P(...s)), cols = cs.map(s => (s[1] < 0 ? cb : ct));
      if (o.grain) { // fil du bois le long de la plus grande arête
        if (len(sub(pts[1], pts[0])) < len(sub(pts[3], pts[0]))) { pts = [pts[1], pts[2], pts[3], pts[0]]; cols = [cols[1], cols[2], cols[3], cols[0]]; }
        this.poly(mat, pts, { out, c: cols, tint: o.tint, edge: true, uo: o.uo ?? (C[0] * 3.1 + C[1] * 1.7 + C[2] * 2.3), vo: o.vo ?? (C[0] * 1.3 + C[2] * 0.7 + C[1]) });
      } else this.poly(mat, pts, { out, c: cols, tint: o.tint });
    }
  }
  box(mat, x0, y0, z0, x1, y1, z1, o) { this.obox(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], o); }
  // boîte au dessus chanfreiné (marches, chaperons, appuis, chapeaux) : casse la silhouette cubique
  bevel(mat, x0, y0, z0, x1, y1, z1, ch = 0.03, o = {}) {
    this.box(mat, x0, y0, z0, x1, y1 - ch, z1, { ...o, skip: (o.skip || '') + 't' });
    const a = [x0, y1 - ch, z1], b = [x1, y1 - ch, z1], c = [x1, y1 - ch, z0], d = [x0, y1 - ch, z0];
    const A = [x0 + ch, y1, z1 - ch], B = [x1 - ch, y1, z1 - ch], Cc = [x1 - ch, y1, z0 + ch], D = [x0 + ch, y1, z0 + ch];
    const q = { c: o.ct ?? o.c ?? 1, tint: o.tint };
    this.quad(mat, A, B, Cc, D, { ...q, out: [0, 1, 0] });
    this.quad(mat, a, b, B, A, { ...q, out: [0, 1, 1] }); this.quad(mat, b, c, Cc, B, { ...q, out: [1, 1, 0] });
    this.quad(mat, c, d, D, Cc, { ...q, out: [0, 1, -1] }); this.quad(mat, d, a, A, D, { ...q, out: [-1, 1, 0] });
  }
  // solide de révolution (balustres, tonneaux, pots, dômes, flèches). prof : [[rayon, y], ...] du bas vers le haut
  lathe(mat, cx, cy, cz, prof, seg = 8, o = {}) {
    const m = 1; let vl = 0;
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], dr = r1 - r0, dy = y1 - y0, L = Math.hypot(dr, dy) || 1, nr = dy / L, ny = -dr / L;
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * 6.2832 + (o.rot || 0), a1 = ((i + 1) / seg) * 6.2832 + (o.rot || 0), c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1), cm = Math.cos((a0 + a1) / 2), smm = Math.sin((a0 + a1) / 2);
        const pts = [[cx + c0 * r0, cy + y0, cz + s0 * r0], [cx + c1 * r0, cy + y0, cz + s1 * r0], [cx + c1 * r1, cy + y1, cz + s1 * r1], [cx + c0 * r1, cy + y1, cz + s0 * r1]];
        const R = Math.max(r0, r1) * 6.2832, uv = [[(i / seg) * R, vl], [((i + 1) / seg) * R, vl], [((i + 1) / seg) * R, vl + L], [(i / seg) * R, vl + L]].map(([u, v]) => [u / (this.mats[mat].userData.m || 1) + (o.uo || 0), v / (this.mats[mat].userData.m || 1)]);
        const n0 = [c0 * nr, ny, s0 * nr], n1 = [c1 * nr, ny, s1 * nr];
        if (r0 < 1e-4) this.poly(mat, [pts[0], pts[2], pts[3]], { out: [cm * nr, ny, smm * nr], uv: [uv[0], uv[2], uv[3]], n: o.flat ? null : [n0, n1, n0], c: o.c, tint: o.tint });
        else if (r1 < 1e-4) this.poly(mat, [pts[0], pts[1], pts[2]], { out: [cm * nr, ny, smm * nr], uv: [uv[0], uv[1], uv[2]], n: o.flat ? null : [n0, n1, n1], c: o.c, tint: o.tint });
        else this.poly(mat, pts, { out: [cm * nr, ny + 1e-4, smm * nr], uv, n: o.flat ? null : [n0, n1, n1, n0], c: o.c, tint: o.tint });
      }
      vl += L;
    }
  }
  // tube entre deux points (mâts, branches, ferronnerie)
  tube(mat, p0, p1, r0, r1 = r0, seg = 6, o = {}) {
    const ax = nrm(sub(p1, p0)), ref = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = nrm(cross(ax, ref)), e2 = cross(ax, e1), L = len(sub(p1, p0)), m = this.mats[mat].userData.m || 1;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * 6.2832, a1 = ((i + 1) / seg) * 6.2832;
      const d0 = V(sc(e1, Math.cos(a0)), e2, Math.sin(a0)), d1 = V(sc(e1, Math.cos(a1)), e2, Math.sin(a1));
      const pts = [V(p0, d0, r0), V(p0, d1, r0), V(p1, d1, r1), V(p1, d0, r1)], R = Math.max(r0, r1) * 6.2832;
      this.poly(mat, pts, { out: V(d0, d1), n: o.flat ? null : [d0, d1, d1, d0], uv: [[L * 0 / m, (i / seg) * R / m], [0, ((i + 1) / seg) * R / m], [L / m, ((i + 1) / seg) * R / m], [L / m, (i / seg) * R / m]], c: o.c, tint: o.tint });
    }
  }
  build(o = {}) {
    const out = [];
    for (const name in this.G) {
      const g = this.G[name]; if (!g.p.length) continue; const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(g.u, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(g.c, 3)); geo.setAttribute('aDur', new THREE.Float32BufferAttribute(g.d, 1));
      const mesh = new THREE.Mesh(geo, this.mats[name]); mesh.castShadow = o.cast ?? true; mesh.receiveShadow = name !== 'leaf'; mesh.name = name; out.push(mesh);
    }
    return out;
  }
}

// Repère d'une façade : origine en bas à gauche (vue de dehors), u le long du mur, v vers le haut, n vers l'extérieur.
export function face(b, O, R, N) {
  const P = (u, v, n = 0) => [O[0] + R[0] * u + N[0] * n, O[1] + v, O[2] + R[2] * u + N[2] * n];
  return {
    P, N, R,
    box(mat, u0, v0, u1, v1, n0, n1, o) { b.obox(mat, P((u0 + u1) / 2, (v0 + v1) / 2, (n0 + n1) / 2), sc(R, (u1 - u0) / 2), [0, (v1 - v0) / 2, 0], sc(N, (n1 - n0) / 2), o); },
    beam(mat, a, c, t, n0, n1, o) {
      const du = c[0] - a[0], dv = c[1] - a[1], L = Math.hypot(du, dv);
      b.obox(mat, P((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (n0 + n1) / 2), [R[0] * du / 2, dv / 2, R[2] * du / 2], [R[0] * (-dv / L) * t / 2, (du / L) * t / 2, R[2] * (-dv / L) * t / 2], sc(N, (n1 - n0) / 2), { grain: true, ...o });
    },
    quad(mat, u0, v0, u1, v1, n, o) { b.quad(mat, P(u0, v0, n), P(u1, v0, n), P(u1, v1, n), P(u0, v1, n), { out: N, ...o }); },
    poly(mat, uvn, o) { b.poly(mat, uvn.map(q => P(q[0], q[1], q[2] || 0)), { out: N, ...o }); },
  };
}

// ---- pièces -----------------------------------------------------------------------------------------------------
const TINTS = { none: null };
export function windowPiece(b, F, uc, v0, w, h, o = {}) {
  const N = b.mats.glass.userData.N, k = o.k ?? 0, style = o.style || 'stone';
  F.quad('glass', uc - w / 2, v0, uc + w / 2, v0 + h, 0.035, { uv: [[k / N, 0], [(k + 1) / N, 0], [(k + 1) / N, 1], [k / N, 1]], tint: o.tint });
  if (style === 'stone') {
    b.at(0, 0, 0, 0, () => {
      F.box('trim', uc - w / 2 - 0.16, v0 - 0.13, uc + w / 2 + 0.16, v0, 0, 0.17, { ct: 1.05, cb: 0.75 });           // appui saillant
      F.box('trim', uc - w / 2 - 0.15, v0 + h, uc + w / 2 + 0.15, v0 + h + 0.2, 0, 0.11, { cb: 0.8 });                 // linteau
      F.box('trim', uc - 0.09, v0 + h + 0.02, uc + 0.09, v0 + h + 0.27, 0, 0.14);                                       // clé
      F.box('trim', uc - w / 2 - 0.11, v0, uc - w / 2, v0 + h, 0, 0.09); F.box('trim', uc + w / 2, v0, uc + w / 2 + 0.11, v0 + h, 0, 0.09);
    });
  } else {
    F.box('wood', uc - w / 2 - 0.07, v0 - 0.07, uc + w / 2 + 0.07, v0, 0.04, 0.13, { grain: true });
    F.box('wood', uc - w / 2 - 0.07, v0 + h, uc + w / 2 + 0.07, v0 + h + 0.07, 0.04, 0.1, { grain: true });
    F.box('wood', uc - w / 2 - 0.07, v0, uc - w / 2, v0 + h, 0.04, 0.1, { grain: true }); F.box('wood', uc + w / 2, v0, uc + w / 2 + 0.07, v0 + h, 0.04, 0.1, { grain: true });
  }
  if (o.shutters && o.variant !== 'closed') { const sm = o.shutters, off = style === 'stone' ? 0.12 : 0.08; F.box(sm, uc - w / 2 - off - w * 0.48, v0 + 0.02, uc - w / 2 - off - 0.01, v0 + h - 0.02, 0.02, 0.06, { grain: true, cb: 0.8 }); F.box(sm, uc + w / 2 + off + 0.01, v0 + 0.02, uc + w / 2 + off + w * 0.48, v0 + h - 0.02, 0.02, 0.06, { grain: true, cb: 0.8 }); }
  if (o.variant === 'closed' && o.shutters) { const sm = o.shutters; F.box(sm, uc - w / 2 + 0.01, v0 + 0.01, uc - 0.012, v0 + h - 0.01, 0.045, 0.085, { grain: true, cb: 0.75 }); F.box(sm, uc + 0.012, v0 + 0.01, uc + w / 2 - 0.01, v0 + h - 0.01, 0.045, 0.085, { grain: true, cb: 0.75 }); F.box('iron', uc - w / 2 + 0.05, v0 + h * 0.5 - 0.015, uc + w / 2 - 0.05, v0 + h * 0.5 + 0.015, 0.085, 0.095); }
  if (o.variant === 'linge') { const d0 = style === 'stone' ? 0.2 : 0.15, a = (uc * 7.3) % 1; F.quad(a < 0.5 ? 'cloth2' : 'cloth', uc - w * 0.42, v0 - 0.5 - a * 0.2, uc + w * (0.1 + a * 0.3), v0 - 0.02, d0, { tint: a < 0.5 ? [1.7, 1.75, 1.9] : [1.2, 1.25, 1.5], c: [0.8, 0.8, 1, 1] }); }
  if (o.planter) { F.box('planksDark', uc - w / 2 - 0.05, v0 - 0.02, uc + w / 2 + 0.05, v0 + 0.2, 0.17, 0.36, { grain: true }); for (let i = 0; i < 3; i++) leafCard(b, F.P(uc - w / 2 + 0.1 + (i * (w - 0.2)) / 2, v0 + 0.3, 0.27), 0.34, i % 2, i * 1.3 + uc, F.N, [0.62, 0.66, 0.6]); }
}
export function doorPiece(b, F, uc, w, h, o = {}) {
  const k = o.k ?? 0;
  F.quad('door', uc - w / 2, 0.16, uc + w / 2, h, 0.03, { uv: [[k / 2, 0], [(k + 1) / 2, 0], [(k + 1) / 2, 1], [k / 2, 1]] });
  F.box('trim', uc - w / 2 - 0.2, 0.16, uc - w / 2, h, 0, 0.13, { cb: 0.7 }); F.box('trim', uc + w / 2, 0.16, uc + w / 2 + 0.2, h, 0, 0.13, { cb: 0.7 });
  F.box('trim', uc - w / 2 - 0.26, h, uc + w / 2 + 0.26, h + 0.3, 0, 0.16, { cb: 0.8 });
  F.box('trim', uc - 0.13, h - 0.02, uc + 0.13, h + 0.38, 0, 0.2);
  // deux marches de seuil
  const a = F.P(uc - w / 2 - 0.3, 0, 0), c = F.P(uc + w / 2 + 0.3, 0, 0.62);
  b.bevel('flag', Math.min(a[0], c[0]), a[1], Math.min(a[2], c[2]), Math.max(a[0], c[0]), a[1] + 0.085, Math.max(a[2], c[2]), 0.02, { cb: 0.7 });
  const a2 = F.P(uc - w / 2 - 0.22, 0, 0), c2 = F.P(uc + w / 2 + 0.22, 0, 0.34);
  b.bevel('flag', Math.min(a2[0], c2[0]), a2[1] + 0.085, Math.min(a2[2], c2[2]), Math.max(a2[0], c2[0]), a2[1] + 0.17, Math.max(a2[2], c2[2]), 0.02);
}
// carte de feuillage (deux quads croisés), k = case de l'atlas
export function leafCard(b, p, s, k, rot = 0, nOut = null, tint = 1, single = false, sub = null) {
  const [sa, sb, sc2, sd] = sub || [0, 0, 1, 1], uv = [[(k + sa) / 4, sb], [(k + sc2) / 4, sb], [(k + sc2) / 4, sd], [(k + sa) / 4, sd]], h = s / 2, c = Math.cos(rot), sn = Math.sin(rot);
  const up = nOut ? nrm([nOut[0] * 0.6, 0.8, nOut[2] * 0.6]) : [0, 1, 0], nn = [up, up, up, up];
  const t = Array.isArray(tint) ? tint : [tint, tint, tint];
  const two = pts => { b.poly('leaf', pts, { uv, n: nn, tint: t }); b.poly('leaf', [pts[1], pts[0], pts[3], pts[2]], { uv: [uv[1], uv[0], uv[3], uv[2]], n: nn, tint: t }); };
  two([[p[0] - c * h, p[1] - h, p[2] - sn * h], [p[0] + c * h, p[1] - h, p[2] + sn * h], [p[0] + c * h, p[1] + h, p[2] + sn * h], [p[0] - c * h, p[1] + h, p[2] - sn * h]]);
  if (!single) two([[p[0] + sn * h, p[1] - h, p[2] - c * h], [p[0] - sn * h, p[1] - h, p[2] + c * h], [p[0] - sn * h, p[1] + h, p[2] + c * h], [p[0] + sn * h, p[1] + h, p[2] - c * h]]);
}
export { V, sub, nrm, sc, len, cross, dot };
