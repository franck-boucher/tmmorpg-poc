# LENDEMORT : document de game design

> **MMO tactique au tour par tour, coopératif, monde partagé.**
> Proposition 1 (recommandée), voie **art par le code**. Document interne de conception, daté du 4 décembre 2026.
> Les comparaisons avec l'écosystème installé servent seulement à la conception. Elles ne seront **jamais** reprises en public, et le jeu ne se présentera jamais comme le « successeur » d'un autre jeu ([SECRETS-DU-SUCCES §2.3](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
>
> **Sources principales** : [SECRETS-DU-SUCCES](../../etude/00-synthese/SECRETS-DU-SUCCES.md) (lois L1 à L14, tueurs T1 à T20, décisions D1 à D10), [VOIX-DES-JOUEURS-CONSOLIDEE](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) (signaux n°1 à n°25), [combat tactique multijoueur](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md), [rétention et respect du temps](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md), [architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md), [économie MMO](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md), [motivations et personas](../../etude/06-complements/motivations-joueurs-segmentation-cible.md), [tactiques solo de référence](../../etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md), [leçons de l'installé](../../etude/00-synthese/lecons-dofus-wakfu.md), [sélection des propositions](../SELECTION.md), [concept d'origine c1](../concepts-candidats/c1.md).
>
> **Convention** : un chiffre suivi de *[à calibrer]* est une valeur de départ proposée par ce document, à régler par simulation puis en playtest. Les autres chiffres sont des décisions de la proposition ou des faits de l'étude, avec leur lien.
>
> **Révision éditoriale du 4 décembre 2026 (après revue critique).** Ce document **fait foi pour tous les chiffres de jeu** (valeurs de sorts, monstres, plafonds, cadences). Le 02 et le 03 le citent sans recopier ses valeurs ; à terme, les tableaux sont générés depuis le paquet `content` et un agent vérificateur compare les trois documents à chaque modification (03 §2.2). Principaux changements : temps de réflexion rendu au groupe (réserve qui se recharge, temps étendu à 60 s, « Mains absentes » limitées aux signaux de bot, §4.5) ; **Régie** pour piloter sa propre équipe en solo (§5.8) ; contenu de l'accès anticipé doublé (3 zones, 6 classes dont une classe de dégâts frontale et une classe à distance, 2 donjons, familiers, Loge, montures, PvP 2v2 et **Allégeance** dès l'EA) ; plus aucune promesse datée sur les Sept Glas ; interface en termes universels (Vie, Actions, Mouvement) ; dégressivités recalculées sur 7 jours sans descendre sous 50 % ; aucune modification du monde partagé propre à un joueur. Le détail et les critiques rejetées sont dans le [DOSSIER](DOSSIER.md), annexe « Réponses aux critiques ».

---

## Sommaire

0. [La fiche en une page](#0-la-fiche-en-une-page)
1. [Vision, idée nette et piliers](#1-vision-idée-nette-et-piliers)
2. [Le fantasme du joueur](#2-le-fantasme-du-joueur)
3. [Boucles cœur : 30 secondes, 30 minutes, 30 jours](#3-boucles-cœur--30-secondes-30-minutes-30-jours)
4. [Le combat](#4-le-combat)
5. [Les Ombres et le Testament](#5-les-ombres-et-le-testament)
6. [Classes](#6-classes)
7. [Bestiaire, rencontres et quêtes d'exemple](#7-bestiaire-rencontres-et-quêtes-dexemple)
8. [Progression](#8-progression)
9. [Endgame](#9-endgame)
10. [Monde et format MMO](#10-monde-et-format-mmo)
11. [Social](#11-social)
12. [Économie](#12-économie)
13. [PvP et politique](#13-pvp-et-politique)
14. [Onboarding](#14-onboarding)
15. [Accessibilité](#15-accessibilité)
16. [Qualité de vie](#16-qualité-de-vie)
17. [Ce à quoi on ne pense pas : cas limites et pièges](#17-ce-à-quoi-on-ne-pense-pas--cas-limites-et-pièges)
18. [Ce qui est explicitement INTERDIT](#18-ce-qui-est-explicitement-interdit)
19. [Indicateurs de design et seuils d'alerte](#19-indicateurs-de-design-et-seuils-dalerte)
20. [Glossaire](#20-glossaire)

---

## 0. La fiche en une page

| | |
|---|---|
| **Nom** | LENDEMORT (mot forgé : « lendemain » + « mort »). Marques, Steam, domaines et prononciation ES et PT-BR à vérifier avant la fake door. |
| **Sous-titre** | MMO tactique au tour par tour, coopératif, monde partagé. Le mot « tour par tour » est dit, jamais caché, jamais vendu comme une nouveauté (signal n°13). |
| **Promesse** | « Ici, personne ne joue seul, même quand ses amis dorment. » |
| **Le verbe** | **S'entourer** : former sa cordée, d'humains d'abord, d'Ombres ensuite. |
| **Prémisse** | La Mort est en grève depuis trois siècles. Plus personne ne meurt, tout vieillit, tout s'accumule. Les joueurs sont les **Entendants** : les rares qui ont entendu le premier Glas depuis 312 ans, et les seuls à pouvoir toucher un battant. L'Agence d'Intérim du Trépas les embauche comme « intérimaires » ; eux seuls peuvent faire sonner les Glas, et décider de ce que cela coûtera. |
| **Trois idées** | (a) Les **Ombres** : les absents restent dans le monde et les présents les recrutent, ou les pilotent eux-mêmes en solo (Régie). (b) La **phase de cordée** : tous les alliés jouent pendant la même phase, sans jamais perdre leur temps de réflexion. (c) Le **Clip jouable** : chaque coup d'éclat devient un défi d'un tour que n'importe qui relève dans son navigateur. |
| **Public** | PEGI 16. Adulte de 28 à 41 ans qui a aimé le genre et l'a quitté par solitude ou par manque de temps. Alpha en FR ; accès anticipé en FR, EN et ES ; PT-BR six mois plus tard (03 §9.5). |
| **Format** | Un seul monde logique, 2 hubs denses (Port-Glas, les Halles du Trépas), combats instanciés mais visibles, rejoignables sur invitation (« Appeler du renfort »). À l'accès anticipé : Port-Glas et **3 zones** (niveaux 1 à 35), 2 donjons, 6 classes. |
| **Combat** | Grille isométrique, Souffle 6 (affiché « Actions ») et Pas 3 à 4 (« Mouvement »), 8 sorts actifs parmi 16, ennemis télégraphiés, phase de cordée de 30 s avec une réserve personnelle qui se recharge à chaque phase, cordée « sans minuteur » votable, Accords, Clauses, Spectre. |
| **Modèle** | Porte gratuite permanente (Port-Glas et les Faubourgs, niveaux 1 à 15) et **Contrat** une seule fois par humain : **14,99 € pendant l'accès anticipé (prix fondateur), 19,99 € à la 1.0**. Il inclut tout l'arc du jeu (6 régions, niveau 60, Sept Glas, Grande Négociation). Cercle des Mécènes facultatif et purement cosmétique. Rien qui touche la puissance ou le temps. |
| **DA** | Théâtre de papier et d'ombres, entièrement par le code. Zéro image générée en jeu comme dans le marketing. Les 12 images d'exploration produites pendant la conception sont **divulguées** et ne servent jamais de source (02 §9.6). |
| **Graal** | Les **Sept Glas**, les cloches de la Mort. Socle garanti par quête et variante fêlée prestigieuse, atteignable dès 2 humains. |

---

## 1. Vision, idée nette et piliers

### 1.1 L'idée nette, en une phrase

> **Un MMO tactique au tour par tour où personne ne joue seul : les absents restent dans le monde sous forme d'Ombres que les présents recrutent, toute la cordée joue dans la même phase, et chaque coup d'éclat devient un défi d'un tour que n'importe qui relève dans son navigateur.**

Le test des 10 secondes (Loi 2, [SECRETS §1](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) passe avec une seule image : un quai en papier découpé, des intérimaires en couleur en plein combat, une silhouette noire bordée d'or recrutée à leurs côtés, et une bulle « Pendant votre absence, votre Ombre a aidé 23 intérimaires ». On n'ouvre jamais sur une grille vide (D1).

### 1.2 Vision

Le genre est mort de solitude avant de mourir de lassitude. La chaîne documentée dans l'étude part d'un tour séquentiel lent à 6 ou 8 humains (une action toutes les 2 à 3 minutes). Le multi-compte devient alors plus efficace que le groupe, puis viennent la solitude, le farm industriel, les bots, la monnaie premium et la perte de confiance ([SECRETS §2.2](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). LENDEMORT casse cette chaîne au **premier maillon** et à **toutes ses entrées** :

- l'attente disparaît (phase de cordée) ;
- jouer une équipe dans un seul client est gratuit : on la **pilote soi-même** en solo (Régie, y compris avec ses propres personnages), ou on la complète avec de **vrais personnages d'autres joueurs** (Ombres) ;
- le groupe humain reste nettement plus rentable et mieux récompensé en prestige, sans que le prestige soit interdit au joueur seul (classement « Régie » distinct) ;
- l'économie ne vend rien qui touche le temps, la puissance ou la monnaie ;
- la viralité vient d'un système de jeu (Clip jouable), pas d'un budget publicitaire.

L'ambition est de faire renaître le genre : viser 12 000 à 20 000 humains payants **actifs**, puis au-delà, avec un monde qui paraît habité même à 40 connectés et qui tient à 2 000. L'étude place ce niveau dans son scénario optimiste, à environ 10 % de probabilité ; le dossier l'assume comme un pari et chiffre aussi les scénarios où il échoue (03 §7).

### 1.3 Les cinq piliers

Chaque fonctionnalité doit servir au moins un pilier. Une fonctionnalité qui n'en sert aucun est coupée. Une fonctionnalité qui en contredit un est interdite.

| # | Pilier | Ce qu'il exige | Ce qu'il interdit | Appui dans l'étude |
|---|---|---|---|---|
| **P1** | **Personne ne joue seul** | Ombres recrutables, Veillée, Attroupements, Barque, bonus par humain, rapport d'absence. Le solo est viable, le groupe humain est meilleur. | Contenu bloqué par le nombre de joueurs ; combat de groupe imposé dans une quête solo ; multi-compte. | Loi 3, T5, signaux n°6, n°7, n°8, n°20 |
| **P2** | **Tout le noyau tactique, zéro temps mort** | Grille, portées, lignes de vue, placement, budget d'actions, sorts choisis à l'avance. Personne n'attend son tour, personne ne regarde sans jouer. | QTE, réflexes, parades en temps réel, échec binaire sur un sort principal. | Loi 6, signaux n°13 et n°23, [combat §A](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md) |
| **P3** | **Chaque coup d'éclat se partage et se rejoue** | Momentomètre, Clip jouable, Lucarne, Accords cachés nommés, replays par lien. | Moment spectaculaire non reproductible ; spectateurs qui influencent un combat. | Loi 14, [culture et viralité](../../etude/04-tendances/culture-viralite-communaute.md) |
| **P4** | **Le temps et la confiance de l'adulte** | Contrat de temps, charte, préavis, remboursements, une session de 20 minutes qui rapporte toujours. | Quotidiennes, minuteurs, FOMO, vente de confort, changement de règles après coup. | Lois 1, 1 bis et 4, T1, T2, T6, T16 |
| **P5** | **Un monde qui se souvient** | Épitaphes, Registre des Accords, Chantiers qui changent la carte, premiers porteurs des Glas, Promotions. | Wipe, fusion, nouveau serveur permanent, nerf qui efface un investissement. | Loi 5, T9, T20, signal n°4 |

### 1.4 Positionnement face aux personas de l'étude

| Persona ([motivations](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)) | Part estimée | Ce que LENDEMORT lui donne | Ce qu'il doit accepter |
|---|---|---|---|
| Revenant social | ~30 % | Personne avec qui jouer à son rythme : Ombres, Veillée, Promotions, rapport d'absence | Un seul personnage actif à la fois |
| Optimiseur multi-comptes | ~15 % | Une équipe **pilotée** dans un seul client (Régie : 1 à 2 compagnons, ses propres personnages compris), la profondeur des Testaments, la Nuit des Testaments | Pas de multi-fenêtre ; les compagnons ne prennent pas de butin |
| Nouveau venu Gen Z | ~15 % | Premier combat en moins de 90 s, combats de 2 à 4 minutes, clips, cosmétiques expressifs, familiers de papier | Un jeu de stratégie, pas d'action |
| Conteur-Collectionneur | ~13 % | Nécrologe, Épitaphes, Âmes égarées, satire écrite par un auteur, **familiers**, **Loge personnelle décorable**, montures gagnées | — |
| Artisan-Marchand | ~10 % | Halles, Tableau des Offices, signature du fabricant, Gravure à risque lisible, objets de décoration de Loge | Restrictions d'échange sur les comptes neufs (levées par l'ancienneté, jamais par l'achat) |
| Rusheur de saison | ~10 % | Promotions mensuelles, première saison « La Mort reprend du service », Glas fêlés, Échelons de défi | Saisons seulement à partir de M+3 de l'accès anticipé |
| Compétiteur | ~7 % | Arène 2v2 normalisée et **Allégeance** (Agence contre Syndicat) dès l'accès anticipé, classements à budget égal **et** à équipement libre, Nuit des Testaments | Le PvP n'est pas le pilier unique |

---

## 2. Le fantasme du joueur

> **« J'ai entendu le Glas. Je suis l'un des seuls à pouvoir toucher un battant, et chaque cloche que je fais sonner rendra au monde sa fin, avec ce que cela coûte. On m'a donné un badge d'intérimaire ; je porte en réalité la décision de tout un monde. Je ne suis jamais seul : mes amis sont là, et quand ils dorment, leurs Ombres marchent à mes côtés. Et quand ma cordée réussit un coup impossible, la ville entière le voit, puis essaie de le refaire. »**

**Stature et coût (révision).** Le badge d'« intérimaire » est le gag ; la stature est héroïque. Les **Entendants** sont les seuls à pouvoir rendre aux Glas leur voix, et le jeu ne cache pas ce que cela implique : chaque Glas réparé fait revenir une catégorie de départs (les noyés, les malades, les puissants…). Des PNJ aimés qui vivent depuis trois siècles **partiront** quand leur Glas sonnera, et le joueur choisit qui il accompagne et comment. Ces choix ferment des portes **dans son histoire personnelle** (répliques, quêtes d'adieu, objets de Loge), jamais dans le monde partagé (§10.5). La part de mélancolie et d'horreur douce monte avec les régions : 20 % dans les Faubourgs, 35 à 40 % aux Hospices et au Clocher (02 §2.1).

Le fantasme se décompose en cinq sensations, chacune vérifiable en playtest.

| Sensation | Comment le jeu la produit | Question de playtest |
|---|---|---|
| **Être entouré** | Quai plein d'humains en couleur ; Ombres visibles ; Attroupements qui pulsent sur la carte | « Vous êtes-vous senti seul ? » (cible : moins de 15 % de oui) |
| **Être utile même absent** | Carte de retour : « Pendant votre absence, votre Ombre a aidé 23 intérimaires, 3 vous remercient, Inès vous invite » | « Le message de retour vous a-t-il donné envie de rejouer ? » (cible : au moins 60 % de oui) |
| **Être malin ensemble** | Accords qui naissent de l'enchaînement de deux alliés ; intentions ennemies lisibles | « Avez-vous eu au moins un moment "on l'a fait ensemble" ? » (cible : au moins 70 %) |
| **Être vu** | Lucarne de Port-Glas, Clip jouable, Registre des Accords, Épitaphes | « Avez-vous partagé ou eu envie de partager un moment ? » (cible : au moins 25 %) |
| **Rire du macabre** | Satire de la rente, de l'héritage et de la bureaucratie de l'au-delà ; humour PEGI 16 | Taux de captures d'écran de dialogues partagés |

**Le ton.** Satire noire et tendre. On rit de la rente éternelle, des successions qui tournent au massacre, des formulaires de l'Agence. On ne rit jamais de la mort d'un proche réel : la mélancolie a sa place (qu'est-ce qu'une vie qui ne finit jamais ?). Il n'y a pas de gore. L'iconographie est européenne : silhouettes découpées, dentelles de papier, théâtre d'ombres. On n'utilise ni autels, ni crânes décorés, ni fleurs rituelles, ni iconographie religieuse précise ([SELECTION §4](../SELECTION.md)).

**Le vocabulaire de la fiction est cohérent avec la prémisse, mais l'interface parle une langue universelle (révision).** Personne ne meurt : un ennemi vaincu est **rabattu** (l'Agence vient le ramasser), un personnage à zéro devient **Spectre**, une défaite renvoie la cordée à la dernière Veillée. Les PNJ peuvent dire « tuer » (c'est un gag : « Tuer ? Vous retardez de trois siècles »), l'humour peut être cru (option « langage châtié »). **Règle des deux étages** : les concepts universels s'affichent en termes génériques dans l'interface (**Vie**, **Actions**, **Mouvement**, **Butin**, **Groupe**, **Guilde**), le lexique de l'univers (Souffle, Pas, Ombres, Testament, Veillée, Glas…) vit dans la fiction, les infobulles et les noms de lieux. Chaque sort affiche un **nom fonctionnel** (« Prêter 1 Action ») avec son nom diégétique en sous-titre (« Usufruit »). Le premier contact enseigne **au plus 8 notions** dans la première heure ; la Lucarne, les Pronostics, les Pistoles et le Caveau arrivent après l'accès anticipé (§9, §11).

---

## 3. Boucles cœur : 30 secondes, 30 minutes, 30 jours

### 3.1 La boucle de 30 secondes : une phase de cordée

```
Lire les intentions ennemies (3-5 s)
   └─> Réserver une case ou une cible en fantôme (1 s)
         └─> Agir : déplacer, lancer, poser une Clause ; chaque action se résout tout de suite (10-20 s)
               └─> Voir l'allié enchaîner, déclencher un Accord (instantané)
                     └─> Valider (« Prêt ») ; la phase se termine quand tous ont validé
                           └─> Phase adverse accélérée (3-6 s), intentions du tour suivant révélées
```

Ce qui rend ces 30 secondes bonnes :
- une **décision lisible** par phase (« qui couvre qui, qui finit quoi ») plutôt que 15 micro-décisions ;
- un **dilemme de Souffle** (6 points, report maximal de 1 : on renonce toujours à quelque chose) ;
- une **récompense sociale immédiate** quand un Accord sonne (son de cloche, nom de l'Accord en dentelle de papier, compteur du Momentomètre qui grimpe).

### 3.2 La boucle de 5 à 10 minutes : la session courte

1. **Carte de retour** (15 s) : je lis le rapport d'absence, je remercie, j'accepte l'invitation d'un clic.
2. **Le quai** (30 s) : un Attroupement pulse sur la carte, je le rejoins au début de la phase suivante. Ou je passe à la Veillée pour monter une cordée.
3. **Le combat** (2 à 4 min) : phase de cordée, un Accord sonne.
4. **Le butin et la décision** (30 s à 1 min) : un choix contextuel (« rendre l'âme égarée à sa famille ou à l'Agence ? »).
5. **Le partage** (10 s, facultatif) : le Momentomètre propose un clip, je le partage ou je l'ignore.
6. **Les Halles ou l'atelier** (1 à 3 min) : vendre, fabriquer, poser un ordre.

Chaque session, même de 20 minutes, rapporte quelque chose (Loi 4). L'Élan accumulé hors ligne double les premières récompenses.

### 3.3 La boucle de 30 minutes : l'expédition en Barque

| Minute | Étape | Contenu |
|---|---|---|
| 0-2 | **Recrutement** | Veillée : 1 à 3 humains, complétés par des Ombres (plafond, section 5). Choix d'une Course de l'Agence. |
| 2-3 | **Embarquement** | La Barque, transport partagé visible, traverse le port. On voit qui part où. |
| 3-25 | **3 à 4 combats** | Rencontres enchaînées dans une zone, avec un objectif varié (rabattre, escorter, tenir, sceller). Entre deux combats : 20 s de pause, réorganisation des sorts, repli possible. |
| 25-27 | **Vote « Encore un tour de Barque ? »** | Seule la **prime de profondeur** est en jeu : continuer double la prime si l'on gagne le combat suivant, et une défaite ne fait perdre que la prime, jamais le butin déjà acquis. Un vote par humain ; les Ombres ne votent pas ; égalité = on rentre. |
| 27-30 | **Retour et partage** | Butin, Halles, remerciements aux Ombres, clip éventuel. |

### 3.4 La boucle de 30 jours : la carrière d'intérimaire

| Horizon | Objectif visible | Mécanique | Garde-fou temps |
|---|---|---|---|
| **Semaine** | Chantier de la Grève de la semaine (deux camps d'Allégeance en concurrence) ; **Nuit des Testaments** ; jetons classés des Glas fêlés ; contrats hebdomadaires de l'Agence ; mutateur du boss | Objectif du serveur disputé entre l'Agence et le Syndicat ; tentatives classées | Hebdomadaires **cumulables 3 semaines** ; aucune quotidienne |
| **Mois** | Promotion mensuelle (cohorte de départ) ; Bulletin de la Caisse ; bilan mensuel de l'Allégeance (quartiers de Port-Glas aux couleurs du camp gagnant) | Insigne permanent, parrain créateur, tableau commun | Rien n'expire en puissance |
| **Trimestre** | Saison (après M+3 de l'accès anticipé) ; nouvel Échelon de défi ; une étape de collection (familiers, Loge) | Saisons de 8 à 12 semaines | Fin et destination annoncées au jour 1 |
| **Long terme** | La chaîne des Sept Glas, **une étape par région** ; la Grande Négociation quand le serveur a réuni les sept | Une région tous les 6 à 9 mois environ, cadence recalculée sur le débit mesuré ; **aucune date publique** ; tout l'arc est inclus dans le Contrat | Socle des Glas garanti par quête, faisable en solo |

**Ce qui fait revenir au jour 30** sans quotidienne : la carte de retour (ce que l'Ombre a fait), le Chantier de la semaine, la Promotion, les invitations des humains rencontrés, l'Élan accumulé. La rétention du mois 3 est le premier test : le piège compte plus que l'aimant (Loi 8).

---

## 4. Le combat

Le noyau tactique est sacré : grille, portées, lignes de vue, budget d'actions, déplacement comme arme, sorts choisis à l'avance, temps de réflexion (signal n°13). LENDEMORT ne le vend pas comme une nouveauté. Il le rend **plus rapide à plusieurs** et **plus lisible**.

### 4.1 La grille

| Paramètre | Valeur | Raison |
|---|---|---|
| Projection | Isométrique en losange, cases carrées | Lisibilité, héritage du genre, compatible avec le diorama de papier |
| Tailles | Combat ordinaire 10 × 12 (~120 cases) ; salle de donjon 12 × 14 ; arène de boss 14 × 14 | Assez d'espace pour le placement, assez petit pour des combats de 2 à 4 minutes |
| Obstacles | 15 à 25 % des cases | Lignes de vue intéressantes sans labyrinthe |
| Types de case | **Sol**, **Obstacle** (bloque déplacement et ligne de vue), **Cloison de papier** (bloque la ligne de vue, se déchire après 15 dégâts ou une poussée), **Eau** (coûte 2 Pas, sauf pour le Passeur), **Borne** (borne d'amarrage, pavé scellé) : case où un personnage ne peut pas être déplacé de force, **Lumière** (une lanterne : +1 portée aux sorts lancés depuis la case) | Six types au plus. Chaque type a une règle et une seule. |
| Hauteur | Aucune | Lisibilité et coût de production |
| Ligne de vue | Bloquée par les obstacles, les cloisons et les **ennemis**. Les **alliés ne bloquent pas** la ligne de vue des alliés. | En phase de cordée, un allié ne doit jamais gêner un autre allié par accident |
| Diagonales | Déplacement orthogonal uniquement ; portées calculées en distance de Manhattan | Lecture immédiate des portées en losange |
| Orientation | Chaque personnage regarde dans la direction de sa dernière action ou de son dernier déplacement. Elle est affichée par une flèche de papier au sol. | Sert les critiques de placement (4.6) |

**Mise en place** : avant le premier tour, 10 s de placement simultané sur les cases de départ en surbrillance. Les cases choisies par les alliés s'affichent en fantôme. Une Ombre se place selon son Testament après les humains.

### 4.2 Les ressources

| Ressource | Valeur | Règles |
|---|---|---|
| **Souffle** (interface : **Actions**) | 6 par tour | Report maximal de **1** point au tour suivant (donc 7 au plus). Le renoncement est préservé : on ne thésaurise pas pour un tour à 12 (signal sur l'excès de points d'action qui tue le dilemme, [VOIX §2](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)). Aucun objet ne monte le Souffle de base au-dessus de 6. |
| **Pas** (interface : **Mouvement**) | 3 ou 4 selon la classe | Un Pas = une case. Les Pas non utilisés sont perdus. **Emprise** : quitter une case au contact d'un ennemi coûte 1 Pas de plus, une seule fois par phase. Règle déterministe, sans jet. |
| **Vie** | 100 au niveau 1, environ 240 au niveau 60 (hors équipement) *[à calibrer]* | Points de vie. **Pas d'inflation** : les dégâts restent à deux chiffres, lisibles d'un coup d'œil. |
| **Réserve de temps** | 90 s par joueur, **rechargée de 20 s à chaque nouvelle phase** (plafond 90 s) | Se consomme quand la bougie de phase (30 s) est écoulée. Un boss de 30 phases ne vide donc jamais la réserve d'un joueur qui réfléchit 45 s par phase. |

Caractéristiques secondaires, toutes affichées en clair sur la fiche :
- **Puissance** : bonus en pourcentage aux dégâts.
- **Sang-froid** : bonus en pourcentage aux soins et aux boucliers.
- **Garde** : réduction en pourcentage des dégâts reçus **de face**. Elle compte à moitié de flanc et pas du tout de dos.
- **Aplomb** : réduit de 1 case par tranche de 50 points les déplacements forcés subis, et raccourcit la durée des états. Le plafond est de 50 % de réduction.

Cinq caractéristiques au total. Aucune caractéristique cachée.

### 4.3 Le tour : phase de cordée, puis phase adverse

**Il n'y a pas d'initiative individuelle.** C'est un choix assumé : l'initiative personnelle crée l'attente et l'ordre subi. Un tour se compose de deux phases.

1. **La phase de cordée.** Tous les alliés, humains et Ombres, agissent en temps libre et dans n'importe quel ordre. Chaque action se résout **immédiatement** sur le serveur et se voit chez tous.
2. **La phase adverse.** Les ennemis exécutent les intentions qu'ils avaient annoncées, dans l'**ordre numéroté** affiché au-dessus de leurs têtes (1, 2, 3…). Puis ils révèlent leurs intentions du tour suivant.

**Qui commence ?**
- Par défaut, **la cordée commence**. C'est elle qui engage le combat.
- **Embuscade** : certains groupes de monstres portent sur la carte du monde une icône d'œil ouvert. Si la cordée les engage, ou s'ils l'engagent, l'ennemi joue la première phase. L'embuscade est toujours annoncée avant d'entrer.
- **PvP** : planification simultanée des deux camps (section 13). L'initiative n'y existe pas non plus.

**Ordre de résolution à l'intérieur de la phase de cordée** : l'ordre de **validation** de chaque action, horodaté par le serveur autoritaire, avec un **tampon d'équité de 300 ms** (révision). Le serveur retient chaque action 300 ms avant de la résoudre ; deux actions sur une même case ou une même cible reçues dans cette fenêtre sont départagées par les réservations (4.4), puis par l'ordre des **envois** côté client (corrigé de la latence mesurée de chaque joueur, plafonnée à 300 ms), et jamais par l'ordre d'arrivée brut. Un joueur à 250 ms (Amérique latine) ne perd donc pas systématiquement les courses aux cases. Le tampon est imperceptible (l'animation démarre localement en fantôme) et il est **mesuré** dans le spike S1, avec un bras à latence injectée de 50, 150 et 250 ms, gigue comprise.

### 4.4 Ce qui empêche la phase de cordée de tourner à la course

La faille relevée par le jury joueurs est réelle : à quatre, une phase libre peut devenir une course où l'on se marche dessus ([SELECTION §4](../SELECTION.md)). Les réponses :

| Mécanisme | Règle précise |
|---|---|
| **Réservation fantôme de case** | Un clic droit (ou la touche R) sur une case la réserve : elle s'affiche avec la silhouette du joueur en fantôme chez les alliés. Aucun allié ne peut y entrer. Une réservation par joueur ; elle expire quand le joueur agit, ou à la fin de la phase. |
| **Réservation fantôme de cible** | Réserver un ennemi l'entoure d'un liseré à la couleur du joueur. Si un autre allié veut **déplacer** cette cible (poussée, attirance, échange), le jeu lui demande une confirmation : « Inès a réservé cette cible. La pousser quand même ? ». Les dégâts ne sont jamais bloqués. Une réservation de cible par joueur. |
| **Annulation** | On peut annuler sa **dernière** action tant qu'**aucun allié n'a agi après**, dans la limite de **2 annulations par tour**. Le Souffle et les Pas sont rendus. Le jet de dégâts est tiré d'une graine fixée par (combat, tour, personnage, numéro d'action) : annuler puis relancer le même sort sur la même cible redonne **le même résultat**. Il n'y a donc aucun intérêt à annuler pour retirer les dés. |
| **Les Accords récompensent l'enchaînement, pas la vitesse** | Un Accord se déclenche quand deux personnages différents agissent l'un après l'autre sur la même cible pendant la même phase (4.8), quel que soit le délai entre les deux. Se précipiter n'apporte rien. |
| **Pings sans langue** | 12 pings iconographiques posables sur la grille en un clic : « je prends », « couvre-moi », « attends », « Accord ici », « danger », « je me replie », « relève-moi », « focus », « non », « oui », « merci », « bravo ». Traduits par l'icône, pas par le texte. |
| **Bouton « Prêt »** | La clochette « Prêt » termine sa participation. La phase se termine dès que tous les humains l'ont agitée. **Par défaut, l'interface affiche seulement « 2 prêts sur 3 », jamais qui n'a pas encore validé** : on ne désigne pas le plus lent à la pression du groupe. Une cordée d'amis peut activer l'affichage nominatif à l'unanimité. |
| **Mesure du stress** | Le spike S1 note le stress sur 5 (cible : au plus 2,5) et la part de « j'ai dû me dépêcher » (cible : au plus 25 %), **sur l'ensemble et sur le quartile des joueurs les plus lents** (cible : stress au plus 3 pour ce quartile). Si la cible est ratée, on bascule vers le repli : chaque humain dispose d'une **fenêtre réservée** de 12 s à tour de rôle dans la phase, qui reste plus courte que l'attente séquentielle. |

### 4.5 Le temps, le temps mort et les absents

| Situation | Règle |
|---|---|
| Phase de cordée | **30 s** (la bougie), plus la réserve personnelle de 90 s **rechargée de 20 s à chaque phase** (§4.2). Le timer est affiché en permanence sous forme d'une bougie qui se consume. Révision : l'ancienne règle (25 s et 75 s pour tout le combat) vidait la réserve en milieu de boss et punissait le joueur réfléchi. |
| Fin anticipée | La phase se termine dès que tous les humains ont validé. En pratique, une phase dure 10 à 20 s *[à mesurer]*. |
| **Cordée sans minuteur** | Une cordée peut voter **à l'unanimité** le mode Réflexion (aucune bougie) pour un combat, un donjon ou une expédition. Seuls les classements chronométrés en sont exclus ; le butin et le prestige ne changent pas. |
| **Temps étendu** (accessibilité) | La bougie passe à **60 s** pour ce joueur et sa réserve à 180 s, rechargée de 40 s par phase. La cordée voit seulement une icône neutre, sans nom de handicap. |
| Solo (1 humain, ses Ombres ou sa Régie) | **Aucun timer par défaut** (mode Réflexion). On peut réfléchir aussi longtemps qu'on veut. Le timer est activable pour les classements. |
| Phase adverse | Animations courtes, résolues **en parallèle** quand elles ne se gênent pas. Vitesse ×1, ×2 ou instantanée au choix du joueur. Cible : 3 à 6 s. |
| Joueur AFK | Quand la bougie et la réserve sont épuisées, son **Testament** joue cette phase à sa place. Aucune perte de butin : il reprend la main à la phase suivante. |
| **Mains absentes** (révision) | Ce n'est plus une règle de combat. C'est une **mesure de compte**, déclenchée uniquement par des signaux de bot : plus de 60 % des phases d'un compte jouées par son Testament sur 7 jours glissants, rythme d'activité 24 h sur 24, entropie des décisions anormalement basse (03 §4.2). Elle rend le butin du compte **lié** (non échangeable) jusqu'à la revue humaine. **Jamais** déclenchée par la lenteur, par une déconnexion ou par une absence ponctuelle. |
| Déconnexion | L'IA reprend **instantanément** le personnage selon son Testament. Le joueur reprend la main au début de la phase suivante s'il revient, **sans aucune perte de butin**. Une déconnexion n'est **jamais** une défaite pour le groupe ([combat §E](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)). |
| **Personne ne regarde** | Un personnage à zéro de Vie devient **Spectre** pendant 2 tours (4.9). Il continue de jouer. |
| Fin automatique | Quand l'issue est certaine (simulation rapide : victoire de la cordée à plus de 99 % quoi qu'il arrive), le jeu propose « Conclure » : le combat est résolu instantanément, avec le même butin. |
| Entre deux combats | L'écran de butin dure 10 s au plus et se passe d'un clic. |

### 4.6 Hasard, dégâts et critiques

Le hasard est **d'entrée** (avant la décision), jamais de sortie qui annule une décision (signal n°12, [tactiques §I](../../etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md)).

- **Hasard d'entrée** : tirage de la rencontre, de la carte, des intentions ennemies (annoncées avant que la cordée agisse).
- **Dégâts en plage** : ±15 % autour de la valeur de base. La prévisualisation affiche la plage et, quand la plage chevauche le seuil de mise hors combat, la probabilité : « Rabat : 40 % ».
- **Aucun échec binaire** sur un sort principal. Il n'y a pas de « raté ». L'esquive n'existe que sous forme déterministe (exemple : « ignore la première attaque de chaque tour »), toujours affichée.
- **Critique conditionné au placement**, jamais aléatoire :
  - frapper **de dos** : critique automatique, ×1,5, et la Garde est ignorée ;
  - frapper **de flanc** : ×1,2, et la Garde compte à moitié ;
  - frapper **de face** : ×1, Garde pleine.

**Formule de dégâts** (publiée dans l'encyclopédie) :

```
dégâts = base_du_sort(niveau)
       × (1 + Puissance %)
       × (1 − Garde % × facteur_d'angle)       facteur_d'angle : face 1 ; flanc 0,5 ; dos 0
       × multiplicateur_d'angle                face 1 ; flanc 1,2 ; dos 1,5
       × multiplicateur_d'Accord               1 sans Accord
       × efficacité                            1 pour un humain ; 0,8 pour une Ombre
       × tirage dans [0,85 ; 1,15]
arrondi à l'entier le plus proche
```

**Prévisualisation** : en survolant une cible avec un sort, on voit la plage de dégâts, les états appliqués, le déplacement forcé en fantôme, le déclenchement éventuel d'un Accord **public**, et l'effet sur l'intention de la cible (« cette poussée la sort de portée de son Coup d'aile »). La prévisualisation est **exacte, sauf pour les Accords cachés**, qui ne sont résolus que par le serveur et jamais annoncés avant leur découverte (§4.8). C'est dit en clair dans l'encyclopédie.

### 4.7 Les ennemis télégraphiés

- Chaque ennemi affiche son **intention pour le tour suivant** : les cases visées en rouge, l'effet en icône, l'ordre de passage en chiffre. On ne montre pas tout le combat à l'avance (paralysie d'analyse), seulement le tour suivant ([combat, À faire n°2](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)).
- **Au plus 3 effets** lisibles par monstre (une attaque, un effet de soutien ou de contrôle, un trait passif).
- **L'IA ennemie agit toujours**. Un monstre ne « passe » jamais son tour sans raison affichée.
- **Les intentions réagissent** aux actions de la cordée, de façon déterministe et visible : si un ennemi est poussé hors de portée de sa cible, son intention se recalcule immédiatement selon sa règle de famille (« les bêtes chargent, les humains contournent »), et le nouveau télégraphe s'affiche. Pousser un ennemi pour « casser » son intention est un geste tactique central, à la manière des meilleurs tactiques solo ([tactiques, À faire n°2 et n°3](../../etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md)).
- **Aucun dégât sans parade lisible** : tout ce qui frappe est annoncé, sauf les traits passifs, qui sont affichés en permanence sur la fiche du monstre.
- **Chaque famille enseigne une mécanique** : les rats-poneys enseignent la poussée, les oies la Rancune (focalisation), les huissiers la gestion du Souffle, le lierre le contrôle de zone.

### 4.8 Les Accords

**Règle.** Deux personnages **différents** qui agissent l'un après l'autre sur une **même cible** pendant la **même phase de cordée**, sans qu'un troisième personnage n'ait agi sur cette cible entre les deux, déclenchent un Accord si les **étiquettes** de leurs actions forment une paire du Registre.

- Étiquettes : **[Pose]**, **[Poussée]**, **[Attire]**, **[Marque]**, **[Entaille]**, **[Différé]**, **[Contrat]**, **[Onde]**, **[Échange]**, **[Soin]**.
- Puissance : **pleine** entre deux humains, **demi** quand une Ombre est l'un des deux. Chaque Accord définit explicitement sa version pleine et sa version demi. Il n'y a pas de « demi-étourdissement » ambigu.
- **Accords de terrain** : pour les paires qui commencent par une [Pose] (Mise en bière, Veillée funèbre), la « même cible » est l'**objet ou la zone posés** : le second personnage doit agir contre cet objet (pousser un ennemi dessus) ou dans cette zone (soigner un allié qui s'y trouve), pendant la même phase.
- Un même personnage ne peut pas déclencher plus de 2 Accords par phase.
- Les Accords d'un combat sont comptés dans le récapitulatif et alimentent le Momentomètre.

**Les 10 Accords publics du MVP**

| Accord | Paire (ordre libre sauf mention) | Effet plein (entre humains) | Effet demi (avec une Ombre) |
|---|---|---|---|
| **Mise en bière** | [Pose] d'un objet + [Poussée] de la cible contre cet objet | Cible **étourdie** : elle perd sa prochaine intention | Cible **ralentie** : −2 Pas et son intention passe en dernier |
| **Chœur** | [Onde] + [Onde] | +30 % aux dégâts de la seconde onde et poussée de 1 | +15 % aux dégâts |
| **Scellé** | [Contrat] puis [Entaille] | Les contrats de la cible se déclenchent immédiatement, à 100 % | À 50 % |
| **Faire-part** | [Marque] puis [Entaille] de dos | Le second rend 1 Souffle à son auteur | +10 % aux dégâts |
| **Cortège** | [Attire] + [Poussée] alignées | La cible glisse de 2 cases de plus ; collision : 10 dégâts | 1 case de plus, 5 dégâts |
| **Veillée funèbre** | [Pose] d'une zone + [Soin] dans cette zone | Le soin s'applique à tous les alliés présents dans la zone | À l'allié visé et à un seul autre |
| **Double emploi** | [Contrat] + [Contrat] de deux auteurs | Les deux contrats fusionnent : chacun se déclenche sur la condition de l'autre | Les deux contrats durent 1 tour de plus |
| **Bons procédés** | [Échange] puis [Entaille] | La seconde action ignore la Garde | Garde comptée à moitié |
| **Glas** | [Onde] + [Différé] | Les dégâts différés tombent tout de suite, à 125 % | Tout de suite, à 100 % |
| **Conserve forcée** | [Marque] + [Différé] | La marque est conservée : elle durera 2 tours de plus | 1 tour de plus |

**Les 4 Accords cachés de l'accès anticipé** (ils ne sont pas dans le MVP d'alpha, révision 03 §5.4). Ils ne sont pas dans l'encyclopédie tant qu'ils n'ont pas été découverts. Ils exigent une condition supplémentaire (un trio, un terrain, un état). **Ils sont résolus uniquement côté serveur** : leur règle n'est jamais livrée au client, la prévisualisation ne les annonce pas, et **aucun Clip jouable n'est tiré d'une phase où un Accord caché non découvert pouvait se déclencher** (vérifié par simulation serveur ; test CI : aucun Clip ne contient d'état dépendant de `content-secret`). Une fois découvert, un Accord devient **public** : sa règle passe dans `content`, le client peut la prévisualiser, et les Clips qui la contiennent redeviennent possibles. Le premier groupe qui en déclenche un le **nomme** avec un **gabarit grammatical par langue** (adjectif + nom, accords de genre et de nombre gérés par langue, liste noire de combinaisons générée puis relue une fois), à partir d'une liste fermée de mots validée par l'auteur ; le nom des découvreurs s'affiche en sous-titre. Exemple : « La Valse Lente », découverte par Doña Pepa. L'Accord entre au **Registre des Accords** de Port-Glas avec les noms des découvreurs. Chaque Accord caché est **conçu et validé avant publication par 100 000 combats simulés** : un Accord caché n'est jamais un bug toléré. Exemples internes (secret de conception) :
1. Trois personnages différents enchaînent [Pose] → [Poussée] → [Entaille] sur une cible qui se trouve sur une case d'**eau** : la cible est rabattue si elle a moins de 30 % de Vie.
2. Un **Spectre** lance un Murmure sur une cible qu'un allié vivant frappe ensuite **de dos** : le Spectre est relevé gratuitement.
3. Une cible sous **deux contrats** reçoit une [Onde] : tous les ennemis sous contrat dans un rayon de 3 subissent le contrat le plus fort.
4. Une **cloison de papier** déchirée par une [Poussée] puis traversée par un [Attire] dans la même phase : les ennemis traversés sont marqués et ralentis.

### 4.9 Clauses, Spectre et Murmures

**Les Clauses** sont les réactions tactiques du jeu. Elles remplacent tout réflexe (signal n°13, aucun QTE). Une Clause est un sort qui se **pose** pendant la phase de cordée et se **déclenche seul** pendant la phase adverse quand sa condition est remplie. Exemples : posture d'interposition, contre conditionnel, garde de dos. Une Clause est visible par les alliés et par les spectateurs, mais **pas par les ennemis en PvP** (en PvE, les monstres l'ignorent : ils n'ont pas d'IA de méfiance). Un personnage peut avoir **2 Clauses actives** au plus.

**Le Spectre.** Un personnage qui tombe à zéro de Vie n'est pas mort (la Mort est en grève) : il devient **Spectre** pendant 2 tours.
- Il garde **3 Souffle**, n'a plus de Pas, mais **dérive** d'une case par phase.
- Il dispose de **3 Murmures** propres à sa classe (petits soutiens, voir section 6).
- Il ne peut ni être ciblé ni bloquer une case.
- Un allié adjacent peut le **Rappeler** (3 Souffle) : il revient avec 30 % de Vie. Certains sorts relèvent mieux.
- Au bout de 2 tours sans rappel, le personnage est **en congé** : il quitte le combat mais garde sa part de butin si la cordée gagne.

**La défaite.** Si toute la cordée est en Spectre ou en congé, le combat est perdu. La cordée est renvoyée à la dernière Veillée, sans perte d'XP ni d'objet. Le seul coût est une **usure** légère de l'équipement et la perte du butin du combat. **Révision : réparations gratuites sous le niveau 15, et pendant la première semaine d'un boss ou d'un Échelon nouveau** (tentatives d'apprentissage). Le puits de réparation est réduit à 8-10 % du revenu horaire ; la part retirée passe vers le luxe, la Loge et la Gravure (§12.6). On ne taxe pas l'expérimentation tactique.

### 4.10 Kit, sorts et préparation

- Chaque classe a un **Répertoire de 16 sorts**, dont des Clauses. On en équipe **8 au plus**, hors combat. Le kit est **complet au niveau 30** (signal n°22 : « le jeu commence trop tard »).
- Emplacements actifs : 4 au niveau 1, 5 au niveau 3, 6 au niveau 6, 7 au niveau 10, 8 au niveau 15.
- Sorts débloqués : 6 au niveau 1, puis un nouveau tous les 3 niveaux environ jusqu'à 16 au niveau 30.
- **Armurerie** : 5 préréglages de kit et d'équipement, changeables gratuitement hors combat et pendant les 20 s entre deux combats d'une expédition.
- **Maîtrises** : à partir du niveau 20, chaque sort gagne 2 **variantes** (des choix latéraux, jamais des améliorations pures) débloquées en jouant (section 8).
- **Temps de recharge** : certains sorts puissants ont un délai en tours, affiché. Aucun sort n'a de limite « 1 fois par combat » invisible.

### 4.11 Taille des groupes, mise à l'échelle et rejoindre en cours

- **4 personnages au plus par camp** et par grille (recommandation de l'étude : 4 en PvE, [combat §C](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)).
- **Plafond d'Ombres** : 2 avec 1 humain, 1 avec 2 ou 3 humains, 0 avec 4 humains.
- **Budget de rencontre** : la difficulté se calcule à partir de la puissance de la cordée. Une Ombre compte pour 0,8 personnage. Un humain supplémentaire n'augmente pas la difficulté autant que sa puissance : le groupe humain finit **plus vite**.
- **Rejoindre en cours (Attroupements)** : **un combat est fermé par défaut** (révision : personne n'entre sans y être invité dans un plan tactique en cours). La cordée l'ouvre d'un clic avec le bouton **« Appeler du renfort »** : il devient un Attroupement qui pulse sur la carte. Un humain peut alors y entrer s'il reste une place, au **début de la phase suivante**, sur une case d'entrée. S'il remplace une Ombre, celle-ci se retire avec un salut. Il ne reçoit une ligne de butin qu'après **2 phases jouées** (contre les pique-assiettes). La cordée peut refermer à tout moment.
- **Escouades liées** (après l'accès anticipé) : les grands Attroupements font combattre jusqu'à 4 cordées de 4 sur des **grilles liées** avec une barre de vie commune. Personne n'attend jamais 16 personnes.

### 4.12 Durées cibles

| Type | Durée | Mécanisme qui la tient |
|---|---|---|
| Combat ordinaire (farm) | **2 à 4 min** | Budget de rencontre, fin automatique, phase adverse accélérable |
| Salle de donjon | 4 à 6 min | 3 à 5 ennemis, objectif lisible |
| Boss | **10 à 15 min** | Révision : **le burst passe**. Un groupe optimisé peut sauter une phase s'il fait les dégâts ; il gagne le titre « **Expédié** » et une ligne au classement. Le « sursis » ne s'applique plus qu'aux mécaniques narratives explicites (la Doyenne qui se relève en phase 3, annoncé sur sa fiche). |
| Donjon complet | **35 min au plus** | 4 à 5 salles plus un boss ; point de reprise après chaque salle |
| Expédition en Barque | ~25 min | 3 à 4 combats et un vote |
| Fouille (récolte) | 2 à 3 min | Mini-rencontre à choix (section 12) |
| PvP classé (après le MVP) | 8 à 12 min | Plafond de tours, mort subite |

### 4.13 Un tour complet, exemple commenté

**Situation.** Les Salines, niveau 18. Cordée : **Inès** (Porteuse, humaine, ES), **Tomás** (Pleureuse, humain, PT-BR) et l'**Ombre de Mariela** (Notaire, absente, Testament « Greffière prudente »). En face : un **Huissier de la Ligue** (intention n°1 : *Saisie* sur Tomás, −1 Pas), deux **Rats-poneys** (intentions n°2 et n°3 : *Charge* en ligne vers Inès), un **Clerc** (intention n°4 : bouclier de 20 sur l'Huissier).

| Temps | Qui | Action | Souffle restant | Effet |
|---|---|---|---|---|
| 0:00 | Tous | Lecture des intentions | 6 / 6 / 6 | Les cases de charge des rats sont rouges ; elles traversent la case où Inès veut planter son cercueil. |
| 0:02 | Inès | Réserve la case C7 (ping « je prends ») | 6 | Sa silhouette fantôme s'affiche en C7 chez Tomás. |
| 0:04 | Inès | **Planter** (2) le cercueil en D7, sur la trajectoire des rats | 4 | Le cercueil bloque la ligne de charge. Les intentions n°2 et n°3 se recalculent : les rats contourneront, d'une case seulement. |
| 0:07 | Tomás | **Cri de veuve** (3) sur le Rat-poney A, qui est poussé de 2 cases contre le cercueil | 3 | **Accord : Mise en bière** (plein, deux humains). Le rat A est étourdi et perd son intention. Son de cloche, compteur du Momentomètre +18. |
| 0:09 | Ombre de Mariela | Son Testament, règle 2 : « si un ennemi a une intention qui vise un allié et que je l'ai à portée, alors Clause pénale » sur l'Huissier | 4 | L'Huissier paiera 12 dégâts (15 × 0,8) s'il attaque. |
| 0:11 | Inès | **Coup de couvercle** (3) sur le Rat-poney B, **de dos** (il s'est retourné pour contourner) | 1 | Critique de dos : 17 × 1,5 = 25 dégâts ; le rat est rabattu. |
| 0:12 | Tomás | Veut annuler son Cri : refusé, car Inès a agi après lui. | 3 | La règle d'annulation protège l'enchaînement. |
| 0:14 | Tomás | **Complainte aiguë** (3) sur la zone d'Inès | 0 | Elle sera soignée de 8 au début de chaque tour pendant 2 tours. |
| 0:15 | Inès | Garde 1 Souffle (report) et agite « Prêt » | 1 → 7 au prochain tour | |
| 0:16 | Tomás | « Prêt » | | La phase se termine en 16 s au lieu de 25. |
| 0:16-0:21 | Ennemis | L'Huissier exécute *Saisie* sur Tomás et paie 12 dégâts. Le rat A est étourdi. Le Clerc pose son bouclier. | | Phase adverse en ×2 : 5 s. Les nouvelles intentions s'affichent. |

Bilan : un tour joué en 21 s par trois personnages, contre plus d'une minute en séquentiel. Un Accord plein, un rabat de dos, une Clause de l'Ombre qui punit. Aucun humain n'a attendu.

**Variante solo.** Inès joue seule avec deux Ombres (une Pleureuse et une Notaire). Pas de timer : elle réfléchit 2 minutes. Les Ombres jouent leurs Testaments dès qu'Inès a agi au moins une fois dans la phase, puis Inès peut encore agir pour enchaîner sur elles. Elle peut aussi leur donner un **ordre ponctuel** (un ping « Accord ici » sur une cible : l'Ombre l'intègre comme règle prioritaire pour cette phase) ou les faire attendre (ping « attends »). Mise en bière n'est qu'à demi-puissance : le rat est ralenti au lieu d'être étourdi. Le combat dure 30 % de tours de plus, et le butin est celui d'un seul humain. **Variante Régie** : Inès peut aussi « prendre les fils » de ses deux compagnons et jouer leurs sorts elle-même, coup par coup (§5.8).

### 4.14 Équilibrage

**Principes** (signal n°15, [combat, À faire n°9 et n°10](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)) :
1. **Simulation massive** : le moteur est déterministe (graine + journal de commandes). L'IA à gambits qui joue les Ombres joue aussi le simulateur. Chaque patch est accompagné de **100 000 combats simulés** par rencontre de référence : taux de victoire par classe et par composition, taux d'usage de chaque sort, durée moyenne.
2. **Règles générales plutôt que cas par cas** : budget de caractéristiques par emplacement et par niveau, plafond d'objets d'un même type, plafond de réduction (Aplomb à 50 %, Garde à 40 % *[à calibrer]*).
3. **Petites touches, par le haut d'abord** : on renforce ce qui est sous-joué avant d'affaiblir ce qui domine. On règle un rôle, on ne le supprime jamais.
4. **Préavis d'au moins 2 semaines** dans le message principal, jamais à moins de 2 semaines d'une Promotion ou d'une vente.
5. **Remboursement à 100 %** et réattribution libre pendant 30 jours à chaque changement qui touche un sort, un objet ou une Maîtrise.
6. **PvE et PvP séparés** : coefficients PvP distincts, équipement normalisé en PvP. Un réglage PvP ne touche jamais le PvE.
7. **Seuils publics** : un sort utilisé par plus de 60 % des kits de sa classe, ou une classe au-dessus de 30 % du top 30 d'un classement, déclenche une revue publique. Un taux de victoire simulé hors de la fourchette 45-55 % sur une rencontre de référence déclenche une révision.
8. **Direction votée** : les refontes de direction (pas les correctifs) passent par un sondage, avec un seuil de 70 % et des votants qui ont au moins 10 h de jeu. L'intégrité et l'accessibilité ne se votent pas.
9. **Ombres et humains** : l'écart de rendement horaire entre une cordée de 4 humains et un humain avec 2 Ombres est un indicateur suivi à chaque patch (cible : 2,5 à 3 fois).

---

## 5. Les Ombres et le Testament

### 5.1 Principe

Quand un joueur se déconnecte, son personnage ne disparaît pas. Il devient une **Ombre** : une silhouette noire bordée d'or qui erre dans les lieux qu'il fréquentait. Les présents peuvent la recruter pour un combat, une expédition ou un donjon. Elle joue selon le **Testament** de son propriétaire.

**Instantané immuable.** L'Ombre est un instantané figé du personnage au moment de la déconnexion : kit actif, équipement, Maîtrises, Testament. Elle ne change pas tant que le joueur ne s'est pas reconnecté. Cela simplifie la production (pas de synchronisation en direct) et empêche toute manipulation de l'Ombre pendant qu'elle combat.

**Mise à niveau.** L'Ombre est ramenée au niveau du recruteur par **la même règle générale de budget de caractéristiques** que l'équipement : il n'y a pas de deuxième itemisation. Une Ombre de niveau 52 recrutée par un niveau 12 combat comme un niveau 12, avec les seuls sorts accessibles au niveau 12 et dans la limite des 7 emplacements de ce niveau (choisis dans l'ordre de priorité de son Testament). Une Ombre de niveau 12 recrutée par un niveau 30 est **mise à niveau 30** avec la même règle : le recruteur ne cherche donc pas « la plus forte », il cherche **le meilleur Testament et la classe qui complète sa cordée**.

### 5.2 Garde-fous (D4)

| Règle | Valeur | Raison |
|---|---|---|
| Plafond | 2 Ombres avec 1 humain ; 1 avec 2 ou 3 humains ; 0 avec 4 | Le groupe humain reste la forme normale |
| Efficacité | **80 %** sur les dégâts et les boucliers | Une Ombre aide, elle ne porte pas |
| Soins | Plafonnés à **50 %** de ceux d'un humain du même niveau | Jamais un soutien critique au niveau d'un humain : on évite le soutien joué « comme un bot » qui a vidé le groupe ailleurs (signal n°8) |
| Butin | **Aucune ligne de butin** pour l'Ombre | Le recruteur ne gagne rien de plus qu'en solo |
| Bonus par humain | **+35 % de butin et d'XP pour toute la cordée par humain supplémentaire** (2 humains : ×1,35 chacun ; 3 : ×1,70 ; 4 : ×2,05) | Le groupe humain est 2,5 à 3 fois plus rentable à l'heure, en ajoutant la vitesse |
| Prestige | Glas fêlés et classements de cordée ouverts dès **2 humains**, avec une difficulté supérieure à 2 (révision) ; un **classement « Régie »** distinct (1 humain et ses compagnons) avec ses propres titres | Le prestige humain reste le plus visible, sans recréer le « cherche 2 pour la Doyenne » |
| Accords | À demi-puissance avec une Ombre | La coordination en direct reste un avantage humain |
| Coût | Recruter une Ombre coûte quelques osselets (environ 2 % du revenu horaire du niveau *[à calibrer]*) | Petit puits monétaire, frein au recrutement compulsif |
| Contenu | Tout le contenu non prestigieux est faisable avec des Ombres | Aucun contenu bloqué par le nombre de joueurs |

### 5.3 Le Testament

Le Testament est une liste ordonnée de **6 à 12 règles « si… alors… »** choisies dans une **grammaire fermée**. Il est déterministe et n'utilise aucun LLM. C'est la même IA à gambits qui joue le simulateur d'équilibrage, le repli AFK et les bots de test : un seul effort pour quatre usages.

**Conditions disponibles (extrait)** : allié sous X % de Vie ; ennemi à portée de [sort] ; ennemi qui vise un allié ; ennemi de dos atteignable ; Accord possible avec l'action précédente d'un allié ; cible réservée par un humain ; je suis au contact d'un ennemi ; un allié est Spectre ; ping reçu sur une cible ; tour ≥ N ; aucune autre règle applicable.

**Actions disponibles (extrait)** : lancer [sort] sur [cible : la plus faible, la plus proche, celle qui vise un allié, celle que l'humain a pingée, celle qu'un allié vient de frapper] ; se placer [derrière, à côté, hors de portée de] ; poser [Clause] ; Rappeler un Spectre ; garder le Souffle ; ne rien faire de plus.

**Règles de base, non modifiables** : une Ombre ne prend jamais une case réservée ; elle n'agit qu'une fois que **chaque humain a agi au moins une fois** dans la phase ou a validé (les humains gardent l'initiative du plan), sauf ordre ponctuel ; un ping « attends » la retient jusqu'à la validation ; elle ne déplace jamais une cible réservée par un humain ; elle ne gaspille pas de Souffle sur une action sans effet.

**Exemple : Testament « Greffière prudente » (Notaire)**

| Priorité | Si… | Alors… |
|---|---|---|
| 1 | un humain a pingé une cible « Accord ici » | lancer le sort [Contrat] le moins cher sur cette cible |
| 2 | un ennemi a une intention qui vise un allié et il est à ma portée | Clause pénale sur cet ennemi |
| 3 | un allié est Spectre et adjacent | Rappeler |
| 4 | un ennemi a au moins 2 contrats | Signification sur lui |
| 5 | aucun ennemi à moins de 2 cases de moi | Rouleau sur la ligne qui touche le plus d'ennemis |
| 6 | je suis au contact d'un ennemi | me placer hors de sa portée |
| 7 | sinon | garder le Souffle |

**Testaments-types.** Chaque classe propose 3 Testaments-types écrits par l'auteur. Un joueur qui ne touche à rien a une Ombre correcte. **Validation et note de Testament** (deux étapes distinctes) : à l'enregistrement, un Testament passe **200 combats simulés** de validation (il est refusé s'il boucle, s'il reste inactif plus de 30 % des phases ou s'il plante, 03 §2.2) ; il reçoit ensuite une **note publique** issue de **1 000 combats simulés** sur des rencontres de référence (efficacité, Accords déclenchés, erreurs évitées). Écrire un bon Testament est une compétence reconnue : les Confréries partagent une **bibliothèque de Testaments**.

### 5.4 Ce que gagne le propriétaire

- **Mérites** (monnaie liée au compte) : environ 5 par combat aidé *[à calibrer]*, plafonnés à **300 par période de 7 jours glissants**, avec un report possible jusqu'à 3 périodes (stock maximal 900). C'est la seule valeur de référence (le 02 la cite).
- **Renommée posthume** : un compteur de prestige visible sur la fiche, avec des paliers cosmétiques (liseré argent, puis or, puis « liseré du Registre » animé). Ces liserés sont **uniquement gagnables** : la boutique ne vend aucun liseré (03 §6.3).
- **Remerciements** : un **clic** (un geste choisi dans une liste fermée : coup de chapeau, révérence, poignée de main) du recruteur notifie le propriétaire. Aucun texte libre. Les remerciements d'une absence sont **regroupés** dans une seule carte de retour (jamais 23 notifications), et **seuls les clics humains réels** y sont comptés.
- **Invitations** : quand le propriétaire se reconnecte, le jeu affiche une invitation **seulement si un humain l'a réellement envoyée** (« Inès vous invite »). Sinon, une simple suggestion neutre (« Vous avez déjà combattu avec Inès »). Pas de fausse sollicitation.

### 5.5 La carte de retour (écran)

```
┌──────────────────────── PENDANT VOTRE ABSENCE ─────────────────────────┐
│  Votre Ombre a aidé 23 intérimaires (41 combats, 1 donjon).            │
│  Meilleur moment : « Mise en bière » sur un Rentier, Salines, mardi    │
│  21 h 14 [▶ revoir, 20 s]                                               │
│                                                                        │
│  3 remerciements : Inès (ES), Tomás (PT-BR), Lucie (FR)                │
│  Inès vous invite à grouper ce soir.        [Accepter] [Plus tard]     │
│                                                                        │
│  +187 Mérites (plafond hebdomadaire : 187 / 300)                       │
│  Renommée posthume : 1 240 → 1 412 (palier Argent à 1 500)             │
│                                                                        │
│  Votre Testament : note 71/100. Conseil : votre règle 5 ne s'est       │
│  jamais déclenchée.                          [Ouvrir le Testament]     │
│  Élan accumulé : ×2 sur vos 40 prochaines minutes de combat.           │
└────────────────────────────────────────────────────────────────────────┘
```

### 5.6 Densité honnête : éviter le cimetière

- **Au plus 1 Ombre visible pour 3 humains** dans les rues des hubs. Les autres attendent dans les **Coulisses de l'Agence**, une salle de l'Agence où l'on parcourt toutes les Ombres disponibles (filtres : classe, niveau, langue, note de Testament, Confrérie, amis).
- Les Ombres visibles sont rendues en **ombres projetées sur les murs de papier** (théâtre d'ombres), pas en foule au sol : les humains en couleur dominent toujours l'image.
- Révision : le compteur public n'affiche **que les présents** (« Port-Glas : 143 présents »). Le nombre d'Ombres disponibles ne s'affiche que dans les Coulisses, filtré par niveau et par langue. On ne met pas en vitrine un monde où les absents sont plus nombreux que les vivants.
- **Mesure du « faux social »** : le spike S1 et la porte G1 posent la question « Avez-vous eu l'impression de jouer avec des bots ? » (alerte au-delà de 30 % de oui). Tant que cette mesure n'est pas faite, **les Ombres ne sont pas l'accroche principale** de la communication : on met en avant la Veillée, les Attroupements et la phase de cordée entre humains (03 §9.2).
- **Retraite des Ombres** : une Ombre dont le propriétaire n'est pas revenu depuis 60 jours quitte les rues et ne reste que dans les Coulisses. À 180 jours, elle est archivée et n'est plus recrutable. Le propriétaire est prévenu une fois par e-mail s'il y a consenti.
- Le propriétaire choisit si son Ombre erre, où, et pour qui (amis, Confrérie, tous). Il peut la retirer à tout moment, et choisir de n'afficher que le nom du personnage (jamais le pseudo de compte).

### 5.7 Abus et red team (avant l'alpha)

| Abus | Parade |
|---|---|
| Comptes jumeaux qui recrutent leur propre Ombre pour farmer des Mérites | Révision : on **peut** emmener ses propres personnages (même compte) en Régie, c'est voulu (§5.8). Ils rapportent **0 Mérite** et **0 Renommée** à leur propriétaire. Les Ombres d'un même foyer ou d'un même graphe d'appareils restent recrutables mais rapportent aussi **0 Mérite**. |
| Recrutements en boucle entre deux amis pour remplir les plafonds | Plafond de Mérites par paire recruteur-propriétaire : 20 % du plafond hebdomadaire au plus. |
| Faire perdre volontairement une Ombre | L'Ombre ne perd rien. Une défaite n'affecte pas la note du Testament (elle se calcule en simulation, pas en combat réel). |
| Utiliser l'Ombre de quelqu'un pour le harceler (nom, apparence) | Le propriétaire peut bloquer un recruteur. Un recruteur bloqué ne voit plus l'Ombre. |
| Boost d'un personnage bas niveau par des Ombres hautes | Impossible : l'Ombre est ramenée au niveau du recruteur. |
| Bot qui recrute des Ombres pour farmer seul | Mains absentes (mesure de compte, §4.5), plafonds de butin, revenu horaire du solo avec Ombres inférieur à celui du groupe, détection comportementale. |

### 5.8 La Régie : piloter sa propre équipe (révision)

La demande n°3 de la voix des joueurs est « jouer une équipe dans un seul client » (signal n°8). Les Ombres y répondaient par des IA d'autres joueurs qu'on ne pilote pas. La Régie y répond directement.

- **Principe** : en solo (1 humain), le joueur peut **« prendre les fils »** de 1 ou 2 compagnons et jouer lui-même chacun de leurs sorts et déplacements, comme un marionnettiste. Un compagnon peut être **l'Ombre d'un autre joueur** ou **un de ses propres personnages** (les 6 emplacements gratuits du compte prennent ainsi tout leur sens).
- **Où** : tout le contenu non chronométré : quêtes, Courses, Fouilles gardées, donjons, Barque, Échelons, chaîne des Glas. Toujours en mode Réflexion (sans minuteur).
- **Ce qui ne change pas** (garde-fous D4) : efficacité des compagnons à 80 %, soins à 50 %, Accords à demi-puissance, aucune ligne de butin pour un compagnon, bonus de +35 % réservé aux humains supplémentaires, plafond de 2 compagnons. Un personnage du compte piloté en Régie gagne de l'XP (à 50 %) mais aucun butin ni Mérite.
- **Prestige** : un **classement Régie** distinct (titres « Marionnettiste », Épitaphes propres) ; les Glas fêlés restent accessibles en Régie, avec un taux plus faible et la même pitié affichée.
- **Pourquoi c'est sain** : le multi-compte payant et le multi-fenêtre perdent leur raison d'être, le joueur seul la nuit a **son** équipe, et le groupe humain reste 2,5 à 3 fois plus rentable à l'heure (cible §4.14).
- **Test** : le spike S1 ajoute un **bras D « 1 humain qui pilote 2 personnages »**, comparé aux bras B (cordée humaine) et C (1 humain + 2 Ombres autonomes). Porte : D jugé « agréable » par au moins 60 % et **ne réduisant pas** la part des donjons joués à 2 humains ou plus sous 40 % en alpha. Sinon, la Régie est limitée à 1 compagnon.

---

## 6. Classes

### 6.1 Principes communs

- **Identité forte, peu de sorts** : 16 sorts par classe, 8 actifs (signal sur « énormément moins de sorts », [combat TL;DR](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)).
- **Rôles souples, pas de trinité rigide** : chaque classe a un rôle principal (Rempart, Soutien, Contrôle, Dégâts) et un rôle secondaire. Toute composition de 2 humains doit pouvoir finir le contenu non prestigieux.
- **Silhouette sacrée** : chaque classe se reconnaît en silhouette noire à 48-64 px, testée par le linter d'art (taux de reconnaissance cible : au moins 90 %, spike S2). Le **genre** choisi doit aussi se lire (carrure, coiffe), et aucune silhouette ne reprend un vêtement rituel réel (capuche pointue, cagoule, coiffe religieuse : 02 §8.14).
- **Noms qui disent l'effet** (révision) : chaque sort s'affiche sous un nom fonctionnel (« Prêter 1 Action ») et garde son nom diégétique en sous-titre. Les noms juridiques trop obscurs du Notaire sont remplacés (§6.5).
- **Registres variés** : les classes ne sont pas toutes des métiers funéraires. À l'accès anticipé : deux soutiens et un rempart du deuil (Porteuse, Pleureuse, Embaumeur), un contrôleur procédurier (Notaire), un **artilleur** à distance (Sonneur) et une **lame** de corps à corps issue du crime organisé de papier (Plieur, §6.6).
- **Une mécanique de classe et une seule** : le cercueil, les complaintes, les bocaux, les contrats.
- **Genre libre** : chaque classe existe au féminin et au masculin (la Porteuse ou le Porteur, la Pleureuse ou le Pleureur, l'Embaumeuse ou l'Embaumeur, la ou le Notaire). Les noms ES et PT-BR sont proposés et validés par des natifs.
- **Murmures** : 3 par classe, fixes, utilisables en Spectre seulement.

Notation des tableaux : **S** = coût en Souffle ; **Portée** en cases (« contact » = 1, « soi » = sur soi) ; **Niv.** = niveau de déblocage ; étiquettes d'Accord entre crochets. Les valeurs de dégâts sont données au niveau 20 *[à calibrer]*.

### 6.2 La Porteuse (MVP) : Rempart et contrôle

**Silhouette** : massive, cercueil dressé sur le dos, plus haut qu'elle. **Pas** : 3. **Fantasme** : « Je porte ma propre forteresse. »

**Mécanique : le cercueil.** La Porteuse a deux états. **Chargée** (cercueil sur le dos) : +20 % de Garde, −1 Pas. **Déchargée** (cercueil planté) : +1 Pas ; le cercueil est un obstacle de 60 de Vie qui bloque le déplacement et la ligne de vue, et sert de point d'appui à ses sorts. Un seul cercueil. S'il est détruit, elle le récupère sur le dos au début de son prochain tour avec 30 de Vie.

| # | Sort | S | Portée | Niv. | Effet | Étiquettes |
|---|---|---|---|---|---|---|
| 1 | Planter | 2 | 1-2 | 1 | Plante le cercueil sur une case libre | [Pose] |
| 2 | Coup de couvercle | 3 | contact | 1 | 14-18 dégâts, pousse de 1 | [Entaille] [Poussée] |
| 3 | Reprendre | 1 | contact du cercueil | 1 | Remet le cercueil sur le dos | |
| 4 | Chassé-croisé | 2 | cercueil à 6 cases au plus | 1 | Échange sa place avec le cercueil | [Échange] |
| 5 | Poignées | 2 | soi | 1 | Les alliés adjacents au cercueil gagnent un bouclier de 15 | |
| 6 | Interposition *(Clause)* | 2 | allié à 2 cases | 1 | La prochaine attaque sur cet allié est redirigée vers elle, à −30 % | |
| 7 | Bière en roue libre | 3 | ligne 1-4 | 4 | Pousse le cercueil de 3 cases en ligne ; chaque ennemi percuté subit 12 dégâts et est poussé de 1 | [Poussée] |
| 8 | Épaule solide | 1 | soi | 6 | +1 Pas ce tour (non cumulable) | |
| 9 | Clouer | 2 | 1-3 | 8 | La cible perd 1 Pas à son prochain tour | [Marque] |
| 10 | Dernière demeure | 3 | 1-4 | 11 | Attire la cible de 2 cases vers le cercueil ; si elle le percute, 10 dégâts | [Attire] |
| 11 | Bois dur *(Clause)* | 2 | soi | 14 | Si elle est attaquée de face ce tour, renvoie 30 % des dégâts | |
| 12 | Cortège | 3 | soi | 17 | Elle et les alliés adjacents avancent de 2 cases dans la même direction (ignorent l'Emprise) | |
| 13 | Couvercle rabattu | 4 | ennemi adjacent au cercueil | 20 | La cible est immobilisée 1 tour | [Marque] |
| 14 | Habit de sapin | 3 | cercueil | 23 | Le cercueil gagne 60 de Vie et **provoque** : les ennemis à 3 cases recalculent leur intention vers lui | |
| 15 | Lever le corps | 4 | cercueil | 26 | Éjecte de 2 cases tous les ennemis adjacents au cercueil, 10 dégâts chacun | [Onde] [Poussée] |
| 16 | Garde-dos *(Clause)* | 2 | allié adjacent | 29 | Jusqu'à sa prochaine phase, l'allié ne peut pas être frappé de dos | |

**Murmures** : *Clou rouillé* (1 S : un ennemi perd 1 Pas), *Bois flotté* (1 S : bouclier de 8 sur un allié), *Grincement* (2 S : la cible passe en dernier dans l'ordre ennemi).

### 6.3 La Pleureuse (MVP) : Soutien de zone

**Silhouette** (révision) : **mantille large et lourde, tombant en dôme arrondi jusqu'aux genoux**, et un **grand mouchoir de deuil tenu à bout de bras comme un étendard**. Plus aucun voile pointu : la pointe évoquait la capuche des processions de la Semaine sainte et, en Ombre noire, une cagoule haineuse (02 §8.14). **Pas** : 3. **Fantasme** : « Ma voix change le terrain. »

**Mécanique : les complaintes.** Zones persistantes de 2 tours, **2 actives au plus**. La complainte **grave** affaiblit les ennemis, la complainte **aiguë** soigne les alliés. Les zones peuvent être déplacées ou déclenchées.

| # | Sort | S | Portée | Niv. | Effet | Étiquettes |
|---|---|---|---|---|---|---|
| 1 | Sanglot | 2 | 1-5 | 1 | 10-13 dégâts | [Onde] |
| 2 | Complainte grave | 3 | 1-4 | 1 | Zone en croix de rayon 1, 2 tours : ennemis −20 % de dégâts | [Pose] |
| 3 | Complainte aiguë | 3 | 1-4 | 1 | Zone en croix de rayon 1, 2 tours : alliés soignés de 8 au début de chaque tour | [Pose] [Soin] |
| 4 | Cri de veuve | 3 | ligne 1-3 | 1 | 8 dégâts, pousse de 2 | [Onde] [Poussée] |
| 5 | Mouchoir | 1 | 1-3 | 1 | Soigne de 10 et retire un état | [Soin] |
| 6 | Écho | 2 | une de ses zones | 1 | Déplace la zone de 2 cases | |
| 7 | Trémolo | 2 | 1-4 | 4 | La cible est ébranlée : la prochaine poussée qu'elle subit gagne 2 cases | [Marque] |
| 8 | Voix qui porte *(Clause)* | 1 | soi | 6 | Un ennemi qui entre dans une de ses zones est poussé de 1 | |
| 9 | Larmes de crocodile | 2 | 1-5 | 8 | L'ennemi est soigné de 5 mais **attendri** : il recalcule son intention pour ne pas viser la Pleureuse | |
| 10 | Lamento | 4 | soi, rayon 2 | 11 | 12 dégâts et poussée de 1 depuis le centre | [Onde] |
| 11 | Voile noir | 2 | soi | 14 | Les ennemis la ciblent en dernier ce tour | |
| 12 | Éloge funèbre | 3 | allié 1-4 | 17 | +20 % de dégâts et +1 Souffle au prochain tour de l'allié ; recharge 2 tours | |
| 13 | Silence de mort | 3 | 1-4 | 20 | Zone de rayon 1 : les ennemis dedans ne peuvent pas lancer d'attaque à distance au prochain tour | [Pose] |
| 14 | Gorge nouée *(Clause)* | 2 | allié à 3 cases | 23 | Si l'allié tombe à 0, il est soigné de 20 au lieu de devenir Spectre ; une fois par combat | [Soin] |
| 15 | Point d'orgue | 4 | toutes ses zones | 26 | Chaque zone active applique son effet doublé immédiatement, puis disparaît | |
| 16 | Dernier soupir | 3 | Spectre 1-3 | 29 | Relève un Spectre avec 40 % de Vie | [Soin] |

**Murmures** : *Soupir* (1 S : soigne de 6), *Fredonnement* (1 S : un allié gagne 1 Pas), *Hoquet* (2 S : pousse un ennemi de 1).

**Soin plafonné pour son Ombre** : l'Ombre d'une Pleureuse soigne à 50 % (règle D4). Les soins de la Pleureuse humaine sont la raison la plus visible de préférer un humain.

### 6.4 L'Embaumeur (MVP) : Protection et attrition

**Silhouette** : tablier long, crochets, bocaux à la ceinture. **Pas** : 3. **Fantasme** : « Je mets la douleur en conserve, et je la rends plus tard. »

**Mécanique : les bocaux.** L'Embaumeur **diffère** les dégâts. Sur un allié, les dégâts reçus sont étalés sur les 2 tours suivants et réduits. Sur un ennemi, les dégâts reçus sont stockés puis explosent plus fort. Il dispose de **3 bocaux** (effets [Différé] simultanés au plus), affichés sur sa fiche.

| # | Sort | S | Portée | Niv. | Effet | Étiquettes |
|---|---|---|---|---|---|---|
| 1 | Mise en bocal | 2 | allié 1-3 | 1 | Jusqu'à sa prochaine phase, les dégâts reçus sont différés : 50 % au tour suivant, 50 % au tour d'après, réduits de 30 % | [Différé] |
| 2 | Scalpel | 2 | contact | 1 | 12-15 dégâts ; +50 % si la cible est empoisonnée | [Entaille] |
| 3 | Formol | 3 | 1-4 | 1 | Poison : 6 dégâts par tour pendant 3 tours, cumulable 2 fois | [Marque] |
| 4 | Conserve | 3 | 1-4 | 1 | Les dégâts reçus par l'ennemi ce tour sont stockés et explosent à la fin de sa phase, à 125 % | [Différé] |
| 5 | Bandelettes | 2 | 1-3 | 1 | Allié : bouclier de 20. Ennemi : −1 Pas | |
| 6 | Ouvrir le bocal | 1 | un de ses [Différé] | 1 | Déclenche immédiatement l'effet différé | |
| 7 | Crochet | 3 | ligne 2-5 | 4 | Attire la cible jusqu'au contact | [Attire] |
| 8 | Sels | 1 | allié adjacent | 6 | +1 Souffle ce tour ; une fois par tour | |
| 9 | Préparation *(Clause)* | 2 | soi | 8 | Le premier coup reçu au prochain tour est mis en bocal automatiquement | [Différé] |
| 10 | Saumure | 2 | 1-3 | 11 | Zone de rayon 1 : ennemis −15 % de Garde pendant 2 tours | [Marque] |
| 11 | Inventaire | 1 | 1-6 | 14 | Révèle les intentions de la cible sur 2 tours | |
| 12 | Taxidermie | 3 | ennemi rabattu adjacent | 17 | Crée un pantin : obstacle qui bloque la ligne de vue pendant 3 tours | [Pose] |
| 13 | Embaumement express | 3 | allié 1-3 | 20 | Soigne de 12 tout de suite et de 12 au tour suivant | [Soin] |
| 14 | Fluide de conservation *(Clause)* | 2 | allié à 2 cases | 23 | Si l'allié devait tomber à 0, il reste à 1 et l'excédent passe en différé | [Différé] |
| 15 | Naturalisation | 4 | ennemi sous 25 % | 26 | Immobilisé et intouchable pendant 2 tours ; retire temporairement un ennemi ; inutilisable sur un boss | |
| 16 | Grand bocal | 4 | zone de rayon 1 sur des alliés | 29 | Tous les dégâts reçus par ces alliés pendant la phase adverse sont différés à −40 % ; recharge 3 tours | [Différé] |

**Murmures** : *Odeur de formol* (1 S : un ennemi −10 % de dégâts), *Ficelle* (1 S : bouclier de 8), *Couvercle* (2 S : déclenche un [Différé]).

### 6.5 Le Notaire (MVP) : Contrôle et dégâts conditionnels

**Silhouette** : chapeau haut et étroit, long rouleau qui traîne au sol. **Pas** : 4. **Fantasme** : « Je fais payer à l'ennemi chacune de ses décisions. » **Nom anglais de travail** : *the Executor* (l'exécuteur testamentaire), car un *notary public* américain n'évoque rien ; à valider par la transcréation.

**Mécanique : les contrats.** Le Notaire pose sur les ennemis des **contrats** (3 actifs au plus) : « si tu fais X, tu paies Y ». C'est la classe des réactions programmées et des Clauses. Elle est la plus intéressante à confier à une Ombre, et la plus exigeante à jouer en humain.

| # | Sort | S | Portée | Niv. | Effet | Étiquettes |
|---|---|---|---|---|---|---|
| 1 | Clause pénale | 2 | 1-5 | 1 | Contrat, 2 tours : si la cible attaque, elle subit 15 dégâts | [Contrat] |
| 2 | Coup de tampon | 2 | 1-2 | 1 | 10-13 dégâts ; +1 tour de durée aux contrats de la cible | [Entaille] |
| 3 | Non-déplacement | 2 | 1-5 | 1 | Contrat, 2 tours : si la cible se déplace de plus de 2 cases, 12 dégâts et −1 Pas | [Contrat] |
| 4 | Signification | 3 | 1-5 | 1 | Déclenche immédiatement tous les contrats de la cible, à 75 % | |
| 5 | Rature | 1 | 1-5 | 1 | Retire un état d'un allié ou un bonus d'un ennemi | |
| 6 | Rouleau | 3 | ligne 1-6 | 1 | 12 dégâts à chaque ennemi de la ligne ; traverse les alliés | [Entaille] |
| 7 | Codicille *(Clause)* | 2 | soi | 4 | Le premier ennemi qui attaque un allié à 3 cases reçoit une Clause pénale | [Contrat] |
| 8 | Gage (« Hypothèque ») | 3 | 1-4 | 6 | Contrat : −20 % de Garde ; à sa prochaine attaque, l'allié frappé est soigné de 50 % des dégâts | [Contrat] |
| 9 | Paraphe | 1 | soi | 8 | +1 portée au prochain sort | |
| 10 | Prête-Souffle (« Usufruit ») | 2 | allié 1-4 | 11 | L'allié gagne 1 Souffle au prochain tour, le Notaire en perd 1 | |
| 11 | Verrou d'intention (« Acte authentique ») | 2 | 1-5 | 14 | Verrouille l'intention de la cible : elle ne peut plus en changer, même provoquée ou poussée | [Marque] |
| 12 | Saisie | 3 | 1-4 | 17 | La cible ne peut pas utiliser son effet de soutien ou de contrôle au prochain tour | [Marque] |
| 13 | Exclusivité | 3 | deux ennemis à 4 cases l'un de l'autre | 20 | Contrat, 2 tours : 50 % des dégâts reçus par l'un sont aussi infligés à l'autre | [Contrat] |
| 14 | Exécution testamentaire *(Clause)* | 3 | allié désigné | 23 | Si l'allié devient Spectre, le Notaire frappe automatiquement l'agresseur pour 20 | |
| 15 | Succession | 4 | ennemi rabattu | 26 | Ses contrats sont transférés à l'ennemi le plus proche | |
| 16 | Délai de rétractation | 4 | allié 1-4 | 29 | L'allié revient à sa position et à sa Vie du début de la phase de cordée ; une fois par combat | |

**Murmures** : *Note de bas de page* (1 S : +1 tour à un contrat), *Témoin* (1 S : bouclier de 8), *Mise en demeure* (2 S : un ennemi passe premier dans l'ordre ennemi, ce qui peut casser un enchaînement adverse).

### 6.6 Les classes 5 à 9 : deux à l'accès anticipé, puis une par grande mise à jour (révision)

Révision : le MVP d'alpha garde 4 classes (on prouve une boucle), mais **l'accès anticipé en compte 6**. Le **Sonneur** (artilleur à distance) et le **Plieur** (lame de corps à corps) y entrent pour donner au lancement une classe de dégâts frontale et une classe à distance au fantasme immédiat. Le Passeur et le Médium arrivent à la 1.0, le Croque-Notes ensuite. Toutes les classes sont **gratuites** pour les détenteurs du Contrat, jamais vendues. Chaque nouvelle classe arrive avec son kit complet de 16 sorts ; seuls les sorts signatures sont donnés ici.

**Le Plieur / la Plieuse (accès anticipé) : Dégâts frontaux de corps à corps.** Un « Jaune » repenti, ancien de la guilde clandestine qui fait disparaître les gens en les pliant (02 §3), passé à l'Agence. Registre du polar, pas des pompes funèbres. Silhouette : **cape pliée en accordéon qui forme un éventail d'angles vifs dans le dos**, gants blancs, plioir d'os long comme une dague. Pas : 4. Fantasme : « Je plie l'ennemi en quatre. » Mécanique : les **Plis**. Chaque coup du Plieur ajoute un Pli à la cible (4 au plus, +8 % de dégâts reçus par Pli) ; ses coups de grâce consomment les Plis.

| Sort signature | S | Effet | Étiquettes |
|---|---|---|---|
| Pli net | 2 | Contact : 13-16 dégâts, +1 Pli | [Entaille] |
| Coup de plioir | 3 | Contact : 18-22 dégâts, +1 Pli ; ignore la Garde si la cible a 2 Plis ou plus | [Entaille] |
| Lame de papier | 2 | Ligne 2-4 : 10-12 dégâts, +1 Pli | [Marque] |
| Pas de côté | 1 | Se déplace de 2 cases en ignorant l'Emprise | |
| Mise sous pli | 4 | Contact : consomme tous les Plis, 10 dégâts + 9 par Pli ; si la cible est rabattue, le Plieur récupère 2 Souffle | [Entaille] |
| Origami *(Clause)* | 2 | Le premier ennemi qui l'attaque au contact ce tour le rate, et le Plieur passe dans son dos | |
| Coupe-papier | 3 | 1-3 : saignement d'encre de 6 par tour pendant 2 tours ; la cible ne peut pas être soignée pendant ce temps | [Marque] |
| Rangé dans la serviette | 4 | Contact, ennemi non boss sous 25 % de Vie : la cible est pliée et retirée du combat pendant 2 tours | |

**Le Sonneur (accès anticipé) : Artilleur à distance, ondes.** Silhouette : cloche portée en sac à dos, maillet. Pas : 3. Mécanique : la **Résonance**. Chaque [Onde] du Sonneur ajoute une charge de Résonance sur les cibles touchées (3 au plus). Certains sorts consomment les charges. Portées longues (jusqu'à 7 cases) : c'est la classe qui frappe le plus fort à distance.

| Sort signature | S | Effet | Étiquettes |
|---|---|---|---|
| Tocsin | 3 | Onde en cône de 3 : 10 dégâts, +1 Résonance | [Onde] |
| Volée | 4 | Consomme la Résonance : 8 dégâts par charge, pousse d'autant de cases | [Onde] [Poussée] |
| Bourdon | 2 | Zone de rayon 1, 2 tours : les ennemis qui y commencent leur tour perdent 1 Souffle de leurs capacités (ralentis) | [Pose] |
| Battant *(Clause)* | 2 | Si un ennemi l'attaque au contact, il est repoussé de 2 | |
| Carillon | 3 | Rebondit sur 3 cibles à 3 cases les unes des autres, 9 dégâts chacune | [Onde] |
| Glas sourd | 3 | La cible ne peut plus être soignée ni protégée pendant 1 tour | [Marque] |
| Battue | 2 | Déplace la cloche (objet) ; les ennemis adjacents à l'arrivée subissent 6 dégâts | [Pose] |
| Fêlure | 4 | Double la Résonance de toutes les cibles à 4 cases | |

**Le Passeur (1.0) : Mobilité et repositionnement.** Silhouette : barque portée à l'envers sur la tête, longue perche. Pas : 4. Mécanique : **l'eau**. Le Passeur se déplace dans l'eau sans surcoût, crée des **flaques** (cases d'eau temporaires) et échange les positions.

| Sort signature | S | Effet | Étiquettes |
|---|---|---|---|
| Coup de perche | 2 | 11-14 dégâts à 2 cases, pousse de 1 | [Entaille] [Poussée] |
| Traversée | 2 | Échange la place de deux personnages (alliés ou ennemis) à 4 cases de lui, qui doivent se trouver sur des cases d'eau ou adjacentes à l'eau | [Échange] |
| Crue | 3 | Crée 3 flaques en ligne pour 3 tours | [Pose] |
| Péage *(Clause)* | 2 | Un ennemi qui traverse une flaque perd 1 Souffle de ses capacités et subit 8 dégâts | |
| Naufrage | 4 | Un ennemi sur une flaque est immobilisé 1 tour et perd sa Garde | [Marque] |
| Remous | 3 | Attire tous les ennemis à 3 cases d'une flaque vers celle-ci | [Attire] |
| Rive | 1 | Un allié adjacent à l'eau gagne 2 Pas | |
| Obole | 2 | Le Passeur porte un allié Spectre jusqu'à 4 cases et le Rappelle à 25 % | [Soin] |

**Le Médium (1.0) : Contrôle par l'orientation.** Silhouette : guéridon porté sous le bras, châle à franges. Pas : 3. Mécanique : **la table tournante**. Le Médium **fait pivoter** les personnages. C'est la classe qui expose le dos des ennemis aux critiques de placement, et la plus synergique en cordée.

| Sort signature | S | Effet | Étiquettes |
|---|---|---|---|
| Table tournante | 2 | Fait pivoter une cible de 90° ou 180° | [Marque] |
| Coup frappé | 2 | 10-12 dégâts ; +50 % si la cible a été pivotée ce tour | [Entaille] |
| Esprit frappeur | 3 | Invoque un esprit d'un tour sur une case libre : il frappe pour 8 et bloque la case | [Pose] |
| Séance | 4 | Les 3 ennemis les plus proches pivotent vers le Médium | [Onde] |
| Ectoplasme *(Clause)* | 2 | Le premier coup de dos sur un allié est transformé en coup de face | |
| Planchette | 2 | Révèle et **déplace** l'ordre de passage d'un ennemi (de 1 rang) | |
| Transe | 1 | +1 portée et +10 % de dégâts ce tour ; −1 Pas | |
| Voix d'outre-tombe | 3 | Un allié Spectre peut lancer un sort normal de son kit (coût ≤ 3) au lieu d'un Murmure | |

**Le Croque-Notes (après la 1.0) : Soutien rythmique.** Silhouette : orgue de barbarie en bandoulière, haut-de-forme cabossé. Pas : 3. Mécanique : **la partition**. Chaque Accord déclenché par la cordée ajoute une **note** à sa partition (5 au plus). Ses sorts consomment des notes pour des effets de groupe. Il récompense la coordination humaine plus que toute autre classe.

| Sort signature | S | Effet | Étiquettes |
|---|---|---|---|
| Ritournelle | 2 | 9 dégâts ; +1 note si la cible est sous un effet d'Accord | [Onde] |
| Valse lente | 3 | Consomme 2 notes : tous les alliés gagnent 1 Pas ce tour | |
| Marche funèbre | 3 | Consomme 3 notes : les alliés avancent ensemble de 2 cases dans une direction choisie | |
| Contrepoint *(Clause)* | 2 | Si un allié déclenche un Accord, il récupère 1 Souffle | |
| Refrain | 3 | Répète le dernier effet d'Accord de la phase à 50 % sur une autre cible | |
| Fausse note | 2 | L'ennemi visé exécute son intention avec 1 tour de retard | [Marque] |
| Manivelle | 1 | +1 note ; une fois par tour | |
| Bis | 4 | Consomme 5 notes : chaque allié peut relancer gratuitement un sort de coût ≤ 2 ce tour | |

### 6.7 Compositions de référence

| Cordée | Profil | Usage |
|---|---|---|
| Porteuse + Pleureuse | Le rempart et la voix | Duo de départ le plus robuste, Mise en bière facile |
| Notaire + Embaumeur | Le piège à retardement | Boss lents, attrition, Glas et Scellé |
| Porteuse + Notaire + Pleureuse + Embaumeur | Cordée complète du MVP | Contenu prestigieux, tous les Accords publics accessibles |
| Plieur + Pleureuse | La lame et la voix | Duo offensif de l'accès anticipé : la Pleureuse pousse, le Plieur finit de dos |
| Sonneur + Porteuse + Plieur | Artillerie derrière un rempart | Boss à adds, Échelons de défi |
| 1 humain + 2 Ombres (ou Régie) | Solo accompagné ou piloté | Tout le contenu, en 30 % de tours de plus ; prestige au classement Régie |

---

## 7. Bestiaire, rencontres et quêtes d'exemple

### 7.1 Règles de conception des monstres

- **Au plus 3 effets** par monstre : une attaque, un effet de soutien ou de contrôle, un trait passif.
- **Une famille, un comportement lisible** : les bêtes chargent, les bureaucrates contournent et visent le Souffle, les plantes contrôlent l'espace, les rentiers se protègent derrière leurs porteurs.
- **Personne ne meurt** : un ennemi vaincu est **rabattu**. Il s'effondre en confettis de papier, puis un employé de l'Agence vient le ramasser avec un formulaire (animation de 1 s, accélérable).
- Les **Increvables** sont tout ce qui aurait dû mourir et ne meurt plus : animaux trop vieux, plantes qui refusent l'automne, objets qui refusent l'usure.
- Chaque monstre a une **fiche** générée depuis les données (Nécrologe) : effets, valeurs, intentions possibles, butin et taux affichés.

### 7.2 Bestiaire du MVP (niveaux 1 à 25)

| Monstre | Zone, niveau | Vie | Effet 1 (attaque) | Effet 2 (soutien, contrôle) | Trait passif | Ce qu'il enseigne |
|---|---|---|---|---|---|---|
| **Rat-poney** | Faubourgs, 2-8 | 40 | *Charge* : ligne de 3, 9 dégâts, pousse de 1 | — | *Grégaire* : +10 % de dégâts par rat adjacent | Bloquer une ligne, séparer un groupe |
| **Oie tricentenaire** | Faubourgs, 4-12 | 55 | *Coup d'aile* : cases adjacentes, 8 dégâts, poussée de 1 | *Cri* : une cible à 4 cases perd 1 Pas | *Rancune* : double dégâts contre le dernier qui l'a frappée | Choisir qui frappe ; la Rancune se lit sur la grille |
| **Chat de la dixième vie** | Faubourgs, 6-14 | 35 | *Griffure* : contact, 10 dégâts | *Bond* : saute de 3 cases derrière la cible la plus faible | *Encore une vie* : ignore la première attaque de chaque tour | L'esquive déterministe ; ouvrir avec un petit coup |
| **Lierre increvable** | Faubourgs, 8-15 | 70 | *Étreinte* : la cible adjacente est immobilisée 1 tour | *Pousse* : transforme une case adjacente en lierre (obstacle) | Immobile ; ne peut pas être poussé | Contrôle de zone ; jouer contre le terrain |
| **Pigeon-huissier** | Faubourgs et Salines, 10-18 | 30 | *Coup de bec* : 7 dégâts à 2 cases | *Saisie* : la cible perd 1 Souffle au prochain tour | *Volant* : ignore les obstacles en déplacement | Protéger le Souffle des alliés clés |
| **Huissier de la Ligue** | Salines, 14-22 | 80 | *Exploit* : 12 dégâts, +6 si la cible a dépensé tout son Souffle ce tour | *Saisie* : −1 Pas | *Appel aux renforts* : au tour 3, un Clerc arrive s'il reste debout | Garder du Souffle ; prioriser une cible avant un compte à rebours |
| **Clerc de la Ligue** | Salines, 14-22 | 45 | *Tamponnage* : 6 dégâts | *Pièce justificative* : bouclier de 20 sur un allié | *Fuyard* : recule de 2 cases s'il est au contact en début de tour | Tuer le soutien d'abord ; pousser vers les murs |
| **Anguille centenaire** | Salines, 15-24 | 60 | *Happe* : attire la cible de 3 cases dans l'eau | *Engloutir* : échange sa place avec une cible dans l'eau | *Aquatique* : n'existe que sur les cases d'eau, +30 % de Garde dans l'eau | Lire les cases d'eau ; jouer loin des rives |
| **Saunier éternel** | Salines, 16-25 | 90 | *Râteau* : 2 cases en ligne, 11 dégâts | *Sel aux yeux* : la cible a −2 de portée 1 tour | *Croûte* : +20 % de Garde tant qu'il n'a pas bougé | Le faire bouger avant de frapper |
| **Héritier enragé** (quête) | Toutes, 5-25 | 65 | *Revendication* : charge la cible qui a le plus de Souffle restant | *Contestation* : annule un bouclier | *Mauvais perdant* : +20 % de dégâts sous 50 % de Vie | Dépenser son Souffle avant la fin de phase |
| **Phalène des bougies** | Pension, 18-25 | 25 | *Frôlement* : 5 dégâts | *Mouchage* : éteint une lanterne (case Lumière) | *Nuée* : arrive par groupes de 3 | Protéger les cases Lumière |
| **Rentier en chaise à porteurs** (élite) | Salines, 20-25 | 160 | *Pluie de pièces* : zone de rayon 1 à 4 cases, 10 dégâts | *Porteurs* : 2 porteurs adjacents le déplacent de 2 | *Inertie* : +50 % de Garde de face, ne peut pas être poussé | Frapper de dos ; neutraliser les porteurs |

### 7.3 Le boss nommé du MVP : la Doyenne Ernestine Pérenne

**Lieu** : la **Pension des Tilleuls**, maison de retraite de luxe de la Ligue des Éternels (donjon niveau 20 à 25, 4 salles et la Doyenne, 30 à 35 min).
**Fiction** : Ernestine a 312 ans. Elle a enterré onze maris, qui ne sont d'ailleurs pas morts, et elle refuse de céder sa chambre avec vue. Ses héritiers ont engagé l'Agence pour « faire valoir leurs droits ». Elle a engagé de son côté une armée de phalènes et un notaire véreux.
**Arène** : 14 × 14, quatre lanternes (cases Lumière), deux cloisons de papier, un piano à queue (obstacle).

| Phase | Seuil | Intentions caractéristiques | Ce qu'il faut faire |
|---|---|---|---|
| **1. Le thé de cinq heures** | 100 → 65 % | *Service en porcelaine* (zone en croix, 14 dégâts) ; *Sonnette* : appelle 3 phalènes au tour pair | Éteindre la sonnette en la poussant hors de portée de sa canne (Mise en bière contre le piano) ; protéger les lanternes |
| **2. La lecture du testament** | 65 → 30 % | *Clause d'exhérédation* : marque un personnage, qui ne peut plus être soigné pendant 2 tours ; *Notaire véreux* (adjoint, 80 de Vie) qui pose des contrats sur la cordée | Rabattre le notaire véreux d'abord ; la Notaire de la cordée peut transférer ses contrats (Succession) |
| **3. Le refus de partir** | 30 → 0 % | *Accroché à la vie* : la Doyenne pivote toujours face au personnage qui l'a frappée en dernier ; *Coup de canne* qui pousse de 3 | Alterner les frappes pour exposer son dos ; le Médium et les Accords de flanc brillent ici |

- **Burst** : un groupe optimisé peut sauter une phase (titre « Expédié », §4.12). Seule exception narrative, affichée sur la fiche : en phase 3, la Doyenne « refuse de partir » une fois (elle se relève à 10 %). Durée visée : 10 à 15 min.
- **Butin** : matériaux de la Pension, plan de fabrication de l'équipement « Tilleul » (palier 20-25), un **objet nommé** unique et latéral (la *Tasse de la Doyenne* : une fois par combat, un allié adjacent rejoue sa dernière Clause ; table publique, pitié affichée, accessible aussi en solo à un taux plus faible), et le **Glas du Port fêlé** (section 9) pour les cordées d'au moins 2 humains, avec la table publique et la pitié affichées.
- **Variante hebdomadaire** : chaque semaine, un **mutateur** généré hors ligne et validé par simulation (exemples : « les lanternes s'éteignent seules au tour 4 », « le notaire véreux arrive dès la phase 1 »). Le mutateur est annoncé le lundi, jamais pendant une tentative ([idée 6.8, SECRETS §6](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).

**Le second donjon de l'accès anticipé : le Pressoir de la Ligue** (Vergers, niveaux 30 à 35, 4 salles, 30 à 35 min). Boss : **le Grand Pressoir**, machine de la Ligue qui presse tout ce qui ne meurt pas pour en tirer un « élixir de jouvence ». Une vis géante descend d'un cran par tour sur une zone annoncée ; les fruits qu'on pousse dans la cuve l'enrayent ; en phase 3, des rentiers ivres d'élixir se jettent dans la mêlée (horreur douce : ils ne vieillissent plus mais ne sentent plus rien). Butin : équipement « Vendange » (palier 30-35), objet nommé, **Glas des Vergers fêlé**.

**Les Échelons (mode défi rejouable, accès anticipé).** Chaque donjon et chaque boss existent en **10 Échelons** de difficulté croissante (mutateurs cumulés, ennemis à Vie et dégâts majorés sans inflation des nombres : au plus +60 % à l'Échelon 10). Les Échelons sont ouverts à toutes les compositions, Régie comprise, avec des classements séparés (cordée humaine, Régie) et à **équipement libre** à côté des classements à équipement normalisé. Récompenses : titres, apparences d'équipement, objets nommés, jamais de puissance supérieure à celle du palier.

### 7.4 Objectifs de combat (variété sans nouveaux monstres)

| Objectif | Règle | Exemple |
|---|---|---|
| **Rabattre** | Mettre tous les ennemis hors combat | Le farm ordinaire |
| **Escorter** | Une Âme égarée doit atteindre une case de sortie ; elle avance de 2 cases par tour selon une intention affichée | « Joachim, 211 ans, veut voir la mer une dernière fois » |
| **Tenir** | Garder une case pendant N tours | Défendre l'étal d'un marchand des Halles contre les huissiers |
| **Sceller** | Interagir (2 Souffle) avec 3 cases de scellé réparties sur la carte | Fermer les soupiraux d'une cave pleine de rats-poneys |
| **Saisir** | Rabattre une cible précise qui fuit, avant N tours | Rattraper l'oie de la Comtesse |
| **Succession** | Trois factions sur la grille ; la cordée choisit qui aider pendant le combat | Une succession qui tourne au massacre (7.5) |

### 7.5 Quêtes d'exemple

**Règles de quête** (« difficile oui, pénible non », signal n°11) : chaque quête dit où aller ; aucune quête sans destination ; dialogues réversibles tant que la quête n'est pas rendue ; aucun combat de groupe dans une quête solo ; ressources de quête instanciées ; aucun passage payant ni prérequis de classe ou de métier ; progression de quête partagée par le compte.

**« La Succession Bréhaut »** (Faubourgs, niveau 9, 20 min). Le vieux Bréhaut a « légué » sa maison à ses quatre enfants immortels, qui se battent depuis 140 ans pour la cave à vin. L'Agence vous envoie « régler la succession ». Trois combats courts, puis un combat **Succession** où les quatre héritiers se battent entre eux et contre vous. Le joueur choisit pendant le combat quel héritier protéger (sa réputation auprès de la Ligue ou des Faubourgs change). Fin : le seul héritier raisonnable vend la maison à l'Agence. Révision (aucun phasage) : la conséquence est **collective ou personnelle, jamais un monde différent par joueur**. Collective : chaque succession réglée compte pour le serveur, et quand la communauté en a réglé un nombre fixé (normalisé par humain actif), la **Veillée Bréhaut** ouvre **pour tout le monde** dans les Faubourgs. Personnelle : le joueur reçoit le **trophée de la cave Bréhaut** pour sa Loge et une **Épitaphe** (« Exécuteur testamentaire »).

**« Joachim veut voir la mer »** (Salines, niveau 17, 15 min, mélancolique). Escorte d'une Âme égarée qui vieillit depuis 211 ans et ne se souvient plus de la mer. Pas de choix moral, un seul combat d'escorte, et un dialogue final écrit par l'auteur sur ce que serait une vie qui ne finit pas. Récompense : un cosmétique gagnable (un coquillage de papier à la ceinture) et une page du Nécrologe.

**« Rabattre l'Oie de la Comtesse »** (Faubourgs, niveau 6, 10 min, comique). La Comtesse de Longuemine veut récupérer son oie, qui a 300 ans, une rancune assortie et un avocat. Combat **Saisir** : l'oie fuit de 3 cases par tour, sa Rancune double ses dégâts contre le dernier qui l'a frappée. Leçon cachée : on apprend à faire tourner les frappes entre alliés.

**« Le Glas du Port »** (chaîne de 12 quêtes, niveaux 5 à 25). Fil rouge du MVP : retrouver la première des Sept Glas sous Port-Glas. Elle traverse les deux zones, la Pension des Tilleuls et un combat final contre la Doyenne. Toute la chaîne est faisable en solo avec 2 Ombres ou en Régie (socle garanti) ; la version fêlée se gagne contre la Doyenne en cordée de 2 humains ou plus (difficulté majorée à 2), ou en Régie à un taux plus faible avec la même pitié affichée.

**Courses de l'Agence** (contrats répétables) : générées depuis des gabarits (zone × objectif × Âme égarée × complication), toujours en 1 à 4 combats, avec une ligne de dialogue écrite par l'auteur par gabarit. Pas de texte généré par IA.

---

## 8. Progression

### 8.1 Verticale courte

- **Niveau maximal : 60.** Il est atteint en **10 à 12 semaines à 5 h par semaine** (environ 50 à 60 h), une fois les 6 régions ouvertes ([rétention, contrat de temps](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)).
- **Courbe** *[à calibrer]* : niveaux 1-10 en 2 h 30 ; 10-25 en 12 h ; 25-40 en 15 h ; 40-60 en 25 h.
- **Plafond au lancement de l'accès anticipé : niveau 35** (Port-Glas et **3 zones**, révision). Environ 30 h de progression payante après la porte gratuite, 2 donjons, 2 boss nommés, 10 Échelons par boss, et l'endgame de la section 9. Chaque grande mise à jour de région relève le plafond et touche **au moins deux tranches de niveau** (Loi 7, signal n°22).
- **Une seule roadmap**, identique dans les trois documents (03 §5.1). Cadence cible : **une région tous les 6 à 9 mois**, recalculée à partir du débit mesuré pendant l'accès anticipé (assets, texte, simulations, temps humain). **Aucune date n'est publiée** au-delà de la mise à jour suivante. **Les 6 régions, le niveau 60, la quête des Sept Glas et la Grande Négociation sont inclus dans le Contrat** (charte, 03 §6.4) ; les extensions payantes éventuelles n'ajoutent que du contenu hors de cet arc (régions X1 à X4).

| Région | Niveaux | Ouverture prévue (interne, jamais publiée comme date) | Fiction |
|---|---|---|---|
| **Les Faubourgs** (porte gratuite) | 1-15 | MVP d'alpha, puis accès anticipé | Jardins ouvriers trop vieux, rats-poneys, oies rancunières, héritiers |
| **Les Salines** | 13-25 | Accès anticipé (sept. 2028) | Marais salants de la Ligue, sauniers éternels, anguilles centenaires |
| **Les Vergers de l'automne refusé** | 22-35 | Accès anticipé (sept. 2028) | Arbres qui refusent de perdre leurs feuilles, fruits immortels et blets |
| **La Ville-Rente** | 32-45 | 1.0 (cible sept. 2029) | Quartier fermé de la Ligue des Éternels, satire de la rente |
| **Les Hospices infinis** | 42-55 | 1.0 + 6 à 9 mois | Ce que devient un hôpital quand personne ne guérit ni ne meurt |
| **Le Clocher sans fond** et le Piquet | 52-60 | 1.0 + 12 à 18 mois | Le bureau désert de Madame, la Mort |

L'ordre des régions 4 et 5 peut être inversé par l'**Allégeance** gagnante du trimestre (§13.3) parmi celles qui sont prêtes : le monde grandit parce que les joueurs l'ont conquis.

### 8.2 Pas d'inflation des nombres

- Vie de base : 100 au niveau 1, environ 240 au niveau 60 (contre des multiplications par 20 ou plus dans le genre).
- Dégâts d'un sort de base : 10 à 14 au niveau 1, 24 à 32 au niveau 60.
- **Les nombres restent à deux chiffres.** Un combat se lit d'un coup d'œil, et un personnage de niveau 30 reste utile à côté d'un niveau 60 grâce au niveau synchronisé.

### 8.3 Équipement

- **8 emplacements** : couvre-chef, habit, ceinture, chaussures, arme, deux breloques, **relique** (réservée aux Glas).
- **Budget de caractéristiques** par emplacement et par niveau, défini par une règle générale publiée : un objet de niveau N a un budget B(N), réparti entre les cinq caractéristiques et au plus un effet spécial.
- **Paliers tous les 10 niveaux.** Un objet d'un palier reste viable au palier suivant (perte d'environ 15 % de budget). On n'est jamais obligé de tout jeter.
- **Le meilleur équipement de base vient de la fabrication.** Le combat fournit des **composants rares**, pas des objets finis ([économie §D](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)).
- **Objets nommés** (révision, la joie du drop rare) : chaque boss et chaque élite nommée a 1 à 3 **objets uniques à effet latéral** (jamais plus puissants qu'une pièce fabriquée, mais différents : « La Tasse de la Doyenne », « Le Râteau du contremaître »). Table publique, pitié affichée, accessibles en solo et en Régie à un taux plus faible. Échangeables une fois, puis liés.
- **Équipement visible simplifié** (production, 02 §9.7) : une pièce d'équipement change la **coiffe**, le **dos** (cape, voile, accessoire) et les **couleurs** de la marionnette ; le reste de la silhouette appartient à la classe. On évite la matrice classes × corpulences × genres × pièces.
- **Panoplies** : 2 à 4 pièces d'une même famille donnent un bonus latéral (exemple, panoplie « Tilleul » : +1 portée aux sorts de [Soin]). Jamais plus de +10 % de puissance brute.
- **Gravure** (amélioration à risque, lisible) : on grave une inscription sur un objet pour réorienter son budget. Chaque tentative affiche sa probabilité de réussite, de demi-réussite et d'échec. L'échec consomme des matériaux mais **ne détruit jamais l'objet**. Une pitié visible garantit la réussite au bout de N échecs. C'est le puits « jeu de risque » préféré des joueurs, sans la ruine d'un objet de 300 heures.
- **Équipement visible par pièces** sur la marionnette de papier : chaque pièce change la silhouette sans casser la reconnaissance de la classe (linter d'art).
- **Signature du fabricant** : chaque objet fabriqué porte le nom de son fabricant et son historique (réputation et traçabilité anti-RMT).

### 8.4 Progression horizontale, à l'échelle du compte

| Système | Ce que c'est | Ce qu'il donne | Jamais |
|---|---|---|---|
| **Maîtrises** | 2 variantes par sort, débloquées en jouant (exemple : *Planter en biais*, portée 3 mais pas de bouclier ; *Planter lourd*, 8 dégâts à l'impact) | Des choix latéraux, des builds | Une variante strictement meilleure |
| **Nécrologe** | Bestiaire-collection : chaque monstre rabattu, ses 3 effets, ses intentions, ses taux | Titres, cosmétiques de collection, connaissance | Un bonus de dégâts contre une famille |
| **Épitaphes** | Titres gagnés par des actes (« A relevé 100 Spectres », « Premier à nommer un Accord ») | Prestige visible, gravé au Mur des Épitaphes pour les premiers | Une épitaphe achetable |
| **Herbier des défunts** | Collection de recettes de fabrication | Recettes rares, signature | |
| **Renommée posthume** | Compteur de l'aide apportée par son Ombre | Paliers de liseré | Une influence sur le butin |
| **Métiers** | Partagés par le compte | Fabrication, récolte | Un métier lié au personnage |
| **Progrès de quête** | Partagé par le compte | Un nouveau personnage ne refait pas 100 quêtes | |
| **Familiers de papier** (accès anticipé) | Des Increvables apprivoisés à la Consigne : rat-poney nain, oison tricentenaire, chat de la onzième vie, phalène de poche… 24 au lancement, gagnés par quêtes, Fouilles, Échelons et Chantiers | Un compagnon qui suit le personnage hors combat, réagit aux émotes, a ses propres gags muets et un **effet latéral** (trouver un objet de décoration en Fouille, annoncer un Attroupement proche). Collection dans le Nécrologe | Un bonus de combat |
| **La Loge personnelle** (accès anticipé) | Une **chambre de bonne** dans les combles de Port-Glas, instance personnelle décorable (meubles fabriqués, trophées de boss, objets nommés exposés, affiches de Chantiers) qu'on peut ouvrir à ses amis et à sa Confrérie | Un lieu à soi, à montrer ; le puits « luxe » de l'économie | Une modification du monde partagé |
| **Montures** (accès anticipé) | Le **rat-poney sellé** (la pancarte « INTERDIT DE MONTER » trouve enfin sa chute), gagné par une quête de dressage, puis des variantes gagnées en jeu (oie de trait, barque à roulettes) | +30 % de vitesse hors combat, apparence | Un effet en combat ; une monture vendue |
| **Rituel d'Association** (accès anticipé) | Un « contrat d'association » entre deux personnages, scellé à l'Agence devant témoins (cérémonie, emote de couple, titre commun, Ombres recrutables ensemble) | Le rituel de couple ou d'amitié que le genre a toujours eu | Un bonus de puissance |

### 8.5 La quête ultime : les Sept Glas

Les Sept Glas sont les cloches de la Mort, tues depuis la grève et dispersées dans le monde. Chaque Glas est une **relique** (emplacement dédié) avec un effet **horizontal** fort mais budgété : il change la façon de jouer, pas la puissance brute.

| Glas | Région | Effet de relique (socle) | Variante fêlée (prestige) |
|---|---|---|---|
| **Glas du Port** | Faubourgs et Salines | Une fois par combat, une réservation de case dure aussi pendant la phase adverse (les ennemis ne peuvent pas y entrer) | Apparence fêlée, son de cloche personnel, Épitaphe, et la même réservation sur 2 cases |
| **Glas des Vergers** | Vergers | Le premier Accord de chaque combat rend 1 Souffle aux deux auteurs | Variante fêlée : vaut aussi pour le deuxième Accord |
| **Glas des Rentiers** | Ville-Rente | Les contrats et marques posés par le porteur durent 1 tour de plus | |
| **Glas des Hospices** | Hospices | Un Spectre de la cordée garde 1 Pas | |
| **Glas des Marées** | Salines (réouverture) | +1 Pas sur les cases d'eau et immunité à l'attirance hors de l'eau | |
| **Glas du Silence** | Clocher | Le porteur voit les intentions ennemies sur 2 tours | |
| **Glas du Dernier Mot** | Clocher | Une fois par combat, annuler une action même si un allié a agi après | |

- **Socle garanti par une chaîne de quêtes**, faisable en solo avec Ombres. Personne n'est privé de la quête ultime par manque de groupe ou de chance.
- **Variante fêlée** lâchée par les **boss nommés** de chaque région, pour les cordées d'**au moins 2 humains** (difficulté majorée à 2 humains), et en Régie à un taux plus faible (révision). **Une variante fêlée obtenue dans une cordée dont un membre a été payé via le Tableau des Offices pour ce boss n'est pas créditée** au classement ni au Mur des Épitaphes : le portage payé ne donne pas de prestige. **Table publique** (multiplicateurs compris), **pitié affichée** (garantie au bout de N victoires, compteur visible), **jamais sous 1 % sans pitié**, seuil d'alerte fixé avant la mise en ligne (signal n°12 : un drop rare trop fréquent le premier jour puis invisible a été la faute documentée).
- **Les premiers porteurs** de chaque Glas, socle et fêlé, sont gravés au **Mur des Épitaphes** de Port-Glas.
- **La Grande Négociation** : réunir les Sept Glas ouvre le combat final contre **Madame**, déléguée syndicale de la Mort, puis un **vote collectif borné** (section 13). Elle arrive avec le Clocher sans fond, sans date publique, et elle est **incluse dans le Contrat**.

### 8.6 Respec, rattrapage et retour

- **Changer de kit et de Maîtrises : gratuit et instantané** hors combat (armurerie).
- **Changer de répartition d'équipement** : gratuit au début de chaque saison et à chaque changement d'équilibrage qui touche le personnage.
- **Mode reprise** après 30 jours d'absence : résumé des changements, respec gratuit, quête de retour, mise à niveau de l'équipement du palier précédent, Élan plein.
- **Rattrapage** : les Mérites achètent des composants de palier précédent à prix fixe. Un retardataire rattrape un palier en 3 à 5 heures.

---

## 9. Endgame

Il n'y a pas de « vrai jeu » réservé au niveau maximal (signal n°22). L'endgame est une **somme d'activités** disponibles dès le niveau 25 et qui suivent ensuite le plafond. Révision : l'accès anticipé est conçu pour qu'un vétéran qui joue 10 h par semaine ait **au moins 3 mois d'objectifs** avant la première région suivante (mesuré en alpha : « heures de jeu payant avant épuisement », porte G2).

| Activité | Format | Humains requis | Récompense | Cadence |
|---|---|---|---|---|
| **Chaîne des Glas** (socle) | Quêtes et combats scénarisés | 1 (Ombres ou Régie possibles) | Relique du Glas, Épitaphe | Par région |
| **Glas fêlés** | Boss nommé + tentatives classées | **2 au moins** (Régie à taux réduit) | Variante fêlée, classement | Jetons classés hebdomadaires cumulables 3 semaines |
| **Échelons** | 10 paliers de difficulté par donjon et par boss | 1 à 4 | Titres, apparences, objets nommés | Permanent, nouvel Échelon chaque trimestre |
| **Classements** | Tentatives sur les boss, à **équipement normalisé** et à **équipement libre** ; tableaux « cordée » et « Régie » séparés | 1 à 4 | Rang, titre de saison, Épitaphe des premiers, titre « Expédié » | Hebdomadaire |
| **Expéditions en Barque** | 3 à 4 combats et vote de profondeur | 1 à 4 | Matériaux, prime de profondeur | Libre ; rendements dégressifs sur 7 jours, jamais sous 50 % (§12.4) |
| **Attroupements** | Combats ouverts par « Appeler du renfort » | 1 à 4 par grille | Butin normal, Mérites de renfort | Sur la carte |
| **Chantiers de la Grève et Allégeance** | Objectifs du serveur disputés entre l'Agence et le Syndicat (§13.3) | Tous | Quartiers de Port-Glas aux couleurs du camp, ordre des régions 4-5, cosmétiques, contributeurs tirés au sort | Hebdomadaire, bilan mensuel |
| **Variantes hebdomadaires de boss** | Mutateurs validés par simulation | 1 à 4 | Composants rares | Hebdomadaire |
| **Nuit des Testaments** | Tournoi asynchrone d'Ombres résolu la nuit, équipement normalisé | 0 (le Testament joue) | Titres, Renommée, replays | **Hebdomadaire** (nuit du samedi au dimanche) |
| **Arène 2v2 « Prud'hommes »** (accès anticipé) | PvP classé normalisé, planification simultanée (§13.2) | 2 | Titres, cosmétiques, points d'Allégeance | Saisons |
| **Tableau des Offices** | Services entre joueurs | 1+ | Osselets, réputation | Libre |
| **Collection** | Nécrologe, Herbier, Épitaphes, familiers, montures, Loge, cosmétiques gagnables | 1 | Prestige, décoration | Libre |
| **Caveau de Confrérie et Guerre des Caveaux** (EA + 6 mois) | Crypte gardée par les Ombres de la Confrérie, attaquée par les autres Confréries ; classement saisonnier | Confrérie | Butin tiré d'un robinet mondial, rang de Confrérie | Saisonnier |
| **Arène 4v4** (1.0) | Mêmes règles, files solo et équipe séparées | 4 | Titres, cosmétiques | Saisons |
| **Saisons** (après M+3 de l'accès anticipé) | 8 à 12 semaines, mutateur | 1+ | Prestige rapatrié | Trimestrielle |

### 9.1 Le Caveau de Confrérie et la Guerre des Caveaux (EA + 6 mois)

Une Confrérie aménage une crypte de 3 salles sur des gabarits et la fait garder par les **Ombres de ses membres**, avec leurs Testaments. Les autres cordées la visitent. **Guerre des Caveaux** (révision, le conflit de guildes) : chaque semaine de saison, les Confréries attaquent les Caveaux des Confréries de leur rang ; une victoire rapporte des points de rang, une défense réussie aussi. Le classement saisonnier donne une bannière sur le quai et une place au Mur des Épitaphes. Jamais de pillage de biens : seuls le rang et la gloire changent de mains.
- Le butin des visiteurs est tiré d'un **robinet mondial** (le Caveau ne crée pas de richesse propre, pour éviter les fermes de Caveaux).
- Chaque Caveau est **certifié par simulation** avant publication : il doit être battable par une cordée de référence dans 40 à 70 % des cas.
- La Confrérie gagne de la Renommée et des cosmétiques de Caveau selon le nombre de visites et le taux de réussite (un Caveau impossible ne rapporte rien).
- Pas de texte libre ni d'image importée dans un Caveau : seulement des pièces et des gabarits.

### 9.2 La première saison : « La Mort reprend du service »

Après M+3 de l'accès anticipé, et seulement si le monde permanent retient (J30 de la cohorte fondatrice au moins à 25 %).
- **Durée** : 10 semaines, 15 à 25 h de contenu, date de fin annoncée au jour 1.
- **Mutateur** : la Mort a repris le travail pour la saison. Le **KO est définitif** pour les **personnages de saison**. Un personnage de saison qui tombe en congé est retiré de la saison (il rejoint le Mur des Épitaphes de la saison). Le monde permanent n'est jamais touché.
- **La carte se resserre avec la population** : quand la population active de la saison baisse, des zones de saison se ferment (avec un événement de fermeture), pour garder la densité.
- **Rapatriement** : à la fin, le personnage de saison est **converti** en personnage permanent (aucune perte), et le prestige est rapatrié : cosmétiques, titres, Épitaphes. **Jamais de puissance.**
- **Mêmes règles de confort** que le monde permanent : aucune quotidienne, aucun achat.
- **Frontière économique** (révision) : les personnages de saison commercent dans des **Halles de saison** séparées, avec une monnaie de saison qui ne sort jamais de la saison ; à la fin, elle se convertit uniquement en cosmétiques. Rien ne passe des personnages de saison vers les Halles permanentes : pas d'inflation importée, pas de RMT par comptes saisonniers jetables. Les personnages de saison vivent dans la même base (licence à une seule instance, 03 §1.4) mais dans des tables séparées.

---

## 10. Monde et format MMO

### 10.1 Format : MMO-léger, un seul monde

- **Un shard logique unique**, découpé en **canaux dynamiques** par carte (plafond d'environ 60 personnages visibles par carte, un canal supplémentaire s'ouvre au-delà). Le placement est pondéré par la langue, les amis, la Confrérie et les personnes « déjà croisées » ([architecture sociale, structure du monde](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).
- **Infrastructure prête pour ×5** la population attendue. **Aucun nouveau serveur permanent, aucune fusion**, jamais (T20).
- **Combats instanciés**, **visibles sur la carte** (une bulle de papier au-dessus du groupe), **fermés par défaut** et **rejoignables seulement quand la cordée appelle du renfort** (§4.11). Le spectacle de la Lucarne arrive à la 1.0 et seulement pour les joueurs qui y ont adhéré (§11.2).
- **Cartes à transitions courtes** au MVP (chargement de moins de 1 s entre cartes adjacentes). L'exploration continue sans transition ne sera développée que si un spike la valide (64 % sur 682 votants auto-sélectionnés : juste sous le seuil, [VOIX §2](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).
- **Taille du monde calée sur l'heure creuse** : environ 1 carte de contenu active pour 8 joueurs connectés à l'heure creuse (règle de l'étude). À l'accès anticipé, avec 3 zones, on vise 10 à 12 cartes de contenu par zone, et pas davantage.

### 10.2 Les hubs

**Port-Glas** (la capitale, gratuite) :
- **Le Quai** : arrivée, Barque, foule. Le lieu de la première image.
- **La Veillée** : feux de camp où l'outil de groupe est **local** (on voit les gens assis autour du feu).
- **L'Agence d'Intérim du Trépas** : Courses, recrutement d'Ombres, et les **Coulisses** (salle de toutes les Ombres disponibles).
- **La Barque** : transport partagé et visible vers les zones et les expéditions.
- **La Grande Lucarne** (1.0) : un écran de théâtre d'ombres qui diffuse les combats les plus chauds du serveur, avec l'accord de leurs joueurs (section 11).
- **Les combles** : l'accès aux Loges personnelles (§8.4).
- **Le Registre des Accords** et le **Mur des Épitaphes** : la mémoire du serveur.

**Les Halles du Trépas** :
- **Hôtel des ventes** (les Halles), **ateliers** de métiers, **Mont-de-Piété** (liquidité de base), **Tableau des Offices**, banque de compte.

**Règle des hubs** : tous les services utiles sont concentrés dans ces deux lieux. On peut **consulter** les prix et ses ordres partout, mais on ne **vend** et n'**achète** qu'aux Halles. Il n'existe aucun « hub de poche » qui dispense de passer par le monde : la co-présence est le produit (Loi 3).

### 10.3 Densité et heures creuses

| Indicateur | Cible | Mécanisme |
|---|---|---|
| Humains visibles en hub | au moins 10 à 20 | Hubs concentrés, canaux dynamiques |
| Humains ou combats visibles en zone | au moins 1 à 3 | Peu de cartes ouvertes, Attroupements |
| Temps pour trouver un partenaire humain | moins de 2 min | Veillée, Permanence, Ombres en repli |
| Heures creuses (nuit FR = soirée LatAm) | Une cordée possible à toute heure | Trilinguisme, Ombres, horaires d'événements tournants |

### 10.4 Les Promotions mensuelles

Chaque mois, une **Promotion** d'intérimaires démarre ensemble dans le **même monde** : tableau commun de la Promotion, objectifs collectifs, insigne permanent, **parrain créateur** de contenu (micro-créateurs FR, ES et PT-BR). C'est l'aimant du « départ à égalité » sans fragmenter le monde (serveurs neufs : ×2,3 à ×4,8 puis retour à la base en 4 à 6 mois, [rétention TL;DR](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)).

### 10.5 Instances, saisons et persistance

- **Instances** : combats, donjons, Fouilles, Caveaux, Loges personnelles. Révision : **aucune instance de quête ne modifie le monde partagé pour un seul joueur**. Les conséquences de quête sont soit collectives (elles changent le monde pour tous, comme la Veillée Bréhaut), soit personnelles et cosmétiques (Loge, répliques, Épitaphes).
- **Persistance** : tout ce qui est gagné dans le monde permanent y reste. Aucun wipe après l'accès anticipé.
- **Saisons** : personnages de saison dans le même monde, avec un mutateur et des Halles séparées (§9.2), convertis à la fin.
- **Plan de fin de vie** : si le jeu s'arrête, les données de personnage et un serveur auto-hébergeable sont publiés, dans les limites de la licence du backend (03 §6.4).

---

## 11. Social

### 11.1 Les générateurs de lien

| Générateur | Description | Effet visé |
|---|---|---|
| **Veillée** | Outil de groupe local : on s'assoit au feu, on voit les humains présents (niveau, langue, réputation, objectif), on rejoint en un clic. Filtres de langue et de niveau, karma anti-abandon, réinvitation après déconnexion, aucune récompense de file pour un contenu sous son niveau, sanctions progressives (signal n°21). | Un groupe en moins de 2 min, sans anonymat |
| **Attroupements** | Combats ouverts par « Appeler du renfort », qui pulsent sur la carte | Entraide spontanée, sentiment de MMO, sans intrusion |
| **Permanence à la Veillée** | Statut volontaire : on est notifié quand quelqu'un « appelle la cordée » sur un contenu de son niveau. Récompense : Mérites de renfort | Les vétérans disponibles servent les novices |
| **Parrains d'intérim** | Vétérans (au moins 60 h de jeu et une bonne réputation) récompensés quand leur filleul atteint des jalons (niveau 10, premier donjon, première Course en groupe). Canal plafonné ; exclusion publique en cas d'abus | Onboarding humain |
| **Ombres** | Pont asynchrone → synchrone : remerciement, invitation à grouper | Le lien naît même sans être connecté en même temps |
| **Confréries** | Guildes de 5 à 60 membres (au-delà, la confiance se dilue), avec une **Loge** (maison commune), des objectifs coopératifs, une bibliothèque de Testaments, des insignes. Plus tard, le Caveau. **Aucun avantage de puissance.** | Rétention du mois 3 et au-delà |
| **Bandes** | Petits groupes fermés de 2 à 5 amis : coffre partagé, cosmétique de bande, raccourci de groupe. **Gratuites pour tous**, porte gratuite comprise (révision) ; le Pass de bande n'est qu'un droit d'accès aux zones payantes | Les liens forts entre amis réels |
| **Recommandations** | Après un combat, on peut recommander un humain (« bon placement », « bonne humeur », « m'a appris ») ; visibles sur le profil | Normes positives |
| **Grande Lucarne** (1.0) | Diffusion des combats les plus chauds dans le hub, avec Pronostics, **sur adhésion des joueurs** | Spectacle, densité du hub |
| **Rituels** | La clochette « Prêt », le salut du chapeau, les cortèges. **Une emote n'est jamais retirée.** | Identité, culture |
| **Mémoire du serveur** | Registre des Accords, Mur des Épitaphes, premiers porteurs des Glas | On peut entrer dans l'histoire |

### 11.2 La Grande Lucarne et les Pronostics (1.0)

Révision : la Lucarne, les Pronostics et les Pistoles arrivent à la 1.0, pas à l'accès anticipé (trop de notions au premier contact, et un risque de classification « jeu d'argent simulé » à lever d'abord, 03 §11.6).

- La Lucarne diffuse, en théâtre d'ombres, les combats en cours au **score de Momentomètre** le plus élevé (retournement, Accord caché, boss nommé en dernière phase).
- **Les spectateurs n'ont aucun pouvoir sur le combat.** Les caprices d'un public qui modifie un combat sont écartés : « mon chat m'a fait perdre » est inacceptable pour un joueur tactique ([SELECTION §6](../SELECTION.md)).
- **Pronostics** : les spectateurs parient sur l'issue avec une **monnaie gratuite, non convertible et non achetable** (les **Pistoles de Lucarne**). Elles ne servent qu'à des titres et des emotes non échangeables. Aucun lien avec l'argent réel, ni dans un sens ni dans l'autre (conformité au cadre des jeux d'argent : pas de mise de valeur, pas de gain de valeur).
- **Délai de diffusion de 30 s** et pas de chat entre spectateurs et combattants pendant le combat (anti-triche par information extérieure).
- **Consentement** (révision) : la diffusion est en **adhésion volontaire**. Un combat n'est diffusé que si **tous** les humains de la cordée ont activé « Accepter la Lucarne » ; par défaut, personne n'est diffusé.

### 11.3 Le Momentomètre et le Clip jouable

**Le Momentomètre** est un système **à règles**, sans IA, qui note chaque phase de combat. Un clip est proposé quand le score dépasse un seuil. Exemples de règles :
- le pronostic de victoire de la cordée (simulation rapide) gagne plus de 40 points en une phase ;
- un Accord caché est déclenché, ou un Accord est découvert ;
- un Spectre relevé porte le coup qui rabat le boss ;
- trois Accords différents dans la même phase ;
- un rabat de dos sur un ennemi d'élite à plus de 50 % de Vie.

**Le Clip jouable.**
1. Le joueur accepte : le jeu exporte un **clip vertical de 20 s**, rendu **côté client de façon déterministe** (graine + journal de commandes), avec un **lien**.
2. Le lien s'ouvre **sans compte en moins de 5 s** : « Voilà ce qu'ils ont fait. À toi, un tour. »
3. Le visiteur rejoue **la phase décisive**, avec les mêmes personnages et la même situation. Il est **classé en centile** parmi tous ceux qui ont tenté ce clip (pas de classement absolu : les solveurs automatiques n'ont rien à gagner).
4. Bouton « Entrer à Port-Glas » : il est dans le vrai jeu en **moins de 90 s**, avec la classe qu'il vient de jouer présélectionnée.

Conditions : le clip ne montre que des noms de personnages (jamais de pseudo de compte) et seulement si **tous les humains** du combat ont accepté le partage (réglage par défaut : oui pour soi, à confirmer pour les autres). Chaque clip embarque la **version des règles** avec laquelle il a été joué : un patch d'équilibrage ne casse jamais un ancien clip. **Aucun clip n'est tiré d'une phase où un Accord caché non découvert pouvait se déclencher** (§4.8). Le classement des clips est en centile et **sans enjeu** : comme la phase est rejouable hors ligne, un solveur peut trouver la meilleure solution, et il n'y gagne rien.

**Le Faire-part** (jeu satellite) : un clip jouable officiel tous les 10 jours, sans compte, dans le navigateur et sur Discord (« Venez à bout de cette succession en 3 tours »). La meilleure solution de la communauté est créditée dans le jeu.

### 11.4 Groupe, mono-compte et multi-compte

- **Un humain = un client.** C'est écrit dans la charte et ne change jamais. Deux sessions simultanées d'un même humain dans le monde sont interdites. Une session concurrente depuis un même graphe d'appareils est un signal pour l'agent Sentinelle.
- Le **besoin réel** derrière le multi-compte (jouer une équipe, ne dépendre de personne) est satisfait **dans le jeu**, gratuitement, par les Ombres ([architecture sociale, position sur le multi-compte](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).
- **Test du conseil** : un vétéran ne peut plus dire « fais du multi » (inutile) ni « ne joue pas seul » (faux). Le conseil naturel devient : « recrute deux Ombres, puis va à la Veillée : à quatre, c'est deux fois plus rentable ».
- **Plusieurs personnages par compte** : autorisés, un seul connecté à la fois. Les emplacements de personnage sont gratuits (6 *[à calibrer]*) et ne se vendent jamais (T16). Les autres personnages du compte peuvent accompagner le personnage connecté **en Régie** (§5.8) : c'est la réponse légitime à « jouer mon équipe ».

### 11.5 Communication et trilinguisme

- **Canaux par langue** (FR, EN et ES à l'accès anticipé, PT-BR six mois plus tard, et un canal commun), **traducteur de chat intégré** marqué comme traduction automatique, critère de langue dans la Veillée, **12 pings iconographiques** sans langue en combat (§4.4).
- **Horaires d'événements tournants** pour couvrir les soirées européennes et américaines.
- **Chat de proximité** en bulles dans les hubs (troisième lieu), canal de zone, canal de Confrérie, messages privés.

### 11.6 Sécurité sociale (PEGI 16)

- Chat ouvert aux adultes, filtre réglable (strict par défaut), **sourdine automatique** sur signalements convergents, **ban décidé par un humain** avec le motif exposé.
- **Garanties publiques** (révision, tenables par une personne) : message d'état automatique immédiat et message humain en moins de 12 h en cas de crise, gel revu en moins de 48 h, sanction contestée revue en moins de 5 jours ouvrés, retour au signaleur sous 7 jours (03 §12.5).
- Un agent **trie** le support et prépare les dossiers. Il ne décide jamais d'une sanction.
- Blocage d'un joueur : il ne peut plus vous inviter, recruter votre Ombre, ni vous voir à la Veillée.

---

## 12. Économie

### 12.1 Principes

L'économie est **libre mais blindée** : 100 % joueurs pour ce qui compte, avec une liquidité de base fournie par le Mont-de-Piété et des garde-fous publiés. On suppose qu'un joueur moyen peut écrire un bot en une après-midi avec un agent (signal n°1) : l'économie est donc conçue **contre la demande** de monnaie, pas seulement contre l'offre des bots ([économie, TL;DR et §C](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)).

### 12.2 Deux monnaies, pas trois

| Monnaie | Nature | Sources | Usages |
|---|---|---|---|
| **Osselets** | Échangeable | Combats, ventes aux Halles, Offices, Mont-de-Piété | Halles, fabrication, réparations, recrutement d'Ombres, Barque, Gravure, luxe |
| **Mérites** | Liée au compte, non échangeable | Ombres (plafond 300 par 7 jours glissants, §5.4), quêtes, Chantiers, Permanence, parrainage | Recettes, composants de rattrapage, cosmétiques gagnables, étapes du socle des Glas |

**Aucune monnaie premium.** Les cosmétiques se paient en euros et sont liés au compte. Il n'existe **aucun pont argent → osselets**, donc rien que le marché noir puisse concurrencer. Le Contrat ne se paie jamais en monnaie de jeu.

### 12.3 Métiers, à l'échelle du compte

| Métier | Type | Produit | Interdépendance |
|---|---|---|---|
| **Fossoyeur** | Récolte | Ossements, terres, minerais, reliques brutes | Fournit Ferronnier et Graveur |
| **Glaneur** | Récolte | Plantes qui refusent de faner, tissus, cires | Fournit Tailleur et Apothicaire |
| **Ferronnier** | Fabrication | Armes, ceintures, chaussures, cloches | Achète au Fossoyeur |
| **Tailleur** | Fabrication | Habits, couvre-chefs, cosmétiques gagnables | Achète au Glaneur |
| **Apothicaire** | Fabrication | Consommables (hors combat principalement), sels, cires de réparation | Puits de consommation |
| **Graveur** | Amélioration | Gravures, réparations de haut niveau, signature de prestige | Service vendu au Tableau des Offices |

- **Partagés par le compte** : on ne crée plus trois personnages pour trois métiers (une entrée de la chaîne mortelle, [SECRETS §2.2](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Spécialisation pour garder l'interdépendance** : un compte peut monter **2 métiers de fabrication au rang de Maître** ; les autres plafonnent au rang de Compagnon (recettes jusqu'au palier précédent). La récolte n'a pas de plafond de rang mais des rendements dégressifs. *Arbitrage assumé* : on protège le marché entre joueurs contre l'autarcie d'un compte.
- **Commandes** : un joueur dépose une commande (objet, caractéristiques, prix), un fabricant l'honore, l'argent est en séquestre (Tableau des Offices).

### 12.4 Récolte en Fouilles à choix

La récolte n'est **jamais** une boucle de clics sur une carte ouverte. Une **Fouille** est une mini-rencontre instanciée de 2 à 3 minutes, avec un choix au départ :

| Filon | Ce qui se passe | Rendement |
|---|---|---|
| **Sûr** | Aucun combat, 3 actions de récolte sur une petite grille | ×1 |
| **Gardé** | Un combat contre 1 ou 2 Increvables | ×1,8 |
| **Instable** | Un puzzle de placement (étayer une galerie en N coups) | ×2,5 si résolu, ×0,5 sinon |

- **Rendements dégressifs** par compte sur **7 jours glissants** (révision : la fenêtre de 24 h était une énergie déguisée qui plafonnait le joueur du week-end au bout de 2 h), sans heure de remise à zéro : 100 % pour les **70 premières Fouilles** de la période, puis 75 %, puis **50 % au plus bas, jamais moins** *[à calibrer]*. Un joueur qui fait 5 h le samedi ne touche aucun plafond.
- **Élan** : l'absence se convertit en Fouilles pleines **affichées** (« Vos 7 jours d'absence vous donnent 40 Fouilles à rendement double »). Il avantage l'humain qui joue peu face au bot qui joue tout le temps.
- **Mains absentes** : une Fouille jouée par le Testament d'un compte sous mesure « Mains absentes » (§4.5) ne rapporte aucun matériau échangeable.
- Le **gros des matériaux rares** vient des combats, des boss et des Chantiers, pas de la récolte.

### 12.5 Les Halles, le Mont-de-Piété et les Offices

- **Les Halles** : hôtel des ventes unique pour tout le monde. **Droit de Halle** de 3 % *[à calibrer]* sur le montant vendu, plafonné par vente ; les 10 premières ventes d'un compte sont exonérées.
- **Prix de référence** affiché (médiane sur 7 jours) ; **bandes de prix sur 72 h** : une offre hors bande passe en **séquestre de 24 h** et doit être confirmée ; délai minimum avant de modifier une offre (contre la guerre du −1) ; **historique** de chaque objet de valeur.
- **Le Mont-de-Piété** (PNJ) tient des **ordres plancher et plafond** sur les ressources de base : il achète au plancher, vend au plafond, et détruit ce qu'il achète (puits). Il garantit qu'un débutant peut toujours vendre ou acheter le minimum, même dans un serveur calme (réponse au paradoxe « un serveur avec bots vaut mieux qu'un serveur vide »).
- **Le Tableau des Offices** : économie de services officielle. Aide de quête, passage de donjon, fabrication sur commande, Gravure. Chaque Office a un **contrat**, un **séquestre** et une **réputation**. L'entraide payante cesse d'être un racket et devient un métier réputé (signal n°20).

### 12.6 Robinets et puits

Modèle de départ par heure de jeu active, joueur médian de milieu de jeu *[à calibrer en alpha]*, d'après le [modèle de référence de l'étude](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) :

| Flux | Part du revenu horaire brut | Exemple (1 000 osselets/h au niveau 20) |
|---|---|---|
| **Robinets** : butin d'osselets, Courses, rachat par le Mont-de-Piété | 100 % | 1 000 |
| Puits : Droit de Halle | 8-12 % | ~100 |
| Puits : réparations (usure légère ; gratuites sous le niveau 15 et en semaine d'apprentissage, §4.9) | 8-10 % | ~90 |
| Puits : fabrication et Gravure (catalyseurs de PNJ) | 32-36 % | ~340 |
| Puits : recrutement d'Ombres, Barque, téléportations | 8-10 % | ~90 |
| Puits : luxe (Loge personnelle et de Confrérie, décoration, teintures, soins des familiers, cosmétiques gagnables, emplacements de coffre) | 30-34 % | ~330 |
| **Solde net** | **0 à +5 %** | 0 à +50 |

**Cibles** : ratio puits/robinets entre **0,90 et 1,00** ; inflation du panier de référence entre 0 et +2 % par mois ; un kit complet de son niveau coûte **au plus 3 à 5 heures** de jeu ; aucune activité ne rapporte plus de **1,5 fois la médiane** horaire (sinon c'est un aimant à bots, et on la corrige). **Bilan de conservation** nocturne : osselets créés − osselets détruits = variation de la masse monétaire. Un écart d'un seul osselet déclenche une alerte de duplication.

### 12.7 Restrictions d'échange : ciblées, jamais collectives

| Profil de compte | Échange direct | Halles | Remarque |
|---|---|---|---|
| **Porte gratuite** | Plafond hebdomadaire de valeur transférée *[à calibrer : 5 000 osselets]* | Plafond hebdomadaire de ventes | Révision : le plafond se lève **par l'ancienneté et la réputation** (30 jours, 20 h de jeu, aucune sanction), ou par le palier de confiance ; **jamais par un achat** |
| **Compte neuf** (moins de 10 h de jeu ou moins de 14 jours) | Valeur transférée plafonnée | 10 offres actives au plus | Le plafond monte avec l'âge, la réputation et les heures jouées |
| **Compte établi** | Libre | Libre | Bandes de prix et séquestre pour tous |
| **Palier de confiance** (optionnel) | Plafonds levés plus tôt | Plafonds levés plus tôt | Passkey + vérification d'identité par un tiers, **sans stocker la pièce** ; jamais requis pour jouer |

**Jamais** de restriction selon la guilde (T17 : l'échange réservé à la guilde a été rejeté en ES, en PT et en EN, signal n°2). Les restrictions et leurs seuils sont publiés.

### 12.8 Anti-bot et anti-RMT

**Par le design, avant toute détection** :
1. Aucune boucle rentable sans décision contextuelle, risque ou coopération (Fouilles à choix, combats télégraphiés qui exigent du placement).
2. Rendements dégressifs par compte ; Élan qui favorise le joueur occasionnel.
3. **Mains absentes** : pas de butin échangeable pour un personnage joué par l'IA deux phases de suite.
4. Monnaie de progression liée (Mérites), composants de boss liés.
5. Pas de dépôt au sol ni de destruction d'objets de valeur vers un tiers (canal de transfert).
6. **Concevoir contre la demande** : l'acheteur achète du temps. Le jeu lui en offre légalement : Élan, rattrapage par Mérites, Ombres, Tableau des Offices.
7. Le prix d'entrée (Contrat) est aussi un filtre : un compte banni coûte 19,99 € à remplacer au-delà de la porte gratuite.

**Par la détection (agents, décision humaine)** :
- Agent **Sentinelle** : score comportemental nocturne (rythme, entropie des actions, temps de décision en combat : un humain hésite), graphe des échanges (convergence vers des mules), sessions concurrentes.
- Agent **Économiste** : indicateurs quotidiens (masse monétaire, indice des prix, Gini, revenu horaire par activité, exemplaires de chaque objet rare).
- **Gel automatique** d'une richesse anormale (commerce suspendu), **revue humaine sous 24 h**, dossier lisible préparé par l'agent.
- Révision : **gel commercial et retrait du monde immédiats et visibles** (le compte affiche « suspendu, enquête en cours » et ses Ombres sont retirées des Coulisses), puis **bans définitifs en vagues hebdomadaires**, avec un compteur public hebdomadaire et un retour à chaque signaleur sous 7 jours. On ne laisse plus un bot visible farmer un mois entre deux vagues.
- **Ni captcha, ni QTE anti-bot, ni prison**, ni suppression d'une fonction aimée à cause des bots (T17).

**Transparence** : le **Bulletin de la Caisse**, rapport économique mensuel public (masse monétaire, inflation, revenu horaire par activité, Gini, bans par vague, retours aux signaleurs), préparé par l'agent Économiste, relu et signé par l'auteur. Jamais un mot pour blâmer les acheteurs ou parler de combat perdu d'avance (T19).

**Intégrité technique** : transactions atomiques, identifiant unique par objet de valeur, monnaie en entier 64 bits, journal immuable, tests de propriété et fuzzing par agents sur chaque fonction de transfert, coupe-circuits.

### 12.9 Rappel du modèle, vu du design

Le modèle est détaillé ailleurs dans le dossier de la proposition. Ce qui touche le design :
- **Porte gratuite permanente et partagée** : Port-Glas et les Faubourgs (niveaux 1 à 15), Ombres, Veillée, Halles avec plafond hebdomadaire, Clips jouables. C'est une **vraie tranche** du jeu, dans le même monde que les payants.
- **Contrat**, une fois, par humain, pour tous ses personnages : **14,99 € TTC pendant l'accès anticipé (prix fondateur), 19,99 € à la 1.0** (prix régionaux : 03 §6.1). Il ouvre tout le monde existant et **tout l'arc du jeu** : les 6 régions, le niveau 60, la quête des Sept Glas et la Grande Négociation.
- **Pass de bande** : un acheteur emmène **3 amis non acheteurs** partout pendant ses sessions. Ils gardent tout ce qu'ils gagnent s'ils achètent ensuite. Côté design : un joueur de la porte gratuite qui suit un acheteur dans les Salines combat normalement. Révision : si l'acheteur se déconnecte, l'invité **termine sa session dans la zone** jusqu'à sa propre déconnexion, et le jeu lui propose l'**Ombre de l'acheteur** pour finir son expédition. Personne n'est « raccompagné ».
- **Cercle des Mécènes** (facultatif, à valider par le fake door, 03 §6.1) : 4,99 € par mois, purement cosmétique (nom aux crédits, tampon de mécène, vote sur le thème du prochain lot de cosmétiques gagnables). Il ne donne ni accès, ni confort, ni objet exclusif à durée limitée.
- **Rien de ce qui se vend** ne touche la puissance, l'XP, le butin, les Ombres, les emplacements, le confort, la monnaie, le prestige ou l'accès anticipé.

---

## 13. PvP et politique

### 13.1 Position

Le PvP **n'est pas un pilier** et n'est pas dans le MVP d'alpha ; révision : **l'Arène 2v2 normalisée et l'Allégeance sont là dès l'accès anticipé**, parce que la génération visée a grandi avec l'alignement et le conflit entre joueurs. Les sept jeux tactiques PvP purs de l'échantillon de l'étude ont fermé, et les succès PvP purs ont tous une IP et un éditeur majeurs ([combat TL;DR](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)). Le PvP est un **mode** branché sur un jeu PvE et social. Il n'y a **aucun PvP non consenti** dans le monde.

### 13.2 Formes de PvP, dans l'ordre d'arrivée

| Forme | Arrivée | Règles |
|---|---|---|
| **Nuit des Testaments** | Dès l'accès anticipé, **hebdomadaire** | Tournoi **asynchrone** d'Ombres : chaque participant inscrit une cordée de ses Ombres (ou de son personnage et des Ombres de sa Confrérie) avec leurs Testaments. Les rencontres sont **résolues la nuit** par le simulateur, en **équipement normalisé**. Résultats et **replays par lien** au matin. Survit à toute population. |
| **Arène 2v2 classée « Prud'hommes »** | Dès l'accès anticipé | **Équipement normalisé**, **planification simultanée des deux camps**, 8 à 12 min, plafond de tours, mort subite. Cote de type μ − 3σ ; récompenses indexées sur la **meilleure cote**, pas sur le volume (contre les ententes de farm). |
| **Arène 4v4 classée** | 1.0, si la file 2v2 trouve un match en moins de 3 min à l'heure de pointe | Mêmes règles, file solo et file équipe séparées (contre la peur du coéquipier faible). |
| **Duels amicaux** | Dès l'accès anticipé | Partout dans les hubs, sur consentement, sans enjeu. |

**La planification simultanée en PvP** : les deux camps planifient en même temps pendant 30 s (réserve de 90 s rechargée de 20 s par phase, comme en PvE), sans voir les choix adverses. La résolution se fait en trois temps fixes : **Clauses** (postures posées), puis **Pas** (tous les déplacements, en même temps ; deux personnages qui visent la même case s'arrêtent sur la case précédente), puis **Sorts** (dans l'ordre de coût croissant, puis par **préséance** alternée d'un tour à l'autre entre les deux camps). Pas de Momentomètre en PvP classé pendant le combat ; clip proposé à la fin.

**Équilibrage PvP séparé** : coefficients PvP propres, ligue saisonnière qui peut exclure les 2 classes les plus jouées, alerte publique si une classe dépasse 30 % du top 30.

### 13.3 Politique : collective, bornée, jamais individuelle

L'étude documente l'échec d'une politique individuelle trop tôt, trop vide et trop exploitable ([architecture sociale §3.4](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)). LENDEMORT n'élit personne et ne donne aucun pouvoir individuel. La politique est **collective, coopérative et bornée**.

**L'Allégeance (révision, dès l'accès anticipé).** Au niveau 15, chaque personnage choisit un camp : **l'Agence** (que l'intérim dure : l'ordre, les formulaires, les primes) ou **le Syndicat des Fossoyeurs** (que Madame revienne : la fin, le repos, les emplois). La Ligue des Éternels reste l'ennemie des deux. Le camp se change une fois par saison, sans perte. Effets : les Chantiers deviennent **concurrents** (ci-dessous), l'Arène 2v2 rapporte des points de camp, et les quêtes de région ont une variante de dialogue par camp. Aucun avantage de puissance, aucune zone interdite à l'autre camp, aucun PvP forcé.

**Les Chantiers de la Grève** (hebdomadaires, au lancement, disputés entre les deux camps) :
- Chaque semaine, un objectif coopératif du serveur, mis en scène comme un conflit entre l'Agence et la Ligue des Éternels. Exemple : « Reprendre le Quai Nord à la Ligue ».
- Les contributions viennent des activités normales dans les zones concernées : combats, Courses, Fouilles, Attroupements.
- **Pronostic public**, calculé par simulation et **rédigé par l'auteur** (l'IA reste en coulisses) : « La Ligue des Éternels parie à 62 % que le Quai Nord tombe avant dimanche. »
- Si les joueurs déjouent le pronostic, la carte reçoit un **tampon DÉMENTI**, visible tout le mois.
- **Sensibilité normalisée par humain actif** : l'objectif se calcule sur la population active de la semaine. Un petit serveur peut gagner autant qu'un grand.
- **Contributeurs modestes tirés au sort** : une partie des récompenses va à des contributeurs tirés au sort parmi tous ceux qui ont participé (pas seulement les plus gros).
- **Jamais punitif** : un échec laisse le Quai à la Ligue une semaine de plus, avec des affiches satiriques et un PNJ qui fanfaronne. Aucune perte, aucune taxe.
- **Concurrence** (révision) : chaque semaine, l'Agence et le Syndicat poursuivent deux objectifs opposés sur le même quartier (l'Agence veut y installer un bureau, le Syndicat un piquet de solidarité). La contribution est **normalisée par humain actif de chaque camp** : le petit camp n'est pas écrasé par le nombre.
- **Conséquences visibles et durables, jamais punitives** : le quartier prend pour le mois les couleurs, les affiches, un marchand et une Veillée décorée du camp gagnant ; le camp perdant garde tous ses services. Les victoires cumulées d'un trimestre décident de **l'ordre d'ouverture des régions 4 et 5** et s'inscrivent au Grand Livre de la Grève (Mur des Épitaphes).
- Agents **Économiste** et **Sentinelle** en coulisses pour vérifier que les contributions ne sont pas botées. **La décision reste humaine.**

**La Grande Négociation** (fin de l'arc principal, sans date publique, incluse dans le Contrat) :
- Réunir les Sept Glas ouvre le combat contre **Madame**, déléguée syndicale de la Mort.
- Puis un **vote collectif borné** : **un vote par humain** ayant terminé au moins la chaîne du premier Glas. Trois options écrites à l'avance par l'auteur (exemples : « la Mort reprend le travail », « la grève continue », « on négocie un mi-temps »). Chaque option est **préparée** dans ses grandes lignes avant le vote : le résultat décide du thème de l'extension et de la saison suivantes, pas d'une suppression de contenu.
- Le monde garde la trace du résultat (Mur des Épitaphes, nouvelles affiches, dialogues).

**Sondages de direction** : seuil de 70 % de oui, votants avec au moins 10 h de jeu. **Non votables** : l'intégrité, l'accessibilité, la charte, le modèle.

---

## 14. Onboarding

Règles d'or : premier combat en moins de 90 s, **une notion par combat**, toute l'information dans le jeu, aucune boutique pendant l'onboarding, aucun compte, aucun téléphone ([rétention, les 10 murs](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md) ; signal n°10).

### 14.1 Les 5 premières minutes

| Temps | Écran | Ce qui se passe | Notion apprise |
|---|---|---|---|
| 0:00 | Page d'accueil | Bouton « Jouer », sans compte. Client web de moins de 15 Mo. | — |
| 0:05 | Chargement | Moins de 5 s. Écran de papier qui se déplie. | — |
| 0:10 | Choix de classe | 4 silhouettes noires sur fond de papier, une phrase par classe (« Je porte ma propre forteresse »). Un clic. L'apparence se règle plus tard. | Identité de classe |
| 0:20 | **Combat 1 : « Un rat sur le quai »** | Un rat-poney, une grille de 8 × 8. Instructrice PNJ de l'Agence clairement présentée comme PNJ (Mlle Pénultième). Se déplacer, lancer un sort, voir la prévisualisation. Pas de timer. | Pas, Souffle, prévisualisation |
| 1:30 | **Combat 2 : « Ils annoncent tout »** | Trois rats-poneys dont les charges sont télégraphiées. On bloque une ligne, on pousse un rat hors de sa trajectoire. | Intentions ennemies |
| 2:45 | **Combat 3 : « Ensemble »** | Une Pleureuse PNJ joue **en même temps** que le joueur. Une seule notion : on agit à deux dans la même phase, sans attendre. | Phase de cordée |
| 4:00 | **Le Quai** | Arrivée sur le quai : humains en couleur, une Ombre projetée sur un mur, bulle « Recruter l'Ombre de Mariela (niv. 14, Notaire) ». Compteur des présents. | Les Ombres (hors combat) |
| 4:30 | **Combat 4 : le premier vrai** | Le joueur recrute une Ombre réelle et part dans les Faubourgs. Premier **Accord** avec elle (son de cloche, nom de l'Accord). | Accords |
| 5:00 | Fin du combat | Écran de butin, remerciement à l'Ombre d'un clic. Proposition discrète : « Sauvegarder votre intérimaire » (e-mail ou passkey, sans téléphone). | Remercier |

**Entrée par un Clip jouable** : le visiteur a joué un tour du clip ; il arrive au choix de classe avec la classe du clip présélectionnée, saute le combat 1 et commence au combat 2.

### 14.2 La première heure

| Minute | Jalon | Mécanique |
|---|---|---|
| 5-15 | Trois Courses courtes dans les Faubourgs | Une notion par combat : critique de dos, Clause (l'Emprise attend la deuxième heure) |
| 15-20 | Première visite à la **Veillée** | Le jeu propose un groupe humain de même niveau et de même langue ; s'il n'y en a pas en moins de 60 s, il propose une Ombre et le mode Permanence d'un Parrain |
| 20-30 | Premier **Attroupement** rejoint en cours | « Un combat pulse près d'ici : 2 places libres » |
| 30-35 | Première visite aux **Halles** | Vendre un matériau, voir le prix de référence |
| 35-45 | Quête « Rabattre l'Oie de la Comtesse » | Première quête comique, première Épitaphe |
| 45-55 | Choix d'un **Testament** | « Avant de partir, dites à votre Ombre comment se battre » : 3 Testaments-types, un clic, modification facultative |
| 55-60 | Premier **clip** proposé si le Momentomètre l'a déclenché ; présentation de la carte de retour (« À votre retour, vous saurez ce que votre Ombre a fait ») | Le crochet de retour est posé avant la première déconnexion |

**Les projets visibles** après la première heure, pour éviter le mur « et maintenant ? » : une quête (la chaîne du Glas du Port), un métier (proposé selon la classe), un objectif social (la Promotion du mois).

### 14.3 La première semaine

- **Jour 1** : niveau 8 à 10, première Promotion rejointe, premier Testament.
- **Jour 2 ou 3** : première carte de retour (« votre Ombre a aidé 6 intérimaires »).
- **Semaine 1** : niveau 15, fin de la porte gratuite. **Aucun mur brutal** : le joueur peut rester dans la porte gratuite sans limite de temps ; le Contrat est proposé **une seule fois**, à la sortie des Faubourgs, avec ce qu'il ouvre et ce qu'il ne vend pas. Le Pass de bande permet de suivre un ami acheteur.
- **Indicateurs** : rejoindre un groupe humain ou une Confrérie dans les 7 jours (cible : au moins 40 % pour la cohorte fondatrice payante). **Compréhension** : après 10 minutes, un joueur sans aide sait expliquer en une phrase la phase de cordée, les intentions ennemies et les Ombres (cible : au moins 70 %, mesuré dès le spike S1).

### 14.4 Le Parrain d'intérim

Un vétéran volontaire est proposé au nouveau venu à la première Veillée. Il gagne des Mérites et des cosmétiques quand son filleul atteint des jalons (niveau 10, premier donjon, première Course en groupe). Il ne peut pas « porter » son filleul : le niveau est synchronisé et le bonus de butin ne profite pas aux écarts de plus de 10 niveaux.

---

## 15. Accessibilité

**Règle** : une option d'accessibilité n'est **jamais retirée** (un joueur daltonien est parti après le retrait d'un mode tactique monochrome, 630 likes, [leçons de l'installé](../../etude/00-synthese/lecons-dofus-wakfu.md)). L'accessibilité passe par les options et l'onboarding, jamais par la suppression de la profondeur.

| Domaine | Options |
|---|---|
| **Vision** | **Vue tactique** de première classe (grille plate, icônes, contours épais), jamais retirée ; modes **protanopie, deutéranopie, tritanopie** et **monochrome** ; les intentions et les états sont codés par **forme et motif**, jamais par la couleur seule (le linter d'art le vérifie) ; taille de l'interface de 80 à 200 % ; taille du texte indépendante ; contraste élevé ; police lisible pour la dyslexie en option ; curseur agrandi. |
| **Lecture d'écran** | L'interface est en **DOM** (pas dessinée dans le canevas) : menus, fiches, encyclopédie, Halles et chat sont compatibles avec les lecteurs d'écran. En combat, une **description textuelle** de la phase est disponible (« Rat-poney A, 3 cases à l'est, intention : Charge vers vous »). |
| **Audition** | Tous les signaux sonores (Accord, intention, fin de timer) ont un équivalent visuel ; sous-titres de toutes les lignes vocales éventuelles ; volume par source. |
| **Motricité** | **Jouable entièrement au clavier**, entièrement à la souris, et avec une seule main ; touches réassignables ; aucun clic maintenu obligatoire ; aucune action de précision temporelle ; glisser-déposer toujours doublé par deux clics. |
| **Temps** | **Solo sans timer** par défaut ; en groupe, option « **temps étendu** » (la bougie passe à **60 s** pour ce joueur, réserve de 180 s rechargée de 40 s par phase, la cordée voit seulement une icône neutre) ; cordée « sans minuteur » votable à l'unanimité ; aucune perte de butin si le Testament prend le relais (§4.5). |
| **Cognition** | Une notion par combat à l'onboarding ; encyclopédie **générée depuis les données** (aucun wiki nécessaire) ; écran « Pourquoi ai-je perdu ? » après une défaite ; rappel des objectifs ; journal de combat lisible. |
| **Mouvement et lumière** | Réduction des animations, désactivation des secousses et des flashs, vitesse des animations ennemies réglable jusqu'à « instantané ». |
| **Difficulté** | Pour le **contenu solo et les quêtes** : modes **Récit**, **Normal**, **Tacticien**. Le mode Récit réduit la difficulté sans retirer de butin lié à la progression (il retire seulement une partie du butin échangeable). Pour le **contenu de groupe**, la difficulté est fixe, et les tentatives **Honneur** (sans Spectre) sont visibles socialement (titres, Épitaphes) ([tactiques §I](../../etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md)). |
| **Machine** | Client web de moins de 15 Mo, jouable en moins de 5 s, 60 FPS sur un portable à GPU intégré et 8 Go de RAM (63 % des PC de jeu vendus en France sont des portables, [SECRETS Loi 12](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) ; mode faible consommation à 30 FPS. |
| **Réseau** | Tampon d'équité de 300 ms dans la phase de cordée (§4.3) : un joueur à 250 ms ne perd pas les courses aux cases ; mesuré par le bras à latence injectée du spike S1. Reconnexion transparente, sans perte de butin. |
| **Langue** | FR, EN et ES complets à l'accès anticipé, PT-BR six mois plus tard ; noms de classes et d'Accords validés par des natifs ; pings sans langue. |
| **Tactile** | Interface DOM conçue « tactile d'abord » dès le MVP (cibles de 44 px, aucun survol obligatoire, appui long = survol) pour préparer le portage tablette visé à la 1.0 (03 §5.9). |

---

## 16. Qualité de vie

| Domaine | Fonctionnalité |
|---|---|
| **Combat** | Prévisualisation complète ; annulation (2 par tour) ; accélération ×1, ×2, instantané ; fin automatique ; **journal de combat** filtrable ; récapitulatif avec les Accords et les erreurs évitables ; **replay par lien** de tout combat récent. |
| **Préparation** | Armurerie à 5 préréglages ; changement de kit entre deux combats d'expédition ; comparaison d'objets avec l'écart de caractéristiques ; simulateur d'entraînement contre un mannequin. |
| **Ombres** | Filtres des Coulisses (classe, langue, note de Testament, amis) ; « recruter les mêmes que la dernière fois » ; éditeur de Testament avec **test immédiat** contre une rencontre de référence et note de simulation. |
| **Monde** | Carte avec les Attroupements, les Veillées actives et les Chantiers ; trajet de Barque en un clic ; **points de reprise** dans les donjons après chaque salle ; aucun déplacement de plus de 2 minutes vers un contenu. |
| **Inventaire** | Banque de compte ; recherche, tri et filtres ; matériaux de métier rangés à part sans limite de place pour les ressources de base ; vente groupée aux Halles. |
| **Information** | Encyclopédie générée depuis les données (taux et multiplicateurs compris) ; quêtes qui disent où aller ; fiche de chaque monstre dans le Nécrologe ; prix de référence visibles partout. |
| **Social** | Liste « déjà joué avec » ; invitation depuis la carte de retour ; recommandations ; pings ; traduction de chat. |
| **Temps** | Élan hors ligne ; hebdomadaires cumulables 3 semaines ; aucune quotidienne ; mode reprise ; aucun verrou de plus de 5 minutes. |
| **Paramètres** | Synchronisés avec le compte ; profils de touches ; options d'accessibilité accessibles dès l'écran de choix de classe. |

**Contrat de temps** (public, audité à chaque mise à jour) : aucune quotidienne ; hebdomadaires cumulables 3 semaines ; Élan hors ligne (×2, plafond de 7 jours d'accumulation) ; contenu de groupe de 45 min au plus ; un seul personnage suffit ; aucun verrou de plus de 5 minutes ; une session de 20 minutes fait toujours avancer ; les événements limités ne donnent que des cosmétiques, qui reviennent ensuite.

---

## 17. Ce à quoi on ne pense pas : cas limites et pièges

| Sujet | Le piège | La décision |
|---|---|---|
| **Annulation et hasard** | Annuler pour retirer les dés de dégâts | Graine fixée par (combat, tour, personnage, numéro d'action) : même action, même résultat |
| **Course aux cibles** | Deux humains frappent la même cible à 50 ms d'écart, l'un perd son Souffle sur une cible déjà rabattue | Le second sort est **remboursé** si sa cible a été rabattue entre l'envoi et la résolution, et l'action est annulée sans coût |
| **Latence** | Un joueur brésilien à 220 ms voit les Accords et les cases lui échapper | Les Accords ne dépendent pas de la vitesse ; les réservations ont priorité ; tampon d'équité de 300 ms (§4.3) ; bras à latence injectée dans le spike S1 |
| **Clips et patchs** | Un patch d'équilibrage rend un ancien clip injouable ou différent | Chaque clip embarque sa version des règles ; le client garde les anciennes règles en module chargé à la demande |
| **Solveurs automatiques** | Des bots résolvent les Clips jouables et dominent les classements | Classement en centile, sans récompense de valeur ; un tour unique ne paie rien |
| **Vie privée des Ombres** | Une Ombre affiche le pseudo, les heures d'absence trahissent un rythme de vie | L'Ombre n'affiche que le nom du personnage ; **aucune durée d'absence n'est affichée nulle part** (révision : l'étiquette « absente depuis 3 h » des Coulisses est supprimée) ; les heures de recrutement ne sont pas publiques ; le propriétaire peut masquer son Ombre à tous sauf ses amis |
| **RGPD** | Une Ombre continue d'exister après une demande de suppression | Suppression du compte = suppression immédiate de l'Ombre et anonymisation de son nom dans les replays |
| **Joueurs bannis** | L'Ombre d'un tricheur reste recrutable | Un ban retire l'Ombre et son Testament ; les Accords nommés par un banni sont renommés depuis le vocabulaire fermé |
| **Noms d'Accords** | Un nom offensant ou intraduisible gravé à vie | Gabarit grammatical par langue (adjectif + nom, accords gérés), liste fermée de mots, liste noire de combinaisons générée puis relue une fois, validation par l'auteur sous 72 h (§4.8) |
| **Ombres à l'heure creuse** | Une Ombre recrutée la nuit est « un client fantôme » qui fausse la densité perçue | Compteur public des seuls présents ; au plus 1 Ombre visible pour 3 humains |
| **Ombres et métagame** | Les meilleurs Testaments deviennent obligatoires, tout le monde recrute les mêmes 20 Ombres | Plafond de recrutements simultanés par Ombre (une Ombre ne peut pas être dans plus de 3 combats à la fois) ; rotation pondérée dans les Coulisses |
| **Saison et KO définitif** | Une déconnexion pendant la saison « La Mort reprend du service » coûte un personnage | Une déconnexion n'entraîne jamais un KO définitif : le Testament joue et, si le personnage tombe, il est mis en congé **réversible** jusqu'à la fin du combat |
| **Pass de bande** | Un acheteur sert de « passeur » payant pour des inconnus (marché de l'accès) | 3 places, liste modifiable une fois par semaine ; le Pass ne sert pas dans le Tableau des Offices |
| **Phasage caché** | Une quête modifie le monde pour un seul joueur, et deux joueurs côte à côte ne voient plus la même chose | Interdit : conséquences collectives (pour tout le serveur) ou personnelles et cosmétiques (Loge, répliques) seulement (§10.5) |
| **Faux social** | Le joueur sent qu'il « joue avec des bots » | Compteur public des seuls présents ; carte de retour limitée aux clics humains réels ; question mesurée en S1 et G1 (§5.6) |
| **Pronostics** | Une monnaie gratuite devient un jeu d'argent déguisé | Pistoles non achetables, non convertibles, non échangeables ; récompenses non échangeables |
| **Monde au lancement** | 3 zones pour 2 000 à 4 000 joueurs à l'ouverture | Canaux dynamiques ; vagues d'invitations ; test de charge à au moins 10 fois le pic avant toute annonce |
| **Différences de fuseaux** | Les Chantiers se jouent pendant la soirée française seulement | Les Chantiers durent une semaine ; contributions normalisées par humain actif ; événements tournants |
| **Retours après une longue absence** | Un ancien revient dans un monde dont il ne comprend plus la méta | Mode reprise, résumé des changements, respec gratuit, Ombre qui a continué de gagner de la Renommée |
| **Défaites en boucle** | Un joueur perd 5 fois le même combat et part | Après 2 défaites : proposition de recruter une Ombre mieux notée, d'activer le mode Récit (solo), ou d'appeler la Permanence |
| **Accessibilité et classements** | Le mode « temps étendu » donne un avantage dans les classements chronométrés | Les classements ne sont jamais chronométrés au temps de réflexion ; ils comptent les tours et l'issue |
| **Fatigue de catégorie** | Le joueur voit « un énième tour par tour » | Ne jamais ouvrir sur la grille ; la première image est toujours la cordée avec une Ombre |
| **Culture** | Le thème macabre lu comme une appropriation de la fête des morts | Iconographie européenne, panel LatAm dès la fake door, aucun autel, aucun crâne décoré |
| **Écriture** | Des textes de quête générés trahissent la promesse « aucun texte généré » | Tout texte face au joueur est écrit ou réécrit et signé par l'auteur ; les gabarits de Courses ont une ligne écrite par gabarit |

---

## 18. Ce qui est explicitement INTERDIT

Ces interdits sont écrits dans la charte. Une fonctionnalité qui en viole un n'est pas discutée, elle est retirée.

**Monétisation et confiance**
1. Vendre de la puissance, de l'XP, du butin, des Ombres, des emplacements, du confort, de la monnaie de jeu ou l'accès anticipé.
2. Une monnaie premium, sous quelque nom que ce soit.
3. Un pont argent réel → osselets, ou un paiement du Contrat en monnaie de jeu.
4. Le hasard payant : coffres, boîtes, tirages, gacha.
5. Les limites de temps en boutique, la FOMO, le compte à rebours commercial.
6. Une boutique visible avant le premier combat ou pendant l'onboarding.
7. Changer le modèle ou une règle en défaveur des joueurs après coup.
8. Un abonnement ou un pass qui conditionne l'accès, la puissance ou le confort (aubaine pour les bots). Le Cercle des Mécènes, purement cosmétique, n'en est pas un.
9. Monétiser une contrainte créée par le design (T16).
10. Supprimer un compte payant.

**Social et format**
11. Le multi-compte et le multi-fenêtre : un humain = un client.
12. Un contenu bloqué par le nombre de joueurs ; un combat de groupe dans une quête solo ; un passage de quête payant, un prérequis de classe ou de métier.
13. Un nouveau serveur permanent, une fusion, un wipe après l'accès anticipé.
14. Le PvP non consenti ; le PvP comme passage obligé.
15. Un pouvoir politique individuel (élu, maire, chef de faction aux pouvoirs réels).
16. Des Ombres ou des compagnons de Régie qui prennent une ligne de butin, qui soignent au niveau d'un humain, ou qui dépassent le plafond.
16 bis. Une conséquence de quête qui modifie le monde partagé pour un seul joueur (phasage).
17. Retirer une emote, un rituel ou une option d'accessibilité.
18. Des restrictions d'échange imposées à tous, ou selon la guilde.

**Combat**
19. Les QTE, les réflexes, les parades en temps réel.
20. L'échec binaire sur un sort principal ; un critique aléatoire.
21. Un dégât sans parade lisible ; un ennemi qui passe son tour sans raison affichée.
22. Le tour séquentiel par initiative à plus de 2 humains.
23. Un groupe de plus de 4 par grille.
24. Des spectateurs qui influencent un combat.
25. Une inflation des nombres (Vie ou dégâts à 4 chiffres en PvE normal).

**Temps**
26. Les quotidiennes, les séries de connexion, l'énergie, les minuteurs, les verrous de plus de 5 minutes.
27. Une amélioration aléatoire sans pitié, ou qui détruit l'objet.
28. Un drop de Graal sous 1 % sans pitié affichée.
29. Un nerf sans préavis de 2 semaines, ou à moins de 2 semaines d'une Promotion ou d'une vente.

**IA, art et écriture**
30. Toute image générée par IA, en jeu comme dans le marketing (voie code). Les 12 images d'exploration de la conception sont divulguées, archivées hors du dépôt du jeu et ne servent jamais de source ni de cible de production (02 §9.6).
31. Toute voix générée ; Suno, Udio et équivalents. Toute musique dont l'origine n'est pas divulguée telle qu'elle est (02 §10.6).
32. Tout texte de jeu généré et non réécrit par l'auteur.
33. Un LLM dans le combat, dans les Ombres ou dans une décision de sanction.
34. Une IA en vitrine (maître du jeu, PNJ conversationnel).
35. Les mots « vibe coded », « fait par Claude », « en X heures », « 100 % IA ».

**Anti-bot et communication**
36. Les captchas, les QTE anti-bot, la prison anti-bot, l'anti-triche noyau.
37. Blâmer les joueurs, parler de combat perdu d'avance, nier un problème.
38. Le mot « successeur », ou toute étiquette dérivée d'un autre jeu.
39. Tout nom, personnage, lieu, classe ou élément d'une IP existante.

**Culture**
40. Autels, crânes décorés, fleurs rituelles, iconographie religieuse précise (croix, étoiles religieuses), capuches pointues et cagoules (capirote), couvre-chefs ethniques (chapeau conique asiatique, etc.), Spectre couché en contour de corps ; personnages à gabarit d'enfant ; humour sur la mort d'un proche réel ; gore.

---

## 19. Indicateurs de design et seuils d'alerte

| Système | Indicateur | Cible | Alerte |
|---|---|---|---|
| Phase de cordée | Préférence face au séquentiel (spike S1) | ≥ 65 % | < 55 % : repli vers les fenêtres réservées |
| Phase de cordée | Inactivité par joueur | ≤ 20 % du temps de combat | > 30 % |
| Phase de cordée | Chaos ressenti ; stress | ≤ 3 sur 5 ; ≤ 2,5 sur 5 | > 3,5 ; > 3 |
| Ombres | Donjons joués à 2 humains ou plus | ≥ 40 % (éliminatoire) | < 35 % : réduire les Ombres |
| Ombres | Rendement horaire du groupe humain face au solo accompagné | 2,5 à 3 fois | < 2 fois |
| Ombres | Bras « 1 humain + 2 Ombres » jugé « viable mais moins bien qu'avec des humains » | ≥ 70 % | Préféré à la cordée humaine : réduire avant toute autre ligne de code |
| Ombres | « Avez-vous eu l'impression de jouer avec des bots ? » (S1, G1) | ≤ 20 % de oui | > 30 % : les Ombres sortent de l'accroche, renfort de la Veillée |
| Régie | Bras D « 1 humain pilote 2 personnages » jugé agréable (S1) | ≥ 60 % | Donjons à ≥ 2 humains < 40 % en alpha : Régie limitée à 1 compagnon |
| Phase de cordée | Stress du quartile le plus lent (S1) | ≤ 3 sur 5 | > 3,5 : bougie à 40 s |
| Phase de cordée | Écart de cases et cibles perdues à 250 ms de latence face à 50 ms (S1) | ≤ 5 % | > 10 % : tampon porté à 400 ms |
| Onboarding | Compréhension sans aide après 10 min | ≥ 70 % | < 50 % |
| Contenu | Heures de jeu payant avant épuisement (vétéran, alpha) | ≥ 120 h | < 60 h : report de l'accès anticipé |
| Rapport d'absence | Écart de retour à J7 avec et sans notification | + 10 points | < + 5 |
| Clip jouable | Ouvertures qui jouent le tour | ≥ 35 % | < 25 % |
| Clip jouable | Ouvertures qui laissent un e-mail ou entrent dans le jeu | ≥ 5 % | < 3 % |
| Onboarding | Premier combat atteint | < 90 s pour 95 % des sessions | > 120 s |
| Onboarding | Tutoriel fini (cohorte fondatrice payante) | ≥ 90 % | < 80 % |
| Rétention | J1 / J7 / J30 / J90 (cohorte fondatrice payante) | ≥ 65 / 45 / 25-30 / 15 % | < 50 / 30 / 15 / 8 % |
| Social | Rejoindre un groupe humain ou une Confrérie en 7 jours | ≥ 40 % | < 20 % |
| Social | Temps pour trouver un partenaire humain | < 2 min | > 5 min |
| Durées | Combat ordinaire ; boss ; donjon | 2-4 min ; 10-15 min ; ≤ 35 min | > 5 ; > 18 ; > 40 min |
| Économie | Ratio puits / robinets | 0,90 à 1,00 | hors bande 2 jours de suite |
| Économie | Inflation du panier | 0 à +2 % par mois | > +5 % deux mois de suite |
| Économie | Activité la plus rentable / médiane | ≤ 1,5 | > 1,5 |
| Équilibrage | Taux de victoire simulé par classe sur les rencontres de référence | 45 à 55 % | hors bande |
| Équilibrage | Part d'une classe dans le top 30 d'un classement | ≤ 30 % | > 30 % : revue publique |
| Densité | Humains visibles en hub | ≥ 10 | < 5 |

Les cohortes, les entonnoirs des 20 premières minutes et la densité par heure sont instrumentés **dès le prototype** ([rétention, À faire](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)).

---

## 20. Glossaire

| Terme | Définition |
|---|---|
| **Accord** | Bonus déclenché par deux personnages différents qui enchaînent sur la même cible pendant la même phase ; plein entre humains, demi avec une Ombre |
| **Agence d'Intérim du Trépas** | Employeur des joueurs ; donne les Courses ; abrite les Coulisses |
| **Aplomb** | Caractéristique qui réduit les déplacements forcés et la durée des états |
| **Attroupement** | Combat public visible sur la carte, rejoignable au début de la phase suivante |
| **Bande** | Petit groupe fermé de 2 à 5 amis, gratuit pour tous |
| **Barque** | Transport partagé et format d'expédition de 25 min |
| **Bulletin de la Caisse** | Rapport économique mensuel public |
| **Chantiers de la Grève** | Objectif coopératif hebdomadaire du serveur, avec pronostic et tampon DÉMENTI |
| **Clause** | Réaction posée à l'avance qui se déclenche seule pendant la phase adverse |
| **Clip jouable** | Clip vertical de 20 s avec un lien qui permet de rejouer la phase décisive sans compte |
| **Confrérie** | Guilde de 5 à 60 membres |
| **Vie** | Points de vie (« Constance » dans les premières versions du document) |
| **Contrat** | Achat unique à 19,99 € par humain qui ouvre tout le monde au-delà de la porte gratuite |
| **Cordée** | Le groupe d'un combat : 1 à 4 humains et 0 à 2 Ombres, 4 personnages au plus |
| **Coulisses** | Salle de l'Agence où l'on parcourt toutes les Ombres disponibles |
| **Élan** | Bonus ×2 accumulé hors ligne sur l'XP et les premiers rendements |
| **Emprise** | Coût d'un Pas supplémentaire pour quitter une case au contact d'un ennemi |
| **Épitaphe** | Titre gagné par un acte ; les premiers sont gravés au Mur des Épitaphes |
| **Fouille** | Mini-rencontre de récolte de 2 à 3 min, à choix |
| **Garde** | Réduction des dégâts reçus de face (moitié de flanc, rien de dos) |
| **Glas** | Les sept cloches de la Mort ; reliques de la quête ultime ; socle garanti et variante fêlée |
| **Gravure** | Amélioration d'objet à risque lisible, avec pitié, qui ne détruit jamais l'objet |
| **Halles du Trépas** | Hub économique : hôtel des ventes, ateliers, Mont-de-Piété, Tableau des Offices |
| **Increvables** | Bestiaire de ce qui aurait dû mourir |
| **Ligue des Éternels** | Aristocrates immortels qui ont tout racheté |
| **Lucarne (Grande)** | Écran de Port-Glas qui diffuse les combats les plus chauds ; spectateurs sans pouvoir |
| **Madame** | La Mort, syndiquée, invisible jusqu'à la Grande Négociation |
| **Mains absentes** | Mesure de compte déclenchée seulement par des signaux de bot : le butin du compte devient lié jusqu'à la revue humaine (§4.5) |
| **Maîtrise** | Variante latérale d'un sort, débloquée en jouant |
| **Mérites** | Monnaie liée au compte |
| **Momentomètre** | Système à règles qui repère les retournements et propose un clip |
| **Mont-de-Piété** | PNJ qui tient des ordres plancher et plafond sur les ressources de base |
| **Murmure** | Petit soutien qu'un Spectre peut lancer |
| **Nécrologe** | Bestiaire-collection généré depuis les données |
| **Allégeance** | Camp choisi au niveau 15 (Agence ou Syndicat), qui dispute les Chantiers et l'Arène |
| **Échelons** | Dix paliers de difficulté par donjon et par boss |
| **Entendants** | Les rares qui ont entendu le premier Glas : les personnages joueurs |
| **Familier** | Increvable apprivoisé qui accompagne le personnage, sans effet de combat |
| **Loge** | Chambre personnelle décorable dans les combles de Port-Glas (et maison commune de Confrérie) |
| **Régie** | Mode solo où l'on pilote soi-même 1 à 2 compagnons (Ombres ou personnages du compte) |
| **Ombre** | Personnage d'un joueur absent, joué par son Testament, recrutable par les présents |
| **Osselets** | Monnaie échangeable |
| **Pas** | Points de déplacement (affichés « Mouvement ») : 3 ou 4 |
| **Permanence** | Statut volontaire de disponibilité pour aider |
| **Phase de cordée** | Phase où tous les alliés agissent en même temps, dans n'importe quel ordre |
| **Pistoles de Lucarne** | Monnaie gratuite, non convertible, des Pronostics |
| **Porte gratuite** | Port-Glas et les Faubourgs (niveaux 1 à 15), partagés avec les payants |
| **Promotion** | Cohorte mensuelle d'intérimaires qui démarrent ensemble dans le même monde |
| **Rabattre** | Mettre un ennemi hors combat (personne ne meurt) |
| **Registre des Accords** | Liste publique des Accords, avec les noms des découvreurs des Accords cachés |
| **Renommée posthume** | Prestige gagné par l'aide de son Ombre |
| **Réservation fantôme** | Case ou cible réservée, visible chez les alliés et prioritaire pour celui qui l'a réservée |
| **Souffle** | Budget d'action (affiché « Actions ») : 6 par tour, report maximal de 1 |
| **Spectre** | État d'un personnage à zéro de Vie, qui joue encore des Murmures pendant 2 tours |
| **Tableau des Offices** | Économie de services avec contrat, séquestre et réputation |
| **Testament** | 6 à 12 règles « si… alors… » qui font jouer l'Ombre ; grammaire fermée, déterministe |
| **Veillée** | Feu de camp où l'outil de groupe est local |

---

*Ce document respecte le socle commun de l'étude ([SECRETS §8.1](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) et les décisions D1 à D10 de la proposition. Les paris non prouvés (plaisir de la phase de cordée, équilibre Ombres et humains, conversion du Clip jouable, consentement à payer, plafond esthétique du papier en code, restrictions d'échange en ES et PT-BR, accroche expérience contre accroche genre, abus d'Ombres par comptes jumeaux) sont testés par les spikes S1 à S3 avant toute production.*
