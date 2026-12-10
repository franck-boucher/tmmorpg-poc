# Piste A : art par le code, poussé

Tout est fait par le code. Aucune image générée par IA, aucun fichier image : textures, maisons, objets et personnages sont calculés au chargement.

Lancer : `python3 -m http.server 8801`, puis `http://localhost:8801/` (`?hud=0` sans interface, `?bench=120` pour mesurer). Planche des personnages : `sprites.html`.

## La méthode, pas à pas

1. **Lister ce qui fait « Minecraft »** : cubes, gros pixels de tailles mélangées, peu d'objets, personnages petits et trop clairs.
2. **Textures** (`js/tex.js`) : chaque matière est une carte de hauteur plus une couleur par pixel, à 64 pixels par mètre partout. Pierres inégales, joints, mousse, coulures, ardoises cassées. Le relief sort de la même carte.
3. **Kit de pièces** (`js/kit.js`, `js/pieces.js`) : toits à pans, lucarnes, cheminées, encorbellements, colombages, encadrements, corniches, marches, balustres, réverbères, tonneaux, caisses, étal, charrette, puits, vigne, arbres. Une maison se décrit en dix lignes.
4. **Personnages** (`js/painter.js`, `js/actors.js`) : méthode pixelcore. Des formes avec un volume (une normale par pixel) et une matière (une rampe de 3 à 6 couleurs). 64 x 84 pixels, 4 images d'animation. Les lampes du décor éclairent vraiment les sprites.
5. **Lumière et image** (`js/main.js`, `js/post.js`) : ciel couvert, soleil bas, lampes chaudes, ombres, brume de vallée, profondeur de champ, halo, étalonnage.
6. **Capturer, regarder, corriger** : 16 tours (`captures/iter1.png` à `iter16.png`). Les derniers ont corrigé une bande noire en bas d'écran, des toits violets et des fenêtres trop orange, des pavés sombres, une grille invisible hors portée, deux héros qui se chevauchaient, des arbres en boule.

## Chiffres

- Générations fal : **0**. Coût : **0 €**.
- Code : environ 1 700 lignes, 9 fichiers.
- Temps par asset (travail d'agent, estimé, non chronométré) : une matière 10 à 20 min ; une pièce du kit 15 à 30 min ; une maison avec le kit 2 min ; un personnage 30 à 45 min ; une animation en plus 15 à 30 min.
- Chargement : textures 0,7 s, géométrie 0,07 s (Mac M4 Pro).
- Performance, 1600 x 900, Mac M4 Pro : **4,2 ms par image** (181 appels de dessin, 169 000 triangles). Sans ombres ni flou : 2,8 ms. En 3200 x 1800 : 15,8 ms. Non mesuré sur machine modeste : le flou (44 lectures par pixel) et les 20 lampes seront à alléger.

## Ce qui passe à l'échelle d'un monde ouvert

- Les matières et le kit : cohérence garantie, rien à télécharger, variantes par graine. Les maisons du fond sont les mêmes pièces simplifiées.
- La grille de combat posée directement sur le terrain, sur deux hauteurs.
- L'éclairage des sprites par leurs normales.

## Ce qui ne passe pas

- **Les personnages** : chaque pose est écrite à la main en code. Quatre images sur place, ça va ; des dizaines d'animations pour des dizaines de classes et de monstres, non. C'est le point bloquant de cette piste.
- Les textures calculées au chargement : à cuire à l'avance.
- Les lampes ponctuelles en grand nombre : à regrouper ou à cuire.
- Tout objet unique (statue, monument) coûte cher à écrire.

## Défauts restants, dits franchement

- Les feuillages restent des cartes plates : l'élément le moins convaincant.
- L'architecture est propre mais sage : ni ornements ni usure au niveau de la cible.
- Les pavés sont répétitifs, sans flaques ni ornières.
- Les Oubliés sont lisibles mais pauvres (gris uni). Les sprites n'ont pas le charme d'un pixel art dessiné à la main.
- Pas de ciel nuageux : la vue en plongée ne montre que la brume. Le fond est un peu vide.
- La lumière est plus plate que la cible.

## Note de proximité avec la cible : 5,5 / 10

Le look Minecraft a disparu et l'ambiance (automne, brume, lampes) est là. Mais la cible reste nettement plus riche en matière et en ornement, et les personnages sont le point faible à long terme.
