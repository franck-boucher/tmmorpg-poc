// Test automatique des contrôles, avec la vraie carte graphique : touches maintenues, glisser de souris, molette, touche H.
// usage : node outils/test-controles.mjs   (serveur : ./lancer.sh)   Sortie : une ligne par vérification, et les erreurs de console.
import { ouvrir, page, pause } from './chrome.mjs';
const browser = await ouvrir(), err = [], p = await page(browser, 'defaut=1&x=0&z=3', err);
const etat = () => p.evaluate('window.__etat'); let ok = true;
const verifie = (nom, cond, detail) => { console.log((cond ? 'OK     ' : 'ÉCHEC  ') + nom + (detail ? '  (' + detail + ')' : '')); if (!cond) ok = false; };
const tenir = async (touches, ms) => { for (const t of touches) await p.keyboard.down(t); await pause(ms); const e = await etat(); for (const t of touches) await p.keyboard.up(t); await pause(150); return e; };
await pause(600);
let a = await etat(), b = await tenir(['KeyW'], 1200);
verifie('W (Z en azerty) avance vers le fond', b.z < a.z - 1.8 && Math.abs(b.x - a.x) < 0.3, `z ${a.z.toFixed(2)} -> ${b.z.toFixed(2)}`); verifie("animation de marche pendant l'appui", b.anim === 'marche');
a = await etat(); verifie("retour à l'attente au relâchement", a.anim === 'attente');
b = await tenir(['KeyS'], 800); verifie('S recule', b.z > a.z + 1.1, `z ${a.z.toFixed(2)} -> ${b.z.toFixed(2)}`);
a = await etat(); b = await tenir(['KeyA'], 800); verifie('A (Q en azerty) va à gauche', b.x < a.x - 1.1, `x ${a.x.toFixed(2)} -> ${b.x.toFixed(2)}`); verifie('le personnage regarde à gauche (direction O)', b.dir === 'O', b.dir);
a = await etat(); b = await tenir(['KeyD'], 800); verifie('D va à droite', b.x > a.x + 1.1, `x ${a.x.toFixed(2)} -> ${b.x.toFixed(2)}`); verifie('le personnage regarde à droite (direction E)', b.dir === 'E', b.dir);
a = await etat(); b = await tenir(['ArrowUp'], 600); verifie('flèche haut avance', b.z < a.z - 0.8);
a = await etat(); b = await tenir(['ShiftLeft', 'KeyW'], 600); const c = await etat(); verifie('Maj fait courir (plus vite que la marche)', a.z - b.z > 2.2, `${((a.z - b.z) / 0.6).toFixed(1)} m/s`);
a = await etat(); b = await tenir(['KeyW', 'KeyD'], 600); verifie('diagonale W + D', b.x > a.x + 0.5 && b.z < a.z - 0.5, b.dir);
// souris : glisser à gauche puis vers le bas
a = await etat(); await p.mouse.move(800, 450); await p.mouse.down(); await p.mouse.move(600, 450, { steps: 12 }); await p.mouse.up(); await pause(200); b = await etat();
verifie('glisser horizontal (bouton gauche) tourne la caméra', Math.abs(b.lacet - a.lacet) > 0.8, `lacet ${a.lacet.toFixed(2)} -> ${b.lacet.toFixed(2)}`);
a = b; await p.mouse.move(800, 450); await p.mouse.down({ button: 'right' }); await p.mouse.move(800, 560, { steps: 10 }); await p.mouse.up({ button: 'right' }); await pause(200); b = await etat();
verifie('glisser vertical (bouton droit) change le tangage', b.tangage > a.tangage + 0.3, `tangage ${a.tangage.toFixed(2)} -> ${b.tangage.toFixed(2)}`);
await p.mouse.move(800, 450); await p.mouse.down(); await p.mouse.move(800, -2000, { steps: 20 }); await p.mouse.up(); await pause(100); b = await etat(); verifie('tangage borné vers le bas (vue rasante)', b.tangage > 0 && b.tangage < 0.05, b.tangage.toFixed(3));
await p.mouse.move(800, 450); await p.mouse.down(); await p.mouse.move(800, 3000, { steps: 20 }); await p.mouse.up(); await pause(100); b = await etat(); verifie('tangage borné vers le haut (vue plongeante)', b.tangage > 0.94 && b.tangage < 0.97, b.tangage.toFixed(3));
// déplacement relatif à la caméra : après un demi-tour de caméra, W doit aller dans l'autre sens
await p.evaluate('void 0'); a = await etat(); const l0 = a.lacet; await p.mouse.move(800, 450); await p.mouse.down(); await p.mouse.move(800 - Math.round(Math.PI / 0.0055), 450, { steps: 30 }); await p.mouse.up(); await pause(200);
a = await etat(); b = await tenir(['KeyW'], 700); const av = [-Math.sin(a.lacet), -Math.cos(a.lacet)], dep = [b.x - a.x, b.z - a.z], al = (dep[0] * av[0] + dep[1] * av[1]) / (Math.hypot(...dep) || 1);
verifie('W avance dans le sens du regard de la caméra, après rotation', al > 0.95 || Math.hypot(...dep) < 0.2 ? al > 0.95 : false, `alignement ${al.toFixed(3)}, demi-tour ${(a.lacet - l0).toFixed(2)} rad`);
// molette
a = await etat(); await p.mouse.move(800, 450); for (let i = 0; i < 6; i++) { await p.mouse.wheel({ deltaY: -120 }); await pause(30); } await pause(900); b = await etat();
verifie('molette vers le haut : zoom avant, doux', b.zoom < a.zoom * 0.6 && Math.abs(b.dist - b.zoom) < 0.6, `zoom ${a.zoom.toFixed(1)} -> ${b.zoom.toFixed(1)}, distance réelle ${b.dist.toFixed(1)}`);
for (let i = 0; i < 80; i++) await p.mouse.wheel({ deltaY: 240 }); await pause(1500); b = await etat(); verifie('zoom arrière borné', b.zoom <= 32.01, `zoom ${b.zoom.toFixed(1)}`);
for (let i = 0; i < 80; i++) await p.mouse.wheel({ deltaY: -240 }); await pause(1200); b = await etat(); verifie('zoom avant borné', b.zoom >= 3.49, `zoom ${b.zoom.toFixed(1)}`);
// aide
const vis = () => p.evaluate("getComputedStyle(document.getElementById('aide')).display");
const v0 = await vis(); await p.keyboard.press('KeyH'); await pause(100); const v1 = await vis(); await p.keyboard.press('KeyH'); verifie("H masque l'aide", v0 !== 'none' && v1 === 'none');
// collisions : on fonce dans un mur pendant 3 secondes, on doit rester dans la zone marchable
await p.evaluate('void 0'); b = await tenir(['ShiftLeft', 'KeyW', 'KeyA'], 3000); verifie('on ne traverse pas les murs', Math.abs(b.x) <= 28.01 && b.z >= -32.01 && b.z <= 24.01, `x ${b.x.toFixed(1)} z ${b.z.toFixed(1)} y ${b.y.toFixed(2)}`);
const m = (await etat()).mes; console.log(`mesure : ${m.ips.toFixed(0)} images/s, ${m.moy.toFixed(1)} ms moy., ${m.pire.toFixed(1)} ms pire, ${m.appels} appels, ${Math.round(m.triangles / 1000)}k triangles`);
await p.screenshot({ path: process.argv[2] || 'captures/test-controles.png' });
console.log(err.length ? 'ERREURS CONSOLE\n' + err.join('\n') : 'aucune erreur ni avertissement dans la console');
console.log(ok ? 'TOUT EST BON' : 'AU MOINS UN ÉCHEC'); await browser.close();
