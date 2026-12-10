// Grille tactique superposée au terrain : une case par tuile, à la hauteur de la tuile.
// États : 0 neutre, 1 déplacement possible, 2 zone du sort, 3 cible, 4 unité active.
import * as THREE from 'three';
import { H, STEP } from './world.js';

export function makeGrid(tiles /* [{x,z,state}] */, center = [0, 0]) {
  const pos = [], uv = [], st = [], idx = [], dist = [];
  let v = 0;
  for (const { x, z, state } of tiles) {
    const y = H(x, z) * STEP + 0.012;
    pos.push(x, y, z + 1, x + 1, y, z + 1, x + 1, y, z, x, y, z);
    const dc = Math.hypot(x + 0.5 - center[0], z + 0.5 - center[1]); dist.push(dc, dc, dc, dc);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    st.push(state, state, state, state);
    idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aState', new THREE.Float32BufferAttribute(st, 1));
  g.setAttribute('aDist', new THREE.Float32BufferAttribute(dist, 1));
  g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `attribute float aState; attribute float aDist; varying vec2 vUv; varying float vS; varying float vD;
      void main(){ vUv = uv; vS = aState; vD = aDist; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; varying vec2 vUv; varying float vS; varying float vD;
      void main(){
        vec2 q = floor(vUv*16.0);                     // 16 px par case, meme grille que les textures
        float e = min(min(q.x, q.y), min(15.0-q.x, 15.0-q.y));
        float line = step(e, 0.0);
        float inner = step(e, 1.0) - line;
        float corner = step(min(q.x,15.0-q.x), 3.0) * step(min(q.y,15.0-q.y), 3.0) * step(e, 1.0);
        float pulse = 0.5 + 0.5*sin(uTime*3.0);
        vec3 c = vec3(1.0, 0.94, 0.8); float a = line*0.16*(1.0 - smoothstep(2.0, 5.0, vD)); // grille neutre : seulement autour de l unite active
        if (vS > 0.5 && vS < 1.5) { c = vec3(0.36,0.66,1.0); a = 0.13 + 0.05*pulse + line*0.6 + inner*0.16; }
        else if (vS > 1.5 && vS < 2.5) { c = vec3(1.0,0.38,0.22); a = 0.2 + line*0.6 + inner*0.18; }
        else if (vS > 2.5 && vS < 3.5) { c = vec3(1.0,0.45,0.25); a = 0.42 + 0.12*pulse + line*0.6 + corner*0.5; c = mix(c, vec3(1.0,0.9,0.6), corner); }
        else if (vS > 4.5 && vS < 5.5) { float hatch = step(0.5, fract((q.x + q.y + floor(uTime*6.0)) / 6.0)); c = mix(vec3(0.85,0.12,0.12), vec3(1.0,0.4,0.28), hatch); a = 0.16 + hatch*0.16 + line*0.65 + 0.08*pulse; }
        else if (vS > 5.5) { float f = fract(sin(dot(floor(q/2.0) + floor(uTime*8.0), vec2(12.9898,78.233)))*43758.5); c = mix(vec3(0.45,0.62,1.0), vec3(1.1,1.25,1.5), step(0.9, f)); a = 0.16 + step(0.9, f)*0.35 + line*0.6; }
        else if (vS > 3.5) { c = vec3(1.0,0.82,0.36); a = 0.30 + corner*0.7 + line*0.3; c = mix(c, vec3(1.0,0.95,0.7), corner); }
        gl_FragColor = vec4(c, clamp(a, 0.0, 0.95));
      }`,
  });
  const mesh = new THREE.Mesh(g, mat); mesh.renderOrder = 3;
  return mesh;
}

// portée de déplacement : parcours en largeur, montée/descente d'un niveau maximum par pas
export function moveRange(start, steps, walkable) {
  const key = (x, z) => `${x},${z}`;
  const seen = new Map([[key(start.x, start.z), 0]]); const q = [[start.x, start.z]];
  while (q.length) {
    const [x, z] = q.shift(); const d = seen.get(key(x, z)); if (d >= steps) continue;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const X = x + dx, Z = z + dz, k = key(X, Z);
      if (seen.has(k) || !walkable(X, Z)) continue;
      if (Math.abs(H(X, Z) - H(x, z)) > 1) continue;
      seen.set(k, d + 1); q.push([X, Z]);
    }
  }
  return seen;
}
