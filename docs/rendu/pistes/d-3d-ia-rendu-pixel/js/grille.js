// Grille tactique discrète, posée sur le sol à la hauteur de chaque case.
// États : 0 neutre, 1 déplacement possible, 2 zone du sort, 3 cible, 4 unité active.
import * as THREE from 'three';

export function faireGrille(cases) {
  const pos = [], uv = [], st = [], idx = []; let v = 0;
  for (const { x, z, y, etat } of cases) {
    const Y = y + 0.03;
    pos.push(x, Y, z + 1, x + 1, Y, z + 1, x + 1, Y, z, x, Y, z); uv.push(0, 0, 1, 0, 1, 1, 0, 1); st.push(etat, etat, etat, etat);
    idx.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aEtat', new THREE.Float32BufferAttribute(st, 1)); g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { uTime: { value: 0 } },
    vertexShader: `attribute float aEtat; varying vec2 vUv; varying float vS; void main(){ vUv = uv; vS = aEtat; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; varying vec2 vUv; varying float vS;
      void main(){
        vec2 d = min(vUv, 1.0 - vUv), fw = fwidth(vUv);
        float line = max(1.0 - step(fw.x*1.0, d.x), 1.0 - step(fw.y*1.0, d.y));          // trait d'un pixel d'art
        float coin = step(d.x, 0.26) * step(d.y, 0.26) * max(1.0 - step(fw.x*2.0, d.x), 1.0 - step(fw.y*2.0, d.y));
        float pulse = 0.5 + 0.5*sin(uTime*3.0);
        vec3 c = vec3(0.95, 0.88, 0.72); float a = line*0.2;
        if (vS > 0.5 && vS < 1.5) { c = vec3(0.36, 0.6, 0.9); a = 0.07 + 0.03*pulse + line*0.42; }
        else if (vS > 1.5 && vS < 2.5) { c = vec3(0.95, 0.42, 0.2); a = 0.2 + line*0.5; }
        else if (vS > 2.5 && vS < 3.5) { c = vec3(1.0, 0.3, 0.16); a = 0.36 + 0.1*pulse + line*0.5 + coin*0.5; }
        else if (vS > 3.5) { c = vec3(1.0, 0.8, 0.36); a = 0.22 + coin*0.75 + line*0.4; }
        gl_FragColor = vec4(c, clamp(a, 0.0, 0.95));
      }`,
  });
  const m = new THREE.Mesh(g, mat); m.renderOrder = 3; return m;
}

export function portee(depart, pas, praticable, hauteur) {
  const key = (x, z) => `${x},${z}`, vu = new Map([[key(depart.x, depart.z), 0]]), q = [[depart.x, depart.z]];
  while (q.length) {
    const [x, z] = q.shift(), d = vu.get(key(x, z)); if (d >= pas) continue;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const X = x + dx, Z = z + dz, k = key(X, Z);
      if (vu.has(k) || !praticable(X, Z) || hauteur(X, Z) !== hauteur(x, z)) continue;
      vu.set(k, d + 1); q.push([X, Z]);
    }
  }
  return vu;
}
