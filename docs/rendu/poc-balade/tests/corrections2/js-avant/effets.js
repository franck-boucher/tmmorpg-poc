// Petits effets groupés : halos et flammes des lanternes, fumée des cheminées, feuilles qui tombent, panache du pressoir.
// Chaque famille est UN seul appel de dessin (panneaux instanciés, toujours face à la caméra).
import * as THREE from 'three';
import { mulberry } from './rng.js';

function instances(n, attrs) {
  const g = new THREE.InstancedBufferGeometry(), p = new THREE.PlaneGeometry(1, 1);
  g.index = p.index; g.setAttribute('position', p.attributes.position); g.setAttribute('uv', p.attributes.uv); g.instanceCount = n;
  for (const k in attrs) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(attrs[k].flat()), attrs[k][0].length));
  return g;
}
// halos (additifs) et flammes (opaques) : items = [{ p: [x, y, z], c: [r, v, b], s: [l, h] }]
export function panneaux(tex, items, additif) {
  const g = instances(items.length, { iPos: items.map(i => i.p), iCol: items.map(i => i.c), iSize: items.map(i => i.s) });
  const m = new THREE.ShaderMaterial({ uniforms: { tMap: { value: tex }, uK: { value: 1 } }, transparent: true, depthWrite: false, blending: additif ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `attribute vec3 iPos, iCol; attribute vec2 iSize; varying vec2 vUv; varying vec3 vC; void main(){ vUv = uv; vC = iCol; vec4 mv = viewMatrix * vec4(iPos, 1.0); mv.xy += position.xy * iSize; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D tMap; uniform float uK; varying vec2 vUv; varying vec3 vC; void main(){ vec4 t = texture2D(tMap, vUv); gl_FragColor = vec4(t.rgb * vC * uK, t.a); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}
export function fumees(tex, origines) {
  const it = []; for (const o of origines) for (let i = 0; i < 6; i++) it.push([o[0], o[1], o[2], i / 6 + (o[0] * 0.37 % 1)]);
  const g = instances(it.length, { iO: it });
  const m = new THREE.ShaderMaterial({ uniforms: { tMap: { value: tex }, uT: { value: 0 }, uC: { value: new THREE.Color(0x8a9098) }, uOp: { value: 0.3 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 iO; uniform float uT; varying vec2 vUv; varying float vA; void main(){ vUv = uv; float k = fract(iO.w + uT * 0.06);
      vec3 p = iO.xyz + vec3(k * k * 2.6 + sin(k * 9.0 + iO.w * 20.0) * 0.15, k * 4.2, -k * 0.6); vA = (1.0 - k) * min(1.0, k * 6.0);
      vec4 mv = viewMatrix * vec4(p, 1.0); mv.xy += position.xy * (0.7 + k * 3.2); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D tMap; uniform vec3 uC; uniform float uOp; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(uC, texture2D(tMap, vUv).a * vA * uOp); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 4; return mesh;
}
export function feuilles(tex, n = 110) {
  const r = mulberry(5), a = [], b = [];
  for (let i = 0; i < n; i++) { a.push([-27 + r() * 54, r() * 12, -31 + r() * 54, 0.35 + r() * 0.5]); b.push([Math.floor(r() * 2) / 4 + 0.08 + r() * 0.08, 0.35 + r() * 0.3, r() * 6.28]); }
  const g = instances(n, { iA: a, iB: b });
  const m = new THREE.ShaderMaterial({ uniforms: { tMap: { value: tex }, uT: { value: 0 }, uC: { value: new THREE.Color(0xd8c0a8) } }, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 iA; attribute vec3 iB; uniform float uT; varying vec2 vUv, vQ; void main(){ vUv = iB.xy + uv * vec2(0.022, 0.088); vQ = position.xy * 2.0;
      float ph = iB.z, y = 12.0 - mod(iA.y + uT * iA.w, 12.5) - 0.5;
      vec3 p = vec3(iA.x + sin(uT * 0.8 + ph) * 0.5 + mod(uT * 0.15, 3.0), y, iA.z + cos(uT * 0.6 + ph) * 0.3);
      float an = uT * 1.3 + ph; vec2 q = position.xy * 0.11; q.x *= cos(uT * 0.9 + ph); q = vec2(q.x * cos(an) - q.y * sin(an), q.x * sin(an) + q.y * cos(an));
      vec4 mv = viewMatrix * vec4(p, 1.0); mv.xy += q; gl_Position = projectionMatrix * mv; }`,
    // forme de feuille : une amande pointue aux deux bouts (pas un carré), avec une nervure plus sombre
    fragmentShader: `uniform sampler2D tMap; uniform vec3 uC; varying vec2 vUv, vQ; void main(){ if (abs(vQ.x) > 0.52 * (1.0 - vQ.y * vQ.y)) discard; vec4 t = texture2D(tMap, vUv); gl_FragColor = vec4(mix(t.rgb, vec3(0.5, 0.3, 0.16), 0.5) * uC * (0.75 + 0.25 * smoothstep(0.0, 0.12, abs(vQ.x))), 1.0); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}
// panache du pressoir : fumée irisée (rose, vert d'eau, blanc), 4 cartes qui défilent et se tournent vers la caméra
export function panache(noise, o) {
  const pg = new THREE.PlaneGeometry(1, 1); pg.translate(0, 0.5, 0); const grp = new THREE.Group(), mats = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { tN: { value: noise }, uT: { value: 0 }, uSeed: { value: i * 0.37 + 0.11 }, uOp: { value: 0.66 }, uK: { value: 1.0 }, uSp: { value: 0.8 + i * 0.22 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D tN; uniform float uT, uSeed, uOp, uK, uSp; varying vec2 vUv;
        void main(){
          float y = vUv.y, x = (vUv.x - 0.5) * 2.0, t = uT * 0.045 * uSp;
          float n1 = texture2D(tN, vec2(x * 0.2 + uSeed, y * 0.45 - t)).r, n2 = texture2D(tN, vec2(x * 0.45 + uSeed * 1.7, y * 1.0 - t * 1.7)).g, n3 = texture2D(tN, vec2(x * 1.1 - uSeed, y * 2.1 - t * 2.6)).b;
          float cx = 0.3 * pow(y, 1.4) + (n1 - 0.5) * 0.8 * y, w = mix(0.06, 0.5, pow(y, 0.6));
          float d = abs(x - cx) / w, body = smoothstep(1.0, 0.3, d + (n2 - 0.5) * 0.9 + (n3 - 0.5) * 0.5);
          float a = body * smoothstep(0.0, 0.01, y) * (1.0 - smoothstep(0.55, 0.97, y));
          float h = n1 * 2.2 + y * 1.6 + x * 0.7 + uSeed * 3.0;
          vec3 c = mix(vec3(1.0, 0.5, 0.84), vec3(0.42, 1.0, 0.78), smoothstep(0.3, 0.7, 0.5 + 0.5 * sin(h * 6.2832)));
          c = mix(c, vec3(1.0), clamp(smoothstep(0.42, 0.75, n2) * 0.75 + 0.35 * (1.0 - smoothstep(0.0, 0.25, y)), 0.0, 1.0));
          gl_FragColor = vec4(c * uK, a * uOp);
        }` });
    const mesh = new THREE.Mesh(pg, m); mesh.position.set((i - 1.5) * 0.12, -0.15, (i - 1.5) * 0.05); mesh.rotation.z = -0.5 - i * 0.04; mesh.scale.set(7 + i * 0.7, 12 + i * 1.0, 1); mesh.renderOrder = 5; grp.add(mesh); mats.push(m);
  }
  grp.position.set(o[0], o[1], o[2]);
  return { groupe: grp, mats };
}
