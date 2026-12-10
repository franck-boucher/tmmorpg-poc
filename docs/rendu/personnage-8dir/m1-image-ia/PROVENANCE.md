# Provenance des images IA (méthode 1 : tout en image IA)

Modèle unique : `google/nano-banana-2.1/edit` (fal), celui de la finale. Toujours avec une image de référence en entrée.
**17 générations sur un plafond de 20** : 16 images reçues, 1 échec sans image.
Coût relevé dans les réponses de fal (champ `usage.cost`) : **1,14 $** pour les 16 images. L'échec n'affiche pas de coût (0 à 0,09 $ de plus s'il est facturé). Ce n'est pas la facture.

Les images brutes sont dans `assets/src/`. Les fichiers `ref-*.png` sont les découpes envoyées à fal comme références.
Aucun pixel retouché à la main. Tout passe par `outils/fabrique.py`.

| N° | Fichier | Format | Référence donnée | Demande (résumé fidèle) | Coût | Sort |
|---|---|---|---|---|---|---|
| 1 | (aucun) | 2K, 16:9 | référence du Gardien (finale) | Planche de rotation, 8 vues décrites une à une, consigne longue, réflexion « haute ». **Échec : « no_media_generated ».** | ? | perdu |
| 2 | `g2-rotation.png` | 2K, 16:9 | référence du Gardien | Même demande en consigne courte : 2 rangées de 4, face, 3/4, profil, dos. | 0,090 $ | **guide seulement.** 6 vues justes sur 8 : les deux vues « tournées à gauche de face et de dos » sont sorties tournées à droite. Ses poses ont servi de référence aux planches de marche, pas à l'atlas |
| 3 | `g3-marche-S.png` | 2K, 21:9 | vue S de la n° 2 | Marche de face, 6 poses décrites une à une. | 0,074 $ | **gardée** (S) |
| 4 | `g4-marche-E.png` | 2K, 21:9 | vue E de la n° 2 | Marche de profil vers la droite, 6 poses. | 0,077 $ | rejetée : l'épée disparaît sur 2 poses |
| 5 | `g5-marche-N.png` | 2K, 21:9 | vue N de la n° 2 | Marche de dos, 6 poses. | 0,066 $ | rejetée : les poses se touchent (épée sur le bouclier du voisin) |
| 6 | `g6-marche-NO.png` | 2K, 21:9 | vue NO de la n° 2 | Marche de 3/4 dos vers la gauche, 6 poses. | 0,067 $ | **gardée** (NO), 5 poses sur 6 : la 1re montre le bouclier de face, elle est remplacée par la 4e |
| 7 | `g7-marche-O.png` | 2K, 21:9 | vue O de la n° 2 | Marche de profil vers la gauche, bouclier devant. | 0,069 $ | **gardée** (O) |
| 8 | `g8-rotation-SO-NE.png` | 2K, 4:3 | planche n° 2 réduite | Les deux vues manquantes (SO et NE), décrites par ce qu'on voit. | 0,081 $ | SO raté (encore tourné à droite). NE : utilisé comme référence seulement |
| 9 | `g9-marche-E-v2.png` | 2K, 21:9 | vue E de la n° 2 | Marche de profil, « seules les jambes changent, la lame visible sur chaque pose ». | 0,069 $ | **gardée** (E) |
| 10 | `g10-marche-NE.png` | 2K, 21:9 | vue NE de la n° 8 | Marche de 3/4 dos vers la droite, 6 poses. | 0,068 $ | rejetée : 5 poses au lieu de 6, presque identiques, la dernière coupée |
| 11 | `g11-rotation-SO.png` | 1K, 1:1 | vue SE **retournée en miroir par le code** | « Même pose, même direction, mais échange l'équipement : bouclier du côté du spectateur, épée de l'autre. » | 0,057 $ | **gardée** (pose debout SO). C'est l'astuce qui a débloqué la vue SO |
| 12 | `g12-marche-SO.png` | 2K, 21:9 | n° 11 | Marche SO, 6 poses. Le modèle en a dessiné 12 sur 2 rangées. | 0,072 $ | **gardée** (SO, rangée du haut) |
| 13 | `g13-marche-NE-v2.png` | 2K, 21:9 | 1re pose de la n° 10 | Marche NE, 6 poses décrites une à une. | 0,069 $ | rejetée : poses qui se touchent, jambes presque fixes |
| 14 | `g14-marche-SE.png` | 2K, 21:9 | référence du Gardien | Marche SE, « seules les jambes changent ». | 0,071 $ | rejetée : 5 poses sur 6 presque identiques |
| 15 | `g15-marche-N-NE.png` | 2K, 21:9 | une pose de la n° 5 | 2 rangées : marche de dos, puis la même tournée de 45° à droite. Le modèle a dessiné 8 poses par rangée, dont des poses debout. | 0,075 $ | **gardée** (N et NE, 4 poses chacune, plus la pose debout) |
| 16 | `g16-attente-S-O-NO-E.png` | 2K, 21:9 | montage de 4 images de marche (S, O, NO, E) | « Garde les 4 personnages tels quels, change seulement les jambes : debout, les deux pieds à plat. » | 0,069 $ | **gardée** (poses debout S, O, NO, E) |
| 17 | `g17-SE-mince.png` | 2K, 21:9 | pose debout S (n° 16) + référence du Gardien | Vue SE avec les proportions de la vue S : 1 pose debout + 6 de marche. Reçu : 10 poses sur 2 rangées. | 0,072 $ | **gardée** (SE, pose debout + 3 poses). Les proportions demandées n'ont pas été suivies |

## Images reprises de la finale (déjà payées)

- `f-g1-gardien-ref.png` : la référence validée du Gardien. Donnée en entrée des n° 1, 2, 14 et 17.
- `f-g10-gardien-marche.png` : l'ancienne marche SE. Écartée ici : la tête monte et descend de 10 pixels.
- `assets/decor.jpg` : un morceau de `finale/captures/meilleure-sans-interface.png`, pour le fond de l'aperçu.

## Notes

- Seules des images du Gardien ont été envoyées à fal. L'image cible du projet n'a pas été envoyée.
- Aucun nom de jeu existant dans les consignes. Les consignes complètes, en anglais, sont dans l'historique du compte fal.
- Avant toute vente : vérifier les conditions d'usage commercial du modèle et prévoir la mention d'usage d'IA.
