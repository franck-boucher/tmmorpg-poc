// Statistiques de couleur et de contraste d'images PNG (décodées dans Chrome, pas de dépendance Python).
import { ouvrir } from './lib.mjs'; import fs from 'node:fs';
const files = process.argv.slice(2); const b = await ouvrir({ logiciel: true }), p = await b.newPage();
for (const fl of files) {
  const url = 'data:image/png;base64,' + fs.readFileSync(fl).toString('base64');
  const s = await p.evaluate(async url => { const im = new Image(); im.src = url; await im.decode(); const k = document.createElement('canvas'); k.width = 480; k.height = Math.round(480 * im.height / im.width); const x = k.getContext('2d'); x.drawImage(im, 0, 0, k.width, k.height); const d = x.getImageData(0, 0, k.width, k.height).data, n = d.length / 4;
    const L = new Float32Array(n); let r = 0, g = 0, bl = 0, sat = 0; for (let i = 0; i < n; i++) { const R = d[4 * i], G = d[4 * i + 1], B = d[4 * i + 2]; r += R; g += G; bl += B; L[i] = 0.2126 * R + 0.7152 * G + 0.0722 * B; sat += (Math.max(R, G, B) - Math.min(R, G, B)) / (Math.max(R, G, B) + 1); }
    const so = [...L].sort((a, c) => a - c), q = t => so[Math.floor(t * (n - 1))], m = so.reduce((a, c) => a + c, 0) / n, sd = Math.sqrt(so.reduce((a, c) => a + (c - m) * (c - m), 0) / n);
    const hiT = q(0.8), loT = q(0.2); let h = [0, 0, 0, 0], l = [0, 0, 0, 0]; for (let i = 0; i < n; i++) { const t = L[i] > hiT ? h : L[i] < loT ? l : null; if (t) { t[0] += d[4 * i]; t[1] += d[4 * i + 1]; t[2] += d[4 * i + 2]; t[3]++; } }
    return `R/B ${(r / bl).toFixed(2)}  luma ${m.toFixed(0)} écart ${sd.toFixed(0)}  p2 ${q(.02).toFixed(0)} p25 ${q(.25).toFixed(0)} p50 ${q(.5).toFixed(0)} p75 ${q(.75).toFixed(0)} p98 ${q(.98).toFixed(0)}  sat ${(sat / n).toFixed(2)}  clairs R/B ${(h[0] / h[2]).toFixed(2)}  sombres R/B ${(l[0] / l[2]).toFixed(2)}`; }, url);
  console.log(fl.split('/').pop().replace('.png', '').padEnd(24), s);
}
await b.close();
