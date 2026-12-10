# Prototype HD-2D par le code

Un diorama jouable dans le navigateur : terrain à hauteurs, rivière, village, grille tactique, 4 héros et 3 monstres en pixel art. **Tout est dessiné par le code** : aucune image, aucun asset téléchargé, aucune génération IA dans le rendu. Three.js est chargé depuis un CDN. Il n'y a aucune étape de build.

![Meilleure capture](captures/meilleure.png)

## Lancer

```sh
cd docs/propositions-v2/hd2d-poc
python3 -m http.server 8741
# puis ouvrir http://localhost:8741/
```

Il faut un serveur local : les modules ES ne se chargent pas en `file://`.

Autres pages :

- `sprites.html` : la planche des sprites (couleur, normal map, 4 frames d'attente).
- `index.html?explore=1` : mode exploration. ZQSD/WASD ou les flèches déplacent la caméra, et les chunks se chargent et se déchargent autour d'elle.
- `index.html?bench=60` : banc d'essai. Le temps GPU médian par image s'affiche dans le titre de la page.

Paramètres d'URL utiles : `hud=0` (sans interface), `grid=0` (sans grille), `tilt=0` (sans tilt-shift), `bloom=0`, `vig=0` (sans vignettage), `shafts=0` (sans rais de lumière), `shadows=0`, `dpr=2` (rendu à 2 pixels par pixel CSS), `yaw=26`, `pitch=33`, `dist=27` (caméra), `tx`/`tz` (point visé), `radius=2` (nombre de chunks chargés autour de la caméra).

## Ce que montre le prototype

| Élément | Comment c'est fait (fichier) |
|---|---|
| Sprites des personnages et monstres | Composés de formes (ellipsoïdes, cylindres, polygones) avec une normale par pixel et une rampe de 3 à 6 couleurs. La lumière choisit la marche de la rampe. Contour sélectif (jamais noir pur), lignes intérieures, 4 frames d'attente (respiration, cape, clignement, pulsation de l'orbe). La normal map est générée en même temps que la couleur (`js/painter.js`, `js/actors.js`). |
| Éclairage dynamique des sprites | Chaque sprite est un panneau tourné vers la caméra, avec sa normal map : le feu de camp, la lanterne et l'orbe éclairent les personnages en temps réel. Les zones émissives (orbe, lanterne, yeux du sanglier) déclenchent le bloom. |
| Ombres des sprites | Un double invisible, tourné vers le soleil, projette l'ombre. Sinon, un panneau vu de profil par le soleil ne projetterait qu'un trait (`js/main.js`, `js/world.js`). |
| Terrain à hauteurs | Tuiles de 1 x 1 à niveaux de 0,5. Falaises générées sur les faces exposées, occlusion ambiante aux coins, pelouse « macro » 64 x 64 qui se raccorde sur ses bords (on ne voit pas la grille des tuiles) (`js/world.js`, `js/textures.js`). |
| Monde en chunks | Chunks de 16 x 16 construits à la volée autour de la caméra, de façon déterministe (même graine = même monde). Arbres, touffes, sapins et rochers sont instanciés : un appel de dessin par type et par chunk. |
| Eau | Shader pixelisé (accroché à la grille de 16 px par unité) : bandes de vagues animées par paliers, écume sur les berges, paillettes de soleil qui déclenchent le bloom. |
| Maisons, pont, feu de camp | Low-poly avec façades pixel art générées (colombages, fenêtres éclairées en carte émissive, jardinières), flamme en sprite de 4 frames, lumière ponctuelle qui vacille. |
| Grille tactique | Une case par tuile, à la hauteur de la tuile. Portée de déplacement calculée (montée d'un niveau maximum par pas), zone du sort en croix, cible, unité active. La grille neutre ne s'affiche qu'autour de l'unité active. |
| Post-traitement HD-2D | Bloom à seuil (seuls les émissifs et les reflets brillent), tilt-shift (effet maquette), étalonnage chaud dans les lumières et violet dans les ombres, vignettage léger, rais de lumière en panneaux additifs, brouillard de distance. Tout est réglable (`js/post.js`). |
| Particules | Lucioles, braises, poussière dans la lumière, fumée de cheminée. Calculées entièrement dans le shader, sans mise à jour CPU (`js/fx.js`). |

## Mesures

Banc d'essai (`?bench=40`) : Chrome headless, 1600 x 813 pixels, scène complète (25 chunks, ombres, bloom, tilt-shift).

| Machine | Temps GPU médian par image | Commentaire |
|---|---|---|
| Apple M4 Pro (Metal) | 2,7 ms (environ 370 images/s) | 467 appels de dessin, 67 000 triangles |
| Apple M4 Pro, rendu x2 (3200 x 1626) | 6,7 ms | coût du remplissage de pixels |
| Apple M4 Pro, 81 chunks (`radius=4`) | 7,0 ms à x2 | le streaming coûte peu |
| Apple M4 Pro, sans ombres ni tilt-shift | 1,9 ms | |
| SwiftShader (rendu logiciel sur CPU) | 160 ms | pire cas : aucun GPU |

**Non mesuré** : un vrai GPU intégré bas de gamme (Intel UHD, vieil AMD). En extrapolant, avec une marge large : 10 à 20 fois plus lent qu'un M4 Pro, soit 25 à 55 ms. Il faudra donc un préréglage « bas » : pas de tilt-shift, ombres à 1024, bloom à demi-résolution. C'est le premier test à faire sur du matériel réel.

## Captures

| Fichier | Contenu |
|---|---|
| `captures/iter1.png` à `iter8.png` | Les itérations successives (voir la note de recherche pour ce qui a changé à chaque fois) |
| `captures/meilleure.png` | Meilleur rendu, avec l'interface |
| `captures/meilleure-sans-interface.png` | Même vue sans interface |
| `captures/monde-ouvert.png` | Vue d'exploration : village, rivière, pont, forêt, sans grille |
| `captures/sans-post-traitement.png` | Même vue que la meilleure, sans bloom, tilt-shift, vignettage ni rais : pour voir ce que le post-traitement apporte |

Les captures viennent de Chrome headless en rendu logiciel (SwiftShader). Le rendu sur un vrai GPU est identique, à l'animation près.

## Limites (ce que le prototype ne prouve pas)

- **Pas de jeu** : pas de déplacement d'unité, pas de sort joué, pas de tour. La grille et l'interface sont une mise en scène.
- **Une seule ambiance** (fin d'après-midi, prairie). Pas de nuit, de pluie, de neige, d'intérieur ni de donjon.
- **Les sprites n'ont que l'animation d'attente**, et une seule direction. Marche, attaque, coup reçu, mort et 4 à 8 directions restent à faire. C'est le plus gros risque de production (voir la note).
- **Le village, le pont et le feu de camp sont posés à la main**, hors du système de chunks. En mode exploration, le terrain, l'eau et la végétation suivent la caméra, pas les bâtiments.
- **Aucune mesure sur GPU intégré ni sur mobile.**
- **Pas de réseau** : rien sur le serveur, les layers ni la synchronisation.
- **La qualité artistique est celle d'un premier jet d'agent** (environ 8 itérations). Une direction artistique tenue demandera une bible de style, des palettes par biome et des dizaines d'itérations.

## Fichiers

```
index.html        page, interface HTML, importmap Three.js 0.170 (CDN jsDelivr)
sprites.html      planche des sprites
js/rng.js         hasard déterministe, bruit
js/painter.js     peintre de pixel art par formes (couleur + normal map + émissif)
js/actors.js      designs des 4 héros, 2 bourbes, sanglier, curseur
js/textures.js    atlas de tuiles, pelouse macro, roche de Voronoï, façades, arbres, touffes
js/world.js       hauteurs, chunks, eau, maisons, pont, clôtures, caisses, flamme
js/grid.js        grille tactique, portée de déplacement
js/fx.js          particules
js/post.js        bloom, tilt-shift, étalonnage, vignettage
js/main.js        scène, lumière, unités, boucle, mode exploration, banc d'essai
```
