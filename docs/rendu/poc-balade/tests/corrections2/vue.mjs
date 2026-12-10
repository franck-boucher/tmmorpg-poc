// Capture une ou plusieurs vues : node vue.mjs nom "params" [touches:ms] ...   (touches séparées par +, ex. KeyW+ShiftLeft:3000)
import { ouvrir, page, pause, etat, shot, tenir } from './lib.mjs';
const a = process.argv.slice(2), b = await ouvrir(), err = [];
for (let i = 0; i < a.length;) {
  const nom = a[i++], params = a[i++]; let act = null; if (a[i] && /^[A-Za-z+]+:\d+$/.test(a[i])) act = a[i++];
  const p = await page(b, params, err); await pause(900);
  if (act) { const [k, ms] = act.split(':'); await tenir(p, k.split('+'), +ms); await pause(700); }
  await shot(p, nom + '.png'); const e = await etat(p);
  console.log(nom, `x ${e.x.toFixed(2)} y ${e.y.toFixed(2)} z ${e.z.toFixed(2)} dist ${e.dist.toFixed(1)} leve ${(e.leve * 57.3).toFixed(0)}`); await p.close();
}
if (err.length) console.log('ERREURS', [...new Set(err)].join('\n')); await b.close();
