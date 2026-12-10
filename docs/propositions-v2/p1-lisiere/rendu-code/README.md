# LISIÈRE : rendu par le code

Copie du [prototype HD-2D](../../hd2d-poc/README.md), adaptée à l'univers de LISIÈRE. **Tout est dessiné par le code** : aucune image, aucune génération IA dans le rendu. Three.js vient d'un CDN, sans étape de build.

![Rendu final](captures/iter5.png)

## Lancer

```sh
cd docs/propositions-v2/p1-lisiere/rendu-code
python3 -m http.server 8800
# puis ouvrir http://localhost:8800/
```

Paramètres utiles en plus de ceux du prototype : `white=0` (sans le Blanc), `tele=0` (sans les annonces des monstres), `ring=0` (sans le cercle de lanternes), `wx`, `wz`, `ww`, `wh` (position et taille de la brume).

## Ce qui change par rapport au prototype

| Élément | Changement (fichier) |
|---|---|
| Ambiance | Nuit à lanternes : lune froide, ciel indigo, brouillard bleu (`js/main.js`) |
| Palette | Herbe sarcelle et mousse, roche ardoise, boue des Brûlis, bois goudronné, galets gris (`js/textures.js`) |
| Veines d'ambre | Tuiles de falaise avec une carte émissive : la Sève est la seule couleur vraiment lumineuse, et seulement par endroits (`js/textures.js`, `js/world.js`) |
| Maisons | Coques : navires retournés, proue, quille, façade à hublot éclairé, voile en auvent (`js/world.js`) |
| Éclairage public | Mâts-réverbères à vergue et lanterne pendue ; un cercle de 7 lanternes autour du combat (`js/world.js`, `js/main.js`) |
| Le Blanc | Mur de brume en trois couches, bruit animé par paliers, bords déchiquetés (`js/world.js`) |
| Personnages | Nora (Palissadière, palissade portée, masque de toile), Sam (Vigie, arbalète), Iban (Calfat, seau de brai), Joss (Saigne-Pierre, veinures et flamme de Sève) (`js/actors.js`) |
| Monstres | Un Resté (écorce, pierre blanche, visage sans bouche, cœur d'ambre qui bat) et deux Ronge-Mèches (papillons de nuit aux ailes déchirées) (`js/actors.js`) |
| Annonces | Veines de lumière au sol, du monstre à la case visée (`js/main.js`) |
| Interface | Textes de la compagnie, panneau de tour centré, bulle de lingo (`index.html`) |

## Itérations (captures)

1. `iter1.png` : première adaptation. Trop sombre, la palette sarcelle disparaît ; annonces trop épaisses ; le Resté est une tache violette ; coques et Blanc hors cadre.
2. `iter2.png` : scène éclaircie, roche et herbe recolorées, annonces affinées, Resté agrandi et masque blanchi, caméra reculée : les coques entrent dans le cadre.
3. `iter3.png` : voiles assombries (elles éblouissaient), veines en diagonale (verticales, elles se lisaient comme des flammes), une annonce en moins.
4. `iter4.png` : caméra plus basse ; brume repensée (bleutée sous la lune, bords irréguliers) ; icônes de sorts adaptées.
5. `iter5.png` : la brume « mange » la forêt en haut à gauche, le camp reste à droite ; panneau de tour centré pour la laisser voir. `iter5-sans-interface.png` : même vue sans interface.

## Limites

- Toujours une seule animation (attente) et une seule direction par sprite.
- Le Resté est dessiné par le code ; le pipeline prévu pour les créatures (modèle 3D généré, rendu en sprites) n'est pas encore testé.
- Les captures viennent de Chrome headless en rendu logiciel (SwiftShader).
- Les sprites restent plus simples que ceux des concept arts : c'est l'écart qu'il faudra combler par des itérations de DA.
