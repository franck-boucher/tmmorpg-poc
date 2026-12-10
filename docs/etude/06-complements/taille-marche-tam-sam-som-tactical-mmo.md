# Taille réelle du marché adressable : TAM / SAM / SOM d'un tactical MMO 2D (francophone et international)

> **Périmètre** : demande chiffrée à laquelle un tactical MMORPG 2D/2.5D développé en solo par des agents peut prétendre, sur 2027-2031. On couvre la population réelle de l'écosystème Ankama (Dofus, Dofus Rétro, Dofus Touch, Wakfu), le poids estimé du multi-compte, le bassin d'ex-joueurs « dormants », la ventilation par pays (France, Belgique, Suisse, Québec, Espagne, Brésil, Amérique latine), le marché Steam comparable (Tactical RPG, MMO au tour par tour, MMO indés), l'audience Twitch, les plateformes (Steam Deck, Switch 2, mobile, web/Discord) et trois scénarios de SOM à 12 et 36 mois.
> **Période couverte** : 2004 → décembre 2026, projection 2027-2031.
> **Méthode** : le quota WebSearch de la session était **déjà épuisé** au démarrage de cette tâche. Aucune recherche par moteur n'a donc été faite. Toute la collecte vient de **lectures directes de sources primaires ou de données brutes** :
> - les deux tableaux « ACTIVE USERS* » publiés par Tot (directeur d'Ankama) sur X, **téléchargés et lus directement** (images pbs.twimg.com) ;
> - le **catalogue Steam** interrogé par tags (Tactical RPG = 4 098 jeux, MMO × tour par tour = 432 jeux), avec les notes et le nombre d'avis affichés, plus l'**API SteamSpy** (avis toutes langues, fourchettes de propriétaires, prix) ;
> - le décompte des avis Steam de Wakfu et Waven **par langue** ;
> - l'**API iTunes** : nombre de notes de Dofus Touch dans 12 pays, corrigé par la part iOS de chaque pays (StatCounter, nov. 2026) ;
> - **Google Trends** (API publique, série mensuelle 2004-2026) ;
> - SullyGnome (Twitch, 365 jours), SteamCharts, l'enquête matérielle Steam (nov. 2026), Nintendo IR, mmo-population.com, Wikipédia (faits datés), pages développeurs Poki et CrazyGames ;
> - les dossiers frères du projet, cités quand on en reprend un chiffre.
>
> Reddit et ResetEra exclus. Gamalytic et VG Insights n'ont pas pu être exploités : l'API Gamalytic exige une clé payante et les pages sont rendues en JavaScript.
> **Statuts** : **[FAIT]** = lu sur la source citée. **[ESTIMATION]** = calcul de l'auteur à partir de faits, hypothèses explicitées. **[NV]** = non vérifié. **[TIERS]** = estimation d'un tiers (mmo-population, SteamSpy) à faible fiabilité.
> **Date** : 4 décembre 2026.

---

## TL;DR

- **La population Ankama réelle, mesurée par Ankama elle-même, c'est ~318 000 comptes actifs par jour sur les 4 jeux tactiques** au 23/02/2026 : Dofus 204 514, Dofus Touch 61 191, Dofus Rétro 40 589, Wakfu 11 982. Les tableaux de Tot portent la mention « JOUR » : ce sont des **utilisateurs actifs quotidiens**, et non des joueurs simultanés comme l'a écrit un joueur sur Steam. Après correction du multi-compte (hypothèses de 1,3 à 2,0 comptes par humain sur Dofus PC), on obtient **~190 000 à 260 000 humains par jour, soit ~370 000 à 740 000 humains par mois** (valeur centrale ~530 000, avec un ratio DAU/MAU de 0,35-0,50 supposé et non sourcé ; avec 0,25, on atteindrait ~1 M). [FAIT + ESTIMATION]
- **La tendance est plate, pas mourante.** En février, le total quotidien passe de 240 000 (2024) à 331 000 (2025, effet Dofus 3) puis 318 000 (2026). Wakfu perd ~33 % en deux ans (17 838 → 11 982), Waven s'effondre (8 764 → 2 260), Dofus Touch est stable (~60 000) et Rétro remonte (+63 % en 2026). [FAIT]
- **Le marché est d'abord francophone, mais avec un vrai second marché latino.** Pondéré par la part iOS de chaque pays, Dofus Touch se répartit ainsi : **France ~65 %, Colombie ~14 %, Brésil ~9 %, Chili ~4 %, Mexique ~4 %, Espagne ~3 %** (sur les 6 pays mesurés). Sur Steam, où les Français jouent peu (launcher Ankama), les avis de Wakfu sont **à 38 % en anglais, 21 % en portugais du Brésil, 15 % en français et 12 % en espagnol**. [FAIT + ESTIMATION]
- **Le bassin « dormant » est énorme et se réactive par vagues.** Dofus a compté ~3 M de joueurs dont 2 M de francophones (2011). L'intérêt Google pour « dofus » en 2026 vaut **~10 % de son pic de décembre 2009**, mais il est remonté depuis le creux 2019-2023. Chaque « départ à égalité » réactive **60 000 à 350 000 personnes** (Néo 64 497 préinscrits, Ogrest 66 000 préinscrits, Temporis V 80 000 préinscrits, Rétro « presque 300 000 » joueurs gagnés ou retrouvés en 5 jours, Dofus 3 plus de 344 000 préinscriptions), puis en perd la moitié à deux tiers en 2-3 mois. [FAIT + ESTIMATION]
- **Sur Steam, le « MMO tactique au tour par tour » est un désert.** Le croisement des tags MMO et tour par tour donne 432 jeux. Sur les 258 sortis depuis 2020, la **médiane est de 0 avis** et le P90 de ~95 avis. **Un seul payant a percé : Temtem** (~31 000 avis, 500 000 ventes le premier mois). Les références restent des héritages : Wakfu (10 908 avis) et Wizard101 (~9 800). Il n'y a pas de concurrent direct, mais la demande sur Steam n'a été prouvée que par des marques préexistantes. [FAIT]
- **Le marché Steam « Tactical RPG » est très inégal.** Sur 2 240 sorties de 2020 à 2026, les payants ont une médiane de **13 avis en anglais** (soit ~600-1 500 copies), un P75 de 79 (~4 000-9 000 copies), un P90 de ~560 (~25 000-65 000 copies) et un P99 de ~5 500 (~250 000-650 000). Le prix médian est de **9,75 €** (P25 4,99 €, P75 15,79 €). [FAIT pour les avis, ESTIMATION pour les copies]
- **Le marché payant existe en France** : l'abonnement MMO y pèse **111 M€** (2025, 23 % du software PC), soit l'équivalent de **~0,6 à 1,5 M d'abonnements moyens** sur l'année (à 6-15 €/mois ; le bas de fourchette si WoW et FFXIV, à ~13 €, dominent le chiffre). Le SELL signale un changement de méthodologie GameTrack en 2025 sur ce segment. [FAIT SELL + ESTIMATION]
- **SOM proposé** (comptes payants, hors joueurs gratuits) : **pessimiste 300 à 12 mois / 250 à 36 mois** (seuil de survie ≈ 270 : le pessimiste passe donc **légèrement sous le seuil** à 36 mois) ; **central 2 000 / 3 500** ; **optimiste 12 000 / 20 000** (niveau Monsters & Memories, environ le double de Wakfu en DAU). [ESTIMATION]
- **Pays de lancement prioritaires** : 1) France + Belgique + Suisse romande + Québec (langue unique, cœur du public et des créateurs), avec le **Maghreb et l'Afrique francophone** en bonus (Maroc ≈ 30 % du volume de recherches « dofus » de la France, selon une estimation tirée de Google Trends) ; 2) Amérique latine hispanophone et Espagne (une seule langue en plus, communauté Touch sous-estimée) ; 3) Brésil (PT-BR, 2e langue de Wakfu sur Steam, ARPU faible) ; 4) anglophones ; 5) Asie, pas avant 2029. [ESTIMATION argumentée]
- **Plateformes** : PC (Steam + direct) d'abord. Le **mobile est la plateforme la plus stable** de l'écosystème (Touch ~60 000 DAU, 5 M+ téléchargements Android). Le Steam Deck pèse moins de 1 % du parc Steam. La Switch 2 (26,35 M d'unités) n'a aucun MMO tactique. Le web (Poki revendique 100 M de joueurs mensuels) sert à l'**acquisition et aux démos**, pas d'hébergement principal d'un MMO. [FAIT + ESTIMATION]

---

## Chronologie & chiffres clés

| Date | Indicateur | Valeur | Statut | Source |
|---|---|---|---|---|
| Oct. 2009 | Dofus : inscrits / abonnés actifs / actifs mensuels | 25 M / >500 000 / 3 M | FAIT (déclaratif) | [Game Developer](https://www.gamedeveloper.com/game-platforms/interview-ankama-talks-i-dofus-i-animation-subscribers) |
| Déc. 2009 | Google Trends « dofus » (monde) | indice 100 (pic historique) | FAIT | Google Trends (API, 2004-2026) |
| 2011 | Dofus : joueurs / francophones / abonnés | 3 M / 2 M / 500 000 ; puis Espagne et Amérique latine en 2e marché | FAIT (déclaratif) | [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 2 mars 2011 | Dofus : record de connexions simultanées | 216 000 | FAIT | idem |
| Févr. 2016 | Wakfu : joueurs, part non française | ~3,5 M, 65 % « non-Français » | FAIT (déclaratif) | [Wikipédia FR Wakfu](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| Sept./oct. 2019 | Dofus 2 MAU (sept.) / Rétro (joueurs gagnés ou retrouvés sur les 5 premiers jours d'octobre, pas un MAU) / Touch MAU (sept.) | 620 000 / « presque 300 000 » / 270 000 | FAIT (blog de Tot) | [Gamosaurus](https://www.gamosaurus.com/actualites/nombre-de-joueurs-actifs-sur-dofus-dofus-retro-et-dofus-touch) |
| 17/02/2024 | DAU Dofus / Rétro / Touch / Wakfu / Waven | 129 902 / 34 473 / 58 004 / 17 838 / 8 764 | FAIT | [Tableau Tot 2025](https://pbs.twimg.com/media/GkE_jjUXYAA8z2t?format=jpg&name=large) |
| 3 déc. 2024 | Dofus 3 (Unity) : préinscriptions | >344 000 | FAIT (presse, relayé) | Gamewave, via le dossier frère `dofus-2015-2026-touch-retro-unity.md` (URL exacte de l'article NV) |
| 17/02/2025 | DAU Dofus / Rétro / Touch / Wakfu / Waven | 240 162 / 25 142 / 62 046 / 13 264 / 7 666 | FAIT | [Tableau Tot 2025](https://pbs.twimg.com/media/GkE_jjUXYAA8z2t?format=jpg&name=large) |
| 23/02/2025 | DAU Dofus / Rétro / Touch / Wakfu / Waven | 232 181 / 24 848 / 59 731 / 13 904 / 8 041 | FAIT | [Tableau Tot 2026](https://pbs.twimg.com/media/HENeJsZaIAEfC4T?format=jpg&name=large) |
| 07/11/2025 | Wakfu Néo-serveurs : préinscrits | 64 497 | FAIT | annonce Steam officielle (dossier frère wakfu-2018-2026) |
| 2025 | France : marché de l'abonnement MMO | 111 M€ (23 % du software PC) | FAIT | [SELL Bilan 2025](https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_avril_2026_final_.pdf) |
| 23/02/2026 | DAU Dofus / Rétro / Touch / Wakfu / Waven | 204 514 / 40 589 / 61 191 / 11 982 / 2 260 | FAIT | [Tableau Tot 2026](https://pbs.twimg.com/media/HENeJsZaIAEfC4T?format=jpg&name=large) |
| Juin 2026 | Inscriptions DOFUS mondiales (annonce des 25 ans d'Ankama, publiée le 11/06/2026 selon mmo-population ; annonce primaire non lue) | 114 M | FAIT (déclaratif, relayé) | [mmo-population](https://mmo-population.com/r/dofus) |
| 30/09/2026 | Switch 2 : parc mondial | 26,35 M ; 499,99 € depuis le 01/09/2026 | FAIT | [Nintendo IR](https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html), [Wikipédia](https://en.wikipedia.org/wiki/Nintendo_Switch_2) |
| Oct. 2026 | France : joueurs | 38,7 M, âge moyen 40 ans | FAIT | [SELL oct. 2026](https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_octobre_2026_17-11-2026.pdf) |
| Nov. 2026 | Steam : langues des utilisateurs | FR 2,44 % ; PT-BR 4,34 % ; ES-ES 4,68 % ; ES-LATAM 0,86 % ; EN 39,5 % ; ZH-CN 21,9 % | FAIT | [Steam HW Survey](https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam) |
| Nov. 2026 | Steam Deck dans le parc Steam | ~0,86 % (Vulkan « Steam Deck GPU ») ; Linux 4,18 % | FAIT | idem, [section GPU](https://store.steampowered.com/hwsurvey/directx/) |
| 03/12/2026 | Twitch 365 j : Dofus / Wakfu | 13,2 M h (-31,9 %) / 942 000 h (-46,8 %) | FAIT | [SullyGnome Dofus](https://sullygnome.com/game/Dofus/365/summary), [Wakfu](https://sullygnome.com/game/Wakfu/365/summary) |
| 04/12/2026 | Catalogue Steam : Tactical RPG / MMO × tour par tour | 4 098 jeux / 432 jeux | FAIT | catalogue Steam (requête par tags) |

---

## Analyse détaillée

### 1. Population Ankama réelle

#### 1.1 Les séries « ACTIVE USERS* » de Tot

**[FAIT]** Les deux tableaux ont été téléchargés et lus directement. Chacun porte le titre « ACTIVE USERS* » et une colonne verticale « **JOUR** » ; seul le tableau 2025 affiche une colonne « N vs. N-1 » (le tableau 2026 lu n'en a pas, peut-être recadré). Le premier tableau compare le 17/02/2025 au 17/02/2024 ; le second, le 23/02/2026 au 23/02/2025. Ils couvrent aussi One More Gate (9 à 57), le Webtoon (137 → 1 840), Krosfighter (1 à 3), « Autres projets » et Savara (11). **Aucune autre date n'a été retrouvée** : seuls ces deux tableaux de février sont attribués à Tot par les sources consultées. Le X de Tot n'a pas pu être parcouru, et sans WebSearch il est impossible de vérifier s'il existe des séries mensuelles.

| Produit | 17/02/2024 | 17/02/2025 | 23/02/2025 | 23/02/2026 | Variation 2025→2026 (23/02) |
|---|---|---|---|---|---|
| DOFUS (PC, Unity depuis déc. 2024) | 129 902 | 240 162 | 232 181 | 204 514 | -11,9 % |
| DOFUS Rétro | 34 473 | 25 142 | 24 848 | 40 589 | +63,3 % |
| DOFUS Touch | 58 004 | 62 046 | 59 731 | 61 191 | +2,4 % |
| WAKFU | 17 838 | 13 264 | 13 904 | 11 982 | -13,8 % |
| **Sous-total tactique (4 jeux)** | **240 217** | **340 614** | **330 664** | **318 276** | **-3,7 %** |
| WAVEN | 8 764 | 7 666 | 8 041 | 2 260 | -71,9 % |

**Lecture.**
- **Ce sont des DAU, pas des joueurs simultanés.** Un joueur Steam a présenté le chiffre de Wakfu comme 11 982 joueurs « at once » ([fil Steam](https://steamcommunity.com/app/215080/discussions/1/798964126635561762/)). Cette lecture est contredite par la mention « JOUR » et par l'ordre de grandeur : Dofus avait 216 000 connexions simultanées à son record absolu de 2011. **[FAIT]**
- **Unité inconnue.** L'astérisque n'est pas défini à l'écran : il peut s'agir de comptes ou de personnages, de connexions uniques ou de joueurs ayant combattu. Il faut le lire comme « comptes actifs/jour ». **[FAIT : définition absente]**
- **Effet de date.** Le 17/02/2024 tombe environ 3 mois après l'ouverture d'Ogrest (Wakfu mono-compte) et le 17/02/2025 environ 2,5 mois après Dofus 3 et les serveurs Pionniers. Février 2026 tombe 2 semaines après la fusion des Néo-serveurs de Wakfu (05/02/2026). Ces instantanés captent donc des queues de vagues. **[FAIT pour les dates, ANALYSE]**

#### 1.2 Le multi-compte : de comptes à humains

**[FAIT]** Aucune donnée publique ne donne un ratio comptes/humains ou comptes/IP. Ce qui est établi :
- Dofus 3 a ouvert en déc. 2024 des serveurs Pionniers **mono-compte et multi-compte** ([Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus)).
- Les serveurs Rétro mono-compte existent depuis le 30/09/2020 (8 serveurs, abonnement obligatoire, VPN interdits) ([Gamosaurus](https://www.gamosaurus.com/?p=43027)).
- Wakfu Ogrest était mono-compte avec compte vérifié (dossier frère).
- L'autopilote est gratuit depuis novembre 2024 (dossier frère Dofus 2015-2026).

Il n'existe aucune statistique officielle sur la part des joueurs en multi-compte.

**[ESTIMATION]** Hypothèses : sur Dofus PC, 15 à 35 % des humains actifs jouent 3 à 4 comptes, d'où **1,3 à 2,0 comptes par humain**. Sur Rétro : 1,2 à 1,6 (mono-compte partiel). Sur Touch : 1,05 à 1,2 (multi-compte limité sur mobile). Sur Wakfu : 1,1 à 1,4 (héros intégrés et serveur Ogrest mono-compte).

| Produit (23/02/2026) | DAU comptes | Comptes / humain (hyp.) | DAU humains (fourchette) |
|---|---|---|---|
| Dofus | 204 514 | 1,3-2,0 | 102 000-157 000 |
| Rétro | 40 589 | 1,2-1,6 | 25 000-34 000 |
| Touch | 61 191 | 1,05-1,2 | 51 000-58 000 |
| Wakfu | 11 982 | 1,1-1,4 | 8 600-10 900 |
| **Total** | **318 276** | — | **~187 000-260 000** |

Le passage aux actifs mensuels suppose un ratio DAU/MAU de **0,35 à 0,50**, hypothèse haute retenue pour un MMO à forte rétention quotidienne (Almanax, quêtes journalières). **Aucune source ne valide ce ratio pour Ankama** ; avec un ratio de 0,25, plus courant dans l'industrie, le MAU monterait à ~750 000-1 040 000 (voir Vérification). On obtient **~370 000 à 740 000 humains actifs par mois** sur les 4 jeux, valeur centrale **~530 000**. Les doublons entre jeux (un même humain sur Dofus et Rétro) réduiraient encore ce total ; ils ne sont pas mesurés. Point de contrôle : en septembre 2019, Dofus 2 seul faisait 620 000 joueurs mensuels (Tot). **[ESTIMATION]**

#### 1.3 Wakfu hors Steam, Dofus Touch, Rétro

- **Wakfu** **[FAIT + ESTIMATION]** : 11 982 DAU (février 2026) pour une moyenne Steam de 224 joueurs simultanés en février 2026 ([SteamCharts](https://steamcharts.com/app/215080)). Pour un MMO, la moyenne de joueurs simultanés tourne autour de DAU ÷ 6 à 10 (sessions de 2 h 30 à 4 h). Le total simultané serait donc de ~1 200 à 2 000, et **Steam ne représenterait que ~11 à 19 % de Wakfu**. Le reste passe par le launcher Ankama. Le graphique « relayé par un joueur » est désormais **confirmé par la source primaire** : ce sont les tableaux de Tot.
- **Dofus Touch** **[FAIT]** : environ 58 000 à 62 000 DAU stables de 2024 à 2026. Plus de 5 M de téléchargements sur Google Play (~107 000 avis) d'après la page Play lue directement ; plus de 8 M de téléchargements Android + iOS revendiqués en 2024 (dossier frère). Les classements Sensor Tower, AppMagic et data.ai sont restés **inaccessibles** (pages en JavaScript ou payantes).
- **Dofus Rétro** **[FAIT]** : environ 25 000 à 41 000 DAU. Point bas en 2025, remontée en 2026 (+63 %). La cause n'est pas identifiée : abonnement Rétro séparé ou annonce des serveurs saisonniers (31/03/2026) sont des hypothèses du dossier frère. Rétro et Dofus partagent la même catégorie Twitch.
- **Tiers** **[TIERS]** : mmo-population estime Wakfu à 15 600 DAU en moyenne sur 30 jours (pic de 32 800 le 30/11/2026, effet Bellaphone) et Wizard101 à ~4 400 DAU sur 30 jours. Ces chiffres viennent d'un modèle recalé sur les données éditeur et Steam. Ils sont **peu fiables** : le site signale lui-même des incohérences entre graphiques et historique ([Wakfu](https://mmo-population.com/r/wakfu), [Wizard101](https://mmo-population.com/r/wizard101)).

#### 1.4 Ventilation par pays

Aucune donnée officielle par pays n'existe après 2011. On croise donc trois mesures indirectes indépendantes.

**(a) Dofus Touch, notes App Store par pays (API iTunes, 04/12/2026), corrigées de la part iOS (StatCounter, nov. 2026).**

| Pays | Notes iOS | Part iOS du mobile | Poids corrigé | Part (6 pays) |
|---|---|---|---|---|
| France | 16 664 | 34,6 % | ~48 100 | **~65 %** |
| Colombie | 2 603 | 24,7 % | ~10 500 | **~14 %** |
| Brésil | 773 | 11,5 % | ~6 700 | ~9 % |
| Chili | 801 | 27,3 % | ~2 900 | ~4 % |
| Mexique | 653 | 24,0 % | ~2 700 | ~4 % |
| Espagne | 718 | 28,5 % | ~2 500 | ~3 % |
| *Non corrigés (part iOS non relevée)* | BE 949 · CA 1 178 · CH 357 · US 1 473 · AR 96 · PT 60 | — | — | — |

Sources : [API iTunes](https://itunes.apple.com/search?term=dofus&entity=software&country=fr) (paramètre `country` = fr, be, ch, ca, es, br, mx, ar, cl, co, us, pt) ; StatCounter [FR](https://gs.statcounter.com/os-market-share/mobile/france), [CO](https://gs.statcounter.com/os-market-share/mobile/colombia), [BR](https://gs.statcounter.com/os-market-share/mobile/brazil), [MX](https://gs.statcounter.com/os-market-share/mobile/mexico), [ES](https://gs.statcounter.com/os-market-share/mobile/spain), [CL](https://gs.statcounter.com/os-market-share/mobile/chile). **Limites** : les notes s'accumulent depuis 2016, la propension à noter varie selon les cultures, et la Belgique, la Suisse et le Québec gonfleraient encore la part francophone. **[FAIT pour les notes, ESTIMATION pour la répartition]**

**(b) Wakfu sur Steam, avis par langue (catalogue Steam, 04/12/2026, 10 908 avis au total)** : anglais 4 097 (37,6 %), **portugais du Brésil 2 256 (20,7 %)**, français 1 611 (14,8 %), espagnol 1 343 (12,3 %), russe 667 (6,1 %), autres ~8,6 %. **Waven** (5 136 avis) : français 1 953 (38 %), anglais 1 518 (29,6 %), PT-BR 691 (13,5 %), espagnol 473 (9,2 %). **[FAIT]** Lecture : sur Steam, les francophones sont **sous-représentés**, parce qu'ils jouent via le launcher Ankama, et **le Brésil est le 2e public de Wakfu**. Cohérent avec les 65 % de joueurs « non français » revendiqués en 2016. La série animée *Wakfu* a été diffusée au Brésil, mais la fenêtre de diffusion n'a pas été vérifiée ici [NV].

**(c) Infrastructure Ankama** **[FAIT]** : 31 serveurs Dofus au total, dont 25 francophones, 3 internationaux, **2 espagnols et 1 portugais** (Wikipédia FR, non daté). Les serveurs internationaux ont été fusionnés en un seul en octobre 2022. Les serveurs 1.29 Eratz et Henual (communauté hispanophone) ont été remplacés par Rétro en 2019. Wakfu tourne sur 2 mondes depuis 2020 : Pandora (FR) et Rubilax (INT).

**Synthèse par pays [ESTIMATION, à ±10 points]** pour les humains actifs de l'écosystème tactique Ankama :

| Zone | Part estimée | Humains actifs/mois (centrale ~530 000) |
|---|---|---|
| France | 55-65 % | ~290 000-345 000 |
| Belgique + Suisse romande + Québec + Maghreb et Afrique francophone | 8-15 % | ~40 000-65 000 |
| Amérique latine hispanophone (CO, CL, MX, AR, PE…) | 12-18 % | ~65 000-95 000 |
| Brésil | 5-10 % | ~25 000-55 000 |
| Espagne | 2-4 % | ~10 000-20 000 |
| Anglophones et reste du monde | 3-6 % | ~15 000-30 000 |

### 2. Le bassin de joueurs « dormants »

#### 2.1 Stock

- **[FAIT]** Sommets historiques : 25 M de comptes et 3 M d'actifs mensuels (2009), 3 M de joueurs dont 2 M de francophones (2011). Wakfu : environ 3,5 M de joueurs revendiqués en 2016. 114 M d'inscriptions en juin 2026, doublons et comptes inactifs compris (mmo-population les présente comme des inscriptions DOFUS mondiales ; le périmètre exact, Dofus seul ou tous jeux Ankama, n'a pas été vérifié sur l'annonce primaire).
- **[FAIT] Google Trends, « dofus », monde, moyenne annuelle (pic = 100 en déc. 2009)** :

| Année | 2006 | 2008 | 2009 | 2011 | 2013 | 2015 | 2017 | 2019 | 2020 | 2022 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dofus | 25 | 74 | 83 | 54 | 31 | 17 | 12 | 7 | 11 | 8 | 13 | 12 | 10 |
| wakfu | 0 | 6 | 7 | 7 | 5 | 5 | 3 | 1 | 2 | 1 | 2 | 2 | 2 |
| albion online | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 1 | 2 | 2 | 2 | 2 | 2 |

Requête comparée « dofus / wakfu / waven / albion online / old school runescape », monde, 2004-2026 (API Google Trends lue le 04/12/2026). En 2026, « dofus » reste **~4 fois plus recherché qu'« albion online »**, qui a pourtant plus de 5 M d'inscrits. « old school runescape » tourne autour de 1, mais ce terme est biaisé : les joueurs cherchent plutôt « osrs ». « waven » n'a dépassé le bruit qu'en 2023 (0,6). Le creux de l'intérêt pour Dofus se situe en 2019-2023 (7-8). Les rebonds de 2020 (Rétro, confinement) et de 2024-2025 (Dofus 3) montrent que **la marque se réactive à chaque « nouveau départ »**.

- **[FAIT] Google Trends, répartition géographique sur 5 ans (déc. 2021 → déc. 2026)**. L'indice mesure l'**intensité** des recherches rapportée au volume total du pays, pas le volume brut.
  - « dofus » : **France 100**, La Réunion 60, **Maroc 55**, **Belgique 44**, Colombie 16, Suisse 15, Chili 12, Venezuela 9, Canada 8, Espagne 4, Costa Rica 4, Portugal 3, Algérie 3, Brésil 2, Argentine, Mexique et Pérou 1.
  - « wakfu » : La Réunion 100, **Gabon 73**, France 68, **Madagascar 42**, Angola 30, Belgique 29, Cameroun 29, Cuba 28, Maurice 25, Côte d'Ivoire 20, Maroc 16, Chili 13, Colombie 10.
  - **[ESTIMATION] Conversion en volume relatif** : intensité × population internaute approximative du pays (ordres de grandeur de l'auteur, non sourcés). Pour « dofus », France = 100, on obtient **Maroc ~30**, Belgique ~8, Colombie ~10, Canada ~5, Chili ~4, Brésil ~6, Espagne ~3, Venezuela ~3, Suisse ~2, Mexique ~2.
  - **Découverte** : la **francophonie africaine** (Maroc, Algérie, Afrique subsaharienne pour la série *Wakfu*) est un bassin réel, absent des chiffres Ankama. Son ARPU est faible et le paiement y est difficile (cartes bancaires peu répandues), d'où un intérêt pour le F2P, le mobile et les moyens de paiement locaux.
- **[FAIT] Séries par pays, « dofus » / « wakfu », moyenne annuelle (100 = pic du pays)** :

| Pays | dofus 2009 | dofus 2019 | dofus 2024 | dofus 2026 | wakfu 2014 | wakfu 2026 |
|---|---|---|---|---|---|---|
| Brésil | 64 | 4,8 | 9,4 | 7,9 | 8,4 | 3,5 |
| Espagne | 82 | 6,8 | 11,5 | **13,3 (en hausse depuis 2023)** | 10,4 | 2,6 |
| Mexique | 68 | 3,8 | 3,4 | 3,7 | 4,8 | 1,2 |

Monde sur 5 ans : « dofus » 10,2 (2021) → 21,9 (2024) → 17,8 (2026). En France sur 5 ans, en 2026 : « dofus » 16,7, « dofus retro » 2,1 (en hausse, saisonniers), « dofus touch » 1,3, « wakfu » 1,2. Au Brésil, « wakfu » pèse **44 % de « dofus »**, contre ~17 % au niveau mondial : le **Brésil est un marché Wakfu** plus qu'un marché Dofus. L'Espagne est le seul pays mesuré où l'intérêt pour Dofus **remonte chaque année depuis 2023**. Requêtes API Google Trends du 04/12/2026 ([exemple d'exploration](https://trends.google.com/trends/explore?date=today%205-y&q=dofus)).

- **[ESTIMATION] Âge.** Les joueurs de 2006-2012 avaient majoritairement de 10 à 25 ans ; ils en ont **24 à 45 en 2026** et **25 à 50 en 2031**. Le SELL donne un âge moyen des joueurs français de 40 ans en 2026. La cible « 18-40 ans » de la brief se décale donc, d'ici 2031, vers **28-45 ans** pour les ex-joueurs Dofus.
- **[ESTIMATION] Stock d'ex-joueurs.** Hypothèses : 8 à 15 M d'humains distincts ont joué au moins un mois à Dofus ou Wakfu entre 2004 et 2026 (sur 114 M de comptes, avec doublons et comptes de bots), dont 45 à 55 % de francophones. Moins les ~0,5 M actifs, cela laisse **~3,5 à 8 M d'ex-joueurs francophones dormants**, dont **~2 à 5 M ont aujourd'hui de 18 à 45 ans**. C'est un stock, pas une demande : il n'est réactivable que par un événement.

#### 2.2 Flux réactivable

| Événement | Mobilisation mesurée | Rétention connue |
|---|---|---|
| Rétro (sept.-oct. 2019) | « presque 300 000 joueurs » gagnés ou retrouvés sur les 5 premiers jours d'octobre (Tot) | Fusions de serveurs ensuite (ampleur NV) |
| Temporis V (Dofus, avr. 2021) | 80 000 préinscrits (pas des joueurs mesurés) | Serveur éphémère |
| Ogrest (Wakfu, nov. 2023) | >66 000 préinscrits ; Steam ×4,8 | Moitié à deux tiers partis en 2-3 mois |
| Dofus 3 / Pionniers (déc. 2024) | >344 000 préinscriptions ; DAU Dofus 129 902 → 240 162 | -15 % de DAU entre février 2025 et février 2026 |
| Néo (Wakfu, nov. 2025) | 64 497 préinscrits ; Steam ×2,3 | Moitié à deux tiers partis en 2-3 mois |
| Rétro saisonnier (mars 2026) | Paliers de préinscription jusqu'à 60 000 | NV |

Sources : dossiers frères `dofus-1-genese-2004-2009.md`, `dofus-2015-2026-touch-retro-unity.md`, `wakfu-2018-2026.md`, `acquisition-lancement-mmo-et-perception-ia-cible.md`. **[FAIT]**

**Lecture [ESTIMATION]** : Ankama, avec sa marque, ses canaux et ses 25 ans d'historique, réactive **60 000 à 350 000 personnes par vague**. Un nouvel entrant sans marque ne captera qu'une fraction de cette énergie : de l'ordre de **5 à 20 % d'une vague Ankama**, soit **3 000 à 70 000 curieux**, à condition d'avoir un angle « Dofus 1.29 réinventé » visible chez les créateurs FR. C'est le cœur du SOM central.

### 3. Marché Steam comparable

#### 3.1 Tactical RPG, sorties 2020-2026 (2 240 jeux)

**[FAIT]** Requête du catalogue Steam sur le tag Tactical RPG (4 098 jeux, dont 3 883 récupérés), filtrée sur les dates de sortie 2020-2026. 1 813 jeux payants et 427 gratuits. Le compteur d'avis affiché est celui des **avis en anglais** : la boutique anonyme affiche les avis « dans votre langue ».

| Mesure (payants, 2020-2026) | Avis EN | Copies estimées (×30-60, part EN ~50-70 %) |
|---|---|---|
| Jeux sans aucun avis EN | 813 / 1 813 (45 %) | — (souvent des jeux à venir ou invisibles) |
| Médiane | 13 | ~600-1 500 |
| P75 | 79 | ~3 500-9 000 |
| P90 | ~560 | ~25 000-65 000 |
| P99 | ~5 550 | ~250 000-650 000 |
| Prix catalogue médian | 9,75 € (P25 4,99 € ; P75 15,79 €) | — |

Médianes par année de sortie, tous jeux : 71 avis (2020), 23,5 (2021), 18 (2022), 19,5 (2023), 17 (2024), 15 (2025). Le P90 recule de ~1 570 (2020) à ~400 (2025). **La concurrence augmente** (110 sorties taguées en 2020, 398 en 2025, 628 en 2026 avec les jeux annoncés) **et le jeu « typique » vend de moins en moins.**

Hauts de distribution 2020-2026 (avis EN) : Warhammer 40K Rogue Trader (20 134), Pathfinder WotR (18 895), Wartales (13 909), Wildermyth (11 748), Wasteland 3 (11 305), **Tactical Breach Wizards (10 639, 19,50 €)**, MENACE (9 286), Across the Obelisk (7 892), Symphony of War (7 284), The Last Spell (6 813), Cassette Beasts (6 364).

**Conversion en copies [ESTIMATION]** : la méthode « Boxleiter » compte ~30 à 60 ventes par avis Steam (fourchette d'usage des praticiens, NV pour 2026). Elle est appliquée ici aux avis anglais, divisés par une part anglaise de 50 à 70 % pour un jeu occidental. **Le dernier tier compte** : un tactique indé reconnu (P99) vend de 250 000 à 650 000 copies sur sa vie.

**Répartition des revenus par pays** (Chine, Brésil, France) : **non obtenue**. Gamalytic et VG Insights sont payants ou en JavaScript. Proxy disponible : les langues du parc Steam (nov. 2026) donnent chinois simplifié 21,9 %, espagnol (ES + LATAM) 5,5 %, PT-BR 4,3 %, français 2,4 %. Le français pèse donc **~2,4 % des utilisateurs Steam**, mais **~15 % des avis de Wakfu** et **38 % de ceux de Waven**.

#### 3.2 MMO au tour par tour sur Steam : un désert

**[FAIT]** Union des intersections de tags MMORPG ou Massively Multiplayer avec Turn-Based Combat, Turn-Based Tactics ou Tactical RPG : **432 jeux**, enrichis par SteamSpy (avis toutes langues, propriétaires, prix).

| Ensemble | n | Médiane des avis | P75 | P90 | P99 |
|---|---|---|---|---|---|
| Tous | 432 | 0 | 0 | ~96 | ~10 800 |
| Sortis 2020-2026 | 258 | 0 | 5 | ~95 | ~11 000 |
| Payants 2020-2026 | 72 | 1 | 12,5 | ~97 | ~9 300 |

Le prix médian des payants de 2020-2026 est de 5,99 €. **Les seuls jeux de ce croisement à plus de 5 000 avis** : RISK Global Domination (jeu de plateau), **Temtem** (31 286 ; 500 000-1 M propriétaires ; 44,99 €), Angel Legion (gacha chinois), **Wakfu** (10 876 ; 1-2 M propriétaires selon SteamSpy), Fear Surrounds, **Wizard101** (9 819 ; 500 000-1 M), Poker Master. Viennent ensuite Krosmaga (1 067), **Atlantica Global** (960) et Pirate101 (474). **Aucun MMO tactique indé payant de 2020-2026 ne dépasse ~370 avis, hors Temtem.** [FAIT, SteamSpy = TIERS pour les propriétaires]

**Lecture [ANALYSE]** :
- **Pas de concurrent direct sur Steam.** Dofus n'y est pas (aucun résultat dans le catalogue Steam), Wakfu y est en déclin et Wizard101 vise un autre public.
- **La demande sur Steam n'a été prouvée que par des marques** (Ankama, KingsIsle) ou par un **genre d'appel** (le monster-taming de Temtem). Un « tactical MMO » sans accroche immédiatement lisible tombe dans la médiane : 0 avis.

#### 3.3 MMO indés comparables

| Jeu | Modèle | Avis (toutes langues) | Propriétaires (SteamSpy) | Pic simultané | Moyenne nov. 2026 | Ventes / abonnés connus |
|---|---|---|---|---|---|---|
| Project: Gorgon | 24,99 €, EA 2018 → 1.0 en janv. 2026 | 4 730 | 100 000-200 000 | 4 114 (févr. 2026) | ~228 | — |
| Brighter Shores | F2P + Premium | 8 591 | (SteamSpy périmé) | 17 084 (nov. 2024) | ~102 | — |
| Pax Dei | 29,99 € | 6 242 | 200 000-500 000 | 11 483 (juin 2024) | 890 | — |
| Mortal Online 2 | 39,99 € | 12 943 | 500 000-1 M | — | — | — |
| Embers Adrift (réédition, app 3336530) | 19,99 € | 108 | 0-20 000 | NV (SteamCharts en erreur) | — | — |
| Monsters & Memories | Abonnement, hors Steam | — | — | — | — | **Un peu plus de 36 000 abonnés cumulés** depuis l'ouverture de la facturation (sept. 2026), ~30 000 actifs début nov. 2026, en baisse attendue ([bilan officiel](https://monstersandmemories.com/updates/early-access-launch-review)) |
| Temtem | 44,99 € | 31 286 | 500 000-1 M | 39 501 (janv. 2020) | 78 | 500 000 ventes le 1er mois |

Sources : SteamSpy (API appdetails, 04/12/2026), [SteamCharts Pax Dei](https://steamcharts.com/app/1995520), dossiers frères (Gorgon, Brighter Shores, M&M). **[FAIT / TIERS]**

**Ratio wishlists → ventes** pour ces MMO : **non publié** par aucun d'eux (introuvable sans moteur de recherche). La seule tendance agrégée disponible : les jeux de 2023-2025 vendent **environ moitié moins d'unités par wishlist** le premier mois que ceux de 2020-2022, avec une corrélation qui reste forte (R² 0,72) (HTMAG, cité dans le dossier `04-tendances/culture-viralite-communaute.md`). **[FAIT agrégé, GAP pour les MMO]**

Pax Dei montre un profil typique : pic au lancement (11 483), effondrement (334 en octobre 2024), puis **rebonds à chaque mise à jour majeure** (moyenne de 3 211 en novembre 2025). **Un MMO indé vit de relances, comme Wakfu.**

### 4. Audience streaming (Twitch, 365 jours au 03/12/2026, SullyGnome)

| Jeu | Heures vues | Évol. | Moy. spect. | Pic | Chaînes moy. | Streamers |
|---|---|---|---|---|---|---|
| Old School RuneScape | 61,7 M | -17,9 % | 7 000 | 101 400 | 165 | 33 000 |
| Albion Online | 45,1 M | -8,5 % | 5 100 | 29 700 | 100 | 24 400 |
| **Dofus** (Rétro inclus) | **13,2 M** | -31,9 % | **1 500** | 23 800 (≈ 220 000 la fenêtre précédente) | 34 | 8 000 |
| Wizard101 | 1,3 M | +16,4 % | 152 | 7 600 | 20 | 12 200 |
| **Wakfu** | **942 000** | -46,8 % | **107** | 2 900 | 5 | 1 700 |

Sources : [OSRS](https://sullygnome.com/game/Old_School_RuneScape/365/summary), [Albion](https://sullygnome.com/game/Albion_Online/365/summary), [Dofus](https://sullygnome.com/game/Dofus/365/summary), [Wizard101](https://sullygnome.com/game/Wizard101/365/summary), [Wakfu](https://sullygnome.com/game/Wakfu/365/summary). Dofus Rétro n'a pas de catégorie Twitch distincte. La série sur 24 mois, mois par mois, n'a pas été obtenue : TwitchTracker exige l'identifiant numérique du jeu (404 sans), et SullyGnome n'affiche que des fenêtres glissantes. **[FAIT]**

**Créateurs francophones** (dossier frère acquisition, top 50 SullyGnome) : 47 des 50 premières chaînes Dofus sont francophones, et le top 5 fait ~38 % des heures vues. Top : Humility (1,33 M h, 1 687 de moyenne), BARBE___DOUCE (1,24 M h, 605), ProTeam (1,18 M h, 975), HUZ (752 000 h, 602), Laniyelle (561 000 h, 386), AnkamaLive (2 142 de moyenne), Marex (1 802), Chap_GG (1 150). **[FAIT]**

**Lecture [ANALYSE]** : Dofus garde une audience Twitch **comparable à un MMO occidental moyen** (1 500 de moyenne, contre 5 100 pour Albion). Elle est concentrée sur une **quinzaine de créateurs FR**, ce qui rend le canal à la fois **très efficace et très dépendant de quelques personnes**. Wakfu n'a pratiquement plus de scène.

### 5. Plateformes

| Plateforme | Donnée | Implication [ESTIMATION] |
|---|---|---|
| PC Windows (Steam + direct) | 93,6 % du parc Steam sous Windows ; le français pèse 2,44 % des utilisateurs Steam | Plateforme n°1. Steam pour la découverte internationale, launcher/direct pour la marge (dossier unit-economics) |
| Steam Deck / Linux | ~0,86 % du parc Steam (Vulkan « Steam Deck GPU ») ; Linux 4,18 % | La compatibilité Deck coûte peu pour un jeu 2D au tour par tour : c'est un **argument marketing plus qu'un marché**. La part Deck spécifique des MMO 2D n'est pas mesurée (GAP) |
| Mobile (iOS/Android) | Touch : ~60 000 DAU stables, 5 M+ téléchargements Android, 16 664 notes iOS en France ; mobile FR = 1,792 Md€ en 2025 (+11 %) | **Le produit le plus stable d'Ankama est mobile.** Cross-play PC/mobile dès la conception, mobile en vague 2 |
| Switch 2 | 26,35 M d'unités (30/09/2026) ; 499,99 € ; ventilation Europe/France non publiée sur la page IR lue | Aucun MMO tactique dessus. Coût de certification et d'outillage élevé pour un solo : vague 3 (2029+) |
| Web / navigateur | Poki : 100 M de joueurs mensuels, 1 Md+ de parties, 100+ pays ([Poki](https://developers.poki.com/)) ; CrazyGames : « 60 million players » ([CrazyGames](https://about.crazygames.com/)) ; Discord : 200 M MAU (2025, [Wikipédia](https://en.wikipedia.org/wiki/Discord)) | Public jeune, sessions courtes, monétisation publicitaire. **Aucun exemple vérifié de MMO tactique rentable sur ces portails** (GAP). Utile pour une **démo de combat jouable en un clic** qui renvoie vers le jeu complet. Dofus est né dans le navigateur (Flash), mais dans un autre contexte |

### 6. TAM / SAM / SOM

#### 6.1 Définitions retenues

- **TAM** : tous les humains qui jouent régulièrement à un RPG en ligne au tour par tour ou tactique, dans le monde.
- **SAM** : ce que nos langues, plateformes et canaux atteignent réellement en 2027-2031, c'est-à-dire le PC (Steam et direct), en français puis en espagnol, en portugais et en anglais, hors Chine.
- **SOM** : ce qu'un jeu solo et nouveau peut capter en 12 et 36 mois après son lancement public.

#### 6.2 Tableau

| Niveau | Contenu | Ordre de grandeur | Statut |
|---|---|---|---|
| **TAM** | MMO au tour par tour dans le monde. Chine : Fantasy Westward Journey, 3,9 M **simultanés** sur PC (mars 2026), plus Wendao et ses dérivés. Japon : Dragon Quest X (~300 000 DAU en 2014). Occident : Ankama ~0,4-0,7 M humains/mois, Wizard101 (70 M de joueurs revendiqués, ~4 400 DAU selon un tiers), Prodigy (9 M MAU en 2021, enfants), PokeMMO, Toontown Rewritten. Plus les acheteurs de RPG tactiques solo sur Steam (P99 = 250 000-650 000 copies par titre) | **~30 à 60 M de joueurs**, dont plus de 80 % en Chine | ESTIMATION à partir de FAITS (dossier `01-ankama/mmo-tour-par-tour-concurrents-monde.md`) |
| **SAM 1 : francophones actifs** | Humains actifs/mois sur Dofus, Rétro, Touch et Wakfu, part francophone 63-77 % | **~250 000-550 000** (centrale ~370 000) | ESTIMATION |
| **SAM 2 : francophones dormants 18-45 ans** | Ex-joueurs Dofus/Wakfu réactivables par un « nouveau départ » | Stock de **~2-5 M** ; flux par vague **60 000-350 000** (Ankama) | ESTIMATION |
| **SAM 3 : hispanophones et lusophones** | LATAM + Espagne + Brésil actifs chez Ankama, plus l'audience Steam ES/PT-BR des RPG tactiques | Actifs Ankama ~100 000-170 000 ; Steam ES + PT-BR = ~9,9 % du parc | ESTIMATION |
| **SAM 4 : Steam international** | Acheteurs Steam de RPG tactiques indés 2D (Wildermyth, Wartales, Tactical Breach Wizards : de 10 000 à 14 000 avis EN chacun) | **~3-10 M** d'acheteurs uniques potentiels, très sollicités | ESTIMATION fragile |
| **Valeur France** | Abonnement MMO France 2025 : 111 M€ | ~0,6-1,5 M d'abonnements moyens (tous MMO, à 6-15 €/mois) | FAIT + CALCUL |
| **SOM** | Voir les scénarios ci-dessous | **300 à 20 000 payants** | ESTIMATION |

#### 6.3 Scénarios de SOM (12 et 36 mois après l'ouverture publique, horizon 2027-2031)

Hypothèses communes : achat d'entrée ou early access à ~15-20 € et abonnement optionnel à ~6-7 € (modèle A du dossier unit-economics) ; un seul serveur mégamonde ; FR au lancement, ES et PT-BR à 12 mois. Seuils : **~270 abonnés** couvrent les coûts fixes (~900 €/mois) et **~870** paient en plus 2 000 € net/mois au dev (dossier unit-economics).

| Indicateur | Pessimiste 12 m | Pessimiste 36 m | Central 12 m | Central 36 m | Optimiste 12 m | Optimiste 36 m |
|---|---|---|---|---|---|---|
| Comptes créés cumulés | 10 000 | 18 000 | 60 000 | 150 000 | 300 000 | 700 000 |
| Pic simultané au lancement | 300-600 | — | 2 000-4 000 | — | 15 000-25 000 | — |
| MAU (humains) | 1 500 | 1 000 | 10 000 | 15 000 | 60 000 | 80 000 |
| DAU | 400 | 300 | 3 000 | 5 000 | 20 000 | 25 000 |
| Payants (abonnés ou équivalents) | 300 | 250 | 2 000 | 3 500 | 12 000 | 20 000 |
| Part du SAM 1 + flux SAM 2 | ~0,5 % | — | ~3 % | ~4 % | ~15 % | ~20 % |
| Revenu net/mois (≈ 3,35-3,90 € par abonné) | ~1 000-1 200 € | ~850-1 000 € | ~6 700-7 800 € | ~11 700-13 700 € | ~40 000-47 000 € | ~67 000-78 000 € |
| Comparable | Médiane des MMO tactiques sur Steam ; Brighter Shores à 2 ans (~100 de moyenne) | — | Project: Gorgon 1.0 (pic 4 114), une vague Néo à ~5 % | DAU ≈ 40 % de Wakfu | Monsters & Memories (36 000 abonnés), Pax Dei (pic 11 483) | DAU ≈ 2 × Wakfu ≈ 12 % de Dofus |

Conditions de chaque scénario [ANALYSE] :
- **Pessimiste** : pas d'angle lisible chez les créateurs FR, pas de « fresh start » événementiel, un jeu perçu comme « encore un clone de Dofus » ou comme du contenu IA (« slop »). Le jeu tourne autour du seuil la première année (300 payants ≈ 1 000-1 170 €/mois pour ~900 € de coûts), puis passe **légèrement sous le seuil** à 36 mois (250 payants ≈ 840-975 €/mois) : sans salaire, et déficitaire si le revenu par abonné est au bas de la fourchette.
- **Central** : 3 à 5 créateurs FR du top 20 jouent le jeu au lancement, une démo de combat convainc, une préinscription atteint 20 000 à 50 000 personnes, et les 30 à 40 % de churn du premier mois sont absorbés.
- **Optimiste** : un moment culturel du type « Dofus 1.29 réinventé » ou effet Hytale. Il faut un relais par plusieurs créateurs majeurs (Humility, HUZ, ProTeam…), une infrastructure qui tient le pic, et une version ES/PT-BR rapide. Plausible à **~10 % de probabilité**, pas plus.

Probabilités subjectives [ESTIMATION] : pessimiste 35 %, central 55 %, optimiste 10 %. **Espérance à 36 mois ≈ 4 000 payants.**

### 7. Pays de lancement prioritaires (classés)

| Rang | Zone | Pourquoi | Langue / coût |
|---|---|---|---|
| 1 | **France** | 55-65 % du public Ankama ; 47 des 50 premiers streamers Dofus ; marché de l'abonnement MMO à 111 M€ ; dev natif | FR (natif) |
| 2 | **Belgique, Suisse romande, Québec + Maghreb et Afrique francophone** | Même langue. BE/CH/CA : ARPU élevé, BE et CA ont plus de notes iOS Touch que l'Espagne. Maroc : 2e volume estimé de recherches « dofus » (~30 % de la France) ; Wakfu populaire en Afrique subsaharienne. ARPU faible et paiement difficile dans ces derniers pays | FR (gratuit) ; moyens de paiement locaux |
| 3 | **Amérique latine hispanophone** (Colombie, Chili, Mexique, Pérou, Argentine) | Colombie : ~14 % du poids pondéré de Touch ; 2e marché historique de Dofus (2011) ; streamers ES présents sur Wakfu (revshiny) | ES neutre (traduction par agent + relecture humaine) ; prix régionaux bas |
| 4 | **Brésil** | 2e langue des avis Wakfu (20,7 %) ; 4,34 % du parc Steam ; serveur PT historique | PT-BR ; ARPU faible, prix régionaux |
| 5 | **Espagne** | Faible chez Ankama (~3 %) mais même traduction que le rang 3 ; 4,68 % du parc Steam | ES |
| 6 | **Anglophones** | 39,5 % de Steam, mais Wakfu « Mitigé » en anglais (68 % de 4 097 avis EN, contre ~76 % toutes langues selon SteamSpy) et Dofus international fusionné en 1 serveur : le public n'a jamais pris | EN, pour la découverte Steam, sans cœur de cible |
| 7 | **Asie** (CN/KR/JP) | Le plus gros TAM (FWJ), mais une concurrence locale écrasante, des exigences de régulation et de localisation fortes, et des codes culturels différents | Pas avant 2029 |

---

## Patterns transversaux

1. **Les instantanés éditeur sont des sommets de vagues.** Février suit systématiquement une ouverture de serveurs (Ogrest, Dofus 3, Néo). Il faut lire les chiffres Ankama comme des **bornes hautes**.
2. **Le DAU d'un MMO tactique peut valoir ~50 fois sa moyenne de joueurs simultanés sur Steam** quand il a un launcher propre (Wakfu : 11 982 DAU pour 224 de moyenne Steam en février 2026, un seul point de mesure). Juger Wakfu ou Wizard101 sur SteamCharts conduit à sous-estimer leur population d'un facteur 5 à 10.
3. **Le public de Steam n'est pas le public de Dofus.** Sur Steam, les francophones sont minoritaires et les Brésiliens surreprésentés. Le public Dofus est sur le launcher, le mobile et Twitch FR.
4. **La demande se manifeste par vagues et se fond en 2-3 mois.** La SOM se calcule sur la **base résiduelle après la vague**, pas sur le pic.
5. **Le mobile tient, le PC oscille.** Touch est stable à ±5 % pendant que Dofus PC passe de +85 % à -12 %.
6. **Le marché Steam est à loi de puissance.** La médiane d'un tactique est quasi nulle, le P99 se compte en centaines de milliers. **La SOM dépend plus de l'accroche et des créateurs que de la taille du marché.**

## Leçons concrètes pour notre tactical MMORPG

**À faire**
- **Lancer en français, avec le français comme langue de conception**, et préparer ES et PT-BR dès l'architecture (textes externalisés, polices, longueurs). Ouvrir ES/PT-BR **à 6-12 mois**, avec des prix régionaux.
- **Construire une préinscription mesurable** (paliers publics à 10 000, 25 000 et 50 000, à la manière d'Ankama) : c'est **le** KPI qui distingue le scénario pessimiste du central. Objectif : 20 000 préinscrits ou plus avant l'ouverture.
- **Dimensionner pour un pic de 5 000 joueurs simultanés et une base de 300 à 3 000 DAU.** Prévoir de quoi absorber ×5 sans réécrire.
- **Publier nos propres chiffres** (DAU, MAU, définition explicite, mono-compte). La transparence est un avantage contre Ankama, dont les chiffres sont sans définition.
- **Concevoir dès le départ le cross-play PC/mobile.** Mobile en vague 2, Steam Deck vérifié au lancement (peu coûteux), Switch 2 seulement si le central est atteint.
- **Démo de combat web jouable en un clic** (navigateur, Discord Activity), qui renvoie vers Steam ou le launcher.

**À éviter**
- Calibrer le budget ou le serveur sur un pic de lancement.
- Viser l'international anglophone comme cœur de cible : Ankama y échoue depuis 15 ans.
- Un modèle économique dont la rentabilité repose sur le multi-compte (le chiffre de DAU d'Ankama est gonflé par ce biais).
- La Chine ou l'Asie avant 2029.

**Idées à voler**
- Les **tableaux de Tot** : un rapport public annuel « JOUR / N vs N-1 », mais **avec la définition** de l'unité.
- Les **serveurs « fresh start » saisonniers** comme moteur de réactivation récurrent (chaque saison = une petite vague).
- **Recruter les créateurs FR déçus** du programme Ankama (80 € en 15 mois, dossier frère) avec un vrai partage de revenus.

## Zones d'ombre (non vérifié)

- **Les séries de Tot hors février** : non retrouvées (pas de WebSearch, X non parcourable). Ni MAU officiel récent, ni définition de « Active users* ».
- **Le ratio réel du multi-compte** : aucune donnée publique. Le facteur 1,3-2,0 est une hypothèse.
- **Les classements Dofus Touch** (Sensor Tower, AppMagic, data.ai) : inaccessibles. Nous n'avons que les notes iOS et le palier « 5 M+ » de Google Play.
- **Répartition des revenus Steam par pays** (Chine, Brésil, France) et **distribution des revenus** Gamalytic/VG Insights : non obtenues (payant ou JavaScript). Les copies sont estimées par la méthode Boxleiter, qui n'a pas été recalée pour 2026.
- **Ratios wishlists → ventes** de Project: Gorgon, Brighter Shores, Embers Adrift, M&M et Pax Dei : non publiés ou non retrouvés.
- **Twitch sur 24 mois** mois par mois : non obtenu (seulement les fenêtres de 365 jours).
- **Switch 2 en France et en Europe** : la page IR lue ne ventile pas par région.
- **La part du Steam Deck dans les MMO 2D** : aucune source.
- **Un MMO tactique web rentable en 2024-2026** (Poki, CrazyGames, Discord Activities) : aucun exemple trouvé.
- **L'âge réel des joueurs Ankama aujourd'hui** : aucune enquête publique. L'estimation repose sur les cohortes.
- **Le CA d'Ankama après 2023** (37,5 M€ en 2023) : non retrouvé.
- **Google Trends** : l'indice géographique est une intensité relative. La conversion en volume repose sur des populations internautes approximatives (non sourcées). Les requêtes « dofus retro » et « tactical mmo » au niveau mondial ne sont pas couvertes ; seul « dofus retro » a été mesuré, en France. Le Maroc est un signal fort mais non recoupé par une donnée de joueurs.

## Verification (2026-12-03)

> **Méthode du contre-examen.** Le quota WebSearch était à nouveau épuisé : **aucune requête moteur** n'a été possible. Les 8 affirmations ci-dessous, choisies parce que les conclusions du dossier en dépendent, ont été attaquées par **lecture directe des sources primaires** (WebFetch, API publiques SteamSpy et iTunes, PDF du SELL extrait localement, images des tableaux de Tot ouvertes et relues). L'API Steam `appreviews` redirigeait vers l'accueil : la répartition des avis Wakfu par langue n'a été recoupée que pour l'anglais. **Sources Reddit/ResetEra** : aucune n'était citée comme source (seule la note d'exclusion de l'en-tête les mentionne), donc rien à retirer.

| # | Affirmation testée | Verdict | Ce que dit la source |
|---|---|---|---|
| 1 | DAU Ankama au 23/02/2026 : Dofus 204 514, Rétro 40 589, Touch 61 191, Wakfu 11 982, Waven 2 260 (et séries 2024-2025) | **CONFIRMÉ** | Les deux images pbs.twimg.com ont été relues : tous les chiffres concordent, ainsi que les sous-totaux recalculés (240 217 / 340 614 / 330 664 / 318 276). Seule correction : le tableau 2026 n'a **pas** de colonne « N vs. N-1 » (corrigé en 1.1). L'unité « ACTIVE USERS* » reste indéfinie. |
| 2 | Abonnement MMO France 2025 = 111 M€, 23 % du software PC | **CONFIRMÉ, conversion corrigée** | Page 33 du [SELL avril 2026](https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_avril_2026_final_.pdf) : « MMO Abonnements 23 % 111 M€ » sur 478 M€ de software PC ; mobile 1,792 Md€ (+11 %) confirmé. Le SELL avertit d'un **changement de méthodologie GameTrack** sur ce segment en 2025. La conversion « 0,9-1,5 M d'abonnés » supposait 6-10 €/mois ; or les abonnements dominants (WoW, FFXIV) coûtent ~11-13 €. Fourchette corrigée : **~0,6-1,5 M d'abonnements moyens** (et ce sont des abonnements, pas des humains). |
| 3 | Monsters & Memories : « 36 000 abonnés à l'ouverture de la facturation » | **CORRIGÉ** | Le [bilan officiel](https://monstersandmemories.com/updates/early-access-launch-review) (3 nov.) parle d'un peu plus de 36 000 abonnés **cumulés depuis l'ouverture de la facturation en septembre**, et d'environ 30 000 au moment de l'écriture, avec baisse attendue. Prévision initiale : 10-15 000. |
| 4 | Rétro 2019 : « presque 300 000 joueurs en ~10 jours » ; Temporis V : « ~80 000 joueurs » | **CORRIGÉ** | [Gamosaurus](https://www.gamosaurus.com/actualites/nombre-de-joueurs-actifs-sur-dofus-dofus-retro-et-dofus-touch) : Tot parle de joueurs **gagnés ou retrouvés sur les 5 premiers jours d'octobre** (une hausse, pas un total ni un MAU). [Gamosaurus Temporis V](https://www.gamosaurus.com/jeux/dofus/dofus-notre-bilan-de-temporis-v-5-serveurs-temporaires) : 80 000 **préinscrits**, pas des joueurs mesurés. Les deux passages ont été corrigés. |
| 5 | Scénario pessimiste : « le jeu survit au seuil » avec 250 payants à 36 mois (seuil ≈ 270) | **RÉFUTÉ (incohérence interne)** | 250 < 270 : à 36 mois, le pessimiste est **sous** le seuil (≈ 840-975 €/mois de revenu net pour ~900 € de coûts). Le texte et le TL;DR ont été corrigés. Les autres calculs de SOM ont été refaits et sont justes (revenus, espérance ≈ 4 012 payants, DAU optimiste ≈ 2,09 × Wakfu ≈ 12,2 % de Dofus). |
| 6 | Fantasy Westward Journey : 3,9 M de joueurs simultanés sur PC (mars 2026), base du TAM « >80 % en Chine » | **CONFIRMÉ (source presse chinoise)** | [17173, 21/05/2026](https://news.17173.com/content/05212026/130751869.shtml) : 390万 simultanés sur la version PC, le 1er mars. Wikipédia EN s'arrête à 1,5 M (2007). La part « >80 % en Chine » du TAM reste une **estimation** non recoupée. |
| 7 | Comparables Steam : Temtem (500 000 ventes le 1er mois, 31 286 avis, pic 39 501), Wakfu (10 876 avis, 1-2 M propriétaires), Pax Dei 6 242, Project: Gorgon 4 730, Mortal Online 2 12 943 ; Dofus absent de Steam | **CONFIRMÉ** | API SteamSpy relue (Temtem 25 646 + 5 640 ; Wakfu 8 271 + 2 605 ; Pax Dei 4 097 + 2 145 ; Gorgon 3 874 + 856 ; MO2 7 870 + 5 073). [Wikipédia Temtem](https://en.wikipedia.org/wiki/Temtem) : 500 000 unités sur Steam le premier mois. [SteamCharts](https://steamcharts.com/app/745920) : pic 39 501 (janv. 2020), 78 de moyenne en nov. 2026. L'API de recherche Steam renvoie 0 résultat pour « dofus ». Page Steam Wakfu : 68 % positif sur 4 097 avis EN ; ~76 % toutes langues (SteamSpy). |
| 8 | Wakfu : 224 joueurs simultanés en moyenne sur Steam en févr. 2026, d'où « Steam ≈ 11-19 % de Wakfu » et « DAU ≈ 50 × moyenne Steam » | **CONFIRMÉ (chiffre) / FRAGILE (inférence)** | [SteamCharts](https://steamcharts.com/app/215080) : 223,75 de moyenne en févr. 2026 (271,7 sur les 30 derniers jours, pic 836 en nov. 2026 avec Bellaphone). Le ratio 11 982 / 224 ≈ 53 est juste, mais la conversion DAU → simultanés (÷ 6 à 10) est une hypothèse de durée de session non sourcée. |

**Autres points recoupés au passage (tous confirmés)** : record Dofus de 216 000 connexions simultanées le 2 mars 2011 et 3 M de joueurs dont 2 M de francophones ([Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus)) ; 25 M d'inscrits, plus de 500 000 abonnés actifs, 3 M d'actifs mensuels en oct. 2009 ([Game Developer](https://www.gamedeveloper.com/game-platforms/interview-ankama-talks-i-dofus-i-animation-subscribers)) ; Wakfu 3,5 M de joueurs dont 65 % de non-Français en févr. 2016 ([Wikipédia FR](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o))) ; Dofus 3 « plus de 344 000 préinscriptions et 22 serveurs » ([Gamewave](https://gamewave.fr/dofus/dofus-unity-pourquoi-le-nouveau-moteur-divise-la-communaute/)) ; Switch 2 à 26,35 M au 30/09/2026 (Nintendo IR) et 499,99 € au 01/09/2026 (Wikipédia) ; Steam HW Survey nov. 2026 (EN 39,50 %, ZH-CN 21,90 %, FR 2,44 %, PT-BR 4,34 %, ES-ES 4,68 %, ES-LATAM 0,86 %, Windows 93,57 %, Linux 4,18 %, « Steam Deck GPU » 0,86 % en Vulkan, « SteamOS 64 bit » 0,91 % du parc) ; SullyGnome 365 j pour Dofus (13,2 M h, -31,9 %, pic 23 800, 8 000 streamers) et Wakfu (942 000 h, -46,8 %, 107 de moyenne) ; notes iOS de Dofus Touch par pays (FR 16 664, CO 2 603, BR 773, CL 801, MX 653, ES 718, BE 949, CA 1 178, recalcul des parts pondérées exact) ; Poki « 100 million » de joueurs mensuels ; CrazyGames « 60 million players » (**sans période précisée** sur la page) ; 114 M d'inscriptions présentées par mmo-population comme des inscriptions **DOFUS** (corrigé : le dossier disait « tous jeux Ankama »).

**Ce qui reste non vérifié ou fragile après contre-examen**
- **Distribution des avis « Tactical RPG » et « MMO × tour par tour » sur Steam** (médianes, P90, P99, 4 098 / 432 jeux) : non recalculée (catalogue Steam en JavaScript, API de recherche inutilisable pour ce volume). Les chiffres sont plausibles mais reposent sur une seule collecte.
- **Ratio DAU/MAU 0,35-0,50** : hypothèse **haute**, non sourcée. Avec 0,25, le MAU humain grimpe à ~0,75-1,04 M ; avec 0,50, il tombe à ~0,37 M. C'est la plus grosse incertitude du SAM 1.
- **Ratio de multi-compte 1,3-2,0 sur Dofus PC** : aucune donnée publique ; toute la conversion comptes → humains en dépend.
- **Répartition des avis Wakfu par langue** (PT-BR 20,7 %, FR 14,8 %, ES 12,3 %) : seule la valeur anglaise (4 097) a été recoupée.
- **Conversion Google Trends → volume par pays (Maroc ≈ 30 % de la France)** : l'indice Trends est rapporté au volume de recherche total du pays, pas à sa population ; la multiplication par une population internaute non sourcée est une approximation grossière.
- **« 2e marché historique » hispanophone et « 500 000 abonnés » de 2011** : Wikipédia FR semble rattacher les 500 000 abonnés aux francophones ; le périmètre exact n'a pas été tranché.
- **Méthode Boxleiter (30-60 ventes par avis)** : fourchette de praticiens non recalée pour 2026.

## Sources

- https://monstersandmemories.com/updates/early-access-launch-review
- https://news.17173.com/content/05212026/130751869.shtml
- https://gamewave.fr/dofus/dofus-unity-pourquoi-le-nouveau-moteur-divise-la-communaute/
- https://www.gamosaurus.com/jeux/dofus/dofus-notre-bilan-de-temporis-v-5-serveurs-temporaires
- https://en.wikipedia.org/wiki/Temtem · https://steamcharts.com/app/745920 · https://store.steampowered.com/app/215080/WAKFU/
- https://pbs.twimg.com/media/GkE_jjUXYAA8z2t?format=jpg&name=large (tableau « ACTIVE USERS* » de Tot, 17/02/2024 et 17/02/2025)
- https://pbs.twimg.com/media/HENeJsZaIAEfC4T?format=jpg&name=large (idem, 23/02/2025 et 23/02/2026)
- https://mmo-population.com/r/dofus · https://mmo-population.com/r/wakfu · https://mmo-population.com/r/wizard101
- https://steamcommunity.com/app/215080/discussions/1/798964126635561762/
- https://fr.wikipedia.org/wiki/Dofus · https://fr.wikipedia.org/wiki/Ankama · https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)
- https://www.gamedeveloper.com/game-platforms/interview-ankama-talks-i-dofus-i-animation-subscribers
- https://www.gamosaurus.com/actualites/nombre-de-joueurs-actifs-sur-dofus-dofus-retro-et-dofus-touch · https://www.gamosaurus.com/?p=43027
- https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_avril_2026_final_.pdf · https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_octobre_2026_17-11-2026.pdf
- https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam · https://store.steampowered.com/hwsurvey/directx/
- https://store.steampowered.com/search/?tags=21725 (Tactical RPG) ; tags croisés 1754/128 × 4325/14139/21725 (catalogue Steam, requêtes du 04/12/2026)
- https://steamspy.com/api.php (request=appdetails, request=tag)
- https://steamcharts.com/app/215080 · https://steamcharts.com/app/799960 · https://steamcharts.com/app/1995520 · https://steamcharts.com/app/342940 · https://steamcharts.com/app/2791440 · https://steamcharts.com/app/745920
- https://itunes.apple.com/search?term=dofus&entity=software&country=fr (et be, ch, ca, es, br, mx, ar, cl, co, us, pt)
- https://play.google.com/store/apps/details?id=com.ankama.dofustouch
- https://gs.statcounter.com/os-market-share/mobile/france · /colombia · /brazil · /mexico · /spain · /chile
- https://trends.google.com/trends/explore?date=all&q=dofus,wakfu,waven,albion%20online,old%20school%20runescape
- https://sullygnome.com/game/Dofus/365/summary · https://sullygnome.com/game/Wakfu/365/summary · https://sullygnome.com/game/Old_School_RuneScape/365/summary · https://sullygnome.com/game/Albion_Online/365/summary · https://sullygnome.com/game/Wizard101/365/summary
- https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html · https://en.wikipedia.org/wiki/Nintendo_Switch_2
- https://developers.poki.com/ · https://about.crazygames.com/ · https://en.wikipedia.org/wiki/Discord
- Dossiers frères : `01-ankama/dofus-2015-2026-touch-retro-unity.md`, `01-ankama/wakfu-2018-2026.md`, `01-ankama/mmo-tour-par-tour-concurrents-monde.md`, `04-tendances/projection-2026-2031-et-public-francophone.md`, `04-tendances/culture-viralite-communaute.md`, `06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md`, `06-complements/unit-economics-monetisation-mmo-indie-et-financement.md`
