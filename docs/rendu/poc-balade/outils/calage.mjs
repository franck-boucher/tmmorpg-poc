// Compare les cinq modes de calage au pixel du personnage : gros plans à trois zooms, puis mesure en mouvement
// (zoom lent + rotation lente) du nombre de sauts de taille et du décalage imposé par le calage.
// usage : node outils/calage.mjs [dossier de sortie]
import { ouvrir, page, pause } from './chrome.mjs';
const out = process.argv[2] || 'captures/calage', browser = await ouvrir(), err = [];
import { mkdirSync } from 'node:fs'; mkdirSync(out, { recursive: true });
const modes = ['libre', 'lisse', 'adaptatif', 'paliers', 'entier'], zooms = [31, 22, 17.5, 9.3];
for (const m of modes) for (const z of zooms) {
  const p = await page(browser, `ui=0&t=3&x=0.37&z=2.21&lacet=17&tangage=13&zoom=${z}&perso.calage=${m}`, err); await pause(700);
  const e = await p.evaluate('window.__etat'), c = z > 12 ? 95 : 190;
  await p.screenshot({ path: `${out}/${m}-z${z}.png`, clip: { x: 800 - c, y: (z > 12 ? 566 : 530) - c, width: 2 * c, height: 2 * c } });
  console.log(m, 'zoom', z, '1 px du dessin =', e.echelle.toFixed(3), "px d'écran, affiché à", e.affiche.toFixed(3)); await p.close();
}
// en mouvement : 4 secondes de zoom lent et de rotation lente, on relève chaque image
for (const m of modes) {
  const p = await page(browser, `ui=0&x=0.37&z=2.21&lacet=17&tangage=13&zoom=24&perso.calage=${m}`, err); await pause(500);
  const r = await p.evaluate(() => new Promise(ok => { const L = []; const t0 = performance.now(); const pas = () => { const e = window.__etat; L.push([e.affiche, e.calX, e.calY, e.echelle]); if (performance.now() - t0 > 4000) ok(L); else requestAnimationFrame(pas); }; pas(); }));
  // (le zoom et la rotation sont pilotés par la molette et la souris pendant le relevé)
  console.log(m, 'au repos :', r.length, 'images, taille affichée stable =', new Set(r.map(x => x[0].toFixed(3))).size === 1);
  const q = p.evaluate(() => new Promise(ok => { const L = []; const t0 = performance.now(); const pas = () => { const e = window.__etat; L.push([e.affiche, e.calX, e.calY, e.echelle]); if (performance.now() - t0 > 4000) ok(L); else requestAnimationFrame(pas); }; pas(); }));
  await p.mouse.move(800, 300); await p.mouse.down(); for (let i = 0; i < 60; i++) { await p.mouse.move(800 - i * 3, 300); await p.mouse.wheel({ deltaY: -14 }); await pause(55); } await p.mouse.up();
  const L = await q; let sauts = 0, maxSaut = 0, maxCal = 0, dCal = 0;
  for (let i = 1; i < L.length; i++) { const d = Math.abs(L[i][0] - L[i - 1][0]) / L[i - 1][0]; if (d > 0.08) sauts++; maxSaut = Math.max(maxSaut, d); maxCal = Math.max(maxCal, Math.hypot(L[i][1], L[i][2])); dCal = Math.max(dCal, Math.hypot(L[i][1] - L[i - 1][1], L[i][2] - L[i - 1][2])); }
  console.log(`${m} en mouvement : ${L.length} images, échelle ${L[0][3].toFixed(2)} -> ${L[L.length - 1][3].toFixed(2)} ; sauts de taille de plus de 8 % : ${sauts} (plus grand ${(maxSaut * 100).toFixed(1)} %) ; décalage de calage max ${maxCal.toFixed(2)} px, variation max d'une image à l'autre ${dCal.toFixed(2)} px`);
  await p.close();
}
if (err.length) console.log('ERREURS\n' + err.join('\n')); await browser.close();
