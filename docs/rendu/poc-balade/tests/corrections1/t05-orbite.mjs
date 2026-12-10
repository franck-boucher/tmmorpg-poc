// Tour de caméra à l'arrêt, piloté proprement (lacet imposé image par image, 4 s par tour) : distance réelle et levée de la caméra. Plusieurs lieux.
import { ouvrir, page, pause, etat, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
for (const [nom, q, caps] of [['place', 'x=0&z=3', [60, 150, 240]], ['rueEst', 'x=18&z=0', [0, 90, 200]], ['ruelle', 'x=-20&z=-7', [0, 90, 180]], ['cour', 'x=-23&z=-16', [45]], ['esplanade', 'x=6&z=-20', [0, 180]], ['vigne', 'x=5&z=18', [0, 180]]]) {
  const p = await page(b, 'defaut=1&ui=0&' + q, err); await pause(600);
  const R = await p.evaluate(() => new Promise(res => { const o = window.__orb, out = []; const t0 = performance.now(); const h = () => { const k = (performance.now() - t0) / 6000; o.lacet = k * Math.PI * 2; const e = window.__etat; out.push([o.lacet * 57.3, e.dist, (o.tangage + o.leve) * 57.3, e.affiche]); if (k < 1) requestAnimationFrame(h); else res(out); }; h(); }));
  let s = '', maxSaut = 0, coups = 0; for (let i = 1; i < R.length; i++) { const r = Math.abs(R[i][3] / R[i - 1][3] - 1); maxSaut = Math.max(maxSaut, r); if (r > 0.02) coups++; }
  for (let i = 0; i < R.length; i += 15) s += `${f(R[i][0], 0)}°:${f(R[i][1], 1)}m/${f(R[i][2], 0)}° `;
  console.log(`\n${nom} (zoom 18.5, tangage 9) dist ${f(Math.min(...R.map(r => r[1])), 1)}..${f(Math.max(...R.map(r => r[1])), 1)} m, tangage réel ${f(Math.min(...R.map(r => r[2])), 0)}..${f(Math.max(...R.map(r => r[2])), 0)}°, images avec taille du sprite qui change de >2%: ${coups}/${R.length}, max ${f(maxSaut * 100, 1)}%\n ${s}`);
  for (const a of caps) { await p.evaluate(a => { window.__orb.lacet = a / 57.2958; }, a); await pause(1500); await shot(p, `05-${nom}-${a}.png`); }
  await p.close();
}
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
