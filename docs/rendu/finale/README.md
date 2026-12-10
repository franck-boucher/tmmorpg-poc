# Finale : kit 3D + matières IA + sprites IA animés

Lancer : `python3 -m http.server 8810`, puis http://localhost:8810/ (Three.js par CDN, aucun build).
Options : `?hud=0`, `?vue=2`, `?nuit=1`, `?fige=1` (poses choisies), `?bench=40` (mesure).

## La méthode, pas à pas

1. **Volumes par le code** : maisons, toits, escaliers, réverbères, monument.
2. **Matières, fenêtres, feuillages par l'IA**, nettoyés par `outils/prepare.py` (1 seconde).
3. **Personnages** : une planche IA de 8 poses, puis `outils/fabrique.py` (3 secondes pour 7 personnages) : détourage, grille de pixels, palette verrouillée, contour, relief.
4. **Image** : soleil bas, brume, ciel peint, flou de profondeur.

**Code** : géométrie, assemblage, lumière, sol, brume, grille, interface. **IA** : la peau des choses et le dessin des personnages.

## Chiffres

- **fal** : 10 générations en tout (9 au départ, 1 au tour 1, **0 au tour 2** sur 6 permises). Environ 0,77 $ (estimation). Détail dans `PROVENANCE.md`.
- **Temps** : 25 à 40 secondes par planche IA, 1 à 3 secondes de nettoyage.
- **Performance** (Mac M4 Pro, 1600 x 900) : **5,9 ms par image**, 253 appels de dessin, 486 000 triangles (ombres comprises). 3,4 ms sans ombres ni flou. **Rien n'a été mesuré sur une machine modeste.**

## Tour de correction 1 (13 captures, `captures/c1-iterN.png`)

Gradins de pierre autour de la place, sol mélangé (pavé, terre, mousse, flaques), rotonde à dôme, soleil bas, arbres à branches, chevalier redessiné de trois quarts.

## Tour de correction 2 (8 captures, `captures/c2-iterN.png`)

Le critique avait mis 70 sur 100. Ses six défauts, dans l'ordre :

1. **Couleur** : soleil ivoire, ciel bleu-gris plus fort, ardoises reteintées. Les oranges moyens perdent 30 % de saturation, les ombres tirent vers l'ardoise. Le chaud vif ne reste que sur les fenêtres et les lanternes.
2. **Composition** : un pressoir géant dans l'axe, sur une esplanade haute, avec un grand escalier entre les deux maisons. Fumée irisée en 4 cartes qui défilent. Halos nacrés réservés à l'esplanade. Caméra reculée, moins plongeante.
3. **Personnages** : même échelle pour tous (34 pixels par mètre). **Un pixel de sprite = exactement 2 pixels d'écran**, pied posé sur un pixel entier. Ombre de contact. 40 % de la teinte du soleil, liseré froid. Oubliés gris-vert pâle, jamais teintés.
4. **Grille** : traits fins, voile bleu de 10 % sur les cases atteignables, cadre franc pour la case active et la cible seulement. Troisième hauteur jouable : un perron.
5. **Végétation** : arbre du premier plan retiré, 116 petites cartes par arbre en trois tons, vigne en géométrie (piquets, fils, ceps tordus).
6. **Finition** : arêtes éclaircies, salissure sous les toits, variantes de fenêtres, lanternes de force variable avec flamme nette, portraits recadrés.

## Ce qui passe à l'échelle

- Le décor : mêmes pièces et mêmes matières partout, tout le quartier sort de la même fonction.
- Le sol mélangé : calculé en mètres du monde, sans texture en plus.
- Les personnages : 0,07 $ et 3 secondes par planche, une seule échelle pour tous.
- Étalonnage, grille, arêtes éclaircies : calculés à l'écran, valables partout.

## Ce qui ne passe pas encore

- **Une seule direction par personnage.** Pas de vue de dos.
- Le tri des poses reste manuel.
- Les gradins sont placés à la main. Il faudra un vrai terrain.
- 486 000 triangles, ombres en 4096, flou à 44 lectures : à alléger.
- Le pressoir et l'esplanade sont posés à la main, comme les gradins.

## Défauts restants, dits franchement

- **Le pressoir est à moitié caché** par les deux maisons et sa fumée sort vite du cadre. Pour qu'il tienne, je l'ai rapetissé : 1,5 fois une maison, pas 2,5.
- **Les personnages sont trop grands** d'environ 20 % face aux portes : c'est le prix du pixel entier à ce cadrage. Ils font 56 à 72 pixels de haut, le bas de la cible.
- Les sprites ne rapetissent plus avec la distance. Caméra mobile non testée.
- Le « chanfrein » est un effet d'écran : de près, les arêtes restent vives. Pas de projection triplanaire sur la tourelle.
- Les arbres restent des cartes : on devine encore les grappes (`vue2.png`).
- L'image est plus bleue que la cible, plus grise et ocre au sol. Le bas gauche est lourd.
- La nuit redevient orange.

## Ma note

**8 sur 10** (voir `captures/comparaison.png`). La couleur, le pressoir, l'escalier et des sprites nets y sont. Il manque la grandeur du monument, le sol ocre et la finesse des petits détails de la cible.
