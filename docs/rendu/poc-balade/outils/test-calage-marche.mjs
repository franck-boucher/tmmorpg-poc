// Le calage « adaptatif » tremble-t-il pendant la marche ? On tient une touche 3 secondes (à plat, puis dans l'escalier, puis en
// tournant la caméra) et on relève, image par image, le décalage que le calage impose au personnage (en pixels d'écran).
// Un décalage qui change brusquement d'une image à l'autre se verrait comme un tremblement. usage : node outils/test-calage-marche.mjs
import { ouvrir, page, pause } from './chrome.mjs';
const browser = await ouvrir(), err = [];
const releve = (p, ms) => p.evaluate(ms => new Promise(ok => { const L = [], t0 = performance.now(); let der = -1; const pas = () => { const e = window.__etat; if (e.image !== der) { der = e.image; L.push([e.calX, e.calY, e.affiche]); } if (performance.now() - t0 > ms) ok(L); else requestAnimationFrame(pas); }; pas(); }), ms);
const bilan = (nom, L) => { let maxD = 0, sauts = 0, cale = 0, dT = 0; for (let i = 1; i < L.length; i++) { const d = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); maxD = Math.max(maxD, d); if (d > 0.25) sauts++; if (Math.hypot(L[i][0], L[i][1]) > 0.01) cale++; dT = Math.max(dT, Math.abs(L[i][2] - L[i - 1][2]) / L[i - 1][2]); }
  console.log(`${nom} : ${L.length} images ; calage actif sur ${(100 * cale / L.length).toFixed(0)} % des images ; plus grand à-coup ${maxD.toFixed(2)} px ; à-coups de plus de 0,25 px : ${sauts} ; plus grand saut de taille ${(dT * 100).toFixed(1)} %`); };
for (const mode of ['adaptatif', 'entier']) {
  let p = await page(browser, `ui=0&defaut=1&x=-8&z=4&perso.calage=${mode}`, err); await pause(500);
  let q = releve(p, 3000); await p.keyboard.down('KeyD'); await pause(2900); await p.keyboard.up('KeyD'); bilan(mode + ', marche à plat', await q);
  q = releve(p, 1500); await pause(1500); bilan(mode + ', arrêt', await q); await p.close();
  p = await page(browser, `ui=0&defaut=1&x=0&z=-5&perso.calage=${mode}`, err); await pause(500);
  q = releve(p, 3000); await p.keyboard.down('KeyW'); await pause(2900); await p.keyboard.up('KeyW'); bilan(mode + ', montée du grand escalier', await q); await p.close();
  p = await page(browser, `ui=0&defaut=1&x=0&z=3&perso.calage=${mode}`, err); await pause(500);
  q = releve(p, 3000); await p.mouse.move(800, 300); await p.mouse.down(); for (let i = 0; i < 50; i++) { await p.mouse.move(800 - i * 4, 300); await pause(55); } await p.mouse.up(); bilan(mode + ', caméra qui tourne autour du personnage immobile', await q); await p.close();
}
if (err.length) console.log('ERREURS\n' + err.join('\n')); await browser.close();
