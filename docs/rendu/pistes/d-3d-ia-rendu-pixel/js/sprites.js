// Du modèle 3D au sprite pixel art : on photographie le modèle sous 8 directions avec la caméra du jeu,
// en 4 fois trop grand, puis le code réduit, éclaire par paliers, trace les contours et ramène à la palette.
// On obtient une planche de couleur et une planche de normales (pour que les réverbères éclairent le sprite).
import * as THREE from 'three';
import { plusProche } from './rendu.js';

const DEPTH_MAT = new THREE.ShaderMaterial({
  vertexShader: `#include <common>
    #include <skinning_pars_vertex>
    varying float vZ;
    void main(){
      #include <skinbase_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec4 mv = modelViewMatrix*vec4(transformed, 1.0); vZ = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying float vZ; void main(){ gl_FragColor = vec4(vec3(clamp((vZ - 16.0)/8.0, 0.0, 1.0)), 1.0); }`,
});

export function cuireSprites(renderer, geo, map, o) {
  const { ppu, pitch, cellW = 72, cellH = 104, pivotY = 12, Lview, ss = 4, dirs = 8, emissif = null, pose = null, images = 1, gain = 1, contour = true, objet = null } = o;
  const W = cellW * ss, H = cellH * ss;
  const rt = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const scene = new THREE.Scene();
  const brut = map.clone(); brut.colorSpace = THREE.NoColorSpace; brut.needsUpdate = true;
  const matA = new THREE.MeshBasicMaterial({ map: brut }), matN = new THREE.MeshNormalMaterial();
  const mesh = objet ?? new THREE.Mesh(geo, matA); const pivot = new THREE.Group(); pivot.add(mesh); scene.add(pivot);
  const poserMat = m => mesh.traverse(o => { if (o.isMesh) { o.material = m; o.frustumCulled = false; } });
  const cam = new THREE.OrthographicCamera(-cellW / 2 / ppu, cellW / 2 / ppu, cellH / 2 / ppu, -cellH / 2 / ppu, 1, 60);
  const f = new THREE.Vector3(0, -Math.sin(pitch), -Math.cos(pitch)), up = new THREE.Vector3(0, Math.cos(pitch), -Math.sin(pitch));
  const C = up.clone().multiplyScalar((cellH / 2 - pivotY) / ppu);
  cam.position.copy(C).addScaledVector(f, -20); cam.up.set(0, 1, 0); cam.lookAt(C);
  const oldRT = renderer.getRenderTarget(), oldCol = renderer.getClearColor(new THREE.Color()), oldA = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 0);
  const lire = mat => { poserMat(mat); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam); const b = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, b); return b; };
  const couleur = document.createElement('canvas'), normales = document.createElement('canvas');
  couleur.width = normales.width = cellW * dirs; couleur.height = normales.height = cellH * images;
  const cx = couleur.getContext('2d'), nx = normales.getContext('2d');
  const n = cellW * cellH;
  for (let im = 0; im < images; im++) for (let d = 0; d < dirs; d++) {
    pivot.rotation.set(0, d * Math.PI * 2 / dirs, 0);
    if (pose) pose(mesh, im, d);
    const A = lire(matA), N = lire(matN), Z = lire(DEPTH_MAT);
    const col = new Float32Array(n * 3), nor = new Float32Array(n * 3), dep = new Float32Array(n), alpha = new Uint8Array(n), emi = new Float32Array(n);
    for (let y = 0; y < cellH; y++) for (let x = 0; x < cellW; x++) {
      let r = 0, g = 0, b = 0, nxx = 0, nyy = 0, nzz = 0, cnt = 0, zmin = 1;
      for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
        const i = ((y * ss + sy) * W + x * ss + sx) * 4; if (A[i + 3] < 128) continue;
        r += A[i]; g += A[i + 1]; b += A[i + 2]; nxx += N[i] / 127.5 - 1; nyy += N[i + 1] / 127.5 - 1; nzz += N[i + 2] / 127.5 - 1; zmin = Math.min(zmin, Z[i] / 255); cnt++;
      }
      const k = (cellH - 1 - y) * cellW + x;   // readPixels part du bas
      if (cnt >= ss * ss * 0.42) {
        alpha[k] = 1; col[k * 3] = r / cnt; col[k * 3 + 1] = g / cnt; col[k * 3 + 2] = b / cnt;
        const l = Math.hypot(nxx, nyy, nzz) || 1; nor[k * 3] = nxx / l; nor[k * 3 + 1] = nyy / l; nor[k * 3 + 2] = nzz / l; dep[k] = zmin;
      }
    }
    // pixels orphelins retirés (grappes d'au moins 2 pixels)
    for (let y = 0; y < cellH; y++) for (let x = 0; x < cellW; x++) {
      const k = y * cellW + x; if (!alpha[k]) continue; let v = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < cellW && Y < cellH && alpha[Y * cellW + X]) v++; }
      if (v === 0) alpha[k] = 0;
    }
    // lissage par grappes : chaque pixel prend la moyenne de ses voisins de même matière (aplats nets, bords gardés)
    const lis = new Float32Array(n * 3);
    for (let y = 0; y < cellH; y++) for (let x = 0; x < cellW; x++) {
      const k = y * cellW + x; if (!alpha[k]) continue; let r = 0, g = 0, b = 0, w = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= cellW || Y >= cellH) continue; const j = Y * cellW + X; if (!alpha[j]) continue;
        const dc = Math.abs(col[j * 3] - col[k * 3]) + Math.abs(col[j * 3 + 1] - col[k * 3 + 1]) + Math.abs(col[j * 3 + 2] - col[k * 3 + 2]);
        if (dc > 54 || Math.abs(dep[j] - dep[k]) > 0.02) continue; const ww = dx === 0 && dy === 0 ? 2 : 1; r += col[j * 3] * ww; g += col[j * 3 + 1] * ww; b += col[j * 3 + 2] * ww; w += ww;
      }
      lis[k * 3] = r / w * gain; lis[k * 3 + 1] = g / w * gain; lis[k * 3 + 2] = b / w * gain;
    }
    const ic = cx.createImageData(cellW, cellH), inn = nx.createImageData(cellW, cellH);
    const ecrire = (k, r, g, b, e) => { const o4 = k * 4, p = plusProche(Math.min(255, r), Math.min(255, g), Math.min(255, b)); ic.data[o4] = p[0]; ic.data[o4 + 1] = p[1]; ic.data[o4 + 2] = p[2]; ic.data[o4 + 3] = 255;
      inn.data[o4] = (nor[k * 3] * 0.5 + 0.5) * 255; inn.data[o4 + 1] = (nor[k * 3 + 1] * 0.5 + 0.5) * 255; inn.data[o4 + 2] = (nor[k * 3 + 2] * 0.5 + 0.5) * 255; inn.data[o4 + 3] = 255 - Math.round(e * 200); };
    for (let y = 0; y < cellH; y++) for (let x = 0; x < cellW; x++) {
      const k = y * cellW + x;
      if (!alpha[k]) {
        // contour extérieur d'un pixel : encre sombre teintée par la matière voisine, plus légère côté lumière (haut, gauche)
        let v = -1, cote = 0;
        for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < cellW && Y < cellH && alpha[Y * cellW + X]) { v = Y * cellW + X; cote = (dy > 0 || dx > 0) ? 1 : 0; break; } }
        if (v < 0 || !contour) continue;
        const m = cote ? 0.34 : 0.2; nor[k * 3] = nor[v * 3]; nor[k * 3 + 1] = nor[v * 3 + 1]; nor[k * 3 + 2] = nor[v * 3 + 2];
        ecrire(k, lis[v * 3] * m + 10, lis[v * 3 + 1] * m + 8, lis[v * 3 + 2] * m + 14, 0); continue;
      }
      let r = lis[k * 3], g = lis[k * 3 + 1], b = lis[k * 3 + 2];
      const e = emissif ? emissif(col[k * 3] / 255, col[k * 3 + 1] / 255, col[k * 3 + 2] / 255) : 0;
      if (e < 0.5) {
        // lumière par paliers, dans le repère de la caméra (la même que celle de la scène)
        const nl = nor[k * 3] * Lview.x + nor[k * 3 + 1] * Lview.y + nor[k * 3 + 2] * Lview.z;
        const t = nl > 0.4 ? 1.16 : nl > -0.08 ? 0.96 : 0.72;
        { const m = (r + g + b) / 3; r = m + (r - m) * 1.14; g = m + (g - m) * 1.14; b = m + (b - m) * 1.14; }
        r *= t; g *= t; b *= t; if (t < 0.8) { r *= 0.94; b *= 1.06; }
        // ruptures de profondeur à l'intérieur de la silhouette (bras devant le torse, cape, bouclier)
        let creux = 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < cellW && Y < cellH && alpha[Y * cellW + X] && dep[k] - dep[Y * cellW + X] > 0.018) creux = 1; }
        if (creux) { r *= 0.58; g *= 0.56; b *= 0.66; }
      } else { r = col[k * 3]; g = col[k * 3 + 1]; b = col[k * 3 + 2]; }
      ecrire(k, r, g, b, e);
    }
    cx.putImageData(ic, d * cellW, im * cellH); nx.putImageData(inn, d * cellW, im * cellH);
  }
  renderer.setRenderTarget(oldRT); renderer.setClearColor(oldCol, oldA); rt.dispose(); matA.dispose(); matN.dispose(); brut.dispose();
  const tex = c => { const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
  const tc = tex(couleur); tc.colorSpace = THREE.SRGBColorSpace;
  return { couleur, normales, texCouleur: tc, texNormales: tex(normales), cellW, cellH, pivotY, dirs, images };
}

// Matériau des sprites : 1 pixel de sprite = 1 pixel d'art à l'écran, calé sur la grille de pixels (aucun pixel déformé).
// La profondeur reste celle d'un panneau vertical posé dans le monde, pour passer correctement derrière les murs.
const MAXL = 6;
export function materiauSprite(sheet, ctx) {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: sheet.texCouleur }, nmap: { value: sheet.texNormales }, uRes: ctx.uRes, uCell: { value: new THREE.Vector2(sheet.cellW, sheet.cellH) }, uPivot: { value: new THREE.Vector2(sheet.cellW / 2, sheet.pivotY) },
      uPpuV: ctx.uPpuV, uFrame: { value: new THREE.Vector2(0, 0) }, uSheet: { value: new THREE.Vector2(sheet.dirs, sheet.images) }, uAmb: ctx.uAmb, uLPos: ctx.uLPos, uLCol: ctx.uLCol, uFlip: { value: 1 }, uEmi: { value: 3.0 },
    },
    vertexShader: `uniform vec2 uRes, uCell, uPivot, uFrame, uSheet; uniform float uPpuV, uFlip; varying vec2 vUv; varying vec3 vW;
      void main(){
        vec4 ancre = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec4 a = projectionMatrix * viewMatrix * ancre;
        vec2 p = floor((a.xy/a.w*0.5 + 0.5)*uRes + 0.5);
        vec2 off = position.xy*uCell - uPivot;
        vec4 w = ancre + vec4(0.0, max(off.y, 0.0)/uPpuV, 0.0, 0.0); vW = w.xyz;
        vec4 c = projectionMatrix * viewMatrix * w;
        vec2 ndc = (p + off)/uRes*2.0 - 1.0;
        gl_Position = vec4(ndc*c.w, c.z - 0.002*c.w, c.w);
        float u = uFlip > 0.0 ? position.x : 1.0 - position.x;
        vUv = vec2((uFrame.x + u)/uSheet.x, 1.0 - (uFrame.y + 1.0 - position.y)/uSheet.y);
      }`,
    fragmentShader: `uniform sampler2D map, nmap; uniform vec3 uAmb; uniform vec3 uLPos[${MAXL}]; uniform vec3 uLCol[${MAXL}]; uniform float uFlip, uEmi; varying vec2 vUv; varying vec3 vW;
      void main(){
        vec4 t = texture2D(map, vUv); if (t.a < 0.5) discard;
        vec4 nn = texture2D(nmap, vUv); vec3 n = normalize(nn.xyz*2.0 - 1.0); n.x *= uFlip; float e = 1.0 - nn.a;
        vec3 col = t.rgb * uAmb;
        for (int i = 0; i < ${MAXL}; i++) {
          vec3 L = uLPos[i] - vW; float d = length(L); vec3 lv = normalize((viewMatrix * vec4(L, 0.0)).xyz);
          float nl = dot(n, lv); float band = nl > 0.35 ? 1.0 : nl > -0.1 ? 0.55 : 0.18;
          col += t.rgb * uLCol[i] * band / (1.0 + d*d) * smoothstep(7.0, 3.0, d);
        }
        col += t.rgb * e * uEmi;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}
export const QUAD = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0);
