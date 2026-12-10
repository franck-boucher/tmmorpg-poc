import { ouvrir, page, pause, etat, shot, f, tenir, CAP } from './lib.mjs';
const b = await ouvrir(), err = [], log = (...a) => console.log(...a);
async function montage(nom, clips, cols, w, h, labels) { const p = await b.newPage(); await p.setViewport({ width: cols * w, height: Math.ceil(clips.length / cols) * h });
  await p.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${cols},${w}px)">` + clips.map((c, i) => `<div style="position:relative;width:${w}px;height:${h}px"><img src="data:image/png;base64,${c}" style="width:${w}px;height:${h}px;image-rendering:pixelated"><span style="position:absolute;left:3px;top:2px;color:#fff;font:11px monospace;text-shadow:0 0 3px #000">${labels[i]}</span></div>`).join('') + '</body>'); await pause(300); await p.screenshot({ path: CAP + nom }); await p.close(); }
const clip = async (p, w = 200, h = 240) => { const e = await etat(p); const x = Math.min(1600 - w, Math.max(0, Math.round(e.ex - w / 2))), y = Math.min(900 - h, Math.max(0, Math.round(e.ey - h + 40))); return [await p.screenshot({ encoding: 'base64', clip: { x, y, width: w, height: h } }), e]; };
const only = process.argv[2] || ''; const T = async (n, fn) => { if (only && !only.split(',').includes(n)) return; try { await fn(); } catch (e) { log('ECHEC', n, e.message); } };
await T('dir', async () => { const p = await page(b, 'defaut=1&ui=0&x=0&z=3&lacet=0&tangage=14&zoom=9', err); await pause(600); const cl = [], lb = [];
  for (let i = 0; i < 8; i++) { await p.evaluate(a => { window.__perso.regardBut = a; }, i * Math.PI / 4); await pause(500); const [c, e] = await clip(p); cl.push(c); lb.push(`arrêt ${e.dir}`); }
  for (const [n, k] of [['S', ['KeyS']], ['SE', ['KeyS', 'KeyD']], ['E', ['KeyD']], ['NE', ['KeyW', 'KeyD']], ['N', ['KeyW']], ['NO', ['KeyW', 'KeyA']], ['O', ['KeyA']], ['SO', ['KeyS', 'KeyA']]]) { for (const t of k) await p.keyboard.down(t); await pause(650); const [c, e] = await clip(p); cl.push(c); lb.push(`marche ${e.dir} ${e.img + 1}/${e.nImg}`); for (const t of k) await p.keyboard.up(t); await pause(250); }
  await p.keyboard.press('KeyM'); await pause(500);
  for (let i = 0; i < 8; i++) { await p.evaluate(a => { window.__perso.regardBut = a; }, i * Math.PI / 4); await pause(500); const [c, e] = await clip(p); cl.push(c); lb.push(`m1 arrêt ${e.dir}`); }
  await montage('c-8dir-entier.png', cl, 8, 200, 240, lb); await p.close(); });
// marche continue : 10 images consécutives (~50 ms d'écart) plein corps, pour voir le cycle
await T('cycle', async () => { const p = await page(b, 'defaut=1&ui=0&x=-8&z=4&lacet=0&tangage=14&zoom=9', err); await pause(600); await p.keyboard.down('KeyD'); await pause(500); const cl = [], lb = [];
  for (let i = 0; i < 16; i++) { const [c, e] = await clip(p); cl.push(c); lb.push(`${e.dir} ${e.img + 1}/${e.nImg} x${f(e.x)}`); } await p.keyboard.up('KeyD'); await montage('c-cycle-marche-E.png', cl, 8, 200, 240, lb); await p.close(); });
// rotation dans la rue de l'Est : 6 images plein cadre pendant qu'une maison s'efface
await T('fondu', async () => { const p = await page(b, 'defaut=1&ui=0&x=18&z=0&lacet=60&tangage=10&zoom=18', err); await pause(1200); const fs = (await import('node:fs')).default; const names = [];
  for (let i = 0; i < 6; i++) { await p.evaluate(a => { window.__orb.lacet = a / 57.2958; }, 60 + (i + 1) * 12); await pause(90); const n = `c-fondu-${i}.png`; await shot(p, n); names.push(n); }
  log('fondu', names.join(' ')); await p.close(); });
// piège entre le tonneau et le coin du recoin de la cour
await T('piege', async () => { const p = await page(b, 'defaut=1&ui=0&x=-14.6&z=-15&lacet=0&tangage=30&zoom=8', err); await pause(500); let e = await tenir(p, ['KeyS'], 2500); log('piège : après S', f(e.x), f(e.z), e.anim); e = await tenir(p, ['KeyS', 'KeyD'], 1500); log(' après S+D', f(e.x), f(e.z)); await shot(p, 'c-piege.png');
  for (const k of [['KeyW'], ['KeyA'], ['KeyD'], ['KeyW', 'KeyA'], ['KeyW', 'KeyD']]) { const e0 = await etat(p); e = await tenir(p, k, 1200); log(' sortie', k.join('+'), 'déplacement', f(Math.hypot(e.x - e0.x, e.z - e0.z)), '->', f(e.x), f(e.z)); }
  await p.close(); });
// autres pièges trouvés par le balayage : (15.62,-21.83) et (-6.66,-7.38)
await T('piege2', async () => { for (const [x, z, k] of [[16.5, -20.5, ['KeyS', 'KeyA']], [-5.8, -7.4, ['KeyA']]]) { const p = await page(b, `defaut=1&ui=0&x=${x}&z=${z}&lacet=180&tangage=30&zoom=8`, err); await pause(400); let e = await tenir(p, ['ShiftLeft', ...k.map(c => ({ KeyS: 'KeyW', KeyA: 'KeyD', KeyW: 'KeyS', KeyD: 'KeyA' })[c])], 2000); log('piège2 entrée', f(e.x), f(e.z));
  for (const kk of [['KeyW'], ['KeyA'], ['KeyD'], ['KeyS']]) { const e0 = await etat(p); e = await tenir(p, kk, 1000); log(' sortie', kk.join('+'), f(Math.hypot(e.x - e0.x, e.z - e0.z))); } await p.close(); } });
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre'); await b.close();
