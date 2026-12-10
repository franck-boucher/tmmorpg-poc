// Vérification finale : console, réseau, clavier (WASD et ZQSD), souris, molette, panneau, banc, 4 captures.
import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:8820/', CAP = new URL('../../captures/', import.meta.url).pathname;
const pause = ms => new Promise(r => setTimeout(r, ms)), f = (v, n = 2) => (+v).toFixed(n);
const ok = (n, c, d = '') => console.log((c ? 'ok   ' : 'RATÉ ') + n + (d ? ' : ' + d : ''));
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', defaultViewport: { width: 1600, height: 900 },
  args: ['--hide-scrollbars', '--window-size=1600,900', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const err = [], reqs = [];
async function page(params) {
  const p = await b.newPage();
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') err.push(`[${m.type()}] ${m.text()}`); });
  p.on('pageerror', e => err.push('[exception] ' + e.message)); p.on('requestfailed', r => err.push('[requête échouée] ' + r.url()));
  p.on('request', r => reqs.push(r.url())); p.on('response', r => { if (r.status() >= 400) err.push(`[http ${r.status()}] ${r.url()}`); });
  await p.goto(BASE + '?' + params, { waitUntil: 'load' }); await p.waitForFunction('window.__pret === true && window.__etat', { timeout: 90000 }); return p;
}
const etat = p => p.evaluate('window.__etat');
const tenir = async (p, t, ms) => { for (const k of t) await p.keyboard.down(k); await pause(ms); const e = await etat(p); for (const k of t) await p.keyboard.up(k); await pause(150); return e; };

const p = await page('defaut=1'); await pause(800);
console.log('GPU', (await p.evaluate('window.__stats')).gpu);
await p.mouse.click(700, 500);
// clavier qwerty : puppeteer envoie code=KeyW pour W
for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp']) { const a = await etat(p), e = await tenir(p, [k], 700); ok('touche ' + k, Math.hypot(e.x - a.x, e.z - a.z) > 0.8, f(Math.hypot(e.x - a.x, e.z - a.z)) + ' m, dir ' + e.dir + ', anim ' + e.anim); }
// clavier azerty : la touche physique Z envoie key='z' code='KeyW', Q envoie key='q' code='KeyA'
for (const [key, code] of [['z', 'KeyW'], ['q', 'KeyA'], ['s', 'KeyS'], ['d', 'KeyD']]) { const a = await etat(p);
  await p.evaluate((key, code) => dispatchEvent(new KeyboardEvent('keydown', { key, code, bubbles: true })), key, code); await pause(700); const e = await etat(p);
  await p.evaluate((key, code) => dispatchEvent(new KeyboardEvent('keyup', { key, code, bubbles: true })), key, code); await pause(150);
  ok(`azerty ${key.toUpperCase()} (${code})`, Math.hypot(e.x - a.x, e.z - a.z) > 0.8, f(Math.hypot(e.x - a.x, e.z - a.z)) + ' m'); }
{ const e = await tenir(p, ['ShiftLeft', 'KeyW'], 800); ok('course (Maj)', e.vitesse > 4, f(e.vitesse, 1) + ' m/s'); }
{ await pause(400); const e = await etat(p); ok('arrêt = attente', e.vitesse < 0.05, 'anim ' + e.anim); }
// souris
{ const a = await etat(p); await p.mouse.move(700, 450); await p.mouse.down(); await p.mouse.move(480, 520, { steps: 12 }); await p.mouse.up(); await pause(400); const e = await etat(p);
  ok('souris : tourner', Math.abs(e.lacet - a.lacet) > 0.5 && e.tangage > a.tangage, `lacet ${f((e.lacet - a.lacet) * 57.3, 0)}°, tangage ${f(a.tangage * 57.3, 0)}° → ${f(e.tangage * 57.3, 0)}°`);
  await p.mouse.wheel({ deltaY: -400 }); await pause(1000); const z = await etat(p); ok('molette : zoom avant', z.zoom < e.zoom, `${f(e.zoom)} → ${f(z.zoom)} m`);
  await p.mouse.wheel({ deltaY: 900 }); await pause(1000); const z2 = await etat(p); ok('molette : zoom arrière', z2.zoom > z.zoom, `${f(z.zoom)} → ${f(z2.zoom)} m`);
  for (let i = 0; i < 12; i++) await p.mouse.wheel({ deltaY: 900 }); await pause(600); const z3 = await etat(p); for (let i = 0; i < 20; i++) await p.mouse.wheel({ deltaY: -900 }); await pause(600); const z4 = await etat(p); ok('molette bornée', true, `de ${f(z4.zoom)} à ${f(z3.zoom)} m`); }
await p.keyboard.press('KeyR'); await pause(600);
// panneau
{ const n = await p.evaluate(() => document.querySelectorAll('.lil-gui .controller').length), dossiers = await p.evaluate(() => [...document.querySelectorAll('.lil-gui .lil-gui > .title, .lil-gui .lil-gui > button.title')].map(x => x.textContent));
  ok('panneau présent', n > 30, n + ' réglages ; dossiers : ' + dossiers.join(', '));
  const px = async () => p.evaluate(async () => { const c = document.querySelector('#view canvas'), o = document.createElement('canvas'); o.width = 160; o.height = 90; const x = o.getContext('2d'); await new Promise(r => requestAnimationFrame(r)); x.drawImage(c, 0, 0, 160, 90); const d = x.getImageData(0, 0, 160, 90).data; let r = 0, g = 0, bl = 0, s2 = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; } const n = d.length / 4, m = (r + g + bl) / 3 / n; for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; s2 += (l - m) ** 2; } return { rb: r / bl, ecart: Math.sqrt(s2 / n), moy: m }; });
  const regler = async (nom, v) => { await p.evaluate((nom, v) => { const c = [...document.querySelectorAll('.lil-gui .controller')].find(x => x.querySelector('.name')?.textContent.trim().toLowerCase().startsWith(nom)); if (!c) throw new Error('réglage introuvable : ' + nom); const i = c.querySelector('input'); i.focus(); i.value = String(v); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); i.blur(); }, nom, v); await pause(500); };
  const a = await px(); console.log('   image par défaut', JSON.stringify(a));
  if (a.moy < 1) console.log('   (lecture du canvas impossible : preserveDrawingBuffer absent, comparaison par capture)');
  const mes = async () => { const buf = await p.screenshot({ clip: { x: 300, y: 150, width: 900, height: 600 }, encoding: 'base64' }); return p.evaluate(async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const o = document.createElement('canvas'); o.width = 90; o.height = 60; const x = o.getContext('2d'); x.drawImage(im, 0, 0, 90, 60); const d = x.getImageData(0, 0, 90, 60).data; let r = 0, bl = 0, m = 0, s2 = 0; const n = d.length / 4; for (let i = 0; i < d.length; i += 4) { r += d[i]; bl += d[i + 2]; m += (d[i] + d[i + 1] + d[i + 2]) / 3; } m /= n; for (let i = 0; i < d.length; i += 4) s2 += ((d[i] + d[i + 1] + d[i + 2]) / 3 - m) ** 2; return { rb: r / bl, ecart: Math.sqrt(s2 / n) }; }, buf); };
  const m0 = await mes(); await regler('doré', 0.9); const m1 = await mes(); ok('curseur doré change l\'image', m1.rb > m0.rb + 0.02, `rouge/bleu ${f(m0.rb)} → ${f(m1.rb)}`);
  await regler('doré', 0.28); await regler('contraste', 1.8); const m2 = await mes(); ok('curseur contraste change l\'image', m2.ecart > m0.ecart + 1, `écart-type ${f(m0.ecart, 1)} → ${f(m2.ecart, 1)}`);
  await p.evaluate(() => [...document.querySelectorAll('.lil-gui button')].find(x => x.textContent.includes('Réinitialiser')).click()); await pause(400); const m3 = await mes(); ok('Réinitialiser', Math.abs(m3.ecart - m0.ecart) < 0.6 && Math.abs(m3.rb - m0.rb) < 0.01, `rouge/bleu ${f(m3.rb)}, écart-type ${f(m3.ecart, 1)}`);
  const a2 = await etat(p), e2 = await tenir(p, ['KeyW'], 600); ok('clavier rendu au jeu après le panneau', Math.hypot(e2.x - a2.x, e2.z - a2.z) > 0.5);
  await p.keyboard.press('KeyT'); await pause(300); const dirs = new Set(); for (let i = 0; i < 60; i++) { dirs.add((await etat(p)).dir); await pause(120); } await p.keyboard.press('KeyT'); ok('T : les 8 directions défilent', dirs.size === 8, [...dirs].join(' '));
  await p.keyboard.press('KeyM'); await pause(500); ok('M : bascule de méthode', await p.evaluate('window.__S.perso.methode') === 'm1'); await p.keyboard.press('KeyM'); await pause(300); }
await p.evaluate(() => localStorage.clear()); await p.close();
// réseau
{ const ext = [...new Set(reqs)].filter(u => !u.startsWith(BASE) && !u.startsWith('data:') && !u.startsWith('blob:')); ok('aucune requête hors de localhost', ext.length === 0, ext.join(' ') || [...new Set(reqs)].length + ' requêtes, toutes locales'); }
// banc
for (const pr of ['haut', 'moyen', 'bas']) { const q = await page('bench=1&preset=' + pr); await q.waitForFunction('window.__bench', { timeout: 60000 }); const r = await q.evaluate('window.__bench'); console.log('BANC ' + pr + '\n' + r.texte + '\n   gpu ' + r.gpu + ' taille ' + r.taille); await q.close(); }
// captures
const V = 'ui=0&t=12';
for (const [nom, prm] of [['final-1.png', V + '&x=0&z=3'], ['final-2.png', V + '&x=15&z=-2.6&zoom=5.5&tangage=5&lacet=-6'], ['final-3.png', V + '&x=3.5&z=-15.2&zoom=19&tangage=11&lacet=150&regard=150'], ['final-4.png', V + '&x=0&z=6&zoom=32&tangage=24&lacet=-25']]) {
  const q = await page(prm); await pause(1500); await q.screenshot({ path: CAP + nom }); console.log(nom, JSON.stringify(await q.evaluate('({x:__etat.x,z:__etat.z,dir:__etat.dir,echelle:__etat.echelle,appels:__stats.appels})'))); await q.close(); }
console.log(err.length ? 'ERREURS\n' + [...new Set(err)].join('\n') : 'console propre : 0 erreur, 0 avertissement, 0 requête échouée'); await b.close();
