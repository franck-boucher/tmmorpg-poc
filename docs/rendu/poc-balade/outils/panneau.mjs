// Capture de l'interface : panneau de réglages avec deux sections ouvertes, compteur, aide. usage : node outils/panneau.mjs <fichier.png>
import { ouvrir, page, pause } from './chrome.mjs';
const browser = await ouvrir(), err = [], p = await page(browser, 'defaut=1', err); await pause(1500);
await p.evaluate(() => { for (const t of document.querySelectorAll('.lil-gui .title')) if (['Teinte', 'Personnage', 'Image'].includes(t.textContent.trim())) t.click(); }); await pause(2600);
await p.screenshot({ path: process.argv[2] || 'captures/panneau.png' });
// le bouton « Réinitialiser » et la sauvegarde locale
const r = await p.evaluate(async () => { const C = [...document.querySelectorAll('.lil-gui .controller')], sl = C.find(c => c.textContent.includes('force du doré')).querySelector('input'); sl.value = '0.9'; sl.dispatchEvent(new Event('input', { bubbles: true })); sl.dispatchEvent(new Event('change', { bubbles: true })); sl.blur();
  await new Promise(r => setTimeout(r, 300)); const k = Object.keys(localStorage).find(k => k.startsWith('poc-balade')), avant = JSON.parse(localStorage.getItem(k)).teinte.dore;
  [...document.querySelectorAll('.lil-gui button')].find(b => b.textContent.includes('Réinitialiser')).click(); await new Promise(r => setTimeout(r, 300)); return { avant, apres: JSON.parse(localStorage.getItem(k)).teinte.dore }; });
console.log('doré réglé à', r.avant, 'puis réinitialisé à', r.apres, r.avant === 0.9 && r.apres !== 0.9 ? 'OK' : 'ÉCHEC');
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'aucune erreur console'); await browser.close();
