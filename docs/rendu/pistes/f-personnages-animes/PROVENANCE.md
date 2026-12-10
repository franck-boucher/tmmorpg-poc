# Provenance des images et vidéos IA (fal)

10 générations sur un plafond de 12. Coûts estimés au tarif public (outil d'estimation de fal) : total **≈ 0,96 $**.
Fichiers bruts dans `assets/src/`. Aucun nom de jeu existant dans les consignes.

| N° | Fichier | Modèle | Consigne (résumé fidèle) | Coût estimé |
|---|---|---|---|---|
| 1 | g1-gardien-ref.png | google/nano-banana-2.1 (1K, 1:1) | Sprite pixel art d'un gardien de la ville basse : chapel de fer, barbe, armure de plates usée gris-bleu sur gambison rouge terne, écharpe ocre, épée courte, grand pavois en bois. Vue de trois quarts vers la droite, 4 têtes de haut, palette sourde de 28 couleurs, contour sombre, fond vert uni. | 0,047 $ |
| 2 | g2-oublie-ref.png | google/nano-banana-2.1 (1K, 1:1) | Sprite pixel art d'un « Oublié » : humanoïde pâle et décharné, voûté, bras longs et griffus, orbites creuses, haillons, fer brisé au poignet, posture sauvage. Tourné vers la gauche, palette de 24 couleurs, peau pâle mais terne, fond vert uni. | 0,047 $ |
| 3 | g3-gardien-attaque.mp4 | minimax/h3-max/image-to-video (4 s, 768P) | À partir de l'image 1 : une seule attaque à l'épée (armé au-dessus de l'épaule, pas en avant, coup en diagonale, retour en garde), caméra fixe, fond vert uni, sans effet ni flou. | ≈ 0,22 $ |
| 4 | g4-oublie-marche.mp4 | minimax/h3-max/image-to-video (4 s, 768P) | À partir de l'image 2 : marche sur place vers la gauche, démarche sauvage et régulière en boucle, caméra fixe, fond vert uni. | ≈ 0,22 $ |
| 5 | g5-gardien-planche.png | google/nano-banana-2.1/edit (2K, 4:3) | À partir de l'image 1 : planche de 4 colonnes × 3 rangées. Rangée 1 attente (respiration), rangée 2 marche, rangée 3 attaque (armé, coup, impact, retour). Même échelle, même ligne de sol, fond vert. | 0,068 $ |
| 6 | g6-oublie-planche.png | google/nano-banana-2.1/edit (2K, 4:3) | À partir de l'image 2 : même planche 4 × 3 (attente, marche, attaque de griffes). | 0,068 $ |
| 7 | g7-quatre-persos.png | google/nano-banana-2.1/edit (2K, 16:9) | Avec les images 1 et 2 comme référence de style : quatre nouveaux personnages côte à côte. Archère (capuche sarcelle, arc long), mage (manteau indigo rapiécé, bâton à cristal ambré), soigneuse (tablier, châle rouge sombre, lanterne), chevalier du Roi (plates gris froid, plumet et tabard cramoisis, épée à lueur rose et turquoise). | 0,070 $ |
| 8 | g8-fond.png | google/nano-banana-2.1/edit (2K, 16:9) | Avec l'image cible `01-key-art.png` comme référence de style : vue de face du fond d'une place. Bande de pavés, long mur de soutènement à balustres, escalier central, trois maisons anciennes (pierre, colombages, ardoise, fenêtres éclairées, cheminées), vigne et arbres d'automne, réverbères, brume avec toits et flèches, ciel couvert. Sans personnage. | 0,068 $ |
| 9 | g9-objets.png | google/nano-banana-2.1/edit (2K, 16:9) | Avec l'image cible comme référence de style : planche de 8 objets isolés sur fond magenta. Réverbère allumé, arbre d'automne, tonneau, deux tonneaux, caisses, muret à balustres, vigne sur piquets, charrette. | 0,068 $ |
| 10 | g10-gardien-marche.png | google/nano-banana-2.1/edit (2K, 21:9) | À partir de l'image 1 : une rangée de 6 poses de marche décrites une à une (contact, appui bas, passage, puis les mêmes de l'autre jambe). Fond vert. | 0,068 $ |

Notes :
- L'image cible du projet a été envoyée à fal (copie réduite) uniquement comme référence de style pour les générations 8 et 9.
- Générations non utilisées : 2 (le plafond n'a pas été atteint).
- Les consignes complètes, en anglais, sont dans l'historique du compte fal.
