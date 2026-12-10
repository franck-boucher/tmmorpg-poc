import { ouvrir, page, pause, etat, tenir, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [], p = await page(b, 'defaut=1', err);
await pause(1500);
console.log('STATS', JSON.stringify(await p.evaluate('window.__stats')));
let e = await etat(p); console.log('depart', f(e.x), f(e.y), f(e.z), 'mes', JSON.stringify(e.mes));
await shot(p, '01-depart.png');
// WASD longues marches
for (const [nom, k] of [['W', ['KeyW']], ['S', ['KeyS']], ['A', ['KeyA']], ['D', ['KeyD']], ['WD', ['KeyW', 'KeyD']], ['SA', ['KeyS', 'KeyA']], ['WA', ['KeyW', 'KeyA']], ['SD', ['KeyS', 'KeyD']]]) {
  const a = await etat(p); const c = await tenir(p, k, 1500); const d = Math.hypot(c.x - a.x, c.z - a.z);
  console.log(nom, 'dx', f(c.x - a.x), 'dz', f(c.z - a.z), 'dist', f(d), 'v', f(d / 1.5), 'dir', c.dir, 'anim', c.anim);
}
// touches "lettres" AZERTY : puppeteer envoie code=KeyZ/KeyQ pour z/q : vérifie que rien ne bouge (c'est normal : lu par position)
// fleches
for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) { const a = await etat(p); const c = await tenir(p, [k], 700); console.log(k, 'dx', f(c.x - a.x), 'dz', f(c.z - a.z), c.dir); }
// touches opposées
{ const a = await etat(p); const c = await tenir(p, ['KeyW', 'KeyS'], 700); console.log('W+S', f(c.x - a.x), f(c.z - a.z), c.anim); }
{ const a = await etat(p); const c = await tenir(p, ['KeyW', 'KeyS', 'KeyD'], 700); console.log('W+S+D', f(c.x - a.x), f(c.z - a.z), c.anim, c.dir); }
e = await etat(p); console.log('mes', JSON.stringify(e.mes));
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre');
await b.close();
