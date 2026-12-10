import { ouvrir, page, pause, etat, shot, f, CAP } from './lib.mjs';
const b = await ouvrir(), err = [];
async function montage(nom, clips, cols, w, h, labels) { const p = await b.newPage(); await p.setViewport({ width: cols * w, height: Math.ceil(clips.length / cols) * h });
  await p.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${cols},${w}px)">` + clips.map((c, i) => `<div style="position:relative;width:${w}px;height:${h}px"><img src="data:image/png;base64,${c}" style="width:${w}px;height:${h}px;image-rendering:pixelated"><span style="position:absolute;left:3px;top:2px;color:#fff;font:11px monospace;text-shadow:0 0 3px #000">${labels[i]}</span></div>`).join('') + '</body>'); await pause(300); await p.screenshot({ path: CAP + nom }); await p.close(); }
const clipPerso = async (p, r = 110) => { const e = await etat(p); const x = Math.max(0, Math.round(e.ex - r)), y = Math.max(0, Math.round(e.ey - r * 1.5)); return [await p.screenshot({ encoding: 'base64', clip: { x, y, width: 2 * r, height: 2 * r } }), e]; };
// A. marche vers l'est, zoom 9 : 12 images rapprochées
{ const p = await page(b, 'defaut=1&ui=0&x=-8&z=4&zoom=9&tangage=14', err); await pause(700); await p.keyboard.down('KeyD'); await pause(500); const cl = [], lb = [];
  for (let i = 0; i < 12; i++) { const [c, e] = await clipPerso(p); cl.push(c); lb.push(`${e.dir} img${e.img + 1}/${e.nImg} ph${f(e.phase)} x${f(e.x)}`); } await p.keyboard.up('KeyD'); await montage('09-A-marche-est.png', cl, 6, 220, 220, lb); await p.close(); }
// B. tour de caméra à l'arrêt : 16 vues (tous les 22,5°)
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3&zoom=9&tangage=14', err); await pause(700); const cl = [], lb = [];
  for (let i = 0; i < 16; i++) { await p.evaluate(a => { window.__orb.lacet = a; }, i * Math.PI / 8); await pause(350); const [c, e] = await clipPerso(p); cl.push(c); lb.push(`cam ${f(i * 22.5, 0)}° -> ${e.dir}`); } await montage('09-B-tour-arret.png', cl, 8, 220, 220, lb); await p.close(); }
// C. marche dans les 8 directions (touches réelles), caméra fixe, zoom par défaut 18.5 : lisibilité à la taille de jeu
{ const p = await page(b, 'defaut=1&ui=0&x=0&z=3', err); await pause(700); const cl = [], lb = [];
  for (const [n, k] of [['N', ['KeyW']], ['NE', ['KeyW', 'KeyD']], ['E', ['KeyD']], ['SE', ['KeyS', 'KeyD']], ['S', ['KeyS']], ['SO', ['KeyS', 'KeyA']], ['O', ['KeyA']], ['NO', ['KeyW', 'KeyA']]]) { for (const t of k) await p.keyboard.down(t); await pause(700); const [c, e] = await clipPerso(p, 70); cl.push(c); lb.push(`${n} -> ${e.dir}`); for (const t of k) await p.keyboard.up(t); await pause(200); }
  await montage('09-C-8dir-taille-jeu.png', cl, 8, 200, 200, lb); await p.close(); }
// D. scintillement du décor : caméra qui tourne de 0,03° par image (temps figé), 10 images ; % de pixels dont la luminance fait des allers-retours > 20
for (const [nom, q] of [['place', 'x=0&z=3'], ['vigne', 'x=-3&z=13&lacet=-35&tangage=3&zoom=13'], ['face-soleil', 'x=0&z=5&lacet=111&tangage=8&zoom=20'], ['esplanade', 'x=4&z=-18&lacet=200&tangage=6&zoom=18']]) {
  for (const preset of ['haut', 'bas']) {
  const p = await page(b, `defaut=1&ui=0&t=12&preset=${preset}&` + q, err); await pause(700);
  const r = await p.evaluate(async () => { const c = document.querySelector('#view canvas'), W = c.width, H = c.height, k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); const fr = [];
    for (let i = 0; i < 10; i++) { window.__orb.lacet += 0.03 / 57.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); x.drawImage(c, 0, 0); const d = x.getImageData(0, 0, W, H).data, L = new Uint8Array(W * H); for (let j = 0; j < W * H; j++) L[j] = (d[4 * j] * 54 + d[4 * j + 1] * 183 + d[4 * j + 2] * 19) >> 8; fr.push(L); }
    let fl = 0, fort = 0; for (let j = 0; j < W * H; j++) { let rev = 0, last = 0, amp = 0; for (let i = 1; i < 10; i++) { const dd = fr[i][j] - fr[i - 1][j]; if (Math.abs(dd) > 20) { if (last && Math.sign(dd) !== last) rev++; last = Math.sign(dd); amp = Math.max(amp, Math.abs(dd)); } } if (rev >= 2) { fl++; if (amp > 50) fort++; } }
    return [fl / (W * H) * 100, fort / (W * H) * 100, W, H]; });
  console.log(`scintillement ${nom} (${preset}, ${r[2]}x${r[3]}) : ${f(r[0], 3)} % des pixels clignotent (>20), dont ${f(r[1], 3)} % fort (>50)`); await p.close(); } }
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
