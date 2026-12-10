// Captures avec la vraie carte graphique. usage : node outils/photo.mjs <fichier.png> "<paramètres>" [<fichier2.png> "<paramètres2>" ...]
import { ouvrir, page, pause } from './chrome.mjs';
const a = process.argv.slice(2), browser = await ouvrir({ logiciel: process.env.LOGICIEL === '1' }), err = [];
for (let i = 0; i < a.length; i += 2) { const p = await page(browser, a[i + 1], err); await pause(+(process.env.ATTENTE || 1200)); await p.screenshot({ path: a[i] }); const s = await p.evaluate('JSON.stringify(window.__stats)'); console.log(a[i], s); await p.close(); }
if (err.length) console.log('ERREURS\n' + err.join('\n'));
await browser.close();
