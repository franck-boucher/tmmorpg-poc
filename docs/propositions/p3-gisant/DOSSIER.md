# GISANT

### *MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs.*

> **« Qu'est-ce que tu cacherais au fond de ton Creux ? »**

![Key art d'exploration : une cordée de quatre Locataires sous une voûte de côtes](concept-art/01-key-art-cathedrale-des-cotes.png)

*Key art d'exploration (v1, interne). Image générée par machine (sigle œil fermé), produite avec un modèle depuis exclu de la production : elle n'est ni publiable ni réutilisable, et elle montre les designs de classes abandonnés. Elle sert ici à faire sentir l'intention, pas à la prouver.*

| | |
|---|---|
| **Proposition** | P3 sur 3, « le pari au plafond le plus haut » |
| **Nom** | GISANT (nom de travail ; repli « Le Gisant » ; 5 noms inventés en test : SOMNARA, DORMALIA, OSSANTRE, LETHARA, ANTRALIS) |
| **Genre** | MMO tactique au tour par tour, combat simultané à deux temps, donjons créés par les joueurs |
| **Plateformes** | Navigateur (jouable sans installation, sans compte) et PC sur Steam ; mobile en 2031 |
| **Public** | PEGI 16, adultes qui ont grandi avec le tactique au tour par tour ; Gen Z par les liens partagés |
| **Langues** | FR et EN complets à l'accès anticipé ; ES et PT-BR (interface, encyclopédie, Acte I) puis quêtes complètes à EA + 3 mois |
| **Direction artistique** | Voie 3 : **génération IA à fond**, assumée, divulguée et rendue diégétique, avec trois sigles (œil fermé, main outillée, main) et une couche tactique tracée par le code, jamais retirée |
| **Modèle** | La Mâchoire gratuite et illimitée (niveaux 1-20) + **le Bail** à 6,99 €/mois par humain, qui ne vend que ce qui existe. **Aucune boutique, jamais.** |
| **Accès anticipé** | Octobre 2028 (sous réserve des portes G0 à G3) |
| **Date du dossier** | 4 décembre 2026, version 2 (après revue de l'avocat des joueurs et du juré faisabilité) |

**Documents détaillés** : [01 Game design](01-game-design.md) (source de vérité des règles, des nombres et des noms ; constantes au §23) · [02 Univers et direction artistique](02-univers-et-direction-artistique.md) · [03 Production et business](03-production-business.md) · [04 Concept art](04-concept-art.md). En cas d'écart, ce dossier et le §23 du game design font foi.

---

## Sommaire

1. Résumé exécutif
2. Pourquoi ce jeu peut gagner
3. L'idée folle
4. Une soirée de jeu, racontée
5. Game design
6. Univers
7. Direction artistique (avec le concept art)
8. Le monde
9. Progression
10. Économie
11. Social
12. Monétisation
13. Technique
14. Pipeline de production par agents
15. Roadmap
16. Lancement et audience
17. Communication sur l'IA
18. Juridique
19. KPIs et garde-fous
20. Risques
21. Écart au cadrage et décisions demandées
- Annexe A : Réponses aux critiques
- Annexe B : Glossaire (les 15 mots d'avant le niveau 10)

---

## 1. Résumé exécutif

**Le problème.** Le MMO tactique au tour par tour a vingt-deux ans de combat que personne ne critique et de contenu qui s'épuise. Un développeur seul ne peut pas produire des donjons au rythme d'un MMO. Les joueurs de la génération qui a grandi avec le genre fuient les boutiques, le multi-compte, les bots et l'attente entre les tours.

**La réponse.** GISANT inverse la production : **l'auteur écrit les règles, les joueurs écrivent les donjons, la machine rêve les formes.** Chaque joueur creuse un antre, le **Creux**, dans la carcasse d'un dieu qui rêve. Il le peuple de créatures qu'il a capturées (les **Songes**) et les programme en **Consignes** muettes, faites d'icônes. Pendant qu'il dort, des inconnus du monde entier descendent chez lui, seuls ou à quatre. Le combat, le **Battement**, fait planifier toute l'équipe **en même temps** contre des défenseurs dont on lit les intentions (case et temps). Visiter un Creux, c'est lire l'esprit d'un autre joueur ; parfois, il est là et reprend la main sur un défenseur.

**Pourquoi c'est faisable seul.** Le contenu le plus coûteux d'un MMO, les donjons, est produit par les joueurs et **certifié par simulation** (le moteur de règles est pur et déterministe). L'auteur fournit une colonne de quête écrite à la main, des régions, des boss et 100 Antres d'amorçage à l'accès anticipé. L'art est généré, normalisé par code et divulgué objet par objet.

**Ce qui le distingue.** Aucun MMO tactique n'a de donjons entièrement faits par ses joueurs. La divulgation de l'IA n'est pas une mention légale : c'est la fiction (« ce que rêve le dieu, une machine le rêve pour lui »). Aucune boutique, aucun minuteur, aucune perte hors ligne ; un mode **escouade** donne gratuitement l'équipe que le multi-compte vendait ; le JcJ est là dès l'accès anticipé.

**L'argent.** Zone gratuite illimitée (le contenu des joueurs exige une grande base de visiteurs) et un abonnement, le **Bail**, à 6,99 € par humain. Environ 430 Baux couvrent les coûts fixes, 1 000 paient en plus un revenu modeste à l'auteur. Le **plan survie** vise ~2 400 Baux à 12 mois (le SOM central de l'étude). Le **plan pari** vise 12 000 à 20 000 Baux, avec ses propres leviers (anglais à l'accès anticipé, Grande Fournée à 30 créateurs en quatre langues, boss de monde, infrastructure testée à 20 000 simultanés) et une porte d'activation mesurée (150 000 wishlists, K-factor des liens ≥ 0,3).

**Les paris non prouvés, et comment on les tranche.** (1) Assez de bâtisseurs : spike S1, satellite « Le Creux à partager » jouable par lien. (2) Plaisir du combat simultané : spike S3, en premier, sans art. (3) Tolérance à l'art généré : spike S2, panel fermé hors Discord, bascule vers l'hybride dès 20 % de rejet. (4) Économie face aux solveurs : spike S4, avec un agent qui pilote le moteur du client. (5) Sprite de production lisible : spike S2b.

**Ce qu'il faut à l'utilisateur pour dire oui.** Le pari complet **sort du cadrage** « aucune ressource hors abonnement Claude » : statut commercial du code (offre Team au prix inconnu, ou API à ~25-36 k$), ~72 000 € de trésorerie avant l'accès anticipé, des humains payés (compositeur, relecteurs natifs), une modération indexée sur les joueurs. Nous proposons donc de **commencer dans le cadrage** (branche A : spikes et satellite, ~4 000 € hors abonnement sur 9 mois) et de ne s'engager dans le pari (branche B) qu'à la porte G1, fin août 2027, sur des mesures.

---

## 2. Pourquoi ce jeu peut gagner (preuves de l'étude)

| Ce que dit l'étude | Ce que fait GISANT |
|---|---|
| **L2 : une idée nette** (conception ≥ 7 chez 100 % des succès, 0 % des échecs). Trois tests éliminatoires : conseil, premier contact, étiquette. | Une phrase : « les donjons sont les antres des autres joueurs ». Premier combat en 90 s dans le navigateur, sans compte. Étiquettes surveillées (« Clash », « Darkest Dungeon-like ») et traitées. |
| **L3 : le produit, ce sont les autres.** **T12 : sécheresse de contenu.** | Des milliers de Creux tous différents, certifiés, qui mutent à chaque Spasme ; le contenu se renouvelle sans l'auteur. |
| **Signal 1 (5 familles de sources sur 5) : les bots sont la crise n°1** ; un joueur moyen écrit un bot en une après-midi avec un agent (537 000 vues). | Hypothèse de travail : un agent pilote le moteur du client. La zone gratuite ne produit rien d'échangeable, la Moelle est plafonnée par humain vérifié, le butin de haute cote est lié à moitié. |
| **Signaux 3, 4 et 9 : pas de boutique, pas de perte, pas de minuteur.** Précédent : un MMO à abonnement simple, sans boutique, 36 000 abonnés à l'ouverture pour une prévision de 10 000 à 15 000. | Aucune boutique, aucune monnaie premium, aucun hasard payant ; charte publique « ce qui n'est jamais vendu ». |
| **D4 : le multi-compte** est la norme chez l'installé, et le « mode héros » a été accusé de tuer le jeu communautaire. | Un humain, un client, un Creux. Mode escouade gratuit (on pilote ses 2 Rêvés), plafonné pour ne jamais battre un groupe humain. |
| **Diagnostic du temps mort** : en bêta à 6 joueurs, une action toutes les 2 à 3 minutes. **Into the Breach** : 93 % d'avis positifs sur la télégraphie. | Battement simultané à deux temps contre des intentions télégraphiées ; à 4 humains, un tour dure le même temps qu'à 1. **Honnêteté** : le remède simultané est de niveau C tant que S3 ne l'a pas validé, et Atlas Reactor (84 % positifs) a fermé faute de joueurs. |
| **Bassin du « départ à égalité »** : 60 000 à 350 000 personnes par événement chez l'installé. | Fournées mensuelles dans le même monde, Grande Fournée de lancement animée par des créateurs. |
| **Créateurs** : 47 sur 50 francophones, audience en baisse, mal traités par l'installé. | Programme « Locataires d'honneur » : liberté de critique écrite, partage de revenus, et un **système de jeu** pour eux (porte dorée, défenseur pris en direct). |
| **Amérique latine et Brésil** : 21 % des avis Steam du principal concurrent tactique. | Creux, Consignes et pings sans texte : un shard unique où un Brésilien et une Lyonnaise jouent ensemble dès la première minute. |
| **L11 : cacher l'IA est pire que l'utiliser** ; 19 avis FR hostiles sur 24, d'abord pour la non-divulgation. | Trois sigles sur chaque objet, Fiche de fabrication au survol, page « Comment ce jeu est fait ». |

**La preuve contraire, dite d'emblée.** Les images générées dans un jeu payant sont rejetées au niveau 1 par les cinq familles de sources. Un article de juin 2026 avance « jusqu'à −53 % de ventes » pour les jeux à IA générative **[méthode non vérifiée ; corrélation probablement confondue avec la qualité]**. GISANT est la proposition qui va le plus franchement contre ce signal : c'est la voie imposée par le cadrage pour cette proposition, et nous la traitons comme le premier risque, avec un seuil de bascule bas (20 %) et des packs visuels commutables (Rêve, hybride, Tracé) qui ne touchent pas au gameplay.

---

## 3. L'idée folle

**Le monde est le cadavre d'un dieu qui rêve, et ses donjons sont vos esprits.**

Le pari tient en trois renversements :
1. **Le contenu est produit par ceux qui le consomment.** Un MMO de développeur solo n'a plus de plafond de contenu : il a un plafond de bâtisseurs. Chaque joueur reçoit un Creux automatique à la fin de la première heure ; « créer, c'est réarranger » ce qu'on possède déjà.
2. **Le combat se joue à plusieurs en même temps.** Personne n'attend son tour. On voit les plans de ses alliés se dessiner en fantômes, on lit les intentions des défenseurs, et l'on découvre ensemble des **Accords** que personne n'a jamais nommés.
3. **La divulgation de l'IA est la fiction.** Le dieu rêve : ses rêves, produits par machine, portent l'œil fermé. Les Locataires bâtissent : leurs œuvres portent la main. Le joueur n'a pas besoin de deviner ce qui est généré : le jeu le lui dit, objet par objet, et ne s'en sert jamais pour faire la morale.

Et une promesse de lieu : **le Mur des Portes**, une falaise de mâchoire percée de milliers de portes. Chacune est un joueur. Certaines pulsent : on s'y bat en ce moment, on peut rejoindre. Derrière d'autres, une lanterne est allumée : le bâtisseur est là et regarde.

![Le Mur des Portes : la porte ouverte sur l'antre d'un autre joueur](concept-art/11-mur-des-portes-porte-ouverte.png)

*Le moment signature (exploration v1, œil fermé). À corriger avant tout usage : lueur magenta et violette interdite dans le Rêve, ciel de paupière de peau à remplacer par une voûte, classes v1.*

---

## 4. Une soirée de jeu, racontée

**Jeudi, 12 h 40, Lyon.** Ana, 34 ans, ouvre Discord à la pause. Le bot de sa Confrérie a posté son **rapport du matin**, une seule carte : « Cette nuit, 11 visiteurs dans *la Gorge aux Escaliers*. 9 ont échoué, dont 6 dans la Rampe. Un groupe de Recife a atteint ton Cœur : voici le replay de 20 s. Ton Creux a perçu 84 Loyers. » Elle regarde le replay : une Harponneuse brésilienne a traversé toute la salle d'un *Tir de baleinier*. Ana note mentalement de déplacer sa Gloutonne.

**21 h 05.** Elle lance le jeu dans son navigateur. Sur le Mur des Portes, la porte de Tiago (Porto Alegre) pulse : sa Confrérie mixte a ouvert un **Foyer** à une place. Ana passe le filtre (Respect minimal 3), rejoint **au battement suivant** et remplace un Rêvé. Lucía (Séville) est déjà là. Personne ne parle la même langue ; le chat de groupe est traduit (sigle œil fermé, original au survol), et surtout il y a les **pings**.

**Le Battement.** La Diastole s'ouvre : 40 secondes. Au sol, les intentions en vermillon : le Marchepied descendra à T1 et frappera en ligne à T2 ; la Gloutonne avalera Tiago à T2. Les fantômes sarcelle des alliés se dessinent en direct. Lucía, Insomniaque, pose un *Contretemps* : l'*Avaler* glisse au battement suivant. Ana, Puisatière, fore une Fosse là où le Marchepied va arriver. Tiago, Échafaudeur, voit un **trait doré** relier son *Coup de maillet* au *Coup de lanterne* de Lucía : **Enclume**. Ils valident à 21 secondes ; la Systole résout en 3,6 secondes, le battement sonore tombe en rythme, ENCLUME s'imprime en lettres d'or. Entre deux battements, ils rient dans le chat : c'est voulu.

**21 h 40.** Dans la salle suivante, sur une case d'Écume, deux actions qu'aucun guide ne liste se combinent : un nom inconnu s'affiche, « Accord inédit ». Ils sont le quatrième groupe de la semaine à le sonner : leurs trois pseudos seront gravés au Grimoire avec ceux des neuf autres premiers groupes, et le nom sera voté entre eux.

**22 h 15.** Capture : le Bocal simple est gratuit. La fiche du Bestiaire affiche « variante rare garantie dans 23 tentatives ». Ana rentre, déplace sa Gloutonne, change une ligne de Consigne (« si un intrus est à 2 cases du Cœur, avale-le »), relance la certification : cote 6, 9 minutes plus tard.

**22 h 30.** Une lanterne s'allume sur sa propre porte : un groupe argentin descend chez elle. Elle regarde en spectatrice, pose un ping, puis **prend le contrôle de sa Gloutonne** pendant trois battements. Les visiteurs voient la lanterne au-dessus du défenseur et savent qu'elle est là. Ils gagnent quand même. Elle reçoit du Respect « vaincue avec panache ».

**22 h 50.** Deux Joutes en 2 contre 2 avec Lucía : on voit les cases visées par l'adversaire, pas le temps. Puis elle se déconnecte. Pas de quotidienne, pas de coffre à ouvrir dans 8 heures. Cette nuit, d'autres descendront chez elle.

---

## 5. Game design

Le détail fait foi dans le [game design](01-game-design.md). Synthèse :

### 5.1 Les cinq piliers (ordre d'arbitrage)

| # | Pilier | Ce qu'il interdit |
|---|---|---|
| P3 (gagne sur tout) | **Rien ne se perd, tout se gagne** : aucune perte hors ligne, tout prestige naît d'un acte en jeu | Boutique, minuteurs, quotidiennes, destruction de base, confort vendu, contenu vendu qui n'existe pas |
| P2 | **On lit l'esprit de l'autre, ensemble** : Battement simultané contre des intentions télégraphiées | Temps mort, réflexes, QTE, hasard après la décision |
| P1 | **Les donjons sont des gens** : chaque Creux est une signature humaine | Donjons lancés depuis un menu, donjons générés pour combler |
| P4 | **Un monde habité, à 30 comme à 3 000 connectés** | Serveurs neufs, phasage, contenu bloqué par le nombre de joueurs |
| P5 | **La frontière est la fiction** : trois sigles, aucun texte ni voix générés face au joueur | IA côté joueur, IA maître du jeu, image qui décide d'une règle |

### 5.2 Les boucles

- **30 secondes, un Battement** : lire les intentions, décider à plusieurs, voir la résolution. La récompense est d'avoir eu raison.
- **5 à 10 minutes, une descente** : rapport du matin, choix d'une porte, une ou deux salles, capture, retouche du Creux, partage d'un replay par lien.
- **30 minutes, une soirée courte** : 3 à 5 Creux, ou une étape de quête et 2 Creux. Une session de 30 minutes fait toujours avancer quelque chose de visible.
- **30 jours** : un Spasme toutes les deux semaines, une Fournée par mois, le Panthéon mensuel, le rapport économique public, des Joutes et des boss de monde. Ce qui fait revenir au mois 3 : on possède une **œuvre vivante** que d'autres jouent pendant son absence.

### 5.3 Le combat : le Battement

- **Deux phases** : **Diastole** (planification simultanée : 40 s en groupe + réserve de 120 s, option « vive » à 25 s, option « entre amis » sans minuteur, libre en solo) puis **Systole** (résolution en 3-4 s, accélérable).
- **Deux temps** par battement : sur T1 et sur T2, chaque personnage pose au plus un déplacement et une action. Une action lourde par battement.
- **Ordre fixe et affiché** : Gardes → Déplacements → Frappes → Effets → morts. Les Frappes visent **une case**, pas une unité : c'est du placement, jamais un échec binaire.
- **Ressources** : **Souffle 5** et **Pas 4** par battement (on quitte le 6/3 emblématique du genre). Rien n'augmente ces plafonds ; seuls des sorts, des terrains ou des fioles réduisent un coût.
- **Hasard avant la décision** : dégâts en plage affichée, critiques au placement (dos, Heurt, Enseveli, Accord). Prévisualisation complète des PV à la fin de T1 et T2.
- **Horizon d'information** : le battement courant ; seules exceptions, le Présage (zone grisée sans temps) des boss, des effets d'Insomniaque et du Spasme *Rêve lucide*.
- **Accords** : deux actions de deux personnages sur le même temps, dont les étiquettes se combinent (Enclume, Inhumation, Fronde, Rempart, Glas…). Complets entre humains, mineurs avec un Rêvé. Des Accords **cachés** se découvrent par vagues.
- **Postures** : réactions programmées dans la grammaire des Consignes. **Spectre** : un personnage à terre joue encore un Murmure par battement ; personne ne regarde sans jouer.
- **Plafonds** : **4 intrus** au plus par combat (au-delà, le temps mort revient) ; **6 défenseurs** au plus par salle (ils agissent par Consignes et ne coûtent aucun temps de planification). Chaque interdit est un test de propriétés dans `packages/rules`.
- **Plan B** si S3 échoue : phase d'équipe simultanée classique avec réservation de cases, en gardant Accords, Consignes, télégraphie et Creux (3 semaines de repli).

![Maquette de combat (exploration)](concept-art/05-combat-en-jeu-avec-ui.png)

*Maquette d'exploration (v1, œil fermé) : elle montre l'idée des deux couches (Rêve peint dessous, Tracé net dessus) mais **ne prouve pas** la lisibilité : interface peinte au lieu d'être tracée, personnages minuscules, comptes faux. La vraie preuve est une capture à la taille de jeu, testée en lecture chronométrée sur 20 joueurs avant S2.*

### 5.4 Les Consignes : la grammaire commune

Une Consigne = **SI [condition] ALORS [action] SUR [cible]**, en icônes, sans texte (8 conditions × 8 actions au MVP). Elles programment les défenseurs d'un Creux, les Rêvés en mode Consigne, les Postures, le plan par défaut en cas de déconnexion. Pendant une visite, on ne voit que leur effet (l'intention) : on **déduit** la règle en la voyant se répéter. Après la visite, les Consignes ne sont montrées **que si le bâtisseur les publie**. Pour ceux qui ne veulent pas programmer : des **Consignes préconçues nommées** (« Garde-porte », « Harceleuse »).

### 5.5 Les classes (v2, refaites contre les archétypes connus)

Interdits : masque à bec, croisé et chasuble, pilleur de tombes, nonne et moine, robe de mage étoilée, capuche d'assassin. Chaque classe porte un accent vif et passe une revue de distance contre un corpus de silhouettes de jeux connus.

| Classe | Rôle | Silhouette | Ressource | Fantasme |
|---|---|---|---|---|
| **Puisatier** | Contrôle de terrain, dégâts de zone | Tarière démesurée à l'épaule, treuil à manivelle sur le dos | Fosses (3) | « Je redessine la salle. » |
| **Harponneuse** (nouvelle) | **Dégâts à distance spectaculaires**, chaîne, traction | Harpon plus long qu'elle, tambour de chaîne, ciré cramoisi | Chaînes (2) | « Ce qui fuit, je le ramène. » (*Tir de baleinier* : 22-28, perce toute la ligne) |
| **Échafaudeur** | Protection, interposition, murs d'os | Échafaudage de perches et d'os sanglé sur le dos, maillet | Ossements (3) | « Personne ne passe. » |
| **Insomniaque** (signature) | Déplace d'un temps les intentions ennemies | Bonnet de nuit à lanterne, perche, yeux cernés | Cernes (0-3) | « Je décide quand tu frappes. » |
| Tambourineur (après l'EA) | Amplifie les Accords au rythme du cœur | Tambour sur le ventre, tricorne de crieur | Roulements | « Je bats la mesure. » |
| Rabatteur (après l'EA) | Pièges, capture | Manteau de bocaux, chien-songe en laisse | Collets | « Je ramène ce que les autres tuent. » |

Chaque classe a 14 sorts (6 actifs, 2 Postures) et deux voies. Respec gratuit, 4 emplacements de personnage gratuits, jamais vendus. **Cible 1.0 : 6 classes.**

![Line-up des classes, v1 (caduque)](concept-art/02-line-up-quatre-classes.png)

*Line-up d'exploration (v1, œil fermé), **caduque** : Fossoyeur à pelle, Sangsue au masque à bec, Reliquaire à cage marquée d'une fleur de lys. Elle documente exactement ce que la v2 interdit ; elle sera refaite avec la Harponneuse, l'Échafaudeur et le Puisatier.*

### 5.6 Les Songes, la capture et les Rêvés

- **Songes** : créatures nées d'un souvenir du dieu (sa peur des escaliers, une dent de lait, un chant oublié). 30 familles au MVP, 60 à terme, réparties en six **Humeurs** (Peurs, Tendresses, Hontes, Gloires, Habitudes, Oublis) qui fixent la teinte, la forme et le rôle. Au plus 3 effets lisibles par Songe.
- **Capture** : en fin de combat, dans les régions et dans les Creux des autres (on capture une copie du rêve, le propriétaire ne perd rien). **Bocal simple gratuit** ; chances par rang affichées (60 % au rang 1, 10 % au rang 5) avec pitié courte. **Variantes rares** : 3 % par capture, **pitié à 60 tentatives**, coût publié en heures (plafond cible : 10 h au rang 5). **Mutations** : 0,2 %, nommées par les découvreurs, puis capturables par tous avec pitié. **Aucune rareté plafonnée dans le monde.**
- **Rêvés** : jusqu'à 2 Songes qui accompagnent le joueur, gratuits. Deux modes : **Consigne** (ils agissent seuls) ou **escouade** (le joueur les pilote lui-même). Toujours à la tranche − 2 niveaux, Accords mineurs, aucun soutien critique. Seul avec 2 Rêvés = 100 % du butin de référence ; 4 humains = 160 % chacun.
- **Aucun contenu fermé au solo** : tout 1-40 se fait seul ; Profondeurs 6-7 et boss des Abysses en escouade avec butin ×0,6 et pitié ×2. Seuls les Grands Creux de Confrérie, signés salle par salle, restent aux groupes humains.

![Bestiaire : planche gravée (exploration)](concept-art/08-bestiaire-planche-gravee.png)

*Bestiaire d'exploration (v1, œil fermé), la planche la plus réussie : créatures originales, drôles et inquiétantes, vignettes de silhouette. À corriger : motifs en croix sur le Refrain, flamme en auréole, « masse tassée » trop humaine (le Remords devient un rocher drapé).*

### 5.7 Le Creux

- **Du JSON** validé par le moteur : salles sur gabarits, placements, terrains, Consignes, un Cœur, la version des règles. **Une porte** physique sur le Mur.
- **Profondeurs 1 à 7** (1-2 gratuites, 3-7 avec le Bail), budget de défense (« Charge »), 6 défenseurs par salle au plus. Objectifs : atteindre le Cœur, tenir, vaincre le Gardien.
- **Certification** : des équipes de référence jouent le Creux jusqu'à ce que l'intervalle de confiance de chaque tranche soit étroit. Sorties : cote 1-10, réussite, durée, salle la plus meurtrière. Refus pour le butin au-delà de 95 % ou sous 3 % de réussite. **Épreuve du Bâtisseur** : on doit réussir son propre Creux. **Après 30 visites humaines, la paie suit la réussite observée**, pas la simulation.
- **Rapport du matin** : une carte, jamais une liste, faite de gabarits écrits par l'auteur ; notification facultative, une par jour au plus.
- **Le propriétaire ne perd jamais rien.** Il gagne des Loyers et du Respect selon les visiteurs humains uniques, pondérés et plafonnés.
- **Modération des agencements** : une grille est un dessin. Détecteur de symboles, signalement pondéré, publication sans vitrine en attente de revue humaine.

### 5.8 Endgame et JcJ

| Activité | Format | Quand |
|---|---|---|
| Creux profonds (Profondeurs 5-7) | 20-45 min | Permanent |
| **Joutes du Battement** | 2v2 et 3v3, puissance normalisée, **cases adverses visibles, temps cachés** : la lecture domine la devinette | **Dès l'accès anticipé** |
| **Boss de monde en direct** | Un colosse découpé en **arènes de 4 reliées** (dégâts cumulés, phases communes), jusqu'à 200 humains | Toutes les deux semaines, deux horaires |
| Boss des Abysses | 10-15 min, Osselets, objets nommés, pitié affichée | Avec l'épilogue |
| Grands Creux de Confrérie, Panthéon mensuel | Bâtisseurs | Permanent, mensuel |
| Spasmes, Bestiaire canonique, Grimoire | Tous | Quinzaine, vagues |
| Époques rêvées (saisons) | 8-12 semaines, prestige rapatrié, même monde | À partir de M+3 |
| Nuits du Gisant | Mode secondaire de bâtisseurs (escouades programmées) | Après l'EA |

Aucun JcJ en monde ouvert, aucune perte en JcJ, aucune guerre de territoire à ressources. Feuille de route JcJ publiée sans date (arènes classées, tournois outillés, guerres de quartiers de prestige).

### 5.9 Onboarding : une notion par combat, 15 mots avant le niveau 10

0:00 bouton Jouer, sans compte → 0:45 premier combat (lire une intention) → 1:30 capturer → 2:30 les deux temps → 4:00 un Rêvé → 5:00 le Mur des Portes. Le Creux arrive vers la 25e minute, la première Consigne vers la 45e, la publication avant la fin de la première heure. Au plus **15 termes propres** visibles avant le niveau 10 (annexe B) ; l'interface dit « Planifier » et « Résoudre ».

### 5.10 Accessibilité

Vue tactique vectorielle commutable, jamais retirée ; intentions codées par forme, couleur et chiffre ; trois palettes daltoniennes et un monochrome ; filtre « chair apaisée » (variante de shader) pour la trypophobie ; réduction des pulsations ; jouable au clavier, à la souris seule ou à une main ; interface en DOM compatible lecteurs d'écran. **Une option d'accessibilité ne se retire jamais et ne se vote pas.**

---

## 6. Univers

### 6.1 Le mythe

Il y a trois siècles, un dieu sans nom est tombé. Il est couché en travers du monde, long comme une chaîne de montagnes ; il ne pourrit pas, et **il rêve**. Ses rêves engendrent les Songes. Les **Locataires**, squatteurs venus par la mer, vivent dans sa carcasse : un port sur la mâchoire, un marché entre les dents, une ville dans les côtes. Le **Syndic de la Copropriété du Gisant** facture la lumière qui passe entre les côtes. Chaque combat fait battre son cœur une fois ; la somme de ces battements, ce sont les **Spasmes**.

Trois voix racontent la Chute et se contredisent : les **Embaumeurs** (« il s'est allongé sur nous pour nous tenir chaud »), les **Prédicateurs du Réveil** (« le jour où il ouvrira l'œil, tout ce qu'il a rêvé disparaîtra ; payez votre cotisation »), le **Syndic** (« Dossier n° 1 : bien réputé vacant, charges dues »).

**L'antagoniste**, la **Nourrice** de la secte de la Berceuse, veut que le dieu dorme à jamais : chaque battement le rapproche d'un Réveil qu'elle croit fatal. Elle chante des berceuses qui **endorment des Creux entiers** ; leurs portes cessent de pulser. Elle ne porte **aucune thèse sur l'art génératif** : le jeu ne fait jamais du « rêvé » le mal et du « fait main » le bien, il les fait cohabiter. Dernière ligne de la quête principale : « Il n'y a rien à cacher au fond d'un Creux. Il y a quelqu'un. »

### 6.2 Ton

**Mythique et inquiétant (45 %)**, **absurde et satirique (40 %)**, **tendre (15 %)**. Le cadavre est une architecture et un paysage, jamais un corps exhibé : pas de sang, pas d'organes, pas de peau dans les plans larges. La satire vise des cibles universelles (propriétaires, paperasse, prophètes de fin du monde) et elle est **co-écrite par des auteurs natifs ES et PT-BR**, qui écrivent leurs propres gags. Aucun lexique religieux réel : ni croix, ni fleur de lys, ni auréole, ni chasuble, ni reliques, ni psaumes.

Exemples : « Il est rappelé aux Locataires qu'il est interdit de faire sécher son linge sur les cils. » ; « Le Syndic décline toute responsabilité en cas de Réveil. » ; une épitaphe de visiteur dévoré : « Ici repose un optimiste. Il croyait que la Ronce dormait. »

### 6.3 Factions, peuples, personnages

- **Six factions** sans JcJ forcé : le Syndic (humour, marché, Annales), les Embaumeurs (respect du corps), les Prédicateurs (pronostics, tampon DÉMENTI), le Collège des Anatomistes (Bestiaire, Grimoire, Fiches de fabrication : le sigle est leur tampon), les Confréries, la Berceuse.
- **Trois Rives** d'origine, sans statistiques : les Salants (marins), les Cloutiers (bâtisseurs), les Lanterniers (gens de la nuit).
- **Personnages** : Nini Quenotte (arracheuse de dents qui ouvre les portes du Mur), Maître Anselme Toisé (syndic parfaitement réglementaire), Frère Tocsin (toujours tort sur la date), Ilario Burin (graveur du Bestiaire), Odile Sansommeil (Insomniaque qui n'a pas dormi depuis onze ans), Tobie Étai (Échafaudeur qui a monté son échafaudage avec les os de sa mère charpentière), Capitaine Amarre (mentor des Harponneuses), Vieille Bêche (mentor des Puisatiers), Baptiste Premier-Clou (le premier Locataire, dont le Creux presque vide clôt la quête).

![Odile Sansommeil, l'Insomniaque (exploration)](concept-art/03-odile-sansommeil-insomniaque.png)

*Odile (v1, œil fermé) : la mécanique du Contretemps mise en image sans un mot (intention pleine et intention en pointillé). Le bonnet de nuit est la règle ; la capuche de la key art est une erreur.*

### 6.4 Narration

| Acte | Niveaux | Titre | Régions | Fin d'acte | Disponible |
|---|---|---|---|---|---|
| I | 1-20 (gratuit) | **L'État des lieux** | Mâchoire, Barbe, Gorge | Boss **le Hoquet** ; histoire complète, sans cliffhanger | Accès anticipé |
| II | 20-30 | **La Lumière facturée** | Côtebasse, Main Ouverte | Boss **le Refrain sans bouche** | Accès anticipé |
| III | 30-40 | **Ce que rêve le dieu** | Œil Clos, Oreille, Ventre | Boss **la Nourrice** | Calendrier de l'auteur |
| Épilogue | 40 | **Les Abysses** | Abysses | Trois boss nommés, puis un par saison | Calendrier de l'auteur |

Environ 25 000 mots pour 1-30, 35 000 pour 1-40, écrits à la main ; une quête = un combat qui change quelque chose (escorte, obstruction, terrain qui bouge), jamais « tue 10 Quenottes ».

**Les Spasmes** (toutes les deux semaines) : un mutateur annoncé 7 jours avant traverse tous les Creux (Fièvre, Crampe, Hoquet, Frisson, Rêve lucide…). L'objectif coopératif est **normalisé par Locataire actif** et ne révèle que des fresques, des Feuillets, des toponymes, des vagues d'Accords ou des cosmétiques : **jamais une région ni un niveau.** Frère Tocsin publie un pronostic (« 71 % que la fresque reste muette ») ; si les joueurs réussissent, l'affiche reçoit le tampon **DÉMENTI**.

**L'histoire écrite par les joueurs** : Grimoire des Accords, Bestiaire canonique, toponymie (les 10 premiers groupes de la semaine sont gravés, le nommage est réservé aux comptes anciens vérifiés), Panthéon, épitaphes en grammaire fermée, cartes de visite de Creux en texte libre court et modéré.

---

## 7. Direction artistique

### 7.1 « L'enluminure rêvée »

1. Le monde doit avoir l'air **rêvé par un dieu** : riche, lumineux comme un vitrail civil, inquiétant comme un manuscrit qu'on ne devrait pas lire.
2. Le plateau doit avoir l'air **tracé par un humain** : net, vectoriel, sobre, d'une lisibilité absolue.
3. Les deux couches ne se mélangent jamais : **le Rêve est le décor, le Tracé est la règle.**

| Couche | Contenu | Production | Sigle | Règle |
|---|---|---|---|---|
| **Le Rêve** | Fonds, sols, Songes, personnages, illustrations | Généré par des modèles admis, normalisé par code | Œil fermé | Palette verrouillée, aucune couleur de signal, sol calme sous la grille |
| **Le Tracé** | Grille, intentions, plans alliés, Consignes, interface | Code vectoriel | Main outillée | Seul à utiliser les couleurs de signal ; toujours au-dessus ; jamais désactivé |

**Palette du Rêve** : 37 couleurs en 6 rampes (encre, ivoire d'os, cramoisi, vert de bile, bleu de veine, or). **Accents vifs** par classe jouable. **Couleurs de signal réservées au Tracé** : sarcelle `#2EC4B6` (allié), vermillon `#FF6B35` (ennemi, intention), violet `#9B7BFF` (Accord), toujours doublées d'une forme (socle rond ou losange, trait plein ou pointillé, I ou II).

**Le pouls lumineux** : pendant la Diastole, le Rêve se voile pour qu'on réfléchisse ; pendant la Systole, une lueur cramoisie pulse au rythme du cœur.

**Formes** : le corps du dieu est **architecture** (côtes en arcs-boutants, dents en tours, cils en forêt renversée) ; si un élément ressemble plus à un organe qu'à un bâtiment, il est rejeté. Locataires compacts, tête à 1/4,5 de la hauteur, outils démesurés. Isométrique 2:1, caméra fixe, deux vues dessinées (et des vues propres pour les accessoires asymétriques).

### 7.2 Le linter d'art (rejet automatique)

Pixels hors palette ; couleurs de signal dans le Rêve ; silhouette illisible à 48 px ; **trypophobie** ; **fausses lettres** ; anatomie défaillante ; distance de style ; organe, sang ; **liste noire religieuse** (croix, fleur de lys, auréole, chasuble…) ; **peau visible dans les plans larges** ; **archétypes bannis** (masque à bec, croisé, nonne, pilleur de tombes). La revue de distance compare aussi chaque écran clé à un corpus incluant les jeux de donjon gothiques (« Darkest Dungeon-like ») et les mondes-titans (« Xenoblade ») ; ces noms ne figurent jamais dans un prompt.

### 7.3 L'interface « la reliure »

Vélin ivoire, filets d'or, typographies sous licence libre (romain gravé pour les titres, humane lisible avec tous les accents). Six écrans clés : HUD de combat (frise du Battement, anneau-cœur de Diastole, Consignes actives des défenseurs en pictogrammes), Mur des Portes, rapport du matin, éditeur de Consignes, Bestiaire (pitié visible), Fiche de fabrication. **Le titre est composé typographiquement et tracé par code**, jamais généré.

### 7.4 Le concept art : ce qu'il montre, ce qu'il ne prouve pas

Onze images d'**exploration interne** ont été produites le 4 décembre 2026 (détail, prompts et critique : [04 Concept art](04-concept-art.md)). Elles ont été générées avec un modèle depuis **exclu de la production** (licence interdite aux clients destinés aux moins de 18 ans, à valider par un avocat) : **aucune n'est publiable ni réutilisable**. Elles valident la cohérence d'une méthode (planche de style + feuille de personnages en références) et plusieurs idées de mise en scène ; elles révèlent aussi un style qui tire vers la BD encrée générique et plusieurs violations de la bible.

| Image | Ce qu'elle valide | Ce qu'il faut corriger |
|---|---|---|
| 01 Key art | La cordée à hauteur d'épaule, le corps en architecture, les marqueurs au sol | Classes v1, capuche d'Odile, encre brun-gris |
| 02 Line-up | Quatre formes dominantes distinctes | **Caduque** : masque à bec, croque-mort, cage à fleur de lys |
| 03 Odile | Une règle mise en image sans un mot | — |
| 04 Tobie | Un costume décliné sur un autre visage | Cage-reliquaire remplacée par l'échafaudage |
| 05 Combat | L'idée des deux couches | Interface peinte, comptes faux, lisibilité non prouvée |
| 06 Carte | « Un corps = un continent » | **Corps exhibé** (crâne hurlant, jambes) : à refaire depuis un croquis abstrait |
| 07 Œil Clos | La meilleure atmosphère, les bulles-souvenirs | — |
| 08 Bestiaire | Créatures originales et lisibles | Croix, auréole, masse humanoïde |
| 09 Hub | Dents-tours, foule adulte, humour | Fausses lettres |
| 10-11 Mur des Portes | Tout le concept en un plan | Magenta et violet, ciel de paupière de peau |

![Région de l'Œil Clos (exploration)](concept-art/07-region-oeil-clos.png)

*L'Œil Clos (v1, œil fermé) : le corps devenu architecture, les bulles-souvenirs, la palette exacte de la bible.*

![La Mâchoire et l'Étal entre les dents (exploration)](concept-art/09-hub-la-machoire.png)

*Le hub de la Mâchoire (v1, œil fermé) : dents devenues tours, marché entre les dents, Syndic qui mesure un étal. Affiches à refaire par code (fausses lettres).*

![Tobie, l'Échafaudeur en devenir (exploration)](concept-art/04-tobie-chasse-reliquaire.png)

*Tobie (v1, œil fermé), encore en « Reliquaire » à cage : le ton (digne, tendre, un peu drôle) est juste ; le costume est remplacé par l'échafaudage d'os de la v2.*

![Carte du monde en portulan (exploration, à refaire)](concept-art/06-carte-du-monde-portulan.png)

*La carte (v1, œil fermé) est l'image qui viole le plus la bible : le dieu y est lisible comme une dépouille. Elle illustre pourquoi toute vue d'ensemble part désormais d'un croquis abstrait imposé.*

![Le Mur des Portes, premier jet (exploration)](concept-art/10-mur-des-portes-moment-signature.png)

*Premier jet du moment signature (v1, œil fermé) : porte fermée, d'où la retouche 11 placée en tête du §3.*

**Plan de reprise avant S2** (modèles admis uniquement) : (1) une vraie capture de combat à la taille de jeu, interface en SVG par code, testée en lecture chronométrée sur 20 joueurs ; (2) line-up v2 ; (3) key art v2 ; (4) Mur des Portes v2 (capsule Steam candidate) ; (5) bestiaire v2 ; (6) carte v2. Aucune image générée ne sort en public avant le **verrouillage de la DA en novembre 2027**.

### 7.5 Audio

Aucune voix générée, ni Suno ni Udio. **Le thème principal et le motif du battement sont commandés à un compositeur humain** dès la tranche verticale (1 500 à 3 000 €, ou 2 % du net pendant 24 mois), crédité et mis en avant (sigle main). Les couches adaptatives sont produites en code à partir de ses motifs (main outillée) : tempo du battement selon la Profondeur (48 à 96 BPM), T1 sur le « lub », T2 sur le « dub », un motif de cloches par Accord découvert. Les sons des Songes peuvent être générés (œil fermé). Les cris des personnages sont enregistrés par l'auteur et des proches. Mode streamer avec licence publique.

---

## 8. Le monde

### 8.1 Géographie

Le corps est couché sur le flanc, tête à l'est, dans une mer froide (environ 140 km). Dix régions canoniques :

| Région | Niveaux | Rôle | Disponible |
|---|---|---|---|
| **La Mâchoire** (Gencives, Langue, Palais, Port des Molaires) | 1-20 | Hub-port, Mur des Portes, Étal, zone gratuite | Accès anticipé |
| **La Barbe** | 6-16 | Forêt de poils blancs, boss sauvage le Barbier | Accès anticipé |
| **La Gorge** | 16-20 | Descente, boss de l'Acte I | Accès anticipé |
| **Côtebasse** | 20-30 | Ville dans les côtes, second hub, Galerie des Côtes | Accès anticipé (6 quartiers sur 12) |
| **La Main Ouverte** | événements | Panthéon, boss de monde, cérémonies | Accès anticipé (événements) |
| **L'Œil Clos**, **l'Oreille**, **le Ventre** | 28-40 | Acte III | Calendrier de l'auteur (cible EA + 4 mois) |
| **Les Abysses** | 40 | Boss nommés | Calendrier de l'auteur |
| **Le Cœur Arrêté** | — | Sommet de la saga | Scellé, après la 1.0 |

Chaque région a une mécanique de terrain propre ; seules celles de la Mâchoire (dents qui bougent) et de Côtebasse (rais de lumière taxée, qui réduisent un coût) sont dans le MVP. Aucune ne cache une intention.

### 8.2 Le Mur des Portes et les portes du monde

Une falaise d'os couverte de portes : nom du Creux et du bâtisseur, drapeau de langue, cote, réussite, durée, Profondeur, « jamais visité par toi », pulsation de Foyer, **lanterne allumée si le bâtisseur est connecté**. Filtres, vitrine hebdomadaire de 12 portes (au plus 2 de créateurs). Le bâtisseur peut **regarder** toute visite, **poser des pings** et **prendre un défenseur** pendant un Foyer ouvert (3 battements par salle), ce qui donne +20 % de butin et de Respect aux visiteurs. Chaque bâtisseur peut aussi percer une **porte de terrain** dans une région sauvage : le monde ouvert garde ses raisons d'exister (familles qu'on ne capture que là, récolte, boss sauvages, toponymie, portes cachées).

### 8.3 Format MMO

Shard unique mondial, canaux dynamiques par carte pondérés par langue, Confrérie et amis. MMO-léger : 2 hubs denses, combats instanciés mais visibles et rejoignables, petites régions, monde agrandi par paliers et jamais rétréci. **Conçu pour 3 000 connectés simultanés** (Mur en quartiers, boss de monde, files), et juste à 30 grâce au contenu asynchrone. Infrastructure prête pour ×5 le pic attendu, testée à ×10 avant toute annonce. **Fournées** mensuelles dans le même monde, jamais de serveur neuf.

### 8.4 Foyers publics

Les combats en cours pulsent ; on peut regarder ou rejoindre au battement suivant. **Fermés par défaut** pour les amis et la Confrérie, ouverts par défaut pour les groupes formés par l'outil ; Respect minimal réglable ; **vote d'exclusion** au battement suivant ; karma de perturbation lié aux signalements confirmés.

---

## 9. Progression

| Axe | Contenu |
|---|---|
| **Vertical, court** | Niveaux 1-40, niveau 40 en 10-12 semaines à 5 h par semaine, kit complet au niveau 30. Élan hors ligne, expérience ralentie optionnelle. Mise à niveau vers le bas pour jouer avec un proche. |
| **Équipement** | 6 emplacements (dont l'**Osselet**), 4 statistiques de base sous un budget par emplacement identique pour toutes les sources ; **traits combinables** en ensembles qui modifient des sorts (le terrain des optimiseurs) ; **objets nommés** lâchés par les boss, table publique, pitié à 15 victoires ; craft signé, Ajustage, Sertissage aux probabilités affichées, jamais destructeur. Jamais de Souffle ni de Pas sur l'équipement. |
| **Horizontal, à l'échelle du compte** | Bestiaire (60 familles × 10 niveaux), Profondeur du Creux (1-7), Respect (paliers), Bibliothèque de Consignes, Grimoire, Panthéon. |
| **Le Graal : les sept Osselets du Gisant** | Un socle garanti par la quête, des variantes lâchées par les boss des Abysses, table publique, pitié affichée (40 victoires en groupe, 80 en escouade solo). Réunir les sept socles donne le titre de **Main pleine**. |

---

## 10. Économie

**Doctrine** : libre mais blindée, conçue contre l'agent-botteur et contre la demande de monnaie, sans prison pour l'honnête.

| Monnaie | Nature | Sources |
|---|---|---|
| **Moelle** | Échangeable entre comptes au palier de confiance | Contenu de tranche ≥ 20 (Creux, régions, quêtes), ventes aux PNJ plafonnées |
| **Moelle liée** | Liée | **Tout** le contenu gratuit 1-20 et tout surplus au-delà des plafonds |
| **Loyers** | Liée | Son Creux (visiteurs uniques), doublons, quêtes de bâtisseur |
| *Aucune monnaie premium* | — | — |

- **Robinet mondial des Creux** : débit selon la cote (×1 à ×3), dégressif par Creux et par semaine ; **le propriétaire ne crée ni ne perd jamais de butin**. Au-delà de la cote 7, la moitié du butin est liée.
- **Plafond hebdomadaire de Moelle échangeable par humain vérifié** ; au-delà, rien n'est coupé : le surplus devient progression liée (Bestiaire, Respect, cosmétiques). La longue session du vétéran reste récompensée.
- **Puits** visés à 90-100 % des robinets : taxe de l'Étal, Bocaux de qualité, craft, Ajustage, Sertissage, charges du Syndic (puits de luxe satirique), voyages.
- **Métiers** à l'échelle du compte, avec mini-jeux de 20 secondes et jamais de récolte vide (Apothicairerie et Équarrissage au MVP).
- **Anti-collusion** : visiteurs uniques pondérés par l'ancienneté et le palier de confiance, **jamais de poids nul par appareil ou par réseau** (couples, colocations, cybercafés, IP partagées d'Amérique latine), rien pour sa Confrérie, graphe de visites, plafonds.
- **Anti-bot** : hypothèse du solveur client ; zone gratuite sans valeur échangeable ; plafond par humain vérifié ; Consignes masquées ; « mains absentes » ; restrictions fondées sur l'ancienneté, jamais sur le statut payant ; bandes de prix, séquestre, ordres de PNJ ; détection par graphe et revenu horaire, gel automatique et **décision humaine**. Ni captcha, ni QTE, ni prison.
- **Transparence** : rapport économique mensuel public (masse monétaire, robinets, puits, Gini, bans, taux de capture réels contre affichés).

---

## 11. Social

- **Un humain, un client, un Creux**, écrit dans la charte au jour 1. Le multi-compte n'apporte rien ; le mode escouade donne l'équipe dans un seul client.
- **Groupe** : outil local au shard avec filtres de tranche, langue et Respect, verrou de niveau, karma d'abandon. Objectif : un partenaire humain en moins de 2 minutes à l'heure de pointe.
- **Confréries** de 5 à 50 membres : Grand Creux où chaque membre signe une salle, quartier sur le Mur, intégration Discord, coffre journalisé.
- **Communication sans langue commune** : pings iconographiques (« je prends celui-ci », « attends mon T2 », « Accord ? ») ; **traduction du chat activée par défaut dans les groupes multilingues**, étiquetée œil fermé, original au survol.
- **Expression libre modérée** : chat, noms de Confrérie relus, cartes de visite de Creux (80 caractères, filtrées, signalables, désactivables). Ce qui est gravé à jamais reste sous grammaire.
- **Entraide** : Portiers qui accueillent les nouveaux, Bourse des services (après l'EA), prêt de Rêvés, jeu avec un proche.
- **Respect** : réputation de bâtisseur et de visiteur, jamais de pilori, débloque des paliers, jamais de la puissance.
- **Politique** : collective, par les Spasmes ; Assemblée des Locataires consultative (seuil de 70 %, tableau public « retenu / écarté / livré »).

---

## 12. Monétisation

### 12.1 Ce qui est vendu

| Offre | Prix TTC (FR) | Ouvre à l'accès anticipé |
|---|---|---|
| **La Mâchoire** | 0 €, illimité | Niveaux 1-20 et Acte I, 4 classes, capture, son Creux (Profondeurs 1-2), Creux de cote ≤ 4, **tout Creux reçu par lien une fois**, Rêvés et escouade, Foyers, Joutes non classées, Spasmes, Fournées, boss de monde |
| **Le Bail** | 6,99 €/mois ; 17,99 €/trimestre ; 59,99 €/an ; par humain, tous personnages ; prix régionaux (~4,49 € ES, 17,90 R$ BR, 3,99 $ LatAm) | **Niveaux 21-30**, Côtebasse ouverte, Profondeurs 3-5, toutes les cotes, Joutes classées, Confrérie et Grands Creux, Panthéon. Le reste arrive quand il existe, affiché sur une feuille de route sans date, jamais écrit comme un dû |
| **Bail offert** | Mêmes prix | Seul geste payant social |

À l'expiration d'un Bail, **le Creux reste entièrement jouable par les autres**, toutes Profondeurs, et continue de percevoir des Loyers ; seule son édition au-delà de la Profondeur 2 est gelée. L'Étal ne dépend jamais du Bail.

### 12.2 Ce qui n'est jamais vendu (charte publique)

Monnaie premium ; cosmétiques, décors, titres, emotes (tout se gagne) ; Moelle, Loyers, objets, captures, Osselets ; accélérateurs ; emplacements ; hasard payant ; jeton convertible Bail ↔ Moelle ; accès anticipé payant, pack fondateur, palier de soutien ; place au Panthéon ou nom gravé ; publicité ; rémunération des bâtisseurs en argent réel.

### 12.3 Pourquoi ce modèle, alors que l'étude favorise l'achat bas

L'étude place l'achat bas + abonnement optionnel devant (237 k€ de trésorerie à M24) et le F2P + abonnement derrière (51 k€). P3 prend volontairement l'autre famille parce que **son contenu, ce sont les joueurs** : chaque joueur gratuit est aussi du public pour les Creux des abonnés, et l'acquisition passe par un lien jouable sans compte. Le risque est assumé : sans boutique, tout se joue sur la **conversion** (cible 9 % des nouveaux joueurs, haut de la fourchette historique de 14 à 25 % de payants, **références de 2007 et 2011, contexte d'époque**). Si la bêta montre moins de 4 %, on teste avant l'EA un achat unique bas (9,99 €) pour les niveaux 21-30 ; après l'EA, plus aucun changement de modèle.

### 12.4 Seuils et projections [CALCUL sur hypothèses]

Net encaissé moyen ≈ **3,50 € par Bail et par mois** (TVA, Paddle ou Steam, remboursements, prix régionaux). **~430 Baux** couvrent les coûts fixes de l'EA ; **~1 000** paient en plus 2 000 € nets ; **12 000 à 20 000 Baux ≈ 42 000 à 70 000 € nets par mois**.

| Scénario | Nouveaux joueurs M1 | Conversion | Baux à M12 | Résultat mensuel à M12 | Trésorerie M24 (avec 2 000 €/mois au dev) |
|---|---:|---:|---:|---:|---:|
| Pessimiste | 6 000 | 5 % | ~190 | −580 € | −60 k€ |
| Central (plan survie) | 30 000 | 9 % | ~2 370 | +6 300 € | +114 k€ |
| Optimiste (plan pari) | 140 000 | 12 % | ~20 800 | +67 900 € | +1,57 M€ |

Le central exige déjà deux fois l'acquisition et 1,5 fois la conversion du scénario F2P + abonnement de l'étude : c'est ce que S1 et le Playtest doivent prouver. Chaque scénario est recalé sur l'entonnoir mesuré, et le plancher d'acquisition fixe est remplacé par le **K-factor mesuré** des liens.

### 12.5 Fin de vie, promise au jour 1

Durée minimale d'exploitation de 24 mois après l'EA, préavis de 90 jours, Baux remboursés au prorata, **serveur auto-hébergeable publié** et **export des Creux** (JSON, replays, Bestiaire).

---

## 13. Technique

| Couche | Choix | Plan B |
|---|---|---|
| Langage | TypeScript strict partout | — |
| Règles | `packages/rules` pur et déterministe (entiers, PRNG à graine, aucune I/O) : serveur, aperçu client, replays, certification, équilibrage, bots | — |
| Client | PixiJS v8 + UI en DOM ; vue tactique vectorielle ; Electron pour Steam | Phaser 4 ; Tauri |
| Serveur | SpacetimeDB (module TS), sous condition d'une réponse écrite sur la licence | Colyseus + Postgres |
| Certification | Worker dédié, triage glouton + IA de référence + MCTS sur les frontières | — |
| Paiement | Paddle (Merchant of Record) ; Steam pour les comptes Steam | Stripe Managed Payments |
| Télémétrie | Parquet + DuckDB interrogeable par agent | ClickHouse au-delà de 50 000 MAU |
| Hébergement | Hetzner (UE), Cloudflare, sauvegardes hors fournisseur, redéploiement sur machine nue testé chaque trimestre | — |

- **Un Creux est un document JSON** de 2 à 15 Ko, versionné et haché ; chaque changement de règles le migre et le re-certifie (une refonte majeure par semestre au plus).
- **Certification** : 150 à 400 combats par tranche ; la v1 sous-estimait le coût d'une visite (5-20 ms) : une IA de référence coûtera plutôt 100 ms à 1 s. Architecture à deux étages, **~3 h par nuit sur 8 cœurs** pour 1 500 publications [ESTIMATION à mesurer en T3], une AX102 dédiée à l'EA.
- **Coût par joueur** : ~0,02-0,03 € par joueur actif mensuel en infra marginale, **zéro génération IA au runtime** ; modération du chat en API budgétée à part.
- **Premier combat jouable en moins de 90 s depuis un lien**, moins de 20 Mo téléchargés.
- **Le serveur n'envoie jamais les Consignes brutes** au visiteur ; les Accords cachés sont résolus côté serveur.

---

## 14. Pipeline de production par agents

### 14.1 Le code

- **Monorepo** avec un `AGENTS.md` court par paquet ; **un oracle par module, écrit avant le module** (tests de propriétés, replays dorés, 40 Creux étalons, invariant de conservation de la Moelle, Playwright, `art-lint`, `provenance check`).
- **Rôles d'agents** : Architecte, Moteur, Serveur (Opus) ; Client, Atelier d'art, Scribe-données, Économiste, Sentinelle, Vigie (Sonnet) ; Banc d'essai, Greffier, Prédicateur (Haiku). **Les agents ne parlent jamais aux joueurs.**
- **Revue** : zones à deux clés réduites à l'argent et à la confiance (billing, économie, sanctions) ; le reste par oracles et revue d'agent ; revue du ressenti par l'auteur.
- **CI bloquante** : déterminisme multi-navigateurs, certification des étalons, linter d'art, provenance, taille du premier chargement, parcours critiques.

### 14.2 L'art

**L'IA fournit la matière, le code impose la forme, l'humain choisit.** Bible exécutable (`tokens.json`, `humeurs.yaml`, règles du linter) → planches maîtresses → LoRA de style par famille → briefs YAML → exploration → mise au propre → **sprite de production** (voie tranchée en S2b : **3D générée rendue en sprites**, la mieux notée de l'étude pour l'animation et l'équipement visible, ou pièces 2D riggées avec vues propres des accessoires asymétriques) → post-traitement déterministe (quantification, contour d'encre) → linter → revue humaine en lot (20-25 min par jour) → atlas → **registre de provenance** et Fiche de fabrication.

- **Liste blanche juridique** tranchée en semaine 2 de P0 : Z-Image et FLUX 3 Klein en priorité (poids ou LoRA réentraînables : le style survit à un retrait de modèle), Seedream et Recraft si leur licence passe ; **Nano Banana exclu** de la production tant qu'un avocat n'a pas validé l'usage pour un jeu PEGI 16 ; CI qui bloque tout asset citant un modèle non admis.
- **Grammaire de parties** : 3 corps × 3 têtes × 3 membres × 4 appendices × 5 motifs = 540 combinaisons par famille, assemblées par code sans nouvelle génération ; les mutations sont des combinaisons rares.
- **Coût MVP** : ~860 $ nominal, **~1 700 $ avec une réserve ×2** ; capacité de 600 à 900 assets finaux par mois en pointe, bornée par la revue humaine. Rigs : 15-30 min au début, 5-10 min en régime [ESTIMATION à mesurer].
- **Packs visuels commutables** (Rêve, hybride, Tracé) : le jeu référence des identifiants d'assets, jamais des fichiers. C'est l'assurance-vie de la voie.

---

## 15. Roadmap

### 15.1 Réestimation

La v1 estimait le MVP à 0,85 fois le MVP type de l'étude : c'était intenable. Réestimation module par module (détail dans la [partie 3, §5.1](03-production-business.md)) : **~4 460 sessions d'agent**, soit ~1,6 fois le MVP type après retraits (métiers sauf deux, Bourse des services, Bibliothèque notée, Nuits du Gisant, Époques, Profondeurs ≥ 6, mécaniques régionales hors Mâchoire et Côtebasse). À 3 agents × 35 sessions par semaine : ~43 semaines de développement, plus les itérations de ressenti. Confiance faible à moyenne.

### 15.2 Phases et portes

| Phase | Fenêtre | Livrable | Porte |
|---|---|---|---|
| **P0 Fondations** | déc. 2026 → févr. 2027 | S0 (statut du code, plafond), arbitrages de l'utilisateur, liste blanche juridique, noms, fausse page en pack Tracé | **G0** : branche A ou B choisie |
| **P1 Spikes** | mars → août 2027 | **S3** (sans art, en premier) → **S2** (panel) → **S2b** (sprite) → **S1 public en pack Tracé** → **S4** (agent-solveur) ; T1-T5 | **G1** : le pari tient-il ? |
| **P2 Tranche verticale** | sept. 2027 → janv. 2028 | Mâchoire partielle, 2 classes, FR et EN, thème musical ; **DA verrouillée en nov. 2027** ; page Steam ; alpha | G2 : 15 000 wishlists, J7 alpha ≥ 40 % |
| **P3 Production MVP** | févr. → sept. 2028 | Niveaux 1-30, 4 classes, 30 familles, 100 Antres, Joutes, boss de monde ; Steam Playtest ; Next Fest de juin | G3 : 50 000 wishlists (survie) ou 150 000 (pari) |
| **P4 Accès anticipé** | **octobre 2028** | Mâchoire gratuite + Bail 21-30 ; Grande Fournée | G4 à EA + 3 mois |
| **P4b Acte III** | nov. 2028 → févr. 2029 | Régions 30-40, Acte III (~800 sessions) | Livré quand prêt |
| **P5 Saisons** | à partir de mars 2029 | Abysses, Tambourineur, Rabatteur, Époques | G5 par saison |
| **P6 1.0** | 2030 | 6 classes, 1-40 + Abysses, 60 familles, 300 Antres | G6 |
| **P7 Mobile** | 2031 | Tablette puis téléphone, même serveur | G7 |

**Décision à G1 (31 août 2027)** : S1, S2 et S3 verts → GO P3 ; S3 rouge → plan B combat ; S1 rouge → le Creux devient secondaire et l'on compare honnêtement avec P1 et P2 ; S2 entre 20 et 35 % → pipeline hybride ; S2 au-delà de 35 % ou bras Tracé devant → pack Tracé ; S1 et S3 rouges → **NO-GO**.

### 15.3 Le temps de l'auteur

Budget hebdomadaire plafonné à **45 h** (37 h en spikes, ~40 h en production et à l'EA) : revue, ressenti, écriture (~1 000 à 1 200 mots par semaine), 100 Antres à l'EA (300 à la 1.0), revue d'art, communauté, devlog bimensuel, opérations (≤ 10 h à l'EA). **Shorts et Twitch : zéro avant G2.** Week-ends protégés par des astreintes automatiques (gels prolongés jusqu'au lundi, annoncés dans les CGU). Au-delà de 45 h pendant 3 semaines, on coupe du périmètre.

---

## 16. Lancement et audience

### 16.1 Le jeu satellite est la campagne

**« Le Creux à partager »** (juillet 2027, navigateur et Discord, sans compte, en **pack Tracé**) : visiter le Creux de l'auteur, construire le sien en 5 minutes, partager le lien. Chaque Creux partagé montre le replay de 20 s, le taux d'échec, et deux boutons : « Construis le tien », « Rejoins la liste ». Il ne ferme jamais ; ce qui y est créé s'importe dans le jeu complet.

### 16.2 Canaux et créateurs

Discord (canal primaire, écrit par l'auteur, bénévoles crédités), YouTube (devlog bimensuel, voix de l'auteur, timelapses), Shorts et Twitch après G2, Steam (page dès la DA verrouillée, Playtest en vagues, Next Fest), presse avec la page « Comment ce jeu est fait ». **Programme « Locataires d'honneur »** : liberté de critique, 20 % du net des Baux recrutés pendant 12 mois, porte dorée et défenseur pris en direct, Fournées animées.

### 16.3 International

FR d'abord pour la communauté ; **anglais complet à l'accès anticipé** (Steam, avis, presse) ; ES et PT-BR pour l'interface et l'Acte I à l'EA, quêtes complètes trois mois plus tard, humour co-écrit par des natifs ; Asie pas avant 2030.

### 16.4 Plan survie et plan pari

| | Plan survie | Plan pari |
|---|---|---|
| Objectif | ~2 400 Baux à M12 | 12 000 à 20 000 Baux, ~140 000 nouveaux joueurs au mois 1 |
| Activation | Par défaut | À G3 si wishlists ≥ 150 000, K-factor des liens ≥ 0,3, J7 Playtest ≥ 45 % |
| Lancement | Fournée avec 20 créateurs | **Grande Fournée** : 30 créateurs en 4 langues, boss de monde à deux horaires la première semaine, tournoi des Confréries |
| Langues | FR, EN complets ; ES, PT-BR interface et Acte I | Quêtes ES et PT-BR complètes dès l'EA |
| Infrastructure | ×5 (2 000-5 000 simultanés) | Testée à 20 000 simultanés |
| Modération | Bénévoles, renfort au-delà de 5 000 MAU | Prestataire pré-contractualisé activable en 48 h dès 20 000 MAU |

**Entonnoir du pari** [ESTIMATION] : 150 000 wishlists × 35 % ≈ 52 000 joueurs ; créateurs ≈ 27 000 ; liens de Creux (K = 0,3, ×1,4) ≈ 110 000 ; web direct et Amérique latine ≈ 30 000 ; total ≈ 140 000. Chaque hypothèse est mesurée avant G3 ; si l'une tombe, on reste en plan survie sans avoir rien dépensé du plan pari.

---

## 17. Communication sur l'IA

### 17.1 La phrase-mère

> **« Chaque donjon de ce monde est agencé et programmé par un humain. Ce que rêve le dieu, une machine le rêve pour lui. »**

### 17.2 Trois sigles

| **Œil fermé** (produit par machine) | **Main outillée** (conçu et validé par un humain, exécuté en partie par des agents) | **Main** (fait par un humain) |
|---|---|---|
| Illustrations et sprites des Songes et des classes ; décors ; illustrations des Spasmes ; icônes ; sons des Songes ; traduction du chat ; visuels marketing | Code, interface, couche tactique ; règles et équilibrage ; traductions (brouillon machine réécrit par un natif) ; rapports et pronostics (gabarits) ; couches musicales adaptatives ; logo typographique | Chaque Creux ; chaque Antre de l'auteur ; textes de l'auteur ; thème principal du compositeur ; cris enregistrés ; noms choisis par les joueurs |

Dans le doute, le sigle le plus « machine » l'emporte ; un asset retouché par code garde l'œil fermé ; une tierce personne hostile à l'IA relit la frontière avant la page Steam. Chaque sigle ouvre une **Fiche de fabrication** (modèle, date, références, retouches par code, validateur) ; aucune retouche manuelle n'est promise.

### 17.3 Règles

Ordre du message : le jeu, puis les humains, puis la machine qui rêve. Jamais « fait par l'IA », « 100 % IA », « prouesse technique ». **Aucune image générée publique avant le verrouillage de la DA.** Zéro texte, voix ou image générés face à la communauté hors de la frontière. L'IA mise en avant là où elle sert le joueur : certification, équilibrage publié, anti-bot avec appel humain. Le temps humain se montre (timelapses, séances du compositeur). Un asset non marqué découvert est corrigé publiquement sous 48 h, avec remerciement nominatif. Option « Fonds des mains » à G4 : 5 % du net pour des commandes à des artistes humains crédités, annoncée seulement si les moyens existent.

### 17.4 Déclaration Steam (brouillon anglais)

> **Pre-generated content.** The creatures, landscapes, map tiles, event illustrations, bestiary portraits, relic icons and marketing visuals of this game are generated with image models from a published list, then color-locked, outlined and animated by code, and approved by the author. Creature sounds and ambiences are also generated. In game, every generated element carries a "closed eye" mark and a public production sheet. The game's code, interface, adaptive music layers and translation drafts are produced with AI coding and language assistants under human design and review, and are marked "tooled hand". **No voice is AI-generated. The main theme is composed by a human composer. Story texts are written by the author.** Every dungeon in this world is laid out and programmed by a human: a player or the author.
> **Live-generated content.** In-game chat translation (optional, labeled, original text always available). Nothing else.

---

## 18. Juridique

- **Structure** : micro-entreprise en préproduction, SASU avant de dépasser le plafond ; Paddle en Merchant of Record (TVA mondiale, fraude).
- **Chaîne de droits sur le code** : production sous **Commercial Terms** Anthropic (les CGU grand public sont non commerciales dans l'EEE) : bloquant S0.
- **Liste blanche des modèles** : offre payante uniquement, pas d'exclusion de l'UE (Hunyuan3D exclu), **pas de restriction aux moins de 18 ans** (Nano Banana exclu tant que non validé), ni Suno ni Udio, aucune voix, poids ouverts préférés, entraînement sur nos entrées désactivé, redistribution permise pour le serveur de fin de vie.
- **Propriété intellectuelle** : univers, noms, classes et lexique 100 % originaux ; liste noire des termes de l'installé et du couple 6/3 ; revue de distance (installé, jeux de donjon gothiques, mondes-titans, archétypes bannis) ; zéro mention de l'installé, jamais « successeur de » (le vrai risque français est le **parasitisme**). Les assets générés ne sont probablement pas protégeables : défense par la marque (INPI avant toute annonce, EUIPO à G4), le serveur fermé, le parasitisme, le logo typographique, le registre de provenance.
- **CGU et CGV** : licence non exclusive sur les Creux avec mention du pseudonyme, aucune rémunération, noms gravés effaçables (« un Locataire »), sanctions définitives validées par un humain, résiliation simple du Bail, prolongation automatique après panne, durée minimale de 24 mois, **gels prolongés jusqu'au lundi le week-end**, feuille de route jamais écrite comme un dû.
- **RGPD** : bases légales documentées, conservation (chat 30-90 jours, replays 30 jours sauf épinglés), art. 22 (sanction humaine), AIPD, notification CNIL testée ; fal ne reçoit aucune donnée de joueur.
- **DSA** : point de contact, notification et action sur chaque porte, message et nom, exposé des motifs, appel humain sous 7 jours.
- **PEGI 16**, aucun objet aléatoire payant, AI Act art. 50 sans obligation (aucun PNJ conversationnel, aucune génération en direct hors traduction de chat étiquetée), loi brésilienne 15.211 (réglages protecteurs par défaut).
- **Checklist J-90** avant l'EA (code sous Commercial Terms, provenance complète, marque, charte publiée, CGU, résiliation testée, DSA, déclaration Steam cohérente avec les Fiches, revue de distance par un tiers, licences musicales).

---

## 19. KPIs et garde-fous

| Domaine | KPI clés (cible / alerte) |
|---|---|
| **Acquisition** | Lien de Creux → premier combat ≥ 60 % / < 40 % ; premier combat < 90 s ; tutoriel fini ≥ 75 % ; part des visites venant de liens ≥ 40 % ; **K-factor mesuré** |
| **Rétention** | Gratuits : J1 35-40 %, J7 15-20 %, J30 7-10 % ; Bail : J7 ≥ 45 %, J30 ≥ 25-30 % ; simultanés M2/M1 ≥ 50 % |
| **Création** | Bâtisseurs actifs ≥ 15 % / < 8 % ; Creux certifiés ≥ 70 % ; certification d'une première publication < 10 min ; top 1 % des Creux ≤ 40 % des visites ; ≥ 3 visiteurs humains en 7 jours après publication |
| **Combat** | Attente en groupe < 10 % ; Diastoles closes par le minuteur < 15 % ; salle 3-5 min ; ≥ 1 Accord spontané par combat ; **messages de chat par combat** ; winrate par classe 45-55 % ; Rêvé < humain moyen |
| **Économie et anti-bot** | Puits/robinets 0,90-1,00 ; inflation 0 à +2 %/mois ; conservation exacte ; revenu horaire ≤ 1,5 × la médiane ; red team ≤ 1,3 × l'honnête ; gels traités à temps (semaine) ; appels gagnés < 2 % |
| **Monétisation** | Conversion à vie ≥ 9 % / < 5 % ; Mâchoire → Bail à J30 ≥ 8 % ; churn des Baux ≤ 15 % / > 20 % ; net par Bail ≥ 3,40 € ; Baux ≥ 2 000 à EA + 3 / < 430 |
| **IA et image** | Rejet S2 ≤ 20 % ; avis négatifs citant l'IA < 15 % des négatifs ; dégoût < 15 % (18-25 ans compris) ; mot « slop » suivi chaque semaine |
| **Auteur** | ≤ 45 h par semaine ; opérations ≤ 10 h ; ≥ 1,5 jour sans travail par semaine |

---

## 20. Risques

| # | Risque | P × I | Parade principale | Déclencheur |
|---|---|---:|---|---|
| R1 | Rejet de la DA générée | 4 × 5 = **20** | Trois sigles, aucune image publique avant la DA verrouillée, S2 hors Discord, bascule hybride ou Tracé | Rejet > 20 % |
| R2 | Pas assez de bâtisseurs | 4 × 5 = **20** | Creux automatique, créer = réarranger, Antres d'amorçage, vitrine, Panthéon | < 15 % en S1, < 8 % à l'EA |
| R8 | Épuisement de l'auteur | 4 × 5 = **20** | Budget-temps de 45 h, 100 Antres, zones à deux clés réduites, astreintes, bénévoles | > 45 h pendant 3 semaines |
| R18 | Trésorerie personnelle (22 mois) | 4 × 5 = **20** | Branche A d'abord, ~72 k€ identifiés avant G1 pour la branche B, FAJV, portes de sortie | < 6 mois de trésorerie à une porte |
| R14 | Modèle interdit aux moins de 18 ans au cœur du pipeline | 4 × 4 = 16 | Liste blanche juridique en semaine 2, CI, LoRA sur poids ouverts | Avis juridique |
| R27 | Coût Claude non borné | 4 × 4 = 16 | S0 en semaine 1, deux branches, MVP réductible | Prix Team inconnu à G0 |
| R4 | Collusion et Creux-fermes | 3 × 5 = 15 | Robinet par cote observée, dégressivité, Loyers liés, graphe, red team | > 1,3 × l'honnête |
| R26 | Solveur client | 5 × 3 = 15 | Zone gratuite sans valeur échangeable, plafond par humain vérifié, butin haut lié, Consignes masquées | Revenu échangeable anormal |
| R9 | Conversion trop faible sans boutique | 3 × 5 = 15 | Frontière gratuite nette, Bail offert, achat bas testé avant l'EA | < 4 % en bêta |
| R3 | Battement non plaisant ou peu convivial | 3 × 4 = 12 | S3 en premier, Diastole à 40 s, mode entre amis, plan B | Plaisir < +1, chat en baisse |
| R19 | Cadavre repoussant (images, mots, trypophobie) | 4 × 3 = 12 | Croquis abstraits, aucune peau en plan large, noms adoucis, test 18-25 ans | > 15 % de dégoût |
| R20 | Étiquettes « Clash » et « Darkest Dungeon-like » | 3 × 4 = 12 | Première image = cordée en combat, interdit d'archétypes, style vitrail, accents vifs | > 10 % de commentaires |
| R28 | MVP encore sous-estimé | 3 × 4 = 12 | Tableau module par module, oracles, réduction préparée | Écart > 20 % mi-P3 |
| R11 | Nom peu cherchable ou indisponible | 4 × 3 = 12 | 5 noms inventés testés, dépôt avant annonce | Conflit ou SERP saturée |

Registre complet (28 risques) : [partie 3, §13](03-production-business.md).

---

## 21. Écart au cadrage et décisions demandées à l'utilisateur

Le cadrage impose « aucune ressource hors abonnement Claude ». **GISANT ne tient pas dans ce cadrage au niveau du pari**, et nous le disons en tête plutôt qu'en note :

| Entorse | Montant [ESTIMATION] |
|---|---|
| Statut commercial du code (offre Team au prix inconnu, ou API) | Team [À VÉRIFIER] ; API ~25 000 à 36 000 $ pour le MVP |
| Génération fal | ~1 700 $ sur le MVP, 60-120 $/mois ensuite |
| Serveurs, stockage, CDN | 40-80 €/mois en spikes ; 650-800 €/mois à l'EA |
| Trésorerie de vie jusqu'à l'EA (22 mois) | ~44 000 € |
| Juridique et administratif | 2 000 à 4 500 € |
| Humains payés (compositeur, relecteurs EN/ES/PT-BR, co-auteurs d'humour, panel) | 5 000 à 9 000 € |
| Modération à l'échelle | 0 € sous 20 000 MAU ; 1 500-6 000 €/mois au-delà |

**Décisions demandées** :
1. **Choisir la branche** : A (dans le cadrage : spikes et satellite, ~4 000 € hors abonnement, aucune trésorerie de vie engagée, décision à G1) ou B (pari complet : ~72 000 € avant l'EA, hors budget Claude).
2. **Accepter le passage du code sous Commercial Terms** (Team ou API), seule façon d'avoir une chaîne de droits propre.
3. **Accepter des humains payés** là où ils protègent le plus contre l'étiquette « slop » : le compositeur et les relecteurs natifs.
4. **Valider le principe de bascule** : si S2 dépasse 20 % de rejet, P3 passe en hybride ; au-delà de 35 %, en pack Tracé, sans changer le jeu.

**Recommandation** : branche A dès décembre 2026. Elle teste les quatre risques à 20 pour ~4 000 € et ne promet rien en public avant G1.

---

## Annexe A : Réponses aux critiques

Deux revues ont été reçues : l'**avocat des joueurs** (31 points dont 5 bloquants) et le **juré faisabilité** (26 points dont 5 bloquants). Tous les points bloquants et majeurs ont été traités dans les documents 01 à 04. Les rejets, partiels ou complets, sont justifiés.

### A.1 Avocat des joueurs

| # | Gravité | Critique | Réponse | Statut | Où |
|---|---|---|---|---|---|
| 1 | Bloquant | La voie IA va contre le rejet de niveau 1 ; seuil de bascule à 35 % ; test sur des publics favorables ; images IA publiques avant la DA verrouillée | Seuil abaissé à **20 %** ; panel dont la moitié recrutée **hors Discord** ; rejet mesuré sur une **intention d'achat simulée** (on ne peut pas mesurer sur des payants avant que le jeu existe) ; 4 bras dont hybride et code ; **fausse page et S1 en pack Tracé** ; aucune image générée publique avant nov. 2027. La voie IA elle-même est maintenue : c'est la voie imposée à cette proposition par le cadrage, et nous la traitons comme le risque n°1 | Accepté (partiel sur « payants ») | 02 §0, §13 ; 03 §8.1-8.2 ; 01 §22 |
| 2 | Bloquant | Le sigle « main » est revendiqué sur des éléments où l'IA a contribué ; slogan non vérifiable ; « aucune image IA dans un Creux » contradictoire | **Trois sigles** (œil fermé, main outillée, main) ; « dans le doute, le plus machine l'emporte » ; slogan « **agencé et programmé** par un humain » ; phrase contradictoire supprimée ; déclaration Steam corrigée | Accepté | 01 §2, §21 ; 02 §9 ; 03 §9 |
| 3 | Bloquant | Risque « Darkest Dungeon-like » non traité (masque à bec, pilleur de tombes, croisé, BD encrée) ; Xenoblade | Classes refaites (**Puisatier, Harponneuse, Échafaudeur**, Insomniaque) avec **interdit d'archétypes** ; DD et Xenoblade ajoutés à la revue de distance ; style poussé vers le vitrail réel ; linter « archétypes » | Accepté | 01 §7 ; 02 §7.1, §10.10, §10.12 ; 03 §3.4 ; 04 §5 |
| 4 | Bloquant | L'anti-bot ne tient pas contre un agent qui pilote le moteur client | Hypothèse du solveur posée ; **zone gratuite sans valeur échangeable** ; **plafond par humain vérifié** ; nommage réservé aux comptes de confiance avec délai humain ; butin de haute cote lié à 50 % ; Consignes masquées ; red team S4 avec agent-solveur ; « un humain hésite » rétrogradé en signal faible | Accepté | 01 §14.1, §14.6, §11.1 ; 03 §4.2 |
| 5 | Bloquant | Le Bail vend 21-40, Ventre et Abysses qui n'existent pas ; contenu ouvert par objectifs mondiaux en nombres absolus | Le Bail ne vend que **21-30** et ce qui existe ; feuille de route sans date, jamais écrite comme un dû ; **aucune région ni niveau ouvert par un objectif mondial** ; objectifs normalisés par Locataire actif et réservés au lore, aux cosmétiques, aux toponymes | Accepté | 01 §10.1, §12.5, §16 ; 02 §8.3 ; 03 §6.1 |
| 6 | Majeur | Le GDD et la bible décrivent deux jeux | **01 source unique** des règles, nombres et noms ; tables de 02 réalignées et déclarées générées depuis `packages/content` ; actes, boss, antagoniste, bestiaire, sorts, Spasmes, ouverture du Ventre et proportions unifiés ; constantes au §23 | Accepté (pas de fusion littérale des fichiers : la séparation règles / visuel est gardée, ce dossier consolide) | 01 §8.2, §10.5, §12, §23 ; 02 §7, §8 |
| 7 | Majeur | Règles de combat contradictoires (Veilleuse, Rêve lucide, +1 Souffle, Garde de Rêvé, 4 contre 6) | Sort *Veilleuse* de 02 supprimé ; Rêve lucide = Présage sans temps ; terrains et Songes ne font que **réduire un coût** ; exemple solo corrigé ; **4 intrus / 6 défenseurs** distingués ; tests de propriétés des interdits | Accepté | 01 §5, §20, §23 ; 02 §4.2, §7.3 |
| 8 | Majeur | L'antagoniste porte la thèse anti-IA | La Nourrice veut seulement que le dieu dorme ; elle **endort des Creux** ; quête des « Portes endormies » qui fait lire la vie sociale du Mur, pas traquer la machine | Accepté | 02 §2.2, §5, §6, §8.2 |
| 9 | Majeur | Pas de jeu d'équipe dans un seul client ; collectionneurs solo exclus | **Mode escouade** (on pilote ses Rêvés) ; voie solo vers chaque Osselet (pitié ×2) ; Profondeurs 6-7 et Abysses en escouade (butin ×0,6) | Accepté | 01 §8.5, §9.2, §10.4 |
| 10 | Majeur | Diastole de 25 s trop courte ; convivialité | **40 s + 120 s** par défaut, option vive, option « entre amis » sans minuteur ; S3 mesure le chat par combat ; Atlas Reactor cité honnêtement. Le Battement simultané reste le pari distinctif de P3 | Accepté | 01 §5.3, §5.17, §18.2, §22 |
| 11 | Majeur | Pas de JcJ au lancement ; Joutes = devinette | **Joutes 2v2 et 3v3 dès l'EA**, cases visibles et temps cachés ; feuille de route JcJ sans date | Accepté | 01 §11, §15 |
| 12 | Majeur | Foyers ouverts par défaut, perturbateurs | Fermés par défaut entre amis ; Respect minimal ; vote d'exclusion ; karma de perturbation | Accepté | 01 §12.4 |
| 13 | Majeur | Le Mur des Portes est un navigateur de serveurs ; bâtisseur absent | Bâtisseur **présent** (spectateur, pings, **prise d'un défenseur** en direct) ; **portes de terrain** dans le monde ; raisons d'exister du monde ouvert | Accepté | 01 §12.3 |
| 14 | Majeur | Lexique catholique, fleur de lys, croix, auréole | Couche liturgique retirée (Osselets, Refrain, Tambourineur, Chambre du Battement…) ; liste noire du linter ; relecture du lexique par des natifs ES et BR croyants avant S2 | Accepté | 01 §7, §10.4, §20 ; 02 §1, §10.10 |
| 15 | Majeur | Corps exhibé dans les images ; dégoût sous-coté | R19 relevé à **P = 4** ; croquis abstrait imposé ; aucune peau en plan large ; test 18-25 ans ; Parasites → **Songes**, Sangsue retirée. **Partiel** : les noms de régions anatomiques (Ventre, Gorge) sont gardés, car le monde-corps est le concept ; la critique demandait des noms de classes et de créatures moins répulsifs, ce qui est fait | Accepté (partiel) | 02 §0, §10.10 ; 03 §13 ; 04 §5 |
| 16 | Majeur | L'ambition se dégonfle ; pas de plan pour le pari | **Plan pari distinct** (leviers, porte d'activation, entonnoir chiffré) ; design dimensionné pour **3 000 simultanés** avec repli à 30 | Accepté | 01 §12.2 ; 03 §8.8 |
| 17 | Majeur | Anglais seulement en 2029 | **Anglais complet à l'EA** (interface, encyclopédie, Actes I-II) | Accepté | 01 §12.2 ; 03 §8.5 |
| 18 | Majeur | Capture = grind de consommables, gacha < 1 %, rareté mondiale | Bocal simple gratuit ; **pitié sur les tentatives** (60) ; coût publié en heures (plafond cible 10 h) ; raretés mondiales interdites ; seuil d'alerte | Accepté | 01 §8.3, §20 |
| 19 | Majeur | Restrictions qui punissent l'honnête (grappe réseau, plafonds à 3 h) | Poids par graphe et palier de confiance, **jamais nul par réseau** ; surplus **converti** en progression liée | Accepté | 01 §14.2, §14.5 ; 03 §4.2-4.3 |
| 20 | Majeur | Bail qui prend l'œuvre en otage, Étal payant, liens limités | Creux **entièrement jouable** après expiration ; Étal par ancienneté et confiance ; **tout lien jouable une fois** gratuitement | Accepté | 01 §16 ; 03 §6.1 |
| 21 | Majeur | Jargon (60 termes, collisions Rêves/Rêvés, famille Veille, Bail) ; tutoriel surchargé | **15 termes** avant le niveau 10 ; Rêves → **Loyers**, Veille → **Cernes**, Veilleuse → Chandelière, Acte I → **L'État des lieux** ; Creux et Consignes étalés sur la première heure | Accepté | 01 §17 ; annexe B |
| 22 | Majeur | Pas d'humour libre ; satire intraduisible ; ton trop sombre | Ton **40 % absurde et satirique** ; co-auteurs natifs ; chat, noms de Confrérie et cartes de visite de Creux libres et modérés | Accepté | 01 §13.4 ; 02 §3 |
| 23 | Majeur | Musique sous-investie | **Thème et motif commandés à un compositeur humain** dès la tranche verticale, crédités | Accepté | 02 §12 ; 03 §7.2 |
| 24 | Majeur | Concept art ni montrable ni rassurant | Plan de reprise : vraie capture de combat à la taille de jeu et test de lecture sur 20 joueurs ; accents vifs. Les images n'ont **pas** été régénérées dans ce dossier (le modèle utilisé est exclu de la production et le budget de générations de ce tour était épuisé) | Accepté (exécution au spike S2) | 04 §5 ; 02 §10.12 |
| 25 | Majeur | Découvertes captées par les plus organisés | Vagues par Spasme, région et langue ; **10 premiers groupes** gravés ; nommage par comptes anciens ; conditions contextuelles | Accepté | 01 §11.1 |
| 26 | Majeur | Cadrage « aucune ressource » non tenu ; modération solo irréaliste | Écart au cadrage **en tête**, avec deux branches ; barème de modération **indexé sur les MAU** ; bénévoles crédités dès l'EA ; prestataire activable en 48 h | Accepté | 03 §0.1, §11.4 ; dossier §21 |
| 27 | Mineur | Paramètres anti-abus divergents | Tableau unique de **constantes versionnées** | Accepté | 01 §23 |
| 28 | Mineur | Classes « grises » ; pas de combat de foule | **Harponneuse** (dégâts spectaculaires) ; **boss de monde en arènes de 4 reliées**. Les combats à 8 ne sont pas adoptés : au-delà de 4 personnages à planifier, le temps mort revient (étude, combat multijoueur §C) | Accepté (partiel) | 01 §7, §11 |
| 29 | Mineur | Frisson du drop disparu, theorycraft pauvre | **Objets nommés** de boss (table publique, pitié) et **traits combinables** en ensembles | Accepté | 01 §10.2 |
| 30 | Mineur | Nuits IA contre IA ; Consignes à programmer ; traduction désactivée | Nuits = mode secondaire ; **Consignes préconçues nommées** ; traduction **activée par défaut** dans les groupes multilingues | Accepté | 01 §11, §13.4, §17.2 |
| 31 | Mineur | Nom morbide, sans alternative | Liste courte de **5 noms inventés** testés sur la fausse page avant toute annonce ; GISANT reste nom de travail | Accepté | 03 §8.2 |

### A.2 Juré faisabilité

| # | Gravité | Critique | Réponse | Statut | Où |
|---|---|---|---|---|---|
| 1 | Bloquant | Six entorses au cadrage, pas une | **Toutes listées** (E1 à E7) et soumises à l'utilisateur ; branche A dans le cadrage proposée d'abord | Accepté | 03 §0.1 ; dossier §21 |
| 2 | Bloquant | Poste Claude à 185 € = plan grand public ; Team inconnu ; API à 15-50 k$ | Ligne de 185 € retirée ; **deux branches** (Team au prix à vérifier, API à ~25-36 k$) ; **S0 avant toute roadmap ferme** ; MVP réductible si API | Accepté | 03 §0, §7.1 |
| 3 | Bloquant | MVP sous-estimé d'un facteur ~2 ; EA en avril 2028 irréaliste | **Tableau module par module** (~4 460 sessions, ~1,6 × le MVP type après retraits) ; retraits (métiers, Bourse, Bibliothèque, Nuits, Époques, Profondeurs ≥ 6) ; **EA repoussé à octobre 2028**. **Partiel** : Electron gardé (cadrage PC et Steam, ~60 sessions) ; ES et PT-BR gardés pour l'interface et l'Acte I (contenu largement sans texte, thèse Amérique latine), quêtes complètes à EA + 3 mois ; FR et EN complets | Accepté (partiel) | 03 §5.1-5.2 |
| 4 | Bloquant | Nano Banana peut-être interdit (moins de 18 ans), pas de LoRA | **Exclu de la production** jusqu'à validation juridique en semaine 2 ; pipeline reconstruit sur Z-Image et FLUX 3 Klein (LoRA) ; CI qui bloque ; S2 refait avec des modèles admis | Accepté | 02 §11.2 ; 03 §10.4 ; 04 en tête |
| 5 | Bloquant | Budget-temps de l'auteur intenable (55-70 h) | **Budget hebdomadaire chiffré par phase**, plafond 45 h ; **100 Antres** à l'EA ; Shorts et Twitch à zéro avant G2 ; zones à deux clés réduites au billing et à l'économie ; astreintes du week-end (gels prolongés jusqu'au lundi, dans les CGU) | Accepté | 03 §3.4, §3.6 |
| 6 | Majeur | Certification sous-dimensionnée (×12, coût par visite, refonte, Spasmes) | IC **par tranche** ; coût réaliste (100 ms-1 s) et architecture à deux étages ; mesure en T3 ; **paie sur la réussite humaine observée** ; Spasmes : re-cote sur échantillon et plafond ×1,0 ; une refonte par semestre | Accepté | 03 §1.4 ; 01 §9.5 |
| 7 | Majeur | Moteur client + Consignes visibles = solveur trivial | **Consignes masquées par défaut** ; économie conçue avec solveurs supposés ; red team avec solveur client | Accepté | 01 §6.3, §14.6 |
| 8 | Majeur | Contenu de base contradictoire entre 01 et 02 ; mécaniques régionales non chiffrées | Source unique ; tables réalignées ; **mécaniques régionales hors MVP** sauf Mâchoire et Côtebasse (chiffrées) ; Pénombre retirée | Accepté | 01 §12.1 ; 02 §4.2, §7 |
| 9 | Majeur | Bail 21-40 sans contenu ; dates d'ouverture du Ventre multiples ; 30-40 non chiffré | Bail 21-30 ; une seule logique (calendrier de l'auteur, cible EA + 4 mois) ; **P4b Acte III chiffré** (~800 sessions). Baisse du prix non retenue : le Bail donne accès, dès l'EA, à un contenu qui ne s'épuise pas (les Creux des autres, Profondeurs, Joutes, Panthéon) | Accepté (prix inchangé) | 01 §16 ; 03 §5.2, §6.1 |
| 10 | Majeur | 2D raster + rigs = voie la moins bien notée ; découpe et miroir problématiques ; 2 min par rig | **Spike S2b** : voie 3D → sprites contre pièces 2D contre code, à la taille de jeu ; vues propres des accessoires asymétriques ; rigs réestimés (15-30 min puis 5-10) ; DA verrouillée sur le résultat | Accepté | 02 §11.3 ; 03 §5.4 |
| 11 | Majeur | « Main » sur du contenu d'agents ; « No music is AI-generated » | Trois sigles ; déclaration Steam réécrite ; compositeur humain ; relecture de la frontière par un tiers hostile | Accepté | 02 §9 ; 03 §9 |
| 12 | Majeur | Retouches humaines promises sans compétence de dessin | Compétence de dessin supposée nulle ; logo typographique par code ; promesses de retouche **retirées** des Fiches et de la checklist | Accepté | 02 §9.3-9.4 ; 03 §9.3, §10.3, §10.8 |
| 13 | Majeur | S1 public avec des assets IA non stabilisés | S1 en **pack Tracé** ; bascule après le verrouillage de la DA et S2 | Accepté | 03 §8.1 |
| 14 | Majeur | P1 surchargé | **S3 d'abord** sur prototype minimal ; S1 ensuite ; T6-T8 en P2 ; P1 allongé à 26 semaines | Accepté | 03 §5.4 |
| 15 | Majeur | Seul l'optimiste atteint l'ambition ; hypothèses fragiles ; pas d'anglais | Scénarios liés à l'entonnoir mesuré ; **anglais à l'EA** chiffré ; plancher fixe remplacé par le **K-factor mesuré** ; références de conversion étiquetées « contexte d'époque » | Accepté | 03 §6.3, §6.5, §8.5 |
| 16 | Majeur | Scénario optimiste exploité par une personne | **Prestataire pré-contractualisé** activable en 48 h dès 20 000 MAU ; coûts variables par tranche de MAU | Accepté | 03 §11.4 ; §8.8 |
| 17 | Majeur | Souffle 6 / Pas 3 = valeurs emblématiques de l'installé | **Souffle 5 / Pas 4** ; le couple 6/3 en liste noire de la revue de distance | Accepté | 01 §5.4, §23 ; 03 §3.4 |
| 18 | Mineur | Protocole S2 incohérent, seuils non sourcés, pas de bras sans IA | Protocole **unifié** (panel 200 par bras, fausse page 1 800 par variante pour le comportement) ; **bras hybride et code** ; seuils présentés comme **hypothèses** | Accepté | 02 §13 ; 03 §8.2 |
| 19 | Mineur | Seuils économiques divergents | GD aligné sur 03 (~430, ~1 000, 42-70 k€) | Accepté | 01 §16, §23 |
| 20 | Mineur | Modération Haiku sur crédits grand public | **Budgétée à part** en API sous Commercial Terms | Accepté | 03 §1.6, §7.1, §14 |
| 21 | Mineur | Accessibilité non chiffrée | « Chair apaisée » en **variante de shader** ; les options sont chiffrées dans les modules UI et client du tableau de réestimation | Accepté | 01 §18.3 ; 03 §5.1 |
| 22 | Mineur | Musique en code par un non-musicien ; plan audio flou | Compositeur commandé ; musique en code réduite aux couches adaptatives | Accepté | 02 §12 |
| 23 | Mineur | Spasmes hebdomadaires à 15 min d'auteur | **Toutes les deux semaines**, mutateurs réutilisés, 30-45 min d'auteur ; aucun contenu de progression livré par un Spasme | Accepté | 01 §12.5 ; 02 §8.3 |
| 24 | Mineur | Petites incohérences (Mo, niveau d'Étal, décertification) | Tableau des constantes | Accepté | 01 §23 |
| 25 | Mineur | Chiffres non sourcés (−53 %, 5-20 ms, personas, anecdote des 150 simultanés, 87,6 %, conversions d'époque) | Étiquetés **[méthode non vérifiée]**, **[ESTIMATION]**, **[anecdote]** ou **[contexte d'époque]** ; le −53 % est cité avec sa réserve | Accepté | 02 §0 ; 01 §12.2 ; 03 §1.4, §6.3 |
| 26 | Verdict | GO conditionnel au seul spike S1 en art par code | **Adopté sous une forme élargie** : la branche A finance S3, S1 (en pack Tracé), S2 (panel), S2b et S4 avant tout engagement, ce qui teste aussi l'art par le code | Accepté | 03 §0.1, §5 |

---

## Annexe B : Glossaire (les 15 mots d'avant le niveau 10)

| Mot | Sens |
|---|---|
| **Battement** | Un tour de combat : on planifie (Diastole), puis tout se résout (Systole). Deux temps : **T1** et **T2**. |
| **Souffle** | Le budget d'actions d'un battement (5). |
| **Pas** | Le budget de déplacement d'un battement (4). |
| **Accord** | Deux actions de deux alliés, sur le même temps, qui se combinent en un effet nommé. |
| **Songe** | Une créature née d'un souvenir du dieu. |
| **Rêvé** | Un Songe capturé qui vous accompagne (2 au plus). |
| **Bocal** | Ce qui sert à capturer un Songe (le Bocal simple est gratuit). |
| **Creux** | Votre antre, que les autres visitent. |
| **Consigne** | Une règle en icônes « si… alors… » qui fait agir un Songe. |
| **Mur des Portes** | La falaise où chaque porte est le Creux d'un joueur. |
| **Foyer** | Un combat en cours qu'on peut regarder ou rejoindre. |
| **Moelle** | La monnaie d'échange. |
| **Cote** | La difficulté certifiée d'un Creux (1 à 10). |
| **Spasme** | L'événement de quinzaine : un mutateur traverse tout le monde. |
| **Bail** | L'abonnement, par humain. |

Après le niveau 10 : Postures, Loyers, Respect, Charge, Fournée, Murmures, Spectre, Osselets, Cernes, Panthéon, Grimoire.
