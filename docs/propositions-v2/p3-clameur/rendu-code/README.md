# CLAMEUR : rendu HD-2D par le code

Copie du prototype [`../../hd2d-poc/`](../../hd2d-poc/README.md), adaptée à l'univers de P3. Tout est dessiné par le code : aucune image, aucune IA d'image dans le rendu. Three.js vient d'un CDN, sans étape de build.

```sh
cd docs/propositions-v2/p3-clameur/rendu-code
python3 -m http.server 8801   # puis ouvrir http://localhost:8801/
```

Ce qui change par rapport au prototype :

| Fichier | Changement |
|---|---|
| `js/actors.js` | Palettes par peuple (cuivre, feutre indigo, pierre gris-ocre). Sprites : Porte-Pavois, Sans-Bruit, Accordeur, Fulminant, Chien de Sape, Gueulard déserteur, bannière, nuage d'orage. Le Fracas pétrifié (`makeFracasSheet`), peint comme un grand sprite. |
| `js/p3.js` (nouveau) | Anneau du Vœu posé sur les hauteurs des tuiles, onde dorée d'un vers, chevaux de frise, pieux, Porte-Voix. |
| `js/textures.js` | Palette du Champ Muet : prairie olive, boue brun-violet, toits de cuivre et vert-de-gris. |
| `js/world.js` | Une tranchée (la Sape) et de la boue dans la zone de combat. |
| `js/grid.js` | États « coup annoncé » (hachures rouges) et « orage » (crépitement). |
| `js/main.js`, `index.html` | Scène, caméra plus basse (22°), brouillard doré, vignettage coupé, interface en français avec le Vœu, le Bruit et la jauge du Vacarme. |

Paramètres d'URL ajoutés : `gd`, `gs`, `gtilt`, `gsink` (distance, taille, inclinaison et enfoncement du géant), `clear` (rayon sans arbres autour de lui), `vowR` (rayon de l'anneau du Vœu). Les paramètres du prototype restent valables (`hud=0`, `tilt=0`, `pitch`, `dist`, `tx`, `tz`...).

Captures : `captures/iter1.png` (premier jet), `iter4.png` (géant trop grand, coupé), `iter7-finale.png` (= `../concept-art/05-rendu-code-v1.png`), `iter8-geant-3d.png` (= `../concept-art/05-rendu-code.png`) et `iter8-geant-3d-sans-interface.png`.

## Itération 8 (révision du dossier)

- **Géant en vraie 3D** (`js/giant.js`, nouveau) : un héros humain en armure, agenouillé, qui souffle dans une longue trompe posée au sol, modelé en primitives Three.js avec une texture de pierre « pixel » et de la mousse. Il est éclairé par le soleil de la scène et projette son ombre. C'est un remplaçant du pipeline (c) de la recherche 01 (modèle 3D généré par IA) : il prouve la mise en scène, pas la qualité du modelé. `?giant=sprite` rend l'ancien géant plat.
- **Signature du Bruit** : ondes vert-de-gris qui partent du pavillon de la trompe (`makeNoiseRipples`) ; anneau du Défi et onde d'exploit passés du doré au vert-de-gris.
- **Lumière** : ciel couvert neutre à la place du voile doré, soleil moins orangé.
- **Caméra** : 18° au lieu de 22°, géant à 12 cases derrière la zone de combat (`gd`), échelle 0,45 (`gs`), tourné de 3/4 (`grot`), décalage latéral `glat`. Constat : au-delà de 15 cases environ, le géant sort du cadre par le haut ; la vue tactique ne montre pas l'horizon.
- **Interface** en mots simples : Défi, Légende, Tension de la région, Gardien · tank, « Attirer les coups ».
