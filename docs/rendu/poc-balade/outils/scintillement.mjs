// Le décor scintille-t-il quand la caméra bouge ? On tourne la caméra par tout petits pas (moins d'un pixel) et on enregistre les images ;
// outils/scintillement.py mesure ensuite ce qui change d'une image à l'autre. usage : node outils/scintillement.mjs <dossier> "<paramètres>"
import { ouvrir, page, pause } from './chrome.mjs'; import { mkdirSync } from 'node:fs';
const out = process.argv[2], browser = await ouvrir(), err = []; mkdirSync(out, { recursive: true });
const p = await page(browser, 'ui=0&t=5&' + (process.argv[3] || ''), err); await pause(800);
for (let i = 0; i < 8; i++) { await p.evaluate(k => { window.__orb.lacet += 0.0004; }, i); await pause(120); await p.screenshot({ path: `${out}/${String(i).padStart(2, '0')}.png` }); }
if (err.length) console.log('ERREURS\n' + err.join('\n')); await browser.close();
