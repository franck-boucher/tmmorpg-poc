# Piste C : référence IA reproduite par le code

Ouvrir : `python3 -m http.server 8803` dans ce dossier, puis http://localhost:8803/. Aucune étape de build. Le rendu final ne contient **aucune image IA** : tout est dessiné par le code (Three.js par CDN).

## La méthode, pas à pas

1. **Générer 6 planches de référence** avec fal (`assets/refs/`) : une maison, un escalier avec muret à balustres, des objets (réverbère, tonneau, caisses, muret), du végétal, 4 héros, 3 ennemis.
2. **Écrire un kit commun** : 13 matières calculées (`js/tex.js` : moellons, pavés, ardoise, enduit, poutres…), un assembleur de pièces (`js/kit.js`) et un peintre de pixel art par formes (`js/painter.js`).
3. **Reproduire chaque référence** (`js/assets.js`, `js/sprites.js`). À chaque tour, `tour.sh` rend l'asset seul, le colle à côté de la référence et calcule une mesure (silhouette, couleurs, densité de détail).
4. **Assembler la scène** (`js/scene.js`) et la corriger par captures : 14 tours (`captures/iter1…14.png`).

## Fidélité et nombre de tours (le chiffre clé)

| Asset | Tours | Fidélité mesurée | Temps d'agent |
|---|---|---|---|
| Maison | 8 | 59 % (pic à 68 % au tour 3) | environ 12 min |
| Escalier + muret | 3 | 59 % | environ 4 min |
| Réverbère, tonneau, caisses, muret | 3 | 48 % | environ 4 min |
| Arbre, vigne, pavés | 4 | 59 % | environ 4 min |
| 7 personnages | 2 | non mesurée, environ 50 % à l'œil | environ 10 min |

Constat franc : **la fidélité plafonne vers 60 % dès le tour 3**. Ensuite le chiffre ne bouge plus que de quelques points, dans les deux sens. La mesure est grossière (un décalage de cadrage la fait chuter). Le code attrape la structure (colombages, ardoises, balustres), pas l'usure peinte ni la finesse des visages.

## Coût et performance

- **fal** : 6 générations sur 8 autorisées, modèle `fal-ai/nano-banana-2.1` en 1K. Coût estimé : 0,25 à 0,45 $ en tout (non confirmé par l'outil de prix). Voir `PROVENANCE.md`.
- **Performance** : 15,5 ms par image (médiane, max 19,8) en 1600 x 900 sur un Mac M4 Pro, tous effets actifs. 1 211 appels de dessin, 924 000 triangles. Trop lourd pour une machine modeste. Les mesures sans ombres ni occlusion ambiante n'ont pas abouti.

## Ce qui passe à l'échelle d'un monde ouvert

- Les **variantes par paramètres** : 16 maisons différentes sortent d'une seule fonction (taille, étages, pierre ou colombages, teinte, fenêtres allumées). Idem murs, escaliers, arbres ; 13 matières servent à tout, donc tout reste cohérent.
- La **lumière** : les sprites reçoivent la même lumière que le décor (normal map gratuite), ils ne sont plus trop clairs.

## Ce qui ne passe pas

- **Chaque nouvelle famille d'objet coûte 3 à 8 tours** et un vrai travail d'écriture. Des centaines de familles, c'est des semaines, pour un résultat à 60 %.
- **Les personnages** : c'est le point faible. Écrire un sprite forme par forme donne des figures raides, aux visages pauvres. Avec beaucoup d'animations, ce n'est pas tenable.
- **La géométrie est trop dense** (une ardoise = une boîte) : il faudrait de l'instanciation et des niveaux de détail.

## Défauts restants

- Les héros gardent un air « poupée » ; les Oubliés sont corrects, sans plus.
- Maisons encore trop semblables entre elles, toits trop propres, pas de dômes ni de mansardes comme dans la cible.
- Caméra à 13,5° de plongée, choisie pour voir la brume et les flèches : c'est bas pour lire une grille tactique.

## Note de proximité avec la cible : 6 / 10

L'ambiance (brume, ardoise bleue, fenêtres chaudes, automne) est là, loin de « Minecraft ». Mais la richesse peinte de la cible et la qualité de ses personnages ne sont pas atteintes. Mon avis : garder cette méthode pour **l'architecture et les matières**, pas pour les personnages.
