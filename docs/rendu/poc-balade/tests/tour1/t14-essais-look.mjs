// Essais de réglages (par l'URL, sans toucher au POC) pour se rapprocher de la cible : plus de contraste, clairs plus hauts, doré moins orange.
import { ouvrir, page, pause, shot } from './lib.mjs';
const b = await ouvrir(); const V = { vigne: 'x=-3&z=13&lacet=-35&tangage=3&zoom=13', nord: 'x=0&z=3' };
const E = { A: 'image.contraste=0.95&image.exposition=1.45', B: 'image.contraste=1.0&image.exposition=1.5&teinte.lumieres=xffe6b0&teinte.forceLumieres=0.18&teinte.dore=0.34&soleil.luminositeCiel=1.15&perso.luminosite=0.85', C: 'image.contraste=1.05&image.exposition=1.6&image.gamma=1.06&teinte.lumieres=xffe6b0&teinte.forceLumieres=0.18&teinte.dore=0.34&teinte.orangesTernes=0.3&soleil.luminositeCiel=1.15&perso.luminosite=0.9&bloom.seuil=1.25' };
for (const v in V) for (const e in E) { const p = await page(b, `defaut=1&ui=0&t=12&${V[v]}&${E[e]}`); await pause(800); await shot(p, `14-${v}-${e}.png`); await p.close(); }
await b.close();
