// Enregistre l'état à chaque image pendant des gestes réels (clavier, souris, molette) et analyse : à-coups, direction, taille, caméra.
import { ouvrir, page, pause, etat, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
const rec = p => p.evaluate(() => { window.__rec = []; let last = -1; const h = () => { const e = window.__etat, o = window.__orb; if (e.image !== last) { last = e.image; window.__rec.push([performance.now(), e.ex + e.calX, e.ey - e.calY, e.echelle, e.affiche, e.dir, e.img, e.dist, o.lacet, o.tangage + o.leve, e.x, e.z, e.y, e.anim, e.vitesse, o.leve]); } window.__recId = requestAnimationFrame(h); }; h(); });
const stop = p => p.evaluate(() => { cancelAnimationFrame(window.__recId); return window.__rec; });
function analyse(nom, R) {
  const n = R.length, dts = R.slice(1).map((r, i) => r[0] - R[i][0]);
  let acoups = 0, maxA = 0, dirCh = 0, sautsTaille = 0, maxTaille = 0, dirs = [R[0][5]];
  for (let i = 2; i < n; i++) { const ax = R[i][1] - 2 * R[i - 1][1] + R[i - 2][1], ay = R[i][2] - 2 * R[i - 1][2] + R[i - 2][2], a = Math.hypot(ax, ay); if (a > 0.6) acoups++; maxA = Math.max(maxA, a); }
  for (let i = 1; i < n; i++) { if (R[i][5] !== R[i - 1][5]) { dirCh++; dirs.push(R[i][5]); } const r = Math.abs(R[i][4] / R[i - 1][4] - 1); if (r > 0.03) sautsTaille++; maxTaille = Math.max(maxTaille, r); }
  const lev = Math.max(...R.map(r => r[15])), dmin = Math.min(...R.map(r => r[7])), dmax = Math.max(...R.map(r => r[7]));
  console.log(`${nom}: ${n} img, dt moy ${f(dts.reduce((a, c) => a + c, 0) / dts.length)} max ${f(Math.max(...dts))} | à-coups écran >0.6px/img²: ${acoups} (max ${f(maxA)}) | changements de direction: ${dirCh} [${dirs.join('>').slice(0, 120)}] | sauts de taille >3%: ${sautsTaille} (max ${f(maxTaille * 100)}%) | dist cam ${f(dmin)}..${f(dmax)} | levée max ${f(lev * 57.3, 0)}°`);
}
const drag = async (p, x0, y0, x1, y1, steps, ms) => { await p.mouse.move(x0, y0); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps); await pause(ms / steps); } await p.mouse.up(); };
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3', err); await pause(800);
  await rec(p); await p.keyboard.down('KeyW'); await pause(2500); await p.keyboard.up('KeyW'); await pause(600); analyse('marche W place (départ+arrêt)', await stop(p));
  await rec(p); await p.keyboard.down('KeyD'); await pause(2500); await p.keyboard.up('KeyD'); await pause(600); analyse('marche D', await stop(p));
  await rec(p); await p.keyboard.down('KeyS'); await p.keyboard.down('KeyA'); await pause(2500); await p.keyboard.up('KeyS'); await p.keyboard.up('KeyA'); await pause(600); analyse('diagonale S+A', await stop(p));
  await rec(p); await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW'); await pause(1500); await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); await pause(500); analyse('course W', await stop(p));
  // rotation 360° à l'arrêt : glisser de 1142 px (2π / 0.0055)
  await rec(p); await drag(p, 1400, 450, 1400 - 1142, 450, 120, 4000); await pause(300); const R = await stop(p); analyse('tour de caméra 360° à l\'arrêt', R); console.log('   lacet parcouru', f((R.at(-1)[8] - R[0][8]) * 57.3, 1), '°');
  // rotation en marchant
  await rec(p); await p.keyboard.down('KeyW'); await drag(p, 1400, 450, 1400 - 1142, 450, 120, 5000); await p.keyboard.up('KeyW'); await pause(300); analyse('tour 360° en marchant (W)', await stop(p));
  // demi-tour brusque W -> S
  await rec(p); await p.keyboard.down('KeyW'); await pause(600); await p.keyboard.up('KeyW'); await p.keyboard.down('KeyS'); await pause(600); await p.keyboard.up('KeyS'); await pause(300); analyse('demi-tour W puis S', await stop(p));
  await p.close(); }
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3', err); await pause(800);
  // tangage aux bornes
  await rec(p); await drag(p, 800, 450, 800, 1250, 60, 1500); await pause(400); let R = await stop(p); analyse('tangage vers le haut (plongée)', R); console.log('   tangage final', f(R.at(-1)[9] * 57.3, 1)); await shot(p, '04-plongee-max.png');
  await rec(p); await drag(p, 800, 450, 800, -350, 60, 1500); await pause(100); await drag(p, 800, 450, 800, -350, 60, 800); await pause(400); R = await stop(p); analyse('tangage vers le bas (rasant)', R); console.log('   tangage final', f(R.at(-1)[9] * 57.3, 1)); await shot(p, '04-rasant-max.png');
  await p.close(); }
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3', err); await pause(800); await p.mouse.move(800, 450);
  await rec(p); for (let i = 0; i < 40; i++) { await p.mouse.wheel({ deltaY: -100 }); await pause(40); } await pause(1200); let R = await stop(p); analyse('zoom avant jusqu\'à la borne', R); let e = await etat(p); console.log('   zoom', f(e.zoom), 'dist', f(e.dist), 'echelle', f(e.echelle), 'affiché', f(e.affiche)); await shot(p, '04-zoom-min.png');
  await rec(p); for (let i = 0; i < 60; i++) { await p.mouse.wheel({ deltaY: 100 }); await pause(40); } await pause(2500); R = await stop(p); analyse('zoom arrière jusqu\'à la borne', R); e = await etat(p); console.log('   zoom', f(e.zoom), 'dist', f(e.dist), 'echelle', f(e.echelle), 'affiché', f(e.affiche), 'tangage+levée', f(R.at(-1)[9] * 57.3, 1)); await shot(p, '04-zoom-max.png');
  // un seul cran de molette : combien ?
  const z0 = (await etat(p)).zoom; await p.mouse.wheel({ deltaY: -100 }); await pause(100); console.log('   un cran (deltaY 100) : zoom x', f((await etat(p)).zoom / z0, 3));
  await p.close(); }
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
