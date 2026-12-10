// CLAMEUR : le Fracas pétrifié en vraie 3D, modelé par le code (primitives Three.js, aucune image).
// Un héros humain en armure, agenouillé, tête basse, qui porte à sa bouche une longue trompe de pierre
// dont le pavillon repose au sol. Pierre grise à texture « pixel », plaques de mousse, inscriptions en creux.
// C'est un remplaçant du pipeline (c) de la recherche 01 (modèle 3D généré par IA puis rendu par le code) :
// il prouve la mise en scène (géant en volume, éclairé, qui projette son ombre), pas la qualité du modelé.
import * as THREE from 'three';

function stoneTexture(seed = 3) {
  const S = 64, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d');
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const pal = ['#6f6c68', '#7d7a74', '#8a867e', '#97928a', '#5f5c5a'];
  for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) { x.fillStyle = pal[Math.floor(r() * r() * pal.length)]; x.fillRect(i, j, 1, 1); }
  // mousse : taches vert olive
  for (let k = 0; k < 14; k++) { const cx = r() * S, cy = r() * S, rad = 2 + r() * 5; for (let i = -rad; i <= rad; i++) for (let j = -rad; j <= rad; j++) if (i * i + j * j < rad * rad && r() < 0.7) { x.fillStyle = r() < 0.5 ? '#5d6b3a' : '#6f7d44'; x.fillRect(Math.floor(cx + i) & 63, Math.floor(cy + j) & 63, 1, 1); } }
  // fissures et inscriptions en creux (traits sombres, pas de lettres)
  x.fillStyle = '#45423f';
  for (let k = 0; k < 9; k++) { let px = r() * S, py = r() * S; for (let n = 0; n < 10; n++) { x.fillRect(Math.floor(px) & 63, Math.floor(py) & 63, 1, 1); px += r() < 0.5 ? 1 : 0; py += r() < 0.6 ? 1 : -1; } }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeGiant3D() {
  const tex = stoneTexture();
  const mat = (rep = 1, tint = 0xffffff) => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(rep, rep); return new THREE.MeshStandardMaterial({ map: t, color: tint, flatShading: true, roughness: 1 }); };
  const stone = mat(2), stoneDark = mat(2, 0xcfcac2), horn = mat(3, 0xd8d4c8);
  const g = new THREE.Group();
  const add = (geo, m, p, rot = [0, 0, 0]) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...rot); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (rt, rb, h, n = 7) => new THREE.CylinderGeometry(rt, rb, h, n);

  // repère : le géant regarde vers +z (vers la caméra), unité = 1 case ; hauteur à genoux ≈ 11 cases
  // jambe droite : genou au sol, tibia couché vers l'arrière
  add(box(1.5, 1.3, 3.6), stoneDark, [1.3, 0.65, -1.2]);                    // tibia droit au sol
  add(box(1.6, 1.4, 1.2), stone, [1.3, 0.7, -3.1]);                          // pied droit
  add(cyl(0.95, 0.8, 3.4), stone, [1.3, 2.4, 0.3], [0.35, 0, 0]);            // cuisse droite, montante
  // jambe gauche : pied à plat devant, tibia vertical, cuisse horizontale
  add(box(1.6, 0.9, 2.4), stone, [-1.5, 0.45, 2.6]);                         // pied gauche
  add(cyl(0.8, 0.95, 3.6), stoneDark, [-1.5, 2.3, 2.2]);                     // tibia gauche
  add(new THREE.SphereGeometry(1.05, 7, 5), stone, [-1.5, 4.1, 2.1]);        // genou gauche (cubitière)
  add(cyl(1.0, 1.0, 3.2), stone, [-1.4, 4.2, 0.6], [Math.PI / 2 - 0.1, 0, 0]); // cuisse gauche
  // bassin, faulds (jupe d'armure) et torse penché en avant
  add(box(3.8, 1.8, 2.6), stoneDark, [0, 4.4, -0.3]);
  add(cyl(2.3, 2.6, 1.6, 8), stone, [0, 3.8, -0.3]);
  const torso = add(box(4.2, 4.4, 2.8), stone, [0, 7.2, 0.4], [0.32, 0, 0]);
  add(box(3.4, 2.4, 0.6), stoneDark, [0, 7.8, 2.0], [0.32, 0, 0]);         // plastron
  // épaulières
  add(new THREE.SphereGeometry(1.45, 7, 5), stone, [-2.6, 9.0, 1.0]).scale.set(1, 0.75, 1);
  add(new THREE.SphereGeometry(1.45, 7, 5), stone, [2.6, 9.0, 1.0]).scale.set(1, 0.75, 1);
  // tête casquée, baissée vers la trompe
  add(cyl(0.7, 0.9, 0.9), stoneDark, [0, 9.6, 1.6]);                         // gorgerin
  add(new THREE.SphereGeometry(1.25, 8, 6), stone, [0, 10.6, 2.3]);          // heaume
  add(box(2.0, 0.35, 0.6), stoneDark, [0, 10.4, 3.35], [0.5, 0, 0]);         // visière
  add(box(0.25, 1.0, 1.9), stoneDark, [0, 11.6, 2.2]);                       // crête
  // bras : arrière-bras vers le bas et l'avant, avant-bras qui remontent vers la bouche
  add(cyl(0.65, 0.6, 3.0), stone, [-2.8, 7.6, 2.0], [0.7, 0, 0.25]);
  add(cyl(0.65, 0.6, 3.0), stone, [2.8, 7.6, 2.0], [0.7, 0, -0.25]);
  add(cyl(0.6, 0.7, 3.0), stoneDark, [-1.8, 7.6, 4.2], [-0.55, 0, -0.75]);
  add(cyl(0.6, 0.7, 3.0), stoneDark, [1.8, 7.6, 4.2], [-0.55, 0, 0.75]);
  add(box(1.1, 1.1, 1.1), stone, [-0.75, 8.6, 4.6]);                         // mains serrées sur la trompe
  add(box(1.1, 1.1, 1.1), stone, [0.75, 8.2, 5.4]);
  // la trompe : de la bouche jusqu'au sol, devant le géant, pavillon évasé posé dans la boue
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 10.0, 3.3), new THREE.Vector3(0.2, 8.6, 5.2), new THREE.Vector3(0.6, 5.6, 7.8), new THREE.Vector3(1.0, 2.6, 10.2), new THREE.Vector3(1.2, 1.4, 11.2),
  ]);
  add(new THREE.TubeGeometry(curve, 30, 0.42, 8, false), horn, [0, 0, 0]);
  for (const t of [0.22, 0.5, 0.78]) { const p = curve.getPoint(t); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 6, 10), stoneDark); ring.position.copy(p); ring.lookAt(p.clone().add(curve.getTangent(t))); ring.castShadow = true; g.add(ring); }
  const end = curve.getPoint(1), tan = curve.getTangent(1);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.7, 2.2, 10, 1, true), new THREE.MeshStandardMaterial({ map: horn.map, color: 0xd8d4c8, flatShading: true, roughness: 1, side: THREE.DoubleSide }));
  bell.position.copy(end).addScaledVector(tan, 1.0);
  bell.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan.clone().normalize());
  bell.castShadow = bell.receiveShadow = true; g.add(bell);
  g.userData.bellMouth = end.clone().addScaledVector(tan, 2.1);
  return g;
}

// ---- les ondes du Bruit : anneaux vert-de-gris qui partent du pavillon et couchent la poussière -----------
// Couleur signature du Bruit : vert-de-gris pâle (la patine du cuivre des trompes), jamais doré.
export function makeNoiseRipples(n = 4) {
  const g = new THREE.Group();
  const rings = [];
  for (let i = 0; i < n; i++) {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      uniforms: { uA: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uA; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        void main(){ float k = 1.0 - abs(vUv.y - 0.5)*2.0; vec2 q = floor(vec2(vUv.x*900.0, vUv.y*5.0));
          float dust = step(0.45, h(q)) * k; float a = (smoothstep(0.6, 1.0, k)*0.8 + dust*0.5) * uA;
          gl_FragColor = vec4(vec3(0.55, 1.05, 0.95) * a, a); }`,
    });
    const N = 140, pos = [], uv = [], idx = [];
    for (let j = 0; j <= N; j++) { const a = (j / N) * Math.PI * 2; pos.push(Math.cos(a) * 0.97, 0, Math.sin(a) * 0.97, Math.cos(a) * 1.03, 0, Math.sin(a) * 1.03); uv.push(j / N, 0, j / N, 1); if (j < N) { const b = j * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat); m.renderOrder = 7; g.add(m); rings.push(m);
  }
  g.userData.tick = (t) => rings.forEach((m, i) => { const k = (t * 0.12 + i / n) % 1; const r = 1.5 + k * 16; m.scale.set(r, 1, r); m.material.uniforms.uA.value = (1 - k) * 0.9; });
  return g;
}
