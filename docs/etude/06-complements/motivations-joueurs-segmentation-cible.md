# Motivations des joueurs et segmentation de la cible : qui jouera à un tactical MMO entre 2027 et 2031, et pourquoi

> **Périmètre** : modèles de motivation (Quantic Foundry, Nick Yee/Daedalus, Bartle, SDT/PENS), appliqués à l'écosystème Ankama (Dofus, Rétro, Touch, Wakfu), plus la démographie France/US 2025-2026. Le livrable final est un jeu de 7 personas chiffrées, une matrice personas × piliers et la liste des conflits entre segments que le design devra arbitrer.
> **Période couverte** : 2004-2026, avec un accent sur 2015-2026 et une projection 2027-2031.
> **Méthode** : lecture directe des sources primaires. Le **quota WebSearch était épuisé** dès le début de cette mission : rien n'a été trouvé par moteur de recherche. Quantic Foundry, qui renvoie une erreur 403 à l'outil de lecture, a été lu dans le navigateur intégré (12 billets de blog et leurs graphiques). Le papier de Yee (Daedalus, 2005-2006) et l'article de Przybylski, Rigby et Ryan (2010) ont été lus en PDF, texte extrait localement. Le devblog anti-bots d'Ankama du 5 nov. 2026 a été lu avec environ 60 de ses 784 commentaires (forum officiel). Le reste vient des 32 dossiers déjà produits dans `docs/etude/`, cités par chemin.
> **Légende** : [FAIT] donnée publiée et sourcée ; [OPINION MAJ.] / [OPINION MIN.] avis de joueurs majoritaire ou minoritaire dans le corpus lu ; [ESTIMATION] calcul ou hypothèse de l'auteur, avec sa méthode ; [ANALYSE] interprétation.
> **Date** : 4 décembre 2026.

---

## TL;DR

- **L'âge pèse plus que le genre sur les motivations.** Chez Quantic Foundry, la Compétition est la motivation qui décline le plus avec l'âge (r = -0,30 chez les hommes, -0,19 chez les femmes). Elle chute surtout entre 13 et 35 ans, et l'âge explique plus du double de la variance du genre. La **Stratégie est la motivation la plus stable avec l'âge** [FAIT]. Un tactical MMO pour la « génération Dofus » (28-41 ans) doit donc vendre de la réflexion et du collectif, pas de l'arène.
- **Le signal d'alarme vient de la Stratégie.** Entre juin 2015 et avril 2024, l'intérêt moyen des joueurs pour la planification est passé du 50e au **33e centile** (1,57 M de répondants). C'est le plus gros changement des 12 motivations, plus du double du suivant, à l'identique chez les hommes et les femmes [FAIT]. Le tactique doit avoir des **horizons de décision courts et peu de paramètres visibles**, avec la profondeur en option.
- **Le social n'est pas l'opposé de la compétition.** Communauté et Compétition sont corrélées positivement (r = 0,45), quels que soient le genre et l'âge [FAIT]. Le vrai clivage oppose les joueurs qui veulent des humains autour d'eux à ceux qui n'en veulent pas. Le multi-compte sert les seconds et prive les premiers de partenaires.
- **Selon Bartle, les sociaux sont le groupe le plus volatil**, et chaque « killer » de plus fait fuir plus d'un social [FAIT : c'est ce qu'écrit la théorie de 1996, un modèle spéculatif jamais validé empiriquement]. [ANALYSE, transposition de l'auteur et non de Bartle] Chez Ankama, le « killer » ne serait pas le PK mais **l'autosuffisance** : multi-compte, bots, PL payant. Le commentaire le plus liké de l'enquête de churn Dofus (826 likes) parle de solitude, pas de technique (`07-youtube/dofus.md`).
- **Le jeu SDT (Ryan, Rigby et Przybylski)** : autonomie, compétence et relation contribuent chacune, indépendamment, au plaisir, à l'immersion et à l'intention de rejouer. Mais seules l'autonomie et la compétence expliquent l'humeur après la session [FAIT]. Le social retient sur la durée, la compétence lisible fait la séance.
- **Ce que dit Yee (3 200 joueurs de MMO, 2005)** : les composantes Réalisation, Social et Immersion sont presque indépendantes (r ≈ 0,10). La Réalisation baisse avec l'âge (r = -0,35 chez les hommes), le Social et l'Immersion beaucoup moins (|r| ≤ 0,16). **L'âge est le meilleur prédicteur de l'achat d'objets virtuels** (B = 0,32). L'évasion (escapism) est le meilleur prédicteur d'usage problématique [FAIT].
- **La démographie réelle : un adulte de 40 ans qui joue peu.** En France en 2026, 38,7 M de joueurs ont un âge moyen de 40 ans (40 ans aussi sur PC), jouent 5 h 23 par semaine en moyenne, et 38 % des adultes jouent moins d'une heure par semaine. Par ailleurs, 73 % des enfants déclarent jouer avec leurs parents, et 62 % de la Gen Z joueuse est féminine (SELL 2026) [FAIT]. (Le chiffre de 77 % souvent repris désigne la part de joueurs en ligne qui citent « mes enfants » parmi leurs partenaires. La base n'est pas précisée, probablement les parents : ce n'est **pas** 77 % de tous les joueurs.) Aux États-Unis, 28 % des joueurs ont 50 ans ou plus (ESA 2025).
- **L'écosystème Ankama vaut environ 320 000 comptes actifs par jour** (février 2026 : Dofus 204 514, Touch 61 191, Rétro 40 589, Wakfu 11 982) [FAIT]. Le nombre d'humains derrière est inconnu à cause du multi-compte. Le bassin réactivable par un « départ à égalité » est de **60 000 à 350 000 personnes par événement** : Rétro 2019 « presque 300 000 joueurs » mesurés sur les 5 premiers jours d'octobre, Dofus 3 plus de 344 000 préinscriptions, Temporis V 80 000, Ogrest 66 000, Néo 64 497. Sur Wakfu, ces vagues ont perdu la moitié aux deux tiers de leur population **Steam** en 2 à 3 mois (Ogrest, Néo) [FAIT]. Étendre ce reflux à toutes les vagues est une [ESTIMATION] : Dofus 3 était encore à +57 % d'utilisateurs actifs par jour par rapport à l'avant-Unity un an après sa sortie.
- **Sept personas** : le Revenant social (30 %), l'Optimiseur multi-comptes (15 % des humains, mais une part bien plus grande des comptes), le Nouveau venu Gen Z/Alpha (15 %), le Conteur-Collectionneur (13 %), l'Artisan-Marchand (10 %), le Rusheur de saison (10 %, jusqu'à 40 % au lancement d'une saison) et le Compétiteur (7 %). Les pourcentages sont des [ESTIMATIONS] argumentées.
- **Les cinq arbitrages à trancher dès le premier jour** : multi-compte contre interdépendance ; échanges libres contre lutte anti-bots (le devblog Ankama de nov. 2026 fait exploser cette tension chez les artisans) ; saisons contre permanence ; profondeur tactique contre baisse de la motivation Stratégie ; art généré par IA contre segments Story et Design, les plus hostiles à l'IA (r = -0,12).
- **La recette de coexistence de Quantic Foundry** : Complétion et Fantasy sont les deux motivations que casuals et hardcores partagent. D'où le schéma **un tronc commun de tâches dans un monde moyennement immersif, plus des voies optionnelles**, l'une rapide et compétitive, l'autre calme et solo [FAIT, citation de QF reformulée]. C'est un gabarit solide, mais QF précise que c'est déjà la voie prise par la plupart des MMO. Ce n'est donc pas un facteur de différenciation.

---

## Chronologie et chiffres clés

| Date | Fait | Chiffre | Statut | Source |
|---|---|---|---|---|
| 1996 | Bartle, *Hearts, Clubs, Diamonds, Spades* : 4 types et dynamique de population | Les sociaux sont le groupe le plus volatil | FAIT (théorie) | [mud.co.uk](https://mud.co.uk/richard/hcds.htm) |
| 2005 | Yee, « A Model of Player Motivations » (Daedalus) | 3 200 répondants, 39 items, 10 sous-composantes et 3 composantes (54 % de variance), r ≈ 0,10 entre composantes | FAIT | [nickyee.com 001298](http://www.nickyee.com/daedalus/archives/001298.php), [PDF](https://nickyee.com/daedalus/motivations.pdf) |
| 2005-2006 | Daedalus, démographie MMO | Âge moyen d'environ 26 ans, ~50 % travaillent à plein temps, 22 h/semaine, ~80 % jouent avec un proche, 25 % avec un partenaire amoureux | FAIT | [gateway démographie](https://nickyee.com/daedalus/gateway_demographics.html), [001468](http://www.nickyee.com/daedalus/archives/001468.php) |
| 2006 | Ryan, Rigby et Przybylski : 4 études, création de la mesure PENS | Les 3 besoins contribuent indépendamment au plaisir et au retour en jeu | FAIT | [Przybylski et al. 2010, PDF](https://selfdeterminationtheory.org/SDT/documents/2010_PrzybylskiRigbyRyan_ROGP.pdf) |
| 2008 | Ankama vise un public Dofus de 12-16 ans | — | FAIT (déclaratif) | `01-ankama/wakfu-2012-2018.md` |
| 2009 | Apogée de Dofus | Plus de 500 000 abonnés actifs, 3 M de joueurs actifs/mois, 30 % de non-francophones (2008) | FAIT | `01-ankama/dofus-1-genese-2004-2009.md` |
| 2014 | Public Wakfu « surtout 15-30 ans » | 2,5 M de MAU Dofus + Wakfu | FAIT (déclaratif) | `01-ankama/wakfu-2012-2018.md` |
| 2015 | Modèle QF : 12 motivations, 6 groupes, 3 grappes | Plus de 140 000 répondants à l'époque | FAIT | [QF modèle](https://quanticfoundry.com/gamer-motivation-model/) |
| Févr. 2016 | QF : la Compétition baisse le plus avec l'âge, la Stratégie est la plus stable | Plus de 140 000 répondants | FAIT | [QF 2016](https://quanticfoundry.com/2016/02/10/gamer-generation/) |
| Juil. 2016 | QF : coop préférée à compétitif entre amis ; avec des inconnus, la coop perd ~1 point sur 5 | n = 1 266 | FAIT | [QF social gaming](https://quanticfoundry.com/2016/07/21/social-gaming/) |
| Août 2016 | QF : Compétition r = -0,30 (H) et -0,19 (F) avec l'âge ; écart de genre maximal à 22 ans | Plus de 239 000 | FAIT | [QF compétition](https://quanticfoundry.com/2016/08/11/appeal-of-competition/) |
| Janv. 2017 | QF : part de femmes par genre | MMO fantasy 36 % (WoW 23 %), JRPG 33 %, stratégie au tour par tour 11 % | FAIT | [QF genres](https://quanticfoundry.com/2017/01/19/female-gamers-by-genre/) |
| Mars 2017 | QF : Communauté et Compétition corrélées | r = 0,45 | FAIT | [QF 2017](https://quanticfoundry.com/2017/03/23/competition-not-opposite-community/) |
| Août 2018 | QF : Complétion et Fantasy, socle commun casual/hardcore | Plus de 350 000 répondants : 68 % core, 21 % hardcore, 10 % casual | FAIT | [QF casual-hardcore](https://quanticfoundry.com/2018/08/01/casual-hardcore/) |
| Sept.-oct. 2019 | Lancement de Dofus Rétro | Environ 300 000 MAU sur les 5 premiers jours ; Dofus 2 à 620 000/mois | FAIT | `01-ankama/dofus-1-genese-2004-2009.md` |
| Août-sept. 2020 | QF : 9 segments sur plus de 500 000 joueurs ; segments propres à Civ VI | 6 471 joueurs de Civ VI | FAIT | [QF segments](https://quanticfoundry.com/2020/08/17/player-segments/), [Civ VI](https://quanticfoundry.com/2020/09/03/civ-vi-segments/) |
| 2020 | QF : effet du COVID sur les motivations | Challenge et Excitement -3,5 centiles (minime) ; Communauté et Complétion stables | FAIT | [QF COVID](https://quanticfoundry.com/2020/07/02/pre-post-covid/) |
| Janv. 2023 | QF : préférence de caméra | 75 % des fans de MMORPG préfèrent la 3e personne ; femmes et plus âgés encore davantage | FAIT | [QF perspective](https://quanticfoundry.com/2023/01/27/perspective/) |
| Nov. 2023 | Wakfu Ogrest (mono-compte) | 66 000 préinscrits ; Steam -67 % en 2 mois | FAIT | `01-ankama/wakfu-2018-2026.md` |
| Mai 2024 | QF : déclin de la Stratégie | Du 50e au 33e centile (juin 2015 → avril 2024), 1,57 M de joueurs | FAIT | [QF Strategy decline](https://quanticfoundry.com/2024/05/21/strategy-decline/) |
| Déc. 2024 | Dofus 3 (Unity) | 344 000 préinscriptions | FAIT | `01-ankama/dofus-2015-2026-touch-retro-unity.md` |
| 2025 | ESA (États-Unis) | 205 M de joueurs, 28 % ont 50 ans ou plus ; « se détendre » 68 %, « s'amuser » 62 % | FAIT | [ESA 2025](https://www.theesa.com/resources/essential-facts-about-the-us-video-game-industry/2025-data/) |
| Nov. 2025 | Néo-serveurs Wakfu | 64 497 préinscrits | FAIT | `01-ankama/wakfu-2018-2026.md` |
| Déc. 2025 | QF : IA générative | 85 % sous la neutralité ; 3 % de positifs chez les 13-17 ans contre 22 % chez les 45 ans et plus ; Power r = +0,15, Story et Design r = -0,12 | FAIT | [QF Gen AI](https://quanticfoundry.com/2025/12/18/gen-ai/) |
| Févr. 2026 | Utilisateurs actifs/jour Ankama | Dofus 204 514 · Touch 61 191 · Rétro 40 589 · Wakfu 11 982 · Waven 2 260 | FAIT | `01-ankama/dofus-2015-2026-touch-retro-unity.md` (images publiées par Tot) |
| Oct. 2026 | SELL/Médiamétrie (France) | 38,7 M de joueurs, âge moyen 40 ans, 5 h 23/semaine, 38 % des adultes à moins d'1 h | FAIT | [SELL oct. 2026](https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_octobre_2026_17-11-2026.pdf) via `04-tendances/projection-2026-2031-et-public-francophone.md` |
| T3 2026 | Roblox | 29 % d'adultes parmi les âges vérifiés (37 % aux États-Unis) | FAIT | `02-succes/roblox-mobile-web-social.md` |
| 5 nov. 2026 | Devblog Ankama anti-bots | 2,85 M de comptes Ankama bannis du 1er janv. au 4 nov. 2026 (1,43 M en 2025) ; serveurs mono et multi « échanges réservés à la guilde » au T1 2027 | FAIT | [Devblog Dofus](https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu) |

---

## Analyse détaillée

### 1. Les modèles de motivation

#### 1.1 Quantic Foundry (Nick Yee et Nic Ducheneaut, 2015-2026)

**Le modèle.** Il comporte 12 motivations, issues d'une analyse factorielle, réparties en 6 groupes de 2 : Action (Destruction, Excitement), Social (Compétition, Communauté), Mastery (Challenge, Stratégie), Achievement (Complétion, Power), Immersion (Fantasy, Story) et Creativity (Design, Discovery). Ces 6 groupes se rangent en **3 grappes** : Action-Social, Stratégie-Réalisation et Immersion-Créativité. **Discovery fait le pont** entre Immersion et Stratégie, **Power** entre Action-Social et Stratégie ([QF, diapositives du modèle](https://quanticfoundry.com/gamer-motivation-model/)). Plus de 1,75 M de joueurs ont rempli le profil fin 2025 ([QF 2025](https://quanticfoundry.com/2025/12/18/gen-ai/)).

> **Biais du panel** [FAIT, reconnu par QF] : l'échantillon penche vers les joueurs « core » PC/console. En 2018, il comptait 19 % de femmes, contre 45 % chez l'ESA ([QF 2018](https://quanticfoundry.com/2018/08/01/casual-hardcore/)). L'enquête de 2023 (n = 9 585) compte 15 % de 13-17 ans, 45 % de 18-24 ans, 28 % de 25-34 ans et seulement 7 % de 35 ans et plus ([QF 2023](https://quanticfoundry.com/2023/01/27/perspective/)). Ces chiffres valent donc **pour un joueur core jeune**. Ce n'est qu'une partie de notre cible : la persona cœur (P1, 28-41 ans) y est **sous-représentée**, d'où l'intérêt de privilégier les résultats QF ventilés par âge.

**Les dix résultats qui comptent pour nous :**

1. **L'âge pèse plus que le genre.** La Compétition décline le plus avec l'âge. La chute la plus forte a lieu entre 13 et 35 ans. Les femmes atteignent le creux vers 35 ans, les hommes vers 50 ans, et après 45 ans l'écart de genre disparaît presque. « Age explains more than double the variance » du genre ([QF 2016a](https://quanticfoundry.com/2016/08/11/appeal-of-competition/), [QF 2016b](https://quanticfoundry.com/2016/02/10/gamer-generation/)). QF note aussi un gros groupe homogène de 40-60 ans, hommes et femmes confondus, peu compétitif.
2. **La Stratégie est la motivation la plus stable avec l'âge**, avec un écart de genre constant (les hommes plus haut) ([QF 2016b](https://quanticfoundry.com/2016/02/10/gamer-generation/)).
3. **Mais la Stratégie baisse au fil du temps.** De 2015 à 2024, elle passe du 50e au 33e centile : 67 % des joueurs d'aujourd'hui s'y intéressent moins que le joueur moyen de 2015 (1,57 M de répondants, Chine exclue). La baisse est identique chez les hommes et les femmes, aux États-Unis et ailleurs. Elle a commencé avant le COVID, qui l'a peut-être accélérée. C'est un **effet d'époque, pas un effet d'âge ou de génération** : QF écarte un artefact lié à la composition par âge du panel, et rappelle que la Stratégie est presque indépendante de l'âge. Le billet ne ventile pas la baisse par tranche d'âge. QF conclut que les joueurs préfèrent désormais **des horizons de planification plus courts et des décisions à moins de paramètres** ([QF 2024](https://quanticfoundry.com/2024/05/21/strategy-decline/)).
4. **Social = social.** Communauté et Compétition vont de pair (r = 0,45 : 0,45 chez les hommes, 0,43 chez les femmes, 0,41 à 0,44 selon l'âge). Le vrai spectre va de l'indépendance à l'envie d'interaction ([QF 2017](https://quanticfoundry.com/2017/03/23/competition-not-opposite-community/)).
5. **La coop avec des inconnus est le mode le moins attirant.** Entre amis, la coop bat le compétitif, avec un attrait égal chez les hommes et les femmes. Avec des inconnus, la coop perd environ un point sur cinq, ce qui la place sous le compétitif entre amis, et l'écart de genre en compétitif se creuse ([QF 2016c](https://quanticfoundry.com/2016/07/21/social-gaming/)). **Implication** : le « groupe aléatoire » n'est pas une solution sociale en soi. Il faut des mécanismes qui transforment des inconnus en connaissances.
6. **Complétion et Fantasy font le socle commun.** Ces deux motivations varient le moins entre casual, core et hardcore. QF en tire une recette : un espace commun de tâches dans un monde moyennement immersif, plus des voies optionnelles, l'une rapide et compétitive, l'autre calme et solo, « very much the route that most MMOs have taken » ([QF 2018](https://quanticfoundry.com/2018/08/01/casual-hardcore/)).
7. **Les 9 segments globaux** (plus de 500 000 joueurs) : Acrobat, Gardener, Slayer, Skirmisher, Gladiator, Ninja, Bounty Hunter, Architect et Bard. Pour nous, quatre comptent. L'**Architect** (Stratégie + Complétion, solo, calme, « bâtir quelque chose qui ne sera pas détruit ») joue à Civilization et EU4. Le **Bard** (Design + Communauté + Fantasy) joue à FFXIV, The Secret World et LOTRO : la scène de théâtre social. Le **Gladiator** (Challenge + Complétion + Communauté), joueur hardcore « tout-en-un », joue à Destiny et Black Desert. Le **Gardener** cherche des tâches calmes ([QF segments 2020](https://quanticfoundry.com/2020/08/17/player-segments/)).
8. **Les segments propres à Civ VI**, le plus proche analogue « stratégie accessible ». **Mason** : Complétion + Stratégie + Power, constructeur et optimiseur, solo, calme, pas de compétition ; il joue aussi à Anno, Stellaris et Pokémon. **Grandmaster** : Stratégie + Challenge, joue « aux échecs » et se moque de l'habillage (TFT, XCOM, Slay the Spire). **Emperor** : Stratégie + Fantasy + Story ; il veut des décisions qui comptent dans un récit (DOS2, Crusader Kings, Fire Emblem Three Houses). **Military Strategist** : Compétition + Stratégie + Communauté, veut battre des humains. **Anarchist** : Destruction, chaos à son rythme ([QF Civ VI](https://quanticfoundry.com/2020/09/03/civ-vi-segments/)). [ANALYSE] Le joueur de Dofus « idéal » est un mélange Mason/Emperor qui cherche du social. Le Kolizéen est un Military Strategist, l'artisan un Mason.
9. **Les jeux idle ne sont pas casual.** Leur public est core à 70 %, hardcore à 20 % et casual à 10 %, porté par Complétion + Power, avec peu d'Excitement et de Fantasy. Ils « isolent proprement » la progression de puissance du reste du RPG ([QF idle](https://quanticfoundry.com/2016/07/06/idle-clickers/)). [ANALYSE] C'est exactement le profil du multi-compteur qui « farme en 8 fenêtres » : il veut la courbe de puissance, pas le combat. Une **couche asynchrone ou idle légitime** (expéditions, compagnons, ateliers) peut le servir sans multi-compte.
10. **IA générative** (oct.-déc. 2025, n = 1 799) : 85 % d'attitudes sous la neutralité et 63 % sur la réponse la plus négative. Les 13-17 ans ne sont que 3 % de positifs, les 18-24 ans 7 %, les 45 ans et plus 22 %. Femmes et non-binaires sont 25 à 30 % plus souvent « très négatifs ». La motivation Power corrèle positivement (r = 0,15), Story et Design négativement (r = -0,12). Le rejet est maximal pour l'art, la musique et les dialogues. L'ajustement dynamique de difficulté est mieux toléré (26 % positifs, 24 % neutres). Le négatif sur les « quêtes/dialogues générés par IA » est passé de 46 % (2024) à 77-83 % (2025) ([QF Gen AI](https://quanticfoundry.com/2025/12/18/gen-ai/)).

**Autres repères QF utiles :**
- **Part de femmes par genre** (2017, plus de 270 000 répondants) : MMO fantasy 36 %, JRPG 33 %, RPG occidental 26 %, Action-RPG 20 %, MMO de science-fiction 16 %, **stratégie au tour par tour 11 %**, grande stratégie 7 % ([QF genres](https://quanticfoundry.com/2017/01/19/female-gamers-by-genre/)). [ANALYSE] Le même cœur tactique peut se présenter comme un « MMO fantasy » (36 %) ou comme un « jeu de stratégie » (7-11 %). Le cadrage marketing et artistique pourrait donc peser sur la part féminine. Mais c'est une corrélation entre genres, pas un effet causal démontré : WoW n'est qu'à 23 % au sein du même genre, et le panel QF ne compte que 18,5 % de femmes. Les écarts à l'intérieur d'un genre (Dragon Age Inquisition 48 % contre 26 % pour les RPG occidentaux) sont aussi grands que les écarts entre genres.
- **Caméra** : 75 % des fans de MMORPG préfèrent la 3e personne. Femmes et joueurs plus âgés la préfèrent davantage ([QF perspective](https://quanticfoundry.com/2023/01/27/perspective/)). [ANALYSE] L'étude oppose seulement la 1re et la 3e personne : elle ne dit rien de la vue isométrique ou de 3/4. On peut seulement en déduire qu'une caméra extérieure au personnage n'est pas un handicap.
- **COVID** : Challenge et Excitement ont baissé de façon détectable mais minuscule (environ 3,5 centiles). Communauté et Complétion n'ont pas bougé ([QF COVID](https://quanticfoundry.com/2020/07/02/pre-post-covid/)).

**Voix des joueurs sous le billet QF sur l'âge (commentaires du blog QF, 2016)** :
- Un joueur de 42 ans dit préférer les jeux qu'on peut faire « in smaller doses » : crafting, un donjon, quelques quêtes. Nick Yee lui répond avoir observé ce thème du « predictable dosing » dans les données ([commentaires QF](https://quanticfoundry.com/2016/02/10/gamer-generation/)).
- Un joueur de 46 ans demande pourquoi si peu de jeux multijoueurs gèrent les **écarts de compétence** entre joueurs (sa femme, qui ne joue pas depuis toujours, ne suit pas en coop). Les checkpoints rigides le gênent : « my family won't pause itself ».
- Une joueuse de 54 ans a trouvé dans les MMO la coopération qu'elle n'imaginait pas, puis une guilde de joueurs d'âge mûr, « such a delight ».
- [OPINION MAJ. du fil] Pour les 35 ans et plus, moins de compétition, des sessions courtes, la coop avec un conjoint ou des enfants.

#### 1.2 Nick Yee, Daedalus Project (2003-2009)

- **Le modèle** : 3 200 répondants, 39 items, 10 sous-composantes qui expliquent 60 % de la variance, regroupées en 3 composantes (54 %) ([Yee 2005, p. 3 et 10](http://www.nickyee.com/daedalus/archives/001298.php)) :
  - **Réalisation** : Avancement, Mécaniques, Compétition ;
  - **Social** : Socialisation, Relation, Travail d'équipe ;
  - **Immersion** : Découverte, Jeu de rôle, Personnalisation, Évasion.
- **Les composantes sont presque indépendantes** (r ≈ 0,10) : un joueur n'est pas d'un seul « type ». C'est la critique centrale de Yee contre Bartle : les types sont des étiquettes posées sur des motivations peu corrélées, qui se chevauchent. Un membre de guilde de raid est à la fois « achiever » et « socializer », alors que Bartle les place aux coins opposés ([Yee, PDF](https://nickyee.com/daedalus/motivations.pdf)).
- **Âge** (tableau du PDF) : la Réalisation corrèle négativement avec l'âge (r = -0,35 chez les hommes, -0,26 chez les femmes), comme la Compétition (-0,34 et -0,27) et l'Avancement (-0,30 et -0,24). **Social et Immersion varient beaucoup moins avec l'âge**, mais pas zéro : Social -0,16 chez les hommes (-0,02 chez les femmes), Immersion -0,02 chez les hommes (-0,13 chez les femmes) [FAIT]. Échantillon : 2 769 hommes et 431 femmes (13 % de femmes).
- **Genre** : la Réalisation est plus forte chez les hommes (r = 0,26), Social (0,12) et Immersion (0,15) plus forts chez les femmes. L'écart en socialisation est faible (0,07, en faveur des femmes) ; la vraie différence porte sur la *Relation* (0,25). Les hommes socialisent autant, mais ne cherchent pas la même chose [FAIT].
- **Comportements** :
  - la **Relation** est le meilleur prédicteur des **raids de 8 heures** : ce sont les plus sociaux qui jouent les plus longues sessions (35 % des femmes contre 26 % des hommes ont fait un raid de 8 h) ;
  - la **Compétition** et les **Mécaniques** prédisent l'usage de **macros et d'outils tiers** (B = 0,28 et 0,22) ;
  - **l'âge prédit l'achat d'objets ou de monnaie virtuels** (B = 0,32, revenu disponible) ;
  - **l'Évasion est le meilleur prédicteur d'usage problématique** (β = 0,31), devant les heures jouées par semaine (0,27) et l'Avancement (0,18) [FAIT, Yee PDF].
- **Démographie MMO des années 2000** : âge moyen de 26 ans, ~50 % à plein temps, 36 % mariés, 22 % parents, 22 h/semaine sans effet de l'âge, ~80 % jouent avec un proche ([Daedalus](https://nickyee.com/daedalus/gateway_demographics.html)). [ANALYSE] La génération Dofus de 2026 a 15 ans de plus que ces joueurs, mais 4 fois moins de temps (SELL : 5 h 23 en moyenne).
- *The Proteus Paradox* (2014) n'a pas pu être lu (Zones d'ombre).

#### 1.3 Bartle et ses limites

- **4 types** sur deux axes (Joueurs/Monde × Agir sur/Interagir avec) : Achievers, Explorers, Socialisers, Killers ([Bartle 1996](https://mud.co.uk/richard/hcds.htm)).
- **Dynamique de population, la partie la plus utile pour nous** :
  - un killer de plus fait baisser les sociaux **beaucoup plus** que proportionnellement ;
  - les sociaux sont le groupe le plus volatil (boucles de rétroaction positives et négatives sur leur propre nombre) ;
  - plus d'achievers attire plus de killers ;
  - les explorers sont presque inertes, mais ce sont les seuls à faire baisser les killers sans nuire aux autres.
  - Un MUD trop penché vers les achievers devient un jeu solo, vers les sociaux un chat, vers les killers une arène [FAIT, théorie].
- **Limites** : aucun instrument de mesure n'est validé, les types se chevauchent, certaines composantes ne sont pas corrélées (Yee, ci-dessus). Pour QF, Communauté et Compétition sont corrélées, pas opposées ([QF 2017](https://quanticfoundry.com/2017/03/23/competition-not-opposite-community/)).
- [ANALYSE] **Transposition à Dofus.** Le « killer » de Dofus est surtout celui qui retire aux autres leur utilité, plus que le PK : bots qui monopolisent zones et métiers, multi-comptes autonomes, « mafia du PL ». La prédiction de Bartle s'est vérifiée : les sociaux sont partis les premiers, et les témoignages de churn parlent de solitude.

#### 1.4 SDT et PENS (Ryan, Rigby, Przybylski)

- **Le modèle** : un jeu attire et fait du bien s'il nourrit trois besoins, **compétence**, **autonomie** et **relation** ([Przybylski, Rigby et Ryan 2010](https://selfdeterminationtheory.org/SDT/documents/2010_PrzybylskiRigbyRyan_ROGP.pdf)).
- **Ryan, Rigby et Przybylski 2006, 4 études** :
  - les trois besoins font des **contributions indépendantes** au plaisir, à l'immersion et à l'intention de rejouer ;
  - **la relation est corrélée au bien-être**, mais seules l'autonomie et la compétence expliquent une variance propre de l'humeur après la session ;
  - la **maîtrise des contrôles** est une condition nécessaire mais pas suffisante.
- **Le contenu violent n'ajoute pas d'attrait** une fois la satisfaction des besoins contrôlée [FAIT].
- **Jeu compulsif** (Przybylski, Weinstein et al. 2009, résumé dans l'article de 2010) : les joueurs dont les besoins sont **frustrés dans la vie réelle** jouent davantage « parce qu'il le faut » (passion obsessive), plutôt que par passion harmonieuse [FAIT].
- [ANALYSE] **Traduction pour un tactical MMO** :
  - **Compétence** : un combat lisible, des prévisualisations justes (une plainte majeure sur Dofus 3) et une progression maîtrisable en 30 minutes.
  - **Autonomie** : des builds libres, le choix du mode (mono, héros, groupe), pas d'obligation de farmer pour payer l'abonnement.
  - **Relation** : une interdépendance réelle, pas un groupe aléatoire.
  - Les données de Yee (l'évasion prédit l'usage problématique) et de Przybylski (besoins frustrés et jeu compulsif) déconseillent les boucles de connexion forcée (dailies punitives, énergie). Ce sont justement ce que la génération Dofus dit ne plus vouloir.

### 2. La démographie 2025-2026

**France (SELL/Médiamétrie, terrain juin 2026, n = 4 002)**, d'après `04-tendances/projection-2026-2031-et-public-francophone.md` (PDF relu par la contre-vérification de ce dossier) :
- **Volume et profil** : 38,7 M de joueurs ; 89 % d'adultes, âge moyen 40 ans (40 ans aussi sur PC, 31 ans sur console portable) ; parité 50/50, mais **62 % de femmes dans la Gen Z joueuse (17-31 ans)**. Taux de pratique : 88 % des 18-24 ans, 85 % des 25-34 ans, 75 % des 35-49 ans.
- **Temps de jeu** : 5 h 23/semaine en moyenne, près d'une heure de moins qu'en 2025 ; SELL lui-même appelle à la prudence, car le terrain a eu lieu pendant la canicule et la Coupe du monde. Les joueurs réguliers jouent 6 h 38 (âge moyen 39 ans), les adultes 5 h 15 et les enfants 6 h 33. Chez les adultes, 38 % jouent moins d'1 h/semaine, 32 % de 1 à 5 h, 30 % plus de 5 h.
- **Social** : 75 % jouent en ligne. Partenaires en ligne cités : amis 84 %, **« mes enfants » 77 %**, famille 73 %, inconnus 71 %, amis rencontrés en ligne 71 %. La base de ce graphique n'est pas précisée : il s'agit vraisemblablement des seuls joueurs concernés (les parents qui jouent en ligne). 73 % des enfants déclarent jouer avec leurs parents. 58 % se sont fait des amis grâce au jeu. Les parties partagées sont **à l'initiative de l'enfant dans 86 % des cas** (+10 points par rapport à 2025).
- **Achat** : premier critère, l'avis extérieur (54 %), puis le style ou l'univers (39 %). 42 % paient un abonnement, pour 18 €/mois en moyenne. Achats intégrés : 39 €/an.
- **Genres préférés** : jeux casual 36 %, course 27 %, plateforme 26 %, simulation 25 %, « Stratégie (RTS) » 24 %, action 23 %, RPG 23 %. La stratégie et le RPG ne sont donc pas en tête. Gen Alpha (11-16 ans) : 87 % en ligne, premier genre le multijoueur en ligne (39 %), 82 % sur console.

**États-Unis (ESA 2025)** : 205 M de joueurs, 28 % de 50 ans et plus. Raisons de jouer : se détendre (68 %, dont 75 % de la Gen X), s'amuser (62 %, dont 69 % de la Gen Z), garder l'esprit vif (35 %, mais 65 % chez les boomers). 82 % des parents joueurs jouent avec leurs enfants. 21 % des joueurs adultes déclarent un handicap ([ESA 2025](https://www.theesa.com/resources/essential-facts-about-the-us-video-game-industry/2025-data/)). [ANALYSE] Le tactique au tour par tour, qui n'exige pas de réflexes, est un genre « adulte et accessible » par construction. Le mode tactique monochrome retiré de Dofus a fait partir un joueur daltonien et myope dont le commentaire a recueilli 630 likes (`07-youtube/dofus.md`).

**Tour par tour et âge** : les 18-24 ans représentent 28-30 % de l'audience des RPG au tour par tour sur mobile, contre 14-19 % pour les MMORPG (Corée, Taïwan, États-Unis, janv.-sept. 2026 ; DataEye, Naavik et Sensor Tower, via `01-ankama/mmo-tour-par-tour-concurrents-monde.md`). Le tour par tour **n'est pas un genre de vieux** : il recrute plus jeune que le MMORPG.

**Gen Alpha** : Roblox compte 29 % d'adultes parmi ses âges vérifiés au T3 2026, et les 13 ans et plus ont porté la croissance de 2025 (`02-succes/roblox-mobile-web-social.md`). Les 11-16 ans de 2026 auront 16-21 ans en 2031.

**[ESTIMATION] La génération Dofus.** Un joueur entré entre 2005 et 2012, à 10-17 ans, a aujourd'hui 24-38 ans (de 28 à 41 ans selon les cohortes retenues dans `04-tendances`). Ankama annonçait un public de 12-16 ans en 2008 et un public Wakfu « surtout 15-30 ans » en 2014. Le cœur historique a donc **30-40 ans en 2027-2031**. À cet âge, la Compétition a déjà fait l'essentiel de sa chute (la baisse la plus forte a lieu entre 13 et 35 ans, puis la courbe atteint un plancher) et la Stratégie se maintient (QF). Attention, ce sont des données transversales : QF ne suit pas les mêmes joueurs dans le temps. La Réalisation baisse (Yee), le Social et l'Immersion tiennent. Le revenu disponible augmente (Yee : l'âge prédit l'achat), et le temps de jeu fond (SELL).

### 3. L'écosystème Ankama : archétypes reconstitués à partir des voix directes

**Taille [FAIT]** : environ 320 000 comptes actifs/jour en février 2026. Le nombre d'humains derrière est inconnu : le multi-compte gonfle les chiffres. Ankama n'a jamais publié la part des multi-compteurs (Zones d'ombre). Un indice : un créateur de Rétro estime 20 000 à 30 000 comptes abonnés sur Rétro contre 10 à 20 fois plus sur Dofus 3 (`07-youtube/dofus.md`, estimation de créateur, non vérifiée).

**Le devblog anti-bots du 5 novembre 2026, révélateur de segments.**
- **Ce qu'il annonce** [FAIT] : de nouveaux serveurs mono et multi au T1 2027. Les échanges directs, le coffre de guilde, la forgemagie et l'artisanat coopératif y seront **réservés aux membres d'une même guilde** (guilde de niveau 9 minimum, 7 jours d'ancienneté). Pas de canal commerce, pas de coffres de maison, une taxe sur les ventes à prix anormal. 2,85 M de comptes Ankama bannis en 10 mois.
- **Un aveu** : Ankama reconnaît que des joueurs achètent des kamas « parce que certains objectifs nécessitent beaucoup de temps de jeu » ([devblog](https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu)).
- **Les réactions du forum officiel** (784 commentaires, environ 60 lus, pages 1, 3 et 20) dessinent les archétypes mieux qu'un sondage :
  - **Artisans** [OPINION MAJ. chez eux] : « Les artisants craft/fm c'est juste pas possible » (tamiko-, abonné). Monter une guilde au niveau 9 prendrait « des mois ». Un autre rappelle qu'il a « tous les métiers 200 » par plaisir, et refuse l'idée que les métiers ne concernent qu'1 % des joueurs (themenguyv).
  - **Rusheurs** : un long message explique que pendant le rush de serveur, « la période où tout se joue », la division du travail interne (métiers d'un côté, contenu de l'autre) deviendra impossible. Il demande d'assouplir les règles pendant les premières semaines (rekma0505, page 20).
  - **Multi-compteurs** : le serveur multi « semble injouable » sans mode héros (ElDrakoUno). Ils demandent une promotion de transfert parce qu'ils « paient plusieurs abonnements » (KoejanZ).
  - **Mono-compteurs puristes** : il faut des mesures anti-double compte, interdire les machines virtuelles (seyrolebossss), un compte par numéro de téléphone (Alba). Pour d'autres, les mesures favorisent le multi et pénalisent le mono : « Vous tuez le MMO avec vos mesures » (yauxerxd).
  - **Joueurs de Rétro** : « Rétro par pitié » ; un autre demande si cela concernera Rétro (kamahara, Suukero). Ils se sentent oubliés.
  - **Acheteurs de cosmétiques** : ils exigent des cosmétiques **liés au compte**, souvent achetés en euros, pour pouvoir changer de serveur (dratau, Nauwks, KoejanZ).
  - **Craintes de streamers et de vidage** : les streamers vont lancer des aventures « solo self found » sur ces serveurs et vider les autres (themenguyv) ; il y a déjà trop de serveurs (tamiko-).
  - **Sceptiques** : on déplace le problème au lieu de s'attaquer aux bots (kenzone), c'est « juste la destruction des MMOs » (azazee).
- [ANALYSE] Une seule règle anti-bots (cloisonner les échanges) sert le **puriste mono** et le **Revenant**. Elle frappe en même temps l'**Artisan**, le **Rusheur**, le **multi-compteur**, le **Conteur-collectionneur** (cosmétiques) et le **joueur de Rétro**. C'est la démonstration concrète que les conflits de l'étude sont des conflits de segments.

**Ce que disent les autres corpus** (`07-youtube/dofus.md`, `01-ankama/*`) :
- La **nostalgie** porte sur un contexte social : collège, MSN, couples formés en jeu (commentaires de 500 à 3 600 likes).
- Le **churn** se dit en solitude : guildes à « niveau 190 minimum », PL, bots (826 likes).
- Le **jeu-travail** : farmer pour payer l'abonnement, les streamers créent des désirs d'optimisation inatteignables.
- Les **retours** se font sur les **départs à égalité** (Temporis, Rétro, Ogrest, Néo), suivis de reflux. Ces reflux ne sont mesurés à 50-67 % en 2 à 3 mois que sur Steam pour Wakfu (Ogrest, Néo). Ailleurs, on n'a que des indices qualitatifs (Temporis V : forte baisse après un mois).
- Le **drop rare** est la demande positive la plus partagée.
- Wakfu sert de **refuge** interne (mode héros, moins de bots).
- Le churn est une **pause** : on revient tous les 6 à 12 mois.

---

## Les 7 personas

> **Méthode de dimensionnement [ESTIMATION]** : répartition **en humains** (pas en comptes) de la population active d'un tactical MMO francophone lancé vers 2028, au mode de croisière (M+6). Elle croise :
> (a) les signaux de taille Ankama (DAU, préinscriptions, reflux) ;
> (b) les profils QF (part hardcore de 21 % et casual de 10 % dans le panel core ; segments Civ VI) ;
> (c) les proportions de voix dans les corpus (commentaires YouTube, forum officiel).
> Marge d'erreur estimée à ±50 % par segment. Ce sont des **hypothèses à valider par un sondage** (Zones d'ombre).

### P1. Le Revenant social, environ 30 %
- **Qui** : 28-41 ans, ancien de Dofus 1.29 ou 2.x (2005-2015), parent dans 1 cas sur 2 [ESTIMATION]. PC et mobile, joue parfois avec un enfant ou un conjoint.
- **Motivations** :
  - primaires : Communauté (QF), Relation et Socialisation (Yee), Complétion ;
  - secondaires : Fantasy et Story (lore), Stratégie modérée ;
  - basses : Compétition, Excitement.
- **Budget temps** : 2 à 6 h/semaine en sessions de 20 à 60 minutes, avec de rares pics le week-end ou au lancement d'une saison (SELL : 5 h 23 en moyenne, 38 % des adultes à moins d'1 h).
- **Budget argent** : 6 à 15 €/mois. Il paie volontiers un abonnement ou un pass jugé juste, plus des cosmétiques ponctuels (SELL : 18 €/mois d'abonnements tous services confondus).
- **Taille du bassin** : de 60 000 à 350 000 personnes réactivables par événement dans l'écosystème Ankama (Ogrest 66 000 ; Néo 64 497 ; Temporis V 80 000 ; Rétro environ 300 000 ; Dofus 3 plus de 344 000 préinscriptions). Plus de 2 M de joueurs actifs francophones en 2009, en appliquant les 30 % de non-francophones de 2008 aux 3 M de MAU [ESTIMATION].
- **Ce qu'il aime** : recommencer **ensemble**, la musique, l'univers, le drop qui fait « roi du monde », être utile aux autres.
- **Ce qu'il déteste** : arriver seul dans un monde de multi-comptes, les recrutements « niveau 190 minimum », les quêtes infaisables sans guide, l'abonnement « perdu » les semaines sans jeu.
- **Ce qui l'a fait partir** : la solitude, la technique instable (reconnexions), le « lundi matin » de la nostalgie (Rétro : une fois les souvenirs revécus, il n'y a plus rien de neuf).
- **Irritant n°1** : **personne avec qui jouer à son rythme.**
- **Ce qui le retient** : un serveur neuf avec ses amis ; une guilde qui a des objectifs communs ; une progression utile en 30 minutes ; du rattrapage (catch-up) qui ne le distance pas ; le jeu avec un proche moins aguerri, sans écart de niveau ni de compétence bloquant (le témoignage du joueur de 46 ans sur QF portait sur sa femme et sur la compétence).

### P2. L'Optimiseur multi-comptes (le « chef d'orchestre »), environ 15 % des humains
- **Qui** : 22-40 ans, ancien hardcore, souvent dans l'informatique ou habitué aux outils. Il joue 3 à 8 comptes et a déjà un PC à 32 Go de RAM.
- **Motivations** :
  - primaires : Power, Complétion et Stratégie (le Mason de QF), Mécaniques (Yee) ;
  - secondaires : Challenge ;
  - basses : Communauté, Fantasy. C'est le profil QF des jeux idle.
- **Budget temps** : 10 à 40 h/semaine.
- **Budget argent** : 18 à 50 €/mois, soit 3 à 8 abonnements à 5,99 €. Une part peut être payée en kamas via les Ogrines.
- **Poids [ESTIMATION]** : 15 % des personnes, mais **30 à 50 % des comptes** sur un serveur multi. Les comptes actifs d'Ankama surestiment très probablement le nombre d'humains.
- **Ce qu'il aime** : l'autonomie totale, l'efficacité, les outils (autofollow, changement de fenêtre automatique : « une fature de ouf », `07-youtube/dofus.md`), les compositions d'équipe optimales, l'économie.
- **Ce qu'il déteste** : la RAM et les fuites mémoire, les nerfs qui effacent des mois de travail, les restrictions d'échange, l'attente d'autres humains.
- **Ce qui l'a fait partir** : la technique (« pouvoir jouer 4 comptes sur un PC à 4 000 € », HUZ), la baisse de rentabilité quand les bots écrasent les prix.
- **Irritant n°1** : **dépendre d'autrui ou d'un client instable.**
- **Ce qui le retient** : un mode héros dans un seul client ; une profondeur de build ; des objectifs de collection à long terme. [ANALYSE] Une couche **idle ou asynchrone** (compagnons en expédition, ateliers) lui donne sa courbe de puissance sans pénaliser les autres.

### P3. Le Nouveau venu Gen Z ou Gen Alpha, environ 15 % (objectif : 25-30 % en 2031)
- **Qui** : 13-24 ans, venu de Roblox, du mobile, d'un streamer ou d'un RPG solo au tour par tour (Clair Obscur, BG3). Souvent une joueuse, si le cadrage s'y prête : la Gen Z joueuse française compte 62 % de femmes, tous genres de jeux confondus. Mais la stratégie au tour par tour n'attire que 11 % de femmes dans le panel QF. Ce 62 % ne se transpose donc pas tel quel à un tactical MMO.
- **Motivations** :
  - primaires : Communauté (amis réels), Design (cosmétique, expression), Excitement ;
  - secondaires : Compétition (élevée chez les plus jeunes, QF) ;
  - basse : **Stratégie**. La baisse QF touche tous les joueurs (effet d'époque). Rien ne montre que cette cohorte soit plus touchée que les autres, mais elle a grandi entièrement dans cette époque.
- **Budget temps** : sessions courtes et fréquentes, souvent sur mobile.
- **Budget argent** : faible à moyen, 0 à 10 €/mois, surtout en cosmétiques. Sensible à la régulation sur les mineurs (PEGI 2026 : achats intégrés et loot boxes associés à des catégories d'âge).
- **Ce qu'il aime** : jouer avec ses amis du collège ou du lycée, se démarquer visuellement, la vitesse de lecture d'un combat, l'UGC.
- **Ce qu'il déteste** : un tutoriel ou une interface datée, des murs de 50 sorts, la grind sans objectif visible, un pay-to-win, l'IA générative visible (seulement 3 % de positifs chez les 13-17 ans).
- **Ce qui l'a fait partir** : sans données Ankama spécifiques. Analogues : l'onboarding de Dofus jugé confus (quêtes en avalanche à Astrub, choix mono/multi caché, `07-youtube/dofus.md`).
- **Irritant n°1** : **la complexité à l'entrée et l'absence de ses amis.**
- **Ce qui le retient** : des combats de 3 à 8 minutes lisibles en un coup d'œil ; des cosmétiques expressifs ; des invitations entre amis ; une progression « par couches » (QF : horizons courts, peu de paramètres).

### P4. Le Conteur-Collectionneur (le Bard de QF), environ 13 %
- **Qui** : 20-45 ans, part féminine élevée (MMO fantasy : 36 % de femmes ; Yee : Immersion et Relation plus élevées chez les femmes). Il fait du roleplay, de la décoration de maison, collectionne familiers et cosmétiques, et chasse le lore.
- **Motivations** :
  - primaires : Fantasy, Story, Design, Communauté ;
  - secondaires : Discovery, Complétion (collections) ;
  - basses : Compétition, Power.
- **Budget temps** : 4 à 15 h/semaine.
- **Budget argent** : le plus élevé en cosmétiques, **à condition qu'ils soient liés au compte** (une réclamation du forum, nov. 2026).
- **Taille du signal** : la vidéo de lore Dofus est **la plus vue du corpus** (712 000 vues), et le public y réclame la même chose pour Wakfu (547 likes) (`07-youtube/dofus.md`).
- **Ce qu'il aime** : un monde cohérent, la DA, la musique, les havre-sacs, les élevages, les événements scénarisés, la mode.
- **Ce qu'il déteste** : un lore enterré dans des dialogues qu'on saute, la toxicité, un mode tactique qui efface les décors, l'**art généré par IA** (Story et Design corrèlent négativement avec l'acceptation, r = -0,12).
- **Ce qui l'a fait partir** : le sentiment que le monde n'est qu'un décor de farm, la DA « grosses têtes » de Dofus 3 [OPINION MIN.], la toxicité.
- **Irritant n°1** : **un monde qui ne raconte rien et ne se laisse pas habiter.**
- **Ce qui le retient** : housing, garde-robe, quêtes narratives, festivals, rôles sociaux (aubergiste, guide, barde).

### P5. L'Artisan-Marchand, environ 10 %
- **Qui** : 25-45 ans, « tous les métiers 200 par plaisir » (forum officiel). Il fait de la forgemagie, spécule à l'HDV, se donne parfois un rôle de banquier de guilde.
- **Motivations** :
  - primaires : Complétion, Stratégie (économique), Power indirect (richesse) ;
  - secondaires : Communauté (réputation, clients) ;
  - basses : Excitement, Compétition directe.
- **Budget temps** : 5 à 25 h/semaine, réparties en sessions courtes (relevés d'HDV) et longues (forgemagie).
- **Budget argent** : 6 à 20 €/mois.
- **Ce qu'il aime** : une économie 100 % joueurs, être indispensable, les recettes profondes, l'émergence (« la main invisible, ce sont les joueurs », un créateur, `07-youtube/dofus.md`).
- **Ce qu'il déteste** : les bots qui effondrent les prix (un bûcheron ne trouve plus d'ébène, 39 likes), les bots « -1 kama », le craft impossible à monter sans payer une fortune, les restrictions d'échange.
- **Ce qui l'a fait partir** : la dévaluation de son travail, la concurrence des bots, l'inflation.
- **Irritant n°1** : **voir son travail valoir zéro.**
- **Ce qui le retient** : des métiers à identité (signature d'artisan, commandes), des ressources rares liées au monde, la protection anti-bots *sans* casser l'échange (voir les conflits).

### P6. Le Rusheur de saison (« self-found », streamer et viewers), environ 10 % en croisière, jusqu'à 40 % au lancement d'une saison
- **Qui** : 18-32 ans, organisé en guilde de rush, souvent créateur de contenu ou spectateur. Il joue en rafales de 30 à 60 h/semaine pendant 2 à 6 semaines.
- **Motivations** :
  - primaires : Compétition (course, classement), Challenge, Communauté ;
  - secondaires : Discovery (nouvelles règles) ;
  - basse : Complétion à long terme.
- **Budget argent** : packs d'accès anticipé (Ankama les monétise depuis Ogrest 2023 et Néo 2025, une pratique critiquée), 5 à 30 € par saison.
- **Ce qu'il aime** : le départ à égalité, les règles qui changent (Temporis, TemporiX : bonus votés chaque semaine), les classements de premiers arrivés.
- **Ce qu'il déteste** : l'accès anticipé payant, le multi-compte en mono, les bugs de lancement (Temporis Rétro 2023 reporté 6 jours avant l'ouverture, alors que des joueurs avaient posé des congés).
- **Ce qui l'a fait partir** : la fin de saison sans suite, les règles qui empêchent la division du travail (forum, nov. 2026).
- **Irritant n°1** : **un départ inéquitable ou bâclé.**
- **Ce qui le retient** : un calendrier de saisons fiable, des records, des récompenses cosmétiques permanentes rapatriées sur le serveur durable. [FAIT pour Wakfu sur Steam, ESTIMATION ailleurs] Ces vagues perdent 50 à 67 % de leur monde en 2-3 mois : **ce segment fait le pic, pas la base.**

### P7. Le Compétiteur (Kolizéum, PvP, AvA), environ 7 %
- **Qui** : 16-30 ans, à dominante masculine (l'écart de genre en Compétition culmine à 22 ans, QF), visible sur YouTube et Twitch.
- **Motivations** :
  - primaires : Compétition, Challenge, Stratégie (le Military Strategist de QF) ;
  - secondaire : Communauté (équipe).
- **Budget temps** : 10 à 30 h/semaine.
- **Budget argent** : faible à moyen.
- **Ce qu'il aime** : l'équilibrage, le classement, les tournois, la lecture du jeu adverse.
- **Ce qu'il déteste** :
  - les cotes par classe et les rangs qui ne descendent jamais ;
  - le matchmaking « anti-bons joueurs » ;
  - la **« mafia Kolizéum »**, des joueurs qui se laissent gagner à tour de rôle pour générer des galets ;
  - les nerfs brutaux.
- **Ce qui l'a fait partir** : l'équilibrage chaotique, le PvP envahi de faux matchs (`07-youtube/dofus.md`).
- **Irritant n°1** : **un PvP truqué ou déséquilibré.**
- **Ce qui le retient** : un PvP séparé de l'économie PvE (ne pas mettre de galets dans les recettes), des formats courts, des saisons classées, du spectacle. [FAIT, Yee] Ce segment, avec les Mécaniques, est celui qui utilise le plus d'outils tiers. Prévoir l'anti-triche ici d'abord.

**Récapitulatif chiffré**

| Persona | Part des humains [EST.] | Âge | Temps/semaine | €/mois | Motivations QF dominantes | Irritant n°1 | Système qui retient |
|---|---|---|---|---|---|---|---|
| P1 Revenant social | 30 % | 28-41 | 2-6 h | 6-15 | Communauté, Complétion, Fantasy | Solitude | Départ à égalité entre amis, guilde à objectifs |
| P2 Optimiseur multi | 15 % (30-50 % des comptes) | 22-40 | 10-40 h | 18-50 | Power, Complétion, Stratégie | Dépendre d'autrui, client instable | Mode héros dans un seul client, couche idle |
| P3 Nouveau venu Gen Z/α | 15 % (objectif 25-30 %) | 13-24 | Sessions courtes | 0-10 | Communauté, Design, Excitement | Complexité d'entrée, amis absents | Combats courts et lisibles, cosmétique, invitation |
| P4 Conteur-Collectionneur | 13 % | 20-45 | 4-15 h | 10-25 | Fantasy, Story, Design | Monde sans récit | Housing, garde-robe liée au compte, quêtes |
| P5 Artisan-Marchand | 10 % | 25-45 | 5-25 h | 6-20 | Complétion, Stratégie | Travail dévalué par les bots | Métiers à identité, économie saine |
| P6 Rusheur de saison | 10 % (40 % au lancement) | 18-32 | 30-60 h en rafale | 5-30/saison | Compétition, Challenge, Discovery | Départ inéquitable | Saisons fiables, records, rapatriement |
| P7 Compétiteur | 7 % | 16-30 | 10-30 h | 0-10 | Compétition, Challenge, Stratégie | PvP truqué | Classé séparé de l'économie, tournois |

---

## Matrice personas × piliers de design

Importance perçue de chaque pilier pour chaque persona : **3** = décisif pour rester ; **2** = important ; **1** = secondaire ; **0** = indifférent. [ANALYSE], déduit des motivations et des irritants sourcés plus haut.

| Pilier | P1 Revenant | P2 Optimiseur | P3 Gen Z/α | P4 Conteur | P5 Artisan | P6 Rusheur | P7 Compétiteur |
|---|---|---|---|---|---|---|---|
| DA et graphismes | 2 | 0 | 3 | 3 | 1 | 1 | 1 |
| Level design et monde | 2 | 1 | 2 | 3 | 2 | 2 | 1 |
| Game design global | 2 | 3 | 2 | 2 | 3 | 3 | 3 |
| Mécaniques cœur (combat) | 2 | 3 | 3 | 1 | 1 | 3 | 3 |
| Équilibrage | 1 | 3 | 1 | 0 | 1 | 2 | 3 |
| Contenu (volume, rythme) | 2 | 3 | 2 | 2 | 1 | 2 | 1 |
| Progression, endgame, rétention | 2 | 3 | 2 | 1 | 2 | 2 | 2 |
| Histoire et narration | 2 | 0 | 1 | 3 | 0 | 0 | 0 |
| Univers, lore, identité | 3 | 0 | 2 | 3 | 1 | 1 | 0 |
| Réalisation technique | 3 | 3 | 3 | 2 | 2 | 3 | 3 |
| Audio et musique | 3 | 0 | 1 | 3 | 0 | 0 | 0 |
| Économie et monétisation | 2 | 3 | 2 | 2 | 3 | 2 | 1 |
| Social, communauté, guildes | 3 | 1 | 3 | 3 | 2 | 3 | 2 |
| Live ops et communication | 2 | 2 | 1 | 2 | 2 | 3 | 3 |
| Onboarding et accessibilité | 2 | 0 | 3 | 2 | 1 | 0 | 0 |
| Business, timing, marketing | 1 | 1 | 2 | 1 | 0 | 3 | 1 |

**Ce que la matrice dit** :
- Trois piliers sont **transversaux** et non négociables :
  - la **réalisation technique** (5 personas sur 7 à 3, aucune sous 2) ;
  - le **social** (4 à 3) ;
  - le **game design global**.
- L'**histoire, l'audio et le lore** sont décisifs pour deux segments (P1 et P4), soit environ 43 % de la population estimée, mais indifférents pour P2, P6 et P7. On peut les servir de façon **optionnelle et ambiante** (musique, monde, lore dans l'environnement plutôt qu'en dialogues).
- L'**équilibrage** n'est décisif que pour P2 et P7 : un argument pour séparer strictement l'équilibrage PvP de l'équilibrage PvE.
- L'**onboarding** n'est décisif que pour P3, mais P3 est le seul segment qui grandit d'ici 2031.

---

## Conflits entre personas : les arbitrages que le design devra trancher

| # | Conflit | Qui gagne, qui perd | Preuve | Piste d'arbitrage [ANALYSE] |
|---|---|---|---|---|
| C1 | **Multi-compte contre interdépendance** | P2 gagne ; P1, P3 et P6 perdent (plus besoin des autres) | Commentaires de churn (826, 65, 57, 55 likes) ; Bartle (le « killer » d'utilité fait fuir les sociaux) ; Ogrest mono = meilleur pic Steam de Wakfu depuis 2014 | **Un humain = un client**, avec un **mode héros intégré et gratuit** plafonné (3 personnages) pour le solo. Bonus net (XP, drop rare) pour chaque humain supplémentaire dans le groupe. La couche idle sert la soif de puissance de P2 |
| C2 | **Anti-bots contre échange libre** | P1 et les puristes gagnent ; P5, P6, P2 et P4 perdent | Devblog Ankama du 5 nov. 2026 et ses 784 commentaires (artisans, rusheurs, cosmétiques) | Restreindre selon **l'âge et la réputation du compte** et le **volume de valeur transférée**, pas selon l'appartenance à une guilde. Craft coopératif sans paiement en monnaie (une idée de joueur : coupons). Cosmétiques liés au compte. Une économie conçue pour que **le bot ne vaille rien** (ressources liées, monnaie de prestige non échangeable) |
| C3 | **Saison contre permanence** | P6 gagne, P1 et P4 veulent garder leurs acquis | Vagues Wakfu (Steam) : -50 à -67 % en 2-3 mois ; Néo fusionné après 3 mois ; demande « recommencer ensemble » (826 likes) | Des saisons **qui alimentent** le monde permanent (rapatriement des cosmétiques, titres et collections, comme les Néo-serveurs). Un calendrier public. Jamais d'accès anticipé payant |
| C4 | **Profondeur tactique contre baisse de la Stratégie** | P2 et P7 veulent de la profondeur ; P3 et une partie de P1 décrochent devant la complexité | QF : Stratégie au 33e centile en 2024 ; Tot en 2019 : Ankama avait « perdu » la simplicité ; Rétro plaît par sa simplicité | **Profondeur par couches** : 4 à 6 actions au départ, puis une combinatoire qui s'ouvre. Horizons de décision courts (1 à 2 tours), prévisualisation exacte. Combat de 3 à 8 minutes. Le « Grandmaster » trouvera la profondeur dans les synergies de groupe, pas dans la quantité de sorts |
| C5 | **Compétition contre économie PvE** | P7 contre P5 et P1 | Galets du Kolizéum dans les recettes : « réservés aux PvPistes », « mafia Kolizéum » | **Aucune ressource PvP dans les recettes PvE**, et réciproquement. Récompenses PvP cosmétiques et de prestige. Le PvP ouvert ou sauvage est **consenti** (zones, drapeaux) : d'après Bartle, les killers non consentis font fuir les sociaux |
| C6 | **THL et streamers contre adultes à 5 h/semaine** | P2, P6 et P7 creusent l'écart ; P1 se sent distancé | SELL : 38 % des adultes à moins d'1 h ; « les streamers créent un désir d'optimisation inatteignable » ; guildes « niveau 190 minimum » | Un **plafond de puissance horizontal** (la progression verticale plafonne vite, puis l'horizontal ouvre options, collections et cosmétiques). Rattrapage hebdomadaire, **synchronisation de niveau** vers le bas pour jouer avec un ami ou un enfant |
| C7 | **Nostalgique contre nouveau venu** | P1 et les joueurs de Rétro veulent la 1.29 ; P3 veut du moderne | Rétro : environ 300 000 MAU puis des fusions de serveurs (le « 11 en 5 en 6 mois » est **non vérifié**, voir `01-ankama/dofus-1-genese-2004-2009.md`) ; la Gen Z découvre les classiques sans nostalgie (`07-youtube/tendances`) | Retrouver les **sensations** (drop rare, simplicité, social forcé, musique), pas les **défauts** (ergonomie, grind aveugle). Pas de DA rétro de pastiche |
| C8 | **IA générative contre Conteur et jeunes** | Contrainte de production d'un dev solo contre P4 et P3, les plus hostiles | QF 2025 : 3 % de positifs chez les 13-17 ans, Story et Design r = -0,12, négatif sur l'IA narrative de 46 % à 77-83 % en un an | L'IA sert **l'outillage et la production**, pas une signature visible. Un style artistique cohérent et maîtrisé, aucun dialogue généré à la volée. La transparence (déclaration Steam) sans en faire l'argument marketing |
| C9 | **Optimiseur contre Conteur (lisibilité)** | Le mode tactique sert P2 et P7 mais efface le monde pour P4 ; l'accessibilité concerne tout le monde | Dofus : le mode tactique efface les décors ; le retrait du mode monochrome fait partir un daltonien (630 likes) | Une DA pensée **lisible par défaut** (silhouettes, contrastes, grille intégrée au décor), un mode tactique qui garde l'ambiance, et des options daltoniens pérennes |

---

## Patterns transversaux

1. **Les grands débats de l'étude sont des conflits de segments, pas des vérités.** Le multi-compte n'est « bon » ou « mauvais » qu'au regard de la persona qu'on privilégie. Le devblog d'Ankama de novembre 2026 le montre en direct : une seule règle crée sept réactions différentes.
2. **L'âge reconfigure la demande dans un sens favorable au tactique.** Moins de compétition, autant de stratégie, autant de social et d'immersion, plus d'argent, moins de temps (QF, Yee, SELL). **Le tour par tour coche les quatre cases**, mais il doit se jouer par petites doses (« predictable dosing »).
3. **Mais la nouvelle génération pense plus court.** La baisse de la Stratégie (QF 2024) est une contrainte de lisibilité, pas une condamnation. Les tactiques qui marchent en 2024-2026 (Into the Breach, Clair Obscur, Balatro selon les dossiers `02-succes`) ont des décisions denses à horizon court.
4. **Le social se fabrique : il ne naît pas d'un outil de matchmaking.** La coop avec des inconnus est le mode le moins attirant (QF). Ce sont les **relations** qui produisent les sessions les plus longues (Yee : raids de 8 h). Les MMO qui retiennent transforment les inconnus en connaissances : guilde à objectifs, serveur neuf, petits effectifs.
5. **Le « départ à égalité » est l'arme de réactivation n°1, mais il ne retient pas seul.** Il génère 60 000 à 350 000 retours. Ensuite, Wakfu perd 50 à 67 % de sa population Steam en 2-3 mois. Dofus 3 fait exception : il garde +57 % d'actifs par jour un an plus tard, sans doute parce qu'il s'agissait d'un nouveau client et pas d'un simple serveur. Le pic vient du Rusheur ; la base, du Revenant et de l'Artisan.
6. **Les segments les plus rentables par personne (P2, P4) sont aussi les plus fragiles** à certains choix : la technique et les restrictions pour P2, l'IA et la toxicité pour P4. L'argent vient des adultes (Yee : l'âge prédit l'achat) qui jugent l'équité de la monétisation.
7. **La lassitude envers la contrainte est générale** : abonnement « perdu », farm pour payer, dailies, énergie. La recherche SDT (besoins frustrés, jeu compulsif) et Yee (l'évasion prédit l'usage problématique) vont dans le même sens : une rétention forcée n'est pas une rétention saine.

## Leçons concrètes pour notre tactical MMO

**À faire**
- **Choisir une persona cœur et deux personas d'appui.** Proposition : cœur = **P1 Revenant social** (le plus grand bassin, le plus « payeur juste », le plus fidèle si le social marche). Appuis : **P3 Nouveau venu** (la croissance 2028-2031) et **P4 Conteur** (monétisation cosmétique, bouche-à-oreille, image). P2, P5, P6 et P7 sont servis par des « voies » dédiées, sans dicter le cœur.
- **Construire le tronc commun QF** : Complétion + Fantasy (collections, monde, quêtes courtes), plus deux voies optionnelles, l'une compétitive (saisons et classé), l'autre calme et solo (métiers, housing, idle).
- **Viser une session de référence de 20 à 40 minutes** qui fait avancer quelque chose (SELL, « predictable dosing »).
- **Un humain = un client**, mode héros intégré, prime au groupe humain (C1).
- **Une économie que le bot ne peut pas monétiser**, sans punir l'artisan (C2).
- **Des saisons qui nourrissent le monde permanent**, avec un calendrier public, sans accès anticipé payant (C3).
- **Une profondeur par couches** et des prévisualisations exactes (C4, compétence au sens SDT).
- **Une synchronisation de niveau vers le bas** pour jouer en famille : 73 % des enfants français jouent avec leurs parents, et les parties partagées sont à l'initiative de l'enfant dans 86 % des cas (SELL 2026).
- **Un cadrage « MMO fantasy social » plutôt que « jeu de stratégie »** dans la DA et le marketing (36 % contre 7-11 % de femmes selon QF ; c'est une corrélation entre genres, l'effet du cadrage seul n'est pas démontré).
- **Mesurer les motivations de notre propre public** dès l'alpha : un questionnaire court de type profil QF, plus la télémétrie par persona.

**À éviter**
- Le multi-compte comme méta implicite. Le PvP « galets » dans l'économie PvE. Les murs de complexité à l'entrée.
- L'IA générative visible dans l'art et la narration, et en faire un argument marketing.
- Les règles anti-bots qui cassent l'entraide (guilde de niveau 9 et 7 jours pendant un rush).
- L'accès anticipé payant et les promesses sans date.
- La rétention par contrainte : énergie, dailies punitives, abonnement qui « se perd ».

**Idées à voler**
- **Les segments Civ VI de QF comme grille de playtest** : demander à chaque testeur s'il est Mason, Grandmaster, Emperor, Military Strategist ou Anarchist.
- **La « dette » d'Ankama contre les acheteurs** (plutôt que le bannissement) : Ankama la dit plus efficace et peu récidivante.
- **La restriction avant bannissement**, pour limiter les faux positifs.
- **Le vote hebdomadaire de règles en saison** (TemporiX).
- **Le récit externe** (vidéo de lore à 712 000 vues) comme canal de recrutement du Conteur et du Revenant.
- **La couche idle (QF)** pour l'Optimiseur.

## Zones d'ombre

- **Part réelle du multi-compte** (en personnes et en revenus) dans Dofus, Rétro et Wakfu : aucune donnée publiée trouvée. Les comptes actifs d'Ankama ne distinguent pas comptes et personnes.
- **Démographie interne d'Ankama** (âge, genre, temps de jeu, répartition PvM/PvP/craft) : aucun recensement officiel ni communautaire trouvé. Le « recensement Dofus » évoqué dans le brief n'a pas été localisé, faute de recherche web. Seuls existent des repères déclaratifs anciens (12-16 ans en 2008, 15-30 ans pour Wakfu en 2014).
- **Le sondage officiel lié au devblog anti-bots** (nov. 2026) : ses résultats ne sont pas publiés.
- **Profils QF par genre de jeu** (MMORPG, tactique, gacha, ARPG) : les pages de profils d'audience détaillés sont payantes ou en images non lues. Seuls la part de femmes par genre, les segments globaux et ceux de Civ VI ont été obtenus. L'évolution 2016-2026 n'est connue que pour la Stratégie (baisse) et le COVID (effet minime).
- **Rapports Newzoo et Circana** sur la démographie MMO 2025-2026 : non accessibles (site bloqué, pas de recherche web).
- ***The Proteus Paradox*** (Yee, 2014) : non lu. Les résultats cités viennent du Daedalus Project (2005-2006), anciens et centrés sur les MMO occidentaux.
- **Ryan, Rigby et Przybylski 2006** : PDF scanné illisible. Les résultats sont repris du résumé fait par les auteurs dans l'article de 2010, y compris l'étude sur les joueurs de MMO.
- **Discord communautaires et forum JV.com Dofus** : non consultés dans cette passe. Le quota de recherche ne permettait pas de localiser les fils « quel âge avez-vous ». Les voix viennent du forum officiel et du corpus YouTube.
- **Les pourcentages des 7 personas sont des estimations** (±50 %). La seule façon de les fiabiliser est un sondage de 500 à 2 000 anciens joueurs francophones (formulaire diffusé via des créateurs Dofus et Wakfu), avec les 12 items QF raccourcis.

## Vérification (2026-12-03)

> **Méthode** : relecture adversariale de 12 affirmations clés, avec tentative de réfutation sur les sources primaires.
> - Les billets Quantic Foundry ont été relus dans le navigateur intégré (l'outil de lecture reçoit un 403), y compris le graphique PNG des genres.
> - Les PDF de Yee (Daedalus) et de SELL 2026 ont été téléchargés et leur texte extrait localement.
> - Le devblog Dofus du 5 nov. 2026 a été relu en entier. La page ESA 2025 et le texte de Bartle (1996) ont été relus.
> - Le quota WebSearch était épuisé : aucune recherche par moteur n'a été possible pendant cette passe.
> - **Aucune source Reddit ni ResetEra** ne figurait dans le dossier, et aucune n'a été ajoutée.

| # | Affirmation testée | Verdict | Détail / correction |
|---|---|---|---|
| 1 | La Stratégie passe du 50e au 33e centile (juin 2015 → avril 2024, 1,57 M de joueurs), soit plus du double du changement suivant | **CONFIRMÉ, cadrage corrigé** | Les chiffres sont exacts ([QF 2024](https://quanticfoundry.com/2024/05/21/strategy-decline/)), Chine exclue. Mais c'est un **effet d'époque** sur l'ensemble des répondants, pas une baisse « d'une génération à l'autre ». QF écarte un artefact d'âge et rappelle que la Stratégie est stable avec l'âge. L'affirmation « la Gen Z/Alpha est la cohorte la plus touchée » (P3) n'a **aucune source** : retirée |
| 2 | La Compétition baisse le plus avec l'âge (r = -0,30 H / -0,19 F) ; l'âge explique plus du double de la variance du genre | **CONFIRMÉ** | [QF 2016](https://quanticfoundry.com/2016/08/11/appeal-of-competition/). Ce sont des données transversales. La chute la plus forte a lieu entre 13 et 35 ans, puis vient un plancher (vers 35 ans pour les femmes, 50 ans pour les hommes). Corrigé : la Compétition ne « s'effondre » pas à 30-40 ans, elle y est déjà basse |
| 3 | Communauté et Compétition sont corrélées (r = 0,45) | **CONFIRMÉ** | 0,45 (H), 0,43 (F), 0,41 à 0,44 selon l'âge ([QF 2017](https://quanticfoundry.com/2017/03/23/competition-not-opposite-community/)). QF ajoute que le ganking ou le griefing ne relève **pas** de la Compétition (concept distinct de « Conflit »), ce qui conforte la piste du PvP consenti (C5) |
| 4 | IA générative : 85 % sous la neutralité, 63 % très négatifs, 3 % / 7 % / 22 % de positifs selon l'âge, Power +0,15, Story et Design -0,12, quêtes et dialogues IA de 46 % à 77-83 % de négatifs | **CONFIRMÉ** | Tous les chiffres sont exacts ([QF 2025](https://quanticfoundry.com/2025/12/18/gen-ai/)). Limites : enquête optionnelle (n = 1 799), panel core et jeune. Les 77 % et 83 % portent sur deux usages distincts. Femmes et non-binaires sont 25 à 30 % plus souvent « très négatifs » |
| 5 | Part de femmes : MMO fantasy 36 %, WoW 23 %, tour par tour 11 %, grande stratégie 7 % | **CONFIRMÉ, conclusion nuancée** | Valeurs lues sur le graphique de [QF 2017](https://quanticfoundry.com/2017/01/19/female-gamers-by-genre/) (panel à 18,5 % de femmes). L'idée que « le cadrage triple la part féminine » est une inférence causale non démontrée : reformulée |
| 6 | Yee : 3 200 répondants, 10 sous-composantes (60 %), 3 composantes (54 %), r ≈ 0,10 ; Réalisation -0,35 avec l'âge ; l'âge prédit l'achat virtuel (B = 0,32) ; l'Évasion prédit l'usage problématique | **CONFIRMÉ, une erreur corrigée** | Tout est vérifié dans le [PDF](https://nickyee.com/daedalus/motivations.pdf). Erreur : « Social et Immersion ne varient pas avec l'âge » est faux au sens strict (Social -0,16 chez les hommes, Immersion -0,13 chez les femmes). Ajouté : 13 % de femmes dans l'échantillon ; les heures jouées (β = 0,27) précèdent l'Avancement comme prédicteur d'usage problématique |
| 7 | SELL 2026 : 38,7 M de joueurs, âge moyen 40 ans, 5 h 23, 38 % des adultes à moins d'1 h, 62 % de femmes dans la Gen Z, « 77 % jouent en ligne avec leurs enfants » | **PARTIELLEMENT RÉFUTÉ** | Les cinq premiers chiffres sont exacts (PDF SELL, terrain du 2 au 24 juin 2026, n = 4 002). **« 77 % des joueurs jouent avec leurs enfants » est faux** : 77 % est la part de « mes enfants » dans les partenaires en ligne cités, sur une base non précisée (vraisemblablement les parents). Le chiffre général est **73 % des enfants qui jouent avec leurs parents**. Corrigé dans le TL;DR, la section 2 et les leçons. Aussi corrigé : la stratégie (RTS, 24 %) n'est que 5e des genres, derrière le casual (36 %). SELL signale que le terrain (canicule, Coupe du monde) a biaisé le temps de jeu à la baisse |
| 8 | Les vagues de « départ à égalité » d'Ankama perdent 50 à 67 % en 2-3 mois [FAIT] | **SURGÉNÉRALISÉ** | Mesuré seulement sur les moyennes Steam de Wakfu (Ogrest, Néo), qui ne sont qu'une fraction des joueurs. **Contre-exemple** : Dofus 3 garde +57 % d'actifs par jour un an après sa sortie par rapport à l'avant-Unity (`01-ankama/dofus-2015-2026-touch-retro-unity.md`). La « fusion de 11 serveurs en 5 » de Rétro est marquée non vérifiée dans le dossier source : requalifiée |
| 9 | Devblog Ankama : 2,85 M de comptes bannis du 1er janv. au 4 nov. 2026 (1,43 M en 2025) ; serveurs à échanges réservés à la guilde (niveau 9, 7 jours) au T1 2027 | **CONFIRMÉ** | Mot pour mot dans le [devblog](https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu) : bans « tous jeux confondus », restriction avant bannissement, dette de kamas, aveu sur le temps de jeu. Ces nouveaux serveurs seront aussi permanents, multilingues et sur abonnement. Le nombre de 784 commentaires n'a pas été revérifié |
| 10 | Bartle : un killer de plus fait baisser les sociaux bien plus que proportionnellement ; les sociaux sont le groupe le plus volatil | **CONFIRMÉ (théorie)** | Formulations exactes dans [Bartle 1996](https://mud.co.uk/richard/hcds.htm). Mais c'est un modèle spéculatif, pas une mesure. La transposition « killer = autosuffisance / multi-compte » est une **analyse de l'auteur** : elle était étiquetée FAIT dans le TL;DR, c'est corrigé |
| 11 | Biais du panel QF : il vaut « pour le joueur core, qui est justement notre cible » | **RÉFUTÉ partiellement** | Le panel 2023 compte 60 % de moins de 25 ans et 7 % de 35 ans et plus ([QF 2023](https://quanticfoundry.com/2023/01/27/perspective/)). La persona cœur (28-41 ans) y est sous-représentée. Corrigé. De plus, l'étude caméra oppose seulement la 1re et la 3e personne, et ne dit rien de la vue isométrique : nuancé |
| 12 | ESA 2025 : 205 M de joueurs, 28 % de 50 ans et plus, « se détendre » 68 %, « s'amuser » 62 %, 82 % des parents jouent avec leurs enfants, 21 % de handicap | **CONFIRMÉ** | [ESA 2025](https://www.theesa.com/resources/essential-facts-about-the-us-video-game-industry/2025-data/). L'item exact est « passer le temps ou se détendre » (Gen X 75 %, boomers 77 %) |

**Autres corrections mineures** :
- Le commentateur QF de 46 ans parlait d'un écart de **compétence** avec **sa femme**, pas d'un écart de niveau avec un enfant.
- « Dofus 3 344 000 » (ambigu) devient « Dofus 3 : plus de 344 000 préinscriptions ».
- La recette QF de coexistence est « la voie de la plupart des MMO » : c'est un socle, pas un différenciateur.

**Ce qui reste non vérifié dans cette passe** :
- les utilisateurs actifs/jour Ankama de février 2026 (image publiée par Tot, non rouverte) ;
- les 784 commentaires du devblog et les pseudonymes cités ;
- les chiffres DataEye, Naavik et Sensor Tower sur l'âge des joueurs de tour par tour ;
- Roblox T3 2026 ;
- les likes YouTube repris de `07-youtube/dofus.md` ;
- les pourcentages des personas, qui restent des estimations à ±50 %.

**Conclusion du contrôle** : la colonne vertébrale chiffrée (QF, Yee, Bartle, SELL, ESA, devblog) est **solide et exactement citée**. Les défauts relevés sont des **surinterprétations** : effet d'époque lu comme effet générationnel, reflux Wakfu étendu à tout Ankama, 77 % mal attribué, corrélation lue comme causalité. Ils ne sont pas des chiffres inventés. Les recommandations de design (profondeur par couches, un humain = un client, saisons qui nourrissent le monde permanent) ne sont pas remises en cause. Leur justification chiffrée est simplement plus étroite qu'annoncé.

## Sources

**Modèles de motivation (primaires)**
- https://quanticfoundry.com/gamer-motivation-model/
- https://quanticfoundry.com/2016/02/10/gamer-generation/
- https://quanticfoundry.com/2016/08/11/appeal-of-competition/
- https://quanticfoundry.com/2016/07/21/social-gaming/
- https://quanticfoundry.com/2016/07/06/idle-clickers/
- https://quanticfoundry.com/2016/12/15/primary-motivations/
- https://quanticfoundry.com/2016/01/20/game-genre-map-the-cognitive-threshold-in-strategy-games/
- https://quanticfoundry.com/2017/01/19/female-gamers-by-genre/
- https://quanticfoundry.com/2017/03/23/competition-not-opposite-community/
- https://quanticfoundry.com/2018/08/01/casual-hardcore/
- https://quanticfoundry.com/2020/07/02/pre-post-covid/
- https://quanticfoundry.com/2020/08/17/player-segments/
- https://quanticfoundry.com/2020/09/03/civ-vi-segments/
- https://quanticfoundry.com/2023/01/27/perspective/
- https://quanticfoundry.com/2024/05/21/strategy-decline/
- https://quanticfoundry.com/2025/12/18/gen-ai/
- http://www.nickyee.com/daedalus/archives/001298.php (pages 3, 6, 9 et 10)
- https://nickyee.com/daedalus/motivations.pdf
- https://nickyee.com/daedalus/gateway_motivations.html
- https://nickyee.com/daedalus/gateway_demographics.html
- http://www.nickyee.com/daedalus/archives/001468.php
- https://mud.co.uk/richard/hcds.htm
- https://selfdeterminationtheory.org/SDT/documents/2010_PrzybylskiRigbyRyan_ROGP.pdf

**Démographie**
- https://www.theesa.com/resources/essential-facts-about-the-us-video-game-industry/2025-data/
- https://www.sell.fr/sites/default/files/essentiel-jeu-video/ejv_octobre_2026_17-11-2026.pdf (via le dossier de projection)
- https://www.sell.fr/news/le-bilan-marche-2025

**Ankama (voix directes et faits)**
- https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu (devblog et commentaires du forum officiel, pages 1, 3 et 20)
- https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu?forum=1&page=3
- https://www.dofus.com/fr/mmorpg/actualites/devblog/billets/1772795-lutte-bots-evolution-regles-jeu?forum=1&page=20
- https://pbs.twimg.com/media/HENeJsZaIAEfC4T?format=jpg&name=small (utilisateurs actifs/jour, février 2026, via le dossier Dofus 2015-2026)

**Dossiers internes réutilisés**
- `docs/etude/07-youtube/dofus.md`
- `docs/etude/01-ankama/dofus-1-genese-2004-2009.md`, `dofus-2015-2026-touch-retro-unity.md`, `wakfu-2012-2018.md`, `wakfu-2018-2026.md`, `mmo-tour-par-tour-concurrents-monde.md`
- `docs/etude/04-tendances/projection-2026-2031-et-public-francophone.md`
- `docs/etude/02-succes/roblox-mobile-web-social.md`
