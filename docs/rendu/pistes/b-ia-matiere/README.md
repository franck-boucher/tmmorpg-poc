# Piste B : assets IA intégrés par le code

![Meilleure capture](captures/meilleure.png)

**L'idée** : l'IA fournit la matière (textures, façades, objets, sprites), le code la nettoie et l'assemble en 3D.
Lancer : `python3 -m http.server 8802`, puis ouvrir `http://localhost:8802/`. Options : `?hud=0`, `?yaw=0`, `?bench=200`.

## La méthode, pas à pas

1. **Générer des planches, pas des images finies.** 9 générations fal (Nano Banana 2.1, environ 0,92 $ au total, détail dans `PROVENANCE.md`) : 4 textures sur une planche, 6 façades vues de face, 9 objets, 7 personnages, 1 ciel. Tout sur fond magenta uni.
2. **Verrouiller le style par référence.** La première planche réussie sert de référence aux suivantes. Sans ça, ça dérive : objets en style « dessin à contours », héros à « grosse tête ». Deux générations jetées puis refaites.
3. **Nettoyer par le code** (`outils/nettoie.py`, 13 secondes pour tout) : détourage du magenta, découpe en objets, palette commune de 112 couleurs tirée de l'image cible, textures rendues raccordables, relief (normal map) et masque de lumière calculés. Pour les sprites, le code retrouve la grille de pixels du modèle (11,46 pixels source par pixel d'art) et ressort de vrais sprites de 87 à 105 pixels de haut.
4. **Assembler** (`js/main.js`, 330 lignes, Three.js) : sol en gradins, murs, escalier avec limons, façades posées sur des volumes simples, objets en plans découpés, réverbères avec de vraies lumières, brume, grille.
5. **Boucle capturer, regarder, corriger** : 12 tours (`captures/iter1.png` à `iter12.png`).

## Qui fait quoi

- **IA** : toute la matière visible (sols, murs, maisons, objets, personnages, ciel).
- **Code** : géométrie, lumière, brume, grille, interface, nettoyage. Aucune retouche à la main.

## Temps et performance

- Par type d'asset : environ 30 secondes de génération par planche (3 à 9 assets), 1 à 2 secondes de nettoyage.
- **2,9 ms par image** (médiane, 1600 x 813, Apple M4 Pro, Metal), 376 appels de dessin, 80 textures, 15 Mo d'assets. Pas mesuré sur une machine modeste.

## Ce qui passe à l'échelle d'un monde ouvert

- Les textures raccordables, les objets et les façades : une planche donne 3 à 9 assets cohérents pour 0,07 à 0,14 $. Des centaines d'assets sont réalistes.
- La caméra peut glisser et tourner un peu (testé à 12 degrés).

## Ce qui ne passe pas (ou pas encore)

- **Les animations de personnages.** Ici, une seule pose par personnage. Rien ne prouve que le modèle redonne le même personnage sur 8 poses et 4 directions. C'est le risque principal de cette piste.
- **Les façades restent des images plates** sur une boîte. Pas de rotation libre de caméra.
- 376 appels de dessin pour une seule place : il faudra regrouper les images en atlas.

## Défauts restants, dits franchement

- Composition trop sage : tout est parallèle à l'écran, là où la cible a des diagonales, des courbes et des dômes.
- Les portes font la moitié de la taille des personnages (maisons réduites pour tenir dans l'image).
- Les volumes derrière les façades sont pauvres (murs latéraux nus, toits en blocs). La chapelle n'en a pas.
- La répétition des pavés se voit.
- Sprites de 87 à 105 pixels (cible : 64 à 96) et proportions réalistes, pas celles d'Octopath.
- Lumière plus chaude et plus sombre que la cible. La fumée des cheminées ne se voit pas.
- « Look IA » : faible sur les textures et les sprites nettoyés, encore présent sur les façades (détails trop réguliers, lierre et bougies répétés d'une maison à l'autre).

## Note

**6,5 / 10** de proximité avec la cible. La matière et l'ambiance y sont. La profondeur et la composition, pas encore.
