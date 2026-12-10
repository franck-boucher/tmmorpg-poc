// Post-traitement : halo des lumières (bloom), flou de maquette haut/bas (tilt-shift), étalonnage froid, vignettage léger.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const TiltShift = {
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, 0) }, res: { value: new THREE.Vector2(1, 1) }, focusY: { value: 0.4 }, band: { value: 0.2 }, falloff: { value: 0.3 }, maxBlur: { value: 5.0 } },
  vertexShader: VS,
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
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.22 }, sat: { value: 1.0 }, contraste: { value: 1.0 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, sat, contraste; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(0.004, 0.006, 0.014) * (1.0 - smoothstep(0.0, 0.2, l));   // ombres bleutées, jamais noires
      c = mix(vec3(l), c, sat);
      c = (c - 0.18) * contraste + 0.18;
      vec2 v = (vUv - 0.5) * vec2(1.1, 1.0);
      c *= mix(1.0 - vignette, 1.0, 1.0 - smoothstep(0.3, 0.8, length(v)));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};
export function makeComposer(renderer, scene, camera, w, h, o = {}) {
  const composer = new EffectComposer(renderer);
  const rp = new RenderPass(scene, camera); composer.addPass(rp);
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), o.bloom ?? 0.5, 0.6, o.seuil ?? 0.82); composer.addPass(bloom);
  const th = new ShaderPass(TiltShift), tv = new ShaderPass(TiltShift);
  for (const p of [th, tv]) { p.uniforms.res.value.set(w, h); p.uniforms.maxBlur.value = o.flou ?? 5; p.uniforms.focusY.value = o.focusY ?? 0.4; }
  tv.uniforms.dir.value.set(0, 1); composer.addPass(th); composer.addPass(tv);
  const grade = new ShaderPass(Grade); grade.uniforms.vignette.value = o.vignette ?? 0.22; grade.uniforms.sat.value = o.sat ?? 1.0; grade.uniforms.contraste.value = o.contraste ?? 1.0; composer.addPass(grade);
  composer.addPass(new OutputPass());
  return { composer, rp, bloom, tilt: [th, tv], grade };
}
