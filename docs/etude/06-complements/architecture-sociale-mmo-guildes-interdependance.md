# Architecture sociale des MMO : guildes, interdépendance, densité de population, multi-compte, mondes politiques

> **Périmètre** : les mécanismes qui créent (ou détruisent) le lien social dans les MMO. Théorie appliquée (troisième lieu, Dunbar, « Alone Together »), mécanismes concrets (megaserver, events publics, recherche de groupe, mentors, économie interdépendante, housing), mondes politiques (EVE, Ultima Online, Star Wars Galaxies, Wakfu, Dofus AvA, Helldivers 2), multi-compte, sécurité sociale (toxicité, mineurs, DSA). Livrable : un catalogue de « générateurs de lien social », une recommandation de structure du monde pour 300 à 1 500 joueurs simultanés (CCU) et une position sur le multi-compte.
> **Période couverte** : 1997 (Ultima Online) à décembre 2026.
> **Méthode** : lecture directe de sources primaires (article « Alone Together » de Ducheneaut, Yee, Nickell et Moore en PDF, extrait localement ; billet officiel ArenaNet sur le megaserver ; lois de Raph Koster ; wikis de fans FFXIV, OSRS et Warcraft ; SteamCharts ; avis Steam les plus utiles de Brighter Shores ; lignes directrices DSA de la Commission européenne), Wikipédia pour les faits datés, et recoupement avec les dossiers déjà produits dans cette étude (Dofus, Wakfu, YouTube Dofus, MMO à succès). **Limite importante** : le quota de recherche web de la session était épuisé au début de ce dossier. Je n'ai donc pas pu lancer de nouvelles requêtes de recherche, seulement lire des URL connues. Tout ce qui n'a pas pu être relu est marqué **[NON VÉRIFIÉ]**. Reddit et ResetEra ne sont pas utilisés. Les médias de review ne servent que pour des faits.
> **Date** : 4 décembre 2026.

---

## TL;DR

1. **La plupart des joueurs de MMO jouent seuls, mais au milieu des autres.** Sur World of Warcraft en 2005, les personnages passent en moyenne **25 % (serveurs PvE) à 30 % (serveurs PvP) de leur temps en groupe** sur l'ensemble des 60 niveaux. Selon la classe, cette part va d'environ 30 % (Démoniste) à 40 % (Prêtre). Elle monte avec le niveau, plafonne vers 40 % et ne dépasse la moitié qu'à partir du niveau 59. Ceux qui ne se groupent jamais montent **plus vite** (« consistently level faster »). Les autres joueurs servent surtout de **public, de présence et de spectacle** ([Ducheneaut et al., 2006](http://www.nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf)) **[FAIT]**. Conséquence pour nous : il faut d'abord fabriquer de la **co-présence** (se voir, se croiser, se montrer), et ensuite seulement de l'interdépendance.
2. **Les guildes réelles sont petites.** Dans la même étude, la taille médiane est de **6 membres**, le 90e centile de **35**. Le noyau soudé ne représente que **37 % à 12 %** de la guilde, et ce ratio baisse avec la taille. Raph Koster fixe la taille idéale d'une communauté à **250 au plus** ([Koster](https://www.raphkoster.com/games/laws-of-online-world-design/the-laws-of-online-world-design/)). Il faut donc concevoir le contenu de guilde pour **5 à 30 actifs**, et des alliances au-dessus.
3. **La densité perçue tue ou sauve un MMO indé.** Brighter Shores (Andrew Gower, co-créateur de RuneScape) est passé d'un pic de **17 084** joueurs (novembre 2024) à environ **100 de moyenne** (novembre 2026) ([SteamCharts](https://steamcharts.com/app/2791440)). L'avis négatif le plus utile sur le social parle de joueurs qui « disappear the second they leave the extremely tiny rooms » ([Steam](https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&filterLanguage=english)) **[FAIT + OPINION MAJ.]**. Wakfu a dû **réduire la taille de ses nations** en 2018 pour « concentrer » les interactions (voir dossier Wakfu).
4. **La solution technique standard s'appelle le megaserver.** ArenaNet (GW2, avril 2014) l'a décrit comme un « weighted load balancer for players ». Il ouvre ou ferme des copies de cartes à la demande et y place chacun selon son groupe, sa guilde, sa langue et ses compagnons habituels ([ArenaNet](https://www.guildwars2.com/en/news/introducing-the-megaserver-system/)) **[FAIT]**. Pour un indé : **un seul monde logique**, des **canaux de carte dynamiques**, et le serveur qui « tasse » les joueurs.
5. **Les events publics sans inscription sont le générateur social le plus rentable.** Les FATE de FFXIV : « no limits to the number of players », il suffit d'entrer dans le cercle, la récompense dépend de la contribution ([wiki FFXIV](https://ffxiv.consolegameswiki.com/wiki/FATE)). Les méta-events de GW2 marchent de la même façon. Ils donnent de la coopération **sans friction ni engagement**. En contrepartie, ils créent peu de **liens durables** (dossier MMO à succès) **[FAIT + ANALYSE]**.
6. **La recherche de groupe automatique crée de la commodité et détruit la réputation.** Le Dungeon Finder de WoW (3.3, 8 décembre 2009) est inter-serveurs et anonyme. Il a dû être complété par des pénalités de désertion et des règles de vote d'exclusion ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Dungeon_Finder)) **[FAIT]**. Sur les forums Blizzard, la phrase qui revient est « Retail est un bon jeu, Classic HC ressemble à un MMORPG » (dossier MMO à succès) **[OPINION MAJ.]**. Mais **ne pas avoir d'outil du tout** est aussi un motif de départ chez Dofus et Wakfu **[OPINION MAJ.]**. La bonne réponse est un **outil de groupe local, sur le même serveur et avec réputation**.
7. **Le multi-compte est le poison social n°1 des tactical MMO d'Ankama**, et il reste toléré parce qu'il rapporte. Côté Dofus, le lead game designer de 2010 disait déjà qu'il aurait préféré un multi-compte « interdit et impossible » (dossier YouTube Dofus). Côté Wakfu, le serveur mono-compte Ogrest (novembre 2023) a donné le **meilleur pic mensuel Steam depuis octobre 2014 (2 677)** ([SteamCharts](https://steamcharts.com/app/215080)) et des guildes « very relevant » ([Steam](https://steamcommunity.com/app/215080/discussions/1/4148446223173505658)). Mais la moyenne de joueurs a été **divisée par 3 en deux mois et par près de 4 en trois mois** (1 161 en novembre 2023, 381 en janvier 2024, 300 en février 2024) **[FAIT, vérifié]**. Le mono-compte **ne suffit pas**. Il faut le mono-compte **et** une densité **et** des raisons de se parler.
8. **Les mondes politiques marchent à très grande échelle, ou à très petite échelle avec un récit agrégé.** EVE tient sur un shard unique (record de **65 303** comptes simultanés en 2013), avec des corporations, des alliances et un conseil de joueurs élu depuis **2008** (CSM). Sa bataille de B-R5RB a réuni **7 548** personnages pour environ **11 000 milliards d'ISK** ([Wikipédia](https://en.wikipedia.org/wiki/Bloodbath_of_B-R5RB)) **[FAIT]**. La politique de Wakfu (gouverneurs, lois, citoyenneté) a été vécue comme du **grief** : votes truqués par des mules, gouverneurs hostiles **[OPINION MAJ.]**. Helldivers 2 montre la voie indé : une **méta-guerre agrégée**, pilotée par un maître du jeu, qui marche **quelle que soit la population**.
9. **Le conflit crée du lien, à condition d'être consenti.** Le « théorème de Baron » (Jonathan Baron, « Hate is good ») dit que l'adversité soude les groupes (Koster). L'histoire d'Ultima Online montre l'autre face : le PK libre a obligé à créer Trammel, une copie du monde sans PK (4 mai 2000). Les abonnés sont ensuite passés de 150 000 à 250 000 en huit mois ([Wikipédia](https://en.wikipedia.org/wiki/Ultima_Online)) **[FAIT, causalité non prouvée]**.
10. **La refonte brutale d'un monde social le tue.** Star Wars Galaxies, le modèle sandbox (34 professions interdépendantes, villes de joueurs, maires élus toutes les trois semaines), a basculé en novembre 2005 vers la NGE (9 professions, combat façon FPS). Sony a dû rembourser l'extension sortie juste avant, puis le jeu a fermé le 15 décembre 2011 ([Wikipédia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies)) **[FAIT]**. L'émulateur SWGEmu, qui recrée la version **d'avant** ces refontes, existe toujours.
11. **Ma recommandation** : un **shard unique** (par grande région linguistique), un monde **petit au lancement** et calibré sur **la population creuse** (pas sur le pic), **2 à 3 hubs obligatoires**, un **mono-personnage actif par joueur** compensé par des **compagnons contrôlés par le joueur** et des **« doubles » asynchrones d'autres joueurs** (façon pions de Dragon's Dogma), des **events publics de zone** et une **méta-guerre agrégée** hebdomadaire. Le groupe humain doit être un **bonus** (butin social, réputation, cosmétiques), jamais un **mur**.

---

## Chronologie & chiffres clés

| Date | Jeu / acteur | Fait | Statut | Source |
|---|---|---|---|---|
| Sept. 1997 | Ultima Online | Lancement. PvP libre, logement persistant, économie fabriquée par les joueurs. 100 000 abonnés en 6 mois | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Ultima_Online) |
| 4 mai 2000 | Ultima Online | Extension Renaissance : le monde est dupliqué. Trammel sans PK, Felucca avec PK | FAIT | idem |
| Fév. → oct. 2000 | Ultima Online | 150 000 puis 250 000 abonnés (pic d'environ 250 000 en juillet 2003, environ 100 000 en 2008) | FAIT | idem |
| 2003 | Star Wars Galaxies | Lancement : 34 professions, villes de joueurs, maires élus toutes les trois semaines | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies) |
| Nov. 2005 | Star Wars Galaxies | NGE : 9 professions, combat en temps réel. Remboursements de l'extension *Trials of Obi-Wan* | FAIT | idem |
| 15 déc. 2011 | Star Wars Galaxies | Fermeture | FAIT | idem |
| 2005 (publ. 2006) | WoW (étude PARC/Stanford) | 66 % des personnages en guilde (90 % au-delà du niveau 43). Guilde médiane : 6 membres. 90e centile : 35 | FAIT | [Ducheneaut et al.](http://www.nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf) |
| 9 fév. 2007 | EVE Online | Scandale T20 (un développeur avait favorisé une corporation). CCP crée un service d'affaires internes | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Eve_Online) |
| Mars-mai 2008 | EVE Online | Première élection du Council of Stellar Management : 66 candidats pour 9 sièges | FAIT | idem |
| 8 déc. 2009 | WoW | Dungeon Finder (patch 3.3), inter-serveurs | FAIT | [warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Dungeon_Finder) |
| 29 fév. 2012 | Wakfu | Sortie. Gouverneurs élus, lois, nations, écosystème | FAIT | dossier Wakfu 2012-2018 |
| 5 mai 2013 | EVE Online | Record : 65 303 comptes simultanés sur un shard unique | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Eve_Online) |
| 25 juin 2013 | Dofus 2.13 | Alliances, prismes, AvA | FAIT | dossier Dofus 2 |
| Déc. 2013 | Wakfu / Dofus | Compagnons (Wakfu : payants, « réponse au multicompte » ; Dofus 2.17) | FAIT | dossiers Wakfu, Dofus |
| 27-28 janv. 2014 | EVE Online | B-R5RB : 7 548 personnages, 21 h, environ 11 000 Md d'ISK (300 000 à 330 000 $ théoriques) | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Bloodbath_of_B-R5RB) |
| 15 avr. 2014 | Guild Wars 2 | Megaserver (cartes 1-15, villes, puis tout Tyria) | FAIT | [ArenaNet](https://www.guildwars2.com/en/news/introducing-the-megaserver-system/) |
| 25 avr. 2018 | Dofus | Temporis I : serveur saisonnier mono-compte | FAIT | dossier Dofus 2015-2026 |
| Déc. 2018 | Wakfu 1.62 | Refonte des nations : réduites pour « concentrer » les interactions | FAIT | dossier Wakfu 2012-2018 |
| 30 sept. 2020 | Dofus Rétro | 8 serveurs mono-compte (abonnement obligatoire, VPN interdit) | FAIT | dossier Dofus 2015-2026 |
| 3 nov. 2020 / 5 mai 2021 | WoW | Interdiction de l'*input broadcasting*, puis de toute automatisation du multibox. Le multibox manuel reste autorisé | FAIT | [warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Multiboxing) |
| 6 oct. 2021 | OSRS | Group Ironman : groupes fermés de 2 à 5, échanges seulement entre membres | FAIT | [OSRS Wiki](https://oldschool.runescape.wiki/w/Group_Ironman_Mode) |
| Nov. 2023 | Wakfu | Serveur mono-compte Ogrest : plus de 66 000 préinscrits (non revérifié), pic Steam de 2 677 (moyenne 1 161), puis moyenne de 300 en février 2024 | FAIT | dossier Wakfu 2018-2026, [SteamCharts](https://steamcharts.com/app/215080) |
| Fév. 2024 → | Helldivers 2 | Guerre galactique, « Major Orders », votes collectifs. 12 M d'exemplaires au 5 mai 2024 | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/Helldivers_2) |
| 6 nov. 2024 | Brighter Shores | Accès anticipé, pic de 17 084 | FAIT | [SteamCharts](https://steamcharts.com/app/2791440) |
| 3 déc. 2024 | Dofus 3 | Serveurs Pionniers mono et multi, plus de 344 000 préinscriptions | FAIT | dossier Dofus 2015-2026 |
| 14 juil. 2025 | UE | Lignes directrices DSA sur la protection des mineurs (micro et petites entreprises exclues) | FAIT | [Commission européenne](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors) |
| Nov. 2025 | Wakfu | Néo-serveurs : 64 497 préinscrits (non revérifié) ; pic Steam de 1 354 (moyenne 512), moyenne de 224 en février 2026 ; « ghost town » au 3e mois | FAIT + OPINION | dossier Wakfu 2018-2026, [SteamCharts](https://steamcharts.com/app/215080) |
| 2 déc. 2025 → 2 mars 2026 | WoW | Housing joueur : accès anticipé limité (patch 11.2.7, 2 déc. 2025), version complète au patch 12.0.0 (20 janv. 2026), puis sortie de Midnight (2 mars 2026) | FAIT | [warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Player_housing), [Wikipédia](https://en.wikipedia.org/wiki/World_of_Warcraft:_Midnight) |
| Nov. 2026 | Brighter Shores | Moyenne de 102 joueurs, pic de 176 | FAIT | [SteamCharts](https://steamcharts.com/app/2791440) |
| Nov. 2026 | Dofus | Annonce de nouveaux serveurs mono et multi « anti-bot » début 2027 (vidéo communauté) | FAIT (déclaratif) | dossier YouTube Dofus |

---

## Analyse détaillée

### 1. Théorie appliquée : ce que la recherche sait vraiment

#### 1.1 Le MMO comme « troisième lieu » (Steinkuehler & Williams, 2006)

**Contexte.** Ray Oldenburg (*The Great Good Place*, 1989) appelle « troisième lieu » l'espace entre la maison et le travail : le café, le bar, le coiffeur. Ses critères sont les suivants : un lieu **ouvert et accueillant** (on vient sans rendez-vous), **confortable**, **proche** (on y passe souvent), **sans prétention** (tout le monde au même niveau), avec des **habitués** (et souvent un hôte), où la **conversation** est l'activité principale et où **l'on rit souvent** ([Wikipédia, Third place](https://en.wikipedia.org/wiki/Third_place)) **[FAIT]**.

Steinkuehler et Williams (*Journal of Computer-Mediated Communication*, 2006) appliquent ces critères aux MMO. D'après le résumé de Wikipédia, ils concluent que les communautés de MMO en partagent les caractéristiques. L'avatar efface le statut social réel, tout le monde part à égalité, et les **habitués** fixent les normes et régulent les comportements comme le griefing **[FAIT, résumé secondaire]**. L'article original (Wiley) a renvoyé une erreur 403. Le détail de leur thèse sur le capital social « bridging » (liens faibles et ouverts) contre « bonding » (liens forts) **n'a pas pu être relu [NON VÉRIFIÉ]**.

**Traduction en design.** Un troisième lieu se construit, il ne se décrète pas. Il faut :
- un **lieu physique** dans le monde, où l'on passe forcément (banque, hôtel des ventes, zaap, atelier) ;
- de l'**attente sans enjeu**, pendant laquelle on peut parler. Koster le formule ainsi : « Socialization requires downtime » ;
- des **habitués visibles** (titres, ancienneté, mentors) ;
- un **hôte** : un PNJ, un joueur mentor, ou un maître du jeu IA qui anime le lieu.

#### 1.2 « Alone Together » : la co-présence avant le groupe (Ducheneaut, Yee, Nickell, Moore, CHI 2006)

C'est la seule étude de référence fondée sur des **données mesurées dans le jeu** plutôt que sur des sondages. J'ai lu directement le PDF de l'article ([PDF](http://www.nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf)). Les chiffres datent de WoW en 2005, environ 129 000 personnages observés **[FAIT]** :

- **Temps en groupe** : il augmente à peu près linéairement avec le niveau puis plafonne autour de **40 %**. Il ne dépasse la moitié du temps de jeu qu'à partir du niveau 59. La classe la plus autonome (Démoniste) passe environ **30 %** de son temps en groupe, la moins autonome (Prêtre) environ 40 %. Les trois classes les plus jouées sont parmi celles qui se groupent le moins (moins de 32 %).
- **Le groupe ralentit la progression** : les personnages qui ne se groupent jamais montent **plus vite** de niveau.
- **Guildes** : **66 %** des personnages sont en guilde, **90 %** au-delà du niveau 43. Être en guilde augmente le temps passé en groupe d'environ **43 %** (niveaux 41-60, à temps de jeu égal).
- **Taille** : moyenne de **14,5**, médiane de **6**, 90e centile de **35**, maximum de 257. **17,5 %** des personnages sont dans une guilde d'une seule personne.
- **Mortalité** : 21 % des 2 744 guildes observées pendant une semaine de juin ne sont plus observées pendant une semaine de juillet (13 % sans compter les guildes d'une personne).
- **Serveurs** : sur l'ensemble des 60 niveaux, la part du temps en groupe est de **25 % en PvE contre 30 % en PvP**.
- **Noyau** : la part du noyau soudé baisse quand la guilde grandit, de **37 % à 12 %**. 65 % des guildes ont un seul noyau. Deux membres quelconques jouent ensemble **22,8 minutes** sur 30 jours, deux membres du noyau **154 minutes**. Dans une guilde typique de 41 membres, 17 n'ont **jamais** été vus dans la même zone qu'un autre membre.
- **Serveurs PvP** : la différence avec les serveurs PvE est faible (voir ci-dessus). Les joueurs PvP jouent environ 70 minutes de plus par semaine.

**Leur conclusion** : les autres joueurs servent de **public** (on montre son équipement), de **présence sociale** (le canal général et le canal de guilde donnent une « masse critique d'interaction » même si peu de gens parlent) et de **spectacle** (danses improvisées, tenues absurdes à l'hôtel des ventes). Ils recommandent de concevoir pour **l'expérience du spectateur** autant que pour le groupe. Ils proposent aussi des **outils de navigation sociale** : afficher l'activité des guildes pour aider les joueurs à choisir **[FAIT]**.

**Pour nous** : un tactical MMO en tour par tour aggrave le « seul ensemble », parce que le combat est instancié et invisible. Il faut donc **rendre les combats spectables** (le spectateur voit le combat en cours sur la carte et peut le regarder), **rendre l'apparence lisible** (équipement et titres visibles), et créer des **canaux de présence** (chat de zone, flux d'activité de guilde).

#### 1.3 Dunbar, Koster et la taille des guildes

- **Nombre de Dunbar** : environ **150** relations stables (intervalle de confiance de 100 à 230 dans la régression de 1992). Un cercle intime d'environ **5** personnes reçoit environ 40 % du temps social, et environ 15 personnes en reçoivent les deux tiers (Dunbar, *Financial Times*, 2018). Le chiffre est contesté : Lindenfors et al. (2021) obtiennent des intervalles de 4 à 520 en refaisant l'analyse ([Wikipédia](https://en.wikipedia.org/wiki/Dunbar%27s_number)) **[FAIT]**.
- **Raph Koster** : « Ideal community size is no larger than 250 ». Au-delà, des sous-communautés se forment. Il ajoute que les liens virtuels migrent vers des liens réels hors du jeu ([Koster](https://www.raphkoster.com/games/laws-of-online-world-design/the-laws-of-online-world-design/)) **[FAIT, opinion d'expert]**.
- **Albion** plafonne les guildes à **300** et ajoute des alliances au-dessus ([Wikipédia](https://en.wikipedia.org/wiki/Albion_Online)) **[FAIT]**.

**Synthèse chiffrée (ESTIMATION)** :
- cellule de jeu : 2 à 5 (groupe de combat, Group Ironman d'OSRS) ;
- noyau de guilde : 5 à 15 ;
- guilde : 15 à 50 actifs ;
- alliance ou nation : 150 à 500.

Le contenu « de guilde » doit être jouable à **5-8 connectés**. Sinon, seules les grosses guildes en profitent et les petites meurent (21 % de mortalité mensuelle chez WoW).

#### 1.4 Interdépendance douce contre interdépendance forcée

Le dossier « MMO à succès » a déjà établi la tension principale. Les joueurs disent préférer le monde de Classic (danger, lenteur, besoin des autres) : « Classic is a better social experience » (forum Blizzard). Mais ils **fuient le social forcé** : « the forced online, forced PVP madness » (Dune, Steam) **[OPINION MAJ.]**. La recherche confirme les deux :
- l'interdépendance augmente le groupe (le Prêtre se groupe plus que le Démoniste) ;
- mais les classes autonomes sont les plus jouées, et le groupe ralentit la progression (Ducheneaut).

**Règle de design** : **l'interdépendance doit enrichir et non bloquer.**
- **Douce** (recommandée) : l'artisan d'à côté fabrique mieux, le soigneur rend le donjon plus facile, le groupe donne un butin social en plus. On peut le faire seul, mais c'est **moins bien**.
- **Forcée** (à éviter comme mur) : un contenu **impossible** sans 8 personnes synchronisées. C'est exactement ce qui a rendu le multi-compte obligatoire chez Dofus (Frigost, devblog de février 2012 : « la recherche de groupe reste un vrai problème pour les mono-comptes »).

---

### 2. Mécanismes concrets et leurs effets

#### 2.1 Megaserver et layering (GW2, ESO, WoW)

**Faits.** Le megaserver de GW2 a été annoncé le 2 avril 2014 et activé le 15 avril 2014. Le problème qu'il résolvait : chaque monde avait sa propre copie de chaque carte, donc les populations étaient dispersées et des cartes étaient clairsemées hors des heures de pointe. Le système note chaque copie de carte selon le groupe, la guilde, la langue, le monde d'origine et les compagnons habituels du joueur, puis le place dans la copie qui a le meilleur score. Il supprime les cartes « overflow » en ouvrant des copies à la demande. Objectif affiché : rendre plus facile de « trouver des joueurs à toute heure » ([ArenaNet](https://www.guildwars2.com/en/news/introducing-the-megaserver-system/)) **[FAIT]**.

ESO fonctionne aussi en megaserver par région, et WoW pratique le *layering* (copies d'une même zone sur un royaume) **[NON VÉRIFIÉ dans cette passe, connaissance générale]**.

**Effets rapportés.**
- (+) Les cartes ne sont jamais vides, les events trouvent du monde, les nouveaux voient des joueurs.
- (−) **Perte des visages familiers** : quand chaque carte mélange tout le monde, on recroise rarement les mêmes inconnus, et la réputation locale disparaît. C'est la critique « monde plein de PNJ » de WoW retail (dossier MMO à succès) **[OPINION MAJ.]**.
- **La nuance d'ArenaNet est la clé** : le score favorise **la guilde et les compagnons habituels**. Un megaserver bien fait **re-crée de la familiarité**.

**Pour 300-1 500 CCU** : pas besoin de plusieurs serveurs. Un **seul monde**, avec un **plafond de joueurs par carte** (à fixer en test, de l'ordre de 30 à 80 par carte selon sa taille, **ESTIMATION**) et des **canaux dynamiques** qui s'ouvrent seulement au-delà. Le placement favorise guilde, amis, langue et « personnes déjà croisées ».

#### 2.2 Events de zone publics sans inscription (FATE de FFXIV, méta-events de GW2)

**Faits (FFXIV).** On rejoint une FATE en entrant dans son cercle sur la carte, sans aucune inscription. Le nombre de participants n'est pas limité. Le niveau est synchronisé vers le bas si on dépasse de plus de 5 niveaux. La récompense dépend de la contribution (médaille), et le wiki conseille de se grouper pour la maximiser. Les grosses FATE de boss demandent des **prérequis en chaîne** (1 à 4 FATE préalables, et/ou une météo particulière). Eureka et Bozja en ont fait des zones entières ([wiki FFXIV](https://ffxiv.consolegameswiki.com/wiki/FATE)) **[FAIT]**.

**Effet.** C'est la forme la plus efficace de **coopération sans friction** : on joue « avec » les autres sans engagement, sans risque d'être rejeté, et chacun gagne. Dans GW2, c'est la base du jeu, avec beaucoup de présence et peu d'interdépendance (dossier MMO à succès) **[ANALYSE]**.

**Adaptation au tour par tour (idée à tester)** : un **« combat ouvert »**. Un boss de zone affronte plusieurs équipes en parallèle sur une grande grille. Chaque équipe joue son tour en simultané, les dégâts s'additionnent sur une barre de vie commune, et les nouveaux venus peuvent entrer à chaque round. Dofus permettait déjà de rejoindre un combat en cours (le bouton « rejoindre »). Il faut généraliser cette porte d'entrée.

#### 2.3 Recherche de groupe : utile et dangereuse

**Faits (WoW).** Le Dungeon Finder a été introduit en patch 3.3 le 8 décembre 2009. Il était inter-serveurs. Il a fallu y ajouter un débuff « Déserteur » (30 minutes), puis durcir le vote d'exclusion par un hotfix du 18 février 2011 : 4 votes nécessaires si le groupe contient 3 amis ou plus, et une pénalité d'abus portée de 45 minutes à 2 heures ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Dungeon_Finder)) **[FAIT]**. Ces patchs de sanction successifs montrent que **l'anonymat inter-serveurs produit des comportements toxiques**, que le jeu doit ensuite réprimer.

Les développeurs de Blizzard ont reconnu publiquement que l'outil avait affaibli les communautés de serveur **[NON VÉRIFIÉ : souvent cité, aucune source primaire relue]**.

**Voix des joueurs.**
- WoW : les joueurs de Classic citent l'absence de recherche de groupe et de filtrage par score d'équipement comme une raison de préférer Classic (forum Blizzard, dossier MMO à succès) **[OPINION MAJ.]**.
- Dofus : l'absence d'outil de groupe est un motif de départ. Une créatrice rappelle que le game designer de 2019 justifiait cette absence (dossier YouTube Dofus) **[OPINION MAJ.]**. Wakfu : « You won't find people to play with on either server » ([Steam](https://steamcommunity.com/app/215080/discussions/1/4148446223173505658)) **[OPINION]**.

**Synthèse.** Le problème n'est pas l'outil, c'est **l'anonymat et la téléportation**.
- Un outil **intra-serveur**, qui **montre le profil** (guilde, recommandations reçues), qui **regroupe au point de rendez-vous** plutôt que de téléporter et qui **retient les « déjà joué avec »** donne la commodité sans tuer la réputation.
- Les **recommandations** de FFXIV sont une réputation positive mesurable. Elles servent même de condition pour devenir mentor (1 500).

#### 2.4 Novice Network et mentors (FFXIV)

**Faits.** Le Novice Network est un canal à part, limité à **512 places** (100 mentors et 412 nouveaux). Les nouveaux y entrent **sur invitation d'un mentor**. Le statut de « pousse » (*sprout*) disparaît après 300 heures et la fin de l'histoire principale jusqu'à l'avant-dernière extension. Devenir mentor de combat exige 1 000 donjons ou raids, **1 500 recommandations de joueurs** et les quêtes de rôle tank et soigneur. Le mentor d'artisanat a ses propres exigences. L'exclusion pour spam ou harcèlement est **publique** dans le canal (nom de celui qui exclut, nom de l'exclu, motif), et les exclusions abusives sont sanctionnables ([wiki FFXIV](https://ffxiv.consolegameswiki.com/wiki/Novice_Network)) **[FAIT]**.

**Limites relevées par le wiki.** La roulette mentor ne donne pas la priorité aux nouveaux joueurs. Le statut de pousse est un mauvais indicateur de compétence **[FAIT]**.

**Pour nous** : c'est le meilleur modèle d'**onboarding social**.
- Le mentor doit être **un rôle conquis par la réputation**, pas par le niveau.
- Le canal doit être **petit** (une population plafonnée donne l'impression d'un lieu).
- La modération doit être **publique et redevable**.
- Ce qu'il faut corriger : **prioriser les nouveaux**, et donner au mentor une **récompense sociale** (titre, cosmétiques, voix au conseil) plutôt qu'une récompense de puissance.

#### 2.5 Économie interdépendante (Albion, EVE, Star Wars Galaxies)

**Faits.**
- **Albion** : tout l'équipement est fabriqué par des joueurs. Les zones rouges et noires sont à butin complet. Les guildes vont jusqu'à 300 membres, avec des alliances et des combats de territoire ([Wikipédia](https://en.wikipedia.org/wiki/Albion_Online)). Le « marché noir » rachète les objets fabriqués par les joueurs et les réinjecte comme butin de monstres. Dans les mots du studio, la plupart des joueurs traitent leur équipement comme un consommable (dossier MMO à succès) **[FAIT]**.
- **EVE** : économie ouverte et largement pilotée par les joueurs. CCP a été le premier studio à embaucher un économiste, en 2007 ([Wikipédia](https://en.wikipedia.org/wiki/Eve_Online)) **[FAIT]**.
- **SWG** : 34 professions au lancement d'après Wikipédia, qui les décompose en « 6 de base et 24 avancées » (6 + 24 = 30 : l'article est incohérent, le chiffre exact reste à confirmer). Presque tous les objets étaient fabriqués par des joueurs, avec une division du travail comparée à la vie réelle ([Wikipédia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies)) **[FAIT]**.

**Mécanisme social.** L'objet a **une origine humaine**. On connaît « le » forgeron, on revient chez lui, il signe ses objets. La **destruction** (butin complet, usure) maintient la demande, donc le besoin des autres.

**Risque pour nous.** Les métiers de Wakfu sont détestés (« sauver le monde et finir à récolter des carottes », dossier Wakfu). Les métiers de Dofus sont tenus par les bots (dossier YouTube Dofus). **L'interdépendance économique ne marche que si l'artisanat est un vrai gameplay** (choix, signature, spécialisation rare) et non une corvée de récolte qu'un bot fait mieux qu'un humain **[ANALYSE]**.

#### 2.6 Housing et lieux de rassemblement

**Faits.**
- WoW a ajouté le housing en deux temps : accès anticipé limité au patch 11.2.7 (2 décembre 2025, niveau de maison plafonné à 5), puis version complète avec quartiers au patch 12.0.0 (20 janvier 2026), avant la sortie de Midnight le 2 mars 2026 ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Player_housing)) **[FAIT]**. Un média (GamingBolt) le salue pour son « sense of community » ([Wikipédia](https://en.wikipedia.org/wiki/World_of_Warcraft:_Midnight)) **[opinion de presse, à pondérer]**.
- Les Havre-Mondes de Wakfu (juin 2013), des villes de guilde construites de zéro et ouvertes aux visiteurs, avec hôtel des ventes, sont unanimement aimés (dossier Wakfu 2012-2018) **[OPINION MAJ.]**.
- Ultima Online avait du logement persistant dès 1997 ; Trammel a ajouté des terrains, et Malas avait de la place pour 1 500 maisons ([Wikipédia](https://en.wikipedia.org/wiki/Ultima_Online)) **[FAIT]**.
- Koster : « Ownership is key ». Posséder quelque chose qu'on ne peut pas emporter crée une barrière au départ.
- Le housing de FFXIV est rare et attribué par loterie (dossier MMO à succès) **[OPINION MAJ.]**.

**Pour nous** : le housing doit être **visible et visitable** (un quartier, pas une instance privée). Il doit être **non rare** (pas de loterie) et **utile** (atelier, boutique de joueur, salle de trophées). Le **quartier de guilde**, à la manière des Havre-Mondes, vaut mieux que la maison individuelle isolée.

#### 2.7 Chat de proximité, emotes, Discord

**Faits et constats.**
- Selon Ducheneaut, le canal général donne une présence même quand peu de gens parlent.
- Les lois rassemblées par Koster citent le « théorème de Dr Cat » (formulé par J C Lawrence) : « The basic medium of multiplayer games is communication ». Le « théorème de Koster » ajoute que les liens sortent du jeu vers d'autres canaux (e-mail, rencontres réelles).
- Sur Wakfu mono-compte, les guildes recrutent sur Discord ([Steam](https://steamcommunity.com/app/215080/discussions/1/4148446223173505658)) **[FAIT]**.

**Position.** **Discord est la couche sociale de facto** : il ne faut pas le combattre, il faut **l'intégrer**. Concrètement :
- lien de guilde vers un serveur Discord ;
- webhooks d'événements (« ta guilde attaque un prisme », « ton percepteur est attaqué ») ;
- **bot Discord officiel** maintenu par un agent IA (recherche de groupe, état de la méta-guerre).

En jeu :
- **chat de carte** (proximité) par défaut, pour que la présence soit locale ;
- **emotes riches** et **messages rapides prédéfinis**, qui donnent du lien sans risque de toxicité et protègent les mineurs ;
- **bulles au-dessus des personnages**, pour que la conversation soit un spectacle.

---

### 3. Mondes politiques et émergents

#### 3.1 EVE Online : la référence, et ses conditions

**Faits** ([Wikipédia](https://en.wikipedia.org/wiki/Eve_Online), [B-R5RB](https://en.wikipedia.org/wiki/Bloodbath_of_B-R5RB)) **[FAIT]** :
- **shard unique** (Tranquility), avec un record de 65 303 comptes simultanés (5 mai 2013) ;
- plus de 500 000 abonnés en février 2013 ;
- corporations avec PDG, rôles et taxes sur les membres, regroupées en alliances ;
- guerres déclarées contre une taxe hebdomadaire ;
- souveraineté territoriale en espace nul (refonte Dominion, décembre 2009).

**CSM.**
- Le conseil a été créé après le scandale T20 de 2007, où un développeur avait donné des plans de construction à une corporation.
- Première élection en mars 2008 : 66 candidats, 9 sièges, nom réel obligatoire.
- CCP doit répondre à chaque demande du conseil.

**B-R5RB (27-28 janvier 2014).**
- Déclencheur : un **paiement de souveraineté oublié**.
- Ampleur : 7 548 personnages, 717 corporations et 55 alliances, 21 heures, environ 11 000 Md d'ISK.
- Couverture presse mondiale.

**Pourquoi ça marche.**
1. **Masse critique énorme** sur un seul shard. Toute action a des milliers de témoins.
2. **Pertes réelles**, donc des enjeux et des histoires.
3. **Infrastructure de pouvoir joueur** : propriété, taxe, guerre, diplomatie.
4. **Contre-pouvoir institutionnel** (le CSM), qui donne confiance après le scandale.

**Limites** :
- l'espionnage et les arnaques font partie du jeu (casse d'une corporation infiltrée pendant près d'un an, banque EBank vidée) ;
- la barrière d'entrée est réputée très haute **[OPINION, connaissance générale]**.

**Transférabilité pour nous** : **faible pour la guerre totale, forte pour les institutions.** On ne peut pas avoir 7 000 joueurs dans une bataille. On peut avoir :
- un **conseil de joueurs élu** dès la bêta (coût de développement quasi nul, effet de confiance fort) ;
- des **enjeux territoriaux concrets** ;
- un **déclencheur humain** (un oubli, une trahison) qui produit des histoires racontables.

#### 3.2 Ultima Online : liberté totale, puis Trammel

**Faits** ([Wikipédia](https://en.wikipedia.org/wiki/Ultima_Online)) **[FAIT]** : le PvP était sans restriction au lancement (1997), parce que les concepteurs voulaient que les joueurs puissent être des méchants. L'extension Renaissance (4 mai 2000) duplique le monde : Trammel, sans PK, avec plus de terrains à bâtir, et Felucca, qui reste PvP. Les abonnés passent de 150 000 (février 2000) à 250 000 (octobre 2000). Le pic est d'environ 250 000 en 2003.

**Lecture.**
- La majorité voulait **le monde sans être la proie**, et la croissance a continué après la séparation. La causalité n'est pas démontrée (l'Asie et d'autres extensions jouent aussi) **[ANALYSE]**.
- Les lois de Koster expliquent le fond. Le PK rapporte plus qu'un monstre, la violence est inévitable, et un monde qui ne satisfait pas les besoins de **conflit, justice et communauté** voit monter l'antisocial (hypothèse de Mike Sellers).
- **Leçon** : le PvP doit être **consenti par zone ou par statut** (Felucca et Trammel, zones rouges et noires d'Albion, alignement de Dofus). Il ne doit jamais être imposé au joueur qui récolte.

#### 3.3 Star Wars Galaxies : le sandbox social et sa destruction

**Faits** ([Wikipédia](https://en.wikipedia.org/wiki/Star_Wars_Galaxies)) **[FAIT]** :
- villes de joueurs avec services (clonage, hôpital, spatioport, cantina) qui s'ajoutent à mesure qu'elles grandissent ;
- maires élus « by ballot box » toutes les trois semaines, qui attribuent les permis de construire ;
- 34 professions.

Les refontes :
- Le *Combat Upgrade* (2005) fait déjà monter les désabonnements.
- La **NGE** (novembre 2005) ramène le jeu à 9 professions avec un combat en temps réel, une semaine après la sortie de l'extension *Trials of Obi-Wan*.
- Les joueurs protestent, Sony rembourse « anyone who asked », puis fermeture le 15 décembre 2011.
- En juillet 2012, John Smedley parle de « stupid decisions » à propos du Combat Upgrade et de la NGE (déclaration relayée par Wikipédia ; l'original est une session de questions-réponses sur une plateforme exclue de nos sources, donc gardé comme simple fait déclaratif).
- L'émulateur SWGEmu (2004+, open source) recrée la version **d'avant le Combat Upgrade** (jusqu'au patch 14.1). Project SWG (2011) a d'abord émulé la version NGE et se concentre désormais sur la version Combat Upgrade (après la première refonte, avant la NGE).

**Lecture.**
- L'**identité sociale** des joueurs (le docteur, l'artisan, le danseur de cantina) était liée aux **professions interdépendantes**. Les supprimer, c'est supprimer leur place dans la société du jeu.
- Vingt ans plus tard, des communautés bénévoles maintiennent la version sandbox. C'est la preuve la plus forte qu'un **monde social interdépendant crée un attachement supérieur au contenu** **[ANALYSE]**.
- **Leçon** : ne jamais refondre de force les rôles sociaux d'une communauté installée. Faire évoluer par **ajout** et par **serveurs ou saisons alternatifs**, pas par remplacement.

#### 3.4 Wakfu : la politique trop tôt, trop vide, trop exploitable

Synthèse issue du dossier Wakfu 2012-2018 (sources JOL [6498](https://www.jeuxonline.info/critique/6498), [5978](https://www.jeuxonline.info/critique/5978), [4743](https://www.jeuxonline.info/critique/4743)).

**Ce qui était promis** : zéro PNJ, gouverneurs élus, lois, impôts, citoyenneté, guerre de nations, écosystème à replanter **[FAIT]**.

**Ce qui s'est passé [OPINION MAJ.]** :
- une politique « trop présente » puis « inutile » ;
- des **votes manipulés par des mules multi-comptes** ;
- un **gouverneur hostile** qui peut pourrir toute une nation ;
- des points de citoyenneté trop faciles à perdre ;
- un écosystème simplifié en « détruire = Stasis, créer = Wakfu ».
- En décembre 2018, la refonte des nations reconnaît que le **monde était trop grand pour la population** **[FAIT]**.

**Pourquoi c'était trop tôt (analyse)** :
1. **Pas de masse critique par entité politique.** 4 nations × plusieurs serveurs donne des électorats de quelques centaines d'actifs, que quelques joueurs organisés contrôlent.
2. **Une identité = un vote, alors qu'un joueur = N comptes.** Le multi-compte casse mécaniquement la démocratie.
3. **Pouvoir sans contre-pouvoir** : pas de destitution rapide, pas de limites aux lois nuisibles. Le coup d'État contre un mauvais régime prévu dans le concept n'a jamais été livré dans une forme utile (voir dossier Wakfu).
4. **La politique imposée à tous** : le joueur qui veut simplement jouer subit les lois.
5. **2012** : pas de Discord, pas de streaming de masse, donc pas de **récit public** de ce qui se passait. La politique était invisible pour qui n'y participait pas.

**Ce qui a fonctionné** : les Havre-Mondes, le roleplay, la communauté francophone soudée **[OPINION MAJ.]**.

#### 3.5 Dofus : alignements, percepteurs, prismes, AvA

**Faits (dossiers Dofus)** :
- **percepteurs** de guilde posés dans le monde, attaquables (refonte en 1.23, avril 2008 : ils ne prennent plus l'XP ni le butin des joueurs) ;
- **prismes** et villages de conquête (1.26, décembre 2008), avec suspension temporaire de la perte d'honneur en combat de prisme pour favoriser la participation ;
- **AvA et alliances** (2.13, juin 2013) ;
- lors des fusions de serveurs Rétro (mars 2020), percepteurs et prismes ont été **supprimés**.

**Lecture.**
- Dofus 1.x est noté 10/10 en social dans notre dossier, car « le social est le contenu ». Les percepteurs et les prismes sont des **objets de guilde dans le monde**, qui produisent des alertes, des défenses et des histoires.
- L'AvA de 2013, en revanche, arrive dans un jeu déjà multi-compte, et des avis de joueurs le décrivent comme un PvP qui privilégie une minorité **[OPINION MAJ.]**.
- **Leçon** : les **ancres territoriales de guilde** (percepteur, prisme) sont un excellent générateur à coût modéré. Mais la défense doit être **jouable de manière asynchrone**. Notre dossier tactique propose des **gambits programmables** pour défendre en étant hors ligne.

#### 3.6 Helldivers 2 : la méta-guerre agrégée

**Faits** ([Wikipédia](https://en.wikipedia.org/wiki/Helldivers_2)) **[FAIT]** :
- les missions des joueurs alimentent des « Major Orders », des missions collectives qui font avancer la Guerre galactique ;
- l'intrigue avance en temps réel selon les Major Orders et les **décisions collectives** (vote pour placer la station spatiale, vote qui a transformé Penta en trou noir) ;
- en juin 2024, les joueurs ont choisi de sauver des enfants sur Vernen Wells plutôt que d'obtenir une arme. Le studio ne s'y attendait pas, et son PDG de l'époque a fait un don réel ;
- Malevelon Creek : environ deux mois de combat, puis une perte de la planète vécue comme un deuil ;
- jeu en ligne ARG Station-81 (mai 2025) ;
- 12 M d'exemplaires au 5 mai 2024, plus de 19 M au 23 octobre 2025.

**Pourquoi c'est la référence pour un indé.**
- Il ne faut **aucune densité locale** : la contribution de chaque escouade de 4 s'**additionne** à l'échelle du serveur.
- Un **maître du jeu humain** produit du récit (communiqués, retournements).
- Les **votes** donnent du pouvoir sans gouverneur nuisible : c'est la masse qui décide, pas un individu.
- Ça marche à 1 000 joueurs comme à 400 000.
- **Limite** : quand les récompenses ou la difficulté sont mal calibrées, la frustration est collective (dossier sandbox) **[OPINION MAJ.]**.

#### 3.7 Conditions de masse critique (synthèse, ESTIMATION argumentée)

| Système | Population minimale **active simultanée** pour être vivant | Pourquoi |
|---|---|---|
| Méta-guerre agrégée (Helldivers) | ~50 | Contribution additive, aucune rencontre nécessaire |
| Event public de zone (FATE) | 5-10 **dans la zone** à l'heure creuse | Sinon l'event échoue ou se fait seul |
| Hôtel des ventes vivant | ~200-300 | Profondeur du carnet d'ordres (Rétro fusionne ses serveurs quand l'économie s'enkyste) |
| Recherche de groupe locale (sans inter-serveur) | ~150 par tranche de niveau ou de contenu | Le Kolizéum de Dofus a souffert de populations trop faibles par serveur |
| Territoires de guilde (percepteurs, prismes) | ≥ 8-10 guildes actives, dont 3-4 rivales | Sinon une seule guilde verrouille la carte |
| Élection et gouvernement par faction | ≥ 300-500 votants **réels** par entité | Sinon une guilde organisée ou des mules prennent le pouvoir (Wakfu) |
| Guerre de nations ouverte (EVE, AvA) | plusieurs milliers | Échelle EVE ; à éviter pour nous |

**Règle déduite** : avec 300 à 1 500 CCU, **2 factions au maximum**, aucune élection à pouvoir individuel nuisible, et des **votes agrégés** ou un **conseil consultatif** plutôt que des gouverneurs.

---

### 4. Multi-compte

#### 4.1 Pourquoi les joueurs multiboxent

- **Efficacité** : une équipe complète optimisée, sans dépendre de personne, et des personnages secondaires pour les métiers. Le wiki Warcraft cite aussi **le défi**, **retrouver la sensation des RPG solo en équipe** et **ne plus dépendre des autres** ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Multiboxing)) **[FAIT]**.
- **Le cercle vicieux** (dossier YouTube Dofus, d'après une créatrice et un vétéran) **[OPINION MAJ.]** : l'abonnement est bon marché, le client léger, le tour par tour permet de gérer 8 fenêtres. Moins il y a de solos disponibles, plus il faut passer au multi. L'abonnement payable en kamas (Ogrines) a fait exploser le phénomène.
- **Le confort** : un multi-compteur affilié trouve les outils d'Unity (suivi automatique, rejoindre automatiquement, changement de fenêtre) « une fature de ouf » et ne rejouera « plus jamais en mono » (dossier YouTube Dofus) **[OPINION MIN. mais révélatrice]**.

#### 4.2 Effets mesurés ou rapportés du mono-compte

- **Wakfu Ogrest (novembre 2023)** : plus de 66 000 préinscrits, moyenne Steam multipliée par 4,8 (+376 %), pic de 2 677 (meilleur mois depuis octobre 2014). Les guildes sont « very relevant » (mars 2024) et recrutent sur Discord. Mais la moyenne Steam est tombée de 1 161 (novembre 2023) à 381 (janvier 2024) puis 300 (février 2024), soit **environ deux tiers à trois quarts des joueurs Steam partis en deux à trois mois** ([SteamCharts](https://steamcharts.com/app/215080)) **[FAIT, vérifié]**.
- **Wakfu Néo (novembre 2025)** : un vétéran parle de « by far the most fun I've ever had playing Wakfu ». Au premier mois, on trouvait des groupes devant presque chaque donjon ; au troisième, c'était « quite a ghost town » ([Steam](https://steamcommunity.com/app/215080/discussions/1/571549822592564984/)) **[OPINION]**. Les chiffres concordent : moyenne Steam de 512 en novembre 2025, 224 en février 2026 ([SteamCharts](https://steamcharts.com/app/215080)) **[FAIT]**.
- **Temporis (Dofus)** : toujours mono-compte, il plaît même aux multi-compteurs « parce qu'il y a du monde » (dossier YouTube Dofus) **[OPINION MAJ.]**.
- **Le revers** : des multi-compteurs et des speedhacks impunis sur les serveurs mono, malgré les signalements. Albion est cité comme modèle d'intransigeance (dossier YouTube Dofus) **[OPINION]**.
- **Effet sur la population totale** : aucune donnée publique avant/après fiable. Ankama ne publie pas le nombre de comptes par joueur **[ZONE D'OMBRE]**.

**Conclusion.** Le mono-compte **recrée de l'entraide quand la densité suit**. Il ne crée pas la densité. Il lui faut un **lancement frais**, des **outils de groupe** et une **modération réelle**.

#### 4.3 Politiques ailleurs

- **WoW** : le multibox est autorisé à la main. L'*input broadcasting* (une touche envoyée à tous les clients) est interdit depuis le 3 novembre 2020, et toute automatisation depuis le 5 mai 2021 ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Multiboxing)) **[FAIT]**.
- **EVE** : multi-compte massivement pratiqué (personnages secondaires de transport, d'éclairage et d'industrie), avec une interdiction de l'*input broadcasting* annoncée vers 2020-2021 **[NON VÉRIFIÉ : page officielle introuvable dans cette passe]**.
- **Albion** : les comptes multiples seraient tolérés, mais le multibox simultané interdit **[NON VÉRIFIÉ : wiki Albion en 403]**.
- **Wakfu** : compagnons payants (décembre 2013) puis mode Héros (jusqu'à 3 personnages contrôlés par un joueur avec Booster), qui « monétisent la solitude » (dossier Wakfu) **[FAIT + ANALYSE]**.

#### 4.4 Alternatives au multi-compte

| Alternative | Exemple | Effet social | Coût pour nous |
|---|---|---|---|
| Compagnons contrôlés par le joueur, dans un seul client | Compagnons de Dofus 2.17, Héros de Wakfu | Résout le solo, mais remplace les amis si c'est trop puissant | Moyen (IA de combat déjà nécessaire) |
| **Doubles asynchrones d'autres joueurs** (on recrute la copie IA du personnage d'un autre joueur, qui gagne une récompense) | Pions de Dragon's Dogma **[connaissance générale]** | **Crée du lien sans être connecté en même temps** (on remercie, on retient le nom, on invite) | Moyen : sérialiser un personnage et ses gambits |
| Mise à l'échelle selon la taille du groupe | GW2, FATE | Le groupe ne pénalise plus | Faible |
| Bonus de groupe humain (butin social, réputation) | Recommandations de FFXIV | Le groupe devient désirable | Faible |
| Groupes fermés à identité forte (2-5) | Group Ironman d'OSRS (octobre 2021) : stockage partagé, échanges seulement entre membres, prestige cosmétique | Liens forts entre amis réels | Faible à moyen |

---

### 5. Sécurité sociale : toxicité, griefing, mineurs, modération

**Faits.**
- **DSA** : les lignes directrices du 14 juillet 2025 visent toutes les plateformes en ligne accessibles aux mineurs, **sauf les micro et petites entreprises** ([Commission européenne](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors)) **[FAIT]**. Les mesures : comptes privés par défaut, blocage et sourdine de n'importe quel utilisateur, pas d'ajout à un groupe sans consentement, mécaniques addictives désactivées par défaut (séries, notifications), pas d'exploitation commerciale (monnaies virtuelles, loot boxes), garde-fous sur les chatbots IA.
- **PEGI** : depuis juin 2026, les achats intégrés et les loot boxes sont pris en compte dans la classification d'âge (dossier Projection) **[FAIT]**.
- **Koster** : l'anonymat désinhibe (« Anonymity is intoxicating »), et chaque grande communauté a une part fixe de perturbateurs (loi de Hanke). Une communauté peu perturbée sait moins gérer les perturbations quand elles arrivent **[FAIT, opinion d'expert]**.
- **FFXIV** : exclusion publique et redevable dans le Novice Network (voir 2.4) **[FAIT]**.

**Toxicité structurelle à désamorcer par le design** :
1. Squat de combats et partage de butin réclamé (vécu par une créatrice sur Dofus 3, dossier YouTube). Solution : **butin individuel** et option « combat fermé ou ouvert ».
2. Vote d'exclusion abusif (WoW). Solution : **vote pondéré par la réputation** et pénalité d'abus.
3. PK sur les récolteurs (UO). Solution : **PvP consenti par zone ou par drapeau**.
4. Gouverneur nuisible (Wakfu). Solution : **pas de pouvoir individuel négatif**, uniquement des votes agrégés.
5. Élitisme d'entrée de guilde (« guildes qui exigent le niveau 190 », dossier YouTube Dofus). Solution : **contenu de guilde à niveau synchronisé**, où le débutant est utile.

**Modération automatisable par agents (ANALYSE, à prototyper)** :
- **Niveau 0, prévention** : messages rapides prédéfinis et emotes pour tous. Le chat libre se débloque par l'âge déclaré ou l'ancienneté du compte et une **confiance mutuelle** (chat libre seulement entre amis confirmés, à la manière de Sky **[NON VÉRIFIÉ]**).
- **Niveau 1, filtre** : classifieur rapide (insultes, données personnelles, liens, sollicitation de mineurs) qui masque le message avant affichage.
- **Niveau 2, agent LLM** : il traite les signalements en lot, avec le contexte (historique, relation entre les joueurs). Il applique des **sanctions graduées et réversibles** (sourdine de 1 h, de 24 h). Il écrit un journal **publié et anonymisé** (transparence à la FFXIV).
- **Niveau 3, humain** (le dev ou des modérateurs bénévoles du conseil) : bannissements définitifs, appels.
- **Anti-bot et anti-multi** : la détection comportementale (rythme d'actions, trajets, horaires) est un bon cas d'usage pour un agent. Chaque sanction doit être **visible** : les joueurs réclament une modération « intransigeante » et visible (dossier YouTube Dofus).
- **Public cible** : notre dossier Projection recommande PEGI 12 « adulte et famille » sans chat libre pour les mineurs, ou un public de 16 ans et plus. Je confirme : **le chat libre ouvert à des enfants n'est pas gérable par un dev solo**, même avec des agents.

---

### 6. Le contre-exemple indé : Brighter Shores (2024-2026)

**Contexte & chiffres [FAIT]** ([SteamCharts](https://steamcharts.com/app/2791440), [Wikipédia](https://en.wikipedia.org/wiki/Brighter_Shores)) :
- Fen Research, conçu par Andrew Gower ;
- accès anticipé le 6 novembre 2024, F2P avec un pass premium, sans microtransactions ;
- pic de 17 084 en novembre 2024 (moyenne de 7 686) ;
- 1 197 de moyenne en janvier 2025, 303 en juin 2025, 184 en janvier 2026, 102 en novembre 2026 (pic du mois : 176) ;
- **-98,7 %** de moyenne mensuelle entre le lancement et novembre 2026.

**Voix des joueurs (avis Steam les plus utiles, anglais)** ([Steam](https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&filterLanguage=english)) :
- « super unsocial » (3,3 h, 217 votes utiles). Les joueurs disparaissent dès qu'on quitte une pièce minuscule, et « Nobody talks » **[OPINION MAJ.]** ;
- dans la même pièce, on retrouve des gens complètement différents, ou personne. Il n'y a « no party system and no shared content » (664 h, 132 votes utiles) **[OPINION MAJ.]** ;
- même un avis positif (173 h, 242 votes utiles) concède qu'on ne peut « form a grp or do anything together with others », réclame des échanges entre joueurs et des guildes **[OPINION]** ;
- autres reproches : progression remise à zéro entre épisodes, pas d'objectifs à long terme.

**Lecture.** Brighter Shores avait la **légitimité** (le créateur de RuneScape), le **pic** et le **modèle économique éthique**. Il est mort de **trois absences sociales** :
1. des **instances minuscules et instables**, donc pas de visages familiers ;
2. **aucun système de groupe** ;
3. **aucun contenu partagé**.

Pour un tactical MMO indé qui découpe naturellement le monde en cartes (comme Dofus), **c'est le risque n°1**.

---

### Tableau des piliers (focalisé « architecture sociale »)

Notes sur 10, données par moi, à partir des faits et opinions ci-dessus, pour l'époque de référence de chaque jeu.

| Pilier | EVE | UO (1997-2003) | SWG pré-NGE | Wakfu 2012-18 | Dofus 1.x | WoW (LFD) | FFXIV | GW2 | Albion | Helldivers 2 | Brighter Shores |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Level design & monde (densité) | 8 (shard unique) | 7 | 7 | 4 (monde trop grand) | 8 | 6 (layering) | 7 | 9 (megaserver) | 7 | n/a | 2 (pièces) |
| Conception (interdépendance) | 9 | 7 | 10 | 6 | 9 | 5 | 6 | 4 (douce) | 9 | 7 | 2 |
| Économie | 10 | 8 | 9 | 5 | 8 | 5 | 6 | 6 | 10 | n/a | 3 |
| Social, guildes | 9 | 8 | 9 | 5 | 10 | 6 | 8 | 6 | 8 | 7 | 1 |
| Gestion live & communication | 7 (CSM) | 6 | 1 (NGE) | 4 | 6 | 7 | 9 | 7 | 7 | 9 (MJ) | 4 |
| Onboarding social | 3 | 4 | 6 | 4 | 7 | 8 | 10 (mentors) | 9 | 5 | 9 | 4 |
| Sécurité (toxicité, grief) | 4 (arnaques assumées) | 3 puis 7 (Trammel) | 6 | 3 (gouverneurs, PK) | 4 | 5 (vote kick) | 9 | 8 | 5 | 7 | 6 |

**Ce qui tire vers le haut, partout** : un monde partagé dense, des rôles complémentaires, des objets de guilde dans le monde, des institutions joueurs, un récit collectif.
**Ce qui tire vers le bas, partout** : la dispersion (trop de serveurs ou de cartes), l'anonymat inter-serveur, le pouvoir individuel nuisible, le multi-compte, les refontes imposées.

---

## Patterns transversaux

1. **Présence avant interdépendance.** Le joueur doit **voir** les autres (public, spectacle) avant de **dépendre** d'eux. Un monde vide ne se rattrape pas avec de l'interdépendance (Brighter Shores, Wakfu EN).
2. **La densité est une décision d'architecture, pas de marketing.** Les remèdes se ressemblent tous : megaserver de GW2, fusions de Wakfu en 2020 et de Throne and Liberty le 14 février 2025 (de 107 à 25 serveurs « due to sparse population density », [Wikipédia](https://en.wikipedia.org/wiki/Throne_and_Liberty)), refonte des nations de Wakfu. Il vaut mieux **commencer petit et dense** puis **agrandir**, plutôt que l'inverse.
3. **Les serveurs frais créent des pics, pas des bases.** Ogrest, Néo, Temporis, Pionniers : divisés par 2 à 4 en 2 à 3 mois (moyenne Steam de Wakfu divisée par 3,9 en trois mois après Ogrest, par 2,3 après Néo). Ce qui retient au mois 3, c'est la **guilde** et les **visages familiers**.
4. **Le multi-compte et l'outil inter-serveur anonyme sont deux formes du même mal** : on obtient le groupe **sans relation**.
5. **Les institutions de joueurs donnent confiance, le pouvoir individuel donne du grief.** CSM d'EVE et votes de Helldivers d'un côté ; gouverneurs de Wakfu de l'autre.
6. **La perte et le conflit soudent, à condition d'être consentis.** Albion (zones), UO (Trammel) et EVE (espace nul) suivent cette règle.
7. **On ne retire jamais un rôle social.** SWG avec la NGE, Dofus avec la suppression des percepteurs à la fusion de Rétro.
8. **Le social sort du jeu.** Discord, YouTube, les ARG (Station-81). Il faut l'outiller, pas le subir (Koster : les liens deviennent réels).
9. **Les petites cellules durent.** Guilde médiane de 6, noyau de 5 à 15, Group Ironman de 2 à 5. Le contenu doit fonctionner pour ces tailles.
10. **La modération visible fait partie du contrat social.** Les joueurs de Dofus réclament une modération « à la Albion » et l'exclusion publique du Novice Network de FFXIV crée de la confiance.

---

## Leçons concrètes pour notre tactical MMORPG

### Catalogue des « générateurs de lien social »

Coût de développement : **F** = faible (moins de 2 semaines-agent), **M** = moyen, **É** = élevé. La population minimale est en CCU global, à l'heure creuse. Ce sont des **estimations**.

| # | Générateur | Coût | Pop. min | Effet principal | Priorité |
|---|---|---|---|---|---|
| 1 | **Hubs obligatoires** (banque, hôtel des ventes, zaaps et ateliers au même endroit), avec bulles de chat et emotes | F | 30 | Présence, troisième lieu | **Lancement** |
| 2 | **Combats spectables et joignables** (voir un combat en cours, le regarder, entrer en renfort) | M | 50 | Spectacle, entraide spontanée | **Lancement** |
| 3 | **Events publics de zone** (FATE tactique, « combat ouvert » à barre de vie commune, entrée à chaque round) | M | 50 (5-10 dans la zone) | Coopération sans friction | **Lancement** |
| 4 | **Méta-guerre agrégée hebdomadaire** (Major Orders), votes collectifs, MJ IA supervisé qui écrit les communiqués | M | 50 | Récit commun, sentiment d'appartenance | **Lancement** |
| 5 | **Recherche de groupe locale avec réputation** (même monde, profil, recommandations, rendez-vous physique, liste « déjà joué avec ») | M | 150 | Groupe sans anonymat | **Lancement** |
| 6 | **Recommandations / réputation positive** (à la FFXIV), visibles sur le profil | F | 30 | Normes positives | **Lancement** |
| 7 | **Réseau novice + mentors** (canal plafonné, mentor par réputation, exclusion publique) | F | 100 | Onboarding, habitués | **Lancement** |
| 8 | **Doubles asynchrones** (recruter la copie IA d'un autre joueur ; le propriétaire gagne de la réputation et une petite récompense ; bouton « remercier ») | M | 30 | Lien sans synchronie, solution au solo | **Lancement** |
| 9 | **Compagnons du joueur** (gambits) pour le solo, **plafonnés** pour que le groupe humain reste meilleur | M | 0 | Jouable à faible population | **Lancement** |
| 10 | **Guildes 5-50 avec contenu à niveau synchronisé**, journal d'activité, intégration Discord (webhooks, bot officiel) | M | 100 | Rétention mois 3+ | **Lancement** |
| 11 | **Artisanat signé et spécialisé** (objets signés, recettes rares exclusives, commandes entre joueurs), usure des équipements | M | 200 | Interdépendance économique | V1 |
| 12 | **Quartiers de guilde visitables** (Havre-Mondes), ateliers, salle de trophées | É | 200 | Propriété, fierté, rassemblement | V1 |
| 13 | **Ancres territoriales de guilde** (percepteur / prisme) défendues de manière asynchrone par gambits, attaque consentie en zone dédiée | É | 300 (≥ 8 guildes) | Conflit, histoires | V1-V2 |
| 14 | **Conseil de joueurs élu** (consultatif, publié), sondages de contenu à la OSRS | F | 300 | Confiance, appropriation | Bêta |
| 15 | **Groupes fermés à identité** (« compagnie » de 2-5 amis, coffre partagé, prestige cosmétique) | F | 0 | Liens forts entre amis réels | V1 |
| 16 | **Saisons ou serveurs frais** (règles modifiées, départ commun, fusion en fin de saison) | M | 500 | Pics de réactivation | V1+ |
| 17 | **Factions (2 au plus) et alignement consenti** | M | 800 | Identité de groupe, rivalité | V2 |
| 18 | **Gouvernance à pouvoir réel** (taxes, lois) | É | 2 000+ | Monde politique | **Pas avant masse critique** |

### Structure du monde recommandée (pour 300 à 1 500 CCU)

- **Un seul monde logique** (shard unique), au moins par grande langue. Idéalement un shard **FR-EN commun**, avec des **canaux de langue** et un placement de carte qui privilégie la langue. Les serveurs anglophones vides de Wakfu sont l'avertissement.
- **Taille du monde au lancement, règle de calcul (ESTIMATION)** : `cartes de contenu ouvertes ≈ CCU à l'heure creuse / 8`. Exemple : 300 CCU de pic, donc environ 100 à l'heure creuse, donc environ **12 à 15 cartes de contenu actives**, plus 2 hubs. Le monde s'**agrandit par paliers** (nouvelles régions débloquées par la méta-guerre) quand la population le justifie, et jamais l'inverse. Le contenu « fermé » n'est pas perdu : il devient le **récit** d'une conquête collective.
- **2 à 3 hubs** (une capitale et un ou deux avant-postes). Tous les services utiles y sont concentrés. Pas de « havre-sac de poche » qui permette de ne jamais y passer : le dossier Dofus 2 note la nostalgie du « il fallait marcher ».
- **Canaux dynamiques de carte**, façon megaserver : un plafond par carte, l'ouverture d'un canal seulement au-delà, et un placement pondéré (guilde, amis, langue, « déjà croisés »).
- **Densité visée (ESTIMATION à valider en test)** : en hub, **au moins 10 à 20 autres joueurs visibles** ; en zone de contenu, **au moins 1 à 3 autres joueurs ou combats visibles** ; et un **partenaire de groupe en moins de 2 minutes** pour le contenu principal.
- **Heures creuses** : events et Major Orders **calés sur les pics** (soirées FR). Pendant les creux, les doubles asynchrones prennent le relais.

### Position argumentée sur le multi-compte

**Position : un joueur = un personnage actif dans le monde. Ni multibox ni outil de multi. Le solo est rendu viable par des compagnons et des doubles asynchrones.**

Arguments :
1. **Social** : le multi-compte est la première cause de solitude citée dans les dossiers Dofus et Wakfu, et il casse toute mécanique de vote ou d'élection.
2. **Économique** : il gonfle bots et RMT et pousse vers l'Ogrine-isation. Les revenus qu'il génère (plusieurs abonnements) sont un piège : Ankama ne s'en est jamais sorti.
3. **Technique et solo dev** : un client unique par joueur simplifie l'anti-bot. Toute « session concurrente » devient un **signal d'alerte** pour l'agent de modération.
4. **Le besoin réel derrière le multi** (jouer une équipe, ne pas dépendre des autres) est satisfait **dans le jeu** par les compagnons à gambits. C'est d'ailleurs le cœur du plaisir tactique, comme l'a reconnu le wiki Warcraft : « retrouver la sensation des RPG en équipe ».

Garde-fous :
- les compagnons sont **plafonnés** (pas de butin rare en solo pur, ou un butin moindre), pour que **le groupe humain reste meilleur sans être obligatoire** ;
- des **comptes secondaires** sont autorisés pour l'artisanat ou la vente, mais **jamais connectés en même temps** dans le monde ;
- les **sanctions** sont visibles et publiées ;
- **communication honnête** dès le jour 1. La règle est écrite dans la charte et ne change jamais : la zone grise d'Ankama est la pire option.

### À faire / à éviter / idées à voler

**À faire**
- Concevoir **pour la co-présence** : combats regardables, apparence lisible, bulles de chat, hubs.
- **Mesurer la densité** dès l'alpha : joueurs visibles par carte, temps pour trouver un groupe, part du temps en groupe (la métrique de Ducheneaut).
- Mettre en place un **conseil de joueurs** et des **sondages** dès la bêta.
- Intégrer **Discord officiellement**.

**À éviter**
- Des instances minuscules et volatiles (Brighter Shores).
- Un monde trop grand au lancement (Wakfu).
- Un pouvoir politique individuel (Wakfu).
- La recherche de groupe anonyme et téléportée.
- Un PvP imposé aux non-combattants.
- Une refonte qui supprime un rôle social (SWG).
- Le chat libre ouvert aux enfants.

**Idées à voler**
- Placement pondéré du megaserver (GW2).
- FATE avec prérequis en chaîne (FFXIV).
- Novice Network avec exclusion publique (FFXIV).
- Recommandations comme réputation (FFXIV).
- Group Ironman (OSRS).
- Major Orders et votes (Helldivers 2).
- CSM (EVE).
- Le « paiement oublié » comme déclencheur de conflit (EVE).
- Zones de risque consenti (UO, Albion).
- Havre-Mondes (Wakfu).
- Percepteurs (Dofus).
- Pions asynchrones (Dragon's Dogma).

---

## Zones d'ombre

- **Quota de recherche web épuisé** : aucune nouvelle requête n'a pu être lancée pendant ce dossier. Seules des pages connues ont été lues. Il manque donc des **voix directes de joueurs** sur les forums officiels (forum Ankama sur les gouverneurs, forums EVE, Albion, GW2), sur X et dans des transcripts YouTube spécifiques (EVE, SWG, UO).
- **Steinkuehler & Williams (2006)** : article original inaccessible (403). Seul le résumé de Wikipédia a été utilisé. La distinction bridging/bonding n'est pas vérifiée.
- **Nick Yee (Daedalus Project, Quantic Foundry)** : données sur l'usure des chefs de guilde et l'évolution de la motivation sociale non relues.
- **Déclarations de Blizzard** sur l'effet du Dungeon Finder sur la communauté : non vérifiées.
- **Politiques multi-compte d'EVE et d'Albion** : non vérifiées (pages en 404 ou 403).
- **Effet chiffré du mono-compte sur la population totale de Dofus ou Wakfu** : aucune donnée publique (nombre de comptes par joueur inconnu).
- **ESO megaserver, WoW layering, housing de FFXIV, système de confiance du chat de Sky** : décrits de mémoire, non relus.
- **Dragon's Dogma (pions)** : mécanique citée de mémoire, non relue.
- **Seuils de masse critique et règles de calcul** (cartes ≈ CCU creux / 8, densités visées) : **estimations** de ma part, à valider en alpha par télémétrie.
- **Comportement d'un megaserver à 300 CCU** : aucun cas documenté à si petite échelle.

---

## Verification (2026-12-03)

> Passe de fact-checking adversarial. Les 8 affirmations jugées les plus structurantes pour nos décisions ont été confrontées à la source primaire (relue le 3-4 décembre 2026). Le quota de recherche web s'est épuisé pendant cette passe : seules des lectures directes d'URL ont été possibles, sans nouvelles requêtes. Aucune source Reddit ni ResetEra n'était citée dans le dossier, donc rien à retirer. Une seule déclaration (John Smedley, 2012) provient à l'origine d'une plateforme exclue : elle est conservée comme fait déclaratif relayé par Wikipédia et signalée.

| # | Affirmation testée | Source relue | Verdict | Correction |
|---|---|---|---|---|
| 1 | « Alone Together » : guilde médiane 6, 90e centile 35, 66 % en guilde (90 % au-delà du niveau 43), noyau de 37 % à 12 %, 22,8 min contre 154 min, +43 % de groupe en guilde, ceux qui ne se groupent jamais montent plus vite | [PDF Ducheneaut et al.](http://www.nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf), texte extrait | **CONFIRMÉ** pour tous les chiffres | **Précisé** : le TL;DR disait « 30 à 40 % du temps en groupe jusqu'au niveau 55 ». En réalité, la moyenne tous niveaux est de 25 % (PvE) à 30 % (PvP). 30-40 % est l'écart entre classes. Le plafond est d'environ 40 %, et plus de 50 % à partir du niveau 59. La mortalité de 21 % se mesure entre une semaine de juin et une semaine de juillet. |
| 2 | Brighter Shores : pic de 17 084, puis 102 de moyenne en novembre 2026 (-98,7 %) | [SteamCharts](https://steamcharts.com/app/2791440) | **CONFIRMÉ** (7 685,5 → 102,24, soit -98,7 %) | Aucune. Les citations des avis Steam (« super unsocial », 3,3 h, 217 votes ; « no party system and no shared content », 664 h, 132 votes) sont exactes. Attention : l'avis le plus cité vient d'un joueur à 3,3 h seulement. |
| 3 | Wakfu Ogrest : meilleur pic Steam depuis 2014, population divisée par 2 à 3 en trois mois | [SteamCharts Wakfu](https://steamcharts.com/app/215080) | **PARTIELLEMENT RÉFUTÉ** | Le pic de 2 677 est le meilleur **depuis octobre 2014** (3 451) : exact. Mais la chute a été **sous-estimée** : moyenne de 1 161 → 381 (÷3 en 2 mois) → 300 (÷3,9 en 3 mois). Néo (novembre 2025) : 512 → 224 en février 2026 (÷2,3). Corrigé dans le TL;DR, la chronologie, la section 4.2 et le pattern 3. |
| 4 | Megaserver de GW2 : « weighted load balancer for players », annoncé le 2 avril 2014, actif le 15 avril, placement selon groupe, guilde, langue, monde d'origine | [ArenaNet](https://www.guildwars2.com/en/news/introducing-the-megaserver-system/) | **CONFIRMÉ** | Aucune. |
| 5 | EVE : record de 65 303 (5 mai 2013), CSM 2008 (66 candidats, 9 sièges), B-R5RB 7 548 personnages, 717 corporations, 55 alliances, 21 h, environ 11 000 Md d'ISK, 300 000 à 330 000 $ | [Wikipédia EVE](https://en.wikipedia.org/wiki/Eve_Online), [B-R5RB](https://en.wikipedia.org/wiki/Bloodbath_of_B-R5RB) | **CONFIRMÉ** | Nuance : 7 548 est un total (« over »), dont 6 058 dans le système et un pic de 2 670 simultanés. Le « paiement oublié » pourrait aussi venir d'un bug ou d'un sabotage (le commandant affirmait avoir activé le paiement automatique). |
| 6 | Ultima Online : Trammel et Felucca le 4 mai 2000, abonnés de 150 000 (février 2000) à 250 000 (octobre 2000) | [Wikipédia UO](https://en.wikipedia.org/wiki/Ultima_Online) | **CONFIRMÉ** | La causalité Trammel → croissance reste **non prouvée** (déjà signalé). Le chiffre de 250 000 en octobre 2000 vient d'une source CNET citée par Wikipédia. |
| 7 | Star Wars Galaxies : 34 professions, NGE en novembre 2005 avec 9 professions, remboursements, fermeture le 15 décembre 2011 ; SWGEmu et Project SWG recréent la version d'avant les refontes | [Wikipédia SWG](https://en.wikipedia.org/wiki/Star_Wars_Galaxies) | **PARTIELLEMENT RÉFUTÉ** | Les dates sont exactes. « 34 professions = 6 de base + 24 avancées » est incohérent dans la source (6 + 24 = 30). **Project SWG** ne recrée pas la version d'avant les refontes : il a émulé la NGE, puis la version Combat Upgrade. Seul SWGEmu vise la version pré-Combat Upgrade. Corrigé. |
| 8 | Lois de Koster : « Ideal community size is no larger than 250 », « Communication is the basic medium », « loi de Baron » | [Koster](https://www.raphkoster.com/games/laws-of-online-world-design/the-laws-of-online-world-design/) | **PARTIELLEMENT RÉFUTÉ** | La citation sur les 250 est exacte. « The basic medium of multiplayer games is communication » est le **théorème de Dr Cat** (J C Lawrence), pas Koster, et la formulation était inversée. « Hate is good » est le **théorème de Baron** (Jonathan Baron). Corrigé. |

**Vérifications complémentaires** (hors des 8 principales) :
- **Housing de WoW** : **RÉFUTÉ dans sa formulation**. Le housing n'est pas arrivé avec Midnight le 2 mars 2026. Accès anticipé limité au patch 11.2.7 (2 décembre 2025), version complète au patch 12.0.0 (20 janvier 2026) ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Player_housing)). Corrigé.
- **FATE de FFXIV** : nombre de participants illimité et synchronisation au-delà de +5 niveaux confirmés. Les prérequis des FATE de boss vont de **1** à 4 FATE et/ou une météo, pas de 2 à 4. Corrigé.
- **Novice Network** (512 = 100 mentors + 412 nouveaux, 1 500 recommandations, 1 000 donjons, exclusion publique) : **CONFIRMÉ**. Précision : la perte du statut de pousse demande 300 h **et** la quête « The Coming Dawn » (fin de l'après-Endwalker) ; un mentor de combat doit aussi avoir une quête de rôle DPS.
- **Dungeon Finder** (patch 3.3, 8 décembre 2009, débuff de 30 min, hotfix du 18 février 2011 : 4 votes, pénalité de 45 min portée à 2 h) : **CONFIRMÉ** (le wiki signale que la page est en partie datée).
- **Multibox WoW** (3 novembre 2020, 5 mai 2021) : **CONFIRMÉ**.
- **Group Ironman d'OSRS** (6 octobre 2021, 2 à 5 joueurs, échanges seulement au sein du groupe, stockage partagé de 80 à 200 places) : **CONFIRMÉ**.
- **Helldivers 2** (12 M au 5 mai 2024, plus de 19 M au 23 octobre 2025, Vernen Wells le 11 juin 2024, don de Johan Pilestedt à Save the Children, Station-81 le 9 mai 2025) : **CONFIRMÉ**.
- **DSA** (14 juillet 2025, exclusion des micro et petites entreprises, liste des mesures) : **CONFIRMÉ**.
- **Throne and Liberty** (de 107 à 25 serveurs, 14 février 2025) : **CONFIRMÉ** par Wikipédia.
- **Albion** (guildes jusqu'à 300, butin complet en zones rouges et noires, tout l'équipement fabriqué par des joueurs) : **CONFIRMÉ**. Le « marché noir » n'est pas mentionné par Wikipédia : il repose seulement sur le dossier interne.
- **Citations Steam de Wakfu** (« very relevant », 14 mars 2024 ; « You won't find people to play with on either server », 21 février 2024 ; « most fun… ghost town », à propos de Néo) : **CONFIRMÉES**, avec leurs dates.

**Toujours non vérifié après cette passe** : les préinscriptions (66 000 pour Ogrest, 64 497 pour Néo, 344 000 pour les Pionniers de Dofus 3) ; la citation des forums Blizzard « Retail est un bon jeu, Classic HC ressemble à un MMORPG » ; les politiques multi-compte d'EVE et d'Albion ; le chat restreint de Sky ; les pions de Dragon's Dogma ; la déclaration de Blizzard sur l'effet du Dungeon Finder. Ils restent marqués comme tels dans le corps du texte ou dans les Zones d'ombre.

---

## Sources

- https://warcraft.wiki.gg/wiki/Player_housing
- https://en.wikipedia.org/wiki/Throne_and_Liberty
- https://steamcharts.com/app/215080
- http://www.nickyee.com/pubs/Ducheneaut,%20Yee,%20Nickell,%20Moore%20-%20Alone%20Together%20(2006).pdf
- https://en.wikipedia.org/wiki/Third_place
- https://en.wikipedia.org/wiki/Dunbar%27s_number
- https://www.raphkoster.com/games/laws-of-online-world-design/the-laws-of-online-world-design/
- https://www.guildwars2.com/en/news/introducing-the-megaserver-system/
- https://ffxiv.consolegameswiki.com/wiki/FATE
- https://ffxiv.consolegameswiki.com/wiki/Novice_Network
- https://warcraft.wiki.gg/wiki/Dungeon_Finder
- https://warcraft.wiki.gg/wiki/Multiboxing
- https://oldschool.runescape.wiki/w/Group_Ironman_Mode
- https://en.wikipedia.org/wiki/Eve_Online
- https://en.wikipedia.org/wiki/Bloodbath_of_B-R5RB
- https://en.wikipedia.org/wiki/Ultima_Online
- https://en.wikipedia.org/wiki/Star_Wars_Galaxies
- https://en.wikipedia.org/wiki/Albion_Online
- https://en.wikipedia.org/wiki/Helldivers_2
- https://en.wikipedia.org/wiki/World_of_Warcraft:_Midnight
- https://en.wikipedia.org/wiki/Brighter_Shores
- https://steamcharts.com/app/2791440
- https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&filterLanguage=english
- https://steamcommunity.com/app/215080/discussions/1/4148446223173505658
- https://steamcommunity.com/app/215080/discussions/1/571549822592564984/
- https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors
- https://www.jeuxonline.info/critique/6498
- https://www.jeuxonline.info/critique/5978
- https://www.jeuxonline.info/critique/4743
- Dossiers internes réutilisés (et leurs sources) : `01-ankama/dofus-1-genese-2004-2009.md`, `01-ankama/dofus-2-fracture-2009-2015.md`, `01-ankama/dofus-2015-2026-touch-retro-unity.md`, `01-ankama/wakfu-2012-2018.md`, `01-ankama/wakfu-2018-2026.md`, `02-succes/mmo-succes-renaissances.md`, `02-succes/sandbox-survie-coop.md`, `04-tendances/projection-2026-2031-et-public-francophone.md`, `07-youtube/dofus.md`
