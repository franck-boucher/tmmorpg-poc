// Balayage : sur une grille de positions marchables et 12 lacets, où finit la caméra ? (dans la pierre ? trop près ? glissée ?)
import { ouvrir, page, pause, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [], p = await page(b, 'defaut=1&ui=0&zoom=14&tangage=10&x=0&z=3', err); await pause(500);
const R = [];
for (let x = -27; x <= 27; x += 5) { R.push(...await p.evaluate(async x => { const out = [], P = window.__perso, O = window.__orb, M = window.__marche, att = n => new Promise(r => { let i = 0; const h = () => (++i >= n ? r() : requestAnimationFrame(h)); h(); });
  for (let z = -31; z <= 23; z += 5) { const y = M.hauteurSol(x, z); if (y === null) continue; const [qx, qz] = M.deplacer(x, z, y, x + 0.01, z); if (Math.hypot(qx - x, qz - z) > 0.2) continue;
    for (let a = 0; a < 8; a++) { P.pos.set(x, y, z); O.lacet = a * Math.PI / 4; O.dev = O.devBut = O.leve = O.leveBut = 0; O.ratio = 1; O.pret = false; await att(45); const e = window.__etat; out.push([x, z, a * 45, e.dist, e.dev * 57.3, e.leve * 57.3, e.camY - e.camSol]); } }
  return out; }, x)); }
const pres = R.filter(r => r[3] < 4.4), sous = R.filter(r => r[6] < 0.29), dev = R.filter(r => Math.abs(r[4]) > 5), haut = R.filter(r => r[5] > 16);
console.log(`${R.length} vues (${R.length / 8} positions x 8 lacets, zoom 14, tangage 10°)`);
console.log(`caméra sous le terrain : ${sous.length}`); console.log(`caméra à moins de 4,4 m : ${pres.length}`, pres.slice(0, 12).map(r => `(${r[0]},${r[1]} lacet ${r[2]} : ${f(r[3], 1)} m)`).join(' '));
console.log(`vues glissées sur le côté (écart de lacet > 5°) : ${dev.length}`, dev.slice(0, 12).map(r => `(${r[0]},${r[1]} lacet ${r[2]} : ${f(r[4], 0)}°, ${f(r[3], 1)} m)`).join(' '));
console.log(`levée de plus de 16° : ${haut.length}`); console.log(`distance moyenne ${f(R.reduce((a, r) => a + r[3], 0) / R.length, 1)} m, pleine distance (>13,5 m) : ${f(100 * R.filter(r => r[3] > 13.5).length / R.length, 0)} %`);
console.log(err.length ? 'ERREURS ' + err.join('\n') : 'console propre'); await b.close();
