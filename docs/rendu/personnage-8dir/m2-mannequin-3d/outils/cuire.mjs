// Cuisson des sprites : photographie le mannequin riggé sous 8 directions, image par image (couleur + normales).
// Usage : node outils/cuire.mjs   (serveur : python3 -m http.server 8822 dans le dossier). Sortie : rendus/*.png + rendus/cuisson.json
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const K = 8, CELL = 96, TAILLE = K * CELL;        // 8 pixels rendus par pixel de sprite, cellule de 96 x 96 pixels de sprite
const AX = 48, AY = 84;                           // ancre (point du sol sous le personnage) dans la cellule, en pixels de sprite
const PITCH = 20, H_PX = 63;                      // plongée de la caméra du jeu ; hauteur visée de la pose d'attente vue de face (63 px comme en finale)
const DIRS = { S: 0, SE: 45, E: 90, NE: 135, N: 180, NO: 225, O: 270, SO: 315 };   // angle du personnage ; S = face à la caméra
const ANIMS = {
  // attente : la pose de repos du modèle (le clip « Idle » fourni est trop voûté), bras de l'épée baissé, plus une respiration par os
  // (le torse descend d'un pixel, puis la tête, avec un temps de retard)
  attente: { glb: 'gardien-marche.glb', clip: -1, temps: [0, 0, 0, 0], ips: 4, souffle: [[0, 0], [1, 0], [1, 1], [0, 1]], repos: true, osMonde: { RightArm: [0, 0, 1, 24], RightForeArm: [1, 0, 0, -14] } },
  marche: { glb: 'gardien-marche.glb', clip: 0, temps: [0, 1, 2, 3, 4, 5, 6, 7].map(i => i / 8), ips: 7.5 },   // cycle complet : 8 images
};
// bras du bouclier : figé dans sa pose de repos, un peu baissé et tourné vers l'avant (sinon l'animation générique amène le bouclier devant le visage)
const PORT = { fige: ['LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand'], osMonde: { LeftArm: [0, 0, 1, -18], LeftForeArm: [0, 1, 0, -35] } };
const PX_M = 0.0285;   // un pixel de sprite en mètres
const opts = (a, i) => ({ fige: PORT.fige, repos: a.repos, osMonde: { ...PORT.osMonde, ...(a.osMonde || {}) }, ancre: a.ancre, osPosMonde: a.souffle ? { Spine02: [0, -PX_M * a.souffle[i][0], 0], Head: [0, -PX_M * a.souffle[i][1], 0] } : undefined });
const t0 = Date.now();
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[erreur]', e.message));
await p.goto(`http://localhost:8822/outils/cuisson.html?taille=${TAILLE}`); await p.waitForFunction('window.pret');
fs.mkdirSync('rendus', { recursive: true });
const meta = { K, CELL, AX, AY, PITCH, dirs: DIRS, anims: {} };
// ancre et foulée, mesurées sur le squelette
for (const [nom, a] of Object.entries(ANIMS)) {
  const info = await p.evaluate((n, f) => window.charge(n, '../assets/glb/' + f, 1.84), nom, a.glb);
  // le rig automatique tord le bouclier comme du caoutchouc : on l'attache en bloc à l'avant-bras (tout ce qui dépasse x = 0,54 m en pose de repos)
  const rg = await p.evaluate(n => window.rigidifie(n, [{ os: 'LeftForeArm', min: [0.54, 0, -2], max: [2, 3, 2] }]), nom); if (nom === 'marche') console.log('bouclier rigide :', JSON.stringify(rg));
  const N = 32, tr = await p.evaluate((n, N, PORT, clip) => { const o = []; for (let i = 0; i < N; i++) { window.pose(n, clip, i / N, PORT); o.push(window.posOs(['Hips', 'LeftFoot', 'RightFoot'])); } return o; }, nom, N, { ...opts(a, 0), ancre: [0, 0] }, a.clip);
  a.ancre = [tr.reduce((s, q) => s + q.Hips[0], 0) / N, tr.reduce((s, q) => s + q.Hips[2], 0) / N];
  a.duree = a.clip < 0 ? 0 : info.clips[a.clip].duree;
  if (nom === 'marche') { // foulée : vitesse du pied posé (le plus bas des deux), moyennée sur le cycle
    let d = 0; for (let i = 0; i < N; i++) { const q = tr[i], r = tr[(i + 1) % N], g = q.LeftFoot[1] < q.RightFoot[1] ? 'LeftFoot' : 'RightFoot'; const dz = q[g][2] - r[g][2]; if (dz > 0) d += dz; }
    a.foulee = d; }
}
// échelle : la pose d'attente vue de face doit faire H_PX pixels de sprite
let ppm = 34;
for (let tour = 0; tour < 3; tour++) {
  const bo = await p.evaluate((o, ppm, CELL, AY, PITCH) => { window.pose('attente', -1, 0, o); const demi = CELL / 2 / ppm, cy = (AY - CELL / 2) / ppm / Math.cos(PITCH * Math.PI / 180); window.photo(0, PITCH, demi, cy); return window.boite(); }, opts(ANIMS.attente, 0), ppm, CELL, AY, PITCH);
  const h = (bo[3] - bo[1]) / K; console.log('calibrage', ppm.toFixed(2), 'px/m ->', h.toFixed(2), 'px'); ppm *= H_PX / h;
}
meta.ppm = ppm;
const sauve = (f, u) => fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64'));
for (const [nom, a] of Object.entries(ANIMS)) {
  meta.anims[nom] = { n: a.temps.length, ips: a.ips, dureeClip: a.duree, ancre: a.ancre, foulee: a.foulee || 0 };
  for (const [d, yaw] of Object.entries(DIRS)) for (let i = 0; i < a.temps.length; i++) {
    const [c, n] = await p.evaluate((nom, u, o, yaw, ppm, CELL, AY, PITCH, clip) => { window.pose(nom, clip, u, o); const demi = CELL / 2 / ppm, cy = (AY - CELL / 2) / ppm / Math.cos(PITCH * Math.PI / 180); return [window.photo(yaw, PITCH, demi, cy, 'couleur'), window.photo(yaw, PITCH, demi, cy, 'normale')]; }, nom, a.temps[i], opts(a, i), yaw, ppm, CELL, AY, PITCH, a.clip);
    sauve(`rendus/${nom}_${d}_${i}.png`, c); sauve(`rendus/${nom}_${d}_${i}_n.png`, n);
  }
}
meta.secondes = (Date.now() - t0) / 1000;
fs.writeFileSync('rendus/cuisson.json', JSON.stringify(meta, null, 1));
console.log('cuit en', meta.secondes.toFixed(1), 's ; foulée', meta.anims.marche.foulee.toFixed(3), 'm par cycle ; ppm', ppm.toFixed(2));
await b.close();
