// Textures dessinées par le code : pavés, terre battue, feuilles mortes, mur de pierre, bouquets de feuilles, halo.
import * as THREE from 'three';
import { rng, hash2, fbm, hex } from './outils.js';

const PIERRES = ['#5a5148', '#6b6258', '#786c61', '#857a6f', '#6a655f', '#75695a', '#63594f'].map(hex);
const TERRES = ['#5e4b33', '#6f5a3c', '#7d6645', '#8a7350', '#665138'].map(hex);
const FEUILLES = ['#c9552b', '#b85c1e', '#9a6a2a', '#8a3a1c', '#e08a2c', '#73391d'].map(hex);
const JOINT = hex('#2b2726');

function versTexture(c, repeat = false) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// Sol : rangs de pavés de largeurs variables, plaques de terre battue, feuilles mortes. ppu = pixels par unité de monde.
export function texSol({ w, h, ppu = 40, seed = 1, rang = 0.27, taille = [0.3, 0.58], terre = 0.56, feuilles = 900, amas = [], teinte = [1, 1, 1], x0 = 0, z0 = 0 }) {
  const W = Math.round(w * ppu), H = Math.round(h * ppu), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), img = x.createImageData(W, H), p = img.data, R = rng(seed);
  const set = (X, Y, col, k = 1) => { if (X < 0 || Y < 0 || X >= W || Y >= H) return; const o = (Y * W + X) * 4; p[o] = col[0] * k * teinte[0]; p[o + 1] = col[1] * k * teinte[1]; p[o + 2] = col[2] * k * teinte[2]; p[o + 3] = 255; };
  for (let i = 0; i < W * H; i++) { p[i * 4] = JOINT[0]; p[i * 4 + 1] = JOINT[1]; p[i * 4 + 2] = JOINT[2]; p[i * 4 + 3] = 255; }
  const rh = Math.round(rang * ppu);
  for (let r = 0, y0 = 0; y0 < H; r++, y0 += rh) {
    let X = -Math.floor(R() * taille[1] * ppu);
    while (X < W) {
      const sw = Math.round((taille[0] + R() * (taille[1] - taille[0])) * ppu), col = PIERRES[Math.floor(R() * PIERRES.length)], k0 = 0.9 + R() * 0.2;
      const usure = fbm((X + x0 * ppu) / ppu * 0.6, (y0 + z0 * ppu) / ppu * 0.6, seed + 5);
      for (let dy = 0; dy < rh - 1; dy++) for (let dx = 0; dx < sw - 1; dx++) {
        const coin = (dx === 0 || dx === sw - 2) && (dy === 0 || dy === rh - 2); if (coin) continue;
        let k = k0 * (0.94 + hash2(X + dx, y0 + dy, seed) * 0.12);
        if (dy === 0 || dx === 0) k *= 1.13; else if (dy === rh - 2 || dx === sw - 2) k *= 0.8;
        k *= 0.82 + usure * 0.36;
        set(X + dx, y0 + dy, col, k);
      }
      X += sw;
    }
  }
  // terre battue : elle recouvre les pavés par plaques
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const u = X / ppu + x0, v = Y / ppu + z0, n = fbm(u * 0.33, v * 0.33, seed + 11, 4) + (hash2(X, Y, seed + 3) - 0.5) * 0.05;
    if (n > terre) {
      const g = fbm(u * 3.1, v * 3.1, seed + 23, 3), col = TERRES[Math.min(TERRES.length - 1, Math.floor(g * TERRES.length * 1.15))];
      set(X, Y, col, 0.92 + hash2(X >> 1, Y >> 1, seed + 9) * 0.16);
    } else if (n > terre - 0.035) { const o = (Y * W + X) * 4; p[o] = p[o] * 0.8 + 22; p[o + 1] = p[o + 1] * 0.8 + 14; p[o + 2] = p[o + 2] * 0.8 + 6; }
  }
  // feuilles mortes : petites grappes de 2 à 4 pixels, plus denses près des amas (pieds de mur, vigne, arbres)
  for (let i = 0; i < feuilles; i++) {
    let X, Y;
    if (amas.length && R() < 0.7) { const a = amas[Math.floor(R() * amas.length)], an = R() * 6.283, d = Math.pow(R(), 0.7) * a[2]; X = Math.round((a[0] - x0 + Math.cos(an) * d * (a[3] ?? 1)) * ppu); Y = Math.round((a[1] - z0 + Math.sin(an) * d) * ppu); }
    else { X = Math.floor(R() * W); Y = Math.floor(R() * H); }
    const col = FEUILLES[Math.floor(R() * FEUILLES.length)], k = 0.85 + R() * 0.3, f = Math.floor(R() * 4);
    set(X, Y, col, k); set(X + 1, Y, col, k * 0.9); if (f > 0) set(X, Y + 1, col, k * 0.8); if (f > 1) set(X + 1, Y + 1, col, k * 1.05); if (f > 2) set(X + 2, Y, col, k * 0.75);
  }
  x.putImageData(img, 0, 0);
  return versTexture(c);
}

// Mur de pierre de taille (pour les gradins du fond), répétable.
export function texMur(seed = 3, ppu = 40) {
  const W = 8 * ppu, H = 4 * ppu, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), img = x.createImageData(W, H), p = img.data, R = rng(seed);
  for (let i = 0; i < W * H; i++) { p[i * 4] = JOINT[0]; p[i * 4 + 1] = JOINT[1]; p[i * 4 + 2] = JOINT[2]; p[i * 4 + 3] = 255; }
  const rh = Math.round(0.4 * ppu);
  for (let y0 = 0; y0 < H; y0 += rh) {
    let X = -Math.floor(R() * ppu);
    while (X < W) {
      const sw = Math.round((0.55 + R() * 0.5) * ppu), col = PIERRES[Math.floor(R() * PIERRES.length)], k0 = 0.8 + R() * 0.2;
      for (let dy = 0; dy < rh - 1; dy++) for (let dx = 0; dx < sw - 1; dx++) {
        const XX = ((X + dx) % W + W) % W; let k = k0 * (0.93 + hash2(XX, y0 + dy, seed) * 0.14);
        if (dy === 0 || dx === 0) k *= 1.12; else if (dy === rh - 2 || dx === sw - 2) k *= 0.78;
        k *= 0.8 + fbm(XX / ppu * 0.9, (y0 + dy) / ppu * 0.9, seed + 2) * 0.4;
        const o = ((y0 + dy) * W + XX) * 4; p[o] = col[0] * k; p[o + 1] = col[1] * k; p[o + 2] = col[2] * k * 1.03;
      }
      X += sw;
    }
  }
  x.putImageData(img, 0, 0);
  return versTexture(c, true);
}

// Bouquet de feuilles d'automne (pour la vigne, le lierre, les arbres). variante 0 = roux, 1 = ocre-brun.
export function texFeuillage(seed = 1, variante = 0, taille = 32, n = 22) {
  const c = document.createElement('canvas'); c.width = c.height = taille; const x = c.getContext('2d'), img = x.createImageData(taille, taille), p = img.data, R = rng(seed);
  const cols = (variante === 0 ? ['#c9552b', '#b85c1e', '#e08a2c', '#8a3a1c', '#9a4a22'] : variante === 1 ? ['#9a6a2a', '#b98a3a', '#7a5a2a', '#c9a04a', '#6b4a22'] : ['#6a3a22', '#8a3a1c', '#5a2f1e', '#9a4a22', '#73391d']).map(hex);
  const set = (X, Y, col, k) => { if (X < 0 || Y < 0 || X >= taille || Y >= taille) return; const o = (Y * taille + X) * 4; p[o] = Math.min(255, col[0] * k); p[o + 1] = Math.min(255, col[1] * k); p[o + 2] = Math.min(255, col[2] * k); p[o + 3] = 255; };
  for (let i = 0; i < n; i++) {
    const an = R() * 6.283, d = Math.sqrt(R()) * taille * 0.42, X = Math.round(taille / 2 + Math.cos(an) * d), Y = Math.round(taille / 2 + Math.sin(an) * d * 0.9);
    const col = cols[Math.floor(R() * cols.length)], k = 0.75 + R() * 0.45, s = 1 + Math.floor(R() * 2);
    for (let dy = -s; dy <= s; dy++) for (let dx = -s - 1; dx <= s + 1; dx++) { if (Math.abs(dx) + Math.abs(dy) * 1.4 > s + 1.2) continue; set(X + dx, Y + dy, col, k * (dy < 0 ? 1.12 : dy > 0 ? 0.82 : 1)); }
    set(X + s + 1, Y + 1, col, k * 0.55);
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.NearestFilter;
  return t;
}

// Halo d'un réverbère : disque doux, additif.
export function texHalo() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.45)'); g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
