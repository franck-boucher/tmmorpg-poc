# Combat tactique EN MULTIJOUEUR : PvP, timers, attente des tours, équilibrage de classes, cas non étudiés (Atlas Reactor, Frozen Synapse, Duelyst, Kolizéum…)

> **Périmètre** : les problèmes qui n'existent pas dans un tactique solo et qui apparaissent dès qu'on met plusieurs humains sur la même grille : attente des tours, timers, AFK et déconnexions, taille de groupe, durée des combats, PvP classé, méta de classes, méthodes d'équilibrage, IA ennemie lisible en groupe. Cas étudiés : **Atlas Reactor** (2016-2019), **Frozen Synapse** (2011), **Duelyst** (2016-2020), **Hero Academy** (2012-2019), **Words With Friends** (asynchrone), **Marvel Snap**, **Legends of Runeterra**, **Teamfight Tactics / Hearthstone Battlegrounds** (planification parallèle), **Pokémon Showdown / Smogon** (équilibrage par usage), **sondages OSRS**, **Gloomhaven**, **Kolizéum Dofus**, **PvP Wakfu**, plus des données récentes (Mewgenics, FFT Ivalice Chronicles, HoMM Olden Era).
> **Période couverte** : 2003-2026.
> **Méthode et limite majeure** : le quota de recherche web du workflow (200 requêtes partagées entre agents) était **déjà épuisé au moment de cette étude**. Aucune requête WebSearch n'a abouti. Le dossier repose donc sur **(1)** la lecture directe d'une quarantaine de pages primaires (pages et avis Steam, fils de discussion Steam, Wikipédia pour les faits, devblogs Ankama archivés sur JeuxOnLine, wiki OSRS) et **(2)** le croisement avec le corpus déjà produit dans `docs/etude/` (dossiers Ankama, tactiques, YouTube), cité par chemin. Les forums officiels Ankama et jeuxvideo.com ont renvoyé 403 ; les wikis Fandom renvoient 402 ; SteamCharts renvoie 500. Reddit et ResetEra ne sont pas utilisés. Les médias de review ne servent qu'aux faits.
> **Légende** : [FAIT] vérifiable ; [MAJ] opinion majoritaire dans les sources lues ; [MIN] opinion minoritaire ; [ANALYSE] notre déduction ; [NV] non vérifié.
> **Date** : 4 décembre 2026.

---

## TL;DR

- **Le temps mort est le problème n°1 du tactique multijoueur, et il est structurel chez Ankama.** Selon une vidéaste (Isedith, qui relaie des retours de la bêta Wakfu de 2011), dans un groupe de 6, un joueur ne jouait qu'**une fois toutes les 2 à 3 minutes** (`07-youtube/wakfu-waven-ankama.md`, [14:10](https://www.youtube.com/watch?v=D0ok8be_E5o&t=850s)). C'est un témoignage relayé, pas une mesure. Sur Steam, un vétéran de Wakfu (1 485 h) décrit l'accès aux boss de donjon en « 2-3 fights that all take 5-10 minutes each ». Notre analyse : c'est la cause profonde du **multicompte**, puisque jouer seul ses 6 personnages, c'est ne jamais attendre. [TÉMOIGNAGE + MAJ + ANALYSE]
- **Atlas Reactor (Trion, 2016-2019) a résolu le temps mort** : 4v4, **20 s de décision simultanée** pour tous, puis une résolution en 4 phases fixes (Prep, Dash, Blast, Move), zéro hasard, victoire à 5 kills ou après 20 tours. La « réserve de temps » souvent évoquée n'apparaît pas dans la source lue [NV]. Avis : Metacritic 81 (12 critiques), Steam **84 % positifs sur 3 021 avis en anglais**. Le jeu a pourtant fermé le **28 juin 2019**. [FAIT]
- **Pourquoi Atlas Reactor est mort malgré un bon design** [ANALYSE étayée] : un seul mode PvP compétitif et aucun PvE, une monétisation F2P perçue comme hostile (personnages verrouillés, loot boxes, réputation « P2W » de Trion : l'avis le plus utile du jeu, 2 741 votes, attaque l'éditeur, pas le jeu), puis l'effondrement de l'éditeur (Trion racheté par Gamigo en octobre 2018). Six ans plus tard, les fils « I miss it » (170 réponses) et « Would you PAY for it again » (106) sont toujours actifs, et un serveur de fans existe (EvoS). Il reste donc une **demande orpheline**.
- **Le PvP tactique pur ne tient pas seul** : Atlas Reactor (fermé 2019), Hero Academy 1 et 2 (fermés le 8 avril 2019, le 2 « à perte »), Duelyst (fermé le 27 février 2020 pour « déclin du nombre de joueurs »), Dofus Arena (fermé sans préavis en 2014), Legends of Runeterra (équipe réduite en janvier 2024, **pivot du PvP vers le PvE**), Temtem Showdown (186 puis 14 joueurs). [FAIT] **Nuance après vérification** : cette liste est biaisée, car elle ne retient que des échecs. Des jeux PvP purs au tour par tour réussissent (Hearthstone, Marvel Snap, Yu-Gi-Oh! Master Duel, avec plus de 10 M de téléchargements en moins de 3 semaines). Ils ont en commun une IP forte, un gros éditeur et des parties courtes. Sans ces atouts, ce qui est notre cas, le PvP doit être **un mode** branché sur un jeu PvE/social, et non le pilier unique. [FAIT + ANALYSE]
- **La planification simultanée est devenue la norme des jeux multijoueur stratégiques à succès** : Marvel Snap (révélation simultanée, 6 manches, quelques minutes, plus de 200 M$ de revenus et 22 M de téléchargements cumulés à 2024), TFT (33 M de joueurs mensuels en septembre 2019), Battlegrounds, Gloomhaven (choix des cartes simultané). Aucun de ces jeux ne fait attendre un humain pendant qu'un autre réfléchit. **Contre-exemple** : en **1v1**, l'alternance avec timer marche toujours (Hearthstone, Master Duel). L'attente devient rédhibitoire surtout **à partir de 3 humains ou plus** sur la même grille. [FAIT + ANALYSE]
- **Le Kolizéum (Dofus 2.4, octobre 2011) était bien pensé sur le papier** : 3v3 seulement « pour garder des combats courts » (**objectif < 30 min en moyenne**), 1v1 exclu car il présente « trop de défauts », cote de type TrueSkill (μ − 3σ), file d'attente lancée depuis n'importe où, récompense quotidienne indexée sur la **meilleure cote** et non sur le nombre de victoires. Il a été plombé par l'absence d'inter-serveur, le multicompte et les « mafias » qui s'arrangent pour farmer les galets. Les joueurs le jugent « élitiste ». [FAIT + MAJ]
- **Le PvP Wakfu est l'anti-modèle** : trois refontes (2012 : PV ×3 et tours alternés par équipe ; 2014 : gardes et hors-la-loi ; 2018 : retrait du clan Riktus). Sur Steam (avis de 2016-2017, donc antérieurs au retrait de 2018) : « PVP is, oftentimes, hugely unbalanced », « Don't play this game for pvp », « There's no level match ». Ces avis visent surtout l'**écart de niveau** en PvP ouvert (ganking), pas l'équilibre entre classes. La « loterie de la classe » vient d'un autre corpus (JOL). [FAIT + MAJ]
- **On peut équilibrer sans grand studio** : Smogon/Showdown classe les Pokémon **par usage mesuré** (seuil de 4,52 %, révision mensuelle) ; OSRS fait voter les changements de contenu (**70 %** de oui requis depuis octobre 2022, avec plus de 190 000 votants au maximum) ; des IA amateurs atteignent le top 5 % du ladder Showdown. Pour un dev solo avec agents, la **simulation headless massive** d'un moteur déterministe est l'outil d'équilibrage le moins cher qui soit. [FAIT + ANALYSE]
- **Identité de classe plutôt qu'homogénéisation** : les plaintes contre FFXIV Dawntrail (jobs uniformisés autour de la fenêtre de 2 minutes), contre Dofus (variantes de sorts qui uniformisent, nerfs « à la hache ») et contre Wakfu (refontes en série) convergent. Pour Wakfu, la bonne idée reconnue est d'avoir **moins de sorts** (« énormément moins de sorts », donc moins de spam et plus de tactique). [MAJ]
- **Notre recommandation** (détail dans la grille finale) : **phase d'équipe à planification simultanée** (tous les alliés jouent en même temps leur tour, avec aperçu partagé des intentions), timer court plus réserve, **4 joueurs maximum par camp**, combats de farm de 2 à 4 min et boss de 10 à 15 min, **IA qui reprend instantanément un joueur déconnecté ou AFK**, PvP **opt-in** en arène normalisée et en saisons, plus un PvP **asynchrone** (défense de havre, fantômes) pour la population faible du lancement.

---

## Chronologie & chiffres clés

| Date | Événement | Chiffre clé | Statut | Source |
|---|---|---|---|---|
| Oct. 2003 | Bêta de Dofus, jeu PvP-only à l'origine (XP contre joueurs) | — | FAIT | `01-ankama/dofus-1-genese-2004-2009.md` (Wikipedia FR) |
| 2006 → 14/10/2014 | Dofus Arena : PvP tactique par équipe, ELO, sans XP, fermé sans préavis | 12 classes, budget de 6 000 kamas | FAIT | `01-ankama/ankama-ecosysteme-waven-flops.md` |
| 26/05/2011 | Frozen Synapse (Mode 7) : planification illimitée, résolution simultanée de 5 s | Steam 89 % de 1 109 avis ; Humble Bundle > 1 M$ et 230 000 téléchargements | FAIT | [Steam](https://store.steampowered.com/app/98200/Frozen_Synapse/), [Wikipedia](https://en.wikipedia.org/wiki/Frozen_Synapse) |
| 29/08/2011 | Devblog Kolizéum : 3v3, < 30 min visé, TrueSkill-like, 1v1 refusé | 981 réactions JOL | FAIT | [JOL](https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum) |
| 18/10/2011 | Kolizéum en jeu (Dofus 2.4) | niveau 20+ et abonnement (selon Wikipedia FR) | FAIT | [Wikipedia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| Oct. 2011 | Pokémon Showdown (Zarel), adopté par Smogon en juillet 2012 | tiers révisés mensuellement, seuil d'usage de 4,52 % | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Showdown) |
| 11/01/2012 | Hero Academy (Robot Ent.) : tactique asynchrone, 5 actions par tour, cross-plateforme | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Hero_Academy) |
| 07/2012 | Wakfu : 1re refonte PvP, PV ×3 en PvP, tours alternés par équipe selon l'initiative moyenne | — | FAIT | [JOL](https://wakfu.jeuxonline.info/actualite/36429/devblog-refonte-pvp) |
| 03/2013 | OSRS : premier sondage (101 407 votes) | — | FAIT | [OSRS Wiki](https://oldschool.runescape.wiki/w/Polls) |
| 09/09/2014 | Wakfu : 2e refonte PvP (gardes, hors-la-loi, nation obligatoire) | — | FAIT | `01-ankama/wakfu-2012-2018.md` |
| 27/04/2016 | Duelyst (Counterplay) : tactique CCG sur grille 9×5, parties d'environ 10 min | Kickstarter 137 707 $ | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Duelyst) |
| 04/10/2016 | Atlas Reactor (Trion) : 4v4, 20 s de décision simultanée, 4 phases de résolution | Metacritic 81 ; Steam 84 % de 3 021 | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Atlas_Reactor), [Steam](https://store.steampowered.com/app/402570/) |
| 17/01/2017 | Atlas Reactor passe en free-to-play (saison 2) | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Atlas_Reactor) |
| 2018 | Dofus : tournois KTA, en 3v3, sur serveurs Tournoi (toutes classes niveau 200) | — | FAIT | [Wikipedia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 22/10/2018 | Trion racheté par Gamigo, licenciements | — | FAIT | [Wikipedia Trion](https://en.wikipedia.org/wiki/Trion_Worlds) |
| 2018 | Wakfu : retrait du clan Riktus (PvP 2014) | — | FAIT | `01-ankama/wakfu-2012-2018.md` |
| 08/04/2019 | Fermeture de Hero Academy 1 et 2 (le 2 « à perte depuis plusieurs mois ») | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Hero_Academy) |
| 28/06/2019 | Fermeture d'Atlas Reactor | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Atlas_Reactor) |
| Sept. 2019 | TFT : plus de 33 M de joueurs mensuels | 1,72 Md d'heures cumulées | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Teamfight_Tactics) |
| Nov. 2019 | Hearthstone Battlegrounds (8 joueurs, combat automatique) | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone_Battlegrounds) |
| 27/02/2020 | Fermeture de Duelyst (« déclin du nombre de joueurs ») ; code en CC0 en janvier 2023 | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Duelyst) |
| 27/10/2022 | OSRS : seuil de passage abaissé à 70 % (contre 75 % implicite avant) | record : 191 172 votes (« New Skill », déc. 2022) | FAIT | [OSRS Wiki](https://oldschool.runescape.wiki/w/Polls) |
| 2022-2024 | Marvel Snap : révélation simultanée, 6 manches | > 200 M$ et 22 M de téléchargements cumulés à 2024 ; TGA 2022 meilleur jeu mobile | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Marvel_Snap) |
| 19/01/2022 | Yu-Gi-Oh! Master Duel : PvP 1v1 au tour alterné (contre-exemple ajouté à la vérification) | > 10 M de téléchargements au 06/02/2022 ; 262 333 joueurs simultanés sur Steam la 1re semaine | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Yu-Gi-Oh!_Master_Duel) |
| Janv. 2024 | Legends of Runeterra : 530 licenciements chez Riot, recentrage de LoR sur le PvE (Path of Champions) | — | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Legends_of_Runeterra) |
| 30/09/2025 | FFT: The Ivalice Chronicles (solo) | OpenCritic 92 % ; TGA 2025 Best Sim/Strategy Game | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Final_Fantasy_Tactics:_The_Ivalice_Chronicles) |
| 10/02/2026 | Mewgenics (solo, tactique roguelite + élevage) | > 1 M de ventes la 1re semaine ; Metacritic 88 | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Mewgenics) |
| 30/04/2026 | HoMM Olden Era en accès anticipé (mode Arena = duel rapide de héros) | > 500 000 ventes en 72 h ; pic ~50 000 joueurs | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic:_Olden_Era) |
| 2024-2026 | Atlas Reactor : fils nostalgiques actifs, serveur privé annoncé le 18/10/2024 | « I miss it » : 170 réponses ; « 2026 year of riots » : 52 | FAIT | [Steam discussions](https://steamcommunity.com/app/402570/discussions/) |

---

## Analyse détaillée

### 1. Atlas Reactor (Trion Worlds, 2016-2019) : le meilleur tactique PvP multijoueur, mort quand même

**Contexte & chiffres [FAIT].** Atlas Reactor sort sur PC le 4 octobre 2016, d'abord en modèle « essai jusqu'à l'achat » : une rotation gratuite de personnages (*freelancers*) chaque semaine, et l'achat débloque tous les personnages ainsi que la file classée. Il passe en free-to-play complet le 17 janvier 2017 (saison 2). Le format est le **4v4**. Chaque tour comporte une **phase de décision de 20 secondes** pendant laquelle les 8 joueurs choisissent leurs actions **en même temps**, puis une **résolution en 4 phases fixes** : *Prep* (pièges, boucliers, buffs), *Dash* (esquives et charges), *Blast* (tirs, puis repoussements), *Move* (déplacements, plus longs pour qui n'a pas agi). Victoire au premier à 5 kills, ou au plus de kills après 20 tours (avec mort subite). Réapparition illimitée. Inspirations revendiquées : XCOM, League of Legends, Warhammer 40k. Prototype Unity jouable en deux jours. Metacritic 81 (12 critiques), prix « Best PvP » de MMOGames à la PAX West 2016. Premier jeu intégré à Discord. Trion est racheté par Gamigo le 22 octobre 2018, avec licenciements massifs, et le jeu ferme le **28 juin 2019** ([Wikipedia AR](https://en.wikipedia.org/wiki/Atlas_Reactor), [Wikipedia Trion](https://en.wikipedia.org/wiki/Trion_Worlds)). Steam : **84 % positifs sur 3 021 avis** (anglais), page retirée de la vente ([Steam](https://store.steampowered.com/app/402570/)). Courbe SteamCharts : page inaccessible (erreur 500) [NV].

**Pourquoi le design a marché [MAJ, avis Steam].**
- **Simultanéité + phases déterministes = zéro temps mort et zéro hasard.** Un joueur de 1 744 h résume : « Easy to understand, hard to master » et « No RNG whatsoever, none ». Un autre (1 225 h) parle de « fast chess on drugs » ([avis Steam](https://steamcommunity.com/app/402570/reviews/?browsefilter=toprated&l=english)). Les 20 s forcent le rythme sans tuer la réflexion. Une réserve de temps (*time bank*) est souvent citée de mémoire, mais elle n'est pas confirmée par la source lue [NV].
- **Lecture de l'adversaire plutôt qu'exécution.** L'ordre des phases (les dashs passent avant les tirs) crée un jeu de prédiction : on esquive là où l'ennemi va tirer. C'est la « double aveugle » de Frozen Synapse rendue lisible par des phases.
- **Un modèle jugé honnête par les fidèles** : « Not pay-to-win in the slightest » (1 744 h), « doesn't get bogged down by its f2p model » (30 h).

**Pourquoi le jeu est mort [ANALYSE étayée, la cause officielle n'est pas publique].**
1. **Un éditeur toxique pour l'image.** L'avis le plus utile de la page (2 741 votes, 1,6 h de jeu) ne critique pas le jeu mais l'historique de Trion : « It's P2W plain and simple » ([avis négatifs](https://steamcommunity.com/app/402570/negativereviews/?browsefilter=toprated&l=english)). La première impression du store était donc un procès d'intention.
2. **Monétisation et accès aux personnages.** Les plaintes [MAJ des avis négatifs] portent sur l'impossibilité de gagner son personnage préféré en jouant (« no way for free players too get a free lancer they like »), sur des déblocages qui prennent « AGES », sur des prix jugés « ridiculous » et sur des loot boxes. Pour un jeu où le choix du personnage est l'identité du joueur, verrouiller ce choix revient à verrouiller le jeu.
3. **Un seul mode, aucun PvE, aucune boucle de progression.** « Limited amount of characters and only one gamemode » (22 h). [MIN] Un joueur de 2 h trouve même qu'il y a « little fun in the core combat itself » avec peu de compétences actives.
4. **Timer vécu comme anti-stratégique par une minorité** : les tours chronométrés favoriseraient la « quick thinking instead of any form of careful strategy » (9,8 h). [MIN]
5. **Instabilité réseau** : déconnexions « Literally game breaking » (33 h). [MIN]
6. **L'effondrement de l'éditeur.** Après le rachat par Gamigo, plus personne ne développe le jeu. Selon un fil Steam, Gamigo aurait répondu « we are not interested in selling » à des fans qui voulaient racheter l'IP (relais d'un joueur, 15/02/2020) [NV] ([fil](https://steamcommunity.com/app/402570/discussions/0/1744518767210406714/)).

**Ce qui reste en 2026 [FAIT].** Les fils « I miss it » (170 réponses), « Atlas Reactor, is it back? » (145) et « Would you PAY for it again » (106) continuent d'être alimentés. Une partie des joueurs se dit prête à payer un modèle *buy-to-play* (« I can't stand subscriptions. But I'll definitely pay », Cyotey). Un serveur de fans, **EvoS**, existe depuis 2020 (environ 300 personnes sur le Discord à l'époque, selon un joueur [NV]) et un serveur privé est annoncé jouable le 18/10/2024. Un traducteur bénévole d'EvoS juge que « it's not the same ». Dans « How come there is no similar game? », un joueur rappelle que Blizzard a mis Heroes of the Storm en « maintenance mode » au lieu de le fermer ([fil](https://steamcommunity.com/app/402570/discussions/0/807973228118089222/)). Un spin-off solo, *Atlas Rogues*, est cité par les joueurs (non vérifié ici).

| Pilier | Note /10 | Vers le haut | Vers le bas |
|---|---|---|---|
| Direction artistique & graphismes | 7 | Lisibilité, silhouettes fortes de héros | Style « hero shooter » générique |
| Level design & monde | 5 | Arènes compactes, couverture | Pas de monde, quelques cartes |
| Conception / game design global | 7 | Formule claire, inspirée du MOBA | Un seul mode, pas de méta-progression |
| Mécaniques cœur | **10** | Simultané à phases, zéro hasard, prédiction | Courbe d'apprentissage brutale |
| Équilibrage | 7 | Saisons, aucune puissance payante | — (pas de données) |
| Contenu | 4 | Saisons narratives | Peu de personnages gratuits, un mode |
| Progression & rétention | 4 | Niveaux de saison | Rien hors du ladder |
| Histoire & narration | 4 | Saisons scénarisées | Accessoire |
| Univers & identité | 5 | Ton pop | IP sans ancrage |
| Technique | 6 | Client léger (Unity) | Déconnexions signalées |
| Audio | 6 | — | Pas de données |
| Économie & monétisation | 3 | Pas de P2W selon les fidèles | Personnages verrouillés, loot boxes, image de Trion |
| Social | 6 | 4v4, Discord intégré | Communauté jugée méfiante par certains |
| Gestion live & communication | 3 | CM présent sur Steam | Éditeur absorbé, fermeture |
| Onboarding | 4 | Règles simples | Une défaite contre des vétérans dès le départ |
| Business, timing & marketing | 2 | Prix et presse | Éditeur fragile, marché MOBA saturé, pas de PvE |

### 2. Frozen Synapse 1 & 2 (Mode 7) : la résolution simultanée « à l'aveugle »

**Contexte [FAIT].** Sortie le 26 mai 2011. Chaque tour, le joueur a un **temps de planification illimité**. Il pose des points de passage, une orientation, une posture et un comportement par défaut pour chaque soldat. Les deux plans sont ensuite **résolus simultanément sur environ 5 secondes**. On peut **prévisualiser** le tour en supposant que l'ennemi garde sa stratégie. Le combat est déterministe. En mode « Dark », les ennemis hors de vue sont cachés. Le multijoueur passe par un serveur commun qui enregistre les parties, **en 1v1 uniquement** (FFA et 2v2 prévus, jamais faits ; la page Steam annonce « cinq modes multijoueur », qui sont des variantes d'objectif et non des formats à plus de 2 joueurs, et Wikipedia se contredit sur ce point) et en **asynchrone**, avec notifications de tour Steam. Le Humble Frozen Synapse Bundle (2011) a rapporté plus d'1 M$ pour plus de 230 000 téléchargements. Metacritic 85, prix du public à l'IGF 2012 ([Wikipedia](https://en.wikipedia.org/wiki/Frozen_Synapse)). Steam : 89 % positifs sur 1 109 ([Steam](https://store.steampowered.com/app/98200/Frozen_Synapse/)). Frozen Synapse 2 (2018) ajoute une couche stratégique ; sa page Steam était inaccessible (429), réception non vérifiée [NV].

**Voix des joueurs (Steam) [MAJ].** La planification est le cœur du plaisir : « you'll want to take your time in the planning phase » (11 h). L'asynchrone est salué : « you can just leave your turn and play another match » (265 h). La profondeur ne demande pas « years of training » contrairement aux échecs (273 h). **[MIN] Revers de l'asynchrone** : « the multiplayer gives opponents a week to post their turn! » (2,8 h), et trop d'options par unité réduisent la stratégie à de la micro-gestion (même joueur) ([avis](https://steamcommunity.com/app/98200/reviews/?browsefilter=toprated&l=english)).

**Leçon [ANALYSE].** La résolution simultanée supprime l'attente, mais **sans limite de temps** elle la déplace vers l'adversaire lent. Atlas Reactor a corrigé ce défaut avec un timer court et des phases. Frozen Synapse montre aussi la valeur de l'**aperçu prédictif** (« si l'ennemi fait X, voilà ce qui arrive »), qui transforme la paralysie d'analyse en exploration. C'est une piste pour la coordination de groupe.

### 3. Duelyst (2016-2020) et Hero Academy (2012-2019) : le PvP tactique « de poche »

**Duelyst [FAIT].** Tactique CCG sur une grille de 5×9, 6 factions, ladder saisonnier, draft, puzzles. Parties d'environ **10 minutes**. Kickstarter de 137 707 $ (2014). Passage au F2P en 2015 alors qu'il était prévu payant. Bandai Namco devient éditeur en juillet 2017. Serveurs fermés le 27 février 2020 pour « déclin du nombre de joueurs ». Le code et les assets sont publiés en **CC0** en janvier 2023 ([Wikipedia](https://en.wikipedia.org/wiki/Duelyst)). Avis joueurs non relus (page non consultée) [NV].

**Hero Academy [FAIT].** Robot Entertainment (anciens d'Ensemble). Tactique 1v1, **5 actions par tour**, cross-plateforme iOS/PC/Mac/Android, très joué en Chine malgré l'absence de traduction. Hero Academy 2 lancé en janvier 2018. Les deux jeux ferment le 8 avril 2019, le second ayant tourné « à perte » pendant plusieurs mois ([Wikipedia](https://en.wikipedia.org/wiki/Hero_Academy)).

**Words With Friends [FAIT]** : jusqu'à **40 parties simultanées** avec notifications push ; jeu mobile le plus populaire des États-Unis en mai 2017 ([Wikipedia](https://en.wikipedia.org/wiki/Words_with_Friends)). L'asynchrone transforme l'attente en **multiplexage** : on ne patiente pas, on joue ailleurs.

**Leçon [ANALYSE].** Les formats courts (5 actions, 10 minutes, 1v1) sont viables mais fragiles s'ils ne vivent que du PvP. Ils meurent dès que la population baisse sous le seuil d'un matchmaking correct. L'asynchrone est **le seul format PvP qui survit à une petite population**, ce qui en fait l'outil idéal pour le lancement d'un MMO indé.

### 4. Marvel Snap, Legends of Runeterra, TFT, Battlegrounds, Gloomhaven : comment le multijoueur stratégique moderne supprime l'attente

- **Marvel Snap [FAIT]** : deck de 12 cartes ; les deux joueurs posent **face cachée en même temps**, révélation en fin de manche, **6 manches**, parties de quelques minutes (« six minutes or less » selon The Verge, cité par Wikipedia). Plus de 200 M$ de revenus et 22 M de téléchargements en 2024, prix du meilleur jeu mobile aux TGA 2022 ([Wikipedia](https://en.wikipedia.org/wiki/Marvel_Snap)).
- **Legends of Runeterra [FAIT]** : tours alternés, mais avec des **vitesses de sorts** (Burst, Fast, Slow, Focus) qui permettent de **réagir pendant l'action adverse** et de se passer la priorité. Malgré ce design salué, le jeu sous-performe. En janvier 2024, son équipe est réduite et recentrée sur le mode PvE *Path of Champions* ([Wikipedia](https://en.wikipedia.org/wiki/Legends_of_Runeterra)). Même avec Riot derrière, le PvP tactique pur ne suffit pas.
- **TFT / Battlegrounds [FAIT]** : 8 joueurs, placement entre les rounds, **combat automatique**. TFT avait plus de 33 M de joueurs mensuels en septembre 2019. Les « sets » tournent et une rotation partielle à mi-set (tous les 3 mois) retire les traits problématiques ([Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics), [Wikipedia HS](https://en.wikipedia.org/wiki/Hearthstone_Battlegrounds)). Que les 8 joueurs planifient en parallèle relève de la connaissance commune du genre ; les articles ne le formulent pas [NV formel].
- **Gloomhaven [FAIT]** : à chaque tour, **tous les joueurs choisissent leurs deux cartes simultanément** (haut de l'une, bas de l'autre). Le hasard passe par un paquet de modificateurs plutôt que par des dés ([Wikipedia](https://en.wikipedia.org/wiki/Gloomhaven)). C'est le modèle coopératif PvE le plus proche de ce qu'il nous faut : décision simultanée, puis exécution ordonnée par l'initiative.

**Pattern [ANALYSE].** Entre 2016 et 2026, les jeux stratégiques multijoueurs à succès ont tous un **temps de décision parallèle** (Snap, TFT, BG, Gloomhaven, Atlas Reactor), ou bien une **interaction pendant le tour adverse** (LoR), ou bien de l'**asynchrone** (WWF, Hero Academy, autobattlers fantômes ; voir `02-succes/strategie-cartes-autobattler.md`). Le modèle « chacun son tour, les autres regardent » de Dofus et Wakfu est un **héritage de 2004** qu'aucun succès récent n'a repris **en groupe de 3 humains ou plus**. **Correction après vérification** : en 1v1, l'alternance avec timer reste un modèle à succès (Hearthstone : plus de 100 M de joueurs en novembre 2018, [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) ; Yu-Gi-Oh! Master Duel : plus de 10 M de téléchargements en 18 jours, [Wikipedia](https://en.wikipedia.org/wiki/Yu-Gi-Oh!_Master_Duel)). Le pattern « tous ont un temps de décision parallèle » est donc **faux tel quel**. Il ne tient que pour le multijoueur à plus de 2 humains.

### 5. Pokémon Showdown / Smogon / VGC : équilibrer par la communauté et par la donnée

**Faits [Wikipedia](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Showdown).** Simulateur lancé en octobre 2011 (JavaScript/Node.js), adopté par Smogon en juillet 2012. Les tiers (Ubers, OU, UU, RU, NU, PU) sont **déterminés par l'usage** : en 9e génération, un Pokémon doit atteindre **4,52 % d'usage** pour rester dans son tier (l'idée étant qu'on a au moins 50 % de chances de le croiser sur une journée de 15 à 20 parties), sinon il descend. **Les tiers bougent chaque mois.** Le tier Ubers sert de **liste de bannissement** pour ce qui est trop fort en OU. Au-dessus de 1 400 Elo, 24 h d'inactivité font baisser le classement. Des IA amateurs ont atteint le **top 5 %** du ladder (« Future Sight AI », 2021) et 1 693 Elo en Random Battle de 4e génération (projet MIT, 2024).

**Ce qu'on en retient [ANALYSE].**
- **On n'équilibre pas tout ; on segmente.** Au lieu de nerfer sans fin, on **crée des ligues** où chaque option est viable. Pour un tactical MMO : des **ligues PvP par règles** (stats normalisées, budget de puissance, classes interdites par saison), plutôt que des nerfs globaux qui détruisent le PvE.
- **La règle est publique et mécanique** (seuil chiffré, cadence mensuelle). La communauté conteste le seuil, pas l'arbitraire d'un game designer. C'est l'inverse de la « loterie » Wakfu.
- **La procédure suspect test / vote de conseil** est connue de la communauté Smogon, mais elle n'a pas pu être vérifiée dans cette passe (page des tiers non chargée) [NV].
- **VGC (officiel)** : règles de timer et format 2v2 en double non vérifiés dans cette passe [NV].

### 6. Sondages OSRS : la co-propriété des changements

**Faits [OSRS Wiki](https://oldschool.runescape.wiki/w/Polls).** Toute question à option « Oui » exige une **super-majorité de 70 %** (depuis le 27 octobre 2022 ; 75 % auparavant, déduit de la page). Votants : niveau total de 300 et au moins 25 h de jeu. Une **charte** (octobre 2022) précise ce qui doit être soumis au vote (nouveaux concepts, récompenses impactantes, changements significatifs) et ce qui ne l'est pas (bugs, confort, événements, graphismes). Depuis 2025, trois types de sondages : *lock-in* (engage la sortie), *greenlight* (valide un concept), *opinion survey*. Le premier sondage (mars 2013) a recueilli 101 407 votes, le record est de 191 172 (« New Skill », décembre 2022). Les résultats sont masqués jusqu'à la clôture depuis avril 2019. Il y a des échecs serrés : 68,28 % (mars 2026), 69,77 % (mars 2023), 65,59 % (novembre 2024).

**Leçon [ANALYSE].** On ne soumet pas l'équilibrage chiffré au vote (la foule vote pour sa classe). En revanche, on peut faire voter **la direction** : « faut-il que la classe X garde son rôle de placeur ? », ou « faut-il une saison PvP sans soins ? ». C'est la réponse au reproche Wakfu des refontes « imposées » : la refonte devient un **greenlight** voté.

### 7. Le PvP Ankama : Kolizéum, KTA, Goultarminator, PvP Wakfu

**Kolizéum (Dofus) [FAIT].** D'après le devblog du 29/08/2011 ([JOL](https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum)) :
- **3v3 seulement**, pour ne pas fragmenter la population PvP et **garder des combats courts, « sous 30 minutes en moyenne »**. Le 1v1 est exclu parce qu'il présente « trop de défauts » : intérêt tactique limité, pauvre socialement, « impossibles à équilibrer correctement » selon le devblog. Les traques 1v1 sont supprimées.
- File solo ou groupe de 2-3 ; **pas de choix de l'adversaire** (pour éviter les combats arrangés) ; objectif de **50 % de chances de victoire** pour chaque équipe.
- Cote **μ − 3σ**. Le devblog explique qu'ELO ne gère ni les équipes ni l'incertitude, que Glicko gère l'incertitude mais pas les équipes, et que leur système se rapproche « beaucoup plus » de TrueSkill (paraphrase vérifiée).
- **Inscription depuis n'importe où, on continue à jouer pendant l'attente**, puis confirmation de tous avant le lancement. Les développeurs admettent que l'attente peut être longue sans adversaires.
- Récompenses : XP (inférieure au PvM), quelques kamas et un Kolizéton par jour, **indexé sur la meilleure cote de la veille et non sur le nombre de victoires**, « pour récompenser les joueurs qui ont peu de temps ». Les récompenses alimentent l'artisanat.
- Plus tard [FAIT, Wikipedia FR] : un 1v1 est ajouté (contrairement au principe de 2011), puis six ligues (Bronze à Légende) en 2.48. Depuis 2018, les **tournois KTA** se jouent en 3v3 sur des **serveurs Tournoi où toutes les classes sont niveau 200**, donc avec une puissance normalisée ([Wikipedia FR](https://fr.wikipedia.org/wiki/Dofus)).

**Pourquoi il est jugé élitiste ou délaissé [MAJ, corpus YouTube et JOL].**
- **Pas d'inter-serveur au départ** et populations par serveur trop faibles, donc de longues files (`01-ankama/dofus-2-fracture-2009-2015.md`).
- **Le multicompte fausse le 3v3** : une personne pilote une équipe coordonnée parfaite face à trois inconnus.
- **« Mafia Kolizéum »** : des joueurs se laissent gagner à tour de rôle pour générer des galets, ce qui crée un faux PvP (`07-youtube/dofus.md`, vidéo awe0EJyUkgM à 19:12).
- **« PvP trop élitiste »** pour attirer de nouveaux joueurs (vidéo BYTlHqGHDgA à 22:11). Les galets et le Kolizéum sont « réservés aux PvPistes » (commentaires HUZ, Fekah).
- **Écart d'équipement** : le PvP de Dofus dépend du stuff, donc de centaines d'heures de PvM et de forgemagie. Le nouveau venu n'a aucune chance.
- **Équilibrage piloté par le PvP qui casse le PvM** : des nerfs « à la hache » détruisent des mois d'investissement (`07-youtube/dofus.md`).

**Goultarminator [NV].** Tournoi inter-serveurs historique de Dofus. Les pages consultées (Wikipedia FR et EN) n'en parlent pas, et les wikis de fans étaient inaccessibles. Éditions, formats, audiences et devenir après 2020 ne sont **pas vérifiés**. La seule source vérifiée sur l'e-sport Dofus est KTA (depuis 2018, 3v3).

**PvP Wakfu [FAIT + MAJ].**
- Juillet 2012 : **tours alternés par équipe** selon l'initiative moyenne (en PvP comme en PvM) et **PV ×3 en PvP**, « afin de rendre ces derniers plus longs et plus tactiques » ([JOL](https://wakfu.jeuxonline.info/actualite/36429/devblog-refonte-pvp)). [ANALYSE] Tripler les PV allonge les combats, et donc l'attente, précisément le défaut à corriger.
- 2014 : PvP de gardes et hors-la-loi lié à la politique, nation obligatoire, PvP activé pour 4 h minimum. Retiré (Riktus) en 2018 (`01-ankama/wakfu-2012-2018.md`).
- Voix Steam ([avis négatifs EN](https://steamcommunity.com/app/215080/negativereviews/?browsefilter=toprated&l=english), avis de 2016-2017 qui visent le PvP ouvert d'avant 2018 et surtout le **déséquilibre de niveau**, c'est-à-dire des personnages haut niveau qui attaquent des bas niveaux) : « PVP is, oftentimes, hugely unbalanced » (1 564 h, avril 2016) ; « Don't play this game for pvp » et « There's no level match » (1 485 h) ; « ALL teams need a Feca » (1 485 h) ; des donjons qui favorisent les classes à distance (5 619 h). Côté FR, un avis de 2 448 h affirme qu'il « suffit de jouer 4 classes sur les 12 » [citation relayée par l'outil, auteur non affiché].
- JOL : PvP 1v1 qui « ne sera jamais optimale » et « la loterie de la classe » (`01-ankama/wakfu-2012-2018.md`).

| Pilier (PvP Ankama) | Note /10 | Vers le haut | Vers le bas |
|---|---|---|---|
| Mécaniques cœur | 8 | Grille PA/PM, placement, ligne de vue | Combats longs, attente séquentielle |
| Équilibrage | 3 | Cote TrueSkill, ligues, serveurs Tournoi normalisés | Puissance par l'équipement, loterie de refontes, 1v1 ingérable |
| Social | 5 | 3v3 de guilde, KTA | Multicompte, mafias de galets |
| Progression | 5 | Jeton quotidien indexé sur la meilleure cote | Récompenses qui ne parlent qu'aux PvPistes |
| Gestion live | 3 | Devblogs de 2011 exemplaires | Trois refontes PvP Wakfu, retrait sans remplacement |
| Onboarding | 2 | — | Aucune chance sans stuff, élitisme |

### 8. Le temps mort en PvE de groupe : ce que disent les joueurs Dofus et Wakfu

- **[TÉMOIGNAGE relayé, non mesuré]** En bêta Wakfu 2011, dans un groupe de 6, un joueur ne jouerait qu'une fois toutes les 2 à 3 minutes. Isedith le relaie dans sa vidéo, mais ce n'est pas un chiffre officiel (`07-youtube/wakfu-waven-ankama.md`, [vidéo D0ok8be_E5o à 14:10](https://www.youtube.com/watch?v=D0ok8be_E5o&t=850s)).
- **[MAJ, Steam]** « getting to them takes 2-3 fights that all take 5-10 minutes each » (Wakfu, 1 485 h ; la phrase porte sur l'accès aux boss de donjon PvE). JOL 2012 : « combats un peu longs » (`01-ankama/wakfu-2012-2018.md`). En FR, un vétéran parle de combats « à la fois difficiles et longs » [citation relayée, attribution incertaine].
- **[MAJ, YouTube]** Isedith, sur Wakfu : « un MMO que personne ne joue comme un MMO ». Les combats en groupe sont trop longs, et le multicompte est intégré officiellement (mode héros, 3 personnages par fenêtre). D'où sa conclusion que le tour par tour se prêterait mal à l'usage MMO (`07-youtube/wakfu-waven-ankama.md`).
- **[FAIT, vétéran Dofus]** Jusqu'en 2008, une déconnexion excluait du combat, et les donjons duraient des heures. La reconnexion en combat n'arrive qu'en 1.26 (`07-youtube/dofus.md`, `01-ankama/dofus-1-genese-2004-2009.md`).
- **[MAJ]** Le cercle vicieux décrit par les vidéastes : abonnement bon marché + client léger + tour par tour = 8 fenêtres faciles à gérer. Plus les joueurs passent au multicompte, moins on trouve de partenaires, plus il faut passer au multi. Le premier motif de départ cité sous l'enquête de HUZ est la **solitude** (826 likes) (`07-youtube/dofus.md`).
- **[MAJ, tactique solo]** Dans le solo aussi, le temps mort est la plainte n°1 : tours ennemis lents (Phoenix Point), animations non accélérables. Unicorn Overlord est salué pour son avance rapide (`02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md`, `07-youtube/tactique-tour-par-tour-design.md`).

**Synthèse [ANALYSE].** Le temps mort ne vient pas seulement du rythme : c'est la **cause économique et sociale** du multicompte, qui est lui-même la cause n°1 de la mort sociale de Dofus et Wakfu. **Résoudre l'attente, c'est rendre le jeu de groupe entre humains plus agréable que le jeu en 8 fenêtres.** C'est la condition pour être un vrai MMO.

### 9. Données récentes sur le tactique solo (rappel de marché)

- **Mewgenics** (10/02/2026, McMillen et Glaiel) : plus d'1 M de ventes la première semaine, Metacritic 88, OpenCritic 96 %. Grille procédurale isométrique 2D, une action de déplacement et une capacité active par tour, météo et végétation qui modifient le combat, blessures persistantes, élevage et héritage de traits ([Wikipedia](https://en.wikipedia.org/wiki/Mewgenics)).
- **FFT: The Ivalice Chronicles** (30/09/2025) : OpenCritic 92 % (120 critiques), prix Best Sim/Strategy Game aux TGA 2025, doublage complet, option de difficulté plus facile, options de visibilité du terrain ([Wikipedia](https://en.wikipedia.org/wiki/Final_Fantasy_Tactics:_The_Ivalice_Chronicles)).
- **HoMM Olden Era** (accès anticipé le 30/04/2026) : plus de 500 000 ventes en 72 h, pic d'environ 50 000 joueurs ; un **mode Arena** (duel rapide de deux héros) testé en bêta fermée dès mars 2025 et un **mode Single-Hero** ([Wikipedia](https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic:_Olden_Era)). [ANALYSE] La licence la plus célèbre pour son multijoueur interminable propose d'emblée un **format PvP court et isolé** à côté du jeu long.

**Lecture [ANALYSE].** La demande de tactique est très forte en 2025-2026, mais elle est **solo**. Aucun gros succès récent n'est un tactique **sur grille, multijoueur, au tour par tour**. Deux réserves s'imposent. Les jeux de cartes PvP au tour par tour (Hearthstone, Snap, Master Duel) sont, eux, d'énormes succès. Et le MMO chinois **Fantasy Westward Journey** (2001, mobile en 2015 : environ 2,3 Md$ de revenus cumulés à 2017, [Wikipedia](https://en.wikipedia.org/wiki/Fantasy_Westward_Journey)) est connu comme un MMO au tour par tour à combats de groupe. Sa page ne décrit pas le système de tour, et la saisie simultanée des commandes à chaque round n'est pas vérifiée [NV]. C'est une piste majeure à creuser. C'est soit un **marché vide**, soit un **piège**. Atlas Reactor, Duelyst, Hero Academy et LoR suggèrent que le PvP seul est le piège, et que le **PvE coopératif fluide** est le marché vide.

---

## Patterns transversaux

1. **Ce n'est pas le tour qui tue, c'est d'attendre un humain.** L'attente d'une IA se compresse (animations accélérées, résolution parallèle). L'attente d'un humain ne se compresse pas : il faut la **paralléliser** (planification simultanée), la **borner** (timer + réserve), la **remplir** (réactions, planification pendant le tour adverse) ou la **supprimer** (asynchrone). [ANALYSE]
2. **La simultanéité impose le déterminisme et la lisibilité.** Atlas Reactor et Frozen Synapse sont sans hasard et à phases fixes. Avec du hasard en plus de l'incertitude sur l'adversaire, le joueur ne comprend plus pourquoi il perd. [FAIT + ANALYSE]
3. **Un timer sans réserve frustre ; une réserve sans timer bloque.** Frozen Synapse (« a week to post their turn ») contre Atlas Reactor (20 s, time bank [NV], peu de plaintes dans les avis lus). Le timer XCOM 2 est détesté parce qu'il punit la réflexion *en solo* ; en multi, il protège les autres joueurs. [FAIT + ANALYSE]
4. **Le PvP tactique pur meurt sous un seuil de population.** C'est le cas des sept exemples étudiés (Arena, AR, HA, Duelyst, LoR PvP, Temtem Showdown, Waven PvP). Mais l'échantillon ne contient que des échecs (biais de sélection) : Hearthstone, Snap et Master Duel prouvent qu'un PvP pur au tour par tour peut réussir avec une IP forte, un gros éditeur et des parties de quelques minutes. L'asynchrone et le PvE coopératif résistent mieux à une petite population. [FAIT + ANALYSE]
5. **Le PvP qui dépend de l'équipement est élitiste par construction.** KTA (toutes classes niveau 200), Dofus Arena (budget de 6 000 kamas) et Atlas Reactor (aucune puissance achetable) montrent la voie : **normaliser la puissance en PvP classé**. [FAIT + ANALYSE]
6. **Équilibrer le PvP en touchant le PvE détruit la confiance.** Dofus (« nerfs à la hache ») et Wakfu (« loterie ») subissent le même reproche. Il faut **séparer les règles** (coefficients PvP distincts, ou ligues). [MAJ]
7. **Moins de verbes, plus de décisions.** Wakfu (« énormément moins de sorts »), Marvel Snap (12 cartes), Into the Breach (3 unités), Waven 1.0 (4 sorts uniques + 1 passif par héros), Hero Academy (5 actions). [MAJ + FAIT] Une minorité trouve qu'Atlas Reactor avait trop peu de compétences actives : le plancher existe.
8. **La télégraphie accélère le combat.** Pour Subset, montrer les mouvements des Vek et limiter le nombre de tours a gardé les batailles rapides ([Wikipedia ITB](https://en.wikipedia.org/wiki/Into_the_Breach)). En groupe, l'intention ennemie visible sert de **langage commun** : chacun voit le même problème. [FAIT + ANALYSE]
9. **Les règles publiques et mécaniques apaisent.** Seuil d'usage Smogon (4,52 %, mensuel) et charte de sondage OSRS (70 %) : la communauté accepte des règles qu'elle peut lire. [FAIT + ANALYSE]
10. **La nostalgie d'un PvP tactique équitable est durable.** Atlas Reactor six ans après sa mort, Arena Returns pour Dofus Arena. La demande existe, mais elle est **de niche** : à offrir comme mode, pas comme fondation. [FAIT + ANALYSE]

---

## Grille de décisions du combat multijoueur (livrable)

### A. Modèle de tour

| Option | Pour (preuves joueurs/faits) | Contre | Verdict |
|---|---|---|---|
| **A1. Séquentiel individuel par initiative (Dofus)** | Familier pour les fans d'Ankama ; lisibilité maximale ; chaque action est un spectacle | 1 action toutes les 2 à 3 min à 6 (témoignage bêta Wakfu) ; combats de 5 à 10 min ; cause du multicompte ; aucun succès récent à 3 humains ou plus (en 1v1, ça marche : Hearthstone, Master Duel) | **Rejeté** pour le groupe. Garder seulement pour le 1v1 ou le solo |
| **A2. Alterné par équipe selon l'initiative moyenne (Wakfu 2012)** | Moins d'allers-retours | Toujours séquentiel à l'intérieur de l'équipe ; ne réduit pas l'attente individuelle | Rejeté |
| **A3. Phase d'équipe simultanée** : tous les alliés planifient et jouent **en même temps** pendant la phase du camp, puis les ennemis (télégraphiés) jouent | Gloomhaven (choix simultané) ; Snap/TFT (décision parallèle) ; conserve la grille et la coordination ; les ennemis PvE jouent vite et sont lisibles (ITB) | Conflits de cases entre alliés (à résoudre par réservation de case visible) ; ordre des actions alliées à régler (« verrouillage » en temps réel) | **Recommandé pour le PvE** |
| **A4. Planification simultanée des deux camps + résolution en phases (Atlas Reactor)** | Zéro temps mort ; « fast chess on drugs » ; zéro hasard ; idéal en PvP | Moins lisible pour les débutants ; tolère mal le hasard ; une minorité y voit du réflexe plutôt que de la stratégie | **Recommandé pour le PvP classé** (et option « hardcore » PvE) |
| **A5. Asynchrone (Hero Academy, Frozen Synapse, WWF)** | Survit à une petite population ; multiplexage (40 parties en WWF) ; jouable sur mobile | Adversaire lent (« a week ») ; peu social en temps réel | **Recommandé** pour la défense de havre, les défis et les fantômes |
| **A6. Réactions pendant le tour adverse (E33, LoR)** | Rend actif le joueur qui attend ; LoR montre la profondeur des vitesses | Le réflexe dilue la stratégie (minorité de fans tactiques) | **Oui, mais en version tactique** : posture ou carte de réaction choisie à l'avance, pas un QTE |

### B. Timer

| Option | Pour | Contre | Verdict |
|---|---|---|---|
| Illimité | Réflexion totale (Frozen Synapse) | Bloque les autres (« a week ») | Solo uniquement |
| Fixe court (20 s) | Atlas Reactor, peu de plaintes dans les avis lus (réserve non vérifiée) | Une minorité le juge anti-stratégique | PvP classé |
| **Court + réserve de temps (20 à 30 s + 60 à 90 s de banque par combat)** | Absorbe les tours décisifs (AR) | Plus d'UI | **Recommandé partout en multi** |
| Dynamique (le timer raccourcit quand tous les alliés ont validé) | Supprime l'attente résiduelle | — | **Recommandé en PvE** |

### C. Taille de groupe

| Option | Pour | Contre | Verdict |
|---|---|---|---|
| 8 (Dofus) | Grands moments | Attente maximale ; incite à la multi-fenêtre | Rejeté (sauf événements à phases simultanées) |
| 6 (Wakfu) | — | 2 à 3 min entre deux actions | Rejeté |
| **3-4 (Kolizéum, Atlas Reactor, ITB, Gloomhaven 1-4)** | Kolizéum 3v3 choisi « pour des combats courts » ; AR en 4v4 ; coordination vocale possible | Moins épique | **Recommandé : 4 en PvE, 3v3 ou 4v4 en PvP** |
| Raids à 8 ou plus | Épique | Attente | Uniquement en **escouades parallèles** de 4 sur des grilles liées (ITB-like) |

### D. Durée cible

| Type | Référence | Cible proposée |
|---|---|---|
| Combat de farm | Wakfu : 5-10 min jugés trop longs ; Snap : ≤ 6 min | **2-4 min**, avec auto-fin quand l'issue est certaine |
| Salle de donjon | — | 5-8 min |
| Boss | Kolizéum < 30 min jugé long | **10-15 min**, en 2-3 phases télégraphiées |
| PvP classé | Duelyst ~10 min ; AR limité à 20 tours | **8-12 min**, plafond de tours et mort subite |

### E. Déconnexions et AFK

- **Faits** : avant la 1.26, une déconnexion excluait du combat Dofus ; Atlas Reactor a eu des déconnexions « game breaking ».
- **Recommandation** : (1) l'**IA reprend instantanément** le personnage (comportement par défaut choisi par le joueur, comme le « default action » de Frozen Synapse) ; (2) une fenêtre de reconnexion qui rend la main au tour suivant ; (3) en PvP classé, pénalité progressive d'abandon et défaite comptée à 50 % pour les coéquipiers ; (4) un AFK sur 2 tours bascule le joueur en IA, et ce n'est pas une défaite pour le groupe.

### F. PvP : oui ou non, sous quelle forme ?

| Forme | Pour | Contre | Verdict |
|---|---|---|---|
| PvP monde ouvert non consenti (traques, Riktus) | « Sens » du monde | Jugé élitiste et toxique ; supprimé deux fois par Ankama | **Non** |
| PvP 1v1 classé central | Simple | « Trop de défauts » (Ankama, 2011) ; équilibrage impossible | **Non** (tout au plus en mode fun) |
| **Arène 3v3 / 4v4 opt-in, puissance normalisée, saisons, cross-serveur** | KTA, Dofus Arena, AR ; cote TrueSkill ; récompense indexée sur la meilleure cote | Population nécessaire | **Oui, en mode secondaire**, à lancer quand la population le permet |
| **PvP asynchrone** (défense de havre, fantômes d'équipes, défis de puzzle) | Survit à une petite population ; autobattlers ; Hero Academy | Moins « vrai » | **Oui, dès le lancement** |
| Ligues par règles (façon Smogon) | Plus besoin de nerfer le PvE | Fragmente un peu la file | **Oui, par saison** (une ligue tournante, pas cinq files) |
| Tournoi événement (Goultarminator-like) | Spectacle, streams | Coût d'organisation | Oui, **automatisé** (brackets générés) |

---

## Leçons concrètes pour notre tactical MMORPG

### À faire
1. **Concevoir le moteur de combat comme une simulation déterministe, headless et sérialisable** dès le départ. Cela permet de rejouer, de prévisualiser (« si l'ennemi fait X ») à la Frozen Synapse, de faire tourner des IA de remplacement en cas de déconnexion, et surtout de **faire équilibrer par des agents** : des millions de combats simulés par build, avec une matrice de winrate par classe. Les IA amateurs de Showdown montrent que c'est faisable à petite échelle. [ANALYSE]
2. **Phase d'équipe simultanée en PvE** : planification parallèle de tous les alliés, réservation de case visible, intentions ennemies télégraphiées pour le tour suivant (pas pour tout le combat, pour éviter la paralysie d'analyse ; voir `07-youtube/tactique-tour-par-tour-design.md`).
3. **Timer court + réserve + fin anticipée dynamique**, affichés en permanence.
4. **Taille de groupe : 4.** Les grands contenus passent par des escouades parallèles de 4 sur des grilles liées (une escouade défend, l'autre contourne).
5. **Budget de verbes** : 6 à 8 sorts actifs par personnage en combat (deck choisi hors combat, façon Wakfu et Snap), avec une identité de rôle forte. Ce plafond chiffré est une hypothèse à tester en simulation et en playtest [ANALYSE].
6. **Séparer les règles PvP et PvE** : coefficients PvP distincts, ou bien ligues normalisées (toutes classes au même palier de puissance, comme KTA). Un nerf PvP ne touche jamais le PvE.
7. **Récompenses PvP indexées sur le pic de cote, pas sur le volume** (idée Kolizéum de 2011), et cosmétiques uniquement, pour éviter les mafias de farm.
8. **Matchmaking cross-serveur, monde unique** : jamais de file PvP par serveur.
9. **Publier la règle d'équilibrage** : cadence fixe (par exemple toutes les 4 semaines), seuils chiffrés publiés (winrate hors d'une fourchette donnée, ou taux de pick au-dessus d'un seuil, déclenchent une révision), journal des changements avec la donnée de simulation.
10. **Faire voter la direction** (greenlight à la OSRS) avant toute refonte de classe. Seuil de 70 %, électeurs avec un minimum d'heures de jeu.
11. **IA ennemie pédagogique** : chaque famille de monstres enseigne une mécanique (pousser, ligne de vue, zones), avec des boss à phases annoncées un tour à l'avance.

### À éviter
- Le tour séquentiel à 6 ou 8 humains.
- Tripler les PV pour « rendre plus tactique » (Wakfu 2012) : cela allonge l'attente.
- Le PvP comme pilier unique ou comme argument de lancement (sept échecs sur sept dans notre échantillon ; les succès PvP purs ont tous une IP et un éditeur majeurs, ce que nous n'avons pas).
- Le PvP dépendant de l'équipement en classé.
- Verrouiller des personnages ou des classes derrière de l'argent ou un grind (Atlas Reactor).
- Les refontes de classes en série sans données publiques (« loterie »).
- Le 1v1 classé comme vitrine.

### Idées à voler
- **Phases de résolution d'Atlas Reactor** (Prep → Dash → Blast → Move) comme mode PvP « Réacteur ».
- **Aperçu prédictif de Frozen Synapse** pour la planification de groupe.
- **Comportement par défaut** de Frozen Synapse comme IA d'AFK ou de déconnexion.
- **Cote μ − 3σ et jeton quotidien indexé sur la meilleure cote** du Kolizéum.
- **Serveurs Tournoi normalisés** (KTA) pour l'e-sport.
- **Vitesses de sorts de LoR**, transposées en sorts de réaction préparés (postures).
- **Seuil d'usage public de Smogon**, transposé en ligue saisonnière « bannie » qui exclut les 2 classes les plus jouées.
- **Défense de havre asynchrone** (Waven, autobattlers) comme PvP du lancement.
- **Révélation simultanée de Marvel Snap** pour un mini-jeu de cartes de taverne, et pour l'ordre des actions alliées.
- **Mode « maintenance »** (HotS) plutôt que fermeture, si un mode meurt.

---

## Zones d'ombre

- **Quota WebSearch épuisé avant le début de cette étude.** Aucune requête de recherche n'a abouti ; tout vient de pages lues directement et du corpus interne. Il faudra une passe de recherche pour : les vidéos rétrospectives YouTube sur Atlas Reactor (« why Atlas Reactor died », transcripts), les forums officiels Dofus et Wakfu (403) et jeuxvideo.com (403).
- **Atlas Reactor** : courbe de joueurs (SteamCharts en erreur 500), durée moyenne d'un match, temps exact de la réserve de temps, cause officielle de la fermeture, réponse exacte de Gamigo. Non vérifiés.
- **Goultarminator** : éditions, formats, audiences, arrêt éventuel. Aucune source vérifiée.
- **Temps de tour officiels Dofus et Wakfu** (souvent cités à 30 s) : non vérifiés dans cette passe.
- **Durée moyenne réelle des combats Kolizéum et taux d'abandon de file** : aucune donnée publique trouvée.
- **Frozen Synapse 2, Duelyst** : avis joueurs non lus (erreur 429 sur la page Steam de FS2 ; page Steam de Duelyst non consultée).
- **Procédure suspect test et conseils Smogon, règles de timer VGC officielles** : non vérifiées.
- **Équilibrage par simulation Monte Carlo et self-play dans l'industrie** (King, Ubisoft La Forge, etc.) : non sourcé dans cette passe. Seuls les projets IA de Showdown sont vérifiés.
- **Patterns de boss Frigost et Glours** : non documentés ici (aucune source chargée). Les mentions « Frigost zone mémorable » viennent du corpus Dofus.
- **E33 en multijoueur** : aucune donnée (le jeu est solo). L'adaptation de la réaction au multi reste une hypothèse.
- **HoMM Olden Era** : la présence de tours simultanés n'est pas mentionnée par la source lue.
- Plusieurs citations d'avis Steam FR de Wakfu ont été relayées par l'outil de lecture **sans le nom de l'auteur**. Elles sont signalées comme telles.

---

## Verification (2026-12-03)

> Passe de fact-checking adversarial : 9 affirmations clés choisies, chacune soumise à une tentative de réfutation par relecture directe des sources primaires (WebFetch). Le quota WebSearch du workflow était à nouveau épuisé, donc aucune recherche ouverte n'a été possible : les contre-exemples viennent de pages lues directement. **Sources Reddit/ResetEra** : aucune n'était citée dans le dossier, aucune retirée.

| # | Affirmation testée | Verdict | Détail / correction appliquée |
|---|---|---|---|
| 1 | Atlas Reactor : 4v4, 20 s de décision simultanée, phases Prep/Dash/Blast/Move, 5 kills ou 20 tours, F2P le 17/01/2017, fermeture le 28/06/2019, Metacritic 81, Steam 84 % de 3 021 | **CONFIRMÉ**, avec une correction | Tout est confirmé par [Wikipedia](https://en.wikipedia.org/wiki/Atlas_Reactor) et la [page Steam](https://store.steampowered.com/app/402570/) (84 % sur 3 021 avis **en anglais**, jeu retiré de la vente). La **réserve de temps (time bank)** n'apparaît pas dans la source : passée en [NV] partout. L'avis négatif « It's P2W plain and simple » (2 741 votes, 1,6 h) est confirmé. Le rachat de Trion par Gamigo le 22/10/2018 est confirmé ([Wikipedia](https://en.wikipedia.org/wiki/Trion_Worlds)). |
| 2 | En bêta Wakfu 2011, à 6, un joueur ne joue qu'une fois toutes les 2 à 3 min | **RÉÉTIQUETÉ** (FAIT → témoignage) | Le chiffre vient d'une vidéaste qui relaie des retours de bêta ([14:10](https://www.youtube.com/watch?v=D0ok8be_E5o&t=850s)). Ce n'est pas une mesure. On le garde comme témoignage. |
| 3 | « Le PvP tactique pur ne tient pas seul : 7 échecs sur 7 » | **PARTIELLEMENT RÉFUTÉ** | Biais de sélection, puisque l'échantillon ne contient que des échecs. Contre-exemples de PvP pur au tour par tour qui réussit : Hearthstone (> 100 M de joueurs en 2018), Marvel Snap (> 200 M$), Master Duel (> 10 M de téléchargements en 18 jours). La conclusion est reformulée : le PvP pur réussit avec une IP et un éditeur majeurs, ce qu'un dev solo n'a pas. La recommandation (le PvP comme mode) tient. |
| 4 | « Les jeux stratégiques multijoueurs à succès ont tous un temps de décision parallèle ; l'alternance façon Dofus n'a été reprise par aucun succès récent » | **RÉFUTÉ tel quel, corrigé** | En 1v1, l'alternance avec timer est un modèle à succès (Hearthstone, [Master Duel](https://en.wikipedia.org/wiki/Yu-Gi-Oh!_Master_Duel)). Le constat ne vaut que pour **3 humains ou plus** sur une même grille. Piste ouverte, non vérifiée : Fantasy Westward Journey, MMO chinois au tour par tour très rentable (environ 2,3 Md$ sur mobile à 2017). |
| 5 | Kolizéum (devblog du 29/08/2011) : 3v3, < 30 min, 1v1 exclu, μ − 3σ proche de TrueSkill, récompense sur la meilleure cote, inscription depuis partout ; jeu le 18/10/2011 (2.4) | **CONFIRMÉ**, citations corrigées | Confirmé par [JOL](https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum) et [Wikipedia FR](https://fr.wikipedia.org/wiki/Dofus). Deux citations ont été rectifiées : « quasi impossible » devient « impossibles à équilibrer correctement », et la phrase entre guillemets sur ELO/Glicko, qui était une paraphrase, a été reformulée hors guillemets. KTA depuis 2018 et serveurs Tournoi en niveau 200 : confirmés. |
| 6 | Wakfu PvP sur Steam : « hugely unbalanced », « no level match », vécu comme une loterie de classes | **NUANCÉ** | Les citations Steam sont exactes, mais elles datent de 2016-2017 et visent le **déséquilibre de niveau** en PvP ouvert, pas l'équilibre entre classes. La « loterie de la classe » vient d'un autre corpus (JOL). Le refonte de 2012 (PV ×3, tours alternés par équipe selon l'initiative moyenne, en PvP **et** en PvM) est confirmée ([JOL, 27/07/2012](https://wakfu.jeuxonline.info/actualite/36429/devblog-refonte-pvp)). |
| 7 | Smogon : seuil d'usage de 4,52 %, révision mensuelle ; IA à 5 % du sommet du ladder (2021) et 1 693 Elo (MIT, 2024) ; OSRS : 70 % depuis le 27/10/2022, record de 191 172 votes | **CONFIRMÉ** | [Wikipedia Showdown](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Showdown), [OSRS Wiki](https://oldschool.runescape.wiki/w/Polls). L'ancien seuil de 75 % reste une **déduction** (la page ne l'écrit pas). |
| 8 | Chiffres de marché : Marvel Snap « 200 M$ de revenus en 2024 », TFT à 33 M de joueurs mensuels (09/2019), FFT IC aux TGA 2025, Mewgenics > 1 M en une semaine, Olden Era > 500 000 en 72 h | **CONFIRMÉ**, avec une correction | Pour Snap, il s'agit de chiffres **cumulés à 2024**, et non de revenus de l'année 2024 : corrigé. Pour FFT IC, la catégorie exacte est « Best Sim/Strategy Game ». Mewgenics (10/02/2026, Metacritic 88, OpenCritic 96 %) et Olden Era (30/04/2026, pic ~50 000) sont confirmés. |
| 9 | Duelyst : grille 5×9, ~10 min, fermé le 27/02/2020, CC0 le 10/01/2023 ; Hero Academy 1 et 2 fermés le 08/04/2019 ; Frozen Synapse : planification illimitée, 5 s de résolution, 1v1 asynchrone, Steam 89 % de 1 109 | **CONFIRMÉ**, avec une nuance | La page Steam de Frozen Synapse annonce « cinq modes multijoueur », qui sont des variantes d'objectif ; Wikipedia se contredit sur les formats. La mention est ajoutée. |

**Bilan.** Les faits datés et chiffrés du dossier sont solides : aucun chiffre inventé n'a été trouvé. Les faiblesses portaient sur des **généralisations** : « 7/7 », « tous les succès ont un temps parallèle », « aucun succès récent ». Elles sont corrigées par une limite d'échelle (3 humains ou plus) et par la prise en compte du biais de sélection. La recommandation centrale (phase d'équipe simultanée en PvE, PvP en mode secondaire) **sort renforcée** : le problème d'attente est spécifique au groupe, ce qui est exactement notre cas d'usage.

**Reste à vérifier** : la réserve de temps d'Atlas Reactor ; le système de tour de Fantasy Westward Journey et des MMO au tour par tour chinois (saisie simultanée par round ?) ; Pokémon Champions (2026) comme PvP au tour par tour récent ; la durée réelle des tours et des timers de Dofus et Wakfu.

---

## Sources

**Ajoutées lors de la vérification (2026-12-03)**
- https://en.wikipedia.org/wiki/Yu-Gi-Oh!_Master_Duel
- https://en.wikipedia.org/wiki/Hearthstone
- https://en.wikipedia.org/wiki/Fantasy_Westward_Journey
- https://www.youtube.com/watch?v=D0ok8be_E5o&t=850s

**Primaires lues dans cette étude**
- https://en.wikipedia.org/wiki/Atlas_Reactor
- https://store.steampowered.com/app/402570/
- https://steamcommunity.com/app/402570/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/402570/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/402570/discussions/
- https://steamcommunity.com/app/402570/discussions/0/3194738434892956288/
- https://steamcommunity.com/app/402570/discussions/0/1744518767210406714/
- https://steamcommunity.com/app/402570/discussions/0/1753519941883924109/
- https://steamcommunity.com/app/402570/discussions/0/807973228118089222/
- https://steamcommunity.com/app/402570/discussions/0/756177131776612627/
- https://steamcommunity.com/app/402570/discussions/0/4702412991285471588/
- https://en.wikipedia.org/wiki/Trion_Worlds
- https://en.wikipedia.org/wiki/Frozen_Synapse
- https://store.steampowered.com/app/98200/Frozen_Synapse/
- https://steamcommunity.com/app/98200/reviews/?browsefilter=toprated&l=english
- https://en.wikipedia.org/wiki/Duelyst
- https://en.wikipedia.org/wiki/Hero_Academy
- https://en.wikipedia.org/wiki/Words_with_Friends
- https://en.wikipedia.org/wiki/Marvel_Snap
- https://en.wikipedia.org/wiki/Legends_of_Runeterra
- https://en.wikipedia.org/wiki/Teamfight_Tactics
- https://en.wikipedia.org/wiki/Hearthstone_Battlegrounds
- https://en.wikipedia.org/wiki/Gloomhaven
- https://en.wikipedia.org/wiki/Pok%C3%A9mon_Showdown
- https://oldschool.runescape.wiki/w/Polls
- https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum
- https://wakfu.jeuxonline.info/actualite/36429/devblog-refonte-pvp
- https://fr.wikipedia.org/wiki/Dofus
- https://en.wikipedia.org/wiki/Dofus
- https://steamcommunity.com/app/215080/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/215080/negativereviews/?browsefilter=toprated&l=french
- https://en.wikipedia.org/wiki/Into_the_Breach
- https://en.wikipedia.org/wiki/Mewgenics
- https://en.wikipedia.org/wiki/Final_Fantasy_Tactics:_The_Ivalice_Chronicles
- https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic:_Olden_Era

**Corpus interne réutilisé (sources citées à l'intérieur)**
- `docs/etude/01-ankama/dofus-1-genese-2004-2009.md`
- `docs/etude/01-ankama/dofus-2-fracture-2009-2015.md`
- `docs/etude/01-ankama/dofus-2015-2026-touch-retro-unity.md`
- `docs/etude/01-ankama/wakfu-2012-2018.md`
- `docs/etude/01-ankama/wakfu-2018-2026.md`
- `docs/etude/01-ankama/ankama-ecosysteme-waven-flops.md`
- `docs/etude/01-ankama/mmo-tour-par-tour-concurrents-monde.md`
- `docs/etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md`
- `docs/etude/02-succes/strategie-cartes-autobattler.md`
- `docs/etude/02-succes/mmo-succes-renaissances.md`
- `docs/etude/07-youtube/dofus.md`
- `docs/etude/07-youtube/wakfu-waven-ankama.md`
- `docs/etude/07-youtube/tactique-tour-par-tour-design.md`

**Tentées mais inaccessibles** : steamcharts.com/app/402570 (500), dofus.com et wakfu.com (403), jeuxvideo.com forums (403), wikis Fandom Dofus et Atlas Reactor (402), massivelyop.com (403), page Steam Frozen Synapse 2 (429), smogon.com/tiers (sans contenu utile), bulbapedia (403).
