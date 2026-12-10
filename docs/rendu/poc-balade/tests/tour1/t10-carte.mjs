// Carte du scintillement : pixels qui clignotent en rouge par-dessus l'image assombrie. Rotation de 0,03° par image, temps figé.
import { ouvrir, page, pause, f, CAP } from './lib.mjs'; import fs from 'node:fs';
const b = await ouvrir(), err = [];
for (const [nom, q, pas] of [['face-soleil', 'x=0&z=5&lacet=111&tangage=8&zoom=20', 0.03], ['place', 'x=0&z=3', 0.03], ['face-soleil-immobile', 'x=0&z=5&lacet=111&tangage=8&zoom=20', 0], ['vigne', 'x=-3&z=13&lacet=-35&tangage=3&zoom=13', 0.03]]) {
  const p = await page(b, `defaut=1&ui=0&t=12&` + q, err); await pause(700);
  const r = await p.evaluate(async (pas) => { const c = document.querySelector('#view canvas'), W = c.width, H = c.height, k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); const fr = []; let d;
    for (let i = 0; i < 10; i++) { window.__orb.lacet += pas / 57.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); x.drawImage(c, 0, 0); d = x.getImageData(0, 0, W, H); const L = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) L[j] = (d.data[4 * j] * 54 + d.data[4 * j + 1] * 183 + d.data[4 * j + 2] * 19) >> 8; fr.push(L); }
    let fl = 0; for (let j = 0; j < W * H; j++) { let rev = 0, last = 0; for (let i = 1; i < 10; i++) { const dd = fr[i][j] - fr[i - 1][j]; if (Math.abs(dd) > 20) { if (last && Math.sign(dd) !== last) rev++; last = Math.sign(dd); } } if (rev >= 2) { fl++; d.data[4 * j] = 255; d.data[4 * j + 1] = 0; d.data[4 * j + 2] = 0; } else { d.data[4 * j] >>= 1; d.data[4 * j + 1] >>= 1; d.data[4 * j + 2] >>= 1; } }
    x.putImageData(d, 0, 0); return [fl / (W * H) * 100, k.toDataURL('image/png').split(',')[1]]; }, pas);
  fs.writeFileSync(CAP + `10-carte-${nom}.png`, Buffer.from(r[1], 'base64')); console.log(nom, f(r[0], 3), '%'); await p.close(); }
await b.close();
