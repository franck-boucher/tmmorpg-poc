# ÉTIAGE — 01. Game design

> **« Quand la mer se retire, on y va ensemble. »**
> Sous-titre assumé : **MMO tactique au tour par tour, coopératif, à marées.**
> FR *étiage* · ES *estiaje* · PT *estiagem*

| | |
|---|---|
| Document | Proposition P2, volet game design (document maître du gameplay) |
| Date | 4 décembre 2026 |
| Voie de DA | **Hybride** : bases générées par IA, cohérence, animation et état en code, divulgation pièce par pièce (voir la [sélection](../SELECTION.md) et le volet DA) |
| Socle | Concept [c5](../concepts-candidats/c5.md), corrigé (aucun reset du personnage), greffé de c1, c2, c3, c4 et c6 |
| Public | PEGI 16, la génération qui a grandi sur les MMO tactiques, devenue adulte ; FR, EN, ES, PT-BR à l’accès anticipé |
| Plateformes | Navigateur (jouable sans installation) et build desktop Steam d'abord ; mobile plus tard |
| Statut | Proposition. Tout chiffre de réglage est une **cible de départ** à confirmer par simulation et par les spikes S1 à S3 (§20) |

Conventions : « l'installé » désigne le studio leader du genre et ses jeux ; aucun nom, lieu, classe ou mécanique nommée de son univers n'est repris ici. Les liens vers l'étude partent de ce dossier (`../../etude/...`). Les mentions [À PROUVER] signalent un pari qui dépend d'un spike.

> **Révision éditoriale du 4 décembre 2026.** Ce document a été corrigé après deux revues critiques (joueurs et production). La référence unique des noms, chiffres et dates est désormais [CONTEXT.md](CONTEXT.md) : **en cas de conflit, CONTEXT.md fait foi**. Changements majeurs :
> 1. l'accès anticipé ouvre **avec une Strate jouable** (Strate 0 « les Fondations », 6 semaines) ; la porte de rétention porte sur la Strate II ;
> 2. le cycle de 26 semaines est écrit en clair (Strate 10, Étale 2, Ressac 4, Marée haute 6, Ressac 4) : plus de creux de 13 semaines ;
> 3. la Strate laisse de la **puissance horizontale permanente** (reliques d'époque) et ne détruit plus rien ; le Sel devient l'unique monnaie échangeable et **permanente** (le Liard est supprimé) ;
> 4. la phase de cordée sépare **le plan et la résolution** (file d'engagement, verrou d'équipe) : plus de course au clic ni d'avantage de latence ;
> 5. les Repêchés sont **pilotables à la main** ; aucune mécanique de la progression principale ne dépend d'un « humain » ;
> 6. offre nommée en clair (**Gratuit / Abonnement**), mêmes seuils de marché pour tous, boutique 100 % gagnable, pause automatique ;
> 7. la Harponneuse devient l'**Haleuse** ; nouvelle classe soutien-soigneuse à risque, la **Rebouteuse** ; une **Épiphanie** surnaturelle par classe ;
> 8. couche de conflit consenti (**les Concessions**), ligue de Joutes permanente ouverte à tous, niveau maximum porté à 60 à terme ;
> 9. noms unifiés avec le volet univers : Strate I = **la Paraphie** (citadelle Scellebourg, boss Maître Aldebert Contreseing), régions = Vasières de Mornegrève, Lande aux Ancres, Orgues de Basalte… ; découverte de zone le **jeudi à 20 h (Paris)**.
> Les réponses détaillées aux critiques sont en annexe du [DOSSIER](DOSSIER.md).

---

## Sommaire

0. [En une page](#0-en-une-page)
1. [L'idée nette et les tests éliminatoires](#1-lidée-nette-et-les-tests-éliminatoires)
2. [Vision et cinq piliers](#2-vision-et-cinq-piliers)
3. [Le fantasme du joueur](#3-le-fantasme-du-joueur)
4. [Boucles cœur : 30 secondes, 30 minutes, 30 jours, une Strate, une année](#4-boucles-cœur)
5. [Combat : règles complètes](#5-combat--règles-complètes)
6. [Classes](#6-classes)
7. [Progression](#7-progression)
8. [Endgame](#8-endgame)
9. [Monde et format MMO](#9-monde-et-format-mmo)
10. [Social](#10-social)
11. [Économie](#11-économie)
12. [PvP et politique](#12-pvp-et-politique)
13. [Onboarding](#13-onboarding)
14. [Accessibilité](#14-accessibilité)
15. [Qualité de vie](#15-qualité-de-vie)
16. [Ce qui est explicitement INTERDIT](#16-ce-qui-est-explicitement-interdit)
17. [Ce à quoi on ne pense pas (cas limites et pièges)](#17-ce-à-quoi-on-ne-pense-pas)
18. [Écrans clés](#18-écrans-clés)
19. [Indicateurs de design](#19-indicateurs-de-design)
20. [Paris non prouvés et spikes qui les tranchent](#20-paris-non-prouvés-et-spikes)
21. [Glossaire](#21-glossaire)

---

## 0. En une page

**Le monde.** Une mer colossale, la **Grande Eau**, recouvre et découvre des civilisations entières. Sur ses rives, **Haute-Pile**, cité sur pilotis, vit de ce que l'eau rend. Ses habitants sont les **Pilleurs d'étiage**. Le joueur en est un.

**Deux étages, un seul shard.**
- **Le monde permanent** : Haute-Pile et **les Hauts**, des régions émergées écrites à la main (niveaux 1 à 30 à l'accès anticipé, 60 à terme). Le personnage y progresse et **n'est jamais remis à zéro**.
- **La Strate** : deux fois par an, la mer se retire et découvre une civilisation engloutie **aux lois différentes** (les mutateurs). Tout le monde y plonge **le même jour, à armes égales**, avec son personnage mais sans sa puissance de Strate : seul le **gabarit de Lest** (le chiffre de puissance en Strate) repart de zéro. Pendant la **Décrue** (semaines 1 à 7), une zone émerge chaque jeudi. Pendant la **Remontée** (semaines 8 à 10), l'eau revient de l'extérieur vers le centre et **concentre** les joueurs restants vers la citadelle. À la fin, chaque pièce de Lest devient une **relique d'époque** (effet de panoplie permanent, utilisable dans tout le contenu non classé) et une apparence gravée ; la citadelle reste émergée et devient une région permanente. **Le monde grandit à chaque marée au lieu d'être effacé.**
- **L'accès anticipé ouvre avec une Strate** : la **Strate 0, « les Fondations »** (6 semaines), la ville engloutie sous Haute-Pile elle-même.
- **Le cycle de 26 semaines est public** : Strate (10) → Étale (2) → **Ressac** (4 : une zone d'Écho rouverte avec un mutateur inédit) → Marée haute (6) → Ressac (4).

**Le combat.** Grille, portées, lignes de vue, placement. En PvE, **les 1 à 4 humains d'une cordée planifient en même temps**, puis leurs actions se résolvent **d'un bloc** dans une **file d'engagement** visible et réordonnable (aucune course au clic), puis les ennemis exécutent ce qu'ils avaient **télégraphié**, puis **la marée** agit. Ressources plafonnées par tour (**Souffle** pour agir, **Pas** pour se déplacer), aucun échec binaire, critiques gagnés par le placement (dos, hauteur, eau). Un personnage à terre devient **Spectre** et entend les **Murmures** de la mer. Chaque classe a une **Épiphanie**, un sort surnaturel par combat.

**La boucle.** On prend le **bac** depuis Haute-Pile, on lève la **Corne** au camp avancé, deux inconnus nous rejoignent par pings (ou l'on part avec 2 **Repêchés pilotés à la main**), on descend dans un **puits** visible : 3 ou 4 combats, des **reliques draftées** qui cassent une règle, un mini-boss, puis le vote au **Treuil** : doubler ou remonter. 20 à 40 minutes.

**L'économie.** Deux monnaies, aucune premium : **Sel** (échangeable, permanente, la seule monnaie de marché) et **Nacre** (liée, prestige). Les **matériaux** de chaque Strate sont neufs : leur marché repart vierge, la monnaie non. Ce qui compte ne se vend pas : le prestige se joue à **budget égal** (Plongée classée illimitée, 3 meilleures de la semaine retenues, équipement normalisé).

**Le modèle.** **Gratuit** pour toujours (Vasières, Haute-Pile, les zones extérieures de chaque Strate, la ligue de Joutes) ou **Abonnement** à 6,99 € par mois **par humain**, avec **pause automatique** (un mois sans connexion n'est pas facturé) et **Garantie de marée**. Boutique de cosmétiques **100 % gagnables en jeu**.

---

## 1. L'idée nette et les tests éliminatoires

### 1.1 En une phrase

> **Deux fois par an, la mer se retire et découvre une civilisation engloutie aux lois inédites : tout le monde y plonge le même jour, à armes égales, en cordées de joueurs, et ce qu'on y gagne reste pour toujours.**

Le verbe central : **plonger ensemble**. Le sous-verbe : **piller avant la marée**.

Justification : la loi de l'idée nette est le seul seuil sans exception de l'étude (conception ≥ 7 chez 100 % des succès, 0 % des échecs) ([SECRETS, Loi 2](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). La phrase tient sans nommer le genre, ce que demande le test de l'étiquette : on vend un **événement daté** (« la mer se retire le 12 mars »), le genre vient en sous-titre.

### 1.2 Les trois tests éliminatoires de l'étude

| Test | Question | Réponse d'Étiage | Par construction ? |
|---|---|---|---|
| **Test du conseil** ([SECRETS §8.3](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) | Un vétéran peut-il dire « fais du multi » ou « ne joue pas seul » à un débutant ? | « Fais du multi » est **inutile**, pas impossible : on pilote déjà une escouade de 3 dans un seul client (soi + 2 Repêchés pilotés), et les bonus par humain (+1 choix de relique, reliques de cordée **purement tactiques**, +25 % de Sel réservé aux comptes au palier de confiance) ne rapportent rien à qui ouvre deux navigateurs gratuits. « Ne joue pas seul » est faux : tout se finit en solo, citadelle comprise. Le conseil naturel devient : « **lève la Corne, c'est plus rapide** ». | Oui, avec spike anti-multibox (T10) |
| **Test du premier contact** | De la page d'accueil au premier combat en moins de 5 minutes, sans téléphone ni boutique ? | Lien → premier combat en **moins de 90 s**, sans compte (invité sur la vase des Vasières) ; compte créé après le premier combat, par e-mail ou passkey ; aucun téléphone ; boutique invisible avant le niveau 5 (§13). | Oui |
| **Test de l'étiquette** | Peut-on résumer le jeu par « un énième Dofus-like » ou « un énième MMO tour par tour » ? | La première image n'est pas une grille : c'est **l'eau qui recule sur une carte gravée et découvre une ville engloutie**, puis une cordée de 3 humains en combat pendant que l'eau monte. Le mot « tour par tour » est assumé en sous-titre, jamais en titre. | À vérifier au fake door (D10) |

### 1.3 Ce qu'Étiage n'est pas

- Ce n'est **pas un serveur saisonnier** : il n'existe qu'un monde, et le personnage n'est jamais remis à zéro.
- Ce n'est **pas un roguelite solo** habillé en MMO : la Plongée se vit en cordée, dans un monde où l'on croise tout le monde sur le bac.
- Ce n'est **pas un jeu de survie** : on ne perd jamais ce qu'on a sécurisé, la seule mise est la prime de profondeur.
- Ce n'est **pas un battle royale** : la carte rétrécit pour **rassembler**, jamais pour éliminer.

---

## 2. Vision et cinq piliers

**Vision.** Faire renaître le MMO tactique en lui donnant ce qui lui manque depuis quinze ans : un **rendez-vous collectif daté**, qui attire comme un serveur neuf sans en avoir les défauts (fragmentation, reflux, fusion vécue comme une chute, novice perdu). L'étude mesure l'aimant (un serveur neuf multiplie la fréquentation par 2,3 à 4,8, une extension par 1,2 à 1,4) et le piège (−50 à −67 % en 2 à 3 mois) ([SECRETS, Lois 7 et 8](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [Wakfu 2018-2026](../../etude/01-ankama/wakfu-2018-2026.md)). Étiage garde l'aimant et transforme le piège en mécanique.

Chaque pilier vient avec son **test de conformité** : toute fonctionnalité proposée qui en viole un est refusée ou reprise.

### Pilier 1 — « On y va ensemble » : la cordée humaine est toujours le meilleur choix

- **Énoncé** : jouer à plusieurs humains est **plus rapide, plus rentable ET plus facile** que jouer seul avec des Repêchés. Jamais obligatoire.
- **Comment** : planification simultanée (un combat à 4 dure le même temps qu'un combat seul) ; +25 % de Sel par humain au-delà du premier (comptes au palier de confiance, payants ou non) ; +1 choix de relique par humain ; **reliques de cordée** tactiques qui ne s'activent qu'entre deux humains ; classements Cordée et version prestige de la citadelle réservés aux cordées humaines ; Corne et pings sans langue pour grouper FR/EN/ES/PT-BR en moins de 2 minutes. **Garde-fou** : aucune mécanique de la progression principale (quêtes, boss de région, finale de Strate) ne dépend du nombre d'humains ; un Repêché remplit toute condition « allié ».
- **Pourquoi** : premier motif de départ de l'installé, la solitude (826 likes) causée par le multi-compte ; Brighter Shores −98,7 % (« Nobody talks ») ; « le social est une incitation, jamais un mur » porté par 5 familles de sources sur 5 ([SECRETS, Loi 3](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [voix des joueurs, signaux 6, 7, 20](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) ; [architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).
- **Test** : sur la même Plongée, la cordée de 3 humains doit battre « solo + 2 Repêchés » en durée, en butin par heure et en taux de réussite, et être jugée plus facile par au moins 65 % des testeurs (spike S3).

### Pilier 2 — « Ce qui est gagné reste » : départ à égalité sans wipe

- **Énoncé** : le personnage, ses niveaux, ses maîtrises, ses cosmétiques, ses collections **et sa monnaie** sont permanents. Seul le **gabarit de puissance de Strate** (le rang de Lest) est normalisé. Chaque pièce de Lest devient une **relique d'époque**, de la **puissance horizontale permanente** utilisable dans les Hauts, les Échos, les Ressacs et les citadelles (jamais en classé). Rien n'est détruit.
- **Comment** : Lest séparé de l'équipement permanent ; conversion automatique (§7.6) qui affiche **d'abord ce qui reste**, ensuite ce qui est « laissé à la mer » (le seul chiffre de rang) ; citadelle qui reste émergée ; Échos rejouables ; sauter une Strate ne coûte rien.
- **Pourquoi** : « ce qui a été gagné reste valable », signal 5/5 de l'étude, et première raison du rejet du concept c5 d'origine par le juré joueurs (54/100) ; wipe de Waven après 850 h ; « mes persos de départ, parce qu'ils sont à moi » (18 000 likes) ([voix des joueurs, signal 4](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) ; [SÉLECTION §1](../SELECTION.md)).
- **Test** : aucune annonce, aucun écran, aucun texte ne doit pouvoir être résumé par le mot « wipe ». Mesure en S2 et au fake door : moins de 10 % des commentaires emploient « wipe » ou « reset » pour décrire le jeu [À PROUVER].

### Pilier 3 — « Le monde respire avec sa population » : la densité est un objectif de design

- **Énoncé** : la taille active du monde suit la population. La foule est concentrée dans peu de lieux (Haute-Pile, le bac, le camp avancé), et la Remontée **resserre** le monde quand la population baisse.
- **Comment** : shard unique à canaux dynamiques ; une seule Strate vivante à la fois ; aucun donjon lancé depuis un menu, on plonge depuis des puits visibles ; Plongées spectables et rejoignables ; Remontée de l'extérieur vers le centre.
- **Pourquoi** : T10 (« le monde trop grand pour sa population »), T20 (« la fragmentation par les serveurs ») ; « à la 1.29 y avait des joueurs c'est tout » ; règle de dimensionnement de l'étude : cartes de contenu actives ≈ joueurs connectés à l'heure creuse / 8 ([SECRETS §2.1](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [architecture sociale, structure du monde](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).
- **Test** : en hub, au moins 10 à 20 autres joueurs visibles ; en zone de Strate, au moins 1 à 3 joueurs ou combats visibles ; un partenaire de Corne en moins de 2 minutes, y compris en semaine 9.

### Pilier 4 — « Chaque mer a ses lois » : le renouvellement passe par les règles, pas par le volume

- **Énoncé** : chaque Strate change **la règle du combat elle-même** (2 mutateurs diégétiques au plus, dont un optionnel en Plongée tranquille), et les reliques draftées en Plongée permettent de la casser. La profondeur vient de la combinatoire, pas de 9 000 objets.
- **Comment** : reliques, monstres, salles et mutateurs **paramétriques** sont des **données**, simulées avant d'être jouées ; **au plus un mutateur « moteur »** (nouvelle règle codée) par Strate ; **Grimoire canonique** où le premier découvreur d'une combinaison la nomme pour le serveur.
- **Pourquoi** : la régularité bat le volume, et c'est l'avantage structurel d'un solo avec agents si le contenu est systémique ; Balatro et Slay the Spire montrent la profondeur par combinatoire ([SECRETS, Lois 2 et 7](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [indés solo](../../etude/02-succes/indes-solo-dev.md) ; [faisabilité solo + IA](../../etude/00-synthese/faisabilite-solo-ia.md)).
- **Test** : le coût réel d'une Strate est **mesuré sur la Strate 0** avant toute cadence publiée (cible : ≤ 400 sessions d'agent, 70 % de réutilisation) ; chaque mutateur modifie la meilleure stratégie d'au moins 3 classes sur 4 en simulation.

### Pilier 5 — « Rien ne se vend qui compte, tout se voit » : confiance et transparence radicales

- **Énoncé** : aucune puissance, aucun hasard, aucun confort de groupe, aucune place ne se vend ; les taux, les conversions, les règles d'équilibrage et l'état de l'économie sont publics ; chaque asset dit comment il a été fabriqué.
- **Comment** : charte publique signée avant le code ; Rapport de Marée ; tables de butin publiques avec pitié ; Fiche de fabrication de chaque asset (voie hybride) ; préavis de 2 semaines sur tout équilibrage.
- **Pourquoi** : monétisation ≥ 7 chez 86 % des succès contre 4 % des échecs ; « la cacher est pire que l'utiliser » (13 000 et 11 000 likes) pour l'IA ; T1, T2, T13, T16 ([SECRETS, Lois 1 et 11](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [perception de l'IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)).
- **Test** : toute ligne de la boutique doit pouvoir être lue à voix haute dans un stream sans qu'un joueur dise « pay-to-win », « FOMO » ou « casino ».

---

## 3. Le fantasme du joueur

**« Je suis un Rendu : la mer m'a recraché sur la vase avec de la nacre dans les veines, et elle me parle quand je tombe. Quand elle se retire, je descends avec ma cordée dans les rues d'une civilisation que personne n'a vue depuis mille ans. Ses lois sont absurdes et dangereuses, je les apprends, je les retourne contre ses gardiens, et quand tout bascule je libère mon Épiphanie : la mer se dresse en rempart, une baleinière noyée surgit du sol, les morts du bocal se relèvent. Je remonte avant que l'eau ne revienne. Ce que je rapporte, Haute-Pile s'en souvient pour toujours. »**

Le fantasme n'est donc pas « ouvrier du port » : c'est **pilleur de tombes touché par la mer**. Le métier (calfat, haleuse, glaneur, saumurier, rebouteuse) donne la silhouette et l'humour ; la nacre donne le surnaturel et le moment épique. L'attrait des classes et du titre est **A/B testé** au fake door (D10) avant tout verrouillage.

Les six images qui portent ce fantasme :

1. **La carte gravée qui se découvre.** Le jeudi de la Décrue, à 20 h, toute la ville regarde la carte de la Capitainerie : la ligne d'eau recule en temps réel et découvre les toits de la zone de la semaine. Le chat s'emballe.
2. **Le bac bondé.** Quarante Pilleurs debout sur le même bac, des cosmétiques gravés de Strates passées, une Madrilène qui lève la Corne, un Paulista qui répond par un ping.
3. **Le puits.** Une margelle de pierre noyée au milieu d'une place, une cloche, une corde. On descend.
4. **La loi qui mord.** Dans la Strate des Notaires, votre troisième sort coûte plus cher parce que vous n'avez pas fait contresigner votre registre. Votre allié se décale d'une case pour vous contresigner, et le combat bascule.
5. **Le Treuil.** « On double ? » Trois mains se lèvent, une hésite. La prime passe à ×1,5. Le clip part sur les réseaux.
6. **La Remontée.** Semaine 9, la mer reprend les quartiers extérieurs. Tout le serveur est concentré dans les trois dernières zones, les camps sont bondés, la citadelle tombe avec 58 % de chances selon la Capitainerie. Elle tombe à la semaine 8 : le tampon rouge **DÉMENTI** s'imprime sur la carte de la ville.

**Pour qui** (personas de l'étude, [motivations et segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)) :

| Persona (part estimée) | Ce qu'Étiage lui donne | Ce qu'Étiage lui refuse |
|---|---|---|
| P1 Revenant social (~30 %) | Des inconnus sur le bac, un groupe en 2 minutes, un rendez-vous daté pour revenir avec ses amis | Le multi-compte comme norme |
| P2 Optimiseur multi-comptes (~15 %) | Une cordée de 4 décisions simultanées, 2 Repêchés à configurer, un Grimoire à remplir, un classement à budget égal | Plusieurs fenêtres |
| P3 Nouveau venu (~15 %) | Le même départ que le vétéran à chaque Strate, des Passeurs récompensés, un jeu jouable en navigateur | Un serveur où il arrive après la bataille |
| P4 Conteur-Collectionneur (~13 %) | Une civilisation inédite par Strate, le Musée, les bouteilles à la mer, l'Atlas | Une histoire qu'on efface |
| P5 Artisan-Marchand (~10 %) | Une économie de Strate vierge tous les six mois, une économie permanente stable, des objets signés | Une économie détruite par les bots |
| P6 Rusheur de saison (~10 %, jusqu'à 40 % au lancement) | La course aux premiers, le Grimoire, la Perle, les classements Cordée | Un avantage acheté ou hérité |
| P7 Compétiteur (~7 %) | Joutes normalisées, planification simultanée, files séparées | Le PvP imposé aux autres |

---

## 4. Boucles cœur

### 4.1 Trente secondes : un tour de cordée

1. Le minuteur s'ouvre (45 s en Plongée tranquille, le défaut des cordées publiques ; 25 s en Plongée normale). Je vois les **télégraphes** ennemis du tour (zones rouges hachurées, flèches de poussée), le **compte à rebours de marée** sur la frise et les dégâts **déjà tirés** de mes sorts pour ce tour.
2. Je pose mon plan : le fantôme de mon personnage glisse sur la case visée (réservée à ma couleur), la prévisualisation affiche les dégâts et le critique éventuel (« dos : critique »). Mes actions apparaissent comme des **cartes** dans la **file d'engagement**, en bas de l'écran.
3. Je vois les fantômes et les cartes de mes alliés se former en même temps. La file se trie seule par **tempo** (déplacements, puis contrôle, puis dégâts) ; je glisse ma carte « Ancrer » avant la carte « Harpon » de Valeria parce que l'ordre compte. Un ping « passe avant » suffit à se coordonner.
4. Tout le monde a validé à 22 s : **verrou d'équipe**, 3 s pendant lesquelles chacun peut encore annuler, puis la file se résout d'un bloc. Les ennemis jouent leurs télégraphes en 4 s (accélérables), puis la marée monte d'un cran. Nouveau tour.

Le plaisir de 30 secondes : **voir le plan de l'autre se former et y répondre**, sans jamais attendre ni se faire griller par un clic trop rapide. Personne ne gagne une course de latence : un joueur de São Paulo à 300 ms et un joueur de Lyon à 20 ms ont exactement les mêmes options.

### 4.2 Trente minutes : une Plongée

| Minute | Étape | Contenu |
|---|---|---|
| 0-2 | Bac ou corde rapide | Haute-Pile → camp avancé (bac de 45 à 60 s, Corne utilisable à bord) |
| 2-4 | Corne | Je lève la Corne (objectif, langue, réputation). Deux humains rejoignent ; le 4ᵉ siège est un Repêché |
| 4-5 | Puits | On descend depuis un puits visible ; les autres joueurs voient notre cordée descendre |
| 5-9 | Salle 1 | Combat de 3 min |
| 9-10 | Draft | 3 reliques proposées, +1 par humain (ici 6 au total, chacun choisit à son tour de draft) |
| 10-14 | Salle 2 | Combat de 3 à 4 min |
| 14-19 | Salle 3 | Combat ou événement (épave, coffre scellé, rencontre neutre) |
| 19-26 | Mini-boss | Combat de 6 à 8 min, en 2 phases télégraphiées |
| 26-28 | Treuil | Vote : **remonter** (on encaisse) ou **doubler** (2 salles de plus et un boss de profondeur, prime de profondeur ×1,5 ; seule cette prime est en jeu) |
| 28-30 | Remontée en surface | Butin sécurisé, Sel, page du Grimoire éventuelle, réputation de cordée, « rejouer avec ce groupe ? » |

Variante 40 minutes : on a doublé (2 salles et un boss de profondeur). Plafond absolu d'un contenu de groupe : **45 minutes** ([contrat de temps](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)).

### 4.3 Trente jours : quatre semaines de Décrue

| Semaine | Ce qui se passe pour tout le serveur | Ce que je fais (5 h par semaine) |
|---|---|---|
| S1 | **Jour de Décrue** (jeudi, 20 h Paris) : la zone 1 émerge. Tout le monde au rang de Lest 1. Course aux premiers puits. Pronostic de la Capitainerie publié | 3 Plongées en cordée, rang de Lest 8 à 10, premiers mutateurs compris, mes meilleures Plongées classées de la semaine enregistrées |
| S2 | Zone 2 émerge, nouveaux gardiens de récolte, la Criée de Sel s'organise | 2 Plongées et une chasse de surface, premier objet de Lest crafté, je trouve une combinaison et la nomme au Grimoire (peut-être) |
| S3 | Zone 3, premier boss nommé (variante de Perle possible), camp avancé déplacé | Tentative du boss nommé en cordée de 4, 1 Passage (je guide un novice) |
| S4 | Zone 4. **Seconde vague** animée par un créateur : cohorte de retardataires, Courant porteur actif | Je rejoins la Seconde vague comme Passeur, je fais monter mon rang de Lest à 22 |

Ce qui me fait revenir : une **zone neuve chaque jeudi**, un **classement à budget égal** (mes 3 meilleures Plongées de la semaine), une **cordée récurrente** (la liste « déjà plongé avec »), un **pronostic** à démentir, et rien de quotidien.

### 4.4 Une Strate (10 semaines) et le cycle complet de 26 semaines

```
Semaine : 1    2    3    4    5    6    7  |  8    9    10  | 11-12 | 13-16  | 17-22      | 23-26
          ─────────── DÉCRUE ─────────────  ── REMONTÉE ───  ÉTALE   RESSAC A  MARÉE HAUTE  RESSAC B
Zones :   +1   +1   +1   +1   +1   +1   +1 |  −2   −2   −2 | conversion, festival, citadelle → région permanente
émergées  1    2    3    4    5    6    7  |  5    3    1  |
                                             (citadelle seule en semaine 10)
```

- **Décrue** : 7 zones au plus (5 à 7 selon la Strate), une par **jeudi à 20 h (Paris)**, annoncée la veille par le pronostic ; cérémonie rejouée à 20 h (Brasília).
- **Remontée** : l'eau revient de la périphérie vers le centre, 2 zones noyées par semaine (le rythme exact s'ajuste à la densité dans des bornes publiées, §9.6). La citadelle est la dernière terre émergée. **Chaque zone noyée devient immédiatement un Écho jouable** (« Dernière plongée », §9.9).
- **Fin** : conversion le jeudi de la semaine 10 à 20 h (Paris), cérémonie rejouée à 20 h (Brasília) ; la citadelle reste émergée et rejoint les Hauts.
- **Étale** (2 semaines) : festival à Haute-Pile, conversion, Échos, vote consultatif sur un mutateur, bouteilles à la mer, dévoilement de la région-citadelle.
- **Ressac A et Ressac B** (4 semaines chacun) : la mer revient sur **une** zone d'une Strate passée, avec **un** mutateur inédit (paramétrique), une quête, une Plongée profonde et un classement de Ressac. Produits à 70 % en réutilisation. Le Ressac B sert aussi de **teaser jouable** de la civilisation suivante.
- **Marée haute** (6 semaines) : monde permanent, ligue de Joutes, Concessions entre Compagnies hors Strate (tournois), Échos, événements de Compagnie.
- **Ce cycle est écrit tel quel sur la page publique et dans le jeu** (calendrier exportable). Personne ne découvre un creux après avoir payé. L'abonnement se met en **pause automatique** pour tout mois sans connexion.

### 4.5 La première année (accès anticipé)

| Date | Événement |
|---|---|
| **Jeudi 1er juin 2028** | **Accès anticipé avec la Strate 0, « les Fondations »** (6 semaines : Décrue de 4 zones, Remontée de 2 semaines, citadelle « la Première Pile »). Haute-Pile, Vasières et Lande (niveaux 1-30), 4 classes |
| 13 juillet 2028 | Fin de la Strate 0, Étale (2 semaines), la Première Pile devient région permanente |
| Août 2028 | Ressac A |
| Sept.-oct. 2028 | Marée haute (10 semaines pour ce premier cycle) |
| Nov. 2028 | Ressac B (teaser de la Paraphie) ; arrivée de la **Rebouteuse** |
| **Jeudi 30 novembre 2028** | **Strate I, la Paraphie** (été austral). Orgues de Basalte (30-40) |
| Fin février 2029 | Porte de cadence **GS2** : décide la date de la Strate II, publiée seulement à J−45 |

Aucune date n'est annoncée publiquement avant que le contenu correspondant soit **certifié** (J−45). La porte de rétention ne retient plus l'accroche : elle décide la **cadence** à partir de la Strate II.

---

## 5. Combat : règles complètes

### 5.1 Principes non négociables

Hérités de l'étude ([SECRETS, Loi 6](../../etude/00-synthese/SECRETS-DU-SUCCES.md) ; [combat multijoueur](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md) ; [YouTube tactique](../../etude/07-youtube/tactique-tour-par-tour-design.md)) :

1. **Couper le temps mort, jamais le temps de réflexion.**
2. **Le hasard arrive avant la décision** (tirages de reliques, plages affichées), jamais après sous forme de « raté ».
3. **L'intention ennemie est lisible pour le tour suivant**, pas pour tout le combat (éviter la paralysie d'analyse).
4. **Plafond de ressources par tour** pour préserver le renoncement.
5. **La grille est indispensable** : cartes assez grandes, portées limitées, déplacement utilisé comme arme.
6. **Aucun réflexe** : réactions choisies à l'avance, jamais de QTE, jamais de parade en temps réel.
7. **Tout ce qui n'est pas une décision est accélérable** (animations ×1, ×2, ×4, ou instantané).
8. **Moteur déterministe** (graine + journal d'actions), partagé par le serveur, le client, les Repêchés, les bots de test et le simulateur.

### 5.2 La grille

| Paramètre | Valeur de départ |
|---|---|
| Forme | Grille carrée, vue isométrique, déplacements orthogonaux (pas de diagonale) |
| Taille | Farm de surface : 10 × 10 ; salle de Plongée : 12 × 12 ; mini-boss : 12 × 14 ; boss de Strate et citadelle : 14 × 16 |
| Hauteur | Chaque case a une hauteur de 0 à 3 (sol, marche, terrasse, toit) |
| Ligne de vue | Bloquée par obstacles et par les cases de hauteur supérieure d'au moins 2 à celles du lanceur et de la cible ; les créatures bloquent la ligne de vue des sorts « en ligne » mais pas des sorts « en cloche » |
| Occupation | Une créature par case. Les alliés peuvent se **traverser** (coût normal), les ennemis non |
| Placement initial | Zone de départ de 6 cases par cordée ; 10 s de placement simultané avant le premier tour (fin anticipée si tous valident) |

**Types de cases** (8 au total, budget de simplicité) :

| Case | Effet | Lisibilité |
|---|---|---|
| Sol | Aucun | Hachure fine |
| Hauteur (+1 à +3) | +1 portée par niveau d'écart au-dessus de la cible pour les sorts à distance ; condition de critique « hauteur » | Ombre portée, chiffre de niveau en vue tactique |
| Obstacle | Bloque déplacement et ligne de vue | Contour épais |
| **Eau basse** | Entrer coûte 2 Pas ; applique **Mouillé** | Bleu clair + vaguelettes, motif en tirets en mode daltonien |
| **Eau profonde** | Nage : seuls les sorts marqués ≈ sont lançables ; −8 % des PV max à la fin de chaque tour passé dedans ; condition de critique « eau » pour les dégâts de Choc | Bleu sombre + motif en vagues |
| Sel | Sortir de la case coûte +1 Pas | Blanc cristallin + motif en points |
| Goudron | Entrer coûte tous les Pas restants, applique **Englué** (−1 Pas au tour suivant) | Noir brillant + motif en croix |
| Courant | En fin de phase adverse, toute créature sur la case est poussée d'une case dans le sens de la flèche | Flèche animée, toujours visible |

### 5.3 Ressources

| Ressource | Base | Plafond par tour | Report | Remarques |
|---|---|---|---|---|
| **Souffle** (agir) | 6 par tour | 8 | **Apnée** : 1 Souffle non dépensé est reporté au tour suivant, jamais au-delà du plafond | Sorts entre 1 et 5 Souffle ; un tour typique = 2 sorts |
| **Pas** (se déplacer) | 3 par tour | 5 | Aucun | 1 Pas = 1 case de sol ; les bonus de Pas ne dépassent jamais 5 |
| **PV** | 100 + 12 par niveau (580 au niveau 40) | — | — | En Strate : normalisés au gabarit du rang de Lest (§7.4) |
| **Réaction** | 1 par tour | 1 | Aucun | Consommée par la posture active quand sa condition se déclenche |

Pourquoi ces plafonds : l'excès de points d'action supprime le dilemme, défaut documenté chez l'installé ([SECRETS, Loi 6, mise à jour](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). Aucun objet, relique ou maîtrise ne peut porter le Souffle au-delà de 8 ni les Pas au-delà de 5 : la règle est codée dans le moteur, pas dans les données.

### 5.4 Structure d'un tour et initiative

Un **tour** comporte trois phases, toujours dans cet ordre, affichées sur la **frise** en haut de l'écran :

```
┌──────────────────────────┬──────────────────────────┬──────────────┐
│ 1. PHASE DE CORDÉE       │ 2. PHASE ADVERSE         │ 3. MARÉE     │
│ tous les alliés,         │ chaque ennemi exécute    │ niveau d'eau,│
│ en même temps            │ son télégraphe, dans     │ courants,    │
│ 25 s + réserve           │ l'ordre d'initiative     │ états de fin │
│ fin anticipée            │ affiché (①②③…)           │ de tour      │
└──────────────────────────┴──────────────────────────┴──────────────┘
```

**Initiative.**
- **Entre camps** : la cordée joue toujours la première phase, sauf en cas d'**embuscade** (certains puits et certaines rencontres, annoncés par une icône de cloche fêlée sur le puits) où les ennemis jouent une phase adverse d'ouverture. Aucune embuscade sur un combat de farm.
- **Entre ennemis** : chaque ennemi a une valeur d'**Initiative** fixe (par exemple 40 pour un Clerc Gonflé, 65 pour une Lamproie-Greffière). La frise numérote l'ordre ①②③. Les effets qui modifient l'ordre (le Glaneur retarde, le Calfat provoque) mettent la frise à jour immédiatement.
- **Entre alliés** : **il n'y a pas d'initiative**. Les actions alliées se résolvent dans l'ordre de la **file d'engagement**, que la cordée voit et contrôle. C'est le cœur du système.

**Déroulé de la phase de cordée : le plan, puis la résolution** (révision du 4 décembre 2026 : l'ancienne règle « résolution dans l'ordre d'engagement » créait une course au clic entre inconnus et pénalisait l'Amérique latine).
1. **Planifier** : chaque joueur compose son plan, visible par ses alliés sous forme de **fantôme** semi-transparent à sa couleur : trajet, case d'arrivée, sorts et cibles. La prévisualisation est calculée **sur l'état prévu après les actions placées avant** dans la file.
2. **Réserver** : la case d'arrivée d'un fantôme est **réservée** (liseré à la couleur du joueur). Un allié ne peut pas y planifier son arrivée ; un sort allié qui y pousserait quelqu'un affiche un avertissement. La réservation est un état de plan : le serveur la valide sans course, puisque rien n'est résolu avant le verrou.
3. **Ordonner** : chaque action devient une **carte** dans la **file d'engagement** commune, triée par défaut par **tempo** (1. déplacements et postures ; 2. contrôle : poussées, attractions, ancrages, digues ; 3. dégâts ; à tempo égal, alternance entre personnages). Chacun peut **glisser ses propres cartes** ; déplacer la carte d'un allié lui envoie une **demande** (« passe avant ? ») qu'il accepte d'un clic. Les dépendances sont affichées (« ce Harpon suppose que l'Ancrage est passé »).
4. **Valider** : quand un joueur a fini, il valide. Une modification de la file qui touche une carte déjà validée retire la validation de son auteur, qui la voit clignoter.
5. **Verrou d'équipe et résolution** : quand tous les humains ont validé (ou à la fin du minuteur), un **verrou de 3 s** s'affiche (« Résolution dans 3… »), pendant lequel n'importe qui peut annuler. Puis la file se résout **d'un bloc**, animée en accéléré. Une action devenue impossible (cible morte, case occupée) est **caduque** : son Souffle est rendu et un ping l'indique.
6. **Solo** (un seul humain, avec ou sans Repêchés) : pas de file commune, chaque action se résout **immédiatement** et peut être annulée tant que rien n'a été déclenché. C'est le mode du spike S1.

**Minuteur.**
- **Plongée tranquille** (non classée) : **45 s** par phase + **réserve de 120 s** par combat et par joueur. C'est le **mode par défaut des cordées publiques** levées à la Corne.
- **Plongée normale** (entre amis ou au choix) : 25 s + 75 s ; combats de boss : réserve de 120 s.
- **Plongée classée** : minuteur normal, identique pour tous (intégrité).
- En solo pur : **aucun minuteur**.
- À l'expiration du temps d'un joueur, ses cartes déjà posées restent dans la file ; si sa file est vide, son **gambit d'absence** (§5.12) propose des cartes que ses alliés voient avant le verrou.

**Déroulé de la phase adverse.** Chaque ennemi exécute le télégraphe affiché au tour précédent, dans l'ordre d'initiative. Si sa cible a bougé, le télégraphe s'exécute **là où il était annoncé** (zones) ou **vers la cible si elle reste à portée** (attaques ciblées, signalées par une icône d'œil). Puis chaque ennemi affiche son télégraphe du tour suivant. Budget d'animation : **6 s maximum** par phase adverse en vitesse ×1, compressible à 2 s.

**Déroulé de la phase de marée.** Montée d'eau éventuelle, poussées des courants, dégâts de noyade, expiration des états. Durée : 1 à 2 s.

### 5.5 Télégraphes

Chaque intention ennemie affiche :
- **la forme** (case, ligne, croix, cône, cercle) en rouge hachuré, avec un **motif de forme** distinct pour les daltoniens ;
- **le type** par icône : poing (dégâts), flèche (poussée ou attraction), cadenas (état), sablier (préparation sur 2 tours), cloche (invocation) ;
- **la valeur** (plage de dégâts déjà réduite par l'armure de la cible potentielle) ;
- **l'ordre** (①②③) sur la frise.

Règle : **aucune mécanique de dégâts sans parade lisible**. Une attaque qui ne peut pas être évitée en déplacement doit pouvoir l'être par une posture, une digue, un leurre ou un détournement.

Le **Glaneur** voit et peut révéler le télégraphe du tour suivant (+2), et l'objet de quête « Longue-vue de grève » montre ce +2 pour un ennemi par combat à toutes les classes.

### 5.6 La marée en combat

C'est la signature du jeu. Elle existe dans **tous** les combats de Strate et dans les combats des Hauts situés sur l'estran.

- Chaque combat a un **niveau d'eau** L (de 0 à 3) et un **pas de marée** N (en tours). Tous les N tours, L monte de 1 ; la frise affiche « Marée dans 2 » puis « Marée dans 1 », et les cases qui seront inondées clignotent d'un liseré bleu **un tour avant**.
- Une case de hauteur h est **sèche** si h ≥ L, en **eau basse** si L − h = 1, en **eau profonde** si L − h ≥ 2.
- Valeurs de départ : farm N = 4 ; salle de Plongée N = 3 ; boss N = 3 avec reflux scénarisés ; **Remontée** N = 2 ; Joute (mort subite) N = 1 à partir du tour 8.
- **Reflux** : certains boss et certaines reliques font **descendre** L. Une digue (Calfat) garde sèches les cases qu'elle protège tant qu'elle tient.
- **Courant** : certaines salles ont des cases de courant fixes ; le Lamaneur en crée.
- **Sel** : chaque case d'eau qui se retire (reflux) devient une case de **sel** pour 2 tours.

Effet recherché : le combat a une **horloge diégétique** qui remplace le « chrono abstrait ». L'eau pousse à finir, rend la hauteur précieuse et crée des critiques (cible dans l'eau profonde frappée par un Choc). Le Calfat, la Haleuse et le Lamaneur jouent **avec** l'eau.

### 5.7 Dégâts, aléatoire et critiques

- **Aucun miss binaire** sur un sort principal. Les sorts infligent une **plage** affichée avant le lancement (par exemple 14-18).
- **Le tirage se fait au début du tour** : chaque sort de chaque personnage a sa valeur **déjà tirée** pour ce tour, affichée dans la prévisualisation. On décide en connaissant le résultat (le hasard arrive avant la décision), et la résolution groupée reste déterministe.
- **Critiques conditionnés au placement**, jamais aléatoires. Un sort est critique si **au moins une** condition est vraie :
  - **Dos** : le lanceur est dans l'une des 3 cases situées derrière la cible par rapport à son orientation (les ennemis s'orientent vers leur dernière cible) ;
  - **Hauteur** : le lanceur est au moins 1 niveau au-dessus de la cible ;
  - **Eau** : le sort inflige du Choc à une cible en eau profonde, ou de la Brûlure de sel à une cible Mouillée.
- Un critique inflige **le maximum de la plage × 1,3** (arrondi). La prévisualisation l'indique en or : « critique : dos ».
- **Deux natures de dégâts** seulement : **Choc** (physique) et **Sel** (brûlure, corrosion). Les ennemis ont une **Garde** (réduction fixe) et parfois une résistance en pourcentage à une nature.

### 5.8 États (8 au total)

| État | Effet | Durée type | Icône et forme |
|---|---|---|---|
| Mouillé | +30 % de dégâts de Sel reçus ; immunise contre Englué | 2 tours | Goutte |
| Salé | −1 Pas | 2 tours | Cristal |
| Englué | −1 Pas au tour suivant ; ne peut pas être poussé | 1 tour | Bulle noire |
| Ancré | Ne peut être déplacé par un effet ni par un courant ; déplacement volontaire limité à 1 case ; ne peut pas attirer ni repousser (la ligne est tendue) | 2 tours | Ancre |
| Scellé | Ne peut lancer qu'un sort par tour | 1 tour | Cachet de cire |
| Saumuré | −20 % de dégâts infligés ; s'il meurt, laisse un cadavre « pré-salé » | 3 tours | Bocal |
| Désorienté | Son prochain télégraphe est tourné de 90° dans le sens horaire (ennemis), ou −1 portée (alliés) | 1 tour | Spirale |
| Abrité | −40 % de dégâts reçus | 1 tour | Bouclier-coque |

Les états ne se cumulent pas : une seconde application **rafraîchit** la durée. Le budget de 8 états est un plafond pour tout le jeu, mutateurs compris (un mutateur peut **modifier** un état, jamais en ajouter un neuvième).

### 5.9 Réactions choisies à l'avance (postures)

Chaque classe dispose de **2 postures** (et de 2 variantes par maîtrise). Une seule est active ; on la change gratuitement **pendant la phase de cordée** (coût : 0 Souffle, une fois par tour). La posture consomme la Réaction du tour quand sa condition se déclenche, automatiquement. **Aucune fenêtre de réflexe.** Exemples au §6.

### 5.10 Spectre et Murmures (personne ne regarde sans jouer)

Greffe de c1 ([c1](../concepts-candidats/c1.md)).
- À 0 PV, un personnage devient **Spectre** pendant **2 tours** : il ne peut être ciblé, ne bloque pas les cases, se déplace de 2 cases par tour et peut lancer **un Murmure** par tour (2 Souffle) : *Murmure de vigie* (révèle le télégraphe +2 d'un ennemi), *Murmure d'appui* (+1 Pas à un allié ce tour), *Murmure froid* (Désorienté sur un ennemi à 3 cases).
- Un allié **adjacent** au Spectre peut le **relever** pour 3 Souffle : il revient à 30 % de ses PV.
- Au bout de 2 tours sans relève, le personnage est **noyé** jusqu'à la fin du combat. Il revient automatiquement à 30 % de ses PV à la fin du combat, **sans aucune perte**. Si toute la cordée est noyée, le combat est perdu : la Plongée remonte avec tout le butin **déjà sécurisé**, seule la prime de profondeur est perdue.

### 5.11 Durées cibles et fin automatique

| Combat | Durée | Tours typiques | Garde-fous |
|---|---|---|---|
| Farm de surface | 2-4 min | 3-5 | **Fin automatique** quand l'issue est certaine, détectée par une **heuristique en temps constant** (PV restants des ennemis < dégâts minimum garantis de la cordée au prochain tour, aucun télégraphe létal) : les ennemis restants fuient, butin complet. Aucune recherche arborescente côté serveur |
| Salle de Plongée | 3-5 min | 4-6 | Pas de marée qui noie la cordée avant le tour 6 |
| Mini-boss | 6-8 min | 7-9 | Au moins 2 phases télégraphiées |
| Boss nommé de Strate | 10-15 min | 10-14 | « Un boss dure au moins 8 tours même pour un joueur optimisé » (indicateur de l'étude) |
| Citadelle | 45 min max | 3 phases de 12-15 min | **Points de reprise** entre les phases : une cordée qui échoue en phase 3 reprend en phase 3 |
| Joute classée | 8-12 min | plafond 14 | Mort subite par marée à partir du tour 8 |

### 5.12 Temps mort, absence et déconnexion

| Situation | Règle |
|---|---|
| Un joueur n'a pas validé | Minuteur de base, puis réserve, puis gambit d'absence pour ce tour |
| Inactif 2 tours de suite | Le personnage passe en **IA d'absence** (gambits que le joueur a configurés, comme un Repêché). Ce n'est **jamais** une défaite pour le groupe |
| **Déconnexion réseau** (détectée côté serveur : socket perdu) | **Aucune pénalité** si le joueur revient avant la fin du combat ou de la Plongée : butin complet. Le gambit d'absence joue en attendant ; la main est rendue au début de la phase de cordée suivante. Une coupure isolée, une IP partagée, un incident domestique ne coûtent jamais rien |
| **Inactivité répétée** (connecté mais ne joue pas) | Rien n'est retiré sur un incident isolé. Seuls les **profils récurrents** repérés par la Sentinelle (par exemple inactif dans plus de 30 % de ses combats sur 7 jours, sans déconnexion) perdent le butin **échangeable** des combats concernés, avec message explicatif et appel possible. C'est l'anti-bot « mains absentes », recentré sur les abus |
| Abandon volontaire | Sortie de la Plongée possible entre deux salles sans pénalité ; en cours de combat, l'IA finit le combat. Le karma d'abandon de la Corne ne compte **que les sorties volontaires** (jamais les déconnexions), au-delà de 3 en 7 jours |
| Phase adverse longue | Plafond de 6 s d'animation en ×1 ; ennemis invoqués comptés dans le budget de durée du combat |

### 5.13 Exemple de tour commenté

**Contexte.** Strate I, *la Paraphie* (la civilisation des notaires). Salle 2 d'une Plongée dans les **Archives Inondées**, en **Plongée tranquille** (45 s). Mutateurs : **Tamponnage** et **Saisie** (§5.15). Cordée publique levée à la Corne : Inès (Calfat, Lyon), Valeria (Haleuse, Madrid), Caio (Saumurier, São Paulo, 280 ms de latence), et **Gaspard** (Repêché Glaneur, piloté par Caio qui l'a pris dans son escouade). Tour 3, niveau d'eau L = 1, frise « Marée dans 1 ». Dégâts du tour déjà tirés et affichés.

Ennemis et télégraphes visibles :
- ① **Lamproie-Greffière** (Init 65, 54 PV) : ligne de 4 cases vers Caio, 18 de Choc + attraction de 2 cases (vers l'eau profonde, où Caio subirait un critique au tour suivant).
- ② **Huissier de Fond** (Init 50, 90 PV, Garde 6, porteur de sceau) : avance vers Inès et prépare une **Saisie** si elle tombe.
- ③ **Clerc Gonflé** (Init 40, 38 PV) : zone en croix autour de la case de Valeria, 11 de Sel. Valeria est Mouillée (donc +30 %).

**Phase de cordée (22 s utilisées sur 45).** Les quatre plans se forment en même temps ; la file d'engagement se trie par tempo.
1. *Tempo déplacement* — **Inès** pose un déplacement d'une case (eau basse : 2 Pas) pour finir adjacente à Valeria.
2. *Tempo contrôle* — **Valeria** pose *Ancrer* (2 Souffle) sur la Lamproie : Ancrée, elle ne pourra pas attirer Caio. **Inès** pose *Digue* (3 Souffle) entre le Clerc et Valeria : la digue (40 PV) absorbe la croix. **Caio** pose *Mise en bocal* (2 Souffle) sur le cadavre du crabe : un Bocal bloque la route de l'Huissier.
3. *Tempo dégâts* — **Valeria** pose *Harpon* (3 Souffle) sur la Lamproie : 21 de Choc, cible en eau profonde, **critique « eau »** (affiché en or) → 27. La Lamproie tombe à 27 PV. Son registre de **Tamponnage** passe à 2 tampons.
4. **Gaspard** (piloté par Caio) pose *Sac sans fond* : +1 Souffle à Valeria, qui ajoute *Tir de lest* (2 Souffle) : 12 + 4 (cible dans l'eau) = 16. La Lamproie tombera à 11. Le registre de Valeria atteindrait 3 : la prévisualisation l'avertit (« prochain sort +2 Souffle »).
5. **Inès**, adjacente grâce à son déplacement, pose *Contresigner* (1 Souffle) **à la fin de la file** : le registre de Valeria repassera à 0 après ses deux tirs. Personne n'attend personne : la carte est simplement placée au bon endroit.
6. Tous valident à 22 s ; **verrou d'équipe** de 3 s ; la file se résout d'un bloc en 4 s (vitesse ×2).

**Phase adverse (4 s en ×2).** ① La Lamproie, Ancrée, frappe Caio (18) sans l'attirer. ② L'Huissier bute sur le Bocal : pas de contact, pas de Saisie. ③ La croix du Clerc frappe la digue (40 → 29 PV), Valeria est épargnée. Nouveaux télégraphes affichés.

**Phase de marée.** L passe à 2. La case de Caio passe en eau basse (il est Mouillé). La digue garde sèches les 3 cases derrière elle.

**Ce que le tour illustre.** Quatre décisions prises **en même temps**, lues sur les fantômes et une seule annoncée par ping. Le mutateur a créé un **geste coopératif** (contresigner) sans créer d'attente, parce que l'ordre se règle dans la file et non à la vitesse du clic. Caio, à 280 ms, a joué exactement comme Inès à 20 ms. Et la même salle se joue **en solo** : Caio aurait piloté Gaspard et un second Repêché, qui contresignent aussi bien qu'un humain.


### 5.14 Monstres : familles et exemples

Chaque famille **enseigne une mécanique** ([combat multijoueur, leçon 11](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)). L'IA ennemie **agit toujours** (aucune IA passive). Les monstres sont des données : statistiques, liste d'intentions, gambit de sélection, budget de puissance vérifié par simulation.

**Hauts (monde permanent, niveaux 1-30, MVP)**

| Monstre | Niveau | PV | Init | Intentions | Ce qu'il enseigne |
|---|---|---|---|---|---|
| Crabe-Amphore | 2 | 30 | 30 | Pince (CàC 6-8) ; pose une **borne** (obstacle) derrière lui | Lignes de vue, contourner |
| Goéland Saisisseur | 3 | 22 | 70 | Vol au-dessus de l'eau ; pique (6-9) puis **vole 1 consommable** si la cible est seule (rendu à sa mort) | Rester groupé, prioriser |
| Anguille de fossé | 5 | 34 | 55 | Ligne de 3 : **attire** de 2 cases vers l'eau | L'eau est dangereuse, l'Ancrage protège |
| Tourbier rampant | 8 | 70 | 20 | Lent (1 case), **avale** une créature adjacente 1 tour (la recrache au tour suivant) | Ne pas se coller au gros |
| Mère-Vase (boss de région, niv. 15) | 15 | 900 | 35 | Phase 1 : fait monter l'eau de son côté de l'arène ; phase 2 : **inverse la marée** (reflux brutal, cases de sel partout) | Lire la marée, utiliser le reflux |

**Strate I — la Paraphie (civilisation des notaires)** : noms et silhouettes alignés sur le bestiaire du volet univers (02 §8).

| Monstre | Rang de Lest | PV (gabarit) | Init | Intentions | Interaction avec les mutateurs |
|---|---|---|---|---|---|
| Clerc Gonflé | 1-10 | 38 | 40 | Croix de Sel (10-12) ; **appose un tampon** sur un personnage (son registre +1) ; à sa mort, nuage d'encre (3 cases sans ligne de vue, 2 tours) | Accélère le Tamponnage adverse |
| Huissier de Fond (porteur de sceau) | 5-15 | 90, Garde 6 | 50 | Avance de 3 et **Scellé** au contact ; annonce une « saisie conservatoire » un tour à l'avance | Applique la **Saisie** ; le Bocal le bloque, l'Ancrage l'empêche de fuir |
| Lamproie-Greffière | 5-20 | 54 | 65 | Ligne de 4, Choc + attraction de 2 | Contrée par Ancré |
| Sceau Vivant (un tampon de bureau géant, jamais un animal) | 10-25 | 45 | 45 | **Scelle une zone 2 × 2** (personne n'y entre 2 tours, sauf à la contresigner pour 1 Pas) ; se reproduit si deux Sceaux sont adjacents | Contrôle de terrain, cible prioritaire |
| Liasse | 10-25 | 40 | 55 | Se divise en 2 sous un sort de zone ; se reforme si les morceaux sont adjacents | Oblige à frapper à cible unique |
| Témoin Instrumentaire | 12-30 | 60 | 60 | **Authentifie** un ennemi : son registre ne se remplit plus tant que le Témoin vit | Ordre de priorité des cibles |
| Maître Corbillard, premier clerc (mini-boss) | 10+ | 600 | 50 | Phase 1 : « dresse procès-verbal » (télégraphe sur 2 tours, ligne totale) ; phase 2 : invoque 2 Clercs à chaque marée | Lire le sablier, gérer les adds |
| La Minute originale (boss de profondeur) | 20+ | 1 400 | 40 | Un parchemin géant : chaque sort reçu y ajoute une **clause** ; à 5 clauses, la Minute « fait exécuter » une clause **tirée et affichée à l'avance** | Le hasard avant la décision |

**Le boss de citadelle de la Strate I : Maître Aldebert Contreseing**, à Scellebourg (1 à 4 humains, Repêchés compris ; 45 minutes au plus).
- **Phase 1, « Lecture de l'acte »** (arène 14 × 16, L = 0) : Aldebert annonce 3 clauses (3 télégraphes simultanés). On en fait **annuler** une en la faisant contresigner par **deux personnages** (humains ou Repêchés) adjacents à son encrier.
- **Phase 2, « Codicille »** : la marée monte d'un cran par tour ; chaque clause non annulée scelle une case. Les digues du Calfat et les soins à risque de la Rebouteuse changent tout.
- **Phase 3, « Dernière signature »** : Aldebert tente de signer l'acte de propriété de la mer ; il faut occuper les **4 encriers** pendant un tour. Un joueur seul y parvient avec ses 2 Repêchés et une Conserve, une digue ou un Ancrage : la condition porte sur des **personnages**, jamais sur des humains.
- **Trois versions** : *récit* (ouverte à l'offre gratuite, difficulté réduite, finale narrative complète) ; *standard* (1 à 4 personnages, butin complet) ; *prestige* (cordée de 4 humains, classement et monuments). Points de reprise entre les phases. Variante de la Perle de Strate possible (§7.5).

**Strate 0 — les Fondations (la ville sous la Pile)**, Strate courte de l'accès anticipé, faite à 80 % de réutilisation (matières et modules de Bas-Pile, monstres des Vasières en « version fondation ») : Maçons Noyés (tanks qui posent des obstacles), Pilotis Rampants (invocateurs de courants), Contremaîtresse Sans-Nom (boss de citadelle de la Première Pile). Mutateurs paramétriques seulement (§5.15).

### 5.15 Mutateurs de Strate : les lois de la mer

Chaque Strate a **2 mutateurs au plus**, permanents pour toute sa durée, actifs dans **tous** ses combats, ennemis compris. Le second est **désactivable en Plongée tranquille** (classement à part). Ils sont publiés à J−45 (les lois ne sont pas un secret), et le Grimoire récompense ceux qui trouvent comment les retourner.

**Règles de conception** (révision du 4 décembre 2026) :
1. **Version solo obligatoire** : toute condition d'un mutateur ou d'un boss portant sur « un allié » est remplie par un Repêché ou une invocation. Aucune ne porte sur « un humain ».
2. **Aucun mutateur d'ordre ou d'alternance** entre alliés (l'ancien « Vice de forme » recréait l'attente) : l'ordre se règle dans la file d'engagement, jamais à la vitesse du clic.
3. Un mutateur est soit **paramétrique** (données : coût, fréquence de marée, portée), soit **moteur** (nouvelle règle codée, avec ADR et version figée pour les Échos). **Au plus un mutateur moteur par Strate.**
4. Les mutateurs sont testés en S1 et S3 **par des cordées d'inconnus multilingues**, pas entre amis.

**Strate 0 — les Fondations** (un chantier qui s'est déclaré achevé)

| Mutateur | Type | Règle |
|---|---|---|
| **Eaux mortes** | Paramétrique | La marée monte tous les 2 tours au lieu de 3 ; les reflux laissent du sel 3 tours |
| **Courant de fond** (optionnel en tranquille) | Paramétrique | Toute case d'eau est un courant orienté vers le centre de la salle |

**Strate I — la Paraphie** (un empire de notaires qui voulut légaliser la mer)

| Mutateur | Type | Règle | Ce qu'il fait jouer |
|---|---|---|---|
| **Tamponnage** | Moteur | Chaque sort lancé ajoute un tampon au registre du lanceur. À 3 tampons, chaque sort coûte +2 Souffle. Un allié **adjacent** (humain, Repêché ou Conserve) peut **contresigner** (1 Souffle) pour remettre le registre à zéro. Les ennemis ont aussi un registre | Se rapprocher, placer la contresignature au bon endroit de la file, faire tamponner l'ennemi |
| **Saisie** (optionnel en tranquille) | Paramétrique (sur les monstres porteurs de sceau) | Un ennemi porteur de sceau qui met un personnage à terre **désactive l'une de ses reliques** ; on la récupère en le tuant dans les 2 tours | Priorité de cible, Ancrage pour l'empêcher de fuir |

**Strate II — Carnace** (une corporation de barbiers-chirurgiens, prévue ; vocabulaire médical et corporatif, jamais ecclésiastique)

| Mutateur | Type | Règle |
|---|---|---|
| **Saignée réglementaire** | Moteur | Tout soin inflige d'abord à la cible 50 % de sa valeur en dégâts, puis rend 150 % en régénération sur 2 tours. On soigne à l'avance, jamais en urgence. La Rebouteuse y excelle |
| **Lignes de découpe** (optionnel) | Paramétrique | Le sol est peint de lignes pointillées ; un coup porté le long d'une ligne vers une cible sur la même ligne est critique |

**Strate III — Escompte** (des banquiers qui ont emprunté à la marée, en réserve)

| Mutateur | Type | Règle |
|---|---|---|
| **Dette différée** | Moteur | Les dégâts reçus sont payés au tour suivant ; on peut les **refinancer** sur une unité adjacente avec 20 % d'intérêts |
| **Faillite** (optionnel) | Paramétrique | Un ennemi qui tombe avec une dette en cours inflige sa dette à ses voisins |

**Ressacs** : un mutateur **paramétrique** inédit chacun (exemples : « Brume de fond » : lignes de vue à 5 cases ; « Grande vive-eau » : la marée monte de 2 crans d'un coup tous les 4 tours ; « Sel noir » : les cases de sel infligent 4 de Sel).

### 5.16 Reliques draftées en Plongée

- **Draft** : après les salles 1, 2 et 4, la cordée voit **3 reliques, +1 par humain** (2 humains : 4 ; 4 humains : 6). Chaque humain en prend une à tour de rôle (l'ordre tourne à chaque draft) ; les Repêchés n'en prennent pas, mais en profitent si elles ciblent « la cordée ».
- **Durée** : une relique dure **jusqu'à la fin de la Plongée**. Elle ne sort jamais de la Plongée (le Lest de Strate est autre chose, §7.4).
- **Rareté** : commune, peu commune, singulière. Les taux sont publics. Une relique singulière peut **casser un mutateur**.
- **Relance** : une relance de draft par Plongée, payée en Sel (puits monétaire).
- **Budget de puissance** : chaque relique est notée par le simulateur ; une Plongée générée doit rester dans une fenêtre de difficulté sans que les reliques en sortent (certification par simulation, greffe c6).

**Exemples (30 au MVP, 15 à 20 nouvelles par Strate)**

| Relique | Rareté | Effet | Type |
|---|---|---|---|
| **Amarre** | Peu commune | Deux humains liés partagent leurs Pas : les Pas non utilisés de l'un sont disponibles pour l'autre ce tour | **Cordée** (inactive avec un Repêché) |
| **Main courante** | Commune | Quand deux humains frappent la même cible dans la même phase, le second sort coûte 1 Souffle de moins | **Cordée** |
| **Nœud de chaise** | Peu commune | Un humain peut relever un Spectre à 2 cases (au lieu d'adjacent) | **Cordée** |
| **Pavillon commun** | Singulière | Si les 4 humains finissent un tour adjacents à au moins un autre humain, +1 Souffle pour tous au tour suivant (plafond respecté) | **Cordée** |
| Lest d'or | Commune | +1 Pas si l'on commence son tour dans l'eau | Individuelle |
| Coquille vide | Commune | La première fois de chaque combat qu'on tombe à 0 PV, on reste à 1 PV | Individuelle |
| Bouée ventrue | Commune | Immunité contre la noyade en eau profonde | Individuelle |
| Sceau retourné | Singulière | (Strate I) Les tampons de votre registre s'appliquent à la cible au lieu de vous | **Casse un mutateur** |
| Contre-lettre | Singulière | (Strate I) La Saisie ne s'applique plus à la cordée ; un ennemi porteur de sceau tué rend une charge de relique | **Casse un mutateur** |
| Échelle des crues | Peu commune | Une fois par combat, retarder la marée de 2 tours (engagé en phase de cordée) | Cordée entière |
| Sel de veuve | Peu commune | Vos dégâts de Sel sur une cible Mouillée appliquent Salé | Individuelle |
| Corne fêlée | Commune | Révèle le télégraphe +2 de l'ennemi ① chaque tour | Cordée entière |

### 5.17 Solo et Repêchés

- Le joueur seul part avec **jusqu'à 2 Repêchés**, des PNJ gratuits repêchés dans la mer (des marins d'autres époques, avec une histoire courte écrite à la main). Chaque Repêché a **une classe jouable** et un kit réduit à 6 sorts.
- **Deux modes, au choix du joueur, à tout moment hors combat** :
  - **Piloté** : le joueur décide pour ses Repêchés comme pour son personnage. C'est **l'escouade dans un seul client** que demande le besoin n° 3 de l'étude (5 familles de sources sur 5) et ce qu'aime le multi-compteur : décider pour plusieurs personnages. Disponible en solo, en Plongée non classée, dans les Ressacs, les Échos et la citadelle standard.
  - **Gambits** : 4 lignes « si… alors… » choisies parmi une liste (par exemple « si un allié est à moins de 30 % de PV : s'interposer »).
- **Bornes** : efficacité plafonnée à **75 %** d'un humain (A/B en alpha entre 60 et 85 %, mesure de la part de cordées humaines), aucun soin critique, **pas de ligne de butin propre** (le butin revient au joueur, sans pénalité), pas de relique au draft, aucune relique de cordée. Ils **remplissent toute condition « allié »** des mutateurs et des boss (contresigner, occuper un encrier).
- **Réservé aux humains** : les bonus par humain, les reliques de cordée, la Plongée classée Cordée, la citadelle *prestige*.
- **Un humain remplace un Repêché** à tout moment entre deux salles (la Corne reste levée pendant la Plongée).
- **Repêchés de quête** : certains Repêchés ne rejoignent le joueur que s'il les **sauve** dans une quête ; un Repêché qu'on laisse à la mer est perdu pour ce personnage (choix à conséquence personnelle, §7.7).
- La décision de P2 reste **opposée** à celle de P1 : **aucune copie de joueur**. On parie que des PNJ pilotables suffisent au besoin « d'équipe sans dépendre des autres » [À PROUVER en S3, questionnaire auprès d'anciens multi-compteurs] ([voix des joueurs, signal 8](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).

### 5.18 PvP : la Joute de l'Étale (résumé, détails au §12)

Normalisé, planification **simultanée des deux camps**, résolution en phases, file solo et file équipe séparées, 3 contre 3. Le PvP ne contamine jamais le PvE : coefficients séparés.

### 5.19 Équilibrage

- **Simulation d'abord** : le moteur déterministe tourne sans tête ; chaque patch est précédé d'un **échantillonnage stratifié** des configurations (classe × kit × mutateurs × reliques fréquentes), avec un intervalle de confiance publié par indicateur. Le volume réel dépend du débit mesuré au spike T5 (combats par heure et par cœur, glouton et MCTS) ; on ne promet pas « 200 000 combats par configuration ».
- **Règle publique** (publiée au jour 1) :
  - PvE : aucune classe ne doit avoir, en Plongée classée simulée **et** observée, un taux de réussite hors de **±7 points** de la moyenne ; aucun sort ne doit être équipé par plus de **85 %** des joueurs d'une classe.
  - PvP : taux de victoire par classe en Joute classée entre **45 et 55 %** ; taux de choix au-delà de 40 % = révision.
- **Cadence** : révision toutes les **4 semaines** ; **préavis de 2 semaines** dans le post principal ; aucune promotion à moins de 2 semaines d'un changement d'équilibrage ; journal publié avec les données de simulation ([SECRETS, Loi 1 bis](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Équilibrer par le haut** de préférence ; **respec gratuite et instantanée** (armurerie de kits) à chaque changement ; jamais de refonte de classe sans vote consultatif à 70 %.
- **Pendant une Strate** : aucun changement de mutateur ; les correctifs d'urgence ne touchent que les bugs et les exploits, annoncés en moins de 2 h.

---
## 6. Classes

### 6.1 Règles communes

- **7 classes** sont conçues ici : **4 à l'accès anticipé** (Calfat, Haleuse, Glaneur, Saumurier), puis la **Rebouteuse** (novembre 2028, avant la Strate I), la **Sonneuse de brume** (avec la Strate II) et le **Lamaneur** (après la 1.0). L'arrivée des classes est **découplée** de la cadence des Strates (production) ; jamais vendue.
- **Épiphanie** : le sort de niveau 20 de chaque classe est surnaturel (la nacre du Rendu se réveille), une fois par combat, avec une mise en scène gravée de 2 s, passable. C'est le « moment épique » de la classe, celui des clips.
- Chaque classe a **10 sorts** débloqués aux niveaux 1, 2, 4, 6, 8, 10, 12, 14, 17 et 20 : **le kit complet arrive au niveau 20** (le jeu commence au niveau 1, [voix des joueurs, signal 22](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).
- On équipe **6 sorts** (niveaux 1 à 9), **7** (10 à 19) puis **8** (20 et plus), choisis hors combat. Armurerie : 5 kits sauvegardés, changement gratuit hors combat.
- **En Strate, tout le monde a le kit complet** (le « kit de plongée ») : le novice de niveau 10 a les mêmes options qu'un vétéran de niveau 40. C'est ce qui rend le départ à égalité réel.
- **2 postures** par classe (§5.9).
- **Maîtrises** : chaque sort a 1 à 2 **variantes** à budget égal, débloquées en jouant (§7.3).
- **Silhouette** lisible en noir à 48-64 px, **une pose et une animation d'attente signatures**, équipement visible par calques ([voix des joueurs, signal 16](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).
- **Un soigneur, jamais obligatoire** : la **Rebouteuse** soigne vraiment, mais **à risque** (ses soins se paient en PV ou en dette de Souffle, §6.9). La survie de toute cordée sans elle passe par le placement, les digues, les leurres et les détournements : la règle de simulation « toute composition finit une Plongée profonde » (§6.8) interdit qu'elle devienne indispensable.
- **Personnages genrés au choix** : le nom de classe s'accorde (Calfat / Calfate, Haleur / Haleuse, etc.) ; le genre affiché ici est celui de la planche de référence.
- Les noms sont **originaux** et vérifiés contre les classes de l'installé et des grands jeux du genre ; localisation native ES et PT-BR (par exemple *Calafate* / *Calafate*, *Sirgadora* / *Sirgadora*), à valider par des relecteurs natifs.

Notation des sorts : **S** = Souffle ; **P** = portée (cases) ; « ligne » = en ligne droite ; « ≈ » = lançable depuis l'eau profonde.

### 6.2 Calfat — le tonneau qui tient la mer

- **Silhouette** : corps en tonneau cerclé de fer, maillet de calfatage, seau de brai à la ceinture.
- **Rôle** : protecteur et **bâtisseur de terrain**. Il goudronne des cases, bâtit des digues qui retiennent la marée, provoque en réorientant les télégraphes.
- **Fantasme** : « je tiens la ligne d'eau pour que les autres passent ».
- **Difficulté** : 2/5. Classe recommandée au premier lancement.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | Coup de maillet | 2 | CàC | 14-18 Choc, repousse de 1 |
| 1 | Goudronner | 2 | 1-3 | Croix de 1 : cases de goudron pendant 3 tours |
| 2 | **Digue** | 3 | 1-2 | Crée une digue de 3 cases en ligne (40 PV, hauteur 1). Bloque la ligne de vue, absorbe les zones qui la traversent et **garde sèches** les cases derrière elle tant qu'elle tient |
| 4 | Étoupe | 2 | soi | Abrité 1 tour, retire Mouillé |
| 6 | Cerclage | 3 | 1-4 | **Provocation** : le prochain télégraphe ciblé de l'ennemi est réorienté vers le Calfat |
| 8 | Tonneau roulant ≈ | 3 | ligne 4 | Se déplace en roulant jusqu'à 4 cases sans dépenser de Pas ; 10-14 Choc aux ennemis traversés |
| 10 | Mettre en perce | 4 | CàC | 20-26 Choc ; Englué 2 tours si la cible est sur du goudron |
| 12 | Radoub | 2 | adjacent | Retire un état à un allié et lui donne 10 % de ses PV max en armure (1 tour) |
| 14 | Flottaison ≈ | 2 | soi | Ne peut être poussé ce tour ; un allié adjacent en eau profonde est porté (pas de noyade) |
| 20 | **Épiphanie : Mur de la Grande Eau** | 5 | zone 2 | La mer se dresse en rempart autour du Calfat : toutes les cases à 2 cases deviennent sèches pendant 2 tours quel que soit le niveau d’eau, et les télégraphes ennemis qui traversent le rempart sont brisés (une fois par combat) |

**Postures** : *Interposition* (un allié adjacent ciblé : le Calfat encaisse 50 % à sa place) ; *Contre-maillet* (attaqué au corps à corps : repousse l'attaquant de 1).
**Maîtrises (exemples)** : *Digue percée* (les alliés traversent la digue ; 25 PV au lieu de 40) ; *Goudron chaud* (le goudron inflige 4 de Sel par tour au lieu d'engluer).
**Synergies** : avec la Haleuse (attirer sur le goudron), avec le Saumurier (bocaux + digues = couloir), avec le Lamaneur (les courants buttent sur les digues).

### 6.3 Haleuse — la ligne et l'ancre

- **Silhouette** : grande diagonale du harpon dans le dos, rouleau de corde à la hanche, bottes de pêche.
- **Rôle** : dégâts à distance et **contrôle de position** : elle attire, ancre, tend des lignes.
- **Fantasme** : « ce que je touche, je le ramène ».
- **Difficulté** : 3/5.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | **Harpon** | 3 | 2-6 ligne | 16-22 Choc ; crée une **Ligne** entre la Haleuse et la cible (2 tours) |
| 1 | Tir de lest | 2 | 3-7 | 10-14 Choc, +4 si la cible est dans l'eau |
| 2 | Rembobiner | 2 | cible harponnée | Tire la cible de 3 cases vers soi, **ou** se tire soi-même de 3 cases vers elle |
| 4 | Ancrer | 2 | 1-5 | Ancré 2 tours (allié ou ennemi). Un allié ancré est immunisé contre les courants et les attractions |
| 6 | Gaffe | 2 | 1-2 | 12-16 Choc, attire de 2 |
| 8 | Œil de vigie | 1 | soi | +2 portée au prochain sort ; révèle les ennemis cachés dans la brume |
| 10 | Filin tendu | 3 | entre 2 cibles harponnées | Ligne infranchissable (2 tours) ; 8 Choc à qui la traverse de force |
| 12 | Trident de grève | 4 | 3-6 | Ligne de 3 cases : 14-18 Choc |
| 14 | Coup de roulis | 2 | soi | +2 Pas ce tour (plafond de 5) |
| 20 | **Épiphanie : La Baleinière noyée** | 5 | 6 | Une épave spectrale surgit du sol, harponne jusqu’à 3 cibles et les hale toutes au centre de la zone (une fois par combat) |

**Postures** : *Riposte de ligne* (un ennemi entre à 2 cases : tir automatique de 8 Choc) ; *Point fixe* (ne peut être déplacée ni attirée).
**Maîtrises** : *Harpon barbelé* (moins de dégâts, mais la Ligne dure 3 tours) ; *Ancre flottante* (Ancrer peut se poser sur une case d'eau : tout ce qui y entre est Ancré).

### 6.4 Glaneur — celui qui lit la houle

- **Silhouette** : sac énorme sur le dos, plus gros que lui, longue-vue en bandoulière, bâton de grève.
- **Rôle** : **soutien par l'information**. Il lit les télégraphes du tour +2, les détourne, les vole. Utile, jamais critique.
- **Fantasme** : « je sais ce que la mer va faire avant elle ».
- **Difficulté** : 4/5 (la classe des tacticiens).

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | Lire la houle | 1 | 1-8 | Révèle à toute la cordée le télégraphe +2 d'un ennemi |
| 1 | Jet de bric-à-brac | 2 | 2-5 | 10-14 Choc, Désorienté |
| 2 | **Détourner** | 3 | 1-5 | Fait pivoter de 90° la zone télégraphiée d'un ennemi (sens au choix) |
| 4 | Sac sans fond | 2 | adjacent | Donne 1 Souffle à un allié (une fois par tour, plafond respecté) |
| 6 | Caillou au fond | 2 | 1-4 | Pose un leurre : les ennemis dont la cible est hors de portée frappent le leurre |
| 8 | Échange de poches | 3 | 1-4 | Échange les positions de deux alliés |
| 10 | **Chiper l'intention** | 3 | 1-3 | Annule le télégraphe d'un ennemi ; le Glaneur le met « en poche » et peut le relancer au tour suivant, à 50 %, dans la direction de son choix |
| 12 | Fouille | 2 | cadavre adjacent | Choisit 1 consommable de combat parmi 3 **affichés** |
| 14 | Retarder | 2 | 1-5 | L'ennemi passe en dernière position de la frise ce tour |
| 20 | **Épiphanie : Lire la mer** | 4 | soi | Le Glaneur entend la mer : tous les télégraphes ennemis à +2 sont révélés, il en détourne un et rejoue la dernière action d’un allié à 60 % (une fois par combat) |

**Postures** : *Main leste* (ciblé par un télégraphe : −25 % de dégâts) ; *Guetteur* (révèle en permanence le télégraphe +2 des ennemis à 3 cases).
**Garde-fou** : le Glaneur n'a aucun sort qui empêche **à lui seul** un télégraphe de boss en phase finale (les boss ont une intention « verrouillée » par phase, marquée d'un cadenas).

### 6.5 Saumurier — le conservateur des morts

- **Silhouette** : bocal géant sur le dos où flotte quelque chose, tablier taché, louche-sceptre.
- **Rôle** : **invocateur de conservation** et contrôleur. Il met les cadavres en saumure pour en faire des obstacles (Bocaux) ou des alliés éphémères (Conserves). Humour noir PEGI 16, jamais gore gratuit.
- **Fantasme** : « rien ne se perd, tout se conserve ».
- **Difficulté** : 3/5.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | Saumure ≈ | 2 | 1-4 | 8-12 Sel, Salé |
| 1 | **Mise en bocal** | 2 | cadavre 1-3 | Le cadavre devient un **Bocal** (obstacle, 30 PV, hauteur 1) |
| 2 | Macération | 2 | 1-5 | 6 Sel par tour pendant 3 tours ; si la cible meurt, son cadavre est « pré-salé » (la Conserve qui en sort coûte 2 S de moins) |
| 4 | Étiquetage | 1 | 1-6 | Si la cible meurt, elle laisse un cadavre (même les créatures « sans cadavre ») |
| 6 | **Réveil en conserve** | 4 | cadavre 1-3 | Le cadavre devient une **Conserve** pendant 2 tours : 50 % des PV d'origine, un seul sort du monstre, gambit simple. 2 Conserves au plus |
| 8 | Vinaigre | 3 | 2-5 | Zone de 1 : 12-16 Sel, retire Abrité |
| 10 | Cuve | 3 | 1-3 | Zone 2 × 2 de cases de sel (3 tours) |
| 12 | Ouvrir le bocal | 3 | Bocal 1-6 | Détruit un Bocal : 10-14 Sel en zone de 1, Salé |
| 14 | Bouillon des morts | 2 | Bocal adjacent | Consomme un Bocal : soigne un allié de 12 % de ses PV max (sous Saignée réglementaire, ce soin blesse d'abord) |
| 20 | **Épiphanie : Le Grand Bocal** | 5 | carte | Tous les cadavres de la carte se relèvent un tour comme Conserves, puis deviennent des Bocaux (une fois par combat) |

**Postures** : *Odeur de saumure* (ennemis adjacents : −1 Pas) ; *Conservation* (en Spectre, le Saumurier a 2 Murmures par tour au lieu d'un).
**Garde-fou** : les Conserves ne comptent pas comme des humains ni comme des Repêchés et ne déclenchent aucune relique de cordée.

### 6.6 Sonneuse de brume — la cloche qui égare (Strate I)

- **Silhouette** : cloche de bronze portée en sac à dos, perche à battant, capuche d'où sort de la brume.
- **Rôle** : **contrôle de vision et d'agressivité**. Elle crée de la brume (ligne de vue coupée), attire les intentions vers sa cloche, repousse au son.
- **Fantasme** : « dans ma brume, c'est moi qui décide qui ils voient ».
- **Difficulté** : 3/5.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | Brume | 2 | 1-4 | Zone de 1 (2 tours) : bloque la ligne de vue ; une attaque lancée **depuis** la brume vers l'extérieur est critique (« embusqué ») |
| 1 | Coup de battant | 2 | CàC | 12-16 Choc, Désorienté |
| 2 | **Cloche d'appel** | 3 | 1-5 | Pose la cloche sur une case : les télégraphes ciblés non verrouillés des ennemis à 4 cases se réorientent vers elle (la cloche a 35 PV) |
| 4 | Corne de brume | 3 | cône 3 | Repousse de 2 tous les ennemis du cône |
| 6 | Glas | 2 | 1-6 | 10-14 Choc ; +6 si la cible est dans la brume |
| 8 | Voile | 2 | allié 1-4 | L'allié est intangible pour les télégraphes ciblés ce tour (pas pour les zones) |
| 10 | Banc de brume | 4 | ligne 5 | Mur de brume de 5 cases (2 tours) |
| 12 | Écho | 2 | cloche | La cloche répète le dernier sort de la Sonneuse depuis sa case, à 50 % |
| 14 | Sonner le quart | 1 | soi | +1 Souffle au tour suivant si elle n'a pas bougé ce tour |
| 20 | **Brouillard de la Grande Eau** | 5 | carte | Toute la carte est dans la brume 1 tour : seuls les ennemis adjacents voient leurs cibles (une fois par combat) |

**Postures** : *Résonance* (un ennemi frappe la cloche : Désorienté) ; *Silence* (la Sonneuse ne peut pas être ciblée tant qu'elle est dans la brume, mais ne peut pas lancer Glas).

### 6.7 Lamaneur — le pilote des courants (Strate II)

- **Silhouette** : longue gaffe, bouées en bandoulière, lanterne de port au bout d'une perche.
- **Rôle** : **positionnement d'équipe**. Il crée des courants, pose des bouées vers lesquelles les alliés peuvent se haler, échange les places et prépare les critiques de dos.
- **Fantasme** : « je fais entrer tout le monde au bon endroit ».
- **Difficulté** : 4/5.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | Coup de gaffe | 2 | 1-2 | 12-16 Choc ; tourne la cible de 180° (expose son dos) |
| 1 | **Bouée** | 2 | 1-5 | Pose une bouée : tout allié à 4 cases peut se haler jusqu'à elle pour 1 Pas |
| 2 | **Courant** | 3 | 1-5 | Crée 3 cases de courant orientables (3 tours) |
| 4 | Lancer d'amarre | 2 | allié 1-4 | Tire un allié de 3 cases vers soi |
| 6 | Pilotage | 2 | allié 1-4 | L'allié gagne +2 Pas ce tour (plafond de 5) |
| 8 | Remous | 3 | 2-5 | Zone de 1 : 12-16 Choc, chaque cible est poussée d'une case dans une direction choisie |
| 10 | Lanterne | 1 | 1-6 | Marque une cible : les alliés qui la frappent de dos infligent +20 % |
| 12 | Contre-courant | 2 | case de courant | Inverse un courant existant (y compris ceux de la salle) |
| 14 | Mouillage | 2 | soi | Le Lamaneur et les alliés adjacents ignorent la marée ce tour |
| 20 | **Grande marée** | 5 | carte | Tous les courants de la carte s'activent deux fois cette phase de marée (une fois par combat) |

**Postures** : *Main sur la gaffe* (un allié adjacent est poussé : le Lamaneur annule la poussée) ; *Vigie de port* (au début de chaque tour, déplace gratuitement une bouée d'une case).

### 6.9 Rebouteuse — celle qui remet les os (novembre 2028, avant la Strate I)

*(Section ajoutée le 4 décembre 2026 ; numérotée 6.9 pour ne pas décaler les renvois existants.)*

- **Silhouette** : petite, épaules énormes, **tablier de cuir couvert d'os** cousus (attelles, osselets), une **lancette** et un seau de sangsues à la ceinture. Signature à 48 px : le triangle des épaules et le seau.
- **Rôle** : **soutien-soigneuse à risque**. Elle soigne fort, mais chaque soin se paie : en PV propres (saignée), en dette de Souffle au tour suivant, ou en déplaçant la douleur sur un ennemi.
- **Fantasme** : « je vous recolle, mais ça va faire mal ».
- **Difficulté** : 4/5. Dans le monde, les rebouteux soignent les Pilleurs que les médecins de la Pile refusent.

| Niv. | Sort | S | P | Effet |
|---|---|---|---|---|
| 1 | **Remettre en place** | 2 | adjacent | Soigne un allié de 18-22 % de ses PV max ; la Rebouteuse perd 8 % des siens |
| 1 | Coup d'attelle | 2 | CàC | 12-16 Choc ; Désorienté |
| 2 | **Saignée** | 3 | 1-4 | Retire jusqu'à 25 PV à un allié et les rend, doublés, au tour suivant ; si l'allié tombe entre-temps, il revient à 1 PV |
| 4 | Sangsue | 2 | 1-4 | 10-14 Sel ; la moitié des dégâts soigne l'allié le plus blessé à 3 cases |
| 6 | Garrot | 2 | adjacent | L'allié ne peut pas descendre sous 1 PV ce tour ; il perd 1 Pas au tour suivant |
| 8 | Transfert de douleur | 3 | 1-5 | Les dégâts reçus par un allié ce tour sont infligés à 50 % à l'ennemi qui les a causés ; la Rebouteuse en encaisse 20 % |
| 10 | Rebouteuse de terrain | 3 | soi | Abritée 1 tour ; relève un Spectre à 2 cases pour 2 Souffle au lieu de 3 |
| 12 | Os de rechange | 2 | 1-3 | Retire un état à un allié et l'applique à la Rebouteuse |
| 14 | Dette de soin | 1 | soi | +2 Souffle ce tour, −2 au tour suivant (plafond respecté) |
| 20 | **Épiphanie : Remettre les os** | 5 | carte | Tous les Spectres alliés se relèvent à 40 % de leurs PV ; la Rebouteuse perd 25 % des siens (une fois par combat) |

**Postures** : *Main sûre* (un allié adjacent descend sous 20 % : soin automatique de 10 %, payé en PV par la Rebouteuse) ; *Instinct d'os* (attaquée au corps à corps : l'attaquant est Désorienté).
**Garde-fous** : aucun soin gratuit ; une cordée sans Rebouteuse doit rester à ≥ 70 % du meilleur trio en simulation (§6.8) ; un Repêché Rebouteux soigne au plus 75 % d'un humain. La Rebouteuse est le cœur jouable de la Strate II (Saignée réglementaire).

### 6.8 Matrice des rôles et de la cordée idéale

| Classe | Dégâts | Contrôle | Protection | Information | Mobilité d'équipe | Joue avec l'eau |
|---|---|---|---|---|---|---|
| Calfat | ●● | ●● | ●●●● | ● | ● | ●●●● (digues) |
| Haleuse | ●●●● | ●●● | ● | ● | ●● | ●● (critiques d'eau) |
| Glaneur | ● | ●●● | ●● | ●●●● | ●● | ● |
| Saumurier | ●●● | ●●● | ●● | ● | ● | ●● (sel) |
| Sonneuse de brume | ●● | ●●●● | ●●● | ●● | ● | ● |
| Lamaneur | ●● | ●● | ● | ● | ●●●● | ●●●● (courants) |
| Rebouteuse | ● | ●● | ●●●● (soins à risque) | ● | ●● | ● |

Toute composition de 4 classes différentes, ou même de 4 fois la même classe, doit pouvoir finir une Plongée profonde (règle de simulation : taux de réussite ≥ 70 % du meilleur trio pour toute composition). **Aucune composition obligatoire.**

---

## 7. Progression

### 7.1 Vue d'ensemble : trois couches, une seule qui repart à zéro

| Couche | Durée de vie | Ce qu'elle contient | Remise à zéro ? |
|---|---|---|---|
| **Personnage** (permanent) | Pour toujours | Niveau 1-60 (30 à l'accès anticipé), sorts débloqués, équipement permanent, **reliques d'époque**, Sel, métiers (à l'échelle du compte), maîtrises, cosmétiques, titres, collections, Atlas, réputation | **Jamais** |
| **Lest** (de Strate) | Une Strate | Rang de Lest 1-30 (le **gabarit** de puissance), équipement de Strate, trouvailles, consommables de Strate | Seul le **gabarit** repart de zéro, pour tous le même jour ; chaque objet est d'abord **converti** en acquis permanent (§7.6) |
| **Plongée** | 20-45 min | Reliques draftées, prime de profondeur | Oui, à chaque Plongée (format roguelite assumé) |

### 7.2 Le monde permanent : niveaux 1 à 60

- **Paliers d'ouverture** : niveau 30 à l'accès anticipé (Vasières, Lande), 40 avec la Strate I (Orgues de Basalte), 50 à la 1.0 (Mangrove des Pendus), 60 ensuite (La Salière). Chaque palier arrive avec sa région écrite à la main et son chapitre du fil rouge.
- **Rythme** : niveau 30 en environ 33 h ; niveau 60 en **120 à 150 h** au total, à 5 h par semaine sur plusieurs Strates ([contrat de temps](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)). Kit complet au niveau 20 (environ 15 h). Au-delà de 30, la progression est surtout **horizontale** (panoplies, maîtrises, reliques d'époque) : la verticale ne crée jamais d'écart en Strate, où le niveau n'apporte aucune puissance.
- **Courbe** : niveaux 1-10 en 3 h (tutoriel et première région), 10-20 en 12 h, 20-30 en 18 h, 30-40 en 22 h, puis environ 25 h par palier de 10.
- **Élan** (bonus de repos) : XP de combat ×2, cumulé hors ligne à raison d'une journée d'élan par jour d'absence, plafonné à 7 jours. Présenté comme un bonus, jamais comme une pénalité.
- **Courant porteur** : en Strate, XP de Lest ×2 tant que le rang de Lest est sous la **médiane** de la cohorte active.
- **Caractéristiques** : pas de points à répartir. Cinq statistiques d'équipement : **Vigueur** (PV), **Frappe** (% de dégâts), **Garde** (réduction fixe), **Soin** (% des soins donnés), **Ténacité** (réduction de la durée des états). Aucune statistique ne touche le Souffle ni les Pas (plafonds codés).
- **Équipement permanent** : 7 emplacements (Outil, Couvre-chef, Vareuse, Ceinture, Bottes, 2 Breloques). Itemisation **par budget** : chaque emplacement a un budget de points par palier de 10 niveaux ; un objet répartit ce budget et peut porter **un effet de panoplie horizontal** (par exemple « Digue : +1 case de longueur, −10 PV »).
- **Paliers** : un palier d'équipement tous les 10 niveaux ; au niveau 40, l'équipement devient **horizontal** (panoplies qui modifient des sorts, pas des chiffres plus gros). Aucun équipement n'est périmé de plus d'un palier par an.
- **Où progresser** : quêtes des Hauts (fil rouge écrit à la main), chasses de surface (combats de 2 à 4 min), Plongées des Hauts (puits permanents), régions-citadelles des Strates passées.

### 7.3 Maîtrises : la progression horizontale permanente

- Chaque sort a 1 ou 2 **variantes** à **budget égal** (vérifié par simulation : écart de puissance ≤ 3 % en Plongée de référence).
- On débloque une variante en **utilisant** le sort dans des conditions précises (« réussir 30 critiques d'eau avec Harpon ») ou en découvrant une combinaison au Grimoire.
- Les maîtrises sont **à l'échelle du compte** et **utilisables en Strate dès le rang 1** : c'est de l'**option**, pas de la puissance.
- Un nouveau joueur reçoit **une variante de départ par classe** pour que la vitrine des maîtrises ne soit jamais vide.

### 7.4 La Strate : rang de Lest et équipement normalisé

- **Entrée** : niveau 10 minimum (fin du tutoriel des Hauts).
- **Gabarit** : en Strate, les statistiques de l'équipement permanent sont **ignorées** ; chaque personnage a le gabarit de son **rang de Lest** (PV, Frappe, Garde). Le niveau permanent n'apporte **aucune puissance** en Strate, seulement l'accès et les maîtrises (des options). Tout le monde a le kit complet.
- **Rang de Lest 1 à 30** en **8 à 12 h** ; Strate bouclable en **15 à 25 h**. Au-delà, tout est prestige.
- **Équipement de Strate** : 4 emplacements (Lest de tête, de coque, de quille, de main), au style de la civilisation (gravure de l'époque). Il vient du craft de Strate et des boss ; budget par rang ; aucun aléa d'amélioration.
- **Trouvailles** : reliques persistantes pour la durée de la Strate (2 emplacements), plus faibles qu'une relique de Plongée, obtenues par quêtes de Strate.
- **Plongée classée** : **illimitée** ; seules les **3 meilleures de la semaine** comptent au classement (aucun jeton, aucune énergie). Équipement **entièrement normalisé** (gabarit fixe, trouvailles et reliques d'époque désactivées) : seuls le talent, le kit, les maîtrises et la coopération comptent. Un **mode entraînement** reproduit exactement les conditions classées, hors classement, pour s'exercer.

### 7.5 Le Graal de Strate : la Perle

Chaque Strate a **sa Perle**, l'objet mythique de son époque.
- **Socle garanti** : une **Perle terne** par une quête de Strate faisable en solo (avec Repêchés) en 12 à 15 h. Effet : cosmétique gravé + titre.
- **Variante prestigieuse** : la **Perle orientée** (une par boss nommé, soit 3 ou 4 variantes par Strate), lâchée par les boss **nommés** en cordée.
  - **Table publique** (multiplicateurs compris) ; taux de base 2 % par victoire, **jamais sous 1 % sans pitié** ;
  - **Pitié visible** : chaque échec ajoute 0,5 point ; garantie à la 40ᵉ victoire sur le même boss ;
  - **seuil d'alerte fixé avant la mise en ligne** : si plus de 15 % des participants actifs ont une Perle orientée avant la semaine 6, la table est **gelée** (jamais baissée en cours de Strate, on corrige à la suivante) ([voix des joueurs, signal 12](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).
- **Après la Strate** : la Perle devient un **trophée permanent** serti au **Collier des marées** du personnage (visible en jeu, un emplacement par Strate) et un objet de vitrine pour la maison.

### 7.6 Conversion de fin de Strate (publiée à J−45, immuable)

**Principe** (révision du 4 décembre 2026) : la Strate doit laisser de la **puissance horizontale permanente**, et l'écran de fin montre **d'abord ce qui reste**, ensuite ce qui est « laissé à la mer ». Plus rien n'est détruit.

| Ce qu'on a en Strate | Ce que ça devient pour toujours | Taux |
|---|---|---|
| **Chaque pièce de Lest de rang ≥ 15** | Une **relique d'époque** : son effet de panoplie (par exemple « Registre relié : votre premier sort de chaque combat ne remplit pas votre registre » devient « votre premier sort de chaque combat coûte 1 Souffle de moins ») utilisable dans les **Hauts, les Échos, les Ressacs et les citadelles**, à budget égal avec les panoplies permanentes, **jamais en classé** ; plus l'apparence gravée de l'objet | 1 pour 1 ; 3 reliques d'époque équipables à la fois |
| Trouvailles | **Trouvaille gravée** : un emplacement permanent supplémentaire, effet réduit de moitié | 1 trouvaille par Strate |
| Rang de Lest atteint | XP permanente, **maîtrise d'époque** (une variante de sort au style de la civilisation) et titre de rang | Rang 30 = 1 maîtrise d'époque garantie |
| Perle terne ou orientée | Trophée au Collier des marées, titre, vitrine | 1 pour 1 |
| Pages du Grimoire découvertes | Nom gravé au Grimoire canonique | — |
| Meilleure Plongée classée | **Fossile** au Musée (replay) | — |
| Exploits de cordée | Maîtrises et titres | Table d'exploits |
| Contributions à la Remontée et aux Concessions | Nom gravé sur un pilotis du monument de la Strate | Palier atteint |
| Sel | **Rien à convertir** : le Sel est la monnaie permanente | — |
| **Laissé à la mer** | Le seul **gabarit** de rang (le chiffre qui fixe PV, Frappe et Garde en Strate) | — |

Règles : la conversion est **automatique** (aucune action, aucun vendeur à trouver). Une erreur découverte après coup ne se corrige **qu'à la hausse**. Le taux n'est jamais modifié après sa publication. La fiche « Si la Strate finissait maintenant » (§18.4) est disponible dès le premier jour.


### 7.7 Collections, Atlas et quête ultime

- **Bestiaire** de toutes les Strates (fiche de chaque monstre, ses intentions, sa Fiche de fabrication).
- **Atlas de la Grande Eau** : une page par Strate (zones, lois, personnages, fin). Une page complète donne un cosmétique de carte gravée.
- **Quête ultime permanente, « Le Fond »** : qui fait monter et descendre la Grande Eau ? Chaque Strate révèle un fragment, et **une révélation majeure tombe toutes les 2 Strates** (écrite d'avance dans la vérité de design, 02 §2.3). La trame est jouable en solo, et chaque chapitre se joue **aussi** après coup (dans les Échos). Rien ne se rate.
- **Fil rouge « La Dernière Loi »** : le **Livre I** (niveaux 1-30, Vasières et Lande) est **complet à l'accès anticipé**, avec sa fin ; le Livre II arrive avec les Orgues et la Mangrove. **Choix à conséquences personnelles** : sauver ou laisser à la mer certains Repêchés (qui rejoignent ou non votre escouade, pour toujours), rejoindre l'une des trois institutions (Capitainerie, Musée, Confrérie des Repêchés) au chapitre 3, et le choix final du Livre I (brûler, cacher ou rendre la page du Code) qui change vos alliés, vos quêtes du Livre II et la réaction des PNJ. Le monde partagé, lui, n'est jamais fracturé.
- **Cinématiques gravées** : 6 à l'accès anticipé (ouverture, fin de chaque chapitre, finale de Strate), animées par le code à partir des planches de la bible (caméra, parallaxe, encre qui se trace), sans vidéo générée. Les moments clés sont **dits par des voix humaines** de la communauté (contrats d'artiste-interprète, 02 §13.4).
- **Musée des fossiles** : le replay de la meilleure Plongée de chaque joueur pour chaque Strate, consultable par tous, avec le Grimoire du moment.
- **Bouteilles à la mer** : en fin de Strate, chaque joueur peut écrire un message **à gabarits** (02 §10.5), modéré, qui sera trouvé par un autre joueur dans la Strate suivante (dans un coffre, une épave, un puits).

### 7.8 Horizontal ou vertical ?

| | Vertical | Horizontal |
|---|---|---|
| Monde permanent | Niveaux 1-60 (30 à l'accès anticipé ; 120 à 150 h au total) | Panoplies dès le niveau 30, **reliques d'époque**, maîtrises, métiers, collections, Atlas, cosmétiques |
| Strate | Rang de Lest 1-30 (8-12 h) : le seul gabarit qui repart | Trouvailles, combinaisons du Grimoire, Perles, classement, puis reliques d'époque à la conversion |
| Classé | **Aucun** (normalisé) | Uniquement le talent et la coopération |

L'étude dit : vertical court puis horizontal, rien de périmé, tout rattrapable ([SECRETS, Loi 4](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). Étiage ajoute : **le gabarit de Strate repart à zéro pour tous, donc il ne crée jamais d'écart durable entre vétéran et novice ; mais chaque Strate enrichit la panoplie horizontale du vétéran**, qui a plus d'options (pas plus de chiffres) dans le contenu non classé.

---

## 8. Endgame

**Pendant une Strate**
- **Citadelle** de la Remontée : 3 phases avec points de reprise, 45 min au plus, en trois versions : *récit* (ouverte à tous, finale narrative), *standard* (1 à 4 personnages, Repêchés compris), *prestige* (4 humains, classement et monuments).
- **Plongées profondes** (doubler deux fois au Treuil) : boss de profondeur, prime ×2,25.
- **Plongée classée** : catégories **Solo** et **Cordée** (2-4 humains), classements par langue et mondial, à budget égal, illimitée (3 meilleures de la semaine).
- **Course aux premiers** : premier rang 30, premier boss nommé, première citadelle prestige, premières pages du Grimoire. Diffusée par des micro-créateurs (§10.9).
- **Les Concessions** (opt-in par Compagnie, §10.5) : pendant la Remontée, les Compagnies inscrites se disputent les Concessions du camp avancé par des Joutes de Concession 4 contre 4 et la course aux digues.
- **Grimoire canonique** : chaque Strate contient environ 40 combinaisons « mutateur × relique × sort » répertoriées et nommables. Le premier découvreur choisit un nom dans une **grammaire écrite à la main** (pour éviter les noms offensants et rester traduisible), et la découverte est gravée pour toujours ([SECRETS §6.7](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Démentir la Capitainerie** : objectifs collectifs du serveur avec pronostic public (§12.4).
- **Objectif garanti du joueur occasionnel** : à 5 h par semaine, même en arrivant en semaine 6, la **Perle terne**, la **citadelle standard en solo** avec ses Repêchés et les **Dernières plongées** (§9.9) donnent une fin de Strate complète.

**Pendant les Ressacs, l'Étale, la Marée haute, toute l'année**
- **Ressacs** : une zone d'Écho rouverte avec un mutateur inédit, une quête, une Plongée profonde, un classement de Ressac.
- **Échos** : les zones noyées des Strates passées, rejouables en instance avec leurs mutateurs en **version figée** (les « époques figées » demandées par les joueurs, sans fragmentation).
- **Ligue de Joutes classées permanente**, saisons de 8 semaines (§12).
- **Régions-citadelles** des Strates passées dans les Hauts : contenu permanent horizontal.
- **Maison et monuments** à Haute-Pile, collections, Atlas, Le Fond.
- **Passeurs** : guider des novices, gagner de la Nacre et un titre.

**Le contrat de l'endgame** : aucune activité quotidienne, aucune activité qui exige plus de 45 min d'un bloc, aucune récompense de puissance limitée dans le temps.


---
## 9. Monde et format MMO

### 9.1 Un shard, deux étages

- **Un seul monde logique** pour FR, EN, ES et PT-BR, à **canaux dynamiques** (plafond de joueurs par carte de foule, ouverture d'un canal seulement au-delà de 150 personnages visibles, placement pondéré par Compagnie, amis, langue et « déjà plongé avec »). Infrastructure dimensionnée pour **×5** la prévision et testée à **×10** avant chaque lancement de Strate ([SECRETS, Lois 9 et 12](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Canaux assumés et visibles** : le numéro de canal s'affiche discrètement, et l'on peut **rejoindre le canal d'un ami** d'un clic. Ce n'est pas un phasage de contenu : l'état du monde (ligne d'eau, zones, citadelle) est le même dans tous les canaux.
- **Aucun serveur parallèle**, aucune « ligue standard », aucune seconde Strate simultanée (T20).

### 9.2 Haute-Pile (permanente)

Cité sur pilotis bâtie sur des épaves et des clochers engloutis. Tous les services utiles y sont concentrés : **aucun havre de poche** qui permette de ne jamais y passer.

| Quartier | Fonction |
|---|---|
| **Le Port du Bac** | Départ du bac, panneau de la Corne, tableau des services |
| **La Criée** | Hôtel des ventes, un seul registre en Sel |
| **La Capitainerie** | Carte gravée géante (ligne d'eau en temps réel), pronostics, tampon DÉMENTI, Rapport de Marée affiché, calendrier public du cycle |
| **Le Musée** | Replays des meilleures Plongées, Grimoire canonique, Perles exposées, encyclopédie et Fiches de fabrication |
| **Les Comptoirs** | Maisons de Compagnie, salles de trophées, tableau des Concessions |
| **L'Arène des Cordages** | Joutes (ligue permanente), spectateurs, jeu de taverne |
| **Les Ateliers** | Métiers (§11.3), commandes entre joueurs |
| **La Place des Monuments** | Statues des Compagnies victorieuses, pilotis gravés des contributeurs, une statue par Strate |
| **Bas-Pile** | Quartier semi-noyé des Repêchés ; entrée de la Strate 0 |

Densité visée : **au moins 10 à 20 joueurs visibles** au Port du Bac à toute heure de pointe. **Aucun faux joueur** : à l'heure creuse, la place est animée par des PNJ **clairement marqués comme PNJ** (nom en italique, outline bleu noyé, aucune fausse activité de « joueur »). Le procès en « MMO peuplé de bots » est évité par construction.

### 9.3 Les Hauts (permanents)

Noms et identités alignés sur le volet univers (02 §6).

| Région | Niveaux | Disponibilité | Identité |
|---|---|---|---|
| **Les Vasières de Mornegrève** | 1-15 | Accès anticipé, **gratuite** | Vase luisante, chenaux, clocher englouti ; tutoriel et Livre I, chapitres 1-2 |
| **La Lande aux Ancres** | 15-30 | Accès anticipé | Plateau de bruyère, ancres colossales, vent ; Livre I, chapitres 3-4 et fin du Livre I |
| **La Première Pile** (citadelle de la Strate 0) | horizontal | Après la Strate 0 | Les fondations de Haute-Pile, gainées de nacre |
| **Les Orgues de Basalte** | 30-40 | Avec la Strate I | Falaises en colonnes, nacelles, embruns ; Livre II |
| **Scellebourg** (citadelle de la Strate I) | horizontal | Après la Strate I | La citadelle émergée devient région permanente, monstres en version stable |
| **La Mangrove des Pendus** | 40-50 | 1.0 | La région la plus sombre (horreur ponctuelle, PEGI 16) |
| **La Salière** | 50-60 | Après la 1.0 | Désert de sel, mirages |
| Une région par Strate passée | horizontal | Chaque Étale | « Le monde grandit à chaque marée » |

Chaque région a : 2 à 3 **puits permanents** (Plongées des Hauts sans mutateurs), des **gisements gardés** (récolte en combat, §11.3), un camp, un boss de région, une chaîne de quêtes écrite à la main.

### 9.4 La Strate (saisonnière)

- **5 à 7 zones** concentriques autour de la citadelle (4 pour la Strate 0). La zone 1 est la plus extérieure (première découverte, première noyée), la citadelle est au centre.
- **Camp avancé** : un hub mobile qui suit la ligne d'eau (Criée, Corne, feux de camp, forge de Lest, Capitainerie de campagne, tableau des Concessions). Il se déplace le jeudi vers la zone nouvellement émergée pendant la Décrue, puis **recule vers le centre** pendant la Remontée.
- **Le bac** : transport partagé et visible Haute-Pile ↔ camp avancé, toutes les 90 s, traversée de 45 à 60 s. À bord : Corne, Criée ambulante, emotes, panneau des Plongées en cours. Retour par **corde rapide** possible depuis le camp vers Haute-Pile (gratuit).
- **Puits** : entrées de Plongée visibles dans le monde (margelle, cloche, corde). Un puits affiche les cordées en cours (« 3 cordées en bas ») et accepte un **renfort** (une place libre = un humain peut rejoindre entre deux salles).
- **Plongées instanciées, spectables et rejoignables** : on peut regarder une Plongée en cours depuis la margelle (délai de 2 tours en Plongée classée) ; aucun donjon ne se lance depuis un menu.
- **Chasses de surface** : combats de 2 à 4 min dans les rues émergées, contre des groupes visibles.

### 9.5 Calendrier type de la Strate I, « la Paraphie » (jeudi 30 novembre 2028 → jeudi 8 février 2029)

| Semaine | Zone (02 §7.1) | Contenu | Pronostic de la Capitainerie (exemple) |
|---|---|---|---|
| 1 | Z1 **Greffes Basses** | Puits de rang 1-8, Clercs, première quête de Perle terne | « 71 % de chances que le premier rang 30 soit atteint avant jeudi prochain » |
| 2 | Z2 **Archives Inondées** | Gisements de cire et de plomb, premier mini-boss (Maître Corbillard) | — |
| 3 | Z3 **Champ de Bornes du Cadastre** | Boss nommé n° 1 | « 44 % de chances qu'il tombe le premier soir » |
| 4 | Z4 **Quai des Saisies** | **Seconde vague** (créateur hispanophone ou lusophone) | — |
| 5 | Z5 **Salle des Pas-Perdus** | Boss nommé n° 2 : **La Minute originale** | — |
| 6 | Z6 **Chancellerie** | Boss nommé n° 3, Plongées profondes | « 58 % de chances que la citadelle prestige tombe avant la semaine 9 » |
| 7 | Z7 **Scellebourg** (citadelle) | Ouverture de la citadelle (récit, standard, prestige) ; inscription aux Concessions | — |
| 8 | Z1 et Z2 noyées → Échos immédiats | L'offre gratuite suit la marée (§9.7) ; le camp recule ; **Concessions** ouvertes | Jauge collective « Digue de Scellebourg » |
| 9 | Z3 et Z4 noyées → Échos | Densité maximale autour de Z5-Z7 | — |
| 10 | Z5 et Z6 noyées → Échos | Citadelle seule ; cérémonie de conversion le jeudi | DÉMENTI ou confirmé |

### 9.6 La carte qui rétrécit avec sa population

- **Calendrier de Remontée publié à J−45**, avec des **bornes** : l'eau noie au plus 3 zones et au moins 1 zone par semaine ; la date de fin de Strate est **fixe** et ne bouge jamais.
- **Règle d'ajustement publique** : si la densité mesurée (joueurs actifs par zone émergée à l'heure de pointe) passe sous un seuil pendant 3 jours, la noyade suivante est **avancée de 2 jours** dans les bornes ; si elle dépasse un seuil haut, elle est **retardée** dans les bornes. Le calcul est affiché à la Capitainerie.
- **Taille active de chaque zone** : le nombre de cartes de surface et de puits actifs d'une zone suit la population (≈ joueurs connectés à l'heure creuse / 8, règle de l'étude ; minimum 3 cartes et 2 puits). Les cartes non actives restent visibles mais « sous l'écume » (décor).
- **Ce que la Remontée ne noie jamais** : une progression. Les quêtes en cours dans une zone noyée se transfèrent automatiquement dans son **Écho**, les contributions sont conservées, les Plongées en cours se terminent normalement (un puits noyé reste ouvert 2 h pour les cordées déjà descendues).

Objectif mesurable : en semaine 9, la densité par zone émergée doit être **supérieure ou égale** à celle de la semaine 2, avec un reflux de population de 60 % (garde-fou vérifié par simulation dans le spike S3, puis mesuré sur la Strate 0 réelle).

### 9.7 L'offre gratuite suit la marée

L'offre **Gratuit** donne toujours accès aux **deux zones émergées les plus extérieures** (Z1-Z2 en Décrue, Z3-Z4 en semaine 8, Z5-Z6 en semaine 9), à leurs Échos, au camp avancé et, en semaine 10, à la **citadelle en version récit** (finale narrative complète, difficulté réduite, sans classement). Le joueur gratuit vit donc la Remontée **et la fin de la Strate** avec tout le monde. Les versions standard et prestige de la citadelle font partie de l'abonnement.

### 9.8 L'Étale

- **Durée fixe : 2 semaines**, dans le cycle public de 26 semaines (§4.4). Si une Strate n'est pas prête, c'est le **Ressac B** qui s'allonge, annoncé sérieusement par l'auteur avec ses raisons (jamais avec le tampon DÉMENTI, réservé aux objectifs des joueurs).
- **Calée sur les deux hémisphères** : les Strates impaires (I, III…) tombent l'été austral (décembre-février), les paires et la Strate 0 l'été boréal.
- **Contenu** : conversion, festival de Haute-Pile (jeux de taverne, concours de maisons, cosmétiques gagnables), Échos, chapitre du Fond, vote consultatif sur un mutateur de la Strate suivante (3 options simulées), dévoilement de la nouvelle région-citadelle, Banc de la Pile (§10.5).

### 9.9 Arrivées tardives et joueurs occasionnels

- **Courant porteur** : XP de Lest ×2 sous la médiane de la cohorte.
- **Seconde vague** (semaine 4) : une cohorte de départ animée par un créateur partenaire, avec une zone de rendez-vous, des objectifs communs et une Corne dédiée.
- **Rang de départ** : un joueur qui arrive en semaine 5 ou plus tard commence au rang de Lest 10 (jamais au-delà de la médiane − 5).
- **Dernière plongée** : dès qu'une zone est noyée, son **Écho est jouable immédiatement**, pendant la Strate (et pas seulement pendant l'Étale), avec ses quêtes, sa Perle terne et son butin de Lest. Le retardataire ne vit pas « la fermeture du monde » : il plonge dans ce qui vient d'être englouti.
- **Fin de Strate garantie en solo** : Perle terne, citadelle standard avec Repêchés pilotés, rang 30 atteignable en 8 à 12 h.
- **Garantie de marée** côté modèle : un abonnement pris en semaine 8 ou plus tard court jusqu'à la fin de l'Étale.


---

## 10. Social

### 10.1 Mono-compte : la règle

- **Un humain = un client.** Un seul personnage connecté par compte, un seul compte connecté par humain. Une session concurrente détectée est un **signal** pour la Sentinelle (agent anti-abus), pas une sanction automatique. La règle n'est pas « impossible » à contourner dans un navigateur ; elle est rendue **inutile** : l'escouade de 3 se pilote déjà dans un seul client (Repêchés pilotés, §5.17), les reliques de cordée sont purement tactiques et le bonus de Sel par humain n'est versé qu'aux comptes au **palier de confiance** (passkey, ou compte de plus de 14 jours et 20 h de jeu), payants ou non. Un spike anti-multibox (T10 : deux clients pilotés par un humain avec une macro) mesure le gain résiduel.
- **6 emplacements de personnage gratuits** par compte, aucun emplacement payant (T16).
- **Métiers, maîtrises, collections, cosmétiques, réputation, Nacre : à l'échelle du compte.** Aucune raison de jouer plusieurs personnages en parallèle ([SECRETS §2.2, chaîne mortelle](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- La règle est écrite dans la **charte** au jour 1 et ne change jamais.

### 10.2 La Corne (recherche de groupe locale)

- Utilisable partout dès le niveau 1, **locale au shard** et **physique** : le groupe se rejoint au puits ou au camp (pas de téléportation anonyme).
- **Champs** : objectif (Plongée, rang, boss, Joute, Passage), langue(s) parlée(s), ambiance (« tranquille », « optimisé », « classé »), réputation minimale.
- **Anti-abus à la naissance** ([voix des joueurs, signal 21](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)) : verrou d'écart de rang (pas de « porte-sacs » indirect), karma anti-abandon visible, réinvitation automatique après déconnexion, plafond de récompense pour les écarts de niveau, **aucun vote d'exclusion** pendant une Plongée (on peut quitter, pas expulser ; entre deux Plongées, le chef de cordée peut ne pas relancer avec quelqu'un).
- **Liste « déjà plongé avec »** et bouton « rejouer avec cette cordée ».

### 10.3 Pings sans langue (greffe c2)

Roue de 12 pings iconographiques : « je prends celui-ci », « je bloque ici », « contresigne-moi », « attention marée », « relève-moi », « besoin de Souffle », « recule », « je double », « je remonte », « bien joué », « merci », « désolé ». Chaque ping est **posé sur une case ou une cible** et affiché dans la langue de chaque joueur (textes **écrits et relus par des humains**, pas générés). La roue est complétée par une soixantaine de **phrases prédéfinies** traduites et relues (« Je place la digue avant ton tir », « On fait la version tranquille ? »). La coordination FR/EN/ES/PT-BR fonctionne dès la première minute ([voix des joueurs, signal 25](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).

### 10.4 Chat et communication

- Canaux : proximité (bulles), cordée, Compagnie, Corne, commerce, langue (FR, EN, ES, PT-BR), aide.
- **Aucune traduction automatique du chat au lancement** (révision du 4 décembre 2026) : salons par langue, pings et phrases prédéfinies. Une traduction à la demande, étiquetée et désactivée par défaut, ne serait ajoutée qu'après un sondage, avec mise à jour de la déclaration Steam.
- Public adulte (PEGI 16) : chat ouvert, filtre réglable par le joueur, sourdine auto sur signalements multiples, modération humaine sur appel, **exposé des motifs** de chaque sanction.
- **Discord officiel** intégré (webhooks de Compagnie, annonces de pronostics) mais **le jeu reste le lieu** : aucune fonction indispensable n'est hors du jeu.

### 10.5 Compagnies (guildes)

- **5 à 50 membres** (la guilde médiane historique compte 6 membres ; au-delà de 50, les liens se diluent) ([architecture sociale §1.3](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)). Alliances de 3 Compagnies au plus pour la citadelle et les événements.
- **Comptoir** (maison de Compagnie) : salle des trophées (Perles, fossiles), coffre partagé, tableau des Plongées, atelier commun.
- **Journal d'activité** et objectifs de Compagnie **hebdomadaires cumulables** (jamais quotidiens).
- **Pavois** : classement de Compagnie par Strate, **par moyenne par membre actif** (pas par somme), pour que les petites Compagnies existent.
- **Création ouverte à tous aux mêmes seuils** (compte de plus de 14 jours et 20 h de jeu, ou palier de confiance), qu'on paie ou non.
- Aucun pouvoir sur les autres joueurs : pas de taxe, pas de percepteur, pas d'accès bloqué (T15).

**Les Concessions : le conflit consenti** (couche ajoutée le 4 décembre 2026 pour donner aux Compagnies une raison de se mesurer)
- **Inscription** : une Compagnie s'inscrit (ou non) aux Concessions de la Strate, au plus tard en semaine 7. Ses membres portent alors une bannière ; **un joueur dont la Compagnie n'est pas inscrite n'est jamais attaquable** et ne voit rien changer à son jeu.
- **Pendant la Remontée** (semaines 8 à 10), chaque zone encore émergée du camp avancé est une **Concession**. Les Compagnies inscrites la disputent de deux façons, au choix : la **course aux digues** (PvE : contribuer à la jauge de la zone par ses Plongées et ses chasses) et les **Joutes de Concession** (4 contre 4, normalisées, planification simultanée des deux camps, §12.2) programmées le soir. Le **sabotage de digues** adverses se fait uniquement par ces Joutes, jamais en monde ouvert.
- **Ce qu'on gagne** : le nom de la Compagnie gravé sur la citadelle à la conversion, une statue, un titre, et un siège au **Banc de la Pile**, qui choisit parmi 3 options écrites par l'auteur l'**amendement du Code de la Pile** du cycle suivant (un changement de fiction et de décor, parfois d'un événement de Ressac). Aucune taxe, aucun accès retiré à quiconque.
- **Pourquoi c'est sûr** : l'étude montre que la politique à pouvoir réel échoue sous 2 000 connectés et que le PvP forcé est une faute symbolique ; les Concessions donnent le frisson du territoire **sans** pouvoir d'un joueur sur un autre, et seulement entre volontaires.

### 10.6 Passeurs (entraide récompensée)

- Un joueur ayant fini au moins une Strate (ou niveau 30) peut s'inscrire comme **Passeur**.
- **Passage** : accompagner un novice (compte de moins de 30 jours ou premier passage de la Strate) dans sa **première Plongée profonde** ou son premier boss de région. Récompense : Nacre, réputation « Passeur », titre au 10ᵉ passage, nom gravé au Quai des Monuments au 50ᵉ.
- **Anti-abus** : 3 passages récompensés par semaine (cumulables 3 semaines) ; le novice doit valider le passage (« ce Passeur m'a aidé ») ; un même couple Passeur-novice n'est récompensé qu'une fois ; les comptes « novices » liés au même moyen de paiement ou à la même machine que le Passeur ne comptent pas.
- Réseau d'aide : canal « aide » où les Passeurs ont une marque visible ; exclusion publique pour comportement abusif.

### 10.7 Tableau des services

Contrats entre joueurs avec **séquestre** et **réputation** : « ouvrir un puits avec moi », « escorte en zone noyée », « fabriquer une pièce de Lest », « m'apprendre le Glaneur ». Rémunération en Sel, séquestre libéré à la validation des deux parties ([voix des joueurs, signal 20](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)). Les services de **montée de rang** (porte-sacs) sont interdits par le verrou d'écart de rang de la Corne.

### 10.8 Réputation positive

Après chaque Plongée, chaque humain peut recommander un coéquipier (« Fiable », « Pédagogue », « Stratège », « Bonne ambiance »). Les recommandations s'affichent sur le profil ; il n'existe **aucune note négative publique** (les signalements passent par la modération). Inspiré des recommandations de FFXIV ([architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).

### 10.9 Créateurs et cohortes

- **Égalité d'information** : tout ce qu'un créateur reçoit (date, patch notes, mutateurs), tout le monde le reçoit le même jour.
- Les créateurs **animent des cohortes** (jour 1, Seconde vague), ils ne reçoivent ni avantage en jeu ni accès anticipé à la Strate.
- **Course aux premiers diffusée** par des micro-créateurs (FR, ES, PT-BR), sur un pied d'égalité.

---

## 11. Économie

### 11.1 Deux monnaies, aucune premium

| Monnaie | Nature | Où | Gagnée par | Dépensée pour | Durée de vie |
|---|---|---|---|---|---|
| **Sel** | Échangeable | Partout (Hauts, Haute-Pile, Strate) | Combats, quêtes, Plongées (+25 % par humain au-delà du premier, comptes au palier de confiance), récolte, ventes à la Criée | Craft permanent et de Lest, consommables, relances de draft, Criée, services, ateliers | **Permanente** |
| **Nacre** | **Liée au compte** | Partout | Exploits, Passages, Perles, collections, conversion du Lest | Cosmétiques gagnables, teintures de prestige, maisons, monuments de Compagnie, gravures, emplacements de Musée | Permanente |

**Révision du 4 décembre 2026** : le Liard est **supprimé**. Il avait été ajouté pour un accès anticipé sans Strate ; l'accès anticipé ouvre désormais avec la Strate 0, et deux revues ont jugé trois monnaies illisibles et la destruction du Sel en fin de Strate assimilable à un wipe. Le Sel devient donc l'unique monnaie de marché, permanente. Ce qui reste neuf à chaque Strate, ce sont les **matériaux de Strate** (cire, plomb, saumures d'époque…) : leur marché repart vierge, ce qui garde l'intérêt de l'artisan et la fraîcheur économique sans rien effacer. L'égalité de départ en Strate est préservée par le **gabarit** de Lest (non achetable) et par la normalisation du classé ; les consommables de Strate sont plafonnés à 3 par combat.

**Pas de monnaie premium.** Les Perles du concept d'origine sont supprimées : toute monnaie premium est lue comme du « casino » par la cible ([SÉLECTION §6](../SELECTION.md)). La boutique vend des cosmétiques **en euros**, à prix fixes, **tous également gagnables en jeu** (§11.7).

### 11.2 Hôtel des ventes : la Criée

- **Un seul registre**, en Sel. Les **matériaux de Strate** y ont leur onglet, fermé 48 h avant la conversion.
- **Taxe-puits** de 4 % sur chaque vente (plafonnée à 50 000 Sel par transaction, exonérée sous 500 Sel pour les débutants).
- **Vente ouverte à tous aux mêmes seuils** (compte de plus de 7 jours et 10 h de jeu, ou palier de confiance par passkey), que l'on paie ou non.
- **Bandes de prix sur 72 h** : une offre hors de ±60 % de la moyenne pondérée sur 72 h passe en **séquestre de 24 h** (vérifiable par la Sentinelle) avant d'être publiée.
- **Délai minimum** de 10 min avant de modifier une offre (contre la guerre du « −1 »).
- **Ordres PNJ plancher et plafond** sur les 10 ressources de base : la Criée rachète à un plancher et vend à un plafond, ce qui borne les prix et donne de la liquidité aux petits volumes.
- **Historique d'objet** : chaque objet de valeur a un identifiant unique et un historique de propriétaires (signature du crafteur comprise).

### 11.3 Métiers (à l'échelle du compte)

| Métier | Récolte | Production | Exemple d'objet |
|---|---|---|---|
| **Ferrailleur** | Épaves, ancres, cloches noyées | Outils (armes), cerclages | *Maillet cerclé de bronze* (Calfat), signé du crafteur |
| **Saleur** | Marais salants, saumures de Strate | Consommables (potions, pansements, saumures), conserves | *Saumure de reprise* : +2 Pas au prochain tour, 1 par combat |
| **Cordier** | Chanvre de grève, fanons, boyaux | Vêtements légers, cordages, équipement de Haleuse | *Filin tressé* (Trouvaille de Strate) |
| **Charpentier de grève** | Bois flotté, bois goudronné | Meubles de maison, bocaux, coques, Lest de coque | *Lest de quille en chêne noyé* |
| **Graveur** | Nacre brute, cire, encre de seiche | Cosmétiques gravés, teintures, gravures de nom, enseignes de maison | *Gravure d'époque* : applique le style d'une Strate passée à un objet |

- **Récolte en combat** : les ressources rares sont gardées par des **gardiens** (combats de 2 min) dont le comportement change avec la marée et avec la Strate. Aucune boucle de clics sur une carte ouverte ([économie, garde-fou 7](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)).
- **Le meilleur équipement vient du craft** ; les boss donnent des **composants rares**, pas des objets finis.
- **Commandes** : un joueur dépose une commande (objet, prix, délai), un crafteur l'honore. Signature gravée.
- **Aucun aléa d'amélioration payant.** Une seule mécanique de risque : la **Trempe** (amélioration d'un objet permanent avec une chance d'échec **affichée** et une **pitié** visible ; un échec consomme les matériaux, jamais l'objet).

### 11.4 Robinets et puits (cibles de départ)

**Sel, pour 1 heure de jeu actif d'un joueur médian du milieu de jeu**

| Flux | Part | Notes |
|---|---|---|
| Robinets : combats, quêtes, ventes aux PNJ, rachat plancher de la Criée | 100 % | Plafond **hebdomadaire** par activité, cumulable 3 semaines, rendement dégressif au-delà |
| Puits : taxe de Criée (4 %) | 8-12 % | Sur le volume échangé |
| Puits : frais de craft et Trempe | 25-30 % | Le puits « jeu de risque » préféré des joueurs |
| Puits : voyages (corde rapide payante entre régions des Hauts) | 5-8 % | Petit et invisible |
| Puits : luxe (maisons, ateliers, enseignes, salles de trophées de Compagnie) | 20-30 % | Désirable, sans plafond |
| Puits : relances, réparations d'objets de Joute (cosmétiques d'usure) | 5 % | Optionnel |
| **Solde net visé** | **0 à +5 %** | Inflation du panier de référence entre 0 et +2 % par mois ([économie §A](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)) |

**Pendant une Strate**, deux puits s'ajoutent : la **forge de Lest** (le Lest se reforge à chaque palier de rang, en consommant l'ancien) et la **relance de draft**. Ratio puits / robinets visé : **0,90 à 1,00** sur l'année. Contre la thésaurisation, on ne détruit rien : les **robinets sont dégressifs** (plafonds hebdomadaires cumulables 3 semaines) et les puits de luxe sont sans plafond.

**Prix d'entrée du nouveau joueur** : un kit d'équipement permanent complet de son palier coûte **au plus 3 à 5 heures** de jeu à son niveau.

### 11.5 Ce qui compte ne se vend pas

- **Prestige à budget égal** : les classements, la course aux premiers et le Grimoire passent par la **Plongée classée** (illimitée, 3 meilleures de la semaine, équipement normalisé). Acheter du Sel ne fait monter **aucun** classement : la **demande** de monnaie au marché noir s'effondre. On conçoit contre la demande, pas seulement contre l'offre ([SECRETS, D6](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Lié à l'obtention** : équipement de Plongée profonde, Perles, trophées, maîtrises. Échangeables : ressources, consommables, produits de craft de rang inférieur à 20.
- **Un bot écrit pour la Strate N ne vaut rien dans la Strate N+1** : nouveaux gardiens, nouvelles lois, nouveaux matériaux.

### 11.6 Anti-bot et anti-RMT

**Par design**
1. Récolte et butin rare **en combat tactique**, contre des gardiens qui changent avec la marée.
2. Plafonds **hebdomadaires** par activité avec rendement dégressif (un bot de 20 h ne gagne pas 20 fois plus qu'un humain d'une heure).
3. **Mains absentes** : aucun butin échangeable pour un personnage joué par l'IA d'absence (§5.12).
4. Monnaie et composants clés de progression liés.
5. Aucune destruction, aucun dépôt au sol d'objets de valeur (canal de transfert RMT).
6. Aucun abonnement payable en monnaie de jeu, aucun abonnement de moins d'un mois (aubaine pour les bots).

**Par seuils ciblés (jamais une prison pour tous, T17)**
7. **Seuils selon l'âge du compte et la réputation** : un compte de moins de 7 jours ou de moins de 10 h de jeu ne peut ni vendre à la Criée ni échanger plus de 2 000 Sel par jour. Ces seuils sont **identiques pour les comptes gratuits et payants** : payer ne lève jamais un seuil de confiance.
8. **Palier de confiance optionnel** (passkey, ou vérification par un tiers) : lève les seuils plus tôt, **jamais requis pour jouer**. Jamais un téléphone obligatoire (exclusion des numéros étrangers documentée).
9. **Séquestre de 24 h** sur les ventes aberrantes, **bandes de prix sur 72 h**.

**Par détection (agents Économiste et Sentinelle, décision humaine)**
10. Score comportemental nocturne : temps de décision en combat (un humain hésite), entropie des plans, rythmes jour-nuit.
11. Graphe des échanges : l'argent converge vers des mules ; on bannit le **réseau** en une vague.
12. **Gel d'une richesse anormale** avec revue humaine **sous 24 h** ; dossier lisible généré par agent ; appel garanti.
13. Bans **différés en vagues** ; **dette de monnaie** pour les acheteurs identifiés (solde négatif remboursé par les gains futurs) plutôt que le ban direct.
14. **Ni captcha, ni prison, ni anti-triche noyau.**

**Transparence** : **Rapport de Marée** public, hebdomadaire pendant les 12 premières semaines de chaque Strate (le retour des bots en 8 semaines est documenté), puis mensuel : masse monétaire, indice des prix, Gini, bans par vague, comptes gelés et revus, délais de revue. On ne blâme **jamais** les joueurs ; chaque problème s'annonce avec ce que **nous** faisons ([SECRETS, T8 et T19](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).

**Intégrité technique** : transactions atomiques, identifiant unique par objet de valeur, monnaies en entiers 64 bits, journal immuable, bilan de conservation quotidien (monnaie créée − monnaie détruite = Δ masse ; tout écart déclenche une alerte de duplication), fuzzing par agents de chaque point d'entrée économique.

### 11.7 Rappel du modèle (détails dans le volet business)

| | **Gratuit** (pour toujours) | **Abonnement** (6,99 €/mois, 17,99 €/trimestre, 59 €/an, par humain) |
|---|---|---|
| Haute-Pile, chat, Corne, Criée (achat **et** vente, mêmes seuils), créer et rejoindre une Compagnie, maison | Oui | Oui |
| Hauts | Vasières 1-15 (arc complet, chapitres 1-2 du Livre I) | Tout |
| Strate | Les **deux zones émergées les plus extérieures** (§9.7), leurs Échos, le camp, la **citadelle en version récit** | Tout : zones, Plongées profondes, citadelle standard et prestige |
| Ressacs | La zone du Ressac | Idem |
| Plongée classée | Dans les zones gratuites | Partout |
| Joutes | **Ligue classée permanente** | Idem |

Contraintes de design qui en découlent : **aucune quête principale coupée en plein milieu** par l'abonnement (l'arc des Vasières se termine au niveau 15, [rétention, mur 6](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)) ; joueurs gratuits et payants **dans les mêmes lieux**, avec **les mêmes droits sociaux et marchands** ; **pause automatique** (un mois sans connexion n'est pas facturé) ; Garantie de marée (abonnement pris en semaine 8 ou plus tard prolongé jusqu'à la fin de l'Étale) ; la boutique (cosmétiques en euros, **100 % gagnables en jeu**, les euros n'achètent qu'un raccourci, jamais une exclusivité) n'ouvre qu'avec la Strate I. Les noms de fiction « la Laisse » et « l'Amarrage » sont abandonnés : l'interface dit **Gratuit** et **Abonnement**.

---

## 12. PvP et politique

### 12.1 Principes

- **Aucun PvP imposé.** Aucune zone de monde ouvert où l'on peut être attaqué sans consentement (« PvP forcé » = faute symbolique documentée, [SECRETS §2.3](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **PvP normalisé** : gabarit fixe par classe, équipement ignoré ; seuls le kit, les maîtrises (budget égal) et le talent comptent.
- **PvP séparé du PvE** : coefficients PvP propres ; un ajustement PvP ne touche jamais le PvE.
- **Récompenses cosmétiques uniquement**, indexées sur le **pic de cote** de la saison, pas sur le volume de victoires (contre les mafias de farm) ([combat multijoueur, leçons 7](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)).

### 12.2 La ligue de Joutes (permanente)

| Paramètre | Valeur |
|---|---|
| Format | **3 contre 3**, arène de 12 × 12 avec marée ; **4 contre 4** pour les Joutes de Concession (§10.5) |
| Files | **File solo** (on entre seul, appariement par cote) et **file équipe** (on entre à 3), **séparées** : pas de peur du coéquipier faible imposé. **File classée ouverte à tous**, gratuits compris |
| Tour | Planification **simultanée des deux camps** en 20 s (réserve de 45 s par match), plans adverses **cachés** |
| Résolution | En 4 phases fixes, dans cet ordre : **Amarre** (postures, boucliers, digues, brume) → **Halage** (attractions, échanges, sorts de mobilité) → **Frappe** (dégâts, dans l'ordre du coût en Souffle décroissant) → **Pas** (déplacements restants, simultanés ; deux unités visant la même case s'arrêtent adjacentes) |
| Hasard | Aucun : en Joute, les dégâts prennent la **moyenne** de leur plage (déterminisme total) |
| Victoire | Équipe adverse entièrement noyée, ou plus de PV cumulés au tour 14 |
| Mort subite | À partir du tour 8, la marée monte d'un cran à chaque tour |
| Durée | 8-12 minutes |
| Cote | μ − 3σ affichée ; **saisons fixes de 8 semaines**, toute l'année, indépendantes du calendrier des Strates |
| Abandon | Pénalité progressive ; défaite comptée à 50 % pour les coéquipiers restants |

La planification simultanée des deux camps est la référence du PvP tactique sans temps mort (Atlas Reactor : 20 s de décision, résolution en phases, 84 % d'avis positifs sur 3 021) ([combat multijoueur §1](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)). Le PvE en reprend désormais l'esprit (plan, puis résolution groupée, §5.4), mais sans plans adverses cachés.

**Modes annexes** : *Duel au ponton* (1 contre 1, non classé, pour le plaisir) ; *Ligue tournante* (une règle spéciale par saison, par exemple « les deux classes les plus jouées sont bannies »).

**Joutes classées et non classées** : ouvertes à tous, toute l'année. Le compétiteur (persona P7) a donc une saison stable, sans attendre une Étale.

**Tournoi de fin de saison** (et grand tournoi pendant chaque Étale) : bracket automatisé, diffusé depuis l’Arène des Cordages (spectateurs sans pouvoir sur le match).

### 12.3 Politique : ce qu'on fait et ce qu'on ne fait pas

L'étude est nette : une politique à pouvoir réel exige une masse critique (2 000 joueurs connectés et plus) et a échoué chez l'installé (gouverneurs hostiles, votes truqués) ([architecture sociale §3.4](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md) ; T15). Étiage ne donne **aucun pouvoir d'un joueur sur un autre**.

Ce qui existe à la place :
- **Vote consultatif** pendant l'Étale sur un mutateur de la Strate suivante (3 options déjà simulées ; votants avec au moins 10 h de jeu sur la Strate écoulée). Jamais de vote sur l'intégrité ni l'accessibilité.
- **Banc de quart** : conseil consultatif de joueurs (9 sièges, 3 par langue), élu chaque Strate, publié, sans pouvoir en jeu.
- **Rivalités de Compagnies** par le **Pavois** (classement par membre actif) et les monuments.

### 12.4 La Capitainerie, ses pronostics et le tampon DÉMENTI (greffe c3)

- Chaque jeudi, avec la découverte de zone, la **Capitainerie** publie un **objectif collectif** et un **pronostic** chiffré calculé par simulation à partir de l'état réel du serveur : « 58 % de chances que la citadelle tombe avant la semaine 9 ».
- Toute la semaine, chaque combat de la zone concernée compte (une session de 30 minutes suffit à contribuer ; les cordées humaines contribuent davantage).
- Si les joueurs battent le pronostic, la Capitainerie appose le tampon rouge **DÉMENTI** sur la carte gravée de Haute-Pile, pour toujours, et tout contributeur reçoit un cosmétique commun.
- La Capitainerie est une **institution de la fiction** : derrière, un calcul statistique et l'auteur, **pas une IA en vitrine** (l'erreur du concept c3, [SÉLECTION §6](../SELECTION.md)).

---
## 13. Onboarding

Règle d'or de l'étude : **premier combat en moins de 90 secondes, une notion par combat, toute l'information dans le jeu** ([piliers §3.12](../../etude/00-synthese/piliers-du-succes.md)). Wakfu : 19 % des possesseurs Steam finissent le tutoriel ; cible Étiage : ≥ 90 % en cohorte fondatrice, ≥ 75 % en cohorte ouverte ([rétention, entonnoir](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)).

### 13.1 Les cinq premières minutes (navigateur, sans compte)

| Temps | Ce que voit le joueur | Notion apprise |
|---|---|---|
| 0:00 | Clic sur le lien. Écran-titre : la carte gravée, l'eau recule en 6 s et découvre une ville (passable d'un clic) | La promesse |
| 0:10 | « Choisis ton Pilleur » : 4 silhouettes, une phrase chacune (« Je tiens la ligne d'eau », « Ce que je touche, je le ramène », « Je sais ce que la mer va faire », « Rien ne se perd »). Changement gratuit pendant les 2 premières heures | Identité |
| 0:25 | Sur la vase des Vasières, à marée basse. Un Crabe-Amphore sort d'une flaque. La grille apparaît **seulement** quand le combat commence | La grille réservée au combat |
| 0:30 | **Combat 1** (1 contre 2 crabes, sans minuteur) : se déplacer avec les Pas, lancer un sort, voir la plage de dégâts | Pas, Souffle, prévisualisation |
| 1:45 | Fin du combat 1. Écran de récompense en 3 lignes | — |
| 2:00 | **Combat 2** (2 crabes + 1 Anguille de fossé) : l'anguille **télégraphie** son attraction ; on la voit, on s'écarte | Télégraphes |
| 3:15 | Le Repêché **Gaspard Deux-Fois-Noyé** se hisse hors de l'eau et rejoint le joueur | Compagnons |
| 3:30 | **Combat 3** : « Marée dans 2 » sur la frise ; l'eau monte, une case de hauteur donne un critique | Marée, critiques de hauteur |
| 4:30 | Proposition de compte : « Garde ton Pilleur : e-mail ou passkey ». Aucun téléphone. On peut refuser et continuer (sauvegarde locale 7 jours) | — |
| 4:45 | Le **bac** accoste : les Pilleurs réellement en ligne à bord (les PNJ, s'il y en a, sont marqués comme tels). Haute-Pile se dessine | La foule |

### 13.2 La première heure

| Minute | Étape | But |
|---|---|---|
| 5-10 | Haute-Pile : le Débarcadère, la Capitainerie (la carte gravée montre la date de la prochaine Décrue) | Le rendez-vous daté |
| 10-20 | Retour sur la Grève : quête « Le Testament de la vase » (3 combats, un villageois de tourbiers à secourir) | Fil rouge |
| 20-30 | **Premier puits** des Hauts (Plongée courte de 3 salles, solo + 2 Repêchés) : **premier draft de reliques**, premier **vote au Treuil** (seul, contre les Repêchés qui « votent » au hasard affiché) | Le format Plongée |
| 30-40 | La **Corne** s'allume : « 3 Pilleurs de ton niveau cherchent une cordée pour le Puits du Clocher ». Plongée de baptême à 2-4 humains, avec une relique de cordée garantie au draft | Le groupe est plus rapide **et** plus facile |
| 40-50 | Premier métier (Saleur ou Ferrailleur), premier gisement gardé | Économie |
| 50-60 | Niveau 6. Le Musée : « voici le fossile d'un Pilleur de la Strate passée » (ou du test de saison comprimée). Rappel : aucune activité quotidienne, voici le contrat de temps | Ce qui reste, le respect du temps |

**Pas de boutique visible avant le niveau 5**, jamais dans le tutoriel. **Aucun combat de groupe obligatoire dans une quête solo** (T18).

### 13.3 La première semaine (5 h)

- Niveau 12 à 15, fin de l'arc de la Grève (gratuit et complet).
- Premier boss de région (la Mère-Vase), proposé via la Corne avec un **Passeur** si disponible.
- Rejoindre une Compagnie : objectif ≥ 40 % des joueurs de la cohorte fondatrice en 7 jours.
- Écran « Ta première Strate » : ce que sera la Décrue, ce que tu garderas, ce que tu convertiras.

### 13.4 Le premier jour de Strate pour un novice

Le novice de niveau 10 a **exactement** la même puissance de Strate et le même kit que le vétéran : il découvre les lois **en même temps** que tout le monde. Une cohorte « Premiers pas » lui propose un Passeur dès la première Plongée de rang 1 à 5. Le serveur neuf cesse d'être un piège pour le novice parce que **les vétérans repartent aussi de zéro dans la Strate, au même endroit, le même jour** ([voix des joueurs, signal 14](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).

### 13.5 Le retour après une pause

Écran « Pendant ton absence » : la Strate en cours (zone, semaine, pronostic), ce qui a changé (équilibrage, nouvelles maîtrises), ce qui a été converti pour toi si une Strate s'est terminée, une quête de retour de 20 minutes. Rien de perdu, élan cumulé jusqu'à 7 jours.

---

## 14. Accessibilité

L'accessibilité passe par des **options**, jamais par la suppression de la profondeur. Aucune option d'accessibilité n'est **jamais retirée** (un joueur daltonien a quitté le jeu de l'installé après le retrait d'un mode tactique monochrome, 630 likes) ([leçons Dofus et Wakfu](../../etude/00-synthese/lecons-dofus-wakfu.md)).

| Domaine | Options |
|---|---|
| **Vision des couleurs** | Tout code couleur double un code de **forme** (télégraphes, types de cases, états) ; 3 palettes daltoniennes (protanopie, deutéranopie, tritanopie) vérifiées par le linter d'art ; **vue tactique monochrome** à fort contraste, jamais retirée |
| **Lisibilité** | Taille du texte 80-200 % ; épaisseur des contours de grille ; vue tactique de première classe (grille, portées, télégraphes, hauteurs chiffrées) activable en permanence |
| **Mouvement et photosensibilité** | Réduction des animations de l'eau (shader calme), désactivation de la parallaxe, aucun flash au-delà de 3 par seconde, secousses d'écran désactivables |
| **Temps** | Solo : aucun minuteur. Plongée tranquille : 45 s + 120 s. Réserve visible ; le minuteur n'est jamais imposé en solo. En classé, le minuteur est le même pour tous (intégrité) |
| **Motricité** | Jeu entièrement à la souris ou entièrement au clavier ; remappage complet ; aucun double-clic requis ; aucune action maintenue ; aucun réflexe |
| **Audition** | Sous-titres de tout son porteur d'information (montée de marée, télégraphe sonore), indicateurs visuels pour chaque signal sonore, son réglable par source |
| **Cognition** | **Glossaire en survol** sur chaque terme du jeu, partout (budget : au plus 3 notions nouvelles par heure de jeu) ; encyclopédie en jeu générée depuis les données (états, sorts, monstres, mutateurs, taux) ; prévisualisation complète ; annulation du dernier déplacement ; mode « Récit » sur les Hauts (dégâts reçus −40 %, non classé, sans récompense de classement) |
| **Lecteurs d'écran** | Interface en DOM (pas dans le canvas) : menus, Criée, Corne, chat et fiches compatibles lecteur d'écran ; description textuelle de l'état de la grille à la demande (« Clerc Gonflé à 3 cases au nord-est, télégraphe en croix ») |
| **Langues** | FR, EN, ES, PT-BR à l'accès anticipé (traduction par agents relue et signée par des natifs, divulguée) ; pings et phrases prédéfinies traduits ; pas de traduction automatique du chat ; **glossaire en survol** sur chaque terme du jeu (au plus 3 notions nouvelles par heure de jeu, CONTEXT.md §13) |
| **Matériel** | 60 FPS sur portable à GPU intégré et 8 Go de RAM ; mode « basse consommation » (30 FPS, eau simplifiée) ; jouable en 1366 × 768 |

---

## 15. Qualité de vie

- **Accélération** de toutes les animations (×1, ×2, ×4, instantané) ; phases adverses plafonnées à 6 s.
- **Prévisualisation** de tout : dégâts, critiques, poussées, effet de marée au tour suivant.
- **Armurerie** : 5 kits sauvegardés par personnage, changement gratuit hors combat ; respec totale gratuite.
- **Inventaire** commun au compte pour les ressources de métier ; tri automatique ; recherche.
- **Corde rapide** camp → Haute-Pile gratuite ; bac régulier (90 s).
- **Liste « déjà plongé avec »**, « rejouer avec cette cordée ».
- **Encyclopédie** et **taux affichés** partout (butin, Perles, Trempe), multiplicateurs compris.
- **Replays** de toute Plongée (déterminisme : graine + journal), partageables par lien, **clip vertical** de 20 s exportable d'un tour choisi.
- **Écran « ce qui a changé »** après chaque patch et chaque absence.
- **Marquage de cases** personnel (notes, pings fixes) en planification.
- **Mode spectateur** des Plongées publiques depuis les margelles et des Joutes depuis la Taverne.
- **Calendrier de Strate** en jeu (et exportable en .ics) : dates de Décrue, de Remontée et de conversion.
- **Notifications opt-in** : « ta cordée habituelle est en ligne », « la zone 4 émerge dans 1 h ». Jamais de notification de culpabilisation (« tu nous manques »).
- **Sauvegarde du plan** : un plan partiellement composé survit à une déconnexion.
- **Plan de fin de vie** écrit dans la charte : si le jeu ferme, le serveur et les données de jeu sont publiés pour permettre des serveurs privés ([voix des joueurs, sous le seuil](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).

---

## 16. Ce qui est explicitement INTERDIT

Ces interdits sont **écrits dans la charte publique** et ne changent jamais. Toute proposition de fonctionnalité qui en viole un est rejetée sans débat.

**Économie et monétisation**
1. Vendre de la puissance, des statistiques, de l'XP, du butin, un bonus de drop, un rang de Lest ou un accès à un classement.
2. Tout **hasard payant** (loot box, coffre, tirage, relance payante en euros).
3. Toute **monnaie premium**, même cosmétique.
4. Un pass saisonnier qui **expire** ; un article de boutique « disponible 48 h » ; tout FOMO de boutique.
5. Vendre le **confort de groupe ou d'escouade** (Repêchés supplémentaires, emplacements de personnage, sacs) : T16.
6. Un abonnement payable en monnaie de jeu ; un abonnement de moins d'un mois ; un prix par personnage au lieu d'un prix par humain.
7. Changer le modèle économique en défaveur des joueurs ; changer un taux de conversion publié.
8. Une boutique visible avant le premier combat ou avant le niveau 5.

**Design**
9. **Remettre à zéro le personnage** (niveau, maîtrises, cosmétiques, collections) ; le mot « wipe ».
10. Le multi-compte, le multi-fenêtre, tout outil de multiboxing.
11. Un contenu **bloqué par le nombre de joueurs** dans une quête solo ; un combat de groupe obligatoire dans la progression principale.
12. Une **activité quotidienne** obligatoire, une série de connexions, une énergie, un minuteur de coffre, un verrou de plus de quelques minutes.
13. Un **QTE**, une parade en temps réel, toute fenêtre de réflexe.
14. Un miss binaire sur un sort principal ; un pourcentage de réussite truqué.
15. Une mécanique de dégâts sans parade lisible.
16. Un donjon lancé depuis un menu ; un phasage qui sépare les joueurs.
17. Un serveur parallèle, une seconde Strate simultanée, une « ligue standard ».
18. Le PvP en monde ouvert non consenti ; le PvP comme passage obligé.
19. Un soigneur obligatoire ; une composition obligatoire.
20. Un pouvoir d'un joueur sur un autre (taxe, gouverneur, territoire).
21. Une Perle sous 1 % de chance sans pitié ; une table de butin cachée.
22. Une option d'accessibilité retirée.
23. Une copie IA de joueur (réservée à P1, écartée de P2 par choix de composition).

**IA, contenu et communication**
24. Un texte face au joueur **généré** (dialogues, quêtes, descriptions) ; une **voix** générée ; une musique générée (ni Suno ni Udio).
25. Un pixel généré montré **brut**, sans le pipeline de cohérence (palette verrouillée, shader d'encre) et sans **Fiche de fabrication**.
26. Les mots « vibe coded », « fait par Claude », « 100 % IA », « en X heures » ; « successeur de » tout autre jeu.
27. Tout nom, lieu, personnage, classe, objet ou mécanique nommée d'une IP existante.
28. Blâmer les joueurs (pour les bots, l'économie ou quoi que ce soit) ; nier avant d'avoir vérifié.
29. Un changement d'équilibrage sans préavis de 2 semaines ou à moins de 2 semaines d'une promotion.
30. Annoncer une date de Strate avant que son contenu soit certifié (J−45) ; couvrir un retard du studio avec l'humour du tampon DÉMENTI (réservé aux objectifs des joueurs).
31. Un captcha, une prison anti-bot imposée à tous, un téléphone obligatoire, une pièce d'identité obligatoire.

---

## 17. Ce à quoi on ne pense pas

Les cas limites qu'un game design oublie et qui coûtent cher au lancement.

### 17.1 Marée, calendrier et Strate

| Cas | Risque | Règle |
|---|---|---|
| Une zone est noyée pendant une Plongée en cours | Perte de progression | Le puits reste ouvert 2 h pour les cordées déjà descendues ; la Plongée se termine normalement |
| Une quête de Strate est en cours dans une zone qui se noie | « La Remontée m'a volé ma quête » | Transfert automatique de la quête dans l'Écho de la zone ; contributions conservées |
| Un joueur part en vacances 3 semaines en pleine Strate | Il revient en Remontée, perdu | Jetons cumulables 3 semaines, Courant porteur, écran de retour ; sauter une Strate ne coûte rien |
| La Strate suivante n'est pas prête | Promesse non tenue | Aucune date publique avant certification (J−45) ; le Ressac B s'allonge ; le retard est annoncé sérieusement par l'auteur, avec ses raisons |
| Un exploit est découvert en semaine 9 | Classement faussé | Gel du classement concerné, enquête, publication ; aucun rollback global de plus de 2 h ; restitution de l'XP et du butin légitimes |
| La Strate 0 est un échec de rétention | Le pari central tombe | La Strate 0 est le test grandeur nature de la promesse ; la porte GS2 (fin février 2029) décide la cadence à partir de la Strate II ; plan B : Strates plus courtes, Ressacs plus nombreux, Billet de Strate |
| Dataminage du contenu de Strate | La découverte est gâchée | Les données des zones non émergées restent **côté serveur** jusqu'à leur émergence ; le client ne reçoit que ce qui est découvert |
| Fuseaux horaires (Amérique latine) | Les événements tombent en pleine journée de travail | Découverte de zone le jeudi à 20 h (Paris) = 15 h à São Paulo en heure d'été européenne, 16 h en hiver ; **cérémonie du soir rejouée à 20 h (Brasília)** avec Corne bonifiée ; Joutes de Concession programmées en deux créneaux ; heures locales republiées à chaque changement d'heure |
| Hémisphères | L'Étale tombe pendant l'année scolaire d'un des publics | Alternance : une Étale en été européen, une en été brésilien |
| Conversion pendant une panne | Joueurs lésés | La conversion se calcule sur un instantané horodaté ; si le serveur tombe, on convertit sur le dernier instantané valide, puis on corrige à la hausse uniquement |

### 17.2 Social et abus

| Cas | Risque | Règle |
|---|---|---|
| Un vétéran se fait passer pour un novice pour farmer les Passages | Abus de récompense | Passages limités, validation par le novice, liens de paiement et de machine exclus (§10.6) |
| Achat de victoire (win-trading) en Joute | Classement truqué | Détection des paires récurrentes, cote indexée sur le pic, récompenses cosmétiques uniquement |
| « Porte-sacs » payé en Plongée classée | Classement acheté | Plongée classée à équipement normalisé ; écart de rang maximal dans la Corne ; classement Cordée par moyenne des membres |
| Harcèlement via les bouteilles à la mer | Contenu toxique trouvé par un inconnu | Modération avant publication (agent de tri + validation humaine des cas limites), signalement, aucun nom de joueur dans le texte, filtre de liens |
| Noms de combinaisons du Grimoire offensants | Mémoire du serveur polluée | Grammaire de noms écrite à la main, trilingue ; aucun texte libre |
| Une Compagnie monopolise la citadelle | Contenu confisqué | Citadelle instanciée (chaque cordée a la sienne) ; seuls le classement et les monuments sont compétitifs |
| Spectateurs qui renseignent une cordée adverse en classé | Fuite d'information | Délai de 2 tours en vue spectateur des Plongées classées ; aucune communication spectateur → joueur |
| Joueurs mineurs malgré PEGI 16 | Chat adulte | Déclaration d'âge à l'inscription, filtre de chat renforcé par défaut pour les comptes qui se déclarent mineurs, conformité juridique ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) |

### 17.3 Technique et données

| Cas | Risque | Règle |
|---|---|---|
| Les replays du Musée deviennent illisibles après un patch | Les fossiles meurent | Chaque replay stocke la **version des règles** ; le moteur garde les versions passées pour la relecture |
| Le moteur déterministe diverge entre client et serveur | Désynchronisation | Le serveur fait foi ; le client prédit ; hachage d'état à chaque tour, resynchronisation silencieuse |
| Pic viral au jour 1 de Strate | Serveur tombé (T7) | Test de charge ×10 avant chaque Strate ; file d'attente honnête affichée ; ouverture du bac par vagues si nécessaire |
| Le shader d'eau coûte trop cher sur GPU intégré | Joueurs exclus | Niveau d'eau en masque de hauteur par tuile, sans maillage dynamique ; mode basse consommation ; spike de performance dédié |
| Une relique combinée à un mutateur casse le jeu | Run infini, classement faussé | Certification par simulation de chaque combinaison fréquente ; une relique cassée est **désactivée** dans le classé et corrigée hors classé avec préavis |

### 17.4 Économie

| Cas | Risque | Règle |
|---|---|---|
| Tout le monde vend ses matériaux de Strate la dernière semaine | Effondrement des prix | Conversion automatique du Lest (inutile de vendre) ; onglet des matériaux de Strate fermé 48 h avant la fin |
| Thésaurisation de Sel | Inflation | Robinets dégressifs, puits de luxe sans plafond, Rapport de Marée ; **aucune destruction** |
| Fuite de valeur des matériaux de Strate vers le permanent | Spéculation de fin de Strate | Matériaux de Strate convertibles seulement en craft de Lest ; onglet fermé 48 h avant la fin ; cosmétiques gravés liés |
| Bots qui farment le Sel dans les Hauts pendant que tout le monde est en Strate | Inflation permanente | Plafonds hebdomadaires, gardiens de récolte, Rapport de Marée, mains absentes |

### 17.5 Communication et confiance

| Cas | Risque | Règle |
|---|---|---|
| Le pronostic de la Capitainerie se trompe lourdement | Perte de crédibilité | C'est le jeu : le DÉMENTI est un succès, pas une erreur ; le modèle de calcul est publié |
| Un joueur découvre qu'un fond de décor est généré sans Fiche | « Slop caché » (T13) | Aucun asset n'entre dans le build sans Fiche de fabrication (bloquant en intégration continue) |
| Annonce d'un nerf pendant une promotion | Faute symbolique 2026 | Règle de calendrier codée dans l'outil de publication : impossible de programmer une promotion à moins de 2 semaines d'un changement d'équilibrage |
| L'auteur est malade 3 semaines | Silence (T8) | Messages de statut préparés, Ressac prolongeable, aucune date publique non certifiée, mode autonome de 14 jours testé |

---

## 18. Écrans clés

### 18.1 L'écran de combat

```
┌──────────────────────────────────────────────────────────────────────────┐
│ FRISE : [CORDÉE 0:17 ●●●○] → [① Lamproie ② Huissier ③ Clerc] → [MARÉE 1] │
├──────────────────────────────────────────────────────────────┬───────────┤
│                                                              │ CORDÉE    │
│          GRILLE ISOMÉTRIQUE 12×12                            │ Inès  ✓   │
│   - fantômes alliés (couleur par joueur)                     │ Valeria … │
│   - cases réservées (liseré)                                 │ Caio  …   │
│   - télégraphes rouges hachurés + icônes                     │ Gaspard ⚙│
│   - cases qui seront inondées (liseré bleu)                  ├───────────┤
│   - hauteurs chiffrées en vue tactique                       │ RELIQUES  │
│                                                              │ Amarre    │
│                                                              │ Lest d'or │
├──────────────────────────────────────────────────────────────┴───────────┤
│ SOUFFLE ●●●●●○ (Apnée +1)  PAS ●●●   RÉSERVE 0:58   POSTURE : Interposit.│
│ [Sort 1][Sort 2][Sort 3][Sort 4][Sort 5][Sort 6]   [Ping] [Annuler] [OK] │
│ Registre (Tamponnage) : ▮▮▯                                              │
└──────────────────────────────────────────────────────────────────────────┘
```

### 18.2 Le Treuil

Écran plein : le puits en coupe, la cordée suspendue. À gauche, **ce qui est sécurisé** (Sel, ressources, pages). À droite, **la prime de profondeur** (×1,5) et ce qui attend en dessous (2 salles, un boss de profondeur, son portrait et ses intentions types). Au centre, 4 cases de vote (une par humain, les Repêchés suivent la majorité). Égalité = on remonte. 20 s de vote.

### 18.3 La carte gravée de la Capitainerie

La carte de la Strate en gravure, ligne d'eau animée en temps réel, zones émergées, camp avancé, puits (avec le nombre de cordées en cours), pronostic de la semaine, tampons DÉMENTI des semaines passées, compte à rebours de la prochaine Décrue ou noyade.

### 18.4 La fiche de conversion

Disponible dès le jour 1 de la Strate dans le menu du personnage : « Si la Strate finissait maintenant, voici ce que tu garderais », avec les taux publiés et l'estimation en direct.

### 18.5 La Corne

Panneau en trois colonnes : cordées qui cherchent (objectif, langue, ambiance, rang, réputation), ma demande, « déjà plongé avec ». Pings de réponse en un clic. Temps d'attente estimé affiché.

---

## 19. Indicateurs de design

| Indicateur | Cible | Source de la cible |
|---|---|---|
| Lien → premier combat | < 90 s | [Piliers §3.12](../../etude/00-synthese/piliers-du-succes.md) |
| Tutoriel fini | ≥ 90 % (fondateurs), ≥ 75 % (ouverte) | [Rétention, entonnoir](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md) |
| J30 | ≥ 25-30 % (fondateurs payants), 7-10 % (ouverte) | Idem |
| M2/M1 (moyenne de joueurs simultanés) | ≥ 60 % ; mesuré sur la Strate 0 et la Strate I, il décide la **cadence** à partir de la Strate II (porte GS2), jamais l'ouverture de la première Strate | [SECRETS, Loi 8](../../etude/00-synthese/SECRETS-DU-SUCCES.md) |
| Plancher du mois 4 | ≥ 20 % du pic | Idem |
| Temps pour trouver une cordée | < 2 min, y compris en semaine 9 | [Architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md) |
| Part des Plongées jouées à 2 humains ou plus | ≥ 50 % | Pilier 1 |
| Temps moyen de planification par tour | < 20 s | Spike S1 |
| Temps mort perçu | ≤ 2 sur 5 | Spike S1 |
| Densité par zone en semaine 9 | ≥ semaine 2 | Pilier 3, spike S3 |
| Rejoindre une Compagnie en 7 jours | ≥ 40 % (fondateurs) | Rétention |
| Ratio puits / robinets | 0,90-1,00 | [Économie §A](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md) |
| Inflation du panier | 0 à +2 % par mois | Idem |
| Revue humaine d'un gel de richesse | < 24 h | D6 |
| Taux de réussite par classe en Plongée classée | moyenne ± 7 points | §5.19 |
| Retour des joueurs à la Strate suivante | ≥ 50 % des participants de la Strate précédente | Pari (réabonnement) |

---

## 20. Paris non prouvés et spikes

| Pari | Ce qui le trancherait | Spike | Seuil d'abandon ou de révision |
|---|---|---|---|
| La Plongée est un plaisir qui fait relancer | « Plongée du jour » : navigateur, sans compte, 2 classes, 2 Repêchés pilotés, 20 reliques, 4 mutateurs paramétriques, graine commune | **S1** | < 60 % de relance spontanée, < 3 Plongées par testeur, planification > 20 s ou temps mort perçu > 2/5 → revoir le format |
| La DA hybride divulguée est jugée premium, pas « slop » | Rendu **en moteur** (personnage SVG rigué, fond découpé, shader complet) avec sa Fiche, A/B avec et sans mention, testé aussi sur un public hostile | **S2** | < 70 % « premium » ou ≥ 20 % de « slop / tromperie » avec divulgation → bascule vers plus de code (pipeline de P1) |
| La cordée humaine bat solo + Repêchés | Même Plongée à 2-4 humains contre solo + 2 Repêchés | **S3** (5 semaines) | Groupe jugé plus rapide, plus rentable **et** plus facile par < 65 % → revoir les bonus par humain et les reliques de cordée |
| La Remontée rassemble au lieu de punir | Saison simulée par bots (reflux de 60 %, densité par zone), puis week-end de « saison comprimée » avec 50 à 200 humains | **S3** | Densité en semaine 9 < semaine 2, ou « punitive » > « épique » dans le questionnaire → allonger la Remontée, réduire les noyades |
| Le Lest normalisé évite le mot « wipe » | Fake door et S2 : comment les testeurs décrivent le jeu | S2 + D10 | ≥ 10 % emploient « wipe » ou « reset » → revoir le vocabulaire et l'écran de conversion |
| Les Repêchés **pilotés** suffisent au besoin « d'équipe sans dépendre des autres » | Questionnaire S3 auprès d'anciens multi-compteurs ; A/B du plafond d'efficacité (60, 75, 85 %) et mesure de la part de cordées humaines | S3 puis alpha | Besoin insatisfait → relever le plafond ; part de cordées humaines < 35 % → le baisser |
| La file d'engagement supprime la course au clic | Cordées de **vrais inconnus multilingues** (FR, EN, ES, PT-BR), latence simulée de 300 ms pour la moitié des joueurs | S3 | Écart de satisfaction Europe / Amérique latine > 10 points, ou > 20 % des testeurs qui disent « j'attends les autres » → simplifier la file (tri automatique seul) |
| Deux Strates par an (et quatre Ressacs) sont tenables en solo | Mesure réelle des sessions de la Strate 0, puis de la Strate I | Production | > 400 sessions par Strate ou > 80 par Ressac → une Strate par an, Ressacs plus nombreux |
| Le cycle de 26 semaines ne fait pas fuir les abonnés | Churn mensuel hors Strate et taux de retour à la Strate suivante | Live | Churn hors Strate > 18 % ou < 50 % de retour → Ressacs plus longs, ou passage à trois Strates courtes par an |
| Le consentement à payer un abonnement | Fake door (abonnement contre achat) | D10 | Comparaison avec le bras « achat » de P1 |

---

## 21. Glossaire

| Terme | Définition |
|---|---|
| **Grande Eau** | La mer du monde, qui recouvre et découvre des civilisations entières |
| **Haute-Pile** | La cité sur pilotis, permanente, hub principal |
| **Les Hauts** | Régions émergées permanentes (niveaux 1-40), plus une région par citadelle de Strate passée |
| **Pilleur d'étiage** | Le joueur |
| **Strate** | Civilisation engloutie découverte pour 10 semaines (6 pour la Strate 0), avec ses lois (au plus 2 mutateurs) |
| **Décrue** | Semaines 1 à 7 : une zone émerge chaque semaine |
| **Remontée** | Semaines 8 à 10 : l'eau noie les zones de l'extérieur vers le centre |
| **Étale** | Intersaison de 2 semaines (conversion, festival) |
| **Échos** | Zones noyées des Strates passées, rejouables en instance, avec leurs mutateurs en version figée ; jouables dès la noyade (« Dernière plongée ») |
| **Ressac** | Bloc de 4 semaines (deux par cycle) : une zone d'Écho rouverte avec un mutateur inédit |
| **Rendu** | Le joueur : un être que la mer a recraché, avec de la nacre dans les veines |
| **Épiphanie** | Sort surnaturel de niveau 20, une fois par combat |
| **File d'engagement** | File commune des actions de la cordée, triée par tempo, réordonnable, résolue d'un bloc après le verrou d'équipe |
| **Concessions** | Conflit consenti entre Compagnies inscrites pendant la Remontée |
| **Relique d'époque** | Effet de panoplie permanent issu de la conversion d'une pièce de Lest, jamais actif en classé |
| **Lest** | La couche de puissance de Strate (rang, équipement, trouvailles), normalisée ; seul son **gabarit** repart de zéro, ses objets deviennent des reliques d'époque |
| **Plongée** | Expédition instanciée de 20 à 40 min depuis un puits |
| **Treuil** | Vote de fin de Plongée : doubler ou remonter |
| **Cordée** | Le groupe de 1 à 4 humains (et Repêchés) |
| **Corne** | Outil de recherche de groupe local |
| **Repêché** | Compagnon PNJ gratuit (2 au plus), pilotable à la main ou par gambits |
| **Passeur** | Vétéran récompensé pour guider un novice |
| **Souffle / Pas** | Ressources d'action et de déplacement par tour |
| **Apnée** | Report d'un Souffle non dépensé |
| **Spectre / Murmures** | État d'un personnage à 0 PV qui continue de jouer de petits soutiens |
| **Mains absentes** | Profil d'inactivité **récurrente** repéré par la Sentinelle : perte du butin échangeable des combats concernés (jamais pour une déconnexion) |
| **Sel / Nacre** | Monnaie permanente échangeable, seule monnaie de marché / monnaie de prestige liée |
| **Criée** | Hôtel des ventes |
| **Perle** | Graal de chaque Strate (terne : garantie ; orientée : rare, avec pitié) |
| **Collier des marées** | Vitrine permanente des Perles d'un personnage |
| **Grimoire canonique** | Registre des combinaisons découvertes, nommées par leur premier découvreur |
| **Musée des fossiles** | Replays des meilleures Plongées |
| **Capitainerie** | Institution qui publie objectifs et pronostics ; **DÉMENTI** quand les joueurs les battent |
| **Gratuit / Abonnement** | Les deux offres, nommées en clair (les noms de fiction Laisse et Amarrage sont abandonnés) |
| **Garantie de marée** | Abonnement pris en semaine 8 ou plus tard prolongé jusqu'à la fin de l'Étale |
| **Fiche de fabrication** | Provenance publique de chaque asset (base générée, modèle, date, retouches, commit, signature) |

---

## Sources principales de l'étude mobilisées

- [SECRETS DU SUCCÈS (document maître)](../../etude/00-synthese/SECRETS-DU-SUCCES.md) : les 14 lois, les 20 tueurs, la chaîne mortelle, les 10 décisions, le socle commun.
- [Voix des joueurs consolidée](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) : les 25 signaux (notamment 4, 6, 7, 8, 12, 14, 16, 20, 21, 22, 25).
- [Piliers du succès](../../etude/00-synthese/piliers-du-succes.md) et [Ce que veulent les joueurs](../../etude/00-synthese/ce-que-veulent-les-joueurs.md).
- [Leçons Dofus-Wakfu](../../etude/00-synthese/lecons-dofus-wakfu.md) et [Faisabilité solo + IA](../../etude/00-synthese/faisabilite-solo-ia.md).
- [Combat tactique multijoueur, PvP, équilibrage](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md).
- [Économie : robinets, puits, RMT](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md).
- [Rétention, progression, onboarding, respect du temps](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md).
- [Architecture sociale, guildes, interdépendance](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md).
- [Motivations et segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md).
- [Risques juridiques, IP, IA, régulation](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md).
- [Perception de l'IA dans le jeu vidéo](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md) et [Projection 2026-2031](../../etude/04-tendances/projection-2026-2031-et-public-francophone.md).
- [Wakfu 2018-2026](../../etude/01-ankama/wakfu-2018-2026.md) (mesures des serveurs neufs et des saisons).
- [Tactiques : XCOM, Into the Breach…](../../etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md), [Indés solo](../../etude/02-succes/indes-solo-dev.md), [Design tactique (YouTube)](../../etude/07-youtube/tactique-tour-par-tour-design.md).
- Propositions : [concept c5 d'origine](../concepts-candidats/c5.md), [c1](../concepts-candidats/c1.md), [c2](../concepts-candidats/c2.md), [c3](../concepts-candidats/c3.md), [c4](../concepts-candidats/c4.md), [sélection](../SELECTION.md).
