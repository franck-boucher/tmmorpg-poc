# Acquisition et lancement d'un MMO indé, et perception de l'IA par notre cible (vétérans Dofus/Wakfu francophones)

> **Périmètre** : comment les petits MMO et les relances de MMO ont réellement trouvé leurs joueurs (Project: Gorgon 1.0, Monsters & Memories, Brighter Shores, Hytale, serveur Europe d'Albion, Dofus Rétro, Wakfu Ogrest et Néo, Temporis, Dofus 3) ; les outils Steam utiles à un MMO (Playtest, démo, Next Fest, page « Coming Soon ») ; l'écosystème des créateurs francophones Dofus/Wakfu ; la perception de l'IA générative par la cible francophone ; un plan de lancement en phases avec KPI et une doctrine de communication sur l'IA.
> **Période couverte** : 2016 (No Man's Sky) à début décembre 2026, avec un focus 2023-2026.
> **Méthode** (collecte du 3-4 décembre 2026) :
> - **Données primaires lues directement** : SteamCharts (séries mensuelles de 5 jeux), API publique des actualités Steam (annonces de Project: Gorgon et de Brighter Shores autour de leur lancement), documentation Steamworks (Playtest, Next Fest, Coming Soon), documentation Twitch Drops, blog officiel de Monsters & Memories, Wikipedia (faits datés sur Hytale, No Man's Sky, Ankama).
> - **SullyGnome via navigateur** : top 50 des chaînes Twitch sur Dofus et sur Wakfu (365 derniers jours). La lecture s'est arrêtée quand le site a présenté une vérification anti-bot ; je ne l'ai pas contournée.
> - **Codage manuel de 238 textes francophones** : 9 827 avis Steam rédigés en français, uniques, extraits de 8 jeux, filtrés sur « IA/AI/slop/ChatGPT » (144 avis retenus et tous codés), plus 94 commentaires YouTube FR (80 sous une vidéo « jeu 100 % IA », 14 dans des vidéos de la communauté Dofus/Wakfu), tirés du corpus YouTube du projet.
> - **Dossiers frères du projet** réutilisés pour les faits déjà vérifiés (référencés par leur chemin).
> **Limites importantes** : le quota de recherche web (WebSearch) de la session était **épuisé dès le départ**. Aucune recherche n'a donc été possible : uniquement des URL connues ou retrouvées dans les dossiers frères. Les forums de jeuxvideo.com et forum.ankama.com renvoient une vérification Cloudflare aux outils automatiques. X et TikTok n'ont pas pu être lus. Aucune source Reddit ni ResetEra.
> **Légende** : **[FAIT]** vérifié sur source primaire · **[CALCUL]** dérivé par moi de données primaires · **[OPINION MAJ.] / [OPINION MIN.]** · **[HYPOTHÈSE]** proposition à valider · **[NV]** non vérifié dans cette session.
> **Date** : 4 décembre 2026.

---

## TL;DR

1. **Dans les 4 cas où la capacité prévue est documentée, la demande a été sous-estimée, d'un facteur 2 à 50.** No Man's Sky (qui n'est pas un MMO, mais un jeu en ligne à fort pic) attendait environ 10 000 joueurs simultanés et en a reçu plus de 500 000, PS4 et PC cumulés. Dofus Rétro prévoyait 1 serveur, en a ouvert 5 au lancement, tous pleins le jour même. Project: Gorgon est passé de 1 à 5 serveurs en 26 jours après sa 1.0. Monsters & Memories visait 10 000 à 15 000 abonnés et en a eu un peu plus de 36 000. **[FAIT]** Pour Ogrest, Néo, Albion et Brighter Shores, la capacité prévue n'est pas publiée : on ne peut donc pas dire que « tous » les lancements ont sous-estimé la demande (voir Vérification). Pour un solo, la règle est donc d'avoir une architecture capable d'ouvrir un nouveau monde en quelques minutes, et une **arrivée par vagues gratuites** plutôt qu'une ouverture d'un bloc.
2. **Dans 4 cas sur 5 mesurés sur Steam, le pic de lancement fond de 83 à 96 % en trois à quatre mois.** [CALCUL, SteamCharts ; attention, on compare une moyenne mensuelle à un pic instantané, ce qui exagère mécaniquement la chute] Moyenne Steam du 4e mois (lancement inclus) rapportée au pic : Brighter Shores 4,5 %, Wakfu Ogrest 11 %, Project: Gorgon 17 %, Wakfu Néo 17 %. Seul Albion conserve 34 %, grâce à une base existante énorme. **Le KPI qui compte n'est pas le pic, c'est le plancher du mois 3.**
3. **Il n'existe aucun ratio public fiable « préinscription → actif J30 ».** Les meilleures données sont celles d'Ankama : 66 000 préinscrits pour Ogrest, 64 497 pour Néo, plus de 344 000 pour Dofus 3. Mais Ankama ne publie pas les actifs correspondants. Le ratio calculable est **mensuel** : la moyenne du mois 2 vaut de 29 % (Brighter Shores) à 87 % (Néo) de celle du mois 1. Nous devrons **mesurer nous-mêmes** notre ratio dès les playtests.
4. **Ce qui fait venir les joueurs dans un petit MMO : une légitimité ou une nostalgie préexistante, puis un « fresh start » où tout le monde part à égalité.** [FAIT] Hytale avait un trailer déjà culte, Brighter Shores le nom du créateur de RuneScape, Dofus Rétro et les Temporis la nostalgie. Le serveur Europe d'Albion promettait un départ « sans bagage ». Ce n'est presque jamais la publicité.
5. **Steam Next Fest de février 2027 est officiellement annulé** (mention « CANCELLED » dans la documentation Steamworks). L'édition de juin 2027 est maintenue. Un jeu ne peut participer qu'à **un seul** Next Fest. Valve **déconseille** de laisser un Playtest ouvert pendant le festival. **[FAIT]**
6. **Steam Playtest est l'outil de vagues idéal pour un MMO** : inscriptions « limitées » accordées par lots, sélection aléatoire, ciblage par pays, et surtout des **invitations entre amis** (1 à 3 par joueur, amis depuis au moins 30 jours). Il est **interdit de le faire payer** et, au-delà d'environ 50 000 clés, c'est en pratique une bêta ouverte. **[FAIT]** C'est l'inverse des accès anticipés payants de Néo et d'Ogrest, que même le fansite Guidactik juge « discutables ».
7. **L'écosystème des créateurs Dofus est concentré et presque entièrement francophone (47 des 50 premières chaînes).** Sur 365 jours, environ 8 000 streamers ont diffusé Dofus selon le résumé SullyGnome (le chiffre de 5 826 chaînes, tiré du classement, n'a pas pu être revérifié). Le top 5 représente 5,1 M d’heures vues sur 13,2 M, soit environ 38 %. Sur Wakfu, une seule chaîne (Nozadah, 536 spectateurs en moyenne) pèse 17 % des 942 000 heures. Les audiences Twitch ont chuté d'environ 32 % (Dofus) et 47 % (Wakfu) sur un an. **[FAIT, SullyGnome]**
8. **Le programme créateurs d'Ankama est un contre-modèle à exploiter.** Un créateur dit avoir touché **80 € en 15 mois** avec son code. Ce code ne compte que les nouveaux comptes et les retours après un an. Le programme est perçu comme une **obligation de se taire** (exclusion du streamer Foxur en 2023). **[FAIT rapporté en vidéo, dossier frère [07-youtube/dofus.md](../07-youtube/dofus.md)]** Un partage de revenus généreux et une liberté de critique explicite seraient un vrai **différenciant**.
9. **Côté IA, la cible francophone parle peu d'IA générative, mais quand elle en parle, c'est pour la rejeter.** [CALCUL, codage manuel] Sur 9 827 avis Steam FR, seuls 24 (0,24 %) parlent d'IA générative en production, et **19 sur 24 sont hostiles**. Le motif précis le plus fréquent est **l'honnêteté** (non-divulgation), devant « l'insulte slop » et l'emploi des artistes. À l'inverse, **les fonctionnalités IA offertes au joueur** (inZOI) reçoivent 12 avis favorables, 3 curieux, 10 neutres et 3 hostiles sur 28.
10. **Chez les vétérans Dofus, l'IA est désirée contre les bots et méprisée quand elle écrit à la place d'un humain.** [OPINION MAJ. dans le petit échantillon] Des commentaires réclament une « IA qui détecte les bots ». À l'inverse, le créateur HUZ se dit « insulté en tant qu'humain » de lire sur le forum officiel une proposition anti-bots rédigée par ChatGPT. Un logo Dofus refait par IA en miniature YouTube est qualifié de « disrespect ».
11. **Doctrine IA recommandée : « un auteur humain, des agents pour bâtir, aucun texte ni voix IA face aux joueurs, une transparence précise et proportionnée, et l'IA mise en avant là où elle sert le joueur (anti-bot, équilibrage, outils) ».** À éviter : le cadrage « 100 % IA » (19 commentaires hostiles sur 34 sous Codex Mortis), et le silence (Big Walk : plus de 400 avis négatifs pour moins de 0,1 % de code IA non déclaré).
12. **Avant de coder, il faut un « fake door » mesuré** : une page d'atterrissage avec 3 messages A/B/C sur l'IA, un Discord et un sondage, et des seuils go/no-go chiffrés (protocole en fin de dossier).

---

## Chronologie & chiffres clés

| Date | Cas | Fait / chiffre | Statut | Source |
|---|---|---|---|---|
| 12/08/2016 | No Man's Sky | Plus de 212 000 joueurs simultanés sur Steam, moins de 23 000 une semaine plus tard, environ 2 100 fin septembre | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/No_Man%27s_Sky) |
| 2016 (GDC 2017) | No Man's Sky | Environ 10 000 joueurs simultanés attendus, plus de 500 000 reçus | FAIT (dossier frère) | [03-flops/flops-puis-redemption.md](../03-flops/flops-puis-redemption.md) |
| 24/09/2019 | Dofus Rétro | 1 serveur prévu, 5 ouverts au lancement et pleins le jour même ; « presque 300 000 joueurs » sur les ~10 premiers jours | FAIT (dossier frère) | [01-ankama/dofus-1-genese-2004-2009.md](../01-ankama/dofus-1-genese-2004-2009.md) |
| Mars 2022 | Temporis Rétro | 94 696 joueurs | FAIT (dossier frère) | idem |
| Nov. 2023 | Wakfu Ogrest (mono-compte) | 66 000 préinscrits ; accès anticipé de 48 h dans des packs payants ; moyenne Steam 1 161 (×4,8), pic 2 677 | FAIT | [SteamCharts](https://steamcharts.com/app/215080), [wakfu-2018-2026.md](../01-ankama/wakfu-2018-2026.md) |
| 14/03/2024 | Brighter Shores | Révélation (presse : PCGamesN, RPS, VG247) | FAIT | [API Steam News](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2791440&count=100&maxlength=600&enddate=1735689600) |
| 29/04/2024 | Albion, serveur Europe | Record Steam 27 208 ; 358 000 tous canaux selon MassivelyOP (NV) | FAIT / NV | [SteamCharts](https://steamcharts.com/app/761890), [mmo-succes-renaissances.md](../02-succes/mmo-succes-renaissances.md) |
| 06/11/2024 | Brighter Shores (EA) | Pic 17 084 ; multi-compte interdit 6 jours après | FAIT | [SteamCharts](https://steamcharts.com/app/2791440), API Steam News |
| 03/12/2024 | Dofus 3 (Unity) | Plus de 344 000 préinscriptions, 22 serveurs | FAIT (dossier frère) | [ankama-ecosysteme-waven-flops.md](../01-ankama/ankama-ecosysteme-waven-flops.md) |
| Déc. 2024 – déc. 2025 | Dofus sur Twitch | Pic d'environ 220 000 spectateurs sur la fenêtre (déduit : 23 800 actuel + baisse affichée de 196 200) ; 19,4 M d'heures vues | CALCUL | [SullyGnome Dofus](https://sullygnome.com/game/dofus/365) |
| 13/11/2025 | Wakfu Néo-serveurs | 64 497 préinscrits ; accès anticipé payant (packs dès 9,99 €) en deux « vagues » ; moyenne Steam 512, pic 1 354 | FAIT | [wakfu-2018-2026.md](../01-ankama/wakfu-2018-2026.md), SteamCharts |
| 17/11/2025 | Hytale | « Hytale is saved » : rachat à Riot, 30 développeurs réembauchés | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Hytale) |
| 08/12 puis 13/12/2025 | Hytale | Création de comptes, puis précommandes (20 $) | FAIT | idem |
| 13/01/2026 | Hytale (EA, hors Steam) | Plus d'1 M de joueurs ; plus de 420 000 spectateurs Twitch ; précommandes = 2 ans de développement financés | FAIT | idem |
| 06/01 → 28/01/2026 | Project: Gorgon 1.0 | Date annoncée 22 jours avant ; 1.0 le 28/01 ; 2e serveur le 31/01, 3e le 06/02 (accès démo coupé sur le serveur saturé), 5e le 23/02 | FAIT | [API Steam News 342940](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=342940&count=40&maxlength=700) |
| Févr. 2026 | Project: Gorgon | Pic 4 114, moyenne 2 231 (×7 par rapport au mois précédent) | FAIT | [SteamCharts](https://steamcharts.com/app/342940) |
| 23/06/2026 | Hytale | Annonce du programme « Shared Source » (code serveur fourni aux joueurs sous licence) | FAIT | [Wikipedia](https://en.wikipedia.org/wiki/Hytale) |
| 14/07/2026 | Dofus | Tot (interview Numerama citée par HUZ) : Dofus n'a « jamais été aussi bien », record de joueurs et de revenus depuis Dofus 3 | FAIT rapporté, NV | [HUZ REPLAY](https://www.youtube.com/watch?v=glr3wlEYU94) |
| 01/10/2026 | Monsters & Memories (EA, hors Steam) | Abonnement ; prévision 10-15k (scénarios 5k-30k) ; un peu plus de 36 000 abonnés cumulés, ~30 000 début novembre ; marge brute 82,1 % | FAIT | [M&M](https://monstersandmemories.com/updates/early-access-launch-review) |
| Oct. 2026 | Steam Next Fest | ~7 100 à 7 200 démos, dont ~35 % déclarent de l'IA | FAIT (dossier frère) | [ia-dans-le-jeu-video-perception.md](../04-tendances/ia-dans-le-jeu-video-perception.md) |
| Févr. 2027 | Steam Next Fest | **Annulé** ; l'édition de juin 2027 est maintenue | FAIT | [Steamworks Next Fest](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest) |

---

## Analyse détaillée

### 1. Comment les petits MMO et les relances ont réellement acquis leurs joueurs

#### 1.1 Project: Gorgon 1.0 (janvier-février 2026) : la longue traîne qui finit par payer

**Contexte & chiffres [FAIT].** Le jeu est porté par un couple de vétérans, en accès anticipé depuis 2018 et autour de 75-165 joueurs Steam en moyenne de 2023 à 2025. La date de la 1.0 est annoncée le 06/01/2026, **22 jours seulement avant** la sortie du 28/01. Le jeu passe à une moyenne de 315 en janvier, puis **2 231 en février (pic 4 114)**. Il redescend ensuite à 1 835 (mars), 1 113 (avril), 685 (mai), 452 (juin), puis **228 en novembre** ([SteamCharts](https://steamcharts.com/app/342940)).

**Canal par canal (reconstitué à partir des annonces Steam)** :
- **Communauté existante + Discord** : l'annonce de la 1.0 renvoie explicitement « ceux qui ne suivent pas notre Discord » à la note de patch, preuve que le Discord est le canal primaire ([API Steam News](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=342940&count=40&maxlength=700)).
- **Événement communautaire avant la sortie** : le créateur de personnages a été testé en avant-première, et les meilleurs presets proposés par les joueurs étaient crédités en jeu (31/10/2025).
- **Démo gratuite** : il existe un « accès démo ». Le 06/02, l'équipe doit **couper l'accès démo** au serveur Dreva saturé et renvoyer les joueurs démo vers les deux autres serveurs.
- **Presse spécialisée après coup** : PCGamesN publie le 01/02 (« turning veterans into pigs to help new players ») puis le 24/02. Ce second article attribue le nouveau pic à un **événement spontané des joueurs** (une soirée de poésie), et non à une nouveauté de contenu.
- **Pas de remise à zéro, mais un « fresh start » optionnel** : les personnages sont conservés, et de nouveaux serveurs sont ouverts pour les nouveaux venus (5 serveurs au 23/02).

**Ce qui a marché / pas marché [ANALYSE].**
- Ce qui a marché : une 1.0 nette, du contenu visible (nouvelle ville, nouveaux modèles de personnages), une démo, un « nouveau serveur conseillé aux nouveaux joueurs », et une culture de joueurs qui produit des histoires racontables.
- Ce qui n'a pas marché : la rétention. La moyenne de mai (685) n'est déjà plus qu'à 31 % de celle de février (2 231), et la tendance reste à la baisse chaque mois. Les annonces d'avril portent surtout sur des bugs (pare-feu Windows, Unity 6.3).

| Pilier (acquisition) | Note /10 | Vers le haut | Vers le bas |
|---|---|---|---|
| Business, timing & marketing | 7 | Date courte et crédible, démo, presse séduite par l'angle « old school » | Aucune campagne créateurs visible |
| Gestion live & communication | 8 | Patchs quasi quotidiens, ton honnête et drôle | — |
| Réalisation technique | 5 | Montée en charge réussie (1 → 5 serveurs) | Crashs, mémoire, pare-feu Windows |
| Social & communauté | 8 | Vétérans « cochons » qui aident les nouveaux, événements spontanés | Dispersion sur 5 serveurs pour 228 joueurs en moyenne |
| Rétention | 4 | — | -90 % entre février et novembre |

#### 1.2 Monsters & Memories (beta 2025-2026, EA le 01/10/2026) : la rareté honnête

**Contexte & chiffres [FAIT].** Le projet est mené par 49 personnes, en grande partie bénévoles. Le jeu est hors Steam et sur abonnement.
- **Accès à la bêta par loterie** (« Beta Lottery »), avec des serveurs ouverts 24 h/24 et « des milliers de joueurs chaque semaine ». Un **Open Playtest** a eu lieu du 29/05 au 07/06 ([M&M](https://monstersandmemories.com/updates/early-access-launch-october-1-2026)).
- Le studio refuse de prendre de l'argent avant que le jeu soit en ligne, merch compris, en réponse aux accusations de « rug pull ».
- Il visait 10 000 à 15 000 abonnés (scénarios de 5 000 à 30 000) et prévoyait 30 à 40 % de churn le premier mois. Résultat : **un peu plus de 36 000** abonnés cumulés, et **environ 30 000** début novembre ([bilan](https://monstersandmemories.com/updates/early-access-launch-review)).
- Selon le studio, le lancement a ressemblé à une grosse version de ses stress tests précédents (« a really big version of our earlier stress tests »). L'intérêt des joueurs de WoW Classic a nettement augmenté juste avant la sortie, au moment où WoW: Forever était annoncé.

**Ratio calculable [CALCUL]** : abonnés payants début novembre / cumul ≈ 30 000 / 36 000 ≈ **83 %**. Il s'agit de joueurs **payants**, et le studio prévoyait au moins 30 à 40 % de churn le premier mois. **Prudence** : ce ratio porte sur des abonnements, alors que les ratios Steam du dossier portent sur des joueurs simultanés moyens. Les deux ne sont **pas comparables**. Le studio annonce aussi que le chiffre va baisser, et la facturation a ouvert dès septembre. « Quand on paie, on reste » est donc une **[HYPOTHÈSE]** plausible, pas un fait démontré.

**Leçon** : la loterie de bêta et les stress tests répétés ont servi d'**entraînement à la montée en charge** et de **générateur de désir**, sans frustration perçue comme commerciale, puisque rien n'était vendu.

#### 1.3 Brighter Shores (EA le 06/11/2024) : un pic de légitimité, pas une base

**Faits [FAIT].** Le jeu est révélé le 14/03/2024 par une vague de presse (PCGamesN, Rock Paper Shotgun, VG247), toute fondée sur **le nom d'Andrew Gower**. Il reste environ 8 mois en « Coming Soon », puis sort le 06/11/2024 en F2P (épisodes 1 et 2 gratuits). Pic de **17 084**, moyenne de 7 686 en novembre, puis 2 243 (décembre), 1 197 (janvier) et 775 (février). La moyenne est de **102 en novembre 2026** ([SteamCharts](https://steamcharts.com/app/2791440)). Dès le 08/11, le studio publie « please give it a chance » pour défendre son système de professions par épisode. Le 12/11, il **interdit le multi-compte**.

**Pourquoi le pic n'a pas tenu** : voir les dossiers frères [faisabilite-mmo-solo.md](../05-tech-ia/faisabilite-mmo-solo.md) et [architecture-sociale-mmo-guildes-interdependance.md](architecture-sociale-mmo-guildes-interdependance.md). Le jeu était trop instancié, avait peu d'interactions sociales et pas d'endgame. **La légitimité achète l'essai, pas la rétention.**

#### 1.4 Hytale (EA le 13/01/2026) : préventes rapides sur une audience dormante

**Faits [FAIT, [Wikipedia](https://en.wikipedia.org/wiki/Hytale)].**
- **Séquence très courte** : annonce de la résurrection le 17/11, vidéo « raw » de 16 minutes le 18/11, comptes le 08/12, précommandes le 13/12, sortie le 13/01. Il s'écoule **moins de 2 mois** entre l'annonce et la sortie.
- **Communication** : le jeu « n'est pas encore bon » ; le prix est de 20 $ parce que « charging more didn't feel right ».
- **Distribution** : hors Steam, justifié par l'état inachevé du jeu.
- **Résultats** : plus d'1 M de joueurs, plus de 420 000 spectateurs Twitch, 2 ans de développement financés par les seules précommandes.

**Analyse.** Hytale n'a pas « acquis » ses joueurs en 2 mois : il a **réactivé** une audience accumulée depuis le trailer de 2018. La leçon transposable ne porte pas sur la durée de la campagne, mais sur trois points :
- **l'honnêteté** comme argument de vente ;
- un **prix bas assumé** ;
- un **tunnel compte → précommande → sortie** qui convertit l'attente en trésorerie.

Pour nous, le point de départ est l'audience dormante des **ex-joueurs Dofus/Wakfu**, qui n'appartient à personne.

#### 1.5 Albion, serveur Europe (29/04/2024) : un serveur neuf comme campagne marketing

**Faits [FAIT, [SteamCharts](https://steamcharts.com/app/761890)].** Moyenne Steam : 7 674 en mars 2024, 8 272 en avril (pic 27 208), **14 672 en mai**, 11 531 en juin, 9 618 en juillet, 9 263 en août et 8 479 en septembre. Le serveur était vendu comme un départ « sans le bagage économique et politique » de l'ancien serveur (dossier frère [mmo-succes-renaissances.md](../02-succes/mmo-succes-renaissances.md)).

**[CALCUL]** Après 5 mois, le gain net de moyenne est d'environ **+10 %** par rapport à mars. **Un serveur neuf est un excellent outil d'acquisition ponctuelle, mais un mauvais outil de croissance durable** si le jeu de fond ne change pas.

#### 1.6 Ankama : Dofus Rétro, Temporis, Ogrest, Néo, Dofus 3

**Faits** (dossiers frères [dofus-1-genese](../01-ankama/dofus-1-genese-2004-2009.md), [wakfu-2018-2026](../01-ankama/wakfu-2018-2026.md), [ankama-ecosysteme](../01-ankama/ankama-ecosysteme-waven-flops.md), [07-youtube/dofus.md](../07-youtube/dofus.md)) :
- **Canal n°1 : la préinscription + le serveur neuf + les créateurs FR.** Ogrest : 66 000 préinscrits. Néo : 64 497. Dofus 3 : plus de 344 000.
- **Accès anticipé payant** (Ogrest : 48 h dans des packs ; Néo : 3 jours, packs à partir de 9,99 €), officiellement pour « étaler la charge » en deux vagues. **[OPINION MAJ.]** C'est vécu comme une rareté monétisée, et même le fansite Guidactik la trouve « discutable ».
- **Rétention mensuelle sur Steam [CALCUL]** :
  - Ogrest : mois 2 / mois 1 = 610 / 1 161 = **53 %** ; mois 4 / pic = 300 / 2 677 = 11 %.
  - Néo : mois 2 / mois 1 = 445 / 512 = **87 %** (mais novembre ne compte que 18 jours) ; mois 4 / pic = 224 / 1 354 = 17 %.
- **Les Temporis sont le meilleur aimant à retours.** Poachimpa avance « Osatopia : 400 000 joueurs par jour » (NV). Leur absence sur Dofus 3 depuis 2023 est vécue comme un scandale (dossier [07-youtube/dofus.md](../07-youtube/dofus.md)).

#### 1.7 Tableau de synthèse des cas

| Cas | Levier d'acquisition principal | Pic (Steam) | Moy. mois 1 | Moy. mois 2 / mois 1 | Moy. mois 4 / pic | Capacité prévue → réelle |
|---|---|---|---|---|---|---|
| No Man's Sky (2016) | Hype AAA indé | 212 000 | — | — | ~1 % (fin sept.) | 10k attendus → 500k+ |
| Dofus Rétro (2019) | Nostalgie 1.29 | hors Steam | ~300k MAU (10 jours) | NV | NV | 1 serveur → 5 pleins J1 |
| Wakfu Ogrest (2023) | Préinscription + mono-compte | 2 677 | 1 161 | 53 % | 11 % | NV |
| Albion Europe (2024) | Serveur neuf | 27 208 | 14 672 (mai) | 79 % | 34 % (août) | NV |
| Brighter Shores (2024) | Légitimité du créateur | 17 084 | 7 686 | 29 % | 4,5 % | NV |
| Wakfu Néo (2025) | Préinscription + fresh start + EA payant | 1 354 | 512 | 87 % | 17 % | 2 vagues |
| Hytale (2026) | Audience dormante + précommande | hors Steam | 1 M+ joueurs | NV | NV | « early server strain » |
| Project: Gorgon 1.0 (2026) | 1.0 + démo + Discord + presse | 4 114 | 2 231 | 82 % | 17 % | 1 → 5 serveurs en 26 j |
| Monsters & Memories (2026) | Loterie de bêta + abonnement | hors Steam | 36k abonnés | ~83 % des abonnés (métrique différente, non comparable) | NV | 10-15k prévus → 36k |

**Ratio préinscription → actifs J30.** Il n'est **pas calculable** sur données publiques : Ankama ne publie pas ses actifs, et Steam n'est qu'une fraction de ses joueurs. **[HYPOTHÈSE de planification, à remplacer par nos mesures]** :
- pic simultané = 5 à 15 % des préinscrits actifs (ayant ouvert au moins un e-mail) ;
- moyenne du mois 2 = 30 à 80 % de celle du mois 1 (fourchette observée ci-dessus) ;
- plancher du mois 4 = 10 à 20 % du pic.

### 2. Les outils Steam pour un MMO

- **Steam Playtest [FAIT, [Steamworks](https://partner.steamgames.com/doc/features/playtest)]** :
  - c'est une application « enfant », sans page ni avis propres ; les inscriptions s'affichent sur la page du jeu principal, ce qui permet de **wishlister en même temps** ;
  - deux modes : « limited » (accès accordé par lots, tirage aléatoire, sélection par pays) ou « open » ;
  - **invitations d'amis** (1 à 3 par joueur, amis depuis 30 jours ou plus), avec une croissance qui peut être composée ;
  - au-delà d'environ 50 000 clés, c'est en pratique une bêta ouverte ;
  - pas de NDA, et **interdiction de faire payer l'accès** ;
  - aucune donnée de conversion publiée.
  - **[ANALYSE]** Pour un MMO, c'est l'outil parfait des vagues : chaque vague est une cohorte mesurable, les invitations d'amis recréent des groupes et des guildes, et la rareté reste gratuite.
- **Démos de MMO** : elles existent et servent. Project: Gorgon a une démo, assez utilisée pour saturer un serveur. Brighter Shores fait office de démo avec ses épisodes gratuits. **[ANALYSE]** Pour nous, la bonne « démo » est un **niveau gratuit plafonné sur le vrai serveur** (niveau maximum, une zone), pas un build hors ligne. Il est aussi plus difficile à cloner qu'une démo locale, alors que le clonage des démos par IA est une menace documentée en 2026 (dossier [ia-dans-le-jeu-video-perception.md](../04-tendances/ia-dans-le-jeu-video-perception.md)).
- **Next Fest [FAIT, [Steamworks](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest)]** :
  - une seule participation par jeu ; une démo publique jouable est obligatoire ; le jeu ne doit pas sortir avant la fin du festival ;
  - février 2027 est **annulé** ; juin 2027 est prévu ;
  - Valve déconseille de laisser un Playtest ouvert pendant le festival.
  - Contexte : environ 7 100 à 7 200 démos en octobre 2026 ; un objectif « classique » d'environ 50 000 wishlists à l'entrée (dossier [culture-viralite-communaute.md](../04-tendances/culture-viralite-communaute.md)).
  - **[ANALYSE]** Le Next Fest est un **bonus**, pas un pilier, pour un MMO solo : saturé, unique, et mal adapté à un monde persistant.
- **Page « Coming Soon » [FAIT, [Steamworks](https://partner.steamgames.com/doc/store/coming_soon)]** :
  - minimum 2 semaines, sans maximum ;
  - « pas d'inconvénient clair » à une longue durée, sauf si le jeu change beaucoup ;
  - selon Valve, les wishlisteurs anciens achètent à peu près autant que les récents ;
  - Steam envoie un e-mail à tous les wishlisteurs à la sortie.
  - **[ANALYSE]** On ouvre la page **dès que la DA est verrouillée**, pas avant (car le style IA ou « code » doit être stable).
- **Files d'attente et vagues : rareté ou frustration ?**
  - **[OPINION MAJ.]** La rareté est acceptée quand elle est **gratuite et aléatoire** (loterie de M&M, Playtest « limited »).
  - Elle est rejetée quand elle est **payante** (packs Néo et Ogrest).
  - Les files d'attente subies au lancement sont citées comme défaut (« carrément au lancement du jeu il peut y avoir de la file d'attente », avis Steam FR d'ARC Raiders, 91 h, corpus codé), mais rarement comme motif d'abandon.

### 3. L'écosystème des créateurs francophones

#### 3.1 Twitch : top chaînes Dofus et Wakfu (365 jours au 03/12/2026, [SullyGnome](https://sullygnome.com/game/dofus/365/watched))

**Dofus, toutes langues** : 13,2 M d'heures vues (-31,9 %), 1 500 spectateurs en moyenne, pic de 23 800, 8 000 streamers. Sur la fenêtre précédente (déc. 2024 – déc. 2025), le pic était d'environ 220 000 [CALCUL].

| # | Chaîne | Heures vues | Heures streamées | Moy. spect. | Pic | Followers |
|---|---|---|---|---|---|---|
| 1 | Humility | 1 330 730 | 788 | 1 687 | 4 274 | 230 083 |
| 2 | BARBE___DOUCE | 1 242 451 | 2 055 | 605 | 1 680 | 74 465 |
| 3 | ProTeam | 1 180 662 | 1 210 | 975 | 5 114 | 77 047 |
| 4 | Huzounet (HUZ) | 751 765 | 1 248 | 602 | 3 720 | 132 595 |
| 5 | Laniyelle | 560 856 | 1 454 | 386 | 2 342 | 42 301 |
| 6 | AnkamaLive (officiel) | 396 732 | 185 | 2 142 | 11 871 | 163 423 |
| 7 | SAPEUH | 386 872 | 1 138 | 340 | 2 900 | 100 704 |
| 8 | Marex | 370 851 | 205 | 1 802 | 3 342 | 151 470 |
| 9 | rhobalas_lol | 349 124 | 658 | 530 | 1 278 | 233 373 |
| 10 | Fekah_ | 334 632 | 421 | 795 | 2 184 | 120 031 |
| 11 | lastbaroudeur | 296 249 | 1 615 | 183 | 1 340 | 42 331 |
| 12 | Walkyrip | 262 208 | 1 727 | 152 | 3 285 | 15 356 |
| 13 | Oopico | 225 101 | 1 257 | 179 | 1 819 | 13 196 |
| 14 | QuiizNTV | 170 939 | 1 648 | 104 | 724 | 12 462 |
| 15 | Tarkan_____ | 159 854 | 928 | 172 | 735 | 37 574 |
| 16 | Chap_GG | 132 835 | 115 | 1 150 | 2 172 | 266 408 |
| 17 | Himala_Dofus | 132 068 | 2 072 | 64 | 264 | 5 279 |
| 18 | DeplaisanceImagiro | 129 769 | 1 696 | 76 | 440 | 4 235 |
| 19 | Titiloo7 | 123 198 | 1 493 | 83 | 384 | 5 125 |
| 21 | Nozadah | 104 306 | 211 | 494 | 1 130 | 79 668 |

**Wakfu, toutes langues** ([SullyGnome](https://sullygnome.com/game/wakfu/365)) : 942 000 heures vues (-46,8 %), 107 spectateurs en moyenne, pic de 2 900 (contre environ 12 800 un an plus tôt, probablement au moment de Néo [CALCUL, NV pour la date]), 1 700 streamers. Top : **Nozadah** (157 196 h, 536 en moyenne), revshiny (ES), A_Ficah, Hexotik00, Ymoka, Gyft___, IttleDew, Yodahkiin_, KazunaSan, puis AnkamaLive, Humility, Lilith, BARBE___DOUCE, Zer4toul et Saintone (EN, 160 322 followers) en passage.

**Lecture [ANALYSE]** :
- Trois profils se dégagent :
  - **les « piliers »**, qui streament plus de 1 000 h par an pour 100 à 600 spectateurs (Barbe Douce, Laniyelle, Walkyrip, lastbaroudeur) ;
  - **les « gros passages »**, qui font moins de 300 h par an mais plus de 1 000 spectateurs (Marex, Chap_GG, Humility sur Wakfu) ;
  - **les analystes critiques** sur YouTube (HUZ, Shacoy, Poachimpa, Last-baroudeur, Isedith ; corpus [07-youtube/dofus.md](../07-youtube/dofus.md)).
- **Pour un lancement solo, les piliers comptent plus que les gros passages** : ils ont besoin d'un jeu de rechange quand Dofus baisse, et leur public est exactement notre cible.
- 47 des 50 premières chaînes sont **francophones** (exceptions : DofusAoCubo, PT ; TorrenteArcano et elchimbitaa, ES). La scène hispanophone est le **deuxième marché** visible.

#### 3.2 YouTube FR (corpus du projet)

Vues relevées le 03/12/2026 : Le Protagoniste (712 000, vidéo sponsorisée par Ankama et **saluée** par les commentaires à 1 200 likes), Konbini/Tot (657 000), Shacoy (319 000), Poachimpa (247 000), Anyme TV (189 000), Julien Tellouck/Tot (180 000), Isedith « MMO Foireux » (164 000), HUZ (138 000), HUZ REPLAY (100 000), Last-baroudeur (72 000), DAIGO (62 000), Luframe « 100 h sur Wakfu » (47 000).

**[ANALYSE]** Le format qui marche est la **rétrospective et l'analyse** (« pourquoi X est mort », « j'ai arrêté après 15 ans »). Un nouveau jeu tactique peut s'y inscrire comme **réponse** à ces vidéos (« le jeu que les vétérans demandaient »). Il faut cependant respecter les limites juridiques : pas de « Dofus-like » dans la publicité payante, voir [risques-juridiques-ip-ia-regulation.md](risques-juridiques-ip-ia-regulation.md).

#### 3.3 Conditions habituelles et effet mesuré

- **Ankama [FAIT rapporté]** :
  - le code créateur ne compte que les nouveaux comptes et les retours après un an d'absence (HUZ, [05:05](https://www.youtube.com/watch?v=U6ob6OL_EBg&t=305s)) ;
  - **80 € en 15 mois** pour Last-baroudeur ([12:06](https://www.youtube.com/watch?v=BYTlHqGHDgA&t=726s)) ;
  - le programme partenaires « n'apporte rien » et pousse au silence (Shacoy, [22:18](https://www.youtube.com/watch?v=XhHuat5wi80&t=1338s)) ;
  - des commentaires moquent les partenaires jugés complaisants (8 à 18 likes).
- **Twitch Drops [FAIT, [doc Twitch](https://dev.twitch.tv/docs/drops/)]** :
  - aucun statut de partenaire ni frais mentionnés ;
  - durée de visionnage typique de 15 à 30 min (3 à 6 h pour les récompenses de valeur) ;
  - récompenses **sans valeur monétaire** et idéalement non échangeables ;
  - liste blanche de créateurs possible ;
  - le développeur doit livrer les récompenses jusqu'à 14 jours après la campagne.
  - **[ANALYSE]** C'est compatible avec des cosmétiques liés au compte. C'est un levier gratuit pour un solo, **à condition d'avoir un système de comptes liés**.
- **Codes créateurs avec partage de revenus** (Epic Support-A-Creator, programme créateurs d'Albion) : les pages officielles sont inaccessibles (404 / 403). **[NV]** On cite souvent environ 5 % pour Epic, chiffre non revérifié.
- **Effet mesuré d'un passage de streamer sur un MMO indé** : **non trouvé** pour Project: Gorgon, Brighter Shores ou M&M. Les seuls effets chiffrés du corpus concernent des jeux solo :
  - Balatro : 2 440 → 28 661 wishlists après Northernlion ;
  - Schedule I : xQc ;
  - Hytale : 420 000 spectateurs en simultané (dossiers [indes-solo-dev.md](../02-succes/indes-solo-dev.md), [07-youtube/indes-solo-dev-et-marketing.md](../07-youtube/indes-solo-dev-et-marketing.md)).
- **TikTok et Shorts FR (« je joue à un Dofus-like »)** : **non couverts** (aucune recherche possible, plateformes non lisibles).

#### 3.4 Discord comme canal primaire

- Project: Gorgon renvoie à son Discord pour les annonces critiques.
- Les guildes Wakfu mono-compte recrutent sur Discord (dossier [architecture-sociale](architecture-sociale-mmo-guildes-interdependance.md)).
- Le forum Wakfu de jeuxvideo.com est quasi mort : le sujet le plus récent s'intitule « Pourquoi ce forum est aussi mort ? » (29/08/2026), et les sujets de fond datent de 2023 ([JV.com](https://www.jeuxvideo.com/forums/0-11722-0-1-0-1-0-wakfu.htm), lu via navigateur).
- **La taille des Discord au lancement n'est publiée pour aucun cas** (M&M, PG, Hytale) : **[NV]**.

| Pilier (écosystème créateurs Ankama) | Note /10 | Haut | Bas |
|---|---|---|---|
| Social & communauté | 7 | Scène FR dense, piliers fidèles, AnkamaLive pic à 11 871 | Audiences -32 à -47 % en un an |
| Gestion live & communication | 3 | Sponsoring narratif bien reçu | Silence imposé, code dérisoire |
| Business & marketing | 5 | Préinscriptions massives | Rareté payante, paiement à la seule réactivation |

### 4. Perception de l'IA par la cible francophone

#### 4.1 Corpus et méthode de codage

- **Steam FR** :
  - périmètre : 9 827 avis uniques rédigés en français, pour ARC Raiders (2 473), Call of Duty HQ/BO7 (2 006), Clair Obscur (1 951), The Finals (1 005), inZOI (953), Waven (849), Wakfu (584) et Whispers from the Star (6) ;
  - collecte : filtres Steam « récents », « tendance 3/6/12 mois » et « drôles », langue française ;
  - filtre : « IA / AI / slop / ChatGPT » → **144 avis**, tous codés à la main.
- **YouTube FR** :
  - 80 commentaires sous « ON EST FOUTU ! Le premier jeu 100 % fait par IA est là » ([Lusty](https://www.youtube.com/watch?v=80skVI4jDh8), Codex Mortis) ;
  - 14 commentaires sur l'IA tirés de 7 vidéos de la communauté Dofus/Wakfu/Ankama ou proches (Tellouck/Tot, Barbe Douce, HUZ REPLAY ×2, Luframe, Iconoclaste, Bazar du Grenier).
- **Grille de codage** :
  - catégorie : IA du jeu (ennemis) / IA de modération ou support / IA générative en production / IA comme fonctionnalité joueur / hors sujet ;
  - posture : hostile / neutre / curieux / favorable ;
  - motif : emploi, qualité-« slop », honnêteté, principe, support-ban.

**Total : 238 textes codés**, dont **106 portent réellement sur l'IA comme sujet**. Le seuil de 200 est donc atteint en textes codés, **mais pas en commentaires pertinents**. C'est une limite à assumer.

#### 4.2 Résultats Steam FR [CALCUL]

| Catégorie | n | Hostile | Neutre | Curieux | Favorable |
|---|---|---|---|---|---|
| IA du jeu (comportement des ennemis) | 69 | — | — | — | (très majoritairement louée : ARC) |
| IA générative en production (art, voix, code, musique) | 24 | **19** | 5 | 0 | 0 |
| IA de modération / support / bannissement | 6 | **6** | 0 | 0 | 0 |
| IA comme fonctionnalité joueur (inZOI, Whispers) | 28 | 3 | 10 | 3 | **12** |
| Hors sujet | 17 | — | — | — | — |

**Motifs de l'IA générative (24 avis)** :
- **honnêteté / non-divulgation : 5**, dont « attendre de rafler tous les prix… avant d'annoncer » de l'IA générative ([Clair Obscur](https://steamcommunity.com/app/1903340/reviews/?browsefilter=mostrecent&filterLanguage=french), 14,7 h) et « absence de mentions sur la page » (CoD, 73,8 h) ;
- **« slop » utilisé comme insulte : 4**, par exemple « faire des jeux… avec chatgpt » à propos d'un parry raté, ou une musique de lobby qui « donne l'impression d'être générée par IA » ;
- **principe / refus : 4**, par exemple « Dommage qu'ils utilisent de l'IA générative… je préfère ne pas pousser plus » (ARC Raiders, 2 h) ;
- **emploi des artistes : 2** (« des IA pour des bannières plutôt que des artistes ») ;
- **qualité (voix, DA, code buggé) : 4**.

**Lecture** :
- **Le volume est minuscule** : 0,24 % des avis FR parlent d'IA générative, même sur des jeux en pleine polémique. Sur ARC Raiders (14 M de ventes), 5 avis seulement sur 2 473.
- **L'IA ennemie est un compliment** : « L'IA est tout simplement la meilleure que j'aie jamais vue » (ARC, 92,9 h).
- **L'IA de support et de bannissement est la plus haïe** : « une IA vous répond systématiquement », bannissement « après 2 000 heures » (ARC, 1 975,9 h). Pour un MMO, c'est un **risque direct** : modération et support doivent rester **visiblement humains en appel**.
- **Les outils IA pour le joueur sont majoritairement acceptés** : « Systèmes d'IA très bien pensés, notamment pour créer textures, objets » (inZOI, 4,4 h). Ils restent critiqués quand ils remplacent le contenu (« Beaucoup d'IA, contenu très pauvre », 5,2 h).

#### 4.3 Résultats YouTube FR [CALCUL]

| Corpus | n pertinents | Hostile | Neutre | Curieux | Favorable |
|---|---|---|---|---|---|
| Lusty / Codex Mortis (« 100 % IA ») | 34 | **19** | 8 | 5 | 2 |
| Vidéos communauté Dofus/Wakfu/Ankama | 14 | 6 | 3 | 2 | 3 |
| **Total** | **48** | **25 (52 %)** | 11 | 7 | 5 |

- **Sous Codex Mortis** :
  - le commentaire pertinent le plus liké est « Est-ce vraiment un jeu ou juste une démo d'IA ? » (14 likes) ;
  - suivent le talent « tué » par l'IA (10), le refus net (« je n'y jouerai JAMAIS », 10), et la demande d'un label « Bio » pour les jeux faits à l'ancienne (5) ;
  - un joueur a testé la démo et l'a désinstallée après 2 parties ;
  - **[OPINION MIN.]** : « pour un petit studio, les vidéos IA c'est le top pour les trailers » (0 like).
- **Communauté Dofus/Ankama** :
  - un logo Dofus fait par IA dans une miniature est jugé « très très fort le disrespect » ([Tellouck](https://www.youtube.com/watch?v=2-Al4g7TxHo), 1-2 likes) ;
  - HUZ se dit « insulté en tant qu'humain » de lire une proposition anti-bots écrite par ChatGPT sur le forum officiel, tout en regrettant que ce ne soit pas un vrai système IA d'analyse des bots ([HUZ REPLAY](https://www.youtube.com/watch?v=glr3wlEYU94)) ;
  - trois commentaires **réclament une IA anti-bots** (« le feu par le feu », [HUZ REPLAY](https://www.youtube.com/watch?v=7Tl_ST2HcJM)) ;
  - un commentaire craint que l'IA rende les bots indétectables.
  - Ironie relevée : **des joueurs utilisent eux-mêmes ChatGPT pour écrire leurs critiques**. Un avis Steam négatif sur Waven (471,9 h) assume avoir été « écrit par chatgpt » parce qu'« Ankama ne le mérite pas ».

#### 4.4 Prises de position d'Ankama sur l'IA générative

**Non trouvées.** La page Wikipédia FR d'Ankama ne mentionne pas l'IA (lue jusqu'à 100 000 caractères sur 118 000). Le forum officiel est inaccessible aux outils. **[NV]** C'est un **angle mort à combler** avant toute communication, car une prise de position d'Ankama ferait jurisprudence pour notre cible.

#### 4.5 Quels cadrages passent ? (test sur cas réels)

| Cadrage | Cas réels | Réaction observée | Verdict pour nous |
|---|---|---|---|
| **« 100 % IA » / prouesse technique** | Codex Mortis ; MMO Claude (World of Claudecraft, clone WoW de Stefan 3D AI) | 19 hostiles sur 34 (FR) ; « c'est un clone » (EN, dossier [ia-et-jeux.md](../07-youtube/ia-et-jeux.md)) | **À proscrire.** Le message attire la curiosité, pas la fidélité. |
| **« IA invisible » (silence)** | Big Walk (<0,1 % de code, 400+ avis négatifs, 19 jurés IGF) ; Clair Obscur (prix retirés) ; CoD (« absence de mentions ») | L'honnêteté est le motif n°1 chez les hostiles FR | **À proscrire.** La découverte est probable : Steam contrôle, et les joueurs cherchent. |
| **« Un dev seul + agents »** (transparence de méthode) | Devlogs de MMO solo (Noia : « d'habitude personne ne finit un MMO », 442 likes) ; Hytale (honnêteté) | Admiration pour l'audace et la régularité ; méfiance si le résultat sent le générique | **Acceptable en second plan**, si le jeu passe d'abord et que l'auteur est visible. |
| **« IA comme mécanique / au service du joueur »** | inZOI (12 favorables sur 28), Whispers (80 % positif), Skyrim de Call Me Kevin (2,75 M de vues), IA anti-bots réclamée | Majoritairement accepté, surtout contre les bots | **À mettre en avant** (anti-bot, équilibrage par simulation, outils de création). |
| **Divulgation minimisante + relecture humaine** | Étude Sulka Haro via Bellular : chez les gagnants, 59 % de formulations « assist » et 21 % de relecture humaine revendiquée, contre 41 % / 12 % chez les flops | Corrélation, pas causalité | **À adopter dans la fiche Steam.** |

**Contexte réglementaire [FAIT pour la règle, NV pour la date]** : la page Steamworks du questionnaire de contenu indique que les gains d'efficacité « ne sont pas l'objet » de la section IA, qui vise le contenu livré et consommé par les joueurs (art, son, narration, localisation…). Le **code** n'y figure pas parmi les exemples ([Steamworks](https://partner.steamgames.com/doc/gettingstarted/contentsurvey)). Wikipedia confirme que Steam n'exigeait pas de déclarer l'usage d'IA pour le code au moment de Big Walk ([Wikipedia](https://en.wikipedia.org/wiki/Big_Walk)). La date de « janvier 2026 » ne vient que d'une vidéo YouTube (dossier [ia-et-jeux.md](../07-youtube/ia-et-jeux.md)), et la page Valve ne la mentionne pas.

**Conséquence majeure [ANALYSE]** : si les assets visuels sont **dessinés par du code** (vectoriel, procédural ; voir [art-par-le-code-vectoriel-procedural.md](../05-tech-ia/art-par-le-code-vectoriel-procedural.md)) plutôt que générés en images, on peut affirmer honnêtement **« aucune image, voix ou texte de jeu généré »**. Cet argument vaudrait plus auprès de la cible que n'importe quelle formule.

---

## Patterns transversaux

1. **La demande est souvent sous-estimée (4 cas documentés sur 4), et la capacité doit être élastique** : 1 → 5 serveurs (Rétro, PG), 50× (NMS), 2,4 à 3,6× (M&M). [FAIT]
2. **Le pic est un événement ; le plancher du mois 4 est le produit.** Le mois 4 tombe à 4,5 à 17 % du pic dans tous les cas où le jeu de fond ne change pas. [CALCUL]
3. **La rareté gratuite et aléatoire (loterie, Playtest limité, invitations d'amis) crée du désir. La rareté payante (packs d'accès anticipé) crée du ressentiment.** [FAIT + OPINION MAJ.]
4. **L'acquisition des petits MMO repose sur une audience préexistante** (nom, licence, trailer culte, nostalgie) **réactivée par un fresh start**. Sans audience préexistante, il faut la **construire** pendant 12 à 24 mois (devlogs, Discord, playtests), à la façon de M&M.
5. **Payer, c'est rester ?** M&M (abonnement) conserve environ 83 % de ses abonnés à 1 mois, et les F2P/EA gratuits perdent bien plus de joueurs simultanés. [HYPOTHÈSE : les deux métriques ne sont pas comparables, et l'échantillon est d'un seul cas]
6. **Les créateurs FR sont concentrés, en baisse sur Dofus/Wakfu, et mal traités par Ankama** : c'est une opportunité de recrutement. [FAIT + ANALYSE]
7. **Sur l'IA, la cible juge l'honnêteté et le résultat, pas la technique.** L'IA est tolérée en coulisses quand le jeu est excellent (ARC Raiders : 5 avis sur 2 473), punie quand elle est cachée ou visible et « cheap », et réclamée quand elle protège le joueur (anti-bots).
8. **Le texte IA face à la communauté est un tabou spécifique** : être « insulté en tant qu'humain », un « mail de com' rédigé par l'IA », une réponse de support par IA. Les joueurs, eux, l'utilisent pour écrire leurs critiques, ce qui renforce leur détection du style.

---

## Leçons concrètes pour notre tactical MMORPG

### A. Plan de lancement en phases (calendrier relatif, avec un exemple de dates)

| Phase | Fenêtre (exemple) | Actions | KPI de sortie (go/no-go) |
|---|---|---|---|
| **P0 – Fake door** | M0 – M2 (déc. 2026 → fév. 2027) | Landing page A/B/C (voir protocole), Discord, sondage X, 3 images de DA, une vidéo de 60 s de combat | ≥ 2 000 e-mails ; conversion visite → e-mail ≥ 10 % ; ≥ 1 000 membres Discord ; écart de conversion entre messages IA ≤ 3 points (sinon le message B devient secondaire) |
| **P1 – Pré-annonce et devlogs** | M2 – M8 | Devlog vidéo toutes les 2 semaines (auteur visible, voix humaine), page Steam « Coming Soon » **dès la DA verrouillée**, premiers contacts avec les « piliers » Twitch (top 20 ci-dessus), page « Comment ce jeu est fait » | 10 000 wishlists ; 3 000 Discord ; 5 créateurs piliers qui ont testé |
| **P2 – Playtests en vagues (Steam Playtest « limited »)** | M8 – M14 | Week-ends de 48 h, vagues de 500 → 2 000 → 5 000 joueurs, invitations d'amis activées, ciblage FR/BE/CH/CA puis ES/PT ; stress test à 3× la vague | Rétention de cohorte J7 ≥ 40 % pendant le test ; ≥ 30 % des testeurs qui invitent un ami ; 0 incident de perte de données |
| **P3 – Préinscription et serveur « saison 0 »** | M14 – M16 | Préinscription (compte), date annoncée **3 à 6 semaines avant** (comme PG), Drops Twitch cosmétiques, codes créateurs à partage de revenus ; Next Fest **seulement si** la démo est un serveur F2P plafonné (juin ou octobre 2027, ou 2028) | 50 000 wishlists ; 20 000 préinscrits actifs ; 10 000 Discord |
| **P4 – EA par vagues gratuites** | M16 – M18 | Ouverture par lots horaires (sans pack payant), shards ajoutés à la volée, accès gratuit plafonné (« démo ») + abonnement ou achat ; patch quotidien les 2 premières semaines | CCU J1 de 2 000 à 5 000 (hypothèse) ; rétention de cohorte J7 ≥ 35 %, **J30 ≥ 25 %** ; moyenne du mois 2 ≥ 60 % du mois 1 ; avis Steam ≥ 80 % |
| **P5 – Saisons et 1.0** | M18 – M30 | Première saison « fresh start » à M+3 (le moment où les courbes tombent à 10-17 % du pic), 1.0 quand le plancher est stable | Plancher du mois 4 ≥ 20 % du pic ; churn mensuel payant ≤ 15 % |

### B. Doctrine de communication sur l'IA (recommandation)

1. **Ordre du message** : le jeu d'abord (combat, monde, saison), l'auteur ensuite (un humain qui conçoit, écrit et tranche), la méthode en troisième (« construit avec des agents IA »). Jamais « fait par l'IA », jamais « 100 % ».
2. **Zéro texte, voix ou image générés face au joueur ou à la communauté** : devlogs, notes de patch, réponses Discord et support écrits ou relus et signés par l'humain. C'est la ligne rouge propre à notre cible (« insulté en tant qu'humain »).
3. **Divulgation Steam précise et minimisante, avec relecture humaine revendiquée**, plus une page publique « Comment ce jeu est fait » (outils, ce qui est généré, ce qui ne l'est pas, ce qui est vérifié à la main). Visée : que personne ne puisse « découvrir » quoi que ce soit.
4. **Mettre l'IA en avant là où elle sert le joueur** : détection des bots avec **appel humain garanti**, équilibrage par millions de combats simulés publiés en patch notes, outils de création pour les guildes. Ne **jamais** mettre une IA au guichet du support ou des bannissements sans recours humain.
5. **Si l'art est dessiné par du code**, le dire : « aucune image générée : tout est tracé par du code ». C'est l'argument le plus fort pour un public qui assimile l'IA au « slop ».
6. **Pas de clone, et le prouver** : identité visuelle et univers propres, pas de « Dofus-like » dans les publicités (risque juridique et risque « c'est un clone »).
7. **Créateurs** : liberté de critique écrite noir sur blanc. Code créateur à partage de revenus sur **tous** les comptes recrutés pendant 12 mois (**[HYPOTHÈSE]** 15 à 25 % des revenus nets du compte référé), clés illimitées pour les piliers, Drops cosmétiques. **Budget cash : 0 €** au départ (contrainte du projet). Le coût est variable, proportionnel aux revenus.

### C. À faire / à éviter / idées à voler

- **À faire** :
  - architecture de shards élastiques ;
  - vagues gratuites via Steam Playtest avec invitations d'amis ;
  - mesure de cohortes dès le premier playtest ;
  - fresh start planifié au 3e mois ;
  - Discord comme canal primaire, intégré au jeu (dossier [architecture-sociale](architecture-sociale-mmo-guildes-interdependance.md)).
- **À éviter** :
  - accès anticipé payant (Néo, Ogrest) ;
  - campagne bâtie sur la « prouesse IA » ;
  - support ou ban par IA ;
  - démo locale clonable ;
  - pic sans plancher.
- **Idées à voler** :
  - la **loterie de bêta** (M&M) ;
  - « nouveau serveur conseillé aux nouveaux » (PG) ;
  - la franchise « pas encore bon » et le prix bas (Hytale) ;
  - le **Shared Source** comme garantie de pérennité (Hytale) ;
  - les vétérans « cochons » qui aident les nouveaux (PG) ;
  - la **soirée de poésie** : laisser les joueurs créer les événements.

### D. Protocole de fake door / sondage à lancer nous-mêmes (avant de coder)

- **Support** :
  - une landing page statique (3 visuels de DA, une boucle de combat de 30 à 60 s, un paragraphe de concept) ;
  - un bouton « Je veux jouer (préinscription gratuite) » qui recueille l'e-mail, avec un consentement RGPD explicite et une case Discord ;
  - **aucun paiement, aucune fausse promesse de date**.
- **Trois variantes aléatoires (A/B/C), à trafic égal** :
  - **A** – sans mention de l'IA ;
  - **B** – « un auteur humain, un monde construit avec des agents IA ; aucune image, voix ni texte de jeu généré » ;
  - **C** – « l'IA contre les bots et pour l'équilibrage ; un humain répond à chaque appel ».
- **Mesures** : taux visite → e-mail, e-mail → Discord, et une question post-inscription sur une échelle de 1 à 5 (« Ce projet utilise des agents IA pour le code : ça vous rend… plus méfiant / indifférent / plus curieux »), avec une question libre.
- **Taille d'échantillon [CALCUL]** : pour détecter un écart de 10 % contre 13 % de conversion (α = 0,05, puissance 80 %), il faut **environ 1 800 visiteurs par variante, soit environ 5 400 au total**.
- **Trafic (0 €)** : posts dans des communautés francophones de MMO tactiques (en respectant leurs règles), mini-devlog YouTube et Shorts, contact de 5 à 10 « piliers » Twitch de taille moyenne (100 à 600 spectateurs), sondage X (biais connu : à utiliser seulement pour le ton). UTM par source.
- **Seuils de décision** :
  - si B est inférieur à A de plus de 3 points, l'IA reste en coulisses mais documentée (page « Comment ce jeu est fait ») et n'apparaît pas dans l'accroche ;
  - si C est supérieur ou égal à A, l'anti-bot IA devient un argument d'accroche ;
  - si les réponses libres comptent plus de 30 % de « slop / clone », il faut retravailler la DA avant tout.
- **Coder les réponses libres** avec la même grille que ce dossier (hostile / neutre / curieux / favorable et motif), pour comparer.

---

## Zones d'ombre

- **Aucune recherche web possible** (quota épuisé) : pas de données sur TikTok ou les Shorts FR, ni sur X, ni sur les forums JV.com et Ankama consacrés à l'IA (vérification Cloudflare non contournée), ni sur la position officielle d'Ankama sur l'IA générative.
- **Ratio préinscription → actifs J30** : non publié pour aucun cas. Les ratios du dossier sont mensuels et calculés sur la fraction Steam.
- **Taille des Discord au lancement** (PG, M&M, Hytale, Brighter Shores) : non trouvée.
- **Effet chiffré d'un passage de streamer sur un MMO indé** : non trouvé. Seuls existent des cas de jeux solo.
- **Conditions des programmes créateurs** Epic (Support-A-Creator) et Albion : pages inaccessibles (404 / 403). Le « 5 % » d'Epic est NV.
- **Pic Twitch de Dofus d'environ 220 000** : déduit de l'écart affiché par SullyGnome. La date exacte (probablement la sortie de Dofus 3) et la chaîne ne sont pas vérifiées. Idem pour le pic Wakfu d'environ 12 800.
- **SullyGnome** : lecture interrompue par une vérification anti-bot sur Project: Gorgon. Pas de données Twitch pour PG, Brighter Shores ni Hytale.
- **Codage IA** :
  - 106 textes pertinents seulement (sur 238 codés), dont 58 avis Steam FR et 48 commentaires YouTube FR ;
  - un seul codeur, sans double codage ;
  - beaucoup de commentaires YouTube à 0-2 likes ;
  - les avis Steam proviennent de joueurs de jeux grand public, pas exclusivement de vétérans Dofus/Wakfu ; seuls Waven et Wakfu (1 433 avis) représentent strictement la cible, et ils ne contiennent que 4 mentions de l'IA ;
  - l'échantillon francophone strictement « vétéran Ankama » reste donc **faible**.
- **Black Ops 7** : les avis de l'application 3606480 n'ont pas été servis ; j'ai utilisé l'application Call of Duty HQ (1938090).
- **Interview de Tot du 14/07/2026 (Numerama)** : connue seulement via la vidéo de HUZ.

---

## Vérification (2026-12-03)

Relecture adversariale : 8 affirmations centrales ont été confrontées à leur source primaire, relue le 3-4 décembre 2026 avec WebFetch. Le quota WebSearch était épuisé pendant la vérification, donc **aucune nouvelle source n'a été cherchée**, seulement les sources citées.

**Sources interdites** : aucune source Reddit ni ResetEra n'était citée. Rien n'a été retiré.

| # | Affirmation | Verdict | Détail |
|---|---|---|---|
| 1 | « Tous les lancements de MMO ont sous-estimé la demande, facteur 2 à 50 » | **Corrigée (sur-généralisation)** | Les chiffres sont exacts : NMS 10 000 attendus contre plus de 500 000 sur PS4 et PC (Wikipedia, section GDC 2017) ; PG de 1 à 5 serveurs entre le 28/01 et le 23/02/2026 (API Steam News ; le 4e serveur n'est pas annoncé dans le flux) ; M&M avec 36 000 abonnés pour 10 000 à 15 000 prévus. Mais « tous » est faux : la capacité prévue n'est pas connue pour 4 des 9 cas, et NMS n'est pas un MMO. Reformulé en « 4 cas documentés sur 4 ». |
| 2 | « Le pic fond de 83 à 96 % en 3-4 mois » | **Confirmée, nuancée** | SteamCharts revérifié : Brighter Shores 775 / 17 084 = 4,5 % ; Ogrest 300 / 2 677 = 11 % ; Néo 224 / 1 354 = 17 % ; PG 685 / 4 114 = 17 % ; Albion 9 263 / 27 208 = 34 %. Nuance ajoutée : on compare une moyenne à un pic instantané, et Albion fait exception. Dans §1.1, la phrase « mois 4 à 31 % du mois 2 » était mal indexée ; elle devient « mai à 31 % de février ». |
| 3 | M&M : 36 000 abonnés, 30 000 début novembre, 82,1 % de marge, 49 personnes | **Confirmée ; conclusion corrigée** | Tous les chiffres sont présents sur les deux pages officielles. La citation « très grosse version » était une traduction libre, remplacée par l'original. Le ratio de 83 % compare des abonnements à des CCU Steam, donc « payer, c'est rester » est rétrogradé en [HYPOTHÈSE]. |
| 4 | Next Fest de février 2027 annulé ; une seule participation ; Playtest déconseillé pendant le festival | **Confirmée** | La documentation Steamworks indique « Steam Next Fest: February 2027 - CANCELLED », « ONE Next Fest » et la recommandation de ne pas laisser un Playtest ouvert. |
| 5 | Steam Playtest : invitations 1 à 3, amis depuis 30 jours, accès payant interdit, ~50 000 clés = bêta ouverte, ciblage par pays, pas de NDA | **Confirmée** | Les formulations de Valve correspondent mot pour mot. |
| 6 | Hytale : rachat le 17/11/2025, 30 développeurs, comptes le 08/12, précommandes le 13/12 à 20 $, EA le 13/01/2026 hors Steam, 1 M+ joueurs, 420 000+ spectateurs, 2 ans financés, Shared Source en juin 2026 | **Confirmée** | Wikipedia confirme tout, y compris « early server strain ». La vidéo de 16 minutes du 18/11 n'a pas été revérifiée. |
| 7 | Project: Gorgon : moyenne 2 231 et pic 4 114 en février 2026, 228 en novembre, date annoncée 22 jours avant, démo coupée sur Dreva | **Confirmée** | SteamCharts et API Steam News (06/01 → 28/01 ; « discontinuing demo access to Dreva »). Le renvoi au Discord est exact (« for those not watching our Discord »). |
| 8 | « Depuis janvier 2026, Steam n'exige plus de déclarer le code IA » | **Partiellement confirmée** | La règle est cohérente avec la page Steamworks actuelle (l'efficacité « n'est pas l'objet », le code n'est pas listé) et avec Wikipedia/Big Walk. **La date de janvier 2026 n'est pas vérifiable** sur la page Valve, qui n'a pas d'historique : elle reste NV, sourcée par une seule vidéo YouTube. |

**Autres contrôles** :
- Brighter Shores (pic 17 084, moyennes mensuelles), Albion (pic 27 208 en avril 2024, 14 672 en mai, +10 % en septembre par rapport à mars) et Wakfu (Ogrest et Néo) : tous **confirmés** sur SteamCharts.
- SullyGnome Dofus : 13,2 M d'heures (-31,9 %) et un pic de 23 800 (-196 200, d'où l'environ 220 000 de l'année précédente) sont **confirmés**. **Incohérence corrigée** : le TL;DR disait 5 826 chaînes, alors que le résumé SullyGnome en affiche environ 8 000 ; le premier chiffre n'a pas pu être retrouvé.
- SullyGnome Wakfu : 942 000 heures (-46,8 %), pic de 2 900 (-9 900) et 1 700 streamers sont **confirmés**.
- Dofus Rétro : « presque 300 000 joueurs » est une mesure de Tot sur les 5 premiers jours d'octobre 2019 (dossier frère, Gamosaurus), pas un comptage officiel de MAU.

**Non revérifié dans cette passe** : le codage des 238 textes (corpus interne, un seul codeur), les chiffres du programme créateurs d'Ankama (vidéos YouTube), « 47 des 50 premières chaînes francophones », les ~7 100 démos et les 35 % d'IA au Next Fest d'octobre 2026, l'étude Sulka Haro / Bellular, et le top 50 SullyGnome par chaîne (la page de résumé met en avant d'autres chaînes, sans chiffres).

---

## Sources

**Données primaires**
- https://steamcharts.com/app/342940 (Project: Gorgon)
- https://steamcharts.com/app/2791440 (Brighter Shores)
- https://steamcharts.com/app/215080 (Wakfu)
- https://steamcharts.com/app/761890 (Albion Online)
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=342940&count=40&maxlength=700
- https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2791440&count=100&maxlength=600&enddate=1735689600
- https://partner.steamgames.com/doc/features/playtest
- https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest
- https://partner.steamgames.com/doc/store/coming_soon
- https://partner.steamgames.com/doc/gettingstarted/contentsurvey (divulgation IA, ajouté lors de la vérification)
- https://en.wikipedia.org/wiki/Big_Walk (code IA non soumis à divulgation, ajouté lors de la vérification)
- https://dev.twitch.tv/docs/drops/
- https://monstersandmemories.com/updates/early-access-launch-review
- https://monstersandmemories.com/updates/early-access-launch-october-1-2026
- https://sullygnome.com/game/dofus/365 et https://sullygnome.com/game/dofus/365/watched
- https://sullygnome.com/game/wakfu/365 et https://sullygnome.com/game/wakfu/365/watched
- https://www.jeuxvideo.com/forums/0-11722-0-1-0-1-0-wakfu.htm
- https://www.jeuxvideo.com/forums/42-11722-73366543-1-0-1-0-pourquoi-ce-forum-est-aussi-mort.htm

**Avis Steam FR codés** (filtre de langue française)
- https://steamcommunity.com/app/1808500/reviews/?browsefilter=mostrecent&filterLanguage=french (ARC Raiders)
- https://steamcommunity.com/app/1903340/reviews/?browsefilter=mostrecent&filterLanguage=french (Clair Obscur)
- https://steamcommunity.com/app/2456740/reviews/?browsefilter=mostrecent&filterLanguage=french (inZOI)
- https://steamcommunity.com/app/1938090/reviews/?browsefilter=mostrecent&filterLanguage=french (Call of Duty HQ)
- https://steamcommunity.com/app/2073850/reviews/?browsefilter=mostrecent&filterLanguage=french (The Finals)
- https://steamcommunity.com/app/2343650/reviews/?browsefilter=mostrecent&filterLanguage=french (Waven)
- https://steamcommunity.com/app/215080/reviews/?browsefilter=toprated&filterLanguage=french (Wakfu)
- https://steamcommunity.com/app/3730100/reviews/?browsefilter=mostrecent&filterLanguage=french (Whispers from the Star)

**YouTube (commentaires FR codés)**
- https://www.youtube.com/watch?v=80skVI4jDh8 (Lusty, Codex Mortis)
- https://www.youtube.com/watch?v=glr3wlEYU94 (HUZ REPLAY, DA Dofus et post ChatGPT)
- https://www.youtube.com/watch?v=7Tl_ST2HcJM (HUZ REPLAY, bots)
- https://www.youtube.com/watch?v=2-Al4g7TxHo (Julien Tellouck, Tot)
- https://www.youtube.com/watch?v=3yHJ9tZeg6c (Barbe Douce)
- https://www.youtube.com/watch?v=I3NCzN4uEz0 (Luframe, Wakfu)
- https://www.youtube.com/watch?v=de-0vuPGF74 (Iconoclaste)
- https://www.youtube.com/watch?v=U6ob6OL_EBg (HUZ, code créateur)
- https://www.youtube.com/watch?v=BYTlHqGHDgA (Last-baroudeur, 80 € en 15 mois)
- https://www.youtube.com/watch?v=XhHuat5wi80 (Shacoy, programme partenaires)

**Faits (encyclopédies, presse pour les faits uniquement)**
- https://en.wikipedia.org/wiki/Hytale
- https://en.wikipedia.org/wiki/No_Man%27s_Sky
- https://fr.wikipedia.org/wiki/Ankama

**Dossiers frères du projet**
- ../01-ankama/wakfu-2018-2026.md, ../01-ankama/dofus-1-genese-2004-2009.md, ../01-ankama/ankama-ecosysteme-waven-flops.md
- ../02-succes/mmo-succes-renaissances.md, ../02-succes/indes-solo-dev.md
- ../03-flops/flops-puis-redemption.md, ../03-flops/mmo-flops-indes-crowdfunding.md
- ../04-tendances/ia-dans-le-jeu-video-perception.md, ../04-tendances/culture-viralite-communaute.md
- ../05-tech-ia/faisabilite-mmo-solo.md, ../05-tech-ia/art-par-le-code-vectoriel-procedural.md
- ../07-youtube/dofus.md, ../07-youtube/ia-et-jeux.md, ../07-youtube/indes-solo-dev-et-marketing.md
- architecture-sociale-mmo-guildes-interdependance.md, risques-juridiques-ip-ia-regulation.md
