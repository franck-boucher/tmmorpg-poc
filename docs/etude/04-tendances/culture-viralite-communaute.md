# Culture joueur 2024-2026 : viralité, streaming, communauté, transparence

> **Périmètre** : comment un jeu devient viral et le reste entre 2023 et fin 2026 (short-form, Twitch/YouTube, démos, Steam Next Fest, wishlists, Discord, devlogs, studios transparents), ce qui détruit la confiance (promesses, silence, monétisation, IA), et ce que ça implique pour un tactical MMORPG solo-dev entièrement construit par des agents IA.
> **Période couverte** : 2016 (No Man's Sky, contre-exemple fondateur) → décembre 2026, avec un focus 2024-2026.
> **Méthode** : relevés chiffrés directs (SteamCharts, pages Steam, SullyGnome), avis Steam des joueurs les plus investis (classés « les plus utiles », avec heures de jeu), données d'enquête et de scraping de Chris Zukowski (How To Market A Game, blog de praticien qui publie ses jeux de données), faits factuels tirés de Wikipédia (dates, chiffres, communiqués). Aucune opinion n'est tirée de médias de review ni de Reddit/ResetEra.
> **Limite importante** : le budget de recherche web partagé (WebSearch) était épuisé au démarrage de cette mission. Tout le dossier a été construit par lecture directe d'URL (WebFetch). Conséquence : pas d'accès à X/Twitter, aux transcripts YouTube ni aux forums JV.com/Ankama (forum.ankama.com ne résout plus en DNS, dofus.com renvoie 403). La « voix des joueurs » provient donc surtout des avis Steam les plus utiles. Voir « Zones d'ombre ».
> **Date** : 3 décembre 2026.
> **Légende** : **[FAIT]** = chiffre ou événement vérifié et sourcé · **[OPINION MAJ.]** = opinion dominante chez les joueurs observés · **[OPINION MIN.]** = opinion présente mais minoritaire · **[ANALYSE]** = interprétation de l'auteur de ce dossier.

---

## TL;DR

1. **Le jeu reste le premier moteur de la viralité. Le marketing ne fait qu'amplifier.** Les trois succès indés de la « semaine de l'âge d'or » (juillet 2026) ont dépensé 0 à 200 $ en marketing. Leurs auteurs concluent qu'un mauvais concept ne se rattrape pas ([HTMAG](https://howtomarketagame.com/2026/08/18/the-week-of-the-golden-age/)). Le short-form est une « kindling », un petit bois d'allumage : 2 YouTube Shorts = 769 wishlists, alors qu'une démo bien placée = 36 946 ([HTMAG](https://howtomarketagame.com/2026/08/21/part-3-the-week-of-the-golden-age-how-many-dudes/)).
2. **La formule virale 2023-2026 est celle du « friendslop »** : coop à 4, chat de proximité, physique ridicule, prix ≤ 10-20 €, rendu low-fi. Exemples : Lethal Company (239k CCU), R.E.P.O. (267k), Peak (10 M de ventes en 2 mois, né d'une game jam d'un mois), Schedule I (455k CCU). Ces jeux sont **conçus pour produire des clips** : cris, échecs drôles, trahisons.
3. **Les pics viraux s'effondrent si le contenu ne suit pas.** Moyenne de novembre 2026 rapportée au mois record : Lethal Company 2,7 %, Schedule I 4,0 %, Peak 20 %. Chaque mise à jour majeure relance pourtant la courbe : Peak à 122k en août 2026, Helldivers 2 à 177k en septembre 2025, No Man's Sky à 93k en août 2025 ([SteamCharts](https://steamcharts.com/app/3527290)).
4. **Les wishlists restent le meilleur prédicteur des ventes (R² ≈ 0,72), mais elles sont dévaluées.** Entre 2023 et 2025, un jeu vend environ **2 fois moins d'unités par wishlist** sur son premier mois qu'en 2020-2022 ([HTMAG](https://howtomarketagame.com/2026/10/13/wishlist-inflation-is-real-but-they-are-still-important/)).
5. **Steam Next Fest est saturé, et l'IA y est massive.** L'édition d'octobre 2026 compte 7 240 jeux (+65 %). **35 % déclarent de l'IA, mais seulement 8 % du top 25.** Le **Tactical RPG atteint 50 % de jeux déclarant de l'IA, le Strategy RPG 54,5 %**. C'est notre genre, et c'est le plus pollué ([HTMAG](https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/)).
6. **L'IA générative est un risque réputationnel réel mais asymétrique.** Clair Obscur s'est vu retirer ses prix des Indie Game Awards pour une seule texture placeholder générée, sans dommage commercial ([Wikipédia](https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33)). Embark a réenregistré avec des humains une partie des voix TTS d'Arc Raiders ([Wikipédia](https://en.wikipedia.org/wiki/Arc_Raiders)). Un grand jeu survit à une polémique IA ; un jeu moyen « qui sent l'IA » est noyé dans le slop.
7. **L'IA rend aussi le clonage instantané** : 3 pages Steam (l'original et deux clones) en une semaine pour Needle in a Haystack, et un clone a dépassé l'original. Le premier à proposer une démo de qualité gagne. Un jeu se protège par un *hook* systémique, une DA distinctive et du contenu artisanal ([HTMAG](https://howtomarketagame.com/2026/10/28/ai-cloners-are-here-are-indie-devs-cooked/), [HTMAG](https://howtomarketagame.com/2026/11/11/how-clone-proof-is-your-game-4-signs-to-check/)).
8. **La transparence radicale est devenue un avantage compétitif.** OSRS fait voter chaque contenu (seuil de 70 %) et bat son record à 241k CCU en août 2025. Jagex supprime le Treasure Hunter de RS3 après 120 000 votes. Hytale ressuscite avec un patron qui dit que le jeu « n'est pas encore bon » (1 M+ de joueurs, 5 000 mods). Schedule I promet des mises à jour mensuelles et des sondages, et garde 97 % d'avis positifs.
9. **Ce qui tue la confiance** : promesses non tenues (No Man's Sky : -99 % de joueurs en 2 mois ; The Day Before, jeu le plus wishlisté de Steam fermé 4 jours après sa sortie), délais promis puis oubliés (Lethal Company : « finir en 6 mois », toujours en accès anticipé 3 ans plus tard), contraintes imposées après coup (PSN sur Helldivers 2 : plus de 84 000 avis négatifs cumulés au 4 mai 2024, 53 % des avis négatifs, recul de Sony en 48 h), monétisation agressive (Wakfu : « le jeu encourage trop à payer un abonnement »), triche et bots non traités (Arc Raiders : la triche est le 1er motif d'avis négatif).
10. **La rédemption est possible mais coûte des années de mises à jour gratuites.** No Man's Sky est passé d'un peak de 2 172 en octobre 2016 à 96 954 en 2018. L'avis le plus utile de 2026 : « greatest comeback in gaming ».
11. **Les records absolus de 2025 sont sur Roblox, pas sur Steam.** Grow a Garden, fait par un ado de 16 ans en environ 3 jours, atteint 22,3 M de joueurs simultanés grâce à des updates hebdomadaires, des objets limités qui obligent à être en ligne et des événements mis en scène entre créateurs ([Wikipédia](https://en.wikipedia.org/wiki/Grow_a_Garden)). La génération qui aura 15-25 ans entre 2027 et 2031 a été formée là.
12. **Pour nous** [ANALYSE] : le tactique au tour par tour est peu « clippable » par nature. Il faut fabriquer des moments partageables (combos spectaculaires, coop chaotique, trahisons, événements mondiaux votés), assumer une politique IA transparente avec une DA ultra distinctive, et miser sur un cycle démo + Next Fest + calendrier personnel + accès anticipé honnête avec des mises à jour régulières et votées.

---

## Chronologie & chiffres clés

| Date | Événement | Chiffre clé | Source |
|---|---|---|---|
| août 2016 | Lancement de No Man's Sky | 212 321 CCU puis 2 172 en octobre 2016 (-99 %) | [SteamCharts](https://steamcharts.com/app/275850) |
| fév. 2013 | Sondage de création d'OSRS | 449 351 votes | [Wikipédia](https://en.wikipedia.org/wiki/Old_School_RuneScape) |
| 2 mars 2011 | Record Dofus | 216 000 connexions simultanées | [Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus) |
| juin 2018 → juil. 2020 | Among Us : de 30-50 CCU au boom porté par Sodapoppin | 3,8 M de joueurs simultanés (sept. 2020) | [Wikipédia](https://en.wikipedia.org/wiki/Among_Us) |
| 18 sept. 2020 (pic Twitch mi-oct.) | Phasmophobia (accès anticipé à 14 $, reconnaissance vocale) | Top 5 Twitch mi-octobre 2020, près de 22 M de ventes en déc. 2024 | [Wikipédia](https://en.wikipedia.org/wiki/Phasmophobia_(video_game)) |
| oct. 2020 | Accès anticipé de BG3 | peak de 48 418 puis 2 405 en juin 2021 | [SteamCharts](https://steamcharts.com/app/1086940) |
| août 2023 | BG3 1.0 | 875 343 CCU | [SteamCharts](https://steamcharts.com/app/1086940) |
| oct.-déc. 2023 | Lethal Company (dev solo, environ 10 €) | 239 369 CCU, environ 10 M de ventes (estimation, janv. 2024) | [SteamCharts](https://steamcharts.com/app/1966720), [Wikipédia](https://en.wikipedia.org/wiki/Lethal_Company) |
| 7-11 déc. 2023 | The Day Before (le plus wishlisté de Steam en mai 2022) | -90 % de joueurs en 4 jours, studio fermé | [Wikipédia](https://en.wikipedia.org/wiki/The_Day_Before) |
| janv. 2024 | Palworld | 2 101 867 CCU puis environ 750k 15 jours plus tard | [Wikipédia](https://en.wikipedia.org/wiki/Palworld) |
| fév. 2024 | Helldivers 2 | 458 208 CCU | [SteamCharts](https://steamcharts.com/app/553850) |
| fév. 2024 | Balatro (solo) | 1 M $ en 8 h, 5 M de ventes en janv. 2025 | [Wikipédia](https://en.wikipedia.org/wiki/Balatro) |
| fév. 2024 | Suicide Squad KTJL | perte de 200 M $ | [Wikipédia](https://en.wikipedia.org/wiki/Suicide_Squad:_Kill_the_Justice_League) |
| 3-5 mai 2024 | Polémique PSN sur Helldivers 2 | plus de 84 000 avis négatifs cumulés au 4 mai (53 % négatifs), 177 territoires bloqués, recul de Sony en 48 h | [Wikipédia](https://en.wikipedia.org/wiki/Helldivers_2) |
| juin 2024 | Banana (clicker et objets échangeables) | 700k CCU, dont environ 2/3 de bots selon un dev | [Wikipédia](https://en.wikipedia.org/wiki/Banana_(2024_video_game)) |
| 23 août-6 sept. 2024 | Concord (40 $) | environ 700 CCU, environ 25 000 ventes, fermé en 2 semaines | [Wikipédia](https://en.wikipedia.org/wiki/Concord_(video_game)) |
| 3 déc. 2024 | Dofus 3 (Unity) | Metacritic joueurs 75/100 | [Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus) |
| déc. 2024 | Marvel Rivals (F2P, battle pass sans expiration) | 10 M de joueurs en 72 h, 644k CCU (janv. 2025) | [Wikipédia](https://en.wikipedia.org/wiki/Marvel_Rivals) |
| 12 fév. 2025 | Kickstarter de la saison 5 de Wakfu | objectif de 500 000 € atteint le jour même | [Wikipédia FR](https://fr.wikipedia.org/wiki/Wakfu_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e_d%27animation)) |
| 26 fév. 2025 | R.E.P.O. (environ 8 $, prix non vérifié) | 266 908 CCU (mars 2025) | [SteamCharts](https://steamcharts.com/app/3241660), [Wikipédia](https://en.wikipedia.org/wiki/R.E.P.O.) |
| mars-avr. 2025 | Schedule I (TVGS, accès anticipé à 19,50 €) | 455 652 CCU | [SteamCharts](https://steamcharts.com/app/3164500) |
| mars-août 2025 | Grow a Garden (Roblox) | 22,3 M CCU | [Wikipédia](https://en.wikipedia.org/wiki/Grow_a_Garden) |
| avr. 2025 | Clair Obscur | environ 30-40 personnes, < 10 M $ de budget, 8 M de ventes en avril 2026 | [Wikipédia](https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33) |
| juin 2025 | Peak (7,49 €, née d'une game jam d'un mois) | 1 M en une semaine, 10 M mi-août 2025 | [Wikipédia](https://en.wikipedia.org/wiki/Peak_(video_game)) |
| 23 juin 2025 | Annulation de Hytale par Riot | – | [Wikipédia](https://en.wikipedia.org/wiki/Hytale) |
| août 2025 | Record OSRS | 241 016 CCU (chiffre GameSpot du 3 août ; Jagex confirme > 240k sans publier sa donnée) | [Wikipédia](https://en.wikipedia.org/wiki/Old_School_RuneScape) |
| sept. 2025 | Silksong | environ 4,8 M de wishlists au 15 août 2025 (jeu le plus wishlisté de Steam à ce moment, pas un record « historique » attesté), > 500k CCU | [Wikipédia](https://en.wikipedia.org/wiki/Hollow_Knight:_Silksong) |
| sept. 2025 | Megabonk (solo) | 1 M en 2 semaines, 117k CCU | [Wikipédia](https://en.wikipedia.org/wiki/Megabonk) |
| oct. 2025 | Dispatch (épisodes hebdomadaires, streamers au casting) | 1 M en 10 jours, 5 M+ au total | [Wikipédia](https://en.wikipedia.org/wiki/Dispatch_(video_game)) |
| oct. 2025 | Arc Raiders (40 $, voix TTS) | 14 M de ventes en fév. 2026 | [Wikipédia](https://en.wikipedia.org/wiki/Arc_Raiders) |
| 20 déc. 2025 | Retrait des prix IGA de Clair Obscur (texture IA) | 2 prix retirés | [Wikipédia](https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33) |
| 13 janv. 2026 | Accès anticipé de Hytale (20 $) | 1 M+ de joueurs, 420k viewers Twitch | [Wikipédia](https://en.wikipedia.org/wiki/Hytale) |
| 19 janv. 2026 | Treasure Hunter retiré de RS3 | après plus de 120 000 votes | [Wikipédia](https://en.wikipedia.org/wiki/RuneScape) |
| juil. 2026 | « Semaine de l'âge d'or » (Orc Problem, Bills Must Be Paid, How Many Dudes?) | 200k à 330k unités en environ 20 jours | [HTMAG](https://howtomarketagame.com/2026/08/18/the-week-of-the-golden-age/) |
| oct. 2026 | Next Fest | 7 240 jeux, 35 % déclarant de l'IA | [HTMAG](https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/) |

---

## Analyse détaillée

### 1. La mécanique de la viralité 2024-2026 : l'entonnoir réel

**[FAIT] Les données de praticiens (Chris Zukowski, How To Market A Game)**
- **Seuils de wishlists** : l'objectif « classique » de lancement est de **5 000 à 7 000 wishlists** (article de 2022 mis à jour en juin 2026). La pub payante rapporte environ **1 wishlist par dollar** et un festival tiers environ **1 000 à 3 000** ([HTMAG](https://howtomarketagame.com/2022/09/26/how-many-wishlists-should-i-have-when-i-launch-my-game/)).
- Sur Popular Upcoming, le tier Diamond demande 300 000 wishlists ou plus. Le calendrier personnel (introduit mi-2026) a un **CTR de 31 à 34 %, contre 0,8 à 1,6 %** pour Popular Upcoming : il est devenu le meilleur levier de visibilité avant la sortie. **Nuance** : ces CTR viennent des données de **deux développeurs seulement** (Focus Grove 33,83 %, Starforged Legacy 31,26 %), recueillies alors que l'outil existait depuis moins d'un mois ([même source](https://howtomarketagame.com/2022/09/26/how-many-wishlists-should-i-have-when-i-launch-my-game/)).
- Le ratio courant est de **10 wishlists pour 1 follower Steam**, mais il monte à **environ 40:1 pour le friendslop**. Ces jeux sont wishlistés en masse par des publics occasionnels (même source).
- **Inflation des wishlists** : sur 160 jeux, ceux de 2023-2025 vendent environ **moitié moins d'unités par wishlist** sur leur premier mois que ceux de 2020-2022. Causes probables : wishlist en un clic depuis le survol, multiplication des festivals, développeurs qui « farment » les wishlists. La corrélation reste pourtant forte : **R² de 0,72 (log-log) et Spearman de 0,87** ([HTMAG](https://howtomarketagame.com/2026/10/13/wishlist-inflation-is-real-but-they-are-still-important/)).

**[FAIT] Trois études de cas de juillet 2026 (les meilleures données publiques disponibles)**

| Jeu | Équipe / durée de dev | Budget marketing | Leviers | Wishlists au lancement | Ventes |
|---|---|---|---|---|---|
| Sir, We Have an Orc Problem | 2 devs, environ 4 mois | 200 $ | Short-form quotidien de 10-15 min/jour, viral avant même la page Steam ; playtest repris par un YouTubeur ; Next Fest = +18 000 WL | environ 150 000 | 200 000 unités en 20 jours, 361 657 $ brut en 24 h |
| Bills Must Be Paid | 2 devs, 7 mois (janv.-juil. 2026) | 200 $ de pubs Reddit = **19 wishlists** suivies | Démo du 21 avril (tournant), capsule très cliquable, date fixée le 13 juin, soit environ 1,5 mois avant le lancement du 29 juillet, Next Fest = +7 000 (entré avec 15 623) | 61 000+ | 330 000 unités en 20 jours |
| How Many Dudes? | 7 devs, 1 an « jour pour jour » | n.c. | Prototype de game jam, **démo lancée pendant les soldes d'hiver = 36 946 WL** (24 jours en New & Trending Free), Next Fest = +15 800 | 308 000 | environ 242 000 unités |

Sources : [partie 1](https://howtomarketagame.com/2026/08/18/the-week-of-the-golden-age/), [partie 2](https://howtomarketagame.com/2026/08/20/part-2-the-week-of-the-golden-age/), [partie 3](https://howtomarketagame.com/2026/08/21/part-3-the-week-of-the-golden-age-how-many-dudes/).

**Enseignements tirés par leurs auteurs [OPINION de praticiens, convergente]** :
- « Really it's the game » (Zukowski, partie 1) : le marketing amplifie, il ne crée pas. *(Correction : la formule « The game is the main driver », présentée auparavant comme une citation, ne figure pas dans les articles.)*
- Le développeur de Bills Must Be Paid résume : sans bonne idée de base, ni le polish ni le marketing ne compensent. Son jeu précédent, avec le même plan marketing, avait floppé (1 100 WL avant le Next Fest).
- Le short-form est un « sugar high » s'il n'est pas connecté à un temps fort : démo, festival ou lancement.
- **Il ne faut pas paniquer sur un démarrage lent.** How Many Dudes? avait 422 wishlists 2 semaines après l'annonce, puis 308 000 au lancement.
- Une démo est indispensable : c'est elle qui débloque les widgets de visibilité de Steam, même si la plupart des wishlisteurs ne la jouent jamais.
- La durée médiane de jeu sur la démo est un bon signal : 1 h 26 pour Orc Problem, 2 h 02 pour Dudes (tier diamond), 36 min pour Bills.

**[FAIT] Règles du Next Fest** ([Steamworks](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest)) : **un seul Next Fest par jeu**, démo publique obligatoire, accès anticipé autorisé s'il n'est pas encore sorti. Les premiers jours la mise en avant est aléatoire, puis personnalisée selon les performances. Les démos les plus jouées sont mises en avant à la fin. Valve déconseille de retirer la démo après le festival, car les joueurs le vivent mal.

**[FAIT] L'état du Next Fest d'octobre 2026** ([HTMAG](https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/)) :
- 7 240 jeux, soit +65,2 % par rapport à l'édition de juin 2026. Les démos Next Fest couvrent 33,6 % des sorties Steam en 2024, 38,2 % en 2025 et environ 51,7 % prévus en 2026 (sur une projection de 29 300 sorties).
- **Taux de déclaration IA : 34,6 % au global (2 502 jeux) ; 8 % dans le top 25 (2 jeux), 12 % pour les rangs 26-50, 26 % pour les rangs 51-100 et 35 % pour le reste.** Les plateformers sont les moins concernés (2D : 17,9 %). Déclarations auto-rapportées ; Valve n'exige pas de déclarer les outils de code.
- **Les sous-genres les plus « IA » sont exactement le nôtre : Strategy RPG 54,5 %, RTS 50,4 %, Tactical RPG 50,0 %.**
- Le top 25 avait une médiane de **5 519 followers avant le festival** (environ 55 000 WL), contre 15 pour les rangs 101+. **Le festival récompense ceux qui arrivent déjà avec une audience.**

### 2. Le « friendslop » et les jeux pensés pour le clip (2023-2026)

**Contexte et chiffres [FAIT]**
- **Définition** : coop à faible barrière d'entrée, chat de proximité (parfois avec lip-sync), physique, graphismes low-fi, prix ≤ 20 $, souvent injouable en solo. L'ancêtre est Among Us ; le terme s'est popularisé avec Peak en 2025 ([Wikipédia](https://en.wikipedia.org/wiki/Friendslop)).
- **Lethal Company** : un dev solo ancien de Roblox, environ 10 €, sorti le 23/10/2023. Il est passé de 4 023 CCU en octobre à 184 015 en novembre puis 239 369 en décembre 2023. Il a remporté le Stream Game of the Year aux Streamer Awards (février 2024) et le Golden Joystick du meilleur jeu en accès anticipé (novembre 2024) ([SteamCharts](https://steamcharts.com/app/1966720), [Wikipédia](https://en.wikipedia.org/wiki/Lethal_Company)).
- **Peak** : né d'une **game jam d'un mois** en février 2025, Aggro Crab et Landfall, 7,49 €. 100k ventes en 24 h, 1 M en une semaine, 5 M en un mois, 10 M mi-août 2025. Il a ensuite multiplié les collabs : merch, concert in-game avec bbno$, skin Fortnite ([Wikipédia](https://en.wikipedia.org/wiki/Peak_(video_game))). Pic historique Steam : **169 910 CCU en août 2025** (mise à jour Mesa) ([SteamCharts](https://steamcharts.com/app/3527290)). Ses avis Steam sont à 95 % positifs sur environ 151 600 (anglais), et il a remporté le Steam Award « Better With Friends » 2025 ([Steam](https://store.steampowered.com/app/3527290/PEAK/)).
- **R.E.P.O.** : environ 8 $ (non vérifié), accès anticipé le 26/02/2025, **266 908 CCU en mars 2025** selon SteamCharts (le chiffre « environ 230k le premier week-end » de Wikipédia est marqué « citation needed ») ([SteamCharts](https://steamcharts.com/app/3241660)), jeu payant le plus rentable de Steam la semaine du 11 au 18 mars 2025 ([Wikipédia](https://en.wikipedia.org/wiki/R.E.P.O.)).
- **Schedule I** : TVGS (un développeur nommé Tyler), Unity, accès anticipé le 24/03/2025 à 19,50 €. 455 652 CCU en avril 2025 ; il a dépassé GTA V et Monster Hunter Wilds en nombre de joueurs. Wikipédia attribue explicitement son succès à « Twitch et TikTok » ([Wikipédia](https://en.wikipedia.org/wiki/Schedule_I_(video_game)), [SteamCharts](https://steamcharts.com/app/3164500)).
- **Phasmophobia** (accès anticipé le 18/09/2020 à 14 $) : la reconnaissance vocale, avec un fantôme qui réagit aux mots prononcés, a créé des moments de stream uniques. Il est entré dans le top 5 Twitch à la mi-octobre 2020 (6e sur l'ensemble du mois) et a vendu près de 22 M d'exemplaires en décembre 2024 ([Wikipédia](https://en.wikipedia.org/wiki/Phasmophobia_(video_game))).
- **Among Us** : de 30-50 CCU après sa sortie en 2018 à 3,8 M de joueurs simultanés en septembre 2020. Le boom est parti de créateurs coréens et brésiliens, puis de Sodapoppin (juillet 2020), puis de xQc, Pokimane et PewDiePie. Un stream politique a attiré environ 700k viewers ([Wikipédia](https://en.wikipedia.org/wiki/Among_Us)). **Un jeu peut exploser 2 ans après sa sortie si un streamer l'adopte.**

**Pourquoi ça marche [ANALYSE, appuyée par les faits ci-dessus]**
1. **Le jeu génère son propre contenu** : la voix de proximité et la physique produisent des moments imprévisibles, drôles et courts, donc des clips de 15-60 s parfaits pour TikTok et Shorts.
2. **Prix d'impulsion** : à 7-10 €, « achète-le pour qu'on joue ce soir » est une décision immédiate dans un groupe d'amis. **Chaque joueur recrute 3 amis.**
3. **Le spectateur comprend en 3 secondes** : lisibilité visuelle, enjeu simple (survivre, grimper, livrer).
4. **Le stream sert de pub** : en regardant un streamer, on a envie d'y jouer avec ses propres amis.

**Les limites [FAIT puis OPINION]**
- **Rétention** : moyenne de novembre 2026 rapportée au mois record (calcul de l'auteur sur [SteamCharts](https://steamcharts.com)) :
  - Lethal Company : 2 872 / 107 897, soit **2,7 %** ;
  - Schedule I : 7 211 / 178 927, soit **4,0 %** ;
  - Peak : 12 950 / 64 798, soit **20 %**.
- **Peak conserve le mieux grâce à ses mises à jour** : Mesa (août 2025), Roots (novembre 2025) et The Final Ascent (août 2026), qui a relancé le jeu à 122 714 CCU.
- **Voix des joueurs (Steam, avis négatifs les plus utiles sur Lethal Company)** [OPINION MAJ. parmi les négatifs] :
  - « Dev abandoned the game after making millions. » (96,5 h) ;
  - les lobbies publics sont introuvables, le jeu ne vaut que « unless you have friends who also have lethal » (144,7 h) ;
  - pas d'endgame, le quota finit toujours chaque partie (87,1 h) ;
  - chaque update rend le jeu plus dur et casse les mods (1 035,9 h).

  Le développeur avait écrit sur la page Steam : « I plan to finish it within 6 months » ([Steam](https://store.steampowered.com/app/1966720/Lethal_Company/)). Le jeu est toujours en accès anticipé 3 ans plus tard. Sa note récente est de 91 %, contre 97 % en global.
- **Le terme lui-même** : à l'origine surtout péjoratif (jeux « cash-in »), il est devenu descriptif après Peak. La plupart des développeurs l'assument (le community lead d'Aggro Crab l'accueille, Panic Stations! l'utilise dans son marketing) ; Stuart Gillespie-Cook (House House) objecte que « slop » connote la négligence ([Wikipédia](https://en.wikipedia.org/wiki/Friendslop)). [OPINION MIN.] Certains joueurs l'emploient encore pour dénoncer des « cash-ins ».

**Tableau des piliers : friendslop type (Lethal Company / Peak / Schedule I)** [notes = évaluation de l'auteur]

| Pilier | Note /10 | Tire vers le haut | Tire vers le bas |
|---|---|---|---|
| DA & graphismes | 6 | Low-fi lisible, personnages « googly-eyed » mémorables | Style devenu une convention clonable |
| Level design & monde | 6 | Petites cartes rejouables | Peu de variété à long terme |
| Game design global | 8 | Boucle courte et claire | Profondeur limitée |
| Mécaniques cœur | 8 | Voix de proximité et physique émergente | Lassitude après 30-50 h |
| Équilibrage | 5 | Le chaos est accepté | Difficulté qui grimpe (Lethal) |
| Contenu & rythme des MAJ | 5 (Lethal 3, Peak 7, Schedule I 7) | MAJ = pics | Silence = mort lente |
| Progression & endgame | 4 | Runs courts | « no ending » |
| Histoire | 3 | Lore implicite et memeable | Quasi absente |
| Univers & identité | 7 | Ton absurde et reconnaissable | Facile à imiter |
| Technique | 6 | Unity léger, tourne partout | Bugs d'accès anticipé |
| Audio | 7 | La voix des joueurs EST l'audio | – |
| Monétisation | 9 | Achat unique bon marché, zéro MTX | Pas de revenu récurrent |
| Social | 10 | Le cœur du produit | Dépendance aux amis |
| Gestion live & com | 5 (variable) | Schedule I : sondages, mensuel | Lethal : promesses de délai |
| Onboarding | 9 | Compris en 3 min | – |
| Business & timing | 10 | Prix d'impulsion, effet streamer | Courbe en cloche |

### 3. Devs proches, transparents, et communautés qui votent

#### 3a. OSRS / Jagex : la démocratie comme produit

- **[FAIT] Origine** : un sondage de 449 351 votes en 2013 a mené au lancement d'OSRS avec la promesse que les joueurs voteraient les contenus. Le seuil est passé de 75 % à 70 % en 2022.
- **[FAIT] Résultats** : record de plus de 240 000 joueurs simultanés en août 2025 (241 016 le 3 août selon GameSpot ; Jagex a confirmé le record sans publier son propre chiffre). Sailing, premier nouveau skill (novembre 2025), a été voté par la communauté ([Wikipédia](https://en.wikipedia.org/wiki/Old_School_RuneScape)).
- **[FAIT] Monétisation retoquée par les joueurs** : en 2019, des promotions de partenariat ont provoqué une levée de boucliers. Jagex a interrompu les sondages et déclaré qu'il n'ajouterait pas de microtransactions à OSRS.
- **[FAIT] RS3, le contre-modèle puis la réconciliation** :
  - en 2012, des spins payants sont introduits alors que le PDG avait qualifié les microtransactions de « stealth tax » ;
  - en 2014 arrive le Treasure Hunter, assimilé à une loot box ;
  - **en novembre 2025, plus de 120 000 votes réclament sa suppression. Il disparaît le 19/01/2026, avec le retrait de 225 objets d'XP directe** ([Wikipédia](https://en.wikipedia.org/wiki/RuneScape)).
- [ANALYSE] **Le vote crée de l'appartenance.** Le joueur se sent copropriétaire du jeu et le défend contre ses détracteurs. C'est la meilleure assurance anti-« trahison ».

#### 3b. Larian / BG3 : l'accès anticipé comme laboratoire

- **[FAIT]** Accès anticipé du 6/10/2020 au 3/08/2023 (l'introduction de l'article Wikipédia indique à tort août 2020). Le peak est passé de 48 418 au lancement à 2 405 en juin 2021, puis a atteint 875 343 à la 1.0 ([SteamCharts](https://steamcharts.com/app/1086940)). Plus de 2,5 M de joueurs en accès anticipé ont financé le studio.
- **[FAIT] La communauté a modelé le jeu** : Halsin, non recrutable pendant l'accès anticipé, est devenu un compagnon après l'accueil des joueurs, et l'hostilité de Shadowheart et Lae'zel a été réduite. Après la sortie, 8 patchs (le dernier en avril 2025) ont ajouté du contenu gratuit, dont des subclasses, une photo mode et du crossplay (détail des contenus non revérifié) ; le jeu a passé 20 M d'exemplaires fin 2025 ([Wikipédia](https://en.wikipedia.org/wiki/Baldur%27s_Gate_3)).
- **[FAIT]** Les avis Steam de l'accès anticipé sont tombés sous 75 %, ce que Vincke a qualifié de « disaster ».
- **[ANALYSE] Un accès anticipé « creux » en nombre de joueurs n'est pas un échec.** C'est un laboratoire. Le lancement 1.0 est l'événement qui compte.

#### 3c. Schedule I : la promesse modeste et tenue

- **[FAIT]** Le texte d'accès anticipé annonce environ 2 ans d'accès anticipé (sortie au T4 2027), des **mises à jour mensuelles**, des retours via forums et Discord, et des **sondages sur la prochaine étape** ([Steam](https://store.steampowered.com/app/3164500/Schedule_I/)).
- **[FAIT]** 97 % d'avis positifs sur 206 089 en global et 97 % en récent, 20 mois après la sortie.
- **Voix des joueurs (Steam, avis positifs les plus utiles)** :
  - « I have already gotten my money's worth already » (109 h) ;
  - « feel like I'm the one who robbed the devs » (107 h) ;
  - « this game NEEDS steam workshop » (20,8 h) ;
  - un joueur espère que le dev « continues to add more depth » (49,9 h) ([Steam](https://steamcommunity.com/app/3164500/positivereviews/?browsefilter=toprated&filterLanguage=english)).

  [OPINION MAJ.] Le sentiment d'« affaire » (rapport prix/heures) et l'attente de mods dominent.

#### 3d. Hytale : la résurrection par l'honnêteté (2025-2026)

- **[FAIT] Le contexte** : trailer à 31 M de vues en un mois (2018), rachat par Riot (2020), **annulation le 23 juin 2025**, rachat par le cofondateur Simon Collins-Laflamme le 17 novembre 2025, réembauche de 30 développeurs.
- **[FAIT] Le lancement** : accès anticipé le 13 janvier 2026 à 20 $, **hors Steam, parce que le jeu est jugé « pas fini »**. Le jeu a dépassé 1 M de joueurs et culminé à 420 000 viewers sur Twitch.
- **[FAIT] Les mods** : mods côté serveur (Java), licence qui autorise la monétisation des mods, **plus de 5 000 mods et 20 M de téléchargements en mars 2026**, concours doté de 100 000 $. Le 23 juin 2026, le studio **annonce** le programme « Hytale Shared Source » : code serveur, protocole et assets seront publiés sur GitHub pour les joueurs sous licence ([Wikipédia](https://en.wikipedia.org/wiki/Hytale)).
- **[FAIT]** Le patron a dit publiquement que le jeu « isn't good yet » et a cadré l'accès anticipé autour de cet aveu.
- [ANALYSE] **Avouer l'état réel du jeu désarme la critique.** Les précommandes devaient financer au moins 2 ans de développement. La plateforme de création (serveurs, mods) remplace le contenu que la petite équipe ne peut pas produire.

#### 3e. Les créateurs solo comme marque

- **Stardew Valley** : ConcernedApe seul pendant environ 5 ans, plus de 50 M de ventes en février 2026 (dont 26 M sur PC), update 1.6 en mars 2024 sur PC (gratuite pour les possesseurs du jeu ; la gratuité n'est pas précisée par la source consultée) ([Wikipédia](https://en.wikipedia.org/wiki/Stardew_Valley)).
- **Balatro** : LocalThunk, solo et anonyme. Il a retiré sa démo le 1er janvier 2024 puis l'a relancée le 25 janvier avec environ 40 nouveaux Jokers, en annonçant en même temps la date de sortie. Le jeu a fait 1 M $ en 8 h. Ses 4 updates cosmétiques « Friends of Jimbo » étaient gratuites et faites en crossover avec d'autres jeux. **En septembre 2025, il a reporté sine die une grosse update pour éviter le crunch**, et la communauté l'a accepté. Il utilise aussi sa notoriété pour promouvoir d'autres indés (« Golden Thunk Awards ») ([Wikipédia](https://en.wikipedia.org/wiki/Balatro)).
- **Megabonk** : solo, 1 M de ventes en 2 semaines. **Il a retiré son jeu de la catégorie « Best Debut Indie » des Game Awards 2025** parce qu'il avait déjà publié des jeux sous d'autres noms ([Wikipédia](https://en.wikipedia.org/wiki/Megabonk)). [ANALYSE] Ce geste d'intégrité a renforcé son capital sympathie.

[ANALYSE] **Le récit « un humain seul contre l'industrie » est un aimant.** Pour nous, le récit « un humain seul avec une armée d'agents IA » est **à double tranchant** (voir section 5).

### 4. Ce qui tue la confiance (et ce qui la rachète)

#### 4a. Promesses non tenues : No Man's Sky (2016) → rédemption

- **[FAIT] La chute** : 212 321 CCU au lancement, sous 23 000 en une semaine, 2 172 en octobre 2016. Des fonctionnalités annoncées (multijoueur) manquaient, et le studio est resté silencieux pendant des mois ([Wikipédia](https://en.wikipedia.org/wiki/No_Man%27s_Sky), [SteamCharts](https://steamcharts.com/app/275850)).
- **[FAIT] La reconstruction** : Sean Murray adopte la politique de **ne plus rien annoncer avant que ce soit presque prêt**. Suivent plus de 10 grosses mises à jour gratuites : Foundation, Next (96 954 CCU en 2018), Beyond, puis Voyagers (93 195 CCU en août 2025, le plus haut depuis le lancement).
- **Voix des joueurs (Steam, avis positifs les plus utiles)** :
  - « greatest comeback in gaming » (148 h) ;
  - « Thank you for not giving up. » (305 h) ;
  - un joueur salue le choix de continuer à améliorer le jeu plutôt que d'encaisser et partir, et qualifie Murray de « damn good game developer and team leader » (40 h) ([Steam](https://steamcommunity.com/app/275850/positivereviews/?browsefilter=toprated&filterLanguage=english)).

#### 4b. Hype sans produit : The Day Before (2023)

- **[FAIT]** Jeu le plus wishlisté de Steam en mai 2022. Il change de moteur (Unreal Engine 4 → 5, annoncé en mai 2022), se présente comme MMO mais sort comme un extraction shooter, accumule des avis « Overwhelmingly Negative », perd environ 75 % de ses joueurs en 2 jours et 90 % en 4 jours, et le studio ferme 4 jours après la sortie ([Wikipédia](https://en.wikipedia.org/wiki/The_Day_Before)).
- [ANALYSE] **Les wishlists mesurent l'intérêt, pas la confiance.** Une hype sans démo jouable est un passif, pas un actif.

#### 4c. Imposer des contraintes après coup : Helldivers 2 et le PSN (mai 2024)

- **[FAIT]** Le 3 mai 2024, Sony impose un compte PSN. Le jeu est retiré de la vente dans 177 territoires sans PSN ; au 4 mai, il cumule **plus de 84 000 avis négatifs** (53 % des avis négatifs). Sony recule le 5 mai ; les restrictions régionales ne sont levées que le 14 juin 2025. La moyenne de joueurs chute de 54 % en mai 2024, sans doute aussi par usure naturelle ([Wikipédia](https://en.wikipedia.org/wiki/Helldivers_2), [SteamCharts](https://steamcharts.com/app/553850)).
- **[FAIT] Ce qui a sauvé le jeu** : des **Major Orders**, une narration pilotée par un « game master » où la communauté choisit (par exemple sauver des enfants plutôt qu'obtenir une arme, suivi d'un don réel de 4 311 $), et des Warbonds qui n'expirent jamais. Le jeu a dépassé 19 M de ventes en octobre 2025 (12,6 M sur Steam, 5,4 M sur PS5, 1,4 M sur Xbox), environ 20 M et plus de 700 M $ de revenus selon une estimation Alinea Analytics de janvier 2026, avec des remontées à chaque mise à jour (163k en mai 2025, 177k en septembre 2025, 171k en février 2026, 145k en août 2026).
- **Voix des joueurs (Steam, avis négatifs les plus utiles, novembre 2026)** [OPINION MAJ. parmi les négatifs] :
  - un vétéran de 607 h compare l'approche d'équilibrage à « a monkey's paw » et rappelle : « They promised to communicate better in May 2026 » ;
  - un autre résume : « Arrowhead accidentally made a really fun game » et a passé presque trois ans à « réparer cette erreur » (222 h) ([Steam](https://steamcommunity.com/app/553850/negativereviews/?browsefilter=toprated&filterLanguage=english)).
- [ANALYSE] **Les nerfs du fun (nerfs d'armes en PvE) et les promesses de communication non suivies d'effet usent la confiance plus durablement qu'une crise ponctuelle.**

#### 4d. Le live-service cynique : Concord, Suicide Squad, Skull and Bones

- **Concord** : 40 $ dans un genre F2P, sorti le 23/08/2024, environ 700 CCU sur Steam, environ 25 000 ventes estimées en une semaine (10 000 Steam, 15 000 PlayStation), serveurs coupés le 6/09/2024 avec remboursement intégral, studio Firewalk fermé le 29/10/2024 ([Wikipédia](https://en.wikipedia.org/wiki/Concord_(video_game))).
- **Suicide Squad** : perte de 200 M $ déclarée par Warner Bros. en mai 2024, connexion permanente (mode hors ligne ajouté seulement en décembre 2024), battle pass, support arrêté en janvier 2025 ([Wikipédia](https://en.wikipedia.org/wiki/Suicide_Squad:_Kill_the_Justice_League)).
- **Skull and Bones** : environ 10 ans de développement (2013 → février 2024), environ 200 M $ selon CNBC, vendu 70 $ et qualifié de « quadruple-A game » par Yves Guillemot pour justifier le prix ([Wikipédia](https://en.wikipedia.org/wiki/Skull_and_Bones_(video_game))).
- [ANALYSE] **Les joueurs flairent le produit conçu pour monétiser plutôt que pour amuser.** Le contre-exemple est Marvel Rivals : F2P, tous les héros gratuits, **battle pass sans expiration**, 10 M de joueurs en 72 h. Même NetEase a dû s'excuser, dès l'alpha de mai 2024, pour une clause de non-dénigrement dans son contrat créateurs ([Wikipédia](https://en.wikipedia.org/wiki/Marvel_Rivals)).

#### 4e. Le cas Ankama (pour mémoire, voir le dossier 01-ankama)

- **[FAIT]** Record de 216 000 connexions simultanées sur Dofus en 2011. Les fusions de serveurs sont décrites comme une illusion de population. Bots, multicompte et économie dégradée sont des griefs récurrents. Le tweet d'Anthony Roux en 2018 sur l'arrêt de l'abonnement a dû être démenti. Les serveurs Héroïque ont fermé en 2021 faute de joueurs ([Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus)).
- **[FAIT]** La communauté reste capable de mobilisation massive : l'objectif Kickstarter de 500 000 € pour la saison 5 de Wakfu a été atteint le jour du lancement, le 12/02/2025 ([Wikipédia FR](https://fr.wikipedia.org/wiki/Wakfu_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e_d%27animation))).
- **[FAIT] Wakfu sur Steam** : « Mixed », 68 % positifs sur 4 097 avis anglais (récents : « Mostly Positive », 75 % sur 58) ; pic historique de 4 046 CCU (septembre 2014) ; environ 190-290 joueurs en moyenne mensuelle en 2026, avec un pic à 836 en novembre 2026 ([Steam](https://store.steampowered.com/app/215080/WAKFU/), [SteamCharts](https://steamcharts.com/app/215080)).
- **Voix des joueurs (Steam FR, avis négatifs les plus utiles)** [OPINION MAJ. parmi les négatifs] :
  - un joueur de 2 448 h « ne le recommande plus à qui que ce soit » et cite un lore incohérent et un PvP déséquilibré « assumé » ;
  - l'abonnement est jugé trop poussé : « le jeu encourage trop grandement à payé un abonnement » (185 h) ;
  - un autre accuse l'éditeur sur la gestion des achats : « vous êtes des voleurs » (113 h) ;
  - les donjons haut niveau sont déserts : « oubliez les donjons au dessus du level 150+ » (1 260 h), et même le donjon adapté au niveau 100-125 est presque vide (2 448 h) ;
  - griefs d'onboarding absents de la version précédente du dossier : inscription complexe et **photo de carte d'identité exigée pour supprimer son compte** (1,7 h, 2e avis le plus utile), launcher Ankama qui ne lance pas le jeu (10,9 h), jeu « absolument PAS SOLO-FRIENDLY » (1,2 h), support jugé « nul » (1 895 h) ([Steam](https://steamcommunity.com/app/215080/negativereviews/?browsefilter=toprated&filterLanguage=french)).

#### 4f. Triche, bots et économies artificielles

- **Arc Raiders** : 8 des 10 avis négatifs les plus utiles évoquent la triche (le 2e porte plutôt sur la conception PvE/PvP, « a game fighting against itself »). Le premier, avec 6 235 votes « utile », dit : « Giving cheaters 3 chances is a joke » (128 h). Un autre avertit : « Don't wait until the community becomes too small to recover » (357 h). Les joueurs reprochent aussi un manque de direction (« nobody steering the ship », 809 h) et des annonces faites sur Discord ou en interview plutôt qu'en jeu (non revérifié) ([Steam](https://steamcommunity.com/app/1808500/negativereviews/?browsefilter=toprated&filterLanguage=english)).
- **Arc Raiders** : en mai 2026, Embark annonce 2 grosses mises à jour par an, ce qui mécontente les fans ([Wikipédia](https://en.wikipedia.org/wiki/Arc_Raiders)).
- **Banana** : 700k CCU, dont **environ 2/3 de bots** selon un développeur, sur une économie d'objets échangeables contre de l'argent réel ([Wikipédia](https://en.wikipedia.org/wiki/Banana_(2024_video_game))). **Tout objet à valeur monétaire attire les fermes de bots**, et c'est la plaie historique de Dofus.
- **Grow a Garden** : soupçons de comptes gonflés, accusation retirée mais « surge » de créations de comptes constaté ([Wikipédia](https://en.wikipedia.org/wiki/Grow_a_Garden)).

### 5. IA générative : sentiment joueur 2025-2026

- **[FAIT] Clair Obscur** : ses deux prix aux Indie Game Awards (Indie Game of the Year et Indie Debut, remis le 18/12) ont été retirés le 20/12/2025 et réattribués à Blue Prince et Sorry We're Closed, pour **une seule texture placeholder générée** (coupures de journaux sur un lampadaire), corrigée 5 jours après la sortie. Le studio affirme que des outils génératifs ont été brièvement testés en 2022 pour des placeholders, puis abandonnés par insatisfaction envers la technologie et pour des raisons éthiques. **Aucun impact commercial visible** : plus de 100 GOTY supplémentaires en janvier 2026, plus de 500 GOTY à la fin de la saison des prix (S1 2026), et plus de 8 M de ventes annoncées le 24/04/2026 ([Wikipédia](https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33)).
- **[FAIT] Arc Raiders** : les voix TTS des PNJ sont critiquées comme médiocres (Eurogamer ; la mention antérieure d'une « note de 2/5 » n'a pas pu être vérifiée et a été retirée). Embark nie l'IA générative et parle de TTS sous contrat avec des comédiens rémunérés. Le PDG de Nexon a déclaré qu'il faut « assume that every game company is now using AI », ce qui a poussé des indés à afficher publiquement qu'ils n'utilisent pas d'IA. En mars 2026, Embark réenregistre une partie des voix avec des humains. **Le jeu vend 14 M d'exemplaires malgré tout** ([Wikipédia](https://en.wikipedia.org/wiki/Arc_Raiders)).
- **[FAIT] Next Fest** : la déclaration d'IA est **inversement corrélée** au classement (8 % dans le top 25 contre 35 % pour le reste) ([HTMAG](https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/)). Les déclarations portent sur les visuels (75,7 %), le texte et la localisation (38 %), l'audio et la voix (38 %).
- **[FAIT] Clonage par IA** : Needle In A Haystack Simulator a été cloné en moins d'une semaine, et le clone *Find The Needle*, qui a sorti une démo le premier, a dépassé l'original en followers. La vague Banana de 2024 avait déjà produit de nombreux clones d'objets cliquables, sans succès : seul le premier a marché. *(Correction : Egg n'est pas un clone de Banana mais son prédécesseur, dont Banana s'inspire directement selon Wikipédia ; les noms « Burger, Dollar » ne figurent pas dans la source.)* ([HTMAG](https://howtomarketagame.com/2026/10/28/ai-cloners-are-here-are-indie-devs-cooked/)).
- **[FAIT] Les 4 signes de vulnérabilité au clonage** ([HTMAG](https://howtomarketagame.com/2026/11/11/how-clone-proof-is-your-game-4-signs-to-check/)) :
  1. un gimmick plutôt qu'un hook systémique ;
  2. une DA non distinctive (le style friendslop « flat-shaded » est devenu une convention) ;
  3. un genre établi sans twist ;
  4. un contenu systématique et chiffré plutôt qu'artisanal et émergent.
- [ANALYSE] **Pour nous** :
  - **Le stigmate est d'abord un problème de qualité perçue.** Le slop IA est détecté par les joueurs à son aspect générique. Les jeux du top n'ont pas forcément zéro IA, mais leur IA ne se voit pas.
  - **Notre genre (TRPG/SRPG) est le plus saturé de jeux IA au Next Fest.** Être « un tactical de plus avec des assets générés » serait fatal. Il faut une DA dont la cohérence et l'originalité ne laissent aucun doute, par exemple procédurale ou dessinée par code avec un style fort, ou une génération très contrainte et retravaillée.
  - **La transparence sur la politique IA vaut mieux qu'une découverte.** La règle Steam impose de toute façon la déclaration. Le cas Clair Obscur montre que l'opinion publique a puni la découverte, pas l'usage déclaré.

### 6. Les nouveaux records : Roblox, épisodique, créateurs-acteurs

- **Grow a Garden** (2025) : premier jet en environ 3 jours par un ado. Le jeu est passé d'environ 5 M de joueurs simultanés le 18 mai à 11,7 M fin mai, 21,3 M le 21 juin et au moins 22,3 M le 23 août 2025 (record ensuite battu par Steal a Brainrot en septembre). Ses leviers :
  - updates hebdomadaires ;
  - **objets exclusifs qui exigent d'être connecté au moment du drop** ;
  - événements mis en scène (une « admin war » avec Steal a Brainrot) ;
  - couverture principalement en short-form ([Wikipédia](https://en.wikipedia.org/wiki/Grow_a_Garden)).

  [ANALYSE] C'est du FOMO pur, efficace mais critiqué pour sa monétisation agressive.
- **Dispatch** (AdHoc, octobre 2025) : **sorties hebdomadaires par épisodes** et **streamers intégrés au casting vocal** (jacksepticeye, MoistCr1TiKaL). Résultat : 1 M de ventes en 10 jours et 5 M au total ([Wikipédia](https://en.wikipedia.org/wiki/Dispatch_(video_game))).

  [ANALYSE] **Faire des créateurs des parties prenantes du jeu les transforme en canaux de distribution permanents.**
- **Silksong** : environ 7 ans d'attente (annonce en 2019) avec une communication minimale. La communauté a fabriqué elle-même le mème de l'attente (chaîne YouTube « Daily Silksong News » quotidienne dès 2021, spam du nom à chaque showcase), ce qui a donné environ 4,8 M de wishlists (jeu le plus wishlisté de Steam à l'été 2025). Pas de précommande, pas de codes presse (selon Jason Schreier : difficulté logistique pour un petit studio et iniquité vis-à-vis des backers Kickstarter). Au lancement, Steam, l'eShop, le Microsoft Store et le PS Store ont tous rencontré des erreurs ([Wikipédia](https://en.wikipedia.org/wiki/Hollow_Knight:_Silksong)).

  [ANALYSE] Le silence ne marche que si le premier jeu a déjà créé une confiance totale.
- **Palworld** : un pitch-mème (« Pokémon avec des flingues ») et un ton satirique (droit du travail des Pals). Le jeu atteint 2 101 867 CCU le 27/01/2024 puis tombe à environ 750 000 le 11 février (**environ -64 % en 15 jours**, présentée comme la plus forte baisse sur deux semaines de Steam). Le community manager Bucky a qualifié le discours « Palworld a perdu X % » de « lazy » ([Wikipédia](https://en.wikipedia.org/wiki/Palworld)). [ANALYSE] **Un pitch résumable en 3 mots est un multiplicateur de partage.**

### 7. Tableau des piliers : cas de confiance et de communication [notes de l'auteur, /10]

| Pilier | OSRS | Hytale (accès anticipé 2026) | Helldivers 2 | BG3 (accès anticipé) | No Man's Sky 2016 → 2026 | Wakfu (2024-26) | Concord |
|---|---|---|---|---|---|---|---|
| DA & graphismes | 6 | 8 | 8 | 9 | 7 → 8 | 8 | 5 |
| Level design & monde | 8 | 7 | 7 | 9 | 5 → 7 | 6 | 4 |
| Game design global | 9 | 7 | 9 | 9 | 4 → 7 | 6 | 5 |
| Mécaniques cœur | 8 | 7 | 9 | 9 | 4 → 7 | 7 | 6 |
| Équilibrage | 8 | 5 | 5 | 7 | 5 → 6 | 3 | 6 |
| Contenu & rythme des MAJ | 9 | 7 | 7 | 7 | 2 → 9 | 4 | 1 |
| Progression & rétention | 9 | 6 | 6 | 8 | 3 → 7 | 4 | 2 |
| Histoire & narration | 7 | 4 | 7 (Major Orders) | 9 | 3 → 6 | 5 | 3 |
| Univers & identité | 9 | 7 | 9 | 9 | 6 → 8 | 8 | 3 |
| Technique | 7 | 6 | 5 | 7 | 3 → 8 | 5 | 7 |
| Audio | 8 | 7 | 8 | 9 | 8 | 8 | 6 |
| Économie & monétisation | 8 | 8 | 8 | 10 | 9 | 3 | 2 |
| Social & guildes | 9 | 8 (serveurs) | 9 | 7 | 4 → 7 | 4 | 5 |
| Gestion live & com | 10 | 9 | 5 | 9 | 2 → 9 | 3 | 2 |
| Onboarding | 6 | 7 | 8 | 7 | 5 → 7 | 3 | 6 |
| Business & timing | 9 | 8 | 9 | 9 | 5 → 9 | 3 | 1 |

---

## Patterns transversaux

1. **Le jeu fait son propre marketing quand il produit des « moments ».** Voix de proximité (Lethal, Peak, R.E.P.O.), reconnaissance vocale (Phasmophobia), trahison (Among Us), absurde (Schedule I), choix collectifs (Major Orders de Helldivers). **Un jeu qui ne génère pas d'histoires racontables en 30 secondes dépend entièrement de la pub.**
2. **La démo est devenue l'unité de base du marketing.** Elle débloque les widgets de Steam, nourrit les YouTubeurs et protège contre les clones. Son temps de jeu médian est un indicateur avancé de succès.
3. **Il n'y a qu'une seule cartouche Next Fest, et la gagnent ceux qui arrivent avec une audience** (médiane de 5,5k followers dans le top 25). Le festival amplifie, il ne crée pas.
4. **Le calendrier personnel de Steam (2026) change la donne** : un CTR d'environ 30 % pousse à annoncer sa date tôt.
5. **Le short-form est un allumage quotidien bon marché** (10-15 min/jour pour Orc Problem), utile pour trouver le hook et créer la page avant la page. Inutile seul.
6. **Les pics viraux sont des courbes en cloche.** La rétention se construit avec des mises à jour régulières, chacune étant un mini-lancement (Peak, Helldivers, NMS). **Le silence post-viral est la cause n°1 des avis négatifs tardifs** (Lethal Company).
7. **Il vaut mieux des promesses modestes et tenues que des promesses ambitieuses** : Hytale (« pas encore bon »), Schedule I (mensuel), NMS après 2016 (« on n'annonce que ce qui est prêt »). L'inverse a tué The Day Before, et la promesse de délai non tenue de Lethal Company reste dans ses avis.
8. **Le vote communautaire crée de la loyauté et de la légitimité.** OSRS (70 %), suppression du Treasure Hunter par vote, Major Orders de Helldivers. Mais un vote non suivi d'effet est pire que pas de vote.
9. **Monétisation : la tolérance s'effondre.**
   - Acceptés : achat unique ≤ 20 € pour l'indé, F2P avec battle pass sans expiration et sans pay-to-win.
   - Rejetés : loot boxes (RS3), pression à l'abonnement (Wakfu), prix premium dans un genre F2P (Concord), « AAAA » à 70 $ (Skull and Bones).
10. **Bots, triche et argent réel** sont la menace n°1 pour tout jeu à économie (Banana, Arc Raiders, Dofus).
11. **Les créateurs sont des partenaires, pas des panneaux publicitaires.** Dispatch les intègre au jeu ; Marvel Rivals a dû retirer une clause de non-dénigrement ; LocalThunk et Bucky (Pocketpair) communiquent avec humour, d'égal à égal.
12. **Le récit du dev solo est puissant** (Stardew, Balatro, Lethal, Megabonk, Schedule I). L'authenticité (Megabonk qui se retire des TGA, Balatro qui refuse le crunch) se transforme en capital sympathie.
13. **L'IA est le nouveau marqueur de méfiance.** Elle est punie quand elle se voit ou quand on la découvre, tolérée quand le jeu est excellent. La qualité et la DA distinctive sont la seule défense, en plus de la transparence.
14. **Les mods et les serveurs communautaires multiplient le contenu** (Hytale : 5 000 mods en 2 mois ; BG3 : hausse de 20 % du nombre de joueurs que IGN attribue au support des mods, sans que la part propre au modding soit quantifiée ; Schedule I, où les joueurs réclament le Workshop). C'est la réponse structurelle au problème de volume de contenu d'une petite équipe.

---

## Leçons concrètes pour notre tactical MMORPG

### À FAIRE

1. **Concevoir le jeu pour le clip dès le game design.**
   - Combats tactiques courts (5-10 min) avec des **retournements spectaculaires** : combos d'équipe, environnement destructible, coups critiques mis en scène, « clutch » au dernier PV.
   - Un **mode coop 4 joueurs en vocal de proximité** sur la carte du monde, entre les combats, et un **chat vocal pendant la planification des tours**, où la négociation et les engueulades sont du contenu.
   - Un **bouton replay/clip natif** qui exporte automatiquement un 9:16 de 20 s avec le meilleur tour.
2. **Événements mondiaux pilotés et votés, à la Helldivers.** Un « Maître du jeu » (humain, aidé d'agents) fixe des objectifs de serveur hebdomadaires. Les choix collectifs modifient le monde de façon permanente (une ville tombe, une faction gagne). Ça produit de l'histoire, de l'actualité et des raisons de revenir.
3. **Gouvernance OSRS** : vote in-game des grosses features avec un seuil (par exemple 70 %), une feuille de route publique et un devlog régulier. Pour un solo + agents, **c'est aussi une façon de prioriser le backlog.**
4. **Un accès anticipé honnête à la Hytale/Schedule I** :
   - dire exactement ce qui manque ;
   - **ne jamais donner de délai de sortie de l'accès anticipé** (contre-exemple : Lethal Company) ;
   - promettre une cadence (par exemple un patch toutes les 2 semaines, une mise à jour de contenu par mois) que les agents permettent réellement de tenir. **C'est notre avantage structurel : la cadence.**
5. **Démo tôt, Next Fest une seule fois et bien préparé.** Arriver avec au moins 50k wishlists (environ 5k followers), annoncer une date tôt pour le calendrier personnel, garder la démo en ligne après le festival, et viser une médiane de jeu de la démo supérieure à 1 h.
6. **Short-form quotidien automatisé par agents** : capture de gameplay, montage et sous-titres FR/EN. Les **chiffres d'engagement servent à tester les hooks** (c'est ce que faisait Orc Problem) **avant** même la page Steam.
7. **Prix d'impulsion ou F2P éthique.**
   - Option A : 10-15 € en accès anticipé avec un « pack 4 amis ».
   - Option B : F2P avec cosmétiques et un **pass qui n'expire jamais**.
   - Zéro loot box, zéro pay-to-win, **pas de multicompte avantageux**, pas d'abonnement obligatoire pour progresser (griefs Wakfu et Dofus).
8. **Anti-bot et anti-triche dès le jour 1.** Serveur autoritaire (le tour par tour s'y prête), pas de commerce d'objets contre de l'argent réel, détection comportementale. **Le bot est l'ennemi historique du genre Dofus.**
9. **Créateurs partenaires.** Les inviter à créer des classes ou des boss (comme Dispatch avec ses streamers), proposer des **outils d'intégration Twitch** (le chat vote un événement ou un boss sur le serveur), et des contrats sans clause de non-dénigrement.
10. **Plateforme de création dès que possible** : serveurs communautaires, éditeur de donjons et de cartes, mods côté serveur. C'est le levier Hytale et Roblox qui compense notre volume de contenu limité.
11. **Une politique IA publique, claire et défendable**, par exemple : « code et outils par agents, direction artistique humaine, aucune voix IA imitant un acteur ». À déclarer sur Steam. **Le récit doit être l'audace (« un humain + des agents font un MMO »), pas la dissimulation.**
12. **Un pitch en 3-5 mots** de type « Pokémon avec des flingues ». Par exemple « Dofus en coop vocal » ou « XCOM MMO où le serveur vote ». À tester en short-form.

### À ÉVITER

- **Annoncer des features non jouables** (No Man's Sky, The Day Before). Ne montrer que ce qui tourne.
- **Imposer après coup un compte, un launcher ou un abonnement** (PSN sur Helldivers 2).
- **Le silence post-lancement**, et des mises à jour « bigger and less frequent » sans communication (Lethal Company, Arc Raiders et ses 2 mises à jour par an).
- **Nerfer le fun en PvE** (grief Helldivers).
- **Une DA générique « IA »** dans un genre où la moitié des jeux du Next Fest déclarent de l'IA.
- **Une économie d'objets à valeur réelle** (bots, Banana) et un multicompte rentable.
- **Un prix premium sur un concept de live-service** (Concord).
- **Une feature unique de type gimmick, facilement clonable.** Il faut un hook systémique et de l'émergence.
- **Le FOMO toxique à la Grow a Garden** sur un public jeune : efficace à court terme, mais risque réputationnel et réglementaire. [ANALYSE]

### IDÉES À VOLER

- **Major Orders** (Helldivers) avec un game master, des choix moraux collectifs et des actions réelles (dons).
- **Sondages in-game avec seuil** (OSRS).
- **Un pass sans expiration** (Marvel Rivals, Warbonds).
- **Retirer la démo et la relancer enrichie avec l'annonce de la date** (Balatro), soit deux temps forts pour une seule démo.
- **Lancer la démo pendant les soldes d'hiver** (How Many Dudes? : 37k wishlists).
- **Sortie épisodique hebdomadaire** du contenu d'histoire (Dispatch), pour 4-8 semaines de bruit au lieu d'un seul pic.
- **Crossovers cosmétiques gratuits avec d'autres indés** (Friends of Jimbo), pour une promotion croisée.
- **Licence de mods monétisables et concours doté** (Hytale).
- **Collabs** merch, Fortnite et concerts in-game après le succès (Peak).
- **Admin events mis en scène entre créateurs** (Grow a Garden × Steal a Brainrot), transposables en « guerre de serveurs » scénarisée.
- **Parler d'égal à égal, avec humour** (Bucky, LocalThunk), et assumer publiquement ses erreurs (Larian sur Stadia, Murray).

---

## Zones d'ombre

- **Pas d'accès à X/Twitter, aux transcripts YouTube, aux forums JV.com ni au forum officiel Ankama** pendant cette mission : budget de recherche épuisé, `forum.ankama.com` qui ne résout plus en DNS (migration ?) et devblog dofus.com qui renvoie 403. La voix des joueurs repose donc sur les avis Steam les plus utiles, un échantillon biaisé vers les joueurs PC investis. **À compléter** par le dossier `07-youtube` et une passe manuelle sur JV.com et X.
- **Les données Twitch sont partielles.** Seul Lethal Company a été vérifié sur 365 jours (SullyGnome : 4,7 M d'heures regardées, pic de 27,7k viewers). Pas de comparaison chiffrée de l'« effet streamer » sur les ventes (élasticité ventes/heures regardées) : **donnée manquante clé**.
- **Les ratios wishlist → ventes de première semaine** ne sont pas publiés dans les articles consultés. Seule la tendance (environ divisé par 2 entre 2020-22 et 2023-25 sur le premier mois) est disponible. Pas de chiffres de ventes officiels pour Schedule I ni R.E.P.O.
- **Les ventes de Lethal Company** (environ 10 M) sont une estimation tierce de janvier 2024, non officielle.
- **Le sentiment joueur sur l'IA** est mesuré indirectement (déclarations Steam, polémiques, retraits de prix). Pas de sondage joueur quantitatif fiable consulté.
- **L'effet TikTok** sur Schedule I n'est attesté que par une mention qualitative (Wikipédia). Pas de données de vues.
- **Les chiffres Roblox** (Grow a Garden) font l'objet de soupçons de bots non tranchés.
- **La promesse « jamais de DLC payant » de ConcernedApe** et le détail des « Panel From Hell » de Larian n'ont pas pu être vérifiés dans les sources accessibles.
- **Pour Ankama spécifiquement**, aucune donnée récente sur la fréquentation de Dofus 3 ni sur le sentiment communautaire 2025-2026. L'affirmation « Dofus 3 n'est pas sur Steam » n'a pas pu être revérifiée lors du fact-check (budget WebSearch épuisé) : **(non vérifié)**.

---

## Sources

**Données chiffrées (joueurs, avis)**
- https://steamcharts.com/app/3164500 (Schedule I)
- https://steamcharts.com/app/3527290 (Peak)
- https://steamcharts.com/app/1966720 (Lethal Company)
- https://steamcharts.com/app/553850 (Helldivers 2)
- https://steamcharts.com/app/1086940 (Baldur's Gate 3)
- https://steamcharts.com/app/275850 (No Man's Sky)
- https://steamcharts.com/app/215080 (Wakfu)
- https://steamcharts.com/app/3241660 (R.E.P.O.)
- https://store.steampowered.com/app/3164500/Schedule_I/
- https://store.steampowered.com/app/3527290/PEAK/
- https://store.steampowered.com/app/1966720/Lethal_Company/
- https://store.steampowered.com/app/215080/WAKFU/
- https://sullygnome.com/game/Lethal_Company/365/summary

**Voix des joueurs (avis Steam les plus utiles)**
- https://steamcommunity.com/app/1808500/negativereviews/?browsefilter=toprated&filterLanguage=english (Arc Raiders)
- https://steamcommunity.com/app/215080/negativereviews/?browsefilter=toprated&filterLanguage=french (Wakfu)
- https://steamcommunity.com/app/3164500/positivereviews/?browsefilter=toprated&filterLanguage=english (Schedule I)
- https://steamcommunity.com/app/553850/negativereviews/?browsefilter=toprated&filterLanguage=english (Helldivers 2)
- https://steamcommunity.com/app/1966720/negativereviews/?browsefilter=toprated&filterLanguage=english (Lethal Company)
- https://steamcommunity.com/app/275850/positivereviews/?browsefilter=toprated&filterLanguage=english (No Man's Sky)

**Données de praticiens marketing (How To Market A Game, Chris Zukowski)**
- https://howtomarketagame.com/2022/09/26/how-many-wishlists-should-i-have-when-i-launch-my-game/
- https://howtomarketagame.com/2026/10/13/wishlist-inflation-is-real-but-they-are-still-important/
- https://howtomarketagame.com/2026/10/21/how-sloppy-is-the-october-2026-steam-next-fest/
- https://howtomarketagame.com/2026/10/28/ai-cloners-are-here-are-indie-devs-cooked/
- https://howtomarketagame.com/2026/11/11/how-clone-proof-is-your-game-4-signs-to-check/
- https://howtomarketagame.com/2026/08/18/the-week-of-the-golden-age/
- https://howtomarketagame.com/2026/08/20/part-2-the-week-of-the-golden-age/
- https://howtomarketagame.com/2026/08/21/part-3-the-week-of-the-golden-age-how-many-dudes/
- https://howtomarketagame.com/2026/08/11/the-state-of-virtual-3rd-party-festivals-2026/
- https://howtomarketagame.com/blog/

**Plateforme**
- https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest

**Faits (Wikipédia, utilisé uniquement pour dates, chiffres et communiqués)**
- https://en.wikipedia.org/wiki/Schedule_I_(video_game)
- https://en.wikipedia.org/wiki/Peak_(video_game)
- https://en.wikipedia.org/wiki/Lethal_Company
- https://en.wikipedia.org/wiki/R.E.P.O.
- https://en.wikipedia.org/wiki/Palworld
- https://en.wikipedia.org/wiki/Concord_(video_game)
- https://en.wikipedia.org/wiki/Helldivers_2
- https://en.wikipedia.org/wiki/Baldur%27s_Gate_3
- https://en.wikipedia.org/wiki/Old_School_RuneScape
- https://en.wikipedia.org/wiki/RuneScape
- https://en.wikipedia.org/wiki/Hollow_Knight:_Silksong
- https://en.wikipedia.org/wiki/No_Man%27s_Sky
- https://en.wikipedia.org/wiki/Megabonk
- https://en.wikipedia.org/wiki/Stardew_Valley
- https://en.wikipedia.org/wiki/Balatro
- https://en.wikipedia.org/wiki/Among_Us
- https://en.wikipedia.org/wiki/Phasmophobia_(video_game)
- https://en.wikipedia.org/wiki/Friendslop
- https://en.wikipedia.org/wiki/Banana_(2024_video_game)
- https://en.wikipedia.org/wiki/Marvel_Rivals
- https://en.wikipedia.org/wiki/Hytale
- https://en.wikipedia.org/wiki/The_Day_Before
- https://en.wikipedia.org/wiki/Suicide_Squad:_Kill_the_Justice_League
- https://en.wikipedia.org/wiki/Skull_and_Bones_(video_game)
- https://en.wikipedia.org/wiki/Arc_Raiders
- https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33
- https://en.wikipedia.org/wiki/Larian_Studios
- https://en.wikipedia.org/wiki/Grow_a_Garden
- https://en.wikipedia.org/wiki/Dispatch_(video_game)
- https://fr.wikipedia.org/wiki/Dofus
- https://fr.wikipedia.org/wiki/Wakfu_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e_d%27animation)

---

## Vérification (2026-12-03)

Fact-check adversarial réalisé par lecture directe des sources (WebFetch : SteamCharts, pages Steam, pages d'avis Steam, Wikipédia pour les faits, How To Market A Game, Steamworks). Le budget WebSearch partagé était épuisé pendant la passe : aucune recherche ouverte supplémentaire (X, YouTube, JV.com, forum Ankama) n'a été possible. Aucune source Reddit ou ResetEra n'était citée ; aucune n'a été ajoutée.

**Vérifié et confirmé (chiffres identiques aux sources)**
- SteamCharts : No Man's Sky (212 321 en août 2016 ; 2 172 en oct. 2016 ; 96 954 en juil. 2018 ; 93 195 en août 2025), Lethal Company (239 369 ; moy. nov. 2026 2 872 / record 107 897), Schedule I (455 652 ; 7 211 / 178 927), Helldivers 2 (458 208 ; -54,3 % en mai 2024 ; 163k / 177k / 171k / 145k), BG3 (48 418 → 2 405 → 875 343), Peak (122 714 en août 2026 ; 12 950 / 64 798), Wakfu (pic 4 046 en sept. 2014).
- Page Steam de Lethal Company : citation « I plan to finish it within 6 months » exacte ; 91 % récent, 97 % global.
- Schedule I : 19,50 €, accès anticipé d'environ 2 ans (T4 2027), mises à jour mensuelles, sondages ; 97 % sur environ 206 000 avis.
- Toutes les citations d'avis Steam (Lethal Company, Arc Raiders, Helldivers 2, Wakfu FR, No Man's Sky, heures de jeu comprises) ont été retrouvées mot pour mot.
- Next Fest d'octobre 2026 (HTMAG) : 7 240 jeux, +65,2 %, 8/12/26/35 % de déclaration IA par tranche, SRPG 54,5 %, RTS 50,4 %, TRPG 50,0 %, médiane 5 519 vs 15 followers, types de déclaration 75,7 / 37,7 / 37,6 %.
- Inflation des wishlists : 160 jeux, environ moitié moins d'unités par wishlist, R² 0,72, Spearman 0,87 (contre 0,77 / 0,89 pour 2020-2022).
- Études de cas de juillet 2026 : Orc Problem (2 devs, 4 mois, 200 $, 150k WL, 200k unités, 361 657 $, +18k Next Fest, 10-15 min/jour, 1 h 26), Bills Must Be Paid (19 WL pour 200 $, 61k+ WL, 330k unités, 1 100 WL pour le jeu précédent, 36 min), How Many Dudes? (36 946, 422, 308k, 242k, 2 h 02, 769 WL pour 2 Shorts, « kindling », « sugar high »).
- Règles du Next Fest (Steamworks) : un seul Next Fest, démo publique obligatoire, accès anticipé non sorti éligible, mise en avant aléatoire puis personnalisée, démo à laisser en ligne.
- Faits Wikipédia : Helldivers 2 (177 territoires, 84 000 avis, 4 311 $, 19 M), Grow a Garden (16 ans, 3 jours, 22,3 M, admin war), OSRS (449 351 votes, 75 → 70 % en 2022, Sailing nov. 2025, polémique 2019), RS3 (Treasure Hunter, 120 000 votes, 19/01/2026, 225 objets, « stealth tax »), Hytale (dates, 20 $, hors Steam, 1 M+, 420k viewers, 5 000 mods / 20 M téléchargements, 100 000 $, « isn't good yet », 31 M de vues), Clair Obscur (2 prix, texture placeholder, 8 M), Arc Raiders (14 M, 40 $, réenregistrement de mars 2026, citation du PDG de Nexon, MAJ semestrielles), Concord, The Day Before, Palworld, Banana (2/3 de bots), Among Us, Balatro, Megabonk, Dispatch, Stardew, Marvel Rivals, Dofus (216 000 le 2 mars 2011, Dofus 3 Unity le 3 déc. 2024, Metacritic joueurs 75, tweet Roux 2018, Héroïque fermés le 21/09/2021), Kickstarter Wakfu S5 (500 000 € le 12/02/2025), Suicide Squad, Skull and Bones, Phasmophobia, BG3 (2,5 M en accès anticipé, « disaster », 20 M fin 2025).

**Corrigé**
1. **R.E.P.O.** : « ~230k CCU » (marqué « citation needed » sur Wikipédia) remplacé par **266 908 CCU** (SteamCharts, mars 2025).
2. **Helldivers 2 / PSN** : « 84 000 avis négatifs en 48 h » reformulé en « plus de 84 000 avis négatifs cumulés au 4 mai (53 % négatifs) ». La source ne dit pas qu'ils ont été postés en 48 h. Ajout de la levée des restrictions régionales le 14/06/2025.
3. **Silksong** : « 4,8 M de wishlists (record de Steam) » remplacé par « jeu le plus wishlisté de Steam à l'époque (au 15/08/2025) ». Aucun record historique n'est attesté. Motif de l'absence de codes presse précisé.
4. **Fausse citation** : « The game is the main driver » ne figure dans aucun des 3 articles HTMAG. Remplacée par la vraie formule « Really it's the game ».
5. **Banana / Egg** : Egg n'est pas un clone de Banana mais son prédécesseur. « Burger, Dollar » n'apparaissent pas dans la source citée. Corrigé.
6. **Arc Raiders** : « les 4 avis négatifs les plus utiles portent sur la triche » est faux, car le 2e porte sur le design PvE/PvP. Remplacé par « 8 des 10 ». « Note de 2/5 chez un média » est invérifiable : retiré au profit de la critique d'Eurogamer.
7. **Phasmophobia** : sortie le 18/09/2020 et non en octobre ; top 5 Twitch à la mi-octobre (6e sur le mois) ; « près de » 22 M.
8. **Hytale** : le code source serveur n'est pas « partagé » en juin 2026 : le programme Shared Source est **annoncé** le 23/06/2026.
9. **Wishlists** : objectif « 7 000 » corrigé en « 5 000-7 000 ». Les CTR du calendrier personnel ne reposent que sur 2 développeurs et moins d'un mois de données (nuance ajoutée).
10. **Bills Must Be Paid** : « date annoncée 6 semaines avant » précisé (fixée le 13 juin pour un lancement le 29 juillet). How Many Dudes? : « 10-12 mois » corrigé en « 1 an ».
11. **OSRS** : le record de 241 016 est un chiffre GameSpot, que Jagex confirme seulement comme « plus de 240k ».
12. **BG3** : Halsin et modding (+20 %) reformulés pour coller à la source ; la mention des contenus des patchs est signalée comme non revérifiée.
13. **Friendslop** : le texte laissait croire que les développeurs contestent majoritairement le terme. En réalité la plupart l'assument ; un seul (House House) objecte.
14. **Next Fest** : pourcentages arrondis remplacés par les valeurs exactes (33,6 / 38,2 / 51,7 %, 34,6 % global).

**Ajouté**
- Peak : pic historique de 169 910 CCU (août 2025), Steam Award « Better With Friends » 2025.
- Helldivers 2 : répartition des ventes par plateforme et estimation Alinea de janvier 2026 (environ 20 M, plus de 700 M $).
- Wakfu : avis récents à 75 % (58 avis), pic de 836 CCU en novembre 2026, et nouveaux griefs d'onboarding dans les avis FR les plus utiles (photo de carte d'identité pour supprimer son compte, launcher, jeu pas solo-friendly, support). **Leçon pour nous** : l'onboarding et le compte tiers font partie des premiers motifs d'avis négatifs.
- Grow a Garden : paliers de CCU détaillés ; Clair Obscur : plus de 500 GOTY ; Concord, The Day Before, Suicide Squad, Skull and Bones, Palworld : dates et détails précis.

**Restant non vérifié**
- Prix de R.E.P.O. (environ 8 $), annonces d'Arc Raiders faites « sur Discord plutôt qu'en jeu », gratuité de la MAJ 1.6 de Stardew (non précisée par la source), présence ou absence de Dofus 3 sur Steam, données Twitch hors Lethal Company (SullyGnome non revérifié).

