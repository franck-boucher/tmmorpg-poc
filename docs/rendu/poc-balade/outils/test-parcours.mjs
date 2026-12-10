// Le quartier est-il praticable ? On fait marcher un point (mêmes règles que le personnage) le long du grand tour :
// place, grand escalier, esplanade, terrasse de l'Est, rue montante, rue de l'Est, place, rue de l'Ouest, ruelle, cour,
// escalier de la cour, esplanade, retour à la place, vigne. usage : node outils/test-parcours.mjs
import { ouvrir, page } from './chrome.mjs';
const browser = await ouvrir(), err = [], p = await page(browser, 'ui=0', err);
const r = await p.evaluate(() => {
  const { deplacer, hauteurSol } = window.__marche, P = [[0, 3, 'place'], [0, -5.5, "pied de l'escalier"], [0, -14.6, "haut du grand escalier"], [8, -16.2, 'esplanade'], [13, -17.5, ''], [16.5, -20, "terrasse de l'Est"], [25.5, -20, ''], [25.5, -13.5, 'haut de la rue montante'], [25.5, -2, 'bas de la rue montante'], [25.5, 0, "rue de l'Est"], [13, 0, ''], [0, 3, 'place'], [-13, 1.5, "rue de l'Ouest"], [-20, 1.5, ''], [-20, -2, 'bas de la ruelle'], [-20, -12, 'haut de la ruelle'], [-20, -15, 'cour'], [-18.5, -17.5, ''], [-13, -17.5, "esplanade par l'escalier de la cour"], [-10, -19, ''], [-6, -16, ''], [0, -15, ''], [0, -5, 'place'], [0, 9.5, ''], [0, 12, 'vigne'], [0, 23, 'fond de la vigne'], [27.5, 0, "bout de la rue de l'Est (cul-de-sac)"]];
  let [x, z] = P[0], y = hauteurSol(x, z), out = [], dist = 0;
  for (const [tx, tz, nom] of P.slice(1)) {
    if (nom.includes('cul-de-sac')) { x = 13; z = 0; y = hauteurSol(x, z); }
    let n = 0; for (; n < 4000; n++) { const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz); if (d < 0.15) break; const [nx, nz] = deplacer(x, z, y, x + dx / d * 0.08, z + dz / d * 0.08); if (Math.hypot(nx - x, nz - z) < 1e-4) break; dist += Math.hypot(nx - x, nz - z); x = nx; z = nz; y = hauteurSol(x, z); }
    const ok = Math.hypot(tx - x, tz - z) < 0.3; out.push(`${ok ? 'OK    ' : 'BLOQUÉ'} -> (${tx}, ${tz}) ${nom}  [arrivé en ${x.toFixed(1)}, ${z.toFixed(1)}, hauteur ${y.toFixed(2)} m]`);
  }
  // les bords : on pousse dans 16 directions depuis le centre de la place, on ne doit jamais sortir des 56 x 56 m
  let maxi = 0; for (let a = 0; a < 16; a++) { let [qx, qz] = [0, 3], qy = 0; for (let n = 0; n < 3000; n++) { const [nx, nz] = deplacer(qx, qz, qy, qx + Math.sin(a * 0.3927) * 0.1, qz + Math.cos(a * 0.3927) * 0.1); qx = nx; qz = nz; qy = hauteurSol(qx, qz); } maxi = Math.max(maxi, Math.abs(qx), Math.abs(qz + 4)); }
  out.push(`distance parcourue : ${dist.toFixed(0)} m ; point le plus loin du centre en poussant partout : ${maxi.toFixed(1)} m`);
  return out;
});
console.log(r.join('\n')); if (err.length) console.log('ERREURS\n' + err.join('\n')); await browser.close();
