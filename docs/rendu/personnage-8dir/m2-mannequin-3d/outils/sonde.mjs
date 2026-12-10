// Sonde : mesure la trajectoire de la hanche et des pieds pendant le clip de marche (foulée, bouclage). Usage : node outils/sonde.mjs
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[erreur]', e.message));
await p.goto('http://localhost:8822/outils/cuisson.html?taille=64'); await p.waitForFunction('window.pret');
for (const [nom, f] of [['marche', 'gardien-marche.glb']]) {
  const info = await p.evaluate((n, f) => window.charge(n, '../assets/glb/' + f, 1.84), nom, f);
  console.log(nom, JSON.stringify(info.clips), 'échelle', info.echelle.toFixed(3));
  const N = 16, r = await p.evaluate((n, N) => { const o = []; for (let i = 0; i <= N; i++) { window.pose(n, 0, i / N, { surPlace: false }); o.push(window.posOs(['Hips', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase', 'Head'])); } return o; }, nom, N);
  r.forEach((q, i) => console.log(i, Object.entries(q).map(([k, v]) => k.replace('Left', 'G').replace('Right', 'D') + ' ' + v.map(x => x.toFixed(2)).join(',')).join(' | ')));
}
await b.close();
