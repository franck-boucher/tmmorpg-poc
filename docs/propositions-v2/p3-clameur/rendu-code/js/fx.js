// Particules calculées entièrement dans le shader (aucune mise à jour CPU) : lucioles, braises, poussière, fumée.
// Les points sont des carrés de taille entière : ils restent « pixel ».
import * as THREE from 'three';

const VS = `
  attribute vec4 aSeed; uniform float uTime; uniform float uKind; uniform vec3 uOrigin; uniform vec3 uArea; uniform float uSize;
  varying float vB; varying float vK;
  void main(){
    vec3 p; float b = 1.0; float t = uTime;
    if (uKind < 0.5) {            // lucioles : dérive lente, scintillement
      p = uOrigin + (aSeed.xyz - 0.5) * uArea;
      p += vec3(sin(t*0.5 + aSeed.x*30.0)*0.7, sin(t*0.9 + aSeed.y*20.0)*0.25, cos(t*0.4 + aSeed.z*25.0)*0.7);
      b = pow(0.5 + 0.5*sin(t*2.2 + aSeed.w*40.0), 4.0);
    } else if (uKind < 1.5) {     // braises : montent et s'éteignent
      float life = fract(t*0.42 + aSeed.w);
      p = uOrigin + vec3((aSeed.x-0.5)*0.5 + sin(life*7.0 + aSeed.y*12.0)*0.18, life*2.4, (aSeed.z-0.5)*0.5);
      b = (1.0 - life) * (0.6 + 0.4*step(0.5, fract(t*8.0 + aSeed.x*10.0)));
    } else if (uKind < 2.5) {     // poussière dans la lumière
      p = uOrigin + (aSeed.xyz - 0.5) * uArea;
      p += vec3(sin(t*0.15 + aSeed.x*9.0)*1.2, sin(t*0.2 + aSeed.y*7.0)*0.4, cos(t*0.12 + aSeed.z*8.0)*1.2);
      b = 0.5 + 0.5*sin(t*0.7 + aSeed.w*20.0);
    } else {                      // fumée de cheminée
      float life = fract(t*0.12 + aSeed.w);
      p = uOrigin + vec3(life*0.9 + (aSeed.x-0.5)*0.3*life, life*2.6, -life*0.3 + (aSeed.z-0.5)*0.3*life);
      b = (1.0 - life) * smoothstep(0.0, 0.15, life);
    }
    vB = b; vK = uKind;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float s = uSize * (36.0 / -mv.z);
    if (uKind > 2.5) s *= 1.0 + fract(t*0.12 + aSeed.w) * 2.5;
    gl_PointSize = max(1.0, floor(s + 0.5));
  }`;
const FS = `
  uniform vec3 uColor; varying float vB; varying float vK;
  void main(){
    if (vK > 2.5) { vec2 d = gl_PointCoord - 0.5; if (max(abs(d.x),abs(d.y)) > 0.5) discard; gl_FragColor = vec4(uColor, vB*0.22); return; }
    gl_FragColor = vec4(uColor * vB, vB);
  }`;

export function makeParticles({ kind, count, origin, area = [1, 1, 1], color, size = 3 }) {
  const g = new THREE.BufferGeometry();
  const seeds = new Float32Array(count * 4); for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  g.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...origin), 100);
  const k = { fireflies: 0, embers: 1, dust: 2, smoke: 3 }[kind];
  const mat = new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false,
    blending: k === 3 ? THREE.NormalBlending : THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uKind: { value: k }, uOrigin: { value: new THREE.Vector3(...origin) }, uArea: { value: new THREE.Vector3(...area) }, uColor: { value: new THREE.Color(...color) }, uSize: { value: size } },
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 5;
  return pts;
}
