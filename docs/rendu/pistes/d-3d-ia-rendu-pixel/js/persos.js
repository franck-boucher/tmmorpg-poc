// Les six personnages : deux planches IA de trois figurines, découpées, déformées en proportions de sprite, mises à l'échelle.
import { chargerGLB, decouperObjets, normaliser, chibi } from './modeles.js';

export const FICHES = {
  gardien: { planche: 'heros-1', i: 0, hauteur: 1.9, cou: 0.8 }, archere: { planche: 'heros-1', i: 1, hauteur: 1.8, cou: 0.79, gain: 1.3 }, mage: { planche: 'heros-1', i: 2, hauteur: 2.16, cou: 0.7, tete: 1.3 },
  soigneuse: { planche: 'persos-2', i: 0, hauteur: 1.76, cou: 0.8, emissif: (r, g, b) => (r > 0.86 && g > 0.66 && b < 0.55 && r - b > 0.36 ? 1 : 0) },
  oublie: { planche: 'persos-2', i: 1, hauteur: 1.68, cou: 0.78, tete: 1.36, gain: 0.95 },
  chevalier: { planche: 'persos-2', i: 2, hauteur: 2.22, cou: 0.79, tete: 1.34, gain: 0.72, emissif: (r, g, b) => (b > 0.5 && b - r > 0.16 && g > 0.42 ? 1 : 0) },
};
FICHES.mage.emissif = (r, g, b) => (r > 0.74 && g > 0.44 && r - b > 0.42 ? 1 : 0);

export async function chargerPersos(avecChibi = true) {
  const noms = [...new Set(Object.values(FICHES).map(f => f.planche))], out = {};
  const meshes = await Promise.all(noms.map(n => chargerGLB(`assets/glb/${n}.glb`)));
  const parts = Object.fromEntries(noms.map((n, k) => [n, decouperObjets(meshes[k].geometry, 3)]));
  for (const [id, f] of Object.entries(FICHES)) {
    let g = parts[f.planche][f.i]; if (avecChibi) g = chibi(g, { cou: f.cou, tete: f.tete ?? 1.42 });
    out[id] = { geo: normaliser(g, { hauteur: f.hauteur }), map: meshes[noms.indexOf(f.planche)].material.map, fiche: f };
  }
  return out;
}
