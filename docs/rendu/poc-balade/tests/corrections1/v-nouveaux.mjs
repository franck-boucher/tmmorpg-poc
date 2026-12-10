// Les nouveaux réglages agissent-ils ? Différence d'image moyenne (0..255) entre le défaut et la valeur changée, sur une vue où l'effet doit se voir.
import { ouvrir, page, pause, f } from './lib.mjs';
const b = await ouvrir(), err = [];
const grab = async q => { const p = await page(b, 'defaut=1&ui=0&t=12&' + q, err); await pause(700); const d = await p.evaluate(() => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('#view canvas'), k = document.createElement('canvas'); k.width = 800; k.height = 450; const x = k.getContext('2d'); x.drawImage(c, 0, 0, 800, 450); res([...x.getImageData(250, 100, 300, 300).data]); })))); await p.close(); return d; };
const diff = (a, c) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - c[i]) + Math.abs(a[i + 1] - c[i + 1]) + Math.abs(a[i + 2] - c[i + 2]); return s / (a.length / 4 * 3); };
for (const [nom, vue, reg] of [['efface ce qui cache le personnage = 0', 'x=18&z=0&lacet=0&tangage=9&zoom=18.5', 'camera.trou=0'], ['taille du trou = 2', 'x=18&z=0&lacet=0&tangage=9&zoom=18.5', 'camera.tailleTrou=2'], ['efface ce qui touche la caméra = non', 'x=15&z=-1&zoom=7&tangage=14&lacet=90', 'camera.fonduPres=0'],
  ['ombre du personnage = 0', 'x=0&z=3&lacet=0&tangage=30&zoom=8', 'ombres.perso=0'], ['liseré chaud = 1', 'x=0&z=3&lacet=0&tangage=9&zoom=6', 'perso.lisere=1'], ['penche = 55', 'x=0&z=3&lacet=0&tangage=55&zoom=8', 'perso.penche=55'], ['silhouette si caché = 1', 'x=0&z=23.5&zoom=16&tangage=14&lacet=0', 'perso.fantome=1']]) {
  const a = await grab(vue), c = await grab(vue + '&' + reg), a2 = await grab(vue); console.log(nom.padEnd(40), 'différence', f(diff(a, c)), '| bruit entre deux chargements', f(diff(a, a2)));
}
console.log(err.length ? err.join('\n') : 'console propre'); await b.close();
