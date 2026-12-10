// Matières : textures IA raccordables chargées depuis assets/tex, plus quelques unis calculés (fer, plomb, tissu).
import * as THREE from 'three';
import { fbm, clamp, hex3 } from './rng.js';

export const PXM = 64;

class Field {
  constructor(S) { this.S = S; this.h = new Float32Array(S * S); this.c = new Float32Array(S * S * 3); }
  put(x, y, h, col) { const i = y * this.S + x; this.h[i] = h; this.c[i * 3] = col[0]; this.c[i * 3 + 1] = col[1]; this.c[i * 3 + 2] = col[2]; }
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function texOf(cv, srgb, repeat = true) {
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  return t;
}
function finish(F, o = {}) {
  const S = F.S, bump = o.bump ?? 3, relief = o.relief ?? 0.3;
  const ca = canvas(S, S), cn = canvas(S, S);
  const xa = ca.getContext('2d'), xn = cn.getContext('2d');
  const ia = xa.createImageData(S, S), inn = xn.createImageData(S, S);
  const H = F.h, C = F.c;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, xl = (x + S - 1) % S, xr = (x + 1) % S, yu = (y + S - 1) % S, yd = (y + 1) % S;
    let nx = -(H[y * S + xr] - H[y * S + xl]) * bump, ny = -(H[yu * S + x] - H[yd * S + x]) * bump;
    const l = Math.hypot(nx, ny, 1); nx /= l; ny /= l; const nz = 1 / l;
    const lit = 1 + relief * (-nx * 0.55 + ny * 0.85);
    ia.data[i * 4] = clamp(C[i * 3] * lit, 0, 255); ia.data[i * 4 + 1] = clamp(C[i * 3 + 1] * lit, 0, 255); ia.data[i * 4 + 2] = clamp(C[i * 3 + 2] * lit, 0, 255); ia.data[i * 4 + 3] = 255;
    inn.data[i * 4] = (nx * 0.5 + 0.5) * 255; inn.data[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; inn.data[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; inn.data[i * 4 + 3] = 255;
  }
  xa.putImageData(ia, 0, 0); xn.putImageData(inn, 0, 0);
  return { map: texOf(ca, true), normalMap: texOf(cn, false), meters: S / PXM, canvas: ca };
}

function plain(S, seed, base, v = 0.2, bump = 1.5) {
  const F = new Field(S), b = hex3(base);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const u = px / S, w = py / S, n1 = fbm(u, w, S / 4, 3, seed + 1), n2 = fbm(u, w, 6, 4, seed + 2), t = (1 - v + 2 * v * n2) * (0.92 + 0.16 * n1);
    F.put(px, py, n1 * 0.4 + n2 * 0.4, [b[0] * t, b[1] * t, b[2] * t]);
  }
  return finish(F, { bump, relief: 0.2 });
}

function glow() {
  const c = canvas(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,.55)'); g.addColorStop(0.4, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); return texOf(c, true, false);
}
function puff() { // bouffée de fumée : disque doux, bord irrégulier
  const S = 128, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) { const i = (py * S + px) * 4, u = px / S - 0.5, v = py / S - 0.5, d = Math.hypot(u, v) * 2, n = fbm(px / S, py / S, 5, 4, 21); const a = clamp(1.25 - d * (1.05 + 0.9 * (n - 0.5))) * clamp((1 - d) * 3); im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = 255 * a * a * (3 - 2 * a); }
  x.putImageData(im, 0, 0); return texOf(c, true, false);
}
function noiseTex() {
  const S = 256, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) { const i = (py * S + px) * 4, u = px / S, v = py / S; im.data[i] = fbm(u, v, 4, 5, 3) * 255; im.data[i + 1] = fbm(u, v, 8, 4, 9) * 255; im.data[i + 2] = fbm(u, v, 16, 3, 5) * 255; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0); const t = texOf(c, false); return t;
}

// ---- matières : textures IA raccordables (assets/tex, préparées par outils/prepare.py) + quelques unis calculés ----
// m = taille d'une tuile en mètres. Tout passe par le même kit : UV en mètres, teinte par sommet.
// feuillages : à contre-jour ou en plein soleil les cartes devenaient crème, presque blanches. On écrase leurs clairs et on les réchauffe.
const DOUX = '{ float Lo = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)); if (Lo > 0.025) { float Ln = 0.025 + 0.04 * (1.0 - exp(-(Lo - 0.025) / 0.04)); outgoingLight = mix(outgoingLight * (Ln / Lo), Ln * vec3(1.5, 0.9, 0.45), 0.6 * smoothstep(0.025, 0.2, Lo)); } }\n#include <opaque_fragment>';
export function makeMaterials(manager) {
  const M = {}, L = new THREE.TextureLoader(manager), noise = noiseTex();
  const pudSky = { value: new THREE.Color(0.30, 0.34, 0.40) };   // ce que renvoient les flaques : réglé par main.js selon l'heure
  const img = (f, srgb, repeat = true) => { const t = L.load('assets/tex/' + f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const cache = {};
  const ia = (f, m) => cache[f] || (cache[f] = { map: img(f + '.jpg', true), normalMap: img(f + '_n.jpg', false), meters: m });
  const std = (name, T, o = {}) => { const mt = new THREE.MeshStandardMaterial({ map: T.map, normalMap: T.normalMap, vertexColors: true, roughness: o.rough ?? 0.92, metalness: o.metal ?? 0, color: o.color ?? 0xffffff, side: o.side ?? THREE.FrontSide }); mt.normalScale.set(o.ns ?? 1, o.ns ?? 1); mt.userData.m = T.meters; mt.shadowSide = THREE.DoubleSide; M[name] = mt; return mt; };
  std('ashlar', ia('tex_pierre', 2.3), { color: 0xd0cdc8 });
  std('rubble', ia('moellon', 2.6), { color: 0xc2c8d2, ns: 1.3 });
  std('cobble', ia('tex_pave', 2.7), { rough: 0.82, color: 0xdedad2, ns: 1.2 });
  std('flag', ia('dalle', 2.6), { rough: 0.85, color: 0xd9d2c6 });
  std('brick', ia('brique', 1.5), { color: 0xd8c8c0 });
  std('trim', ia('pierre_lisse', 2.2), { color: 0xcfc6b6 });
  std('trimDark', ia('pierre_lisse', 2.2), { color: 0x9a948a });
  std('plaster', ia('enduit', 3.2), { color: 0xc4c8c8 }); std('plaster2', ia('enduit', 3.2), { color: 0xc8b4b0 }); std('plaster3', ia('enduit', 3.2), { color: 0x98a8b0 });
  std('wood', ia('poutre', 1.3), { ns: 0.9, color: 0xc0b0a4 });
  std('planks', ia('planche', 1.15), { color: 0xc8b49c }); std('planksDark', ia('planche', 1.15), { color: 0x8a7c72 }); std('planksGreen', ia('planche', 1.15), { color: 0x7f9a84 }); std('planksRed', ia('planche', 1.15), { color: 0xa86a5c });
  std('slate', ia('tex_ardoise', 2.0), { color: 0xccd3df, rough: 0.72 }); std('slate2', ia('ardoise_mousse', 2.0), { color: 0xb4bac6, rough: 0.78 });
  std('dirt', ia('tex_terre', 2.8), { color: 0xd8cdbc });
  // sol mélangé : sur le pavé, un masque de bruit (en mètres du monde) fait affleurer la terre battue, met de la mousse et de l'herbe
  // sèche dans les joints, et creuse des flaques sombres qui renvoient le ciel et les lanternes. Zéro texture en plus.
  for (const [name, bias] of [['cobble', 0.0], ['flag', -0.1], ['dirt', -9]]) { const mt = M[name]; mt.onBeforeCompile = sh => {
    sh.uniforms.tGN = { value: noise }; sh.uniforms.tDirt = { value: M.dirt.map }; sh.uniforms.uBias = { value: bias };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D tGN, tDirt; uniform float uBias; float gPud = 0.0;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 g1 = texture2D(tGN, vWp.xz * 0.031).rgb, g2 = texture2D(tGN, vWp.xz * 0.097 + 0.37).rgb, g3 = texture2D(tGN, vWp.xz * 0.37 + 0.11).rgb;
          float up = step(0.6, abs(normalize(cross(dFdx(vWp), dFdy(vWp))).y));
          float lum = dot(diffuseColor.rgb, vec3(0.333)), joint = 1.0 - smoothstep(0.035, 0.11, lum);
          float moss = up * clamp(joint * 1.2 + 0.25, 0.0, 1.0) * smoothstep(0.50, 0.62, g2.g * 0.6 + g1.b * 0.4 + uBias * 0.5);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.10, 0.105, 0.035), vec3(0.23, 0.17, 0.07), g3.r) * (0.6 + lum * 4.0), moss * 0.8);
          float dm = up * smoothstep(0.565, 0.64, g1.r * 0.62 + g2.r * 0.25 + g3.g * 0.13 + lum * 0.25 + uBias);
          vec3 dc = texture2D(tDirt, vWp.xz / 2.8).rgb * vec3(0.80, 0.74, 0.66);
          diffuseColor.rgb = mix(diffuseColor.rgb, dc, dm);
          gPud = up * smoothstep(0.635, 0.665, g1.g * 0.7 + g2.b * 0.3 - lum * 0.2 + (uBias < -1.0 ? -0.025 : uBias * 0.3));
          diffuseColor.rgb *= 1.0 - 0.55 * gPud; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.16, gPud);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize(vNormal), gPud * 0.92));')
      .replace('#include <opaque_fragment>', `{ float fr = 0.10 + 0.9 * pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 4.0); outgoingLight = mix(outgoingLight, uPudSky, gPud * fr * 0.8); }
        #include <opaque_fragment>`).replace('float gPud = 0.0;', 'float gPud = 0.0; uniform vec3 uPudSky;');
    sh.uniforms.uPudSky = pudSky;
  }; }
  std('brass', ia('bronze', 2.4), { rough: 0.5, metal: 0.55, color: 0xe2d2a0 });
  std('iron', plain(64, 111, 0x26262b, 0.2, 1), { rough: 0.55, metal: 0.6 });
  std('lead', plain(64, 115, 0x565c64, 0.2, 1), { rough: 0.6, metal: 0.3 });
  std('terra', plain(64, 117, 0x9a5a3c, 0.2, 1));
  std('cloth', plain(128, 119, 0x4e2220, 0.22, 1.5), { side: THREE.DoubleSide });
  std('cloth2', plain(128, 120, 0x5c5648, 0.22, 1.5), { side: THREE.DoubleSide });
  M.glass = new THREE.MeshStandardMaterial({ map: img('fenetres.jpg', true, false), emissiveMap: img('fenetres_e.jpg', true, false), emissive: 0xffffff, emissiveIntensity: 2.2, roughness: 0.45, vertexColors: true }); M.glass.userData.m = 1; M.glass.userData.N = 6;
  M.glass.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;'); }; // la teinte par sommet module aussi la lumière : chaque fenêtre a sa couleur et sa force
  M.door = new THREE.MeshStandardMaterial({ map: img('portes.jpg', true, false), roughness: 0.9, vertexColors: true }); M.door.userData.m = 1;
  const leafT = img('feuilles.png', true, false);
  M.leaf = new THREE.MeshStandardMaterial({ color: 0xb4a894, map: leafT, alphaTest: 0.45, side: THREE.FrontSide, roughness: 1, vertexColors: true }); M.leaf.userData.m = 1; M.leaf.shadowSide = THREE.DoubleSide; M.leaf.alphaToCoverage = true;   // bords de feuilles adoucis par l'anticrénelage : moins de fourmillement au loin
  M.leaf.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float L = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); diffuseColor.rgb = mix(vec3(L), diffuseColor.rgb, 0.8); }')
    // à contre-jour les cartes de feuillage devenaient blanches : on écrase doucement leurs clairs
    .replace('#include <opaque_fragment>', DOUX); }; // feuillage moins saturé
  // objets détourés (planches IA de la piste B) : cartes à plat posées par le kit
  const obj = (name, f) => { const t = new THREE.TextureLoader(manager).load('assets/objets/' + f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; M[name] = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, vertexColors: true, color: 0xc4b8a4 }); M[name].userData.m = 1; M[name].shadowSide = THREE.DoubleSide; M[name].userData.cutout = true; M[name].onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', DOUX); }; };
  obj('vigne', 'vigne.png');
  M.lampGlass = new THREE.MeshStandardMaterial({ color: 0x3a2a14, emissive: 0xffc070, emissiveIntensity: 5, vertexColors: true }); M.lampGlass.userData.m = 1;
  const sky = img('ciel.jpg', true, false); sky.wrapS = sky.wrapT = THREE.MirroredRepeatWrapping; sky.anisotropy = 1; sky.generateMipmaps = false; sky.minFilter = THREE.LinearFilter;   // ciel peint, répété en miroir : il fait le tour de l'horizon sans couture
  const ex = { glow: glow(), puff: puff(), noise, leafTex: M.leaf.map, sky, pudSky };
  // ombres de contact peintes (bandes au pied des murs, ronds sous les objets) : ancrent tout au sol pour presque rien
  { const c = canvas(64, 64), x = c.getContext('2d'), g = x.createLinearGradient(0, 64, 0, 0); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(0.35, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    M.ao = new THREE.MeshBasicMaterial({ map: texOf(c, true, false), transparent: true, depthWrite: false, color: 0x0c0a10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); M.ao.userData.m = 1; }
  { const c = canvas(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(0.6, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    M.blob = new THREE.MeshBasicMaterial({ map: texOf(c, true, false), transparent: true, depthWrite: false, color: 0x0c0a10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); M.blob.userData.m = 1; ex.blobTex = M.blob.map; }
  return { M, ex };
}
