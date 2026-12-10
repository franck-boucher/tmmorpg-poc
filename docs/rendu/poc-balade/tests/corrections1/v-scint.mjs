// Scintillement : caméra tournée de 0,03° par image, temps figé, 10 images ; part des pixels dont la luminance fait au moins deux allers-retours de plus de 20/255.
import { ouvrir, page, pause, f } from './lib.mjs';
const b = await ouvrir(), err = [];
for (const [nom, q] of [['place', 'x=0&z=3&lacet=0&tangage=9&zoom=18.5'], ['place sans trou ni fondu', 'x=0&z=3&lacet=0&tangage=9&zoom=18.5&camera.trou=0&camera.fonduPres=0'], ['vigne', 'x=5&z=18&lacet=0&tangage=9&zoom=18.5'], ['vigne sans trou ni fondu', 'x=5&z=18&lacet=0&tangage=9&zoom=18.5&camera.trou=0&camera.fonduPres=0'], ['ouverture', ''], ['face au soleil', 'x=0&z=5&lacet=111&tangage=8&zoom=20'], ['rue de l\'Est (trou dans une maison)', 'x=18&z=0&lacet=0&tangage=9&zoom=18.5']]) {
  const p = await page(b, `defaut=1&ui=0&t=12&` + q, err); await pause(700);
  const r = await p.evaluate(async (pas) => { const c = document.querySelector('#view canvas'), W = c.width, H = c.height, k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); const fr = [];
    for (let i = 0; i < 10; i++) { window.__orb.lacet += pas / 57.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, W, H).data, L = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) L[j] = (d[4 * j] * 54 + d[4 * j + 1] * 183 + d[4 * j + 2] * 19) >> 8; fr.push(L); }
    let fl = 0; for (let j = 0; j < W * H; j++) { let rev = 0, last = 0; for (let i = 1; i < 10; i++) { const dd = fr[i][j] - fr[i - 1][j]; if (Math.abs(dd) > 20) { if (last && Math.sign(dd) !== last) rev++; last = Math.sign(dd); } } if (rev >= 2) fl++; } return fl / (W * H) * 100; }, 0.03);
  console.log(nom.padEnd(40), f(r, 3) + ' %'); await p.close(); }
console.log(err.length ? err.join('\n') : 'console propre'); await b.close();
