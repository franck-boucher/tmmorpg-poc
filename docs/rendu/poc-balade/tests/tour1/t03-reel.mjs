import { ouvrir, page, pause, etat, tenir, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
const va = async (params) => { const p = await page(b, 'defaut=1&' + params, err); await pause(700); return p; };
// 1. point coincé ? recoin de la cour
{ const p = await va('x=-16.5&z=-14.5&zoom=9&tangage=30'); let e = await tenir(p, ['KeyD'], 2500); console.log('recoin: après D', f(e.x), f(e.z), f(e.y)); e = await tenir(p, ['KeyW'], 1500); console.log(' après W', f(e.x), f(e.z));
  await shot(p, '03-recoin.png');
  for (const k of ['KeyA', 'KeyS', 'KeyD', 'KeyW']) { const a = await etat(p); const c = await tenir(p, [k], 600); console.log('  sortie', k, f(Math.hypot(c.x - a.x, c.z - a.z))); if (Math.hypot(c.x - a.x, c.z - a.z) > 0.3) break; } await p.close(); }
// 2. porte : échelle (personnage contre la porte, de face)
{ const p = await va('x=15&z=-2.72&zoom=5.5&tangage=5&lacet=-6&ui=0'); await shot(p, '03-porte-pres.png'); await p.close(); }
{ const p = await va('x=15&z=-2.72&zoom=11&tangage=12&lacet=0&ui=0'); await shot(p, '03-porte-moyen.png'); await p.close(); }
// 3. foncer dans un mur de maison, personnage vu de côté : le sprite rentre-t-il dans le mur ?
{ const p = await va('x=15&z=-1&zoom=7&tangage=14&lacet=90&ui=0'); const e = await tenir(p, ['KeyD'], 2000); console.log('mur nord rue Est', f(e.x), f(e.z), e.anim, 'v', f(e.vitesse), 'img', e.img); await p.keyboard.down('KeyD'); await pause(500); await shot(p, '03-contre-mur-cote.png'); const e2 = await etat(p); console.log('  en poussant: anim', e2.anim, 'v', f(e2.vitesse), 'phase', f(e2.phase)); await pause(400); const e3 = await etat(p); console.log('  phase +0.4s', f(e3.phase)); await p.keyboard.up('KeyD'); await p.close(); }
// 4. grand escalier : montée et descente, y, vitesse, sprite
{ const p = await va('x=0&z=-4&zoom=12&tangage=18&lacet=40&ui=0'); await p.keyboard.down('KeyW'); const tr = []; 
  // W relatif caméra (lacet 40) : pas droit. On force lacet=0 pour monter droit
  await p.keyboard.up('KeyW'); await p.close(); }
{ const p = await va('x=0&z=-4&zoom=12&tangage=18&lacet=0&ui=0'); await p.keyboard.down('KeyW'); const tr = [];
  for (let i = 0; i < 40; i++) { await pause(150); const e = await etat(p); tr.push([f(e.z), f(e.y), f(e.vitesse, 1)].join('/')); if (i === 14) await shot(p, '03-escalier-montee.png'); }
  await p.keyboard.up('KeyW'); console.log('escalier z/y/v:', tr.join(' ')); await shot(p, '03-escalier-haut.png');
  const e = await tenir(p, ['ShiftLeft', 'KeyS'], 2500); console.log('descente course', f(e.z), f(e.y)); await p.close(); }
// 5. bord d'esplanade : sauter dans le vide ?
{ const p = await va('x=8&z=-16&zoom=14&tangage=25&lacet=0&ui=0'); const e = await tenir(p, ['ShiftLeft', 'KeyS'], 2500); console.log('bord esplanade', f(e.x), f(e.z), f(e.y)); await shot(p, '03-bord-esplanade.png'); await p.close(); }
// 6. sortir par les rues
{ const p = await va('x=24&z=0&zoom=16&tangage=14&lacet=0'); let e = await tenir(p, ['ShiftLeft', 'KeyD'], 3000); console.log('bout rue Est', f(e.x), f(e.z)); await shot(p, '03-bout-est.png'); await p.close(); }
{ const p = await va('x=-24&z=1&zoom=16&tangage=14&lacet=0'); let e = await tenir(p, ['ShiftLeft', 'KeyA'], 3000); console.log('bout rue Ouest', f(e.x), f(e.z)); await shot(p, '03-bout-ouest.png'); await p.close(); }
{ const p = await va('x=0&z=20&zoom=16&tangage=14&lacet=0'); let e = await tenir(p, ['ShiftLeft', 'KeyS'], 3000); console.log('bout vigne', f(e.x), f(e.z)); await shot(p, '03-bout-vigne.png'); await p.close(); }
// 7. objets : puits, charrette, tonneau, arbre sur la place
{ const p = await va('x=6&z=3&zoom=12&tangage=25&lacet=0'); let e = await tenir(p, ['KeyD'], 4000); console.log('vers le puits', f(e.x), f(e.z)); await shot(p, '03-puits.png'); await p.close(); }
{ const p = await va('x=-4&z=6&zoom=12&tangage=25&lacet=0'); let e = await tenir(p, ['KeyA'], 4000); console.log('vers la charrette', f(e.x), f(e.z)); await shot(p, '03-charrette.png'); await p.close(); }
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
