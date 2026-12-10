# Game design du tour par tour et du tactique : ce que disent les createurs YouTube et leurs commentaires

> **Perimetre** : essais video de game design sur le combat au tour par tour et tactique (Into the Breach, XCOM 2, Fire Emblem, Unicorn Overlord, Expedition 33, BG3, Persona/SMT, Wakfu), hasard vs information, rythme, lisibilite, profondeur. Voix des createurs **et** des joueurs (top commentaires tries par likes).
> **Date du releve** : 2026-12-03. Vues et likes releves a cette date.
> **Requetes YouTube (yt-dlp ytsearch)** : "why turn based combat is back" ; "turn based combat design analysis" ; "Into the Breach game design analysis" ; "XCOM hit chance design randomness" ; "Expedition 33 combat design analysis" ; "Baldur's Gate 3 combat design essay" ; "game design tactique tour par tour analyse" ; "combat Dofus analyse game design" ; "Wakfu combat tactique analyse" ; "Fire Emblem game design analysis" ; "Unicorn Overlord combat design" ; "tactics games randomness vs information design" ; "XCOM 2 game design analysis" ; "Game Maker's Toolkit tactics" ; "Dofus systeme de combat pourquoi" ; "Wakfu pourquoi le combat est genial" ; "Baldur's Gate 3 turn based combat why it works" ; "Expedition 33 turn based combat parry design" ; "tactical RPG design 2026" ; "jeux tour par tour retour 2025".
> **Methode** : 14 videos retenues (sur ~200 resultats) ; transcripts complets lus (14/14) ; top 80 commentaires releves pour 11 videos. Les citations directes font moins de 15 mots ; le reste est paraphrase. Horodatages `&t=XXs` = moments cles.
> **Limites** : pour 4 videos, le script de recuperation n'a obtenu qu'une piste doublee/traduite automatiquement (bengali, allemand, arabe, anglais traduit du francais) : le sens est fiable, pas la formulation exacte. Il n'existe quasiment **aucun essai video de game design sur le combat Dofus/Wakfu** : la recherche ne remonte que des guides, tier lists et videos d'actualite ; seul un createur Wakfu sur la refonte de la vue tactique a ete retenu. C'est en soi un signal (voir Divergences).

---

## TL;DR

1. **Le probleme n°1 du tour par tour n'est pas le tour, c'est le temps mort.** Design Doc (1 M de vues) : distinguer ce qui *dure* longtemps de ce qui *parait* long. Tout ce qui n'est pas une decision (animations, textes, transitions, tours d'IA) doit etre compresse, parallelise ou rendu interactif. C'est aussi le premier reproche des non-fans releve par imAnnaMolly sur plus de 10 000 commentaires TikTok/Instagram.
2. **Le hasard "de sortie" (je decide, puis un de decide) est la premiere source de rage** ; le hasard "d'entree" (le de tombe, puis je decide) nourrit la strategie. GMTK (3,6 M de vues) ; le commentaire le plus partage du corpus sur ce sujet resume : les joueurs se souviennent du 99 % rate, pas des 100 tirs reussis (3 300 likes).
3. **Into the Breach est la reference absolue des createurs** : information parfaite, attaques ennemies telegraphiees, "mitiger vaut autant que tuer". Ses createurs (noclip) disent avoir mis 2,5 ans a trouver le combat et des annees a le *rendre lisible*. Le seul hasard de sortie conserve ne joue qu'en faveur du joueur.
4. **La profondeur tient au renouvellement des problemes, pas au nombre de regles** : XCOM 2 (597 k vues) introduit un ennemi qui contre la strategie dominante des qu'elle s'installe ; sur 47 missions, seulement 8 sans nouveaute. Les joueurs, eux, retiennent surtout l'injustice percue (le "99 %", le crit a travers un couvert).
5. **Un bon terrain = clarte + equite + recompense du risque.** ActualLizard (Fire Emblem) : un joueur doit pouvoir lire les enjeux d'une carte d'un coup d'oeil ; un echec doit venir de ses choix. Les limites de tours arbitraires sont rejetees, les recompenses optionnelles a duree limitee sont preferees.
6. **Le "turn-based is back" est un faux debat** cote createurs (Second Wind, TagTheLegend) : le genre n'est jamais mort, il etait absent du AAA occidental. Expedition 33 et BG3 servent de **porte d'entree** pour ceux qui n'aiment pas le tour par tour. Consensus commentaires : E33 seduit surtout les non-fans (503 likes).
7. **E33 rend le tour adverse jouable** (esquive/parade) : acclame, mais une minorite de puristes estime que la maitrise de la parade *trivialise* la tactique, et en 2026 le rejet des QTE dans le tour par tour devient le theme dominant sous la video la plus recente du corpus. Pour un MMO en ligne, c'est un avertissement : reflexe ≠ tactique, et la latence tue les fenetres serrees.
8. **Le grind est un desequilibre de recompense, pas un probleme de nombre de combats.** Solutions plebiscitees par les commentaires : complexite inversement proportionnelle a la frequence des combats (3 700 likes), victoire instantanee sur les monstres trop faibles (Earthbound/P5R, ~1 000 likes chacun), petites recompenses frequentes, grind optionnel separe.
9. **La musique est citee comme partie integrante du tour par tour** : le commentaire le plus like du corpus (7 600) dit que la BO compte plus que dans tout autre genre, parce qu'on reflechit en l'ecoutant. Meme constat sous FTL/ITB (868 likes).
10. **Cote Wakfu/Dofus, la demande joueurs est ergonomique** : vue tactique lisible (damier, obstacles bas), marqueurs d'equipe, resistances visibles d'une touche, couleurs personnalisables. Personne ne remet en cause le coeur PA/PM ; on reclame de la *lisibilite*.

---

## Corpus

| # | Video | Chaine | Vues | Date | Transcript | Commentaires |
|---|---|---|---|---|---|---|
| 1 | [How Do You Improve Turn Based Combat?](https://www.youtube.com/watch?v=ktogjiX3eI4) | Design Doc | 1 005 171 | 2022-03-25 | oui (EN) | oui (80) |
| 2 | [The Two Types of Random in Game Design](https://www.youtube.com/watch?v=dwI5b-wRLic) | Game Maker's Toolkit | 3 636 545 | 2020-01-14 | oui (EN) | oui (80) |
| 3 | [Three Other Approaches to Turn Timers (GMTK Extra)](https://www.youtube.com/watch?v=QAVf7rb0IwM) | Game Maker's Toolkit | 448 824 | 2017-10-12 | oui (EN) | non |
| 4 | [Difficulty By Design - X-COM 2's Endless Arms Race](https://www.youtube.com/watch?v=y2mSk88hGRI) | Adam Millard - The Architect of Games | 596 943 | 2017-09-10 | oui (EN) | oui (80) |
| 5 | [The Design of FTL & Into The Breach](https://www.youtube.com/watch?v=BT-qkoaeGrw) | /noclip | 275 106 | 2019-05-06 | oui (EN) | oui (80) |
| 6 | [Good Game Design - Tactics Games](https://www.youtube.com/watch?v=3wqWC7nuhCE) | Snoman Gaming | 300 327 | 2019-03-09 | oui (EN) | oui (80) |
| 7 | [What Makes a Good Fire Emblem Map?](https://www.youtube.com/watch?v=9V0ifDWZoJQ) | ActualLizard | 38 452 | 2023-01-01 | oui (piste doublee DE) | non |
| 8 | [Analyzing 4 Types of Critical Hits (And How I Design My Tactics RPG)](https://www.youtube.com/watch?v=udivIoVleYo) | Alan / JungoGymStudios | 69 859 | 2024-10-24 | oui (piste doublee BN) | oui (80) |
| 9 | [The Right and Wrong Way To Make Turn Based Combat](https://www.youtube.com/watch?v=pLlTIT4UOS8) | MangaKamen | 103 917 | 2023-11-21 | oui (EN) | oui (80) |
| 10 | [Turn-Based Combat Didn't Need Saving by Clair Obscur: Expedition 33](https://www.youtube.com/watch?v=R4Tc7JYZkSU) | Second Wind | 57 172 | 2025-05-15 | oui (EN) | oui (80) |
| 11 | [The love (and hate) for turn based games](https://www.youtube.com/watch?v=dLrDnveeDaU) | imAnnaMolly | 115 369 | 2025-05-21 | oui (EN) | oui (80) |
| 12 | [Turn Based Combat Is Entering Another Golden Era](https://www.youtube.com/watch?v=ExsI10KW-o4) | TagTheLegend | 9 803 | 2026-03-16 | oui (EN) | oui (~40) |
| 13 | [Unicorn Overlord is PHENOMENAL](https://www.youtube.com/watch?v=5erRqGG7gfE) | Resonant Arc | 69 896 | 2024-03-04 | oui (piste doublee AR) | non |
| 14 | [DEVBLOG - Tactical View Overhaul (Wakfu)](https://www.youtube.com/watch?v=H0XcJ-l0kCk) | RAIZEN. | 1 278 | 2022-08-25 | oui (FR traduit EN) | oui (4 seulement) |

Videos ecartees apres examen des titres : guides (Fextralife BG3, 1,4 M), tops/listes ("15 Best Tactical RPGs"), trailers, gameplays. Candidats pertinents non traites faute de temps (a voir) : *Expedition 33 Combat Masterclass* (Arktix, 950 k), *Why Clair Obscur's Combat System is Actually Broken* (Design Frame, 17 k), *The Tactical Design of Into the Breach* (questmarker, 31 k), *Understanding modern turn based tactical design* (Jan Rawski, conference, 19 k), *Real Time vs. Turn Based Combat* (Timothy Cain, 38 k), *The 4 Types of Turn Based Combat* (Sonata, 53 k).

---

## Analyse par video

### 1. Design Doc - How Do You Improve Turn Based Combat? (1 M vues, 2022)
**These** : les reproches classiques (lent, grind, abstrait) visent des choix par defaut corrigeables, pas le coeur du tour par tour.
- **Temps mort** : la plainte n°1 est d'attendre (intro, tour ennemi, animations, textes redondants). Pokemon Gen 4 en contre-exemple : un KO en un coup prend encore ~30 s. Distinction cle entre *durer* et *paraitre long*. ([03:04](https://www.youtube.com/watch?v=ktogjiX3eI4&t=184s))
- **Paralleliser et rendre actif** : l'ATB etale l'attente ; les "action commands" (Super Mario RPG, 1996) rendent l'animation interessante, mais "comme le sel" : un peu suffit. Les commandes *defensives* courtes et lisibles (Mario & Luigi) sont meilleures que les mini-jeux offensifs longs. ([05:05](https://www.youtube.com/watch?v=ktogjiX3eI4&t=305s))
- **Menus** : on y passe des milliers d'actions ; Persona 5 mappe une commande par bouton, l'animation decore sans ralentir. ([06:05](https://www.youtube.com/watch?v=ktogjiX3eI4&t=400s))
- **Economie des tours** : buffs de vitesse, tours bonus sur faiblesse (SMT Press Turn), emprunter/stocker des tours (Bravely Default), timeline manipulable avec interruption de l'incantation (Child of Light/Grandia). ([07:06](https://www.youtube.com/watch?v=ktogjiX3eI4&t=430s), [09:07](https://www.youtube.com/watch?v=ktogjiX3eI4&t=550s))
- **Le grind = desequilibre de recompense** : combats sans enjeu, repetitifs, trop d'ecart entre deux deblocages. Remedes : petites recompenses frequentes (points de job de FF5), "chasse au tresor" (bestiaire, recrutement SMT), recompenses narratives (supports Fire Emblem), scaling (FF8) ou plafonds (Chrono Cross), et surtout **grind optionnel isole** (Item World de Disgaea). ([11:07](https://www.youtube.com/watch?v=ktogjiX3eI4&t=670s), [16:11](https://www.youtube.com/watch?v=ktogjiX3eI4&t=975s))

### 2. GMTK - The Two Types of Random in Game Design (3,6 M vues, 2020)
**These** : il faut distinguer hasard d'entree (input) et hasard de sortie (output).
- **Trop d'information tue aussi le jeu** : sur un tour d'Into the Breach on peut rester 10-20 min a calculer ; les plans parfaits rendent le jeu plat. Le drame vient de l'imprevu. ([04:08](https://www.youtube.com/watch?v=dwI5b-wRLic&t=248s))
- **Horizon d'information** (Keith Burgun) : on le limite par la complexite combinatoire, l'incertitude d'execution, l'information cachee ou le hasard. ([05:08](https://www.youtube.com/watch?v=dwI5b-wRLic&t=308s))
- **Input vs output** : la rancoeur vient surtout du hasard de sortie (tir XCOM, loot box). Subset est passe de FTL (output) a Into the Breach (quasi uniquement input). Slay the Spire a deplace le tirage des intentions ennemies *avant* le tour du joueur et le jeu est devenu plus amusant. ([06:08](https://www.youtube.com/watch?v=dwI5b-wRLic&t=368s), [08:09](https://www.youtube.com/watch?v=dwI5b-wRLic&t=489s))
- **Dompter l'input** : tirage par sacs (Tetris, Pandemic), loot oriente vers la classe (Diablo 3), bonus de depart conditionnel (Slay the Spire). **Flux d'information "en pics"** : de gros apports a intervalles reguliers, un flux lent entre deux. ([10:13](https://www.youtube.com/watch?v=dwI5b-wRLic&t=613s), [12:13](https://www.youtube.com/watch?v=dwI5b-wRLic&t=733s))
- **Rendre l'output supportable** : resultats non binaires (balistique balle par balle de Phoenix Point), afficher les chances, accepter que les joueurs lisent mal les probabilites (Fire Emblem "ment" en faveur du joueur), passer par des des/cartes physiques. ([14:14](https://www.youtube.com/watch?v=dwI5b-wRLic&t=854s), [15:15](https://www.youtube.com/watch?v=dwI5b-wRLic&t=915s))
- **Le seul output d'ITB joue pour le joueur** (batiment qui esquive parfois). Justin Ma : personne ne se plaint d'un bon resultat inattendu. ([17:17](https://www.youtube.com/watch?v=dwI5b-wRLic&t=1037s))

### 3. GMTK Extra - Three Other Approaches to Turn Timers (449 k vues, 2017)
**Contexte** : les timers de mission d'XCOM 2 ont ete tres controverses (Firaxis voulait casser le jeu trop prudent).
- **Invisible Inc** : une "alarme" qui monte d'un cran par tour et ajoute des menaces au lieu d'un echec ; rebaptisee "niveau de securite", fiction et UI claires, desactivable. ([01:00](https://www.youtube.com/watch?v=QAVf7rb0IwM&t=60s))
- **Mario + Rabbids** : on recompense la rapidite (note, pieces) au lieu de punir la lenteur ; et surtout des outils de mouvement amusants qui donnent *envie* d'aller vite. ([03:02](https://www.youtube.com/watch?v=QAVf7rb0IwM&t=182s))
- **XCOM Enemy Within** : canisters de Meld a recuperer avant autodestruction ; aller vite est optionnel, rater = opportunite perdue, pas mission echouee. ([04:02](https://www.youtube.com/watch?v=QAVf7rb0IwM&t=242s))

### 4. The Architect of Games - X-COM 2's Endless Arms Race (597 k vues, 2017)
- Le jeu enseigne d'abord une regle simple (couvert, flanc, tuer), puis introduit des ennemis qui la contrent (Viper qui extrait du couvert, Purifier qui explose au contact) : on passe d'*une* strategie optimale a *plusieurs* tactiques viables. ([01:03](https://www.youtube.com/watch?v=y2mSk88hGRI&t=63s), [02:03](https://www.youtube.com/watch?v=y2mSk88hGRI&t=123s))
- **Design orthogonal** (Harvey Smith) : chaque ennemi a une propriete unique. Fire Emblem et Valkyria Chronicles ont trop peu d'archetypes : une fois maitrises, on ne fait que reduire la marge d'erreur. ([04:04](https://www.youtube.com/watch?v=y2mSk88hGRI&t=244s))
- **Calendrier cache** : nouveaux ennemis et upgrades ennemis cales sur le rythme d'equipement du joueur, missions tous les 5-7 jours de jeu ; sur 47 missions jouees, 8 seulement sans changement notable. ([06:04](https://www.youtube.com/watch?v=y2mSk88hGRI&t=364s), [08:06](https://www.youtube.com/watch?v=y2mSk88hGRI&t=486s))
- **Horloges de mort psychologiques** (projet Avatar) : faciles a gerer, mais leur seule presence change la facon de jouer. ([09:06](https://www.youtube.com/watch?v=y2mSk88hGRI&t=546s))
- Lecon : ne pas "griller" toutes ses mecaniques a mi-parcours ; continuer a etendre le systeme jusqu'au bout. ([12:08](https://www.youtube.com/watch?v=y2mSk88hGRI&t=728s))

### 5. /noclip - The Design of FTL & Into The Breach (275 k vues, 2019)
Interview des deux createurs de Subset Games (Justin Ma, Matthew Davis).
- Concept d'origine : se mettre en danger pour proteger des batiments. Les **attaques telegraphiees** ont fait des batiments immobiles la cible logique, puis de la manipulation des ennemis (pousser) le coeur du jeu ; tuer ne devient plus le seul plaisir, d'ou des combats courts sur minuterie et l'idee que **mitiger vaut autant que tuer**. ([04:01](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=241s), [05:01](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=301s))
- Le combat n'a ete stabilise qu'apres ~2,5 ans ; le reste du temps a servi a **transmettre l'information** et a faire "desapprendre" les reflexes XCOM. ([06:01](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=361s), [07:02](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=422s))
- Les "aha" (pousser sa propre unite, la fumee vue autrement) sont le moteur ; chaque escouade est concue comme un tutoriel qui **force** un style different. ([08:04](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=484s), [09:06](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=546s))
- Le game design est le pilier qui contraint tout le reste (ecriture, pilotes refaits) ; la musique est le domaine ou ils delèguent le plus librement. ([12:07](https://www.youtube.com/watch?v=BT-qkoaeGrw&t=727s))

### 6. Snoman Gaming - Good Game Design: Tactics Games (300 k vues, 2019)
Regard d'un nouveau venu dans le genre.
- Diversite : PV = puissance (Advance Wars), couvert et % (XCOM), permadeath (Fire Emblem), orientation (FFT). Irritant XCOM : un ennemi a 1 PV frappe a pleine puissance. ([01:09](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=69s))
- Compenser le hasard par plus d'options de mouvement (Mario + Rabbids), ou par des retours en arriere (Invisible Inc) ; ITB : un seul reset, mais consequences parfaitement claires. ([02:10](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=130s), [04:12](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=252s))
- **Rythme et accessibilite** : couper les animations, accelerer l'ennemi (Wargroove), curseurs de difficulte au lieu d'un choix facile/normal/difficile avant de jouer, difficulte qui monte au lieu d'un echec. ([05:13](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=313s))
- Ce qui compte : les **interactions** entre classes, terrains, ennemis ; le meilleur coup n'est pas l'evident. Equilibrage par cooldown, usage unique, ou en confiant les capacites decisives a des unites a proteger. ([07:14](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=434s), [08:14](https://www.youtube.com/watch?v=3wqWC7nuhCE&t=494s))

### 7. ActualLizard - What Makes a Good Fire Emblem Map? (38 k vues, 2023)
Trois criteres : **clarte/equite**, **recompense du risque**, **synergie narrative**.
- Bonne clarte : on voit les objectifs secondaires et leur urgence avant le premier coup ; un evenement en cours de chapitre est juste s'il laisse le temps de reagir (recrutement visible 7 tours). ([01:00](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=60s), [02:00](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=120s))
- Contre-exemple FE7 ch. 28 : brouillard, priorites trompeuses, mort possible sur un crit a 1 % ou avant de pouvoir agir : le joueur ne peut meme pas apprendre de son echec. ([03:00](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=180s))
- Contre le "turtling" : les limites de tours sont souvent arbitraires ; preferer des **recompenses optionnelles a duree limitee** (villages, coffres, recrues), des renforts qui poussent a avancer (Thracia 776). ([06:00](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=360s), [07:00](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=420s))
- La carte doit raconter l'histoire (evasion de prison de Thracia : eviter le combat, recuperer son equipement, fuir) ; dissonance de Conquest (une armee "qui ne tue pas"). ([11:01](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=661s), [13:01](https://www.youtube.com/watch?v=9V0ifDWZoJQ&t=781s))

### 8. Alan (JungoGymStudios) - 4 types de coups critiques (70 k vues, 2024)
Dev indie d'un tactical RPG.
- **Matrice des critiques** : axe fiabilite <-> hasard, axe faible <-> fort impact, plus le degre de controle du joueur. ([02:00](https://www.youtube.com/watch?v=udivIoVleYo&t=120s))
- Fort impact fiable = recompense de la competence (parade Dark Souls ; Wargroove : l'archer immobile ou le piquier adjacent a un autre piquier critique *toujours*). ([04:00](https://www.youtube.com/watch?v=udivIoVleYo&t=270s))
- Fort impact aleatoire = tension et retournements, mais "crits malchanceux" detestes (Pokemon, Fire Emblem avec permadeath). ([06:00](https://www.youtube.com/watch?v=udivIoVleYo&t=360s))
- Faible impact fiable = flow (Paper Mario, Sekiro). Faible impact aleatoire qui monte en puissance via le build = power fantasy (Path of Exile), en particulier les **effets on-crit** par element. ([08:00](https://www.youtube.com/watch?v=udivIoVleYo&t=480s), [10:00](https://www.youtube.com/watch?v=udivIoVleYo&t=600s))
- Son choix : crits a effets lies a l'arme/element (saignement, etourdissement, brulure qui se propage, eau = ralentissement + vulnerabilite a la foudre), modifiables par talents. ([11:00](https://www.youtube.com/watch?v=udivIoVleYo&t=700s))

### 9. MangaKamen - The Right and Wrong Way To Make Turn Based Combat (104 k vues, 2023)
- Pokemon : le systeme est riche, c'est son **usage** qui est pauvre (champions sans strategie, mecaniques abandonnees d'une generation a l'autre). ([05:01](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=301s))
- Grind : victoire instantanee sur les faibles (Earthbound, P5 Royal avec XP partielle et surbrillance), XP par quete/exploration/dialogue (BG3), boss uniquement. ([11:04](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=664s), [13:05](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=785s))
- **Le terrain est sous-exploite** dans le JRPG ; BG3 le rend central (pousser dans le vide, objets, surfaces, attaques d'opportunite). ([15:06](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=906s))
- Ordre des tours manipulable et visible (Mana Khemia : cartes de tour, attaques programmees dans le futur). ([24:09](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=1449s))
- Un systeme de combat ne suffit pas : histoire, musique, social (Persona) portent les combats. ([25:10](https://www.youtube.com/watch?v=pLlTIT4UOS8&t=1510s))

### 10. Second Wind - Turn-Based Combat Didn't Need Saving by E33 (57 k vues, 2025)
- E33 : combat excellent (gestion de l'ordre des tours facon FFX + timing de parade/esquive), mais **critiques de lisibilite** : trop d'effets visuels genent les parades, tresors difficiles a reperer, pas de minimap, pas de redemarrage rapide d'un combat. ([01:04](https://www.youtube.com/watch?v=R4Tc7JYZkSU&t=64s))
- These : le tour par tour prospere depuis 10 ans (Persona, SMT, Like a Dragon, Octopath, Fire Emblem, Sea of Stars...) ; le recit "E33 sauve le genre" vise en fait les Final Fantasy principaux et l'absence de tour par tour AAA a l'esthetique occidentale. ([02:04](https://www.youtube.com/watch?v=R4Tc7JYZkSU&t=124s), [07:08](https://www.youtube.com/watch?v=R4Tc7JYZkSU&t=428s))

### 11. imAnnaMolly - The love (and hate) for turn based games (115 k vues, 2025)
Createrice qui a sonde plus de 5 000 commentaires TikTok et 5 000 Instagram.
- E33 a gagne en **fusionnant** un genre aime de longue date avec des elements d'action-RPG et une esthetique occidentale. Repartition des possesseurs Steam citee (Game Discovery Co.) : 29 % Chine, 18,5 % USA, 8 % France. ([01:00](https://www.youtube.com/watch?v=dLrDnveeDaU&t=60s), [04:02](https://www.youtube.com/watch?v=dLrDnveeDaU&t=270s))
- Motifs de rejet lus dans les commentaires : lenteur, rupture d'immersion (personnages immobiles qui attendent), envie d'adrenaline et de reflexes, rencontres aleatoires, repetitivite, "trop de reflexion". Pokemon est l'exception systematique. ([16:08](https://www.youtube.com/watch?v=dLrDnveeDaU&t=968s), [18:08](https://www.youtube.com/watch?v=dLrDnveeDaU&t=1088s))
- Motifs d'adhesion : jouer sans avoir les reflexes, sentiment de jouer aux echecs ; les jeux modernes passent mieux que les anciens. ([19:09](https://www.youtube.com/watch?v=dLrDnveeDaU&t=1149s), [24:12](https://www.youtube.com/watch?v=dLrDnveeDaU&t=1452s))

### 12. TagTheLegend - Turn Based Combat Is Entering Another Golden Era (9,8 k vues, mars 2026)
- L'industrie a abandonne le tour par tour parce qu'il "passe mal" en 30 s de trailer, pas parce que les joueurs ne l'aimaient plus. ([00:00](https://www.youtube.com/watch?v=ExsI10KW-o4&t=0s), [01:01](https://www.youtube.com/watch?v=ExsI10KW-o4&t=61s))
- Corrections modernes : animations et menus vifs (Persona 5), planification sur plusieurs tours (Octopath, Trails), **tuer les mobs faibles en temps reel sur la carte** et reserver le tour par tour aux combats durs (Trails, Metaphor). ([04:02](https://www.youtube.com/watch?v=ExsI10KW-o4&t=242s), [05:02](https://www.youtube.com/watch?v=ExsI10KW-o4&t=330s))
- E33 = engager le joueur **pendant le tour adverse**. Prediction de 4 voies : hybride FF7 Remake, hybride Metaphor/Trails, tour par tour classique, modele E33 (deja copie par le remake de Sword and Fairy 4). ([07:06](https://www.youtube.com/watch?v=ExsI10KW-o4&t=426s), [09:07](https://www.youtube.com/watch?v=ExsI10KW-o4&t=547s))
- Argument economique : le tour par tour permet d'approfondir un systeme d'une suite a l'autre sans course au spectacle, donc a budget maitrise. ([11:09](https://www.youtube.com/watch?v=ExsI10KW-o4&t=669s))

### 13. Resonant Arc - Unicorn Overlord is PHENOMENAL (70 k vues, mars 2024, sur la demo)
- Demo de 8 h avec transfert de sauvegarde ; carte du monde immense (9 regions liberees = ~10 %). ([00:00](https://www.youtube.com/watch?v=5erRqGG7gfE&t=0s), [02:03](https://www.youtube.com/watch?v=5erRqGG7gfE&t=123s))
- Boucle : bataille -> liberer une ville -> la ravitailler -> debloquer des unites -> s'equiper ; batailles de **20-30 min** contre plus d'une heure pour Tactics Ogre. ([03:03](https://www.youtube.com/watch?v=5erRqGG7gfE&t=183s))
- **Tutoriels distilles** : une mecanique a la fois, maitrisee avant la suivante. Style 2D signe juge intemporel face a la course au realisme. ([04:05](https://www.youtube.com/watch?v=5erRqGG7gfE&t=245s), [05:06](https://www.youtube.com/watch?v=5erRqGG7gfE&t=306s))

### 14. RAIZEN. - Wakfu, refonte de la vue tactique (devblog 1.77, 1,3 k vues, aout 2022)
Createur Wakfu/Dofus qui joue exclusivement en vue tactique.
- Probleme : en Wakfu, de grands piliers rouges masquent tout, on ne parvient plus a cliquer sur son personnage ; Dofus est juge plus lisible (mode creature). Ankama cite des sondages 2018-2021. ([01:01](https://www.youtube.com/watch?v=H0XcJ-l0kCk&t=61s))
- Nouveautes saluees : vue semi-tactique (decor et ambiance conserves, obstacles limites a 2/3 de la hauteur, grille), damier pour juger les distances, 8 marqueurs d'equipe persistants, affichage des resistances d'une touche, couleurs personnalisables (zones, portee, AoE). ([02:03](https://www.youtube.com/watch?v=H0XcJ-l0kCk&t=123s), [05:05](https://www.youtube.com/watch?v=H0XcJ-l0kCk&t=305s), [07:06](https://www.youtube.com/watch?v=H0XcJ-l0kCk&t=426s))
- Ankama refuse le "mode creature" facon Dofus. ([08:07](https://www.youtube.com/watch?v=H0XcJ-l0kCk&t=487s))

---

## Ce que disent les commentaires

Themes classes par frequence (nombre de videos ou ils apparaissent) puis par likes. Paraphrases sauf mention.

### 1. "Le hasard de sortie est injuste" - present sous 5 videos, le theme le plus like
- Les joueurs retiennent le tir rate a 99 % et oublient la centaine de tirs reussis (**3 300 likes**, GMTK).
- Ironie collective : "The risk was calculated, but man am I bad at math." (**2 800**, GMTK) ; "99 % et rate" devenu un mode de vie (**2 200**).
- Autre source de colere : l'ecart entre l'intuition visuelle et le resultat, par exemple le soldat XCOM qui tire au sol a bout portant (**2 700** et **670**, GMTK).
- Asymetrie : le drop a 1/50 000 enfin obtenu est fete, le 1 % rate rend fou (**744**).
- Bon hasard = "voila ce qui arrive, comment reagis-tu ?" ; mauvais hasard = "tant pis, c'est perdu" (**406**). Le hasard passe mieux quand le joueur a *choisi* le risque (**113**) ou peut "acheter" le resultat (Armello, **1 500**).
- Le moment compte : mourir de malchance en debut de partie passe, apres une heure de progression ca fait quitter le jeu (**161**).
- XCOM 2 : perdre son meilleur soldat sur un 99 % (**387**), le crit a travers un couvert complet (**380**), une equipe entiere perdue pour une case de trop (**3 400**). Deux joueurs disent se sentir "trompes" plutot que fautifs (**73**, **14**).
- Contre-voix : sans precision ni crit, les combats deviennent des puzzles d'echecs "resolus" (**64**, video crits) ; et les crits aleatoires favorisent en moyenne le camp deja gagnant, donc ne sont pas un mecanisme de retour (**46**).

### 2. "Le temps mort, pas le tour" - present sous 5 videos
- Persona 5 deplace les animations de preparation *dans* la phase de menu et accepte les entrees anticipees (**2 500** et **724**, Design Doc).
- Pokemon Showdown affiche l'effet directement sur la barre de vie au lieu d'une boite de texte (**845**).
- Fire Emblem permet aussi d'accelerer et de couper les animations : Snoman est repris pour l'avoir montre lent (**169**).
- Contre-point des fans : la lenteur *est* le principe, il faut du temps pour planifier (**625**, MangaKamen) ; c'est une question de preference comme les platformers (**189**).

### 3. "La frequence et le sens des combats" (grind) - 4 videos
- **3 700 likes** : la complexite d'une rencontre doit etre inversement proportionnelle a sa frequence ; combats frequents = simples, combats complexes = rares.
- Victoire instantanee sur les ennemis trop faibles, qui fuient et donnent leur butin (Earthbound **1 100** et **1 000** ; P5 Royal **1 000** ; DQ11 **230**).
- Voir les ennemis sur la carte plutot que des rencontres aleatoires (**372**) ; beaucoup de "haters" detestent en fait les rencontres aleatoires (**90**).
- Fire Emblem limite le nombre total de combats : monter son equipe devient un puzzle de repartition (**436**).
- Esquiver chaque attaque (Mario & Luigi) permet de finir sans grind (**1 800**).
- Bonus cumulatif contre une famille de monstres deja beaucoup tuee (dev indie, **252**).

### 4. "La musique fait partie du combat" - 3 videos
- **7 600 likes**, le commentaire le plus like du corpus : la BO compte plus qu'ailleurs, on a besoin de quelque chose a ecouter pendant qu'on reflechit.
- BO de FTL (**868**), d'Into the Breach (**13**), Chrono Trigger "charme et juice" des animations et du son (**90**).

### 5. "E33 : porte d'entree, pas sauveur" - 2 videos recentes
- E33 plait a ceux qui n'aimaient pas le tour par tour ; pour les fans, c'est juste un bon jeu de plus (**503**). Les echecs font vivre le tour par tour depuis 1 500 ans (**656**).
- Chaque succes relance le marronnier "le tour par tour est de retour" (**241**) ; culture du "GOTY de la semaine" (**37**).
- Minorite critique : E33 serait davantage reflexe que strategie (**8**), la maitrise de la parade trivialise la tactique, "comme une parade parfaite aux echecs" (**8**).
- Une envie a retenir : la **duree** maitrisee d'E33 et un farm de mobs qui reste gratifiant (**35**).
- Sous la video la plus recente (TagTheLegend, mars 2026), le rejet des **QTE dans le tour par tour** devient le theme dominant des commentaires : peur que ca devienne une mode (**11**), E33 "a peine un tour par tour" (**6**), "tout ou rien, une parade ratee et tu meurs" (**2**), preference pour FFX/DQXI (**1**). Peu de likes en valeur absolue (video a 9,8 k vues), mais 6 commentaires distincts dans le meme sens et aucun contre.

### 5 bis. "Pokemon a forme (et deforme) l'image du genre" - imAnnaMolly
- La majorite des fans de Pokemon ne sont pas fans du tour par tour, seulement de Pokemon (**1 300 likes**, commentaire le plus like de la video).
- Pokemon a donne l'image "spammer la meme attaque et attendre" (**59**) ; ce qui le sauve, c'est la collection, qui rend les rencontres aleatoires desirables (**20**).
- Le debat GOTY transforme les joueurs en supporters sportifs (**485**) ; le bruit des "haters" est un phenomene de reseaux, pas de terrain (**31**).
- Le plaisir propre au tour par tour = resoudre un puzzle en parcourant toutes les options (**172**) ; un gamer de 75 ans juge E33 parmi les meilleurs qu'il ait joues (**498**).
- Demandes concretes : ennemis visibles sur la carte, sinon abandon (**11**) ; victoire sans combat au-dessus d'un certain niveau (Metaphor, **56**) ; jeux trop longs, difficiles a reprendre apres une pause (**9**) ; ne pas devoir "encaisser" passivement pendant le tour adverse, ce qu'E33 corrige (**6**).

### 6. "Interactions, terrain, aha moments" - 4 videos
- Le positionnement et le terrain manquent dans les analyses de JRPG (FFT, **576**) ; South Park Fractured but Whole cite pour sa grille et ses formes d'attaque (**175**) ; DOS2 pour l'usage des objets (**5**).
- ITB = "serie continue de aha" (**111**), "le plus proche d'un jeu parfait" (**113**), des succes qui poussent a experimenter (**233**), les bulles de dialogue des batiments creent l'empathie (**122**).
- Les classes "faibles" devenues fortes par synergie (FFT, **14**) ; le plaisir d'exploiter un systeme volontairement casse (Disgaea, **20-23**).

### 7. "Profondeur de l'economie des tours" - 3 videos
- SMT Press Turn est le systeme le plus cite comme "genial et pas assez copie" (**282**, **94**, **15-16**).
- Bravely Default (tours comme ressource, **124**), Radiant Historia (ordre visible et reordonnable, **12-14**), Chrono Trigger (ATB lie a la vitesse, **203**).
- Library of Ruina (resolution simultanee : on positionne ses actions contre celles de l'ennemi, **60**) et un Risk "simultane" (**77**).

### 8. "Difficulte et controle laisses au joueur" - 3 videos
- Ironman "comme il faut jouer", mais trop risque a cause des bugs (**274**) ; certains "save scum" et l'assument (**98**).
- Le mode sans permadeath d'Awakening a fait passer Fire Emblem de culte a grand public (**8**) ; on doit toujours pouvoir surpasser le contenu solo, avec scaling optionnel (**7**).
- FF8 : un scaling qui fait de l'XP une punition (**64**).

### 9. "Le tour par tour, pour qui ?" (sondage implicite chez imAnnaMolly)
- Rejet : lenteur, immersion, besoin d'adrenaline, "trop reflechir", rencontres aleatoires, repetition. Adhesion : accessibilite pour qui n'a pas les reflexes (**7**, MangaKamen), controler une equipe sans etre un "biocomputer" (**104**), plaisir de se sentir tacticien (**182**).
- Le tour par tour est vu comme le systeme naturel des jeux a nombreux personnages jouables (**32**) ; il permet aussi d'ecouter les dialogues de boss sans rater l'action (**10**, TagTheLegend).

### 10. Wakfu (RAIZEN) : signal faible
- Seulement 4 commentaires ; le seul like (3) juge la vue semi-tactique "trop lourde". Signal trop faible pour conclure, sinon que les avis sur la lisibilite divergent selon les joueurs : d'ou l'interet de vues **multiples et personnalisables**.

---

## Ce que les joueurs veulent / ne veulent pas / ne veulent plus

**Veulent**
- Une **information lisible** avant de decider : intentions ennemies, ordre des tours, effets affiches sur la barre de vie, resistances visibles, zones et portees personnalisables.
- Des **reponses de design au hasard** : resultats graduels, risque choisi, hasard place avant la decision, bonne surprise plutot que mauvaise.
- Des combats **rares mais riches**, ou **frequents mais expeditifs** ; la victoire automatique sur le menu fretin.
- **Rythme** : animations courtes, accelerables, entrees anticipees ; restart rapide d'un combat difficile.
- **Terrain et interactions** (pousser, objets, surfaces), "aha moments", synergies.
- Une **economie de tours manipulable** (tours bonus, timeline, interruptions).
- La **musique** comme compagne de reflexion.
- Des **marqueurs/outils de coordination** en groupe (Wakfu).

**Ne veulent pas**
- Perdre sur un jet unique apres une bonne decision (99 % rate, crit a 1 %), surtout tard dans une progression.
- Des **timers punitifs** (echec de mission) qui empechent de reflechir.
- Des cartes ou l'echec n'est pas lisible ni attribuable a un choix (brouillard + priorites trompeuses).
- Des effets visuels qui masquent les informations de timing ou les cases (E33, piliers rouges de Wakfu).
- Des **mecaniques abandonnees** d'une version a l'autre (Pokemon).
- Des **QTE obligatoires** a chaque attaque dans un jeu vendu comme tour par tour (signal montant en 2026).

**Ne veulent plus**
- Les rencontres aleatoires et le grind obligatoire.
- Les longues boites de texte et confirmations redondantes.
- Le marronnier "le tour par tour est mort / de retour" ; les fans veulent etre juges jeu par jeu.

---

## Evaluation par pilier (quand pertinent)

| Pilier | Ce que le corpus YouTube apporte | Force du signal |
|---|---|---|
| Mecaniques | Input > output ; telegraphie ; crits fiables et conditionnels ; economie des tours manipulable ; mitiger = tuer | Tres fort (GMTK 3,6 M, ITB) |
| Level design | Clarte/equite/risque-recompense/synergie narrative (FE) ; objectifs a duree limitee au lieu de limites de tours ; renforts qui poussent a avancer | Fort |
| Equilibrage | Design orthogonal ; contre-strategie introduite des qu'une strategie domine (XCOM) ; cooldowns/usage unique pour les capacites decisives | Fort |
| Rythme / onboarding | Couper le temps mort ; tutoriels distilles (UO) ; escouades-tutoriels qui forcent un style (ITB) ; curseurs de difficulte | Tres fort |
| Progression | Petites recompenses frequentes ; grind optionnel isole ; victoire auto sur les faibles ; renouvellement continu des menaces | Fort |
| Contenu | 47 missions XCOM : 39 avec nouveaute ; ne pas griller ses mecaniques a mi-parcours | Moyen |
| Audio | BO = partie de l'experience de reflexion (7 600 likes) | Fort (consensus inattendu) |
| DA / lisibilite | Effets visuels genants (E33) ; vue tactique (Wakfu) ; style 2D intemporel (UO) | Moyen |
| Social | Marqueurs d'equipe, coordination (Wakfu) ; peu traite ailleurs (corpus solo) | Faible (angle mort) |
| Business | Tour par tour = systeme approfondi d'une suite a l'autre sans course au spectacle ; demo genereuse de 8 h (UO) | Moyen |

---

## Divergences avec l'etude web et apports nouveaux

Dossiers web lus : `02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md`, `02-succes/rpg-tour-par-tour-bg3-dos2-e33-persona.md`, extraits de `01-ankama/*`.

**Convergences fortes** (YouTube confirme le web) : rejet du "miss" binaire XCOM, Fire Emblem qui triche en faveur du joueur, ITB comme modele de telegraphie, rejet des timers XCOM 2, "tout ce qui n'est pas une decision doit etre accelerable", E33 rend le tour adverse actif mais avec des fenetres de parade problematiques.

**Nuances et divergences**
1. **L'information parfaite n'est pas un absolu.** Le web pousse "telegraphie a la ITB" sans reserve. GMTK rappelle qu'une information totale provoque la paralysie d'analyse (10-20 min sur un tour) et des plans sans drame : il faut un *horizon d'information* et un flux d'information "en pics". Pour un MMO multi-joueurs, la paralysie d'analyse d'un joueur bloque les autres : c'est un risque majeur que le web n'identifie pas.
2. **Le web dit "zero miss binaire" ; les commentaires sont plus nuances.** Une minorite argumentee defend le hasard comme anti-"jeu resolu" et comme generateur d'histoires. Le compromis qui emerge : hasard *choisi*, *graduel*, *place avant* la decision, ou *favorable* uniquement.
3. **Le "tour par tour est de retour" est conteste par les createurs.** Le web presente BG3/E33 comme une renaissance ; Second Wind, TagTheLegend et les commentaires (241-656 likes) disent que le genre n'a jamais faibli hors AAA occidental. Consequence : le marche n'a pas besoin d'etre "convaincu" du tour par tour, il faut *se distinguer* dans un genre dense.
4. **E33 n'est pas un modele unanime pour le tactique.** Le web recommande de voler la reaction pendant le tour adverse ; une partie des fans de tactique juge que le reflexe dilue la strategie. Pour un tactical MMO, la reaction doit etre un *choix tactique* (carte de reaction, posture) plutot qu'un timing.
5. **Wakfu/Dofus n'existent pas dans l'essai video de game design.** Aucun essai analytique ne ressort, alors que le web et les fans disent que le combat est "le noyau sacre". Cote YouTube, la conversation porte sur l'*ergonomie* (vue tactique, marqueurs) et les guides. **Opportunite** : le genre "tactical MMO" n'a pas de grammaire critique publique ; un dev qui documente ses choix de design en video occuperait un terrain vide.

**Apports nouveaux (absents du web)**
- Distinction **input/output** et **horizon/flux d'information** comme outils de conception.
- **Matrice des critiques** (fiabilite x impact x controle) et crits *conditionnels* (Wargroove) ou *a effets* (on-crit elementaire).
- **Alternatives aux timers** : niveau de securite qui monte, recompense de vitesse, bonus optionnel a recuperer avant destruction.
- **Design orthogonal + calendrier de menaces** (XCOM) : la profondeur par renouvellement des problemes.
- **Regle frequence x complexite** (3 700 likes) et victoire automatique sur les faibles.
- **La musique** comme pilier explicitement demande par les joueurs du genre.
- **Ergonomie de la vue tactique** : damier, obstacles bas, marqueurs, resistances en surimpression, couleurs moddables.
- Methode de Subset : 2,5 ans a trouver le combat, puis des annees de *transmission d'information* ; le game design contraint tout le reste.

---

## Lecons concretes pour notre tactical MMORPG

1. **Budget "temps mort" par tour.** Mesurer en playtest le temps entre la fin de la decision d'un joueur et la prochaine decision possible ; viser quelques secondes. Animations de sorts courtes avec preparation jouee pendant la selection (methode Persona), tours de monstres resolus en parallele, effets affiches sur les barres de vie (methode Showdown), redemarrage instantane d'un combat d'entrainement/donjon.
2. **Hasard : ordre de preference.** (a) input : spawns, intentions ennemies tirees *avant* le tour du joueur, affixes de donjon ; (b) output graduel : plage de degats Dofus/Wakfu conservee, pas de "rate" total sur un sort principal ; (c) output favorable uniquement (bonus surprise) ; (d) si un output risque existe, le joueur doit l'avoir *choisi* (sort "pari" assume).
3. **Critiques conditionnels plutot que purement aleatoires.** Un crit garanti si une condition tactique est remplie (dos de la cible, cible poussee contre un obstacle, combo avec un allie adjacent, facon Wargroove), plus un petit crit aleatoire a faible impact qui monte avec le build. Ajouter des **effets on-crit** par element (brulure qui se propage, eau = vulnerabilite foudre) : cela cree des builds sans multiplier les assets.
4. **Telegraphier, mais garder un horizon.** Afficher les intentions des monstres pour le tour suivant, pas pour toute la rencontre ; introduire les nouvelles informations "en pics" (phase de boss, renforts annonces un tour avant). Toujours laisser le temps de reagir a un evenement en cours de combat.
5. **Anti-paralysie en groupe.** Timer de tour par joueur visible et genereux en PvE, raccourci en PvP ; possibilite de planifier pendant le tour des autres ; outils de coordination (8 marqueurs d'equipe facon Wakfu 1.77, ping de case, intention partagee).
6. **Pas de timer punitif ; de la pression positive.** Remplacer les "X tours sinon echec" par un niveau d'alerte qui monte (nouvelles vagues), des coffres/otages a sauver avant destruction, un bonus de rang pour la rapidite. Le joueur prudent finit, le joueur audacieux gagne plus.
7. **Monstres orthogonaux + calendrier de contre-strategies.** Chaque famille de monstres a une propriete unique et lisible ; des qu'une strategie de classe domine les statistiques serveur, une famille qui la contre arrive dans le contenu suivant (tracable par telemetrie). Ne pas reveler toutes les mecaniques dans les premieres zones.
8. **Frequence x complexite.** Monstres de zone : combats rapides (ou auto-resolution quand l'ecart de niveau est grand, avec butin) ; donjons et boss : rares, longs, a mecaniques. Grind optionnel isole (equivalent "Item World" : donjon infini d'objet) pour ceux qui l'aiment.
9. **Level design de cartes de combat = 3 criteres FE.** Clarte (enjeux lisibles d'un coup d'oeil), equite (echec attribuable a un choix), risque/recompense (objectifs secondaires a duree limitee), plus synergie narrative (la carte raconte le lieu). Pour un pipeline par agents IA, ces criteres peuvent devenir une **grille de validation automatique** des cartes generees.
10. **Lisibilite native de la vue tactique.** Damier, obstacles bas, contraste personnalisable (zones de mouvement, portee, AoE, ligne de vue), resistances en surimpression, mode "silhouette" des personnages ; reduire les VFX pendant les fenetres de decision. C'est une demande ancienne et recurrente de la communaute Ankama.
11. **Reaction pendant le tour adverse : tactique, pas reflexe.** Si l'on s'inspire d'E33, preferer des reactions choisies (posture, interposition, contre programme) a des fenetres de timing, incompatibles avec la latence et jugees anti-tactiques par une partie des fans.
12. **Escouades/classes comme tutoriels.** Chaque classe doit forcer un mode de pensee (methode ITB) et ses premiers sorts doivent produire un "aha" (pousser un allie, utiliser l'eau). Tutoriels distilles, une mecanique a la fois (methode Unicorn Overlord).
13. **La musique est un pilier, pas un habillage.** Themes de combat longs, non fatigants, adaptatifs (phases de boss) : c'est le commentaire le plus like du corpus.
14. **Occuper le vide critique.** Publier des devlogs video qui expliquent les choix de design du combat (hasard, telegraphie, lisibilite) : il n'existe presque aucun essai de ce type sur les tactical MMO.

---

## Sources

Videos (vues et likes au 2026-12-03) :
1. Design Doc, *How Do You Improve Turn Based Combat?*, 2022-03-25 - https://www.youtube.com/watch?v=ktogjiX3eI4
2. Game Maker's Toolkit, *The Two Types of Random in Game Design*, 2020-01-14 - https://www.youtube.com/watch?v=dwI5b-wRLic
3. Game Maker's Toolkit, *Three Other Approaches to Turn Timers (GMTK Extra)*, 2017-10-12 - https://www.youtube.com/watch?v=QAVf7rb0IwM
4. The Architect of Games, *Difficulty By Design - X-COM 2's Endless Arms Race*, 2017-09-10 - https://www.youtube.com/watch?v=y2mSk88hGRI
5. /noclip, *The Design of FTL & Into The Breach*, 2019-05-06 - https://www.youtube.com/watch?v=BT-qkoaeGrw
6. Snoman Gaming, *Good Game Design - Tactics Games*, 2019-03-09 - https://www.youtube.com/watch?v=3wqWC7nuhCE
7. ActualLizard, *What Makes a Good Fire Emblem Map?*, 2023-01-01 - https://www.youtube.com/watch?v=9V0ifDWZoJQ
8. Alan / JungoGymStudios, *Analyzing 4 Types of Critical Hits (And How I Design My Tactics RPG)*, 2024-10-24 - https://www.youtube.com/watch?v=udivIoVleYo
9. MangaKamen, *The Right and Wrong Way To Make Turn Based Combat*, 2023-11-21 - https://www.youtube.com/watch?v=pLlTIT4UOS8
10. Second Wind, *Turn-Based Combat Didn't Need Saving by Clair Obscur: Expedition 33*, 2025-05-15 - https://www.youtube.com/watch?v=R4Tc7JYZkSU
11. imAnnaMolly, *The love (and hate) for turn based games*, 2025-05-21 - https://www.youtube.com/watch?v=dLrDnveeDaU
12. TagTheLegend, *Turn Based Combat Is Entering Another Golden Era*, 2026-03-16 - https://www.youtube.com/watch?v=ExsI10KW-o4
13. Resonant Arc, *Unicorn Overlord is PHENOMENAL*, 2024-03-04 - https://www.youtube.com/watch?v=5erRqGG7gfE
14. RAIZEN., *DEVBLOG - Tactical View Overhaul - Tout savoir (FR)*, 2022-08-25 - https://www.youtube.com/watch?v=H0XcJ-l0kCk

Etude web croisee : `docs/etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md`, `docs/etude/02-succes/rpg-tour-par-tour-bg3-dos2-e33-persona.md`, `docs/etude/01-ankama/dofus-1-genese-2004-2009.md`, `docs/etude/01-ankama/dofus-2015-2026-touch-retro-unity.md`.
