# Stratégie, cartes et autobattlers : ce qui fait vivre (ou tue) un jeu tactique court

> **Périmètre** : Teamfight Tactics (TFT), Hearthstone (+ Battlegrounds), Marvel Snap, Backpack Battles, Super Auto Pets, Legends of Runeterra (LoR), Dota Underlords, Gwent, plus trois cas de contrôle utiles : Artifact (échec de référence), The Bazaar (2025) et Mechabellum (2023-2024).
> **Période** : 2014 (Hearthstone) à décembre 2026.
> **Méthode** : données chiffrées primaires (SteamCharts, pages Steam du magasin, flux d'actualités Steam, sites officiels Riot, Blizzard, CDPR et Second Dinner, forum officiel Hearthstone) ; avis de joueurs tirés des évaluations Steam les mieux notées (positives et négatives, avec les heures de jeu affichées) ; Wikipedia et wikis de fans **pour les faits uniquement**. Reddit et ResetEra sont exclus. Les médias de critique ne servent qu'aux faits datés.
> **Limite importante** : le quota de recherche web de l'orchestrateur était épuisé dès le début de cette mission. Ce dossier repose donc sur **une trentaine de lectures directes de pages primaires**, pas sur des recherches par mots-clés. Je n'ai pu exploiter ni X, ni les transcriptions YouTube, ni les forums JV.com, ni TwitchTracker. Le détail figure dans « Zones d'ombre ».
> **Date** : 3 décembre 2026.
> **Étiquettes** : **[FAIT]** vérifié avec source ; **[OPINION MAJ.]** opinion majoritaire dans l'échantillon lu ; **[OPINION MIN.]** opinion minoritaire ; **[MÉMOIRE]** connaissance antérieure non revérifiée dans cette session, à confirmer.

---

## TL;DR

- **Un genre tactique court survit grâce à la boucle, pas à la licence.** Artifact avait Valve, Dota et Richard Garfield (créateur de Magic). Il est passé d'environ 60 000 à environ 1 500 joueurs simultanés en deux mois, soit **-95 %** **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Artifact_(video_game))). Super Auto Pets (petit studio, animaux en pixel) et Backpack Battles (studio indé sous Godot, environ **640 000 ventes le premier mois**) ont réussi avec une seule idée de boucle très forte **[FAIT]** ([Wikipedia BB](https://en.wikipedia.org/wiki/Backpack_Battles)).
- **La durée de partie est l'arme n°1 de la période 2019-2026.** Marvel Snap (parties de 2 à 4 minutes), Backpack Battles (combats de 10 à 20 secondes) et Mechabellum (« quick matches ») sont tous loués d'abord pour leur rythme. Ce sont les mots qui reviennent le plus dans les avis positifs **[OPINION MAJ.]**.
- **La monétisation est le premier motif d'avis négatif, devant la jouabilité.** Les avis négatifs les plus utiles parlent d'abord d'argent pour Artifact, Marvel Snap, The Bazaar et Super Auto Pets. Seul Gwent fait exception : ses plaintes portent sur l'équilibrage et le power creep. Un jeu payant **et** « payer pour gagner » (Artifact) est condamné presque immédiatement.
- **Le joueur accepte de payer pour du cosmétique, mais pas pour le pouvoir ni pour la *chance* d'obtenir du pouvoir.** TFT ne monétise que l'avatar (Tactician), l'arène et le passe de saison, et il tourne depuis 2019 avec un set tous les 4 mois environ **[FAIT]** ([Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics)). Marvel Snap a dépassé **200 M$** **[FAIT]**, mais un vétéran de 1 093 heures juge le studio « alarmingly greedy », et les dix avis négatifs les plus utiles (de 20 à 1 170 h) visent presque tous la monétisation **[OPINION MAJ. chez les négatifs]**.
- **Être généreux ne suffit pas s'il n'y a pas de revenus.** LoR était le jeu de cartes le plus généreux du marché (pas de boosters, cartes gratuites chaque semaine). Il a été « réduit » lors des 530 licenciements de Riot en janvier 2024 pour sous-performance, puis recentré sur son mode PvE Path of Champions **[FAIT]** ([Wikipedia LoR](https://en.wikipedia.org/wiki/Legends_of_Runeterra)). La générosité doit aller de pair avec une offre cosmétique désirable.
- **L'abandon visible tue plus sûrement qu'un mauvais design.** Dota Underlords a atteint **202 254 joueurs simultanés** en juin 2019 **[FAIT]**, n'a plus eu de mise à jour après novembre 2020 et compte **environ 740 joueurs** en novembre 2026 **[FAIT]** ([SteamCharts](https://steamcharts.com/app/1046930)). Neuf des dix avis négatifs les plus votés disent la même chose : « abandoned ».
- **La rotation de contenu est la clé de la longévité.** TFT renouvelle tout le roster à chaque set, ajoute un mi-set tous les 3 mois et des « Set Revivals » depuis janvier 2025. Il est passé sous Unreal en août 2026 avec le Set 18 **[FAIT]**. Hearthstone vit de ses rotations Standard et de Battlegrounds depuis novembre 2019.
- **L'asynchrone (combattre le « fantôme » d'un autre joueur) est le standard indé de l'autobattler 2021-2026** : Super Auto Pets, Backpack Battles, The Bazaar. Il supprime le temps d'attente et le besoin d'une grosse population, et permet de jouer à son rythme. **C'est crucial pour un studio solo.**
- **Les risques du PvP asynchrone sont la triche et l'aléatoire perçu.** Le seul avis négatif parmi les dix avis les plus utiles de Backpack Battles (289 h) dénonce des builds obtenus avec des relances de boutique illimitées (triche) en classé. Super Auto Pets est qualifié de « slot machine » **[OPINION MIN. mais récurrente]**. L'aléatoire doit être *lisible et contrôlable* (verrouiller, relancer, prévoir).
- **Le power creep est le cancer lent des jeux de collection.** C'est la plainte n°1 des vétérans de Gwent (700 à 1 200 h), et elle se retrouve dans le forum officiel Hearthstone (fils sur l'équilibrage parmi les plus vus).
- **Leçon pour nous** : un combat tactique de 3 à 8 minutes, lisible, avec beaucoup de décisions et une part d'aléatoire maîtrisable, une méta qui tourne par saisons, des modes asynchrones contre des fantômes et une monétisation **strictement cosmétique** combinée à un abonnement ou un passe honnête. Un monde persistant d'MMO apporte en plus ce que les jeux de cartes n'ont pas : le lien social durable et l'identité du personnage.

---

## Chronologie & chiffres clés

| Date | Jeu / événement | Chiffre ou fait | Source |
|---|---|---|---|
| 11 mars 2014 | Hearthstone sort (F2P) | 10 M de comptes inscrits fin mars 2014, 50 M de joueurs en avril 2016 | [hearthstone.wiki.gg](https://hearthstone.wiki.gg/wiki/Hearthstone) |
| juin 2015 | Hearthstone | ~20 M$ de revenus sur le mois (estimation SuperData) | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) |
| 2017 | Hearthstone | Coût estimé à environ 400 $/an pour une collection complète (« $400 a year game ») | [Wikipedia, réf. Polygon](https://en.wikipedia.org/wiki/Hearthstone) |
| nov. 2018 | Hearthstone | Plus de 100 M de joueurs | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) |
| 2018 | Gwent : refonte « Homecoming » + Thronebreaker | Tentative d'assainir l'espace de design ; le power creep persiste | [Wikipedia Gwent](https://en.wikipedia.org/wiki/Gwent:_The_Witcher_Card_Game) |
| 28 nov. 2018 | Artifact (Valve) | ~60 000 joueurs simultanés au lancement (pic historique SteamCharts : 60 740), ~1 500 deux mois plus tard (-95 %), ~100 en juillet 2019 | [Wikipedia](https://en.wikipedia.org/wiki/Artifact_(video_game)), [SteamCharts](https://steamcharts.com/app/583950) |
| déc. 2018 → mai 2019 | Artifact (moyenne mensuelle) | 11 169 → 2 798 → 755 → 345 → 182 → 132 | [SteamCharts](https://steamcharts.com/app/583950) |
| janv. 2019 | Dota Auto Chess (mod de Drodo) | Plus de 8 M de joueurs en mai 2019 ; naissance du genre | [Wikipedia Auto battler](https://en.wikipedia.org/wiki/Auto_battler) |
| 20 juin 2019 | Dota Underlords (accès anticipé) | Pic de 202 254 joueurs simultanés en juin 2019 | [SteamCharts](https://steamcharts.com/app/1046930) |
| 26 juin 2019 | TFT (dans le client LoL) | Développé par une équipe de 12 personnes, planning de 18 semaines ; 33 M de joueurs mensuels en septembre 2019 | [Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics) |
| juil. 2019 | Hearthstone | Revenus annuels estimés à environ 600 M$ (KeyBanc) | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) |
| 12 nov. 2019 | Hearthstone Battlegrounds | Bêta ouverte gratuite, 8 joueurs | [wiki.gg BG](https://hearthstone.wiki.gg/wiki/Battlegrounds) |
| 29 avr. 2020 | Legends of Runeterra | F2P sans boosters : cartes hebdomadaires et jokers (Wild Cards) | [Wikipedia LoR](https://en.wikipedia.org/wiki/Legends_of_Runeterra) |
| mars 2020 | Artifact | Gabe Newell le qualifie de « great disappointment » ; bêta d'Artifact 2.0 | [Wikipedia](https://en.wikipedia.org/wiki/Artifact_(video_game)) |
| 19 nov. 2020 | Underlords | Dernière mise à jour publiée | [Flux d'actualités Steam](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1046930&count=6&maxlength=400) |
| 4 mars 2021 | Artifact | Artifact 2.0 abandonné, les deux versions deviennent gratuites | [Flux d'actualités Steam](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=583950&count=8&maxlength=400) |
| 24 sept. 2021 | Super Auto Pets | Lancé sur Steam ; décolle grâce aux streamers (Northernlion, Ludwig) ; pic de 10 760 en janvier 2022 | [Wikipedia](https://en.wikipedia.org/wiki/Super_Auto_Pets), [SteamCharts](https://steamcharts.com/app/1714040) |
| nov. 2021 | LoR : Path of Champions | Mode PvE roguelite | [Wikipedia LoR](https://en.wikipedia.org/wiki/Legends_of_Runeterra) |
| 7 juil. 2022 | Gwent : Rogue Mage | Spin-off roguelike, « commercial flop » | [Wikipedia Gwent](https://en.wikipedia.org/wiki/Gwent:_The_Witcher_Card_Game) |
| 18 oct. 2022 | Marvel Snap | Lancement mobile et PC (accès anticipé) ; meilleur jeu mobile aux TGA 2022 | [Wikipedia Snap](https://en.wikipedia.org/wiki/Marvel_Snap) |
| avr. 2023 | Hearthstone Mercenaries | Fin des mises à jour de contenu le 7 avril 2023 | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) |
| 2023 | LoR « Emporium » | Ajout de coffres aléatoires et baisse des jokers ; contraire à la promesse initiale | [Wikipedia LoR](https://en.wikipedia.org/wiki/Legends_of_Runeterra) |
| oct. 2023 | Gwent | Fin du support officiel ; vote communautaire d'équilibrage (« Balance Council », jusqu'à 30 changements par mois) | [Wikipedia Gwent](https://en.wikipedia.org/wiki/Gwent:_The_Witcher_Card_Game), [playgwent.com](https://www.playgwent.com/en/news) |
| nov. 2023 → 16 avr. 2024 | Battlegrounds Duos | Annoncé le 4 nov. 2023 (BlizzCon), ajouté comme mode permanent avec le patch 29.2 le 16 avril 2024 (le jour même du retrait de Duels) ; 4 équipes de 2 qui partagent leurs PV | [wiki.gg BG](https://hearthstone.wiki.gg/wiki/Battlegrounds), [wiki.gg patch 29.2](https://hearthstone.wiki.gg/wiki/Patch_29.2.0.198037) |
| janv. 2024 | Marvel Snap | Plus de 22 M de téléchargements et plus de 200 M$ de revenus | [Wikipedia Snap](https://en.wikipedia.org/wiki/Marvel_Snap) |
| janv. 2024 | Riot | 530 licenciements ; équipe LoR réduite, recentrage sur le PvE | [Wikipedia LoR](https://en.wikipedia.org/wiki/Legends_of_Runeterra) |
| 8 mars 2024 | Backpack Battles (accès anticipé) | Pic de 36 348 joueurs ; environ 640 000 ventes le premier mois, la Chine représentant environ la moitié | [SteamCharts](https://steamcharts.com/app/2427700), [Wikipedia](https://en.wikipedia.org/wiki/Backpack_Battles) |
| 16 avr. 2024 | Hearthstone Duels | Mode retiré | [Wikipedia](https://en.wikipedia.org/wiki/Hearthstone) |
| 26 sept. 2024 | Mechabellum 1.0 | Accès anticipé le 11 mai 2023 ; pic de 7 740 en octobre 2024 ; moyennes mensuelles entre ~650 et ~3 700 de 2023 à 2026 (~1 100 à ~1 900 en 2026) | [SteamCharts](https://steamcharts.com/app/669330) |
| janv. 2025 | Marvel Snap | Bloqué aux États-Unis (loi visant ByteDance, maison mère de Nuverse) ; nouvel éditeur Skystone | [Wikipedia Snap](https://en.wikipedia.org/wiki/Marvel_Snap) |
| janv. 2025 | TFT | Lancement des « Set Revivals » (retour de Festival of Beasts) | [Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics) |
| mai 2025 | TFT Hyper Roll | Retrait annoncé | [Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics) |
| 13 juin 2025 | Backpack Battles 1.0 | 92 % d'avis positifs (5 672 avis en anglais ; 92 % aussi sur les 30 derniers jours) | [Steam](https://store.steampowered.com/app/2427700/) |
| juil. 2025 | Clash Royale « Merge Tactics » | L'autobattler devient un mode permanent d'un géant mobile | [Wikipedia Auto battler](https://en.wikipedia.org/wiki/Auto_battler) |
| 13 août 2025 | The Bazaar (Tempo/Reynad) 1.0 F2P | 79 % positifs (~6 876 avis en anglais) ; moyenne mensuelle record en février 2026 (~7 970), pic de 17 125 en mars 2026, puis repli à ~4 500 en novembre 2026 ; la moyenne de juin à novembre 2026 (~4 800) reste **supérieure** à celle d'août 2025 à janvier 2026 (~3 200) | [Steam](https://store.steampowered.com/app/1617400/), [SteamCharts](https://steamcharts.com/app/1617400) |
| 26 août 2026 | TFT Set 18 | Le moteur passe de Hextech à **Unreal Engine** | [Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics) |
| 2 déc. 2026 | TFT Set 19 « Prismatic Tour » | Rythme d'un set environ tous les 4 mois maintenu | [Site TFT](https://teamfighttactics.leagueoflegends.com/en-us/news/) |
| nov. 2026 | Moyennes actuelles sur Steam | Snap ~2 100 · Backpack Battles ~1 180 · Underlords ~740 · Gwent ~510 · SAP ~290 | SteamCharts (liens en fin de document) |

> Rappel méthodologique : Steam n'est qu'une partie de la base pour Snap (essentiellement mobile), Gwent (GOG et mobile) et Super Auto Pets (mobile et navigateur). TFT, Hearthstone et LoR ne sont pas sur Steam, je n'ai donc **aucune courbe publique comparable** pour eux.

---

## Analyse détaillée

### 1. Hearthstone (2014 → 2026) : le modèle fondateur, devenu cher

**Contexte & chiffres** : premier grand jeu de cartes numérique. 100 M de joueurs en 2018, ~20 M$ par mois en 2015 (estimation), ~600 M$ par an estimés en 2019 **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Hearthstone)).

**Pourquoi ça a marché** :
- **Simplification radicale de Magic** : mana automatique, pas d'action pendant le tour adverse, animations « physiques » et sons très réussis. **[MÉMOIRE]** Le célèbre slogan de Blizzard sur l'accessibilité allait dans ce sens.
- Univers Warcraft déjà connu, ton humoristique (l'aubergiste).
- **Diversification des modes** pour durer : Arena, Aventures solo, Tavern Brawl, puis **Battlegrounds** (novembre 2019), qui a capté la vague autobattler à partir d'une base existante, comme TFT l'a fait avec LoL.

**Ce qui a tiré vers le bas** :
- **Coût** : environ 400 $/an pour tout avoir (Polygon, 2017) ; 50 à 100 $ pour rester compétitif en Standard **[FAIT, estimations journalistiques]**. Une action collective a été déposée contre Blizzard en mai 2022 (boosters achetés par des mineurs, Code de la famille californien) **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Hearthstone)).
- **Modes abandonnés** : Mercenaries (fin du contenu en avril 2023), Duels (retiré en avril 2024). La communauté retient que les modes secondaires sont jetables.
- **Coupure en Chine** du 23 janvier 2023 au 25 septembre 2024 (fin de la licence NetEase, retour annoncé à la ChinaJoy en juillet 2024) **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Hearthstone)).

**Voix des joueurs (forum officiel Blizzard)** : sur le [forum officiel Hearthstone](https://us.forums.blizzard.com/en/hearthstone/latest?order=views), les fils les plus consultés portent sur **l'équilibrage** (« Can we get some card BUFFS too? », réclamations de nerfs sur Hunter et Priest), sur la **piste de récompenses** (« Rewards Track Update », 504 réponses) et sur la **confiance** : le fil « Hearthstone really is rigged » est celui qui a le plus de réponses (1 686). **[OPINION MAJ. sur le forum]** Le soupçon de matchmaking truqué ou d'aléatoire manipulé est une plaie récurrente des jeux de cartes.

| Pilier | Note | ↑ Ce qui a tiré vers le haut | ↓ Ce qui a tiré vers le bas |
|---|---|---|---|
| DA & graphismes | 9 | Plateau tactile, cartes animées, ton Warcraft | — |
| Level design & monde | 6 | Plateaux interactifs | Pas de monde à explorer |
| Game design global | 9 | Magic simplifié et lisible | Méta résolue par les listes de decks en ligne |
| Mécaniques cœur | 8 | Tours courts, combos | Aléatoire « Un'Goro » critiqué |
| Équilibrage | 6 | Patchs fréquents | Power creep, sentiment de « rigged » |
| Contenu | 8 | 3 extensions par an, nombreux modes | Modes abandonnés |
| Progression & rétention | 7 | Rewards Track | Rotation qui dévalue les achats |
| Histoire & narration | 6 | Aventures solo | Accessoire |
| Univers & identité | 9 | Warcraft | — |
| Technique | 8 | Multiplateforme | Bugs (nombreux fils « Known Issues ») |
| Audio | 9 | Voix et sons iconiques | — |
| Économie & monétisation | 4 | Gratuit pour démarrer | Coûteux, boosters aléatoires |
| Social | 5 | Spectateur, Duos BG | Pas de chat libre |
| Gestion live | 6 | Communication régulière | Modes abandonnés, Chine |
| Onboarding | 8 | Tutoriel, deck gratuit pour nouveaux et revenants | Collection écrasante |
| Business & timing | 10 | Premier sur le créneau, mobile en 2014 | — |

---

### 2. Teamfight Tactics (2019 → 2026) : le survivant de l'autobattler

**Contexte & chiffres** : prototype de 12 développeurs planifié sur 18 semaines (8 de prototype et 10 de sortie), lancé dans le client LoL le 26 juin 2019, en réaction à Dota Auto Chess. **33 M de joueurs mensuels** et 1,72 milliard d'heures jouées dès septembre 2019 **[FAIT]** ([Wikipedia TFT](https://en.wikipedia.org/wiki/Teamfight_Tactics)).

**Pourquoi ça a marché** :
- **Vitesse d'exécution** : 18 semaines, sortie une semaine après Underlords. Il a profité de l'élan créé par le mod Auto Chess.
- **Distribution** : intégré dans le client d'un jeu qui avait déjà une immense base de joueurs. Coût d'acquisition quasi nul.
- **Rotation totale par set**, environ tous les 4 mois, avec une rotation de mi-set tous les 3 mois. On repart chaque fois d'une méta neuve, et les vétérans comme les nouveaux se retrouvent à égalité de connaissance **[FAIT]**.
- **Monétisation 100 % cosmétique** : avatar (Tactician, ex-Little Legend), arènes, effets, passe de saison, oeufs et jetons de type loot box **pour du cosmétique uniquement**, Unbound Champions (novembre 2024), Portals (avril 2025) **[FAIT]**.
- **Modes de variation** : Hyper Roll (2021-2025, retiré), Double Up (2022, duo à PV partagés), Set Revivals (2025).
- **Pérennité technique** : migration vers Unreal Engine avec le Set 18 en août 2026 **[FAIT]**. Le studio investit, ce qui est un signal fort de bonne santé.

**Ce qui a tiré vers le bas** **[MÉMOIRE / non revérifié ici]** : aléatoire élevé (augments, carrousel, dégâts), courbe d'apprentissage abrupte à chaque set, loot boxes cosmétiques chères pour les avatars rares (« treasure tokens »).

**Voix des joueurs** : je n'ai pu accéder à aucun forum ni avis direct sur TFT (pas de page Steam ni de forum officiel public lisible). **Zone d'ombre.**

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA & graphismes | 8 | Avatars mignons, lisibilité de l'échiquier | Encombrement visuel en fin de partie [MÉMOIRE] |
| Level design | 6 | Arènes cosmétiques | — |
| Game design | 9 | Un thème et une mécanique propres à chaque set | Complexité qui augmente |
| Mécaniques cœur | 9 | Économie (intérêts), positionnement, synergies | Aléatoire fort |
| Équilibrage | 7 | Patchs toutes les 2 semaines, mi-sets | Méta parfois résolue |
| Contenu | 10 | Set neuf environ tous les 4 mois, Revivals | — |
| Progression | 8 | Classé, passes | — |
| Histoire | 3 | Thème du set | Quasi absente |
| Univers | 9 | Runeterra (LoL), Arcane | — |
| Technique | 8 | PC + mobile, passage à Unreal | — |
| Audio | 7 | — | — |
| Économie | 8 | Cosmétique uniquement | Loot boxes cosmétiques |
| Social | 7 | Double Up, lobbies à 8 | Peu d'interaction directe |
| Gestion live | 9 | Rythme métronomique, contenu « Dev TFT » | — |
| Onboarding | 6 | Tutoriel | Expertise requise à chaque set |
| Business & timing | 10 | 18 semaines, base LoL | — |

**À retenir** : TFT est la preuve qu'**un système de combat tactique stable avec un contenu entièrement renouvelé par saison** (unités, traits, mécanique de set) peut durer plus de 7 ans sans jamais vendre de puissance.

---

### 3. Dota Underlords (2019 → 2020) : le cas d'école de l'abandon

**Contexte & chiffres** : Valve n'a pas trouvé d'accord avec Drodo (créateurs du mod) et a fait son propre jeu. Accès anticipé le 20 juin 2019 : **plus de 200 000 joueurs simultanés** en quelques jours et plus de 1,5 M de téléchargements **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Dota_Underlords)). Moyennes mensuelles : 76 388 en juin 2019, 36 826 en août, 16 407 en novembre ; **~740 en novembre 2026** **[FAIT]** ([SteamCharts](https://steamcharts.com/app/1046930)). La dernière mise à jour date du **19 novembre 2020** **[FAIT]** (flux Steam).

**Pourquoi ça a marché au départ** : le genre explosait, le jeu était multiplateforme (iOS, Android, PC, crossplay), et le design était **plus propre que le mod** (objets au choix, déplacement facile des objets). Les joueurs saluent le mode normal plus lent et réfléchi **[OPINION MAJ. des positifs]** ([avis Steam positifs](https://steamcommunity.com/app/1046930/positivereviews/?browsefilter=toprated&l=english)).

**Pourquoi c'est mort** :
- **Absence de vision live** : contenu lent, puis arrêt total. Neuf des dix avis négatifs les plus votés (joueurs de 44 à 2 760 heures, dont six au-delà de 190 h) parlent d'abandon par Valve. Un joueur de 2 760 heures résume : « Practically abandoned. Typical Valve. » **[OPINION MAJ.]** ([avis Steam négatifs](https://steamcommunity.com/app/1046930/negativereviews/?browsefilter=toprated&l=english)).
- **Concurrence de TFT** qui renouvelait tout, quand Underlords changeait le roster de façon jugée trop fréquente et déstabilisante (« loadouts and characters change so insanely often », 908 h) **[OPINION MIN.]**. Paradoxe : changer souvent ne suffit pas, il faut changer **de façon lisible, annoncée et thématisée** comme le font les sets de TFT.
- La sortie de l'accès anticipé (25 février 2020) avec la Saison 1, la campagne City Crawl et un passe de combat à 4,99 $ « sans avantage de jeu » **[FAIT]** ([Steam](https://store.steampowered.com/app/1046930/), [Wikipedia](https://en.wikipedia.org/wiki/Dota_Underlords)) n'ont pas suffi à retenir les joueurs. **[MÉMOIRE]** L'abandon de l'identité Dota au profit d'« Underlords » originaux est souvent cité comme facteur ; non revérifié.

**Note paradoxale** : 84 % d'avis positifs sur 33 544 **[FAIT]** ([Steam](https://store.steampowered.com/app/1046930/)). Le jeu était **bon**, mais il est mort de l'arrêt de son exploitation en live.

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 7 | Style Valve propre | Identité floue (ni Dota, ni original) |
| Game design | 8 | Système d'objets amélioré par rapport au mod | — |
| Mécaniques | 8 | Profondeur appréciée | — |
| Équilibrage | 6 | — | Changements brusques |
| Contenu | 3 | City Crawl | Rien depuis 2020 |
| Progression | 5 | Passe de combat | Passe sans renouvellement |
| Gestion live | 1 | — | Abandon sans communication |
| Technique | 8 | Crossplay mobile | — |
| Business & timing | 6 | Pic à 200 000 | Battu par TFT, adossé à LoL |

---

### 4. Artifact (2018 → 2021) : le contre-modèle absolu

**Contexte & chiffres** : conçu par Richard Garfield (Magic) à partir de fin 2014. Trois couloirs comme sur la carte de Dota, chacun avec son propre plateau et sa propre réserve de mana **[FAIT]**. Lancé le 28 novembre 2018 avec intégration au marché Steam et **mode draft à ticket payant** **[FAIT]**. **[MÉMOIRE]** Le jeu était vendu environ 20 $ en plus des boosters. Il passe d'environ 60 000 à environ 1 500 joueurs en deux mois. Sur Twitch, les spectateurs chutent de 97 % puis tombent à **zéro le 8 avril 2020** **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Artifact_(video_game))). Artifact 2.0 est arrêté en mars 2021 « faute d'intérêt » **[FAIT]**.

**Pourquoi ça a échoué** :
1. **Payer pour entrer, puis payer pour gagner** : jeu payant, cartes payantes, tickets payants. Garfield lui-même attribue l'échec à la perception de « pay-to-win » et au review bombing initial **[FAIT, déclaration rapportée]**.
2. **Un jeu de cartes à collectionner sans échanges directs** : les échanges passent uniquement par le marché Steam, qui prélève une commission. Dans l'avis négatif le plus voté, un joueur de 102 heures ironise que c'est un jeu d'échange où l'on ne peut pas échanger ([avis négatifs](https://steamcommunity.com/app/583950/negativereviews/?browsefilter=toprated&l=english)). Les autres avis négatifs les plus votés parlent surtout de « pay to win » (« The most powerful card is credit card », 9,9 h) **[OPINION MAJ. : l'argent]**.
3. **Fonctionnalités de base manquantes** : pas de chat, de replays, de statistiques, de classement, de mode non classé ni de démo. Cette liste vient d'un seul avis détaillé (le même joueur de 102 h), très voté **[OPINION d'un avis isolé mais très approuvé]**.
4. **Complexité** : trois plateaux à gérer, parties longues, aléatoire des flèches d'attaque. Les critiques ont aussi noté la courbe d'apprentissage raide **[FAIT]**.
5. **Aucune boucle de progression gratuite.** Rien à « débloquer » en jouant.

**Anomalie 2024-2026** : un pic de joueurs a été rapporté en juillet 2024, la presse soupçonnant qu'il n'était « pas entièrement authentique » ([flux Steam / PCGamesN](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=583950&count=8&maxlength=400)). SteamCharts montre aussi une moyenne de 81 joueurs en juin 2026, puis ~5 150 en juillet et ~8 000 à ~9 300 d'août à novembre 2026 (juillet 2024 : ~900 de moyenne). Cause inconnue (bots ou farming probables). **À ne pas interpréter comme un renouveau.** Note Steam globale : 57 % (Mixed) **[FAIT]**.

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 7 | Illustrations de cartes | Plateau austère |
| Game design | 7 | Profondeur, draft salué | Trois plateaux, charge cognitive |
| Mécaniques | 7 | Initiative, couloirs | Flèches aléatoires |
| Économie | 1 | — | Payant + boosters + tickets + commission |
| Social | 2 | — | Pas de chat ni de classement au lancement |
| Onboarding | 2 | — | Tutoriel faible, pas de démo |
| Gestion live | 2 | Tentative de 2.0 | Silence de mars 2019 à 2020 |
| Business & timing | 2 | — | Modèle de 2014 (payer pour tout) en 2018 |

---

### 5. Legends of Runeterra (2020 → 2026) : généreux, adoré... et non rentable

**Contexte & chiffres** : sorti le 29 avril 2020 sur PC et mobile. **Modèle sans boosters** : cartes gratuites chaque semaine selon le temps de jeu, jokers (Wild Cards) pour fabriquer les cartes voulues, revenus via le cosmétique **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Legends_of_Runeterra)). Path of Champions (PvE roguelite) sort en novembre 2021.

**Le tournant** :
- **2023** : l'Emporium ajoute des **coffres de cartes aléatoires** et réduit les jokers, ce qui contredit la promesse d'origine. Riot parle ensuite d'un « oubli ». Dave Guskin (directeur) reconnaît les critiques sur les prix et les bugs **[FAIT]**.
- **Janvier 2024** : Riot licencie 530 personnes et **réduit l'équipe LoR** en raison de la sous-performance du jeu. L'équipe se concentre désormais sur **Path of Champions** plutôt que sur le PvP **[FAIT]**. **[MÉMOIRE]** La communication de Riot expliquait que LoR coûtait plus qu'il ne rapportait. La citation exacte n'a pas pu être revérifiée.

**Analyse** :
- **La générosité ne convertit pas** quand le seul levier de dépense est un cosmétique peu visible : plateaux, emotes, gardiens. Dans un jeu de cartes, le joueur regarde ses cartes, pas son avatar. **[Déduction]**
- **Le PvE roguelite (Path of Champions) a retenu plus de joueurs que le PvP compétitif**, au point de devenir l'axe principal. C'est un signal fort : **beaucoup de joueurs de jeux tactiques veulent du contenu tactique solo ou en coopération, rejouable et à progression permanente**, et pas seulement du classé.
- Le revirement de 2023 sur la monétisation a coûté de la confiance alors même que le jeu cherchait de l'argent.

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 10 | Illustrations et animations de champions exceptionnelles | Coût de production énorme |
| Game design | 9 | Initiative alternée, sorts rapides et lents, interaction pendant le tour adverse | Complexité pour le grand public |
| Équilibrage | 8 | Méta saine en général | — |
| Contenu | 7 | Extensions régulières jusqu'en 2023 | Ralentissement du PvP après 2024 |
| Progression | 8 | Path of Champions, progression des champions | — |
| Univers | 10 | Runeterra | — |
| Économie | 3 (pour le studio) / 9 (pour le joueur) | Générosité | Pas rentable, puis revirement en 2023 |
| Gestion live | 5 | Transparence des développeurs | Pivot subi |
| Business & timing | 4 | — | Sorti face à Hearthstone, puis face à Snap |

---

### 6. Gwent (2017 → 2023, et vie communautaire depuis)

**Contexte & chiffres** : bêta ouverte en 2017, refonte majeure « Homecoming » en 2018 accompagnée de Thronebreaker (campagne solo dont la progression débloque des cartes), Steam en mai 2020. Pic Steam de 4 862 en mai 2020, **~510 en moyenne en novembre 2026** **[FAIT]** ([SteamCharts](https://steamcharts.com/app/1284410)). Selon le rapport 2019 de CDPR, les consoles ne représentaient que **3 % des revenus de Gwent** ; leur support s'arrête en juin 2020 **[FAIT]**. Fin du support officiel en octobre 2023 accompagnée de licenciements. Depuis, la communauté **vote chaque mois jusqu'à 30 changements de puissance ou de coût (provision) de cartes**, et le patch est généré automatiquement **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Gwent:_The_Witcher_Card_Game)). Le nom « Balance Council » est celui des annonces officielles (« Balance Council FAQ », 16 oct. 2023 ; « Changes to the Balance Council », 10 nov. 2023 ; « GWENTfinity and the Balance Council », 12 janv. 2024) ([playgwent.com](https://www.playgwent.com/en/news)). Le spin-off Rogue Mage (2022) est un échec commercial.

**Voix des joueurs (avis Steam, vétérans de 770 à 1 230 heures)** ([négatifs](https://steamcommunity.com/app/1284410/negativereviews/?browsefilter=toprated&l=english)) :
- **Power creep** : il rend « unplayable » un nombre croissant de cartes, d'archétypes et de capacités de chef (984 h) **[OPINION MAJ.]**.
- **Méta copiée-collée** : la communauté copie les decks des streamers, et on affronte toujours les mêmes listes **[OPINION MAJ.]**.
- **Perte d'identité** : des mécaniques et des identités de faction ont été diluées au fil des refontes **[OPINION MIN.]**.
- **Bots**, y compris en classé (un avis de mars 2025, 56 h), et pénurie de nouveaux joueurs **[OPINION MIN.]**.

**Idée remarquable** : le **Balance Council**, un équilibrage confié à la communauté par vote, contraint à la puissance et au coût. C'est un modèle **directement transposable par un dev solo** pour maintenir un jeu vivant à faible coût.

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 9 | Cartes premium animées, univers The Witcher | — |
| Game design | 8 | Système de manches (bluff, avantage de cartes) | Refontes successives déroutantes |
| Équilibrage | 4 | Vote communautaire | Power creep |
| Contenu | 5 | Extensions jusqu'en 2023 | Plus de nouvelles cartes |
| Économie | 8 | Réputée généreuse [MÉMOIRE] | — |
| Gestion live | 5 | Passage propre à la communauté | Fin du support |
| Business & timing | 4 | Licence The Witcher | Hearthstone déjà installé, base trop faible |

---

### 7. Marvel Snap (2022 → 2026) : la révolution du format court

**Contexte & chiffres** : Second Dinner, studio fondé par des anciens de Hearthstone dont Ben Brode, sous Unity. Lancé le 18 octobre 2022 ; meilleur jeu mobile aux TGA 2022, jeu mobile de l'année aux D.I.C.E. 2023 ; **plus de 22 M de téléchargements et plus de 200 M$** en janvier 2024 **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Marvel_Snap)). Bloqué brièvement aux États-Unis en janvier 2025 (Nuverse appartenant à ByteDance), puis nouvel éditeur Skystone **[FAIT]**. Une saison par mois avec des patchs d'équilibrage environ tous les 15 jours, toujours en 2026 : saisons « Vampires vs. Zombies » (2 oct.), « Knights of Avalon » (30 oct.), « Doomsday: Unleashed » (30 nov.), équilibrages les 1er, 15 et 29 octobre, 12 novembre et 3 décembre 2026 **[FAIT]** ([marvelsnap.com/news](https://www.marvelsnap.com/news)). Version PC sortie de l'accès anticipé le 22 août 2023. Sur Steam : 67 % d'avis positifs au global (20 388) et **72 % récemment** **[FAIT]** ([Steam](https://store.steampowered.com/app/1997040/)) ; moyenne d'environ 2 100 joueurs en novembre 2026, avec un pic à 18 967 en août 2023 ([SteamCharts](https://steamcharts.com/app/1997040)).

**Pourquoi ça a marché** :
- **Partie de 2 à 4 minutes**, 6 tours, decks de 12 cartes, 3 lieux aléatoires qui changent les règles à chaque partie. Le **« Snap »** (doubler la mise, façon poker) ajoute du bluff et permet de **fuir une partie perdue en limitant les pertes**, ce qui réduit fortement la frustration **[FAIT design / OPINION MAJ.]**.
- Un joueur de 366 heures résume l'intérêt : l'expérience Hearthstone ou LoR en moins de 5 minutes **[OPINION MAJ.]** ([avis positifs](https://steamcommunity.com/app/1997040/positivereviews/?browsefilter=toprated&l=english)).
- **Cosmétique de cartes** (variantes d'art, effets « split », bordures) : contrairement à LoR, **le cosmétique est sur la carte elle-même**, l'objet que le joueur regarde en permanence. C'est un levier de dépense bien plus fort **[Déduction]**.
- **Pas de doublons ni de boosters au lancement** : on progresse en améliorant ses cartes pour gagner des niveaux de collection.
- **Licence Marvel** et format mobile.

**Ce qui tire vers le bas** ([avis négatifs](https://steamcommunity.com/app/1997040/negativereviews/?browsefilter=toprated&l=english)) :
- **Acquisition aléatoire des cartes** (clés, caches, jetons) et cartes vendues jusqu'à 100 $ en offres groupées. Un vétéran de 1 093 heures juge Second Dinner « alarmingly greedy » **[OPINION MAJ. des négatifs]**.
- **Cartes neuves surpuissantes à la sortie, puis nerfées** : modèle « payer pour avoir le meilleur pendant un mois » **[OPINION MAJ.]**.
- **Pas de rattrapage** pour les nouveaux et les revenants, et des événements (Deadpool's Diner, High Voltage) vus comme des machines à sous.
- **Polarisation** : à l'inverse, l'avis positif le plus utile (4 969 heures) affirme que la monétisation n'a jamais été aussi bonne ([avis positifs](https://steamcommunity.com/app/1997040/positivereviews/?browsefilter=toprated&l=english)). **Le jugement sur la monétisation est clivant selon l'ancienneté et le budget du joueur.**

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 9 | Variantes de cartes, effets 3D | — |
| Level design | 8 | Lieux aléatoires qui changent les règles | Lieux parfois décisifs |
| Game design | 10 | 6 tours, 12 cartes, Snap et fuite | — |
| Mécaniques | 9 | Information cachée, bluff | Aléatoire des lieux |
| Équilibrage | 6 | Patchs toutes les 2 semaines | Cartes neuves trop fortes |
| Contenu | 9 | Saison mensuelle, nouveaux modes | — |
| Progression | 6 | Niveaux de collection | Collection tardive très lente |
| Histoire | 2 | — | Absente |
| Univers | 10 | Marvel | Licence coûteuse, inaccessible pour nous |
| Technique | 8 | Mobile et PC fluides | Bugs cités |
| Économie | 5 | Cosmétique sur la carte | Cartes payantes ou aléatoires, offres chères |
| Social | 5 | Batailles amicales | Pas de guildes [MÉMOIRE : système d'alliances ajouté plus tard] |
| Onboarding | 10 | Apprentissage en 5 minutes | — |
| Business & timing | 9 | Mobile post-Covid, licence | Dépendance à l'éditeur chinois (2025) |

---

### 8. Super Auto Pets (2021 → 2026) : le minimalisme qui gagne

**Contexte & chiffres** : Team Wood Games, sous Unity. Steam en septembre 2021, mobile en février 2022, aussi jouable **dans le navigateur**. Arène **asynchrone** contre les équipes d'autres joueurs (ou d'une IA), versus synchrone et lobbies entre amis. Le jeu a explosé grâce aux streamers Northernlion, Ludwig et Ezra Kunkel **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Super_Auto_Pets)). Pic Steam de 10 760 en janvier 2022, moyenne d'environ 4 600 d'octobre 2021 à février 2022 (SteamCharts ne commence qu'en octobre 2021), **~290 en novembre 2026** sur Steam **[FAIT]** ([SteamCharts](https://steamcharts.com/app/1714040)). L'essentiel de la base est sur mobile et navigateur et n'est pas mesuré.

**Pourquoi ça a marché** : humour, animaux mignons, **règles comprises en 30 secondes**, combat linéaire (premier contre premier), et le jeu se termine à 10 trophées. Un avis à 24 heures le résume en une ligne absurde : acheter le paresseux, perdre, recommencer. **Le comique devient un mème viral** **[OPINION MAJ.]** ([positifs](https://steamcommunity.com/app/1714040/positivereviews/?browsefilter=toprated&l=english)).

**Ce qui tire vers le bas** ([négatifs](https://steamcommunity.com/app/1714040/negativereviews/?browsefilter=toprated&l=english)) :
- **Modèle de packs ou d'abonnement jugé « predatory »** (avis négatif le plus voté, mais écrit après 8 h de jeu seulement), sans option d'achat définitif **[OPINION, à pondérer]**. Les avis négatifs des gros joueurs (190 à 3 350 h) visent plutôt l'équilibrage : synergies affaiblies, jeu « less enjoyable » à chaque mise à jour **[OPINION MAJ. chez les vétérans]**.
- **Aléatoire** : « slot machine » (100 h), « way too luck dependent » (28 h) **[OPINION MIN.]**.
- Matchmaking et équilibrage modifiés et contestés par les gros joueurs.

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 7 | Emojis animaux, charme | Minimaliste |
| Game design | 9 | Profondeur émergente avec très peu de règles | — |
| Mécaniques | 8 | Aliments, positionnement, déclencheurs | Aléatoire |
| Contenu | 7 | Packs d'animaux, pack hebdomadaire | — |
| Économie | 4 | — | Packs ou abonnement mal perçus |
| Social | 8 | Lobbies entre amis, streamable | — |
| Onboarding | 10 | Immédiat | — |
| Business & timing | 9 | Streamers, navigateur, mobile | — |

---

### 9. Backpack Battles (2024 → 2026) : l'indé qui a trouvé un nouveau verbe

**Contexte & chiffres** : PlayWithFurcifer, sous **Godot** (moteur open source, à retenir pour nous). Démo itch.io en juin 2023, accès anticipé le 8 mars 2024, version 1.0 le 13 juin 2025. **Environ 640 000 ventes sur Steam le premier mois, dont environ la moitié en Chine** ; pic de 36 348 **[FAIT]** ([Wikipedia](https://en.wikipedia.org/wiki/Backpack_Battles), [SteamCharts](https://steamcharts.com/app/2427700)). 92 % d'avis positifs sur 5 672, et 92 % sur la période récente **[FAIT]** ([Steam](https://store.steampowered.com/app/2427700/)). Jeu premium (14,79 €). Combat asynchrone, recettes d'objets adjacents qui fusionnent, 7 classes avec 5 sous-classes chacune et plus de 500 objets selon la page Steam actuelle **[FAIT]**. Format « 10 victoires avant 5 défaites », durée de combat de 10 à 20 secondes et plafond de 18 manches : **(non vérifié)**, absents de la page Steam.

**Pourquoi ça a marché** :
- **Un verbe nouveau et intuitif** : ranger un sac (Tetris et Resident Evil) devient la stratégie. **La disposition spatiale porte le sens tactique.**
- **Plaisir de la manipulation** : un joueur de 144 heures le décrit en plaisantant comme le meilleur simulateur de rotation de banane **[OPINION MAJ. : satisfaction tactile]** ([avis](https://steamcommunity.com/app/2427700/reviews/?browsefilter=toprated&l=english)).
- **Jeu « doudou »** : « my go to comfort game » (175 h) **[OPINION MAJ.]**.
- Démo gratuite, accès anticipé, prix bas, bundles avec Slay the Spire, Brotato et Balatro, marché chinois.

**Ce qui tire vers le bas** :
- **Triche en classé** : des builds obtenus avec des relances de boutique illimitées. Un joueur de 289 heures (le seul avis négatif parmi les dix plus utiles) menace d'arrêter si rien n'est fait **[OPINION isolée mais très votée]**. **En asynchrone, le fantôme d'un tricheur pollue tout le monde.**
- **Lassitude** : « lacks depth » après un ou deux jours, écrit pourtant dans un avis **positif** (49 h) **[OPINION MIN.]**.
- Courbe Steam : 17 400 en moyenne en mars 2024, 2 000 en août 2024, environ 1 200 aujourd'hui. **Fort pic de lancement, longue traîne stable, typique d'un premium indé.**

| Pilier | Note | ↑ | ↓ |
|---|---|---|---|
| DA | 7 | Dessinée, claire | Assets modestes |
| Game design | 10 | Inventaire = stratégie | — |
| Mécaniques | 9 | Adjacence, recettes | — |
| Équilibrage | 6 | — | Méta stagnante |
| Contenu | 7 | 7 classes, 5 sous-classes chacune, plus de 500 objets (page Steam actuelle) | Lassitude chez certains joueurs |
| Technique | 6 | Godot, léger | Triche côté client |
| Économie | 9 | Premium, sans microtransactions | — |
| Onboarding | 9 | Démo, règles visuelles | — |
| Business & timing | 9 | Démo, Chine, bundles | — |

---

### 10. Cas de contrôle : The Bazaar et Mechabellum (2023-2026)

**The Bazaar** (Tempo, Reynad) : F2P en 1.0 sur Steam le 13 août 2025 (extension payante « Upgrade The Bazaar » à 20,99 €). 79 % d'avis positifs, 80 % sur les 30 derniers jours ; pic de **17 125 en mars 2026** et moyenne de juin à novembre 2026 (~4 800) **supérieure** à celle de ses six premiers mois sur Steam (~3 200) **[FAIT]** ([SteamCharts](https://steamcharts.com/app/1617400), [Steam](https://store.steampowered.com/app/1617400/)). C'est l'un des rares jeux de cette liste qui **a grandi** après sa sortie, même si la courbe redescend depuis le sommet de février-mars 2026 (~7 970 de moyenne en février, ~4 500 en novembre). Points noirs : **modèle économique changé plusieurs fois** (F2P, abonnement, passe, entrée payante) et **héros vendus chacun au prix du jeu de base** (15 à 20 $ pièce selon les avis), soit 78 $ de plus pour tous les personnages selon un joueur ; cinq des dix avis négatifs les plus utiles disent que le modèle a changé plusieurs fois (« four times » selon deux d'entre eux) **[OPINION MAJ. des négatifs]**. À noter : plusieurs de ces avis viennent de joueurs ayant 1 à 15 h de jeu ([négatifs](https://steamcommunity.com/app/1617400/negativereviews/?browsefilter=toprated&l=english)). **Leçon : les joueurs détestent qu'on change les règles de la monétisation en cours de route, plus encore que le prix lui-même.**

**Mechabellum** (Game River, publié par Dreamhaven) : autobattler stratégique de placement d'unités en 1v1. Accès anticipé le 11 mai 2023, 1.0 le 26 septembre 2024. 85 % d'avis positifs sur ~10 186 (82 % récemment) ; **population durable mais fluctuante** : moyennes mensuelles de ~650 à ~3 700 entre 2023 et 2026, ~1 100 à ~1 900 en 2026 **[FAIT]** ([Steam](https://store.steampowered.com/app/669330/), [SteamCharts](https://steamcharts.com/app/669330)). Les dix avis les plus utiles sont tous positifs et louent des matchs **rapides (« 15 mins tops ») et satisfaisants, à faible APM et faible stress**, où l'on place, améliore et regarde la bataille ; plusieurs le présentent comme un RTS pour joueurs âgés sans réflexes **[OPINION MAJ.]** ([avis](https://steamcommunity.com/app/669330/reviews/?browsefilter=toprated&l=english)). Un seul avis (401 h) souhaite **un bouton d'annulation** avant de valider, après avoir perdu une partie sur un mauvais clic **[OPINION MIN.]**. **Leçon : une fonction de confort (annuler ou rejouer un placement) protège la sensation de contrôle dans un jeu de décision pure.**

---

## Patterns transversaux

### A. La durée de partie, dimension n°1 de la décennie
| Jeu | Durée typique | Tendance |
|---|---|---|
| Artifact | longue (3 plateaux) | Échec |
| Hearthstone | 8 à 15 min [MÉMOIRE] | Stable, en vieillissement |
| TFT / BG | 30 à 40 min, mais décisions toutes les 30 s [MÉMOIRE] | Durable |
| Marvel Snap | **2 à 4 min** | Hit |
| Backpack Battles | combats de 10 à 20 s, run d'environ 20 à 30 min | Hit indé |
| Mechabellum | « 15 mins tops » selon un avis | Niche durable |

→ **La tendance 2022-2026 est la session courte et dense, ou une longue session découpée en micro-décisions de 30 secondes.** Le joueur veut pouvoir s'arrêter à tout moment. Une phase de combat sans décision (simple spectateur) n'est acceptée que si elle est **très courte** (10 à 20 s pour Backpack Battles) ou **spectaculaire** (Mechabellum).

### B. L'aléatoire : il en faut, mais il doit être contrôlable
- Les plaintes « slot machine », « rigged » et « RNG » apparaissent dans Super Auto Pets, Hearthstone, Artifact et TFT [MÉMOIRE].
- Les hits **donnent des outils de contrôle sur l'aléatoire** : le Snap et la retraite (Snap), la relance et le verrouillage de boutique (autobattlers), le choix d'objets (Underlords, apprécié face au mod d'origine), les lieux révélés progressivement (Snap).
- **Règle** : un aléatoire d'*entrée* (ce qu'on vous propose) est apprécié ; un aléatoire de *sortie* (un coup réussit ou non au hasard) est détesté. Les flèches d'Artifact et les coups critiques aléatoires relèvent de la seconde catégorie.

### C. La monétisation : hiérarchie de tolérance observée
1. ✅ **Premium honnête** (Backpack Battles, 92 %).
2. ✅ **F2P cosmétique pur** (TFT : 7 ans de vie).
3. ⚠️ **F2P avec cosmétique et passe, plus acquisition de puissance lente** (Snap : rentable, mais vétérans fâchés).
4. ⚠️ **F2P ultra généreux sans vitrine cosmétique désirable** (LoR : aimé, non rentable).
5. ❌ **Personnages ou héros payants à prix élevé et modèle instable** (The Bazaar, sauvé par la qualité du jeu).
6. ❌ **Payer pour entrer, payer pour gagner, payer pour jouer en mode compétitif** (Artifact : mort).

**Le cosmétique doit être sur l'objet que le joueur regarde en permanence** : la carte dans Snap, l'avatar et l'arène dans TFT. Dans un MMO tactique, cet objet est **le personnage et ses sorts** : skins, effets de sorts, auras, montures, havre-sac et maison.

### D. Le live : la vitesse de contenu vaut plus que la qualité initiale
- Underlords (84 % positifs) est mort d'abandon. TFT (aléatoire, complexe) vit grâce à sa cadence.
- Gwent montre une **porte de sortie élégante** : un équilibrage voté par la communauté quand l'équipe ne peut plus suivre.
- **Le signal « abandoned » dans les avis est un point de non-retour** : il apparaît dans toutes les évaluations les plus votées d'Underlords et d'Artifact.

### E. Le PvE tactique rejouable est sous-estimé
- LoR s'est recentré sur Path of Champions, Hearthstone a eu ses Aventures et Duels (retiré), Gwent a lancé Rogue Mage (échec, car il exigeait de connaître Gwent).
- **Le roguelite tactique en coopération ou en solo, avec méta-progression, retient des joueurs qui fuient le classé.** Path of Champions l'a démontré au point de devenir l'axe principal de LoR **[FAIT]**.

### F. Asynchrone et fantômes : le multijoueur sans masse critique
Super Auto Pets, Backpack Battles et The Bazaar font jouer contre l'équipe enregistrée d'autres joueurs. Avantages : **zéro file d'attente, fonctionne avec 500 joueurs comme avec 500 000, jouable en pause**. Inconvénients : **triche** si la simulation est côté client (Backpack Battles) et sensation de jouer contre une IA. → Pour un MMO naissant, c'est **la solution au problème de la ville vide**.

### G. Distribution et viralité
- TFT : client LoL. BG : client Hearthstone. Snap : Marvel. → Nous n'avons aucun de ces leviers.
- Super Auto Pets : streamers. Backpack Battles : démo itch, bundles indé, Chine. The Bazaar : streamer-fondateur (Reynad). → **C'est la voie de l'indé : un jeu « streamable » (moments drôles et lisibles en 10 s), une démo et le marché chinois.**

### H. Les tendances par période
| Période | Ce qui plaisait | Ce qui ne plaît plus |
|---|---|---|
| 2014-2017 | TCG complet, boosters, collectionner pour collectionner | Payer environ 400 $/an |
| 2018-2020 | Autobattler à 8 joueurs, compétition, esport | Modèles « payer pour tout » (Artifact), jeux sans live |
| 2021-2023 | Formats courts (Snap), humour (SAP), F2P généreux | Loot boxes de puissance, power creep, grind de collection |
| 2024-2026 | Inventaire et spatial (Backpack Battles, The Bazaar), asynchrone, roguelite, premium indé, rotation par saisons (Revivals de TFT), équilibrage communautaire | Changer la monétisation en cours de route, héros payants chers, triche en classé, méta copiée des streamers |

---

## Leçons concrètes pour notre tactical MMORPG

### À FAIRE
1. **Combat cible de 3 à 8 minutes** pour l'essentiel du contenu, avec **une décision au moins toutes les 10 à 20 secondes** et des tours simultanés ou un chrono court. Option « auto-résolution » ou combat rapide pour les combats triviaux du monde ouvert (la leçon du « idle » sans décision).
2. **Saisons qui renouvellent la méta**, à la manière des sets de TFT : chaque saison apporte une mécanique-thème (comme les mécaniques de set), de nouveaux objets et sorts « de saison », et une rotation partielle. Puis des **Revivals** de saisons passées. Pour un dev solo avec des agents, **une saison = un pack de données (JSON) + un thème**, ce qui est générable.
3. **Monétisation : cosmétique uniquement, sur le personnage, ses sorts et sa maison**, plus un **passe de saison honnête**, ou un achat premium et un abonnement sans aucun avantage de puissance. **Annoncer le modèle dès le premier jour et ne jamais le changer** (contre-leçons de The Bazaar et de LoR en 2023).
4. **Modes asynchrones contre des fantômes** : arène PvP asynchrone (on combat l'équipe enregistrée d'un autre joueur), donjons défendus par des fantômes de joueurs, tours de défi. Cela fait vivre le monde même avec 300 joueurs connectés.
5. **Simulation de combat déterministe et autoritaire côté serveur** avec graine aléatoire révélée et rejouable. Elle évite la triche qui gâche le classé de Backpack Battles et permet les **replays** (absents d'Artifact au lancement) et le spectateur.
6. **Un aléatoire d'entrée, pas de sortie** : butin, propositions de sorts et lieux variables, oui ; jets critiques ou esquive aléatoires sur une action décisive, non (ou les rendre visibles et prévisibles, avec des chances affichées et des fenêtres de contre-jeu).
7. **Le Snap transposé** : un mécanisme de **mise ou d'abandon** en PvP ou en défi. On double l'enjeu si on est confiant, on fuit tôt pour limiter les pertes. Le pari donne de la tension, la fuite réduit la frustration.
8. **Annuler ou rejouer pendant la phase de préparation** (souhait exprimé dans un avis Mechabellum très voté ; plainte isolée, mais logique de confort). Prévisualisation des zones et des dégâts avant validation.
9. **Un verbe tactique original et visuel**, comme le sac de Backpack Battles. Idées : **adjacence et placement de sorts sur une grille de grimoire**, synergies spatiales entre alliés sur la carte, terrain transformable (glyphes, murs, élévation). Le **sens tactique doit se lire dans la disposition**.
10. **Un roguelite tactique PvE en coopération à 2 ou 4** avec méta-progression (le Path of Champions de notre jeu) comme pilier dès le lancement, pas comme mode secondaire.
11. **Un équilibrage communautaire voté** (Balance Council de Gwent), cadré sur des paramètres numériques. Un dev solo s'économise ainsi le travail et transforme les plaintes en implication.
12. **Être streamable** : moments lisibles et drôles (un SAP médiéval-fantastique), relecture rapide, mode spectateur, **démo gratuite**, localisation **chinoise** dès l'accès anticipé (environ 50 % des ventes de Backpack Battles).
13. **Un rattrapage pour les revenants** (absent de Snap selon les vétérans) : les nouvelles saisons remettent les compteurs à zéro et la puissance hors saison est plafonnée (normalisation).

### À ÉVITER
- ❌ Tout ce qui ressemble à Artifact : payer pour entrer **et** pour progresser, pas de chat, pas de replays, pas de classement au lancement.
- ❌ Vendre de la puissance, même « temporaire » (cartes trop fortes à leur sortie puis nerfées, dans Snap).
- ❌ Personnages ou classes payants au prix du jeu (The Bazaar).
- ❌ Laisser un mode mourir en silence (Underlords, Mercenaries, Duels). Mieux vaut annoncer et archiver proprement, ou passer la main à la communauté.
- ❌ Le power creep comme modèle de vente (vétérans de Gwent et de Hearthstone).
- ❌ Un roster qui change trop souvent **sans thème** (Underlords) : regrouper les changements en saisons lisibles.
- ❌ Trois plateaux en parallèle et une charge cognitive excessive (Artifact) : **un seul point focal de lecture**.
- ❌ Un cosmétique invisible pendant le jeu (la leçon de LoR).

### IDÉES À VOLER
- **Lieux de Snap → « Lieux de combat »** : chaque arène du monde a une règle (marée qui monte, glyphes qui tournent, gravité) révélée tour par tour.
- **Économie d'intérêts de TFT** : des points d'action ou de mana non dépensés rapportent un bonus au tour suivant. La décision « dépenser ou économiser » à chaque tour donne de la profondeur sans complexifier.
- **Fusion par adjacence de Backpack Battles → grimoire en grille** : les sorts posés côte à côte fusionnent ou se renforcent. Une construction de personnage spatiale, visuelle et partageable en capture d'écran.
- **Duos à PV partagés (Battlegrounds Duos, Double Up de TFT)** : un PvP 2v2 avec barre de vie commune pour forcer la coordination.
- **Revivals** : relancer chaque mois une ancienne saison en mode temporaire. C'est du contenu « gratuit » pour un studio solo.
- **10 victoires avant N défaites** (Backpack Battles, SAP) : le format universel de run compétitif asynchrone.

---

## Zones d'ombre

- **Quota de recherche épuisé dès le début de la mission** (limite d'orchestration de 200 recherches partagées). Je n'ai pu faire **aucune requête de recherche** et je me suis limité à la lecture directe d'URL connues. Conséquences :
  - **Aucune source X/Twitter, YouTube (transcriptions de vidéos du type « pourquoi Artifact est mort », « Underlords post-mortem »), forum JV.com, 4chan /vg/ ou MMORPG.com** n'a pu être lue.
  - **Aucun talk GDC vérifié** (il en existe sur TFT et Marvel Snap, mais je n'ai pu confirmer ni les titres ni le contenu).
  - **Pas de données Twitch** (TwitchTracker, SullyGnome), ni Google Trends, ni Sensor Tower pour les revenus mobiles 2024-2026 de Snap, Hearthstone et TFT.
- **TFT, Hearthstone et LoR** ne sont pas sur Steam : aucune courbe de joueurs publique ni avis Steam. Leur santé actuelle est déduite de leur cadence de contenu (sites officiels).
- **LoR** : la citation exacte de Riot de janvier 2024 sur le coût et les revenus du jeu n'a pas pu être revérifiée (les URL Riot devinées renvoyaient des erreurs 404 et le wiki fandom une erreur 402). Les nouvelles de LoR en 2025-2026 sont inconnues (page d'actualités en JavaScript illisible).
- **Gwent** : aucune actualité officielle après juin 2024 sur playgwent.com. Le fonctionnement du vote communautaire en 2025-2026 n'est pas vérifié.
- **Artifact** : la remontée de 81 joueurs en moyenne (juin 2026) à ~5 000-9 300 (juillet à novembre 2026) sur SteamCharts est **inexpliquée**. Ce sont probablement des bots ou du farming (un épisode similaire en 2024 était jugé « pas entièrement authentique »), mais ce n'est pas vérifié.
- **Prix de lancement d'Artifact (environ 20 $)**, durées de partie de Hearthstone et TFT, alliances dans Snap, aléatoire de TFT : notés **[MÉMOIRE]**, à revérifier.
- **Avis Steam** : l'échantillon se limite à la première page des avis « les plus utiles » pour chaque jeu. C'est une indication qualitative, pas une statistique. L'API JSON des avis Steam a refusé l'accès (redirection), ce qui a empêché une analyse quantitative des thèmes.
- **Base Chine et Corée** (Auto Chess mobile, autobattlers chinois comme Yi Xian, rôle des marchés asiatiques) non étudiée faute de recherche.

**Pour compléter (prochaine passe, si le quota le permet)** : transcriptions YouTube (Ben Brode sur le design de Snap, analyses de la chute d'Artifact et d'Underlords), talks GDC de TFT, fils Hearthstone sur JV.com, historique Twitch des jeux de cartes de 2016 à 2026, revenus mobiles de Snap en 2024-2026 (Sensor Tower), données de joueurs de TFT, The Bazaar (évolution du modèle, données de 2026), Merge Tactics de Clash Royale (adoption en 2025-2026).

---

## Sources

**Données chiffrées primaires**
- https://steamcharts.com/app/583950 (Artifact)
- https://steamcharts.com/app/1046930 (Dota Underlords)
- https://steamcharts.com/app/2427700 (Backpack Battles)
- https://steamcharts.com/app/1997040 (Marvel Snap)
- https://steamcharts.com/app/1714040 (Super Auto Pets)
- https://steamcharts.com/app/1284410 (Gwent)
- https://steamcharts.com/app/1617400 (The Bazaar)
- https://steamcharts.com/app/669330 (Mechabellum)
- https://store.steampowered.com/app/583950/
- https://store.steampowered.com/app/1046930/
- https://store.steampowered.com/app/1997040/
- https://store.steampowered.com/app/2427700/
- https://store.steampowered.com/app/1617400/
- https://store.steampowered.com/app/669330/
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=583950&count=8&maxlength=400
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1046930&count=6&maxlength=400

**Voix des joueurs (avis Steam les plus utiles, plateforme : Steam)**
- https://steamcommunity.com/app/1046930/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1046930/positivereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/583950/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1997040/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1997040/positivereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/2427700/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1714040/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1714040/positivereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1284410/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1617400/negativereviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/669330/reviews/?browsefilter=toprated&l=english

**Forums et sites officiels**
- https://us.forums.blizzard.com/en/hearthstone/latest?order=views
- https://www.marvelsnap.com/news
- https://www.playgwent.com/en/news
- https://teamfighttactics.leagueoflegends.com/en-us/news/

**Faits (wikis : faits uniquement)**
- https://en.wikipedia.org/wiki/Artifact_(video_game)
- https://en.wikipedia.org/wiki/Dota_Underlords
- https://en.wikipedia.org/wiki/Legends_of_Runeterra
- https://en.wikipedia.org/wiki/Marvel_Snap
- https://en.wikipedia.org/wiki/Teamfight_Tactics
- https://en.wikipedia.org/wiki/Gwent:_The_Witcher_Card_Game
- https://en.wikipedia.org/wiki/Super_Auto_Pets
- https://en.wikipedia.org/wiki/Backpack_Battles
- https://en.wikipedia.org/wiki/Hearthstone
- https://en.wikipedia.org/wiki/Auto_battler
- https://hearthstone.wiki.gg/wiki/Hearthstone
- https://hearthstone.wiki.gg/wiki/Battlegrounds
- https://hearthstone.wiki.gg/wiki/Patch_29.2.0.198037

---

## Vérification (2026-12-03)

Passe de fact-checking adversariale, faite par lecture directe des pages primaires (WebFetch). **Le quota WebSearch partagé était épuisé** : aucune recherche par mots-clés n'a été possible, donc aucune source indépendante supplémentaire (X, YouTube, forums JV.com, presse) n'a pu être ajoutée. Aucune source Reddit ou ResetEra n'était présente dans le fichier.

**Vérifié et confirmé (sources relues)**
- Artifact : ~60 000 → ~1 500 joueurs en deux mois (-95 %), ~100 en juillet 2019, spectateurs Twitch à zéro le 8 avril 2020, arrêt d'Artifact 2.0 en mars 2021, « great disappointment » (Newell), explication de Garfield (review bombing et perception de pay-to-win). Moyennes mensuelles de décembre 2018 à mai 2019 exactes. Pic historique SteamCharts : 60 740 (ajouté).
- Dota Underlords : pic de 202 254 (juin 2019), moyennes 76 388 / 36 826 / 16 407 en 2019, 742 en novembre 2026, dernière actualité Steam le 19 novembre 2020, 84 % de 33 544 avis, citation « Practically abandoned. Typical Valve. » (2 760 h) confirmée.
- TFT : équipe de 12, plan de 18 semaines, 26 juin 2019, 33 M de joueurs mensuels et 1,72 Md d'heures en septembre 2019, Set Revivals (janvier 2025), retrait d'Hyper Roll (mai 2025), passage à Unreal Engine avec le Set 18 « Enchanted Wilds » (26 août 2026), Set 19 « Prismatic Tour » (2 décembre 2026) : confirmés par Wikipedia et le site officiel TFT.
- Backpack Battles : Godot, ~640 000 ventes le premier mois (dont 500 000 en deux semaines), ~la moitié en Chine, pic de 36 348, 92 % d'avis positifs, 14,79 €, 1.0 le 13 juin 2025.
- Marvel Snap : 22 M de téléchargements et plus de 200 M$ (Hollywood Reporter, janvier 2024), TGA 2022, D.I.C.E. 2023, retrait des stores américains le 19 janvier 2025 et nouvel éditeur Skystone (28 janvier 2025), 67 % / 72 % d'avis, pic de 18 967 (août 2023), ~2 100 en novembre 2026, citation « alarmingly greedy » (1 093 h).
- LoR : 29 avril 2020, modèle sans boosters, Emporium et coffres aléatoires en 2023 (« oversight »), 530 licenciements chez Riot en janvier 2024 avec réduction de l'équipe LoR et recentrage sur Path of Champions.
- Gwent : 3 % des revenus sur console (rapport CDPR 2019), fin du support console en juin 2020, fin du support officiel en octobre 2023, vote communautaire jusqu'à 30 changements par mois, Rogue Mage « commercial flop », pic Steam de 4 862, ~519 en novembre 2026.
- Hearthstone : chiffres de joueurs, 20 M$ en juin 2015 (SuperData), ~400 $/an (Polygon 2017), 600 M$/an (KeyBanc 2019), fin de Mercenaries (7 avril 2023), retrait de Duels (16 avril 2024), fils du forum officiel (« Hearthstone really is rigged », 1 686 réponses ; « Rewards Track Update », 504).
- Super Auto Pets : Team Wood Games, Unity, 24 septembre 2021, pic de 10 760, ~290 en novembre 2026, citations « slot machine » (100,6 h) et « way too luck dependent » (28 h).
- The Bazaar et Mechabellum : dates de sortie, pourcentages d'avis et pics confirmés.

**Corrigé**
- Battlegrounds Duos : annoncé en novembre 2023, mais sorti réellement le 16 avril 2024 (patch 29.2). La ligne « nov. 2023 » était trompeuse.
- Mechabellum : la « population stable d'environ 1 500 de 2023 à 2026 » était fausse (moyennes mensuelles de ~650 à ~3 700). La « plainte principale : pas de bouton d'annulation [OPINION MAJ.] » était fausse : un seul des dix avis les plus utiles l'évoque, et ils sont tous positifs. Requalifié en OPINION MIN.
- Backpack Battles : « le premier reproche » (triche) reposait sur un seul avis négatif, requalifié. « lacks depth » vient d'un avis **positif**. « 6 classes en 1.0 » et « peu d'objets » remplacés par les données Steam actuelles (7 classes, 5 sous-classes, plus de 500 objets). Format 10 victoires / 5 défaites, 18 manches et combats de 10 à 20 s passés en (non vérifié).
- Marvel Snap : la contre-opinion pro-monétisation vient d'un avis **positif** de 4 969 h (et non 4 965 h dans les négatifs). « Vétérans de plus de 1 000 h » ramené à un vétéran de 1 093 h, plus le constat que les dix négatifs les plus utiles visent la monétisation.
- Artifact : « pas d'échanges » et la liste des fonctionnalités manquantes viennent d'un seul avis détaillé (102 h), et non d'une opinion majoritaire. Les autres négatifs portent sur l'argent. Anomalie 2026 précisée (juillet ~5 150, puis ~8 000 à ~9 300).
- Underlords : « tous parlent d'abandon, 200 à 2 700 h » corrigé en neuf sur dix, de 44 à 2 760 h. City Crawl et passe de combat sortis du statut [MÉMOIRE] (confirmés par la page Steam).
- Super Auto Pets : moyenne de début corrigée (~4 600 d'oct. 2021 à fév. 2022, données SteamCharts commençant en octobre 2021). L'avis « predatory » le plus voté ne compte que 8 h de jeu ; les vétérans se plaignent surtout de l'équilibrage (ajouté). Ezra Kunkel ajouté aux streamers cités.
- The Bazaar : « grandit » nuancé (sommet en février-mars 2026, repli à ~4 500 en novembre). Ajout de l'extension payante à 20,99 € et du constat que plusieurs avis négatifs viennent de joueurs ayant 1 à 15 h.
- Hearthstone : l'action collective n'a pas été « envisagée » mais déposée en mai 2022. Dates exactes de la coupure chinoise ajoutées.

**Ajouté** : calendrier des saisons et équilibrages de Marvel Snap d'octobre à décembre 2026, sources officielles du « Balance Council » de Gwent, sortie 1.0 de Underlords (25 février 2020), prix du passe Underlords.

**Toujours non vérifié** : prix de lancement d'Artifact (~20 $), durées de partie de Hearthstone et TFT, système d'alliances de Snap, citation de Riot sur le coût de LoR, actualité 2025-2026 de LoR, cause de la remontée d'Artifact en 2026, format exact des runs de Backpack Battles, Merge Tactics « mode permanent en juillet 2025 » (Wikipedia seulement).
