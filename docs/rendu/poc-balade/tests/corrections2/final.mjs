// Contrôles et panneau après les corrections du tour 2 : touches, retour au départ (R et bouton), réinitialisation, mémoire, console.
import { ouvrir, page, pause, etat, shot, tenir, f } from './lib.mjs';
const b = await ouvrir(), err = [], ok = (n, c, d = '') => console.log((c ? 'ok   ' : 'RATÉ ') + n + (d ? ' : ' + d : ''));
const p = await page(b, 'defaut=1', err); await pause(800); const e0 = await etat(p);
await p.mouse.click(700, 500);
for (const [k, nom] of [['KeyW', 'W'], ['ArrowUp', 'flèche haut'], ['KeyA', 'A'], ['KeyD', 'D'], ['KeyS', 'S']]) { const a = await etat(p); const e = await tenir(p, [k], 700); ok('touche ' + nom, Math.hypot(e.x - a.x, e.z - a.z) > 0.8, f(Math.hypot(e.x - a.x, e.z - a.z)) + ' m'); }
{ const a = await etat(p); await p.keyboard.down('KeyW'); await p.keyboard.down('KeyS'); await pause(500); const e = await etat(p); await p.keyboard.up('KeyW'); await p.keyboard.up('KeyS'); ok('W+S = arrêt', Math.hypot(e.x - a.x, e.z - a.z) < 0.05); }
{ const a = await etat(p); const e = await tenir(p, ['ShiftLeft', 'KeyW'], 800); ok('course', e.vitesse > 4, f(e.vitesse, 1) + ' m/s'); }
// souris : tourner, tangage, molette
{ const a = await etat(p); await p.mouse.move(700, 450); await p.mouse.down(); await p.mouse.move(500, 520, { steps: 10 }); await p.mouse.up(); await pause(300); const e = await etat(p); ok('souris : lacet et tangage', Math.abs(e.lacet - a.lacet) > 0.5 && e.tangage > a.tangage, `lacet ${f((e.lacet - a.lacet) * 57.3, 0)}°, tangage ${f(e.tangage * 57.3, 0)}°`);
  await p.mouse.wheel({ deltaY: -300 }); await pause(900); const z = await etat(p); ok('molette', z.zoom < e.zoom && Math.abs(z.dist - z.zoom) < 0.3, `zoom ${f(e.zoom)} → ${f(z.zoom)}`); }
// retour au départ : touche R
{ await p.keyboard.press('KeyR'); await pause(600); const e = await etat(p); ok('touche R : retour au départ', Math.hypot(e.x - e0.x, e.z - e0.z) < 0.05 && Math.abs(e.lacet - e0.lacet) < 0.01 && Math.abs(e.zoom - e0.zoom) < 0.01, `x ${f(e.x)} z ${f(e.z)} zoom ${f(e.zoom)}`); }
// bouton du panneau
{ await tenir(p, ['KeyW'], 1200); await p.evaluate(() => [...document.querySelectorAll('.lil-gui button')].find(x => x.textContent.includes('Revenir au départ')).click()); await pause(600); const e = await etat(p); ok('bouton « Revenir au départ »', Math.hypot(e.x - e0.x, e.z - e0.z) < 0.05);
  const a = await etat(p); const e2 = await tenir(p, ['KeyW'], 600); ok('le clavier revient au jeu après le bouton', Math.hypot(e2.x - a.x, e2.z - a.z) > 0.5); }
// réinitialiser les réglages
{ await p.evaluate(() => { window.__S.teinte.dore = 1; }); await p.evaluate(() => [...document.querySelectorAll('.lil-gui button')].find(x => x.textContent.includes('Réinitialiser')).click()); await pause(300); ok('Réinitialiser les réglages', await p.evaluate('window.__S.teinte.dore === 0.28 && window.__S.image.contraste === 1.3')); }
// mémoire : réglage + position gardés au rechargement
{ await p.evaluate(() => { const c = [...document.querySelectorAll('.lil-gui .controller')].find(x => x.textContent.includes('doré')); const i = c.querySelector('input'); i.focus(); i.value = '0.6'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); i.blur(); }); await pause(1500); const a = await etat(p);
  await p.goto(p.url().replace('?defaut=1', ''), { waitUntil: 'load' }); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(600); const e = await etat(p);
  ok('réglage gardé au rechargement', await p.evaluate('Math.abs(window.__S.teinte.dore - 0.6) < 0.011'), 'doré ' + await p.evaluate('window.__S.teinte.dore')); ok('position gardée au rechargement', Math.hypot(e.x - a.x, e.z - a.z) < 0.3); await shot(p, 'final-panneau.png'); }
await p.evaluate(() => localStorage.clear());
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre'); await b.close();
