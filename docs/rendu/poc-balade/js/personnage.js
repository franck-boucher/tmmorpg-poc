// Un personnage en pixel art : un panneau face à la caméra, éclairé par les lumières de la scène.
//
// INTERFACE (ce qu'il faut livrer pour un personnage) : un atlas PNG + un JSON, voir assets/personnage/gardien-m2.json
//   atlas, normales          : deux images de même taille (couleur, relief). emissif (masque de lumière) est facultatif.
//   cellule [l, h]           : taille d'une case en pixels ; colonnes, lignes : nombre de cases
//   ancrage [x, y]           : le point posé au sol (entre les pieds), en pixels depuis le coin bas-gauche de la case
//   hauteurPx, hauteurM      : hauteur du dessin en pixels et taille voulue en mètres (1,7 m : une porte fait 1,92 m)
//   directions               : les 8 noms, dans l'ordre S, SE, E, NE, N, NO, O, SO.
//                              S = le personnage regarde la caméra, E = il regarde vers la droite de l'écran, N = on le voit de dos.
//   eclat (facultatif)       : correction de luminosité propre à ce jeu d'images (m1 est peint plus sombre que m2)
//   animations.attente       : { ips: images par seconde, images: { "<direction>": { ligne, debut, n } } }
//   animations.marche        : { metresParCycle: distance parcourue pendant un cycle complet (les deux pas), images: { ... } }
//                              ligne = ligne de l'atlas (0 en haut), debut = première colonne, n = nombre d'images.
//                              Une direction absente est remplacée par la plus proche, en miroir si besoin (O <-> E, SO <-> SE, NO <-> NE).
//
// PLUSIEURS JEUX D'IMAGES : le personnage peut porter plusieurs atlas (ici les deux méthodes de fabrication, m1 et m2) et en changer
// à la volée avec changer(nom).
//
// MARCHE SANS GLISSEMENT : l'animation n'avance pas avec le temps mais avec la distance réellement parcourue. Un cycle = metresParCycle.
// Il n'y a pas d'animation de course : en course, la même marche est jouée avec une foulée plus longue (réglage « foulée en course »),
// donc les pieds glissent un peu.
//
// La direction affichée dépend de l'angle entre le regard du personnage et la caméra, quantifié en 8 (avec un peu d'hystérésis).
//
// CALAGE AU PIXEL (le problème de la caméra mobile), cinq modes au choix dans le panneau :
//   'adaptatif' (défaut) : le filtrage de 'lisse', plus deux aimants. La taille se cale sur un nombre entier de pixels d'écran quand elle
//               en est proche (à 7 % près, sans saut), et le pied se cale sur un pixel entier quand l'image du personnage ne bouge plus
//               à l'écran. Résultat : aussi net que la finale à l'arrêt et pendant une marche suivie par la caméra, fluide dès que ça bouge.
//   'lisse'   : taille libre (vraie perspective), pixels nets à toute échelle grâce à un filtrage « net aux bords » : chaque pixel du
//               dessin reste un carré franc, seule la frontière entre deux pixels est lissée sur un pixel d'écran. Aucun saut, aucun tremblement.
//   'paliers' : comme 'lisse', mais la taille saute par paliers entiers (1 pixel du dessin = 1, 2, 3... pixels d'écran).
//   'entier'  : la méthode de la finale rendue dynamique : paliers entiers + pied calé sur un pixel entier d'écran, sans aucun lissage.
//   'libre'   : rien du tout (plus proche voisin, taille libre). C'est le témoin : les pixels du dessin deviennent inégaux et fourmillent.
import * as THREE from 'three';

export const DIRECTIONS = ['S', 'SE', 'E', 'NE', 'N', 'NO', 'O', 'SO'];

// pour chaque animation : table [direction] -> { ligne, miroir }, en bouchant les directions absentes
function tableDirections(images) {
  const t = [];
  for (let i = 0; i < 8; i++) {
    let best = null;
    for (let dist = 0; dist <= 4 && !best; dist++) for (const j of dist === 0 ? [i] : [(i + 8 - dist) % 8, (i + dist) % 8]) {
      if (best) break;
      const direct = images[DIRECTIONS[j]], mir = images[DIRECTIONS[(8 - j) % 8]];
      if (direct !== undefined) best = { ...direct, miroir: false }; else if (mir !== undefined) best = { ...mir, miroir: true };
    }
    t.push(best || { ligne: 0, debut: 0, n: 1, miroir: false });
  }
  return t;
}

// charge un ou plusieurs jeux d'images : { nom: url du JSON }. Rend { nom: { def, map, nm, em } }
export async function chargerPersonnage(urls, manager) {
  const L = new THREE.TextureLoader(manager), noir = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); noir.needsUpdate = true;
  const tex = (f, srgb) => { const t = L.load(f); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; };
  const jeux = {};
  for (const nom in urls) { const url = urls[nom], def = await (await fetch(url)).json(), base = url.replace(/[^/]*$/, ''); jeux[nom] = { def, map: tex(base + def.atlas, true), nm: tex(base + def.normales, false), em: def.emissif ? tex(base + def.emissif, true) : noir }; }
  return jeux;
}

export class Personnage {
  constructor(jeux, scene, blobMat, depart) {
    this.jeux = jeux; this.pos = new THREE.Vector3(); this.regard = 0; this.vitesse = 0; this.course = false; this.anim = 'attente'; this.phase = 0; this.dir = 0; this.K = 1; this.image = 0; this.info = {};
    for (const nom in jeux) { const j = jeux[nom]; j.tables = {}; for (const n in j.def.animations) j.tables[n] = tableDirections(j.def.animations[n].images);
      j.cmap = j.map.clone(); j.cmap.magFilter = j.cmap.minFilter = THREE.NearestFilter; j.cmap.wrapS = THREE.RepeatWrapping; j.cmap.needsUpdate = true; }
    const { map, nm, em } = jeux[depart in jeux ? depart : Object.keys(jeux)[0]];
    const U = this.U = { uCell: { value: new THREE.Vector2(1, 1) }, uAtlas: { value: new THREE.Vector2(1, 1) }, uFrame: { value: new THREE.Vector2() }, uMirror: { value: 0 }, uSharp: { value: 1 }, uLit: { value: 1 }, uOutline: { value: 0 },
      uSunTint: { value: 0.4 }, uCool: { value: new THREE.Color(0.96, 1.0, 1.06) }, uRim: { value: new THREE.Color(1.0, 0.8, 0.52) }, uRimK: { value: 0.3 }, uRimDir: { value: new THREE.Vector2(1, 0.6) }, uFlat: { value: 0.75 }, uMin: { value: 0.16 }, uDroite: { value: new THREE.Matrix4() } };
    const mat = this.mat = new THREE.MeshStandardMaterial({ map, normalMap: nm, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 2.4, side: THREE.DoubleSide, roughness: 0.9, color: new THREE.Color(0xffffff).multiplyScalar(0.9) });
    mat.normalScale.set(0.3, 0.3);
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U);
      const C = THREE.ShaderChunk;
      // profondeur : celle d'un panneau bien vertical posé sur les pieds. Le dessin peut pencher vers la caméra sans jamais entrer dans le mur derrière lui.
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uDroite; varying vec2 vZW;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 pd = projectionMatrix * viewMatrix * uDroite * vec4(position, 1.0); vZW = pd.zw; }');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uCell, uAtlas, uFrame, uRimDir; uniform float uMirror, uSharp, uLit, uOutline, uSunTint, uFlat, uMin, uRimK; uniform vec3 uCool, uRim; varying vec2 vZW;')
        .replace(/void\s+main\s*\(\s*\)\s*\{/, m => m + '\n  gl_FragDepth = 0.5 * vZW.x / vZW.y + 0.5;')
        // lecture de l'atlas : coordonnées en pixels du dessin, miroir, puis filtrage « net aux bords »
        .replace('#include <map_fragment>', `
          vec2 cp = vMapUv * uCell; if (uMirror > 0.5) cp.x = uCell.x - cp.x;
          vec2 seam = floor(cp + 0.5), fw = max(fwidth(cp), vec2(1e-5));
          vec2 sp = uSharp > 0.5 ? seam + clamp((cp - seam) / fw, -0.5, 0.5) : floor(cp) + 0.5;
          sp = clamp(sp, vec2(0.5), uCell - 0.5);
          vec2 tp = 1.0 / uAtlas, sUv = (uFrame * uCell + sp) * tp;
          vec4 sampledDiffuseColor = texture2D(map, sUv);
          if (sampledDiffuseColor.a < 0.5) {
            float an = max(max(texture2D(map, sUv + vec2(tp.x, 0.0)).a, texture2D(map, sUv - vec2(tp.x, 0.0)).a), max(texture2D(map, sUv + vec2(0.0, tp.y)).a, texture2D(map, sUv - vec2(0.0, tp.y)).a));
            if (uOutline < 0.5 || an < 0.5) discard;
            sampledDiffuseColor = vec4(0.012, 0.012, 0.02, 1.0);                       // contour renforcé : un pixel sombre autour de la silhouette
          }
          sampledDiffuseColor.rgb /= max(sampledDiffuseColor.a, 0.5);                  // bord lissé : on retire le noir qui bave du transparent
          diffuseColor *= vec4(sampledDiffuseColor.rgb, 1.0);`)
        .replace('#include <normal_fragment_maps>', C.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN = texture2D( normalMap, sUv ).xyz * 2.0 - 1.0; if (uMirror > 0.5) mapN.x = -mapN.x;'))
        .replace('#include <emissivemap_fragment>', C.emissivemap_fragment.replace('texture2D( emissiveMap, vEmissiveMapUv )', 'texture2D( emissiveMap, sUv )'))
        // lumière : on garde la force du soleil (ombres, modelé) mais seulement une part de sa teinte ; liseré chaud du côté du soleil.
        // uLit = 0 : la planche telle quelle, sans éclairage (pour comparer).
        .replace('#include <opaque_fragment>', `{ vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;      // pas de reflet spéculaire : il délavait les contours sombres
          float L = dot(lit, vec3(0.2126, 0.7152, 0.0722)), aL = max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.03);
          lit = mix(diffuseColor.rgb * min(L / aL, 6.0) * uCool, lit, uSunTint);
          lit = max(lit, diffuseColor.rgb * uMin);                                    // jamais une silhouette noire, même la nuit loin des lanternes
          // liseré chaud du côté du soleil : sur les pixels du bord tourné vers lui, mais pas sur le trait de contour (il doit rester sombre)
          { vec2 rd = uRimDir * vec2(uMirror > 0.5 ? -1.0 : 1.0, 1.0) * tp; float aS = min(texture2D(map, sUv + rd).a, texture2D(map, sUv + 2.0 * rd).a);
            lit += uRim * uRimK * (1.0 - aS) * smoothstep(0.015, 0.09, aL) * (0.35 + aL); }
          outgoingLight = mix(diffuseColor.rgb * uFlat, lit, uLit) + totalEmissiveRadiance; }
          #include <opaque_fragment>`);
    };
    // le panneau : une case de l'atlas, en pixels du dessin, origine sur l'ancrage (le point posé au sol)
    const geo = this.geo = new THREE.PlaneGeometry(1, 1);
    this.mesh = new THREE.Mesh(geo, mat); this.mesh.frustumCulled = false; scene.add(this.mesh);
    // silhouette en transparence quand un objet proche cache le personnage (même panneau, dessiné seulement là où il est derrière quelque chose)
    this.fantome = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthFunc: THREE.GreaterDepth, side: THREE.DoubleSide,
      uniforms: { map: { value: map }, uCell: U.uCell, uAtlas: U.uAtlas, uFrame: U.uFrame, uMirror: U.uMirror, uDroite: U.uDroite, uOp: { value: 0.35 } },
      vertexShader: `uniform mat4 uDroite; varying vec2 vUv, vZW; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); vec4 pd = projectionMatrix * viewMatrix * uDroite * vec4(position, 1.0); vZW = pd.zw; }`,
      fragmentShader: `uniform sampler2D map; uniform vec2 uCell, uAtlas, uFrame; uniform float uMirror, uOp; varying vec2 vUv, vZW;
        void main(){ vec2 cp = vUv * uCell; if (uMirror > 0.5) cp.x = uCell.x - cp.x; vec4 t = texture2D(map, (uFrame * uCell + floor(cp) + 0.5) / uAtlas); if (t.a < 0.5) discard;
          gl_FragDepth = 0.5 * vZW.x / vZW.y + 0.5 - 2e-5; float l = dot(t.rgb, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4(mix(t.rgb, vec3(l), 0.35) * 0.8, uOp); }` }));
    this.fantome.frustumCulled = false; this.fantome.renderOrder = 6; scene.add(this.fantome);
    // au sol : une ombre douce large + une ombre de contact serrée sous les pieds
    const soft = blobMat.clone(); soft.opacity = 0.7; soft.color.set(0x050408); const hard = blobMat.clone(); hard.opacity = 1; hard.color.set(0x020203);
    this.ombre = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.8), soft); this.ombre.rotation.x = -Math.PI / 2; this.ombre.renderOrder = 2; scene.add(this.ombre);
    this.contact = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.34), hard); this.contact.rotation.x = -Math.PI / 2; this.contact.renderOrder = 3; scene.add(this.contact);
    this._v = new THREE.Vector3(); this._r = new THREE.Vector3(); this._u = new THREE.Vector3(); this._f = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(0, 0, 0, 'YXZ'); this._m = new THREE.Matrix4(); this._s = new THREE.Vector3();
    this.changer(depart in jeux ? depart : Object.keys(jeux)[0]);
  }
  // change de jeu d'images (m1 <-> m2) : textures, taille de case, ancrage
  changer(nom) {
    if (!(nom in this.jeux) || nom === this.jeu) return false;
    const j = this.jeux[nom], def = j.def, [cw, ch] = def.cellule, [ax, ay] = def.ancrage; this.jeu = nom; this.def = def; this.tables = j.tables; this.cmap = j.cmap;
    this.mat.map = j.map; this.mat.normalMap = j.nm; this.mat.emissiveMap = j.em; this.fantome.material.uniforms.map.value = j.map; this.map = j.map;
    this.U.uCell.value.set(cw, ch); this.U.uAtlas.value.set(cw * def.colonnes, ch * def.lignes);
    const geo = new THREE.PlaneGeometry(cw, ch); geo.translate(cw / 2 - ax, ch / 2 - ay, 0); this.geo.dispose(); this.geo = this.mesh.geometry = this.fantome.geometry = geo; this._lig = -1;
    return true;
  }
  // direction à afficher (0..7) : angle entre le regard du personnage et la caméra, quantifié en 8, avec hystérésis
  _direction(lacetCamera) {
    const T = Math.PI * 2, rel = (((this.regard - lacetCamera) % T) + T) % T, centre = this.dir * Math.PI / 4;
    let ecart = Math.abs(rel - centre); ecart = Math.min(ecart, T - ecart);
    if (ecart > Math.PI / 8 + 0.09) this.dir = Math.round(rel / (Math.PI / 4)) % 8;
    return this.dir;
  }
  // à appeler une fois par image, après avoir placé la caméra. hPx = hauteur du rendu en pixels réels ; o = réglages du personnage
  maj(dt, camera, lacetCamera, hPx, wPx, soleil, o) {
    const def = this.def, A = def.animations[this.anim], d = this._direction(lacetCamera), e = this.tables[this.anim][d], va = o.animVitesse ?? 1;
    // animation : la marche avance avec la distance parcourue (les pieds ne glissent pas), l'attente avec le temps.
    // this.phase = position dans le cycle, de 0 à 1 : elle se garde quand la direction change, même si le nombre d'images change.
    if (A.metresParCycle) this.phase += dt * this.vitesse / (A.metresParCycle * o.taille * (this.course ? (o.fouleeCourse ?? 1) : 1)) * va; else this.phase += dt * A.ips / e.n * va;
    this.phase -= Math.floor(this.phase);
    const i = e.debut + Math.min(e.n - 1, Math.floor(this.phase * e.n)), ligneBas = def.lignes - 1 - e.ligne;
    const change = i !== this.image || e.miroir !== this._mir || e.ligne !== this._lig; this.image = i; this._mir = e.miroir; this._lig = e.ligne;
    this.U.uFrame.value.set(i, ligneBas); this.U.uMirror.value = e.miroir ? 1 : 0;
    // taille et position
    const mode = o.calage, mpp = def.hauteurM * o.taille / def.hauteurPx;           // mètres par pixel du dessin
    camera.matrixWorld.extractBasis(this._r, this._u, this._f);
    const base = this._v.copy(this.pos); base.y += 0.02;
    const full = camera.view ? camera.view.fullHeight / camera.view.height : 1, f = (hPx * full / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    const depth = -base.clone().applyMatrix4(camera.matrixWorldInverse).z, s = f * mpp / depth;   // pixels d'écran par pixel du dessin, en vraie perspective
    let ps = mpp, calX = 0, calY = 0;
    if (mode === 'entier' || mode === 'paliers') {
      if (Math.abs(s - this.K) > 0.62) this.K = Math.max(1, Math.round(s));             // palier entier, avec hystérésis (pas de va-et-vient au seuil)
      ps = this.K * depth / f;
      if (mode === 'entier') { const n = base.clone().project(camera), sx = (n.x * 0.5 + 0.5) * wPx, sy = (n.y * 0.5 + 0.5) * hPx; calX = Math.round(sx) - sx; calY = Math.round(sy) - sy; base.addScaledVector(this._r, calX * depth / f).addScaledVector(this._u, calY * depth / f); }
    } else if (mode === 'adaptatif') {
      // taille aimantée : à moins de 7 % d'une taille entière on prend la taille entière (fondu jusqu'à 14 %), sans jamais sauter
      const Kn = Math.max(1, Math.round(s)), ec = Math.abs(s - Kn) / Kn, aim = 1 - THREE.MathUtils.smoothstep(ec, 0.07, 0.14), sA0 = s + (Kn - s) * aim;
      // la taille affichée ne change jamais de plus de 1,4 fois sa valeur par seconde (2,3 % par image) : l'aimant amplifiait jusqu'à 4 fois les variations de distance
      const sA = dt > 0 && this._sA ? Math.min(Math.max(sA0, this._sA * Math.exp(-1.4 * dt)), this._sA * Math.exp(1.4 * dt)) : sA0; ps = sA * depth / f; this.K = sA;
      // pied calé sur un pixel entier seulement quand l'image du personnage est immobile à l'écran (au repos, ou quand la caméra le suit
      // à vitesse constante) ; dès que ça bouge, le calage se relâche en douceur : net à l'arrêt, fluide en mouvement
      const n = base.clone().project(camera), sx = (n.x * 0.5 + 0.5) * wPx, sy = (n.y * 0.5 + 0.5) * hPx, v = this._sx === undefined ? 9 : Math.hypot(sx - this._sx, sy - this._sy) + Math.abs(sA - this._sA) * 40;
      this._sx = sx; this._sy = sy; this._sA = sA; const but = v < 0.05 && aim > 0.999 ? 1 : 0; this._w = dt > 0 ? (this._w || 0) + (but - (this._w || 0)) * (1 - Math.exp(-dt * (but ? 9 : 30))) : but;
      calX = (Math.round(sx) - sx) * this._w; calY = (Math.round(sy) - sy) * this._w; base.addScaledVector(this._r, calX * depth / f).addScaledVector(this._u, calY * depth / f);
    } else this.K = s;
    this.U.uSharp.value = mode === 'lisse' || mode === 'paliers' || mode === 'adaptatif' ? 1 : 0;
    this.U.uLit.value = o.eclairage; this.U.uMin.value = o.lumiereMin ?? 0.2; this.U.uOutline.value = o.contour ? 1 : 0;
    this.U.uSunTint.value = o.teinteSoleil ?? 0.4; const lum = (o.luminosite ?? 0.9) * (def.eclat ?? 1); this.mat.color.setScalar(lum); this.U.uFlat.value = 0.85 * lum;
    // le panneau fait face à la caméra, mais ne penche jamais de plus de `penche` degrés : en vue plongeante il reste debout
    // (un peu raccourci, comme un vrai objet vu de haut) au lieu de se coucher sur le sol
    const lac = Math.atan2(this._f.x, this._f.z), tgc = Math.asin(THREE.MathUtils.clamp(this._f.y, -1, 1)), pen = Math.min(tgc, THREE.MathUtils.degToRad(o.penche ?? 22));
    this._q.setFromEuler(this._e.set(-pen, lac, 0));
    this.mesh.position.copy(base); this.mesh.scale.setScalar(ps); this.mesh.quaternion.copy(this._q);
    this.fantome.position.copy(base); this.fantome.scale.setScalar(ps); this.fantome.quaternion.copy(this._q); this.fantome.visible = (o.fantome ?? 0.35) > 0.01; this.fantome.material.uniforms.uOp.value = o.fantome ?? 0.35;
    this.U.uDroite.value.compose(base, this._q.clone().setFromEuler(this._e.set(0, lac, 0)), this._s.set(ps, ps * Math.cos(pen), ps));
    // côté du soleil dans le plan du dessin (pour le liseré chaud)
    { const rx = soleil.x * Math.cos(lac) - soleil.z * Math.sin(lac), l = Math.hypot(rx, soleil.y) || 1, kk = Math.min(1, Math.hypot(rx, soleil.y) * 1.6); this.U.uRimDir.value.set(rx / l * kk, soleil.y / l * kk); this.U.uRimK.value = o.lisere ?? 0.3; }
    this.mpp = mpp; this.caseAtlas = [i, ligneBas, e.miroir ? 1 : 0];
    this.ombre.position.set(this.pos.x, this.pos.y + 0.03, this.pos.z); this.contact.position.set(this.pos.x, this.pos.y + 0.035, this.pos.z);
    this.ombre.scale.setScalar(o.taille); this.contact.scale.setScalar(o.taille);
    // normales du panneau penchées vers le soleil : le personnage prend le modelé de la lumière du décor
    const wn = this._f.clone().setY(0).normalize().multiplyScalar(0.6).addScaledVector(soleil, 0.5); wn.y += 0.15; wn.normalize().applyQuaternion(this._q.setFromEuler(this._e.set(-pen, lac, 0)).invert());
    const na = this.geo.attributes.normal; for (let k = 0; k < na.count; k++) na.setXYZ(k, wn.x, wn.y, wn.z); na.needsUpdate = true;
    this.info = { direction: DIRECTIONS[d], miroir: e.miroir, echelle: s, palier: this.K, image: i - e.debut, n: e.n, jeu: this.jeu, affiche: ps * f / depth, calX, calY };
    return change;
  }
}
