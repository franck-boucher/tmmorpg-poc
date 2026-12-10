# Monde ouvert sans chargement, serveur par continent, layers, HD-2D : faisabilité pour un solo + agents

*Recherche v2, 5 décembre 2026. Base : dossiers `05-tech-ia/` et `06-complements/` de l'étude, plus une recherche ciblée (WoW Forever, FFXIV, New World, Throne and Liberty, Guild Wars 2, WebGPU, pixelcore). FAIT = sourcé ; ESTIMATION = calcul ou jugement à valider par un test.*

---

## En bref

- **C'est faisable.** Un monde ouvert sans chargement en tour par tour, dans un navigateur, est bien plus simple qu'un MMO d'action. Wakfu le fait depuis 2012 : on se bat là où on se trouve. La caméra HD-2D, proche et plongeante, limite la distance d'affichage : le monde se charge par petits morceaux, sans que le joueur le voie.
- **Le vrai coût est le contenu, pas la technique.** Un monde continu doit être rempli sans trou, et **chaque case doit pouvoir accueillir un combat**. Les agents peuvent le vérifier automatiquement. Il faut un monde **petit et dense**, agrandi par régions.
- **Les layers sont un piège social.** Un layer (« couche ») est une copie parallèle d'une partie du monde. WoW Forever, sorti le 4 novembre 2026 sans royaumes, le vit en ce moment : capitales vides, chat et recherche de groupe découpés par layer, « ça fait serveur mort ». Or la **densité** est une des lois les mieux prouvées de l'étude (5 familles de sources sur 5). Les layers doivent rester **rares, gros et sociaux** (§2.4).
- **Un serveur par continent : comme structure, pas comme départ.** En tour par tour, la latence compte peu : un serveur en Europe sert aussi bien Paris que Montréal ou Dakar. Ouvrir un 2e continent trop tôt crée deux mondes à moitié vides. **Recommandation : un seul monde Europe au lancement, un 2e continent seulement sur seuils chiffrés (§2.5).**
- **Stack** : monorepo TypeScript ; client **Three.js** (WebGPU, repli WebGL2) + interface HTML ; serveur **SpacetimeDB** (module TypeScript fin) ; librairie de règles pure partagée ; fichiers du monde sur un CDN ; hébergement en Europe. **Changement par rapport à l'étude**, qui recommandait Phaser (moteur 2D) : le HD-2D est une scène 3D peuplée de sprites 2D, il faut un moteur 3D.
- **Coût d'hébergement (ESTIMATION)** : 50 à 150 €/mois à 1 000 joueurs actifs par jour, 400 à 600 € à 10 000, 1 000 à 3 000 € à 50 000.
- **À prouver en premier** : rendu HD-2D en streaming fluide sur un portable modeste ; combat posé sur le terrain sans changement de carte ; une place avec 300 à 500 bots qui tient ; licence SpacetimeDB confirmée par écrit.

---

## 1. Monde ouvert sans chargement dans un navigateur

### 1.1 Le principe : des « chunks »

Un **chunk** est un carré de terrain, par exemple 32 × 32 cases. Le client garde en mémoire les chunks autour du joueur, télécharge les suivants **avant** qu'il arrive au bord, et libère ceux laissés derrière.

- **Le monde est une grille partout.** Si tout le terrain est fait de cases (hauteur, sol, obstacle), **le monde est déjà le plateau de combat**. C'est le choix de Wakfu (cases partout) et l'esthétique de Triangle Strategy (dioramas en relief découpés en cases).
- **Un chunk pèse très peu (ESTIMATION).** Hauteur et type de sol par case, plus une liste de décors : environ 2 Ko compressés. Une région de 16 × 16 chunks (2 minutes de marche d'un bord à l'autre) fait **moins de 1 Mo de terrain**.
- **Ce qui pèse, ce sont les textures et les sprites**, regroupés par biome dans des « atlas » (une grande image qui réunit les petites), compressés au format GPU (KTX2).
- **L'art par le code change la donne.** pixelcore calcule la lumière en WebGL2 puis ramène l'image à une palette : « Nothing is drawn from sprite sheets » ([GitHub](https://github.com/xikhar/pixelcore), FAIT). Deux options : « cuire » les images à la compilation et les servir par le CDN, ou les faire générer par le client au premier lancement puis les garder en cache local. La seconde réduit le téléchargement à presque rien. **À tester** (ESTIMATION).

### 1.2 Budgets à viser (ESTIMATION)

| Budget | Cible | Pourquoi |
|---|---|---|
| Premier écran jouable | < 15-20 Mo, < 5 s | Norme Vibe Jam 2026 « web, sans login, sans chargement lourd » (étude) ; friction zéro = acquisition |
| Streaming | 1-3 Mo par nouveau biome, quelques Ko par chunk | Invisible sur une connexion moyenne |
| Mémoire de l'onglet | < 1 Go PC, < 500 Mo mobile plus tard | L'étude relève les plaintes contre Dofus 3 (environ 2 Go par client) |
| Fluidité | 60 images/s PC, 30 sur portable modeste | Critère du spike S6 de l'étude |
| Chunks affichés | 5 × 5, préchargement 7 × 7 | La caméra HD-2D voit peu loin |

### 1.3 Niveau de détail (LOD) : le HD-2D aide

Le **LOD** consiste à simplifier ce qui est loin. En HD-2D, le **flou de profondeur** (effet maquette « tilt-shift » d'Octopath Traveler) cache déjà les détails lointains. Trois mesures suffisent :

1. Fusionner le décor de chaque chunk en un seul objet 3D (un appel de dessin au lieu de centaines).
2. Chunks lointains allégés : sans petits décors, arbres réduits à une image plate.
3. **Plafonner les personnages affichés** (100 à 150) : groupe, guilde et amis d'abord, puis les plus proches. Les autres deviennent des silhouettes.

**Vigilance** : le post-traitement (flou, halo, lumière dynamique) coûte cher. Il faut des **niveaux de qualité** qui le coupent. WebGPU est disponible dans Chrome, Edge, Firefox (Windows et Mac récents) et Safari 26 ([web.dev](https://web.dev/blog/webgpu-supported-major-browsers), FAIT) ; le repli WebGL2 reste nécessaire (Linux, une partie de Firefox).

### 1.4 Les combats dans le monde

**Recommandation : visuellement sur place, logiquement isolé.**

- **À l'écran (façon Wakfu)** : au début du combat, le serveur découpe une zone du terrain autour des combattants (par exemple 14 × 14 cases), lit hauteurs et obstacles, et ce morceau de monde devient le plateau. Un léger voile délimite la zone. Aucun changement de décor.
- **Côté serveur (instance invisible)** : le combat est un enregistrement à part, avec son état, ses tours et son journal. Il ne gêne pas le reste du monde.
- **Visibilité** : les passants voient les combattants et une icône. Ils peuvent **regarder** (abonnement au fil d'événements du combat) ou **rejoindre** si c'est ouvert. Le résumé coûte quelques octets par tour. Graine aléatoire + liste de commandes = replays et spectateurs presque gratuits (FAIT, principe de l'étude).
- **Règles de voisinage** : les passants contournent la zone, les monstres errants n'y entrent pas, deux zones ne se chevauchent pas. **Pas de combat en ville** ni sur les grands axes.
- **Donjons, boss, PvP classé** : arènes séparées, chargement accepté (règle des « autres mondes »).

**Contrainte vérifiable par les agents** : « toute case marchable peut accueillir un combat jouable » (dénivelé maximal, pas de longs couloirs d'une case, place pour deux équipes). Un test pose des milliers de combats au hasard sur chaque chunk et refuse ceux qui échouent. C'est l'**oracle** (vérificateur automatique) dont les agents ont besoin pour travailler seuls, selon l'étude.

### 1.5 Déplacements, montures, téléportation

- **Déplacement au clic, case par case.** Le client envoie « je vais en (x, y) ». Le serveur valide le chemin et diffuse « départ à t, chemin [..] ». **Un message par trajet**, pas 20 positions par seconde. Le client marche tout de suite : la latence ne se voit pas.
- **Montures** : un multiplicateur de vitesse, avec un préchargement plus large dans la direction du mouvement. **Pas de monture volante** : elle exige une vue lointaine, casse la caméra HD-2D et vide les routes.
- **Téléportation** : réseau de portails, fondu d'1 à 2 secondes (accepté, règle 4) pendant lequel on précharge la destination.
- **Autres mondes** (donjons, îles lointaines) : instances avec écran de chargement, assumé.

### 1.6 Taille du monde

- **MVP** : 1 région de 16 × 16 chunks, une ville, 3 ou 4 biomes.
- **Lancement public** : 3 à 5 régions reliées sans chargement, plus les portails.
- **Règle** (étude, `lecons-dofus-wakfu.md`) : calibrer le monde sur la **population en heure creuse**, l'agrandir par paliers. « La dispersion par les activités vide le monde autant que le manque de joueurs. »

---

## 2. Serveurs par continent et layers

### 2.1 Vocabulaire

- **Royaume / serveur** : une copie étanche du jeu ; deux royaumes ne se croisent jamais (Dofus, ancien WoW, New World).
- **Mégaserveur** : un seul monde logique par région, un seul marché, un seul chat.
- **Sharding / canal** : plusieurs copies d'**une zone**, réparties à la volée (ESO, Guild Wars 2).
- **Layer** : plusieurs copies d'**un groupe de zones ou d'un continent** (WoW Classic 2019, WoW Forever 2026).

### 2.2 Comment font les autres

| Jeu | Structure | Ce qui coince | Source |
|---|---|---|---|
| **WoW Classic (2019)** | Royaumes + layers à l'échelle du continent | Changement de layer exploité pour farmer (Blizzard ajoute un délai) ; un Orgrimmar plein créait des copies de **tout** le monde, le reste paraissait vide | [Forum Blizzard](https://us.forums.blizzard.com/en/wow/t/layer-switching-is-the-problem-not-layering-itself/286941/20) ; transcript YouTube UX5GmEsxT3E |
| **WoW Season of Discovery (2024)** | Idem | Un développeur : « just sharding with a lot of sticky tape » ; un événement PvP de masse multipliait les copies de zone | [PC Gamer](https://pcgamer.com/the-server-tech-that-saved-wow-10-years-ago-is-causing-problems-for-classics-season-of-discovery-dev-reveals-a-layer-is-actually-just-sharding-with-a-lot-of-sticky-tape) |
| **WoW Forever (04/11/2026)** | **Sans royaumes** ; un monde par jeu de règles et par région ; layers par petits groupes de zones ; placement par guilde, langue, groupe ; capacité réglable (« quelques centaines ») | Capitales vides ; groupes séparés ; combats PvP qui disparaissent à une frontière de zone ; **chat et recherche de groupe découpés par layer** ; Blizzard : « there will always be some amount of layering » | [Kami Labs](https://kami-labs.fr/wow-forever/wow-forever-layering-correctifs/) ; YouTube 0oWP502vQPc et UX5GmEsxT3E |
| **FFXIV** | Mondes groupés en centres de données par région ; mondes « Congested » fermés aux créations, « Preferred » avec bonus | Communautés séparées, voyages limités par la capacité | [Console Games Wiki](https://ffxiv.consolegameswiki.com/wiki/Data_Center) |
| **Guild Wars 2 / ESO** | Mégaserveur ; copies de carte remplies selon groupe, guilde, langue (GW2) | On ne voit pas tout le monde, on ne choisit pas son canal (ESO) | [Wiki GW2](https://wiki.guildwars2.com/wiki/Megaserver) ; [UESP](https://en.uesp.net/wiki/Online:Megaservers) |
| **New World** | Mondes d'environ 2 000 joueurs simultanés | Fusions en série (2021, 2023, 2025) | [WePC](https://www.wepc.com/gaming/new-world/new-world-server-cap-not-increasing/) ; [newworld.com](https://www.newworld.com/pl-pl/news/articles/upcoming-world-merges-2025) |
| **Throne and Liberty** | Nombreux serveurs par région | 107 ramenés à 25 (février 2025) ; fusion Amérique du Nord + Sud annoncée pour mars 2026 | [MMOBomb](https://www.mmobomb.com/news/find-your-new-home-throne-liberty-releases-server-merger-list-resulting-only-25-global-servers-remaining) ; [MassivelyOP](https://massivelyop.com/2026/02/23/throne-and-liberty-confirms-plans-to-merge-all-na-and-sa-regions-into-one-on-march-12/) |
| **Albion** | Un monde par région (Amériques ; Asie en 2023 ; Europe en 2024) | Régions ouvertes tard, pour la latence d'un jeu temps réel | Étude, `faisabilite-mmo-solo.md` |
| **Dofus / Wakfu** | Multi-serveurs | Dofus de 52 à 12 serveurs (2017) ; Rétro de 11 à 5 en 6 mois ; nations Wakfu vides | Étude, `lecons-dofus-wakfu.md` |

### 2.3 Ce que disent les joueurs

- WoW Forever, 9 novembre 2026, commentaire YouTube : un chat de capitale avec « maybe 1 message » toutes les 5 minutes, une recherche de groupe vide. Le même joueur conclut pourtant : « Servers are a relic of the past ». **Les joueurs veulent le mégaserveur ; ils rejettent ce qui cache les autres.**
- Même vidéo : le sharding de WoW moderne montrait des passants, mais des « ghosts » avec qui on ne pouvait pas échanger.
- Côté francophone (étude, 5 familles sur 5) : « fusionnez avant d'ouvrir », « arrêtez de créer des serveurs » en trois langues, « à la 1.29 y avait des joueurs c'est tout ». **Un serveur neuf piège le novice** : ni économie, ni vétéran pour guider.

### 2.4 Rendre les layers inoffensifs

**Avertissement franc (règle 10)** : les layers vont **contre** la loi de densité de l'étude (shard unique, « aucun phasage », score 5/5). WoW Forever en montre le prix. Ce n'est pas une fonctionnalité, c'est une **soupape de sécurité**.

1. **Désactivés par défaut.** Un layer ne s'ouvre que si une région dépasse une capacité **haute** : 400 à 600 joueurs (ESTIMATION, limitée par l'affichage plus que par le serveur).
2. **Layer = une région entière**, délimitée par des portails ou des cols. On ne change de layer **qu'aux moments de chargement** (connexion, téléportation, instance). Pas de frontière invisible en pleine marche : c'est le défaut n°1 de WoW Forever.
3. **Placement social** : groupe, puis guilde, amis, langue, cohorte de départ. **Jamais de groupe séparé.**
4. **Le social est commun à tous les layers** : chat, recherche de groupe, hôtel de vente, guildes, courrier, mercenaires. Seule la présence physique est découpée. C'est la leçon directe de WoW Forever.
5. **Fusion automatique** des layers dès que la population baisse.
6. **Un combat appartient à son layer** ; les spectateurs le rejoignent par un lien.
7. **Villes non découpées** : on cache les personnages en trop (§1.3) plutôt que de créer une copie.

**Bonne nouvelle technique** : un layer devient **une colonne `layer_id` dans les tables**, pas un serveur de plus. Tout reste dans une seule base, donc dans une seule instance SpacetimeDB, sans problème de licence. On la met dans le schéma dès le départ et on ne l'active que si besoin.

### 2.5 Quand ouvrir un 2e continent ?

**Pour** : latence, fuseau horaire, langue. Mais **en tour par tour, la latence pèse peu.** Europe–Québec, c'est environ 80-100 ms ; Europe–Brésil, environ 180-220 ms (ordres de grandeur courants, non mesurés ici). Avec le clic et les intentions, ça ne se sent pas. Elegon a dû ouvrir États-Unis + Europe parce que ses déplacements sont en temps réel (étude) ; pas nous.

**Contre** : la fragmentation. Courbe classique selon l'étude : ruée, reflux de 50 à 67 % en 2-3 mois, fusion vécue comme une chute.

**Seuils proposés (ESTIMATION), tous requis** :
1. Une région lointaine pèse durablement **plus de 25-30 % des joueurs** (candidate : Amérique latine ; le Brésil fait 21 % des avis Steam de Wakfu, étude).
2. Elle peut tenir seule **1 000 à 1 500 joueurs simultanés au pic**. En dessous, c'est un monde mort.
3. Le monde Europe ouvre des layers à chaque heure de pointe : il est **trop plein**, pas seulement grand.
4. On lance le continent avec une **cohorte de départ** (date, zone, objectifs, créateurs locaux), pas comme « un serveur de plus ».

**Recommandation** : **un seul monde Europe** (Allemagne ou Finlande), ouvert à tous les francophones. Le continent est **un paramètre** de l'architecture (même code, base séparée, comptes globaux), activé sur seuils. Les traductions ES et PT-BR se préparent dès le début ; pas le serveur.

**Licence** : un 2e continent = une 2e instance SpacetimeDB, donc Maincloud (hébergement géré, payant à l'usage) ou une licence Enterprise au prix inconnu (`capacite-production-agents-et-validation-stack.md` §3.1).

---

## 3. Stack technique recommandée

### 3.1 Architecture

```mermaid
flowchart LR
  subgraph Client["Navigateur (puis Steam via Electron)"]
    R["Rendu HD-2D<br/>Three.js WebGPU / WebGL2"]
    UI["Interface HTML<br/>(React ou Solid)"]
    RL1["packages/rules<br/>(aperçu portées et dégâts)"]
    ST["Streaming de chunks<br/>+ cache local"]
  end

  CDN["CDN (Cloudflare)<br/>client, chunks, atlas, audio<br/>fichiers versionnés"]

  subgraph EU["Monde Europe (1 machine)"]
    STDB["SpacetimeDB : 1 base<br/>entités par chunk + layer_id,<br/>combats, inventaires, HDV,<br/>guildes, chat, mercenaires"]
    RL2["packages/rules<br/>(même librairie : autorité)"]
    STDB --- RL2
  end

  AUTH["Service annexe<br/>auth OIDC, paiements plus tard"]
  TEL["Télémétrie anti-bot<br/>journaux, analyse nocturne par agent"]
  BK["Sauvegardes chiffrées hors site"]

  R --> ST
  ST -- "HTTP : chunks, atlas" --> CDN
  UI <-- "WebSocket : intentions,<br/>abonnements chunks voisins + layer" --> STDB
  AUTH --> STDB
  STDB --> TEL
  STDB --> BK

  FUT["Plus tard, sur seuils :<br/>monde Amérique = même code, autre base"]
  STDB -. "comptes globaux" .-> FUT
```

- **Le statique** (terrain, décors, atlas, sons) vient du CDN : versionné, en cache, quasi gratuit.
- **Le dynamique** (joueurs, monstres, ressources, combats) vient de SpacetimeDB. Le client s'**abonne** aux entités des chunks voisins de son layer et change d'abonnement en changeant de chunk. C'est la **zone d'intérêt** : on ne reçoit que ce qui est proche.
- **Le serveur fait foi** : le client envoie des intentions, le serveur les valide avec la même librairie de règles et diffuse le résultat.

### 3.2 Les choix

| Brique | Choix | Pourquoi | Plan B |
|---|---|---|---|
| Rendu | **Three.js** (WebGPU, repli WebGL2) | Le HD-2D est de la 3D (relief, lumières, flou) avec des sprites 2D. Corpus d'entraînement massif, `AGENTS.md` et `llms.txt` fournis (étude) | Babylon.js ; Godot web déconseillé (WebGL2 seul, fichiers lourds, pas de C# web, étude) |
| Interface | HTML/CSS + React ou Solid | Ce que les agents écrivent le mieux ; tests Playwright avec captures | — |
| Règles | `packages/rules`, TypeScript pur et déterministe | Sert au serveur, à l'aperçu, aux replays, aux bots, à l'équilibrage, au validateur de cases | — |
| Serveur | **SpacetimeDB**, module TS fin | Transactions atomiques (pas de duplication), abonnements filtrés (idéal pour les chunks), minuteurs, correctifs sans déconnexion, skills et MCP Claude Code ; BitCraft et Elegon tournent dessus (étude) | **Colyseus + Postgres** (MIT, +20-30 % de travail serveur, étude) |
| Données | État du jeu dans SpacetimeDB ; journaux exportés en stockage objet, analysés avec DuckDB | Toute l'économie dans une seule base (pas de transaction entre bases, étude) | Postgres au plan B |
| Hébergement | Maincloud au MVP, puis **Hetzner** Europe (AX42 99 €/mois, AX102 259 €) ; Cloudflare pour le CDN | RGPD, faible coût, anti-DDoS de base inclus | Autre loueur européen |
| Steam | Electron | Rendu identique partout | Tauri (WebGPU variable selon l'OS) |

**Avant tout code serveur** : la réponse écrite de Clockwork Labs aux 7 questions de licence de l'étude. En attendant, la logique vit dans `packages/rules` et le module serveur reste un adaptateur : passer à Colyseus coûterait des jours, pas des mois.

### 3.3 Coût mensuel d'hébergement (ESTIMATION)

**Hypothèses** : un joueur actif joue environ 2 h par jour, donc le pic simultané vaut 12 à 20 % des joueurs actifs du jour. Le monde ouvert double le trafic par joueur par rapport à l'étude (environ 1 Ko/s au lieu de 0,5), à cause des passants et des combats visibles. Tarifs : étude (décembre 2026).

| Joueurs actifs/jour | Pic simultané | Maincloud (géré) | Hetzner (auto-hébergé) | Conseil |
|---|---|---|---|---|
| **1 000** | 150-200 | 25-80 $ | 1 AX42 + sauvegardes ≈ 110-130 € | Maincloud : zéro ops |
| **10 000** | 1 500-2 000 | ≈ 500-1 000 $ (le trafic sortant domine) | AX102 + AX42 en réplique, CDN et outils ≈ 400-600 € | Auto-hébergé, si la licence le permet |
| **50 000** | 7 500-10 000 | ≈ 2 000-4 000 $ | 2-3 machines (monde découpé en bases régionales, économie dans une seule) ≈ 800-1 500 € **+ licence Enterprise éventuelle** | À trancher avec Clockwork ; plan B Colyseus testé avant |

- **Presque gratuit** : CDN (Cloudflare R2 ne facture pas le trafic sortant), calcul des combats, chat.
- **Peut coûter** : des PNJ animés **en direct** par un modèle de langage, qui coûteraient plus que tout le reste à grande échelle. Parade : générer dialogues, répliques et argot **hors ligne** avec les agents ; le direct seulement pour quelques PNJ, budget plafonné.
- **Plafonds à mesurer** : le trafic sortant dans les villes (il croît comme le carré du nombre de présents) et la RAM de la base.

### 3.4 Anti-triche et anti-bot

**Anti-triche : le serveur autoritaire règle presque tout.** Pas de téléportation ni d'accélération (la position découle du chemin validé et de l'heure de départ). Pas de triche sur les dégâts (seul le serveur calcule). Pas de carte révélée : on ne reçoit que les chunks voisins, et ressources cachées ou butins ne sont envoyés qu'une fois visibles (les « vues » SpacetimeDB, comme le brouillard de guerre d'Elegon, étude). Limites de fréquence par action. Les anti-triches « noyau » sont **impossibles dans un navigateur** (étude) et inutiles ici.

**Anti-bot : le vrai danger**, aggravé par le monde ouvert (le clic et la récolte se scriptent facilement, le tour par tour est lisible par une machine). La doctrine de l'étude s'applique : télémétrie comportementale, graphe des échanges vers les comptes « mules », bannissements par vagues différées, design anti-farm (rendements décroissants, ressources clés liées au compte, apparitions aléatoires). Deux ajouts :

1. **Les mercenaires sont une « automatisation officielle ».** Un personnage hors ligne qui rapporte un peu en servant de mercenaire retire une raison de faire tourner un bot la nuit. Techniquement simple : le mercenaire n'est pas dans le monde, il est invoqué dans le combat d'un autre et joué par l'IA de `packages/rules`.
2. **Les bots du test de charge entraînent le détecteur** (idée de l'étude).

---

## 4. MVP : ce qui est réaliste, ce qui attend

**Plan par priorités** (ordre de preuve, sans calendrier). On passe à la suite seulement si l'étape est prouvée.

| Priorité | À prouver ou construire | Critère de réussite (ESTIMATION) |
|---|---|---|
| **P0-a** | Licence SpacetimeDB : 7 questions écrites | Réponse archivée ; sinon Maincloud + prototype Colyseus en parallèle |
| **P0-b** | **Rendu HD-2D en streaming** : 1 région, 100 personnages animés, flou et lumière, 3 niveaux de qualité | 60 images/s PC, ≥ 30 sur portable modeste, jouable en < 5 s, < 1 Go |
| **P0-c** | **Combat posé sur le terrain** : découpe de zone, grille, spectateurs ; validateur « toute case jouable » | Aucune transition ; 10 000 combats posés au hasard sans échec |
| **P0-d** | **Test de charge** : 500 puis 2 000 bots, dont 300-500 sur une même place | Latence p95 < 100 ms (95 % des réponses sous ce seuil), trafic par joueur mesuré, RAM stable, aucune duplication |
| **P1** | Tranche verticale : 1 région, 1 ville, 4-6 classes, combats d'équipe, chat global, recherche de groupe, sauvegarde/restauration | Jouable de bout en bout par 50 à 200 testeurs |
| **P2** | Hôtel de vente dans la même base, mercenaires, télémétrie anti-bot | Invariants économiques tenus ; détecteur validé sur les bots |
| **P3** | 3-5 régions sans chargement, portails, montures | Préchargement invisible à vitesse de monture |
| **P4** | Layers activables (colonne déjà en place), placement social | Testés à blanc, activés seulement sur dépassement |
| **Plus tard** | 2e continent (sur seuils), Steam, mobile, donjons en nombre | — |
| **Pas au départ** | Monture volante, monde gigantesque, serveurs multiples « pour faire de la place », anti-triche noyau, PNJ IA en direct à grande échelle | — |

---

## 5. Préférences et chances de succès : le point franc

| Préférence | Effet selon l'étude | Verdict et parade |
|---|---|---|
| Monde ouvert sans chargement | **Positif** : immersion, densité visible, combats des autres visibles | Garder ; monde petit et dense, agrandi par régions |
| Un serveur par continent | **Négatif si appliqué tôt** : fragmentation (Dofus 52 → 12, T&L 107 → 25, New World qui fusionne en série) | Garder comme architecture ; un seul monde Europe au lancement ; seuils chiffrés |
| Layers à la WoW | **Négatif s'ils sont fréquents** (WoW Forever, novembre 2026) | Garder comme soupape ; désactivés par défaut, social commun, groupes jamais séparés |
| HD-2D en navigateur | **Neutre à positif** : style aimé. Risques : performance sur petites machines ; effet « encore un clone d'Octopath » | Garder sous condition du spike P0-b ; identité propre par l'art par le code (palette, lumière) |

---

## Zones d'ombre

- Capacité de SpacetimeDB avec beaucoup d'abonnements par chunk qui changent souvent : aucun chiffre public (à mesurer en P0-d).
- Trafic réel du monde ouvert : l'hypothèse de 1 Ko/s par joueur est à mesurer.
- Prix Enterprise de SpacetimeDB par nœud : inconnu.
- Performance de Three.js WebGPU avec post-traitement HD-2D sur portables modestes : non testée ici (voir le dossier de tests HD-2D de la recherche v2).
- Visibilité des combats dans Wakfu : décrite de mémoire, non revérifiée par écrit.
- Latences Europe–Québec et Europe–Brésil : ordres de grandeur, non mesurés.

## Sources

**Étude interne** : `docs/etude/05-tech-ia/moteur-et-architecture-agents.md`, `05-tech-ia/faisabilite-mmo-solo.md`, `06-complements/capacite-production-agents-et-validation-stack.md`, `00-synthese/SECRETS-DU-SUCCES.md`, `00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md`, `00-synthese/lecons-dofus-wakfu.md`.

**Voix directes des joueurs** :
- YouTube « WoW Forever Feels DEAD — But the Servers Aren't » (0oWP502vQPc, 09/11/2026), commentaires.
- YouTube « WoW Forever Layering Explained: Why Your World Feels Empty » (UX5GmEsxT3E, novembre 2026), transcript (reprend le podcast technique et le forum de Blizzard).
- Forum Blizzard : https://us.forums.blizzard.com/en/wow/t/layer-switching-is-the-problem-not-layering-itself/286941/20

**Faits** :
- https://kami-labs.fr/wow-forever/wow-forever-layering-correctifs/
- https://pcgamer.com/the-server-tech-that-saved-wow-10-years-ago-is-causing-problems-for-classics-season-of-discovery-dev-reveals-a-layer-is-actually-just-sharding-with-a-lot-of-sticky-tape
- https://ffxiv.consolegameswiki.com/wiki/Data_Center
- https://wiki.guildwars2.com/wiki/Megaserver ; https://en.uesp.net/wiki/Online:Megaservers
- https://www.wepc.com/gaming/new-world/new-world-server-cap-not-increasing/ ; https://www.newworld.com/pl-pl/news/articles/upcoming-world-merges-2025
- https://www.mmobomb.com/news/find-your-new-home-throne-liberty-releases-server-merger-list-resulting-only-25-global-servers-remaining ; https://massivelyop.com/2026/02/23/throne-and-liberty-confirms-plans-to-merge-all-na-and-sa-regions-into-one-on-march-12/
- https://web.dev/blog/webgpu-supported-major-browsers
- https://github.com/xikhar/pixelcore
