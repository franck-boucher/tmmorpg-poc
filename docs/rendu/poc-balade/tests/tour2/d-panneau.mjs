import { ouvrir, page, pause, etat, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [], log = (...a) => console.log(...a);
const prep = p => p.evaluate(() => {
  window.__grabC = () => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('#view canvas'), e = window.__etat, k = document.createElement('canvas'); k.width = 300; k.height = 360; const x = k.getContext('2d', { willReadFrequently: true }); const s = c.width / innerWidth; x.drawImage(c, (e.ex - 150) * s, (e.ey - 300) * s, 300 * s, 360 * s, 0, 0, 300, 360); res(x.getImageData(0, 0, 300, 360).data); })));
  window.__diff = (a, c) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - c[i]) + Math.abs(a[i + 1] - c[i + 1]) + Math.abs(a[i + 2] - c[i + 2]); return s / (a.length / 4 * 3); };
  window.__ctl = nom => [...document.querySelectorAll('.lil-gui .controller')].find(e => e.querySelector('.name')?.textContent === nom);
  window.__set = (nom, v) => { const el = window.__ctl(nom); if (!el) return 'INTROUVABLE'; const sel = el.querySelector('select'), cb = el.querySelector('input[type=checkbox]'), num = el.querySelector('input[type=number], input[type=text]');
    if (sel) { sel.selectedIndex = v; sel.dispatchEvent(new Event('change', { bubbles: true })); return sel.options[v]?.textContent; } if (cb) { cb.click(); return cb.checked; }
    num.focus(); num.value = v; num.dispatchEvent(new Event('input', { bubbles: true })); num.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter', bubbles: true })); num.blur(); return num.value; };
  window.__get = nom => { const el = window.__ctl(nom); const sel = el.querySelector('select'), cb = el.querySelector('input[type=checkbox]'), num = el.querySelector('input[type=number], input[type=text]'); return sel ? sel.selectedIndex : cb ? cb.checked : num.value; };
});
async function essais(p, liste, tag) { await p.evaluate(async () => { window.__ref = await window.__grabC(); });
  for (const [nom, vals] of liste) { const v0 = await p.evaluate(n => window.__get(n), nom); const res = [];
    for (const v of vals) { const lu = await p.evaluate((n, v) => window.__set(n, v), nom, v); await pause(350); res.push(`${lu}→${f(await p.evaluate(async () => window.__diff(window.__ref, await window.__grabC())), 2)}`); if (typeof v0 === 'boolean') await p.evaluate((n) => window.__set(n, 0), nom); }
    if (typeof v0 !== 'boolean') await p.evaluate((n, v) => window.__set(n, v), nom, v0); await pause(350); const ret = await p.evaluate(async () => window.__diff(window.__ref, await window.__grabC()));
    const mx = Math.max(...res.map(r => +r.split('→').pop())); log(`${mx < 0.15 ? 'SANS EFFET' : 'ok'}\t[${tag}] ${nom}\t${res.join('  ')}\tretour ${f(ret, 2)}${ret > 0.3 ? ' << NE REVIENT PAS' : ''}`); } }
// gros plan du personnage sur la place, au soleil
{ const p = await page(b, 'defaut=1&t=12&x=0&z=3&lacet=-25&tangage=12&zoom=6', err); await pause(1200); await prep(p);
  await essais(p, [['taille (1 = 1,70 m)', [0.6, 1.6]], ['calage au pixel', [1, 2, 3, 4]], ['éclairage par la scène', [0]], ['luminosité', [0.2, 1.4]], ['prend la couleur du soleil', [0, 1]], ['lumière minimale', [0, 0.6]], ['liseré chaud côté soleil', [0, 1]], ['contour renforcé', ['x']], ['ombre du personnage', [0]], ['penche vers la caméra (° max)', [0, 55]], ['méthode (M)', [1]], ['force', [0, 1.5]], ['seuil', [0.5, 3]], ['fenêtres', [0, 6]], ['lueur (visible face au soleil)', [0, 1]], ['silhouette si caché', [0, 1]], ['efface ce qui cache le personnage', [0]], ['taille du trou', [0.5, 2]]], 'place soleil');
  await p.close(); }
// à l'ombre / nuit : lumière minimale
{ const p = await page(b, 'defaut=1&t=12&heure=nuit&x=-20&z=-7&lacet=0&tangage=12&zoom=6', err); await pause(1200); await prep(p); await essais(p, [['lumière minimale', [0, 0.6]], ['lanternes', [0, 5]], ['fenêtres', [0, 6]]], 'nuit ruelle'); await p.close(); }
// derrière une maison : trou, silhouette
{ const p = await page(b, 'defaut=1&t=12&x=18&z=2.3&lacet=180&tangage=10&zoom=14', err); await pause(1500); await prep(p); await essais(p, [['efface ce qui cache le personnage', [0, 0.5]], ['taille du trou', [0.5, 2]], ['silhouette si caché', [0, 1]], ['évite le sol et les terrasses', ['x']], ['efface ce qui touche la caméra', ['x']]], 'derrière maison'); await p.close(); }
// avant / après en image : doré, contraste, bloom, fenêtres
{ const p = await page(b, 'defaut=1&t=12&x=0&z=5&lacet=-25&tangage=10&zoom=20', err); await pause(1200); await prep(p); await p.keyboard.press('KeyP'); await p.keyboard.press('KeyH');
  for (const [nom, vals, tag] of [['force du doré', [0, 0.34, 1], 'dore'], ['contraste', [0.8, 1.05, 1.4], 'contraste'], ['force', [0, 1.5], 'bloom'], ['température', [-0.4, 0.4], 'temp']]) { const v0 = await p.evaluate(n => window.__get(n), nom); for (const v of vals) { await p.evaluate((n, v) => window.__set(n, v), nom, v); await pause(300); await shot(p, `d-${tag}-${v}.png`); } await p.evaluate((n, v) => window.__set(n, v), nom, v0); }
  await p.close(); }
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre'); await b.close();
