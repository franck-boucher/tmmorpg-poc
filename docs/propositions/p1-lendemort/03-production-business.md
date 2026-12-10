# LENDEMORT : production, technique et business

> **Sous-titre public** : « MMO tactique au tour par tour, coopératif, monde partagé ».
> **Promesse** : « Ici, personne ne joue seul, même quand ses amis dorment. »
> **Voie de DA** : art par le code (théâtre de papier et d'ombres), zéro image générée en jeu et dans le marketing ; 12 images d'exploration de la conception divulguées (§10.2).
> **Date** : 4 décembre 2026. **Statut** : proposition recommandée (P1), document de production et de business.
> **Conventions** : **[FAIT]** = sourcé dans l'étude ; **[CALCUL]** = calcul fait pour ce document, hypothèses visibles ; **[ESTIMATION]** = ordre de grandeur argumenté ; **[HYPOTHÈSE]** = à valider par un spike ou un test ; **[À VÉRIFIER]** = information non confirmée à contrôler avant décision.
> Tous les liens sont relatifs à ce dossier (`docs/propositions/p1-lendemort/`).

---

## 0. Résumé exécutif (une page)

> **Révision éditoriale du 4 décembre 2026.** Ce document **fait foi pour les budgets, le calendrier et les projections** ; le [01](01-game-design.md) fait foi pour les chiffres de jeu. Changements principaux après la revue critique : projections refaites **dans l'unité de l'étude** (payants actifs et Contrats cumulés séparés), MVP d'alpha coupé à **une boucle** en français, contenu de l'accès anticipé doublé et EA décalé à **septembre 2028**, contrat Anthropic en **porte bloquante S0** avec deux budgets, **tableau du temps humain** sommé et plafonné, SLA tenables par une personne, une seule version des faits sur l'IA (images d'exploration et musique), **encadré des écarts au cadrage** à faire valider par l'utilisateur (§8.4).

| # | Décision | Chiffre clé | Appui |
|---|---|---|---|
| 1 | **Une seule librairie de règles TypeScript pure et déterministe** (`packages/rules`) sert au serveur, au client, aux Ombres, au simulateur, aux Clips jouables, aux bots de charge et à l'anti-triche. | 1 moteur, 7 usages | [moteur-et-architecture-agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md) |
| 2 | **Client PixiJS v8 + UI DOM « tactile d'abord »**, web d'abord, Electron pour Steam, portage tablette visé à la 1.0. | < 15 Mo, jouable < 5 s, 60 FPS sur GPU intégré | idem |
| 3 | **SpacetimeDB sous condition écrite de licence**, plan B Colyseus + Postgres prêt en 4 semaines, combats séparables de l'économie. | Décision au 26 février 2027 | [capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) |
| 4 | **MVP d'alpha = une boucle** (phase de cordée + Ombres/Régie, Faubourgs, 4 classes, Halles minimales, FR). Le contenu de l'accès anticipé est produit ensuite. | MVP 2 200 à 3 100 sessions (×2 d'incertitude), contenu EA 2 500 à 3 500 | §3.6 |
| 5 | **Contrat** une fois par humain : **14,99 € en accès anticipé, 19,99 € à la 1.0**, porte gratuite permanente (niveaux 1-15), Pass de bande, tout l'arc inclus. Cercle des Mécènes cosmétique facultatif. | Central (aligné sur l'étude) : **~2 000 payants actifs à EA+12, ~3 300 à EA+36** ; ~13 900 Contrats cumulés | §7 |
| 6 | **Le levier n°1 reste le plancher d'acquisition mensuel.** Le central de l'étude exige **~2 600 comptes créés par mois** à vie, sans publicité payante prouvée. | ±35 à 75 k€ sur 36 mois selon le plancher | §7.4 |
| 7 | **Accès anticipé en septembre 2028** (fenêtre cible, après le Next Fest de juin 2028), 1.0 en septembre 2029. Chaque phase a une porte go/no-go chiffrée. | 6 portes (S0, G0 à G5) | §5 |
| 8 | **Budget** (si Anthropic confirme l'usage commercial sous Ultra) : ~26 k€ avant lancement hors salaire, ~68 k€ avec 2 000 €/mois pour vivre. **Sinon** (API sous Commercial Terms) : **+~55 k€** avant lancement. | Écart au cadrage à arbitrer par l'utilisateur | §8 |
| 9 | **Porte bloquante S0, avant le code de production** : réponse écrite d'Anthropic sur l'usage commercial de Claude Code sous Max/Ultra, au plus tard le 31 janvier 2027. | Deux budgets complets | §3.7 |
| 10 | **Temps humain plafonné à 45 h/semaine**, tableau sommé par phase ; live-ops et support **~9 h/semaine** en régime ; SLA en heures ouvrées. | Message humain de crise < 12 h, gel < 48 h | §3.6, §12 |

**La phrase à retenir.** Le jeu est un pari de design (phase de cordée, Ombres et Régie, Clip jouable), mais son exploitation est volontairement ennuyeuse : un moteur, un serveur, un monde, un prix, aucune monnaie premium, aucun hasard payant, et des chiffres publiés. **Lecture honnête du business** : le scénario central de l'étude fait vivre le jeu (+1 300 €/mois en régime) mais **ne paie pas un salaire** ; l'ambition du cadrage (12 000 à 20 000 payants actifs) correspond au scénario optimiste, à environ 10 % de probabilité. Le dossier l'assume comme un pari, avec une règle d'arrêt (§7.5).

---

## 1. Stack technique

### 1.1 Principes (dans l'ordre de priorité)

1. **Tout est texte et tout est vérifiable sans écran.** Les agents écrivent, testent et vérifient seuls. Le critère de choix d'un outil est la capacité d'un agent à le piloter, pas la puissance graphique ([moteur-et-architecture-agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md)) **[FAIT]**.
2. **Le tour par tour rend le netcode simple** : intention → validation par les mêmes règles → événements. Aucune prédiction, aucun rollback **[FAIT]**. Révision : la **phase de cordée** est du temps réel concurrent entre alliés (ordre de validation, réservations, annulations) ; elle a donc un **tampon d'équité de 300 ms** côté serveur (01 §4.3) et un bras de test à latence injectée (50, 150, 250 ms) dans le spike S1. « Netcode trivial » ne vaut que pour la phase adverse et le PvP simultané.
3. **La logique de jeu ne dépend d'aucun backend.** Changer SpacetimeDB pour Colyseus doit coûter des jours, pas des mois ([capacite-production §3.5](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) **[FAIT]**.
4. **Indépendance fournisseur** : redéploiement sur machine nue en moins d'une journée, sauvegardes hors fournisseur. Stormgate a dû annoncer l'arrêt de ses services en ligne après le rachat de son hébergeur ; Ashes of Creation a été poursuivi par son cloud pour 850 000 $ ([unit-economics §2.3](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT]**.
5. **Pas de moteur à redevance, pas de runtime propriétaire.** Leçon de Flash : la source vectorielle oui, le runtime propriétaire non ([art-par-le-code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md)) **[FAIT]**.

### 1.2 Tableau de la stack

| Couche | Choix | Pourquoi | Plan B | Statut |
|---|---|---|---|---|
| Langage | **TypeScript strict** partout (règles, serveur, client, outils) | Un seul langage pour les agents, très bien représenté dans les données d'entraînement | — | Décidé |
| Règles | `packages/rules` : TS pur, **arithmétique entière**, RNG à graine (xoshiro128\*\*), état sérialisable, `apply(state, intent, rng) → (state, events)` | Oracle, replays, Clips, simulateur, anti-triche | — | Décidé |
| Client | **PixiJS v8** (rendu de la carte iso et du combat) + **UI en DOM** (inventaire, Halles, chat, Veillée) | Le jeu est surtout de l'UI ; le DOM est accessible, traduisible, testable par Playwright | Phaser 4 (32 skills agents officiels) | Décidé |
| Rendu art | DSL TS → SVG → **atlas au build** (multirésolution 1×/2×), un seul shader de grain de papier | Voie code : 0 € d'assets, client léger | Pipeline hybride de P2 si S2 échoue | Conditionnel à S2 |
| Serveur | **Module SpacetimeDB en TypeScript** (validation, persistance, diffusion uniquement) | Base + serveur en un, reducers rejouables, publication à chaud | **Colyseus (MIT) + Postgres** | GO conditionnel (§1.4) |
| Services annexes | Node 22+ : paiements (webhooks Paddle et vérification Steam), notifications de Veillée, vérification des scores de Clips, Lucarne, exports RGPD | SpacetimeDB n'a pas de webhooks entrants **[FAIT]** | Idem sur Colyseus | Décidé |
| Desktop | **Electron** + steamworks.js | Même client que le web ; API Steam | Tauri (plus léger, mais moteurs WebView hétérogènes) | Décidé |
| Mobile | **PWA compagnon** (Veillée, Testament, Clips, rapport d'absence) puis **Capacitor** pour le jeu complet sur tablette, visé à la 1.0 | Aucun frais de store pour le compagnon ; même code ; UI DOM tactile d'abord dès le MVP | Tauri mobile | Compagnon EA+6, tablette 1.0 |
| CDN / statique | Cloudflare (DNS, proxy WebSocket, Pages pour le site, R2 pour les bundles versionnés et les Clips) | Clips servis en statique, sortie gratuite, protection DDoS du frontal | Bunny, Scaleway | Décidé |
| Hébergement | Hetzner dédié UE : AX102 (prod) + AX42 (**calcul** : staging, CI, simulations nocturnes, workers) + **réplique de bascule séparée** chez un autre fournisseur | 259 € + 99 € + ~40-60 € HT/mois, anti-DDoS inclus **[FAIT pour Hetzner, ESTIMATION pour la réplique]** | OVHcloud gamme Game | Décidé (révision : la réplique n'est plus sur la machine de calcul saturée) |
| Sauvegardes | Snapshots horaires + journal de commandes, copie chiffrée chez **un autre fournisseur** | Leçon Stormgate | — | Décidé |
| Paiement | **Steam** (achat du Contrat sur Steam) + **Paddle** comme Merchant of Record en direct | Le MoR gère TVA, fraude et rétrofacturations **[FAIT]** | Stripe Managed Payments (~5 %) | Décidé |
| Analytics | Événements maison dans la base + rapports par agent ; mesure d'audience du site auto-hébergée sans cookie | RGPD simple, pas de bannière pour l'audience | — | Décidé |
| Observabilité | Logs structurés, métriques Prometheus, tableaux Grafana, page de statut statique | Agents SRE lisent les métriques | — | Décidé |

### 1.3 Client web : budgets non négociables

| Budget | Cible | Mesure en CI | Pourquoi |
|---|---|---|---|
| Poids du client web complet | **< 15 Mo** (premier chargement < 4 Mo, reste en streaming) | Taille des bundles à chaque PR, échec au-delà | Promesse de la voie code ; friction zéro ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), Vibe Jam) |
| Poids du lecteur de Clip | **< 1,5 Mo** | Idem | Ouverture < 5 s sur mobile 4G |
| Temps jusqu'au premier tour jouable (Clip) | **< 5 s** sur profil « mobile moyen » throttlé | Playwright + Lighthouse | Promesse du Clip |
| Temps jusqu'au premier combat (nouveau joueur) | **< 90 s** (P50), < 150 s (P90) | Test bout en bout chronométré | Test éliminatoire de la proposition |
| FPS | **60** sur portable à GPU intégré (scène Port-Glas, 100 sprites animés) ; ≥ 30 sur mobile milieu de gamme | Benchmark headless + mesure manuelle mensuelle | Spike S6 de l'étude |
| Mémoire | < 400 Mo onglet ouvert 2 h | Test d'endurance nocturne | Sessions longues en Barque |
| Build Steam (Electron) | ~100 à 150 Mo **[ESTIMATION]** | — | **La promesse « < 15 Mo » vaut pour le web, pas pour Electron** : ne jamais la mettre sur la page Steam |

### 1.4 Serveur : un monde, un shard logique, des canaux

**Topologie** :
- **Une base SpacetimeDB unique** contient le monde, l'économie et les instances de combat. L'économie tient dans une seule base, condition imposée par l'étude ([capacite-production §3.5](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) **[FAIT]**.
- **Canaux dynamiques** : chaque carte est partitionnée en canaux de 40 à 80 humains visibles. Un canal s'ouvre quand le précédent dépasse 80 % et se ferme quand il passe sous 20 %. Un ami, une Confrérie ou un groupe forcent le même canal.
- **Instances de combat** : des tables en mémoire indexées par `combat_id`. Un Attroupement est une instance avec `ouverte = true` : un joueur la rejoint au début de la phase suivante.
- **Timers** : la phase de cordée (bougie de 30 s, réserve de 90 s rechargée de 20 s par phase, 01 §4.5) est pilotée par des reducers planifiés. Fin anticipée quand tous les humains ont validé. Tampon d'équité de 300 ms sur les actions concurrentes.
- **Ce qui vit dans les reducers** (révision, la charge était sous-spécifiée) : validation d'une intention, application de `rules` à une action (quelques dizaines de microsecondes), timers, persistance, diffusion. **Rien d'autre.**
- **Ce qui vit dans des workers** (pool Node sur la machine de prod, à partir d'instantanés, résultats renvoyés comme intentions signées) : les **décisions des Ombres et des gambits ennemis** (budget de 150 ms par décision ; le combat n'attend jamais : si le worker est en retard, l'Ombre « garde son Souffle »), la **simulation de fin automatique** (asynchrone : le bouton « Conclure » apparaît quand elle est prête), le **Momentomètre** (après la phase, jamais pendant). La **Lucarne** (1.0) lit ces résultats avec 30 s de délai.
- **Calculs lourds sur la machine de calcul** : Nuit des Testaments, certification des Caveaux, vérification des scores de Clips et simulations nocturnes, à partir d'instantanés.
- **Test de charge au profil réaliste** (spike technique, puis chaque semaine) : 500 combats concurrents à 4 personnages dont 2 Ombres, 2 000 présents, Halles sous contention (100 ordres par seconde), Momentomètre actif. Porte : p95 des reducers < 100 ms et latence des décisions d'Ombre < 300 ms au p95.
- **Partition** : si la licence autorise plusieurs bases (question à Clockwork Labs), les **combats vivent dans une base séparée** de l'économie et du monde ; sinon, le plan B est d'héberger les combats sous Colyseus et de garder l'économie dans SpacetimeDB.

**Décision SpacetimeDB (rappel de l'étude, appliquée à Lendemort)** :

| Condition | Décision |
|---|---|
| Clockwork Labs confirme par écrit : 1 instance = 1 processus, plusieurs bases autorisées, staging non compté | **GO** auto-hébergé en UE |
| Enterprise exigé à moins de ~300 $/mois par nœud | GO avec budget |
| Pas de réponse sous 3 semaines | **GO MVP sur Maincloud** (≤ 500 joueurs simultanés) + prototype Colyseus en parallèle |
| Test de charge : p95 des reducers > 100 ms à 2 000 bots, ou RAM non maîtrisée | **NO-GO** → Colyseus + Postgres |

Source : [capacite-production §3.5](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) **[FAIT pour le cadre, décision propre à P1]**.

**Ce à quoi on ne pense pas** : la licence n'autorise gratuitement qu'**une instance en production**. Le « shard logique unique » de D2 est donc aussi un choix juridique. L'infra « prête pour ×5 » se fait en montant en gamme de machine (AX102 → AX162 à 614 €/mois) **avant** de multiplier les instances.

### 1.5 Données et persistance

- **Monnaies en entiers 64 bits** (osselets et Mérites). Leçon de la fusion de Rétro : les kamas au-delà de 2 147 483 647 ont été perdus ([economie-mmo](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)) **[FAIT]**.
- **Identifiant unique par objet de valeur**, transferts atomiques, journal immuable des transactions.
- **Bilan de conservation nocturne** : osselets créés − détruits = Δ masse monétaire. Un écart d'un seul osselet déclenche une alerte de duplication.
- **Instantané immuable de l'Ombre** à la déconnexion : `{personnage, kit, Testament, budget_de_stats, version_regles}`. Au rappel, l'instantané est « mis à niveau » par la règle générale de budget de stats (pas de seconde itemisation).
- **Journal de combat** : `(graine, version_regles, log_de_commandes)` de quelques Ko. Il suffit à rejouer, clipper, vérifier, auditer.

### 1.6 Le Clip jouable : architecture (le système le moins cher du jeu)

Un Clip n'est **pas une vidéo**. C'est un fichier de données :

```json
{
  "clip": "c_7Hq2",
  "regles": "rules@1.4.2+sha.9f3c1e",
  "etat_initial": "…instantané compressé du combat au tour 6, ~3 Ko…",
  "graine_defi": 918273645,
  "phase_jouable": 7,
  "camp_joueur": ["porteuse", "notaire", "ombre:embaumeur"],
  "objectif": "Rabattre l'Oie tricentenaire avant qu'elle ne crie",
  "score_auteur": { "degats": 61, "accord": "Mise en bière", "vie_perdue": 0 },
  "credits": ["Inès", "Intérimaire 2", "Ombre de Malo"],
  "langues": ["fr", "es", "pt-BR"]
}
```

- **Coût** : ~5 Ko par Clip sur R2. Un million de Clips pèsent ~5 Go **[CALCUL]**. La vidéo verticale de 20 s est **encodée sur l'appareil du joueur** (WebCodecs) et n'est jamais stockée chez nous.
- **Déterminisme garanti dans le temps** : chaque Clip épingle la version des règles. Les bundles de règles sont **immuables et versionnés sur le CDN** : un Clip de 2028 reste jouable en 2031, même après dix patchs d'équilibrage. **Ce à quoi on ne pense pas** : sans cette règle, chaque patch casse tous les Clips en circulation.
- **Déterminisme entre moteurs JS** : V8 (Chrome, Node), JavaScriptCore (Safari) et SpiderMonkey (Firefox) doivent produire le même état. Règles du code : aucun flottant dans les règles, pas de `Math.random`, pas de `Date`, pas d'itération sur l'ordre des clés d'objet, tris stables explicites. Révision (30 000 combats en navigateurs complets chaque nuit était irréaliste sur une machine) : la nuit, la CI rejoue **10 000 combats sous Node et dans les interpréteurs en ligne de commande de JavaScriptCore et de SpiderMonkey** (sans navigateur), et **500 combats dans les trois navigateurs** via Playwright. Le débit réel est mesuré pendant les spikes.
- **Accords cachés et Clips** : aucun Clip n'est tiré d'une phase où un Accord caché non découvert pouvait se déclencher (vérifié par le serveur) ; test CI : aucun Clip ne contient d'état dépendant de `content-secret` (01 §4.8).
- **Classement** : l'essai d'un joueur est un log de commandes de ~200 octets, revérifié par un worker serveur (rejeu < 10 ms). Le score déclaré par le client n'est jamais cru. Révision : comme le Clip et sa graine sont rejouables hors ligne, un script peut chercher la solution optimale par force brute ; le classement est donc **en centile et sans enjeu** (aucune récompense de valeur), et les Faire-part classés utilisent une **graine révélée après l'essai** pour les tirages de dégâts.
- **WebCodecs sur Safari** : support de l'encodage à tester **[À VÉRIFIER]**. Repli : partage du lien seul (c'est de toute façon l'objet principal).
- **Confidentialité** : seul l'auteur du Clip apparaît sous son pseudo. Les autres humains deviennent « Intérimaire 2, 3 » sauf s'ils ont activé « Apparaître dans les Clips ». Les Ombres apparaissent sous « Ombre de <pseudo> » seulement si leur propriétaire l'a autorisé.

### 1.7 Achats et droits : un compte, deux canaux

- **Montage Steam (révision, à trancher avant la page Coming Soon de juin 2027 et à faire valider par Valve)** : **application gratuite** (la porte gratuite) **+ DLC « Contrat »**. C'est le seul montage compatible avec une porte gratuite permanente. Conséquences : tous les joueurs, gratuits compris, peuvent laisser un avis (les KPI d'avis du §13 se lisent donc sur toute la population) ; le remboursement suit **la règle Steam des DLC** (14 jours après l'achat et moins de 2 h de jeu depuis l'achat), et les CGV s'y alignent au lieu d'inventer « 2 h au-delà de la porte gratuite » ; le Steam Playtest reste gratuit ; la précommande d'un DLC sur une application gratuite est **[À VÉRIFIER]** auprès de Valve.
- **Un compte Lendemort unique** (passkey recommandée, 2FA disponible), utilisable dans le navigateur et dans le build Steam.
- **Contrat acheté sur Steam** : la propriété de l'application est vérifiée au login du build Steam (ticket d'authentification), puis le droit est attaché au compte.
- **Contrat acheté en direct** (Paddle) : droit attaché au compte, utilisable sur le web et, **sous réserve de validation par Valve**, dans le build Steam **[À VÉRIFIER]**.
- **Cosmétiques** : les joueurs venus de Steam achètent via le portefeuille Steam (commission de 30 %) ; les autres via Paddle. C'est l'hypothèse prudente de l'étude, car la documentation Steamworks est ambiguë ([unit-economics §2.1](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT]**. À faire confirmer par Valve avant de coder le tunnel.
- **Moyens de paiement locaux** : Pix (Brésil), OXXO (Mexique), PSE (Colombie). Leur disponibilité chez Paddle et Steam conditionne la conversion LatAm **[À VÉRIFIER]**. Ce à quoi on ne pense pas : en Amérique latine, une part importante des jeunes adultes n'a pas de carte de crédit internationale.
- **Service de paiement → reducer signé** : idempotence (clé de transaction), journal d'audit, aucun numéro de carte chez nous (spike S9 de l'étude).

### 1.8 Hébergement : topologie au lancement

```
                Joueurs (web, Steam, PWA)
                          │  HTTPS / WSS
                ┌─────────▼──────────┐
                │ Cloudflare (DNS,   │  Pages : site, landing, Faire-part
                │ proxy WSS, R2,     │  R2 : bundles versionnés, Clips (Ko)
                │ salle d'attente)   │
                └─────────┬──────────┘
                          │ IP d'origine jamais publiée
   ┌──────────────────────▼───────────────────────┐
   │ AX102 « Port-Glas » (prod, UE)               │
   │  SpacetimeDB : monde + économie + combats    │
   │  Services : paiements, Veillée, Lucarne      │
   └──────────────┬───────────────────────────────┘
                  │ réplication / snapshots horaires vers la réplique de bascule
   ┌──────────────────────────────────────────────┐
   │ AX42 « Coulisses » (calcul : staging, CI,    │
   │  simulations nocturnes, Nuit des Testaments, │
   │  vérif. des Clips, Sentinelle, Économiste)   │
   └──────────────────────────────────────────────┘
   Réplique de bascule chez un AUTRE fournisseur (petit dédié, ~40-60 €/mois)
   + copie chiffrée quotidienne en stockage objet, restauration testée chaque semaine
```

### 1.9 Coût par joueur [CALCUL]

| Poste | Montant | Par MAU (central, ~11 500 MAU à EA+36) |
|---|---|---|
| AX102 + AX42 + réplique de bascule | ~410 €/mois HT | 0,036 € |
| CDN, R2, sauvegardes externes, domaine, e-mail transactionnel | ~40 €/mois | 0,004 € |
| IA en production (tri du support, filtre du chat sur Haiku 5.5) | ~0,01 $ par joueur et par mois de modération **[FAIT, dossier unit-economics]** | ~0,01 € |
| **Total infra + IA** | **~460 €/mois** | **~0,05 €/MAU/mois** |
| Commission par Contrat vendu sur Steam | ~3,75 € en accès anticipé (14,99 €), ~5 € à 19,99 € (30 % du HT) | — |
| Commission par Contrat vendu en direct | ~1,10 à 1,30 € (5 % + 0,46 €) | — |

**Lecture** : un acheteur qui reste 3 ans coûte ~1,80 € d'infrastructure, soit **moins de la moitié de ce que Steam prélève sur sa seule vente**. Comme chez Monsters & Memories, le premier coût variable est le paiement, pas le serveur ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT]**. Il n'y a **aucun LLM dans la boucle de jeu** : les Ombres, l'IA ennemie et le repli AFK sont des gambits déterministes. C'est à la fois une économie et un argument.

---

## 2. Architecture pour agents

### 2.1 Monorepo

```
lendemort/
├─ AGENTS.md                  # règles pour tous les agents (≤ 200 lignes)
├─ CONTEXT.md                 # glossaire du domaine (Souffle, Pas, Ombre, Accord…)
├─ docs/adr/                  # décisions d'architecture numérotées
├─ docs/specs/                # specs exécutables (chaque règle → un test)
├─ packages/
│  ├─ rules/                  # TS pur, déterministe, 0 dépendance runtime
│  ├─ gambits/                # grammaire des Testaments + IA ennemie + bots
│  ├─ content/                # données : classes, sorts, monstres, zones, quêtes,
│  │                          #   butin, Accords publics (schémas zod)
│  ├─ content-secret/         # Accords cachés, tables non publiées (jamais livré au client)
│  ├─ protocol/               # intentions et événements typés, versionnés
│  ├─ sim/                    # simulateur headless, rapports d'équilibrage et d'économie
│  ├─ momento/                # Momentomètre (règles de détection des retournements)
│  ├─ art/                    # DSL papier → SVG → atlas, linter d'art, palette
│  ├─ audio/                  # musique et sons écrits en code (si voie code retenue)
│  └─ i18n/                   # fr (source), es, pt-BR, en ; glossaire ; tests de longueur
├─ apps/
│  ├─ server/                 # module SpacetimeDB (validation, persistance, diffusion)
│  ├─ client/                 # PixiJS + DOM
│  ├─ clip-player/            # micro-client du Clip jouable (< 1,5 Mo)
│  ├─ desktop/                # Electron + steamworks.js
│  ├─ site/                   # landing, Faire-part, « Comment ce jeu est fait »
│  └─ greffe/                 # console de live-ops (voir §12)
├─ services/
│  ├─ payments/               # Paddle + Steam → reducers signés
│  ├─ veillee/                # notifications (web push, e-mail, Discord)
│  ├─ clip-verify/            # rejeu des essais de Clips
│  └─ ops/                    # sauvegardes, restauration, kill switches
└─ tools/
   ├─ loadtest/               # bots headless, paliers 500 → 40 000
   ├─ sentinelle/             # détection anti-bot nocturne
   ├─ economiste/             # bilans monétaires, alertes
   ├─ redteam/                # scénarios d'abus (comptes jumeaux, etc.)
   └─ provenance/             # registre de provenance, timelapses depuis git
```

**Règles de dépendances vérifiées en CI** (dependency-cruiser ou équivalent) :
- `rules` n'importe **rien** (ni SpacetimeDB, ni Pixi, ni Node) ;
- `content-secret` n'est importable que par `apps/server` et `packages/sim` ; un test vérifie qu'aucun de ses identifiants n'apparaît dans les bundles client. **Ce à quoi on ne pense pas** : sans cela, les dataminers publient les Accords cachés le jour de l'EA et la course à la découverte meurt ;
- `apps/client` ne contient aucune règle : il appelle `rules` pour la prévisualisation.

### 2.2 Le contenu est de la donnée, pas du code

**Une seule source de vérité (révision).** Les valeurs de jeu vivent dans `packages/content` (schémas zod). Les tableaux chiffrés des documents de design sont **générés depuis ces données** ; un agent **vérificateur** compare à chaque modification les chiffres du 01, du 02 et du 03 et ouvre un ticket à la moindre divergence. Les exemples ci-dessous reprennent **exactement** les valeurs du 01 (§6.2 et §7.2), qui fait foi.

Exemple de sort (Porteuse, 01 §6.2) :

```ts
export const planter = defineSort({
  id: "porteuse.planter",
  classe: "porteuse",
  nomFonctionnel: "Planter le cercueil",      // affiché (01 §2, règle des deux étages)
  cout: { souffle: 2 },
  portee: { min: 1, max: 2, ligneDeVue: false },
  effets: [
    { type: "invoquer_objet", objet: "cercueil", vie: 60, bloqueLigneDeVue: true, bloqueDeplacement: true },
    { type: "etat", cible: "lanceur", etat: "porteuse.dechargee" }, // +1 Pas, Garde de charge perdue
  ],
  etiquettes: ["Pose"],
});
// « Reprendre » (1 Souffle) remet le cercueil sur le dos ; « Chassé-croisé » (2 Souffle) échange la Porteuse et le cercueil.
```

Exemple de monstre (01 §7.2) :

```ts
export const oieTricentenaire = defineMonstre({
  id: "faubourgs.oie_tricentenaire",
  niveaux: [4, 12],
  vie: 55, pas: 3, souffle: 6,
  telegraphes: [ // au plus 3 effets lisibles (D3)
    { id: "coup_d_aile", annonce: "frappe les cases adjacentes", effet: "8 dégâts, poussée de 1" },
    { id: "cri", annonce: "vise une cible à 4 cases", effet: "−1 Pas" },
    { id: "rancune", passif: true, annonce: "fixe le dernier qui l'a frappée", effet: "dégâts doublés contre lui" },
  ],
  gambits: ["si cible_rancune à portée alors coup_d_aile(cible_rancune)", "sinon cri(plus_proche)"],
  butin: "table:faubourgs.volatiles_t1",
});
```

Exemple de Testament (grammaire fermée de 6 à 12 règles, pas de LLM) :

```
1. SI un allié humain < 35 % PV ET Souffle ≥ 2  ALORS  Complainte apaisante sur lui
2. SI ennemi télégraphie une poussée vers un allié ALORS Interposition (Clause)
3. SI je peux déclencher un Accord avec le dernier allié qui a frappé ALORS frapper sa cible
4. SI je suis à 1 case d'une Oie                ALORS reculer de 2 Pas
5. SINON                                           frapper l'ennemi au plus bas PV à portée
```

**Validation, puis note** (deux étapes, alignées sur le 01 §5.3) : chaque Testament enregistré passe **200 combats simulés** de validation contre la rencontre de référence de sa tranche ; il est refusé s'il boucle, s'il ne fait rien plus de 30 % des phases ou s'il plante. Le joueur voit un verdict lisible : « Votre Testament laisse votre Ombre immobile 41 % du temps. Règle 4 trop large ? ». La **note publique** sur 100 vient ensuite de **1 000 combats simulés** (lot nocturne).

### 2.3 Oracles : les tests qui rendent les agents autonomes

| Oracle | Outil | Seuil bloquant | Couvre |
|---|---|---|---|
| Tests unitaires de règles | Vitest | 100 % verts ; couverture `rules` ≥ 90 % des branches | Chaque sort, état, Clause, Accord |
| Tests de propriétés | fast-check | 0 contre-exemple sur 10 000 cas | Déterminisme ; conservation des osselets ; PV jamais négatifs persistés ; report de Souffle ≤ 1 ; plafonds d'Ombres (2 avec 1 humain, 1 avec 2-3) ; aucun butin attribué à une Ombre |
| Replays dorés | `sim` | Hash d'état final identique | Chaque bug corrigé devient un replay permanent (cible : 500 replays au MVP) |
| Déterminisme inter-moteurs | Playwright (Chromium, WebKit, Firefox) | 10 000 combats identiques | Clips et anti-triche |
| Intégration serveur | Instance locale + bots clients | Scénarios verts | Échange, Halles, Attroupement, rappel d'Ombre, Pass de bande |
| Tests visuels | Playwright + captures, revue par un agent vision | Écart > seuil = revue | Écrans clés (combat, Veillée, rapport d'absence) |
| Linter d'art | `art` | 0 violation | Palette (14 + noir + papier), contraste, épaisseur de trait, daltonisme, silhouette reconnue à 48-64 px |
| Budgets de performance | Lighthouse, taille des bundles | Voir §1.3 | Promesse « < 5 s » |
| i18n | Tests de complétude et de débordement (+30 % de longueur EN/ES/PT-BR) | 0 clé manquante, 0 débordement | FR à l'alpha ; FR, EN, ES à l'EA ; PT-BR à EA+6 |
| Lexique interdit | grep en CI | 0 occurrence | Aucun terme d'Ankama ou d'un autre jeu dans le dépôt (noms, monnaies, classes, lieux) |
| Licences | SBOM + scan | 0 licence hors liste blanche (MIT, Apache-2.0, BSD, CC0, OFL pour les polices) | Hygiène juridique R9 de l'étude |

### 2.4 Simulations headless (chaque nuit sur l'AX42)

| Job | Volume | Durée cible | Sortie | Alerte si |
|---|---|---|---|---|
| Matrice d'équilibrage PvE | 100 000 combats (IA gloutonne) + 5 000 (MCTS) ; échantillon réduit si le débit mesuré l'exige | < 2 h | Taux de réussite et temps pour tuer par classe × famille de monstres | Une classe > 25 % plus lente que la médiane ; un sort > 40 % des dégâts de sa classe |
| Registre des Accords | 100 000 combats par Accord candidat | < 1 h | Fréquence, gain moyen, dominance | Un Accord présent dans > 30 % des victoires de boss |
| Phase de cordée « course » | 20 000 phases à 4 bots aux vitesses différentes | < 20 min | Avantage du plus rapide | Gain du plus rapide > 5 % (la vitesse ne doit pas payer) |
| Ombres contre humains | 50 000 donjons : 1 humain + 2 Ombres contre 2-4 humains | < 1 h | Écart de réussite et de butin | 1H+2O réussit mieux que 3 humains simulés |
| Économie | 10 000 profils de joueurs sur 180 jours simulés | < 1 h | Ratio puits/robinets, inflation du panier, Gini | Ratio hors 0,90-1,00 ; inflation > 2 %/mois |
| Nuit des Testaments | Toutes les Ombres inscrites, tournoi suisse | < 30 min | Replays par lien | Plantage, boucle |
| Caveaux de Confrérie (après l'EA) | 1 000 essais par Caveau soumis | < 10 min par Caveau | Certification « franchissable » | Infranchissable ou trivial |
| Chasse aux exploits par LLM | 200 à 500 combats par semaine sur Haiku 5.5, en Batch | — | Combos dégénérés candidats | Tout combo reproductible par l'IA gloutonne |

Coût de la chasse LLM : ~0,017 $ par combat sur Haiku 5.5, deux fois moins en Batch, soit **< 5 $/semaine** ([capacite-production §4.2](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) **[FAIT + CALCUL]**.

---

## 3. Pipeline de développement par agents

### 3.1 Rôles

| Agent | Modèle par défaut | Périmètre | Interdit | Oracle |
|---|---|---|---|---|
| **Architecte** | Opus 5.5 | ADR, découpage en tickets indépendants, schémas, revue des interfaces | Écrire du contenu | Revue humaine des ADR |
| **Règles** | Opus 5.5 | `rules`, `gambits` | Toucher au client | Propriétés + replays |
| **Serveur** | Opus 5.5 (Sonnet échoue sur ~1 tâche sur 4 en SpacetimeDB) **[FAIT]** | `apps/server`, `services/*` | Modifier `rules` | Intégration + charge |
| **Client / UI** | Sonnet 5.5 | `apps/client`, `clip-player` | Logique de jeu | Visuel + performance |
| **Artisan du papier** | Sonnet 5.5 (Opus pour le DSL) | `packages/art` | Toute image bitmap importée | Linter d'art |
| **Contenu** | Sonnet 5.5 | Données de `content` (stats, tables, placements) | **Écrire du texte de jeu** (noms, dialogues, descriptions : c'est l'auteur) | Schémas + simulation |
| **Équilibreur** | Haiku 5.5 en Batch + scripts | `sim`, propositions de patchs de **données** avec un minimum de changements | Pousser un patch | Re-simulation + validation humaine |
| **Relecteur** | Sous-agent Sonnet ou Opus | Revue de chaque PR contre la spec | Corriger lui-même | Checklist de spec |
| **QA bout en bout** | Sonnet 5.5 | Scénarios Playwright, parcours nouveau joueur | — | Chrono < 90 s |
| **Red team** | Opus 5.5 | Abus d'Ombres, comptes jumeaux, Pass de bande, Halles, Clips | Toucher à la prod | Rapport de faille + test |
| **Localisation** | Sonnet 5.5 | Brouillons EN et ES (accès anticipé), PT-BR (EA+6), selon glossaire ; contrôle de cohérence | Publier sans transcréation native | Transcréateur natif humain |
| **SRE / Ops** | Sonnet 5.5 | Déploiement, sauvegardes, restauration chronométrée, alertes | Rollback de base sans accord | Restauration < 1 h |
| **Conformité** | Sonnet 5.5 | Registre RGPD, scripts d'export et de suppression, gabarits DSA | Publier un texte juridique | Relecture de l'auteur + avocat |
| **Sentinelle** (live) | Scripts + Haiku | Score anti-bot nocturne, dossiers de preuves | Sanctionner définitivement | Validation humaine |
| **Économiste** (live) | Scripts + Haiku | Bilans, alertes, propositions d'ajustement des puits | Modifier l'économie | Validation humaine |
| **Analyste** | Haiku / Sonnet | Rapport hebdomadaire de KPI | — | — |
| **Vérificateur de cohérence** (révision) | Haiku | Compare à chaque PR de contenu ou de doc les chiffres des documents 01, 02, 03 aux données de `content` | Corriger lui-même | Zéro divergence ouverte |
| **Trieur de support** | Haiku | Classement des tickets, brouillons de **réponses-modèles écrites par l'auteur** | Répondre seul à un joueur | Revue humaine |

**Règles de parallélisme** : 3 à 4 agents en même temps, chacun dans son worktree, sur des tickets qui ne touchent pas les mêmes fichiers (fichiers de verrou, patron du compilateur C d'Anthropic). **Pas d'agent teams par défaut** : ~7 fois plus de tokens ([capacite-production §1.2](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) **[FAIT]**.

### 3.2 Skills du dépôt (`.claude/skills/`)

| Skill | Déclencheur | Ce qu'elle impose |
|---|---|---|
| `nouveau-sort` | « ajoute un sort » | Données + tests unitaires + entrée de simulation + icône DSL + clés i18n vides pour l'auteur |
| `nouveau-monstre` | « ajoute un monstre » | ≤ 3 télégraphes, gambits, butin, silhouette 48-64 px validée |
| `accord-cache` | Candidat d'Accord | Fichier dans `content-secret`, 100 000 combats, rapport de dominance |
| `piece-de-papier` | Nouvel asset | DSL, linter, provenance, atlas |
| `bug-en-replay` | Tout bug de combat | D'abord le replay qui échoue, ensuite le correctif |
| `patch-equilibrage` | Alerte de simulation | Patch de **données**, minimum de changements (principe Hearthstone), tableau avant/après **[FAIT, arXiv 1907.01623 via l'étude]** |
| `migration-schema` | Changement de table | Migration à chaud testée sur une copie de la prod, sans déconnexion (spike S7) |
| `test-de-charge` | Changement de schéma ou de reducer chaud | `loadtest:run --tier=2000`, rapport Markdown |
| `incident` | Alerte P1 | Runbook : kill switch, message d'attente rédigé par l'auteur à l'avance, restauration |
| `changelog-factuel` | Avant un patch | Tableau des changements de données (chiffres), **sans prose** : la prose est écrite par l'auteur |

### 3.3 Serveurs MCP et outils

- **SpacetimeDB** : skills et serveur MCP fournis par l'éditeur **[FAIT]** ([moteur-et-architecture-agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md)).
- **Navigateur (Playwright)** : tests visuels, mesure du parcours nouveau joueur, captures pour revue.
- **GitHub via `gh`** : tickets, PR, revues.
- **MCP maison `lendemort-greffe`** (lecture seule) : replays, rapports de simulation, KPI, files de modération. Les agents lisent, ils n'écrivent jamais en prod par ce canal.
- **Aucun MCP de publication** (réseaux sociaux, Discord, Steam) : la voix publique est humaine.

### 3.4 Cycle d'un ticket

1. L'auteur écrit l'intention en 3 à 10 lignes (ex. « Les Ombres doivent refuser de recruter une Ombre du même foyer »).
2. L'Architecte la transforme en ticket avec critères d'acceptation **testables** et fichiers touchés.
3. L'agent écrit d'abord les tests qui échouent (TDD), puis le code.
4. Hooks `Stop` : impossible de terminer avec des tests rouges.
5. Le Relecteur vérifie la PR contre la spec.
6. La CI joue tous les oracles (§3.6).
7. **Revue humaine obligatoire** si la PR touche : argent, droits, économie, authentification, plafonds d'Ombres, anti-bot, sanctions, données personnelles, textes juridiques, ou le « feel » d'un combat (playtest de 10 min).
8. Fusion, déploiement en staging, puis en prod derrière un kill switch.

### 3.5 CI : étapes et durées cibles

| Étape | Durée cible | Bloquant |
|---|---|---|
| Typecheck, lint, lexique interdit, licences | < 2 min | Oui |
| Unitaires + propriétés (`rules`, `gambits`, `content`) | < 5 min | Oui |
| Replays dorés + déterminisme Node | < 5 min | Oui |
| Build client, budgets de taille, linter d'art | < 5 min | Oui |
| Intégration serveur locale | < 10 min | Oui |
| Playwright 3 moteurs (échantillon de 500 combats + parcours) | < 15 min | Oui |
| Mini-simulation d'équilibrage (5 000 combats) | < 10 min | Non (rapport) |
| Nocturne : simulations complètes, déterminisme 10 000 combats (Node + interpréteurs JSC et SpiderMonkey en ligne de commande) et 500 en navigateurs, endurance | < 6 h | Alerte au matin |
| Hebdomadaire : test de charge 2 000 bots, restauration chronométrée | < 2 h | Alerte |

Runner CI **auto-hébergé sur la machine de calcul (AX42)** : pas de facturation à la minute. Révision : en journée, la file Playwright à 3 moteurs ne tourne que sur un **échantillon de 500 combats** et sur les PR qui touchent `rules` ou le client ; si la file dépasse 20 min d'attente, une **seconde machine de calcul** (~99 €/mois) est ajoutée au budget (§8.1).

### 3.6 Capacité, calendrier et temps humain (révision)

**Sessions d'agent, système par système** (le chiffre global de la première version, « 2 300 à 2 700 sessions », n'était pas détaillé, et il couvrait un MVP 3 à 5 fois plus large que celui de la synthèse). Estimations **[ESTIMATION de la proposition]**, à multiplier par le **facteur d'incertitude ×2** de l'étude pour le pire cas :

| Système (MVP d'alpha, une boucle) | Sessions |
|---|---:|
| `rules` : grille, ligne de vue, Souffle, Pas, sorts, états, Clauses, Spectre | 220-300 |
| Phase de cordée : réservations, annulation, bougie et réserve, tampon d'équité | 120-180 |
| 4 classes × 16 sorts (données, tests, icônes de sorts) | 160-220 |
| 12 monstres et IA ennemie télégraphiée | 100-140 |
| Gambits, Testament et son éditeur, Ombres, Régie | 200-280 |
| Serveur SpacetimeDB : monde, canaux, instances, persistance, workers | 250-350 |
| Client PixiJS + UI DOM tactile : combat, carte, hub, inventaire | 300-400 |
| Halles minimales, monnaie, bilan de conservation | 80-120 |
| Veillée, chat FR, 12 pings, « Appeler du renfort » | 100-150 |
| Faubourgs : 10-12 cartes, quêtes, Fouilles | 120-180 |
| Art : 4 marionnettes animées, monstres, tuiles, UI | 300-400 |
| Audio : couche adaptative et effets | 40-60 |
| Clip jouable v1 (export, lecteur, lien) | 60-90 |
| Outils : simulateur, CI, charge, provenance, red team | 150-220 |
| **Total MVP d'alpha** | **2 200-3 090** (pire cas ×2 : ~6 000) |
| **Contenu de l'accès anticipé** (Salines, Vergers, 2 donjons, Sonneur, Plieur, familiers, Loge, montures, Allégeance, Arène 2v2, Nuit des Testaments, 4 Accords cachés, Barque, Mont-de-Piété, EN et ES, paiements, anti-bot) | **2 500-3 500** |

**Repoussé après la porte G2** (révision, une boucle petite et parfaite d'abord) : Momentomètre automatique, Faire-part, Accords cachés, Barque, Mont-de-Piété ; **après l'accès anticipé** : Lucarne, Pronostics, Pistoles, Caveaux.

**Calendrier** : à 3 agents × 35 sessions par semaine, le MVP d'alpha demande 21 à 30 semaines (mars à novembre 2027) et le contenu de l'accès anticipé 24 à 33 semaines (décembre 2027 à août 2028). **Le vrai plafond n'est pas le nombre d'agents, c'est le temps de revue humaine** (ci-dessous) : on ne lance pas un quatrième agent si la revue déborde. Si une porte glisse, l'accès anticipé glisse ; aucune date n'est publiée avant G3.

**Tableau du temps humain, en heures par semaine, plafonné à 45 h** (révision : la première version cumulait 4 à 6 h de revue par jour, l'écriture, les devlogs, les playtests, Discord et le support sans jamais les additionner) :

| Poste | Phase 0 (spikes) | Prototype + alpha | Contenu EA + bêta | Accès anticipé (régime) |
|---|---:|---:|---:|---:|
| Revue de code, specs, tickets | 12 | 14 | 12 | 8 |
| Direction (ADR, décisions de design) | 6 | 4 | 4 | 3 |
| Écriture du texte de jeu (300-500 mots/h, 02 §2.5) | 4 (chronométrage de 3 000 mots) | 6 | 7 | 4 |
| Revue d'art et d'audio | 4 | 4 | 4 | 2 |
| Playtests (organisation, jeu, analyse) | 6 | 4 | 3 | 1 |
| Communication (devlog toutes les 2 semaines, Discord, Faire-part) | 3 | 5 | 6 | 5 |
| Live-ops (§12.2) | — | — | 1 | 6 |
| Support et modération (§12.2) | — | 1 | 1 | 3 |
| Admin, juridique, coordination des traducteurs et du compositeur | 3 | 2 | 3 | 2 |
| Direction du contenu suivant (régions, saisons) | — | — | — | 5 |
| Marge pour les imprévus | 3 | 3 | 3 | 3 |
| **Total** | **41** | **43** | **44** | **42** |

**Règle de porte** : le temps humain réel est relevé chaque semaine (journal de 5 minutes). **Plus de 45 h trois semaines de suite = alerte de porte** : on coupe du périmètre (classes, régions, systèmes), jamais du sommeil. Un jour sans écran par semaine reste dans la charte de l'auteur.

**Ce à quoi on ne pense pas** :
- **Le goulot est ton temps de revue, pas les tokens.** La vélocité « ressentie » ment (METR : −19 % mesuré pour +20 % ressenti, cité par l'étude) **[FAIT]**.
- **L'écriture**. La divulgation promet « aucun texte original généré ». Le MVP demande ~45 000 mots en français **[ESTIMATION]**. À 300-500 mots publiables par heure, c'est **90 à 150 heures** (02 §2.5), soit ~6 h par semaine pendant 6 mois. Le rythme réel est chronométré en phase 0.
- **Mesurer le plafond d'Ultra la semaine 1** (protocole §1.4 de l'étude). En dessous de 2,5 agents × 35 h par semaine, le calendrier glisse d'autant.

### 3.7 Hygiène juridique du pipeline (avant le premier commit de production)

1. **Contrat Anthropic** : les Consumer Terms (Free, Pro, Max, Ultra) contiennent une section « Non-commercial use only » pour l'EEE, et la cession des sorties est conditionnée au respect de ces CGU ([risques-juridiques R1](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) **[FAIT, vérifié le 03/12/2026]**. Actions : (a) demander une confirmation écrite au support Anthropic pour Claude Code sur Max/Ultra ; (b) à défaut, basculer la production sur une offre sous **Commercial Terms** (Team, Enterprise ou clé API Console), qui cède les sorties et ajoute une indemnisation PI. Archiver la version des CGU dans `LEGAL/CONTRACTS.md`.
   **Révision : S0 est une porte bloquante datée.** Demande écrite envoyée la semaine 1 ; **décision au plus tard le 31 janvier 2027**, avant toute ligne de code de production (phase 1). Deux budgets complets sont présentés à l'utilisateur (§8.1) :
   - **(a) confirmation écrite pour Claude Code sous Max/Ultra** : le budget de référence de ce document ;
   - **(b) bascule sous Commercial Terms** (clé API Console, ou offre Team/Enterprise dont le prix et les quotas par siège sont **[À VÉRIFIER]** et à comparer à Ultra) : la synthèse chiffre son seul MVP, plus petit, à 8 000-20 000 $ en équivalent API ; au même ratio (~6 à 8 $ par session), le MVP d'alpha et le contenu de l'EA (4 700 à 6 600 sessions) coûtent **~30 à 50 k$**, soit **~2 000 à 4 000 € par mois** pendant la production **[CALCUL]**. Le tarif réel par session est **mesuré pendant les spikes**. Si (b) dépasse 2 500 €/mois, on réduit le parallélisme à 2 agents et on allonge le calendrier, ou on réduit le périmètre.
   Le choix entre (a) et (b) sort du cadrage « seulement l'abonnement Claude » : c'est **l'utilisateur** qui l'arbitre à la porte S0 (encadré §8.4).
2. **Aucun nom d'Ankama ni d'aucun autre jeu dans les prompts, les specs ou le code** : risque juridique (parasitisme) et contrainte de Claude Code, qui refuse de recréer un jeu existant, même renommé ([ia-dans-le-jeu-video-perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)) **[FAIT]**.
3. **Registre de provenance** pour chaque asset, généré automatiquement (fichier DSL, commit, auteur, date). En voie code, il prouve l'absence d'image générée.

---

## 4. Anti-bot et anti-triche

### 4.1 Doctrine

1. **Serveur 100 % autoritaire.** Le client envoie des intentions. Il ne reçoit jamais d'information cachée : ni graine de combat (engagement-révélation : la graine n'est publiée qu'après le combat), ni Accord caché, ni table de butin non publique.
2. **Tuer la valeur du farm plutôt que chasser le farmer** : rendements dégressifs sur 7 jours (jamais sous 50 %), Mérites liés au compte, butin rare sur des boss, « Mains absentes » (mesure de compte déclenchée par des signaux de bot, jamais par la lenteur ni la déconnexion, 01 §4.5).
3. **Une identité qui coûte** : le Contrat (19,99 €) est un filtre anti-bot. La porte gratuite n'a accès aux Halles que sous plafond hebdomadaire.
4. **Détecter la nuit, geler tout de suite et visiblement, bannir par vagues hebdomadaires, l'humain valide les sanctions définitives** (RGPD art. 22, et rejet massif des appels traités par IA) ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) **[FAIT]**.
5. **Pas d'anti-triche noyau, pas de captcha, pas de QTE, pas de prison** : inapplicables sur le web, mauvais pour l'image, moqués par les joueurs ([economie-mmo](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)) **[FAIT]**.

### 4.2 Menaces propres à Lendemort

| Menace | Vecteur | Parade par le design | Détection | Réponse |
|---|---|---|---|---|
| **Comptes jumeaux qui farment les remerciements d'Ombres** | Un joueur recrute l'Ombre de son second compte pour gonfler le rapport d'absence et ses récompenses | Les récompenses d'Ombre sont des Mérites liés au compte, **plafonnées par semaine** ; une même paire recruteur → Ombre ne rapporte qu'une fois par jour ; zéro récompense si les deux comptes partagent appareil, IP résidentielle ou moyen de paiement | Graphe recruteur ↔ propriétaire, composantes fermées | Récompenses annulées, pas de ban (première fois) |
| **Multicompte déguisé en Pass de bande** | Un acheteur emmène 3 de ses propres comptes gratuits | Charte « un humain = un client » ; les Ombres et la **Régie** (on pilote ses propres personnages, 01 §5.8) rendent le multicompte inutile ; le bonus de +35 % par humain ne s'applique qu'aux humains jugés distincts | Sessions simultanées, timings d'action corrélés dans la même phase, même empreinte d'appareil (Electron) | Bonus de cordée retiré, message explicatif ; ban seulement si récidive avec RMT |
| **Bots de farm** | Scripts qui enchaînent les combats de 2-4 min, ou qui laissent le Testament jouer | Fin automatique, rendements dégressifs, Fouilles à choix, **Mains absentes** (plus de 60 % des phases d'un compte jouées par son Testament sur 7 jours, ou rythme 24/7 : butin du compte lié jusqu'à revue) | Entropie des temps de décision (un humain hésite), cycles 24/7, trajets répétés | **Gel commercial et retrait du monde immédiats et visibles**, dossier, ban en vague hebdomadaire |
| **RMT** (vente d'osselets contre euros) | Transferts vers des mules | Échanges restreints selon âge du compte, réputation et valeur ; séquestre de 24 h ; bandes de prix sur 72 h ; historique d'objet | Graphe des transferts, prix aberrants, dumping à −1 | Dette d'osselets pour l'acheteur, ban du réseau en une vague |
| **Datamining des Accords cachés** | Lecture du bundle client | `content-secret` jamais livré, Accords cachés résolus par le serveur seul et jamais prévisualisés (01 §4.8) | Test CI sur les bundles | — |
| **Prédiction des dégâts** | Connaître la graine avant le combat | Engagement-révélation de la graine | — | — |
| **Triche au classement des Clips** | Score falsifié | Rejeu serveur du log de commandes | Essais impossibles | Essai rejeté |
| **Collusion de Pronostics** | Un groupe perd exprès pour faire gagner les pronostics d'amis | Interdiction de pronostiquer son propre combat ou celui de sa Confrérie ; récompenses cosmétiques seulement ; monnaie gratuite non convertible | Corrélation pronostiqueurs ↔ combattants | Pronostics annulés |
| **Glas fêlés farmés par une cordée « achetée »** | Services de « portage » payés en euros ou en osselets | Classement à budget égal, jetons hebdomadaires ; révision : **une variante fêlée obtenue avec un membre payé via le Tableau des Offices pour ce boss n'est pas créditée** (01 §8.5) ; le Tableau ne « légalise » plus le portage de prestige | Cordées récurrentes à composition fixe + transferts | Retrait du classement |
| **Noms injurieux** (Accords nommés, Confréries, Testaments, pseudos) | Contenu créé par les joueurs | Filtre + **validation humaine des noms d'Accords** (quelques-uns par mois) ; noms de Confrérie filtrés puis signalables | Signalements (DSA art. 16) | Renommage forcé motivé (DSA art. 17) |
| **DDoS au lancement** | Botteurs ou rivaux (précédent : un DDoS quelques heures après le lancement d'un MMO tactique concurrent en 2024) | IP d'origine cachée derrière le proxy, salle d'attente statique, ouverture par vagues | Métriques réseau | Bascule en salle d'attente, communication pré-écrite |
| **Fraude au paiement** | Cartes volées pour acheter des Contrats de bots | Merchant of Record (absorbe les rétrofacturations) ; Halles fermées 72 h après un premier achat direct | Taux de rétrofacturation par pays | Révocation du Contrat |

### 4.3 Chaîne de sanction (conforme DSA et RGPD)

1. **Détection automatique** (Sentinelle, Économiste) → **mesure conservatoire automatique et visible** : gel du commerce, **retrait du monde** des personnages et des Ombres du compte, étiquette publique « compte suspendu, enquête en cours », sourdine de chat de 24 h maximum. Le joueur reçoit le motif et peut contester tout de suite.
2. **Dossier lisible** généré par l'agent : faits, graphes, replays, score.
3. **Décision humaine** sous 5 jours ouvrés (gel de richesse anormale : revu sous 48 h).
4. **Exposé des motifs** au joueur (DSA art. 17), mention de l'usage d'outils automatisés, voie d'appel.
5. **Appel relu par l'auteur**, jamais par une IA seule.
6. **Vagues hebdomadaires** (révision : des vagues tous les 15 à 30 jours laissaient des bots visibles farmer un mois entier) : les bans définitifs tombent groupés chaque semaine ; un **compteur public hebdomadaire** (comptes gelés, bannis, réintégrés après appel) est publié, et **chaque signaleur reçoit un retour sous 7 jours**. Le gel immédiat suffit à protéger l'économie sans révéler le détail des signaux.

### 4.4 Red team avant l'alpha (porte G2)

Scénarios obligatoires, chacun avec un test automatisé qui doit rester vert :
- 10 comptes jumeaux qui se recrutent en boucle pendant 7 jours simulés ;
- 1 acheteur + 3 comptes gratuits pilotés par script dans la même phase ;
- un bot qui joue les farms avec l'IA gloutonne de `gambits` (on se bat contre sa propre IA) ;
- une mule qui reçoit des osselets de 50 comptes neufs ;
- un client modifié qui envoie des intentions illégales (cases hors portée, Souffle négatif, double validation) ;
- un rejeu de Clip falsifié ;
- un essai de lecture des Accords cachés dans les bundles.

**Critère** : 0 faille exploitable rapportant plus de 1,5 fois le revenu horaire médian. Les bots de charge servent de jeu d'entraînement « bot connu » : **≥ 90 % détectés, < 1 % de faux positifs** sur des sessions humaines (spike S10 de l'étude) **[FAIT pour les seuils]**.

---

## 5. Roadmap

> **Révision : une seule roadmap**, reprise à l'identique par le 01 (§8.1) et le 02 (§4.1). Les dates au-delà de l'accès anticipé sont **internes** : aucune date n'est publiée au-delà de la mise à jour suivante. Les 6 régions, le niveau 60, les Sept Glas et la Grande Négociation sont **inclus dans le Contrat**.

### 5.1 Vue d'ensemble

| Phase | Fenêtre | Objectif | Porte de sortie |
|---|---|---|---|
| **0. Fondations et spikes** | 7 déc. 2026 → 26 fév. 2027 | Lever le bloquant Anthropic ; prouver le plaisir (S1), l'art et le son en moteur (S2), la viralité et le coût d'acquisition (S3) ; tester le nom | **S0** (31 janv.) puis **G0** |
| **1. Prototype jouable en ligne** | Mars → mai 2027 | Une tranche verticale à 4 humains dans les Faubourgs, Ombres et Régie v1, Clip v1 | **G1** |
| **2. Alpha fermée : le MVP, une boucle** | Juin → nov. 2027 | Faubourgs (1-15), 4 classes, phase de cordée, Ombres/Testament/Régie, Veillée, Halles minimales, FR seul | **G2** |
| **3. Contenu de l'accès anticipé et bêta** | Déc. 2027 → août 2028 | Salines et Vergers, 2 donjons, Sonneur et Plieur, familiers, Loge, montures, Allégeance, Arène 2v2, EN et ES, paiements, anti-bot ; Steam Playtest par vagues | **G3** |
| **4. Accès anticipé** | **Septembre 2028** (fenêtre cible, après le Next Fest de juin 2028) | Vagues gratuites d'admission, Contrat à 14,99 € | **G4** à EA+1 mois |
| **5. Vie de l'accès anticipé** | Sept. 2028 → août 2029 | Saison 1, PT-BR, boutique, Guerre des Caveaux, compagnon mobile | Revue trimestrielle |
| **6. Version 1.0** | Sept. 2029 (cible interne) | Ville-Rente, Passeur et Médium, Lucarne et Pronostics, Arène 4v4, tablette, Contrat à 19,99 € | **G5** |
| **7. Après la 1.0** | Interne, jamais daté en public | Hospices (1.0 + 6 à 9 mois), Clocher sans fond et Piquet (1.0 + 12 à 18 mois) ; extensions hors de l'arc ensuite | Revue semestrielle |

### 5.2 Phase 0 : fondations et spikes (12 semaines)

| Semaine | Livrable | Critère |
|---|---|---|
| 1 | Questions écrites à Anthropic (usage commercial) et à Clockwork Labs (8 questions de licence, dont la fin de vie, §6.4) ; recherche d'antériorité et **test oral et de recherche du nom dans 4 langues** (FR, EN, ES, PT-BR), avec 3 noms de rechange ; mesure du plafond Ultra (5 jours) | Réponses archivées ; nom retenu ; ≥ 2,5 agents × 35 h |
| 1 | Squelette du monorepo, CI, lexique interdit, `rules` v0 (grille, ligne de vue, Souffle, Pas) | CI verte |
| **≤ 8 (31 janv.)** | **S0, porte bloquante** : réponse d'Anthropic ; sinon budget (b) chiffré sur le coût mesuré par session et arbitrage de l'utilisateur (§3.7, §8.4) | Décision écrite |
| 1-5 | **S1 « La Barque et la Veillée »** (formes blanches) : une rencontre de donjon en **quatre bras** A (séquentiel), B (phase de cordée), C (1 humain + 2 Ombres autonomes), **D (1 humain qui pilote 2 personnages, Régie)**, plus un **bras à latence injectée** (50, 150, 250 ms, gigue comprise) ; **au moins 24 joueurs en intra-sujet** | B préféré à A par **≥ 65 %** ; inactivité **≤ 20 %** ; chaos **≤ 3/5** ; stress **≤ 2,5/5** et **≤ 3/5 pour le quartile le plus lent** ; « j'ai dû me dépêcher » **≤ 25 %** ; C « viable mais moins bien qu'avec des humains » pour **≥ 70 %** ; D « agréable » pour **≥ 60 %** ; « impression de jouer avec des bots » **≤ 20 %** ; compréhension sans aide après 10 min **≥ 70 %** ; cases perdues à 250 ms **≤ 5 %** de plus qu'à 50 ms |
| 1-6 | **S2 « Art et son en moteur »** (02 §9.9) : deux marionnettes animées à 60 i/s, scène de combat des Salines, Port-Glas en vidéo, line-up, spike audio ; **au moins 50 répondants de 28 à 41 ans issus du genre**, panels ES/LatAm, BR et US | **≥ 70 %** « premium » ; **≤ 25 %** « enfantin ou mobile » ; **≥ 90 %** de reconnaissance des classes ; **0** lecture d'appropriation ou de connotation ; mesure des sessions et minutes de revue par asset |
| 3-6 | Spikes techniques : tranche verticale, charge au profil réaliste (§1.4), déterminisme (Node, JSC, SpiderMonkey, 3 navigateurs), simulateur, perf client, ombres par pièce à 100 marionnettes | p95 < 100 ms ; décisions d'Ombre < 300 ms au p95 ; 0 désynchronisation ; 60 FPS |
| 6-11 | **S3 Clip jouable + fake door + test d'acquisition** (§9.2) : 10 Clips publiés, landing en FR, EN et ES à 3 variantes, **500 à 1 000 € de publicité payante** pour mesurer un coût par compte réel | **≥ 35 %** des ouvertures jouent le tour ; **≥ 5 %** laissent un e-mail ; **≥ 2 000 e-mails** ; coût par e-mail mesuré ; question de la prémisse ; question « enfantin ou mobile » |
| 12 | Synthèse, recalcul du calendrier sur les débits mesurés, décision G0 | — |

**Ordre imposé** : S0 avant le code de production ; S2 avant S3. La landing ne montre **que** des rendus du moteur validés par S2. Si S2 échoue et qu'on bascule sur l'hybride, la divulgation change (« bases générées par IA ») : il faut le savoir **avant** la première image publique. La page « Comment ce jeu est fait », avec les 12 images d'exploration divulguées (02 §9.6), est en ligne **avant** la landing.

**Statistiques des portes** (révision) : tailles minimales fixées (S1 ≥ 24 en intra-sujet, S2 ≥ 50, G1 ≥ 30 testeurs dont la moitié recrutés hors de la communauté acquise). **Zone grise** (à moins de 5 points d'un seuil) : on corrige et on **refait le test**, on ne pivote pas sur un bruit.

**Arbre de décision G0** :

| Résultat | Décision |
|---|---|
| S0, S1, S2, S3 passent | GO phase 1 |
| S0 : pas de confirmation et budget (b) refusé par l'utilisateur | **Arrêt** ou réduction du périmètre au prototype non commercial, en attendant une réponse |
| S1 : B < 65 % contre A | La phase de cordée n'est pas un plaisir : on garde l'architecture, on teste en 2 semaines un tour d'équipe « par initiative groupée » ; si échec, reprise du concept |
| S1 : C ou D préférés à B | On **réduit les Ombres et la Régie avant toute autre ligne de code** (1 compagnon max, efficacité 70 %) et on relance S1 |
| S1 : stress > 2,5 ou quartile lent > 3 | Bougie à 40 s, réservation fantôme renforcée, relance |
| S1 : « jouer avec des bots » > 30 % | Les Ombres sortent de l'accroche ; renfort de la Veillée et des Attroupements |
| S2 échoue sur « premium » ou « enfantin » (deux fois) | Style graphique durci assumé, ou bascule sur le pipeline hybride de P2 avec nouvelle divulgation, S2 rejoué |
| S2 : lecture d'appropriation ou de connotation | Refonte iconographique, panel rejoué ; aucune communication avant |
| S3 : < 35 % jouent le tour | Refonte de l'ouverture du Clip (objectif, tutoriel d'un écran) |
| S3 : > 20 % associent la prémisse à une œuvre existante | Bascule sur l'angle du « Rachat » (02 §1.1) |
| S3 : < 2 000 e-mails, toutes variantes | **Arrêt ou reconcept** : l'accroche ne prend pas ; P2 redevient candidate |
| Licence SpacetimeDB floue | Maincloud pour le MVP + prototype Colyseus |

### 5.3 Phase 1 : prototype jouable en ligne (mars → mai 2027, ~700-900 sessions)

**Contenu** : Port-Glas en squelette (quai, Agence), les Faubourgs (niveaux 1-10), 2 classes (Porteuse, Notaire), 8 monstres, phase de cordée en ligne à 4 humains, Ombres + Testament v1, **Régie v1**, « Appeler du renfort », Clip v1 depuis un vrai combat, chat FR + 12 pings.

**Jalons mesurables** :
- 30 testeurs Discord (dont la moitié hors de la communauté acquise), 1 session de 2 h par semaine ;
- 10 000 combats rejoués sans désynchronisation ;
- charge : p95 < 100 ms au profil réaliste, RAM stable sur 30 min ;
- premier combat en < 90 s depuis l'URL.

**G1 (fin mai 2027)** : médiane de session ≥ 25 min ; **≥ 60 %** des testeurs veulent rejouer la semaine suivante ; ≥ 50 % ont recruté une Ombre ou utilisé la Régie ; ≥ 30 % des Ombres ont été recrutées par un tiers pendant l'absence de leur propriétaire ; « impression de jouer avec des bots » ≤ 20 % ; compositeur engagé ou repli décidé (02 §10). Échec → 4 semaines d'itération, puis nouvelle porte.

### 5.4 Phase 2 : alpha fermée, le MVP d'une seule boucle (juin → nov. 2027)

**Contenu (révision : une boucle à prouver, pas trente systèmes)** : Port-Glas utile (quai, Agence, Coulisses, Veillée, Halles minimales), **les Faubourgs complets (niveaux 1-15)**, **4 classes** (Porteuse, Pleureuse, Embaumeur, Notaire), phase de cordée, 10 Accords publics, Ombres, Testaments et Régie, Veillée et Attroupements, Halles minimales, chat **FR seul** avec pings, Confréries de base, chaîne de quêtes des Faubourgs, encyclopédie générée depuis les données, Clip jouable v1. **Pas** de donjon, de Barque, d'Accords cachés, de Mont-de-Piété ni de Momentomètre automatique.

**Jalons** :
- juin 2027 : **page Steam « Coming Soon »** en FR et EN dès la DA verrouillée par S2 ([acquisition-lancement](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT pour la règle]**, langues de l'accès anticipé annoncées honnêtement (FR, EN, ES ; PT-BR plus tard) ; montage F2P + DLC validé par Valve (§1.7) ;
- juillet : 100 testeurs ; septembre : 300 ;
- red team complète (§4.4) ;
- simulation économique sur 180 jours dans les bornes.

**G2 (fin novembre 2027)** :

| Critère | Seuil |
|---|---|
| Rétention des testeurs J7 | ≥ 40 % |
| Rétention **J30** des testeurs sur le contenu disponible | ≥ 25 % |
| Donjons de quête et combats d'élite joués à ≥ 2 humains (**éliminatoire**) | **≥ 40 %** |
| Stress de la phase de cordée (tous / quartile lent) | ≤ 2,5 / ≤ 3 sur 5 |
| **Heures de jeu avant épuisement** du contenu de l'alpha (vétérans) | mesurées, puis projetées sur le contenu de l'EA : **≥ 120 h** attendues |
| Ratio puits/robinets simulé | 0,90-1,00 |
| Failles red team ouvertes | 0 |
| Wishlists | ≥ 10 000 |
| Discord | ≥ 3 000 membres |

### 5.5 Phase 3 : contenu de l'accès anticipé et bêta (déc. 2027 → août 2028)

**Contenu ajouté** : Salines (13-25) et Vergers (22-35), **2 donjons** (Pension des Tilleuls, Pressoir de la Ligue) et leurs **Échelons**, **Sonneur** et **Plieur**, **familiers**, **Loge personnelle**, **montures**, **Rituel d'Association**, **Allégeance** et Chantiers concurrents, **Arène 2v2**, Nuit des Testaments hebdomadaire, 4 Accords cachés, Barque, Mont-de-Piété, Tableau des Offices, objets nommés ; **EN et ES complets** (transcréation native) ; paiements Steam et Paddle en mode test, porte gratuite et Pass de bande ; Sentinelle et Économiste en conditions réelles ; Permanence à la Veillée ; polissage.

**Vagues de Steam Playtest** (à partir de mars 2028) : week-ends de 48 h, 500 → 2 000 → 5 000 joueurs, invitations d'amis activées (1 à 3 par joueur), ciblage FR/BE/CH/CA puis ES/LatAm puis anglophones ([acquisition-lancement §2](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT pour l'outil]**. Le Playtest ne peut pas être payant **[FAIT]**.

**Steam Next Fest** : un jeu n'y participe qu'une fois, la démo publique est obligatoire (la porte gratuite en tient lieu), et le jeu ne doit pas sortir avant la fin du festival **[FAIT]**. Règle : **Next Fest de juin 2028**, accès anticipé en **septembre 2028** (la rentrée est un bon moment pour le public FR). Si les wishlists dépassent 50 000 avant, on ne change pas la date : on ne raccourcit pas la production.

**Test de charge à au moins 10× le pic avant toute annonce de date** : pic attendu = 10 à 20 % des préinscrits actifs, soit 2 000 à 4 000 simultanés pour 20 000 préinscrits → **test à 40 000 bots** **[CALCUL]**.

**G3 (fin août 2028)** :

| Critère | Seuil |
|---|---|
| Rétention de cohorte J7 pendant les tests | ≥ 40 % |
| Testeurs qui invitent au moins un ami | ≥ 30 % |
| Incidents de perte de données | 0 |
| Restauration chronométrée | < 1 h, perte < 5 min |
| Charge | 10× le pic attendu tenu, 0 violation d'invariant |
| Préinscrits actifs | **≥ 20 000** |
| Wishlists | ≥ 50 000 (≥ 30 000 minimum, sinon report de l'EA) |
| Intention d'achat déclarée du Contrat (Playtest) | ≥ 25 % « certainement » ou « probablement » |
| Bots de test détectés / faux positifs | ≥ 90 % / < 1 % |
| Temps humain | ≤ 45 h/semaine sur les 8 dernières semaines |

### 5.6 Phase 4 : accès anticipé (septembre 2028)

- **Admission par vagues gratuites et tirées au sort** parmi les préinscrits (aucune priorité payante) **[FAIT pour la doctrine]**.
- **Contrat au prix fondateur de 14,99 €** pendant toute la durée de l'accès anticipé (révision : le contenu reste plus court qu'un jeu fini ; on le dit et on le prix en conséquence). Il passe à 19,99 € à la 1.0 ; les fondateurs ne paient jamais la différence.
- Patch quotidien pendant 2 semaines, puis hebdomadaire.
- Contenu : Port-Glas + 3 zones (niveaux 1-35), 2 donjons, 6 classes, Allégeance et Arène 2v2, collection (familiers, Loge, montures).

**G4 (EA + 1 mois)** :

| Critère | Seuil | Si raté |
|---|---|---|
| J30 de la cohorte payante | ≥ 25 % (cible 30 %) | Gel des nouveautés, chantier rétention |
| J30 de la cohorte gratuite | ≥ 7 % | Revoir le parcours de la porte gratuite |
| Moyenne du mois 2 / mois 1 (simultanés) | ≥ 60 % | Pas de campagne avant correction |
| Avis Steam (toute la population, application gratuite) | ≥ 80 % (cible 85 %) | Gel des nouveautés |
| Remboursements du DLC Contrat | ≤ 5 % | Enquête parcours d'achat |
| Conversion porte gratuite → Contrat sous 30 jours | ≥ 8 % (cible 10 %) | Revoir la frontière gratuite / payante |
| Donjons à ≥ 2 humains | ≥ 40 % | Plafond d'Ombres et de Régie réduit (préavis de 2 semaines) |

Benchmarks : cohorte fondatrice payante J1 ≥ 65 %, J7 ≥ 45 %, J30 ≥ 25-30 %, J90 ≥ 15 % ; cohorte gratuite J1 35-40 %, J7 15-20 %, J30 7-10 % ([retention-progression](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)) **[FAIT pour les cibles de l'étude]**.

### 5.7 Phase 5 : vie de l'accès anticipé (septembre 2028 → août 2029)

| Date | Contenu | Pourquoi à ce moment |
|---|---|---|
| EA + 0 à 2 sem. | Patchs quotidiens, première Promotion mensuelle, première Nuit des Testaments | Stabilité, rapport d'absence spectaculaire |
| **EA + 3 (déc. 2028)** | **Saison 1 « La Mort reprend du service »** (KO définitif pour les personnages de saison, Halles de saison séparées), nouvel Échelon | C'est le moment où les courbes tombent à 10-17 % du pic ([acquisition-lancement](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT]** |
| EA + 5 (fév. 2029) | **Boutique de cosmétiques** (révision : jamais dans les 3 semaines qui suivent un lancement de saison) | Ne pas confondre le pic de saison et la vente |
| EA + 6 (mars 2029) | **PT-BR** complet ; **Caveau de Confrérie et Guerre des Caveaux** ; compagnon mobile PWA ; le Faire-part (un Clip officiel tous les 10 jours) | Le Brésil, le conflit de guildes, les notifications |
| EA + 9 | Saison 2 ; troisième donjon (élite des Salines) | Rythme |
| EA + 12 (sept. 2029) | 1.0 | — |

### 5.8 Phase 6 : version 1.0 (septembre 2029, cible interne)

- **Ville-Rente** (32-45) et son Glas, **Passeur** et **Médium**, **Lucarne et Pronostics** (sur adhésion, après l'avis de l'avocat sur la classification, §11.6), **Arène 4v4** si la file 2v2 le justifie, **portage tablette** (Capacitor, porte G6), Contrat à 19,99 €.
- Moment marketing : chez Project: Gorgon, la 1.0 a multiplié les simultanés par 10 à 15 ([faisabilite-mmo-solo](../../etude/05-tech-ia/faisabilite-mmo-solo.md)) **[FAIT]**.

**G5 (1.0 + 3 mois)** : plancher du mois 4 ≥ 20 % du pic ; **≥ 2 000 payants actifs** (central de l'étude à 12 mois) ; plancher d'acquisition ≥ 2 600 comptes/mois ; trésorerie ≥ 6 mois de coûts fixes. Si raté : recentrage sur la rétention et l'acquisition, cadence des régions ralentie et annoncée comme telle ; règle d'arrêt du §7.5.

**Après la 1.0** : Hospices infinis (1.0 + 6 à 9 mois), Clocher sans fond et Piquet (1.0 + 12 à 18 mois), cadence recalculée à chaque région sur le débit mesuré. **Extensions** : seulement **après** le Clocher, à 14,99 € au plus, et seulement pour du contenu **hors de l'arc** des Sept Glas (régions X1 à X4, 02 §4.1). Les 6 régions restent incluses dans le Contrat.

### 5.9 Phase 7 : mobile

| Étape | Date | Contenu | Porte |
|---|---|---|---|
| Interface tactile d'abord | Dès le MVP | UI DOM à cibles de 44 px, aucun survol obligatoire, appui long = survol | Test d'utilisabilité tactile sur tablette à chaque porte |
| Compagnon PWA | EA + 6 (mars 2029) | Rapport d'absence, édition du Testament, Permanence à la Veillée (web push), Clips, Halles en lecture | ≥ 30 % des actifs l'installent ; J30 des installés ≥ 1,3× celui des non-installés |
| **Portage tablette** (Capacitor) | **Visé à la 1.0** (révision : 2030 était trop tard) | Jeu complet, UI tactile | **G6** : ≥ 30 FPS sur Android milieu de gamme 2024 ; test d'utilisabilité tactile ≥ 70/100 ; marge acceptable après les règles d'achat des stores **[À VÉRIFIER au moment de la décision]** |
| Téléphone | Après la tablette | Interface verticale dédiée | Même porte |

Le mobile est la plateforme la plus stable de l'écosystème installé (~60 000 DAU sur la version tactile) ([taille-marche](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)) **[FAIT]**. Les notifications web push des PWA installées fonctionnent sur iOS depuis iOS 16.4 : le compagnon ne passe par aucun store.

---

## 6. Modèle économique

### 6.1 Le modèle retenu

| Élément | Règle |
|---|---|
| **Porte gratuite** (permanente, partagée) | Port-Glas + les Faubourgs (niveaux 1-15), Ombres, Régie, Veillée, Bandes, Halles avec plafond hebdomadaire (levé par l'ancienneté et la réputation, jamais par un achat), Clips jouables. Le personnage est conservé à l'achat. Sur Steam : application gratuite. |
| **Contrat** (DLC Steam ou achat direct) | Une fois, par humain, tous personnages. **14,99 € TTC pendant l'accès anticipé (prix fondateur), 19,99 € à la 1.0.** Ouvre tout le monde existant et **tout l'arc** : les 6 régions, le niveau 60, les Sept Glas, la Grande Négociation. |
| Prix régionaux | Accès anticipé : ES ~11,99 € ; LatAm ~7,49 $ ; BR ~R$ 29,90. À la 1.0 : ES ~14,99 € ; LatAm ~9,99 $ ; BR ~R$ 39,90. Base : recommandations régionales de Steam |
| **Pass de bande** | Un détenteur du Contrat emmène jusqu'à **3 amis non acheteurs** partout pendant ses sessions. Ils gardent tout s'ils achètent ; s'il se déconnecte, ils finissent leur session dans la zone (01 §12.9). |
| **Extensions** | Seulement après le Clocher sans fond, au plus une par an, **14,99 € au plus**, uniquement pour du contenu **hors de l'arc** des Sept Glas. Le Pass de bande permet toujours de grouper avec un ami qui n'a pas l'extension. |
| **Cosmétiques** | En euros, à partir de EA+5, jamais dans les 3 semaines d'un lancement de saison. Aucune monnaie premium, ≥ 50 % du catalogue gagnable en jeu, aucun hasard, aucune limite de temps, **aucun objet qui ressemble à du prestige** (pas de liseré d'Ombre, pas de titre). |
| **Cercle des Mécènes** (révision, à valider par le fake door) | **4,99 €/mois**, facultatif, purement cosmétique : nom aux crédits, tampon de mécène, vote sur le thème du prochain lot de cosmétiques **gagnables**. Aucun accès, aucun confort, aucun objet exclusif à durée limitée. C'est le revenu récurrent qui manquait au modèle, sans vendre l'accès. |

### 6.2 Pourquoi ce modèle (les données)

1. **L'achat bas domine les simulations de l'étude.** Modèle A (achat + abonnement optionnel) : +237 k€ de trésorerie à M24 ; modèle C (achat + saisons + cosmétiques) : +173 k€ ; modèle B (F2P + abonnement) : +51 k€ ([unit-economics §3](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT, tableur]**. Lendemort est un modèle C avec une porte gratuite : sans abonnement, parce que la charte interdit de vendre du confort et que l'abonnement est la couche que les joueurs du genre associent à « payer pour jouer normalement ».
2. **Le prix d'entrée filtre** : les bots, la fraude et les curieux (durée médiane de 1 à 12 h pour les MMO F2P contre 28 à 90 h pour les premium) ([retention-progression](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)) **[FAIT]**.
3. **La zone gratuite convertit quand c'est une vraie tranche du jeu** (14 % chez RuneScape, 17-25 % au premier âge d'or du MMO tactique installé), et mal quand elle ressemble à une démo verrouillée ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT]**.
4. **25 % des achats sont motivés par « mes amis y jouent »** ([ce-que-veulent-les-joueurs](../../etude/00-synthese/ce-que-veulent-les-joueurs.md), repris par c4) **[FAIT]** : le Pass de bande transforme chaque acheteur en recruteur.
5. **Le marché Steam du RPG tactique a un prix médian de 9,75 €** (P75 15,79 €) ([taille-marche](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)) **[FAIT]**. 19,99 € place Lendemort en haut du marché, au niveau de Hytale (20 $) : c'est un service vivant, pas un jeu fini. Révision : pendant l'accès anticipé, le prix fondateur de **14,99 €** reconnaît que le contenu est encore incomplet (critique « on fait déjà payer l'accès anticipé »).
6. **Plus le modèle est simple, plus la confiance est forte** ; changer de modèle en cours de vie ne rattrape jamais une mauvaise acquisition (Wakfu) ([unit-economics, patterns](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT]**.

### 6.3 Ce qui est vendu, ce qui ne l'est JAMAIS

| Vendu | Jamais vendu |
|---|---|
| Le Contrat (accès au monde, une fois) | Puissance, statistiques, équipement |
| Les extensions (au plus 1 par an, ≤ 14,99 €) | XP, boosts, butin, « mains absentes » contournées |
| Des cosmétiques à prix fixe en euros (tenues de papier, dentelles de Confrérie, poses de Clip, thèmes de Testament, décorations de Loge non prestigieuses) | Ombres, emplacements d'Ombre, emplacements de personnage, sacs, classes |
| Le **Cercle des Mécènes** (4,99 €/mois, cosmétique, §6.1) | Confort (téléportation, file prioritaire, stockage) |
| | **Prestige** : liserés d'Ombre, titres, Épitaphes, variantes fêlées, montures, familiers (tous uniquement gagnables) |
| | Levée des plafonds d'échange de la porte gratuite |
| | Monnaie de jeu, monnaie premium, jeton échangeable |
| | Accès anticipé, priorité de file, vagues payantes |
| | Hasard payant sous toute forme (directe ou indirecte) |
| | Résurrection en Saison 1, protection du KO |
| | Données des joueurs, publicité |

**Pourquoi aucun jeton échangeable (type PLEX ou Bond)** : il subventionne le multicompte, « poison spécifique » du genre, et ne tue le marché noir que si son taux est meilleur que celui des sites illégaux, ce qui n'est pas le cas chez l'installé en 2026 (écart de 1 à 10, voire 1 à 100 selon des joueurs) ([economie-mmo](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)) **[FAIT + OPINION MAJ.]**. Lendemort n'a de toute façon rien de décisif à vendre au marché noir : prestige à budget égal, Mérites liés.

### 6.4 La charte publique (à signer avant l'EA)

1. Aucun hasard payant, jamais.
2. Aucune monnaie premium ; tous les prix en euros (ou devise locale) affichés.
3. Jamais de vente de puissance, d'XP, de butin, d'Ombres, d'emplacements, de confort ou d'accès anticipé.
4. Au moins 50 % des cosmétiques gagnables en jeu.
5. Pas de minuteur artificiel ni d'offre limitée dans le temps.
6. **Tout l'arc du jeu est inclus dans le Contrat** : les 6 régions, le niveau 60, la quête des Sept Glas et la Grande Négociation. Au plus une extension payante par an, à 14,99 € au plus, seulement pour du contenu hors de cet arc ; le contenu antérieur reste inclus.
7. Un humain = un client.
8. Jamais de suppression d'un compte payant (voir la nuance RGPD au §11.4).
9. **Plan de fin de vie** : préavis de 12 mois, puis publication des données de personnage, des outils et d'un serveur auto-hébergeable **dans les limites de la licence du backend en vigueur** (révision : SpacetimeDB est sous licence BSL avec une seule instance gratuite en production ; la question est posée à Clockwork Labs, et un **adaptateur Colyseus** est maintenu comme cible de fin de vie si la licence ne permet pas à des tiers d'héberger le serveur).
10. Patchs publiés avec leurs simulations, préavis d'au moins 2 semaines, remboursement à 100 % des achats rendus caducs.
11. Bulletin de la Caisse mensuel : revenus, coûts, nombre de joueurs présents et absents.

Cet engagement protège juridiquement (Stop Killing Games, Digital Fairness Act en préparation) **et** sert de marketing ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) **[FAIT]**.

### 6.5 Contrat, abonnement, mécénat : règle de décision

Le fake door (§9.2) mesure l'intention d'achat du Contrat, l'intérêt pour le Cercle des Mécènes, et, en question fermée, la préférence pour un abonnement d'accès à 6,99 €/mois. La première version testait l'abonnement comme bras complet ; le modèle simulé (§7) montre que son régime mensuel est meilleur mais que la charte (« un abonnement qui conditionne l'accès est une aubaine pour les bots ») et la confiance plaident pour le Contrat. Révision : le revenu récurrent vient du **mécénat cosmétique**, pas de l'accès.

| Mesure du fake door | Décision |
|---|---|
| Intention « certainement ou probablement » pour le Contrat à 14,99 € ≥ 25 % | Contrat confirmé |
| Intérêt pour le Cercle des Mécènes ≥ 5 % des inscrits | Mécénat lancé à EA+5 avec la boutique |
| Préférence pour l'abonnement d'accès > 60 % **et** intention B ≥ 0,7 × intention A | La charte est réécrite **avant** sa signature, avec un abonnement d'accès et la même porte gratuite ; décision soumise à l'utilisateur |

**Limite** : un fake door mesure une intention, pas un paiement. La décision est confirmée en Playtest par les précommandes réelles (si Valve les permet sur un DLC, §1.7).

---

## 7. Projections

> **Révision (critique bloquante).** La première version annonçait un central de « ~14 800 Contrats » à EA+36, présenté comme l'atteinte de l'objectif « 12 000 à 20 000 payants ». C'était un **changement d'unité** : des achats uniques **cumulés** comptés comme des payants, alors que l'étude parle de **payants actifs**. Elle réutilisait aussi les probabilités de l'étude (35/55/10) pour des scénarios différents, et son optimiste (764 000 comptes) dépassait le marché adressable. Les projections sont refaites ci-dessous **dans l'unité de l'étude**, avec un modèle recalé pour **retomber sur les scénarios de l'étude**, et en montrant ce qu'il faut pour les atteindre.

### 7.1 Unités et hypothèses [CALCUL, modèle mensuel maison ; tous ses paramètres sont listés ici pour qu'il soit rejouable]

- **Payants actifs** (l'unité de l'étude) : détenteurs du Contrat actifs dans le mois, mécènes compris. **Contrats cumulés** : achats uniques depuis l'EA, affichés à part, jamais présentés comme des payants.
- **Comptes créés** : A0 au mois 1 de l'EA, puis ×0,6 par mois jusqu'à un **plancher** mensuel ; pics : +15 % de A0 à chaque saison (tous les 3 mois), +60 % de A0 à la 1.0 (EA+12), +25 % de A0 à EA+24. **[HYPOTHÈSE]** : aucun de ces chiffres n'est sourcé par un comparable sans marque ; ils sont **choisis pour retrouver les scénarios de l'étude** (§7.2), et c'est leur faisabilité qui est le vrai pari.
- **Conversion** porte gratuite → Contrat : 7 % (pessimiste), 10 % (central), 12 % (optimiste).
- **Activité des acheteurs** : part active k mois après l'achat = 15 % + 85 % × 0,78^k (≈ 55 % à 3 mois, 23 % à 12 mois, 16 % à 24 mois) **[HYPOTHÈSE, calée sur les entonnoirs J30-J90 de l'étude]**. Comptes gratuits : 3 % + 97 % × 0,45^k.
- **Net par Contrat** après TVA, commission (75 % Steam), 3 % de remboursements : **~7,8 €** au prix fondateur (14,99 €), **~10,3 €** à 19,99 € ; moins **6 %** de commission créateurs (20 % du net sur 30 % des ventes) et **3 %** de partage de revenus du compositeur.
- **Mécénat** à partir de EA+4 : 6 % des payants actifs à 4,99 € (~3,4 € nets). **Cosmétiques** à partir de EA+5 : 2 % des actifs mensuels × 6 € (~4,1 € nets). **Extension** : aucune avant le Clocher ; un pic de 25 % des payants actifs à EA+24 correspond à la région 5 « événement » (cosmétiques de lancement), pas à une vente d'accès.
- **Prélèvements** : 21,2 % de l'encaissé (méthode de l'étude). **Coûts fixes** après lancement : ~1 300 €/mois + 0,05 € par actif mensuel (§8.1).
- **Avant lancement** : 21 mois (décembre 2026 → août 2028), **~26 k€ hors salaire** (budget (a), §8.1) ; ~68 k€ avec 2 000 €/mois pour le dev.
- **Probabilités** : l'étude donne 35/55/10 **pour un angle « Dofus 1.29 réinventé » relayé par les créateurs**, que la charte de P1 interdit à juste titre. Sans cet angle, la proposition retient **45/45/10** **[ESTIMATION de la proposition]**.

### 7.2 Trois scénarios, recalés sur l'étude

| Indicateur | Pessimiste (45 %) | Central (45 %) | Optimiste (10 %) |
|---|---|---|---|
| Cible de l'étude (payants actifs à 12 / 36 mois) | 300 / 250 | 2 000 / 3 500 | 12 000 / 20 000 |
| Ce qu'il faut : comptes créés au mois 1 / plancher mensuel / conversion | 3 000 / 250 / 7 % | **12 000 / 2 600 / 10 %** | 60 000 / 11 500 / 12 % |
| **Payants actifs à EA+12 / EA+36** | **~225 / ~335** | **~2 000 / ~3 300** | **~11 200 / ~18 200** |
| Contrats cumulés à EA+12 / EA+36 | ~700 / ~1 550 | ~5 200 / ~13 900 | ~30 000 / ~78 000 |
| Comptes créés cumulés à EA+36 | ~22 000 | ~139 000 | ~650 000 (exige le marché anglophone et hispanophone, au-delà du SAM francophone de 250 à 550 k humains) |
| Actifs mensuels (MAU) à EA+36 | ~1 450 | ~11 500 | ~55 000 |
| **Revenu net mensuel disponible pour le dev** (après coûts fixes, hors salaire) à EA+12 / +24 / +36 | −1 150 / −1 110 / −1 100 € | **+570 / +1 170 / +1 280 €** | +8 650 / +11 800 / +12 400 € |
| Trésorerie à EA+36, hors salaire (avant lancement inclus) | **−60 k€** | **+42 k€** | **+568 k€** |
| Trésorerie à EA+36, avec 2 000 €/mois depuis déc. 2026 | −174 k€ | **−72 k€** | +454 k€ |
| Comparable | Médiane des MMO tactiques Steam | Project: Gorgon 1.0, une vague de serveur frais à ~5 % | Monsters & Memories, effet Hytale |

**Espérance pondérée à EA+36 : ~3 450 payants actifs** (l'étude donne ~4 000 avec un angle que nous n'avons pas) et **~+49 k€ de trésorerie hors salaire**, tirée par la queue optimiste **[CALCUL]**.

**Lecture honnête** :
- **L'ambition du cadrage (12 000 à 20 000 payants actifs) est le scénario optimiste, à ~10 % de probabilité.** Le dossier ne la présente plus comme le central.
- **Le central fait vivre le jeu, il ne fait pas vivre le dev** : ~1 300 € nets par mois en régime, pas de quoi payer un salaire de 2 000 €. Avec salaire, le central est **déficitaire de ~72 k€** à EA+36.
- **Le pessimiste coûte ~60 k€ hors salaire** : c'est le prix maximal du pari si l'on applique la règle d'arrêt (§7.5).
- **Ce qui décide** n'est pas le prix, c'est le **plancher d'acquisition** : le central exige 2 600 comptes créés **chaque mois, à vie**, sans publicité payante prouvée. C'est le chiffre à prouver en S3 (coût par compte) et à G5.

### 7.3 Abonnement d'accès, pour mémoire

Même entonnoir, abonnement à 6,99 €/mois (~4,18 € nets), conversion 6 %, churn mensuel 15 % : le régime mensuel du central serait d'environ **+2 500 €**, au prix de la charte (un abonnement d'accès est une aubaine pour les bots et la couche que les joueurs du genre associent à « payer pour jouer normalement ») **[CALCUL, modèle de la première version]**. La proposition garde le Contrat et ajoute le mécénat cosmétique ; la règle du §6.5 peut renverser ce choix avant la signature de la charte.

### 7.4 Sensibilités (scénario central, trésorerie cumulée de EA+1 à EA+36, hors avant-lancement et hors salaire)

| Variante | Trésorerie | Écart | Payants actifs à EA+36 |
|---|---|---|---|
| Central | +68 k€ | — | ~3 300 |
| **Plancher de 1 300 comptes/mois** | +33 k€ | **−35 k€** | ~2 200 |
| **Plancher de 5 200 comptes/mois** | +143 k€ | **+75 k€** | ~5 600 |
| Conversion 7 % | +34 k€ | −34 k€ | ~2 300 |
| Conversion 13 % | +103 k€ | +35 k€ | ~4 300 |
| Sans Cercle des Mécènes | +55 k€ | −13 k€ | ~3 300 |

**Conclusions** :
1. **Le plancher d'acquisition mensuel est le premier levier** (~+35 k€ sur 36 mois par tranche de 1 300 comptes par mois). Il dépend du Clip jouable, du Faire-part, des Promotions mensuelles, des créateurs ES et BR, et du marché anglophone ouvert dès l'EA.
2. **La conversion vient ensuite** (~±11 k€ par point).
3. **Le mécénat cosmétique** pèse ~+500 €/mois en régime central : c'est ce qui sépare un régime à +770 € d'un régime à +1 280 €.
4. **La publicité payante** n'est rentable que si le coût par compte créé reste sous ~0,75 € (net par Contrat × conversion). Le test de 500 à 1 000 € du fake door mesure ce coût ; s'il est au-dessus, le modèle repose entièrement sur la viralité, et on le dit.

### 7.5 Seuils de rentabilité et règle d'arrêt

| Seuil | Contrats par mois (sans mécénat ni cosmétiques) | Équivalent |
|---|---|---|
| Couvrir ~1 300 € de coûts fixes | **~175** | ~1 750 comptes créés par mois à 10 % |
| Coûts + 2 000 € nets pour le dev | **~450** | ~4 500 comptes créés par mois à 10 % |

Net par Contrat à 19,99 € après commissions, partage de revenus et prélèvements : 10,3 × 0,94 × 0,97 × 0,788 ≈ **7,4 €** **[CALCUL]**.

**Règle d'arrêt (révision)** : si, à **EA+12**, les payants actifs sont **sous 800** **et** le résultat mensuel est **négatif deux trimestres de suite**, le plan de fin de vie s'enclenche (préavis de 12 mois, charte §6.4), sauf décision contraire écrite de l'utilisateur au vu des chiffres. À **G5** (1.0 + 3 mois), sous 2 000 payants actifs, aucune nouvelle région n'est engagée avant d'avoir remonté le plancher d'acquisition.

---

## 8. Budget mensuel et financement

### 8.1 Budget par phase (€ HT par mois, sauf mention)

| Poste | Spikes (déc. 26 → fév. 27) | Prototype + alpha (mars → nov. 27) | Contenu EA + bêta (déc. 27 → août 28) | Après lancement |
|---|---|---|---|---|
| Claude Ultra (200 $) | 185 | 185 | 185 | 185 |
| **Budget (b) seulement** : API sous Commercial Terms si Anthropic ne confirme pas (§3.7) | (+700-1 000) | (+2 000-4 000) | (+2 000-4 000) | (+1 000-1 800) |
| Hetzner Cloud (dev) / AX42 (calcul : staging, CI, simulations) | 10-40 | 99 | 99 | 99 |
| AX102 (prod) | — | — | 259 (à partir de mars 2028) | 259 |
| Réplique de bascule chez un autre fournisseur | — | — | 40-60 | 40-60 |
| Seconde machine de calcul (si la file CI le mesure nécessaire) | — | — | 0-99 | 0-99 |
| Cloudflare, R2, domaine, e-mail, sauvegardes externes | 5 | 15 | 30 | 40 |
| Transcréation EN et ES (lissée), puis PT-BR et textes vivants | — | — (FR seul) | 600-900 | 0-300 |
| Comptabilité (micro puis SASU) | 0-40 | 0-40 | 80-200 | 80-200 |
| RC professionnelle | — | 40 | 40 | 40 |
| Compositeur (partage de revenus, ~3 % du net) | 0 | 0 | 0 | proportionnel |
| Panels rémunérés des spikes (≥ 50 répondants pour S2) | ~300 une fois | — | — | — |
| Test d'acquisition payante | 500-1 000 une fois (S3) | — | 300-600 (Playtest) | sur décision, si coût par compte < 0,75 € |
| Images d'exploration (fal, 12 générations, conception, 04) | **quelques dollars une fois, déjà dépensés** | — | — | — |
| Variable (0,05 €/actif) | — | — | — | 50-3 000 |
| **Total indicatif, budget (a)** | **~200-280** (+ ~1 k€ une fois) | **~340-380** | **~1 300-1 850** | **~1 300 (central)** |

**Frais ponctuels** (~6 k€ au total avant l'EA) : dépôt de marque INPI (~190 € pour une classe **[À VÉRIFIER]**) puis EUIPO (de l'ordre de 850 € pour une classe **[À VÉRIFIER]**), consultation d'avocat (300-800 €), relecture des CGU/CGV (500-2 000 €), Steam Direct (100 $, remboursés après 1 000 $ de ventes), création de la SASU (quelques centaines d'euros), campagnes de charge (< 50 € chacune). **Coût de transcréation de référence** (identique au 02 §2.5) : **2 000 à 3 500 € par langue** pour ~45 000 mots, **[ESTIMATION à faire deviser sur un échantillon de 2 000 mots en phase 0]**.

**Postes à 0 € par construction** : images en jeu et marketing (voie code), voix (aucune), anti-triche noyau (aucun), CI (runner auto-hébergé). Révision : fal **n'est pas** à 0 € « par construction » ; il a servi **une fois** pendant la conception (12 images d'exploration, divulguées), et aucun autre usage n'est prévu.

### 8.2 Besoin de trésorerie

| | Budget (a), hors salaire | Budget (a), avec 2 000 €/mois pour vivre | Budget (b), hors salaire |
|---|---|---|---|
| Avant lancement (21 mois) | **~26 k€** | **~68 k€** | **~80 k€** |
| + marge de décalage d'encaissement (1-2 mois de coûts) | ~29 k€ | ~72 k€ | ~85 k€ |
| Point bas de trésorerie (central) | ~−29 k€ à EA+1 | ~−72 k€ à EA+1 | ~−85 k€ à EA+1 |

**La vraie question n'est pas le serveur, c'est de quoi vit le dev pendant 21 mois** ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT pour le constat]**, et, si Anthropic ne confirme pas, **qui paie les ~55 k€ d'API**.

### 8.3 Sources de financement, par ordre de risque croissant

1. **Épargne personnelle** sur la phase 0 (12 semaines, < 1 k€ hors vie courante).
2. **FAJV Écriture du CNC** : 10 000 €, auteur personne physique, projet écrit et conçu en français. Condition : formation RNCP jeu vidéo **ou** expérience sur un jeu commercialisé dans les 10 dernières années. Prochaines dates : 18/01/2027, 27/04/2027, 20/09/2027 **[FAIT]**. **Vérifier l'éligibilité en décembre 2026.**
3. **Soutien sans promesse** (Ko-fi ou Patreon) à partir de la phase 1 : devlogs et accès aux sessions de test, aucune date promise, aucun palier cher ([unit-economics §4.3](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md)) **[FAIT pour la doctrine]**.
4. **Précommande du Contrat** 4 semaines avant l'EA, sans priorité d'accès (modèle Hytale : prix bas sur un produit jouable) **[FAIT pour le cas]** ; faisabilité sur un DLC d'application gratuite **[À VÉRIFIER auprès de Valve]**, sinon en direct seulement.
5. **SASU** avant l'EA : elle ouvre le FAJV préproduction (25-150 k€, 50 % des dépenses) et le CIJV (30 %, dépenses ≥ 100 k€), à condition que le dev se salarie. Ces aides remboursent un pourcentage de dépenses : **il faut avancer l'argent** **[FAIT]**.
6. **À éviter** : crowdfunding à paliers, alpha payante, accès anticipé vendu (Ashes of Creation, Stormgate) **[FAIT]**.

**Statut** : micro-entreprise jusqu'à la bêta, SASU avant l'EA. Dans le central, l'encaissé dépasse le plafond micro de 83 600 € dans la première année d'exploitation **[FAIT pour le plafond, CALCUL pour le dépassement]**.

### 8.4 Écarts au cadrage (à faire valider par l'utilisateur à S0 et G0)

Le cadrage dit : « aucune ressource hors abonnement Claude ; tout est codé et généré par des agents IA ». La proposition le respecte **pour la création** (code, art, partitions adaptatives, données), mais pas entièrement **pour l'exploitation et la conformité**. Voici chaque écart, chiffré, avec l'alternative tout-agent et son risque. Aucun n'est engagé sans l'accord de l'utilisateur.

| Écart | Montant | Obligatoire ? | Alternative tout-agent | Risque de l'alternative |
|---|---|---|---|---|
| **API sous Commercial Terms** si Anthropic ne confirme pas l'usage commercial sous Ultra | ~2 000-4 000 €/mois en production, ~55 k€ avant lancement | **Oui, si pas de confirmation** | Aucune : produire sous Consumer Terms sans confirmation | Chaîne de droits du code fragile, risque juridique n°1 (R4) |
| Hébergement de production (prod, calcul, réplique) | ~400-460 €/mois après lancement | **Oui** (un MMO a des serveurs) | — | — |
| Transcréation native EN, ES, puis PT-BR | 2 000-3 500 € par langue | Fortement recommandé | Traduction par agent seule, divulguée | Humour raté, « traité en invité » (signal n°25), contraire à la doctrine « zéro texte généré face au joueur » |
| Compositeur humain (thèmes clés) | Partage de revenus (~3 % du net), 0 € fixe | Recommandé | Musique entièrement en code, divulguée | Rendu « MIDI » sur le pilier de mémoire du genre (signal n°24) |
| Avocat, expert-comptable, RC pro, marque | ~6 k€ ponctuels + ~120-240 €/mois | **Oui** (DSA, RGPD, CGV, SASU) | Documents rédigés par l'agent Conformité seul | Non-conformité DSA/RGPD, CGV attaquables |
| Panels de joueurs rémunérés et test d'acquisition payante | ~1,3-2 k€ une fois | Recommandé | Panels bénévoles de la communauté | Échantillons biaisés, portes de décision non fiables |
| Modérateurs bénévoles et « personne de confiance » (bris de glace) | 0 € (cosmétiques) | Recommandé | Agents seuls pour la modération courante | DSA : la décision de sanction doit rester humaine ; facteur bus = 1 |
| Images d'exploration de la conception | Quelques dollars (fait) | — | — | Divulguées (02 §9.6) |

---

## 9. Stratégie de lancement et d'audience

### 9.1 Calendrier

| Période | Action | Cible chiffrée |
|---|---|---|
| Déc. 2026 → fév. 2027 | Page « Comment ce jeu est fait » (avec les 12 images d'exploration divulguées), puis fake door en FR, EN et ES, Discord, 10 Clips, premier devlog dont la **première image est un timelapse** (02 §8.15), test d'acquisition payante de 500 à 1 000 € | ≥ 2 000 e-mails, ≥ 1 000 Discord, coût par e-mail mesuré |
| Mars 2027 → | Devlogs, Clips des sessions de test ; **le Faire-part** (un Clip officiel tous les 10 jours) commence après G2, quand le contenu le permet | 1 000 vues médianes à l'automne 2027 |
| Toutes les 2 semaines | Devlog vidéo (auteur visible, voix humaine) | Rétention moyenne ≥ 40 % |
| Juin 2027 | Page Steam « Coming Soon » en FR et EN (langues de l'EA annoncées : FR, EN, ES ; PT-BR plus tard) | 10 000 wishlists en novembre 2027 |
| Mars → août 2028 | Steam Playtest par vagues, invitations d'amis | 50 000 wishlists, 20 000 préinscrits |
| Juin 2028 | Next Fest (la porte gratuite sert de démo) | Bonus |
| Septembre 2028 | Accès anticipé par vagues gratuites | 2 000 à 4 000 simultanés |
| Chaque mois après l'EA | **Promotion** parrainée par un micro-créateur (FR, ES, EN, puis PT-BR) | ≥ 2 600 comptes par mois (plancher du central) |

### 9.2 Fake door : protocole

- **Support** : landing statique (rendus du moteur validés par S2 uniquement, en vidéo), une boucle de combat de 30 à 60 s, un Clip jouable intégré, bouton « Je veux jouer » (e-mail, double opt-in, consentement RGPD explicite), lien Discord, lien vers la page « Comment ce jeu est fait ». Aucun paiement, aucune date promise.
- **Trois variantes à trafic égal, en FR, EN et ES** (révision : les Ombres ne sont plus l'accroche principale tant que la perception « faux social » n'est pas mesurée, 01 §5.6) :
  - **A** : accroche humaine (« Ici, personne ne joue seul » : une cordée de 4 humains en phase de cordée, la Veillée ; les Ombres en second plan) + Contrat à 14,99 € ;
  - **B** : accroche Ombres (« Même quand tes amis dorment, leurs Ombres jouent avec toi ») + Contrat à 14,99 € ;
  - **C** : accroche genre (« MMO tactique au tour par tour ») + Contrat à 14,99 €.
  - A contre B mesure l'accroche Ombres ; A contre C mesure l'accroche expérience contre genre.
- **Questions après l'inscription** : intention d'achat (5 niveaux), sensibilité au prix (4 questions de Van Westendorp), intérêt pour le **Cercle des Mécènes** et préférence fermée pour un abonnement d'accès (§6.5), **« À quoi ce jeu vous fait-il penser ? »** (test de la prémisse, 02 §1.1), **« Ce style vous paraît-il enfantin ou "jeu mobile" ? »**, une question sur l'IA avec la **divulgation exacte** du §10.2 (« plus méfiant / indifférent / plus curieux »), une question libre.
- **Taille d'échantillon** : ~1 800 visiteurs par variante pour détecter 10 % contre 13 % de conversion, soit **~5 400 visiteurs FR** ([acquisition-lancement §D](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT pour le calcul]**. En EN et ES, les échantillons plus petits donnent une tendance, pas une preuve.
- **Trafic** : communautés francophones de MMO tactiques (dans le respect de leurs règles), Shorts, 5 à 10 créateurs de 100 à 600 spectateurs, UTM par source, **plus 500 à 1 000 € de publicité payante** (révision) pour mesurer un **coût par e-mail et par compte réel**. **Porte** : si ce coût dépasse ~0,75 € par compte créé (net par Contrat × conversion, §7.4), la publicité payante n'est pas un levier et le modèle repose entièrement sur la viralité ; on l'écrit dans la décision G0.
- **Seuils** : ≥ 10 % visite → e-mail (cible de l'étude), ≥ 5 % pour un Clip ouvert ; si les réponses libres contiennent > 30 % de « slop » ou « clone », ou > 25 % de « enfantin ou mobile », on retravaille la DA avant tout ; si > 20 % citent une œuvre existante pour la prémisse, angle du « Rachat ».

### 9.3 Canaux

| Canal | Rôle | Format | Fréquence | KPI |
|---|---|---|---|---|
| **Discord** | Canal primaire, mémoire, tests | Salons FR/EN/ES puis PT-BR, #clips, #faire-part, #testaments, rôles Veilleurs et Parrains, AutoMod, modérateurs bénévoles | Permanent | 1 000 (M2) → 3 000 (alpha) → 10 000 (EA) |
| **Clip jouable** | Moteur viral intégré au jeu | Lien + vidéo verticale de 20 s | Chaque combat marquant | ≥ 35 % des ouvertures jouent ; ≥ 8 % des joueurs d'un Clip créent un compte sous 7 jours **[HYPOTHÈSE]** |
| **Le Faire-part** | Jeu satellite | Clip jouable officiel tous les 10 jours, classement | 36 par an | ≥ 3 000 joueurs par numéro |
| **YouTube** | Confiance, méthode | Devlog de 8-12 min ; Shorts de Clips ; timelapses du papier générés depuis git | 2 semaines | Rétention moyenne ≥ 40 % |
| **X** | Build in public, secondaire | Clips, timelapses, chiffres du Bulletin | 3 à 5 par semaine | Taux de clic vers la landing |
| **TikTok / Shorts** | Découverte jeune adulte | Les exports verticaux du Momentomètre, tels quels | Quotidien après l'EA | Vues → Clips joués |
| **Twitch** | Moment social | Créateurs ; Lucarne intégrable en overlay (1.0) ; Drops cosmétiques après l'EA (comptes liés) | Promotions mensuelles | Comptes attribués par code |
| **Steam** | Conversion, découverte | Page, Playtest, Next Fest éventuel, mises à jour | — | Wishlists, taux de conversion wishlist → achat |

### 9.4 Créateurs : un programme à l'opposé du contre-modèle

Constat : l'écosystème créateur francophone du genre est concentré (47 des 50 premières chaînes sont francophones), ses audiences Twitch baissent de 32 à 47 % sur un an, et le programme partenaire de l'installé est perçu comme une obligation de se taire (80 € en 15 mois pour un créateur) ([acquisition-lancement §3](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT]**.

Programme « Parrains créateurs » :
- **liberté de critique écrite noir sur blanc** ;
- code créateur avec **15 à 25 % du net** des Contrats des comptes recrutés pendant 12 mois **[HYPOTHÈSE de l'étude]** : 0 € fixe, coût proportionnel aux revenus, **désormais inclus dans les projections** (6 % du net des Contrats, §7.1) ;
- chaque **Promotion mensuelle** porte le nom de son parrain créateur ; l'insigne est permanent ;
- Clés de Playtest illimitées pour les créateurs « piliers » ;
- cible : micro-créateurs de 100 à 600 spectateurs, FR d'abord, puis **ES/LatAm et EN dès l'EA**, puis PT-BR ;
- **ce qu'on ne fait jamais** : demander de comparer Lendemort à un jeu d'Ankama, relayer un contenu qui présente Lendemort comme son « successeur ».

### 9.5 International

| Ordre | Marché | Pourquoi | Quand |
|---|---|---|---|
| 1 | France, Belgique, Suisse romande, Québec ; Maghreb et Afrique francophone en bonus | Cœur du public et des créateurs | Fake door ; alpha en FR seul |
| 2 | Anglophones | 38 % des avis Steam du MMO tactique installé n°2 sont en anglais **[FAIT]** ; page Steam en EN dès juin 2027 | **Accès anticipé** (révision : l'anglais n'attend plus la 1.0, pour éviter un an d'avis « not in English » et de remboursements) |
| 3 | Amérique latine hispanophone + Espagne | ~14 % (Colombie), ~4 % (Chili), ~4 % (Mexique), ~3 % (Espagne) de la version mobile de l'installé **[FAIT, estimation pondérée]** | **Accès anticipé** |
| 4 | Brésil | 21 % des avis Steam du même jeu sont en PT-BR **[FAIT]** ; ARPU faible ; loi 15.211 sur les mineurs | EA + 6 mois |
| 5 | Asie | — | Pas avant 2030 |

**Politique de langues** : l'alpha est en français seul (une boucle à prouver, un auteur francophone). L'accès anticipé sort **complet** en FR, EN et ES (interface, tutoriel, chaîne principale, quêtes), en transcréation native d'une traduction assistée, divulguée (02 §2.5). La page Steam liste les langues réelles ; aucune mise en avant dans une langue non couverte. Les textes vivants suivent la politique du 02 §2.5.

Source : [taille-marche](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md).

**Ce à quoi on ne pense pas** :
- **Fuseaux horaires** : quand la France dort, l'Amérique latine joue. C'est exactement le moment où les Ombres françaises servent. Le rapport d'absence d'un joueur parisien parlera souvent espagnol : les pings sans langue et les noms de sorts localisés sont indispensables.
- **Serveur en UE** : ~200 ms vers São Paulo. Révision : ce n'est **pas** « sans effet » dans la phase de cordée, qui est du temps réel entre alliés ; d'où le tampon d'équité de 300 ms et le bras à latence injectée du spike S1 (01 §4.3).
- **Heure de remise à zéro hebdomadaire** (Glas fêlés, Promotions) : choisir un créneau qui ne pénalise ni Paris ni Bogotá (lundi 9 h UTC = 10 h Paris, 4 h Bogotá) **[HYPOTHÈSE]**.

---

## 10. Doctrine de communication sur l'IA

### 10.1 Les règles

1. **Ordre du message** : le jeu d'abord (cordée, Ombres, Clip), l'auteur ensuite, la méthode en troisième. Jamais « fait par l'IA », jamais « 100 % IA » (19 commentaires hostiles sur 34 sous un jeu présenté ainsi) ([acquisition-lancement §4.5](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) **[FAIT]**.
2. **Zéro texte, voix ou image générés face au joueur ou à la communauté** : devlogs, notes de patch, réponses Discord et support sont écrits par l'auteur. Le texte IA face à la communauté est un tabou spécifique de la cible (« insulté en tant qu'humain ») **[FAIT]**.
3. **Ne jamais se taire** : la dissimulation coûte plus cher que l'usage (plus de 400 avis négatifs pour moins de 0,1 % de code IA non déclaré, prix retirés pour une seule texture) ([ia-dans-le-jeu-video-perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)) **[FAIT]**.
4. **Mettre l'IA en avant là où elle sert le joueur** : détection des bots avec appel humain garanti, équilibrage par millions de combats publiés, certification des Caveaux. Jamais d'IA au guichet du support ou des bannissements.
5. **Prouver plutôt qu'affirmer** : linter d'art public, registre de provenance, timelapses depuis git, page « Comment ce jeu est fait » générée depuis le dépôt.

### 10.2 La divulgation, mot pour mot (révision : une seule version des faits)

La première version disait « aucune image, voix ni texte original » et affirmait publiquement que l'IA « ne compose jamais », alors que la musique était écrite note à note par un agent et que 12 images avaient été générées pendant la conception. Pour le public visé, ce serait du **blanchiment** dès la première fuite (signaux n°17 et n°18 : « la cacher est pire que l'utiliser », il faut « pouvoir le prouver »). Version corrigée, identique sur la fiche Steam, la page « Comment ce jeu est fait », le kit presse et le site :

> « Lendemort est conçu, écrit et dirigé par un auteur humain. Son code est écrit avec des agents d'IA, puis relu, testé et signé par l'auteur. **Aucune image du jeu ni de sa promotion ne sort d'un générateur d'images** : tout ce que vous voyez est tracé par du code, et chaque visuel a son historique public. Pendant la conception, nous avons exploré l'ambiance avec **12 images générées par IA** ; elles ne sont pas dans le jeu, n'ont servi de modèle à aucun asset, et nous les montrons sur cette page. **Musique** : les thèmes principaux sont composés par [nom], compositeur crédité ; la couche adaptative (variations, transitions, effets) est composée par du code écrit avec des agents d'IA, sous la direction de l'auteur. **Aucune voix n'est générée.** Tout ce que vous lisez en français est écrit par l'auteur ; les traductions sont préparées avec assistance, puis réécrites intégralement par des traducteurs natifs crédités. »

Si aucun compositeur n'est engagé (repli du 02 §10), la phrase sur la musique devient : « La musique est composée par du code écrit avec des agents d'IA, sous la direction de l'auteur. »

**Traduction** : la phrase « aucun texte de jeu n'est généré » est remplacée partout par « aucun texte **original** n'est généré » (Steam considère une localisation assistée comme du contenu livré au joueur, [risques-juridiques §2.4](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) **[FAIT]**).

### 10.3 Ce que l'IA fait, ce qu'elle ne fait pas (tableau public, corrigé)

| L'IA fait (en coulisses) | L'IA ne fait jamais |
|---|---|
| Écrire du code relu et testé, **y compris le code qui dessine** les visuels | Produire une image du jeu ou de sa promotion |
| A généré **12 images d'exploration** pendant la conception (montrées sur cette page) | Servir de modèle ou de source à un asset |
| Écrire, sous la direction de l'auteur, la **couche adaptative de la musique** et les effets sonores | Composer les thèmes principaux (compositeur humain crédité) ; générer une voix |
| Préparer les brouillons de traduction | Publier une traduction non réécrite par un natif |
| Simuler des millions de combats pour l'équilibrage | Décider d'un patch |
| Repérer les comportements de bots et geler par précaution | Bannir définitivement quelqu'un |
| Trier les tickets de support | Répondre à un joueur |
| Calculer les pronostics des Chantiers | Rédiger le texte du pronostic, un dialogue, une quête |

Il n'y a **aucun LLM dans le jeu**. Pas de PNJ conversationnel, donc pas d'obligation de l'article 50 de l'AI Act sur ce point.

### 10.4 Gestion de crise « IA »

Déclencheur : un fil viral accuse le jeu d'utiliser de l'image IA. Réponse humaine en moins de 12 h (révision : SLA tenable par une personne), écrite par l'auteur, avec en tête le lien vers la page qui montre déjà les 12 images d'exploration : lien vers le fichier DSL de l'asset en cause, son historique git et son timelapse. **La preuve est un lien, pas un argument.** Si l'accusation est fondée (asset importé par erreur), on le retire, on l'écrit, on remercie.

---

## 11. Juridique

### 11.1 Calendrier de conformité

| Quand | Action |
|---|---|
| Décembre 2026 | Contrat Anthropic (§3.7, **porte S0 au 31 janvier 2027**) ; test du nom dans 4 langues et antériorité ; dépôt INPI du nom retenu (classes 9 et 41) avant toute annonce publique ; domaines ; questions à Clockwork Labs (dont la fin de vie, §6.4) |
| Janvier 2027 | Politique de confidentialité de la landing (double opt-in, durée de conservation des e-mails, sous-traitant d'e-mailing en UE) |
| Printemps 2027 | Consultation d'avocat (300-800 €) sur les 16 questions de l'étude, plus 4 questions propres à Lendemort (§11.7) |
| Avant la page Steam (juin 2027) | Dépôt EUIPO ; vérifications au Brésil (INPI-BR), en Espagne et aux États-Unis (USPTO) ; montage F2P + DLC validé par Valve (§1.7) |
| Avant l'alpha | CGU de test, NDA facultatif (aucun NDA en Playtest Steam) |
| J-90 avant l'EA | Checklist complète de l'étude ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) |
| Avant l'EA | SASU, CGV, charte signée, registre RGPD, gabarits DSA, questionnaire Steam |

### 11.2 Documents à produire (rédigés par l'agent Conformité, relus par l'auteur et l'avocat)

| Document | Points propres à Lendemort |
|---|---|
| **CGU / EULA** | Licence d'usage du compte ; **licence accordée par le joueur pour que son personnage agisse en Ombre**, apparaisse dans les rapports, la Lucarne, les Clips et la Nuit des Testaments (révocable : « Ombre en congé ») ; noms créés par les joueurs (Accords, Confréries, Testaments) ; interdiction du RMT, des bots, du multicompte simultané, du datamining publié des contenus cachés ; serveur publié en fin de vie |
| **CGV** | Le « Contrat » est une **licence d'accès**, pas un contrat de travail fictif à prendre au mot : vocabulaire diégétique à expliciter ; renonciation expresse au droit de rétractation à l'activation ; politique de remboursement alignée sur **la règle Steam des DLC** (14 jours après l'achat, moins de 2 h de jeu depuis l'achat), y compris pour l'achat direct (§1.7) ; Cercle des Mécènes résiliable à tout moment |
| **Charte de monétisation et de fin de vie** | §6.4 |
| **Politique de confidentialité** | Ombres, Clips, télémétrie anti-bot (logique expliquée, art. 13(2)(f)), notifications de Veillée, transferts hors UE |
| **Politique de modération** (DSA art. 14) | Outils automatisés, mesures conservatoires, délais, appel |
| **Mentions légales, points de contact** (DSA art. 11-12) | — |
| **Registre des traitements** | — |
| **Procédure de violation de données** | Notification CNIL sous 72 h |
| **Licence « streamer-safe »** | Droit de diffuser et monétiser les vidéos du jeu et de sa musique |

### 11.3 Propriété intellectuelle

- **Ce qui est libre** : les mécaniques (grille, tour par tour, ressources d'action et de mouvement, initiative) sont des idées et des fonctionnalités non protégeables (CJUE *SAS Institute*, 2012) **[FAIT]**.
- **Le vrai risque en France est le parasitisme et la publicité comparative**, pas le droit d'auteur ([risques-juridiques §1.3](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) **[FAIT]**. Règles : aucune mention d'Ankama ou de ses jeux dans la communication, les tags, les mots-clés ou la fiche Steam ; jamais « successeur de… » ; lexique propre vérifié sur TMview.
- **Protection de nos créations** : les sorties d'IA pures sont probablement non protégeables. La voie code aide : les assets sont produits par des paramètres et des choix humains documentés dans git. On empile marque, secret (serveur fermé), parasitisme, provenance et compilation **[FAIT pour la doctrine]**.
- **Musique** : ni Suno ni Udio (procès, risque de Content ID sur les vidéos des créateurs) **[FAIT]**. Révision : **thèmes clés commandés dès l'alpha à un compositeur humain crédité**, rémunéré en partage de revenus (aucun fixe), avec cession claire, clause streamer-safe et interdiction de Content ID ; couche adaptative écrite en code ; divulgation exacte (§10.2).
- **Polices** : uniquement sous OFL ou licence commerciale vérifiée, listées dans `THIRD_PARTY.md`.

### 11.4 RGPD : les points spécifiques

| Sujet | Règle |
|---|---|
| Ombres | Base : exécution du contrat (fonction centrale du jeu) ; option « Ombre en congé » à tout moment ; affichage expliqué à la création du personnage |
| Clips publics | Seul l'auteur est nommé ; les autres sont anonymisés sauf consentement (« Apparaître dans les Clips ») |
| Lucarne (1.0) | **Adhésion volontaire** : aucun combat n'est diffusé sans l'accord de tous ses humains ; les combats de mineurs déclarés ne sont jamais diffusés |
| Coulisses et Ombres | Aucune durée d'absence affichée ; combats fermés par défaut (« Appeler du renfort ») |
| Télémétrie anti-bot | Intérêt légitime (sécurité) ; détail conservé 90 jours, puis agrégats anonymisés |
| Chat | Conservation courte (30 jours), sauf rattachement à un signalement |
| Notifications de Veillée | Consentement explicite (web push), désactivables par canal |
| Sous-traitants | Hébergeur UE, Paddle, Valve, e-mailing UE, fournisseur LLM de modération (DPA, transferts) |
| **« Jamais de suppression d'un compte payant »** | Conflit apparent avec la limitation de conservation. Résolution : le compte et les personnages sont conservés au titre de l'exécution d'une licence perpétuelle ; les journaux et la télémétrie sont purgés ; le joueur peut supprimer son compte à tout moment ; après 5 ans d'inactivité, un e-mail lui demande s'il veut conserver ou supprimer, **sans suppression par défaut** **[à valider par l'avocat]** |
| Décisions automatisées (art. 22) | Mesure conservatoire automatique, décision définitive humaine, droit de contester |

### 11.5 DSA

Lendemort héberge des contenus de joueurs (chat, noms, Testaments, Clips) : c'est un service d'hébergement, et probablement une « plateforme en ligne ». En micro ou petite entreprise, l'article 19 l'exempte de la section « plateformes » (sauf l'art. 24(3)) et l'art. 15(2) du rapport de transparence. **Restent** : points de contact, CGU claires, notification et action (art. 16), exposé des motifs pour chaque sanction (art. 17), signalement aux autorités des infractions graves (art. 18) ([risques-juridiques §4.1](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) **[FAIT]**.

### 11.6 PEGI, mineurs et Pronostics

- **Cible PEGI 16** (humour libre, thèmes de la mort, violence stylisée). Sur PC via Steam, pas de classification PEGI obligatoire : questionnaire de contenu Steam. Pour le mobile, classification IARC (gratuite) au moment du portage.
- **Âge minimum dans les CGU : 16 ans**, avec déclaration d'âge. En dessous de 18 ans déclarés : messages privés limités aux amis par défaut, jamais diffusé à la Lucarne. En France, le consentement seul aux traitements est possible dès 15 ans **[FAIT]**.
- **Brésil (loi 15.211)** : réglages protecteurs par défaut, supervision parentale, aucune loot box (interdites dans les jeux accessibles aux mineurs depuis le 17/03/2026) **[FAIT]**.
- **Pronostics de la Lucarne** (1.0 seulement, révision) : monnaie gratuite, ni achetable ni convertible, récompenses cosmétiques. On est hors des jeux d'argent (aucune mise payante, aucun gain monétaire) et hors du régime JONUM. **Ce à quoi on ne pense pas** : un classificateur peut lire « pronostics sur des combats » comme du **jeu d'argent simulé**, ce qui peut relever l'âge conseillé. À poser à l'avocat et à vérifier dans les critères PEGI/IARC en vigueur **avant** le portage mobile **[À VÉRIFIER]**. Repli prêt : renommer en « Paris d'honneur » sans monnaie, avec un simple taux de réussite.

### 11.7 Six questions propres à Lendemort pour l'avocat (en plus des 16 de l'étude)

1. La licence que le joueur nous accorde pour faire agir son personnage en Ombre et l'afficher dans les Clips doit-elle être un consentement séparé ?
2. Les noms d'Accords donnés par les joueurs et gravés au Registre : qui en détient les droits, et peut-on les modifier ?
3. Les Pronostics avec monnaie gratuite non convertible : risque de requalification ou de classification « jeu d'argent simulé » ?
4. « Jamais de suppression d'un compte payant » : rédaction compatible avec la limitation de conservation ?
5. (révision) La divulgation des 12 images d'exploration et de la couche musicale écrite par agents est-elle suffisante au regard des règles Steam et de l'AI Act (transparence) ?
6. (révision) La promesse de fin de vie (serveur auto-hébergeable) est-elle tenable sous la licence BSL de SpacetimeDB, et comment la formuler sans engagement impossible ?

---

## 12. Live-ops à une personne

### 12.1 Le principe

**Les agents trient, préparent et gèlent ; l'humain décide, écrit et parle.** Révision : le budget humain de régime est de **~6 h par semaine de live-ops et ~3 h de support et de modération**, soit **~9 h** pour l'exploitation, dans le tableau sommé et plafonné du §3.6 (l'ancien « 6 h » oubliait le support, les remboursements et la modération, et sa somme était fausse).

### 12.2 La semaine type (régime)

| Créneau | Durée | Tâche | Préparé par |
|---|---|---|---|
| Chaque jour, 9 h | 20 min | File du Greffe : gels de richesse (< 24 h), sanctions à valider, remboursements hors politique, incidents | Sentinelle, Économiste, Trieur |
| Lundi | 30 min | Rapport hebdomadaire de KPI, décisions | Analyste |
| Mardi | 45 min | Pronostic des Chantiers (texte écrit à la main sur la simulation) ; ouverture du Chantier suivant | Économiste (simulation) |
| Mercredi | 30 min | Validation des noms d'Accords, appels de sanctions | Sentinelle, Trieur |
| Jeudi | 45 min | Patch : relecture du changelog factuel, prose de la note de patch, déploiement | Équilibreur, SRE |
| Vendredi | 30 min | Présence Discord (questions, Clips de la semaine) | — |
| **Total live-ops** | **~5 h 20** (7 × 20 min + 30 + 45 + 30 + 45 + 30 min) | Marge de 40 min | |
| Support (tickets) | **~2 h** | Volume estimé : 1 à 3 % des actifs mensuels par mois, soit 30 à 90 tickets par semaine au central de l'EA (~12 000 MAU) ; brouillons-modèles préparés, ~1 à 2 min humaines par ticket | Trieur |
| Modération, appels, remboursements hors politique | **~1 h** | | Sentinelle, Trieur |
| **Total exploitation** | **~9 h** | | |

**Mensuel** : Bulletin de la Caisse (1 h), Promotion du mois et son parrain (30 min), restauration chronométrée (automatique, lecture du rapport). **Hebdomadaire** : vague de bans définitifs et compteur public (20 min, compris dans le créneau du mercredi).
**Toutes les 2 semaines** : devlog (budget marketing, hors des 6 h).

### 12.3 Le Greffe : console de live-ops (écran)

```
┌ LE GREFFE ─ mardi 12 sept. 2028 ─────────────────────────────────────────┐
│ ÉTAT  ● Port-Glas OK  p95 41 ms  1 284 présents · Ombres dispo. 3 912    │
│ ARGENT  Contrats J-1 : 61 (Steam 44 / direct 17)  Rembours. 7 j : 2,1 %  │
│ ÉCONOMIE  Puits/robinets 0,94  Panier +0,8 %/mois  Conservation : 0 écart │
├──────────────────────────────────────────────────────────────────────────┤
│ À DÉCIDER AUJOURD'HUI (3)                                                │
│  [GEL 19 h / 48 h]  « Varech » : +410 % d'osselets en 48 h, 14 donneurs  │
│              tous < 7 jours → dossier 2 p., graphe, 3 replays            │
│              [Confirmer le gel] [Lever] [Demander un complément]         │
│  [APPEL 51 h] « Ombre farmée » : contestation, texte du joueur joint     │
│  [NOM]  Accord caché découvert par la Confrérie « Les Hauts-de-Forme » : │
│         « Le Bouquet Funèbre »  [Valider] [Refuser avec motif]           │
├──────────────────────────────────────────────────────────────────────────┤
│ ALERTES  Donjons à ≥ 2 humains : 43 % (seuil 40 %) ▼ 3 pts en 2 sem.     │
└──────────────────────────────────────────────────────────────────────────┘
```

### 12.4 Calendrier de contenu (soutenable)

| Rythme | Contenu | Produit par |
|---|---|---|
| Hebdomadaire | Chantiers de la Grève disputés entre les camps d'Allégeance (objectif + pronostic), Nuit des Testaments, mutateur de boss, vague de bans | Règles + simulation ; texte de l'auteur |
| Toutes les 2 semaines | Patch d'équilibrage par les **données**, simulé, préavis de 2 semaines | Équilibreur + validation |
| Tous les 10 jours | Le Faire-part | Momentomètre + choix de l'auteur |
| Mensuel | Promotion, Bulletin de la Caisse, vague de bans | — |
| Trimestriel | Saison (règles, pas d'assets lourds), nouvel Échelon, lot de cosmétiques gagnables | Agents + auteur |
| Tous les 6 à 9 mois | Une région (cadence recalculée sur le débit mesuré, jamais datée publiquement, 01 §8.1) | Production |
| Après le Clocher seulement | Au plus une extension par an, hors de l'arc des Sept Glas | Production |

**Événements systémiques plutôt qu'artisanaux** : les événements naissent des règles (Chantiers, saisons, Glas fêlés), pas de nouveaux assets ([faisabilite-mmo-solo §E](../../etude/05-tech-ia/faisabilite-mmo-solo.md)) **[FAIT pour le principe]**.

### 12.5 Garanties publiques (SLA, révision : en heures ouvrées, tenables par une personne)

La première version promettait un message de crise en moins de 2 h, incompatible avec le sommeil, un jour sans écran et un facteur bus de 1, et faisait de chaque nuit une astreinte (« un seul raté = post-mortem public »).

| Garantie | Délai | Comment c'est tenable seul |
|---|---|---|
| Message d'état en cas de crise | **Immédiat et automatique** (page de statut, bandeau en jeu, message pré-écrit et pré-traduit) | Kill switches et mode dégradé automatiques |
| Message humain en cas de crise | **< 12 h** | Alerte téléphone pendant les heures de veille, messages pré-écrits pour 10 scénarios |
| Revue d'un gel de richesse ou de compte | **< 48 h** | Gel automatique réversible, dossier prêt |
| Revue d'une sanction contestée | **< 5 jours ouvrés** | Sanctions définitives groupées et préparées |
| Retour au signaleur | **< 7 jours** | Gabarits de réponse écrits par l'auteur |
| Restauration après sinistre | **< 1 h** automatisée, perte < 5 min ; vérification humaine < 12 h | Procédure testée chaque semaine |
| Préavis de patch d'équilibrage | **≥ 2 semaines** | Patches de données, simulés |

Un délai raté est consigné au Bulletin du mois ; **deux ratés dans le même mois** déclenchent un post-mortem public et une révision du délai, pas une astreinte.

### 12.6 Facteur bus = 1 : le plan d'absence

**Ce à quoi on ne pense pas : les vacances, la maladie, l'épuisement.**
- **Mode congé** annoncé 2 semaines avant : les SLA humains passent à 7 jours, les gels restent automatiques, aucune sanction définitive, patchs suspendus, Chantiers en pilote automatique (textes écrits à l'avance).
- **Kill switches** par système (Halles, Pass de bande, Lucarne, Clips) activables depuis le téléphone.
- **Deux à trois modérateurs bénévoles** de la communauté, avec outils limités (sourdines, signalements), dès l'alpha.
- **Une personne de confiance** avec un accès « bris de glace » documenté (redémarrer, restaurer, publier le message pré-écrit), sans accès à l'argent.
- **Clause d'interruption** : si l'auteur est absent plus de 60 jours sans message, le plan de fin de vie s'enclenche (code serveur publié selon la charte).
- **Hygiène de l'auteur** : plafond de 45 h par semaine tout compris, un jour sans écran par semaine. Le projet dure des années : le premier risque de fermeture d'un MMO solo, c'est l'épuisement de son auteur.

---

## 13. KPIs et garde-fous chiffrés

### 13.1 Acquisition et viralité

| KPI | Cible | Alerte | Action |
|---|---|---|---|
| **Comptes créés par mois (plancher)** | **≥ 2 600** (central de l'étude) | < 1 800 deux mois de suite | Priorité absolue : Faire-part, Promotions, créateurs ; aucune nouvelle fonction avant correction |
| Ouvertures de Clip qui jouent le tour | ≥ 35 % | < 25 % | Refonte de l'ouverture du Clip |
| Joueurs d'un Clip qui créent un compte sous 7 jours | ≥ 8 % **[HYPOTHÈSE]** | < 4 % | Revoir le pont Clip → jeu |
| Temps du Clip au premier combat réel | < 90 s | > 150 s | — |
| Wishlists → achat la première semaine | ≥ 10 % **[HYPOTHÈSE]** | < 5 % | — |
| Acheteurs qui utilisent le Pass de bande | ≥ 25 % | < 10 % | Rendre le Pass visible au moment de l'invitation |
| Invités du Pass qui achètent sous 30 jours | ≥ 20 % **[HYPOTHÈSE]** | < 10 % | — |

### 13.2 Rétention et temps

| KPI | Cible | Alerte |
|---|---|---|
| J1 / J7 / J30 / J90 (cohorte payante) | 65 / 45 / 25-30 / 15 % | J30 < 20 % |
| J1 / J7 / J30 / J90 (cohorte gratuite) | 35-40 / 15-20 / 7-10 / 4-6 % | J30 < 5 % |
| Moyenne simultanés mois 2 / mois 1 | ≥ 60 % | < 45 % |
| Plancher du mois 4 / pic | ≥ 20 % | < 12 % |
| Joueurs qui lisent le rapport d'absence au retour | ≥ 80 % | < 60 % |
| Ombres recrutées au moins une fois pendant l'absence de leur propriétaire (par semaine) | ≥ 50 % | < 30 % |

### 13.3 Social : les garde-fous du pari Ombres

| KPI | Cible | Seuil | Action automatique ou décidée |
|---|---|---|---|
| **Donjons joués à ≥ 2 humains** | **≥ 40 %** (éliminatoire) | < 40 % deux semaines de suite | Préavis de 2 semaines, puis plafond d'Ombres et de Régie réduit (2 → 1 avec un humain seul) |
| « Impression de jouer avec des bots » (sondage trimestriel) | ≤ 20 % | > 30 % | Les Ombres sortent de l'accroche ; Veillée et Attroupements renforcés |
| Remerciements de la carte de retour issus de clics humains réels | 100 % | < 100 % | Bogue bloquant |
| Part des groupes humains par tranche de niveau et en heure creuse | Publiée chaque semaine | Une tranche < 25 % | Bonus de cordée renforcé sur cette tranche |
| Ombres visibles dans les rues | ≤ 1 pour 3 humains | Dépassement | Automatique (règle d'affichage) |
| Sessions avec au moins une interaction humaine | ≥ 60 % | < 45 % | Revue des Attroupements et de la Veillée |
| Appels à la Veillée servis en moins de 5 min | ≥ 70 % | < 50 % | Bonus de Permanence |

### 13.4 Combat

| KPI | Cible | Alerte |
|---|---|---|
| Inactivité en phase de cordée | ≤ 20 % | > 25 % |
| Stress déclaré / « j'ai dû me dépêcher » | ≤ 2,5/5 / ≤ 25 % | > 3 / > 35 % |
| Stress du quartile le plus lent | ≤ 3/5 | > 3,5 : bougie à 40 s |
| Cordées qui votent « sans minuteur » | mesuré | > 50 % : la bougie est trop courte |
| Phases jouées par le repli AFK | ≤ 5 % | > 10 % |
| Comptes sous mesure « Mains absentes » levée en appel (faux positifs) | < 1 % | > 2 % : suspension de la mesure |
| Durée médiane : farm / boss / donjon | 2-4 / 10-15 / ≤ 35 min | Hors bornes de +25 % |
| Classe la plus lente contre la médiane (PvE) | ≤ +25 % | > +25 % |
| Part d'un sort dans les dégâts de sa classe | ≤ 40 % | > 40 % |

### 13.5 Économie

| KPI | Cible | Alerte | Action |
|---|---|---|---|
| Ratio puits / robinets | 0,90-1,00 | Hors bornes 7 jours | Ajustement des puits (taxe des Halles, Mont-de-Piété) |
| Inflation du panier de référence | 0 à +2 %/mois | > +5 % deux mois | Ajustement + Bulletin |
| Écart du bilan de conservation | **0** | ≥ 1 osselet | Gel des Halles, enquête duplication |
| Kit de départ de milieu de jeu | ≤ 3-5 h de jeu de son niveau | > 6 h | Baisse des coûts d'entrée |
| Activité la plus rentable / médiane | ≤ 1,5× | > 1,5× | Patch (aimant à bots) |
| Gini des osselets, part du top 1 % | Publiés | Hausse de 20 % en un mois | Enquête RMT |

Source des bornes : [economie-mmo §A-B](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) **[FAIT pour les cibles de l'étude]**.

### 13.6 Business

| KPI | Cible (central) | Alerte |
|---|---|---|
| **Payants actifs** (unité de l'étude : détenteurs du Contrat actifs dans le mois + mécènes) | ≥ 2 000 à EA+12, ≥ 3 300 à EA+36 | < 800 à EA+12 : règle d'arrêt (§7.5) |
| Contrats cumulés (affichés à part, jamais présentés comme des payants) | ~5 200 à EA+12 | — |
| Conversion porte gratuite → Contrat (30 jours) | ≥ 10 % | < 7 % |
| Contrats par mois (régime) | ≥ 260 | < 175 (coûts fixes non couverts) |
| Mécènes / payants actifs | ≥ 5 % | < 2 % : revoir l'offre |
| Coût par compte créé en acquisition payante | < 0,75 € | au-delà : pas de publicité payante |
| Remboursements | ≤ 3 % | > 5 % |
| Avis Steam (application gratuite, toute la population) | ≥ 85 % | < 75 % → gel des nouveautés |
| Payeurs de cosmétiques / actifs | ≥ 2 % | — (jamais d'optimisation agressive) |
| Trésorerie | ≥ 6 mois de coûts fixes | < 3 mois → mode survie |

### 13.7 Technique et confiance

| KPI | Cible | Alerte |
|---|---|---|
| Disponibilité mensuelle | ≥ 99,5 % | < 99 % |
| p95 des reducers | < 100 ms | > 150 ms |
| Sessions sans plantage | ≥ 99,5 % | < 99 % |
| Bots détectés / faux positifs | ≥ 90 % / < 1 % | Faux positifs > 2 % → suspension des vagues |
| Délais SLA tenus | 100 % | Deux ratés dans le mois = post-mortem public |
| Temps humain d'exploitation (live-ops + support) | ≤ 9 h/semaine | > 11 h trois semaines de suite → automatiser ou couper |
| **Temps humain total** | ≤ 45 h/semaine | > 45 h trois semaines de suite → alerte de porte, coupe de périmètre (§3.6) |
| Divergences ouvertes entre documents et données (`content`) | 0 | ≥ 1 depuis plus de 7 jours |

---

## 14. Registre des risques

Échelle de 1 à 5 ; score = probabilité × impact, **avant** parade.

| # | Risque | P | I | Score | Parade | Signal d'alerte |
|---|---|---|---|---|---|---|
| R1 | **La phase de cordée n'est pas un plaisir** (absence d'attente sans fun, ou course) | 3 | 5 | **15** | S1 en trois bras ; réservation fantôme, annulation, Accords qui récompensent l'enchaînement ; repli « initiative groupée » | B < 65 % ; stress > 2,5 |
| R2 | **Les Ombres vident les groupes humains** (mode héros déguisé) | 3 | 5 | **15** | Efficacité 80 %, aucune ligne de butin, +35 % par humain, Glas fêlés à ≥ 3 humains, garde-fou automatique à 40 % | C préféré à B ; < 40 % de donjons à ≥ 2 humains |
| R3 | **Plancher d'acquisition trop bas** (le Clip ne convertit pas, le Faire-part s'essouffle) | 4 | 4 | **16** | Clip jouable dès S3, Promotions parrainées, Pass de bande ; KPI de premier rang | < 1 400 comptes/mois |
| R4 | **Usage commercial sous les Consumer Terms d'Anthropic** (chaîne de droits du code) **et coût de la bascule** (~55 k€ avant lancement en API) | 4 | 5 | **20** | **Porte bloquante S0** au 31 janvier 2027, deux budgets complets, arbitrage de l'utilisateur, coût par session mesuré en spike | Pas de réponse au 31 janvier |
| R5 | **Plafond esthétique du papier en code** et lecture « mobile, enfantin » | 4 | 4 | **16** | S2 **en moteur, animé**, ≥ 50 répondants du genre ; DA durcie (02 §8.1, §8.15) ; repli hybride P2 avec nouvelle divulgation | < 70 % « premium » ou > 25 % « enfantin » |
| R6 | **Épuisement du dev, facteur bus = 1, trésorerie personnelle** (~68 k€ avec salaire avant lancement ; le central ne paie pas de salaire) | 4 | 5 | **20** | FAJV, soutien sans promesse, précommande, plan d'absence, **tableau du temps humain sommé et plafonné à 45 h**, SLA en heures ouvrées, clause d'interruption | Temps total > 45 h trois semaines ; trésorerie < 3 mois |
| R7 | **Licence SpacetimeDB** (une instance en production, termes non définis) | 3 | 3 | 9 | Réponse écrite ; règles indépendantes du backend ; plan B Colyseus testé (S8) | Réponse floue |
| R8 | **Débit des agents insuffisant** (plafond Ultra) | 3 | 3 | 9 | Mesure en semaine 1 ; crédits d'usage ; périmètre MVP déjà réduit | < 2,5 agents × 35 h |
| R9 | **Abus d'Ombres par comptes jumeaux, multicompte par le Pass de bande** | 4 | 3 | 12 | Récompenses liées et plafonnées, graphe, red team avant l'alpha | Composantes fermées dans le graphe |
| R10 | **Bots et RMT** (le tour par tour est facile à botter) | 4 | 4 | **16** | Mains absentes, rendements dégressifs, Contrat comme filtre, restrictions d'échange, vagues différées | Activité > 1,5× la médiane ; dumping |
| R11 | **DDoS au lancement** | 3 | 4 | 12 | Proxy, IP cachée, salle d'attente, vagues | Pic réseau anormal |
| R12 | **Pic de demande sous-estimé** (×2 à ×50 dans les cas documentés) **ou effondrement au mois 4** | 3 | 4 | 12 | Test de charge à 10× ; vagues gratuites ; Saison 1 à EA+3 | M2/M1 < 45 % |
| R13 | **Accusation de clone ou de parasitisme** (fans et créateurs parlent de « successeur ») | 3 | 4 | 12 | Univers et lexique originaux, lexique interdit en CI, aucune comparaison relayée, guide de marque | Mentions dans la presse |
| R14 | **Lecture d'appropriation culturelle** (imaginaire de la mort, public LatAm) | 2 | 4 | 8 | Iconographie européenne (théâtre d'ombres, dentelles), panel LatAm dès S2 | Retours du panel |
| R15 | **Consentement à payer 19,99 €** trop faible, arbitrage des prix régionaux | 3 | 3 | 9 | Fake door avec Van Westendorp ; précommandes réelles ; prix régionaux Steam | Intention < 25 % |
| R16 | **Accusation d'IA « slop »** malgré la voie code (le papercraft est un style très généré) | 3 | 4 | 12 | Fiche « notre papier » (02 §8.15), première image publique = timelapse, preuves (DSL, provenance), divulgation précise, réponse humaine < 12 h | Fil viral |
| R17 | **Incohérence ou découverte de la divulgation** (images d'exploration, musique écrite par agents, traductions assistées) | 4 | 5 | **20** | **Une seule version des faits** (§10.2), images d'exploration montrées volontairement avant toute communication, compositeur crédité, formule « aucun texte **original** » | Écart entre un document public et la réalité |
| R18 | **Duplication ou perte de données** | 2 | 5 | 10 | Transactions atomiques, int64, bilan nocturne, fuzzing, restauration testée | ≥ 1 osselet d'écart |
| R19 | **Fournisseur défaillant** (hébergeur racheté, cloud impayé) | 2 | 4 | 8 | Redéploiement < 1 jour, sauvegardes chez un autre fournisseur | — |
| R20 | **Règles Steam sur les achats en direct et l'usage croisé des droits** | 3 | 3 | 9 | Confirmation de Valve avant de coder le tunnel ; hypothèse prudente (30 % sur Steam) | — |
| R21 | **Pronostics classés « jeu d'argent simulé »** | 2 | 3 | 6 | Avocat ; repli « Paris d'honneur » sans monnaie | Classification IARC |
| R22 | **Noms créés par les joueurs injurieux** (Accords, Confréries) | 3 | 2 | 6 | Validation humaine des Accords, filtre, signalement DSA | Signalements |
| R23 | **Datamining des Accords cachés** | 4 | 2 | 8 | `content-secret` serveur seulement, test CI des bundles | Fuite sur un wiki |
| R24 | **Clips cassés par les patchs** | 3 | 3 | 9 | Bundles de règles versionnés et immuables | Taux d'erreur du lecteur |
| R25 | **Musique** : pas de budget compositeur, Content ID sur les vidéos | 3 | 3 | 9 | Musique en code ou compositeur en partage de revenus ; licence streamer-safe | Réclamations Content ID |
| R26 | **Next Fest indisponible** au bon moment | 3 | 2 | 6 | Règle de décision du §5.5 ; Next Fest = bonus | — |
| R27 | **Clone « vibe-codé » de la landing ou du Faire-part** publié avant nous | 2 | 3 | 6 | Marque déposée avant l'annonce ; serveur autoritaire ; un Clip ne contient qu'un tour | Copie repérée |
| R28 | **« Faux social »** : le monde paraît peuplé de bots (Ombres) | 3 | 4 | 12 | Compteur des seuls présents, remerciements humains réels, Ombres hors de l'accroche tant que non mesuré, Régie et Veillée | > 30 % « jouer avec des bots » |
| R29 | **Lecture culturelle ou haineuse d'une silhouette** (capuche pointue, pendaison, peau grise, couvre-chef ethnique) | 3 | 5 | **15** | Pleureuse redessinée, Ombres debout, 3 carnations brunes, liste noire du linter, panels ES/LatAm, BR, US en S2 | Retour d'un panel |
| R30 | **Contenu de l'accès anticipé trop mince** pour le prix et la rétention | 3 | 4 | 12 | 3 zones, 6 classes, 2 donjons, Échelons, collection, Allégeance et 2v2 ; prix fondateur de 14,99 € ; mesure « heures avant épuisement » à G2 | < 120 h projetées |
| R31 | **Latence dans la phase de cordée** (Amérique latine) | 3 | 3 | 9 | Tampon d'équité de 300 ms, réservations prioritaires, bras de latence en S1 | > 5 % de cases perdues à 250 ms |
| R32 | **Prémisse perçue comme « déjà vue »** (roman, jeu d'aventure, fantasy anglaise) | 3 | 3 | 9 | Question du fake door ; angle du « Rachat » prêt ; communication sur les Ombres et le théâtre d'ombres | > 20 % de citations |
| R33 | **Promesse de fin de vie intenable** (licence BSL du backend) | 3 | 3 | 9 | Formulation conditionnelle, question à Clockwork Labs, adaptateur Colyseus maintenu | Réponse négative |

**Top 6 à traiter avant la phase 1** : R4 (contrat Anthropic, porte S0), R17 (une seule version des faits sur l'IA), R6 (financement personnel et temps humain), R3 (plancher d'acquisition, mesuré par S3), R1 et R2 (S1), R29 (S2).

---

## 15. Ce à quoi on ne pense pas (liste de contrôle)

- [ ] **Contrat Anthropic** : porte S0 au 31 janvier 2027, deux budgets, arbitrage de l'utilisateur.
- [ ] **Page « Comment ce jeu est fait » en ligne avant la landing**, avec les 12 images d'exploration et la divulgation musicale exacte.
- [ ] **Encadré des écarts au cadrage** (§8.4) validé par l'utilisateur à G0.
- [ ] **Montage Steam F2P + DLC** validé par Valve avant juin 2027.
- [ ] **Agent vérificateur de cohérence** actif dès le premier commit de contenu.
- [ ] **Dépôt de marque avant toute annonce publique**, y compris le Discord public et la landing.
- [ ] **Tester le sens, la prononciation et la recherche de « Lendemort »** en FR, EN, ES et PT-BR ; 3 noms de rechange (Morte-Saison, Sept Glas, Port-Glas).
- [ ] **Versionner les règles pour les Clips** : un Clip de 2028 doit rester jouable en 2031.
- [ ] **Déterminisme entre Chrome, Safari et Firefox** testé chaque nuit.
- [ ] **Accords cachés jamais livrés au client.**
- [ ] **Graine de combat en engagement-révélation.**
- [ ] **Anonymat par défaut des coéquipiers dans les Clips.**
- [ ] **« Jamais de suppression de compte payant » réconcilié avec le RGPD.**
- [ ] **La promesse « < 15 Mo » ne vaut que pour le web**, pas pour le build Steam.
- [ ] **45 000 mots à écrire soi-même** pour le MVP : 90 à 150 h à planifier, rythme chronométré en phase 0.
- [ ] **Formule de divulgation précise sur les traductions.**
- [ ] **Moyens de paiement locaux** (Pix, OXXO, PSE) disponibles chez le MoR et Steam.
- [ ] **Décalage d'encaissement** de Steam et Paddle : prévoir 1 à 2 mois de trésorerie en plus.
- [ ] **Passage en SASU** avant l'EA (plafond micro, aides CNC).
- [ ] **Confirmation de Valve** sur l'usage croisé des droits et les achats en direct.
- [ ] **Heure de remise à zéro hebdomadaire** équitable entre l'Europe et l'Amérique latine.
- [ ] **Accessibilité** : modes daltoniens (déjà dans le linter), taille de texte, jeu entier au clavier, UI DOM lisible par lecteur d'écran.
- [ ] **Plan d'absence et accès « bris de glace »** avant l'EA.
- [ ] **Sauvegardes chez un autre fournisseur**, restauration testée chaque semaine.
- [ ] **Pages de statut et messages de crise pré-écrits** (10 scénarios).
- [ ] **Licence streamer-safe** publiée avant le Playtest.
- [ ] **Pronostics** vérifiés au regard des classifications d'âge.
- [ ] **Mesurer le plafond d'Ultra** avant de promettre un calendrier.

---

## 16. Sources de l'étude utilisées

- [unit-economics-monetisation-mmo-indie-et-financement.md](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) : coûts, commissions, modèles A/B/C, seuils, financement, statut.
- [unit-economics-modele-pl.xlsx](../../etude/06-complements/unit-economics-modele-pl.xlsx) : tableur de référence (les projections du §7 sont un modèle maison calé sur ses hypothèses).
- [capacite-production-agents-et-validation-stack.md](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) : débit des agents, SpacetimeDB, tests de charge, simulation, anti-bot, spikes techniques.
- [moteur-et-architecture-agents.md](../../etude/05-tech-ia/moteur-et-architecture-agents.md) : choix de la stack web TypeScript, testabilité.
- [faisabilite-mmo-solo.md](../../etude/05-tech-ia/faisabilite-mmo-solo.md) : opérations solo, hébergement, live-ops, taille de lancement.
- [art-par-le-code-vectoriel-procedural.md](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md) : voie code, style guide exécutable.
- [risques-juridiques-ip-ia-regulation.md](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) : Anthropic, IP, DSA, RGPD, mineurs, monétisation, checklist J-90.
- [acquisition-lancement-mmo-et-perception-ia-cible.md](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md) : Steam Playtest et Next Fest, créateurs, doctrine IA, fake door.
- [taille-marche-tam-sam-som-tactical-mmo.md](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md) : SOM, pays, plateformes.
- [economie-mmo-faucets-sinks-rmt.md](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) : puits et robinets, KPI économiques, anti-RMT.
- [retention-progression-onboarding-respect-du-temps.md](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md) : entonnoirs cibles J1-J90.
- [ia-dans-le-jeu-video-perception.md](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md) : perception de l'IA, clones, contrainte de Claude Code.
- [ce-que-veulent-les-joueurs.md](../../etude/00-synthese/ce-que-veulent-les-joueurs.md) : achats motivés par les amis.
- [combat-tactique-multijoueur-pvp-equilibrage.md](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md) : timer, AFK, temps morts en groupe.
- [architecture-sociale-mmo-guildes-interdependance.md](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md) : Discord, guildes.
- [../SELECTION.md](../SELECTION.md) : choix de P1, failles corrigées, points bloquants communs.
