# Provenance des générations IA (méthode 2, mannequin 3D)

**12 générations fal sur un plafond de 20.** Aucune vidéo. Aucun échec technique.
Coût : les prix des images sont ceux renvoyés par fal avec chaque résultat. Le rig est au prix relevé par la piste D. Le prix du modèle 3D n'a pas été communiqué.
**Total connu : 1,52 $** (0,72 $ d'images + 0,80 $ de rig), plus le modèle 3D. Estimation d'ensemble : 1,6 à 1,9 $.

| N° | Modèle fal | Entrée | Sortie | Coût | Gardée |
|---|---|---|---|---|---|
| 1 | `google/nano-banana-2.1/edit`, 2K, 1:1 | référence validée du Gardien (`f-g1-gardien-ref.png`) | `assets/src/m2-g1-apose.png` : le même personnage de face, pose en A, figurine peinte | 0,070 $ | oui |
| 2 | `fal-ai/trellis-2` (image vers 3D) | l'image n° 1 | `assets/glb/gardien-trellis.glb` | non communiqué | oui |
| 3 | `fal-ai/meshy/rigging` (rig + marche + « Idle ») | le modèle n° 2 | `assets/glb/gardien-marche.glb` (24 os). Le clip « Idle » a été écarté (trop voûté) et son fichier supprimé | 0,80 $ | oui (marche) |
| 4 | `google/nano-banana-2.1/edit`, 2K, 1:1 | mannequin SO + planche de style | `assets/src/m2-b-SO.png` | 0,078 $ | oui |
| 5 | idem | mannequin N + style | `assets/src/m2-b-N.png` | 0,078 $ | oui |
| 6 | idem | mannequin S + style | `assets/src/m2-b-S.png` | 0,076 $ | oui |
| 7 | idem | mannequin O + style | `assets/src/m2-b-O.png` | 0,077 $ | oui |
| 8 | idem | mannequin NO + style | `assets/src/m2-b-NO.png` | 0,069 $ | oui |
| 9 | idem | mannequin NE + style | `assets/src/m2-b-NE.png` | 0,072 $ | oui |
| 10 | idem | mannequin E + style | `assets/src/m2-b-E.png` | 0,076 $ | oui |
| 11 | idem | mannequin SE + style | `assets/src/m2-b-SE.png` | 0,075 $ | oui |
| 12 | idem, mais en 1K | mannequin S + style | `assets/src/m2-b-S-1k.png` (essai « gros pixels ») | 0,049 $ | non, pas de gain |

Les mannequins envoyés sont dans `assets/mannequins/mannequin_<direction>.png`, la planche de style dans `assets/mannequins/style.png` (première rangée de la planche validée de la finale, réduite).
L'image cible du projet n'a pas été envoyée. Aucun nom de jeu existant dans les consignes.

## Réglages

- Trellis 2 : `resolution` 1024, `texture_size` 2048, `decimation_target` 60000, `seed` 7 (les mêmes que la piste D).
- Meshy : `height_meters` 1.8, `enable_animation` true, `animation_action_id` 0.

## Consigne n° 1 (pose en A)

> Redraw this exact same character as a clean full-body character model sheet for 3D modelling: one single figure, strict front view, standing upright in a neutral A-pose, feet shoulder-width apart with a clear gap between the two legs, both arms held straight and away from the body at about 40 degrees with clear gaps between arms and torso. His right hand holds the short sword pointing straight down, well away from the leg. The tall oval wooden shield with steel rim is strapped on his left forearm and held out to the side, flat toward the viewer, not overlapping the body or the legs. Keep the same identity and outfit exactly: kettle helmet, bearded stern face, brown scarf, dark blue-grey steel plate pauldrons and breastplate, red quilted gambeson sleeves and skirt, leather belt with pouch, steel knee guards and greaves, brown leather boots. Same stocky proportions (about four heads tall), same muted colours. Style: hand-painted stylized 3D game miniature, smooth shading, NOT pixel art, flat even overcast lighting, no cast shadow, no ground, plain uniform light grey background, no text.

## Consigne des planches de direction (n° 4 à 11)

Partie commune :

> Image 1 is a 3x3 pose sheet of a rough 3D mannequin (nine poses of the same soldier, seen from a high three-quarter camera, on a flat pure green background). Image 2 shows the finished look of this same character as hand-made pixel art.
>
> Redraw image 1 as pixel art in exactly the style of image 2: same chunky pixel size, same dark coloured outlines, same limited muted palette (dark blue-grey steel, deep red quilted gambeson, brown leather, olive-brown scarf), same crisp shading with no blur and no anti-aliasing.
>
> Strict rules:
> - Keep the 3x3 layout. Each of the nine figures stays at exactly the same place, same size, same orientation and same pose as in image 1 (legs, arms, sword and shield angles unchanged). Do not mirror, do not turn the character, do not add or remove figures.
> - (phrase propre à la direction, ci-dessous)
> - Same character identity as image 2: kettle helmet with brim, bearded stern face, scarf, plate pauldrons and breastplate, red gambeson skirt, belt with pouch, steel knee guards and greaves, brown boots. The shield keeps the round silhouette of image 1 but is painted like the shield of image 2: vertical dark wood planks with a steel rim.
> - Background stays flat pure green (#00FF00) everywhere, no shadows on the ground, no text, no grid lines.

Phrase propre à chaque direction (résumé fidèle) :

- **S** : il marche droit vers nous, visage visible ; bouclier à droite de l'image, épée à gauche.
- **SO** : il marche vers le bas à gauche, visage de trois quarts ; le bouclier est devant, vers nous.
- **O** : profil tourné à gauche ; le bouclier est au premier plan et cache le torse ; l'épée est derrière, en partie cachée.
- **NO** : vu de dos, de trois quarts, il s'éloigne vers le haut à gauche ; jamais le visage ; bouclier à gauche, presque de chant.
- **N** : vu de dos, il s'éloigne ; jamais le visage ; on voit la face intérieure du bouclier à gauche, l'épée à droite.
- **NE** : vu de dos, de trois quarts, il s'éloigne vers le haut à droite ; épée au premier plan ; face intérieure du bouclier derrière le corps.
- **E** : profil tourné à droite ; bras de l'épée au premier plan ; le bouclier dépasse derrière le corps.
- **SE** : il marche vers le bas à droite, visage de trois quarts ; épée vers nous ; bouclier de l'autre côté, presque de chant.

L'essai n° 12 ajoute à la partie commune : « low-resolution pixel art, each figure is only about 64 art pixels tall, every art pixel is a clearly visible square block, the face must stay readable ».

Les consignes complètes sont dans l'historique du compte fal.

## Repris sans nouvelle génération

- De la finale (copies dans `assets/src/`) : `f-g1-gardien-ref.png`, `f-g5-gardien-planche.png`, `f-g10-gardien-marche.png`. `assets/decor.jpg` est un morceau de `finale/captures/meilleure-sans-interface.png`.
- `outils/fabrique_finale.py` est la fabrique de la finale, copiée sans changement.

## Avant toute vente

Vérifier les conditions d'usage commercial des trois modèles (image, 3D, rig) et prévoir la mention d'usage d'IA sur les boutiques.
