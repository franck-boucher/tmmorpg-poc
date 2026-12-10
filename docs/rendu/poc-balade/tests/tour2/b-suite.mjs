import { ouvrir, page, pause, etat, shot, f, tenir, CAP } from './lib.mjs';
const b = await ouvrir(), err = [];
const log = (...a) => console.log(...a);
async function montage(nom, clips, cols, w, h, labels) { const p = await b.newPage(); await p.setViewport({ width: cols * w, height: Math.ceil(clips.length / cols) * h });
  await p.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${cols},${w}px)">` + clips.map((c, i) => `<div style="position:relative;width:${w}px;height:${h}px"><img src="data:image/png;base64,${c}" style="width:${w}px;height:${h}px;image-rendering:pixelated"><span style="position:absolute;left:3px;top:2px;color:#fff;font:11px monospace;text-shadow:0 0 3px #000">${labels[i]}</span></div>`).join('') + '</body>'); await pause(300); await p.screenshot({ path: CAP + nom }); await p.close(); }
const clipPerso = async (p, r = 110) => { const e = await etat(p); const x = Math.min(1600 - 2 * r, Math.max(0, Math.round(e.ex - r))), y = Math.min(900 - 2 * r, Math.max(0, Math.round(e.ey - r * 1.5))); return [await p.screenshot({ encoding: 'base64', clip: { x, y, width: 2 * r, height: 2 * r } }), e]; };
const rec = p => p.evaluate(() => { window.__rec = []; let last = -1; const h = () => { const e = window.__etat; if (e.image !== last) { last = e.image; window.__rec.push([performance.now(), e.x, e.y, e.z, e.ex, e.ey, e.dir, e.img, e.anim, e.phase, e.dist, e.affiche, e.vitesse]); } window.__recId = requestAnimationFrame(h); }; h(); });
const stop = p => p.evaluate(() => { cancelAnimationFrame(window.__recId); return window.__rec; });
const only = process.argv[2] || '';
const T = async (n, fn) => { if (only && !only.split(',').includes(n)) return; try { await fn(); } catch (e) { log('ECHEC', n, e.message); } };

await T('press', async () => { const p = await page(b, 'defaut=1&ui=0&x=0&z=-16&lacet=30&tangage=20&zoom=14', err); await pause(500); await p.keyboard.down('KeyW');
  for (let i = 0; i < 7; i++) { await pause(700); const e = await etat(p); log('pressoir', f(e.x), f(e.z), e.anim); if (i === 3) await shot(p, 'b-press-dedans.png'); } await p.keyboard.up('KeyW');
  await p.close(); });

await T('coin', async () => { const p = await page(b, 'defaut=1&ui=0&x=-12&z=-30&lacet=0&tangage=14&zoom=11', err); await pause(500); await p.keyboard.down('KeyW'); await p.keyboard.down('KeyA'); await pause(2500); await rec(p); await pause(1500); const R = await stop(p); await shot(p, 'b-coin.png'); await p.keyboard.up('KeyW'); await p.keyboard.up('KeyA');
  log('coin NO esplanade, poussé en diagonale : anims', [...new Set(R.map(r => r[8]))].join(','), 'dirs', [...new Set(R.map(r => r[6]))].join(','), 'x', f(Math.min(...R.map(r => r[1])), 3), f(Math.max(...R.map(r => r[1])), 3), 'z', f(Math.min(...R.map(r => r[3])), 3), f(Math.max(...R.map(r => r[3])), 3), 'vit max', f(Math.max(...R.map(r => r[12])))); await p.close(); });

// glisser le long d'un mur en diagonale : animation ?
await T('glisse', async () => { const p = await page(b, 'defaut=1&ui=0&x=-3&z=-7.5&lacet=0&tangage=14&zoom=11', err); await pause(500); await p.keyboard.down('KeyW'); await p.keyboard.down('KeyA'); await pause(1500); await rec(p); await pause(1200); const R = await stop(p); await p.keyboard.up('KeyW'); await p.keyboard.up('KeyA');
  log('glisse le long du mur (W+A contre mur maison H1)', 'anims', [...new Set(R.map(r => r[8]))].join(','), 'dir', [...new Set(R.map(r => r[6]))].join(','), 'vitesse', f(R.at(-1)[12]), 'de', f(R[0][1]), f(R[0][3]), 'à', f(R.at(-1)[1]), f(R.at(-1)[3])); await p.close(); });

await T('escalier', async () => { for (const [nom, lacet] of [['dos', 0], ['cote', 90]]) { const p = await page(b, `defaut=1&ui=0&x=0&z=-3.5&lacet=${lacet}&tangage=16&zoom=9`, err); await pause(600);
  await rec(p); await p.keyboard.down(lacet ? 'KeyD' : 'KeyW'); const cl = [], lb = []; await pause(900); for (let i = 0; i < 12; i++) { const [c, e] = await clipPerso(p); cl.push(c); lb.push(`z${f(e.z)} y${f(e.y)} ${e.dir} ${e.img + 1}/${e.nImg}`); await pause(120); } await pause(2500); await p.keyboard.up(lacet ? 'KeyD' : 'KeyW'); await pause(400); const R = await stop(p);
  await montage(`b-escalier-${nom}.png`, cl, 6, 220, 220, lb); await shot(p, `b-escalier-${nom}-fin.png`);
  // régularité : y par image, à-coups d'écran
  let ac = 0, mx = 0, dyMax = 0; for (let i = 2; i < R.length; i++) { const a = Math.hypot(R[i][4] - 2 * R[i - 1][4] + R[i - 2][4], R[i][5] - 2 * R[i - 1][5] + R[i - 2][5]); if (a > 0.6) ac++; mx = Math.max(mx, a); dyMax = Math.max(dyMax, Math.abs(R[i][2] - R[i - 1][2])); }
  log(`escalier ${nom}: fin (${f(R.at(-1)[1])}, ${f(R.at(-1)[3])}, y ${f(R.at(-1)[2])}) ${R.length} img, à-coups écran ${ac} (max ${f(mx)} px/img²), pas vertical max ${f(dyMax * 100, 1)} cm/img, dirs ${[...new Set(R.map(r => r[6]))].join('>')}`); await p.close(); } });

// 8 directions : tour sur place (touche T), zoom proche. 16 clips = toutes les 22,5°
await T('tourT', async () => { const p = await page(b, 'defaut=1&ui=0&x=0&z=3&lacet=0&tangage=14&zoom=7', err); await pause(600); const cl = [], lb = [];
  for (let i = 0; i < 16; i++) { await p.evaluate(a => { window.__perso.regardBut = a; }, i * Math.PI / 8); await pause(450); const [c, e] = await clipPerso(p, 130); cl.push(c); lb.push(`regard ${f(i * 22.5, 0)}° -> ${e.dir}`); }
  await montage('b-8dir-arret.png', cl, 8, 260, 260, lb);
  // touche T réelle
  await p.keyboard.press('KeyT'); await rec(p); await pause(8200); const R = await stop(p); await p.keyboard.press('KeyT'); const seq = []; for (const r of R) if (seq.at(-1) !== r[6]) seq.push(r[6]); log('touche T, 8 s à 45°/s :', seq.join('>'));
  // limites de bascule : clignote-t-il quand le regard est pile entre deux directions ? on balaie finement autour de 22,5°
  const fl = await p.evaluate(async () => { const out = []; for (let a = 15; a <= 30; a += 0.5) { window.__perso.regardBut = a / 57.2958; await new Promise(r => setTimeout(r, 120)); out.push(window.__etat.dir); } return out.join(''); }); log('balayage regard 15..30° :', fl);
  await p.close(); });

// marche dans les 8 directions à zoom 7 : deux phases par direction
await T('marche8', async () => { const p = await page(b, 'defaut=1&ui=0&x=0&z=2&lacet=0&tangage=14&zoom=7', err); await pause(600); const cl = [], lb = [];
  for (const [n, k] of [['N', ['KeyW']], ['NE', ['KeyW', 'KeyD']], ['E', ['KeyD']], ['SE', ['KeyS', 'KeyD']], ['S', ['KeyS']], ['SO', ['KeyS', 'KeyA']], ['O', ['KeyA']], ['NO', ['KeyW', 'KeyA']]]) { for (const t of k) await p.keyboard.down(t); await pause(600); for (let j = 0; j < 2; j++) { const [c, e] = await clipPerso(p, 130); cl.push(c); lb.push(`${n} -> ${e.dir}${e.img + 1}/${e.nImg}`); await pause(170); } for (const t of k) await p.keyboard.up(t); await pause(200); }
  await montage('b-8dir-marche.png', cl, 8, 260, 260, lb); await p.close(); });

// rotation de caméra pendant la marche : 12 clips rapprochés, la direction affichée doit suivre sans clignoter
await T('rotmarche', async () => { const p = await page(b, 'defaut=1&ui=0&x=0&z=0&lacet=0&tangage=14&zoom=9', err); await pause(600); await rec(p); await p.keyboard.down('KeyW'); await p.mouse.move(1200, 450); await p.mouse.down(); const cl = [], lb = [];
  for (let i = 1; i <= 12; i++) { for (let j = 1; j <= 8; j++) { await p.mouse.move(1200 - ((i - 1) * 8 + j) * 6, 450); await pause(16); } const [c, e] = await clipPerso(p); cl.push(c); lb.push(`lacet ${f(e.lacet * 57.3, 0)} ${e.dir} ${e.img + 1}/${e.nImg}`); }
  await p.mouse.up(); await p.keyboard.up('KeyW'); const R = await stop(p); await montage('b-rot-marche.png', cl, 6, 220, 220, lb);
  const seq = []; for (const r of R) if (seq.at(-1) !== r[6]) seq.push(r[6]); let ac = 0, mx = 0; for (let i = 2; i < R.length; i++) { const a = Math.hypot(R[i][4] - 2 * R[i - 1][4] + R[i - 2][4], R[i][5] - 2 * R[i - 1][5] + R[i - 2][5]); if (a > 0.6) ac++; mx = Math.max(mx, a); }
  log('rotation en marchant sur la place : directions', seq.join('>'), `| à-coups écran ${ac}/${R.length} (max ${f(mx)})`); await p.close(); });

// pieds qui glissent : distance parcourue par cycle d'animation, marche et course ; et position écran image par image (caméra qui suit)
await T('pieds', async () => { const p = await page(b, 'defaut=1&ui=0&x=-8&z=4&lacet=0&tangage=14&zoom=7', err); await pause(600);
  for (const [nom, k] of [['marche', ['KeyD']], ['course', ['ShiftLeft', 'KeyD']]]) { await rec(p); for (const t of k) await p.keyboard.down(t); await pause(2600); for (const t of k) await p.keyboard.up(t); const R = (await stop(p)).filter(r => r[8] === 'marche' && r[12] > 1);
    let cyc = 0, d = 0, chg = 0; for (let i = 1; i < R.length; i++) { d += Math.hypot(R[i][1] - R[i - 1][1], R[i][3] - R[i - 1][3]); if (R[i][7] !== R[i - 1][7]) chg++; if (R[i][7] < R[i - 1][7]) cyc++; }
    log(`pieds ${nom}: ${f(d)} m en ${R.length} img, ${chg} changements d'image, ${cyc} cycles -> ${f(d / Math.max(1, cyc))} m par cycle, ${f(d / Math.max(1, chg) * 100, 0)} cm par image d'animation, vitesse ${f(R.at(-1)[12])}`); await pause(500); }
  await p.close(); });

// échelle devant les portes
await T('portes', async () => { for (const [nom, q] of [['H1', 'x=-11.4&z=-5.95&regard=180&lacet=0&tangage=8&zoom=7'], ['H2', 'x=9.65&z=-5.95&regard=180&lacet=0&tangage=8&zoom=7'], ['H1-loin', 'x=-11.4&z=-5.95&regard=0&lacet=0&tangage=12&zoom=16'], ['hotel', 'x=17.7&z=-22.05&regard=180&lacet=0&tangage=8&zoom=8']]) { const p = await page(b, 'defaut=1&ui=0&t=12&' + q, err); await pause(900); await shot(p, `b-porte-${nom}.png`); log('porte', nom, JSON.stringify(await etat(p).then(e => [f(e.x), f(e.z), e.dir]))); await p.close(); } });

// caméra contre un mur / dans une maison / ruelle
await T('murs', async () => { for (const [nom, q] of [['porteH1-cam-dans-maison', 'x=-11.4&z=-5.95&lacet=180&tangage=10&zoom=14'], ['ruelle-90', 'x=-20&z=-7&lacet=90&tangage=10&zoom=14'], ['ruelle-0', 'x=-20&z=-7&lacet=0&tangage=10&zoom=14'], ['pied-esplanade-180', 'x=5&z=-13.3&lacet=180&tangage=10&zoom=14'], ['rueEst-0', 'x=18&z=-2.3&lacet=0&tangage=10&zoom=18'], ['rueEst-180', 'x=18&z=2.3&lacet=180&tangage=10&zoom=18'], ['cour-270', 'x=-27&z=-16&lacet=270&tangage=10&zoom=16'], ['boutEst-90', 'x=27.5&z=0&lacet=90&tangage=10&zoom=16'], ['vigne-bas-180', 'x=0&z=23.5&lacet=0&tangage=6&zoom=16'], ['zoommax-plongee', 'x=0&z=3&lacet=40&tangage=55&zoom=32'], ['zoommin-rasant', 'x=0&z=3&lacet=40&tangage=1&zoom=3.5'], ['zoommax-rasant', 'x=0&z=3&lacet=200&tangage=1&zoom=32'], ['esplanade-vers-sud', 'x=0&z=-17&lacet=180&tangage=8&zoom=20'], ['face-soleil', 'x=0&z=5&lacet=111&tangage=8&zoom=20'], ['place-nord', 'x=0&z=5&lacet=0&tangage=10&zoom=20']]) {
  const p = await page(b, 'defaut=1&ui=0&t=12&' + q, err); await pause(1400); await shot(p, `b-mur-${nom}.png`); const e = await etat(p); log('mur', nom, 'dist', f(e.dist), 'levée', f(e.leve * 57.3, 0)); await p.close(); } });

// heures et qualité
await T('presets', async () => { for (const q of ['heure=gris', 'heure=nuit', 'preset=bas', 'preset=moyen', 'preset=haut']) { const p = await page(b, 'defaut=1&ui=0&t=12&x=0&z=5&lacet=-25&tangage=10&zoom=20&' + q, err); await pause(1200); await shot(p, `b-preset-${q.replace('=', '-')}.png`); log(q, JSON.stringify(await p.evaluate('window.__stats'))); await p.close(); } });

// persistance : on change un réglage par le panneau (DOM), on recharge sans defaut=1
await T('persist', async () => { const p = await page(b, 'defaut=1', err); await pause(800);
  const setNum = (nom, v) => p.evaluate((nom, v) => { const el = [...document.querySelectorAll('.lil-gui .controller')].find(e => e.querySelector('.name')?.textContent === nom); const n = el.querySelector('input'); n.focus(); n.value = v; n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter', bubbles: true })); n.blur(); }, nom, v);
  await setNum('force du doré', 0.8); await setNum('contraste', 1.3); await tenir(p, ['KeyW'], 1500); await pause(1300); const e0 = await etat(p);
  log('avant rechargement', JSON.stringify(await p.evaluate('[window.__S.teinte.dore, window.__S.image.contraste]')), f(e0.x), f(e0.z), f(e0.lacet * 57.3, 0));
  await p.goto('http://localhost:8830/', { waitUntil: 'load' }); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(800); const e1 = await etat(p);
  log('après rechargement (sans paramètre)', JSON.stringify(await p.evaluate('[window.__S.teinte.dore, window.__S.image.contraste]')), f(e1.x), f(e1.z), f(e1.lacet * 57.3, 0)); await shot(p, 'b-persist-recharge.png');
  // Réinitialiser (vrai clic)
  const btn = await p.evaluateHandle(() => [...document.querySelectorAll('.lil-gui button')].find(x => x.textContent.includes('initialiser'))); await btn.click(); await pause(600); const e2 = await etat(p);
  log('après Réinitialiser', JSON.stringify(await p.evaluate('[window.__S.teinte.dore, window.__S.image.contraste, window.__S.heure, window.__S.qualite.preset]')), 'position', f(e2.x), f(e2.z), '(inchangée ?)'); await shot(p, 'b-persist-reinit.png');
  // après le clic sur Réinitialiser, le clavier marche-t-il tout de suite ?
  const e3 = await tenir(p, ['KeyW'], 700); log('W juste après le clic Réinitialiser : déplacement', f(Math.hypot(e3.x - e2.x, e3.z - e2.z)));
  // ouvrir un dossier par vrai clic, glisser un curseur à la souris, puis W
  const tit = await p.evaluateHandle(() => [...document.querySelectorAll('.lil-gui .title')].find(x => x.textContent === 'Image')); await tit.click(); await pause(400);
  const box = await p.evaluate(() => { const el = [...document.querySelectorAll('.lil-gui .controller')].find(e => e.querySelector('.name')?.textContent === 'contraste').querySelector('.slider, .lil-slider'); const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
  await p.mouse.move(box[0] + box[2] * 0.2, box[1] + box[3] / 2); await p.mouse.down(); await p.mouse.move(box[0] + box[2] * 0.95, box[1] + box[3] / 2, { steps: 8 }); await p.mouse.up(); await pause(300);
  log('curseur contraste glissé à la souris ->', await p.evaluate('window.__S.image.contraste')); await shot(p, 'b-panneau-ouvert.png'); const e4 = await etat(p); const e5 = await tenir(p, ['KeyW'], 700); log('W juste après le curseur : déplacement', f(Math.hypot(e5.x - e4.x, e5.z - e4.z)));
  // glisser la caméra en partant du panneau ? molette sur le panneau ?
  const z0 = (await etat(p)).zoom; await p.mouse.move(1450, 200); await p.mouse.wheel({ deltaY: 300 }); await pause(300); log('molette au-dessus du panneau : zoom', f(z0), '->', f((await etat(p)).zoom));
  await p.close(); });
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre'); await b.close();
