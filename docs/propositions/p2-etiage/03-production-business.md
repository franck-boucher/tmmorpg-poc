# ÉTIAGE, document 03 : production, business et exploitation

> **Proposition 2 : ÉTIAGE, « MMO tactique au tour par tour, coopératif, à marées ».** Voie de DA : **hybride** (bases générées par IA, cohérence, animation et état en code, divulgation pièce par pièce).
> **Promesse** : « Quand la mer se retire, on y va ensemble. »
> **Objet du document** : tout ce qu'il faut pour **construire, financer, lancer et faire vivre** ÉTIAGE seul avec des agents. Stack, architecture pour agents, pipeline de développement, anti-bot, roadmap à jalons mesurables, modèle économique, projections, budget, lancement, doctrine IA, juridique, live-ops, KPIs et registre des risques.
> **Date** : 4 décembre 2026. **Statut** : proposition argumentée, à valider par les spikes S1 à S3.
> **Conventions** : FAIT = sourcé dans l'étude ; CALCUL = dérivé de chiffres sourcés ; ESTIMATION = jugement chiffré, à mesurer ; À VÉRIFIER = non confirmé dans l'étude. Tous les liens vers l'étude partent de ce dossier (`../../etude/...`).

---

## 0. Résumé décisionnel

> **Révision éditoriale du 4 décembre 2026.** Ce document a été corrigé après deux revues critiques (joueurs et production). La référence unique des noms, chiffres et dates est [CONTEXT.md](CONTEXT.md) : **en cas de conflit, il fait foi**. Principaux changements : accès anticipé **avec une Strate jouable** (Strate 0) le **jeudi 1er juin 2028** ; G0 décalé au 30 avril 2027 ; périmètre du MVP réduit d'environ 40 % ; cycle de 26 semaines avec **Ressacs** ; projections **ascendantes** (et non plus calées sur le SOM) ; **trois budgets** bornes comprises et coût des glissements ; budget horaire hebdomadaire de l'auteur plafonné à 45 h ; FR, EN, ES et PT-BR à l'accès anticipé ; IA serveur hors de la base ; licence SpacetimeDB : base unique et sauvegardes à froid tant que la réponse n'est pas écrite. Les réponses détaillées aux critiques sont en annexe du [DOSSIER](DOSSIER.md).

1. **Le jeu est une application de règles, pas un défi de rendu.** Monorepo TypeScript, une librairie de règles pure et déterministe (`packages/rules`) partagée par le serveur, le client, les Repêchés, l'IA de reprise, les bots de charge et le simulateur. Client **PixiJS v8 + UI DOM**, niveau d'eau en shader. Serveur **SpacetimeDB (module TS) sous condition de licence**, plan B **Colyseus + Postgres**. L'IA des monstres et des Repêchés tourne dans des **workers Node hors de la base**, qui soumettent des intentions comme des clients. Electron pour Steam (spike d'achat MicroTxn dans l'overlay, repli Tauri), mobile après la 1.0.
2. **Une Strate n'est pas « que des données ».** Elle mélange des mutateurs **paramétriques** (données) et **au plus un mutateur moteur** (code + ADR + version figée pour les Échos). L'arrivée des classes est **découplée** des Strates. Le coût d'une Strate sera **mesuré sur la Strate 0** avant toute cadence publiée ; cible ≤ 400 sessions et ~1 500 à 2 500 € de dépenses externes. Les Ressacs (4 semaines, 1 mutateur paramétrique, 1 zone réutilisée) visent 40 à 80 sessions.
3. **Roadmap** : décisions bloquantes et spikes de décembre 2026 à avril 2027 (S1 solo, S2 rendu en moteur, T3 réseau, puis S3 cordée) ; prototype à l'été 2027 ; MVP réduit et Steam Playtest à l'hiver 2027-2028 ; pré-lancement et production de la Strate 0 au printemps 2028 ; **accès anticipé et Strate 0 le jeudi 1er juin 2028** ; Strate I le 30 novembre 2028 ; porte de cadence **GS2** fin février 2029 ; 1.0 avec la Strate II (visée : 31 mai 2029) ; mobile en 2030.
4. **Modèle** : **Gratuit** pour toujours et **Abonnement** à 6,99 € par mois, 17,99 € par trimestre ou 59 € par an **par humain**, avec **pause automatique** (un mois sans connexion n'est pas facturé), **Garantie de marée** et une boutique de cosmétiques **100 % gagnables en jeu**, ouverte avec la Strate I. Mêmes seuils de marché et de création de Compagnie pour tous. Aucune monnaie premium, aucun hasard payant, aucune puissance, aucun confort, aucune place vendus.
5. **Honnêteté sur le modèle** : le tableur de l'étude classe « gratuit + abonnement » **dernier** des trois modèles (51 k€ de trésorerie à M24 en central, contre 237 k€ pour l'achat + abonnement). ÉTIAGE porte ce bras de la comparaison entre propositions et le rend viable par la **Strate comme moteur de réactivation** (sans elle, le central tombe à ~425 abonnés à M36), une offre gratuite qui est une vraie tranche du jeu, des Ressacs qui comblent le cycle, et un plan B (« Billet de Strate », §6.6).
6. **Revenu net par abonné recalculé : ~3,40 € HT par mois** (mix de durées, prix régionaux LatAm et Brésil, **70 % Steam** et 30 % direct, remboursements), puis −8 % de mois non facturés par la pause automatique.
7. **Projections ascendantes à 36 mois** (préinscrits et wishlists observés à G3 → comptes → conversion) : pessimiste **~300 abonnés, −23 k€** ; central **~1 100 à 1 450 abonnés, +112 k€** ; **le pari (12 000 à 20 000 payants) n'est pas une projection, c'est une condition** : il faut observer à G3 **au moins 90 000 préinscrits et 150 000 wishlists** et une conversion de 8 % au Playtest pour atteindre ~13 000 abonnés à M36 (§7).
8. **Seuils** : ~490 abonnés couvrent les coûts fixes d'exploitation (~1 650 €/mois) ; **~1 520 abonnés** couvrent en plus une rémunération de 2 000 € net (≈ 3 500 € de coût en SASU, ESTIMATION).
9. **Trésorerie avant revenus (18 mois)** : **trois budgets** (§8.1). Chemin minimal ~8 k€ (FR + EN seulement, musique maison, aucun crédit d'API) ; **central ~28 k€** sans rémunération, **~64 k€ avec 2 000 €/mois pour vivre** ; haut ~51 k€ sans rémunération, ~87 k€ avec. Un glissement coûte ~2,8 k€ par mois en central avec rémunération. **Le plafond de dépense hors Claude et la source des fonds sont à trancher par toi avant G0** : le cadrage « aucune ressource hors abonnement Claude » n'est tenable que dans le chemin minimal, dont les sacrifices sont listés.
10. **Doctrine IA** : le jeu d'abord, l'auteur ensuite, les agents en troisième. **Fiche de fabrication** publique pour chaque asset (dans l'encyclopédie), déclaration Steam exacte, timelapses avant/après, aucun son ni texte face au joueur générés (traductions par agents **relues et signées** par des natifs sous contrat, divulguées), **l'IA mise en avant contre les bots**. Jamais « 100 % IA », jamais de silence.
11. **Live-ops à une personne** : semaine type fixe et **budget horaire de 45 h plafonné, poste par poste** (§12.1), patchs le mardi, découverte de zone le **jeudi à 20 h (Paris)** avec cérémonie rejouée à 20 h (Brasília), Rapport de Marée mensuel, devlog **mensuel**. Agents pour la détection, la simulation, les bilans et les brouillons ; l'humain garde l'argent, les bannissements définitifs, la parole publique et la vision. Relecture et modération ES et PT-BR **payées à l'acte dès l'accès anticipé**.

### Cinq décisions à trancher par toi avant la première ligne de code de production

| # | Décision | Pourquoi c'est bloquant | Options | Recommandation |
|---|---|---|---|---|
| D-A | **Conditions Anthropic** | Les Consumer Terms EEE (Free, Pro, Max, Ultra) contiennent une section 11 « Non-commercial use only », et la cession des Outputs y est conditionnée. Coder un jeu commercial sous Ultra **fragilise la chaîne de droits du code** ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), score 16/25, le plus haut de la matrice) | (a) confirmation écrite d'Anthropic que ton usage est couvert ; (b) offre Team ou Enterprise sous Commercial Terms (tarif À VÉRIFIER) ; (c) API Console au réel (8 000 à 20 000 $ d'équivalent API pour le MVP, CALCUL de l'étude) | Écrire à Anthropic **la semaine 1**. En attendant, spikes jetables seulement. Le budget central compte **500 €/mois pendant 12 mois** pour cette ligne ; le chemin minimal suppose (a) |
| D-B | **Licence SpacetimeDB** | La BSL n'autorise gratuitement qu'« une instance en production », sans définir « instance » | GO auto-hébergé ; GO Maincloud ≤ 500 joueurs simultanés ; NO-GO → Colyseus + Postgres | 9 questions écrites à Clockwork Labs en semaine 1, dont **la réplique chaude** et **le découpage monde / instances** ; en attendant, une seule base et des sauvegardes à froid |
| D-C | **Budget hors Claude et source des fonds** | Relecture native, musique, avocat, crédits d'API et rémunération sortent du cadrage | Chemin minimal (~8 k€) ; central (~28 k€, ~64 k€ avec rémunération) ; haut (~51 k€, ~87 k€) | Trancher avant G0 ; sans décision, le plan bascule par défaut sur le **chemin minimal** et ses sacrifices (§8.1) |
| D-D | **Langues à l'accès anticipé** | Le pari de volume suppose l'anglais ; l'identité du jeu suppose ES et PT-BR | FR + EN (minimal) ; FR + EN + ES + PT-BR (central) | Central, si D-C le finance |
| D-E | **Musique** | Pilier de la cible, et l'auteur n'est pas compositeur établi | Voie A maison (0 €) ; voie B compositeur sous licence (1 500 à 3 000 € + 500 à 1 000 € par Strate) | Test à l'aveugle en S1 (02 §13.2), puis décision |

---


## 1. Stack technique

### 1.1 Principes non négociables

1. **Les règles sont l'actif central.** `rules.apply(state, intent, rng) → (state', events)` est pur, sérialisable et rejouable à partir de (graine, log d'intentions). Le même code sert au serveur (autorité), au client (aperçu des dégâts et des télégraphes), aux Repêchés, à la reprise AFK, aux bots de charge, au simulateur d'équilibrage, au Musée des fossiles (replays) et à la Plongée du jour (validation des scores) ([moteur et architecture](../../etude/05-tech-ia/moteur-et-architecture-agents.md), §6).
2. **Tout est du texte.** Données de contenu en TypeScript typé ou JSON validé par schéma ; aucune scène binaire ; aucun éditeur propriétaire. C'est ce qui rend les agents autonomes.
3. **Le backend est remplaçable.** Le module serveur ne contient que validation, persistance et diffusion. Aucune règle de jeu n'importe SpacetimeDB ([capacité de production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §3.5).
4. **Le web d'abord, sans installation.** Un lien ouvre un combat jouable en moins de 90 secondes, sans compte. Le build Steam est le même client dans Electron.
5. **Redéployable sur une machine nue en moins d'une journée.** Conteneurs, sauvegardes hors fournisseur, aucun moteur à redevance. Leçon de Stormgate (hébergeur racheté) et d'Ashes of Creation (cloud impayé) ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), §2.3).

### 1.2 La stack couche par couche

| Couche | Choix | Alternative / plan B | Pourquoi | Source |
|---|---|---|---|---|
| Langage | TypeScript strict partout | — | Un seul langage pour règles, serveur, client, outils ; le mieux représenté dans les données d'entraînement des modèles | [moteur](../../etude/05-tech-ia/moteur-et-architecture-agents.md) |
| Règles | `packages/rules` : entiers et virgule fixe, PRNG xoshiro128** sur entiers 32 bits | — | Déterminisme bit à bit entre navigateurs, Node et Bun (voir §1.7) | ESTIMATION technique |
| Rendu carte et combat | **PixiJS v8** (WebGL 2, WebGPU optionnel) | Phaser 4 | Contrôle fin des shaders (eau, encre, hachures), rendu 2D léger | [moteur](../../etude/05-tech-ia/moteur-et-architecture-agents.md) |
| UI | DOM (Preact + signaux), CSS variables par Strate | — | Inventaire, HDV, chat, Fiches de fabrication, accessibilité native (lecteurs d'écran, zoom texte) | idem |
| Serveur | **Module SpacetimeDB en TypeScript** | **Colyseus (MIT) + Postgres** | Transactions atomiques (anti-duplication), bindings générés, correctif à chaud, MCP et skills officiels | [capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §3 |
| Services annexes | Node/Bun : paiements (webhooks Paddle et Steam), e-mails, site, Rapport de Marée, bot Discord | — | SpacetimeDB n'a pas de webhooks entrants | idem |
| Base analytique | DuckDB sur exports Parquet quotidiens | ClickHouse si > 50 Go | Télémétrie anti-bot, KPIs, économie ; requêtes par agents | ESTIMATION |
| Desktop | **Electron** (Chromium embarqué) | Tauri | Même moteur de rendu partout ; Tauri utilise WebKit sur macOS et Linux, source d'écarts de shader | ESTIMATION |
| Mobile (après 1.0) | Capacitor | Tauri mobile | Réutilise le client web ; UI tactile à refaire | [moteur](../../etude/05-tech-ia/moteur-et-architecture-agents.md) §5 |
| Tests | Vitest, fast-check, Playwright (captures), replays dorés, bots headless | — | Oracles automatiques pour les agents | [capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §4 |
| Hébergement | Hetzner dédié EU (AX42 puis AX102) + réplique | OVHcloud gamme Game | Anti-DDoS inclus, trafic illimité, 99 à 259 €/mois HT | [faisabilité MMO solo](../../etude/05-tech-ia/faisabilite-mmo-solo.md) |
| CDN | CDN à bas coût devant les assets statiques | — | Les fonds peints pèsent lourd ; tarifs Cloudflare non lus (zone d'ombre de l'étude) | À VÉRIFIER |
| Paiement | **Paddle** (Merchant of Record) en direct ; Steam MicroTxn pour les comptes Steam | Stripe Managed Payments | Le MoR gère TVA OSS, fraude et rétrofacturations | [unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §2.1 |
| Génération d'assets | fal, modèles à conditions commerciales claires, plans payants | — | Voir la liste blanche au §11.1 | [génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md) |

### 1.3 Client web : ce qui est spécifique à ÉTIAGE

**Le niveau d'eau, signature visuelle et mécanique.**
- L'eau est un **masque de hauteur par tuile** (une texture de 1 octet par case, 256 niveaux), sans maillage dynamique. Le shader compare la hauteur de la tuile au niveau courant et dessine la ligne d'eau, l'écume et le reflet.
- Sur la **carte gravée** du monde (vue Capitainerie), le même masque est animé chaque jeudi à 20 h : la Décrue se **voit** reculer, zone par zone.
- En combat, la marée monte d'une case tous les N tours, **télégraphiée un tour à l'avance** : les cases qui vont être noyées clignotent en hachures bleues, avec le compte de tours. Le serveur fait foi ; le client n'anime qu'un état reçu.
- **Spike de performance obligatoire** sur GPU intégré (Intel Iris Xe, AMD Vega 8) : 60 FPS avec eau, encre et 30 sprites riggés sur une carte de combat ; 30 FPS sur la carte du monde avec 200 joueurs visibles. Mode « eau simple » (aplat animé) en repli automatique si le temps de frame dépasse 20 ms pendant 5 secondes.

**Le rendu hybride unifié.**
- Fonds peints générés, posés en 3 à 5 couches de parallaxe, **quantifiés hors ligne** sur la palette verrouillée de la Strate (5 teintes + Nacre). Le client applique ensuite le **shader unique d'encre et de hachures** à tout ce qui est à l'écran, bases générées comme vecteurs. C'est ce shader qui fait la cohérence.
- Personnages et monstres en **pièces SVG riggées en TypeScript** (respiration, écrasement et étirement, retard secondaire), rasterisées en atlas au chargement selon la résolution de l'écran. Équipement visible par calques. Silhouettes vérifiées par le linter d'art à 48 et 64 px.

**Budgets de performance (critères d'acceptation en CI).**

| Mesure | Budget | Contrôle |
|---|---|---|
| Premier combat jouable depuis le lien | < 90 s ; **< 5 Mo** avant la première image, **< 15 Mo** avant le premier combat, **< 25 Mo** pour la première Plongée complète (budget unique, repris en 02 §14.5) | Playwright + throttling « Fast 3G » |
| Bundle JS initial | < 600 Ko compressé | `size-limit` en CI |
| Fonds d'une zone | < 1,5 Mo (AVIF/WebP, palette de 8 couleurs) | Linter d'art |
| Coût du shader d'encre | Non publié avant mesure : chiffré au spike S2-ter sur GPU intégré | Banc de test |
| Mémoire GPU | < 512 Mo sur portable 8 Go | Test Playwright avec `performance.memory` |
| FPS combat (GPU intégré) | ≥ 60 FPS, p1 ≥ 45 | Banc de test hebdomadaire sur machine de référence |
| Temps de réponse à une intention | p95 < 150 ms en Europe, < 350 ms en Amérique latine ; **aucune règle de jeu ne dépend de cette latence** (file d'engagement résolue après le verrou d'équipe) | Bots de mesure depuis São Paulo et Mexico (VPS horaires) |

**Accessibilité, à prévoir dès le jour 1** : mode daltonien vérifié par le linter (télégraphes doublés par des motifs, jamais par la couleur seule), taille de texte réglable, jeu au clavier seul, option « mouvement réduit » (eau statique, pas de tremblement), avertissement photosensibilité, lecture des télégraphes à l'écran par le lecteur d'écran sur demande.

### 1.4 Serveur et données

**Topologie : un shard unique à canaux dynamiques** (D2).
- **Base « Monde »** : comptes, personnages, inventaires, Sel et Nacre, HDV, guildes, chat, position dans les lieux de foule (Haute-Pile, camp avancé, bac). L'économie tient dans **une seule base** pour garder des transactions atomiques.
- **Instances de combat et de Plongée** : tables du même module ; **une seule base tant que T4 ne prouve pas le besoin** d'en séparer. Si un jour le butin doit passer d'une base de combat à la base Monde, il passe par un **journal idempotent** (identifiant de transfert unique, rejouable, jamais une double écriture), puisque les transactions atomiques **entre** bases SpacetimeDB ne sont que « planned » ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), TL;DR).
- **Où tourne l'IA** (révision) : l'IA des monstres, des Repêchés en gambits et de la reprise d'absence tourne dans des **workers Node hors de la base**, qui lisent l'état et **soumettent des intentions comme des clients**. Rien de coûteux ne s'exécute dans l'acteur à fil unique qui porte l'économie, la Criée et le chat. La fin automatique des combats est une **heuristique en temps constant** (01 §5.11), sans recherche arborescente. Le pronostic de la Capitainerie est calculé **hors ligne** par le simulateur, une fois par jour. Le test de charge T4 inclut ces workers avec 30 % des combats en solo et 2 Repêchés.
- **Canaux dynamiques** : un lieu de foule ouvre un canal supplémentaire au-delà de 150 personnages visibles et les fusionne en dessous de 60. Le joueur ne choisit jamais son canal ; ses amis, sa guilde et sa cordée sont placés ensemble.

**Tables clés (extrait)** : `account`, `character`, `mastery`, `cosmetic_owned`, `lest_item` (équipement de Strate, porte l'identifiant de Strate), `epoch_relic` (relique d'époque issue de la conversion), `wallet` (Sel, Nacre ; entiers 64 bits, jamais 32 : leçon de Rétro et ses kamas perdus au-delà de 2 147 483 647, [économie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)), `market_order`, `escrow`, `ledger` (journal de chaque création et destruction de monnaie), `dive_instance`, `combat_instance`, `strate_state` (zone découverte, niveau de Remontée), `forecast` (pronostics de la Capitainerie), `report` (signalements DSA), `sanction` (avec motifs).

**La Strate est surtout une donnée.** Un paquet `strata/strate-01-<nom>/` contient : mutateurs (paramètres, et au plus **un** mutateur moteur dont le code vit dans `rules` avec un ADR), zones (graphes de salles, masques d'eau), monstres (stats, gambits), reliques, table du Graal publique, palette, identifiant de motif musical, calendrier (dates de Décrue et de Remontée), table de conversion Lest → reliques d'époque publiée à J−45. Le serveur charge le paquet certifié ; aucune Strate n'est « codée en dur ».

**Versionnement des règles pour les replays.** Le Musée des fossiles rejoue la meilleure Plongée d'un joueur **des années plus tard**. Chaque replay stocke la version de `rules` et du paquet de Strate ; le client sait charger une **version archivée** des règles (paquet npm interne figé par Strate). Sans cela, chaque patch d'équilibrage casse le Musée. C'est le genre de dette qu'on découvre trop tard.

### 1.5 Hébergement, réseau, sauvegardes

- **Production** : 1 serveur dédié Hetzner AX42 (8 cœurs, 64 Go, 99 €/mois HT) au lancement de l'accès anticipé, **AX102 (259 €/mois)** dès 2 000 joueurs simultanés mesurés ou avant le jour 1 de chaque Strate. **Pas de réplique chaude** tant que Clockwork Labs n'a pas répondu par écrit qu'une instance de bascule n'est pas une « seconde instance en production » (D-B) : un second serveur **éteint**, prêt à restaurer, sert de machine de secours ([faisabilité](../../etude/05-tech-ia/faisabilite-mmo-solo.md)).
- **Sauvegardes** : **exports à froid** toutes les 15 minutes (journal) et quotidiens complets, chiffrés, chez **un second fournisseur** (stockage objet hors Hetzner). Test de restauration **mensuel**, chronométré : objectif < 1 h, perte < 15 minutes ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), spike S11). Si D-B autorise la réplique, l'objectif de perte descend à < 5 minutes.
- **Anti-DDoS** : protection Hetzner incluse ; WebSocket derrière un reverse proxy ; aucune IP du serveur de jeu publiée ; le site et la Plongée du jour sur une infrastructure séparée, pour qu'une attaque sur l'un ne coupe pas l'autre. Dofus 3 a subi un DDoS dans les heures qui ont suivi son lancement ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), §2.3).
- **Latence Amérique latine** : depuis l'Europe, ~200 à 250 ms vers São Paulo ou Bogotá (ESTIMATION). Le tour par tour la tolère ; la **réservation de case** (D3) doit cependant être affichée localement de façon optimiste, puis confirmée ou annulée par le serveur. Pas de second datacenter avant la 1.0 : une deuxième instance soulève la question de licence SpacetimeDB.
- **Jour de Strate = mini-lancement** : test de charge à **10× le pic attendu** la semaine précédente, file d'attente gracieuse (position, estimation, Plongée du jour jouable pendant l'attente), ouverture par vagues horaires si nécessaire.

### 1.6 Coût par joueur

| Population | Infrastructure | Coût infra / mois | Coût par MAU | Coût par abonné (≈ 25-30 % des MAU) |
|---|---|---|---|---|
| Accès anticipé, ~500 joueurs simultanés (~10 000 MAU) | AX42 + serveur de secours éteint + workers d'IA + CDN + sauvegardes | ~230 € | ~0,023 € | ~0,08 € |
| Strate, ~2 000 joueurs simultanés (~40 000 MAU) | AX102 + workers d'IA + secours + CDN | ~450 € | ~0,011 € | ~0,04 € |
| Pari, ~6 000 joueurs simultanés (~45 000 MAU, cohérent avec le scénario « pari » du §7) | AX102 + 2 serveurs de workers + secours + CDN ; découpage monde / instances **seulement** après réponse de licence et preuve par T4 | ~700 à 900 € | ~0,018 € | ~0,06 € |

ESTIMATION fondée sur les tarifs Hetzner et l'hypothèse « quelques milliers de joueurs simultanés au tour par tour par machine », **à valider par le test de charge** ([faisabilité solo](../../etude/00-synthese/faisabilite-solo-ia.md), point 4). Le coût marginal total retenu dans les projections est **0,05 € par MAU et par mois** (serveur, filtrage de chat sur Haiku, outils de support), soit la valeur prudente du tableur de l'étude.

**Ce que coûte vraiment un abonné** : l'infrastructure pèse ~1 % du prix. Le premier coût variable est la **commission de paiement** (Monsters & Memories le confirme : son premier poste mensuel est le prestataire de paiement), puis la **modération humaine** au-delà de quelques milliers de payants.

### 1.7 Le déterminisme, piège technique n° 1

- **Aucun `Math.sin`, `Math.pow` flottant ni `Math.random` dans `rules`** : les fonctions transcendantes peuvent différer d'un moteur JavaScript à l'autre. Portées, lignes de vue et dégâts en entiers ; pourcentages en virgule fixe (×1 000).
- **Ordre d'itération figé** : jamais d'itération sur un `Set` ou un objet dont l'ordre dépend de l'insertion réseau ; tri explicite par identifiant.
- **Un test de propriété « même graine, même log → même hash d'état »** exécuté sur Node, sur Chromium et sur WebKit (Playwright) à chaque PR.
- **Le PRNG de combat est côté serveur** ; le client reçoit les résultats. La graine n'est révélée qu'après le combat (pour les replays), afin qu'aucun outil ne prédise les plages de dégâts.

---

## 2. Architecture pour agents

### 2.1 Le monorepo

```
etiage/
├── AGENTS.md                 # règles de travail des agents (court, impératif, à jour)
├── CONTEXT.md                # glossaire canonique : Strate, Lest, Sel, Nacre, Souffle, Pas, Corne, Treuil…
├── docs/adr/                 # décisions d'architecture numérotées (backend, déterminisme, paiement…)
├── packages/
│   ├── rules/                # moteur pur : grille, Souffle/Pas, sorts, réservations, marée, sel, courant,
│   │                         # reliques, mutateurs, critiques de placement, Spectre et Murmures
│   ├── protocol/             # intentions et événements versionnés (zod), compatibilité ascendante testée
│   ├── content/              # classes, sorts, monstres, salles, objets des Hauts (données typées)
│   ├── strata/               # un dossier par Strate : strate-00-fondations/, strate-01-…/
│   ├── gambits/              # IA à gambits unique : Repêchés, reprise AFK, monstres, bots, simulateur
│   ├── dive-gen/             # générateur de Plongées (graphe de salles écrites) + certification
│   ├── sim/                  # simulateur headless : matrices d'équilibrage, saison simulée, économie
│   ├── economy/              # Sel, Nacre, conversion, bandes de prix, invariants de conservation
│   ├── server-spacetime/     # module SpacetimeDB : validation, persistance, diffusion, rien d'autre
│   ├── server-colyseus/      # plan B, maintenu compilable (tests de contrat communs)
│   ├── client/               # PixiJS v8 + DOM : carte, combat, eau, rigs SVG, UI
│   ├── art-pipeline/         # fal → nettoyage → quantification → découpe SVG → rig → linter → Fiche
│   ├── art-lint/             # palette, contraste, silhouette 48/64 px, daltonisme, poids
│   ├── i18n/                 # FR source, ES, PT-BR ; ICU MessageFormat ; glossaire ; contrôles de longueur
│   └── telemetry/            # schéma d'événements, exports Parquet, détecteurs anti-bot
├── services/
│   ├── payments/             # webhooks Paddle et Steam → reducer signé, idempotent, journal d'audit
│   ├── ops/                  # sauvegardes, restauration, Rapport de Marée, Sentinelle, Économiste
│   └── discord-bot/          # Capitainerie (pronostics), annonces, liaison de compte
├── apps/
│   ├── web/                  # client jouable dans le navigateur
│   ├── desktop/              # Electron pour Steam
│   ├── plongee-du-jour/      # jeu satellite sans compte
│   └── site/                 # vitrine, Fiches de fabrication, Rapport de Marée, page « Comment ce jeu est fait »
└── tools/                    # CLI pour agents : sim:night, strate:certify, loadtest:run, art:sheet, i18n:check
```

**Règle d'or** : chaque paquet a **un oracle** (un test ou une simulation qui dit « juste » ou « faux » sans humain). C'est la leçon du compilateur C d'Anthropic : les agents réussissent là où un vérificateur automatique existe ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), patterns 1 et 2).

### 2.2 Les oracles, paquet par paquet

| Paquet | Oracle | Exemple concret |
|---|---|---|
| `rules` | Tests de propriétés (fast-check) + replays dorés | « Le Souffle n'est jamais négatif » ; « une case réservée par un allié n'est jamais occupée par un autre allié dans la même phase » ; « avec le mutateur Tamponnage de la Paraphie, chaque sort lancé consomme exactement 1 Tampon » ; 500 replays dorés (graine + log → hash d'état) qui ne doivent jamais changer sans ADR |
| `protocol` | Tests de contrat client-serveur | Un client de la version N-1 parle encore au serveur N pendant 14 jours |
| `gambits` | Arènes de référence | Un Repêché Rebouteux ne soigne jamais plus de 75 % de ce que soigne une Rebouteuse humaine du même niveau sur la matrice de référence (D4) ; aucun Repêché ne dépasse 75 % d'efficacité globale |
| `dive-gen` | Certification par simulation | On ne certifie pas des Plongées générées à la volée : on certifie un **catalogue fini de graines** (par exemple 500 par Strate), chacune jouée par l'IA gloutonne et en MCTS selon le débit mesuré au spike T5 ; les Plongées servies sont tirées de ce catalogue. Critères : taux de réussite solo + 2 Repêchés entre 55 et 80 %, en cordée de 3 humains simulés entre 75 et 95 %, aucune salle sans issue, durée médiane de 20 à 40 min |
| `economy` | Invariants de conservation | Σ(Sel créé) − Σ(Sel détruit) = Σ(soldes), à l'unité près, chaque heure ; toute violation bloque le marché (kill switch) |
| `server-*` | Tests de contrat communs aux deux backends | La même suite passe sur SpacetimeDB et sur Colyseus |
| `client` | Captures Playwright + budgets | 40 écrans de référence comparés au pixel près (tolérance 0,1 %) en FR, ES, PT-BR |
| `art-lint` | Règles mesurables | Règles L1 à L12 de la bible (02 §12.5), palette de **8 couleurs** par lieu (5 teintes + encre + papier + ombre teintée) ; L1 s'applique **avant** quantification (écart OKLab moyen à la palette) |
| `i18n` | Contrôles automatiques | Aucune clé manquante, aucun placeholder cassé, aucun texte qui dépasse son cadre en PT-BR (le plus long des trois) |

### 2.3 La pyramide de tests et les portes de CI

| Étage | Contenu | Durée cible | Bloquant ? |
|---|---|---|---|
| 1. Statique | `tsc --strict`, ESLint, interdits (`Math.random` et `Date.now` dans `rules`), dépendances sous licence autorisée | < 1 min | Oui |
| 2. Unitaires et propriétés | Vitest + fast-check, mode `--fast` à 10 % des cas | < 3 min | Oui |
| 3. Replays dorés | 500 combats + 50 Plongées complètes | < 2 min | Oui |
| 4. Contrat serveur | Suite commune SpacetimeDB / Colyseus sur base éphémère | < 5 min | Oui |
| 5. Navigateur | Playwright : 40 écrans × 3 langues, onboarding de bout en bout, déterminisme Chromium/WebKit | < 10 min | Oui |
| 6. Contenu | `strate:certify` sur le paquet modifié, linter d'art, i18n | < 10 min | Oui si le paquet est touché |
| 7. Nocturne | Matrice d'équilibrage complète, saison simulée, économie à 90 jours, détecteurs anti-bot sur bots connus | 6 à 8 h | Rapport ; alerte si seuil franchi |
| 8. Pré-Strate | Test de charge à 10× le pic attendu, restauration chronométrée | 2 h | Porte go/no-go de la Strate |

### 2.4 Simulations headless

1. **Matrice d'équilibrage nocturne.** 4 classes × builds × compositions (solo + 2 Repêchés, 2, 3 et 4 humains) × familles de monstres × mutateurs actifs, en **échantillonnage stratifié** avec intervalle de confiance. Le débit (combats par heure et par cœur, glouton et MCTS) est **mesuré au spike T5** avant d'être promis ; aucune cible de volume n'est publiée avant. Métriques et seuils au §13 ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §4).
2. **Chasse aux exploits par agents LLM.** Quelques centaines de combats par semaine joués par des agents Haiku en Batch (~0,01 à 0,02 $ par combat), ciblés sur chaque nouvelle relique et chaque nouveau mutateur. Objectif : trouver la combinaison « Amarre + courant + Haleuse » qui déplace un boss hors de la carte **avant** les joueurs.
3. **Saison simulée.** 10 semaines de Strate jouées par des bots dont la population suit une courbe réelle (reflux de 60 %, spike S3) : densité de joueurs par zone active, temps d'attente à la Corne, part de Plongées en cordée humaine, date de chute de la citadelle. Sert à régler la vitesse de Remontée et à calculer le **pronostic de la Capitainerie** affiché aux joueurs.
4. **Économie à 90 jours.** Profils de bots (farmeur, marchand, joueur occasionnel, novice) : robinets et puits de Sel par heure, indice de prix, ratio puits/robinets (cible 0,90 à 1,00), Nacre créée par la conversion de fin de Strate.
5. **Charge.** Bots headless utilisant le SDK généré : 500, puis 2 000, puis 10 000, plateau de 30 min, pic à 2× sur 5 min. Critères : p95 < 100 ms et p99 < 300 ms à 2 000 bots, aucune violation d'invariant, mémoire stable ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §3.6).

### 2.5 Certifier une Strate (porte de sortie d'un paquet)

Une Strate ne part en production que si `strate:certify` passe **et** que l'humain signe la checklist :

| Contrôle | Seuil |
|---|---|
| Chaque mutateur × chaque classe | Taux de victoire PvE de la classe entre 0,8× et 1,25× la médiane |
| Chaque relique | Choisie < 40 % du temps par l'optimiseur ; aucune ne fait > 35 % des dégâts d'un build |
| Reliques de cordée | Gain mesurable seulement à ≥ 2 humains ; jamais activables par un Repêché |
| Plongées générées | Voir oracle `dive-gen` (§2.2) |
| Boss de citadelle (standard, 1 à 4 personnages) | Victoire simulée en ≤ 45 min dans 60 à 85 % des essais MCTS, **y compris un joueur seul avec 2 Repêchés** |
| Saison simulée | Citadelle prestige qui tombe entre les semaines 8 et 10 dans 50 à 75 % des simulations. **Garde-fou technique, pas preuve de plaisir** : la population simulée n'est pas une courbe réelle avant la Strate 0 |
| Économie | Inflation projetée du Sel < 15 % sur 10 semaines ; Nacre créée ≤ plafond publié |
| Art | 100 % des assets passés au linter, 100 % avec Fiche de fabrication |
| Texte | 100 % des chaînes écrites par l'auteur ; EN, ES et PT-BR traduits par agents puis **relus et signés par un natif sous contrat** |
| Mutateurs | Au plus 1 mutateur moteur (ADR, version figée pour les Échos) ; version solo vérifiée (toute condition « allié » remplie par un Repêché) |
| Charge | Test à 10× validé dans les 7 jours précédents |

---

## 3. Pipeline de développement par agents

### 3.1 Les rôles

Un rôle = un prompt système court, un périmètre de fichiers, un modèle, un oracle. Les agents travaillent en parallèle **sur des tickets indépendants**, chacun dans son worktree git, avec un fichier de verrou dans `current_tasks/` (patron du compilateur C).

| Rôle | Modèle | Périmètre | Entrée | Sortie | Garde-fou |
|---|---|---|---|---|---|
| Architecte | Opus | `docs/adr`, `protocol`, interfaces | Besoin, ADR précédents | ADR, squelettes typés | Revu par toi, toujours |
| Règles | Opus | `rules`, `gambits` | Ticket de mécanique | Code + propriétés + replays | Replays dorés inchangés sauf ADR |
| Serveur | Opus | `server-*`, `economy` | Ticket | Reducers, migrations | Contrat commun aux deux backends |
| Client | Sonnet | `client`, `apps/web` | Maquette, ticket | Écrans, captures Playwright | Budgets de perf |
| Contenu de Strate | Sonnet | `strata/*`, `content` | Bible de Strate écrite par toi | Données de monstres, salles, reliques | `strate:certify` |
| Art hybride | Sonnet + MCP fal | `art-pipeline`, `assets/` | Brief visuel + palette | Bases, SVG, rigs, Fiches | Linter d'art, revue humaine |
| Équilibreur | Haiku (Batch) + scripts | `sim`, rapports | Rapport nocturne | Patch de **données** minimal (principe Hearthstone) | Re-simulation, validation humaine |
| QA | Sonnet | Tests e2e | Build candidat | Rapports de régression | Bloque la release |
| Sentinelle | Haiku + scripts | `telemetry` | Exports quotidiens | File de cas suspects classés | Ne sanctionne jamais seule |
| Économiste | Haiku + scripts | `economy`, `ops` | Journal de monnaie | Bilan quotidien, alertes | Gel automatique, jamais de sanction |
| Rédacteur | Sonnet | Brouillons internes | Changelog git | Brouillon de notes de patch | **Tu réécris et signes** ; rien ne part tel quel |
| Conformité | Sonnet | `legal/`, registres | Checklists | Registre RGPD, gabarits DSA | Relecture humaine, avocat pour les CGU |
| Relecteur | Opus | PR des autres agents | Diff | Commentaires, refus | Un agent ne relit jamais son propre code |

**Ce que tu fais toi-même, chaque jour** : choisir les tickets, relire les ADR, jouer 30 minutes au build du jour (le *feel* n'a pas d'oracle), valider l'art, écrire les textes face aux joueurs, signer les patchs d'équilibrage, trancher les sanctions. Budget : 4 à 6 h de revue par jour, c'est le goulot réel ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §1.5).

### 3.2 Les skills du projet

Chaque skill est un `SKILL.md` court (déclencheur, étapes, oracle à faire passer, interdits) :

| Skill | Ce qu'il fait | Oracle de fin |
|---|---|---|
| `mecanique-nouvelle` | Ajoute un effet de règle (par ex. « Goudron : la case coûte 2 Pas ») avec propriétés et replays | Propriétés vertes, replays dorés inchangés |
| `sort-ajouter` | Crée un sort en données (portée, coût en Souffle, zone, télégraphe, texte FR fourni par toi) | Matrice de la classe dans les seuils |
| `monstre-ajouter` | Stats, gambits, télégraphes, table de butin | Temps pour tuer dans la plage de sa famille |
| `relique-ajouter` | Relique solo ou de cordée | Dominance < 40 %, effet de cordée seulement à ≥ 2 humains |
| `mutateur-ajouter` | Loi de civilisation (par ex. « les soins blessent ») | Matrice complète × 4 classes |
| `salle-ecrire` | Transforme une salle dessinée par toi (ASCII) en données | Salle atteignable, au moins 2 approches tactiques |
| `strate-nouvelle` | Génère le squelette du paquet et la checklist de certification | `strate:certify` |
| `art-base-vers-svg` | Base fal → nettoyage → quantification → découpe en pièces → rig | Linter + silhouette 48 px |
| `fiche-fabrication` | Produit la Fiche publique d'un asset depuis le registre de provenance | Champs complets, commit référencé |
| `patch-equilibrage` | Propose le plus petit patch de données qui ramène les métriques dans les seuils | Re-simulation verte |
| `test-charge` | Lance `loadtest:run --tier=N` et rédige le rapport | Critères §2.4 |
| `incident` | Runbook : diagnostic, kill switch, communication de crise (brouillon) | Service rétabli, post-mortem rédigé |
| `release-strate` | Gel, certification, charge, sauvegarde, bascule de paquet le jeudi | Checklist signée |

### 3.3 MCP et outils

- **SpacetimeDB** : serveur MCP et skills officiels (schéma, reducers, logs).
- **fal** : génération des bases visuelles et estimation des coûts, appelée **uniquement** par le rôle Art, avec une liste blanche de modèles (§11.1).
- **Playwright** : captures, parcours d'onboarding, mesures de performance.
- **GitHub (`gh`)** : tickets, PR, CI ; chaque PR d'agent cite son ticket et son oracle.
- **Base analytique** (DuckDB) en lecture seule pour la Sentinelle et l'Économiste.
- **Aucun MCP en écriture** sur la production, les paiements ou Discord public. Les agents préparent ; tu publies.

### 3.4 La journée type de production

1. **Matin (1 h)** : lecture du rapport nocturne (équilibrage, économie, Sentinelle, CI). Tri des tickets, 3 à 4 tickets lancés en parallèle.
2. **Journée** : les agents travaillent ; tu relis les PR au fil de l'eau (le Relecteur Opus fait le premier passage) et tu écris (textes, salles, bibles de Strate).
3. **Fin d'après-midi (30 à 45 min)** : tu joues le build du jour. Une note de *feel* de 1 à 5 par mécanique touchée, consignée dans le ticket.
4. **Soir** : lancement des simulations nocturnes.

**Mesure du débit, semaine 1** ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §1.4) : coût estimé de chaque session et part de la barre hebdomadaire consommée, pour calculer l'équivalent en dollars du plafond. **Point de bascule** : si le plafond couvre moins de 2,5 agents × 35 h par semaine, le calendrier glisse proportionnellement ou il faut acheter des crédits.

### 3.5 Revues

| Ce qui est revu | Par qui | Quand | Critère |
|---|---|---|---|
| Code | Relecteur Opus, puis toi pour `rules`, `economy`, `payments`, `protocol` | Chaque PR | Oracle vert, lisibilité, pas de dette cachée |
| *Feel* | Toi | Chaque jour | Note ≥ 4/5 sur les mécaniques du jour, sinon ticket de reprise |
| Art | Toi | Chaque lot | Linter vert + « le premier regard ne dit pas IA » |
| Textes | Toi (FR), natifs (ES, PT-BR) | Avant chaque release | Glossaire respecté, ton du jeu |
| Équilibrage | Toi | Chaque patch | Patch minimal, données publiées |
| Économie | Toi | Hebdomadaire | Ratio puits/robinets, aucune anomalie non expliquée |

### 3.6 CI/CD et déploiement

- **Branches courtes** ; fusion seulement CI verte et revue faite.
- **Déploiement** : le mardi à 10 h (Paris) par défaut, migration testée sur une copie de la production de la veille, **correctif de reducer à chaud sans déconnexion** quand c'est possible (spike S7 de l'étude), sinon maintenance annoncée 48 h avant et limitée à 20 minutes.
- **Canari** : 5 % des connexions sur la nouvelle version client pendant 2 h ; retour arrière automatique si le taux d'erreurs double.
- **Kill switches** par système : HDV, échanges, Corne, Plongées classées, conversion de fin de Strate, boutique. Un drapeau par système, activable en une commande et visible des joueurs (« Le marché est fermé pour vérification, retour estimé à 18 h »).

### 3.7 Le pipeline d'art hybride, vu côté production

1. **Brief écrit par toi** : civilisation, 5 teintes, 3 matières, 6 mots interdits, 3 références d'ambiance **non protégées** (gravures anciennes du domaine public, cartes marines).
2. **Bases fal** : fonds de parallaxe, textures de matières, planches de référence des monstres, illustrations de reliques. 4 à 8 essais par base.
3. **Retravail en code** : nettoyage, quantification sur la palette, vectorisation des personnages et découpe en pièces, rig TypeScript.
4. **Linter d'art** : palette, contraste, silhouette 48/64 px, daltonisme, poids. Un asset non conforme est refusé automatiquement.
5. **Revue humaine** sur la planche d'ensemble (jamais asset par asset isolé).
6. **Fiche de fabrication** générée depuis le registre de provenance (§10.2).

**Coût** : ~1 000 $ de génération pour le MVP, ~300 $ par Strate ; le budget du spike S2 est de 50 $ de génération et moins de 20 $ de rendu.

---

## 4. Anti-bot et anti-triche

### 4.1 Les menaces, classées

| Menace | Probabilité | Impact | Couche principale |
|---|---|---|---|
| Bots de farm de Sel et de ressources | Très forte (le tactique sur grille est lisible par une machine) | Fort : économie, file de la Corne | Design (§4.2) |
| Vente de monnaie contre de l'argent réel (RMT) | Forte | Fort | Design + graphe des échanges |
| Multi-compte (un humain, plusieurs personnages en combat) | Forte chez la cible | Fort : c'est le poison historique du genre | Règle « un humain = un client » + détection |
| Duplication d'objets ou de monnaie | Moyenne | Critique (rollback) | Transactions atomiques + invariants |
| Triche d'information (voir la salle suivante, le plan adverse en Joute) | Moyenne | Moyen | Serveur autoritaire, rien n'est envoyé avant d'être révélé |
| Solveur externe en Plongée classée ou en Joute | Moyenne | Moyen | Timer, télémétrie, acceptation partielle |
| Scores falsifiés à la Plongée du jour | Forte (sans compte) | Faible à moyen (image) | Revalidation serveur du replay |
| Fraude au paiement (cartes volées) et rétrofacturations | Moyenne | Fort (un litige coûte 20 € en Stripe nu) | Merchant of Record, pas d'abonnement court |
| DDoS (lancement, jour de Strate, vague de bannissements) | Forte | Fort | Infrastructure (§1.5) |

### 4.2 Couche 1 : rendre le bot non rentable par le design

1. **Ce qui compte ne se vend pas.** Le prestige (classement Cordée, Grimoire, premiers, Perle de Strate) se gagne en **Plongée classée à équipement normalisé**, **illimitée**, où seules les 3 meilleures de la semaine comptent (aucun jeton, aucune énergie). Acheter du Sel ne fait gagner aucun rang : la demande au marché noir s'effondre (D6).
2. **La récolte se fait en combat** contre des **gardiens qui changent avec la marée**. Un bot écrit pour la Strate N ne vaut rien dans la Strate N+1 : nouveaux mutateurs, nouveaux gardiens, nouveaux rendements.
3. **L'économie de Strate repart de zéro** à chaque Strate. Une duplication ou une inflation est bornée dans le temps ; la Nacre est **liée** et convertie à un taux plafonné publié.
4. **Le Lest de Plongée profonde est lié à l'obtention.** Seuls ressources, consommables et artisanat de Strate s'échangent.
5. **« Mains absentes »** : si l'IA de reprise AFK joue 2 tours consécutifs à la place d'un joueur, celui-ci passe en « mains absentes » pour la fin du combat : butin échangeable nul, butin lié réduit de moitié. Le combat reste gagnable et l'expérience complète, pour ne pas punir une déconnexion. C'est vérifiable côté serveur, sans captcha.
6. **Robinets plafonnés à rendement dégressif**, taxe-puits sur l'HDV, ordres PNJ plancher et plafond sur les ressources de base, bandes de prix sur 72 h, séquestre de 24 h sur les ventes aberrantes ([économie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)).
7. **Seuils d'échange** selon l'âge du compte, la réputation et la valeur transférée. **Palier de confiance optionnel** (passkey ou vérification tierce) qui débloque plus tôt, jamais requis pour jouer. Jamais de restriction par guilde (la « prison » reprochée au concurrent).
8. **Pas d'abonnement d'une semaine**, pas d'abonnement payable en monnaie de jeu : on ne subventionne ni les fermes de comptes ni le multi-compte.

### 4.3 Couche 2 : le serveur autoritaire

- Le client n'envoie que des **intentions**. Rate limiting par reducer et par compte.
- **Rien n'est envoyé avant d'être révélé** : la salle suivante d'une Plongée, les choix de reliques (tirés par le serveur), le contenu des coffres.
- **Joute de l'Étale (planification simultanée)** : schéma *commit-reveal*. Chaque camp soumet son plan au serveur ; aucun client ne reçoit le plan adverse avant la résolution. Aucune triche d'information possible.
- **Un humain = un client** : un seul client actif par compte ; les combats à plusieurs personnages d'un même appareil ou d'une même session réseau sont signalés, et interdits par les CGU. La détection d'appareil se fonde sur l'intérêt légitime, données minimales, durée courte, mentionnée dans la politique de confidentialité (§11.4).
- **Plongée du jour** : le client envoie le log d'intentions, le serveur **rejoue** la Plongée avec la même graine et recalcule le score. Un score qui ne se rejoue pas est rejeté. Le moteur déterministe sert ici d'anti-triche gratuit.
- **Solveur externe** : on ne peut pas l'empêcher dans un jeu au tour par tour. On le rend peu utile : timer de 25 s + réserve de 75 s en Plongée classée, information parfaite déjà donnée à tous (télégraphes), et télémétrie des temps de décision. **On l'assume publiquement** : « Un solveur ne vous fera pas gagner une course : le minuteur est le même pour tous. »

### 4.4 Couche 3 : la détection

- **Télémétrie par compte** : entropie des délais entre actions, distribution des temps de décision en combat, heures d'activité, répétition exacte des trajets, ratio gains/temps, graphe d'appareils et d'IP ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §5).
- **Analyse de graphe des transferts** chaque nuit : échanges à sens unique, comptes « mules », prix aberrants à l'HDV.
- **Détecteurs** : règles explicites + modèle non supervisé (forêt d'isolement), calibrés sur les **bots de charge** qui servent de « bots connus ». Cible du spike S10 de l'étude : > 90 % des bots de test détectés, < 1 % de faux positifs sur des sessions humaines.
- **La Sentinelle** (agent) classe les cas par score et résume les preuves. **Elle ne sanctionne jamais.**

### 4.5 Couche 4 : sanctions, droit et transparence

| Étape | Qui | Délai | Base juridique et forme |
|---|---|---|---|
| Gel provisoire (marché, échanges) d'un compte au score très élevé ou d'une richesse anormale | Automatique | Immédiat | Mesure conservatoire ; notification avec exposé des motifs (DSA art. 17, y compris « moyens automatisés ») |
| Revue humaine | Toi (ou modérateur payé, au-delà de 3 000 abonnés) | < 24 h | RGPD art. 22 : intervention humaine garantie |
| Sanction définitive | Humain uniquement | Par **vagues différées** (toutes les 2 à 4 semaines) pour ne pas révéler les détecteurs | Motifs, voie de recours, durée |
| Appel | Humain différent de celui qui a sanctionné quand c'est possible ; sinon réexamen à froid à J+7 | < 7 jours | DSA art. 17 et 20 (esprit) ; jamais d'IA au guichet |

**Rapport de Marée** public : hebdomadaire pendant les 12 premières semaines de l'accès anticipé et de chaque Strate (les bots reviennent en ~8 semaines, [synthèse JV.com](../../etude/09-jvc-x/SYNTHESE-JVC.md)), mensuel ensuite. Contenu : comptes sanctionnés, Sel détruit, indice des prix, taux d'appels acceptés, détecteurs ajoutés (sans détail exploitable). **Ni captcha, ni QTE, ni prison.**

---

## 5. Roadmap détaillée

> **Révision du 4 décembre 2026.** Les deux revues ont relevé que la phase 0 supposait des briques prévues plus tard (S3 exigeait le serveur multijoueur), que le périmètre réel du MVP était celui d'un accès anticipé chiffré au prix d'un MVP, que la Strate I n'avait aucune fenêtre de production et que l'accès anticipé ouvrait sans Strate. La roadmap est refaite en conséquence : **spikes réordonnés, G0 décalé de 7 semaines, MVP réduit, Strate 0 produite avant l'ouverture, lot explicite pour la Strate I, accès anticipé le 1er juin 2028**.

### 5.1 Vue d'ensemble

| Phase | Fenêtre | Sessions d'agent (ESTIMATION, à recalculer sur le débit mesuré en T2) | Livrable | Porte |
|---|---|---|---|---|
| 0. Décisions, fake door, spikes | 7 déc. 2026 → 30 avril 2027 | 300 à 500 | Réponses Anthropic et Clockwork, landing A/B (accroche, **titre, classes**), S1 solo, S2 **en moteur**, T3 tranche verticale réseau, **puis** S3 cordée, spikes techniques | **G0** (vendredi 30 avril 2027) |
| 1. Prototype jouable | 10 mai → 30 juillet 2027 | 500 à 700 | Tranche verticale en ligne (Haute-Pile minimale, 1 région, 2 classes, Plongées, file d'engagement) | **G1** (mi-août 2027) |
| 2. MVP réduit et Playtests | 2 août 2027 → 28 janv. 2028 | 1 000 à 1 400 | MVP **réduit** (ci-dessous), Steam Playtest par vagues, saisons comprimées | **G2** (vendredi 18 février 2028) |
| 3. Pré-lancement, **Strate 0** et lot Strate I | 31 janv. → 26 mai 2028 | 400 à 600 (dont 150 à 250 pour la Strate 0 et 100 à 150 de préproduction de la Strate I) | Durcissement, paiements, juridique, localisation 4 langues, **Strate 0 certifiée**, bible et mutateur moteur de la Strate I | **G3** (vendredi 28 avril 2028) |
| 4. **Accès anticipé + Strate 0** | **jeudi 1er juin 2028** | 30 à 40 par semaine de live-ops | Monde permanent 1-30 + Strate 0 (6 semaines), Gratuit + Abonnement | Bilan de Strate 0 (fin juillet) |
| 5. Ressacs et Marée haute | août → novembre 2028 | 200 à 300 (Strate I) + 2 × 40 à 80 (Ressacs) | Ressac A, Marée haute, Ressac B, Rebouteuse, Orgues de Basalte | Certification de la Strate I (J−45, mi-octobre) |
| 6. **Strate I, la Paraphie** | **jeudi 30 nov. 2028 → jeudi 8 févr. 2029** | Live-ops | Première Strate complète, boutique ouverte | **GS2** (fin février 2029) |
| 7. Strate II + 1.0 | visée : jeudi 31 mai 2029 | 250 à 400 | Carnace, Mangrove des Pendus (40-50), Sonneuse de brume | **G-1.0** (avril 2029) |
| 8. Mobile | 2030 | 400 à 700 | Android tablette puis téléphone ; iOS ensuite | **G-Mobile** |

Total jusqu'à l'accès anticipé : **~2 200 à 3 200 sessions** sur ~18 mois. Ce chiffre n'est **pas** une analogie avec le brief : il est recalculé **à la fin de la semaine 1** à partir du débit réellement mesuré (spike T2), puis à chaque porte. Si le débit mesuré est inférieur de plus de 25 % à l'hypothèse (3 agents en parallèle à ~35 sessions par semaine), la date de l'accès anticipé glisse **avant** G0, publiquement aucune date n'ayant été donnée.

**Périmètre du MVP réduit** (révision : environ 40 % de moins que la version précédente) :
- **Gardé** : Haute-Pile minimale (port, Criée simple, Capitainerie, Musée minimal), Vasières et Lande (1-30), 4 classes à un seul gabarit, Plongées tirées d'un catalogue certifié, Repêchés pilotés et gambits, Corne et pings, **une seule monnaie échangeable (Sel)** et la Nacre, machinerie de Strate (Décrue, Remontée, Lest, conversion), Compagnies (sans maisons), chat par langue, replays.
- **Repoussé après l'accès anticipé** : maisons et Comptoirs décorables, Trempe, métiers profonds (2 métiers au lieu de 5), Musée versionné complet (on archive les versions de règles, on ne construit pas l'interface), mode spectateur, clips verticaux, Concessions (avec la Strate I), Joutes classées (ligue ouverte au Ressac A), second gabarit, barks.
- **Supprimé** : Liard, traduction automatique du chat, Plongée du jour comme application séparée (elle devient un mode du client web).

**Le cycle de 26 semaines** (CONTEXT.md §3) : Strate 10 + Étale 2 + Ressac A 4 + Marée haute 6 + Ressac B 4. Le premier cycle est Strate 0 (6) + Étale (2) + Ressac A (4) + Marée haute (10) + Ressac B (4). La production d'une Strate se fait pendant les 16 semaines Étale + Ressac A + Marée haute + Ressac B ; les Ressacs sont produits à 70 % en réutilisation (une zone d'Écho, un mutateur paramétrique, une quête). **Ce cycle est écrit sur la page publique et dans le game design** (01 §4.4).

**Calendrier calé sur les deux hémisphères** : la Strate 0 et les Strates paires tombent l'été boréal, les Strates impaires l'été austral (vacances Brésil, Chili, Argentine, et Noël en France).

### 5.2 Phase 0 : décisions bloquantes, fake door, spikes (7 déc. 2026 → 30 avril 2027)

**Semaine 1 (7-11 décembre 2026)**
- Lettre à Anthropic (D-A) et 9 questions de licence à Clockwork Labs (D-B), dont la réplique chaude et le découpage monde / instances.
- Protocole de mesure du plafond Claude, 5 jours (T2) : **c'est lui qui fixe le calendrier**.
- Recherche d'antériorité de la marque « ÉTIAGE » et des deux titres alternatifs (INPI, EUIPO, WIPO Global Brand Database) et des domaines ; **revue de distance des noms de classes, sorts et invocations** contre les encyclopédies des jeux du concurrent (la « Harponneuse » a déjà été renommée).
- Vérification de l'éligibilité au **FAJV Écriture** (formation RNCP jeu vidéo ou jeu commercialisé dans les 10 dernières années ; dépôt possible le 18 janvier 2027) ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), §4.2).
- `CONTEXT.md` (bible canonique, déjà rédigée), `content/canon.json`, linter de noms en CI, `AGENTS.md`, squelette du monorepo.

**Spikes de design, dans cet ordre** (tous mesurés sur des inconnus recrutés via la landing, Discord **et des publics hostiles**, jamais sur des amis seulement)

| Spike | Fenêtre | Contenu | Critères GO | Si NO-GO |
|---|---|---|---|---|
| **S1 Plongée solo** | 4 janv. → 12 févr. 2027 | Navigateur, sans compte, 2 classes, 2 Repêchés **pilotés**, 20 reliques, 4 mutateurs paramétriques, graine commune ; **test à l'aveugle de 3 mélodies** (D-E) | ≥ 60 % relancent sans y être invités ; ≥ 3 Plongées par testeur ; planification moyenne < 20 s ; temps mort perçu ≤ 2/5 | Une itération de 3 semaines sur le rythme, puis re-test. Deuxième échec : retour au comité de sélection |
| **S2 Rendu hybride en moteur + divulgation** | 18 janv. → 5 mars 2027 | Dans PixiJS : 1 Haleuse redessinée en SVG et riguée, 1 fond en 3 couches, 1 plateau avec relief, eau à deux niveaux et digue, **shader complet** ; captures du moteur ; Fiche visible ; A/B avec et sans mention | ≥ 70 % de « premium » ; < 20 % de « slop » ou « tromperie » avec divulgation, **y compris sur un fil JV.com et sur X** ; personnage SVG jugé au moins aussi bon que sa planche | **Échec du redessin SVG → personnages en voie 3D → sprites (étude, 8,0/10) ou voie code de P1, immédiatement** ; hybride gardé pour les fonds seulement |
| **T3 Tranche verticale réseau** | 15 févr. → 19 mars 2027 | Serveur minimal, 4 clients, file d'engagement, verrou d'équipe, latence simulée | Partie à 4 sans désynchronisation sur 200 combats ; p95 < 150 ms | Plan B Colyseus évalué |
| **S3 Cordée + Marée** | 22 mars → 23 avril 2027 | Même Plongée à 2-4 humains contre solo + 2 Repêchés pilotés ; **cordées de vrais inconnus multilingues** ; **latence simulée à 300 ms** pour la moitié des joueurs ; saison simulée par bots ; un week-end de saison comprimée avec 50 à 200 humains | Groupe jugé plus rapide, plus rentable **et** plus facile par ≥ 65 % ; **écart de satisfaction Europe / Amérique latine < 10 points** ; < 20 % de « j'attends les autres » ; ≥ 60 % jugent la Remontée « épique » plutôt que « punitive » | Simplifier la file (tri automatique seul) ; rééquilibrer les bonus par humain ; si le solo + Repêchés reste préféré, la cordée devient un bonus et non le cœur : réécrire la promesse |

**Spikes techniques** en parallèle : T1 licence SpacetimeDB, T2 plafond Claude, T3 (ci-dessus), T4 charge 500/2 000/10 000 bots **avec les workers d'IA**, T5 débit du simulateur (combats par heure et par cœur, glouton et MCTS), T6 performance client et **eau et shader sur GPU intégré**, T7 migration à chaud, T8 plan B Colyseus, T9 paiement de test **Paddle et achat MicroTxn dans l'overlay Steam du build Electron** (Windows, Linux, Steam Deck ; repli Tauri ou natif léger), **T10 anti-multibox** (deux clients pilotés par un humain avec une macro), T11 restauration. Total ~200 à 350 sessions, < 150 € de dépenses.

**Fake door** (11 janvier → 4 avril 2027) : détail au §9.2.

**Porte G0 (vendredi 30 avril 2027)**

| Critère | Seuil GO | Branche d'échec chiffrée |
|---|---|---|
| D-A, D-B, D-C, D-D | Tranchées par écrit | Sans D-C : chemin minimal par défaut |
| S1, S2, T3, S3 | Tous GO, ou un seul NO-GO avec itération planifiée | Deux NO-GO : arrêt du projet ÉTIAGE (coût engagé ~2 k€ + 5 mois de l'auteur) et retour au comité |
| Fake door | ≥ 1 500 e-mails ; conversion visite → e-mail ≥ 8 % ; ≥ 600 membres Discord (seuils revus : la référence de l'étude, Lythravel, plafonne à ~1 000 inscrits au total) | Entre 50 et 100 % des seuils : continuer, mais périmètre de l'accès anticipé réduit à FR + EN et cible centrale abaissée ; sous 50 % : **pivot** vers un achat unique du monde permanent sans Strate (P1-like) ou arrêt |
| Plongée solo publique | ≥ 3 000 Plongées jouées, ≥ 25 % de joueurs revenus sur 2 graines | Revoir la durée et la difficulté |
| Charge (T4) | p95 < 100 ms à 2 000 bots avec workers d'IA, 0 violation d'invariant | Plan B Colyseus |
| Débit (T2) | ≥ 2,5 agents en parallèle × 35 h par semaine, ou budget de crédits accepté | Recalcul du calendrier, accès anticipé décalé avant toute annonce |
| **Budget horaire de l'auteur** | La somme du §12.1 tient sous 45 h par semaine | Couper des postes avant de commencer |

### 5.3 Phase 1 : prototype jouable (10 mai → 30 juillet 2027)

- **Contenu** : Haute-Pile minimale (port, Corne, bac, 1 puits), Vasières (1-15), 2 classes (Calfat, Haleuse), 20 salles écrites, 10 reliques, 3 monstres par famille × 4 familles, Repêchés pilotés, file d'engagement, chat FR et EN, comptes, sauvegardes.
- **Tests** : 3 week-ends fermés sur Discord, 50 à 200 testeurs par week-end.
- **Steam** : page « Coming Soon » publiée **dès que la DA est verrouillée en moteur** (visée : fin juillet 2027).

**Porte G1 (mi-août 2027)** : rétention J7 de la cohorte de test ≥ 40 % **brute**, soit ≥ 24 % après la **décote ×0,6** appliquée aux cohortes auto-sélectionnées ; session médiane ≥ 45 min ; ≥ 30 % des testeurs invitent quelqu'un ; note de *feel* moyenne ≥ 4/5 ; temps lien → premier combat < 90 s mesuré.

### 5.4 Phase 2 : MVP réduit et Playtests (2 août 2027 → 28 janvier 2028)

- **MVP réduit** : voir le périmètre au §5.1.
- **Steam Playtest « limited »** : vague 1 de 500 (octobre), vague 2 de 2 000 (novembre), vague 3 de 5 000 (janvier). Ciblage FR/BE/CH/CA, anglophones, puis ES et LatAm, puis Brésil.
- **Saisons comprimées** : deux week-ends (novembre, janvier) où une Strate se joue en 3 jours, avec 200 à 1 000 testeurs.
- **Steam Next Fest** : une seule fois, la première édition après une démo prête (février 2028 si confirmée). Démo = Plongée solo + offre gratuite sur le vrai serveur.

**Porte G2 (vendredi 18 février 2028)**

| Critère | Seuil GO (cohortes de test décotées ×0,6) | Branche d'échec |
|---|---|---|
| J7 vague 3 / J30 vague 2 | ≥ 40 % / ≥ 20 % bruts | Entre 70 et 100 % : 8 semaines de correction, accès anticipé décalé (coût ~5,6 k€ en central avec rémunération) ; en dessous : lancement réduit (FR + EN, sans Strate I annoncée) ou arrêt |
| Wishlists | ≥ 25 000 | Sous 12 500 : **pivot chiffré** vers un achat unique bas du monde permanent avec Strates en extensions, ou arrêt ; trésorerie consommée au pivot : ~35 k€ en central avec rémunération |
| Membres Discord | ≥ 3 000 | — |
| Intention d'abonnement (testeurs > 10 h) | ≥ 25 % | < 15 % : activer le Billet de Strate comme offre principale |
| Incidents | 0 perte de données ; charge à 10× validée | Correction avant G3 |

### 5.5 Phase 3 : pré-lancement, Strate 0 et lot Strate I (31 janvier → 26 mai 2028)

- Durcissement, paiements de bout en bout (Paddle, Steam), CGU, CGV, politique de confidentialité, registre RGPD, workflow DSA, **création de la SASU** (§8.4).
- **Localisation EN, ES et PT-BR** traduite par agents et relue par des natifs sous contrat ; page Steam dans les 4 langues.
- **Strate 0 « les Fondations »** : production (150 à 250 sessions, 80 % de réutilisation des matières et modules de Bas-Pile, 2 mutateurs paramétriques), certification, saison comprimée de validation. **C'est la mesure réelle du coût d'une Strate** qui fixe la cadence.
- **Lot de préproduction de la Strate I** (100 à 150 sessions, 3 semaines de l'auteur) : bible de la Paraphie, mutateur moteur *Tamponnage* codé et simulé, boss Aldebert en version de test.
- Préinscription (compte créé, pseudo réservé, cosmétique de Pilleur fondateur gratuit).
- **Date de l'accès anticipé annoncée 5 semaines avant** (jeudi 27 avril 2028), une fois la Strate 0 certifiée.

**Porte G3 (vendredi 28 avril 2028)** : ≥ 40 000 wishlists ; ≥ 20 000 préinscrits ; ≥ 5 000 membres Discord ; checklist juridique J-90 complète (§11.9) ; Strate 0 certifiée ; restauration < 1 h ; 0 bug bloquant ouvert. **Lecture du pari** : sous 90 000 préinscrits et 150 000 wishlists, le scénario « pari » n'est pas atteignable et la communication interne le dit (§7). Sous 50 % des seuils GO : lancement réduit (FR + EN, Strate 0 seulement) ou report de 3 mois (coût ~8,4 k€ en central avec rémunération).

### 5.6 Phase 4 : accès anticipé avec la Strate 0 (jeudi 1er juin 2028)

- **Ouverture par vagues gratuites** horaires, **aucun pack payant d'accès**. Patch quotidien les deux premières semaines.
- **La mer se retire le jour même** : la Strate 0 commence à 20 h (Paris), cérémonie rejouée à 20 h (Brasília). L'accroche datée est jouable le jour où on la vend.
- **Aucune date de Strate I publiée à l'ouverture** : elle sera annoncée à J−45 (mi-octobre 2028), une fois le contenu certifié. Le calendrier **du cycle** (Strate, Étale, Ressac, Marée haute, Ressac) est, lui, public.
- **Bilan de Strate 0 (fin juillet 2028)** : participation, densité en Remontée, conversion, churn, coût réel en sessions. Il ajuste la Strate I, il ne la conditionne pas.

### 5.7 Phase 5 et suivantes : Ressacs, Strate I, porte de cadence

**Après la Strate 0** : Étale (13 → 27 juillet 2028), Ressac A (27 juillet → 24 août, ouverture de la **ligue de Joutes classées**), Marée haute (24 août → 2 novembre), Ressac B (2 → 30 novembre, teaser jouable de la Paraphie, arrivée de la **Rebouteuse**).

**Strate I, jeudi 30 novembre 2028 → jeudi 8 février 2029.**
- Décrue : semaines 1 à 7, une zone découverte **chaque jeudi à 20 h (Paris)**, soit 16 h à São Paulo et 13 h à Mexico en heure d'hiver européenne ; **cérémonie du soir rejouée à 20 h (Brasília)**.
- Remontée : semaines 8 à 10, **Concessions** ouvertes aux Compagnies inscrites.
- **Boutique ouverte le 30 novembre 2028** (100 % gagnable).
- Étale : 8 → 22 février 2029.

**Porte GS2 (fin février 2029) : la cadence, pas l'existence de la Strate**

| Mesure (Strate 0 + Strate I) | GO (Strate II le 31 mai 2029) | ORANGE (Strate II décalée de 2 à 3 mois, Ressac prolongé) | STOP (pivot) |
|---|---|---|---|
| Survie M2/M1 après chaque Strate | ≥ 60 % | 45 à 60 % | < 45 % |
| Conversion Gratuit → Abonnement à J60 | ≥ 5 % des comptes | 3,5 à 5 % | < 3,5 % → Billet de Strate en offre principale (§6.6) |
| Churn des abonnés hors Strate | ≤ 18 % | 18 à 25 % | > 25 % |
| Avis Steam | ≥ 80 % positifs | 70 à 80 % | < 70 % |
| Abonnés | ≥ 1 000 | 490 à 1 000 | < 490 (sous les coûts fixes) |
| Sessions consommées par la Strate I | ≤ 400 | 400 à 550 | > 550 → une Strate par an, trois Ressacs |

En cas d'ORANGE, les semaines gagnées servent à réparer la base, pas à enrichir la Strate. En cas de STOP, ÉTIAGE devient un monde permanent avec Ressacs, et la question de la poursuite est posée franchement, chiffres publiés. **Un retard ne s'annonce jamais avec le tampon DÉMENTI** : il est expliqué sérieusement par l'auteur.

### 5.8 La 1.0 (visée : jeudi 31 mai 2029, avec la Strate II)

**Porte G-1.0 (avril 2029)** : deux Strates bouclées (0 et I) ; plancher de DAU au 4e mois après chaque Strate ≥ 20 % du pic ; churn mensuel des abonnés ≤ 15 % hors Étale ; ≥ 1 500 abonnés ; avis ≥ 80 % ; Mangrove des Pendus et Livre II prêts ; Steam Deck vérifié. La 1.0 sert de relancement marketing (presse, créateurs anglophones et hispanophones), pas de rupture technique.

### 5.9 Mobile (2030)

- **Ordre** : tablette Android (bêta), puis téléphone Android, puis iOS. Le client web reste jouable sur tablette dès l'accès anticipé, sans optimisation.
- **Travail** : UI tactile refaite (pas de survol, cibles de 44 px), mode portrait pour la carte du monde, eau simplifiée, sauvegarde de batterie, notifications de marée (opt-in, 1 par semaine au plus).
- **Économie mobile** : commissions des stores sur les abonnements (À VÉRIFIER), IAP obligatoire sur iOS, progression croisée et abonnement unique par humain quel que soit le store.
- **Conformité** : classification IARC (PEGI 16 visé), Apple 1.2 (filtrage, signalement, blocage, contact publié), Apple 5.1.2(i) si un tiers IA traite des données de joueurs ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), §2.4).
- **Porte G-Mobile** : ≥ 30 FPS sur un Android milieu de gamme (4 Go de RAM), session tactile jugée « aussi bonne » que sur PC par ≥ 60 % des testeurs, ≥ 15 % des MAU qui déclarent vouloir jouer sur mobile.

---


## 6. Modèle économique choisi et justifié

### 6.1 Pourquoi ce modèle, et ce que disent vraiment les données

**Ce que les données disent contre nous** (FAIT, [unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), §3) : dans les simulations de l'étude, « F2P + zone gratuite + abonnement » est **le plus faible** des trois modèles (51 k€ de trésorerie à M24 en central, 2,9 k€ en pessimiste) ; il n'égale l'achat que s'il atteint **≥ 4 % de conversion avec un churn ≤ 15 %** et beaucoup plus d'acquisition. Les comptes gratuits attirent aussi les bots.

**Pourquoi ÉTIAGE le porte quand même** :
1. **C'est le bras de la comparaison.** P1 porte l'achat bas ; ÉTIAGE teste l'abonnement. Avoir les deux familles en lice était une exigence du comité ([sélection](../SELECTION.md), §2.4).
2. **La Strate est un relancement tous les 6 mois.** Les ligues et les serveurs à départ égal réactivent 60 000 à 350 000 personnes dans l'écosystème concurrent ([taille de marché](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)). Une saison qui garde les acquis retient 87 % au mois 2, contre 52-53 % pour un serveur permanent ([rétention](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)). Dans notre modèle, supprimer l'effet Strate fait passer le central de ~3 040 à ~530 abonnés à M36 (§7.4).
3. **La zone gratuite convertit quand c'est une vraie tranche du jeu** : RuneScape ~14 %, l'abonnement freemium historique du concurrent 17 à 25 % ; elle convertit mal quand c'est une démo verrouillée ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), pattern 3). L'offre gratuite donne les deux zones extérieures **de chaque Strate**, qui suivent la marée, et la finale de la citadelle en version récit, partagées avec les payants. Mais ces taux portent sur des bases **matures** : pour une cohorte neuve, on retient 4 à 8 % (HYPOTHÈSE, §7.1).
4. **Le navigateur garde une part de vente directe** (Paddle ~12 % de frais contre 30 % sur Steam), mais l'acquisition passe surtout par Steam : on retient **70 % Steam** dans le central (révision).
5. **Le public paie un abonnement quand il n'y a pas de boutique agressive** : Monsters & Memories, 36 000 abonnés à l'ouverture de la facturation, sans essai gratuit documenté.
6. **L'abonnement finance le live-ops**, qui est le produit : un revenu récurrent suit un coût récurrent.

**Conditions de viabilité, mesurées dès la Strate 0** : conversion ≥ 5 % des nouveaux comptes à J60, churn mensuel ≤ 18 % hors Strate, réactivation ≥ 25 % des abonnés partis à chaque Strate. Sous 3,5 % de conversion à GS2 : plan B (§6.6).

### 6.2 L'offre, ligne par ligne

Révision du 4 décembre 2026 : l'offre est **nommée en clair** (Gratuit / Abonnement ; « la Laisse » et « l'Amarrage » restent au mieux des clins d'œil de fiction, jamais dans l'interface), et **payer ne lève aucun seuil social ou marchand**.

| | **Gratuit** (pour toujours) | **Abonnement** |
|---|---|---|
| Haute-Pile (port, marché, Musée, bac, festivals) | Oui | Oui |
| Criée : achat **et vente** | Oui, aux **mêmes seuils pour tous** (compte de plus de 7 jours et 10 h de jeu, ou passkey) | Idem |
| Compagnies : rejoindre **et créer** ; maison | Oui (création : compte de plus de 14 jours et 20 h, ou passkey) | Idem |
| Les Hauts (monde permanent) | Vasières, niveaux 1 à 15 (arc complet) | Toutes les régions, citadelles émergées |
| Strate en cours | Les **2 zones émergées les plus extérieures** (suit la marée), leurs Échos, la **citadelle en version récit** | Toutes les zones, Plongées profondes, citadelle standard et prestige |
| Ressacs | La zone du Ressac | Idem |
| Plongée classée | Dans les zones gratuites | Partout |
| Joutes | **Ligue classée permanente** | Idem |
| Conversion de fin de Strate | Oui, sur ce qui a été gagné | Oui |
| Personnage conservé si l'abonnement s'arrête | Oui, rien n'est jamais retiré ; accès ramené au périmètre gratuit | — |

**Prix de l'Abonnement** : 6,99 € par mois, 17,99 € par trimestre (−14 %), 59 € par an (−30 %), **par humain**, jamais par personnage. Aucune durée plus courte qu'un mois, aucun paiement en monnaie de jeu.

**Pause automatique** : tout mois civil **sans aucune connexion** n'est pas facturé (abonnement mensuel) ou est reporté (trimestriel et annuel). C'est la réponse au reproche « on paie pour attendre » : on ne paie jamais un mois où l'on n'a pas joué. Coût modélisé : ~8 % des abonnés-mois.

**Garantie de marée** : un abonnement souscrit en semaine 8, 9 ou 10 d'une Strate est **prolongé gratuitement jusqu'à la fin de l'Étale** (2 semaines), automatiquement, et c'est affiché avant le paiement.

**Le cycle est public** : la page d'abonnement montre le calendrier de 26 semaines (Strate, Étale, Ressac, Marée haute, Ressac) et ce que chaque bloc contient. Personne ne découvre un creux après avoir payé.

**Boutique** (ouverte avec la Strate I, le 30 novembre 2028) : cosmétiques en euros, catalogue permanent, aucun article « disponible 48 h », aucun paquet qui laisse un reliquat, et **100 % des cosmétiques vendus sont aussi gagnables en jeu** (le même objet, par un exploit, une collection ou de la Nacre) : les euros n'achètent qu'un **raccourci d'apparence**, jamais une exclusivité. Exemples : tenue « Scaphandre de greffier » (8 € ou 1 200 Nacre), figure de proue de maison (6 € ou 900 Nacre), cadre doré du Musée des fossiles (4 € ou 600 Nacre). La **teinture de Nacre** (irisée) n'est **jamais** vendue : elle est réservée aux exploits. Fourchette 3 à 12 €.


### 6.3 Ce que rapporte vraiment un abonné (CALCUL)

| Étape | Central | Pessimiste | Borne haute du brief |
|---|---|---|---|
| Mix de durées (mois / trimestre / an) | 55 / 25 / 20 % → 6,33 € TTC par mois | idem | idem |
| Part au prix régional LatAm et Brésil (−50 %) | 25 % → 5,54 € TTC | 40 % → 5,06 € | 0 % → 6,33 € |
| Hors TVA (≈ 20 %) | 4,61 € | 4,22 € | 5,27 € |
| Canal (Steam 30 % ; Paddle ~12 % fixe inclus) | **70 % Steam** → −24,6 % → 3,48 € | 85 % Steam → −27 % → 3,08 € | 100 % direct → −12 % → 4,64 € |
| Remboursements et rétrofacturations | −3 % → **3,37 €** | −4 % → **2,96 €** | −3 % → **4,50 €** |

On retient **3,40 € HT par abonné facturé et par mois** (3,10 € en pessimiste, 3,60 € dans le pari), avant impôts, cotisations et rémunération, et avant la pause automatique (−8 % d'abonnés-mois facturés, §7.1). L'Espagne paie le prix en euros (Steam n'a qu'un prix euro) ; les prix régionaux concernent l'Amérique hispanophone et le Brésil.

### 6.4 Ce qui ne sera JAMAIS vendu (charte publiée au jour 1)

Cette liste est affichée sur le site, sur la page Steam et dans le jeu. Elle ne sera **jamais modifiée en défaveur des joueurs**.

1. Aucune puissance : ni statistique, ni objet de Lest, ni relique, ni maîtrise, ni niveau.
2. Aucun confort qui fait gagner du temps : ni bonus d'XP, ni bonus de butin, ni inventaire en plus, ni téléportation, ni file prioritaire.
3. Aucun hasard payant, direct ou indirect : ni coffre, ni roue, ni carte à collectionner.
4. Aucune monnaie premium, aucune monnaie de jeu à vendre, aucun échange d'euros contre du Sel ou de la Nacre.
5. Aucune place : ni slot de Plongée classée, ni jeton, ni accès anticipé payant, ni entrée dans une Strate avant les autres.
6. Aucune escouade : ni Repêché supplémentaire, ni Repêché plus fort.
7. Aucun personnage supplémentaire payant (les emplacements sont gratuits, un humain joue un client).
8. Aucun pass qui expire, aucun article à durée limitée, aucun minuteur d'achat.
9. Aucun abonnement plus court qu'un mois, aucun abonnement payable en monnaie de jeu.
10. Aucune publicité dans le jeu, aucune revente de données.

### 6.5 Canaux de paiement

- **Joueurs venus de Steam** : achats via Steam (MicroTxn), hypothèse prudente de l'étude tant que Valve n'a pas confirmé par écrit qu'un abonnement vendu sur le site peut être utilisé dans la version Steam. La prise en charge des **abonnements récurrents** via Steam est À VÉRIFIER ; à défaut, Steam vend des durées fixes (1, 3, 12 mois) sans reconduction.
- **Joueurs du navigateur** : Paddle (Merchant of Record), qui collecte et reverse la TVA mondiale et absorbe fraude et rétrofacturations. Une seule ligne de compte pour un humain, quel que soit le canal.
- **Versements** : décalage d'environ un mois après la fin du mois de vente (non vérifié) ; prévoir 2 mois de coûts en trésorerie au lancement.

### 6.6 Bras de test et plan B : le « Billet de Strate »

- **Ce que c'est** : 14,99 € pour une Strate entière (10 semaines + Étale) et **son Écho à vie**, sans reconduction. C'est l'« achat de zone à vie » de Wizard101 transposé ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), idées à voler).
- **Quand** : testé en intention dans le fake door (§9.2) ; activé si la conversion à GS2 est < 3,5 %, si l'intention d'abonnement à G2 est < 15 %, ou si > 40 % des sondés de l'offre gratuite déclarent refuser tout abonnement. Il deviendrait alors **l'offre principale**, l'abonnement restant pour les Hauts.
- **Garde-fou** : le Billet ne donne pas les Hauts au-delà des Vasières ; l'Abonnement reste la seule formule complète. Pas de troisième formule.

---

## 7. Projections

### 7.1 Méthode (révision : construction ascendante)

La version précédente était « calée sur le SOM » : ses paramètres étaient choisis pour retrouver 12 000 à 20 000 payants dans le scénario optimiste, ce qui ne prouvait rien. Le modèle est désormais **ascendant** : on part de ce qui sera **observé à la porte G3** (préinscrits et wishlists), on en déduit les comptes créés, puis les abonnés par une conversion **à mesurer au Playtest**. Chaque paramètre est étiqueté FAIT, CALCUL ou HYPOTHÈSE. Le script du modèle est versionné avec le projet.

| Paramètre | Pessimiste | Central | Pari | Statut |
|---|---|---|---|---|
| Préinscrits à G3 | 10 000 | 20 000 (seuil G3) | 90 000 | HYPOTHÈSE, observée à G3 |
| Wishlists à G3 | 20 000 | 40 000 (seuil G3) | 150 000 | HYPOTHÈSE, observée à G3 |
| Comptes créés au mois 1 = 0,45 × préinscrits + 0,12 × wishlists | 6 900 | 13 800 | 58 500 | HYPOTHÈSE (activation des préinscrits et conversion des wishlists d'un jeu gratuit, à recaler sur la Strate 0) |
| Décroissance mensuelle des nouveaux comptes, plancher | ×0,6, plancher 7 % du mois 1 | idem | idem | HYPOTHÈSE |
| Afflux à chaque Strate (part du mois 1) ; à chaque Ressac | 30 % ; 5 % | 40 % ; 5 % | 60 % ; 5 % | HYPOTHÈSE, à mesurer sur la Strate I (l'étude mesure ×2,3 à 4,8 de fréquentation pour un serveur neuf chez le concurrent, FAIT) |
| Conversion des nouveaux comptes en abonnés (étalée sur 2 mois) | 4 % | 6 % | 8 % | HYPOTHÈSE, **mesurée au Playtest** (les taux de 14 à 25 % de l'étude portent sur des bases matures, pas sur des cohortes neuves) |
| Churn mensuel des abonnés | 17 % | 14 % | 11 % | HYPOTHÈSE ; +5 points le mois qui suit une Strate, −2 points les mois de Ressac |
| Abonnés partis qui reviennent à chaque Strate | 15 % | 25 % | 35 % | HYPOTHÈSE |
| Churn mensuel des joueurs gratuits | 45 % | 45 % | 45 % | HYPOTHÈSE prudente |
| **Contrainte** abonnés / MAU | ≤ 30 % | ≤ 30 % | ≤ 30 % | CALCUL imposé au modèle (incohérence de la version précédente corrigée) |
| Part d'abonnés-mois facturés (pause automatique) | 92 % | 92 % | 92 % | HYPOTHÈSE |
| Revenu net par abonné facturé (§6.3) | 3,10 € | 3,40 € | 3,60 € | CALCUL |
| Payeurs de la boutique (part des MAU, panier 8 € TTC) | 1 % | 1,5 % | 2 % | HYPOTHÈSE |
| Coûts fixes d'exploitation | 1 650 €/mois | idem | idem | ESTIMATION (§8.2) |
| Coût variable | 0,05 € par MAU | idem | idem | ESTIMATION |
| Modération humaine payée au-delà de 3 000 abonnés | 1 700, puis 3 500 (8 000) et 5 500 € (15 000) | idem | idem | ESTIMATION |

Montants HT, **avant** impôt sur les sociétés, cotisations et rémunération du dev. M1 = juin 2028 (accès anticipé et Strate 0). Strates aux mois 1 (Strate 0), 7, 13, 19, 25 et 31 ; Ressacs tous les 3 mois.

### 7.2 Résultats

| Mois | | Pessimiste | Central | Pari |
|---|---|---:|---:|---:|
| M1 (juin 2028, Strate 0) | Abonnés / MAU | 166 / 6 790 | 497 / 13 469 | 2 808 / 56 628 |
| M7 (déc. 2028, Strate I) | Abonnés / MAU | 436 / 4 482 | 1 558 / 10 779 | 10 438 / 59 458 |
| M12 (mai 2029) | Abonnés / MAU | 273 / 1 842 | 1 076 / 4 213 | 8 147 / 27 158 |
| M24 (mai 2030) | Abonnés | 266 | 1 204 | 10 510 |
| M36 (mai 2031) | Abonnés / MAU | **299** / 1 830 | **1 441** / 4 802 | **13 343** / 44 476 |
| | CA net mensuel (€) | 944 | 4 866 | 48 639 |
| **Cumul 36 mois** | **Trésorerie d'exploitation, sans rémunération** | **−23 k€** | **+112 k€** | **+1,29 M€** |
| | Comptes créés | ~45 000 | ~98 000 | ~473 000 |
| Central **sans effet Strate** (ni afflux, ni retours) | Abonnés M12 / M36 | | 740 / **425** | |

**Lecture honnête.**
- **Le pessimiste ne couvre jamais les coûts** (~300 abonnés pour un seuil de ~490). Il se détecte à G3 (préinscrits) et à GS2, pas à M36.
- **Le central fait vivre un solo modestement** : il dépasse le seuil de rémunération (~1 520 abonnés) seulement autour des Strates. Il est **plus bas** que la version précédente (~3 000) parce qu'il ne recopie plus le SOM.
- **Le pari (12 000 à 20 000 payants) n'est pas une projection** : c'est ce qu'il faudrait **observer à G3** pour y croire, soit **≥ 90 000 préinscrits et ≥ 150 000 wishlists**, plus une conversion de 8 % au Playtest. On atteint alors ~13 000 abonnés à M36 ; 20 000 demandent en plus une Strate I virale (afflux ≥ 80 %). C'est l'ordre de grandeur des réactivations du concurrent (Néo 64 497 préinscrits, Dofus 3 plus de 344 000), **sans marque préexistante** : c'est le risque n° 1 (§14).
- **L'effet Strate est la thèse** : sans lui, le central tombe à ~425 abonnés à M36. La Strate 0 au jour 1 permet de le **mesurer** dès juillet 2028.

### 7.3 Seuils de décision

| Seuil | Abonnés | Calcul |
|---|---|---|
| Couvrir les coûts fixes d'exploitation | **~490** | 1 650 € / 3,40 € |
| Couvrir les coûts + 2 000 € net pour le dev (≈ 3 500 € en SASU) | **~1 520** | 5 150 € / 3,40 € |
| Payer la modération ES et PT-BR à temps partiel | ~3 000 | Seuil de charge (§12.5) ; avant, relecture et modération **à l'acte** (budget fixe) |
| Le pari du cadrage | 12 000 à 20 000 | 41 à 68 k€ de CA net HT par mois, hors boutique |

### 7.4 Sensibilités (scénario central, abonnés à M36)

| Variation | Abonnés M36 | Commentaire |
|---|---:|---|
| Base | ~1 440 | |
| Conversion 4 % au lieu de 6 % | ~960 | |
| Conversion 8 % | ~1 920 | |
| Churn abonnés 10 % | ~1 950 | |
| **Aucun effet Strate** | **~425** | La thèse d'ÉTIAGE |
| Préinscrits et wishlists ×2 à G3 | ~2 880 | L'acquisition reste le premier levier (élasticité ~1) |
| Préinscrits et wishlists ×4,5 (le pari) et conversion 8 % | ~13 300 | Voir §7.2 |

---


## 8. Budget mensuel et financement

### 8.1 Avant l'accès anticipé (décembre 2026 → mai 2028, 18 mois) : trois budgets

Révision du 4 décembre 2026 : les bornes sont désormais **comprises** dans les totaux, la décision D-A est **chiffrée dans le central**, et le coût d'un glissement est donné. Le cadrage « aucune ressource hors abonnement Claude » n'est tenable que dans le **chemin minimal**, dont les sacrifices sont listés pour que tu tranches en connaissance de cause.

| Poste | Chemin minimal | Central | Haut |
|---|---:|---:|---:|
| Claude Ultra (~185 €/mois) | 3 300 | 3 300 | 3 300 |
| Crédits d'usage ou Commercial Terms (D-A) | 0 (suppose une confirmation écrite d'Anthropic) | 6 000 (500 €/mois × 12) | 21 000 (1 400 €/mois × 15) |
| Génération fal (fonds, matières, références ; voie resserrée) | 700 | 900 | 1 300 |
| Serveurs de dev et de playtest | 900 | 1 100 | 1 500 |
| Landing, domaine, e-mails, comptabilité | 400 | 900 | 1 500 |
| Avocat (16 questions) et CGU/CGV relues | 300 | 1 500 | 2 800 |
| Marque (INPI puis EUIPO), Steam Direct, SASU, RC pro | 900 | 1 900 | 2 700 |
| Traduction relue par des natifs (~33 000 mots) | 0 (FR + EN, anglais relu par des bénévoles crédités) | 8 000 (EN, ES, PT-BR à ~0,08 €/mot) | 12 000 (à ~0,12 €/mot) |
| Musique | 0 (voie A maison) | 1 500 (thème sous licence, voie B basse) | 3 000 |
| Voix humaines de la communauté (cinématiques), tests de charge | 0 (bénévoles, contrat sans rémunération) | 300 | 800 |
| **Total sans rémunération** | **~6,5 à 8 k€** | **~25 à 28 k€** | **~45 à 51 k€** |
| Rémunération de l'auteur (2 000 €/mois × 18) | — | +36 k€ → **~64 k€** | +36 k€ → **~87 k€** |
| **Coût d'un glissement de 3 mois** | ~1,2 k€ | ~3 k€ sans rémunération, **~9 k€ avec** | ~5,5 k€, ~11,5 k€ avec |
| **Coût d'un glissement de 6 mois** | ~2,4 k€ | ~6 k€, **~18 k€ avec** | ~11 k€, ~23 k€ avec |

**Ce que sacrifie le chemin minimal** : ES et PT-BR absents à l'accès anticipé (le marché latino-américain attend), musique non prouvée, aucune marge si Anthropic exige des Commercial Terms (le projet s'arrêterait ou glisserait), juridique réduit au minimum (risque accru sur les CGU), pas de rémunération (le projet dépend de tes économies ou d'un autre revenu).

**Source des fonds** : aucune n'est identifiée à ce jour. Le FAJV Écriture (10 000 €) exige une formation RNCP ou un jeu déjà commercialisé ; crowdfunding, accès anticipé payant et paliers fondateurs sont exclus par réputation (2026). **Décision D-C à prendre avant G0** : plafond de dépense hors Claude et origine de l'argent (épargne, revenu parallèle, prêt d'honneur). Sans décision, le plan suit le chemin minimal.

### 8.2 Après l'ouverture (central)

| Poste | €/mois HT |
|---|---|
| Claude Ultra (+ crédits API pour le filtrage du chat et les simulations LLM) | ~185 |
| Hetzner AX102 + workers d'IA + secours éteint + stockage de sauvegarde | ~400 |
| CDN, e-mails, outils de support, monitoring | ~60 |
| Comptabilité SASU, RC pro, banque | ~300 |
| **Relecture native et modération ES et PT-BR à l'acte** (notes de patch en gabarits, Rapport de Marée mensuel, signalements DSA) | ~300 |
| **Production lissée** : 2 Strates et 4 Ressacs par an (génération ~300 $ par Strate, relecture ~1 200 € par Strate, musique 0 à 1 000 € par Strate selon D-E, charge) | ~400 |
| **Total fixe** | **~1 650** |
| Variable | 0,05 € par MAU |
| Modération et communauté payées à temps partiel (paliers, §7.1) | 0 à 5 500 |
| Programme créateurs (partage de revenus, §9.6) | 15 à 25 % du net des comptes recrutés, 12 mois |

### 8.3 Ce que coûte une Strate (à mesurer sur la Strate 0, jamais supposé)

| Poste | Hypothèse avant mesure |
|---|---|
| Sessions d'agent | ≤ 400 si la Strate a **au plus un mutateur moteur** et **aucune classe** (les classes arrivent à part) ; mesure réelle sur la Strate 0 (cible 150 à 250 à 80 % de réutilisation) |
| Génération (fonds, matières, références) | ~300 $ |
| Motif musical | 0 € (voie A) ou 500 à 1 000 € (voie B) |
| Textes : ~6 000 mots écrits par toi, traduits par agents et relus en EN, ES et PT-BR | ~1 400 € de relecture |
| Tests de charge à 10× | ~50 € |
| **Ton temps** | ~6 semaines de conception, écriture et revue, réparties sur les 16 semaines hors Strate du cycle (Étale, Ressacs, Marée haute), en plus du live-ops et dans le budget de 45 h (§12.1) |
| Un Ressac | 40 à 80 sessions, ~50 $, ~1 000 mots, ~1 semaine de ton temps |

### 8.4 Statut juridique et aides


- **Micro-entreprise pendant la phase 0 et le prototype** : coût quasi nul, mais aucun accès aux aides CNC de préproduction ou de production ni au CIJV.
- **SASU créée en phase 3** (décembre 2027 – janvier 2028), avant tout encaissement : le scénario central dépasse le plafond micro de 83 600 € dès la première année, et le MoR facture une société plus simplement ([unit economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md), §4.1).
- **FAJV Écriture** (10 000 €, auteur personne physique) : à vérifier immédiatement. Conditions : formation RNCP jeu vidéo **ou** jeu commercialisé dans les 10 dernières années, œuvre écrite et conçue en français. Dates de dépôt : 18 janvier, 27 avril et 20 septembre 2027.
- **CNC et IA** : la compatibilité d'assets partiellement générés avec les barèmes « qualité artistique » et « création française et européenne » n'est **pas documentée**. À demander par écrit au CNC avant de bâtir un plan de financement dessus.
- **Ni crowdfunding, ni accès anticipé payant, ni paliers fondateurs** : leur réputation est très mauvaise en 2026 (Ashes of Creation, Stormgate). Un **Ko-fi de soutien sans contrepartie de jeu** peut accompagner les devlogs.

---

## 9. Stratégie de lancement et d'audience

### 9.1 Principes

1. **On vend un événement daté, avec le genre en sous-titre.** « La mer se retire le 1er juin » d'abord (et l'on plonge le jour même : la Strate 0 ouvre avec l'accès anticipé), « MMO tactique au tour par tour, coopératif, à marées » ensuite (D1). Première image : l'eau qui recule sur la carte gravée et découvre une ville engloutie, puis une cordée de 3 humains au combat.
2. **Le jeu est le premier moteur ; le marketing amplifie.** Deux Shorts ont rapporté 769 wishlists à un jeu indé de 2026, une démo bien placée 36 946 ([culture et viralité](../../etude/04-tendances/culture-viralite-communaute.md)). D'où la Plongée du jour, jouable avant le jeu.
3. **Aucune audience préexistante : il faut la construire pendant 15 mois**, à la manière de Monsters & Memories (devlogs, Discord, playtests), puis la réactiver à chaque Strate ([acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), pattern 4).
4. **Rareté gratuite et aléatoire, jamais payante** : loterie de Playtest, invitations d'amis, vagues horaires.
5. **Jamais « successeur de », jamais de nom de jeu concurrent** dans une publicité, un titre, une miniature ou une réponse publique (risque de parasitisme et procès en « clone », [risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), §1.3). Formule autorisée : « un MMO tactique au tour par tour ».
6. **Égalité d'information** : tout ce qu'un créateur reçoit, tout le monde le reçoit le même jour.

### 9.2 Le fake door (11 janvier → 7 mars 2027)

- **Support** : landing page statique en quatre langues (FR d’abord), 3 visuels (dont la planche du spike S2), une boucle de combat de 30 s avec la marée qui monte, un paragraphe, un bouton « Je veux plonger (préinscription gratuite) » avec consentement RGPD explicite, une case Discord. Aucun paiement, aucune date promise.
- **Test 1, l'accroche (D10)**, à trafic égal :
  - **Expérience** : « Chaque saison, la mer se retire et découvre une civilisation engloutie. On y plonge tous le même jour. »
  - **Genre** : « Un MMO tactique au tour par tour, coopératif, où vos combats se jouent à plusieurs en même temps. »
  - Taille : ~1 800 visiteurs par variante pour détecter 10 % contre 13 % de conversion ([acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), §D).
- **Test 2, la divulgation** (pendant le spike S2) : même page avec et sans encart « Bases générées, redessinées par le code : voir la Fiche de fabrication ». Seuils du spike S2.
- **Test 3, l'attrait** (révision) : A/B du **titre** (« Étiage » contre « La Grande Eau » et « Marée basse ») et de la **présentation des classes** (métier seul contre métier + Épiphanie surnaturelle), à trafic égal, mesuré par la conversion et par une question « laquelle de ces classes voudriez-vous jouer ? ». Les visuels sont marqués **« concept, base générée »** avec leur Fiche.
- **Questionnaire après inscription** (1 minute) : intention de payer (« Si le jeu vous plaît après 10 h, que paieriez-vous ? » : 6,99 € par mois / 14,99 € par Strate / 19,99 € une fois / rien), réaction à l'IA (méfiant / indifférent / curieux), langue, plateforme, temps de jeu hebdomadaire.
- **Seuils** (revus, voir G0) : ≥ 1 500 e-mails, conversion ≥ 8 %, ≥ 600 Discord. Si l'accroche Genre gagne de plus de 3 points, la campagne garde l'événement mais met le genre en premier. Si > 30 % des réponses libres disent « slop » ou « clone », la DA est retravaillée avant tout.
- **Trafic à 0 €** : communautés francophones de MMO tactique (en respectant leurs règles), mini-devlog, Shorts, 5 à 10 créateurs Twitch de 100 à 600 spectateurs, UTM par source.

### 9.3 La Plongée du jour, jeu satellite permanent

- **Ce que c'est** : une Plongée solo de 15 à 20 minutes, sans compte, dans le navigateur (un **mode** du client web, pas une application séparée), avec une graine commune, une nouvelle tous les 10 jours. C'est le spike S1 rendu public.
- **Classement sans solveur** (révision) : la version **classée** impose un **minuteur** par tour et une graine **révélée au lancement** de la partie (impossible à pré-calculer hors ligne) ; sans compte, on n'affiche que des classements **entre amis** (lien partagé). La revalidation du replay prouve la légalité des coups ; le minuteur et la graine tardive rendent le solveur inutile.
- **Pourquoi** : c'est notre démo, notre clip et notre test permanent. Elle est **servie et validée par le serveur** (replay revérifié), donc plus difficile à cloner qu'une démo locale, alors que le clonage de démos par IA est une menace documentée en 2026 ([perception IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)).
- **Mécaniques de partage** : à la fin, une carte récapitulative en image (profondeur atteinte, reliques, mutateur) partageable en un clic, sans spoiler de la graine ; lien direct vers la même graine pour défier un ami.
- **Conversion** : après la 3e Plongée, une seule invitation, discrète : « La Plongée du jour se joue seul. En vrai, on plonge à trois. » Lien vers Discord et la préinscription.

### 9.4 Discord, canal primaire

- **Structure** : #annonces (FR, ES, PT), salons par langue, #capitainerie (pronostics), #fiches-de-fabrication, #rapport-de-maree, #signalements (formulaire DSA), #cordée-cherche (recrutement), salons de guilde à la demande.
- **Bot Capitainerie** : publie les pronostics et les découvertes de zone, lie le compte de jeu (rôles « Pilleur », « Passeur », « Premier découvreur »). Ses messages sont des **gabarits écrits par toi**, jamais du texte généré.
- **Règle** : chaque annonce importante est aussi sur le site et dans le jeu ; Discord n'est jamais le seul endroit où une information existe.

### 9.5 X, YouTube, Shorts et TikTok

- **Devlog vidéo mensuel** (révision : budget horaire), voix et visage de l'auteur (humain), 6 à 10 minutes, en français avec sous-titres EN, ES et PT-BR relus. Entre deux devlogs, un **post écrit** court. Sujets : « Pourquoi on ne remet jamais votre personnage à zéro », « Comment une base générée devient un personnage riggé » (timelapse avant/après), « Le simulateur a joué 400 000 combats cette nuit ».
- **Clip vertical de 20 s**, une seule mécanique par clip : la marée qui monte d'une case et noie un monstre ; deux Haleuses qui ancrent un boss ; le vote au Treuil.
- **X** : fil de construction (« build in public »), sondages de ton seulement (biais connu), posts en FR et EN, **1 post sur 10 en espagnol**, PT-BR au même rang.
- **Interdits** : miniature avec un logo concurrent, titre « le nouveau [jeu existant] », image générée non retravaillée, voix de synthèse.

### 9.6 Créateurs et streamers

- **Cible** : micro-créateurs FR, ES et PT-BR (100 à 600 spectateurs), theorycrafters, et les créateurs déçus du concurrent (le programme partenaire de l'installé est un contre-modèle : 80 € en 15 mois, silence attendu, [acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), §3.3).
- **Programme « Porte-voix »** :
  - **Liberté de critique écrite noir sur blanc** dans l'accord ;
  - **code créateur à partage de revenus** : 15 à 25 % du net de chaque compte recruté pendant 12 mois (HYPOTHÈSE à caler) ;
  - clés de Playtest illimitées pour les piliers ;
  - **Drops Twitch** cosmétiques liés au compte (aucun frais Twitch mentionné, récompenses sans valeur monétaire) ;
  - **musique « streamer-safe »** et licence publique : « vous pouvez monétiser vos vidéos d'ÉTIAGE ».
- **La course aux premiers** : le jour 1 de chaque Strate, les créateurs volontaires diffusent leur cordée ; le Grimoire nomme les premiers découvreurs en direct. La **Seconde vague** (semaine 4) est animée par un créateur hispanophone ou lusophone.

### 9.7 Steam

| Outil | Usage | Objectif |
|---|---|---|
| Page « Coming Soon » | Dès la DA verrouillée (fin juin 2027) ; FR, ES, PT-BR, EN ; capsule = la carte gravée qui se découvre | 10 000 wishlists à la fin de la phase 1, 25 000 à G2, 40 000 à G3 |
| Steam Playtest « limited » | Vagues de 500, 2 000, 5 000 ; invitations d'amis ; ciblage par pays | J7 ≥ 40 % ; ≥ 30 % qui invitent |
| Next Fest | Une seule fois, octobre 2027 si confirmé, sinon la première édition après la démo prête | +1 000 à 3 000 wishlists (ordre de grandeur d'un festival tiers selon l'étude) |
| Calendrier personnel | Chaque date de Strate est un événement Steam | CTR mesuré |
| E-mail de sortie | Envoyé automatiquement aux wishlisteurs à l'accès anticipé | — |

Les wishlists valent environ deux fois moins de ventes qu'en 2020-2022 ([culture et viralité](../../etude/04-tendances/culture-viralite-communaute.md)) : on suit aussi les préinscrits et les joueurs de la Plongée du jour, plus prédictifs pour un jeu gratuit.

### 9.8 International : FR, EN, ES et PT-BR à l'accès anticipé

Révision du 4 décembre 2026 : l'anglais pèse 38 % des avis Steam du concurrent et la campagne repose sur des wishlists Steam ; lancer sur Steam sans anglais attirerait des avis « pas d'anglais » et des remboursements. Le pari de volume ne tient pas sans lui.

| Marché | Quand | Pourquoi | Moyens |
|---|---|---|---|
| France, Belgique, Suisse romande, Québec, Maghreb | Dès le fake door | Cœur du public et des créateurs | Tout |
| **Anglophones** | **Page Steam et jeu dès l'accès anticipé** | 38 % des avis Steam de Wakfu en anglais | Traduction par agents relue par un natif sous contrat ; créateurs anglophones à la 1.0 |
| Amérique hispanophone (Colombie, Chili, Mexique) et Espagne | Dès le fake door (landing), jeu à l'accès anticipé | ~14 % Colombie, ~4 % Chili et Mexique, ~3 % Espagne dans la population mobile du concurrent | Prix régional, relecture native, créateur ES, **cérémonie du soir rejouée à 20 h (Brasília)** et Joutes de Concession en deux créneaux |
| Brésil | Idem | 2e langue des avis Steam de Wakfu (21 %), ARPU faible | Prix régional, PT-BR relu, créateur PT-BR, Strates impaires en été austral |

Dans le **chemin minimal** (D-C, D-D), seuls FR et EN sont présents à l'accès anticipé ; ES et PT-BR arrivent quand la base payante les finance (seuil indicatif : 1 000 abonnés).

Sources : [taille de marché](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md).

### 9.9 Le compte à rebours d'une Strate (modèle répété tous les 6 mois)

| Quand | Action |
|---|---|
| J−60 (pendant le Ressac B) | Teaser **jouable** : une zone du Ressac B montre des fragments de la civilisation suivante ; aucune date |
| J−45 | **Contenu certifié** : seulement alors, annonce de la **date** ; devlog « Les lois de [civilisation] » : les 2 mutateurs expliqués, tables du Graal publiques, **table de conversion Lest → reliques d'époque publiée** |
| J−30 | Clés de saison comprimée pour les créateurs **et** loterie publique pour le même nombre de joueurs |
| J−14 | Test de charge à 10× ; pronostic de la Capitainerie |
| J−7 | Gel du contenu ; mise à jour de la page Steam ; Drops programmés |
| J0 (jeudi, 20 h Paris) | La mer se retire. Course aux premiers diffusée |
| J+7 à J+49 | Une zone par jeudi à 20 h (Paris), cérémonie rejouée à 20 h (Brasília) ; Rapport de Marée hebdomadaire les 4 premières semaines, puis mensuel |
| J+21 | Seconde vague (Courant porteur, créateur hispanophone ou lusophone) |
| J+49 à J+70 | Remontée ; pronostic de chute de la citadelle, tampon DÉMENTI si nécessaire |
| J+70 | Fin, conversion, bouteilles à la mer ; Étale |

---

## 10. Doctrine de communication sur l'IA

### 10.1 Les règles

1. **Ordre du message** : le jeu (la marée, la cordée), puis l'auteur (une personne qui conçoit, écrit et tranche), puis la méthode (des agents pour construire, des bases générées puis redessinées par le code). Jamais « fait par l'IA », jamais « 100 % », jamais la prouesse technique comme accroche : « 100 % IA » a suscité 19 réactions hostiles sur 34 sous un jeu de 2026 ([acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), §4.5).
2. **Jamais de silence** : Big Walk a reçu plus de 400 avis négatifs pour moins de 0,1 % de code IA non déclaré ([perception IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)). Personne ne doit pouvoir « découvrir » quoi que ce soit.
3. **Aucun texte, aucune voix, aucun son, aucune image brute générés face au joueur ou à la communauté.** Textes du jeu écrits par toi ; traductions préparées par agents puis **relues et signées par des natifs sous contrat**, et déclarées comme telles ; devlogs, notes de patch, réponses Discord et de support écrits ou réécrits **et signés** par toi. La cible se dit « insultée en tant qu'humain » face à un texte d'IA.
4. **Divulgation pièce par pièce** : chaque asset a sa **Fiche de fabrication**, consultable dans l'**encyclopédie** du jeu et sur le site (pas de clic droit omniprésent sur chaque objet : transparence totale, sans rappel permanent).
5. **L'IA mise en avant là où elle sert le joueur** : détection des bots avec appel humain garanti, équilibrage sur des centaines de milliers de combats simulés publiés en notes de patch. Jamais d'IA au guichet du support ou des bannissements.
6. **Le récit assumé** : « Conçu par une personne, construit avec des agents. Les bases visuelles sont générées, puis redessinées par le code. » Formulé comme un choix (une civilisation neuve tous les 6 mois, à un rythme qu'aucun artiste seul ne tient), jamais comme une excuse.

### 10.2 La Fiche de fabrication (exemple)

```
FICHE DE FABRICATION · Monstre « Lamproie-Greffière » (Strate I, la Paraphie)
Base générée      : planche de référence, modèle [nom exact], plan payant fal, 14/02/2028, 6 essais, 1 retenu
Retravail en code : nettoyage, quantification sur la palette « Encre de greffe » (5 teintes + Nacre),
                    vectorisation, découpe en 11 pièces SVG, rig TypeScript (respiration, retard du sceau)
Vérifications     : linter d'art v3 (palette, contraste, silhouette 48 px, daltonisme) : conforme
Commit            : a3f9c1e · paquet strata/strate-01-paraphie v1.0.2
Choix humains     : silhouette, posture, 3 retouches de pièces (bec, sceau, rouleau), animation validée
Signé             : [nom de l'auteur], 21/02/2028
```

Le registre de provenance (`PROVENANCE.md` généré, plus archive des prompts, du modèle, de la date et des CGU du fournisseur à la date d'usage) est aussi la meilleure preuve de l'apport humain si l'on doit défendre des droits ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), §2.2).

### 10.3 La déclaration Steam (brouillon)

> *Pre-generated content* : « Des modèles d'image sous licence commerciale produisent les bases de certains visuels : fonds de décor lointains, matières, et planches de référence redessinées ensuite entièrement en vectoriel. Aucun personnage, aucune créature, aucun élément d'interface ni aucun texte à l'écran n'est une image générée. Tout est mis en palette, encré et animé par du code écrit pour le jeu, et validé par l'auteur. Chaque asset dispose d'une fiche publique de fabrication. Les traductions sont préparées avec des outils d'IA puis relues et signées par des traducteurs natifs. Aucune voix, aucune musique et aucun effet sonore du jeu n'est généré par IA. Le code est écrit avec l'assistance d'agents IA et relu par l'auteur. »
> *Live-generated content* : aucun. Le chat n'est pas traduit automatiquement ; son filtrage utilise un classifieur qui ne produit aucun contenu visible.

### 10.4 Formulations

| Autorisé | Interdit |
|---|---|
| « Conçu par une personne, construit avec des agents » | « Le premier MMO fait par l'IA » |
| « Bases générées, redessinées par le code : voir la Fiche » | « Aucune IA » (faux) ; « un peu d'IA » (minimisation qui sera prise en défaut) |
| « Le simulateur a joué 412 000 combats pour ce patch » | « L'IA a équilibré le jeu » (c'est toi qui signes) |
| « Notre détection repère les bots ; un humain valide chaque bannissement » | « Notre IA bannit les tricheurs » |

### 10.5 Protocole de crise « slop »

1. Sous 24 h, une réponse **écrite par toi** : la Fiche de l'asset incriminé, le timelapse avant/après, ce qui sera corrigé s'il y a lieu.
2. Ne jamais supprimer une critique ; ne jamais répondre par un texte généré.
3. Si l'asset est réellement mauvais : retiré ou refait sous 7 jours, et le linter durci (nouvelle règle publiée).
4. Bilan dans le Rapport de Marée suivant.

---

## 11. Juridique

### 11.1 Chaîne de droits

- **Code** : production sous Commercial Terms Anthropic, ou confirmation écrite que l'abonnement utilisé couvre l'usage commercial (D-A). Archiver les CGU en vigueur à chaque phase.
- **Liste blanche de modèles de génération** (plans payants uniquement, CGU archivées à la date d'usage) :

| Statut | Modèles | Motif |
|---|---|---|
| Autorisés | Nano Banana via fal (plans payants ; conditions Google : 18 ans et plus, services payants pour l'EEE), Z-Image (Apache 2.0, LICENSE complet vérifié), Seedream et FLUX en version à licence commerciale vérifiée, Recraft **payant** (entraînement sur nos assets désactivé), ElevenLabs **payant** (SFX), Stable Audio | Conditions commerciales claires |
| Interdits | **Hunyuan3D** (licence hors UE, Royaume-Uni et Corée du Sud), plans gratuits de Recraft ou Meshy (propriété ou CC BY), **Suno, Udio**, toute voix générée | [risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), §2.3 |
| À vérifier avant usage | PixelLab, Retro Diffusion, TRELLIS.2 (dépendances), tout nouveau modèle | CGU non lues |

- **Les sorties IA pures ne sont probablement pas protégeables** (US Copyright Office 2025 ; même logique en droit européen). La défense d'ÉTIAGE est donc : la **marque**, le **code et le serveur fermés**, la **compilation**, la **retouche humaine documentée** et, en France, la **concurrence déloyale et le parasitisme**.

### 11.2 Propriété intellectuelle et distance avec le concurrent

- **Les mécaniques sont libres** (grille, tour par tour, points d'action, initiative) ; l'expression ne l'est pas (silhouettes, palette, iconographie, UI, noms, lore).
- **Lexique 100 % original** : Strate, Lest, Sel, Nacre, Souffle, Pas, Corne, Treuil, Décrue, Remontée, Étale, Ressac, Marée haute, Repêchés, Passeurs, Haute-Pile, Grande Eau, Calfat, Haleuse, Glaneur, Saumurier. Revue « distance » avant la page Steam : noms, silhouettes, UI et monstres comparés côte à côte par une tierce personne.
- **Contrainte pratique** : les agents de code refusent de recréer un jeu existant précis, même renommé ([perception IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)). Les tickets ne citent jamais un jeu concurrent comme référence.
- **Marque** : « ÉTIAGE » est un mot commun (hydrologie), mais arbitraire pour un jeu vidéo, donc a priori enregistrable. Dépôt INPI (classes 9, 41, et 28 si produits dérivés), puis EUIPO ; extension au Brésil et au Mexique avant la Strate I (protocole de Madrid, coût À VÉRIFIER). **SEO** : « étiage » renvoie à l'hydrologie ; viser « étiage jeu », « Étiage MMO », un domaine distinctif et le logo.

### 11.3 CGU, CGV, EULA : ce qu'elles doivent contenir

- **Compte** : 16 ans minimum (cohérent avec le public PEGI 16), un humain = un client, multi-compte en combat interdit, échanges contre de l'argent réel interdits.
- **Abonnement** :
  - **résiliation « en trois clics »** obligatoire en France pour les contrats souscrits en ligne (À VÉRIFIER avec l'avocat : périmètre et modalités) ;
  - information de reconduction pour l'abonnement annuel (logique de la loi Chatel, À VÉRIFIER) ;
  - **droit de rétractation** de 14 jours : perdu seulement avec consentement exprès à l'exécution immédiate **et** renonciation reconnue, donc une case à cocher au paiement ;
  - Garantie de marée décrite contractuellement ;
  - prix TTC en euros, prix régionaux affichés selon le pays de facturation.
- **Modération** (DSA art. 14) : règles, outils automatisés utilisés, traitement des réclamations, voies de recours.
- **Fin de vie** (Stop Killing Games) : durée minimale d'exploitation annoncée (proposition : 24 mois après la 1.0) et **engagement de publier un serveur auto-hébergeable** à l'arrêt, qui lève alors l'interdiction des serveurs privés. C'est aussi un argument de confiance.
- **Licence créateurs** : droit de diffuser et de monétiser des vidéos du jeu.

### 11.4 RGPD

- **Bases légales** : contrat (compte, jeu, achats) ; intérêt légitime (anti-bot, télémétrie de sécurité, empreinte d'appareil minimale), avec test de mise en balance écrit ; consentement (analytics non essentiels, e-mails marketing, cookies du site).
- **Conservation** : chat 30 à 90 jours (plus long en cas de signalement), télémétrie brute 90 jours, agrégats anonymisés au-delà, journaux économiques pendant la durée du compte.
- **Transferts hors UE** : filtrage du chat via une API américaine, donc DPF ou clauses contractuelles types à vérifier et mentionner ; DPA signés avec l'hébergeur, le MoR et les fournisseurs IA qui traitent des données de joueurs.
- **AIPD** probablement requise (surveillance comportementale à grande échelle) : à rédiger avant l'accès anticipé.
- **Droits** : export des données et suppression du compte en libre-service.
- **Violation de données** : procédure de notification à la CNIL sous 72 h, testée.

### 11.5 DSA (micro-entreprise : obligations allégées mais réelles)

Points de contact publiés (autorités et utilisateurs, pas uniquement un bot) ; formulaire de signalement en jeu et sur le web avec accusé de réception (art. 16) ; **exposé des motifs pour chaque sanction** (art. 17), qui mentionne l'usage de moyens automatisés ; procédure de signalement aux autorités des infractions graves (art. 18, À VÉRIFIER). Exemptions : section « plateformes en ligne » (art. 19) et rapport de transparence (art. 15(2)). Le Rapport de Marée publie volontairement plus que l'obligation.

### 11.6 PEGI 16, âge et mineurs

- **Positionnement 16+** : humour plus libre, thèmes sombres (bouchers saints, noyades, saumure de cadavres), **sans** contenu sexuel, sans hasard payant (le hasard payant imposerait de toute façon PEGI 16 au minimum en 2026).
- **Steam** : questionnaire de contenu et porte d'âge. **Mobile** : classification IARC (PEGI 16 visé).
- **Mineurs de 16 et 17 ans** : messages privés d'inconnus désactivés par défaut, chat filtré, signalement en un clic, aucun achat sans moyen de paiement du titulaire. Le consentement RGPD est possible seul dès 15 ans en France.
- **Brésil** : loot boxes interdites aux mineurs depuis le 17 mars 2026 (nous n'en avons pas) ; applicabilité de la loi 15.211 à un jeu distribué via Steam sans entité brésilienne : question pour l'avocat ; classification indicative brésilienne à vérifier.

### 11.7 Consommation et monétisation

Aucun mécanisme aléatoire payant ; prix en euros ; aucun paquet à reliquat ; aucun minuteur ; promotions affichées par rapport au prix le plus bas des 30 derniers jours (par prudence). Concevoir dès maintenant comme si le **Digital Fairness Act** (proposé le 11 novembre 2026) s'appliquait. Aucune monnaie premium, donc aucune exposition JONUM.

### 11.8 Questions à l'avocat (consultation de 300 à 800 €)

Les 16 questions de l'étude ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), section dédiée), plus quatre propres à ÉTIAGE :
1. La **Garantie de marée** (prolongation gratuite conditionnée à la date de souscription) pose-t-elle un problème d'égalité de traitement ou d'information précontractuelle ?
2. La **conversion Sel → Nacre à taux plafonné** et la remise à zéro du Lest doivent-elles figurer dans les CGU comme caractéristiques essentielles du service ?
3. Les **prix régionaux** par pays de facturation sont-ils compatibles avec le règlement européen sur le géoblocage pour les joueurs de l'UE (Espagne au prix euro) ?
4. Les **Fiches de fabrication** publiques peuvent-elles être retournées contre nous comme aveu d'absence de droit d'auteur sur les bases ?

### 11.9 Checklist J-90 (avant l'accès anticipé, échéance : vendredi 10 décembre 2027)

La checklist complète de l'étude s'applique ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), « Checklist conformité à J-90 »), avec ces ajouts :
- [ ] Liste blanche des modèles figée, CGU archivées, registre de provenance à 100 %.
- [ ] Fiches de fabrication publiées pour 100 % des assets du MVP.
- [ ] Résiliation en trois clics testée sur le web et documentée pour Steam.
- [ ] Garantie de marée décrite dans les CGV et affichée au paiement.
- [ ] Engagement de fin de vie publié.
- [ ] Charte « Ce qui ne sera jamais vendu » publiée.
- [ ] Gabarits d'exposé des motifs en FR, ES et PT-BR.

---

## 12. Live-ops à une personne

### 12.1 La semaine type et le budget horaire de l'auteur

| Jour | Matin | Après-midi | Soir |
|---|---|---|---|
| Lundi | Rapport nocturne ; bilan économique | Production (Strate ou Ressac suivant) | — |
| Mardi | **Fenêtre de déploiement 10 h** (Paris) : patch, canari, surveillance | Notes de patch (gabarits, réécrites et signées par toi) | — |
| Mercredi | **Support et appels** : file de cas, sanctions de la vague, réponses signées | Production | — |
| Jeudi | Vérification du paquet de la semaine | Production | **20 h : découverte de zone** (en Strate) ou événement de Ressac ; présence sur Discord 1 h |
| Vendredi | Rapport de Marée (mensuel), devlog (mensuel), revue économique | Production | — |
| Samedi, dimanche | **Repos.** Astreinte automatisée seulement (§12.4) | | |

**Budget horaire hebdomadaire, poste par poste (porte de G0 : la somme doit tenir sous 45 h)**

| Poste | Avant l'accès anticipé | En exploitation (moyenne du cycle) |
|---|---:|---:|
| Revue de code et de « feel » (agents) | 12 h | 8 h |
| Revue d'art (planches, linter, rigs) | 4 h | 2 h |
| Écriture (30 000 mots pour l'accès anticipé ≈ 2 000 h-mots/semaine sur 15 semaines ; ~6 000 mots par Strate) | 6 h | 3 h |
| Conception (bibles de Strate et de Ressac, salles, mutateurs) | 6 h | 7 h |
| Jeu et playtest personnel | 3 h | 3 h |
| Communauté (Discord, posts, devlog mensuel ≈ 6 h par mois) | 4 h | 5 h |
| Support, modération FR, sanctions, appels | 1 h | 6 h |
| Live-ops (déploiements, incidents, événements) | 1 h | 6 h |
| Pilotage, juridique, budget, administration | 3 h | 3 h |
| Musique (voie A seulement, phase 1) | 3 h | 1 h |
| **Total** | **43 h** | **44 h** |

Ce qui **sort du plan** pour tenir ce budget (révision du 4 décembre 2026) : devlog mensuel au lieu de bimensuel ; pas de barks au MVP ; Rapport de Marée mensuel (hebdomadaire seulement les 4 premières semaines d'une Strate) ; Gazette de la Pile supprimée au lancement ; modération ES et PT-BR **à l'acte** dès l'accès anticipé ; la composition musicale passe à la voie B si la voie A dépasse 3 h par semaine. Au-delà de 15 h de support et live-ops pendant 3 semaines consécutives, le palier de renfort (§12.5) est déclenché, quel que soit le nombre d'abonnés.

### 12.2 Le cycle de 26 semaines

| Période | Semaines | Live-ops | Production |
|---|---|---|---|
| Strate (Décrue + Remontée) | 10 | **Fort** : découvertes, Seconde vague, Concessions, pronostics, bots qui reviennent | Faible : correctifs, équilibrage |
| Étale | 2 | Moyen : festival, conversion, bouteilles à la mer, Banc de la Pile | Bilan de Strate, publication de la citadelle comme région permanente |
| Ressac A | 4 | Moyen : zone d'Écho rouverte, mutateur inédit, ligue de Joutes | Strate suivante (conception) |
| Marée haute | 6 | Faible : ligue de Joutes, Échos, événements de Compagnie | **Forte** : Strate suivante, monde permanent ; **2 semaines de congés** |
| Ressac B | 4 | Moyen : teaser jouable de la Strate suivante | Certification de la Strate suivante (J−45 tombe pendant le Ressac B) |

La production d'une Strate dispose donc de 16 semaines (dont ~6 semaines de ton temps), et celle d'un Ressac de ~1 semaine de ton temps, produite pendant la Strate précédente ou la Marée haute.


### 12.3 Ce qui est automatisé, ce qui ne l'est jamais

| Automatisé (agents et scripts) | Jamais automatisé (toi) |
|---|---|
| Détection des bots, classement des cas, preuves résumées | Sanctions définitives, réponses aux appels |
| Bilan économique quotidien, gels conservatoires | Décision de rollback, compensation des joueurs |
| Simulations, propositions de patch de données | Signature du patch |
| Brouillons de notes de patch et du Rapport de Marée | Texte publié |
| Tri des tickets de support, FAQ écrites par toi proposées au joueur | Toute réponse personnalisée |
| Filtrage du chat (premier niveau), file de signalements | Décisions de modération contestées |
| Sauvegardes, restauration testée, surveillance, alertes | Communication de crise |
| Calcul du pronostic de la Capitainerie | Le tampon DÉMENTI et sa formulation |
| Traductions des gabarits (relues par des natifs avant usage) | Textes nouveaux face aux joueurs |

### 12.4 Astreinte, incidents, kill switches

- **Alertes à deux niveaux** : *page* (réveil) seulement pour serveur indisponible, violation d'invariant économique, paiement en échec massif ; le reste attend le matin.
- **Réponse automatique** : une violation d'invariant ferme l'HDV et les échanges (kill switch), affiche un message préécrit par toi, et te réveille.
- **Runbooks** écrits avant l'accès anticipé, testés une fois par trimestre : serveur tombé, restauration, DDoS, duplication, fuite de données, fraude au paiement, Strate qui casse au jour 1.
- **Maintenance planifiée** : jamais un jeudi de Strate, jamais un week-end.
- **Fenêtres sans déploiement** : J−7 → J+2 de chaque Strate, sauf correctif critique.

### 12.5 Support et modération en quatre langues

- **Canaux** : formulaire en jeu et sur le site (classé par agent), Discord pour la communauté, jamais de support par MP.
- **Délais publiés** : première réponse humaine < 48 h ; revue d'une suspension < 24 h ; appel < 7 jours.
- **Langues** : FR par toi ; EN par toi avec gabarits ; **ES et PT-BR dès l'accès anticipé par des relecteurs-modérateurs natifs payés à l'acte** (budget fixe ~300 €/mois inclus dans les coûts fixes, §8.2 : revue des signalements DSA, exposés des motifs, notes de patch en gabarits), puis par des **modérateurs payés à temps partiel** dès **3 000 abonnés** (~1 700 €/mois), un second palier à 8 000 et un troisième à 15 000 (§7.1). C'est une entorse assumée au « solo » : personne ne modère seul quatre langues.
- **Volume de texte récurrent réduit** : notes de patch en gabarits, Rapport de Marée mensuel, annonces courtes ; seuls les textes nouveaux passent en relecture native.
- **Modérateurs bénévoles** : uniquement sur Discord, sans pouvoir de sanction en jeu, avec un code de conduite et une rotation ; titre honorifique, aucune récompense en jeu (pour éviter le copinage).

### 12.6 Protéger le solo : santé, congés, bus factor

- **Coffre de continuité** : accès (hébergeur, registrar, MoR, Steam, dépôt, sauvegardes) chiffrés chez un notaire ou une personne de confiance, avec procédure d'urgence écrite.
- **Mode autonome** : le jeu doit tourner 14 jours sans intervention (aucune tâche manuelle quotidienne obligatoire). Testé pendant chaque congé.
- **Fin de vie** : le serveur auto-hébergeable est maintenu buildable en CI dès l'accès anticipé, pour que l'engagement public soit réel.
- **Règle personnelle** : pas de communication publique après 22 h ni sous le coup de la colère ; une crise attend le brouillon du lendemain matin.

---

## 13. KPIs et garde-fous chiffrés

Chaque indicateur a un seuil vert, un seuil rouge et une action. **Décote des cohortes de test** (révision) : les cohortes Discord et Steam Playtest sont auto-sélectionnées et plus engagées que le public de l'accès anticipé ; on applique **×0,6** à leur J7 et à leur J30 avant de les comparer aux seuils. Les seuils de simulation (saison simulée, densité de bots) sont des **garde-fous techniques**, jamais des preuves de plaisir. Les seuils de rétention viennent de l'étude ([rétention](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)) : il n'existe aucune donnée J1/J7/J30 publique de MMO PC, donc nos seuils sont des cibles à recaler sur nos propres cohortes.

### 13.1 Acquisition et onboarding

| KPI | Vert | Rouge | Action si rouge |
|---|---|---|---|
| Lien → premier combat | < 90 s | > 3 min | Priorité absolue du sprint suivant |
| Fin de la première Plongée (nouveaux comptes) | ≥ 70 % | < 50 % | Analyse des abandons salle par salle |
| Conversion landing → e-mail | ≥ 10 % | < 5 % | Retravailler accroche et visuels |
| Plongée du jour : joueurs qui reviennent sur 2 graines | ≥ 25 % | < 12 % | Revoir la durée et la difficulté |
| Wishlists (G1 / G2 / G3) | 10 k / 25 k / 40 k | < 50 % de la cible | Retarder la phase suivante plutôt que lancer à vide |

### 13.2 Rétention et social

| KPI | Vert | Rouge | Action |
|---|---|---|---|
| Cohorte gratuite J1 / J7 / J30 | 35-40 % / 15-20 % / 7-10 % | < 25 % / < 10 % / < 5 % | Revue des 10 murs de décrochage de l'étude |
| Cohorte payante J30 / J90 | ≥ 25-30 % / ≥ 15 % | < 18 % / < 10 % | Entretiens avec les partants, cause n° 1 corrigée |
| Survie M2/M1 (DAU moyen) | ≥ 60 % | < 45 % | Porte GS2 (§5.7) : décide la cadence |
| Attente médiane à la Corne | ≤ 60 s | > 3 min | Plus de Repêchés proposés, élargir la Corne aux langues voisines |
| Part des Plongées en cordée humaine | ≥ 35 % | < 20 % | Revoir les bonus par humain et les reliques de cordée |
| Planification moyenne par tour | < 20 s | > 30 s | Simplifier les télégraphes, réduire le kit |
| Joueurs dans une guilde (J30) | ≥ 40 % | < 20 % | Outils de guilde, événements de guilde |

### 13.3 Strate

| KPI | Vert | Rouge | Action |
|---|---|---|---|
| Participation (part des MAU qui plongent la 1re semaine) | ≥ 50 % | < 30 % | Revoir l'annonce et l'accès gratuit |
| Abonnés partis revenus | ≥ 25 % | < 10 % | Revoir le compte à rebours, offre de retour |
| Densité par zone active en Remontée | ≥ 8 joueurs | < 4 | Accélérer la Remontée (paramètre) |
| Semaine de chute de la citadelle | 8 à 10 | Avant 7 ou jamais | Pronostic et DÉMENTI ; réglage pour la suivante |
| Hausse du churn à la fin de Strate | ≤ 10 points | > 20 points | Allonger les Ressacs, enrichir la Marée haute |
| Sessions consommées par Strate | ≤ 400 | > 500 | Cadence réduite, plus de réutilisation |
| Part de « punitif » dans le sondage de Remontée | ≤ 25 % | > 40 % | Revoir les compensations des zones noyées |

### 13.4 Combat et équilibrage

Taux de victoire par classe en PvP normalisé de 45 à 55 %, aucun matchup hors de 35-65 % ; aucune classe plus de 25 % plus lente que la médiane en PvE ; aucun sort au-delà de 40 % des dégâts de sa classe ; ≥ 3 builds par classe à moins de 2 % du meilleur ; durée des combats de farm de 2 à 4 min, des boss de 10 à 15 min, de la citadelle ≤ 45 min ([capacité](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), §4.3).

### 13.5 Économie et anti-bot

| KPI | Vert | Rouge | Action |
|---|---|---|---|
| Ratio puits / robinets du Sel | 0,90 à 1,00 | < 0,80 ou > 1,10 | Patch de données (taxes, rendements) |
| Indice des prix du Sel (panier de 20 ressources) | ±10 % par semaine | ±25 % | Enquête ; ordres PNJ |
| Violations d'invariant | 0 | ≥ 1 | Kill switch automatique |
| Bots de test détectés / faux positifs | > 90 % / < 1 % | < 75 % / > 3 % | Recalibrer avant toute vague |
| Appels acceptés | < 10 % | > 20 % | Suspendre les vagues, revoir les détecteurs |
| Délai de revue d'une suspension | < 24 h | > 72 h | Déclencher le renfort |

### 13.6 Business

| KPI | Vert | Rouge | Action |
|---|---|---|---|
| Conversion Gratuit → Abonnement à J60 | ≥ 5 % | < 3,5 % | Plan B Billet de Strate (§6.6) |
| Churn des abonnés (hors Étale) | ≤ 15 % | > 25 % | Entretiens, contenu de Marée haute |
| Abonnés | ≥ 1 340 (vie du dev couverte) | < 370 (coûts non couverts) | Réduction des coûts, décision franche |
| Remboursements et rétrofacturations | < 3 % | > 5 % | Revoir le tunnel de paiement, fraude |
| Avis Steam | ≥ 80 % | < 70 % | Lire les 50 derniers avis négatifs, corriger la cause n° 1 |
| Trésorerie | ≥ 6 mois de coûts | < 3 mois | Gel des dépenses non vitales |

### 13.7 Technique et perception IA

| KPI | Vert | Rouge |
|---|---|---|
| p95 des reducers | < 100 ms | > 250 ms |
| Sessions sans plantage | ≥ 99,5 % | < 98 % |
| Restauration chronométrée | < 1 h | > 4 h |
| Disponibilité mensuelle | ≥ 99,5 % | < 98 % |
| Plafond Claude consommé avant le jeudi | < 70 % | > 95 % |
| Part de « slop » ou « IA » dans les avis négatifs | < 10 % | > 25 % (protocole §10.5) |

---

## 14. Registre des risques

Probabilité (P) et impact (I) de 1 à 5 ; score = P × I.

| # | Risque | P | I | Score | Signal d'alerte | Parade |
|---|---|---|---|---|---|---|
| R1 | **Audience insuffisante** : aucune marque préexistante ; le pari exige ≥ 90 000 préinscrits et 150 000 wishlists à G3 | 4 | 5 | **20** | < 1 500 e-mails au fake door ; < 25 000 wishlists à G2 | Plongée solo publique comme moteur permanent ; 18 mois de construction d'audience ; anglais dès l'accès anticipé ; créateurs déçus du concurrent ; Strate 0 au jour 1 ; **branches d'échec chiffrées à chaque porte** (pivot vers un achat unique du monde permanent, lancement réduit FR + EN, ou arrêt ; §5.2 à §5.5) |
| R2 | **Chaîne de droits du code** (Consumer Terms EEE d'Anthropic) | 3 | 5 | **15** | Pas de réponse écrite d'Anthropic | D-A en semaine 1 ; spikes jetables avant décision ; bascule Commercial Terms budgétée |
| R3 | **Modèle « gratuit + abonnement » sous-performant** (le plus faible des simulations de l'étude ; central ascendant ~1 100 à 1 450 abonnés) | 3 | 5 | **15** | Conversion < 3,5 % à J60 ; churn > 25 % | Plan B Billet de Strate ; offre gratuite ajustable (jamais retirer un acquis) ; fake door qui mesure l'intention de payer ; pause automatique et Ressacs contre le churn hors Strate |
| R4 | **Perception « slop » de la DA hybride** | 3 | 4 | **12** | > 20 % de « slop » au spike S2 ; avis négatifs qui citent l'IA | Shader unifié, linter, Fiches publiques, timelapses ; repli sur la voie code pour les personnages |
| R5 | **Cadence de Strate intenable** (tapis roulant) | 3 | 4 | **12** | > 400 sessions pour la Strate 0 ou la Strate I ; Ressac qui déborde | Au plus 1 mutateur moteur par Strate ; classes découplées ; Échos figés ; coût mesuré sur la Strate 0 ; aucune date publique avant certification ; Ressac B qui absorbe |
| R6 | **« Wipe » perçu** | 2 | 4 | 8 | Le mot « wipe » dans > 10 % des retours de saison comprimée | Plus rien n'est détruit ; chaque pièce de Lest devient une relique d'époque (puissance horizontale permanente) ; Sel permanent ; écran de fin qui montre d'abord ce qui reste |
| R7 | **Bots, RMT, duplication** | 4 | 3 | **12** | Indice des prix ±25 % ; violation d'invariant | §4 complet ; économie de Strate bornée ; kill switches ; Rapport de Marée |
| R8 | **Licence SpacetimeDB ou limites techniques** | 3 | 3 | 9 | Réponse floue ; p95 > 100 ms à 2 000 bots | Règles en TS pur ; plan B Colyseus maintenu compilable ; tests de contrat communs |
| R9 | **Plafond Claude insuffisant** | 3 | 3 | 9 | < 2,5 agents × 35 h par semaine | Crédits d'usage budgétés ; Haiku pour les sous-agents ; découpage plus fin ; calendrier qui glisse plutôt que qualité qui baisse |
| R10 | **Épuisement du solo, bus factor** | 3 | 5 | **15** | > 15 h de live-ops 3 semaines de suite ; congé annulé | Semaine type, mode autonome 14 jours, renforts payés à 3 000 abonnés, coffre de continuité |
| R11 | **DDoS** au lancement, au jour de Strate ou après une vague de bannissements | 4 | 3 | **12** | — | Anti-DDoS Hetzner, proxy WebSocket, IP masquée, site séparé, file d'attente gracieuse |
| R12 | **Remontée vécue comme punitive** | 3 | 3 | 9 | > 40 % de « punitif » au sondage | Les zones noyées deviennent des Échos ; contributions cumulables ; seule la course classée est datée |
| R13 | **Repêchés mal calibrés** (trop forts, la cordée meurt ; trop faibles, le solo part) | 3 | 3 | 9 | Part de cordée humaine < 20 % ou abandon solo élevé | Oracle `gambits` ; bonus par humain réglables en données ; spike S3 |
| R14 | **Coûts hors Claude sous-estimés** (relecture native, musique, modération, crédits d'API) | 4 | 3 | 12 | Devis > 1,5× l'estimation ; Anthropic exige des Commercial Terms | Trois budgets bornes comprises (§8.1) ; chemin minimal et sacrifices listés ; décision D-C avant G0 |
| R23 | **Course au clic et latence** en cordée d'inconnus | 2 | 4 | 8 | > 20 % de « j'attends les autres » ; écart Europe / Amérique latine > 10 points en S3 | Plan puis résolution groupée (file d'engagement, verrou d'équipe) ; Plongée tranquille par défaut ; aucun mutateur d'ordre |
| R24 | **Collision de noms avec l'IP du concurrent** (classes, sorts, invocations) | 2 | 4 | 8 | Un nom retrouvé dans une encyclopédie du concurrent | « Harponneuse » déjà renommée ; revue de distance étendue aux sorts et invocations en semaine 1 ; linter de noms en CI |
| R25 | **Coût serveur de l'IA** (monstres, Repêchés, reprise) | 2 | 3 | 6 | p95 > 100 ms en T4 avec workers | IA hors de la base dans des workers ; heuristique de fin en temps constant ; pronostic hors ligne |
| R26 | **Overlay Steam instable dans Electron** (45 à 70 % du revenu) | 3 | 3 | 9 | Échec de T9 sur Windows, Linux ou Steam Deck | Spike T9 étendu à MicroTxn ; repli Tauri ou natif léger ; durées fixes |
| R27 | **Épuisement par la charge de texte et de communauté** | 3 | 4 | 12 | Budget horaire > 45 h trois semaines de suite | Budget horaire poste par poste (§12.1) ; devlog mensuel ; gabarits ; relecture native à l'acte |
| R15 | **Règles Steam sur les paiements** (abonnement web non utilisable dans la version Steam ; abonnements récurrents non pris en charge) | 3 | 3 | 9 | Réponse de Valve | Hypothèse prudente dans les projections (45 % Steam) ; durées fixes sur Steam |
| R16 | **Garantie de marée qui cannibalise le revenu** | 2 | 2 | 4 | > 15 % des souscriptions en semaines 8-10 | Garantie bornée à la fin de l'Étale ; mesure dès la Strate I |
| R17 | **Parasitisme ou confusion avec le concurrent** ; marque ÉTIAGE indisponible | 2 | 4 | 8 | Opposition à la marque ; mise en demeure | Recherche d'antériorité en semaine 1 ; revue de distance ; zéro mention du concurrent |
| R18 | **Clonage vibe-codé** de la Plongée du jour ou du concept | 3 | 2 | 6 | Clone publié sur Steam ou itch | Logique côté serveur, replays validés ; communauté et cadence (un clone n'a pas la Strate suivante) ; marque déposée |
| R19 | **Changement de conditions ou disparition d'un modèle de génération** | 3 | 2 | 6 | CGU modifiées, endpoint retiré | Archives des CGU, bases conservées, pipeline qui accepte plusieurs modèles, le code fait la cohérence |
| R20 | **Incident de modération grave** (harcèlement, mineur) | 2 | 5 | 10 | Signalement grave | 16 ans minimum, MP d'inconnus désactivés pour les 16-17 ans, signalement en un clic, procédure art. 18 |
| R21 | **Fournisseur défaillant** (hébergeur racheté, compte suspendu) | 2 | 4 | 8 | Annonce du fournisseur | Redéploiement sur machine nue < 1 jour, sauvegardes chez un second fournisseur |
| R22 | **Aides CNC inaccessibles** (critères, IA) | 3 | 1 | 3 | Refus | Aucun plan de financement n'en dépend |

**Les quatre risques à score ≥ 15** (R1, R2, R3, R10) se traitent **avant G0** ou par des portes chiffrées, jamais « en cours de route ».

---

## 15. Ce à quoi on ne pense pas (et qu'il faut avoir prévu)

1. **Les changements d'heure** : l'Europe change d'heure, le Brésil et le Mexique ne le font plus. La découverte du jeudi 20 h (Paris) glisse d'une heure pour l'Amérique latine deux fois par an. Publier les heures locales à chaque Strate.
2. **Les replays survivent aux patchs** : sans versions archivées des règles, le Musée des fossiles casse à chaque équilibrage (§1.4).
3. **Les entiers 64 bits pour la monnaie** : un plafond 32 bits a fait perdre de la monnaie à des joueurs du concurrent lors d'une fusion de serveurs.
4. **La conversion de fin de Strate est un pic de charge et un risque économique** : la faire en tâche différée, idempotente, journalisée, avec un bilan publié avant l'ouverture de l'Étale.
5. **La résiliation en trois clics et le droit de rétractation** au paiement (§11.3).
6. **Le décalage des versements** Steam et Paddle : 1 à 2 mois de trésorerie en plus au lancement.
7. **Le temps d'écriture des textes** : la doctrine « aucun texte généré » fait de toi l'auteur de ~30 000 mots pour le MVP et de ~6 000 par Strate. C'est 4 à 8 semaines de ton temps : à planifier comme une tâche de production à part entière, pas « en plus ».
8. **La traduction est une tâche d'agent relue par un humain payé** : les agents préparent, des natifs sous contrat relisent, corrigent et signent ; la déclaration Steam le dit. Aucune rémunération en monnaie de jeu pour ce travail (risque de requalification).
9. **Le chat multilingue n'est pas un chat traduit** : salons par langue, phrases prédéfinies traduites et relues, pings sans langue. Aucune traduction automatique du chat au lancement ; si elle est ajoutée un jour (sondage), elle est étiquetée, désactivée par défaut, et la déclaration Steam est mise à jour avant.
10. **Plusieurs onglets de navigateur** : « un humain = un client » doit aussi détecter deux onglets connectés au même compte ou à deux comptes depuis le même navigateur.
11. **Les bloqueurs de publicité bloquent la télémétrie** : la télémétrie anti-bot passe par le même canal WebSocket que le jeu, pas par un domaine tiers.
12. **Safari et WebGL** : le déterminisme et le shader d'eau sont testés sur WebKit en CI.
13. **Le poids des fonds peints** : la quantification sur une palette de 8 couleurs divise le poids des images ; c'est aussi un argument de performance, pas seulement de style.
14. **La Garantie de marée doit être lisible au paiement** sinon elle génère des tickets (« pourquoi n'ai-je pas été prélevé ? »).
15. **Steam Next Fest ne se joue qu'une fois** : ne pas griller la cartouche avec une démo pas prête.
16. **Un Playtest Steam ne peut pas être payant**, et au-delà de ~50 000 clés c'est une bêta ouverte.
17. **La musique et Content ID** : une musique d'origine douteuse peut faire démonétiser les vidéos des créateurs ; d'où la licence claire et la licence publique de diffusion.
18. **Le site et la Plongée du jour ne doivent pas partager l'infrastructure du jeu** (DDoS, coûts).
19. **La SASU avant le premier euro encaissé**, pas après le dépassement du plafond micro.
20. **Le premier découvreur nomme une combinaison pour tout le serveur** (Grimoire) : ces noms sont du texte de joueur visible par tous, donc filtrés, modérés et révocables.
21. **Les bouteilles à la mer** sont du contenu de joueur relu avant publication : prévoir le temps de modération dans l'Étale.
22. **Les données de télémétrie anti-bot sont des données personnelles** : AIPD, durées de conservation, information des joueurs.
23. **Les congés du solo** doivent être planifiés dans le cycle de 26 semaines, sinon ils n'arrivent jamais.

---

## 16. Sources de l'étude mobilisées

- Synthèses : [faisabilité solo + IA](../../etude/00-synthese/faisabilite-solo-ia.md), [secrets du succès](../../etude/00-synthese/SECRETS-DU-SUCCES.md), [voix des joueurs consolidée](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md).
- Technique : [moteur et architecture pour agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md), [capacité de production et validation de la stack](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), [faisabilité d'un MMO solo](../../etude/05-tech-ia/faisabilite-mmo-solo.md), [génération d'assets IA 2026](../../etude/05-tech-ia/generation-assets-ia-2026.md), [art par le code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md).
- Business : [unit economics et financement](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) et son [tableur](../../etude/06-complements/unit-economics-modele-pl.xlsx), [taille de marché](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md), [business et monétisation 2016-2026](../../etude/04-tendances/business-monetisation-2016-2026.md).
- Économie et anti-bot : [faucets, sinks et RMT](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md), [synthèse JV.com](../../etude/09-jvc-x/SYNTHESE-JVC.md).
- Lancement et perception : [acquisition, lancement et perception de l'IA](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [culture, viralité, communauté](../../etude/04-tendances/culture-viralite-communaute.md), [l'IA dans le jeu vidéo : perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md).
- Rétention et social : [rétention, progression, onboarding](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md), [architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md), [combat tactique multijoueur](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md).
- Juridique : [risques juridiques, IP, IA, régulation](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md).
- Proposition : [sélection des trois propositions](../SELECTION.md), [concept candidat c5](../concepts-candidats/c5.md).
