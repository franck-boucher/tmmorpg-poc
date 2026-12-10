import { ouvrir, page, pause, f } from './lib.mjs';
const b = await ouvrir(); const marche = process.argv[2] === 'w', params = process.argv[3] || 'defaut=1&ui=0&x=0&z=3';
const p = await page(b, params); await pause(800);
await p.evaluate(() => { window.__rec = []; let last = -1; const h = () => { const e = window.__etat, o = window.__orb; if (e.image !== last) { last = e.image; window.__rec.push([e.ex + e.calX, e.ey - e.calY, e.affiche, e.dist, o.lacet * 57.3, o.leve * 57.3, o.dev * 57.3, e.camY - e.camSol, e.x, e.z, o.ratio * o.zl]); } requestAnimationFrame(h); }; h(); });
if (marche) await p.keyboard.down('KeyW');
await p.mouse.move(1400, 450); await p.mouse.down(); for (let i = 1; i <= 120; i++) { await p.mouse.move(1400 - 1142 * i / 120, 450); await pause(marche ? 42 : 33); } await p.mouse.up(); if (marche) await p.keyboard.up('KeyW'); await pause(300);
const R = await p.evaluate('window.__rec'); let nA = 0, nT = 0, mA = 0, mT = 0;
for (let i = 2; i < R.length; i++) { const a = Math.hypot(R[i][0] - 2 * R[i - 1][0] + R[i - 2][0], R[i][1] - 2 * R[i - 1][1] + R[i - 2][1]), t = Math.abs(R[i][2] / R[i - 1][2] - 1); if (a > 0.6) nA++; if (t > 0.03) nT++; mA = Math.max(mA, a); mT = Math.max(mT, t);
  if (a > 4 || t > 0.03) console.log(i, 'acc', f(a, 1), 'taille%', f(t * 100, 1), 'dist', f(R[i - 1][3]), '→', f(R[i][3]), 'lacet', f(R[i][4], 0), 'leve', f(R[i - 1][5], 1), '→', f(R[i][5], 1), 'dev', f(R[i][6], 0), 'h', f(R[i][7]), 'pos', f(R[i][8], 1), f(R[i][9], 1)); }
console.log(`${R.length} img | à-coups ${nA} (max ${f(mA)}) | sauts taille ${nT} (max ${f(mT * 100)} %) | dist ${f(Math.min(...R.map(r => r[3])))}..${f(Math.max(...R.map(r => r[3])))} | dev max ${f(Math.max(...R.map(r => Math.abs(r[6]))), 0)}° | h min ${f(Math.min(...R.map(r => r[7])))}`);
await b.close();
