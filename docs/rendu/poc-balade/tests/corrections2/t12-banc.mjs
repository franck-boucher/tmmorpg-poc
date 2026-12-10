import { ouvrir, page, pause, f, shot } from './lib.mjs';
const mode = process.argv[2] || 'metal';
const args = mode === 'metal' ? null : mode === 'defaut' ? ['--enable-gpu'] : mode === 'logiciel' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : null;
const b = await ouvrir({ args }), err = [];
for (const q of (process.argv[3] || 'haut,moyen,bas').split(',')) {
  const p = await page(b, `defaut=1&bench=1&preset=${q.split('@')[0]}` + (q.includes('@') ? '&qualite.echelle=' + q.split('@')[1] : ''), err);
  await p.waitForFunction('window.__bench', { timeout: 240000, polling: 500 }); const r = await p.evaluate('window.__bench');
  console.log(`[${mode}] ${q}: ${r.images} img, moy ${f(r.moy)} ms (${f(1000 / r.moy, 1)} i/s), médiane ${f(r.mediane)}, p95 ${f(r.p95)}, p99 ${f(r.p99)}, pire ${f(r.pire)}, tenues à 60: ${f(r.sous16 * 100, 1)} %, coût réel ${f(r.coutImage)} ms, ${r.appels} appels, ${Math.round(r.triangles / 1000)}k tri, ${r.taille.join('x')}, ${r.gpu}`);
  if (q === 'haut') await shot(p, `12-bilan-${mode}.png`); await p.close(); }
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].slice(0, 6).join('\n') : 'console propre'); await b.close();
