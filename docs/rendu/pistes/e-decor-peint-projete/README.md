# Piste E : décor peint par IA, projeté en relief

Lancer : `python3 -m http.server 8805`, puis http://localhost:8805/ (Three.js par CDN, aucun build).
Options : `?ui=0`, `?heure=nuit`, `?monde`, `?decal=2.2`, `?debug=relief`, `?mesure`.

## La méthode, pas à pas

1. **Gabarit par le code** (`js/scene.js`, `outils/gabarit.html`) : la place en boîtes grises, vue par la caméra du jeu. Le code sort une image couleur et une profondeur exacte.
2. **Peinture par l'IA** : gabarit + image cible comme style, consigne « repeins sans rien déplacer ». Le résultat colle au gabarit presque au pixel.
3. **Profondeur par l'IA** sur la peinture : elle donne les bords fins (feuillages, cheminées, réverbères).
4. **Fusion par le code** (`outils/preparer.py`, demande pillow et numpy) : la profondeur IA est recalée sur celle du gabarit. Écart médian : 0,25 unité avant, 0,02 après. Le sol jouable tombe juste.
5. **Dans le jeu** (`js/main.js`) : 528 000 triangles repoussent chaque pixel de la peinture à sa profondeur. Par-dessus : grille 8 x 6 sur deux hauteurs, sprites, ombres, feuilles, fumée.
6. **Sprites** : deux planches IA, ramenées à leur vraie grille de pixels (pas détecté : 11,47), détourées, mises en atlas. Les héros font 100 à 110 pixels à l'écran, un peu plus que les 96 visés, pour garder des pixels presque carrés.

## Qui fait quoi

- **IA** : la peinture du décor, la profondeur brute, le dessin des 7 personnages.
- **Code** : tout le reste (gabarit, recalage, relief, lumières, jour et nuit, brume, flou de profondeur, grille, interface, nettoyage des sprites).

## Coût et temps

7 appels fal sur 10, dont 1 échec sans image. **Total : 0,30 à 0,37 $** (détail dans `PROVENANCE.md`).

- Un écran de décor : 2 minutes de génération, plus le gabarit (15 minutes ici).
- 4 personnages en pose fixe : 1 minute.

## Performance

1600 x 900 sur Apple M4 Pro : **environ 1,7 ms par image**, 25 appels de dessin, aucune erreur console. Pas mesuré sur une machine modeste. Poids : 2 Mo par écran.

## Monde ouvert : non, pas tel quel

Test : un second morceau peint 11 unités plus à l'est (`captures/raccord-*.png`).

- **Ce qui passe** : le style reste le même, les pavés se raccordent, la hauteur des cases est juste.
- **Ce qui casse** : les objets à cheval sur la couture ne sont pas redessinés à l'identique (la maison de droite se retrouve avec deux portes). Dès que la caméra s'écarte d'environ 2 unités du point de vue peint, les bords s'étirent comme du caoutchouc et les côtés jamais peints manquent. Il faudrait une peinture tous les 2 à 3 pas : des milliers d'images, incohérentes entre elles.
- **Verdict** : très bon pour des lieux clés à caméra presque fixe. Pour le monde continu, garder l'idée « gabarit puis peinture », mais sur des assets 3D, pas sur des écrans entiers.

## Défauts restants

- Le décor fait « rendu 3D propre » : moins rêveur que la cible, presque pas de ciel, ombres d'arbres trop nettes pour un ciel couvert.
- La rangée haute de la grille est à moitié cachée par la balustrade.
- L'IA a ajouté deux escaliers non demandés.
- Une seule pose par sprite. La « respiration » est un décalage d'un pixel. **Les animations ne sont pas résolues ici.**
- La lumière de la peinture est cuite : la nuit marche bien, un soleil qui tourne non.

## Note

**Proximité avec la cible : 7,5 / 10** pour cette image fixe. **Comme méthode pour tout le jeu : 4 / 10.**
