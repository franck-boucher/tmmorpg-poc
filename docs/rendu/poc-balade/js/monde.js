// Ce que toutes les matières du décor savent du personnage (ajouté au tour 1 des corrections) :
//
// 1. LE TROU. Tout ce qui est entre la caméra et le personnage s'efface dans une ellipse autour de lui (tramage : pas de transparence,
//    donc pas de tri, pas de coût). La caméra n'a plus besoin de se rapprocher ni de passer en vue de dessus dans les rues.
//    Le sol n'est jamais troué (matières marquées « sol »).
//    TOUR 2 : le cône ne troue plus que les petits objets. Les maisons, le pressoir et les murs de pierre (« dur ») ne sont jamais troués.
// 1 bis. LA MAISON OÙ EST LA CAMÉRA, et toute maison traversée par la ligne caméra-personnage, s'efface en entier (il n'en reste que 30 cm de soubassement) : de l'intérieur on ne verrait que des poutres.
// 2. LE FONDU DE PRÈS. Tout ce qui est à moins de 2,6 m de la caméra s'efface (un réverbère ou un toit contre l'objectif ne barre plus l'écran).
// 3. L'OMBRE DU PERSONNAGE, calculée directement : le personnage est une carte plate tournée vers le soleil ; pour chaque point du décor
//    on regarde si le rayon vers le soleil traverse un pixel plein de cette carte. Plus besoin de redessiner toute la ville dans la carte
//    d'ombre à chaque pas : la carte d'ombre du décor n'est calculée qu'une fois (et quand le soleil change).
import * as THREE from 'three';

const U = v => ({ value: v });
export const UM = {
  uPersoV: U(new THREE.Vector3(0, 0, -10)),          // centre du trou (un peu au-dessus de la taille), dans le repère de la caméra
  uTrou: U(new THREE.Vector4(1, 0, 0, 1)),            // x : taille du trou (1 = normal), w : force 0..1
  uPres: U(1),
  uBoite: U([0, 1, 2, 3, 4].map(() => new THREE.Vector4())), uBoiteY: U([0, 1, 2, 3, 4].map(() => new THREE.Vector2())),   // les (au plus) cinq maisons où se trouve la caméra, ou traversées par la ligne de vue : numéro de la maison (x) ; pied, fondu 0..1                                       // fondu de près : 0 ou 1
  uOmMap: U(null), uOmPos: U(new THREE.Vector3()), uOmSun: U(new THREE.Vector3(0, 1, 0)),
  uOmA: U(new THREE.Vector4(0.03, 0, 0, 0)),          // mètres par pixel du dessin, ancrage x, ancrage y, actif
  uOmF: U(new THREE.Vector4()),                       // case de l'atlas (colonne, ligne depuis le bas), miroir, force
  uOmCell: U(new THREE.Vector2(1, 1)), uOmAtlas: U(new THREE.Vector2(1, 1)),
};

const DECL = `
varying vec3 vWm; varying float vDur;
uniform vec3 uPersoV, uOmPos, uOmSun; uniform vec4 uTrou, uOmA, uOmF; uniform float uPres; uniform vec4 uBoite[5]; uniform vec2 uBoiteY[5]; uniform sampler2D uOmMap; uniform vec2 uOmCell, uOmAtlas;
float ignM(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void trouPerso(){
  float a = 0.0;
#ifndef EST_SOL
  vec3 P = -vViewPosition; float pz = -P.z, cz = -uPersoV.z;
  a = uPres * (1.0 - smoothstep(0.9, 2.6, length(P)));
  for (int i = 0; i < 5; i++) if (uBoiteY[i].y > 0.0 && abs(vDur - uBoite[i].x) < 0.5 && vWm.y > uBoiteY[i].x + 0.3) a = max(a, uBoiteY[i].y);
#ifndef EST_DUR
  if (uTrou.w > 0.0 && pz < cz && pz > 0.0 && vDur < 0.5) {
    vec2 q = (P.xy / pz - uPersoV.xy / cz) * cz; float dz = cz - pz;
    // un cône pour les PETITS objets seulement (tonneaux, réverbères, vigne, arbres, balustrades) : serré près du personnage, un peu plus large devant.
    // Les maisons, le pressoir et les murs de terrasse ne sont jamais troués (tour 2 : il restait des cadres de fenêtres flottants).
    q /= uTrou.x * vec2(min(0.9 + 0.22 * dz, 2.2), q.y > 0.0 ? min(0.7 + 0.16 * dz, 2.0) : min(0.95 + 0.08 * dz, 1.5));
    a = max(a, uTrou.w * smoothstep(0.3, 1.1, dz) * (1.0 - smoothstep(0.6, 1.0, length(q))));
  }
#endif
#endif
  if (a > ignM(gl_FragCoord.xy) * 0.98 + 0.01) discard;
}
float alphaOm(vec2 c){ c = clamp(c, vec2(0.5), uOmCell - 0.5); if (uOmF.z > 0.5) c.x = uOmCell.x - c.x; return texture2D(uOmMap, (uOmF.xy * uOmCell + c) / uOmAtlas).a; }
float ombrePerso(vec3 W){
  if (uOmA.w < 0.5) return 1.0;
  float ls = length(uOmSun.xz); if (ls < 0.05) return 1.0;
  vec2 n = uOmSun.xz / ls; vec3 d = uOmPos - W;
  float t = dot(d.xz, n) / ls;
  if (t < 0.03 || t > 14.0) return 1.0;
  vec3 H = W + uOmSun * t - uOmPos;
  vec2 c = vec2(dot(H.xz, vec2(n.y, -n.x)), H.y) / uOmA.x + uOmA.yz;
  if (c.x < 1.0 || c.y < 1.0 || c.x > uOmCell.x - 1.0 || c.y > uOmCell.y - 1.0) return 1.0;
  float r = 0.45 + 0.5 * t;                                              // l'ombre s'adoucit en s'éloignant des pieds
  float al = alphaOm(c) * 0.36 + (alphaOm(c + vec2(r, 0.0)) + alphaOm(c - vec2(r, 0.0)) + alphaOm(c + vec2(0.0, r)) + alphaOm(c - vec2(0.0, r))) * 0.16;
  return 1.0 - uOmF.w * smoothstep(0.25, 0.75, al) * (1.0 - smoothstep(8.0, 14.0, t));
}
`;

// branche une matière du décor. o.sol : jamais trouée (pavés, dalles, terre).
export function brancher(mat, o = {}) {
  if (mat.userData.branche) return mat; mat.userData.branche = true;
  const avant = mat.onBeforeCompile, cle = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
  if (o.sol) { mat.defines = mat.defines || {}; mat.defines.EST_SOL = ''; }
  if (o.dur) { mat.defines = mat.defines || {}; mat.defines.EST_DUR = ''; }
  mat.onBeforeCompile = (sh, r) => {
    avant?.call(mat, sh, r);
    Object.assign(sh.uniforms, UM);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWm; varying float vDur; attribute float aDur;').replace('#include <project_vertex>', '#include <project_vertex>\nvWm = (modelMatrix * vec4(transformed, 1.0)).xyz; vDur = aDur;');
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + DECL).replace(/void\s+main\s*\(\s*\)\s*\{/, m => m + '\n  trouPerso();');
    const chunk = THREE.ShaderChunk.lights_fragment_begin, fin = 'vDirectionalShadowCoord[ i ] ) : 1.0;';
    if (chunk.includes(fin) && f.includes('#include <lights_fragment_begin>')) f = f.replace('#include <lights_fragment_begin>', chunk.replace(fin, fin + '\n\t\tdirectLight.color *= ombrePerso( vWm );'));
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => cle + '|monde' + (o.sol ? 's' : '') + (o.dur ? 'd' : '');
  mat.needsUpdate = true;
  return mat;
}
