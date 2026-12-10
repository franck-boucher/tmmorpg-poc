// Effet d'un réglage : différence moyenne (sur 255) et % de pixels changés (>8) entre deux valeurs, vue de la place.
import { ouvrir, page, pause, shot, CAP } from './lib.mjs'; import fs from 'node:fs';
const b = await ouvrir(), V = 'defaut=1&ui=0&t=12&x=0&z=5&lacet=0&tangage=10&zoom=20';
const img = async (q, nom) => { const p = await page(b, V + '&' + q); await pause(600); const s = await p.screenshot({ path: nom ? CAP + nom : undefined, encoding: 'base64' }); await p.close(); return s; };
const d = await b.newPage();
const diff = (a, c) => d.evaluate(async (a, c) => { const L = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const k = document.createElement('canvas'); k.width = 800; k.height = 450; const x = k.getContext('2d'); x.drawImage(im, 0, 0, 800, 450); return x.getImageData(0, 0, 800, 450).data; };
  const A = await L(a), C = await L(c); let s = 0, n = 0; for (let i = 0; i < A.length; i += 4) { const e = (Math.abs(A[i] - C[i]) + Math.abs(A[i + 1] - C[i + 1]) + Math.abs(A[i + 2] - C[i + 2])) / 3; s += e; if (e > 8) n++; } return [s / (A.length / 4), 100 * n / (A.length / 4)]; }, a, c);
for (const [nom, k, v0, v1] of [['doré', 'teinte.dore', 0, 1], ['pivot du contraste', 'image.pivot', 0.25, 0.6], ['contraste', 'image.contraste', 0, 1.6], ['bloom force', 'bloom.force', 0, 3], ['bloom seuil', 'bloom.seuil', 0.3, 3], ['fenêtres (jour)', 'soleil.fenetres', 0, 6]]) {
  const A = await img(`${k}=${v0}`, nom === 'doré' ? 'dore-0.png' : null), C = await img(`${k}=${v1}`, nom === 'doré' ? 'dore-1.png' : null), r = await diff(A, C);
  console.log(`${nom} de ${v0} à ${v1} : différence moyenne ${r[0].toFixed(1)} / 255, ${r[1].toFixed(1)} % des pixels changent`); }
await b.close();
