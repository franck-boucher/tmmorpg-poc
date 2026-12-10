// Mesure le look : node look.mjs etiquette "params communs"  → 3 vues (ouverture, place, nord, soleil) + stats
import { ouvrir, page, pause, shot, CAP } from './lib.mjs'; import { execFileSync } from 'node:child_process';
const [tag, extra = ''] = process.argv.slice(2), b = await ouvrir();
const V = { ouv: '', place: 'x=0&z=5&lacet=0&tangage=10&zoom=20', nord: 'x=0&z=5&lacet=180&tangage=10&zoom=20', soleil: 'x=0&z=5&lacet=111&tangage=8&zoom=20', porte: 'x=-11.4&z=-5.6&lacet=0&tangage=12&zoom=7' };
const fl = [];
for (const k in V) { const p = await page(b, `defaut=1&ui=0&t=12&${V[k]}&${extra}`); await pause(700); await shot(p, `look-${tag}-${k}.png`); fl.push(CAP + `look-${tag}-${k}.png`); await p.close(); }
await b.close();
console.log(execFileSync('node', ['stats.mjs', ...fl]).toString());
