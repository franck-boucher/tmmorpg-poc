// Post-traitement : brume (depuis la profondeur), occlusion des creux, rayons de soleil, flou de profondeur, bloom,
// puis étalonnage « de film » (exposition, température, teinte des ombres et des lumières, doré, contraste, saturation, gamma,
// vignettage, grain). Tous les réglages sont des uniformes : le panneau les change sans rien recompiler.
import * as THREE from 'three';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// Le ciel peint, lu selon la direction du regard (répété en miroir autour de l'horizon). Sert au fond de l'image ET à la couleur de la
// brume lointaine : les tours de la ville haute se fondent exactement dans le ciel qui est derrière elles.
export const CIEL = `uniform sampler2D tSky; uniform vec3 uSkyK, uHorizon; uniform float uSkySat;
vec3 cielPeint(vec3 rd, vec3 sunDir, vec3 sunCol, float glow){
  float az = atan(rd.x, -rd.z), el = asin(clamp(rd.y, -1.0, 1.0));
  vec3 c = texture2D(tSky, vec2(az / 1.5708, max((el + 0.093) / 0.666, 0.004))).rgb * uSkyK;
  c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, uSkySat);
  float ts = max(dot(rd, sunDir), 0.0); c += sunCol * glow * (0.16 * ts * ts + 0.42 * pow(ts, 14.0));
  return mix(c, uHorizon, 0.85 * (1.0 - smoothstep(-0.06, 0.03, rd.y)));
}`;
const FOG = `precision highp float; varying vec2 vUv;
uniform sampler2D tColor, tDepth, tNoise; uniform mat4 uInvPV; uniform vec3 uCam, uFogLo, uFogHi, uSunDir, uSunCol, uRayC;
uniform float uTime, uDens, uFall, uY0, uDist, uStart, uFocus, uNearS, uNearR, uFarS, uFarR, uFarMax, uNear, uFar, uAo, uAoR, uEdge, uRay, uSunVis, uGlow, uAspect; uniform vec2 uPx, uSunUv;
float lin(float d){ return 2.0 * uNear * uFar / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear)); }
${CIEL}
void main(){
  float dz = texture2D(tDepth, vUv).x;
  vec4 w = uInvPV * vec4(vUv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0); vec3 wp = w.xyz / w.w;
  vec3 rd = wp - uCam; float t = min(length(rd), 400.0); rd = normalize(rd);
  vec3 col = texture2D(tColor, vUv).rgb; float zc = lin(dz);
#ifdef AO
  // occlusion des creux : pour chaque paire de points opposés, le centre est-il plus loin que leur moyenne ?
  float occ = 0.0, cvx = 0.0;
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 0.5236 + fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 0.5236;
    for (int j = 0; j < 2; j++) {
      vec2 o = vec2(cos(a), sin(a)) * uAoR * (j == 0 ? 0.45 : 1.0) / zc * uPx;
      float d1 = zc - lin(texture2D(tDepth, vUv + o).x), d2 = zc - lin(texture2D(tDepth, vUv - o).x);
      float rng = (1.0 - smoothstep(0.5, 1.6, abs(d1))) * (1.0 - smoothstep(0.5, 1.6, abs(d2)));
      occ += clamp((d1 + d2) * 2.2, 0.0, 1.0) * rng;
      if (j == 0) cvx += clamp(-(d1 + d2) * 9.0 - 0.15, 0.0, 1.0) * rng;
    }
  }
  float nearK = smoothstep(0.0, 60.0, 120.0 - zc);                     // au loin, l'effet s'éteint (il y scintillerait)
  col *= 1.0 - uAo * nearK * clamp(occ / 12.0 * 2.2, 0.0, 1.0);
  col *= 1.0 + uEdge * nearK * clamp(cvx / 6.0 * 1.6, 0.0, 1.0) * step(dz, 0.99999);
#endif
  float n = texture2D(tNoise, wp.xz * 0.011 + vec2(uTime * 0.003, 0.0)).r, n2 = texture2D(tNoise, wp.xz * 0.031 - vec2(0.0, uTime * 0.005)).g;
  float ry = rd.y; if (abs(ry) < 0.001) ry = -0.001;
  float hf = uDens * (0.45 + 1.1 * n) * exp(-uFall * (uCam.y - uY0)) * (1.0 - exp(-uFall * ry * t)) / (uFall * ry);
  float df = uDist * max(t - uStart, 0.0) * (0.6 + 0.8 * n2);
  float f = 1.0 - exp(-(hf + df));
  bool sky = dz > 0.99999;
  vec3 fc = mix(uFogLo, uFogHi, clamp(rd.y * 2.2 + 0.45 + (n - 0.5) * 0.5, 0.0, 1.0));
  float toSun = max(dot(rd, uSunDir), 0.0);
  fc += uSunCol * uGlow * (0.25 * toSun * toSun + 0.75 * pow(toSun, 12.0));       // la brume s'allume vers le soleil
  fc = mix(fc, cielPeint(rd, uSunDir, uSunCol, uGlow), 0.9 * smoothstep(0.0, 0.14, rd.y));   // au-dessus de l'horizon, la brume prend la couleur du ciel
  if (sky) f = 0.0;                                                               // le ciel est déjà peint dans la scène
  col = mix(col, fc, f);
  // rayons de soleil : bandes douces qui rayonnent depuis la position du soleil à l'écran (souvent hors champ), visibles dans la brume
  { vec2 q = vUv - uSunUv; q.x *= uAspect; float an = atan(q.y, q.x); vec2 cs = vec2(cos(an), sin(an));
    float D = max(length((vec2(0.5) - uSunUv) * vec2(uAspect, 1.0)), 0.7);                 // soleil loin hors champ : bandes plus serrées en angle, donc aussi larges à l'écran
    float b1 = texture2D(tNoise, cs * 0.55 * D + vec2(0.37, 0.61) + uTime * 0.0012).r, b2 = texture2D(tNoise, cs * 1.5 * D + vec2(0.11, 0.83) - uTime * 0.0008).g;
    float band = smoothstep(0.42, 0.68, b1 * 0.65 + b2 * 0.35), hz = sky ? 0.7 : max(clamp(f * 1.5, 0.0, 1.0), 0.10 * smoothstep(8.0, 60.0, t));
    col += uRayC * uRay * uSunVis * band * hz * (0.35 + 0.65 * smoothstep(6.0, 0.6, length(q))); }
  float coc = t < uFocus ? -clamp((uFocus - uNearS - t) / uNearR, 0.0, 1.0) : clamp((t - uFocus - uFarS) / uFarR, 0.0, uFarMax);
  gl_FragColor = vec4(col, coc);
}`;
const DOF = `precision highp float; varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uPx; uniform float uMax;
void main(){
  vec4 c0 = texture2D(tColor, vUv); float r0 = abs(c0.a) * uMax;
  vec3 acc = c0.rgb; float ws = 1.0;
  for (int i = 1; i <= TAPS; i++) {
    float fi = float(i), r = sqrt(fi / float(TAPS)) * uMax, a = fi * 2.39996;
    vec4 s = texture2D(tColor, vUv + vec2(cos(a), sin(a)) * r * uPx);
    float rs = abs(s.a) * uMax;
    float reach = s.a < 0.0 ? rs : min(rs, max(r0, 0.0));          // le premier plan flou déborde ; le fond flou ne déborde pas sur le net
    float wgt = smoothstep(r - 1.0, r + 1.0, reach);
    acc += s.rgb * wgt; ws += wgt;
  }
  gl_FragColor = vec4(acc / ws, 1.0);
}`;
const BRIGHT = `precision highp float; varying vec2 vUv; uniform sampler2D tColor; uniform float uThr;
void main(){ vec3 c = texture2D(tColor, vUv).rgb; float l = max(c.r, max(c.g, c.b)); float k = max(l - uThr, 0.0) / max(l, 1e-4); gl_FragColor = vec4(min(c * k, vec3(12.0)), 1.0); }`;
const BLUR = `precision highp float; varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uDir;
void main(){ vec3 c = texture2D(tColor, vUv).rgb * 0.227; c += (texture2D(tColor, vUv + uDir * 1.385).rgb + texture2D(tColor, vUv - uDir * 1.385).rgb) * 0.316; c += (texture2D(tColor, vUv + uDir * 3.231).rgb + texture2D(tColor, vUv - uDir * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }`;
const FINAL = `precision highp float; varying vec2 vUv; uniform sampler2D tColor, tB1, tB2, tB3;
uniform float uBloom, uExp, uVig, uSat, uTime, uCon, uPiv, uWarm, uGold, uTemp, uShK, uHiK, uGamma, uGrain; uniform vec3 uShTint, uHiTint;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec3 bl = texture2D(tB1, vUv).rgb * 0.5 + texture2D(tB2, vUv).rgb * 0.8 + texture2D(tB3, vUv).rgb;
  c += bl * uBloom;
  c *= uExp * vec3(1.0 + 0.16 * uTemp, 1.0 + 0.02 * uTemp, 1.0 - 0.18 * uTemp);        // exposition et température (avant la courbe de film)
  c = aces(c);
  float l = lum(c);
  c = mix(vec3(l), c, uSat);
  // « oranges ternes » : les oranges moyens perdent de la saturation, sauf les très clairs (fenêtres, lanternes)
  { float mx = max(c.r, max(c.g, c.b)), warm = clamp((c.r - c.b) / max(mx, 1e-3) * 1.6, 0.0, 1.0) * step(c.b, c.g + 0.02), keep = smoothstep(0.62, 0.9, mx);
    c = mix(c, vec3(l), uWarm * warm * (1.0 - keep)); }
  // teinte séparée : les ombres vers une couleur, les hautes lumières vers une autre, sans changer la luminosité
  { float ws = 1.0 - smoothstep(0.0, 0.42, l), wh = smoothstep(0.30, 0.85, l);
    vec3 ts = uShTint / max(lum(uShTint), 1e-3), th = uHiTint / max(lum(uHiTint), 1e-3);
    c = mix(c, c * ts, uShK * ws); c = mix(c, c * th, uHiK * wh); }
  // filtre doré « de film » (refait au tour 2) : il dore les tons moyens et les sombres (pierre, terre, bois, enduits), à luminosité égale.
  // Il épargne ce qui est déjà bleu (ciel, ardoises, vitres) et les très clairs : le ciel reste gris-bleu, comme sur l'image cible.
  // Avant, c'était un voile posé surtout sur les clairs : toute l'image virait au sépia, ciel compris.
  { float mx = max(c.r, max(c.g, c.b)), froid = smoothstep(0.0, 0.16, (c.b - c.r) / max(mx, 1e-3));
    float w = smoothstep(0.0, 0.16, l) * (1.0 - smoothstep(0.60, 0.95, l)) * (1.0 - 0.9 * froid);
    vec3 g = vec3(1.0, 0.80, 0.46); g /= lum(g);
    c = mix(c, c * g, clamp(uGold * w, 0.0, 1.0)); }
  // contraste : courbe en S autour d'un pivot réglable (plus bas = les clairs montent plus que les sombres ne descendent)
  { vec3 x = clamp(c, 0.0, 1.0), lo = uPiv * pow(x / uPiv, vec3(2.0)) , hi = 1.0 - (1.0 - uPiv) * pow((1.0 - x) / (1.0 - uPiv), vec3(2.0));
    c = mix(c, mix(lo, hi, step(uPiv, x)), uCon * 0.8); }
  vec2 v = (vUv - 0.5) * vec2(1.1, 1.0); c *= 1.0 - uVig * smoothstep(0.3, 0.85, length(v));
  c += (h(vUv * 913.0 + uTime) - 0.5) * uGrain;
  gl_FragColor = vec4(pow(max(c, 0.0), vec3(1.0 / (2.2 * uGamma))), 1.0);
}`;

export function makePost(renderer, o = {}) {
  const U = v => ({ value: v });
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), sc = new THREE.Scene(); sc.add(quad);
  const mk = (fs, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, defines, depthTest: false, depthWrite: false });
  const fog = mk(FOG, { tColor: U(null), tDepth: U(null), tNoise: U(o.noise), uInvPV: U(new THREE.Matrix4()), uCam: U(new THREE.Vector3()), uFogLo: U(new THREE.Color(0x64748c)), uFogHi: U(new THREE.Color(0x9aa8bc)), uSunDir: U(new THREE.Vector3(0, 1, 0)), uSunCol: U(new THREE.Color(1, 0.8, 0.5)), uRayC: U(new THREE.Color(0xe9e6e0)),
    uTime: U(0), uDens: U(0.04), uFall: U(0.22), uY0: U(-8.5), uDist: U(0.02), uStart: U(50), uFocus: U(20), uNearS: U(5), uNearR: U(10), uFarS: U(10), uFarR: U(60), uFarMax: U(0.55), uNear: U(0.5), uFar: U(500), uAo: U(0.6), uAoR: U(100), uEdge: U(0.4), uRay: U(0.2), uSunVis: U(0), uGlow: U(0.3), uAspect: U(1.78), uPx: U(new THREE.Vector2()), uSunUv: U(new THREE.Vector2(0.2, 1.4)), tSky: U(o.sky), uSkyK: o.skyU.uSkyK, uHorizon: o.skyU.uHorizon, uSkySat: o.skyU.uSkySat }, { AO: '' });
  const dof = mk(DOF, { tColor: U(null), uPx: U(new THREE.Vector2()), uMax: U(9) }, { TAPS: 32 });
  const bright = mk(BRIGHT, { tColor: U(null), uThr: U(1.5) });
  const blur = mk(BLUR, { tColor: U(null), uDir: U(new THREE.Vector2()) });
  const fin = mk(FINAL, { tColor: U(null), tB1: U(null), tB2: U(null), tB3: U(null), uBloom: U(0.42), uExp: U(1.3), uVig: U(0.42), uSat: U(0.94), uTime: U(0), uCon: U(0.55), uPiv: U(0.45), uWarm: U(0.3), uGold: U(0.3), uTemp: U(0), uShK: U(0.2), uHiK: U(0.2), uGamma: U(1), uGrain: U(0.012), uShTint: U(new THREE.Color(0.5, 0.56, 0.7)), uHiTint: U(new THREE.Color(1, 0.86, 0.6)) });
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(sc, cam); };
  const m4 = new THREE.Matrix4();
  let R = null, w = 0, h = 0, samples = 4, fovDeg = 40, aoR = 0.45;
  const rt = (ww, hh, opts = {}) => new THREE.WebGLRenderTarget(Math.max(1, ww), Math.max(1, hh), { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...opts });
  const api = {
    fog, dof, fin, bright, flou: true,
    get taille() { return [w, h]; },
    // (re)crée les tampons : appelé quand la fenêtre, l'échelle de résolution ou l'anticrénelage changent
    resize(ww, hh, smp = samples) {
      if (R) for (const k in R) { R[k].depthTexture?.dispose(); R[k].dispose(); }
      w = ww; h = hh; samples = smp;
      R = { scene: rt(w, h, { depthBuffer: true, samples, depthTexture: new THREE.DepthTexture(w, h) }), a: rt(w, h), b: rt(w, h),
        b1: rt(w >> 1, h >> 1), t1: rt(w >> 1, h >> 1), u1: rt(w >> 1, h >> 1), b2: rt(w >> 2, h >> 2), t2: rt(w >> 2, h >> 2), b3: rt(w >> 3, h >> 3), t3: rt(w >> 3, h >> 3) };
      fog.uniforms.tColor.value = R.scene.texture; fog.uniforms.tDepth.value = R.scene.depthTexture; fog.uniforms.uPx.value.set(1 / w, 1 / h); fog.uniforms.uAspect.value = w / h;
      dof.uniforms.tColor.value = R.a.texture; dof.uniforms.uPx.value.set(1 / w, 1 / h);
      fin.uniforms.tB1.value = R.b1.texture; fin.uniforms.tB2.value = R.b2.texture; fin.uniforms.tB3.value = R.b3.texture;
      api.fov(fovDeg);
    },
    fov(deg) { fovDeg = deg; fog.uniforms.uAoR.value = aoR * h / (2 * Math.tan(deg * Math.PI / 360)); },
    setAo(on) { const had = 'AO' in fog.defines; if (on && !had) fog.defines.AO = ''; if (!on && had) delete fog.defines.AO; if (on !== had) fog.needsUpdate = true; },
    setTaps(n) { if (dof.defines.TAPS !== n) { dof.defines.TAPS = n; dof.needsUpdate = true; } },
    render(scene, camera, time) {
      renderer.setRenderTarget(R.scene); renderer.render(scene, camera);
      m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert(); fog.uniforms.uInvPV.value.copy(m4); fog.uniforms.uCam.value.copy(camera.position);
      fog.uniforms.uNear.value = camera.near; fog.uniforms.uFar.value = camera.far; fog.uniforms.uTime.value = time; fin.uniforms.uTime.value = time % 10;
      pass(fog, R.a);
      let src = R.a;
      if (api.flou) { pass(dof, R.b); src = R.b; }
      bright.uniforms.tColor.value = src.texture; pass(bright, R.t1);
      const bl = (from, tmp, to) => { blur.uniforms.tColor.value = from.texture; blur.uniforms.uDir.value.set(1 / tmp.width, 0); pass(blur, tmp); blur.uniforms.tColor.value = tmp.texture; blur.uniforms.uDir.value.set(0, 1 / to.height); pass(blur, to); };
      bl(R.t1, R.u1, R.b1); bl(R.b1, R.t2, R.b2); bl(R.b2, R.t3, R.b3);
      fin.uniforms.tColor.value = src.texture; pass(fin, null);
    },
  };
  return api;
}
