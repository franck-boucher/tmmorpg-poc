// Banc de mesure : ouvre ?bench=1 avec la vraie carte graphique, attend la fin du parcours automatique, affiche le bilan.
// usage : node outils/banc.mjs ["paramètres en plus"] [fichier.png]     ex. node outils/banc.mjs "preset=bas"
import { ouvrir, page, pause } from './chrome.mjs';
const browser = await ouvrir(), err = [], p = await page(browser, 'bench=1&defaut=1' + (process.argv[2] ? '&' + process.argv[2] : ''), err);
await p.waitForFunction('window.__bench', { timeout: 90000, polling: 500 });
console.log(await p.evaluate('window.__bench.texte')); if (process.argv[3]) await p.screenshot({ path: process.argv[3] });
if (err.length) console.log('ERREURS\n' + err.join('\n')); await browser.close();
