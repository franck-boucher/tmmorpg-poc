# Économie de MMO : faucets/sinks, inflation, hôtel des ventes, craft, RMT et bots

> **Périmètre** : l'économie comme *système* dans les MMO qui durent : OSRS, EVE Online, WoW (Token), Albion Online, Path of Exile, Fantasy Westward Journey (梦幻西游), Diablo 3 (hôtels des ventes), Throne and Liberty, Lost Ark, New World, Dofus et Wakfu. Période : 1997 (Ultima Online) à décembre 2026, avec l'accent sur 2015-2026.
> **Méthode** : pages primaires lues directement (wikis de joueurs OSRS et EVE University, devblogs et rapports économiques officiels, manifeste de Grinding Gear Games, articles 36kr et TapTap, Wikipédia pour les faits datés). S'y ajoute un recoupement avec le corpus déjà collecté dans ce projet : transcripts YouTube Dofus (HUZ REPLAY, DAIGO, Last-baroudeur, Fekah), avis Steam, JOL, forums MMORPG.com. Reddit et ResetEra sont exclus. Les médias de review ne servent qu'aux faits.
> **Limite importante** : le quota de recherche web partagé entre agents était **épuisé** au démarrage de ce dossier. Aucune nouvelle requête de moteur n'a pu être faite. Tout vient de pages ouvertes directement par URL connue (environ 30 lectures) et des dossiers précédents du projet. Les trous sont listés en « Zones d'ombre ».
> **Légende** : [FAIT] vérifié sur la source citée · [MAJ] opinion majoritaire des joueurs · [MIN] opinion minoritaire · [ANALYSE] notre déduction · [NV] non vérifié.
> **Date** : 4 décembre 2026.

---

## TL;DR

- **Une économie de MMO, c'est une baignoire.** Les *faucets* (robinets) créent la monnaie : drops, quêtes, vente aux PNJ, alchimie. Les *sinks* (bondes) la détruisent : taxes, réparations, téléportations, frais de craft, luxe. Si les robinets coulent plus que les bondes pendant des années, les prix montent sans fin. C'est l'**inflation**, et le nouveau joueur n'arrive plus à rien s'acheter. Wikipédia la résume en une règle : il faut un équilibre entre croissance des joueurs, sources et puits, sinon l'unité de monnaie achète moins ([Virtual economy](https://en.wikipedia.org/wiki/Virtual_economy)). [FAIT]
- **Le meilleur sink moderne est la taxe d'hôtel des ventes (HDV) adossée à un rachat-destruction.** OSRS a introduit une taxe de 1 % le 9 décembre 2021, passée à **2 % le 29 mai 2025**, plafonnée à 5 M de pièces par objet. Une partie finance un robot qui **rachète et détruit** des objets haut de gamme. Mod Ash chiffre le stock détruit à environ **4 283 milliards de pièces** en valeur, et estime que « probablement bien plus de la moitié » des pièces taxées sont simplement retirées du jeu plutôt que réinjectées par le rachat ([OSRS Wiki](https://oldschool.runescape.wiki/w/Grand_Exchange)). [FAIT]
- **Le jeton premium échangeable (PLEX, Bond, WoW Token, Ogrines) légalise le RMT.** Il sert aussi de **thermomètre de l'inflation**, puisque son prix en or est public. Mais il ne tue pas le marché noir quand le taux officiel est bien moins bon que celui des sites illégaux. C'est le cas de Dofus en 2026 : des joueurs parlent d'un écart de 1 à 10, voire 1 à 100. [FAIT pour les mécanismes, MAJ pour l'écart]
- **Une monnaie premium branchée sur l'HDV du butin est perçue comme pay-to-win, et les joueurs la détectent en quelques heures.** Throne and Liberty (Lucent) : « It's not PvP, it's Pay-vs-Poor » (joueur à 514 h, Steam). Diablo 3 a fermé son HDV en argent réel (annonce le 17/09/2013, fermeture le 18/03/2014) ; son ancien directeur Jay Wilson a dit en mars 2013 que les HDV avaient « really hurt » le jeu. [FAIT + MAJ]
- **Les bots sont un problème de design avant d'être un problème de modération.** Ankama a supprimé plus de 2 M de comptes en 2013, Jagex a annoncé 1,5 M de bots bannis en 2011, Amazon plus d'un million en 2022 sur Lost Ark. Chaque fois, ils reviennent. En octobre 2026, Tot juge la situation de Dofus « de plus en plus critique », avec des bots que l'IA aide à s'adapter. [FAIT]
- **Ce qui marche contre les bots** : rendre le farm automatisable **non rentable**. Les leviers : restrictions de commerce pour les comptes neufs (OSRS : 20 h de jeu, 10 points de quête, niveau total 100), limites d'achat par période, butin rare non botable, monnaies liées, graphe des échanges, bans différés. Ankama en arrive en 2026 à des **serveurs où l'échange est réservé à la guilde** : un aveu d'échec, et Last-baroudeur trouve le tout « un peu comme une prison ». [FAIT + ANALYSE]
- **La friction volontaire protège l'économie.** Chris Wilson (Path of Exile, 2017) : un échange trop facile accélère l'équipement, force à baisser les drops, creuse l'écart entre joueurs et sert les bots. Path of Exile garde un commerce manuel ; Albion a des marchés régionaux. [FAIT]
- **Une économie 100 % joueurs est le cœur émotionnel des MMO tour par tour qui durent.** Dofus 1.x (drop → HDV → métiers → forgemagie → Dofus) et 梦幻西游 depuis 23 ans en sont la preuve. NetEase a refondu l'économie de son serveur 畅玩服 (2025) en gardant le commerce libre comme pilier. Sa « banque centrale » : moins de drops de monnaie, plafonds par activité, tests anti-scripts, gros puits aléatoires et taxe de marché passée de 1 % à 5 % en 2009. Résultat, selon l'auteur communautaire TapTap : une monnaie qui « 浮而不崩 », qui flotte sans s'effondrer. [FAIT pour les mesures ; jugement d'un auteur communautaire pour le résultat]
- **La perte, c'est le sink qui crée de la demande.** Full loot d'Albion, durabilité d'OSRS, mort définitive du serveur Ombre de Dofus (« économie infinie » parce que l'équipement est détruit, selon un créateur). Sans destruction d'objets, le craft meurt dès que tout le monde est équipé. [FAIT + MAJ]
- **Pour un dev solo, l'intégrité est vitale.** Les failles de duplication ont coûté à Ankama une maintenance avec retour arrière des serveurs Eratz et Henual aux données du 14 juillet 2019, et un rollback de 3 semaines sur Rétro (mars 2026). Lors de la fusion de Rétro en 2020 (9 serveurs en 3), les kamas au-delà de **2 147 483 647** ont été perdus : c'est la limite d'un entier 32 bits. Il faut des transactions atomiques, un identifiant par objet, un bilan monétaire quotidien et des alertes automatiques. [FAIT + ANALYSE]
- **Le craft que les joueurs aiment est un craft qui compte** : il fabrique le meilleur équipement, donne une réputation et repose sur une prise de risque comme la forgemagie. Ils détestent le farm de métier comme corvée (« sauver le monde et finir à récolter des carottes », vétéran de Wakfu), la récolte dévalorisée par les bots et le RNG d'amélioration payant (honing de Lost Ark). [MAJ]

---

## Chronologie & chiffres clés

| Date | Jeu | Événement économique | Chiffre | Statut | Source |
|---|---|---|---|---|---|
| 2004-2007 | Marché du RMT | Estimations de la taille du marché secondaire | > 100 M$ (Castronova, 2004, eBay + itemBay) ; 880 M$ (président d'IGE, 2005) ; ~2 Md$ (extrapolation 2007) | FAIT (estimations) | [Wikipédia Virtual economy](https://en.wikipedia.org/wiki/Virtual_economy) |
| 2005-2006 | Gold farming | Main-d'œuvre | > 100 000 farmers à plein temps en Chine (NYT 2005) ; > 150 000 employés, 145 $/mois en moyenne, 80-85 % en Chine (rapport Heeks) | FAIT (estimations) | [Wikipédia Gold farming](https://en.wikipedia.org/wiki/Gold_farming) |
| 2007 | EVE Online | CCP embauche Eyjólfur Guðmundsson, premier économiste d'un studio de jeu (départ en juillet 2014) | — | FAIT | [Wikipédia EVE](https://en.wikipedia.org/wiki/Eve_Online) |
| 10/12/2007 | RuneScape | Fin du commerce libre (limites d'échange anti-RMT) | Bots et RMT en forte baisse, réactions mitigées | FAIT | [OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot) |
| 07/2009 | 梦幻西游 | Taxe de transaction de l'or relevée de 1 % à 5 % | « 宏观调控 » (régulation macro) | FAIT (article communautaire) | [TapTap](https://www.taptap.cn/moment/695248481916289083) |
| 2009 | EVE Online | Le PDG d'une banque de joueurs (EBank) retire 200 Md d'ISK et les convertit en argent réel | ≈ 4 590 US$ | FAIT | [Wikipédia EVE](https://en.wikipedia.org/wiki/Eve_Online) |
| 25/02/2010 | Dofus | Annonce des Ogrines, puis Bourse aux Kamas (juin 2010) | Les Ogrines achetées avec des kamas sont liées au compte | FAIT | [JOL](https://dofus.jeuxonline.info/actualite/25928/ogrines-delorean), [JOL Ogrines](https://dofus.jeuxonline.info/article/8190/ogrines) |
| 01/02/2011 | RuneScape | Retour du commerce libre après référendum | Meilleure détection du RMT citée | FAIT | [OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot) |
| 25/10/2011 | RuneScape | « Bot Nuking Day » (ClusterFlutterer) | 98 % des bots touchés selon Jagex ; > 1,5 M bannis | FAIT | idem |
| 09/2012 | RuneScape | Botwatch (détection et ban automatiques) | — | FAIT | idem |
| 12/06/2012 | Diablo 3 | Hôtel des ventes en argent réel | 1 $ par équipement, 15 % sur les commodités, +15 % au retrait ; HDV en or : 15 % | FAIT | [Wikipédia D3](https://en.wikipedia.org/wiki/Diablo_III) |
| 20/12/2012 (devblog ; application annoncée début 2013) | Wakfu | Refonte des Kamas (frappés à partir de minerai, trop rares) | ×10 rétroactif sur les stocks et les prix | FAIT | [JOL](https://wakfu.jeuxonline.info/actualite/38373/devblog-refonte-kamas) |
| 07/08/2013 | Dofus | Campagne anti-bot | > 2 M de comptes supprimés, 120 000 bannis la 1re semaine, -65 à 70 % de bots aux heures de pointe en zone gratuite, DDoS en représailles | FAIT | [Millenium](https://www.millenium.org/news/128363.html) |
| 17/09/2013 → 18/03/2014 | Diablo 3 | Annonce puis fermeture des deux HDV | — | FAIT | [Wikipédia D3](https://en.wikipedia.org/wiki/Diablo_III) |
| 30/03/2015 | OSRS | Old School Bond | 9,99 $ = 14 jours de membre ; conversion en échangeable : 10 % de la valeur | FAIT | [OSRS Wiki Bond](https://oldschool.runescape.wiki/w/Old_School_bond) |
| 07/04/2015 | WoW | WoW Token (Amériques) | 30 000 or au lancement (Europe : 35 000 ; Corée : 120 000 ; Taïwan : 250 000) | FAIT | [Warcraft Wiki](https://warcraft.wiki.gg/wiki/WoW_Token) |
| 02/11/2017 | Path of Exile | « Trade Manifesto » de Chris Wilson | — | FAIT | [Forum PoE](https://www.pathofexile.com/forum/view-thread/2025870) |
| 06/08/2019 | Dofus | Faille de duplication sur Eratz/Henual « depuis plusieurs années » | Serveurs en maintenance, ramenés aux données du 14 juillet ; Dofus Rétro annoncé en serveur additionnel (fermeture ultérieure d'Eratz/Henual non confirmée par cette source) | FAIT | [JOL](https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129) |
| 2019 | OSRS | Prix du marché noir | 1 M de pièces ≈ 0,50 US$ (The Economist) | FAIT | [Wikipédia OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape) |
| 18/03/2020 | Dofus Rétro | Fusion de 9 serveurs en 3 serveurs internationaux (Boune, Crail, Galgarion) | Kamas au-delà de 2 147 483 647 perdus | FAIT | [Millenium](https://www.millenium.org/news/360132.html) |
| 04/11/2021 | New World | Partage familial Steam désactivé (« bots, gold sellers, ban evaders ») | — | FAIT | [Wikipédia NW](https://en.wikipedia.org/wiki/New_World:_Aeternum) |
| 09/12/2021 | OSRS | Taxe HDV de 1 % et puits d'objets (20 objets) | Plafond de 5 M par objet | FAIT | [OSRS Wiki Update](https://oldschool.runescape.wiki/w/Update:Grand_Exchange_Tax_%26_Item_Sink) |
| 2022 (mois [NV]) | Lost Ark | Vague de bans | « over a million » de comptes (titre PC Gamer ; date de l'article non relue) | FAIT (chiffre) | [PC Gamer](https://pcgamer.com/lost-ark-is-banning-over-a-million-accounts-for-using-bots) |
| 14/02/2025 | Throne and Liberty | Consolidation des serveurs de 107 à 25 | Pic > 300 000 sur Steam en oct. 2024 | FAIT | [Wikipédia TL](https://en.wikipedia.org/wiki/Throne_and_Liberty) |
| 29/05/2025 | OSRS | Taxe HDV portée à 2 % (mise à jour non soumise au vote), exonération des objets de début de jeu | Puits : ~4 283 Md de pièces en valeur | FAIT | [OSRS Wiki GE](https://oldschool.runescape.wiki/w/Grand_Exchange) |
| 2025 | 梦幻西游 | Serveur 畅玩服 : « 重构经济系统但是保留最重要的自由交易 » | NetEase jeux 2025 : 92,1 Md de yuans (+10,2 %) | FAIT | [36kr](https://www.36kr.com/p/3679018796773255) |
| 01/2026 | OSRS | Un tribunal britannique juge que l'or d'OSRS peut être traité comme un bien | — | FAIT | [Wikipédia OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape) |
| 24/03/2026 | Dofus Rétro | Rollback de 3 semaines à cause d'un exploit | — | FAIT annoncé | [YouTube Joy Stick](https://www.youtube.com/watch?v=ecp2lJOoI3w) |
| 08-10/2026 | EVE Online | Monthly Economic Reports : delta de l'ISK active | +82,2 T (août) ; −144,7 T (sept.) ; +1,1 T (oct.) | FAIT | [MER oct. 2026](https://www.eveonline.com/news/view/monthly-economic-report-october-2026) |
| 10-11/2026 | Dofus | Crise des bots ; plan : dette de kamas, restrictions avant ban, serveurs 2027 à échange réservé à la guilde | — | FAIT annoncé | [HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM), [Last-baroudeur](https://www.youtube.com/watch?v=qAWHq1Pm8Lo) |

---

## Analyse détaillée

### 0. Le modèle de base : robinets, bondes, et ce qui les fait déraper

**Les robinets (faucets)** créent de la monnaie ex nihilo. Dans OSRS, la source principale de pièces est l'**alchimie de haut niveau** (transformer un objet en or auprès du jeu), complétée par les drops de PNJ, le vol à la tire et la vente aux boutiques ([OSRS Wiki Item sink](https://oldschool.runescape.wiki/w/Item_sink)). Dans Dofus, ce sont les drops de kamas, les quêtes, l'Almanax et la vente aux PNJ. [FAIT pour OSRS]

**Les bondes (sinks)** détruisent la monnaie : réparations d'équipement dégradable (Barrows, cristal), péages (bateaux, wagonnets), boutiques PNJ (runes), frais d'instance, coûts de mort, construction de maison (le Gold Sink coûte « plus de 100 millions » de pièces), conversion des Bonds et taxe HDV ([OSRS Wiki Item sink](https://oldschool.runescape.wiki/w/Item_sink)). OSRS distingue explicitement **money sinks** (or) et **item sinks** (objets). Le wiki note que la plupart des armes et armures haut de gamme sont liées à l'un ou à l'autre : le luxe finance la stabilité. [FAIT]

**Les trois dérapages classiques** :
1. **Inflation monétaire** : les robinets dépassent les bondes. Les prix montent, le nouveau venu est exclu et l'ancien se sent riche, mais personne ne vend. Le gold farming accélère le phénomène, et un exploit peut provoquer une hyperinflation ([Virtual economy](https://en.wikipedia.org/wiki/Virtual_economy)). [FAIT]
2. **Mudflation** (inflation d'objets) : chaque extension ajoute un meilleur équipement, l'ancien perd toute valeur et les métiers qui le fabriquaient meurent. C'est le problème des jeux sans destruction d'objets. [ANALYSE, notion classique]
3. **Déflation et effondrement des ressources** : les bots inondent le marché de ressources de base, dont les prix s'effondrent, et le récolteur humain n'a plus de raison d'exister. Le wiki OSRS cite les herbes des druides du chaos ([OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot)). Dans Dofus, un bûcheron ne trouve plus d'ébène et voit les prix s'effondrer (commentaire YouTube, 39 likes, corpus du projet). [FAIT + MAJ]

**Le paradoxe des bots** : ils provoquent à la fois l'**inflation** de la monnaie (ils farment de l'or et le revendent) et la **déflation** des ressources (ils les produisent en masse). Le wiki OSRS note un effet de plus : quand un botteur riche est banni, ses objets rares sortent de la circulation, ce qui en fait monter le prix ([OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot)). [FAIT]

---

### 1. OSRS : la taxe-puits, les Bonds et les restrictions des comptes neufs (référence n°1)

**Contexte & chiffres [FAIT]**
- **Taxe HDV** introduite le 09/12/2021 à 1 %, arrondie à l'inférieur (aucune taxe sous 100 pièces), plafonnée à 5 M par objet. Sont exonérés les outils de débutant et les Bonds ([Update](https://oldschool.runescape.wiki/w/Update:Grand_Exchange_Tax_%26_Item_Sink)).
- **Puits d'objets** : une cagnotte alimentée par une partie de la taxe rachète automatiquement 20 objets haut de gamme (Twisted Bow, Scythe of Vitur, godswords, etc.) puis les **supprime**. Ce rachat respecte un quota quotidien par objet et n'a lieu que si la cagnotte peut payer. Jagex a choisi une liste courte pour « monitor exactly how much money is coming in and out » ([Update](https://oldschool.runescape.wiki/w/Update:Grand_Exchange_Tax_%26_Item_Sink)).
- **Passage à 2 % le 29/05/2025** (mise à jour « Yama CAs & More! », classée Game Integrity, sans vote), avec exonération des objets bas de gamme : flèches et fléchettes de bronze à acier, pain, crevettes, homards, tablettes de téléportation, outils. Le puits ne peut pas dépenser plus que ce que la taxe a collecté. Mod Ash : « Probably well over half the taxed coins are drained » (estimation, pas une mesure). Exemple de détruits : environ 38 000 godswords Bandos (≈ 496 Md) et 253 000 colliers occultes (≈ 69 Md), pour **4 283 058 405 472 pièces** en valeur estimée ([OSRS Wiki GE](https://oldschool.runescape.wiki/w/Grand_Exchange)).
- [ANALYSE] Si le rachat-destruction représente moins de la moitié des pièces taxées, la taxe a prélevé **plus de 8 500 milliards de pièces** en 3,5 ans. Prudence : les 4 283 Md sont des valeurs au prix actuel, pas historiques. L'ordre de grandeur reste éloquent.
- **Limites d'achat** par tranche de 4 heures, aucune limite à la vente ; certains objets partagent une limite (les potions de prière, toutes doses confondues). **8 emplacements** d'offre pour les membres, **3** en gratuit, et les gratuits n'achètent que des objets gratuits ([OSRS Wiki GE](https://oldschool.runescape.wiki/w/Grand_Exchange)).
- **Restrictions des comptes F2P neufs** : il faut **20 h de jeu, 10 points de quête et un niveau total de 100** avant de pouvoir vendre certains objets à l'HDV. Le but annoncé est d'empêcher les produits botés et du marché noir d'entrer dans l'économie (tweet de Mod Ash, 2018, cité par le wiki).
- **Bond** (30/03/2015) : 9,99 $ / 8,99 € = 14 jours de membre ; 20 bonds = 12 mois. Un bond acheté en argent est échangeable. Dès qu'il est échangé, il devient non échangeable, et le rendre de nouveau échangeable coûte **10 % de sa valeur HDV** (1 154 535 pièces sur un prix de 11 545 347 au relevé du wiki) : **c'est un sink en soi**. Garde-fous ajoutés : impossible d'utiliser un bond dans les 3 minutes précédant un redémarrage du serveur (22/03/2023), 3 codes d'abonnement par semaine maximum (janvier 2024), puis plus de codes du tout (juillet 2024) ([OSRS Wiki Bond](https://oldschool.runescape.wiki/w/Old_School_bond)).
- **Historique anti-bot (RuneScape)** : fin du commerce libre en décembre 2007, retour après référendum en février 2011, « Bot Nuking Day » le 25/10/2011 (98 % des bots touchés, plus de 1,5 M bannis), Botwatch en septembre 2012. Des mondes-prisons cachés (385/386) ont été abandonnés parce que les bots finissaient toujours par revenir sur les mondes joueurs (Mod Acorn, 2018) ([OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot)).
- **Marché noir** : 1 M de pièces ≈ 0,50 $ en 2019 (The Economist). Au Venezuela, le farm d'or a servi de revenu pendant la crise, et des hispanophones ont été harcelés à cause de cette image. Un ancien développeur de contenu de Jagex a utilisé des outils internes pour pirater des comptes de joueurs et revendre leur or et leurs objets : plus de 360 000 £ ; peine de 3 ans avec sursis de 2 ans, annoncée le 4/09/2026. En janvier 2026, un tribunal a jugé que l'or d'OSRS peut être traité comme un bien ([Wikipédia OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape)).

**Pourquoi ça marche [ANALYSE + MAJ]**
1. **La taxe est perçue comme juste** : elle est faible, plafonnée, exonère les débutants et finance un mécanisme visible (les objets sont rachetés au prix du marché, le vendeur n'y perd rien). Le joueur ne la voit pas comme une ponction, mais comme ce qui garde la valeur de son Twisted Bow.
2. **Le Bond fixe un taux de change officiel et public.** Le prix du Bond en or est un **indice d'inflation** lisible par tous.
3. **L'intégrité est un contrat social.** En juillet 2019, après un tollé contre des « promotions partenaires », Jagex a clos les sondages en cours (résultats massivement négatifs) et s'est engagé à ne pas ajouter de microtransactions ([Wikipédia OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape)). Le corpus du projet note que la communauté défend farouchement ce principe [MAJ].
4. **Les comptes neufs n'accèdent pas tout de suite au marché.** Un bot neuf ne peut donc pas écouler sa production, et le coût d'un compte « vieilli » augmente.

**Ce qui tire vers le bas** : les bots restent omniprésents dans les avis récents (bans contestés, hausse de l'abonnement, août 2025, corpus du projet). Le passage à 2 % s'est fait **sans vote**, alors que le jeu vit de ses sondages. Nous n'avons pas pu lire la réaction des joueurs (voir Zones d'ombre).

---

### 2. EVE Online : l'économie comme produit, publiée chaque mois

**Faits**
- En **2007**, CCP devient le premier studio à embaucher un économiste, Eyjólfur Guðmundsson (ex-doyen de l'université d'Akureyri, parti en juillet 2014) ([Wikipédia EVE](https://en.wikipedia.org/wiki/Eve_Online)). [FAIT]
- Économie « largely player-driven » : les PNJ ne vendent que les livres de compétences et les plans, tout le reste est miné et fabriqué par les joueurs. Le jeu affiche des **graphiques de prix** (canal de Donchian, moyenne quotidienne), et le RMT est interdit. Des matériaux supplémentaires apparaissent dans les zones sous-peuplées pour répartir la population ([Wikipédia EVE](https://en.wikipedia.org/wiki/Eve_Online)). [FAIT]
- **Monthly Economic Report** toujours publié en 2026, avec téléchargement des **données brutes** (zip CSV). Il couvre les robinets et bondes, la masse monétaire, les indices de prix des minerais et des modules, la production, la destruction et le minage. Octobre 2026 : delta de l'ISK active de +1,1 T contre −144,7 T en septembre et +82,2 T en août. Le texte ne donne aucune explication de la chute de septembre ([MER oct.](https://www.eveonline.com/news/view/monthly-economic-report-october-2026), [MER sept.](https://www.eveonline.com/news/view/monthly-economic-report-september-2026)). [FAIT]
- **PLEX** : 500 PLEX = 30 jours d'Omega ; 5 500 = 360 jours ; 450 = 30 jours d'entraînement multi-personnage. L'exemple du wiki donne environ 1 milliard d'ISK par PLEX, et la taxe de courtier de 3 % fait office de sink. Le wiki note qu'acheter le temps de jeu directement en argent est « almost always cheaper » que de passer par le PLEX ([EVE University](https://wiki.eveuniversity.org/PLEX)). [FAIT]
- **La destruction est le grand sink** : chaque vaisseau détruit est un objet qui sort du jeu et une demande de fabrication qui naît. [ANALYSE, cohérente avec la catégorie « destruction » des MER]

**Leçons** : (1) **publier ses indicateurs crée de la confiance** et transforme l'économie en contenu (des joueurs analysent les MER) ; (2) la **destruction** fait vivre l'industrie ; (3) un **économiste**, ou chez nous un agent-économiste, est un poste à part entière. [ANALYSE]

---

### 3. Albion Online : 100 % joueurs, full loot et marché noir

**Faits**
- « Fully player driven economy », « All equipment and items are made by other players ». **Full loot** dans les zones rouges et noires, premium achetable avec de l'or ou de l'argent du jeu, F2P depuis avril 2019, plus de 5 M de comptes sur trois serveurs ([Wikipédia Albion](https://en.wikipedia.org/wiki/Albion_Online)). [FAIT]
- Christoph Hombergs (Sandbox Interactive) explique que la plupart des joueurs traitent leur équipement « comme un consommable ». Le **Marché noir** rachète des objets fabriqués par les joueurs et les réinjecte comme butin de monstres : **tout le butin est donc fabriqué par des joueurs**, et le système sert de puits ([Mein-MMO](https://mein-mmo.de/en/albion-online-geheimnis-des-erfolgs,1517698), via le corpus du projet). [FAIT]
- Le serveur Europe (29/04/2024) a été vendu comme un départ « sans le bagage économique et politique » ; record Steam de 27 208 ([PCGamesN](https://www.pcgamesn.com/albion-online/europe-launch)). [FAIT]
- **Voix des joueurs** : la perte d'équipement donne de la valeur au craft (thème présent dans 12 vidéos du corpus YouTube MMO) ; Fekah (Dofus, 39 k vues) cite Albion comme « modèle d'intransigeance » contre la triche. Les joueurs de Dofus réclament de « bannir les acheteurs comme WoW ou Albion » ([HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=608s)). [MAJ]

**Leçon clé** : le **marché noir PNJ** est la pièce maîtresse. Il crée une demande plancher pour les crafteurs, sert d'item sink et fait que **le drop ne crée pas d'objets**, il redistribue ceux des joueurs. Pour un dev solo, c'est un régulateur automatique : son prix d'achat peut être piloté par un algorithme. [ANALYSE]

---

### 4. Path of Exile : la friction comme politique économique

**Faits (manifeste du 02/11/2017)** ([Forum PoE](https://www.pathofexile.com/forum/view-thread/2025870))
- Les objets sont la mesure principale du progrès, donc l'échange doit exister, mais il doit rester assez contraint pour préserver le défi.
- Un échange facile signifie moins d'étapes d'équipement, donc un progrès qui passe par l'achat plutôt que par le combat.
- Un échange facile **oblige à baisser les taux de drop** ou la difficulté.
- Il **creuse l'écart** entre joueurs commerçants et occasionnels.
- Il **facilite les bots**.
- Principes : presque rien n'est lié au compte, la progression est itérative, la santé à long terme passe avant le confort, et le mode Solo Self-Found sert ceux qui refusent l'échange. Wilson : « We have to prioritise the long-term health of Path of Exile. »
- Le système Trade Market (Chine, Xbox) n'est **pas** prévu pour le PC international.

**Voix des joueurs** : le corpus du projet note que l'échange manuel est jugé **pénible** (PoE1) et que le RMT existe malgré tout, mais la ligne de GGG est globalement respectée [MAJ]. Path of Exile 2 a ajouté un échange de **monnaies** (pas d'objets) en jeu ; la page wiki était bloquée [NV sur les détails].

**Leçon** : il faut **choisir sa friction** au lieu de la subir. HDV pour les ressources et les consommables (fongibles), friction ou marchés locaux pour le haut de gamme : c'est un bon compromis pour un tactical MMO. [ANALYSE]

---

### 5. Fantasy Westward Journey (梦幻西游) : la « banque centrale » d'un MMO tour par tour de 23 ans

**Faits** ([TapTap, article communautaire](https://www.taptap.cn/moment/695248481916289083) ; [36kr](https://www.36kr.com/p/3679018796773255))
- **Trois monnaies séparées** : l'or du jeu (sujet à l'inflation), l'argent réel et les **cartes de temps** (点卡), plus une réserve liée au compte (账号绑定的储备金). La plateforme officielle **藏宝阁** échange l'équipement haut de gamme contre de l'argent réel et est largement isolée des variations de l'or.
- **Réduction de l'offre** : moins de drops d'or et d'équivalents-or, participation aux événements plafonnée, tests visuels pour repérer les comptes scriptés et restreindre les bots, ce qui augmente leur coût par compte.
- **Gros puits aléatoires** : 炼妖 (fusion de familiers), 打书 (apprentissage de compétences), 洗练 (relance de stats). Une seule fonctionnalité a coûté **2,4 milliards d'or** pour tout débloquer.
- **Flux bidirectionnel carte de temps ↔ or** : quand l'or est cher, les riches achètent des cartes et les revendent contre de l'or, ce qui ajoute de l'offre ; quand il est bon marché, les studios de farm et les joueurs achètent de l'or au lieu de recharger, ce qui ajoute de la demande. Un designer y voit un stabilisateur des prix.
- **Taxe de transaction de 1 % → 5 % (juillet 2009)**, présentée comme un outil de « 宏观调控 ».
- Pic PC de **plus de 2,75 M** de joueurs simultanés, atteint le 6 juillet (2025) juste après le lancement du serveur 畅玩服 le 4 juillet (article TapTap ; ce n'est donc pas un pic historique des années 2000) ; certains équipements du 藏宝阁 se vendent des milliers à des dizaines de milliers de yuans.
- **畅玩服 (2025)** : lors de la conférence sur les résultats 2025 (11/02/2026), NetEase dit avoir « 重构经济系统但是保留最重要的自由交易 » (refondu l'économie en gardant le commerce libre), restauré le gameplay classique et abaissé la barrière d'entrée. Le 梦幻西游 PC bat ses records de revenus trimestriels et annuels ([36kr](https://www.36kr.com/p/3679018796773255)).

**Pourquoi c'est important pour nous** : c'est **le grand MMO tour par tour plus ancien que Dofus dont la monnaie est décrite comme toujours sous contrôle** (jugement d'un auteur communautaire TapTap, pas une mesure ; « le seul » serait une affirmation non vérifiée). Sa formule : (a) monnaies séparées par usage, (b) offre plafonnée par activité et non par temps de jeu, (c) puits **désirables** (des jeux de hasard que les joueurs veulent), (d) taxe utilisée comme levier de politique monétaire, (e) RMT canalisé par une plateforme officielle. Le point (e) est **perçu comme pay-to-win en Occident** (corpus du projet) : à adapter, pas à copier. [ANALYSE]

---

### 6. Jetons premium échangeables : PLEX, Bond, WoW Token, Ogrines, Lucent

| Jeton | Date | Ce qu'il achète | Échangeable contre | Garde-fous | Perception |
|---|---|---|---|---|---|
| PLEX (EVE) | ~2008 [NV] | Temps de jeu, boutique | ISK, entre joueurs | Taxe de courtier de 3 % | Accepté, coeur de l'économie |
| WoW Token | 07/04/2015 | 30 jours ; solde Battle.net (15 $ / 13 €, février 2017) | Or, à l'HDV, au prix fixé par le système | Prix dicté par l'offre et la demande, non revendable | Accepté ; présenté comme alternative « sûre » aux vendeurs d'or |
| Bond (OSRS) | 30/03/2015 | 14 jours de membre | Pièces (HDV) | 10 % de conversion, limites | Accepté, la communauté défend l'intégrité |
| Ogrines (Dofus) | 2010 | Abonnement, services, boutique | Kamas (Bourse aux Kamas) | Ogrines achetées avec des kamas liées au compte ; plafonds 180 000 / compte, 150 000 / mois, 60 000 / semaine | Ambivalente : « je farme pour payer mon abo », pay-to-win perçu |
| Lucent (TL) | 2024 | Boutique **et HDV du butin** | Objets de butin entre joueurs | — | **Rejet** : « Pay-vs-Poor » |
| RMAH (D3) | 2012-2014 | Butin contre argent réel | — | Frais de 15 % + 15 % | **Fermé** |

Sources : [EVE University](https://wiki.eveuniversity.org/PLEX), [Warcraft Wiki](https://warcraft.wiki.gg/wiki/WoW_Token), [OSRS Wiki Bond](https://oldschool.runescape.wiki/w/Old_School_bond), [JOL Ogrines](https://dofus.jeuxonline.info/article/8190/ogrines), [Wikipédia D3](https://en.wikipedia.org/wiki/Diablo_III), avis Steam TL (corpus du projet).

**La règle qui se dégage [ANALYSE + MAJ]** :
- **Acceptable** : le jeton achète du **temps de jeu ou des services cosmétiques**, et se revend contre de la monnaie à un **prix de marché public**. La puissance reste fabriquée par des joueurs qui ont joué.
- **Rejeté** : la monnaie premium **achète directement le butin d'autres joueurs** (Lucent, RMAH), ou la puissance passe par du RNG payant (honing de Lost Ark).
- **Effet pervers documenté chez Dofus** : quand le jeton paie l'abonnement, une partie des joueurs **joue pour payer**. L'abonnement coûte 2 à 3 M de kamas par semaine, si bien que des joueurs « ne jouent que pour payer leur abonnement » ([Last-baroudeur](https://www.youtube.com/watch?v=BYTlHqGHDgA&t=303s)). Le farm devient un travail, ce qui **légitime le multi-compte et les bots**. [MAJ]
- **Le jeton ne bat le marché noir que si son taux est compétitif.** Dofus, 2026 : 1 100 Ogrines par semaine contre 2 à 3 M de kamas donnent un taux implicite d'environ 1 800 à 2 700 kamas par Ogrine (notre calcul). Des commentaires (0 à 2 likes, cohérents entre eux) affirment que 20 € rapportent « quelques millions » de kamas via les Ogrines, contre une cinquantaine de millions sur les sites illégaux ([corpus YouTube Dofus](https://www.youtube.com/watch?v=7Tl_ST2HcJM)). [MIN, à vérifier] Si l'écart est de cet ordre, le jeton officiel **ne concurrence pas** le marché noir.

---

### 7. Diablo 3 et Throne and Liberty : quand la monnaie réelle touche le butin

**Diablo 3 [FAIT]** : l'HDV en argent réel ouvre le 12/06/2012 (15 juin aux Amériques). Frais : 1 $ par équipement, 15 % sur les commodités, +15 % au retrait. Il est interdit en mode Hardcore et retiré en Corée au titre des lois anti-jeux d'argent. Jay Wilson, ancien directeur du jeu (mars 2013, il ajoute « I think we would turn it off if we could ») : les HDV ont « really hurt » le jeu. Annonce de fermeture le 17/09/2013, fermeture le 18/03/2014. Le retard serait dû à des **questions juridiques**, puisque la fonction était imprimée sur la boîte ([Wikipédia D3](https://en.wikipedia.org/wiki/Diablo_III)). [ANALYSE] Le drop était calibré pour l'HDV : jouer devenait moins efficace qu'acheter. C'est exactement l'argument de Chris Wilson.

**Throne and Liberty [FAIT + MAJ]** : pic de plus de 300 000 joueurs simultanés sur Steam (octobre 2024), consolidation des serveurs de 107 à 25 le 14/02/2025 ([Wikipédia TL](https://en.wikipedia.org/wiki/Throne_and_Liberty)). Dans les avis Steam les plus utiles (joueurs de 500 à 5 500 h), on lit que le Lucent est « connected directly to the Auction House », « POSSIBLE FOR FREE DOES NOT AUTOMATICALLY MEAN FAIR » (1 491 h), et que « chaque patch crée une économie qui meurt en un mois » (avis Steam relevés dans `03-flops/mmo-flops-gros-studios.md` et `04-tendances/business-monetisation-2016-2026.md`). [MAJ]

**Lost Ark [FAIT + MAJ]** : pic de 1 324 761 sur Steam, plus d'un million de comptes bannis en 2022, mois non revérifié ([PC Gamer](https://pcgamer.com/lost-ark-is-banning-over-a-million-accounts-for-using-bots)), pic mensuel de 8 686 en novembre 2026 ([SteamCharts](https://steamcharts.com/app/1599340)). Dans les discussions Steam, le **RNG d'amélioration** (honing) arrive en tête des reproches : un joueur a perdu trois amis qui avaient beaucoup dépensé sans atteindre leur palier (corpus du projet). [MAJ]

**New World [FAIT + NV]** : partage familial Steam coupé le 04/11/2021 à cause des bots et des vendeurs d'or ([Wikipédia](https://en.wikipedia.org/wiki/New_World:_Aeternum)). Duplication d'or de novembre 2021 et déflation : souvent citées par les joueurs (« massive duping », MMORPG.com) mais non vérifiées dans une source factuelle. Arrêt des serveurs prévu le 31/01/2027.

---

### 8. Dofus : vingt ans d'économie libérale, de sa gloire à sa crise

**Contexte & chiffres**
- **1.x (2004-2009) [FAIT]** : économie 100 % joueurs. La boucle drop → HDV → métiers → forgemagie → Dofus forme un tout ; l'HDV d'Astrub arrive en 2005, la forgemagie spécialisée et le craft sécurisé en 2006 ([JOL Fil du temps](https://dofus.jeuxonline.info/article/8593/dofus-fil-temps)). Les Dofus (œufs de dragon) sont un **Graal social** visible et échangeable. L'abonnement coûte 5 € et la zone gratuite convertit environ 17 % des joueurs mensuels en abonnés (2009, corpus).
- **2.x (2010-2024) [FAIT]** : Ogrines (25/02/2010), Bourse aux Kamas (juin 2010), Ogrines achetées en kamas liées au compte. Semaine d'abonnement à 1 100 Ogrines ([JOL](https://dofus.jeuxonline.info/article/8190/ogrines)). En 2013 : plus de 2 M de comptes supprimés, 120 000 bannis la première semaine ([Millenium](https://www.millenium.org/news/128363.html)). Les alliances (AvA, 2013) passent de guildes de 40 à des blocs de plus de 1 000 joueurs.
- **Failles [FAIT]** : duplication sur Eratz et Henual pendant des années (serveurs mis en maintenance et ramenés aux données du 14/07/2019 ; leur remplacement par Rétro n'est pas confirmé par la source JOL) ; fusion de Rétro (18/03/2020, 9 serveurs en 3) avec perte des kamas au-delà de 2³¹−1 ; rollback de 3 semaines sur Rétro (mars 2026).
- **Unity (2024-2026) [FAIT annoncé]** : abonnement à 5,99 €. Plan anti-bots d'octobre-novembre 2026, lu en direct par Last-baroudeur ([YouTube](https://www.youtube.com/watch?v=qAWHq1Pm8Lo)) :
  - **restriction avant bannissement** en cas de doute (HDV, échanges et coffre de guilde bloqués) ;
  - **dette de kamas** pour les acheteurs détectés, remboursée par leurs gains futurs ;
  - poubelles et dépôt au sol désactivés en 3.8 ;
  - **serveurs du 1er trimestre 2027** où échanges directs, coffre de guilde, forgemagie et craft coopératif sont réservés aux membres d'une même guilde de niveau 9 minimum, après **7 jours** d'ancienneté ; canal commerce fermé, coffres de maison désactivés ;
  - **taxe sur les prix anormaux** à l'HDV, et délai minimum avant de retirer ou modifier une offre contre le « −1 kama » des bots ;
  - pas d'anti-triche kernel ni de vérification d'identité.

**Pourquoi l'économie de Dofus a fait son succès [MAJ]**
- « La main invisible, ce sont les joueurs » : marchés interconnectés (la rune PA mène aux équipements, aux ressources, aux monstres, aux compositions d'équipe) ([DAIGO](https://www.youtube.com/watch?v=283hiZ6Lb94&t=120s)).
- Forgemagie et HDV comptent parmi les rares systèmes que même les déçus défendent ; les avis JOL positifs citent le « système de commerce » (corpus).
- Les créateurs réclament un **drop rare** qui « redonne un boost de dopamine ». Fekah : la ressource rare par boss de Frigost est « la bonne recette » ([YouTube](https://www.youtube.com/watch?v=awe0EJyUkgM&t=667s)). Ankama l'envisage lui-même ([YouTube](https://www.youtube.com/watch?v=U6ob6OL_EBg&t=486s)).

**Pourquoi elle est devenue toxique [MAJ + FAIT]**
1. **Spéculation sur les annonces** : à l'annonce du retrait des idoles, les spéculateurs rachètent à prix d'or les stocks des gros farmeurs, puis la bulle éclate ([DAIGO](https://www.youtube.com/watch?v=283hiZ6Lb94&t=242s)). Les mises à jour sont dataminées et des bots achètent les objets ciblés « en une seconde » ([HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM)).
2. **Asymétrie d'information** : les nouveaux paient leur équipement **3 à 4 fois trop cher**, se sentent obligés de farmer, puis partent ([DAIGO](https://www.youtube.com/watch?v=283hiZ6Lb94&t=605s)).
3. **Cartels** : les alliances de plus de 1 000 joueurs fixent les prix des ressources de territoire ([DAIGO](https://www.youtube.com/watch?v=283hiZ6Lb94&t=666s)). Les chefs d'alliance seraient des revendeurs de kamas (Fekah).
4. **Multi-compte et équipes « B8 »** : huit comptes farment le nouveau contenu « en 3 minutes », dévaluent le butin des autres et revendent les kamas. HUZ REPLAY les qualifie de « parasites » ([YouTube](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=1034s)).
5. **Bots partout**, jusque dans le **dumping à l'HDV** (on achète une ressource, une autre réapparaît à 1 kama de moins) et la spéculation automatisée ([HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM)).
6. **Galets et « mafia Kolizéum »** : des joueurs se laissent gagner à tour de rôle pour générer de la monnaie PvP ([Fekah](https://www.youtube.com/watch?v=awe0EJyUkgM&t=1152s)). Toute monnaie liée à un résultat contrôlable par deux joueurs complices sera abusée.
7. **Le discours rejeté** : Tot désigne les acheteurs de kamas comme seuls capables d'arrêter le phénomène ([HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=60s)). Les abonnés qui n'achètent jamais de kamas le vivent mal (commentaire à 14 likes).
8. Selon DAIGO, **le créateur ne voudrait plus faire de jeu à économie ouverte** (source non donnée dans la vidéo) [NV].

**Solutions proposées par les joueurs** (commentaires YouTube, par fréquence) : bannissement définitif des acheteurs ; modération par IA à partir des logs (68 likes) ; limite serveur sur la vitesse des actions ; vérification d'identité (contestée) ; modérateurs sur les maps ; alignement « chasseur de bots » (22) ; or lié ; accès aux zones conditionné aux succès. Les **captchas sont moqués**, puisque c'est précisément ce que les bots résolvent le mieux. [MAJ]

---

### 9. Wakfu : le sandbox économique démonté par les bots

**Faits** : Kamas frappés à partir de minerai, trop rares, multipliés par 10 en décembre 2012 ([JOL](https://wakfu.jeuxonline.info/actualite/38373/devblog-refonte-kamas)). Kamas partagés sur le compte (2018). **L'enchantement remplace la forgemagie** (juillet 2019). Achat de Pierres de Kama restreint et objets de boutique liés au compte (26/11/2024). Serveur monocompte Ogrest (2023) avec numéro de téléphone obligatoire. La frappe de Kamas et les objets de prospection de la Foire du Trool ont été supprimés à cause des bots (compte développeur sur Steam : « an influx of bots that would super farm minigames ») (corpus du projet, [Steam](https://steamcommunity.com/app/215080/discussions/)). [FAIT]

**Cas d'école** : des bots activaient le Pacte démoniaque (PvP consenti) pour farmer la Foire du Trool en zone sûre, puis « vendaient » leur butin en se faisant tuer par l'acheteur. **Un système social bien intentionné est devenu un canal de RMT** (témoignage Steam, novembre 2026). [FAIT rapporté par un joueur]

**Voix des joueurs** : le farm et les métiers désespèrent : « sauver le monde et finir à récolter des carottes » ; la perte des « vrais pays » et de l'économie de nation est le premier regret des vétérans (corpus du projet). Le multicompte rend le jeu « facile et ennuyeux ». [MAJ]

**Leçon** : **chaque fois que l'anti-bot arrive après coup, il supprime un système que les joueurs aimaient.** L'anti-bot doit être une contrainte de conception, pas une rustine. [ANALYSE]

---

### 10. Tableau des piliers (dimension économique)

Notes sur 10 pour les piliers directement touchés par l'économie. Les autres piliers (DA, audio, histoire) sont traités dans les dossiers dédiés.

| Pilier | OSRS | EVE | Albion | PoE | 梦幻西游 | D3 (2012-2014) | TL | Dofus 2.x-3 | Wakfu |
|---|---|---|---|---|---|---|---|---|---|
| Économie & monétisation | **9** (+ taxe-puits, Bond ; − bots) | **9** (+ PLEX, MER) | **9** (+ 100 % joueurs, marché noir) | 8 (+ friction ; − RMT) | **9** (+ banque centrale ; − 藏宝阁 P2W perçu) | 2 (− RMAH) | **2** (− Lucent à l'HDV) | 5 (+ libérale ; − Ogrines/RMT, bots) | 4 (− bots, systèmes retirés) |
| Mécaniques cœur (craft, échange) | 8 | 9 | 9 | 8 | 8 | 3 | 4 | 8 (forgemagie) | 5 (métiers corvée) |
| Progression & rétention | 9 | 8 | 8 | 8 | 9 | 3 | 3 | 6 | 4 |
| Social & communauté | 8 | 10 | 9 | 6 | 9 | 4 | 4 | 5 (cartels, mafias) | 4 |
| Gestion live & communication | 8 (+ transparence de Mod Ash ; − 2 % sans vote) | **10** (MER mensuel) | 7 | 8 (manifeste) | 8 | 4 (aveu tardif) | 3 | 4 (discours anti-acheteurs) | 4 |
| Onboarding économique | 7 (restrictions F2P compréhensibles) | 5 | 7 | 5 | 7 | 5 | 4 | **3** (prix ×3-4 pour les nouveaux) | 5 |
| Technique & intégrité | 8 | 8 | 7 | 8 | 8 | 7 | 5 | **3** (dupes, int32, rollbacks) | 5 |
| Business & timing | 9 | 8 | 8 | 9 | 10 | 3 | 3 | 6 | 4 |

[ANALYSE, notes de synthèse fondées sur les faits et opinions cités plus haut]

---

## Patterns transversaux

1. **La masse monétaire se pilote comme une banque centrale.** EVE (économiste et MER), 梦幻西游 (宏观调控, taxe de 1 à 5 %), OSRS (taxe-puits ajustée de 1 à 2 %). Les jeux qui durent **mesurent, publient et ajustent**. Ankama a fermé son site de statistiques de serveurs (Last-baroudeur).
2. **Le sink qui marche est désirable ou invisible.** Désirable : luxe, maisons, familiers, relances de stats (梦幻西游 : 2,4 Md d'or absorbés par une seule fonctionnalité). Invisible : petite taxe plafonnée, durabilité, péages. Le sink **punitif** (taxe énorme, perte non choisie) est rejeté.
3. **La destruction d'objets fait vivre le craft.** Albion (full loot), EVE (destruction), OSRS (durabilité, puits d'objets), serveur Ombre de Dofus. Sans destruction, mudflation garantie.
4. **Plus le commerce est fluide, plus il sert les bots et l'écart entre joueurs.** PoE le formule, D3 le démontre, Dofus le subit (dumping à −1 kama).
5. **La monnaie premium doit acheter du temps, pas du butin.** Bond et WoW Token sont acceptés ; Lucent et le RMAH sont rejetés.
6. **Payer l'abonnement en monnaie de jeu transforme le jeu en travail** pour une partie des joueurs (Dofus). C'est un bon outil d'accessibilité (le joueur sans carte bancaire), mais il faut le **plafonner** pour ne pas créer une économie de farm industriel.
7. **Les bots s'adaptent toujours, et l'IA les aide** (Tot, octobre 2026). Une seule détection ne suffit pas : il faut que **le profit attendu d'un bot soit négatif**.
8. **Les comptes neufs sont le maillon faible.** OSRS (20 h, 10 points de quête, niveau 100), Ogrest (téléphone), Dofus 2027 (guilde niveau 9, 7 jours). Le « vieillissement » imposé est le garde-fou le plus rentable.
9. **Le serveur neuf est un « reset » économique désiré** (Temporis, Néo-serveurs, Albion Europe, Rétro). C'est le seul moment où tout le monde part à égalité, et la nostalgie de la 1.29 est en partie la nostalgie d'une économie vierge.
10. **Toute monnaie liée à un résultat contrôlable par des complices sera farmée** (galets du Kolizéum, Pacte démoniaque de Wakfu). Il faut récompenser la cote, pas les victoires (le Kolizéton de 2.x, indexé sur la meilleure cote de la veille, était un bon principe).
11. **L'intégrité technique fait partie de l'économie.** Dupes, overflow int32 et rollbacks détruisent la confiance plus vite qu'une inflation lente.
12. **Le Graal rare et échangeable est le moteur de rêve** : Dofus Ocre, Twisted Bow, drop rare de Frigost. Les joueurs le réclament en 2026, même ceux qui jouent depuis 20 ans.

---

## Leçons concrètes pour notre tactical MMORPG

### A. Modèle de référence chiffré [ANALYSE : proposition de départ à calibrer en bêta, pas un fait]

**Unités** : une monnaie unique échangeable (appelons-la « écu »), une monnaie liée au personnage pour la progression non échangeable (« marques »), et un jeton premium optionnel au **seul** usage temps de jeu et cosmétique.

**Budget par heure de jeu active (joueur médian de milieu de jeu)** :

| Flux | Part du revenu brut horaire | Exemple pour 10 000 écus/h | Notes |
|---|---|---|---|
| **Faucets** : drops d'écus, quêtes, vente aux PNJ, rachat par le marché noir PNJ | 100 % | 10 000 | Plafonné par **activité** (butin dégressif par donjon et par jour), pas par temps de jeu |
| **Sink** : taxe HDV (2 à 5 %, plafonnée, exonération débutants) | 8-12 % | ~1 000 | Inspiré d'OSRS (2 %) et de 梦幻西游 (5 %) ; la taxe porte sur le volume échangé, pas sur le revenu |
| **Sink** : réparations, durabilité et pertes en zone à risque | 20-30 % | ~2 500 | La perte choisie (zones de couleur à la Albion) donne de la valeur au craft |
| **Sink** : frais de craft et de forgemagie (runes PNJ, catalyseurs) | 20-30 % | ~2 500 | Le puits « jeu de risque » préféré des joueurs |
| **Sink** : téléportations et voyage | 5-10 % | ~700 | Invisible et petit |
| **Sink** : luxe (maisons, montures, titres, teintures, havres de guilde) | 15-25 % | ~2 000 | Puits désirables et sans plafond pour les riches |
| **Solde net visé** | **0 à +5 %** | 0 à +500 | Légèrement positif en début de jeu, négatif en fin de jeu |

**Cibles** :
- **Inflation du panier de référence** (consommables, 10 ressources de base, 5 équipements de milieu de jeu, 3 objets de prestige) : entre **0 et +2 % par mois** hors période de lancement ou de nouvelle saison. Au-delà de +5 % sur deux mois consécutifs, alerte et ajustement des taxes ou des puits.
- **Masse monétaire par joueur actif (M/MAU)** : croissance ≤ croissance du contenu. C'est la mesure qui détecte une inflation lente.
- **Ratio sinks/faucets** : 0,90 à 1,00 à l'équilibre, observé chaque jour.
- **Prix d'entrée du nouveau joueur** : un kit de départ complet (équipement de milieu de jeu) doit coûter **au plus 3 à 5 heures** de jeu de son niveau. C'est la réponse directe à l'asymétrie décrite par DAIGO.
- **Prix du jeton premium en écus** : thermomètre public, publié comme le WoW Token ou le Bond.

### B. KPI à surveiller (agent-économiste quotidien)

1. Masse monétaire totale et par joueur actif ; robinets et bondes par source (format MER d'EVE).
2. Indice des prix du panier, à l'échelle du serveur et de chaque région s'il y a des marchés locaux.
3. Vélocité : volume HDV divisé par la masse monétaire.
4. Concentration de la richesse : coefficient de Gini, part du top 1 %, part des comptes de moins de 30 jours.
5. **Bilan de conservation** : écus créés − écus détruits = Δ masse monétaire. Tout écart, même d'un écu, déclenche une alerte de duplication.
6. Nombre d'exemplaires de chaque objet unique et rare (comme les quotas du puits OSRS).
7. Graphe des échanges : flux nets vers des comptes « mules », composantes connexes, comptes récents.
8. Prix plancher et plafond par ressource : un dumping répété à −1 signale un bot.
9. Taux d'abandon dans les 7 jours après le premier achat à l'HDV (le symptôme du prix ×3-4).
10. Revenu horaire par activité : toute activité qui dépasse **1,5 fois la médiane** est un aimant à bots et doit être corrigée.

### C. Garde-fous anti-bot et anti-RMT automatisables par agents

**Par design (avant toute détection)** :
1. **Butin plafonné par activité et par jour**, avec rendements décroissants : un bot de 20 h ne gagne pas 20 fois plus qu'un humain d'une heure.
2. **Monnaie et composants clés de progression liés au personnage** (marques, fragments de boss). Seuls les produits finis du craft et les ressources de base s'échangent.
3. **Restrictions des comptes neufs** à la OSRS : pas de vente HDV et pas d'échange direct de valeur avant X heures, Y quêtes et Z niveaux, ou avant d'avoir rejoint une guilde active. C'est plus souple que le « tout réservé à la guilde » d'Ankama 2027.
4. **Limites d'achat par période** (4 h) sur les objets sensibles, **délai minimum** avant de modifier une offre HDV (contre le −1), **taxe progressive** sur les prix aberrants (idée Ankama 2026).
5. **Monnaie PvP indexée sur la cote, pas sur les victoires** ; pas de récompense échangeable pour un PvP consenti entre deux comptes.
6. **Drop rare non botable** : le Graal tombe sur des boss de groupe tactiques, qui demandent des décisions que la meilleure IA d'un botteur résout mal à grande échelle (placement, synergies, objectifs variables).
7. **Activités de récolte instanciées et contextualisées** (mini-puzzles tactiques sur la grille), sans boucle répétitive sur une map ouverte.
8. **Automatisation officielle limitée** (entraînement idle, comme Brighter Shores) pour supprimer une partie de l'envie de botter.
9. **Pas de destruction ni de dépôt au sol** des objets de valeur : c'est un canal de transfert de RMT, qu'Ankama a fini par couper.
10. **Jeton premium au taux compétitif** : il doit être **plus rentable** que le marché noir pour l'acheteur, sinon il ne sert à rien.

**Par détection (agents)** :
11. **Score comportemental nocturne** : rythme, entropie des actions, temps de décision en combat tour par tour (un humain hésite), cycles jour-nuit, chemins répétés.
12. **Analyse du graphe des échanges** : l'or converge toujours vers des mules. Bannir le réseau entier en une vague.
13. **Bans différés en vagues** (comme Tibia ou RuneScape) pour ne pas révéler ce qui a été détecté.
14. **Restriction avant ban** (idée Ankama 2026) : gel du commerce le temps de l'enquête, dossier lisible généré par un agent, validation humaine des cas limites.
15. **Dette de monnaie pour les acheteurs** (Ankama) : l'or reçu est confisqué et le solde devient négatif, remboursé par les gains futurs. C'est moins brutal qu'un ban et ça décourage l'achat.
16. **Pas de captcha** (moqué par les joueurs, résolu par les bots) et **pas d'anti-triche kernel** (mauvaise image, inutile avec un serveur autoritaire).
17. **Statistiques de serveur publiques** et rapport économique mensuel : la transparence remplace une équipe de community managers.

**Intégrité technique** :
18. Transactions **atomiques** pour tout transfert, **identifiant unique** pour chaque objet de valeur, monnaie en **entier 64 bits** (leçon de l'int32 de Rétro), journal immuable des transactions, tests de propriété et fuzzing par agents sur chaque point d'entrée économique.

### D. Craft et métiers : ce qu'il faut faire

- **Le meilleur équipement vient du craft** (Albion, Dofus 1.x), et le drop fournit des **composants rares**, pas des objets finis.
- **La forgemagie comme jeu de risque** : le système le plus aimé de Dofus. Un objet peut être sublimé ou ruiné, c'est un sink naturel (runes consommées) et une réputation de forgemage se construit. Garder le risque, mais rendre les probabilités **lisibles** (Ankama a dû diminuer l'aléatoire sur Wakfu en 2013).
- **Signature du crafteur** sur l'objet (nom gravé) : réputation sociale et suivi des objets dans le graphe.
- **Commandes et contrats** (EVE) : un joueur dépose une commande, un crafteur l'honore.
- **Pas de métier-corvée** : la récolte doit être un mini-jeu tactique court, pas 2 h de clics (contre les « carottes » de Wakfu).
- **Pas de RNG d'amélioration payant** (honing de Lost Ark) : l'aléatoire se paie en temps et en ressources de jeu, jamais en euros.

### E. Erreurs d'Ankama à ne pas reproduire

1. **Tolérer puis rentabiliser le multi-compte** : chaque compte paie, mais l'économie devient optimisée pour 8 fenêtres et les « B8 » dévaluent le butin.
2. **Un jeton premium qui paie l'abonnement sans plafond** : le jeu devient un travail et le farm industriel est légitimé.
3. **Un taux officiel moins bon que le marché noir**, qui laisse le RMT illégal prospérer.
4. **Accuser les joueurs** (les acheteurs) au lieu d'assumer le design.
5. **L'anti-bot en rustine**, qui supprime des systèmes aimés (frappe de Kamas, Foire du Trool, échanges libres en 2027).
6. **Pas de mesure publique** : site de statistiques fermé, aucun rapport économique.
7. **Des failles de duplication qui restent ouvertes pendant des années** (Eratz et Henual), des objets issus d'exploits laissés en circulation (Last-baroudeur), des rollbacks de 3 semaines.
8. **Des alliances géantes sans contre-pouvoir**, qui deviennent des cartels sur les ressources de territoire.
9. **Supprimer le drop rare** au profit des quêtes : on tue la dopamine et le Graal.
10. **Des annonces de devblog qui provoquent des bulles spéculatives** : annoncer les changements économiques avec la date d'effet et des mesures transitoires (rachat PNJ par exemple).

### F. Idées à voler

- La **taxe-puits OSRS** avec rachat-destruction automatique et quotas.
- Le **marché noir PNJ d'Albion** comme plancher de prix et source de butin.
- Le **MER d'EVE** : un rapport mensuel généré par agent, avec données brutes.
- Les **trois monnaies séparées** de 梦幻西游 et ses **puits désirables** (relances, fusion de familiers).
- La **restriction des comptes neufs** d'OSRS.
- La **dette de kamas** et la **restriction avant ban** d'Ankama 2026.
- Les **serveurs saisonniers à économie vierge**, qui fusionnent en conservant les acquis cosmétiques.
- La **friction choisie** de Path of Exile : HDV pour le fongible, marchés locaux ou commandes pour le haut de gamme.

---

## Zones d'ombre

- **Quota de recherche épuisé** : aucune requête de moteur n'a pu être faite pour ce dossier. Pas de lecture directe des forums officiels Dofus ni de X/Twitter, pas de nouvelles vidéos YouTube. Les voix de joueurs Dofus viennent du corpus YouTube déjà collecté.
- **Séries d'inflation des kamas** : aucune série chiffrée (prix d'un objet de référence ou taux Ogrine/kama dans le temps) n'a été trouvée. Le taux implicite de 2026 (≈ 1 800 à 2 700 kamas par Ogrine) est **notre calcul** à partir d'une déclaration de créateur ; l'écart de 1 à 10, voire 1 à 100, avec le marché noir vient de commentaires peu likés.
- **OSRS** : la justification officielle du passage à 2 % et la réaction des joueurs ne sont pas documentées ici. Il n'y a pas de série publique de la masse monétaire, et le total des pièces taxées est seulement **déduit** des propos de Mod Ash. Les chiffres de bans récents (2023-2026) n'ont pas été trouvés.
- **EVE** : les chiffres des robinets et bondes du MER sont dans les graphiques et le zip de données brutes, non téléchargé. La cause du delta de −144,7 T en septembre 2026 n'est pas expliquée dans le texte.
- **Albion** : le wiki et le site officiel ont répondu 403. Le mécanisme or ↔ argent, les taxes de marché et la politique de ban des acheteurs ne sont pas vérifiés.
- **GW2** : wiki inaccessible. Les frais de 15 % (5 % de mise en vente + 10 % à la vente) du Trading Post viennent de mémoire **[NV]**.
- **Tibia** : aucune donnée sur BattlEye ni sur les vagues de bans (wiki inaccessible).
- **Forgemagie** (puits, probabilités) : la page de référence n'a pas pu être lue. Le mécanisme est décrit de façon générale.
- **梦幻西游 畅玩服** : le détail de la refonte économique de 2025 (ce qui a été changé) n'est pas dans l'article 36kr. La source TapTap est un article communautaire, pas officiel.
- **New World** : duplication d'or et déflation non vérifiées dans une source factuelle.
- **Lucent** : le mécanisme (achat d'équipement et de traits à l'HDV avec Lucent, débloqué au niveau 40) est confirmé par plusieurs avis Steam relus le 2026-12-03, mais pas par une source officielle.
- **Données manquantes pour établir les « secrets du succès » économique** : élasticité de la rétention à l'inflation (aucune étude publique trouvée) ; part du RMT dans les revenus des bots par jeu ; coût d'un compte « vieilli » sur le marché noir ; comparaison chiffrée monocompte/multicompte sur les prix HDV (Wakfu Ogrest : « prix plus bas » selon un joueur, sans chiffre).

---

## Verification (2026-12-03)

Relecture adversariale : 8 affirmations centrales ont été confrontées à leur source primaire, rouverte par URL avec WebFetch. Le quota WebSearch partagé était de nouveau épuisé, donc aucune source *nouvelle* n'a pu être trouvée : la vérification porte sur les sources déjà citées. Aucune source Reddit ou ResetEra n'était citée dans le dossier, il n'y avait rien à retirer.

| # | Affirmation testée | Verdict | Détail / correction |
|---|---|---|---|
| 1 | Taxe HDV OSRS : 1 % le 09/12/2021, 2 % le 29/05/2025, plafond 5 M, puits ≈ 4 283 Md, « bien plus de la moitié » des pièces retirées | **Confirmé, nuancé** | Tous les chiffres sont confirmés par le [wiki GE](https://oldschool.runescape.wiki/w/Grand_Exchange) (4 283 058 405 472 pièces, ~38 k BGS, ~253 k colliers occultes). Mais la citation exacte de Mod Ash commence par « Probably » : c'est une estimation, pas une mesure. Le texte a été corrigé ; le calcul « > 8 500 Md taxés » reste une extrapolation fragile. |
| 2 | Restrictions des comptes F2P neufs OSRS (20 h, 10 points de quête, niveau total 100) ; 8/3 emplacements ; limites d'achat sur 4 h | **Confirmé** | [Wiki GE](https://oldschool.runescape.wiki/w/Grand_Exchange). |
| 3 | Diablo 3 : RMAH ouvert le 12/06/2012, frais 1 $ / 15 % / 15 %, fermeture annoncée le 17/09/2013, effective le 18/03/2014, « really hurt » | **Confirmé, précisé** | [Wikipédia D3](https://en.wikipedia.org/wiki/Diablo_III) : propos de mars 2013 (Wilson n'était plus directeur du jeu à ce moment-là), il ajoute « I think we would turn it off if we could ». Retard de fermeture attribué à des questions juridiques (fonction imprimée sur la boîte). |
| 4 | Dofus 2013 : > 2 M de comptes supprimés, > 120 000 bannis la 1re semaine, −65 à 70 % de bots, DDoS | **Confirmé** | [Millenium, 07/08/2013](https://www.millenium.org/news/128363.html). La baisse de 65-70 % ne vaut que pour les zones non abonnées aux heures de pointe. |
| 5 | RuneScape : fin du commerce libre le 10/12/2007, retour le 01/02/2011, Bot Nuking Day le 25/10/2011 (98 %, > 1,5 M bannis), Botwatch 09/2012 | **Confirmé** | [OSRS Wiki Bot](https://oldschool.runescape.wiki/w/Bot). Attention : ces faits concernent RuneScape 2 (OSRS n'existe que depuis 2013), le dossier le dit bien. |
| 6 | Fusion de Dofus Rétro (2020) : 11 serveurs en 5, kamas au-delà de 2 147 483 647 perdus | **Partiellement faux, corrigé** | La limite int32 est confirmée mot pour mot, mais la [source Millenium](https://www.millenium.org/news/360132.html) parle de **9 serveurs fusionnés en 3** (Boune, Crail, Galgarion), le 18/03/2020. |
| 7 | Dupe Eratz/Henual 2019 : serveurs « fermés » puis « remplacés » | **Non soutenu, corrigé** | L'[article JOL du 06/08/2019](https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129) parle d'une maintenance et d'un retour aux données du 14 juillet, avec retour prévu des serveurs, et présente Dofus Rétro comme un serveur *ajouté*. Une fermeture ultérieure reste possible mais n'est pas sourcée ici [NV]. |
| 8 | 梦幻西游 : taxe 1 % → 5 % (07/2009), pic de 2,75 M, puits de 2,4 Md d'or, « 浮而不崩 », citation NetEase sur le 畅玩服 | **Confirmé, recontextualisé** | [TapTap](https://www.taptap.cn/moment/695248481916289083) (auteur communautaire « 胡椒游戏 », pas NetEase) : le pic de 2,75 M date du **6 juillet (2025), après l'ouverture du 畅玩服**, et le « 浮而不崩 » est le jugement de cet auteur. Le puits de 2,4 Md concerne le déblocage de toutes les transformations « 圣品变身 ». La citation NetEase et les 92,1 Md de yuans (+10,2 %) viennent de la conférence de résultats du 11/02/2026 ([36kr](https://www.36kr.com/p/3679018796773255)). |

**Autres points revérifiés au passage**
- **WoW Token** : 30 000 or aux Amériques le 07/04/2015 ; Europe 35 000 (21/04/2015), Chine 35 000 (28/04), Corée 120 000 et Taïwan 250 000 (06/05) ; solde Battle.net à 15 $ / 13 € en février 2017 ([Warcraft Wiki](https://warcraft.wiki.gg/wiki/WoW_Token)). **Confirmé.**
- **Old School Bond** : 30/03/2015, 9,99 $ / 8,99 €, 14 jours, reconversion à 10 % (1 154 535 pièces sur 11 545 347). **Confirmé.** Correction : la règle de 2023 interdit d'*utiliser* un bond dans les 3 minutes avant un redémarrage, pas de l'échanger ([wiki](https://oldschool.runescape.wiki/w/Old_School_bond)).
- **Avis Steam de Throne and Liberty** : les citations « Pay-vs-Poor » (514,2 h), « POSSIBLE FOR FREE DOES NOT AUTOMATICALLY MEAN FAIR » et « Lucent is connected directly to the Auction House » (1 491,2 h) ont été retrouvées dans les avis les plus utiles ([Steam](https://steamcommunity.com/app/2429640/reviews/?browsefilter=toprated&filterLanguage=english)). Un avis positif (315 h) confirme que l'HDV, débloqué au niveau 40, permet d'acheter équipement et traits avec le Lucent : le mécanisme décrit comme [NV] dans les Zones d'ombre est donc **confirmé par des joueurs** (pas par une source officielle). **Confirmé.**
- **Throne and Liberty** : pic > 300 000 sur Steam, 107 → 25 serveurs le 14/02/2025 « due to sparse population density » ([Wikipédia](https://en.wikipedia.org/wiki/Throne_and_Liberty)). **Confirmé.**
- **Lost Ark** : titre PC Gamer « over a million » confirmé ; le mois (mars 2022) n'a pas pu être relu dans l'article, corrigé en [NV]. Pic Steam 1 324 761 (février 2022) et 8 686 en novembre 2026 confirmés ([SteamCharts](https://steamcharts.com/app/1599340)).
- **EVE** : économiste embauché en 2007 et parti en juillet 2014, confirmé. Pour EBank, Wikipédia parle d'un *retrait* de 200 Md d'ISK converti en environ 4 590 $, pas d'un détournement au sens juridique : formulation corrigée.
- **OSRS / Jagex** : le développeur condamné était un *ancien* développeur de contenu qui a piraté des comptes de joueurs avec des outils internes (peine de 3 ans avec sursis de 2 ans, annoncée le 04/09/2026). Le renoncement aux microtransactions (juillet 2019) a suivi un tollé et des sondages clos en avance, pas un vote formel sur les microtransactions. Corrigé.
- **Wakfu** : le devblog du 20/12/2012 annonce le ×10 rétroactif (stocks, coffres de guilde et de nation, prix) pour début 2013. Précisé.
- **Path of Exile** : manifeste du 02/11/2017 et citation « long-term health » confirmés ; le Trade Market sert en Chine (Tencent) et sur Xbox One.
- **Albion** : F2P en avril 2019, « over 5 million registered users over three servers », full loot en zones rouges et noires. Confirmé, mais Wikipédia signale que ce chiffre est autodéclaré.
- **Ogrines** : plafonds de 180 000 par compte, 150 000 par mois et 60 000 par semaine confirmés, mais la page JOL ne précise pas s'ils couvrent les achats en euros, la Bourse aux Kamas ou les deux. La date du 25/02/2010 ne figure pas sur cette page (elle vient de l'autre article JOL, non relu).

**Restent non vérifiés après cette passe** : propos de Tot (« de plus en plus critique », octobre 2026) et détail du plan anti-bots 2027 (les pages YouTube ne renvoient que les titres, dont « NEW SERVEUR MONO-COMPTE ET MULTI DEBUT 2027 ! ANTI BOT ! ») ; écart Ogrine/marché noir de 1 à 10 ou 1 à 100 (commentaires peu likés) ; rollback de 3 semaines sur Rétro en mars 2026 ; frais du Trading Post de GW2.

---

## Sources

**Primaires et wikis de joueurs**
- https://oldschool.runescape.wiki/w/Grand_Exchange
- https://oldschool.runescape.wiki/w/Update:Grand_Exchange_Tax_%26_Item_Sink
- https://oldschool.runescape.wiki/w/Item_sink
- https://oldschool.runescape.wiki/w/Old_School_bond
- https://oldschool.runescape.wiki/w/Bot
- https://www.eveonline.com/news/t/monthly-economic-reports
- https://www.eveonline.com/news/view/monthly-economic-report-october-2026
- https://www.eveonline.com/news/view/monthly-economic-report-september-2026
- https://web.ccpgamescdn.com/aws/community/EVEOnline_MER_202609.zip (données brutes, non téléchargées)
- https://wiki.eveuniversity.org/PLEX
- https://warcraft.wiki.gg/wiki/WoW_Token
- https://www.pathofexile.com/forum/view-thread/2025870
- https://www.taptap.cn/moment/695248481916289083
- https://www.36kr.com/p/3679018796773255
- https://dofus.jeuxonline.info/article/8190/ogrines
- https://dofus.jeuxonline.info/actualite/25928/ogrines-delorean
- https://dofus.jeuxonline.info/article/8593/dofus-fil-temps
- https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129
- https://wakfu.jeuxonline.info/actualite/38373/devblog-refonte-kamas

**YouTube (créateurs de la communauté, via le corpus du projet)**
- https://www.youtube.com/watch?v=283hiZ6Lb94 (DAIGO, « Le jeu dont l'économie devenait inarrêtable »)
- https://www.youtube.com/watch?v=7Tl_ST2HcJM (HUZ REPLAY, « Ankama réagit aux bots »)
- https://www.youtube.com/watch?v=qAWHq1Pm8Lo (Last-baroudeur, devblog anti-bots)
- https://www.youtube.com/watch?v=BYTlHqGHDgA (Last-baroudeur, « la chute d'un jeu mythique »)
- https://www.youtube.com/watch?v=awe0EJyUkgM (Fekah, avis après 1 000 h)
- https://www.youtube.com/watch?v=U6ob6OL_EBg (pistes d'Ankama, drop rare)
- https://www.youtube.com/watch?v=ecp2lJOoI3w (Joy Stick, rollback Rétro)

**Faits (Wikipédia, presse factuelle)**
- https://en.wikipedia.org/wiki/Virtual_economy
- https://en.wikipedia.org/wiki/Gold_farming
- https://en.wikipedia.org/wiki/Eve_Online
- https://en.wikipedia.org/wiki/Old_School_RuneScape
- https://en.wikipedia.org/wiki/Diablo_III
- https://en.wikipedia.org/wiki/Throne_and_Liberty
- https://en.wikipedia.org/wiki/Lost_Ark_(video_game)
- https://en.wikipedia.org/wiki/New_World:_Aeternum
- https://en.wikipedia.org/wiki/Albion_Online
- https://en.wikipedia.org/wiki/Guild_Wars_2
- https://www.millenium.org/news/128363.html
- https://www.millenium.org/news/360132.html
- https://pcgamer.com/lost-ark-is-banning-over-a-million-accounts-for-using-bots
- https://steamcommunity.com/app/2429640/reviews/?browsefilter=toprated&filterLanguage=english (avis Steam Throne and Liberty, relus le 2026-12-03)
- https://steamcharts.com/app/1599340
- https://mein-mmo.de/en/albion-online-geheimnis-des-erfolgs,1517698
- https://www.pcgamesn.com/albion-online/europe-launch

**Dossiers du projet recoupés** : `01-ankama/dofus-1-genese-2004-2009.md`, `01-ankama/dofus-2-fracture-2009-2015.md`, `01-ankama/dofus-2015-2026-touch-retro-unity.md`, `01-ankama/wakfu-2012-2018.md`, `01-ankama/wakfu-2018-2026.md`, `01-ankama/mmo-tour-par-tour-concurrents-monde.md`, `02-succes/mmo-succes-renaissances.md`, `03-flops/mmo-flops-gros-studios.md`, `04-tendances/business-monetisation-2016-2026.md`, `05-tech-ia/faisabilite-mmo-solo.md`, `07-youtube/dofus.md`.
