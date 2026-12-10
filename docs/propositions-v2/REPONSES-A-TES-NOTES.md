# Réponses à tes notes

> Tes notes sur la v1, point par point. Sources : les [recherches v2](recherche/) et l'[étude](../etude/00-synthese/SECRETS-DU-SUCCES.md). Le choix est dans le [comparatif](00-COMPARATIF-ET-RECOMMANDATION.md), l'ordre des travaux dans le [plan](PLAN-PRIORISE.md).

---

## (a) Le combat en phase d'équipe, et ta question PvP

### Le principe, en PvE

Un tour se joue en trois temps.

1. **Les monstres annoncent.** Au-dessus de chacun, une icône dit ce qu'il fera : quelle case il frappe, qui il vise.
2. **Toute ton équipe joue en même temps.** Chaque joueur bouge et lance ses sorts quand il veut, dans l'ordre qu'il veut. Chaque action se voit tout de suite chez les autres. Environ 15 secondes, puis chacun clique « Prêt ».
3. **Les monstres exécutent** ce qu'ils avaient annoncé, en quelques secondes. Puis ils annoncent le coup suivant.

Personne n'attend son tour. Et c'est juste : les monstres se sont engagés avant toi, tu réponds en connaissant la menace.

### Ta question : tu as bien compris

En PvP, l'adversaire humain n'annonce rien. Si l'équipe A joue tous ses personnages, puis l'équipe B, trois effets s'additionnent :

- **A frappe en premier**, B subit ;
- **A concentre tout sur une cible** : trois coups de 35 tuent un adversaire à 100 points de vie avant qu'il agisse ;
- **la boule de neige** : B répond à deux contre trois, perd encore quelqu'un. Le combat se décide au premier tour.

**Une défense au premier tour ne suffit pas.** Elle protège l'ouverture. Mais à chaque tour, l'équipe active peut encore tuer quelqu'un avant qu'il rejoue. Le vrai problème n'est pas « qui commence », c'est « **on peut mourir sans avoir pu répondre** ».

### La formule retenue : le tour simultané à étapes

1. **Placement caché** au début du match, révélé en même temps.
2. **Planification** : 20 secondes, en même temps pour les deux équipes. Tes alliés voient ton plan en fantôme, l'adversaire ne voit rien.
3. **Résolution** dans un ordre fixe, affiché en permanence :
   - ① **Gardes** : boucliers, provocations, murs, postures ;
   - ② **Mouvements** : tous les déplacements en même temps ;
   - ③ **Frappes** : tous les coups en même temps, chacun visant une **case** ;
   - ④ **Effets** : soins, invocations, terrains, poisons.
4. **Dans une étape, tout est simultané.** Un personnage tué pendant les Frappes frappe quand même. Si ta cible a quitté sa case à l'étape ②, ton coup tombe dans le vide : c'est une erreur de lecture, pas un hasard.
5. **Une règle contre les coups ratés** (venue de P3) : une frappe de mêlée suit sa cible si elle reste à une case de l'attaquant. Sinon, les combats tourneraient à l'esquive permanente et la mêlée perdrait toujours.
6. **Aucun hasard sur les dégâts.** 12 tours au plus, la zone rétrécit dès le tour 8. Un match dure 6 à 10 minutes.

Mêmes sorts et même interface qu'en PvE : chaque sort porte l'icône de son étape, on apprend le PvP en jouant en PvE.

### Un tour, déroulé

**Équipe A** : Gardien, Archère, Soigneuse. **Équipe B** : Lancier (il saute depuis les hauteurs), Mage, Assassin. Tour 3, tout le monde est en vie.

**Planification (20 secondes, en même temps).**
- *B* : le Lancier sautera de la falaise sur la case à côté de la Soigneuse, puis la frappera. Le Mage lancera une colonne de feu sur la case du Gardien. L'Assassin deviendra invisible, puis s'approchera.
- *A* : l'Archère se méfie de la falaise. Elle vise la case où le Lancier atterrirait. Le Gardien se décalera à côté de cette case et y donnera un coup de bouclier. La Soigneuse posera un bouclier sur elle-même.

**Résolution (5 secondes, animée).**
- ① **Gardes** : le bouclier apparaît sur la Soigneuse ; l'Assassin disparaît.
- ② **Mouvements** : le Lancier atterrit, le Gardien se décale, l'Assassin avance. Tout en même temps.
- ③ **Frappes** : le Lancier frappe la Soigneuse, le bouclier absorbe presque tout. La flèche de l'Archère touche le Lancier (−30). Le coup de bouclier aussi (−14, poussé d'une case). La colonne de feu tombe sur l'ancienne case du Gardien, vide.
- ④ **Effets** : le feu reste au sol deux tours et coupe un passage.

**Lecture.** A gagne ce tour parce qu'elle a **deviné** le saut, pas parce qu'elle a joué en premier. Si le Lancier n'avait pas sauté, la flèche tombait dans le vide. Personne n'a attendu : 20 secondes de réflexion pour tous, 5 secondes d'animation.

**Ce qui reste à prouver.** Un seul précédent solide : Atlas Reactor (84 % d'avis positifs). Prototype IA contre IA, puis entre humains ; critère : les joueurs savent dire pourquoi ils ont gagné ou perdu. **Plan B** : chaque équipe joue la moitié de ses points d'action, puis l'autre, puis le reste.

---

## (b) Anthropic, Max, changer de fournisseur, les 55 k€

Source : [recherche 02](recherche/02-droits-ia-usage-commercial.md), chaque affirmation recontrôlée sur les textes officiels. Ce n'est pas un avis juridique.

### Réponse courte

- **Max et Ultra ont tous les deux la clause « non commerciale ».** Ce sont des offres grand public (Consumer Terms). Dans la version qui s'applique en Europe et en Suisse, un paragraphe interdit l'usage « commercial ». La version américaine ne l'a pas, mais tu résides en France.
- **Team, Enterprise et la clé API ne l'ont pas.** Elles relèvent des conditions commerciales (Commercial Terms).
- **Pas besoin de 55 k€.** Team, avec un siège premium et un siège standard, coûte **120 $ par mois payé à l'année, ou 150 $ au mois**, hors taxes (ajoute 20 % de TVA). Tu paies 100 $ aujourd'hui pour Max.

### Ce que je te conseille, concrètement

1. **Passe sur Claude Team avant d'écrire le premier code destiné au jeu vendu**, POC compris s'il doit finir dans le jeu. Le passage se fait sur place depuis Max : l'abonnement est remboursé au prorata, tes conversations suivent.
2. **Team a trois conditions** (aide d'Anthropic) :
   - une **adresse e-mail professionnelle** sur un domaine à toi (pas Gmail) : le futur domaine du jeu suffit ;
   - **au moins deux membres réels**, avec des sièges nominatifs : une vraie deuxième personne qui utilise le sien (un testeur, un proche qui t'aide). Un second compte pour toi-même est interdit ;
   - Team est « pas prévu pour un usage individuel ».
3. **Sans deuxième personne** : demande aux ventes d'Anthropic si un solo est accepté. Sinon, **le repli bon marché est OpenAI**. Ses conditions européennes pour ChatGPT prévoient l'usage commercial dans une annexe, et Codex est inclus dans les plans Plus et Pro. Le MCP fal n'est pas lié à Anthropic : il te suit.
4. **La clé API dans Claude Code** reste possible, mais à ton rythme elle coûterait **1 000 à 8 000 $ par mois** (calculé sur tes propres journaux). C'est l'option chère, pas la bonne pour coder.

### Pourquoi c'est sérieux, sans être un drame

- Anthropic ne revendique nulle part tes sorties. La v1 exagérait la « chaîne de droits fragile ».
- **Le vrai risque est contractuel** : en cas de violation importante, Anthropic peut suspendre ton compte sans préavis, en pleine production. Et un éditeur ou un investisseur demandera un jour sous quelles conditions le code a été produit.
- Bonus de Team : pas d'entraînement sur tes contenus, garanti par contrat (sur Max, c'est un réglage).

### Ce qui est vrai quelle que soit l'offre

- **Les PNJ qui parlent en direct aux joueurs** passent par une clé API payée à l'usage, jamais par un abonnement, et doivent se présenter comme IA. Les 100 $ de crédits API mensuels de Max suffisent pour prototyper.
- **fal** : le badge « Commercial use » ne suffit pas, vérifie la licence d'origine (F5-TTS et VibeVoice portent le badge alors que leur licence l'interdit). FLUX [dev] : permis via fal, pas sur ta machine.
- **Musique** : Suno en plan payant, ou les modèles commerciaux de fal. **pixelcore** : licence MIT, utilisable.
- Un fichier `PROVENANCE.md` note le modèle, la date et la licence de chaque asset du jeu.

---

## (c) Le HD-2D par le code : le verdict

Source : [recherche 01](recherche/01-hd2d-par-le-code.md) et le [prototype](hd2d-poc/README.md).

![Le prototype : un diorama HD-2D entièrement dessiné par le code, avec grille tactique, 4 héros, 3 monstres, feu de camp et maisons](hd2d-poc/captures/meilleure.png)

*Capture du prototype, itération 7 sur 8. Terrain, eau, arbres, maisons, personnages, lumière, grille et interface : tout est produit par du code, sans aucune image dessinée ni générée.*

**Verdict : faisable dans un navigateur, et le prototype le montre.** Un agent l'a construit en huit tours, avec la méthode de pixelcore : capturer, regarder, corriger.

**Ce qu'on y voit.**
- Un terrain à hauteurs découpé en morceaux (des chunks) calculés à partir d'une graine : le serveur et le client calculent le même terrain sans rien échanger de lourd.
- Une rivière, un village, des arbres, une grille tactique posée sur les cases du terrain. **Le monde est déjà le plateau de combat** : un combat peut s'ouvrir sur place, sans chargement.
- Des héros et des monstres en pixel art dessinés par le code, qui réagissent à la lumière de la scène.

**Mesures.** 2,7 millisecondes par image sur un Mac M4 Pro : marge énorme. **Pas encore mesuré sur un portable à carte graphique intégrée**, la machine d'une partie de ta cible ; l'estimation (25 à 55 ms) dit qu'il faudra un mode « bas » qui reste beau. C'est le premier test à faire.

**Ce qui n'est pas prouvé.**
- **L'animation à grande échelle**, le plus gros chantier : une seule animation d'attente aujourd'hui, contre 6 à 10 animations en 4 à 8 directions par classe.
- Une ambiance de nuit, d'intérieur ou de donjon.
- Le niveau artistique des personnages : aujourd'hui petits et un peu raides, un « look programmeur ».

**Le pipeline recommandé : le code impose la forme, l'IA fournit la matière.** Trois essais avec fal :
- du pixel art généré directement par IA : look générique, grille irrégulière, il s'effondre une fois réduit à la taille du jeu ;
- le même, guidé par un sprite du code : le modèle recopie sans rien ajouter ;
- **un modèle 3D généré par IA, puis rendu en pixels par le code** : 8 directions cohérentes à partir d'un seul modèle, la palette du jeu, peu de look IA. C'est le plus prometteur pour les animations nombreuses. Il faut surveiller les détails inventés.

Tout asset, quelle que soit son origine, passe par les mêmes filtres de code (palette, contour, lumière, contrôle automatique).

**Les risques, franchement.**
- **L'étiquette « clone d'Octopath »** : le HD-2D est le style de Square Enix (le nom serait une marque, à vérifier). On dira « pixel art éclairé » ; la signature viendra de l'univers, de la palette, de la lumière.
- **Le flou et le vignettage**, reprochés par des joueurs : réglages sobres par défaut et un mode « net ».
- **L'écart entre les images IA des dossiers et le rendu du code.** Les images IA sont des repères d'ambiance. Le jeu vise ce que produit le code, qui tient déjà la lumière et le décor, pas encore les personnages.

---

## (d) Tes préférences et les chances de succès

Source : [recherche 03](recherche/03-preferences-vs-etude.md). **En bref : tes goûts de design aident le jeu. Tes choix d'infrastructure sont pensés pour un gros MMO, pas pour un lancement à quelques centaines de joueurs.**

### Ce qui augmente les chances

| Préférence | Pourquoi |
|---|---|
| **Combats courts, toute l'équipe dans la même phase** | La plus alignée avec l'étude : le temps mort en groupe pousse au multi-compte. Réserve : personne ne réclame ce système, il faut un prototype |
| **Lore visible dans le lingo** | La meilleure forme de lore pour un MMO : court, dans le jeu. Les pavés sont sautés, les mots restent |
| **Plan par priorités, sans dates** | « Aucune date au-delà de l'étape en cours » ressort dans les cinq familles de sources. Garde-fou : un critère chiffré par étape |
| **2 à 3 fois plus de sorts que d'emplacements** | Moins de sorts en combat rend le jeu plus tactique ; le « mur de 50 sorts » fait fuir |
| **IA comme moteur de production** | Sans elle, pas de jeu. Les joueurs punissent ce qui se voit et ce qui se cache, pas l'outil |
| **Art par le code, monde sans chargement** | Identité propre contre le générique ; 64 % de votants pour un monde sans transitions |

### Ce qui les baisse, et la parade

| Préférence | La donnée | La parade |
|---|---|---|
| **Un serveur par continent dès le départ** | La fragmentation tue : Dofus est passé de 52 à 12 serveurs. Ta cible est à environ 65 % en France et 30 % en Amérique latine. Il faut un jeu vivant à 20-50 connectés | Un seul monde Europe, layers en soupape. Un 2e continent quand il tient seul au pic. En tour par tour, la distance se sent peu |
| **Gratuit sans filtre sur l'échange** | Les bots sont la crise n°1 dans les cinq familles de sources. Un compte gratuit ne coûte rien à bannir | Gratuit pour jouer, compte établi pour échanger (modèle Old School RuneScape). Règle fixée avant la première ouverture publique : changer le modèle après coup a tué Wakfu |
| **Un grand monde ouvert** | Un monde trop grand pour sa population paraît mort (Wakfu a rétréci ses nations) | Continu mais compact, agrandi par paliers |
| **IA visible** | Ta cible est la plus hostile : 85 % des joueurs « core » sous la neutralité. Au Next Fest d'octobre 2026, 35 % des démos déclarent de l'IA, 8 % seulement du top 25 | Ton critère « pas de look IA » devient un test à l'aveugle avant chaque publication. Transparence dite sans s'excuser. Jamais « 100 % IA » ni « vibe coded » |
| **Lore fait de texte** | Le texte généré est le contenu IA le plus méprisé | Bible de langue d'abord, générer beaucoup et garder le meilleur dixième, textes très courts. Ton rôle : choisir, pas écrire |
| **Références sombres** | La génération Dofus a grandi avec un univers coloré et drôle | « Monde dur, gens chaleureux, humour qui respire », la formule commune à tes jeux |
| **Mercenaires** | Le mode héros de Wakfu a vidé les groupes ; un revenu passif pousse au multi-compte | Payés par celui qui embauche, plafonnés, plus faibles qu'un humain, butin meilleur à plusieurs |

**Risques faibles.** Le PvP comme pilier (7 jeux tactiques purement PvP sur 7 ont fermé) : on en fait un mode. Les classes classiques (le générique tue) : archétype lisible, nom et mécanique propres, 8 d'abord. Huit inspirations (l'identité floue a tué Waven) : une dominante par univers.

**Neutre : pas de saisons.** Elles amplifient un jeu qui retient déjà, elles n'en créent pas. On garde l'effet « départ ensemble » avec des cohortes dans le même monde.

---

## (e) Ce qui a changé depuis la v1

| Sujet | v1 | v2 |
|---|---|---|
| **IA** | Une colonne « L'IA ne fait jamais » | Zéro restriction sur l'outil. Le critère est le résultat : qualité, pas de look IA, mesuré à l'aveugle. Transparence assumée |
| **Direction artistique** | Monde de papier tracé par le code, proche du papercraft | Pixel art éclairé par le code, cible HD-2D, avec un prototype qui tourne |
| **Classes** | Mécaniques trop complexes | 12 archétypes classiques affichés, une mécanique chacun, 6 sorts parmi 15, arbre d'environ 40 passifs, 8 classes d'abord |
| **Combat** | Phase d'équipe de LENDEMORT | Gardée en PvE ; PvP simultané à étapes pour répondre à ta question |
| **Mercenaires** | Les Ombres de LENDEMORT | Publics et de guilde, ancrés dans chaque univers (le quart, le pli, l'écho), sans création de monnaie |
| **Monde** | Pas de règle « sans chargement » | Ouvert sans chargement, combat posé sur le terrain, chargement pour la téléportation et les donjons |
| **Serveurs** | Un serveur permanent | Un monde Europe et des layers en soupape ; le serveur par continent comme état cible (désaccord dit) |
| **Saisons** | Saisons trimestrielles, prestige rapatrié | Aucune. Des cohortes de départ |
| **Calendrier** | Plan de six semaines, portes datées | Plus aucune date : un ordre de preuves avec un critère par étape |
| **Monétisation** | Prix, calendrier des cosmétiques, projections | Jamais de pay-to-win, étude après le POC, penchant pour le gratuit |
| **Contrat Anthropic** | Porte bloquante, API à ~55 k€ | Team avec une vraie deuxième personne, sinon OpenAI |
| **Univers** | Cadavre de dieu, satire bureaucratique, papier | Trois territoires neufs, lore visible dans la langue |
