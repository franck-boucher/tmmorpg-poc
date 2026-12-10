// Traduit les JSON des deux méthodes (personnage-8dir/m1 et m2, copiés dans outils/source-m*.json) vers le format du POC.
// usage : node outils/atlas-poc.mjs     Sortie : assets/personnage/gardien-m1.json et gardien-m2.json
import { readFileSync, writeFileSync } from 'node:fs';
const ici = new URL('.', import.meta.url).pathname, lire = f => JSON.parse(readFileSync(ici + f, 'utf8'));
const DIRS = ['S', 'SE', 'E', 'NE', 'N', 'NO', 'O', 'SO'], HAUTEUR_M = 1.7, r3 = v => Math.round(v * 1000) / 1000;
const ecrire = (nom, o) => { writeFileSync(ici + '../assets/personnage/' + nom, JSON.stringify(o, null, 1)); console.log(nom, 'foulée', o.animations.marche.metresParCycle, 'm'); };

{ // méthode 2 : mannequin 3D redessiné par l'IA. Une ligne par (animation, direction), images à partir de la colonne 0.
  const s = lire('source-m2.json'), img = (a) => Object.fromEntries(DIRS.map(d => [d, { ligne: s.lignes[`${a}_${d}`], debut: 0, n: s.anims[a].n }]));
  const pxParCycle = s.anims.marche.fouleeM * s.pxParMetre;       // foulée mesurée sur le squelette, en pixels du dessin
  ecrire('gardien-m2.json', { nom: 'gardien', methode: 'm2 : mannequin 3D redessiné par l\'IA', atlas: 'gardien-m2.png', normales: 'gardien-m2_n.png',
    cellule: [s.celluleL, s.celluleH], colonnes: 8, lignes: 16, ancrage: [s.ancre.x, s.celluleH - s.ancre.y], hauteurPx: s.hauteurPx, hauteurM: HAUTEUR_M, directions: DIRS,
    animations: { attente: { ips: s.anims.attente.ips, images: img('attente') }, marche: { metresParCycle: r3(pxParCycle * HAUTEUR_M / s.hauteurPx), pxParCycle: r3(pxParCycle), images: img('marche') } } });
}
{ // méthode 1 : planches IA directes. Une ligne par direction, attente puis marche sur la même ligne.
  const s = lire('source-m1.json'), img = (a) => Object.fromEntries(DIRS.map(d => [d, { ligne: s.directions[d].ligne, debut: s.directions[d][a][0], n: s.directions[d][a].length }]));
  const px = s.animations.marche.avancePxParCycle;
  ecrire('gardien-m1.json', { nom: 'gardien', methode: 'm1 : planches IA directes', eclat: 1.3, atlas: 'gardien-m1.png', normales: 'gardien-m1_n.png',
    cellule: [s.celluleL, s.celluleH], colonnes: 10, lignes: 8, ancrage: [s.ancrage.x, s.celluleH - s.ancrage.y], hauteurPx: s.hauteurPx, hauteurM: HAUTEUR_M, directions: DIRS,
    animations: { attente: { ips: r3(4000 / s.animations.attente.dureeMs), images: img('attente') }, marche: { metresParCycle: r3(px * HAUTEUR_M / s.hauteurPx), pxParCycle: px, images: img('marche') } } });
}
