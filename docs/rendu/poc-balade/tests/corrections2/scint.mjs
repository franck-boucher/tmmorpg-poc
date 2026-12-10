import { ouvrir, page, pause, etat, shot, f, CAP } from './lib.mjs';
const b = await ouvrir(), err = [];
// D. scintillement du décor : caméra qui tourne de 0,03° par image (temps figé), 10 images ; % de pixels dont la luminance fait des allers-retours > 20
for (const [nom, q] of [['place', 'x=0&z=3'], ['vigne', 'x=-3&z=13&lacet=-35&tangage=3&zoom=13'], ['face-soleil', 'x=0&z=5&lacet=111&tangage=8&zoom=20'], ['esplanade', 'x=4&z=-18&lacet=200&tangage=6&zoom=18']]) {
  for (const preset of (process.argv[2] || 'bas').split(',')) {
  const p = await page(b, `defaut=1&ui=0&t=12&preset=${preset.split('+')[0]}&${preset.split('+').slice(1).join('&')}&` + q, err); await pause(700);
  const r = await p.evaluate(async () => { const c = document.querySelector('#view canvas'), W = c.width, H = c.height, k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); const fr = [];
    for (let i = 0; i < 10; i++) { window.__orb.lacet += 0.03 / 57.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, W, H).data, L = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) L[j] = (d[4 * j] * 54 + d[4 * j + 1] * 183 + d[4 * j + 2] * 19) >> 8; fr.push(L); }
    let fl = 0, fort = 0; for (let j = 0; j < W * H; j++) { let rev = 0, last = 0, amp = 0; for (let i = 1; i < 10; i++) { const dd = fr[i][j] - fr[i - 1][j]; if (Math.abs(dd) > 20) { if (last && Math.sign(dd) !== last) rev++; last = Math.sign(dd); amp = Math.max(amp, Math.abs(dd)); } } if (rev >= 2) { fl++; if (amp > 50) fort++; } }
    return [fl / (W * H) * 100, fort / (W * H) * 100, W, H]; });
  console.log(`scintillement ${nom} (${preset}, ${r[2]}x${r[3]}) : ${f(r[0], 3)} % des pixels clignotent (>20), dont ${f(r[1], 3)} % fort (>50)`); await p.close(); } }
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
await b.close();
