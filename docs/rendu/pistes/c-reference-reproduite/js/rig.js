// Rendu commun : moteur, lumière de fin de journée couverte, post-traitement (bloom, flou maquette, étalonnage).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

export const Q = new URLSearchParams(location.search);
export const num = (k, d) => (Q.has(k) ? +Q.get(k) : d);

export function makeRenderer(w, h) {
  const r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(num('dpr', 1)); r.setSize(w, h);
  r.shadowMap.enabled = Q.get('shadows') !== '0'; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = num('exposure', 1.08);
  const gl = r.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
  r.userData = { soft: /swiftshader|llvmpipe/i.test(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '') };
  return r;
}
// ciel couvert : beaucoup de lumière diffuse froide venue du haut, un soleil voilé très doux, un contre-jour chaud
export function lights(scene, target, o = {}) {
  const hemi = new THREE.HemisphereLight(0xcfd2d6, 0x6c6660, o.hemi ?? num('hemi', 3.3)); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0de, o.sun ?? num('sun', 3.8));
  const dir = new THREE.Vector3(num('sx', -0.5), num('sy', 0.62), num('sz', 0.6)).normalize();
  sun.position.copy(target).addScaledVector(dir, 40); sun.target.position.copy(target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const s = o.span ?? 14;
  Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 90 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xaab0be, o.fill ?? num('fill', 0.9)); fill.position.set(20, 10, -12); scene.add(fill);
  return { hemi, sun, fill, dir };
}

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const TiltShift = {
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, 0) }, res: { value: new THREE.Vector2(1, 1) }, focusY: { value: 0.42 }, band: { value: 0.2 }, falloff: { value: 0.4 }, maxBlur: { value: 5.0 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 dir; uniform vec2 res; uniform float focusY, band, falloff, maxBlur; varying vec2 vUv;
    void main(){
      float d = abs(vUv.y - focusY); float r = smoothstep(band, band + falloff, d) * maxBlur;
      if (r < 0.3) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
      vec4 acc = vec4(0.0); float ws = 0.0;
      for (int i = -6; i <= 6; i++) { float fi = float(i); float w = exp(-fi*fi/14.0); acc += texture2D(tDiffuse, vUv + dir * (fi/6.0) * r / res) * w; ws += w; }
      gl_FragColor = acc / ws;
    }`,
};
const Grade = {
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.3 }, sat: { value: 0.95 }, contrast: { value: 0.0 }, lift: { value: new THREE.Vector3(0.008, 0.009, 0.014) } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, sat, contrast; uniform vec3 lift; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += lift * (1.0 - smoothstep(0.0, 0.3, l));                                  // ombres bleutées, jamais noires
      c *= mix(vec3(0.985, 1.0, 1.03), vec3(1.04, 1.0, 0.95), smoothstep(0.05, 0.7, l)); // froid dans l'ombre, chaud dans la lumière
      c = mix(vec3(l), c, sat); vec3 cc = clamp(c, 0.0, 1.0); c = mix(c, cc * cc * (3.0 - 2.0 * cc) + (c - cc), contrast);          // un peu de contraste en S
      vec2 v = (vUv - 0.5) * vec2(1.1, 1.0); c *= mix(1.0 - vignette, 1.0, 1.0 - smoothstep(0.3, 0.85, length(v)));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};
export function makePost(renderer, scene, camera, w, h, o = {}) {
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  let ao = null;
  if (Q.get('ao') !== '0' && o.ao !== false) { // occlusion ambiante : creuse les joints, les dessous de toit, les pieds de mur
    ao = new GTAOPass(scene, camera, w, h); ao.blendIntensity = o.aoI ?? num('aoI', 1.0);
    ao.updateGtaoMaterial({ radius: o.aoR ?? num('aoR', 0.45), distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
    composer.addPass(ao);
  }
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), o.bloom ?? num('bloom', 0.5), 0.7, num('bloomT', 1.0)); if ((o.bloom ?? num('bloom', 0.5)) > 0) composer.addPass(bloom);
  const th = new ShaderPass(TiltShift), tv = new ShaderPass(TiltShift);
  for (const p of [th, tv]) { p.uniforms.res.value.set(w, h); p.uniforms.maxBlur.value = o.blur ?? num('blur', 5); p.uniforms.focusY.value = o.focusY ?? num('focusY', 0.42); p.uniforms.band.value = o.band ?? num('band', 0.2); }
  tv.uniforms.dir.value.set(0, 1);
  if (o.tilt !== false && Q.get('tilt') !== '0') { composer.addPass(th); composer.addPass(tv); }
  const grade = new ShaderPass(Grade); grade.uniforms.vignette.value = o.vignette ?? num('vig', 0.45); grade.uniforms.sat.value = o.sat ?? num('sat', 1.0); grade.uniforms.contrast.value = o.contrast ?? num('contrast', 0.42); composer.addPass(grade);
  composer.addPass(new OutputPass());
  return { composer, bloom, grade, ao };
}
