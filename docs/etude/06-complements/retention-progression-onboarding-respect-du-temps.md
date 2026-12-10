# Rétention, progression, onboarding et respect du temps : où et pourquoi les joueurs décrochent

> **Périmètre** : courbes de rétention (J1/J7/J30/J90), entonnoirs de progression mesurés par les succès Steam, progression verticale ou horizontale, serveurs éphémères (Temporis, Néo, Leagues), boucles « second boulot » (dailies, lockouts, FOMO), retour des joueurs partis, difficulté et apprentissage d'un combat PA/PM.
> **Jeux mesurés** : Wakfu, Albion Online, Old School RuneScape (OSRS), Project: Gorgon, Temtem, Lost Ark, Throne and Liberty (TL), New World, Brighter Shores ; en contrôle, trois jeux solo premium : Baldur's Gate 3 (BG3), Clair Obscur: Expedition 33 (E33) et Elden Ring.
> **Période** : 2014-2026, l'essentiel des données datant de 2020-2026.
> **Méthode** (relevés du 4 décembre 2026) :
> 1. **Pourcentages mondiaux de succès Steam**, extraits des pages publiques `steamcommunity.com/stats/<appid>/achievements` pour 13 jeux. Ils servent à tracer des entonnoirs de progression.
> 2. **Moyennes mensuelles de joueurs simultanés** sur SteamCharts, pour calculer une « survie » mois par mois.
> 3. **Durées de jeu médianes** de SteamSpy, à titre indicatif.
> 4. **Benchmarks GameAnalytics 2025**.
> 5. **Corpus d'environ 1 000 avis Steam** (anglais et français, 10 jeux, filtres « les plus utiles », « récents » et « tendances »), analysés par mots-clés.
> 6. **Recoupement avec les autres dossiers de l'étude** (01-ankama, 05-tech-ia, 07-youtube).
>
> Reddit et ResetEra sont exclus. Les médias ne servent qu'aux faits.
> **Limite importante** : le quota de recherches web de la session était épuisé au début de ce dossier. Le travail repose donc sur des lectures directes de pages connues (Steam, SteamCharts, SteamSpy, wikis, GameAnalytics, Wikipédia) et sur les dossiers existants. Ce qui n'a pas pu être cherché est listé dans les « Zones d'ombre ».

---

## TL;DR

- **Il n'existe aucune donnée publique J1/J7/J30 pour un MMO PC.** Les seuls benchmarks publics sont mobiles. GameAnalytics (données 2024) donne, toutes catégories confondues : J1 ≈ 17-18 % en médiane et ≈ 27 % pour le top 25 % ; J7 ≈ 3,4-3,9 % en médiane et ≈ 7-8 % pour le top 25 % ; J28 ≈ 1 % en médiane et ≈ 3 % pour le top 25 %. Le **RPG mobile est sous la médiane** (J1 ≈ 15 %, J7 ≈ 2 %, J28 ≈ 0,4 %). **FAIT.**
- **Les succès Steam sont le meilleur proxy disponible, et ils sont parlants.** Seuls **19 %** des possesseurs Steam de Wakfu ont le succès du tutoriel, **11,4 %** celui du choix de nation et **3 %** celui de la quête principale du premier archipel (Wild Estate). Albion : 48,8 % ont fini le tutoriel, 22,1 % ont rejoint une guilde. OSRS : 56,5 % ont fini le tutoriel, 28,7 % ont atteint un niveau total de 100. Pour comparer, **BG3** : 88,9 % sortent du nautiloïde et 24,6 % finissent le jeu ; **E33** : 88 % commencent et 48,4 % battent la Peintresse. **FAIT** (avec biais de mesure, voir la section 1.3).
- **Le premier mur d'un MMO F2P se trouve avant ou juste après le tutoriel, pas au niveau max.** Sur Steam, environ la moitié (ou plus) des possesseurs d'un F2P n'ont pas le succès de fin de tutoriel, contre 10-15 % pour un premium. *(Corrigé à la vérification : ce n'est pas une perte mesurée « dans la première heure ». Pour un F2P, le dénominateur inclut des comptes qui ont ajouté le jeu sans jamais le lancer, donc l'écart réel est plus faible ; aucune durée n'est mesurée.)* Après ce premier mur, la perte prend la forme d'une **érosion régulière** plutôt que d'un seul mur. New World perd environ 20-28 % des joueurs restants à chaque tranche de 10 niveaux : 86,9 % atteignent le niveau 10, 22,6 % le niveau 60. Les chapitres du Codex de TL suivent le même profil : de 70,9 % à 22,8 % en 11 chapitres. **FAIT.**
- **La survie mensuelle des MMO lancés en fanfare est brutale.** On compare ici la moyenne de joueurs simultanés au mois M2 et au mois M1 sur Steam : Brighter Shores **29 %**, New World **38 %**, Temtem **43 %**, TL **54 %**, Lost Ark **64 %**. À 12 mois, il reste 3 % (Brighter Shores), 6 % (New World), 7,6 % (TL) et 24 % (Lost Ark). **FAIT** (calcul sur SteamCharts, revérifié le 2026-12-03). **Attention, ce sont des chiffres Steam seulement** : New World et TL sont aussi sur consoles depuis fin 2024, et New World est en fin de vie (retiré des boutiques le 15/01/2026, arrêt annoncé au 31/01/2027, [Wikipédia](https://en.wikipedia.org/wiki/New_World:_Aeternum)). Les valeurs de 2026 ne mesurent donc pas toute la population.
- **Les serveurs frais ne produisent aucun gain durable.** Wakfu Ogrest (mono-compte, 2023) : la moyenne mensuelle est multipliée par 4,8, mais **retombe au niveau d'avant après environ 6 mois**. Néo (2025) : multipliée par 2,3, **retour à la base après environ 4 mois**. Les serveurs « Fresh Start » de New World (fin 2022) : la moyenne repasse **sous la base précédente** en 4 mois. **FAIT** (la cause précise du pic de New World n'a pas été vérifiée).
- **Les formats éphémères qui fidélisent sont courts, bornés et rapatrient des récompenses.** Les Leagues d'OSRS durent 8 à 10 semaines, offrent un XP ×5 à ×16 et des points cumulés entre ligues, échangeables contre des cosmétiques utilisables dans le jeu principal. Néo durait 3 mois puis fusionnait en conservant les acquis : sa survie M2/M1 est de 87 %, contre 52 % pour Ogrest, serveur permanent. **FAIT + ANALYSE.**
- **Le « second boulot » est le grief n°1 des joueurs investis dans les MMO verticaux.** Dans notre échantillon d'avis Steam, 21 % des avis anglais sur Lost Ark et 13 % de ceux sur TL parlent de dailies, de corvées, de « job » ou de FOMO. Pour Wakfu, OSRS, BG3 et E33, c'est ≈ 0-5 %. Un vétéran francophone de Lost Ark chiffre la contrainte : 20-30 minutes de dailies **par personnage**, sur 6 personnages. **FAIT** (échantillon biaisé vers les avis « utiles », souvent négatifs).
- **Le grief n°1 de Wakfu n'est pas le temps, c'est le farm et l'isolement.** L'avis récent le plus visible résume : un MMO qui « réussit la prouesse d'encourager les gens à jouer seul » ([avis Steam négatif, 463 h](https://steamcommunity.com/profiles/76561198093205318/recommended/215080/)). Wakfu est même loué pour l'**absence de quêtes journalières**. **OPINION MAJORITAIRE** dans le corpus FR.
- **Le WoW Rest System est la meilleure « invention » de respect du temps.** La bêta pénalisait de −50 % d'XP après quelques heures de jeu. Les testeurs ont détesté. La même mécanique, reformulée en bonus de ×2 accumulé hors ligne (plafond environ 7 jours), est devenue appréciée. Les développeurs ont parlé des « mêmes chiffres vus du point de vue opposé ». **FAIT** (warcraft.wiki.gg).
- **Clash Royale a supprimé les minuteurs de coffres en avril 2025.** 2025 a été sa meilleure année de dépenses depuis 2017, et octobre 2025 (78 M$) l'un de ses meilleurs mois depuis la sortie (pas le meilleur). La causalité n'est pas établie. **FAIT + corrélation seulement.**
- **Durée de jeu médiane sur Steam (SteamSpy, indicatif)** : de 1 à 12 h pour les MMO F2P (OSRS 1,2 h, Albion 3,2 h, TL 4 h, Wakfu 5,7 h, Lost Ark 11,9 h), contre 28 à 90 h pour les premium solo (E33 28 h, BG3 85 h, Elden Ring 90 h). **Le prix d'entrée filtre les curieux.** C'est central pour le choix du modèle économique.
- **Notre livrable** : (1) deux entonnoirs cibles étalonnés. Pour une cohorte fondatrice payante : J1 ≥ 65 %, J7 ≥ 45 %, **J30 ≥ 25-30 %**, J90 ≥ 15 %. Pour une cohorte ouverte ou gratuite : J1 35-40 %, J7 15-20 %, J30 7-10 %, J90 4-6 %. **La cible J30 ≥ 25 % du dossier faisabilité ne vaut que pour une cohorte payante.** (2) 10 murs de décrochage, avec leurs contre-mesures. (3) Un « contrat de temps » public pour le joueur qui a 30 min par jour ou 5 h par semaine.

---

## Chronologie et chiffres clés

| Date | Événement / mesure | Chiffre | Statut | Source |
|---|---|---|---|---|
| 2004 (bêta WoW) | La pénalité d'XP « fatigue » (−50 % après quelques heures) est remplacée par le bonus « reposé » (×2) | Plafond de 150 % d'un niveau, 1 niveau plein en environ 160 h hors ligne en auberge | FAIT | [warcraft.wiki.gg/Rest](https://warcraft.wiki.gg/wiki/Rest) |
| 28/03/2017 | FFXIV supprime la limite de 14 jours de son essai gratuit | L'essai couvre ensuite jusqu'à Heavensward, puis Stormblood, puis Shadowbringers (niveau 80 au patch 7.5) | FAIT | [FFXIV wiki](https://ffxiv.consolegameswiki.com/wiki/Free_Trial) |
| Mai 2018 | Albion arrive sur Steam (moyenne SteamCharts du 1er mois) | M1 1 381 ; M2 720 (52 %) ; M4 355 (26 %) | FAIT | [SteamCharts Albion](https://steamcharts.com/app/761890) |
| Avr. 2018 | 1er Temporis de Dofus (mono-compte, environ 3 mois) | « La ville se vide nettement après le 1er mois » (opinion relevée) | FAIT + OPINION | dossier 01-ankama/dofus-2015-2026 |
| Avr. 2019 | Albion passe en F2P | Moyenne Steam ×17,8 (de 330 à 5 880) ; mai 6 985 → déc. 2 591 (37 %) | FAIT | [SteamCharts](https://steamcharts.com/app/761890), [Wikipédia](https://en.wikipedia.org/wiki/Albion_Online) |
| 14/11/2019 | 1re League d'OSRS (Twisted) | Environ 9 semaines ; points cumulables convertis en cosmétiques permanents | FAIT | [OSRS wiki Leagues](https://oldschool.runescape.wiki/w/Leagues) |
| Janv. 2020 | Temtem en accès anticipé | M1 21 967 → M2 9 496 (43 %) → M3 3 640 (17 %) → M6 854 (4 %) | FAIT | [SteamCharts](https://steamcharts.com/app/745920) |
| Oct. 2021 | Lancement de New World (B2P) | M1 410 171 → M2 155 169 (38 %) → M3 83 176 (20 %) → M6 21 039 (5 %) | FAIT | [SteamCharts](https://steamcharts.com/app/1063730) |
| Févr. 2022 | Lancement occidental de Lost Ark (F2P) | M1 699 094 → M2 444 117 (64 %) → M12 170 229 (24 %) | FAIT | [SteamCharts](https://steamcharts.com/app/1599340) |
| Mars 2022 | Temporis Rétro | 94 696 joueurs | FAIT | dossier 01-ankama/dofus-1 |
| Nov. 2022 | Pic de New World (serveurs « Fresh Start », cause non revérifiée) | 25 269 (sept.) → 67 759 (nov.) → 14 960 (mars 2023, **sous la base**) | FAIT (cause ?) | [SteamCharts](https://steamcharts.com/app/1063730) |
| Nov. 2023 | Wakfu : serveur mono-compte Ogrest | Base 173-244 → 1 161 → 610 → 381 → 300 → environ 256 (mai 2024) | FAIT | [SteamCharts](https://steamcharts.com/app/215080) |
| Oct. 2024 | Lancement de TL (F2P) | M1 155 026 → M2 84 039 (54 %) → M3 47 179 (30 %) → M12 11 734 (7,6 %) | FAIT | [SteamCharts](https://steamcharts.com/app/2429640) |
| Nov. 2024 | Brighter Shores en accès anticipé | M1 7 686 → M2 2 243 (29 %) → M3 1 197 (16 %) → M12 233 (3 %) | FAIT | [SteamCharts](https://steamcharts.com/app/2791440) |
| 27/11/2024-22/01/2025 | OSRS League V Raging Echoes | 8 semaines, XP ×5 → ×16, régions débloquées par paliers de tâches | FAIT | [OSRS wiki](https://oldschool.runescape.wiki/w/Raging_Echoes_League) |
| Avr. 2025 | Clash Royale supprime les minuteurs de coffres (remplacés par des « lucky drops ») | Meilleure année de dépenses depuis 2017 ; 78 M$ en oct. 2025 | FAIT (corrélation) | [Wikipédia](https://en.wikipedia.org/wiki/Clash_Royale) |
| Nov. 2025-févr. 2026 | Wakfu : Néo-serveurs | Base 226 → 512 → 445 → 289 → 224 → 196 (avr. 2026) | FAIT | [SteamCharts](https://steamcharts.com/app/215080) |
| Oct. 2025 → 31/01/2027 | New World : fin du nouveau contenu annoncée (oct. 2025), retrait des boutiques le 15/01/2026, arrêt des serveurs prévu le 31/01/2027 | — | FAIT | [Wikipédia](https://en.wikipedia.org/wiki/New_World:_Aeternum) |
| 2026 | OSRS League VI Demonic Pacts (15/04-11/06) | Environ 8 semaines | FAIT | [OSRS wiki](https://oldschool.runescape.wiki/w/Leagues) |
| 2025 (publ.) | Benchmarks mobiles GameAnalytics (données 2024) | Top 25 % : J1 ≈ 27 %, J7 ≈ 7-8 %, J28 ≈ 3 % | FAIT | [GameAnalytics](https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks) |
| Nov. 2026 | État actuel (moyennes Steam) | Lost Ark 5 476 ; Albion 5 940 ; TL 2 125 ; OSRS (Steam seul) 1 190 ; Wakfu 254 ; New World 257 ; Brighter Shores 102 | FAIT | SteamCharts (pages des apps) |

---

## Analyse détaillée

### 1. Benchmarks de rétention : ce que l'on sait vraiment

#### 1.1 Mobile (GameAnalytics, rapport 2025 sur les données 2024)

| Catégorie (médiane) | J1 | J7 | J28 | Durée de session | Sessions/jour |
|---|---|---|---|---|---|
| Toutes catégories, top 25 % | 26,5-27,7 % | ≈ 7-8 % | ≈ 2,6-3,0 % | 8-9 min | ≈ 5,7 |
| Toutes catégories, médiane | ≈ 17-18,5 % | 3,4-3,9 % | ≈ 0,9-1,1 % | 5-6 min | ≈ 4 |
| Role Playing | 14,7-15,4 % | 2,0-2,2 % | 0,39-0,47 % | 4,1-4,8 min | ≈ 4 |
| Strategy | 19,0-20,7 % | 3,2-3,6 % | 0,66-0,77 % | 5,3-5,6 min | ≈ 4,3 |
| Card | 18,2-19,4 % | 6,5-7,1 % | **2,9-3,2 %** | 8,2-8,5 min | ≈ 4,8 |
| Board | 18,0-20,1 % | 5,5-6,2 % | 2,0-2,5 % | 7,2-7,4 min | ≈ 5,1 |
| Multiplayer | **10,9-12,8 %** | 1,5-1,9 % | 0,40-0,55 % | **9,2-9,8 min** | ≈ 2,3 |

Source : [GameAnalytics 2025 Mobile Gaming Benchmarks](https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks). **FAIT.** Les valeurs « top 25 % » globales sont lues sur des graphiques. Le rapport ne donne pas de top 25 % par genre.

**Lecture (ANALYSE)** :
- Ces chiffres incluent une immense traîne de jeux médiocres et d'installations obtenues par publicité. Ils représentent le **plancher** d'un jeu installé par erreur, pas celui d'un jeu choisi.
- Les genres **cartes et plateau**, au tour par tour et en sessions courtes, ont la meilleure rétention à J28 du classement : 3 fois la médiane du RPG. *(Corrigé à la vérification : ces catégories mobiles regroupent surtout des jeux casual — solitaire, mahjong, jeux de société classiques — à public plus âgé ; ce ne sont pas des « jeux tactiques ».)* C'est un indice, pas une preuve, en faveur d'un combat au tour par tour jouable **en sessions de 5 à 10 minutes**.
- Le multijoueur mobile a le pire J1 (≈ 11-13 %) mais les sessions les plus longues. La barrière d'entrée sociale coûte cher au premier jour.
- La règle empirique « 40/20/10 » (J1/J7/J30) circule dans l'industrie mobile comme seuil d'un bon jeu. **Elle n'a pas pu être sourcée dans cette passe** ; c'est un ordre de grandeur, pas une donnée.

#### 1.2 PC et MMO : aucune donnée publique de cohorte

- **FFXIV** : l'essai gratuit est l'outil d'acquisition le plus généreux du genre. Il n'a plus de limite de temps depuis 2017 et couvre jusqu'au niveau 80 et Shadowbringers depuis le patch 7.5. Il ferme en revanche les **leviers sociaux et économiques** : pas de /shout ni de /tell, pas de création de groupe, pas de compagnie libre, gil plafonnés à 300 000, pas d'hôtel des ventes ([FFXIV wiki](https://ffxiv.consolegameswiki.com/wiki/Free_Trial)). **Aucun taux de conversion ni aucune rétention n'est publié.** **FAIT.**
- **OSRS** : Jagex ne publie pas de cohortes. Son record de 241 016 joueurs simultanés en août 2025 vient du dossier 05-tech-ia. Sur Steam, seule une minorité joue (environ 1 200 de moyenne), ce qui rend les données Steam peu représentatives de l'ensemble.
- **Conclusion** : la cible J30 du dossier faisabilité ne peut pas être étalonnée sur une donnée MMO publique. Elle l'est ici **par triangulation** : benchmarks mobiles, entonnoirs de succès Steam et survie mensuelle des joueurs simultanés (voir la section 7).

#### 1.3 Biais des proxys utilisés (à lire avant les tableaux)

1. **Succès Steam.** Le dénominateur est l'ensemble des comptes Steam qui possèdent le jeu. Pour un F2P, cela inclut ceux qui l'ont ajouté sans jamais le lancer, ce qui **sous-estime** l'entonnoir réel. De plus :
   - les succès ajoutés tard (Temtem, Project: Gorgon probablement) comptent comme « non obtenus » chez les joueurs déjà partis ;
   - les joueurs qui passent par un lanceur tiers (Ankama Launcher, Jagex Launcher, mobile pour Albion) peuvent ne pas déclencher les succès. Un avis Wakfu de 2017 signale des trophées Steam « qui ne se débloquent pas » ([avis Steam, 470,7 h](https://steamcommunity.com/profiles/76561198118853159/recommended/215080/)).
   - **Les chiffres de Wakfu sont donc des planchers.**
2. **Moyennes mensuelles de joueurs simultanés (SteamCharts).** Ce n'est pas une rétention de cohorte : elle mélange les nouveaux joueurs, les joueurs restants et les joueurs revenus, et elle est pondérée par le temps de jeu. Elle sert de proxy « d'heures-joueur restantes ».
3. **SteamSpy.** Ses estimations sont **peu fiables depuis 2018**. Certains propriétaires sont manifestement faux : « 0-20 000 » pour TL, « 50-100 M » pour New World. Seules les médianes de temps de jeu sont reprises ici, à titre indicatif.
4. **Corpus d'avis.** Les filtres « les plus utiles » et « tendances » surreprésentent les avis longs et négatifs des vétérans. Les pourcentages de thèmes mesurent **la saillance d'un grief chez les joueurs investis**, pas sa fréquence dans toute la base.

---

### 2. Entonnoirs de progression mesurés (succès Steam)

#### 2.1 Les MMO

**Wakfu** ([succès Steam](https://steamcommunity.com/stats/215080/achievements/)) : 34 succès seulement, tous anciens, aucun pour les paliers de niveau.

| Étape | % des possesseurs | Conservé par rapport à l'étape précédente |
|---|---|---|
| Incarnate : finir le tutoriel, arriver à Astrub | 19,0 % | — |
| Citizen : quête d'Astrub et choix de nation | 11,4 % | 60 % |
| Quête principale de Wild Estate (1er archipel) | 3,0 % | **26 %** |
| Quête principale de Frigost | 2,1 % | 70 % |
| Quête principale de Bilbiza / Wabbit / Ohwymi | 2,0 / 1,7 / 1,7 % | ≈ 85-95 % |
| Tous les succès du donjon Mecha (le plus réussi) | 1,4 % | — |
| Récolte à 100 dans tous les métiers | 0,4 % | — |
| Métiers d'artisanat au niveau 100 | 0,2 % | — |

**Lecture (ANALYSE)** :
- Deux murs ressortent. Le premier est l'**entrée dans le jeu** : 81 % des possesseurs Steam n'ont pas le succès du tutoriel, même en tenant compte du biais de lanceur.
- Le second, le plus net, est la **sortie de la zone guidée** : seuls 26 % des citoyens finissent la première quête d'archipel.
- Au-delà, la courbe est plate. **Ceux qui passent le cap de la première vraie zone restent.** Il faut donc concentrer l'effort sur les 3 à 10 premières heures, pas sur l'endgame.

**Albion Online** ([succès Steam](https://steamcommunity.com/stats/761890/achievements/)) :

| Étape | % |
|---|---|
| Réparer le navire de Tia (début du tutoriel) | 56,5 % |
| Tutoriel terminé | 48,8 % |
| 1 000 points de Renommée de combat | 46,0 % |
| Vendre à l'hôtel des ventes | 34,0 % |
| Donjon solo T3 | 32,7 % |
| Ajouter un ami | 25,8 % |
| Rejoindre une guilde | 22,1 % |
| « One Year of Service » (ancienneté du compte : 1 an) | 14,9 % |
| Entrer en zone noire | 11,7 % |
| Premier kill ou assist en PvP | 7,9 % |
| Île personnelle | 7,2 % |
| Entrer dans une Hellgate | 5,9 % |
| Réputation maximale | 5,2 % |

**Lecture** : le social (ami 25,8 %, guilde 22,1 %) arrive **avant** le cœur de la promesse d'Albion (zone noire 11,7 %, PvP 7,9 %). Pour beaucoup, la promesse n'est jamais atteinte. **ANALYSE.**

**Old School RuneScape (Steam)** ([succès](https://steamcommunity.com/stats/1343370/achievements/)) : tutoriel 56,5 % → téléportation maison 33,8 % → quête Cook's Assistant 29,5 % → niveau total 100 : 28,7 % → combat 20 : 24,6 % → Demon Slayer 17,0 % → Dragon Slayer 14,1 %. Avoir **voté ou consulté un sondage** : 17,2 %, signe que le joueur engagé participe à la gouvernance.

**New World** (B2P, [succès](https://steamcommunity.com/stats/1063730/achievements/)) :

| Niveau | % | Conservé par rapport au palier précédent |
|---|---|---|
| 10 | 86,9 % | — |
| 20 | 70,2 % | 81 % |
| 30 | 53,5 % | 76 % |
| 40 | 40,6 % | 76 % |
| 50 | 31,5 % | 78 % |
| 60 (ancien niveau max) | 22,6 % | 72 % |
| 80 h jouées | 34,1 % | — |
| 160 h jouées | 19,9 % | — |
| 320 h jouées | 10,0 % | — |
| 1re expédition (Starstone) | 30,8 % | — |
| Expédition Garden of Genesis (endgame) | 12,0 % | — |

**Lecture** : il n'y a **pas de mur unique** mais une **érosion constante** d'environ 22-24 % par tranche de 10 niveaux. C'est la signature d'une boucle de leveling jugée monotone. Un quart des acheteurs atteignent le niveau max. **ANALYSE.**

**Throne and Liberty** ([succès](https://steamcommunity.com/stats/2429640/achievements/)) : chapitres du Codex (fil narratif) 70,9 → 57,0 → 49,4 → 42,7 → 38,5 → 35,8 → 32,4 → 29,7 → 26,9 → 24,7 → 22,8 %. Premier boss mondial (Morokai) : 15,5 %. Même profil d'érosion, environ −10 % relatif par chapitre.

**Lost Ark** ([succès](https://steamcommunity.com/stats/1599340/achievements/)) :
- classe avancée 86,3 % → 1er Ark 61,2 % → Vrad battu 49,8 % → niveau d'objet 302 : 51,4 % → niveau d'objet 1300 : 28,8 % → 100 ventes : 21,4 %.
- Des boosts payants ou gratuits (Express, Power Pass) court-circuitent une partie du leveling, ce qui gonfle les premières étapes. **Cause non vérifiée dans cette passe.**

**Project: Gorgon** ([succès](https://steamcommunity.com/stats/342940/achievements/)) : compétence de combat au niveau 25 : 4,9 % ; niveau 50 : 3,1 % ; niveau 75 : 1,6 % ; niveau 100 : 0,9 %. Les succès ont probablement été ajoutés tard (non vérifié). Un joueur de 972 h affirme que l'« overwhelming majority » des joueurs n'atteint pas le niveau 30 ([avis Steam, 2026](https://steamcommunity.com/id/stabbystabbymeow/recommended/342940/)). **FAIT (chiffres) + OPINION.**

**Temtem** (premium, [succès](https://steamcommunity.com/stats/745920/achievements/)) : quête principale finie par **6,5 %** des possesseurs. Le succès le plus obtenu (« Gear Up! ») ne plafonne qu'à 34,5 %, ce qui suggère des succès ajoutés à la 1.0 (2022). Ce chiffre est donc **à manier avec prudence**.

**Brighter Shores** : aucune statistique publique de succès (« No stats are available »).

#### 2.2 Le groupe de contrôle : premium solo

| Jeu | 1re étape | Milieu de jeu | Fin du jeu | Mode difficile |
|---|---|---|---|---|
| BG3 ([succès](https://steamcommunity.com/stats/1086940/achievements/)) | Sortir du nautiloïde : 88,9 % | Quitter l'acte I : 50,0 % ; l'acte II : 39,5 % | Détruire l'Absolu : 24,6 % | Tacticien fini : 6,4 % ; Honneur : 3,3 % |
| E33 ([succès](https://steamcommunity.com/stats/1903340/achievements/)) | « Embark » : 88,0 % ; 1er Break : 84,3 % | Niveau 33 : 54,8 % ; Peintresse vaincue : 48,4 % | Simon (boss optionnel) : 16,0 % ; niveau 99 : 13,0 % | Boss sans dégât : 51,3 % |
| Elden Ring ([succès](https://steamcommunity.com/stats/1245620/achievements/)) | Table Ronde : 74,8 % ; Margit : 70,8 % | Radahn : 53,2 % ; Morgott : 49,5 % | Fin « Elden Lord » : 23,9 % ; « Age of Stars » : 28,2 % | Malenia : 36,4 % |

**Lecture (ANALYSE)** :
- Un jeu payant et désiré garde **85-90 % des joueurs** après la première heure et **≈ 50 % à mi-parcours**. Un MMO F2P en perd la moitié **avant la fin du tutoriel**.
- **Le prix d'entrée et le désir préalable** (wishlist, bouche-à-oreille) valent plus que n'importe quelle optimisation de l'onboarding.
- Dans BG3, environ 74 % de ceux qui finissent le font **sans** le mode Tacticien. La difficulté élevée est un **choix** de minorité, pas un passage obligé.

#### 2.3 Durée de jeu médiane (SteamSpy, indicatif)

| Jeu | Modèle | Médiane totale | Moyenne totale |
|---|---|---|---|
| OSRS (Steam) | F2P + abonnement | 1,2 h | 158 h |
| Albion | F2P + premium | 3,2 h | 119 h |
| TL | F2P | 4,0 h | 93 h |
| Wakfu | F2P + abonnement | 5,7 h | 107 h |
| Lost Ark | F2P | 11,9 h | 137 h |
| Temtem | Premium 45 $ | 14,2 h | 34 h |
| E33 | Premium 50 $ | 27,8 h | 36 h |
| New World | B2P | 64 h | 177 h |
| BG3 | Premium 60 $ | 85 h | 157 h |
| Elden Ring | Premium 60 $ | 90 h | 136 h |

Source : pages SteamSpy (ex. [Wakfu](https://steamspy.com/app/215080)). **Indicatif.**

**Lecture** : dans les F2P, l'écart énorme entre médiane et moyenne (de 1 à 12 h contre 90 à 160 h) traduit une distribution « baleines du temps ». La moitié des joueurs partent en moins d'une journée de jeu cumulée, un noyau joue des centaines d'heures. **Le jeu doit être conçu pour convertir la médiane, pas seulement pour nourrir le noyau.** **ANALYSE.**

---

### 3. Survie mensuelle après un lancement (SteamCharts)

Ratio de la moyenne mensuelle de joueurs simultanés au mois Mx sur celle du mois M1 :

| Jeu (lancement) | M1 (moy.) | M2 | M3 | M4 | M6 | M12 | Nov. 2026 |
|---|---|---|---|---|---|---|---|
| Brighter Shores (nov. 2024, EA, F2P) | 7 686 | 29 % | 16 % | 10 % | 6 % | 3 % | 1,3 % |
| New World (oct. 2021, B2P) | 410 171 | 38 % | 20 % | 16 % | 5 % | 6 % | 0,06 % (fin de vie annoncée, + joueurs console non comptés) |
| Temtem (janv. 2020, EA, premium) | 21 967 | 43 % | 17 % | 9 % | 4 % | — | 0,4 % |
| Albion sur Steam (mai 2018) | 1 381 | 52 % | 39 % | 26 % | 17 % | 426 % (passage F2P en avril 2019) | ×4,3 (F2P + croissance) |
| TL (oct. 2024, F2P) | 155 026 | 54 % | 30 % | 18 % | 17 % | 7,6 % | 1,4 % |
| Lost Ark (févr. 2022, F2P) | 699 094 | 64 % | 51 % | 70 % (MAJ) | 31 % | 24 % | 0,8 % |
| Wakfu Ogrest (nov. 2023, serveur) | 1 161 | 53 % | 33 % | 26 % | 26 % (M7 : 22 %, ≈ base) | — | — |
| Wakfu Néo (nov. 2025, 3 mois) | 512 | 87 % | 56 % | 44 % (≈ base) | 38 % | — | — |

Sources : SteamCharts ([BS](https://steamcharts.com/app/2791440), [NW](https://steamcharts.com/app/1063730), [Temtem](https://steamcharts.com/app/745920), [Albion](https://steamcharts.com/app/761890), [TL](https://steamcharts.com/app/2429640), [LA](https://steamcharts.com/app/1599340), [Wakfu](https://steamcharts.com/app/215080)). **FAIT (calcul).**

**Lecture (ANALYSE)** :
- **M1 → M2 est le mois décisif.** Les jeux à 29-43 % (Brighter Shores, New World, Temtem) ont tous plongé ensuite. Ceux à 54-64 % (TL, Lost Ark) ont tenu plus longtemps, mais ont **quand même** fini à moins de 2 %.
- **Aucun des grands MMO lancés depuis 2020 n'a stabilisé un plateau** au-dessus de 5 % de son M1 sur Steam.
- Le seul cas de **croissance longue** est **Albion**. Sur Steam, il est parti petit (1 381), est passé en F2P en avril 2019 (×17,8 sur un mois), a ajouté le mobile (iOS/Android, juin 2021), ouvert des serveurs régionaux (Asie en mars 2023, Europe le 29/04/2024) puis la Xbox (21/04/2026) ([Wikipédia](https://en.wikipedia.org/wiki/Albion_Online)). Il tient environ 6 000 à 9 000 de moyenne Steam en 2025-2026. *(Nuance ajoutée à la vérification : Albion est sorti en juillet 2017 sur son propre lanceur ; le « M1 » Steam de mai 2018 n'est pas son lancement, et Steam n'est qu'une partie de sa population.)* **Démarrer petit et grossir** bat **démarrer fort et fondre** : c'est une **hypothèse** appuyée sur un seul cas, pas une loi.
- Les relances de contenu font des **bosses de +10 à +46 %** (Lost Ark avril 2024 +46 %, Albion janvier 2026 +27 %, TL juillet 2026 +37 %, Wakfu novembre 2026 +9 %). Seuls un **changement de modèle** (Albion F2P) ou un **serveur frais** produisent des ×2 à ×18, et ils sont temporaires.

---

### 4. Progression verticale ou horizontale, niveau max, rerolls, saisons

#### 4.1 Verticale (niveaux 1-200, équipement périmé, amélioration aléatoire)

- **Lost Ark et TL** sont les cas d'école. Les griefs ne visent pas la difficulté mais la **combinaison** « RNG d'amélioration + dailies + roster de personnages + P2W ».
  - Exemple TL : un vétéran calcule environ 1,2 % de chance d'obtenir le noyau d'équipement voulu à raison de 2 runs par jour, soit « a month and a half of perfect daily attendance » sans système de pitié ([avis Steam, 600 h, 2026](https://steamcommunity.com/id/Vidockq/recommended/2429640/)). **OPINION** d'un vétéran, avec un calcul personnel non vérifié ; le grief « RNG sans pitié » est récurrent dans le corpus TL, mais le chiffre de 1,2 % n'engage que cet avis. *(Corrigé à la vérification : précédemment étiqueté « opinion majoritaire ».)*
  - Exemple Lost Ark : une « dead zone » entre le premier palier d'équipement et le milieu du T3, où il n'y a que des bots ([avis, 2 003 h, 2022](https://steamcommunity.com/profiles/76561199148316490/recommended/1599340/)).
- **Wakfu** : son vertical vient des niveaux et du farm de donjons, pas de quotas journaliers. Les avis FR critiquent « le farm », les métiers « ennuyants » et la tranche de niveaux 100-140, décrite comme « la pire du jeu » ([avis, 1 260 h, 2016](https://steamcommunity.com/id/ankatsou/recommended/215080/)) ; un autre avis (2022) juge que l'expérience sous le niveau 100 a été délaissée ([avis](https://steamcommunity.com/profiles/76561198074410742/recommended/215080/)). Le jeu est en revanche **loué** pour récompenser l'effort par des défis plutôt que par des quêtes journalières ([avis, 2026](https://steamcommunity.com/profiles/76561198067535967/recommended/215080/)).

#### 4.2 Horizontale

- **OSRS** : compétences, quêtes et succès régionaux (Achievement Diaries), sans tapis roulant d'équipement imposé. Le joueur choisit ses projets, et le jeu se joue « en second écran » ([avis, 82 h](https://steamcommunity.com/id/axelmorfin/recommended/1343370/)).
  - Le revers est la monotonie du grind. Un joueur écrit que le jeu « doesn't respect your time. It hates your time » ([avis, 260 h, 2026](https://steamcommunity.com/id/DankMeHard/recommended/1343370/)). **OPINION MINORITAIRE** dans le corpus OSRS, mais récurrente.
- **GW2** (dossier 02-succes/mmo-succes-renaissances) : maîtrises et montures à l'échelle du compte, l'équipement s'obtient « une fois pour toujours ». La base fidèle est d'âge mûr.
- **Brighter Shores** est le **contre-exemple** : de l'horizontal (compétences jusqu'à 500) **sans projets ni social**.
  - Les joueurs réclament des jeux de grind « with projects to work on… with agency » ([avis, 2025](https://steamcommunity.com/id/LThesaurus/recommended/2791440/)).
  - Ils le décrivent comme « more of an idle progression game than a true MMO » ([avis, 652 h, 2025](https://steamcommunity.com/id/McBL1TZ/recommended/2791440/)) et « super unsocial » ([avis, 2025](https://steamcommunity.com/id/warvad/recommended/2791440/)).
  - **L'horizontal ne retient que s'il est relié à des objectifs choisis et à d'autres joueurs.**

#### 4.3 Reroll et classes

- Wakfu a offert une **redistribution des sorts au niveau 30** pour les joueurs qui avaient « monté des sorts qui ne leur vont pas » ([avis, 2016](https://steamcommunity.com/profiles/76561197987196367/recommended/215080/)).
- Les changements de classe payants en boutique sont mal vus quand ils suivent des refontes ([avis, 620 h, 2016](https://steamcommunity.com/id/maniro/recommended/215080/)). **OPINION.**
- Le « reroll de classes aimé » cité dans le brief n'a pas pu être re-sourcé ici (voir les zones d'ombre).
- **ANALYSE** : le joueur de 40 ans à 5 h par semaine **ne rerollera pas** si cela coûte 100 h. Le changement de classe ou de build doit être **gratuit, réversible et instantané** (modèle « armurerie »). La diversité doit passer par des **personnages d'équipe à l'échelle du compte**, pas par des alts à remonter.

#### 4.4 Saisons et serveurs éphémères : pourquoi ils explosent, puis fondent

| Format | Durée | Règles | Ce qui est conservé | Effet mesuré |
|---|---|---|---|---|
| OSRS Leagues (6 éditions, 2019-2026) | 8-10 semaines | XP ×5 → ×16, reliques, régions débloquées par tâches | Points cumulés entre ligues → cosmétiques **utilisables dans le jeu principal** ; trophées ; familiers d'une ligue à l'autre | Popularité affirmée par le dossier 02, chiffres de participation non publiés ([wiki](https://oldschool.runescape.wiki/w/Leagues)) |
| Dofus Temporis (2018+) | Environ 2-3 mois | Mono-compte, mécaniques inédites | Récompenses cosmétiques | 80 000 préinscrits (V) ; « la ville se vide après le 1er mois » (opinion) |
| Wakfu Néo (2025-2026) | 3 mois puis fusion | XP ≈ ×5, butin +50 %, Néo-raid | **Tout** (fusion avec l'éternel) | M2/M1 87 %, retour à la base vers M4 |
| Wakfu Ogrest (2023, permanent) | Illimité | Mono-compte, téléphone obligatoire | Tout | M2/M1 53 %, retour à la base vers M6-M7 |
| New World Fresh Start (fin 2022) | Permanent | Serveurs neufs | — | Sous la base précédente en 4 mois (cause du pic non vérifiée) |

**Pourquoi ils explosent** :
- l'**égalité de départ** ;
- la **redécouverte en groupe** : au 1er mois de Néo, on trouvait « instantanément » des groupes devant presque chaque donjon ([fil Steam](https://steamcommunity.com/app/215080/discussions/1/571549822592564984/)) ;
- la **course** ;
- l'**accélération** (XP ×5) qui rend le contenu ancien enfin respirable.

**Pourquoi ils fondent** :
1. L'accélération **consomme** le contenu en quelques semaines.
2. La densité sociale baisse sous le seuil où un groupe se forme en moins de 5 minutes. Le même joueur décrit le 3e mois de Néo comme « quite a ghost town » ([fil Steam](https://steamcommunity.com/app/215080/discussions/1/571549822592564984/)).
3. Aucune **date de fin** visible n'oblige à finir. L'exception est Néo, qui a la meilleure survie M2.
4. Le serveur frais ne change pas la **boucle** qui avait fait partir les joueurs.

**Ce qui retient après le 1er mois (ANALYSE étayée)** :
- (a) une **fin annoncée** (8-12 semaines) ;
- (b) des **objectifs de saison** (tâches à points, façon Leagues) plutôt que du simple XP ;
- (c) des **récompenses rapatriées** dans le monde permanent ;
- (d) des **règles nouvelles** à chaque saison, pour éviter le « même jeu en plus rapide » ;
- (e) des serveurs **fusionnés ou fermés** dès que la densité baisse.

#### 4.5 Rattrapage, bonus de repos, quêtes non quotidiennes

- **Le système de repos de WoW** : chaque « bulle » vaut 10 % d'un niveau et s'accumule en 16 h en auberge (64 h ailleurs). Le plafond est de 150 % d'un niveau, et l'XP de monstres est doublée tant qu'il reste du repos. Le joueur qui revient après une semaine **rattrape**, celui qui joue tous les jours n'est pas puni. La bêta prévoyait une pénalité de −50 % après quelques heures, retirée parce que les testeurs la détestaient. Les développeurs y voient « the same numbers seen from the opposite point of view » ([warcraft.wiki.gg](https://warcraft.wiki.gg/wiki/Rest)). **FAIT.** **La présentation compte autant que le chiffre.**
- **Clash Royale** a supprimé les minuteurs de coffres en avril 2025 au profit de « lucky drops ». L'année 2025 a été sa meilleure en dépenses depuis 2017 ([Wikipédia](https://en.wikipedia.org/wiki/Clash_Royale)). **FAIT** ; **la causalité n'est pas établie.** Le signal est que la friction temporelle artificielle n'est pas indispensable au revenu.
- **Quêtes non quotidiennes** : Wakfu est apprécié pour cela. Lost Ark au contraire est **un jeu de « journalier et hebdomadaire »** de l'aveu même d'un joueur qui le recommande ([avis, 2 337 h](https://steamcommunity.com/profiles/76561198200180430/recommended/1599340/)).

---

### 5. Le « second boulot » : comparatif des mécaniques de rétention forcée

#### 5.1 Mesure dans le corpus d'avis Steam (environ 1 000 avis)

| Jeu (langue, n) | Thème « temps/dailies/job/FOMO » | Thème « grind/farm » | Thème « onboarding » | Thème « P2W » | Thème « multi-compte/alts » |
|---|---|---|---|---|---|
| Lost Ark (EN, 47) | **21 %** | 23 % | 12 % | 27 % | 14 % |
| TL (EN, 46) | **13 %** | 23 % | 17 % | 26 % | 0 % |
| Albion (EN, 54) | 5 % | **35 %** | 18 % | 9 % | 0 % |
| Brighter Shores (EN, 50) | 6 % | **32 %** | 4 % | 0 % | 0 % |
| Project: Gorgon (EN, 44) | 0 % | 20 % | **22 %** | 0 % | 2 % |
| Wakfu (FR, 97) | 1 % | 13 % | 3 % | 5 % | 9 % |
| Wakfu (EN, 31) | 3 % | 22 % | 16 % | 9 % | 0 % |
| OSRS (EN, 57) | 5 % | 12 % | 1 % | 0 % | 0 % |
| BG3 (EN, 56) / E33 (EN, 56) | 1 % / 0 % | 1 % / 7 % | 3 % / 1 % | 0 % | 0 % |

Méthode : expressions régulières sur le texte intégral des avis. Les pourcentages mesurent la saillance du thème, pas sa fréquence absolue ; les mots-clés français sont plus bruités. **FAIT (mesure), ANALYSE (portée).**

#### 5.2 Ce que disent les vétérans

- **Lost Ark** :
  - en faire « basically… your second job », à 40-50 h par semaine pour suivre le contenu ([avis, 2 668 h, 2024](https://steamcommunity.com/profiles/76561198055284818/recommended/1599340/)) ;
  - « will literally have to become your part-time job » ([avis, 5 569 h, 2023](https://steamcommunity.com/id/Yakouzei/recommended/1599340/)) ;
  - « not intended for your average Joe who holds a 9-5 day job » ([avis, 1 628 h, 2023](https://steamcommunity.com/profiles/76561198078788970/recommended/1599340/)) ;
  - en français : environ « 20 - 30 minutes par personnages », sur 6 personnages pour farmer l'or ([avis, 4 508 h, 2023](https://steamcommunity.com/profiles/76561198869909480/recommended/1599340/)) ;
  - en 2026 encore : « the constant FOMO » ([avis, 7 690 h](https://steamcommunity.com/id/PeppermintNipples/recommended/1599340/)).
- **Throne and Liberty** :
  - « Every update just adds more stuff to your daily list » ([avis, 415 h, 2025](https://steamcommunity.com/id/greatballsoffire/recommended/2429640/)) ;
  - la purification décrite comme une checklist quotidienne, « a second chore » ([avis, 600 h, 2026](https://steamcommunity.com/id/Vidockq/recommended/2429640/)) ;
  - un avis de mars 2025 titre « Ruined by Lockouts and P2W » ([avis, 52 h](https://steamcommunity.com/profiles/76561199511781924/recommended/2429640/)) ;
  - un vétéran de 1 491 h résume : « I LOVE THE GAME - I HATE THE SYSTEM » ([avis, 2026](https://steamcommunity.com/profiles/76561198063689128/recommended/2429640/)).
- **Albion** : « Grinding for premium as a solo player legit feels like a second job » ([avis, 612 h, 2026](https://steamcommunity.com/profiles/76561199236450622/recommended/761890/)), et le sentiment que le temps des joueurs n'est pas respecté ([avis, 25 h, 2026](https://steamcommunity.com/id/Ronrogu/recommended/761890/)).
- **YouTube** (dossier 07-youtube/mmo-declin-et-flops, environ 800 commentaires) : le thème n°1, « très fort, transversal », est que les MMO sont devenus un second travail. Le commentaire n°1 sous une vidéo TL le dit (206 likes). Une guilde dont « 80 % » des membres ont fait une pause au tier 2 ne serait jamais revenue (45 likes). Le FOMO est qualifié de « machines à FOMO » (234 likes). **OPINION MAJORITAIRE.**

#### 5.3 Effet des mécaniques (synthèse)

| Mécanique | Effet observé | Preuve |
|---|---|---|
| Dailies multipliées par personnage (roster) | Le temps de connexion **exigé** est multiplié par N ; burn-out des vétérans | Avis Lost Ark ci-dessus ; survie M12 de 24 % puis effondrement |
| Lockouts quotidiens et RNG sans pitié | Le temps nécessaire pour un objectif se compte en mois d'assiduité parfaite | Avis TL (1,2 % par run) |
| Accumulation d'activités à chaque MAJ | La checklist grossit, chaque MAJ devient une corvée | Avis TL (415 h) |
| Minuteurs de coffres | Supprimés par Clash Royale sans perte de revenu apparente | Wikipédia CR |
| Bonus de repos (accumulation hors ligne) | Reformulation positive d'une même contrainte, adoptée | warcraft.wiki.gg |
| Absence de dailies, défis à la place | Point positif cité spontanément | Avis Wakfu FR |
| Événements à durée limitée (FOMO) | Fatigue explicite, pression d'achat | YouTube (234 likes), avis LA 2026 |

---

### 6. Le retour des joueurs partis

**Ce qui fait revenir (FAIT + ANALYSE)** :
1. **Un changement de modèle ou d'accès.** Albion en F2P : ×17,8 en un mois. C'est le plus gros levier mesuré.
2. **Un serveur frais.** Ogrest ×4,8, Néo ×2,3, Temporis (80 000-95 000 inscrits), New World fin 2022 ×2,7.
3. **Une grosse MAJ de contenu**, pour +10 à +46 % temporaires.
4. **La nostalgie et le cycle naturel.** Un joueur d'OSRS de 877 h décrit le cycle : arrêter « for a year or two, only to come back and repeat » ([avis, 2026](https://steamcommunity.com/id/j4gi/recommended/1343370/)). Un joueur de Brighter Shores y revient « every few months just to grind cooking » ([avis, 88 h, 2026](https://steamcommunity.com/profiles/76561198081266624/recommended/2791440/)).
5. **Les proches.** Un avis Wakfu se souvient de soirées à jouer avec son père ([avis, 183 h, 2026](https://steamcommunity.com/profiles/76561199080164528/recommended/215080/)). Le dossier 04-tendances note que 77 % des parents joueurs jouent en ligne avec leurs enfants.

**Ce qui fait repartir aussitôt (le « mur du retour »)** :
- **L'économie ou la méta a changé.** Un joueur de Wakfu revient après un an et décrit « le désastre de l'économie » ([avis, 2 412 h, 2017](https://steamcommunity.com/id/schwep/recommended/215080/)).
- **Le fossé d'équipement.** Un joueur revenu sur TL pour l'extension Nix y trouve des systèmes qui « ruinent financièrement » les builds ([avis, 2026](https://steamcommunity.com/id/Vidockq/recommended/2429640/)).
- **La rupture de service.** Des joueurs francophones de Lost Ark de retour découvrent que le français aurait été supprimé ([avis, 2026](https://steamcommunity.com/profiles/76561198045165031/recommended/1599340/)). **OPINION** : la suppression elle-même n'a pas été vérifiée.

**Temps moyen d'absence** : **aucune donnée publique trouvée** (voir les zones d'ombre). Indice indirect : WoW calibre son plafond de repos sur environ 7 jours hors ligne, et les Leagues d'OSRS reviennent tous les 12 à 24 mois environ. **Hypothèse de conception** : un MMO doit prévoir **trois rythmes de retour** : hebdomadaire (repos), saisonnier (2-3 mois) et annuel (extension ou League).

---

### 7. Flow, difficulté, apprentissage du combat PA/PM

- **Une difficulté contournable par le build et l'aide** (Elden Ring) : 70,8 % battent Margit, le premier mur de difficulté, et 49,5 % Morgott ([succès](https://steamcommunity.com/stats/1245620/achievements/)). Les invocations, le farm et les builds permettent de « s'adapter » sans menu de difficulté. **FAIT + ANALYSE.**
- **Les modes de difficulté** (BG3) : environ 74 % des finisseurs n'ont pas joué en Tacticien. Le mode Honneur, une seule sauvegarde, est fini par 3,3 % des possesseurs. Il faut **les deux** : un mode par défaut accessible et une option « mort permanente » prestigieuse. **FAIT.**
- **Maîtrise ludique** (E33) : 51,3 % battent un boss « sans dégât » et 84,3 % réussissent un Break. Les mécaniques d'esquive et de parade, faciles à lire, sont adoptées massivement. **FAIT.**
- **L'apprentissage d'un combat PA/PM** :
  - les avis Wakfu les plus courts montrent le mur de compréhension. Un joueur parti à 1,2 h trouve les combats « très longs » mais stratégiques, à condition de savoir « ce qui se passe » ([avis, 2024](https://steamcommunity.com/id/storm4mt/recommended/215080/)) ;
  - un autre, parti à 1,1 h, accuse l'interface et des cartes de combat buggées juste après le tutoriel ([avis, 2026](https://steamcommunity.com/profiles/76561198266755224/recommended/215080/)) ;
  - à l'inverse, un joueur juge le jeu « simple à prendre en main », la profondeur venant ensuite ([avis, 2026](https://steamcommunity.com/profiles/76561198067535967/recommended/215080/)).
  - **OPINIONS partagées.**
- **ANALYSE pour un combat tactique** :
  1. La durée d'un combat est **la** variable de rétention pour le public à 30 min par jour. Les genres mobiles les plus rétentifs à J28 (cartes et plateau, J28 ≈ 2-3 %, jeux surtout casual) tournent en **sessions de 7 à 8 minutes**.
  2. L'apprentissage doit enseigner **une notion par combat** : déplacement (PM), puis action (PA), puis ligne de vue, puis placement et poussée, puis synergies.
  3. Une **prévisualisation exhaustive** (dégâts, portée, résultat d'une poussée) et une **annulation du dernier mouvement**, comme Into the Breach (dossier 02-succes/tactiques), suppriment la frustration de « ne pas comprendre ce qui se passe ».

---

### 8. Tableau des piliers (vu sous l'angle rétention)

Notes /10 sur les piliers qui pèsent le plus sur la rétention.

| Jeu | Onboarding & accessibilité | Progression, endgame & rétention | Social & guildes | Économie & monétisation | Gestion live & communication | Tire vers le HAUT | Tire vers le BAS |
|---|---|---|---|---|---|---|---|
| Wakfu | 3 | 4 | 4 | 5 | 4 | Pas de dailies, défis tactiques, liberté | 81 % perdus avant ou pendant le tuto, mur de la 1re île, farm, isolement, zones réservées aux abonnés |
| Albion | 4 | 7 | 7 | 6 | 7 | Économie joueur, croissance longue, F2P et mobile | Barrière brutale pour les solos, premium « second job » |
| OSRS | 5 | 9 | 8 | 7 | 9 | Horizontal, Leagues, sondages, retour cyclique | Grind répétitif |
| Lost Ark | 6 | 4 | 5 | 3 | 4 | Combat, raids | Dailies × roster, honing RNG, gatekeeping |
| TL | 6 | 3 | 5 | 2 | 3 | DA, combat initial | Checklist croissante, lockouts, RNG sans pitié, P2W |
| New World | 7 | 3 | 5 | 6 | 3 | Premières heures (87 % atteignent le niveau 10) | Érosion constante par tranche de niveaux, endgame mince |
| Brighter Shores | 6 | 2 | 1 | 6 | 3 | Prestige du créateur, accessibilité | Pas de projets, pas de social, grind « idle » |
| BG3 (contrôle) | 9 | 8 | — | 9 | 9 | Désir préalable, modes de difficulté | — |

Les notes sont des **ANALYSES** fondées sur les données ci-dessus et les dossiers 01 à 07.

---

## Patterns transversaux

1. **Le premier mur est le plus meurtrier, et il est tôt.** Pour un F2P, 50-80 % des possesseurs Steam n'ont pas le succès de fin de tutoriel (plancher biaisé : comptes jamais lancés inclus). Pour un premium, 10-15 %. Le second mur arrive à la **sortie de la zone guidée** (Wakfu : 26 % de passage). Ensuite vient une érosion d'environ 20-25 % par palier, que la **variété** et le **social** freinent.
2. **Le mois 1 → mois 2 prédit tout.** Sous 45 % (moyenne de joueurs simultanés), aucun cas observé ne s'est stabilisé. Au-dessus de 50 %, le jeu a 6 à 12 mois de répit, pas plus.
3. **La densité sociale est un seuil, pas une courbe.** Les serveurs frais, les ligues et les lancements meurent quand on ne trouve plus de groupe en moins de 5 minutes (le « ghost town » de Néo au mois 3). Albion montre que le social (amis, guilde) arrive avant le cœur du jeu.
4. **L'obligation de présence tue les vétérans. Le grind sans projet tue les nouveaux.** Lost Ark et TL perdent leurs meilleurs joueurs par la corvée. Brighter Shores et Gorgon perdent leurs nouveaux par le vide et l'hostilité de départ.
5. **La présentation d'une contrainte change son acceptation.** Une pénalité de fatigue ou un bonus de repos, un minuteur ou un drop : mêmes chiffres, perception opposée.
6. **Le prix d'entrée et la qualité du désir valent plus que l'onboarding.** Les durées médianes vont de 1 à 12 h pour les F2P et de 28 à 90 h pour les premium.
7. **Les pics de réactivation sont des emprunts, pas des gains.** Ogrest, Néo et New World Fresh Start reviennent tous à leur base, ou en dessous, en 4 à 7 mois.
8. **Croître petit bat lancer gros (hypothèse).** Seul Albion, parti de 1 381 joueurs *sur Steam* (son vrai lancement date de 2017, hors Steam), est en croissance longue. Tous les lancements à plus de 100 000 joueurs simultanés ont fondu à moins de 2 % *de leur M1 Steam* en 2026 — sachant que New World est en fin de vie et que New World et TL ont aussi des joueurs console non comptés.

---

## Leçons concrètes pour notre tactical MMORPG

### A. Entonnoir cible étalonné

**Définitions** (à figer dans l'outil d'analytics dès le MVP) :
- **J1, J7, J30, J90** : part des comptes qui ont fini leur 1re session (au moins un combat joué) et qui se reconnectent le jour N, en rétention « classique » par jour calendaire.
- On suit aussi une rétention « glissante » (au moins une connexion entre J1 et JN), plus adaptée au joueur qui joue le week-end.

| Indicateur | Cohorte fondatrice payante (EA, vagues d'invitations) | Cohorte ouverte (démo, F2P, essai gratuit) | Seuil d'alerte (fondateurs / ouverte) | Base d'étalonnage |
|---|---|---|---|---|
| Tutoriel fini (sur 1er lancement) | ≥ 90 % | ≥ 75 % | < 80 % / < 60 % | BG3 et E33 : 88-89 % ; Albion 49 % et Wakfu ≥ 19 % des possesseurs |
| J1 | ≥ 65 % | 35-40 % | < 50 % / < 27 % | Top 25 % mobile : 27 % ; New World : 87 % au niveau 10 |
| J7 | ≥ 45 % | 15-20 % | < 30 % / < 8 % | Top 25 % mobile : 7-8 % ; New World : 70 % au niveau 20 |
| J30 | **≥ 25-30 %** | 7-10 % | < 15 % / < 3 % | Top 25 % mobile : 3 % ; M2/M1 de 54-64 % (TL, LA) ; New World : 31-40 % au niveau 40-50 |
| J90 | ≥ 15 % | 4-6 % | < 8 % / < 2 % | M3-M4 : 18-51 % des MMO lancés (moyennes de joueurs simultanés) |
| Moyenne de joueurs simultanés M2/M1 | ≥ 60 % | ≥ 50 % | < 45 % | Tableau de la section 3 |
| Rejoindre un groupe de joueurs ou une guilde en 7 jours | ≥ 40 % | ≥ 25 % | < 20 % | Albion : 22 % de guilde, 26 % d'ami (au total) |
| Joueurs partis revenant dans les 90 jours | ≥ 20 % | ≥ 10 % | — | Pas de donnée publique : à mesurer |

**Statut** : **ANALYSE**, une estimation prudente faute de cohortes MMO publiques.

**Conclusion pour le dossier faisabilité** : la cible « J30 ≥ 25 % » est **juste pour une cohorte fondatrice payante et invitée**. Appliquée à une cohorte F2P ouverte, elle serait irréaliste : environ **8 fois le top 25 % mobile**.

### B. Les 10 murs de décrochage d'un MMO tactique et leurs contre-mesures

| # | Mur | Moment | Preuve | Contre-mesure |
|---|---|---|---|---|
| 1 | **Mur technique d'entrée** : lanceur, compte, vérification par téléphone, chargement bloqué | Minute 0-10 | Avis Wakfu de 2,4 h (« bloqué au menu de chargement ») ; vérification téléphone d'Ogrest | Jouer sans compte (invité), premier combat en moins de 90 s, liaison du compte après le 1er combat, client web ou léger |
| 2 | **Mur de lecture du combat PA/PM** : « ne pas comprendre ce qui se passe » | Minute 5-30 | Avis Wakfu de 1,2 h | Une notion par combat, prévisualisation complète, annulation du dernier mouvement, combats de tutoriel de 3 à 5 min |
| 3 | **Mur d'interface et de bugs de zone** | Heure 1 | Avis Wakfu de 1,1 h (UI, cartes buggées après le tuto) | Tester automatiquement les 10 premières cartes à chaque build (agents de test), UI minimale au départ, révélée progressivement |
| 4 | **Mur de la sortie de zone guidée** : « et maintenant ? » | Heures 2-10 | Wakfu : 26 % de passage de la nation au 1er archipel | Fil rouge narratif continu jusqu'à la 1re vraie zone, objectifs de 20 min affichés, 3 « projets » proposés (une quête, un métier, un donjon) |
| 5 | **Mur social** : contenu de groupe inaccessible en solo | Niveau moyen | Wakfu : « encourager les gens à jouer seul » ; Albion : « solo players get chewed up » ; Lost Ark FR : « très...seul » | Équipe de compagnons contrôlée par le joueur (mono-compte), recherche de groupe inter-niveaux avec mise à l'échelle, contenus de 2 à 4 joueurs à 30-45 min |
| 6 | **Mur du paywall** : zones ou fonctions réservées aux abonnés | Fin du contenu gratuit | Avis Wakfu (« faux free to play », zones de quête principale réservées aux abonnés) | Achat unique ou démo claire, aucune quête principale derrière un abonnement |
| 7 | **Mur du farm répétitif et des métiers** | Milieu de jeu | Wakfu (« le farm est un enfer ») ; Brighter Shores (32 % des avis évoquent le grind) | Ressources variées par la tactique (défis, conditions), artisanat à projets, récolte en tâche de fond |
| 8 | **Mur des corvées** : dailies, lockouts, roster d'alts | Endgame | Lost Ark (21 %), TL (13 %) | Contrat de temps (ci-dessous) : aucune daily obligatoire, cumul hebdomadaire jusqu'à 3 semaines, pas d'alts nécessaires |
| 9 | **Mur de la population** : la ville se vide | Mois 2-3 | Néo : « ghost town » au mois 3 ; Temporis | Mégaserveur unique, saisons à date de fin, fusion dès que la densité baisse, PNJ et compagnons qui comblent les groupes |
| 10 | **Mur du retour** : économie, méta ou équipement changés | Après une pause | Avis Wakfu (économie un an après), TL (Nix), Lost Ark (langue) | Bonus de repos, mise à niveau automatique de l'équipement à chaque saison, écran « ce qui a changé » et quête de retour, pas d'équipement périmé à plus d'un palier par saison |

### C. Le « contrat de temps » (promesse publique, ANALYSE)

> À afficher sur la page Steam, dans le jeu et dans la charte communautaire. Le contrat est vérifiable par les joueurs, et chaque MAJ est auditée contre lui.

**Pour le joueur de 30 min par jour** :
1. **Une session de 30 min fait toujours avancer** : au moins un combat complet (cible de 6 à 12 min), un objectif terminé et une progression visible.
2. **Aucune connexion quotidienne n'est nécessaire.** Il n'y a pas de série de connexions punitive ni de récompense perdue si l'on rate un jour.
3. **Un « élan » s'accumule hors ligne** (sur le modèle du repos WoW) : bonus ×2 sur l'XP de combat, plafonné à environ 7 jours d'absence.

**Pour le joueur de 5 h par semaine** :
4. **Les récompenses hebdomadaires sont cumulables jusqu'à 3 semaines.** On ne « rate » rien en partant en vacances.
5. **Le niveau max est atteignable en environ 10 à 12 semaines à 5 h par semaine** (50-60 h). Le contenu narratif d'une saison se termine **en moins de 15 h**.
6. **Tout contenu de groupe se fait en 45 min au plus** et peut se terminer avec des compagnons IA si le groupe est incomplet. La récompense est réduite mais non nulle.
7. **Un seul personnage suffit.** L'équipe de compagnons, les maîtrises, les métiers et les cosmétiques sont **à l'échelle du compte**.

**Pour tous** :
8. **Pas de minuteur artificiel** : ni coffre à ouvrir dans 8 h, ni énergie, ni amélioration aléatoire sans pitié. Tout aléa important a un **compteur de pitié visible**.
9. **Les événements limités ne donnent que des cosmétiques**, qui **reviennent** plus tard (pas de FOMO de puissance).
10. **Chaque saison dure 8 à 12 semaines, avec une date de fin annoncée.** Ses récompenses sont rapatriées dans le monde permanent, comme les Leagues.
11. **Changer de build ou de rôle est gratuit et instantané** (armurerie).
12. **Le retour après une pause est accompagné** : quête de retour, résumé des changements, mise à niveau de l'équipement du palier précédent.

### D. À faire / à éviter / idées à voler

**À faire**
- Instrumenter **dès le prototype** : entonnoir des 20 premières minutes, étape par étape ; temps du premier combat ; abandons pendant un combat ; J1, J7 et J30 par cohorte ; densité de groupes par heure.
- Prévoir des **succès Steam** qui jalonnent tout l'entonnoir : tutoriel, 1re zone, 1er groupe, 1er donjon, niveaux 10/20/30/…, 1re saison. Ce sera notre outil public de diagnostic, et celui des autres.
- Lancer en **vagues d'invitations payantes** pour viser un M2/M1 ≥ 60 % plutôt qu'un pic.
- Concevoir la **saison** comme un produit fini : 8-12 semaines, nouvelles règles, tâches à points, récompenses rapatriées.

**À éviter**
- Les dailies par personnage, les lockouts quotidiens sur la progression de puissance, l'amélioration aléatoire sans pitié et les zones de quête principale derrière un abonnement.
- Compter sur un serveur frais pour « sauver » la rétention. C'est un emprunt de 4 à 7 mois.
- Un grind horizontal **sans projet ni social** (le piège de Brighter Shores).

**Idées à voler**
- Les **points de League cumulés entre saisons** d'OSRS.
- Le **bonus de repos** de WoW, présenté positivement.
- La **fin programmée avec fusion** de Néo, à associer à de vraies nouveautés de règles.
- La **prévisualisation et l'annulation** d'Into the Breach dans le tutoriel PA/PM.
- La **difficulté à la carte** de BG3 : un mode « Récit », un mode normal, un mode tacticien et un mode « Honneur » à mort permanente sur un serveur Hardcore.

---

## Zones d'ombre

- **Recherche web indisponible** pendant ce dossier : le quota de la session était épuisé. Il n'a pas été possible de chercher :
  - les rapports Liftoff, AppsFlyer et Sensor Tower ;
  - les articles de Deconstructor of Fun ;
  - les conférences GDC sur le FTUE ;
  - les vidéos YouTube « pourquoi j'ai arrêté X » et leurs transcriptions ;
  - les forums officiels Ankama ;
  - les fils X.
  - **À refaire dans une passe suivante.**
- **Aucune donnée de cohorte (J1/J7/J30) publique pour un MMO PC** n'a été trouvée : rien sur FFXIV (essai gratuit), OSRS, Albion ou Wakfu. L'entonnoir cible est donc une **estimation triangulée**.
- **Dofus 3** n'est pas distribué sur Steam, d'où l'absence de succès mesurables (dossier 01-ankama). Pour **Brighter Shores**, la page des succès ne publie pas de statistiques.
- **Biais des succès** : la non-synchronisation par lanceur (Wakfu, OSRS, Albion mobile) et les succès ajoutés tard (Temtem, probablement Gorgon) n'ont pas été quantifiés.
- **Causes des pics** : non vérifiées pour New World (novembre 2022 et octobre 2025), Lost Ark (novembre 2023, avril-mai 2024, août 2025) et TL (juillet 2026, probablement l'extension Nix d'après un avis).
- **Temps moyen d'absence avant retour** : aucune donnée trouvée.
- **Clash Royale** : l'effet propre de la suppression des minuteurs sur la rétention n'est pas publié. On n'a qu'une corrélation avec le revenu.
- **Le « reroll de classes aimé » de Wakfu**, cité dans le brief, n'a pas été re-sourcé. Seule la redistribution des sorts au niveau 30 apparaît dans un avis de 2016.
- **La suppression du français dans Lost Ark** est affirmée par deux avis de 2026, mais n'a pas été vérifiée auprès de l'éditeur.
- **La durée de combat réelle de Wakfu ou Dofus** (minutes par combat) n'a pas été mesurée ; c'est à faire en jeu ou à partir de VOD.
- **Le corpus d'avis** (environ 1 000) est biaisé vers les avis « utiles » et longs. Les pourcentages de thèmes ne sont pas des fréquences dans la population.

---

## Verification (2026-12-03)

Passe de fact-checking adverse : 8 affirmations clés, chacune confrontée à sa source primaire (relecture directe des pages ; la recherche web générale était épuisée pendant cette passe, seules des lectures de pages connues ont été possibles). Aucune source Reddit ou ResetEra n'était citée dans le dossier ; aucune n'a été ajoutée.

| # | Affirmation testée | Verdict | Ce qui a été trouvé / corrigé |
|---|---|---|---|
| 1 | Benchmarks GameAnalytics 2025 (J1/J7/J28 médiane et top 25 %, par genre) | **CONFIRMÉ (chiffres)**, **CORRIGÉ (lecture)** | Tous les chiffres correspondent au rapport (données de l'année 2024 ; le rapport précise aussi que 75 % des jeux ne dépassent pas 3 % à J28). En revanche, assimiler les catégories mobiles « Card » et « Board » à des « jeux tactiques » était abusif : ce sont surtout des jeux casual. Formulation corrigée en 1.1 et en section 7. [Source](https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks) |
| 2 | Entonnoir Wakfu par succès Steam (19 % / 11,4 % / 3 % / 2,1 % … ; 34 succès) | **CONFIRMÉ** | Valeurs identiques sur la page publique. [Source](https://steamcommunity.com/stats/215080/achievements/) |
| 3 | « Un F2P perd la moitié de ses joueurs dans la première heure » | **NUANCÉ / CORRIGÉ** | Les succès ne mesurent aucune durée, et le dénominateur F2P inclut des licences jamais lancées. Les chiffres Albion (48,8 % tutoriel, 22,1 % guilde, 25,8 % ami, 11,7 % zone noire, 14,9 % un an) et OSRS (56,5 % tutoriel … 14,1 % Dragon Slayer, 17,2 % sondage) sont exacts ; c'est l'interprétation « première heure » qui a été retirée du TL;DR. Pour OSRS, des comptes antérieurs à Steam peuvent aussi fausser l'entonnoir (non quantifié). |
| 4 | Survie mensuelle SteamCharts (New World, Lost Ark, TL, Albion, Wakfu) | **CONFIRMÉ (calculs)**, **NUANCÉ (portée)** | Recalcul exact : NW 410 171 → 155 169 (38 %) → M12 25 269 (6 %) ; LA 699 094 → 444 117 (64 %) → M4 489 020 (70 %) → M12 170 229 (24 %) ; TL 155 026 → 84 039 (54 %) → M12 11 734 (7,6 %) ; Albion avr. 2019 5 880 / mars 330 (×17,8) ; bosses LA avr. 2024 +46 %, TL juil. 2026 +37 %, Albion janv. 2026 +27 %, Wakfu nov. 2026 +9 % tous exacts. **Mais** ce sont des chiffres Steam seuls : New World et TL ont des versions console depuis oct. 2024, et New World est en fin de vie (retrait des boutiques 15/01/2026, arrêt au 31/01/2027). Ajouté au TL;DR, à la chronologie et au tableau 3. |
| 5 | Serveurs frais = gains temporaires (Ogrest ×4,8, Néo ×2,3, retour à la base en 4-7 mois) | **CONFIRMÉ** | Wakfu : oct. 2023 244 → nov. 1 161 → mai 2024 256 ; oct. 2025 226 → nov. 512 → déc. 445 → févr. 2026 224 → avr. 196. Le témoignage « instantly » au mois 1 et « ghost town » au mois 3 de Néo est bien présent dans le fil Steam cité. La cause exacte du pic New World de nov. 2022 reste non vérifiée. |
| 6 | Système de repos WoW (bulle 10 %, 16 h/64 h, plafond 150 %, pénalité bêta −50 %, citation « same numbers… ») | **CONFIRMÉ** | Tous les éléments figurent sur la page du wiki. [Source](https://warcraft.wiki.gg/wiki/Rest) |
| 7 | Clash Royale : minuteurs supprimés en avril 2025, meilleure année depuis 2017, 78 M$ en oct. 2025 | **CONFIRMÉ avec précision** | Wikipédia dit qu'octobre 2025 est « l'un des meilleurs mois » depuis la sortie, pas le meilleur ; corrigé. La causalité reste non établie. |
| 8 | OSRS Leagues (6 éditions, 8-10 semaines, XP ×5 → ×16, points cumulés convertibles en cosmétiques du jeu principal ; Raging Echoes 27/11/2024-22/01/2025 ; Demonic Pacts 15/04-11/06/2026) | **CONFIRMÉ** | Dates et règles exactes sur le wiki officiel. Le ×16 est documenté pour Trailblazer et Raging Echoes (palier de relique 7), pas forcément pour toutes les ligues. |

**Autres points revérifiés au passage** :
- Essai gratuit FFXIV : fin de la limite de 14 jours le 28/03/2017 et restrictions (pas de /shout ni /tell, pas de création de groupe, pas de compagnie libre, 300 000 gil max, pas d'hôtel des ventes) **confirmés** ; extension jusqu'à Shadowbringers/niv. 80 au patch 7.5 **confirmée** par le wiki ; la date d'ajout de Stormblood est incohérente selon les sections du wiki (non tranché).
- Codex de TL (70,9 % → 22,8 % en 11 chapitres, Morokai 15,5 %) **confirmé**. BG3 : 88,9 % nautiloïde, 6,4 % Tacticien, 3,3 % Honneur **confirmés** ; le 24,6 % « Détruire l'Absolu » n'a pas pu être relu (page tronquée).
- New World : 80 h jouées 34,1 % et 160 h 19,9 % **confirmés** ; les pourcentages par niveau (10 à 60) n'ont pas pu être relus (page tronquée) — **non revérifiés**.
- Avis TL à 1,2 % : il s'agit du calcul personnel d'un seul vétéran (600 h, « Not Recommended ») ; l'étiquette « opinion majoritaire » a été retirée.
- Albion : son « M1 » Steam (mai 2018) n'est pas son lancement (juillet 2017 sur son lanceur) ; mobile en juin 2021, serveurs Asie (mars 2023) et Europe (avril 2024), Xbox (avril 2026). La leçon « démarrer petit » est requalifiée en hypothèse.

**Restent non vérifiés** : le record OSRS de 241 016 joueurs simultanés (août 2025, repris du dossier 05) ; les bonus exacts de Néo (XP ≈ ×5, butin +50 %) — la page d'actualités Wakfu a renvoyé une erreur 403 ; la suppression du français dans Lost Ark ; les chiffres YouTube (likes) repris du dossier 07 ; le corpus de ~1 000 avis (méthode par mots-clés non reproductible ici).

---

## Sources

**Vérification du 2026-12-03 (ajouts)**
- https://en.wikipedia.org/wiki/New_World:_Aeternum
- https://en.wikipedia.org/wiki/Albion_Online
- https://oldschool.runescape.wiki/w/Leagues
- https://steamcommunity.com/profiles/76561198093205318/recommended/215080/

**Données Steam (pages publiques, relevées le 04/12/2026)**
- https://steamcommunity.com/stats/215080/achievements/ (Wakfu)
- https://steamcommunity.com/stats/761890/achievements/ (Albion Online)
- https://steamcommunity.com/stats/1343370/achievements/ (Old School RuneScape)
- https://steamcommunity.com/stats/342940/achievements/ (Project: Gorgon)
- https://steamcommunity.com/stats/745920/achievements/ (Temtem)
- https://steamcommunity.com/stats/1599340/achievements/ (Lost Ark)
- https://steamcommunity.com/stats/2429640/achievements/ (Throne and Liberty)
- https://steamcommunity.com/stats/1063730/achievements/ (New World: Aeternum)
- https://steamcommunity.com/stats/1086940/achievements/ (Baldur's Gate 3)
- https://steamcommunity.com/stats/1903340/achievements/ (Clair Obscur: Expedition 33)
- https://steamcommunity.com/stats/1245620/achievements/ (Elden Ring)
- https://steamcommunity.com/stats/2791440/achievements/ (Brighter Shores, aucune statistique)

**SteamCharts**
- https://steamcharts.com/app/215080
- https://steamcharts.com/app/761890
- https://steamcharts.com/app/1343370
- https://steamcharts.com/app/2791440
- https://steamcharts.com/app/1063730
- https://steamcharts.com/app/745920
- https://steamcharts.com/app/1599340
- https://steamcharts.com/app/2429640
- https://steamcharts.com/app/342940

**SteamSpy (indicatif)**
- https://steamspy.com/app/215080
- https://steamspy.com/app/761890
- https://steamspy.com/app/1343370
- https://steamspy.com/app/1599340
- https://steamspy.com/app/2429640
- https://steamspy.com/app/1086940
- https://steamspy.com/app/1903340
- https://steamspy.com/app/1245620
- https://steamspy.com/app/1063730
- https://steamspy.com/app/745920

**Benchmarks et faits**
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://warcraft.wiki.gg/wiki/Rest
- https://oldschool.runescape.wiki/w/Leagues
- https://oldschool.runescape.wiki/w/Raging_Echoes_League
- https://ffxiv.consolegameswiki.com/wiki/Free_Trial
- https://en.wikipedia.org/wiki/Clash_Royale
- https://en.wikipedia.org/wiki/Albion_Online

**Avis et discussions Steam cités**
- https://steamcommunity.com/app/215080/discussions/1/571549822592564984/
- https://steamcommunity.com/profiles/76561198093205318/recommended/215080/
- https://steamcommunity.com/id/ankatsou/recommended/215080/
- https://steamcommunity.com/profiles/76561198074410742/recommended/215080/
- https://steamcommunity.com/profiles/76561198067535967/recommended/215080/
- https://steamcommunity.com/id/storm4mt/recommended/215080/
- https://steamcommunity.com/profiles/76561198266755224/recommended/215080/
- https://steamcommunity.com/id/schwep/recommended/215080/
- https://steamcommunity.com/profiles/76561198118853159/recommended/215080/
- https://steamcommunity.com/profiles/76561197987196367/recommended/215080/
- https://steamcommunity.com/id/maniro/recommended/215080/
- https://steamcommunity.com/profiles/76561199080164528/recommended/215080/
- https://steamcommunity.com/id/greatballsoffire/recommended/2429640/
- https://steamcommunity.com/id/Vidockq/recommended/2429640/
- https://steamcommunity.com/profiles/76561199511781924/recommended/2429640/
- https://steamcommunity.com/profiles/76561198063689128/recommended/2429640/
- https://steamcommunity.com/profiles/76561198055284818/recommended/1599340/
- https://steamcommunity.com/id/Yakouzei/recommended/1599340/
- https://steamcommunity.com/profiles/76561198078788970/recommended/1599340/
- https://steamcommunity.com/profiles/76561198869909480/recommended/1599340/
- https://steamcommunity.com/id/PeppermintNipples/recommended/1599340/
- https://steamcommunity.com/profiles/76561199148316490/recommended/1599340/
- https://steamcommunity.com/profiles/76561198200180430/recommended/1599340/
- https://steamcommunity.com/profiles/76561198045165031/recommended/1599340/
- https://steamcommunity.com/profiles/76561198033185902/recommended/1599340/
- https://steamcommunity.com/id/fnksdhieud7864/recommended/761890/
- https://steamcommunity.com/profiles/76561199236450622/recommended/761890/
- https://steamcommunity.com/id/Ronrogu/recommended/761890/
- https://steamcommunity.com/id/McBL1TZ/recommended/2791440/
- https://steamcommunity.com/id/warvad/recommended/2791440/
- https://steamcommunity.com/id/LThesaurus/recommended/2791440/
- https://steamcommunity.com/profiles/76561198081266624/recommended/2791440/
- https://steamcommunity.com/id/stabbystabbymeow/recommended/342940/
- https://steamcommunity.com/id/KomotzSeeing/recommended/342940/
- https://steamcommunity.com/id/j4gi/recommended/1343370/
- https://steamcommunity.com/id/DankMeHard/recommended/1343370/
- https://steamcommunity.com/id/axelmorfin/recommended/1343370/

**Dossiers internes recoupés**
- docs/etude/01-ankama/wakfu-2018-2026.md
- docs/etude/01-ankama/dofus-2015-2026-touch-retro-unity.md
- docs/etude/01-ankama/dofus-1-genese-2004-2009.md
- docs/etude/02-succes/mmo-succes-renaissances.md
- docs/etude/02-succes/roblox-mobile-web-social.md
- docs/etude/04-tendances/projection-2026-2031-et-public-francophone.md
- docs/etude/04-tendances/business-monetisation-2016-2026.md
- docs/etude/05-tech-ia/faisabilite-mmo-solo.md
- docs/etude/07-youtube/mmo-declin-et-flops.md
