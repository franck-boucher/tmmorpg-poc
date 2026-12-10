// Outils communs du testeur (tour 1). Chrome installé, sans écran. GPU réel (Metal) par défaut, logiciel avec { logiciel: true }.
import puppeteer from 'puppeteer-core';
export const BASE = 'http://localhost:8820/';
export const CAP = new URL('./cap/', import.meta.url).pathname;
export async function ouvrir({ logiciel = false, w = 1600, h = 900, args = null } = {}) {
  return puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', defaultViewport: { width: w, height: h },
    args: ['--hide-scrollbars', `--window-size=${w},${h}`, ...(args || (logiciel ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']))] });
}
export async function page(browser, params, erreurs = []) {
  const p = await browser.newPage();
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(`[${m.type()}] ${m.text()}`); });
  p.on('pageerror', e => erreurs.push('[exception] ' + e.message)); p.on('requestfailed', r => erreurs.push('[requête] ' + r.url()));
  await p.goto(BASE + '?' + params, { waitUntil: 'load' });
  await p.waitForFunction('window.__pret === true && window.__etat', { timeout: 90000 });
  return p;
}
export const pause = ms => new Promise(r => setTimeout(r, ms));
export const etat = p => p.evaluate('window.__etat');
export const tenir = async (p, touches, ms) => { for (const t of touches) await p.keyboard.down(t); await pause(ms); const e = await etat(p); for (const t of touches) await p.keyboard.up(t); await pause(120); return e; };
export const shot = (p, nom, clip) => p.screenshot({ path: CAP + nom, ...(clip ? { clip } : {}) });
export const f = (v, n = 2) => (+v).toFixed(n);
