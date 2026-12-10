// Balayage brutal des collisions, dans la page, avec les vraies fonctions du POC (deplacer, hauteurSol) + VOLUMES/RONDS du module.
import { ouvrir, page, pause } from './lib.mjs';
const b = await ouvrir(), err = [], p = await page(b, 'defaut=1&ui=0', err);
const r = await p.evaluate(async () => {
  const q = await import('./js/quartier.js'); const { deplacer, hauteurSol, VOLUMES, RONDS } = q;
  const out = { volumes: VOLUMES.length, ronds: RONDS.length };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dans = (x, z, y) => { for (const v of VOLUMES) if (v.h >= y + 0.35 && x > v.x0 + 0.02 && x < v.x1 - 0.02 && z > v.z0 + 0.02 && z < v.z1 - 0.02) return v; return null; };
  // 1. marcheurs aléatoires, à 60 i/s (marche et course) puis à 10 i/s (dt plafonné à 0,1 s)
  for (const [nom, pas] of [['60ips-marche', 1.9 / 60], ['60ips-course', 4.6 / 60], ['20ips-course', 4.6 / 20], ['10ips-course', 0.46]]) {
    let horsSol = 0, dansVol = [], sauts = 0, coince = [], maxSaut = 0; const visite = new Set();
    for (let w = 0; w < 400; w++) {
      let x, z, y; do { x = -28 + 56 * rnd(); z = -32 + 56 * rnd(); y = hauteurSol(x, z); } while (y === null || dans(x, z, y));
      { const [ax, az] = deplacer(x, z, y, x, z); x = ax; z = az; }
      let a = rnd() * 6.283, bloque = 0;
      for (let i = 0; i < 1500; i++) {
        if (rnd() < 0.02) a = rnd() * 6.283;
        const y0 = hauteurSol(x, z); if (y0 === null) { horsSol++; break; }
        const [nx, nz] = deplacer(x, z, y0, x + Math.sin(a) * pas, z + Math.cos(a) * pas);
        const y1 = hauteurSol(nx, nz); if (y1 === null) { horsSol++; break; }
        if (Math.abs(y1 - y0) > 0.46) { sauts++; maxSaut = Math.max(maxSaut, Math.abs(y1 - y0)); }
        const v = dans(nx, nz, y1); if (v && dansVol.length < 12) dansVol.push([+x.toFixed(2), +z.toFixed(2), +nx.toFixed(2), +nz.toFixed(2), v.x0, v.z0, v.x1, v.z1, v.h]);
        if (Math.hypot(nx - x, nz - z) < 1e-6) { bloque++; if (bloque > 5) { // coincé ? essaie 16 directions
            let libre = 0; for (let k = 0; k < 16; k++) { const aa = k / 16 * 6.283, [mx, mz] = deplacer(x, z, y0, x + Math.sin(aa) * pas, z + Math.cos(aa) * pas); if (Math.hypot(mx - x, mz - z) > pas * 0.2) libre++; }
            if (libre < 3 && coince.length < 12) coince.push([+x.toFixed(2), +z.toFixed(2), +y0.toFixed(2), libre]); a = rnd() * 6.283; bloque = 0; } } else bloque = 0;
        x = nx; z = nz; visite.add(Math.round(x / 2) + ',' + Math.round(z / 2));
      }
    }
    out[nom] = { horsSol, dansVol, sauts, maxSaut, coince, cases: visite.size };
  }
  // 2. volumes minces (traversables à grand pas ?)
  out.minces = VOLUMES.filter(v => Math.min(v.x1 - v.x0, v.z1 - v.z0) < 0.5).map(v => [v.x0, v.z0, v.x1, v.z1, v.h].map(n => +n.toFixed(2))).slice(0, 30);
  // 3. bords de carte : pousse vers l'extérieur depuis les 4 extrémités
  out.bords = [[-27.5, 1, -1, 0], [27.5, 0, 1, 0], [0, 23.5, 0, 1], [0, -31.5, 0, -1], [27, -31, 1, -1], [-27.5, -19, -1, -1]].map(([x, z, dx, dz]) => { let y = hauteurSol(x, z); for (let i = 0; i < 600; i++) { const [nx, nz] = deplacer(x, z, hauteurSol(x, z), x + dx * 0.08, z + dz * 0.08); x = nx; z = nz; } return [+x.toFixed(2), +z.toFixed(2), hauteurSol(x, z)]; });
  return out;
});
for (const k in r) console.log(k, JSON.stringify(r[k]));
console.log(err.join('\n')); await b.close();
