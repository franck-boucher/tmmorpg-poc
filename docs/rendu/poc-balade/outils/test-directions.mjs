// Test du personnage en 8 directions, avec la vraie carte graphique. usage : node outils/test-directions.mjs [m2|m1]   (serveur : ./lancer.sh)
// 1. marche dans les 8 directions (touches maintenues) : bonne direction affichée, pieds calés sur la distance (mesure du glissement)
// 2. course (Maj)   3. tour de caméra complet autour du personnage à l'arrêt : 8 directions, aucun clignotement aux frontières
// 4. zoom minimum et maximum   5. mode « tourner sur place »
// Sorties : captures/dir-<méthode>-*.png (gros plans) et une ligne par vérification.
import { ouvrir, page, pause } from './chrome.mjs';
const J = process.argv[2] || 'm2', browser = await ouvrir(), err = [];
const p = await page(browser, `ui=0&x=-3&z=7&zoom=7&tangage=14&perso.methode=${J}`, err);
const etat = () => p.evaluate('window.__etat'); let ok = true;
const verifie = (nom, cond, detail) => { console.log((cond ? 'OK     ' : 'ÉCHEC  ') + nom + (detail ? '  (' + detail + ')' : '')); if (!cond) ok = false; };
const gros = async (nom, l = 440, h = 480) => { const e = await etat(); await p.screenshot({ path: `captures/dir-${J}-${nom}.png`, clip: { x: Math.max(0, Math.min(1600 - l, e.ex - l / 2)), y: Math.max(0, Math.min(900 - h, e.ey - h * 0.86)), width: l, height: h } }); };
const replace = () => p.evaluate('(() => { const P = window.__perso; P.pos.set(-3, 0, 7); })()');
await pause(500);
const metres = await p.evaluate('window.__perso.def.animations.marche.metresParCycle');

// 1 et 2. marche puis course dans les 8 directions
const CAS = [['N', ['KeyW']], ['NE', ['KeyW', 'KeyD']], ['E', ['KeyD']], ['SE', ['KeyS', 'KeyD']], ['S', ['KeyS']], ['SO', ['KeyS', 'KeyA']], ['O', ['KeyA']], ['NO', ['KeyW', 'KeyA']]];
for (const course of [false, true]) for (const [dir, touches] of CAS) {
  await replace(); await pause(250);
  for (const t of [...(course ? ['ShiftLeft'] : []), ...touches]) await p.keyboard.down(t);
  await pause(350); const a = await etat(); let cycles = 0, ph = a.phase, d = 0, px = a.x, pz = a.z; const dirs = new Set(), imgs = new Set();
  for (let k = 0; k < 24; k++) { await pause(45); const e = await etat(); cycles += ((e.phase - ph) % 1 + 1) % 1; ph = e.phase; d += Math.hypot(e.x - px, e.z - pz); px = e.x; pz = e.z; dirs.add(e.dir); imgs.add(e.img); if (k === 9 && !course) await gros('marche-' + dir); if (k === 9 && course && dir === 'E') await gros('course-E'); }
  const b = { ...(await etat()) }; for (const t of ['ShiftLeft', ...touches]) await p.keyboard.up(t);
  const parCycle = d / cycles, foulee = metres * (course ? 1.6 : 1);
  verifie(`${course ? 'course' : 'marche'} vers ${dir}`, dirs.size === 1 && dirs.has(dir) && b.anim === 'marche' && Math.abs(parCycle / foulee - 1) < 0.04 && imgs.size >= 3,
    `direction ${[...dirs]}, ${b.vitesse.toFixed(2)} m/s, ${parCycle.toFixed(3)} m par cycle pour ${foulee.toFixed(3)} attendus, ${imgs.size} images vues sur ${b.nImg}`);
}
await pause(300); verifie("retour à l'attente", (await etat()).anim === 'attente');

// 3. tour de caméra complet à l'arrêt : 8 crans de 45° à la souris, une capture par cran
await replace(); await p.evaluate('window.__perso.regard = window.__perso.regardBut = 0; window.__orb.lacet = 0;'); await pause(300);
const vues = [];
for (let k = 0; k < 8; k++) {
  await pause(250); const e = await etat(); vues.push(e.dir); await gros('tour-' + k + '-' + e.dir);
  await p.mouse.move(800, 300); await p.mouse.down(); await p.mouse.move(800 - (Math.PI / 4) / 0.0055, 300, { steps: 8 }); await p.mouse.up();
}
verifie('tour de caméra : les 8 directions se suivent', new Set(vues).size === 8 && vues[0] === 'S', vues.join(' '));
// balayage fin : un tour complet par pas de 0,5°, on compte les changements de direction (8 attendus), puis va-et-vient sur une frontière
const fin = await p.evaluate(`(async () => { const o = window.__orb, P = window.__perso, att = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  let n = 0, d = null; o.lacet = 0; await att(); d = P.info.direction;
  for (let i = 1; i <= 720; i++) { o.lacet = i * Math.PI / 360; await att(); if (P.info.direction !== d) { n++; d = P.info.direction; } }
  let m = 0; const f = Math.PI / 8; o.lacet = f - 0.2; await att(); d = P.info.direction;
  for (let i = 0; i < 80; i++) { o.lacet = f + (i % 2 ? 0.05 : -0.05); await att(); if (P.info.direction !== d) { m++; d = P.info.direction; } }
  o.lacet = 0; return [n, m]; })()`);
verifie('balayage fin : 8 changements sur un tour, pas de clignotement', fin[0] === 8, fin[0] + ' changements');
verifie('va-et-vient de ±3° sur une frontière : au plus un changement', fin[1] <= 1, fin[1] + ' changement(s) en 80 allers-retours');

// 4. zoom
await p.mouse.move(800, 300); for (let i = 0; i < 60; i++) await p.mouse.wheel({ deltaY: -240 }); await pause(1500); let e = await etat();
await p.screenshot({ path: `captures/dir-${J}-zoom-min.png` }); verifie('zoom minimum', e.zoom < 3.6, `zoom ${e.zoom.toFixed(1)} m, 1 pixel du dessin = ${e.affiche.toFixed(2)} px d'écran`);
for (let i = 0; i < 80; i++) await p.mouse.wheel({ deltaY: 240 }); await pause(2200); e = await etat();
await p.screenshot({ path: `captures/dir-${J}-zoom-max.png` }); verifie('zoom maximum', e.zoom > 47.9, `zoom ${e.zoom.toFixed(1)} m, 1 pixel du dessin = ${e.affiche.toFixed(2)} px d'écran`);

// 5. tourner sur place (touche T) : en 8 s à 45°/s, les 8 directions doivent passer
await p.evaluate('window.__orb.zoom = 7'); await pause(800); await p.keyboard.press('KeyT'); const vus = new Set(); for (let k = 0; k < 85; k++) { await pause(100); vus.add((await etat()).dir); } await p.keyboard.press('KeyT');
verifie('tourner sur place : 8 directions vues', vus.size === 8, [...vus].join(' '));
// bascule de méthode (touche M)
const j0 = (await etat()).jeu; await p.keyboard.press('KeyM'); await pause(300); const j1 = (await etat()).jeu; await gros('bascule'); await p.keyboard.press('KeyM'); await pause(200);
verifie('M bascule entre les deux méthodes', j0 !== j1 && (await etat()).jeu === j0, `${j0} -> ${j1} -> ${j0}`);
const m = (await etat()).mes; console.log(`mesure : ${m.ips.toFixed(0)} images/s, ${m.moy.toFixed(1)} ms moy., ${m.pire.toFixed(1)} ms pire`);
console.log(err.length ? 'ERREURS CONSOLE\n' + err.join('\n') : 'aucune erreur ni avertissement dans la console');
console.log(ok ? 'TOUT EST BON' : 'AU MOINS UN ÉCHEC'); await browser.close();
