// Chaîne de rendu « pixel art éclairé » :
// 1. la scène 3D est rendue en basse définition (1 pixel d'art = px pixels d'écran) : densité de pixels unifiée ;
// 2. une passe « pixel » ajoute les contours (ruptures de profondeur), la brume tramée, puis ramène tout à la palette ;
// 3. agrandissement au plus proche, puis post-traitement HD-2D en pleine définition (bloom, tilt-shift, étalonnage).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { PALETTE } from './palette.js';
import { hex, oklab } from './outils.js';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// Table de correspondance 32x32x32 : pour chaque couleur, la teinte de palette la plus proche (distance en Oklab).
export function tablePalette() {
  const N = 32, pal = PALETTE.map(hex), lab = pal.map(c => oklab(...c)), data = new Uint8Array(N * N * N * 4);
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const L = oklab(r * 255 / 31, g * 255 / 31, b * 255 / 31); let best = 0, bd = 1e9;
    for (let i = 0; i < lab.length; i++) { const dl = (L[0] - lab[i][0]) * 1.0, da = L[1] - lab[i][1], db = L[2] - lab[i][2], d = dl * dl + 1.5 * (da * da + db * db); if (d < bd) { bd = d; best = i; } }
    const o = ((g * N * N) + b * N + r) * 4; data[o] = pal[best][0]; data[o + 1] = pal[best][1]; data[o + 2] = pal[best][2]; data[o + 3] = 255;
  }
  const t = new THREE.DataTexture(data, N * N, N); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}
export function plusProche(r, g, b) { // même chose côté JS (pour les sprites cuits)
  if (!plusProche.lab) { plusProche.pal = PALETTE.map(hex); plusProche.lab = plusProche.pal.map(c => oklab(...c)); }
  const L = oklab(r, g, b), lab = plusProche.lab; let best = 0, bd = 1e9;
  for (let i = 0; i < lab.length; i++) { const dl = L[0] - lab[i][0], da = L[1] - lab[i][1], db = L[2] - lab[i][2], d = dl * dl + 1.5 * (da * da + db * db); if (d < bd) { bd = d; best = i; } }
  return plusProche.pal[best];
}

const PIXEL_FS = `
  precision highp float;
  uniform sampler2D tColor, tDepth, tLUT; uniform vec2 uRes; uniform mat4 uInvProj, uInvView; uniform float uNear, uFar, uTime;
  uniform float uExposure, uDither, uOutline, uPal, uFogZ0, uFogZ1, uFogMax; uniform vec3 uFogCol, uFogCol2;
  varying vec2 vUv;
  float lin(float d){ float z = d*2.0-1.0; return 2.0*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
  vec3 monde(vec2 uv, float d){ vec4 v = uInvProj*vec4(uv*2.0-1.0, d*2.0-1.0, 1.0); v /= v.w; return (uInvView*v).xyz; }
  float bayer(vec2 p){ ivec2 i = ivec2(mod(p, 4.0)); int k = i.x + i.y*4;
    float m[16]; m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
    float r = 0.0; for (int j = 0; j < 16; j++) if (j == k) r = m[j]; return (r + 0.5)/16.0; }
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.0, w = 0.5; for (int i = 0; i < 4; i++){ a += vn(p)*w; p *= 2.03; w *= 0.5; } return a; }
  void main(){
    vec2 px = 1.0/uRes, pc = floor(vUv*uRes);
    float d = texture2D(tDepth, vUv).r; vec3 c = texture2D(tColor, vUv).rgb; float ld = lin(d);
    bool ciel = d > 0.99999; float by = bayer(pc);
    float fog = 0.0;
    if (ciel) {
      float n = fbm(vec2(vUv.x*3.0 + uTime*0.004, vUv.y*7.0)); float n2 = fbm(vec2(vUv.x*9.0 - uTime*0.006, vUv.y*20.0) + 7.0);
      c = mix(uFogCol2, uFogCol, smoothstep(0.25, 0.75, n*0.75 + n2*0.25 + (vUv.x - 0.5)*-0.25)); fog = 1.0;
    } else {
      // contour : ce pixel est le bord d'un objet posé devant quelque chose de nettement plus loin
      float e = 0.0, t = 0.22 + ld*0.006;
      e = max(e, lin(texture2D(tDepth, vUv + vec2(px.x, 0.0)).r) - ld); e = max(e, lin(texture2D(tDepth, vUv - vec2(px.x, 0.0)).r) - ld);
      e = max(e, lin(texture2D(tDepth, vUv + vec2(0.0, px.y)).r) - ld); e = max(e, lin(texture2D(tDepth, vUv - vec2(0.0, px.y)).r) - ld);
      vec3 w = monde(vUv, d);
      fog = smoothstep(uFogZ0, uFogZ1, -w.z) * (1.0 - 0.3*smoothstep(4.0, 18.0, w.y)) * uFogMax;
      float k = step(t, e) * uOutline * (1.0 - fog);
      c = mix(c, c*vec3(0.30, 0.28, 0.40), k);
      float fq = floor(fog*7.0 + by)/7.0;                       // brume par paliers tramés
      c = mix(c, mix(uFogCol2, uFogCol, smoothstep(2.0, 16.0, w.y)), clamp(fq, 0.0, 1.0));
    }
    c *= uExposure;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 tm = clamp((c*(2.51*c + 0.03))/(c*(2.43*c + 0.59) + 0.14), 0.0, 1.0);
    vec3 s = pow(tm, vec3(1.0/2.2));
    s += (by - 0.5) * uDither * (0.35 + 0.65*fog);
    s = clamp(s, 0.0, 1.0);
    vec3 q = s;
    if (uPal > 0.5) { vec3 i = floor(s*31.0 + 0.5); q = texture2D(tLUT, vec2((i.b*32.0 + i.r + 0.5)/1024.0, (i.g + 0.5)/32.0)).rgb; }
    vec3 o = pow(q, vec3(2.2));
    o *= 1.0 + clamp(lum - 1.6, 0.0, 4.0) * 0.9;               // les sources restent au-dessus de 1 : elles seules déclenchent le bloom
    gl_FragColor = vec4(o, 1.0);
  }`;

const TiltShift = {
  uniforms: { tDiffuse: { value: null }, dir: { value: new THREE.Vector2(1, 0) }, res: { value: new THREE.Vector2(1, 1) }, focusY: { value: 0.45 }, band: { value: 0.2 }, falloff: { value: 0.3 }, maxBlur: { value: 6.0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 dir; uniform vec2 res; uniform float focusY, band, falloff, maxBlur; varying vec2 vUv;
    void main(){
      float d = vUv.y - focusY; d = d > 0.0 ? d*1.15 : -d;
      float r = smoothstep(band, band + falloff, d) * maxBlur;
      if (r < 0.25) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
      vec4 acc = vec4(0.0); float ws = 0.0;
      for (int i = -7; i <= 7; i++) { float fi = float(i); float w = exp(-fi*fi/18.0); acc += texture2D(tDiffuse, vUv + dir * (fi/7.0) * r / res) * w; ws += w; }
      gl_FragColor = acc / ws;
    }`,
};
const Grade = {
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.3 }, sat: { value: 1.05 } },
  vertexShader: TiltShift.vertexShader,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vignette, sat; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += vec3(0.004, 0.004, 0.012) * (1.0 - smoothstep(0.0, 0.2, l));
      c *= mix(vec3(1.0), vec3(1.05, 1.0, 0.93), smoothstep(0.25, 0.9, l));
      c = mix(vec3(l), c, sat);
      vec2 v = (vUv - 0.5) * vec2(1.1, 1.0);
      c *= mix(1.0 - vignette, 1.0, 1.0 - smoothstep(0.3, 0.8, length(v)));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export class Chaine {
  constructor(renderer, W, H, o = {}) {
    this.r = renderer; this.px = o.px ?? 2; this.W = W; this.H = H;
    const w = this.w = Math.round(W / this.px), h = this.h = Math.round(H / this.px);
    this.rtScene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.rtPix = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.pix = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: PIXEL_FS, depthTest: false, depthWrite: false,
      uniforms: {
        tColor: { value: this.rtScene.texture }, tDepth: { value: this.rtScene.depthTexture }, tLUT: { value: tablePalette() }, uRes: { value: new THREE.Vector2(w, h) },
        uInvProj: { value: new THREE.Matrix4() }, uInvView: { value: new THREE.Matrix4() }, uNear: { value: 1 }, uFar: { value: 100 }, uTime: { value: 0 },
        uExposure: { value: o.exposure ?? 1.0 }, uDither: { value: o.dither ?? 0.05 }, uOutline: { value: o.outline ?? 1 }, uPal: { value: o.pal ?? 1 },
        uFogZ0: { value: o.fogZ0 ?? 5 }, uFogZ1: { value: o.fogZ1 ?? 34 }, uFogMax: { value: o.fogMax ?? 0.96 },
        uFogCol: { value: new THREE.Color(o.fogCol ?? 0xb7c0cc) }, uFogCol2: { value: new THREE.Color(o.fogCol2 ?? 0x8793a6) },
      },
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.pix); this.quad.frustumCulled = false;
    this.qScene = new THREE.Scene(); this.qScene.add(this.quad); this.qCam = new THREE.Camera();
    // pleine définition
    const comp = this.comp = new EffectComposer(renderer); comp.setPixelRatio(1); comp.setSize(W, H);
    const up = new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tSrc: { value: this.rtPix.texture } }, vertexShader: TiltShift.vertexShader, fragmentShader: `uniform sampler2D tSrc; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tSrc, vUv); }` }), 'aucun');
    comp.addPass(up);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(W, H), o.bloom ?? 0.55, 0.7, 1.0); if ((o.bloom ?? 0.55) > 0) comp.addPass(this.bloom);
    this.tilt = [new ShaderPass(TiltShift), new ShaderPass(TiltShift)];
    for (const p of this.tilt) { p.uniforms.res.value.set(W, H); p.uniforms.maxBlur.value = o.blur ?? 7; p.uniforms.focusY.value = o.focusY ?? 0.42; p.uniforms.band.value = o.band ?? 0.24; }
    this.tilt[1].uniforms.dir.value.set(0, 1);
    if (o.tilt !== false) { comp.addPass(this.tilt[0]); comp.addPass(this.tilt[1]); }
    this.grade = new ShaderPass(Grade); this.grade.uniforms.vignette.value = o.vignette ?? 0.3; comp.addPass(this.grade);
    comp.addPass(new OutputPass());
  }
  liberer() { this.rtScene.depthTexture.dispose(); this.rtScene.dispose(); this.rtPix.dispose(); this.comp.dispose?.(); }
  render(scene, camera, t) {
    const r = this.r, u = this.pix.uniforms;
    r.setRenderTarget(this.rtScene); r.clear(); r.render(scene, camera);
    u.uInvProj.value.copy(camera.projectionMatrixInverse); u.uInvView.value.copy(camera.matrixWorld); u.uNear.value = camera.near; u.uFar.value = camera.far; u.uTime.value = t;
    r.setRenderTarget(this.rtPix); r.render(this.qScene, this.qCam);
    r.setRenderTarget(null);
    this.comp.render();
  }
}
