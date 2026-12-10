# Plan par priorités

> Aucune date. Un ordre de choses à prouver, puis à construire. **On ne passe à l'étape suivante que si la précédente atteint son critère.** En cas d'échec, on change ou on coupe ; on n'empile pas. Les seuils sont des points de départ, à ajuster au premier test.
> Sources : [recherche 01](recherche/01-hd2d-par-le-code.md), [05](recherche/05-socle-combat-classes-mercenaires.md), [06](recherche/06-monde-ouvert-serveurs.md) et les plans des trois dossiers. Choix de la proposition : [comparatif](00-COMPARATIF-ET-RECOMMANDATION.md).

---

## 0. Avant tout code destiné au jeu vendu

| Étape | Critère de réussite |
|---|---|
| **Le contrat IA** : Claude Team avec une vraie deuxième personne et une adresse e-mail pro ; sinon OpenAI ([recherche 02](recherche/02-droits-ia-usage-commercial.md)) | Offre souscrite, conditions archivées en PDF daté |
| **La licence du serveur** (SpacetimeDB) : les questions posées par écrit à son éditeur | Réponse archivée ; sinon plan B (Colyseus + Postgres) retenu |
| **Le choix de la proposition**, après le test des pitchs (§1.1) | Une proposition retenue, son nom de travail vérifié (marque, domaine) |

---

## 1. Prouver d'abord (commun aux trois)

| # | À prouver | Critère de réussite |
|---|---|---|
| 1.1 | **Le test des pitchs.** 5 captures du rendu par le code (jamais d'images IA) et 10 répliques par proposition, montrées à une vingtaine de joueurs de la cible, en français, espagnol et portugais. « Ça te donne envie ? », « Ça fait IA ? », « À quoi ça te fait penser ? » | Une majorité a envie ; moins de 3 sur 10 citent Dofus ou Wakfu ; aucune comparaison ne domine |
| 1.2 | **Le POC combat.** Phase d'équipe PvE à 4 humains, 4 classes, monstres qui annoncent leurs coups, sur le terrain du prototype | 8 testeurs sur 10 veulent rejouer ; un combat courant dure 2 à 4 minutes ; chacun redit la phrase de sa classe |
| 1.3 | **Le HD-2D sur petite machine.** Mesure sur un portable à carte graphique intégrée, préréglages automatiques | 30 images par seconde en préréglage bas, qui reste beau |
| 1.4 | **Un héros animé.** Une classe, deux corps (masculin, féminin), deux équipements, 8 animations en 4 directions, en deux versions : 100 % code, et modèle 3D par IA rendu en pixels par le code | Reconnu en silhouette noire à 48 pixels par 8 testeurs sur 10 ; à l'aveugle, pas plus souvent jugé « IA » que des témoins faits main ; temps de production mesuré, une version choisie |
| 1.5 | **Les outils des agents.** Bible de style exécutable et linter d'art (palette, contour, silhouette) ; bible de langue et linter de lexique (un terme, un sens ; dosage d'argot ; tics IA) ; moteur de règles déterministe partagé client-serveur, avec une IA à consignes qui sert aussi de simulateur | Chaque linter rejette un jeu de défauts connus ; le simulateur joue des milliers de combats et repère une classe déséquilibrée |
| 1.6 | **Le combat posé sur le terrain**, sans transition, et vérification que toute case marchable accueille un combat | Aucun chargement ; 10 000 combats posés au hasard sans échec |
| 1.7 | **Le test de charge** : 300 à 500 bots sur une même place | 95 % des réponses sous 100 ms, mémoire stable, aucun objet dupliqué |
| 1.8 | **Le PvP simultané à étapes**, IA contre IA puis entre humains, en 3 contre 3 | Les joueurs savent dire pourquoi ils ont gagné ou perdu ; moins d'une frappe sur cinq dans le vide ; sinon, plan B (phases alternées par moitiés) |

**Si 1.2 ou 1.3-1.4 échouent, le reste ne compte pas** : le plaisir du combat et un personnage lisible sur une machine modeste sont les deux paris du projet.

---

## 2. Construire ensuite

| # | À construire | Critère de réussite |
|---|---|---|
| 2.1 | **Tranche verticale** : un hub, une région, 4 à 6 classes, chat commun, recherche de groupe, sauvegarde et restauration | Jouable de bout en bout par 50 à 200 testeurs |
| 2.2 | **Économie** : hôtel des ventes, sorties de monnaie, télémétrie anti-bot, **règle d'échange** (échange libre réservé aux comptes établis) | Aucune création de monnaie hors des sources prévues ; le détecteur repère les bots du test de charge |
| 2.3 | **Mercenaires** : recrutement, paie par transfert, plafonds, carte de retour | Moins de 30 % des testeurs disent « j'ai joué avec des bots » ; la part des combats à 2 humains ou plus ne baisse pas |
| 2.4 | **La signature de l'univers**, de bout en bout (voir §5) | Les testeurs la citent spontanément comme ce qu'ils ont préféré |
| 2.5 | **8 classes, 3 à 5 régions** reliées sans chargement, portails, layers prêts mais désactivés, langues espagnole et portugaise | Préchargement invisible ; layers testés à blanc |

---

## 3. Tester l'intérêt des joueurs

1. **Dès l'étape 1.1** : le test des pitchs. Il coûte des captures et des textes, et peut changer le choix de la proposition.
2. **À chaque étape** : le test à l'aveugle « ça fait IA ? » sur tout ce qui se voit, s'entend ou se lit. Si oui, on reprend.
3. **Après la tranche verticale (2.1)** : test fermé, 50 à 200 testeurs. On mesure s'ils rejouent, s'ils forment des groupes humains, s'ils retiennent dix mots du lingo, s'ils en parlent à d'autres.
4. **Dès la première image publique** : une page « Comment ce jeu est fait », qui dit l'usage de l'IA sans s'excuser, et une communauté construite tôt, en trois langues.
5. **Avant toute ouverture publique** : une cohorte de départ (une zone, des objectifs communs) plutôt qu'une ouverture diffuse.

---

## 4. Quand étudier la monétisation

**Après** le POC (combat et héros animé prouvés) et le test fermé qui montre l'intérêt. **Avant** la première ouverture publique : l'étude montre que changer de modèle après l'ouverture tue un MMO. Cadre fixe : jamais de pay-to-win, penchant pour le gratuit. La règle d'échange anti-bot (2.2) se règle avec elle.

---

## 5. Spécifique à P1 LISIÈRE (recommandée)

| Où | Ajout propre à P1 | Critère de réussite |
|---|---|---|
| 1.1 | Le panel espagnol et portugais lit le pitch et l'image clé, avec la question « quelque chose te gêne ? » | Aucune lecture coloniale dominante ; sinon, on retravaille l'univers avant d'écrire plus de lore, ou l'on passe à P3 |
| 1.2 | Les classes du POC : Rempart, Couteau, Panseur, Fondeur ; ennemis : un Resté et des Ronge-Mèches | Le cœur d'ambre du Resté se lit comme point faible sur la grille |
| 1.3 | Une nuit à lanternes et le Blanc (la brume), en plus du jour | 30 images par seconde en préréglage bas |
| 1.4 | D'abord **la silhouette du Resté** à 48 pixels, puis le Rempart animé | 8 testeurs sur 10 reconnaissent le Resté en noir |
| 2.1 | Carène et les Fanges, le Tableau, les quarts, l'Envoi | Au centième courrier, une lettre surprend encore |
| 2.4 | **Une Poussée de bout en bout** avec un Grand Resté, jouable par fragments à toute heure, jauge commune aux layers | L'événement marche à 30 comme à 300 participants |
| 2.4 | La Feuille de Quai et les surnoms, puis le Défi juré et le son de la Geste (greffes de P3) | Les joueurs retiennent et répètent au moins une ligne de la gazette |
| 2.5 | L'arbitrage PvP « sous pli » sur inscription | Critère de 1.8 |
