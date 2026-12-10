// Textures dessinées par le code : pavés, mur en pierre, ombre de contact, brume. Haute résolution, pas de gros pixels.
import * as THREE from 'three';

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// Pierres en rangées décalées. Renvoie { map, normalMap }. Se répète sans couture.
export function pierres({ taille = 1024, rangs = 14, largeur = [0.9, 1.7], joint = 5, rayon = 9, teintes, graine = 1, mousse = 0.25, relief = 2.2, feuilles = 0 }) {
  const R = rng(graine), S = taille, hR = S / rangs;
  const col = document.createElement('canvas'); col.width = col.height = S; const c = col.getContext('2d');
  const hau = document.createElement('canvas'); hau.width = hau.height = S; const h = hau.getContext('2d');
  c.fillStyle = '#1d1b1c'; c.fillRect(0, 0, S, S); h.fillStyle = '#000'; h.fillRect(0, 0, S, S);
  for (let r = 0; r < rangs; r++) {
    let x = -R() * hR * 1.5; const y = r * hR; const pierresRang = [];
    while (x < S) { const w = hR * (largeur[0] + R() * (largeur[1] - largeur[0])); pierresRang.push([x, w]); x += w; }
    const fin = x; // on étire le rang pour qu'il boucle exactement
    const k = S / (fin - pierresRang[0][0]); const x0 = pierresRang[0][0];
    for (const [px, pw] of pierresRang) {
      const t = teintes[Math.floor(R() * teintes.length)]; const v = 0.86 + R() * 0.28; const jy = (R() - 0.5) * 3;
      const fill = `rgb(${t[0] * v | 0},${t[1] * v | 0},${t[2] * v | 0})`; const ht = 150 + R() * 90 | 0;
      for (const dx of [0, S, -S]) {
        const X = (px - x0) * k + x0 + dx + joint / 2, Y = y + joint / 2 + jy, W = pw * k - joint, H = hR - joint;
        if (X > S || X + W < 0) continue;
        c.fillStyle = fill; rr(c, X, Y, W, H, rayon); c.fill();
        // lumière en haut à gauche, ombre en bas à droite (biseau)
        const g = c.createLinearGradient(X, Y, X + W * 0.4, Y + H); g.addColorStop(0, 'rgba(255,250,240,.16)'); g.addColorStop(0.35, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,10,.28)');
        c.fillStyle = g; rr(c, X, Y, W, H, rayon); c.fill();
        h.fillStyle = `rgb(${ht},${ht},${ht})`; rr(h, X, Y, W, H, rayon); h.fill();
        const g2 = h.createRadialGradient(X + W / 2, Y + H / 2, Math.min(W, H) * 0.2, X + W / 2, Y + H / 2, Math.max(W, H) * 0.75); g2.addColorStop(0, 'rgba(255,255,255,.25)'); g2.addColorStop(1, 'rgba(0,0,0,.45)');
        h.fillStyle = g2; rr(h, X, Y, W, H, rayon); h.fill();
      }
    }
  }
  // grain, taches, mousse dans les joints, feuilles mortes
  const id = c.getImageData(0, 0, S, S), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * 22; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  c.putImageData(id, 0, 0);
  for (let i = 0; i < 60; i++) { const x = R() * S, y = R() * S, r = 20 + R() * 90; const g = c.createRadialGradient(x, y, 0, x, y, r); const sombre = R() < 0.6; g.addColorStop(0, sombre ? 'rgba(10,10,16,.22)' : 'rgba(190,180,160,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; for (const dx of [0, S, -S]) for (const dy of [0, S, -S]) { c.save(); c.translate(dx, dy); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); } }
  for (let i = 0; i < 900 * mousse; i++) { const r = Math.floor(R() * rangs); const x = R() * S, y = r * hR + (R() - 0.5) * 6; c.fillStyle = `rgba(${70 + R() * 30 | 0},${78 + R() * 30 | 0},${48 + R() * 20 | 0},${0.25 + R() * 0.3})`; c.beginPath(); c.ellipse(x, y, 3 + R() * 9, 1.5 + R() * 3, 0, 0, 7); c.fill(); }
  for (let i = 0; i < feuilles; i++) { const x = R() * S, y = R() * S, a = R() * 7, s = 5 + R() * 6; const t = [[168, 84, 34], [196, 116, 44], [120, 58, 30], [150, 96, 50]][R() * 4 | 0]; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgb(${t})`; c.beginPath(); c.ellipse(0, 0, s, s * 0.5, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,20,10,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-s, 0); c.lineTo(s, 0); c.stroke(); c.restore(); }
  // normales depuis la carte de hauteur
  const hd = h.getImageData(0, 0, S, S).data; const nc = document.createElement('canvas'); nc.width = nc.height = S; const nx = nc.getContext('2d'); const nd = nx.createImageData(S, S);
  const H = (x, y) => hd[(((y + S) % S) * S + ((x + S) % S)) * 4] / 255;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * relief, dy = (H(x, y + 1) - H(x, y - 1)) * relief; const l = Math.hypot(dx, dy, 1), i = (y * S + x) * 4;
    nd.data[i] = (-dx / l * 0.5 + 0.5) * 255; nd.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; nd.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; nd.data[i + 3] = 255;
  }
  nx.putImageData(nd, 0, 0);
  const map = new THREE.CanvasTexture(col); map.colorSpace = THREE.SRGBColorSpace; const normalMap = new THREE.CanvasTexture(nc);
  for (const t of [map, normalMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  return { map, normalMap, canvas: col };
}

export function disqueDoux(taille = 128, couleur = '0,0,0', puissance = 1, expo = 1.6) {
  const cv = document.createElement('canvas'); cv.width = cv.height = taille; const c = cv.getContext('2d');
  const g = c.createRadialGradient(taille / 2, taille / 2, 0, taille / 2, taille / 2, taille / 2);
  for (let i = 0; i <= 10; i++) { const t = i / 10; g.addColorStop(t, `rgba(${couleur},${Math.pow(1 - t, expo) * puissance})`); }
  c.fillStyle = g; c.fillRect(0, 0, taille, taille); return new THREE.CanvasTexture(cv);
}

export function brume(graine = 3, L = 512, H = 128) {
  const R = rng(graine); const cv = document.createElement('canvas'); cv.width = L; cv.height = H; const c = cv.getContext('2d');
  for (let i = 0; i < 70; i++) { const x = R() * L, y = H * (0.35 + R() * 0.4), r = 30 + R() * 70; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // fondu sur les bords
  c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, L, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.2, 'rgba(0,0,0,1)'); g.addColorStop(0.8, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, L, H);
  return new THREE.CanvasTexture(cv);
}

export function feuille() {  // petite feuille morte, avec nervure
  const cv = document.createElement('canvas'); cv.width = 48; cv.height = 32; const c = cv.getContext('2d');
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(2, 16); c.quadraticCurveTo(16, -2, 44, 12); c.quadraticCurveTo(30, 34, 2, 16); c.fill();
  c.strokeStyle = 'rgba(90,60,40,1)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(3, 16); c.lineTo(42, 13); c.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
