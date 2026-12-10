# Jeux IA-natifs et frontière de l'AI game dev (2019-2026)

> **Périmètre** : jeux qui utilisent des LLM/modèles génératifs *en runtime* (PNJ conversationnels, contenu généré, MJ IA, mondes générés), jeux « vibe-codés », outillage IA pour le développement (agents, MCP Blender/Godot/Unity, générateurs de sprites), world models (Genie 3 / Project Genie), et sentiment des joueurs envers l'IA.
> **Période** : 2019 (AI Dungeon) → décembre 2026, avec un focus sur 2024-2026.
> **Méthode** : données chiffrées primaires (SteamCharts, pages Steam avec leur déclaration de contenu IA, avis Steam « les plus utiles » positifs et négatifs, dépôts GitHub, pages officielles DeepMind, vibejam.com, PixelLab, Retro Diffusion). Wikipedia est utilisé **uniquement pour des faits datés** (plusieurs articles portent un bandeau « texte possiblement généré par LLM » : à recouper). Les avis des joueurs viennent des avis et forums Steam. Reddit, ResetEra et les opinions de la presse spécialisée sont exclus.
> **Limite importante** : le budget de recherche web de la session était **épuisé dès le départ** (200 requêtes partagées entre tous les agents). Ce dossier repose donc sur ~35 lectures directes d'URL connues (WebFetch), sans moteur de recherche. Plusieurs jeux du périmètre (Suck Up!, Whispers from the Star, 1001 Nights) n'ont pas pu être vérifiés : voir « Zones d'ombre ».
> **Date** : 2026-12-03.

Légende : **[FAIT]** sourcé et vérifié, **[OPINION MAJ.]** opinion majoritaire chez les joueurs, **[OPINION MIN.]** opinion minoritaire, **[ANALYSE]** notre lecture, **[NON VÉRIFIÉ]** souvenir antérieur non recoupé dans cette session.

---

## TL;DR

- **Aucun jeu « 100 % IA-natif » n'a de rétention de masse.** Il y a deux exceptions. Infinite Craft est devenu viral parce que son IA est *mise en cache et partagée* : chaque combinaison est générée une seule fois puis devient canonique pour tout le monde. AI Dungeon a atteint 1,5 M de joueurs (juin 2020) avant de s'abîmer dans la modération et les coûts. Les vrais RPG LLM restent des niches : AI Roguelite compte 626 avis Steam en 4 ans. **[FAIT]**
- **L'IA marche quand c'est une feature secondaire dans un jeu déjà excellent**, pas quand elle constitue le jeu. Where Winds Meet (NetEase) déclare sur Steam « AI-driven NPC text and voice chat », a fait un pic de 249 851 joueurs simultanés, garde 86 % d'avis positifs sur 66 042, et les joueurs décrivent le chat IA comme « pretty basic » mais bien intégré. **[FAIT + OPINION MAJ.]**
- **Quand l'IA est le cœur promis et que le jeu est creux, c'est le « soulless » qui tue.** inZOI (Krafton) : 1 M de ventes en une semaine, pic de 77-87 k joueurs, puis une moyenne d'environ 2 k joueurs. Les avis négatifs les plus utiles disent « beautiful shell », « soulless » et « AI slop », et des reviews négatives ont afflué en mai 2025 après l'annonce IA de Krafton. **[FAIT + OPINION MAJ.]**
- **Le sentiment des joueurs est polarisé.** Chez les joueurs « core », il est très hostile : selon Quantic Foundry (2025), 85 % sont sous la neutralité et 63 % choisissent l'option la plus négative. Big Walk a été review-bombé pour 0,1 % de code assisté par IA (nov. 2026), et Clair Obscur a perdu deux Indie Game Awards pour des textures IA *non livrées*. Le grand public, lui, est surtout apathique (MIDiA, déc. 2024), et son confort augmente (Bain, 2026). **[FAIT]**
- **Les joueurs pardonnent l'IA invisible ou ludique, pas l'IA qui remplace un artisanat perceptible.** Les voix TTS d'Arc Raiders ont été critiquées et Embark a fini par réenregistrer des lignes avec des acteurs. Le jeu s'est quand même vendu à 14 M d'exemplaires. **[FAIT]**
- **Le coût d'inférence n'est plus le mur principal, mais la modération et la responsabilité juridique le sont.** AI Dungeon a payé plus de 20 000 $ de bande passante en quelques jours (2019), puis vécu le scandale du filtre en 2021 (modérateur humain lisant des histoires privées). Character.ai a déposé le bilan (Chapter 11) en octobre 2026, avec des coûts élevés et des passifs liés aux litiges. **[FAIT]**
- **Les prix ont fondu.** Claude Haiku 5.5 coûte 0,10 $ par million de tokens en entrée et 0,50 $ en sortie (prompts jusqu'à 100 000 tokens ; prix revérifiés le 2026-12-03), et l'API Batch donne -50 %. Les plans Max, Ultra et Team incluent en plus 100 à 500 $ de crédits API par mois. Un échange de PNJ revient à environ 0,0002 $. 10 000 joueurs actifs par jour à 20 échanges coûtent de l'ordre de 1 000 à 1 500 $ par mois. inZOI fait tourner un petit modèle **local**, Qwen3.5-0.8B (« Smart Zoi »). **[FAIT + ANALYSE]**
- **Le vibe-coding prouve qu'un solo peut lancer vite, mais il crée un problème de saturation.** fly.pieter.com se présente comme « 100% made with AI » (Cursor + Three.js) et se joue dans le navigateur sans téléchargement. Le Cursor Vibe Jam 2026 exige au moins 90 % de code écrit par IA et dépasse 50 000 $ de prix. En contrepartie, le « vibe coding » de clones inonde Steam (alerte d'analyste, juillet 2026). **[FAIT]**
- **L'outillage agentique est mûr.** Blender MCP a environ 37 k étoiles et s'intègre avec Hunyuan3D, Tripo, Meshy, Rodin et fal. Unity MCP en a environ 16,4 k (50 outils), Godot MCP environ 6,9 k. PixelLab propose un serveur MCP et la rotation en 4/8 directions, isométrique compris. Retro Diffusion a une API et un MCP (0,05 à 0,18 $ par image, 84 styles). **[FAIT]**
- **Les world models (Genie 3 / Project Genie) ne servent pas de base à un MMO.** Ils tournent en 720p et 24 fps, gardent environ une minute de mémoire, et les sessions sont plafonnées à 60 secondes dans Project Genie, sans persistance. Ils sont utiles pour l'idéation, pas pour un monde partagé. **[FAIT + ANALYSE]**
- **Le différenciateur réaliste pour un tactical MMORPG** combine trois choses. D'abord, une IA massive *au build* (code, assets, équilibrage par simulation). Ensuite, une IA *mise en cache et canonisée* en runtime (découvertes uniques à l'échelle du serveur, chronique du monde). Enfin, une IA conversationnelle *bornée* et optionnelle. **Jamais de LLM dans la résolution du combat tactique.** **[ANALYSE]**

---

## Chronologie & chiffres clés

| Date | Événement | Chiffre clé | Source |
|---|---|---|---|
| mai 2019 | AI Dungeon v1 (hackathon BYU, Nick Walton) | ~2 000 joueurs le 1er mois | [Wikipedia AI Dungeon](https://en.wikipedia.org/wiki/AI_Dungeon) |
| déc. 2019 | AI Dungeon 2 (GPT-2 1,5 Md de paramètres) | 100 000 joueurs en 1 semaine, >20 000 $ de bande passante en quelques jours (arrêt temporaire) ; Patreon ~15 000 $/mois | idem |
| juin-juil. 2020 | AI Dungeon obtient l'accès à GPT-3 (11 juin 2020) ; modèle premium « Dragon » en juillet 2020 | 1,5 M de joueurs (juin 2020) | idem |
| fév. 2021 | Latitude lève 3,3 M$ (seed) | — | idem |
| avr. 2021 | Filtre anti-contenu illégal + **modérateur humain lisant des histoires privées**, faux positifs (« eight-year-old laptop ») | review bombing | idem |
| juin 2022 | Pub à la place du système d'« énergie », retirée fin 2022 après backlash | — | idem |
| jan. 2024 | Valve autorise les jeux IA sur Steam avec **déclaration obligatoire** (pré-généré / généré en direct) | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| 31 jan. 2024 | Infinite Craft (Neal Agarwal) ; Llama 2 + Mistral ; cache global des combinaisons | « >300 M de recettes créées par jour » selon l'auteur | [Wikipedia Infinite Craft](https://en.wikipedia.org/wiki/Infinite_Craft) |
| mars 2024 | AI Dungeon retiré de Steam | — | [Wikipedia AI Dungeon](https://en.wikipedia.org/wiki/AI_Dungeon) |
| fév. 2024 → déc. 2024 | Genie 1 (2D, 1 fps) → Genie 2 (3D, 360p, 10-20 s) | — | [Wikipedia Genie](https://en.wikipedia.org/wiki/Genie_(world_model)) |
| déc. 2024 | MIDiA : attitude des joueurs envers l'IA = « apathy, not outrage » | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| jan. 2025 | CES : Krafton + NVIDIA présentent PUBG Ally et Smart Zoi | — | [Wikipedia Krafton](https://en.wikipedia.org/wiki/Krafton) |
| 2025 | Enquête GDC : 52 % des devs interrogés travaillent dans une entreprise qui utilise la GenAI ; 30 % des devs la voient négativement (18 % un an plus tôt) | 3 000 répondants | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| 27-28 mars 2025 | inZOI en accès anticipé | 1 M de ventes en 1 semaine ; pic 77 325 (SteamCharts) / 87 377 (Wikipedia) | [SteamCharts](https://steamcharts.com/app/2456740), [Wikipedia inZOI](https://en.wikipedia.org/wiki/InZOI) |
| printemps 2025 | fly.pieter.com : simulateur de vol multijoueur navigateur « 100% made with AI » | F-16 à 29,99 $, publicités in-game | [fly.pieter.com](https://fly.pieter.com) |
| mai 2025 | Vague d'avis négatifs sur inZOI après l'annonce GenAI de Krafton | — | [Wikipedia inZOI](https://en.wikipedia.org/wiki/InZOI) |
| juil. 2025 | Fin de la grève SAG-AFTRA jeu vidéo (presque 1 an), contrôle accru des voix IA | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| 5 août 2025 | Genie 3 : 720p, 24 fps, cohérence de quelques minutes, mémoire ~1 min | preview recherche limitée | [DeepMind](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/) |
| oct. 2025 | Character.ai interdit le chat aux moins de 18 ans (effectif le 25 nov. 2025) | — | [Wikipedia Character.ai](https://en.wikipedia.org/wiki/Character.ai) |
| 30 oct. 2025 | Arc Raiders (voix TTS pour certains PNJ) | pic Steam 465 097 ; 14 M de ventes en fév. 2026 | [SteamCharts](https://steamcharts.com/app/1808500), [Wikipedia Arc Raiders](https://en.wikipedia.org/wiki/Arc_Raiders) |
| 14 nov. 2025 | Where Winds Meet global (PC/PS5) avec PNJ à chat IA texte et voix | pic Steam 249 851 ; 15 M de joueurs en 1 mois ; 100 M cumulés en août 2026 | [Steam](https://store.steampowered.com/app/3564740/), [SteamCharts](https://steamcharts.com/app/3564740), [Wikipedia](https://en.wikipedia.org/wiki/Where_Winds_Meet) |
| déc. 2025 | Quantic Foundry : 85 % des joueurs sous la neutralité sur la GenAI, 63 % à l'extrême négatif | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| 2025 | Clair Obscur perd 2 Indie Game Awards (textures IA provisoires non livrées) | — | idem |
| 29 jan. 2026 | Project Genie (Genie 3, puis Genie 4 selon Wikipedia) ouvert aux abonnés Google AI Ultra via Google Labs ; sessions **plafonnées à 60 s** ; des actions d'éditeurs reculent (Unity citée dans un titre Bloomberg) | — | [Wikipedia Genie](https://en.wikipedia.org/wiki/Genie_(world_model)) |
| 2026 | Enquête GDC : 40 % des devs utilisent la GenAI ; « encore plus » la jugent nuisible (Eurogamer, nov. 2026) | 2 300 répondants | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| 2026 | Bain : 14 % des joueurs « nettement plus à l'aise » avec l'IA, 28 % « un peu plus » | — | idem |
| mars 2026 | Embark (Arc Raiders) réenregistre certaines lignes IA avec des acteurs humains pour cause d'écart de qualité | — | [Wikipedia Arc Raiders](https://en.wikipedia.org/wiki/Arc_Raiders) |
| mars → sept. 2026 | DLSS 5 (NVIDIA) critiqué comme « AI slop » par une partie des devs et joueurs | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| avr.-mai 2026 | Cursor Vibe Jam 2026 : au moins 90 % de code IA, plus de 50 000 $ de prix (2025 : 17 500 $) | — | [vibejam.com](https://vibejam.com/) |
| juil. 2026 | Alerte d'analyste (GamesRadar, 14 juil. 2026) : le vibe-coding de clones menace les vitrines comme Steam | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| août 2026 | Voyage (successeur d'AI Dungeon / Heroes, Latitude) ouvert à tous | — | [Wikipedia AI Dungeon](https://en.wikipedia.org/wiki/AI_Dungeon) |
| oct. 2026 (12 oct. selon l'intro de l'article) | Character.ai en Chapter 11, accord de cession d'actifs à Disney pour 20 M$ (une référence de l'article évoque aussi « 60 M$ pour embaucher 66 employés » : montant total non vérifié) | coûts élevés + passifs liés aux litiges | [Wikipedia Character.ai](https://en.wikipedia.org/wiki/Character.ai) |
| oct. 2026 | Claude aurait décompilé et refait des jeux existants (*Halo* à 128 joueurs) ; Anthropic ajoute des garde-fous | — | [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games) |
| nov. 2026 | Big Walk (House House) review-bombé pour environ 0,1 % de code assisté par IA (correctif d'une librairie Unity tierce ; Ars Technica, 11 nov. 2026) | — | idem |

---

## Analyse détaillée

Les notes /10 sont **notre évaluation** à partir des données et des avis joueurs collectés, pas des moyennes officielles.

### 1. AI Dungeon (Latitude), 2019 → 2026 : le pionnier qui a tout découvert, en mal

**Contexte & chiffres [FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/AI_Dungeon))
- Le projet naît d'un hackathon en mars 2019. La version 2 sur GPT-2 sort en décembre 2019 et fait 100 000 joueurs en une semaine. Le passage à GPT-3 (« Dragon », réservé au premium) en 2020 l'amène à 1,5 M de joueurs en juin 2020.
- Les coûts ont explosé immédiatement : plus de 20 000 $ de bande passante en quelques jours forcent un arrêt temporaire. Le financement passe d'abord par Patreon (~15 000 $/mois), puis par un seed de 3,3 M$ en février 2021.
- En avril 2021, un filtre automatique contre les contenus sexuels impliquant des mineurs arrive avec un **modérateur humain qui lit les histoires privées**. Les faux positifs s'accumulent (« eight-year-old laptop » a été lu comme un âge), suivis d'une vague de review bombing et de critiques sur le manque de communication.
- Ensuite viennent la pub (juin 2022, retirée fin 2022 après backlash), le retrait de Steam (mars 2024), puis le pivot vers Heroes → Voyage, ouvert à tous en août 2026.

**Pourquoi ça a marché puis décliné [ANALYSE]**
- *Haut* : la promesse « tu peux tout faire » était réellement nouvelle et l'effet wow viral. La communauté de créateurs de scénarios était forte.
- *Bas* : (1) aucune structure ludique (pas de règles, de stakes ni de progression), donc une rétention fondée sur la nouveauté. (2) La dépendance à un fournisseur de modèle qui impose ses règles de contenu. (3) Une modération faite *après coup*, perçue comme une trahison de la vie privée. (4) Un coût variable par joueur, sans monétisation calibrée dessus, qui a mené à l'« énergie » puis à la pub.

| Pilier | Note | Haut | Bas |
|---|---|---|---|
| DA & graphismes | 2 | — | texte brut, images tardives |
| Level design & monde | 3 | monde infini | aucune géographie persistante |
| Conception globale | 4 | sandbox narratif inédit | pas de jeu, juste une conversation |
| Mécaniques cœur | 3 | liberté d'action | aucune règle, aucun enjeu |
| Équilibrage | 1 | — | inexistant |
| Contenu | 8 | infini, scénarios communautaires | qualité aléatoire, incohérences |
| Progression / rétention | 2 | — | nouveauté qui s'épuise |
| Histoire & narration | 6 | émergente, parfois brillante | oublis, hallucinations |
| Univers & identité | 3 | — | générique |
| Technique & perf | 4 | — | latence, coûts, pannes |
| Audio | 1 | — | — |
| Économie & monétisation | 3 | Patreon, abonnement premium | énergie, puis pub rejetée |
| Social & communauté | 5 | partage de scénarios, multijoueur 2020 | scandale vie privée |
| Gestion live & com | 2 | — | communication jugée absente en 2021 |
| Onboarding | 8 | taper du texte, c'est tout | — |
| Business & timing | 8 | premier sur GPT-2/3 | dépendance fournisseur |

**Voix des joueurs** : les avis directs n'ont pas pu être collectés (retrait de Steam, pas de recherche). Les faits documentés montrent un rejet massif du filtre et de la lecture humaine des histoires privées (review bombing, [Wikipedia](https://en.wikipedia.org/wiki/AI_Dungeon)). **[FAIT]**

---

### 2. Infinite Craft (neal.fun), 2024 : le modèle « IA canonisée » qui marche

**Contexte & chiffres [FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Infinite_Craft))
- Sorti sur le web le 31 janvier 2024, puis sur iOS (fin avril 2024) et Android (21 mai 2024). Il utilise Llama 2 et Mistral pour créer les éléments et leurs emojis.
- **Mécanisme clé** : quand on combine deux éléments, le jeu consulte d'abord sa base. S'il trouve la paire, il renvoie le résultat. Sinon, l'IA génère un nouvel élément, puis le **sauvegarde**. La même paire donne donc toujours le même résultat pour tout le monde, et les requêtes IA sont fortement réduites.
- Selon l'auteur (propos rapportés par le New York Times, cités par Wikipedia), plus de 300 M de recettes sont créées chaque jour. Le jeu marque d'un label « First Discovery » l'élément qu'un joueur est le premier au monde à créer (confirmé par l'article Wikipedia, 2026-12-03).

**Pourquoi ça a marché [ANALYSE]**
- La boucle tient en 2 secondes : glisser, combiner, être surpris. Il y a zéro onboarding.
- L'IA est **le contenu**, mais dans un cadre fermé et déterministe : c'est une seule opération (A + B → C) avec une sortie courte (un nom et un emoji).
- Le cache global transforme un coût variable en coût décroissant. Il crée aussi un **monde partagé canonique**, sur lequel on peut chasser les découvertes et construire des guides et des records.
- Les « First Discovery » produisent un effet social (on partage ses découvertes) sans multijoueur.
- *Limite* : pas de méta-progression, ce qui donne un jeu de session courte et de vagues virales.

| Pilier | Note | Haut | Bas |
|---|---|---|---|
| DA | 5 | minimaliste, emojis | — |
| Conception | 9 | boucle unique, ultra lisible | profondeur limitée |
| Mécaniques | 7 | combinaison + surprise | répétitive à la longue |
| Contenu | 10 | quasi infini, canonique | qualité sémantique variable |
| Rétention | 5 | chasse aux découvertes | pas d'objectifs long terme |
| Technique | 9 | cache = coût et latence maîtrisés | — |
| Social | 6 | découvertes partagées | pas d'interaction directe |
| Onboarding | 10 | immédiat | — |
| Business & timing | 9 | navigateur, viral, gratuit | monétisation faible (non documentée) |

**Voix des joueurs** : non collectée faute de recherche. Les critiques citées par Wikipedia relèvent de la presse et sont exclues comme opinion. **À retenir : c'est le seul jeu IA-natif à succès de masse, et il fonctionne justement parce que l'IA y est contrainte, mise en cache et partagée.** **[ANALYSE]**

---

### 3. Where Winds Meet (NetEase / Everstone), 2024-2026 : l'IA PNJ comme garniture d'un blockbuster

**Contexte & chiffres [FAIT]**
- Open-world wuxia free-to-play sur PC, PS5, mobile et Xbox. Lancé en Chine fin 2024 et début 2025 (40 M de joueurs en juillet 2025), puis à l'international le 14 novembre 2025 (15 M de joueurs en un mois, 100 M cumulés en août 2026) ([Wikipedia](https://en.wikipedia.org/wiki/Where_Winds_Meet)).
- La déclaration IA sur Steam mentionne des « AI-driven NPC text and voice chat » qui répondent en temps réel, et une génération de visage optionnelle à partir d'images ou d'audio ([Steam](https://store.steampowered.com/app/3564740/)).
- Les avis Steam sont « Very Positive » : 86 % sur 66 042 avis anglais, 88 % sur 30 jours ([Steam](https://store.steampowered.com/app/3564740/)).
- Concurrence Steam : pic de 249 851 en novembre 2025, puis 153 471 de moyenne en novembre 2025, 49 045 en janvier 2026 et 11 108 en novembre 2026, soit **-93 % de moyenne en 12 mois** ([SteamCharts](https://steamcharts.com/app/3564740)). Une grande partie de la base est sur mobile et console.
- Monétisation : la direction revendique un F2P cosmétique sans pay-to-win. Plus de 60 % des joueurs actifs jouent en multijoueur et plus de 30 % font du PvP (début 2026) ([Wikipedia](https://en.wikipedia.org/wiki/Where_Winds_Meet)).

**Le rôle de l'IA [FAIT + ANALYSE]**
- Le chat IA sert à bâtir l'amitié avec des PNJ, et parfois à résoudre des quêtes de persuasion. C'est une *activité secondaire* parmi des dizaines d'autres.
- Des joueurs auraient repéré des dialogues qu'ils pensaient générés par chatbot **(non vérifié : l'article Wikipedia Where Winds Meet consulté le 2026-12-03 ne contient aucune mention de l'IA, des chatbots ou des PNJ IA)**.

**Voix des joueurs (avis Steam les plus utiles, anglais)** ([avis Steam](https://steamcommunity.com/app/3564740/reviews/?browsefilter=toprated&filterLanguage=english))
- **[OPINION MAJ.]** Les 11 avis les plus utiles visibles (relevé du 2026-12-03) sont tous positifs. Ils saluent le combat, les visuels, le F2P honnête (« I never once felt pushed to spend money », joueur à ~1 890 h) et la variété du contenu annexe.
- **[OPINION MIN. mais positive]** Le chat IA est décrit comme « pretty basic », avec l'avertissement « don't expect deep conversations », tout en permettant de « gain friendship with NPCs » (joueur 费尔尼, ~617 h, recommandé). Un autre (« a passerby », ~1 160 h) parle d'une « Interesting incorporation of AI for NPCs ».
- **[OPINION récurrente, négative]** La critique porte sur la *voix* : « English voices aren't great; many sound AI generated » (le même joueur « a passerby », pourtant positif sur le chat IA). Les autres reproches visent les menus confus, la progression time-gated et un coop qui ne partage pas les déblocages.
- Sur le forum Steam, aucun des 15 premiers sujets actifs ne parle de l'IA PNJ ([discussions](https://steamcommunity.com/app/3564740/discussions/)). **C'est un non-sujet pour les joueurs restants.**

| Pilier | Note | Haut | Bas |
|---|---|---|---|
| DA & graphismes | 9 | « visually stunning » | — |
| Monde | 9 | open-world dense | — |
| Mécaniques cœur | 8 | combat salué | vol « janky » |
| Contenu | 9 | énorme volume d'annexes | — |
| Progression | 6 | — | time-gating |
| Technique | 7 | multiplateforme | — |
| Audio / voix | 5 | — | voix anglaises « sound AI generated » |
| Monétisation | 8 | cosmétique, perçue honnête | — |
| Social | 7 | 60 % jouent en multijoueur | coop mal partagé |
| Onboarding | 5 | — | menus confus |
| **Feature IA** | 6 | nouveauté, bien intégrée | basique, peu profonde |

**À retenir [ANALYSE]** : une IA conversationnelle **bornée** (effets limités à l'amitié et à quelques quêtes) ne coûte rien en réputation quand le jeu est bon. Elle ne fait pas non plus vendre le jeu : personne ne le recommande *pour* ça.

---

### 4. inZOI (Krafton), 2025-2026 : l'IA vitrine d'un jeu creux

**Contexte & chiffres [FAIT]**
- Accès anticipé le 27-28 mars 2025, 1 M de ventes en une semaine (record Krafton) et un pic de 77 325 joueurs selon [SteamCharts](https://steamcharts.com/app/2456740) (87 377 selon [Wikipedia](https://en.wikipedia.org/wiki/InZOI) ; l'écart n'est pas résolu).
- Moyenne de joueurs : 9 417 en avril 2025, 1 160 en juillet 2025, puis entre 1 400 et 2 900 tout au long de 2026 (2 104 en novembre 2026), soit **environ -78 % depuis le premier mois complet** ([SteamCharts](https://steamcharts.com/app/2456740)).
- Avis Steam : 79 % positifs sur 14 809 (« Mostly Positive ») au global, 85 % sur les 30 derniers jours ([Steam](https://store.steampowered.com/app/2456740/inZOI/)).
- **Déclaration IA Steam** : textures, objets 3D générés depuis une image, mouvements générés depuis une vidéo, musique IA par défaut, images IA, et un **sLM « Smart Zoi » (Qwen3.5-0.8B)** pour l'autonomie et les « pensées » des Zois ([Steam](https://store.steampowered.com/app/2456740/inZOI/)).
- En mai 2025, une vague d'avis négatifs a suivi l'annonce GenAI de Krafton ([Wikipedia](https://en.wikipedia.org/wiki/InZOI)).

**Voix des joueurs (avis Steam négatifs les plus utiles)** ([négatifs](https://steamcommunity.com/app/2456740/negativereviews/?browsefilter=toprated&filterLanguage=english), [positifs](https://steamcommunity.com/app/2456740/positivereviews/?browsefilter=toprated&filterLanguage=english))
- **[OPINION MAJ. chez les négatifs] Le jeu est vide.** On lit « a beautiful shell with very little inside » (RottenBoy, 49 h), « There's simply nothing to play for » (JustAGamer, 6,9 h) et « nothing else to do in the game - literally » (27 h).
- **[OPINION MAJ.] L'autonomie IA déçoit.** « Zois just run around and change outfits with no logic » (49 h) et « interactions doesn't feel organic » (21,7 h). **Le LLM local n'a pas suffi à rendre les personnages vivants.**
- **[OPINION forte] Le rejet de l'IA est explicite.** Les avis évoquent une impression « inhuman and soulless », des textes qui sonnent comme « an email from HR written by chatGPT », de l'« AI slop » qu'on agite sous le nez du joueur, et accusent Krafton de mentir sur son usage de l'IA (zevulon, 22 h). Les textures générées sont jugées « terrible », et les objets image-vers-3D sont décrits comme des « molten plastic » (Chubi, 22,7 h).
- **[OPINION MIN.]** DaekTwentri (21,7 h) apprécie les objets et emotes générés.
- **[OPINION MAJ. chez les positifs]** Les points forts cités sont les graphismes, la personnalisation, le monde ouvert, la suppression de Denuvo, le modding et le fait d'avoir le contenu des DLC Sims inclus. **Aucun avis positif utile ne cite les features IA.**
- Côté confiance, un joueur reproche à inZOI d'avoir « doubled down on data harvesting ». Les joueurs se méfient de la collecte de données.

| Pilier | Note | Haut | Bas |
|---|---|---|---|
| DA & graphismes | 9 | UE5, « huge step up from The Sims 4 » | textures IA moquées |
| Monde | 6 | monde ouvert sans chargement | « empty and dead » |
| Conception | 4 | — | pas de but |
| Mécaniques | 4 | création de personnage | karma « annoying » |
| Équilibrage | 4 | — | progression « heavily unbalanced » |
| Contenu | 5 | DLC gratuits, modding | rythme jugé lent |
| Rétention | 3 | — | -78 % de moyenne |
| Narration & univers | 3 | — | « soulless » |
| Technique | 6 | — | bugs (ménage, mariages) |
| Monétisation | 6 | prix vs Sims | FOMO, référencement |
| Gestion live | 6 | retrait Denuvo salué | annonce IA → review bomb |
| **Feature IA** | 3 | outils de création | autonomie illogique, assets IA moqués |
| Business & timing | 8 | lancement record | promesse > produit |

**À retenir [ANALYSE]** : vendre l'IA comme promesse centrale (« des personnages qui pensent ») crée une attente que les petits modèles ne tiennent pas. Quand la promesse échoue, l'IA devient le bouc émissaire de tout ce qui est « sans âme ».

---

### 5. Arc Raiders (Embark), 2025-2026 : le contre-exemple, l'IA tolérée dans un jeu excellent

**[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Arc_Raiders), [SteamCharts](https://steamcharts.com/app/1808500))
- Certains PNJ ont des voix TTS, construites à partir d'enregistrements d'acteurs sous contrat. Embark nie faire de la « GenAI ».
- Nexon a déclaré qu'il faut supposer que toutes les entreprises de jeu utilisent l'IA. En réaction, des indés ont affiché publiquement « no AI ».
- En mars 2026, le CEO d'Embark a indiqué que certaines lignes IA ont été **réenregistrées par des humains** à cause d'un écart de qualité notable.
- Le jeu atteint 4 M de ventes le 11 novembre 2025 et 14 M en février 2026. Pic Steam : 465 097 (SteamCharts ; 250 000 dès le jour du lancement, et plus de 700 000 simultanés toutes plateformes confondues le 10 novembre 2025 selon Embark, via Wikipedia). Moyenne : 264 k en novembre 2025, 241 k en janvier 2026, 69 k en octobre 2026, 39 k en novembre 2026.

**À retenir [ANALYSE]** : la polémique IA n'a pas freiné les ventes d'un jeu au gameplay excellent. Elle a pourtant coûté un travail de réenregistrement. **Les joueurs remarquent l'IA là où l'oreille et l'œil sont experts : voix et visages.**

---

### 6. Jeux « LLM au cœur » de niche : AI Roguelite, et les inconnus du périmètre

**AI Roguelite (Max Loh)** **[FAIT]** ([Steam](https://store.steampowered.com/app/1889620/))
- Accès anticipé en mars 2022, sortie le 25 octobre 2023, 14,79 €. Les avis sont « Very Positive » (82 %) mais ne sont que **626 en tout**.
- Un LLM génère lieux, PNJ, ennemis, objets et recettes. **Le combat est résolu par un jugement de plausibilité de l'IA combiné à un jet de dés contre les stats**, et l'IA écrit le résultat.
- Le joueur peut utiliser un modèle local, un cloud gratuit ou payant, ou sa propre API (OpenRouter, LM Studio). Un abonnement mensuel optionnel débloque des LLM plus coûteux et la génération d'images ; Google Gemini est listé comme service tiers. Avis récents (30 jours) : 81 % positifs sur seulement 11 avis, signe d'une audience résiduelle très faible.
- **Leçon [ANALYSE]** : quand l'IA arbitre le combat, on obtient un jeu « drôle » mais exploitable (« j'attaque avec une bombe nucléaire ») et non compétitif. C'est incompatible avec un tactical PvP.

**Suck Up!, Whispers from the Star, 1001 Nights, Vaudeville, Dead Meat, PUBG Ally, Mecha Break** : **non vérifiés dans cette session** (voir Zones d'ombre). Ce que l'on sait de façon fiable :
- **PUBG Ally** (le « co-playable character » de Krafton et NVIDIA) a été présenté au CES 2025, puis rendu disponible dans PUBG Arcade **deux semaines seulement**, de mi à fin juin 2026 ([Wikipedia Krafton](https://en.wikipedia.org/wiki/Krafton)). **[FAIT]** Un événement temporaire, pas une feature permanente, ce qui suggère une adoption limitée. **[ANALYSE]**
- **Smart Zoi** a été livré dans inZOI (voir ci-dessus) avec un modèle de 0,8 Md de paramètres exécuté localement. **[FAIT]**

---

### 7. Character.ai, 2021-2026 (adjacent) : le coût réel du conversationnel ouvert

**[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Character.ai))
- 3,5 M de visiteurs par jour en janvier 2024, en majorité des 16-30 ans. Valorisation d'environ 1 Md$ en mars 2023, abonnement à 9,99 $/mois.
- Plusieurs procès liés à des suicides d'adolescents, dont l'un a été réglé avec Google en janvier 2026. Poursuites d'États (Kentucky, Pennsylvanie).
- Modération resserrée : modèle dédié aux moins de 18 ans en décembre 2024, puis **interdiction du chat aux mineurs** le 25 novembre 2025. Des utilisateurs se sont plaints de bots devenus « too restrictive ».
- **Octobre 2026 : Chapter 11** (12 octobre selon l'introduction de l'article), accord de cession d'actifs à Disney pour 20 M$, au motif de coûts élevés et de passifs liés aux litiges. Une référence du même article titre sur « 60 M$ pour embaucher 66 employés » de Character.ai : le montant global de l'opération reste **non vérifié** (pas de recherche web possible pour recouper).

**À retenir [ANALYSE]** : un PNJ conversationnel *ouvert* est un produit à haut risque juridique (mineurs, contenus, dépendance affective). Pour un MMO grand public avec des mineurs (c'est le public historique de Dofus et Wakfu), il faut **des personnages bornés, sans romance libre, une modération en entrée et en sortie, et des journaux**. Il ne faut jamais en faire une relation affective illimitée.

---

### 8. fly.pieter.com et le vibe-coding, 2025-2026 : ce qu'un solo + IA peut lancer

**[FAIT]**
- [fly.pieter.com](https://fly.pieter.com) est un simulateur de vol multijoueur **dans le navigateur**, « no loading screens », sans gros téléchargement. Deux avions sont gratuits, le F-16 coûte 29,99 $. La page vend aussi de l'espace publicitaire in-game avec la promesse de toucher « 100,000+ people » (affirmation marketing). La page le crédite à « @levelsio + Cursor + ThreeJS » et le dit « 100% made with AI ».
- [vibejam.com](https://vibejam.com/) : Cursor Vibe Jam 2026 en avril 2026. Règle : « At least 90% of the code has to be written by AI ». Jeux web gratuits, sans login ni écran de chargement. Plus de 50 000 $ de prix (25 k$ pour l'or), sponsors Cursor, Bolt, Glif et Tripo3D. L'édition 2025 distribuait 17 500 $.
- Effets pervers : en 2026, le vibe-coding de clones est vu comme une menace pour Steam (juillet 2026), le studio de Moonlighter renonce à montrer une démo par peur du clonage (PC Gamer, 20 octobre 2026), et Anthropic ajoute des garde-fous après des remakes de jeux existants par Claude (octobre 2026) ([Wikipedia](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games)).

**Pourquoi fly.pieter.com a percé [ANALYSE]**
1. Un lien suffit pour jouer : zéro friction, partage instantané sur X.
2. Le « build in public » sur X : l'histoire du dev *est* le marketing.
3. Une monétisation simple : un objet premium et de la pub in-world.
4. L'IA comme récit (« 100% made with AI ») auprès d'une audience tech **qui l'apprécie**. Ce même argument serait toxique auprès des joueurs core (Quantic Foundry, Big Walk).

**Le revers** : les chiffres de revenus annoncés (de l'ordre de 1 M$ d'ARR selon Levels en 2025) n'ont **pas pu être revérifiés**, et la rétention long terme n'est pas documentée. **[NON VÉRIFIÉ]**

---

### 9. World models : Genie 3 / Project Genie, Oasis

**[FAIT]** ([DeepMind](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/), [Wikipedia Genie](https://en.wikipedia.org/wiki/Genie_(world_model)), [Wikipedia AI in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games))
- **Genie 3** (août 2025) : 720p, 24 fps en temps réel, cohérence de quelques minutes, mémoire visuelle d'environ une minute. Le texte peut déclencher des événements (météo, objets). Limites : peu d'actions, multi-agents « open challenge », texte illisible sauf s'il est fourni, sessions de quelques minutes.
- **Project Genie** (29 janvier 2026, Google Labs, abonnés Google AI Ultra ; donne désormais accès à Genie 3 et Genie 4 selon Wikipedia) : exploration **plafonnée à 60 s**, parce que le modèle autorégressif est trop coûteux pour des sessions plus longues. Des actions d'éditeurs de jeux, dont Unity, ont reculé à l'annonce. Un critique juge 24 fps trop faible. Le modèle refuse les personnages Disney. Une section sur Genie 4 (annoncé le 27 octobre 2026) est marquée « citation needed ».
- **Oasis** (Minecraft généré image par image, novembre 2024) **n'a pas de permanence des objets** : il ne stocke aucun état.

**Verdict pour un MMO [ANALYSE]** : un MMO exige un état serveur autoritaire, persistant, partagé, déterministe et auditable (économie, combats, propriété des objets). Les world models génèrent de la *vidéo jouable*, pas de l'*état*. Il ne faut pas les envisager comme moteur avant 2030. On peut en revanche s'en servir pour l'idéation de DA, des « visions » de zones et des trailers.

---

### 10. L'outillage agentique, état de l'art fin 2026

| Outil | Ce que ça fait | Maturité | Source |
|---|---|---|---|
| **Blender MCP** | Pilote Blender par LLM : objets, matériaux, rendu multi-vues pour auto-vérification, Python arbitraire, import Poly Haven / Sketchfab / Poly Pizza, génération 3D via Hyper3D Rodin, Meshy, Tripo, Hunyuan3D, scènes World Labs, images et vidéo via fal. Clients : Claude Code, Codex, Cursor… | ~37 k étoiles. Socket sans authentification, timeouts, gros prompts à découper | [GitHub](https://github.com/ahujasid/blender-mcp) |
| **Unity MCP** (Coplay) | Scènes, GameObjects, scripts C#, assets, tests, profiling, build, validation Roslyn ; 50 outils | ~16,4 k étoiles | [GitHub](https://github.com/CoplayDev/unity-mcp) |
| **Godot MCP** | Lancer l'éditeur ou le projet, lire la sortie debug, créer des scènes et nœuds, sprites, MeshLibrary/GridMap, UID | ~6,9 k étoiles ; plus limité | [GitHub](https://github.com/Coding-Solo/godot-mcp) |
| **PixelLab** | Sprites pixel art, animations (squelette, texte), **rotations en 4/8 directions, isométrique**, tilesets top-down et side, plugin Aseprite, **serveur MCP** (Claude Code, etc.) | prix non affichés | [pixellab.ai](https://www.pixellab.ai/) |
| **Retro Diffusion** | Pixel art sur vraie grille, 84 styles, personnages, tilesets (dès 0,06 $), animations (dès 0,10 $), 3D low-poly texturée, entraînement de style sur ses propres images, **API REST et MCP**. RD Lite 0,05 $, Core 0,10 $, Pro 0,18 $ par image | données d'entraînement non documentées | [retrodiffusion.ai](https://www.retrodiffusion.ai/) |
| **fal (MCP)** | Images, vidéo, 3D, audio via une connexion ; utilisé aussi par Blender MCP | disponible dans notre environnement | [GitHub Blender MCP](https://github.com/ahujasid/blender-mcp) |

**Lecture [ANALYSE]**
- **Les agents de code excellent sur les stacks texte** : TypeScript/JS, Three.js, PixiJS, Phaser, serveurs Node, Bun, Go ou Rust. fly.pieter.com et l'ensemble du Vibe Jam sont du web. Un moteur dont les scènes sont du **texte diffable** (Godot `.tscn`, ou du code pur) convient mieux à un agent qu'un éditeur binaire. Unity MCP compense cela par 50 outils, mais avec une boucle éditeur plus lourde.
- **La cohérence visuelle est le vrai problème de l'art IA**, et c'est l'origine du « slop » reproché à inZOI. Il existe trois parades réalistes pour un solo :
  1. **Pipeline 3D → sprites** : modèles low-poly (générés par Hunyuan3D, Tripo ou Meshy via Blender MCP, ou modélisés en code), rendus par Blender en 8 directions isométriques avec un shader unique (toon ou pixel). La cohérence est garantie par le *rendu*, pas par le générateur. C'est la technique historique des jeux iso 2D.
  2. **Pixel art génératif contraint** : PixelLab ou Retro Diffusion avec un style entraîné sur un petit corpus validé, une palette imposée et des rotations automatiques.
  3. **Vectoriel/procédural en code** (SVG, shaders) : DA géométrique et stylisée, 100 % déterministe, idéale pour des agents. Plafond artistique plus bas mais identité forte possible.
- **L'équilibrage par simulation** est l'usage d'IA le plus sous-exploité pour un tactical. Un moteur de combat headless et déterministe permet à des agents de lancer des millions de combats IA contre IA, de détecter les combos cassés et de proposer des patchs chiffrés. Rien dans les sources n'indique qu'Ankama le fasse à cette échelle **[NON VÉRIFIÉ]**.

---

### 11. Coûts d'inférence, latence, modération : les ordres de grandeur

**Prix API Claude [FAIT]** (revérifiés le 2026-12-03 sur la page officielle [platform.claude.com/docs/en/about-claude/pricing](https://platform.claude.com/docs/en/about-claude/pricing) ; anthropic.com/pricing redirige désormais vers claude.com/pricing) :

| Modèle | Entrée $/M tokens | Sortie $/M tokens | Lecture cache $/M | Batch (entrée / sortie) |
|---|---|---|---|---|
| Claude Haiku 5.5 (prompts ≤ 100 000 tokens) | 0,10 | 0,50 | 0,01 | 0,05 / 0,25 |
| Claude Haiku 5.5 (prompts > 100 000 tokens) | 0,50 | 2,50 | 0,05 | 0,25 / 1,25 |
| Claude Sonnet 5.5 | 2,00 | 10,00 | 0,10 | 1 / 5 |
| Claude Opus 5.5 | 4,00 | 20,00 | 0,20 | 2 / 10 |

L'API Batch coûte 50 % de moins (asynchrone) et se cumule avec le cache de prompt (lecture à 0,1x du prix d'entrée pour Haiku 5.5, 0,05x pour Sonnet/Opus 5.5). Attention : les modèles Claude 4.7 et suivants utilisent un tokenizer qui produit environ 30 % de tokens de plus pour le même texte, à intégrer dans les estimations.

**Calcul type pour un PNJ conversationnel [ANALYSE]**
- Un échange compte environ 1 500 tokens d'entrée (persona et contexte, en grande partie en cache) et 150 de sortie. Avec Haiku 5.5, cela fait 0,00015 $ + 0,000075 $, soit **environ 0,0002 $**.
- 10 000 joueurs actifs par jour à 20 échanges donnent 200 000 échanges, soit environ 45 $/jour et **environ 1 350 $/mois** (moins avec le cache).
- 100 000 joueurs actifs par jour : environ 13 500 $/mois. C'est supportable seulement si l'ARPDAU le couvre largement, d'où l'intérêt de réserver la feature à l'abonnement ou de la plafonner.
- **Alternative locale** : inZOI embarque Qwen3.5-0.8B côté client ([Steam](https://store.steampowered.com/app/2456740/inZOI/)). Le coût serveur est nul, mais la qualité est faible (« no logic », « not organic » dans les avis) et le modèle peut être extrait ou jailbreaké côté client.
- **Point crucial pour notre projet** : l'abonnement Claude du développeur sert d'abord à *construire* le jeu avec des agents. Le runtime passe par l'API, facturée à l'usage, et doit à terme être financé par le jeu. D'où la stratégie « IA au build, cache au runtime ». **[ANALYSE]**
- **Nuance importante (ajout vérification) [FAIT]** : selon la page tarifaire officielle, les plans Max (100 $/mois), Ultra (200 $/mois) et Team incluent des **crédits API mensuels** (respectivement 100 $, 200 $ et jusqu'à 500 $ mutualisés) ([claude.com/pricing](https://claude.com/pricing), [doc tarifs](https://platform.claude.com/docs/en/about-claude/pricing)). Au tarif Haiku 5.5 ci-dessus, 100 $ de crédits couvrent environ **440 000 échanges PNJ par mois** (calcul à 0,000225 $ l'échange, sans cache), soit de quoi financer une alpha, une bêta fermée ou une Chronique nocturne en Batch **sans dépense supplémentaire**. **[ANALYSE]**

**Latence [ANALYSE]**
- Le tour par tour est **le genre le plus tolérant à la latence LLM** : 1 à 2 secondes de « réflexion » d'un PNJ ou d'un MJ passent inaperçues pendant une phase de préparation, alors qu'elles cassent un jeu d'action.
- Le combat tactique PvP doit rester **100 % déterministe, sans LLM** : équité, rejouabilité, anti-triche, e-sport.

**Modération [FAIT + ANALYSE]**
- Il y a deux précédents documentés : AI Dungeon (filtre et lecture humaine, scandale vie privée) et Character.ai (mineurs, procès, faillite). Un troisième, Where Winds Meet (des joueurs identifieraient des dialogues de chatbot), est **non vérifié**.
- Pour un MMO avec des mineurs, les règles à appliquer sont :
  - personas fermées ;
  - aucun contenu sexuel ou romantique libre ;
  - filtres en entrée et en sortie ;
  - journaux conservés selon le RGPD et annoncés ;
  - l'IA ne peut **ni donner d'objets ni modifier l'économie** hors règles serveur ;
  - signalement en un clic.

---

### 12. Le sentiment des joueurs envers l'IA : la carte

| Segment | Attitude | Preuve |
|---|---|---|
| Joueurs « core » et communautés indé | **Hostile**, parfois punitif même pour un usage invisible | Quantic Foundry : 85 % sous la neutralité, 63 % à l'extrême ; Big Walk review-bombé pour 0,1 % de code ; Clair Obscur privé de 2 prix ; vague négative sur inZOI en mai 2025 ([Wikipedia](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games), [Wikipedia inZOI](https://en.wikipedia.org/wiki/InZOI)) |
| Grand public | **Apathique**, de plus en plus à l'aise | MIDiA déc. 2024 « apathy, not outrage » ; Bain 2026 : 42 % plus à l'aise ; Arc Raiders 14 M ; Where Winds Meet 86 % positif avec chat IA |
| Développeurs | **Usage croissant, opinion dégradée** | GDC 2025 : 52 % des devs travaillent dans une entreprise qui utilise la GenAI, 30 % des devs négatifs ; GDC 2026 : 40 % l'utilisent, « encore plus » la jugent nuisible |
| Audience tech / X / builders | **Enthousiaste** : l'IA est un argument | fly.pieter.com « 100% made with AI », Vibe Jam |

**Ce qui déclenche le rejet [OPINION MAJ., avis Steam]**
1. Un artisanat perceptible remplacé : **voix** (« sound AI generated »), **textures et objets** (« molten plastic »), **texte fade** (« email from HR written by chatGPT »).
2. Une **promesse IA plus grande que le jeu** (inZOI).
3. Un **mensonge ou flou sur l'usage** (« Krafton lying about their use of AI »).
4. La collecte de données perçue (« data harvesting »).

**Ce qui est accepté ou apprécié**
1. L'IA *comme mécanique* claire et ludique (Infinite Craft, le chat d'amitié de Where Winds Meet).
2. L'IA invisible au service d'un jeu excellent, ou des outils de création optionnels.
3. La transparence et la qualité (Embark réenregistre, Valve impose la déclaration).

---

## Patterns transversaux

1. **« L'IA ne sauve pas un jeu, elle peut le couler. »** Tous les succès (Where Winds Meet, Arc Raiders) ont d'abord un gameplay de premier ordre. L'échec emblématique (inZOI) est un jeu vide « porté » par une promesse IA. **[ANALYSE, appuyée par les chiffres SteamCharts et les avis]**
2. **Plus l'IA est contrainte, plus elle réussit.** Infinite Craft (A + B → C, sortie courte, cache) a battu AI Dungeon (liberté totale), et AI Roguelite reste niche (626 avis). La forme gagnante combine **une entrée fermée, une sortie courte, une validation par des règles et la persistance**.
3. **Le cache partagé transforme l'IA en monde.** Générer une fois puis canoniser pour tous rend l'IA compatible avec un MMO : même réalité pour tous, coût marginal décroissant, prestige de la « première découverte ».
4. **La décroissance d'audience est la norme**, IA ou pas. Sur 12 mois : Where Winds Meet -93 %, Arc Raiders -85 %, inZOI -78 % (moyennes Steam). Les jeux IA-natifs n'échappent pas au problème de rétention, et l'IA générative ne le résout pas à elle seule.
5. **La modération est un coût fixe plus un risque existentiel.** Il y a deux faillites ou crises majeures dans le conversationnel ouvert (AI Dungeon 2021, Character.ai 2026).
6. **La perception compte plus que l'usage réel.** 0,1 % de code a suffi à review-bomber Big Walk, alors que 14 M de joueurs ont acheté Arc Raiders malgré des voix TTS. Le risque se concentre sur ce que le joueur *voit et entend*.
7. **Le navigateur redevient une plateforme de lancement** pour les solos IA (fly.pieter.com, Vibe Jam, Infinite Craft). Dofus a lui-même commencé en Flash dans le navigateur **[FAIT historique connu, non revérifié ici]**.
8. **La saturation est le nouveau risque des jeux vibe-codés.** Les clones IA inondent Steam (2026). La différenciation viendra de l'**identité** (univers, DA, communauté), pas de la capacité à produire.

---

## Leçons concrètes pour notre tactical MMORPG

### À FAIRE
1. **Une IA massive au build, minimale au runtime.** Agents Claude pour le code, les outils, la génération d'assets *sous contrôle*, l'écriture des quêtes *relues*, les tests et l'équilibrage. C'est financé par l'abonnement et sans coût par joueur.
2. **Un moteur de combat tactique 100 % déterministe**, headless, en TypeScript ou Rust, partagé client/serveur. C'est la base de l'équité PvP, du replay, de l'anti-triche et de l'équilibrage par simulation.
3. **Un « laboratoire d'équilibrage » agentique** : des millions de combats IA contre IA par build et par classe, détection des combos dominants, notes de patch chiffrées et publiées. On en fait un argument de transparence : « chaque patch vient avec ses données ».
4. **Le modèle Infinite Craft appliqué au MMO** : la combinaison d'éléments, de runes ou d'ingrédients est générée par LLM **une seule fois**, bornée par un validateur de règles (budget de stats, tags, coûts), puis **canonisée pour tout le serveur** avec le nom du premier découvreur gravé dans le monde (« Sort découvert par X, guilde Y »). On obtient du contenu infini, un coût décroissant, du prestige social et des guides communautaires.
5. **Une Chronique du monde générée** : chaque nuit, des journaux serveur (guerres de guildes, prises de territoires, records, économie) sont transformés par l'API Batch (-50 %) en gazette in-game, en bulletin de héraut ou en fil X automatique. C'est spécifique au MMO, peu coûteux et viral.
6. **Des PNJ conversationnels bornés et optionnels** (modèle Where Winds Meet) : personas fermées, effets limités (réputation, indices, quêtes de persuasion à issues prédéfinies), filtres en entrée et en sortie, pas de romance, plafond par joueur et par jour, désactivables. On les présente comme une *curiosité*, pas comme la promesse.
7. **Une DA cohérente par construction** : pipeline 3D low-poly → rendu Blender iso 8 directions avec shader unique, **ou** pixel art contraint (PixelLab ou Retro Diffusion avec palette et style verrouillés), **ou** DA vectorielle procédurale. Le développeur est le *directeur artistique* qui valide, l'agent produit.
8. **Lancer dans le navigateur en premier** (WebGL/WebGPU, lien jouable, sans installation), Steam ensuite. Faire du build in public sur X et YouTube.
9. **Une transparence IA contrôlée** : déclaration Steam honnête et précise, sans jamais mentir. Positionner le jeu comme « fait par un humain qui dirige des agents », avec l'IA *comme mécanique visible et ludique*.

### À ÉVITER
1. **Un LLM dans la résolution des combats** (piège d'AI Roguelite) : inéquitable, exploitable, non compétitif.
2. **Des voix TTS ou IA pour les PNJ** : c'est le point de rejet le plus sensible (Arc Raiders, Where Winds Meet). Dofus et Wakfu n'ont presque pas de doublage, donc on n'en a pas besoin. On mise sur les onomatopées, la musique et le texte.
3. **Faire de l'IA la promesse marketing principale auprès des joueurs core** (inZOI). L'IA est l'outil ; le jeu, l'univers et la communauté sont la promesse.
4. **Des assets générés non retouchés et incohérents** (« slop », « molten plastic »).
5. **Un chat ouvert type Character.ai** avec un public mineur : risque juridique existentiel.
6. **Dépendre d'un seul fournisseur de modèle au runtime** (leçon d'AI Dungeon) : abstraire l'appel LLM et prévoir des solutions de repli (petit modèle local, contenu pré-généré).
7. **Cloner Wakfu ou Dofus** : saturation des clones IA et garde-fous d'Anthropic contre le remake de jeux existants (octobre 2026). Il faut une identité originale.
8. **Une génération runtime sans cache** : coût linéaire et incohérence entre joueurs.

### IDÉES À VOLER (folles mais réalisables)
- **« Le Grimoire infini »** : un système de sorts combinatoire à la Infinite Craft, canonisé serveur, avec premier découvreur, borné par un budget de stats validé par le moteur tactique et équilibré automatiquement par simulation avant d'entrer dans le jeu.
- **« Le Héraut »** : une gazette et une chronique du serveur générées chaque nuit, avec épisodes « lore » qui intègrent les vrais exploits des guildes dans l'histoire officielle. Les joueurs deviennent des personnages du lore.
- **« Le Boss qui lit la méta »** : chaque semaine, un agent analyse les compositions dominantes et génère une variante de boss ou de donjon (paramètres et patterns IA *pré-validés*) qui les contre. C'est une méta vivante sans LLM en combat.
- **« Le Conteur de donjon »** : des donjons scénarisés assemblés hors-ligne par un agent à partir de briques level-design validées (salles, pièges, mobs), avec du texte d'ambiance généré, relu et mis en cache. Ce n'est pas un MJ temps réel.
- **« Le PNJ qui se souvient »** : quelques PNJ clés gardent une mémoire courte par joueur (résumés stockés). Les échanges sont bornés et optionnels, les effets limités à la réputation et à des indices.
- **« Patch notes vérifiables »** : chaque patch d'équilibrage est publié avec les données de simulation (taux de victoire par compo). C'est un argument de confiance face à l'historique d'Ankama **[à recouper avec le dossier 01-ankama]**.

---

## Zones d'ombre (non vérifié dans cette session)

Le budget de recherche web était épuisé dès le début de la mission. Les points suivants **n'ont pas pu être vérifiés** et ne doivent pas être utilisés comme faits sans recoupement :

- **Suck Up!** (Proxima) : modèle tarifaire par jetons, viralité via des streamers, ventes. Le site officiel n'a pas répondu (erreur TLS).
- **Whispers from the Star** (Anuttacon, studio associé à un cofondateur de miHoYo selon nos connaissances antérieures) : date, ventes, avis Steam, retours sur la durée de vie et la modération. Le site officiel n'a pas répondu et la page Wikipedia est absente.
- **1001 Nights**, **Vaudeville**, **Dead Meat**, **AI2U**, **Mecha Break** (PNJ ACE) : aucune donnée collectée (AI2U est seulement mentionné comme utilisant ChatGPT pour les dialogues).
- **fly.pieter.com** : revenus (≈1 M$ d'ARR annoncé par Levels sur X en 2025, **[NON VÉRIFIÉ]**), pics de joueurs, rétention.
- **Nombre de jeux Steam déclarant de l'IA** (souvenir : plusieurs milliers mi-2025, environ 1 sortie sur 5 en 2025, d'après Totally Human) : **[NON VÉRIFIÉ]**, la page consultée ne contenait pas ces chiffres.
- **Infinite Craft** : nombre de joueurs, existence et chiffres d'une version Steam, monétisation. (La mécanique « First Discovery » est désormais confirmée.)
- **Where Winds Meet** : détails du système de chat IA (modèle utilisé, limites, exploits de persuasion rapportés fin 2025). Seule la déclaration Steam et deux avis le décrivent ici.
- **Écart sur le pic d'inZOI** : 77 325 (SteamCharts) contre 87 377 (Wikipedia), non résolu.
- **Avis directs sur AI Dungeon** (forums Latitude, Discord) : non collectés.
- **Sources X, YouTube et JV.com forums** : non consultées faute de moteur de recherche. La « voix des joueurs » de ce dossier repose **uniquement sur les avis et forums Steam**, ce qui est un biais important.
- **Genie 4** (annoncé le 27 octobre 2026 selon Wikipedia) : section marquée « citation needed ».
- **Les chiffres d'enquêtes** (GDC, Quantic Foundry, MIDiA, Bain) ont été lus *via* Wikipedia, dont l'article porte un avertissement de texte possiblement généré par LLM. Il faut les recouper sur les rapports originaux.
- **Pratiques d'équilibrage d'Ankama** (simulation ou non) : inconnues.
- **Tarifs Claude** : revérifiés le 2026-12-03 sur la documentation officielle. Ils restent susceptibles d'évoluer : à reconfirmer avant tout business plan.
- **Where Winds Meet, dialogues « de chatbot » repérés par des joueurs** : affirmation attribuée à Wikipedia dans la version initiale, introuvable dans l'article consulté. Non vérifié.
- **Character.ai / Disney** : 20 M$ pour les actifs selon le corps de l'article, mais une référence mentionne 60 M$ pour embaucher 66 employés. Montant total non résolu.

**Recommandation** : relancer une passe avec un budget de recherche dédié, ciblant les avis Steam de Suck Up!, Whispers from the Star et 1001 Nights, les vidéos YouTube « why AI games fail », les fils X de @levelsio sur fly.pieter.com, les forums JV.com sur l'IA dans les jeux, et le rapport GDC 2026 original.

---

## Sources

**Données primaires (chiffres, déclarations IA, avis joueurs)**
- https://steamcharts.com/app/2456740 (inZOI)
- https://store.steampowered.com/app/2456740/inZOI/ (déclaration IA, avis)
- https://steamcommunity.com/app/2456740/negativereviews/?browsefilter=toprated&filterLanguage=english
- https://steamcommunity.com/app/2456740/positivereviews/?browsefilter=toprated&filterLanguage=english
- https://steamcommunity.com/app/2456740/discussions/
- https://store.steampowered.com/app/3564740/ (Where Winds Meet, déclaration IA)
- https://steamcharts.com/app/3564740
- https://steamcommunity.com/app/3564740/reviews/?browsefilter=toprated&filterLanguage=english
- https://steamcommunity.com/app/3564740/discussions/
- https://steamcharts.com/app/1808500 (Arc Raiders)
- https://store.steampowered.com/app/1889620/ (AI Roguelite)
- https://fly.pieter.com
- https://vibejam.com/
- https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/
- https://github.com/ahujasid/blender-mcp
- https://github.com/CoplayDev/unity-mcp
- https://github.com/Coding-Solo/godot-mcp
- https://www.pixellab.ai/
- https://www.retrodiffusion.ai/
- Tarifs API Claude (revérifiés le 2026-12-03) : https://platform.claude.com/docs/en/about-claude/pricing et https://claude.com/pricing (crédits API inclus dans Max/Ultra/Team)

**Faits datés (Wikipedia, à recouper)**
- https://en.wikipedia.org/wiki/AI_Dungeon
- https://en.wikipedia.org/wiki/Infinite_Craft
- https://en.wikipedia.org/wiki/Where_Winds_Meet
- https://en.wikipedia.org/wiki/InZOI
- https://en.wikipedia.org/wiki/Arc_Raiders
- https://en.wikipedia.org/wiki/Character.ai
- https://en.wikipedia.org/wiki/Krafton
- https://en.wikipedia.org/wiki/Genie_(world_model)
- https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games
- https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33

---

## Vérification (2026-12-03)

Passe de fact-checking adversariale. **Limite** : le budget WebSearch de la session était épuisé, donc aucune recherche par moteur n'a été possible. La vérification repose sur environ 25 relectures directes (WebFetch) des sources primaires citées et de quelques sources supplémentaires. Aucune source Reddit ou ResetEra n'était présente dans le dossier.

**Affirmations vérifiées et confirmées**
1. **Arc Raiders** : pic Steam 465 097, moyenne 264 430 en nov. 2025 et 39 065 en nov. 2026, soit -85 % ([SteamCharts](https://steamcharts.com/app/1808500)). 4 M de ventes au 11 nov. 2025 et 14 M en fév. 2026, réenregistrement de lignes IA annoncé par Patrick Söderlund en mars 2026, déclaration de Nexon ([Wikipedia](https://en.wikipedia.org/wiki/Arc_Raiders)).
2. **Where Winds Meet** : pic 249 851, moyennes mensuelles de 153 471 (nov. 2025) à 11 108 (nov. 2026), soit -93 % ([SteamCharts](https://steamcharts.com/app/3564740)). 86 % positifs sur 66 043 avis anglais, déclaration IA « AI-driven NPC text and voice chat » ([Steam](https://store.steampowered.com/app/3564740/)). 40 M de joueurs en Chine, 15 M à l'international en un mois, 100 M cumulés en août 2026, plus de 60 % en multijoueur et plus de 30 % en PvP ([Wikipedia](https://en.wikipedia.org/wiki/Where_Winds_Meet)).
3. **inZOI** : pic SteamCharts 77 325 contre 87 377 sur Wikipedia (écart maintenu), moyenne de 9 417 en avril 2025 puis 2 104 en nov. 2026, 1 M de ventes en une semaine, vague d'avis négatifs en mai 2025. La déclaration Steam cite bien « Smart Zoi » sur **Qwen3.5-0.8B** affiné, et 79 % positifs sur 14 811 avis. Les 12 citations d'avis négatifs du dossier ont toutes été retrouvées sur la page des avis les plus utiles.
4. **AI Dungeon** : hackathon en mars 2019 puis sortie en mai 2019, 100 000 joueurs en une semaine, plus de 20 000 $ de bande passante, Patreon d'environ 15 000 $/mois, 1,5 M de joueurs en juin 2020, seed de 3,3 M$ en fév. 2021, « eight-year-old laptop », retrait de Steam le 12 mars 2024, Voyage ouvert à tous le 26 août 2026.
5. **Enquêtes** (via Wikipedia, avec dates des références d'origine) : Quantic Foundry à 85 % et 63 % (Nick Yee, 18 déc. 2025), MIDiA dont le rapport est titré « Apathy, not outrage » (23 déc. 2024), GDC 2025 (52 % sur 3 000 ; négatifs de 18 % à 30 %), GDC 2026 (40 % sur 2 300 ; Eurogamer, 13 nov. 2026), Bain 2026 (14 % et 28 %).
6. **Big Walk** (0,1 % du code, Ars Technica, 11 nov. 2026), **Clair Obscur** (2 Indie Game Awards 2025 perdus), **Claude et les remakes de jeux** (Game Developer, 30 oct. 2026 ; exemple Halo porté à 128 joueurs), **DLSS 5** (critiques dès le 17 mars 2026).
7. **Character.ai** : 3,5 M de visiteurs par jour, interdiction aux mineurs au 25 nov. 2025, accord avec Google en janv. 2026, procès du Kentucky et de la Pennsylvanie, Chapter 11 et 20 M$ de Disney (avec la réserve sur le montant ajoutée plus haut).
8. **Genie 3** : 720p, 24 fps, cohérence de quelques minutes, mémoire d'environ une minute, preview de recherche limitée, 5 août 2025 ([DeepMind](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/)). **Project Genie** : 29 janv. 2026, plafond de 60 s, Genie 4 marqué « citation needed ».
9. **Outillage** : Blender MCP à 37,1 k étoiles, Unity MCP à 16,4 k (« 50 focused MCP tool entrypoints »), Godot MCP à 6,9 k. Retro Diffusion propose 84 styles à 0,05, 0,10 et 0,18 $, une API REST et un MCP hébergé. PixelLab offre les rotations 4/8 directions, l'isométrique et un MCP. Vibe Jam 2026 : au moins 90 % de code IA, plus de 50 000 $ de prix, 17 500 $ en 2025. fly.pieter.com : F-16 à 29,99 $, « 100,000+ people », « 100% made with AI ».
10. **AI Roguelite** : 82 % positifs sur 626 avis, EA le 2 mars 2022, sortie le 25 oct. 2023, 14,79 €, combat résolu par un jugement de plausibilité de l'IA et un jet de dés.
11. **Infinite Craft** : 31 janv. 2024, Llama 2 et Mistral, cache global, « over 300 million recipes » par jour (selon l'auteur, via le NYT), label « First Discovery » confirmé.
12. **Tarifs Claude** : Haiku 5.5 à 0,10 / 0,50 $, Sonnet 5.5 à 2 / 10 $, Opus 5.5 à 4 / 20 $, Batch à -50 %. Le calcul de 0,000225 $ l'échange et d'environ 1 350 $/mois pour 10 000 DAU est confirmé.

**Corrections apportées**
- AI Dungeon : « Dragon » date de juillet 2020, pas de juin (seul l'accès à GPT-3 date du 11 juin 2020).
- GDC 2025 : « 52 % des studios » reformulé en « 52 % des devs travaillent dans une entreprise qui utilise la GenAI ».
- Where Winds Meet : l'affirmation « Wikipedia note que des joueurs ont repéré des dialogues de chatbot » est introuvable dans l'article. Elle est marquée non vérifiée, et le « troisième précédent » de modération a été déclassé.
- Where Winds Meet : le joueur cité pour « pretty basic » est 费尔尼 et non 影月 (classement du 2026-12-03). Il y a 11 avis visibles et non 12. Les citations sur la voix et sur l'« incorporation of AI » viennent du même joueur.
- Tarifs Claude : source corrigée (anthropic.com/pricing redirige), ajout du seuil de 100 000 tokens pour Haiku 5.5, des prix du cache et du Batch, et du tokenizer qui produit environ 30 % de tokens en plus.
- Infinite Craft : « First Discovery » est passé de « non revérifié » à confirmé.

**Données importantes ajoutées**
- **Les plans Max, Ultra et Team incluent 100 à 500 $ de crédits API par mois.** Cela nuance le principe « l'abonnement ne sert pas au runtime » : une alpha ou une bêta avec des PNJ IA ou une Chronique en Batch peut tourner sans coût supplémentaire.
- Arc Raiders : 250 k joueurs simultanés sur Steam le jour du lancement, plus de 700 k toutes plateformes confondues (10 nov. 2025), courbe mensuelle détaillée.
- AI Roguelite : abonnement optionnel et audience résiduelle (11 avis sur 30 jours).
- Character.ai : date du dépôt (12 oct. 2026) et divergence sur le montant Disney.
- Vibe-coding : sources datées (GamesRadar, 14 juil. 2026 ; PC Gamer, 20 oct. 2026 sur le studio de Moonlighter).

**Toujours non vérifié** : Suck Up!, Whispers from the Star, 1001 Nights et les autres jeux listés en Zones d'ombre ; les revenus de fly.pieter.com ; le nombre de jeux Steam déclarant de l'IA ; le rapport Quantic Foundry original (le site a renvoyé une erreur 403) ; les rapports GDC, MIDiA et Bain originaux ; toute voix des joueurs sur X, YouTube ou les forums JV.com.
