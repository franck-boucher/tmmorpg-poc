# Moteur et architecture pour un tactical MMORPG construit par des agents IA

> **Périmètre** : choix du moteur client (Godot 4, Bevy, stack web TypeScript avec Phaser/PixiJS/Three.js/Babylon.js, Unity, Unreal, moteur maison), du backend MMO (SpacetimeDB, Colyseus, Nakama, serveur maison), du netcode tour par tour, de l'hébergement et du coût par joueur, du cross-plateforme (web, desktop via Tauri/Electron, mobile), des MCP et de la testabilité par des agents. Contrainte : un dev solo, aucun budget hors abonnement Claude, 100 % du code et des assets produits par des agents.
> **Période couverte** : 2023 à décembre 2026, avec l'accent sur 2025-2026.
> **Méthode** : lecture directe des sources primaires (dépôts GitHub, documentation officielle, blogs d'éditeurs de moteurs, pages Steam, SteamCharts, retours d'expérience publiés par les devs eux-mêmes). **Limite importante** : le quota de recherche web partagé de la session était épuisé dès le début de cette mission. Aucune requête WebSearch n'a abouti. Tout le dossier repose sur environ 45 lectures de pages (WebFetch) d'URL primaires connues. Les avis de joueurs et de devs sur X, YouTube et les forums n'ont donc presque pas pu être collectés (voir « Zones d'ombre »).
> **Date** : 3 décembre 2026.
> **Légende** : **[FAIT]** vérifié sur la source citée · **[OPINION MAJ.]** consensus de praticiens · **[OPINION MIN.]** avis isolé · **[ESTIMATION]** calcul ou jugement de l'auteur, à valider · **[NON VÉRIFIÉ]** souvenir non recoupé pendant cette session.

---

## TL;DR

- **Notre jeu est d'abord une application de règles et d'interface, pas un défi de rendu.** Combat au tour par tour sur grille, monde isométrique 2D, beaucoup d'UI (inventaire, HDV, chat, guilde). Le critère qui compte le plus est donc la **capacité des agents à écrire, tester et vérifier le code seuls**, pas la puissance graphique.
- **Pour des agents, le meilleur moteur est celui où tout est du texte, où l'API est stable et bien représentée dans les données d'entraînement, et où la vérification marche sans écran.** La stack **web TypeScript** coche les trois cases. Godot (GDScript) en coche deux et demie, Bevy une et demie, Unity/Unreal une.
- **Signal fort de 2026 : les frameworks livrent désormais des « skills » officiels pour agents.** Phaser 4.3 embarque 32 skills `SKILL.md`, dont une de migration v3→v4 ([FAIT], [GitHub phaser/skills](https://github.com/phaserjs/phaser/tree/master/skills)). Three.js a un `AGENTS.md` et un `llms.txt`. SpacetimeDB fournit des skills et un serveur MCP pour Claude Code. Unity publie un plugin officiel pour Claude Code (skills, CLI et MCP propriétaire, Unity 6+) ([FAIT], [unity.com/products/ai](https://unity.com/products/ai)).
- **SpacetimeDB est le backend le plus intéressant pour un MMO solo.** BitCraft (MMO sorti en 1.0 le 13 novembre 2026) tourne entièrement dessus et son code serveur est open source depuis janvier 2026. Son client Unity passe à son tour open source le 4 décembre 2026 ([FAIT], [BitCraft news](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow)). Un dev solo, Keone Somers, construit son MMORPG *Elegon* avec un client Godot C# et un serveur SpacetimeDB en Rust (198 tables, 46 vues), le tout en « un peu plus d'un an » ([FAIT], [blog SpacetimeDB](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers)). **Attention licence** : la BSL de SpacetimeDB n'autorise gratuitement qu'**une seule instance SpacetimeDB en production** ([FAIT], [LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt)), ce qui pèse sur toute stratégie de sharding auto-hébergé (voir §3.1). Sur le benchmark LLM de l'éditeur, Claude Opus 5.5 réussit 87,6 % des évaluations en module TypeScript ([FAIT], [llm-benchmarks](https://spacetimedb.com/llm-benchmarks)).
- **Le tour par tour rend le netcode trivial, et c'est un énorme avantage.** Il n'y a ni prédiction, ni rollback, ni interpolation fine en combat. Le client envoie une intention, le serveur la valide avec la même librairie de règles, puis diffuse des événements. Une partie se rejoue intégralement à partir d'une graine et d'une liste de commandes.
- **Il faut une librairie de règles pure et déterministe, partagée entre client et serveur, et indépendante du backend.** C'est l'actif central : elle sert au serveur, à l'aperçu côté client, aux replays, à l'anti-triche, aux bots et à des millions de combats simulés pour l'équilibrage. Elle protège aussi d'un changement de backend.
- **Godot 4 est une excellente alternative si on voulait de la 3D ou du natif d'abord, mais son export web a des limites précises.** Le C# ne s'exporte pas sur le web en Godot 4. Le rendu web est WebGL 2 uniquement, en renderer Compatibility. Les fichiers wasm/pck sont lourds et Safari pose problème ([FAIT], [docs Godot](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)). Elegon, en C#, ne peut donc pas sortir sur navigateur.
- **Bevy est déconseillé pour des agents.** Il publie une version avec changements cassants environ tous les 3 mois : 0.16 (avril 2025) → 0.20 (octobre 2026) ([FAIT], [bevy.org/news](https://bevy.org/news/)). Il n'a toujours pas d'éditeur, et le format de scène `.bsn` reste « à venir ». Les modèles hallucinent des API périmées, et la compilation Rust ralentit la boucle de l'agent.
- **Unity et Unreal sont à éviter pour ce projet**, malgré le nouveau MCP officiel de Unity. Leurs workflows sont centrés sur l'éditeur, leurs assets et scènes difficiles à manipuler en texte, leurs builds web lourds. Et Ankama a migré Dofus sur Unity (Dofus 3.0, 3 décembre 2024 [FAIT], [Wikipédia](https://fr.wikipedia.org/wiki/Dofus)) : on se battrait sur son terrain, avec ses armes, sans son équipe.
- **Recommandation** : un monorepo TypeScript. Côté client, Phaser 4 (ou PixiJS v8) pour la carte et le combat, avec une UI en DOM. Côté serveur, un module SpacetimeDB en TypeScript, Colyseus restant le plan B. Le web est la plateforme n°1, Tauri ou Electron servent pour Steam, Capacitor ou Tauri mobile pour les stores. Les tests passent par Vitest, fast-check, Playwright avec screenshots, et des bots headless.
- **Coût d'hébergement** : quelques dizaines d'euros par mois jusqu'à environ 1 000 joueurs actifs par jour, grâce au tour par tour très économe en messages ([ESTIMATION], détail plus bas). Le vrai goulot n'est pas l'infrastructure, c'est la **production de contenu et d'assets cohérents**.

---

## Chronologie & chiffres clés

| Date | Événement | Chiffre clé | Source |
|---|---|---|---|
| 29/02/2012 | Sortie de Wakfu, client Java + OpenGL | Abonnement ~6 €/mois, passage en F2P en 2014-2016 | [FAIT] [Wikipédia Wakfu](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| Fin 2019 → 2021 | Ankama annonce un portage de Dofus sous Unity, lance un « nouveau jeu » Unity puis l'abandonne au profit du seul portage | Environ 5 ans entre l'annonce et la sortie | [FAIT] [Wikipédia Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 28/08/2023 | Clockwork Labs explique l'architecture BitCraft/SpacetimeDB : la logique tourne dans la base, le monde est découpé en bases régionales | Chaque base doit tenir en RAM sur une machine | [FAIT] [BitCraft news](https://bitcraftonline.com/news/spacetimedb-and-bitcraft) |
| 03/12/2024 | Dofus 3.0 sort sous Unity | Fin de Flash pour Dofus | [FAIT] [Wikipédia Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 04/03/2025 | SpacetimeDB 1.0 | — | [FAIT] [blog SpacetimeDB](https://spacetimedb.com/blog) |
| 24/04/2025 | Bevy 0.16 | Cadence d'environ 3 mois avec changements cassants | [FAIT] [bevy.org/news](https://bevy.org/news/) |
| 21/06/2025 | BitCraft entre en accès anticipé sur Steam | Pic historique de 4 382 joueurs simultanés en juin 2025 | [FAIT] [SteamCharts](https://steamcharts.com/app/3454650) |
| 23/09/2025 | SpacetimeDB supporte officiellement Unreal (SDK C++) | — | [FAIT] [blog SpacetimeDB](https://spacetimedb.com/blog) |
| 16/12/2025 | Nouvelle grille tarifaire de SpacetimeDB Maincloud | Gratuit / 25 $ / 250 $ par mois | [FAIT] [pricing](https://spacetimedb.com/pricing) |
| 21/01/2026 | Billet « un jeu multijoueur en 30 minutes avec Claude Code et SpacetimeDB » (Phaser + React + TS) | 1 prompt + 3 prompts d'ajustement | [FAIT] [blog](https://spacetimedb.com/blog/building-with-claude-code) |
| 27/01/2026 | Le code serveur de BitCraft devient open source (Apache-2.0) | 606 étoiles GitHub | [FAIT] [BitCraftPublic](https://github.com/clockworklabs/BitCraftPublic) |
| 2026 (date exacte non vérifiée) | Godot 4.6 : Jolt par défaut (nouveaux projets 3D), LibGodot, profiling Tracy/Perfetto/Instruments | — | [FAIT] [Godot 4.6](https://godotengine.org/releases/4.6/) |
| 06/02 → 26/02/2026 | BitCraft : refonte des empires, sondage puis wipe, patch « A New World » | Pic de 2 820 joueurs en mars 2026, supérieur au pic de la 1.0 | [FAIT] [BitCraft news](https://bitcraftonline.com/news), [SteamCharts](https://steamcharts.com/app/3454650) |
| Mars 2026 | Annonce de SpacetimeDB 2.0 (« plus de 100 000 transactions de transfert/s de bout en bout ») | — | [FAIT, source vendeur] [benchmarking](https://spacetimedb.com/blog/benchmarking) |
| 01/04 → 01/05/2026 | Cursor Vibe Jam 2026 (organisée par levelsio, Cursor sponsor principal) : au moins 90 % de code écrit par l'IA, web, gratuit, sans login, sans écran de chargement ni téléchargement lourd, Three.js recommandé | « 50 000 $+ » de prix (25 k$ pour l'or) | [FAIT] [vibejam.com](https://vibejam.com/) |
| 14/05/2026 | Benchmark SpacetimeDB publié par l'éditeur | ~280-300 k transactions/s sur un nœud contre ~10 k pour Bun + Postgres | [FAIT, source vendeur] [benchmarking](https://spacetimedb.com/blog/benchmarking) |
| 08/10/2026 | Bevy 0.20 : toujours pas d'éditeur, `.bsn` « à venir » | 5 versions cassantes en 18 mois | [FAIT] [Bevy 0.20](https://bevy.org/news/bevy-0-20/) |
| 13/11/2026 | BitCraft 1.0 (jeu payant, 15,79 € sur Steam) | Pic à 2 280 en novembre 2026 (moyenne 1 142), après ~394 de moyenne en octobre | [FAIT] [SteamCharts](https://steamcharts.com/app/3454650) |
| 24/11/2026 | Interview de Keone Somers (Elegon, MMORPG solo : Godot C# + SpacetimeDB Rust) | Accès anticipé visé « mid to early 2027 » | [FAIT] [blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers) |
| 27/11/2026 | Godot 4.8 RC1 | — | [FAIT] [blog Godot](https://godotengine.org/blog/) |
| 03-04/12/2026 | Le client BitCraft (projet **Unity** complet : code, art, modèles, données du monde, outils) passe open source | Code Apache-2.0, assets sous « BitCraft Community License » ; serveurs privés et clients modifiés sur serveurs officiels interdits | [FAIT] [annonce](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow) |

**Popularité GitHub (étoiles, relevées le 3 décembre 2026)** [FAIT] : Godot 121,4 k · Three.js 120,2 k · Bevy 50,2 k · PixiJS 49,0 k · Phaser 40,9 k · Babylon.js 26,6 k · SpacetimeDB 25,6 k · unity-mcp (CoplayDev) 16,4 k · Nakama 13,8 k · Colyseus 7,6 k · godot-mcp (Coding-Solo) 6,9 k · GUT 2,8 k.

---

## Analyse détaillée

### 1. Le cadre de décision : ce qui rend un moteur « agent-friendly »

Les bonnes pratiques officielles de Claude Code partent d'une idée simple. Sans moyen de vérifier, Claude s'arrête quand le travail « a l'air fini », et c'est alors l'humain qui sert de suite de tests ([FAIT], [Claude Code best practices](https://code.claude.com/docs/en/best-practices)). Le guide recommande de donner à l'agent « une vérification à exécuter » : tests, typecheck, hook `Stop`, CI, screenshot du navigateur à côté d'une maquette, commande `/verify` qui construit et lance l'app. Il recommande aussi d'exiger des **preuves** (la commande et sa sortie) et d'isoler le travail parallèle dans des worktrees. Pour un dev solo qui délègue tout, cela se traduit par cinq critères :

1. **Tout en texte** : scènes, niveaux, données, UI. Un agent lit et modifie du texte. Les formats binaires ou couplés à un éditeur (GUID, sérialisation opaque) le ralentissent ou le font échouer.
2. **API stable et bien représentée dans les données d'entraînement** : une API qui casse tous les 3 mois produit du code halluciné.
3. **Boucle de vérification headless rapide** : compiler, tester, lancer et capturer une image sans intervention humaine, en quelques secondes.
4. **Un seul langage de bout en bout** : types partagés client/serveur et un seul outillage. Les agents perdent moins de contexte.
5. **Distribution sans friction** : pour un MMO, chaque clic entre la découverte et le premier combat coûte des joueurs.

### 2. Comparatif des moteurs client

#### 2.1 Stack web TypeScript (Phaser 4, PixiJS v8, Three.js, Babylon.js)

**Contexte & chiffres [FAIT]** :
- Phaser 4.3.0 est sous licence MIT, avec 40,9 k étoiles et des types TypeScript complets. Il fournit un dossier `skills/` de 32 skills pour agents, vérifiées contre la 4.3.0 : tilemaps (Tiled et data-based), caméras, tweens, particules, input, scènes, lumières, filtres, migration v3→v4 ([GitHub](https://github.com/phaserjs/phaser), [skills](https://github.com/phaserjs/phaser/tree/master/skills)).
- PixiJS (MIT, 49 k étoiles) offre des renderers WebGL et WebGPU et possède un dossier `skills/pixijs` ([GitHub](https://github.com/pixijs/pixijs)).
- Three.js (MIT, 120 k étoiles) livre des renderers WebGL et WebGPU, avec `AGENTS.md` et `llms.txt` dans le dépôt ([GitHub](https://github.com/mrdoob/three.js)).
- Babylon.js est sous Apache-2.0 avec 26,6 k étoiles ([GitHub](https://github.com/BabylonJS/Babylon.js)).

**Pourquoi c'est le meilleur terrain pour des agents** :
- **Données d'entraînement** : TypeScript, le DOM et le web forment le corpus le plus massif qui existe. L'UI d'un MMO (inventaires, hôtel de vente, chat, arbres de sorts, guilde, almanach) représente une grosse partie du travail. En HTML/CSS avec React ou Solid, c'est exactement ce que les agents savent le mieux faire. [OPINION MAJ. chez les praticiens, non sourcée ici faute de recherche]
- **Vérification** : Vitest pour la logique, Playwright pour l'end-to-end avec **captures d'écran que Claude peut regarder**, et la commande `/verify` de Claude Code. Tout tourne en headless dans la CI.
- **Preuve par l'exemple** : dans le billet SpacetimeDB, Claude Code produit un jeu multijoueur Phaser + React + SpacetimeDB TypeScript, et l'auteur affirme que le jeu « a marché du premier coup ». Il a fallu un prompt initial, trois prompts d'ajustement et environ 30 minutes, déploiement sur Cloudflare Pages compris ([FAIT, source vendeur], [blog](https://spacetimedb.com/blog/building-with-claude-code)). C'est une démo, pas un MMO, mais la boucle prompt → jeu en ligne y est démontrée.
- **Accès instantané** : la Vibe Jam 2026 impose « web, sans login, chargement quasi instantané » et recommande Three.js ([FAIT], [vibejam.com](https://vibejam.com/)). C'est la norme culturelle du jeu fait par IA en 2026. Elle rejoint l'ADN historique de Dofus, né dans le navigateur avec Flash (voir les dossiers 01-ankama).

**Limites** :
- Les performances de rendu sont inférieures au natif, ce qui ne pose pas problème pour de l'isométrique 2D en tour par tour.
- Le WebView varie selon les plateformes si l'on passe par Tauri (voir §5).
- Phaser 3 et Phaser 4 sont souvent confondus par les modèles, ce qui est atténué par la skill de migration officielle [ESTIMATION].
- Choisir entre **Phaser** (framework complet : scènes, input, tweens, tilemaps) et **PixiJS** (renderer pur, plus de liberté pour un rendu isométrique custom : tri en profondeur, occlusion, couches) est un vrai arbitrage. Pour des agents, Phaser part avec l'avantage de ses skills officielles plus riches.

#### 2.2 Godot 4 (GDScript ou C#)

**Contexte & chiffres [FAIT]** :
- MIT, 121,4 k étoiles. Sorties : 4.6 (Jolt par défaut, LibGodot, profiling Tracy/Perfetto, unique node IDs, docks déplaçables), 4.7 (HDR, nouvel Asset Store, peinture de scènes 2D, export Android autonome), 4.8 en RC1 le 27/11/2026 ([4.6](https://godotengine.org/releases/4.6/), [4.7](https://godotengine.org/releases/4.7/), [blog](https://godotengine.org/blog/)).
- Mode headless complet : `--headless`, `--script` (lance un script héritant de SceneTree), `--check-only` (parse un script et quitte), `--export-release` en CI, `--quit-after N`, et `--write-movie` pour capturer des frames en PNG ou AVI ([docs CLI](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html)).
- Tests : GUT 9.7.1 (Godot 4.7), avec CLI, doubles, tests paramétrés et sortie JUnit XML ([GUT](https://github.com/bitwes/Gut)).
- MCP : `godot-mcp` (Coding-Solo, MIT, 6,9 k étoiles) lance l'éditeur, exécute le projet en debug, récupère la sortie console, crée des scènes et des nœuds, charge des sprites, exporte des MeshLibrary et gère les UID (4.4+). Il est compatible Claude Code ([GitHub](https://github.com/Coding-Solo/godot-mcp)).
- Web : **le C# ne s'exporte pas sur le web en Godot 4**. Le rendu web est WebGL 2 uniquement, via le renderer Compatibility (pas de Forward+, pas de WebGPU). Seul l'export avec threads exige SharedArrayBuffer et des en-têtes d'isolation cross-origin (COOP/COEP) ; l'export mono-thread est désormais le mode par défaut. Les wasm/pck sont lourds (gzip divise le wasm par 4 environ). Safari a des problèmes WebGL 2 spécifiques. Sur mobile, le navigateur est moins performant que le natif ([docs export web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)).
- Politique de contribution : le `CONTRIBUTING.md` de Godot contient un commentaire HTML destiné aux agents IA. Il exige qu'un agent se déclare (🤖 dans le titre de la PR) sous peine de bannissement ([FAIT], [CONTRIBUTING.md](https://raw.githubusercontent.com/godotengine/godot/master/CONTRIBUTING.md)). Ça ne nous concerne pas en tant qu'utilisateurs, mais c'est un signal du climat de la communauté envers les agents.

**Forces pour notre cas** :
- Moteur complet : TileMapLayer isométrique, animation, UI, audio, export desktop et mobile natif.
- Scènes `.tscn` en texte. Bonne boucle headless.
- **Retour terrain : Elegon**, MMORPG solo en Godot C# avec SpacetimeDB. Keone Somers y fait de l'interpolation client et des vérifications de portée des deux côtés. Il génère les bindings C# et TS avec `spacetime generate` ([blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers)).

**Faiblesses pour notre cas** :
- L'UI d'un MMO en Control nodes est plus laborieuse pour un agent que du DOM [OPINION MIN., de l'auteur].
- Les `.tscn` sont du texte mais un texte « d'éditeur » (ext_resource, UID, sous-ressources). Les agents s'y trompent plus que sur du TS pur [ESTIMATION].
- Le corpus GDScript est plus petit et mélange la syntaxe Godot 3 et Godot 4 [NON VÉRIFIÉ pendant cette session, plainte souvent rapportée].
- Choisir C# (meilleur pour les agents et le seul SDK SpacetimeDB utilisable côté Godot) **tue l'export web**.

#### 2.3 Bevy (Rust)

**[FAIT]** :
- MIT ou Apache-2.0, 50,2 k étoiles. Le projet se décrit lui-même comme encore « aux premiers stades de développement », avec une documentation clairsemée et des changements d'API cassants environ tous les 3 mois ([GitHub](https://github.com/bevyengine/bevy)).
- Versions 0.16 (24/04/2025), 0.17 (30/09/2025), 0.18 (13/01/2026), 0.19 (19/06/2026) et 0.20 (08/10/2026) ([news](https://bevy.org/news/)).
- La 0.20 apporte Solari (path tracing), WESL et la syntaxe BSN. Mais le format de fichier `.bsn` et l'inspecteur distant sont encore « à venir », et aucun éditeur n'est livré ([Bevy 0.20](https://bevy.org/news/bevy-0-20/)).

**Analyse** :
- Tout est du code, ce qui est un atout pour les agents en théorie.
- Mais la combinaison churn d'API + Rust + absence d'éditeur est la pire pour notre contrainte. Les modèles proposent des API d'une version antérieure, et chaque itération coûte une compilation Rust lente. Le seul langage qui « marche partout » avec SpacetimeDB serait Rust, ce qui est cohérent (BitCraft et Elegon ont leur serveur en Rust), mais le client Bevy n'apporte rien de décisif pour de la 2D isométrique tour par tour. **Verdict : non.**

#### 2.4 Unity

**[FAIT]** :
- Unity propose un assistant intégré à l'éditeur et un **plugin officiel pour Claude Code, Codex et Grok** (skills d'ingénierie Unity, CLI Unity, serveur MCP first-party, Unity 6+). Le CLI, le MCP et le plugin sont gratuits. L'assistant intégré est inclus dans Pro et Enterprise et coûte 10 $/mois en Personal après essai ([unity.com/products/ai](https://unity.com/products/ai)).
- `unity-mcp` (CoplayDev, 16,4 k étoiles) expose une cinquantaine d'outils : scènes, GameObjects, scripts C#, assets, tests, profiling, build ([GitHub](https://github.com/CoplayDev/unity-mcp)).
- SpacetimeDB a un SDK Unity, et le client de BitCraft est bien un projet Unity, désormais open source ([FAIT], [annonce BitCraft](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow)). C'est le seul MMO SpacetimeDB en production, et il est sur Unity : la preuve terrain du backend ne dit rien de la viabilité d'un client web.

**Analyse** : les MCP comblent une partie du fossé. Mais Unity reste un moteur centré sur l'éditeur, avec des scènes et prefabs YAML chargés de GUID, des imports d'assets, des temps de compilation de domaine et des builds WebGL lourds. Ankama y a mis environ 5 ans avec une équipe pour porter Dofus ([Wikipédia](https://fr.wikipedia.org/wiki/Dofus)). Pour un solo avec agents, c'est plus de friction pour moins de différenciation. **Verdict : seulement si on visait du mobile natif haut de gamme ou de la 3D lourde.**

#### 2.5 Unreal

Rendu de pointe, mais Blueprints binaires, C++ aux compilations longues, poids énorme, pas de web. C'est le pire profil pour des agents et pour un jeu 2D isométrique. SpacetimeDB le supporte depuis septembre 2025 ([blog](https://spacetimedb.com/blog)), mais c'est hors sujet pour nous. **Verdict : non.**

#### 2.6 Moteur maison

Sur le web, un « moteur maison » revient à une couche fine au-dessus de PixiJS ou de WebGPU : tri isométrique, gestion des couches, picking de cellules, animations. C'est raisonnable et assez naturellement ce qu'on obtiendra au-dessus de Phaser ou Pixi. Un moteur maison **from scratch** (WebGPU brut ou natif) consomme des mois d'agents sur des problèmes résolus. **Verdict : couche maison fine oui, moteur complet non.**

#### 2.7 Tableau comparatif des moteurs client (notes /10, [ESTIMATION] argumentée)

| Critère | Web TS (Phaser 4 / Pixi v8) | Godot 4 GDScript | Godot 4 C# | Bevy | Unity | Unreal |
|---|---|---|---|---|---|---|
| Tout-texte / lisibilité agent | 10 | 7 | 7 | 9 | 5 | 2 |
| Stabilité API & corpus d'entraînement | 9 | 6 | 8 | 3 | 8 | 6 |
| Boucle de vérif headless + images | 9 | 8 | 8 | 7 | 6 | 4 |
| Jouable dans le navigateur | 10 | 6 | 0 | 6 | 5 | 0 |
| Desktop / mobile natif | 7 | 9 | 9 | 6 | 10 | 8 |
| 2D isométrique prêt à l'emploi | 7 | 9 | 9 | 5 | 9 | 5 |
| UI lourde d'un MMO | 10 | 6 | 6 | 4 | 6 | 6 |
| Intégration backend MMO | 9 | 6 | 8 | 7 | 9 | 7 |
| Outillage agent 2026 (skills/MCP) | 9 | 7 | 7 | 4 | 9 | 5 |
| Licence / coût | 10 | 10 | 10 | 10 | 7 | 7 |
| **Moyenne indicative** | **9,0** | **7,4** | **7,2** | **6,1** | **7,4** | **5,0** |

### 3. Comparatif des backends MMO

#### 3.1 SpacetimeDB

**Ce que c'est [FAIT]** : « une base relationnelle qui est aussi un serveur » ([GitHub](https://github.com/clockworklabs/SpacetimeDB)).
- On y téléverse un module (Rust, C#, TypeScript ou C++) de **tables** et de **reducers** (fonctions transactionnelles atomiques).
- Les clients s'abonnent à des requêtes et reçoivent les changements en temps réel.
- Il fournit des **tables planifiées** (timers), des **vues** et des **procédures**.
- Les SDK client couvrent TypeScript (React, Vue, Svelte, Node, Bun, Deno), Rust, C# (dont Unity) et C++ (Unreal).
- On peut l'auto-héberger avec `spacetime start` ou Docker ([docs](https://spacetimedb.com/docs)).
- La doc contient une section « Set up your coding agent » (Claude Code, Codex, Cursor) qui installe CLI, skills et serveur MCP ([docs](https://spacetimedb.com/docs)).

**Licence [FAIT]** : BSL 1.1, qui se convertit en AGPL v3 avec exception de linking à la « Change Date » (2031-11-25 pour la version actuelle du fichier LICENSE). L'**Additional Use Grant** autorise l'usage gratuit si l'application utilise « no more than one SpacetimeDB instance in production » et n'est pas un service de base de données ([LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt), [misconceptions](https://spacetimedb.com/blog/misconceptions-about-spacetime) : « unrestricted single-instance production self-hosting »). **Conséquence** : auto-héberger plusieurs instances (par exemple une par monde ou une par région EU/US) sort a priori du cadre gratuit et passe par Maincloud ou une licence commerciale. Une seule instance peut a priori héberger plusieurs bases (le modèle de scaling repose sur « many databases side by side »), mais ce que recouvre exactement « instance » n'est pas défini publiquement **(non vérifié, à demander à Clockwork Labs)**.

**Preuves terrain [FAIT]** :
- **BitCraft** : tout le backend (chat, objets, terrain, positions) tient dans un module SpacetimeDB. Le monde est découpé en une base racine globale et des bases régionales ([GitHub](https://github.com/clockworklabs/SpacetimeDB), [scaling](https://spacetimedb.com/blog/how-does-spacetime-scale)). Le code serveur est public (Apache-2.0) depuis le 27/01/2026 ([BitCraftPublic](https://github.com/clockworklabs/BitCraftPublic)). Steam affiche 70 % d'avis positifs sur 2 881 et 73 % sur les 30 derniers jours ([Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/)). Côté fréquentation : pic à 4 382 au lancement de l'accès anticipé (juin 2025, moyenne 3 125), érosion continue jusqu'à ~531 de moyenne en janvier 2026, rebond à 2 820 en pic en mars 2026 après le wipe « A New World », nouveau creux à ~394 de moyenne en octobre 2026, puis 2 280 en pic pour la 1.0 ([SteamCharts](https://steamcharts.com/app/3454650)). Le jeu est payant (15,79 €) avec achats cosmétiques ([Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/)). La technologie a tenu la charge. La rétention, elle, est un problème de design, traité dans d'autres dossiers.
- **Elegon (solo)** : 198 tables et 46 vues. Les **tables d'événements** servent au chat (diffusé, jamais stocké, selon le dev : « Nowhere in the database are messages stored »). Les **tables planifiées** gèrent l'expiration des annonces de marché et les cooldowns. Les **vues** font le brouillard de guerre (anti-outil de cartographie). Des **kill switches** désactivent une feature au runtime, une idée reprise du code serveur de BitCraft. On peut publier un correctif de reducer sans déconnecter les joueurs. L'auto-hébergement se fait en Docker sur Railway (après un passage par Maincloud), avec des serveurs US et EU séparés pour la latence et un serveur d'auth en Rust. Celui-ci permet de se connecter avec un compte Steam ou Discord (le caractère « n'importe quel token OIDC » est une généralisation non vérifiée). Le régime de licence de ce déploiement multi-serveurs n'est pas précisé. Le dev dit utiliser l'IA « avec goût » et quotidiennement via des agents ([blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers)).

**Performance [FAIT, source vendeur, non auditée]** :
- ~279 k transactions/s sans contention et ~304 k avec, sur un nœud 14900K, contre ~10,7 k et ~2,8 k pour Bun + Postgres. L'auteur reconnaît l'absence de test Jepsen et un pipelining asymétrique ([benchmarking](https://spacetimedb.com/blog/benchmarking)).
- Limites assumées : chaque base est un acteur mono-thread « by design » et toutes les données sont en RAM sur le leader. Le parallélisme vient de plusieurs bases côte à côte. Les tables sur disque/stockage objet étaient planifiées pour le 31/10/2026 (lancement « Spacetime Continuum ») ; leur livraison effective n'a pas été vérifiée ([scaling](https://spacetimedb.com/blog/how-does-spacetime-scale), billet du 03/09/2026).
- Tous ces chiffres viennent de la version Standalone mono-nœud, pas de la version Cloud répliquée (débit similaire mais latence plus élevée selon l'auteur). Des bugs avaient faussé des résultats publiés plus tôt, depuis corrigés selon l'éditeur ([benchmarking](https://spacetimedb.com/blog/benchmarking)).

**Capacité des LLM [FAIT]** : sur le benchmark de l'éditeur (modules TypeScript, sans guidelines), GPT-6.2 Astra obtient 92,4 %, Claude Fable 5.2 90,8 %, **Claude Opus 5.5 87,6 %** et Claude Sonnet 5.5 73,7 %. La catégorie « Procedures » est nettement plus faible ([llm-benchmarks](https://spacetimedb.com/llm-benchmarks)). Un mode « With Guidelines » existe et devrait améliorer les scores. Ce sont des tâches backend, pas du gameplay.

**Tarifs Maincloud [FAIT]** ([pricing](https://spacetimedb.com/pricing)) :
- **Free** : 0 $, ~3 M appels de fonction (2 500 crédits TeV), ~12,5 Go d'egress, ~1 Go de stockage par mois.
- **Pro** : 25 $/mois, ~120 M appels (100 000 TeV), ~500 Go d'egress, ~40 Go, réplication et backups.
- **Team** : 250 $/mois, ~300 M appels (250 000 TeV), ~1 250 Go d'egress, ~100 Go.
- Dépassement : 2 592 TeV par dollar. **Attention** : la facturation réelle se fait en « énergie » (TeV), les « appels » sont une équivalence moyenne affichée par l'éditeur ; un reducer lourd (combat complet, HDV) consommera plus qu'un appel « moyen ».

**Pourquoi c'est taillé pour nous** :
1. Les transactions atomiques rendent la **duplication d'objets** structurellement difficile. C'est un fléau historique des MMO, et l'économie de Dofus repose sur l'HDV.
2. Le serveur et la persistance forment un seul artefact, avec un seul `publish` et des correctifs à chaud.
3. La génération de bindings typés côté client supprime la sérialisation manuelle.
4. Les abonnements et les vues règlent la diffusion par carte et par instance de combat.
5. Les skills et le MCP officiels pour Claude Code sont disponibles.
6. Le modèle s'auto-héberge si l'éditeur disparaît.

**Risques** :
- Licence BSL, et non open source au sens strict.
- Jeunesse de l'éditeur et dépendance à une seule entreprise.
- Base mono-thread : il faudra **sharder par serveur/monde dès la conception**, comme BitCraft.
- **Licence et sharding** : la gratuité de l'auto-hébergement est limitée à une instance en production ([LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt)). Sharder sur plusieurs machines auto-hébergées impose a priori Maincloud (payant à l'usage) ou une licence commerciale **(non vérifié)**.
- Pas de SDK GDScript officiel [NON VÉRIFIÉ ; à ma connaissance, seulement C# côté Godot].
- **Mitigation** : garder toute la logique de jeu dans une librairie TS pure, et réduire le module SpacetimeDB à un adaptateur mince (persistance + validation + diffusion).

#### 3.2 Colyseus

**[FAIT]** :
- Framework multijoueur autoritaire Node.js/TypeScript, sous licence MIT, 7,6 k étoiles. Il est explicitement conçu pour le temps réel **et le tour par tour** ([GitHub](https://github.com/colyseus/colyseus)).
- Le state est défini côté serveur et synchronisé automatiquement par deltas binaires.
- SDK disponibles : TS/React, Unity, Godot, GameMaker, Defold, Construct, Haxe.
- Il scale de 10 à plus de 10 000 CCU avec Redis et un load balancer.
- Colyseus Cloud démarre à 15 $/mois par région, sans limite de CCU et sans palier gratuit. Le framework auto-hébergé est gratuit ([pricing](https://colyseus.io/pricing/)).

**Analyse** : le modèle « room » colle parfaitement à une **instance de combat**. Mais la persistance (Postgres), l'économie, l'auth et les guildes sont à écrire soi-même. C'est un excellent **plan B**, ou un complément pour les rooms de combat si SpacetimeDB déçoit.

#### 3.3 Nakama (Heroic Labs)

**[FAIT]** : Apache-2.0, 13,8 k étoiles ([GitHub](https://github.com/heroiclabs/nakama)).
- Inclus d'office : auth (social, email, appareil), matchmaking, multijoueur temps réel ou tour par tour, stockage, amis, **groupes (guildes)**, chat persistant, leaderboards, tournois et ligues, validation d'achats, notifications, console web.
- Runtime serveur en Go, TypeScript ou Lua.
- Nécessite CockroachDB ou Postgres.
- Heroic Cloud n'affiche pas de prix publics, et les packs de support démarrent à 2 000 $ ([pricing](https://heroiclabs.com/pricing/)).

**Analyse** : très complet pour la couche « méta » (social, guildes, leaderboards). Mais c'est plus d'ops (base séparée) et un runtime TS embarqué moins naturel pour une simulation riche. Il vise davantage les jeux mobiles/live service que les mondes persistants. **Plan C.**

#### 3.4 Serveur maison

- **TypeScript (Node/Bun + WebSocket + Postgres)** : contrôle total et un seul langage. Les agents l'écrivent bien. Mais il faut écrire soi-même la synchro, le verrouillage transactionnel, l'anti-dup, la reconnexion et la diffusion. Le benchmark SpacetimeDB (biaisé, mais instructif) montre l'effondrement de Postgres sous contention à cause des allers-retours ([benchmarking](https://spacetimedb.com/blog/benchmarking)). C'est exactement le cas d'un HDV très sollicité.
- **Rust ou Go** : très performant, mais deux langages et des types non partagés avec le client web.
- **Verdict** : viable comme sortie de secours, mais on réinvente ce que SpacetimeDB donne gratuitement.

#### 3.5 Tableau comparatif backend ([ESTIMATION] /10)

| Critère | SpacetimeDB (module TS) | Colyseus + Postgres | Nakama | Maison TS |
|---|---|---|---|---|
| Facilité pour agents | 9 | 8 | 6 | 7 |
| Preuve MMO persistant | 8 (BitCraft, Elegon) | 5 | 5 | 4 |
| Intégrité transactionnelle / anti-dup | 10 | 6 | 7 | 5 |
| Features méta (guildes, chat…) | 6 (à coder, mais trivial) | 4 | 10 | 3 |
| Ops / hébergement solo | 9 | 7 | 5 | 6 |
| Licence / indépendance | 6 (BSL) | 10 | 10 | 10 |
| Maturité / risque éditeur | 6 | 8 | 8 | 7 |
| **Moyenne** | **7,7** | **6,9** | **7,3** | **6,0** |

### 4. Netcode : pourquoi le tour par tour est une bénédiction

Architecture conseillée [ESTIMATION, principes standard] :

- **Exploration (monde, déplacements de carte en carte)** : l'unité est la cellule. Le client envoie « aller en (x,y) », le serveur calcule le chemin, le valide, puis publie la position et l'horodatage. Le client anime le trajet (interpolation simple, comme Elegon [FAIT]). Le débit est minuscule.
- **Combat** : instance avec état autoritaire.
  - Le client envoie une **intention** (déplacement, sort X sur cellule Y, fin de tour).
  - Le serveur appelle `rules.apply(state, intent, rng)` et persiste le résultat.
  - Il diffuse une **liste d'événements** (dégâts, effets, morts) que le client met en scène.
  - **Aperçu côté client** avec la même librairie : zones de portée, ligne de vue, dégâts min-max. Il n'y a pas de prédiction à corriger, car le serveur fait foi.
  - **Replays et spectateurs** : graine + log de commandes, quelques kilo-octets par combat.
  - **Anti-triche** : rien n'est calculé côté client avec autorité. Les vues SpacetimeDB filtrent ce que chaque client voit, à la manière du brouillard de guerre d'Elegon.
  - **Reconnexion** : l'état est en base, le client se réabonne. SpacetimeDB a un flag de reconnexion automatique qui préserve les abonnements, selon Elegon [FAIT].
- **Timers** (durée de tour, expiration d'HDV, respawn) : tables planifiées, sans boucle de polling.
- **Latence** : tolérance de plusieurs centaines de millisecondes. **Un seul datacenter européen peut suffire au lancement**, puisque la cible est francophone [ESTIMATION]. Elegon a dû ouvrir US + EU parce que ses déplacements sont temps réel.

### 5. Cross-plateforme & distribution

| Cible | Option | Faits | Analyse |
|---|---|---|---|
| Navigateur | Build Vite statique (Cloudflare Pages ou équivalent) | La démo Claude Code + SpacetimeDB est déployée sur Cloudflare Pages [FAIT] | Plateforme n°1 : zéro installation, partage par lien, découverte via streamers. |
| Desktop / Steam | **Tauri 2** | Linux, macOS, Windows, Android et iOS depuis une seule base de code, « as small as 600 KB » via le WebView natif [FAIT, [tauri](https://v2.tauri.app/)] | Léger, mais le WebView diffère selon l'OS (WebKit sur macOS/Linux) : risques de différences WebGL/WebGPU [ESTIMATION]. |
| Desktop / Steam | **Electron** | — | Chromium embarqué, donc rendu identique partout. Plus lourd (~100 Mo), mais c'est le choix le plus sûr pour Steam [ESTIMATION]. |
| Mobile | Tauri 2 mobile ou Capacitor | Tauri 2 annonce Android et iOS [FAIT] | Le tour par tour convient très bien au tactile. Dofus Touch montre l'appétit mobile du genre (voir les dossiers 01-ankama). |
| Natif | Godot | Export natif desktop et mobile mature | Seulement si on choisissait Godot. |

**Point clé** : la même base TS tourne partout, ce qui fait une seule CI et un seul ensemble de tests. Avec Godot, il faudrait gérer deux mondes : le web en Compatibility/GDScript et le natif.

### 6. Testabilité automatique par agents : le cœur du dispositif

Pipeline proposé [ESTIMATION, construit sur les capacités vérifiées] :

1. **Tests unitaires de règles** (Vitest) pour chaque sort, effet, état ou formule. **Tests par propriétés** (fast-check) pour les invariants : jamais de PV négatifs persistés, conservation des kamas lors d'un échange, déterminisme (même graine + mêmes commandes = même état).
2. **Simulateur headless de combats** : des IA de combat scriptées s'affrontent par millions dans Node. On produit des rapports de taux de victoire par classe, build et palier, puis des alertes d'équilibrage dans la CI. C'est l'arme anti-déséquilibre que ni Dofus ni Wakfu n'ont jamais exposée publiquement.
3. **Tests d'intégration serveur** : `spacetime start` en local ([docs](https://spacetimedb.com/docs)), publication du module, puis des bots clients jouent des scénarios (échange, HDV, combat de groupe).
4. **Tests de charge** : 1 000 bots headless sur une instance de test, mesure des transactions par seconde et de la latence.
5. **Tests visuels** : Playwright ouvre le client, joue un scénario et prend des screenshots. Claude les regarde (`/verify`, extension navigateur) et les compare à une référence ([best practices](https://code.claude.com/docs/en/best-practices)). Équivalent Godot : `--headless`, GUT en JUnit et `--write-movie` pour les frames ([docs CLI](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html)).
6. **Orchestration** : `claude -p` en CI, worktrees par feature, sous-agent relecteur contre la spec, hooks `Stop` qui exigent des tests verts ([best practices](https://code.claude.com/docs/en/best-practices)).
7. **Exploitation live** : kill switches par feature et publication de reducers sans déconnexion, comme BitCraft et Elegon [FAIT]. Ajouter un bouton de feedback en jeu et un playtest ouvert en permanence (méthode Elegon : « always-on playtest » [FAIT]).

### 7. Hébergement & coût par joueur

**Faits** :
- SpacetimeDB Free (0 $) inclut ~3 M appels/mois, Pro (25 $) ~120 M appels/mois ([pricing](https://spacetimedb.com/pricing)).
- Colyseus Cloud coûte à partir de 15 $/mois par région ([pricing](https://colyseus.io/pricing/)).
- Hetzner Cloud démarre à 5,49 € HT/mois en ressources partagées et 36,99 € en vCPU dédiés ([hetzner](https://www.hetzner.com/cloud/)).
- Elegon s'auto-héberge sur Railway (coût non communiqué).

**Estimation** ([ESTIMATION], hypothèses explicites) :
- Hypothèses : un joueur génère ~1 000 à 2 000 appels de reducer par heure de jeu (déplacements, actions de combat, chat, HDV) et joue en moyenne 2 h par jour.
- Conso : ~2 000 à 4 000 appels par joueur actif et par jour, soit ~60 à 120 k par mois.
- **Maincloud Pro (120 M appels) couvre donc ~1 000 à 2 000 DAU pour ~25 $/mois**, hors dépassement d'egress. Soit **~1 à 3 centimes par DAU et par mois.**
- En auto-hébergé, un serveur dédié de 40 à 80 €/mois devrait encaisser plusieurs milliers de joueurs simultanés en tour par tour, vu les débits annoncés. Ce n'est pas un chiffre mesuré : **c'est à valider par un test de charge avec bots** (étape 4 ci-dessus).
- Le CDN des assets statiques (sprites, musique) reste quasi gratuit sur Cloudflare.
- **Conclusion** : l'infra n'est pas le risque, le coût par joueur est négligeable. Le risque est la production de contenu et la rétention.

### 8. Conséquences pour le pipeline d'assets générés

Le choix du moteur conditionne la façon dont les assets générés par IA (MCP fal) sont consommés :
- **Format pivot** : atlas PNG + JSON (TexturePacker ou équivalent CLI) et maps Tiled en `.tmj` (JSON). Phaser et Pixi les lisent nativement, Godot aussi via import. Tout reste du texte et des PNG, que les agents savent produire, packer et vérifier.
- **Cohérence isométrique** [ESTIMATION] : deux voies.
  - (a) Génération 2D directe avec références de style (fal), détourage, puis normalisation d'angle et d'échelle par script.
  - (b) **Génération 3D** (modèles image→3D), puis **rendu headless dans Blender** à angle isométrique fixe, en 4 ou 8 directions, avec la même lumière et les mêmes outlines. Avantages : angle exact, animations reproductibles, palette homogène. C'est la technique « 3D pré-rendue en sprites » des isométriques classiques, rendue automatisable par des scripts Python Blender.
- Ce sujet est approfondi dans les dossiers DA/IA. Le moteur recommandé ici est compatible avec les deux voies.

### 9. Évaluation des piliers : impact de l'architecture recommandée

Note /10 de la contribution de la stack recommandée (web TS + SpacetimeDB + librairie de règles partagée) à chaque pilier, comparée à une stack Godot C# + SpacetimeDB ([ESTIMATION]).

| Pilier | Stack reco | Godot C# | Ce qui tire vers le HAUT | Ce qui tire vers le BAS |
|---|---|---|---|---|
| Direction artistique & graphismes | 7 | 8 | Pixi/Phaser en WebGPU/WebGL, shaders, filtres, lumières 2D | Moins d'effets 3D clé en main que Godot |
| Level design & monde | 8 | 8 | Maps Tiled en JSON générables par agents, outils maison | Pas d'éditeur de niveaux intégré (à outiller) |
| Conception / game design global | 9 | 8 | Itération ultra rapide, feature flags | — |
| Mécaniques cœur (combat, boucle) | 10 | 9 | Librairie de règles déterministe et testée | — |
| Équilibrage | 10 | 9 | Millions de combats simulés en CI | Risque d'optimiser la métrique et pas le fun |
| Contenu (volume, rythme des MAJ) | 9 | 8 | Contenu data-driven en JSON, publication à chaud | Goulot : production d'assets cohérents |
| Progression, endgame & rétention | 8 | 8 | Télémétrie native (tout est en tables) | Dépend du design, pas de la tech |
| Histoire & narration | 7 | 7 | Dialogues en données, DOM riche pour le texte | — |
| Univers, lore & identité | 7 | 7 | Neutre | Neutre |
| Réalisation technique & performance | 8 | 8 | Débit serveur élevé (vendeur), 2D légère | Variance des WebView, mobile web |
| Audio & musique | 7 | 8 | WebAudio suffisant | Déblocage audio mobile, moins de bus/effets que Godot |
| Économie & monétisation | 9 | 9 | Transactions atomiques anti-dup, HDV fiable | — |
| Social, communauté & guildes | 8 | 8 | Abonnements temps réel, chat en tables d'événements | Pas de features méta clé en main (contre Nakama) |
| Gestion live & communication | 9 | 9 | Hotfix de reducers sans déconnexion, kill switches | — |
| Onboarding & accessibilité | 10 | 5 | **Jouable en un clic dans le navigateur, sur tout appareil** | Godot C# : pas de web du tout |
| Business, timing & marketing | 9 | 6 | Lien partageable, démo web pour streamers, Steam via Electron | — |

### 10. Voix des développeurs et des joueurs (collecte très limitée)

Faute de recherche web, la collecte se limite aux retours publiés par les devs eux-mêmes.

- **Keone Somers (Elegon, dev solo d'un MMO), interview sur le blog SpacetimeDB** :
  - Il juge l'IA très puissante si elle est utilisée « tastefully », et met en garde contre l'usage en boîte noire. À ses débuts, il écrivait lui-même environ 90 % du code, un LLM l'aidant en appoint. Il utilise désormais des agents chaque jour.
  - Il crédite l'IA d'une forte accélération et dit qu'il n'aurait pas cru qu'un solo puisse tenir un tel projet il y a quelques années.
  - Il trouve Rust abordable malgré une syntaxe qu'il n'aime pas.
  - Le doublement de la taille du monde a provoqué des problèmes de temps de chargement.
  - Il doit vérifier côté serveur chaque mutation (portée, rate limit).
- Il fait tourner un playtest ouvert « 24/7 for anyone to hop in and play ».
  - Source : [spacetimedb.com](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers) [FAIT : propos rapportés par l'éditeur, donc potentiellement complaisants].
- **Auteur du billet Claude Code + SpacetimeDB** : le jeu « worked on the first try », et le multijoueur était « almost trivial ». Il retient trois leçons : partir d'un **template fonctionnel de la même stack**, itérer par petits prompts, et laisser le serveur faire autorité ([blog](https://spacetimedb.com/blog/building-with-claude-code)) [FAIT, source vendeur].
- **Joueurs de BitCraft (avis Steam)** : 70 % positifs sur 2 881 avis, 73 % sur les 30 derniers jours, des chiffres « Plutôt positifs » ([Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/)). Le contenu détaillé des avis (lag, déconnexions) n'a pas été lu. BitCraft a publié le 14 août 2026 un billet « Update on disconnections and server stability » ([billet](https://bitcraftonline.com/news/update-on-disconnections-and-server-stability)). Les causes identifiées : un timeout d'inactivité passé de 30 s à 5 min qui gardait des connexions mortes ouvertes, ~50 clients déconnectés simultanément par une erreur réseau d'origine inconnue, et surtout **un bug du module de jeu** qui ne suivait pas les connexions par joueur (la fermeture d'une vieille connexion déconnectait la session valide). SpacetimeDB n'est pas mis en cause. Leçon : la base ne protège pas des bugs de logique de session, il faut tester la reconnexion explicitement.
- **Communauté Godot** : la règle anti-agents non déclarés du `CONTRIBUTING.md` témoigne d'une méfiance envers les contributions automatisées [FAIT]. Ça n'affecte pas l'usage du moteur.

---

## Patterns transversaux

1. **« Tout est texte » bat « tout est éditeur »** : chaque format qu'un agent ne sait pas lire ni écrire de façon fiable devient un goulot humain. Or l'humain n'est pas artiste et doit rester orchestrateur.
2. **La vérification est le produit** : un projet agentique vaut ce que vaut sa boucle de tests. Le guide Claude Code le formule explicitement : sans check, l'humain devient la suite de tests ([FAIT]).
3. **Les éditeurs d'outils se mettent au service des agents** : skills Phaser, AGENTS.md de Three.js, skills et MCP de SpacetimeDB, plugin Claude Code de Unity, MCP Godot et Unity communautaires. En 2026, choisir une techno, c'est aussi choisir **sa documentation pour agents**.
4. **Le churn d'API est l'ennemi n°1 des agents** : Bevy en est le cas d'école, Phaser v3→v4 un cas atténué par la skill de migration.
5. **La base de données devient le serveur de jeu** (BitCraft, Elegon) : moins de code de plomberie, intégrité transactionnelle, hotfix à chaud. C'est le pattern le plus adapté à un solo.
6. **Le sharding par conception** : une base = un acteur mono-thread en RAM. Il faut découper par monde, serveur ou région dès le départ, comme BitCraft.
7. **L'accès web instantané redevient une norme culturelle** (Vibe Jam). Il rejoint la recette historique de Dofus (navigateur, gratuit d'accès).
8. **L'exploitation live passe par des interrupteurs** : feature flags, kill switches, publication sans déconnexion. Les solos qui durent les ont tous (Elegon s'inspire de BitCraft).
9. **Playtest permanent + bouton de feedback** : la boucle d'itération d'un solo, c'est la communauté.

---

## Leçons concrètes pour notre tactical MMORPG

### À faire
- **Monorepo TypeScript** (pnpm workspaces) :
  - `packages/rules` : moteur de combat et d'économie pur, déterministe, RNG à graine, 100 % testé.
  - `packages/content` : données JSON et YAML (sorts, classes, monstres, maps Tiled, quêtes) avec schémas Zod validés en CI.
  - `server` : module SpacetimeDB TS, adaptateur mince autour de `rules`.
  - `client` : Phaser 4 (ou PixiJS v8) pour la scène isométrique, UI en DOM (React ou Solid), bindings générés.
  - `bots` : clients headless pour tests de charge et playtests automatiques.
  - `sim` : simulateur d'équilibrage.
  - `tools` : pipeline d'assets (fal, détourage, atlas, rendu Blender headless).
- **Installer d'emblée les skills et MCP officiels** : skills Phaser, skills et MCP SpacetimeDB. Écrire un `CLAUDE.md` court avec les commandes exactes de test, typecheck et lancement.
- **Commencer par un template qui marche de la même stack**, comme dans le billet Claude Code + SpacetimeDB, puis itérer par petits prompts.
- **Le web d'abord** : une URL, aucun téléchargement, un compte invité, le premier combat en moins de 60 secondes. Ensuite Electron pour Steam, puis Capacitor ou Tauri pour le mobile.
- **Sharder par serveur de jeu dès la v0** : une base par monde, plus une base « compte/global ». Vérifier d'abord avec Clockwork Labs que plusieurs bases sur une même instance auto-hébergée restent dans l'Additional Use Grant de la BSL, sinon budgéter Maincloud.
- **Exposer la télémétrie en tables** : taux de victoire, abandons de quêtes, courbes d'XP. Un agent « analyste » lit et propose des patchs.
- **Kill switches, feature flags, publication sans déconnexion** dès le premier playtest.
- **Playtest public en continu** avec bouton de feedback en jeu (méthode Elegon).
- **Un test de charge avec 1 000 bots** avant toute ouverture publique.

### À éviter
- Bevy (churn), Unreal (poids, binaire, pas de web), Unity (éditeur-centré, terrain d'Ankama).
- **Godot C#** si le web compte (pas d'export web).
- Écrire un moteur de rendu from scratch.
- Laisser la logique de jeu « fondre » dans les reducers SpacetimeDB : on perdrait la portabilité et la simulation.
- Postgres + serveur Node maison pour l'économie sans verrouillage transactionnel rigoureux (dup d'objets).
- Le temps réel en combat : on perdrait l'avantage netcode du tour par tour.
- Les décisions d'infra « pour 100 000 joueurs » avant d'en avoir 100.

### Idées à voler
- **Brouillard de guerre par vues serveur** (Elegon) : le client ne reçoit que ce qu'il voit. Ça coupe court aux outils de triche et de cartographie.
- **Chat en tables d'événements, jamais stocké** (Elegon) : coût et RGPD réduits.
- **Ouvrir le code serveur et client** pour la communauté et le modding, comme BitCraft. Côté SpacetimeDB, l'éditeur imagine aussi des mods joueurs, par exemple une logique d'admission de guilde écrite par les joueurs ([BitCraft](https://bitcraftonline.com/news/spacetimedb-and-bitcraft)).
- **Replays partageables par lien** (graine + commandes) : du contenu viral pour X et YouTube, et un outil de modération.
- **Spectateur web de combats PvP** sans installation : levier e-sport et streaming.
- **Simulateur d'équilibrage public** : publier les taux de victoire simulés à chaque patch. Une transparence que la communauté Dofus/Wakfu réclame (à recouper avec les dossiers 01-ankama).

---

## Zones d'ombre

- **Aucune recherche web n'a pu être exécutée** : quota partagé de la session épuisé. Il n'y a donc **aucun avis collecté sur X, YouTube, forums JV.com ou forum Ankama** pour ce dossier technique, et aucun retour d'expérience indépendant de devs utilisant Claude Code sur Godot, Phaser ou Bevy. À relancer en priorité.
- Les **chiffres de performance de SpacetimeDB sont des chiffres vendeur**, sans audit Jepsen. Aucun benchmark indépendant n'a été trouvé.
- ~~Moteur client de BitCraft~~ : résolu lors de la vérification (Unity, client open source le 04/12/2026).
- **Portée exacte de la licence BSL « une seule instance en production »** : peut-on y loger plusieurs bases (une par monde) ? Un déploiement EU + US compte-t-il pour deux instances ? À clarifier par écrit avec Clockwork Labs avant tout choix définitif.
- **Contenu de SpacetimeDB 2.0** (mars 2026) et livraison effective du stockage sur disque (prévue le 31/10/2026) non vérifiés.
- L'**existence d'un SDK GDScript pour SpacetimeDB** (communautaire ou officiel) n'est pas vérifiée.
- Les **résultats Rust et C# et le mode « With Guidelines »** du benchmark LLM de SpacetimeDB n'ont pas été lus.
- Les **prix réels Railway et Fly** et la consommation réelle de reducers par joueur sont inconnus. L'estimation de coût par DAU est à valider par mesure.
- Pas de données sur la **qualité réelle du GDScript généré par Claude** (confusion Godot 3/4) : plainte connue mais non sourcée ici.
- Pas de vérification du **statut IA et MCP d'Unreal** en 2026.
- Les **revenus et l'audience des jeux « vibe-coded »** (ex. le simulateur de vol de levelsio en 2025, souvent cité pour ses revenus publicitaires) sont **non vérifiés** dans cette session.
- Les gagnants et le nombre d'entrées de la Vibe Jam 2026 n'étaient pas affichés sur la page consultée.
- Le comportement de **Tauri 2 en WebGL/WebGPU sur macOS et Linux (WebKit)** pour un jeu n'a pas été testé.
- La part des moteurs sur Steam (SteamDB tech) n'a pas pu être lue (403).

---

## Sources

- https://code.claude.com/docs/en/best-practices
- https://github.com/clockworklabs/SpacetimeDB
- https://spacetimedb.com/docs
- https://spacetimedb.com/pricing
- https://spacetimedb.com/blog
- https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers
- https://spacetimedb.com/blog/building-with-claude-code
- https://spacetimedb.com/blog/how-does-spacetime-scale
- https://spacetimedb.com/blog/okay-but-does-it-need-to-scale
- https://spacetimedb.com/blog/benchmarking
- https://spacetimedb.com/blog/misconceptions-about-spacetime
- https://spacetimedb.com/llm-benchmarks
- https://github.com/clockworklabs/BitCraftPublic
- https://bitcraftonline.com/
- https://bitcraftonline.com/news
- https://bitcraftonline.com/news/spacetimedb-and-bitcraft
- https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow
- https://bitcraftonline.com/news/update-on-disconnections-and-server-stability
- https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt
- https://store.steampowered.com/app/3454650/BitCraft_Online/
- https://steamcharts.com/app/3454650
- https://store.steampowered.com/search/?term=Elegon
- https://github.com/Coding-Solo/godot-mcp
- https://github.com/godotengine/godot
- https://raw.githubusercontent.com/godotengine/godot/master/CONTRIBUTING.md
- https://godotengine.org/blog/
- https://godotengine.org/releases/4.6/
- https://godotengine.org/releases/4.7/
- https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html
- https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
- https://github.com/bitwes/Gut
- https://github.com/bevyengine/bevy
- https://bevy.org/news/
- https://bevy.org/news/bevy-0-20/
- https://github.com/phaserjs/phaser
- https://github.com/phaserjs/phaser/tree/master/skills
- https://github.com/pixijs/pixijs
- https://github.com/mrdoob/three.js
- https://github.com/BabylonJS/Babylon.js
- https://unity.com/products/ai
- https://github.com/CoplayDev/unity-mcp
- https://github.com/colyseus/colyseus
- https://colyseus.io/pricing/
- https://github.com/heroiclabs/nakama
- https://heroiclabs.com/pricing/
- https://v2.tauri.app/
- https://www.hetzner.com/cloud/
- https://vibejam.com/
- https://fr.wikipedia.org/wiki/Dofus
- https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)

---

## Vérification (2026-12-03)

Fact-check adversarial réalisé par relecture des sources primaires (WebFetch ; le quota WebSearch de la session était épuisé, donc pas de recherche indépendante hors des URL déjà connues ou liées depuis elles). Aucune source Reddit ou ResetEra n'était présente.

**Confirmé tel quel**
1. SteamCharts BitCraft : pic historique 4 382 (juin 2025), 2 280 en novembre 2026, ~394 de moyenne en octobre 2026.
2. Steam BitCraft : 70 % positifs sur 2 881 avis (anglais), 73 % sur 379 avis récents ; accès anticipé le 21/06/2025, 1.0 le 13/11/2026.
3. Benchmark LLM SpacetimeDB (TypeScript, sans guidelines) : GPT-6.2 Astra 92,4 %, Claude Fable 5.2 90,8 %, Claude Opus 5.5 87,6 %, Claude Sonnet 5.5 73,7 %.
4. Phaser : 32 skills vérifiées contre Phaser 4.3.0, dont `v3-to-v4-migration`.
5. Elegon : 198 tables, 46 vues, client Godot C#, serveur Rust, billet du 24/11/2026, citation sur le chat éphémère exacte.
6. Bevy : 0.16 (24/04/2025) → 0.20 (08/10/2026), cadence ~3 mois, pas d'éditeur, `.bsn` et inspecteur distant « à venir ».
7. Godot 4 : C# non exportable sur le web, WebGL 2 / Compatibility uniquement, problèmes Safari, gzip ~÷4.
8. Unity : plugin officiel gratuit pour Claude Code, Codex et Grok (skills, CLI, MCP first-party, Unity 6+) ; assistant à 10 $/mois en Personal après essai.
9. Benchmark SpacetimeDB : 279 025 / 303 920 TPS contre 10 730 / 2 773 pour Bun + Postgres, sur 14900K ; pas de Jepsen, pipelining asymétrique.
10. Dates : Dofus 3.0 le 03/12/2024 ; annonce du portage Unity fin 2019, projet « Dofus Unity » abandonné en 2021 ; Wakfu le 29/02/2012 à 6 €/mois, F2P fin 2014 à 2016 ; SpacetimeDB 1.0 le 04/03/2025 ; support Unreal le 23/09/2025 ; nouvelle tarification le 16/12/2025 ; billet Claude Code le 21/01/2026 ; code serveur BitCraft publié le 27/01/2026 (Apache-2.0).
11. Tarifs Colyseus Cloud (15 $/mois par localisation, pas de palier gratuit), Hetzner (5,49 € / 36,99 € HT), Tauri (« as small as 600 KB »), étoiles GitHub (Godot 121,4 k, Bevy 50,2 k, SpacetimeDB 25,6 k, unity-mcp 16,4 k).
12. Godot `CONTRIBUTING.md` : obligation pour un agent IA de se déclarer (🤖 en tête de titre), sous peine de bannissement.

**Corrigé**
- **Citation de Keone Somers déformée** : il n'écrivait pas « 90 % du code avec l'aide d'un LLM » ; il écrivait lui-même ~90 % du code, le LLM n'aidant qu'en appoint. Corrigé au §10.
- **Licence SpacetimeDB incomplète** : l'Additional Use Grant limite l'usage gratuit à **une seule instance SpacetimeDB en production** (Change Date 2031-11-25). Ajouté au TL;DR, au §3.1, aux risques et aux recommandations, car cela touche directement le plan de sharding.
- **Moteur client de BitCraft** : Unity, confirmé par l'annonce d'ouverture du client (04/12/2026), qui précise aussi les licences (Apache-2.0 + licence communautaire pour les assets) et l'interdiction des serveurs privés.
- **Export web Godot** : SharedArrayBuffer n'est requis que pour l'export avec threads ; le mono-thread est le défaut.
- **Vibe Jam** : prix « 50 000 $+ » (et non 50 000 $), dates exactes, organisateur levelsio, Cursor sponsor principal.
- **Elegon** : accès anticipé visé « mid to early 2027 » (et non « mi-2027 ») ; « n'importe quel token OIDC » ramené à « Steam ou Discord » ; durée « un peu plus d'un an ».
- **Tarifs Maincloud** : précisé que la facturation se fait en crédits TeV et que les « appels » sont une équivalence ; ajouté le détail du plan Team. L'estimation de coût par DAU du §7 reste une [ESTIMATION] qui dépend du coût énergétique réel des reducers.
- **Date de Godot 4.6** : non affichée sur la page de release, marquée « date exacte non vérifiée ».

**Ajouté (données manquantes trouvées en vérifiant)**
- La courbe complète de BitCraft, avec le rebond à 2 820 en mars 2026 après le wipe « A New World », supérieur au pic de la 1.0. Le jeu est payant (15,79 €).
- L'annonce de SpacetimeDB 2.0 (mars 2026) et le fait que les chiffres du benchmark viennent de la version Standalone mono-nœud.
- Le post-mortem BitCraft du 14/08/2026 sur les déconnexions : la cause principale était un bug de gestion des connexions dans le module de jeu, pas SpacetimeDB.

**Toujours non vérifié** : la date exacte de Godot 4.6, le contenu de SpacetimeDB 2.0, la livraison effective du stockage sur disque, ce que recouvre « instance » dans la BSL, la qualité du GDScript généré par Claude, et tous les avis de joueurs et de devs sur X, YouTube et les forums (aucune recherche web possible).

