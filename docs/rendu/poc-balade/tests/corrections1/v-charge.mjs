// Chaque variante de réglage se charge-t-elle sans erreur ? (le test 1 a planté sur l'une d'elles pendant les corrections)
import { ouvrir } from './lib.mjs';
const b = await ouvrir();
for (const extra of ['', '&qualite.occlusion=0', '&qualite.anticrenelage=0', '&ombres.actives=0', '&qualite.lampes=0', '&preset=bas', '&preset=moyen', '&heure=nuit', '&heure=gris', '&perso.methode=m1']) {
  const p = await b.newPage(), err = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') err.push(m.text().slice(0, 700)); }); p.on('pageerror', e => err.push('EXC ' + e.message));
  await p.goto('http://localhost:8820/?defaut=1&ui=0&t=12&x=0&z=5' + extra); let ok = true;
  try { await p.waitForFunction('window.__pret === true && window.__etat', { timeout: 15000 }); } catch { ok = false; }
  console.log(ok ? 'OK    ' : 'ÉCHEC ', extra || '(défaut)', err.length ? '\n   ' + err.join('\n   ') : ''); await p.close();
}
await b.close();
