// Lance le Chrome installé (pas de téléchargement) sans écran, avec la vraie carte graphique (Metal) ou en rendu logiciel.
import puppeteer from 'puppeteer-core';
export const BASE = process.env.BASE || 'http://localhost:8820/';
export async function ouvrir({ logiciel = false, w = 1600, h = 900 } = {}) {
  const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', defaultViewport: { width: w, height: h },
    args: ['--hide-scrollbars', `--window-size=${w},${h}`, ...(logiciel ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])] });
  return browser;
}
export async function page(browser, params, erreurs = []) {
  const p = await browser.newPage();
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|favicon/.test(t)) erreurs.push(`[${m.type()}] ${t}`); } });
  p.on('pageerror', e => erreurs.push('[exception] ' + e.message)); p.on('requestfailed', r => erreurs.push('[requête] ' + r.url()));
  await p.goto(BASE + '?' + params, { waitUntil: 'load' });
  await p.waitForFunction('window.__pret === true && window.__etat', { timeout: 60000 });
  return p;
}
export const pause = ms => new Promise(r => setTimeout(r, ms));
