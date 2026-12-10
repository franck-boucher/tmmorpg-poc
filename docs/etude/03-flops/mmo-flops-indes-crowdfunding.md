# MMO indés et financés par crowdfunding : ce que dix projets révèlent sur les risques d'un MMO de petite équipe

> **Périmètre** : Ashes of Creation, Star Citizen, Crowfall, Camelot Unchained, Pax Dei, Brighter Shores, Embers Adrift, Corepunk, Hytale (annulation puis reprise), Monsters & Memories.
> **Période** : 2012 (Kickstarter de Star Citizen) à décembre 2026.
> **Méthode** : lecture directe de sources primaires. Pages Steam (avis utilisateurs « les plus utiles » et « les plus récents », synthèse globale/récente), SteamCharts (moyennes et pics mensuels), API publique des actualités Steam (annonces officielles des studios, lettres de dev), blogs officiels (hytale.com, monstersandmemories.com), forums de joueurs MMORPG.com, Wikipedia et fiches MMORPG.com utilisées **uniquement pour les faits** (dates, montants). Aucune source Reddit ni ResetEra. Les médias de test ne sont cités que pour des faits.
> **Limite importante** : le quota de recherche web de la session était épuisé dès le début de ma mission. Tout le dossier repose donc sur la lecture directe d'URL connues ou découvertes de proche en proche (WebFetch), sans moteur de recherche. Je n'ai pas pu exploiter de transcripts YouTube, X/Twitter, JV.com forums ni 4chan. Ces trous sont listés dans « Zones d'ombre ».
> **Date** : 3 décembre 2026.
> **Légende** : **[FAIT]** donnée vérifiée et sourcée · **[OPINION MAJ]** avis majoritaire dans les sources joueurs consultées · **[OPINION MIN]** avis minoritaire · **[ANALYSE]** mon interprétation.

---

## TL;DR

- **Le MMO indé est un cimetière de promesses.** Sur les 10 projets étudiés, un a implosé en pleine early access (Ashes of Creation, studio fermé en janvier 2026, 123 licenciements selon l'avis WARN), un a fermé ses serveurs après son lancement (Crowfall, 2021 → hors ligne en novembre 2022), un est sorti en early access 13 ans après son Kickstarter avec 39 % d'avis positifs et des serveurs ouverts seulement le week-end (Camelot Unchained), et un a été annulé par son propriétaire après environ 10 ans de développement (Hytale, juin 2025) avant d'être sauvé.
- **La cause n°1 est le scope, pas l'argent.** Hytale avait Riot Games derrière lui et a été annulé pour « ambitions irréalistes » et une réécriture de moteur. Star Citizen a dépassé **1 milliard de dollars** (mai 2026) sans version 1.0 ; son solo Squadron 42, promis pour 2014, vise maintenant le T2 2027.
- **Vendre l'avenir avant le présent détruit la confiance.** Les avis Steam les plus utiles d'Ashes (25 % positifs sur 8 522) et de Camelot Unchained parlent de remboursements, d'« arnaque » et de fonctionnalités promises jamais livrées, beaucoup plus que du gameplay.
- **Brighter Shores (Andrew Gower, créateur de RuneScape) est LE cas d'école du « bon pedigree, mauvaise boucle ».** Pic de **17 084 joueurs simultanés** en novembre 2024, puis **~100 joueurs en moyenne** en novembre 2026 (−98,7 %). Les reproches tiennent au design : progression par épisodes qui donne l'impression de repartir de zéro, salles instanciées qui isolent les joueurs, pas de groupes au lancement, pas d'objectifs de fin de jeu. Le pedigree attire, mais ne retient pas.
- **Ce qui fâche le plus les joueurs fidèles** : payer un loyer mensuel pour garder un terrain déjà acheté (Pax Dei : « ransom with better marketing »), des sorties early access à prix plein sur Steam pendant que le studio coule (Ashes), la duplication et le trafic d'or non sanctionnés (Ashes), et la censure des critiques sur les canaux officiels (Ashes, Camelot Unchained).
- **Contre-modèle qui marche : Monsters & Memories.** Bénévoles, petit budget autofinancé (le site parle d'un « niche, smaller-budget indie game » ; le terme « bootstrapped » n'a pas été retrouvé), refus de prendre de l'argent avant la sortie, coûts publiés, design de niche assumé (« planning and tactics over high actions per minute »). Résultat : **un peu plus de 36 000 abonnés** cumulés depuis l'ouverture de la facturation (septembre 2026) jusqu'au premier mois d'EA, environ 30 000 actifs début novembre, et une **marge brute de 82,1 %**.
- **Contre-modèle n°2 : la renaissance de Hytale.** Retour à l'ancien moteur déjà jouable, 300 branches git fusionnées, 20 $, une transparence brutale (« If you don't feel comfortable pre-ordering, please don't »), modding en priorité. Résultat : plus d'un million de joueurs, plus de 420 000 spectateurs Twitch, plus de 5 000 mods et 20 millions de téléchargements CurseForge, et les précommandes ont financé deux ans de développement.
- **Les MMO de niche survivent en petit** (Embers Adrift : patchs mensuels réguliers jusqu'en novembre 2026 malgré quelques dizaines de joueurs au pic selon des avis), **mais un design 100 % groupe avec une population faible tue l'onboarding** (« Most Players Quit Before Level 20 »).
- **Le PvP forcé et le gank détruisent la base PvE.** Ashes, Crowfall et Pax Dei en sont tous les trois exemples.
- **Pour nous** : un tactical MMO au tour par tour est justement le genre le plus faisable pour une micro-équipe (réseau tolérant, combat résolu par le serveur donc anti-triche simple, assets 2D/iso). Mais il faut : un périmètre minuscule et jouable avant toute vente, aucun terrain loué, aucune vente de contenu non livré, un jeu qui reste vivant avec 50 joueurs connectés, de la coopération possible dès le jour 1, des outils de création et de mod, et une transparence à la Monsters & Memories et Hytale.

---

## Chronologie et chiffres clés

| Date | Projet | Événement / chiffre | Source |
|---|---|---|---|
| Oct. 2012 | Star Citizen | Campagne sur le site RSI (objectif initial 2 M$) + Kickstarter parallèle à partir du 18 oct. 2012 (plus de 2 M$ levés ; objectif Kickstarter exact non vérifié) | https://en.wikipedia.org/wiki/Star_Citizen · https://starcitizen.tools/Funding |
| Avr.–mai 2013 | Camelot Unchained | Kickstarter : 2 232 933 $, 14 873 backers | https://en.wikipedia.org/wiki/Camelot_Unchained |
| Mars 2015 | Crowfall | Kickstarter : 1 766 205 $ (objectif 800 k$) ; 7,21 M$ cumulés en juin 2016 | https://en.wikipedia.org/wiki/Crowfall |
| 2016 | Brighter Shores | Début du développement (Fen Research, Andrew Gower) | https://en.wikipedia.org/wiki/Brighter_Shores |
| Juin 2017 | Ashes of Creation | Kickstarter : plus de 3,25 M$, plus de 19 000 backers (objectif 750 k$ atteint en moins de 12 h) | https://en.wikipedia.org/wiki/Ashes_of_Creation |
| Déc. 2017 | Star Citizen | Early access de l'univers persistant (toujours en cours en 2026) | https://en.wikipedia.org/wiki/Star_Citizen |
| Déc. 2018 | Hytale | Annonce ; trailer à plus de 31 M de vues en un mois | https://en.wikipedia.org/wiki/Hytale |
| Mai 2018 | Star Citizen | Un bundle à 27 000 $ fait polémique | https://en.wikipedia.org/wiki/Star_Citizen |
| Avr. 2020 | Hytale | Riot Games rachète Hypixel Studios | https://en.wikipedia.org/wiki/Hytale |
| Juil. 2021 | Ashes of Creation | Alpha 1 réservée au pack de précommande à 500 $ avec NDA | https://en.wikipedia.org/wiki/Ashes_of_Creation |
| 6 juil. 2021 | Crowfall | Lancement commercial | https://en.wikipedia.org/wiki/Crowfall |
| Sept. 2021 | Crowfall | Licenciements chez ArtCraft (rapportés sur X par l'ex-community manager) | https://forums.mmorpg.com/discussion/495323/according-to-twitter-artcraft-entertainment-is-laying-people-off |
| 22 nov. 2022 | Crowfall | Mise hors ligne (« pour le sauver ») ; jamais revenu | https://en.wikipedia.org/wiki/Crowfall · https://www.mmorpg.com/crowfall |
| 2022 | Star Citizen | Environ 129,4 M$ dépensés dans l'année (analyse citée sur le forum) | https://forums.mmorpg.com/discussion/504339/ |
| 18 juin 2024 | Pax Dei | Early access Steam ; pic de 11 483 joueurs (juin 2024) | https://en.wikipedia.org/wiki/Pax_Dei_(video_game) · https://steamcharts.com/app/1995520 |
| Oct. 2024 | Star Citizen | Semaine de 7 jours imposée avant la CitizenCon (rapporté par la presse) | https://en.wikipedia.org/wiki/Star_Citizen |
| 6 nov. 2024 | Brighter Shores | Early access F2P + Premium Pass ; pic de **17 084** joueurs | https://store.steampowered.com/app/2791440/ · https://steamcharts.com/app/2791440 |
| 26 nov. 2024 | Corepunk | Entrée en early access avec 3 épisodes | https://www.mmorpg.com/corepunk |
| 15 oct. 2022 | Embers Adrift | Lancement initial hors Steam (date déduite du « 4th anniversary on October 15th » annoncé en 2026) | API Steam News appid 3336530 |
| 29 avr. 2025 → 24 juin 2025 | Embers Adrift | Arrivée sur Steam en « soft launch » le 29 avril, lancement Steam complet le 24 juin 2025 ; le studio déclare n'avoir perçu **aucun revenu du jeu entre juin 2024 et juin 2025** pendant la migration | https://store.steampowered.com/app/3336530/ · API Steam News appid 3336530 (« Full Steam Launch June 24th! ») |
| 23 juin 2025 | Hytale | Riot annule le jeu et ferme Hypixel Studios | https://en.wikipedia.org/wiki/Hytale |
| Juil. 2025 | Brighter Shores | Développement de l'Épisode 5 mis en pause au profit de « Project Milestone » | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2791440&count=180&maxlength=1200&feeds=steam_community_announcements |
| Juil. 2025 | Ashes of Creation | Coupes de périmètre (palier de node, doublage, contenu sous-marin…) | https://forums.mmorpg.com/discussion/508410/crunch-time-cutbacks-what-s-still-coming |
| 16 oct. 2025 | Pax Dei | Sortie 1.0 ; pic de 6 936 joueurs (octobre 2025) | https://store.steampowered.com/app/1995520/ · https://steamcharts.com/app/1995520 |
| 17 nov. 2025 | Hytale | Rachat par Simon Collins-Laflamme ; 30 développeurs réembauchés (50 ensuite) | https://hytale.com/news/2025/11/hytale-is-saved |
| 11 déc. 2025 | Ashes of Creation | Early access Steam ; pic de **27 859** joueurs (décembre 2025) | https://steamcharts.com/app/4124950 |
| 13 janv. 2026 | Hytale | Early access à 19,99 $ hors Steam ; plus d'1 M de joueurs ; plus de 420 k spectateurs Twitch | https://en.wikipedia.org/wiki/Hytale · https://hytale.com/news/2026/1/hytale-is-finally-here |
| 22–31 janv. 2026 | Ashes of Creation | 9 licenciements « ciblés » puis démission de Sharif et avis WARN de fermeture définitive (123 employés) | https://en.wikipedia.org/wiki/Ashes_of_Creation |
| 2 févr. 2026 | Ashes of Creation | Retiré de la vente sur Steam ; ensuite 2 à 20 joueurs en moyenne | https://steamcharts.com/app/4124950 |
| 13 févr. 2026 | Pax Dei | « Future of Pax Dei » : le jeu continue avec une petite équipe | API Steam News appid 1995520 |
| Mai 2026 | Star Citizen | **1 milliard de dollars** de financement participatif et de ventes cumulés | https://en.wikipedia.org/wiki/Star_Citizen |
| 2 juin 2026 | Camelot Unchained | Early access Steam 13 ans après le Kickstarter ; 39 % positifs (382 avis) ; serveurs ouverts le week-end | https://store.steampowered.com/app/3997970/ |
| Juin 2026 | Hytale | « Shared Source » : code du serveur, protocole et assets publiés aux joueurs licenciés | https://en.wikipedia.org/wiki/Hytale |
| Août 2026 | Star Citizen | Squadron 42 repoussé au T2 2027 | https://en.wikipedia.org/wiki/Star_Citizen |
| Août 2026 | Ashes of Creation | Un juge confie la garde des actifs à une partie neutre | https://www.mmorpg.com/ashes-of-creation |
| 1er oct. 2026 | Monsters & Memories | Early access sur abonnement ; **un peu plus de 36 000 abonnés** cumulés depuis l'ouverture de la facturation en septembre (environ 30 000 début novembre) ; marge brute de 82,1 % | https://monstersandmemories.com/updates/early-access-launch-review |
| 12 oct. 2026 | Hytale | Chapitre I « Out of the Breach » | https://hytale.com/news |
| Nov. 2026 | Brighter Shores | Environ 102 joueurs en moyenne et 176 au pic ; avis récents à 45 % positifs | https://steamcharts.com/app/2791440 · https://store.steampowered.com/app/2791440/ |

### Courbes de rétention Steam (SteamCharts, moyenne et pic mensuels)

| Jeu | Lancement (moy. / pic) | +3 mois | +12 mois | Nov. 2026 | Avis Steam (global) |
|---|---|---|---|---|---|
| Brighter Shores | Nov. 2024 : 7 686 / 17 084 | Févr. 2025 : 775 / 1 240 | Nov. 2025 : 235 / 371 | 102 / 176 | Mitigés, 67 % (8 591 avis anglais) ; récents 45 % (sur seulement 20 avis) |
| Pax Dei (EA) | Juin 2024 : 6 541 / 11 483 | Sept. 2024 : 637 / 1 502 | Juin 2025 : 723 / 2 228 | 890 / 2 020 | Mitigés, 54 % (4 485 avis anglais) ; récents 82 % (82 avis) |
| Pax Dei (1.0) | Oct. 2025 : 2 429 / 6 936 | Janv. 2026 : 1 877 / 4 600 | — | — | — |
| Ashes of Creation | Déc. 2025 : 19 115 / 27 859 | Mars 2026 : 20 / 76 | — | 3,7 / 9 | Plutôt négatifs, 25 % (8 523 avis anglais) ; récents 16 % (59 avis, relevé du 3 déc. 2026) |
| Camelot Unchained | Juin 2026 | n.d. (SteamCharts 404) | — | — | Plutôt négatifs, 39 % (382) |
| Embers Adrift | Avr. 2025 | n.d. (SteamCharts erreur 500) | — | 0 joueur à l'instant du relevé | Mitigés, 68 % (250) |

Sources : https://steamcharts.com/app/2791440 · https://steamcharts.com/app/1995520 · https://steamcharts.com/app/4124950 · pages Steam correspondantes.

**[ANALYSE]** Brighter Shores perd 90 % de sa moyenne en 3 mois, alors qu'il est gratuit. Pax Dei, payant, perd aussi environ 90 % en 3 mois, mais la 1.0 « relance » à environ un tiers du pic de l'early access, puis le jeu se stabilise autour de 600 à 900 joueurs en moyenne. Ashes passe de 19 000 à quasiment 0 en deux mois, à cause de la gouvernance et non du gameplay.

---

## Analyse détaillée

### 1. Brighter Shores (Fen Research / Andrew Gower, 2024) : LE cas d'étude

**Contexte et chiffres [FAIT]**
- Conçu par Andrew Gower, créateur de RuneScape, avec son frère Paul (co-créateur de RuneScape) à la narration. Moteur maison « Fenforge ». Développement depuis 2016, soit environ 8 ans. Early access Steam le 6 novembre 2024. Free-to-play avec Premium Pass et sans microtransactions : épisodes 1 et 2 gratuits, épisodes 3 et 4 réservés aux abonnés (https://en.wikipedia.org/wiki/Brighter_Shores).
- Structure : chaque épisode (région) a ses propres professions. Au lancement, il y avait **une profession de combat par épisode**. Le monde est découpé en **salles** (rooms) instanciées sur une grille de tuiles.
- Pic de 17 084 joueurs simultanés en novembre 2024, environ 100 joueurs en moyenne fin 2026 (https://steamcharts.com/app/2791440).

**Chronologie des corrections (lettres officielles, API Steam News)**
- **8 novembre 2024**, deux jours après le lancement : Gower publie « Per episode combat professions » pour rassurer. Selon lui, la progression n'est « definitely NOT wiped, reset or made irrelevant » en changeant d'épisode. La presse aurait titré « Please give it a chance » (non vérifié).
- **12 novembre 2024** : interdiction du multiboxing.
- **9 janvier 2025** : « Plan to merge the combat professions ». Gower reconnaît : « having per episode combat professions is putting off new players ».
- **6 mars 2025** : refonte du combat, avec une seule profession de combat globale et un équipement qui n'est plus lié à un épisode.
- **23 juin 2025** : arrivée du commerce entre joueurs (marché de Crenopolis), sept mois après le lancement.
- **21 juillet 2025** : « we have taken the decision to pause active development on Episode 5 », au profit de « Project Milestone ».
- **Août 2025** : la newsletter passe d'hebdomadaire à bimensuelle.
- **9 février 2026** : Project Milestone Phase 2, « the largest update we have ever made ». Elle est suivie de plusieurs retours en arrière partiels les 10, 17 et 18 février (« in practice it was just annoying. Therefore we have reverted it »).
- **Septembre à novembre 2026** : événements mondiaux (Shipwreck, Hammerstrike Hall) qui regroupent les joueurs dans des parties de 30, et redistribution des joueurs entre instances « pour réduire les instances vides ». **[ANALYSE]** Cela revient à admettre que le monde paraissait vide.

**Pourquoi le pic : ce qui a marché**
- Le **pedigree RuneScape** et une forte nostalgie. Pour ArcX (173 h) : « This really is a gem of a game » (Steam, avis les plus utiles ; citation auparavant attribuée par erreur à EMharie).
- Un modèle **F2P honnête**, sans boutique, et une DA « jolie » saluée par la presse au lancement.
- La possibilité de jouer à son rythme (« ability to play at your own pace », Coops, avis récent, novembre 2026).

**Pourquoi la chute : ce qui n'a pas marché [OPINION MAJ, avis Steam les plus utiles]**
1. **Une progression perçue comme une remise à zéro.** Chaque épisode apportait de nouvelles professions de combat et un équipement « accordé » à une zone. Viisum s'étonne de la progression qui repart à zéro (« resetting ») en changeant d'épisode. Huknar résume : une compétence de combat quasi identique par zone. Le studio l'a reconnu et corrigé quatre mois plus tard, mais la première impression était faite.
2. **Un monde instancié en salles, donc solitaire.** Reimu (664 h, le critique qui a le plus joué) : « each room in Brighter Shores is its own separate instance ». Pas de groupes ni de guildes au lancement : même les avis positifs (Bloodified, ArcX) réclament groupes, commerce et guildes.
3. **Pas d'objectifs à long terme.** Kuroth (178 h, avis révisé) : « there just quite simply are not any end-game or long-term goals ». Reimu : « There are no goals in brighter Shores ».
4. **Un grind vide et des objets reskinnés** : AuReaper (82 h) parle d'objets réhabillés sans utilité, et un avis récent de Stygal (décembre 2026) parle d'un « simple task simulator ».
5. **Un combat jugé étrange** : Nair le trouve « bizarre », et on fuit un combat via un sort.
6. **Un rythme de développement trop lent pour un F2P en early access** : Reimu juge, dans la mise à jour de son avis, que les ajouts au Premium Pass arrivent « too little too late ». En mars 2026, Reimu signale moins de 170 joueurs et une mise à jour Milestone qui a annulé de la progression.
7. **[OPINION MIN]** Selon ArcX (173 h), la « progression horizontale » à la EVE est voulue et incomprise.

**Tableau des piliers : Brighter Shores (notes [ANALYSE] /10)**

| Pilier | Note | Vers le haut | Vers le bas |
|---|---|---|---|
| DA & graphismes | 6 | Style lisible et coloré salué à la sortie | Petites cartes en tuiles, peu d'ampleur |
| Level design & monde | 3 | Régions thématiques | Salles instanciées, monde fragmenté et vide |
| Game design global | 3 | Idée d'épisodes = extensions modulaires | Professions par épisode : sensation de reset |
| Mécaniques cœur | 3 | Beaucoup de métiers | Combat « bizarre », boucle de corvée |
| Équilibrage | 4 | Itérations fréquentes | Retours en arrière en série (février 2026) |
| Contenu & rythme | 4 | Patchs quasi hebdomadaires | Épisode 5 en pause, contenu « reskinné » |
| Progression & endgame | 2 | Capes de niveau 50 à 500 | « Pas d'objectifs », pas d'endgame |
| Histoire & narration | 6 | Paul Gower, quêtes écrites | Peu cité par les joueurs |
| Univers & identité | 5 | Fantasy douce | Trop proche de RuneScape sans en avoir le charme (« plays nothing like RS ») |
| Technique | 6 | Moteur maison léger | — |
| Audio | n.d. | — | — |
| Économie & monétisation | 6 | F2P sans boutique, pass honnête | Commerce absent 7 mois ; pass jugé peu rentable par certains |
| Social & guildes | 1 | — | Pas de groupes, de guildes ni de commerce au lancement |
| Gestion live & communication | 6 | Lettres de Gower, réactivité | Newsletter ralentie, pivots successifs |
| Onboarding | 4 | Tutoriel réécrit (2026) | Les nouveaux joueurs fuient (« putting off new players ») |
| Business & timing | 6 | Gros pic grâce au pedigree et au F2P | Lancé avant le social, impossible de retenir |

**Voix des joueurs**
- Steam, Reimu (664 h, négatif) : « each room in Brighter Shores is its own separate instance » (https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&l=english).
- Steam, Viisum (négatif) : le jeu « keeps beating you with the stick until you uninstall the game » (même page).
- Steam, Kuroth (178 h, avis révisé) : « not any end-game or long-term goals » (même page).
- Steam, BiglePap (novembre 2026) : « Extremely boring chore simulator. » (https://steamcommunity.com/app/2791440/reviews/?browsefilter=mostrecent&l=english).
- Steam, Marty (novembre 2026) : le jeu « plays nothing like RS » (même page).
- Lettre officielle d'Andrew Gower (janvier 2025) : « having per episode combat professions is putting off new players ».

**Leçon clé [ANALYSE]** : le nom d'un créateur légendaire et un modèle honnête génèrent un pic, pas une rétention. Ce qui retient : (a) une progression qui s'accumule et ne se fragmente pas, (b) d'autres joueurs visibles et utiles, (c) un but à long terme visible dès la première heure. Brighter Shores a lancé sans aucun des trois.

---

### 2. Ashes of Creation (Intrepid Studios, 2017–2026) : l'implosion

**Contexte et chiffres [FAIT]**
- Kickstarter de 2017 : plus de 3,25 M$. Le studio est financé « principalement » par le fondateur Steven Sharif, selon la communication officielle (https://en.wikipedia.org/wiki/Ashes_of_Creation).
- Le studio a d'abord publié un spin-off battle royale, *Apocalypse* (décembre 2018 → hors ligne le 10 mars 2020). **[ANALYSE]** C'est une dispersion classique.
- Alpha 1 (2021) réservée à un pack de précommande à **500 $** avec NDA.
- Coupes de périmètre en juillet 2025 : palier de node « city » supprimé, doublage complet déprioritisé, exploration sous-marine reportée, crafting redessiné (https://forums.mmorpg.com/discussion/508410/).
- Early access Steam le 11 décembre 2025 (« Alpha Two »), avec abonnement prévu après la sortie. Pic de **27 859** joueurs (SteamCharts, décembre 2025 ; 27 063 en janvier 2026, puis 934 de moyenne en février). Présence dans les meilleures ventes Steam de la semaine : non vérifié.
- En décembre 2025 et janvier 2026, 16 des 30 dernières actualités Steam sont des annonces de maintenance, dont une panne imprévue et un rollback (API Steam News).
- Fin 2025 : procès de SADA Systems pour 850 000 $ de cloud impayé.
- 22 janvier 2026 : 9 licenciements. 31 janvier : Sharif démissionne en invoquant un conflit avec le conseil, et un avis WARN annonce une **fermeture définitive** touchant 123 employés. 2 février : jeu retiré de la vente Steam.
- Accusations croisées (non prouvées) : l'investisseur Jason Caramanis accuse Sharif d'avoir pris 3,7 M$ de revenus Steam ; Sharif répond par des documents judiciaires. En août 2026, un juge confie la garde des actifs à une partie neutre (https://www.mmorpg.com/ashes-of-creation).
- Avis Steam : 25 % positifs sur 8 523 (anglais) ; 16 % sur les 30 derniers jours (59 avis, relevé du 3 décembre 2026).
- 2026, volet judiciaire : en avril, fuite d'un prétendu registre financier alléguant un détournement de fonds (Sharif conteste) ; Sharif publie des pièces de procédure ; le 4 mai 2026, une des plaintes contre Sharif est rejetée, une procédure fédérale continue ; le 13 août 2026, un juge confie la garde des actifs à une partie neutre (https://www.mmorpg.com/ashes-of-creation). D'anciens employés poursuivent aussi le studio pour rémunérations impayées et violation présumée du WARN Act (https://en.wikipedia.org/wiki/Ashes_of_Creation).

**Ce qui avait marché**
- **Une vision « nodes »** (un monde qui évolue selon l'activité des joueurs) très séduisante, et des promesses PvX ambitieuses.
- **[OPINION MIN]** La boucle de jeu elle-même plaisait à certains critiques : Slapshot1188 dit apprécier la boucle (https://forums.mmorpg.com/discussion/509236/).

**Ce qui a coulé le projet [OPINION MAJ]**
1. **Un scope démesuré.** Wargfoot : une liste de fonctionnalités dont un élément est à lui seul un autre jeu, c'est le « danger sign that a game won't release ». Drann (backer de la première heure) liste les biomes et systèmes promis jamais livrés : « It won't be ready before 2030, if ever ».
2. **La monétisation de l'alpha** (pack à 500 $, puis revente sur Steam). Selon Kyleran, les joueurs Steam devaient racheter le jeu, tandis que les backers pouvaient continuer via le launcher maison. Le lancement Steam était vu comme « reeks of desperation and/or cash grab » (Slapshot1188).
3. **Duplication, piratage et trafic d'or non contenus** : des objets légendaires dupliqués, des triches de vol pour déplacer des caravanes, un système de corruption PvP « like Swiss cheese » selon Scot (forum, janvier 2026 ; ces accusations de dupe et de flight hack sont des affirmations de joueurs, Sharif a confirmé sur Discord une action « coordonnée » de gold farmers neutralisée) (https://forums.mmorpg.com/discussion/509564/).
4. **Un PvP punitif pour les joueurs PvE.** Selon un résumé de Massively OP des propos de Sharif (octobre 2024), le modèle PvX est conçu pour « make failure hurt » (paraphrase, pas une citation directe), avec une pénalité de mort réduite pour les joueurs flaggés PvP. Débat très hostile (https://forums.mmorpg.com/discussion/506491/). En novembre 2024, le studio aurait interdit de tuer en PvP le streamer Asmongold (fil de 145 réponses ; non vérifié, URL non retrouvée).
5. **La censure** : « I was banned for mentioning that they were deleting posts » (Damien Scott, Steam).
6. **La gouvernance financière** : dépendance à un fondateur, dette, procès, puis fermeture brutale juste après avoir encaissé les ventes Steam. C'est ce que les joueurs appellent « Literally a scam » (prinia, Steam).

**Tableau des piliers : Ashes of Creation**

| Pilier | Note | Haut | Bas |
|---|---|---|---|
| DA & graphismes | 7 | Unreal Engine 5, belles bandes-annonces | — |
| Level design & monde | 6 | Monde vaste, système de nodes | Zones promises jamais livrées |
| Game design global | 4 | Vision nodes et PvX unique | Liste de features infinie |
| Mécaniques cœur | 5 | Boucle appréciée par certains | Combat qui tue en un coup, gear trop dominant (environ 80 % de la puissance selon Nanfoodle) |
| Équilibrage | 3 | — | Cosmétique, augments, corruption exploitable |
| Contenu & rythme | 3 | Patchs fréquents | Coupes, délais « le vendredi soir » |
| Progression & endgame | 3 | — | Wipes, rollbacks |
| Histoire & narration | 3 | Lore annoncé | Doublage abandonné |
| Univers & identité | 6 | Verra, races | — |
| Technique | 2 | — | Pannes, maintenances quotidiennes, duplication |
| Audio | n.d. | — | — |
| Économie & monétisation | 1 | — | Pack à 500 $, revente Steam, trafic d'or |
| Social & guildes | 5 | Guildes, sièges | Gank qui fait fuir les nouveaux |
| Gestion live & communication | 1 | Streams réguliers | Bannissement des critiques, attaques contre les détracteurs, fermeture brutale |
| Onboarding | 3 | — | PvP punitif pour les novices |
| Business & timing | 1 | Énorme pic Steam | Effondrement en 8 semaines, procès |

**Voix des joueurs**
- Steam, Maschinengeist (123 h, 4 523 votes utiles) : « Since Ashes of Creation will be shutting down soon » (https://steamcommunity.com/app/4124950/reviews/?browsefilter=toprated&l=english).
- Steam, Gilanu : « Steam support needs to issue refunds for everyone regardless of playtime. » (même page).
- Steam, MrBrewed (305 h) : « Do not believe the devs. » (même page).
- Forum MMORPG.com, Slapshot1188 : « over promising and under delivering is still there » (https://forums.mmorpg.com/discussion/508410/).
- Forum MMORPG.com, Angrakhan : « Full loot open PvP games always bring out the worst » (https://forums.mmorpg.com/discussion/509564/).

---

### 3. Star Citizen (Cloud Imperium Games, depuis 2012) : le financement infini

**Faits**
- Kickstarter en 2012. Financement cumulé : 300 M$ (2020), 500 M$ (2022), **1 milliard de dollars (mai 2026)**. Investisseurs privés : 63,25 M$ (Calder). Un article cité sur le forum estime à environ 130 M$ le retour attendu par les investisseurs s'ils attendent 2028 (6 à 7 % d'intérêt) ; le lien avec une « option de vente » est une interprétation de forum, non vérifiée (https://en.wikipedia.org/wiki/Star_Citizen ; https://forums.mmorpg.com/discussion/504339/).
- Early access depuis décembre 2017. Squadron 42 était promis pour 2014 ; il vise maintenant le **T2 2027** (report d'août 2026).
- Ventes de vaisseaux : bundle à 27 000 $ (2018), vaisseau à 5 000 $ (mai 2026, titre IGN cité par Wikipedia), terrains virtuels (2017), 6,6 M$ levés en quelques minutes à la vente du concept Odin (https://starcitizen.tools/Funding). En 2021, l'ASA britannique a imposé de préciser que les « concept ships » n'existent pas encore en jeu.
- Remboursements limités en 2016. Licenciements et relocalisations en 2024, et une semaine de 7 jours avant la CitizenCon 2024.
- Environ 129,4 M$ dépensés en 2022 (chiffre de The Nosy Gamer relayé sur le forum) ; environ 1 300 employés selon un message de forum (non vérifié).

**Pourquoi « ça marche » financièrement [ANALYSE]** : vendre du **rêve à paliers** (vaisseaux concepts), avec une communauté de « baleines » et un jeu jouable assez spectaculaire pour entretenir le rêve. C'est le seul cas où la promesse permanente finance indéfiniment.
**Pourquoi c'est un anti-modèle pour nous** : il faut plus de 1 000 employés pour « tenir » la promesse, la confiance est polarisée (« Chris Roberts is going down as the man who cheated backers », Asm0deus, MMORPG.com, 2021), et le pay-to-win perçu est présent. C'est impossible à reproduire en solo et toxique pour une réputation naissante.

| Pilier | Note | Commentaire |
|---|---|---|
| DA & technique visuelle | 9 | Fidélité visuelle record, contrepartie : instabilité |
| Game design | 5 | Bac à sable spatial ambitieux, boucles inachevées |
| Contenu & rythme | 5 | Patchs réguliers, mais 14 ans sans 1.0 |
| Économie & monétisation | 2 | Vaisseaux à 5 000–27 000 $, concepts non livrés |
| Communication | 4 | Événements spectaculaires, dates sans cesse ratées |
| Business | 9 (fonds) / 2 (livraison) | Machine à financer, pas à livrer |

**Voix des joueurs** : sur le forum MMORPG.com, olepi parle du « poster child for how not to run a large development effort » (https://forums.mmorpg.com/discussion/495933/finally-proven-a-scam). MaxBacon estime que l'entreprise est « very 1:1 on income vs operative costs » (https://forums.mmorpg.com/discussion/504339/).

---

### 4. Crowfall (ArtCraft, 2015–2022) : le lancement dans le vide

**Faits** : Kickstarter de 1,77 M$ (2015, objectif 800 k$). Au 20 juin 2016, financement total de 7,21 M$, dont seulement 2,73 M$ de promesses de dons (Kickstarter + site) ; le reste vient d'investissements (correction : ce n'était pas 7,2 M$ de financement participatif). Sortie le 6 juillet 2021. Licenciements en septembre 2021 (annoncés sur X le 3 septembre par l'ex-community manager Val Massey). **Rachat d'ArtCraft et de toute la propriété intellectuelle par Monumental en décembre 2021** (https://www.mmorpg.com/news/3-months-after-acquisition-how-is-crowfall-doing-2000124713). Mise hors ligne le 22 novembre 2022 pour « repenser le MMO », sans retour connu (https://en.wikipedia.org/wiki/Crowfall ; https://www.mmorpg.com/crowfall).

**Ce qui a échoué [OPINION MAJ, forum MMORPG.com]**
- **Pas de population pour un jeu PvP.** LazyPeon (YouTube), relayé par les joueurs : il court dans un serveur vide (« running around an empty server is down right scary », Slapshot1188). Nilden : un jeu PvP où l'on ne trouve pas de PvP a un problème grave (https://forums.mmorpg.com/discussion/494839/).
- **Une promesse de factions non tenue** : le jeu a été vendu comme une guerre à 3 factions ou à 5-12 factions, et il est sorti sans l'une ni l'autre.
- **Des limites moteur incompatibles avec les promesses** : des guildes de 500 joueurs pour des zones plafonnées à 250. Selon Slapshot1188, ils ont lancé une version que « maybe 2-3k people want to play worldwide » (https://forums.mmorpg.com/discussion/495323/).
- **Des exploits massifs** qui ont forcé à changer les conditions de victoire des campagnes à la dernière minute, et des fusions de serveurs.
- **Un modèle de rentabilité fragile** : environ 5 000 nouveaux comptes payants après le lancement (comptage d'un bot), environ 3 000 joueurs simultanés (estimations de forum, non officielles), et un prêt de 30 M$ rapporté par un joueur (non vérifié) (https://forums.mmorpg.com/discussion/494725/).
- **[OPINION MIN]** YashaX (même fil) : « I am really surprised at how good the game is » ; BruceYee salue un moteur Unity modifié capable d'accueillir plus de 100 joueurs.

| Pilier | Note | Commentaire |
|---|---|---|
| DA | 5 | Style cartoon peu marquant (pas d'avis joueur trouvé) |
| Game design | 5 | Campagnes saisonnières, bonne idée |
| Social & population | 2 | Serveurs vides, factions absentes |
| Technique | 4 | Plafond de 250 joueurs par zone |
| Onboarding & UI | 3 | « That UI is a disgrace » (Nilden) |
| Business | 2 | Lancement sans masse critique, fermeture en 16 mois |

---

### 5. Camelot Unchained (City State Entertainment, 2013–2026) : 13 ans pour un écran vide

**Faits** : Kickstarter de 2,23 M$ (2013) ; environ 17 M$ au total (4,5 M$ de financement participatif, 5 M$ de Mark Jacobs, 7,5 M$ d'investisseurs), plus des prêts PPP. Alpha en 2015, bêta 1 en 2018. Un spin-off PvE (« Ragnarok: Colossus ») a été annoncé en 2020 sur le même moteur. Certains backers attendent un remboursement depuis plus de 5 ans. Early access Steam le **2 juin 2026**, à environ 10 €, avec des serveurs ouverts **le week-end seulement** et une sortie d'EA visée pour février 2027 (https://en.wikipedia.org/wiki/Camelot_Unchained ; https://store.steampowered.com/app/3997970/).

**Voix des joueurs (Steam, 10 avis les plus utiles, tous négatifs)**
- JeepersCreepers (348 votes) : demandes de remboursement sans réponse, et un post Steam sur le sujet supprimé.
- Eske : « Dont be fooled by the advertising screenshots either. »
- mxsuperman420 (ancien de DAoC, 26 h) : « This does not feel like a real MMO. »
- Scarecrow : « The game only appears to be available on weekends »
(https://steamcommunity.com/app/3997970/reviews/?browsefilter=toprated&l=english)

**[ANALYSE]** C'est le cas extrême du **moteur maison comme fin en soi**. L'équipe a passé des années sur une technologie (combat de masse RvR) avant d'avoir du contenu. Le spin-off PvE a encore dispersé les forces. Quand le jeu sort enfin, il n'y a ni mobs, ni quêtes, ni tutoriel. Le capital de nostalgie DAoC est épuisé et s'est transformé en ressentiment.

| Pilier | Note |
|---|---|
| Technique (tech RvR) | 5 (ambition) / 3 (stabilité) |
| Contenu | 1 |
| Onboarding | 1 |
| Gestion & communication | 1 (remboursements) |
| Business & timing | 1 |

---

### 6. Pax Dei (Mainframe Industries, 2024–2026) : le bac à sable qui facture le terrain

**Faits** : studio fondé en 2019 (Helsinki, Reykjavik, Paris), Unreal Engine 5. Early access le 18 juin 2024 (pic de 11 483), 1.0 le 16 octobre 2025 (pic de 6 936). Prix de 29,99 € avec un mois de Premium inclus, puis adhésion optionnelle. **Un terrain coûte 400 Grace par mois** (annonce de la free week de janvier 2026). Nuance importante : depuis les « Plot Management Changes » de novembre 2025, la Grace se gagne aussi en jeu (connexion quotidienne, Gold Offerings) pour une seule parcelle « Grace Plot », et le jeu inclut des Plot Tokens ; le loyer n'est donc plus forcément payé en argent réel (API Steam News appid 1995520, 5 et 13 novembre 2025). Les avis Steam les plus votés datent en grande partie d'avant ce changement. Lettre « Future of Pax Dei » (13 février 2026) : petite équipe, taille ajustée, périmètre limité, et un appel aux joueurs pour « laisser des avis justes ». Essai gratuit de 7 jours permanent depuis juillet 2026. Avis : 54 % positifs au global, mais **82 % sur les 30 derniers jours** (fin 2026) (https://store.steampowered.com/app/1995520/ ; API Steam News appid 1995520).

**Ce qui a marché** : les visuels et la construction sont salués, même dans les avis négatifs (« It's the prettiest grind machine I've ever played », Atursin). Le fantasme d'un village médiéval bâti par les joueurs plaît. **La reprise récente** (82 % d'avis positifs) suit des mises à jour de confort (chevaux, auto-run, suivi de groupe, duels), un rééquilibrage du craft et un essai gratuit.

**Ce qui a échoué [OPINION MAJ, Steam]**
1. **Le loyer mensuel des terrains.** C'est l'argument n°1 et le plus voté. krzaq (4 692 votes) : « Miss a payment and all your progress gets wiped » et « ransom with better marketing ». ManiacMalk : « Charging for plots in a monthly basis? Seriously? ». X_KAIN_X : « Devs got greedy. ». Yoodaa et SmellyHoleNum2 jugent l'abonnement mal annoncé sur la page du magasin.
2. **Un grind de craft punitif** : « crafting is so difficult it killed the game for all 4 of us » (badd455, 461 h).
3. **Un monde vide**, une « empty tech demo of the UE5 engine » et un PvP qui « centers around chopping Trees » (les deux citations viennent de SirDankyDank, 31 h ; la première était auparavant attribuée par erreur à SmellyHoleNum2).
4. **Des parcelles circulaires** qui laissent des trous et effacent les constructions quand les voisins partent (OrionAlliance).
5. **Une 1.0 prématurée** (OrionAlliance, Atursin).
(https://steamcommunity.com/app/1995520/reviews/?browsefilter=toprated&l=english)

| Pilier | Note | Commentaire |
|---|---|---|
| DA | 8 | Le plus beau du panel |
| Monde | 5 | Beau mais vide |
| Mécaniques | 4 | Combat maladroit, craft grind |
| Économie & monétisation | 2 | Loyer de terrain = « rançon » |
| Gestion live | 6 | PTS, AMA Discord, lettre honnête, essai gratuit |
| Business | 4 | Survie modeste (environ 900 joueurs en moyenne) |

---

### 7. Embers Adrift (Stormhaven Studios, 2022–2026) : le old-school qui survit en petit

**Faits** : Unity. Arrivée sur Steam le 29 avril 2025 (soft launch), lancement Steam complet le 24 juin 2025 avec une nouvelle zone niveau 50 (Ibaxus) et -50 %, prix de base 18,99 €, sans boutique, avec un abonnement optionnel (emplacements de personnages, banque, chat). Lancement initial hors Steam le 15 octobre 2022 (quatrième anniversaire fêté le 15 octobre 2026). **Donnée clé ajoutée** : le studio écrit en juin 2025 « we have not received any revenue for Embers Adrift since June 2024 » ; il a donc survécu un an sans revenus pendant la migration vers Steam (API Steam News appid 3336530). Patchs mensuels réguliers en 2026 (météo dynamique, raid de niveau 40+, rested XP). Pannes matérielles avec migration de serveur en mars 2026, et panne d'hébergement en octobre 2026 compensée par 7 jours d'abonnement. Avis : 68 % positifs sur 250 (https://store.steampowered.com/app/3336530/ ; API Steam News appid 3336530).

**Voix des joueurs (Steam)**
- Positifs : « Criminally underrated. » (The Creamy Gentleman) ; « an old-school style gem » sans FOMO ni microtransactions (7thRankedNoob) ; tapandplay (1 332 h) aime « the journey more than the destination ».
- Négatifs : pic de 40 à 50 joueurs, dont des multiboxeurs (Colancio, 542 h) ; « Most Players Quit Before Level 20 » (Yori) ; « Clearly made for groups and only groups. » (Shanezi) ; un combat proche d'une auto-attaque (« It's basically runescape combat », iloveslowsongs).
(https://steamcommunity.com/app/3336530/reviews/?browsefilter=toprated&l=english)

**[ANALYSE]** C'est la preuve qu'une toute petite équipe peut **tenir 4 ans** avec un public fidèle de niche et une communication régulière. Mais un design « groupe obligatoire » avec 50 joueurs simultanés est un piège : le nouveau joueur ne trouve personne, et les règles d'XP découragent les vétérans d'aider (Yori). **Un MMO pour petite population doit garantir que l'on puisse progresser seul ou avec des PNJ/compagnons, tout en rendant le groupe désirable.**

---

### 8. Corepunk (Artificial Core) : données insuffisantes

**Faits vérifiables** (fiche MMORPG.com, https://www.mmorpg.com/corepunk) : studio indépendant. Date de sortie initiale annoncée au T4 2020. Septembre 2024 : nouvelle feuille de route et ventes temporairement fermées parce que les précommandes dépassaient la capacité prévue (« Preorders Exceed Demand »). Wipe retardé pour finir une refonte du combat. Novembre 2024 : épisode 2, réouverture des précommandes, puis **early access PC le 26 novembre 2024 avec 3 épisodes** (environ 350 quêtes, présenté comme un « MMORPG-MOBA hybrid ») ; le studio visait une sortie complète « fin 2025 » (https://www.mmorpg.com/news/corepunk-enters-early-access-november-26th-with-three-episodes-and-continued-development-plans-2000133481). Statut 2026 : non vérifié. Aucune page Steam trouvée (recherche Steam : 0 résultat ; SteamCharts : 0 résultat) ; le site officiel ne m'a renvoyé aucun contenu lisible.
**[ANALYSE, prudente]** On retrouve le même schéma de **ventes par vagues avant la sortie**, de « wipes » et de refonte du combat en pleine early access. Je n'ai pas pu mesurer la réception joueurs. À compléter (voir Zones d'ombre).

---

### 9. Hytale (Hypixel Studios) : l'annulation puis la renaissance, faits vérifiés

**Faits (vérifiés sur hytale.com et Wikipedia)**
- Né en 2015 au sein de l'équipe du serveur Minecraft Hypixel. Annonce en décembre 2018 (31 M de vues en un mois). Le studio dépensait jusqu'à 400 000 $ par mois selon Collins-Laflamme. Racheté par **Riot Games en avril 2020**.
- Une sortie était prévue en 2021, mais le périmètre a grandi. Un **nouveau moteur C++ multiplateforme** a été lancé, environ 3 ans de travail, « well behind on gameplay », avec encore environ 2 ans estimés avant l'early access. D'anciens développeurs parlent d'« unrealistic ambitions ».
- **23 juin 2025** : Riot annule Hytale et ferme Hypixel Studios.
- **17 novembre 2025** : « Hytale is saved ». Les fondateurs Simon Collins-Laflamme et Philippe Touchette rachètent 100 % du jeu, financement personnel sur 10 ans, « no investors or publishers ». Ils **reviennent au moteur « legacy » (C#/Java, PC)**, déjà jouable, et fusionnent plus de 300 branches GitHub. 30 développeurs sont réembauchés, puis 50 (https://hytale.com/news/2025/11/hytale-is-saved ; https://hytale.com/news/2025/11/hytale-early-access-january-13-2026).
- **13 janvier 2026** : early access à **19,99 $**, hors Steam (« No, not initially »), avec modes Exploration et Créatif et modding. Pas de mode Aventure, ni de mini-jeux, ni de fonctions sociales au départ.
- Plus d'1 million de joueurs, plus de 420 000 spectateurs Twitch (n°1 brièvement). Les précommandes ont financé au moins 2 ans de développement. En mars 2026 : plus de 5 000 mods et plus de 20 M de téléchargements sur CurseForge. Concours de mods doté de 100 000 $, avec près de 400 projets. En juin 2026, « Shared Source » (code serveur, protocole et assets publiés). Mises à jour stables toutes les 2 à 6 semaines. Chapitre I le 12 octobre 2026 (https://en.wikipedia.org/wiki/Hytale ; https://hytale.com/news ; https://hytale.com/news/2026/5/hytale-new-worlds-modding-contest-retrospective).

**Pourquoi l'échec sous Riot [ANALYSE à partir des faits]** : réécriture du moteur pour viser toutes les plateformes, scope qui grandit, aucune version publique pour valider. Avoir beaucoup d'argent a permis de **ne jamais livrer**.
**Pourquoi la renaissance a marché** :
1. **Livrer ce qui existe déjà** (le build de 4 ans), pas ce qui est idéal.
2. **Un prix bas (20 $) et une honnêteté radicale** : « very much unfinished and will be buggy for a while » ; « If you don't feel comfortable pre-ordering, please don't » ; « Early access is our way of earning your trust, not asking for it. »
3. **Une communauté créatrice au centre** : modding dès le jour 1, code source partagé, concours, recrutement dans la communauté.
4. **Le capital affectif** d'un trailer culte et d'un « sauvetage » narratif. La communauté aime soutenir un « underdog ».
5. **Des sorties fréquentes et des notes de patch transparentes**, avec une feuille de route courte (« about three weeks away » puis effectivement livré).
**Réception** : la presse est positive (faits). Minecraft's Jens Bergensten trouve le jeu « very polished ». IGN critique un manque de direction : c'est logique sans le mode Aventure. Je n'ai pas pu collecter d'avis joueurs directs (pas sur Steam, X et YouTube inaccessibles), voir Zones d'ombre.

| Pilier | Note (EA 2026) | Commentaire |
|---|---|---|
| DA | 8 | Voxel stylisé, identité forte depuis 2018 |
| Game design | 6 | Bac à sable solide ; manque de direction sans Aventure |
| Contenu & rythme | 8 | MAJ toutes les 2 à 6 semaines, chapitres |
| Social & communauté | 9 | Mods, serveurs, concours, code partagé |
| Gestion & communication | 9 | Transparence exemplaire post-rachat |
| Business & timing | 9 | 20 $, autofinancé, hype maximale |
| Gestion 2018–2025 | 2 | Réécriture moteur, scope, annulation |

---

### 10. Monsters & Memories (Niche Worlds Cult) : le contre-modèle indé qui marche

**Faits** (https://monstersandmemories.com/updates/early-access-launch-review ; https://monstersandmemories.com/updates/early-access-launch-october-1-2026 ; https://monstersandmemories.com/team)
- Né de discussions sur des livestreams entre fans de MMO voulant faire « un MMO indé à petit budget avec des outils modernes ». L'univers est original (Aêthoril) et l'inspiration vient du old-school des années 2000 (EverQuest).
- **Équipe** : plus de 40 à 49 personnes, **beaucoup bénévoles et à temps partiel**. 47 membres listés sur la page équipe. Parmi elles, Shawn, ancien lead designer chez SOE (« lead designer on several MMO titles including EverQuest and DC Universe Online »), et des vétérans de SOE, BioWare, Blizzard, Bungie. Unity.
- **Philosophie annoncée** : le jeu « emphasizes planning and tactics over high actions per minute » (site officiel ; l'ancienne formulation « Tactical planning over high APM » était une paraphrase), interdépendance des classes, progression lente, un monde aux conséquences réelles.
- **Pas d'argent avant la sortie** : « We don't want to take your money until the game is live. » Playtest ouvert gratuit pour éviter de payer environ 15 $ si l'on n'aime pas.
- Early access sur abonnement le **1er octobre 2026** (repoussé du 1er juin). Prévisions : 10 000 à 15 000 abonnés (scénarios de 5 000 à 30 000). Réel : **un peu plus de 36 000 abonnés** cumulés depuis l'ouverture de la facturation en septembre, environ 30 000 début novembre (le studio s'attend à une baisse). Prix de l'abonnement non indiqué dans le bilan. Marge brute de **82,1 %**. Le premier poste de coût est la commission des prestataires de paiement. Coûts publiés sur une page publique. La paie des bénévoles commence par les plus précaires.
- Problèmes : un serveur surchargé, des bugs majeurs à la mise en ligne, une feuille de route obsolète au lancement (passée sur un Trello temps réel), une modération à structurer.

**[ANALYSE]** C'est la meilleure démonstration du panel. Une **niche nette** (old-school « tactique », groupes) + une **confiance** (pas de prévente, transparence financière) + une **communauté construite pendant des années de playtests** = un succès commercial durable et peu coûteux. Le jeu est « petit » techniquement, mais sa promesse est claire et tenue.

| Pilier | Note | Commentaire |
|---|---|---|
| Game design | 8 | Niche assumée, cohérente |
| Économie & monétisation | 9 | Abonnement simple, pas de boutique, pas de prévente |
| Social | 9 | Interdépendance des classes |
| Gestion & communication | 10 | Bilans chiffrés, coûts publics |
| Technique | 6 | Surcharge serveur, bugs de lancement |
| Business | 9 | 36 000 abonnés, marge de 82 % |

---

## Matrice des piliers (synthèse, notes [ANALYSE] /10)

| Pilier | Brighter Shores | Ashes | Star Citizen | Crowfall | Camelot U. | Pax Dei | Embers Adrift | Hytale (2026) | M&M |
|---|---|---|---|---|---|---|---|---|---|
| DA & graphismes | 6 | 7 | 9 | 5 | 3 | 8 | 6 | 8 | 6 |
| Level design & monde | 3 | 6 | 7 | 4 | 2 | 5 | 7 | 7 | 7 |
| Game design global | 3 | 4 | 5 | 5 | 3 | 5 | 6 | 7 | 8 |
| Mécaniques cœur | 3 | 5 | 6 | 5 | 3 | 4 | 5 | 7 | 7 |
| Équilibrage | 4 | 3 | 4 | 3 | 3 | 4 | 6 | 6 | 6 |
| Contenu & rythme | 4 | 3 | 5 | 4 | 1 | 6 | 6 | 8 | 6 |
| Progression & endgame | 2 | 3 | 4 | 4 | 2 | 4 | 6 | 5 | 6 |
| Histoire & narration | 6 | 3 | 5 | 3 | 2 | 3 | 5 | 6 | 6 |
| Univers & identité | 5 | 6 | 8 | 4 | 5 | 6 | 6 | 8 | 7 |
| Technique & perf | 6 | 2 | 4 | 4 | 3 | 6 | 5 | 7 | 6 |
| Audio | n.d. | n.d. | 8 | n.d. | n.d. | n.d. | n.d. | n.d. | n.d. |
| Économie & monétisation | 6 | 1 | 2 | 4 | 2 | 2 | 8 | 8 | 9 |
| Social & guildes | 1 | 5 | 6 | 2 | 3 | 5 | 6 | 9 | 9 |
| Gestion live & communication | 6 | 1 | 4 | 4 | 1 | 6 | 7 | 9 | 10 |
| Onboarding | 4 | 3 | 3 | 3 | 1 | 4 | 3 | 7 | 6 |
| Business & timing | 6→2 | 1 | 9/2 | 2 | 1 | 4 | 5 | 9 | 9 |

Lecture : les deux colonnes qui réussissent (Hytale 2026, M&M) ont **les meilleurs scores en monétisation, social et communication, et pas en graphismes**. Les échecs ont souvent de bonnes notes en DA (Ashes, Pax Dei, Star Citizen) et des notes catastrophiques en confiance.

---

## Patterns transversaux

1. **Plus il y a d'argent et de temps, plus le scope gonfle.** Star Citizen (1 Md$, 14 ans), Hytale sous Riot (10 ans), Camelot Unchained (13 ans), Ashes (9 ans) : l'argent permet de repousser la confrontation avec la réalité. **[FAIT]** Les deux renaissances et succès (Hytale 2026, M&M) ont réduit le périmètre de lancement au strict jouable.
2. **La réécriture ou le moteur maison sont le premier tueur de temps.** Hytale (moteur C++ abandonné), Camelot Unchained (tech RvR), Brighter Shores (Fenforge, 8 ans) : beaucoup d'années avant le contenu. Hytale renaît en *revenant à l'ancien moteur*.
3. **La confiance est un actif que l'on dépense en vendant le futur.** Packs à 500 $ (Ashes), vaisseaux concepts (SC), demandes de remboursement ignorées (CU). Dans les avis Steam les plus utiles, **l'argument n'est plus le gameplay mais la morale**.
4. **Les avis Steam sont permanents et les plus votés sont « politiques ».** Pour Ashes, Camelot Unchained et Pax Dei, les avis les plus utiles parlent de monétisation, de remboursements et de censure. Une erreur de modèle économique se lit pendant des années en haut de la page magasin.
5. **Le pic de lancement n'est pas une base de joueurs.** La perte de 85 à 99 % en 3 mois est la norme (Brighter Shores, Pax Dei, Ashes). Le pic mesure le marketing (pedigree, Twitch, nostalgie) ; la rétention mesure le design.
6. **Un MMO vide est un MMO mort.** Crowfall (serveur vide), Brighter Shores (salles instanciées), Embers Adrift (40 à 50 joueurs), Pax Dei (monde vide). Les jeux qui survivent **concentrent** les joueurs (événements mondiaux, villes, serveurs uniques) ou rendent le jeu agréable seul.
7. **Le PvP forcé et punitif fait fuir la majorité PvE.** Ashes (« make failure hurt »), Crowfall (PvP introuvable), Pax Dei (PvP de bûcheronnage). Le PvP doit être consenti, structuré et lisible.
8. **Vendre la possession, puis la louer, est vécu comme une trahison** (Pax Dei). Les joueurs acceptent un abonnement clair (M&M, Embers Adrift) mais pas un loyer sur un bien « acheté ».
9. **L'anti-triche et l'économie se conçoivent dès le jour 1.** Duplication, triches de vol, trafic d'or (Ashes), exploits de campagne (Crowfall), multiboxing (Brighter Shores, Embers Adrift).
10. **Ce qui gagne en 2025-2026 : l'honnêteté, la création par les joueurs, le prix bas et les sorties fréquentes.** Hytale (20 $, mods, code partagé) et M&M (bilans financiers publics) font de la transparence un argument marketing.
11. **Les niches tiennent si elles sont nettes.** M&M (« old-school tactique ») et Embers Adrift (sans FOMO) survivent ou prospèrent avec un public restreint mais payant. Les généralistes flous (Crowfall, Ashes) n'ont personne.
12. **Les communautés de backers vieillissent et se retournent.** « The backers have checked out » (Nanfoodle, MMORPG.com, à propos d'Ashes). La patience d'un backer dure environ 3 à 5 ans, ensuite elle se transforme en hostilité active.

---

## Leçons concrètes pour notre tactical MMORPG (dev solo + agents IA)

### À FAIRE
1. **Un scope de lancement minuscule mais complet.** Une région, 3 à 4 classes, une boucle combat tactique, butin, métier et social qui tourne, *avant* tout le reste. La règle Hytale : livrer ce qui existe.
2. **Pas de moteur maison « from scratch »** sauf s'il est minimal et adapté aux agents. Un combat au tour par tour sur grille est l'un des cas les plus simples côté serveur. Garder la technologie au service du contenu, pas l'inverse (contre-exemples : Camelot Unchained, Hytale sous Riot).
3. **Un serveur qui fait autorité sur tout**, ce qui est naturel en tour par tour : actions validées et résolues côté serveur, jamais de logique de butin ou d'économie côté client. Journaux d'économie et détection d'anomalies dès l'alpha (leçon Ashes). Interdire le multiboxing ou le cadrer dès le départ (leçons Brighter Shores et Embers Adrift).
4. **Concevoir pour 50 joueurs connectés, pas 5 000.** Hubs partagés, événements mondiaux à heure fixe qui concentrent les joueurs (même Brighter Shores y vient en 2026), matchmaking pour les donjons, compagnons PNJ pour jouer seul, pas de zones fragmentées en instances solitaires.
5. **Solo possible, groupe désirable.** Le combat tactique permet de contrôler plusieurs personnages ou des PNJ alliés (à la Wakfu) : c'est une réponse directe au « Clearly made for groups and only groups » d'Embers Adrift.
6. **Une progression cumulative et visible.** Jamais de « reset » perçu en changeant de zone (leçon Brighter Shores). Un objectif à long terme lisible dès la première heure : collection, titres, base, classement, saisons.
7. **Une transparence à la Monsters & Memories et Hytale.** Bilans chiffrés publics, feuille de route courte et vivante (Trello ou équivalent), notes de patch honnêtes, « ne précommandez pas si vous doutez ». **Pour un dev solo assisté d'IA, raconter le développement est en soi un contenu marketing** : journaux de dev, livestreams d'agents qui construisent le jeu.
8. **Les joueurs créateurs au centre.** Éditeur de cartes, de rencontres et de sorts, et données moddables. Avec des agents qui génèrent du contenu, exposer les mêmes outils aux joueurs. Le précédent Hytale : 5 000 mods en 2 mois.
9. **Un modèle économique simple et stable** : jeu gratuit avec abonnement clair (à la M&M ou au RuneScape original), ou achat unique bas (environ 20 $) plus cosmétiques. Écrire la monétisation dans le marbre avant l'early access.
10. **Playtests gratuits, longs et publics avant de vendre** (M&M a construit sa base pendant des années de stress tests). Utiliser Discord et un build web jouable pour bâtir la communauté.
11. **Le PvP consenti** : arènes, tournois, territoires de guilde sur inscription. Jamais de gank imposé à un joueur PvE.

### À ÉVITER
- **Vendre du contenu non livré** (packs fondateurs avec terres, vaisseaux concepts, accès alpha à 500 $).
- **Les loyers sur des biens achetés** (terrains, maisons) : « ransom with better marketing ».
- **Lancer sur Steam en « 1.0 » ou en early access à prix plein trop tôt.** Les avis négatifs du jour 1 restent en tête de page pour toujours.
- **Les serveurs ouverts seulement le week-end** et les wipes à répétition sans compensation.
- **Les spin-offs** (battle royale d'Ashes, Ragnarok de CU) : un dev solo n'a qu'un seul jeu.
- **Censurer les critiques** sur les canaux officiels : c'est l'argument le plus dévastateur dans les avis.
- **Une profession ou un équipement liés à une zone** qui donnent l'impression de recommencer.
- **Le « tout en instance »** qui supprime la présence des autres.
- **Dépendre d'un investisseur ou d'un fondateur unique** sans réserve de trésorerie (Ashes : procès cloud de 850 k$). Pour nous : des coûts serveur faibles et prévisibles.

### Idées à voler
- **Le « Shared Source » de Hytale** : ouvrir le serveur aux joueurs licenciés pour le modding et les serveurs privés.
- **Les événements mondiaux à créneaux horaires** de Brighter Shores (parties de 30 joueurs), adaptés en « raids tactiques » à heure fixe.
- **L'essai gratuit permanent de 7 jours** (Pax Dei) plutôt qu'un free weekend.
- **La page publique des coûts** (M&M) et le bilan de lancement chiffré.
- **Le système de nodes d'Ashes en version réduite** : des villages qui évoluent selon l'activité des joueurs, idéal pour du contenu procédural généré par agents.
- **La « campagne saisonnière » de Crowfall** (mondes qui se terminent avec un gagnant), compatible avec une population faible : des saisons courtes avec classement.
- **Les compagnons et la gestion d'équipe en tour par tour** comme réponse structurelle au problème de population.
- **Le « sauvetage » comme récit** : la communauté adore soutenir un underdog honnête. Notre récit pourrait être « un dev solo + IA contre les géants », s'il est assumé et transparent.

---

## Zones d'ombre (non vérifié ou non trouvé)

- **Quota de recherche épuisé** : je n'ai pu utiliser aucun moteur de recherche. Pas d'accès aux transcripts YouTube (vidéos « pourquoi X a échoué »), à X/Twitter, aux forums JV.com, à 4chan /vg/, à Google Trends, à TwitchTracker. Les « voix des joueurs » viennent donc surtout des avis Steam et des forums MMORPG.com. **À compléter.**
- **Ashes of Creation** : prix exact de l'early access Steam (une question de joueur évoque 49,99 $, non confirmé) ; prix des clés Alpha Two ; état actuel des serveurs (SteamCharts montre 2 à 20 joueurs en moyenne après mars 2026, ce qui suggère des serveurs encore partiellement actifs ou un PTR) ; issue des procédures judiciaires.
- **Star Citizen** : nombre réel de joueurs actifs (inconnu, même selon Wikipedia) ; ventes 2025-2026 par événement (IAE, Invictus) ; effectifs 2026.
- **Crowfall** : acquéreur confirmé (Monumental, décembre 2021) ; chiffres officiels de joueurs toujours inconnus.
- **Corepunk** : pas de page Steam trouvée, pas de chiffres de joueurs, pas d'avis. À rechercher (statut 2025-2026, impact de la guerre en Ukraine sur un studio de Kharkiv : non vérifié).
- **Embers Adrift** : courbe SteamCharts indisponible (erreur 500) ; taille de l'équipe ; chiffres d'abonnés.
- **Camelot Unchained** : courbe SteamCharts indisponible (404).
- **Hytale** : aucun avis joueur direct collecté (jeu hors Steam) ; rétention réelle après le pic d'un million (inconnue) ; nombre de ventes officiel.
- **Monsters & Memories** : prix exact de l'abonnement (environ 15 $ par mois implicite) ; joueurs simultanés (graphiques en image non lisibles).
- **Brighter Shores** : nombre de ventes du Premium Pass ; taille de l'équipe Fen Research ; date des épisodes 3 et 4.
- **Les notes /10 sont des évaluations analytiques** construites à partir des sources joueurs citées, pas des métriques.

---

## Sources

**Données chiffrées (Steam, SteamCharts, API)**
- https://steamcharts.com/app/2791440 (Brighter Shores)
- https://steamcharts.com/app/1995520 (Pax Dei)
- https://steamcharts.com/app/4124950 (Ashes of Creation)
- https://store.steampowered.com/app/2791440/Brighter_Shores/
- https://store.steampowered.com/app/1995520/Pax_Dei/
- https://store.steampowered.com/app/4124950/Ashes_of_Creation/
- https://store.steampowered.com/app/3336530/Embers_Adrift/
- https://store.steampowered.com/app/3997970/Camelot_Unchained/
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2791440&count=180&maxlength=1200&feeds=steam_community_announcements
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4124950&count=30&maxlength=600
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1995520&count=60&maxlength=3000
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3336530&count=30&maxlength=800

**Avis joueurs Steam**
- https://steamcommunity.com/app/2791440/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/2791440/reviews/?browsefilter=mostrecent&l=english
- https://steamcommunity.com/app/4124950/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/1995520/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/3336530/reviews/?browsefilter=toprated&l=english
- https://steamcommunity.com/app/3997970/reviews/?browsefilter=toprated&l=english

**Forums de joueurs (MMORPG.com)**
- https://forums.mmorpg.com/categories/ashes-of-creation
- https://forums.mmorpg.com/discussion/508410/crunch-time-cutbacks-what-s-still-coming
- https://forums.mmorpg.com/discussion/509564/youtube-summary-huge-ashes-of-creation-scandal-duping-hacking-and-rmt-hit-early-access
- https://forums.mmorpg.com/discussion/509236/ashes-launching-into-early-access-on-steam-dooooom
- https://forums.mmorpg.com/discussion/506491/stephen-sharif-is-asked-why-do-you-hate-pve-players
- https://forums.mmorpg.com/categories/star-citizen
- https://forums.mmorpg.com/discussion/504339/star-citizen-s-2022-financials-offer-additional-information-about-investors-their-expected-return
- https://forums.mmorpg.com/discussion/495933/finally-proven-a-scam
- https://forums.mmorpg.com/discussion/423334/star-citizen-crowdfunding-milestones-discussion
- https://forums.mmorpg.com/categories/crowfall
- https://forums.mmorpg.com/discussion/494839/lazy-peon-takes-on-crowfall
- https://forums.mmorpg.com/discussion/494725/crowfall-paid-account-progression
- https://forums.mmorpg.com/discussion/495323/according-to-twitter-artcraft-entertainment-is-laying-people-off
- https://forums.mmorpg.com/categories/pax-dei

**Sites officiels des studios**
- https://hytale.com/news
- https://hytale.com/news/2025/11/hytale-is-saved
- https://hytale.com/news/2025/11/hytale-early-access-january-13-2026
- https://hytale.com/news/2026/1/hytale-is-finally-here
- https://hytale.com/news/2026/5/hytale-new-worlds-modding-contest-retrospective
- https://monstersandmemories.com/
- https://monstersandmemories.com/updates/early-access-launch-review
- https://monstersandmemories.com/updates/early-access-launch-october-1-2026
- https://monstersandmemories.com/team
- https://robertsspaceindustries.com/funding-goals
- https://starcitizen.tools/Funding

**Faits (encyclopédies et fiches, utilisés uniquement pour les dates et montants)**
- https://en.wikipedia.org/wiki/Hytale
- https://en.wikipedia.org/wiki/Brighter_Shores
- https://en.wikipedia.org/wiki/Ashes_of_Creation
- https://en.wikipedia.org/wiki/Star_Citizen
- https://en.wikipedia.org/wiki/Crowfall
- https://en.wikipedia.org/wiki/Camelot_Unchained
- https://en.wikipedia.org/wiki/Pax_Dei_(video_game)
- https://www.mmorpg.com/ashes-of-creation
- https://www.mmorpg.com/crowfall
- https://www.mmorpg.com/corepunk

---

## Vérification (2026-12-03)

Fact-check adversarial réalisé par relecture des sources primaires (WebFetch : Wikipedia pour les faits, SteamCharts, pages Steam, avis Steam « les plus utiles », API Steam News, hytale.com, monstersandmemories.com, MMORPG.com). Le moteur WebSearch n'était pas disponible (quota épuisé) ; aucune source Reddit ni ResetEra n'était présente dans le fichier, aucune n'a été ajoutée.

**Confirmé (inchangé)**
- Ashes of Creation : Kickstarter de plus de 3,25 M$ et plus de 19 000 backers ; Alpha 1 du 14 juillet 2021 réservée au pack à 500 $ ; early access Steam le 11 décembre 2025 ; pic SteamCharts de 27 859 ; 9 licenciements sur 250 le 22 janvier 2026 ; démission de Sharif le 31 janvier ; avis WARN de fermeture permanente (123 employés) ; retrait de la vente Steam le 2 février 2026 ; procès SADA de 850 000 $ ; accusation Caramanis (3,7 M$) ; garde des actifs confiée à une partie neutre (août 2026).
- Star Citizen : 300 M$ (juin 2020), 500 M$ (septembre 2022), 1 Md$ (mai 2026) ; Squadron 42 repoussé au T2 2027 (août 2026) ; ASA 2021 ; semaine de 7 jours avant la CitizenCon 2024 ; Calder 63,25 M$ ; Odin à 6,6 M$ en quelques minutes ; bundle à 27 000 $ (2018, référence Polygon) ; terrains virtuels 2017.
- Hytale : annulation le 23 juin 2025 ; rachat le 17 novembre 2025 ; retour au moteur legacy ; plus de 300 branches GitHub fusionnées ; plus de 30 puis 50 personnes ; early access le 13 janvier 2026 à 20 $ ; plus d'1 M de joueurs ; plus de 420 000 spectateurs Twitch ; plus de 5 000 mods et 20 M de téléchargements CurseForge ; Shared Source (juin 2026) ; précommandes ayant financé « au moins deux ans » (déclaration rapportée par Wikipedia) ; citations « If you don't feel comfortable pre-ordering, please don't », « very much unfinished and will be buggy for a while » et « Early access is our way of earning your trust, not asking for it » ; Chapitre I le 12 octobre 2026 ; Bergensten « very polished ».
- Brighter Shores : courbe SteamCharts complète (17 084 au pic, 102 de moyenne en novembre 2026) ; lettres officielles du 8 novembre 2024, 12 novembre 2024 (multiboxing), 9 janvier 2025, 21 juillet 2025, 9 et 17 février 2026 ; citations de Reimu, Viisum, Kuroth ; modèle F2P (épisodes 1-2 gratuits, 3-4 Premium) ; moteur Fenforge ; développement depuis 2016.
- Pax Dei : courbe SteamCharts (11 483 / 6 936) ; dates EA et 1.0 ; 29,99 € avec un mois de Premium ; 400 Grace par mois ; lettre du 13 février 2026 ; essai de 7 jours permanent (16 juillet 2026) ; 54 % global, 82 % récents ; citations de krzaq (4 692 votes), ManiacMalk, X_KAIN_X, badd455, Atursin, SirDankyDank.
- Camelot Unchained : Kickstarter de 2 232 933 $ et 14 873 backers ; environ 17 M$ (4,5 + 5 + 7,5) ; prêts PPP ; Ragnarok: Colossus (janvier 2020) ; Steam EA le 2 juin 2026 à 10,25 € ; 39 % sur 382 ; serveurs ouverts le week-end ; sortie d'EA visée en février 2027.
- Monsters & Memories : EA le 1er octobre 2026 (repoussé du 1er juin) ; prévisions de 10 000 à 15 000 abonnés (scénarios 5 000 à 30 000) ; marge brute de 82,1 % ; commissions de paiement en premier poste ; « We don't want to take your money until the game is live ».
- Crowfall : Kickstarter de 1 766 205 $ (objectif 800 k$) ; sortie le 6 juillet 2021 ; licenciements en septembre 2021 ; hors ligne le 22 novembre 2022.
- Corepunk : early access le 26 novembre 2024 avec 3 épisodes.

**Corrigé**
- Star Citizen : « Kickstarter (objectif 2 M$) » remplacé. Les 2 M$ étaient l'objectif de la campagne sur le site RSI ; le Kickstarter tournait en parallèle.
- Crowfall : « 7,2 M$ de financement participatif » est faux. 7,21 M$ est le financement total, dont 2,73 M$ de dons. L'acquéreur est désormais confirmé : Monumental, en décembre 2021.
- Pax Dei : la citation « empty tech demo of the UE5 engine » est de SirDankyDank, pas de SmellyHoleNum2. Ajout d'une nuance : la Grace du loyer de terrain se gagne en jeu depuis novembre 2025.
- Brighter Shores : la citation « gem of a game » est d'ArcX, pas d'EMharie. « too little too late » visait le Premium Pass. Le titre de presse « Please give it a chance » est marqué non vérifié.
- Ashes : les avis récents sont à 16 % (59 avis), pas 17 %. « Swiss cheese » visait le système de corruption PvP, pas la « sécurité ». « make failure hurt » est une paraphrase de Massively OP, pas une citation directe de Sharif. L'interdiction de tuer Asmongold et la présence dans le top des ventes Steam sont marquées non vérifiées.
- Monsters & Memories : « Tactical planning over high APM » n'est pas une citation ; elle est remplacée par la formule réelle du site. « bootstrapped » est introuvable sur le site. Les 36 000 abonnés sont un cumul depuis l'ouverture de la facturation en septembre, pas un chiffre « du premier mois d'octobre ». L'équipe compte 47 membres listés. Shawn était lead designer chez SOE sur plusieurs MMO, dont EverQuest.
- Star Citizen : les « 130 M$ de passif » sont en réalité un retour estimé pour les investisseurs ; le lien avec une option de vente n'est pas établi. Les 1 300 employés sont marqués non vérifiés.

**Ajouté**
- Embers Adrift : lancement initial le 15 octobre 2022 ; soft launch Steam le 29 avril 2025 puis lancement complet le 24 juin 2025 ; aucun revenu de juin 2024 à juin 2025.
- Ashes : suites judiciaires 2026 (fuite d'un registre en avril, une plainte rejetée le 4 mai, procédure fédérale en cours, plaintes d'anciens employés).
- Corepunk : fermeture des ventes de septembre 2024 due à la surdemande ; « MMORPG-MOBA hybrid » ; 350 quêtes ; sortie complète visée fin 2025 (statut 2026 non vérifié).

**Toujours non vérifié** : statut 2026 de Corepunk et sa présence sur Steam ; objectif exact du Kickstarter de Star Citizen ; effectifs de CIG ; « ventes Crowfall » et prêt de 30 M$ ; avis joueurs directs sur Hytale ; prix de l'abonnement M&M ; plusieurs citations de forum non relues une à une (Wargfoot, Drann, Kyleran, Nanfoodle, olepi, Asm0deus, Nilden, YashaX, BruceYee) et les citations d'avis Embers Adrift et Camelot Unchained.
