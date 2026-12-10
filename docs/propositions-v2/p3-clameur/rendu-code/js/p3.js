// CLAMEUR : les éléments propres à l'univers, tous construits par le code.
// - l'anneau du Vœu (cercle de poussière vert-de-gris en v2, doré en v1 qui borne le combat posé sur le monde) ;
// - l'anneau d'un vers (onde de lumière qui part d'un héros quand il fait un exploit) ;
// - la Sape : chevaux de frise, pieux, et une trompe de guerre (Porte-Voix) en cuivre vert-de-gris.
import * as THREE from 'three';
import { H, STEP } from './world.js';

const gy = (x, z) => H(Math.floor(x), Math.floor(z)) * STEP;

// ---- l'anneau du Vœu : poussière dorée posée sur le terrain (suit les hauteurs des tuiles) ---------------
export function makeVowRing(cx, cz, r, w = 0.24) {
  const N = 220, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    for (const [k, rr] of [[0, r - w], [1, r + w]]) {
      const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
      pos.push(x, gy(x, z) + 0.035, z); uv.push(i / N, k);
    }
    if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main(){
        vec2 q = floor(vec2(vUv.x*1400.0, vUv.y*6.0));          // grains de poussière « pixel »
        float core = 1.0 - abs(vUv.y - 0.5)*2.0;
        float grain = step(0.55 - core*0.4, h(q + floor(uTime*3.0)*vec2(0.0, 7.0)));
        float line = smoothstep(0.75, 1.0, core);
        float a = line*0.75 + grain*core*0.55;
        gl_FragColor = vec4(vec3(0.6, 1.1, 1.0) * a, a); // v2 : vert-de-gris (v1 : doré)
      }`,
  });
  const m = new THREE.Mesh(g, mat); m.renderOrder = 4;
  return m;
}

// ---- l'anneau d'un vers : une onde de lumière dorée qui part du héros et traverse le diorama ---------
export function makeVerseRing(x, z, y, phase = 0.45) {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { uTime: { value: 0 }, uR: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; uniform float uR; varying vec2 vUv;
      void main(){ float k = 1.0 - abs(vUv.y - 0.5)*2.0; float fade = 1.0 - smoothstep(4.0, 11.0, uR);
        gl_FragColor = vec4(vec3(0.8, 1.7, 1.55) * k * fade, k*fade); }`,
  });
  const N = 160, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2; pos.push(Math.cos(a) * 0.975, 0, Math.sin(a) * 0.975, Math.cos(a) * 1.025, 0, Math.sin(a) * 1.025); uv.push(i / N, 0, i / N, 1); if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.renderOrder = 7;
  m.userData.tick = (t) => { const r = 0.6 + ((t * 0.22 + phase) % 1) * 10.5; m.scale.set(r, 1, r); mat.uniforms.uR.value = r; };
  return m;
}

// ---- la Sape : chevaux de frise, pieux, trompe de guerre ------------------------------------------------
const woodMat = new THREE.MeshStandardMaterial({ color: 0x5a3c26, flatShading: true, roughness: 1 });
const wood2 = new THREE.MeshStandardMaterial({ color: 0x3e2a1c, flatShading: true, roughness: 1 });
export function makeChevalDeFrise(x, z, ry = 0, len = 1.6) {
  const g = new THREE.Group(); const y = gy(x, z);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 6), woodMat); beam.rotation.z = Math.PI / 2; beam.position.y = 0.32; beam.castShadow = true; g.add(beam);
  for (let i = 0; i < 4; i++) for (const s of [1, -1]) {
    const st = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.95, 5), i % 2 ? woodMat : wood2);
    st.position.set(-len / 2 + 0.2 + i * (len - 0.4) / 3, 0.32, 0); st.rotation.x = s * 0.8; st.castShadow = true; g.add(st);
  }
  g.position.set(x, y, z); g.rotation.y = ry; return g;
}
export function makeStakes(list) {
  const g = new THREE.Group();
  for (const [x, z, h, lean] of list) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, h, 5), wood2); s.position.set(x, gy(x, z) + h / 2 - 0.05, z); s.rotation.set(lean * 0.4, 0, lean * 0.3); s.castShadow = true; g.add(s); }
  return g;
}
export function makeWarHorn(x, z, ry = 0, s = 1) {
  // Porte-Voix : grande trompe de pierre et de cuivre, embouchure au sol, pavillon tourné vers le front
  const g = new THREE.Group(); const y = gy(x, z);
  const stone = new THREE.MeshStandardMaterial({ color: 0x8a7e72, flatShading: true, roughness: 1 });
  const verdi = new THREE.MeshStandardMaterial({ color: 0x5e9080, roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide });
  const copper = new THREE.MeshStandardMaterial({ color: 0xc06c30, roughness: 0.5, metalness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.85, 0.5, 8), stone); base.position.y = 0.25; base.castShadow = base.receiveShadow = true; g.add(base);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(0.1, 1.1, 0.1), new THREE.Vector3(0.5, 1.7, 0.2), new THREE.Vector3(1.3, 2.1, 0.2)]);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.13, 8, false), verdi); tube.castShadow = true; g.add(tube);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.14, 0.9, 12, 1, true), verdi); bell.position.set(1.65, 2.2, 0.2); bell.rotation.z = -Math.PI / 2 + 0.25; bell.castShadow = true; g.add(bell);
  for (const t of [0.35, 0.7]) { const p = curve.getPoint(t); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12), copper); ring.position.copy(p); ring.lookAt(p.clone().add(curve.getTangent(t))); g.add(ring); }
  g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); return g;
}
