# Le HD-2D par le code : faisable dans un navigateur, par des agents ?

> **Question** : peut-on obtenir le rendu HD-2D (Octopath Traveler, Triangle Strategy) dans un jeu web en monde ouvert, avec un art produit par le code et par des agents IA ?
> **Méthode** : lecture du post de xikhar et du dépôt pixelcore, transcription de la conférence d'Acquire sur Octopath Traveler (Unreal Fest Europe 2019), tutoriels HD-2D, commentaires de joueurs sur YouTube, un prototype construit et capturé en 8 itérations, 3 générations fal pour comparer les pipelines.
> **Livrables** : le prototype dans [`../hd2d-poc/`](../hd2d-poc/README.md), les tests d'assets dans [`hd2d-tests/`](hd2d-tests/).

![Le prototype : diorama HD-2D dessiné entièrement par le code](../hd2d-poc/captures/meilleure.png)

*Capture du prototype. Terrain, eau, arbres, maisons, 7 personnages, lumière, grille et interface : tout est généré par du code, sans aucune image.*

---

## En bref

- **Oui, c'est faisable, et le prototype le montre.** En une session, un agent a produit un diorama HD-2D crédible dans le navigateur : sprites pixel art éclairés en temps réel, terrain à hauteurs, eau, ombres, bloom, tilt-shift, particules, grille tactique. Aucune image n'est dessinée à la main ni générée.
- **La performance n'est pas le problème.** Sur un Apple M4 Pro, une image coûte 2,7 ms au GPU (environ 370 images par seconde), avec 25 chunks de monde chargés. Sur un vrai GPU intégré bas de gamme, ce n'est **pas encore mesuré** : c'est le premier test à faire.
- **La méthode pixelcore est la bonne pour les sprites, pas pour la 3D.** Pixelcore compose chaque image avec des formes, des matières et une lumière calculée. Son moteur est en 2D seulement. On reprend la méthode (formes, rampes, contrôles par captures) et on la branche sur Three.js.
- **Le vrai goulot n'est pas le rendu, c'est l'animation.** Le prototype n'a qu'une animation d'attente, dans une seule direction. Une classe jouable demande 4 à 8 directions et 6 à 10 animations. C'est là que le pipeline « modèle 3D généré, rendu en pixels par le code » est le plus prometteur (voir le test (c)).
- **Le pixel art généré directement par un modèle d'image est le pipeline le plus risqué.** Il ne respecte pas la grille, et il ne survit pas à la réduction à la vraie résolution du jeu. Le code sait le nettoyer quand l'image respecte déjà la grille, mais alors l'IA n'a rien apporté.
- **Pipeline recommandé** : le code impose la forme (palette, grille, contour, lumière, caméra), l'IA fournit la matière (modèles 3D, concepts, variations). Tout asset, quelle que soit son origine, passe par les mêmes filtres de code.
- **Alerte d'honnêteté** : le HD-2D est très associé à Square Enix. C'est un risque d'étiquette « clone d'Octopath », proche du risque « énième Dofus-like » de l'étude. Il faut une signature visuelle propre, et éviter le mot « HD-2D » dans la communication (Square Enix l'a déposé comme marque, **à vérifier**).

---

## 1. La méthode pixelcore, résumée

### 1.1 Le post de xikhar

Le post du 1er décembre 2026 (environ 150 000 vues) est une vidéo « How It's Made » d'un metroidvania en pixel art, fait en un jour avec Fable 5.2 et le MCP fal. Le post précédent (30 novembre) annonce un jeu qui tourne dans le navigateur, sans moteur, sans bibliothèque et sans sprites : tout est procédural et rendu en pixels en temps réel avec WebGL2. Une démo jouable est publiée (`xikhar.github.io/emberwick-demo`), et le prompt complet est sur un gist.

**Les réponses** n'ont pas pu être lues : dans le navigateur intégré, X demande une connexion pour afficher la conversation. Les seules réponses visibles sont celles de l'auteur (lien du prompt, lien de la démo) et une question d'un internaute sur une ressemblance avec le jeu Torii. C'est un indice du risque de comparaison avec des jeux existants, rien de plus.

**Le prompt (gist)** décrit un processus en quatre temps :

1. **Recherche** : comprendre le genre, les mécaniques, la caméra, les techniques WebGL.
2. **Références** : partir d'une image source, générer d'autres références avec fal (lieux, ennemis, éclairages, joueur), puis **verrouiller** celles qui collent au thème. Les références verrouillées servent d'entrée à toutes les suivantes. Les animations sont d'abord générées en vidéo, puis recodées image par image en procédural dans le moteur.
3. **Moteur** : un moteur WebGL maison, léger, qui rend tout « en pixels » (pas de sprites figés), avec un vrai système de lumière et d'ombres.
4. **Construction** : des sous-agents « constructeurs », des sous-agents « critiques » qui comparent strictement le résultat aux références (style, design, mouvement, performance), plusieurs tours construction puis revue, un fichier d'état global pour garder le fil, et le retour en recherche quand on bloque.

### 1.2 Le skill pixelcore

Le dépôt `xikhar/pixelcore` (licence MIT) est un « skill » d'agent : un mode d'emploi (`SKILL.md` et 16 fichiers de référence, environ 10 700 lignes), un moteur WebGL2 sans dépendance (environ 145 modules), un projet de départ et des scripts Node de capture et de contrôle.

**Le modèle mental.** Une image est une pile de **plans** (des couches de profondeur). Chaque plan porte des **surfaces**. Une surface, c'est trois choix indépendants :

- une **forme** (quels pixels) ;
- un **relief** (vers où regarde chaque pixel : une normale, c'est-à-dire la direction de la surface en ce point) ;
- une **matière** (une rampe de couleurs du sombre au clair, un motif, une réponse à la lumière).

Des **opérateurs de lumière** (soleil, lampes, ombres portées, brume, reflets, bloom) calculent l'éclairage. Des **opérateurs de mouvement** animent les formes. À la fin, l'image éclairée est **ramenée à une palette** choisie.

**Les 10 lois**, chacune avec sa raison. Les plus utiles pour nous : un pixel d'art = un pixel affiché à échelle entière ; aucune image collée (sa lumière peinte ne réagit pas aux lampes) ; la lumière est calculée, jamais peinte ; des grappes d'au moins 2 pixels, jamais de pixel isolé ; peu de zones lumineuses, et ce sont de vraies sources (le halo vient du bloom) ; mouvement en pixels entiers, par paliers ; tout est déterministe (même graine, même image).

**Le processus.** L'agent lance une horloge (45 minutes pour une image fixe, 90 pour un petit jeu), écrit une fiche technique chiffrée et un plan d'une ligne par objet visible, charge les grandes masses éclairées, valide une bande de test, puis construit. Il enchaîne ensuite des **tours de regard** : un script met l'image à côté de sa cible avec des zooms, mesure valeurs, lumière et répétitions, et finit par un bloc « SUIVANT » (quoi regarder, quoi faire, temps restant). Après trois passes sans progrès sur une zone, on remonte à la cause.

**Avec un générateur d'images.** Le skill sait utiliser fal, mais avec des garde-fous. Il faut joindre des recadrages agrandis 4 fois de rendus du moteur comme référence « de style seulement ». Il faut aussi tenir une **liste de défauts à ignorer** dans toute image générée : acteurs 1,4 à 2 fois trop grands, grille de pixels irrégulière (3,6 à 4,3 pixels source par pixel d'art), noirs écrasés, lumière peinte en halos d'aérographe, objets dupliqués, texte. Les images de la galerie « generated » sont présentées honnêtement comme des images de modèle, pas comme des rendus du moteur.

### 1.3 Ce que pixelcore apporte au HD-2D, et ce qu'il n'apporte pas

**Limite nette** : la description du skill dit qu'il n'est pas fait pour la 3D. Son moteur est un moteur 2D à lumière différée (plans empilés, profondeur par couche). Or le HD-2D est de la 3D : un décor en volume, une caméra en perspective, des sprites posés dans l'espace.

**Ce qu'on reprend** :

- **La méthode de dessin des sprites** : formes, reliefs et rampes plutôt que pixels posés un à un. Le prototype l'applique dans `js/painter.js`.
- **La normal map gratuite** : puisque chaque pixel a une normale, le code produit en même temps la couleur et la carte des normales. C'est exactement ce dont le HD-2D a besoin pour que les sprites réagissent aux lumières de la scène (Octopath utilisait des normal maps sur ses textures en pixel).
- **Les lois de style** : grappes, contour jamais noir, émissifs rares et réels, déterminisme.
- **Les tours de regard** : capturer, regarder, corriger. Le prototype a été construit ainsi, en 8 captures.

**Ce qu'on ne reprend pas** : le moteur lui-même, remplacé par Three.js pour la 3D.

---

## 2. La recette HD-2D, décortiquée

### 2.1 Ce que dit l'équipe d'Octopath Traveler (source primaire)

La conférence d'Acquire et Square Enix à l'Unreal Fest Europe 2019 détaille la recette. Les points clés :

- **L'intention** : fusionner le pixel art de la fin de la Super Famicom et le rendu photoréaliste moderne. Dès le premier film de concept, les sprites reçoivent un éclairage et des ombres dynamiques, les textures en pixel ont des normal maps et des reflets spéculaires, et un flou de profondeur façon objectif tilt-shift donne l'effet maquette.
- **Le piège de l'échelle** : le premier prototype en 3D « sonnait faux ». Deux corrections : une **focale étroite** (perspective douce, plus proche de la 2D) et un **décor en gradins**, plus haut vers le fond, pour retrouver la densité des cartes 2D. Les maisons sont petites, comme dans les anciens jeux. Les intérieurs sont à demi-échelle, avec une bascule invisible à la porte.
- **La construction des cartes** : un éditeur maison en blocs de 1 m (pentes, passages superposés, chemins peints), complété par des kits modulaires plus organiques. Les rivières suivent des splines.
- **La lumière** : les textures gardent leur lumière peinte venant du haut à gauche. L'éclairage 3D est réglé pour ne jamais la contredire. En donjon, une lampe éclaire toujours le personnage de face et projette son ombre sur les murs.
- **Le modelé** : la low-poly brute faisait vieillot une fois éclairée ; les modèles sont plus détaillés qu'ils n'en ont l'air. Les objets organiques (arbres, sacs) sont des **reliefs 2,5D** : du pixel art en demi-volume, sans dos.
- **Le tournant** : les testeurs ont jugé le premier prototype « vieille génération ». Ce sont les **matières** et le **post-traitement** qui ont rendu l'image moderne. Une seule matière maîtresse sert à tout le décor, avec projection des textures dans l'axe du monde (le pixel ne tourne jamais en biais), découpe circulaire des objets devant le personnage, mousse posée sur les dessus, balancement par le vent, dégradés par objet, émissifs qui clignotent.
- **Le post-traitement** : étalonnage (ombres colorées, jamais noires), bloom réservé aux émissifs forts, flou de profondeur à bokeh gardé malgré son coût, reflets d'objectif ciblés, cubemap d'ambiance, **vignettage réglable dans les options** (avec la zone de netteté).

### 2.2 Les ingrédients, et ce que le prototype en fait

| Ingrédient | Rôle | Dans le prototype | Coût |
|---|---|---|---|
| Sprites pixel art en panneaux face caméra (*billboards*) | Le cœur du style | Dessinés par le code, 4 frames d'attente, normal map générée | Faible |
| Décor 3D texturé en pixel | Profondeur, maquette | Terrain en tuiles à hauteurs, falaises de roche de Voronoï, maisons low-poly à façades générées, arbres en sprites (comme les reliefs d'Octopath), sapins à facettes | Faible |
| Projection des textures dans l'axe du monde | Le pixel ne se déforme pas | Les tuiles sont alignées sur la grille. La pelouse est une texture de 64 x 64 qui se raccorde sur ses bords, pour cacher la grille des tuiles | Nul |
| Focale étroite, vue plongeante | Lecture 2D, effet maquette | 20°, caméra en diagonale à 33° | Nul |
| Éclairage dynamique des sprites | Le côté « HD » | Soleil chaud, ciel froid, remplissage bleu-violet à l'opposé, feu de camp, lanternes, orbe | Moyen |
| Ombres des sprites | Ancrage au sol | Double invisible tourné vers le soleil (sinon un panneau vu de profil ne projette qu'un trait) | Moyen |
| Bloom | Lumières qui « vivent » | Seuil haut : seuls les émissifs et les paillettes d'eau brillent | Faible |
| Tilt-shift | Effet maquette | Flou selon la hauteur dans l'écran, bande nette sur l'action | Faible |
| Étalonnage et vignettage | Ambiance | Ombres violettes, hautes lumières chaudes, vignettage léger et réglable | Nul |
| Eau | Signature des décors | Shader accroché à la grille de pixels, animé par paliers, écume, paillettes | Faible |
| Particules, rais de lumière, brouillard | Atmosphère | Lucioles, braises, poussière, fumée, panneaux additifs, brouillard de distance | Faible |

![Même vue sans post-traitement](../hd2d-poc/captures/sans-post-traitement.png)

*Même vue sans bloom, tilt-shift, vignettage ni rais de lumière. L'image reste propre, mais elle perd l'effet maquette. C'est exactement le constat d'Acquire : le post-traitement fait la moitié du style.*

### 2.3 Triangle Strategy : le cas du tactique

Triangle Strategy est un tactique sur grille isométrique, avec hauteur, orientation (dos, flanc) et terrains élémentaires (eau plus foudre, feu sur l'herbe). Son HD-2D est noté 8 sur 10 dans l'étude. Ses défauts sont ailleurs : 75 à 80 % de dialogues selon des joueurs, et seulement 59 % d'avis récents positifs sur Steam. Le style sert donc très bien un tactique, mais il ne le sauve pas. Le prototype reprend ses codes : grille à la hauteur des tuiles, avantage de hauteur (l'archère est sur la crête), portée de déplacement qui refuse les marches de plus d'un niveau.

---

## 3. Faisabilité web

### 3.1 Quel moteur ?

| Option | Pour | Contre | Verdict |
|---|---|---|---|
| **Three.js** (WebGL2, WebGPU en cours de généralisation) | Le plus connu des agents. Aucune étape de build (importmap). Post-traitement disponible (bloom, passes sur mesure). Prouvé par le prototype | Pas d'éditeur. L'architecture du jeu est à écrire nous-mêmes | **Recommandé** |
| **Babylon.js** | Chaîne de post-traitement complète intégrée (bloom, flou de profondeur, aberration chromatique, grain). WebGPU mûr. Outils d'inspection | Plus lourd, un peu moins connu des agents | Plan B solide |
| **PlayCanvas** | Moteur web performant | Pensé autour de son éditeur en ligne, moins adapté à un flux 100 % agents | Non |
| **Godot (export web)** | Éditeur complet, bon pour le HD-2D sur PC | L'export web utilise le rendu « Compatibilité ». Un tutoriel HD-2D sous Godot 4.1 dit que les effets HD-2D n'y fonctionnent pas et conseille d'aller voir ailleurs pour un jeu web. **À revérifier** sur la version actuelle | Non pour le web |

### 3.2 Performance mesurée

Banc d'essai intégré au prototype (`index.html?bench=40`), scène complète :

| Configuration | Temps GPU médian par image |
|---|---|
| Apple M4 Pro, 1600 x 813 | **2,7 ms** (467 appels de dessin, 67 000 triangles) |
| Apple M4 Pro, rendu x2 (3200 x 1626) | 6,7 ms |
| Apple M4 Pro, 81 chunks chargés au lieu de 25, rendu x2 | 7,0 ms |
| Apple M4 Pro, sans ombres ni tilt-shift | 1,9 ms |
| Rendu logiciel sur CPU (SwiftShader, aucun GPU) | 160 ms |

Lecture : il reste une marge énorme sur un GPU récent. Le coût vient surtout du nombre de pixels (le rendu x2 coûte 2,5 fois plus), pas du monde chargé.

**Non mesuré : un vrai GPU intégré** (Intel UHD, vieil AMD), c'est-à-dire la machine typique d'une partie du public. Une extrapolation large donne 25 à 55 ms par image, donc trop lent sans réglages. Parades prévues : un préréglage « bas » (pas de tilt-shift, ombres en 1024, bloom à demi-résolution, rendu à 0,75), et une mesure automatique au premier lancement qui choisit le préréglage. **C'est la première chose à tester sur du matériel réel.**

### 3.3 Monde ouvert sans chargement

Le prototype découpe le monde en **chunks** de 16 x 16 tuiles, construits à la volée autour de la caméra (mode `?explore=1`). Chaque chunk est calculé à partir d'une graine : le serveur et le client calculent le même terrain sans échanger de données lourdes. Seules les modifications (maisons, objets posés) seraient à transmettre. Arbres, touffes, sapins et rochers sont **instanciés** : un seul appel de dessin par type de décor et par chunk.

**Un point fort inattendu : la grille tactique, c'est le terrain.** Comme dans l'éditeur d'Octopath, le monde est fait de tuiles d'un mètre à hauteurs entières. Un combat peut donc s'ouvrir sur place : on affiche la grille sur les tuiles où l'on se trouve, sans changer de carte. Cela colle à la règle « monde ouvert sans chargement ».

![Vue d'exploration : village, rivière, pont, forêt](../hd2d-poc/captures/monde-ouvert.png)

*Même monde, vue d'exploration sans grille. La grille n'est qu'une couche affichée sur les tuiles du terrain.*

**Limites** : dans le prototype, le village, le pont et le feu de camp sont posés à la main, hors du système de chunks. Rien n'est testé côté réseau (serveur, layers, synchronisation).

---

## 4. Quatre pipelines d'assets, testés

Le même personnage (un garde en armure, cape rouge, bouclier rond, épée) a servi aux comparaisons. Trois générations fal ont été utilisées sur les quatre autorisées.

### 4.1 (a) Pixel art 100 % code

![Sprite du garde dessiné par le code](hd2d-tests/a-code-guerrier-x8.png)

*Le garde du prototype, 32 x 40 pixels, agrandi 8 fois. Aucune image source : une quarantaine de formes, quatre rampes, un contour sélectif.*

- **Forces** : cohérence totale (mêmes rampes, lumière et contour partout), normal map gratuite, animation par parties, déterminisme, coût nul, aucune trace de « look IA ».
- **Limites** : le plafond artistique dépend du talent de l'agent et des itérations. Les visages à 32 pixels sont durs. Les créatures organiques complexes (dragon, boss) sont longues à composer. Le risque n'est pas le « look IA », c'est le **« look programmeur »** : des formes trop géométriques et des personnages qui se ressemblent.

### 4.2 (b) Pixel art généré par IA, puis nettoyé par le code

Deux essais avec Nano Banana 2.1 (Retro Diffusion n'est pas au catalogue fal, et les CGU de PixelLab et Retro Diffusion n'ont pas pu être lues pendant l'étude). L'outil de nettoyage (`hd2d-tests/nettoyage.html`) :

1. retire le fond par remplissage depuis les bords ;
2. détecte la taille réelle du pixel ;
3. ré-échantillonne une case = un pixel ;
4. ramène chaque couleur à la palette des sprites du jeu ;
5. supprime les pixels orphelins ;
6. applique le même contour que le peintre de code.

**Essai b1, texte seul :**

![Garde généré par IA, puis nettoyé par le code](hd2d-tests/comparaison-b1-ia-texte-seul-h40.png)

*À gauche, l'image générée. Au centre, le nettoyage par le code à la résolution du jeu. À droite, le sprite 100 % code.*

Constats :

- L'image brute a le « look pixel art IA » typique : trop propre, des proportions de mascotte, un gros « V » générique sur le bouclier, et une grille irrégulière (le modèle dessine une illustration *déguisée* en pixel art).
- Ramenée à la vraie résolution du jeu (40 pixels de haut), elle s'effondre : le visage disparaît, les plaques deviennent de la bouillie.
- Le rouge vif passe à l'orange : la palette du jeu ne contient pas ce rouge. **Verrouiller la palette marche, à condition qu'elle contienne les teintes visées.**

**Essai b2, guidé par le sprite de code** (« redessine ce personnage avec plus de détail ») :

![Garde redessiné par IA à partir du sprite de code](hd2d-tests/comparaison-b2-ia-guidee-par-code-auto.png)

Constats :

- Le modèle a **recopié** le sprite de code à plus grande échelle, sans ajouter de détail, et il a coupé les pieds.
- Le nettoyage retrouve la bonne grille (pas détecté de 29 pixels, soit 30 x 41 pixels d'art), mais avec un double contour.

**Conclusion** : pour des sprites de jeu à leur vraie résolution, l'IA d'image n'apporte presque rien, et elle apporte le risque le plus visible. Elle reste utile en amont, pour chercher des idées (concepts, silhouettes, palettes), et pour les grandes images (portraits de dialogue, illustrations), à condition d'en assumer et d'en maîtriser le style.

### 4.3 (c) Modèle 3D généré, rendu en sprites par le code

Une génération Hunyuan 3D (image vers 3D, à partir de l'image b1), puis un rendu par le code (`hd2d-tests/rendu3d.html`) : caméra orthographique plongeante, rendu en 40 x 48 pixels, palette du jeu, contour sélectif, 8 directions.

![Modèle 3D généré, rendu en 8 directions par le code](hd2d-tests/c-3d-rendu-pixel-8-directions.png)

*Ligne 1 : rendu 3D brut en basse résolution. Ligne 2 : après la palette du jeu et le contour. 8 directions, issues d'un seul modèle.*

Constats :

- **C'est le résultat le plus prometteur pour la production.** Un modèle donne 8 directions parfaitement cohérentes. Avec un squelette (l'étude note que fal propose de l'auto-rig), chaque animation se fait une fois pour toutes les directions. C'est la recette de Dead Cells (un seul artiste, de la 3D rendue en sprites), automatisée.
- **Défauts** : le modèle a **inventé** un motif dans le dos de la cape (il faut contrôler et corriger), il reste du bruit de pixels (le nettoyage des orphelins n'était pas branché sur ce test), et le fichier pèse 17 Mo pour 40 000 faces. Ce n'est pas grave : le modèle ne sert qu'hors ligne, pour fabriquer les sprites.
- **Le « look IA » disparaît en grande partie** au passage en 40 x 48 pixels avec la palette du jeu, car le code impose la forme finale.

### 4.4 (d) Décors procéduraux low-poly et voxel

C'est ce que fait tout le décor du prototype : tuiles à hauteurs, falaises, maisons, sapins à facettes, arbres en sprites. Le résultat est convaincant, à une condition rappelée par Acquire : de la low-poly brute fait vieillot. Ce sont les matières (textures pixel générées, émissifs, normal maps), la lumière et le post-traitement qui la rendent moderne. Risque : un rendu « Minecraft » si l'on reste sur des blocs. Parade : des kits modulaires plus organiques par-dessus la grille, comme Octopath.

### 4.5 Synthèse

| Pipeline | Qualité atteinte ici | Volume possible | Risque de « look IA » | Rôle recommandé |
|---|---|---|---|---|
| (a) 100 % code | Bonne, cohérente | Moyen (long par design) | Nul (risque « look programmeur ») | Base de tout : héros, PNJ, effets, interface, décor |
| (b) Pixel art IA, puis code | Faible à la résolution du jeu | Élevé | **Élevé** | Concepts et recherche seulement |
| (c) 3D IA, puis rendu par le code | Bonne, très cohérente en 8 directions | **Élevé** | Faible après palette et contour | Créatures, boss, montures, classes à animations nombreuses |
| (d) Décor procédural | Bonne avec matières et post-traitement | Très élevé | Nul | Monde ouvert, chunks |

---

## 5. Le pipeline recommandé

**Le principe** : le code impose la forme, l'IA fournit la matière, et tout passe par les mêmes filtres. Aucune restriction sur l'IA : elle peut intervenir à toutes les étapes. Ce qui compte, c'est que l'image finale respecte la bible de style, quelle que soit son origine.

1. **Bible de style exécutable** : palettes par biome (avec toutes les teintes visées), nombre de marches par rampe, direction de la lumière de dessin (haut-gauche-avant), règle de contour, taille de pixel par catégorie d'objet, densités. C'est un fichier lu par les outils, pas un PDF.
2. **Filtres communs**, appliqués à tout asset : grille, palette, suppression des orphelins, contour, normal map. Les outils `nettoyage.html` et `rendu3d.html` en sont la première version.
3. **Linter d'art**, qui contrôle automatiquement : couleurs hors palette, pixels isolés, contour noir pur, silhouette reconnaissable à 48 pixels en noir (exigence de l'étude, Loi 10), lisibilité daltonienne.
4. **Personnages jouables** : corps de base dessinés par le code (pour la cohérence et les tenues visibles), animations par parties. Le pipeline (c) prend le relais quand le volume d'animations l'impose.
5. **Créatures et boss** : pipeline (c). Concept par l'IA d'image, modèle 3D par l'IA, rig, animations, rendu par le code, contrôle humain.
6. **Décor** : procédural (d), avec des kits modulaires générés ou codés. Textures pixel générées par le code, éventuellement à partir de matières proposées par l'IA puis filtrées.
7. **Effets, eau, lumière, interface** : 100 % code.
8. **Tours de regard à la manière de pixelcore** : chaque asset et chaque scène passent par capture, comparaison à la cible, correction. Un agent critique distinct note le résultat (comme dans le prompt de xikhar).

---

## 6. Ce que le prototype prouve, et ce qu'il ne prouve pas

### 6.1 Les itérations

| Capture | Ce qui a changé |
|---|---|
| ![iter1](../hd2d-poc/captures/iter1.png) | **Itération 1** : première version complète. Déjà lisible comme HD-2D. Défauts : caméra trop loin, bande noire en bas (taille de fenêtre), grille partout, sol qui montre chaque tuile. |
| ![iter3](../hd2d-poc/captures/iter3.png) | **Itérations 2 et 3** : caméra rapprochée, gestion du redimensionnement, pelouse « macro » qui se raccorde sur ses bords, roche en cellules de Voronoï, touffes d'herbe plus discrètes. |
| ![iter5](../hd2d-poc/captures/iter5.png) | **Itérations 4 et 5** : ombres des sprites par doubles tournés vers le soleil (les ombres apparaissent enfin), lumière de remplissage froide, rais de lumière, cadrage avec la rivière. Correction d'un comportement non défini dans les shaders. |
| ![iter7](../hd2d-poc/captures/iter7.png) | **Itérations 6 et 7** : grille neutre limitée aux abords de l'unité active (le monde redevient un monde, pas un plateau de jeu), rais adoucis, écume affinée. Retenue comme meilleure capture. L'itération 8 (caméra plus proche) a été rejetée : trop de flou. |

### 6.2 Ce qui est prouvé

- Un agent peut produire, par le code seul, un rendu qu'un joueur reconnaît comme HD-2D.
- Les sprites dessinés par le code supportent l'éclairage dynamique, grâce aux normal maps générées en même temps que la couleur.
- Le web tient la charge sur un GPU récent, avec une marge large.
- Le monde en chunks déterministes et la grille tactique sur le terrain fonctionnent ensemble.
- Le pipeline (c) donne 8 directions cohérentes à partir d'une seule génération.

### 6.3 Ce qui n'est pas prouvé

- **L'animation à l'échelle** : marche, attaque, coup reçu, mort, en 4 à 8 directions, pour 8 classes ou plus. C'est le plus gros chantier.
- **La performance sur GPU intégré et sur mobile.**
- **La variété** : une seule ambiance (prairie en fin d'après-midi). Ni nuit, ni pluie, ni neige, ni intérieur, ni donjon.
- **Le réseau** : rien sur les layers, le serveur ou la synchronisation.
- **Le niveau artistique final** : c'est un premier jet en 8 itérations. Une direction artistique tenue demandera une bible, des palettes par biome et beaucoup plus de tours.
- **L'avis des joueurs** : personne n'a encore vu ces images.

---

## 7. Risques et parades

| Risque | Gravité | Données | Parade |
|---|---|---|---|
| **Étiquette « clone d'Octopath »** | Haute | Le HD-2D est le style maison de Square Enix (une dizaine de jeux). L'étude : le générique est puni (Loi 10) | Signature propre : palette, lumière, univers, et un trait reconnaissable (par exemple un éclairage par factions, une saison visuelle par région). Ne jamais écrire « HD-2D » dans la communication (marque Square Enix, à vérifier) |
| **Lassitude du flou et du vignettage** | Moyenne | Commentaires de joueurs : flou et bloom qui « boueusent » l'image d'Octopath 1 (15 likes), bordure sombre détestée, préférence pour la netteté des remakes récents | Post-traitement sobre par défaut, curseurs dans les options (comme Octopath le faisait déjà), mode « net » |
| **Lassitude du pixel art** | Faible à moyenne | Commentaires majoritairement positifs (« fusion de l'ancien et du nouveau », 45 likes). Minorité gênée par des sprites 2D devant des décors 3D. Critique « pixel art générique » | Sprites plus grands et plus expressifs que la moyenne, silhouettes de classe fortes |
| **Look IA** | Moyenne | Tactical RPG : 50 % des démos du Next Fest déclarent de l'IA. Rejet du « slop » visible. Faux positifs fréquents | Tout asset passe par les filtres de code. Pas de pixel art généré brut en jeu. Transparence assumée : page « comment c'est fait » |
| **Cohérence sur des centaines d'assets** | Haute | C'est le défaut n°1 des pipelines génératifs (étude, D8) | Bible exécutable, palette verrouillée, linter, filtres communs, tours de regard |
| **Volume d'animation** | **Très haute** | Le prototype n'a qu'une animation d'attente | Pipeline (c) avec rig pour les gros volumes, animation par parties pour les héros, peu d'animations mais très lisibles (leçon de l'étude sur les tactiques) |
| **Performance sur GPU modeste** | Moyenne | 2,7 ms sur M4 Pro, iGPU non mesuré | Préréglages automatiques, mesure au premier lancement, test sur matériel réel en priorité |
| **Mobile plus tard** | Moyenne | Post-traitement coûteux | Préréglage mobile sans tilt-shift ni ombres temps réel (ombres en disques), rendu à résolution réduite |

---

## 8. Ce que dit l'étude, et mon avis franc sur ta préférence

### 8.1 La perception du pixel art et du HD-2D

- **La DA sépare peu les succès des échecs** (+1,2 point d'écart seulement), mais **le générique tue** (Loi 10). La DA est jugée sur **image fixe**. Or le HD-2D est justement fort en image fixe : l'effet « carte postale », ou « chaque capture est une carte postale », comme l'écrit un spectateur d'une vidéo française sur le HD-2D.
- **Le pixel art est une valeur sûre chez les indés solo** (Stardew Valley, Celeste) : cohérence avant richesse. Un commentaire très liké (765 likes) résume l'atout : le pixel art évite la « vallée de l'étrange » et laisse l'imagination compléter.
- **Pour Dofus 3**, le reproche dominant est une DA « lisse », « jeu mobile », avec des classes indistinctes. Le pixel art éclairé est l'inverse de ce lissé : c'est un bon contre-pied.
- **Sur l'IA**, la frontière perçue en 2026 passe entre le code (de plus en plus toléré) et le contenu visible (image, voix, texte, encore rejetés). L'art produit par le code, et dit comme tel, est du bon côté de cette frontière.

### 8.2 Ta préférence baisse-t-elle les chances de succès ?

**Globalement non, elle les augmente plutôt**, avec trois réserves franches.

1. **Le risque de clone.** HD-2D plus tactique sur grille, cela évoque immédiatement Triangle Strategy. L'étude montre que l'étiquette « encore un X-like » est le risque par défaut. Parade : le HD-2D doit être le *moyen*, pas l'identité. L'identité, c'est l'univers, le lingo, les factions, et une signature visuelle à nous.
2. **Le coût de l'animation.** C'est la dépense cachée du pixel art : chaque direction et chaque animation se dessine. Sans le pipeline (c) ou une animation par parties très efficace, la production cale. C'est le prochain point à prouver.
3. **Le web et les petites machines.** Le HD-2D est gourmand en post-traitement. Si le jeu rame sur un portable de bureau, la promesse « gratuit dans le navigateur » tombe. Il faut un mode bas qui reste beau.

---

## 9. Prochaines étapes, par priorité

1. **Mesurer sur du matériel modeste** (portable avec GPU intégré, vieux PC) et construire les préréglages automatiques.
2. **Une classe complète en animation** : marche, attaque, sort, coup reçu, mort, en 4 directions. Une version 100 % code et une version pipeline (c), comparées à l'œil et au temps passé.
3. **La bible de style exécutable et le linter**, avec des palettes par biome.
4. **Une deuxième ambiance** (nuit en donjon, éclairée par la lanterne du personnage, comme Octopath) pour vérifier que le système tient hors de la carte postale ensoleillée.
5. **Le combat sur place** : passer de l'exploration au combat sans chargement, sur les tuiles du monde.
6. **Le test joueurs sur images fixes** : 20 joueurs de la cible, captures du prototype contre captures de jeux du marché. Questions : « est-ce que ça te donne envie ? », « est-ce que ça fait IA ? », « à quoi ça te fait penser ? ».

---

## Sources

- Post X de xikhar, 1er décembre 2026, et post du 30 novembre (lecture seule ; réponses non accessibles sans connexion). Gist du prompt : `gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525`.
- Dépôt `github.com/xikhar/pixelcore` (MIT) : `SKILL.md`, `references/style.md`, `references/references.md`, `references/characters.md`, galerie.
- Conférence « The Fusion of Nostalgia and Novelty in Octopath Traveler », Unreal Fest Europe 2019, Unreal Engine sur YouTube (`K6wW0pO08LE`), transcription japonaise.
- Tutoriel « HD-2D Style in Godot 4.1 » (YouTube `ZM9e2yKaybg`) et « Can Godot Handle HD-2D? » (YouTube `tNL8bKycdjk`).
- Commentaires YouTube : « Is HD-2D Taking Over JRPGs? » (`_AESu8lz2b4`), « Comment Square Enix a imposé son style ? » (`WYGcwU49nEY`), « Why Do So Many Indie Games Use Pixel Art? » (`bf6rmY7wRiA`), « The Problem With Pixel Art » (`5oYxi8yh3kc`), test de Dragon Quest III HD-2D (`FXshks47YCQ`), Triangle Strategy (`hEOw1TiDkvs`).
- Étude du projet : `docs/etude/00-synthese/SECRETS-DU-SUCCES.md` (Lois 10 et 11, décision D8), `VOIX-DES-JOUEURS-CONSOLIDEE.md`, `02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md`, `05-tech-ia/generation-assets-ia-2026.md`.
- Générations fal : `google/nano-banana-2.1` (b1), `google/nano-banana-2.1/edit` (b2), `fal-ai/hunyuan-3d/v3.1/pro/image-to-3d` (c). Le modèle 3D (17 Mo) n'est pas versionné ; l'aperçu fal est dans `hd2d-tests/c-3d-apercu-fal.png`.
