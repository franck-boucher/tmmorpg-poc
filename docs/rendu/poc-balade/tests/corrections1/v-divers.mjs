// Vérifications des corrections du tour 1 : flou au chargement, personnage contre un mur, tangage piloté image par image, champ de nombre, MSAA, position gardée.
import { ouvrir, page, pause, etat, tenir, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
{ // 3. flou de profondeur actif dès le chargement, et à jour après un changement d'échelle ou de fenêtre
  const p = await page(b, 'defaut=1', err); await pause(500);
  const u = () => p.evaluate(() => [window.__dbg.post.dof.uniforms.uMax.value, window.__dbg.post.flou, window.__etat.mes ? 0 : 0, window.__dbg.post.taille[1]]);
  const a = await u(); console.log(`flou au chargement : uMax ${f(a[0])} px pour une image de ${a[3]} px de haut (attendu ${f(8 * a[3] / 900)}), actif ${a[1]}`);
  await p.setViewport({ width: 1100, height: 700 }); await pause(400); const c = await u(); console.log(`après redimension 1100x700 : uMax ${f(c[0])} (attendu ${f(8 * c[3] / 900)})`);
  console.log('MSAA maximum de la carte :', await p.evaluate(() => window.__dbg.MSAA_MAX), '| choix proposés :', await p.evaluate(() => [...document.querySelectorAll('.lil-gui select')].map(s => [...s.options].map(o => o.textContent)).filter(l => l.some(t => /MSAA/.test(t)))[0]?.join(', ')));
  await p.close(); }
{ // 9a. contre un mur : attente au lieu d'une foulée figée
  const p = await page(b, 'defaut=1&ui=0&x=15&z=-1&lacet=90', err); await pause(500);
  await p.keyboard.down('KeyD'); await pause(1500); const e = await etat(p); await p.keyboard.up('KeyD'); await pause(200);
  console.log(`D contre la façade pendant 1,5 s : anim = ${e.anim}, vitesse ${f(e.vitesse)} m/s`);
  await p.keyboard.down('KeyA'); await pause(600); const e2 = await etat(p); await p.keyboard.up('KeyA'); console.log(`puis A (s'éloigner) : anim = ${e2.anim}, vitesse ${f(e2.vitesse)}`); await p.close(); }
{ // 9c. tangage piloté image par image (sans les pas de la souris du test) : à-coups du personnage à l'écran
  const p = await page(b, 'defaut=1&ui=0&x=0&z=3', err); await pause(500);
  const R = await p.evaluate(() => new Promise(res => { const o = window.__orb, out = []; const t0 = performance.now(); const h = () => { const k = Math.min(1, (performance.now() - t0) / 3000); o.tangage = (1 + 54 * (0.5 - 0.5 * Math.cos(k * Math.PI * 2))) / 57.2958; const e = window.__etat; out.push([e.ex + e.calX, e.ey - e.calY, e.affiche]); if (k < 1) requestAnimationFrame(h); else res(out); }; h(); }));
  let n = 0, mx = 0, st = 0; for (let i = 2; i < R.length; i++) { const a = Math.hypot(R[i][0] - 2 * R[i - 1][0] + R[i - 2][0], R[i][1] - 2 * R[i - 1][1] + R[i - 2][1]); if (a > 0.6) n++; mx = Math.max(mx, a); st = Math.max(st, Math.abs(R[i][2] / R[i - 1][2] - 1)); }
  console.log(`tangage 1° → 55° → 1° en 3 s, piloté par image : ${n} à-coups > 0,6 px/img² sur ${R.length} images (max ${f(mx)} px), saut de taille max ${f(st * 100, 1)} %`);
  await p.evaluate(() => { window.__orb.tangage = 55 / 57.2958; }); await pause(500); await shot(p, 'v-plongee-55-place.png'); await p.close(); }
{ // 8. champ de nombre actif puis W ; liste active puis lettre
  const p = await page(b, 'defaut=1&x=0&z=3', err); await pause(400);
  await p.evaluate(() => { const t = [...document.querySelectorAll('.lil-gui .title')].find(t => t.textContent.trim() === 'Image'); t.click(); }); await pause(300);
  const inp = await p.evaluateHandle(() => [...document.querySelectorAll('.lil-gui .controller.number')].find(c => c.querySelector('.name').textContent === 'contraste').querySelector('input'));
  await inp.click(); await pause(100); const a = await etat(p); await p.keyboard.down('KeyW'); await pause(800); const e = await etat(p); await p.keyboard.up('KeyW');
  console.log(`champ « contraste » actif puis W tenu 0,8 s : déplacement ${f(Math.hypot(e.x - a.x, e.z - a.z))} m, champ = « ${await p.evaluate(i => i.value, inp)} », focus ${await p.evaluate(() => document.activeElement.tagName)}`);
  await inp.click(); await pause(150); await p.keyboard.type('1.2'); await p.keyboard.press('Enter'); await pause(150); console.log(`taper 1.2 puis Entrée dans le champ : contraste = ${await p.evaluate(() => window.__S.image.contraste)}, focus ${await p.evaluate(() => document.activeElement.tagName)}`);
  await p.close(); }
{ // 10. position et caméra gardées au rechargement
  const p = await page(b, 'defaut=1', err); await pause(300); await p.goto('http://localhost:8820/'); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(300);
  await tenir(p, ['KeyW'], 1500); await p.mouse.move(700, 450); await p.mouse.down(); await p.mouse.move(600, 480, { steps: 5 }); await p.mouse.up(); await pause(1300); const a = await etat(p);
  await p.reload(); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(300); const e = await etat(p);
  console.log(`rechargement : position ${f(a.x)},${f(a.z)} → ${f(e.x)},${f(e.z)} ; lacet ${f(a.lacet * 57.3, 0)}° → ${f(e.lacet * 57.3, 0)}° ; zoom ${f(a.zoom, 1)} → ${f(e.zoom, 1)}`); await p.close(); }
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
