# Faisabilité d'un MMO par un dev solo (+ agents IA) : cas d'étude et opérations

> **Périmètre** : petites équipes qui ont lancé et/ou maintenu un MMO (RuneScape à ses débuts, Brighter Shores, Tibia, Haven & Hearth, Wurm Online, Project: Gorgon, Dofus 1.0, Albion Online, BitCraft), un solo non-MMO (Kenshi), un jeu multijoueur « 100 % fait à l'IA » (fly.pieter.com) et les serveurs privés (Dofus 1.29). Volet opérations : anti-bot, modération, coûts serveur, live-ops, RGPD/DSA, paiements, support, communauté. Questions finales : que confier aux agents ? quelle taille de lancement viser ?
> **Période couverte** : 1997 → décembre 2026.
> **Méthode** : lecture directe de sources primaires ou quasi primaires (SteamCharts, pages Steam et avis Steam, sites officiels, wikis de fans, Wikipédia pour les faits datés, GitHub, pages tarifaires, CNIL, Commission européenne).
> **Limite importante** : le budget de recherche web (WebSearch) de cette exécution était **épuisé dès le départ** (partagé avec les autres agents du workflow). Je n'ai donc pas pu lancer de requêtes de recherche. J'ai seulement pu lire directement environ 35 URL connues avec WebFetch. Conséquence : peu de voix de joueurs issues des forums, de X ou de YouTube. La voix des joueurs vient surtout des avis Steam de Brighter Shores. Les éléments tirés de ma connaissance générale, sans vérification dans cette session, sont marqués **[non revérifié]**. Aucune donnée de Reddit ni de ResetEra.
> **Date** : 2026-12-03.
> **Légende** : **FAIT** = sourcé ; **OPINION MAJ./MIN.** = opinion majoritaire ou minoritaire de joueurs ; **ANALYSE** = mon interprétation.

---

## TL;DR

- **Un MMO fait par 1 à 4 personnes, c'est possible. C'est même la norme historique.** RuneScape a été créé par Andrew Gower avec l'aide de son frère Paul, depuis la maison familiale (beta publique le 4 janvier 2001). Tibia a été lancé en 1997 par 4 étudiants. Dofus était un projet de 3 fondateurs, dans un studio d'une dizaine de personnes en 2003. Wurm Online a été lancé par 2 amis (dont Notch) et ne comptait que 2 employés connus en 2011. Project: Gorgon est porté par un couple de vétérans. **FAIT.**
- **Ce qui est rare, c'est de grossir.** Les petits MMO qui durent vivent avec **100 à 300 joueurs simultanés sur Steam** : Wurm Online à environ 115-180, Project: Gorgon à environ 150 avant sa 1.0, Haven & Hearth à 210 en ligne lors de ma lecture. Ils survivent parce qu'ils coûtent presque rien à faire tourner et que leurs joueurs paient. **FAIT + ANALYSE.**
- **Le pic de lancement ne garantit pas la rétention.** Brighter Shores, du créateur de RuneScape, a culminé à **17 084** joueurs simultanés en novembre 2024. Deux ans plus tard, il tourne autour de **100 joueurs en moyenne** (environ −99 %). Ses avis Steam sont « Mixtes » (67 % sur 8 591) et les avis récents tombent à 45 % (mais sur seulement 20 avis en 30 jours, échantillon faible). Project: Gorgon a fait **4 114** au pic de sa 1.0 (février 2026), puis environ 228 de moyenne en novembre 2026, toujours en baisse mois après mois. **FAIT.**
- **Pourquoi Brighter Shores a chuté** (avis Steam, **OPINION MAJ.**) : pas d'objectifs ni d'endgame, jeu « quasi instancié » donc très peu social, pas d'échange entre joueurs ni de groupes au lancement, trop de menus. La leçon : un MMO dont on a retiré le « M » perd ses joueurs, même avec le nom de Gower dessus.
- **Le bot est la menace numéro 1 pour un MMO à économie de joueurs, encore plus en tour par tour.** Lors du « Bot Nuke » du 25 octobre 2011, Jagex a annoncé avoir « récemment » banni plus de 1,5 million de bots (sur une période, pas en une seule journée). Tibia lance une détection automatique environ une fois par mois, puis a ajouté BattlEye (anti-triche noyau) en 2017. Dofus a lancé les Ogrines pour casser la vente de kamas. **FAIT.** Un combat tactique sur grille est déterministe et lisible par une machine, donc *très facile à botter*. L'anti-bot doit être une contrainte de **game design**, pas seulement un outil technique. **ANALYSE.**
- **Le coût serveur n'est pas le problème.** Un serveur dédié Hetzner AX42 (8 cœurs, 64 Go, trafic illimité) coûte **99 €/mois HT** (plus 49 € de frais d'installation unique ; prix « à partir de », relevé en décembre 2026). Un MMO tactique au tour par tour consomme peu de CPU et de bande passante. Un ou deux serveurs suffisent probablement pour plusieurs milliers de joueurs simultanés **[estimation, à valider par test de charge]**. Le vrai coût est **humain** : support, modération, anti-fraude, live-ops.
- **L'outillage 2026 change la donne pour un solo.** SpacetimeDB est une base de données qui sert aussi de serveur, avec des modules en Rust, C#, TypeScript ou C++. Le backend entier de BitCraft Online tourne dessus. Nakama (Apache-2.0) fournit l'authentification, le chat, les guildes, les classements et la validation d'achats. fly.pieter.com, un jeu multijoueur annoncé « 100 % fait avec l'IA » (Three.js + Cursor), vend un avion à 29,99 $ et des emplacements publicitaires. **FAIT.**
- **Paiements et conformité** : Paddle joue le rôle de *Merchant of Record* (il collecte et reverse la TVA mondiale) pour 5 % + 0,50 $ par transaction. Steam Direct coûte 100 $ par application, récupérables à partir de 1 000 $ de revenu. Pour le RGPD, la CNIL propose un plan en 4 actions principales. Le DSA impose un signalement, une explication des sanctions et un appel, avec des « obligations allégées » pour les micro et petites entreprises. **FAIT.**
- **Modèle économique gagnant pour les petits MMO** : jeu acheté ou démo gratuite plafonnée, puis abonnement VIP optionnel, sans pay-to-win. Exemples : Project: Gorgon (24,50 € + VIP 9,99 €), Wurm (le premium lève le plafond de compétences), RuneScape (abonnement membres dès février 2002), Brighter Shores (Premium Pass, sans microtransactions). **FAIT.**
- **Taille de lancement recommandée** (**ANALYSE**) : un **mégaserveur unique**, conçu pour 500 à 3 000 joueurs simultanés et capable de monter à 10 000+. Lancement en vagues fermées pour éviter le pic puis l'effondrement. Viser d'abord une **rétention à J30 de 25 % ou plus** sur 300 à 1 000 joueurs payants. Le volume vient ensuite.
- **À confier aux agents** : génération de contenu et équilibrage par simulation, détection de bots (analyse comportementale hors ligne et bannissements par vagues différées), modération du chat en premier filtre, support de niveau 1, gestion des incidents et SRE, notes de patch et communication multilingue, analytics et rapports. **L'humain (toi) garde** les sanctions définitives contestées, l'argent, la vision et la voix publique.

---

## Chronologie & chiffres clés

| Année | Jeu / événement | Équipe à l'origine | Chiffre clé | Source |
|---|---|---|---|---|
| 1995-1997 | Tibia (CIP Productions) | 4 étudiants (Lübke, Payer, Schlott, Vogler) | 1er serveur en janvier 1997 (sortie listée au 7/01/1997) ; record de 64 028 joueurs simultanés (28/11/2007, confirmé par le « Overall Maximum » de tibia.com) | [Wikipédia Tibia](https://en.wikipedia.org/wiki/Tibia_(video_game)), [tibia.com](https://www.tibia.com/community/?subtopic=worlds) |
| 1998-2001 | RuneScape (DeviousMUD) | Andrew Gower, aidé de Paul Gower | Beta publique le 4/01/2001 depuis la maison familiale ; client Java dans le navigateur | [Wikipédia RS Classic](https://en.wikipedia.org/wiki/RuneScape_Classic) |
| 2001 | CipSoft GmbH créée (8 juin 2001) ; comptes premium Tibia **[date du premium non revérifiée : absente de la page CipSoft]** | 4 fondateurs | Modèle free-to-play + premium mensuel | [Wikipédia CipSoft](https://en.wikipedia.org/wiki/CipSoft) |
| 2001-2002 | Jagex formalisée (décembre 2001) ; abonnement RS | Gower ×2 + C. Tedder | Abonnement membres le 27/02/2002 (2 000 abonnés la 1re heure, 5 000 la 1re semaine) ; 29 employés en décembre 2003 | [Wikipédia Jagex](https://en.wikipedia.org/wiki/Jagex) |
| 2001-2004 | Dofus (Ankama, Roubaix) | 3 fondateurs ; environ 10 employés en 2003 | Beta en octobre 2003 (environ 80 000 testeurs) ; sortie FR le 1/09/2004 ; Flash | [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus), [EN](https://en.wikipedia.org/wiki/Dofus), [Ankama](https://fr.wikipedia.org/wiki/Ankama) |
| 2003-2006 | Wurm Online | Rolf Jansson + Markus Persson | Alpha/beta en 2003 ; Java/OpenGL ; 2 employés connus en 2011 | [Wikipédia Wurm](https://en.wikipedia.org/wiki/Wurm_Online) |
| 2005-2011 | Dofus au sommet | environ 450 employés vers 2010 | 450 000 joueurs (2005) ; environ 3 M de joueurs, 500 000 abonnés (2011) ; CA d'environ 45 M€ (2010) | Wikipédia FR Dofus / Ankama |
| 2006-2013 | Kenshi (solo) | Chris Hunt seul, vigile à mi-temps | Environ 12 ans de dev, d'abord en solo ; petite équipe à partir de 2013 | [Wikipédia Kenshi](https://en.wikipedia.org/wiki/Kenshi_(video_game)) |
| 2011 (25 oct.) | RuneScape « Bot Nuke » (ClusterFlutterer) | Jagex (plus de 500 employés en 2012) | Plus de 1,5 M de bots « récemment » bannis, annoncé ce jour-là ; Jagex estimait toucher 98 % des bots | [OSRS Wiki – Bot](https://oldschool.runescape.wiki/w/Bot) |
| 2013 | Old School RuneScape | Jagex | Vote de 449 351 joueurs ; règle : contenu soumis au vote (seuil de 75 %, puis 70 % en 2022) | [Wikipédia OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape) |
| 2013-2018 | Kenshi en early access | Lo-Fi Games | Sortie 1.0 le 6/12/2018 ; 1 M d'exemplaires (2020) ; 3 M (mai 2026) | Wikipédia Kenshi |
| 2015 / 2020 | Wurm Unlimited / Wurm Online sur Steam | Code Club AB | Pic Steam de 1 226 (août 2020) ; environ 115 en moyenne fin 2026 | [SteamCharts 1179680](https://steamcharts.com/app/1179680) |
| 2017 (17 juil.) | Albion Online 1.0 | Sandbox Interactive (Berlin) | Unity ; un seul monde au départ, puis 3 serveurs régionaux (Asie 2023, Europe 2024) ; F2P en avril 2019 ; plus de 5 M d'inscrits sur les 3 serveurs | [Wikipédia Albion](https://en.wikipedia.org/wiki/Albion_Online) |
| 2017 | BattlEye sur Tibia | CipSoft (environ 100 employés en 2024) | Anti-triche noyau à partir du 18/04/2017 | Wikipédia Tibia / CipSoft |
| 2018 | Project: Gorgon en early access | Eric Heimburg + Sandra Powers | Early access le 12/03/2018 | [Steam](https://store.steampowered.com/app/342940/Project_Gorgon/) |
| 2019 | Dofus Rétro (1.29 officielle) | Ankama | Lancé le 24/09/2019 pour les 15 ans du jeu (Wikipédia FR) ; Wikipédia EN mentionne des serveurs « Retro » 1.29 dès 2016 (divergence non résolue) ; réponse aux serveurs privés 1.29 [lien de cause non revérifié] | Wikipédia FR/EN Dofus |
| 2024 (avril) | Albion, pic Steam | — | 27 208 joueurs simultanés | [SteamCharts 761890](https://steamcharts.com/app/761890) |
| 2024 (6 nov.) | Brighter Shores en early access | Fen Research (A. Gower) ; moteur maison Fenforge | Pic de 17 084 joueurs simultanés | [SteamCharts 2791440](https://steamcharts.com/app/2791440), [Steam](https://store.steampowered.com/app/2791440/Brighter_Shores/) |
| 2024 (3 déc.) | Dofus 3.0 sous Unity | Ankama | Sortie de Flash ; serveurs « pionniers » | Wikipédia FR/EN Dofus |
| 2025 (juin) | BitCraft Online, pic Steam | Clockwork Labs, sur SpacetimeDB | 4 382 joueurs simultanés, puis environ 400-1 200 | [SteamCharts 3454650](https://steamcharts.com/app/3454650), [GitHub SpacetimeDB](https://github.com/clockworklabs/SpacetimeDB) |
| 2025 | fly.pieter.com | 1 personne + IA (Cursor, Three.js) | Avion F-16 à 29,99 $ ; espace pub annoncé pour « 100,000+ people » (chiffre autodéclaré) | [fly.pieter.com](https://fly.pieter.com) |
| 2025 (3 août) | OSRS, record de joueurs simultanés | Jagex | 241 016 (chiffre GameSpot, confirmé par Jagex sans données publiées) | Wikipédia OSRS |
| 2026 (28 janv.) | Project: Gorgon 1.0 | Elder Game | Pic de 4 114 (février 2026), puis 228 de moyenne en novembre ; avis à 81 % sur 4 254 (95 % récents, sur 44 avis seulement) | [SteamCharts 342940](https://steamcharts.com/app/342940) |
| 2026 (nov.) | Brighter Shores | Fen Research | 102 en moyenne ; avis Steam « Mixtes » à 67 % sur 8 591 ; 45 % sur 30 jours (20 avis) | SteamCharts / Steam |
| 2026 (déc.) | Tibia | CipSoft | 18 293 en ligne sur 90 mondes lors de la première lecture ; 16 895 lors de la vérification (instantanés, variables selon l'heure) | tibia.com |

---

## Analyse détaillée par cas

### 1. RuneScape (1998-2010) : l'archétype « un frère code, l'autre aide »

**Contexte et chiffres (FAIT).** Le jeu a démarré en 1998 sous le nom DeviousMUD, d'abord pensé comme un MUD textuel. La beta publique est sortie le 4 janvier 2001 ; le jeu a d'abord été exploité depuis la maison familiale des Gower à Nottingham. C'était un client **Java dans le navigateur**, avec des décors 3D et des sprites 2D. Jagex a créé **RuneScript**, un langage de script interprété spécifique au domaine pour les événements serveur. L'abonnement est arrivé le 27 février 2002. Jagex comptait 29 employés en décembre 2003, plus de 500 en juillet 2012 et 495 en 2024. Selon GamesIndustry.biz (2018), RuneScape avait généré plus d'un milliard de dollars **cumulés depuis son lancement** (et non sur la seule année 2018) ; RuneScape et OSRS dépassaient 3 milliards de dollars cumulés en janvier 2026 ([Wikipédia RuneScape](https://en.wikipedia.org/wiki/RuneScape)). En février 2024, Carlyle a revendu Jagex 910 M£ à CVC Capital Partners et Haveli Investments ([Wikipédia RS Classic](https://en.wikipedia.org/wiki/RuneScape_Classic), [Jagex](https://en.wikipedia.org/wiki/Jagex)).

**Pourquoi ça a marché (ANALYSE).**
1. **Aucune friction d'accès.** On jouait dans le navigateur, en 2001, sans téléchargement. fly.pieter.com applique exactement la même recette en 2025, avec « aucun écran de chargement ».
2. **Un langage de script de contenu** (RuneScript) séparait le moteur du contenu. Un petit noyau d'ingénieurs pouvait ainsi alimenter beaucoup de quêtes. C'est **le modèle à reproduire avec des agents** : un DSL ou des données déclaratives qu'un agent peut écrire et tester.
3. **Gratuit d'abord, abonnement ensuite** : le volume venait du gratuit, le chiffre d'affaires de l'abonnement.

**Ce qui a coûté cher (FAIT).** Le bot et le *gold farming* ont rongé le jeu pendant dix ans. Le 10 décembre 2007, Jagex a supprimé l'échange libre pour lutter contre les macros et les vendeurs d'or (l'échange libre n'est revenu que le 1er février 2011) ; pendant ces changements, le nombre d'abonnés a baissé de **60 000** ([Wikipédia RuneScape](https://en.wikipedia.org/wiki/RuneScape), [OSRS Wiki](https://oldschool.runescape.wiki/w/Bot)). Le 25 octobre 2011 (« Bot Nuke »), Jagex a annoncé avoir récemment banni plus de 1,5 million de bots. Botwatch, la détection agressive des bots, est arrivé en septembre 2012. Jagex a aussi introduit « Botany Bay » en 2012, où les joueurs votaient la punition des bots, avant de le retirer en 2018 ([Wikipédia RuneScape](https://en.wikipedia.org/wiki/RuneScape) ; Botany Bay n'apparaît pas sur la page OSRS Wiki citée auparavant). Jagex a tenté d'isoler les bots sur des mondes cachés : ils revenaient simplement sur les mondes normaux.

**OSRS (2013) : le retour par la gouvernance (FAIT).** Old School RuneScape est reparti d'une sauvegarde de 2007. Tout nouveau contenu passe par un **sondage en jeu** avec un seuil de 75 % (70 % depuis 2022). L'équilibrage et l'intégrité en sont exemptés. Le jeu a battu son record de joueurs simultanés en août 2025 (241 016 le 3 août selon GameSpot ; Jagex a confirmé le record sans publier ses propres données). Le sondage de lancement de 2013 avait réuni 449 351 votes. Leçon : **la co-gouvernance avec les joueurs fidèles** est un moteur de rétention. Pour un dev solo, c'est aussi un moyen de **réduire le risque de design** : on ne construit que ce que la base veut.

### 2. Brighter Shores (2024-2026) : le contre-exemple qui fait mal

**Contexte (FAIT).** Andrew Gower a fondé Fen Research après avoir quitté Jagex en 2010. Paul Gower est le narrative designer. Le développement a duré de septembre 2016 (début officiel annoncé en 2017) à 2024, sur le **moteur maison Fenforge**. Le jeu est free-to-play avec un Premium Pass, **sans microtransactions**, et son contenu est découpé en **épisodes** (les épisodes 1 et 2 sont gratuits, 3 et 4 réservés au Premium). L'alpha interne de mars 2024 réunissait surtout du personnel (12 personnes avec une clé Steam). L'early access était prévu pour « peut-être » six mois ; la page Steam indique désormais qu'il durera jusqu'à l'achèvement de la liste de fonctionnalités. Le wiki cite le PvP comme absent au lancement ; la feuille de route Steam liste l'échange entre joueurs et les classements (désormais cochés, donc ajoutés après le lancement), et toujours à venir en décembre 2026 : système de groupe, donjons, événements de monde multijoueurs, PvP ([Wiki BS](https://brightershoreswiki.org/w/Brighter_Shores), [Steam](https://store.steampowered.com/app/2791440/Brighter_Shores/)).

**Courbe (FAIT, [SteamCharts](https://steamcharts.com/app/2791440)).** La moyenne mensuelle passe de 7 686 (novembre 2024) à 2 243 en décembre, 1 197 en janvier 2025, 598 en mars, 303 en juin, 211 en décembre 2025, 148 en avril 2026 et 102 en novembre 2026. Pic absolu : 17 084.

**Voix des joueurs (avis Steam les mieux notés, lus en décembre 2026).**
- **OPINION MAJ. (négative)** : *pas de but*. Un joueur avec 664 heures dit annuler son Premium Pass et décrit une progression « sans âme », des salles instanciées, pas de système de groupe et un échange arrivé tard ; dans une mise à jour de mars 2026, il note moins de 170 joueurs ([Steam, avis](https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&l=english)). Un autre (3,3 h de jeu) résume : « It's super unsocial, players are nearly instanced » (même source, citation vérifiée le 2026-12-03). Un joueur de 178 h a modifié son avis positif pour dire qu'il ne peut plus recommander le jeu faute d'objectifs d'endgame.
- **OPINION MAJ.** : la structure fait l'effet de quatre mini-jeux déconnectés, les compétences interagissent peu et les zones sont minuscules (vétéran RuneScape). L'interface demande trop de clics et de menus. La progression est remise à zéro d'un épisode à l'autre.
- **OPINION MAJ.** : le développement est jugé lent et la communication frustrante. Un avis (82 h) attribue une partie de la lenteur au travail de mise en conformité réglementaire au Royaume-Uni et doute d'une sortie complète avant 2028 (**OPINION MIN.**, intéressant pour nous : la conformité mange du temps de dev).
- **OPINION MIN. (positive)** : quêtes bien écrites, DA charmante et nostalgique, version gratuite généreuse, absence de pénalité de mort, entraînement en idle. Un joueur défend la « progression horizontale » comme une vraie innovation et demande des groupes, de l'échange et des guildes.

**ANALYSE.** Le prestige du créateur a acheté le pic, pas la rétention. Les causes du décrochage relèvent toutes du **social** et de l'**endgame**, c'est-à-dire de ce qui fait un MMO. La qualité d'écriture n'a pas suffi. Le choix d'un moteur maison n'a pas empêché le lancement, mais il a probablement **ralenti les mises à jour**, et la lenteur des MAJ est un grief récurrent **[lien de cause non prouvé]**.

| Pilier | Note /10 | Ce qui tire vers le haut / vers le bas |
|---|---|---|
| DA | 6 | + charme, lisibilité / − « soulless » pour certains |
| Level design & monde | 4 | − zones minuscules, épisodes cloisonnés |
| Game design global | 4 | − progression réinitialisée, compétences isolées |
| Mécaniques cœur | 5 | + idle, simple / − combat pauvre |
| Contenu & rythme | 4 | − MAJ jugées lentes |
| Endgame & rétention | 2 | − « no goals » |
| Social | 2 | − quasi instancié, pas d'échange ni de groupes au lancement |
| Économie & monétisation | 7 | + pas de MTX, gratuit généreux |
| Live-ops & communication | 4 | − frustration sur le rythme |
| Business & timing | 7 | + nom de Gower, pic à 17 000 |

### 3. Tibia (1997-2026) : la longévité frugale

**FAIT.** Le jeu a été lancé par 4 étudiants en 1997. CipSoft a été créée le 8 juin 2001 et compte 100 employés en août 2024. Le premium aurait été introduit en 2001 **[non revérifié]**. Le record de joueurs simultanés est de 64 028 (2007). Le jeu affiche toujours environ **17 000 à 18 000 joueurs en ligne sur 90 mondes** en décembre 2026 (deux instantanés : 18 293 et 16 895), en restant en **2D** ([tibia.com](https://www.tibia.com/community/?subtopic=worlds)). Côté anti-triche, 4 959 personnages avaient été bannis pour logiciel illégal en janvier 2009. Une **détection automatique tourne environ une fois par mois**, avec des dizaines de milliers de comptes supprimés à chaque vague. **BattlEye** (anti-triche noyau) a été déployé à partir du 18/04/2017, monde par monde, avec des statuts de protection « initiale » et « complète » ([Wikipédia](https://en.wikipedia.org/wiki/Tibia_(video_game))).

**ANALYSE.** C'est la preuve qu'un MMO en 2D simple peut vivre **30 ans** quand il possède une identité forte, un modèle premium et des coûts faibles. CipSoft pratique les **bannissements par vagues** : en différant les bans, on empêche les auteurs de bots de savoir ce qui les a fait repérer. C'est la pratique standard du secteur et elle est entièrement automatisable. CipSoft a aussi lancé ses nouveaux mondes protégés par BattlEye dès l'ouverture. Leçon : **mettre l'anti-triche en place au jour 1 coûte beaucoup moins cher que de l'imposer après coup.**

### 4. Dofus 1.0 (2001-2004) et les serveurs privés 1.29

**FAIT.** Ankama a été fondée le 15 mai 2001 par Camille Chafer, Anthony Roux et Emmanuel Darras. C'était d'abord une agence web, et le prototype s'appelait « Arty Slot : Duel », centré PvP. Le studio comptait environ 10 personnes en 2003. Le jeu était en **Flash dans le navigateur** (même logique de friction nulle que RuneScape). La première beta a ouvert en octobre 2003 ; environ 80 000 personnes ont participé à la beta (chiffre de Wikipédia EN), puis le jeu est sorti le 1er septembre 2004. Il comptait 450 000 joueurs en 2005, puis environ 3 M de joueurs et 500 000 abonnés en 2011. Ankama comptait environ 450 employés en 2010 et 439 en 2013. Son CA était de 45 M€ en 2010 et de 37,5 M€ en 2023 (consolidé). Plusieurs serveurs ont été fusionnés par groupes de deux à quatre en 2017 ; le déclin a entraîné d'autres fusions en 2022, et les 19 serveurs internationaux ont été ramenés à 4, puis à un seul en octobre 2022. Dofus 3.0 sous Unity est sorti le 3/12/2024 ([FR](https://fr.wikipedia.org/wiki/Dofus), [EN](https://en.wikipedia.org/wiki/Dofus), [Ankama](https://fr.wikipedia.org/wiki/Ankama)).

**Bots (FAIT).** Wikipédia FR signale des bots dans « tous les aspects du jeu ». Ils créent un surplus de ressources qui en fait chuter la valeur. Les **Ogrines** ont été introduites en 2011, puis rendues échangeables contre des kamas sur la place de marché en 2012, afin de mettre fin aux ventes de kamas (interdites mais courantes). Les serveurs Eratz et Henual ont été fermés après un **bug exploité par des joueurs pour multiplier objets et équipements** (Wikipédia FR parle de multiplication, pas explicitement de « duplication »). **[non revérifié]** Le multicompte (un joueur qui pilote jusqu'à 8 personnages en combat) est un sujet récurrent des forums. Ankama a ouvert des serveurs « mono-compte » ces dernières années. Je n'ai pas pu vérifier les dates ni les résultats.

**Serveurs privés 1.29 (FAIT partiel).** Des émulateurs permettent d'héberger des serveurs 1.29 indépendants d'Ankama, d'après une affirmation non sourcée de Wikipédia. Ankama a lancé **Dofus Rétro** le 24 septembre 2019 pour les 15 ans du jeu (Wikipédia FR ; Wikipédia EN évoque des serveurs « Retro » 1.29 dès 2016). **ANALYSE.** L'existence durable d'émulateurs est une **preuve de faisabilité technique** : des bénévoles (souvent 1 à 5 personnes) font tourner un MMO tactique complet, avec quelques centaines à quelques milliers de joueurs **[ordre de grandeur non revérifié]**. C'est aussi un signal de demande : une partie des fans préfère la **1.29 figée** aux évolutions officielles, comme les fans d'OSRS. Point d'attention pour nous : ces serveurs privés sont aussi le lieu où la duplication, la triche et les bots prospèrent faute de moyens. C'est **le risque exact d'un MMO solo**.

### 5. Wurm Online : sandbox persistant, deux personnes, vingt ans

**FAIT.** Le jeu a été lancé en alpha publique en 2003 (sortie PC listée en 2006 ; le corps de l'article Wikipédia évoque une sortie « officielle » en 2012, incohérence de la source) par Rolf Jansson et Markus Persson (Notch), qui est parti en 2007. Il est écrit en Java/OpenGL. En 2011, le studio comptait seulement 2 employés connus. Le modèle est gratuit avec un **plafond de compétences**, levé par le premium, qu'on peut aussi payer en monnaie de jeu. En 2015 est sorti Wurm Unlimited, achat unique avec **serveurs hébergés par les joueurs**. Wurm Online est arrivé sur Steam en 2020 ([Wikipédia](https://en.wikipedia.org/wiki/Wurm_Online)). Sur Steam : pic de 1 226 (août 2020), 184 en moyenne en janvier 2026 et environ 119 en novembre 2026 ([SteamCharts](https://steamcharts.com/app/1179680)).

**ANALYSE.** Un monde **construit par les joueurs**, terraformable et persistant, produit du contenu sans développeur. Le plafond de compétences lié au premium est une **démo infinie** monétisable. Wurm Unlimited montre aussi une piste : **vendre le serveur** pour que les communautés s'auto-hébergent, ce qui externalise le coût et la modération. Cette piste fragmente toutefois la population.

### 6. Haven & Hearth : deux devs (non vérifié), mondes réinitialisés

**FAIT.** Le site officiel est signé « The Seatribe team ». Le jeu vise un monde « modifiable de façon permanente » par les joueurs. Le site prévient que les cartes peuvent être effacées de temps en temps pendant l'alpha (données persistantes instables) ; la page « about » ne mentionne ni mort permanente, ni client open-source, ni réinitialisations de monde planifiées. Il possède une boutique (« The Hearth Shoppe »). Lors de ma lecture, **210 joueurs** étaient en ligne, dont 90 aux États-Unis et 30 en Pologne ([portail](https://www.havenandhearth.com/portal/), [about](https://www.havenandhearth.com/portal/about)). **[non revérifié]** Le jeu est fait par 2 développeurs (loftar et jorb), avec un client open-source et une mort permanente des personnages. Il pratique des **réinitialisations de monde** (« World N ») qui relancent régulièrement l'intérêt.

**ANALYSE.** La réinitialisation saisonnière est **l'outil de live-ops le plus rentable pour une petite équipe**. Elle remet les joueurs à égalité, purge l'économie inflatée et polluée par les bots, et crée un pic de retour sans nouveau contenu. C'est à rapprocher des serveurs temporaires de Dofus, des saisons de Diablo et des ligues de Path of Exile **[comparaison non revérifiée ici]**.

### 7. Project: Gorgon : le couple de vétérans qui tient huit ans d'early access

**FAIT.** Le jeu est développé par Elder Game, studio mené par le couple Eric Heimburg (Asheron's Call 1 et 2, Star Trek Online) et Sandra Powers (productrice sur Asheron's Call et EverQuest II) ([site](https://projectgorgon.com/)). Early access en mars 2018, sortie 1.0 le **28 janvier 2026**. Modèle : **jeu payant à 24,50 €**, **démo gratuite avec compétences plafonnées au niveau 15** (le personnage est conservé à l'achat), VIP à 9,99 € et emplacements de personnage à 19,50 €. Avis : 81 % positifs sur 4 254, et 95 % sur 30 jours (sur seulement 44 avis) ([Steam](https://store.steampowered.com/app/342940/Project_Gorgon/)). Courbe : environ 83-166 de moyenne mensuelle tout au long de 2025, puis **2 231 en février 2026** (pic à 4 114), 1 113 en avril, 452 en juin et 228 en novembre ([SteamCharts](https://steamcharts.com/app/342940)).

**ANALYSE.** La 1.0 a été un **événement marketing** : la population a été multipliée par environ 15. Dix mois après, la population reste à **environ 1,5 fois le niveau d'avant** (228 contre ~150 de moyenne en 2025), mais elle **n'est pas encore stabilisée** : elle baisse encore chaque mois (336 en septembre, 266 en octobre, 228 en novembre 2026). Le jeu est jugé daté graphiquement, mais il est très bien noté. Sa promesse tient dans un **système de compétences très profond et excentrique** (apprendre des compétences en se faisant transformer en animal, par exemple) **[non revérifié dans cette session]**. Ses avis récents à 95 % montrent qu'un public de niche **très satisfait** suffit à faire vivre un petit studio.

### 8. Albion Online : la « petite » équipe qui a choisi le monde unique (par région) et le cross-plateforme

**FAIT.** Sandbox Interactive est basé à Berlin. Le jeu tourne sous **Unity**, avec un client unique pour Windows, macOS, Linux, iOS/Android (9 juin 2021) et Xbox Series X/S (21 avril 2026). Des bêtas fermées ont été financées par des « Founder's Packs » ; la date de beta publique 2014 est **[non revérifiée]**. La version 1.0 est sortie le 17 juillet 2017, puis le jeu est passé **F2P en avril 2019**. Il a ouvert un serveur Asie (Singapour) en mars 2023 et un serveur Europe le 29 avril 2024 : il n'est donc **plus un monde unique** mais trois serveurs régionaux. Il compte plus de 5 M d'inscrits sur ces trois serveurs ([Wikipédia](https://en.wikipedia.org/wiki/Albion_Online)). Sur Steam (une partie seulement des joueurs, le launcher officiel n'y étant pas compté), le pic est de 27 208 en avril 2024 (mois d'ouverture du serveur Europe), avec une moyenne de 7 000 à 10 000 en 2025-2026, en baisse à 5 940 en novembre 2026 ([SteamCharts](https://steamcharts.com/app/761890)). **[non revérifié]** Taille d'équipe de départ et rachat par Stillfront : non confirmés dans cette session.

**ANALYSE.** Trois décisions structurantes sont transposables : **un client unique pour toutes les plateformes** (le mobile a élargi la base), **une économie 100 % fabriquée par les joueurs** (tout objet est craft, donc le contenu est le marché lui-même) et **une monnaie premium achetable avec de l'or en jeu**, ce qui légalise le marché gris et coupe l'herbe sous le pied des vendeurs d'or. Dofus a fait de même avec les Ogrines.

### 9. Kenshi : la preuve du solo long (pas un MMO)

**FAIT.** Chris Hunt a travaillé environ 12 ans dessus, dont une bonne partie en solo et en travaillant à mi-temps comme vigile. Il est passé à plein temps après un premier succès, puis a embauché une petite équipe en 2013. Le jeu tourne sur le moteur OGRE. Il a fait partie des premiers jeux en early access sur Steam (mars 2013) et est sorti en 1.0 en décembre 2018. Il s'est vendu à **1 M d'exemplaires en 2020 et 3 M en mai 2026**. Kenshi 2 est en développement sous Unreal ([Wikipédia](https://en.wikipedia.org/wiki/Kenshi_(video_game))).

**ANALYSE.** Le solo peut produire un jeu culte si le **système** (monde simulé, liberté totale) prime sur le **polish**. Il faut un early access long pour financer et un public qui pardonne la technique. La différence avec un MMO tient aux opérations : Kenshi n'a ni serveurs, ni bots, ni modération. **Nos agents doivent combler exactement cet écart opérationnel.**

### 10. BitCraft Online + SpacetimeDB : l'infrastructure comme avantage

**FAIT.** D'après le dépôt GitHub de SpacetimeDB (affirmation de l'éditeur lui-même, Clockwork Labs, qui développe aussi BitCraft), le backend de BitCraft (chat, objets, terrain, positions) tourne comme **un seul module SpacetimeDB**. SpacetimeDB est une base relationnelle qui *est* le serveur : la logique est écrite en Rust, C#, TypeScript ou C++, et les clients s'abonnent aux changements. La licence est la BSL 1.1, qui passe en AGPLv3 avec exception de liaison après quelques années. Le README fournit une commande Docker pour lancer le serveur localement et mentionne l'offre hébergée Maincloud ([GitHub](https://github.com/clockworklabs/SpacetimeDB)). BitCraft sur Steam : pic de 4 382 en juin 2025, une première remontée en mars 2026 (1 829 de moyenne), creux à 394 en octobre 2026, puis remontée à 1 142 en novembre 2026 (cause des remontées non vérifiée, probablement des mises à jour majeures) ([SteamCharts](https://steamcharts.com/app/3454650)).

**ANALYSE.** Pour un dev solo entouré d'agents, un **serveur ramené à « schéma + fonctions »** se prête idéalement à la génération et au test par IA. Il n'y a ni réseau à écrire ni ORM, et l'état est transactionnel, ce qui supprime une grande partie des bugs de duplication. La courbe de BitCraft rappelle toutefois que l'infrastructure ne retient pas les joueurs : seul le jeu le fait.

### 11. fly.pieter.com : la vitesse IA et la monétisation opportuniste

**FAIT.** C'est un simulateur de vol multijoueur dans le navigateur, crédité à « levelsio, Cursor, Three.js » et présenté comme « 100 % made with AI ». Il n'a ni écran de chargement ni téléchargement. Trois appareils : Cessna gratuit, Cyberpink gratuit, **F-16 à 29,99 $**. Il vend des **emplacements publicitaires** à des startups, avec un public autodéclaré de « 100,000+ people », plus du merchandising ([fly.pieter.com](https://fly.pieter.com)). **[non revérifié]** Le créateur a annoncé sur X des revenus de l'ordre du million de dollars annualisé quelques semaines après le lancement (2025). Je n'ai pas pu vérifier ce chiffre.

**ANALYSE.** Ce cas valide trois choses : (1) **le navigateur et l'accès instantané** restent l'arme virale numéro 1, comme RuneScape en 2001 et Dofus en 2004 ; (2) un solo + IA peut sortir un multijoueur jouable en quelques semaines **[durée non revérifiée]** ; (3) la viralité d'une « build in public » sur X est un canal marketing à part entière. Ce cas montre aussi des **limites** : la profondeur est faible, et la rétention n'est pas publiée. Ce n'est pas un MMO.

### Matrice des piliers (ANALYSE de l'auteur, notes /10)

| Pilier | RS 2001 | Tibia | Dofus 1.0 | Wurm | H&H | Gorgon | Albion | Brighter Shores |
|---|---|---|---|---|---|---|---|---|
| DA & graphismes | 6 | 5 | 9 | 4 | 5 | 4 | 6 | 6 |
| Level design & monde | 7 | 8 | 7 | 8 | 8 | 7 | 7 | 4 |
| Game design global | 8 | 8 | 9 | 7 | 8 | 8 | 8 | 4 |
| Mécaniques cœur | 6 | 7 | 9 | 6 | 7 | 8 | 7 | 5 |
| Équilibrage | 5 | 6 | 6 | 5 | 5 | 6 | 6 | 5 |
| Contenu & rythme des MAJ | 8 | 7 | 8 | 5 | 6 | 6 | 7 | 4 |
| Progression, endgame & rétention | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 2 |
| Histoire & narration | 7 | 6 | 7 | 3 | 3 | 6 | 3 | 8 |
| Univers & identité | 7 | 8 | 10 | 6 | 7 | 7 | 5 | 6 |
| Réalisation technique | 8 | 7 | 7 | 5 | 6 | 5 | 8 | 6 |
| Audio & musique | 7 | 5 | 8 | 4 | 4 | 5 | 6 | 6 |
| Économie & monétisation | 8 | 8 | 8 | 7 | 6 | 8 | 8 | 7 |
| Social & guildes | 9 | 9 | 9 | 8 | 9 | 7 | 9 | 2 |
| Live-ops & communication | 7 | 6 | 7 | 5 | 6 | 7 | 7 | 4 |
| Onboarding & accessibilité | 10 | 6 | 10 | 3 | 3 | 5 | 7 | 7 |
| Business, timing & marketing | 9 | 8 | 9 | 5 | 5 | 6 | 8 | 7 |

Points communs des survivants : **Social ≥ 8** et **Rétention ≥ 7**. Les graphismes sont souvent ≤ 6. La DA de Dofus est l'exception qui fait la différence, et c'est notre héritage.

---

## Opérations : comment un solo + agents fait tourner un MMO

### A. Anti-bot et anti-triche : le fléau numéro 1, à traiter par le design

**Ce que montrent les données (FAIT).** Les bots existent sous toutes les formes : bots de couleur (pixels), injection, réflexion, interception OpenGL/DirectX, **paquets réseau** (le chiffrement de Jagex a déclenché une grosse vague de bans), et désormais des bots à **apprentissage automatique** qui imitent la souris humaine et discutent dans le chat ([OSRS Wiki](https://oldschool.runescape.wiki/w/Bot)). Les mondes-prisons ne marchent pas. Les bans par vagues automatisées marchent partiellement (Tibia, chaque mois). L'anti-triche noyau (BattlEye) relève le coût de la triche mais impose un client Windows lourd et soulève des objections de vie privée **[objections non sourcées ici]**.

**Pourquoi c'est pire pour un tactical (ANALYSE).** Le combat au tour par tour sur grille donne au bot **tout le temps de calculer** un coup optimal. Il n'exige aucun réflexe et l'état est entièrement lisible. Le multicompte de Dofus (8 personnages pilotés par un seul joueur) est d'ailleurs une forme de « bot humain ».

**Doctrine proposée (ANALYSE).**
1. **Serveur autoritaire à 100 %.** Le client n'affiche que ce qu'il a le droit de voir : pas de position cachée ni de loot avant son tirage. On ne valide jamais une action côté client.
2. **Tuer la valeur du farm plutôt que chasser le farmer.** Les ressources sont rendues non échangeables par défaut, et les meilleurs objets viennent d'activités sociales ou de groupe et sont liés au compte. Les rendements sont dégressifs par compte et par jour. Les sources d'or sont plafonnées. On prévoit **une monnaie premium échangeable contre de l'or** (Ogrines, Albion) pour cannibaliser le marché noir.
3. **Une identité qui coûte quelque chose.** Le jeu est payant ou exige un compte vérifié pour échanger : démo gratuite sans échange, achat ou abonnement pour accéder au marché (modèle Gorgon/Wurm). Cela rend chaque ban coûteux pour le botteur.
4. **Détection comportementale hors ligne par agents.** On journalise toutes les actions (horodatage, chemins, temps de décision en combat, entropie des clics, cycles jour/nuit, graphe des échanges). Un pipeline de scoring tourne chaque nuit. Les bans tombent **en vagues différées**, à la manière de Tibia. Les agents produisent des dossiers lisibles, et tu valides les cas limites.
5. **Le graphe d'échanges comme arme principale.** L'or finit toujours par converger vers des comptes « mules ». Une analyse de graphe (flux nets, composantes connexes, comptes récents) attrape les réseaux entiers.
6. **Challenges légers** en cas de soupçon, dans le style d'un événement de jeu plutôt que d'un CAPTCHA. **Pas d'anti-triche noyau** au départ : trop lourd, mauvais pour l'image, inutile si le serveur est autoritaire.
7. **Mode « automatisation officielle ».** Brighter Shores propose l'entraînement en idle et ses joueurs l'apprécient (avis Steam). Une partie du grind peut devenir une activité **automatisée légale**, ce qui enlève une raison de botter.
8. **Réinitialisations saisonnières** (Haven & Hearth) sur des serveurs temporaires, pour purger l'économie polluée.

### B. Duplication et intégrité de l'économie

Les serveurs Eratz et Henual ont **fermé à cause d'un bug exploité pour multiplier des objets** (FAIT, Wikipédia FR). Contre-mesures (ANALYSE) :
- utiliser des **transactions atomiques** pour tout transfert d'objet (SpacetimeDB et Postgres le permettent) ;
- donner un **identifiant unique** à chaque objet de valeur ;
- calculer chaque nuit un **bilan de masse monétaire** (création moins destruction) et alerter automatiquement sur toute anomalie ;
- faire tourner par agents des **tests de propriété et du fuzzing** sur chaque endpoint d'économie.

### C. Modération et conformité DSA

**FAIT.** Le DSA s'applique « proportionnellement à la taille ». Les plateformes en ligne doivent prévoir un mécanisme de signalement, expliquer les retraits ou suspensions et offrir une voie d'appel. Les micro et petites entreprises ont des « obligations allégées ». La supervision revient au coordinateur national, l'Arcom en France **[rôle de l'Arcom non revérifié]** ([Commission](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package)).

**Mise en œuvre solo (ANALYSE).**
- **Filtre de chat par un LLM** en première passe (insultes, arnaques, spam de vendeurs d'or, grooming), avec des sanctions graduées et automatiques pour les cas évidents (sourdine temporaire).
- **Bouton de signalement** en jeu. Chaque sanction envoie un **message motivé** au joueur (exigence DSA), et un formulaire d'appel est relu par un agent puis par toi.
- **Modérateurs bénévoles** issus des joueurs fidèles, avec des outils limités, comme sur Tibia et RuneScape historiquement **[non revérifié]**.
- **Mineurs** : Dofus était très jeune à ses débuts. Pas de messagerie privée ouverte par défaut pour les moins de 15 ans, et une vigilance particulière sur le grooming. Il faut aussi éviter les loot boxes, interdites de fait en Belgique **[non revérifié dans cette session]**.

### D. Coût serveur

**FAIT.** Prix Hetzner relevés en décembre 2026 : AX42 (Ryzen 7 8 cœurs, 64 Go) à **99 €/mois HT** ; AX102 (Ryzen 9 7950X3D 16 cœurs, 128 Go) à 259 € ; AX162 (EPYC 48 cœurs) à 614 €, trafic illimité ([Hetzner](https://www.hetzner.com/dedicated-rootserver/matrix-ax/)).

**ANALYSE (estimation à valider).** Un tactical au tour par tour n'envoie que des événements discrets (déplacement, sort, fin de tour), pas des positions à 20-60 Hz. Le budget réseau par joueur est donc très inférieur à celui d'un action-MMO. Pour le lancement, je propose un budget de :
- 1 × AX102 pour le jeu et la base de données, plus 1 × AX42 en réplique et sauvegardes, soit environ **360 €/mois** ;
- un CDN pour le client web et les assets (le tier gratuit de Cloudflare suffit au début) ;
- une sauvegarde externe chiffrée.

Un tel ensemble tient vraisemblablement **plusieurs milliers de joueurs simultanés**. Il faut le prouver par un **test de charge piloté par agents** : des bots internes qui jouent de vraies parties. Ironie utile : on développe d'abord ses propres bots, pour tester, puis on les réutilise pour entraîner la détection.

### E. Live-ops à une personne

Leçons des cas étudiés :
- **Rythme > volume.** Le grief numéro 1 des joueurs de Brighter Shores est la lenteur des MAJ. Gorgon tient avec des MAJ régulières et une communauté satisfaite.
- **Événements systémiques plutôt que contenu artisanal** : saisons, réinitialisations, invasions, élections, guerres de territoire (Albion). L'événement est produit par les règles, pas par de nouveaux assets.
- **Co-gouvernance** : sondages façon OSRS pour les nouveautés, et l'équilibrage hors vote.
- **Calendrier** : un patch d'équilibrage toutes les deux semaines (généré et simulé par agents), un événement par mois, une saison par trimestre, une extension par an.

### F. RGPD

**FAIT.** La CNIL présente « 4 actions principales » pour entamer et maintenir sa mise en conformité, détaillées sur une page dédiée non lue ici ([CNIL](https://www.cnil.fr/fr/rgpd-par-ou-commencer)). **ANALYSE** : les chantiers habituels sont le registre des traitements, la base légale, la durée de conservation, les droits des personnes, la sécurité, les sous-traitants et, le cas échéant, le DPO **[liste de synthèse, pas un découpage officiel de la CNIL]**.

**Points spécifiques au jeu (ANALYSE).**
- Les journaux anti-bot sont des données personnelles. Il faut une base légale (intérêt légitime : sécurité, intégrité), une durée limitée (par exemple 90 jours en détail, puis des agrégats anonymisés) et une mention dans la politique de confidentialité.
- Les logs de chat ont une durée courte, sauf s'ils sont attachés à un signalement.
- La suppression de compte doit être automatisée (droit à l'effacement), tout comme l'export des données (portabilité).
- Les sous-traitants à recenser : hébergeur, Paddle/Steam, fournisseur de LLM de modération. Il faut leurs DPA et vérifier les transferts hors UE.
- Consentement parental pour les mineurs de moins de 15 ans en France pour les traitements fondés sur le consentement **[non revérifié]**.
- **Tout cela est générable et maintenable par un agent « conformité »** (registre, politiques, scripts d'export et de suppression), avec ta relecture finale.

### G. Paiements

**FAIT.**
- **Paddle** : 5 % + 0,50 $ par transaction, en tant que *Merchant of Record* (il gère la TVA et les taxes de vente dans le monde). Il a une offre dédiée aux jeux, avec Nexus Mods et GeoGuessr comme clients ([Paddle](https://www.paddle.com/pricing)).
- **Steam Direct** : 100 $ par application, récupérables à partir de 1 000 $ de revenu brut ajusté ([Steamworks](https://partner.steamgames.com/doc/gettingstarted/appfee)). **[non revérifié ici]** La commission standard de Steam est de 30 %, réduite au-delà de certains paliers.

**ANALYSE.** Il faut un Merchant of Record pour ne jamais gérer soi-même la TVA de 27 pays européens. Steam sert de vitrine pour la découverte, et le web (Paddle) de canal à meilleure marge pour l'abonnement. Il faut **éviter** les cryptomonnaies et les NFT : CipSoft a arrêté le développement et le support actif de son jeu blockchain LiteBringer (sorti en septembre 2020) en mars 2022 ; le jeu reste jouable mais n'est plus maintenu (FAIT, [Wikipédia CipSoft](https://en.wikipedia.org/wiki/CipSoft)). Il faut aussi éviter les loot boxes.

### H. Support

**ANALYSE.**
- **Niveau 1 par agent** : FAQ, récupération de compte (avec garde-fous), bugs, remboursements standard dans le cadre de la politique de Paddle ou de Steam.
- **Niveau 2 (toi)** : piratages de compte, litiges de paiement, appels de bans.
- **Sécurité des comptes** : 2FA dès le jour 1. Ankama a dû créer Ankama Shield **[non revérifié]**, et Jagex a migré vers les « Jagex Accounts » **[non revérifié]**. Le vol de comptes est structurellement lié aux bots et à la revente d'or.

### I. Communauté

- **Build in public sur X et YouTube** (modèle fly.pieter.com) : le récit « un dev + des agents IA font le successeur de Dofus » est en lui-même un contenu viral.
- **Discord et forum officiel** comme seuls canaux. Brighter Shores annonçait suivre Reddit et X pour prioriser les retours (FAIT, page Steam). Un forum à soi préserve la mémoire et la recherche.
- **Ambassadeurs, MJ bénévoles et créateurs** : des outils pour eux (accès anticipé, API publique de données en lecture, statistiques de serveur).
- **Transparence** : un journal de dev hebdomadaire, généré à partir des commits et relu par toi.

---

## Que faut-il automatiser par agents ?

| Domaine | Agent(s) | Niveau d'autonomie | Garde-fou humain |
|---|---|---|---|
| Code serveur & client | Agents de dev + agent revue + tests | Élevé | Revue des changements touchant l'économie et l'auth |
| Contenu (quêtes, monstres, sorts, cartes) | Agents de design sur des **données déclaratives / DSL** (leçon RuneScript) | Élevé | Validation de la vision et du ton |
| Équilibrage | Simulation de millions de combats IA contre IA, détection des builds dominants | Élevé | Patch publié après ton accord |
| Test de charge & QA | Bots internes qui jouent | Total | — |
| Anti-bot / anti-fraude | Scoring nocturne, analyse de graphe, dossiers de preuves, vagues différées | Moyen | Validation des cas limites et des comptes payants |
| Modération du chat | Filtre LLM + sanctions graduées | Moyen (sourdine auto, ban = humain) | Appels |
| Support niveau 1 | Agent support (FAQ, tickets, tri) | Élevé | Remboursements hors politique, comptes piratés |
| SRE / incidents | Monitoring, alertes, redémarrage, restauration de sauvegarde | Moyen | Rollback de base de données |
| Économie | Bilan quotidien de la masse monétaire, alertes de duplication | Élevé (alerte) | Corrections |
| Communication | Notes de patch, traductions FR/EN/ES/PT/DE, posts sociaux | Élevé (brouillons) | Publication |
| Conformité RGPD/DSA | Registre, politiques, scripts d'export et de suppression, rapports de transparence | Moyen | Relecture juridique de ta part |
| Analytics | Rétention J1/J7/J30, entonnoirs, cohortes, rapport hebdomadaire | Total | — |

**Ne jamais automatiser** : la décision de prendre de l'argent (prix, remboursements exceptionnels), la voix publique en situation de crise, les bans définitifs contestés, et la vision créative.

---

## Quelle taille de lancement viser ?

**Données de référence (FAIT).** Tous les chiffres ci-dessous sont des joueurs simultanés sur Steam.
- Brighter Shores : pic de 17 084, puis environ 100 en moyenne deux ans plus tard.
- Project: Gorgon : environ 150 pendant des années, pic de 4 114 à la 1.0, puis environ 225.
- Wurm Online : environ 115-180.
- BitCraft : pic de 4 382, puis 400-1 200.
- Haven & Hearth : environ 210 en ligne.
- Tibia : environ 18 000 en ligne, hors Steam.
- Albion : 6 000-10 000 en moyenne sur Steam.

**Recommandation (ANALYSE).**
1. **Phase 0, alpha fermée** : 50 à 200 testeurs fidèles recrutés sur X, YouTube et les communautés Dofus/Wakfu. Objectif : la boucle de combat et le social.
2. **Phase 1, early access payant ou fondateurs** : un **mégaserveur unique** (comme Albion à ses débuts, qui n'a ouvert des serveurs régionaux Asie et Europe qu'en 2023-2024 pour la latence ; pas comme les 31 serveurs de Dofus). Ouverture par **vagues d'invitations** (par exemple +1 000 comptes par semaine) pour lisser le pic et protéger la communauté naissante. Cible : **300 à 1 500 joueurs simultanés**, avec **rétention J30 ≥ 25 %** et **avis Steam ≥ 85 %**.
3. **Phase 2, 1.0 avec démo F2P plafonnée** (modèle Gorgon) : c'est le moment marketing, avec un multiplicateur ×10 à ×15 observé chez Gorgon. L'infrastructure doit tenir 10 000 joueurs simultanés grâce au test de charge par agents.
4. **Seuil de viabilité financière** (calcul illustratif) : 1 000 abonnés à environ 8 € nets par mois, soit environ 8 000 €/mois, pour moins de 1 000 €/mois d'infrastructure et d'outils. **Un dev solo est rentable dès quelques centaines d'abonnés.** C'est l'avantage décisif sur Ankama, qui doit nourrir environ 450 personnes à son pic et dont le CA est de 37,5 M€ en 2023.

---

## Patterns transversaux

1. **Friction d'accès nulle = croissance.** RuneScape (Java dans le navigateur), Dofus (Flash dans le navigateur) et fly.pieter.com (Three.js dans le navigateur) le confirment. Le web et WebGPU en 2026 sont l'équivalent moderne. **FAIT (historique) + ANALYSE.**
2. **Le social est le contenu.** Les survivants ont tous un social fort. Le seul jeu « quasi instancié » de la liste, Brighter Shores, est celui qui chute le plus. **FAIT + OPINION MAJ.**
3. **Les petits MMO survivent par un monétisation payante et honnête**, pas par le F2P à microtransactions (Gorgon, Wurm, Tibia, RuneScape membres).
4. **Le bot est inévitable. Il faut concevoir l'économie pour qu'il ne rapporte pas.** Ogrines, Albion et l'or contre premium en sont des exemples.
5. **Un contenu piloté par les données ou un script** permet à une petite équipe d'en produire beaucoup (RuneScript).
6. **Monde modifiable par les joueurs et resets saisonniers** = contenu sans développeur (Wurm, Haven & Hearth).
7. **La co-gouvernance (votes OSRS) protège contre les mauvaises décisions** et fidélise.
8. **Moteur maison ou moteur existant ?** Gower (Fenforge) et Tibia ont des moteurs maison. Albion (Unity) et BitCraft (client Unity **[non revérifié]** + SpacetimeDB) utilisent l'existant. Dofus a dû migrer de Flash vers Unity, ce qui a coûté des années. **Leçon : ne pas dépendre d'une technologie propriétaire mortelle** (Flash), et préférer un code ouvert que les agents maîtrisent bien.
9. **Les pics de lancement trompent.** Il faut piloter par la rétention et non par le pic (Brighter Shores −99 % ; Gorgon environ −90 % de la moyenne de février à celle de novembre 2026, et environ −94 % du pic absolu à la moyenne de novembre, toujours en léger déclin mais encore au-dessus de sa base d'avant la 1.0).
10. **Patience.** Kenshi a demandé 12 ans, Gorgon 8 ans d'early access, Wurm et Tibia 20 à 30 ans. Le succès des petits MMO est **lent et cumulatif**.

---

## Leçons concrètes pour notre tactical MMORPG

### À faire
- **Mettre le jeu dans le navigateur** (et sur Steam via un wrapper), sans téléchargement. Le combat tactique se prête bien à un client web léger.
- **Serveur autoritaire et transactionnel** : SpacetimeDB, ou Postgres + Nakama, ou Colyseus. Toute l'économie passe par des transactions atomiques. Un mégaserveur.
- **Écrire tout le contenu en données ou DSL** (sorts, monstres, quêtes, cartes), pour que les agents le génèrent, le valident et le simulent.
- **Simulateur de combat headless dès le jour 1** : il sert à l'équilibrage, au test de charge, à l'IA des monstres et à l'entraînement de la détection de bots.
- **Démo gratuite plafonnée, achat ou abonnement pour l'échange et le marché.** Le modèle Gorgon/Wurm rend le bot coûteux.
- **Une monnaie premium échangeable contre de l'or** (Ogrines) pour légaliser et contrôler le marché gris.
- **Un social fort dès l'alpha** : groupes, guildes, échange, territoires. Ne surtout pas lancer sans eux (leçon de Brighter Shores).
- **Saisons et serveurs éphémères** pour les resets, à côté du monde persistant.
- **Votes de la communauté** sur les nouveautés (OSRS), avec l'équilibrage hors vote.
- **Build in public** sur X et YouTube, avec la DA et le récit IA comme carburant marketing.
- **2FA, journalisation complète et bans différés** dès l'alpha.

### À éviter
- Lancer sans endgame ni objectif clair (« no goals », Brighter Shores).
- Un jeu instancié qui isole les joueurs.
- Multiplier les serveurs pour ensuite devoir les fusionner (Dofus en 2017 et 2022).
- Dépendre d'une plateforme technique propriétaire qui peut mourir (Flash).
- La blockchain et les NFT (LiteBringer abandonné en 2022), les loot boxes, le pay-to-win.
- Un anti-triche noyau au lancement (lourd, intrusif, contournable).
- Viser un énorme pic marketing sans infrastructure ni rétention : c'est le pic qui se transforme en avis négatifs.

### Idées à voler
- **RuneScript** → notre DSL de contenu écrit par les agents.
- **Botany Bay (RS)** → un tribunal communautaire scénarisé et ludique, où des bots *déjà prouvés* sont jugés en public. Ça fait du spectacle, mais il faut un garde-fou contre le harcèlement.
- **Le plafond de compétences démo (Wurm, Gorgon)** → la démo gratuite infinie.
- **L'idle officiel (Brighter Shores)** → les métiers de récolte en idle légal, plafonné, pour rendre le bot inutile.
- **Les sondages OSRS** → la gouvernance.
- **Wurm Unlimited** → plus tard, vendre un « serveur communautaire » officiel pour les modes alternatifs, et capter la demande des serveurs privés au lieu de la combattre.
- **Les resets de Haven & Hearth** → des saisons.

---

## Zones d'ombre (non vérifiées)

- **Aucune requête WebSearch n'a été possible** (budget partagé épuisé). Je n'ai donc pas accédé aux forums officiels Ankama, aux forums JV.com, à X ni aux transcripts YouTube. La voix des joueurs se limite aux avis Steam de Brighter Shores. **À relancer** dans une exécution dédiée.
- Taille réelle des équipes : Fen Research, Elder Game, Seatribe, Sandbox Interactive à ses débuts. Date et prix du rachat de Sandbox par Stillfront.
- Cause du pic de Project: Gorgon en février 2026 : 1.0 confirmée, mais le rôle des streamers et des promotions est inconnu.
- Revenus réels de fly.pieter.com et durée réelle de développement.
- Population et longévité des serveurs privés Dofus 1.29, et position juridique d'Ankama à leur égard.
- Historique précis de la lutte anti-bot d'Ankama : serveurs mono-compte, Ankama Shield, vagues de bans, chiffres.
- Commission Steam exacte et paliers en 2026. Obligations DSA précises pour une micro-entreprise de jeu (article par article).
- Capacité réelle d'un serveur pour un MMO tactique (mes estimations doivent être validées par test de charge).
- Nombre de joueurs de Brighter Shores hors Steam (le jeu a-t-il un launcher propre ?). Même question pour Albion hors Steam.
- Réception des joueurs de Dofus 3 (Unity) : couverte par d'autres dossiers de l'étude.

---

## Sources

- https://en.wikipedia.org/wiki/RuneScape
- https://en.wikipedia.org/wiki/RuneScape_Classic
- https://en.wikipedia.org/wiki/Jagex
- https://en.wikipedia.org/wiki/Old_School_RuneScape
- https://oldschool.runescape.wiki/w/Bot
- https://en.wikipedia.org/wiki/Brighter_Shores
- https://brightershoreswiki.org/w/Brighter_Shores
- https://store.steampowered.com/app/2791440/Brighter_Shores/
- https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&l=english
- https://steamcharts.com/app/2791440
- https://en.wikipedia.org/wiki/Tibia_(video_game)
- https://en.wikipedia.org/wiki/CipSoft
- https://www.tibia.com/community/?subtopic=worlds
- https://fr.wikipedia.org/wiki/Dofus
- https://en.wikipedia.org/wiki/Dofus
- https://fr.wikipedia.org/wiki/Ankama
- https://en.wikipedia.org/wiki/Wurm_Online
- https://steamcharts.com/app/1179680
- https://www.havenandhearth.com/portal/
- https://www.havenandhearth.com/portal/about
- https://projectgorgon.com/
- https://store.steampowered.com/app/342940/Project_Gorgon/
- https://steamcharts.com/app/342940
- https://en.wikipedia.org/wiki/Albion_Online
- https://de.wikipedia.org/wiki/Albion_Online
- https://steamcharts.com/app/761890
- https://en.wikipedia.org/wiki/Kenshi_(video_game)
- https://github.com/clockworklabs/SpacetimeDB
- https://steamcharts.com/app/3454650
- https://github.com/heroiclabs/nakama
- https://fly.pieter.com
- https://www.hetzner.com/dedicated-rootserver/matrix-ax/
- https://www.paddle.com/pricing
- https://partner.steamgames.com/doc/gettingstarted/appfee
- https://www.cnil.fr/fr/rgpd-par-ou-commencer
- https://digital-strategy.ec.europa.eu/en/policies/digital-services-act-package

---

## Vérification (2026-12-03)

Passe de fact-checking adversarial. Le budget WebSearch partagé était épuisé, comme lors de la rédaction : toutes les vérifications ont été faites par **lecture directe (WebFetch)** des sources primaires citées. Aucune source Reddit ni ResetEra n'est utilisée comme source d'opinion. La seule mention de Reddit est un fait : la page Steam de Brighter Shores dit que l'équipe suit Reddit et X.

**Confirmé (chiffres relus à la source)**
- Brighter Shores : pic de 17 084 (novembre 2024), 102,24 de moyenne en novembre 2026, toute la série mensuelle ; avis « Mixtes » à 67 % sur 8 591 ; avis récents à 45 % (sur 20 avis seulement). Citation « It's super unsocial, players are nearly instanced » vérifiée (avis Steam, 3,3 h). Avis de 664 h qui annule son Premium Pass, vérifié.
- Project: Gorgon : sortie 1.0 le 28/01/2026, early access le 12/03/2018, 24,50 €, VIP 9,99 €, emplacements 19,50 €, démo plafonnée au niveau 15 par compétence, 81 % sur 4 254 avis, pic de 4 114 (février 2026), 2 231 de moyenne en février et 227,55 en novembre.
- Tibia : 4 fondateurs, janvier 1997, record de 64 028 le 28/11/2007 (aussi affiché sur tibia.com), BattlEye le 18/04/2017, 4 959 bannis en janvier 2009, détection automatique environ mensuelle, 90 mondes.
- RuneScape : beta le 4/01/2001, abonnement le 27/02/2002, 29 employés en 2003, perte de 60 000 abonnés lors des restrictions de 2007, Botany Bay 2012-2018, plus de 3 Md$ cumulés en janvier 2026, rachat de Jagex 910 M£ (février 2024, CVC et Haveli).
- OSRS : record de 241 016 (3 août 2025, GameSpot), 449 351 votes en 2013, seuil 75 % puis 70 % (2022).
- Dofus/Ankama : fondation le 15/05/2001, sortie le 1/09/2004, 450 000 joueurs en 2005, 3 M et 500 000 abonnés en 2011, CA de 45 M€ (2010) et 37,5 M€ (2023), environ 450 employés en 2010, Dofus 3 le 3/12/2024, 19 serveurs internationaux devenus 4 puis 1 (octobre 2022), Ogrines.
- Kenshi : environ 12 ans, vigile à mi-temps, équipe en 2013, early access en mars 2013, 1.0 le 6/12/2018, 1 M (septembre 2020), 3 M (mai 2026), OGRE, Kenshi 2 sous Unreal.
- Wurm : fondateurs, Notch parti en 2007, Java/OpenGL, 2 employés connus en 2011, plafond de compétences et premium, Wurm Unlimited (octobre 2015), Steam (2020), pic de 1 226 (août 2020).
- Albion : pic Steam de 27 208 (avril 2024), Unity, Berlin, plus de 5 M d'inscrits, F2P en avril 2019, mobile en 2021, Xbox le 21/04/2026.
- BitCraft : pic de 4 382 (juin 2025), série mensuelle. SpacetimeDB : module unique pour BitCraft (affirmation de l'éditeur), Rust/C#/TypeScript/C++, BSL 1.1 qui passe en AGPLv3 avec exception de liaison.
- Hetzner (AX42 à 99 €, AX102 à 259 €, AX162 à 614 € HT par mois), Paddle (5 % + 0,50 $, Merchant of Record), Steam Direct (100 $, récupérables à 1 000 $ d'AGR), DSA (proportionnalité, signalement, motivation, appel, obligations allégées pour les micro et petites entreprises), fly.pieter.com (F-16 à 29,99 $, « 100% made with AI », Cursor + Three.js).

**Corrigé**
- **Bot Nuke 2011** : ce n'était pas « 1,5 million de bots bannis en une journée ». Le 25/10/2011, Jagex a annoncé avoir *récemment* banni plus de 1,5 million de bots (corrigé dans le TL;DR, la chronologie et la section 1).
- **Revenus de RuneScape** : le milliard de dollars de 2018 est un **cumul depuis le lancement**, pas un revenu annuel. L'attribution « Ukie, via Game Developer » n'a pas pu être vérifiée et a été remplacée par Wikipédia RuneScape.
- **Botany Bay** : n'apparaît pas sur la page OSRS Wiki citée. La source a été remplacée par Wikipédia RuneScape, qui confirme 2012-2018.
- **Restrictions d'échange de 2007** : date précisée (10/12/2007) et retour de l'échange libre (1/02/2011). Le chiffre de 60 000 abonnés a été sourcé.
- **Albion** : ce n'est plus « un seul monde ». Il compte 3 serveurs régionaux depuis 2023-2024 (corrigé dans le tableau, la section 8 et la recommandation). La beta publique de 2014 a été marquée non revérifiée. La moyenne de novembre 2026 (5 940) a été ajoutée.
- **Project: Gorgon** : la rétention post-1.0 n'est **pas stabilisée** (baisse continue jusqu'en novembre 2026). Le pattern « −95 %, stable » a été corrigé, et les tailles d'échantillon des avis récents ajoutées (44).
- **Eratz/Henual** : Wikipédia FR parle d'un bug de **multiplication d'objets** exploité par des joueurs, sans les qualifier de serveurs « 1.29 ». La formulation a été corrigée.
- **Dofus Rétro** : 24/09/2019 confirmé par Wikipédia FR, mais Wikipédia EN mentionne des serveurs Retro 1.29 dès 2016. La divergence est signalée.
- **Brighter Shores** : la durée de l'early access, « peut-être six mois », a été confirmée par le wiki, mais la page Steam dit désormais « jusqu'à achèvement de la liste ». La liste des fonctionnalités manquantes est rattachée à la feuille de route Steam : l'échange et les classements sont désormais cochés, tandis que les groupes, les donjons, les événements multijoueurs et le PvP restent à venir.
- **LiteBringer** : le jeu n'a pas été « fermé ». Son développement et son support ont été arrêtés en mars 2022, et il reste jouable.
- **CNIL** : la page dit « 4 actions principales » sans en donner les intitulés. La liste du dossier a été requalifiée en synthèse (ANALYSE).
- **Tibia** : le chiffre en ligne est un instantané (18 293 puis 16 895). La date d'introduction du premium (2001) n'apparaît pas sur la page CipSoft : elle est marquée non revérifiée.
- **Haven & Hearth** : la page « about » ne mentionne ni permadeath, ni client open-source, ni resets planifiés. L'avertissement sur l'effacement des cartes concerne l'alpha. Ces points restent marqués non vérifiés.
- **Hetzner** : ajout des 49 € de frais d'installation et précision « à partir de ».
- **Gorgon** : CV des fondateurs précisés (Eric Heimburg : Asheron's Call 1/2 et Star Trek Online ; Sandra Powers : productrice sur Asheron's Call et EverQuest II).

**Toujours non vérifié** (marqué dans le texte)
- Revenus de fly.pieter.com (environ 1 M$ annualisé, annonce sur X) et durée de développement. X n'est pas lisible sans recherche.
- Équipe de Haven & Hearth (loftar et jorb), permadeath et open-source.
- Date de la beta publique d'Albion, taille d'équipe et rachat par Stillfront.
- Moteur client de BitCraft (Unity).
- Ankama Shield, Jagex Accounts, serveurs mono-compte Dofus, rôle de l'Arcom comme coordinateur DSA, interdiction des loot boxes en Belgique, consentement parental à 15 ans, commission Steam de 30 % et ses paliers.
- Introduction du premium de Tibia en 2001.

**Données manquantes importantes, repérées pendant la vérification**
- Une partie de la lenteur de Brighter Shores est attribuée par un joueur à la **mise en conformité réglementaire au Royaume-Uni** (Online Safety Act ?) : à creuser, car la conformité peut absorber le temps d'un solo.
- BitCraft connaît des **remontées cycliques** de population (mars 2026, novembre 2026), probablement liées à des mises à jour majeures. Le rythme des MAJ, plus que le lancement, semble piloter la population : à documenter.
- Pas de données de rétention J1/J7/J30 publiques pour ces jeux. Les moyennes mensuelles de SteamCharts restent un proxy grossier.
