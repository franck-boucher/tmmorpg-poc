# LENDEMORT

### MMO tactique au tour par tour, coopératif, monde partagé

> **Ici, personne ne joue seul, même quand ses amis dorment.**

![Key art d'exploration : le quai de Port-Glas au crépuscule](concept-art/01-key-art-quai.png)

*Image d'exploration générée par IA pendant la conception (voir l'avertissement ci-dessous). Ce n'est pas un visuel du jeu : en jeu et dans le marketing, chaque image est tracée par du code.*

| | |
|---|---|
| **Proposition** | P1 du dossier de propositions, voie de direction artistique n°1 : **l'art par le code** |
| **Logline** | La Mort est en grève depuis 312 ans. Vous êtes l'un des rares à avoir entendu sonner son premier Glas, et le seul genre de personne capable de rendre au monde sa fin. Vous ne serez jamais seul pour le faire : quand vos amis dorment, leurs Ombres se battent à vos côtés ; quand vous dormez, la vôtre aide des inconnus. |
| **Genre** | MMO tactique au tour par tour, PvE coopératif d'abord, PvP et conflit de camps en mode |
| **Plateformes** | Navigateur (jouable sans installation, client de moins de 15 Mo) et Steam (Electron) ; tablette visée à la 1.0 |
| **Public** | PEGI 16 : l'adulte de 28 à 41 ans qui a aimé le genre et l'a quitté par solitude ou par manque de temps |
| **Modèle** | Porte gratuite permanente (niveaux 1-15) ; **Contrat** unique à 14,99 € en accès anticipé, 19,99 € à la 1.0, qui inclut tout l'arc du jeu ; Cercle des Mécènes cosmétique facultatif |
| **Calendrier** | Spikes jusqu'à février 2027 ; alpha en 2027 ; **accès anticipé en septembre 2028** ; 1.0 visée en septembre 2029 |
| **Date du dossier** | 4 décembre 2026 |

> **Avertissement sur les images de ce dossier.** Ce dossier est un document interne de décision. Il montre deux sortes d'images, toujours étiquetées : des **images d'exploration** générées par IA (12 générations via fal pendant la conception, 10 images retenues) et des **rendus du code** (trois SVG écrits par un agent, sans image source). La voie retenue interdit toute image générée en jeu et dans le marketing. Les images d'exploration ne sont ni des assets ni des cibles de production ; elles seront montrées une seule fois au public, comme exploration divulguée, sur la page « Comment ce jeu est fait » (section 17).

> **Documents sources.** Ce dossier consolide les quatre documents de la proposition, révisés le 4 décembre 2026 après deux revues critiques : [01 — game design](01-game-design.md) (fait foi pour les chiffres de jeu), [02 — univers et direction artistique](02-univers-et-direction-artistique.md), [03 — production et business](03-production-business.md) (fait foi pour les budgets, le calendrier et les projections), [04 — concept art](04-concept-art.md). En cas d'écart, ces documents l'emportent ; l'annexe A recense ce qui a changé et pourquoi.

---

## Sommaire

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Pourquoi ce jeu peut gagner : les preuves de l'étude](#2-pourquoi-ce-jeu-peut-gagner--les-preuves-de-létude)
3. [L'idée folle](#3-lidée-folle)
4. [L'expérience du joueur : une soirée de mardi](#4-lexpérience-du-joueur--une-soirée-de-mardi)
5. [Game design](#5-game-design)
6. [Univers](#6-univers)
7. [Direction artistique](#7-direction-artistique)
8. [Le monde](#8-le-monde)
9. [Progression et endgame](#9-progression-et-endgame)
10. [Économie](#10-économie)
11. [Social, conflit et PvP](#11-social-conflit-et-pvp)
12. [Monétisation](#12-monétisation)
13. [Technique](#13-technique)
14. [Pipeline de production par agents](#14-pipeline-de-production-par-agents)
15. [Roadmap et portes de décision](#15-roadmap-et-portes-de-décision)
16. [Lancement et audience](#16-lancement-et-audience)
17. [Communication sur l'IA](#17-communication-sur-lia)
18. [Juridique](#18-juridique)
19. [KPIs et garde-fous](#19-kpis-et-garde-fous)
20. [Risques](#20-risques)
21. [Écarts au cadrage et décisions à prendre](#21-écarts-au-cadrage-et-décisions-à-prendre)
- [Annexe A. Réponses aux critiques](#annexe-a-réponses-aux-critiques)
- [Annexe B. Glossaire court](#annexe-b-glossaire-court)

---

## 1. Résumé exécutif

**Le constat.** Le MMO tactique au tour par tour n'est pas mort de lassitude : il est mort de **solitude**. La chaîne documentée par l'étude part d'un tour séquentiel lent à 6 ou 8 humains (une action toutes les 2 à 3 minutes). Le multi-compte devient alors plus efficace que le groupe ; viennent ensuite la solitude, le farm industriel, les bots, la monnaie premium et la perte de confiance. Le public, lui, n'est pas parti : l'écosystème installé compte encore environ 318 000 comptes actifs par jour sur ses quatre jeux tactiques, avec une tendance plate, et chaque « départ à égalité » réactive de 60 000 à 350 000 personnes. Sur Steam, le croisement « MMO + tour par tour » est un désert : médiane de 0 avis sur 258 sorties depuis 2020.

**La proposition.** LENDEMORT casse la chaîne au premier maillon avec trois idées et un univers :
1. **Les Ombres.** Un joueur déconnecté ne disparaît pas : son personnage reste dans le monde en silhouette noire bordée d'or, joué par un **Testament** qu'il a écrit (6 à 12 règles « si… alors… »). Les présents le recrutent ; à son retour, il lit ce que son Ombre a fait.
2. **La phase de cordée.** Tous les alliés jouent **dans la même phase**, dans l'ordre qu'ils veulent : personne n'attend son tour, et personne ne perd son temps de réflexion (bougie de 30 s, réserve qui se recharge à chaque phase, cordée « sans minuteur » votable).
3. **Le Clip jouable.** Chaque coup d'éclat devient un défi d'un tour que n'importe qui rejoue dans son navigateur, sans compte, en moins de 5 secondes. C'est le moteur viral du jeu, qui coûte quelques kilo-octets par clip.
4. **L'univers.** La Mort est en grève depuis 312 ans ; les joueurs sont les **Entendants**, les seuls à pouvoir faire sonner à nouveau les Sept Glas, et chaque cloche rendue au monde fait repartir des gens qu'on aime. Satire noire, mélancolie, théâtre de papier et d'ombres.

**Ce que la révision a changé.** Deux revues critiques ont été intégrées. Elles ont rendu le temps de réflexion au groupe, permis de **piloter sa propre équipe** en solo (la **Régie**), doublé le contenu de l'accès anticipé (3 zones, 6 classes dont une lame et un artilleur, 2 donjons, familiers, Loge, montures, PvP 2v2 et **Allégeance** entre deux camps), retiré toute promesse datée, unifié la version des faits sur l'IA (images d'exploration et musique divulguées), durci la direction artistique, redessiné une classe dont la silhouette évoquait un vêtement rituel réel, et refait les projections dans l'unité de l'étude.

**Le business, sans maquillage.**

| Scénario (probabilité) | Payants actifs à EA+12 / EA+36 | Revenu net mensuel en régime (hors salaire) | Trésorerie à EA+36, hors salaire |
|---|---|---|---|
| Pessimiste (45 %) | ~225 / ~335 | −1 100 € | −60 k€ |
| **Central (45 %)** | **~2 000 / ~3 300** | **+1 280 €** | **+42 k€** |
| Optimiste (10 %) | ~11 200 / ~18 200 | +12 400 € | +568 k€ |

Le central reprend celui de l'étude : il fait vivre le jeu, **il ne paie pas un salaire**. L'ambition du cadrage (12 000 à 20 000 payants actifs) est le scénario optimiste, à environ 10 % de probabilité. Le dossier l'assume comme un pari, avec une règle d'arrêt.

**Ce qu'il faut décider maintenant.** (1) La porte bloquante **S0** : obtenir d'Anthropic, avant le 31 janvier 2027, une confirmation écrite que Claude Code sous abonnement Max ou Ultra couvre un usage commercial ; sinon, accepter ou non **~55 k€ d'API** avant le lancement. (2) Les **écarts au cadrage** « aucune ressource hors abonnement » (hébergement, transcréation, compositeur, avocat), chiffrés au chapitre 21. (3) Le lancement des spikes S1 à S3, dont les portes décident de tout le reste.

---

## 2. Pourquoi ce jeu peut gagner : les preuves de l'étude

### 2.1 Un public nombreux, adulte, et parti pour de mauvaises raisons

| Fait de l'étude | Ce qu'il dit | Réponse de LENDEMORT |
|---|---|---|
| ~318 000 comptes actifs par jour sur l'écosystème tactique installé, tendance plate (pas mourante) | Le public existe et joue encore | Un jeu pour ce public, sans jamais se dire « successeur » |
| Chaque « départ à égalité » réactive 60 000 à 350 000 personnes, puis en perd la moitié à deux tiers en 2-3 mois | Le désir de recommencer est énorme, la rétention est le problème | Promotions mensuelles dans le même monde, Contrat de temps, aucun wipe |
| Le public type a environ 40 ans et joue environ 5 h 23 par semaine | Il n'a plus le temps d'attendre son tour ni de farmer | Phase de cordée, combats de 2 à 4 min, aucune quotidienne, Élan hors ligne |
| Demande n°3 de la voix des joueurs : « jouer une équipe dans un seul client » (signal n°8) | Le multi-compte répond à un vrai besoin | **Régie** gratuite : on pilote ses propres personnages en solo |
| « Du temps pour réfléchir » est sacré (signal n°13) | On coupe le temps mort, jamais le temps de réflexion | Réserve qui se recharge, temps étendu à 60 s, cordée sans minuteur |
| Les bots sont la crise n°1 (signal n°1) ; un joueur moyen peut écrire un bot en une après-midi avec un agent | L'économie doit être conçue contre la demande de monnaie | Rendements dégressifs bornés, Mérites liés, gels immédiats, Contrat comme filtre |
| « Lisse, jeu mobile, enfantin » est le grief visuel n°1 du portage concurrent (signal n°16) | Le public est adulte | DA durcie, PEGI 16 visible dans l'image, tête au 1/4 |
| La musique est le pilier de mémoire du genre (commentaire le plus liké du corpus, signal n°24) | On ne peut pas bâcler la musique | Thèmes humains crédités, couche adaptative en code |

### 2.2 Un marché où la place est libre

- **Sur Steam, le « MMO tactique au tour par tour » est un désert** : 432 jeux au croisement des tags, médiane de 0 avis sur les 258 sortis depuis 2020 ; un seul payant a percé. Il n'y a pas de concurrent direct.
- **Un second marché réel hors de France** : sur Steam, les avis du MMO tactique installé n°2 sont à **38 % en anglais**, 21 % en portugais du Brésil, 12 % en espagnol ; sa version tactile est d'abord française, puis colombienne (~14 %). D'où un accès anticipé en FR, EN et ES, et le PT-BR six mois plus tard.
- **Un marché payant existe** : l'abonnement MMO pèse 111 M€ en France (2025).
- **63 % des PC de jeu vendus en France sont des portables** : d'où un client web de moins de 15 Mo, jouable en moins de 5 s à 60 FPS sur un GPU intégré.

### 2.3 Un avantage de production unique

- **Tout est texte.** Règles déterministes en TypeScript, contenu en données, art en programmes, musique adaptative en partitions : les agents écrivent, testent et vérifient sans écran. Le même moteur de règles sert au serveur, au client, aux Ombres, au simulateur, aux Clips, aux bots de charge et à l'anti-triche.
- **L'art par le code est une preuve, pas un slogan** : chaque visuel a son fichier source, son historique git et son timelapse. Face à un public hostile à l'IA générative (plus de 400 avis négatifs pour moins de 0,1 % de code IA non divulgué dans un cas documenté), c'est la position la plus solide, **à condition de tout dire** (section 17).
- **Coût marginal quasi nul** : environ 0,05 € par joueur actif et par mois d'infrastructure ; le premier coût variable est la commission de paiement, pas le serveur.

### 2.4 Ce que l'étude ne promet pas

L'étude place 12 000 à 20 000 payants dans son scénario **optimiste**, à environ 10 %, et suppose pour son central un angle « réinventer le jeu de référence » relayé par les créateurs, que notre charte interdit à juste titre (cadrage d'originalité). La proposition ne s'appuie donc pas sur une nostalgie empruntée : elle doit gagner par une **expérience nouvelle** (les Ombres, la phase de cordée, le Clip) et par la **confiance** (charte publique, chiffres publiés). C'est plus dur, et c'est le seul chemin honnête.

---

## 3. L'idée folle

> **Les absents jouent encore.**

Dans tous les MMO, quand vos amis se déconnectent, ils disparaissent. Dans LENDEMORT, ils restent. Leur personnage devient une **Ombre**, une silhouette noire bordée d'or qui erre dans les lieux qu'ils fréquentaient, et que vous pouvez emmener au combat. Elle joue selon le **Testament** que son propriétaire a écrit : « si un allié tombe sous 35 % de Vie, alors Complainte apaisante sur lui ; si un ennemi vise un allié, alors Interposition ». Écrire un bon Testament devient une compétence, noté publiquement par simulation, partagé en Confrérie, mis à l'épreuve chaque semaine dans la **Nuit des Testaments**, un tournoi d'Ombres résolu pendant que tout le monde dort.

Le lendemain, une enveloppe à fenêtre vous attend : *« Pendant votre absence, votre Ombre a aidé 23 intérimaires. Hugo vous salue d'un coup de chapeau. Inès vous a invité à la Barque. »* Votre meilleur moment est là, en replay de 12 secondes.

Et si vous voulez **votre** équipe, à vous, sans dépendre de personne, vous **prenez les fils** : en solo, vous pilotez vous-même un ou deux compagnons, y compris vos propres personnages. Le multi-compte perd sa raison d'être ; le groupe humain reste deux à trois fois plus rentable.

**Le reste de la folie** :
- **Une phase pour tous.** Quatre humains jouent en même temps dans la même phase ; leurs actions s'enchaînent en **Accords** (« Mise en bière » : la Porteuse plante son cercueil, la Pleureuse y projette un rat d'un cri, le rat est étourdi).
- **Un coup d'éclat = un défi viral.** Le Clip jouable : « Voilà ce qu'ils ont fait. À toi, un tour. »
- **Un monde de papier tracé par du code.** Pas une image générée en jeu : des marionnettes articulées, des dentelles calculées, un théâtre d'ombres.
- **Une fin du monde à rendre.** Vous êtes un Entendant. Chaque Glas que vous faites sonner rend au monde une catégorie de départs. La Doyenne de 312 ans qui a volé le battant pour ne jamais partir, vous la comprendrez. Et vous déciderez, avec tout le serveur, ce que la Mort deviendra.

---

## 4. L'expérience du joueur : une soirée de mardi

*Inès, 38 ans, Lyon. Elle a joué au genre pendant dix ans, puis elle a arrêté : plus le temps, plus personne. Elle a découvert LENDEMORT par un Clip partagé sur un groupe d'anciens. Il est 21 h 05, elle a une heure.*

**21 h 05. L'enveloppe.** Elle ouvre le navigateur ; Port-Glas se déplie comme une feuille de papier en moins de 5 secondes. L'enveloppe de l'Agence s'ouvre d'un clic : son Ombre (Inès est Porteuse) a aidé 17 intérimaires depuis dimanche, dont deux de sa Confrérie. Un certain Tomás, de São Paulo, lui a tiré son chapeau ; il lui a aussi envoyé une invitation pour la Barque. Le replay de son meilleur moment montre son Ombre qui plante le cercueil pile sur la ligne de charge d'un Rentier. Elle sourit, renvoie un geste. Son Élan accumulé doublera ses premières récompenses de la soirée.

**21 h 08. Le quai.** Sur le quai, une vingtaine d'humains en couleur, des feux de Veillée, une Ombre qui passe en projection sur un mur de papier. Le compteur de l'Agence affiche « Présents : 187 ». Tomás est là, en Pleureur, sa mantille lilas tombant en dôme, son grand mouchoir de deuil à bout de bras. Il manque un troisième : Inès lève dans les Coulisses l'Ombre de Mariela, une Notaire absente au Testament noté 78/100. La Barque part vers les Salines.

**21 h 12. Le combat.** Grille isométrique sur les marais salants roses et turquoise. En face, un Huissier de la Ligue, deux Rats-poneys et un Clerc. Au-dessus de chaque ennemi, une pancarte annonce ce qu'il fera au prochain tour, numérotée dans l'ordre. La bougie de la phase se consume (30 secondes, plus sa réserve de 90). Inès réserve la case derrière le tas de sel ; sa silhouette fantôme s'affiche chez Tomás. Elle plante son cercueil sur la trajectoire des rats : leurs intentions se recalculent à l'écran. Tomás pousse le premier rat de deux cases contre le cercueil : **Accord, Mise en bière**, un son de cloche, le nom tombe en tampon sur l'écran, le rat perd son intention. L'Ombre de Mariela attend qu'ils aient agi, puis pose une Clause pénale sur l'Huissier. Inès frappe le second rat **de dos** : critique, il s'effondre en confettis de papier, un commis de l'Agence vient le ramasser avec un formulaire. La phase a duré 16 secondes. Personne n'a attendu personne. Personne n'a dû se presser : l'interface dit seulement « 2 prêts sur 2 ».

**21 h 26. Le moment.** Au troisième combat, l'Ombre de Mariela tombe en Spectre (une découpe blanche debout, bordée de pointillés « à découper »). Inès, adjacente, la Rappelle (3 Actions), et c'est le Spectre relevé qui donne le coup de grâce au Rentier en chaise à porteurs. Le Momentomètre clignote : un coin de pellicule se plie en haut de l'écran. Inès exporte le Clip. Dans le groupe d'anciens, trois personnes le rejouent dans leur navigateur avant minuit ; l'une d'elles entre à Port-Glas, avec la Porteuse déjà choisie.

**21 h 34. Le vote de la Barque.** « Encore un tour ? » Seule la prime de profondeur est en jeu, jamais le butin déjà gagné. Ils y vont. Ils perdent la prime ; ils rient.

**21 h 45. Le camp.** Retour au quai. Cette semaine, le Chantier oppose l'Agence et le Syndicat sur le Quai Nord ; Inès est du Syndicat (elle veut que Madame revienne), Tomás de l'Agence. Leurs combats de la soirée ont compté chacun pour son camp. *Le Perpétuel*, la gazette de la Ligue, parie à 62 % que le Syndicat perdra.

**21 h 50. Les Halles et la Loge.** Inès vend deux plaques de sel au prix de référence affiché, achète un plan de fabrication, puis monte dans sa Loge, une chambre de bonne sous les toits de Port-Glas : elle y accroche le trophée de la cave Bréhaut, à côté de son familier, un oison tricentenaire à lunettes qui la suit en boitant.

**21 h 58. Avant de partir.** Elle ajuste une règle de son Testament (« garder le cercueil sur le dos tant que personne n'est menacé ») et la teste contre une rencontre de référence : 81/100. Elle se déconnecte. Son Ombre descend dans les Coulisses et se range debout dans son râtelier.

**3 h 10, heure de Lyon.** À São Paulo, il est 23 h 10. Une cordée de Bogotá lève l'Ombre d'Inès pour la Pension des Tilleuls. Inès dort. Personne ne joue seul.

---

## 5. Game design

> Document source : [01 — game design](01-game-design.md), qui fait foi pour tous les chiffres.

### 5.1 Les cinq piliers

| # | Pilier | Ce qu'il exige | Ce qu'il interdit |
|---|---|---|---|
| P1 | **Personne ne joue seul** | Ombres, Régie, Veillée, Attroupements, bonus par humain, carte de retour | Contenu bloqué par le nombre de joueurs ; multi-compte |
| P2 | **Tout le noyau tactique, zéro temps mort** | Grille, portées, lignes de vue, placement, budget d'actions, sorts choisis à l'avance, temps de réflexion | QTE, réflexes, échec binaire sur un sort principal |
| P3 | **Chaque coup d'éclat se partage et se rejoue** | Clip jouable, Accords nommés, replays par lien | Spectateurs qui influencent un combat |
| P4 | **Le temps et la confiance de l'adulte** | Contrat de temps, charte, préavis, remboursements | Quotidiennes, énergie, FOMO, vente de confort |
| P5 | **Un monde qui se souvient** | Épitaphes, Registre des Accords, Chantiers qui changent la carte | Wipe, fusion, nerf qui efface un investissement |

### 5.2 Les boucles

- **30 secondes : une phase de cordée.** Lire les intentions ennemies, réserver une case, agir, voir l'allié enchaîner, déclencher un Accord, agiter la clochette « Prêt ». Un dilemme de budget (6 Actions, report de 1 au plus) à chaque phase.
- **5 à 10 minutes : la session courte.** Carte de retour, quai, un combat de 2 à 4 min, un choix contextuel, un clip éventuel, les Halles. Une session de 20 minutes rapporte toujours.
- **30 minutes : l'expédition en Barque.** 1 à 3 humains complétés par des Ombres, 3 à 4 combats enchaînés, vote « Encore un tour de Barque ? » où seule la prime de profondeur est en jeu.
- **La semaine** : Chantier disputé entre les deux camps d'Allégeance, Nuit des Testaments, jetons des Glas fêlés, mutateur du boss. Hebdomadaires cumulables 3 semaines, **aucune quotidienne**.
- **Le mois** : Promotion (une cohorte qui démarre ensemble dans le même monde), Bulletin de la Caisse, bilan d'Allégeance.
- **Le long terme** : la chaîne des Sept Glas, une étape par région, jusqu'à la Grande Négociation. **Sans date publique, incluse dans le Contrat.**

### 5.3 Le combat

**La grille.** Isométrique en losange, 10 × 12 pour un combat ordinaire, 14 × 14 pour un boss ; 15 à 25 % d'obstacles ; six types de case (sol, obstacle, cloison de papier qui se déchire, eau, borne, lumière) ; pas de hauteur ; ligne de vue bloquée par les ennemis mais pas par les alliés ; déplacement orthogonal.

**Les ressources.** L'interface parle une langue universelle ; la fiction garde ses mots.

| Interface | Nom dans la fiction | Valeur |
|---|---|---|
| **Vie** | — | 100 au niveau 1, ~240 au niveau 60 : **pas d'inflation**, des dégâts à deux chiffres |
| **Actions** | Souffle | 6 par tour, report maximal de 1 |
| **Mouvement** | Pas | 3 ou 4 selon la classe ; quitter le contact d'un ennemi coûte 1 de plus (Emprise) |
| **Temps** | La bougie | 30 s par phase, réserve personnelle de 90 s **rechargée de 20 s à chaque phase** |

**Le tour.** Pas d'initiative individuelle. Une **phase de cordée** où tous les alliés agissent dans l'ordre qu'ils veulent (chaque action se résout tout de suite et se voit chez tous), puis une **phase adverse** où les ennemis exécutent les intentions qu'ils avaient annoncées, dans l'ordre numéroté affiché.

**Ce qui empêche la course.** Réservation fantôme de case et de cible ; annulation de sa dernière action tant qu'aucun allié n'a agi après (2 par tour, avec une graine de dégâts fixe : annuler ne relance pas les dés) ; des Accords qui récompensent l'enchaînement, jamais la vitesse ; 12 pings sans langue ; un **tampon d'équité de 300 ms** côté serveur, pour qu'un joueur à 250 ms de latence ne perde pas les courses aux cases ; l'interface n'affiche jamais qui n'a pas encore validé.

**Le temps de réflexion, rendu au groupe.** En solo, aucun minuteur. En groupe, la bougie de 30 s et la réserve qui se recharge suffisent à réfléchir 45 s par phase pendant tout un boss. Une cordée peut voter à l'unanimité le mode **sans minuteur**. L'option d'accessibilité **temps étendu** porte la bougie à 60 s. Si un joueur dépasse tout, son Testament joue la phase à sa place, **sans aucune perte de butin** ; une déconnexion n'est jamais une défaite.

**Le hasard est en entrée.** Dégâts en plage de ±15 %, affichée avec la probabilité de mise hors combat ; aucun échec binaire ; les **critiques dépendent du placement** (dos ×1,5 et Garde ignorée, flanc ×1,2). La prévisualisation est exacte, sauf pour les Accords cachés, jamais annoncés avant leur découverte.

**Les ennemis télégraphiés.** Au plus 3 effets par monstre ; l'intention du tour suivant est affichée sur une pancarte ; elle se recalcule de façon déterministe quand on pousse l'ennemi ; « casser » une intention est un geste tactique central.

**Les Accords.** Deux personnages différents qui agissent l'un après l'autre sur une même cible pendant la même phase déclenchent un Accord si leurs étiquettes forment une paire du Registre ([Pose], [Poussée], [Attire], [Marque], [Entaille], [Différé], [Contrat], [Onde], [Échange], [Soin]). **Pleine puissance entre deux humains, demi-puissance avec une Ombre.** Dix Accords publics au lancement (Mise en bière, Chœur, Scellé, Faire-part, Cortège, Veillée funèbre, Double emploi, Bons procédés, Glas, Conserve forcée) et quatre **Accords cachés** à l'accès anticipé, résolus par le serveur seul, que le premier groupe qui les déclenche **nomme** (gabarit grammatical par langue, liste fermée de mots) et grave au Registre des Accords.

**Clauses, Spectre, défaite.** Les Clauses sont des réactions posées à l'avance (interposition, contre, garde de dos) : aucun réflexe. Un personnage à zéro de Vie devient **Spectre** pendant 2 tours : il joue des Murmures, on peut le relever. La défaite renvoie à la dernière Veillée sans perte d'XP ni d'objet ; les réparations sont gratuites sous le niveau 15 et pendant la première semaine d'un boss.

**Durées cibles** : combat ordinaire 2 à 4 min ; boss 10 à 15 min (le **burst passe** : un groupe optimisé peut sauter une phase et gagne le titre « Expédié ») ; donjon complet 35 min au plus ; Barque ~25 min.

### 5.4 Les Ombres, le Testament et la Régie

| Règle | Valeur | Pourquoi |
|---|---|---|
| Plafond | 2 compagnons avec 1 humain ; 1 avec 2 ou 3 humains ; 0 avec 4 | Le groupe humain reste la forme normale |
| Efficacité | 80 % sur les dégâts et boucliers ; soins à 50 % | Un compagnon aide, il ne porte pas |
| Butin | Aucune ligne de butin pour un compagnon | Le solo accompagné ne rapporte pas plus que le solo |
| Bonus par humain | +35 % de butin et d'XP pour toute la cordée par humain supplémentaire | Le groupe humain est 2,5 à 3 fois plus rentable à l'heure |
| Accords | Demi-puissance avec un compagnon | La coordination en direct reste un avantage humain |
| Prestige | Glas fêlés et classements dès **2 humains** ; classement **Régie** distinct | Le prestige humain reste le plus visible, sans recréer le « cherche 2 » |
| Mise à niveau | L'Ombre est ramenée au niveau du recruteur par la règle générale de budget | On cherche le meilleur Testament, pas « la plus forte » |

**Le Testament** est une liste ordonnée de 6 à 12 règles dans une grammaire fermée, **sans aucun LLM** : la même IA à gambits joue les Ombres, les ennemis, le simulateur d'équilibrage et les bots de test. Chaque classe propose 3 Testaments-types ; un Testament est validé par 200 combats simulés, puis noté sur 1 000.

**Ce que gagne le propriétaire** : des **Mérites** (monnaie liée, 300 par 7 jours glissants au plus), de la **Renommée posthume** (liserés argent, or, puis animé, **uniquement gagnables**), des remerciements (un geste, jamais du texte libre, seuls les clics humains réels comptent) et des invitations, **seulement si un humain les a envoyées**.

**La Régie** : en solo et sans minuteur, on « prend les fils » de 1 ou 2 compagnons (des Ombres d'autres joueurs ou ses propres personnages) et on joue chacun de leurs sorts. Mêmes garde-fous ; un personnage du compte piloté gagne de l'XP à 50 % mais ni butin ni Mérite.

**Densité honnête** : au plus une Ombre visible pour trois humains dans les rues ; le compteur public n'affiche que les présents ; la perception « je joue avec des bots » est mesurée dès le premier spike, et les Ombres ne sont pas l'accroche principale tant qu'elle n'est pas mesurée.

### 5.5 Les classes

Seize sorts par classe, huit actifs, kit complet au niveau 30. Chaque sort affiche un **nom fonctionnel** et son nom diégétique en sous-titre. Chaque classe a une mécanique et une seule, existe au féminin et au masculin, et se reconnaît en silhouette noire à 48 px.

| Classe | Arrivée | Rôle | Mécanique | Fantasme |
|---|---|---|---|---|
| **Porteuse / Porteur** | MVP | Rempart et contrôle | Le **cercueil** porté (Garde) ou planté (obstacle de 60 de Vie, point d'appui) | « Je porte ma propre forteresse. » |
| **Pleureuse / Pleureur** | MVP | Soutien de zone | Les **complaintes**, zones grave (affaiblit) et aiguë (soigne) | « Ma voix change le terrain. » |
| **Embaumeuse / Embaumeur** | MVP | Protection et attrition | Les **bocaux** : différer les dégâts, sur un allié (réduits) ou sur un ennemi (amplifiés) | « Je mets la douleur en conserve, et je la rends plus tard. » |
| **Notaire** (EN : *Executor*) | MVP | Contrôle et dégâts conditionnels | Les **contrats** : « si tu fais X, tu paies Y » | « Je fais payer à l'ennemi chacune de ses décisions. » |
| **Plieuse / Plieur** | Accès anticipé | **Dégâts frontaux**, lame de corps à corps | Les **Plis** : chaque coup plie la cible, le coup de grâce consomme les plis | « Je plie l'ennemi en quatre. » |
| **Sonneuse / Sonneur** | Accès anticipé | **Artilleur à distance**, ondes | La **Résonance** accumulée sur les cibles | (la cloche portée à dos, portées jusqu'à 7 cases) |
| Passeur, Médium | 1.0 | Mobilité ; contrôle par l'orientation | L'eau et les flaques ; la table tournante qui expose les dos | — |
| Croque-Notes | Après la 1.0 | Soutien rythmique | Une partition nourrie par les Accords de la cordée | — |

Le Plieur est un « Jaune » repenti, ancien de la guilde clandestine qui fait disparaître les gens en les pliant : un registre de polar, pas de pompes funèbres. Toutes les classes sont gratuites pour les détenteurs du Contrat.

### 5.6 Bestiaire, boss et quêtes

Les **Increvables** sont tout ce qui aurait dû mourir et ne meurt plus : le **Rat-poney** (qui enseigne la poussée), l'**Oie tricentenaire** (la Rancune : double dégâts contre le dernier qui l'a frappée), le **Chat de la dixième vie** (l'esquive déterministe), le **Lierre increvable** (le terrain), le **Pigeon-huissier**, l'**Anguille centenaire**, le **Saunier éternel** ; et des humains armés : Huissiers et Clercs de la Ligue, Héritiers enragés, Rentiers en chaise à porteurs. Chaque famille enseigne une mécanique ; un ennemi vaincu est **rabattu** et s'effondre en confettis de papier.

![Exploration : planche du bestiaire](concept-art/08-planche-bestiaire.png)

*Image d'exploration (IA, conception). Huit silhouettes radicalement différentes, chacune avec son gag muet (l'hameçon porté comme une médaille, le pigeon en chapeau melon) ; la neuvième case est vide : le spécimen est parti tout seul, puisque rien ne meurt. Défaut interdit depuis : le saunier coiffé d'un chapeau conique et sans visage, lu comme un stéréotype ethnique. La revue a aussi jugé ce bestiaire trop « livre jeunesse » : un tiers des créatures de chaque région doit désormais inquiéter, pas seulement amuser.*

**Deux donjons à l'accès anticipé :**
- **La Pension des Tilleuls** (Salines, niveaux 20-25). La **Doyenne Ernestine Pérenne**, 312 ans, onze maris, une chambre avec vue qu'elle refuse de céder. Sa canne est le battant volé du Glas du Port : chacun de ses coups fait sonner la cloche enfouie sous la ville. Trois phases (« Le thé de cinq heures », « La lecture du testament », « Le refus de partir »). La première émotion sombre du jeu : une immortelle qui a peur de partir.
- **Le Pressoir de la Ligue** (Vergers, niveaux 30-35). Le **Grand Pressoir** presse tout ce qui ne meurt pas pour en tirer un élixir de jouvence ; en phase 3, des rentiers ivres d'élixir, qui ne sentent plus rien, se jettent dans la mêlée.

Chaque donjon et chaque boss existent en **10 Échelons** de difficulté (mode défi rejouable), avec des classements à équipement normalisé et à équipement libre, cordée et Régie. Chaque boss porte des **objets nommés** uniques à effet latéral (« La Tasse de la Doyenne »), à table publique et pitié affichée, accessibles en solo à un taux plus faible.

**Quêtes** : chaque quête dit où aller ; aucun combat de groupe dans une quête solo ; aucune conséquence qui modifierait le monde pour un seul joueur. *La Succession Bréhaut* (des héritiers immortels qui se battent depuis 140 ans pour une cave ; quand le serveur a réglé assez de successions, la Veillée Bréhaut ouvre pour tous) ; *Joachim veut voir la mer* (une âme de 211 ans qui ne se souvient plus de la mer, sans chute comique) ; *Rabattre l'Oie de la Comtesse* ; la chaîne du *Glas du Port* (12 quêtes, faisable en solo, variante fêlée à 2 humains).

---

## 6. Univers

> Document source : [02 — univers et direction artistique](02-univers-et-direction-artistique.md), chapitres 1 à 7.

### 6.1 Le mythe

Avant, il y avait l'**Ordinaire** : Madame faisait sa tournée, et chaque départ était annoncé par l'un des **Sept Glas** (du Port, des Vergers, des Rentiers, des Hospices, des Marées, du Silence, du Dernier Mot). Il y a 312 ans, Madame a déposé un **préavis** : un jour de congé par siècle, qu'on cesse de l'appeler « la Faucheuse », la reconnaissance de la pénibilité, et une réponse écrite de l'Employeur. L'Employeur n'a jamais répondu. Madame a décroché les battants des Sept Glas, les a cachés, et s'est assise sur le Piquet.

Depuis, **plus rien ne meurt et plus rien ne pourrit**. Les rats ont grandi jusqu'à la taille de poneys, les oies ont trois cents ans et une rancune à la mesure, les fortunes ont fait trois siècles d'intérêts composés : leurs détenteurs, la **Ligue des Éternels**, ont tout racheté. Il y a 65 ans, le Conseil des Bourgs a créé « à titre provisoire » l'**Agence d'Intérim du Trépas**, pour faire le travail que plus personne ne fait.

### 6.2 Les Entendants : la stature et le prix

Le matin où le Glas du Port tinte pour la première fois depuis 312 ans, presque personne ne l'entend. Le joueur, si. Les **Entendants** sont les seuls à pouvoir toucher un battant sans que leur âme se décolle, donc les seuls à pouvoir rendre leur voix aux Glas. L'Agence les embauche comme « intérimaires » pour les garder sous contrôle : c'est le gag. La vérité est plus lourde : **chaque Glas réparé rend au monde une catégorie de départs**. Quand le Glas des Marées sonnera, les noyés qui attendent depuis trois siècles partiront ; quand celui des Hospices sonnera, les malades aussi, et avec eux des personnages que le joueur aura aimés. Qui accompagner, qui retenir, que deviendront les Ombres quand Madame reprendra le travail : c'est l'arc dramatique du jeu. Les choix ferment des portes dans l'histoire personnelle du joueur, jamais dans le monde partagé.

### 6.3 Chaque règle du monde est une règle de jeu

| Règle du monde | Conséquence en jeu |
|---|---|
| Personne ne meurt | Le KO fait de vous un **Spectre** qui murmure, puis on vous relève |
| Depuis la Grève, les ombres ne suivent plus les corps endormis | Le joueur déconnecté reste dans le monde en **Ombre** |
| Le liseré or est le fil de contrat de l'Agence (et, on le découvrira, le fil de Madame) | Le liseré prouve qu'une silhouette noire est un absent, jamais un PNJ |
| Les Increvables ne meurent pas ; la Consigne qui les garde fuit | On les rabat à la Consigne ; ils reviennent : c'est le respawn, assumé |
| Plus rien ne pourrit | Les matériaux ne périment pas ; on fouille les greniers et les caves |
| Les morts ne font plus d'héritiers | Les successions tournent au massacre du vivant de l'aïeule |
| Les battants des Glas sont cachés | La quête ultime des Sept Glas |

### 6.4 Factions et Allégeance

| Faction | Ce qu'elle veut | Sa contradiction |
|---|---|---|
| **L'Agence d'Intérim du Trépas** | Que le travail soit fait, et que la Grève dure assez pour justifier son budget | Son existence dépend de la Grève qu'elle prétend gérer |
| **Le Syndicat des Fossoyeurs Réunis** | Le retour de Madame : 312 ans de chômage technique | Solidaire de la grève par principe, il en est la première victime |
| **La Ligue des Éternels** | Que rien ne change | Ils s'ennuient à mourir et ne peuvent pas |
| **L'Ordre du Sursis Perpétuel** | Que la Grève soit éternelle | Ils vénèrent l'immortalité et vieillissent terriblement mal |
| **Les Plieurs** (« les Jaunes ») | Faire disparaître les gens pour qui paie, en les pliant | Briseurs de grève détestés, seuls à faire encore le travail de Madame |
| **Madame et le Piquet** | Une réponse de l'Employeur | Elle aime son travail et ne le dit pas |

Au niveau 15, chaque personnage prête **Allégeance** à l'Agence (que l'intérim dure) ou au Syndicat (que Madame revienne). La Ligue reste l'ennemie des deux.

### 6.5 Ton et PEGI 16

Trois registres : **bureau** (satire administrative), **macabre doux** (la mort comme collègue absente, l'immortalité comme maladie chronique), **mélancolie** (les Âmes égarées, l'usure de vivre trop longtemps). Le dosage évolue : 20 % de mélancolie dans les Faubourgs, une satire plus crue dans les Vergers et la Ville-Rente (ivresse, décadence, cruauté des Éternels), 35 à 40 % de mélancolie et d'**horreur douce** aux Hospices et au Clocher.

PEGI 16 **par le ton et par l'image**, jamais par le gore : violence contre des humains armés, thèmes sombres (vieillesse sans fin, cupidité familiale, disparitions forcées par pliage), langage grossier des PNJ (option « langage châtié »), alcool et ivresse, sous-entendus. Le sang est de l'encre, la blessure une déchirure. **Ce qui ne passe jamais** : le suicide (filtre, modération et message de ressources d'aide en trois langues), le mépris des personnes âgées, tout sacré réel ou rite funéraire identifiable, l'iconographie de la fête des morts, la politique du monde réel (on se moque de tous les camps à égalité).

### 6.6 Narration en couches

Le **fil des Glas** (une chaîne par Glas, faisable en solo), les **arcs régionaux** (8 à 15 quêtes avec un choix final), les **Âmes égarées** (micro-récits de 3 à 5 minutes), les **Courses** de l'Agence (gabarits écrits par l'auteur), les **Chantiers** et *Le Perpétuel*, la gazette de la Ligue, et la **mémoire des joueurs** (Accords nommés, Épitaphes, Nuit des Testaments, bilans d'Allégeance). La **Grande Négociation** clôt l'arc : un combat qui se gagne par Arguments plutôt que par dégâts, puis un vote du serveur, un humain une voix, entre des fins écrites à l'avance.

Trois mystères portent le jeu : qui fait tinter le Glas du Port (la Doyenne, résolu à l'accès anticipé) ; qui est l'Employeur (jamais entièrement) ; que deviennent les Ombres quand Madame reprend le travail (la Grande Négociation).

**Tout texte de fiction est écrit et signé par l'auteur humain** : environ 45 000 mots au MVP, à 300 à 500 mots publiables par heure.

---

## 7. Direction artistique

> Document source : [02](02-univers-et-direction-artistique.md) §8 à §10, et [04 — concept art](04-concept-art.md).

### 7.1 Le théâtre de papier et d'ombres, par le code

Le monde est un **diorama isométrique de papier découpé**, en couches d'aplats, éclairé comme une scène de théâtre. Le manifeste tient en neuf règles vérifiables par un linter :

1. **Tout est papier, rien n'est dessiné** : pas de contour noir, pas de dégradé ; le volume vient des couches et de leurs ombres.
2. **Les acteurs sont découpés aux ciseaux, le décor est déchiré à la main** : on sait d'un coup d'œil ce qui bouge.
3. **16 teintes, pas une de plus** (14 couleurs, Noir Ombre et Papier), plus **3 carnations brunes** réservées à la peau (Noisette, Café, Ébène).
4. **L'or appartient aux Ombres.**
5. **Silhouette d'abord** : reconnaissable en noir plein à 48 px, sinon l'acteur n'existe pas.
6. **La vue tactique ne recule jamais devant la beauté** : en combat, le décor se désature, seuls les acteurs et les télégraphes restent saturés.
7. **Rien de provisoire n'est montré.**
8. **Le papier a des dents** : découpes acérées, ombres dures, contrastes forts, lumière nocturne dominante. Le danger de cette DA n'est pas la laideur, c'est le « mignon, lisse, mobile ».
9. **Des visages et des monstres qui ont du caractère** : visages adultes expressifs en découpe, un tiers du bestiaire de chaque région inquiétant, un PEGI 16 visible dans l'image.

**Les personnages sont des marionnettes articulées** : un rig de 17 pièces partagé, tête au 1/4 de la hauteur, mains en mitaine, pieds différents par classe, animation « à-coups » de marionnette à 12 images par seconde avec une animation secondaire continue (respiration, voiles, dentelles au vent).

### 7.2 La convention centrale : Ombres et Spectres

| État | Rendu |
|---|---|
| Humain présent | Couleurs pleines, bords nets |
| **Ombre en combat** | Aplat noir, **liseré or de 2 px**, aucun détail intérieur, sceau de classe doré, mouvements en écho décalés de 120 ms |
| Ombre dans les rues | Projection sur un mur de papier, au plus 1 pour 3 humains |
| **Ombre au repos** | **Debout sur sa tige**, rangée dans un râtelier des Coulisses (jamais suspendue) |
| **Spectre** | Découpe blanche **debout**, bordée d'un pointillé « à découper », avec une icône de ciseaux (jamais couchée) |

![Exploration : les Coulisses des Ombres](concept-art/10-coulisses-des-ombres.png)

*Image d'exploration (IA, conception). Le moment signature du jeu : une Pleureuse lève une Ombre hors de son râtelier ; sur l'écran rétroéclairé, cette Ombre combat déjà aux côtés de personnages en couleur. La convention se comprend sans légende. Obsolète depuis la revue : le voile pointu de la Pleureuse (remplacé par une mantille en dôme et un mouchoir-étendard) et le sceau carmin de l'enveloppe.*

### 7.3 Les classes en silhouette

| Classe | Gabarit dominant | Marqueur à 48 px |
|---|---|---|
| Porteuse | Rectangle diagonal (le cercueil sanglé dépasse de la tête) | Le cercueil en biais |
| Pleureuse | **Dôme évasé et étendard** : mantille lourde en dôme arrondi, grand mouchoir de deuil à bout de bras | Le mouchoir-étendard |
| Embaumeuse | Trapèze large (tablier) avec des bosses de bocaux | Les bocaux |
| Notaire | « I » vertical (chapeau haut) et traîne horizontale (rouleau au sol) | Chapeau et rouleau |
| Plieur | Éventail d'angles vifs (cape pliée en accordéon) | Les plis de la cape |
| Sonneur | Charge haute et carrée sur le dos (la cloche) | La cloche |

![Exploration : line-up des quatre classes du MVP](concept-art/02-lineup-classes.png)

*Image d'exploration (IA, conception). Les quatre gabarits sont radicalement différents et se lisent d'un coup d'œil. Obsolète : le voile pointu du Pleureur, retiré parce qu'il évoquait la capuche des processions de la Semaine sainte et, en Ombre noire, une cagoule haineuse ; les « silhouettes » sous les personnages sont génériques (le vrai test de reconnaissance se fait par le linter, en noir à 48 px).*

![Exploration : fiches de héros Clotilde et Anselme](concept-art/03-fiches-heros-clotilde-anselme.png)

*Image d'exploration (IA, conception). Clotilde Quatre-Planches, Porteuse, et Maître Anselme Sous-Seing, Notaire : face, dos, pose d'action et vue éclatée des pièces de la marionnette avec leurs goupilles. C'est exactement ce qu'un agent devra produire en code. Les proportions sont encore trop réalistes (le rig impose la tête au 1/4).*

### 7.4 Lisibilité en combat

La forme double toujours la couleur : allié humain sur un **disque plein** turquoise, Ombre sur un **disque pointillé** or, ennemi sur un **disque crénelé** carmin, objet neutre sur un **losange** ; case menacée au prochain tour en **hachures à 45°** ; zone alliée en **semis de gouttes** ; intention ennemie sur une **pancarte** avec icône, chiffre et flèche. Vue tactique permanente en option, modes daltoniens, aucun flash au-dessus de 3 Hz. L'interface est une **papeterie d'Agence** (fiches cartonnées, onglets, tampons, cachets de cire, enveloppes à fenêtre), en DOM accessible et tactile.

![Exploration : combat dans les Salines avec interface](concept-art/04-combat-salines-ui.png)

*Image d'exploration (IA, conception). La table de lisibilité fonctionne en image : socles codés par la forme, hachures, gouttes, pancartes d'intention, interface en papeterie sans texte. Défauts critiques relevés et interdits depuis : une croix sur un cercueil et une étoile à six branches (symboles religieux), un Spectre couché comme un contour de scène de crime, une grille en perspective au lieu de l'isométrie.*

### 7.5 Ce que le code sait déjà faire

Trois fichiers SVG ont été écrits directement par un agent, sans image de départ ni décalque, avec les seuls jetons de la palette (14 couleurs relevées par script, aucune autre) : aplats, ombres portées, liseré de tranche, décor déchiré par filtre, grain de papier, lumière de scène, rig nommé avec goupilles, test de silhouette à 48 px.

| La Porteuse (rendu du code) | La grille des Salines (rendu du code) | Le Rat-poney (rendu du code) |
|---|---|---|
| ![SVG Porteuse](concept-art/svg/rendus/01-personnage-porteuse.png) | ![SVG grille](concept-art/svg/rendus/02-grille-combat-salines.png) | ![SVG Rat-poney](concept-art/svg/rendus/03-creature-rat-poney.png) |

*Rendus des SVG sources ([Porteuse](concept-art/svg/01-personnage-porteuse.svg), [grille](concept-art/svg/02-grille-combat-salines.svg), [Rat-poney](concept-art/svg/03-creature-rat-poney.svg)). La grille prouve une vraie isométrie 2:1 et toute la table de lisibilité, avec un Spectre debout. Verdict honnête de la revue : la **grammaire** du style est atteinte, mais le rendu est trop proche du « flat design » générique (têtes rondes, visages absents, animaux mignons) et loin de la densité des images d'exploration. D'où la DA durcie et un spike S2 refait **en moteur, animé** (§7.7).*

### 7.6 Notre papier n'est pas du papercraft généré

Le « diorama de papier découpé » est l'un des styles que les générateurs produisent le plus. Les accusations de « slop » viendront, même fausses. La réponse est dans le style et dans la preuve :

| Le papercraft généré | LENDEMORT (vérifié par le linter) |
|---|---|
| Profondeur douce, flou de champ, lumière dorée diffuse | Isométrie stricte, une seule lumière en haut à gauche, ombres dures |
| Palette libre, dégradés | 16 jetons + 3 carnations, aplats seulement |
| Textures photographiques, froissé 3D | Un seul shader de grain procédural, tranche de carton à 1,5 px |
| Personnages figés, visages lisses | Rig visible, animation à-coups, visages en découpe à crans |
| Aucune trace de fabrication | Timelapse depuis git de chaque asset, registre de provenance, fichier source lisible |

**La première image publique du jeu sera un timelapse** : une marionnette qui naît commit par commit, puis bouge.

### 7.7 Le spike S2, en moteur

Livrables, tous sortis du vrai pipeline : deux marionnettes animées à 60 images par seconde (la Porteuse et le Rat-poney), la scène de combat des Salines, Port-Glas au crépuscule en vidéo, le line-up des classes, et un spike audio. Protocole : **au moins 50 répondants de 28 à 41 ans issus du genre**, recrutés hors de la communauté acquise, plus des panels ES/LatAm, BR et US pour la lecture culturelle ; test à l'aveugle en vidéo face à 2 ou 3 jeux du genre. Critères : ≥ 70 % « premium », **≤ 25 % « enfantin ou mobile »**, ≥ 90 % de reconnaissance des classes, aucune lecture de connotation. Les images d'exploration n'y figurent pas : **le S2 se juge uniquement sur des rendus du code.**

### 7.8 Ce qu'on évite, et pourquoi

- **Fête des morts et appropriation** : ni guirlandes de fanions ajourés, ni crânes décorés, ni fleurs orange rituelles, ni squelette élégant à grand chapeau. Iconographie **européenne** : théâtre d'ombres, théâtres de papier du XIXe siècle, portraits-silhouettes, dentelles, danse macabre sobre au seul Clocher.
- **Connotations relevées par la revue** : aucune capuche pointue ni cagoule, aucun couvre-chef ethnique comme marqueur, aucune croix ni étoile religieuse, aucun contour de corps couché, aucune silhouette « pendue », aucun gabarit d'enfant.
- **Le style du concurrent et les styles « imitation »** : pas de grosse tête au 1/3, pas de mascotte ronde et laineuse en premier ennemi, pas de portails circulaires, pas d'encrage gothique gratté.
- **Les signes expressifs des œuvres ancêtres de la prémisse** (un roman portugais où la Mort cesse de tuer, une fantasy humoristique anglaise, un jeu d'aventure culte sur l'au-delà bureaucratique) : pas de lettres violettes, pas de squelette en petites capitales, pas de billets d'or. La prémisse est **testée** auprès de panels FR, EN et BR ; au-delà de 20 % de rapprochements, on bascule sur l'angle préparé du « Rachat » (la Mort n'est pas en grève : la Ligue l'a rachetée).

### 7.9 Audio : des thèmes humains, une couche adaptative en code

À Port-Glas, la musique vient d'un **orgue de Barbarie** qui joue des cartons perforés : de la musique écrite sur papier. Palette européenne et artisanale, légèrement désaccordée : orgue, harmonium, clarinette basse, basson, contrebasse pizzicato, violon, clavecin, et les **cloches** des Glas. Leitmotifs : Madame (quatre notes descendantes jamais résolues avant la Grande Négociation), l'Agence, la Ligue (un menuet maniéré), les Ombres (trois notes en écho, la troisième en retard), les Glas (chaque Glas trouvé ajoute sa note au thème principal).

**Qui fait quoi, exactement** : les **thèmes qui restent en mémoire** (thème principal, thèmes de combat et de boss, thème de Madame) sont **commandés dès l'alpha à un compositeur humain crédité**, rémunéré en partage de revenus, livrés en stems. La **couche adaptative** (variations, transitions, ponctuations d'Accord, ambiances) et les ~195 effets sonores sont écrits en code par des agents sous la direction de l'auteur, et synthétisés dans le client. **Aucune voix générée** : les personnages « parlent » par un motif instrumental. Ni Suno ni Udio ; licence streamer publiée ; aucun enregistrement dans un système de détection de droits.

---

## 8. Le monde

### 8.1 Un seul monde, deux hubs

Un **shard logique unique**, découpé en canaux dynamiques par carte (40 à 80 humains visibles), avec un placement pondéré par la langue, les amis et la Confrérie. Aucun nouveau serveur permanent, aucune fusion, jamais. Combats instanciés, visibles sur la carte, **fermés par défaut** ; la cordée les ouvre d'un clic (« Appeler du renfort ») et ils deviennent des **Attroupements** qu'on rejoint au début de la phase suivante.

- **Port-Glas**, la capitale gratuite : le Quai et la Barque, la Veillée (l'outil de groupe est un feu de camp où l'on voit les gens assis), l'Agence et ses Coulisses, le Registre des Accords et le Mur des Épitaphes, les combles et les Loges personnelles, et à la 1.0 la Grande Lucarne.
- **Les Halles du Trépas** : l'hôtel des ventes, les ateliers, le Mont-de-Piété, le Tableau des Offices.

![Exploration : la place de Port-Glas](concept-art/09-hub-port-glas.png)

*Image d'exploration (IA, conception). Le hub doit donner envie de rester : petits groupes en couleur autour du feu, orgue de Barbarie, bac à lambrequins, Mur des noms, et environ une Ombre pour trois vivants. Défauts interdits depuis : une guirlande de dentelle tendue en travers de la rue (risque de confusion avec la fête des morts), des personnages à gabarit d'enfant, un sceau carmin (couleur réservée au danger), des Ombres debout dans la rue au lieu de projections.*

### 8.2 La Maquette du Registre et les régions

La carte du monde est **la Maquette du Registre** : une carte de papier dépliante posée sur le bureau de l'Agence. Les régions fermées sont des volets encore pliés, tamponnés « FERMÉ PAR ARRÊTÉ » ; ouvrir une région, c'est déplier un volet, en direct, pour tout le serveur.

![Exploration : la Maquette du Registre](concept-art/05-carte-maquette-registre.png)

*Image d'exploration (IA, conception). La vallée du Fleuve Lent, du Clocher aux Salines ; les volets pliés sont les régions fermées. Défaut relevé : le clocher a une cloche, alors que le Clocher sans fond doit être vide.*

| Région | Niveaux | Arrivée (interne, jamais datée en public) | Identité | Mécanique de terrain | Boss et Glas |
|---|---|---|---|---|---|
| **Les Faubourgs** (porte gratuite) | 1-15 | MVP, puis accès anticipé | Jardins ouvriers et cabanes où rien n'a été jeté depuis trois siècles | **Encombrement** : meubles à pousser, renverser, briser | Élites de quartier ; chaîne du Glas du Port |
| **Les Salines** | 13-25 | Accès anticipé | Marais salants roses et turquoise de la Ligue, Pension des Tilleuls | **Eau et sel** : cases d'eau, tas de sel qui fondent | La Doyenne ; Glas du Port |
| **Les Vergers de l'automne refusé** | 22-35 | Accès anticipé | Arbres qui refusent de perdre leurs feuilles, fruits qui fermentent sur la branche | **Chute télégraphiée** et flaques de fermentation (« Cuvé ») | Le Grand Pressoir ; Glas des Vergers |
| **La Ville-Rente** | 32-45 | 1.0 | Quartier fermé des Éternels, portraits sans visage, banques inutiles | **Étiquette** : cartons de règles de salon | Baronne Ysolde de Toujours ; Glas des Rentiers |
| **Les Hospices infinis** | 42-55 | 1.0 + 6 à 9 mois | Un hôpital où personne ne guérit ni ne meurt, la région la plus sombre | **Rondes** : chariots et paravents à horaire affiché | La Surveillante Générale ; Glas des Hospices |
| **Le Clocher sans fond** et le Piquet | 52-60 | 1.0 + 12 à 18 mois | Le bureau abandonné de Madame, un clocher qui descend sans fin | **Étages** : l'arène descend à chaque phase | Le Suppléant, puis Madame ; Glas du Silence et du Dernier Mot |

**Les six régions, le niveau 60, les Sept Glas et la Grande Négociation sont inclus dans le Contrat.** L'Allégeance gagnante du trimestre choisit l'ordre des régions 4 et 5. Quatre régions candidates d'extension (la Carillonne, le Greffe Noyé, les Conserves, le Quai des Partances) ne sont **pas promises** ; elles ne viendraient qu'après le Clocher, hors de l'arc.

![Exploration : les Faubourgs](concept-art/06-region-faubourgs.png)

*Image d'exploration (IA, conception). La porte gratuite : falaises de meubles, choux bicentenaires, napperons, draps blancs, une oie à lunettes au balcon. Le ton est juste ; la densité de détail est la plus difficile à atteindre en code (elle passera par des générateurs paramétriques de meubles) ; il manque une vraie grille.*

![Exploration : les Vergers de l'automne refusé](concept-art/07-region-vergers.png)

*Image d'exploration (IA, conception). Le vert contre le cuivre dit « automne refusé » ; une feuille morte recollée à sa branche est le genre de gag muet attendu. Défaut interdit depuis : un personnage à gabarit d'enfant dans une zone d'ivresse.*

### 8.3 Densité et heures creuses

Une carte de contenu active pour 8 joueurs connectés à l'heure creuse ; 10 à 12 cartes par zone à l'accès anticipé ; au moins 10 à 20 humains visibles en hub ; un partenaire humain en moins de 2 minutes ; des événements à horaires tournants pour couvrir les soirées européennes et américaines. Quand la France dort, l'Amérique latine joue : c'est le moment où les Ombres françaises servent.

---

## 9. Progression et endgame

### 9.1 Verticale courte, sans inflation

Niveau maximal 60, atteint en 10 à 12 semaines à 5 h par semaine une fois les six régions ouvertes. **Plafond de l'accès anticipé : niveau 35**, soit environ 30 h de progression payante après la porte gratuite. Les nombres restent à deux chiffres ; un niveau 30 reste utile à côté d'un niveau 60 grâce au niveau synchronisé.

**Équipement** : 8 emplacements, un budget de caractéristiques par emplacement et par niveau publié, des paliers tous les 10 niveaux (une pièce reste viable au palier suivant), le meilleur équipement de base fabriqué par les joueurs, des **objets nommés** sur les boss, une **Gravure** à risque lisible qui ne détruit jamais l'objet, et une pièce visible qui change la coiffe, le dos et les couleurs de la marionnette.

### 9.2 Horizontale, à l'échelle du compte

| Système | Ce qu'il donne | Jamais |
|---|---|---|
| **Maîtrises** | 2 variantes latérales par sort, débloquées en jouant | Une variante strictement meilleure |
| **Nécrologe** | Bestiaire-collection généré depuis les données | Un bonus de dégâts |
| **Épitaphes** | Titres gagnés par des actes ; les premiers gravés au Mur | Une épitaphe achetable |
| **Familiers de papier** | 24 Increvables apprivoisés au lancement (rat-poney nain, oison tricentenaire, chat de la onzième vie…), avec gags muets et effet latéral | Un bonus de combat |
| **Loge personnelle** | Une chambre de bonne décorable sous les toits de Port-Glas, avec meubles fabriqués, trophées et objets nommés exposés | Une modification du monde partagé |
| **Montures** | Le **rat-poney sellé** (la pancarte « INTERDIT DE MONTER » trouve enfin sa chute), puis des variantes gagnées : +30 % de vitesse hors combat | Un effet de combat ; une monture vendue |
| **Rituel d'Association** | Un contrat scellé à l'Agence entre deux personnages : cérémonie, emote, titre commun | Un bonus de puissance |
| **Métiers** | Partagés par le compte ; deux métiers de fabrication au rang de Maître par compte, pour garder l'interdépendance | Un métier lié au personnage |

### 9.3 La quête ultime : les Sept Glas

Chaque Glas est une **relique** à effet horizontal (le Glas du Port prolonge une réservation de case pendant la phase adverse ; le Glas des Vergers rend 1 Action aux auteurs du premier Accord ; le Glas du Dernier Mot permet d'annuler une action même si un allié a agi après). **Socle garanti** par une chaîne de quêtes faisable en solo ; **variante fêlée** sur les boss nommés dès 2 humains (en Régie à taux réduit), à table publique et pitié affichée, jamais sous 1 % sans pitié. Une variante fêlée obtenue avec un membre payé pour ce boss au Tableau des Offices n'est pas créditée. Les premiers porteurs sont gravés au Mur des Épitaphes.

### 9.4 Endgame

| Activité | Qui | Cadence |
|---|---|---|
| Chaîne des Glas (socle) | 1 humain (Ombres ou Régie) | Par région |
| Glas fêlés et classements | Dès 2 humains ; Régie à part | Hebdomadaire, jetons cumulables 3 semaines |
| **Échelons** | 1 à 4 | Permanent, un nouvel Échelon par trimestre |
| Expéditions en Barque | 1 à 4 | Libre, rendements dégressifs sur 7 jours jamais sous 50 % |
| Chantiers et Allégeance | Tout le serveur | Hebdomadaire, bilan mensuel |
| Nuit des Testaments | Les Ombres seules | Hebdomadaire |
| Arène 2v2 « Prud'hommes » | 2 | Saisons, dès l'accès anticipé |
| Guerre des Caveaux | Confréries | Saisonnière, dès EA + 6 mois |
| Saisons (« La Mort reprend du service ») | 1+ | Trimestrielle, dès EA + 3 mois |

**Saison 1** : la Mort reprend du service le temps d'une saison ; le KO est définitif pour les **personnages de saison**, qui commercent dans des Halles séparées avec une monnaie qui ne sort jamais de la saison, puis sont convertis en personnages permanents ; seul le prestige est rapatrié. L'objectif de conception : un vétéran à 10 h par semaine a au moins **3 mois d'objectifs** avant la région suivante.

---

## 10. Économie

> Document source : [01](01-game-design.md) §12.

**Libre mais blindée.** 100 % joueurs pour ce qui compte, une liquidité de base fournie par le Mont-de-Piété (ordres plancher et plafond sur les ressources de base, qui détruit ce qu'il achète), et des garde-fous publiés. L'économie est conçue **contre la demande** de monnaie : l'acheteur de monnaie achète du temps, et le jeu lui en offre légalement (Élan, rattrapage par Mérites, Ombres, Régie, Tableau des Offices).

- **Deux monnaies, pas trois** : les **osselets** (échangeables) et les **Mérites** (liés au compte). **Aucune monnaie premium**, aucun pont argent → osselets.
- **Récolte en Fouilles à choix** : une mini-rencontre de 2 à 3 minutes (filon sûr, gardé ou instable). Rendements dégressifs **sur 7 jours glissants** : 100 % pour les 70 premières Fouilles, puis 75 %, **jamais sous 50 %**. Un joueur qui fait 5 h le samedi ne touche aucun plafond ; l'absence se convertit en Fouilles à rendement double, affichées.
- **Halles** : un seul hôtel des ventes, droit de 3 %, prix de référence (médiane sur 7 jours), bandes de prix sur 72 h avec séquestre, historique de chaque objet de valeur.
- **Robinets et puits** (par heure de jeu active, joueur médian) : droit de Halle 8-12 %, réparations 8-10 % (gratuites sous le niveau 15), fabrication et Gravure 32-36 %, Ombres et Barque 8-10 %, **luxe** 30-34 % (Loge, décoration, familiers, teintures). Cibles : ratio puits/robinets entre 0,90 et 1,00 ; inflation du panier entre 0 et +2 % par mois ; aucune activité au-dessus de 1,5 fois la médiane horaire ; bilan de conservation nocturne (un osselet d'écart déclenche une alerte de duplication).
- **Restrictions d'échange ciblées, jamais collectives** : plafonds sur la porte gratuite et les comptes neufs, levés **par l'ancienneté et la réputation, jamais par un achat** ; jamais de restriction selon la guilde.
- **Anti-bot par le design** : aucune boucle rentable sans décision ; Mérites liés ; « Mains absentes » (une mesure de **compte**, déclenchée seulement par des signaux de bot : butin lié jusqu'à la revue humaine) ; **gel commercial et retrait du monde immédiats et visibles**, bans définitifs en vagues **hebdomadaires**, compteur public, retour à chaque signaleur sous 7 jours. Ni captcha, ni QTE, ni prison anti-bot.
- **Transparence** : le **Bulletin de la Caisse**, rapport économique mensuel public.

---

## 11. Social, conflit et PvP

### 11.1 Les générateurs de lien

| Générateur | Effet visé |
|---|---|
| **Veillée** : on s'assoit au feu, on voit les humains présents, on rejoint en un clic | Un groupe en moins de 2 minutes, sans anonymat |
| **Attroupements** : combats ouverts par « Appeler du renfort » | Entraide spontanée, sans intrusion dans un plan en cours |
| **Permanence** : statut volontaire de disponibilité pour aider | Les vétérans servent les novices |
| **Parrains d'intérim** | Onboarding humain |
| **Ombres et carte de retour** | Le lien naît même sans être connecté en même temps |
| **Confréries** (5 à 60 membres, une Loge commune, une bibliothèque de Testaments) | Rétention du mois 3 et au-delà |
| **Bandes** (2 à 5 amis, coffre partagé), **gratuites pour tous** | Les liens forts entre amis réels |
| **Promotions mensuelles** parrainées par un créateur | Le « départ à égalité » sans fragmenter le monde |
| **Mémoire du serveur** : Registre des Accords, Mur des Épitaphes | On peut entrer dans l'histoire |

**Un humain = un client**, écrit dans la charte. Le besoin réel derrière le multi-compte est satisfait dans le jeu, gratuitement, par la Régie. Le conseil d'un vétéran devient : « Prends deux compagnons, puis va à la Veillée : à quatre, c'est deux fois plus rentable. »

### 11.2 L'Allégeance et les Chantiers

Au niveau 15, on choisit l'**Agence** ou le **Syndicat** (changeable une fois par saison). Chaque semaine, un **Chantier de la Grève** oppose les deux camps sur un même quartier : l'Agence veut y installer un bureau, le Syndicat un piquet de solidarité. Les contributions viennent des activités normales (combats, Courses, Fouilles), **normalisées par humain actif de chaque camp** pour que le petit camp ne soit pas écrasé. *Le Perpétuel*, la gazette de la Ligue, publie son pronostic (calculé par simulation, rédigé par l'auteur) ; quand les joueurs le déjouent, un tampon **DÉMENTI** s'abat sur la carte. Le quartier prend pour le mois les couleurs, les affiches, un marchand et une Veillée décorée du camp gagnant ; le camp perdant garde tous ses services. **Visible, durable, jamais punitif.** Les victoires d'un trimestre choisissent l'ordre des régions 4 et 5.

La politique reste **collective et bornée** : personne n'est élu, personne n'a de pouvoir individuel ; la Grande Négociation se décide à un humain, une voix.

### 11.3 PvP

| Forme | Arrivée | Règles |
|---|---|---|
| **Nuit des Testaments** | Accès anticipé, hebdomadaire | Tournoi asynchrone d'Ombres résolu la nuit, équipement normalisé, replays par lien au matin |
| **Arène 2v2 « Prud'hommes »** | Accès anticipé | Équipement normalisé, **planification simultanée des deux camps** (Clauses, puis déplacements, puis sorts), 8 à 12 minutes, cote fondée sur la meilleure performance |
| **Duels amicaux** | Accès anticipé | Sur consentement, sans enjeu |
| **Guerre des Caveaux** | EA + 6 mois | Les Confréries attaquent les cryptes gardées par les Ombres des autres ; rang et gloire seulement, jamais de pillage |
| **Arène 4v4** | 1.0 | Files solo et équipe séparées |

**Aucun PvP non consenti dans le monde.** Équilibrage PvP séparé du PvE.

### 11.4 Sécurité sociale et vie privée

Chat ouvert aux adultes avec filtre réglable ; sourdine automatique sur signalements convergents ; ban décidé par un humain avec motif exposé. **Vie privée par défaut** : aucune durée d'absence affichée nulle part ; les Ombres n'affichent que le nom du personnage ; combats fermés par défaut ; Lucarne (1.0) en adhésion volontaire ; Clips anonymes pour les coéquipiers qui n'ont pas consenti. Protocole « Dernier Contrat » pour l'Ombre d'un joueur décédé, sur demande d'un proche.

### 11.5 Onboarding et accessibilité

**Premier combat en moins de 90 secondes**, sans compte ni téléphone, **une notion par combat** : se déplacer et lancer (combat 1), lire les intentions (combat 2), jouer dans la même phase qu'un allié (combat 3), les Ombres sur le quai, le premier Accord avec une Ombre recrutée (combat 4). Au plus 8 notions dans la première heure ; compréhension sans aide mesurée après 10 minutes (cible ≥ 70 %). Le Contrat n'est proposé qu'**une fois**, à la sortie des Faubourgs, sans mur.

**Accessibilité** (une option n'est jamais retirée) : vue tactique de première classe, modes daltoniens, information jamais portée par la couleur seule ; interface DOM lisible par lecteur d'écran et description textuelle des phases ; jeu entier au clavier, à la souris, ou d'une main ; temps étendu ; modes de difficulté Récit, Normal, Tacticien pour le contenu solo ; réduction des animations ; interface tactile d'abord.

---

## 12. Monétisation

> Document source : [03](03-production-business.md) §6.

### 12.1 Le modèle

| Élément | Règle |
|---|---|
| **Porte gratuite** permanente et partagée | Port-Glas et les Faubourgs (1-15), Ombres, Régie, Veillée, Bandes, Halles avec plafond, Clips. Sur Steam : application gratuite. |
| **Contrat** (DLC Steam ou achat direct) | Une fois, par humain, tous personnages. **14,99 € pendant l'accès anticipé** (prix fondateur ; ES ~11,99 €, LatAm ~7,49 $, BR ~R$ 29,90), **19,99 € à la 1.0**. Ouvre **tout l'arc** : 6 régions, niveau 60, Sept Glas, Grande Négociation. |
| **Pass de bande** | Un détenteur emmène jusqu'à 3 amis non acheteurs partout ; s'il se déconnecte, ils finissent leur session dans la zone. |
| **Cosmétiques** | En euros, à partir de EA + 5 mois, jamais dans les 3 semaines d'un lancement de saison ; ≥ 50 % du catalogue gagnable ; aucun hasard, aucune limite de temps, **rien qui ressemble à du prestige**. |
| **Cercle des Mécènes** | 4,99 €/mois, facultatif, purement cosmétique (nom aux crédits, tampon, vote sur le thème des prochains cosmétiques gagnables). Le revenu récurrent qui manquait, sans vendre l'accès. |
| **Extensions** | Seulement après le Clocher, au plus une par an, 14,99 € au plus, uniquement hors de l'arc. |

**Pourquoi ce modèle** : l'achat bas domine les simulations de l'étude ; le prix d'entrée filtre les bots et la fraude ; une zone gratuite convertit quand c'est une vraie tranche du jeu (14 % chez RuneScape) ; 25 % des achats sont motivés par « mes amis y jouent » (le Pass de bande transforme chaque acheteur en recruteur) ; plus le modèle est simple, plus la confiance est forte.

### 12.2 Jamais vendu

Puissance, statistiques, équipement, XP, butin, Ombres, emplacements, classes, confort (téléportation, file prioritaire, stockage), monnaie de jeu, monnaie premium, jeton échangeable, accès anticipé, priorité de file, **prestige** (liserés d'Ombre, titres, variantes fêlées, montures, familiers), levée des plafonds d'échange, hasard payant sous toute forme, données des joueurs, publicité.

### 12.3 La charte publique (signée avant l'accès anticipé)

1. Aucun hasard payant, jamais. 2. Aucune monnaie premium ; tous les prix affichés en devise. 3. Jamais de vente de puissance, d'XP, de butin, d'Ombres, d'emplacements, de confort ou d'accès anticipé. 4. Au moins 50 % des cosmétiques gagnables. 5. Pas de minuteur artificiel ni d'offre limitée. 6. **Tout l'arc du jeu inclus dans le Contrat** ; au plus une extension par an, hors arc. 7. Un humain = un client. 8. Jamais de suppression d'un compte payant (sous réserve RGPD). 9. **Plan de fin de vie** : préavis de 12 mois, puis publication des données de personnage, des outils et d'un serveur auto-hébergeable dans les limites de la licence du backend. 10. Patchs publiés avec leurs simulations, préavis de 2 semaines, remboursement des achats rendus caducs. 11. Bulletin de la Caisse mensuel : revenus, coûts, joueurs.

---

## 13. Technique

> Document source : [03](03-production-business.md) §1 à §4.

### 13.1 La stack

| Couche | Choix | Pourquoi |
|---|---|---|
| Langage | TypeScript strict partout | Un seul langage pour les agents |
| Règles | `packages/rules` : TS pur, arithmétique entière, RNG à graine, `apply(state, intent, rng) → (state, events)` | Un moteur pour 7 usages ; oracle de tests, replays, Clips, simulateur, anti-triche |
| Client | PixiJS v8 pour la carte et le combat, **UI en DOM** tactile d'abord | Le jeu est surtout de l'interface : accessible, traduisible, testable |
| Art | DSL TypeScript → SVG → linter → atlas au build, un shader de grain | 0 € d'assets, client léger, preuve de provenance |
| Serveur | Module **SpacetimeDB** en TypeScript, sous condition écrite de licence ; plan B **Colyseus + Postgres** prêt en 4 semaines | Base et serveur en un, reducers rejouables |
| Desktop | Electron + steamworks.js | Même client que le web |
| Mobile | PWA compagnon (EA + 6), puis Capacitor sur tablette (visé à la 1.0) | Même code |
| Hébergement | Hetzner UE : AX102 (prod) + AX42 (calcul) + réplique de bascule chez un autre fournisseur | ~460 €/mois tout compris au central |
| Paiement | Steam + Paddle (Merchant of Record) | TVA, fraude et rétrofacturations gérées |

**Budgets non négociables du client web** : moins de 15 Mo (premier chargement sous 4 Mo), lecteur de Clip sous 1,5 Mo jouable en moins de 5 s sur mobile, premier combat en moins de 90 s, 60 FPS sur un portable à GPU intégré.

### 13.2 Le serveur : un monde, une charge maîtrisée

Les **reducers** ne font que valider une intention, appliquer les règles à une action, gérer les timers, persister et diffuser. Les **décisions des Ombres et des ennemis**, la simulation de fin automatique et le Momentomètre tournent dans des **workers** (budget de 150 ms par décision ; si un worker est en retard, l'Ombre garde son Souffle, le combat n'attend jamais). Les simulations lourdes tournent sur la machine de calcul. **Test de charge au profil réaliste** : 500 combats concurrents dont des Ombres, 2 000 présents, Halles sous contention ; porte : p95 des reducers sous 100 ms. Si la licence le permet, les combats vivent dans une base séparée de l'économie. La phase de cordée, temps réel entre alliés, a son **tampon d'équité de 300 ms**.

### 13.3 Le Clip jouable : le système le moins cher du jeu

Un Clip n'est pas une vidéo : c'est un fichier de données de ~5 Ko (instantané du combat, version épinglée des règles, phase jouable). La vidéo verticale de 20 s est encodée **sur l'appareil du joueur**. Un million de Clips pèsent ~5 Go. Chaque Clip épingle sa version des règles : un Clip de 2028 reste jouable en 2031. Le déterminisme entre moteurs JavaScript est vérifié chaque nuit. **Aucun Clip n'est tiré d'une phase où un Accord caché non découvert pouvait se déclencher** ; le classement est en centile, sans enjeu, parce qu'un solveur hors ligne n'y gagnerait rien.

### 13.4 Anti-triche

Serveur 100 % autoritaire ; graine de combat en engagement-révélation ; Accords cachés jamais livrés au client ; détection la nuit (Sentinelle, Économiste), **gel immédiat et visible**, décision humaine, exposé des motifs, appel relu par l'auteur. Red team obligatoire avant l'alpha (comptes jumeaux, multi-compte par le Pass de bande, bot qui joue avec notre propre IA, mules, client modifié, Clip falsifié, datamining) ; critère : aucune faille qui rapporte plus de 1,5 fois le revenu horaire médian, ≥ 90 % des bots détectés, < 1 % de faux positifs.

---

## 14. Pipeline de production par agents

> Document source : [03](03-production-business.md) §2, §3 ; [02](02-univers-et-direction-artistique.md) §9.

### 14.1 Des rôles, des oracles, un humain qui décide

Une quinzaine de rôles d'agents (Architecte, Règles, Serveur, Client, Artisan du papier, Contenu, Équilibreur, Relecteur, QA, Red team, Localisation, SRE, Conformité, Sentinelle, Économiste, Analyste, Trieur, **Vérificateur de cohérence**), chacun avec un périmètre, un interdit et un **oracle** : tests unitaires et de propriétés, replays dorés, déterminisme inter-moteurs, linter d'art, budgets de performance, i18n, lexique interdit (aucun terme d'un autre jeu dans le dépôt), licences. **Revue humaine obligatoire** sur l'argent, l'économie, l'authentification, les plafonds d'Ombres, l'anti-bot, les sanctions, les données personnelles, les textes juridiques et le « feel » d'un combat. 3 agents en parallèle, chacun dans son worktree.

**Une seule source de vérité** : les valeurs de jeu vivent dans `packages/content` ; les tableaux chiffrés des documents en sont générés ; le Vérificateur de cohérence compare les documents aux données à chaque modification.

### 14.2 Le pipeline d'art

Fiche d'asset (JSON) → composition dans le DSL `@lendemort/papier` à partir d'un kit de ~120 primitives → rendu SVG → **linter** (palette, épaisseurs, bords, silhouette à 48 px, contraste, daltonisme, symboles et gabarits interdits) → planche de contrôle dans une vraie scène → critique par un agent en lecture d'image → **revue humaine par lots** → atlas → registre de provenance et image de référence. Inventaire du MVP complet : ~1 880 assets et ~140 animations (données de rig). **Le débit et le temps de revue sont mesurés pendant le spike S2**, pas supposés.

### 14.3 Capacité et temps humain

| | Sessions d'agent | Durée à 3 agents |
|---|---|---|
| Spikes | 250-450 | ~12 semaines |
| **MVP d'alpha, une boucle** (détaillé système par système au 03 §3.6) | **2 200-3 090** (pire cas ×2 : ~6 000) | 21 à 30 semaines |
| Contenu de l'accès anticipé | 2 500-3 500 | 24 à 33 semaines |

**Le vrai goulot est le temps de revue humaine.** Le tableau du temps humain est **sommé et plafonné à 45 h par semaine** :

| Poste (h/semaine) | Spikes | Prototype + alpha | Contenu EA + bêta | Accès anticipé |
|---|---:|---:|---:|---:|
| Revue de code et specs | 12 | 14 | 12 | 8 |
| Direction | 6 | 4 | 4 | 3 |
| Écriture du texte de jeu | 4 | 6 | 7 | 4 |
| Revue d'art et d'audio | 4 | 4 | 4 | 2 |
| Playtests | 6 | 4 | 3 | 1 |
| Communication | 3 | 5 | 6 | 5 |
| Live-ops, support, modération | — | 1 | 2 | 9 |
| Admin et coordination | 3 | 2 | 3 | 2 |
| Contenu suivant | — | — | — | 5 |
| Marge | 3 | 3 | 3 | 3 |
| **Total** | **41** | **43** | **44** | **42** |

Plus de 45 h trois semaines de suite est une **alerte de porte** : on coupe du périmètre, jamais du sommeil.

---

## 15. Roadmap et portes de décision

> Document source : [03](03-production-business.md) §5. **Une seule roadmap**, identique dans tous les documents. Les dates après l'accès anticipé sont internes ; aucune n'est publiée au-delà de la mise à jour suivante.

| Phase | Fenêtre | Contenu | Porte |
|---|---|---|---|
| **0. Fondations et spikes** | 7 déc. 2026 → 26 fév. 2027 | S0 Anthropic ; S1 (4 bras + latence) ; S2 en moteur ; S3 Clip + fake door + test d'acquisition ; test du nom | **S0** (31 janv.), **G0** |
| **1. Prototype** | Mars → mai 2027 | Faubourgs, 2 classes, cordée en ligne à 4, Ombres et Régie v1, Clip v1 | **G1** |
| **2. Alpha : une boucle** | Juin → nov. 2027 | Faubourgs complets, 4 classes, cordée, Ombres, Régie, Veillée, Halles minimales, FR seul | **G2** |
| **3. Contenu EA et bêta** | Déc. 2027 → août 2028 | Salines, Vergers, 2 donjons, Échelons, Sonneur, Plieur, familiers, Loge, montures, Allégeance, Arène 2v2, Accords cachés, Barque, Mont-de-Piété, EN et ES, paiements, anti-bot ; Steam Playtest dès mars 2028 ; Next Fest de juin 2028 | **G3** |
| **4. Accès anticipé** | **Septembre 2028** | Vagues gratuites tirées au sort, Contrat à 14,99 € | **G4** (EA + 1 mois) |
| **5. Vie de l'EA** | Sept. 2028 → août 2029 | Saison 1 (EA+3), boutique et Mécènes (EA+5), PT-BR, Guerre des Caveaux et compagnon mobile (EA+6), Saison 2 et troisième donjon (EA+9) | Trimestrielle |
| **6. 1.0** | Sept. 2029 (cible) | Ville-Rente, Passeur, Médium, Lucarne et Pronostics, Arène 4v4, tablette, Contrat à 19,99 € | **G5** |
| **7. Après la 1.0** | Interne | Hospices (+6 à 9 mois), Clocher et Piquet (+12 à 18 mois), puis extensions hors arc | Semestrielle |

**Les portes qui décident de tout** :

| Porte | Critères clés | Si échec |
|---|---|---|
| **S0** | Réponse écrite d'Anthropic, ou budget API accepté par l'utilisateur | Arrêt ou prototype non commercial |
| **S1** | Phase de cordée préférée au séquentiel par ≥ 65 % ; stress ≤ 2,5/5 (≤ 3 pour le quartile lent) ; « jouer avec des bots » ≤ 20 % ; Régie agréable ≥ 60 % ; ≥ 24 joueurs | Initiative groupée, Ombres réduites, bougie allongée |
| **S2** | ≥ 70 % « premium », ≤ 25 % « enfantin ou mobile », ≥ 90 % de reconnaissance, aucune connotation ; ≥ 50 répondants | Style durci assumé ou pipeline hybride avec nouvelle divulgation |
| **S3** | ≥ 35 % des ouvertures de Clip jouent ; ≥ 2 000 e-mails ; coût par compte mesuré ; prémisse non rattachée à une œuvre (≤ 20 %) | Refonte du Clip, angle du « Rachat », ou arrêt |
| **G2** | J7 ≥ 40 %, J30 ≥ 25 % ; donjons à ≥ 2 humains ≥ 40 % (éliminatoire) ; heures avant épuisement projetées ≥ 120 h ; 10 000 wishlists | Itération, report |
| **G3** | 20 000 préinscrits, 50 000 wishlists (30 000 minimum), charge 10× le pic tenue, temps humain ≤ 45 h | Report de l'EA |
| **G4** | J30 payants ≥ 25 %, avis Steam ≥ 80 %, conversion ≥ 8 %, remboursements ≤ 5 % | Gel des nouveautés |
| **G5** | ≥ 2 000 payants actifs, plancher ≥ 2 600 comptes/mois, 6 mois de trésorerie | Cadence ralentie, règle d'arrêt |

---

## 16. Lancement et audience

> Document source : [03](03-production-business.md) §9.

### 16.1 Calendrier

| Période | Action | Cible |
|---|---|---|
| Déc. 2026 → fév. 2027 | Page « Comment ce jeu est fait » (avec les images d'exploration divulguées), puis fake door FR/EN/ES, Discord, 10 Clips, premier devlog ouvert par un timelapse, test d'acquisition payante de 500 à 1 000 € | ≥ 2 000 e-mails, ≥ 1 000 Discord |
| Toutes les 2 semaines | Devlog vidéo, auteur visible, voix humaine | Rétention ≥ 40 % |
| Juin 2027 | Page Steam « Coming Soon » en FR et EN, langues réelles annoncées | 10 000 wishlists en novembre 2027 |
| Après G2 | **Le Faire-part** : un Clip jouable officiel tous les 10 jours, sans compte | ≥ 3 000 joueurs par numéro |
| Mars → août 2028 | Steam Playtest par vagues de 48 h, invitations d'amis | 50 000 wishlists, 20 000 préinscrits |
| Juin 2028 | Next Fest | Bonus |
| Septembre 2028 | Accès anticipé par vagues gratuites | 2 000 à 4 000 simultanés |
| Chaque mois ensuite | Une Promotion parrainée par un micro-créateur | ≥ 2 600 comptes par mois |

### 16.2 Le fake door

Trois variantes à trafic égal, en FR, EN et ES : **A** l'accroche humaine (« Ici, personne ne joue seul », une cordée de quatre humains, les Ombres en second plan), **B** l'accroche Ombres, **C** l'accroche de genre. Questions après l'inscription : intention d'achat, sensibilité au prix, intérêt pour les Mécènes, « À quoi ce jeu vous fait-il penser ? », « Ce style vous paraît-il enfantin ou "jeu mobile" ? », et une question sur l'IA posée **avec la divulgation exacte**. Le test d'acquisition payante mesure un **coût par compte réel** : au-dessus de ~0,75 €, la publicité n'est pas un levier, et le modèle repose entièrement sur la viralité.

### 16.3 Canaux et créateurs

Discord (canal primaire, salons par langue), le Clip jouable et le Faire-part (le moteur viral), YouTube (devlogs, timelapses), X (build in public), TikTok et Shorts (les exports verticaux tels quels), Twitch (créateurs, Drops cosmétiques), Steam (Playtest, Next Fest). **Programme « Parrains créateurs »** : liberté de critique écrite noir sur blanc, 15 à 25 % du net des Contrats recrutés pendant 12 mois (inclus dans les projections), une Promotion mensuelle au nom du parrain, des micro-créateurs FR puis ES/LatAm et EN dès l'accès anticipé, puis PT-BR. **Jamais** : demander une comparaison avec un jeu existant, relayer un contenu qui présente LENDEMORT comme un « successeur ».

### 16.4 International

| Ordre | Marché | Quand |
|---|---|---|
| 1 | France, Belgique, Suisse romande, Québec, Maghreb et Afrique francophone | Fake door ; alpha en FR seul |
| 2 | Anglophones (38 % des avis Steam du MMO tactique installé n°2) | **Accès anticipé** |
| 3 | Amérique latine hispanophone et Espagne | **Accès anticipé** |
| 4 | Brésil (21 % des avis Steam du même jeu) | EA + 6 mois |
| 5 | Asie | Pas avant 2030 |

Traductions assistées puis **transcréées intégralement par des natifs crédités**, avec fiches de transcréation pour chaque nom et chaque blague ; au moins 30 % des gags sont muets.

---

## 17. Communication sur l'IA

> Document source : [03](03-production-business.md) §10 et [02](02-univers-et-direction-artistique.md) §9.6.

### 17.1 Les règles

1. **Le jeu d'abord**, l'auteur ensuite, la méthode en troisième. Jamais « fait par l'IA », jamais « 100 % IA », jamais « vibe coded ».
2. **Zéro texte, voix ou image générés face au joueur** ; devlogs, notes de patch et réponses sont écrits par l'auteur.
3. **Ne jamais se taire** : la dissimulation coûte plus cher que l'usage.
4. **Tout dire, y compris ce qui dérange** : les images d'exploration et la part de la musique écrite par agents.
5. **Prouver plutôt qu'affirmer** : linter public, registre de provenance, timelapses depuis git, page « Comment ce jeu est fait » générée depuis le dépôt.

### 17.2 La divulgation, mot pour mot

> « Lendemort est conçu, écrit et dirigé par un auteur humain. Son code est écrit avec des agents d'IA, puis relu, testé et signé par l'auteur. Aucune image du jeu ni de sa promotion ne sort d'un générateur d'images : tout ce que vous voyez est tracé par du code, et chaque visuel a son historique public. Pendant la conception, nous avons exploré l'ambiance avec 12 images générées par IA ; elles ne sont pas dans le jeu, n'ont servi de modèle à aucun asset, et nous les montrons sur cette page. Musique : les thèmes principaux sont composés par [nom], compositeur crédité ; la couche adaptative (variations, transitions, effets) est composée par du code écrit avec des agents d'IA, sous la direction de l'auteur. Aucune voix n'est générée. Tout ce que vous lisez en français est écrit par l'auteur ; les traductions sont préparées avec assistance, puis réécrites intégralement par des traducteurs natifs crédités. »

### 17.3 Ce que l'IA fait, ce qu'elle ne fait pas

| L'IA fait (en coulisses) | L'IA ne fait jamais |
|---|---|
| Écrire du code relu et testé, y compris le code qui dessine | Produire une image du jeu ou de sa promotion |
| A généré 12 images d'exploration pendant la conception (montrées) | Servir de modèle ou de source à un asset |
| Écrire la couche adaptative de la musique et les effets sonores | Composer les thèmes principaux ; générer une voix |
| Préparer les brouillons de traduction | Publier une traduction non réécrite par un natif |
| Simuler des millions de combats | Décider d'un patch |
| Repérer les bots et geler par précaution | Bannir définitivement quelqu'un |
| Trier les tickets | Répondre à un joueur, écrire un dialogue |

**Aucun LLM dans le jeu** : les Ombres, les ennemis et le repli AFK sont des gambits déterministes. **Gestion de crise** : si un fil viral accuse le jeu d'image IA, la réponse humaine (sous 12 h) est un lien vers le fichier source de l'asset, son historique et son timelapse, et vers la page qui montre déjà les images d'exploration. La preuve est un lien, pas un argument.

---

## 18. Juridique

> Document source : [03](03-production-business.md) §3.7 et §11.

- **Contrat Anthropic (bloquant n°1)** : les conditions grand public d'Anthropic dans l'EEE contiennent une clause d'usage non commercial, et la cession des sorties y est conditionnée. Porte **S0** au 31 janvier 2027 : confirmation écrite pour Claude Code sous Max/Ultra, ou bascule sous Commercial Terms (budget (b), ~55 k€ avant lancement), arbitrée par l'utilisateur.
- **Propriété intellectuelle** : les mécaniques sont libres ; le vrai risque en France est le **parasitisme** et la publicité comparative. Aucune mention d'un éditeur ou d'un jeu existant dans la communication, les tags ou la fiche Steam ; lexique interdit vérifié en CI ; nom testé dans 4 langues et déposé (INPI, EUIPO, puis Brésil, Espagne, États-Unis) avant toute annonce ; trois noms de rechange (Morte-Saison, Sept Glas, Port-Glas).
- **Montage Steam** : application gratuite + DLC « Contrat », à faire valider par Valve avant juin 2027 ; remboursements alignés sur la règle Steam des DLC.
- **RGPD** : licence accordée par le joueur pour que son personnage agisse en Ombre (révocable) ; anonymat par défaut dans les Clips ; Lucarne sur adhésion ; télémétrie anti-bot en intérêt légitime, conservée 90 jours ; décision automatisée limitée aux mesures conservatoires ; « jamais de suppression d'un compte payant » réconcilié avec la limitation de conservation.
- **DSA** : notification et action, exposé des motifs pour chaque sanction, points de contact ; exemptions des micro et petites entreprises.
- **PEGI et mineurs** : âge minimum de 16 ans dans les CGU ; questionnaire de contenu Steam ; classification IARC au portage mobile ; Pronostics (1.0) à valider face au risque de classification « jeu d'argent simulé », avec un repli sans monnaie ; loi brésilienne 15.211 (aucune loot box, réglages protecteurs).
- **Fin de vie** : promesse formulée dans les limites de la licence du backend, question posée à Clockwork Labs, adaptateur Colyseus maintenu.
- **Six questions propres à l'avocat**, dont la suffisance de la divulgation (images d'exploration, couche musicale) et la tenue de la promesse de fin de vie.

---

## 19. KPIs et garde-fous

> Document source : [03](03-production-business.md) §13 et [01](01-game-design.md) §19.

| Domaine | KPI | Cible | Alerte |
|---|---|---|---|
| Acquisition | **Comptes créés par mois** | ≥ 2 600 | < 1 800 deux mois de suite |
| Acquisition | Ouvertures de Clip qui jouent le tour | ≥ 35 % | < 25 % |
| Business | **Payants actifs** | ≥ 2 000 à EA+12, ≥ 3 300 à EA+36 | < 800 à EA+12 : règle d'arrêt |
| Business | Conversion porte gratuite → Contrat (30 jours) | ≥ 10 % | < 7 % |
| Business | Mécènes / payants actifs | ≥ 5 % | < 2 % |
| Rétention | J1 / J7 / J30 / J90 (cohorte payante) | 65 / 45 / 25-30 / 15 % | J30 < 20 % |
| Rétention | Moyenne des simultanés mois 2 / mois 1 | ≥ 60 % | < 45 % |
| Social | **Donjons joués à ≥ 2 humains** | ≥ 40 % (éliminatoire) | < 40 % deux semaines : plafond de compagnons réduit |
| Social | « Impression de jouer avec des bots » | ≤ 20 % | > 30 % |
| Combat | Stress (tous / quartile lent) | ≤ 2,5 / ≤ 3 sur 5 | > 3 / > 3,5 |
| Combat | Inactivité en phase de cordée | ≤ 20 % | > 25 % |
| Économie | Ratio puits / robinets | 0,90-1,00 | Hors bornes 7 jours |
| Économie | Écart du bilan de conservation | 0 | ≥ 1 osselet |
| Confiance | Avis Steam (toute la population) | ≥ 85 % | < 75 % : gel des nouveautés |
| Technique | p95 des reducers | < 100 ms | > 150 ms |
| Technique | Bots détectés / faux positifs | ≥ 90 % / < 1 % | Faux positifs > 2 % |
| Humain | **Temps total de l'auteur** | ≤ 45 h/semaine | > 45 h trois semaines : coupe de périmètre |
| Cohérence | Divergences entre documents et données | 0 | ≥ 1 depuis 7 jours |

---

## 20. Risques

> Registre complet : [03](03-production-business.md) §14 (33 risques, score probabilité × impact avant parade).

| # | Risque | Score | Parade | Signal |
|---|---|---:|---|---|
| R4 | **Usage commercial sous les conditions grand public d'Anthropic**, et coût de la bascule (~55 k€) | 20 | Porte bloquante S0, deux budgets, arbitrage de l'utilisateur | Pas de réponse au 31 janvier 2027 |
| R6 | **Épuisement du dev, facteur bus = 1, trésorerie personnelle** (~68 k€ avec salaire avant lancement ; le central ne paie pas de salaire) | 20 | Tableau du temps humain plafonné, SLA en heures ouvrées, plan d'absence, financements CNC, soutien sans promesse | > 45 h trois semaines |
| R17 | **Découverte d'une divulgation incomplète** (images, musique, traductions) | 20 | Une seule version des faits, publiée avant toute communication | Écart entre un document public et la réalité |
| R3 | **Plancher d'acquisition trop bas** | 16 | Clip, Faire-part, Promotions, créateurs ES et EN, marché anglophone dès l'EA | < 1 800 comptes/mois |
| R5 | **Plafond esthétique du papier en code**, lecture « mobile, enfantin » | 16 | S2 en moteur et animé, DA durcie, repli hybride | < 70 % « premium », > 25 % « enfantin » |
| R10 | **Bots et RMT** | 16 | Rendements bornés, Mérites liés, gels immédiats, Contrat comme filtre | Activité > 1,5× la médiane |
| R1 | **La phase de cordée n'est pas un plaisir** | 15 | S1 à quatre bras, réservations, tampon, repli « initiative groupée » | Préférence < 65 % |
| R2 | **Les Ombres et la Régie vident les groupes humains** | 15 | Efficacité 80 %, aucun butin, +35 % par humain, garde-fou automatique à 40 % | < 40 % de donjons à ≥ 2 humains |
| R29 | **Lecture culturelle ou haineuse d'une silhouette** | 15 | Pleureuse redessinée, Ombres debout, carnations brunes, linter, panels | Retour d'un panel |
| R28 | **« Faux social »** | 12 | Compteur des présents, remerciements humains réels, Ombres hors de l'accroche | > 30 % |
| R30 | **Contenu de l'accès anticipé trop mince** | 12 | Contenu doublé, prix fondateur, mesure à G2 | < 120 h projetées |
| R32 | **Prémisse perçue comme « déjà vue »** | 9 | Test au fake door, angle du « Rachat » prêt | > 20 % de citations |

**Top 6 à traiter avant la phase 1** : R4, R17, R6, R3, R1 et R2 (spike S1), R29 (spike S2).

---

## 21. Écarts au cadrage et décisions à prendre

### 21.1 Ce que la proposition ne respecte pas à la lettre

Le cadrage dit : « aucune ressource hors abonnement Claude ; tout est codé et généré par des agents IA ». La proposition le respecte **pour la création** (code, art, partitions adaptatives, données), pas entièrement **pour l'exploitation et la conformité**. Aucun écart n'est engagé sans l'accord de l'utilisateur.

| Écart | Montant | Obligatoire ? | Alternative tout-agent et son risque |
|---|---|---|---|
| API sous Commercial Terms si Anthropic ne confirme pas | ~2 000-4 000 €/mois en production, ~55 k€ avant lancement | Oui, sans confirmation | Produire sans confirmation : chaîne de droits du code fragile |
| Hébergement de production | ~400-460 €/mois après lancement | Oui | — |
| Transcréation native EN, ES, puis PT-BR | 2 000-3 500 € par langue | Fortement recommandé | Traduction par agent seule : humour raté, public « traité en invité » |
| Compositeur humain (thèmes clés) | Partage de revenus (~3 % du net) | Recommandé | Musique entièrement en code, divulguée : rendu « MIDI » sur le pilier de mémoire du genre |
| Avocat, expert-comptable, RC pro, marque | ~6 k€ ponctuels + ~120-240 €/mois | Oui | Documents de l'agent seul : non-conformité DSA, RGPD, CGV |
| Panels rémunérés et test d'acquisition payante | ~1,3-2 k€ une fois | Recommandé | Panels bénévoles : portes de décision biaisées |
| Modérateurs bénévoles, personne de confiance | 0 € | Recommandé | Agents seuls : la décision de sanction doit rester humaine |
| Images d'exploration de la conception | Quelques dollars, déjà dépensés | — | Divulguées |

### 21.2 Budget et besoin de trésorerie

| | Budget (a) : Anthropic confirme | Budget (b) : API |
|---|---|---|
| Avant lancement (21 mois), hors salaire | **~26 k€** | **~80 k€** |
| Avant lancement, avec 2 000 €/mois pour vivre | ~68 k€ | ~122 k€ |
| Coûts fixes après lancement | ~1 300 €/mois | ~2 300-3 100 €/mois |

### 21.3 Les décisions, dans l'ordre

| # | Décision | Quand |
|---|---|---|
| 1 | Envoyer la demande écrite à Anthropic ; accepter ou non le budget (b) | Semaine 1 ; porte S0 au 31 janvier 2027 |
| 2 | Valider les écarts au cadrage (21.1) | G0, fin février 2027 |
| 3 | Valider le nom après le test dans 4 langues (ou un nom de rechange) | Avant la fake door |
| 4 | Publier la page « Comment ce jeu est fait » avec les images d'exploration | Avant la landing |
| 5 | Engager un compositeur en partage de revenus, ou accepter le repli divulgué | Avant G1 |
| 6 | Trancher Contrat seul, Contrat + Mécènes, ou abonnement d'accès, sur les mesures du fake door | G0 |
| 7 | Accepter le scénario central tel qu'il est : un jeu qui vit, qui ne paie pas de salaire, et un pari à ~10 % sur l'ambition | G0 |

---

## Annexe A. Réponses aux critiques

Deux revues critiques ont été menées sur la première version : l'**avocat des joueurs** (lecture par la voix des joueurs) et une **revue de producteur** (faisabilité, business, technique). Toutes les critiques bloquantes et majeures ont été traitées ; les critiques mineures aussi. Les cas où la proposition n'a pas suivi la critique à la lettre sont signalés et justifiés.

### A.1 Avocat des joueurs : verdict et réponse

> **Verdict** : la proposition la plus disciplinée face aux interdits, mais conçue pour ne déplaire à personne, pas pour faire envie.

**Réponse d'ensemble** : la révision ajoute ce qui donne envie (la Régie, la stature des Entendants et un vrai prix dramatique, deux classes de fantasme immédiat, l'Allégeance et le PvP dès l'accès anticipé, les familiers, la Loge et les montures, les objets nommés, les Échelons) et retire ce qui punissait (le temps de réflexion amputé, le phasage caché, l'énergie déguisée, les fuites de vie privée).

| Gravité | Critique | Décision | Où |
|---|---|---|---|
| Bloquant | **La promesse « zéro image IA » ne tient pas** : 12 images générées, trois documents contradictoires | **Option (b) retenue** : divulguer et cloisonner. Les images restent archivées dans le dossier de proposition, jamais copiées dans le dépôt du jeu, **ne servent plus de cible** (le S2 se juge sur des rendus du code seuls ; la planche comparative est abandonnée), et sont **montrées volontairement** sur la page « Comment ce jeu est fait » avant toute communication. 02, 03 et 04 alignés sur une seule version. **Option (a) écartée** : supprimer les fichiers ne supprime pas le fait ; une destruction silencieuse serait exactement le blanchiment que la critique redoute. | 02 §9.6, §13.1 ; 03 §8.1, §10.2 ; 04 §0 |
| Bloquant | **La musique est écrite par un agent mais la divulgation dit le contraire** | Thèmes clés commandés **dès l'alpha** à un compositeur humain crédité ; couche adaptative en code, divulguée mot pour mot ; repli divulgué si aucun compositeur. Tableau public corrigé. | 02 §10 ; 03 §10.2-10.3 |
| Bloquant | **Le temps de réflexion est amputé en groupe** (25 s + 75 s pour tout un boss, Mains absentes qui punissent la lenteur et la déconnexion, nom du plus lent affiché) | Bougie de 30 s, réserve de 90 s **rechargée de 20 s par phase** ; temps étendu à **60 s** ; cordée **sans minuteur** votable à l'unanimité ; Mains absentes devenue une **mesure de compte déclenchée par des signaux de bot seulement** ; aucune perte de butin à la déconnexion ; « 2 prêts sur 3 » sans nom ; critère de stress sur le quartile lent. | 01 §4.2, §4.4, §4.5 ; 02 §8.10 |
| Bloquant | **« Jouer une équipe » reçoit des IA d'autres joueurs**, et l'on ne peut même pas prendre ses propres personnages | **Régie** : en solo, on pilote 1 à 2 compagnons, y compris ses propres personnages, avec les mêmes garde-fous ; classement Régie ; **bras D** dans le spike S1. | 01 §5.8 ; 03 §5.2 |
| Bloquant | **Contenu payant trop mince** pour 19,99 € et pour « tout chambouler » | Les deux réponses demandées : **contenu doublé** (3 zones et niveau 35, 6 classes dont une lame et un artilleur, 2 donjons, 10 Échelons par boss, familiers, Loge, montures, Rituel d'Association, objets nommés, Allégeance, Arène 2v2, Nuit des Testaments hebdomadaire) **et** prix fondateur de **14,99 €** pendant l'accès anticipé, dit comme tel. L'accès anticipé est décalé à septembre 2028 pour le produire. | 01 §8, §9 ; 03 §5.5-5.6, §6.1 |
| Bloquant | **Promesse datée impossible** (« l'arc de l'année 1 ») et risque que la fin de la quête ultime soit payante | Toute mention de « l'année 1 » supprimée ; **les 6 régions, le niveau 60, les Sept Glas et la Grande Négociation sont inclus dans le Contrat** (charte, point 6) ; extensions seulement hors de l'arc, après le Clocher ; une seule roadmap, aucune date publique au-delà de la mise à jour suivante. | 01 §3.4, §8.1, §13.3 ; 02 §1.3 ; 03 §5, §6.4 |
| Bloquant | **La silhouette de la Pleureuse évoque le capirote**, et une cagoule haineuse en Ombre noire | Silhouette refaite : **mantille large en dôme arrondi et mouchoir-étendard**, aucune pointe ; capuche pointue, cagoule et capirote ajoutés à la liste noire du linter et au suffixe des prompts ; test auprès de panels ES/LatAm, BR et US dans le S2. | 01 §6.3 ; 02 §8.3, §8.14, §13.3 |
| Bloquant | **La DA risque « mobile, lisse, enfantin »** et la confusion avec le papercraft IA | S2 jugé **uniquement sur des rendus du code, animés, en moteur**, devant **≥ 50 répondants de 28 à 41 ans**, avec la question « enfantin ou mobile ? » (seuil 25 %) ; règles de durcissement (découpes acérées, ombres dures, contraste ΔL* ≥ 35, lumière nocturne, visages expressifs, un tiers du bestiaire inquiétant) ; fiche « notre papier n'est pas du papercraft généré » ; première image publique = un timelapse. | 02 §8.1, §8.15, §9.9 |
| Majeur | **Les Ombres avouent un monde peuplé de bots** (« 143 présents · 2 310 Ombres ») ; carte de retour façon « tes amis t'ont aidé » | Compteur public des **seuls présents** ; remerciements et invitations comptés **seulement s'ils viennent d'un humain réel** ; question « jouer avec des bots ? » en S1 et G1 ; les Ombres ne sont plus l'accroche principale du fake door tant que ce n'est pas mesuré. | 01 §5.4-5.6 ; 03 §9.2 |
| Majeur | **Aucun PvP ni conflit** à l'accès anticipé | **Allégeance** (Agence contre Syndicat) et Chantiers concurrents à conséquences visibles et non punitives ; **Arène 2v2** et duels à l'EA ; Nuit des Testaments hebdomadaire ; **Guerre des Caveaux** à EA + 6 mois (pas au jour 1, pour tenir le périmètre exigé par la revue de producteur). | 01 §9, §13 |
| Majeur | **Fantasme faible, enjeux nuls**, euphémismes infantilisants, satire trop française | **Les Entendants** : stature héroïque et vrai coût (chaque Glas fait repartir des gens qu'on aime) ; choix qui ferment des portes dans l'histoire personnelle ; mélancolie et horreur douce croissantes ; « tuer » permis aux PNJ, humour cru assumé ; satire portée par des situations universelles. | 01 §2 ; 02 §1.1, §2.1, §2.3 |
| Majeur | **Mur de jargon** (plus de 50 termes) | Interface en termes universels (**Vie, Actions, Mouvement, Butin**), nom fonctionnel de chaque sort ; au plus 8 notions la première heure ; Accords séparés de la phase de cordée dans l'onboarding ; Lucarne, Pronostics, Pistoles et Caveaux repoussés après l'EA ; compréhension mesurée après 10 minutes. | 01 §2, §14 |
| Majeur | **Prestige réservé à 3 humains**, portage payé légalisé | Variante fêlée dès **2 humains** (difficulté majorée) ; classement **Régie** distinct ; une variante obtenue avec un membre payé aux Offices **n'est pas créditée**. | 01 §5.2, §8.5 ; 03 §4.2 |
| Majeur | **Énergie déguisée** (Fouilles sur 24 h, Barque dégressive, Mérites plafonnés) | Dégressivité sur **7 jours glissants**, **jamais sous 50 %**, compensée par l'Élan affiché ; Mérites sur 7 jours glissants. | 01 §5.4, §12.4 |
| Majeur | **Pas d'anglais avant la 1.0** | **Anglais complet à l'accès anticipé** (avec l'espagnol) ; page Steam aux langues réelles. *Écart avec la revue de producteur*, qui proposait le français seul au lancement : la proposition retient le français seul **pour l'alpha** (une boucle à prouver) et le trilinguisme FR/EN/ES **pour l'accès anticipé**, parce qu'un an d'avis « not in English » sur une page Steam ouverte au monde menacerait la porte G4. | 03 §9.5 ; 02 §2.5 |
| Majeur | **Aucune peau foncée** (la plus foncée est grise) | **3 carnations brunes** (Noisette, Café, Ébène), l'Ardoise retirée des carnations, contrôle de contraste face aux Ombres, validation par les panels BR et LatAm. | 02 §8.2 |
| Majeur | **Incohérences chiffrées en série** | Une seule source de vérité (`content`), tableaux générés, **agent vérificateur**. Corrigés : Mérites (300 par 7 jours partout), Nuit des Testaments (**hebdomadaire** partout), pings (**12**), Planter (2 Actions, cercueil de 60 de Vie) et Oie (55 de Vie, Rancune ×2, Cri −1 Pas) repris du 01 dans le 03, Vergers (22-35), note de Testament (200 combats de validation, 1 000 pour la note), « Rabattre » au lieu d'« Abattre » dans le Clip, plus de « Mise en Bière » présentée comme cachée, une seule règle de nommage des Accords, remerciement par un geste, Ombre debout sur sa tige. | 01 ; 02 ; 03 §2.2 |
| Majeur | **Phasage caché** (maison Bréhaut, tas de sel « pour ce joueur ») | Conséquences **collectives** (la Veillée Bréhaut ouvre pour tout le serveur) ou **personnelles et cosmétiques** (trophée de Loge, Fouilles bonifiées pour soi) ; interdit 16 bis dans la charte. | 01 §7.5, §10.5 ; 02 §7.2 |
| Majeur | **Vie privée et consentement à l'envers** | Plus aucune durée d'absence affichée ; Lucarne en **adhésion** ; **combats fermés par défaut** avec « Appeler du renfort ». | 01 §4.11, §11.2, §17 |
| Majeur | **Bans par vagues de 15 à 30 jours** | **Gel commercial et retrait du monde immédiats et visibles**, bans définitifs **hebdomadaires**, compteur public, retour au signaleur sous 7 jours. | 01 §12.8 ; 03 §4.3 |
| Majeur | **Modèle fragile**, jeu de niche qui vit du flux | **Cercle des Mécènes** cosmétique (revenu récurrent sans vendre l'accès), plan de fin de vie maintenu, trajectoire assumée publiquement ; acquisition renforcée (EN et ES dès l'EA, créateurs ES et EN). | 03 §6, §7 |
| Majeur | **Prestige et achat confondus** (liserés vendus, Bandes liées au Pass, plafond levé en payant, boutique au lancement de saison) | Liserés d'Ombre **uniquement gagnables** ; Bandes **gratuites** ; plafonds levés par l'**ancienneté et la réputation** ; boutique à EA + 5, jamais dans les 3 semaines d'une saison. | 01 §5.4, §11.1, §12.7 ; 03 §6 |
| Majeur | **Classes monotones**, aucune classe de dégâts directe, jargon notarial | **Plieur** (lame frontale, registre du polar) et **Sonneur** (artilleur) à l'EA ; sorts du Notaire renommés (Gage, Prête-Souffle, Verrou d'intention, Saisie), nom anglais *Executor*. *Partiellement suivi* : les quatre classes du MVP restent des métiers du deuil, parce qu'elles portent la cohérence de l'univers et ses gags ; la variété vient des classes suivantes (polar, artisanat des cloches, batellerie, spiritisme, fête foraine). | 01 §6 |
| Majeur | **Originalité de la prémisse** (roman portugais, jeu d'aventure culte, fantasy anglaise) | Question ouverte au fake door auprès de panels FR, EN et BR ; au-delà de 20 % de rapprochements, bascule sur l'angle préparé du « **Rachat** » ; communication centrée sur les Ombres et le théâtre d'ombres. *Non suivi tout de suite* : on ne change pas la prémisse avant la mesure, parce qu'elle structure tous les systèmes (Spectre, Ombres, respawn, Glas) ; l'angle de repli les conserve tous. | 02 §1.1, §8.14 |
| Majeur | **Musique entièrement synthétisée**, risque « MIDI » | Stems humains pour les thèmes clés ; synthèse pour l'adaptatif et les effets ; test à l'aveugle en S1 et S3, spike audio en S2. | 02 §10, §9.9 |
| Majeur | **Ni familiers, ni maison, ni montures, ni rituel** | Familiers de papier, Loge personnelle décorable, montures gagnées (le rat-poney sellé), Rituel d'Association, **tous à l'accès anticipé**. | 01 §8.4 |
| Mineur | Minimum de tours et sursis sur les boss | Le burst passe (titre « Expédié ») ; sursis réservé aux mécaniques narratives ; classements à équipement libre en plus du normalisé. | 01 §4.12, §9 |
| Mineur | Réparations comme taxe sur l'échec | Gratuites sous le niveau 15 et en semaine d'apprentissage ; puits déplacé vers le luxe et la Gravure. | 01 §4.9, §12.6 |
| Mineur | Invité du Pass « raccompagné » | Il finit sa session dans la zone ; l'Ombre de l'acheteur lui est proposée. | 01 §12.9 |
| Mineur | Nom illisible hors de France | Test oral et de recherche dans 4 langues avant la fake door ; trois noms de rechange. | 02 §12 ; 03 §5.2 |
| Mineur | Connotations dans les images (Spectre couché, croix, étoile, chapeau conique, gabarits d'enfant, Ombre pendue) | Reportées dans la bible et le linter ; prompts corrigés. | 02 §8.14, §13 |
| Mineur | Mobile en 2030 | Interface tactile d'abord dès le MVP ; tablette visée à la 1.0. | 03 §5.9 |
| Mineur | Butin peu excitant | Objets nommés uniques à effet latéral sur chaque boss, accessibles en solo à taux réduit. | 01 §8.3 |

### A.2 Revue de producteur : verdict et réponse

> **Verdict** : NO-GO en l'état ; direction gardée sous condition de quatre changements : projections dans l'unité de l'étude, MVP coupé à une boucle, S2 refait en moteur avec des Accords cachés compatibles avec le client, budget réel et contrat Anthropic tranchés avant toute ligne de production.

**Réponse d'ensemble** : les quatre conditions sont remplies dans la révision. Le verdict reste à prononcer par les portes S0 et G0 ; ce dossier ne prétend pas le renverser par avance.

| Gravité | Critique | Décision | Où |
|---|---|---|---|
| Bloquant | **Le « central » est un optimiste rebaptisé** (changement d'unité, probabilités réutilisées, SAM dépassé) | Projections refaites dans l'unité de l'étude (**payants actifs** séparés des **Contrats cumulés**), modèle **recalé pour retrouver les scénarios de l'étude** et montrer ce qu'il faut pour les atteindre, probabilités ramenées à 45/45/10 (l'angle nostalgique est interdit), ambition du cadrage présentée comme **l'optimiste à ~10 %**, ligne de revenu net pour le dev, **règle d'arrêt**. L'optimiste dépasse le SAM francophone : c'est dit, et justifié par l'ouverture EN et ES dès l'EA. | 03 §0, §7 |
| Bloquant | **Coût du risque Anthropic sous-estimé** d'un ordre de grandeur | **Porte bloquante S0** datée (31 janvier 2027) avant le code de production ; **deux budgets complets** ((b) : ~30 à 50 k$, ~55 k€ avant lancement) ; tarif réel mesuré en spike ; réduction du parallélisme au-delà de 2 500 €/mois ; **arbitrage présenté à l'utilisateur** comme une sortie du cadrage. | 03 §3.7, §8 ; dossier §21 |
| Bloquant | **Accords cachés incompatibles** avec l'aperçu exact et le Clip rejoué localement ; graine de Clip exploitable | **Option (1)** : Accords cachés résolus par le serveur seul, jamais prévisualisés ; aucun Clip tiré d'une phase où un Accord caché non découvert pouvait se déclencher ; un Accord découvert devient public ; test CI ; classement des Clips **sans enjeu**, graine révélée après l'essai pour les Faire-part classés. *L'option (2)* (renoncer au secret) est écartée : la découverte et le nommage sont l'un des rares contenus « écrits par les joueurs » qui ne coûtent rien. | 01 §4.6, §4.8, §11.3 ; 03 §1.6 |
| Bloquant | **L'art par le code n'est validé que sur image fixe**, sans animations dans l'inventaire, débit non sourcé | **S2 en moteur** : deux marionnettes animées à 60 i/s, scène des Salines par le vrai pipeline, ≥ 50 répondants, mesure des sessions et minutes de revue par asset ; ~140 animations ajoutées à l'inventaire ; débit requalifié en hypothèse à mesurer ; décision « style graphique assumé ou hybride » **avant** la landing. | 02 §9.7, §9.9 ; 03 §5.2 |
| Bloquant | **Temps humain intenable et non additionné**, SLA impossibles | **Tableau hebdomadaire sommé**, plafonné à 45 h, par phase ; live-ops recalculé (5 h 20, et non 4 h 30) plus support et modération (~9 h au total) ; volume de tickets estimé (1-3 % des MAU par mois) ; **SLA en heures ouvrées** (message humain < 12 h, gel < 48 h) ; alerte de porte au-delà de 45 h. | 03 §3.6, §12 |
| Majeur | **Trilinguisme incompatible** avec la doctrine et un auteur francophone ; coûts incohérents | Alpha **en français seul** ; EN et ES à l'EA, PT-BR à EA + 6 ; politique écrite des textes vivants (traduits avec assistance, marqués, relus) ; **un seul coût de référence** (2 000-3 500 € par langue) ; devis sur un échantillon de 2 000 mots. *Écart* : l'anglais vient avant le PT-BR **et** en même temps que l'espagnol, pour la raison donnée en A.1. | 02 §2.5 ; 03 §8.1, §9.5 |
| Majeur | **MVP de ~30 systèmes**, contraire à « une boucle petite et parfaite » | **MVP d'alpha = une boucle** (cordée + Ombres/Régie, Faubourgs, 4 classes, Halles minimales, FR) ; Momentomètre, Faire-part, Accords cachés, Barque, Mont-de-Piété **après G2** ; Lucarne, Pronostics, Pistoles, Caveaux **après l'EA** ; sessions chiffrées **système par système** avec le facteur ×2. | 03 §3.6, §5.4 |
| Majeur | **Roadmap des régions incohérente** entre les trois documents | Une seule roadmap, identique partout ; cadence d'une région tous les 6 à 9 mois après la 1.0, recalculée sur le débit mesuré ; aucune date publique. *Non suivi* : la structure à 6 régions et 7 Glas est conservée (la raccourcir aurait cassé la promesse « tout l'arc inclus ») ; c'est la cadence, et non la promesse, qui absorbe l'incertitude. | 01 §8.1 ; 02 §4.1 ; 03 §5 |
| Majeur | **Contenu payant de l'EA trop mince** | Voir A.1 (contenu doublé, prix fondateur) ; mesure « heures avant épuisement » et porte J30 à G2. | 03 §5.4-5.6 |
| Majeur | **La phase de cordée est du temps réel concurrent** ; « netcode trivial » et « 200 ms sans effet » sont faux | **Tampon d'équité de 300 ms** (départage par réservations puis par envoi corrigé de la latence) ; **bras à latence injectée** dans S1 ; formulations corrigées. | 01 §4.3 ; 03 §1.1, §9.5 |
| Majeur | **Charge serveur sous-spécifiée** (une base mono-thread pour tout) | Séparation explicite reducers / workers / machine de calcul ; budgets de latence ; test de charge au profil réaliste ; combats dans une base séparée si la licence le permet, sinon sous Colyseus. | 03 §1.4 |
| Majeur | **L'AX42 cumule des rôles incompatibles** | Réplique de bascule **chez un autre fournisseur** ; déterminisme nocturne sous Node et interpréteurs en ligne de commande (500 combats seulement en navigateurs) ; seconde machine de calcul budgétée si la file CI le mesure. | 03 §1.2, §1.6, §3.5, §8.1 |
| Majeur | **Acquisition sans budget**, commissions créateurs hors modèle | Commission créateurs et partage du compositeur **intégrés** aux projections ; **test d'acquisition payante** de 500 à 1 000 € au fake door ; **porte** : au-delà de ~0,75 € par compte, la publicité n'est pas un levier et le modèle repose sur la viralité. | 03 §7, §9.2 |
| Majeur | **Montage Steam non défini** | **Application gratuite + DLC « Contrat »**, validée par Valve avant juin 2027 ; CGV, KPI et remboursements réécrits en conséquence. | 03 §1.7, §5.6, §11.2 |
| Majeur | **Promesse de fin de vie** dépendante d'une licence BSL | Formulation conditionnelle, question à Clockwork Labs, **adaptateur Colyseus** maintenu comme cible de fin de vie. | 03 §6.4 |
| Majeur | **Écart au cadrage non arbitré** | **Encadré « Écarts au cadrage »** chiffré, avec alternative tout-agent et risque, à valider par l'utilisateur à S0 et G0. | 03 §8.4 ; dossier §21 |
| Majeur | **Inventaire sans multiplicateurs** (équipement, cosmétiques, animations) | Équipement visible simplifié (coiffe, dos, couleurs) ; animations comptées ; flux cosmétique budgété (~40 pièces par trimestre). | 01 §8.3 ; 02 §9.7 |
| Majeur | **Coût d'écriture optimiste** | **300 à 500 mots publiables par heure** (90 à 150 h pour le MVP), chronométrage de 3 000 mots en phase 0, mots par région intégrés au temps humain, narration systémique privilégiée. | 02 §2.5 ; 03 §3.6 |
| Mineur | Ombres précalculées incompatibles avec les pièces articulées | Ombre des acteurs **calculée par pièce** à l'exécution (décalage en espace écran), mesurée à 100 marionnettes. | 02 §9.8 |
| Mineur | Portes statistiquement fragiles | Tailles minimales (S1 ≥ 24 en intra-sujet, S2 ≥ 50) ; règle de zone grise (on refait le test, on ne pivote pas) ; recrutement hors de la communauté acquise. | 03 §5.2 |
| Mineur | Musique sans spike ni repli | Spike audio dans S2 ; repli défini (code divulgué, ou licences libres d'une liste blanche). | 02 §9.9, §10.6 |
| Mineur | Saisons dans le même monde : économie non bornée | Halles de saison séparées, monnaie de saison convertie en cosmétiques uniquement. *Écart avec la synthèse* (bases séparées) : la licence à une seule instance de production impose des **tables séparées dans la même base**. | 01 §9.2 |
| Mineur | Images générées qui ancrent les attentes et risquent de fuir | Hors du dépôt du jeu, plus aucune cible tirée d'elles (la revue proposait de garder 08 et 10 ; la révision va plus loin), et une fuite n'est plus possible puisqu'elles sont **publiées volontairement** comme exploration. | 04 §0, §5.4 |
| Mineur | Petites incohérences (CI, budget des spikes, région 3, somme du live-ops) | Corrigées ; document maître désigné pour chaque chiffre (01 pour le design, 03 pour le budget et le calendrier). | 01 ; 02 ; 03 |
| Mineur | Noms d'Accords en vocabulaire trilingue de 400 mots | **Gabarits grammaticaux par langue** (adjectif + nom, accords gérés), liste noire de combinaisons générée et relue une fois. | 01 §4.8 |

### A.3 Ce que la révision n'a pas pu résoudre sur le papier

- **Le pari reste un pari.** Le plaisir de la phase de cordée, l'équilibre entre Ombres, Régie et groupes humains, la conversion du Clip jouable, la tenue esthétique du papier en code et le coût réel d'acquisition ne se démontrent pas dans un document : ce sont les spikes S1 à S3 qui les tranchent.
- **Le business central ne paie pas de salaire.** Aucun réglage honnête du modèle ne le fait. Seuls un plancher d'acquisition durablement au-dessus de ~4 500 comptes par mois, ou le scénario optimiste, le permettent.
- **La dépendance à Anthropic** n'est pas technique mais contractuelle : elle se règle par une lettre, pas par du code.

---

## Annexe B. Glossaire court

| Terme | Définition |
|---|---|
| **Accord** | Bonus déclenché quand deux personnages enchaînent sur la même cible dans la même phase ; plein entre humains, demi avec un compagnon |
| **Allégeance** | Camp choisi au niveau 15 : l'Agence ou le Syndicat |
| **Attroupement** | Combat ouvert par « Appeler du renfort », rejoignable au début de la phase suivante |
| **Clause** | Réaction posée à l'avance, qui se déclenche seule pendant la phase adverse |
| **Clip jouable** | Clip de 20 s avec un lien qui permet de rejouer la phase décisive sans compte |
| **Contrat** | L'achat unique qui ouvre tout le jeu au-delà de la porte gratuite |
| **Échelons** | Dix paliers de difficulté par donjon et par boss |
| **Entendants** | Les personnages joueurs : les seuls à pouvoir toucher un battant de Glas |
| **Glas** | Les sept cloches de la Mort, reliques de la quête ultime |
| **Loge** | Chambre personnelle décorable sous les toits de Port-Glas |
| **Mains absentes** | Mesure de compte déclenchée par des signaux de bot : butin lié jusqu'à la revue humaine |
| **Ombre** | Personnage d'un joueur absent, joué par son Testament, recrutable par les présents |
| **Phase de cordée** | La phase où tous les alliés agissent en même temps, dans l'ordre qu'ils veulent |
| **Régie** | Mode solo où l'on pilote soi-même 1 à 2 compagnons |
| **Spectre** | Un personnage à zéro de Vie, qui murmure encore pendant 2 tours |
| **Testament** | 6 à 12 règles « si… alors… » qui font jouer l'Ombre, sans LLM |
| **Veillée** | Le feu de camp où l'on se groupe |

*Glossaire complet : [01 §20](01-game-design.md#20-glossaire).*

---

*Fin du dossier. LENDEMORT est un nom de travail. Aucun nom, personnage, lieu, classe ou élément de ce dossier ne provient d'une propriété intellectuelle existante ; les comparaisons avec l'écosystème installé servent uniquement à la conception et ne seront jamais reprises en public.*
