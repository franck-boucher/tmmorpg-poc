# Socle commun v2 : combat en phase d'équipe, classes, mercenaires

> **À quoi sert ce document.** Il pose trois briques de game design communes à toutes les propositions v2, quel que soit l'univers choisi : (A) le tour de combat, en PvE et en PvP ; (B) le système de classes ; (C) les mercenaires, c'est-à-dire les personnages des joueurs absents. Les noms de classes sont des **archétypes de travail** : chaque univers les renommera dans son propre argot.
>
> **Sources.** L'étude ([SECRETS-DU-SUCCES](../../etude/00-synthese/SECRETS-DU-SUCCES.md), [VOIX-DES-JOUEURS](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md), [combat multijoueur](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md), [social](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md), [rétention](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md), [économie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)) et la v1 (LENDEMORT, ÉTIAGE, GISANT). **[connu]** : règle d'un jeu tiers tirée de la connaissance générale, non relue pour ce document.
>
> **Vocabulaire.** *PvE* : combat contre l'IA (monstres). *PvP* : combat entre joueurs. *PA* : points d'action, le budget qu'on dépense pour lancer des sorts. *PM* : points de mouvement, une case par point. *Télégraphe* : l'intention d'un ennemi affichée à l'avance (« je vais frapper cette case »).

---

## En bref

1. **Ta question sur le PvP est juste.** Si une équipe joue ses 4 personnages d'un bloc, elle peut tuer un adversaire avant qu'il ait agi. On passe à 4 contre 3, puis 4 contre 2 : c'est l'effet boule de neige. En PvE, ce problème n'existe pas, parce que les monstres **annoncent** leurs coups avant que les joueurs agissent.
2. **Une défense au premier tour ne suffit pas.** Elle corrige l'ouverture, pas le reste du combat.
3. **Recommandation.** PvE : la phase d'équipe de LENDEMORT, gardée telle quelle (tous les alliés jouent ensemble, puis les monstres exécutent ce qu'ils avaient annoncé). PvP : **tour simultané à étapes**. Les deux équipes planifient en même temps, sans voir le plan adverse, puis tout se résout dans un ordre fixe : Gardes, puis Mouvements, puis Frappes, puis Effets. Personne ne « commence ». Les deux modes utilisent les mêmes sorts, les mêmes PA et la même interface.
4. **Classes.** 12 classes classiques en 5 rôles. Équipe de **4 en PvE**, **3 contre 3 en PvP**. **6 sorts en combat** choisis parmi **15**, une réaction préparée, un arbre de passifs d'environ 40 nœuds dont on prend les deux tiers. Chaque classe se dit en une phrase et se joue en 5 minutes avec ses 6 premiers sorts.
5. **Mercenaires.** Le personnage d'un joueur déconnecté peut être recruté par les autres. Il joue selon des consignes écrites par son propriétaire. Les mercenaires de guilde passent en premier et rapportent plus. L'argent **circule** du recruteur vers le propriétaire (avec une part détruite) : le système ne crée pas de monnaie, donc pas d'inflation. C'est la réponse au besoin n°3 des joueurs : « jouer une équipe dans un seul client ».
6. **Quatre alertes honnêtes** : le PvP tactique ne tient pas comme pilier et le simultané n'a qu'un précédent solide ; des classes « guerrier, mage, archer » risquent l'étiquette générique ; 12 classes coûtent cher à équilibrer ; les mercenaires risquent le « on joue avec des bots ». Chaque alerte a sa parade (§D).

---

## A. Le combat en phase d'équipe, et le problème du PvP

### A.1 Comment marchait la phase d'équipe de LENDEMORT (PvE)

1. **Les monstres annoncent.** Au-dessus de chaque monstre, une icône montre ce qu'il fera à son prochain passage : quelle case il frappe, qui il vise, dans quel ordre (1, 2, 3…).
2. **Les alliés jouent tous ensemble.** Pendant la *phase d'équipe*, chaque joueur bouge et lance ses sorts **quand il veut, dans l'ordre qu'il veut**. Chaque action se résout tout de suite et se voit chez tous. Pas d'initiative individuelle, donc pas d'attente. La phase se termine quand tout le monde a cliqué « Prêt », ou à la fin du minuteur (30 s plus une réserve personnelle).
3. **Les monstres exécutent.** Ils jouent ce qu'ils avaient annoncé, vite (3 à 6 s, accélérable), puis annoncent leur prochain coup.

**Exemple de tour PvE.** Trois joueurs : Inès (Gardien), Tom (Archer), Lucie (Soigneuse). En face : deux Loups et un Chaman.

- *Les télégraphes affichés* : Loup ① mordra Tom ; Loup ② mordra Tom aussi ; le Chaman ③ lancera une boule de feu sur la zone où se tiennent Inès et Lucie.
- *Phase d'équipe* (environ 15 s, en même temps) :
  - Inès réserve une case devant Tom (sa silhouette fantôme s'affiche chez les autres), s'y place et lance « Provocation » : les télégraphes des Loups pivotent vers elle.
  - En même temps, Lucie sort de la zone de feu et pose un bouclier sur Inès.
  - Tom, libéré, tire deux flèches sur le Chaman et le tue : la boule de feu annoncée disparaît. Chacun clique « Prêt ».
- *Phase des monstres* (4 s) : les deux Loups mordent Inès, et le bouclier absorbe presque tout. Puis ils annoncent leurs prochains coups.

Tout le monde voit **le même problème** et le résout **ensemble**, sans attendre son tour (recommandation n°1 de l'étude pour le PvE, Loi 6). **Et il n'y a pas d'injustice** : les monstres se sont engagés avant les joueurs, qui ripostent en connaissant la menace. L'avantage du premier coup devient un **réglage du designer**, pas une loterie.

### A.2 Ce qui casse en PvP : premier coup, frappe totale, boule de neige

En PvP, l'adversaire humain n'annonce rien. Avec « mon équipe joue tout, puis la tienne », trois effets se cumulent :

- **L'avantage du premier coup.** L'équipe A agit pendant que B ne peut que subir.
- **La frappe totale** (*alpha strike* : tout envoyer sur une seule cible au même moment). Quatre personnages qui font chacun 30 dégâts sur une cible à 100 PV la tuent avant qu'elle agisse.
- **La boule de neige.** À 4 contre 3, B frappe moins fort, perd un deuxième personnage… Le combat se décide au premier tour.

**Une défense au premier tour suffit-elle ?** Non, pas seule. Elle protège l'ouverture, mais à chaque tour l'équipe active peut encore concentrer ses coups et tuer un personnage avant qu'il rejoue. Le vrai problème n'est pas « qui commence », c'est « **on peut mourir sans avoir pu répondre** ».

**Ce que font les autres jeux.**

| Jeu | Modèle de tour | Comment il traite le problème |
|---|---|---|
| **Échecs, Go, Magic** | Alterné | Échecs : léger avantage des Blancs, accepté ; les variantes à coups simultanés restent marginales. Go : le second reçoit 6,5 à 7,5 points (*komi*). Magic : le premier ne pioche pas à son premier tour **[connu]** |
| **Hearthstone** | Alterné, minuteur | Le second reçoit une carte de plus et « La Pièce » (1 mana bonus, une fois) **[connu]**. L'alternance marche en 1 contre 1 (étude) |
| **Warhammer 40k / Kill Team** (plateau) | Toute l'armée, puis l'autre / activations alternées | Avantage du premier joueur débattu depuis des décennies dans 40k ; Kill Team alterne une figurine chacun **[connu]** |
| **Fire Emblem** | Phase joueur, puis phase ennemie | **Contre-attaque automatique** : la défense est dans la règle **[connu]** |
| **XCOM** | Phase joueur, puis phase alien | **Vigilance** (*overwatch*) : on garde son tir pour le tour adverse. Dans XCOM 2, des aliens repérés **courent à couvert gratuitement** : une défense d'ouverture voulue **[connu]** |
| **Into the Breach** | Ennemis annoncent, joueur agit, ennemis exécutent | Pas de PvP : le modèle tient parce que l'IA s'engage d'abord (étude, Loi 6) |
| **Wakfu (2012)** | Alterné **par équipe** | **PV triplés en PvP** pour amortir la frappe totale, donc combats plus longs (étude) |
| **Dofus** | Initiative individuelle, alternée entre équipes | Limite la frappe totale, mais à 6, une action toutes les 2 à 3 min (étude) |
| **Triangle Strategy, FFT Advance** | Initiative individuelle par vitesse, camps mélangés | Juste et lisible, mais séquentiel : impensable à 6 humains |
| **Gloomhaven** | Carte choisie en secret, son chiffre fixe l'ordre | Les actions rapides sont plus faibles : jouer vite a un prix |
| **Diplomacy** | Ordres secrets, révélés ensemble | Deux forces égales sur la même case : personne n'avance **[connu]** |
| **Pokémon VGC** | Choix simultanés, la Vitesse fixe l'ordre | On voit les 6 Pokémon adverses, puis on choisit **en secret** les 4 qui jouent. **Abri** (bloque tout un tour) et **Bluff** (premier tour seulement) font de l'ouverture un jeu de lecture **[connu]** |
| **Frozen Synapse** | Planification simultanée, résolution de 5 s | Déterministe, aperçu « si l'ennemi fait X » ; sans minuteur, on attend l'adversaire (étude) |
| **Atlas Reactor** | 20 s de décision simultanée, puis 4 étapes fixes | Zéro temps mort, zéro hasard, 84 % d'avis positifs ; fermé pour des raisons d'éditeur, pas de design (étude) |

**Ce qu'on en tire.** Deux familles de solutions : **compenser** le second (Go, Hearthstone, Magic) ou **supprimer** le premier (Diplomacy, VGC, Atlas Reactor, Frozen Synapse). Compenser marche en 1 contre 1, avec peu de pièces. En équipe de 3 ou 4, la frappe totale est trop forte pour un simple bonus.

### A.3 Six solutions, évaluées

Notes de 1 à 5. *Équité* : l'ordre n'avantage personne. *Lisibilité* : un débutant comprend pourquoi il a perdu. *Durée* : court, sans attente. *Faisabilité* : pour un dev solo avec agents.

| # | Solution | Équité | Lisibilité | Durée | Faisabilité | Verdict |
|---|---|---|---|---|---|---|
| 1 | **Placement caché puis révélé** : chaque équipe pose ses personnages sans voir l'autre, révélation simultanée | 3 | 5 | 5 | 5 | **Oui, en complément** : retire l'avantage d'information, pas d'action |
| 2 | **Premier tour protégé** : pas de dégâts au tour 1, ou bouclier d'ouverture pour l'équipe qui joue en second | 2 | 4 | 4 | 5 | **Non comme base** : ne corrige que l'ouverture |
| 3 | **Initiative alternée par personnage** (A1, B1, A2, B2) | 4 | 5 | 1 | 4 | **Non** : c'est Dofus, le temps mort revient |
| 4 | **Planification simultanée cachée, puis résolution en étapes fixes** | 5 | 3 (4 avec aperçu) | 5 | 3 | **Oui, base du PvP** : personne ne commence ni n'attend |
| 5 | **Réactions préparées** (vigilance, postures) : une action programmée qui se déclenche pendant le tour adverse | 4 | 4 | 5 | 4 | **Oui, en complément** : celui qui « subit » agit quand même |
| 6 | **Phases alternées par moitiés** : chaque équipe joue la moitié de ses PA, puis l'autre, puis le reste | 3 | 3 | 3 | 4 | **Plan B** si la 4 échoue : réduit la frappe totale |
| + | **Compensation du second** (bonus de PA, initiative au tour suivant) | 2 | 4 | 5 | 5 | **Bouton de réglage**, pas une solution |

**Pourquoi la solution 4 l'emporte.** Elle répond à la vraie question (« peut-on mourir sans avoir répondu ? ») par une règle simple : **dans une même étape, tout est simultané**. Un personnage tué pendant les Frappes frappe quand même. Et tous les persos d'une équipe jouent toujours dans le même tour. Son point faible, la lisibilité, se corrige par une frise d'étapes visible, une icône d'étape sur chaque sort et un **aperçu** à la Frozen Synapse (« si l'ennemi ne bouge pas, voici le résultat »).

### A.4 La recommandation : deux modes, un seul moteur

**PvE : la phase d'équipe** de LENDEMORT, avec ses garde-fous : réservation de case, annulation de sa dernière action, bouton « Prêt » qui n'affiche pas qui traîne, minuteur avec réserve, IA qui reprend un déconnecté.

**PvP : le tour simultané à étapes.**

1. **Placement caché** au début du combat (15 s), révélé en même temps.
2. **Planification** (20 s plus une réserve de 60 s par match) : chaque joueur pose ses déplacements et ses sorts. Ses alliés voient son plan en fantôme ; l'équipe adverse ne voit rien.
3. **Résolution** en quatre étapes fixes, affichées en permanence :

```
① GARDES      boucliers, provocations, postures, murs
② MOUVEMENTS  tous les déplacements, en même temps
③ FRAPPES     dégâts et contrôles, en même temps, sur une CASE ; puis on retire les morts
④ EFFETS      soins, invocations, terrains, poisons (ceux des morts sont annulés)
```

4. **Conflits**, déterministes et annoncés en orange dans l'aperçu : deux personnages visent la même case, les deux s'arrêtent juste avant ; une Frappe dont la cible a quitté la case à l'étape ② tombe dans le vide (pas un raté au hasard : une **lecture** ratée) ; quand l'ordre compte dans une étape (deux poussées sur la même cible), **préséance** alternée entre équipes d'un tour à l'autre.
5. **Une réaction préparée par personnage** (posture, B.4), déclenchée à l'étape ① si sa condition est vraie.
6. **Aucun hasard sur les dégâts** en PvP classé : simultanéité plus hasard rendent les défaites incompréhensibles (étude).
7. **Durée** : 12 tours au plus, zone qui se resserre dès le tour 8. Cible : 6 à 10 minutes.

**Pourquoi c'est compatible.** Mêmes sorts, PA, PM, emplacements, minuteur et fantômes de plan. Chaque sort porte une **icône d'étape** (bouclier, botte, épée, goutte) même en PvE : le joueur apprend la grammaire du PvP sans le savoir. Un **« Duel de boss »** PvE, où le boss planifie en secret, sert de passerelle. Différence voulue avec Atlas Reactor, qui déplaçait après les tirs : ici les Mouvements passent avant les Frappes, pour garder « je bouge puis je frappe » comme en PvE.

**Ce qui doit être prouvé.** Le PvP simultané n'a qu'un précédent solide (Atlas Reactor) ; l'étude le classe au niveau de preuve le plus faible tant qu'aucun prototype n'existe. Le test doit mesurer le **plaisir**, pas seulement l'absence d'attente. En cas d'échec : solution 6 plus réactions préparées.

### A.5 Exemple de tour PvP déroulé (3 contre 3)

**Équipe Braise** : Gardien, Archer, Soigneur. **Équipe Cendre** : Lame (assassin), Mage, Envoûteur. Tour 2. Tout le monde est vivant, PV pleins (Archer 90, Mage 85, Soigneur 95).

**Planification (20 s, en même temps).**

- *Côté Cendre* : la Lame planifie un **Bond** derrière l'Archer, puis **Égorger** sur la case de l'Archer (gros dégâts de dos). Le Mage planifie une **Colonne de feu** sur la case du Soigneur. L'Envoûteur planifie **Entrave** sur la case du Gardien (perd 2 PM au prochain tour).
- *Côté Braise* : le Gardien, qui se méfie de la Lame, active sa posture **« Si un allié adjacent est visé, je m'interpose »** et place **Mur de boucliers** devant l'Archer. L'Archer, lui, recule de deux cases (il lit le Bond), puis tire **Flèche lourde** sur la case du Mage. Le Soigneur se déplace d'une case et planifie **Soin de groupe**.

**Résolution (5 s, animée).**

- **① Gardes.** Le Mur de boucliers apparaît. La posture du Gardien est armée.
- **② Mouvements.** En même temps : la Lame bondit derrière l'ancienne case de l'Archer ; l'Archer recule ; le Soigneur se décale.
- **③ Frappes.** En même temps : Égorger frappe une case **vide** (l'Archer est parti) ; la Colonne de feu frappe une case vide aussi (le Soigneur s'est décalé) ; la Flèche lourde touche le Mage (−40) ; l'Entrave touche le Gardien.
- **④ Effets.** Le Soin de groupe ne soigne personne de blessé côté Braise. Aucun mort.

**Lecture.** Braise gagne ce tour parce qu'elle a **lu** Cendre, pas parce qu'elle a joué en premier. La Lame se retrouve isolée chez l'ennemi : au tour suivant, Cendre doit la sauver ou la sacrifier. Personne n'a attendu : 20 s de réflexion pour tous, 5 s d'animation.

---

## B. Les classes

### B.1 Taille d'équipe : 4 en PvE, 3 contre 3 en PvP

| Critère | 3 | 4 |
|---|---|---|
| Temps mort et coordination | Très facile | Facile, encore jouable à la voix |
| Rôles classiques | Protecteur + soigneur + 1 attaquant : serré | Protecteur + soigneur + 2 libres : **la formule la plus lisible** |
| Variété avec 12 classes | 220 compositions | 495 compositions |
| Équilibrage | Plus simple | Plus de combinaisons à tester |
| Joueurs nécessaires pour lancer un match | 6 en PvP | 8 en PvP |
| Références de l'étude | Kolizéum (choisi « pour des combats courts »), tournois officiels en 3v3 | Atlas Reactor (4v4), Gloomhaven (1 à 4) ; l'étude recommande 4 maximum par camp |

**Décision : 4 en PvE, 3 contre 3 en PvP classé.** En PvE, 4 laisse deux places libres après le duo protecteur-soigneur. En PvP, 3 contre 3 demande moins de monde pour lancer une partie (le PvP meurt quand la file est vide, selon l'étude) et s'équilibre mieux. **12 classes pour 4 places** : trois fois plus de classes que de places.

### B.2 Les 12 classes

Chaque classe a **une phrase**, **un rôle principal**, **une seule mécanique propre** et une silhouette reconnaissable en noir à 48 pixels (Loi 10).

| Rôle | Classe (archétype) | La phrase | Mécanique propre |
|---|---|---|---|
| **Protection** | **Gardien** | « Je tiens la ligne et je prends les coups à la place des autres. » | Le **bouclier levé** : il protège la case devant lui |
| | **Templier** | « Je protège en soignant ceux qui restent près de moi. » | Une **aura** de 1 case autour de lui |
| **Mêlée** | **Berserker** | « Plus je suis blessé, plus je frappe fort. » | La **rage**, qui monte avec les PV perdus |
| | **Lame** | « Je frappe de dos et je disparais. » | La **furtivité** : invisible jusqu'à sa prochaine frappe |
| | **Lancier** | « Je saute de haut et je frappe en ligne. » | Le **saut** : il utilise la hauteur du terrain (atout du relief HD-2D) |
| **Distance** | **Archer** | « Je tiens une ligne de tir et je punis ceux qui la traversent. » | La **ligne de mire** (tir de vigilance) |
| | **Mage** | « Je brûle des zones entières. » | Les **éléments** qui laissent un terrain (feu, glace, foudre) |
| | **Ingénieur** | « Je pose des tourelles et des pièges, puis je laisse faire. » | Les **engins** posés sur la grille |
| **Soutien** | **Soigneur** | « Je garde tout le monde debout. » | La **réserve de foi** : les soins forts la vident |
| | **Barde** | « Je donne de l'élan : mes alliés jouent plus et mieux. » | Le **refrain** : un effet qui grandit s'il est maintenu |
| **Contrôle** | **Invocateur** | « Mes créatures se battent et bloquent le terrain pour moi. » | Les **invocations** (2 maximum, pour garder le combat court) |
| | **Envoûteur** | « Je ralentis, je déplace et j'affaiblis l'ennemi. » | Les **malédictions** qui se cumulent |

**Règles communes.** Aucun rôle obligatoire pour le contenu courant (seulement en prestige). Ressources communes : 6 PA par tour (report de 1 au plus, car l'excès de PA tue le dilemme selon l'étude), 3 ou 4 PM, des PV. La mécanique propre est **la seule** chose à apprendre en plus. Dégâts à deux chiffres, sans inflation au fil des niveaux.

### B.3 Sorts : 6 en combat, 15 au total

**6 emplacements de sorts** en combat, plus le déplacement et une **réaction préparée** (la posture). Pourquoi 6 : l'étude recommande 6 à 8 sorts actifs (« énormément moins de sorts », saluent les joueurs de Wakfu) ; en PvP, 3 ennemis × 6 sorts = 18 icônes à lire, c'est le maximum raisonnable ; et 6 boutons tiennent sur un téléphone.

**15 sorts par classe** (2,5 fois les emplacements) : 5 du cœur de rôle, 5 d'un style A, 5 d'un style B. On compose ses 6 hors combat, gratuitement. Deux builds d'une même classe se jouent donc très différemment.

**Progression des sorts.**
- **Niveau 1 : 6 sorts.** La classe est complète et jouable tout de suite.
- **Un nouveau sort tous les 4 niveaux environ**, jusqu'aux 15 sorts au niveau 40. L'étude veut un kit complet avant le niveau 50.
- **Pas de rangs chiffrés** (« Boule de feu rang 7 ») : un sort ne grossit pas. Après le niveau maximal, chaque sort débloque **une variante** à choisir parmi deux, gagnée par un **défi en jeu** (« vaincre un boss avec ce sort dans le deck »). C'est une progression horizontale et un prestige gagné en jouant (Loi 5).

### B.4 Réactions préparées (postures)

Chaque classe a **3 postures** et en active une. Elle se programme pendant son tour et se déclenche toute seule pendant le tour adverse, au plus une fois par tour. Elle coûte des PA mis de côté, rendus si elle ne se déclenche pas. **Aucun réflexe**, aucun bouton à presser au bon moment : l'étude note un rejet montant des parades en temps réel, et elles vaudraient l'étiquette « copie d'Expedition 33 ». En PvE, les postures rendent la phase des monstres active. En PvP, elles sont l'outil anti-frappe totale.

### B.5 L'arbre de passifs : lisible, pas un labyrinthe

L'arbre de Path of Exile a plus de 1 300 nœuds : génial pour les passionnés, illisible pour un adulte qui a 5 heures par semaine. Celui de Wakfu ou de WoW est lisible, mais pauvre en vrais choix. Proposition entre les deux :

- **Un arbre par classe, environ 40 nœuds, 3 branches** (Gardien : Rempart, Représailles, Commandement).
- **1 point tous les 2 niveaux, environ 25 au maximum** : on prend les deux tiers de l'arbre, il faut choisir.
- **Trois sortes de nœuds** : *petits nœuds* (un bonus en une ligne, « +10 % de bouclier ») ; *nœuds clés* (environ 8, ils **changent une règle**, comme les « keystones » de PoE ; 3 actifs au maximum) ; *sommets* (1 par branche poussée à fond).
- **Le jeu résume le build en une phrase** (« Gardien de Représailles : renvoie les coups reçus de face »).
- **Réinitialisation gratuite** hors combat (réclamée par les joueurs qui reviennent).
- **Les passifs visent des étiquettes** (Poussée, Feu, Bouclier…), pas des sorts : un nouveau sort en profite tout de suite.
- **PvP classé normalisé** : tous les points, équipement ignoré. Seuls comptent les choix et le talent.

### B.6 « Une phrase, cinq minutes » : comment le garantir

1. **Le test de la phrase** : une phrase, une mécanique. Un concept qui en demande deux est coupé.
2. **Le kit de départ est un tutoriel** : parmi les 6 sorts du niveau 1, un crée la mécanique propre, un l'utilise, un la protège.
3. **Le combat d'essai** : on essaie chaque classe 3 minutes avant de la choisir.
4. **Des noms qui disent l'effet** : la fonction d'abord (« Pousser de 2 cases »), le nom d'univers en sous-titre (leçon de la v1).
5. **Un test mesurable** : en playtest, 8 nouveaux joueurs sur 10 gagnent leur premier combat en 5 minutes et redisent la phrase de leur classe. Des agents simulent aussi des milliers de combats « débutant » pour repérer les classes qui s'effondrent quand elles sont mal jouées.

### B.7 Les synergies : de la variété sans complexité

Six **étiquettes universelles**, chacune avec une icône : **Poussée**, **Marque**, **Élément** (feu, glace, foudre), **Bouclier**, **Terrain**, **Invocation**.

- Chaque classe **donne** 1 ou 2 étiquettes et en **exploite** 1 ou 2, affichées sur sa fiche (« Donne : Marque, Poussée. Exploite : Terrain. »).
- **Enchaînements** (les Accords de la v1, simplifiés) : deux personnages **différents** touchent la même cible dans la même phase, et le second exploite l'étiquette posée par le premier : bonus, nom affiché. Exemple : l'Envoûteur **marque**, la Lame frappe ensuite à +50 %.
- **Chaque classe a au moins 3 partenaires naturels**, vérifiés par un agent à chaque ajout.
- En PvP, les enchaînements suivent les étapes : une Marque posée en ③ profite aux Effets (④) du tour et aux Frappes du tour suivant.
- **Rien à mémoriser** : au survol d'un sort, les alliés avec qui il s'enchaîne s'allument.

### B.8 Deux classes en exemple complet

Valeurs au niveau 20, à calibrer par simulation. **PA** = coût. **Étape** = étape de résolution en PvP (① Garde, ② Mouvement, ③ Frappe, ④ Effet).

#### Gardien (Protection) : « Je tiens la ligne et je prends les coups à la place des autres. »

PV élevés, 3 PM. **Mécanique : le bouclier levé.** Le Gardien a toujours une orientation. La case devant lui est **couverte** : un allié qui s'y tient subit 30 % de dégâts en moins, et les attaques de face sur le Gardien sont réduites de moitié. Les attaques de dos, elles, passent.

| # | Sort | PA | Portée | Niv. | Effet | Étape | Étiquettes |
|---|---|---|---|---|---|---|---|
| 1 | Coup de bouclier | 3 | contact | 1 | 14 dégâts, pousse de 1 | ③ | Poussée |
| 2 | Provocation | 2 | 1-3 | 1 | La cible doit l'attaquer à son prochain tour (en PvE, son télégraphe pivote) | ① | Marque |
| 3 | Interposition | 2 | allié à 2 cases | 1 | Échange sa place avec l'allié et le couvre | ② | Bouclier |
| 4 | Pivot | 1 | soi | 1 | Change d'orientation, +1 PM ce tour | ② | |
| 5 | Mur de boucliers | 3 | 1-2 | 1 | Crée un obstacle de 2 cases pendant 1 tour | ① | Terrain, Bouclier |
| 6 | Charge | 3 | ligne 2-4 | 1 | Fonce en ligne (②), puis 10 dégâts et poussée de 1 au premier ennemi (③) | ②→③ | Poussée |
| 7 | Écrasement | 4 | contact | 4 | 18 dégâts ; +10 si la cible est contre un obstacle | ③ | |
| 8 | Bastion | 3 | soi | 8 | Les alliés adjacents gagnent un bouclier de 15 | ① | Bouclier |
| 9 | Ancrage | 2 | soi | 12 | Ne peut plus être déplacé ce tour ; −20 % de dégâts | ① | |
| 10 | Riposte | 2 | soi | 16 | Renvoie 30 % des dégâts reçus de face ce tour | ① | |
| 11 | Chaîne | 3 | 1-3 | 20 | Attire la cible de 2 cases vers lui | ③ | Poussée |
| 12 | Cri de ralliement | 3 | zone 2 | 24 | Alliés à 2 cases : +1 PM et retrait d'un effet négatif | ④ | |
| 13 | Séisme | 4 | zone 1 | 28 | 10 dégâts autour de lui, repousse de 1 | ③ | Poussée |
| 14 | Dernier rempart | 4 | soi | 34 | Ne peut pas descendre sous 1 PV ce tour (une fois par combat) | ① | |
| 15 | Phalange | 3 | allié adjacent | 40 | Lui et l'allié partagent les dégâts reçus pendant 1 tour | ① | Bouclier |

**Postures** (une seule active) : *Sentinelle* (si un allié adjacent est visé, je m'interpose) ; *Contre* (si on m'attaque au contact, je repousse l'attaquant d'une case) ; *Inébranlable* (si on tente de me déplacer, j'annule le déplacement).

**Arbre de passifs (extraits).**
- *Branche Rempart* (protéger) : petits nœuds de bouclier et de PV. Nœud clé **Mur vivant** : la couverture s'étend aux deux cases sur ses flancs, mais il perd 1 PM. Sommet **Forteresse** : Bastion coûte 1 PA de moins.
- *Branche Représailles* (punir) : nœud clé **Œil pour œil** : chaque attaque bloquée de face lui donne +5 dégâts sur sa prochaine Frappe (cumulable 3 fois). Sommet **Revanche** : Riposte renvoie aussi les attaques de flanc.
- *Branche Commandement* (organiser) : nœud clé **Porte-étendard** : ses Provocations donnent +1 PM aux alliés adjacents à la cible. Sommet **Chef de ligne** : une fois par combat, Interposition peut viser un allié à 4 cases.

**Synergies.** Donne : Poussée, Marque (Provocation). Exploite : Terrain (Écrasement contre un obstacle). Partenaires naturels : Mage (pousser dans le feu), Lame (la Provocation ouvre les dos), Ingénieur (pousser sur les pièges).

#### Lame (Mêlée) : « Je frappe de dos et je disparais. »

PV faibles, 4 PM. **Mécanique : la furtivité.** Certains sorts rendent la Lame **furtive** : l'ennemi ne la voit plus et ne peut pas la cibler directement (les zones la touchent toujours). Sa première Frappe en sortant de furtivité fait +50 % de dégâts. Toute Frappe la révèle.

| # | Sort | PA | Portée | Niv. | Effet | Étape | Étiquettes |
|---|---|---|---|---|---|---|---|
| 1 | Entaille | 2 | contact | 1 | 12 dégâts ; ×1,5 de dos | ③ | |
| 2 | Fondu | 2 | soi | 1 | Devient furtive jusqu'à sa prochaine Frappe | ① | |
| 3 | Bond | 2 | 2-3 | 1 | Saute sur une case, même par-dessus une unité | ② | |
| 4 | Égorger | 4 | contact | 1 | 24 dégâts de dos, 12 de face | ③ | |
| 5 | Dague lancée | 2 | 2-4 | 1 | 8 dégâts, pose une Marque | ③ | Marque |
| 6 | Feinte | 1 | contact | 1 | Échange de place avec la cible, qui se retrouve dos à elle | ② | |
| 7 | Poison | 2 | contact | 5 | 4 dégâts par tour pendant 3 tours | ④ | |
| 8 | Fumigène | 3 | zone 1 | 9 | Bloque les lignes de vue 1 tour ; les alliés dedans deviennent furtifs | ① | Terrain |
| 9 | Exécution | 3 | contact | 13 | +100 % de dégâts sur une cible sous 30 % de PV | ③ | |
| 10 | Ombre portée | 2 | allié | 17 | Se téléporte derrière un allié | ② | |
| 11 | Lames jumelles | 3 | contact | 21 | Deux coups de 8 ; le second déclenche les Enchaînements | ③ | |
| 12 | Désarmer | 3 | contact | 25 | La cible ne peut pas lancer de Frappe au prochain tour | ③ | Marque |
| 13 | Croc-en-jambe | 2 | contact | 29 | Retire 2 PM à la cible au prochain tour | ③ | |
| 14 | Rideau | 3 | soi | 34 | Se replie de 3 cases et redevient furtive | ② | |
| 15 | Danse des lames | 4 | zone 1 | 40 | 10 dégâts à tous les ennemis adjacents ; ×1,5 depuis la furtivité | ③ | |

**Postures** : *Esquive* (si on m'attaque au contact, je recule d'une case) ; *Opportuniste* (si un ennemi marqué passe à côté de moi, je le frappe) ; *Disparition* (si je tombe sous 30 % de PV, je deviens furtive).

**Arbre de passifs (extraits).**
- *Branche Ombre* (furtivité) : nœud clé **Silence** : sortir de furtivité ne la révèle pas si la cible meurt. Sommet **Spectre** : Fondu coûte 1 PA.
- *Branche Venin* (usure) : nœud clé **Sang noir** : ses poisons se cumulent sur une même cible (3 maximum). Sommet **Agonie** : Exécution compte chaque poison actif comme 10 % de PV manquants.
- *Branche Duel* (face à face) : nœud clé **Lame nue** : elle ne peut plus devenir furtive, mais gagne +30 % de dégâts de face et +1 PM. Sommet **Maître d'armes** : Lames jumelles frappe trois fois.

**Synergies.** Donne : Marque. Exploite : Marque, Poussée (une cible poussée dos à elle). Partenaires naturels : Gardien (Provocation qui détourne le regard), Envoûteur (Marques et lenteur), Barde (PA supplémentaires pour Égorger plus Exécution).

---

## C. Les mercenaires : les personnages des joueurs absents

### C.1 Le principe

Déconnecté, ton personnage peut **rester disponible comme mercenaire**. Les joueurs connectés le recrutent pour un combat, un donjon ou une quête ; il joue selon **tes consignes** ; à ton retour, tu touches ta paie et tu vois ce qu'il a fait. C'est l'idée des Ombres de LENDEMORT et des « doubles asynchrones » de l'étude sociale (façon pions de Dragon's Dogma) : **du lien sans être connectés en même temps**. On remercie, on retient le nom, on invite.

- **Instantané figé** au moment de la déconnexion (sorts, passifs, équipement, consignes).
- **Mise à niveau** au niveau du recruteur, vers le haut comme vers le bas : on cherche **la classe qui manque et les meilleures consignes**, pas « le plus fort ».
- **Volontaire** : tu choisis si, pour qui (tous, amis, guilde) et où.
- **Un seul mercenaire publié par compte** : 8 personnages ne font pas 8 paies.

### C.2 Mercenaires publics et mercenaires de guilde

| | Public | Guilde |
|---|---|---|
| Qui peut le recruter | Tout joueur du continent | Les membres de sa guilde |
| Ordre d'affichage | Après la guilde et les amis | **En premier** |
| Prix pour le recruteur | Prix normal | Réduit de moitié |
| Paie du propriétaire | Une part du prix (voir C.4) | Une part plus grande, plus une part versée au **coffre de guilde** |
| Efficacité en combat | 85 % (dégâts, boucliers) | 90 % : il connaît la maison |
| Prestige | Réputation de mercenaire personnelle | Réputation personnelle et compteur de guilde (« 412 contrats rendus aux nôtres cette semaine ») |

**La liste de recrutement** est triée ainsi : guilde, amis, anciens coéquipiers, puis le reste (filtres : classe, niveau, langue, note des consignes). La guilde devient le premier endroit où l'on trouve de l'aide, et les visages familiers reviennent : c'est ce qui retient au-delà du troisième mois, selon l'étude sociale.

### C.3 L'IA de combat du mercenaire

- **Des consignes** : 6 à 10 règles « si… alors… » ordonnées, dans une grammaire fermée. Exemple (Soigneur) : « 1. Allié sous 40 % de PV : Soin puissant sur lui. 2. Deux alliés blessés ou plus : Soin de groupe. 3. Ennemi au contact : Recul. 4. Sinon : Bénédiction. » **3 jeux de consignes prêts par classe** : sans rien toucher, on a un mercenaire correct.
- **Aidées par l'IA.** Le propriétaire décrit en français ce qu'il veut (« joue prudent, protège le soigneur ») ; un assistant le traduit en consignes, qu'il relit. Un LLM écrit aussi les **répliques** du mercenaire dans l'argot de l'univers. Les **décisions de combat** passent par un moteur déterministe : choix technique, pour des combats rapides, rejouables à l'identique et équilibrables par simulation.
- **Une seule IA, quatre usages** : mercenaires, reprise des déconnectés, simulateur d'équilibrage, robots de test.
- **Note publique des consignes**, issue de combats simulés. Écrire de bonnes consignes devient une compétence ; les guildes s'échangent leurs bibliothèques.
- **Le recruteur garde la main** : ordre ponctuel (« attends », « cible celui-là ») ou **pilotage direct**, comme un de ses personnages (la « Régie » de la v1). Pas de mercenaires en PvP classé.

### C.4 Ce que gagne le propriétaire, sans créer d'inflation

Le piège : si le jeu **imprime** de l'argent à chaque combat de mercenaire, c'est un robinet à monnaie, donc de l'inflation, et les bots s'en emparent (étude économie : les bots sont d'abord un problème de design).

**Règle : le mercenaire ne crée pas d'argent, il en fait circuler.**
- Le recruteur paie un petit **contrat**, proportionnel à son niveau. **70 %** vont au propriétaire (en guilde : 60 % au propriétaire, 20 % au coffre). **30 %** sont **détruits** : une « bonde », une sortie de monnaie contre l'inflation.
- **Plafond de paie** par semaine glissante : un complément de revenu, jamais une rente.
- **Hors monnaie** : réputation de mercenaire (cosmétiques seulement gagnables), **remerciements** en un clic regroupés dans une carte de retour, **invitations réelles** mises en avant.
- **Le mercenaire ne prend aucun butin** : le recruteur ne gagne pas plus qu'en solo.

### C.5 Les limites (pour que le groupe humain reste le meilleur choix)

Ce sont les garde-fous de l'étude (D4, signal n°8), qui tirent la leçon du mode héros de Wakfu : adoré par ses utilisateurs, accusé d'avoir « tué le jeu communautaire », sans effet sur la population.

| Règle | Valeur de départ (à tester) |
|---|---|
| Mercenaires par équipe de 4 | 3 avec 1 humain ; 2 avec 2 humains ; 1 avec 3 humains ; 0 avec 4 |
| Efficacité | 85 % (90 % en guilde) sur les dégâts et les boucliers |
| Soins | Plafonnés à 60 % de ceux d'un humain : un mercenaire ne remplace jamais un vrai soutien |
| Butin | Aucune ligne de butin pour le mercenaire |
| Bonus par humain | Environ +30 % de butin et d'expérience pour toute l'équipe par humain supplémentaire |
| Prestige | Classements et contenus de prestige réservés aux équipes de 2 humains ou plus ; un classement à part pour 1 humain et ses mercenaires |
| Contenu | Tout le contenu courant se fait avec des mercenaires : rien n'est bloqué par le manque de joueurs |

### C.6 Les abus, et comment les empêcher

| Abus | Parade |
|---|---|
| **Bots** qui farment seuls avec des mercenaires | Le solo avec mercenaires rapporte moins que le groupe humain ; commerce restreint pour les comptes neufs (modèle OSRS de l'étude) ; détection du rythme d'activité par un agent, sanctions visibles |
| **Farm de paie entre amis** | Plafond par paire recruteur-propriétaire (20 % du plafond hebdomadaire) |
| **Multi-compte** | Ses propres personnages se pilotent en Régie (c'est voulu) mais rapportent 0 paie ; même appareil ou foyer : 0 paie ; un seul client connecté par joueur |
| **Inflation** | Aucune création de monnaie, 30 % détruits, plafond hebdomadaire |
| **Armée de personnages secondaires** | Un seul mercenaire publié par compte |
| **Saboter le mercenaire d'un autre** | Il ne perd rien ; sa note vient de la simulation, pas des combats réels |
| **Harcèlement** | Blocage d'un recruteur ; seul le nom du personnage s'affiche, jamais le compte |
| **Monde-cimetière** | Les mercenaires attendent au tableau des contrats ou en salle de guilde, pas en foule dans les rues ; le compteur public n'affiche que les présents |

### C.7 Trois façons de l'ancrer dans un lore

Chacune marche avec n'importe quel univers et donne un **argot**, pour que le lore s'entende dans la bouche des PNJ et des joueurs.

1. **Les compagnies à contrat** (réaliste, façon Dishonored ou les mercenaires de Warcraft 3). Tout aventurier est inscrit dans une compagnie. Quand il « pose son sac », il signe une **réserve** : la compagnie loue son bras. Argot possible : *être en réserve*, *toucher sa solde*, *un remplaçant*, *rendre un contrat*. La guilde, c'est **ta** compagnie : elle se sert d'abord. L'ancrage le plus simple.
2. **Les empreintes** (techno-mystique, façon engrammes de Cyberpunk). Une technologie ou une magie copie l'esprit des combattants. Quand tu dors, ton **empreinte** marche à ta place, avec tes réflexes mais sans ta mémoire. Argot possible : *laisser son écho*, *une copie froide*, *se faire rendre ses souvenirs* (ton retour). Explique le mercenaire figé et un peu moins efficace ; ouvre des quêtes sur l'éthique des copies.
3. **Le serment** (honneur et devoir, façon chapitres de Space Marine). Chaque combattant a juré de servir. Absent, il reste **sous serment** : son ordre envoie son double, son spectre ou son « second » remplir le devoir. Argot possible : *tenir le serment à blanc*, *le serment de la maison* (la guilde passe d'abord), *un frère d'office*. Donne une raison émotionnelle à la priorité de guilde.

### C.8 Le lien avec « une équipe dans un seul client »

C'est le besoin n°3 de l'étude, présent dans les 5 familles de sources : **jouer une équipe sans dépendre des autres ni gérer plusieurs fenêtres**. C'est aussi la cause du multi-compte, poison social n°1 des jeux d'Ankama. Trois couches :

- **Seul la nuit** : 3 mercenaires, une équipe de 4 que je pilote entièrement si je veux. Gratuit, un seul client.
- **Avec un ami** : 2 mercenaires de notre guilde. Nos absents travaillent pour nous, et nous pour eux.
- **À 4 humains** : le meilleur butin, le prestige, aucun mercenaire.

Le multi-compte perd sa raison d'être et le groupe humain reste le plus rentable. L'**effet réel** sur la formation de groupes reste inconnu : il se mesure dès les premiers tests (part des donjons à 2 humains ou plus, « avez-vous eu l'impression de jouer avec des bots ? »).

---

## D. Là où tes préférences baissent les chances, d'après l'étude

Tu m'as demandé de le dire franchement. Quatre points, avec la donnée et la parade.

1. **Faire du PvP un pilier.** *Donnée* : 7 jeux tactiques PvP purs sur 7 ont fermé dans l'échantillon de l'étude (Atlas Reactor, Duelyst, Hero Academy…) ; ceux qui réussissent (Hearthstone, Marvel Snap) ont une licence célèbre et un gros éditeur. *Parade* : le PvP reste **un mode** branché sur un jeu PvE et social, complété par un PvP **asynchrone** (tournoi de mercenaires résolu par simulation) qui survit à une petite population. Le PvP simultané se valide par prototype avant tout.
2. **Des classes classiques.** *Donnée* : Loi 10, le générique tue (« classes indistinctes », « clone de WoW » reproché à Tarisland). *Parade* : garder l'**archétype** pour la lisibilité (ta demande est juste), mais donner à chaque classe **nom, silhouette, argot et mécanique propres à l'univers**. On comprend « c'est le tank » en une seconde, sans jamais penser « c'est le guerrier de WoW ».
3. **12 classes.** *Donnée* : Loi 13 (petite boucle parfaite) et coût d'équilibrage (15 sorts, 40 nœuds, 3 postures par classe). *Parade* : cible 12, mais **8 d'abord**, au moins une par rôle. C'est le double des places d'une équipe, donc ta règle est respectée. Les 4 autres arrivent une par grande mise à jour (Loi 7, régularité).
4. **Les mercenaires.** *Donnée* : le mode héros de Wakfu a vidé les groupes sans ramener de joueurs, et la v1 fixait une alerte si plus de 30 % des testeurs disent « j'ai joué avec des bots ». *Parade* : plafonds du §C.5, bonus par humain, et on ne fait pas des mercenaires l'accroche principale tant que cette mesure n'est pas bonne.

Les autres préférences (combats courts, toute l'équipe dans la même phase) **vont dans le sens de l'étude** : elles répondent directement à la Loi 6 (zéro temps mort) et au besoin n°3 des joueurs.

---

## E. Ordre de preuve (priorités, sans calendrier)

1. **Prototype de la phase d'équipe PvE** à 4 humains contre des monstres télégraphiés, avec 4 classes (Gardien, Lame, Soigneur, Mage). Question : est-ce fluide et agréable à plusieurs ?
2. **Moteur déterministe et IA à consignes**, utilisés tout de suite pour la reprise des déconnectés et pour simuler l'équilibrage.
3. **Prototype PvP simultané à étapes**, en 3 contre 3, d'abord IA contre IA (simulation), puis entre humains. Question : comprend-on pourquoi on gagne ou perd ? Sinon, plan B (phases alternées par moitiés).
4. **Mercenaires** : recrutement, paie par transfert, plafonds, carte de retour. Mesurer le sentiment de « jouer avec des bots ».
5. **Arbre de passifs et variantes**, puis montée à 8 classes.
