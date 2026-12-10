# ÉTIAGE

### MMO tactique au tour par tour, coopératif, à marées

> **« Quand la mer se retire, on y va ensemble. »**
> FR *Étiage* · ES *Estiaje* · PT-BR *Estiagem* · EN *Low Tide*

![ÉTIAGE, le Jour de Décrue : Haute-Pile à gauche, la mer qui se retire et découvre la Paraphie à droite, une cordée de trois au premier plan](concept-art/01-key-art-jour-de-decrue.png)

*Planche d'ambiance « le Jour de Décrue » (base générée, usage interne ; voir §8.6 et l'annexe B). La key art publique sera une composition en moteur : une cordée face au boss de la Paraphie pendant que la mer monte.*

| | |
|---|---|
| **Logline** | Deux fois par an, la mer se retire et découvre une civilisation engloutie aux lois absurdes. Tout le serveur y plonge le même jour, à armes égales, en cordées. Dix semaines plus tard, la mer revient et rassemble tout le monde vers la citadelle. Ce qu'on a arraché à la mer reste pour toujours, et le monde grandit à chaque marée. |
| **Genre** | MMO tactique au tour par tour, PvE coopératif d'abord, PvP consenti |
| **Public** | PEGI 16 : la génération qui a grandi sur les MMO tactiques, devenue adulte |
| **Plateformes** | Navigateur sans installation et Steam (Windows, Linux, Steam Deck) ; mobile en 2030 |
| **Langues** | FR, EN, ES, PT-BR à l'accès anticipé |
| **Modèle** | Gratuit pour toujours + Abonnement à 6,99 €/mois par humain, pause automatique, boutique 100 % gagnable |
| **Voie artistique** | Hybride resserrée : fonds lointains et matières générés, tout le reste fait par le code, divulgué pièce par pièce |
| **Accès anticipé** | Jeudi 1er juin 2028, **avec la première Strate jouable** |
| **Proposition** | P2 sur 3, dossier consolidé du 4 décembre 2026 |
| **Documents sources** | [Bible canonique](CONTEXT.md) · [Game design](01-game-design.md) · [Univers et DA](02-univers-et-direction-artistique.md) · [Production et business](03-production-business.md) · [Concept art](04-concept-art.md) |

---

## Sommaire

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Pourquoi ce jeu peut gagner](#2-pourquoi-ce-jeu-peut-gagner)
3. [L'idée folle](#3-lidée-folle)
4. [Une session racontée](#4-une-session-racontée)
5. [Game design](#5-game-design)
6. [Progression](#6-progression)
7. [Univers](#7-univers)
8. [Direction artistique](#8-direction-artistique)
9. [Le monde et le calendrier](#9-le-monde-et-le-calendrier)
10. [Économie](#10-économie)
11. [Social](#11-social)
12. [Monétisation](#12-monétisation)
13. [Technique](#13-technique)
14. [Pipeline de production par agents](#14-pipeline-de-production-par-agents)
15. [Roadmap](#15-roadmap)
16. [Lancement et audience](#16-lancement-et-audience)
17. [Communication sur l'IA](#17-communication-sur-lia)
18. [Juridique](#18-juridique)
19. [KPIs et portes de décision](#19-kpis-et-portes-de-décision)
20. [Risques](#20-risques)
21. [Décisions à prendre par l'auteur](#21-décisions-à-prendre-par-lauteur)
- [Annexe A. Réponses aux critiques](#annexe-a-réponses-aux-critiques)
- [Annexe B. Galerie et statut des images](#annexe-b-galerie-et-statut-des-images)

---

## 1. Résumé exécutif

**Le constat.** Le MMO tactique vit depuis quinze ans sur un seul modèle, et son meilleur aimant est un accident : chaque serveur neuf multiplie la fréquentation par 2,3 à 4,8, puis perd 50 à 67 % de ses joueurs en deux ou trois mois. Les joueurs reviennent pour le départ à égalité, puis partent parce que le monde se vide, se fragmente et efface ce qu'ils avaient gagné. Ils réclament, avec un signal porté par cinq familles de sources sur cinq, que **ce qui a été gagné reste**.

**L'idée.** ÉTIAGE transforme cet accident en mécanique. Un seul monde permanent, Haute-Pile et les Hauts, où le personnage n'est jamais remis à zéro. Et deux fois par an, la **Strate** : la mer se retire et découvre une civilisation engloutie dont la dernière loi s'applique encore (les **mutateurs** de combat). Tout le monde y plonge le même jour, avec un gabarit de puissance normalisé. Pendant la **Décrue**, une zone émerge chaque jeudi soir. Pendant la **Remontée**, la mer revient de l'extérieur vers le centre et **rassemble** les joueurs restants autour de la citadelle, au lieu de les disperser. À la fin, chaque pièce d'équipement de Strate devient une **relique d'époque**, une puissance horizontale permanente, et la citadelle reste émergée : le monde grandit.

**Le combat.** Grille isométrique, hauteurs, eau qui monte d'un cran tous les N tours et qui change la géographie du plateau. Les humains d'une cordée **planifient en même temps**, leurs actions se rangent dans une **file d'engagement** visible, puis se résolvent d'un bloc : aucun temps mort, aucune course au clic, aucun avantage de latence entre Lyon et São Paulo. Les ennemis télégraphient leurs intentions, les critiques se gagnent par le placement, et chaque classe a une **Épiphanie**, un moment surnaturel par combat.

**Pour tous les joueurs.** On peut tout faire seul avec deux **Repêchés** pilotés à la main (l'escouade dans un seul client), et c'est plus rapide en cordée. L'offre **gratuite** est une vraie tranche du jeu qui suit la marée jusqu'à la finale. Les PvPistes ont une ligue permanente, les Compagnies se disputent des **Concessions** pendant la Remontée, les artisans retrouvent un marché de matériaux vierge à chaque Strate.

**Ce qui a changé après les critiques.** L'accès anticipé ouvre **avec une Strate jouable** (la Strate 0, « les Fondations »). Le cycle de 26 semaines est public et sans creux (Strate, Étale, **Ressac**, Marée haute, Ressac). Plus rien n'est détruit à la fin d'une Strate. Le plan et la résolution sont séparés. Les quatre volets sont unifiés par une bible canonique. Le périmètre du MVP est réduit d'environ 40 %, les projections sont reconstruites de bas en haut, et trois budgets sont présentés.

**Les chiffres honnêtes.** Production : 2 200 à 3 200 sessions d'agent avant l'accès anticipé, à recalculer sur le débit mesuré la première semaine. Budget avant revenus : 6,5 à 8 k€ (chemin minimal), ~28 k€ (central), ~51 k€ (haut), hors rémunération de l'auteur. Projection ascendante à 36 mois : ~300 abonnés en pessimiste, **~1 100 à 1 450 en central**, ~13 000 dans le pari. **Le pari de 12 000 à 20 000 payants n'est pas une projection : c'est une condition**, observable à la porte G3 (au moins 90 000 préinscrits et 150 000 wishlists).

**Ce qui est demandé.** Trancher cinq décisions avant la première ligne de code de production (§21), puis lancer la phase 0 le 7 décembre 2026 : spikes de combat, de rendu en moteur et de cordée, fake door avec A/B du titre et des classes.

---

## 2. Pourquoi ce jeu peut gagner

Chaque choix d'ÉTIAGE répond à une mesure de l'étude. Les chiffres ci-dessous sont repris de la synthèse (`etude/00-synthese/SECRETS-DU-SUCCES.md`, `VOIX-DES-JOUEURS-CONSOLIDEE.md`) et des compléments cités dans les volets.

| Ce que dit l'étude | Ce qu'ÉTIAGE en fait |
|---|---|
| **Un serveur neuf multiplie la fréquentation par 2,3 à 4,8** ; une extension seulement par 1,2 à 1,4. Puis −50 à −67 % en 2 à 3 mois (Lois 7 et 8) | La Strate est un **serveur neuf qui n'en a pas les défauts** : un seul monde, aucune fragmentation, aucune fusion vécue comme une chute, et une Remontée qui **concentre** la population quand elle baisse |
| **« Ce qui a été gagné reste valable »** : signal porté par 5 familles de sources sur 5 ; « mes persos de départ, parce qu'ils sont à moi » (18 000 likes) ; le wipe de Waven après 850 h | Personnage jamais remis à zéro, Sel permanent, **reliques d'époque** issues de chaque Strate, citadelles qui restent. Seul le gabarit de rang repart |
| Une saison qui **garde les acquis** retient 87 % au mois 2, contre 52 à 53 % pour un serveur permanent | La Strate garde les acquis par construction |
| Les ligues et serveurs à départ égal **réactivent 60 000 à 350 000 personnes** dans l'écosystème du concurrent | Un rendez-vous daté tous les 6 mois, un Ressac tous les 3 mois |
| **L'idée nette** est le seul seuil sans exception : conception ≥ 7 chez 100 % des succès, 0 % des échecs (Loi 2) | Une phrase : « la mer se retire, on y plonge tous le même jour, ce qu'on gagne reste » |
| Le **premier motif de départ** chez l'installé est la solitude (826 likes), causée par le multi-compte ; Brighter Shores −98,7 % (« Nobody talks ») | Un humain = un client, cordée plus rapide que le solo, Corne locale et pings sans langue pour grouper quatre langues en moins de 2 minutes |
| **Besoin n° 3** (5 familles sur 5) : jouer une équipe dans un seul client | Repêchés **pilotables** : l'escouade de 3 dans un seul client, gratuite |
| Le **temps mort** est le premier reproche du tour par tour ; Atlas Reactor : planification simultanée en 20 s, 84 % d'avis positifs sur 3 021 | Plan simultané, résolution groupée, Joutes à planification cachée des deux camps |
| **Monétisation jugée correcte** chez 86 % des succès, contre 4 % des échecs (Loi 1) ; « jeu payant aux cosmétiques gagnables » (11 000 likes) | Aucune puissance, aucun hasard payant, aucune monnaie premium ; boutique **100 % gagnable** ; pause automatique |
| La **musique** est le commentaire le plus liké du corpus tactique (7 600 likes) | Musique adaptative qui « plonge » avec la marée, aucune piste générée, test à l'aveugle |
| **38 %** des avis Steam du concurrent sont en anglais, **21 %** en portugais | FR, EN, ES, PT-BR à l'accès anticipé, prix régionaux, cérémonie rejouée à l'heure du Brésil |
| L'IA cachée est pire que l'IA divulguée (13 000 et 11 000 likes) ; Big Walk : plus de 400 avis négatifs pour moins de 0,1 % de code IA non déclaré | Fiche de fabrication par asset, déclaration Steam exacte, aucune image générée sur les personnages, l'interface ou le plateau |
| Wakfu : **19 %** des possesseurs Steam finissent le tutoriel | Premier combat en moins de 90 s depuis un lien, sans compte |

**Le jury de sélection** a donné à ce concept la meilleure note « marché » des six candidats (81/100) et la plus faible note « joueurs » (54/100), à cause d'un risque de wipe. Ce dossier traite ce risque à la racine : plus rien n'est effacé, la Strate **ajoute** de la puissance horizontale permanente au lieu d'en retirer.

---

## 3. L'idée folle

> **Un MMO dont la carte respire.** Deux fois par an, une civilisation entière émerge pour dix semaines, avec ses propres lois physiques. Tout le serveur la découvre en même temps, zone par zone, chaque jeudi soir. Puis la mer remonte et pousse tout le monde vers le même point. La dernière semaine, il ne reste qu'une île, une citadelle, et tout le serveur autour. Elle ne disparaît jamais : elle devient une région permanente, et la ville du joueur s'agrandit des morceaux qu'il a ramenés.

Ce qui en fait une idée folle, et pas une saison de plus :

1. **Les règles changent, pas seulement les chiffres.** Dans la Paraphie, empire de notaires noyés, chaque sort ajoute un tampon à votre registre et un allié doit vous contresigner. Dans Carnace, corporation de barbiers-chirurgiens, tout soin blesse d'abord. Dans Escompte, les dégâts reçus sont payés à crédit. La fiction explique pourquoi : la Grande Eau « range » les peuples le jour où ils proclament leur dernière loi, et cette loi s'applique encore sous l'eau.
2. **La carte rétrécit pour rassembler, jamais pour éliminer.** C'est l'inverse d'un battle royale : la Remontée resserre le monde quand la population baisse, pour que la semaine 9 soit aussi dense que la semaine 2.
3. **Le monde garde la mémoire du serveur.** Le premier qui découvre une combinaison au Grimoire la nomme pour toujours. Les Compagnies qui tiennent les Concessions gravent leur nom sur la citadelle et votent l'amendement du Code de la Pile. Les meilleures Plongées deviennent des fossiles au Musée. Les bouteilles à la mer sont trouvées par d'autres joueurs dans la Strate suivante.
4. **La Capitainerie parie contre vous.** Chaque semaine, une institution de la fiction publie un pronostic chiffré, calculé sur l'état réel du serveur : « 58 % de chances que la citadelle tombe avant la semaine 9 ». Si les joueurs le battent, le tampon rouge DÉMENTI s'imprime pour toujours sur la carte de la ville.
5. **Le joueur est un Rendu.** La mer l'a recraché avec de la nacre dans les veines ; quand il tombe, il l'entend murmurer, et une fois par combat, elle répond : la mer se dresse en rempart, une baleinière noyée surgit du sol, les morts du bocal se relèvent.

---

## 4. Une session racontée

**Jeudi 7 décembre 2028, 19 h 52, Lyon.** Inès, 34 ans, ouvre un onglet. Pas d'installation : le jeu est déjà là, sa Calfate l'attend sur le Port du Bac de Haute-Pile. Semaine 2 de la Paraphie. Sur la grande carte gravée de la Capitainerie, une centaine de Pilleurs regardent la ligne d'eau trembler. Le pronostic du jour est affiché : « 61 % de chances que Maître Corbillard tombe avant dimanche. »

**20 h 00.** La cloche sonne sept coups. Sur la carte, l'eau recule en temps réel et découvre les toits des **Archives Inondées**. Le chat s'emballe en quatre langues. Inès monte sur le bac. Quarante joueurs debout sur le pont, des tenues gravées de la Strate 0, une Madrilène qui lève la **Corne** : « Plongée tranquille, Archives, ES/FR ». Inès répond d'un ping. Un troisième joueur, Caio, à São Paulo (15 h pour lui, il joue depuis son bureau, 280 ms de latence), rejoint avec son Repêché, Gaspard Deux-Fois-Noyé, qu'il pilote lui-même.

**20 h 06.** Le bac accoste au camp avancé. La cordée descend dans un puits visible depuis la place : les autres joueurs voient leurs silhouettes disparaître. Premier combat. Une Lamproie-Greffière télégraphie une attraction vers l'eau profonde, où Caio prendrait un critique. Inès voit les fantômes de ses alliés se former en même temps que le sien. En bas de l'écran, les **cartes** de la file d'engagement se rangent seules : déplacements, contrôle, dégâts. Valeria, l'Haleuse, glisse son *Ancrer* avant son *Harpon*. Inès pose une **Digue** qui gardera trois cases au sec quand la marée montera, puis une contresignature à la fin de la file pour vider le registre de tampons de Valeria. Tout le monde valide à 22 secondes. Verrou d'équipe, trois secondes. La file se résout d'un bloc. Personne n'a attendu personne, et Caio a joué exactement comme les autres.

**20 h 18.** Draft de reliques : trois humains, donc six reliques proposées. Inès prend *Amarre* (deux humains liés partagent leurs Pas). Valeria prend *Sceau retourné*, qui retourne les tampons contre les ennemis : le Grimoire clignote, combinaison inconnue. Elle la nomme, à partir d'une grammaire de fragments : « la Clause Mouillée de l'Haleuse Pressée ». Son nom y restera pour toujours.

**20 h 31.** Mini-boss, Maître Corbillard, dans une salle où l'eau monte tous les trois tours. À la phase 2, la cordée est en mauvaise posture. Inès déclenche son **Épiphanie**, le Mur de la Grande Eau : la nacre de ses veines s'allume, la mer se dresse en rempart, et la ligne de procès-verbal du boss se brise dessus. Corbillard tombe au tour 9. Un clip vertical de 20 secondes est prêt à partager.

**20 h 38.** Le **Treuil**. « On double ? » Deux mains se lèvent, Caio hésite (il doit retourner travailler). Il remonte avec son butin sécurisé, sans pénalité ; un Repêché d'Inès prend sa place. Les deux joueuses doublent : deux salles de plus, un boss de profondeur, prime ×1,5. Elles perdent le boss de profondeur, ne perdent que la prime.

**21 h 05.** Retour à Haute-Pile par corde rapide. La fiche « Si la Strate finissait maintenant » lui montre d'abord ce qu'elle gardera : deux reliques d'époque (« Registre relié », « Sceau de quille »), une maîtrise d'époque à moitié débloquée, ses tampons DÉMENTI. Puis, en petit, ce qui sera laissé à la mer : son rang de Lest 14. Elle se déconnecte. Rien de quotidien ne l'attend demain.

**Même soir, 20 h (Brasília).** Caio rentre chez lui. La cérémonie du soir est rejouée pour la cohorte américaine : la carte, la cloche, la Corne bonifiée. Il fait une deuxième Plongée avec deux Colombiens.

**Le joueur qui arrive tard.** Marc, 5 heures par semaine, arrive en semaine 6. Il commence au rang 10, avec le Courant porteur (XP ×2 sous la médiane). Les zones 1 à 4 sont noyées, mais leurs **Échos** sont jouables immédiatement : il fait les « Dernières plongées » des Greffes Basses avec ses deux Repêchés, obtient la Perle terne en solo, et finit la citadelle en version standard avec son escouade, la veille de la conversion.

---

## 5. Game design

### 5.1 Les cinq piliers

| Pilier | Énoncé | Test de conformité |
|---|---|---|
| **On y va ensemble** | La cordée humaine est plus rapide, plus rentable et plus facile que le solo, sans jamais être obligatoire | Spike S3 : ≥ 65 % des testeurs jugent la cordée meilleure sur les trois critères |
| **Ce qui est gagné reste** | Rien n'est détruit ; seul le gabarit de puissance de Strate repart | Moins de 10 % des retours emploient « wipe » ou « reset » |
| **Le monde respire avec sa population** | La foule est concentrée, la Remontée resserre la carte | Densité en semaine 9 ≥ semaine 2 ; partenaire de Corne en moins de 2 minutes |
| **Chaque mer a ses lois** | Le renouvellement passe par les règles (2 mutateurs au plus par Strate), pas par le volume | Chaque mutateur change la meilleure stratégie de 3 classes sur 4 en simulation |
| **Rien ne se vend qui compte, tout se voit** | Ni puissance, ni hasard, ni place à vendre ; taux, conversions et provenance publics | Toute ligne de la boutique peut être lue en stream sans « pay-to-win », « FOMO » ou « casino » |

### 5.2 Les boucles

- **30 secondes : un tour de cordée.** Je lis les télégraphes, je pose mon plan, je range mes cartes dans la file, je valide. La résolution groupée, la phase adverse, la marée.
- **30 minutes : une Plongée.** Bac, Corne, puits, 3 ou 4 salles, drafts de reliques, mini-boss, Treuil (doubler ou remonter). 20 à 40 minutes, jamais plus de 45.
- **Une semaine : une zone.** Une zone émerge chaque jeudi soir, un pronostic à démentir, ses 3 meilleures Plongées classées enregistrées. Rien de quotidien.
- **26 semaines : un cycle.** Strate (10), Étale (2), Ressac A (4), Marée haute (6), Ressac B (4). Écrit tel quel sur la page publique.

### 5.3 Le combat

**La grille.** Carrée en vue isométrique, hauteurs de 0 à 3, 12 × 12 en Plongée, 14 × 16 pour les boss. Huit types de cases dont l'eau basse (2 Pas pour entrer, applique Mouillé) et l'eau profonde (nage, seuls certains sorts, −8 % des PV par tour).

**Les ressources.** **Souffle** pour agir (6 par tour, plafond 8, report d'un point par Apnée), **Pas** pour se déplacer (3, plafond 5), une **Réaction** consommée par la posture choisie à l'avance. Les plafonds sont codés dans le moteur : aucun objet ne les dépasse.

**Le tour.** Phase de cordée, puis phase adverse (chaque ennemi exécute ce qu'il avait télégraphié, dans un ordre d'initiative affiché), puis phase de marée (le niveau d'eau monte d'un cran tous les N tours, annoncé un tour à l'avance).

**La phase de cordée : le plan, puis la résolution.**
1. Chaque joueur compose son plan, visible par les autres en **fantômes** à sa couleur, et **réserve** sa case d'arrivée.
2. Ses actions deviennent des **cartes** dans une **file d'engagement** commune, triée par **tempo** (déplacements, puis contrôle, puis dégâts). Chacun glisse ses propres cartes ; déplacer la carte d'un allié lui envoie une demande.
3. Quand tous ont validé, un **verrou d'équipe** de 3 secondes, puis la file se résout d'un bloc. Une action devenue impossible est caduque, son Souffle est rendu.
4. Seul (avec ou sans Repêchés), chaque action se résout immédiatement, sans minuteur.

Les dégâts sont **tirés au début du tour** et affichés dans la prévisualisation : le hasard arrive avant la décision. Aucun échec binaire. Les **critiques** se gagnent par le placement : de dos, en hauteur, ou par la combinaison de l'eau (Choc sur une cible en eau profonde, Sel sur une cible Mouillée).

Le minuteur est de 45 s en **Plongée tranquille**, le mode par défaut des cordées publiques, 25 s en Plongée normale, et absent en solo. À 0 PV, un personnage devient **Spectre** pendant deux tours : il entend les Murmures de la mer et joue de petits soutiens avant d'être relevé.

![Maquette d'ambiance d'un combat dans les Archives noyées](concept-art/05-combat-archives-noyees.png)

*Maquette d'ambiance générée (base, usage interne). Elle prouve que la lecture tactique survit au style peint (fond sombre et flou, plateau clair, signaux saturés doublés d'un motif), mais elle contredit les règles : 3 bulles de Souffle au lieu de 6, plateau plat sans hauteurs ni eau à deux niveaux. La maquette de référence sera refaite en moteur au spike S2.*

### 5.4 Les mutateurs

Chaque Strate a **deux mutateurs au plus**, le second désactivable en Plongée tranquille. Toute condition « allié » est remplie par un Repêché : aucune mécanique ne punit le joueur seul. Aucun mutateur ne repose sur l'ordre entre alliés.

| Strate | Mutateurs |
|---|---|
| **0, les Fondations** (accès anticipé) | **Eaux mortes** : la marée monte tous les 2 tours. **Courant de fond** : toute case d'eau pousse vers le centre |
| **I, la Paraphie** | **Tamponnage** : chaque sort ajoute un tampon au registre ; à 3, +2 Souffle par sort ; un allié adjacent contresigne pour 1 Souffle. **Saisie** : un ennemi porteur de sceau qui met un personnage à terre désactive une relique, qu'on récupère en le tuant dans les 2 tours |
| **II, Carnace** | **Saignée réglementaire** : tout soin inflige d'abord 50 % de sa valeur, puis rend 150 % sur 2 tours. **Lignes de découpe** : coup porté le long d'une ligne peinte = critique |
| **III, Escompte** (réserve) | **Dette différée** : les dégâts reçus se paient au tour suivant et se refinancent. **Faillite** : un ennemi endetté qui tombe inflige sa dette à ses voisins |

Les **reliques** draftées en Plongée (3 proposées, +1 par humain) peuvent casser un mutateur. Le **Grimoire canonique** recense environ 40 combinaisons par Strate, nommées pour toujours par leur premier découvreur.

### 5.5 Les classes

| Classe | Rôle | Fantasme | Épiphanie | Arrivée |
|---|---|---|---|---|
| **Calfat / Calfate** | Protecteur, bâtisseur de digues qui gardent des cases au sec | « Je tiens la ligne d'eau pour que les autres passent » | *Mur de la Grande Eau* : la mer se dresse en rempart et brise les télégraphes | Accès anticipé |
| **Haleuse / Haleur** | Dégâts à distance, attire et ancre | « Ce que je touche, je le ramène » | *La Baleinière noyée* : une épave spectrale hale trois ennemis | Accès anticipé |
| **Glaneur / Glaneuse** | Soutien par l'information, lit et détourne les télégraphes | « Je sais ce que la mer va faire avant elle » | *Lire la mer* : tous les télégraphes à +2 révélés, un volé | Accès anticipé |
| **Saumurier / Saumurière** | Invocateur de conservation : obstacles et alliés faits de cadavres | « Rien ne se perd, tout se conserve » | *Le Grand Bocal* : tous les cadavres se relèvent un tour | Accès anticipé |
| **Rebouteuse / Rebouteux** | Soutien-soigneuse **à risque** : ses soins se paient en PV | « Je vous recolle, mais ça va faire mal » | *Remettre les os* : tous les Spectres alliés relevés, à son prix | Novembre 2028 |
| **Sonneuse de brume** | Contrôle de vision et d'agressivité | « Dans ma brume, je décide qui ils voient » | — | Strate II |
| **Lamaneur** | Positionnement d'équipe, courants | « Je fais entrer tout le monde au bon endroit » | — | Après la 1.0 |

Chaque classe a 10 sorts (8 équipés au niveau 20), 2 postures et des **maîtrises** (variantes de sorts à budget égal). En Strate, tout le monde a le kit complet. Toute composition, même quatre fois la même classe, doit pouvoir finir une Plongée profonde : la Rebouteuse est utile, jamais indispensable.

![Le line-up des quatre classes de l'accès anticipé](concept-art/02-lineup-quatre-classes.png)

*De gauche à droite : le Calfat, l'Haleuse, le Glaneur, le Saumurier. Base générée servant de référence de silhouette. Le Glaneur sera redessiné avec un visage humain ordinaire (le modèle en a fait un gobelin).*

### 5.6 Solo et Repêchés

Le joueur part avec **jusqu'à deux Repêchés**, des marins d'autres époques sortis de la mer, chacun avec une classe jouable et une histoire courte écrite à la main. Il les **pilote à la main** (l'escouade dans un seul client) ou leur donne quatre lignes de gambits. Leur efficacité est plafonnée à 75 % d'un humain (A/B entre 60 et 85 % en alpha), sans soin critique, sans butin propre ni relique de cordée. Un humain remplace un Repêché entre deux salles. Certains Repêchés ne rejoignent le joueur que s'il les **sauve** dans une quête : ceux qu'on laisse à la mer sont perdus pour ce personnage.

### 5.7 PvP

**Aucun PvP imposé.** La **ligue de Joutes** est permanente (saisons fixes de 8 semaines), ouverte à tous, gratuits compris : 3 contre 3, planification **simultanée et cachée des deux camps**, résolution en quatre phases fixes (Amarre, Halage, Frappe, Pas), aucun hasard, mort subite par la marée au tour 8. Files solo et équipe séparées, récompenses cosmétiques indexées sur le pic de cote. Les **Joutes de Concession** (4 contre 4) opposent les Compagnies volontaires pendant la Remontée (§11.3).

### 5.8 Équilibrage

Simulation d'abord, sur un moteur déterministe partagé par le serveur, le client, les Repêchés et le simulateur ; échantillonnage stratifié avec intervalles de confiance publiés. Règle publique : aucune classe hors de ±7 points de la moyenne en PvE classé, 45 à 55 % de victoires en PvP. Révision toutes les 4 semaines avec 2 semaines de préavis, respec gratuite et instantanée, aucun changement de mutateur pendant une Strate.

---

## 6. Progression

### 6.1 Trois couches, une seule qui repart

| Couche | Durée de vie | Contenu | Remise à zéro |
|---|---|---|---|
| **Personnage** | Pour toujours | Niveaux 1 à 60 (30 à l'accès anticipé), sorts, équipement, **reliques d'époque**, Sel, métiers, maîtrises, cosmétiques, titres, collections | **Jamais** |
| **Lest** | Une Strate | Rang de Lest 1 à 30 (le gabarit de puissance), équipement de Strate, trouvailles | Seul le **gabarit** repart ; chaque objet est d'abord converti |
| **Plongée** | 20 à 45 min | Reliques draftées, prime de profondeur | À chaque Plongée (format roguelite) |

### 6.2 Le monde permanent

Niveau 30 en environ 33 heures (accès anticipé), 40 avec la Strate I, 50 à la 1.0, 60 ensuite : 120 à 150 heures au total. Kit complet au niveau 20. Au-delà de 30, la progression est surtout **horizontale** : panoplies qui modifient des sorts, maîtrises, reliques d'époque. Bonus de repos (élan) présenté comme un bonus, jamais comme une pénalité.

### 6.3 La Strate

Entrée au niveau 10. En Strate, les statistiques de l'équipement permanent sont ignorées : chaque personnage a le gabarit de son **rang de Lest**, atteint en 8 à 12 heures. Une Strate se boucle en 15 à 25 heures ; au-delà, tout est prestige. La **Perle** est le Graal de chaque Strate : une Perle terne garantie en solo, des Perles orientées rares avec table publique et pitié visible (garantie à la 40ᵉ victoire).

### 6.4 La conversion : ce qui reste s'affiche d'abord

| En Strate | Ce qui reste pour toujours |
|---|---|
| Chaque pièce de Lest de rang ≥ 15 | Une **relique d'époque** : son effet de panoplie, utilisable dans les Hauts, les Échos, les Ressacs et les citadelles (jamais en classé), et son apparence gravée |
| Trouvailles | Une trouvaille gravée (un emplacement permanent) |
| Rang de Lest | XP, une maîtrise d'époque, un titre |
| Perles, Grimoire, fossiles, monuments | Trophées, noms gravés, replays |
| **Laissé à la mer** | Le seul gabarit de rang |

Aucune destruction. Table publiée à J−45, jamais modifiée, corrigée seulement à la hausse. La fiche « Si la Strate finissait maintenant » est disponible dès le premier jour.

### 6.5 L'histoire

Le **Livre I** de « La Dernière Loi » (niveaux 1 à 30) est complet à l'accès anticipé : quatre chapitres et un épilogue, six cinématiques gravées animées par le code, des moments clés dits par des voix humaines de la communauté. Trois **choix à conséquences personnelles** : l'institution qu'on rejoint, le Repêché qu'on sauve (et ceux qu'on perd), et le sort de la page qui clôt le Code de la Pile (brûler, cacher, rendre). Une **révélation majeure toutes les deux Strates** fait avancer le mystère de la Grande Eau.

---

## 7. Univers

### 7.1 Le mythe en une phrase

> *« Une civilisation sombre le jour où elle croit avoir écrit sa dernière loi. »*

La **Grande Eau** ne détruit pas, elle **range**. Quand un peuple proclame qu'il n'y a plus rien à ajouter, elle referme le dossier et le conserve sous une fine couche de **nacre**. Sa dernière loi continue de s'appliquer sous l'eau : ce sont les mutateurs. Quand la mer descend très bas (l'étiage), elle découvre ces civilisations intactes, et certains de leurs habitants se réveillent : les **Repêchés**.

**Haute-Pile** est une cité bâtie sur des pilotis plantés dans les toits d'une ville engloutie, elle-même posée sur une autre : littéralement une pile de villes. Son secret, révélé par fragments : ses fondateurs étaient des Repêchés, et la Capitainerie ne termine jamais le *Code de la Pile*, parce qu'une Pile qui proclamerait sa dernière loi serait rangée à son tour. Une secte polie, les **Assoiffés**, veut justement le finir.

Trois versions du mythe circulent, chacune portée par une institution, et se contredisent volontairement pour nourrir les théories des joueurs : les Tables de la Capitainerie (rationalistes), le Classement des Repêchés (la plus inquiétante, et la plus vraie), la Soif des tavernes (triviale).

### 7.2 Le ton

**Cynisme marin, bureaucratie, mort et dette, horreur ponctuelle.** On pille des tombes et l'on se demande si c'est rentable, pas si c'est moral. Les notaires morts tamponnent encore, les huissiers saisissent sous l'eau, le Saumurier conserve tout, y compris sa tante (une tête très bavarde dans un bocal). PEGI 16 assumé : jurons réels sur les quais, mort montrée crûment, les Pendus de la Mangrove font peur pour de vrai. Jamais de gore détaillé, de sexualité explicite, ni de satire d'une religion ou d'un peuple réel.

> *« Noyé deux fois. La première, c'était un accident. La seconde, une question de principe. »* — Gaspard Deux-Fois-Noyé
> *« 58 % de chances que la citadelle tombe avant la semaine 9. Les 42 % restants refusent de commenter. »* — La Capitainerie
> *« Vous êtes provisoirement noyé. Votre Spectre est prié de continuer à travailler. »* — Message système

### 7.3 Institutions et personnages

| Institution | Rôle | Figure |
|---|---|---|
| **La Capitainerie** | Pronostics, Tables, tampon DÉMENTI | Ysolde Brague, Maîtresse de Marée |
| **Les Compagnies de Plongée** | Les guildes des joueurs, maisons appelées Comptoirs | — |
| **La Criée** | Le marché | Dame Rascasse |
| **Le Musée** | Fossiles, Grimoire, collections | Basile Formol, Conservateur |
| **La Confrérie des Repêchés** | Les compagnons, quartier semi-noyé de Bas-Pile | Gaspard Deux-Fois-Noyé |
| **Les Assoiffés** | Antagonistes serviables qui signent à votre place | Frère Reflux |

Les maîtres de classe : Maître Étoupe (Calfats), Nell Ardillon (Haleuses), Pochon (Glaneurs), Tante Ermeline dans son bocal (Saumuriers). Mamie Godille, passeuse du bac, ramasse chaque nouveau joueur sur la vase : « Encore un que la mer a rendu. »

### 7.4 Originalité

Aucun nom, lieu, classe, créature ou mécanique nommée d'une IP existante. Pas de pirates, de sirènes, de kraken, de dieu noyé, de nation marine ingénieure, de classe horlogère, de nombre douze. Le nom de classe « Harponneuse » des premières versions a été **abandonné** (collision probable avec une tourelle d'un jeu existant) et remplacé par « Haleuse » ; la revue de distance couvre désormais classes, sorts et invocations. ÉTIAGE ne se présente jamais comme le successeur d'un autre jeu.

---

## 8. Direction artistique

### 8.1 La Carte marine peinte

Taille-douce et lavis : encre indigo d'épaisseur variable, hachures calculées par shader et ancrées au monde, vélin, palette verrouillée de 5 teintes par lieu plus l'encre, le papier et l'ombre teintée. **Une seule chose est irisée dans tout le jeu : ce qui reste.** La Nacre, rendue par shader (jamais peinte), est réservée aux acquis permanents, aux monuments, au Musée et aux citadelles-îles. Le Lest temporaire porte une croûte de sel mate ; à la conversion, la croûte se fend et révèle la nacre.

Règles de lisibilité chiffrées : couleurs de gameplay réservées et interdites dans tout décor (vermillon des télégraphes, cobalt des alliés, cyan de la marée), chacune doublée d'un **motif** pour les daltoniens ; saturation du décor ≤ 55 % ; contraste télégraphe/sol ≥ 3:1 ; silhouettes de classe reconnues à 90 % en noir plein à 48 px ; vue tactique monochrome jamais retirée.

### 8.2 La voie hybride resserrée

> **L'IA fournit la matière lointaine, le code impose tout le reste.**

| Généré (fal), puis quantifié et encré par le code | Fait par le code (SVG écrit ou redessiné par agents, rigs, shader) |
|---|---|
| Fonds lointains (couches arrière de parallaxe) | Personnages et créatures (redessinés en SVG d'après des planches de référence, riggés en TypeScript) |
| Matières sans couture (pierre noyée, bois goudronné, vase, cire) | Plateau, tuiles, eau (masque de hauteur), digues |
| Planches de **référence** à redessiner, jamais affichées | Interface (DOM), icônes, lettrage, tampons |
| | Nacre, lumière, grade de marée, key art finale composée en moteur |

Cette voie répond à deux critiques : le rejet mesuré des images générées dans un jeu payant, et le style « BD encrée propre » reconnaissable des modèles actuels. **Aucune image n'est publiée avant que le shader soit prouvé en moteur** (spike S2). Si le redessin SVG des personnages échoue, ils basculent immédiatement sur la voie 3D vers sprites de l'étude, ou sur la voie code.

### 8.3 La preuve par le code

![La Vasière générée](concept-art/07-vasieres-de-mornegreve.png)

*Avant : les Vasières de Mornegrève, région de départ, base générée. Vase luisante, chenaux, clocher noyé penché, premier plan plat prêt pour un plateau.*

![La même Vasière après quantification par le code](concept-art/12-vasieres-apres-quantification-code.png)

*Après : la même image reprojetée par un script de 60 lignes en Python standard (`concept-art/pipeline/quantize_palette.py`) sur la palette verrouillée des Vasières, 8 couleurs exactement, avec un tramage de gravure limité aux teintes voisines. Les dégradés de l'IA deviennent des aplats tramés. Un court script apporte la signature qu'aucun prompt n'obtient.*

### 8.4 Personnages : de la planche au rig

![L'Haleuse, turnaround et découpe en pièces de pantin](concept-art/03-harponneuse-planche-decoupe.png)

*L'Haleuse (anciennement « Harponneuse »), turnaround et éclaté en pièces. Planche de référence : le modèle imite une découpe sans en comprendre la fonction (pas de recouvrement aux articulations, mains générées). Les agents la redessinent en pièces SVG ; le harpon garde une épaisseur minimale de 3 px pour rester lisible à 48 px.*

![Le Saumurier, planche de personnage](concept-art/04-saumurier-planche.png)

*Le Saumurier et la créature de son bocal (curieuse, agacée, endormie). Le liquide du bocal clapotera avec un ressort amorti : une signature d'animation gratuite.*

![Calfat et Glaneur, découpe et test de silhouettes](concept-art/11-calfat-glaneur-decoupe-silhouettes.png)

*Planche de production : le Calfat éclaté en pièces de rig, puis les quatre classes en silhouettes noires et en petits sprites sur tuiles isométriques. Le Glaneur et le Calfat sont les silhouettes les plus solides.*

### 8.5 Lieux et bestiaire

![La carte du monde gravée](concept-art/06-carte-du-monde.png)

*La Grande Eau vue de dessus : les Hauts permanents au nord-ouest, Haute-Pile au centre, une Strate fantôme hachurée sous l'eau. À corriger : une fleur de lys sur la rose des vents et un phoque (contresens de l'anglais « seal ») à la place du Sceau Vivant.*

![La Paraphie, Strate des notaires](concept-art/08-paraphie-strate-des-notaires.png)

*La Paraphie à peine découverte : tours de registres, ponts d'actes roulés, colonnades de tiroirs, la Tour de la Dernière Signature. Image d'ambiance (le premier plan est trop encombré pour un fond de combat). À corriger : une couronne sur le grand sceau et du texte parasite.*

![Haute-Pile, la ville-hub](concept-art/10-haute-pile-hub.png)

*Haute-Pile empilée autour d'un beffroi noyé : la Criée, la Capitainerie et son horloge des marées, le Musée au dôme nacré, un bac bondé. À corriger : une croix au sommet du beffroi (aucun symbole religieux réel) et une Nacre peinte au lieu d'être rendue par shader.*

![Planche du bestiaire](concept-art/09-bestiaire-planche.png)

*Huit créatures en planche naturaliste : Crabe-Amphore, Gobe-Laisse, Goéland Saisisseur, Bernard-Clocher, Brebis de Sel, Ancre-Errante, Clerc Gonflé, Sceau Vivant. Chaque créature est une forme de base plus un accessoire narratif, et montre de quel côté elle regarde (le dos compte pour les critiques). La fiche de créature fait foi, pas l'image (le crabe a trop de pattes).*

### 8.6 Ce que les images réussissent et ratent

**Réussites** : une cohérence de série remarquable (même encre, même vélin, mêmes visages sur douze images, obtenue par des images de référence, pas par du talent de dessin) ; un univers immédiatement identifiable et original (paperasse noyée, sel, vase, bocaux) ; la lisibilité tactique levée en principe ; des silhouettes de classe solides.

**Ratés assumés** : un rendu de BD encrée plus que de gravure (le shader apportera la signature) ; du texte parasite ; trois symboles interdits (croix, couronne, fleur de lys) ; le contresens « seal » ; des mains générées ; une Nacre peinte à cause d'une erreur des prompts de la bible, désormais corrigée ; une key art qui ne montre ni combat ni danger. Le budget de génération étant épuisé, **aucune image n'a été régénérée** : toutes restent des planches internes, et la galerie publique attendra le moteur.

### 8.7 Audio

**Aucun son généré** : ni voix, ni musique, ni ambiance, ni effet au lancement. La musique est de **port et de profondeur** : accordéon, percussions de chantier (maillets, chaînes, cliquet du Treuil), chants de halage chantés par des voix humaines de la communauté. Elle est **adaptative** : quand la marée monte, un filtre la fait « plonger » ; pendant la Remontée, la mélodie perd un instrument par semaine ; à la conversion, tout remonte en clair. Deux voies sont chiffrées : une partition maison (0 €) ou un compositeur humain sous licence pour le thème et un motif par Strate (1 500 à 3 000 €, puis 500 à 1 000 € par Strate). Trois mélodies seront jugées à l'aveugle au spike S1. Toute la musique est libre de diffusion pour les créateurs, rien n'est déposé dans Content ID.

---

## 9. Le monde et le calendrier

### 9.1 Un shard, deux étages

Un seul monde logique pour les quatre langues, à canaux dynamiques au-delà de 150 personnages visibles dans un lieu de foule. Les canaux sont affichés et l'on peut rejoindre celui d'un ami ; l'état du monde est le même partout. Aucun serveur parallèle, aucune seconde Strate simultanée, **aucun faux joueur** (les PNJ d'ambiance sont marqués comme PNJ).

| Lieu | Niveaux | Disponibilité |
|---|---|---|
| **Haute-Pile** et Bas-Pile | Hub | Accès anticipé |
| **Vasières de Mornegrève** (vase, chenaux, clocher noyé) | 1-15 | Accès anticipé, gratuit |
| **Lande aux Ancres** (bruyère, ancres colossales, vent qui pousse) | 15-30 | Accès anticipé |
| **Orgues de Basalte** (falaises en colonnes, chutes, échos) | 30-40 | Strate I |
| **Mangrove des Pendus** (eau opaque, racines, horreur) | 40-50 | 1.0 |
| **La Salière** (désert de sel, mirages : faux télégraphes) | 50-60 | Après la 1.0 |
| **Citadelles-îles** | Horizontal | Une par Strate passée |

### 9.2 La Strate

5 à 7 zones concentriques autour de la citadelle. Un **camp avancé** mobile suit la ligne d'eau ; un **bac** partagé relie Haute-Pile au camp toutes les 90 secondes ; les Plongées partent de **puits** visibles dans le monde, spectables et rejoignables. Pendant la Remontée, le rythme de noyade s'ajuste à la densité mesurée dans des bornes publiées, et **chaque zone noyée devient immédiatement un Écho jouable**.

**La Strate I, la Paraphie** (30 novembre 2028 → 8 février 2029) : Greffes Basses, Archives Inondées, Champ de Bornes du Cadastre, Quai des Saisies, Salle des Pas-Perdus, Chancellerie, puis la citadelle **Scellebourg** et son boss **Maître Aldebert Contreseing**, notaire géant dont le corps est une pile d'actes, qui tente de signer l'acte de propriété de la mer. La citadelle existe en trois versions : *récit* (ouverte à tous), *standard* (1 à 4 personnages, Repêchés compris), *prestige* (4 humains, classement).

**La Strate 0, les Fondations** (accès anticipé, 6 semaines) : la ville sur laquelle Haute-Pile est bâtie, découverte pour la première fois depuis une génération. Faite à 80 % de réutilisation, avec deux mutateurs paramétriques, elle sert de test grandeur nature de la promesse et de mesure réelle du coût d'une Strate.

### 9.3 Le cycle de 26 semaines

```
Sem. 1-7        8-10         11-12     13-16      17-22         23-26
DÉCRUE          REMONTÉE     ÉTALE     RESSAC A   MARÉE HAUTE   RESSAC B
+1 zone/jeudi   −2 zones/sem conversion une zone   monde         teaser jouable
                Concessions  festival  d'Écho +    permanent,    de la Strate
                             citadelle 1 mutateur  Joutes,       suivante
                             → région  inédit      Compagnies
```

Le calendrier du cycle est public dès l'accès anticipé ; la **date** d'une Strate n'est annoncée qu'une fois son contenu certifié, 45 jours avant. Les Strates impaires tombent l'été austral, les paires l'été boréal. La découverte de zone a lieu le **jeudi à 20 h (Paris)** ; la cérémonie est rejouée à **20 h (Brasília)** pour la cohorte américaine.

---

## 10. Économie

**Deux monnaies, aucune premium.** Le **Sel**, échangeable et **permanent**, est l'unique monnaie de marché. La **Nacre**, liée au compte, est la monnaie du prestige (cosmétiques gagnables, teintures, maisons, monuments). Ce qui est neuf à chaque Strate, ce sont les **matériaux** (cire, plomb, saumures d'époque) : leur marché repart vierge, ce qui donne à l'artisan une économie fraîche sans rien effacer.

**La Criée**, un seul registre : taxe-puits de 4 %, bandes de prix sur 72 heures avec séquestre de 24 heures pour les offres aberrantes, ordres plancher et plafond sur les ressources de base, historique de chaque objet de valeur. Vente ouverte à tous aux mêmes seuils (compte de plus de 7 jours et 10 heures de jeu, ou passkey), qu'on paie ou non.

**Métiers** à l'échelle du compte (deux à l'accès anticipé, cinq ensuite) : la récolte rare se fait **en combat** contre des gardiens qui changent avec la marée, le meilleur équipement vient du craft, les boss donnent des composants. Aucun aléa d'amélioration payant.

**Robinets et puits** : plafonds hebdomadaires cumulables 3 semaines avec rendement dégressif, ratio puits/robinets visé entre 0,90 et 1,00, inflation du panier entre 0 et +2 % par mois, aucune destruction de monnaie.

**Anti-bot et anti-RMT** par le design d'abord : ce qui compte (classements, Grimoire, premiers) se gagne en Plongée classée à équipement normalisé, donc acheter du Sel ne fait monter aucun rang et la demande au marché noir s'effondre ; un bot écrit pour une Strate ne vaut rien dans la suivante. Puis par la détection (temps de décision, graphe des échanges), des bannissements en vagues avec revue humaine sous 24 heures, et un **Rapport de Marée** public. Ni captcha, ni téléphone obligatoire, ni prison pour tous, ni pénalité pour une déconnexion réseau.

---

## 11. Social

### 11.1 Un humain, un client, et aucune raison de tricher

Un seul personnage connecté par humain. La règle n'est pas « impossible » à contourner dans un navigateur : elle est rendue **inutile**. L'escouade se pilote déjà dans un seul client, les reliques de cordée sont purement tactiques, et le bonus de Sel par humain ne va qu'aux comptes au palier de confiance. Un spike anti-multibox mesure le gain résiduel.

### 11.2 Se trouver

La **Corne** est une recherche de groupe locale et physique : objectif, langues parlées, ambiance (tranquille, optimisée, classée), réputation minimale ; le groupe se rejoint au puits. **Douze pings sans langue** (« je prends celui-ci », « contresigne-moi », « attention marée ») et une soixantaine de phrases prédéfinies traduites par des humains font coopérer quatre langues dès la première minute. Pas de traduction automatique du chat. Liste « déjà plongé avec », réputation uniquement positive (Fiable, Pédagogue, Stratège, Bonne ambiance), aucun vote d'exclusion pendant une Plongée.

### 11.3 Compagnies et Concessions

Les **Compagnies** comptent 5 à 50 membres, avec un Comptoir, un journal, des objectifs hebdomadaires cumulables et un classement **par membre actif** pour que les petites existent. Création ouverte à tous aux mêmes seuils.

Les **Concessions** sont la couche de conflit consenti. Une Compagnie s'inscrit (ou non) avant la semaine 7. Pendant la Remontée, chaque zone encore émergée du camp avancé est une Concession que les Compagnies inscrites se disputent par la **course aux digues** (PvE) et par des **Joutes de Concession** du soir (4 contre 4, normalisées). Le sabotage de digues adverses ne passe que par ces Joutes. Un joueur hors Compagnie inscrite n'est jamais attaquable. Gain : le nom gravé sur la citadelle, une statue, et un siège au **Banc de la Pile**, qui choisit parmi trois options écrites par l'auteur l'amendement du Code de la Pile du cycle suivant. Aucun pouvoir sur un autre joueur.

### 11.4 Entraide et créateurs

Les **Passeurs**, vétérans inscrits, sont récompensés (Nacre, titre, nom gravé) quand un novice valide qu'ils l'ont aidé. Le **Tableau des services** permet des contrats entre joueurs avec séquestre. Les créateurs animent des cohortes (jour 1, Seconde vague) sans aucun avantage en jeu ni information en avance.

---

## 12. Monétisation

### 12.1 L'offre

| | **Gratuit** (pour toujours) | **Abonnement** (6,99 €/mois, 17,99 €/trimestre, 59 €/an, par humain) |
|---|---|---|
| Haute-Pile, chat, Corne, Criée (achat et vente), Compagnies (créer, rejoindre), maison | Oui | Oui |
| Hauts | Vasières 1-15, arc complet | Tout |
| Strate | Les 2 zones émergées les plus extérieures (suit la marée), leurs Échos, **finale de la citadelle en version récit** | Tout, citadelle standard et prestige |
| Ressacs | La zone du Ressac | Idem |
| Joutes | Ligue classée permanente | Idem |

- **Pause automatique** : un mois sans connexion n'est pas facturé. On ne paie jamais pour attendre.
- **Garantie de marée** : un abonnement pris en fin de Strate court jusqu'à la fin de l'Étale.
- **Boutique** (avec la Strate I) : cosmétiques à prix fixes de 3 à 12 €, **tous aussi gagnables en jeu** ; les euros n'achètent qu'un raccourci, jamais une exclusivité. La teinture de Nacre n'est jamais vendue.
- **Plan B, le Billet de Strate** (14,99 €, une Strate et son Écho à vie) : testé au fake door, activé comme offre principale si la conversion à l'abonnement reste sous 3,5 %.

### 12.2 Ce qui ne sera jamais vendu (charte publique)

Aucune puissance, aucun confort qui fait gagner du temps, aucun hasard payant, aucune monnaie premium ni monnaie de jeu à vendre, aucune place (ni slot classé, ni entrée anticipée), aucune escouade, aucun personnage supplémentaire, aucun pass qui expire ni article à durée limitée, aucun abonnement de moins d'un mois, aucune publicité, aucune revente de données.

### 12.3 Ce que rapporte un abonné

6,99 € TTC, ramenés à **~3,40 € HT nets par mois** après le mix de durées, 25 % de prix régionaux en Amérique latine, la TVA, **70 % de ventes via Steam** et les remboursements ; puis −8 % d'abonnés-mois facturés à cause de la pause automatique. Le modèle « gratuit + abonnement » est le plus faible des trois simulés par l'étude : ÉTIAGE le porte volontairement comme bras de comparaison entre les propositions, et le rend viable par l'effet Strate, une offre gratuite qui est une vraie tranche du jeu, et les Ressacs contre le churn hors Strate.

---

## 13. Technique

| Couche | Choix | Plan B |
|---|---|---|
| Langage | TypeScript strict partout | — |
| Règles | `packages/rules` pur et déterministe (entiers, virgule fixe, PRNG xoshiro128**), partagé par serveur, client, Repêchés, simulateur, replays | — |
| Rendu | PixiJS v8 (WebGL 2), un shader unique d'encre, eau en masque de hauteur | Phaser 4 |
| Interface | DOM (Preact + signaux), accessible aux lecteurs d'écran | — |
| Serveur | Module SpacetimeDB (sous réserve de licence), **une seule base** | Colyseus + Postgres, maintenu compilable |
| IA serveur | **Workers Node hors de la base**, qui soumettent des intentions comme des clients ; fin de combat par heuristique en temps constant | — |
| Desktop | Electron, avec spike d'achat MicroTxn dans l'overlay Steam | Tauri ou natif léger |
| Hébergement | Hetzner dédié (AX42 puis AX102), serveur de secours éteint, exports à froid chez un second fournisseur | OVHcloud |
| Paiement | Paddle (Merchant of Record) en direct, Steam MicroTxn | Stripe Managed Payments |

**Le déterminisme est le piège n° 1** : aucune fonction flottante transcendante ni `Math.random` dans les règles, ordre d'itération figé, test « même graine, même journal, même hash » sur Node, Chromium et WebKit à chaque modification. Chaque replay stocke sa version de règles, pour que le Musée survive aux patchs.

**Budgets de performance** : premier combat en moins de 90 s depuis un lien, moins de 5 Mo avant la première image, 15 Mo avant le premier combat, 25 Mo pour la première Plongée ; 60 images par seconde sur portable à GPU intégré ; réponse à une intention en moins de 150 ms (Europe) et 350 ms (Amérique latine), sans qu'aucune règle ne dépende de cette latence.

**Coût par joueur** : l'infrastructure pèse environ 1 % du prix d'un abonnement ; le premier coût variable est la commission de paiement, puis la modération.

---

## 14. Pipeline de production par agents

### 14.1 Le monorepo et ses oracles

Un monorepo où **chaque paquet a un oracle** : un test ou une simulation qui dit « juste » ou « faux » sans humain. Règles : tests de propriétés et 500 replays dorés. Protocole : compatibilité ascendante. Gambits : plafonds d'efficacité des Repêchés. Plongées : catalogue fini de graines certifiées par simulation. Économie : invariants de conservation vérifiés chaque heure, kill switch du marché en cas de violation. Client : captures comparées au pixel dans les quatre langues. Art : linter à 12 règles (palette de 8 couleurs, contraste, silhouette à 48 px, daltonisme, poids). Textes : linter de noms contre la bible canonique.

### 14.2 Les rôles

L'auteur garde la vision, l'écriture, les décisions d'argent et de sanction, la parole publique. Les agents travaillent en parallèle sur des tickets indépendants, chacun dans son worktree : architecte (ADR, interfaces), règles, serveur, client, contenu, art, simulation, économie, i18n, sentinelle anti-abus. Toute modification passe une pyramide de portes de CI (statique, propriétés, replays dorés, contrats serveur, navigateur, contenu), puis une revue humaine.

### 14.3 Une Strate n'est pas « que des données »

Une Strate mélange des mutateurs **paramétriques** (données) et **au plus un mutateur moteur** (code, ADR, version figée pour ses Échos). L'arrivée des classes est découplée des Strates. Une Strate ne part en production que si `strate:certify` passe (chaque mutateur contre chaque classe, chaque relique, la citadelle jouable en solo avec Repêchés, l'économie, 100 % des assets avec leur Fiche, 100 % des textes relus) et que l'auteur signe la checklist. Son coût réel est mesuré sur la Strate 0 avant toute cadence publiée.

### 14.4 Le pipeline d'art

fal (fonds lointains, matières, planches de référence) → nettoyage → quantification OKLab sur la palette du lieu → redessin SVG par agents pour tout ce qui est personnage ou créature → rig TypeScript → shader d'encre au rendu → linter → **Fiche de fabrication** (modèle, date, essais, retouches, commit, signature). Coût de génération estimé : environ 600 $ pour le MVP sous la voie resserrée, ~300 $ par Strate. Le vrai goulot est la revue humaine : 2 à 4 heures par semaine.

### 14.5 Le budget horaire de l'auteur

| Poste | Avant l'accès anticipé | En exploitation |
|---|---:|---:|
| Revue de code et de « feel » | 12 h | 8 h |
| Revue d'art | 4 h | 2 h |
| Écriture | 6 h | 3 h |
| Conception (Strates, Ressacs, salles) | 6 h | 7 h |
| Jeu et playtest | 3 h | 3 h |
| Communauté (devlog mensuel compris) | 4 h | 5 h |
| Support et modération FR | 1 h | 6 h |
| Live-ops | 1 h | 6 h |
| Pilotage et administration | 3 h | 3 h |
| Musique (voie maison) | 3 h | 1 h |
| **Total (plafond : 45 h)** | **43 h** | **44 h** |

Ce qui est sorti du plan pour tenir : devlog mensuel au lieu de bimensuel, pas de barks au MVP, Rapport de Marée mensuel, Gazette après la 1.0, relecture et modération ES et PT-BR payées à l'acte. Week-ends de repos, deux semaines de congés par cycle, mode autonome de 14 jours testé.

---

## 15. Roadmap

| Phase | Fenêtre | Sessions d'agent | Livrable | Porte |
|---|---|---|---|---|
| 0. Décisions, fake door, spikes | 7 déc. 2026 → 30 avril 2027 | 300 à 500 | S1 Plongée solo, S2 rendu en moteur, T3 réseau, puis S3 cordée ; fake door avec A/B | **G0**, 30 avril 2027 |
| 1. Prototype | 10 mai → 30 juillet 2027 | 500 à 700 | Tranche verticale en ligne, 2 classes, file d'engagement | **G1**, mi-août 2027 |
| 2. MVP réduit | 2 août 2027 → 28 janv. 2028 | 1 000 à 1 400 | Monde 1-30, 4 classes, Repêchés, Corne, Sel, machinerie de Strate ; Playtests par vagues | **G2**, 18 février 2028 |
| 3. Pré-lancement | 31 janv. → 26 mai 2028 | 400 à 600 | Durcissement, paiements, 4 langues, **Strate 0 certifiée**, préproduction de la Strate I | **G3**, 28 avril 2028 |
| 4. **Accès anticipé + Strate 0** | **1er juin 2028** | 30 à 40 par semaine | Monde 1-30, Strate 0, Gratuit + Abonnement | Bilan, fin juillet |
| 5. Ressacs, Marée haute | août → novembre 2028 | 200 à 300 + 2 × 40 à 80 | Ligue de Joutes, Rebouteuse, Orgues de Basalte | Certification Strate I (J−45) |
| 6. **Strate I, la Paraphie** | 30 nov. 2028 → 8 févr. 2029 | Live-ops | Concessions, boutique | **GS2**, fin février 2029 |
| 7. Strate II + 1.0 | visée : 31 mai 2029 | 250 à 400 | Carnace, Mangrove, Sonneuse de brume | **G-1.0** |
| 8. Mobile | 2030 | 400 à 700 | Android puis iOS | **G-Mobile** |

**Total avant l'accès anticipé : 2 200 à 3 200 sessions**, recalculées dès la fin de la première semaine sur le débit réellement mesuré. Le **MVP réduit** garde la boucle centrale et repousse les maisons, la Trempe, les métiers profonds, l'interface du Musée versionné, le mode spectateur, les clips, les Concessions (Strate I), les Joutes classées (Ressac A), le second gabarit et les barks. Le Liard et la traduction automatique du chat sont supprimés.

Les spikes sont **réordonnés** pour ne jamais supposer une brique future : S1 en solo, S2 sur le moteur réel, la tranche réseau T3, et seulement ensuite S3 en cordée. G0 est décalé de 7 semaines en conséquence. Chaque porte a une **branche d'échec chiffrée** (§19.2).

---

## 16. Lancement et audience

**Principes.** On vend un événement daté, le genre vient en sous-titre : « La mer se retire le 1er juin », et l'on plonge le jour même. Le jeu est le premier moteur, le marketing amplifie. Aucune audience préexistante : elle se construit pendant 18 mois. Rareté gratuite et aléatoire, jamais payante. Jamais « successeur de », jamais de nom de jeu concurrent. Égalité d'information entre créateurs et joueurs.

**Le fake door** (11 janvier → 4 avril 2027). Landing en quatre langues, visuels marqués « concept, base générée » avec leur Fiche, une boucle de combat de 30 secondes. Trois A/B à trafic égal : l'accroche (l'événement contre le genre), la divulgation (avec et sans mention), et **l'attrait** (le titre « Étiage » contre « La Grande Eau » et « Marée basse » ; les classes présentées par leur métier seul ou avec leur Épiphanie). Questionnaire d'une minute sur l'intention de payer (abonnement, Billet de Strate, achat unique, rien). Seuils : 1 500 e-mails, 8 % de conversion, 600 membres Discord.

**La Plongée du jour.** Une Plongée solo de 15 à 20 minutes, sans compte, dans le navigateur, graine commune tous les 10 jours : notre démo, notre clip, notre test permanent. La version classée impose un minuteur et une graine révélée au lancement, pour que les solveurs ne dominent pas.

**Canaux.** Discord comme canal primaire (avec un bot Capitainerie à gabarits écrits par l'auteur), devlog vidéo mensuel (voix et visage de l'auteur, sous-titres relus), clips verticaux d'une mécanique (la marée qui noie un monstre, une Épiphanie, le vote au Treuil), X en FR et EN avec une part en espagnol et en portugais. Programme créateurs « Porte-voix » : liberté de critique écrite, partage de revenus de 15 à 25 % sur 12 mois, drops cosmétiques, musique libre de diffusion.

**Steam.** Page dès que la DA est verrouillée en moteur ; Playtests par vagues (500, 2 000, 5 000) ; un seul Next Fest, quand la démo est prête ; chaque Strate est un événement Steam. Objectifs : 25 000 wishlists à G2, 40 000 à G3.

**International.** FR, EN, ES et PT-BR à l'accès anticipé, prix régionaux pour l'Amérique hispanophone et le Brésil, créateurs hispanophones et lusophones pour la Seconde vague, cérémonie rejouée à l'heure de Brasília, Joutes de Concession en deux créneaux.

**Le compte à rebours d'une Strate.** J−60 : teaser jouable pendant le Ressac B, sans date. J−45 : contenu certifié, puis annonce de la date, des lois et de la table de conversion. J−30 : saison comprimée pour les créateurs et une loterie publique. J−14 : test de charge à 10×. J0, jeudi 20 h : la mer se retire.

---

## 17. Communication sur l'IA

1. **Ordre du message** : le jeu (la marée, la cordée), puis l'auteur (une personne qui conçoit, écrit et tranche), puis la méthode (des agents pour construire, des fonds générés puis redessinés par le code). Jamais « fait par l'IA », jamais « 100 % », jamais la prouesse technique comme accroche.
2. **Jamais de silence.** Personne ne doit pouvoir « découvrir » quoi que ce soit.
3. **Aucun texte, aucune voix, aucun son, aucune image brute générés face au joueur.** Les traductions sont préparées par agents puis relues et signées par des natifs payés, et déclarées comme telles.
4. **Divulgation pièce par pièce** : une **Fiche de fabrication** par asset, consultable dans l'encyclopédie du jeu et sur le site, sans clic droit omniprésent.
5. **L'IA mise en avant là où elle sert le joueur** : détection des bots avec appel humain garanti, équilibrage sur des combats simulés publiés en notes de patch.
6. **Le récit assumé** : « Conçu par une personne, construit avec des agents. » Un choix (une civilisation neuve tous les six mois, à un rythme qu'aucun artiste seul ne tient), jamais une excuse.

**Déclaration Steam (brouillon).** *Contenu pré-généré* : bases de certains visuels (fonds lointains, matières, planches de référence redessinées en vectoriel) ; aucun personnage, aucune créature, aucun élément d'interface ni texte à l'écran n'est une image générée ; traductions préparées par IA puis relues et signées par des natifs ; aucune voix, aucune musique, aucun son généré ; code écrit avec l'assistance d'agents et relu par l'auteur. *Contenu généré en direct* : aucun.

**Protocole de crise.** Un artefact repéré par un joueur est corrigé en 24 à 72 heures, avec publication de la Fiche avant/après et un titre en jeu pour le joueur qui l'a signalé. Une accusation à tort reçoit les Fiches, le linter et les timelapses, sans agressivité.

---

## 18. Juridique

- **Chaîne de droits du code** : les Consumer Terms d'Anthropic contiennent une clause d'usage non commercial ; c'est le risque le plus haut de la matrice juridique de l'étude. Lettre à Anthropic la première semaine, spikes jetables en attendant, bascule vers des Commercial Terms budgétée dans le central.
- **Licence SpacetimeDB** (BSL, « une instance en production » non définie) : neuf questions écrites, une seule base et des sauvegardes à froid tant que la réponse n'est pas écrite, plan B Colyseus maintenu.
- **Propriété intellectuelle** : recherche d'antériorité de la marque et des titres alternatifs (INPI, EUIPO, WIPO), revue de distance des noms de classes, de sorts et d'invocations, aucune mention du concurrent (risque de parasitisme), journal des prompts et Fiches comme preuve de l'apport humain sur les assets.
- **Conditions des outils de génération** : clause d'âge d'un modèle d'image à faire confirmer (aucun appel au modèle à l'exécution), option d'entraînement désactivée chez les fournisseurs, CGU archivées à la date d'usage.
- **Voix de la communauté** : contrats d'artiste-interprète, consentement RGPD, aucun mineur enregistré.
- **Traductions** : natifs payés sous contrat, plus aucune rémunération en monnaie de jeu (risque de requalification).
- **CGU, CGV, RGPD, DSA** : résiliation en trois clics, droit de rétractation, registre RGPD, analyse d'impact pour la télémétrie anti-bot, workflow de signalement DSA avec exposé des motifs, revue des suspensions sous 24 heures.
- **PEGI 16** : classification IARC, déclaration d'âge, messages privés d'inconnus désactivés pour les 16-17 ans, filtre de chat renforcé par défaut.
- **Statut** : micro-entreprise pendant le prototype, SASU créée avant tout encaissement. Consultation d'avocat de 300 à 800 € sur les 16 questions de l'étude.

---

## 19. KPIs et portes de décision

### 19.1 Indicateurs clés

| Domaine | Indicateur | Vert | Rouge |
|---|---|---|---|
| Onboarding | Lien → premier combat | < 90 s | > 3 min |
| Onboarding | Fin du tutoriel (cohorte ouverte) | ≥ 75 % | < 50 % |
| Rétention | Cohorte gratuite J1 / J7 / J30 | 35-40 / 15-20 / 7-10 % | < 25 / 10 / 5 % |
| Rétention | Survie M2/M1 après une Strate | ≥ 60 % | < 45 % |
| Social | Attente médiane à la Corne | ≤ 60 s | > 3 min |
| Social | Part des Plongées en cordée humaine | ≥ 35 % | < 20 % |
| Combat | Planification moyenne par tour | < 20 s | > 30 s |
| Combat | Écart de satisfaction Europe / Amérique latine | < 10 points | > 15 points |
| Strate | Participation la première semaine | ≥ 50 % des MAU | < 30 % |
| Strate | Densité par zone en Remontée | ≥ 8 joueurs | < 4 |
| Strate | « Punitif » au sondage de Remontée | ≤ 25 % | > 40 % |
| Économie | Ratio puits / robinets | 0,90 à 1,00 | < 0,80 ou > 1,10 |
| Business | Conversion Gratuit → Abonnement à J60 | ≥ 5 % | < 3,5 % |
| Business | Churn des abonnés hors Strate | ≤ 18 % | > 25 % |
| Perception IA | Part de « slop » dans les avis négatifs | < 10 % | > 25 % |
| Production | Sessions consommées par Strate | ≤ 400 | > 550 |

Les cohortes de test (Discord, Playtest), auto-sélectionnées, sont **décotées de ×0,6** avant d'être comparées aux seuils. Les seuils tirés de simulations sont des garde-fous techniques, jamais des preuves de plaisir.

### 19.2 Portes et branches d'échec

| Porte | Quand | Ce qu'elle décide | Si elle échoue |
|---|---|---|---|
| **G0** | 30 avril 2027 | Spikes, fake door, licences, budget horaire | Deux spikes en échec : arrêt et retour au comité. Fake door sous 50 % des seuils : pivot vers un achat unique du monde permanent, ou arrêt |
| **G1** | Mi-août 2027 | Rétention et *feel* du prototype | Itération de 6 semaines |
| **G2** | 18 février 2028 | MVP, wishlists, intention de payer | Sous 12 500 wishlists : pivot chiffré (achat unique, Strates en extensions) ou arrêt ; intention d'abonnement < 15 % : Billet de Strate en offre principale |
| **G3** | 28 avril 2028 | Lancement et lecture du pari | Sous 50 % des seuils : lancement réduit (FR + EN) ou report de 3 mois (~9 k€ en central avec rémunération). Sous 90 000 préinscrits : le pari n'est pas atteignable, et on le dit |
| **GS2** | Fin février 2029 | Cadence à partir de la Strate II | ORANGE : Strate II décalée, Ressac prolongé. STOP : monde permanent avec Ressacs, poursuite discutée publiquement |

### 19.3 Projections ascendantes à 36 mois

| | Pessimiste | Central | Pari |
|---|---:|---:|---:|
| Préinscrits / wishlists observés à G3 | 10 000 / 20 000 | 20 000 / 40 000 | 90 000 / 150 000 |
| Conversion mesurée au Playtest | 4 % | 6 % | 8 % |
| Abonnés à M12 | ~270 | ~1 080 | ~8 150 |
| Abonnés à M36 | ~300 | ~1 440 | ~13 300 |
| Trésorerie d'exploitation cumulée, sans rémunération | −23 k€ | +112 k€ | +1,29 M€ |
| Comptes créés en 36 mois | ~45 000 | ~98 000 | ~473 000 |

Seuils : ~490 abonnés pour couvrir les coûts fixes (~1 650 €/mois), ~1 520 pour payer l'auteur 2 000 € net. **Sans effet Strate, le central tombe à ~425 abonnés à M36** : la Strate 0 au jour 1 permet de mesurer cet effet dès juillet 2028. Le pari de 20 000 payants demande, en plus des conditions du tableau, une Strate I virale.

### 19.4 Budget avant revenus (18 mois)

| | Chemin minimal | Central | Haut |
|---|---:|---:|---:|
| Sans rémunération | 6,5 à 8 k€ | 25 à 28 k€ | 45 à 51 k€ |
| Avec 2 000 €/mois pour vivre | — | ~64 k€ | ~87 k€ |
| Glissement de 3 mois / 6 mois (avec rémunération) | 1,2 / 2,4 k€ | 9 / 18 k€ | 11,5 / 23 k€ |

Le chemin minimal tient le cadrage « aucune ressource hors abonnement Claude » au prix de sacrifices listés : pas d'espagnol ni de portugais à l'accès anticipé, musique non prouvée, aucune marge si Anthropic exige des Commercial Terms, juridique minimal, aucune rémunération.

---

## 20. Risques

| # | Risque | Score | Parade principale |
|---|---|---:|---|
| R1 | **Audience insuffisante** sans marque préexistante | 20 | 18 mois de construction, Plongée solo publique, anglais au jour 1, Strate 0 au lancement, branches d'échec chiffrées à chaque porte |
| R2 | **Chaîne de droits du code** (conditions Anthropic) | 15 | Lettre la semaine 1, spikes jetables, Commercial Terms budgétées |
| R3 | **Modèle gratuit + abonnement sous-performant** | 15 | Billet de Strate, pause automatique et Ressacs contre le churn, fake door qui mesure l'intention |
| R10 | **Épuisement du solo** | 15 | Budget horaire plafonné à 45 h, mode autonome, renforts payés, coffre de continuité |
| R4 | **Perception « slop »** de la DA hybride | 12 | Voie resserrée, shader prouvé avant toute image, test sur public hostile, repli vers la voie 3D ou code |
| R5 | **Cadence de Strate intenable** | 12 | Un mutateur moteur au plus, classes découplées, Échos figés, coût mesuré sur la Strate 0, aucune date avant certification |
| R7 | **Bots, RMT, duplication** | 12 | Design contre la demande, invariants, kill switches, Rapport de Marée |
| R11 | **DDoS** | 12 | Anti-DDoS, proxy WebSocket, site séparé, file d'attente gracieuse |
| R14 | **Coûts hors Claude sous-estimés** | 12 | Trois budgets, chemin minimal, décision avant G0 |
| R27 | **Charge de texte et de communauté** | 12 | Gabarits, devlog mensuel, relecture native à l'acte |
| R6 | **« Wipe » perçu** | 8 | Plus rien n'est détruit, reliques d'époque, écran qui montre d'abord ce qui reste |
| R23 | **Course au clic et latence** | 8 | Plan puis résolution groupée, Plongée tranquille par défaut, test S3 à 300 ms |
| R24 | **Collision de noms** avec l'IP du concurrent | 8 | Harponneuse renommée, revue des sorts et invocations, linter de noms |
| R26 | **Overlay Steam instable dans Electron** | 9 | Spike d'achat dans l'overlay, repli Tauri, durées fixes |

Le registre complet (27 risques) est dans le [volet production](03-production-business.md), §14.

---

## 21. Décisions à prendre par l'auteur

| # | Décision | Recommandation |
|---|---|---|
| D-A | Conditions Anthropic (usage commercial du code produit sous un abonnement grand public) | Écrire la semaine 1 ; budgéter une bascule vers des Commercial Terms |
| D-B | Licence SpacetimeDB | Neuf questions écrites ; une seule base et sauvegardes à froid en attendant |
| D-C | Plafond de dépense hors Claude et source des fonds | Choisir entre chemin minimal (~8 k€), central (~28 k€) et haut (~51 k€), hors rémunération |
| D-D | Langues à l'accès anticipé | FR, EN, ES, PT-BR si D-C le permet ; sinon FR + EN |
| D-E | Musique | Test à l'aveugle en S1, puis voie maison ou compositeur sous licence |

---

## Annexe A. Réponses aux critiques

Deux revues ont été menées : l'une **avec les yeux d'un joueur** (24 points), l'autre **avec ceux d'un producteur** (27 points). Chaque point est repris ci-dessous avec sa décision : **accepté**, **accepté autrement** (on traite le problème par une autre voie que celle proposée), **partiel** ou **rejeté**, avec la raison et l'endroit où la correction a été faite.

### A.1 Revue « joueurs »

| # | Gravité | Critique | Décision | Ce qui a été fait, et où |
|---|---|---|---|---|
| J1 | Bloquant | L'accès anticipé ouvre sans Strate, et la Strate I dépend d'un seuil de rétention : prophétie autoréalisatrice | **Accepté** | Accès anticipé **avec la Strate 0, « les Fondations »** (6 semaines, 2 mutateurs paramétriques, une citadelle, 80 % de réutilisation). La porte de rétention ne conditionne plus la Strate I : GS2 décide la **cadence** à partir de la Strate II. 01 §4.5, 03 §5, CONTEXT §3 |
| J2 | Bloquant | Trou de 13 semaines tous les 26 semaines, abonnement compris, et le game design n'en dit rien | **Accepté** (Ressacs + pause automatique) | Cycle public : Strate 10, Étale 2, **Ressac A 4**, Marée haute 6, **Ressac B 4**. Pause automatique : un mois sans connexion n'est pas facturé. Cycle écrit dans 01 §4.4, sur la page publique et dans l'offre. Trois Strates courtes par an ont été écartées : la capacité de production ne le permet pas (revue production, P3) |
| J3 | Bloquant | Le « jamais de wipe » est contredit : Lest, Sel et équipement remis à zéro, Sel détruit | **Accepté** | Chaque pièce de Lest devient une **relique d'époque** (puissance horizontale permanente, jamais en classé) ; le Sel devient permanent ; **aucune destruction** ; l'écran de fin montre d'abord ce qui reste. 01 §7.6, §11.1, CONTEXT §7 |
| J4 | Bloquant | Le combat simultané entre inconnus est une course au clic ; les mutateurs recréent l'attente | **Accepté** | **Plan, puis résolution** : file d'engagement visible et réordonnable, verrou d'équipe de 3 s, résolution groupée, dégâts tirés au début du tour. Plongée tranquille par défaut pour les cordées publiques. *Vice de forme* supprimé, aucun mutateur d'ordre. Test S3 en cordées d'inconnus multilingues à 300 ms. 01 §4.1, §5.4, §5.13, §5.15 |
| J5 | Majeur | Pas d'équipe pilotable dans un seul client | **Accepté** | Repêchés **pilotables à la main** en solo et en non classé, plafond à 75 % (A/B 60-85 %), gratuits, sans soin critique ; bonus par humain, reliques de cordée et classé réservés aux humains. 01 §5.17 |
| J6 | Majeur | Coopération forcée : la Veuve des Ancres exige un allié « humain », la citadelle exige 4 humains et l'abonnement | **Accepté** | Aucune condition « humain » dans la progression ; la Veuve accepte tout allié ; version solo de chaque mutateur ; citadelle en trois versions (récit gratuite, standard 1-4 personnages, prestige 4 humains). 01 §5.14, 02 §8 |
| J7 | Majeur | Incohérences massives entre les quatre volets | **Accepté** | [CONTEXT.md](CONTEXT.md) canonique (« il fait foi »), renommages appliqués dans les quatre volets, liste des termes retirés, linter de noms en CI prévu. Voir aussi P1 |
| J8 | Majeur | Double peine : abonnement + boutique dont la moitié des cosmétiques ne se gagnent pas ; joueurs gratuits en seconde zone | **Accepté** | Boutique **100 % gagnable** (les euros n'achètent qu'un raccourci) ; vente à la Criée, création de Compagnie et maison ouvertes à tous **aux mêmes seuils** ; offre gratuite qui suit la marée jusqu'à la finale en version récit ; ligue de Joutes classée ouverte à tous. 01 §11.7, 03 §6.2 |
| J9 | Majeur | « Mains absentes » punit les honnêtes (coupures réseau, Amérique latine) | **Accepté** | Déconnexion réseau sans aucune pénalité si l'on revient avant la fin ; seuls les profils d'inactivité **récurrente** repérés par la Sentinelle sont sanctionnés ; le karma ne compte que les sorties volontaires. 01 §5.12 |
| J10 | Majeur | Manque d'ambition : niveau 40, pas de soigneur, pas de conflit, PvP rare, anglais en 2029 | **Accepté** | **Concessions** (conflit consenti entre Compagnies, course aux digues et Joutes de Concession, Banc de la Pile) ; **Rebouteuse**, soigneuse à risque ; ligue de Joutes permanente ; **anglais à l'accès anticipé** ; niveau 60 à terme. Le niveau 30 reste le plafond de l'accès anticipé, par réalisme de production (P2). 01 §6.9, §10.5, §12.2 |
| J11 | Majeur | Fantasme faible (ouvriers du port), noms obscurs, PEGI 16 de façade, key art sans combat | **Partiel** | **Accepté** : part surnaturelle (le joueur est un **Rendu**, une **Épiphanie** par classe), vrai PEGI 16 (jurons réels, mort crue, horreur ponctuelle), A/B du titre et des classes au fake door, key art de combat contre un boss planifiée en moteur. **Rejeté** : abandonner les métiers et les noms (Calfat, Saumurier). Ils portent l'originalité, l'humour et la distance avec les héros génériques du genre ; on les teste au lieu de les supprimer d'avance. 01 §3, 02 §3.1, §5.4 |
| J12 | Majeur | Images, SFX et ambiances générés dans un jeu payant ; style IA reconnaissable ; shader non prouvé ; clic droit omniprésent | **Accepté** | Voie hybride **resserrée** : génération limitée aux fonds lointains, matières et références ; personnages, créatures, plateau, interface et key art faits par le code ; aucun son généré ; S2 en moteur et testé sur public hostile ; Fiche dans l'encyclopédie, sans clic droit. 02 §12, §13, 03 §10 |
| J13 | Majeur | Jargon étouffant, trois monnaies, offre illisible | **Accepté autrement** | Offre nommée **Gratuit / Abonnement** ; Liard supprimé (deux monnaies) ; glossaire en survol partout ; budget de 3 notions nouvelles par heure ; 2 mutateurs au plus dont un optionnel en tranquille. La Nacre n'est pas fusionnée : elle est liée et sert le prestige, ce qui protège l'économie. CONTEXT §13, 01 §14 |
| J14 | Majeur | Date annoncée à 72 %, retard couvert par l'humour du DÉMENTI | **Accepté** | Aucune date publique avant certification (J−45) ; DÉMENTI réservé aux objectifs des joueurs ; un retard s'annonce sérieusement. 01 §16 n° 30, 03 §5.6 |
| J15 | Majeur | Musique floue et contradictoire, banques CC0 orchestrales insuffisantes | **Accepté** | Deux voies chiffrées (musique de caractère maison, ou compositeur sous licence), test à l'aveugle, aucune musique générée. 02 §13.2 |
| J16 | Majeur | Narration trop mince : pas de voix, histoire inachevée, choix sans conséquences | **Accepté** | Livre I complet à l'accès anticipé ; trois choix à conséquences personnelles (institution, Repêché sauvé ou perdu, page du Code) ; six cinématiques gravées ; voix humaines de la communauté ; révélation majeure toutes les deux Strates. 02 §10, 01 §7.7 |
| J17 | Mineur | Les jetons de Plongée classée sont une énergie déguisée | **Accepté** | Plongée classée illimitée, 3 meilleures de la semaine retenues, mode entraînement normalisé. 01 §7.4 |
| J18 | Mineur | PvPistes affamés, saison incohérente | **Accepté** | Ligue permanente, saisons fixes de 8 semaines, file classée ouverte à tous. 01 §12.2 |
| J19 | Mineur | Densité simulée par des PNJ, canaux cachés | **Accepté** | Aucun faux joueur, PNJ marqués ; canaux affichés, on rejoint un ami d'un clic. 01 §9.1, §9.2 |
| J20 | Mineur | La maquette 05 contredit les règles (3 Souffle, plateau plat) | **Accepté** | Écarts documentés ; maquette refaite en moteur au S2 avec relief, eau à deux niveaux et digue ; icône de Souffle alignée sur 6 à 8. 04 §2 et §3.2, 02 §11.9. Pas de régénération : budget de génération épuisé |
| J21 | Mineur | Personnalisation verrouillée (8 teintes) | **Accepté** | Nuancier libre quantifié (64 teintes), teintures rares gagnées (Nacre en prestige), masquage des apparences. 02 §11.7 |
| J22 | Mineur | Langues non tranchées, anglais trop tard | **Accepté** | FR, EN, ES, PT-BR à l'accès anticipé, traduction par agents relue par des natifs payés, divulguée ; repli FR + EN dans le chemin minimal. 02 §14.1, 03 §9.8 |
| J23 | Mineur | Le budget contredit le cadrage « aucune ressource hors Claude » | **Accepté** | Chemin minimal chiffré (6,5 à 8 k€, Claude et hébergement compris) avec la liste de ses sacrifices ; décision D-C à l'auteur. 03 §8.1 |
| J24 | Mineur | Retardataires et occasionnels lésés | **Accepté** | « Dernière plongée » (Écho jouable dès la noyade), fin de Strate garantie en solo (Perle terne, citadelle standard avec Repêchés). 01 §9.9, §8 |

### A.2 Revue « production »

| # | Gravité | Critique | Décision | Ce qui a été fait, et où |
|---|---|---|---|---|
| P1 | Bloquant | Le game design et la DA décrivent deux jeux | **Accepté** | CONTEXT.md canonique ; noms de 02 retenus (régions, Paraphie, bestiaire, car ce sont ceux du concept art), règles de 01 retenues ; exemples de sorts de 02 retirés ; mutateurs, boss, localisation et arène unifiés. CONTEXT §2, §5, §10, §14 |
| P2 | Bloquant | Volume avant l'accès anticipé sous-estimé (périmètre d'accès anticipé au prix d'un MVP) | **Accepté** | MVP réduit d'environ 40 % (liste gardée, repoussée, supprimée) ; 2 200 à 3 200 sessions, recalculées sur le débit mesuré en T2. 03 §5.1 |
| P3 | Bloquant | « Strate = données » est un mythe | **Accepté** | Mutateurs paramétriques et moteur distingués, **au plus un moteur** par Strate ; classes découplées ; Échos figés ; coût mesuré sur la Strate 0 avant toute cadence. 01 §5.15, 03 §0, §2.5, §8.3 |
| P4 | Bloquant | Temps humain compté plusieurs fois (> 60 h par semaine) | **Accepté** | Budget horaire poste par poste plafonné à 45 h, porte de G0 ; devlog mensuel, pas de barks au MVP, relecture native à l'acte, Rapport mensuel, Gazette après la 1.0. Une seule langue au lancement a été **rejetée** : la traduction relue par des natifs payés ne coûte presque rien en temps d'auteur, et l'anglais est indispensable au volume. 03 §12.1 |
| P5 | Bloquant | Calendrier de phase 0 qui suppose des briques futures ; pas de fenêtre pour la Strate I | **Accepté** | Spikes réordonnés (S1, S2, T3, puis S3), G0 décalé au 30 avril 2027 ; lot de préproduction de la Strate I en phase 3 ; production de la Strate I sur les 26 semaines qui suivent l'ouverture. 03 §5.2, §5.5 |
| P6 | Bloquant | L'accès anticipé ouvre sans le cœur du jeu et GS1 mesure le creux | **Accepté** | Voir J1 : Strate 0 au jour 1 ; GS1 remplacée par GS2 sur deux Strates réelles. 03 §5.6, §5.7 |
| P7 | Bloquant | Budget contraire au cadrage, besoin de trésorerie sous-évalué | **Accepté** | Trois budgets bornes comprises (minimal, central ~28 k€, haut ~51 k€ ; ~64 et ~87 k€ avec rémunération), D-A chiffrée dans le central, coût des glissements de 3 et 6 mois, source des fonds à trancher. 03 §8.1 |
| P8 | Bloquant | Projections circulaires et incohérentes | **Accepté** | Modèle **ascendant** (préinscrits et wishlists à G3, comptes, conversion mesurée), paramètres étiquetés, contrainte abonnés/MAU ≤ 30 %, pari présenté comme une condition à observer. Le central passe de ~3 000 à ~1 100-1 450 abonnés. 03 §7 |
| P9 | Majeur | Le design incite au multi-compte qu'il dit impossible | **Accepté autrement** | Affirmation « impossible » retirée ; escouade pilotable dans un seul client ; reliques de cordée purement tactiques ; bonus de Sel par humain réservé au **palier de confiance** ; spike T10 anti-multibox. **Rejeté** : réserver les bonus aux abonnés, ce qui aurait recréé la discrimination entre gratuits et payants dénoncée par J8. 01 §1.2, §10.1 |
| P10 | Majeur | Course réseau : la latence pénalise l'Amérique latine | **Accepté** | Résolution groupée (voir J4) ; critère S3 à 300 ms simulées, écart Europe / Amérique latine < 10 points. 03 §5.2 |
| P11 | Majeur | Coût de l'IA serveur ignoré, dans une base à fil unique | **Accepté** | Workers Node hors de la base ; fin automatique par heuristique en temps constant ; pronostic hors ligne ; T4 avec workers. 03 §1.4 |
| P12 | Majeur | Licence SpacetimeDB contredite par la réplique et le découpage | **Accepté** | Questions ajoutées à D-B ; serveur de secours éteint et exports à froid ; une seule base ; journal idempotent si découpage un jour. 03 §1.4, §1.5 |
| P13 | Majeur | Étapes difficiles du pipeline hybride non prouvées | **Accepté** | S2 en moteur (personnage SVG rigué, fond découpé, shader complet, captures) ; bascule immédiate vers la voie 3D vers sprites ou la voie code en cas d'échec du redessin. 02 §15, 03 §5.2 |
| P14 | Majeur | Explosion combinatoire des cosmétiques | **Accepté** | Cosmétiques de Strate en calques génériques recolorés par code ; un seul gabarit à l'accès anticipé ; teintes du joueur choisies, réharmonisation supprimée. 02 §11.7 |
| P15 | Majeur | « Aucun texte généré » violé par la traduction ; déclaration Steam fausse ; bénévoles payés en Nacre | **Accepté** | Pas de traduction du chat au lancement ; traduction du jeu par agents relue par des natifs sous contrat, déclarée ; plus de rémunération en Nacre. 01 §10.4, 02 §14.1, 03 §10.3 |
| P16 | Majeur | Trois versions de la musique | **Accepté** | Une seule doctrine : aucune musique générée, deux voies chiffrées au choix de l'auteur, déclaration Steam alignée. 02 §13.2 |
| P17 | Majeur | Économie et calendrier discordants (Liard, jour de découverte, heure d'été, cadence, Garantie) | **Accepté** | Liard supprimé ; jeudi 20 h (Paris) avec heures d'été et d'hiver recalculées et cérémonie à 20 h (Brasília) ; cycle unique ; Garantie jusqu'à la fin de l'Étale ; seuil de cadence unique. CONTEXT §3, §8, §9 |
| P18 | Majeur | L'anglais trop tard pour une acquisition Steam ; 55 % de vente directe irréaliste | **Accepté** | Anglais à l'accès anticipé ; 70 % Steam dans le central ; événements dédoublés pour l'Amérique latine. 03 §6.3, §9.8 |
| P19 | Majeur | Collision probable « Harponneuse » | **Accepté** | Classe renommée **Haleuse** ; revue de distance étendue aux sorts et invocations, en semaine 1. 02 §2.4, §14.3, 03 §5.2 |
| P20 | Majeur | Modération et support sous-dimensionnés | **Accepté** | Relecture et modération ES et PT-BR payées à l'acte dès l'accès anticipé (~300 €/mois, dans les coûts fixes) ; volume de texte récurrent réduit. 03 §8.2, §12.5 |
| P21 | Majeur | Portes d'audience irréalistes, aucun plan d'échec | **Accepté** | Seuils de G0 revus à la baisse (1 500 e-mails, 600 Discord) ; branche d'échec chiffrée à chaque porte (pivot, lancement réduit, arrêt). 03 §5.2 à §5.7 |
| P22 | Majeur | Volume de simulation irréaliste | **Accepté** | Débit mesuré en T5 avant tout chiffre ; catalogue fini de graines certifiées ; échantillonnage stratifié avec intervalles de confiance. 01 §5.19, 03 §2.2, §2.4 |
| P23 | Majeur | Classements de la Plongée du jour dominés par les solveurs ; la Laisse perd la fin de Strate | **Accepté** | Minuteur et graine révélée au lancement en classé, classements entre amis sans compte ; finale de la citadelle en version récit pour les gratuits. 03 §9.3, 01 §9.7 |
| P24 | Majeur | Canal Steam via Electron non validé | **Accepté** | T9 étendu à un achat MicroTxn dans l'overlay (Windows, Linux, Steam Deck) ; repli Tauri ou natif léger. 03 §5.2 |
| P25 | Mineur | Budgets de poids et de performance contradictoires ; linters divergents | **Accepté** | Budget de poids unique (5, 15 et 25 Mo) ; coût du shader publié seulement après mesure ; linter de 03 aligné sur la palette de 8 couleurs et les règles L1-L12. 03 §1.3, §2.2, 02 §14.5 |
| P26 | Mineur | Contradictions internes de DA (fake door, Nacre dans les prompts, vocabulaire religieux de Carnace, maquette 05) | **Accepté** | Visuels de fake door marqués « concept, base générée » ; prompts corrigés ; Carnace reformulée en corporation médicale ; maquette 05 documentée et à refaire. 02 §7.2, §12.6, §16 |
| P27 | Mineur | KPI sur cohortes biaisées et simulations ; oracle « Repêché soigneur » contradictoire | **Accepté** | Décote ×0,6 des cohortes de test ; seuils de simulation présentés comme garde-fous ; oracle aligné sur la Rebouteuse (75 %). 03 §2.2, §13 |

### A.3 Ce qui reste ouvert

- **Le pari de volume** reste un pari : aucune donnée ne garantit 90 000 préinscrits sans marque. Le dossier ne le cache plus ; il le rend mesurable à G3.
- **Le style visuel final** dépend du shader, qui n'existe pas encore. Le spike S2 tranche avant toute publication.
- **La qualité musicale** de la voie maison n'est pas prouvée. Le test à l'aveugle tranche, puis le budget.
- **Le coût réel d'une Strate** ne sera connu qu'avec la Strate 0. La cadence publique en dépend.
- **Les images du concept art** n'ont pas été régénérées (budget épuisé) : leurs défauts sont documentés, et elles restent internes.

---

## Annexe B. Galerie et statut des images

Toutes les images sont des **bases générées** (fal, `google/nano-banana-2.1` et sa version d'édition avec références), sauf la n° 12, produite par un script. Elles sont **internes** : références de redessin et planches d'ambiance. Aucune n'est publiée telle quelle. Le détail des prompts, des références et de la critique est dans le [volet concept art](04-concept-art.md).

| N° | Image | Usage | Défauts connus |
|---|---|---|---|
| 01 | [Key art, le Jour de Décrue](concept-art/01-key-art-jour-de-decrue.png) | Ambiance, ancre de style | Pas de combat ni de danger, texte dans l'écume, Nacre peinte |
| 02 | [Line-up des quatre classes](concept-art/02-lineup-quatre-classes.png) | Référence de silhouettes | Glaneur au visage de gobelin, tentacules dans le bocal |
| 03 | [Haleuse, turnaround et découpe](concept-art/03-harponneuse-planche-decoupe.png) | Référence de redessin SVG | Découpe non rigable, mains générées |
| 04 | [Saumurier, planche](concept-art/04-saumurier-planche.png) | Référence de redessin SVG | Pieds nus en 02, bottés ici |
| 05 | [Combat, Archives noyées](concept-art/05-combat-archives-noyees.png) | Preuve de lisibilité | Contredit les règles (Souffle, sorts, cordée, plateau plat) |
| 05b | [Combat, premier essai écarté](concept-art/05b-combat-premier-essai-ecarte.png) | Leçon de prompt | Décor recopié, tampon devenu robot |
| 06 | [Carte du monde](concept-art/06-carte-du-monde.png) | Ambiance | Fleur de lys, phoque à la place du Sceau Vivant |
| 07 | [Vasières de Mornegrève](concept-art/07-vasieres-de-mornegreve.png) | Meilleur candidat de fond | Couches non séparées |
| 08 | [La Paraphie](concept-art/08-paraphie-strate-des-notaires.png) | Ambiance | Couronne, texte parasite, premier plan encombré |
| 09 | [Bestiaire](concept-art/09-bestiaire-planche.png) | Référence de créatures | Décomptes de pattes faux, phoque |
| 10 | [Haute-Pile](concept-art/10-haute-pile-hub.png) | Ambiance | Croix au sommet du beffroi, Nacre peinte |
| 11 | [Calfat et Glaneur, découpe et silhouettes](concept-art/11-calfat-glaneur-decoupe-silhouettes.png) | Test de silhouettes | Harpon trop fin à petite échelle |
| 12 | [Vasières après quantification](concept-art/12-vasieres-apres-quantification-code.png) | **Preuve de la voie hybride** (seule image publiable en l'état, comme avant/après documenté) | — |

![Premier essai de combat, écarté](concept-art/05b-combat-premier-essai-ecarte.png)

*05b, conservé pour la critique : le décor recopie la ville de la key art, le tampon vivant est devenu un robot de laiton, et l'outline des Repêchés est tombé sur un ennemi. Leçon : décrire l'objet (« wooden office stamp, NOT a robot »), jamais la catégorie (« golem »).*
