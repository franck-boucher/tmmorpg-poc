# GISANT : production, technique et business

> Proposition 3 (voie **génération IA à fond**, assumée, divulguée et rendue diégétique). Document 3 sur 3 : comment on le construit seul avec des agents, combien ça coûte, comment ça se vend, comment ça se protège et comment on décide d'arrêter ou de continuer.
> Date : 4 décembre 2026. Nom de travail : GISANT (repli : « Le Gisant »).
> Sources : l'étude du projet, citée en liens relatifs. Les chiffres marqués **[CALCUL]** sont recalculés ici ; ceux marqués **[ESTIMATION]** sont des hypothèses de travail à mesurer ; ceux marqués **[À VÉRIFIER]** n'ont pas de source primaire dans l'étude.

---

> **Version 2 (4 décembre 2026, après revue du juré faisabilité et de l'avocat des joueurs).** Les règles, nombres et noms font foi dans le [game design](01-game-design.md) (constantes partagées au §23) ; le visuel et le lore dans la [partie 2](02-univers-et-direction-artistique.md). Changements majeurs de cette partie : écart au cadrage affiché en tête (§0.1) ; MVP réestimé module par module (§5.1) et accès anticipé repoussé à **octobre 2028** ; budget Claude en deux branches ; budget-temps de l'auteur plafonné à 45 h ; Nano Banana exclu de la production ; aucune image générée publique avant le verrouillage de la DA ; Bail qui ne vend que ce qui existe ; anglais à l'accès anticipé ; plan « pari » distinct du plan « survie » (§8.8) ; renfort de modération indexé sur les joueurs actifs.

## 0. Ce qu'il faut retenir en une page

| Sujet | Décision | Pourquoi (données) |
|---|---|---|
| **Moteur** | Monorepo **TypeScript**. Librairie de règles **pure et déterministe** (`packages/rules`) partagée par le client, le serveur, le certificateur, les replays et les bots. | Pour des agents, le meilleur moteur est celui où tout est texte et vérifiable sans écran. On suppose qu'un joueur en tirera un solveur : l'économie est conçue pour que cela ne rapporte rien de revendable. |
| **Client** | **PixiJS v8** et **UI en DOM**. Vue tactique **vectorielle** superposable, jamais retirée. Build **Electron** pour Steam (gardé dans le MVP : c'est le cadrage « PC + navigateur », pour environ 60 sessions). | La DA générée doit rester lisible en combat. |
| **Serveur** | **SpacetimeDB (module TS)**, GO conditionnel à une réponse écrite de Clockwork Labs ; **plan B Colyseus + Postgres**. | Licence « une instance en production » non définie. |
| **Coût par joueur** | ~0,02 à 0,03 € par joueur actif mensuel en infra marginale ; **zéro génération IA au runtime** ; modération du chat budgétée à part. | [CALCUL] §1.6. |
| **Modèle** | **La Mâchoire** gratuite et illimitée (niv. 1-20, son Creux, tout Creux reçu par lien une fois) + **le Bail** à **6,99 €/mois** par humain, **qui ne vend que ce qui existe**. **Aucune boutique, jamais.** | Monsters & Memories : 36 000 abonnés sans boutique en 2026. Le contenu fait par les joueurs exige une **grande base gratuite de visiteurs**. |
| **Seuils** | ~430 Baux couvrent les coûts fixes ; ~1 000 Baux paient en plus 2 000 € net au dev ; 12 000 à 20 000 Baux ≈ 42 000 à 70 000 € nets encaissés par mois. | [CALCUL] §6.4. |
| **Deux plans** | **Plan survie** (central : ~2 400 Baux à M12) et **plan pari** (12 000 à 20 000 Baux), avec des leviers et une porte d'activation propres (§8.8). | Le pari ne doit pas être seulement le scénario optimiste d'un tableur. |
| **Calendrier** | Spikes déc. 2026 → août 2027 (S3 d'abord) ; tranche verticale sept. 2027 → janv. 2028 ; production févr. → sept. 2028 ; **accès anticipé octobre 2028** (M+22) ; régions 30-40 au calendrier de l'auteur (cible EA + 4 mois) ; 1.0 en 2030. | MVP réestimé à **~4 500 sessions d'agent** (§5.1), soit 1,6 fois le MVP type de l'étude après retraits. Confiance faible à moyenne. |
| **IA (doctrine)** | « Chaque donjon de ce monde est agencé et programmé par un humain. Ce que rêve le dieu, une machine le rêve pour lui. » Trois sigles : **œil fermé**, **main outillée**, **main**. | La cible FR rejette d'abord la **dissimulation** (19 avis hostiles sur 24). |
| **Bloquants avant la 1re ligne de production** | (1) **S0** : statut contractuel du code (Commercial Terms) et mesure du plafond, **avant** toute roadmap ferme ; (2) licence SpacetimeDB écrite ; (3) **liste blanche juridique des modèles** en semaine 2 (Nano Banana exclu d'ici là) ; (4) recherche de marque et liste courte de noms inventés ; (5) registre de provenance prêt **avant la première image** ; (6) **arbitrages de l'utilisateur sur l'écart au cadrage** (§0.1). | [risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md). |

### 0.1 Écart au cadrage : ce que l'utilisateur doit trancher (v2)

Le cadrage dit « aucune ressource hors abonnement Claude ». Le pari complet ne tient pas dans ce cadrage. Nous listons **toutes** les entorses, pas une seule :

| # | Entorse | Montant [ESTIMATION] | Évitable ? |
|---|---|---|---|
| E1 | **Statut contractuel du code** : les CGU grand public (Max, Ultra) interdisent l'usage commercial dans l'EEE. Il faut une offre sous Commercial Terms (Team, prix et quotas **inconnus**) **ou** l'API au réel | Team : [À VÉRIFIER] ; API : **~25 000 à 36 000 $** pour ~4 500 sessions (au ratio de l'étude, 5,7 à 8 $ par session) | Non, sauf confirmation écrite d'Anthropic |
| E2 | **Génération fal** (images, LoRA, sons) | ~1 700 $ sur le MVP, 60 à 120 $/mois ensuite | Non (voie IA) ; le pack Tracé l'éviterait |
| E3 | **Serveurs, stockage, CDN** | 40-80 €/mois en spikes, 650-800 €/mois à l'EA | Non |
| E4 | **Trésorerie de vie de l'auteur** jusqu'à l'EA (22 mois) | ~44 000 € à 2 000 €/mois | C'est la vraie question |
| E5 | **Juridique et administratif** (avocat, CGU, INPI, SASU, comptable) | 2 000 à 4 500 € | Non |
| E6 | **Humains payés** : relecteurs natifs EN, ES, PT-BR ; co-auteurs d'humour ; **compositeur** ; panel S2 | 5 000 à 9 000 € | Partiellement (partage de revenus, crédits) |
| E7 | **Modération et support à l'échelle** (bénévoles puis prestataire indexé sur les MAU, §11.4) | 0 € sous 20 000 MAU ; 1 500 à 6 000 €/mois au-delà | Non au niveau du pari |

**Deux branches proposées à l'utilisateur** :
- **Branche A, dans le cadrage** (recommandée pour démarrer) : on ne construit que les spikes (S3, S1 en pack Tracé, S2 en panel, S4) et la tranche verticale **si** G1 est vert. Coût hors abonnement : ~4 000 € sur 9 mois, aucune trésorerie de vie engagée. Aucune promesse publique de MMO avant G1.
- **Branche B, le pari complet** : E1 à E7 acceptés, ~72 000 € de trésorerie avant l'EA (§7.3), budget Claude au réel si Team ne suffit pas.

**Rien de la branche B n'est engagé avant la réponse de l'utilisateur à G0.**

## 1. Stack technique

### 1.1 Principes non négociables

1. **Un seul actif central : le moteur de règles pur.** `rules.apply(état, intention, rng) → (état', événements)`. Aucune I/O, aucun `Date.now()`, aucun `Math.random()`, aucun flottant dans la logique (entiers et points fixes), ordre d'itération figé, PRNG à graine (xoshiro128\*\*). Un combat se rejoue à l'octet près à partir de `(version_des_règles, graine, journal de commandes)`. C'est lui qui sert le serveur, l'aperçu client, les replays de 20 s du rapport du matin, la certification des Creux, l'équilibrage, les bots de charge et l'anti-triche ([moteur-et-architecture-agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md), TL;DR).
2. **Tout est donnée validée.** Classes, sorts, Songes, Consignes, salles-gabarits, Creux, Spasmes, quêtes : du JSON ou du YAML avec un schéma (zod), validé par le moteur. Un agent peut produire, relire et tester du contenu sans ouvrir d'éditeur graphique.
3. **Le serveur est autoritaire et bête.** Il valide, persiste et diffuse. Il ne contient aucune règle de jeu qui ne soit pas dans `packages/rules`. C'est ce qui rend la bascule SpacetimeDB → Colyseus faisable en semaines et non en mois ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §3.5).
4. **Le web est la plateforme n°1.** Premier combat jouable en moins de 90 s depuis un lien, sans installation et sans compte (règle du Vibe Jam reprise dans [capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), « Idées à voler »).
5. **Aucune génération IA au runtime.** Tout ce qui est « rêvé » est généré **hors ligne**, sélectionné, post-traité par code, signé et versionné. Conséquences : coût d'IA par joueur nul, pas de « Live-Generated » à déclarer sur Steam, pas d'obligation AI Act art. 50(1), et aucune surprise d'image produite devant un joueur.

### 1.2 Choix par couche

| Couche | Choix | Plan B | Raison principale | Piège à connaître |
|---|---|---|---|---|
| Langage | TypeScript strict partout | — | Un seul langage pour client, serveur, outils et simulateur ; très bien couvert par les modèles | Interdire `any` et les flottants dans `rules` par lint |
| Règles | `packages/rules` (pur, déterministe) | — | Oracle des agents ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) « À faire ») | Les replays doivent survivre aux patchs : on **garde chaque version publiée** du moteur (paquet versionné, chargé à la demande pour rejouer) |
| Grammaire des Consignes | `packages/consignes` : conditions × actions × cibles, **8 × 8 au MVP** (6 × 6 pour S1), 12 Consignes max par défenseur | — | Programmation sans texte, trilingue par nature | Le serveur **n'envoie jamais** les Consignes brutes au client visiteur, seulement les intentions calculées (voir §4) |
| Client rendu | **PixiJS v8** (WebGL 2, WebGPU si dispo) | Phaser 4 | Rendu 2D léger, atlas, filtres ; la scène est « peinte » | Budget mémoire GPU des fonds peints sur portables bas de gamme |
| Animation | **Rigs de découpe maison** (`rig.json` : pièces, pivots, clés), générés et ajustés par agents | Images clés fixes | L'animation 2D générée reste le maillon faible ([generation-assets-ia-2026](../../etude/05-tech-ia/generation-assets-ia-2026.md) TL;DR) | **Ne pas utiliser le runtime Spine** : sa licence exige une licence de l'éditeur Spine [À VÉRIFIER] ; format maison = zéro dépendance |
| Vue tactique | `packages/render-tactical` : grille, zones, intentions (case **et** temps), lignes de vue, en **vectoriel** superposé | — | Lisibilité garantie quelle que soit la richesse du fond | Encodage des intentions **par forme + motif + icône**, jamais par la couleur seule (palette cramoisi / vert de bile = piège daltonien) |
| UI | DOM + CSS (framework léger, p. ex. Preact ou Solid) | — | Inventaire, Étal, éditeur de Creux, chat : le DOM est testable par Playwright et accessible | Garder l'UI hors du canvas pour l'accessibilité et le zoom |
| Éditeur de Creux | DOM + canvas Pixi, glisser-déposer sur gabarits, Consignes en icônes | — | « Créer, c'est réarranger » | Annuler/rétablir illimité, sauvegarde locale, validation en direct par le moteur |
| Serveur temps réel | **SpacetimeDB, module TypeScript** | **Colyseus (MIT) + Postgres** | Base qui sert de serveur ; BitCraft tourne dessus ; Opus 5.5 réussit 87,6 % des évaluations TS de l'éditeur | Licence BSL « une instance en production » non définie ; pas de webhooks entrants ; inter-bases synchrone seulement « planned » |
| Certification | `apps/worker-certif` (Node/Bun), file de travaux, test séquentiel | — | Calcul lourd hors de la base transactionnelle | Prioriser la file (voir §1.4) ; idempotence par hash du Creux |
| Paiement | `apps/billing` : Paddle (Merchant of Record) → appel signé au serveur ; Steam pour les comptes venus de Steam | Stripe Managed Payments | Le MoR absorbe TVA, fraude et rétrofacturations ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §2.1) | Règles Steam sur les achats in-game ambiguës : **hypothèse prudente**, les comptes Steam paient via Steam (à faire confirmer par Valve) |
| Authentification | Invité (sans compte, pour « Le Creux à partager ») → compte (e-mail à lien magique, passkey) ; ticket de session Steam ; OAuth Discord optionnel | — | Friction zéro puis conversion | Fusion invité → compte sans perte du Creux ; un compte Steam et un compte web doivent pouvoir se lier une seule fois |
| Stockage objet | Replays, atlas, sauvegardes : stockage S3-compatible (Hetzner Object Storage ou Cloudflare R2) | — | Replays = graine + commandes, 2 à 6 Ko compressés [ESTIMATION] | Politique de rétention (RGPD) : 30 jours sauf replays épinglés |
| CDN | Cloudflare devant le client web et les atlas | Bunny | Les atlas « riches » pèsent : l'egress devient un poste | Tarifs Cloudflare non lus dans l'étude [À VÉRIFIER] |
| Télémétrie | Événements → fichiers Parquet sur stockage objet → **DuckDB** pour les agents | ClickHouse si > 50 000 MAU | Interrogeable en SQL par un agent sans serveur d'analytics | Consentement pour l'analytics non essentiel ; télémétrie anti-triche sous intérêt légitime documenté |
| Observabilité | Prometheus + Grafana auto-hébergés, Sentry (offre gratuite au départ) | — | Alertes SLO, traces d'erreurs client | Ne pas envoyer de données personnelles dans les traces |
| Desktop | **Electron** + steamworks.js | Tauri | Chromium embarqué = même moteur JS et même rendu que le navigateur | Poids (~100 Mo) acceptable sur Steam ; Steam Deck : tester le contrôle à la manette tôt |
| Mobile (2030) | Capacitor ou Tauri mobile, même client | — | Le battement à 2 temps est naturellement compatible avec le tactile | Apple 3.1.1 et 1.2 (UGC, chat) ; pas d'IAP tant qu'il n'y a pas de boutique : le Bail passe par l'IAP sur iOS (commission) |

### 1.3 Ce qu'est un Creux, techniquement

Un Creux est un document JSON versionné, petit (2 à 15 Ko), validé par `packages/rules` avant toute publication :

```json
{
  "schema": "creux/1",
  "id": "cx_7Q2K",
  "proprietaire": "loc_51",
  "profondeur": 2,
  "regles": "rules@0.14.3",
  "salles": [
    {
      "gabarit": "nef-9x11-a",
      "terrain": [["os", 3, 4], ["fosse", 6, 2]],
      "defenseurs": [
        { "parasite": "ronce-revee/rare-2", "case": [4, 9],
          "consignes": [
            { "si": ["intrus_a", 2, "coeur"], "alors": ["se_placer_devant", "intrus_le_plus_proche"] },
            { "si": ["pv_sous", 30], "alors": ["garde", "soi"] }
          ] }
      ],
      "coeur": [4, 10]
    }
  ],
  "spasme_compatible": true,
  "hash": "b3:9f1c…"
}
```

Points qui comptent :
- **Les Consignes sont des données, pas du code.** Aucune exécution arbitraire, aucun texte libre, aucune image téléversée : la modération porte sur des **agencements** (voir §4.5).
- **Le hash** identifie une version certifiée. Toute modification crée une nouvelle version, qui repasse en certification. Les replays référencent le hash et la version du moteur.
- **Migrations** : à chaque changement de règles, un script de migration convertit tous les Creux et les remet en file de certification (promesse « refontes = Creux convertis et re-certifiés », [c6](../concepts-candidats/c6.md) §10). Au-delà de ~50 000 Creux, une refonte coûte une nuit complète de calcul : **on ne fait qu'une refonte majeure par trimestre**.

### 1.4 Certification par test séquentiel : dimensionnement (v2, à mesurer)

**Méthode.** Pour chaque **tranche** de puissance (3 au MVP), on simule des visites avec des équipes de référence tirées au hasard parmi 4 compositions, jusqu'à ce que l'intervalle de confiance du taux de réussite **de la tranche** soit assez étroit pour placer le Creux dans sa bande de cote (et non pour chaque composition : c'était l'erreur de la v1, qui multipliait le budget par 4). Test séquentiel de Wald, arrêt anticipé.

**Budget** [ESTIMATION, corrigée après revue] :
- Combats par Creux : ~150 à 400 **par tranche**, soit 450 à 1 200 par Creux pour 3 tranches.
- Coût d'une visite : la v1 supposait 5 à 20 ms. Une IA de référence qui lit la télégraphie et planifie conjointement 4 personnages sur 2 temps coûtera plutôt **100 ms à 1 s**. D'où une architecture à deux étages : **triage glouton** (5-20 ms) sur tous les combats, **IA de référence** sur 10 à 20 % d'entre eux, MCTS sur les seuls Creux frontières.
- Avec 1 500 publications par nuit, ~1 000 combats par Creux, 85 % gloutons à 15 ms et 15 % de référence à 300 ms : ~19 000 + 67 500 secondes-cœur ≈ **24 h-cœur**, soit **3 h sur 8 cœurs** ou **1,5 h sur 16**. Une AX102 dédiée (16 cœurs) est budgétée dès l'EA.
- **Refonte majeure** : 50 000 Creux × 1 000 combats ≈ 50 M de combats ≈ 2 à 3 nuits sur deux machines : **une refonte majeure par semestre au plus**, re-certification étalée sur une semaine (Creux de la vitrine et du Panthéon d'abord).
- **Ces chiffres sont mesurés au spike T3** avec la vraie IA de référence, avant tout engagement.

**La paie suit les humains** : après 30 visites humaines distinctes, le robinet est indexé sur la **réussite humaine observée** ; la simulation sert à publier, à refuser et à coter au départ. **Pendant un Spasme**, 10 % des Creux sont re-simulés sous le mutateur ; les autres sont payés au plus ×1,0 jusqu'à leur re-cote.

**Ordre de la file** : (1) Creux du Panthéon et Antres de l'auteur touchés par une refonte ; (2) premières publications d'un nouveau joueur (certification **en moins de 10 minutes** en journée, sur un quota de cœurs réservé) ; (3) republications ; (4) re-certifications de fond.

**Garde-fou anti-exploitation** : un Creux est automatiquement **recoté ou décertifié** si, sur au moins 30 visites d'humains distincts, le taux de réussite humain s'écarte de plus de 25 points de celui des équipes de référence (constante unique, game design §23).

### 1.5 Modèle de données (tables principales)

| Domaine | Tables | Remarques |
|---|---|---|
| Identité | `compte`, `humain` (lien de comptes), `session`, `palier_confiance`, `consentement` | Un Bail est attaché à l'**humain**, pas au personnage |
| Jeu | `personnage`, `inventaire`, `parasite_capture`, `bestiaire_canon`, `relique`, `quete_etat` | 64 bits pour toute quantité de monnaie (leçon de l'int32 de Rétro, [economie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) §C.18) |
| Creux | `creux`, `creux_version`, `certification`, `visite`, `rapport_absence`, `respect` | `visite` stocke humain visiteur, hash, résultat, durée, replay |
| Monde | `porte` (Mur des Portes), `foyer` (combats publics en cours), `spasme`, `pronostic`, `fournee`, `pantheon`, `grimoire_accord` | Les Foyers sont des vues sur les combats ouverts |
| Combat | `combat`, `battement`, `intention`, `replay` | Journal append-only, rejouable |
| Économie | `moelle_grand_livre` (journal immuable), `loyers_grand_livre`, `etal_ordre`, `sequestre`, `robinet_mondial` | Bilan de conservation nocturne au centime |
| Modération | `signalement`, `decision` (exposé des motifs DSA), `appel`, `sanction` | Toute sanction définitive porte l'identifiant de l'humain qui l'a validée |
| Paiement | `bail`, `transaction_mor`, `bail_offert` | Écrit uniquement par `apps/billing` via un reducer signé |

### 1.6 Hébergement et coût par joueur

| Étape | Infrastructure | Coût mensuel HT [ESTIMATION sur tarifs de l'étude] | Capacité visée |
|---|---|---|---|
| Spikes (déc. 2026 → mai 2027) | Hetzner Cloud (VM dédiée 37 €) + Maincloud Free ou auto-hébergé + Cloudflare | 40 à 80 € | « Le Creux à partager » : jusqu'à ~5 000 visiteurs par jour, surtout statique + petit serveur |
| Tranche verticale / alpha | AX42 prod (99 €) + AX42 certification (99 €) + stockage objet (~10 €) | ~210 € | 300 testeurs simultanés |
| Bêta Steam Playtest | AX102 prod (259 €) + AX42 réplique (99 €) + AX42 certification (99 €) + générateurs de charge à l'heure | ~470 € + < 50 € par campagne de charge | 5 000 simultanés, test à 10× la vague |
| Accès anticipé, régime central | AX102 prod + AX42 réplique/sauvegardes + AX102 certification et simulation + stockage + CDN | **~650 à 800 €** | 2 000 à 5 000 simultanés ; infra **prête pour ×5**, testée à **≥ 10×** |
| Régime optimiste | 2 à 3 AX102 (prod, certification, réplique) + 1 AX162 de réserve + CDN payant | 1 500 à 2 500 € | 20 000+ simultanés, sous réserve de la licence SpacetimeDB multi-nœuds |

**Coût par joueur** [CALCUL] :
- **Marginal infra** : ~0,02 à 0,03 € par joueur actif mensuel (tour par tour économe en messages, replays de quelques Ko, atlas servis par CDN).
- **Runtime IA** : **0 €** pour le jeu. La modération du chat sur Haiku 5.5 coûte ~0,01 $ par joueur et par mois : elle est **budgétée à part, en API sous Commercial Terms** (quelques dizaines d'euros par mois au régime central), et non sur des crédits d'abonnement grand public.
- **Tout compris au régime central à M12** (~7 800 MAU, ~2 400 Baux, ~1 950 € de coûts mensuels, §6) : **~0,25 € par MAU**, **~0,80 € par Bail**, soit ~23 % du net encaissé par Bail.
- **Poste à surveiller propre à la voie IA** : l'**egress des atlas peints**. 30 familles × 3 variantes × feuilles de poses en WebP/AVIF ≈ 60 à 150 Mo de contenu total, chargés à la demande. Cible : premier combat jouable avec **moins de 20 Mo** téléchargés ; le reste en flux.

**Règle de survie** (Stormgate, AoC) : sauvegarde chiffrée quotidienne hors Hetzner, procédure de restauration chronométrée (< 1 h, < 5 min de perte), script de redéploiement sur machine nue testé **chaque trimestre**.

---

## 2. Architecture pour agents

### 2.1 Monorepo

```
gisant/
├─ AGENTS.md                  # règles globales : déterminisme, interdits, carte du dépôt
├─ docs/
│  ├─ adr/                    # décisions d'architecture numérotées (une par choix structurant)
│  ├─ design/                 # GDD vivant, glossaire (Moelle, Loyers, Bail…), lexique interdit
│  └─ runbooks/               # incidents, refonte, Spasme, Fournée, appel DSA
├─ packages/
│  ├─ rules/                  # moteur pur : grille, battement, Gardes→Déplacements→Frappes→Effets
│  ├─ consignes/              # grammaire si/alors, évaluation, télégraphie des intentions
│  ├─ creux-schema/           # schémas zod, migrations entre versions
│  ├─ content/                # données : classes, 14 sorts/classe, Songes, salles, quêtes, Spasmes
│  ├─ sim/                    # IA gloutonne, MCTS, équipes de référence, Rêvés, certification
│  ├─ render-tactical/        # vue vectorielle des intentions (case et temps)
│  ├─ render-scene/           # scène peinte, atlas, rigs de découpe, parallaxe
│  ├─ ui/                     # composants DOM
│  ├─ i18n/                   # FR (source), ES, PT-BR ; clés + crédits des relecteurs
│  ├─ telemetry/              # schéma d'événements, envoi, consentement
│  └─ provenance/             # Fiches de fabrication, sigles œil fermé / main, vérification
├─ apps/
│  ├─ web/                    # client navigateur (le jeu + « Le Creux à partager »)
│  ├─ desktop/                # Electron + Steamworks
│  ├─ server/                 # module SpacetimeDB (validation, persistance, diffusion)
│  ├─ worker-certif/          # certification séquentielle, Nuits du Gisant, re-certifications
│  ├─ billing/                # Paddle/Steam → reducer signé, Bail offert
│  ├─ admin/                  # console de l'auteur : décisions, Spasmes, gels, appels
│  └─ discord-bot/            # lecture seule + liens de Creux ; ne publie jamais sans validation humaine
├─ art/
│  ├─ masters/                # planches maîtresses validées par l'auteur (références de style)
│  ├─ prompts/                # gabarits de génération versionnés
│  ├─ raw/                    # sorties brutes (hors dépôt git, stockage objet, hash dans le dépôt)
│  └─ final/                  # assets post-traités + fiche de fabrication à côté de chaque fichier
└─ tools/
   ├─ art-pipeline/           # quantification palette, contour d'encre, découpe en pièces
   ├─ art-lint/               # silhouettes 48-64 px, contraste des intentions, daltonisme
   ├─ loadtest/               # bots headless SDK réel, paliers 500 / 2 000 / 10 000
   ├─ redteam/                # agents qui cherchent Creux-fermes, collusion, duplication
   └─ balance/                # rapport nocturne, proposition de patch de données minimal
```

Chaque paquet a son propre `AGENTS.md` court (≤ 150 lignes) : responsabilité, invariants, commandes de test, fichiers interdits. C'est la condition pour faire travailler 3 ou 4 agents en parallèle sans qu'ils s'écrasent ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), « Patterns transversaux » n°2).

### 2.2 Un oracle par module

Les projets par agents réussissent là où un vérificateur automatique existe ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), pattern n°1). On en écrit un par module **avant** le module.

| Module | Oracle | Exemple de test |
|---|---|---|
| `rules` | Tests de propriétés (fast-check) + replays dorés | « Rejouer 10 000 combats aléatoires deux fois donne le même hash d'état » ; « l'ordre Gardes → Déplacements → Frappes → Effets est respecté quel que soit l'ordre de saisie » ; « aucune action lourde en double dans un battement » |
| `consignes` | Table de vérité + fuzzing | « Toute Consigne valide produit une intention télégraphiable (case ET temps) » ; « aucune Consigne ne boucle » |
| Déterminisme multi-environnement | Même suite exécutée sous Node, Chromium, Firefox, WebKit et Electron | Hash d'état identique après 1 000 battements |
| `creux-schema` | Migrations aller-retour | « Migrer un Creux v1 → v2 puis le rejouer donne la même issue que l'ancien moteur, ou le marque explicitement à re-certifier » |
| `sim` / certification | Creux de référence à cote connue | 40 Creux « étalons » (dont 10 pièges : ferme facile, Creux impossible, faille de pathfinding) doivent ressortir dans la bonne bande |
| Économie | Invariant de conservation | « Moelle créée − Moelle détruite = Δ masse monétaire », à l'unité près, après chaque test et chaque nuit |
| Serveur | Tests d'intégration contre une instance locale | Rejeu d'un journal de 2 000 bots ; aucune violation d'invariant |
| Client | Playwright + captures | Parcours « lien partagé → combat → construire un Creux → partager » en moins de 90 s sur un profil réseau 4G |
| Art | `art-lint` | Palette ≤ 24 couleurs verrouillées ; silhouette identifiable à 48 px (test de classification par un petit modèle local) ; contraste des intentions ≥ 4,5:1 ; simulation deutéranopie/protanopie |
| Provenance | `provenance check` | Échec de la CI si un fichier de `art/final` n'a pas de Fiche de fabrication complète ou si son sigle ne correspond pas |
| i18n | Complétude + longueur | Aucune clé manquante ; aucun texte ES/PT-BR sans relecteur crédité |

### 2.3 Simulations headless

| Simulation | Fréquence | Volume | Sortie |
|---|---|---|---|
| Certification des Creux | Continue (jour : priorité nouveaux joueurs ; nuit : tout) | 600 000 combats/nuit au MVP | Cote 1-10, taux de réussite, durée, verdict de certification |
| Équilibrage des classes et sorts | Nuit | Matrice 4 classes × builds × compositions × familles de Songes, ~100 000 combats | Winrates (cible 45-55 %), dominance d'un sort (> 40 % des dégâts = alerte), diversité des builds ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §4.3) |
| Rêvés contre humains | Hebdomadaire | 10 000 combats | Vérifier que 2 Rêvés restent **en dessous** d'un humain moyen (D4 : pas de soutien critique, pas de lecture de télégraphie) |
| Spasme candidat | Avant chaque validation | 5 000 Creux échantillonnés × mutateur | Variation de réussite par Profondeur ; pronostic des Prédicateurs |
| Économie simulée | Nuit | Profils de bots (casual, bâtisseur, farmer, colluseur) sur 90 jours simulés | Inflation projetée, revenu horaire par activité (alerte > 1,5 × médiane) |
| Red team LLM | Hebdomadaire | Quelques centaines de combats et d'essais de collusion sur Haiku 5.5 (~0,02 $ par combat) | Schémas d'exploitation, revenu obtenu / revenu honnête (seuil **1,3**) |
| Charge | Après chaque changement de schéma + hebdomadaire | 500 / 2 000 / 10 000 bots | p95 < 100 ms, p99 < 300 ms, zéro violation d'invariant |

---

## 3. Pipeline de développement par agents

### 3.1 Rôles

| Agent (rôle) | Modèle | Périmètre | Ne touche jamais |
|---|---|---|---|
| **Architecte** | Opus 5.5 | ADR, découpage en tickets indépendants, revue des interfaces entre paquets | Le contenu, l'art |
| **Moteur** | Opus 5.5 | `rules`, `consignes`, `creux-schema` | Le serveur, l'UI |
| **Serveur** | Opus 5.5 (Sonnet échoue sur ~1 tâche SpacetimeDB sur 4, [capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) | `apps/server`, `apps/billing`, migrations | Les règles (il les importe) |
| **Client** | Sonnet 5.5 | `apps/web`, `render-*`, `ui`, éditeur de Creux | Les règles, la base |
| **Atelier** (art) | Sonnet 5.5 + MCP fal | Génération selon gabarits, post-traitement, rigs, `art-lint`, Fiches de fabrication | La validation finale (humaine) |
| **Scribe-données** | Sonnet 5.5 | Données de sorts, Songes, salles-gabarits, tables de butin ; **jamais** de texte joueur | Les textes de quête (écrits par l'auteur) |
| **Banc d'essai** | Haiku 5.5 en sous-agents, Batch API | Simulations, rapports nocturnes, red team | Le code de production |
| **Économiste** | Sonnet 5.5 (lecture seule en prod) | Rapport quotidien, rapport mensuel public (chiffres), alertes | Toute écriture en prod |
| **Sentinelle** | Sonnet 5.5 (lecture seule en prod) | Score comportemental, graphe d'échanges, dossiers de suspicion | Toute sanction (gel provisoire seulement, via règle automatique) |
| **Greffier** | Haiku 5.5 | Tri des signalements et des tickets, préparation des exposés de motifs DSA à partir de **gabarits écrits par l'auteur** | Envoyer quoi que ce soit à un joueur |
| **Vigie** (SRE) | Sonnet 5.5 | Alertes, diagnostic, proposition de correctif, procédure de restauration | Le déploiement en prod sans validation |
| **Prédicateur** | Haiku 5.5 + simulations | Catalogue de leviers de Spasmes, simulations, calcul du pronostic | Le choix du Spasme (l'auteur valide en 15 min) |

Pas d'*agent teams* par défaut (environ 7 fois plus de tokens) ; parallélisme par **tickets indépendants** avec fichiers de verrou, comme sur le compilateur C d'Anthropic ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §1.3).

### 3.2 Skills (`.claude/skills/`)

| Skill | Contenu |
|---|---|
| `rules-engine` | Invariants du moteur, interdits (flottants, aléa non semé), comment ajouter un sort avec ses tests de propriétés |
| `consignes-grammar` | Ajouter une condition ou une action, la télégraphie associée, les tests de non-boucle |
| `creux-certification` | Lire un rapport de certification, ajouter un Creux étalon, diagnostiquer un faux positif |
| `spacetime-module` | Conventions du module, reducers idempotents, migrations à chaud, *kill switches* par système |
| `pixi-scene` | Budget mémoire, atlas, rigs de découpe, superposition de la vue tactique |
| `art-gen-fal` | Liste blanche des modèles, gabarits de prompt, références de style, coût par lot, interdits (aucun nom d'artiste, aucun style « à la manière de », aucune référence à une IP existante) |
| `art-lint` | Seuils de palette, silhouette, contraste, daltonisme, et que faire quand ça échoue |
| `provenance` | Remplir une Fiche de fabrication, choisir le sigle, archiver les CGU du modèle à la date de génération |
| `replay-debug` | Rejouer un combat d'un joueur à partir de son lien, bisecter une désynchronisation |
| `balance-patch` | Principe « minimum de changements pour revenir à 45-55 % » ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §4.1), patch de **données** seulement |
| `i18n` | Ajout de clés, longueur maximale, crédit des relecteurs, interdiction de publier une traduction non relue |
| `release` | Notes de patch (brouillon de faits, **rédaction finale par l'auteur**), migration, canari, retour arrière |
| `incident` | Gravités, qui prévenir, message type écrit par l'auteur, prolongation automatique des Baux |
| `dsa-decision` | Gabarits d'exposé des motifs (art. 17), mention des moyens automatisés, délais d'appel |
| `economy-report` | Calcul des KPI, format du rapport mensuel public |

### 3.3 Serveurs MCP

| MCP | Usage | Restriction |
|---|---|---|
| SpacetimeDB (officiel) | Schéma, requêtes, logs en dev et staging | **Lecture seule en production** |
| fal | Génération et estimation de coût | Budget plafonné par lot ; liste blanche de modèles codée dans le skill |
| Playwright | Tests visuels et parcours | — |
| GitHub (`gh`) | Tickets, PR, CI | Aucun merge sur `main` sans revue humaine pour les zones sensibles (§3.4) |
| DuckDB (local) | Requêtes sur la télémétrie | Données pseudonymisées seulement |
| Discord | **Lecture** des canaux de retours, extraction de bugs | **Aucune publication** par un agent : tout message public est écrit ou réécrit et signé par l'auteur |

### 3.4 Revues

- **Zones à deux clés** (agent relecteur + auteur obligatoire), **réduites en v2** à ce qui touche l'argent et la confiance : `billing` et économie (`moelle_grand_livre`, robinet, Étal), plus les sanctions définitives. Le moteur de règles, les migrations et la provenance passent par des oracles automatiques (tests de propriétés, replays dorés, `provenance check`) et une revue d'agent.
- **Zones à une clé** (agent relecteur + CI verte) : UI, rendu, outils, contenu de données validé par simulation.
- **Revue humaine du ressenti** : 4 à 6 h par jour de l'auteur, centrées sur le *game feel*, la DA, les textes et les Antres. C'est le vrai goulot ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §1.5) : la planification le réserve en premier.
- **Revue de distance avec l'existant** : chaque nom, silhouette de classe ou de Songe, key art et écran clé passe une vérification « aucune ressemblance avec une IP connue » (liste noire de termes, comparaison d'images par similarité). **Corpus v2** : l'installé, les jeux de donjon gothiques (étiquette « Darkest Dungeon-like » : classes en costumes d'époque, encre brun-gris), les mondes bâtis sur un titan (étiquette « Xenoblade »), les archétypes bannis (masque à bec, croisé, nonne, pilleur de tombes). Liste noire chiffrée : le couple **6 points d'action / 3 points de mouvement**. Relecture finale par une tierce personne. Le prompt système de Claude Code refuse déjà de recréer un jeu existant précis ([ia-dans-le-jeu-video-perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)) ; on en fait une règle du dépôt.

### 3.5 CI (GitHub Actions)

| Étape | Bloquante | Durée cible |
|---|---|---|
| Lint, typecheck, interdits du moteur (flottants, `Math.random`) | Oui | < 2 min |
| Tests unitaires et de propriétés | Oui | < 5 min |
| Replays dorés (500 combats) + déterminisme Node/Chromium/Firefox/WebKit | Oui | < 6 min |
| Certification des 40 Creux étalons | Oui | < 4 min |
| Fumée de simulation (1 000 combats, aucun crash, invariants) | Oui | < 3 min |
| `art-lint` + `provenance check` + scan de licences (SBOM, `THIRD_PARTY.md`) | Oui | < 3 min |
| Taille du bundle (premier combat < 20 Mo) et temps de premier rendu | Oui | < 3 min |
| Playwright parcours critiques | Oui | < 8 min |
| Charge 2 000 bots | Hebdomadaire + changement de schéma | 1 h |
| Déploiement staging, puis canari prod (5 % des sessions) | Manuel (auteur) | — |

### 3.6 Budget-temps de l'auteur (v2 : plafond de 45 h par semaine)

La v1 sous-estimait le temps humain d'un facteur 2 à 3. Budget hebdomadaire chiffré par phase [ESTIMATION] :

| Poste | P0-P1 (spikes) | P2-P3 (tranche et production) | Accès anticipé |
|---|---:|---:|---:|
| Revue des PR (zones à deux clés réduites) et arbitrages | 10 h | 11 h | 6 h |
| Jeu, ressenti, playtests | 8 h | 6 h | 4 h |
| Écriture (≈ 25 000 mots pour 1-30, puis 10 000 pour 30-40, sur ~30 semaines : ~1 000 à 1 200 mots/sem.) | 3 h | 6 h | 5 h |
| Antres de l'auteur (**100 à l'EA**, 25 min chacun ; 300 à la 1.0) | — | 1,5 h | 1 h |
| Revue d'art en lot | 2 h | 3 h | 1,5 h |
| Communauté (Discord, réponses écrites à la main) | 4 h | 4 h | 4 h |
| Devlog vidéo (bimensuel, 3-4 h) | 2 h | 2 h | 2 h |
| Opérations (digest, gels, appels, Spasmes) | — | — | 10 h |
| Juridique, administratif, coordination des relecteurs et du compositeur | 3 h | 2 h | 2 h |
| Marge | 5 h | 4 h | 4,5 h |
| **Total** | **37 h** | **39,5 h** | **40 h** |

Règles :
- **Shorts, TikTok et Twitch : zéro avant G2.** Ensuite, les Shorts sont des replays de 20 s montés par un agent, titrés et validés par l'auteur (30 min par semaine, compris dans « communauté »).
- **Week-end : repos, avec astreintes automatiques.** Les gels provisoires sont **prolongés jusqu'au lundi** (annoncé dans les CGU), les incidents graves coupent le système concerné (*kill switch*) et attendent l'auteur, les appels DSA ont un délai annoncé de 7 jours.
- **Mesure du plafond Claude en semaine 1** (protocole du dossier capacité) : si l'équivalent hebdomadaire couvre moins de **2,5 agents en parallèle × 35 h**, le calendrier du §5 glisse proportionnellement.
- Au-delà de 45 h pendant 3 semaines : on coupe du périmètre, jamais du sommeil.

## 4. Anti-bot et anti-triche

### 4.1 Ce qui est propre à GISANT

GISANT a moins de surface de triche classique qu'un MMO de farm (pas de récolte en carte ouverte, pas de PvP ouvert), mais **trois surfaces nouvelles** : les **Creux-fermes**, la **collusion** entre bâtisseurs et visiteurs, et la **fuite d'information** (connaître les Consignes d'un Creux avant d'y entrer).

### 4.2 Défense en couches

| Couche | Mesure | Paramètre de départ (à calibrer par la red team S4) |
|---|---|---|
| **Design** | Le butin des visiteurs vient du **robinet mondial**, proportionnel à la **cote certifiée** (difficulté mesurée par simulation), jamais du propriétaire | Un Creux facile rapporte peu, par construction |
| Design | Dégressivité par visiteur, par Creux et par semaine | 1er passage 100 %, 2e 50 %, 3e 25 %, puis 10 % |
| Design | **Plafond hebdomadaire de Moelle échangeable par humain vérifié** (v2) | Au-delà du plafond, rien n'est coupé : le surplus est converti en progression liée (Moelle liée, Bestiaire, Respect, jetons cosmétiques). Compte non vérifié : plafond 4 fois plus bas |
| Design | **Zone gratuite sans valeur échangeable** (v2) | Tout le butin de la tranche 1-20 est lié |
| Design | Bande de certification | Réussite > 95 % ou < 3 % = non certifié pour le butin |
| Design | Épreuve du Bâtisseur obligatoire, 1 publication par jour | Le bâtisseur doit réussir son Creux une fois |
| Design | **Loyers liés** (monnaie du bâtisseur, non échangeable) | La collusion ne rapporte que de la valeur non revendable |
| Design | Visiteurs pondérés pour le Respect et les Loyers | Constantes du game design §23 : 0,25 (< 7 jours), 0,5 (< 30 jours), 1 (≥ 30 jours ou palier de confiance) ; **0 pour sa propre Confrérie** ; jamais de poids lié au statut payant ni au réseau |
| Design | « Mains absentes » | Un personnage qui laisse ses Consignes par défaut jouer 2 battements de suite : butin échangeable nul, butin lié réduit ; le combat reste gagnable |
| Design | Captures rares et artisanat **liés au compte** jusqu'au palier de confiance | La valeur échangeable ne s'accumule pas sur des comptes jetables |
| Design | Spasmes de quinzaine qui mutent tous les Creux | Une solution scriptée ne vaut plus au Spasme suivant |
| **Serveur** | Autorité totale : le client n'envoie que des intentions ; minuteur de diastole côté serveur | 40 s + réserve 120 s (constante §23 du game design) |
| Serveur | **Brouillard de Creux** : la salle N+1 n'est envoyée qu'à l'entrée ; les **Consignes brutes ne sont jamais envoyées**, seulement les intentions calculées du battement ; **Consignes masquées par défaut** après la visite (publication volontaire seulement) | Un outil de datamining ne peut pas « lire l'esprit » à l'avance |
| Design | **Hypothèse du solveur** (v2) : un agent pilote le moteur du client | Butin de cote > 7 lié à 50 % ; variantes et objets nommés échangeables seulement au palier de confiance ; nommage réservé aux comptes anciens vérifiés ; red team S4 avec un agent-solveur |
| Serveur | Accords cachés résolus côté serveur ; leur table n'est jamais dans le client | Préserve la course à la découverte |
| Serveur | Limitation de débit par reducer et par compte | Comme Elegon ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §5) |
| **Détection** | Score comportemental nocturne : distribution des temps de planification, entropie, cycles jour/nuit, répétition des parcours de portes | Un humain hésite ; un bot a une variance anormale (trop basse ou artificiellement uniforme) |
| Détection | Graphe des échanges sur l'Étal et des visites croisées | Communautés de comptes qui ne visitent que leurs Creux mutuels ; flux de Moelle vers des mules |
| Détection | Revenu horaire par activité | Toute activité > **1,5 × la médiane** = aimant à bots à corriger ([economie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) §B.10) |
| Détection | Écart humain / référence par Creux | Voir §1.4 (± 25 points sur 30 visites) |
| **Économie** | Bandes de prix 72 h, séquestre 24 h sur ventes aberrantes, ordres plancher/plafond de PNJ, historique d'objet, taxe-puits, ratio puits/robinets 0,90-1,00 | Socle D6 |
| Économie | **Tous les comptes** (gratuits ou non) : vente sur l'Étal seulement après **10 h de jeu, niveau 12 et Épreuve du Bâtisseur réussie**, 5 ordres au début, levés par l'ancienneté et le palier de confiance, jamais par le Bail | Restriction des comptes neufs à la OSRS ([economie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) §C.3) |
| **Sanction** | Gel provisoire automatique (commerce + publication), dossier lisible préparé par la Sentinelle, **validation humaine sous 24 h** ; bans par **vagues différées** | Art. 22 RGPD : intervention humaine garantie ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §4.2) |
| Sanction | Dette de Moelle pour les acheteurs de monnaie au marché noir | Moins brutal qu'un ban, décourage l'achat |
| **Interdits** | Ni captcha, ni QTE, ni anti-triche noyau, ni prison | Inapplicables au web et détestés ([capacite-production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md) §5) |

### 4.3 Multi-compte

« Un humain = un client, un Creux par humain » est une **règle**, pas une garantie technique. On la rend **inutile** plutôt que de la policer :
- un second compte n'apporte ni Loyers (visites pondérées par le **graphe de visites** et le **palier de confiance** ; l'appareil ou le réseau partagé n'est qu'un signal, jamais un poids nul, pour ne pas punir les couples, colocations, familles, cybercafés et IP partagées d'Amérique latine), ni Respect, ni butin supplémentaire au premier ;
- le Bail est par humain et couvre tous les personnages : aucun intérêt économique à multiplier les comptes payants ;
- les Rêvés (2 au plus, gratuits) et le **mode escouade** (on les pilote soi-même) comblent le besoin d'équipe que le multi-compte servait chez l'installé.

### 4.4 Fraude au paiement

- Paddle (MoR) absorbe la fraude et les rétrofacturations ; un litige Stripe nu coûte 20 €, plus qu'un Bail ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §2.1).
- **Bail offert** : activation différée de 72 h, 3 Baux offerts par mois et par compte au plus, code lié au destinataire. C'est le vecteur classique des cartes volées.
- Prix régionaux : localisation par pays de facturation du MoR ; l'arbitrage par VPN est toléré à petite échelle (le Bail ne donne aucun avantage revendable).

### 4.5 Modération des agencements (ce à quoi on ne pense pas)

Il n'y a ni texte libre ni image dans un Creux, mais **une grille est un dessin**. Avec des tuiles d'os et des fosses, un joueur peut tracer un symbole haineux, un sexe ou un nom.
- **Détecteur** : rendu de la grille de chaque salle en image 1 bit, comparaison à une banque de motifs interdits (symboles haineux, motifs sexuels simples, lettres et chiffres en grand) et classification par un petit modèle local. Un Creux suspect est **publié sans vitrine** (visitable par lien, absent du Mur et du Panthéon) jusqu'à revue humaine.
- **Signalement en jeu** (DSA art. 16) : bouton sur chaque porte, accusé de réception, décision motivée (art. 17).
- **Noms** : les Accords et mutations du Bestiaire canonique sont nommés par les joueurs. Il y a donc **du texte libre à cet endroit**, même minimal. Règle : nom choisi dans un **vocabulaire contrôlé** trilingue (racines + suffixes, environ 2 000 combinaisons) plutôt qu'en texte libre, puis gravure après validation par simulation et revue humaine en lot hebdomadaire.
- **Chat** : filtre Haiku 5.5 en premier niveau, conservation 30 à 90 jours, chat restreint par défaut pour les déclarés de moins de 16 ans (et pour le Brésil, loi 15.211 art. 21).

---
## 5. Roadmap détaillée (v2, réestimée)

### 5.1 Réestimation module par module

La v1 estimait le MVP à 0,85 fois le MVP type de l'étude (1 400-2 500 sessions). C'était intenable : P3 ajoute l'éditeur, la certification, le Mur des Portes et les Foyers, la provenance, l'outillage d'art, le multilingue et l'Étal. **Retraits du MVP (v2)** : métiers sauf Apothicairerie et Équarrissage, Bourse des services, Bibliothèque notée, Nuits du Gisant, Époques rêvées, Profondeurs ≥ 6, éditeur au-delà de 3 salles, mécaniques de terrain régionales autres que Mâchoire et Côtebasse. **Gardés** : Electron (cadrage PC), JcJ (demande forte), anglais (pari), boss de monde (moment de foule).

| Module | Sessions d'agent [ESTIMATION] | Oracle | Dépend de |
|---|---:|---|---|
| Moteur de règles + tests de propriétés (interdits du §20) | 350 | fast-check, replays dorés | — |
| Consignes (grammaire, télégraphie, Consignes préconçues) | 150 | Table de vérité, fuzzing | Moteur |
| Schéma de Creux + migrations | 80 | Aller-retour | Moteur |
| Simulation : IA gloutonne, IA de référence, certification, worker | 400 | 40 Creux étalons | Consignes |
| Serveur (module, auth, persistance, Foyers, files) | 450 | Intégration, rejeu de 2 000 bots | Moteur |
| Client web : scène, vue Tracé, sprites ou rigs | 450 | Playwright, FPS, poids | Pipeline d'art |
| UI DOM (HUD, inventaire, Bestiaire, Étal, chat, accessibilité) | 350 | Playwright, lecteur d'écran | Serveur |
| Éditeur de Creux (3 salles, gabarits, Consignes 8 × 8) | 250 | Parcours en 90 s | Consignes |
| Mur des Portes, présence du bâtisseur, rapports, replays | 300 | Parcours, rejouabilité | Serveur |
| Rêvés et mode escouade | 80 | Simulation « Rêvé < humain » | Moteur |
| Économie (grand livre, robinet, Étal, séquestre, anti-bot) | 300 | Conservation à l'unité, red team | Serveur |
| Joutes JcJ (files, classement, normalisation) | 120 | Simulation, winrates | Moteur |
| Boss de monde (arènes reliées) | 80 | Charge à 200 humains | Serveur |
| Contenu : 4 classes, 30 familles, salles, quêtes 1-30, 100 Antres (intégration) | 300 | Simulation d'équilibrage | Tout |
| Pipeline d'art (outils, linter, provenance) | 250 | `art-lint`, `provenance check` | — |
| i18n FR/EN/ES/PT-BR | 80 | Complétude, crédits | UI |
| Billing (Paddle, Steam), Electron + Steamworks | 120 | Idempotence, paiement test | Serveur |
| Télémétrie, console d'admin, DSA, bot Discord | 200 | Tests d'intégration | Serveur |
| CI, charge, sauvegardes, restauration | 150 | Chronométrage | — |
| **Total MVP** | **≈ 4 460** | | |

Soit **~1,6 fois le MVP type** de l'étude après retraits (dans le bas de la fourchette 1,8-2,5 du juré, grâce aux retraits). À 3 agents × 35 sessions par semaine (105 sessions/semaine), cela fait **~43 semaines de développement**, plus les itérations de ressenti. Confiance : **faible à moyenne**. L'incertitude vient du plafond Claude (§0.1, E1) et des itérations de *game feel*. Si S0 impose la branche API, on réduit d'abord le MVP (une seule langue de quête au lancement, pas de boss de monde, 3 classes) avant de dépasser 3 000 sessions.

### 5.2 Vue d'ensemble

| Phase | Fenêtre | Durée | Livrable | Porte de sortie |
|---|---|---|---|---|
| **P0 Fondations et portes** | 7 déc. 2026 → 28 févr. 2027 | 12 sem. | S0 (code sous Commercial Terms, plafond mesuré), liste blanche juridique, liste courte de noms, fausse page en **pack Tracé**, arbitrages de l'utilisateur | **G0** |
| **P1 Spikes de validation** | mars → août 2027 | 26 sem. | **S3 d'abord** (prototype minimal sans art), puis S2 (panel fermé), S2b (sprite de production), **S1 public en pack Tracé**, S4 (red team avec agent-solveur), spikes techniques T1-T5 | **G1 : le pari tient-il ?** |
| **P2 Tranche verticale** | sept. 2027 → janv. 2028 | 22 sem. | Mâchoire partielle en ligne, T6-T8, **DA verrouillée (nov. 2027)**, page Steam, alpha fermée | G2 |
| **P3 Production MVP** | févr. → sept. 2028 | 34 sem. | MVP complet, 100 Antres, FR/EN complets, ES/PT-BR (interface et Acte I) ; Steam Playtest en vagues ; Next Fest de juin 2028 s'il a lieu | G3 |
| **P4 Accès anticipé** | **octobre 2028** (M+22) | — | Mâchoire gratuite + Bail (niveaux 21-30) ; Fournées, Spasmes, Joutes, boss de monde | G4 (EA + 3 mois) |
| **P4b Acte III** | nov. 2028 → févr. 2029 | 16 sem. | Régions 30-40 (Œil Clos, Oreille, Ventre), Acte III, ~800 sessions [ESTIMATION] | Livré quand prêt (cible EA + 4 mois) |
| **P5 Saisons** | à partir de mars 2029 | trimestriel | Époques rêvées, Abysses, Tambourineur, Rabatteur | G5 |
| **P6 Version 1.0** | 2030 | — | 1.0 quand le plancher est stable | G6 |
| **P7 Mobile** | 2031 | — | Tablette puis téléphone, même serveur | G7 |

### 5.3 P0 Fondations et portes (déc. 2026 → févr. 2027)

| Semaine | Tâche | Critère de réussite |
|---|---|---|
| S1 | **S0 : statut contractuel du code** (offre Team sous Commercial Terms, ou API, ou confirmation écrite d'Anthropic) et **mesure du plafond** | Décision archivée ; aucun code de production avant ; calendrier recalé si besoin |
| S1 | Présenter à l'utilisateur le tableau d'écart au cadrage (§0.1) | Branche A ou B choisie par écrit |
| S1 | Envoi des 7 questions de licence à Clockwork Labs | Réponse attendue sous 3 semaines |
| S1-S3 | Marque : recherche « Gisant » / « Le Gisant » **et** liste courte de 5 noms inventés prononçables en FR, ES, PT et EN (§8.2) | Rapport ; dépôt INPI du nom retenu **avant** toute annonce |
| **S2** | **Liste blanche juridique des modèles** (avocat) ; Nano Banana exclu tant que non validé ; CI qui bloque | Chaque modèle admis a ses CGU archivées |
| S2-S4 | Registre de provenance ; pack **Tracé** de la fausse page | Prêt avant toute image publique |
| S4-S12 | **Fausse page publique en pack Tracé** (vectoriel par code), tests de nom et d'accroche | Seuils de G0 |

**G0 (28 févr. 2027)** : GO si code sous Commercial Terms ; plafond suffisant ou calendrier recalé ; nom choisi ; liste blanche signée ; branche choisie par l'utilisateur.

### 5.4 P1 Spikes de validation (mars → août 2027), dans cet ordre

| Spike | Fenêtre | Contenu | Critères go | Si échec |
|---|---|---|---|---|
| **S3 Battement** | mars → avril | Prototype minimal **sans art** (vue Tracé), en ligne et en hot-seat ; 12 groupes de 4 + 15 sessions solo (Consigne et escouade), contrebalancé | Plaisir +1 point ; ≥ 60 % comprennent les 2 temps ; attente < 10 % ; ≥ 1 Accord spontané ; **chat par combat non inférieur** au mode classique | Plan B combat |
| **S2 Art et divulgation** | mai | Panel fermé, 4 bras (IA diégétique, IA sèche, hybride, Tracé), moitié hors Discord, intention d'achat simulée (partie 2, §13) | Rejet ≤ 20 %, ≥ 70 % premium | Hybride (20-35 %) ou Tracé (> 35 %) |
| **S2b Sprite de production** | juin | 1 classe + 1 Songe en sprites de jeu (48-96 px, 2 vues, 6 animations, 3 pièces d'équipement), voie 3D → sprites contre pièces 2D contre code ; test de lecture chronométré sur 20 joueurs | ≥ 80 % de lecture juste ; coût par asset mesuré | DA verrouillée sur la voie gagnante |
| **S1 « Le Creux à partager »** | dev mai → juin ; public **juillet → août** | Navigateur et Discord, sans compte, **pack Tracé**. 1 classe, 1 salle, 8 Songes, Consignes 6 × 6. A/B d'accroche | ≥ 15 % construisent ; ≥ 3 visiteurs uniques par Creux ; ≥ 30 % de retour à J7 ; ≥ 40 % des visites par liens ; **K-factor mesuré** | Le Creux devient secondaire ; réévaluation contre P1 et P2 |
| **S4 Red team** | août | Creux-fermes, collusion, duplication, **agent-solveur qui pilote le moteur du client** | Aucun schéma > 1,3 × l'honnête ; zéro duplication ; zéro fuite de Consignes | Révision du robinet |
| T1 Licence SpacetimeDB | mars | Réponse écrite | — | Plan B Colyseus |
| T2 Déterminisme multi-navigateurs | mars | 10 000 combats sur 5 environnements | 100 % de hash identiques | Bloquant |
| T3 Débit de certification | juin | 1 500 Creux synthétiques avec la **vraie IA de référence** | Nuit < 4 h sur 16 cœurs ; étalons bien classés | Réduire les tranches, ajouter une machine |
| T4 Client web | juillet | Scène + 30 sprites + vue tactique sur portable bas de gamme | 60 FPS desktop, < 20 Mo avant le premier combat | Basse résolution + flux |
| T5 Charge | août | 500 / 2 000 / 10 000 bots | p95 < 100 ms à 2 000 | Plan B serveur |

T6 (paiement), T7 (restauration) et T8 (détecteur d'agencements) passent en P2.

**G1 « Le pari tient-il ? » (31 août 2027)** :

| Résultat | Décision |
|---|---|
| S1, S2 et S3 au vert | **GO P3** (branche choisie à G0) |
| S1 vert, S3 rouge | GO avec plan B combat |
| S1 rouge, S3 vert | Le Creux devient secondaire ; comparaison honnête avec P1 et P2. Probable bascule |
| S2 entre 20 et 35 % | Pipeline hybride de P2 |
| S2 > 35 % ou bras Tracé devant | Pack Tracé (voie code) |
| S1 et S3 rouges | **NO-GO P3** |

### 5.5 P2 Tranche verticale (sept. 2027 → janv. 2028)

Contenu : la Mâchoire jusqu'au niveau 12, 2 classes (Puisatier, Insomniaque), 10 familles de Songes, capture, Creux de 2 salles, Consignes 8 × 8, certification, Mur des Portes avec Foyers et présence du bâtisseur, rapport du matin, replays, Rêvés et escouade, chat et pings, FR et EN, **thème musical commandé**. T6, T7, T8.

Jalons : **novembre 2027 : DA verrouillée** (planches maîtresses refaites avec les modèles admis, LoRA, `art-lint` au vert) ; **page Steam « Coming Soon » ouverte à ce moment-là seulement**, avec la déclaration IA complète ; décembre 2027 → janvier 2028 : alpha fermée en week-ends, 100 puis 300 testeurs tirés au sort.

**G2 (31 janv. 2028)** : tutoriel fini ≥ 85 % ; premier combat en moins de 90 s ; J7 de l'alpha ≥ 40 % ; ≥ 25 % des testeurs ont publié un Creux ; **15 000 wishlists** ; 3 000 membres Discord. Sinon : P2 prolongé de 6 semaines au plus, puis réduction de périmètre (région unique, 3 classes).

### 5.6 P3 Production MVP (févr. → sept. 2028)

Périmètre : 1 région et demie (niveaux 1-30), 4 classes, Battement à deux temps, 30 familles, capture, éditeur (3 salles), certification, Mur des Portes, Foyers, Rêvés et escouade, groupe, Confrérie, Étal, Joutes, boss de monde, chat et pings, rapport du matin, replays, **100 Antres**, FR et EN complets, ES et PT-BR (interface, encyclopédie, Acte I).

| Mois | Jalons |
|---|---|
| févr.-mars 2028 | 4 classes, équilibrage nocturne au vert ; Côtebasse ; Étal ; robinet calibré |
| avril 2028 | Steam Playtest vague 1 (1 000 joueurs FR, EN) |
| mai 2028 | 30 familles ; Joutes ; vague 2 (3 000 joueurs dont ES, LatAm, BR) |
| juin 2028 | **Next Fest de juin 2028** s'il a lieu (démo : Mâchoire plafonnée + « Le Creux à partager ») ; vague 3 après le festival |
| juillet-août 2028 | Boss de monde ; stress test à 3 × la vague ; textes relus |
| sept. 2028 | Gel du contenu, 100 Antres, date annoncée 3 à 6 semaines avant |

**G3 (30 sept. 2028)** : J7 Playtest ≥ 40 % ; ≥ 30 % invitent un ami ; ≥ 15 % de bâtisseurs actifs ; **50 000 wishlists** (plan survie) ou **150 000** (activation du plan pari, §8.8) ; p95 < 100 ms à 3 × la vague ; conformité J-90 cochée. Sinon : EA repoussé par tranches de 6 semaines, au plus 2 fois.

### 5.7 P4 Accès anticipé (octobre 2028)

- Ouverture **par vagues horaires gratuites**, sans pack payant. Shard unique, canaux dynamiques, capacité prête pour × 5.
- Le Bail est vendu dès le jour 1 **pour ce qui existe** (niveaux 21-30, Côtebasse ouverte, Profondeurs 3-5, Joutes classées, Panthéon). Les régions 30-40 sont sur la feuille de route publique, sans date.
- **Grande Fournée de lancement** avec les créateurs (§8.4), boss de monde la première semaine.
- Patch quotidien les 2 premières semaines, puis hebdomadaire. Spasmes toutes les deux semaines à partir de la semaine 3.

**G4 (EA + 3 mois, janvier 2029)** :

| KPI | Cible | Seuil d'alerte | Action si alerte |
|---|---|---|---|
| J30 de la cohorte gratuite ouverte | 7-10 % | < 3 % | Revue de l'onboarding |
| J30 des titulaires d'un Bail | ≥ 25-30 % | < 15 % | Enquête de départ, revue du contenu 21-30 |
| Moyenne de simultanés M2 / M1 | ≥ 50 % | < 45 % | Fournée anticipée |
| Conversion Mâchoire → Bail à J30 | ≥ 8 % | < 5 % | Revoir la frontière gratuite (pas le prix) |
| Churn mensuel des Baux | ≤ 15 % | > 20 % | Accélérer l'Acte III ; jamais de promotion agressive |
| Bâtisseurs actifs | ≥ 15 % | < 8 % | Plus de gabarits, défis, Panthéon thématique |
| Avis Steam | ≥ 80 % | < 70 % | Lecture complète des avis négatifs |
| Baux actifs | ≥ 2 000 | < 430 | Plan de réduction des coûts, puis arrêt ordonné (§6.6) |

### 5.8 P5 Saisons et P6 Version 1.0

- **Saison** = époque rêvée de 3 mois : un mutateur d'univers, 6 à 10 familles, un thème de Panthéon. **Le prestige est rapatrié, jamais la puissance.** Abysses et boss nommés à la saison 2 ; Tambourineur puis Rabatteur ; Profondeurs 6-7.
- **G5** à chaque fin de saison : simultanés du mois 4 ≥ 20 % du pic ; retours ≥ 20 % dans les 90 jours ; part des visites sur le top 1 % des Creux ≤ 40 %.
- **G6 (1.0, 2030)** : 4 trimestres de churn ≤ 15 % et de plancher stable ; **6 classes**, régions 1-40 et Abysses, 60 familles, Profondeurs 1-7, 300 Antres, Panthéon d'au moins 12 mois ; éditeur complet ; trésorerie ≥ 6 mois ; SASU. La 1.0 est un **événement marketing**, pas un changement de modèle.

### 5.9 P7 Mobile (2031)

Tablette puis téléphone, même serveur, conditions G7 inchangées (1.0 stable, ≥ 30 FPS sur un téléphone milieu de gamme, politiques UGC et chat des stores respectées, Bail en IAP au même prix) **[À VÉRIFIER : taux de commission en vigueur]**.

## 6. Modèle économique

### 6.1 Ce qui est vendu (v2 : seulement ce qui existe)

| Offre | Prix France TTC | Équivalent mensuel | Ce qu'elle ouvre à l'accès anticipé |
|---|---|---|---|
| **La Mâchoire** | **0 €, illimité dans le temps** | — | Niveaux 1-20 et Acte I complet, 4 classes, capture, son Creux en Profondeurs 1-2 (publiable), visite des Creux de cote ≤ 4, **tout Creux reçu par lien une fois, quelle que soit sa cote**, Rêvés et escouade, groupe, chat, Foyers, Joutes non classées, Spasmes, Fournées, boss de monde |
| **Le Bail, mensuel** | **6,99 €** | 6,99 € | Niveaux **21-30**, Côtebasse (partie ouverte), Profondeurs 3-5, visite des cotes 5-10, Joutes classées, création de Confrérie et Grands Creux, éligibilité au Panthéon. **Puis, quand ils existent** : régions 30-40, Abysses, Profondeurs 6-7 (feuille de route publique, sans date, jamais écrite comme un dû dans les CGV) |
| **Le Bail, trimestriel** | **17,99 €** | 6,00 € | Idem |
| **Le Bail, annuel** | **59,99 €** | 5,00 € | Idem |
| **Bail offert** | Mêmes prix | — | Seul geste payant social |

Ce que le Bail **ne vend pas** (v2) : aucune capacité économique (l'Étal dépend de l'ancienneté et du palier de confiance, jamais du statut payant) ; aucune prise d'otage de l'œuvre (à l'expiration, le Creux reste **entièrement jouable par les autres**, toutes Profondeurs, et continue de percevoir des Loyers ; seule son édition au-delà de la Profondeur 2 est gelée).

Prix régionaux : ~4,49 € en Espagne, 17,90 R$ au Brésil, 3,99 $ en Amérique latine hors Brésil. On **pousse le trimestriel et l'annuel** dans ces régions (le fixe de 0,50 $ de Paddle pèse sur un petit montant).

**Un Bail par humain, tous personnages.**

### 6.2 Ce qui n'est JAMAIS vendu (charte publique, versionnée, signée)

1. Aucune monnaie premium, sous aucun nom.
2. Aucun cosmétique, décor de Creux, apparence de Songe, monture, titre ou emote : **tout se gagne**.
3. Aucune Moelle, aucun Rêve, aucun objet, aucune capture, aucune relique.
4. Aucun accélérateur (XP, capture, certification prioritaire, file d'attente).
5. Aucun emplacement de Creux, de Profondeur ou de personnage.
6. Aucun hasard payant, direct ou indirect (aucune « clé » achetable). PEGI 16 minimum, Belgique, Brésil (loi 15.211, art. 20) : la question ne se pose jamais ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §3.2).
7. Aucun jeton convertible Bail ↔ Moelle (type Ogrines, PLEX, Bond) : il subventionnerait le multi-compte et vendrait indirectement de la puissance ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §5).
8. Aucun accès anticipé payant, aucun pack fondateur, aucun palier de soutien à 100-500 € (Ashes of Creation, Néo, Ogrest).
9. Aucune place au Panthéon, aucun nom gravé, aucun nom d'Accord ou de mutation.
10. Aucune publicité, aucune revente de données.
11. Aucune rémunération des bâtisseurs en argent réel (toute boucle visites → euros devient une ferme à collusion, [c6](../concepts-candidats/c6.md) §2).

Cette charte est un **argument marketing** : le précédent Monsters & Memories (une formule d'abonnement simple, sans boutique, 36 000 abonnés à l'ouverture) montre que ce public paie quand il n'y a pas de boutique.

### 6.3 Pourquoi ce modèle, alors que l'étude favorise l'achat bas

L'étude est claire : dans ses simulations, **l'achat + abonnement optionnel (A) domine** (237 k€ de trésorerie à M24 en central) et le **F2P + abonnement (B) est le plus faible** (51 k€) ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §3.2). P1 prend donc l'achat bas. P3 prend volontairement l'autre famille, pour trois raisons propres à son concept :

1. **Le contenu de P3, ce sont les joueurs.** Un bâtisseur n'a de raison de construire que si des visiteurs viennent. Chaque joueur gratuit est **à la fois** un client potentiel **et** du public pour les Creux des abonnés. Un prix d'entrée de 20 € couperait la base de visiteurs et ferait mourir le catalogue.
2. **L'acquisition passe par un lien.** « Le Creux à partager » se joue sans compte dans le navigateur. Le pont naturel est « continue gratuitement », pas « achète 20 € ». Le F2P ne se justifie que si la stratégie repose sur la viralité (navigateur, liens) : c'est exactement le cas ici (§3.3 du dossier unit economics).
3. **La seule monétisation est le Bail.** Sans boutique, l'ARPPU est plafonné, donc **tout se joue sur la conversion**. Les références historiques d'un freemium à abonnement sans boutique de puissance sont ~14 % (RuneScape 2007) et 17-25 % (Dofus 2011). La cible de P3 est de **9 % des nouveaux joueurs** convertis au cours de leur vie de joueur [hypothèse ; références RuneScape 2007 et Dofus 2011 : **contexte d'époque**, antérieur à la vague F2P]. Mécaniquement, comme les abonnés restent plus longtemps que les gratuits, cela donne **~25 % des actifs mensuels** au régime permanent du scénario central : c'est **le haut de la fourchette historique**, et c'est l'hypothèse la plus fragile de ce document (ces références datent d'une époque sans concurrence F2P massive). Elle se mesure dès la bêta Playtest, avant l'EA.

**Le risque est assumé et chiffré** : la grille de sensibilité de l'étude montre qu'un churn d'abonnés de 30 % rend tout modèle à abonnement intenable sous 4 % de conversion. Les seuils de G4 (conversion ≥ 8 %, churn ≤ 15 %) sont placés pour sortir de cette zone.

**Ce qui pourrait changer le modèle (et rien d'autre)** : si S1 montre une acquisition forte mais une conversion faible en bêta (< 4 %), on teste en Playtest un **achat unique bas (9,99 €) qui ouvre le Bail à vie pour les niveaux 21-30**, avant l'EA. Après l'EA, **plus aucun changement de modèle**.

### 6.4 Combien rapporte un Bail [CALCUL]

Hypothèses : TVA 20 % (taux de référence FR), Paddle 5 % + 0,50 $ (~0,46 €) par transaction, Steam 30 %, remboursements et rétrofacturations 3 %.

| Formule | Prix TTC | HT | Direct (Paddle) : net encaissé par mois | Steam : net encaissé par mois |
|---|---|---|---|---|
| Mensuel | 6,99 € | 5,83 € | 5,83 − 0,81 = 5,02 → **4,87 €** après remboursements | 5,83 × 0,70 = 4,08 → **3,96 €** |
| Trimestriel | 17,99 € | 14,99 € | (14,99 − 1,36) / 3 = 4,54 → **4,41 €** | 14,99 × 0,70 / 3 = 3,50 → **3,39 €** |
| Annuel | 59,99 € | 49,99 € | (49,99 − 3,46) / 12 = 3,88 → **3,76 €** | 49,99 × 0,70 / 12 = 2,92 → **2,83 €** |

Mélange central : 55 % mensuel, 30 % trimestriel, 15 % annuel ; **60 % direct** (client web d'abord) et 40 % Steam ; 30 % des Baux à prix régional (~55 % du prix FR).
- Direct pondéré ≈ 4,57 € ; Steam pondéré ≈ 3,62 € ; mélange canal ≈ 4,19 € ; facteur régional 0,865.
- **Net encaissé moyen ≈ 3,50 € par Bail et par mois**, avant cotisations sociales ou impôt.
- En micro-entreprise (cotisations 21,2 % sur l'encaissé) : ~2,75 € « dans la poche ».

Conséquences :
- **Seuil des coûts fixes** (~1 500 €/mois au régime EA central) : **~430 Baux**.
- **Coûts + 2 000 € net au dev** : ~1 000 Baux.
- **Coûts + un salaire chargé de ~4 500 €** (SASU) : ~1 720 Baux.
- **12 000 à 20 000 Baux ≈ 42 000 à 70 000 € nets encaissés par mois.** Les 90 000 € évoqués dans la proposition ne sont atteignables qu'avec 20 000 Baux presque tous en direct et au prix français : on retient **42 à 70 k€**.

### 6.5 Projections sur 24 mois d'accès anticipé [CALCUL sur hypothèses]

Modèle : nouveaux joueurs du mois 1, puis × décroissance mensuelle jusqu'à un plancher (Fournées, Spasmes et bouche-à-oreille des liens) ; joueurs actifs avec churn mensuel ; Baux = conversion des nouveaux joueurs, avec churn mensuel ; net de 3,20 à 3,60 € par Bail ; coûts = fixe + 0,06 € par joueur actif. Même mécanique que le tableur de l'étude ([unit-economics-modele-pl.xlsx](../../etude/06-complements/unit-economics-modele-pl.xlsx)), paramètres propres à P3.

| Paramètre | Pessimiste | Central | Optimiste |
|---|---|---|---|
| Nouveaux joueurs au mois 1 / plancher mensuel | 6 000 / 600 | 30 000 / 3 000 | 140 000 / 14 000 |
| Décroissance mensuelle de l'acquisition | × 0,55 | × 0,55 | × 0,60 |
| Churn mensuel des joueurs | 45 % | 40 % | 35 % |
| Conversion des nouveaux en Bail | 5 % | 9 % | 12 % |
| Churn mensuel des Baux | 20 % | 15 % | 11 % |
| Net encaissé par Bail | 3,20 € | 3,50 € | 3,60 € |
| Coûts fixes mensuels | 1 100 € | 1 500 € | 4 500 € (inclut un renfort support) |

| Résultat | Pessimiste | Central | Optimiste |
|---|---|---|---|
| Joueurs actifs mensuels M3 / M12 / M24 | 5 400 / 1 360 / 1 330 | 29 800 / 7 760 / 7 500 | 164 000 / 43 300 / 40 000 |
| **Baux actifs M3 / M12 / M24** | 415 / **190** / 150 | 4 030 / **2 370** / 1 880 | 28 300 / **20 800** / 16 600 |
| Net encaissé mensuel à M12 | ~600 € | ~8 300 € | ~75 000 € |
| Résultat mensuel à M12 (après coûts) | **−580 €** | **+6 300 €** | **+67 900 €** |
| Net encaissé cumulé sur 24 mois | ~17 k€ | ~216 k€ | ~1,83 M€ |
| Trésorerie à M24, sans rémunération | **−12 k€** | **+162 k€** | **+1,62 M€** |
| Trésorerie à M24, avec 2 000 €/mois au dev | **−60 k€** | **+114 k€** | **+1,57 M€** |

Lecture :
- **Le pessimiste est sous le seuil de survie** (~430 Baux) dès M6 : c'est le scénario « le Creux n'a pas pris ». Il est cohérent avec le SOM pessimiste de l'étude (300 payants à 12 mois, 250 à 36 mois, [taille-marche](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)). La porte G4 l'arrête avant qu'il ne coûte 60 k€.
- **Le central** (~2 400 Baux à M12) correspond au SOM central de l'étude (2 000 à 12 mois). Il fait vivre le dev confortablement, sans plus. **Il exige deux fois l'acquisition et 1,5 fois la conversion du scénario B central de l'étude** (15 000 nouveaux joueurs, 6 %) : c'est l'hypothèse à prouver par S1.
- **L'optimiste** (12 000 à 20 000 Baux) est l'ambition affichée, au niveau de Monsters & Memories, soit environ 2 fois Wakfu en DAU. Il suppose qu'une vague de lancement réactive une part du bassin « départ à égalité » de l'installé (60 000 à 350 000 personnes par événement, [taille-marche](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)) **et** que les liens de Creux la propagent hors de ce bassin.
- **Lien avec les mesures (v2)** : chaque scénario est recalé sur l'entonnoir mesuré en S1 (visite → construction → retour) et en Steam Playtest (conversion d'intention). Le **plancher d'acquisition** fixe (10 % du mois 1) est remplacé, dès S1, par une hypothèse fondée sur le **K-factor mesuré** des liens de Creux.
- **Anglais à l'accès anticipé** : coût ~1 000-1 500 € de relecture native + ~80 sessions ; effet attendu : accès au marché Steam dominant et aux avis anglophones (non chiffré, à mesurer par les wishlists par langue).
- **Non modélisé** : l'effet des saisons (pic trimestriel de réactivation), le décalage de versement Steam/Paddle (~1 à 2 mois de trésorerie à prévoir), l'impôt. Le central est donc légèrement prudent sur les saisons et légèrement optimiste sur la trésorerie.

### 6.6 Plan de fin de vie (promis dès le jour 1)

- Durée minimale d'exploitation annoncée dans les CGU (24 mois après l'EA).
- Préavis de 90 jours, Baux remboursés au prorata.
- Publication d'un **serveur auto-hébergeable** et **export des Creux** (le JSON du joueur, ses replays, son Bestiaire), ce qui lève l'interdiction des serveurs privés à ce moment-là ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §4.4, Stop Killing Games).
- Les assets générés restent sous les conditions des fournisseurs : on vérifie **dès maintenant** que leur redistribution dans un serveur publié est permise (sinon, le serveur publié est livré avec la vue tactique vectorielle seule).

---

## 7. Budget (v2)

### 7.1 Budget mensuel par phase [ESTIMATION sur les tarifs de l'étude]

| Poste | P0-P1 spikes (déc. 2026 → août 2027) | P2-P3 production (sept. 2027 → sept. 2028) | EA central | EA plan pari |
|---|---|---|---|---|
| Claude sous Commercial Terms : **branche Team** | [prix à vérifier] | [prix à vérifier] | [prix à vérifier] | [prix à vérifier] |
| Claude : **branche API** (si Team ne suffit pas) | ~500-800 € | ~2 000-2 800 € | ~300 € | ~600 € |
| Modération du chat (API Haiku, à part) | — | — | ~30-80 € | ~300-500 € |
| Génération fal (images, LoRA, sons) | ~40 € | ~150 € | ~100-200 € | ~300 € |
| Serveurs | 40-80 € | 210-470 € | 650-800 € | 1 500-2 500 € |
| Stockage objet + CDN | 0-5 € | 10-20 € | 30-80 € | 150-400 € |
| Compta, assurance RC, domaine, outils | ~30 € | ~60 € | ~150-250 € | ~300 € |
| Modération et support humains (§11.4) | — | — | bénévoles crédités | prestataire 1 500-6 000 € |
| **Total hors Claude** | **~150 €** | **~450-700 €** | **~1 000-1 400 €** | **~4 000-10 000 €** |

**Note Claude (bloquante)** : le prix de 185 €/mois de la v1 était celui d'un plan grand public, que ce document juge lui-même inutilisable pour un usage commercial dans l'EEE. Le prix et les quotas d'une offre Team sous Commercial Terms sont **inconnus** et probablement plus bas que ceux d'un plan Ultra. La branche API est chiffrée au ratio de l'étude (8 000-20 000 $ pour 1 400-2 500 sessions, soit 5,7 à 8 $ par session) : **~25 000 à 36 000 $** pour le MVP réestimé (~4 500 sessions), jusqu'au double au ratio de 0,20 $ par ligne conservée. **S0 tranche avant toute roadmap ferme.** Si la branche API l'emporte, on réduit d'abord le MVP (§5.1).

### 7.2 Dépenses ponctuelles

| Poste | Montant | Quand |
|---|---|---|
| Spike S2 (génération + panel hors Discord) | ~80 $ + 300-600 € | P1 |
| Dépôt de marque INPI, puis EUIPO à G4 | ~300 € puis ~850 € [À VÉRIFIER] | P0, G4 |
| Consultation juridique (liste blanche des modèles, 16 questions du dossier risques) | 500-1 200 € | P0 |
| CGU, CGV, politique de confidentialité, registre RGPD | 500-2 000 € | P2 |
| Steam Direct | 100 $ | P2 |
| Relecture native EN, ES et PT-BR (créditée) | 750-1 500 € par langue [ESTIMATION], ou partage de revenus | P3 |
| Co-auteurs d'humour ES et PT-BR | 500-1 000 € par langue | P3 |
| **Compositeur : thème principal et motif du battement** | 1 500-3 000 € ou 2 % du net pendant 24 mois | P2 |
| Campagnes de charge | < 50 € chacune | P1, P3 |
| Création de SASU | quelques centaines d'euros [À VÉRIFIER] | Avant de dépasser le plafond micro |
| **Total ponctuel** | **~8 000 à 15 000 €** | |

### 7.3 Trésorerie nécessaire avant l'EA

- **Branche A (dans le cadrage)** : P0-P1 seulement, ~9 mois × ~150 € + ~1 500 € de ponctuels ≈ **~3 000 à 4 000 €** hors abonnement, sans rémunération. Décision à G1.
- **Branche B (pari complet)** : outils de déc. 2026 à sept. 2028 (22 mois) ≈ 9 × 150 € + 13 × 600 € ≈ **9 000 €**, plus ~12 000 € de ponctuels ≈ **21 000 €** ; avec 2 000 €/mois pour vivre pendant 22 mois ≈ **65 000 €**, plus 2 mois de marge pour le décalage des versements ≈ **~72 000 €**, **hors budget Claude** (Team inconnu, ou ~25 000-36 000 $ en API).
- C'est **quatre fois** le besoin calculé par l'étude pour un MVP plus court (16 k€). **C'est la vraie question du projet : de quoi vit l'auteur pendant 22 mois.**
- Leviers : épargne ; **FAJV Écriture** (10 000 €, conditions à vérifier tout de suite) ; « Le Creux à partager » comme démonstrateur pour une aide de préproduction (SASU obligatoire, compatibilité avec des assets générés **non documentée**, à demander au CNC) ; **pas de crowdfunding à paliers**, pas de précommande.

## 8. Stratégie de lancement et d'audience

### 8.1 Principe : le jeu satellite EST la campagne

Les petits MMO acquièrent leurs joueurs grâce à une audience préexistante réactivée par un départ à égalité, presque jamais par la publicité. GISANT n'a ni nom ni nostalgie : il doit **construire** son audience pendant 22 mois. Son arme propre est que **chaque joueur fabrique une publicité jouable** : un lien vers son Creux.

- « Le Creux à partager » sort **en juillet 2027**, en **pack Tracé** (vectoriel par code, sigle main outillée : aucune image générée en public avant le verrouillage de la DA), et ne ferme jamais. Il bascule vers le pack Rêve (ou hybride) après le verrouillage de la DA et S2. Il teste aussi, au passage, la voie « art par le code ».
- Chaque Creux partagé affiche à la fin : le replay de 20 s, « 9 visiteurs sur 11 ont échoué », et deux boutons : **« Construis le tien »** et **« Rejoins la liste »** (consentement RGPD explicite).
- Un lien de Creux reçu est **jouable une fois gratuitement, quelle que soit sa cote**, y compris dans le jeu complet.

### 8.2 Fausse page, nom et messages (P0, déc. 2026 → févr. 2027)

- **Visuel** : pack **Tracé** uniquement (pas d'image générée en public). Le test de l'art généré se fait dans le **panel fermé S2** (partie 2, §13).
- **Nom** : GISANT est un nom de travail morbide, peu cherchable, sans écho en ES, PT ou EN. On teste sur la fausse page **une liste courte de 5 noms inventés**, uniques et prononçables en FR, ES, PT et EN, **[à vérifier : marque, Steam, domaines, recherche]** : **SOMNARA**, **DORMALIA**, **OSSANTRE**, **LETHARA**, **ANTRALIS**, contre « Gisant ». Critères : mémorisation à J+3, recherche sans collision, préférence déclarée par langue.
- **Accroches** : « creuse ton antre » contre « MMO tactique » (puis dans S1, sur le comportement réel).
- **Échantillon** : ~1 800 visiteurs par variante pour détecter 10 % contre 13 % de conversion visite → e-mail ; trafic à 0 € (communautés, mini-devlog, 5 à 10 streamers piliers, UTM).
- **Objectifs de sortie de P0** : ≥ 2 000 e-mails, conversion ≥ 10 %, ≥ 1 000 membres Discord, nom choisi.

### 8.3 Canaux

| Canal | Rôle | Cadence | Règle |
|---|---|---|---|
| **Discord** | Canal primaire : annonces, playtests, retours, liens de Creux, salons FR / ES / PT-BR / EN | Quotidien | Écrit par l'auteur ; modérateurs bénévoles crédités aux pouvoirs limités |
| **YouTube** | Devlog vidéo toutes les 2 semaines, voix de l'auteur ; timelapses de construction des Antres | Bimensuel | Jamais de voix IA |
| **Shorts / TikTok** | Replays de 20 s (« Ce Creux a tué 47 visiteurs ») | **0 avant G2**, puis 3 par semaine montés par agent et validés par l'auteur | Le replay est la matière première |
| **X** | Fil de développement, sondages de ton | 2-3 par semaine | — |
| **Twitch** | Streams de construction | **0 avant G2**, puis mensuel | Programme créateurs |
| **Steam** | Page « Coming Soon » **dès la DA verrouillée (nov. 2027)**, Playtest en vagues, Next Fest, EA | — | Déclaration IA complète dès l'ouverture |
| **Presse et fansites** | Dossier de presse avec la page « Comment ce jeu est fait » | Aux jalons | Jamais « 100 % IA », jamais de comparaison avec l'installé |

### 8.4 Créateurs et streamers

L'écosystème des créateurs du genre est concentré, à 47 sur 50 francophone, en baisse d'audience, et mal traité par l'installé. C'est une opportunité.

**Programme « Locataires d'honneur »** : liberté de critique écrite noir sur blanc ; partage de revenus (20 % du net de chaque Bail recruté par le code du créateur pendant 12 mois **[HYPOTHÈSE de l'étude : 15 à 25 %]**) ; **Creux du créateur** (porte dorée sur le Mur pendant sa Fournée, son chat devient un Foyer, il peut **prendre un défenseur en direct** pendant que son public visite) ; Fournées animées ; drops Twitch qui se gagnent aussi en jeu ; musique « streamer-safe ». Cibles : 5 piliers testeurs à G2, **20 créateurs actifs à l'EA (plan survie) ou 30 (plan pari : 12 FR, 6 ES/LatAm, 6 PT-BR, 6 EN)**.

### 8.5 International (v2 : l'anglais à l'accès anticipé)

| Vague | Marchés | Quand | Pourquoi |
|---|---|---|---|
| 1 | France, Belgique, Suisse romande, Québec, Afrique francophone | Dès S1 | Cœur du public et des créateurs |
| 2 | **Anglophones** | **Accès anticipé** (interface, encyclopédie, quêtes des Actes I et II), trailer EN dès la page Steam | Steam est la plateforme desktop principale ; les avis visibles y sont majoritairement anglophones |
| 3 | Amérique latine hispanophone + Espagne | Interface et Acte I à l'EA ; quêtes complètes à EA + 3 mois | Communauté sous-estimée ; co-auteurs d'humour natifs |
| 4 | Brésil (PT-BR) | Idem | 21 % des avis Steam du principal concurrent tactique ; prix régional |
| 5 | Asie | Pas avant 2030 | — |

La **communication** reste prioritairement FR, ES et PT-BR ; l'anglais sert Steam et la presse. Les Consignes, les pings et les Creux sont sans texte : un bâtisseur brésilien et une visiteuse lyonnaise jouent ensemble sans traduction.

### 8.6 Objectifs d'audience par jalon

| Jalon | E-mails | Discord | Wishlists (survie / pari) | Créateurs | Autre |
|---|---|---|---|---|---|
| G0 (févr. 2027) | 2 000 | 1 000 | — | 5 contactés | Nom choisi |
| G1 (août 2027) | 8 000 | 3 000 | — | 5 piliers ont joué S1 | ≥ 15 % de bâtisseurs dans S1, K-factor mesuré |
| G2 (janv. 2028) | 15 000 | 3 000+ | 15 000 | 5 piliers testeurs | Alpha J7 ≥ 40 % |
| G3 (sept. 2028) | 20 000 préinscrits | 10 000 | **50 000 / 150 000** | 20 / 30 actifs | Playtest J7 ≥ 40 % |
| EA J1 | — | — | — | — | 2 000 à 5 000 simultanés (survie) ; 15 000+ (pari) [HYPOTHÈSE] |

### 8.7 Calendrier de communication (exemple)

| Date | Événement |
|---|---|
| Févr. 2027 | Annonce du nom (après dépôt de marque), fausse page en pack Tracé, Discord public |
| Juillet 2027 | Sortie de « Le Creux à partager » (pack Tracé) ; devlog n°1 « Les donjons sont des gens » |
| Nov. 2027 | DA verrouillée ; page Steam Coming Soon ; trailer « une cordée de 4 sous une voûte de côtes » |
| Avril-mai 2028 | Steam Playtest vagues 1 et 2 |
| Juin 2028 | Next Fest (s'il a lieu) |
| Sept. 2028 | Date d'EA annoncée |
| Octobre 2028 | Accès anticipé, Grande Fournée, premier boss de monde |
| Février 2029 (cible) | Acte III et régions 30-40, quand ils sont prêts |

### 8.8 Plan « survie » et plan « pari » (v2)

Le pari (12 000 à 20 000 Baux) n'est plus seulement le scénario optimiste d'un tableur : il a ses propres leviers et sa porte d'activation.

| | Plan survie | Plan pari |
|---|---|---|
| Objectif | ~2 400 Baux à M12 (SOM central de l'étude) | 12 000 à 20 000 Baux, ~140 000 nouveaux joueurs au mois 1 |
| Activation | Par défaut | À G3 si **wishlists ≥ 150 000**, **K-factor des liens ≥ 0,3** mesuré en S1 et Playtest, et **J7 Playtest ≥ 45 %** |
| Langues à l'EA | FR, EN, ES et PT-BR (interface) | Idem + quêtes ES et PT-BR complètes à l'EA (relecteurs payés plus tôt) |
| Événement de lancement | Fournée avec 20 créateurs | **Grande Fournée** : 30 créateurs en 4 langues, une porte dorée chacun, boss de monde à deux horaires la première semaine |
| JcJ | Joutes 2v2 et 3v3 | Idem + tournoi de lancement des Confréries, diffusé par les créateurs |
| Monde | 2 hubs, Mur en quartiers | Idem, Mur découpé en quartiers par langue et par Fournée, testé à 20 000 simultanés |
| Infrastructure | Prête pour ×5 (2 000-5 000 simultanés) | 2 à 3 AX102 + réserve, testée à 20 000 simultanés |
| Modération | Bénévoles crédités, renfort au-delà de 5 000 MAU | **Prestataire pré-contractualisé activable en 48 h** dès 20 000 MAU (§11.4) |
| Budget mensuel EA | ~1 000-1 400 € hors Claude | ~4 000-10 000 € hors Claude, financé par les Baux |

**Entonnoir du pari** [ESTIMATION à recaler sur les mesures] : 150 000 wishlists × 35 % de conversion en joueurs gratuits ≈ 52 000 ; créateurs (30 × ~3 000 spectateurs moyens × 30 % d'essai) ≈ 27 000 ; liens de Creux (K = 0,3, soit ×1,4) ≈ 110 000 ; trafic web direct et Amérique latine ≈ 30 000. Total ≈ **140 000** nouveaux joueurs au mois 1. Chaque hypothèse a son mesurage avant G3 ; si l'une est fausse, on reste en plan survie sans rien avoir dépensé du plan pari.

## 9. Doctrine de communication sur l'IA

### 9.1 La phrase-mère

> **« Chaque donjon de ce monde est agencé et programmé par un humain. Ce que rêve le dieu, une machine le rêve pour lui. »**

Elle est **vérifiable en jeu** : chaque élément porte un sigle, et chaque sigle ouvre sa Fiche de fabrication. Le verbe est choisi pour être exact : les créatures d'un Creux sont rêvées (et marquées comme telles), leur placement et leurs Consignes sont humains.

### 9.2 La frontière, en trois sigles (v2)

| **Œil fermé** (rêvé : produit par machine) | **Main outillée** (conçu et validé par un humain, exécuté en partie par des agents) | **Main** (fait par un humain) |
|---|---|---|
| Illustrations et sprites des Songes et des classes | Code du jeu, interface, couche tactique, pictogrammes | Chaque Creux (agencement et Consignes d'un joueur) |
| Tuiles, décors, paysages | Règles, sorts, équilibrage (conçus par l'auteur, implémentés et simulés par agents) | Chaque Antre de l'auteur |
| Illustrations des Spasmes, portraits du Bestiaire | Traductions (brouillon machine réécrit par un natif) | Textes écrits par l'auteur (quêtes, Feuillets, notes de patch) |
| Icônes d'Osselets, cosmétiques | Rapports du matin, pronostics, chroniques (gabarits de l'auteur remplis par du code) | Thème principal et motif du battement (compositeur) |
| Sons des Songes, ambiances | Couches musicales adaptatives (motifs du compositeur, rendu par code) | Cris des personnages |
| Traduction automatique du chat | Logo et titre (typographie et vecteurs tracés par code) | Les noms d'Accords et de mutations (choisis par des joueurs) |
| Visuels marketing (sigle visible) | | |

**Cas limites, tranchés à l'avance** : un asset généré puis fortement retouché par code garde l'**œil fermé** ; on ne « blanchit » jamais un asset. Dans le doute, le sigle le plus « machine » l'emporte. Une tierce personne **hostile à l'IA** relit la frontière avant la page Steam.

### 9.3 La Fiche de fabrication

Consultable au survol (ou appui long) de tout élément, et en ligne :

```
Ronce rêvée — variante rare 2          [œil fermé]
Rêvée le 14/09/2027 par : <modèle admis et version>, via fal
Référence de style : planche maîtresse n°3 (validée par l'auteur le 02/07/2027)
Retouches : palette verrouillée (code), contour d'encre (code), découpe en 9 pièces (code)
Animation : rig de découpe, 6 poses (code)
Signé : <auteur>                              Fiche n° P-0412
```

Aucune retouche manuelle n'est promise (on suppose que l'auteur ne dessine pas) ; si l'une est faite, elle est notée. Le registre complet (prompts, graines, modèle, date, CGU archivées) est conservé en interne : preuve juridique et réponse à toute accusation.

### 9.4 Règles de communication

1. **Ordre du message** : le jeu (une cordée sous une voûte de côtes), puis les humains (bâtisseurs, auteur, compositeur), puis la machine qui rêve. **Jamais** « fait par l'IA », « 100 % IA », « prouesse technique ».
2. **Zéro texte, voix ou image générés face à la communauté** hors de la frontière : devlogs, notes de patch, réponses Discord, support écrits ou réécrits et signés par l'auteur.
3. **Aucune image générée en public avant le verrouillage de la DA** (nov. 2027) : la fausse page et le satellite sont en pack Tracé.
4. **Divulgation complète, précise et proportionnée** : page Steam, site, Fiches, page « Comment ce jeu est fait » (liste des modèles, ce qui est généré, ce qui est assisté, ce qui est fait main, coût total de génération).
5. **L'IA mise en avant là où elle sert le joueur** : certification de chaque Creux, équilibrage publié, anti-bot avec appel humain garanti.
6. **Pas de clone, et le prouver** : aucune comparaison publique avec l'installé, aucun « successeur de ».
7. **Le temps humain se montre** : timelapses des Antres, réglages des Consignes, écriture, séances du compositeur.

### 9.5 Déclaration Steam (brouillon, version anglaise à publier)

> **Pre-generated content.** The creatures, landscapes, map tiles, event illustrations, bestiary portraits, relic icons and marketing visuals of this game are generated with image models from a published list, then color-locked, outlined and animated by code, and approved by the author. Creature sounds and ambiences are also generated. In game, every generated element carries a "closed eye" mark and a public production sheet. The game's code, interface, adaptive music layers and translation drafts are produced with AI coding and language assistants under human design and review, and are marked "tooled hand". **No voice is AI-generated. The main theme is composed by a human composer. Story texts are written by the author.** Every dungeon in this world is laid out and programmed by a human: a player or the author.
> **Live-generated content.** In-game chat translation (optional, labeled, original text always available). Nothing else.

### 9.6 Questions difficiles, réponses préparées (écrites par l'auteur)

| Question | Réponse de fond |
|---|---|
| « Pourquoi pas un artiste ? » | Projet solo sans financement ; le choix était un bestiaire de 60 familles rêvées par machine, ou un jeu beaucoup plus petit. Tout ce qui se joue est humain. Si le jeu vit, une part des revenus finance des œuvres humaines (ci-dessous). |
| « Ces modèles ont pillé des artistes. » | On le dit sans détour : c'est un débat réel. On n'utilise que des modèles à conditions commerciales claires, en offre payante, sans demander « à la manière de » qui que ce soit ; on publie la liste. Ceux qui refusent l'IA par principe ont raison de le savoir avant d'acheter : c'est pour ça que tout est marqué. |
| « Vos donjons aussi sont générés ? » | Non, et c'est vérifiable : chaque porte affiche le nom de son bâtisseur, et la génération par les joueurs est impossible (aucune IA côté joueur). |
| « Le texte de ce message est de l'IA ? » | Non. Tout ce que l'auteur publie est écrit par lui. |
| Découverte d'un asset IA **non marqué** | Correction publique sous 48 h, Fiche mise à jour, remerciement nominatif de la personne qui l'a trouvé. Une omission découverte coûte plus cher qu'une divulgation (Big Walk : 400+ avis négatifs pour < 0,1 % de code) ([ia-dans-le-jeu-video-perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)). |

**Option à décider à G4 : le « Fonds des mains »**. Si les seuils de G4 sont tenus, 5 % du net encaissé finance des commandes à des artistes humains crédités (key art du Panthéon, thème musical d'une saison, sculptures du Gisant pour la 1.0), marquées du sigle main. C'est cohérent avec la fiction (les Locataires bâtissent sur le rêve) et c'est la réponse la plus crédible au procès en « remplacement des artistes ». **Ce n'est pas un engagement avant d'en avoir les moyens** : l'annoncer trop tôt serait une promesse creuse.

### 9.7 Ce qu'on surveille

- Part des avis Steam négatifs qui citent l'IA : alerte au-delà de 15 % des négatifs.
- Fréquence du mot « slop » (FR, ES, PT-BR, EN) dans Discord, avis et commentaires : suivie chaque semaine par le Greffier, lue par l'auteur.
- Écart de conversion entre visiteurs venus d'un lien de Creux et visiteurs venus de la page Steam (la DA est-elle un frein au premier regard seulement ?).

---

## 10. Juridique

### 10.1 Structure et fiscalité

- **Micro-entreprise** pendant la préproduction et le début de l'EA (plafond 83 600 € de CA en prestations de services en 2026 ; cotisations 21,2 % en BIC services ou 25,6 % en BNC : la catégorie exacte est à faire trancher par un expert-comptable, l'écart va du simple au double).
- **SASU** avant de dépasser durablement le plafond (au régime central, dans les 3 à 6 mois suivant l'EA) et avant toute demande d'aide CNC de préproduction ou de production.
- **Merchant of Record** (Paddle) : il vend au joueur et gère la TVA mondiale ; l'auteur facture une prestation à une société étrangère, a priori hors champ de la TVA française et sans OSS à gérer **[à valider avec un expert-comptable]** ([unit-economics](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) §2.2).

### 10.2 CGU et CGV (clauses propres à GISANT)

| Clause | Contenu |
|---|---|
| **Licence sur les Creux** | Le joueur garde ses droits sur son agencement. Il accorde une licence mondiale, non exclusive, gratuite, pour l'exploiter en jeu, au Panthéon, dans les replays, dans les Nuits du Gisant et dans la communication, **avec mention de son pseudonyme**. Révocable par suppression du Creux, sauf pour les replays déjà publiés et les Creux entrés au Panthéon (où le nom peut être anonymisé sur demande) |
| **Pas de rémunération** | Aucune contrepartie monétaire pour les Creux, les noms d'Accords ou de mutations |
| **Noms gravés et RGPD** | Droit à l'effacement : le pseudonyme gravé est remplacé par « un Locataire » sur demande ; le Creux du Panthéon reste |
| **Comportement** | Interdits : bots, scripts, solveurs automatisés en combat, multi-compte pour la collusion, RMT, agencements offensants, contournement de la certification |
| **Sanctions** | Échelle publique ; gel provisoire automatique possible ; **sanction définitive validée par un humain** ; appel examiné par un humain ; exposé des motifs (DSA art. 17) mentionnant les moyens automatisés |
| **Bail** | Abonnement par humain ; renouvellement tacite **avec rappel avant l'échéance annuelle** ; **résiliation en ligne simple**, en quelques clics, depuis le compte **[À VÉRIFIER : exigences exactes du Code de la consommation sur la résiliation des contrats conclus en ligne]** ; renonciation expresse au droit de rétractation de 14 jours au moment de l'accès |
| **Garanties** | Prolongation automatique des Baux après toute indisponibilité non planifiée de plus de 2 h (1 jour par tranche de 2 h) ; durée minimale d'exploitation de 24 mois après l'EA ; plan de fin de vie (§6.6) |
| **Âge** | 16 ans et plus déclarés ; chat restreint par défaut pour les mineurs déclarés ; réglages protecteurs par défaut pour le Brésil |
| **Fin de vie** | Serveur publié, export des Creux, levée de l'interdiction des serveurs privés à ce moment |
| **EULA** | Interdiction du ripping d'assets et des serveurs privés pendant l'exploitation |

### 10.3 Propriété intellectuelle

- **Originalité totale** : aucun nom, personnage, lieu, classe, monnaie ou élément de lore emprunté. Liste noire des termes de l'installé (monnaies, œufs-reliques, monstres iconiques, lieux, abréviations « PA/PM ») codée dans le skill de revue ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.1). Le lexique propre (Moelle, Loyers, Bail, Creux, Songes, Consignes, Battement, Diastole, Systole, Locataires, Syndic) passe une recherche d'antériorité.
- **Parasitisme et publicité comparative** : c'est le vrai risque français, plus que le droit d'auteur. **Zéro mention de l'installé** dans toute communication, jamais « successeur de », jamais « comme X mais mieux ».
- **Marque** : « Gisant » est un nom commun (sculpture funéraire), a priori non descriptif pour un jeu vidéo donc déposable, mais **faiblement distinctif et peu cherchable**. Dépôt INPI en classes 9, 28 et 41 **avant l'annonce publique** ; EUIPO à G4. Le repli « Le Gisant » doit être déposé en même temps. Si la recherche d'antériorité est négative, on choisit un nom inventé avant l'annonce.
- **Les assets générés ne sont probablement pas protégeables** (US Copyright Office 2025 ; même logique en droit de l'UE). Défense empilée : marque, secret (serveur fermé), concurrence déloyale et parasitisme, **logo et titre typographiques tracés par code** (on suppose que l'auteur ne dessine pas : aucune promesse de retouche manuelle), registre de provenance, protection du jeu comme ensemble ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.2).
- **Chaîne de droits sur le code** : production sous Commercial Terms Anthropic (cession des Outputs et indemnisation PI), pas sous CGU grand public EEE (section 11 « Non-commercial use only »).

### 10.4 Liste blanche des modèles de génération

Règle : un modèle n'entre dans le pipeline qu'après lecture de **sa** licence et des CGU de fal, archivage daté, et inscription dans le skill `art-gen-fal`.

| Critère | Exigence |
|---|---|
| Offre | Payante uniquement (Recraft gratuit = propriété de Recraft ; Meshy gratuit = CC BY 4.0) |
| Territoire | Pas d'exclusion de l'UE (**Hunyuan3D exclu** : sa licence exclut l'UE, le Royaume-Uni et la Corée du Sud, même si fal affiche « Commercial use ») |
| Âge | **Pas de restriction « interdit dans des clients destinés aux moins de 18 ans »** : c'est le cas des conditions Google AI Studio (Nano Banana / Gemini) ; or GISANT est PEGI 16, donc ouvert aux 16-17 ans. **Exclu de la production (v2)** jusqu'à validation écrite par l'avocat, en semaine 2 de P0 ; la CI bloque tout asset qui le cite. Les 11 images d'exploration de la partie 4, produites avec ce modèle, ne sont ni publiables ni réutilisables |
| Musique | Ni Suno ni Udio (procès en cours, risque Content ID sur les vidéos des streamers) |
| Voix | Aucune voix générée, quel que soit le modèle |
| Reproductibilité | Préférer un modèle dont les poids sont ouverts sous licence permissive (p. ex. Z-Image, Apache 2.0, LoRA entraînable sur fal) pour que le style **survive à un retrait de modèle** : les poids du LoRA de style sont archivés |
| Entraînement | Désactiver l'entraînement sur nos entrées quand l'option existe (Recraft : activé par défaut) |
| Redistribution | Vérifier que les sorties peuvent être redistribuées dans un serveur publié en fin de vie |

### 10.5 RGPD

- **Bases légales** : contrat (compte, jeu, Bail), intérêt légitime documenté (sécurité, anti-triche, télémétrie technique), consentement (analytics non essentiels, e-mails marketing, cookies du site).
- **Données propres à GISANT** : replays (pseudonymes visibles), rapports d'absence (« 11 visiteurs, voici leur replay »), Foyers publics, noms gravés. Les pseudonymes sont publics par nature du jeu, ce qui doit être **dit dans la politique de confidentialité** ; option « visiteur anonyme » dans les replays d'autrui.
- **Conservation** : chat 30 à 90 jours (plus long si signalement) ; replays 30 jours sauf épinglés ; télémétrie anti-triche 12 mois ; journal économique pendant la durée légale comptable.
- **Art. 22** : détection automatique possible, **sanction définitive humaine**, logique de l'anti-triche décrite (art. 13(2)(f)).
- **Transferts hors UE** : modération du chat via l'API Claude (États-Unis) : DPA, base de transfert (DPF ou clauses types) **[À VÉRIFIER : statut DPF d'Anthropic et de fal]**. fal ne reçoit **aucune donnée de joueur** (génération hors ligne uniquement) : c'est un avantage structurel de P3.
- **AIPD** probable (surveillance comportementale à grande échelle) : à rédiger en P3.
- **Mineurs** : consentement seul à partir de 15 ans en France (pour les traitements fondés sur le consentement) ; public déclaré 16+.
- **Violation de données** : procédure de notification à la CNIL sous 72 h, testée une fois avant l'EA.

### 10.6 DSA

En micro ou petite entreprise, GISANT est exempté de la section « plateformes en ligne » (art. 19) et du rapport de transparence (art. 15(2)). **Restent** ([risques-juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §4.1) :
- points de contact autorités et utilisateurs (art. 11, 12) ;
- CGU décrivant la modération, y compris automatisée (art. 14) ;
- **notification et action** (art. 16) : bouton de signalement sur chaque porte, chaque message, chaque nom gravé ; accusé de réception ;
- **exposé des motifs** (art. 17) pour chaque décision (Creux retiré de la vitrine, compte gelé, nom refusé) ;
- signalement aux autorités des menaces graves (art. 18).
Le Greffier prépare, l'auteur décide.

### 10.7 PEGI, plateformes et AI Act

- **PEGI 16** : thèmes sombres (dieu mort, chair, Songes), humour adulte, violence fantastique. Le thème du cadavre est traité comme un paysage onirique et sacré, jamais comme un corps exhibé (test sur image fixe dans S2). Classification **IARC** au moment des stores mobiles ; questionnaire de contenu Steam dès la page Coming Soon.
- **Aucun « paid random item »** : la règle PEGI 2026 ne s'applique pas.
- **AI Act art. 50** : aucun PNJ conversationnel, aucun deepfake, aucune génération en direct ⇒ pas d'obligation d'information au titre de 50(1) ; le marquage des sorties (50(2)) incombe aux fournisseurs de modèles. La divulgation de GISANT va **au-delà** de la loi.
- **Apple / Google (2030)** : UGC et chat filtrés, signalement, blocage, contact publié (Apple 1.2) ; pas de partage de données joueurs avec une IA tierce sans consentement (5.1.2(i)).
- **Brésil (loi 15.211)** : réglages protecteurs par défaut, chat et échanges limités pour les mineurs, outils de supervision ; aucune loot box (déjà le cas).

### 10.8 Checklist conformité J-90 (avant l'EA, au plus tard le 15 janvier 2028)

- [ ] Code de production sous Commercial Terms ; archive des CGU de chaque fournisseur à la date d'usage
- [ ] Liste blanche des modèles respectée ; registre de provenance complet ; 100 % des assets `final/` avec Fiche
- [ ] Logo et titre typographiques tracés par code ; aucune Fiche ne mentionne une retouche manuelle qui n'a pas eu lieu
- [ ] Revue de distance (installé, jeux de donjon gothiques, mondes-titans, archétypes bannis) par une tierce personne
- [ ] Marque déposée (INPI), recherche d'antériorité archivée ; revue « distance avec l'existant » par une tierce personne
- [ ] Charte « ce qui n'est jamais vendu » publiée et versionnée
- [ ] CGU, CGV, politique de confidentialité, mentions légales, registre des traitements, AIPD, DPA signés
- [ ] Résiliation simple du Bail testée ; rappel avant renouvellement annuel ; renonciation au droit de rétractation
- [ ] Formulaires de signalement, gabarits d'exposé des motifs, procédure d'appel humaine, point de contact
- [ ] Déclaration IA Steam publiée et cohérente avec les Fiches en jeu
- [ ] Engagement de fin de vie et durée minimale d'exploitation dans les CGU
- [ ] Déclaration d'âge, chat restreint pour les mineurs déclarés, réglages Brésil
- [ ] Bannière cookies du site conforme (refus aussi simple que l'acceptation)
- [ ] Musique : licences archivées, licence publique « streamer-safe » publiée

---
## 11. Live-ops à une personne

### 11.1 Ce qui tourne sans l'auteur

GISANT est conçu pour que le monde **produise du contenu pendant que l'auteur dort**, exactement comme les Creux en produisent pendant que leurs propriétaires dorment :
- les Creux des joueurs, la certification, la vitrine éditorialisée par règles (certifiés et bien notés), les Foyers ;
- les **Nuits du Gisant** (tournoi asynchrone résolu par le serveur chaque nuit) ;
- les rapports du matin et les replays ;
- les simulations, les rapports de l'Économiste et de la Sentinelle ;
- les Spasmes **préparés 4 semaines à l'avance** (catalogue de leviers + simulations par le Prédicateur), validés par l'auteur, déclenchés automatiquement.

### 11.2 Calendrier récurrent

| Fréquence | Événement | Préparation (agents) | Temps auteur |
|---|---|---|---|
| Quotidien | Lecture du digest : incidents, Sentinelle, Économiste, certification, signalements, tickets | Greffier, Vigie, Sentinelle, Économiste | **45 à 75 min** |
| Quotidien | Décisions humaines : gels > 24 h, sanctions définitives, appels, noms gravés | Dossiers préparés | inclus ci-dessus |
| Toutes les deux semaines (lundi) | **Spasme** suivant annoncé (J-7) avec pronostic des Prédicateurs | Catalogue de 3 leviers simulés | **30 à 45 min** (choix, Feuillet, relecture) |
| Hebdomadaire (lundi) | Spasme de la semaine N lancé ; tampon DÉMENTI posé si le pronostic était faux | Calcul automatique | 0 |
| Hebdomadaire | Patch (données d'équilibrage, corrections) | Banc d'essai, Moteur | 1 à 2 h (revue + notes de patch) |
| Hebdomadaire | Lot de noms gravés (Accords, mutations) | Simulation de validation, filtre | 15 min |
| Bimensuel | Devlog vidéo | Montage de replays, chiffres | 3 à 4 h |
| Mensuel | **Fournée** (départ à égalité, créateur animateur) | Galerie de portes dédiée | 1 h + présence au lancement |
| Mensuel | **Panthéon** (concours à thème, gravure) | Classement réussite × votes × simulation | 1 h (choix du thème, sélection finale) |
| Mensuel | **Rapport économique public** | Économiste (chiffres) | 1 h (rédaction) |
| Trimestriel | Saison (époque rêvée), refonte majeure éventuelle, re-certification massive | Tous | 2 à 3 semaines de production |
| Trimestriel | Test de restauration sur machine nue | Vigie | 1 h |

**Charge cible** : ≤ 10 h par semaine d'opérations au régime central, le reste pour la production (contenu, saisons, écriture). Au-delà de 15 h pendant 4 semaines, on déclenche le renfort (§11.4).

### 11.3 Incidents

| Gravité | Exemple | Réponse | Délai |
|---|---|---|---|
| S1 | Serveur à terre, duplication de Moelle détectée, fuite de données | *Kill switch* du système concerné (Étal, capture, certification, Foyers), message écrit par l'auteur (gabarit pré-écrit), restauration | Prise en charge < 30 min sur les heures de veille ; prolongation automatique des Baux |
| S2 | Exploit de Creux, désynchronisation de replays, certification bloquée | Décertification ciblée, correctif, re-certification | < 24 h |
| S3 | Bug d'interface, traduction fautive | Patch hebdomadaire | < 7 j |

**Astreinte d'une seule personne** : la Vigie peut redémarrer un service, activer un *kill switch* ou basculer en mode maintenance seule ; elle ne peut ni déployer du code, ni toucher aux données économiques. Plages de veille annoncées publiquement (ex. 8 h-23 h, heure de Paris). Hors de ces plages, le jeu se protège seul : un système en anomalie se coupe plutôt que de corrompre des données.

### 11.4 Seuils de renfort humain (v2 : indexés sur les joueurs actifs)

| Joueurs actifs mensuels (MAU) | Modération et support | Coût mensuel [ESTIMATION] |
|---|---|---|
| < 5 000 | L'auteur (digest quotidien) + **modérateurs bénévoles « Syndics » crédités**, prêts dès l'accès anticipé (pouvoirs limités : masquer, signaler, geler 24 h ; journal de leurs actions ; remerciés en Baux et en titres) | 0 € |
| 5 000 à 20 000 | + un modérateur-support freelance à temps partiel | 800-1 500 € |
| 20 000 à 60 000 | + **prestataire de modération et de support pré-contractualisé, activable en 48 h** (FR, ES, PT-BR, EN) | 1 500-4 000 € |
| > 60 000 | Prestataire étendu + un responsable communauté salarié | 4 000-8 000 € |

Autres déclencheurs : tickets > 150 par mois ou délai médian > 48 h ; signalements DSA > 50 par semaine ; heures d'ops de l'auteur > 15 h/sem. pendant 4 semaines (on réduit d'abord les événements). **Mode veille** pendant les absences : Spasmes pré-validés, Fournées décalées, gels prolongés, annonce publique. Le contrat du prestataire est signé **avant** l'EA dans le plan pari.

### 11.5 Support

- Le Greffier classe et propose une **réponse issue d'une bibliothèque de macros écrites par l'auteur** ; l'auteur valide en un clic ou réécrit. **Aucune réponse générée envoyée à un joueur.**
- Les problèmes de Bail sont d'abord renvoyés au support du MoR (Paddle) ou de Steam, qui gèrent le paiement.
- Les appels de sanction sont toujours lus par l'auteur ; délai annoncé ≤ 7 jours.

---

## 12. KPIs et garde-fous chiffrés

Définitions figées dès le MVP dans `packages/telemetry` : J1, J7, J30, J90 en rétention calendaire (au moins un combat joué au jour 0) et en rétention glissante ([retention-progression-onboarding](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md) §A).

### 12.1 Acquisition et activation

| KPI | Cible | Alerte | Source de la cible |
|---|---|---|---|
| Lien de Creux → premier combat | ≥ 60 % | < 40 % | Friction zéro (navigateur, sans compte) |
| Temps avant le premier combat depuis un lien | < 90 s | > 150 s | Critère commun aux trois propositions |
| Tutoriel fini (cohorte ouverte) | ≥ 75 % | < 60 % | Étude, entonnoir |
| Part des visites venant de liens de joueurs | ≥ 40 % | < 25 % | S1 |
| Visiteurs uniques par Creux partagé (7 j) | ≥ 3 | < 1,5 | S1 |
| Wishlists → achat de Bail dans les 30 j de l'EA | Mesure (pas de benchmark public) | — | À établir |

### 12.2 Rétention

| KPI | Cohorte gratuite ouverte | Titulaires d'un Bail | Alerte (gratuit / Bail) |
|---|---|---|---|
| J1 | 35-40 % | ≥ 65 % | < 27 % / < 50 % |
| J7 | 15-20 % | ≥ 45 % | < 8 % / < 30 % |
| J30 | 7-10 % | ≥ 25-30 % | < 3 % / < 15 % |
| J90 | 4-6 % | ≥ 15 % | < 2 % / < 8 % |
| Simultanés M2 / M1 | ≥ 50 % | — | < 45 % |
| Rejoindre un groupe ou une Confrérie en 7 j | ≥ 25 % | ≥ 40 % | < 20 % |

### 12.3 Création (le cœur du pari)

| KPI | Cible | Alerte | Action |
|---|---|---|---|
| Bâtisseurs actifs (≥ 1 publication par semaine) | ≥ 15 % des actifs | < 8 % | Défis de construction, nouveaux gabarits, Panthéon thématique |
| Creux publiés certifiés | ≥ 70 % | < 50 % | Meilleure prévisualisation dans l'éditeur |
| Délai de certification d'une première publication (jour) | < 10 min | > 30 min | Plus de cœurs réservés |
| Note moyenne des Creux en vitrine | ≥ 4/5 | < 3,5 | Resserrer la vitrine |
| Part des visites captée par le top 1 % des Creux | ≤ 40 % | > 60 % | Rotation de la vitrine, porte « découverte » |
| Visiteurs humains dans les 7 jours suivant une publication | ≥ 3 en médiane | < 1 | Le catalogue meurt : visites dirigées par le Mur |
| Rapports du matin ouverts | ≥ 50 % des propriétaires actifs | < 25 % | Revoir le replay de 20 s |

### 12.4 Combat

| KPI | Cible | Alerte |
|---|---|---|
| Part du temps d'attente en groupe | < 10 % | > 15 % |
| Diastoles terminées par le minuteur (et non par validation) | < 15 % | > 25 % |
| Durée médiane d'une salle | 3 à 5 min | > 6 min |
| Accords spontanés par combat de groupe | ≥ 1 | < 0,5 |
| Abandons en cours de combat | < 8 % | > 12 % |
| Winrate par classe (simulé, PvE) | 45-55 % | hors 40-60 % |
| Rêvés contre humain moyen (simulé) | Rêvé < humain | Rêvé ≥ humain (D4 violée) |

### 12.5 Économie et anti-bot

| KPI | Cible | Alerte |
|---|---|---|
| Ratio puits / robinets | 0,90-1,00 | hors 0,85-1,05 sur 7 j |
| Inflation du panier de référence | 0 à +2 %/mois | > +5 % deux mois de suite |
| Bilan de conservation | Écart 0 | ≠ 0 (S1, duplication) |
| Revenu horaire par activité | ≤ 1,5 × la médiane | > 1,5 × |
| Meilleur schéma de la red team | ≤ 1,3 × le revenu honnête | > 1,3 × (révision du modèle) |
| Gini de la Moelle, part des comptes de moins de 30 jours | Suivis, publiés | Concentration soudaine |
| Gels provisoires validés à 24 h | 100 % traités | > 5 % en retard |
| Faux positifs de sanction (appels gagnés) | < 2 % | > 5 % |

### 12.6 Monétisation

| KPI | Cible | Alerte |
|---|---|---|
| Conversion des nouveaux joueurs en Bail (à vie de la cohorte) | ≥ 9 % | < 5 % |
| Conversion Mâchoire → Bail à J30 | ≥ 8 % | < 5 % |
| Churn mensuel des Baux | ≤ 15 % | > 20 % |
| Part trimestriel + annuel | ≥ 40 % | < 25 % |
| Remboursements | < 3 % | > 5 % |
| Rétrofacturations | < 0,5 % | > 0,75 % |
| Net encaissé moyen par Bail | ≥ 3,40 € | < 3,00 € |
| Baux actifs | ≥ 2 000 à EA+3 | < 430 |

### 12.7 Technique, communauté, auteur

| KPI | Cible | Alerte |
|---|---|---|
| p95 / p99 des reducers | < 100 ms / < 300 ms | dépassement 15 min |
| Disponibilité mensuelle | ≥ 99,5 % | < 99 % |
| Sessions sans crash client | ≥ 99,5 % | < 99 % |
| Désynchronisations de replay | 0 | > 0 |
| Avis Steam | ≥ 80 % | < 70 % |
| Avis négatifs citant l'IA | < 15 % des négatifs | > 25 % |
| Heures d'ops de l'auteur | ≤ 10 h/sem. | > 15 h/sem. pendant 4 sem. |
| Jours sans travail par semaine | ≥ 1,5 | < 1 pendant 3 sem. |

---

## 13. Registre des risques

Probabilité (P) et impact (I) de 1 à 5 ; score = P × I.

| # | Risque | P | I | Score | Parade | Déclencheur de la parade |
|---|---|---|---|---|---|---|
| R1 | **Rejet de la DA générée par la cible** (« slop », honnêteté, artistes) | 4 | 5 | **20** | Trois sigles, Fiches, donjons agencés par des humains, aucune image générée publique avant la DA verrouillée, S2 en panel hors Discord, repli hybride ou Tracé | Rejet > 20 % en S2 ou avis négatifs citant l'IA > 25 % |
| R2 | **Pas assez de bâtisseurs** ou qualité moyenne trop faible | 4 | 5 | **20** | Creux automatique pour 100 % des joueurs, créer = réarranger, 100 Antres d'amorçage à l'EA (300 à la 1.0), vitrine certifiée, Panthéon | < 15 % de bâtisseurs en S1 ; < 8 % en EA |
| R3 | **Le battement à 2 temps n'est pas plus plaisant** | 3 | 4 | 12 | S3 contrebalancé ; plan B phase d'équipe classique avec réservation, Accords conservés | Plaisir < +1 point ou compréhension < 60 % |
| R4 | **Collusion et Creux-fermes** contournent la certification | 3 | 5 | 15 | Robinet mondial par cote, dégressivité, Loyers liés, pondération des visiteurs, écart humain/référence, red team S4 | Schéma > 1,3 × honnête ; activité > 1,5 × médiane |
| R5 | **Chaîne de droits sur le code** (CGU grand public EEE d'Anthropic) | 3 | 5 | 15 | Commercial Terms dès la semaine 1, avant toute ligne de production | Bloquant G0 |
| R6 | **Licence SpacetimeDB** (instance unique non définie) | 3 | 4 | 12 | Questions écrites, `rules` indépendant, plan B Colyseus + Postgres testé (T1) | Pas de réponse claire sous 3 semaines |
| R7 | **Plafond Claude insuffisant** pour 3 agents parallèles | 3 | 4 | 12 | Mesure semaine 1, découpage fin, modèle par rôle, crédits d'usage ponctuels, calendrier recalé | < 2,5 agents × 35 h/sem. |
| R8 | **Épuisement de l'auteur** (Antres, écriture, revue, ops, communauté) | 4 | 5 | **20** | Budget-temps plafonné à 45 h (§3.6), 100 Antres à l'EA, zones à deux clés réduites, zéro Shorts et Twitch avant G2, astreintes automatiques le week-end, bénévoles et prestataire | > 45 h pendant 3 semaines ; indicateurs §12.7 |
| R9 | **Conversion trop faible sans boutique** | 3 | 5 | 15 | Frontière gratuite nette (niv. 20, Profondeur 2, cote 4), Bail offert, trimestriel/annuel ; test d'un achat bas avant l'EA si < 4 % | Conversion bêta < 4 % |
| R10 | **Lisibilité d'une DA riche en combat tactique** | 3 | 4 | 12 | Vue tactique vectorielle jamais retirée, `art-lint` (silhouette 48-64 px, contraste des intentions, daltonisme) | Test de lecture < 80 % de bonnes réponses |
| R11 | **Nom « Gisant » peu cherchable ou indisponible** | 4 | 3 | 12 | Recherche de marque en P0, repli « Le Gisant », nom inventé si besoin **avant** l'annonce | Conflit de marque ou SERP saturée |
| R12 | **Modération des agencements** (symboles tracés avec la grille) | 3 | 4 | 12 | Détecteur de motifs, publication sans vitrine en attente de revue, signalement DSA, vocabulaire contrôlé pour les noms | > 50 signalements/semaine |
| R13 | **Dépendance aux modèles d'image** (retrait, changement de CGU, dérive de style) | 3 | 3 | 9 | LoRA de style sur poids ouverts archivés, planches maîtresses, CGU archivées, liste blanche à plusieurs modèles | Annonce de retrait ou de changement de licence |
| R14 | **Modèle interdit aux moins de 18 ans** au cœur du pipeline (jeu PEGI 16) | 4 | 4 | **16** | Liste blanche, avis juridique, CI qui refuse un asset dont la Fiche cite un modèle non admis | Contrôle de la CI |
| R15 | **Bots et RMT** sur la Moelle | 3 | 4 | 12 | Couches du §4, restrictions des comptes gratuits sur l'Étal, vagues de bans, dette de Moelle | Revenu horaire anormal, graphe de mules |
| R16 | **DDoS au lancement** | 3 | 4 | 12 | Anti-DDoS Hetzner, Cloudflare devant le web, WebSocket derrière proxy, file d'attente en vagues | Pic d'erreurs réseau |
| R17 | **Sous-capacité au lancement** (demande 2 à 50 fois sous-estimée dans tous les cas documentés) | 3 | 4 | 12 | Infra prête pour × 5, testée à × 10, vagues horaires gratuites | File > 20 min |
| R18 | **Trésorerie personnelle** (16 mois sans revenu) | 4 | 5 | **20** | ~50 k€ identifiés avant G1, FAJV Écriture si éligible, aucune dépense non indispensable, portes de sortie à chaque G | Moins de 6 mois de trésorerie à un G |
| R19 | **Thème du cadavre jugé repoussant** (images de corps, vocabulaire, trypophobie) | **4** | 3 | **12** | Paysage onirique, croquis abstrait imposé pour les vues d'ensemble, aucune peau dans les plans larges, noms de classes et de créatures adoucis (Songes, Harponneuse), test de dégoût sur les 18-25 ans | > 15 % de rejet « dégoût » en S2, chez les 18-25 ans comme chez les vétérans |
| R20 | **Étiquettes « Clash au tour par tour » et « Darkest Dungeon-like »** | 3 | 4 | 12 | Première image = cordée de 4 en combat ; ni minuteur, ni destruction, ni perte, ni boutique, dit d'emblée | Commentaires « Clash » > 10 % en S1 |
| R21 | **Clones « vibe-codés »** de « Le Creux à partager » | 3 | 3 | 9 | Serveur autoritaire (pas de démo locale clonable), marque, communauté et Panthéon impossibles à copier | Clone publié |
| R22 | **Règles Steam sur l'abonnement** hors de Steam | 3 | 3 | 9 | Hypothèse prudente : comptes Steam = paiement Steam ; question écrite à Valve en P2 | Réponse de Valve |
| R23 | **Fuite de données** (comptes, e-mails) | 2 | 5 | 10 | Peu de données (pas de paiement en interne grâce au MoR), passkeys, chiffrement, procédure CNIL 72 h testée | Alerte de sécurité |
| R24 | **Traductions ES / PT-BR de mauvaise qualité** | 3 | 3 | 9 | Relecteurs natifs crédités ; contenu de jeu majoritairement sans texte | Signalements de langue > 5 % |
| R25 | **Régulation** (Digital Fairness Act, résiliation, Brésil) | 2 | 3 | 6 | Aucune pratique visée (pas de monnaie premium, pas d'urgence artificielle, prix en euros, résiliation simple) | Texte adopté |
| R26 | **Solveur client** : un agent pilote le moteur livré au navigateur | 5 | 3 | 15 | Zone gratuite sans valeur échangeable, plafond par humain vérifié, butin de haute cote lié à 50 %, Consignes masquées, red team S4 avec agent-solveur | Revenu échangeable par humain vérifié > 1,3 × l'honnête |
| R27 | **Coût Claude non borné** (Team inconnu, API à 25-36 k$) | 4 | 4 | **16** | S0 en semaine 1, deux branches budgétées, MVP réductible, branche A dans le cadrage | Prix Team inconnu à G0 |
| R28 | **MVP sous-estimé** malgré la réestimation | 3 | 4 | 12 | Tableau module par module, oracles, réduction de périmètre préparée (3 classes, région unique) | Écart > 20 % au milieu de P3 |

**Les quatre risques à 20** (rejet de l'IA, bâtisseurs, épuisement, trésorerie) sont tous testés ou bornés **avant le 31 août 2027** (G1), pour ~4 000 € hors abonnement dans la branche A. C'est l'intérêt de faire de « Le Creux à partager » à la fois le spike, la campagne et la démo.

---

## 14. Ce à quoi on ne pense pas (et qu'il faut avoir prévu)

1. **Les replays cassent à chaque patch** si l'on ne garde pas chaque version du moteur : versionner `rules` et le recharger à la demande.
2. **Les flottants trahissent le déterminisme** entre navigateurs : entiers et points fixes uniquement, vérifiés par lint et par la suite multi-environnement.
3. **Une refonte des règles = re-certification de tous les Creux** : une nuit complète de calcul au-delà de ~50 000 Creux, donc une refonte majeure par trimestre au plus.
4. **« Pendant qu'il dort » dépend du fuseau** : un bâtisseur brésilien et une visiteuse française ne dorment pas en même temps. Le rapport s'appelle « du matin » mais se déclenche au premier lancement de la journée locale.
5. **La palette cramoisi / vert de bile est un piège daltonien** : les intentions sont codées par forme, motif et icône ; test deutéranopie en CI.
6. **Le battement visuel et sonore du dieu** : moins de 3 flashs par seconde (épilepsie), option pour couper le battement de cœur (certains joueurs le vivent mal), option « mouvement réduit ».
7. **Le runtime Spine exige une licence de l'éditeur** [À VÉRIFIER] : d'où les rigs de découpe au format maison.
8. **Une grille est un dessin** : détecteur de symboles, publication sans vitrine en attente de revue (§4.5).
9. **Les noms d'Accords et de mutations sont du texte libre déguisé** : vocabulaire contrôlé trilingue.
10. **Un nom gravé au Panthéon est une donnée personnelle** : remplacement par « un Locataire » sur demande.
11. **Le Bail offert est le vecteur des cartes volées** : activation à 72 h, plafond mensuel.
12. **Le fixe de 0,50 $ de Paddle mange les petits prix régionaux** : pousser trimestriel et annuel en Amérique latine.
13. **Les versements Steam et Paddle arrivent avec ~1 à 2 mois de décalage** : à ajouter à la trésorerie de lancement.
14. **Le plafond micro-entreprise saute dès la première année** au régime central : préparer la SASU avant l'EA.
15. **Les aides CNC subventionnent des dépenses** ; un projet par agents en a peu : seule la rémunération du dev en SASU les ouvre, et leur compatibilité avec des assets générés n'est pas documentée.
16. **Le Next Fest est unique par jeu** et celui de février 2027 a été annulé : ne pas le brûler avec une démo trop précoce.
17. **Steam Playtest ne peut pas être payant** : parfait pour des vagues gratuites, incompatible avec un « accès fondateur ».
18. **Un modèle de génération peut disparaître** : archiver le LoRA de style et les planches maîtresses, préférer des poids ouverts.
19. **La redistribution des assets dans un serveur publié en fin de vie** doit être permise par les CGU des modèles : vérifier dès l'admission en liste blanche.
20. **Les agents ne doivent jamais parler aux joueurs** : MCP Discord en lecture seule, macros de support écrites par l'auteur.
21. **La modération du chat par API** n'est pas couverte par un abonnement grand public : elle est budgétée à part, sous Commercial Terms (§7.1).
22. **Le Steam Deck et la manette** : l'éditeur de Creux à la manette est un vrai chantier ; à tester dès la tranche verticale, ou à déclarer « non vérifié ».
23. **Le poids des atlas peints** : budget de 20 Mo avant le premier combat, le reste en flux, sinon le « jouable en 90 s depuis un lien » meurt.
24. **Le client web ne peut pas embarquer d'anti-triche noyau** : toute la défense est côté serveur et dans le design, ce qui est voulu.
25. **Un bot peut réutiliser notre propre IA de simulation** si on la publie : on publie les résultats d'équilibrage, pas le code des équipes de référence.
26. **Les Consignes brutes ne doivent jamais transiter vers le client visiteur** : sinon un outil communautaire « lit l'esprit » à la place du joueur et tue la promesse.
27. **Le droit à l'effacement contre les replays** : un visiteur effacé disparaît des replays d'autrui (pseudonyme remplacé), le replay reste.
28. **Les relecteurs natifs et les Syndics bénévoles** sont des personnes à remercier et à créditer, et pour les bénévoles, à encadrer (pouvoirs limités, journal de leurs actions).

---

## Sources de l'étude mobilisées

- [Unit economics, monétisation et financement](../../etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) et son [tableur](../../etude/06-complements/unit-economics-modele-pl.xlsx)
- [Capacité de production par agents et validation de la stack](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)
- [Moteur et architecture pour agents](../../etude/05-tech-ia/moteur-et-architecture-agents.md)
- [Faisabilité d'un MMO solo](../../etude/05-tech-ia/faisabilite-mmo-solo.md)
- [Génération d'assets IA en 2026](../../etude/05-tech-ia/generation-assets-ia-2026.md)
- [Risques juridiques : IP, IA, régulation](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)
- [Acquisition, lancement et perception de l'IA par la cible](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)
- [Perception de l'IA dans le jeu vidéo](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)
- [Économie de MMO : robinets, puits, RMT, bots](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)
- [Rétention, progression, onboarding](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)
- [Taille de marché TAM/SAM/SOM](../../etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md)
- [Motivations et segmentation de la cible](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)
- [Sélection des trois propositions](../SELECTION.md) et [concept candidat c6](../concepts-candidats/c6.md)
