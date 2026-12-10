// Post-traitement HD-2D : bloom (seuls les émissifs et reflets dépassent le seuil), flou tilt-shift
// (effet maquette), étalonnage chaud/froid, vignettage léger. Tout est réglable (les joueurs reprochent
// aux premiers jeux HD-2D un flou et un vignettage trop forts : on garde la main dessus).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const TiltShift = {
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, 0) }, res: { value: new THREE.Vector2(1, 1) }, focusY: { value: 0.45 }, band: { value: 0.14 }, falloff: { value: 0.32 }, maxBlur: { value: 6.0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 dir; uniform vec2 res; uniform float focusY, band, falloff, maxBlur; varying vec2 vUv;
    void main(){
      float d = abs(vUv.y - focusY);
      float r = smoothstep(band, band + falloff, d) * maxBlur;
      if (r < 0.25) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
      vec4 acc = vec4(0.0); float ws = 0.0;
      for (int i = -6; i <= 6; i++) { float fi = float(i); float w = exp(-fi*fi/14.0); acc += texture2D(tDiffuse, vUv + dir * (fi/6.0) * r / res) * w; ws += w; }
      gl_FragColor = acc / ws;
    }`,
};

const Grade = {
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.28 }, warmth: { value: 1.0 }, sat: { value: 1.06 } },
  vertexShader: TiltShift.vertexShader,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, warmth, sat; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(0.008, 0.013, 0.024) * (1.0 - smoothstep(0.0, 0.25, l));               // OUBLIANCE : ombres ardoise bleutée, jamais noires, jamais violettes
      c *= mix(vec3(1.0), vec3(1.04, 1.01, 0.95), smoothstep(0.2, 0.9, l) * warmth);     // heure grise : hautes lumières à peine chaudes
      c = mix(vec3(l), c, sat);
      vec2 v = (vUv - 0.5) * vec2(1.15, 1.0);
      c *= mix(1.0 - vignette, 1.0, (1.0 - smoothstep(0.25, 0.75, length(v))));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export function makeComposer(renderer, scene, camera, w, h, opts = {}) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), opts.bloom ?? 0.6, 0.55, 0.9);
  composer.addPass(bloom);
  const th = new ShaderPass(TiltShift), tv = new ShaderPass(TiltShift);
  for (const p of [th, tv]) { p.uniforms.res.value.set(w, h); p.uniforms.maxBlur.value = opts.blur ?? 6; p.uniforms.focusY.value = opts.focusY ?? 0.45; }
  tv.uniforms.dir.value.set(0, 1);
  if (opts.tilt !== false) { composer.addPass(th); composer.addPass(tv); }
  const grade = new ShaderPass(Grade); grade.uniforms.vignette.value = opts.vignette ?? 0.28;
  composer.addPass(grade);
  composer.addPass(new OutputPass());
  return { composer, bloom, tilt: [th, tv], grade };
}
