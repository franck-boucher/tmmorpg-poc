# Provenance des images et du code du POC balade

## Générations IA de ce POC

**0 génération sur un plafond de 8.** Coût : 0 $.
Je n'en ai pas eu besoin : le quartier sort du kit et des matières de la finale, et le personnage est le Gardien déjà fabriqué.

## Corrections tour 1 (10 décembre)

**0 génération sur un plafond de 4.** Coût : 0 $. Tout est du code (caméra, matières, panneau).
Le bouclier du Gardien n'a pas été redessiné : 96 images à refaire, hors de portée de 4 générations.
Nouveau fichier : `js/monde.js`. Image copiée : `captures/cible.png` (copie de `docs/propositions-v2/p2-oubliance/concept-art/01-key-art.png`, pour la planche de comparaison).
Tests : `tests/corrections1/` (scripts du testeur copiés de `tests/tour1/`, plus `v-*.mjs`).

## Corrections tour 2 (10 décembre)

**0 génération sur un plafond de 4.** Coût : 0 $. Tout est du code (collisions, caméra, effacement des maisons, étalonnage, panneau).
Le Gardien n'a pas été refait. Un personnage plus élancé avec un bouclier cohérent demande un nouveau mannequin 3D et une planche par direction :
9 à 12 générations dans la filière `../personnage-8dir/m2-mannequin-3d/` (environ 1,5 à 2 $). Avec 4, on n'obtient qu'un personnage à moitié refait.
Fichiers modifiés : `js/quartier.js`, `js/kit.js`, `js/monde.js`, `js/main.js`, `js/camera.js`, `js/post.js`, `js/reglages.js`, `js/personnage.js`, `index.html`.
Tests : `tests/corrections2/` (scripts du testeur copiés de `tests/tour2/`, plus `vue.mjs`, `look.mjs`, `effet.mjs`, `dbg-tour.mjs`, `orbite.mjs`, `scint.mjs`, `final.mjs`). `tests/corrections2/js-avant/` : le code d'avant ce tour.

## Intégration du personnage en 8 directions (10 décembre)

**0 génération sur un plafond de 6.** Coût : 0 $. Les deux atlas existaient déjà ; je les ai copiés, sans retouche.

| Fichier | Origine | Détail des générations |
|---|---|---|
| `assets/personnage/gardien-m2.png`, `gardien-m2_n.png` | copie de `../personnage-8dir/m2-mannequin-3d/sprites/gardien.png` et `gardien_n.png` | `../personnage-8dir/m2-mannequin-3d/PROVENANCE.md` (12 générations) |
| `assets/personnage/gardien-m1.png`, `gardien-m1_n.png` | copie de `../personnage-8dir/m1-image-ia/sprites/gardien.png` et `gardien_n.png` | `../personnage-8dir/m1-image-ia/PROVENANCE.md` (17 générations) |
| `assets/personnage/gardien-m2.json`, `gardien-m1.json` | écrits par `outils/atlas-poc.mjs` à partir de `outils/source-m2.json` et `source-m1.json` (copies des JSON d'origine) | aucune |
| `assets/personnage/ancien/` | l'ancien Gardien à une direction (piste F), plus utilisé | finale |

## Images reprises de la finale (déjà payées, non recomptées)

Copiées telles quelles depuis `docs/rendu/finale/`. Leur détail (modèle, demandes, coûts) est dans `docs/rendu/finale/PROVENANCE.md`.

| Dossier | Contenu | Origine |
|---|---|---|
| `assets/tex/` | 13 matières et leurs reliefs, fenêtres, portes, feuillages, ciel peint | planches IA `google/nano-banana-2.1/edit` (finale et piste B), nettoyées par `outils/prepare.py` |
| `assets/objets/vigne.png` | carte de vigne | piste B |
| `assets/personnage/gardien*.png` | planche du Gardien : couleur, relief, masque de lumière | piste F, nettoyée par `outils/fabrique.py` |
| `assets/src/` | les 3 images brutes du Gardien (référence, planche d'attaque, planche de marche) | piste F |

Seul fichier nouveau : `assets/personnage/gardien.json`, écrit à la main (il décrit l'atlas pour `js/personnage.js`).

Je n'ai pas copié les autres images brutes de la finale (100 Mo) : elles ne servent pas ici.

## Code repris

- `js/kit.js`, `js/pieces.js`, `js/tex.js`, `js/rng.js` : copiés de la finale. Retouches : ciel répété en miroir, flaques réglables, feuillage adouci, teinte des fenêtres, tons des arbres.
- `js/post.js` : repris de la finale et étendu (étalonnage, rayons liés au soleil, ciel partagé avec la brume).
- `outils/fabrique.py`, `outils/prepare.py` : copiés sans changement. Non relancés.
- Le reste est écrit pour ce POC.

## Bibliothèques

| Fichier | Version | Licence | Rôle |
|---|---|---|---|
| `vendor/three.module.js` | Three.js 0.170.0 | MIT | rendu 3D |
| `vendor/lil-gui.esm.js` | lil-gui 0.20.0 | MIT | panneau de réglages |
| `outils/node_modules/puppeteer-core` | 26.1.0 | Apache 2.0 | tests et captures seulement, pilote le Chrome déjà installé |

Installées par `npm install` dans `outils/`, puis copiées dans `vendor/`. Aucun navigateur téléchargé.

## Notes

- Rien n'a été envoyé à un service extérieur pendant ce POC.
- Aucun jeu existant n'est recréé.
- Avant toute vente : vérifier les conditions d'usage commercial du modèle d'images et prévoir la mention d'usage d'IA sur les boutiques.

## Vérification finale (10 décembre)

**0 génération.** Une étiquette du panneau raccourcie (`js/reglages.js`), un point de vue corrigé (`outils/vues.sh`), `tests/final/`, `A-TESTER.md`.

## Total du chantier (personnage-8dir + poc-balade)

**29 générations fal** : 17 pour m1 (dont 1 échec), 12 pour m2, 0 pour le POC. Coût connu : 1,14 $ + 1,52 $ = 2,66 $, plus le modèle 3D de m2 (prix non communiqué).
