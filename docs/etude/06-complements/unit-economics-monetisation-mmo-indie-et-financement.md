# Unit economics d'un MMO indé : conversion, ARPPU, churn, coûts complets et financement d'un dev solo en France

> **Périmètre** : chiffres publics de petits et moyens MMO (Monsters & Memories, Project: Gorgon, Tibia/CipSoft, RuneScape/OSRS/Jagex, Albion Online, Wizard101, Brighter Shores, Hytale, Dofus, Wakfu), benchmarks F2P, coûts réels par poste pour un solo en France (plateformes, paiement, TVA, hébergement, anti-DDoS, génération d'assets, Claude), statut juridique, aides publiques, financement participatif, échange temps de jeu contre monnaie (Ogrines, PLEX, Bonds, WoW Token).
> **Période** : 2001-2026, avec un focus sur 2024-2026.
> **Méthode** : lecture directe de sources primaires (sites officiels, pages tarifaires, service-public.gouv.fr, CNC, SteamCharts, wikis de fans, Wikipédia pour les faits). **Limite importante** : le quota de recherche web (WebSearch) partagé entre les agents de ce workflow était **épuisé dès la première requête**. Toutes les données viennent donc d'environ 50 lectures directes d'URL (WebFetch). Les avis de joueurs sur forums, X et YouTube n'ont pas pu être collectés pour ce dossier ; la voix des joueurs est reprise, en le signalant, des autres dossiers de l'étude. Aucune source Reddit ni ResetEra.
> **Livrable associé** : le tableur paramétrable [`unit-economics-modele-pl.xlsx`](./unit-economics-modele-pl.xlsx) (formules Excel actives : hypothèses, P&L mensuel sur 24 mois pour 3 modèles, seuils de rentabilité, grille de sensibilité churn × conversion, benchmarks sourcés).
> **Date** : 4 décembre 2026.

---

## TL;DR

- **Le coût d'exploitation n'est pas le problème ; la commission et les prélèvements, si.** Sur un abonnement à 7 € TTC vendu à 70 % via Steam, le dev solo en micro-entreprise ne garde que **~3,35 €** (48 %) une fois retirés la TVA (~20 %), la commission pondérée (~22,5 %), les remboursements (3 %) et les cotisations sociales (21,2 %). Vendu en direct via Paddle (5 % + 0,50 $), il garde ~3,90 €. **Le canal 100 % direct (Paddle) vaut ~17 points de marge sur un abonnement à 7 € et ~21 points sur un achat à 20 €, par rapport au 100 % Steam** (chiffre corrigé le 03/12/2026 : la version initiale disait « ~25 points », ce qui surestimait l'écart à cause du fixe de 0,50 $) ([Steam](https://en.wikipedia.org/wiki/Steam_(service)), [Paddle](https://www.paddle.com/pricing), [service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F36232)). FAIT + CALCUL.
- **Seuil de rentabilité très bas.** Avec ~900 €/mois de coûts fixes après lancement (Claude Ultra, serveur dédié Hetzner, compta, assurance, CDN, assets), il faut **~270 abonnés payants** pour couvrir les coûts, et **~870 abonnés** pour payer en plus 2 000 € net par mois au dev. En modèle achat sans abonnement, il faut **~95 ventes par mois** juste pour les coûts fixes, et ~305 ventes par mois avec la rémunération. CALCUL (tableur).
- **Le benchmark le plus utile de 2026 est Monsters & Memories** : MMO indé autofinancé, équipe majoritairement bénévole, **~142 000 $ de coûts de développement sur 2020-2025** (dont 50,7 % de prestataires artistiques), **36 000 abonnés** à l'ouverture de la facturation en septembre 2026, ~30 000 début novembre, **marge brute de 82,1 %**, et des prévisions bâties sur **30 à 40 % de churn le premier mois**. Leur premier poste de coût mensuel est… **les frais du prestataire de paiement** ([launch review](https://monstersandmemories.com/updates/early-access-launch-review), [costs](https://monstersandmemories.com/costs)). FAIT.
- **Taux de conversion historiques** : F2P générique **0,5 à 6 %** de payeurs (Flurry 2011), **1,5 %** (Swrve 2015), la moitié du revenu venant de 10 % des payeurs ([Wikipédia F2P](https://en.wikipedia.org/wiki/Free-to-play)). MMO freemium à abonnement : **RuneScape 2007 ≈ 14 %** des comptes actifs abonnés (1 M payants pour 6 M gratuits) ; **Dofus 2011 ≈ 17 à 25 %** : Wikipédia écrit « trois millions de joueurs […] dont deux millions sont francophones (avec 500 000 abonnés) ». Les 500 000 abonnés sont donc rattachés aux 2 M de francophones (25 %) ; les rapporter aux 3 M mondiaux (17 %) donne une borne basse. Dofus 2008 : « un peu plus de 10 % » d'abonnés **cumulés depuis la sortie** sur 10 M de comptes **créés**, ce qui n'est pas un taux sur les joueurs actifs ([Jagex](https://en.wikipedia.org/wiki/Jagex), [Dofus FR](https://fr.wikipedia.org/wiki/Dofus)). FAIT, avec une ambiguïté de périmètre. Le « 17 % en 2009 » du brief correspond en réalité aux chiffres de 2011.
- **Le modèle « achat + abonnement optionnel » (A) domine nos simulations.** Dans le scénario central, il dégage 237 k€ de trésorerie à M24, contre 173 k€ pour l'achat + saisons (C) et 51 k€ pour le F2P + abo (B). Le F2P ne devient compétitif qu'avec **3 fois plus d'acquisition** et **au moins 4 % de conversion avec un churn d'abonnés ≤ 15 %**. Le prix d'entrée agit à la fois comme revenu immédiat et comme **filtre anti-bot / anti-fraude**. CALCUL + ANALYSE.
- **Le vrai risque de trésorerie, c'est la vie du dev, pas les serveurs.** Hors rémunération, le besoin de trésorerie sur 24 mois n'est que de **~4 k€** (6 mois de pré-production à ~260 €/mois + ~2,5 k€ de frais ponctuels). Avec 2 000 €/mois pour vivre, il monte à **~16 k€** avant le lancement, et le scénario pessimiste F2P perd **45 k€** sur 24 mois. CALCUL.
- **La consigne « seulement l'abonnement Claude » n'est pas tenable au lancement**, mais l'écart est petit : environ **160 €/mois de plus que Claude Max en pré-production, et ~900 €/mois au total après lancement**. Bonne nouvelle : Claude Max (100 $) et Ultra (200 $) incluent **100 $ et 200 $ de crédits API par mois** ([claude.com/pricing](https://claude.com/pricing), [conditions des crédits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)). Avec Haiku 5.5 à 0,10 $/0,50 $ par million de tokens ([tarifs API](https://platform.claude.com/docs/en/about-claude/pricing)), ces crédits couvrent le runtime IA (PNJ, modération) jusqu'à **~2 500 joueurs actifs avec Max et ~5 000 avec Ultra** selon nos hypothèses. Les crédits **expirent chaque mois sans report**, et l'API s'arrête quand ils sont épuisés, sauf si l'on achète des crédits en plus. FAIT (vérifié le 03/12/2026).
- **Statut juridique** : la micro-entreprise (plafond **83 600 €** de CA en prestations de services en 2026, cotisations **21,2 %** en BIC services ou **25,6 %** en BNC) suffit pour la pré-production et un lancement modeste. Le scénario central la fait **exploser dès la première année** (~330 k€ encaissés en 18 mois), et **seules les sociétés commerciales** sont éligibles aux aides CNC de préproduction et de production ainsi qu'au crédit d'impôt jeu vidéo ([F32353](https://entreprendre.service-public.gouv.fr/vosdroits/F32353), [FAJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468)). FAIT.
- **Aides publiques** : le **FAJV « écriture »** (10 000 € par projet, auteur personne physique) exige une **formation RNCP jeu vidéo ou une expérience sur un jeu commercialisé dans les 10 dernières années**, ainsi qu'un projet **écrit et conçu en français** ; la **préproduction** (25-150 k€, 50 % des dépenses) et la **production** (80-200 k€) exigent une société ; le **CIJV** (30 % des dépenses, plafond 6 M€) exige un budget **≥ 100 000 €** et une société à l'IS ([CNC CIJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/credit-dimpot-jeu-video_121078)). FAIT. Prochaines dates de dépôt FAJV : 18/01/2027, 27/04/2027, 20/09/2027.
- **Crowdfunding : les deux contre-exemples de 2026 sont violents.** Ashes of Creation (3,25 M$ sur Kickstarter, alpha à 500 $) a fermé en février 2026 avec 123 licenciements et une plainte de 850 000 $ de son hébergeur cloud ; Stormgate (Kickstarter + ~35 M$ de capital-risque) a **annoncé en avril 2026 l'arrêt de ses services en ligne et un patch hors ligne**, parce que son hébergeur de serveurs a été racheté par une société d'IA (ni l'hébergeur ni l'acheteur ne sont nommés dans la source) ([AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation), [Stormgate](https://en.wikipedia.org/wiki/Stormgate)). À l'inverse, **Hytale** (20 $ en accès anticipé le 13/01/2026) affirme que ses précommandes financent au moins deux ans de développement ([Hytale](https://en.wikipedia.org/wiki/Hytale)). FAIT.
- **Échange temps de jeu ↔ monnaie (Ogrines, PLEX, Bonds, WoW Token)** : aucun éditeur n'a publié de mesure chiffrée de l'effet sur le gold farming. Les faits disponibles : selon Blizzard et Jagex, **la plupart des comptes de bots étaient payés avec des cartes volées**, et les rétrofacturations peuvent devenir un « risque existentiel » pour un studio ([Gold farming](https://en.wikipedia.org/wiki/Gold_farming)). Selon Wikipédia, les Ogrines échangeables contre des kamas ont rendu le **multi-compte « gratuit »**, ce qui aurait changé l'esprit d'entraide de Dofus ([Dofus FR](https://fr.wikipedia.org/wiki/Dofus)). Ce passage **n'a aucune référence** dans l'article : c'est une OPINION non sourcée, cohérente avec les plaintes de joueurs recensées dans les dossiers Ankama, mais pas un fait établi.

---

## Chronologie & chiffres clés

| Date | Jeu / acteur | Fait économique | Source |
|---|---|---|---|
| 02/2002 | RuneScape | Abonnement membre lancé : 2 000 abonnés la 1re heure, 5 000 la 1re semaine | [Jagex](https://en.wikipedia.org/wiki/Jagex) |
| 12/2003 | Jagex | 65 000 membres payants, 29 salariés | [Jagex](https://en.wikipedia.org/wiki/Jagex) |
| Fin 2005 | Dofus | 25 000 abonnés ; zone gratuite créée fin 2005 | [Dofus FR](https://fr.wikipedia.org/wiki/Dofus) |
| 2006 | Dofus | Plus de 100 000 abonnés | idem |
| 05/2007 | RuneScape | > 1 M d'abonnés payants et > 6 M de comptes gratuits actifs (~14 % de payants) | [Jagex](https://en.wikipedia.org/wiki/Jagex) |
| 12/2007 | RuneScape | Suppression de l'échange libre contre les vendeurs d'or : -60 000 abonnés | [RuneScape](https://en.wikipedia.org/wiki/RuneScape) |
| 10/2008 | Dofus | > 10 M de comptes, « un peu plus de 10 % » abonnés (source jugée faible) | [Dofus FR](https://fr.wikipedia.org/wiki/Dofus) |
| 2011 | Dofus | Ogrines (abonnement payable en monnaie achetée) ; 3 M de joueurs dont 2 M francophones, 500 000 abonnés rattachés aux francophones (17 à 25 % selon le dénominateur) | idem |
| 2012 | Dofus / Wakfu | Ogrines vendables contre kamas ; Wakfu à 6 €/mois | idem ; [Wakfu FR](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| Été 2013 | Wakfu | 30 000 joueurs simultanés revendiqués par Anthony Roux ; ces chiffres « permettraient » ~6 000 €/jour, « vingt fois moins que Dofus » (estimation tirée d'un article Gamekult, attribution exacte incertaine) | [Wakfu FR](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| 09/2013 | RuneScape | Bonds (membre achetable avec de l'or du jeu) | [RuneScape](https://en.wikipedia.org/wiki/RuneScape) |
| 2014-2016 | Wakfu | Passage au F2P + boosters ; 2020 : un seul booster à prix réduit (6 €/mois) | [Wakfu FR](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)) |
| 03/2015 | OSRS | Old School Bond : 8,99 € = 14 jours de membre ; taxe de 10 % pour le rendre réechangeable | [OSRS Wiki](https://oldschool.runescape.wiki/w/Old_school_bond) |
| 04/2015 | WoW | WoW Token à 20 $ (30 jours de jeu), revendable contre de l'or | [WoW](https://en.wikipedia.org/wiki/WoW_Token) |
| 10/2018 | Steam | Commission 30 %, 25 % au-delà de 10 M$, 20 % au-delà de 50 M$ par jeu | [Steam](https://en.wikipedia.org/wiki/Steam_(service)) |
| 04/2019 | Albion Online | Passage au F2P ; premium achetable avec l'argent du jeu | [Albion](https://en.wikipedia.org/wiki/Albion_Online) |
| 12/2020 | Stillfront | Rachat de Sandbox Interactive (studio d'Albion), prix non publié | [Stillfront](https://en.wikipedia.org/wiki/Stillfront_Group) |
| 2021 | Jagex | > 100 M£ de CA, > 50 M£ de profit | [RuneScape](https://en.wikipedia.org/wiki/RuneScape) |
| 02/2024 | Jagex | Rachat 910 M£ (CVC, Haveli) | [Jagex](https://en.wikipedia.org/wiki/Jagex) |
| 11/2024 | Brighter Shores | Lancement F2P + Premium Pass, pic Steam 17 084 | [SteamCharts](https://steamcharts.com/app/2791440) |
| 12/2024 | Dofus 3 | Lancement Unity, attaque DDoS dans les heures suivantes | [dossier Dofus 2015-2026](../01-ankama/dofus-2015-2026-touch-retro-unity.md) |
| 12/2025 | Ashes of Creation | Accès anticipé Steam ; fin 2025, SADA (cloud) attaque pour 850 000 $ impayés | [AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation) |
| 13/01/2026 | Hytale | Accès anticipé à 20 $ ; précommandes = au moins 2 ans de dev financés | [Hytale](https://en.wikipedia.org/wiki/Hytale) |
| 19/01/2026 | RuneScape 3 | Retrait de Treasure Hunter (loot box) après un vote de > 120 000 joueurs | [RuneScape](https://en.wikipedia.org/wiki/RuneScape) |
| 28/01/2026 | Project: Gorgon | Sortie 1.0 : 24,50 €, VIP 9,99 €, démo plafonnée au niveau 15 | [Steam](https://store.steampowered.com/app/342940/Project_Gorgon/) |
| 02/2026 | Ashes of Creation | Fermeture (123 salariés), retrait de Steam | [AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation) |
| 04/2026 | Stormgate | Annonce de l'arrêt du jeu en ligne et d'un patch hors ligne : l'hébergeur de serveurs a été racheté par une société d'IA | [Stormgate](https://en.wikipedia.org/wiki/Stormgate) |
| 29/06/2026 | CNC FAJV | Commission : 15 aides à l'écriture de 10 000 € (corrigé : la version initiale indiquait 16) | [FAJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468) |
| 09-11/2026 | Monsters & Memories | Facturation ouverte : 36 000 abonnés, ~30 000 en novembre, marge brute 82,1 % | [launch review](https://monstersandmemories.com/updates/early-access-launch-review) |
| 2025 | CipSoft (Tibia) | 28,32 M€ de CA, 113 salariés | [CipSoft DE](https://de.wikipedia.org/wiki/CipSoft) |

---

## Analyse détaillée

### 1. Benchmarks de conversion, d'ARPPU et de churn

#### 1.1 Monsters & Memories : le cas d'école 2026 du MMO indé à abonnement

**Contexte et chiffres (FAIT).** Le projet est né de discussions en livestream entre fans de MMO « old school ». Fin 2025, l'équipe se décrivait encore comme « all volunteer » et payait tout de sa poche ([update déc. 2025](https://monstersandmemories.com/updates/beta-amp-early-access-update)). La page de transparence détaille **un peu moins de 142 000 $** de coûts de développement entre 2020 et 2025 ([costs](https://monstersandmemories.com/costs)) :

| Poste | Montant | Part |
|---|---|---|
| Prestataires (concept art, personnages, textures) | 71 870 $ | 50,7 % |
| Logiciels et services cloud | 37 303 $ | 26,3 % |
| Serveurs (dev, playtests, pipeline) | 18 875 $ | 13,3 % |
| Comptabilité et juridique (LLC, propriété intellectuelle, marques) | 13 835 $ | 9,8 % |

Après l'ouverture de la facturation en septembre 2026, le jeu a atteint **un peu plus de 36 000 abonnés**, alors que l'équipe en prévoyait 10 000 à 15 000 (plans de secours de 5 000 à 30 000). Début novembre, il restait **environ 30 000 abonnements**, et l'équipe s'attend à une baisse. Les prévisions supposaient « a minimum of 30-40% churn in the first month ». **Marge brute d'octobre : 82,1 %.** Le plus gros poste mensuel est celui des **frais du prestataire de paiement** ; les coûts logiciels vont monter avec les frais de plateforme Unity ([launch review](https://monstersandmemories.com/updates/early-access-launch-review)). Le prix de l'abonnement n'apparaît pas dans les pages consultées.

**Pourquoi c'est pertinent (ANALYSE).**
- **Ordre de grandeur des coûts** : un MMO 3D complet a coûté ~142 k$ en 6 ans, dont la moitié en art externalisé. Pour nous, ce poste est remplacé par la génération IA (quelques centaines à quelques milliers d'euros). Le reste (cloud, serveurs, juridique) représente ~70 k$ sur 6 ans, soit **~1 000 $/mois**, un ordre de grandeur cohérent avec notre hypothèse de ~900 €/mois après lancement.
- **Churn du premier mois** : passer de 36 000 à 30 000 en un à deux mois représente **~17 % de perte**, soit mieux que leurs 30-40 % prévus. **Attention (vérification du 03/12/2026)** : les 36 000 sont un cumul d'abonnements souscrits « depuis l'ouverture de la facturation », et les 30 000 un stock actif début novembre, que l'équipe s'attendait à voir baisser au cours du mois. Ce ~17 % est donc un **plancher**, pas un churn M1 propre. C'est malgré tout le seul chiffre public récent de churn d'abonnement d'un MMO indé que j'ai trouvé.
- **Les frais de paiement sont le premier coût** : cela confirme que le choix du canal (Steam 30 %, Merchant of Record 5 %, Stripe ~1,5 %) pèse plus que l'hébergement.
- **Le modèle « une seule formule d'abonnement, pas de boutique »** (la page des coûts évoque « one basic subscription fee », des pourboires et du merchandising) a été accepté par 36 000 personnes sans essai gratuit documenté. Le public nostalgique du MMO exigeant **paie un abonnement quand il n'y a pas de boutique**.

#### 1.2 RuneScape / OSRS / Jagex : le freemium à abonnement qui dure 25 ans

**FAIT.** L'abonnement membre est lancé en février 2002. En mai 2007, Jagex compte plus d'**1 M d'abonnés payants pour plus de 6 M de comptes gratuits actifs**, soit environ **14 % de payants** ([Jagex](https://en.wikipedia.org/wiki/Jagex)). En 2021, Jagex réalise **plus de 100 M£ de CA et plus de 50 M£ de profit**, soit une marge proche de 50 % ([RuneScape](https://en.wikipedia.org/wiki/RuneScape)). Les deux jeux cumulent plus de 3 Md$ de revenus en janvier 2026 (idem, d'après Game Developer et Ukie). OSRS a battu son record de joueurs simultanés en août 2025 (241 016) ([OSRS](https://en.wikipedia.org/wiki/Old_School_RuneScape)). L'Old School Bond coûte **8,99 € pour 14 jours de membre** ; acheté avec de l'or du jeu, il coûtait 11,5 M de pièces au moment de la lecture, et le rendre réechangeable coûte une taxe de 10 % ([OSRS Wiki](https://oldschool.runescape.wiki/w/Old_school_bond)).

**Leçons (ANALYSE).**
- **La zone gratuite est une démo infinie qui convertit ~1 joueur sur 7.** C'est le benchmark de conversion le plus solide pour notre modèle B.
- **La taxe de 10 % sur le Bond est un puits à monnaie** : chaque conversion retire de l'or de l'économie, ce qui combat l'inflation.
- **La monétisation agressive coûte cher en réputation, même 12 ans après** : Treasure Hunter (loot box, 2014) a été retiré en janvier 2026 après un vote de plus de 120 000 joueurs ([RuneScape](https://en.wikipedia.org/wiki/RuneScape)).

#### 1.3 Dofus et Wakfu : les chiffres d'Ankama

**FAIT.** Dofus compte 25 000 abonnés fin 2005, plus de 100 000 en 2006, puis, en 2011, 3 M de joueurs dont 2 M de francophones « (avec 500 000 abonnés) », soit **~25 % des francophones, ou ~17 % si l'on rapporte ce chiffre aux 3 M mondiaux** (le texte rattache les abonnés aux francophones). En 2008, Wikipédia avance « un peu plus de 10 % » d'abonnés **cumulés depuis la sortie** sur plus de 10 M de comptes créés (communiqué Ankama du 7 octobre 2008), mais signale une source insuffisante. Le record est de 216 000 connexions simultanées (2 mars 2011). Depuis 2011, l'abonnement peut se payer en Ogrines ; en novembre 2013, la semaine d'abonnement passe de 700 à 1 100 Ogrines ([Dofus FR](https://fr.wikipedia.org/wiki/Dofus)). Ankama réalise 45 M€ de CA en 2010 et 37,5 M€ en 2023 (voir le [dossier faisabilité](../05-tech-ia/faisabilite-mmo-solo.md)).

Wakfu est lancé à **6 €/mois** en 2012. À l'été 2013, Anthony Roux revendique 30 000 joueurs simultanés pour un revenu estimé à **6 000 €/jour**, « vingt fois moins que Dofus ». Le jeu passe ensuite au F2P avec boosters (2014-2016), puis à un seul booster à prix réduit (2020). En 2019, selon Roux, les ventes « stagnent » ([Wakfu FR](https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o))).

**Ratio utile (CALCUL).** 6 000 €/jour pour 30 000 joueurs simultanés donnent **~6 € par joueur simultané et par mois**. Si l'on applique un ratio de 5 à 10 joueurs actifs mensuels par joueur simultané (ratio non vérifié, à traiter comme une hypothèse), on obtient **0,6 à 1,2 € de revenu par joueur actif et par mois (ARPU)**. Wakfu, abonnement à 6 €, aurait donc converti environ 10 à 20 % de ses joueurs actifs.

**Pourquoi le passage au F2P n'a pas sauvé Wakfu (ANALYSE, cohérente avec le [dossier Wakfu 2012-2018](../01-ankama/wakfu-2012-2018.md)).** Le F2P est resté dépendant de boosters qui verrouillaient du contenu (politique, héros, Mont Zinit). Les joueurs l'ont perçu comme une démo, voire comme du « P2W indirect ». **Changer de modèle en cours de vie ne crée pas d'acquisition ; cela redistribue une base existante qui se sent trahie.**

#### 1.4 Tibia / CipSoft : 30 ans de rentabilité sur un MMO 2D

**FAIT.** CipSoft réalise **28,32 M€ de CA (2025)** avec 113 salariés (103 en avril 2024). Ses profits ont doublé pendant la pandémie en 2020, et Tibia a dépassé **100 000 joueurs simultanés** cette année-là ([CipSoft DE](https://de.wikipedia.org/wiki/CipSoft)). Le modèle est un F2P avec compte premium mensuel depuis 2001 ([Tibia](https://en.wikipedia.org/wiki/Tibia_(video_game))). Ni le prix du premium ni la part de comptes premium ne figurent dans les sources lues. La page TibiaWiki (Fandom) a renvoyé une erreur 402 : **zone d'ombre**.

**Ratio (CALCUL).** ~250 k€ de CA par salarié. Un MMO 2D simple, avec une identité forte, produit un revenu par tête comparable à celui d'un studio AAA, sans jamais renouveler son moteur.

#### 1.5 Albion Online : le F2P « sandbox » avec premium achetable en monnaie de jeu

**FAIT.** Albion a vendu des Founder's Packs, puis des Starter Packs à la sortie (2017), avant de passer au F2P en avril 2019. Le premium peut s'acheter avec l'or ou l'argent du jeu ; plus de 5 M de comptes sur trois serveurs ([Albion](https://en.wikipedia.org/wiki/Albion_Online)). Sur Steam, la moyenne est de **5 940 joueurs simultanés en novembre 2026**, contre 7 000 à 10 000 en 2025 ; le record est de **27 208 (avril 2024)** ([SteamCharts](https://steamcharts.com/app/761890)). Le studio Sandbox Interactive a été racheté par Stillfront en 2020, pour un prix non publié ([Stillfront](https://en.wikipedia.org/wiki/Stillfront_Group)). La boutique officielle a renvoyé une erreur 403 : **prix du premium non vérifié**.

**ANALYSE.** Albion montre qu'un F2P sans abonnement obligatoire peut tenir **plusieurs milliers de joueurs simultanés pendant 7 ans** avec une économie 100 % joueurs, où l'or acheté se revend contre de l'argent du jeu. Le revers, documenté dans le dossier [business et monétisation](../04-tendances/business-monetisation-2016-2026.md) : l'or achetable alimente l'hôtel des ventes, donc se convertit indirectement en puissance.

#### 1.6 Brighter Shores et Project: Gorgon : la courbe de rétention réelle d'un petit MMO

**Brighter Shores (FAIT).** Le jeu sort en novembre 2024 en F2P : épisodes 1 et 2 gratuits, épisodes suivants via le Premium Pass, sans microtransactions ([Wikipédia](https://en.wikipedia.org/wiki/Brighter_Shores), [Steam](https://store.steampowered.com/app/2791440/Brighter_Shores/)). Ses avis Steam sont « Mitigés » : 67 % positifs sur 8 591, et 45 % sur 30 jours. Le prix du pass n'est pas affiché sur la page Steam. Joueurs simultanés sur Steam ([SteamCharts](https://steamcharts.com/app/2791440)) :

| Mois | Moyenne | Variation | Pic |
|---|---|---|---|
| Nov. 2024 | 7 686 | — | 17 084 |
| Déc. 2024 | 2 243 | -71 % | 4 700 |
| Janv. 2025 | 1 197 | -47 % | 1 936 |
| Févr. 2025 | 775 | -35 % | 1 240 |
| Mars 2025 | 598 | -23 % | 989 |
| Juin 2025 | 303 | — | 436 |
| Déc. 2025 | 211 | — | 386 |
| Nov. 2026 | 102 | — | 176 |

**Project: Gorgon (FAIT)** : 24,50 €, VIP 9,99 €, emplacements de personnage 19,50 €, démo plafonnée au niveau 15 par compétence. Avis : 81 % positifs sur 4 254, et 95 % sur 30 jours (44 avis) ([Steam](https://store.steampowered.com/app/342940/Project_Gorgon/)). Après la sortie 1.0, la moyenne passe de 2 231 joueurs simultanés en février 2026 à 1 113 en avril, 452 en juin et 228 en novembre (dossier [faisabilité](../05-tech-ia/faisabilite-mmo-solo.md), d'après SteamCharts).

**ANALYSE.**
- La perte de joueurs simultanés est de **-50 à -70 % le 2e mois**, puis de -20 à -35 % par mois pendant 3 à 4 mois. Elle se stabilise ensuite vers **0,5 à 5 % du pic** (Brighter Shores : 0,6 % en novembre 2026). C'est ce qui justifie le paramètre « décroissance de l'acquisition = 0,55 » et le plancher d'acquisition dans le tableur.
- Brighter Shores a aussi son propre client hors Steam : SteamCharts **sous-estime** sa population totale.
- **Un pic de lancement de 17 000 joueurs simultanés ne garantit rien** ; l'onboarding et la boucle de jeu décident de la courbe (voir les autres dossiers de l'étude).

#### 1.7 Wizard101, IdleOn et Hytale : données incomplètes

- **Wizard101 (FAIT)** : le joueur choisit entre un abonnement (tous les mondes, PvP classé, etc.) et l'achat de zones à l'unité en Crowns. Chaque zone ne s'achète qu'une fois. KingsIsle annonce ~50 M de comptes créés en 2014 ([Wizard101](https://en.wikipedia.org/wiki/Wizard101)). **Aucun chiffre de revenu ni de part de payeurs.** ANALYSE : l'« achat de zone à vie » est une formule intéressante pour un public qui déteste les abonnements. Le joueur paie le contenu qu'il consomme, et le contenu acheté reste acquis.
- **Legends of IdleOn** : la page Wikipédia n'existe pas (404). Aucune donnée vérifiée. **Zone d'ombre.**
- **Hytale (FAIT)** : accès anticipé le 13/01/2026 à **20 $** (éditions Standard, Supporter et Cursebreaker Founder's) ; plus d'1 M de joueurs peu après le lancement ; les précommandes « funded at least the next two years of development » ; une équipe d'environ 40 à 50 personnes ([Hytale](https://en.wikipedia.org/wiki/Hytale)). Le modèle cosmétique ou saisonnier n'est pas documenté dans la source lue.

#### 1.8 Benchmarks F2P génériques

**FAIT** ([Wikipédia F2P](https://en.wikipedia.org/wiki/Free-to-play)) :
- de **0,5 à 6 %** des joueurs dépensent de l'argent selon la qualité et les mécaniques du jeu (Flurry, 2011) ;
- **1,5 %** de payeurs, et **50 % du revenu venant de 10 %** de ces payeurs (Swrve, 2015) ;
- 50 % du revenu mobile vient de **0,15 %** des joueurs (Recode, 2014) ;
- dépense moyenne d'un payeur mobile F2P : **87 $ en 2015** (Slice Intelligence) ; **550 $** pour Game of War.

**ANALYSE.** Ces chiffres viennent du mobile de 2011-2015, un public très différent d'un tactical MMO PC francophone. Ils donnent une **borne basse** : un F2P sans abonnement, qui ne vit que de cosmétiques, convertit typiquement **1 à 5 %** de ses joueurs actifs. Un MMO avec abonnement et zone gratuite convertit historiquement **10 à 17 %** (RuneScape, Dofus). Je n'ai trouvé **aucune donnée publique sur la part du revenu issue des cosmétiques** dans un MMO.

#### Tableau de synthèse des benchmarks

| Indicateur | Valeur basse | Valeur centrale | Valeur haute | Origine |
|---|---|---|---|---|
| Conversion F2P → payeur (cosmétique) | 0,5 % | 1,5-3 % | 6 % | Flurry 2011, Swrve 2015 |
| Conversion joueurs actifs → abonnés (MMO freemium) | ~10 % (cumulé, faible) | ~14 % | 17-25 % | Dofus 2008, RS 2007, Dofus 2011 (dénominateur ambigu) |
| ARPPU abonnement mensuel | 6 € | 7-10 € | ~19 € (équivalent Bond OSRS) | Wakfu, Gorgon VIP, OSRS |
| ARPU estimé d'un MMO FR freemium | 0,6 € | ~1 € | 1,2 € | Wakfu 2013 (calcul) |
| Churn d'abonnés au 1er mois | ≥ 17 % (plancher observé, cumul vs stock) | — | 30-40 % (prévu) | Monsters & Memories |
| Baisse des joueurs simultanés au 2e mois | -50 % | -60 % | -71 % | Gorgon, Brighter Shores |
| Marge brute d'un MMO indé à abonnement | — | 82 % | — | Monsters & Memories |
| Marge nette d'un gros MMO à abonnement | — | ~50 % | — | Jagex 2021 |
| CA par salarié | — | ~250 k€ | — | CipSoft 2025 |

#### Piliers « business » des benchmarks (notes /10, ANALYSE)

| Jeu | Économie & monétisation | Business, timing & marketing | Gestion live & communication | Progression & rétention | Ce qui tire vers le haut | Ce qui tire vers le bas |
|---|---|---|---|---|---|---|
| Monsters & Memories | 9 | 8 | 9 | ? (trop tôt) | Abonnement simple, transparence financière, coûts minimes | Équipe bénévole, donc dépendance aux bonnes volontés |
| OSRS | 9 | 9 | 9 | 9 | Zone gratuite qui convertit, Bonds taxés, sondages joueurs | Bots endémiques |
| RuneScape 3 | 5 | 7 | 6 | 7 | Base historique | Loot box Treasure Hunter pendant 12 ans |
| Dofus (2005-2011) | 8 | 9 | 7 | 8 | Zone gratuite, abonnement bas, ~17 % de payants | Ogrines → multi-compte |
| Wakfu (2014-2020) | 4 | 4 | 4 | 5 | Prix bas (6 €) | Changements de modèle, boosters verrouillant le contenu |
| Tibia | 8 | 7 | 7 | 8 | Premium stable depuis 2001, coûts bas | Vieillissement technique |
| Albion | 7 | 8 | 7 | 7 | F2P + premium en monnaie de jeu, multiplateforme | Or achetable → puissance indirecte |
| Brighter Shores | 6 | 6 | 5 | 3 | Pas de microtransactions | Rétention catastrophique (-99 % de joueurs simultanés en 2 ans) |
| Project: Gorgon | 7 | 5 | 7 | 5 | Démo plafonnée, prix unique honnête | Lancement 1.0 sans élan durable |

### 2. Coûts réels par poste pour un dev solo en France

#### 2.1 Distribution et paiement

| Poste | Tarif vérifié | Ce qui est inclus | Source |
|---|---|---|---|
| **Steam** | 30 % ; 25 % au-delà de 10 M$ et 20 % au-delà de 50 M$ par jeu ; Steam Direct 100 $ remboursés à partir de 1 000 $ de ventes | Valve encaisse et gère la TVA ; remboursement possible sous 14 jours et < 2 h de jeu ; achats intégrés tiers remboursables seulement si le développeur l'accepte | [Steam](https://en.wikipedia.org/wiki/Steam_(service)), [Remboursements](https://store.steampowered.com/steam_refunds/) |
| **Paddle** (Merchant of Record) | 5 % + 0,50 $ par transaction ; tarif sur mesure possible sous 10 $ | Taxes mondiales collectées et reversées, fraude, rétrofacturations, support acheteur, abonnements | [Paddle](https://www.paddle.com/pricing) |
| **Stripe** (vous êtes le vendeur) | Cartes EEE standard 1,5 % + 0,25 € ; premium 2,8 % + 0,25 € ; internationales 3,15 % + 0,25 € (+2 % de conversion) ; **litige 20 €** ; Stripe Tax 0,5 % ; Radar dès 0,05 € par transaction ; **Managed Payments (MoR) : +3,5 %** | Rien pour la TVA si vous n'ajoutez pas Stripe Tax et que vous ne déclarez pas l'OSS vous-même | [Stripe FR](https://stripe.com/fr/pricing) |
| **Xsolla** | Non public (formulaire de contact) | — | [Xsolla](https://xsolla.com/pricing) |

**ANALYSE.**
- **Petits montants** : le fixe de 0,50 $ de Paddle pèse lourd sur un abonnement à 5 € (~8 % de plus). Il faut **privilégier les abonnements trimestriels ou annuels** et les packs, ou négocier le tarif « faible montant ».
- **Stripe nu** est le moins cher (1,5 % + 0,25 €), mais il vous rend **vendeur** : déclaration OSS, conformité fiscale mondiale, gestion de la fraude. Un litige coûte 20 €, ce qui est **plus cher qu'un abonnement**. Les vendeurs d'or utilisent des cartes volées ([Gold farming](https://en.wikipedia.org/wiki/Gold_farming)) ; pour un solo, le modèle **Merchant of Record** (Paddle, ou Stripe Managed Payments à ~5 % au total) est le bon compromis.
- **Steam reste indispensable pour la découverte** (wishlists, Next Fest), mais chaque euro qui peut passer en direct (abonnement depuis le launcher web, boutique web) gagne ~25 points de marge. Attention aux règles Steam sur les achats intégrés d'un jeu vendu sur Steam. La documentation Steamworks est **ambiguë** : la page générale indique qu'il faut utiliser l'API de microtransactions « so Steam customers can only make purchases from the Steam Wallet » ([microtransactions](https://partner.steamgames.com/doc/features/microtransactions)), tandis que la page d'implémentation précise que Steam n'empêche pas « whatever other mechanisms your game has for selling items » ([implémentation](https://partner.steamgames.com/doc/features/microtransactions/implementation)). **Hypothèse prudente** : les joueurs venus de Steam paient leurs achats en jeu via Steam (donc 30 %), et la vente directe ne concerne que les comptes créés hors Steam. À faire confirmer par Valve avant de concevoir le tunnel de paiement.

#### 2.2 TVA et OSS

**FAIT** ([Commission européenne OSS](https://vat-one-stop-shop.ec.europa.eu/index_en)) : au-delà de **10 000 €** de ventes à distance et de services électroniques à des particuliers d'autres pays de l'UE, la TVA est due **au taux du pays du client**, et se déclare via le guichet unique OSS.

**FAIT** ([franchise en base](https://entreprendre.service-public.gouv.fr/vosdroits/F21746)) : en 2026, la franchise en base de TVA s'applique jusqu'à **37 500 €** de prestations de services (seuil majoré 41 250 €), ou **85 000 €** de ventes (seuil majoré 93 500 €). Le projet de seuil unique à 25 000 € a été abandonné.

**ANALYSE, à valider avec un expert-comptable.** Avec Steam et Paddle, le client final achète **à Valve ou à Paddle**, qui gèrent la TVA. Le développeur facture une prestation à une société étrangère (Valve aux États-Unis, Paddle au Royaume-Uni), ce qui place a priori l'opération **hors du champ de la TVA française** (lieu du preneur). Conséquence : **pas d'OSS à gérer tant qu'on ne vend pas en direct via Stripe sans MoR**. C'est un argument de plus pour le MoR quand on est seul.

#### 2.3 Hébergement, CDN et anti-DDoS

| Poste | Tarif vérifié | Source |
|---|---|---|
| Hetzner dédié AX42 (8 cœurs, 64 Go) | 99 €/mois HT (+49 € d'installation) | [dossier faisabilité](../05-tech-ia/faisabilite-mmo-solo.md) |
| Hetzner AX102 / AX162 | 259 € / 614 € par mois HT | idem |
| Hetzner Cloud | dès 5,49 €/mois HT (mutualisé), 36,99 € (vCPU dédiés) | [Hetzner Cloud](https://www.hetzner.com/cloud/) |
| Anti-DDoS Hetzner | **Gratuit pour tous les clients** (Arbor/Juniper, filtrage UDP/SYN/DNS) ; capacité non publiée | [Hetzner DDoS](https://www.hetzner.com/unternehmen/ddos-schutz/) |
| OVHcloud | Anti-DDoS « déployé par défaut sur tous les produits » ; gamme « Game » avec protection spécifique ; prix non lus | [OVH Game](https://www.ovhcloud.com/fr/bare-metal/game/) |
| SpacetimeDB Maincloud | Free 0 $ (~3 M d'appels, 12,5 Go de sortie) ; **Pro 25 $/mois** (~120 M d'appels, 500 Go de sortie, sauvegardes, SLA) ; Team 250 $/mois | [SpacetimeDB](https://spacetimedb.com/pricing) |
| Cloudflare | Tarifs des plans non lus (page incomplète) | **zone d'ombre** |

**ANALYSE.**
- **Le DDoS au lancement est un risque documenté pour notre genre** : Dofus 3 en a subi un quelques heures après l'ouverture (décembre 2024), et les botteurs ont riposté par des DDoS lors de la campagne anti-bot de 2013 ([dossier Dofus 2015-2026](../01-ankama/dofus-2015-2026-touch-retro-unity.md), [dossier Dofus 2](../01-ankama/dofus-2-fracture-2009-2015.md)). Un tactical au tour par tour tolère la latence : on peut passer par WebSocket derrière un reverse proxy anti-DDoS, ce qui est plus simple à protéger que de l'UDP temps réel.
- **Risque de dépendance à l'hébergeur** : Stormgate a annoncé l'arrêt de ses services en ligne parce que son hébergeur a été racheté ([Stormgate](https://en.wikipedia.org/wiki/Stormgate)), et Ashes of Creation a été attaqué par son fournisseur cloud pour des factures impayées ([AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation)). **Règle** : pouvoir redéployer le serveur sur une machine nue en moins d'une journée (conteneurs, sauvegardes hors fournisseur). Avec Maincloud, prévoir dès le départ le chemin d'auto-hébergement.

#### 2.4 Génération d'assets, audio et IA en production

| Poste | Tarif vérifié | Source |
|---|---|---|
| Claude (abonnement) | Pro 20 $/mois ; **Max 100 $** (5× Pro, Claude Code, **100 $ de crédits API/mois**) ; **Ultra 200 $** (10× Pro, **200 $ de crédits API/mois**) | [claude.com/pricing](https://claude.com/pricing) |
| API Claude (par million de tokens, entrée/sortie) | **Haiku 5.5 : 0,10 $ / 0,50 $** (prompts ≤ 100 000 tokens ; 0,50 $ / 2,50 $ au-delà) ; Sonnet 5.5 : 2 $ / 10 $ ; Opus 5.5 : 4 $ / 20 $ ; Batch API -50 % | [tarifs API](https://platform.claude.com/docs/en/about-claude/pricing) (revérifiés le 03/12/2026) |
| fal (images) | FLUX.1 schnell 0,003 $/MP ; FLUX 2 0,012 $/MP ; Nano Banana 0,0398 $/image ; Nano Banana Pro 0,15 $ ; Seedream V4.5 0,04 $ | [fal](https://fal.ai/pricing) |
| fal (3D / vidéo) | Hunyuan 3D 0,02 $ ; Trellis 2 0,05 $ ; Meshy 6 0,80 $ par génération ; vidéo de 0,005 à 0,15 $/s | idem |
| ElevenLabs | Starter 6 $/mois (**licence commerciale**, 30 000 crédits) ; Creator 22 $ ; Pro 99 $ ; un effet sonore coûte 200 crédits, la musique ~900 crédits/min | [ElevenLabs](https://elevenlabs.io/pricing) |
| PixelLab | Page tarifaire introuvable (404) | **zone d'ombre** |

**Coût du runtime IA par joueur (CALCUL).**
- **Dialogue de PNJ** : 100 échanges par joueur et par mois, avec 2 000 tokens d'entrée (contexte du monde + mémoire) et 200 de sortie, donnent 0,2 M de tokens d'entrée et 0,02 M de sortie. Sur **Haiku 5.5 : ~0,03 $ par joueur et par mois** ; sur Sonnet 5.5 : ~0,60 $, soit **15 à 20 % du net d'un abonnement à 7 €**.
- **Modération du chat** : 300 messages de 300 tokens par joueur et par mois coûtent ~0,01 $ sur Haiku 5.5, voire deux fois moins via la Batch API pour la modération différée.
- **Conclusion** : avec Haiku, le runtime IA de **3 000 joueurs actifs coûte ~120 $/mois** (0,03 $ de dialogue + 0,01 $ de modération par joueur). C'est un peu plus que les 100 $ de crédits de Claude Max, mais dans l'enveloppe des 200 $ d'Ultra. Les modèles Claude 4.7 et suivants utilisent un tokenizer qui produit ~30 % de tokens en plus pour le même texte : prévoir une marge. Sonnet ou Opus doivent être réservés aux tâches rares (génération de quêtes, résumés d'événements). **Conditions des crédits (vérifiées le 03/12/2026)** : ils servent à « build and run your own applications and agents », couvrent l'API et l'Agent SDK mais pas Claude Code, **expirent à la fin de chaque cycle sans report**, et l'API s'arrête quand ils sont épuisés si aucun crédit acheté ne prend le relais ([conditions](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)). En production, il faut donc **un solde de crédits achetés en secours** et une limite de dépense par espace de travail.

**Budget assets (CALCUL).** 3 000 images finales à ~0,04 $, avec 5 essais par image, coûtent ~600 $. 300 modèles 3D à 0,05-0,80 $ avec 3 essais coûtent de 45 à 720 $. L'audio sur ElevenLabs Creator pendant 6 mois coûte ~130 $. **Total réaliste : 800 à 1 500 $ sur la préproduction**, cohérent avec la fourchette de 200 à 2 000 $ du dossier [génération d'assets](../05-tech-ia/generation-assets-ia-2026.md). Si l'art est **dessiné par le code** (vectoriel ou procédural), ce poste tombe presque à zéro.

#### 2.5 Frais administratifs et assurance (estimations non vérifiées dans cette session)

| Poste | Estimation | Statut |
|---|---|---|
| Expert-comptable micro-entreprise | 0 à 40 €/mois (souvent inutile) | [non vérifié] |
| Expert-comptable SASU (offre en ligne) | 80 à 200 €/mois | [non vérifié] |
| Assurance RC professionnelle (éditeur de logiciel) | 300 à 600 €/an | [non vérifié] |
| Dépôt de marque INPI (1 classe) | ~190 € | [non vérifié] |
| CGU, CGV, RGPD (modèles + relecture juridique) | 500 à 2 000 € une fois | [non vérifié] |
| Nom de domaine | 10 à 20 €/an | [non vérifié] |

#### 2.6 Budget consolidé (hypothèses du tableur)

| Phase | Poste | €/mois |
|---|---|---|
| **Préproduction** (6 mois) | Claude Max (100 $) | ~92 |
| | Génération d'assets (fal, ElevenLabs) | ~80 |
| | Serveur de dev / Maincloud Pro | ~25 |
| | Compta, domaine, divers | ~63 |
| | **Total** | **~260** |
| **Ponctuel avant lancement** | Steam Direct, CGU/RGPD, marque, trailer | **~2 500 en une fois** |
| **Après lancement** | Claude Ultra (200 $) | ~185 |
| | Hetzner AX102 + AX42 de réplique/sauvegarde | ~360 |
| | Compta SASU, RC pro, CDN, outils de support, assets | ~355 |
| | **Total fixe** | **~900** |
| | Variable par joueur actif (serveur marginal, LLM, support) | ~0,05 €/mois |

**Réponse à la contradiction du brief (ANALYSE).** « Seulement l'abonnement Claude » tient **jusqu'au premier test public** si l'on accepte de dessiner l'art par le code et d'utiliser le palier gratuit de Maincloud : ~92 €/mois. À partir de la bêta, il faut **~260 €/mois**, et **~900 €/mois au lancement**. **Le besoin total de trésorerie, hors rémunération, est d'environ 4 000 € sur 24 mois** si le jeu génère des revenus dès son ouverture. La décision clé n'est donc pas le budget technique, mais **de quoi vit le dev pendant 6 à 18 mois**.

### 3. Trois modèles économiques chiffrés (tableur)

#### 3.1 Mécanique du modèle

Le tableur simule 24 mois, avec un lancement au mois 7. Il suit les nouveaux joueurs (pic de lancement × 0,55 par mois, avec un plancher), les joueurs actifs (rétention selon le churn), les abonnés (conversion des nouveaux joueurs, churn d'abonnés), les acheteurs de saisons et de cosmétiques, puis le CA TTC. Il en déduit la TVA (20 %), les remboursements et rétrofacturations (3-4 %), la commission pondérée Steam/direct, le fixe Paddle par transaction directe, les cotisations sociales (21,2 % du CA encaissé), les coûts fixes et variables, les frais ponctuels et une rémunération optionnelle.

| Paramètre central | A : achat + abo optionnel (OSRS/ESO) | B : F2P + zone gratuite + abo + cosmétiques (Dofus 1.x) | C : achat 20 € + saisons + cosmétiques (Hytale/Albion) |
|---|---|---|---|
| Nouveaux joueurs au mois 1 / plancher | 5 000 / 400 | 15 000 / 1 500 | 6 000 / 500 |
| Churn mensuel des joueurs | 30 % | 45 % | 35 % |
| Prix d'entrée | 20 € | 0 € | 20 € |
| Abonnement / conversion / churn | 7 € / 30 % des acheteurs / 12 % | 7 € / 6 % des nouveaux / 15 % | — |
| Saison | — | — | 8 € tous les 3 mois, 12 % des actifs |
| Cosmétiques (payeurs mensuels × panier) | 2 % × 8 € | 3 % × 10 € | 3 % × 8 € |
| Part du CA via Steam | 70 % | 30 % | 80 % |

#### 3.2 Résultats (évalués avec les formules du tableur)

| Scénario (acquisition) | Indicateur | A : achat + abo | B : F2P + abo | C : achat + saisons |
|---|---|---|---|---|
| **Pessimiste** (A 1 500 / 150 ; B 5 000 / 500 ; C 2 000 / 200) | Trésorerie à M24, sans rémunération | +62,6 k€ | +2,9 k€ | +48,6 k€ |
| | Résultat mensuel à M24 | +2 011 € | -23 € | +1 032 € |
| | Trésorerie à M24 avec 2 000 €/mois au dev | +14,6 k€ | **-45,1 k€** | +0,6 k€ |
| **Central** (valeurs du tableur) | CA TTC cumulé | 536 k€ | 150 k€ | 413 k€ |
| | Trésorerie à M24, sans rémunération | **+236,7 k€** | +51,0 k€ | +173,0 k€ |
| | Résultat mensuel à M24 | +7 132 € | +1 831 € | +3 931 € |
| | Abonnés / joueurs actifs à M24 | 1 222 / 1 358 | 671 / 3 335 | — / 1 438 |
| | Trésorerie à M24 avec 2 000 €/mois au dev | +188,7 k€ | +3,0 k€ | +125,0 k€ |
| | Besoin de trésorerie max avec rémunération | -16,1 k€ | -16,1 k€ | -16,1 k€ |
| **Optimiste** (A 20 000 / 1 500 ; B 60 000 / 5 000 ; C 25 000 / 2 000) | Trésorerie à M24, sans rémunération | +988,8 k€ | +252,2 k€ | +774,0 k€ |
| | Résultat mensuel à M24 | +29 565 € | +8 651 € | +18 424 € |
| **Central + churn stressé** (abonnés 25 %, joueurs 50 %) | Trésorerie à M24 | +192,6 k€ | +30,0 k€ | +170,0 k€ |
| **Central, 100 % Steam** | Trésorerie à M24 | +216,2 k€ | +39,5 k€ | +161,5 k€ |
| **Central, 100 % direct** | Trésorerie à M24 | +284,4 k€ | +55,9 k€ | +219,0 k€ |

**Seuils de rentabilité** (feuille `Seuil_rentabilite`) :

| | A | B | C |
|---|---|---|---|
| Commission moyenne pondérée | 22,5 % | 12,5 % | 25 % |
| Net conservé par abonné / mois (abo à 7 € TTC) | 3,35 € | 3,61 € | — |
| Net conservé par vente du jeu (20 € TTC) | 9,76 € | — | 9,48 € |
| Abonnés nécessaires pour couvrir les coûts fixes | **~269** | **~263** | — |
| Abonnés nécessaires pour coûts + 2 000 € net/mois | **~866** | **~818** | — |
| Ventes nécessaires par mois (coûts fixes seuls) | ~92 | — | **~95** |

**Sensibilité du modèle B** (feuille `Sensibilite_B`) : résultat mensuel en régime permanent avec 1 500 nouveaux joueurs par mois, sans rémunération.

| Churn abo ↓ / Conversion → | 1 % | 2 % | 4 % | 6 % | 8 % | 12 % | 17 % |
|---|---|---|---|---|---|---|---|
| 5 % | +492 | +1 574 | +3 739 | +5 903 | +8 067 | +12 396 | +17 808 |
| 10 % | -49 | +492 | +1 574 | +2 656 | +3 739 | +5 903 | +8 609 |
| 15 % | -230 | +131 | +853 | +1 574 | +2 296 | +3 739 | +5 542 |
| 20 % | -320 | -49 | +492 | +1 033 | +1 574 | +2 656 | +4 009 |
| 30 % | -410 | -230 | +131 | +492 | +853 | +1 574 | +2 476 |
| 40 % | -455 | -320 | -49 | +221 | +492 | +1 033 | +1 709 |

#### 3.3 Lecture des résultats (ANALYSE)

1. **Le modèle A gagne parce qu'il fait payer deux fois le joueur engagé, et une fois le curieux.** L'achat à 20 € rapporte ~9,8 € net immédiatement, ce qui finance le lancement. L'abonnement optionnel (contenu « membre », pas de puissance à vendre) capte la longue traîne. C'est la formule d'ESO (achat + ESO+) et, sur le fond, d'OSRS (zone gratuite remplacée par l'achat). **Son risque** : l'hypothèse de 30 % d'acheteurs abonnés est la plus fragile du tableur. Il faut la tester en bêta.
2. **Le modèle B (F2P à la Dofus 1.x) n'est viable qu'avec une conversion « années 2000 » (≥ 10 %)** ou une acquisition massive. Avec 6 % de conversion, il gagne 3 à 5 fois moins que A, malgré 3 fois plus de joueurs. Il exposerait en plus le solo à **la fraude (comptes gratuits = bots), à la charge serveur et à la modération** proportionnelles aux joueurs non payants. Il ne se justifie que si la stratégie repose sur la viralité (Twitch, navigateur, mobile), comme Dofus en Flash en 2004.
3. **Le modèle C (Hytale/Albion) est le plus simple et le plus « 2026-compatible »** (le dossier [business](../04-tendances/business-monetisation-2016-2026.md) montre le retour du premium à prix moyen). Mais sans abonnement, **le revenu dépend du flux de nouveaux acheteurs** : ~95 ventes par mois juste pour les coûts fixes, soit un rythme de mises à jour et de marketing permanent. Les saisons aident, mais pèsent peu (8 € tous les 3 mois × 12 %).
4. **Le canal direct vaut 20 à 30 % de trésorerie en plus** (A : 216 k€ en 100 % Steam contre 284 k€ en 100 % direct). Mais Steam apporte la découverte : le bon compromis est **Steam pour l'achat, abonnement et boutique vendus en direct sur le site via MoR**, si les règles Steam le permettent (à vérifier).
5. **Le churn pèse moins que l'acquisition** sur 24 mois (stress du churn : -18 % de trésorerie pour A), mais il **décide du régime permanent** (grille de sensibilité). Un churn d'abonnés de 30 % rend presque tout modèle à abonnement intenable sous 4 % de conversion.
6. **Timing des encaissements, non modélisé** : Steam et Paddle reversent avec un décalage (de l'ordre d'un mois après la fin du mois de vente selon la pratique courante, **non vérifié ici**). Il faut ajouter ~1 à 2 mois de coûts à la trésorerie de départ.

### 4. Statut juridique et financement du solo en France

#### 4.1 Micro-entreprise ou SASU

| Critère | Micro-entreprise | SASU |
|---|---|---|
| Plafond de CA 2026 | **83 600 €** (prestations BIC / BNC) ; 203 100 € (ventes) ; sortie après 2 années consécutives de dépassement | Aucun |
| Cotisations sociales | Sur le CA encaissé : **12,3 %** (ventes), **21,2 %** (BIC services), **25,6 %** (BNC non réglementé) ; versement libératoire de l'impôt 1 / 1,7 / 2,2 % | Sur la rémunération versée (charges élevées) ; dividendes soumis au prélèvement forfaitaire |
| Impôt sur les sociétés | — | **15 % jusqu'à 42 500 €** de bénéfice, puis 25 % (CA ≤ 10 M€, capital détenu à ≥ 75 % par des personnes physiques) |
| TVA | Franchise jusqu'à 37 500 € (services) ou 85 000 € (ventes) | Selon le régime |
| Aides CNC préproduction et production, CIJV | **Non éligible** (« auto-entrepreneurs non éligibles ») | Éligible |
| Coût de fonctionnement | Quasi nul | Comptable obligatoire (~1 à 2,5 k€/an, non vérifié) |

Sources : [plafonds](https://entreprendre.service-public.gouv.fr/vosdroits/F32353), [cotisations](https://entreprendre.service-public.gouv.fr/vosdroits/F36232), [VFL](https://entreprendre.service-public.gouv.fr/vosdroits/F23267), [TVA](https://entreprendre.service-public.gouv.fr/vosdroits/F21746), [IS](https://entreprendre.service-public.gouv.fr/vosdroits/F23575), [FAJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468).

**Points à valider avec un expert-comptable (ANALYSE).**
- **Catégorie d'activité** : la vente de licences de jeu via Steam ou Paddle relève-t-elle de la vente (12,3 %), de la prestation BIC (21,2 %) ou du BNC (25,6 %) ? L'écart va du simple au double. Le tableur utilise 21,2 %.
- **Assiette** : en micro, le CA est ce qui est encaissé, c'est-à-dire **les reversements de Steam/Paddle, après commission**, et non le prix public. C'est favorable.
- **Bascule** : dans le scénario central A, on encaisse ~330 k€ en 18 mois. Le plafond micro est franchi la première année d'exploitation. **Stratégie (ANALYSE)** : rester en micro pendant la préproduction et l'accès anticipé, puis créer la SASU **avant** une demande d'aide CNC de préproduction ou de production, ou dès qu'un dépassement durable se profile.

#### 4.2 Aides publiques accessibles à un solo

| Dispositif | Montant | Éligibilité clé | Solo ? | Source |
|---|---|---|---|---|
| **FAJV Écriture** | Jusqu'à 100 % des coûts ; **10 000 €** par projet observés (commission du 29 juin 2026, 15 projets) | Auteur personne physique **indépendant** (non lié à un studio) ; **formation RNCP « jeu vidéo » OU expérience sur un jeu commercialisé dans les 10 dernières années** ; nationalité UE/EEE ; œuvre originale **écrite et conçue en français** ; projet réalisé en 12 mois ; versement 75 % puis 25 % | **Oui, si** le critère formation ou expérience est rempli | [CNC FAJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468) |
| **FAJV Préproduction** | 50 % des dépenses de prototypage ; **25 000 à 150 000 €** observés | Société commerciale française ; prototype jouable sous 24 mois ; remboursement si non terminé | Seulement via SASU | idem |
| **FAJV Production** | 50 % des dépenses ; **80 000 à 200 000 €** | Société détenant ≥ 50 % des droits ; ISAN ; 36 mois ; données de ventes sur 3 ans | Seulement via SASU | idem |
| **CIJV** | **30 %** des dépenses éligibles ; plafond 6 M€/an | Budget de développement **≥ 100 000 €** ; société à l'IS ; dépenses en France/UE ; agrément provisoire puis définitif sous 36 mois | Seulement via SASU, et seulement si le dev se salarie | [CNC CIJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/credit-dimpot-jeu-video_121078) |
| Bourse French Tech (Bpifrance) | Subvention (de l'ordre de 30 k€ selon ma connaissance, **non revérifié** : page 403) | Jeune entreprise innovante ; les jeux vidéo sont souvent jugés sur l'innovation technologique | Peut-être, sous l'angle « moteur MMO agentique » | [Bpifrance](https://www.bpifrance.fr/catalogue-offres/bourse-french-tech) (inaccessible) |
| Pictanovo / Régions | Non documenté (page sans détail) | — | ? | [Pictanovo](https://www.pictanovo.com/) |

**ANALYSE.**
- **Les aides CNC subventionnent un pourcentage de dépenses.** Or un projet 100 % IA a très peu de dépenses externes. **La seule dépense significative est la rémunération du dev**, ce qui suppose une SASU qui verse un salaire. 18 mois de salaire chargé (~4 500 €/mois) plus les outils dépassent les 100 k€, ce qui ouvre le CIJV (~30 k€) et la préproduction (jusqu'à 50 %). **Il faut avancer cet argent** : l'aide n'est utile qu'avec une trésorerie initiale ou un prêt.
- **Vérifier tout de suite l'éligibilité au FAJV Écriture** : 10 000 € sans société, idéal pour la phase actuelle. Si le dev n'a ni diplôme RNCP ni jeu commercialisé, il n'est **pas éligible**. Sortir d'abord un petit jeu commercial (par exemple un prototype tactique solo sur Steam) **ouvre l'éligibilité** et valide le pipeline IA.
- **Usage de l'IA générative et critères culturels** : le CNC évalue la « qualité artistique » et le CIJV un barème de **création française et européenne** (auteurs, collaborateurs). La compatibilité d'un projet dont les assets sont générés par IA avec ces barèmes **n'est pas documentée** dans les pages lues. C'est un risque réel à vérifier auprès du CNC avant de bâtir le plan de financement dessus.

#### 4.3 Financement participatif et accès anticipé payant

| Cas | Ce qui s'est passé | Leçon |
|---|---|---|
| **Ashes of Creation** | Kickstarter 2017 : 3,25 M$ (objectif atteint en < 12 h), parrainage contraire aux règles Kickstarter ; alpha à **500 $** ; 40 000 acheteurs d'accès en 2018 ; abonnement promis à 15 $/mois ; accès anticipé Steam le 11/12/2025 ; plainte de son hébergeur cloud (850 000 $) ; démission du créateur le 31/01/2026, fermeture et retrait de Steam le 02/02/2026 | Vendre l'accès cher et tôt crée une dette morale énorme ; dépendre d'un cloud facturé à l'usage sans contrôle des coûts peut tuer |
| **Stormgate** | Kickstarter (~2 M$ cité) + ~35 M$ de capital-risque ; accès anticipé F2P en juillet 2024 ; Metacritic 74 ; en avril 2026, **annonce de l'arrêt du jeu en ligne** (patch hors ligne) car l'hébergeur a été racheté par une société d'IA | Le crowdfunding ne protège ni de l'accueil tiède ni du risque fournisseur ; un mode hors ligne ou auto-hébergeable sauve le jeu |
| **Monsters & Memories** | Pas de crowdfunding : autofinancement de 142 k$, bénévolat, playtests gratuits, puis abonnement dès l'accès anticipé | Ne faire payer qu'**un jeu jouable** ; la transparence (page des coûts) crée la confiance |
| **Hytale** | Précommandes ouvertes un mois avant l'accès anticipé, à 20 $ ; financement d'au moins 2 ans | Un prix bas sur un produit jouable, plus une communauté préexistante, valent mieux que Kickstarter |

Sources : [AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation), [Stormgate](https://en.wikipedia.org/wiki/Stormgate), [M&M](https://monstersandmemories.com/updates/beta-amp-early-access-update), [Hytale](https://en.wikipedia.org/wiki/Hytale). Les pages tarifaires de Kickstarter et de Patreon ont renvoyé des erreurs 403 : **frais non vérifiés** (Kickstarter est généralement cité à 5 % plus 3 à 5 % de frais de paiement, **non revérifié**).

**ANALYSE.** Pour un solo assisté par IA, la séquence la moins risquée est : **Patreon/Ko-fi ou abonnement « soutien » à petit prix pendant la préproduction**, contre des devlogs et des tests réguliers (revenu faible mais récurrent, aucune promesse de livraison datée) → **démo gratuite ou playtest Steam** (wishlists) → **accès anticipé payant sur un jeu déjà jouable**. **À éviter** : les paliers à 100-500 $, les promesses datées, les objectifs secondaires (« stretch goals ») qui gonflent le périmètre.

### 5. Échange temps de jeu ↔ monnaie (Ogrines, PLEX, Bonds, WoW Token)

**Faits disponibles.**
- **Gold farming** : un marché estimé entre 300 et 900 M$ en 2006-2007 ; selon les développeurs de WoW et de RuneScape, **la plupart des comptes de farming et de bots étaient payés avec des numéros de cartes volés**. Une fraude massive peut pousser banques et réseaux de cartes à refuser les transactions du développeur, ce que l'article qualifie de risque « existentiel » ([Gold farming](https://en.wikipedia.org/wiki/Gold_farming)).
- **RuneScape** : la suppression de l'échange libre en décembre 2007 a coûté 60 000 abonnés ; un « Bot Nuke » a banni 1,5 M de bots en 2011 ; les Bonds (2013) sont présentés comme une alternative légitime au commerce illicite ([RuneScape](https://en.wikipedia.org/wiki/RuneScape)).
- **OSRS Bond** : 8,99 € = 14 jours ; une taxe de 10 % pour le réechanger crée un puits à monnaie ([OSRS Wiki](https://oldschool.runescape.wiki/w/Old_school_bond)).
- **EVE Online** : 500 PLEX = 30 jours d'Omega ; le PLEX se revend contre de l'ISK, avec ~3 % de frais de courtage. Les joueurs riches en argent réel obtiennent de l'ISK, les joueurs riches en ISK paient leur abonnement ; le PLEX est un vecteur fréquent d'arnaques ([EVE Uni](https://wiki.eveuniversity.org/PLEX), [EVE](https://en.wikipedia.org/wiki/Eve_Online)).
- **WoW Token** : 20 $ = 30 jours (avril 2015), revendu contre de l'or ([WoW](https://en.wikipedia.org/wiki/WoW_Token), [Gold farming](https://en.wikipedia.org/wiki/Gold_farming)). Diablo III a fermé son hôtel des ventes en argent réel en 2014 à cause de ses effets néfastes.
- **Dofus** : Ogrines (2011), échangeables contre des kamas depuis 2012, dans le but affiché d'arrêter la vente de kamas. Effet signalé par Wikipédia, **sans référence** : elles permettraient d'avoir **plusieurs comptes « gratuitement »**, ce qui donnerait un avantage sur les joueurs mono-compte et aurait **changé l'esprit d'échange et d'entraide** ([Dofus FR](https://fr.wikipedia.org/wiki/Dofus)). OPINION non sourcée. Wakfu : les joueurs craignent que les Kamastones « faussent les prix » ([dossier projection](../04-tendances/projection-2026-2031-et-public-francophone.md)).

**Ce qui n'existe pas publiquement** : aucune mesure chiffrée, par un éditeur ou un chercheur, de la baisse du gold farming ou de la hausse de revenu attribuable aux Tokens, Bonds ou Ogrines n'a été trouvée.

**ANALYSE et recommandations.**
- Un **Token convertible** est un outil de revenu (le joueur riche en temps « paie » l'abonnement du joueur riche en argent) **et** une soupape contre le marché noir. Mais il **vend indirectement de la monnaie de jeu**, donc de la puissance si l'économie la convertit en équipement. Il **subventionne aussi le multi-compte**, qui est le poison spécifique des tactical MMO à la Dofus (une équipe de 8 personnages jouée par une seule personne).
- **Pour notre jeu** : (1) si Token il y a, il ne s'échange que contre du **temps d'abonnement ou des cosmétiques**, jamais contre une monnaie qui achète l'hôtel des ventes ; (2) une **taxe de conversion** (puits) ; (3) un **délai d'échangeabilité** et un compte vérifié et payant pour accéder au marché, afin de rendre la fraude par carte volée non rentable ; (4) une **règle mono-compte ou une limite de comptes simultanés** pour ne pas monétiser le multi-compte ; (5) un paiement par **MoR**, qui absorbe les rétrofacturations.

---

## Patterns transversaux

1. **Plus le modèle est simple, plus la confiance est forte** : un abonnement unique (M&M, Tibia), un achat plus un VIP (Gorgon, ESO), un achat de zone à vie (Wizard101). Les échecs empilent les couches : abonnement + boosters + boutique (Wakfu), loot box dans un jeu à abonnement (RS3), alpha à 500 $ (AoC).
2. **Changer de modèle en cours de vie ne rattrape pas une mauvaise acquisition.** Wakfu (abonnement → F2P → boosters → booster unique) n'a jamais retrouvé de croissance. Il faut décider du modèle **avant** le lancement et s'y tenir.
3. **La zone gratuite convertit bien quand elle est une vraie tranche du jeu** (RS 14 %, Dofus 17 à 25 %). Elle convertit mal quand elle ressemble à une démo verrouillée (Wakfu booster, Brighter Shores avec deux épisodes gratuits et une rétention effondrée).
4. **Le premier coût variable d'un MMO indé, c'est le paiement, pas le serveur** (M&M). Les arbitrages de canal (Steam ou direct) pèsent plus que le choix de l'hébergeur.
5. **Les petits MMO rentables ont des coûts fixes ridicules par rapport à leur revenu** : CipSoft fait ~250 k€ par salarié, Jagex ~50 % de marge, M&M 82 % de marge brute. **Le modèle économique d'un MMO de niche est sain dès quelques centaines de payants si l'équipe est minuscule.** C'est précisément l'avantage d'un solo assisté par agents.
6. **La rétention s'effondre de 50 à 70 % le deuxième mois, puis se stabilise entre 0,5 et 5 % du pic.** Le revenu de long terme dépend de ce plancher, donc du contenu récurrent et du social (guildes), pas du lancement.
7. **Le risque fournisseur est devenu un risque vital en 2025-2026** : hébergeur racheté (Stormgate), cloud impayé (AoC), coût des plateformes (M&M et Unity). L'indépendance technique (auto-hébergement possible, pas de moteur à redevance) est une assurance.
8. **Le crowdfunding de MMO a une très mauvaise réputation en 2026.** Les modèles qui marchent font payer un produit jouable à prix bas (Hytale 20 $, M&M abonnement).

---

## Leçons concrètes pour notre tactical MMORPG

### À faire

- **Choisir le modèle A (achat 15-20 € + abonnement optionnel « membre » à 5-8 €, sans vente de puissance)** comme base de calcul. Garder une **démo gratuite plafonnée** à la Gorgon (niveau, zones, pas d'accès au marché) pour la découverte, plutôt qu'un vrai F2P.
- **Proposer l'abonnement en trimestriel et en annuel** (remise de ~15-20 %) pour diluer le fixe de 0,50 $ par transaction et réduire le churn mécanique.
- **Vendre en direct ce qui peut l'être** (abonnement, cosmétiques, édition « soutien ») via un Merchant of Record. Garder Steam pour la découverte et l'achat du jeu.
- **Fixer des seuils de décision chiffrés** : 270 abonnés couvrent les coûts ; 870 paient le dev à 2 000 € net. En bêta payante, mesurer **la part d'acheteurs qui s'abonnent** (hypothèse : 30 %) et **le churn d'abonnés à M1 et M3** (hypothèses : ≤ 30 % puis ≤ 12 %).
- **Rester en micro-entreprise pendant la préproduction**, préparer la SASU avant le lancement commercial ou avant une demande d'aide CNC. **Vérifier dès maintenant l'éligibilité au FAJV Écriture** (critère formation ou expérience) et le **traitement des assets IA par le CNC**.
- **Runtime IA sur Haiku 5.5**, en s'appuyant sur les crédits API inclus dans Claude Max ou Ultra ; Sonnet et Opus uniquement en batch, pour la génération de contenu hors ligne.
- **Anti-DDoS et anti-fraude dès le jour 1** : hébergeur avec protection incluse (Hetzner, OVH), connexions WebSocket derrière un proxy, achat obligatoire pour accéder au marché, bans par vagues.
- **Plan de sortie fournisseur** : serveur redéployable sur une machine nue, sauvegardes hors fournisseur, pas de moteur à redevance.
- **Publier une page de transparence des coûts** à la manière de M&M : c'est gratuit, et cela crée une confiance rare dans le genre.

### À éviter

- Le F2P pur avec boutique de cosmétiques comme **seule** source de revenu : il faut ~3 fois l'acquisition pour égaler A, et il attire les bots.
- Les boosters, packs XP/drop ou héros payants qui **verrouillent du contenu ou du multi-compte** (le piège Wakfu).
- Tout ce qui ressemble à une loot box (RS3 l'a payé pendant 12 ans).
- Les paliers de crowdfunding chers, les alphas payantes à 100 $ ou plus, les promesses datées.
- Une monnaie premium convertible en monnaie de jeu librement échangeable.
- Le stockage cloud facturé à l'usage sans plafond de dépense.

### Idées à voler

- **Bond taxé d'OSRS** : un Token d'abonnement qui retire 10 % de monnaie à chaque échange.
- **Achat de zone à vie de Wizard101** : une alternative à l'abonnement pour les joueurs qui le refusent (« acheter l'extension X » plutôt que payer chaque mois).
- **Démo plafonnée de Gorgon** : le personnage de la démo est conservé à l'achat.
- **Transparence financière de M&M** : une page des coûts et des revenus.
- **Précommandes à prix bas façon Hytale** sur un build jouable, pour financer les mois suivants.
- **Sondages joueurs façon OSRS** pour valider toute nouvelle forme de monétisation avant de la déployer.

---

## Zones d'ombre

- **Recherche web indisponible** : le quota WebSearch partagé était épuisé. **Aucun avis de joueur** (forums, X, YouTube, JV.com) n'a pu être collecté pour ce dossier. Les opinions citées viennent des autres dossiers de l'étude.
- **Monsters & Memories** : prix de l'abonnement, revenu absolu, nombre de joueurs simultanés (les graphiques ne sont pas lus) ; la page des coûts promet un détail des revenus « plus tard ».
- **Taux de membres OSRS, part de premium Tibia, revenus Albion et Wizard101, données IdleOn** : non trouvés. Les comptes annuels de Jagex au Companies House et le Jahresabschluss de CipSoft au Bundesanzeiger n'ont pas pu être consultés.
- **Part du revenu cosmétique dans un MMO** : aucune donnée publique trouvée.
- **Churn d'abonnement à M3 et M12** : aucun chiffre public. Seuls le churn de M&M au premier mois (prévu et observé) et les courbes de joueurs simultanés servent d'approximation.
- **Effet mesuré des Tokens, Bonds et Ogrines sur le gold farming** : aucune étude chiffrée trouvée.
- **Prix non vérifiés** : PixelLab (404), Xsolla (sur devis), Cloudflare, Kickstarter et Patreon (403), Bpifrance Bourse French Tech (403), Pictanovo (page sans détail), premium Albion (403), comptable, assurance RC, INPI.
- **Règles Steam sur les achats intégrés et les abonnements vendus hors Steam** pour un jeu distribué sur Steam : à lire dans la documentation Steamworks.
- **Délai de reversement de Steam et de Paddle** : non vérifié.
- **Fiscalité** : catégorie micro applicable (vente, BIC services ou BNC) et traitement TVA des reversements Steam/Paddle : **à faire valider par un expert-comptable**.
- **Compatibilité des assets générés par IA avec les critères du CNC (FAJV, barème CIJV)** : non documentée.
- **Hypothèses du tableur** : l'acquisition (5 000 acheteurs au lancement dans le scénario central) n'est fondée sur aucun benchmark de jeu solo comparable ; c'est le paramètre le plus incertain, d'où les trois scénarios.

---

## Vérification (2026-12-03)

**Méthode.** Relecture contradictoire : j'ai choisi les 8 affirmations qui portent le plus de poids dans les conclusions, puis j'ai essayé de les réfuter en relisant directement les sources primaires (pages officielles, Wikipédia en wikitexte brut, SteamCharts, documentation Anthropic, CNC, service-public). Le quota WebSearch partagé était épuisé après la première requête : la vérification repose sur environ 25 lectures directes d'URL. **Sources Reddit et ResetEra** : aucune n'était citée dans le dossier, aucune n'a été ajoutée.

| # | Affirmation testée | Verdict | Ce qui a été vérifié ou corrigé |
|---|---|---|---|
| 1 | Monsters & Memories : ~142 k$ de coûts 2020-2025, 36 000 abonnés, ~30 000 début novembre, marge brute de 82,1 %, 30-40 % de churn prévu, frais de paiement en premier poste | **CONFIRMÉ, avec nuance** | Tous les chiffres sont exacts ([launch review](https://monstersandmemories.com/updates/early-access-launch-review), [costs](https://monstersandmemories.com/costs)) ; l'équipe est bien « all volunteer ». **Nuance ajoutée** : 36 000 est un cumul sur la période et 30 000 un stock actif en baisse, donc le « ~17 % de churn » est un plancher, pas un churn M1. Le prix de l'abonnement reste non publié. |
| 2 | RuneScape 2007 : > 1 M d'abonnés pour > 6 M de comptes gratuits actifs (~14 %) | **CONFIRMÉ** | Wikipédia écrit « over 6,000,000 active free accounts » au 4 mai 2007 ([Jagex](https://en.wikipedia.org/wiki/Jagex)). Treasure Hunter a bien été retiré le 19/01/2026 après plus de 120 000 votes ([RuneScape](https://en.wikipedia.org/wiki/RuneScape)). |
| 3 | Dofus 2011 : ~17 % d'abonnés (500 000 / 3 M) | **CORRIGÉ** | Le wikitexte dit « trois millions de joueurs […] dont deux millions sont francophones (avec 500 000 abonnés) » : les abonnés sont rattachés aux francophones, ce qui donne ~25 % (17 % n'est qu'une borne basse). Le « 10 % » de 2008 porte sur les abonnés **cumulés** de 10 M de comptes **créés** (communiqué Ankama, référence jugée insuffisante). La fourchette est désormais 17-25 % partout dans le dossier ([Dofus FR](https://fr.wikipedia.org/wiki/Dofus)). |
| 4 | Claude Max 100 $ / Ultra 200 $ avec 100 $ / 200 $ de crédits API ; Haiku 5.5 à 0,10 $ / 0,50 $ ; « couvre largement le runtime IA » | **CONFIRMÉ pour les prix ; CORRIGÉ pour la conclusion** | Prix et crédits confirmés ([pricing](https://claude.com/pricing), [crédits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers), [tarifs API](https://platform.claude.com/docs/en/about-claude/pricing)). Mais le calcul du dossier donne ~120 $/mois pour 3 000 actifs, ce qui **dépasse** les 100 $ de Max. Les crédits expirent chaque mois sans report, et l'API s'arrête quand ils sont épuisés. Le tarif Haiku 5.5 n'est valable que pour les prompts ≤ 100 000 tokens. Texte corrigé. |
| 5 | « Le canal direct vaut ~25 points de marge brute » | **CORRIGÉ (surestimé)** | Recalcul sur la base des tarifs vérifiés ([Paddle](https://www.paddle.com/pricing) 5 % + 0,50 $ ; [Steam](https://en.wikipedia.org/wiki/Steam_(service)) 30 %) : l'écart 100 % Steam / 100 % Paddle est de **~17 points sur un abonnement à 7 €** et de **~21 points sur un achat à 20 €**. Les 3,35 € (mix 70/30) et 3,90 € (Paddle) restent justes. **Nouvelle réserve** : la doc Steamworks est contradictoire sur l'obligation de passer par le Steam Wallet pour les achats en jeu ; le gain du « direct » peut être bien plus faible pour les joueurs venus de Steam. |
| 6 | Micro-entreprise 2026 : plafond 83 600 € (services), cotisations 21,2 % (BIC services) / 25,6 % (BNC) ; franchise TVA 37 500 € / 85 000 € ; seuil unique de 25 000 € abandonné | **CONFIRMÉ** | [F32353](https://entreprendre.service-public.gouv.fr/vosdroits/F32353) (sortie seulement après 2 années consécutives de dépassement), [F36232](https://entreprendre.service-public.gouv.fr/vosdroits/F36232) (taux au 1er janvier 2026), [F21746](https://entreprendre.service-public.gouv.fr/vosdroits/F21746). La catégorie applicable (ventes, BIC ou BNC) reste à faire valider par un expert-comptable. |
| 7 | FAJV Écriture (10 000 €, RNCP ou expérience récente), préproduction et production réservées aux sociétés, CIJV 30 % / 6 M€ / budget ≥ 100 k€ | **CONFIRMÉ, avec 2 corrections** | [FAJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468) : **15** projets (et non 16) lors de la commission du 29 juin 2026 ; critère oublié : l'œuvre doit être **écrite et conçue en français**. Les dates de dépôt de 2027 sont exactes. [CIJV](https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/credit-dimpot-jeu-video_121078) : confirmé ; la page ne dit **rien sur l'IA générative**. |
| 8 | Ashes of Creation (3,25 M$, alpha à 500 $, SADA 850 k$, 123 licenciements, fermeture en février 2026) ; Stormgate hors ligne en avril 2026 ; Hytale à 20 $, précommandes = 2 ans de dev | **CONFIRMÉ, avec nuance** | AoC : tout est exact ([AoC](https://en.wikipedia.org/wiki/Ashes_of_Creation)). Stormgate : en avril 2026, Frost Giant a **annoncé** l'arrêt du jeu en ligne et un patch hors ligne ; ni l'hébergeur ni la société d'IA ne sont nommés ; le Kickstarter de « 2 M$ » n'apparaît que dans le titre d'un article cité ([Stormgate](https://en.wikipedia.org/wiki/Stormgate)). Hytale : confirmé ([Hytale](https://en.wikipedia.org/wiki/Hytale)) ; la date d'ouverture des précommandes (« un mois avant ») n'a pas été revérifiée. |

**Autres points revus en passant.**
- **Ogrines et multi-compte** : la phrase de Wikipédia sur la fin de l'entraide **n'a pas de référence**. Elle est maintenant présentée comme une OPINION non sourcée, et non comme un fait.
- **Wakfu, 6 000 €/jour** : Wikipédia écrit que les 30 000 joueurs simultanés revendiqués par Roux « permettraient » ce revenu, d'après un article Gamekult. On ne sait pas si l'estimation vient de Roux ou du journaliste. Le ratio d'ARPU qui en découle reste une hypothèse fragile.
- **Brighter Shores** : la série SteamCharts est exacte. Le plancher de novembre 2026 (102 joueurs en moyenne) représente **0,6 % du pic**, sous la fourchette « 1 à 5 % du pic » des patterns. Le plancher bas doit être abaissé à ~0,5 %.
- **CipSoft** : 28,32 M€ de CA « Stand: 2025 », sans exercice précisé. L'infobox (113 salariés, non datée) contredit le texte (103 en avril 2024). Le ratio de ~250 k€ par salarié reste un ordre de grandeur.

**Ce qui reste fragile après vérification.**
- L'**acquisition** du tableur (5 000 acheteurs au lancement) n'a aucun benchmark. C'est toujours le paramètre qui pèse le plus.
- Le **taux de conversion de 30 % des acheteurs en abonnés** (modèle A) n'a aucune source publique.
- La **règle Steam sur les paiements hors Steam** peut invalider le gain du canal direct. C'est le point à lever en priorité.
- **Aucun avis de joueur** n'a pu être collecté pour ce dossier (quota de recherche épuisé). Les opinions viennent des autres dossiers de l'étude.

---

## Sources

- https://monstersandmemories.com/updates/early-access-launch-review
- https://monstersandmemories.com/updates/beta-amp-early-access-update
- https://monstersandmemories.com/costs
- https://monstersandmemories.com/
- https://en.wikipedia.org/wiki/Jagex
- https://en.wikipedia.org/wiki/RuneScape
- https://en.wikipedia.org/wiki/Old_School_RuneScape
- https://oldschool.runescape.wiki/w/Old_school_bond
- https://de.wikipedia.org/wiki/CipSoft
- https://en.wikipedia.org/wiki/Tibia_(video_game)
- https://fr.wikipedia.org/wiki/Dofus
- https://fr.wikipedia.org/wiki/Wakfu_(jeu_vid%C3%A9o)
- https://en.wikipedia.org/wiki/Albion_Online
- https://en.wikipedia.org/wiki/Stillfront_Group
- https://en.wikipedia.org/wiki/Wizard101
- https://en.wikipedia.org/wiki/Brighter_Shores
- https://en.wikipedia.org/wiki/Hytale
- https://en.wikipedia.org/wiki/Free-to-play
- https://en.wikipedia.org/wiki/Gold_farming
- https://en.wikipedia.org/wiki/WoW_Token
- https://en.wikipedia.org/wiki/Eve_Online
- https://wiki.eveuniversity.org/PLEX
- https://en.wikipedia.org/wiki/Ashes_of_Creation
- https://en.wikipedia.org/wiki/Stormgate
- https://en.wikipedia.org/wiki/Steam_(service)
- https://store.steampowered.com/steam_refunds/
- https://store.steampowered.com/app/342940/Project_Gorgon/
- https://store.steampowered.com/app/2791440/Brighter_Shores/
- https://steamcharts.com/app/2791440
- https://steamcharts.com/app/761890
- https://www.paddle.com/pricing
- https://stripe.com/fr/pricing
- https://xsolla.com/pricing
- https://vat-one-stop-shop.ec.europa.eu/index_en
- https://entreprendre.service-public.gouv.fr/vosdroits/F32353
- https://entreprendre.service-public.gouv.fr/vosdroits/F21746
- https://entreprendre.service-public.gouv.fr/vosdroits/F36232
- https://entreprendre.service-public.gouv.fr/vosdroits/F23267
- https://entreprendre.service-public.gouv.fr/vosdroits/F23575
- https://www.cnc.fr/professionnels/aides-et-financements/jeu-video
- https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/fonds-daide-au-jeu-video-fajv_191468
- https://www.cnc.fr/professionnels/aides-et-financements/jeu-video/credit-dimpot-jeu-video_121078
- https://www.bpifrance.fr/catalogue-offres/bourse-french-tech (inaccessible, 403)
- https://www.pictanovo.com/
- https://www.hetzner.com/cloud/
- https://www.hetzner.com/unternehmen/ddos-schutz/
- https://www.ovhcloud.com/fr/bare-metal/game/
- https://spacetimedb.com/pricing
- https://claude.com/pricing
- https://platform.claude.com/docs/en/about-claude/pricing
- https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers
- https://partner.steamgames.com/doc/features/microtransactions
- https://partner.steamgames.com/doc/features/microtransactions/implementation
- https://fal.ai/pricing
- https://elevenlabs.io/pricing
- Dossiers internes de l'étude : `../05-tech-ia/faisabilite-mmo-solo.md` (Hetzner, Gorgon, Steam Direct), `../04-tendances/business-monetisation-2016-2026.md`, `../01-ankama/wakfu-2012-2018.md`, `../01-ankama/dofus-2015-2026-touch-retro-unity.md`, `../01-ankama/dofus-2-fracture-2009-2015.md`, `../04-tendances/projection-2026-2031-et-public-francophone.md`, `../05-tech-ia/generation-assets-ia-2026.md`
