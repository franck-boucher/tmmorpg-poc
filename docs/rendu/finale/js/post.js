// Post-traitement : brume de vallée (calculée depuis la profondeur), profondeur de champ, bloom, étalonnage.
import * as THREE from 'three';

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FOG = `precision highp float; varying vec2 vUv;
uniform sampler2D tColor, tDepth, tNoise, tSky; uniform vec4 uSky; uniform vec3 uSkyK; uniform mat4 uInvPV; uniform vec3 uCam, uFogLo, uFogHi; uniform float uTime, uDens, uFall, uY0, uDist, uStart, uFocus, uNearS, uNearR, uFarS, uFarR, uNear, uFar, uAo, uAoR, uEdge; uniform vec2 uPx; uniform float uRay; uniform vec3 uRayC;
float lin(float d){ return 2.0 * uNear * uFar / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear)); }
void main(){
  float dz = texture2D(tDepth, vUv).x;
  vec4 w = uInvPV * vec4(vUv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0); vec3 wp = w.xyz / w.w;
  vec3 rd = wp - uCam; float t = min(length(rd), 260.0); rd = normalize(rd);
  vec3 col = texture2D(tColor, vUv).rgb;
  // occlusion des creux : pour chaque paire de points opposés, le centre est-il plus loin que leur moyenne ?
  float zc = lin(dz), occ = 0.0, cvx = 0.0;
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 0.5236 + fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 0.5236;
    for (int j = 0; j < 2; j++) {
      vec2 o = vec2(cos(a), sin(a)) * uAoR * (j == 0 ? 0.45 : 1.0) / zc * uPx;
      float d1 = zc - lin(texture2D(tDepth, vUv + o).x), d2 = zc - lin(texture2D(tDepth, vUv - o).x);
      float rng = (1.0 - smoothstep(0.5, 1.6, abs(d1))) * (1.0 - smoothstep(0.5, 1.6, abs(d2)));
      occ += clamp((d1 + d2) * 2.2, 0.0, 1.0) * rng;
      if (j == 0) cvx += clamp(-(d1 + d2) * 9.0 - 0.15, 0.0, 1.0) * rng;   // arête saillante : le centre est plus près que la moyenne de ses voisins
    }
  }
  col *= 1.0 - uAo * clamp(occ / 12.0 * 2.2, 0.0, 1.0);
  col *= 1.0 + uEdge * clamp(cvx / 6.0 * 1.6, 0.0, 1.0) * step(dz, 0.99999);   // usure claire sur les arêtes (faux chanfrein, calculé à l'écran)
  float n = texture2D(tNoise, wp.xz * 0.011 + vec2(uTime * 0.003, 0.0)).r, n2 = texture2D(tNoise, wp.xz * 0.031 - vec2(0.0, uTime * 0.005)).g;
  float ry = rd.y; if (abs(ry) < 0.001) ry = -0.001;
  float hf = uDens * (0.45 + 1.1 * n) * exp(-uFall * (uCam.y - uY0)) * (1.0 - exp(-uFall * ry * t)) / (uFall * ry);
  float df = uDist * max(t - uStart, 0.0) * (0.6 + 0.8 * n2);
  float f = 1.0 - exp(-(hf + df));
  vec3 fc = mix(uFogLo, uFogHi, clamp(vUv.y * 1.15 - 0.1 + (n - 0.5) * 0.7, 0.0, 1.0));
  if (dz > 0.99999) { // ciel peint : nuages et toits lointains, plaqués selon la direction du regard
    float az = atan(rd.x, -rd.z) - uSky.x; vec2 suv = vec2(0.5 + az / uSky.y, (rd.y - uSky.z) / (uSky.w - uSky.z));
    vec3 sk = texture2D(tSky, clamp(suv, 0.002, 0.998)).rgb * uSkyK; float fs = 0.7 * (1.0 - smoothstep(-0.04, 0.012, rd.y));
    // le ciel est déjà peint dans la scène (voir main.js) : ici on ne fait que le relire, pour que fumées et halos restent visibles devant lui
    f = 0.0;
  }
  col = mix(col, fc, f);
  // rayons de soleil dans la brume : bandes douces qui rayonnent depuis un point hors champ, en haut à gauche
  { vec2 q = vUv - vec2(-0.22, 1.45); float an = atan(q.y, q.x), b1 = texture2D(tNoise, vec2(an * 0.9 + 0.2, 0.31)).r, b2 = texture2D(tNoise, vec2(an * 2.3, 0.77)).g;
    float band = smoothstep(0.46, 0.72, b1 * 0.7 + b2 * 0.3), hz = dz > 0.99999 ? 0.75 : clamp(f * 1.3, 0.0, 1.0);
    col += uRayC * uRay * band * hz * smoothstep(1.9, 0.5, length(q)); }
  float coc = t < uFocus ? -clamp((uFocus - uNearS - t) / uNearR, 0.0, 1.0) : clamp((t - uFocus - uFarS) / uFarR, 0.0, 0.55);
  gl_FragColor = vec4(col, coc);
}`;
const DOF = `precision highp float; varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uPx; uniform float uMax;
void main(){
  vec4 c0 = texture2D(tColor, vUv); float r0 = abs(c0.a) * uMax;
  vec3 acc = c0.rgb; float ws = 1.0;
  for (int i = 1; i <= 44; i++) {
    float fi = float(i), r = sqrt(fi / 44.0) * uMax, a = fi * 2.39996;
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
const FINAL = `precision highp float; varying vec2 vUv; uniform sampler2D tColor, tB1, tB2, tB3; uniform float uBloom, uExp, uVig, uSat, uTime, uCon, uWarm;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec3 bl = texture2D(tB1, vUv).rgb * 0.5 + texture2D(tB2, vUv).rgb * 0.8 + texture2D(tB3, vUv).rgb;
  c += bl * uBloom;
  c = aces(c * uExp);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSat);
  // étalonnage froid (tour de correction 2) : les oranges moyens sont désaturés d'environ 30 %, sauf les très clairs (fenêtres, lanternes)
  { float mx = max(c.r, max(c.g, c.b)), warm = clamp((c.r - c.b) / max(mx, 1e-3) * 1.6, 0.0, 1.0) * step(c.b, c.g + 0.02), keep = smoothstep(0.62, 0.9, mx);
    c = mix(c, vec3(l), uWarm * warm * (1.0 - keep)); }
  c += vec3(-0.010, 0.002, 0.026) * (1.0 - smoothstep(0.0, 0.45, l));                 // ombres tirées vers le bleu ardoise
  c *= mix(vec3(1.0), vec3(1.02, 1.0, 0.97), smoothstep(0.45, 0.95, l));               // lumières à peine chaudes
  c = mix(c, c * c * (3.0 - 2.0 * c), uCon);                                           // contraste doux
  vec2 v = (vUv - 0.5) * vec2(1.1, 1.0); c *= 1.0 - uVig * smoothstep(0.3, 0.85, length(v));
  c += (h(vUv * 913.0 + uTime) - 0.5) * 0.012;
  gl_FragColor = vec4(pow(max(c, 0.0), vec3(1.0 / 2.2)), 1.0);
}`;

export function makePost(renderer, W, H, o = {}) {
  const dpr = renderer.getPixelRatio(), w = Math.round(W * dpr), h = Math.round(H * dpr);
  const rt = (ww, hh, opts = {}) => new THREE.WebGLRenderTarget(ww, hh, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...opts });
  const rtScene = rt(w, h, { depthBuffer: true, samples: o.msaa ?? 4, depthTexture: new THREE.DepthTexture(w, h) });
  const rtA = rt(w, h), rtB = rt(w, h);
  const b1 = rt(w >> 1, h >> 1), t1 = rt(w >> 1, h >> 1), u1 = rt(w >> 1, h >> 1), b2 = rt(w >> 2, h >> 2), t2 = rt(w >> 2, h >> 2), b3 = rt(w >> 3, h >> 3), t3 = rt(w >> 3, h >> 3);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), sc = new THREE.Scene(); sc.add(quad);
  const mk = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });
  const U = v => ({ value: v });
  const fog = mk(FOG, { tColor: U(rtScene.texture), tDepth: U(rtScene.depthTexture), tNoise: U(o.noise), uInvPV: U(new THREE.Matrix4()), uCam: U(new THREE.Vector3()), uFogLo: U(new THREE.Color(o.fogLo ?? 0x8e9aa6)), uFogHi: U(new THREE.Color(o.fogHi ?? 0xc2cad0)), uTime: U(0), uDens: U(o.dens ?? 0.05), uFall: U(o.fall ?? 0.22), uY0: U(o.y0 ?? -5), uDist: U(o.dist ?? 0.012), uStart: U(o.start ?? 40), uFocus: U(31), uNearS: U(o.nearS ?? 5), uNearR: U(o.nearR ?? 7), uFarS: U(o.farS ?? 11), uFarR: U(o.farR ?? 45), uNear: U(2), uFar: U(400), uAo: U(o.ao ?? 0.6), uEdge: U(o.edge ?? 0.4), uAoR: U((o.aoR ?? 0.45) * h / (2 * Math.tan((o.fov ?? 24) * Math.PI / 360))), uPx: U(new THREE.Vector2(1 / w, 1 / h)), tSky: U(o.sky), uSky: U(new THREE.Vector4(o.skyAz ?? 0, o.skySpan ?? 1.06, o.skyLo ?? -0.1, o.skyHi ?? 0.35)), uSkyK: U(new THREE.Color(o.skyK ?? 0xffffff)), uRay: U(o.ray ?? 0.2), uRayC: U(new THREE.Color(o.rayC ?? 0xffd9a8)) });
  const dof = mk(DOF, { tColor: U(rtA.texture), uPx: U(new THREE.Vector2(1 / w, 1 / h)), uMax: U((o.blur ?? 9) * dpr) });
  const bright = mk(BRIGHT, { tColor: U(null), uThr: U(o.thr ?? 1.1) });
  const blur = mk(BLUR, { tColor: U(null), uDir: U(new THREE.Vector2()) });
  const fin = mk(FINAL, { tColor: U(null), tB1: U(b1.texture), tB2: U(b2.texture), tB3: U(b3.texture), uBloom: U(o.bloom ?? 0.5), uExp: U(o.exposure ?? 1.0), uVig: U(o.vig ?? 0.42), uSat: U(o.sat ?? 0.96), uTime: U(0), uCon: U(o.con ?? 0.35), uWarm: U(o.warm ?? 0.3) });
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(sc, cam); };
  const m4 = new THREE.Matrix4();
  return {
    fog, dof, fin, bright,
    render(scene, camera, time) {
      renderer.setRenderTarget(rtScene); renderer.render(scene, camera);
      m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert(); fog.uniforms.uInvPV.value.copy(m4); fog.uniforms.uCam.value.copy(camera.position); fog.uniforms.uTime.value = time; fin.uniforms.uTime.value = time % 10;
      pass(fog, rtA);
      let src = rtA;
      if (o.dof !== false) { pass(dof, rtB); src = rtB; }
      bright.uniforms.tColor.value = src.texture; pass(bright, t1);
      const bl = (from, tmp, to) => { blur.uniforms.tColor.value = from.texture; blur.uniforms.uDir.value.set(1 / tmp.width, 0); pass(blur, tmp); blur.uniforms.tColor.value = tmp.texture; blur.uniforms.uDir.value.set(0, 1 / to.height); pass(blur, to); };
      bl(t1, u1, b1); bl(b1, t2, b2); bl(b2, t3, b3);
      fin.uniforms.tColor.value = src.texture; pass(fin, null);
    },
  };
}
