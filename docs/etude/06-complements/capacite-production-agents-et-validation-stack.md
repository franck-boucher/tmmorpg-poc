# Capacité réelle de production d'un solo avec agents Claude, et validation de la stack (SpacetimeDB, charge, équilibrage par simulation, anti-bot)

> **Périmètre** : (1) débit et coûts réels de Claude (plans Pro, Max et Ultra, API, crédits d'usage) ; (2) cas mesurés de jeux ou logiciels construits majoritairement par agents (Elegon, fly.pieter.com, Vibe Jam, Blackholio, le compilateur C d'Anthropic, BitCraft comme référence SpacetimeDB) ; (3) licence et coûts de SpacetimeDB auto-hébergé et Maincloud, comparés à Colyseus et Nakama ; protocole de test de charge ; (4) équilibrage et QA par simulation headless ; (5) anti-bot accessible à un solo.
> **Période** : juillet 2025 à décembre 2026.
> **Méthode** : lecture directe des sources primaires (docs Anthropic, centre d'aide Claude, fichier LICENSE et blog SpacetimeDB, pages de prix Colyseus et Heroic Labs, SteamCharts, page Steam, METR, arXiv, GitHub). Les prix API viennent de la référence API Anthropic en cache au 3 novembre 2026. **Limite importante** : le budget de recherche web partagé de la session (200 requêtes pour tous les agents) était épuisé au démarrage de ce dossier. Je n'ai donc fait **aucune recherche web**, seulement des lectures d'URL connues. Conséquence : il manque presque tous les témoignages de développeurs sur X et YouTube ainsi que l'analyse Gamalytic (voir *Zones d'ombre*).
> **Date** : 4 décembre 2026.
> **Légende** : **FAIT** (source primaire lue) · **CALCUL** (dérivé arithmétiquement de faits cités) · **ESTIMATION** (mon jugement, hypothèses explicites) · **[non revérifié]**.

---

## TL;DR

- **Les plans Claude n'ont plus de quota chiffré public.** Max coûte 100 $/mois pour 5 fois l'usage de Pro, sur la fenêtre de 5 h comme sur la semaine. Ultra (l'ex-« Max 20x », même prix) coûte 200 $/mois pour 10 fois Pro par semaine, **sans limite de 5 h** pour les comptes vérifiés. Max et Ultra ont en plus une limite hebdomadaire séparée pour Fable. Au-delà, les « crédits d'usage » sont facturés **au tarif API standard** (**FAIT**, [claude.com/pricing](https://claude.com/pricing), [article Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)). Le dernier chiffrage horaire public date de juillet 2025 : 24 à 40 h d'Opus 4 par semaine sur le plan à 200 $ (**FAIT**, [TechCrunch](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/)). Ce plafond hebdomadaire reste **le facteur limitant n°1 du projet**, et il faut le mesurer soi-même la première semaine (protocole en §1.4).
- **Prix API (référence au 03/11/2026)** : Opus 5.5 à 4 $ en entrée et 20 $ en sortie par million de tokens (lecture de cache : 0,20 $). Sonnet 5.5 à 2 $/10 $ (lecture de cache : 0,10 $). Haiku 5.5 à 0,10 $/0,50 $. Le traitement par lots (Batch) divise le prix par deux. Anthropic mesure en entreprise une moyenne d'**environ 13 $ par développeur et par jour actif** (150 à 250 $ par mois), sous 30 $/jour pour 90 % des utilisateurs. Les *agent teams* consomment **environ 7 fois plus** de tokens qu'une session simple (**FAIT**, [docs coûts Claude Code](https://code.claude.com/docs/en/costs)).
- **Meilleur étalon mesuré d'un projet piloté par agents** : le compilateur C d'Anthropic. 16 agents Opus 4.6 en parallèle, environ 2 000 sessions en deux semaines, environ 2 milliards de tokens en entrée et 140 millions en sortie, **un peu moins de 20 000 $**, pour environ **100 000 lignes de Rust** qui compilent Linux 6.9 (**FAIT**, [Anthropic Engineering](https://www.anthropic.com/engineering/building-c-compiler)). Cela fait **environ 10 $ et 50 lignes par session, soit environ 0,20 $ par ligne conservée** *(corrigé le 03/12/2026 : la version précédente indiquait par erreur « 0,20 $ par session »)*, mais avec un oracle parfait (GCC et des suites de tests existantes). Un jeu n'a pas d'oracle pour le « fun » : le goulot sera **ton temps de revue**, pas les tokens (**CALCUL + ESTIMATION**).
- **Estimation du MVP** (1 zone, 4 classes, combat, économie, chat) : 70 000 à 110 000 lignes, tests compris, soit environ **1 500 à 2 500 sessions d'agent (40 à 80 semaines-agent)**. Avec 3 ou 4 agents en parallèle, cela fait **3 à 6 mois calendaires**, pour un équivalent API de **8 000 à 20 000 $**. **L'accès anticipé (EA)** demande 3 à 5 fois plus : **12 à 18 mois** au total. Le seul cas réel comparable, Elegon (MMORPG solo sur SpacetimeDB), en est à environ un an de développement, toujours en playtest, avec un EA visé « mid to early 2027 » (**FAIT** pour Elegon, **ESTIMATION** pour le reste).
- **Licence SpacetimeDB : le risque est confirmé, il n'est pas levé.** Le texte du LICENSE accorde l'usage gratuit avec « no more than one SpacetimeDB instance in production ». **Ni « instance » ni « production » ne sont définis**, ni dans la licence ni dans le billet *Misconceptions* du 20/11/2026. Le changement de licence vers l'AGPLv3 avec exception de linking intervient le 25/11/2031 (**FAIT**, [LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt), [misconceptions](https://spacetimedb.com/blog/misconceptions-about-spacetime)). Il faut une réponse écrite de Clockwork Labs **avant** d'écrire du code serveur qui en dépend.
- **Décision SpacetimeDB : GO CONDITIONNEL** pour le MVP et le prototype de charge. Le GO est définitif seulement si Clockwork confirme par écrit qu'une instance sur un seul serveur peut héberger plusieurs bases (monde + combats) en commercial. Sinon on bascule sur Maincloud, ou sur le plan B Colyseus (MIT) + Postgres. Pour que la bascule coûte des jours et non des mois, **la logique de jeu doit rester une librairie TypeScript pure** (§3.5).
- **Coût Maincloud (CALCUL)** : les crédits TeV sont convertibles entre usages à taux fixe. 1 $ de dépassement correspond à environ 3,1 millions d'appels « moyens », ou 13 Go d'egress, ou 1 Go de stockage par mois. Exemple : 2 000 joueurs simultanés en tour par tour coûteraient de l'ordre de **300 à 600 $/mois**, et c'est l'egress qui domine. Un serveur dédié auto-hébergé coûte 99 à 259 €/mois chez Hetzner (chiffres du dossier `faisabilite-mmo-solo.md`).
- **Promesses SpacetimeDB : livrées, mais en première version** *(corrigé le 03/12/2026)*. Le blog n'a publié aucun billet d'annonce, mais les notes de version GitHub montrent que la **communication inter-bases asynchrone** est sortie en v2.14.0 (30/10/2026) pour les modules Rust et TS, puis étendue au C# et au C++ en v2.17.0 (02/12/2026). Le **stockage hiérarchisé** (mémoire, disque local et stockage objet) est sorti en v2.16.1 (20/11/2026). Il est **opt-in par table**, c'est une « first version », et les index restent en RAM. La communication inter-bases **synchrone (transactions atomiques entre bases) n'est toujours que « planned »**. SpacetimeDB n'a pas non plus de **webhooks entrants**, ce qui impose un service annexe pour les paiements (**FAIT**, [releases GitHub](https://github.com/clockworklabs/SpacetimeDB/releases), [scaling](https://spacetimedb.com/blog/how-does-spacetime-scale), [Convex vs Spacetime](https://spacetimedb.com/blog/why-you-should-choose-convex)).
- **Équilibrage par simulation : c'est faisable et c'est l'état de l'art académique**, par exemple l'évolution des paramètres de cartes Hearthstone pour ramener les winrates vers 50 % avec un minimum de changements ([arXiv 1907.01623](https://arxiv.org/abs/1907.01623)). Avec un moteur TS déterministe et des IA scriptées ou MCTS, on peut simuler **100 000 combats et plus par nuit sur un seul serveur** (**ESTIMATION**). Les agents LLM coûtent environ **0,02 $ par combat sur Haiku 5.5** et 0,33 $ sur Sonnet 5.5 (deux fois moins en Batch) : on les réserve à la chasse aux exploits, pas au volume (**CALCUL**).
- **Anti-bot** : BattlEye ne publie aucun prix (contact commercial uniquement) et les anti-triches noyau sont **inapplicables à un client web**. Pour un solo, l'anti-bot repose sur un serveur autoritaire, de la télémétrie comportementale, de l'analyse de graphe des échanges, des bannissements par vagues différées et du game design anti-farm (**FAIT** pour BattlEye, **ANALYSE** pour le reste).

---

## Chronologie & chiffres clés

| Date | Événement | Chiffre clé | Source |
|---|---|---|---|
| 28/07/2025 | Anthropic annonce des limites hebdomadaires (effectives le 28/08/2025) | Plan à 200 $ : 240-480 h de Sonnet 4 et **24-40 h d'Opus 4** par semaine ; moins de 5 % des abonnés touchés ; motif : usage « 24/7 » en arrière-plan et partage de comptes | [TechCrunch (faits)](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/) |
| 10/07/2025 | Étude METR sur des développeurs open source expérimentés | **19 % plus lents** avec l'IA début 2025 (16 développeurs, 246 tickets), alors qu'ils s'attendaient à +24 % ; METR juge lui-même ces résultats dépassés | [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) |
| 21/06/2025 | BitCraft entre en accès anticipé (serveur 100 % SpacetimeDB) | Pic de 4 382 joueurs simultanés (juin 2025) | [SteamCharts](https://steamcharts.com/app/3454650) |
| 16/12/2025 | Nouvelle grille Maincloud | Free 0 $ / Pro 25 $ / Team 250 $ | [pricing](https://spacetimedb.com/pricing) |
| 21/01/2026 | Blackholio (clone d'agar.io) fait avec Claude Code et SpacetimeDB | 4 prompts, environ 30 min, « worked on the first try » | [blog SpacetimeDB](https://spacetimedb.com/blog/building-with-claude-code) |
| 05/02/2026 | Compilateur C construit par 16 agents Claude en parallèle | ~2 000 sessions, ~20 000 $, ~100 000 lignes | [Anthropic Engineering](https://www.anthropic.com/engineering/building-c-compiler) |
| Mars 2026 | BitCraft relance son monde (wipe) | Pic de 2 820, moyenne de 1 829 | [SteamCharts](https://steamcharts.com/app/3454650) |
| Avril-mai 2026 | Cursor Vibe Jam 2026 | Au moins 90 % du code écrit par IA ; 25 000 $ pour le 1er prix ; plus de 50 000 $ au total | [vibejam.com](https://vibejam.com/) |
| 14/05/2026 | Benchmark de l'éditeur SpacetimeDB 2.0 | ~280-300 000 transactions/s sur un nœud (source vendeur) | [benchmarking](https://spacetimedb.com/blog/benchmarking) |
| 03/09/2026 | Billet « Ok, but does it scale? » | Une base = un acteur mono-thread, données en RAM ; disque/objet et inter-bases asynchrone annoncés pour le 31/10/2026 (livrés ensuite en v2.14.0 et v2.16.1, voir plus bas) | [scaling](https://spacetimedb.com/blog/how-does-spacetime-scale) |
| 22/09/2026 | Évaluation METR d'Opus 5.5 | « incremental improvement above Fable 5.1 », sans horizon temporel publié | [METR](https://metr.org/blog/2026-09-22-claude-opus-5-5/) |
| Oct. 2026 | Creux de BitCraft | Moyenne de 394, pic de 542 | [SteamCharts](https://steamcharts.com/app/3454650) |
| 30/10/2026 | SpacetimeDB v2.14.0 | Communication inter-bases **asynchrone** livrée (Rust et TS) | [releases](https://github.com/clockworklabs/SpacetimeDB/releases) |
| 13/11/2026 | BitCraft 1.0 | Pic de 2 280 ; 70 % d'avis positifs sur 2 881 (avis en anglais) ; 73 % sur les 379 avis des 30 derniers jours | [Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/) |
| 20/11/2026 | Billet *Misconceptions* | « unrestricted single-instance production self-hosting », sans définition d'« instance » | [blog](https://spacetimedb.com/blog/misconceptions-about-spacetime) |
| 20/11/2026 | SpacetimeDB v2.16.1 | Stockage hiérarchisé (mémoire, disque, objet) en première version, opt-in par table | [releases](https://github.com/clockworklabs/SpacetimeDB/releases/tag/v2.16.1) |
| 24/11/2026 | Interview Elegon (MMO solo) | Un peu plus d'1 an de dev ; 198 tables, 46 vues ; EA visé courant 2027 | [blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers) |
| 03-04/12/2026 | Le client BitCraft (projet **Unity**) passe open source (annonce le 03/12, code publié le 04/12) ; le serveur l'était déjà depuis « nearly a year » | Code sous Apache-2.0, assets sous BitCraft Community License ; serveurs privés interdits | [BitCraft news](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow) |
| 07/12/2026 | Les crédits d'usage Claude achetés à partir de cette date expirent après 12 mois | Facturés au tarif API standard, non remboursables | [support Claude](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans) |

---

## Analyse détaillée

### 1. Débit et coûts Claude

#### 1.1 Ce que disent les plans en décembre 2026 (FAIT)

| Plan | Prix | Usage | Fenêtre 5 h | Hebdo | Fable | Crédits API mensuels |
|---|---|---|---|---|---|---|
| Pro | 20 $/mois (17 $ en annuel) | 1x | Oui | Oui | Payé en crédits d'usage | Aucun |
| Max | 100 $/mois | 5x Pro, sur 5 h **et** sur la semaine | Oui | Oui | Inclus, jusqu'à la moitié de la limite hebdo | 100 $ (**inutilisables dans Claude Code**) |
| Ultra | 200 $/mois | **10x Pro par semaine** | **Non** (comptes vérifiés) | Oui | Inclus, jusqu'à la moitié de la limite hebdo | 200 $ (inutilisables dans Claude Code) |

Sources : [claude.com/pricing](https://claude.com/pricing), [Max](https://support.claude.com/en/articles/11049741-what-is-the-max-plan), [Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan), [Claude Code avec Pro/Max](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan), [limites](https://support.claude.com/en/articles/11647753-understanding-usage-and-length-limits).

Ce qu'il faut retenir :
- **Les limites sont partagées** entre claude.ai, Claude Code et Desktop. Une conversation de recherche consomme le même budget que le code.
- **Aucun chiffre en heures ou en tokens n'est publié.** La consommation dépend du modèle, de l'effort, de la longueur du contexte et des outils ou connecteurs (« token-intensive »).
- La vérification Ultra est automatique (historique du compte et des paiements). Un compte non vérifié garde une limite de 5 h temporaire.
- **Au-delà du plafond**, on active les crédits d'usage au **tarif API standard**, ou on attend le reset. Les crédits API mensuels inclus dans Max et Ultra **ne servent ni dans Claude Code ni dans l'app**. Ils ne servent que pour l'API, par exemple pour un simulateur qui appelle Haiku en Batch.
- Anthropic se réserve d'ajouter d'autres plafonds et « ne garantit pas un service ininterrompu ». **Risque de dépendance** : le calendrier du projet dépend d'une politique commerciale modifiable à tout moment.

#### 1.2 Prix API et repères de consommation (FAIT)

| Modèle | Entrée / sortie ($/M tokens) | Lecture de cache | Remarque |
|---|---|---|---|
| Opus 5.5 | 4 / 20 | 0,20 | Modèle par défaut ; thinking non désactivable ; effort par défaut `medium` |
| Sonnet 5.5 | 2 / 10 | 0,10 | Sur le benchmark SpacetimeDB (TS) : 73,7 %, contre 87,6 % pour Opus 5.5 |
| Haiku 5.5 | 0,10 / 0,50 (jusqu'à 100 000 tokens de prompt) | — | Idéal pour les sous-agents de lecture et les IA de simulation |
| Fable 5.2 | 8 / 40 | 0,20 | 90,8 % sur le benchmark SpacetimeDB (TS) |
| Batch | −50 % | — | Asynchrone, parfait pour les simulations de nuit |

Sources : référence API Anthropic (cache du 03/11/2026), [benchmark LLM SpacetimeDB](https://spacetimedb.com/llm-benchmarks).

Repères mesurés par Anthropic ([docs coûts](https://code.claude.com/docs/en/costs)) :
- environ **13 $ par développeur et par jour actif**, 150 à 250 $ par mois, sous 30 $/jour pour 90 % des utilisateurs (déploiements entreprise, usage humain supervisé) ;
- les **agent teams consomment environ 7 fois plus** de tokens qu'une session standard (coéquipiers en plan mode) ;
- Anthropic recommande Sonnet pour les coéquipiers, Haiku pour les sous-agents simples, `/clear` entre deux tâches et un CLAUDE.md de moins de 200 lignes.

**Point clé sur la benchmark SpacetimeDB.** Ces scores sont mesurés **en mode « no guidelines »**, c'est-à-dire sans les guidelines officielles chargées. Avec elles, les scores devraient être plus hauts, mais je ne les ai pas relevés. Sonnet 5.5 échoue sur 1 tâche backend SpacetimeDB sur 4. Ses pires catégories sont *Tables* (35,7 %) et *Reducers* (52,9 %). Opus 5.5 est plus faible sur *Procedures* (65,2 %) et *Views* (66,7 %). **Conséquence pratique** : le code serveur SpacetimeDB doit être écrit en Opus (ou Fable) avec les guidelines officielles chargées en skill. Sonnet s'occupe du client et de l'UI, Haiku des simulations. (**FAIT** pour les scores, **ANALYSE** pour la répartition.)

#### 1.3 Étalons de débit réel

**A. Compilateur C d'Anthropic (FAIT, [source](https://www.anthropic.com/engineering/building-c-compiler))**
- 16 agents Opus 4.6, une boucle bash qui relance une session dès qu'une autre se termine, coordination par git avec des fichiers de verrou `current_tasks/`.
- Environ 2 000 sessions en 2 semaines, environ 2 milliards de tokens en entrée et 140 millions en sortie, **un peu moins de 20 000 $**.
- Environ 100 000 lignes de Rust, capables de compiler Linux 6.9 sur x86, ARM et RISC-V (billet du 05/02/2026). Ce n'est pas un remplaçant de GCC. Même avec toutes ses optimisations, le code produit est moins efficace que GCC sans optimisation. Le compilateur n'a pas d'assembleur ni d'éditeur de liens qui fonctionnent de façon fiable : ce sont les dernières briques que Claude a commencé à écrire, elles sont « still somewhat buggy », et la démo utilise ceux de GCC.
- **Ce qui a cassé** : les nouvelles features cassaient souvent l'existant (une CI a été ajoutée tard). Quand la tâche est monolithique (compiler le noyau), les 16 agents tombent sur le même bug et écrasent mutuellement leurs correctifs. La solution a été un **oracle** : GCC compile une partie aléatoire des fichiers, ce qui isole les bugs.
- La leçon principale de l'auteur tient en une phrase : « Write extremely high-quality tests ». Les sorties de test doivent être courtes, lisibles par grep, et un mode `--fast` doit échantillonner 1 % ou 10 % des tests.

**CALCUL** :
- environ 10 $ par session à 1M de tokens en entrée et 70 000 en sortie ;
- environ **50 lignes conservées par session** et **environ 0,20 $ par ligne conservée** ;
- au prix d'Opus 5.5 (−20 % par rapport à Opus 4.6), environ 0,16 $ par ligne pour un volume de tokens identique. **Mais attention** *(ajout du 03/12/2026)* : les modèles Claude 4.7 et suivants utilisent un nouveau tokenizer qui produit **environ 30 % de tokens en plus** pour le même texte ([pricing API](https://platform.claude.com/docs/en/about-claude/pricing)). Pour le même travail, le coût revient donc à environ 0,16 × 1,3 ≈ **0,21 $ par ligne**, soit à peu près le même prix. La baisse du tarif ne fait pas baisser le coût du projet.

**B. Développeur entreprise supervisé (FAIT)** : 13 $ par jour actif. C'est un humain qui pilote une ou deux sessions, et non des agents autonomes en parallèle.

**C. Elegon, MMORPG solo (FAIT, [interview](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers))**
- Un peu plus d'un an de développement, en solo, avec un client Godot C# et un serveur SpacetimeDB en Rust ; 198 tables et 46 vues.
- Le développeur a commencé avec environ 90 % de code écrit à la main, et utilise désormais les agents tous les jours. L'IA est utile, dit-il, quand elle est « used tastefully ».
- Le jeu est encore en playtest Steam 24 h/24 avec des wipes ; EA visé « mid to early 2027 ».
- **C'est l'étalon le plus proche de notre projet** : un solo compétent avec des agents atteint en environ 12 mois un monde jouable mais pas encore commercialisable.

**D. Blackholio (FAIT, [source](https://spacetimedb.com/blog/building-with-claude-code))** : un clone d'agar.io multijoueur en environ 30 minutes et 4 prompts, avec Phaser, React et SpacetimeDB en TS, hébergé sur Maincloud. **Il prouve la stack, pas le scope MMO.**

**E. METR (FAIT)** : en 2025, des développeurs expérimentés sur leur propre dépôt ont été **19 % plus lents** avec l'IA, tout en croyant être 20 % plus rapides ([METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). METR juge ces résultats dépassés. **Leçon** : il faut **mesurer** la vélocité (features livrées et testées par semaine), pas la ressentir.

#### 1.4 Protocole pour mesurer ton propre plafond (à faire la semaine 1)

1. Pendant 5 jours, sur Ultra, noter pour chaque session : modèle, effort, durée, coût estimé affiché par `/usage` (bloc *Session*, calculé au prix catalogue) et variation en % de la barre hebdomadaire.
2. **CALCUL** : équivalent $ du plafond hebdomadaire = Σ(coût estimé) / Σ(% de barre consommé).
3. Mesurer à part : 1 agent Opus effort `high` ; 1 agent Sonnet effort `medium` ; une session avec 3 sous-agents Haiku.
4. **Point de bascule** : si l'équivalent hebdomadaire couvre moins de 2,5 agents en parallèle × 35 h, le calendrier du §1.5 glisse proportionnellement. Il faut alors soit accepter le délai, soit ajouter des crédits d'usage (prix API).

#### 1.5 Estimation chiffrée : MVP et accès anticipé (ESTIMATION)

**Hypothèses** :
- stack TS : librairie de règles pure, module SpacetimeDB TS, client Phaser 4 et UI DOM ;
- 50 à 80 lignes conservées par session (l'étalon A est à 50 avec un oracle parfait ; on compense l'absence d'oracle par un scope plus classique et des modèles plus récents) ;
- 1 **semaine-agent** = un agent actif environ 35 h, soit environ 35 sessions ;
- ton temps de revue est de 4 à 6 h par jour.

| Bloc du MVP | Lignes de prod | Lignes de tests/outils | Sessions |
|---|---|---|---|
| Moteur de combat pur (grille, ligne de vue, PA/PM, effets, 4 classes × ~12 sorts, IA de monstres) | 10-14 k | 10-15 k | 350-550 |
| Serveur SpacetimeDB (comptes, persos, cartes, déplacements, instances de combat, loot, inventaire, HDV, chat, groupe) | 7-10 k | 5-8 k | 250-400 |
| Client (rendu iso, animations, UI inventaire/sorts/chat/HDV/fiche perso) | 12-20 k | 3-6 k | 400-700 |
| Pipeline de contenu (données 20-30 monstres, 100-200 objets, recettes ; intégration des assets) | 3-5 k + données | 1-2 k | 150-250 |
| Outillage (simulateur headless, bots, test de charge, CI, Playwright, déploiement, sauvegardes, observabilité) | 5-8 k | 2-4 k | 250-400 |
| **Total** | **37-57 k** | **21-35 k** | **≈1 400-2 300** |

- **Volume** : environ 1 500 à 2 500 sessions, soit **40 à 80 semaines-agent**.
- **Calendrier** : avec 3 ou 4 agents en parallèle, **3 à 6 mois**. Le goulot est ta revue du *game feel* et de la direction artistique, pas les tokens.
- **Équivalent API** : à 6-10 $ par session avec un mix Opus/Sonnet, **8 000 à 20 000 $** (CALCUL sur les hypothèses ci-dessus).
- **Sur Ultra (200 $/mois)**, c'est faisable seulement si le plafond mesuré au §1.4 autorise environ 3 agents en parallèle. Sinon, prévoir 0 à 1 500 $/mois de crédits ou allonger le calendrier.
- **Accès anticipé** : 3 à 5 fois le MVP (8 à 12 classes, 5 à 10 zones, donjons, métiers, guildes, PvP, monétisation, anti-bot, support, localisation). Cela fait **12 à 18 mois calendaires** au total et **150 à 300 semaines-agent**. C'est cohérent avec Elegon.
- **Confiance** : faible à moyenne. L'écart d'un facteur 2 vient surtout du plafond hebdomadaire inconnu et du nombre d'itérations de *feel* nécessaires.

**Leviers qui changent l'ordre de grandeur** (ANALYSE tirée de l'étalon A) :
- **un oracle par module**, c'est-à-dire des tests de propriétés et des replays déterministes de combats, pour que les agents travaillent sans toi ;
- **découper en tâches indépendantes**, faute de quoi les agents parallèles s'écrasent ;
- **une CI dès le jour 1** ;
- **un modèle par rôle** : Opus pour le serveur et l'architecture, Sonnet pour le client et l'UI, Haiku pour les sous-agents et les simulations ;
- **pas d'agent teams par défaut**, puisqu'elles coûtent 7 fois plus.

### 2. Cas mesurés de jeux construits par agents

| Cas | Durée | Taille | Production / joueurs | Revenus | Ce qui a cassé | Source |
|---|---|---|---|---|---|---|
| Elegon | ~1 an (en cours) | 198 tables, 46 vues | Playtest Steam 24/7, wipes ; nombre de joueurs non publié | Non publié | Bugs d'échange et de duplication gérés par des *kill switches* (désactivation à chaud) | [blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers) |
| fly.pieter.com | Non vérifiable ici | Non publié | « 100,000+ people » autodéclaré, sans source | F-16 à 29,99 $ ; pubs vendues via un lien Stripe ; montant non vérifié | Non vérifiable ici | [fly.pieter.com](https://fly.pieter.com) |
| Blackholio | ~30 min | Petit | Démo | 0 | Rien, hors réglages de *feel* | [blog](https://spacetimedb.com/blog/building-with-claude-code) |
| Compilateur C (hors jeu) | 2 semaines | ~100 k lignes | — | — | Régressions, agents qui se marchent dessus | [Anthropic](https://www.anthropic.com/engineering/building-c-compiler) |
| BitCraft (référence de stack, pas d'agents) | Plusieurs années, équipe | Serveur et client open source | Pic de 4 382 → creux de 394 → 2 280 à la 1.0 | 15,79 € + cosmétiques | La rétention (problème de design), pas la technique | [SteamCharts](https://steamcharts.com/app/3454650), [Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/) |
| Vibe Jam 2026 | 1 mois | Jeux web, ≥ 90 % de code IA, sans login, chargement quasi instantané | La page lue n'affiche ni participants ni gagnants | 25 000 / 10 000 / 5 000 $ + 12 × 1 000 $ | — | [vibejam.com](https://vibejam.com/) |

**Tableau des piliers** (pertinents pour la question de faisabilité, notes /10, ESTIMATION) :

| Pilier | Elegon | fly.pieter.com | BitCraft (stack) | Commentaire |
|---|---|---|---|---|
| Réalisation technique et performance | 7 | 6 | 8 | La technique SpacetimeDB tient la charge (pic de 4 382). fly mise sur la friction zéro, pas sur la profondeur |
| Gestion live et communication | 7 | 8 | 6 | Elegon : kill switches et correctifs sans déconnexion. fly : build in public sur X. BitCraft : wipes |
| Progression et rétention | ? | 3 [non revérifié] | 4 | BitCraft a perdu environ **83 %** de ses joueurs simultanés moyens entre juin 2025 et janvier 2026 (moyenne de 3 125 à 531), et environ 87 % au creux d'octobre 2026 (394) *(corrigé : « 90 % » auparavant)* |
| Économie et monétisation | ? | 7 | 6 | fly : pubs de startups et un objet à 29,99 $, un modèle opportuniste qui marche sur une audience X |
| Business, timing et marketing | 6 | 9 | 6 | L'audience préalable du créateur fait le succès de fly. Elegon : wishlist Steam |
| Onboarding et accessibilité | 6 | 10 | 5 | Navigateur, pas de chargement, pas de login : c'est la règle d'or du Vibe Jam |

**Voix des joueurs et des développeurs** (sources limitées, voir *Zones d'ombre*) :
- **Steam, BitCraft (avis utilisateurs)** : 70 % positifs sur 2 881 avis, 73 % sur les 30 derniers jours après la 1.0 ([Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/)). **OPINION MAJORITAIRE positive mais tiède.** La technique n'est pas le sujet, la rétention si.
- **Développeur d'Elegon (interview vidéo transcrite sur le blog de l'éditeur)** : l'IA est utile quand elle est « used tastefully », pas en boîte noire. Il ne délègue pas la conception ([blog](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers)).
- **Ingénieur Anthropic (blog)** : « Write extremely high-quality tests ». Le vérificateur doit être presque parfait, sinon les agents résolvent le mauvais problème ([Anthropic](https://www.anthropic.com/engineering/building-c-compiler)).

### 3. Stack : SpacetimeDB, Colyseus, Nakama

#### 3.1 Licence SpacetimeDB : ce qui est écrit (FAIT)

- BSL 1.1, avec un *Additional Use Grant* : usage autorisé si l'application n'utilise « no more than one SpacetimeDB instance in production » et ne revend pas SpacetimeDB comme service de base de données ([LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt)).
- Change Date au 25/11/2031, puis passage en AGPLv3 avec exception de linking (le code du jeu n'a pas à être ouvert).
- *Misconceptions* (20/11/2026) parle d'« unrestricted single-instance production self-hosting », via Docker ou `spacetime start`. **Aucune définition d'« instance »** ([blog](https://spacetimedb.com/blog/misconceptions-about-spacetime)).
- La page de prix ne donne **aucune condition commerciale pour le multi-instance hors Enterprise**. Enterprise propose un déploiement on-prem ou BYO cloud avec « Customized pricing & licensing » : un forfait mensuel pendant le développement, puis une **facturation par nœud** en production ([pricing](https://spacetimedb.com/pricing)).
- Elegon tourne en auto-hébergé sur Railway, avec des serveurs **US et EU séparés** plus un serveur d'auth. Son régime de licence **n'est pas discuté** dans l'interview. *(Correction du 03/12/2026 : la blague « Lawyers are listening » ne porte pas sur la licence. Il la fait juste avant d'avouer qu'il a repris l'idée des kill switches dans le serveur open source de BitCraft.)* Deux serveurs de jeu séparés, plus un serveur d'auth, cela fait au moins deux instances SpacetimeDB en production. **Clockwork le tolère publiquement**, puisque l'éditeur publie l'interview, mais ce n'est pas une interprétation écrite de la licence.

**Questions à envoyer par écrit à Clockwork Labs** (formulaire « Meet with a Founder », Discord officiel, puis confirmation par e-mail) :
1. « Instance » = un processus `spacetimedb-standalone` ? Une machine ? Une base publiée ?
2. Une instance peut-elle héberger **plusieurs bases** en production (monde + N bases de combat ou de région) ?
3. Une instance de staging ou de test de charge compte-t-elle comme « production » ?
4. Un nœud de secours (failover froid) compte-t-il comme une deuxième instance ?
5. Quel est le prix Enterprise par nœud pour 2 à 4 nœuds (EU + US) ?
6. Le stockage hiérarchisé (v2.16.1) et l'inter-bases asynchrone (v2.14.0) sont-ils disponibles en auto-hébergé *standalone*, ou seulement sur Maincloud ? Quel est le calendrier de l'inter-bases synchrone ?
7. Webhooks entrants : quelle date ?

#### 3.2 Capacité et limites techniques (FAIT, sources vendeur)

- **Débit** : environ 280 à 300 000 transactions/s sur un nœud (14900K), contre environ 10 000 pour Bun + Postgres, d'après le benchmark de l'éditeur sans test Jepsen. Un employé dit avoir atteint 100 000 TPS « on modest hardware » sur un projet personnel ([benchmarking](https://spacetimedb.com/blog/benchmarking), [need to scale](https://spacetimedb.com/blog/okay-but-does-it-need-to-scale)).
- **Architecture** : chaque base est un **acteur mono-thread**. Jusqu'en novembre 2026, toutes ses tables étaient en RAM sur le leader, donc la taille était bornée par la RAM de la machine ([scaling](https://spacetimedb.com/blog/how-does-spacetime-scale)). **Mise à jour du 03/12/2026** : la v2.16.1 (20/11/2026) ajoute un stockage hiérarchisé **opt-in par table** (mémoire, disque local, stockage objet). C'est une « first version » : les index restent en RAM, et une transaction est annulée si la lecture de données froides échoue. Maincloud applique par défaut une limite de 24 Gio de RAM résidente par base. La v2.14.0 (30/10/2026) a livré la communication inter-bases **asynchrone** (outbox, callbacks de résultat), sans garantie de livraison documentée ([releases](https://github.com/clockworklabs/SpacetimeDB/releases)).
- **Partitionnement** : BitCraft découpe son monde en une base racine et des bases régionales, mais **aucun nombre de joueurs simultanés par région n'est publié**.
- **Clients** : le client de BitCraft est un **projet Unity** ([BitCraft news](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow)). Il n'existe **aucune preuve publique d'un client web SpacetimeDB à l'échelle MMO**. Le SDK TS est officiel (React, Node, Bun, Deno…) ; Godot n'est pas listé dans le README ([GitHub](https://github.com/clockworklabs/SpacetimeDB)).
- **Lacunes reconnues par l'éditeur lui-même** : pas de runtime Node complet (il faut un service annexe), **pas de webhooks entrants**, outillage LLM jugé moins abouti que celui de Convex ([billet](https://spacetimedb.com/blog/why-you-should-choose-convex)).

**Implication pour un tactical MMO (ANALYSE)** :
- Le tour par tour génère peu de transactions. Un monde de 2 000 joueurs simultanés à environ 0,2 action/s fait environ 400 transactions/s, **trois ordres de grandeur sous le plafond annoncé**. Le risque n'est donc pas le débit d'une base.
- Les vrais risques sont ailleurs :
  - la **RAM**, si tout l'historique (logs de combat, HDV) reste en table. Le stockage hiérarchisé de la v2.16.1 atténue ce risque, mais c'est une première version à tester au spike S4 ;
  - l'**egress des abonnements** ;
  - l'**absence de transactions atomiques inter-bases**, qui oblige à garder **toute l'économie (inventaires + HDV) dans une seule base** ;
  - les **migrations de schéma** sur des données vivantes, non testées ici.

#### 3.3 Coûts Maincloud (FAIT + CALCUL)

Paliers ([pricing](https://spacetimedb.com/pricing)) :
- Free : 2 500 TeV (≈ 3 M appels, 12,5 Go d'egress, 1 Go de stockage)
- Pro : 25 $ pour 100 000 TeV (≈ 120 M appels, 500 Go, 40 Go)
- Team : 250 $ pour 250 000 TeV (≈ 300 M appels, 1 250 Go, 100 Go)
- Dépassement : **2 592 TeV par dollar**

**CALCUL** : les ratios sont identiques sur les trois paliers (1 200 appels, 5 Mo d'egress ou 0,4 Mo de stockage par TeV). Donc **1 $ de dépassement ≈ 3,1 M d'appels « moyens », ou ≈ 13 Go d'egress, ou ≈ 1 Go de stockage par mois**.

| Scénario | Appels/mois | Egress/mois | Coût Maincloud estimé |
|---|---|---|---|
| 500 joueurs simultanés (0,2 appel/s, 0,5 Ko/s chacun) | ≈ 260 M | ≈ 650 Go | ≈ **120 $** (25 $ de Pro + ≈ 95 $ de dépassement ; recalculé le 03/12/2026, contre 130-150 $ auparavant) |
| 2 000 joueurs simultanés | ≈ 1,04 Md | ≈ 2,6 To | ≈ **530 $** (≈ 330 $ d'appels + ≈ 200 $ d'egress) |
| 10 000 joueurs simultanés | ≈ 5,2 Md | ≈ 13 To | ≈ **2 700 $** |

**À lire avec prudence** : le scénario 500 inclut le Pro à 25 $. Un reducer de combat ou d'HDV coûte plus qu'un appel « moyen », et les 0,5 Ko/s par joueur sont une **hypothèse** à mesurer au test de charge.

Comparaison : un serveur dédié auto-hébergé coûte 99 à 259 €/mois (Hetzner AX42 ou AX102, cf. `05-tech-ia/faisabilite-mmo-solo.md`). **L'auto-hébergement d'une seule instance est donc 3 à 10 fois moins cher dès 2 000 joueurs simultanés, si la licence le permet.** Maincloud reste pertinent jusqu'à environ 500 joueurs simultanés, et pour la réplication et les sauvegardes gérées (Pro et plus).

#### 3.4 Colyseus et Nakama (FAIT)

| | SpacetimeDB | Colyseus | Nakama |
|---|---|---|---|
| Licence | BSL 1.1 (1 instance gratuite), AGPL en 2031 | **MIT**, « even for commercial games » | **Apache-2.0** |
| Persistance | Intégrée, transactionnelle | À fournir (Postgres) | CockroachDB ou Postgres requis |
| Tour par tour | Oui (reducers et tables planifiées) | Oui, revendiqué | Oui (multijoueur « active and passive ») |
| Montée en charge revendiquée | ~300 000 tx/s par nœud (vendeur) | « 10 to 10,000+ CCU » avec Redis et load balancer, sans chiffre de test | Test AWS à plus de 2 M d'utilisateurs simultanés (vendeur) |
| Cloud géré | Maincloud 0, 25 ou 250 $ + Enterprise | À partir de 15 $/mois par région, sans limite de joueurs simultanés ni palier gratuit ; cluster horizontal en bêta à +100 $/mois par région ; 32 régions | Prix non affichés (template vide) ; support Studio à partir de 2 000 $ ; Satori à partir de 600 $/mois |
| Sources | [LICENSE](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt) | [GitHub](https://github.com/colyseus/colyseus), [prix](https://colyseus.io/pricing/) | [GitHub](https://github.com/heroiclabs/nakama), [prix](https://heroiclabs.com/pricing/) |

**Verdict (ANALYSE)** :
- **Colyseus + Postgres** est le seul plan B sans aucun risque de licence. Le modèle « room » correspond exactement à une instance de combat. Le surcoût est connu : persistance, anti-duplication transactionnelle (transactions SQL `SERIALIZABLE` ou verrous applicatifs), auth et chat à écrire soi-même, soit environ **+20 à 30 % de sessions** sur le bloc serveur (ESTIMATION).
- **Nakama** apporte gratuitement le social (guildes, chat, classements). Mais il ajoute une base à opérer et son cloud est opaque côté prix. Ce n'est pas un premier choix pour un solo.

#### 3.5 Décision SpacetimeDB : GO CONDITIONNEL

| Condition | Résultat |
|---|---|
| Clockwork confirme par écrit : 1 instance = 1 processus/serveur, plusieurs bases autorisées, staging non compté | **GO** en auto-hébergé, EU uniquement au lancement |
| Clockwork exige Enterprise pour 2 nœuds ou plus, à un prix compatible (< ~300 $/mois par nœud, seuil ESTIMATION) | **GO**, avec budget |
| Pas de réponse sous 3 semaines, ou réponse floue | **GO pour le MVP sur Maincloud** (≤ 500 joueurs simultanés), et prototype Colyseus en parallèle |
| Test de charge : p95 des reducers > 100 ms à 2 000 bots, ou RAM non maîtrisable | **NO-GO**, bascule sur Colyseus + Postgres |

**Garde-fou d'architecture obligatoire** dans tous les cas :
- `packages/rules` est une librairie **TS pure et déterministe** (graine RNG + log de commandes), sans aucun import SpacetimeDB ;
- le module serveur ne contient que validation, persistance et diffusion ;
- l'économie tient dans une seule base ;
- les paiements passent par un service annexe (absence de webhooks).

#### 3.6 Protocole de test de charge reproductible par agents

1. **Bot headless** : un client Node/Bun qui utilise le **SDK TS généré** (`spacetime generate`), et non un faux protocole. Il suit un profil comportemental paramétrable :
   - connexion, puis changement de carte toutes les 5 à 15 s ;
   - message de chat toutes les 30 à 120 s ;
   - un combat toutes les 2 à 5 minutes, avec un tour joué en 3 à 10 s par une IA de `packages/rules` ;
   - un ordre HDV toutes les 5 minutes ;
   - 5 % de déconnexions et reconnexions.
2. **Paliers** : 500, puis 2 000, puis 10 000 bots, en montée linéaire sur 10 minutes, avec 30 minutes de plateau, puis un pic de 2 fois sur 5 minutes (simulation de reset ou de lancement de MAJ).
3. **Mesures** :
   - côté reducers : latence p50, p95 et p99 vue du bot, transactions/s ;
   - côté serveur : CPU de la base (mono-thread, donc surveiller le cœur saturé) et RAM ;
   - côté réseau : egress par joueur, taille des mises à jour d'abonnement ;
   - fiabilité : taux d'erreurs et temps de reconnexion ;
   - intégrité : **invariants économiques** (somme des kamas et des objets constante hors sources et puits loggés, ce qui détecte la duplication).
4. **Critères de succès (ESTIMATION)** : p95 < 100 ms et p99 < 300 ms à 2 000 bots, aucune violation d'invariant, RAM qui ne croît pas sur le plateau.
5. **Infrastructure de test** : un serveur cible équivalent à la prod, plus des générateurs de charge loués à l'heure. Un bot Node pèse de l'ordre de 10 à 30 Mo **[non mesuré]**, donc 10 000 bots tiennent sur 2 à 4 machines de 32 à 64 Go. **Coût par campagne : quelques euros à quelques dizaines d'euros** chez un loueur horaire (ESTIMATION, à chiffrer au moment du spike). Sur Maincloud, une heure à 10 000 bots représente environ 36 M d'appels, soit environ 12 $ de TeV hors egress (CALCUL).
6. **Automatisation** : un script unique `loadtest:run --tier=2000` qui produit un rapport Markdown et des graphes. Un agent le lance après chaque changement de schéma.

### 4. Équilibrage et QA par simulation

#### 4.1 État de l'art

- **FAIT** : « Evolving the Hearthstone Meta » (de Mesentier Silva, Canaan, Lee, Fontaine, Togelius, Hoover, IEEE CoG 2019) compare les winrates entre decks joués par des IA. Un algorithme évolutionnaire cherche des modifications d'attributs de cartes qui ramènent les matchups vers 50 %, avec une version multi-objectif qui **minimise le nombre de changements** ([arXiv 1907.01623](https://arxiv.org/abs/1907.01623)). C'est exactement le patron dont on a besoin pour les sorts.
- **FAIT** : les frameworks ouverts existent. OpenSpiel (DeepMind, Apache-2.0, C++/Python, jeux et algorithmes de recherche et de RL ; [GitHub](https://github.com/google-deepmind/open_spiel)) et PettingZoo (multi-agents, MIT ; [GitHub](https://github.com/Farama-Foundation/PettingZoo)).
- **[non revérifié dans cette session]** : les pratiques internes de Riot (TFT), Blizzard (Hearthstone), Subset Games (Into the Breach) et Second Dinner (Marvel Snap) présentées à la GDC. Je n'ai pas pu consulter la GDC Vault ni de transcripts. Ma connaissance antérieure, non revérifiée, est que les studios de jeux compétitifs combinent la télémétrie des joueurs réels avec des simulations par bots avant les patchs. **À traiter comme une hypothèse.**

#### 4.2 Architecture proposée (ANALYSE + ESTIMATION)

1. **Moteur déterministe** : `rules.apply(state, intent, rng)` est pur, l'état est sérialisable, un combat est rejouable à partir de (graine, log). Les mêmes fichiers servent au serveur, au client (aperçu) et au simulateur.
2. **Trois niveaux d'IA** :
   - **(a) scriptée gloutonne** : maximise dégâts/PA, avec utilitaires de positionnement ; environ 1 à 10 ms par combat ;
   - **(b) MCTS déterminisé** : 200 à 1 000 itérations par décision ; environ 0,5 à 5 s par combat ;
   - **(c) agents LLM**, pour l'exploration créative et la chasse aux combos dégénérés.
3. **Débit (ESTIMATION)** : sur 8 cœurs pendant 8 h, environ 230 000 secondes-cœur. Cela donne **des millions de combats en IA (a)**, ou **50 000 à 400 000 en IA (b)**. Largement assez pour une matrice 4 classes × builds × compositions chaque nuit.
4. **Coût des agents LLM (CALCUL)**, pour un combat d'environ 30 décisions × 5 000 tokens de contexte + 100 tokens de sortie (soit environ 150 000 tokens en entrée et 3 000 en sortie) :
   - Haiku 5.5 : environ **0,017 $ par combat** (≈ 17 $ les 1 000) ;
   - Sonnet 5.5 : environ 0,33 $ par combat ;
   - deux fois moins en Batch, et payable avec les crédits API mensuels d'Ultra (200 $/mois, inutilisables dans Claude Code mais utilisables pour l'API).
   - **Usage** : quelques centaines de combats LLM par semaine, ciblés sur les nouveaux sorts.
5. **Boucle automatique** :
   - chaque nuit, simulation, puis rapport ;
   - si une métrique sort des seuils, un agent propose un patch de données (et non de code) avec le minimum de changements (principe Hearthstone) ;
   - re-simulation, puis **validation humaine** du patch.

#### 4.3 Métriques à suivre

- **Winrate par classe** en 1v1, 2v2 et 4v4 (cible 45 à 55 %), et **winrate par matchup** (aucun en dehors de 35 à 65 %).
- **Taux de réussite PvE et temps pour tuer** par classe contre chaque famille de monstres (aucune classe plus de 25 % plus lente que la médiane).
- **Avantage du premier joueur**, **distribution des durées de combat** et taux de matchs nuls.
- **Dominance des sorts** : part des dégâts et fréquence de choix par l'IA optimiseuse. Alerte si un sort fait plus de 40 % des dégâts d'une classe.
- **Diversité des builds** : nombre de builds à moins de 2 % de winrate du meilleur, et entropie de la distribution des builds retenus par l'optimiseur.
- **Économie simulée** : sources et puits de kamas par heure de jeu et par profil de bot, inflation projetée à 30, 90 et 180 jours.

**Lien avec l'étude** : l'équilibrage est la plainte n°1 sur Wakfu et Temporis (cf. `01-ankama/wakfu-2018-2026.md`). Un simulateur publié, avec winrates visibles par la communauté, est en soi un **argument de confiance et de marketing** (ESTIMATION).

### 5. Anti-bot automatisé

- **BattlEye** : aucun prix public, contact commercial et démonstration (« risk-free demonstration »), protection noyau ([battleye.com](https://www.battleye.com/)).
- **Easy Anti-Cheat via Epic Online Services** : la page officielle exige une connexion, je n'ai rien pu lire. Je pense qu'il est gratuit **[non revérifié]**.
- **Dans tous les cas**, ces anti-triches sont des **composants clients natifs, impossibles à exécuter dans un navigateur**. Ils ne protégeraient que la version Steam desktop.

**Stack anti-bot réaliste pour un solo (ANALYSE)** :
1. **Serveur autoritaire** : le client n'envoie que des intentions. On applique un rate limiting par reducer, comme Elegon, et des vues qui cachent ce qui est hors écran, ce qui empêche le cartographage automatique ([blog Elegon](https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers)).
2. **Télémétrie comportementale** par compte :
   - entropie des délais entre actions et distribution des temps de décision en combat ;
   - heures d'activité (24/7) et répétition exacte des trajets ;
   - ratio gains/temps et graphe d'appareils et d'IP.
3. **Détection hors ligne la nuit**, par un agent : règles + modèle non supervisé (par exemple isolation forest), puis revue d'un échantillon.
4. **Analyse de graphe des transferts** (kamas, objets, HDV à prix aberrants) pour détecter le RMT (vente d'or contre argent réel).
5. **Bannissements par vagues différées**, la pratique de Tibia/CipSoft (cf. `faisabilite-mmo-solo.md`).
6. **Design anti-farm** :
   - rendements décroissants ;
   - objets liés au compte pour les ressources clés ;
   - événements non planifiables ;
   - combats dont la solution optimale varie.
7. **Les bots de test de charge servent de jeu d'entraînement** « bot connu » pour calibrer les détecteurs.

---

## Patterns transversaux

1. **Le goulot n'est pas l'écriture de code, c'est la vérification.** Le compilateur a réussi grâce à un oracle (GCC et ses suites de tests), Blackholio parce que le scope était trivial. Elegon avance au rythme d'un humain qui garde la main sur la conception. **Les projets par agents réussissent là où un vérificateur automatique existe.**
2. **Le parallélisme d'agents ne marche que sur des tâches indépendantes.** Sur une tâche monolithique, 16 agents valent 1 agent.
3. **Les quotas d'abonnement sont opaques et révisables.** Depuis juillet 2025, aucun chiffre horaire officiel. La planification doit reposer sur une mesure personnelle et prévoir une marge en crédits API.
4. **Les sources sur SpacetimeDB sont presque toutes vendeur.** Benchmarks, benchmark LLM, interview d'Elegon et démos viennent tous du blog de Clockwork Labs. La seule preuve indépendante est BitCraft sur Steam, et elle est sur Unity.
5. **La technique ne fait pas la rétention.** BitCraft a tenu techniquement mais a perdu environ 83 % de ses joueurs simultanés moyens en 7 mois (de 3 125 à 531). Le risque mortel reste le design (boucle, contenu, économie), pas le serveur.
6. **La friction zéro (navigateur, sans login, chargement instantané) est le dénominateur commun des succès « IA »** (fly.pieter.com, règles du Vibe Jam).

---

## Leçons concrètes pour notre tactical MMORPG

**À faire**
- Semaine 1 : mesurer le plafond Ultra (§1.4) et **envoyer les 7 questions de licence** à Clockwork Labs.
- Écrire `packages/rules` **en premier**, déterministe, avec tests de propriétés et replays. C'est l'oracle qui rend les agents autonomes, et c'est aussi le simulateur d'équilibrage.
- Répartir les modèles par rôle : Opus pour le serveur SpacetimeDB (Sonnet échoue sur environ 1 tâche sur 4), Sonnet pour le client et l'UI, Haiku en Batch pour les simulations LLM, en utilisant les crédits API d'Ultra.
- Découper le backlog en tickets indépendants avec fichiers de verrou (patron du compilateur), et mettre une CI qui bloque toute régression dès le jour 1.
- Garder toute l'économie dans une seule base, prévoir des *kill switches* par système (idée d'Elegon et de BitCraft) et un service annexe pour les paiements.
- Publier le rapport d'équilibrage simulé à chaque patch (transparence).

**À éviter**
- Les agent teams par défaut (7 fois plus de tokens).
- Dépendre de fonctionnalités SpacetimeDB encore « planned » (inter-bases synchrone et transactions atomiques entre bases), ou trop jeunes pour qu'on mise l'économie dessus : le stockage hiérarchisé et l'inter-bases asynchrone sont livrés, mais en première version depuis octobre-novembre 2026.
- Viser plusieurs régions au lancement (deuxième instance = question de licence ; le tour par tour tolère la latence).
- Croire à une vélocité « ressentie » (METR : −19 % mesuré pour +20 % ressenti).
- Compter sur un anti-triche noyau pour un jeu web.

**Idées à voler**
- La règle du Vibe Jam, « jouable dans le navigateur, sans login, sans écran de chargement », comme critère d'acceptation de l'onboarding.
- Le build in public de fly.pieter.com : le récit « un solo + des agents » est un contenu en soi.
- Le principe Hearthstone « minimum de changements pour ramener à 50 % », pour des patchs d'équilibrage petits et lisibles.
- Les bots de charge recyclés en jeu d'entraînement pour l'anti-bot.

### Spikes techniques à exécuter avant la décision finale

| # | Spike | Livrable | Effort (ESTIMATION) | Critère go |
|---|---|---|---|---|
| S1 | Licence SpacetimeDB : 7 questions écrites | Réponse écrite archivée | 1 h + attente | Cf. §3.5 |
| S2 | Mesure du plafond Claude (Ultra et Max) | Tableau $-équivalent par semaine, sessions par semaine | 5 jours d'usage normal | ≥ 2,5 agents parallèles × 35 h/semaine, sinon on replanifie |
| S3 | Tranche verticale : 1 carte, 2 personnages, 1 combat 1v1, SpacetimeDB TS + Phaser | Jeu jouable en ligne et nombre de sessions consommées | 30-60 sessions | Combat complet sans désynchronisation ; mesure réelle des lignes par session |
| S4 | Test de charge : 500, 2 000 et 10 000 bots | Rapport latences, RAM, egress, invariants | 20-40 sessions + < 50 € | p95 < 100 ms à 2 000 ; zéro violation d'invariant |
| S5 | Simulateur d'équilibrage : 4 classes squelettes, IA gloutonne + MCTS | 100 000 combats par nuit et rapport de métriques | 40-80 sessions | Débit atteint ; détection d'un déséquilibre volontairement injecté |
| S6 | Performance du client web : carte iso de 100 sprites animés, UI DOM, sur portable bas de gamme et mobile | FPS, taille du bundle, temps de premier rendu | 15-30 sessions | 60 FPS desktop, ≥ 30 FPS mobile, < 5 s avant d'être jouable |
| S7 | Migration de schéma à chaud avec données vivantes et correctif de reducer sans déconnexion | Procédure documentée | 10-20 sessions | Aucune perte, aucune déconnexion |
| S8 | Plan B Colyseus : même combat en room + Postgres | Comparatif du nombre de sessions et de la latence | 30-50 sessions | Bascule estimée en moins de 4 semaines |
| S9 | Service annexe de paiement (Paddle ou Stripe) → reducer signé | Achat test bout en bout (mode test) | 10-20 sessions | Idempotence et journal d'audit |
| S10 | Télémétrie anti-bot : collecte + premier détecteur sur les bots de S4 | Matrice de confusion | 15-30 sessions | Plus de 90 % des bots de test détectés, moins de 1 % de faux positifs sur des sessions humaines |
| S11 | Sauvegarde et restauration (reprise après sinistre) | Restauration chronométrée | 5-10 sessions | Restauration en moins d'1 h, perte de moins de 5 minutes de données |

Total des spikes : environ 200 à 400 sessions (**6 à 12 semaines-agent**, soit environ **4 à 6 semaines calendaires**). C'est le prix pour transformer « faisable » en « mesuré ».

---

## Zones d'ombre

- **Recherche web indisponible** : le budget de 200 recherches de la session était épuisé avant ce dossier. Je n'ai donc pu collecter **aucun témoignage sur X ou YouTube** de développeurs solo mesurant leur débit avec Claude Code, ni de devlogs de jeux « built with Claude ». Il **manque aussi l'analyse Gamalytic** des jeux Steam revendiquant un développement par agents. À relancer dans une session dédiée.
- **Quota réel d'Ultra et de Max** en heures ou en tokens : non publié depuis l'annonce de juillet 2025 (dont les chiffres valaient pour Opus 4 et Sonnet 4 et un plan à 200 $ alors « 20x »). Le montant de la limite Fable n'est pas publié.
- **fly.pieter.com** : revenus, durée de développement et courbe de joueurs non vérifiables. La page ne donne qu'un prix (29,99 $) et un chiffre d'audience autodéclaré.
- **Vibe Jam 2026** : la page lue affiche 0 jeu et des gagnants « TBA ». Ce n'est probablement pas à jour, et je n'ai pas pu vérifier les gagnants ni leurs métriques.
- **Définition d'« instance »** dans la licence SpacetimeDB : non trouvée, d'où la nécessité de la réponse écrite (S1).
- **Stockage hiérarchisé et inter-bases asynchrone** : leur livraison est confirmée par les notes de version GitHub (v2.14.0 et v2.16.1, voir *Vérification*). Il reste à savoir s'ils sont disponibles en auto-hébergé, quelles garanties de livraison offre l'inter-bases asynchrone (exactly-once ou at-least-once), et comment ils se comportent sous charge.
- **Joueurs simultanés par région de BitCraft** et **benchmarks indépendants** de SpacetimeDB : introuvables.
- **Pratiques GDC** (Riot TFT, Hearthstone, Into the Breach, Marvel Snap) : non consultées.
- **Easy Anti-Cheat** : gratuité et plateformes non vérifiées (page derrière une connexion).
- **Horizon temporel d'Opus 5.5 selon METR** : non publié dans le résumé d'évaluation.
- **Toutes les estimations de sessions, semaines-agent et coûts** sont des extrapolations à partir de l'étalon du compilateur, avec un facteur d'incertitude d'environ 2. Elles doivent être recalées par S2 et S3.

---

## Verification (2026-12-03)

> **Méthode** : fact-checking contradictoire. J'ai choisi les 8 affirmations qui pèsent le plus sur la décision, j'ai essayé de les réfuter en relisant directement la source primaire (WebFetch), puis j'ai corrigé le texte. Le budget de recherche web de la session était épuisé (limite de 200 requêtes partagée entre agents), donc **aucune nouvelle recherche WebSearch** n'a été possible : seulement des lectures directes d'URL. **Sources interdites** : le dossier ne citait ni Reddit ni ResetEra, il n'y avait donc rien à retirer.

| # | Affirmation testée | Verdict | Détail / correction |
|---|---|---|---|
| 1 | Plans Claude : Max à 100 $ pour 5x Pro (5 h + semaine) ; Ultra à 200 $ pour 10x Pro par semaine, sans limite de 5 h pour les comptes vérifiés ; ex-Max 20x ; crédits API mensuels (100 $ et 200 $) inutilisables dans Claude Code | **CONFIRMÉ** | [claude.com/pricing](https://claude.com/pricing), [article Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan), [Claude Code + Pro/Max](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan) : limites partagées entre Claude et Claude Code. Le montant de la limite Fable d'Ultra n'est pas publié. |
| 2 | Prix API : Opus 5.5 à 4 $/20 $ (cache 0,20 $), Sonnet 5.5 à 2 $/10 $ (cache 0,10 $), Haiku 5.5 à 0,10 $/0,50 $ jusqu'à 100 000 tokens de prompt, Fable 5.2 à 8 $/40 $, Batch à −50 % | **CONFIRMÉ** + **NUANCE AJOUTÉE** | [pricing API](https://platform.claude.com/docs/en/about-claude/pricing). Au-delà de 100 000 tokens, Haiku 5.5 passe à 0,50 $/2,50 $. Le tokenizer des modèles 4.7 et suivants produit environ 30 % de tokens en plus : la baisse de 20 % d'Opus 5.5 face à Opus 4.6 est donc à peu près annulée (§1.3). |
| 3 | Docs coûts Claude Code : environ 13 $ par développeur et par jour actif, 150-250 $/mois, moins de 30 $/jour pour 90 % des utilisateurs, agent teams environ 7 fois plus de tokens | **CONFIRMÉ** | [docs coûts](https://code.claude.com/docs/en/costs). Le multiplicateur 7x vaut « when teammates run in plan mode ». La recommandation Sonnet pour les coéquipiers et la limite de 200 lignes pour CLAUDE.md sont confirmées. |
| 4 | Compilateur C : 16 agents Opus 4.6, environ 2 000 sessions, 2 milliards de tokens en entrée et 140 millions en sortie, un peu moins de 20 000 $, 100 000 lignes, Linux 6.9 | **CONFIRMÉ** ; **ERREUR CORRIGÉE dans le TL;DR** | [Anthropic](https://www.anthropic.com/engineering/building-c-compiler), billet du **05/02/2026**. Le TL;DR disait « 0,20 $ et 50 lignes par session ». C'est en réalité **environ 10 $ par session** et **0,20 $ par ligne**. Pour l'assembleur et l'éditeur de liens, l'article ne dit pas qu'ils manquent : il dit que le compilateur n'en a pas qui marchent de façon fiable, et que les parties commencées sont « still somewhat buggy ». « Write extremely high-quality tests » est bien un intertitre du billet. Le `--fast` à 1 % ou 10 %, les verrous `current_tasks/` et l'oracle GCC sont confirmés. |
| 5 | METR 2025 : 19 % plus lents, 16 développeurs, 246 tickets, +24 % attendu et +20 % ressenti, résultats jugés dépassés ; METR sur Opus 5.5 : « incremental improvement above Fable 5.1 » | **CONFIRMÉ** | [METR 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) : la page indique « These results are out of date », METR ayant publié des résultats plus récents (début 2026), que je n'ai pas lus. [METR Opus 5.5](https://metr.org/blog/2026-09-22-claude-opus-5-5/) : aucun horizon temporel à 50 % n'est publié dans le résumé. |
| 6 | Licence SpacetimeDB : « no more than one SpacetimeDB instance in production », « instance » et « production » non définis, Change Date au 25/11/2031, AGPLv3 avec exception de linking | **CONFIRMÉ** | [LICENSE.txt](https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt). Le billet [Misconceptions](https://spacetimedb.com/blog/misconceptions-about-spacetime) du 20/11/2026 ne définit pas « instance » et ne dit pas si une instance peut héberger plusieurs bases. **Nuance ajoutée** : Elegon fait tourner des serveurs US et EU séparés, et l'éditeur met ce cas en avant ; c'est une tolérance de fait, pas une interprétation écrite. Le contexte de la phrase « Lawyers are listening » était **mal rapporté** : il est corrigé. |
| 7 | « Promesses non livrées » : stockage hiérarchisé et inter-bases asynchrone sans annonce de livraison | **RÉFUTÉ** | Le blog n'a effectivement aucun billet d'annonce, mais les [notes de version GitHub](https://github.com/clockworklabs/SpacetimeDB/releases) montrent l'**inter-bases asynchrone en v2.14.0 (30/10/2026)** pour Rust et TS (C# et C++ en v2.17.0, 02/12/2026) et le **stockage hiérarchisé en v2.16.1 (20/11/2026)**, opt-in par table, « first version », avec les index toujours en RAM. L'**inter-bases synchrone reste « planned »**. Le TL;DR, le §3.2, la liste *À éviter*, la question 6 et les *Zones d'ombre* sont corrigés. La conclusion d'architecture (toute l'économie dans une seule base) **reste valable**, puisqu'il n'y a toujours pas de transactions atomiques entre bases. |
| 8 | Maincloud : Free 2 500 TeV, Pro 25 $ pour 100 000 TeV, Team 250 $ pour 250 000 TeV, dépassement à 2 592 TeV/$ ; scénarios de coût | **CONFIRMÉ** ; **1 scénario recalculé** | [pricing](https://spacetimedb.com/pricing). Les ratios par TeV (1 200 appels, 5 Mo d'egress, 0,4 Mo de stockage) sont identiques sur les trois paliers. Les scénarios 2 000 (≈ 530 $), 10 000 (≈ 2 700 $) et la campagne de charge (≈ 12 $/h) se vérifient arithmétiquement. Le scénario 500 vaut **≈ 120 $** et non 130-150 $. Remarque : le palier Team (250 $ pour 250 000 TeV) donne **moins** de TeV par dollar que le dépassement payé depuis le palier Pro, ce qui ne le justifie que pour ses autres avantages (non vérifiés). |
| bonus | BitCraft : pic de 4 382 (juin 2025), 1.0 le 13/11/2026, 70 % positifs sur 2 881, client Unity open source | **CONFIRMÉ** ; **ERREUR CORRIGÉE** | [SteamCharts](https://steamcharts.com/app/3454650), [Steam](https://store.steampowered.com/app/3454650/BitCraft_Online/) (15,79 €, 73 % sur les 379 avis récents), [news BitCraft](https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow) (annonce le 03/12, code publié le 04/12, serveur open source depuis « nearly a year »). La perte de joueurs était annoncée à « environ 90 % ». C'est en réalité **environ 83 %** entre juin 2025 et janvier 2026 (moyenne de 3 125 à 531), et environ 87 % au creux d'octobre 2026. |
| bonus | Benchmark LLM SpacetimeDB (TS) : Opus 5.5 à 87,6 %, Sonnet 5.5 à 73,7 %, Fable 5.2 à 90,8 % | **CONFIRMÉ** + **NUANCE** | [llm-benchmarks](https://spacetimedb.com/llm-benchmarks). Ces scores sont en mode « no guidelines ». La page n'affiche que des dates relatives (« 1mo », « 3w »). |

**Bilan** : 8 affirmations principales et 2 bonus testées. 1 réfutée (la non-livraison des fonctionnalités SpacetimeDB). 3 erreurs chiffrées ou factuelles corrigées : le coût par session du compilateur dans le TL;DR, la perte de joueurs de BitCraft, le contexte de « Lawyers are listening ». 1 scénario de coût recalculé (500 joueurs). 3 nuances ajoutées : le tokenizer, le mode « no guidelines », le fonctionnement multi-serveur d'Elegon. **Les conclusions stratégiques du dossier tiennent** : GO conditionnel sur SpacetimeDB, économie dans une seule base, goulot sur la vérification et non sur les tokens, plafond Claude à mesurer en semaine 1.

**Ce que ce fact-check n'a pas pu vérifier** (budget de recherche épuisé) :
- les témoignages de développeurs sur X et YouTube ;
- les nouveaux résultats METR de début 2026 ;
- la disponibilité en auto-hébergé des nouvelles fonctionnalités SpacetimeDB ;
- les prix Colyseus et Nakama, BattlEye et EAC, fly.pieter.com et Vibe Jam, non revérifiés dans cette passe.

---

## Sources

- https://claude.com/pricing
- https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan
- https://support.claude.com/en/articles/11049741-what-is-the-max-plan
- https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- https://support.claude.com/en/articles/11647753-understanding-usage-and-length-limits
- https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans
- https://code.claude.com/docs/en/costs
- https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/ (faits uniquement)
- https://www.anthropic.com/engineering/building-c-compiler
- https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
- https://metr.org/time-horizons/
- https://metr.org/blog/2026-09-22-claude-opus-5-5/
- https://raw.githubusercontent.com/clockworklabs/SpacetimeDB/master/LICENSE.txt
- https://github.com/clockworklabs/SpacetimeDB
- https://github.com/clockworklabs/SpacetimeDB/releases (v2.14.0, v2.16.1, v2.17.0)
- https://github.com/clockworklabs/SpacetimeDB/releases/tag/v2.16.1
- https://github.com/clockworklabs/SpacetimeDB/releases/tag/v2.14.0
- https://platform.claude.com/docs/en/about-claude/pricing
- https://spacetimedb.com/pricing
- https://spacetimedb.com/blog
- https://spacetimedb.com/blog/misconceptions-about-spacetime
- https://spacetimedb.com/blog/how-does-spacetime-scale
- https://spacetimedb.com/blog/okay-but-does-it-need-to-scale
- https://spacetimedb.com/blog/benchmarking
- https://spacetimedb.com/blog/why-you-should-choose-convex
- https://spacetimedb.com/blog/building-with-claude-code
- https://spacetimedb.com/blog/building-an-mmo-solo-with-keone-somers
- https://spacetimedb.com/llm-benchmarks
- https://bitcraftonline.com/news/the-whole-game-is-yours-to-explore-bitcraft-s-client-goes-open-source-tomorrow
- https://steamcharts.com/app/3454650
- https://store.steampowered.com/app/3454650/BitCraft_Online/
- https://github.com/colyseus/colyseus
- https://colyseus.io/pricing/
- https://github.com/heroiclabs/nakama
- https://heroiclabs.com/pricing/
- https://fly.pieter.com
- https://vibejam.com/
- https://arxiv.org/abs/1907.01623
- https://github.com/google-deepmind/open_spiel
- https://github.com/Farama-Foundation/PettingZoo
- https://www.battleye.com/
- Dossiers internes : `05-tech-ia/moteur-et-architecture-agents.md`, `05-tech-ia/faisabilite-mmo-solo.md`, `01-ankama/wakfu-2018-2026.md`
