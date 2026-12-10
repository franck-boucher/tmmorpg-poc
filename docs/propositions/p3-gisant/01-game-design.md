# GISANT : document de game design

> **Sous-titre public** : « MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs. »
> **Nom de travail** : GISANT (repli : « Le Gisant »). ES *yacente*, PT *jacente*. Mot commun en français : marque, Steam, domaine et recherche trilingue à vérifier avant toute communication.
> **Question-promesse** : « Qu'est-ce que tu cacherais au fond de ton Creux ? »
> **Voie de direction artistique** : génération IA à fond, assumée, divulguée et rendue diégétique (le dieu rêve par machine, les Locataires bâtissent à la main).
> **Date** : 4 décembre 2026. **Statut** : proposition 3 sur 3, pari au plafond le plus haut ([SELECTION](../SELECTION.md)).
> **Socle** : concept [c6](../concepts-candidats/c6.md) ; greffes de [c2](../concepts-candidats/c2.md) (battement simultané, Accords, Foyers), [c3](../concepts-candidats/c3.md) (Spasmes, pronostic) et [c1](../concepts-candidats/c1.md) (rapport d'absence, Spectre et Murmures).
> **Sources de l'étude** : [document maître](../../etude/00-synthese/SECRETS-DU-SUCCES.md) (lois L1-L14, tueurs T1-T20, décisions D1-D10, idées 6.x), [voix des joueurs](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) (25 signaux), [combat multijoueur](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md), [rétention et onboarding](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md), [économie](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md), [architecture sociale](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md), [segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md).

Convention : les valeurs chiffrées de sorts et de monstres sont données **au niveau de référence 20** et sont des points de départ à calibrer par simulation. Ce ne sont pas des faits. Les règles, elles, sont des décisions.

> **Version 2 (4 décembre 2026, après la revue de l'avocat des joueurs et du juré faisabilité).** Ce document est désormais la **seule source de vérité pour les règles, les nombres et les noms**. La partie 2 fait foi pour le visuel et le lore, la partie 3 pour la production et le business. Les constantes partagées sont regroupées dans un tableau versionné unique (§23), cité par les autres parties. En cas de contradiction résiduelle, §23 et ce document l'emportent, et le [DOSSIER](DOSSIER.md) consolidé fait foi.
>
> Principaux changements de la v2 :
> - **Lexique** : les créatures s'appellent les **Songes** (et non plus « Parasites »), la monnaie du bâtisseur les **Loyers** (et non plus « Rêves », trop proche de « Rêvés »), le Graal les **Osselets** (et non plus « Reliques »), la ressource de l'Insomniaque les **Cernes**, le terrain de dégâts l'**Écume**. Toute la couche liturgique est retirée.
> - **Classes refaites** contre les archétypes connus : **Puisatier** (ex-Fossoyeur), **Harponneuse** (nouvelle classe de dégâts spectaculaires, remplace la Sangsue), **Échafaudeur** (ex-Reliquaire), Insomniaque.
> - **Combat** : Souffle **5** et Pas **4** (on quitte le 6/3 emblématique de l'installé) ; Diastole de groupe à **40 s** par défaut ; **mode escouade** (on pilote soi-même ses Rêvés) ; JcJ **dès l'accès anticipé**.
> - **Confiance** : on ne vend que le contenu qui existe ; aucun contenu de progression n'est ouvert par un objectif mondial ; le Creux reste entièrement jouable par les autres après la fin d'un Bail.
> - **Anti-bot** : hypothèse de travail « un agent pilote le moteur du client » ; la zone gratuite ne produit aucune valeur échangeable ; la Moelle est plafonnée par humain vérifié.
> - **Divulgation** : trois sigles (**œil fermé**, **main outillée**, **main**) au lieu de deux.

---

## Sommaire

1. L'idée nette en une phrase
2. Vision et piliers
3. Le fantasme du joueur
4. Les boucles : 30 secondes, 5-10 minutes, 30 minutes, 30 jours
5. Le combat : le Battement
6. Les Consignes : la grammaire commune
7. Les classes
8. Les Songes, la capture et les Rêvés
9. Le Creux
10. Progression
11. Endgame
12. Monde et format MMO
13. Social
14. Économie
15. PvP et politique
16. Modèle économique (rappel game design)
17. Onboarding : les 5 premières minutes et la première heure
18. Accessibilité
19. Qualité de vie
20. Ce qui est explicitement INTERDIT
21. Angles morts traités (ce à quoi on ne pense pas)
22. Métriques de design et seuils de bascule

---

## 1. L'idée nette en une phrase

**« Le MMO tactique où les donjons sont les antres des autres joueurs. »**

Version longue : un MMO tactique au tour par tour dans la carcasse d'un dieu qui rêve. Chaque joueur creuse un antre, le **Creux**, le peuple des créatures qu'il a capturées et le programme en **Consignes** muettes. Les autres le visitent seuls ou à quatre pendant qu'il dort. On combat en **Battement** : toute l'équipe planifie en même temps contre des défenseurs dont on lit les intentions. On lit en réalité l'esprit d'un autre joueur.

Pourquoi cette phrase passe les trois tests éliminatoires de l'étude ([§8.3](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) :

| Test | Résultat | Raison |
|---|---|---|
| **Conseil** (un vétéran peut-il dire « fais du multi » ou « ne joue pas seul » ?) | Passé | Un Creux par humain, rien de répétable à farmer en huit fenêtres. Seul avec deux Rêvés, tout le contenu 1-40 est faisable. Le groupe est un accélérateur, pas un mur. |
| **Premier contact** (premier combat en moins de 5 minutes) | Passé, à mesurer | Navigateur, sans compte, premier combat à 90 s au plus (§17). |
| **Étiquette** (« un énième MMO tour par tour ») | Passé | Aucun MMO tactique n'a de donjons entièrement faits par ses joueurs. Deux risques d'étiquette : « Clash au tour par tour » (traité au §21) et « Darkest Dungeon-like » (gothique sombre, classes en costumes d'époque), traité au §7 par l'interdit d'archétypes et la revue de distance. |

Le verbe central est **creuser** ; le verbe de session est **descendre**. Trois systèmes reliés : **combat ↔ capture ↔ Creux**. Tout le reste s'y branche (L2 : conception ≥ 7 chez 100 % des succès, 0 % des échecs).

---

## 2. Vision et piliers

### Vision

Le genre a vingt-deux ans de combat tactique jamais critiqué et de contenu qui s'épuise ([leçons](../../etude/00-synthese/lecons-dofus-wakfu.md)). Un dev solo ne peut pas produire des donjons au rythme d'un MMO (T12, sécheresse de contenu). GISANT inverse le problème : **l'auteur écrit les règles, les joueurs écrivent les donjons, la machine rêve les formes.** L'auteur fournit une colonne vertébrale de quête écrite à la main, des régions sauvages, des boss nommés, 100 Antres d'amorçage à l'accès anticipé (300 à la 1.0), les mutateurs de Spasme. Les joueurs fournissent des milliers de Creux, tous différents, tous certifiés par simulation.

La frontière de divulgation **est** la fiction, et elle a trois sigles (détail en partie 2, §9) :
- **œil fermé** : la matière perceptible a été produite par un modèle génératif (le dieu rêve) ;
- **main outillée** : un humain a conçu, choisi et validé, mais des agents ont exécuté une partie du travail (code de l'interface, orchestration musicale, brouillons de traduction, gabarits de rapports) ;
- **main** : fait par un humain sans production machine (chaque Creux, chaque Antre, chaque texte écrit par l'auteur, les cris enregistrés, la musique commandée au compositeur).

Le slogan utilise un verbe vérifiable : « **Chaque donjon de ce monde est agencé et programmé par un humain.** Ce que rêve le dieu, une machine le rêve pour lui. »

### Les cinq piliers

| # | Pilier | Ce qu'il exige | Ce qu'il interdit | Appui de l'étude |
|---|---|---|---|---|
| **P1** | **Les donjons sont des gens.** Chaque Creux est une signature humaine qu'on visite physiquement dans le monde. | Creux automatique pour 100 % des joueurs, éditeur où créer = réarranger, certification, rapport du matin, Mur des Portes. | Donjons lancés depuis un menu, génération procédurale de donjons « pour combler », IA qui conçoit un Creux. | L3 (le produit, ce sont les autres), T12, règle méta 2031 (l'auteur et la communauté deviennent la rareté) |
| **P2** | **On lit l'esprit de l'autre, ensemble.** Le Battement simultané : toute l'équipe planifie en même temps, contre des intentions télégraphiées, sur une grille indispensable. | Télégraphie case ET temps, ordre de résolution fixe et affiché, Accords, prévisualisation, aucun miss binaire. | Temps mort, réflexe, QTE, parade de réflexe, hasard de sortie. | L6, D3, Into the Breach (93 % positifs), Atlas Reactor (84 %) |
| **P3** | **Rien ne se perd, tout se gagne.** On ne perd jamais rien hors ligne ; tout prestige naît d'un acte en jeu. | Aucune boutique, butin du robinet mondial, Panthéon, Bestiaire canonique, Grimoire des Accords, contrat de temps. | Minuteurs, énergie, quotidiennes, destruction de base, monnaie premium, confort vendu. | L1, L4, L5, signaux 3, 4 et 9 (5 familles de sources sur 5) |
| **P4** | **Un monde habité, même à 30 connectés.** Le contenu est asynchrone et la foule est concentrée. | Shard unique multilingue, Foyers publics rejoignables, Spasmes de quinzaine et boss de monde qui rassemblent tout le monde, portes populaires qui font foule. | Serveurs neufs, phasage, monde trop grand, contenu bloqué par le nombre de joueurs. | D2 (confiance haute), T10, T15, T20, signal 6 |
| **P5** | **La frontière est la fiction.** La machine rêve, l'humain bâtit et écrit. Divulgation sur chaque objet. | Sigles œil fermé, main outillée et main, Fiche de fabrication au survol, aucun texte ni voix généré face au joueur, vue tactique vectorielle jamais retirée. | IA côté joueur, IA maître du jeu, texte libre généré, voix IA, image qui décide d'une règle. | L10, L11, signaux 17 et 18 ; 19 avis FR hostiles sur 24, d'abord pour non-divulgation ([acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) |

**Règle d'arbitrage** : en cas de conflit, P3 (confiance) gagne sur tout. Ensuite P2 (le combat), puis P1, puis P4, puis P5. Exemple : si une belle illustration de Songe nuit à la lecture d'une intention, la vue tactique vectorielle l'emporte (P2 > P5).

---

## 3. Le fantasme du joueur

**Le fantasme central** : *« Je suis un squatteur dans le cadavre d'un dieu. Je creuse ma tanière, j'y cache des monstres rêvés et des pièges qui me ressemblent, et pendant que je dors, des inconnus du monde entier viennent s'y casser les dents. Le soir, je descends chez eux et je lis dans leurs pièges qui ils sont. »*

Trois fantasmes secondaires, un par persona de l'étude ([segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)) :

| Persona (part estimée) | Fantasme dans GISANT | Ce qui le sert |
|---|---|---|
| **P1 Revenant social** (≈ 30 %, 28-41 ans, 2-6 h par semaine, cœur de cible) | « Mes potes de 2006 et moi, on descend ensemble chez des inconnus le jeudi soir, et le reste de la semaine mon Creux joue pour moi. » | Foyers, Confrérie, Grand Creux, rapport du matin, aucune quotidienne |
| **P2 Optimiseur** (≈ 15 % des humains) | « Mon Creux est une machine parfaite : cote 8, 4 % de réussite, et je publie mes Consignes dans la Bibliothèque. » | Consignes, certification, cote, Bibliothèque notée comme des builds, Nuits du Gisant |
| **P3 Nouveau venu Gen Z** (≈ 15 %, segment qui grandit) | « J'ai fait un piège débile qui a dévoré un streamer brésilien, et mon replay a fait le tour. » | Liens de partage, replays de 20 s, satellite sans compte, épitaphes |
| **P4 Conteur-Collectionneur** (≈ 13 %) | « J'ai le Bestiaire le plus complet de ma Confrérie et j'ai nommé une mutation pour tout le serveur. » | Bestiaire de 60 familles, variantes rares, Bestiaire canonique, décors, lore par Spasme |
| **P5 Artisan-Marchand** (≈ 10 %) | « Mes Bocaux et mes fioles d'Arythmie font tourner les Foyers de Côtebasse. » | Métiers à l'échelle du compte, signature du crafteur, Étal |
| **P6 Rusheur de saison** (≈ 10 %) | « Première Fournée de mars, premier à Profondeur 5. » | Fournées, Époques rêvées, classements |
| **P7 Compétiteur** (≈ 7 %) | « Je suis premier des Nuits du Gisant sans jamais avoir eu besoin de réflexes. » | Nuits du Gisant, Joutes du Battement |

**Ton** (PEGI 16) : mythique et inquiétant (45 %), absurde et satirique (40 %), tendre (15 %). Humour adulte, plus libre, écrit avec des co-auteurs natifs ES et PT-BR pour ne pas reposer sur une satire intraduisible. Le Syndic de copropriété facture la lumière qui passe entre les côtes. Les Prédicateurs du Réveil annoncent chaque Spasme comme la fin du monde. Les Songes naissent de souvenirs absurdes ou poignants du dieu : sa peur des escaliers, une dent de lait, son premier amour, un hymne oublié. Thèmes sombres autorisés : la foi qui survit au dieu, l'exploitation d'un corps sacré, le deuil, la spéculation sur le divin. Le cadavre est traité comme un **paysage onirique et sacré**, jamais comme un corps exhibé (§20).

---

## 4. Les boucles

### 4.1 Boucle de 30 secondes : un Battement

1. **Lire** (5-10 s) : les intentions ennemies s'affichent, avec la case et le temps (T1 ou T2). Les fantômes des alliés apparaissent en direct.
2. **Décider** (10-20 s) : poser un déplacement et une action sur T1, puis sur T2. Un trait doré signale un Accord possible avec un allié.
3. **Voir** (3-4 s, accélérable) : la Systole résout temps par temps, dans un ordre fixe. Le nom d'un Accord s'imprime en lettres d'or.

La récompense de la boucle courte est **d'avoir eu raison** : avoir lu une intention, l'avoir déjouée, avoir sonné un Accord.

### 4.2 Boucle de 5 à 10 minutes : une descente

1. Lire son rapport du matin et regarder le replay de 20 s (30 s).
2. Au Mur des Portes, repérer une porte qui pulse (Foyer en cours) ou choisir un Creux selon sa cote, sa durée, son drapeau de langue et sa marque « jamais visité » (30 s).
3. Descendre et combattre une ou deux salles (3 à 5 min chacune).
4. Récolter : butin du robinet mondial, tentative de capture affichée avec sa pitié (30 s).
5. Rentrer, placer la capture, ajuster une Consigne, relancer la certification (1 à 3 min, facultatif).
6. Partager un replay par lien (10 s, facultatif).

### 4.3 Boucle de 30 minutes : une soirée courte

- **Typique** : 3 à 5 Creux visités, ou une étape de quête principale plus 2 Creux, plus un réglage de son antre.
- **Garantie du contrat de temps** ([rétention §C](../../etude/06-complements/retention-progression-onboarding-respect-du-temps.md)) : une session de 30 minutes fait toujours avancer quelque chose de visible (niveau, Bestiaire, Profondeur, Respect ou étape de quête).
- **Une session de 5 minutes** est valable : lire son rapport, déplacer une Ronce, remercier un visiteur, lancer une certification.

### 4.4 Boucle de 30 jours : un mois de Locataire

| Semaine | Rythme commun | Ce que fait un joueur à 5 h par semaine |
|---|---|---|
| S1 | **Spasme** annoncé 7 jours avant (exemple : Fièvre). Lancement d'une **Fournée** (cohorte à date fixe). | 2-3 niveaux, 3 captures, Profondeur +1, participation à l'objectif du Spasme |
| S2 | Concours mensuel du **Panthéon** ouvert (thème : « trois salles, cinq Songes, pas de Gardien »). **Soirée Joutes** (JcJ 3 contre 3). | Quête principale, un Grand Creux de Confrérie, premier Creux soumis au concours |
| S3 | Spasme suivant (Crampe). Pronostic des Prédicateurs : « 71 % que la fresque des Soupirs reste muette ». **Boss de monde en direct** (§11). | Foyers du jeudi avec la Confrérie |
| S4 | Objectif atteint : tampon **DÉMENTI**, une fresque, un Feuillet et un toponyme sont révélés. Résultats du Panthéon, nom gravé. Rapport économique mensuel public. | Réglage du Creux contre le nouveau mutateur |

Les Spasmes ont lieu **toutes les deux semaines** (v2) : un mutateur par quinzaine se prépare mieux et pèse moins sur l'auteur. **Aucun Spasme n'ouvre de contenu de progression** (régions, niveaux) : celui-ci arrive au calendrier de l'auteur (§10.1).

**Ce qui fait revenir au mois 3** (L8 : vagues de -50 à -67 % en 2-3 mois chez l'installé) : on possède une **œuvre vivante** que d'autres jouent pendant son absence. Le rapport du matin crée l'élan hors ligne sans quotidienne.

## 5. Le combat : le Battement

C'est le pari combat le plus audacieux des trois propositions, et il n'est porté que par celle-ci. Le diagnostic du temps mort est solide (bêta à 6 : une action toutes les 2 à 3 minutes) ; le remède simultané est **de niveau C** tant qu'aucun prototype ne l'a validé ([Loi 6](../../etude/00-synthese/SECRETS-DU-SUCCES.md), signal 23). Il est donc vendu comme une **expérience** (« on voit le plan de l'autre se former »), jamais comme la réponse à une plainte, et il se tranche au spike S3 (§22).

### 5.1 Principes non négociables

1. **Tour par tour assumé** : on ne cache pas le genre, on supprime l'attente.
2. **Le hasard arrive avant la décision** : dégâts en plage, **aucun miss binaire**, critiques au placement uniquement.
3. **L'intention ennemie est lisible** : case ET temps, au battement courant.
4. **Aucun réflexe** : les réactions se programment à l'avance dans la grammaire des Consignes.
5. **La grille est indispensable** : portées réelles, lignes de vue, terrains, poussées, collisions.
6. **Plafond de ressources par battement**, pour préserver le renoncement (l'excès de points d'action supprime le dilemme, signalé par les forums).
7. **L'IA ennemie agit toujours** : aucun défenseur passif ; un Songe sans Consigne déclenchée applique son comportement par défaut.
8. **Tout ce qui n'est pas une décision est accélérable** : Systole ×1, ×2, ×4 ou passée.

### 5.2 La grille

- **Cases carrées**, déplacement orthogonal (4 voisines), lignes de vue tracées de centre à centre, une unité par case.
- **Tailles** : salle de Creux de 9 × 9 à 13 × 13 ; gabarits du MVP en 9 × 11, 11 × 11 et 11 × 13 ; arènes de boss de 13 × 13 à 15 × 15 ; combats sauvages de 9 × 9 à 11 × 11.
- **Terrains de chair** (tous lisibles en vue tactique vectorielle, par une forme ET une couleur) :

| Terrain | Effet | Lecture |
|---|---|---|
| **Chair** | Neutre | Aplat |
| **Callosité** | Bloque le déplacement et la ligne de vue. Une unité poussée contre elle subit un **Heurt**. | Bloc hachuré |
| **Cartilage** | Bloque le déplacement, pas la ligne de vue | Bloc bas, contour pointillé |
| **Veine** | Tous les 2 battements, pousse d'une case dans le sens du flux l'unité qui s'y trouve ; la pulsation est télégraphiée comme une intention | Flèches animées, chiffre du battement |
| **Écume** | 4 dégâts fixes à qui finit un temps dessus | Motif de bulles |
| **Vitrail** | +1 portée aux sorts lancés depuis la case | Losange lumineux |
| **Fosse** (créée) | Infranchissable. Une unité de rang ≤ 3 qui s'y trouve est **Ensevelie** (perd ses actions du temps suivant). | Trou noir à bord net |
| **Remblai** (créé) | +20 % de Tenue à l'occupant | Monticule |
| **Gravats** (créés) | Entrer coûte 2 Pas | Éclats |
| **Cœur** | Objectif du Creux | Icône pulsante unique |

### 5.3 Structure d'un battement

Chaque tour est un **battement de cœur du dieu**, en deux phases :

| Phase | Durée | Ce qui se passe |
|---|---|---|
| **DIASTOLE** (planification) | **40 s** par battement en groupe, plus une **réserve de 120 s** par combat et par joueur (v2). Option de groupe **Diastole vive** (25 s + 75 s) choisie à la porte, butin identique. Option **entre amis** : aucun minuteur, fin quand tous ont validé (groupe formé d'amis ou de membres de Confrérie). **Fin anticipée** dès que tous les humains ont validé. En solo : Diastole libre par défaut, minuteur activable. | Les intentions ennemies du battement sont affichées dès l'ouverture. Tous les humains planifient **en même temps**. Les plans alliés apparaissent en fantômes, en direct, avec la réservation des cases. |
| **SYSTOLE** (résolution) | **3 à 4 s**, accélérable ×2 ou ×4, passable | Le serveur résout T1 puis T2. Animations courtes, battement sonore synchronisé, nom des Accords imprimé. |

**Les deux temps** : chaque personnage pose ses actions sur **T1** et/ou **T2**. Dans chaque temps, il peut poser au plus **un déplacement** et **une action** (Garde, Frappe ou Effet). Au plus **une action lourde** par battement.

**Ordre de résolution, fixe et affiché en permanence** (bandeau en haut de l'écran) :

```
T1 :  GARDES  →  DÉPLACEMENTS  →  FRAPPES  →  EFFETS  →  (morts)
T2 :  GARDES  →  DÉPLACEMENTS  →  FRAPPES  →  EFFETS  →  (morts)
```

- **Gardes** : postures, interpositions, boucliers, et les actions de rêve de l'Insomniaque (Contretemps et apparentées sont étiquetées Garde : elles protègent en déplaçant le danger).
- **Déplacements** : tous simultanés.
- **Frappes** : elles visent **une case**, pas une unité. Si la cible a quitté la case pendant les Déplacements du même temps, la Frappe touche une case vide. C'est du placement, pas un miss : la case visée est affichée avant la décision.
- **Effets** : terrain, statuts, soins, invocations, captures en fin de combat.
- **Morts** : une unité tombée à 0 PV à la fin d'une étape est retirée à la fin du temps ; ses actions restantes de ce battement sont annulées. Tuer à T1 annule donc l'intention de T2 : la priorité des cibles compte.

**Pas d'initiative** : aucune statistique d'initiative. L'ordre par catégories remplace l'initiative et la rend lisible. À l'intérieur d'une catégorie, tout est simultané.

### 5.4 Ressources

| Ressource | Valeur | Règle |
|---|---|---|
| **Souffle** | **5 par battement**, non reportable (v2 : on quitte le couple 6/3 emblématique du genre) | Action légère : 1-2 ; moyenne : 3 ; **lourde : 4-5** (une par battement). Aucun équipement, aucun Osselet, aucun terrain ne monte le plafond : seuls des sorts, des terrains ou des fioles **réduisent un coût** (jamais sous 1). |
| **Pas** | **4 par battement**, répartis librement entre T1 et T2 | 1 Pas par case ; Gravats : 2. Un déplacement ne coûte pas de Souffle. |
| **Réserve de temps** | 120 s par combat et par joueur (75 s en Diastole vive) | Se vide seulement quand le temps de base est dépassé. Affichée en barre. |
| **Ressource de classe** | Une par classe (Fosses, Chaînes, Ossements, Cernes ; voir §7) | Plafonnée, visible sur la grille. |

**Sorts** : **6 actifs** choisis hors combat parmi **14** par classe, plus 2 **Postures** (réactions programmées). Changer de sorts est gratuit et instantané hors combat (armurerie, contrat de temps n°11).

### 5.5 Conflits et cas limites (tous résolus de façon déterministe et prévisualisée)

| Situation | Règle |
|---|---|
| Deux alliés veulent la même case | Impossible : la **réservation** est visible en Diastole. Le second voit la case grisée avec le portrait du premier. |
| Un allié et un ennemi entrent dans la même case au même temps | Les deux s'arrêtent sur leur case précédente et subissent un **Heurt** (4 dégâts fixes, sans critique). La prévisualisation l'annonce en orange. |
| Deux unités échangent leurs cases | Les deux sont bloquées, Heurt. |
| Une Poussée envoie une unité contre une Callosité, une unité ou un Ossement | **Heurt critique** : 6 + 2 par case de poussée restante, pour les deux unités si c'est une unité. |
| Une Poussée envoie une unité dans une Fosse | L'unité est Ensevelie (rang ≤ 3) ou bloquée au bord (rang 4-5, Heurt). |
| Un déplacement passe par une case visée par une Frappe | La Frappe est résolue après les Déplacements : seule la **case d'arrivée** compte. On peut traverser une zone de danger. |
| Une Garde protège une case que l'allié quitte | La Garde reste sur la case. Le symbole de bouclier est posé sur la case, pas sur l'unité, sauf pour l'Interposition. |
| Déconnexion ou minuteur écoulé | Le personnage joue son **plan par défaut** (ses deux Postures et une Consigne d'autopilote choisie par le joueur). Après 2 battements de suite, il passe en **mains absentes** (§14.6). Il reprend la main au battement suivant sa reconnexion. Ce n'est jamais une défaite pour le groupe. |

### 5.6 Dégâts, critiques et prévisualisation

- **Formule** (affichée dans l'encyclopédie) : `dégâts = plage du sort × (1 + Mordant/100) × (1 − Tenue de la cible/100) × multiplicateur de critique`.
- **Plages** : la plage est affichée avant la décision (exemple : 13-17). Le tirage est fait par la graine du combat, il est donc identique au replay.
- **Critiques au placement uniquement** :

| Critique | Condition | Multiplicateur |
|---|---|---|
| **Dos** | L'attaquant frappe depuis la case opposée à l'orientation de la cible (orientation = dernière direction de déplacement, affichée par un chevron) | ×1,3 |
| **Heurt** | Poussée contre un obstacle | dégâts fixes, voir §5.5 |
| **Enseveli** | Cible dans une Fosse | ×1,5 |
| **Accord** | Deux actions qui forment un Accord (§5.7) | ×1,5 sur les deux actions, plus l'effet propre de l'Accord |

Les critiques ne se cumulent pas multiplicativement : on garde le meilleur, plus +0,2 par critique supplémentaire (Dos + Accord = ×1,7).

- **Prévisualisation complète** : en Diastole, survoler une action montre les PV projetés de chaque unité à la fin de T1 et de T2, en tenant compte des intentions ennemies et des fantômes alliés. Le résultat affiché est une plage (« Marchepied : 42-58 PV restants »).

### 5.7 Les Accords

**Définition** : deux actions de deux personnages différents, **sur le même temps**, qui visent la même unité ou deux cases adjacentes, et dont les étiquettes se combinent selon une grammaire écrite à la main.

**Étiquettes** (chaque sort en porte une ou deux) : Frappe, Poussée, Traction, Garde, Zone, Fosse, Lien, Drain, Marque, Ralentir, Rêve, Os.

**Puissance** :
- entre deux humains : **complète** (×1,5 et effet d'Accord) ;
- entre un humain et un Rêvé : **mineure** (×1,25, et seulement les Accords de la liste mineure) ;
- entre deux Rêvés : **aucune**.

**Accords visibles du MVP** (liste partielle : 20 au MVP, 50 à l'accès anticipé) :

| Accord | Combinaison | Effet | Mineur ? |
|---|---|---|---|
| **Enclume** | Poussée + Frappe sur la même cible | Choc : la cible ne peut pas poser de Garde au battement suivant | Oui |
| **Inhumation** | Poussée + Fosse (la cible est poussée dans une Fosse créée au même temps) | Ensevelie 2 temps au lieu d'1, même au rang 4 | Non |
| **Fronde** | Lien + Poussée | La cible liée est projetée de 3 cases au lieu d'1 | Non |
| **Rempart** | Garde + Garde sur deux cases adjacentes | Les deux cases et leurs voisines reçoivent -40 % de dégâts | Oui |
| **Saignée** | Drain + Marque | Le drain soigne aussi le porteur de la Marque | Non |
| **Garrot** | Ralentir + Zone | Les unités de la zone perdent 2 Pas au battement suivant | Oui |
| **Os porteur** | Os + Garde | L'Ossement devient porteur de Garde (il protège sa case et ses voisines) | Non |
| **Faux réveil** | Rêve + Frappe | Si l'intention déplacée par Contretemps tombe sur une case occupée par un ennemi, il la subit | Non |
| **Étau** | Traction + Poussée de deux côtés opposés | La cible ne bouge pas et subit un Heurt critique | Non |
| **Glas** | Marque + Marque sur la même cible | La prochaine Frappe sur elle est un critique garanti | Oui |

**Accords cachés** (environ 12 au MVP, puis 2 à 4 par Spasme) : la grammaire en contient qui ne sont listés nulle part. Le **premier groupe d'humains** qui en sonne un le **nomme pour tout le serveur, à jamais** (idée 6.7, Grimoire canonique). Le nom est choisi parmi trois propositions tirées d'une **grammaire de noms écrite à la main** dans les trois langues (aucun texte libre public). L'Accord est **validé par simulation** (il ne doit pas casser l'équilibre) avant d'être gravé au **Grimoire**, avec les noms des découvreurs. S'il casse l'équilibre, il est quand même gravé, mais sa puissance est ajustée avec préavis de 2 semaines : la gloire de la découverte n'est jamais retirée.

**Lecture en Diastole** : quand le fantôme d'un allié et le vôtre forment un Accord connu, un trait doré les relie. Pour un Accord caché, rien ne s'affiche : la découverte est réelle. Un **ping** « Accord ? » (§13.4) permet de proposer une combinaison sans langue commune.

### 5.8 Les Postures (réactions programmées)

Chaque personnage équipe **2 Postures**, écrites dans la grammaire des Consignes (§6). Une Posture se déclenche au plus une fois par battement, pendant l'étape des Gardes, si sa condition est vraie au début du temps. Exemples :

- « Si un allié adjacent est sous une intention à T2 → Interposition à T2 » (Échafaudeur).
- « Si je suis sous une intention à T1 → reculer d'une case à T1 » (toutes classes, coûte les Pas correspondants).
- « Si un ennemi lié passe sous 25 % de PV → Exsangue » (Harponneuse, coûte le Souffle du sort, réservé en Diastole).

Le Souffle et les Pas d'une Posture sont **réservés** pendant la Diastole (affichés en pointillé) et rendus si elle ne se déclenche pas. **Une seule grammaire, deux usages** : le joueur programme ses réactions comme le bâtisseur programme son antre.

### 5.9 Spectre et Murmures (personne ne regarde sans jouer)

Un personnage à 0 PV devient **Spectre** pendant 2 battements. Il ne peut plus être ciblé et joue **un Murmure par battement** (action gratuite) :
- *Murmure de pas* : +1 Pas à un allié au battement suivant ;
- *Murmure de guet* : révèle le Présage d'un boss (§5.11) ;
- *Murmure de rancune* : 4 dégâts fixes à un ennemi à portée 3.

Il peut être **relevé** (Treuil de secours du Puisatier, Étayer de l'Échafaudeur, Lumière de nuit de l'Insomniaque, ou toute unité alliée qui passe un temps entier adjacente à lui sans agir) avec 30 % de ses PV. Après 2 battements sans relève, il sort du combat. **Défaite** : si tous les humains sont Spectres ou sortis. Une défaite ne coûte rien : on garde le butin des salles déjà franchies.

### 5.10 Gestion du temps mort

| Source de temps mort | Réponse |
|---|---|
| Attendre le tour des alliés | **Supprimée** : planification simultanée. À 4 humains, un battement dure le même temps qu'à 1. |
| Attendre le tour ennemi | **Supprimée** : les ennemis jouent dans la même Systole de 3-4 s. |
| Un joueur lent | 40 s + réserve de 120 s, puis plan par défaut. La fin anticipée coupe les battements faciles. Le temps de discussion entre deux battements est voulu : c'est là que le groupe parle. |
| Animations longues | Systole ≤ 4 s, accélérable, passable ; aucune animation de sort au-delà de 0,8 s. |
| Combats d'issue certaine | **Fin automatique** quand l'issue est certaine (tous les ennemis restants ne peuvent plus infliger de dégâts suffisants en 3 battements, calculé par le moteur). |
| Invocations en masse | Plafond de 2 invocations par personnage, comptées dans la durée cible. |
| Le mort qui regarde | Spectre et Murmures. |
| Le visiteur d'un Foyer qui attend | Il rejoint **au battement suivant**, jamais au combat suivant. |

### 5.11 Les adversaires

| Type | Qui les programme | Télégraphie | Particularité |
|---|---|---|---|
| **Songes sauvages** (régions sauvages, quêtes) | L'auteur, avec les Consignes par défaut de chaque famille | Case + temps, battement courant | Chaque famille enseigne une mécanique (pousser, ligne de vue, Veines) |
| **Défenseurs d'un Creux** | **Le propriétaire**, par ses Consignes | Case + temps, battement courant | Visiter un Creux, c'est lire l'esprit d'un autre joueur |
| **Boss nommés** (fins d'acte, Abysses) | L'auteur, en scripts à phases | Case + temps au battement courant, plus un **Présage** du battement suivant (zone grisée sans temps) | Au moins 8 battements même contre un groupe optimisé ; 2 à 3 phases annoncées |
| **Mutateurs de Spasme** | L'auteur, une fois par semaine | Annoncés 7 jours avant, affichés en bandeau | Traversent tous les Creux et toutes les régions |

**Horizon d'information** : on voit le battement courant, jamais plus. **Seules exceptions** : le Présage (zone grisée **sans temps** du battement suivant) des boss, des effets d'Insomniaque et du Spasme *Rêve lucide*. Aucun sort ne révèle une Consigne avant qu'elle se déclenche. L'information parfaite paralyse, et un joueur qui analyse bloquerait son groupe.

### 5.12 Exemple de battement complet (Creux, groupe de 3 humains et 1 Rêvé)

**Contexte** : Creux « La Gorge aux Escaliers » de Mafalda (Recife, cote 6), salle 2, grille 11 × 11, battement 4. Groupe de niveau 22 : **Ana** (Puisatier, Lyon), **Tiago** (Échafaudeur, Porto Alegre), **Lucía** (Insomniaque, Séville) et la **Quenotte** d'Ana (Rêvé). Aucun ne parle la langue des autres.

**Positions** : Ana en B6, Tiago en F6, Lucía en E7, Quenotte en C8. Ennemis : **Marchepied** (rang 3, 118/140 PV) en C3 ; **Gloutonne** (rang 4, 160 PV) en G6, adossée à une Callosité en H6 ; **Ronce rêvée** (rang 2, 70 PV) en D6.

**Ouverture de la Diastole : intentions télégraphiées**
- Marchepied : **T1** déplacement C3 → C5 ; **T2** Frappe *Dégringolade*, ligne C6-C8, 14-18 dégâts et Poussée de 2 vers le sud.
- Gloutonne : **T2** Frappe *Avaler* sur la case F6 (Tiago) : la cible est retirée de la grille pendant 1 battement et subit 10 dégâts par temps.
- Ronce : **T1** Frappe *Fouet*, cases D7-E7, 8-10 dégâts.

**Les plans (21 secondes, sans un mot)**
- **Ana** : T1 *Creuser* en C5 (2 Souffle, Effet), là où le Marchepied va arriver. T2 : déplacement B6 → B5 (1 Pas) puis *Coup de tarière* en C5 (2 Souffle). Elle pose un ping « je prends le Marchepied ».
- **Lucía** : T1 déplacement E7 → F7 (elle sort du Fouet). T1 *Contretemps* (3 Souffle, étiqueté Garde) sur l'*Avaler* de la Gloutonne, qu'elle repousse de T2 au T1 du battement suivant. T2 *Coup de lanterne* (2 Souffle, Frappe et Marque) sur G6. Total : 5 Souffle.
- **Tiago** : il reste en F6, puisque l'*Avaler* n'arrivera plus ce battement. T2 *Coup de maillet* (2 Souffle, Frappe et Poussée de 1 vers l'est) sur G6. Un **trait doré** relie son fantôme à celui de Lucía : **Enclume** possible. Il lui reste 3 Souffle et choisit T1 *Os-bouclier* en F5 (2 Souffle) pour couper la ligne de vue du Marchepied au battement suivant.
- **Quenotte** (Rêvé, Consigne « si un intrus est à ≤ 2 cases → avancer vers lui et mordre ») : T1 déplacement C8 → D7, T2 *Morsure* sur la Ronce. Un Rêvé ne lit pas la télégraphie : il ne voit pas qu'il entre dans le Fouet. Ana le voit dans la prévisualisation (case orange) et accepte la perte.

**Systole (3,6 s)**
- **T1, Gardes** : Contretemps. L'*Avaler* glisse au T1 du battement 5 (icône déplacée sous les yeux de tous).
- **T1, Déplacements** : Marchepied C3 → C5 ; Lucía E7 → F7 ; Quenotte C8 → D7.
- **T1, Frappes** : Fouet sur D7-E7. La Quenotte prend 9 ; Lucía n'y est plus.
- **T1, Effets** : la Fosse s'ouvre sous le Marchepied (rang 3), qui est **Enseveli** : son *Dégringolade* de T2 est annulée. L'Os-bouclier apparaît en F5.
- **T2, Déplacements** : Ana B6 → B5.
- **T2, Frappes** : *Coup de tarière* sur le Marchepied enseveli (critique ×1,5 : 22 dégâts). *Coup de maillet* et *Coup de lanterne* sur la Gloutonne forment **ENCLUME** (×1,5 : 23 + 18). La Poussée envoie la Gloutonne contre la Callosité en H6 : **Heurt critique**, 8 dégâts. Total : 49, et la Gloutonne est en Choc (aucune Garde au battement 5). Morsure de la Quenotte sur la Ronce : 6.
- **Fin** : Marchepied 96/140, Gloutonne 111/160, Ronce 64/70.

**Ouverture du battement 5** : l'*Avaler* attend à T1 sur F6. Tiago le voit et sait qu'il doit bouger ou être protégé. Lucía a gagné 1 point de Cernes (intention déjouée). La partie continue.

### 5.13 Exemple solo : une rencontre sauvage en mode escouade

Niveau 9, Lucía seule dans les Gencives (Mâchoire), avec une **Ronce rêvée** et une **Quenotte** qu'elle **pilote elle-même** (mode escouade, §8.5). Diastole libre (aucun minuteur en solo). Intentions : deux **Acouphènes** (rang 1) frappent la ligne E2-E6 à T2. Lucía pose *Contretemps* sur l'Acouphène A (T2 → battement suivant), déplace la Ronce **devant** elle pour couper la ligne (un Rêvé peut bloquer une case, jamais poser de Garde sur un humain), puis lance *Bâillement* (Poussée) sur l'Acouphène B pendant que la Quenotte le mord au même temps : **Enclume mineure** (×1,25, Accord humain + Rêvé). Combat fini en 5 battements, 2 min 40. Butin de référence (100 %). Capture tentée sur un Acouphène avec le Bocal simple : 60 %, réussie.

### 5.14 Durées cibles (contrat de temps)

| Contenu | Battements | Durée |
|---|---|---|
| Combat sauvage | 4-7 | 2-4 min, fin automatique |
| Salle de Creux | 5-9 | **3-5 min** |
| Creux complet (Profondeurs 1-4) | — | **≤ 15 min** |
| Creux profond (Profondeurs 5-7) | — | **≤ 45 min** |
| Boss de fin d'acte | 12-18 | 8-12 min |
| Boss des Abysses | **18-25, minimum 8** | **10-15 min** |
| Joute du Battement (PvP) | plafond 16, mort subite au 12e | 8-12 min |

La certification refuse tout Creux dont la durée simulée dépasse ces plafonds (§9.5).

### 5.15 Groupes

- **4 intrus au plus** (humains et Rêvés confondus) : plus de 4 personnages à planifier, c'est le retour du temps mort ([combat multijoueur §C](../../etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md)). Les **défenseurs** d'une salle peuvent être **jusqu'à 6** : ils agissent par Consignes et ne coûtent aucun temps de planification. Les deux plafonds sont distincts et encodés comme tels dans `packages/rules` (§23).
- **Le groupe humain va plus vite** (planification simultanée : à 4 humains, 4 personnages agissent dans les mêmes 25 s), **rapporte plus** (+20 % de butin et de chance de capture par humain au-delà du premier, cumulatif : 4 humains = +60 %) et **fait seul les Accords complets**.
- **Mise à niveau vers le bas** : tout combat a une tranche ; un joueur de niveau supérieur est ramené à la tranche (mode « aide aux amis »), avec un butin calculé sur la tranche.
- **Quand un humain rejoint un Foyer** (seulement si le groupe l'a ouvert, §12.4), il prend une place libre ou **remplace un Rêvé au battement suivant**. L'escouade cède naturellement la place au groupe.

### 5.16 Équilibrage

- **Moteur pur et déterministe** (graine + journal de commandes), partagé par le client, le serveur, le simulateur et les replays ([D9](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). On **suppose** qu'un joueur peut en tirer un solveur parfait : l'économie est conçue pour que ce solveur ne rapporte pas plus qu'un humain (§14.6).
- **Tests de propriétés** : chaque interdit du §20.3 est encodé en test dans `packages/rules` (plafonds de Souffle et de Pas, une action lourde, 4 intrus et 6 défenseurs, intention figée pendant la Diastole, horizon d'information). Une donnée de contenu qui viole un interdit fait échouer la CI.
- **Simulation de masse** : à chaque patch, 100 000 combats simulés par classe et par tranche ; matrice de victoire classe × famille de Songes ; taux d'usage de chaque sort.
- **Seuils publiés** : un sort utilisé par plus de 70 % des builds de sa classe ou par moins de 5 % est revu ; une classe hors de la fourchette 45-55 % de réussite sur les équipes de référence est revue.
- **Règles générales plutôt qu'exceptions** : budget de statistiques par emplacement, plafond de Souffle, plafond d'invocations.
- **Régler un rôle, jamais le supprimer** : corrections de 10 à 20 %, puis observation.
- **Préavis ≥ 2 semaines dans le message principal**, simulations publiées (idée 6.5), jamais à moins de 2 semaines d'une Fournée ou d'une promotion.
- **Respec gratuit** et instantané à chaque patch. Toute refonte rembourse 100 % des ressources, ouvre une réattribution de 30 jours et **reconvertit et re-certifie automatiquement les Creux** concernés.
- **JcE et JcJ équilibrés indépendamment** : coefficients JcJ séparés pour les Joutes.

### 5.17 Plan B si le spike S3 échoue

Phase d'équipe simultanée classique avec réservation de cases (les alliés planifient et jouent ensemble pendant leur phase, puis les défenseurs jouent leurs intentions télégraphiées). On garde : les Accords (sur une même phase), les Consignes, les Postures, la télégraphie, le Creux. On perd : les deux temps et l'Insomniaque dans sa forme actuelle (son Contretemps devient « retarder une intention au battement suivant »). Coût du repli estimé à 3 semaines, parce que le moteur résout déjà par catégories. **Repli convivial** : le mode « tour d'équipe à plan partagé sans minuteur » pour les groupes d'amis existe dans les deux versions. Rappel honnête : Atlas Reactor, cité comme preuve que le simultané plaît (84 % d'avis positifs), a fermé faute de joueurs ; il prouve un plaisir, pas un marché.

---

## 6. Les Consignes : la grammaire commune

Les Consignes sont le langage unique du jeu. Elles programment les défenseurs d'un Creux, les Rêvés, les Postures des joueurs, le plan par défaut en cas de déconnexion et les escouades des Nuits du Gisant (idée 6.2 : une escouade programmable au lieu de huit comptes). Elles sont **en icônes, sans aucun texte**, et traduites à la main dans l'encyclopédie.

### 6.1 Forme

Une Consigne = **SI [condition] ALORS [action] SUR [cible]**, avec un paramètre numérique éventuel (distance, pourcentage, temps). Chaque Songe a de **2 à 4 emplacements** de Consignes, lus de haut en bas : la première vraie s'applique. La dernière ligne est toujours le **comportement par défaut** de la famille (un défenseur n'est jamais passif).

### 6.2 Le vocabulaire du MVP (8 conditions × 8 actions, comme l'éditeur du brief)

| # | Condition (icône) | Paramètre |
|---|---|---|
| C1 | Un intrus est à ≤ N cases de [moi / le Cœur / l'allié X] | N = 1 à 5 |
| C2 | Je suis sous N % de PV | 25 / 50 / 75 |
| C3 | Un allié (Songe) est sous N % de PV | 25 / 50 / 75 |
| C4 | Un intrus est aligné avec moi, ligne de vue dégagée | portée max |
| C5 | Le battement est pair / impair / multiple de 3 | — |
| C6 | Un intrus se tient sur [terrain] | Veine, Écume, Vitrail, Remblai |
| C7 | L'intrus le plus [proche / blessé / chargé de Souffle] existe à portée | portée |
| C8 | Toujours | — |

| # | Action (icône) | Temps |
|---|---|---|
| A1 | Avancer vers [cible] | T1 ou T2 |
| A2 | Se placer devant [cible / le Cœur / l'allié X] (case la plus proche sur la ligne cible-intrus) | T1 |
| A3 | Frapper [cible] avec l'attaque de base | T1 ou T2 |
| A4 | Capacité de famille (la signature du Songe) | fixée par la famille |
| A5 | Reculer de N cases loin de [cible] | T1 |
| A6 | Garder [allié / case / Cœur] | T1 ou T2 |
| A7 | Marquer [cible] (+20 % de dégâts reçus par elle) | T1 |
| A8 | Se ramasser (aucune action ce battement, +50 % sur l'action du suivant ; télégraphié par une icône de charge) | — |

**Après l'accès anticipé : 12 × 12**, avec des conditions sur les Accords (« si deux intrus sont adjacents »), sur le Spasme en cours, et la condition réservée aux humains et aux défenseurs : « si un intrus est sous une intention » (les Rêvés n'y ont jamais accès).

### 6.3 Règles de lecture et de télégraphie

1. **Évaluation au début du battement**, sur les positions de début de battement. Le résultat devient l'intention télégraphiée. Rien ne change pendant la Diastole : ce que le visiteur lit est vrai.
2. **Les Consignes elles-mêmes sont cachées** pendant la visite. On ne voit que leur effet : l'intention. On **déduit** la règle en la voyant se répéter. C'est le cœur du plaisir de visite : « elle se met toujours devant le Cœur quand j'approche à 2 cases ».
3. **Après la visite**, la Fiche du Creux ne montre les Consignes **que si le propriétaire les a publiées volontairement** (par défaut : **non**, v2). Publiées, on peut les **copier dans sa Bibliothèque** et les noter.
4. **Exemple de jeu de Consignes** (Ronce rêvée, défenseur de 2e salle) :
   - SI intrus à ≤ 2 cases du Cœur ALORS se placer devant cet intrus ;
   - SI je suis sous 50 % ALORS capacité de famille (*Enraciner* : immobilise l'intrus adjacent 1 temps) ;
   - SI intrus aligné ALORS Frapper ;
   - Toujours : Garder le Cœur.

### 6.4 La Bibliothèque de Consignes

Tout jeu de Consignes (défense de salle, Rêvé, Postures) se **publie, se copie et se note** comme un build. Le profil affiche « copié 1 240 fois ». Copier est gratuit. Le Respect gagné par une copie est plafonné par semaine (§13.6).

---

## 7. Les classes

**Règles communes** : une silhouette, une pose et une animation d'attente par classe, reconnaissables en silhouette noire à 48 px. 14 sorts par classe dont 6 actifs, 2 Postures. Chaque classe a **deux voies** (deux façons dominantes de la jouer) et une **ressource-signature** visible sur la grille. Tous les personnages d'un humain partagent le Bestiaire, le Creux, les métiers et le Respect (à l'échelle du compte). **4 emplacements de personnage gratuits**, jamais vendus.

**Interdit d'archétypes (v2)** : aucune classe ne reprend un costume ou un rôle visuel reconnaissable d'un autre jeu. Sont explicitement bannis : le masque à bec et le médecin de peste, le croisé et la chasuble, le pilleur de tombes et le fossoyeur, la nonne et le moine, la robe de mage étoilée, la capuche d'assassin. Chaque silhouette passe une **revue de distance** : comparaison perceptuelle contre un corpus de silhouettes de classes de jeux connus (dont les jeux de donjon gothiques), refonte au-dessus du seuil (§23). Chaque classe jouable porte **un accent de couleur vif** pris dans la palette (jamais une couleur de signal), pour qu'elle accroche l'œil d'un joueur de 18 ans comme celui d'un vétéran.

Valeurs **au niveau 20**. Mise à l'échelle des sorts : ×(1 + 0,04 × (niveau − 20)). PV de base d'un personnage : 60 + 4 × niveau (140 au niveau 20, 220 au niveau 40), plus l'équipement. Pas d'inflation de PV au-delà.

### 7.0 Tableau des rôles

| Classe | Rôle | Fantasme | Ressource | Voies | Au MVP |
|---|---|---|---|---|---|
| **Puisatier** | Contrôle de terrain, dégâts de zone | « Je redessine la salle. » | Fosses (3 max) | Terrassier (contrôle) / Sapeur (achèvement) | Oui |
| **Harponneuse** | **Dégâts à distance spectaculaires**, chaîne, traction | « Ce qui fuit, je le ramène. » | Chaînes (2 max) | Baleinière (dégâts en ligne) / Amarreuse (chaîne, traction, drain) | Oui |
| **Échafaudeur** | Protection, interposition, Ossements | « Personne ne passe. » | Ossements (3 max) | Charpente (tank) / Étai (pièges d'os) | Oui |
| **Insomniaque** | Manipulation des intentions (classe-signature) | « Je décide quand tu frappes. » | Cernes (0-3) | Somnambule (contrôle) / Cauchemar (dégâts conditionnels) | Oui |
| **Tambourineur** | Soutien rythmique, amplification des Accords | « Je bats la mesure du cœur. » | Roulements (0-4) | Cadence / Charivari | Après l'accès anticipé |
| **Rabatteur** | Pièges, capture, chasse | « Je ramène ce que les autres tuent. » | Collets (3 max) | Piégeur / Dresseur | Après l'accès anticipé |

### 7.1 PUISATIER

**Silhouette** : une tarière démesurée (vrille de forage plus haute que lui) portée sur l'épaule, un treuil à manivelle sanglé dans le dos, une corde enroulée en bandoulière, un casque de cuir à visière relevée. Forme dominante : triangle évasé. Ni pelle, ni lanterne de croque-mort. **Accent** : ocre d'os I3 et or O2 sur le treuil. **Phrase** : il fore la chair du dieu et modifie le terrain. **Faiblesse** : peu de mobilité, dégâts directs moyens.

| # | Sort | Souffle | Portée | Effet (niveau 20) | Étiquettes |
|---|---|---|---|---|---|
| 1 | **Coup de tarière** | 2 | 1 | 13-17 | Frappe |
| 2 | **Creuser** | 2 | 1-3 | Crée une Fosse (3 max ; la plus ancienne se comble). Sur une case occupée par un rang ≤ 3 : Enseveli. | Fosse, Effet |
| 3 | **Combler** | 1 | 1-4 | Une Fosse devient Remblai | Effet |
| 4 | **Déblai** | 3 | 2-4, ligne | 10-13 et Poussée 1 | Frappe, Poussée |
| 5 | **Éboulis** (lourde) | 4 | 3-5, croix 3 × 3 | 12-16 ; les cases deviennent Gravats 2 battements | Zone, Frappe |
| 6 | **Talus** | 2 | 1-2 | Élève une case en Cartilage 3 battements ; alliés derrière : -30 % dégâts à distance | Garde |
| 7 | **Remonter** | 3 | 1-3 | Traction 2 vers soi ; sort une unité d'une Fosse | Traction |
| 8 | **Glissement** | 3 | ligne de 4 | Pousse d'une case toutes les unités de la ligne | Poussée, Zone |
| 9 | **Sonde** | 2 | 2 | 11-14, ignore les Gardes | Frappe |
| 10 | **Effondrer le puits** (lourde) | 5 | 1 | 24-30 sur une cible Ensevelie (critique ×1,5 inclus) | Frappe, Fosse |
| 11 | **Repérage** | 1 | 6 | Révèle **une** Consigne d'un défenseur (la ligne qui vient de se déclencher), ou le Présage d'un boss | Marque |
| 12 | **Treuil de secours** (lourde) | 4 | 1-3 | Relève un Spectre allié sur une case de Remblai avec 40 % de PV | Effet |
| 13 | *Posture* **Fondations** | — | soi | Si je suis poussé, je ne bouge pas (1 fois par battement) | Garde |
| 14 | *Posture* **Tranchée réflexe** | 2 réservés | 1 | Si un intrus entre dans une case adjacente, Creuser sous lui (rang ≤ 3) | Fosse |

**Build « Terrassier »** : Creuser, Déblai, Talus, Glissement, Repérage, Remonter + Fondations. Il prépare les Inhumations des autres. **Build « Sapeur »** : Coup de tarière, Creuser, Effondrer le puits, Sonde, Éboulis, Treuil de secours.

### 7.2 HARPONNEUSE (nouvelle classe de lancement, v2)

**Silhouette** : longue, penchée en avant, un harpon démesuré tenu à deux mains (plus long qu'elle), un tambour de chaîne à la hanche, un ciré de marin à col montant, des bottes de pont. Forme dominante : la diagonale du harpon. Arrivée par la mer avec les Salants. **Accent** : cramoisi vif C2 `#CF5A4A` sur le ciré. **Phrase** : elle frappe de loin, enchaîne et ramène. C'est la classe des **gros chiffres** et des tirs qui traversent la salle : le moment « clip » du combat. **Faiblesse** : fragile au contact, dépend des lignes de vue.

**Ressource : Chaînes (2 max)**. Une Chaîne relie la Harponneuse à une unité pendant 2 battements ; elle est visible sur la grille comme un trait tendu.

| # | Sort | Souffle | Portée | Effet | Étiquettes |
|---|---|---|---|---|---|
| 1 | **Hameçon** | 2 | 2-4 | 11-14 ; soigne la Harponneuse de 30 % des dégâts | Frappe, Drain |
| 2 | **Harpon** | 3 | 3-6, ligne | 14-18 et crée une Chaîne (2 battements) | Frappe, Lien |
| 3 | **Ramener** | 3 | Chaîne | Traction 3 vers soi | Traction |
| 4 | **Treuil** | 2 | Chaîne | Se tracte de 3 cases vers la cible enchaînée, résolu en tête des Déplacements | Déplacement |
| 5 | **Chaîne tendue** | 2 | Chaîne | La cible enchaînée perd 1 Pas au battement suivant | Ralentir |
| 6 | **Tir de baleinier** (lourde) | 5 | ligne de 6 | 22-28 sur la première cible, -20 % par cible traversée ensuite (perce toute la ligne) | Frappe, Zone |
| 7 | **Grappin** | 2 | 1-5 | Se place sur une case adjacente à un obstacle visé | Déplacement |
| 8 | **Ligne de fond** | 3 | ligne de 4 | Les unités qui finissent un temps sur la ligne sont enchaînées | Lien, Zone |
| 9 | **Coup de gaffe** | 2 | 1-2 | 12-15 et Poussée 1 | Frappe, Poussée |
| 10 | **Harpon d'abordage** (lourde) | 4 | 2-5 | 18-22, ×1,5 sur une cible enchaînée | Frappe, Marque |
| 11 | **Saignée de chaîne** | 3 | Chaîne | 12-16 à l'ennemi enchaîné ; 50 % du montant soigne l'allié le plus proche (25 PV au plus) | Drain |
| 12 | **Rompre l'amarre** | 2 | 1-4 | Rompt les liens ennemis d'une cible : 10-12 et Choc | Frappe |
| 13 | *Posture* **Mouillage** | — | soi | Si je suis poussée, je ne bouge pas (1 fois par battement) | Garde |
| 14 | *Posture* **Contre-tension** | 2 réservés | Chaîne | Si l'ennemi enchaîné s'éloigne, Traction 1 | Traction |

**Note de rôle** : la Harponneuse remplace la Sangsue de la v1 (archétype trop proche d'un médecin de peste, nom répulsif, rôle de soutien sans fantasme de puissance). Elle garde le Lien et le drain, mais comme conséquences d'une chaîne de marin. Soin plafonné à 25 PV par action : aucune classe n'est obligatoire.

### 7.3 ÉCHAFAUDEUR

**Silhouette** : massive et rectangulaire ; un échafaudage de perches et d'os sanglé sur le dos dépasse sa tête de moitié (il y accroche les Ossements qu'il pose) ; maillet de charpentier ; gilet matelassé constellé de clous. Héritier des Cloutiers de Baptiste Premier-Clou. Ni cage-reliquaire, ni chasuble, ni armure de croisé. **Accent** : or O2 sur les clous et les ferrures. **Phrase** : il s'interpose et bâtit des murs d'os sur la grille. **Faiblesse** : dégâts faibles, lent.

| # | Sort | Souffle | Portée | Effet | Étiquettes |
|---|---|---|---|---|---|
| 1 | **Coup de maillet** | 2 | 1 | 13-17 et Poussée 1 | Frappe, Poussée |
| 2 | **Interposition** | 2 | 1-3 | Saut devant un allié pendant les Gardes ; prend les Frappes visant sa case, +30 % de Tenue | Garde |
| 3 | **Os-bouclier** | 2 | 1-2 | Pose un Ossement (30 PV, bloque déplacement et ligne de vue ; 3 max) | Os, Garde |
| 4 | **Lanterne d'appel** | 3 | soi, rayon 2 | Au battement suivant, les défenseurs à ≤ 2 cases te traitent comme « l'intrus le plus proche » | Marque |
| 5 | **Cordée** | 3 | ligne de 3 | Se déplace de 3 cases ; les alliés adjacents au départ suivent | Déplacement |
| 6 | **Échafaudage** (lourde) | 4 | rayon 2 | Garde de -40 % sur tous les alliés de la zone, ce temps | Garde, Zone |
| 7 | **Effondrement** (lourde) | 4 | Ossements | Chaque Ossement s'effondre en croix : 10-12 | Os, Zone |
| 8 | **Translation** | 2 | 1-4 | Échange sa place avec un allié | Déplacement |
| 9 | **Maillet lourd** | 3 | 1 | 16-20 et Choc | Frappe |
| 10 | **Mise en demeure** | 2 | 1-3 | Si la cible frappe un autre que toi au battement suivant, elle subit 10 | Marque |
| 11 | **Étayer** | 3 | allié adjacent à un Ossement | Soigne 12-15 ; ou relève un Spectre à 30 % | Effet |
| 12 | **Tenir le mur** (lourde) | 5 | soi | Ce battement, tu ne tombes pas sous 1 PV ; alliés adjacents : +1 Pas au suivant | Garde |
| 13 | *Posture* **Contrepoids** | — | soi | Si je suis poussé, l'attaquant est poussé de 1 | Poussée |
| 14 | *Posture* **Bouclier réflexe** | 2 réservés | 1-3 | Si un allié est sous une intention à T2, Interposition à T2 | Garde |

### 7.4 INSOMNIAQUE (classe-signature)

**Silhouette** : longiligne, **bonnet de nuit** dont la pointe finit en petite lanterne (jamais de capuche), lanterne au bout d'une perche, yeux cernés immenses, chemise de nuit sous un manteau de guetteur. **Accent** : bleu de veine vif V2 `#5E80C2`. **Phrase** : elle déplace d'un temps une intention ennemie. **Faiblesse** : dégâts faibles, dépend des intentions adverses. C'est la classe qui fait comprendre le Battement : on la montre dans la première vidéo.

**Ressource : Cernes (0-3)**. +1 chaque fois qu'une intention ennemie déplacée ou annulée par elle ne touche personne. Se dépensent pour renforcer certains sorts.

| # | Sort | Souffle | Portée | Effet | Étiquettes |
|---|---|---|---|---|---|
| 1 | **Coup de lanterne** | 2 | 1-3 | 10-14 et Marque | Frappe, Marque |
| 2 | **Contretemps** | 3 | 1-6 | Déplace d'un temps **une** intention ennemie visible : T1 → T2, T2 → T1, ou T2 → T1 du battement suivant. 1 par battement. Boss : coûte 2 Cernes. **Non lourd.** | Rêve, Garde |
| 3 | **Somnambule** | 3 | 1-4 | Le prochain déplacement télégraphié de la cible est inversé (même nombre de cases, direction opposée) | Rêve |
| 4 | **Berceuse** (lourde) | 4 | 1-4 | Annule une intention d'un ennemi de rang ≤ 3 ; coûte 2 Cernes | Rêve, Garde |
| 5 | **Cauchemar partagé** | 3 | 1-4 | Échange les intentions de deux ennemis adjacents de même catégorie | Rêve |
| 6 | **Paupières lourdes** | 2 | 1-3 | Ralentir (-1 Pas) ; au battement suivant, la cible ne peut agir qu'à T2 | Ralentir |
| 7 | **Rêve éveillé** | 2 | soi, 3 cases | Téléportation, résolue en tête des Déplacements | Déplacement |
| 8 | **Bâillement** | 2 | cône de 3 | Poussée 1 | Poussée, Zone |
| 9 | **Réveil brutal** (lourde) | 4 | croix 3 × 3 | 10-13 ; les cibles « réveillées » montrent leur Présage du battement suivant | Zone, Frappe |
| 10 | **Déjà-vu** | 3 | soi | Ton action de T1 est rejouée à T2 à 50 % | Rêve |
| 11 | **Lumière de nuit** | 2 | 1-3 | Soigne 8-10, retire Ralentir ; relève un Spectre à 25 % | Effet |
| 12 | **Heure creuse** (lourde) | 5 | zone 5 × 5 | Toutes les intentions de T1 des ennemis de rang ≤ 3 glissent à T2. **Une fois par combat.** | Rêve, Zone |
| 13 | *Posture* **Tirer par la manche** | 1 réservé | allié à ≤ 3 | Si un allié est sous une intention à T2, il recule d'une case à T1 | Garde |
| 14 | *Posture* **Nuit blanche** | — | soi | Si personne ne m'a ciblé ce battement, +1 Cernes | Effet |

**Contre-jeu** : les boss et les défenseurs de rang 5 coûtent des Cernes ; un bâtisseur peut programmer « SI battement multiple de 3 ALORS Se ramasser » pour rendre ses intentions plus difficiles à exploiter. Un Creux conçu « anti-Insomniaque » est légitime et attendu.

### 7.5 TAMBOURINEUR (après l'accès anticipé, première classe ajoutée)

**Silhouette** : tambour de peau tendue porté sur le ventre, baguettes d'os, tricorne de crieur de port, ceinture de grelots. **Phrase** : il bat la mesure du cœur ; ses Roulements amplifient les Accords. **Ressource** : Roulements (0-4), +1 par battement où un Accord est sonné à portée.

Sorts d'exemple : *Appel* (allié : sa prochaine action devient compatible avec n'importe quelle étiquette pour un Accord, 3 Souffle) ; *Contre-batterie* (annule un Accord ennemi en JcJ, 3) ; *Roulement d'os* (+20 % de Tenue aux alliés sur Remblai ou près d'un Ossement, 2) ; *Charivari* (zone 3 × 3, 9-12, Marque, 3) ; *Batterie finale* (lourde, 5 : consomme 4 Roulements, tous les Accords de ce battement ×2) ; *Pas cadencé* (Posture : si un allié est sous une intention, il gagne +10 % de Tenue) ; *Étouffoir* (une cible ne peut pas participer à un Accord, 2) ; *Ban du port* (soigne 6 par temps les alliés d'une ligne, lourde, 4).

### 7.6 RABATTEUR (après l'accès anticipé, deuxième classe)

**Silhouette** : manteau couvert de bocaux, filet sur l'épaule, chien-songe en laisse. **Phrase** : il piège, affaiblit et capture. **Ressource** : Collets (3 max), pièges posés invisibles pour les Songes mais visibles pour les alliés.

Sorts d'exemple : *Collet* (piège : immobilise 1 temps, 2) ; *Filet* (Ralentir de zone 2 × 2, 3) ; *Sifflet* (déplace un Rêvé allié de 2 cases à T1, 1) ; *Appât* (une case attire les Songes qui ont « Avancer vers l'intrus le plus proche », 2) ; *Saignée de chasse* (11-15, ×1,3 sur une cible immobilisée, 2) ; *Bocal ouvert* (lourde, 4 : +15 points de chance de capture sur une cible sous 20 % de PV, une fois par combat) ; *Laisse* (Posture : si mon Rêvé tombe sous 25 %, il revient à côté de moi) ; *Battue* (lourde, 5 : tous les Collets se déclenchent).

**Garde-fou** : le Rabatteur augmente la capture, jamais la pitié affichée, et ne permet jamais d'avoir plus de 2 Rêvés.

### 7.7 Pistes pour les saisons (non engagées)

- **Embaumeuse** : fige des cases et des unités (statuts de conservation), soutien défensif froid.
- **Duelliste d'écume** : dégâts de mêlée de dos, faible survie (nom de travail).

Une classe ne sort que si le simulateur montre qu'elle ne rend aucune autre classe obsolète, et jamais derrière un paiement (aucune classe vendue, T1 et T16). **Cible 1.0 : 6 classes** (les 4 de lancement, le Tambourineur et le Rabatteur).

## 8. Les Songes, la capture et les Rêvés

### 8.1 Ce qu'est un Songe

Une créature née d'un **souvenir du Gisant**, générée par machine (sigle œil fermé, Fiche de fabrication) et assemblée par une **grammaire de parties** en code pour les variantes. **60 familles** à l'accès anticipé complet (30 au MVP), chacune avec 3 à 5 variantes et des mutations rares. Chaque famille a un **rang** (1 à 5), une **capacité de famille** (l'action A4 des Consignes), 2 à 4 emplacements de Consignes et un **comportement par défaut** écrit par l'auteur. Au plus **3 effets lisibles** par Songe.

### 8.2 Bestiaire d'exemple (MVP)

| Famille | Souvenir d'origine | Rang | PV (niv. 20) | Capacité de famille | Comportement par défaut | Rôle typique dans un Creux |
|---|---|---|---|---|---|---|
| **Quenotte** | La première dent perdue du dieu | 1 | 40 | *Repousse* : tuée, elle renaît sur sa case après 2 battements, sauf si la case est comblée ou occupée | Avancer vers l'intrus le plus proche, mordre | Nuisance qu'il faut gérer avec le terrain |
| **Acouphène** | Un son qu'il n'a jamais cessé d'entendre | 1 | 45 | *Larsen* : Frappe en ligne de 5 cases, 9-12, toujours à T2 | Rester aligné avec l'intrus le plus proche | Tourelle de couloir |
| **Ronce rêvée** | Le jardin de son enfance | 2 | 70 | *Enraciner* : immobilise l'intrus adjacent 1 temps | Garder le Cœur | Garde du Cœur |
| **Vitrailleuse** | La lumière d'une salle où on l'attendait | 2 | 60 | *Boire la lumière* : transforme une case Vitrail en Chair et se soigne de 15 | Rester sur un Vitrail | Soigneuse de couloir |
| **Marchepied** | Sa peur des escaliers | 3 | 140 | *Dégringolade* : ligne de 3, 14-18 et Poussée 2 | Monter vers l'intrus, frapper en descente | Pousseur |
| **Remords** | Une promesse non tenue | 3 | 120 | *Hanter* : suit l'intrus le plus blessé, +30 % de dégâts contre lui | Poursuivre le plus blessé | Achèvement |
| **Clepsydre** | L'heure de sa chute | 3 | 90 | *Compte à rebours* : explose au 4e battement après sa première intention (zone 3 × 3, 25-30), sauf si elle est tuée avant | Se placer au milieu des intrus | Horloge qui force le rythme |
| **Gloutonne** | Une faim de trois siècles | 4 | 160 | *Avaler* : retire une cible de la grille 1 battement, 10 par temps | Avaler l'intrus adjacent le plus chargé | Gardienne de porte |
| **Premier Amour** | Un visage qu'il ne retrouve plus | 4 | 130 | *Je t'attendais* : échange sa place avec un intrus à portée 4 | Échanger avec l'intrus le plus proche du Cœur | Repousse les intrus loin du Cœur |
| **Vertèbre errante** | Une partie de lui qui a roulé | 4 | 200 | *Rouler* : charge en ligne jusqu'à un obstacle, Heurt aux unités sur le chemin | Garder une ligne | Mur mobile |
| **Refrain** | Un hymne oublié | 5 | 180 | *Antienne de chair* : battements pairs, +25 % de dégâts aux Songes à ≤ 3 cases | Rester derrière les autres | Boss de salle, amplificateur |
| **Paupière** | La dernière chose qu'il a vue | 5 | 170 | *Regard* : voit et annule les Gardes d'une zone 3 × 3 | Se placer face au plus gros groupe d'intrus | Anti-Échafaudeur |

**Mutations** : combinaisons de parties jamais vues (exemple : une Gloutonne à tête d'Acouphène, qui avale et crie en ligne). Elles sont rares, au sigle œil fermé doré. Les **découvreurs** d'une mutation inédite la nomment pour tout le serveur (Bestiaire canonique, idée 6.7), selon les règles anti-captation du §11.1.

**Liste canonique** : les familles et les noms de ce tableau font foi ; la partie 2 (§7.3) donne pour les mêmes familles le visuel et le lore, et ajoute les familles du MVP non listées ici (Crachin, Doux-Leurre, Cal, Mot-Oublié, Mouche-à-prière, Lendemain, Chandelière, Grelot, Cicatrice, Billard), avec leur rang. Les tables de la partie 2 sont générées depuis `packages/content`.

### 8.3 Capture

- **Où** : en fin de combat, sur les Songes vaincus, dans les régions sauvages **et** dans les Creux des autres. Capturer dans un Creux ne retire rien au Creux : on capture **une copie du rêve**.
- **Comment** (v2) : le **Bocal simple** est gratuit, lié et illimité, fourni par le Syndic (une tentative par Songe vaincu). Les **Bocaux de qualité** (Apothicairerie, puits de Moelle) ajoutent +5, +10 ou +15 points. La capture n'est plus un grind de consommables.
- **Chances affichées avant la tentative** :

| Rang | Chance de base | Pitié de capture (garantie après N **tentatives** sur la famille) |
|---|---|---|
| 1 | 60 % | 3 |
| 2 | 40 % | 5 |
| 3 | 25 % | 8 |
| 4 | 15 % | 12 |
| 5 | 10 % | 16 |

- **Variantes rares** : 3 % par capture réussie, et **pitié comptée en tentatives** (réussies ou non) : variante garantie au plus tard à la **60e tentative** sur la famille. **Coût publié en heures** dans l'encyclopédie, avec un plafond cible de **10 heures de jeu** pour une variante de rang 5 [ESTIMATION à mesurer en alpha : environ 2 h au rang 1, 4 h au rang 3, 8 h au rang 5].
- **Mutations** : 0,2 % par capture réussie, sans pitié tant qu'elle est inédite ; **une fois nommée**, la mutation entre au Bestiaire canonique et devient capturable par tous avec une pitié de 200 tentatives. Jamais requise pour une progression obligatoire.
- **Aucune rareté plafonnée dans le monde** (du type « 3 exemplaires par mois ») : interdit au §20.
- **Seuil d'alerte** fixé avant la mise en ligne : si la part des joueurs actifs de niveau ≥ 30 qui possèdent une variante dépasse 25 % le premier mois, ou reste sous 2 %, ajustement annoncé sous 7 jours, sans retrait.
- **Bonus de groupe** : +20 % par humain au-delà du premier (4 humains : +60 %), plafonné à 90 %.
- **Compteur de pitié visible** par famille, sur la fiche du Bestiaire.
- **Doublons** : chaque doublon donne des **Loyers** (monnaie liée) et de l'expérience de Bestiaire à la famille ; on garde jusqu'à 5 spécimens par famille.

### 8.4 Progression d'un Songe

Chaque famille a un **niveau de Bestiaire** (1 à 10) qui monte avec les captures, les doublons et l'usage (en Creux ou en Rêvé). Le niveau débloque un emplacement de Consigne (2 → 4), une variante d'apparence, puis une variante de capacité (exemple : Ronce niveau 7, *Enraciner* touche 2 cases). Le niveau de puissance en combat est toujours **ramené à la tranche** du combat : le Bestiaire donne des options, pas une domination.

### 8.5 Les Rêvés (compagnons) et le mode escouade

- **Jusqu'à 2 Rêvés** par personnage : des Songes capturés qui accompagnent le joueur. **Gratuits, jamais vendus**, sans ligne de butin propre.
- **Deux modes, au choix à chaque combat** (v2, réponse à la demande « jouer une équipe dans un seul client ») :
  - **Consigne** : le Rêvé agit seul selon ses Consignes. Il ne lit pas la télégraphie.
  - **Escouade** : le joueur **pilote lui-même** ses Rêvés pendant la Diastole, avec toute l'information (intentions, prévisualisation). Diastole libre en solo.
- **Garde-fous** communs aux deux modes ([D4](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) :
  - ils sont ramenés à la tranche du combat **moins 2 niveaux** ;
  - ils ne donnent **jamais de soutien critique** : soin plafonné à 10 % des PV max de la cible par battement, aucune Interposition, aucune Garde sur un allié humain (ils peuvent bloquer une case) ;
  - ils n'activent que les **Accords mineurs** ;
  - en Foyer, ils cèdent leur place à un humain au battement suivant.
- **Un spécimen est soit posté dans le Creux, soit accompagnant**. Le changement est gratuit hors combat. Un Rêvé ne meurt jamais définitivement.
- **Rentabilité comparée** (cible à valider en alpha) : seul avec 2 Rêvés, quel que soit le mode = 100 % du butin de référence ; 2 humains = 120 % chacun ; 4 humains = 160 % chacun, et environ 35 % de temps en moins par salle grâce à la planification simultanée.
- **Aucun contenu fermé au joueur solo** (v2) : tout le contenu de 1 à 40, quête principale comprise, se fait en solo. Les Profondeurs 6-7 et les boss des Abysses s'ouvrent aussi en escouade solo, avec un butin réduit (×0,6) et une pitié deux fois plus longue (§10.4). Seuls les **Grands Creux de Confrérie** restent réservés aux groupes humains, parce que chaque salle y est signée par un membre.
- **Pour les anciens multi-compteurs** : le mode escouade donne gratuitement, dans un seul client, ce que le multi-compte vendait chez l'installé.

## 9. Le Creux

### 9.1 Définition

Le Creux est l'antre tactique persistant de chaque humain, creusé dans la chair du Gisant. Techniquement, c'est du **JSON** : une suite de salles (grilles), des placements de Songes, des terrains, des Consignes et un Cœur, plus la **version des règles** avec laquelle il a été certifié. Le moteur pur partagé le valide. Physiquement, c'est **une porte** sur le Mur des Portes de la Mâchoire (puis de Côtebasse) : on voit qui entre, on voit les combats en cours pulser, on peut les rejoindre.

**100 % des joueurs ont un Creux** : à la fin du tutoriel, le jeu creuse automatiquement une première salle garnie de leur première capture, avec les Consignes par défaut. Il est publiable dès que le joueur a réussi l'Épreuve du Bâtisseur. **Créer, c'est réarranger** : on déplace des Songes qu'on a déjà, sur des gabarits qu'on a déjà.

### 9.2 Profondeurs

| Profondeur | Salles | Charge (budget de défense) | Emplacements de Consignes en tout | Accès | Visiteurs |
|---|---|---|---|---|---|
| 1 | 1 | 8 | 4 | Gratuit | Tous |
| 2 | 2 | 14 | 8 | Gratuit | Tous |
| 3 | 3 | 20 | 12 | Bail | Tous |
| 4 | 3 + Cœur gardé | 26 | 16 | Bail | Tous |
| 5 | 4 | 32 | 20 | Bail | Tous (Creux profond) |
| 6 | 5 | 38 | 24 | Bail | Humains ; escouade solo admise (butin ×0,6) |
| 7 | 6 + Chambre du Battement | 44 | 28 | Bail | Humains ; escouade solo admise (butin ×0,6) |

- **Charge** : chaque Songe coûte sa valeur de rang (rang 1 = 1 ... rang 5 = 5) ; les terrains spéciaux coûtent 1 (Veine, Écume) ; un Creux ne peut pas dépasser sa Charge. 6 défenseurs par salle au plus (plafond distinct des 4 intrus, §5.15).
- **Monter de Profondeur** coûte des **Loyers** (monnaie liée, gagnée par son Creux et par ses captures) et demande un palier de Respect de bâtisseur. On ne l'achète jamais.
- **Éditeur du MVP** : 3 salles au plus, sur **gabarits** (9 × 11, 11 × 11, 11 × 13, chacun en 4 variantes de terrain), Consignes 8 × 8. Profondeurs 4 et plus après le MVP.

### 9.3 Le Cœur et les objectifs

Chaque Creux choisit un objectif pour sa dernière salle :
- **Atteindre le Cœur** : un humain doit finir un temps sur la case du Cœur ;
- **Tenir** : survivre N battements (6 à 10) ;
- **Vaincre le Gardien** : le Songe désigné Gardien (rang le plus élevé du Creux, +50 % de PV) doit tomber.

Les salles intermédiaires se gagnent en éliminant les défenseurs ou en atteignant la porte de sortie de la salle (au choix du bâtisseur, affiché sur la porte).

### 9.4 Exemple de Creux : « La Gorge aux Escaliers » (Mafalda, Recife, cote 6)

- **Salle 1, « Le Palier »** (9 × 11, Veines vers le sud) : 3 Acouphènes alignés au fond, 2 Quenottes. Consigne des Acouphènes : « SI intrus aligné ALORS Larsen ; Toujours : Reculer d'une case ». On apprend vite qu'il faut marcher en diagonale et ne jamais finir sur une Veine.
- **Salle 2, « La Rampe »** (11 × 11, Callosités en escalier) : Marchepied, Gloutonne adossée à un mur, Ronce. Piège signature : le Marchepied pousse les intrus vers la Gloutonne. (C'est la salle de l'exemple du §5.12.)
- **Salle 3, « Le Dernier Étage »** (11 × 13, objectif *Atteindre le Cœur*) : Premier Amour posté au Cœur avec « SI intrus à ≤ 2 cases du Cœur ALORS Je t'attendais (échange) », Clepsydre au centre. Le groupe doit atteindre le Cœur avant l'explosion du 4e battement, alors que quiconque s'approche est renvoyé au milieu de la salle.
- **Certification** : cote 6, réussite des équipes de référence 38 %, durée médiane 13 min. Épreuve du Bâtisseur réussie par Mafalda au 3e essai.
- **Épitaphe** affichée à l'entrée (grammaire fixe, choisie par Mafalda) : « Ici, on monte. On ne redescend pas. »

### 9.5 Certification

À chaque publication, le serveur fait jouer le Creux par des **équipes de référence** déterministes de chaque tranche (les 4 classes, des builds de référence, l'IA de référence qui lit la télégraphie comme un bon joueur).

- **Test séquentiel à arrêt anticipé** : on s'arrête dès que l'intervalle de confiance sur le taux de réussite est assez étroit, **calculé par tranche** (et non par composition d'équipe). Triage par une IA gloutonne bon marché, contrôle par l'IA de référence et MCTS sur les Creux frontières. Budget de calcul **à mesurer en spike T3** avec la vraie IA de référence (partie 3, §1.4).
- **Cote observée** (v2) : après 30 visites humaines distinctes, le robinet est indexé sur la **réussite humaine observée**, et non plus sur la cote simulée. La simulation sert à publier et à refuser ; les humains fixent la paie.
- **Pendant un Spasme**, le robinet d'un Creux est payé sur une cote recalculée sur échantillon (10 % des Creux re-simulés sous le mutateur, les autres plafonnés à ×1,0 jusqu'à re-cote).
- **Sorties** : une **cote de 1 à 10**, un taux de réussite, une durée médiane, la salle la plus meurtrière, une tranche de niveau recommandée.
- **Refus de certification pour le butin** : taux de réussite **> 95 %** (Creux-ferme) ou **< 3 %** (Creux-mur), durée simulée au-delà des plafonds du §5.14, combat qui ne se termine pas (boucle de soins), agencement signalé.
- Un Creux non certifié reste **visitable pour le plaisir**, sans butin du robinet, avec une étiquette claire.
- **Épreuve du Bâtisseur** : le propriétaire doit réussir son Creux une fois lui-même (avec ses Rêvés, ou en groupe) avant la publication. Cela tue le Creux impossible.
- **Une publication par jour** au plus ; les modifications mineures (déplacer un Songe d'une case) passent par une **re-certification rapide** (50 combats) plafonnée à 3 par jour.
- **Recotation ou décertification automatique** : si, sur 30 visites humaines distinctes, la réussite humaine s'écarte de plus de 25 points de la réussite simulée, dans un sens ou dans l'autre, le Creux est recoté (ou décertifié s'il sort de la bande 3-95 %) et le bâtisseur reçoit un rapport (« tes Consignes exploitent une faiblesse de l'IA de référence »). Constante unique au §23.

### 9.6 Le rapport du matin

Une **seule carte**, jamais une liste interminable. Exemple :

> **Cette nuit, 11 visiteurs dans la Gorge aux Escaliers.** 9 ont échoué, dont 6 dans la Rampe. 1 groupe a atteint ton Cœur : voici le replay de 20 s. Ton Creux a perçu **84 Loyers**. +12 Respect de bâtisseur. 2 visiteurs ont laissé un Murmure de salut. Ta Gloutonne a été copiée dans 3 Bibliothèques.

- Tous les textes du rapport sont des **gabarits écrits à la main** par l'auteur, remplis par des chiffres. Aucun texte généré.
- Le replay de 20 s choisit le moment le plus spectaculaire selon des règles (plus gros retournement de PV, Accord, arrivée au Cœur), pas une IA.
- **Notification facultative** (navigateur, Steam, Discord), une par jour au plus, désactivée par défaut.

### 9.7 Ce que le propriétaire gagne et ne perd jamais

- **Il ne perd jamais rien** : aucun Songe, aucune monnaie, aucun objet. Un visiteur qui réussit ne vole rien.
- **Il gagne** des **Loyers** (monnaie liée) et du **Respect** de bâtisseur, en fonction des **visiteurs humains uniques**, pondérés par l'âge et la réputation de leur compte, plafonnés par semaine (§14.5). Rien quand les visiteurs sont de sa Confrérie ou sont déjà venus plus de 3 fois dans la semaine.
- **Visite réussie** : le propriétaire reçoit le replay et un **gain de Respect** (« ton Creux a été vaincu avec panache ») : être battu est aussi une fierté.

### 9.8 Modération des agencements

- **Aucun texte libre** dans un Creux : nom tiré d'une grammaire écrite à la main (exemple : « La » + lieu + « aux » + objet), épitaphe choisie dans une liste de phrases fixes.
- **Aucune image téléversée**, aucune génération côté joueur.
- **Risque restant** : une grille peut dessiner un symbole offensant avec des Callosités ou des Songes. Parade : un **détecteur de motifs** (comparaison des matrices d'obstacles avec une bibliothèque de symboles interdits, à plusieurs échelles et rotations), **signalement pondéré** par la réputation, **dépublication automatique** au-delà d'un seuil et **revue humaine sous 72 h**. Les obligations de signalement et de contact du DSA s'appliquent ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)).
- **Vitrine éditorialisée** : la page d'accueil du Mur ne montre que des Creux certifiés et bien notés. Le hasard découvre le reste.

---

## 10. Progression

### 10.1 Axe vertical : court (niveaux 1 à 40)

| Tranche | Région (canonique, partie 2 §4) | Durée cible à 5 h par semaine | Ce qui s'ouvre | Disponible |
|---|---|---|---|---|
| 1-10 | La Mâchoire (Gencives, Langue, Barbe) | 1 semaine | 6 sorts sur 14, 2 Rêvés, Creux Profondeur 1 | Accès anticipé |
| 10-20 | La Mâchoire (Palais, Port des Molaires), la Gorge | 2-3 semaines | 10 sorts, Postures, Profondeur 2, Confrérie, fin de l'Acte I | Accès anticipé |
| 20-30 | Côtebasse (6 quartiers sur 12 à l'accès anticipé) | 3-4 semaines | 14 sorts, Profondeurs 3-5, métiers avancés, Joutes classées | Accès anticipé |
| 30-40 | L'Œil Clos, l'Oreille, le Ventre | 3-4 semaines | Osselets de socle, accès aux Abysses | **Au calendrier de l'auteur** (cible interne : accès anticipé + 4 mois), annoncé sans date tant qu'il n'est pas prêt |
| 40 | Les Abysses | — | Endgame horizontal, boss nommés | Après les régions 30-40 |

- **Règle de confiance (v2)** : **aucune région ni aucun niveau ne s'ouvre par un objectif mondial**. Le contenu de progression arrive quand l'auteur l'a fini. Les objectifs des Spasmes ouvrent seulement des cosmétiques, des fresques, des Feuillets de lore et des toponymes (§12.5). Le Bail ne vend que ce qui existe (§16).
- **Niveau 40 en 10 à 12 semaines** à 5 h par semaine (contrat de temps n°5). **Kit de classe complet au niveau 30** (exigence ≤ 50 de D7).
- **Le jeu commence au niveau 1** : défi réel dès la première heure (le premier Creux visité est celui d'un vrai joueur) ; chaque mise à jour touche au moins deux tranches.
- **Expérience** : combats, quêtes, première visite d'un Creux (forte), capture d'une nouvelle famille (forte). **Élan hors ligne** : ×2 sur l'expérience de combat, accumulé hors ligne jusqu'à 7 jours (« le dieu t'a rêvé pendant ton absence »).
- **Option d'expérience ralentie** (×0,5 ou ×1) pour ceux qui veulent apprendre leur classe (demande des forums).

### 10.2 Équipement

- **6 emplacements** : Arme, Couvre-chef, Mante, Ceinture, Amulette, **Osselet**.
- **4 statistiques** de base : **Vigueur** (PV), **Mordant** (% de dégâts), **Tenue** (% de réduction, plafond 50 %), **Acuité** (bonus des critiques de placement, plafond +0,3). Jamais de Souffle ni de Pas sur l'équipement.
- **Budget de statistiques par emplacement**, identique pour toutes les sources : il reste le **plafond**. Les objets diffèrent par la **répartition** et par des **traits**.
- **Traits combinables (v2)** : chaque objet porte 1 à 2 traits tirés d'une grammaire publique (exemples : « +1 portée à Os-bouclier », « Harpon crée une Chaîne de 3 battements », « vos Fosses comptent comme Callosité pour les Heurts »). Deux traits d'une même famille sur deux objets forment un **ensemble** qui modifie un sort. C'est là que vivent les builds des optimiseurs.
- **Objets nommés (v2)** : chaque boss nommé (fins d'acte, boss sauvages, Abysses) lâche des **objets finis nommés** (exemple : *la Toise du Barbier*), avec **table publique** et **pitié affichée** (garanti au plus tard à la 15e victoire). Ils respectent le budget ; leur prestige vient de leur trait unique et de leur apparence. Le frisson du drop revient sans casser l'économie du craft.
- **Paliers** tous les 10 niveaux ; un objet de palier précédent reste viable par l'**Ajustage** (craft qui remonte un objet d'un palier en gardant ses traits).
- **Le craft fournit le gros de l'équipement** ; le drop fournit des composants rares et les objets nommés ([économie §D](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)). Le crafteur **signe** ses objets.
- **Sertissage** (le jeu de risque) : ajouter un trait supplémentaire à un objet avec des Éclats de Songes. Probabilités **affichées**, échec qui consomme les Éclats mais ne détruit jamais l'objet, pitié affichée. Aucune amélioration aléatoire payante.

### 10.3 Axes horizontaux (à l'échelle du compte)

| Axe | Mesure | Plafond | Récompense visible |
|---|---|---|---|
| **Bestiaire** | Familles capturées, niveaux de Bestiaire, variantes, mutations nommées | 60 familles × 10 niveaux | Variantes d'apparence, titres, portraits au Bestiaire public |
| **Profondeur du Creux** | 1 à 7 | 7 | Salles, Charge, emplacements de Consignes, décors |
| **Respect** | Réputation de bâtisseur et de visiteur | Paliers 1 à 20, puis prestige | Profil, titres (« Main sûre », « Ruine-Creux »), accès à la vitrine |
| **Bibliothèque** | Jeux de Consignes publiés, copiés, notés | — | « Copié 1 240 fois », classement mensuel |
| **Grimoire** | Accords découverts et nommés | — | Nom gravé pour toujours |
| **Panthéon** | Creux entrés au Panthéon | — | Donjon permanent, nom gravé à l'entrée |

### 10.4 Le Graal : les Osselets du Gisant

- **Sept Osselets majeurs** (une par grande partie du corps : Mâchoire, Côtes, Ventre, Main, Cœur, Œil, Abysses), chacun avec un **socle garanti par la quête** (Osselet de socle) et des **variantes prestigieuses** lâchées par les **boss nommés des Abysses**. Le nom joue sur le jeu d'enfant : on rassemble les osselets d'un dieu (v2 : le mot « Relique » est retiré avec toute la couche liturgique).
- **Effet** : un Osselet occupe l'emplacement Osselet, respecte le budget de statistiques et ajoute **un modificateur de sort** (exemples : *Osselet d'aube* : Contretemps peut viser une intention de boss sans coût de Cernes, une fois par combat ; *Molaire du Syndic* : Os-bouclier a 45 PV ; *Rotule pèlerine* : +1 case à Cordée ; *Larme figée* : Saignée de chaîne soigne aussi la Harponneuse de 20 %).
- **Variantes** : même modificateur, apparence unique visible sur le personnage, et un second trait mineur. **Table publique**, multiplicateurs compris. **Jamais sous 1 % sans pitié** : chaque boss nommé a une pitié affichée (variante garantie au plus tard à la **40e victoire** en groupe humain, à la **80e** en escouade solo). **Une voie solo existe vers chaque Osselet**, plus lente mais réelle.
- **Seuil d'alerte fixé avant la mise en ligne** : si plus de 15 % des joueurs de niveau 40 actifs ont une variante donnée dans le premier mois, correction annoncée sous 7 jours dans le fil d'origine, sans retrait des objets déjà obtenus.
- Les variantes sont **échangeables après un palier de confiance** (§14.6) ; les Osselets de socle sont liés.

### 10.5 La quête ultime : « Ce que rêve le Gisant » (structure canonique v2)

La colonne vertébrale de quête est **écrite à la main** (environ 35 quêtes principales et 40 secondaires pour les niveaux 1-30 à l'accès anticipé, environ 60 et 90 pour 1-40), en **trois actes et un épilogue**. La partie 2 (§8.2) détaille les quêtes ; les noms et la structure ci-dessous font foi.

| Acte | Niveaux | Titre | Régions | Question narrative | Fin d'acte | Disponible |
|---|---|---|---|---|---|---|
| I | 1-20 (gratuit) | **L'État des lieux** | Mâchoire, Barbe, Gorge | Qui loue le cadavre d'un dieu, et à qui ? | Boss **Le Hoquet** (Gorge). Révélation complète : **aucun cliffhanger avant la zone payante**. | Accès anticipé |
| II | 20-30 | **La Lumière facturée** | Côtebasse, Main Ouverte (événements) | Pourquoi le dieu rêve-t-il encore ? | Boss **Le Refrain sans bouche** | Accès anticipé |
| III | 30-40 | **Ce que rêve le dieu** | Œil Clos, Oreille, Ventre | Qui veut qu'il dorme à jamais ? | Boss **la Nourrice**, cheffe de la Berceuse | Calendrier de l'auteur |
| Épilogue | 40 | **Les Abysses** | Abysses | Faut-il le laisser dormir ? | **Trois boss nommés** à l'ouverture (Celui-Qui-Tombe, la Mère-Dent, le Premier Cauchemar), puis un par saison | Calendrier de l'auteur |

**Exemples de quêtes** (textes courts, au plus 80 mots par étape, destination toujours indiquée) :
- **« Les clés »** (niveau 1, tutoriel) : débarquer, gagner un premier combat, capturer une Quenotte. Le Creux et les Consignes viennent plus tard dans la première heure (§17).
- **« Quittance de lumière »** (niveau 6) : le Syndic te facture la lumière qui passe entre deux côtes. Tu remontes la fuite jusqu'à une **Vitrailleuse** qui boit la lumière. Choix : la capturer (et la loger chez toi, ta quittance augmente : gag récurrent) ou payer la quittance (Moelle, petit puits). Récompense : premier décor de verre.
- **« La dent qui ne repousse pas »** (niveau 12) : toutes les Quenottes repoussent, sauf une. Enquête en trois combats sauvages, révélation : le dieu a perdu cette dent en mordant quelqu'un. Premier fragment du lore de la chute.
- **« Inventaire après décès »** (niveau 18) : un notaire Locataire veut inventorier le dieu pièce par pièce pour le vendre. Tu l'escortes dans trois Creux choisis par lui (de vrais Creux de joueurs certifiés, cote 2-4, tirés dans la vitrine). C'est la quête qui montre que **le monde est fait par les autres**.
- **« Les Prédicateurs ont tort »** (récurrente, à chaque Spasme) : contribuer à l'objectif pour faire mentir le pronostic. Récompense cosmétique cumulative.
- **« La Berceuse »** (niveau 38, PEGI 16) : la Nourrice endort des Creux entiers pour que plus personne ne s'y batte et que le dieu ne s'agite plus. Choix moral sans branche de monde : la livrer au Syndic ou la laisser chanter. Le choix change ton titre et une ligne de ton rapport du matin, pas le monde.

**L'objectif ultime du personnage** : réunir les **sept Osselets de socle**, ce qui donne le titre de **Main pleine** et le décor de Profondeur 7 « Chambre du Battement ». **L'objectif ultime du bâtisseur** : entrer au **Panthéon**.

## 11. Endgame

Tout est horizontal, rattrapable, sans quotidienne.

| Activité | Format | Humains | Récompense | Cadence |
|---|---|---|---|---|
| **Creux profonds** (Profondeurs 5-7 des autres) | 20-45 min | Profondeur 5 : solo admis ; Profondeurs 6-7 : 2 à 4 humains, ou escouade solo à butin ×0,6 | Robinet mondial haut, composants rares | Permanent |
| **Joutes du Battement** (JcJ) | 2 contre 2 et 3 contre 3, normalisé | 2-6 humains | Classement saisonnier, cosmétiques indexés sur le pic de cote | **Dès l'accès anticipé** (§15) |
| **Boss de monde en direct** (v2) | Un boss colossal découpé en **arènes de 4 reliées** : les dégâts sont cumulés entre toutes les arènes, les phases sont communes, chaque arène voit les autres pulser | Jusqu'à 200 humains en même temps (50 arènes de 4) | Cosmétiques et titres, fragment de lore | Toutes les deux semaines, à deux horaires (Europe, Amériques) |
| **Boss des Abysses** (3 à l'ouverture de la région) | 10-15 min, 18-25 battements | 2-4 humains, ou escouade solo (pitié ×2) | Variantes d'Osselets, objets nommés, pitié affichée | Hebdomadaire cumulable sur 3 semaines |
| **Grands Creux de Confrérie** | 6-12 salles, chaque membre signe une salle | 2-4 humains | Prestige de Confrérie, décors | Permanent |
| **Panthéon** | Concours mensuel à thème ; classement = réussite × votes de visiteurs uniques × simulation | Bâtisseurs | Donjon permanent, nom gravé | Mensuel (premier concours à M+2 de l'accès anticipé) |
| **Spasmes** | Mutateur mondial et objectif coopératif | Tous | Fresques, Feuillets, toponymes, cosmétiques cumulatifs | Toutes les deux semaines |
| **Bestiaire canonique** | Chasse aux mutations | Tous | Nommer une créature (règles du §11.1) | Permanent |
| **Grimoire** | Découverte d'Accords cachés | Groupes humains | Nommer un Accord (règles du §11.1) | Vagues à chaque Spasme |
| **Époques rêvées** (saisons) | 8-12 semaines, 15-25 h, règles mutantes | Tous | Prestige rapatrié | À partir de M+3 de l'accès anticipé |
| **Nuits du Gisant** | Mode secondaire de bâtisseurs : tournoi asynchrone de Creux et d'escouades programmées, résolu la nuit | 0 (Consignes) | Classement de bâtisseurs, cosmétiques | Chaque nuit, après l'accès anticipé |

**Les Époques rêvées** (saisons) : « le dieu rêve d'une autre époque ». Chaque saison change une règle de fond (exemples : *Époque des Os* : pas de soin, Ossements doublés ; *Époque de la Faim* : toutes les Gloutonnes). Mêmes règles de confort et de récompense que le monde permanent, fin annoncée au jour 1, prestige rapatrié (titres, cosmétiques, Bestiaire), jamais la puissance ni l'économie. Elles se déroulent **dans le même monde**, sur une aile du Mur des Portes, jamais sur un serveur séparé.

### 11.1 Découvertes : contre la captation par les plus organisés (v2)

Le premier jour, une guilde outillée d'un simulateur ou un influenceur peut épuiser les découvertes énumérables. Règles :
- **Vagues** : les Accords cachés et les mutations deviennent découvrables **par vagues** à chaque Spasme, par région et par langue de chat, et non tous en même temps.
- **Plusieurs découvreurs** : sont gravés au Grimoire ou au Bestiaire les **10 premiers groupes** de la semaine qui sonnent l'Accord ou capturent la mutation, pas seulement le premier.
- **Nommage réservé** : le nom est choisi par vote entre ces groupes, à condition qu'ils comptent **une majorité de comptes de plus de 30 jours au palier de confiance**, puis validé par l'auteur en lot hebdomadaire (délai de 72 h).
- **Conditions contextuelles** : une partie des Accords cachés ne se déclenche que sur un terrain ou pendant un Spasme précis, ce qui les rend moins énumérables par un solveur.
- **Toponymie** : même règle (10 premiers groupes, nommage par les comptes anciens).

## 12. Monde et format MMO

### 12.1 Géographie : le corps du Gisant (canonique v2)

Les dix régions de la partie 2 (§4.2) sont canoniques. Tableau de disponibilité :

| Lieu | Rôle | Niveaux | Accès | Disponible |
|---|---|---|---|---|
| **La Mâchoire** | Hub-port, **Mur des Portes**, **Étal** (marché entre les dents), tavernes, Syndic | 1-20 | Gratuit | Accès anticipé |
| Gencives, Langue, Palais, Port des Molaires, **la Barbe** | Régions sauvages de la Mâchoire | 1-20 | Gratuit | Accès anticipé |
| **La Gorge** | Descente vers le thorax, boss de l'Acte I | 16-20 | Gratuit | Accès anticipé |
| **Côtebasse** | Second hub, ville dans les côtes, Galerie des Côtes, ateliers des métiers avancés | 20-30 | Bail | Accès anticipé (6 quartiers sur 12) |
| **La Main Ouverte** | Pèlerinage et événements (Panthéon, cérémonies du Grimoire, boss de monde) | Tous | Gratuit pour les événements | Accès anticipé (événements) |
| **L'Œil Clos, l'Oreille, le Ventre** | Régions de l'Acte III | 30-40 | Bail | Calendrier de l'auteur |
| **Les Abysses** | Endgame, boss nommés | 40 | Bail | Calendrier de l'auteur |
| **Le Cœur Arrêté** | Sommet de la saga | — | — | Scellé (après la 1.0) |

**Mécaniques de terrain régionales** : au MVP, seules deux sont produites et chiffrées (les **Dents qui bougent** de la Mâchoire et les **Rais de lumière taxée** de Côtebasse, qui réduisent de 1 le coût d'un sort et ne montent jamais le Souffle). Les autres arrivent avec leur région, chacune avec ses tests de règles et sa certification. Aucune mécanique ne cache une intention (la « Pénombre » de la v1 est retirée).

### 12.2 Format

- **Shard unique** mondial, **quadrilingue à l'accès anticipé** (v2) : **FR et EN complets**, **ES et PT-BR** pour l'interface, l'encyclopédie, les pings et l'Acte I, puis les quêtes des Actes II et III dans les 3 mois. Canaux dynamiques par carte (plafond par carte, placement pondéré par langue, Confrérie, amis et « déjà croisés »). La communication reste prioritairement FR, ES et PT-BR.
- **MMO-léger** ([D2](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) : 2 hubs denses où tous les services sont concentrés, combats instanciés mais **visibles et rejoignables**, régions sauvages petites, monde agrandi par paliers au calendrier de l'auteur, jamais rétréci.
- **Dimensionné pour le pari, avec un repli** (v2) : le design vise **3 000 connectés simultanés** (canaux, boss de monde, files, Mur des Portes à quartiers) et reste juste à 30 grâce au contenu asynchrone. On conçoit pour la foule et on dégrade proprement, plutôt que l'inverse.
- **Exploration** en déplacement libre ; **la grille est réservée au combat**. Transitions de carte invisibles à tester au spike de rendu.
- **Aucun donjon lancé depuis un menu** : chaque Creux est une porte physique. Les portes populaires deviennent des lieux de foule (file visible, encouragements, Murmures de salut).
- **Calcul de densité** : cartes de contenu actives ≈ joueurs connectés à l'heure creuse / 8. **Le contenu principal est asynchrone** : à 30 connectés, il reste des milliers de Creux à visiter (T15 neutralisé) ; à 3 000, le Mur se découpe en quartiers et les boss de monde absorbent la foule.
- **Infrastructure** prête pour ×5 le pic attendu, **test de charge à au moins 10×** avant toute annonce [anecdote de l'étude, non généralisable : 150 joueurs simultanés ont suffi à faire tomber un concurrent navigateur].

### 12.3 Le Mur des Portes, et les portes du monde

L'écran-lieu central du jeu. Un mur de chair et d'os de plusieurs centaines de mètres, couvert de portes. Chaque porte affiche :
- le **nom** du Creux et de son bâtisseur, son **drapeau de langue** ;
- la **cote** (1-10), le **taux de réussite**, la **durée estimée**, la **Profondeur** ;
- la marque **« jamais visité par toi »** et la marque **« Foyer »** (pulsation lumineuse si un combat ouvert est en cours, avec le nombre de places libres) ;
- le sigle **main** (fait par un humain) et, si le bâtisseur est connecté, une **lanterne allumée**.

**Filtres** : cote, durée, langue du bâtisseur, Confrérie, amis, « nouveautés », « Panthéon », « résiste le plus ». **Vitrine** de l'auteur en tête : 12 portes choisies chaque semaine.

**Le bâtisseur est présent (v2)**. Ce n'est pas un navigateur de serveurs : un Creux a un **maître de maison**.
- Il peut **regarder en direct** toute visite de son Creux (spectateur, sans pouvoir), poser des **pings** visibles des visiteurs et laisser un Murmure.
- Pendant un Foyer ouvert, il peut **prendre le contrôle d'un défenseur** (un seul, pendant au plus 3 battements par salle) : il planifie à la place des Consignes, sous la même télégraphie. C'est un **mode asymétrique en direct**. Les visiteurs le savent (la lanterne s'allume au-dessus du défenseur) et gagnent +20 % de butin et de Respect pour la salle. Le bâtisseur ne gagne rien de plus que du Respect : aucune incitation à la collusion.
- **Portes dispersées dans le monde** : chaque bâtisseur peut aussi percer **une porte de terrain** dans une région sauvage déjà débloquée, sur des parois prévues à cet effet. On les découvre en explorant (marque « jamais visité »), comme les Antres de l'auteur. Le monde ouvert garde ses raisons d'exister : régions à mécanique propre, familles de Songes qu'on ne capture que là, récolte d'Équarrissage, boss sauvages, toponymie, portes cachées.

### 12.4 Foyers publics

Les combats en cours (Creux et rencontres sauvages) **pulsent** sur le Mur et sur la carte. Un joueur de la bonne tranche peut **regarder** (mode Spectateur, sans pouvoir) ou **rejoindre au battement suivant** s'il reste une place ou un Rêvé à remplacer.

Règles v2, contre la coopération subie :
- **Fermé par défaut** pour un groupe d'amis ou de Confrérie ; **ouvert par défaut** seulement pour un groupe formé par l'outil de groupe ou pour un joueur solo qui coche « Foyer ouvert ».
- **Respect minimal** réglable à la porte (par défaut : palier 3).
- **Vote d'exclusion** au battement suivant (majorité des humains présents ; l'exclu ne perd rien et garde le butin des salles franchies).
- **Karma de perturbation** : signalements confirmés et exclusions répétées éloignent des Foyers ouverts pendant 7 jours. Jamais de sanction automatique définitive.

### 12.5 Spasmes (toutes les deux semaines)

- **Annoncés 7 jours avant** (bandeau, Discord, encyclopédie). Ils commencent le mercredi à 18 h (heure de Paris), avec une **rotation** une fois sur trois à 20 h (heure de São Paulo) pour les Amériques.
- **Mutateur** qui traverse tous les Creux et toutes les régions. La liste canonique des douze premiers (partie 2, §8.3) fait foi ; mutateurs réutilisables d'une saison à l'autre. Exemples :

| Spasme | Mutateur |
|---|---|
| **Fièvre** | Tous les 3 battements, 4 cases (graine visible) deviennent Écume brûlante pour 1 battement, télégraphiées ; des Grelots apparaissent |
| **Crampe** | Tous les 4 battements, la grille se contracte d'une rangée sur un bord annoncé |
| **Hoquet** | Tous les 3 battements, toutes les unités sont poussées d'une case dans une direction annoncée |
| **Frisson** | Lignes de vue limitées à 5 cases |
| **Rêve lucide** | Les défenseurs montrent aussi leur **Présage** du battement suivant (zone grisée, sans temps) |
| **Insomnie** | Pas de capture ; +50 % de Loyers |

- **Objectif coopératif normalisé par humain actif** (exemple : « 40 battements par Locataire actif sous Fièvre ») : la même réussite est accessible à 300 et à 30 000 joueurs. Sa réussite révèle **une fresque, un Feuillet de lore écrit à la main, un toponyme ou une vague d'Accords cachés**, jamais une région ni un niveau.
- **Pronostic des Prédicateurs du Réveil** (« 71 % que la fresque reste muette »), calculé sur la participation normalisée. Si les joueurs réussissent, l'annonce reçoit le tampon **DÉMENTI**. Jamais punitif : un objectif manqué garde sa progression pour le Spasme suivant.
- **Production** : un agent prépare hors ligne le catalogue de leviers et les simulations ; l'auteur valide (temps réel estimé : 30 à 45 min par Spasme, Feuillet compris).

### 12.6 Fournées (départs à égalité dans le même monde)

Une **Fournée** par mois : une date fixe, une aile du Mur des Portes réservée 4 semaines aux Creux de la Fournée, un tableau d'objectifs communs, un **créateur animateur** (micro-compte de 2 000 à 40 000 abonnés), un insigne permanent. Jamais de nouveau serveur permanent ([T20](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). Un débutant n'arrive jamais dans un lieu sans vétéran ni économie.

### 12.7 Instances et persistance

| Élément | Persistance |
|---|---|
| Hubs, régions sauvages | Monde partagé, canaux dynamiques |
| Combats | Instances visibles, rejoignables, rejouables par lien |
| Creux | Persistants, versionnés, re-certifiés à chaque changement de règles |
| Panthéon | Donjons permanents du monde |
| Époques rêvées | Ailes du même monde, fin annoncée |
| Replays | Graine + commandes (quelques Ko), conservés **30 jours** (constante §23), permanents s'ils sont épinglés ou liés au Panthéon, au Grimoire et aux records |

---

## 13. Social

Principe : **le social est une incitation, jamais un mur** (socle n°13). Le produit, ce sont les autres (L3), y compris quand ils dorment.

### 13.1 Un humain = un client

- **Un humain, un client, un Creux.** Écrit dans la charte au jour 1 (« au départ ou jamais »). Détection multi-client côté serveur ; une session concurrente du même humain est un signal d'alerte.
- **4 emplacements de personnage gratuits**, tous partageant le Bail, le Creux, le Bestiaire, les métiers et le Respect. Un seul personnage suffit (contrat de temps n°7).
- **Aucune cause du multi-compte** ([D4](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) : métiers et récolte à l'échelle du compte ; Rêvés gratuits et **mode escouade** pour jouer une équipe dans un seul client ; aucune quête solo calibrée pour un groupe ; aucun confort de pilotage vendu ; rien à farmer en plusieurs fenêtres (chaque Creux est différent et le robinet est dégressif).

### 13.2 Groupe

- **Outil de groupe local au shard**, au lancement, avec son anti-abus ([signal 21](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)) : filtres de tranche, de langue et de Respect ; verrou de niveau (pas de « portage » d'un niveau 10 dans une Profondeur 6) ; **karma d'abandon** (quitter un Creux en cours trois fois dans la semaine repousse dans la file) ; plafond de récompense.
- Le **Mur des Portes** est l'outil de groupe physique : on se rassemble devant une porte, on lance un ping « 2 places », on descend.
- **Liste « déjà joué avec »** et recommandation après chaque combat (un clic, positif seulement, à la manière des recommandations de FFXIV).
- **Objectif de densité** : un partenaire humain en moins de 2 minutes pour le contenu principal, à l'heure de pointe ; les Foyers et les Rêvés comblent le reste.

### 13.3 Confréries (guildes)

- **5 à 50 membres** (les données sur la taille des guildes et la limite de Dunbar, [architecture sociale §1.3](../../etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md)).
- **Grand Creux de Confrérie** : chaque membre **signe une salle** (6 à 12 salles), réservé aux humains. C'est le contenu et la vitrine de la Confrérie.
- **Rangs** : Doyen, Gardiens de clés, Locataires, Sous-locataires (essai de 14 jours). Journal d'activité, coffre partagé avec journal de transactions.
- **Quartier** sur le Mur des Portes : une bannière et un groupe de portes adjacentes.
- **Intégration Discord** : webhooks (Foyers ouverts, rapport hebdomadaire, Accords découverts), bot officiel.
- **Règle anti-collusion** : visiter le Creux d'un membre de sa Confrérie ne rapporte rien au propriétaire, mais rapporte normalement au visiteur.

### 13.4 Communication sans langue commune

- **Pings iconographiques** sur la grille et sur le Mur, écrits à la main dans les trois langues pour l'infobulle : « je prends celui-ci », « attends mon T2 », « Accord ? », « je bloque la ligne », « garde le Cœur », « recule », « bien joué », « merci ».
- **Lexique de signaux** couvrant toute la coordination tactique : un groupe FR / ES / PT-BR mélangé joue ensemble dès la première minute.
- **Chat libre** par canaux de langue, pour adultes (PEGI 16), avec sourdine automatique, signalement, ban humain et exposé des motifs.
- **Traduction automatique du chat** : **activée par défaut dans les groupes multilingues** (v2), désactivable, **étiquetée du sigle œil fermé** (c'est un texte de machine), toujours avec l'original au survol.
- **Expression libre modérée (v2)** : noms de Confrérie en texte libre (relus avant affichage public), **carte de visite de Creux** en texte libre court (80 caractères, filtre, signalement, réservée aux comptes au palier de confiance, affichage désactivable par le visiteur), chat de groupe libre. L'humour des joueurs a sa place ; les noms gravés à jamais restent, eux, sous grammaire.
- **Murmures de salut** : un visiteur peut laisser dans un Creux une des 12 phrases fixes (« Respect », « J'reviendrai », « Ta Gloutonne est un crime »...). Jamais de texte libre dans un Creux.

### 13.5 Entraide

- **Portiers** (réseau novice) : des joueurs de Respect ≥ 8 qui s'inscrivent pour accueillir les nouveaux au Mur. Canal dédié, plafonné ; exclusion publique en cas d'abus. Récompense : Respect et titre, jamais de monnaie échangeable.
- **Bourse des services** (économie de services officielle, [D6](../../etude/00-synthese/SECRETS-DU-SUCCES.md)) : un vétéran propose d'escorter un débutant dans un Creux, un bâtisseur commande un **audit** de son Creux (un joueur de cote élevée le visite et laisse un replay commenté par pings). Contrat, prix en Moelle, **séquestre** libéré à la fin, réputation des deux côtés. L'entraide payante devient un métier traçable plutôt qu'une « dalle à 10 000 ».
- **Mode « jouer avec un proche »** : la mise à niveau vers le bas permet à un niveau 40 d'accompagner un niveau 5 sans tout écraser (butin calculé sur la tranche).
- **Rêvés prêtés** : on peut prêter un de ses Rêvés à un ami pour 24 h (il garde ses Consignes, son propriétaire gagne un peu de Respect).

### 13.6 Respect (réputation)

- **Respect de bâtisseur** : visiteurs humains uniques, réussites « avec panache », copies de Consignes, notes. Plafonné par semaine.
- **Respect de visiteur** : premières réussites, Creux de cote élevée, recommandations reçues, aide aux débutants.
- **Pertes de Respect** : abandons répétés, signalements confirmés. Jamais de Respect négatif affiché publiquement (pas de pilori).
- Le Respect débloque des paliers (Portier, vitrine, Profondeurs), jamais de la puissance.

---

## 14. Économie

**Doctrine** : libre mais blindée ([D6](../../etude/00-synthese/SECRETS-DU-SUCCES.md), confiance haute), conçue contre l'agent-botteur et contre la **demande** de monnaie, sans prison pour l'honnête.

### 14.1 Monnaies

| Monnaie | Nature | Sources | Usages |
|---|---|---|---|
| **Moelle** | Échangeable (Étal, échanges directs entre comptes au palier de confiance) | Robinet mondial des Creux de tranche ≥ 20, combats sauvages et quêtes de tranche ≥ 20, ventes aux PNJ plafonnées | Achats à l'Étal, Bocaux de qualité, frais de craft, Sertissage, charges du Syndic, voyages, Bourse des services |
| **Moelle liée** | Liée au compte | **Tout** le contenu de la zone gratuite (niveaux 1-20) et toute part de butin au-delà des plafonds | Mêmes usages que la Moelle, sauf l'échange |
| **Loyers** | Liée au compte | Son Creux (visiteurs uniques), doublons de captures, quêtes de bâtisseur | Creuser (Profondeurs), décors de Creux, re-certifications au-delà du quota, niveaux de Bestiaire |
| *Aucune monnaie premium* | — | — | — |

**Règle v2** : la **zone gratuite ne produit aucune valeur échangeable**. Un bot qui farme la Mâchoire sans payer n'accumule rien de revendable. Ce n'est pas un privilège du Bail : un compte gratuit au palier de confiance peut vendre ce qu'il possède d'échangeable (par exemple ce qu'on lui a donné).

Entiers 64 bits, transactions atomiques, identifiant unique par objet de valeur, bilan de conservation nocturne (tout écart d'une unité déclenche une alerte de duplication).

### 14.2 Robinets (faucets)

- **Le robinet mondial des Creux** : le butin d'une salle franchie est tiré dans une table mondiale dont le débit dépend de la **cote** (cote simulée à la publication, puis **cote observée** après 30 visites humaines, §9.5) : cote 1 : ×1,0 ; cote 5 : ×1,8 ; cote 10 : ×3,0. **Dégressivité** : premier passage d'un Creux donné dans la semaine ×1,0 ; deuxième ×0,5 ; troisième ×0,25 ; ensuite ×0,1. **Le propriétaire ne crée ni ne perd jamais de butin.**
- **Plafond hebdomadaire de Moelle échangeable par humain vérifié** (et non plus par personnage), cumulable sur 3 semaines. Un compte non vérifié a un plafond quatre fois plus bas. **Au-delà du plafond, rien n'est coupé** : le surplus est converti en **progression liée** (Moelle liée, expérience de Bestiaire, Respect, jetons cosmétiques). La longue session du vétéran reste récompensée sans nourrir le marché.
- **Butin de haute cote** : au-delà de la cote 7, la moitié du butin est liée (les Creux qu'un solveur fait le mieux sont ceux qui paient le plus).
- **Combats sauvages et quêtes** : Moelle et composants, dégressifs par jour.
- **Ventes aux PNJ** : plafonnées par semaine, prix plancher (liquidité de base).

### 14.3 Puits (sinks)

Cible : **ratio puits/robinets entre 0,90 et 1,00**, inflation du panier de référence de 0 à +2 % par mois ([économie §A](../../etude/06-complements/economie-mmo-faucets-sinks-rmt.md)).

| Puits | Part visée de la Moelle créée | Note |
|---|---|---|
| **Taxe de l'Étal** (3 %, exonération sous 500 Moelle pour les comptes de moins de 30 jours) | 8-12 % | Porte sur le volume échangé |
| **Bocaux de qualité** (capture) | 8-12 % | Le Bocal simple est gratuit (v2) ; la qualité reste un puits désiré |
| **Frais de craft, Ajustage et Sertissage** | 20-30 % | Le jeu de risque lisible |
| **Charges du Syndic** (lumière de vitrail, éclairage et décors de luxe du Creux, bannières de Confrérie) | 15-25 % | Puits de luxe sans plafond, satirique |
| **Voyages** (Ascenseurs des côtes, barques de la Langue) | 5-10 % | Petit et invisible |
| **Frais de la Bourse des services** (2 %) | 2-3 % | Sur les contrats |
| **Solde net visé** | 0 à +5 % | Légèrement positif en début de jeu, négatif en fin de jeu |

**Prix d'entrée du nouveau joueur** : un kit complet de son palier doit coûter au plus **3 à 5 heures** de jeu de son niveau. Prix de référence affichés à l'Étal contre l'asymétrie qui fait payer les nouveaux 3 à 4 fois trop cher.

### 14.4 Métiers (à l'échelle du compte)

| Métier | Matière | Produit | Mini-jeu (jamais de récolte vide) |
|---|---|---|---|
| **Équarrissage** (récolte) | Songes vaincus, nodules de chair | Os, nacre, bile, Éclats | Une grille de découpe de 5 × 5 en 3 coups : chaque coup bien placé donne un composant de qualité. 20 secondes, aucune répétition de 3 heures. |
| **Osserie** | Os, nacre | Armes, Ossements décoratifs | Assemblage à budget : répartir les statistiques dans le budget du palier |
| **Parcheminerie** | Peaux-parchemins, fils de veine | Mantes, couvre-chefs, ceintures | Idem |
| **Apothicairerie** | Écume, larmes, Éclats | **Bocaux**, fioles de combat (exemple : *Arythmie* : décale d'un temps l'intention d'un Songe de rang ≤ 2, 1 par combat ; *Sel de cernes* : +1 Cernes), onguents | Dosage en 3 curseurs, recettes à découvrir |
| **Vitraillerie** | Verre de rêve, pigments | Décors de Creux, teintures, bannières, cadres de portes | Composition de motifs (cosmétique pur) |

- **Signature du crafteur** sur chaque objet (nom gravé), historique d'objet consultable.
- **Commandes** : un joueur dépose une commande à l'Étal (« 20 Bocaux de qualité 3 »), un artisan l'honore.
- **Aucune progression de métier par clics répétés** : l'expérience de métier vient des **projets** (premier objet d'une recette, commandes honorées, objets portés par d'autres).

### 14.5 Anti-collusion des Creux

- Les gains du propriétaire (Loyers, Respect) dépendent des **visiteurs humains uniques**, pondérés par le **palier de confiance** et la **position dans le graphe de visites** (constantes au §23 : poids 0,25 pour un compte de moins de 7 jours, 0,5 avant 30 jours, 1 ensuite et au palier de confiance).
- **Pas de poids nul par appareil ou par réseau** (v2) : les couples, les colocations, les familles, les cybercafés et les IP partagées d'Amérique latine jouent normalement. Le réseau n'est qu'un signal parmi d'autres pour le graphe.
- **Plafond hebdomadaire** de Loyers par Creux (exemple : 600 par semaine), quelle que soit la popularité.
- **Rien** pour les visites de sa propre Confrérie, ni d'un visiteur déjà venu 3 fois dans la semaine.
- **Graphe de visites** : les cliques de comptes qui se visitent mutuellement et exclusivement sont détectées et neutralisées (gains à zéro, revue humaine).
- **Red team d'agents** avant l'alpha (spike S4) : tout schéma qui dépasse **1,3 fois le revenu honnête** déclenche une révision du modèle.

### 14.6 Anti-bot et anti-RMT

**Hypothèse de travail (v2)** : un bot est **un agent qui pilote le moteur du client**. Le moteur est déterministe et livré au navigateur (prévisualisation), la formule est publiée, les intentions sont télégraphiées : un solveur parfait se construit en quelques heures. On ne cherche donc pas à l'empêcher de jouer bien ; on fait en sorte que **jouer bien en masse ne rapporte rien de revendable**.

**Par design** :
- **La zone gratuite ne produit aucune valeur échangeable** (§14.1).
- **Plafond de Moelle échangeable par humain vérifié** (palier de confiance : passkey + vérification par un tiers sans stockage de pièce). Une ferme de 100 comptes non vérifiés plafonne 25 fois plus bas que 100 humains.
- **Butin de haute cote lié à 50 %** ; les variantes d'Osselets et les objets nommés sont échangeables seulement au palier de confiance.
- **Nommage** (Accords, mutations, toponymes) réservé aux comptes anciens au palier de confiance, avec délai de vérification humaine (§11.1).
- **Consignes masquées par défaut** (§6.3) et jamais envoyées brutes au client visiteur.
- **Mains absentes** : un personnage qui laisse son plan par défaut jouer 2 battements de suite passe en « mains absentes » : butin échangeable nul, butin lié réduit de moitié, expérience complète (on ne punit pas la déconnexion). Étendu aux sessions dont la variance de décision est anormale (signal faible, toujours revu par un humain).
- **Restrictions ciblées** fondées sur l'**ancienneté et le palier de confiance, jamais sur le statut payant** : pas de vente à l'Étal avant 10 heures de jeu, le niveau 12 et l'Épreuve du Bâtisseur réussie (constante §23). Jamais d'échange réservé à la Confrérie (T17).
- **Bandes de prix sur 72 h**, **séquestre de 24 h** sur les ventes aberrantes, délai minimal avant de modifier une offre, **ordres plancher et plafond de PNJ** sur les ressources de base, historique d'objet, pas de dépôt au sol des objets de valeur.
- **Ce qui fait le prestige ne s'achète pas**, même en Moelle : Creux, captures canoniques, Panthéon, Grimoire, Respect, Osselets de socle. Le Bail ne se paie pas en Moelle.

**Par détection** (agent Sentinelle, décision humaine) : graphe des échanges (l'argent converge vers des mules), revenu horaire par activité (alerte au-delà de 1,5 fois la médiane), écart humain/référence par Creux, **gel automatique** d'une variation de richesse anormale avec revue humaine (sous 24 h en semaine ; le week-end, le gel est prolongé jusqu'au lundi, comme l'annoncent les CGU), bans en vagues publiés, retour au signaleur. Le temps de décision en Diastole (« un humain hésite ») n'est qu'un **signal faible** : il se simule trivialement.

**Test** : la red team S4 inclut un **agent-solveur qui pilote le moteur du client** ; critère : son revenu échangeable par heure et par humain vérifié ne dépasse pas 1,3 fois celui d'un bon joueur humain.

**Ni captcha, ni QTE anti-bot, ni prison.**

### 14.7 Transparence

**Rapport économique mensuel public** (généré par l'agent Économiste, relu et signé par l'auteur) : masse monétaire, robinets et puits par source, indice des prix, Gini, bans, Creux décertifiés, taux de capture réels contre taux affichés. Une économie publiée remplace une équipe de community managers.

---

## 15. PvP et politique

### 15.1 Ce qui existe

| Forme | Quand | Règles |
|---|---|---|
| **Visiter un Creux** | Dès le jour 1 | JcJ asynchrone consenti : un humain contre la pensée d'un autre (et parfois contre le bâtisseur en direct, §12.3). Personne ne perd rien. |
| **Joutes du Battement** | **Dès l'accès anticipé** (v2) | **2 contre 2 et 3 contre 3**, les deux camps planifient simultanément. **Télégraphie partielle** : on voit **les cases** visées par l'adversaire (son plan se dessine en direct), **pas le temps** (T1 ou T2). L'ordre de résolution reste fixe et affiché. La lecture domine la devinette : on sait où il frappera, on doit deviner quand. Puissance normalisée (équipement neutre, Osselets désactivés). Files solo et équipe séparées, classement saisonnier, récompenses **cosmétiques** indexées sur le **pic de cote**. Coefficients JcJ séparés du JcE. Plafond de 16 battements, mort subite au 12e. Diastole de 30 s. |
| **Défis de Confrérie** | Accès anticipé + 3 mois | Joutes 3 contre 3 entre Confréries, tableau mensuel, bannières. |
| **Revanche** | Dès le jour 1 | Tableau « les Creux qui t'ont résisté », revanche en un clic. |
| **Nuits du Gisant** | Après l'accès anticipé | Mode secondaire de bâtisseurs (escouades programmées contre Creux). Pas un pilier JcJ. |

**Feuille de route JcJ publiée, sans date** : arènes classées par saison, tournois communautaires outillés (salons privés, observateurs, replays), puis, si la population le permet, des **guerres de quartiers** sur le Mur des Portes (prestige seulement, jamais de ressources contrôlées).

### 15.2 Ce qui n'existe pas

- **Aucun JcJ en monde ouvert**, aucune agression non consentie, aucune perte en JcJ.
- **Aucune guerre de territoire à ressources** : elle exige une masse critique et elle détruit la confiance quand elle est vide (T15).

### 15.3 Politique

- **Pas de pouvoir individuel** (contre-exemple documenté : politique trop tôt, trop vide, trop exploitable).
- **Politique collective par les Spasmes** : tout le monde contribue à l'objectif, le pronostic public dramatise, le DÉMENTI célèbre.
- **Assemblée des Locataires** (consultative) : un sujet par mois, sondage pondéré par le temps de jeu, seuil de 70 % (à la manière d'OSRS), compte-rendu en moins de 4 semaines, tableau public « retenu / écarté et pourquoi / livré ». **Catégories non votables** : intégrité (charte, économie), accessibilité.
- **Satire institutionnelle** : le Syndic du Gisant publie des « procès-verbaux d'assemblée » (textes de l'auteur) qui commentent les résultats des Spasmes.
- **Quartiers de Confrérie** sur le Mur : rivalité cosmétique (classement des Grands Creux), jamais de ressources contrôlées.

## 16. Modèle économique (rappel pour le game design)

Le modèle est détaillé dans la partie 3 ; ce qui suit fixe les contraintes de design.

- **La Mâchoire, gratuite et illimitée** : niveaux 1-20 et l'Acte I complet, les 4 classes, la capture, **son propre Creux en Profondeurs 1-2 (publiable)**, la visite des Creux de cote ≤ 4, **et n'importe quel Creux reçu par lien, une fois, quelle que soit sa cote** (v2 : le moteur viral ne bute pas sur le paywall), les Rêvés et le mode escouade, les Foyers, les Joutes non classées, le chat, la Confrérie (adhésion).
- **Le Bail** : 6,99 € par mois, 17,99 € par trimestre, 59,99 € par an, **par humain, tous personnages**. Prix régionaux : environ 4,49 € (ES), R$ 17,90 (BR), 3,99 $ (Amérique latine). **Il ne vend que ce qui existe** (v2). À l'accès anticipé : niveaux **21-30**, Côtebasse (partie ouverte), Profondeurs 3-5, toutes les cotes, Joutes classées, création de Confrérie et Grands Creux, éligibilité au Panthéon. Le reste (régions 30-40, Abysses, Profondeurs 6-7) est affiché sur une **feuille de route publique sans date** et n'est jamais écrit dans les CGV comme un dû.
- **Aucune boutique, jamais** : tous les cosmétiques et décors se gagnent (précédent : un MMO à abonnement simple sans boutique, plus de 36 000 abonnés le premier mois pour une prévision de 10 000 à 15 000, [D5](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Aucune capacité économique vendue** : l'Étal ne dépend jamais du Bail, seulement de l'ancienneté et du palier de confiance.
- **Seul geste payant social** : offrir un Bail à un autre joueur.
- **Garanties** : prolongation automatique après une maintenance longue ; jamais de suppression d'un compte payant ; **plan de fin de vie** (préavis, serveur publiable, **Creux exportables** en JSON).
- **Que devient le Creux d'un joueur dont le Bail expire ?** (v2) Il reste **entièrement publié, visitable et jouable par les autres**, toutes Profondeurs comprises, et continue de percevoir des Loyers. Seule son **édition** au-delà de la Profondeur 2 est gelée jusqu'à la reprise d'un Bail. L'œuvre n'est jamais prise en otage.
- **Tension assumée** : l'étude signale le « mur du paywall ». Parade : l'Acte I est une histoire **complète**, sans cliffhanger ; la limite est dite dès la page d'accueil ; la zone gratuite est une vraie tranche partagée du monde (le précédent de 2005 : environ 17 % de conversion, contexte d'époque) et non un ghetto.
- **Repères** (alignés sur la partie 3, §6.4) : environ **430 Baux** couvrent les coûts fixes de l'accès anticipé ; environ **1 000** paient en plus 2 000 € nets au dev ; le pari (12 000 à 20 000 Baux) représente environ **42 000 à 70 000 € nets encaissés par mois**.

## 17. Onboarding

Règle d'or : **premier combat en moins de 90 secondes après le lancement, une notion par combat, toute l'information dans le jeu** ([piliers §3.12](../../etude/00-synthese/piliers-du-succes.md)). Le premier contact tue plus que le contenu ([signal 10](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)) : 40 minutes et 12 problèmes avant de jouer chez l'installé, 19 % des possesseurs Steam d'un MMO tactique concurrent qui finissent le tutoriel.

### 17.1 Les 5 premières minutes (v2 : une notion par combat)

| Temps | Ce qui se passe | Notion apprise | Garde-fou |
|---|---|---|---|
| 0:00 | Page d'accueil web, bouton **Jouer** (aucun compte, aucun téléphone, aucune boutique). Sur Steam : lancement direct. | — | Chargement initial ≤ 20 Mo (constante §23), portable à GPU intégré et 8 Go |
| 0:10 | Trois planches, passables : « Il y a trois siècles, un dieu est tombé. Il rêve encore. Toi, tu as besoin d'un toit. » Sigle œil fermé visible dès la première image, avec son infobulle. | La divulgation est la fiction | Aucune voix, texte de l'auteur |
| 0:30 | Choix de la silhouette parmi les 4 classes (un clic, changeable gratuitement jusqu'au niveau 10). | — | Une phrase par classe |
| 0:45 | **Premier combat** dans les Gencives, grille 7 × 7, une **Quenotte**. Elle télégraphie une morsure sur ta case. Une main dessinée montre : glisse d'une case, puis frappe. Un seul temps. | **Lire une intention et l'esquiver** | Diastole libre, prévisualisation complète, annulation |
| 1:30 | Victoire. Une fenêtre propose de **capturer** la Quenotte (60 %, garantie dans ce tutoriel). | **Capturer** | Bocal simple gratuit |
| 2:30 | Deuxième combat : deux Acouphènes. L'un frappe à T1, l'autre à T2. | **Les deux temps** | — |
| 4:00 | Troisième combat : ta Quenotte t'accompagne ; tu la pilotes (escouade). | **Un Rêvé** | — |
| 5:00 | Tu sors du tunnel : **le Mur des Portes**, la foule, les portes qui pulsent. « Ces portes, ce sont les autres. » | La promesse, vue | Au moins 10 autres joueurs visibles (sinon, Portiers et Foyers mis en avant) |

**Plafond de jargon** : **au plus 15 termes propres** visibles avant le niveau 10 : Battement (avec T1 et T2), Souffle, Pas, Accord, Songe, Rêvé, Bocal, Creux, Consigne, Mur des Portes, Foyer, Moelle, Cote, Spasme, Bail. L'interface dit « Planifier » et « Résoudre » ; les mots Diastole et Systole vivent dans l'encyclopédie et l'ambiance. Postures, Loyers, Respect, Charge, Fournée, Murmures et Spectre (affiché « À terre » avant le niveau 10) arrivent ensuite, un par écran. Chaque terme est relu par les traducteurs natifs pour vérifier qu'il ne se télescope avec aucun autre en ES, PT-BR et EN.

### 17.2 La première heure (le Creux et les Consignes étalés)

| Minute | Étape | Ce qu'on vérifie |
|---|---|---|
| 5-12 | **Premier Creux d'un vrai joueur** (cote 1, choisi dans la vitrine de l'auteur, une salle). Défaite possible sans perte. | On comprend qu'un humain a conçu ce qu'on affronte (sigle main, nom, drapeau) |
| 12-20 | Quête « Les clés » : deux combats sauvages, deuxième capture ; puis **premier Foyer** (groupe formé par l'outil). Si aucun humain n'est disponible, un **Portier** est appelé ; en dernier recours, un Antre de démonstration avec 2 Rêvés clairement étiquetés. | La planification simultanée avec des humains ; les fantômes alliés |
| 20-25 | **Sauvegarde du compte** proposée (passkey ou e-mail, jamais de téléphone), après le plaisir et jamais avant. | Aucun abandon forcé |
| 25-35 | Le Syndic te tend un bail et une pelle : « Creuse. » Tu creuses **ta première salle** (gabarit unique) et tu y poses ta Quenotte. | **Le Creux** (créer = déplacer) |
| 35-45 | **Premier Accord complet** avec un humain (trait doré, combat aménagé). | Le cœur social du combat |
| 45-55 | Ta Quenotte reçoit sa **première Consigne** (une ligne, trois choix, en icônes). **Épreuve du Bâtisseur**, **publication**. Ou bien choisir une **Consigne préconçue nommée** (« Garde-porte », « Harceleuse ») sans rien programmer. | 100 % des joueurs ont un Creux publié |
| 55-60 | Choix de trois **projets** (une quête, un métier, un Creux de la vitrine) et invitation à la prochaine **Fournée**. Écran : « Cette nuit, d'autres descendront chez toi. » | Fin de la zone guidée sans « et maintenant ? » |

### 17.3 Après la première heure

- **Objectifs de 20 minutes** affichés en permanence ; fil narratif continu jusqu'au niveau 10.
- **Révélation progressive de l'interface** : Bibliothèque, Étal, Bourse des services et filtres avancés apparaissent quand ils deviennent utiles.
- **Mode reprise** pour les revenants : écran « ce qui a changé » (règles, Spasmes manqués, ton Creux pendant ton absence), respec gratuit, Creux reconverti et re-certifié automatiquement, quête de retour.
- **Le jeu satellite « Le Creux à partager »** (navigateur et Discord, sans compte) sert d'onboarding externe : visiter le Creux de l'auteur, construire le sien en 5 minutes, partager le lien. Un Creux créé dans le satellite est **importable** dans le jeu complet.

---

## 18. Accessibilité

Le retrait d'une seule option fait partir une catégorie entière de joueurs (un joueur daltonien quitte l'installé après le retrait du mode tactique monochrome, 630 likes). Règle : **une option d'accessibilité ne se retire jamais** et n'est jamais soumise au vote.

### 18.1 Lisibilité

- **Vue tactique vectorielle de première classe**, commutable à tout moment, jamais retirée : la richesse de l'art généré ne doit jamais gêner la lecture (P5 cède à P2).
- **Intentions codées par forme ET couleur ET chiffre** : cercle « 1 » pour T1, losange « 2 » pour T2, motif hachuré pour les zones, flèche pour les déplacements.
- **Palettes daltoniennes** (protanopie, deutéranopie, tritanopie) et **mode monochrome à fort contraste**.
- **Silhouettes à 48-64 px** vérifiées par le linter ; contour d'encre unifié ; la vue tactique affiche le rang du Songe par un nombre de pointes.
- **Taille du texte** de 80 % à 200 %, police lisible pour la dyslexie en option.

### 18.2 Temps et charge mentale

- **Solo : Diastole libre par défaut** (aucun minuteur).
- **Groupe** : **40 s plus réserve de 120 s par défaut** (v2) ; option de groupe « Diastole vive » (25 s + 75 s) choisie à la porte ; option « entre amis » sans minuteur. Butin identique dans tous les cas (le temps n'est pas une difficulté).
- **Systole accélérable ou passable**, résumé du battement en icônes consultable après coup.
- **Annulation** de toute action tant que la Diastole n'est pas close.
- **Encyclopédie générée depuis les données** : chaque sort, chaque Songe, chaque terrain, chaque Accord connu, chaque formule.

### 18.3 Motricité, son, sensibilités

- **Jouable entièrement au clavier**, à la souris seule ou à une main ; raccourcis entièrement remappables ; aucune action à maintenir ni à répéter rapidement.
- **Indices sonores** des intentions (un timbre par temps), son réglable par source (musique, ambiance, battement du dieu, interface).
- **Interface en DOM** compatible avec les lecteurs d'écran pour les menus, l'encyclopédie, le rapport du matin et l'Étal.
- **Filtre « chair apaisée »** : les textures organiques (pores, alvéoles, pulsations) sont remplacées par des aplats stylisés, pour la **trypophobie** et les sensibilités au corps. C'est une contrainte propre à un monde fait de chair, à prévoir dès le pipeline d'assets.
- **Réduction des pulsations et des flashs** (les Veines, le battement, les Spasmes) pour l'épilepsie photosensible ; aucun effet stroboscopique.
- **Option « Systole sans tremblement »** (pas de secousse de caméra).

### 18.4 Matériel et réseau

- Portable à GPU intégré, 8 Go de mémoire, 60 images par seconde dans un hub de 40 joueurs visibles ; mode « économie » à 30 images.
- **Tolérance à la latence** : le tour par tour simultané supporte 300 ms sans dommage ; la Diastole se clôt côté serveur avec 1 s de grâce.
- Reconnexion qui rend la main au battement suivant.

---

## 19. Qualité de vie

- **Armurerie** : jeux de sorts, Postures et équipement enregistrés par personnage, changement gratuit et instantané hors combat.
- **Bac à sable de Consignes** : tester son Creux contre les équipes de référence sans publier, avec un replay immédiat et la salle la plus meurtrière.
- **Replays par lien** (graine + commandes, quelques Ko), **clip vertical de 20 s** en un clic, ouverture dans le navigateur sans compte.
- **Prévisualisation** de tout : dégâts, Accords, Heurts, intentions après Contretemps.
- **Filtre de portes enregistrable** (« Creux de 10 minutes, cote 4-6, jamais visités »).
- **File d'attente visible** devant les portes populaires, avec estimation du temps ; on peut faire autre chose en attendant (rappel au moment de descendre).
- **Inventaire à l'échelle du compte**, recherche, tri, comparaison d'objets avec le budget de statistiques affiché.
- **Étal** avec prix de référence, historique de 30 jours, commandes et alertes de prix.
- **Rapport du matin** sur le web et dans Discord, sans lancer le jeu.
- **Fin automatique** des combats d'issue certaine ; **Systole ×4** retenue par défaut si le joueur la choisit.
- **Signalement de bug en jeu** avec capture automatique (état, graine, commandes, 30 s à 2 min d'actions), traité par un agent et relu.
- **Journal de transactions** consultable par le joueur.
- **Écran « Comment ce jeu est fait »** et Fiche de fabrication de chaque objet, accessibles en jeu.
- **Cross-progression** navigateur et Steam (un compte, un Creux).
- **Mode photo** pour son Creux (cadrage, lumière de vitrail), sans retouche par IA.

---

## 20. Ce qui est explicitement INTERDIT dans le design

Chaque interdit est **écrit dans la charte publique** ou dans la bible de design, et chaque mise à jour est auditée contre cette liste.

### 20.1 Confiance et argent (L1, T1, T2, T3, T16)

1. Toute **boutique**, toute **monnaie premium**, tout **hasard payant**, tout bonus d'expérience ou de butin payant.
2. Vendre l'**escouade**, les **Rêvés**, des **emplacements** (personnages, Consignes, Rêvés, salles), du **confort** ou du **temps**.
3. Payer le Bail en Moelle ou vendre de la Moelle (aucun marché argent → monnaie officiel).
4. Rémunérer les bâtisseurs en **argent réel** (toute boucle visites → euros devient une ferme à collusion).
5. Changer le modèle économique en défaveur des joueurs ; vendre le futur ; **accès anticipé payant**.
6. Supprimer un compte qui a payé.

### 20.2 Temps et perte (L4, T6, T9)

7. **Perte hors ligne** de quoi que ce soit ; **destruction** d'un Creux ; vol de butin au propriétaire.
8. **Minuteurs d'attente**, énergie, coffres à ouvrir dans 8 heures, **quotidiennes**, séries de connexion punitives.
9. Événement limité qui donne de la **puissance** (seulement des cosmétiques, qui reviennent).
10. **Wipe** du monde permanent ; refonte sans remboursement à 100 % et sans re-certification des Creux.
11. Contenu de quête solo calibré pour un groupe.

### 20.3 Combat (L6, D3)

12. **Miss binaire** sur un sort principal ; hasard après la décision.
13. **QTE**, parade de réflexe, fenêtre de temps réel.
14. **Souffle ou Pas** augmentés par l'équipement, un Osselet ou un terrain (seules des réductions de coût sont permises) ; plus d'une action lourde par battement.
15. Plus de 4 intrus ou plus de 6 défenseurs dans un combat ; défenseur passif ; dégât sans parade lisible ; animation non accélérable.
16. Intention qui change pendant la Diastole.

### 20.4 IA et contenu (L10, L11, T13, P5)

17. **Génération IA côté joueur** (aucun champ de texte qui produit une image ou une créature).
18. **Texte ou voix générés face au joueur** (tout texte est écrit ou réécrit et signé par un humain ; la traduction automatique du chat est étiquetée œil fermé, avec l'original au survol).
19. **IA maître du jeu**, IA qui décide d'une règle, d'un équilibrage publié ou d'une sanction sans humain.
20. **IA qui conçoit un Creux** ou un donjon permanent (le sigle main ne ment jamais).
21. Image générée sans sigle œil fermé ni Fiche de fabrication ; **sigle main sur un élément auquel un agent a contribué** (il porte « main outillée ») ; musique Suno ou Udio ; voix IA ; modèle hors liste blanche.
22. Mots publics interdits : « vibe coded », « fait par Claude », « en X heures », « 100 % IA », « plus besoin d'équipe ».

### 20.5 Contenu des joueurs

23. **Texte libre gravé à jamais** (noms d'Accords, de mutations, de lieux) ; **image téléversée**. Seules exceptions modérées : la carte de visite de Creux (80 caractères, filtrée, signalable) et les noms de Confrérie relus.
24. Publier un Creux sans Épreuve du Bâtisseur ; plus d'une publication par jour.

### 20.6 Monde et social (L3, T5, T10, T20)

25. **Multi-compte simultané**, multi-fenêtre, outils de multi-boxing.
26. **Nouveau serveur permanent**, phasage par quête, donjon lancé depuis un menu.
27. **JcJ non consenti**, perte en JcJ, JcJ en monde ouvert.
28. **Échange réservé à la Confrérie**, captcha, prison anti-bot, retrait d'une fonction aimée à cause des bots.
29. Pouvoir politique individuel sur les autres joueurs.
35. **Rareté plafonnée dans le monde** (« N exemplaires par mois ») ; **contenu de progression ouvert par un objectif mondial** ; **vendre un contenu qui n'existe pas encore**.
36. Foyer ouvert par défaut pour un groupe d'amis ; Creux d'un ancien abonné rendu injouable aux autres.

### 20.7 Image, univers, communication

30. **Montrer une base vue de haut** dans le marketing (l'étiquette « Clash »). La première image est toujours une cordée de 4 humains en plein combat sous une voûte de côtes rêvée, intentions télégraphiées visibles.
31. **Corps exhibé**, peau visible dans les plans larges, gore anatomique réaliste, imagerie sexuelle sur la chair du dieu, **symboles et lexique religieux réels** (croix, fleurs de lys, auréoles, chasubles, vocabulaire liturgique). Le cadavre est un paysage onirique et sacré, validé par un test sur image fixe.
32. Tout **nom, personnage, lieu, classe ou élément d'IP** d'Ankama ou d'un autre jeu ; se présenter comme « successeur de » quoi que ce soit ; « Dofus-like » dans la communication.
33. Retirer une option d'accessibilité ; la soumettre au vote.
34. Notification manipulatrice (« ton Creux est attaqué, connecte-toi ! ») : le rapport du matin est une carte, pas une alarme.

---

## 21. Angles morts traités (ce à quoi on ne pense pas)

| Angle mort | Pourquoi c'est un piège | Décision |
|---|---|---|
| **Le joueur qui ne veut pas construire** | La plupart des joueurs d'un jeu à créer jouent sans créer. | Creux automatique, Consignes par défaut, « créer = réarranger ». Un Creux non retouché reste valable. Seuil du spike : ≥ 15 % de bâtisseurs actifs, pas 100 %. |
| **Le Creux qui trompe le simulateur** | Une Consigne peut exploiter une faiblesse de l'IA de référence. | Décertification automatique si les humains échouent beaucoup plus que prévu (§9.5), et l'IA de référence est améliorée chaque mois avec ces cas. |
| **Le Creux-ferme** | Un Creux facile mais certifié ferait farmer tout le monde. | Refus au-dessus de 95 % de réussite, robinet indexé sur la cote, dégressivité par Creux et par semaine. |
| **La collusion entre amis** | Des comptes qui se visitent pour gonfler leurs gains. | Visiteurs uniques pondérés, rien pour la Confrérie, plafonds, graphe de visites, red team à 1,3× le revenu honnête. |
| **Le symbole offensant dessiné en Callosités** | Une grille de pixels est une image. | Détecteur de motifs, signalement pondéré, dépublication automatique, revue < 72 h. |
| **Les changements de règles** | Un patch peut casser des milliers de Creux. | Chaque Creux stocke sa version de règles ; conversion automatique, re-certification nocturne, rapport au bâtisseur ; jamais de dépublication silencieuse. |
| **Les replays après un patch** | Un replay rejoué avec de nouvelles règles diverge. | Le replay stocke la version du moteur ; les anciennes versions restent chargeables. |
| **Le joueur qui part 6 mois** | Son Creux doit-il disparaître ? | Jamais. Scellé au-delà de la Profondeur 2 sans Bail, toujours visitable, rapport cumulé à son retour (« 4 312 visiteurs pendant ton absence »). |
| **Le joueur banni** | Son Creux reste-t-il dans le monde ? | Dépublié, archivé, jamais réattribué. Les Accords et mutations qu'il a nommés gardent leur nom sauf si le nom lui-même était abusif (cas impossible : grammaire fixe). |
| **La porte trop populaire** | Une file infinie devant un Creux de créateur. | Visites illimitées en parallèle (un Creux est un gabarit, pas une salle physique), file uniquement pour rejoindre un Foyer précis ; les Foyers saturés en ouvrent d'autres. |
| **Le Rêvé qui joue mieux qu'un humain** | Le mode héros a « tué le jeu communautaire » chez l'installé. | Rêvés à -2 niveaux, soutien plafonné, Accords mineurs, aucune ligne de butin, en mode Consigne comme en escouade ; bonus de groupe humain de +20 % par humain. A/B des plafonds en alpha. |
| **La capture dans le Creux d'un autre** | Le propriétaire perdrait-il son Songe ? | Non : on capture une copie du rêve. Le propriétaire gagne même un peu de Respect quand une de ses créatures est capturée chez lui. |
| **Le fuseau horaire** | Les Spasmes et les Foyers en pleine nuit pour le Brésil. | Rotation des horaires de Spasme, contenu principal asynchrone, Nuits du Gisant résolues la nuit de chaque fuseau. |
| **La lecture de l'IA par la cible** | 19 avis FR hostiles sur 24, d'abord pour la non-divulgation. | Trois sigles (œil fermé, main outillée, main), Fiche de fabrication. Un Creux est **agencé et programmé** par un humain ; ses créatures sont rêvées et marquées comme telles (on ne prétend jamais le contraire). Aucune image IA publique avant le verrouillage de la DA ; spike S2 avec bascule vers l'hybride dès **20 %** de rejet. |
| **Le texte qui « sent l'IA »** | Une seule phrase repérée colle une étiquette. | Aucun texte généré face au joueur ; textes courts, écrits et signés ; relecture native ES et PT-BR créditée. |
| **La trypophobie et le dégoût** | Un monde de chair peut repousser une partie du public. | Filtre « chair apaisée », test sur image fixe, DA « enluminure » plutôt que réalisme anatomique. |
| **Le joueur qui se sent jugé par sa cote** | Un Creux noté 2 peut humilier. | La cote mesure la difficulté, pas la qualité ; la qualité se lit dans les notes et le Respect ; un Creux de cote 1 bien noté est mis en avant pour les débutants. |
| **La mort pendant une Diastole longue** | Un joueur qui part en pause bloque-t-il le groupe ? | Non : réserve épuisée, plan par défaut, mains absentes, aucune défaite pour le groupe. |
| **Le streamer qui écrase la vitrine** | Les Creux de créateurs aspirent toutes les visites. | Égalité d'information, vitrine à quotas (au plus 2 Creux de créateurs sur 12), dégressivité qui pousse à varier. |
| **Le dev solo malade 3 semaines** | Le jeu doit tenir sans lui. | Spasmes préparés 6 semaines à l'avance, contenu joueur autonome, gels prolongés automatiquement, modérateurs bénévoles et prestataire activable (partie 3, §11.4). |
| **Le coût serveur de la certification** | La vraie IA de référence peut coûter 10 à 50 fois l'estimation initiale. | Mesure en spike T3 ; triage glouton, IA de référence sur échantillon ; la paie suit la cote observée après 30 visites ; une refonte majeure par semestre au plus. |
| **La fraude au replay partagé** | Un faux replay pour humilier un bâtisseur. | Replays signés par le serveur, vérifiables en un clic. |
| **Le premier contact sur Discord** | Le satellite ne doit pas devenir un jeu concurrent. | Satellite limité à 1 classe, 1 salle, 8 Songes ; tout ce qui est créé est importable dans le jeu complet. |

---

## 22. Métriques de design et seuils de bascule

### 22.1 Spikes qui tranchent ce document (ordre v2)

| Spike | Quand | Question | Seuils | En cas d'échec |
|---|---|---|---|---|
| **S3 Battement à 2 temps contre phase d'équipe classique** | Mars-avril 2027, **en premier**, prototype minimal sans art (vue Tracé) et en hot-seat ou en ligne | Le simultané est-il un plaisir ? Est-il convivial ? | 12 groupes de 4 humains + 15 sessions solo (Consigne et escouade), protocole contrebalancé : plaisir supérieur d'au moins 1 point ; ≥ 60 % comprennent les deux temps après un combat ; attente < 10 % du temps ; ≥ 1 Accord spontané par combat ; **messages de chat par combat** non inférieurs au mode classique | Plan B du §5.17 |
| **S2 Art sur image fixe et divulgation** | Panel fermé, après la liste blanche juridique | La cible tolère-t-elle une DA générée dans un jeu payant ? | Panel recruté **hors Discord** (joueurs MMO), mesure sur **intention d'achat simulée** ; bras « IA diégétique », « IA mention sèche », « hybride » et « code » : ≥ 70 % de « premium » ; < 20 % de rejet « slop » ; **rejet ≤ 20 %** | Rejet > 20 % : pipeline hybride de P2 ; > 35 % ou bras code devant : pack Tracé |
| **S2b Sprite de production** | Été 2027 | La voie générative tient-elle à 48-96 px, animée, avec équipement visible ? | 1 classe et 1 Songe complets (2 vues, 6 animations, 3 pièces d'équipement), comparés à la voie 3D → sprites et à la voie code ; test de lecture chronométré sur 20 joueurs ≥ 80 % de bonnes réponses | La DA se verrouille sur la voie gagnante |
| **S1 « Le Creux à partager »** | Été 2027, public, **en pack Tracé** (vectoriel par code) | Les gens construisent-ils et partagent-ils ? | ≥ 15 % des visiteurs construisent ; ≥ 3 visiteurs uniques par Creux partagé ; ≥ 30 % des bâtisseurs reviennent à J7 ; ≥ 40 % des visites viennent de liens ; **K-factor mesuré** | Le Creux devient un havre secondaire ; réévaluation contre P1 et P2 |
| **S4 Red team** | Été 2027 | La certification, l'anti-collusion et l'économie tiennent-elles face à un **agent-solveur qui pilote le moteur du client** ? | Aucun schéma > 1,3× le revenu honnête ; aucune duplication ; aucune fuite de Consignes | Révision du robinet et des pondérations avant l'alpha |

### 22.2 Télémétrie de design (dès le prototype)

- Entonnoir des 20 premières minutes, étape par étape ; temps jusqu'au premier combat (cible ≤ 90 s) ; tutoriel fini (cible ≥ 75 % en cohorte ouverte).
- Part des joueurs qui **modifient** leur Creux au moins une fois en 7 jours ; part de **bâtisseurs actifs** ; visites par Creux publié ; présence des bâtisseurs en direct.
- Temps moyen de Diastole par battement et part de la réserve consommée ; messages de chat par combat ; taux de « mains absentes » ; abandons et exclusions en Foyer.
- Formation de groupes humains par tranche et à l'heure creuse ; part du temps de combat en groupe humain ; part des combats en escouade.
- Accords sonnés par combat ; Accords cachés découverts par vague et par langue.
- Taux de réussite humain contre taux simulé par Creux (santé de la certification).
- Heures moyennes pour une variante rare par rang (publiées).
- Rétention J1 / J7 / J30 par cohorte (cibles : J7 ≥ 45 % et J30 ≥ 25-30 % en cohorte fondatrice) ; plancher du mois 3 plutôt que pic.

### 22.3 Paris non prouvés (liste honnête)

1. Assez de bâtisseurs, et une qualité moyenne suffisante.
2. La tolérance à une DA générée dans un jeu payant, même diégétique.
3. Le plaisir et la convivialité du simultané à deux temps.
4. La robustesse de la certification face aux Creux dégénérés, à la collusion et aux solveurs.
5. Le consentement à payer un Bail sans boutique.
6. La lisibilité d'une DA riche en combat tactique (d'où la vue vectorielle jamais retirée).
7. Le nom « Gisant », peu cherchable et morbide : une liste courte de noms inventés est testée (partie 3, §8.2).
8. La charge de modération des agencements et des textes libres pour un solo.

**Lecture finale** : GISANT est le pari au plafond le plus haut des trois propositions (contenu inépuisable produit par les joueurs, divulgation par la fiction), et celui qui cumule le plus d'inconnues. Chaque inconnue a un spike daté, un seuil chiffré et un repli qui ne détruit pas le reste du design.

---

## 23. Constantes partagées (tableau versionné unique, v2)

Ce tableau est la seule référence pour les paramètres cités par plusieurs documents. Il est généré depuis `packages/content/constantes.yaml` ; toute modification change sa version.

| Constante | Valeur v2 | Remplace |
|---|---|---|
| Souffle / Pas par battement | 5 / 4 | 6 / 3 |
| Diastole de groupe (défaut / vive) | 40 s + 120 s / 25 s + 75 s | 25 s + 75 s |
| Intrus max / défenseurs max par salle | 4 / 6 | « 4 par camp » |
| Bonus de groupe par humain au-delà du premier | +20 % (butin et capture) | +25 % |
| Rêvés : niveau | tranche − 2 | — |
| Pitié de variante rare | 60 tentatives sur la famille | 150 (01) / 120 (02) captures réussies |
| Pitié d'objet nommé de boss | 15 victoires | — |
| Pitié de variante d'Osselet | 40 victoires (groupe) / 80 (escouade solo) | 40 |
| Vente à l'Étal | 10 h de jeu + niveau 12 + Épreuve du Bâtisseur, 5 ordres au début ; palier de confiance pour la Moelle échangeable | niveau 10 (01) / niveau 12 (03) |
| Poids d'un visiteur (Loyers, Respect) | 0,25 (< 7 jours) ; 0,5 (< 30 jours) ; 1 (≥ 30 jours ou palier de confiance) ; 0 pour sa Confrérie | 0 (01) / 0,25 (03) ; 0 par réseau |
| Recotation / décertification | écart > 25 points entre réussite humaine et simulée sur 30 visites distinctes | « < 50 % du taux simulé » (01) |
| Cote de paie | simulée, puis observée après 30 visites humaines | simulée seule |
| Conservation des replays | 30 jours, permanents si épinglés ou liés au Panthéon, au Grimoire, aux records | 90 jours (01) |
| Budget avant le premier combat | < 20 Mo | ≤ 15 Mo (01) |
| Spasmes | toutes les deux semaines | hebdomadaires |
| Découvreurs gravés par Accord ou mutation | 10 premiers groupes de la semaine | le premier |
| Carte de visite de Creux | 80 caractères, palier de confiance | aucun texte libre |
| Classes visées à la 1.0 | 6 | « 8 au moins » (03) |
| Seuils économiques | ~430 Baux (coûts fixes), ~1 000 (dev payé 2 000 € nets), 42-70 k€ nets/mois pour 12 000-20 000 Baux | ~270 / ~870 / 40-90 k€ (01) |
