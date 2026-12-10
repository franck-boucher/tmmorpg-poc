# Génération d'assets par IA : état de l'art fin 2026 (pour un tactical MMORPG solo + agents)

> **Périmètre** : images 2D (raster, vectoriel, pixel art), cohérence de style (LoRA, références), sprites et animations (outils dédiés, pipeline vidéo vers frames), tuiles isométriques et textures, 3D (image/texte vers 3D, auto-rig, motion), rendu 3D vers sprites 2D, Gaussian splats, audio (SFX, musique), voix. Inclut la perception des joueurs vis-à-vis des assets IA, qui conditionne le choix technique.
> **Période couverte** : 2023 à décembre 2026 (l'accent est mis sur 2025-2026).
> **Méthode** : inventaire live du catalogue fal.ai via le MCP fal (`search_models`, `browse_models`, `get_pricing`, `estimate_cost`, `read_guidance` ; **aucune génération payante lancée**), lecture directe des pages produit (PixelLab, Retro Diffusion, Meshy, Scenario, ElevenLabs, Suno, World Labs), des dépôts GitHub (TRELLIS.2, Hunyuan3D-2.1, UniRig, HY-Motion), des pages Steam (encarts « AI Generated Content Disclosure » et résumés d'avis utilisateurs), de l'analyse Totally Human sur les jeux Steam qui déclarent de l'IA, de Wikipedia (pour les faits, avec renvoi aux sources primaires) et du post-mortem Dead Cells sur Game Developer.
> **Limite importante** : le quota de recherche web de la session (200 requêtes, partagé entre tous les agents de l'étude) était **épuisé** au début de cette mission. Les recherches ouvertes (forums, X, YouTube) n'ont donc pas été possibles. J'ai travaillé par lecture directe d'URL connues. La partie « voix des joueurs » est par conséquent plus mince que demandé. Les trous sont listés dans les Zones d'ombre.
> **Date** : 3 décembre 2026.

---

## TL;DR

- **Fin 2026, un seul agent peut produire la totalité des assets d'un jeu 2D/2.5D**, via une seule API (fal.ai) plus 2 ou 3 outils spécialisés. Ordres de prix catalogue (FAIT, `get_pricing`/`estimate_cost` fal) : image 1K Nano Banana 2.1 ≈ 0,047 $, Z-Image Turbo 0,005 $/MP, mesh 3D 0,02 à 0,80 $, auto-rig 0,40 $, SFX ElevenLabs 0,002 $/s, piste musicale MiniMax 0,15 $, TTS 0,045 à 0,10 $ pour 1 000 caractères. **Le coût n'est plus le facteur limitant. La cohérence de style l'est.**
- **Le vrai problème, c'est la cohérence entre des milliers d'assets** : mêmes proportions, même palette, mêmes directions de caméra, même trait. Les leviers mûrs sont les modèles d'édition multi-références (Nano Banana 2.1 jusqu'à 14 références, Seedream 5.5 et FLUX 3 Edit jusqu'à 10), les LoRA de style entraînables sur fal (Z-Image trainer ≈ 0,00226 $/step), les styles Recraft (ID de style réutilisable, sortie SVG) et Retro Diffusion « My Styles ».
- **Le pixel art est le domaine le plus outillé pour les agents** : **PixelLab** expose un serveur MCP pour Claude Code (personnage en 4 ou 8 directions, animation, tileset Wang, tuile isométrique), **Retro Diffusion** a une API REST et un MCP (animations de 4 à 16 frames à partir de 0,10 $, tuiles à partir de 0,06 $, vraie grille de pixels).
- **L'animation 2D générée reste le maillon faible.** Les sprite sheets générées directement par un modèle d'image (recette officielle fal-gamedev : grille 2×2 de 4 frames) ou par la vidéo (Kling, Veo, Wan, puis extraction des frames) produisent des incohérences de silhouette d'une frame à l'autre. HY-Motion déclare lui-même ne pas gérer les boucles in-place.
- **Pour un tactical MMO isométrique, le pipeline le plus robuste avec des agents est le « 3D vers sprites »** : mesh généré (Tripo, Hunyuan, Meshy T2.5, TRELLIS.2), auto-rig, animations réutilisables, rendu orthographique scripté dans Blender en 4 ou 8 directions, shader toon et quantification de palette. C'est la méthode de Dead Cells (un seul artiste pendant environ un an avant l'arrivée d'un second, réutilisation des animations et des assets, armures attachées au modèle 3D). Elle résout la cohérence multi-directions et l'**apparence d'équipement visible**, deux points centraux dans l'ADN Dofus.
- **Le vectoriel (SVG) est un pari singulier et cohérent avec l'héritage Flash d'Ankama.** Recraft V4.1 text-to-vector coûte 0,08 $, les styles vectoriels Recraft 0,05 $, la vectorisation 0,005 à 0,04 $. Un SVG se manipule par du code (recoloration, découpage en pièces, animation cut-out), ce qui convient bien aux agents. La qualité des tracés pour de l'animation n'est pas vérifiée (à prototyper).
- **Les Gaussian splats ne sont pas adaptés au cœur de jeu** (artefacts de « popping », mémoire élevée, éclairage figé). Ils peuvent servir aux fonds et aux cinématiques. World Labs Atlas convertit déjà des splats en mesh.
- **Audio** : la génération de SFX est réglée (ElevenLabs SFX v3 sait boucler, Mirelo pour des ambiances jusqu'à 600 s). La musique est bonne mais **juridiquement mouvante** : Suno fait face à des procès UMG/Sony et à la GEMA, et limite les téléchargements à 20 par mois en Pro depuis septembre 2026. Privilégier des modèles entraînés sur données licenciées (Stable Audio 3, Sonilo).
- **Perception des joueurs** (FAIT) : 85 % des joueurs ont une attitude en dessous de neutre envers la gen AI (Quantic Foundry 2025). Pourtant, au moins 10 258 jeux Steam déclarent de l'IA (≈ 8 % du catalogue) pour environ 660 M$ de revenus estimés, et ARC Raiders (voix TTS critiquées) cumule 81 % d'avis positifs sur 206 939 et 14 M de ventes. **Lecture de l'auteur (OPINION) : le marché punit la « slop » visible et le cynisme AAA, pas l'outil en soi.**
- **Risques juridiques à trancher dès maintenant** : la licence open-weights de Hunyuan3D **exclut l'UE, le Royaume-Uni et la Corée du Sud** (problème pour un dev français). Le tier gratuit de Meshy est en CC BY 4.0. Selon l'US Copyright Office (rapport Part 2 du 29 janvier 2025), une sortie générée n'est protégeable que si un humain y apporte assez d'expression créative (œuvre humaine reconnaissable, sélection/arrangement, modifications) ; « the mere provision of prompts » ne suffit pas (https://www.copyright.gov/newsnet/2025/1060.html) : nos assets seront copiables, donc **la défense est la marque, le code et la direction artistique, pas l'asset**.
- **Recommandation technique** : une DA « stylisée à contraintes fortes » (palette verrouillée, contours épais, faible détail) qui masque les défauts typiques de l'IA, avec des personnages et monstres en 3D générée puis rendue en sprites, des décors 2D en tuiles via LoRA de style, et l'UI et les icônes en vectoriel stylé. On le revendique comme un jeu « AI-native » assumé, avec une déclaration Steam honnête.

---

## Chronologie & chiffres clés

| Date | Événement / chiffre | Type | Source |
|---|---|---|---|
| Juillet 2023 | Publication du 3D Gaussian Splatting (Kerbl et al., ACM ToG) | FAIT | https://en.wikipedia.org/wiki/Gaussian_splatting |
| 10 janv. 2024 | Valve autorise l'IA sur Steam avec déclaration obligatoire (contenu « pre-generated » ou « live-generated ») | FAIT | https://www.theverge.com/2024/1/10/24032678/valve-steam-generative-ai-rules-disclosure-pre-generated-live-illegal-content-copyright (cité par Wikipedia) |
| Mi-2024 | ≈ 1 000 jeux Steam déclarent de la gen AI (≈ 1,1 % du catalogue) | FAIT (estimation tierce) | https://www.totallyhuman.io/blog/the-surprising-new-number-of-genai-games-on-steam |
| Juillet 2024 à juillet 2025 | Grève SAG-AFTRA du jeu vidéo, conclue par un accord encadrant l'IA vocale | FAIT | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| 3 déc. 2024 | Dofus 3.0 passe sous Unity : « la direction artistique des menus et des personnages a été entièrement refaite » | FAIT | https://fr.wikipedia.org/wiki/Dofus |
| 29 janv. 2025 | US Copyright Office, rapport Part 2 (copyrightability des sorties IA) | FAIT | https://www.copyright.gov/ai/ |
| 2025 | GDC State of the Industry : 52 % des 3 000 devs travaillent dans une boîte qui utilise la gen AI ; sentiment négatif à 30 % (18 % l'année précédente) | FAIT | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| Juin 2025 | Hunyuan3D-2.1 (Tencent) : shape 3,3B + paint PBR 2B, ≈ 29 Go de VRAM | FAIT | https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1 |
| 2025 | UniRig (SIGGRAPH 2025, Tsinghua/Tripo), auto-rig open source MIT | FAIT | https://github.com/VAST-AI-Research/UniRig |
| Juillet 2025 | 7 818 jeux Steam déclarent de l'IA (7 %), « un peu moins de 20 % » des sorties 2025 | FAIT (estimation tierce) | https://www.totallyhuman.io/blog/the-surprising-new-number-of-genai-games-on-steam |
| 30 oct. 2025 | ARC Raiders sort ; voix NPC en TTS critiquées ; 4 M ventes au 11 nov., 14 M en fév. 2026 | FAIT | https://en.wikipedia.org/wiki/Arc_Raiders |
| 6 nov. 2025 | 10 258 jeux Steam déclarent de l'IA (8 %), ≈ 660 M$ de revenus bruts estimés ; 45 titres au-dessus de 1 M$ | FAIT (méthode Boxleiter) | https://www.totallyhuman.io/blog/games-with-ai-disclosures-have-grossed-an-estimated-660m-on-steam |
| 14 nov. 2025 | CoD Black Ops 7 : polémique sur des calling cards IA « style Ghibli », user score Metacritic tombé à 1,5 | FAIT | https://en.wikipedia.org/wiki/Call_of_Duty:_Black_Ops_7 |
| Nov. 2025 | Suno conclut un accord avec Warner Music Group | FAIT | https://en.wikipedia.org/wiki/Suno_AI |
| 18-20 déc. 2025 | Expedition 33 gagne puis perd 2 Indie Game Awards (Indie Game of the Year, Indie Debut) : une texture placeholder générée par IA (coupures de journaux sur un lampadaire) était **présente au lancement** (avril 2025), puis remplacée par patch ; les organisateurs ont jugé que sa présence initiale suffisait | FAIT (corrigé) | https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33 |
| Déc. 2025 | TRELLIS.2 (Microsoft, 4B, MIT) : GLB PBR, ≈ 3 s à 512³ et ≈ 60 s à 1536³ sur H100 | FAIT | https://github.com/microsoft/TRELLIS.2 |
| Mars 2026 | Embark (ARC Raiders) réenregistre des lignes IA avec des acteurs humains à cause d'un « écart de qualité » | FAIT | https://en.wikipedia.org/wiki/Arc_Raiders |
| Mars 2026 | NVIDIA DLSS 5 : beaucoup de joueurs parlent de « AI slop » | FAIT | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| Mi-2026 | Apparition de clones de jeux indés « vibe-codés » | FAIT | idem |
| 3 sept. 2026 | Suno limite les téléchargements (20/mois en Pro, 60 en Premier) ; nouveau procès UMG/Sony le 18 sept. | FAIT | https://en.wikipedia.org/wiki/Suno_AI |
| Oct. 2026 | Claude (Anthropic) parvient à décompiler des jeux existants ; Anthropic ajoute fin octobre des garde-fous contre la copie de jeux existants (Game Developer, 30 oct. 2026, cité par Wikipedia ; source primaire non lue) | FAIT (non vérifié en source primaire) | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| 20 oct. 2026 | Le studio de Moonlighter annule une démo par peur du clonage (PC Gamer). Le lien explicite avec l'IA n'apparaît pas dans l'extrait lu (non vérifié) | FAIT (partiel) | https://www.pcgamer.com/gaming-industry/if-you-cant-show-your-game-to-the-world-without-fearing-itll-be-cloned-somethings-broken-says-moonlighter-studio-on-its-canceled-demo/ |
| 11 nov. 2026 | Big Walk (House House) review-bombé : du code IA (0,1 % du total) a servi à corriger un problème de bibliothèque Unity tierce ; non déclaré sur Steam mais déclaré à l'IGF | FAIT (via Wikipedia, article Ars Technica non lu) | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| 13 nov. 2026 | « Nouveau rapport » (Eurogamer ; Wikipedia l'attribue à un sondage GDC 2026 de 2 300 devs) : 40 % des devs utilisent la gen AI, et davantage la jugent nuisible | FAIT (non vérifié en source primaire) | https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| Déc. 2026 | itch.io : ≈ 5 635 jeux sous le tag « AI Assisted » (l'URL tag-ai-generated y redirige ; compteur fluctuant) | FAIT | https://itch.io/games/tag-ai-generated |

---

## Analyse détaillée

### 1. Images 2D raster : les modèles disponibles sur fal (décembre 2026)

**Contexte & chiffres (FAIT, catalogue fal live et `get_pricing`)**

| Modèle (endpoint fal) | Usage recommandé par fal / description | Prix catalogue |
|---|---|---|
| `google/nano-banana-2.1` | Choix par défaut de fal en text-to-image, « consistent people or products », 1K à 4K, **jusqu'à 14 références** | ≈ 0,047 $ par image 1K (`estimate_cost`, tokens) |
| `google/nano-banana-2.1/edit` | Édition par défaut, sémantique et par région | tarif au token, du même ordre |
| `fal-ai/nano-banana-pro` (+ `/edit`) | Design complexe ; utilisé par la recette officielle **fal-gamedev** pour les persos et sprite sheets | 0,15 $/image |
| `openai/gpt-image-2` (+ 2.5/2.6 Flare/Sunburst) | Typographie dense, détail fin ; Sunburst Edit annoncé « sans dérive » sur de nombreux tours | ≈ 0,21 $ en square_hd qualité high (`estimate_cost`) ; option `quality=low` moins chère |
| `blackforestlabs/flux-3/text-to-image` | FLUX 3, 2K/4K natif, contrôle de layout | 0,048 $/image |
| `blackforestlabs/flux-3/klein/*` | Petit FLUX 3 avec contrôle par bounding box ; existe en édition | 0,009 $/MP |
| `fal-ai/flux-2`, `flux-2-pro`, `flux-2/klein/4b-9b` | Génération et édition FLUX 2 | 0,012 $/MP (dev), 0,03 $/MP (pro) |
| `fal-ai/flux/schnell` | Brouillons en 1 à 4 steps | 0,003 $/MP |
| `fal-ai/z-image/turbo` (+ `/lora`, `/tiling`, `/controlnet`, `/inpaint`) | 6B, 1 à 8 steps, **mode tiling** (tuiles sans couture) et **ControlNet** avec LoRA | 0,005 $/MP ; 0,0085 $/MP avec LoRA ; tiling 0,02 $/MP ; tiling+LoRA 0,025 $/MP |
| `bytedance/seedream/v5.5/text-to-image` (+ `/edit`) | **PNG transparent natif**, édition avec jusqu'à 10 références | 0,03 $/unité |
| `fal-ai/recraft/v4.1/text-to-image` | Orienté design et cohérence de marque | 0,035 $/image |
| `ideogram/v4.6` | Typographie et illustration, fonds transparents | tarif « unit » (0,001 $/unité, unité non précisée) |
| `krea/v3/text-to-image`, `xai/grok-imagine-image/v2.0`, `meta/muse-image`, `alibaba/qwen-image-3`, `microsoft/mai-image-2.7` | Alternatives généralistes | non relevé |

**Utilitaires indispensables (FAIT)** :
- Détourage : `fal-ai/bria/background/remove` (RMBG 2.0, 0,018 $), `bria/rmbg-3` (0,018 $), `fal-ai/birefnet/v2` (0,000575 $ par seconde de calcul), segmentation `fal-ai/sam-3/image` (0,005 $).
- Upscale : `fal-ai/seedvr/upscale/image` (0,001 $/MP), Topaz, Recraft Crisp.
- Outpainting, effacement : Bria Expand, Bria Eraser.

**Ce qui tire vers le HAUT**
- L'édition multi-références est mûre. On peut fournir « fiche de personnage + planche de palette + exemple de monstre déjà validé » et obtenir un nouvel asset dans la même famille visuelle. C'est la base de la recette officielle fal-gamedev : on génère d'abord l'attaque vers le bas, puis on la passe en seconde référence pour les attaques vers le haut et de côté, afin de garder le même style (FAIT : skill `fal-gamedev` v1, publiée le 2 juillet 2026, lue via `read_guidance`).
- Le coût marginal est quasi nul pour les brouillons : 1 000 images Z-Image Turbo à 1 MP coûtent ≈ 5 $.
- La transparence native (Seedream 5.5, GPT Image Flare, Ideogram 4.6) évite une passe de détourage.

**Ce qui tire vers le BAS**
- Les modèles généralistes dérivent sur les détails : nombre de doigts, accessoires, symétrie. L'œil des joueurs repère aujourd'hui très vite la « signature IA » (rendu lisse et brillant, éclairage générique, détails décoratifs sans logique). Voir la section Perception (OPINION MAJORITAIRE chez les joueurs selon les sondages cités, pas mesurée directement ici).
- La résolution et l'échelle ne sont pas contrôlées au pixel près. Un sprite de 64 px demandé à un modèle 1K est un dessin redimensionné, pas un vrai sprite.
- Prix au token pour Nano Banana et GPT Image : il faut passer par `estimate_cost` pour connaître le coût réel (le `get_pricing` affiche « 1 $/unit », ce qui est trompeur).

### 2. Cohérence de style : LoRA, styles et références

**FAIT (catalogue fal, catégorie `training`)** :
| Trainer | Prix catalogue | Remarque |
|---|---|---|
| `fal-ai/z-image-trainer` | 0,00226 $/step | 1 000 steps ≈ 2,26 $ (calcul) ; inférence via `z-image/turbo/lora`, `tiling/lora`, `controlnet/lora` |
| `fal-ai/flux-lora-fast-training` | 0,02 $/step (affiché) | à vérifier avec `estimate_cost` avant lancement (estimation non disponible pour cet endpoint) |
| `fal-ai/flux-2-trainer-v2` (+ `/edit`) | 0,0064 $/unité | existe aussi en LoRA d'**édition** entraînée sur des paires avant/après |
| `blackforestlabs/flux-3/klein/base/trainer` (+ `/edit`) | 0,0043 $/unité | LoRA FLUX 3 Klein ; la version edit accepte jusqu'à 10 images d'entrée par paire |
| `krea/v3/trainer` (+ `/edit`) | 0,004 $/unité | |
| `ideogram/v4/tiling/lora` | 0,045 $/image | motifs répétables guidés par un LoRA |
| `recraft/v4/style/text-to-vector` (+ pro) | 0,05 $ / 0,12 $ | **style persistant via un style ID ou des images de référence**, sortie SVG |
| Retro Diffusion « My Styles » | prix RD Pro (0,18 $/image) | style pixel art entraîné sur nos images (https://www.retrodiffusion.ai/) |
| Scenario (hors fal) | 10 à 50 $/mois (annuel) | entraînement de style, rig 3D, plugin Blender ; clients cités : Ubisoft (10 000+ personnages pour *Captain Laserhawk*), InnoGames (https://www.scenario.com/) |

**Le pattern qui marche pour un agent** (synthèse, OPINION de l'auteur fondée sur les capacités documentées) :
1. Produire à la main (avec l'utilisateur) une **bible visuelle** de 20 à 40 images validées : palette, 5 personnages, 5 monstres, 5 tuiles, 5 icônes.
2. Entraîner un LoRA de style par famille d'assets (persos, décor, icônes) sur ces images. Le LoRA d'**édition** FLUX 2/3 permet d'apprendre une transformation, par exemple « croquis ou rendu 3D vers notre style ».
3. Générer en masse avec LoRA + 2 ou 3 références, puis appliquer un **post-traitement déterministe par code** : quantification sur la palette verrouillée, contour, ombre portée normalisée, recadrage sur une baseline commune. C'est ce code qui garantit l'homogénéité, pas le modèle.
4. Faire passer un contrôle qualité automatique : vision LLM, vérification de palette, histogramme, taille de la silhouette, comparaison d'embedding au corpus de référence.

### 3. Vectoriel / SVG : l'option « héritage Flash »

**Contexte** : Dofus 1 et 2 tournaient sous Flash, et Dofus 3 est passé sous Unity en décembre 2024 (FAIT, https://en.wikipedia.org/wiki/Dofus). Wikipedia décrit Wakfu comme un jeu Java/OpenGL en « 3D isométrique » avec Flash parmi les technologies (FAIT, https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)). Je n'ai pas pu vérifier en source primaire le détail du pipeline d'Ankama (animations vectorielles Flash puis export). C'est une connaissance communautaire répandue, à confirmer.

**Modèles vectoriels disponibles sur fal (FAIT)** :
- `fal-ai/recraft/v4.1/text-to-vector` (0,08 $) et `/pro/text-to-vector` (0,30 $) : SVG éditables « avec calques structurés ».
- `recraft/v4/style/text-to-vector` (0,05 $) et `/style/pro` (0,12 $) : style cohérent via style ID ou références.
- `ideogram/vector/text-to-vector` et `/image-to-vector` : modes « default » (fin) et « simple » (moins de formes).
- Vectorisation : `recraft/vectorize/pro` (0,04 $), `fal-ai/recraft/vectorize`, `fal-ai/image2svg` (0,005 $).

**Pourquoi c'est intéressant pour nous** (OPINION de l'auteur) :
- Un SVG est du **texte** : un agent peut le lire, recolorer des pièces (variantes de classe, de faction, de rareté), séparer tête, torse et bras en groupes, puis animer en cut-out (squelette 2D, à la Spine) **entièrement par code**. C'est la seule voie où l'agent garde le contrôle total après la génération.
- Le rendu est net à tout zoom, léger en réseau (MMO navigateur ou mobile) et fidèle à l'esthétique « dessin animé en aplats » qui a fait l'identité de Dofus et Wakfu.

**Limites (non vérifiées, à prototyper)** : les SVG générés par IA ont la réputation (OPINION, non sourcée ici) de produire des centaines de chemins fragmentés, sans pièces articulées propres. Le découpage en membres animables demande probablement une étape « régénérer pièce par pièce » plutôt que « découper un tout ». **Premier prototype à faire** : 1 personnage SVG en 5 pièces, animé en idle et en attaque par code.

### 4. Pixel art, sprites et tuiles : outils spécialisés

**PixelLab** (FAIT, https://www.pixellab.ai/ et https://github.com/pixellab-code/pixellab-mcp) :
- Personnages, objets, scènes et UI en pixel art ; vues en **4 et 8 directions**, isométrique compris ; animations « one-click », par squelette et par prompt texte (marche, course, attaque, animations sur mesure) ; inpainting.
- Tilesets isométriques, hexagonaux, obliques et top-down ; générateur de tuiles qui se raccordent.
- **Serveur MCP officiel pour Claude Code** (`https://api.pixellab.ai/mcp`) avec les outils `create_character(description, n_directions)`, `animate_character(character_id, animation)`, `create_tileset(lower, upper)` (Wang tileset), `create_isometric_tile(description, size)`.
- Prix : non lisibles sur la page (chargement dynamique). **Zone d'ombre.**

**Retro Diffusion** (FAIT, https://www.retrodiffusion.ai/) :
- Modèles : RD Core 0,10 $ (jusqu'à 512 px, 16 styles, 9 références), RD Lite 0,05 $, RD Pro 0,18 $ (jusqu'à 256 px), 84 styles au total. Sorties en vraie grille de pixels.
- Animations : à partir de 0,10 $ (la plupart à 0,14 $, action custom à 0,25 $), **4 à 16 frames en boucle**, fond transparent, export en sprite sheet. Préréglages : marche, idle, attaque, saut, accroupi, destruction, rotation.
- Tuiles sans couture à partir de 0,06 $, Seam Tiling à 0,12 $. Outils palette gratuits : conversion vers des palettes Lospec, extraction .gpl/.hex/.ase.
- **API REST + MCP**, plugin Aseprite. 0,50 $ offerts, recharges à partir de 5 $ sans expiration, échecs remboursés.

**Recette officielle fal-gamedev** (FAIT, skill fal v1) : personnage avec Nano Banana Pro (ou GPT Image 2), sprite sheets en **grille 2×2 de 4 frames** par édition à partir de l'image du personnage, puis détourage Bria. Pour l'isométrique, les vues walk-down, walk-up, walk-side, attack-down, attack-up, attack-side et idle-iso sont couvertes, avec **attack-down passé en référence** pour garder la cohérence. Le prompt de la recette insiste en majuscules : « ALL 4 frames must show the character from EXACTLY the same angle ». C'est l'aveu implicite que la dérive d'angle d'une frame à l'autre est le problème n°1.

**Voix des utilisateurs (itch.io, page de l'extension Aseprite Retro Diffusion, 75 commentaires ; https://astropulse.itch.io/retrodiffusion)** :
- Positif (majoritaire dans les commentaires résumés) : bon « point de départ » quand on travaille dans Aseprite, support du dev jugé rapide (« That kind of support is rare »), achat unique et usage hors ligne appréciés.
- Négatif : les mises à jour ralentissent (le dev reconnaît que « updates have slowed substantially »), pas de support AMD sous Windows, installation Python fragile, **la version locale est jugée inférieure au site web**, en particulier sur les petits objets. L'outil migre vers le cloud.
- Lecture : même chez les fans du pixel art IA, l'IA est perçue comme un **point de départ à retoucher**, pas comme un produit fini.

**Limites communes du pixel art IA** (synthèse) : petites résolutions sous 64 px difficiles à obtenir, animations courtes (16 frames maximum chez RD), cohérence entre 8 directions encore imparfaite pour les créatures non humanoïdes, et les gros monstres ou boss sortent des préréglages.

### 5. Animation : vidéo vers frames vs 3D vs squelette 2D

**Pipeline vidéo vers frames** (FAIT pour les modèles et prix ; pipeline = synthèse) :
| Modèle i2v | Prix | Atout pour des sprites |
|---|---|---|
| `google/gemini-omni-flash/v1.2/image-to-video` | 0,0273 $/s | **image de début + image de fin** (interpolation) : boucles si début = fin |
| `fal-ai/veo3.1/lite/image-to-video` | 0,05 $/s | bon marché |
| `alibaba/wan-3.0/image-to-video`, `wan-3.0-prime` | 0,05 $/s | |
| `minimax/h3/image-to-video` | 0,05 $/s | premier et dernier frame |
| `fal-ai/kling-video/v3/pro/image-to-video` | 0,14 $/s | recommandé par fal pour animer une image |
| `kling/v4/image-to-video` | 0,157 $/s | 3 à 30 s, images de fin optionnelles |
| `fal-ai/veo3.1/fast/image-to-video` | 0,15 $/s | |
| `bytedance/seedance-2.5/us/image-to-video` | facturé au token | contrôle de la frame de fin |
| `fal-ai/ffmpeg-api/extract-frame` | 0,0002 $/s | extraction des frames |

Chaîne type : personnage validé sur fond uni → i2v 2 à 4 s avec frame de fin = frame de début → extraction de 8 à 12 frames → détourage → quantification palette → sprite sheet. Coût : ≈ 0,10 à 0,60 $ par animation et par direction (calcul). Problèmes attendus : caméra qui bouge, personnage qui dérive hors du cadre, détails qui « bouillonnent » d'une frame à l'autre, flou de mouvement. **Viable pour des effets (sorts, particules, ambiance), risqué pour les personnages jouables.**

**Pipeline 3D (motion)** (FAIT) :
- `fal-ai/hunyuan-motion` (texte vers mouvement humain 3D, 0,08 $/génération). Le dépôt HY-Motion 1.0 déclare **non supportés** les personnages non humanoïdes, les interactions à plusieurs et les **animations en boucle ou in-place** ; il faut 24 à 26 Go de VRAM en local (https://github.com/Tencent-Hunyuan/HY-Motion-1.0).
- `hyper3d/rigging` : auto-rig (0,40 $). `speridlabs/idol/max` : mesh + rig + animations optionnelles (0,20 $ ; version Turbo ≈ 20 s, 0,10 $). `meshy/t2.5/image-to-3d` : rig humanoïde optionnel (0,80 $). UniRig en local (MIT, 8 Go de VRAM ; le README prévient que l'absence d'os de queue ou d'aile dégrade le skinning).

**Précédent clé, Dead Cells** (FAIT, https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-) (article de Thomas Vasseur, 25 janv. 2018) : **un seul artiste pendant environ un an** (rejoint ensuite par Gwenael Massé) modélise en 3D simple dans 3DS Max à partir d'une planche pixel art, rend à très petite taille (persos d'environ 50 px) **sans anti-aliasing** via un outil maison, exporte chaque frame en PNG avec une normal map pour un shader toon. Ajouter une armure se fait en attachant l'asset au modèle 3D ; la réutilisation d'anciens assets pour de nouveaux monstres est qualifiée de « single most useful little trick ». Rééquilibrer une attaque revient à déplacer des keyframes au lieu de redessiner. Limite acceptée : des pixels qui scintillent, problème non résolu, que l'équipe a choisi de ne pas corriger à la main.

→ **C'est exactement le problème d'un tactical MMO** : des centaines de monstres, des milliers d'équipements visibles, 4 ou 8 directions, des animations de sorts. Le rendu 3D vers 2D résout la cohérence multi-directions **par construction** (la caméra est déterministe), et les agents savent piloter Blender en Python headless.

### 6. 3D générative : inventaire et qualité

**FAIT (catalogue fal + pages officielles)** :
| Modèle | Prix fal | Particularités |
|---|---|---|
| `fal-ai/hunyuan-3d/v3.1/pro/image-to-3d` (recommandé par fal), `hunyuan-3d/v3.6`, `v3.1/rapid` | 0,02 $/unité | géométrie seule ou texturée PBR. **Licence open-weights : territoire hors UE, Royaume-Uni et Corée du Sud ; licence spéciale au-delà de 1 M de MAU** (https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE) |
| `tripo3d/h3.1/image-to-3d` (+ multiview, text-to-3d recommandé) | 0,01 $/crédit | Tripo P2 : **nombre de faces réglable, topologie tri ou quad, low-poly** |
| `fal-ai/hyper3d/rodin/v2.5` (+ fast) | 0,40 $ | « production ready » ; `hyper3d/lowpoly/*` 0,40 $ ; `hyper3d/lowpoly/mesh-to-3d` = retopologie + baking |
| `fal-ai/trellis-2` | 0,05 $/unité | TRELLIS.2 4B, **MIT**, GLB PBR, 512³ à 1536³, 24 Go de VRAM pour le local |
| `meshy/v7.1/image-to-3d`, `meshy/t2.5/image-to-3d` | 0,80 $ | T2.5 « Smart Topology » : mesh triangulé propre, **pièces séparées nativement**, 15k à 30k triangles, rig humanoïde |
| `speridlabs/idol/max` (+ turbo) | 0,20 $ / 0,10 $ | « game-ready », rig et animations |
| `hitem3d/hi3d/v3.0` | n.r. | mono et multi-vues |
| `fal-ai/sam-3/3d-objects`, `microsoft/moge-3` | n.r. | reconstruction depuis des photos (peu utile pour du stylisé) |

Abonnement Meshy en direct (FAIT, https://www.meshy.ai/pricing) : Pro 19 €/mois pour 1 000 crédits et « jusqu'à 100 assets », soit ≈ 10 crédits par asset. **Les sorties du tier gratuit sont sous CC BY 4.0** (attribution obligatoire).

**Ce qui tire vers le HAUT** : prix effondrés (0,01 à 0,80 $ par mesh), topologie contrôlable (Tripo P2, Meshy T2.5, Hyper3D lowpoly), rig intégré, multi-vues pour verrouiller un design. Pour un rendu stylisé vu de loin, en caméra isométrique avec des sprites de 64 à 128 px, les défauts de topologie et de texture **disparaissent à l'échelle**. C'est l'argument central du pipeline 3D vers 2D.

**Ce qui tire vers le BAS** : textures « boueuses » de près, symétries cassées, pièces fusionnées (arme collée à la main), os manquants pour les créatures, vulnérabilité juridique (Hunyuan dans l'UE). Pour du **temps réel 3D vu de près**, la qualité reste en dessous d'un artiste. Pour du **sprite rendu**, elle suffit probablement (hypothèse à valider par prototype).

### 7. Gaussian splats et « world models »

FAIT : la technique (2023) offre un rendu temps réel de champs de radiance, mais la mémoire est élevée, il y a des artefacts de « popping » et de Gaussiennes « tachées », et la durée de mouvement est limitée pour la version dynamique (https://en.wikipedia.org/wiki/Gaussian_splatting). World Labs met en avant **Atlas** (des images vers des mondes 3D explorables, avec un outil **Splats to Mesh** pour le jeu, une API et Blender) (https://www.worldlabs.ai/). Sur fal, `speridlabs/idol` (image vers splat, 0,10 $).

**Verdict** (OPINION de l'auteur) : à exclure pour le plateau de combat tactique (lisibilité des cases, éclairage dynamique, animation). Usage possible : vues de capitales en arrière-plan, écrans de chargement, cinématiques, trailer.

### 8. Audio : SFX, musique, voix

**SFX (FAIT, fal)** : `elevenlabs/sound-effects/v3` à 0,002 $/s, jusqu'à 30 s, avec **boucle sans couture optionnelle** (V2 retirée le 1er février 2027) ; `mirelo-ai/sfx2.0` à 0,01 $/s, ambiances jusqu'à 600 s, 4 variations ; `fal-ai/stable-audio-3/small/sfx` à 0,0206 $/audio ; `sonilo/v1.1/text-to-sound-effects` (« commercial-use-safe »). Environ 500 SFX de 3 s chez ElevenLabs reviennent à 3 $ (calcul).

**Musique (FAIT, fal)** : `elevenlabs/music/v2.5` (recommandé, 0,60 $/min), `fal-ai/minimax-music/v2.6` (0,15 $/piste, chant possible), `minimax/music-3` (0,002 $/s, jusqu'à 5 min), `google/lyria-3.5` (0,10 $), `fal-ai/stable-audio-3/medium` (0,0376 $, **jusqu'à 6 min, entraîné sur données entièrement licenciées**), `sonilo/v1.1/text-to-music` (licencié), `cassetteai`, `ace-step`. Il existe aussi des trainers LoRA audio (LTX 2.3 text-to-audio) pour apprendre un « son maison ».

**Suno, risque juridique (FAIT, https://en.wikipedia.org/wiki/Suno_AI et https://suno.com/pricing)** : droits commerciaux seulement sur les plans payants (Pro 8 $/mois en annuel) ; **20 téléchargements par mois en Pro** depuis le 3 septembre 2026 ; procès UMG/Sony toujours en cours (second procès le 18 septembre 2026 visant v6), décision défavorable à Munich (GEMA, 31 juillet 2026), procédures Koda et SOCAN. Accords avec Warner (novembre 2025), BMG et Believe. **Conclusion : éviter Suno pour l'OST d'un jeu commercial tant que les procès ne sont pas tranchés.** Préférer ElevenLabs (licence commerciale dès Starter à 6 $/mois, musique ≈ 900 crédits/min, https://elevenlabs.io/pricing) ou Stable Audio 3 (données licenciées).

**Voix (FAIT, fal)** : `elevenlabs/tts/eleven-v4` (0,08 $ pour 1 000 caractères, tags d'émotion, IPA), `google/gemini-3.8-flash-tts` (0,045 $, 30 voix, dialogues à 2 voix), `fal-ai/minimax/speech-2.8-hd` (0,10 $), `fal-ai/minimax/voice-design` (voix créée depuis une description, 3 $ par voix), `fal-ai/qwen-3-tts` (0,09 $, clonage et design). Le skill fal audio **refuse d'imiter une personne réelle nommée**.

**Perception des voix IA (FAIT)** : ARC Raiders a été pénalisé par Eurogamer (2/5) pour ses voix TTS, et Embark a **réenregistré des lignes avec des humains en mars 2026** à cause d'un écart de qualité « notable ». Malgré cela, les joueurs Steam restent « Very Positive » en global (81 % sur ≈ 206 950 avis anglophones) et « Mostly Positive » sur les 30 derniers jours (77 % sur ≈ 6 000 avis), relevé du 3-4 déc. 2026 (https://store.steampowered.com/app/1808500/ARC_Raiders/). **Une voix TTS moyenne n'est pas rédhibitoire si le gameplay est excellent, mais c'est la première chose que la presse et une minorité vocale attaquent.**

### 9. Perception des joueurs : la contrainte qui dicte la DA

| Signal | Donnée | Type / source |
|---|---|---|
| Attitude générale | 85 % des joueurs sous la neutralité envers la gen AI, 63 % sur l'option la plus négative (Quantic Foundry, 2025) | FAIT, https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games |
| Contre-signal | MIDiA (déc. 2024), rapport intitulé « Apathy, not outrage » : la majorité des joueurs, même quotidiens, est neutre sur l'usage de la gen AI par les devs | FAIT, idem + https://www.midiaresearch.com/reports/what-gamers-really-think-about-gen-ai-in-games-apathy-not-outrage |
| Marché réel | 10 258 jeux Steam déclarent de l'IA, ≈ 660 M$ ; parmi les 45 jeux au-dessus de 1 M$, 49 % l'utilisent pour l'**art en jeu**, 27 % pour voix et dialogues, 13 % pour la préprod | FAIT, Totally Human |
| Succès malgré l'IA | inZOI (IA runtime + musique IA + images de préprod) : 79 % positifs sur 14 809 avis, 85 % sur les récents (https://store.steampowered.com/app/2456740/inZOI/) ; My Summer Car et Liar's Bar figurent parmi les plus gros vendeurs avec déclaration IA | FAIT |
| Sanction | BO7 : calling cards IA « style Ghibli », user score Metacritic 1,5, ventes d'ouverture en Europe à −50 % vs BO6 (plusieurs causes, selon Alinea Analytics : microtransactions, cosmétiques « Fortnite-like ») | FAIT |
| Sanction symbolique | Expedition 33 déchu de 2 Indie Game Awards pour une texture placeholder IA **présente au lancement puis retirée par patch** ; Big Walk review-bombé pour 0,1 % de code | FAIT (corrigé) |
| Nouvelle menace 2026 | Clones vibe-codés (GamesRadar, 14 juil. 2026, via Wikipedia) ; le studio de Moonlighter annule une démo par peur du clonage (lien avec l'IA non vérifié) ; Anthropic ajoute des garde-fous à Claude contre la copie de jeux existants (oct. 2026, non vérifié en source primaire) | FAIT (partiel) |

**Lecture transversale (OPINION de l'auteur, appuyée sur ces faits)** :
1. La colère vise surtout **(a)** les gros éditeurs soupçonnés de remplacer des artistes pour maximiser la marge, **(b)** l'esthétique « slop » reconnaissable, et **(c)** la dissimulation. Un solo dev **transparent** dont l'IA rend possible un projet autrement impossible bénéficie d'une tolérance plus grande (à vérifier par sondage de notre communauté cible).
2. L'esthétique compte plus que l'outil : un style **fortement contraint** (palette limitée, formes simples, contours forts, animation stylisée) lisse les signatures IA. Le photo-réalisme ou le « painterly brillant » générique les exhibe.
3. La part de jeux Steam qui déclarent de l'IA augmente vite (≈ 1 000 → 7 818 → 10 258 en environ 16 mois) : **l'IA seule n'est plus un différenciateur**, et le marché se remplit de contenus génériques. Une DA signature devient l'actif le plus rare.

### 10. Tableau des piliers : pipelines d'assets candidats

Notes /10 attribuées par l'auteur (OPINION argumentée) pour un tactical MMORPG isométrique produit par agents.

| Pilier | A. 2D raster + LoRA (persos animés par vidéo) | B. Pixel art (PixelLab/RD) | C. Vectoriel SVG + cut-out par code | D. 3D générée → sprites 2D rendus | E. 3D temps réel stylisée (caméra iso) | F. 100 % code (SDF, shaders, procédural) | G. Splats |
|---|---|---|---|---|---|---|---|
| DA & graphismes (potentiel) | 7 | 7 | 8 | 7 | 7 | 5 | 6 |
| Cohérence sur 5 000 assets | 5 | 7 | 7 | **9** | **9** | 9 | 4 |
| Mécaniques (lisibilité du combat) | 6 | 8 | 8 | 8 | 8 | 7 | 3 |
| Contenu (volume par agent) | 8 | 7 | 6 | 8 | 8 | 5 | 4 |
| Animation | 4 | 6 | 7 | **9** | **9** | 6 | 2 |
| Équipement visible / cosmétiques | 4 | 5 | 7 | **9** | **9** | 6 | 1 |
| Réalisation technique & perf (web/mobile) | 7 | 9 | 9 | 7 (atlas lourds) | 7 | 9 | 3 |
| Économie (coût de génération) | 8 | 8 | 8 | 8 | 8 | 10 | 7 |
| Agent-friendliness (contrôle par code) | 6 | 8 (MCP) | **9** | 8 (Blender Python) | 8 | 10 | 4 |
| Risque perception « slop » | 4 (élevé) | 6 | 8 | 7 | 7 | 9 | 6 |
| Héritage Dofus/Wakfu | 6 | 4 | **9** | 8 | 7 | 4 | 2 |
| **Moyenne indicative** | 5,9 | 6,8 | 7,8 | **8,0** | 7,9 | 7,3 | 3,8 |

**Ce qui tire D et E vers le haut** : la caméra déterministe donne la cohérence multi-directions gratuitement, les animations se réutilisent entre monstres de même squelette, et chaque pièce d'équipement est un mesh attaché à un os (le modèle Dofus de l'apparence comme statut social). **Vers le bas** : il faut un pipeline Blender robuste, des créatures non humanoïdes plus dures à rigger, et pour D des atlas de sprites volumineux (8 directions × N animations × M équipements). Le compositing par couches est obligatoire.

**C (vectoriel)** est la piste la plus originale et la plus proche de l'ADN Ankama, mais la moins prouvée.

---

## Patterns transversaux

1. **Le goulot s'est déplacé de « produire » à « curer et normaliser ».** Tous les outils sérieux (fal-gamedev, PixelLab, RD, Scenario) mettent en avant des **références, styles entraînés et post-traitements** plutôt que le prompt brut.
2. **Déterminisme partout où c'est possible** : caméra 3D, palette quantifiée par code, contours par shader, baseline et échelle imposées. L'IA fournit la matière, le code impose la forme.
3. **L'animation est le révélateur de qualité.** Les images fixes IA sont devenues bonnes, les animations restent le point où le « fait main » se voit. Les gagnants (Dead Cells hier) passent par la 3D ou le squelette.
4. **Les outils deviennent MCP-native** (PixelLab, Retro Diffusion, fal) : pour un dev solo piloté par Claude, c'est un changement d'échelle. Les assets se génèrent dans la même boucle que le code.
5. **Les licences et la juridiction comptent** : restriction territoriale Hunyuan, CC BY de Meshy gratuit, procès Suno, absence de copyright sur les sorties pures. Il faut une **matrice de licences par modèle** avant toute production.
6. **Tendance 2024 → 2026** : 2024, la curiosité (l'IA comme gadget) ; 2025, l'adoption massive (≈ 20 % des sorties Steam) et le backlash ciblé AAA ; 2026, la saturation (clones vibe-codés, « AI slop » comme insulte générique, chasse aux sorcières y compris contre des faux positifs comme Mario Kart World ou Magic). **Sur 2027-2031, l'IA sera banalisée dans les pipelines ; la différenciation viendra de la DA, de la cohérence et de la transparence.**

---

## Leçons concrètes pour notre tactical MMORPG

### À FAIRE
1. **Fixer la DA par ses contraintes avant le modèle** : palette verrouillée (24 à 48 couleurs), contours épais, ombres en 2 ou 3 tons, proportions chibi ou SD (l'héritage Dofus est aussi celui qui pardonne le mieux les défauts IA), détail limité.
2. **Personnages, monstres et équipements : pipeline D ou E** (3D générée Tripo P2 / Meshy T2.5 / TRELLIS.2 → rig Hyper3D, Idol ou UniRig → animations réutilisables → rendu orthographique 4 ou 8 directions dans Blender headless, shader toon, normal map, quantification). Prototype n°1 : 1 classe, 3 tenues, 5 animations, 8 directions.
3. **Décors** : tuiles isométriques générées avec un **LoRA de style Z-Image** (tiling et ControlNet disponibles) ou PixelLab/RD si l'on choisit le pixel art ; masque de case imposé par code.
4. **UI, icônes d'objets et de sorts** : Recraft style vectoriel (0,05 $) avec style ID unique. Des milliers d'icônes cohérentes pour quelques dizaines de dollars (calcul).
5. **Effets de sorts** : vidéo i2v (Gemini Omni Flash avec début = fin pour boucler) puis frames, ou particules par code. C'est l'endroit où l'imperfection de la vidéo IA se voit le moins.
6. **Audio** : SFX ElevenLabs v3 (en boucle), ambiances Mirelo, musique Stable Audio 3 ou ElevenLabs Music. Thèmes par zone, variations générées, leitmotivs écrits (MIDI) par l'agent si possible.
7. **Contrôle qualité automatisé** : vision LLM + métriques (palette, silhouette, taille) + galerie de revue humaine rapide (l'utilisateur valide en lot).
8. **Transparence assumée** : déclaration Steam complète, page « comment ce jeu est fait » (un humain + des agents). En faire un argument narratif plutôt qu'un secret.
9. **Matrice de licences** par endpoint avant production (territoire, usage commercial, attribution, seuil de MAU).
10. **Budget fal à prévoir** : la contrainte « seulement l'abonnement Claude » ne couvre pas fal, ElevenLabs ni PixelLab. Estimation de l'auteur pour un contenu de lancement (200 monstres, 2 000 tuiles, 1 000 icônes, 30 musiques, 500 SFX), avec un facteur ×5 à ×10 de rejets : **quelques centaines à ≈ 2 000 $** (calcul indicatif, pas un devis).

### À ÉVITER
- Le rendu photoréaliste ou « painterly brillant » générique, qui signe immédiatement l'IA.
- Les animations de personnages jouables issues directement d'une vidéo IA sans normalisation.
- Les voix IA pour les personnages principaux au lancement. Si voix il y a, des onomatopées et barks stylisés (à la Animal Crossing ou Wakfu) coûtent moins cher et sont moins attaquables.
- Les open-weights Hunyuan3D en local depuis la France (territoire exclu). Le statut de l'usage via l'API hébergée par fal est à vérifier.
- La musique Suno pour l'OST commerciale tant que les procès sont ouverts.
- Les contenus « inspirés de » studios identifiables (le précédent Ghibli/BO7).
- Demander aux agents de décompiler, cloner ou reproduire Dofus/Wakfu (assets, code, cartes) : outre le risque juridique et l'image « clone vibe-codé » qui cristallise la colère en 2026, Anthropic aurait ajouté fin octobre 2026 des garde-fous à Claude contre la copie de jeux existants (non vérifié en source primaire). Tout le pipeline doit partir d'une bible visuelle **originale**.

### IDÉES À VOLER
- **Dead Cells** : modèles 3D rendus sans AA, normal map plus shader toon, armures attachées au modèle, réutilisation d'anciens assets pour de nouveaux monstres.
- **fal-gamedev** : générer une vue « maître » puis la passer en référence pour toutes les autres directions.
- **Retro Diffusion** : outils palette (Lospec) pour verrouiller une identité couleur par région du monde.
- **inZOI** : la génération IA **par les joueurs** (textures, objets 3D depuis une image) comme fonctionnalité, ici pour personnaliser une maison ou un étendard de guilde avec modération. Risqué, mais c'est un vrai différenciateur « 2027+ ».
- **Recraft style ID** : un « style de faction » par nation du monde, appliqué à toutes les icônes et bannières.

---

## Zones d'ombre

- **Voix directes des joueurs et devs** (forums JV.com, forum Ankama, X, YouTube, Steam Discussions, MMORPG.com) : **non collectées**, car le quota WebSearch de la session était épuisé. À relancer : retours de devs sur PixelLab et Retro Diffusion, vidéos « I made a game with AI assets », réactions de la communauté Dofus/Wakfu à l'IA, et une éventuelle position d'Ankama sur la gen AI.
- **Prix PixelLab** : page chargée dynamiquement, non lue.
- **Prix exacts de plusieurs endpoints fal** facturés en « units » ou « credits » (Hunyuan, Tripo, Ideogram, Trellis-2, trainers FLUX 2/3) : `estimate_cost` est indisponible pour eux, donc le prix réel par asset n'est pas vérifié. Le tarif `flux-lora-fast-training` à 0,02 $/step paraît élevé et reste à confirmer.
- **Qualité réelle constatée** des modèles 3D (Tripo H3.1, Meshy 7.1, TRELLIS.2, Hunyuan 3.6) sur du **stylisé chibi** vu en iso à 64-128 px : aucune comparaison indépendante lue. À tester par prototype (budget < 20 $).
- **Qualité des SVG IA pour le cut-out** : non vérifiée.
- **Pipeline d'Ankama** (vectoriel Flash, nombre de directions, miroir) : non confirmé par une source primaire.
- **Licence Hunyuan via API hébergée** (fal) pour un utilisateur basé dans l'UE : non clarifiée.
- **Conclusions du rapport Copyright Office Part 2** : désormais confirmées via le communiqué officiel (https://www.copyright.gov/newsnet/2025/1060.html) ; le PDF complet n'a pas été lu.
- **Chiffres GDC 2026** (40 %) et **Quantic Foundry** (85 % / 63 %) : lus via Wikipedia uniquement, sources primaires (Eurogamer, quanticfoundry.com) non accessibles (403 lors de la vérification du 3 déc. 2026). Le rattachement exact du chiffre 40 % au rapport « GDC » n'est pas confirmé.
- **Fiabilité de l'article Wikipedia « Artificial intelligence in video games »** : la page porte des bandeaux signalant du texte possiblement généré par LLM et un ton non encyclopédique. Une grande partie des faits 2026 de ce dossier (DLSS 5, Big Walk, GDC 2026, garde-fous Anthropic, clones vibe-codés) n'est sourcée que par cette page.
- **Données Steam de BO7 et de Big Walk** : non obtenues.

---

## Sources

- Catalogue et tarifs fal.ai (MCP `search_models`, `browse_models`, `get_pricing`, `estimate_cost`, skill officielle `fal-gamedev` v1 et documentation Z-Image tiling/LoRA) : https://fal.ai/docs/model-api-reference/image-generation-api/z-image-turbo-tiling ; https://fal.ai/docs/documentation/agent/tools/training
- PixelLab : https://www.pixellab.ai/ ; https://www.pixellab.ai/docs ; https://github.com/pixellab-code/pixellab-mcp
- Retro Diffusion : https://www.retrodiffusion.ai/ ; https://astropulse.itch.io/retrodiffusion
- Scenario : https://www.scenario.com/
- Meshy : https://www.meshy.ai/pricing
- TRELLIS.2 : https://github.com/microsoft/TRELLIS.2
- Hunyuan3D-2.1 et licence : https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1 ; https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE
- UniRig : https://github.com/VAST-AI-Research/UniRig
- HY-Motion : https://github.com/Tencent-Hunyuan/HY-Motion-1.0
- World Labs : https://www.worldlabs.ai/
- Gaussian splatting : https://en.wikipedia.org/wiki/Gaussian_splatting
- Dead Cells, pipeline 3D vers 2D : https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-
- ElevenLabs : https://elevenlabs.io/pricing
- Suno : https://suno.com/pricing ; https://en.wikipedia.org/wiki/Suno_AI
- US Copyright Office : https://www.copyright.gov/ai/ ; https://www.copyright.gov/newsnet/2025/1060.html
- Totally Human (Steam et IA) : https://www.totallyhuman.io/blog/the-surprising-new-number-of-genai-games-on-steam ; https://www.totallyhuman.io/blog/games-with-ai-disclosures-have-grossed-an-estimated-660m-on-steam ; https://www.totallyhuman.io/blog
- Steam : https://store.steampowered.com/app/1808500/ARC_Raiders/ ; https://store.steampowered.com/app/2456740/inZOI/
- itch.io : https://itch.io/games/tag-ai-generated
- Wikipedia (faits et renvois) : https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games ; https://en.wikipedia.org/wiki/Arc_Raiders ; https://en.wikipedia.org/wiki/Call_of_Duty:_Black_Ops_7 ; https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33 ; https://en.wikipedia.org/wiki/Dofus ; https://fr.wikipedia.org/wiki/Dofus ; https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)
- Sources primaires citées par Wikipedia (non lues directement) : https://www.theverge.com/2024/1/10/24032678/valve-steam-generative-ai-rules-disclosure-pre-generated-live-illegal-content-copyright ; https://quanticfoundry.com/2025/12/18/gen-ai/ ; https://www.midiaresearch.com/reports/what-gamers-really-think-about-gen-ai-in-games-apathy-not-outrage ; https://www.eurogamer.net/gdc-report-40-percent-developers-generative-ai ; https://arstechnica.com/gaming/2026/11/big-walk-used-ai-to-fix-a-bug-now-the-indie-gaming-world-is-having-a-reckoning/ ; https://www.pcgamer.com/gaming-industry/if-you-cant-show-your-game-to-the-world-without-fearing-itll-be-cloned-somethings-broken-says-moonlighter-studio-on-its-canceled-demo/ ; https://www.washingtonpost.com/technology/2026/01/26/gamer-protests-ai-slop-backlash/ ; https://www.gamesindustry.biz/epics-tim-sweeney-wades-into-the-arc-raiders-ai-row

---

## Vérification (2026-12-03)

Fact-check adversarial réalisé par lecture directe des sources (WebFetch). Le quota WebSearch de la session était épuisé : aucune recherche ouverte n'a été possible, seules des URL connues ont été relues. 14 affirmations clés contrôlées.

**Confirmées (source relue)**
- Totally Human : 10 258 jeux Steam avec déclaration IA (≈ 8 %), ≈ 660 M$ estimés (méthode Boxleiter, estimation grossière selon l'auteur), 45 titres au-dessus de 1 M$ (12 à huit chiffres, 33 à sept chiffres), usages 49 % art en jeu / 27 % voix-dialogues / 13 % préprod. 7 818 jeux (≈ 7 % de ≈ 114 126) en juillet 2025, « 1 sur 5 » des sorties 2025, ≈ 1 000 (≈ 1,1 %) mi-2024 (souvenir de l'auteur, donc approximatif). L'auteur précise que ces chiffres sont un **plancher** (déclaration volontaire).
- ARC Raiders : sortie le 30 oct. 2025, 4 M de ventes au 11 nov. 2025, 14 M en fév. 2026, Eurogamer 2/5 pour les voix TTS, réenregistrements humains annoncés par Patrick Söderlund (GamesIndustry.biz, 13 mars 2026).
- CoD Black Ops 7 : sortie le 14 nov. 2025, calling cards IA « style Ghibli », user score Metacritic au plus bas 1,5, ouverture européenne à plus de −50 % vs BO6 ; Alinea Analytics pointe aussi les microtransactions et les cosmétiques à la Fortnite.
- Suno : accord WMG (nov. 2025), BMG (août 2026), Believe (8 sept. 2026), GEMA gagnant à Munich (31 juil. 2026), Koda (nov. 2025), SOCAN (2 sept. 2026), second procès UMG/Sony (18 sept. 2026, visant v6), limites de téléchargement depuis le 3 sept. 2026 (Pro 20, Premier 60, Platinum 120 selon suno.com/pricing). Pro 8 $/mois en annuel.
- Licence Hunyuan3D-2.1 : territoire hors UE, Royaume-Uni et Corée du Sud ; licence à demander au-delà de 1 M de MAU. Sortie le 13-14 juin 2025, shape 3,3B, paint 2B, 29 Go de VRAM (10 shape + 21 texture).
- TRELLIS.2 : 4B, MIT, GLB PBR, ≈ 3 s à 512³ et ≈ 60 s à 1536³ sur H100, 24 Go de VRAM minimum. La date « déc. 2025 » est déduite de l'identifiant arXiv 2512.14692.
- UniRig (SIGGRAPH 2025/TOG, Tsinghua + Tripo, MIT, 8 Go de VRAM, avertissement sur les os de queue/aile) et HY-Motion (non-humanoïdes, multi-personnes, boucles/in-place non supportés ; 24-26 Go de VRAM).
- PixelLab MCP (`https://api.pixellab.ai/mcp` ; outils `create_character`, `animate_character`, `create_tileset`, `create_isometric_tile`). Prix toujours non trouvés.
- Retro Diffusion : RD Lite 0,05 $, Core 0,10 $ (512 px, 16 styles, 9 références), Pro 0,18 $ (256 px), 84 styles, animations à partir de 0,10 $ (4 à 16 frames), tuiles à partir de 0,06 $, 0,50 $ offerts, API REST et MCP.
- Meshy : Pro 19 €/mois, 1 000 crédits, jusqu'à 100 assets ; tier gratuit sous CC BY 4.0 (100 crédits, jusqu'à 10 assets).
- ElevenLabs : Starter 6 $/mois avec licence commerciale, musique ≈ 900 crédits/min.
- Dofus 3.0 sous Unity le 3 déc. 2024, avec la phrase sur la DA des menus et personnages (fr.wikipedia).
- US Copyright Office Part 2 publié le 29 janv. 2025 ; conclusions confirmées via le communiqué officiel.
- inZOI : 79 % positifs sur ≈ 14 811 avis, 85 % sur les 446 récents ; déclaration IA détaillée (génération par les joueurs, petit modèle de langage, musique IA, images de préprod).

**Corrigées**
- **Expedition 33** : le dossier affirmait que les textures IA étaient « absentes du jeu final » ou « retirées avant la sortie ». C'est faux : une texture placeholder IA était présente au lancement (avril 2025), puis remplacée par patch. Les prix (Indie Game of the Year, Indie Debut) ont été retirés le 20 déc. 2025, deux jours après leur remise, et réattribués à Blue Prince et Sorry We're Closed.
- **Dead Cells** : « artiste solo » nuancé (seul artiste pendant environ un an, puis renfort de Gwenael Massé). La citation « le truc le plus utile » visait la réutilisation d'anciens assets pour de nouveaux monstres, pas les pièces d'armure. Le scintillement est un problème non résolu, pas un défaut simplement « accepté ».
- **ARC Raiders Steam** : les avis récents sont « Mostly Positive » (77 %), pas « Very Positive ». Chiffres mis à jour au relevé du 3-4 déc. 2026.
- **itch.io** : 5 635 résultats sous le tag « AI Assisted » (et non 5 636 sous « AI generated / AI Assisted »).
- **MIDiA** : « Apathy, not outrage » est le titre du rapport, pas une citation tirée du corps du texte.
- **Moonlighter** : la page PC Gamer lue (20 oct. 2026) parle de peur du clonage sans établir de lien explicite avec l'IA. Mention passée en « non vérifié ».
- **GDC 2026 « 40 % »** : chiffre publié par Eurogamer le 13 nov. 2026 (« nouveau rapport », 2 300 devs selon Wikipedia). Son rattachement au rapport GDC n'est pas confirmé ; il est marqué non vérifié en source primaire.
- **TL;DR** : la phrase « le marché punit la slop… » est désormais présentée comme une opinion de l'auteur, et non dans une puce FAIT.

**Ajoutées**
- Oct. 2026 : selon Wikipedia (source primaire Game Developer du 30 oct. 2026, non lue), Claude a pu décompiler des jeux existants, puis Anthropic a ajouté des garde-fous contre la copie. C'est directement pertinent pour un projet 100 % agents : ne jamais partir d'assets ou de code Dofus/Wakfu.
- Mise en garde sur la fiabilité de l'article Wikipedia « Artificial intelligence in video games » (bandeau de texte possiblement généré par LLM), qui est l'unique source de plusieurs faits 2026.

**Non vérifiables dans cette passe** : Quantic Foundry (403), Ars Technica sur Big Walk (fetch bloqué), DLSS 5 (via Wikipedia seulement), prix fal (catalogue MCP non re-requêté), prix PixelLab, licence Hunyuan via l'API hébergée par fal.

**Sources interdites** : aucune source Reddit ni ResetEra n'a été trouvée dans le fichier.
