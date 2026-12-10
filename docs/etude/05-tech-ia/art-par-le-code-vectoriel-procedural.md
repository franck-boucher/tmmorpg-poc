# Art par le code : vectoriel, squelettal, shaders, procédural

> **Périmètre** : comment un dev solo, sans artiste ni budget d'assets, peut produire via des agents IA (Claude + MCP fal) une direction artistique au niveau (ou au-dessus) du style Flash vectoriel animé de Dofus/Wakfu. Couvre : SVG écrit par LLM, génération vectorielle (Recraft), vectorisation (VTracer), animation squelettale 2D (Spine, DragonBones, Rive, Lottie, Inochi2D, maison), shaders stylisés (toon, outline, dithering, CRT), génération procédurale (WFC, animation procédurale), pixel art par IA (PixelLab), et jeux à DA réussie avec moyens minimes.
> **Période couverte** : 2004 (Dofus Flash) → décembre 2026.
> **Méthode** : lecture directe de sources primaires (docs officielles d'outils, dépôts GitHub, papiers arXiv, API Steam officielle, devlogs de développeurs, catalogue fal), Wikipédia pour les faits datés. Les médias de review ne sont utilisés que pour des faits.
> **Limite importante de méthode** : le quota global de recherches web de cette session était déjà épuisé quand cette étude a commencé (limite partagée entre agents). Tout a donc été collecté par lecture directe d'URL connues (WebFetch, API Steam). Conséquences : peu de « voix des joueurs » directes (forum.ankama.com n'a pas répondu (DNS), le devblog dofus.com a renvoyé une erreur 403, et pas de recherche YouTube/X possible). Voir « Zones d'ombre ».
> **Date** : 2026-12-03.

---

## TL;DR

- **Le style Ankama était un choix technique avant d'être un choix esthétique** : Flash = vectoriel + animation par symboles/pièces, donc des sprites légers, recolorables, zoomables et un look « dessin animé » cohérent. Ce style a été primé au Flash Festival Paris 2004, au FlashForward 2006 et à l'IGF 2006 (FAIT, [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus)). C'est exactement le type d'art qu'un agent qui écrit du code peut reproduire : des formes, des calques nommés, des transformations.
- **Le revers technique de Flash a coûté environ 5 ans à Ankama** : Flash est arrivé en fin de vie le 31/12/2020 ([Adobe](https://www.adobe.com/products/flashplayer/end-of-life-alternative.html)). Le portage Unity de Dofus, annoncé fin 2019, a été scindé en 2020, recentré en 2021, et n'est sorti en « Dofus 3 » que le 03/12/2024 (FAIT, Wikipédia FR). Leçon : **source vectorielle oui, runtime propriétaire non**.
- **Les LLM écrivent du SVG de mieux en mieux, mais pas encore des personnages de niveau Ankama en un seul jet.** Le benchmark informel « pélican à vélo » de Simon Willison montre fin 2026 des SVG « all excellent » chez Gemini 4 Argon, très bons chez Gemini 4 Carbon et GPT-6.2 Astra. Opus 5.5, Sonnet 5.5 et Fable 5.2 à effort *max* n'ont rendu aucun SVG : ils ont épuisé 128 000 tokens de réflexion, ce que l'auteur décrit comme un **bug** et non comme un défaut de dessin. À effort *xhigh*, Sonnet 5.5 et Fable 5.2 produisent des pélicans jugés « good » ([simonwillison.net](https://simonwillison.net/tags/pelican-riding-a-bicycle/)). Le SVG LLM est très fort pour les icônes, l'UI, les tuiles, les props et les pièces modulaires. Il reste faible pour un personnage « hero » expressif.
- **La génération vectorielle IA est mûre et disponible sur fal** : Recraft V4.1 text-to-vector (SVG éditable « avec calques structurés »), Recraft V4 Styles (cohérence de style à partir de 1 à 10 images de référence), Recraft Vectorize et Vectorize Pro ([catalogue fal](https://fal.ai), [docs Recraft](https://www.recraft.ai/docs)). Ordre de prix : 0,022 à 0,04 $ par image vectorielle, et 0,01 à 0,04 $ par vectorisation (FAIT, docs Recraft).
- **Le pivot de cohérence, c'est le « style guide exécutable »** : palette, épaisseurs de contour, règles de silhouette et proportions encodées en tokens et vérifiées par script. Avec des agents, la cohérence vient des contraintes vérifiables, pas du talent de la main.
- **Pour l'animation, l'outil le plus agent-friendly est un rig maison en JSON** (squelette + pièces SVG nommées + clés), avec une compatibilité de format Spine en option. Spine est le standard pro avec le plus de runtimes (Godot, Pixi, Phaser, Unity, Three.js…), mais son runtime exige une licence éditeur (69 à 379 $ en promo, Enterprise au-delà de 500 k$ de CA) ([Esoteric](https://esotericsoftware.com/spine-purchase)). Rive a des runtimes MIT sans royalties et du scripting en Luau, mais aucun runtime Godot officiel ([rive.app](https://rive.app/runtimes)). DragonBones est en déclin et pointe vers « LoongBones » ([GitHub](https://github.com/DragonBones/DragonBonesJS)). Lottie est un format de lecture d'animations, pas un système de gameplay.
- **Les shaders sont le multiplicateur de DA le moins cher** : toon + outline + éclairage par normal maps (Dead Cells), dithering 1-bit (Obra Dinn), filtre VHS/CRT (Balatro). Un shader global unifie des assets de sources hétérogènes, ce qui est **crucial quand les assets viennent de 3 générateurs différents**.
- **Le procédural est une DA en soi** : WFC (Townscaper, Bad North, Caves of Qud) ([mxgmn/WFC](https://github.com/mxgmn/WaveFunctionCollapse)) et animation procédurale (Rain World, talk GDC 2016). Pour un tactical, les cartes de combat iso générées par contraintes sont une évidence.
- **Les grands succès à petits moyens ont un style contraint et lisible, pas un style riche** : Balatro (solo, LÖVE/Lua, plus de 5 M de ventes en janvier 2025), Obra Dinn (solo, 1-bit), Vampire Survivors, Brotato, Dead Cells (un seul artiste la première année, puis deux). Données Steam ci-dessous.
- **Recommandation de pipeline** : *Recraft Styles (concept + pièces) → nettoyage/normalisation SVG par script → découpage en pièces nommées par agent → rig JSON maison → rastérisation en atlas multi-résolution au build → shader toon/outline/palette au runtime.* Les cartes sont procédurales (WFC sur grille iso), l'UI et les icônes sont en SVG écrit par LLM.

---

## Chronologie & chiffres clés

| Date | Événement / chiffre | Type | Source |
|---|---|---|---|
| 2004 | Dofus primé (meilleur jeu + prix du public) au Flash Festival Paris | FAIT | [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 2006 | Prix FlashForward Seattle, prix du public à l'IGF, nomination innovation visuelle | FAIT | idem |
| 26/04/2006 | Début du développement de Wakfu (client Java + OpenGL, Flash utilisé) | FAIT | [Wikipédia FR Wakfu](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| 02/12/2009 | Dofus 2.0, « nouveaux graphismes » | FAIT | Wikipédia FR Dofus |
| 02/03/2011 | Record de 216 000 connexions simultanées sur Dofus | FAIT | idem |
| 29/02/2012 | Sortie de Wakfu (3D isométrique, vue 3/4, sans écran de chargement entre maps) | FAIT | Wikipédia FR Wakfu |
| 2013 | Don't Starve : 1 M de copies vendues en 2013 ; style « papier découpé » | FAIT | [Wikipédia EN Don't Starve](https://en.wikipedia.org/wiki/Don%27t_Starve) |
| 18/09/2014 | Wakfu sur Steam | FAIT | Wikipédia FR Wakfu |
| 2016 | GDC 2016, Animation Bootcamp : « 'Rainworld' Animation Process » (Joar Jakobsson de Videocult, James Therrien de Bright Primate) | FAIT | [GDC Vault](https://www.gdcvault.com/play/1023475/The-Rain-World-Animation) |
| 2016 | Dofus Touch (mobile) | FAIT | Wikipédia FR Dofus |
| 2018 | Dead Cells : pipeline 3D → pixel art (Thomas Vasseur seul artiste la 1re année, puis rejoint par Gwenael Massé ; personnages d'environ 50 px) | FAIT | [Game Developer](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-) |
| fin 2019 | Annonce du portage Unity de Dofus | FAIT | Wikipédia FR Dofus |
| 31/12/2020 | Fin de vie de Flash Player ; contenu bloqué à partir du 12/01/2021 (un bandeau de la même page indique le 21/12/2020, en contradiction avec la FAQ) | FAIT | [Adobe](https://www.adobe.com/products/flashplayer/end-of-life-alternative.html) |
| août 2020 | Projet scindé en deux : un nouveau jeu « Dofus Unity » et un portage purement technique de Dofus 2 vers Unity, pour quitter le moteur Flash « déprécié » | FAIT | Wikipédia FR Dofus |
| 2021 | Ankama abandonne le « nouveau jeu » Unity pour se concentrer sur le portage | FAIT | Wikipédia FR Dofus |
| 20/02/2024 | Balatro (solo, LÖVE) : plus de 1 M$ de recettes brutes en 8 h (selon l'éditeur Playstack), 1 M de copies le 1er mois, plus de 5 M en janvier 2025 (dont environ la moitié après les sorties mobiles de septembre 2024) ; les portages mobiles font 4,4 M$ en 2 mois ; portage Switch 2 le 25/02/2026 | FAIT | [Wikipédia EN Balatro](https://en.wikipedia.org/wiki/Balatro) |
| 03/12/2024 | Dofus 3 (Unity) : environnements animés, DA des menus et personnages refaite | FAIT | Wikipédia FR Dofus |
| 2025-2026 | Recraft V4/V4.1 text-to-vector, V4 Styles, Vectorize Pro disponibles sur fal | FAIT | catalogue fal (search_models), [docs Recraft](https://www.recraft.ai/docs) |
| juin 2025 → nov. 2026 | Benchmark « pélican SVG » : Gemini 4 Carbon/Argon et GPT-6.2 Astra en tête ; Opus 5.5, Sonnet 5.5 et Fable 5.2 sans sortie à effort max (bug d'épuisement à 128 000 tokens), corrects à effort xhigh | FAIT (observation d'un tiers ; date de début de la série déduite d'un lien daté de juin 2025, non revérifiée) | [simonwillison.net](https://simonwillison.net/tags/pelican-riding-a-bicycle/) |
| déc. 2026 | Wakfu sur Steam : « Mixed », 68 % positifs sur 4 097 avis EN ; récents : 75 % sur 58 | FAIT | [Steam Wakfu](https://store.steampowered.com/app/215080/WAKFU/) |
| déc. 2026 | godot-mcp (MCP pour piloter Godot depuis un agent) : environ 6,9 k étoiles | FAIT | [GitHub](https://github.com/Coding-Solo/godot-mcp) |

### Jeux à DA réussie avec moyens limités : données Steam (API officielle `appdetails`, 03/12/2026)

« Recos » = nombre total d'évaluations Steam (`recommendations.total`), soit un indicateur de volume de joueurs engagés, pas un taux positif. MC = Metacritic critique.

| Jeu | Studio | Sortie | Recos Steam | MC | Technique de DA clé |
|---|---|---|---|---|---|
| Hollow Knight | Team Cherry (3 personnes) | 2017 | 511 471 | 87 | 2D dessinée, palette très restreinte, silhouettes |
| Don't Starve Together | Klei | 2016 | 383 304 | 83 | Pièces découpées animées (anim/build.bin), style « Burton » |
| Hades | Supergiant | 2020 | 288 751 | 93 | 2D peinte + rendu 3D vers sprites |
| Vampire Survivors | poncle (solo au départ) | 2022 | 254 582 | 86 | Pixel art minimal, lisibilité de masse |
| Slay the Spire | Mega Crit | 2019 | 195 570 | 89 | Art « moche mais lisible », cartes iconiques |
| Balatro | LocalThunk (solo) | 2024 | 163 855 | 90 | Pixel art + post-process VHS/CRT, Lua/LÖVE |
| Dead Cells | Motion Twin | 2018 | 157 942 | 89 | 3D → pixel art + toon shader + normal maps |
| Darkest Dungeon | Red Hook | 2016 | 142 968 | 84 | Encrage épais, 2D en cutout animée |
| Brotato | Blobfish (solo) | 2023 | 116 481 | n/d | Formes simples, patate + armes, lisibilité |
| Cult of the Lamb | Massive Monster | 2022 | 115 231 | 82 | 2D cutout en squelettal, mignon et sombre |
| Don't Starve | Klei | 2013 | 97 454 | 79 | idem DST |
| Rain World | Videocult (2 personnes) | 2017 | 48 432 | 66 | Animation 100 % procédurale |
| Return of the Obra Dinn | Lucas Pope (solo) | 2018 | 33 112 | 89 | 1-bit + dithering shader |
| Townscaper | Oskar Stålberg (solo) | 2021 | 20 147 | n/d | WFC sur grille irrégulière |
| Into the Breach | Subset (2 personnes + contribs) | 2018 | 19 241 | 90 | Pixel art iso tactique, lisibilité absolue |
| TUNIC | Andrew Shouldice (quasi solo) | 2022 | 17 110 | 85 | Low-poly + éclairage stylisé |

Source : `https://store.steampowered.com/api/appdetails?appids=<id>` (API officielle Steam). Tous les volumes ont été revérifiés le 04/12/2026 : écarts de quelques unités seulement (exemples : Hollow Knight 511 504, Balatro 163 862, Townscaper 20 146). Pour Wakfu, l'API donne un Metacritic critique de 76. Les tailles d'équipe entre parenthèses relèvent de la connaissance générale et n'ont pas été revérifiées en ligne pendant cette session, sauf pour Balatro, Dead Cells et Obra Dinn (sources dédiées).

---

## Analyse détaillée

### 1. Le style Flash vectoriel d'Ankama : anatomie d'une DA « technique »

**Contexte.** Dofus est né dans Flash (ActionScript), primé dans des festivals Flash (2004, 2006) et à l'IGF 2006 avec une nomination pour l'innovation en arts visuels (FAIT, Wikipédia FR). Wakfu est un client Java/OpenGL qui utilise aussi Flash (FAIT, Wikipédia FR, sans préciser pour quoi). Le directeur artistique de Wakfu est Anthony « Tot » Roux. La presse a qualifié les visuels de « mignons » et a jugé que le jeu n'était « pas forcément porté par la technologie de pointe » (FAIT sur ce qui a été écrit ; l'opinion est celle de la presse et n'est pas retenue comme voix des joueurs).

**Pourquoi ça a marché (analyse).**
1. **Le vectoriel et l'animation par symboles produisent une cohérence quasi automatique.** Toutes les créatures partagent le même trait, le même aplat avec ombrage simple et les mêmes proportions « chibi ». Le style survit à des dizaines d'artistes et à 20 ans de contenu.
2. **La personnalisation est native** : les pièces de personnage sont des symboles, donc les couleurs (sur 3 à 5 zones) et les équipements visibles (coiffe, cape, bouclier, familier, montures) se combinent. La personnalisation visuelle est un pilier de rétention connu du genre (voir le dossier Dofus/Wakfu du projet).
3. **La légèreté** : à l'époque du 56k et de l'ADSL, des sprites vectoriels pesaient peu et zoomaient sans perte (Wakfu gérait le zoom, FAIT).
4. **La lisibilité tactique** : des silhouettes fortes et une grille isométrique en losanges claire.

**Pourquoi ça a coincé.**
1. **Rendu vectoriel au CPU** : Flash rastérisait le vectoriel au CPU. Les gros combats et les maps chargées étaient lourds. C'est un point de friction connu des joueurs Flash que je n'ai **pas pu sourcer directement dans cette session** (voir Zones d'ombre).
2. **Dépendance à un runtime propriétaire mourant** : le portage Unity est annoncé fin 2019. En août 2020, le projet est scindé en un nouveau jeu « Dofus Unity » et un portage technique de Dofus 2, avec l'objectif de « se séparer du moteur Flash, déprécié ». Le nouveau jeu est abandonné en 2021. Dofus 3 sous Unity n'est livré qu'en décembre 2024, après une bêta en août 2024 (FAIT, Wikipédia FR). Entre l'annonce et la sortie, le portage a duré environ 5 ans ; la part exacte des effectifs du studio mobilisée n'est pas documentée (non vérifié).
3. **La transition Unity a été l'occasion de refaire la DA des menus et des personnages et d'animer les environnements** (FAIT). Cela montre que même Ankama a jugé le rendu « Flash pur » insuffisant en 2024 : il faut de la vie (environnements animés), de la lumière et des effets.

**Tableau des piliers (perspective « art et tech » ; notes = évaluation de l'auteur, argumentée ci-dessus)**

| Pilier | Dofus/Wakfu ère Flash (2004-2020) | Dofus 3 Unity (2024→) | Tiré vers le HAUT | Tiré vers le BAS |
|---|---|---|---|---|
| DA & graphismes | 9/10 | 8/10 (non vérifié côté joueurs) | Identité unique, trait cohérent, chibi expressif | Rendu « plat », peu d'effets de lumière |
| Level design & monde | 7 | 7 | Maps iso très lisibles | Monde découpé en écrans (Dofus) |
| Réalisation technique & perf | 5 | 7 (hypothèse) | Poids réduit, zoom | Rendu CPU, puis 5 ans de dette de portage |
| Animation | 8 | 8 | Animations de sorts très expressives | Coût de production élevé, fait à la main |
| Personnalisation visuelle | 9 | 9 | Couleurs et équipements visibles | — |
| Gestion live / tech | 5 | 6 | — | Flash EOL subi, portage long |

**Voix des joueurs.** Le seul signal chiffré récupérable directement concerne Wakfu sur Steam : 68 % positifs sur 4 097 avis anglophones (« Mixed ») et 75 % sur les 58 avis des 30 derniers jours (« Mostly Positive ») ([Steam](https://store.steampowered.com/app/215080/WAKFU/)). Les tags utilisateurs incluent « Anime » et « 2D » (FAIT). Note utilisateurs Metacritic de Dofus : 75/100, contre 72 pour la presse (FAIT via Wikipédia FR). Les avis texte sur la DA n'ont pas pu être extraits (la page Steam n'affiche pas le texte des avis via la lecture utilisée). **Hypothèse à vérifier** dans un passage dédié au sentiment joueurs : la DA est l'élément le moins critiqué de Dofus et Wakfu, et les critiques portent surtout sur l'économie, l'équilibrage, les bots et le business model.

---

### 2. Les LLM qui écrivent du SVG : état de l'art fin 2026

**Faits.**
- **Benchmark « pélican à vélo »** (Simon Willison, depuis juin 2025 environ, jugement visuel informel) : en 2026, Gemini 4 Carbon (GA le 10/11/2026) fait un « lovely pelican » avec un usage plaisant des dégradés ; Gemini 4 Argon a des pélicans « all excellent » ; GPT-6.2 Astra (17/11/2026) donne les sorties les plus détaillées à effort max, et les 12 pélicans de la grille GPT-6.2 sont tous reconnaissables ; Claude Sonnet 5.5 et Fable 5.2 obtiennent un « good » à effort xhigh ; **Opus 5.5, Sonnet 5.5 et Fable 5.2 ont épuisé leurs 128 000 tokens de réflexion à effort max sans rendre de SVG**. L'auteur parle d'un **bug** (Fable 5 et 5.1 rendaient leurs pélicans normalement à max), pas d'une limite de dessin. L'effort de raisonnement change beaucoup la qualité : Gemini 4 Hydrogen passe de 5 311 tokens de sortie (high) à 31 477 (xhigh), avec une différence jugée « significant » ([source](https://simonwillison.net/tags/pelican-riding-a-bicycle/)).
- **Recherche académique** : StarVector (arXiv 2312.11556) est un LLM multimodal qui génère du code SVG en choisissant des primitives (ellipses, polygones, texte) plutôt que de tout tracer en chemins. Il s'appuie sur le dataset SVG-Stack (environ 2 M) et sur SVG-Bench (10 datasets, 3 tâches). Les auteurs notent que les métriques pixel (MSE) captent mal la qualité vectorielle ([arXiv](https://arxiv.org/abs/2312.11556)). OmniSVG (arXiv 2504.06263) se fonde sur un VLM avec tokens de commandes et de coordonnées et sur le dataset MMSVG-2M (environ 2 M). Il vise un SVG « complexe », par opposition aux icônes monochromes simplistes des méthodes antérieures ([arXiv](https://arxiv.org/abs/2504.06263)).

**Analyse pour notre jeu.**
- **Points forts du SVG LLM** : sémantique (les calques sont nommés `head`, `arm_L`, `sword`), paramétrable (variables de palette), diffable, versionnable, et réparable par l'agent lui-même (« ce bras est trop fin, épaissis le stroke à 3 »). C'est le seul format d'art que l'agent **comprend et modifie au même titre que du code**.
- **Points faibles** : les compositions organiques complexes (visages expressifs, drapés, poses dynamiques) restent irrégulières. Le coût en tokens est élevé pour des illustrations riches, et les modèles Claude 5.5 ont subi fin 2026 un bug d'épuisement de tokens à effort max (préférer l'effort xhigh : Sonnet 5.5 et Fable 5.2 y rendent un SVG correct ; le résultat d'Opus 5.5 à xhigh n'a pas été lu). La qualité varie d'un appel à l'autre, donc il faut une boucle de rendu et de vérification visuelle (rastériser, regarder, corriger).
- **Règle pratique** : le LLM doit **assembler et paramétrer** des pièces plutôt que **dessiner** une illustration entière. Exemple : une bibliothèque de primitives stylisées (yeux, bouches, mains « mitaine » façon chibi, contours) plus une grammaire de composition. C'est l'équivalent « symbol library » de Flash.

| Usage | SVG LLM direct | Recraft vector | Image IA raster |
|---|---|---|---|
| Icônes de sorts/objets (milliers) | Excellent (templates) | Excellent | Bon mais hétérogène |
| UI (cadres, boutons, jauges) | Excellent | Bon | Moyen |
| Tuiles iso / props simples | Très bon | Très bon | Bon |
| Personnages joueurs modulaires | Moyen seul, bon avec kit de pièces | Bon (Styles) | Bon visuellement, mauvais pour rig |
| Boss / illustrations « hero » | Faible | Bon | Excellent |
| Concept art / moodboard | Faible | Moyen | Excellent |

---

### 3. Génération vectorielle et vectorisation : Recraft, VTracer

**Faits (docs officielles et catalogue fal, consultés le 03/12/2026).**
- Endpoints disponibles sur fal : `fal-ai/recraft/v4.1/text-to-vector` (SVG éditables « with structured layers and clean geometry »), `fal-ai/recraft/v4.1/pro/text-to-vector` (grand format, scènes détaillées), `recraft/v4/style/text-to-vector` et `recraft/v4/style/pro/text-to-vector` (style cohérent à partir d'un *style ID* sauvegardé ou d'images de référence), `fal-ai/recraft/vectorize`, `recraft/vectorize/pro` (« preserving sharp corners, straight lines, and smooth curves »).
- Prix Recraft : V4.1 dès 0,035 $/image, V4 dès 0,04 $, V2 dès 0,022 $ (icônes), Vectorize dès 0,01 $ (Pro : 0,04 $), Styles à partir de 1 à 10 images de référence dès 0,035 $ ([docs Recraft](https://www.recraft.ai/docs)).
- **VTracer** (MIT) : vectoriseur couleur open source qui évite la recherche coûteuse de polygone optimal de Potrace. Sortie plus compacte qu'Image Trace d'Illustrator grâce à l'empilement sans trous, option `--simplify` qui réduit souvent la taille de moitié, palettes fixes, `--max-colors`. Bindings CLI, Rust, Python et npm/WASM ([GitHub](https://github.com/visioncortex/vtracer)).

**Analyse.**
- **Ordre de grandeur de budget** : 5 000 assets vectoriels × 0,04 $ ≈ 200 $, et 3 itérations par asset donnent environ 600 $. C'est faible, mais **non nul**, alors que l'utilisateur a précisé n'avoir que l'abonnement Claude (voir Zones d'ombre et la question à lui poser).
- **Le Styles de Recraft est la pièce maîtresse de cohérence** : on définit un style maison à partir de 5 à 10 planches de référence (générées puis sélectionnées), et chaque appel l'hérite. C'est la réponse la plus directe au problème n°1 des jeux faits à l'IA, le « patchwork de styles ».
- **Palette verrouillée** : VTracer avec palette fixe (ou un post-traitement SVG maison qui « snappe » chaque `fill` vers la couleur la plus proche de la palette officielle) garantit la cohérence chromatique. C'est un contrôle vérifiable par script, idéal pour des agents.
- **Le piège** : un SVG vectorisé est un tas de chemins sans sémantique (pas de `arm_L`). Il faut une étape de **segmentation sémantique** : prompter la génération en pièces séparées sur fond neutre (planche de pièces détachées), ou faire découper par un agent vision qui regroupe les chemins par zone, avec vérification par rendu.

---

### 4. Animation squelettale 2D : comparatif

**Faits.**
- **Spine** (Esoteric) : Essential 69 $ (promo, prix normal 99 $), sans meshes ; Professional 379 $ (normal 449 $) ; Enterprise 2 499 $ de base + 379 $/utilisateur, **obligatoire à partir de 500 k$ de CA annuel** (levées de fonds, capital-risque et autres financements inclus), licence d'un an non résiliable, prépayable jusqu'à 2 ans. À l'expiration, on peut continuer à distribuer les produits déjà publiés, mais plus intégrer les runtimes dans un nouveau produit. Le droit d'intégrer les runtimes dépend d'une licence éditeur valide ([source](https://esotericsoftware.com/spine-purchase)). Runtimes officiels : Unity, Unreal, **Godot**, **PixiJS**, **Phaser**, **Three.js**, Web Player, libgdx, MonoGame… Le format **JSON est décrit comme « human-readable »** et sert à l'intégration d'outils externes ([source](https://en.esotericsoftware.com/spine-runtimes)).
- **Rive** : runtimes **open source MIT, sans royalties ni frais de runtime**. Plan gratuit avec splash screen à l'export, Cadet à 9 $/siège/mois sans splash, Voyager à 32 $/siège/mois, Enterprise à 120 $/siège/mois, ce dernier étant destiné aux sociétés de plus de 10 M$ de CA annuel brut ([pricing](https://rive.app/pricing), vérifié le 04/12/2026). Runtimes : Web/JS, iOS, Android, Flutter, React, **Unity, Unreal, Defold**, C++. **Godot n'est pas listé** ([runtimes](https://rive.app/runtimes)). Rive propose un renderer GPU (vecteur + raster + 3D), un **scripting Luau**, du data binding et un « AI Agent » pour créer et modifier les scripts ([docs scripting](https://rive.app/docs/scripting/getting-started)).
- **DragonBones** : runtimes MIT (Pixi, Phaser, Egret, Cocos), 68 issues ouvertes. Le README recommande « LoongBones » comme nouvel outil, ce qui signale un **écosystème en transition ou en déclin** ([GitHub](https://github.com/DragonBones/DragonBonesJS)).
- **Lottie** : format d'animation vectorielle en JSON (formes, calques, expressions, précompositions). Sa documentation ne parle ni d'os ni de rigging ([lottie-docs](https://lottiefiles.github.io/lottie-docs/)). Connaissance générale non revérifiée : Lottie vient de l'export After Effects (Airbnb, 2017) et sert surtout à l'UI.
- **Inochi2D** : puppets 2D par déformation de mesh sur art en calques (alternative libre au type Live2D). Licence BSD-2, environ 1,9 k étoiles, bindings Unity et Godot (GDExtension), WASM, versions 0.9 ([GitHub](https://github.com/Inochi2D/inochi2d)).
- **Klei (Don't Starve)** : animations stockées en `anim.bin` et `build.bin` avec atlas de textures (KTEX), décompilables vers Spriter. Spriter ne gère pas le cisaillement (shearing) du format d'origine, d'où une perte de fidélité ([ktools](https://github.com/nsimplex/ktools)). Un studio à DA culte a donc construit son **propre format de pièces animées**.

**Comparatif (agent-friendliness = capacité d'un agent à produire et modifier l'animation sans GUI ; notes = évaluation de l'auteur)**

| Outil | Coût | Runtimes web/Godot | Format texte éditable par agent | Mesh/déformation | Agent-friendliness | Risque |
|---|---|---|---|---|---|---|
| Rig maison JSON + SVG | 0 € | Tous (on l'écrit) | Total | À coder (FFD simple possible) | **10/10** | Temps d'ingénierie, outillage de preview à écrire |
| Spine | 69-379 $ + Enterprise > 500 k$ | Oui / Oui | JSON documenté | Oui (Pro) | 7/10 (JSON écrivable, mais l'éditeur reste la voie normale) | Licence liée à l'éditeur |
| Rive | 0-32 $/siège/mois (Enterprise 120 $) | Web oui / Godot non officiel | Fichier binaire `.riv`, Luau, CLI | Oui | 5/10 (éditeur GUI central, agent IA propriétaire) | Pas de Godot, dépendance plateforme |
| DragonBones | 0 € | Pixi/Phaser | JSON | Oui | 6/10 | Écosystème en déclin |
| Lottie | 0 € | Lecteurs web | JSON (verbeux) | Limité | 4/10 pour le gameplay | Pas conçu pour l'interactif ni le blending |
| Inochi2D | 0 € (BSD) | Godot (GDExt), WASM | Format puppet | Oui (son point fort) | 5/10 | Pensé pour les VTubers, 0.x |

**Analyse.** Pour un tactical MMORPG au tour par tour, les besoins d'animation sont **finis et connus** : idle, marche iso dans 4 ou 8 directions (en iso, 4 directions par miroir suffisent souvent), lancer de sort par classe, coup, dégâts, mort, emotes. Les fonctions avancées (IK, physique de cape, déformation de mesh) sont du bonus. Un rig maison ne demande que : hiérarchie d'os 2D (translate/rotate/scale/shear), pièces attachées aux os, clés avec courbes de Bézier, slots pour l'équipement, skins (palette swap) et événements (frame de l'impact). C'est quelques milliers de lignes que des agents savent écrire et tester. **Rendre ce format compatible avec un sous-ensemble du JSON Spine** donne une porte de sortie vers les outils pro si un animateur rejoint le projet (sous réserve de la licence runtime Spine dans ce cas).

**Idée à voler (Rain World)** : le talk GDC 2016 « Animation Bootcamp: 'Rainworld' Animation Process » documente un jeu dont les créatures sont animées procéduralement (corps physiques et IK). Les détails sont derrière le paywall GDC Vault, non lus ici. Pour nous, l'**animation procédurale secondaire** (respiration, oscillation de cape et d'oreilles, regard qui suit la cible, recul physique à l'impact) ajoutée par code au rig donne de la vie sans keyframe supplémentaire. C'est le « supplément d'âme » que Dofus 3 est allé chercher avec ses environnements animés.

---

### 5. Shaders stylisés : le multiplicateur de cohérence

**Faits.**
- **Dead Cells** : un seul artiste (Thomas Vasseur) pendant la première année, puis rejoint par Gwenael Massé. Le pipeline part d'un model sheet pixel art, passe par un modèle et un squelette 3D dans 3ds Max, puis par un rendu à très petite taille **sans antialiasing** (personnages d'environ 50 px). Chaque frame est exportée **avec sa normal map** puis rendue avec un **toon shader basique**. Bénéfices : retiming de dizaines d'animations en quelques minutes, réutilisation des modèles pour de nouveaux monstres, armures attachables, ombres gérées par l'éclairage. Limites : scintillement de pixels jamais résolu, moins de détail que le dessin main. Le prototype précédent (ScarKrow, Ludum Dare 32), en Flash, était trop lent à animer à la main ([Game Developer](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-)).
- **Return of the Obra Dinn** : rendu 1-bit en 640x360, puis 960x540 (la moitié du 1080p) pour la lisibilité des visages, selon le devlog TIG n° 18. La résolution du jeu commercial final n'a pas été revérifiée (non vérifié). Le dithering shader de Brent Werness est un hybride de seuil par bruit et de diffusion d'erreur progressive « inversée » (chaque pixel collecte l'erreur de ses voisins), amorcé par un bruit bleu. Il a été choisi pour rendre les visages reconnaissables ([devlog](https://dukope.com/devlogs/obra-dinn/tig-18/)).
- **Balatro** : dev solo, LÖVE/Lua, visuels « rétro VCR » salués. Plus de 5 M de ventes en janvier 2025 ([Wikipédia](https://en.wikipedia.org/wiki/Balatro)).

**Analyse.**
- **Un shader global efface les coutures entre sources d'assets.** Si les personnages viennent de Recraft, les icônes du LLM et les décors de WFC, un passage commun (quantification vers la palette officielle, outline de couleur sombre calculée par détection de bord, ombrage en 2 ou 3 bandes, grain papier léger) les fait paraître issus de la même main.
- **Normal maps générées depuis le vectoriel** : depuis un SVG on peut calculer une normal map approximative (distance au bord → bombé). Cela donne un éclairage dynamique sur des sprites 2D (sorts qui éclairent la scène, cycle jour/nuit). C'est un pas visible au-delà de Dofus Flash, et c'est 100 % code.
- **Lisibilité d'abord** : Obra Dinn a augmenté sa résolution parce que la mécanique (reconnaître des visages) l'exigeait. Pour un tactical, la mécanique exige de lire en un coup d'œil la classe, l'équipe, les PV, les états et la portée. Le shader doit servir la lisibilité : outline de couleur d'équipe, désaturation des éléments hors tour.

---

### 6. Génération procédurale : cartes, donjons, monde

**Faits.**
- **Wave Function Collapse** (Maxim Gumin) : génère des sorties localement similaires à un exemple. Le modèle « simple tiled » fonctionne avec des tuiles et des règles d'adjacence définissables à la main ; le modèle « overlapping » extrait des motifs NxN. Jeux cités : **Bad North, Caves of Qud, Townscaper, Matrix Awakens**, Dead Static Drive, Proc Skater, etc. ([GitHub](https://github.com/mxgmn/WaveFunctionCollapse)).
- **Townscaper** (Oskar Stålberg, solo) : 20 147 évaluations Steam (API Steam). Sa page officielle ne détaille pas la méthode. Le README de WFC cite bien Townscaper parmi les jeux utilisant l'algorithme (FAIT) ; la grille irrégulière relève de la connaissance générale (non vérifié).

**Analyse pour un tactical MMORPG.**
- **Cartes de combat** : une grille iso en losanges, des tuiles (sol, obstacle bloquant la ligne de vue, obstacle non bloquant, trou, élévation) et des contraintes de *game design* vérifiables : connexité, nombre de couverts, symétrie approximative pour le PvP, zones de placement. Le pipeline WFC → validateur → score (équité, variété) → rejet ou acceptation est un problème **entièrement algorithmique**, donc idéal pour des agents. C'est la seule façon de produire des milliers de maps de combat sans artiste.
- **Décor** : les tuiles iso en SVG paramétriques (une tuile « herbe » avec 8 variations de touffes générées par seed) et le placement de props par bruit de Poisson donnent des maps qui ne se répètent pas.
- **Monde ouvert** : mieux vaut un monde **fait main au macro-niveau** (régions, villes, lore) et procédural au micro-niveau (détails, donjons instanciés). L'identité d'un MMO vient de lieux mémorables, ce qu'un pur procédural donne rarement (opinion d'analyste ; cf. le patron Townscaper/Bad North, où le procédural sert un monde petit et maîtrisé).

---

### 7. Pixel art par IA : l'alternative

**Faits.** PixelLab propose de l'animation squelettale (marche, course, attaque, actions custom), des rotations en 4 ou 8 directions **avec support isométrique**, la transformation de concept art en sprites directionnels, des tilesets iso et hexagonaux, de l'UI cohérente, un éditeur web et une extension Aseprite, ainsi qu'un **serveur MCP pour Claude Code** (`https://api.pixellab.ai/mcp`). Tarifs non lisibles sur la page ; essai gratuit sans carte ([pixellab.ai](https://www.pixellab.ai/)). Sur fal, la recherche « pixel art sprite sheet » ne renvoie aucun modèle dédié (FAIT, catalogue fal du 03/12/2026).

**Analyse.**
- Le pixel art est **le style le plus « pardonnant »** pour l'IA : les erreurs se perdent dans la grille et la cohérence s'obtient par palette restreinte. Plusieurs méga-succès indés sont en pixel art (Vampire Survivors, Balatro, Dead Cells, Into the Breach).
- Mais le **positionnement « successeur de Dofus/Wakfu » appelle du vectoriel cartoon HD**. Le pixel art est un marché saturé (opinion d'analyste, non sourcée ici), et la cible Ankama est attachée au trait vectoriel. Le pixel art reste un **plan B crédible** et une option de prototype rapide via PixelLab MCP.

---

### 8. Moteur et rendu : quoi faire du vectoriel au runtime

**Faits.**
- **Godot** (documentation « stable » = 4.7 au 04/12/2026) rastérise par défaut les SVG **à l'import** via ThorVG et prévient que le support des fonctionnalités SVG est limité (le texte doit être converti en chemins). Seul le SVG peut être importé en **DPITexture**, re-rastérisable à différentes échelles dans l'éditeur et au runtime ([docs Godot](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html)).
- **godot-mcp** permet à un agent de lancer l'éditeur, d'exécuter le projet, de capturer la sortie de debug, de créer des scènes et d'ajouter des nœuds (environ 6,9 k étoiles) ([GitHub](https://github.com/Coding-Solo/godot-mcp)).
- **Rive Renderer** : rendu vectoriel GPU (vecteur, raster et 3D dans une même scène). Un témoignage de développeur affiché par Rive (donc marketing) évoque des milliers de graphismes vectoriels redimensionnés à 120 fps sur un MacBook de 5 ans, avec des centaines d'ennemis ([rive.app](https://rive.app/runtimes)).
- **Skills Anthropic** : le dépôt officiel contient notamment `algorithmic-art` (p5.js, aléatoire seedé, philosophie esthétique écrite avant le code, paramètres exposés), `canvas-design`, `theme-factory`, `frontend-design` et `slack-gif-creator` ([GitHub](https://github.com/anthropics/skills/tree/main/skills)). La méthode « manifeste esthétique → paramètres → variations seedées » est **directement transposable en skill de DA maison**.

**Analyse : la bonne architecture est « source vectorielle, runtime raster ».**
- C'est ce que font Klei (pièces → atlas de textures KTEX + anim.bin), Godot (import SVG → texture) et, de fait, Dofus 3 sous Unity.
- Au build, un script rastérise chaque pièce SVG en atlas à plusieurs résolutions (1x, 2x, 4x) et exporte le rig JSON. Au runtime, on n'a que des quads texturés, donc une performance massive (centaines d'entités sur un mobile modeste) et aucune dépendance à un rendu vectoriel incomplet.
- Le zoom HD reste possible via les mipmaps et le 4x, ou via DPITexture dans Godot.
- **Rendu vectoriel GPU temps réel** (Rive, Vello, etc.) : séduisant pour le zoom infini et la déformation, mais c'est une dépendance et un risque qu'on n'a pas besoin de prendre en V1.

---

## Pipeline hybride la plus prometteuse (proposition détaillée)

**Nom de travail : « Atelier Vectoriel Agentique » (AVA)**

1. **Bible de style exécutable** (`style/tokens.json` + skill Claude `da-maison`)
   - Palette maîtresse (environ 48 couleurs, 6 rampes de 8), épaisseurs de trait par taille d'objet, proportions chibi (tête = 40 % de la hauteur, par exemple), règles de silhouette (lisible à 64 px en noir plein), angle iso 2:1, direction de lumière fixe.
   - Un **linter d'art** (script) rejette tout SVG hors palette, hors épaisseur de trait, sans calques nommés ou avec une silhouette illisible (test de rastérisation en noir à 64 px + comparaison).
2. **Concept et références** : image IA raster (fal) pour le moodboard et les concepts, puis sélection humaine (le dev solo est le directeur artistique : il **choisit**, il ne dessine pas).
3. **Style Recraft** : 5 à 10 planches retenues forment un *style ID* Recraft V4 Styles.
4. **Génération par pièces** : prompts « planche de pièces détachées » (tête face/dos, torse, bras, jambes, mains, accessoires) via `recraft/v4/style/text-to-vector`. Les objets simples et icônes passent en SVG écrit par Claude à partir de templates.
5. **Normalisation** : script de nettoyage (simplification, snapping palette, suppression des micro-chemins, regroupement), puis agent vision qui nomme et regroupe les pièces, puis vérification par rendu.
6. **Rig** : squelette standard par morphotype (humanoïde chibi, quadrupède, volant, blob). Toutes les classes et races partagent le squelette humanoïde, donc **toutes les animations se partagent** (leçon Dead Cells : réutilisation massive). L'équipement passe par des slots (coiffe, cape, arme, bouclier, familier), comme Dofus.
7. **Animation** : clés écrites par agent (JSON) à partir d'une bibliothèque de poses, plus de l'animation procédurale secondaire (respiration, physique de cape, regard, squash & stretch à l'impact).
8. **Build** : rastérisation en atlas 1x/2x/4x, normal maps dérivées, export du rig.
9. **Runtime** : shader unifié (toon 2-3 bandes, outline, quantification palette légère, éclairage 2D par normal maps, outline d'équipe) et VFX de sorts en particules + formes SVG.
10. **Cartes** : WFC sur tuiles SVG paramétriques, avec validateur de design tactique.

**Pourquoi cette pipeline** : chaque étape produit un **artefact texte vérifiable** (JSON, SVG) ou passe par un contrôle scriptable. C'est la condition pour que des agents produisent des milliers d'assets sans dérive de style. Les étapes non textuelles (génération Recraft, sélection) sont isolées en amont.

**Alternatives testables en spike** :
- **B. 3D → sprites** (à la Dead Cells) : modèles 3D générés par IA, rig 3D, rendu en sprites iso toon. Le gain est la rotation et l'animation gratuites ; le risque est un look « 3D rendue » éloigné du trait Ankama, plus la qualité variable des modèles 3D IA (non évaluée ici).
- **C. Pixel art PixelLab MCP** : prototype le plus rapide, et compatible iso.
- **D. Rive** : si la cible est web et mobile et qu'on accepte l'éditeur GUI et l'absence de Godot officiel.

---

## Patterns transversaux

1. **Contrainte = style.** Les DA cultes à petit budget sont des contraintes assumées : 1-bit (Obra Dinn), 50 px (Dead Cells), formes simples (Brotato), pièces découpées (Don't Starve), symboles vectoriels (Dofus). Une contrainte se code et se vérifie, ce qui est parfait pour des agents.
2. **Réutilisation systémique > volume d'assets.** Dead Cells réutilise ses modèles et ses animations, Dofus combine pièces et couleurs. Un squelette partagé multiplie le contenu.
3. **Le moteur maison d'animation est fréquent chez les studios à DA forte** : Klei (format anim/build propre), Motion Twin (outil maison de rendu), Rain World (procédural). Ce n'est pas un signe d'amateurisme.
4. **Ne jamais dépendre d'un runtime propriétaire pour le cœur** : le cas Flash → Unity d'Ankama a coûté environ 5 ans.
5. **La vie vient du procédural secondaire et des effets**, pas seulement de la keyframe. Dofus 3 a ajouté des environnements animés ; Rain World anime tout par la physique.
6. **La lisibilité prime sur le détail** pour les jeux tactiques (Into the Breach : 90 Metacritic avec un pixel art minimal).
7. **Le post-process fait la signature** : VHS de Balatro, dithering d'Obra Dinn, toon de Dead Cells.

---

## Leçons concrètes pour notre tactical MMORPG

**À faire**
- Créer dès J1 la **bible de style exécutable** (tokens + linter + skill Claude « DA maison » sur le modèle de `algorithmic-art` : manifeste, paramètres, variations seedées).
- **Source vectorielle, runtime raster** (atlas multi-résolution). Un moteur au choix (Godot via godot-mcp, ou web Pixi/Phaser) n'est pas bloquant tant que le format de rig est à nous.
- **Rig maison JSON**, compatible avec un sous-ensemble du JSON Spine, et squelette partagé par morphotype.
- **Personnalisation à la Dofus, en mieux** : couleurs sur zones avec palette contrainte, slots d'équipement visibles, et en plus des **variations procédurales** (motifs, usure, gemmes) dérivées de la rareté ou de l'historique de l'objet.
- **Shader unifié** dès le prototype pour masquer l'hétérogénéité des sources.
- **Cartes de combat WFC + validateur tactique** : des milliers de maps équitables.
- **Animation procédurale secondaire** systématique.
- **Boucle de vérification visuelle automatisée** : rendu PNG de chaque asset, planches contact, comparaison au style de référence (agent vision) et rejet automatique.

**À éviter**
- Faire « dessiner » des personnages complets en SVG par le LLM en un seul jet (irrégulier, coûteux en tokens ; bug d'épuisement de tokens à effort max observé fin 2026 sur les modèles Claude 5.5).
- Mélanger des sorties de modèles d'image différents sans style ID ni normalisation (effet patchwork « jeu IA »).
- Un rendu vectoriel temps réel comme dépendance cœur en V1.
- DragonBones (écosystème en déclin) et Lottie pour le gameplay.
- Spine si le projet peut dépasser 500 k$ de CA sans budget Enterprise prévu (2 499 $/an + 379 $/utilisateur).

**Idées à voler**
- Klei : format pièces + atlas maison.
- Dead Cells : normal maps + toon sur sprites, retiming instantané.
- Obra Dinn : un shader signature au service de la mécanique (ici, la lisibilité tactique).
- Balatro : un post-process qui donne une identité instantanée et peu coûteuse.
- Rain World : physique et IK pour la vie des créatures (monstres qui rampent, volent, ondulent).
- Townscaper : le procédural comme jouet (un éditeur de havre/maison de guilde procédural et satisfaisant ?).
- Dofus 3 : décors animés (eau, feuillage, fumée) à petit prix via shaders de vertex sur les tuiles.

---

## Zones d'ombre (non vérifié dans cette session)

- **Quota de recherche épuisé** dès le début : aucune requête WebSearch n'a abouti. Pas de collecte d'avis joueurs sur X, YouTube (vidéos « la DA de Dofus », transcripts) ou forums JV.com. Une passe dédiée est nécessaire.
- **forum.ankama.com** injoignable (erreur DNS) et **devblog dofus.com** en 403 : impossible de citer le ressenti officiel des joueurs sur la refonte graphique de Dofus 3 ou sur la performance Flash.
- **Pourcentages d'avis positifs Steam** des jeux de référence non récupérés (endpoint `appreviews` redirigé). Seuls les volumes d'évaluations (API `appdetails`) et Wakfu (68 %/4 097) sont sourcés.
- **Fiche Steam de Dofus 3** (identifiant d'app) non trouvée sans recherche.
- **Détails techniques de Rain World** (talk GDC derrière paywall) et de **Townscaper** (page officielle non descriptive) : la description donnée relève de la connaissance générale.
- **Qualité réelle de Recraft V4.1 vector sur des personnages chibi iso animables** : non testée. **Prochaine étape recommandée** : un spike de 20 générations avec le MCP fal (coût estimé < 2 $), après accord de l'utilisateur sur la dépense.
- **Budget** : l'utilisateur dit n'avoir que l'abonnement Claude, mais le MCP fal (Recraft, etc.) est payant à l'usage. À clarifier : enveloppe acceptable pour fal ou PixelLab ?
- **Tarifs PixelLab** non lisibles. Qualité réelle de PixelLab en iso non testée.
- **Modèles 3D IA** (pour l'option B) non évalués ici.
- **Prise en charge par Rive du scripting procédural de dessin** (ce que peuvent faire les scripts Luau) non détaillée dans la page lue.
- Les tailles d'équipe de certains studios (Team Cherry, Subset, TUNIC) relèvent de la connaissance générale.

---

## Sources

- https://fr.wikipedia.org/wiki/Dofus
- https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)
- https://www.adobe.com/products/flashplayer/end-of-life-alternative.html
- https://store.steampowered.com/app/215080/WAKFU/
- https://store.steampowered.com/api/appdetails?appids=215080 (et les identifiants 2379780, 588650, 312520, 322330, 219740, 1291340, 653530, 1794680, 1942280, 1313140, 590380, 262060, 646570, 367520, 553420, 1145360)
- https://simonwillison.net/tags/pelican-riding-a-bicycle/
- https://arxiv.org/abs/2312.11556 (StarVector)
- https://arxiv.org/abs/2504.06263 (OmniSVG)
- https://www.recraft.ai/docs
- Catalogue fal (outil search_models, 03/12/2026) : fal-ai/recraft/v4.1/text-to-vector, fal-ai/recraft/v4.1/pro/text-to-vector, recraft/v4/style/text-to-vector, recraft/v4/style/pro/text-to-vector, fal-ai/recraft/vectorize, recraft/vectorize/pro
- https://github.com/visioncortex/vtracer
- https://esotericsoftware.com/spine-purchase
- https://en.esotericsoftware.com/spine-runtimes
- https://rive.app/pricing
- https://rive.app/runtimes
- https://rive.app/docs/scripting/getting-started
- https://github.com/DragonBones/DragonBonesJS
- https://lottiefiles.github.io/lottie-docs/
- https://github.com/Inochi2D/inochi2d
- https://github.com/nsimplex/ktools
- https://en.wikipedia.org/wiki/Don%27t_Starve
- https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-
- https://dukope.com/devlogs/obra-dinn/tig-18/
- https://en.wikipedia.org/wiki/Balatro
- https://www.gdcvault.com/play/1023475/The-Rain-World-Animation
- https://github.com/mxgmn/WaveFunctionCollapse
- https://www.pixellab.ai/
- https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html
- https://github.com/Coding-Solo/godot-mcp
- https://github.com/anthropics/skills/tree/main/skills
- https://github.com/anthropics/skills/blob/main/skills/algorithmic-art/SKILL.md

---

## Vérification (2026-12-03)

Passe de fact-checking adversarial menée par un second agent (lectures directes des sources le 04/12/2026 via WebFetch et l'API Steam `appdetails`). Le quota WebSearch était épuisé, donc aucune recherche ouverte n'a été possible : seules les URL déjà citées ont été relues.

**Affirmations vérifiées et confirmées (12 principales)**
1. Prix Dofus : Flash Festival Paris (mai 2004), FlashForward Seattle 2006, prix du public à l'IGF 2006 avec nominations au Seumas McNally Grand Prize et à l'innovation en arts visuels (Wikipédia FR).
2. Record de 216 000 connexions simultanées le 02/03/2011, Dofus 2.0 le 02/12/2009, Dofus Touch en 2016, Metacritic Dofus 72 presse / 75 joueurs (Wikipédia FR).
3. Dofus 3 le 03/12/2024, environnements animés et DA des menus et personnages refaite (Wikipédia FR).
4. Fin de vie de Flash le 31/12/2020, blocage le 12/01/2021 (Adobe ; un bandeau de la page indique le 21/12, ce qui est incohérent).
5. Wakfu : développement démarré le 26/04/2006, Java + OpenGL + Flash, sortie le 29/02/2012, Steam le 18/09/2014, DA de Tot (Wikipédia FR) ; Steam 68 % sur 4 097 avis EN, 75 % sur 58 avis récents (page Steam).
6. Balatro : 1 M$ bruts en 8 h, 1 M de copies le 1er mois, plus de 5 M en janvier 2025 (Wikipédia EN). Aucun chiffre plus récent n'y figure.
7. Prix Spine (69/99 $, 379/449 $, Enterprise 2 499 $ + 379 $/utilisateur, seuil de 500 k$ financements inclus).
8. Rive : runtimes MIT sans royalties, Godot absent des runtimes officiels, scripting Luau et « AI Agent ».
9. Prix Recraft (V4.1 dès 0,035 $, V4 dès 0,04 $, V2 dès 0,022 $, Vectorize 0,01 $, Pro 0,04 $, Styles de 1 à 10 images).
10. Dead Cells : 3ds Max, rendu sans antialiasing, personnages d'environ 50 px, normal map et toon shader, scintillement non résolu.
11. Volumes d'évaluations Steam des 16 jeux de référence : confirmés à quelques unités près le 04/12/2026.
12. godot-mcp à 6,9 k étoiles (MIT) ; Inochi2D à 1,9 k étoiles (BSD-2) ; DragonBones (68 issues, recommandation de LoongBones) ; StarVector (SVG-Stack d'environ 2 M, SVG-Bench avec 10 datasets et 3 tâches) ; OmniSVG (MMSVG-2M) ; README WFC (liste des jeux) ; Godot DPITexture ; liste des skills Anthropic ; PixelLab MCP.

**Corrections apportées**
- **Benchmark pélican** : l'échec d'Opus/Sonnet/Fable 5.5/5.2 à effort max est qualifié par Simon Willison de **bug** d'épuisement à 128 000 tokens, pas de défaut de dessin. À effort xhigh, Sonnet 5.5 et Fable 5.2 sont jugés « good ». Le « all excellent » concerne Gemini 4 Argon, pas GPT-6.2 en général. TL;DR, chronologie, section 2 et « À éviter » ont été rectifiés.
- **Chronologie du portage Dofus** : la formule « Ankama visait la sortie de Flash dès août 2020 » déformait la source. En réalité, le projet a été scindé en août 2020 (nouveau jeu + portage technique). Ajout d'une ligne datée au tableau.
- **Talk GDC Rain World** : le titre exact est « Animation Bootcamp: 'Rainworld' Animation Process ». James Therrien est de Bright Primate.
- **Dead Cells** : « 1 artiste pendant 1 an » est devenu « seul artiste la première année, puis deux » (Gwenael Massé), et le prototype Flash est nommé (ScarKrow, LD32).
- **Rive** : la citation « centaines d'ennemis vectoriels destructibles » a été corrigée (le mot « destructibles » n'apparaît pas ; c'est un témoignage marketing). Ajout des plans Voyager à 32 $ et Enterprise à 120 $/siège.
- **Obra Dinn** : le 960x540 est sourcé par le devlog TIG n° 18 ; la résolution finale du jeu commercial est marquée non vérifiée.
- **Spine** : ajout des conditions d'expiration de licence et précision du seuil (« 500 k$ ou plus »).
- **Townscaper** : WFC confirmé par le README de WFC ; la grille irrégulière reste non vérifiée.

**Données ajoutées** : Balatro (moitié des ventes après le mobile, 4,4 M$ en 2 mois sur mobile, portage Switch 2 le 25/02/2026), version Godot stable 4.7, Metacritic critique de Wakfu à 76 (API Steam).

**Non vérifiable dans cette passe** : pourcentages d'avis positifs Steam des jeux de référence (l'endpoint `appreviews` ne renvoie pas de JSON) ; ventes de Balatro après janvier 2025 ; tailles d'équipe (Team Cherry, Subset, TUNIC) ; avis joueurs directs (forums, X, YouTube), dont ce dossier reste quasi dépourvu.

**Sources interdites** : aucune source Reddit ni ResetEra trouvée dans le fichier.
