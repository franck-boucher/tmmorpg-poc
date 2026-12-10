import { ouvrir, page, pause, f } from './lib.mjs';
const b = await ouvrir(), err = [];
for (const [nom, extra, pasV] of [['défaut', ''], ['sans occlusion', '&qualite.occlusion=0'], ['sans rayons', '&brume.rayons=0'], ['sans bloom', '&bloom.force=0'], ['sans MSAA', '&qualite.anticrenelage=0'], ['sans ombres', '&ombres.actives=0'], ['sans brume', '&brume.densite=0&brume.lointain=0'], ['sans grain', '&image.grain=0'], ['sans lanternes', '&qualite.lampes=0'], ['pas de 0.3°', '', 0.3], ['pas de 0.005°', '', 0.005]]) {
  const p = await page(b, `defaut=1&ui=0&t=12&x=0&z=5&lacet=111&tangage=8&zoom=20` + extra, err); await pause(700);
  const r = await p.evaluate(async (pas) => { const c = document.querySelector('#view canvas'), W = c.width, H = c.height, k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); const fr = [];
    for (let i = 0; i < 10; i++) { window.__orb.lacet += pas / 57.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, W, H).data, L = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) L[j] = (d[4 * j] * 54 + d[4 * j + 1] * 183 + d[4 * j + 2] * 19) >> 8; fr.push(L); }
    let fl = 0; for (let j = 0; j < W * H; j++) { let rev = 0, last = 0; for (let i = 1; i < 10; i++) { const dd = fr[i][j] - fr[i - 1][j]; if (Math.abs(dd) > 20) { if (last && Math.sign(dd) !== last) rev++; last = Math.sign(dd); } } if (rev >= 2) fl++; } return fl / (W * H) * 100; }, pasV ?? 0.03);
  console.log(nom, r === null ? 'erreur' : f(r, 3) + ' %'); await p.close(); }
await b.close();
