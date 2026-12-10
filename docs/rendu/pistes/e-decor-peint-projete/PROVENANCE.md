# Provenance des images générées (piste E)

Plafond : 10 appels fal. **Utilisés : 7** (6 réussis, 1 échec sans image). Prix : estimation fal au tarif public, avant remise.

| N° | Modèle | Sert à | Entrées | Résultat | Coût estimé |
|---|---|---|---|---|---|
| 1 | `google/nano-banana-2.1/edit` (2K, 16:9) | Décor peint | `assets/gabarit-couleur.png` + image cible (style) | `assets/decor-ia-brut.png` | ~0,07 $ |
| 2 | `fal-ai/image-preprocessors/depth-anything/v2` | Profondeur du décor | résultat n° 1 | `assets/profondeur-ia-brute.png` | < 0,01 $ (0,00125 $ par seconde de calcul) |
| 3 | `google/nano-banana-2.1/edit` (2K, 16:9) | Planche des 4 héros | image cible (style des sprites) | `assets/sprites-heros-ia-brut.png` | ~0,07 $ |
| 4 | `google/nano-banana-2.1/edit` (2K, 16:9) | Planche des 3 ennemis | image cible (style des sprites) | `assets/sprites-ennemis-ia-brut.png` | ~0,07 $ |
| 5 | `google/nano-banana-2.1/edit` (2K, 16:9) | Morceau voisin (test de raccord) | `assets/gabarit2-couleur.png` + décor n° 1 | **Échec** : « no_media_generated », aucune image | 0 $ probable (non vérifié) |
| 6 | `google/nano-banana-2.1/edit` (2K, 16:9) | Morceau voisin, second essai, prompt raccourci | idem n° 5 | `assets/decor2-ia-brut.png` | ~0,07 $ |
| 7 | `fal-ai/image-preprocessors/depth-anything/v2` | Profondeur du morceau voisin | résultat n° 6 | `assets/profondeur2-ia-brute.png` | < 0,01 $ |

Total estimé : **0,30 à 0,37 $** (4 images réussies à 0,07 $, 2 profondeurs, et l'échec compté au pire comme une image). Les mesures de prix sont gratuites et ne comptent pas.

## Prompts

**N° 1, décor.** « Image 1 is a rough untextured 3D blockout of a game environment. Image 2 is the art style reference. Repaint image 1 as a finished, richly detailed HD-2D game environment (in the manner of a hand-crafted miniature diorama rendered in a modern engine), in exactly the art style, color palette, material rendering, level of fine detail and melancholic mood of image 2. STRICT: keep the exact camera, perspective, framing and layout of image 1. Every shape stays at the same position and the same size in the frame […]. Scene: a square in the lower town of an old kingdom, late afternoon in autumn, overcast grey-blue sky. [description des trois maisons, pavés, mur, vigne, réverbères, tonneaux, arbres, brume du fond]. Lighting: soft diffuse overcast light […]. Everything in sharp focus from front to back (no depth of field blur, no vignette). No characters, no people, no animals, no text, no user interface, no grid, no border. »

**N° 3, héros.** « Use the attached image only as the art style reference for character sprites […] Create a sprite sheet of FOUR original fantasy heroes in exactly that pixel-art sprite style, standing in a single horizontal row, evenly spaced, all the same height, full body, relaxed battle-ready idle pose, three-quarter view facing RIGHT. Clean crisp square pixels on a consistent grid […]. 1. A GUARDIAN […] dark weathered steel (mid-grey, never white). 2. An ARCHER […]. 3. A MAGE […]. 4. A HEALER […]. Muted, earthy, low-saturation colors as if lit by an overcast autumn evening; no pure white, no glow. Background: perfectly flat solid pure magenta #FF00FF […]. »

**N° 4, ennemis.** Même cadre, « THREE original fantasy enemies […] facing LEFT » : deux « FORGOTTEN ONE » (humanoïdes sans âme, pâles, voûtés, sauvages) et un « KING'S KNIGHT » en acier noirci, cape cramoisie, dont seule la lame luit. Le modèle les a tournés vers la droite : le code les retourne.

**N° 5 et 6, morceau voisin.** « Image 1 is a rough untextured 3D blockout […]. Image 2 is a finished painting of the adjacent part of the same town square, seen by the same camera placed further to the left: the right half of image 2 and the left half of image 1 show the same place […]. Repaint image 1 […] in exactly the same art style […] so the two pictures can be stitched into one continuous world. Things visible in both images must look identical. […] » Le n° 5 (version longue, réflexion « high ») a échoué sans image ; le n° 6 (version courte) a réussi.

**N° 2 et 7, profondeur.** Pas de prompt : l'image seule.

## Ce qui n'est pas de l'IA

Les gabarits (`assets/gabarit*.png`), `assets/decor*.jpg`, `assets/profondeur*.png`, `assets/sprites.png` et `assets/sprites.json` sont produits par le code (`outils/gabarit.html`, `outils/preparer.py`) à partir des fichiers ci-dessus. L'image cible envoyée comme référence de style est `docs/propositions-v2/p2-oubliance/concept-art/01-key-art.png` (image IA du projet).
