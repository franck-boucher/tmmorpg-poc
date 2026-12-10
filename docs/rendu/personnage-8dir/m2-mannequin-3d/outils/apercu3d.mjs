// Aperçu rapide d'un GLB sous 8 directions (contrôle avant de payer le rig). Usage : node outils/apercu3d.mjs <glb relatif au dossier> <sortie.png> [yaw0]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [glb, sortie, yaw0 = '0'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
const p = await b.newPage(); p.on('console', m => console.log('[page]', m.text())); p.on('pageerror', e => console.log('[erreur]', e.message));
await p.goto('http://localhost:8822/outils/cuisson.html?taille=384'); await p.waitForFunction('window.pret');
const info = await p.evaluate((g, y) => window.charge('m', '../' + g, 1.84, +y), glb, yaw0);
console.log(JSON.stringify({ ...info, os: info.os.length + ' os : ' + info.os.join(' ') }));
const urls = await p.evaluate(() => { window.pose('m', -1, 0); const r = []; for (let i = 0; i < 8; i++) r.push(window.photo(-i * 45, 22, 1.25, 0.95)); return r; });
const html = '<body style="margin:0;background:#7a7f86;display:grid;grid-template-columns:repeat(4,384px)">' + urls.map(u => `<img src="${u}">`).join('') + '</body>';
const q = await b.newPage(); await q.setViewport({ width: 1536, height: 768 }); await q.setContent(html); await new Promise(r => setTimeout(r, 400)); await q.screenshot({ path: sortie });
await b.close();
