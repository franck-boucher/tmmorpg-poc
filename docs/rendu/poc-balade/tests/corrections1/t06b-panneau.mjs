// Chaque réglage du panneau, piloté par le DOM de lil-gui (événements réels input/change/click). Mesure : différence d'image avec la référence.
import { ouvrir, page, pause, etat, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
const p = await page(b, 'defaut=1&t=12&x=0&z=5&lacet=-25&tangage=10&zoom=20', err); await pause(1200);
await p.evaluate(() => {
  window.__grab = () => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('#view canvas'), k = document.createElement('canvas'); k.width = 320; k.height = 180; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0, 320, 180); res(x.getImageData(0, 0, 320, 180).data); })));
  window.__stat = d => { let r = 0, g = 0, bl = 0, n = d.length / 4, l2 = 0, l1 = 0, sat = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; l1 += l; l2 += l * l; sat += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); } l1 /= n; return { r: r / n, g: g / n, b: bl / n, luma: l1, ecart: Math.sqrt(l2 / n - l1 * l1), sat: sat / n }; };
  window.__diff = (a, c) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - c[i]) + Math.abs(a[i + 1] - c[i + 1]) + Math.abs(a[i + 2] - c[i + 2]); return s / (a.length / 4 * 3); };
  window.__ctrls = () => [...document.querySelectorAll('.lil-gui .controller')].map((el, i) => ({ i, nom: el.querySelector('.name')?.textContent, dossier: el.closest('.lil-gui.lil-gui:not(.root)')?.querySelector('.title')?.textContent || '', type: [...el.classList].filter(c => c !== 'controller' && c !== 'lil-controller').join(' '), min: el.querySelector('input[type=number]') ? null : null }));
  window.__set = (i, v) => { const el = document.querySelectorAll('.lil-gui .controller')[i]; const sel = el.querySelector('select'), cb = el.querySelector('input[type=checkbox]'), num = el.querySelector('input[type=number], input[type=text]'), btn = el.querySelector('button');
    if (sel) { sel.selectedIndex = v; sel.dispatchEvent(new Event('change', { bubbles: true })); return sel.options[v]?.textContent; }
    if (cb) { cb.click(); return cb.checked; }
    if (num) { num.focus(); num.value = v; num.dispatchEvent(new Event('input', { bubbles: true })); num.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter', bubbles: true })); num.blur(); return num.value; }
    if (btn) { btn.click(); return 'clic'; } };
  window.__val = i => { const el = document.querySelectorAll('.lil-gui .controller')[i]; const sel = el.querySelector('select'), cb = el.querySelector('input[type=checkbox]'), num = el.querySelector('input[type=number], input[type=text]'); return sel ? sel.selectedIndex : cb ? cb.checked : num ? num.value : null; };
  window.__nopt = i => document.querySelectorAll('.lil-gui .controller')[i].querySelector('select')?.options.length || 0;
});
const ctrls = await p.evaluate('window.__ctrls()'); console.log(ctrls.length, 'contrôles');
await shot(p, '06-chargement-brut.png'); await p.evaluate(async () => { window.__ref0 = await window.__grab(); const n = document.querySelectorAll('.lil-gui .controller').length; window.__set(n - 2, 0); window.__set(n - 2, 0); window.__ref = await window.__grab(); window.__d0 = window.__diff(window.__ref0, window.__ref); }); await shot(p, '06-apres-un-reglage-neutre.png'); console.log('DIFF entre image au chargement et image après avoir coché/décoché « compteur » :', await p.evaluate('window.__d0')); console.log('référence', JSON.stringify(await p.evaluate('window.__stat(window.__ref)'), (k, v) => typeof v === 'number' ? +v.toFixed(1) : v));
const bruit = await p.evaluate(async () => window.__diff(window.__ref, await window.__grab())); console.log('bruit entre deux images sans rien toucher :', f(bruit, 3));
// plages : lues dans reglages.js à la main (min, max) -> on essaie deux valeurs extrêmes plausibles par nom
const PLAGES = { 'force du doré': [0, 1], 'température': [-1, 1], 'force (ombres)': [0, 1], 'force (lumières)': [0, 1], 'oranges ternis': [0, 0.6], contraste: [0, 1.4], saturation: [0, 1.6], exposition: [0.4, 2.5], gamma: [0.6, 1.5], vignettage: [0, 1], grain: [0, 0.06], force: [0, 1.5], seuil: [0.5, 3], 'zone nette': [0.2, 3], 'densité (vallée)': [0, 0.15], 'densité (lointain)': [0, 0.08], 'début (m)': [0, 120], 'rayons de soleil': [0, 1], 'lueur vers le soleil': [0, 1], 'angle (°)': [-180, 60], 'hauteur (°)': [4, 85], 'intensité': [0, 10], "lumière d'ambiance": [0, 8], 'luminosité du ciel': [0, 2], 'saturation du ciel': [0, 1.2], lanternes: [0, 5], 'fenêtres': [0, 6], douceur: [0, 5], 'vitesse du tour (°/s)': [-180, 180], "vitesse d'animation (1 = pieds calés)": [0, 2], 'foulée en course (x)': [1, 2.5], 'taille (1 = 1,70 m)': [0.6, 1.6], 'éclairage par la scène': [0, 1], 'luminosité': [0.2, 1.4], 'prend la couleur du soleil': [0, 1], 'lumière minimale': [0, 0.6], 'vitesse de marche': [0.5, 6], 'vitesse de course': [2, 12], 'champ (°)': [20, 70], 'personnage plus bas': [0, 0.3], 'lissage du suivi (s)': [0, 0.5], 'échelle de résolution': [0.5, 2] };
const lignes = [];
for (const c of ctrls) {
  if (/Réinitialiser|Copier|Basculer/.test(c.nom)) continue;
  const v0 = await p.evaluate(i => window.__val(i), c.i); const nopt = await p.evaluate(i => window.__nopt(i), c.i);
  let essais = [];
  if (nopt) essais = [...Array(nopt).keys()].filter(k => k !== v0); else if (typeof v0 === 'boolean') essais = ['bascule']; else if (/^#?[0-9a-f]{6}$/i.test(v0)) essais = ['#ff2020', '#2040ff']; else if (PLAGES[c.nom]) essais = PLAGES[c.nom]; else { lignes.push(`?? ${c.dossier} / ${c.nom} : plage inconnue (valeur ${v0})`); continue; }
  const res = [];
  for (const v of essais) { const lu = await p.evaluate((i, v) => window.__set(i, v), c.i, v); await pause(nopt || /échelle|anticr|qualité/.test(c.nom) ? 500 : 120); const d = await p.evaluate(async () => window.__diff(window.__ref, await window.__grab())); res.push(`${lu}→${f(d, 2)}`);
    if (typeof v0 === 'boolean') await p.evaluate((i) => window.__set(i, 0), c.i); }
  // remise à la valeur de départ
  if (nopt) await p.evaluate((i, v) => window.__set(i, v), c.i, v0); else if (typeof v0 !== 'boolean') await p.evaluate((i, v) => window.__set(i, v), c.i, v0);
  await pause(nopt ? 500 : 100); const retour = await p.evaluate(async () => window.__diff(window.__ref, await window.__grab()));
  const max = Math.max(...res.map(r => +r.split('→').pop()));
  lignes.push(`${max < 0.25 ? 'SANS EFFET VISIBLE' : 'ok'}\t${c.dossier} / ${c.nom}\t${res.join('  ')}\tretour:${f(retour, 2)}${retour > 0.4 ? '  << NE REVIENT PAS' : ''}`);
}
console.log(lignes.join('\n'));
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
