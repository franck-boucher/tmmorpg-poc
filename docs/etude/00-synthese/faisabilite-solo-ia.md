# Synthèse : faisabilité technique et opérationnelle d'un tactical MMORPG par un dev solo + agents IA

> **Objet** : dire ce qui est faisable, avec quelle stack, quelle pipeline d'assets, quelle communication sur l'IA, quel scope, quels risques et quelles automatisations. Contexte : successeur spirituel de Dofus/Wakfu, un seul humain, code et assets produits par des agents, cible 2027-2031.
> **Sources** : les dossiers [05-tech-ia](../05-tech-ia/) (lus en entier pour l'architecture, les assets, l'art par le code, les jeux IA-natifs et la faisabilité), les compléments [06-complements](../06-complements/) (capacité de production, juridique, acquisition et perception IA, unit economics, économie, social, combat multijoueur, rétention, marché) et la passe YouTube [07-youtube/tech-mmo-solo-et-outils.md](../07-youtube/tech-mmo-solo-et-outils.md). Aucune nouvelle recherche web.
> **Date** : 4 décembre 2026.
> **Légende** : **[FAIT]** sourcé dans un dossier · **[CALCUL]** dérivé de chiffres sourcés · **[ESTIMATION]** jugement à valider par un spike · **[ARBITRAGE]** choix de la synthèse quand deux dossiers divergent.
> **Limite commune à tout le corpus** : le quota de recherche web était épuisé pour presque tous les dossiers. Les chiffres viennent de lectures directes de sources primaires (SteamCharts, Steam, docs officielles, GitHub, blogs d'éditeurs), mais les avis de devs et de joueurs sur X, YouTube et les forums sont sous-représentés. **Presque toutes les données sur SpacetimeDB viennent de son éditeur.**

---

## TL;DR

1. **Techniquement, c'est faisable. Commercialement, le mur est ailleurs.** Un tactical au tour par tour sur grille est le cas serveur le plus simple qui existe : pas de prédiction, pas de rollback, quelques événements par minute et par joueur. Les MMO de 1 à 4 personnes sont la norme historique (RuneScape, Tibia, Dofus 1.0, Wurm, Project: Gorgon) ([faisabilite-mmo-solo](../05-tech-ia/faisabilite-mmo-solo.md)). Les vrais goulots sont, dans l'ordre : **(1) l'audience** (Lythravel, MMO fait seul avec Claude Code, plafonne à 6 joueurs simultanés pour ~1 000 inscrits, [07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md)), **(2) la vérification du fun et du game feel**, que rien n'automatise, **(3) la cohérence de milliers d'assets**, **(4) le plafond hebdomadaire de l'abonnement Claude**, **(5) la chaîne de droits** (voir point 9).
2. **Stack recommandée** : monorepo **TypeScript**. Une librairie de règles **pure et déterministe** (`packages/rules`) partagée par le serveur, le client, les bots et le simulateur. Client **Phaser 4** (ou PixiJS v8) avec une UI en DOM. Serveur **module SpacetimeDB en TypeScript**, avec **Colyseus + Postgres en plan B**. Web d'abord, Electron pour Steam, Capacitor ou Tauri pour le mobile ensuite. Godot est la seule alternative sérieuse, mais Godot C# ne s'exporte pas sur le web. Bevy, Unity, Unreal et le moteur maison complet sont écartés ([moteur-et-architecture](../05-tech-ia/moteur-et-architecture-agents.md)).
3. **SpacetimeDB : GO CONDITIONNEL.** Atouts : transactions atomiques (anti-duplication), bindings générés, hotfix sans déconnexion, skills et MCP officiels pour Claude Code, BitCraft en production. Mais la licence BSL n'autorise gratuitement qu'**« une instance en production »**, sans définir « instance ». Il faut une **réponse écrite de Clockwork Labs avant d'écrire du code serveur qui en dépend**. Par ailleurs, il n'existe aucune preuve publique d'un client web SpacetimeDB à l'échelle MMO (le client de BitCraft est sur Unity), et il n'y a ni webhooks entrants ni transactions atomiques entre bases ([capacite-production](../06-complements/capacite-production-agents-et-validation-stack.md)).
4. **L'infrastructure ne coûte presque rien** : 99 à 360 €/mois en auto-hébergé pour plusieurs milliers de joueurs simultanés au tour par tour **[ESTIMATION, test de charge obligatoire]**. Sur Maincloud : ~120 $/mois pour 500 joueurs simultanés, ~530 $ pour 2 000 **[CALCUL]**. Le budget total hors abonnement Claude est d'environ **90 €/mois** jusqu'au premier test public (si l'art est dessiné par le code), **260 €/mois** en bêta et **900 €/mois** après le lancement ([unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)).
5. **Pipeline d'assets : hybride, piloté par des contraintes codées.** Les fondamentaux tiennent en peu de mots : caméra, palette, contours et shader décidés par le code, l'IA ne fournit que la matière. Personnages, monstres et équipements visibles passent par **3D → rendu de sprites dans Blender headless + shader toon unifié** (meilleure note du comparatif : 8,0/10 sur la cohérence, l'animation et l'équipement visible). UI, icônes, tuiles et props passent par du **vectoriel**. Les cartes de combat sont produites par **WFC + validateur tactique**, les effets de sorts par des particules en code. Pour l'audio : SFX et musique sous licence claire (ElevenLabs payant, Stable Audio 3), **ni Suno ni voix IA**. La variante « 100 % dessiné par le code » est la plus défendable en communication, mais la moins prouvée : elle doit être départagée par un spike d'art à moins de 20 $ ([generation-assets](../05-tech-ia/generation-assets-ia-2026.md), [art-par-le-code](../05-tech-ia/art-par-le-code-vectoriel-procedural.md)).
6. **Perception IA : le risque se concentre sur ce que le joueur voit, entend et lit.** Sur 9 827 avis Steam FR, seulement 0,24 % parlent d'IA générative, mais 19 sur 24 sont hostiles, d'abord pour **non-divulgation**. L'IA au support ou aux bannissements est haïe (6 avis sur 6). L'IA anti-bots est **réclamée** par les vétérans Dofus ([acquisition-perception-ia](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)). Doctrine : **le jeu d'abord, l'auteur humain ensuite, les agents en troisième**, jamais « 100 % IA ». Zéro texte, voix ou image générés face aux joueurs, une divulgation Steam précise, et l'IA mise en avant **contre les bots et pour l'équilibrage**.
7. **Scope réaliste** : un MVP (1 zone, 4 classes, combat, économie, chat) représente ~1 500 à 2 500 sessions d'agent, soit **3 à 6 mois calendaires** avec 3 ou 4 agents en parallèle. L'accès anticipé arrive à **12-18 mois** (cohérent avec Elegon, MMO solo qui en est à ~1 an et toujours en playtest). Les spikes de validation demandent **4 à 6 semaines** avant toute décision ([capacite-production](../06-complements/capacite-production-agents-et-validation-stack.md)). Côté lancement : **un mégaserveur unique EU**, une ouverture par vagues, une cible de **300 à 1 500 joueurs simultanés** avec un **J30 ≥ 25 %** sur la cohorte payante. Le seuil de survie est d'**environ 270 abonnés**.
8. **L'avantage structurel d'un solo + agents est la cadence et la transparence**, pas la profondeur de contenu. Patch d'équilibrage toutes les 2 semaines, simulé sur des centaines de milliers de combats et publié avec ses données. Saison tous les 2-3 mois. Délai signalement → correctif affiché. Rapport économique mensuel public. Ankama, avec ~450 personnes au pic, n'a jamais fait cela.
9. **Risque juridique n°1, trouvé par l'étude : les Consumer Terms EEE d'Anthropic** (Free, Pro, Max, Ultra) contiennent une section 11 « Non-commercial use only », et la cession des Outputs y est conditionnée au respect des CGU. Coder un jeu commercial sous Max ou Ultra **fragilise la chaîne de droits du code** (score 16/25, le plus haut de la matrice). Parade : passer aux Commercial Terms (API, Console ou offre entreprise), ou obtenir une confirmation écrite d'Anthropic. **Cela peut remettre en cause la contrainte « seulement l'abonnement Claude » : c'est une décision à faire trancher par l'utilisateur** ([risques-juridiques](../06-complements/risques-juridiques-ip-ia-regulation.md)).
10. **Automatisation** : agents pour le code, les tests, l'équilibrage, la QA de charge, l'anti-bot (scoring nocturne et graphe d'échanges), la modération de premier niveau, le support N1, l'économie (bilan quotidien de conservation), les notes de patch, les traductions, la conformité et l'analytics. **Jamais** automatisés : l'argent, les bans définitifs contestés, la parole de crise, la vision créative, et tout texte signé envoyé à la communauté.

---

## 1. Verdict de faisabilité : où sont vraiment les murs

### 1.1 Ce qui est résolu (ou presque) en 2026

| Ancien mur du MMO indé | État fin 2026 | Preuve |
|---|---|---|
| Netcode | **Trivial en tour par tour** : intention → validation serveur → liste d'événements ; replay par graine + log de commandes | [moteur-et-architecture §4](../05-tech-ia/moteur-et-architecture-agents.md) ; commentaire YouTube d'un dev en « tour simultané sur grille » qui ne connaît pas les douleurs du netcode temps réel ([07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md)) |
| Persistance + intégrité économique | Base-serveur transactionnelle (SpacetimeDB) : anti-duplication structurelle, hotfix à chaud | BitCraft entièrement sur SpacetimeDB, code serveur open source depuis le 27/01/2026 ; Elegon (solo, 198 tables, 46 vues) [FAIT] |
| Coût serveur | Négligeable en tour par tour : ~400 transactions/s pour 2 000 joueurs simultanés, trois ordres de grandeur sous le plafond annoncé | [capacite-production §3.2](../06-complements/capacite-production-agents-et-validation-stack.md) [CALCUL] |
| Volume de code | ~0,20 $ par ligne conservée en équivalent API ; 50 à 80 lignes par session | Compilateur C d'Anthropic : 16 agents, ~2 000 sessions, < 20 000 $, ~100 000 lignes [FAIT + CALCUL] |
| Coût des assets | Image 1K ≈ 0,047 $, mesh 3D 0,01-0,80 $, auto-rig 0,40 $, SFX 0,002 $/s, piste musicale 0,10-0,60 $ | Catalogue fal live ([generation-assets](../05-tech-ia/generation-assets-ia-2026.md)) [FAIT] |
| Paiements et TVA mondiale | Merchant of Record (Paddle, 5 % + 0,50 $) | [faisabilite-mmo-solo §G](../05-tech-ia/faisabilite-mmo-solo.md) |

### 1.2 Ce qui reste dur (et que les agents ne résolvent pas)

| Mur | Pourquoi | Donnée clé |
|---|---|---|
| **Audience préexistante** | Aucun outil ne la crée. Les petits MMO qui ont percé avaient un nom, une licence, une nostalgie ou un trailer culte | Lythravel : 6 joueurs simultanés pour ~1 000 inscrits ; Brighter Shores (nom de Gower) : pic de 17 084 puis ~100 ; Hytale (trailer de 2018) : > 1 M de joueurs ([acquisition](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md)) |
| **Le fun** | Pas d'oracle automatique. Commentaire le plus liké sous les vidéos « Claude Code fait un jeu » : « Now make it Fun... and that's the difficult part » (1 000 likes) | Le goulot devient le **temps de revue humain** (4 à 6 h/jour estimées) ([capacite-production §1.5](../06-complements/capacite-production-agents-et-validation-stack.md)) |
| **Cohérence visuelle** | Le « slop » vient du patchwork de sources hétérogènes. L'animation est le révélateur | La recette officielle fal-gamedev insiste en majuscules : « EXACTLY the same angle » sur chaque frame ([generation-assets §4](../05-tech-ia/generation-assets-ia-2026.md)) |
| **Rétention** | La technique ne la fait pas | BitCraft a tenu techniquement mais est passé de 3 125 à 531 joueurs simultanés moyens en 7 mois (−83 %) ; tous les MMO lancés depuis 2020 tombent à 1-7 % de leur moyenne du mois 1 ([capacite-production](../06-complements/capacite-production-agents-et-validation-stack.md), [design-tendances](../04-tendances/design-tendances-et-lassitudes.md)) |
| **Plafond Claude** | Quotas opaques, révisables unilatéralement, partagés entre claude.ai et Claude Code | Aucun chiffre horaire publié depuis juillet 2025 (24-40 h d'Opus/semaine sur le plan à 200 $ à l'époque) ([capacite-production §1.1](../06-complements/capacite-production-agents-et-validation-stack.md)) |
| **Bots** | Le tour par tour laisse au bot tout le temps de calculer le coup optimal ; l'anti-triche noyau est impossible sur un client web | 2,85 M de comptes Ankama bannis en 10 mois en 2026 ; Jagex : 1,5 M de bots en un jour (2011) ([economie-mmo](../06-complements/economie-mmo-faucets-sinks-rmt.md), [faisabilite-mmo-solo §A](../05-tech-ia/faisabilite-mmo-solo.md)) |

**Conclusion de la section** : la question n'est pas « un solo peut-il coder un MMO ? » (oui), mais **« peut-il trouver, garder et faire payer 300 à 3 000 personnes avec un jeu dont il ne peut pas automatiser le jugement de fun ? »**. Toute la suite est organisée pour réduire ces deux risques : vérification et audience.

---

## 2. Stack recommandée

### 2.1 Les cinq critères « agent-friendly »

D'après la doc Claude Code : sans moyen de vérifier, l'agent s'arrête quand le travail « a l'air fini », et **l'humain devient la suite de tests** ([moteur-et-architecture §1](../05-tech-ia/moteur-et-architecture-agents.md)). D'où cinq critères :
1. **Tout en texte** : scènes, cartes, données, UI.
2. **API stable et bien représentée** dans les données d'entraînement. Le churn d'API est l'ennemi n°1 (Bevy : 5 versions cassantes en 18 mois).
3. **Boucle de vérification headless** : tests, typecheck, screenshots que Claude regarde.
4. **Un seul langage de bout en bout** : types partagés client/serveur.
5. **Distribution sans friction** : premier combat en moins de 60 secondes, dans un navigateur.

### 2.2 Architecture cible

```
monorepo TypeScript (pnpm workspaces)
├── packages/rules     moteur de combat et d'économie PUR, déterministe (graine RNG + log de commandes),
│                      0 import serveur ; c'est l'oracle des agents, le simulateur et la garantie de portabilité
├── packages/content   données JSON/YAML (sorts, classes, monstres, quêtes, cartes Tiled .tmj) validées par Zod en CI
├── server             module SpacetimeDB TS MINCE : validation, persistance, diffusion, tables planifiées (timers)
├── client             Phaser 4 (ou PixiJS v8) pour la scène iso + UI en DOM (React ou Solid) + bindings générés
├── bots               clients headless (SDK TS généré) : tests de charge, playtests auto, données d'entraînement anti-bot
├── sim                simulateur d'équilibrage nocturne (IA gloutonne, MCTS, quelques agents LLM ciblés)
├── tools              pipeline d'assets (fal, Blender headless, atlas, linter d'art, PROVENANCE)
└── services           service annexe paiements (webhooks Paddle → reducer signé), auth, export RGPD
```

Règles d'architecture obligatoires ([capacite-production §3.5](../06-complements/capacite-production-agents-et-validation-stack.md)) :
- la logique de jeu ne « fond » jamais dans les reducers ;
- **toute l'économie (inventaires + HDV) tient dans une seule base**, faute de transactions atomiques entre bases ;
- kill switches et feature flags par système dès le premier playtest (idée d'Elegon, reprise de BitCraft) ;
- monnaie en entier 64 bits, identifiant unique par objet de valeur, journal immuable. La fusion de Dofus Rétro a perdu les kamas au-delà de 2 147 483 647 (limite int32) ([economie-mmo](../06-complements/economie-mmo-faucets-sinks-rmt.md)).

### 2.3 Tableau de décision global : option / avantages / inconvénients / verdict

| Décision | Option | Avantages | Inconvénients | Verdict |
|---|---|---|---|---|
| **Client** | **Web TS : Phaser 4 / PixiJS v8 + UI DOM** | Corpus d'entraînement le plus massif ; 32 skills officielles Phaser pour agents ; Playwright + screenshots ; jouable en un clic (ADN Flash de Dofus, norme du Vibe Jam 2026) ; UI lourde de MMO naturelle en DOM ; note 9,0/10 | Perfs inférieures au natif (sans importance en iso 2D tour par tour) ; confusion Phaser 3/4 par les modèles (atténuée par la skill de migration) ; variance des WebView sous Tauri | **RETENU** |
| Client | Godot 4 (GDScript) | Moteur complet, TileMap iso, export natif mature, headless + GUT, godot-mcp ; bien noté dans les tests « Claude » (YouTube) | Export web limité (WebGL 2 en Compatibility, wasm lourd, Safari) ; UI de MMO laborieuse ; corpus GDScript qui mélange Godot 3 et 4 ; pas de SDK SpacetimeDB GDScript vérifié ; note 7,4 | **Plan B** si on renonce au web |
| Client | Godot 4 C# | Meilleur langage pour agents ; SDK SpacetimeDB C# ; choix d'Elegon | **Aucun export web en Godot 4** | Écarté (le web est notre canal d'acquisition) |
| Client | Unity | Plugin Claude Code officiel, unity-mcp (16,4 k étoiles), client de BitCraft | Éditeur-centré, YAML chargé de GUID, builds WebGL lourds ; terrain d'Ankama (Dofus 3) ; ~5 ans de portage pour Ankama | Écarté (sauf mobile natif haut de gamme) |
| Client | Bevy / Unreal / moteur maison complet | Tout en code (Bevy) ; rendu de pointe (Unreal) | Churn d'API trimestriel et pas d'éditeur (Bevy) ; Blueprints binaires, pas de web (Unreal) ; mois d'agents sur des problèmes résolus (maison) | Écartés ; seule une **couche maison fine** au-dessus de Pixi/Phaser est acceptée (tri iso, picking, couches) |
| **Serveur** | **SpacetimeDB (module TS)** | Base = serveur ; transactions atomiques ; abonnements, vues (brouillard de guerre), tables planifiées (timers de tour, expiration HDV) ; hotfix sans déconnexion ; skills + MCP ; BitCraft et Elegon ; Opus 5.5 à 87,6 % sur le benchmark LLM TS de l'éditeur ; note 7,7 | **BSL : 1 instance gratuite en production, « instance » non définie** ; éditeur jeune, benchmarks auto-publiés sans Jepsen ; acteur mono-thread par base ; stockage hiérarchisé et inter-bases asynchrone en première version (oct.-nov. 2026), inter-bases synchrone seulement « planned » ; pas de webhooks entrants ; Sonnet 5.5 échoue sur ~1 tâche serveur sur 4 | **GO CONDITIONNEL** (§2.4) |
| Serveur | Colyseus + Postgres | MIT, aucun risque de licence ; « room » = instance de combat ; tour par tour revendiqué | Persistance, anti-duplication (SERIALIZABLE), auth et chat à écrire : +20 à 30 % de sessions sur le bloc serveur | **Plan B**, prototypé en spike S8 |
| Serveur | Nakama | Social clé en main (guildes, chat, classements, tournois) | Base à opérer en plus ; cloud aux prix opaques ; runtime TS embarqué moins adapté à une simulation riche | Plan C (couche sociale seulement) |
| Serveur | Maison (Node/Bun + Postgres) | Contrôle total | Effondrement sous contention (HDV très sollicité), anti-duplication et reconnexion à réinventer | Écarté (sortie de secours) |
| **Hébergement** | Auto-hébergé EU (Hetzner AX42 99 € / AX102 259 € HT) | 3 à 10 fois moins cher que Maincloud dès 2 000 joueurs simultanés ; anti-DDoS inclus | Ops à automatiser (sauvegardes, restauration, monitoring) ; dépend de la licence | **RETENU** si Clockwork confirme ; **Maincloud** jusqu'à ~500 joueurs simultanés sinon |
| Hébergement | Multi-région EU + US au lancement | Latence pour l'Amérique | Deuxième instance = question de licence ; le tour par tour tolère des centaines de ms ; la cible est francophone | Écarté au lancement |
| **Plateformes** | Web d'abord → Electron (Steam) → Capacitor/Tauri (mobile) → Switch 2 si scénario central atteint | Une seule base TS, une CI ; le tour par tour est naturellement tactile ; cross-progression | Mobile web moins performant ; Steam Deck : 0,86 % du parc Steam | **RETENU** ([taille-marche](../06-complements/taille-marche-tam-sam-som-tactical-mmo.md), [projection](../04-tendances/projection-2026-2031-et-public-francophone.md)) |
| **Anti-triche** | Serveur autoritaire + télémétrie + graphe + bans en vagues | Seule option compatible web ; recycle les bots de test de charge comme données d'entraînement | Bots ML qui imitent l'humain ; coût de modération | **RETENU** |
| Anti-triche | Anti-triche noyau (BattlEye, EAC) | Relève le coût de la triche sur desktop | **Impossible dans un navigateur** ; prix non publics ; mauvaise image | Écarté |
| **Paiement** | Merchant of Record (Paddle) en direct + Steam pour l'achat | TVA mondiale gérée ; ~+25 points de marge sur l'abonnement en direct | Fixe de 0,50 $ par transaction (préférer trimestriel/annuel) ; règles Steamworks à vérifier | **RETENU** ([unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) |
| **IA au runtime** | Aucune IA générative visible au lancement ; IA « de coulisses » (anti-bot, modération N1, simulation) | Aucun coût par joueur incontrôlé ; aucune exposition « slop » ; hors AI Act art. 50(1) | Pas d'effet « wow IA » (qui de toute façon ne retient pas) | **RETENU** ; PNJ LLM bornés seulement en option testée (§4.4) |

### 2.4 SpacetimeDB : la règle de décision

| Condition | Décision |
|---|---|
| Clockwork confirme par écrit : 1 instance = 1 processus ou serveur, plusieurs bases autorisées, staging non compté | **GO** en auto-hébergé EU |
| Clockwork exige Enterprise pour 2 nœuds ou plus, à moins de ~300 $/mois par nœud | GO avec budget |
| Pas de réponse sous 3 semaines | GO pour le MVP sur Maincloud (≤ 500 joueurs simultanés), et prototype Colyseus en parallèle |
| Test de charge : p95 des reducers > 100 ms à 2 000 bots, ou RAM non maîtrisable | **NO-GO** → Colyseus + Postgres |

Les 7 questions à envoyer sont listées dans [capacite-production §3.1](../06-complements/capacite-production-agents-et-validation-stack.md). Parce que `rules` est pur, la bascule doit coûter **des jours, pas des mois**.

### 2.5 Combat et netcode : ce que le design impose à la tech

Le dossier [combat-tactique-multijoueur](../06-complements/combat-tactique-multijoueur-pvp-equilibrage.md) établit que l'attente du tour d'un humain est la cause structurelle du multicompte. En bêta Wakfu à 6, on agissait une fois toutes les 2 à 3 minutes. Conséquences techniques :
- **PvE** : phase d'équipe **simultanée** (tous les alliés planifient en même temps, avec réservation de case visible), puis ennemis télégraphiés pour le tour suivant. **PvP classé** : planification simultanée des deux camps et résolution en phases fixes, à la Atlas Reactor (Metacritic 81, 84 % positifs, fermé pour des raisons d'éditeur et de modèle, pas de design).
- **Timer** de 20 à 30 s plus une réserve de 60 à 90 s par combat, avec fin anticipée dès que tous ont validé. Implémenté en **tables planifiées**, sans polling.
- **Déconnexion ou AFK** : une IA de `rules` reprend avec le comportement par défaut choisi par le joueur, qui retrouve la main au tour suivant. Le test de reconnexion est explicite : le post-mortem BitCraft (août 2026) montre qu'un bug de gestion de session dans le module de jeu, pas la base, causait les déconnexions ([moteur-et-architecture §10](../05-tech-ia/moteur-et-architecture-agents.md)).
- **Aperçu exact côté client** avec la même librairie (zones, ligne de vue, dégâts min-max), **undo** du dernier mouvement en planification, **replays partageables par lien** (graine + commandes, quelques Ko), spectateur web.
- **Jamais de LLM dans la résolution du combat** : équité, rejouabilité, e-sport (piège d'AI Roguelite) ([jeux-ia-natifs](../05-tech-ia/jeux-ia-natifs-et-frontiere.md)).

### 2.6 Monde et population : un shard, des canaux, de l'élasticité

[ARBITRAGE] Trois dossiers semblent se contredire : le **mégaserveur unique** (social), les **shards élastiques** (acquisition : la demande est toujours sous-estimée, d'un facteur 2 à 50) et la **licence à une instance**. La synthèse les concilie ainsi :
- **un monde logique unique** (FR + EN, canaux de langue), avec des **canaux de carte dynamiques** et un placement pondéré par guilde, amis et langue (megaserver de GW2, avril 2014). L'élasticité se fait **par canaux et instances de combat dans le même monde**, pas par mondes séparés ([architecture-sociale](../06-complements/architecture-sociale-mmo-guildes-interdependance.md)) ;
- **taille du monde calibrée sur l'heure creuse** : cartes de contenu actives ≈ joueurs simultanés en creux / 8, puis agrandissement par paliers. Il ne faut jamais rétrécir le monde pour cacher le vide, comme Wakfu en 2018 ;
- **marge par scale vertical** (AX102 → AX162 à 614 €) avant toute deuxième instance ;
- **saisons « fresh start »** = bases séparées, puis fusion vers le monde permanent avec rapatriement des cosmétiques et titres ;
- **dimensionnement** : pic d'environ 5 000 joueurs simultanés, base de 300 à 3 000 DAU, marge ×5 sans réécriture ([taille-marche](../06-complements/taille-marche-tam-sam-som-tactical-mmo.md)) ; capacité planifiée à 3-5 fois la prévision ([acquisition](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)).

### 2.7 Coûts d'hébergement par scénario

| Scénario | Auto-hébergé (Hetzner) | Maincloud | Source |
|---|---|---|---|
| Alpha/bêta fermée (< 200 joueurs) | 0 à 40 € (Free Maincloud ou petit VPS) | 0 $ (Free : ~3 M appels, 12,5 Go d'egress) | [moteur §7](../05-tech-ia/moteur-et-architecture-agents.md) |
| 500 joueurs simultanés | 99 € (AX42) | ~120 $ [CALCUL] | [capacite §3.3](../06-complements/capacite-production-agents-et-validation-stack.md) |
| 2 000 joueurs simultanés | 259-360 € (AX102 + réplique AX42) | ~530 $ (egress ≈ 200 $) [CALCUL] | idem ; [faisabilite §D](../05-tech-ia/faisabilite-mmo-solo.md) |
| 10 000 joueurs simultanés | 614 € et plus (AX162), à prouver | ~2 700 $ [CALCUL] | idem |

Ce sont des ordres de grandeur : la consommation réelle par reducer (combat, HDV) et les 0,5 Ko/s par joueur sont des **hypothèses** à mesurer au spike S4. À titre de contraste, SpacetimeDB chiffre BitCraft, en temps réel, à environ 5 $ de l'heure, soit ~3 600 $/mois ([07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md)) : **c'est le tour par tour qui fait tomber l'équation.**

---

## 3. Pipeline d'assets recommandée

### 3.1 La contrainte qui dicte tout : la perception

| Signal | Donnée | Source |
|---|---|---|
| Attitude des joueurs core | 85 % sous la neutralité envers la gen AI, 63 % sur l'option la plus négative (Quantic Foundry 2025) ; 3 % de positifs chez les 13-17 ans | [ia-perception](../04-tendances/ia-dans-le-jeu-video-perception.md), [motivations](../06-complements/motivations-joueurs-segmentation-cible.md) |
| Grand public | « Apathy, not outrage » (MIDiA) ; Bain 2026 : 42 % plus à l'aise | idem |
| Saturation | ~50 % des sorties Steam d'octobre 2026 déclarent de l'IA ; **50 % des Tactical RPG et 54,5 % des Strategy RPG** du Next Fest d'octobre 2026 aussi, contre 8 % dans le top 25 | [culture-viralite](../04-tendances/culture-viralite-communaute.md) |
| Ce qui est puni | Le slop visible (doigts, rendu brillant générique), le style copié (BO7 « Ghibli », user score 1,5), la dissimulation (Big Walk : 0,1 % de code, 400+ avis négatifs ; Clair Obscur : 2 prix retirés) | [generation-assets §9](../05-tech-ia/generation-assets-ia-2026.md) |
| Ce qui passe | Un jeu excellent (ARC Raiders : 14 M de ventes, 81 % positifs malgré des voix TTS) ; le pré-rendu 3D « fait par l'outil » (tuto Donkey Kong Country, 800 000 vues : « Pre rendered graphics are so cool », 1 000 likes, avec des commentaires hostiles à l'IA) | [07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md) |

**Conséquence** : la DA doit être **fortement contrainte** (palette de 24 à 48 couleurs, contours épais, ombres en 2 ou 3 tons, proportions chibi/SD, détail limité). C'est à la fois l'héritage Ankama et le style qui masque le mieux les défauts de l'IA. Le photoréalisme et le « painterly brillant » sont exclus.

### 3.2 Les sept pipelines comparées (notes /10 du dossier [generation-assets §10](../05-tech-ia/generation-assets-ia-2026.md))

| Pipeline | Cohérence sur 5 000 assets | Animation | Équipement visible | Risque « slop » (10 = faible) | Contrôle par agent | Héritage Dofus/Wakfu | Moyenne |
|---|---|---|---|---|---|---|---|
| A. 2D raster + LoRA, persos animés par vidéo | 5 | 4 | 4 | 4 | 6 | 6 | 5,9 |
| B. Pixel art (PixelLab / Retro Diffusion, MCP) | 7 | 6 | 5 | 6 | 8 | 4 | 6,8 |
| C. Vectoriel SVG + cut-out par code | 7 | 7 | 7 | 8 | **9** | **9** | 7,8 |
| **D. 3D générée → sprites rendus (Blender headless)** | **9** | **9** | **9** | 7 | 8 | 8 | **8,0** |
| E. 3D temps réel stylisée, caméra iso | 9 | 9 | 9 | 7 | 8 | 7 | 7,9 |
| F. 100 % code (SDF, shaders, procédural) | 9 | 6 | 6 | 9 | 10 | 4 | 7,3 |
| G. Gaussian splats | 4 | 2 | 1 | 6 | 4 | 2 | 3,8 |

Le précédent qui fonde D est **Dead Cells** : un seul artiste pendant ~1 an, modèles 3D simples rendus à ~50 px sans antialiasing, normal map + toon shader, armures attachées au modèle, réutilisation des modèles pour de nouveaux monstres (« single most useful little trick ») ([generation-assets §5](../05-tech-ia/generation-assets-ia-2026.md)). **La caméra déterministe donne gratuitement la cohérence sur 8 directions**, et chaque pièce d'équipement est un mesh attaché à un os, ce qui reproduit le modèle Dofus de l'apparence comme statut social.

### 3.3 Recommandation par type d'asset

[ARBITRAGE] Le dossier assets recommande D, le dossier art-par-le-code recommande C (« Atelier Vectoriel Agentique »), et le dossier acquisition souligne qu'un art **dessiné par le code** permettrait d'affirmer honnêtement « aucune image générée ». La synthèse retient un **hybride**, avec un spike pour trancher la couche « personnages ».

| Type d'asset | Méthode recommandée | Outils | Part IA / code | Coût indicatif | Déclaration Steam |
|---|---|---|---|---|---|
| **Personnages jouables, monstres, équipements visibles** | **D** : mesh 3D (généré puis retopologisé, ou modélisé en code low-poly) → rig partagé par morphotype → animations réutilisables → rendu orthographique 4 ou 8 directions → toon + outline + quantification palette | Tripo P2 / Meshy T2.5 / TRELLIS.2 (MIT ; dépendances à vérifier) ; Hyper3D rigging, Idol, UniRig ; Blender MCP + Python headless | Hybride (IA = matière, code = forme) ; variante 100 % code si le spike le permet | 0,01-0,80 $ par mesh + 0,40 $ par rig ; 45-720 $ pour 300 modèles avec rejets | « Pre-generated » : modèles 3D générés puis retravaillés, sauf variante code |
| Personnages (variante concurrente) | **C** : pièces SVG (Recraft V4 Styles avec style ID) → normalisation par script → rig JSON maison (sous-ensemble compatible Spine) → atlas 1x/2x/4x au build | Recraft (payant uniquement), VTracer (MIT), linter d'art | Hybride | 0,05-0,12 $ par planche | Pre-generated |
| **Décors, tuiles iso** | Tuiles SVG paramétriques seedées (variations par seed) ; ou LoRA de style Z-Image (mode tiling + ControlNet) avec masque de case imposé par code | Code ; `fal-ai/z-image` (Apache 2.0) | Code d'abord | ~0,025 $/MP avec LoRA | Aucune si code |
| **Cartes de combat** | **WFC** (Wave Function Collapse) sur grille iso + **validateur tactique** (connexité, couverts, lignes de vue, équité PvP) + score ; macro-monde fait main, micro-détails procéduraux | Code (WFC sous licence MIT) | 100 % code | ~0 | Aucune |
| **UI, icônes d'objets et de sorts** | SVG écrit par Claude à partir de templates pour les formes simples ; Recraft style vectoriel avec un style ID par faction pour les icônes riches | Code + Recraft | Hybride | ~0,05 $ par icône | Pre-generated pour la part Recraft |
| **Effets de sorts** | Particules et formes en code (prioritaire) ; à défaut, vidéo i2v en boucle (début = fin) → frames → palette | Code ; Gemini Omni Flash (0,0273 $/s) | Code d'abord | ~0 à 0,60 $ par effet | Aucune si code |
| **Vie secondaire** | Animation procédurale (respiration, physique de cape, regard, squash & stretch), vertex shaders pour l'eau, le feuillage, la fumée | Code | 100 % code | 0 | Aucune |
| **Shader unifié** | Toon 2-3 bandes, outline (couleur d'équipe), quantification palette, normal maps (dérivées du SVG ou du rendu 3D) pour l'éclairage 2D dynamique, désaturation hors tour | Code | 100 % code | 0 | Aucune |
| **SFX** | ElevenLabs SFX v3 (boucles), Mirelo pour les ambiances, ou synthèse procédurale | Plans **payants** uniquement | IA ou code | ~3 $ pour 500 SFX | Pre-generated |
| **Musique** | Stable Audio 3 (données licenciées) ou ElevenLabs Music payant ; leitmotivs écrits en MIDI par l'agent ; mode « streamer-safe » et licence publique de monétisation des vidéos | Pas de Suno ni d'Udio | IA ou code | 0,04-0,60 $ par piste | Pre-generated |
| **Voix** | **Aucune voix IA.** Onomatopées et barks stylisés, texte (Dofus et Wakfu n'ont presque pas de doublage) | — | — | 0 | — |
| **Textes de jeu (quêtes, lore, dialogues)** | Écrits par agents à partir d'une **bible de ton**, puis **réécrits et signés par l'humain** ; « ça sonne IA » est devenu une critique éliminatoire | Claude (build) | IA + édition humaine | Abonnement | Pre-generated (texte) si non réécrit |
| **Concept art et moodboard** | Images IA (fal) pour explorer la DA et les propositions ; jamais livrées en jeu, jamais d'image Ankama en référence | fal (Nano Banana, FLUX, Recraft) | IA | 0,01-0,20 $ par image | Non livrées, donc non concernées, mais à mentionner dans « Comment ce jeu est fait » |

### 3.4 La bible de style exécutable et la QA visuelle

Le dossier [art-par-le-code](../05-tech-ia/art-par-le-code-vectoriel-procedural.md) formule le principe central : **« contrainte = style »**, et une contrainte se code et se vérifie. Les éléments de la bible :
1. **`style/tokens.json`** : palette maîtresse (~48 couleurs, 6 rampes de 8), épaisseurs de trait par taille, proportions (tête ≈ 40 % de la hauteur), angle iso 2:1, direction de lumière fixe, règle de silhouette (lisible en noir plein à 64 px).
2. **Skill Claude « DA maison »** calquée sur la skill officielle `algorithmic-art` : manifeste esthétique, puis paramètres, puis variations seedées.
3. **Bible visuelle validée par l'humain** : 20 à 40 images (palette, 5 personnages, 5 monstres, 5 tuiles, 5 icônes). Le dev solo est **directeur artistique** : il choisit, il ne dessine pas.
4. **Linter d'art** scripté : rejet hors palette, hors épaisseur, sans calques nommés, silhouette illisible.
5. **QA automatique** : rendu PNG de chaque asset, planches contact, agent vision juge du style, métriques (palette, histogramme, silhouette, distance d'embedding au corpus), puis **validation humaine en lot**.
6. **Registre `PROVENANCE.md`** par asset : modèle, plan payant, prompt, seed, date, retouches. C'est à la fois une preuve de création indépendante et la base de la déclaration Steam ([risques-juridiques §2.2](../06-complements/risques-juridiques-ip-ia-regulation.md)).

### 3.5 Hygiène de licences : liste blanche et liste noire

| Liste | Éléments | Raison |
|---|---|---|
| **Noire** | Hunyuan3D (open weights et, par prudence, via fal) | Licence territoriale qui **exclut l'UE**, le Royaume-Uni et la Corée du Sud, alors que fal affiche « Commercial use » |
| Noire | Suno, Udio pour l'OST | Procès UMG/Sony en cours, défaite de Suno face à la GEMA (31/07/2026), Udio passé au « licensed music » ; risque de Content ID sur les streams |
| Noire | Tous les plans gratuits (Recraft gratuit = assets possédés par Recraft ; ElevenLabs gratuit = non commercial ; Meshy gratuit = CC BY 4.0) | Chaîne de droits |
| Noire | Gemini en live auprès des joueurs | CGU AI Studio : 18 ans et plus |
| Noire | Spine (si le CA peut dépasser 500 k$ sans budget Enterprise), DragonBones, Lottie pour le gameplay | Coût de licence, écosystème en déclin, absence d'os |
| **Blanche** | TRELLIS.2 (MIT, dépendances à vérifier), Tripo et Meshy payants, Z-Image (Apache 2.0), Recraft payant, ElevenLabs payant, Stable Audio 3, Phaser/Pixi/Three (MIT), WFC (MIT), VTracer (MIT) | Licences commerciales claires |
| Hors liste (à lire avant usage) | PixelLab, Retro Diffusion | CGU inaccessibles pendant l'étude |

En CI : scanner de licences (ScanCode/SBOM) et `THIRD_PARTY.md` généré, car un agent peut tirer une dépendance GPL ou un asset CC-BY sans attribution (risque R9).

### 3.6 Budget assets

- **Avec génération** : 800 à 1 500 $ en préproduction (3 000 images finales avec 5 essais, ~600 $ ; 300 modèles 3D, 45 à 720 $ ; audio ~130 $), et jusqu'à ~2 000 $ pour le contenu de lancement avec un facteur ×5 à ×10 de rejets ([unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), [generation-assets](../05-tech-ia/generation-assets-ia-2026.md)) [CALCUL].
- **Avec art dessiné par le code** : ce poste tombe presque à zéro.

---

## 4. Perception de l'IA et stratégie de communication

### 4.1 Ce que dit la cible exacte (vétérans Dofus/Wakfu francophones)

Le codage de 238 textes FR du dossier [acquisition-perception-ia §4](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md) donne :

| Catégorie | n | Hostile | Favorable | Lecture |
|---|---|---|---|---|
| IA générative en production (art, voix, code, musique) | 24 | **19** | 0 | Motif n°1 : **honnêteté / non-divulgation** (5), puis « slop » comme insulte (4), principe (4), qualité (4), emploi des artistes (2) |
| IA de modération, support, bannissement | 6 | **6** | 0 | « une IA vous répond systématiquement » ; banni « après 2 000 heures » |
| IA comme fonctionnalité joueur | 28 | 3 | **12** | Acceptée, sauf quand elle remplace le contenu |
| YouTube FR : jeu « 100 % IA » (Codex Mortis) | 34 | **19** | 2 | « Est-ce vraiment un jeu ou juste une démo d'IA ? » |
| YouTube FR : communauté Dofus/Ankama | 14 | 6 | 3 | HUZ « insulté en tant qu'humain » par un post anti-bots rédigé par ChatGPT, **mais** trois commentaires réclament une IA anti-bots (« le feu par le feu ») ; l'idée la plus likée sous la vidéo bots d'octobre 2026 est une modération par IA sur les logs de comportement (68 likes) |

Trois constats : **le volume est minuscule** (0,24 % des avis FR, 5 avis sur 2 473 pour ARC Raiders), **le texte IA face à la communauté est un tabou spécifique**, et **l'IA qui protège le joueur est demandée**.

### 4.2 Les cadrages testés sur des cas réels

| Cadrage | Verdict | Preuve |
|---|---|---|
| « 100 % IA », prouesse technique | **À proscrire** : attire la curiosité, pas la fidélité | Codex Mortis 19 hostiles sur 34 ; « c'est un clone » sous les MMO Claude |
| Silence (« IA invisible ») | **À proscrire** : la découverte est probable | Big Walk, Clair Obscur, CoD (« absence de mentions ») |
| « Un dev seul + des agents » | **Acceptable en second plan**, si le jeu passe d'abord et que l'auteur est visible | Devlogs MMO solo salués (Noia : « d'habitude personne ne finit un MMO », 442 likes) |
| IA au service du joueur (anti-bot, équilibrage, outils de création) | **À mettre en avant** | inZOI 12 favorables sur 28, demande anti-bots |
| Divulgation minimisante + relecture humaine revendiquée | **À adopter sur la fiche Steam** | Chez les gagnants : 59 % de formulations « assist » et 21 % de relecture humaine, contre 41 % et 12 % chez les flops (corrélation) |

### 4.3 Doctrine de communication (synthèse des dossiers 04, 05 et 06)

1. **Ordre du message** : le jeu (combat, monde, saison), puis l'auteur (un humain qui conçoit, écrit et tranche), puis la méthode (« construit avec des agents »). Jamais « fait par l'IA », jamais « 100 % ».
2. **Zéro texte, voix ou image générés face au joueur ou à la communauté** : devlogs, notes de patch, réponses Discord, support et annonces sont écrits, ou relus et **signés** par l'humain. Les agents rédigent des **brouillons**, jamais la parole finale.
3. **Divulgation Steam exhaustive et précise** (« Pre-Generated » = contenu livré et consommé par les joueurs ; le code n'est pas l'objet de la section selon Steamworks), plus une page publique **« Comment ce jeu est fait »** : outils, ce qui est généré, ce qui ne l'est pas, ce qui est vérifié à la main. Objectif : que personne ne puisse rien « découvrir ».
4. **L'IA mise en avant là où elle sert le joueur** : détection des bots **avec appel humain garanti**, équilibrage par simulation publié à chaque patch (« chaque patch vient avec ses données »), délai signalement → correctif affiché.
5. **Si l'art est tracé par du code, le revendiquer** : « aucune image générée, tout est tracé par du code ». C'est l'argument le plus fort pour ce public, et il n'est disponible qu'avec les variantes C (si les pièces sont écrites en code) ou F. D'où l'intérêt stratégique du spike d'art.
6. **Originalité prouvée** : aucun nom, monstre, monnaie, panthéon ou icône PA/PM repris d'Ankama ; aucune mention de Dofus ou Wakfu dans la communication ni dans les mots-clés publicitaires (parasitisme, publicité comparative). Claude Code a par ailleurs pour consigne de ne pas recréer un jeu existant précis ([ia-perception](../04-tendances/ia-dans-le-jeu-video-perception.md), [risques-juridiques §1](../06-complements/risques-juridiques-ip-ia-regulation.md)).
7. **Plan de crise** : un artefact IA repéré est corrigé en 24 à 72 h, avec un mea culpa factuel (modèle Clair Obscur : texture remplacée 5 jours après la sortie).
8. **Ne pas compter sur les festivals indés** (IGF, Indie Game Awards), hostiles à l'IA, ni sur la découvrabilité de Steam, saturée. Le Next Fest de février 2027 est d'ailleurs annulé, et on n'a droit qu'à un seul Next Fest par jeu.

### 4.4 IA au runtime : arbitrage feature par feature

[ARBITRAGE] Le dossier [jeux-ia-natifs](../05-tech-ia/jeux-ia-natifs-et-frontiere.md) propose des idées fortes (Grimoire infini, Héraut, PNJ qui se souvient, boss qui lit la méta). La doctrine B.2 de l'[acquisition](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md) interdit le texte généré face aux joueurs. La synthèse tranche ainsi :

| Feature | Risque perception / juridique | Verdict au lancement | Variante compatible avec la doctrine |
|---|---|---|---|
| Équilibrage par simulation (IA scriptée, MCTS) | Nul, c'est un argument | **OUI** | — |
| Anti-bot par agents (scoring, graphe) | Accepté et réclamé, si l'appel est humain | **OUI** | Bans définitifs validés par un humain (RGPD art. 22) |
| Modération du chat N1 par LLM | Moyen : l'IA aux sanctions est haïe | **OUI, en tri seulement** (sourdine temporaire automatique, ban = humain, exposé des motifs DSA art. 17) | — |
| Support N1 par agent | **Élevé** (6 sur 6 hostiles) | **NON en façade** ; l'agent trie et rédige, l'humain répond et signe | — |
| « Le Boss qui lit la méta » | Faible : aucun texte généré, paramètres pré-validés | **OUI** | Variantes de boss générées hors ligne, validées par simulation |
| « Le Grimoire infini » (sorts combinatoires canonisés, nom du premier découvreur) | Moyen si les noms et textes sont générés par LLM | **Option** | Combinatoire **par règles** (grammaire de noms et d'effets écrite à la main), validée par simulation : même effet social sans texte LLM |
| « Le Héraut » (chronique du serveur) | Moyen : texte généré | **Option** | Gabarits et grammaire procédurale à partir des journaux serveur ; ou brouillon LLM **édité et signé** chaque semaine |
| PNJ conversationnels bornés | Élevé pour la cible ; AI Act art. 50(1) (mention au premier contact) ; Apple 5.1.2(i) ; mineurs ; coût par joueur | **NON au lancement** ; candidat à tester par fake door ou mode optionnel réservé aux abonnés plus tard | Personas fermées, pas de romance, effets limités à la réputation et aux indices, filtres en entrée et en sortie |
| Génération par les joueurs (étendards, maisons) | Moyen ; modération | Plus tard (2028+) | Modération et licence claires (précédent inZOI) |

Coûts de référence si l'on active un jour des PNJ : ~0,0002 $ par échange sur Haiku 5.5, ~0,03 $ par joueur et par mois à 100 échanges. Les crédits API inclus dans Max et Ultra (100 et 200 $/mois) couvrent ~2 500 à 5 000 joueurs actifs selon les hypothèses. Ces crédits sont **inutilisables dans Claude Code** mais utilisables via l'API, et ils expirent chaque mois ([capacite-production §1.1](../06-complements/capacite-production-agents-et-validation-stack.md), [unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)).

### 4.5 Valider la doctrine avant de coder : le fake door A/B/C

Protocole détaillé dans [acquisition §D](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md). Landing page avec 3 visuels de DA et une boucle de combat de 30 à 60 s. Trois variantes à trafic égal :
- **A** : sans mention de l'IA ;
- **B** : « un auteur humain, un monde construit avec des agents ; aucune image, voix ni texte de jeu généré » ;
- **C** : « l'IA contre les bots et pour l'équilibrage ; un humain répond à chaque appel ».

Il faut ~1 800 visiteurs par variante pour détecter 10 % contre 13 % de conversion. Seuils : si B < A − 3 points, l'IA reste en coulisses (documentée mais absente de l'accroche) ; si C ≥ A, l'anti-bot IA devient une accroche ; si plus de 30 % des réponses libres disent « slop / clone », il faut retravailler la DA avant tout.

---

## 5. Scope réaliste

### 5.1 La capacité de production, mesurée et estimée

| Repère | Valeur | Type |
|---|---|---|
| Plans Claude | Max 100 $ = 5x Pro (fenêtre de 5 h et semaine) ; **Ultra 200 $ = 10x Pro par semaine, sans fenêtre de 5 h** ; au-delà, crédits au tarif API | [FAIT] |
| Prix API | Opus 5.5 : 4/20 $ par M tokens ; Sonnet 5.5 : 2/10 $ ; Haiku 5.5 : 0,10/0,50 $ ; Batch −50 % ; nouveau tokenizer ≈ +30 % de tokens | [FAIT] |
| Agent teams | ~7 fois plus de tokens qu'une session simple | [FAIT] → à éviter par défaut |
| Coût par ligne conservée | ~0,20 $ (compilateur C, avec un oracle parfait) | [CALCUL] |
| Vélocité ressentie vs mesurée | METR 2025 : −19 % mesuré pour +20 % ressenti | [FAIT] → mesurer les features livrées et testées, pas l'impression |
| Répartition des modèles | **Opus** pour le serveur SpacetimeDB (Sonnet : 73,7 % sur le benchmark, pires catégories *Tables* 35,7 % et *Reducers* 52,9 %), **Sonnet** pour le client et l'UI, **Haiku** en Batch pour les simulations | [FAIT + ANALYSE] |

| Livrable | Lignes (prod + tests) | Sessions | Semaines-agent | Calendrier (3-4 agents) | Équivalent API |
|---|---|---|---|---|---|
| **Spikes de validation** (11 + art + fake door) | — | 200-400 | 6-12 | **4-6 semaines** | quelques centaines de $ |
| **MVP** : 1 zone, 4 classes × ~12 sorts, combat, IA de monstres, inventaire, HDV, chat, groupe, simulateur, bots, CI | 58-92 k | 1 400-2 500 | 40-80 | **3-6 mois** | 8 000-20 000 $ |
| **Accès anticipé** : 8-12 classes, 5-10 zones, donjons, métiers, guildes, PvP, monétisation, anti-bot, support, localisation | 3-5 fois le MVP | — | 150-300 | **12-18 mois au total** | — |

Source : [capacite-production §1.5](../06-complements/capacite-production-agents-et-validation-stack.md). Confiance faible à moyenne : le facteur 2 d'incertitude vient du plafond hebdomadaire inconnu et du nombre d'itérations de *feel*. **Sur Ultra seul, c'est tenable seulement si le plafond mesuré autorise environ 2,5 à 3 agents en parallèle 35 h par semaine.** Sinon il faut prévoir 0 à 1 500 $/mois de crédits ou accepter un calendrier plus long.

**Étalons de réalité** :
- Elegon (solo compétent + agents, ~1 an) : monde jouable, pas encore commercialisable.
- Blackholio (clone d'agar.io en 30 minutes et 4 prompts) prouve la stack, pas le scope.
- Josh Strife Hayes chiffrait en 2021 le MMO solo à ~7 500 heures et un million de dollars ([07-youtube/tech](../07-youtube/tech-mmo-solo-et-outils.md)). Les agents réduisent l'argent, le temps et la compétence nécessaires, pas l'audience.

### 5.2 Le scope MVP qui maximise les chances

Leçon commune à Brighter Shores (social à 2/10, rétention à 2/10, de 17 084 à ~100 joueurs simultanés), Ashes of Creation et New World : **une boucle petite et parfaite vaut mieux que 20 systèmes à moitié faits** ([faisabilite-mmo-solo](../05-tech-ia/faisabilite-mmo-solo.md), [mmo-flops-indes](../03-flops/mmo-flops-indes-crowdfunding.md)). Les survivants ont tous **Social ≥ 8 et Rétention ≥ 7**, avec souvent des graphismes ≤ 6.

| Non négociable dans le MVP | Différable | Exclu |
|---|---|---|
| Combat tactique impeccable (aperçu exact, undo, télégraphie, phase simultanée) | PvP classé « Réacteur » (après le PvE) | LLM en combat |
| Groupe, échange, guilde, HDV dès le premier jour (leçon Brighter Shores) | Métiers profonds, forgemagie | Voix IA, PNJ conversationnels |
| Compagnons IA à gambits (un joueur = un personnage actif, pas de multicompte) | Housing / havre | Multi-région |
| Serveur autoritaire, économie dans une base, journaux et bilan de conservation | Mobile natif | Anti-triche noyau |
| Télémétrie d'entonnoir dès le prototype (20 premières minutes, abandons en combat, cohortes) | Saisons à règles mutantes (dès M+3 après l'EA) | Loot boxes, hasard payant, monnaie premium branchée sur l'HDV |
| Kill switches, hotfix sans déconnexion, bouton de feedback, playtest permanent | Outils de création pour joueurs | Crowdfunding à paliers chers, accès anticipé payant aux serveurs |

### 5.3 Calendrier en phases et KPI de passage

Fusion des plans des dossiers [acquisition](../06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [faisabilite](../05-tech-ia/faisabilite-mmo-solo.md) et [retention](../06-complements/retention-progression-onboarding-respect-du-temps.md) :

| Phase | Fenêtre (relative) | Contenu | KPI go/no-go |
|---|---|---|---|
| P0 Spikes + fake door | M0-M2 | 11 spikes techniques + spike d'art + landing A/B/C + Discord | Licence SpacetimeDB tranchée ; plafond Claude mesuré ; ≥ 2 000 e-mails ; ≥ 1 000 membres Discord |
| P1 Tranche verticale + devlogs | M2-M6 | MVP ; devlog vidéo toutes les 2 semaines (auteur visible, voix humaine) ; page Steam « Coming Soon » dès la DA verrouillée | 10 000 wishlists ; 5 créateurs « piliers » FR qui ont testé |
| P2 Alpha fermée puis Playtests en vagues | M6-M12 | 50-200 testeurs, puis Steam Playtest « limited » 500 → 2 000 → 5 000, invitations d'amis | J7 de cohorte ≥ 40 % ; ≥ 30 % des testeurs invitent un ami ; zéro perte de données |
| P3 Préinscription | M12-M14 | Date annoncée 3 à 6 semaines avant ; drops Twitch cosmétiques ; codes créateurs à partage de revenus | 50 000 wishlists ; **≥ 20 000 préinscrits** (seuil qui sépare le scénario pessimiste du central selon [taille-marche](../06-complements/taille-marche-tam-sam-som-tactical-mmo.md)) |
| P4 EA par vagues gratuites | M14-M18 | Ouverture par lots, canaux ajoutés à la volée, démo F2P plafonnée sur le vrai serveur + achat ou abonnement | 300-1 500 joueurs simultanés ; J30 ≥ 25 % (cohorte payante) ; moyenne du mois 2 ≥ 60 % du mois 1 ; avis Steam ≥ 80-85 % |
| P5 Saisons puis 1.0 | M18-M30 | Première saison « fresh start » à M+3 ; 1.0 traitée comme un relaunch nommé | Plancher du mois 4 ≥ 20 % du pic ; churn payant mensuel ≤ 15 % |

**Repères économiques** : ~270 abonnés couvrent les coûts fixes, ~870 paient en plus 2 000 € net par mois au dev. Le scénario central du marché vise ~2 000 payants à 12 mois et ~3 500 à 36 mois ([taille-marche](../06-complements/taille-marche-tam-sam-som-tactical-mmo.md), [unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)).

---

## 6. Risques majeurs et parades

Classement de la synthèse (probabilité × impact, échelle 1-5) qui croise la matrice juridique de [risques-juridiques](../06-complements/risques-juridiques-ip-ia-regulation.md) et les risques techniques et produit des autres dossiers.

| # | Risque | P | I | Parade | Signal d'alerte |
|---|---|---|---|---|---|
| 1 | **Pas d'audience** : le jeu est bon mais personne ne vient (Lythravel : 6 joueurs simultanés) | 4 | 5 | Construire l'audience 12-24 mois avant : fake door, devlogs, Discord, playtests en vagues, créateurs FR « piliers » (100-600 spectateurs) à partage de revenus et liberté de critique ; fresh start comme outil marketing | < 2 000 e-mails à M2 ; < 10 000 wishlists à M6 |
| 2 | **Chaîne de droits du code** sous les Consumer Terms Anthropic (section 11, non commercial) | 4 | 4 | Commercial Terms (API/Console) ou confirmation écrite d'Anthropic **avant le code de production** ; archiver les CGU à la date d'usage ; question n°1 à l'avocat (300 à 800 €) | Pas de réponse écrite |
| 3 | **Rétention qui s'effondre** après le pic (−83 à −99 % sur tous les cas observés) | 4 | 5 | Social et économie au lancement ; contrat de temps (aucune daily obligatoire, élan hors ligne, niveau max en 10-12 semaines à 5 h/semaine) ; saisons de 8-12 semaines ; pilotage par le ratio M2/M1 et le plancher du mois 4, jamais par le pic | M2/M1 < 60 % ; plancher M4 < 20 % du pic |
| 4 | **Plafond Claude insuffisant** ou politique commerciale modifiée | 3 | 4 | Mesurer la semaine 1 (protocole §1.4 de [capacite](../06-complements/capacite-production-agents-et-validation-stack.md)) ; tâches indépendantes avec fichiers de verrou ; pas d'agent teams ; modèle par rôle ; marge en crédits API | < 2,5 agents × 35 h/semaine |
| 5 | **Fun non vérifiable** : les agents optimisent la métrique, pas le plaisir | 4 | 4 | Tests de feel humains hebdomadaires ; playtest permanent ; questionnaire de motivations et grille Quantic Foundry ; simulation pour l'équilibre seulement | Durée médiane de session < 20 min ; abandons en combat > 10 % |
| 6 | **Look « slop » / patchwork IA** | 3 | 5 | Bible de style exécutable, linter, shader unifié, pipeline D ou C, QA vision + validation humaine en lot ; aucun photoréalisme | > 30 % de « slop » dans les réponses du fake door |
| 7 | **Licence SpacetimeDB** floue, ou éditeur qui change de cap | 3 | 4 | Questions écrites ; `rules` pur ; plan B Colyseus prototypé (bascule < 4 semaines) ; logique jamais dans les reducers | Réponse floue sous 3 semaines |
| 8 | **Bots et RMT** (tour par tour facile à automatiser) | 5 | 4 | Serveur autoritaire ; farm sans valeur (rendements dégressifs, ressources clés liées au compte) ; marché fermé aux comptes neufs ; graphe d'échanges ; bans en vagues différées ; idle officiel plafonné ; ni captcha ni QTE (les bots les résolvent mieux, leçon RuneScape) | Revenu horaire d'une activité > 1,5 fois la médiane ; ratio puits/robinets hors de 0,90-1,00 |
| 9 | **Duplication d'objets / bug économique** | 2 | 5 | Transactions atomiques, identifiant unique, int64, journal immuable, **bilan de conservation nocturne** (création − destruction = variation de masse), fuzzing par agents de chaque point d'entrée économique | Tout écart au bilan |
| 10 | **Parasitisme / look and feel trop proche d'Ankama** | 3 | 4 | Identité 100 % originale ; aucune référence Ankama dans les prompts ni en image de référence ; logs de prompts conservés ; dépôt INPI avant toute annonce du nom | Commentaires « c'est un clone de Wakfu » |
| 11 | **Licence d'un modèle** (Hunyuan dans l'UE, plan gratuit, musique sous procès) | 3 | 3 | Liste blanche dans le pipeline ; colonne « plan » dans `PROVENANCE.md` ; scanner de licences en CI | Asset sans provenance |
| 12 | **Client web non performant** (mobile, portable bas de gamme) | 2 | 4 | Spike S6 : carte iso de 100 sprites animés ; source vectorielle, runtime raster (atlas multi-résolution) ; cible 60 FPS desktop, ≥ 30 FPS mobile, < 5 s avant d'être jouable | Rendu < 30 FPS mobile |
| 13 | **Incident avec un mineur** sur le chat (DSA, Brésil 15.211) | 2 | 5 | Chat libre hors de portée des moins de 15/16 ans (pings et emotes pour tous) ; réglages protecteurs par défaut ; signalement en un clic ; coopération avec les autorités | — |
| 14 | **DDoS au lancement** (Dofus 3 en décembre 2024) | 3 | 3 | Hébergeur avec anti-DDoS inclus, WebSocket derrière un proxy, ouverture par vagues | — |
| 15 | **Dépendance fournisseur** (Stormgate hors ligne après le rachat de son hébergeur) | 2 | 4 | Serveur redéployable sur machine nue ; sauvegardes hors fournisseur ; restauration < 1 h testée (spike S11) ; engagement public de fin de vie (serveur publiable), qui sert aussi de réponse à Stop Killing Games | — |
| 16 | **Burn-out du solo** (LocalThunk, cadence intenable de Schedule I) | 3 | 5 | Ne jamais promettre de dates ni de cadence intenable ; automatiser le support N1, l'analytics et les notes de patch ; trancher la question « de quoi vit le dev pendant 6 à 18 mois » avant de commencer | Promesses de date non tenues |

**Top 5 à traiter avant d'écrire du code de production** : n°2 (CGU Anthropic), n°7 (licence SpacetimeDB), n°10 et n°11 (originalité et hygiène de licences), et la charte de monétisation publique (aucun hasard payant, aucune monnaie premium branchée sur l'HDV ni sur la puissance).

---

## 7. Ce qu'il faut automatiser (et ce qu'il ne faut jamais automatiser)

### 7.1 Matrice d'automatisation

Fusion de [faisabilite-mmo-solo](../05-tech-ia/faisabilite-mmo-solo.md), [capacite-production](../06-complements/capacite-production-agents-et-validation-stack.md) et [economie-mmo](../06-complements/economie-mmo-faucets-sinks-rmt.md) :

| Domaine | Ce que font les agents | Autonomie | Garde-fou humain | Cadence |
|---|---|---|---|---|
| Code client, serveur, outils | Tickets indépendants, worktrees, sous-agent relecteur contre la spec, hooks `Stop` qui exigent des tests verts, CI qui bloque toute régression | Élevée | Revue de tout changement touchant l'économie, l'auth ou les paiements | Continue |
| Contenu (sorts, monstres, quêtes, cartes) | Données déclaratives / DSL validées par Zod (leçon RuneScript de Jagex) ; cartes WFC + validateur | Élevée | Vision, ton, réécriture des textes | Continue |
| **Équilibrage** | Simulation nocturne : IA gloutonne (millions de combats), MCTS (50 000 à 400 000), quelques centaines de combats LLM par semaine pour la chasse aux combos ; patch de **données** avec le minimum de changements (principe Hearthstone, arXiv 1907.01623) | Élevée | Patch publié après validation | Toutes les 2 semaines |
| QA et charge | Bots headless via le SDK généré ; paliers 500 / 2 000 / 10 000 ; invariants économiques ; `loadtest:run` après chaque changement de schéma | Totale | — | À chaque changement de schéma |
| QA visuelle | Playwright + screenshots ; planches contact d'assets ; agent vision juge du style | Élevée | Validation en lot | À chaque lot d'assets |
| **Anti-bot / anti-RMT** | Score comportemental nocturne (temps de décision en combat, entropie, cycles 24/7), isolation forest, graphe des transferts, dossiers de preuves | Moyenne | Bans définitifs, cas limites, comptes payants | Nuit / vagues différées |
| Économie | Bilan quotidien de conservation, robinets et puits par source, Gini, revenu horaire par activité, rapport mensuel public façon EVE | Élevée (alertes) | Corrections | Quotidienne / mensuelle |
| Modération du chat | Filtre LLM en première passe, sourdine temporaire automatique, exposé des motifs (DSA art. 17) | Moyenne | Bans, appels | Temps réel |
| Support N1 | Tri, FAQ, brouillons de réponse | Élevée (en coulisses) | **Réponse signée par l'humain** ; piratages, litiges de paiement, appels de bans | Quotidienne |
| SRE | Monitoring, alertes, redémarrage, restauration de sauvegarde | Moyenne | Rollback de base | Continue |
| Communication | Brouillons de notes de patch, devlogs générés depuis les commits, traductions FR/EN/ES/PT-BR, montage de clips verticaux | Élevée (brouillons) | **Relecture et signature humaines** | Hebdomadaire |
| Conformité RGPD / DSA | Registre, politiques, scripts d'export et de suppression, gabarits de motivation | Moyenne | Relecture juridique | Au fil de l'eau |
| Analytics | Entonnoir des 20 premières minutes, cohortes J1/J7/J30, M2/M1, rapport hebdomadaire par persona | Totale | — | Hebdomadaire |
| Pipeline d'assets | Génération sous contraintes, normalisation, linter, packing d'atlas, provenance | Élevée | Direction artistique, validation en lot | Par lots |

### 7.2 Ne jamais automatiser

- **L'argent** : prix, remboursements exceptionnels, changements de modèle économique.
- **Les bans définitifs et les appels contestés** (RGPD art. 22, et rejet total de la cible).
- **La parole publique en situation de crise.**
- **La vision créative** : DA, ton, choix de game design.
- **Tout texte signé envoyé à la communauté** : le tabou « insulté en tant qu'humain ».

---

## 8. Budget consolidé hors abonnement Claude

| Poste | Préproduction | Bêta | Après lancement | Source |
|---|---|---|---|---|
| Abonnement Claude | Max ~92 €/mois ; **Ultra 200 $ recommandé** pour la vélocité | idem | idem (inclus dans les ~900 €) | [capacite](../06-complements/capacite-production-agents-et-validation-stack.md) |
| Crédits API / Commercial Terms (si exigés par le risque n°2) | 0 à 1 500 $/mois selon la décision | idem | idem | à trancher |
| Hébergement | 0 (Maincloud Free) | ~25-100 € | 99-360 €/mois | [moteur](../05-tech-ia/moteur-et-architecture-agents.md), [faisabilite](../05-tech-ia/faisabilite-mmo-solo.md) |
| Assets | ~0 si art par le code ; 800-1 500 $ si génération | +200-500 $ | flux continu modeste | [unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) |
| Ponctuels | INPI ~190 € la première classe [À VÉRIFIER] ; avocat 300-800 € ; Steam Direct 100 $ | — | expert-comptable, assurance | [risques-juridiques](../06-complements/risques-juridiques-ip-ia-regulation.md) |
| **Total de fonctionnement** | **~90-260 €/mois** | **~260 €/mois** | **~900 €/mois** | [unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) |

Le besoin de trésorerie technique est d'environ **4 000 € sur 24 mois** si le jeu génère des revenus dès son ouverture. **La vraie question financière est la subsistance du dev pendant 6 à 18 mois**, pas l'infrastructure. Côté aides : le FAJV Écriture (10 000 €) exige une formation RNCP jeu vidéo ou un jeu commercialisé ; les aides de préproduction et de production ainsi que le CIJV exigent une société ([unit-economics](../06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)).

---

## 9. Spikes à exécuter avant la décision finale entre les trois propositions

Reprise des 11 spikes de [capacite-production](../06-complements/capacite-production-agents-et-validation-stack.md), complétés par la synthèse.

| # | Spike | Critère go | Effort |
|---|---|---|---|
| S0 | **CGU Anthropic** : confirmation écrite (Claude Code sous Max/Ultra pour un jeu commercial) ou passage aux Commercial Terms | Réponse écrite archivée | 1 h + attente |
| S1 | Licence SpacetimeDB : 7 questions écrites | Cf. §2.4 | 1 h + attente |
| S2 | Mesure du plafond Claude (Ultra et Max) | ≥ 2,5 agents × 35 h/semaine, sinon replanifier | 5 jours |
| S3 | Tranche verticale : 1 carte, 2 personnages, 1 combat 1v1, SpacetimeDB TS + Phaser | Combat complet sans désynchronisation ; lignes par session mesurées | 30-60 sessions |
| S4 | Test de charge : 500, 2 000 et 10 000 bots | p95 < 100 ms à 2 000 ; zéro violation d'invariant | 20-40 sessions + < 50 € |
| S5 | Simulateur d'équilibrage : 4 classes squelettes | 100 000 combats par nuit ; détection d'un déséquilibre injecté | 40-80 sessions |
| S6 | Performance du client web (100 sprites animés, UI DOM, mobile) | 60 FPS desktop, ≥ 30 FPS mobile, < 5 s avant d'être jouable | 15-30 sessions |
| S7 | Migration de schéma à chaud + correctif de reducer sans déconnexion | Aucune perte, aucune déconnexion | 10-20 sessions |
| S8 | Plan B Colyseus : même combat en room + Postgres | Bascule estimée < 4 semaines | 30-50 sessions |
| S9 | Paiement : Paddle/Stripe → service annexe → reducer signé | Idempotence et journal d'audit | 10-20 sessions |
| S10 | Télémétrie anti-bot sur les bots de S4 | > 90 % détectés, < 1 % de faux positifs humains | 15-30 sessions |
| S11 | Sauvegarde et restauration | Restauration < 1 h, perte < 5 min | 5-10 sessions |
| **S12** | **Spike d'art** (< 20 $) : 1 classe, 3 tenues, 5 animations, 8 directions, en **D** (3D → sprites), **C** (SVG cut-out) et **F/C pur code** ; même shader unifié | Cohérence jugée en lot par l'humain + 20 testeurs ; lisibilité à 64 px ; coût par variante ; possibilité d'affirmer « aucune image générée » | 20-40 sessions |
| **S13** | **Fake door A/B/C** (§4.5) | Seuils du §4.5 | 2 mois de trafic |

Total : **~250 à 450 sessions, soit 4 à 6 semaines calendaires** (hors durée du fake door, qui tourne en parallèle). C'est le prix pour transformer « faisable » en « mesuré ».

---

## 10. Questions à faire trancher par l'utilisateur

1. **CGU Anthropic** : accepte-t-il de sortir de « seulement l'abonnement Claude » (API sous Commercial Terms) si Anthropic ne confirme pas par écrit que Claude Code sous Max/Ultra couvre un usage commercial ? C'est la seule dépense potentiellement lourde (jusqu'à 8 000-20 000 $ en équivalent API pour le MVP).
2. **Budget hors Claude** : ~90 à 260 €/mois avant le lancement, ~900 €/mois après, plus 800 à 2 000 $ d'assets si l'on génère. Est-ce acceptable ?
3. **Subsistance** : de quoi vit-il pendant 6 à 18 mois ? Cette réponse décide du calendrier et du choix de société (micro-entreprise, puis SASU avant le lancement commercial).
4. **Art** : préfère-t-il le levier marketing « aucune image générée » (art par le code, plafond artistique plus bas) ou la richesse du pipeline 3D → sprites (assets générés, divulgués) ? Le spike S12 donnera les éléments.
5. **Exposition personnelle** : est-il prêt à être le visage du projet (devlogs vidéo en voix humaine, build in public, signature des notes de patch) ? Toute la doctrine de communication repose sur un auteur humain visible.
6. **Disponibilité de revue** : peut-il consacrer 4 à 6 h par jour à la revue (game feel, DA, validation en lot) ? C'est le goulot réel du calendrier.

---

## 11. Zones d'ombre de cette synthèse

- **Aucune donnée indépendante sur les performances de SpacetimeDB** (benchmarks, benchmark LLM et témoignages viennent de son éditeur). Seul BitCraft prouve la tenue en production, et son client est sur Unity.
- **La consommation réelle des reducers par joueur** et l'egress par joueur sont des hypothèses : tous les coûts d'hébergement sont à recaler par le spike S4.
- **Le plafond réel d'Ultra** n'est publié nulle part. Toute l'estimation calendaire dépend du spike S2.
- **La portée exacte de la section 11 des Consumer Terms d'Anthropic** pour Claude Code sous Max/Ultra n'a pas été confirmée par Anthropic. Le dossier juridique la classe comme risque n°1, mais seule une réponse écrite ou un avocat peut trancher.
- **La qualité réelle des pipelines C et D** sur notre DA n'est pas prouvée (aucun prototype réalisé). Les notes des tableaux sont des jugements d'auteur.
- **Les CGU de PixelLab et Retro Diffusion** n'ont pas pu être lues.
- **La position d'Ankama sur l'IA générative** n'a pas été trouvée. Elle ferait jurisprudence pour la cible.
- **Les voix des devs et des joueurs sur X et les forums** sont presque absentes : le quota de recherche web était épuisé dans presque tous les dossiers sources.
