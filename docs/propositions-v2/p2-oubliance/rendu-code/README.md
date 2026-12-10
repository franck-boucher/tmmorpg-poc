# Oubliance : rendu HD-2D par le code

Copie du [prototype HD-2D](../../hd2d-poc/README.md), adaptée à l'univers d'Oubliance. Tout est dessiné par le code : aucune image, aucune génération IA dans le rendu.

![Capture finale](captures/finale.png)

## Lancer

```sh
cd docs/propositions-v2/p2-oubliance/rendu-code
python3 -m http.server 8802
# puis ouvrir http://localhost:8802/
```

Paramètres d'URL en plus de ceux du prototype : `brume=0` à `1` (taux de Brume du quartier), `bx0`, `bx1`, `bz0`, `bz1` (limites de la Brume), `px`, `pz`, `ps` (position et taille du pressoir). `sprites.html` montre la planche des nouveaux sprites.

## Ce qui change par rapport au prototype

| Élément | Changement (fichier) |
|---|---|
| Lumière | Heure grise : ciel couvert lumineux, soleil voilé, brouillard gris ardoise, ombres bleutées et jamais violettes (`main.js`, `post.js`) |
| La Brume | Désaturation et trame à 3 tons calculées dans le monde, injectées dans le morceau de shader du brouillard : tous les matériaux la reçoivent. La trame suit la surface (sol ou mur), donc elle ne grouille pas quand la caméra bouge. Bord déchiqueté par un bruit (`main.js`) |
| Le lustre | Réverbères, lanterne du Lustrier et fenêtres riches en nacre ; les réverbères tournent sur 5 couleurs (rotation de palette). Fenêtres pauvres à la chandelle (`main.js`, `textures.js`) |
| Décor | Herbe d'automne, feuilles mortes, arbres rouille, ocre et lie-de-vin, façades en pierre de taille à hautes fenêtres, toits d'ardoise, grand pressoir, rangs de vigne, eau de canal vert de jade (`textures.js`, `world.js`) |
| Sprites | Émaillée (émail blanc, bouclier en cloche), Découseur, Ravaudeuse (aiguille, bobine qui luit), Lustrier (lanterne de nacre) ; chien-de-cent-chiens recousu par le code à partir de pièces de pelage tirées au sort ; Pleureuse (voile, couronne de fleurs séchées, larmes de lustre) (`actors.js`) |
| Combat | La scène du §4.1 du dossier : les deux chiens annoncent qu'ils mordront le Lustrier (chevrons magenta), la Pleureuse vise une croix (cases magenta). Le magenta est hors palette (`grid.js`, `main.js`) |

## Captures

`captures/iter1.png` à `iter5.png` : les tours de regard. 1 : la Brume mouchetait toute la carte ; 2 : Brume limitée au quartier, trame alignée sur les surfaces, lumière moins plate ; 3 : Pleureuse plus pâle, nappes de Brume ; 4 : caméra et pressoir déplacés pour que le pressoir soit « à moitié rendu », Émaillée plus lisible ; 5 : eau de jade. `finale.png`, `finale-sans-interface.png`, `finale-sans-brume.png` : la vue retenue.

## Limites

Mêmes limites que le prototype (pas de jeu, animation d'attente seulement, une seule direction). La Pleureuse reste peu lisible à cette taille, les toits ne sont pas encore baroques, et le rendu est très en dessous des images générées par IA du dossier : c'est l'écart à combler.
