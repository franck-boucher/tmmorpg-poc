# Provenance des images IA de la finale

Modèle unique : `google/nano-banana-2.1/edit` (fal), toujours avec une image de référence déjà validée.
**9 générations sur un plafond de 12** (8 réussies, 1 échec sans image), puis **1 génération sur un plafond de 6** pendant le tour de correction 1. Aucune vidéo. **Tour de correction 2 : 0 génération sur un plafond de 6** (tout a été fait par le code, à partir des images déjà payées).
Coût estimé au tarif public relevé par les pistes B et F (environ 0,07 $ en 2K, 0,14 $ en 4K) : **environ 0,77 $** en tout (0,91 $ si l'échec est facturé). C'est une estimation, pas la facture.

Les images brutes sont dans `assets/src/`. Aucune retouche à la main : tout passe par `outils/prepare.py` et `outils/fabrique.py`.

| N° | Fichier | Taille | Référence donnée | Demande (résumé fidèle) | Coût estimé | Utilisée |
|---|---|---|---|---|---|---|
| 1 | `g1-textures.png` | 4K, 1:1 | planche de matières de la piste B | Planche de 9 matières vues bien à plat, sans ombre : dalles, moellons, enduit ocre, brique, poutre de chêne, planches, pierre lisse, ardoise moussue, tôle de bronze vert-de-gris. | 0,14 $ | oui (9 textures) |
| 2 | (aucun) | 4K, 16:9 | façades de la piste B | Planche de 6 fenêtres et 2 portes vues de face. Consigne longue. **Échec : « no_media_generated ».** | 0 à 0,14 $ | non |
| 3 | `g3-feuillage.png` | 2K, 1:1 | objets de la piste B | 4 cartes de feuillage sur fond magenta : touffe rousse, touffe ocre, vigne vierge qui pend, feuilles mortes éparses. | 0,07 $ | oui |
| 4 | `g4-archere.png` | 2K, 4:3 | archère de la piste F | Même personnage, 2 rangées de 4 poses sur fond vert : attente, puis tir à l'arc (flèche, visée, arc bandé, lâcher). | 0,07 $ | oui |
| 5 | `g5-mage.png` | 2K, 4:3 | mage de la piste F | Idem : attente, puis sort (bâton levé, bâton haut, bâton pointé, retour). | 0,07 $ | oui |
| 6 | `g6-soigneuse.png` | 2K, 4:3 | soigneuse de la piste F | Idem : attente, puis soin (lanterne levée, lanterne haute, main tendue, retour). | 0,07 $ | oui |
| 7 | `g7-chevalier.png` | 2K, 4:3 | chevalier de la piste F | Idem : garde, puis coup d'épée (armé, pas en avant, taille en diagonale, retour). | 0,07 $ | oui |
| 8 | `g8-fenetres.png` | 4K, 16:9 | façades de la piste B | Même demande que la 2, en consigne courte : 4 fenêtres éclairées, 2 fenêtres éteintes, 2 portes, sur fond magenta. | 0,14 $ | oui |
| 9 | `g9-oubliee.png` | 2K, 4:3 | Oublié de la piste F | Une autre créature du même genre (femme décharnée, cheveux gris, robe en lambeaux) : attente, puis attaque de griffes. | 0,07 $ | oui |
| 10 (correction 1) | `c1-g1-chevalier-34.png` | 2K, 4:3 | planche du chevalier (n° 7) + planche du gardien de la piste F, en copies réduites | Le même chevalier, redessiné de trois quarts tourné vers la droite « comme le garde de l'image 2 », 2 rangées de 4 poses sur fond vert : garde, puis coup d'épée. Armure d'acier sombre, lame nacrée. | 0,07 $ | oui (garde : 4 poses ; attaque : 3 poses sur 4) |

## Images reprises des pistes (déjà payées, non recomptées)

- Piste B : `tex_pave`, `tex_pierre`, `tex_ardoise`, `tex_terre` (et leurs reliefs), `ciel.jpg` (ciel et toits lointains), `vigne.png`.
- Piste F : `f-g1-gardien-ref`, `f-g2-oublie-ref`, `f-g5-gardien-planche`, `f-g6-oublie-planche`, `f-g7-quatre-persos`, `f-g10-gardien-marche` (dans `assets/src/`).

## Notes

- Des images des pistes B et F ont été envoyées à fal comme références de style (copies réduites). L'image cible du projet n'a pas été envoyée.
- Aucun nom de jeu existant dans les consignes.
- Écarts du modèle, corrigés par le code : le premier chevalier (n° 7) était de face ; la planche n° 10 le remplace, retournée en miroir par le code pour qu'il fasse face aux héros. Sa 4e pose d'attaque (il s'y retourne) est écartée. Demander « tourné à droite, comme l'image 2 » a marché là où « tourné à gauche » avait échoué ; l'Oubliée a été dessinée tournée à droite et avec des pixels plus fins (miroir, puis réduction à la grille commune).
- Les consignes complètes, en anglais, sont dans l'historique du compte fal.
- Avant toute vente : vérifier les conditions d'usage commercial du modèle et prévoir la mention d'usage d'IA sur les boutiques.
