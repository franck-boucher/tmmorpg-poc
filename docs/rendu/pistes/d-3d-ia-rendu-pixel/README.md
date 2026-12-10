# Piste D : modèles 3D générés par IA, rendus en pixel art

Lancer `python3 -m http.server 8804` dans ce dossier, puis ouvrir `http://localhost:8804/`. Pas de build (Three.js vient d'un CDN, il faut Internet). Options : `?hud=0`, `?persos=3d`, `?bench=60`.

Captures : `captures/meilleure.png`, `captures/meilleure-sans-interface.png`, et les 13 tours `captures/iterN.png`.

## La méthode, pas à pas

1. **Deux planches de concept** en 4K (personnages, décor), aux couleurs de l'image cible.
2. **Découpe** par le code, puis **image vers 3D** (Trellis 2) : 6 modèles GLB. Un modèle peut contenir 3 objets, que le code sépare.
3. **Nettoyage par le code** (`js/modeles.js`) : échelle, découpe, reteinte, repérage des vitres et lanternes à faire briller, têtes grossies pour des proportions de sprite.
4. **Rendu pixel** (`js/rendu.js`) : scène dessinée en 800 x 450, contours, brume tramée, palette de 61 couleurs, agrandissement net x2. Bloom, flou et étalonnage en pleine définition.
5. **Personnages** : chaque modèle est photographié sous 8 directions en sprites de 84 x 120 pixels (personnage de 65 à 85 pixels de haut), avec contour, puis affiché en panneau éclairé par les réverbères.
6. **Rig automatique** de l'Oublié (Meshy) : 24 os, marche et course, cuites en 8 images x 8 directions (`captures/planche-marche-rig.png`).

## Code ou IA ?

- **IA** : 2 maisons, la terrasse à escalier, réverbère, tonneau, caisse, les 6 personnages, le squelette animé.
- **Code** : pavés, feuilles, vigne, arbres, flèches, brume, lumière, grille, contours, palette, interface, assemblage. Les maisons du fond sont les deux mêmes modèles, cuits en sprites.

## Chiffres

- **9 générations fal** sur 10 : 2 images, 6 modèles 3D, 1 rig. Coût estimé : 1,5 à 2,5 $ (voir `PROVENANCE.md` ; seul le rig, 0,80 $, est un prix sûr).
- **Temps** : planche de concept 30 à 38 s, modèle 3D environ 36 s, rig 25 s, cuisson des 48 sprites 0,22 s. S'ajoutent quelques minutes de réglage par modèle (échelle, découpe, teinte).
- **Performance** (1600 x 813) : 2,6 ms par image sur Mac M4 Pro ; 4,3 ms avec les personnages en 3D directe ; 248 ms en rendu logiciel sans carte graphique. 274 appels de dessin, 1,39 million de triangles, 31 Mo de modèles : trop lourd pour une machine modeste sans alléger.

## Sprites cuits ou 3D directe ?

Même scène dans `captures/persos-3d-directe.png`. Les sprites cuits gagnent nettement : contour propre, clarté maîtrisée, silhouette lisible, affichage presque gratuit. En 3D directe les personnages sont sombres, boueux et sans contour.

## Animations

Possibles. Le rig automatique a donné une marche crédible de l'Oublié, sans retouche. Limites : seules marche et course sont fournies, robes et boucliers se riggeront moins bien, les attaques demandent une autre source d'animations.

## Passage à l'échelle

- **Passe** : accessoires et personnages (un modèle donne toutes les directions et animations), fonds en imposteurs, palette unique.
- **Ne passe pas tel quel** : les bâtiments. Chaque modèle a sa texture, n'est pas modulaire et ne se raccorde pas aux autres. La terrasse n'a pu être répétée que par une découpe faite à la main dans le code.

## Défauts restants

- Les deux mêmes maisons sont répétées six fois, ça se voit.
- Les fenêtres éclairent peu : le modèle 3D a perdu la lueur du concept.
- Pas de vrai ciel : une brume avec des toits, moins belle que la cible.
- Les personnages ressemblent à de la 3D réduite, pas à du pixel art dessiné : visages flous. Les Oubliés ne sont pas assez voûtés.
- Maisons plus « dessin animé » que la cible ; arbres et vigne trop simples.

## Note de proximité avec la cible : 6 / 10

Bien mieux que l'ancien rendu en cubes, bonne ambiance, mais pas la finesse de la cible.
