// Tour 2 : gestes réels (clavier, souris) + captures. GPU réel.
import { ouvrir, page, pause, etat, shot, f, tenir } from './lib.mjs';
const b = await ouvrir(), err = [];
const log = (...a) => console.log(...a);
const pos = e => `(${f(e.x)}, ${f(e.z)}, y ${f(e.y)}) ${e.anim} ${e.dir}`;
const dans = (p, e) => p.evaluate(async ({ x, z, y }) => { const q = await import('./js/quartier.js'); for (const v of q.VOLUMES) if (v.h >= y + 0.35 && x > v.x0 + 0.02 && x < v.x1 - 0.02 && z > v.z0 + 0.02 && z < v.z1 - 0.02) return [v.x0, v.z0, v.x1, v.z1]; return q.hauteurSol(x, z) === null ? 'HORS SOL' : null; }, e);

// 1. ouverture, avec l'interface
{ const p = await page(b, 'defaut=1', err); await pause(1500); await shot(p, 'a01-ouverture-ui.png'); log('stats', JSON.stringify(await p.evaluate('window.__stats'))); log('etat', pos(await etat(p)), JSON.stringify((await etat(p)).mes));
  // ZQSD d'un clavier azerty : la touche Z envoie key "z" mais code "KeyW"
  const c = await p.createCDPSession(); const az = async (key, code, ms) => { const e0 = await etat(p); await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: key.toUpperCase().charCodeAt(0) }); await pause(ms); const e1 = await etat(p); await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: key.toUpperCase().charCodeAt(0) }); await pause(200); return [e1.x - e0.x, e1.z - e0.z, e1.dir, e1.anim]; };
  for (const [k, code] of [['z', 'KeyW'], ['q', 'KeyA'], ['s', 'KeyS'], ['d', 'KeyD']]) log('azerty', k, code, JSON.stringify((await az(k, code, 1000)).map(v => typeof v === 'number' ? +v.toFixed(2) : v)));
  for (const k of ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) { const e0 = await etat(p); const e1 = await tenir(p, [k], 800); log('flèche', k, f(e1.x - e0.x), f(e1.z - e0.z), e1.dir); }
  // touches opposées, 3 touches
  { const e0 = await etat(p); const e1 = await tenir(p, ['KeyW', 'KeyS'], 600); log('W+S ensemble', f(e1.x - e0.x), f(e1.z - e0.z), e1.anim); }
  { const e0 = await etat(p); const e1 = await tenir(p, ['KeyW', 'KeyA', 'KeyD'], 600); log('W+A+D', f(e1.x - e0.x), f(e1.z - e0.z), e1.anim, e1.dir); }
  // perte de focus pendant une marche : la touche reste-t-elle collée ?
  await p.keyboard.down('KeyW'); await pause(300); await p.evaluate(() => window.dispatchEvent(new Event('blur'))); await pause(500); const ea = await etat(p); await pause(400); const eb = await etat(p); log('après blur, bouge encore ?', f(Math.hypot(eb.x - ea.x, eb.z - ea.z), 3)); await p.keyboard.up('KeyW');
  await p.close(); }

// 2. marches longues : 4 directions x 9 s en courant, caméra par défaut, depuis la place ; puis vérifie qu'on n'est ni dans un mur ni hors sol
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3&lacet=0&tangage=12&zoom=16', err); await pause(600);
  for (const [n, k] of [['W', ['KeyW']], ['D', ['KeyD']], ['S', ['KeyS']], ['A', ['KeyA']], ['W+D', ['KeyW', 'KeyD']], ['S+A', ['KeyS', 'KeyA']], ['W+A', ['KeyW', 'KeyA']], ['S+D', ['KeyS', 'KeyD']]]) {
    const e = await tenir(p, ['ShiftLeft', ...k], 9000); log('course longue', n, pos(e), 'dans:', JSON.stringify(await dans(p, e)), 'dist cam', f(e.dist)); await shot(p, `a02-longue-${n.replace('+', '')}.png`); }
  await p.close(); }

// 3. tentatives de traversée, en vrai : mur de maison, tonneau, réverbère, puits, étal, pressoir, balustrade, bord de carte, rang de vigne
for (const [nom, q, k, ms] of [
  ['mur maison H1 (porte)', 'x=-11.4&z=-4&lacet=0', ['KeyW'], 4000], ['porte H2', 'x=9.65&z=-4&lacet=0', ['KeyW'], 4000],
  ['tonneau place', 'x=6.5&z=-4.5&lacet=0', ['KeyW'], 4000], ['réverbère', 'x=-9.4&z=-2&lacet=0', ['KeyW'], 4000], ['puits', 'x=6.2&z=8&lacet=0', ['KeyW'], 4000],
  ['étal', 'x=-5&z=-9&lacet=0', ['KeyW'], 4000], ['charrette', 'x=-6.8&z=9&lacet=0', ['KeyW'], 4000], ['arbre place', 'x=-10.9&z=5&lacet=0', ['KeyW'], 4000],
  ['pressoir', 'x=0&z=-16&lacet=0', ['KeyW'], 4000], ['balustrade esplanade sud', 'x=-8&z=-17&lacet=180', ['KeyW'], 4000], ['balustrade nord', 'x=8&z=-29&lacet=0', ['KeyW'], 4000],
  ['bout rue Ouest', 'x=-24&z=1.5&lacet=90', ['KeyW'], 5000], ['bout rue Est', 'x=24&z=0&lacet=-90', ['KeyW'], 5000], ['bas de la vigne', 'x=0&z=20&lacet=180', ['KeyW'], 5000],
  ['rang de vigne', 'x=-6&z=11.2&lacet=180', ['KeyW'], 3000], ['muret place->vigne', 'x=6&z=8.5&lacet=180', ['KeyW'], 3000], ['vigne->place par le muret', 'x=-6&z=11&lacet=0', ['KeyW'], 3000],
  ['bord escalier (côté)', 'x=-4&z=-10&lacet=-90', ['KeyW'], 3000], ['saut esplanade->cour', 'x=-12&z=-25&lacet=90', ['KeyW'], 4000], ['terrasse Est bord sud', 'x=18&z=-15&lacet=180', ['KeyW'], 3000],
  ['plate-bande buissons', 'x=-9&z=2&lacet=90', ['KeyW'], 2500], ['coin maison/étal', 'x=-7.6&z=-10&lacet=45', ['KeyW'], 4000], ['recoin cour', 'x=-16&z=-15&lacet=-90', ['KeyW'], 4000]]) {
  const p = await page(b, 'defaut=1&ui=0&tangage=14&zoom=11&' + q, err); await pause(500); const e0 = await etat(p);
  const e = await tenir(p, ['ShiftLeft', ...k], ms); await pause(300); const e2 = await etat(p);
  log(`traverse ? ${nom}: ${pos(e0)} -> ${pos(e)} puis repos ${e2.anim} | dans: ${JSON.stringify(await dans(p, e))}`); await shot(p, `a03-${nom.replace(/[^a-zA-Zé]+/g, '-')}.png`); await p.close(); }
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre'); await b.close();
