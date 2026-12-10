import { ouvrir, page, pause, etat, tenir, shot, f } from './lib.mjs';
const b = await ouvrir(), err = [];
const LS = p => p.evaluate(() => JSON.parse(localStorage.getItem('poc-balade-reglages-v4') || 'null'));
const ctrl = (p, nom) => p.evaluateHandle(nom => [...document.querySelectorAll('.lil-gui .controller')].find(e => e.querySelector('.name')?.textContent === nom), nom);
const ouvreDossier = (p, t) => p.evaluate(t => { const el = [...document.querySelectorAll('.lil-gui .title')].find(e => e.textContent === t); if (el.closest('.lil-gui').classList.contains('closed')) el.click(); }, t);
// --- A. vraie souris sur le panneau : ouvrir « Teinte », glisser « force du doré » ---
let p = await page(b, 'x=0&z=5&lacet=111&tangage=8&zoom=20', err); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(800);
await p.evaluate(() => { const n = document.querySelectorAll('.lil-gui .controller').length; }); 
await shot(p, '07-face-soleil-defaut.png');
await ouvreDossier(p, 'Teinte'); await ouvreDossier(p, 'Image'); await pause(300);
let h = await ctrl(p, 'force du doré'); let bx = await (await h.$('.slider')).boundingBox(); console.log('slider doré', JSON.stringify(bx));
await p.mouse.move(bx.x + bx.width * 0.28, bx.y + bx.height / 2); await p.mouse.down(); await p.mouse.move(bx.x + bx.width * 0.98, bx.y + bx.height / 2, { steps: 8 }); await p.mouse.up(); await pause(300);
console.log('doré après glisser souris :', (await p.evaluate('window.__S.teinte.dore')), ' sauvegardé :', (await LS(p))?.teinte?.dore); await shot(p, '07-face-soleil-dore-1.png');
// molette au-dessus du panneau : zoome-t-elle la caméra ? fait-elle défiler le panneau ?
let z0 = (await etat(p)).zoom; await p.mouse.move(bx.x + 50, bx.y); await p.mouse.wheel({ deltaY: 300 }); await pause(300); console.log('molette sur le panneau : zoom', f(z0), '->', f((await etat(p)).zoom));
// glisser depuis le panneau vers la scène : la caméra tourne-t-elle ?
// touches pendant que le curseur vient d'être utilisé : W marche-t-il encore ?
let a = await etat(p); let c = await tenir(p, ['KeyW'], 600); console.log('W après avoir glissé un curseur : déplacement', f(Math.hypot(c.x - a.x, c.z - a.z)));
// clic dans le champ numérique puis W
const inp = await h.$('input'); await inp.click(); a = await etat(p); c = await tenir(p, ['KeyW'], 600); console.log('W avec le champ numérique actif : déplacement', f(Math.hypot(c.x - a.x, c.z - a.z)), '| champ =', await p.evaluate(e => e.value, inp), '| focus:', await p.evaluate('document.activeElement.tagName'));
await p.keyboard.press('Escape'); await p.mouse.click(600, 500); 
// liste déroulante « Heure » : choisir nuit à la souris/clavier, puis touches W A S D M H
const sel = await p.$('.lil-gui select'); await sel.select('nuit aux lanternes'); await pause(900); await shot(p, '07-nuit.png'); console.log('heure =', await p.evaluate('window.__S.heure'), 'dore', await p.evaluate('window.__S.teinte.dore'));
await sel.focus(); a = await etat(p); const S0 = await p.evaluate('JSON.stringify([window.__S.heure, window.__S.perso.methode, window.__S.affichage.aide])');
for (const k of ['KeyJ', 'KeyF']) { await p.keyboard.press(k); await pause(200); }
console.log('liste Heure active, touches J puis F : heure =', await p.evaluate('window.__S.heure'), '(avant : nuit)');
await sel.select('jour gris'); await pause(900); await shot(p, '07-gris.png');
await sel.select('fin de journée'); await pause(600); console.log('retour fin de journée : dore =', await p.evaluate('window.__S.teinte.dore'), '(j\'avais mis ~1 à la main : le changement d\'heure écrase les réglages de teinte)');
// qualité : liste active puis H/M/B
await ouvreDossier(p, 'Qualité'); h = await ctrl(p, 'préréglage'); const sq = await h.$('select'); await sq.focus(); await p.keyboard.press('KeyB'); await pause(500); console.log('liste Qualité active + touche B : preset =', await p.evaluate('window.__S.qualite.preset'));
await p.keyboard.press('KeyM'); await pause(500); console.log(' + touche M : preset =', await p.evaluate('window.__S.qualite.preset'), 'méthode perso =', await p.evaluate('window.__S.perso.methode'));
await sq.select('haut'); await p.mouse.click(600, 500); await pause(300);
// --- B. persistance ---
h = await ctrl(p, 'contraste'); bx = await (await h.$('.slider')).boundingBox(); await p.mouse.click(bx.x + bx.width * 0.9, bx.y + bx.height / 2); await pause(200);
const avant = await p.evaluate('JSON.stringify(window.__S)'); await p.reload(); await p.waitForFunction('window.__pret === true && window.__etat'); await pause(600);
const apres = await p.evaluate('JSON.stringify(window.__S)'); console.log('rechargement : réglages identiques ?', avant === apres, '| contraste', JSON.parse(apres).image.contraste, 'méthode', JSON.parse(apres).perso.methode);
console.log('  position/caméra gardées au rechargement ?', JSON.stringify(await p.evaluate('[window.__etat.x, window.__etat.z, window.__etat.zoom]')));
console.log('  panneau : valeur affichée du contraste =', await p.evaluate(() => [...document.querySelectorAll('.lil-gui .controller')].find(e => e.querySelector('.name')?.textContent === 'contraste').querySelector('input').value), '| dossiers ouverts gardés ?', await p.evaluate(() => [...document.querySelectorAll('.lil-gui .lil-gui:not(.closed) > .title')].map(e => e.textContent).join(',')));
// --- C. Réinitialiser ---
await p.evaluate(() => [...document.querySelectorAll('.lil-gui button')].find(e => e.textContent.includes('Réinitialiser')).click()); await pause(700);
const def = await p.evaluate(async () => { const m = await import('./js/reglages.js'); return JSON.stringify(m.DEFAUT); }); const cur = await p.evaluate('JSON.stringify(window.__S)');
console.log('Réinitialiser : S == DEFAUT ?', def === cur); if (def !== cur) { const A = JSON.parse(def), B = JSON.parse(cur); for (const k in B) for (const j in (typeof B[k] === 'object' ? B[k] : {})) if (JSON.stringify(A[k]?.[j]) !== JSON.stringify(B[k][j])) console.log('   diffère :', k, j, A[k]?.[j], B[k][j]); }
console.log('  liste Heure affichée :', await p.evaluate(() => document.querySelector('.lil-gui select').value));
// touches P, H, T, M
await p.mouse.click(600, 500); await p.keyboard.press('KeyP'); await pause(100); console.log('P : panneau', await p.evaluate(() => document.querySelector('.lil-gui.root').style.display)); await p.keyboard.press('KeyP');
await p.keyboard.press('KeyT'); await pause(1500); const e1 = await etat(p); await pause(1000); const e2 = await etat(p); console.log('T : regard tourne', f(e1.regard), '->', f(e2.regard), 'dir', e1.dir, e2.dir); await p.keyboard.press('KeyT');
// T actif puis marche : le perso reprend-il son tour après ?
// --- D. perte de focus pendant une touche tenue ---
await p.keyboard.down('KeyW'); await pause(300); await p.evaluate(() => window.dispatchEvent(new Event('blur'))); await pause(500); a = await etat(p); await pause(400); c = await etat(p); console.log('blur pendant W : continue de marcher ?', f(Math.hypot(c.x - a.x, c.z - a.z)), '(0 attendu, puis il faut relâcher/rappuyer)'); await p.keyboard.up('KeyW');
// Cmd tenu : touche coincée ?
await p.keyboard.down('KeyD'); await pause(200); await p.keyboard.down('MetaLeft'); await p.keyboard.up('KeyD'); await p.keyboard.up('MetaLeft'); await pause(500); a = await etat(p); await pause(400); c = await etat(p); console.log('D relâché pendant Cmd : touche coincée ?', f(Math.hypot(c.x - a.x, c.z - a.z)));
// redimensionnement de la fenêtre
await p.setViewport({ width: 1100, height: 700 }); await pause(600); console.log('redimension 1100x700 : taille rendu', JSON.stringify((await etat(p)).mes?.taille), 'canvas', await p.evaluate(() => { const c = document.querySelector('#view canvas'); return [c.width, c.height, c.clientWidth, c.clientHeight]; })); await shot(p, '07-redim.png');
await p.setViewport({ width: 500, height: 800 }); await pause(600); await shot(p, '07-etroit.png');
console.log(err.length ? 'ERREURS\n' + err.join('\n') : 'console propre'); await b.close();
