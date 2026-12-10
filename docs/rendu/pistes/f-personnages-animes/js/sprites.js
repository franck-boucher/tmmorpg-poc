// Matériau commun des personnages et des objets : éclairé par les lumières de la scène (ciel, soleil voilé, réverbères),
// avec relief (carte de normales calculée par le code) et zones lumineuses. Les pixels restent nets à toute échelle.
import * as THREE from 'three';

export const NB_LAMPES = 6;
export const lumieres = {  // partagé par tous les sprites : mêmes valeurs que les lumières Three.js du décor
  ciel: { value: new THREE.Color() }, sol: { value: new THREE.Color() }, soleil: { value: new THREE.Color() }, soleilDir: { value: new THREE.Vector3(0, 1, 0) },
  lPos: { value: Array.from({ length: NB_LAMPES }, () => new THREE.Vector3(0, -99, 0)) }, lCol: { value: Array.from({ length: NB_LAMPES }, () => new THREE.Color(0)) }, lPortee: { value: new Array(NB_LAMPES).fill(1) },
  brumeC: { value: new THREE.Color() }, brumeDebut: { value: 30 }, brumeFin: { value: 80 },
};

const VS = `varying vec2 vUv; varying vec3 vW; varying float vDist;
void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vDist = -mv.z; gl_Position = projectionMatrix * mv; }`;
const FS = `
uniform sampler2D map, nmap; uniform vec4 rect; uniform vec2 texTaille; uniform float miroir, pixel, aRelief, emForce, eclat, opacite, coupe;
uniform vec3 teinte, ciel, sol, soleil, soleilDir, brumeC; uniform float brumeDebut, brumeFin, sansBrume;
uniform vec3 lPos[${NB_LAMPES}]; uniform vec3 lCol[${NB_LAMPES}]; uniform float lPortee[${NB_LAMPES}];
varying vec2 vUv; varying vec3 vW; varying float vDist;
void main(){
  vec2 u = vUv; if (miroir < 0.0) u.x = 1.0 - u.x;
  vec2 uv = rect.xy + u * rect.zw;
  if (pixel > 0.5) {  // filtrage "pixel net" : chaque pixel du sprite garde la même taille à l'écran, bords adoucis
    vec2 px = uv * texTaille; vec2 seam = floor(px + 0.5); vec2 d = max(fwidth(px), vec2(1e-4));
    px = seam + clamp((px - seam) / d, -0.5, 0.5); uv = px / texTaille;
  }
  vec4 c = texture2D(map, uv);
  if (c.a < coupe) discard;
  vec3 N = vec3(0.0, 0.3, 0.95); float em = 0.0;
  if (aRelief > 0.5) { vec4 nm = texture2D(nmap, uv); N = normalize(nm.xyz * 2.0 - 1.0); N.x *= miroir; em = nm.a; N = normalize(N + vec3(0.0, 0.25, 0.0)); }
  vec3 L = mix(sol, ciel, N.y * 0.5 + 0.5);
  L += soleil * max(dot(N, soleilDir), 0.0);
  for (int i = 0; i < ${NB_LAMPES}; i++) {
    vec3 d = lPos[i] - vW; float dist = length(d); float att = pow(clamp(1.0 - dist / lPortee[i], 0.0, 1.0), 2.0);
    L += lCol[i] * att * (0.3 + 0.7 * max(dot(N, d / max(dist, 1e-3)), 0.0));
  }
  vec3 col = c.rgb * teinte * L * (1.0 - em) + c.rgb * em * emForce;
  col += eclat;
  float f = smoothstep(brumeDebut, brumeFin, vDist) * (1.0 - sansBrume);
  col = mix(col, brumeC, f);
  gl_FragColor = vec4(col, c.a * opacite);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function materiauSprite(map, o = {}) {
  const img = map.image;
  return new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, transparent: !!o.transparent, depthWrite: !o.transparent,
    uniforms: {
      ...lumieres, map: { value: map }, nmap: { value: o.nmap || map }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, texTaille: { value: new THREE.Vector2(img.width, img.height) },
      miroir: { value: 1 }, pixel: { value: o.pixel ? 1 : 0 }, aRelief: { value: o.nmap ? 1 : 0 }, emForce: { value: o.emForce ?? 2.2 }, eclat: { value: 0 }, opacite: { value: 1 }, coupe: { value: o.coupe ?? 0.5 },
      teinte: { value: new THREE.Color(o.teinte ?? 0xffffff) }, sansBrume: { value: o.sansBrume ? 1 : 0 },
    },
  });
}

const PX = 0.02; // un pixel de sprite = 2 cm dans le monde = 2 pixels d'écran au point de mise au point
export class Perso {
  constructor(meta, map, nmap, etire = 1) {
    this.meta = meta; this.cols = Math.round(map.image.width / meta.celluleL); this.rangs = Math.round(map.image.height / meta.celluleH);
    this.mat = materiauSprite(map, { nmap, pixel: true });
    const g = new THREE.PlaneGeometry(meta.celluleL * PX, meta.celluleH * PX); g.translate(0, meta.celluleH * PX / 2 - PX, 0);
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.scale.y = etire; this.anim = Object.keys(meta.anims)[0]; this.t0 = 0; this.image = -1;
  }
  joue(nom, t = 0) { if (this.meta.anims[nom]) { this.anim = nom; this.t0 = t; } return this; }
  regarde(sens) { this.mat.uniforms.miroir.value = sens; return this; }
  maj(t) {
    const a = this.meta.anims[this.anim]; let i = Math.floor(Math.max(0, t - this.t0) * a.ips);
    i = a.boucle ? i % a.n : Math.min(i, a.n - 1); this.image = i;
    this.mat.uniforms.rect.value.set(i / this.cols, 1 - (a.ligne + 1) / this.rangs, 1 / this.cols, 1 / this.rangs);
  }
}
export { PX };
