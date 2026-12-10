# LENDEMORT — 02. Univers et direction artistique

> **Proposition** : P1 LENDEMORT (recommandée), voie **ART PAR LE CODE**.
> **Sous-titre public** : « MMO tactique au tour par tour, coopératif, monde partagé ».
> **Promesse** : « Ici, personne ne joue seul, même quand ses amis dorment. »
> **Objet du document** : l'univers (mythe, ton, lore, factions, régions, bestiaire, personnages, narration), la **bible artistique** de la voie code, le **pipeline d'assets** pour un dev solo avec des agents, l'**audio** et son pipeline, puis 10 prompts de concept art.
> **Date** : 4 décembre 2026. Document interne de conception. Aucune comparaison avec l'installé ne sort de ce dossier (charte de parole).
> **Sources de l'étude** (liens relatifs) : [SELECTION](../SELECTION.md), [concept c1](../concepts-candidats/c1.md), [art-par-le-code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md), [direction-artistique YouTube](../../etude/07-youtube/direction-artistique.md), [VOIX-DES-JOUEURS-CONSOLIDEE](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md), [SECRETS-DU-SUCCES](../../etude/00-synthese/SECRETS-DU-SUCCES.md), [polémiques culturelles](../../etude/04-tendances/polemiques-culturelles-et-ventes.md), [perception de l'IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md), [acquisition et perception IA de la cible](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), [génération d'assets IA](../../etude/05-tech-ia/generation-assets-ia-2026.md), [capacité de production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md), [projection et public francophone](../../etude/04-tendances/projection-2026-2031-et-public-francophone.md), [motivations et segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md).

> **Révision éditoriale du 4 décembre 2026.** Ce document ne fait pas foi sur les chiffres de jeu (le [01](01-game-design.md) fait foi) ni sur les budgets et le calendrier (le [03](03-production-business.md) fait foi). Changements principaux : une **seule version des faits sur l'IA** (12 images d'exploration générées pendant la conception, divulguées, jamais utilisées comme source ni comme cible de production, §9.6) ; **musique** : thèmes clés confiés à un compositeur humain crédité, couche adaptative en code, divulgation exacte (§10) ; **DA durcie** contre la lecture « mobile, enfantin » et contre la confusion avec le papercraft généré (§8.1, §8.15) ; **Pleureuse** redessinée sans voile pointu, Ombres au repos **debout sur leur tige**, Spectre jamais couché (§8.3, §8.8) ; **3 carnations brunes** ajoutées (§8.2) ; plus aucune promesse datée sur l'arc des Glas (§1.3) ; stature héroïque des personnages joueurs, les **Entendants** (§1.1).

> **Avertissement d'honnêteté (règle « aucun texte de jeu généré »).** Ce document de conception contient des noms, des répliques et des extraits de quêtes. Ce sont des **intentions de ton** rédigées pendant la conception. **Aucune n'est livrée telle quelle** : l'auteur humain réécrit et signe tout texte de fiction avant qu'il n'apparaisse en jeu (voir §2.5). Les noms propres sont des **noms de travail** à valider (marques, recherche trilingue, relecture native).

---

## TL;DR

1. **Mythe en une phrase.** Il y a 312 ans, la Mort (« Madame ») a posé son préavis de grève et caché les battants des Sept Glas. Plus rien ne meurt, rien ne pourrit, tout s'accumule. Les rentiers immortels de la Ligue des Éternels ont tout racheté. Les joueurs sont les intérimaires de l'Agence d'Intérim du Trépas, qui fait « provisoirement » le travail de la Mort depuis 65 ans.
2. **Chaque règle du monde est une règle de jeu.** Personne ne meurt, donc le KO fait de vous un Spectre qui murmure. Les ombres ne suivent plus les corps endormis, donc les absents restent en Ombres. Les monstres ne meurent pas, donc on les « rabat » à la Consigne, qui fuit (c'est le respawn). Les morts ne font plus d'héritiers, donc les héritiers se battent du vivant de leur aïeule.
3. **Ton : satire noire d'adulte, PEGI 16 visé, et un vrai drame.** Humour de bureau, absurde, macabre sans gore, plus cru quand il le faut ; chaque Glas réparé fait repartir des gens qu'on aime (§1.1). Le sang est de l'**encre**, la blessure est une **déchirure**. Lignes rouges : aucune blague sur le suicide, aucun mépris des vieux, aucun sacré réel, on se moque de tous les camps à égalité.
4. **Le monde** : 2 hubs (Port-Glas, les Halles du Trépas), les 6 régions du [game design](01-game-design.md) (niveaux 1 à 60, dont les Faubourgs, les Salines et les Vergers à l'accès anticipé), le raid final du Piquet, la Barque sur le Fleuve Lent et 4 régions candidates d'extension. Chaque région a un couple de couleurs, une mécanique de terrain, un boss nommé et son Glas.
5. **Bestiaire : 26 créatures et 6 boss principaux** (plus 4 boss d'extension), tous à 3 effets lisibles au plus, intentions télégraphiées. Ce sont des choses qui auraient dû mourir (rat-poney, oie tricentenaire, arbre qui refuse l'automne) et des humains armés, jamais des vieillards sans défense.
6. **L'histoire est en partie écrite par les joueurs**, mais toujours bornée : Accords nommés par leurs découvreurs, Chantiers qui choisissent l'ordre d'ouverture des régions, Mur des Épitaphes, vote de la Grande Négociation (un humain, une voix). Aucun texte libre public.
7. **DA : le théâtre de papier et d'ombres, durci.** Diorama isométrique 2:1 en couches de papier à aplats, découpes acérées, ombres dures, lumière nocturne dominante, une ombre portée par couche, un seul shader de grain. 14 couleurs + noir + papier (+ 3 carnations réservées à la peau), toutes en hex et vérifiées pour le contraste et le daltonisme. Les acteurs ont des découpes nettes (ciseaux) et le décor des bords déchirés (main) : on sait en un coup d'œil ce qui bouge. Les Ombres sont noires à liseré or et les Spectres sont des découpes blanches en pointillés (« à découper suivant le pointillé »).
8. **Iconographie européenne** : silhouettes découpées, lambrequins, napperons, théâtres de papier imprimés, danse macabre sobre. **Aucun** marqueur de la fête des morts : ni guirlandes de drapeaux ajourés, ni crânes décorés, ni fleurs orange rituelles, ni squelette élégant à chapeau. Le souci orange de c1 est abandonné.
9. **Pipeline 100 % code** : DSL TypeScript → SVG → linter d'art → planche de contrôle → validation humaine → atlas. Le registre de provenance et les timelapses sont tirés de git. Assets à **0 €**. Révision : l'inventaire compte désormais les **animations** et le flux cosmétique ; le débit et le temps de revue sont **mesurés** pendant le spike S2 en moteur, pas supposés (§9.7, §9.9). Les 12 images d'exploration générées pendant la conception sont divulguées (§9.6).
10. **Audio : des thèmes humains, une couche adaptative en code.** Révision : le thème principal, les thèmes de combat et ceux des boss sont **commandés dès l'alpha à un compositeur humain crédité** (partage de revenus) et enregistrés ou rendus en haute qualité ; la couche adaptative, les ponctuations et les effets sonores restent écrits en code et synthétisés dans le client. La divulgation dit exactement qui a fait quoi (§10.6). Aucune voix générée. Ni Suno ni Udio, et une licence streamer publiée.

---

## 1. Le mythe fondateur

### 1.1 La Grève, en une page

Avant, il y avait l'**Ordinaire**. Madame faisait sa tournée. Chaque départ était annoncé par l'un des **Sept Glas**, sept cloches dont chacune sonnait pour une catégorie de partants : le Glas du Port pour les gens de passage, celui des Vergers pour ce qui pousse, celui des Rentiers pour les puissants, celui des Hospices pour les malades, celui des Marées pour les noyés, celui du Silence pour ceux qui partent sans bruit, et le Glas du Dernier Mot, dont personne ne connaît l'usage. **Un battant frappé fait sonner sa cloche, où qu'elle soit** : c'est pourquoi Madame les a décrochés.

Il y a trois cent douze ans, Madame a déposé un **préavis**. Ses revendications, affichées sur toutes les portes du monde le même matin :
1. un jour de congé par siècle ;
2. qu'on cesse de l'appeler « la Faucheuse » (« Je n'ai jamais fauché quoi que ce soit, j'ai *accompagné* ») ;
3. la reconnaissance de la pénibilité ;
4. une réponse écrite de **l'Employeur**.

L'Employeur n'a jamais répondu. Le lendemain, Madame a décroché les **battants** des Sept Glas, les a cachés aux quatre coins du monde pour que personne ne sonne à sa place, et elle s'est assise sur le **Piquet**.

Depuis, **plus rien ne meurt et plus rien ne pourrit**. Les rats ont continué de grandir et atteignent la taille de poneys. Les oies ont trois cents ans et une rancune à la mesure. Les fruits refusent de tomber. Les guerres sont devenues absurdes : on ne peut que mettre l'adversaire hors d'état et l'enfermer. Les fortunes, elles, ont fait trois siècles d'intérêts composés. Leurs détenteurs, immortels, ont fondé la **Ligue des Éternels** et racheté à peu près tout.

Il y a 65 ans, le Conseil des Bourgs a créé à titre « provisoire » l'**Agence d'Intérim du Trépas**. Sa mission : faire le travail que plus personne ne fait, c'est-à-dire escorter les âmes qui se décollent, régler les successions qui tournent au massacre, rabattre les **Increvables** vers la **Consigne** et tenir le **Registre**.

Le joueur signe un contrat d'intérimaire à Port-Glas, **le matin où l'un des Glas sonne pour la première fois depuis 312 ans**.

**Les Entendants (révision : la stature des personnages joueurs).** Ce matin-là, presque personne n'a entendu le Glas. Le joueur, si. Les **Entendants** sont les seuls à pouvoir toucher un battant sans que leur âme se décolle, donc les seuls à pouvoir rendre leur voix aux Sept Glas. L'Agence les embauche comme « intérimaires » pour les garder sous contrôle : c'est le gag. La vérité est plus lourde : **chaque Glas qu'ils font sonner rend au monde une catégorie de départs**. Quand le Glas des Marées sonnera, les noyés qui attendent depuis trois siècles partiront ; quand celui des Hospices sonnera, les malades aussi, et avec eux des PNJ que le joueur aura aimés. L'arc dramatique du jeu est ce prix-là : qui accompagner, qui retenir, et ce que deviennent les Ombres quand Madame reprend le travail. Les choix ferment des portes **dans l'histoire personnelle** du joueur (répliques, quêtes d'adieu, objets de Loge), jamais dans le monde partagé.

**Angle de repli si la prémisse paraît « déjà vue ».** La Mort qui cesse de travailler a des ancêtres célèbres (§8.14). Le fake door demande « À quoi cela vous fait-il penser ? » à des panels FR, EN et BR. Si plus de 20 % citent une œuvre existante, on bascule sur l'angle préparé : **la Mort n'est pas en grève, elle a été rachetée** par la Ligue des Éternels, qui la loue au plus offrant (« le Rachat ») ; le reste de l'univers (Agence, Glas, Ombres, Entendants) ne change pas. Dans tous les cas, la communication met en avant ce qui est neuf : les Ombres et le théâtre d'ombres.

### 1.2 Les règles du monde sont les règles du jeu

Chaque mécanique a une justification dans la fiction, et chaque élément de la fiction se voit dans une mécanique. C'est la condition pour qu'un univers « tienne » (l'univers et l'humour sont le capital n°1 de l'installé, noté 9/10 : [projection](../../etude/04-tendances/projection-2026-2031-et-public-francophone.md)).

| Règle du monde | Conséquence en jeu | Système |
|---|---|---|
| Personne ne meurt | Le KO fait de vous un **Spectre** pendant 2 tours : votre âme sort à moitié et vous jouez des **Murmures**, puis vous pouvez être relevé | D3, « personne ne regarde » |
| Depuis la Grève, les ombres ne suivent plus les corps endormis | Le joueur déconnecté reste dans le monde en **Ombre**, jouée par son **Testament** (contrat notarié à l'Agence) | Ombres, D4 |
| Le liseré or est le fil de contrat de l'Agence | Une Ombre sans liseré n'existe pas. Le liseré est la preuve visuelle qu'il s'agit d'un absent sous contrat, jamais d'un PNJ | Convention DA §8.8 |
| Les Increvables ne meurent pas | On les met hors d'état puis on les « rabat » à la **Consigne**, le grand dépôt sous Port-Glas | Combat, loot (l'Agence paie la prime) |
| La Consigne fuit | Les monstres reviennent : c'est le respawn, assumé et commenté (« Fuite signalée au niveau 3, merci de votre patience ») | Respawn, Chantiers |
| Plus rien ne pourrit | Les matériaux de récolte ne périment jamais. Les **Fouilles** dans les greniers, caves et décharges remplacent la cueillette | Récolte, D6 |
| Les morts ne font plus d'héritiers | Les héritiers se disputent l'héritage **du vivant** de l'aïeule : les successions tournent au massacre | Quêtes de Succession (Faubourgs), Héritiers enragés |
| Les âmes trop usées se décollent des corps centenaires | Les **Âmes égarées** errent pendant que leur corps continue de vivre sans elles : on les escorte, on les recolle ou on les accompagne | Quêtes d'escorte |
| Les battants des Glas sont cachés | La quête des **Sept Glas** : retrouver la cloche, puis son battant. Une cloche **fêlée** donne la variante prestigieuse | Graal, D7 |
| Le Momentomètre de l'Agence enregistre les « presque-décès » remarquables pour le Registre | Le **Clip jouable**. Un **Faire-part de presque-décès** est envoyé au monde entier | Clip, Faire-part |
| La Grande Lucarne est l'écran du théâtre d'ombres de Port-Glas | Les combats les plus chauds y sont projetés en ombres chinoises, avec des spectateurs sans pouvoir sur le combat | Lucarne, Pronostics |
| La Ligue publie ses paris dans sa gazette, *Le Perpétuel* | Pronostic public des **Chantiers** (« 62 % que le Quai Nord tombe ») et tampon **DÉMENTI** de l'Agence quand les joueurs donnent tort à la Ligue | Chantiers |

### 1.3 Chronologie (calendrier « An de la Grève », abrégé AG)

| Date | Événement | Ce que le joueur en voit |
|---|---|---|
| Avant l'An 0 | **L'Ordinaire** : Madame travaille, les Glas sonnent | Fresques de danse macabre sobres au Clocher sans fond |
| An 0 | **Le Préavis**. Les battants sont décrochés et Madame s'assied sur le Piquet | Les affiches du Préavis, jaunies, encore placardées dans Port-Glas (objet de collection du Nécrologe) |
| AG 1-49 | **Les Années Folles** : euphorie, fêtes, tout le monde se croit invincible | Mobilier de fête accumulé dans les Faubourgs (obstacles de terrain) |
| AG 50-150 | **L'Encombrement** : la population ne fait que croître, rien ne pourrit, les bêtes grandissent, les décharges deviennent des collines | Les Faubourgs qui débordent, les rats-poneys |
| AG 151 | **Fondation de la Ligue des Éternels** par les sept plus grandes fortunes, « pour la stabilité » | Blason de la Ligue (un sablier couché, signe de « temps qui ne s'écoule plus ») |
| AG 188 | **La Guerre des Paperasses** : les guerres ne tuant plus personne, les États se battent par procédures. La Ligue rachète leurs dettes | Les archives de la Ville-Rente ; le Greffe Noyé (région candidate) |
| AG 203 | **Apparition des Plieurs** : une guilde clandestine qui « plie » les gens gênants en papier pour s'en débarrasser, seule façon de faire disparaître quelqu'un | Faction des Plieurs, état « Plié » en combat |
| AG 247 | **Fondation de l'Agence d'Intérim du Trépas** par la directrice Odile Contreseing, « à titre provisoire » | Port-Glas, le contrat du joueur, le tampon « PROVISOIRE » sur la façade |
| AG 290 | **Ouverture de la Barque** : le passeur Nestor Passe-Avant, au chômage, reconvertit le bac des morts en navette touristique sur le Fleuve Lent | Les expéditions de la Barque |
| AG 312 (présent) | **Le Glas du Port tinte**, étouffé, quelque part sous Port-Glas. Personne ne sait qui l'a fait sonner | Prologue, chaîne du Glas du Port |
| AG 313 et suivants | Avancée **d'un an par année réelle**. La fin de l'arc principal est décidée par le vote de la Grande Négociation, **sans date annoncée** | Saisons, Chantiers, Allégeance |

### 1.4 Les trois mystères (et quand on les révèle)

Un MMO vit sur des questions ouvertes. Lendemort en pose trois, avec un calendrier de révélation qui ne promet **aucune date** au public (la promesse datée est un tueur de confiance, signal #5 de la [voix des joueurs](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)).

1. **Qui fait tinter le Glas du Port ?** Réponse au bout de la chaîne du Glas du Port (MVP) : la Doyenne Ernestine Pérenne, dont la canne est le battant volé du Glas. Chaque coup de canne fait sonner la cloche, enfouie dans la Consigne. Elle l'a volé pour que personne ne sonne son départ, et elle s'en sert pour frapper ses héritiers. C'est la première émotion sombre du jeu : une immortelle qui a peur de partir.
2. **Qui est l'Employeur ?** On ne le saura jamais complètement. Des indices sont glissés à chaque région, et la Grande Négociation se termine sur une lettre non ouverte. C'est le fil des extensions.
3. **Que deviennent les Ombres quand Madame reprend le travail ?** C'est l'enjeu du vote final de la Grande Négociation et le cœur de la première saison, « La Mort reprend du service ».

---

## 2. Ton, humour et PEGI 16

### 2.1 Le ton en trois registres

Le public est **l'adulte de 40 ans qui joue 5 h 23 par semaine** et a grandi avec le genre ([projection](../../etude/04-tendances/projection-2026-2031-et-public-francophone.md), [motivations](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)). Lors du portage du concurrent, une critique a fait mouche : le rendu était jugé « lisse et enfantin » alors que l'âge moyen des joueurs serait de 35 ans ([direction-artistique YouTube](../../etude/07-youtube/direction-artistique.md)). Le ton s'organise en trois registres, et chaque texte en déclare un.

| Registre | Part du texte | Ressort | Exemple d'intention (à réécrire par l'auteur) |
|---|---:|---|---|
| **Bureau** (satire administrative) | ~45 % | Formulaires, tampons, procédures absurdes appliquées à la mort | Fiche de mission : « Rabattre 1 (un) rat-poney. Le rat-poney n'est pas une monture. Toute tentative de monte sera facturée. » |
| **Macabre doux** (humour noir) | ~35 % | La mort traitée comme une collègue absente et l'immortalité comme une maladie chronique | Une oie : « Trois siècles que j'attends de mourir pour qu'on me fiche la paix. Alors toi, avec ton bâton… » |
| **Mélancolie** (le grave) | ~20 % | Les Âmes égarées, l'usure de vivre trop longtemps, ceux qu'on ne reverra pas | Un facteur, âme décollée depuis l'An 0, qui porte encore la même lettre. Pas de chute comique : on le laisse finir sa tournée. |

**Règle de dosage** : jamais deux scènes de mélancolie à la suite sans respiration comique, et jamais de blague dans la dernière ligne d'une scène de mélancolie. **Révision : le dosage évolue avec les régions.** Faubourgs et Salines : bureau 45 %, macabre 35 %, mélancolie 20 %. Vergers et Ville-Rente : la satire devient plus crue (ivresse, décadence, cruauté des Éternels). Hospices et Clocher : mélancolie et **horreur douce** (l'institution devenue folle, les corps qui ne finissent pas) à 35-40 %, bureau sous 30 %. La satire de la rente et de l'héritage reste le fil, mais elle est portée par des situations universelles (la famille qui attend l'héritage, le patron absent, l'administration qui broie), lisibles à São Paulo comme à Lyon.

### 2.2 Ce qui fait PEGI 16, et ce qui ne passe jamais

PEGI 16 est un **positionnement de public**, pas un objectif de choc. Le style papier rend la violence peu réaliste : sans contenus plus adultes, la classification pourrait tomber à 12. On vise 16 **par le ton**, assumé, et pas par le gore.

**Ce qu'on s'autorise (et qui justifie le 16)**
- Violence contre des humains armés (Huissiers, Plieurs, héritiers), avec des mises hors de combat explicites.
- Thèmes sombres : vieillesse sans fin, abandon, cupidité familiale, fortunes obscènes, « pliage » de personnes (une disparition forcée en guise d'élimination).
- Langage grossier modéré dans la bouche des PNJ (désactivable par une option « langage châtié »).
- Alcool et ivresse (fruits fermentés des Vergers, l'état « Cuvé »).
- Allusions sexuelles par sous-entendu, jamais montrées.

**Ce qui ne passe jamais (charte d'écriture, non négociable)**
- **Aucune représentation du suicide et aucune blague dessus.** C'est le point le plus sensible d'un univers où « on ne peut pas mourir » : des joueurs feront le rapprochement dans le chat. Le filtre de chat le traite, la modération aussi, et un message de ressources d'aide s'affiche sur les mots-clés à risque, en FR, ES et PT-BR.
- **Aucun mépris des personnes âgées.** On ne combat jamais un vieillard sans défense. Les immortels qu'on affronte sont armés et puissants ; les autres sont des PNJ qu'on aide.
- **Aucun sacré réel** : ni religion existante, ni rite funéraire identifiable, ni fête des morts (voir §8.14). Le culte fictif de l'**Ordre du Sursis Perpétuel** est une satire de l'immortalité, et ne reprend aucun dogme réel.
- **Aucun gore anatomique**. Le sang est de l'**encre** (indigo-noir), la blessure une **déchirure**, la mise hors de combat un **froissement**.
- **Pas de politique du monde réel.** La satire vise des archétypes (le rentier, le bureaucrate, le syndicaliste, le patron absent) et **tous les camps à égalité** : l'Agence est ridicule, le Syndicat aussi, la Ligue est odieuse mais a ses raisons, et Madame n'est pas une sainte. Le vocabulaire de l'année en cours est banni (leçon de Veilguard, où un ton « moderne » dans un monde ancien est vécu comme une rupture : [polémiques](../../etude/04-tendances/polemiques-culturelles-et-ventes.md)).
- **Aucune sexualisation des corps** dans la personnalisation. Les silhouettes de marionnettes restent stylisées.

**À vérifier avant la classification** : les **Pronostics** de la Lucarne (monnaie gratuite et non convertible) sont hors du droit des jeux d'argent selon l'analyse de la [production](03-production-business.md) (§11.6), mais ils peuvent tout de même déclencher un **descripteur de contenu** « jeux de hasard » selon la grille PEGI 2026. L'étude n'a confirmé que la règle « paid random items = PEGI 16 minimum » ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)). Il faut lire la grille officielle avant de figer la mécanique et, si nécessaire, renommer et cadrer les Pronostics comme des « prédictions » sans mise.

### 2.3 Dix règles d'écriture

1. **Montrer, pas prêcher.** Aucun personnage n'explique la morale de la scène.
2. **Une blague par réplique, au plus.** La blague tombe en fin de phrase, sauf en registre mélancolie (§2.1).
3. **Textes courts.** Une réplique fait au plus 140 caractères, une fiche de quête 3 phrases plus la consigne, une description d'objet 2 phrases. Le joueur à 5 h par semaine lit vite.
4. **La consigne est toujours séparée de la fiction** : un bloc « Ce qu'il faut faire » en style administratif, avec le lieu cliquable. Quatre quêtes sur cinq sans destination, c'est un grief mesuré ([voix des joueurs](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md), signal #11).
5. **Le lexique est fermé** : Souffle, Pas, Clauses, Accords, osselets, Mérites, Glas, Ombres, Testament, Veillée, Halles, Mont-de-Piété, Confréries, Promotion, Nécrologe, Épitaphes, Consigne, Registre. Un linter refuse tout terme hors glossaire dans les fichiers de texte, et tout terme d'un autre jeu (liste noire, §8.14).
6. **« Tuer » est un anachronisme, pas un tabou.** L'interface dit « rabattre » ; les PNJ, eux, peuvent dire « tuer », « crever », « buter » : c'est un gag de vieux (« Tuer ? On ne fait plus ça depuis trois siècles, jeune homme »). Révision : on ne pratique pas d'euphémisme infantilisant ; on assume l'humour cru d'un PEGI 16.
7. **Madame ne parle jamais directement** avant la Grande Négociation. On ne la connaît que par ses **communiqués** (affiches, tracts). Sa silhouette ne se voit que de dos, au loin, sur le Piquet.
8. **Pas de citation d'œuvres protégées**, ni mème daté. Le décalé reste permis (anachronismes absurdes, situations de bureau universelles, gags visuels), tant qu'il ne cite pas une œuvre précise : ça vieillit mal, ça ne se traduit pas, et c'est un risque de parasitisme.
9. **Chaque personnage nommé a un désir et une contradiction** en une ligne (fiche §6).
10. **Tout texte de fiction est écrit et signé par l'auteur humain** (§2.5).

### 2.4 Un humour trilingue : la transcréation

L'humour de Lendemort repose sur des jeux de mots (Contreseing, Passe-Avant, « mise en bière »). Traduits mot à mot, ils meurent. Le public ES et PT-BR se sent déjà traité « en invité » (signal #25), et le rater ici coûterait cher.

- **Fiche de transcréation par nom propre et par blague** : sens, ressort comique, contraintes (longueur, lien avec une mécanique), puis une proposition **native** ES et PT-BR **qui peut tout changer** sauf le ressort. Exemple de fiche pour l'Accord « Mise en bière » : le ressort est « mettre au cercueil » combiné à l'étourdissement. ES et PT-BR choisissent leur propre expression idiomatique liée au cercueil ; s'il n'en existe pas, on renomme l'Accord sur un autre ressort.
- **Noms de classes localisés par des natifs** (D3). Le genre grammatical suit le personnage : Porteuse/Porteur, Pleureuse/Pleureur, Embaumeuse/Embaumeur, Notaire. L'ES et le PT-BR décident de leurs formes.
- **Prononciation des noms forgés** : chaque nom est testé à l'oral par un natif ES et un natif PT-BR. Un nom qui sonne comme un mot grossier ou ridicule dans l'une des trois langues est rejeté (exemple de piège : certaines syllabes finales en « -ota » ou « -ica » en PT-BR).
- **Les blagues visuelles priment** : un rat-poney avec une selle et un panneau « INTERDIT DE MONTER » fait rire dans toutes les langues et ne coûte aucune traduction. Objectif : au moins 30 % des gags du MVP sans texte.

### 2.5 Qui écrit quoi : la règle « aucun texte de jeu généré » et ce qu'elle coûte

La divulgation de P1 est à deux étages : le code est écrit avec des agents et signé par l'auteur ; **aucun visuel, aucune voix ni aucun texte de jeu n'est généré**. C'est l'argument le plus fort face à la cible ([acquisition et perception IA](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md) : « zéro texte, voix ou image générés face au joueur »). Encore faut-il le **budgéter**, car c'est un goulot que l'utilisateur sous-estime facilement.

| Type de texte | Qui l'écrit | Rôle des agents | Volume MVP (FR) |
|---|---|---|---:|
| Fiction : quêtes, dialogues, Âmes égarées, communiqués de Madame, *Le Perpétuel* | **Auteur, 100 %** | Aucun en écriture. Vérification uniquement : glossaire, longueur, cohérence avec le lore, variables | ~26 000 mots |
| Descriptions : objets, monstres (Nécrologe), lieux | **Auteur, 100 %** | Les agents produisent la partie chiffrée depuis les données (stats, taux) par gabarits écrits par l'auteur | ~12 000 mots |
| Interface fonctionnelle (« Valider », « Recruter l'Ombre ») | Glossaire d'interface **écrit par l'auteur** (~600 entrées), assemblé par le code | Assemblage par gabarits, contrôle de longueur par langue | ~4 000 mots |
| Barks de combat (répliques courtes) | **Auteur** | Aucun | ~3 000 mots |
| Notes de patch, devlogs, réponses Discord | **Auteur**, signé | Les agents fournissent les chiffres (simulations) | Récurrent |
| **Total MVP** | | | **~45 000 mots** (un roman court) |

**Ce que ça coûte** (révision : l'estimation initiale de 800-1 200 mots écrits et relus par heure était optimiste pour de la fiction humoristique destinée à la transcréation) : on compte **300 à 500 mots publiables par heure**, soit **90 à 150 h d'écriture** pour les ~45 000 mots du MVP, plus les réécritures après playtest. Le rythme réel est **chronométré sur 3 000 mots pendant la phase 0** et reporté dans le tableau du temps humain (03 §3.6). L'accès anticipé ajoute deux régions (~12 000 mots chacune), les quêtes d'adieu des Entendants et les textes d'Allégeance : on réduit le volume par la **narration systémique** (Chantiers, Nécrologe généré depuis les données, gags muets) plutôt que par le lore écrit.

**Langues (révision, alignée sur le 03 §9.5).** Le MVP d'alpha est **en français seul**. L'accès anticipé sort en **FR, EN et ES complets** (interface, tutoriel, chaîne principale, quêtes) ; le **PT-BR** suit six mois plus tard. Une traduction automatique relue par des natifs reste du texte généré au sens de la divulgation Steam : on choisit donc l'option suivante, avant la signature de la charte :
- **retenue** : traduction **assistée par machine**, puis **transcréation intégrale** par des natifs crédités, et divulgation précise : « Texte original écrit par l'auteur. Traductions assistées par outil, réécrites par [noms], natifs. » La charte devient « aucun texte **original** généré » ;
- **coût unique de référence** (le 03 §8.1 reprend ce chiffre) : **2 000 à 3 500 € par langue** pour ~45 000 mots en transcréation d'une traduction assistée, contre **4 000 à 5 500 €** en traduction humaine intégrale **[ESTIMATION à faire deviser sur un échantillon de 2 000 mots en phase 0]** ;
- **textes vivants** (notes de patch, Bulletin, pronostics, réponses Discord) : écrits en français par l'auteur, traduits avec assistance, **marqués « traduit avec assistance »** et relus par un modérateur natif avant publication ; les messages de crise sont pré-écrits et pré-traduits.

---

## 3. Factions et puissances

Six forces structurent le monde. Aucune n'est « le bien ». Le joueur travaille pour l'une (l'Agence), et sa **réputation** auprès des cinq autres évolue selon ses choix de quête. La réputation ne verrouille jamais le contenu principal : elle débloque des variantes, des cosmétiques et des répliques.

| Faction | Ce qu'elle veut | Contradiction | Forme et couleur (§8) | Rôle de gameplay |
|---|---|---|---|---|
| **L'Agence d'Intérim du Trépas** | Que le travail soit fait, que les formulaires soient remplis, que la Grève dure assez pour justifier son budget | Son existence dépend de la Grève qu'elle prétend gérer | Rectangles, tampons, onglets de classeur. Indigo Encre + Papier | Employeur des joueurs : missions (« Courses »), Veillée, Coulisses des Ombres, Registre, Momentomètre |
| **La Ligue des Éternels** | Que rien ne change : la Grève les a rendus éternellement riches | Ils s'ennuient à mourir et ne peuvent pas | Ogives, volutes, hautes verticales, masques. Vert-de-gris + Prune | Antagoniste principal. Huissiers, saisies, *Le Perpétuel* (pronostics), Salines, Pension des Tilleuls, Ville-Rente |
| **Le Syndicat des Fossoyeurs Réunis** | Le retour de Madame : 312 ans de chômage technique | Solidaires de la grève par principe, ils en sont les premières victimes | Pelles croisées, formes trapues et carrées. Ardoise + Cuivre | Allié grincheux. Métiers (Fouilles), récits oraux, quête des Sauniers (Salines) |
| **L'Ordre du Sursis Perpétuel** | Que la Grève soit éternelle : ils y voient un miracle | Ils vénèrent l'immortalité, mais ils vieillissent terriblement mal | Cercles concentriques, sabliers couchés. Lilas Crêpe + Papier | Fanatiques comiques, rivaux des Chantiers (ils sabotent la réouverture des régions) |
| **Les Plieurs** (« les Jaunes ») | Faire disparaître les gens pour le compte de qui paie : le pliage est le seul « décès » possible | Briseurs de grève détestés, ils sont les seuls à faire encore le travail de Madame | Angles vifs, origami, plis visibles. Papier + Noir Ombre | Ennemis transversaux (état « Plié »), puis alliés ambigus dans une région tardive |
| **Madame et le Piquet** | Une réponse de l'Employeur | Elle aime son travail et ne le dit pas | Une seule silhouette de dos. Noir Ombre + Or Liseré (exception de palette) | Présence lointaine, communiqués, Grande Négociation |

**Et les Âmes égarées ?** Ce n'est pas une faction mais un **peuple** : les âmes qui se sont décollées de corps trop usés (ou qui étaient « en transit » le jour du Préavis). Chacune est un PNJ unique avec son histoire courte, la matière des quêtes de mélancolie. Si on les ignore trop longtemps, elles **s'aigrissent** et deviennent hostiles (créature « Âme Aigrie », §5).

---

## 4. Le monde : régions et lieux

Les régions, leurs niveaux et leurs Glas suivent le [document de game design](01-game-design.md) (§8.1 et §8.5), qui fait autorité sur les chiffres. Ce chapitre leur donne une **identité visuelle, sonore et narrative**, et ajoute 4 **régions candidates d'extension** que les Chantiers pourront ouvrir après la 1.0.

### 4.1 Vue d'ensemble

Le monde est la vallée du **Fleuve Lent**, autrefois le fleuve des partants, aujourd'hui une eau qui ne va nulle part. Il prend sa source au pied du **Clocher sans fond** (le bureau désert de Madame), traverse les **Vergers**, longe les murs de la **Ville-Rente**, passe sous la colline des **Hospices infinis**, arrose **Port-Glas** et finit dans les **Salines** avant la mer. Les **Faubourgs** débordent autour de Port-Glas.

La carte du monde est **la Maquette du Registre** : une carte de papier dépliante tenue par l'Agence, dont les volets encore pliés sont les régions fermées (§8.12). Ouvrir une région, c'est **déplier un volet** ; l'Allégeance gagnante du trimestre choisit l'ordre des régions 4 et 5 (01 §8.1).

| # | Lieu | Type | Niveaux | Ouverture | Couple de couleurs | Mécanique de terrain signature | Boss nommé | Glas |
|---|---|---|---|---|---|---|---|---|
| H1 | **Port-Glas** | Hub social | tous | Lancement (gratuit) | Indigo Encre `#3E4A94` + Cuivre `#B3612F` | Pas de combat, sauf les Attroupements d'entraînement du quai | — | — |
| H2 | **Les Halles du Trépas** | Hub économique | tous | Lancement (gratuit, plafond hebdomadaire) | Prune `#5E2F5B` + Turquoise Écluse `#2E8C8A` | — | — | — |
| R1 | **Les Faubourgs** | Zone | 1-15 | Lancement (**porte gratuite**) | Ardoise `#5A5F6B` + Olive Lande `#7C7A3A` | **Encombrement** : meubles et potagers à pousser, renverser, briser | — (élites de quartier) | Glas du Port (chaîne) |
| R2 | **Les Salines** | Zone | 13-25 | Accès anticipé (Contrat) | Turquoise Écluse `#2E8C8A` + Rose Faire-part `#E3A1A8` | **Cases d'eau** et **tas de sel** (couverts qui fondent) | **Doyenne Ernestine Pérenne** (Pension des Tilleuls) | Glas du Port, puis Glas des Marées (réouverture) |
| R3 | **Les Vergers de l'automne refusé** | Région | 22-35 | Accès anticipé (Contrat) | Cuivre Pâle `#E6A374` + Indigo Nuit `#23264F` | **Chute télégraphiée** : fruits qui tombent au tour suivant, flaques de fermentation | **Le Grand Pressoir** | Glas des Vergers |
| R4 | **La Ville-Rente** | Région | 32-45 | 1.0 (ordre 4-5 choisi par l'Allégeance) | Vert-de-gris `#6FA58C` + Prune `#5E2F5B` | **Étiquette** : cartons de règles de salon annoncés, Saisies des Huissiers | **Baronne Ysolde de Toujours** | Glas des Rentiers |
| R5 | **Les Hospices infinis** | Région | 42-55 | 1.0 + 6 à 9 mois | Lilas Crêpe `#A68AC0` + Ardoise `#5A5F6B` | **Rondes** : des chariots et des paravents se déplacent selon un horaire affiché | **La Surveillante Générale** | Glas des Hospices |
| R6 | **Le Clocher sans fond** | Fin de jeu | 52-60 | 1.0 + 12 à 18 mois (aucune date publique) | Noir Ombre `#15131C` + Bleu Lavis `#8FA3CF` | **Étages** : l'arène descend d'un étage par phase, et les cases-cloches résonnent | **Le Suppléant** | Glas du Silence, Glas du Dernier Mot |
| P | **Le Piquet** | Raid final | 60 | Quand le serveur a réuni les 7 Glas | Noir Ombre `#15131C` + Or Liseré `#E2B04A` (exception) | **Négociation** : on gagne par Arguments, pas par dégâts | **Madame** | — |
| B | **Le Fleuve Lent (la Barque)** | Expéditions | toutes, mise à niveau | Lancement | Indigo Nuit `#23264F` + Vert-de-gris `#6FA58C` | **Écluses** : 3 à 4 combats enchaînés, vote « Encore un tour de Barque ? » | Varie selon l'Écluse | — |
| X1 | *La Carillonne* (candidate) | Extension | mise à niveau | Après le Clocher, hors de l'arc inclus dans le Contrat | Cuivre `#B3612F` + Bleu Lavis `#8FA3CF` | **Résonance** des cases-cloches (région du Sonneur) | La Carillonneuse Sourde | Variantes |
| X2 | *Le Greffe Noyé* (candidate) | Extension | mise à niveau | Idem | Turquoise Écluse `#2E8C8A` + Ardoise `#5A5F6B` | **Niveau d'eau** qui change tous les 2 tours (région du Passeur) | Maître Greffier Englouti | Variantes |
| X3 | *Les Conserves* (candidate) | Extension | mise à niveau | Idem | Bleu Lavis `#8FA3CF` + Rose Faire-part `#E3A1A8` | **Glace** : glissades, blocs qui conservent les sorts | Grand-Père, le Mammouth Conservé | Variantes |
| X4 | *Le Quai des Partances* (candidate) | Extension | mise à niveau | Idem | Papier `#F1E6CF` + Lilas Crêpe `#A68AC0` | **Brume** : lignes de vue cachées selon un cycle affiché | Le Premier Passager | Variantes |

Les couples de couleurs ont été vérifiés : aucun couple de zone n'associe deux teintes confondables pour un daltonien (§8.2). Les couleurs sémantiques de combat restent **globales** et indépendantes de la zone (§8.9), et le décor est désaturé pendant les combats : la Turquoise des Salines ne se confond donc jamais avec un socle allié.

### 4.2 Fiches des lieux

Chaque fiche donne ce qu'un agent doit savoir pour produire la zone : identité visuelle (silhouettes, dentelle, gel de lumière), gameplay (terrain, Fouilles, créatures), son (instrument dominant) et un Chantier type. Les valeurs de combat des créatures sont dans le [game design](01-game-design.md) (§7.2).

#### H1. Port-Glas, le hub
- **Identité** : un port de fleuve bâti en gradins de papier indigo, des toits à **lambrequins** de cuivre découpé (frises de bois ajouré des marquises de gare et des chalets, transposées en papier) qui ondulent au vent. Un clocher **sans cloche** domine la place : la cloche, le Glas du Port, a disparu dans la Consigne il y a 312 ans. Sur la façade de l'Agence, un énorme tampon « PROVISOIRE ».
- **Lieux** : le **Quai** (Attroupements visibles, arrivée de la Barque, la première image du jeu), la **Veillée** (feux de quai où l'on se groupe), l'**Agence** et ses **Coulisses** (où les Ombres attendent, **debout sur leur tige dans des râteliers**, comme des marionnettes de théâtre d'ombres rangées en coulisse : §8.8), la **Grande Lucarne** (l'écran de théâtre d'ombres de la place), le **Registre des Accords** et le **Mur des Épitaphes** (mémoire du serveur), l'**orgue de Barbarie** du quai (musique diégétique, §10). Sous la ville, la **Consigne**, dont les fuites alimentent les combats du quai.
- **Gel de lumière** : indigo de fin de jour avec des lanternes cuivre. Un cycle jour/nuit de 2 h réelles passe par 4 gels.
- **Densité honnête** : au plus 1 Ombre visible pour 3 humains dans les rues, projetée sur les murs de papier. Le **compteur public** de l'Agence n'affiche que les présents (« Présents : 212 ») ; le nombre d'Ombres disponibles n'apparaît que dans les Coulisses (01 §5.6).
- **Les combles** : l'escalier vers les Loges personnelles, chambres de bonne décorables (01 §8.4).
- **Son** : orgue de Barbarie, rumeur de quai, cris d'oies au loin.

#### H2. Les Halles du Trépas
- **Identité** : une halle de fer et de verre, transposée en papier prune avec des verrières turquoise découpées en ajour. Les étals sont des casiers de consigne. Le **Mont-de-Piété** est un guichet grillagé tenu par un PNJ qui ne lève jamais les yeux.
- **Gameplay** : hôtel des ventes, ateliers de métiers, Tableau des Offices (contrats de service avec séquestre), Bulletin de la Caisse affiché chaque mois sur un panneau.
- **Son** : boulier, tampons, brouhaha de criée.

#### R1. Les Faubourgs (1-15, porte gratuite)
- **Identité** : des jardins ouvriers trop vieux et des faubourgs où rien n'a été jeté depuis trois siècles. Des potagers dont les choux ont 200 ans, des cabanes bâties *sur* d'autres cabanes, des falaises de meubles empilés, des greniers qui débordent par les fenêtres, des cheminées tordues et du linge uni qui sèche (des draps, **jamais** des guirlandes de fanions). Dentelle : **napperons** accrochés partout et frises de bordure des cabanes.
- **Mécanique : Encombrement.** Certaines cases portent un meuble ou un carré de potager : on peut le **pousser** (il bloque une ligne de vue), le **renverser** (couvert bas) ou le **briser** (il libère la case et une Fouille). Un meuble poussé sur un ennemi l'étourdit : c'est l'école de la poussée. Le **Lierre increvable** transforme des cases en obstacles : c'est l'école du terrain.
- **Fouilles** : Grenier, Cave, Cabane de jardin. Chaque Fouille propose un **choix** entre 3 lots visibles, et non un clic aveugle (D6).
- **Créatures** : Rat-poney, Oie tricentenaire, Chat de la dixième vie, Lierre increvable, Pigeon-huissier, Héritier enragé (quêtes de Succession).
- **Son** : boîte à musique désaccordée, contrebasse pizzicato.
- **Chantier type** : « Désencombrer la rue des Trois-Armoires » (objectif collectif : 40 000 meubles brisés en une semaine, seuil normalisé par humain actif).

#### R2. Les Salines (13-25)
- **Identité** : les marais salants de la Ligue. Des bassins rose et turquoise en damier (les salines roses existent vraiment, et c'est une image qui marque), des **tas de sel** blancs en cônes, des digues de bois, des moulins à vent, des sauniers qui ratissent depuis deux siècles sans pause. Au bout de la dune, la **Pension des Tilleuls**, maison de retraite de luxe de la Ligue, aux tilleuls vert-de-gris et aux lanternes cuivre. Dentelle : **garde-corps** ajourés des digues et rideaux de la Pension.
- **Mécanique : Eau et sel.** Les **cases d'eau** coûtent plus de Pas et abritent l'**Anguille centenaire**. Les **tas de sel** sont des couverts qui **fondent** d'un cran à chaque coup reçu (3 crans, affichés).
- **Fouilles** : Grenier à sel, Épave de barque, Office de la Pension.
- **Créatures** : Huissier de la Ligue, Clerc de la Ligue, Anguille centenaire, Saunier éternel, Rentier en chaise à porteurs (élite), Pigeon-huissier ; dans la Pension, la Phalène des bougies.
- **Donjon (accès anticipé)** : **La Pension des Tilleuls** (4 salles, 30 à 35 min), boss la **Doyenne Ernestine Pérenne**.
- **Son** : clavecin (motif de la Ligue en sourdine), vent, grincement de moulins, ressac.
- **Glas** : la chaîne du **Glas du Port** finit ici (§7.2). À la réouverture des Salines (marées hautes), le **Glas des Marées**.

#### R3. Les Vergers de l'automne refusé (22-35)
- **Identité** : des vergers en terrasses où les arbres refusent l'automne depuis 312 ans. Les fruits trop mûrs pendent sans tomber et fermentent sur la branche. Les guêpes sont ivres. Silhouettes : arbres en boules découpées, échelles, pressoirs à vis. Lumière : **gel de fin d'après-midi** cuivre pâle, avec de longues ombres indigo.
- **Mécanique : Chute télégraphiée.** Les arbres affichent des fruits « prêts à tomber » sur des cases indiquées pour le tour suivant. Les fruits tombés laissent des **flaques de fermentation** : qui y finit son déplacement est « Cuvé » (son prochain déplacement dérive d'une case dans une direction **affichée à l'avance**, jamais tirée au hasard après coup).
- **Créatures** : Arbre-qui-Refuse, Frelon Cuvé, le Blet, Ramasseur de la Ligue.
- **Donjon (accès anticipé)** : **le Pressoir de la Ligue** (01 §7.3). **Boss** : **Le Grand Pressoir**, une machine de la Ligue qui presse tout ce qui ne meurt pas pour en tirer un « élixir de jouvence » vendu aux Éternels ; en phase 3, des rentiers ivres d'élixir, qui ne sentent plus rien, se jettent dans la mêlée (horreur douce).
- **Son** : violon désaccordé, bourdonnements, craquements de bois.

#### R4. La Ville-Rente (32-45)
- **Identité** : le quartier fermé de la Ligue des Éternels, satire de la rente. Hôtels particuliers à hautes fenêtres en ogive, jardins de topiaires, salles de bal, galeries de portraits **sans visage** (les Éternels ne supportent plus de se voir vieillir), guichets de banque où l'on dépose de l'argent qui ne sert à rien. Silhouettes en ogives et en volutes, des masques partout. Dentelle : **grilles dorées**, rendues en Vert-de-gris oxydé et non en or (l'or vif reste réservé aux Ombres).
- **Mécanique : Étiquette.** Certaines cases de salon portent un **carton d'étiquette** (« Ici, on ne pousse pas », « Ici, on ne soigne qu'un invité »). Qui l'enfreint subit une **Saisie** d'un Huissier : un objet ou un effet confisqué pendant 2 tours. Les règles sont annoncées et constantes : c'est un puzzle, pas un piège.
- **Créatures** : Huissier de la Ligue (version d'élite), Topiaire Garde, Laquais Perpétuel, Portrait Jaloux, Corbeau Comptable.
- **Boss** : **Baronne Ysolde de Toujours** (fiche §5.3).
- **Son** : menuet à trois temps en clavecin FM (le motif de la Ligue), éventails, rires étouffés.

#### R5. Les Hospices infinis (42-55)
- **Identité** : ce que devient un hôpital quand personne ne guérit ni ne meurt. Des salles communes sans fin, des lits alignés à perte de vue, des paravents de toile, des couloirs voûtés et des archives de dossiers médicaux de trois siècles. C'est la région la plus **sombre** du jeu (PEGI 16), traitée par la mélancolie et la satire de l'institution, **jamais** par la moquerie des malades : les patients sont des PNJ qu'on aide, et les ennemis sont l'institution devenue folle.
- **Mécanique : Rondes.** Des chariots, des paravents et des brancards vides se déplacent selon un **horaire affiché** sur une horloge de salle. Ils bloquent des lignes de vue ou poussent ceux qui sont sur leur chemin.
- **Créatures** : Brancard Errant, Sangsue Diplômée, Mite du Registre, Âme Aigrie.
- **Boss** : **La Surveillante Générale**, en poste depuis l'An 0, un trousseau de 300 clés à la ceinture. Elle ferme des portes (cases) et applique le règlement intérieur, affiché.
- **Son** : harmonium lointain, pas dans les couloirs, une horloge.

#### R6. Le Clocher sans fond (52-60, fin de jeu)
- **Identité** : le bureau de Madame, abandonné depuis le Préavis, au sommet d'un clocher qui descend **sans fin** sous terre. Des escaliers en colimaçon, des cloches suspendues dans le vide, un bureau couvert de 312 ans de courrier non ouvert, la chaise vide. Presque monochrome : noir et bleu lavis, avec des accents de papier blanc.
- **Mécanique : Étages.** L'arène descend d'un étage à chaque phase (nouvelle disposition, annoncée), et les cases-cloches transmettent les poussées.
- **Créatures** : Battant Fou, Plieur, Écho (une créature qui rejoue avec un tour de retard la dernière action d'un joueur).
- **Boss** : **Le Suppléant**, le commis qui assure l'intérim de Madame depuis 312 ans sans en avoir le droit. Il veut sa place, et il connaît tous les formulaires.
- **Glas** : le **Glas du Silence** et le **Glas du Dernier Mot**.
- **Son** : quasi-silence, une note tenue, des cloches très lointaines.

#### P. Le Piquet (raid final)
- **Identité** : le camp de grève de Madame, au pied du Clocher. Braseros, pancartes peintes à la main, banderoles noires sur papier blanc, et une seule couleur, l'**or** : celui du fil qui borde les Ombres. On découvre ici que le liseré des Ombres est fait du fil de Madame.
- **Mécanique : Négociation.** Le combat final ne se gagne pas aux dégâts. Les joueurs posent des **Arguments** (cases de concession), Madame pose des **Revendications**, et une jauge d'**Accord** (même mot que la mécanique, c'est voulu) doit être remplie avant 12 tours. Les dégâts servent à défaire ses **Piquets de grève**, qui bloquent les Arguments.
- **Conséquence** : la fin de l'arc est décidée par le vote du serveur (§7.4).

#### B. Le Fleuve Lent et la Barque
- **Identité** : un fleuve immobile et lisse comme du papier glacé, bordé de roseaux découpés. La Barque de Nestor Passe-Avant, repeinte en navette touristique, avec des bancs pour 4 et un auvent à lambrequins.
- **Mécanique : Écluses.** Une expédition de 25 minutes enchaîne 3 à 4 combats (les Écluses), chacun sur une **île de rebut** générée (cartes générées par contraintes puis validées, §9). Après chaque Écluse : « Encore un tour de Barque ? ». Seule la prime de profondeur est en jeu, jamais l'équipement.
- **Son** : barcarolle lente, clapotis, le grincement de la rame de Nestor.

#### X1 à X4. Les régions candidates d'extension (non engagées)
Elles ne sont **pas promises** au public (pas de promesse datée, signal #5). Elles servent de réservoir pour les Chantiers de l'année 2 et pour l'arrivée des classes suivantes.
- **La Carillonne** : la ville des fondeurs de cloches, au chômage depuis la Grève, où chaque toit a la forme d'une cloche. Les **cases-cloches** propagent poussées et ondes, ce qui en fait la région naturelle du **Sonneur**. Boss : **la Carillonneuse Sourde**, qui frappe selon une **partition affichée** au-dessus de l'arène.
- **Le Greffe Noyé** : les archives de la Guerre des Paperasses, englouties sous l'eau turquoise. Le **niveau d'eau** change tous les 2 tours (annoncé un tour avant), ce qui en fait la région du **Passeur**. Boss : **Maître Greffier Englouti**, qui instruit le procès des joueurs pendant le combat.
- **Les Conserves** : des montagnes où le froid a tout conservé, y compris des bêtes d'un autre âge qui se réveillent. La **glace** prolonge les poussées et les **blocs de glace** stockent les sorts. Boss : **Grand-Père, le Mammouth Conservé** (4×4 cases), le boss qui récompense la retenue.
- **Le Quai des Partances** : le terminal abandonné d'où partaient les âmes, avec des pontons sans fin dans la brume et une Antichambre aux fresques de danse macabre sobres. Boss : **le Premier Passager**, l'âme qui attendait la barque le matin du Préavis.

---

## 5. Bestiaire : les Increvables et autres adversaires

### 5.1 Règles de conception d'un adversaire (côté art et récit)

Les règles mécaniques (3 effets au plus, intentions télégraphiées, IA qui agit toujours) sont dans le [game design](01-game-design.md) (§7.1). Côté art et récit :
- **Silhouette identifiable en noir à 48 px**, avec un morphotype parmi 6 : quadrupède, oiseau, essaim, végétal, humanoïde, objet animé. Les animations sont partagées par morphotype (§8.7).
- **Un trait d'humour visuel sans texte** par créature (objectif : 30 % de gags muets).
- **Une ligne de Nécrologe** (2 phrases au plus, écrites par l'auteur).
- **L'intention du tour suivant** est affichée sur une **pancarte** de papier au-dessus de la créature (§8.9).
- **Mise hors de combat** : la créature se **froisse** et s'effondre en confettis de papier, puis un commis de l'Agence passe la ramasser avec un formulaire (1 s, accélérable). Personne ne meurt.
- **Ce qu'on ne fait pas** : pas de monstre « mignon, rond et laineux » en première rencontre (trop proche de l'iconographie de l'installé), pas de vieillard sans défense, pas d'enfant, pas de malade, pas d'animal de compagnie maltraité. Les adversaires sont des choses qui auraient dû mourir, ou des adultes armés et puissants.

### 5.2 Les créatures

Les 12 premières sont celles du MVP (valeurs dans le [game design](01-game-design.md), §7.2). Les suivantes arrivent avec les régions.

| # | Créature | Lieu, niveau | Morphotype et silhouette (pour l'agent) | Effets (rappel) | Gag muet | Ligne de Nécrologe (intention à réécrire) |
|---|---|---|---|---|---|---|
| 1 | **Rat-poney** | Faubourgs, 2-8 | Quadrupède. Corps de poney, museau et queue de rat, **selle usée** | Charge · Grégaire | Une pancarte « INTERDIT DE MONTER » pend à sa selle | « Personne n'a jamais réussi à le monter. Beaucoup ont essayé. » |
| 2 | **Oie tricentenaire** | Faubourgs, 4-12 | Oiseau. Cou très long en S, **lunettes** sur le bec, plumage froissé | Coup d'aile · Cri · Rancune | Elle suit du regard le dernier qui l'a frappée, même hors combat | « Elle se souvient de vous. Elle se souvient de votre grand-père. » |
| 3 | **Chat de la dixième vie** | Faubourgs, 6-14 | Quadrupède. Chat maigre et dépenaillé, **étiquette au cou avec neuf traits barrés** | Griffure · Bond · Encore une vie | Il recompte ses traits après chaque combat | « Il a épuisé les neuf premières. Il trouve que la dixième se passe bien. » |
| 4 | **Lierre increvable** | Faubourgs, 8-15 | Végétal. Masse de lierre aux feuilles en cœur découpées, **qui a déjà avalé une brouette** | Étreinte · Pousse · Immobile | La roue de la brouette tourne encore dans le feuillage | « On l'a arraché en AG 40. Il est revenu en AG 40. » |
| 5 | **Pigeon-huissier** | Faubourgs, Salines, 10-18 | Oiseau. Pigeon dodu en **chapeau melon minuscule**, sacoche | Coup de bec · Saisie · Volant | Il dépose un petit papier timbré sur la tête de sa cible | « Signifie les actes à domicile. Et sur les statues. » |
| 6 | **Huissier de la Ligue** | Salines, Ville-Rente, 14-45 | Humanoïde armé. Long manteau, **chapeau melon**, sacoche de saisies | Exploit · Saisie · Appel aux renforts | Il appose un scellé sur tout ce qui traîne, y compris les alliés à terre | « Il ne fait que son travail. Il le fait depuis 160 ans. » |
| 7 | **Clerc de la Ligue** | Salines, 14-22 | Humanoïde maigre, **manchettes de lustrine**, porte-documents tenu comme un bouclier | Tamponnage · Pièce justificative · Fuyard | Il tamponne le sol en reculant | « Trois siècles de stage. Aucune titularisation. Aucune rancune. Enfin, presque. » |
| 8 | **Anguille centenaire** | Salines, 15-24 | Créature aquatique. Long ruban **à rayures** qui sort de l'eau en arc | Happe · Engloutir · Aquatique | Elle porte autour du cou un vieil hameçon comme une médaille | « Elle a vu passer trois siècles de pêcheurs. Elle en a gardé quelques-uns. » |
| 9 | **Saunier éternel** | Salines, 16-25 | Humanoïde trapu, **grand râteau à sel**, chapeau plat, peau tannée de sel | Râteau · Sel aux yeux · Croûte | Une croûte de sel se forme sur lui s'il ne bouge pas | « N'a pas pris de pause depuis AG 108. Ne compte pas commencer. » |
| 10 | **Héritier enragé** | Partout (quêtes), 5-25 | Humanoïde armé, **3 familles** aux chapeaux distincts (haut-de-forme, capeline, casquette) | Revendication · Contestation · Mauvais perdant | Il brandit un testament différent à chaque apparition | « Grand-mère va très bien. C'est bien le problème. » |
| 11 | **Phalène des bougies** | Pension des Tilleuls, 18-25 | Essaim de 3. Phalènes aux **ailes en papier perforé**, attirées par les lanternes | Frôlement · Mouchage · Nuée | Elles se cognent toutes contre la même lanterne | « Trois siècles à tourner autour de la même bougie. Elles appellent ça une carrière. » |
| 12 | **Rentier en chaise à porteurs** (élite) | Salines, 20-25 | Humanoïde dans une **chaise à porteurs** dorée (vert-de-gris), deux porteurs épuisés | Pluie de pièces · Porteurs · Inertie | Les porteurs échangent un regard las à chaque déplacement | « Il n'a pas posé le pied par terre depuis AG 151. Ses porteurs non plus, mais pour d'autres raisons. » |
| 13 | **Arbre-qui-Refuse** | Vergers, 25-35 | Végétal, grand, immobile. Couronne de **feuilles vertes en plein automne**, poings de racines | Racines (obstacle télégraphié) · Lâcher de fruits | Une feuille morte qui tombe à côté de lui est aussitôt « recollée » | « On lui a expliqué l'automne. Il a dit non. » |
| 14 | **Frelon Cuvé** | Vergers, 25-35 | Essaim. Gros frelon titubant, **ailes de travers** | Piqûre (Cuvé) · Vol ivre (zigzag affiché) | Il heurte régulièrement les décors | « A trouvé le verger en AG 12. N'est jamais reparti. » |
| 15 | **Le Blet** | Vergers, 28-35 | Objet animé. Fruit énorme et blet, peau tavelée, qui roule | Éclatement (flaque 3×3 à 0 de Vie) | Il laisse une trace collante derrière lui | « Trop mûr depuis trois siècles. Ne le serrez pas. » |
| 16 | **Corbeau Comptable** | Ville-Rente, 32-45 | Oiseau. Corbeau à **visière de comptable** et manchettes | Prélèvement (vole du butin si non rabattu en 3 tours) · Fuite | Il compte ses pièces en hochant la tête | « Tient les comptes de la Ligue. Prélève 12 % sur tout. » |
| 17 | **Topiaire Garde** | Ville-Rente, 35-45 | Végétal sculpté en **lion de jardin** | Garde (s'interpose) · Taille (perd un effet contre un mur) | Un jardinier immortel le suit avec des cisailles et ne le rattrape jamais | « Le jardinier est immortel. Le lion aussi. Ils ne se parlent plus. » |
| 18 | **Laquais Perpétuel** | Ville-Rente, 35-45 | Humanoïde, livrée, **plateau** qui ne quitte jamais sa main | Service (soigne un Éternel) · Inclinaison (esquive le premier coup de chaque tour) | Le verre sur son plateau ne se renverse jamais | « En service depuis AG 151. Attend toujours sa pause. » |
| 19 | **Portrait Jaloux** | Ville-Rente, 38-45 | Objet animé. Cadre ouvragé au **visage découpé**, vide | Reflet (copie le dernier sort subi et le relance) | Il se tourne vers le joueur le mieux habillé | « Il ne supporte pas de vous voir mieux conservé que lui. » |
| 20 | **Brancard Errant** | Hospices, 42-55 | Objet animé. Brancard vide qui roule seul, **drap plié au carré** | Ronde (pousse tout sur sa ligne, horaire affiché) | Il s'arrête poliment aux portes | « Il cherche son patient depuis AG 77. Il l'a peut-être déjà croisé. » |
| 21 | **Sangsue Diplômée** | Hospices, 44-55 | Créature. Sangsue en **toque de docteur** avec un parchemin roulé | Saignée (draine de la Vie vers un allié ennemi) | Elle encadre son diplôme partout où elle se pose | « Diplômée en AG 3. N'a pas révisé depuis. » |
| 22 | **Mite du Registre** | Hospices, Clocher, 42-60 | Essaim. Nuage de 7 petites mites aux **ailes en papier perforé** | Grignote (retire une Clause ou un effet) · Dispersion | Elles laissent des trous en forme de lettres dans les décors | « Elles ont mangé trois siècles de dossiers. Elles ont encore faim. » |
| 23 | **Battant Fou** | Clocher, 52-60 | Objet animé. Battant de cloche géant qui sautille, **corde effilochée** | Coup de bourdon (onde par résonance) · Vibration | Il cherche une cloche à sa taille | « Une cloche sans battant est une injustice. Un battant sans cloche, un danger. » |
| 24 | **Écho** | Clocher, 54-60 | Silhouette de papier calque, **contour doublé** | Rejoue avec un tour de retard la dernière action d'un joueur, retournée contre lui | Il imite aussi les émotes | « Ce que vous faites ici vous revient. Avec un tour de retard. » |
| 25 | **Plieur** (« Jaune ») | Partout, rare, 10-60 | Humanoïde, gants blancs, **plioir d'os**, cape pliée en accordéon | Pliage (la cible devient une feuille plate, inactive 1 tour) · Ourlet | Il range ses victimes pliées dans une serviette de cuir | « Le seul métier qui fait encore disparaître les gens. Payé à la feuille. » |
| 26 | **Âme Aigrie** | Partout, 15-60 | Silhouette blanche **aux contours effilochés** (la découpe se défait) | Lamento (réduit les soins en zone) · Errance (case annoncée) | Elle soupire des confettis | « Elle attendait qu'on l'écoute. Elle n'attend plus. » |

Les régions d'extension ajoutent leurs propres créatures (Paperassier, Noyé-pas-noyé, Brochet Notarié, Ours Empaillé, Bocal Vivant, Gargouille de Bronze…), conçues selon les mêmes règles.

### 5.3 Boss nommés (fiches art et récit)

**La Doyenne Ernestine Pérenne (MVP, Pension des Tilleuls, niveaux 20-25)** : mécaniques et phases dans le [game design](01-game-design.md) (§7.3).
- **Qui** : 312 ans, onze maris (aucun n'est mort), et une chambre avec vue qu'elle refuse de céder. Elle est servie par des phalènes et par un notaire véreux.
- **Le secret narratif** : sa canne est le **battant du Glas du Port**, qu'elle a volé il y a deux siècles pour que personne ne puisse sonner son départ. Or un battant frappé fait sonner sa cloche où qu'elle soit : **chacun de ses coups de canne fait tinter le Glas sous Port-Glas**. C'est ce son qu'on entend au prologue.
- **Silhouette** : petite et très droite, avec un **chignon haut**, un **châle à franges** et la **canne-battant** (un battant de cloche emmanché), assise dans un fauteuil à oreilles en ogive qu'elle quitte en phase 3. Lisible à 48 px grâce à la canne et au dossier.
- **Rendu par phase** : phase 1, « Le thé de cinq heures » (porcelaine découpée, lumière chaude) ; phase 2, « La lecture du testament » (la pièce s'assombrit, le notaire véreux entre, des feuillets volent) ; phase 3, « Le refus de partir » (elle se lève, chaque coup de canne fait trembler l'image et sonner le Glas au loin).
- **Fin** : elle rend la canne, ou non, selon le choix de la cordée (§7.2). C'est la première émotion sombre du jeu : une immortelle qui a peur de partir.

**La Baronne Ysolde de Toujours (Ville-Rente, niveau 45)**
- Une Éternelle masquée qui danse le menuet en combat : elle ne se déplace que **sur les temps** (1, 2, 3), le long d'un chemin de bal visible au sol.
- Elle impose 3 **cartons d'étiquette** qui changent à chaque phase. Ses Laquais la soignent et ses Huissiers saisissent.
- Elle **ne peut pas être poussée** : c'est l'étiquette. Mais si ses trois Laquais sont rabattus, elle perd son étiquette et devient poussable.
- **Variante fêlée** (Glas fêlé, cordées d'au moins 2 humains) : les cartons sont tirés **à l'entrée du combat** parmi 9 (le hasard en amont de la décision, signal #12), avec un équipement normalisé.
- **Silhouette** : robe en **cloche** très large, masque à long manche, éventail.

**Le Grand Pressoir (Vergers, 35)** : une vis géante qui descend d'un cran par tour sur une zone annoncée. Les fruits qu'on lui pousse dans la cuve l'enrayent. **La Surveillante Générale (Hospices, 55)** : elle ferme des portes-cases avec ses 300 clés, et le règlement intérieur affiché dit lesquelles se rouvrent. **Le Suppléant (Clocher, 60)** : il pose des **formulaires** qu'il faut contresigner (1 Souffle) et descend d'un étage à chaque phase. Tous suivent le même gabarit : 3 phases, la mécanique de terrain de la région portée à son paroxysme et un Accord caché.

**Madame (le Piquet)** : voir le Piquet (§4.2). Elle ne frappe jamais pour mettre hors de combat. Ses Revendications **retirent des Arguments** et ses Piquets **bloquent des cases**. C'est le seul « boss » du jeu qui ne peut pas faire perdre par KO : il fait perdre par **désaccord** (12 tours écoulés). Le combat se rejoue autant de fois que nécessaire, sans pénalité.

---

## 6. Personnages clés

Chaque fiche donne un **désir**, une **contradiction**, une **silhouette** (pour la production) et un **motif musical** (§10.2). Les noms sont des noms de travail à transcréer (§2.4).

| Personnage | Rôle | Désir | Contradiction | Silhouette (production) | Motif |
|---|---|---|---|---|---|
| **Madame** | La Mort, en grève | Une réponse de l'Employeur | Elle aime son travail et ne le dira jamais | Une **longue cape droite vue de dos**, aucune tête visible, un capuchon arrondi (pas de squelette, pas de chapeau, pas de faux) | 4 notes descendantes, jamais résolues avant la fin |
| **Odile Contreseing** | Directrice de l'Agence (340 ans) | Que l'Agence devienne définitive | Elle sait qu'elle n'aurait jamais dû exister | Chignon en **tampon**, lunettes demi-lune, manches de lustrine | Machine à écrire + harmonium |
| **Marcel** | Intérimaire le plus ancien : 311 ans d'ancienneté, toujours en période d'essai | Être titularisé | A refusé trois titularisations, par peur de perdre son badge « nouveau » | Petit, voûté, **badge « STAGIAIRE »** énorme, cabas | Basson guilleret |
| **Nestor Passe-Avant** | Passeur au chômage, guide de la Barque | Refaire un vrai passage, un seul | Il a trouvé le bonheur dans le tourisme et n'ose pas l'avouer | Très grand, maigre, **rame** plus haute que lui, chapeau plat | Barcarolle à l'accordéon |
| **Baronne Ysolde de Toujours** | Présidente de la Ligue | Que rien ne change jamais | Elle donnerait tout pour ressentir quelque chose | Robe en **cloche** très large, masque à long manche, éventail | Menuet ¾ en clavecin FM |
| **Comte Ambroise d'Immarcescible** | Trésorier de la Ligue, éditeur du *Perpétuel* | Avoir toujours raison dans ses pronostics | Il parie contre les joueurs et perd souvent (DÉMENTI) | Haut-de-forme **démesuré**, monocle, canne-règle à calcul | Pizzicati moqueurs |
| **Mère Suaire** | Secrétaire générale du Syndicat des Fossoyeurs | Le retour de Madame et des emplois | Elle n'a jamais creusé une tombe de sa vie : elle a été élue en AG 1 | Large, trapue, **pelle en bandoulière**, brassard | Tuba lent |
| **Fifine la Plieuse** | Cheffe des Plieurs | Qu'on reconnaisse son métier | Elle déplie en secret ceux qu'elle a pliés | Mince, gants blancs, **silhouette en origami** anguleuse | Pizzicato sec + froissement |
| **Maître Bourdon** | Doyen des fondeurs (Port-Glas, puis la Carillonne si elle ouvre) | Fondre le Glas qui remplacera les Sept | Il est sourd depuis AG 100 et fait semblant d'entendre | Tablier de cuir, **marteau**, une cloche sur le dos | Cloche modale grave |
| **Le Suppléant** | Commis qui assure l'intérim de Madame au Clocher sans fond | Obtenir le poste de Madame | Il n'a jamais accompagné personne et a peur des morts | Très mince, **manches de lustrine**, plume derrière l'oreille, une pile de formulaires plus haute que lui | Note tenue, machine à écrire ralentie |
| **Mlle Pénultième** | Instructrice de l'Agence (onboarding) | Former des intérimaires qui restent | Elle est toujours l'avant-dernière à partir, jamais la dernière | Tailleur strict, **sifflet** et chronomètre (qu'elle n'utilise jamais) | Clarinette précise |
| **Doyenne Ernestine Pérenne** | Boss du MVP (Pension des Tilleuls) | Ne jamais quitter sa chambre avec vue | Elle a volé le battant du Glas pour ne jamais partir, et chacun de ses coups de canne le fait sonner | Petite et droite, chignon haut, châle à franges, **canne-battant** | Clavecin + glas lointain |

**Héros de vitrine** (les personnages des visuels marketing ; ce ne sont pas des PNJ). Ils sont faits avec le **même kit** que les personnages joueurs, pour que la vitrine montre exactement ce qu'on joue (règle « rien de provisoire montré ») :
- **Clotilde Quatre-Planches**, Porteuse : grande, épaules larges, cercueil sanglé dans le dos, bonnet de laine, sourire en coin.
- **Maître Anselme Sous-Seing**, Notaire : fin, haut chapeau étroit, rouleau de contrat qui traîne au sol sur trois cases, plume à la ceinture comme une rapière.
- **Mélisande Larme-d'Or**, Pleureuse, et **Théophraste Bocal**, Embaumeur, complètent le line-up.

---

## 7. Narration

### 7.1 Architecture en couches

| Couche | Contenu | Écrit par | Rythme | Exemple |
|---|---|---|---|---|
| **Fil des Glas** (épopée) | Une chaîne par Glas, faisable en solo avec des Ombres (D7). Variante fêlée sur boss nommés | Auteur | Une chaîne par région | « Le Glas du Port » (MVP, 12 quêtes, voir le [game design](01-game-design.md) §7.5) |
| **Arcs régionaux** | 8 à 15 quêtes par région, une intrigue locale avec un choix final | Auteur | Avec chaque région | Les Sauniers qui ne prennent pas de pause (Salines) |
| **Âmes égarées** | Micro-récits de 3 à 5 min : escorter, recoller ou accompagner une âme. Un choix moral par âme | Auteur | 20 au MVP, puis 10 par mise à jour | Le Facteur de l'An 0 |
| **Courses de l'Agence** | Missions répétables à gabarit (rabattre, escorter, inventorier) | Gabarits écrits par l'auteur, variables remplies par le code | Toujours disponibles | « Rabattre 3 Oies Tricentenaires, rue des Trois-Armoires » |
| **Chantiers de la Grève** | Objectif collectif hebdomadaire avec pronostic de la Ligue et DÉMENTI | Auteur (communiqué) + simulation (chiffre) | Hebdomadaire | « Le Quai Nord » |
| **Le Perpétuel et les communiqués** | Gazette de la Ligue et affiches de Madame : la « radio » du monde | Auteur | Hebdomadaire, court | « La Ligue parie à 62 % que le Quai Nord tombe avant dimanche » |
| **Mémoire des joueurs** | Accords nommés, Épitaphes, Faire-part, Nuit des Testaments, Caveaux, bilans d'Allégeance | Les joueurs, dans des cadres fermés | Continu | Accord « La Valse Lente », découvert par Doña Pepa (son nom en sous-titre) |

### 7.2 Quêtes jouables (exemples)

Le [game design](01-game-design.md) (§7.5 et §14) détaille déjà « La Succession Bréhaut », « Joachim veut voir la mer », « Rabattre l'Oie de la Comtesse », la chaîne du Glas du Port et l'onboarding. Les exemples ci-dessous en donnent la **couche narrative et visuelle**, et en ajoutent d'autres. Les textes cités sont des **intentions de ton** à réécrire par l'auteur.

**Q1. « Période d'essai » : la mise en scène de l'onboarding (les 5 premières minutes)**
- **Ouverture** (pendant le chargement de moins de 5 s) : une feuille de papier se déplie et devient le quai de Port-Glas. Le Glas du Port **tinte**, étouffé, sous les pavés.
- **Choix de classe** : 4 silhouettes noires sur fond de papier, avec une phrase par classe (« Je porte ma propre forteresse »). C'est le test de silhouette du §8.3, en situation.
- **Combats 1 à 3** : **Mlle Pénultième**, instructrice de l'Agence clairement présentée comme PNJ, fait passer la « période d'essai ». Le premier ennemi est un rat-poney échappé de la Consigne, avec sa pancarte « INTERDIT DE MONTER ». Au combat 3, le premier **Accord** tombe en tampon sur l'écran.
- **Le Quai** (4:00) : la caméra s'ouvre sur les humains en couleur et une Ombre projetée sur un mur. **Marcel**, 311 ans d'ancienneté et toujours en période d'essai, glisse au joueur : « Vous verrez, on s'y fait. Moi, ça fait trois siècles que je m'y fais. » Le gag récurrent : Marcel est l'intérimaire le plus ancien et le moins titularisé du monde.
- **Petite décision** : après le combat 1, rendre le rat-poney à la Consigne (prime en osselets) ou le laisser filer (il revient plus tard avec une selle neuve ; au 3e retour, un cosmétique « selle de rat-poney » pour le dos du personnage).

**Q2. « Les Sauniers ne prennent pas de pause » (Salines, niveau 15, arc régional)**
- **Situation** : les Sauniers éternels de la Ligue ratissent sans pause depuis AG 108. Mère Suaire (Syndicat) veut leur faire signer un **préavis de grève**. Le Clerc de la Ligue veut les en empêcher.
- **Étapes** : (1) trouver le contremaître dans les bassins roses ; (2) combat **Tenir** : défendre la cabane du Syndicat contre les Huissiers pendant que les Sauniers signent ; (3) **choix** : remettre le préavis signé au Syndicat (les Sauniers cessent le travail : les tas de sel de la zone deviennent plus rares pendant une semaine pour **ce joueur**, Fouilles de sel bonifiées) ou le remettre à la Ligue (osselets, réputation Ligue +, les Sauniers vous ignorent).
- **Révision (aucun phasage)** : le choix Syndicat ne modifie plus les tas de sel « pour ce joueur ». Il donne une **récompense personnelle** (une semaine de Fouilles de sel à rendement bonifié, la pelle du contremaître pour sa Loge) et compte pour le **Chantier de la semaine** du camp Syndicat. Tout le monde voit les mêmes Salines (D2).
- **Conséquence visible** : une Épitaphe et une réplique propre des Sauniers.

**Q3. « Le Facteur de l'An 0 » (Âme égarée, Faubourgs, niveau 11)**
- **Situation** : une âme de facteur, décollée le matin même du Préavis, poursuit sa tournée depuis 312 ans avec une seule lettre, dont l'adresse n'existe plus.
- **Étapes** : une escorte de 3 min dans les Faubourgs (objectif **Escorter**, avec deux rencontres légères) ; on découvre que la rue a été recouverte par l'Encombrement ; on dégage la porte (puzzle de poussée de meubles) ; la destinataire, 330 ans, ouvre la lettre.
- **Choix** : laisser le facteur lire la lettre à voix haute (texte de 4 lignes, registre mélancolie) ou le laisser repartir sans savoir.
- **Récompense** : une Épitaphe « Porteur de nouvelles » et **aucune** chute comique (règle §2.1).

**Q4. La chaîne du Glas du Port : ses temps forts narratifs (MVP, niveaux 5 à 25)**

La structure (12 quêtes, deux zones, la Pension des Tilleuls, la Doyenne) est dans le [game design](01-game-design.md). Les temps forts :
1. *Le tintement* (Port-Glas) : le Glas sonne sous les pavés. L'Agence vous envoie dans la **Consigne**, où la cloche est enfouie sous trois siècles de monstres rabattus. Elle n'a pas de battant, et pourtant elle sonne.
2. *Les coups de canne* (Faubourgs) : le Glas sonne chaque fois qu'un certain bruit sec retentit dans une maison des Faubourgs. On remonte la piste jusqu'à des héritiers enragés qui ont reçu des coups de canne de leur aïeule.
3. *La dune des Tilleuls* (Salines) : on apprend que l'aïeule vit à la Pension des Tilleuls, protégée par la Ligue. Combat contre un Rentier en chaise à porteurs, qui « réside » au même étage.
4. *La Pension des Tilleuls* : donjon de 30 à 35 min. À chaque coup de canne de la Doyenne en phase 3, on entend le Glas au loin, et la Consigne tremble sous Port-Glas.
5. *Le choix* : réclamer le battant (la Doyenne le rend en silence, et le Glas du Port est réparé : socle garanti) ou la **laisser le garder** encore un peu (elle vous remercie ; le battant vous est envoyé par courrier une semaine plus tard, avec un mot écrit de sa main). Les deux voies donnent le Glas : le choix ne change que l'émotion et une réplique.
- **Récompense** : le Glas du Port (relique), une Épitaphe, et le nom des **premiers porteurs** du serveur gravé au Mur des Épitaphes. Variante **fêlée** contre la Doyenne en cordée d'au moins 2 humains (ou en Régie, à taux réduit), avec table publique et pitié affichée.

**Q5. Chantier : « Le Quai Nord » (hebdomadaire)**
- **Communiqué de la Ligue** (une de *Le Perpétuel*) : « La Ligue des Éternels parie à 62 % que le Quai Nord tombe aux mains des rats-poneys avant dimanche. »
- **Objectif collectif** : 25 000 rats-poneys rabattus et 4 000 barricades réparées (Fouilles), avec une **sensibilité normalisée par humain actif** (le seuil s'ajuste à la population réelle).
- **Si les joueurs réussissent** : un tampon **DÉMENTI** de l'Agence s'abat en travers de la une de la Ligue sur la carte, pour tout le serveur, et le Quai Nord reçoit une décoration permanente. Des contributeurs modestes sont tirés au sort pour une récompense cosmétique.
- **Si les joueurs échouent** : le Quai Nord est « encombré » pendant une semaine (cosmétique et itinéraire plus long, jamais de perte de progression).

**Q6. Faire-part n° 17 : « Succession express » (puzzle d'un tour, jouable sans compte)**
- **Situation** : un clip de 20 s, puis un plateau figé dans la cave des Bréhaut. Deux héritiers enragés, un tonneau à pousser ; vous avez 6 Souffle et une Porteuse.
- **Objectif** : rabattre les deux héritiers **en un seul tour**.
- **Classement** : parmi tous ceux qui ont tenté ce Faire-part, au plus petit nombre d'actions. La meilleure solution de la communauté est **créditée en jeu** sur le panneau de l'Agence.

### 7.3 Événements et calendrier

| Événement | Fréquence | Ce qui se passe | Art et son |
|---|---|---|---|
| **La Nuit des Testaments** | Hebdomadaire (nuit du samedi au dimanche, heure tournante pour les Amériques) | Tournoi asynchrone d'Ombres, résolu pendant la nuit, replays par lien | La Grande Lucarne projette les finales en ombres chinoises |
| **Jour de Paie** | Mensuel | Remise des insignes de Promotion, Bulletin de la Caisse, remerciements publics des Ombres les plus utiles | Confettis de papier cuivre, fanfare courte |
| **La Grève Générale** | 1 à 2 fois par an, 1 semaine | Tous les PNJ font grève par solidarité : économie 100 % joueurs, Mont-de-Piété fermé | Pancartes sur chaque PNJ, rues jonchées de tracts |
| **Les Soldes de la Ligue** | Annuel | La Ligue liquide des objets cosmétiques saisis : chasse aux Huissiers | Étiquettes de prix découpées partout |
| **Le Jour du Préavis** | Anniversaire du serveur | Lecture publique du Préavis, Mur des Épitaphes illuminé | Seul jour où l'orgue de Barbarie joue le motif complet de Madame |
| **Saison 1 : « La Mort reprend du service »** | Après M+3 de l'accès anticipé | KO définitif pour les personnages de saison, carte qui se resserre avec la population | Les Glas sonnent pour de vrai, la palette se désature au fil des semaines |

**Pas d'événement calqué sur une fête réelle** (ni Toussaint, ni Halloween, ni fête des morts) : le calendrier du monde est le sien.

### 7.4 L'histoire écrite par les joueurs (oui, mais bornée)

Six mécanismes laissent une trace durable des joueurs, tous dans des **cadres fermés** : aucun texte libre public, donc pas de modération lourde pour un solo et pas de risque de contenu toxique gravé dans le monde.

1. **Registre des Accords** : le premier groupe qui découvre un Accord caché le **nomme** avec un gabarit grammatical par langue (adjectif + nom, accords gérés, liste fermée de mots, liste noire de combinaisons) ; le nom des découvreurs s'affiche en sous-titre (règle unique, 01 §4.8). Le nom est affiché pour toujours dans l'encyclopédie et dans les clips. L'Accord a été validé au préalable par 100 000 combats simulés.
2. **Chantiers de la Grève et Allégeance** : les deux camps (Agence et Syndicat) se disputent les quartiers de Port-Glas et l'**ordre d'ouverture des régions 4 et 5**.
3. **Mur des Épitaphes** : premiers niveaux 60, premiers porteurs de chaque Glas, Confréries célèbres, meilleures solutions de Faire-part.
4. **La Grande Négociation** (sans date annoncée) : vote du serveur, un humain une voix, sur **2 ou 3 issues écrites à l'avance par l'auteur**. Le vote choisit parmi des fins écrites ; il n'écrit pas la fin.
5. **Nuit des Testaments et Caveaux de Confrérie** : les meilleurs Testaments et les cryptes certifiées deviennent du contenu que d'autres affrontent.
6. **Rapport d'absence** : chaque joueur reçoit son histoire personnelle (« Votre Ombre a aidé 23 intérimaires ») avec le replay de son meilleur moment.

### 7.5 Garde-fous narratifs (ce qu'on ne pense pas à prévoir)

- **Joueurs décédés dans la vraie vie.** Un MMO de 10 ans en connaît. L'Ombre d'un joueur décédé ne doit ni « continuer à travailler » à l'insu de tous, ni disparaître sans égard. **Protocole « Dernier Contrat »** : sur demande d'un proche, avec un justificatif simple, l'Ombre est retirée du recrutement. Avec l'accord du proche, une **silhouette commémorative** fixe peut être placée au Mur des Épitaphes. Ce n'est jamais automatique et jamais public sans consentement. C'est d'autant plus important que le thème du jeu est la mort.
- **Comptes supprimés (RGPD) ou bannis** : l'Ombre disparaît immédiatement, ses Accords nommés sont renommés « Accord anonyme n° X », et les replays où elle figure la remplacent par une Ombre générique.
- **Noms d'Ombres** : les noms de personnage sont affichés sur les Ombres dans les rues. Le filtre de noms à la création est donc plus strict que d'habitude (trilingue, liste de termes, vérification par l'auteur des signalements en moins de 72 h).
- **Choix moraux** : jamais de choix qui oblige à faire du mal à une Âme égarée pour progresser. Le choix « sombre » existe, mais il est toujours facultatif.

---

## 8. Bible artistique : le théâtre de papier et d'ombres (voie code)

### 8.1 Le manifeste en 7 règles

L'étude est nette : les grandes DA à petits moyens sont des **contraintes assumées et vérifiables** (Obra Dinn, Dead Cells, Balatro, Don't Starve), et pour des agents, la cohérence vient des contraintes vérifiables, pas du talent de la main ([art-par-le-code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md)). Chez les joueurs du genre, la DA se résume d'abord à l'**identité de classe lisible à la silhouette** ([direction-artistique YouTube](../../etude/07-youtube/direction-artistique.md), signal #16).

1. **Tout est papier, rien n'est dessiné.** Une forme est une découpe. Il n'y a ni trait de contour noir, ni hachure à la main, ni dégradé peint. Le volume vient des **couches** et de leurs **ombres portées**.
2. **Les acteurs sont découpés aux ciseaux, le décor est déchiré à la main.** Tout ce qui agit (personnages, monstres, objets interactifs) a des bords **nets**. Tout ce qui est décor a des bords **déchirés** (fibres, irrégularités). L'œil distingue ce qui bouge de ce qui ne bouge pas avant même de reconnaître les formes.
3. **16 teintes, pas une de plus** (plus 3 carnations réservées à la peau, §8.2). 14 couleurs + Noir Ombre + Papier. Le linter refuse toute autre valeur. Les nuances viennent uniquement de l'ombre portée (multiplication calculée) et du gel de lumière.
4. **L'or appartient aux Ombres.** L'Or Liseré `#E2B04A` ne sert qu'aux Ombres, aux éléments d'interface liés aux Ombres et au Piquet. Ailleurs, l'idée de dorure est rendue en Cuivre ou en Vert-de-gris oxydé.
5. **Silhouette d'abord.** Tout acteur doit être reconnaissable **en noir plein à 48 px**. Si ce n'est pas le cas, il n'existe pas.
6. **La vue tactique ne recule jamais devant la beauté.** Pendant un combat, le décor se désature et s'assombrit (« lumière de scène »), et seuls les acteurs et les télégraphes restent pleinement saturés.
7. **Rien de provisoire n'est montré.** Une capture publique n'utilise que des assets validés par le linter **et** par l'auteur (D8, « rien de provisoire montré »).
8. **Le papier a des dents** (révision). Découpes **acérées** (angles vifs, crans de ciseaux visibles), **ombres dures** (aucun flou sur les ombres des acteurs, 1 px au plus sur le décor), contrastes forts (ΔL* ≥ 35 entre un acteur et son fond, au lieu de 25), et une lumière **nocturne dominante** : 60 % des scènes par défaut sont au crépuscule ou à la nuit. Le danger de cette DA n'est pas la laideur, c'est le « mignon, lisse, mobile ». On le combat ici.
9. **Des visages et des monstres qui ont du caractère.** Visages adultes et **expressifs en découpe** (yeux en fente, paupières lourdes, sourcils découpés, rides, bouches à crans : un kit de 16 expressions), jamais de tête ronde sans visage. Au moins **un tiers du bestiaire de chaque région est inquiétant** et pas seulement drôle (Âme Aigrie, Plieur, Écho, Brancard Errant, rentiers ivres d'élixir). Le PEGI 16 doit se voir dans l'image, pas seulement dans le texte : encre-sang, pliage de personnes, lits à perte de vue, décadence de la Ligue.

### 8.2 Palette verrouillée (16 jetons)

Valeurs en hex sRGB, mesurées par script lors de la rédaction (contraste selon la formule WCAG 2.x ; distances ΔE CIE76 après simulation de daltonisme selon Machado 2009, sévérité 1). Le même script devient le module `palette` du linter (§9.3). Les rôles sont **contraignants** : le linter vérifie qu'une teinte n'est utilisée que dans ses rôles autorisés.

| Jeton | Hex | Contraste sur Papier | Contraste sur Noir | Rôles autorisés | Interdits |
|---|---|---:|---:|---|---|
| **Papier** | `#F1E6CF` | — | 14,85 | Fond, décor clair, Spectres, cartes d'UI, texte sur fond sombre | — |
| **Noir Ombre** | `#15131C` | 14,85 | — | Ombres, texte principal, silhouettes de test, ombre portée (en multiplication) | Grandes surfaces de décor hors Quai et Piquet |
| **Indigo Nuit** | `#23264F` | 11,60 | 1,28 | Ciel nocturne, eau profonde, ombres de zone, fond de la Lucarne | Texte sur Noir |
| **Indigo Encre** | `#3E4A94` | 6,49 | 2,29 | Agence, Port-Glas, « sang » d'encre, liens d'UI | — |
| **Bleu Lavis** | `#8FA3CF` | 2,04 | 7,28 | Ciels de jour, glace, brume | Texte sur Papier ; jamais en couple sémantique avec Lilas Crêpe (ΔE 4,8 en deutéranopie) |
| **Turquoise Écluse** | `#2E8C8A` | 3,24 | 4,58 | **Couleur sémantique « allié »**, eau, Halles | Texte courant sur Papier (3,24 < 4,5 : réservé aux grands éléments et aux pictogrammes) |
| **Vert-de-gris** | `#6FA58C` | 2,28 | 6,51 | Métal oxydé, dorures de la Ligue, végétation | — |
| **Olive Lande** | `#7C7A3A` | 3,61 | 4,12 | Faubourgs (potagers), lierre, bois mort | Jamais en couple sémantique avec Cuivre (ΔE 4,1 en protanopie) |
| **Or Liseré** | `#E2B04A` | 1,61 | 9,23 | **Réservé** : liseré des Ombres, UI des Ombres, Piquet | Tout autre usage |
| **Cuivre** | `#B3612F` | 3,63 | 4,09 | Lambrequins, lanternes, Agence, cloches | — |
| **Cuivre Pâle** | `#E6A374` | 1,72 | 8,63 | Lumière chaude, peau (une des 4 carnations), Vergers | Jamais adjacent à l'Or Liseré sans un cerne Noir (ΔE 6,7 en tritanopie) |
| **Carmin Sceau** | `#A3243B` | 5,90 | 2,52 | **Couleur sémantique « danger/ennemi »**, télégraphes, cachets d'alerte | Décor de zone (sauf traces minimes), vêtements de personnages joueurs |
| **Rose Faire-part** | `#E3A1A8` | 1,71 | 8,70 | Salines (bassins roses), cosmétiques, peau | — |
| **Prune** | `#5E2F5B` | 8,34 | 1,78 | Halles, Ligue, velours, nuit chaude | — |
| **Lilas Crêpe** | `#A68AC0` | 2,42 | 6,15 | Hospices, Ordre du Sursis, Âmes | Couple sémantique avec Bleu Lavis (voir ci-dessus) |
| **Ardoise** | `#5A5F6B` | 5,16 | 2,88 | Toits, pierre, objets neutres, **couleur sémantique « neutre »** | — |

**Ce que les mesures garantissent**
- **Texte** : Noir sur Papier (14,85:1) et Papier sur Noir sont nos deux seules combinaisons de texte courant. Carmin sur Papier (5,90:1) et Indigo Encre sur Papier (6,49:1) passent le seuil AA de 4,5:1 pour les mots d'alerte et les liens.
- **Allié contre ennemi** (Turquoise contre Carmin) : ΔE 85 en vision normale, 35,8 en deutéranopie, 27,9 en protanopie, 103 en tritanopie. Ça reste distinct, mais la forme double **toujours** la couleur (§8.9).
- **Or Liseré contre Noir Ombre** (l'Ombre) : ΔE supérieur à 76 dans les quatre visions. La convention centrale du jeu est lisible par tous.
- **Paires à risque**, interdites comme couple sémantique : Bleu Lavis/Lilas Crêpe (4,8 deut.), Olive/Cuivre (4,1 prot.), Or/Cuivre Pâle (6,7 trit.), Indigo Nuit/Prune (8,6 prot.).

**Règles de dérivation** (les seules « nouvelles » valeurs tolérées, calculées et jamais choisies) :
- **Ombre portée** = couleur de la couche du dessous multipliée par Indigo Nuit à 35 % d'opacité.
- **Lumière de scène en combat** = décor à 40 % de saturation et 85 % de luminosité. Les acteurs restent à 100 %.
- **Gel de lumière** = un filtre de teinte par zone et par heure, avec 4 gels par zone ; l'écart de teinte est plafonné (le linter mesure la dérive moyenne).
- **Carnations (révision)** : la peau la plus foncée était un gris ardoise, ce qui ratait la représentation des joueurs afro-descendants du Brésil et d'Amérique latine et donnait une lecture « peau grise, pas humaine ». La palette reçoit **3 jetons dédiés aux carnations**, utilisables **uniquement** pour la peau (le linter vérifie le rôle) : **Noisette `#9A6A45`**, **Café `#6B4430`**, **Ébène `#4A2F22`**. Les carnations disponibles sont donc : Papier, Cuivre Pâle, Cuivre, Noisette, Café, Ébène, plus 2 « fantaisie » (Lilas, Bleu Lavis). L'Ardoise n'est plus une carnation. Contraintes vérifiées par le linter : ΔL* ≥ 12 entre Ébène et le Noir Ombre (une peau foncée ne doit jamais se confondre avec une Ombre), et liseré de tranche visible sous les 4 gels. Validation par le panel BR et LatAm du spike S2. Pas de carnation qui imite un groupe humain réel de façon caricaturale.

### 8.3 Formes et langage de silhouettes

| Famille | Formes de base | Intention | Exemples |
|---|---|---|---|
| **Agence** | Rectangles, onglets, coins arrondis de classeur, tampons ronds | Ordre administratif, rassurant et absurde | Façade de l'Agence, UI, bureaux |
| **Ligue** | Ogives, volutes, très hautes verticales, masques | Arrogance, hauteur, froideur | Ville-Rente, Pension des Tilleuls, Huissiers, Baronne |
| **Increvables** | Formes organiques **trop grandes** ou **trop vieilles** : proportions exagérées, rides en découpe, rapiéçages | Le trop-plein, l'usure | Rat-Poney, Oie, Arbre-qui-Refuse |
| **Syndicat** | Trapèzes larges, outils en diagonale | Ancrage, robustesse | Mère Suaire, fondeurs |
| **Plieurs** | Triangles, plis visibles, origami | Danger net et anguleux | Plieur, état « Plié » |
| **Âmes** | Silhouettes blanches à **bord effiloché** | Fragilité | Âmes égarées, Âme Aigrie |
| **Ombres** | Aplat noir et liseré or, **aucun détail intérieur** | Absence présente | Ombres de joueurs |

**Proportions des personnages joueurs** : tête = **1/4** de la hauteur. C'est le ratio que la communauté du concurrent elle-même réclamait pour des personnages petits à l'écran, contre 1/3 jugé « enfantin » ([direction-artistique YouTube](../../etude/07-youtube/direction-artistique.md)). Membres articulés en 2 segments, **mains en mitaine** (3 doigts + pouce découpés seulement sur les poses clés), **pieds différents par classe**, pour ne jamais retomber dans le « quiz des pieds » où toutes les classes ont les mêmes pieds.

**Silhouettes des 4 classes du MVP** (contrat de silhouette : IoU au plus 0,70 entre deux classes après alignement, reconnaissance humaine au moins 90 %, §9.3)

| Classe | Gabarit dominant | Marqueur à 48 px | Pieds | Accessoire de dos | Sort signature (visuel) |
|---|---|---|---|---|---|
| **Porteuse/Porteur** | **Rectangle diagonal** : le cercueil sanglé dépasse de la tête et des épaules | Le cercueil en biais | Bottes larges à semelle épaisse | Cercueil (couvercle personnalisable : motif de dentelle, clous) | *Plantage* : le cercueil s'enfonce dans une case avec un nuage de copeaux de papier. *Échange* : la Porteuse et le cercueil permutent dans un claquement de rideau |
| **Pleureuse/Pleureur** (révision) | **Dôme évasé et étendard** : mantille large et lourde tombant en dôme arrondi jusqu'aux genoux, grand mouchoir de deuil tenu à bout de bras comme un étendard. **Aucune pointe** : le voile pointu évoquait la capuche des processions et, en Ombre noire, une cagoule haineuse | Le mouchoir-étendard et le dôme | Bottines à talon visibles sous l'ourlet | Mantille (dentelle de bord personnalisable) | *Complainte* : anneaux de papier concentriques qui s'étendent ; la zone reste marquée de **gouttes découpées** (alliés : turquoise pointillé) |
| **Embaumeuse/Embaumeur** | **Trapèze large** en bas (tablier) avec des bosses de bocaux à la ceinture | Les bocaux | Sabots | Râtelier à crochets | *Mise en conserve* : un bocal de papier se referme sur les dégâts (un chiffre visible dans le bocal), qui sont relâchés plus tard par le couvercle qui saute |
| **Notaire** | **I vertical** (haut chapeau étroit) + **traîne horizontale** (rouleau au sol sur 1 à 3 cases) | Chapeau et rouleau | Souliers pointus | Rouleau de contrat (longueur = progression cosmétique) |
| **Plieur/Plieuse** (accès anticipé) | **Éventail d'angles vifs** : cape pliée en accordéon qui s'ouvre dans le dos, silhouette penchée en avant | Les plis de la cape | Bottes souples, pas de loup | Plioir d'os en dague | *Mise sous pli* : la cible se plie en quatre dans un claquement sec, puis se déplie, froissée |
| **Sonneur/Sonneuse** (accès anticipé) | **Charge haute sur le dos** (contour carré, pas de dôme) : une cloche de bronze portée en sac à dos, maillet en bandoulière | La cloche | Godillots cloutés | Cloche (gravures personnalisables) | *Volée* : anneaux de papier qui partent de la cloche et repoussent les cibles | *Contrat* : une feuille se plie en avion de papier, se pose sur la cible et y reste épinglée ; un **cachet de cire** prune scelle la Clause |

### 8.4 Lignes, découpes et matière

- **Pas de contour noir.** Le bord d'une découpe est défini par :
  1. un **liseré de tranche** clair (Papier à 60 %) de **1,5 px à l'échelle 1×** sur le côté éclairé, qui imite la tranche du carton ;
  2. l'**ombre portée** de la couche (§8.5).
- **Épaisseurs minimales à l'échelle 1×** (vérifiées par le linter) : aucun trait sous 1,5 px ; aucun **ajour** (trou de dentelle) sous **3 px** ; aucune bande pleine entre deux ajours sous 2 px. En dessous, la découpe « réelle » se déchirerait, et à l'écran elle scintillerait.
- **Ajours et dentelles** : générés par des **motifs symétriques** (symétries d'ordre 2, 4, 6 et 8, et frises), à partir d'un catalogue de primitives (gouttes, losanges, étoiles à 5 branches, arcs, feuilles, clés) et d'une graine. Rendus en **un seul aplat** (Papier, Cuivre ou Vert-de-gris), **jamais multicolores**, et posés en **bordure d'architecture** (lambrequins, frises de corniche, napperons, bords de voile). **Jamais en fanions suspendus en travers d'une rue.**
- **Grain de papier** : un seul shader de fragment pour tout le jeu. Bruit de fibres (valeur et orientation), légère variation de luminosité de ±3 %, pas de texture bitmap. Amplitude plus faible sur les acteurs (bords nets) que sur le décor.
- **Bords déchirés** (décor seulement) : déplacement du contour par un bruit 1D à 2 octaves, amplitude 1 à 3 px, avec des fibres blanches de 1 px sur 30 % de la tranche.
- **Matières secondaires**, toutes en aplats : **carton ondulé** (rayures parallèles d'une teinte dérivée de l'ombre), **papier calque** (couche à 70 % d'opacité, réservée à l'eau et à la brume), **papier kraft** (Cuivre Pâle avec grain renforcé), **cachets de cire** (aplat et reflet découpé).

### 8.5 Lumière : un théâtre, pas un soleil

- **Une seule direction de lumière** pour tout le jeu : en haut à gauche, à 45° en vue iso. Les ombres portées tombent en bas à droite.
- **Ombre portée par couche** : chaque couche de profondeur `n` projette une ombre décalée de `(2 + n) × 1 px` vers la droite et de `(3 + n) × 1 px` vers le bas à l'échelle 1×, avec un flou gaussien de 0 (net) pour les acteurs et de 1 px pour le décor. L'ombre se calcule par multiplication (§8.2).
- **Gels de théâtre** : chaque zone a 4 gels (aube, jour, crépuscule, nuit) qui teintent le décor. Le cycle dure 2 h réelles et il est **désactivable** dans les options d'accessibilité.
- **Projecteurs** : les sorts et les moments forts allument un **projecteur** (une ellipse de lumière qui éclaircit le sol de 15 %). C'est la seule « lumière dynamique » du jeu. Les **Accords** déclenchent un projecteur double et un bref noir de scène de 120 ms sur le reste de l'arène.
- **Ombres chinoises** : les murs de papier de Port-Glas et la Grande Lucarne reçoivent des **projections** (silhouettes noires déformées en perspective) : c'est là que vivent les Ombres « en trop » (§8.8).
- **Pas d'éclairage par normal maps** au MVP : il brouillerait l'esthétique d'aplats et coûte du budget de rendu. C'est une option d'après le MVP pour les feux de quai, à tester sur image fixe d'abord.

### 8.6 Caméra et perspective

- **Isométrie 2:1** (angle de 26,565°). Tuile de grille : **64 × 32 px à 1×**, atlas en 1× et 2× (comme le prévoit la [production](03-production-business.md)) ; le zoom 1,5× utilise l'atlas 2×.
- **Couches de profondeur** (de l'arrière vers l'avant) :
  1. **Toile de fond** : un ciel en 2 ou 3 bandes d'aplats ou un décor peint en découpe lointaine, avec parallaxe de 5 %.
  2. **Fermes de décor** : murs, façades, arbres de fond, avec parallaxe de 10 %.
  3. **Plateau** : la grille et ses tuiles.
  4. **Acteurs** : personnages, monstres, objets interactifs.
  5. **Avant-scène** : premiers plans découpés (branches, rambardes, lambrequins). Ils passent automatiquement à **30 % d'opacité** quand ils recouvrent un acteur.
- **Trois niveaux de zoom fixes** (0,75×, 1×, 1,5×). Pas de zoom libre au MVP : chaque zoom a son atlas net, et c'est ainsi qu'on évite le « flou » reproché au portage du concurrent (cartes rastérisées floues à côté de personnages nets : [direction-artistique YouTube](../../etude/07-youtube/direction-artistique.md)).
- **Cadrage des clips (9:16)** : la caméra suit la boîte englobante de l'action du tour, avec une marge de 2 cases et un zoom limité à 1,5×. Bandeaux haut et bas en papier kraft : le titre du Faire-part en haut, « À toi, un tour. » en bas.
- **Pas de rotation de caméra.** Les cartes sont conçues pour qu'aucune case jouable ne soit cachée en permanence (un validateur le vérifie, §9).

### 8.7 Les personnages : des marionnettes articulées

**Rig standard humanoïde** (partagé par toutes les classes et tous les PNJ humanoïdes, pour que toutes les animations se partagent : la leçon de réutilisation de Dead Cells) :
`racine → bassin → torse → tête ; torse → bras_G (haut, bas, main) ; torse → bras_D (haut, bas, main) ; bassin → jambe_G (haut, bas, pied) ; bassin → jambe_D (haut, bas, pied) ; torse → dos (accessoire) ; main_D → outil`. Cela fait **17 pièces**, avec des **slots** d'équipement : coiffe, voile/cape, outil, ceinture, chaussures, dos.

**Deux orientations dessinées** : face ¾ et dos ¾. Les deux autres directions sont obtenues **par miroir**. Les éléments asymétriques (cercueil, rouleau) ont une règle de miroir explicite, pour que le cercueil ne change pas d'épaule.

**Animation limitée assumée** (marionnette à tiges) :
- les poses clés sont tenues **en pas** (« stepped ») à 12 images/s, avec une interpolation de 2 images entre les poses (style « à-coups » de marionnette) ;
- l'**animation secondaire est procédurale et continue** à 60 i/s : respiration (±1,5 % d'échelle sur le torse), voile et cape (pendule amorti), dentelles au vent (onde sinusoïdale par motif), regard tourné vers la cible ;
- **jeu d'animations par classe** : attente (boucle de 2 s), **pose de classe** (l'idle de caractère, une par classe), marche (8 poses), 3 lancers (un par famille de sorts), coup reçu, mise à terre puis Spectre, relevé, victoire, et 6 émotes partagées (saluer, remercier, rire, pointer, s'incliner, hausser les épaules). On ne veut **jamais** voir tous les personnages « respirer à l'unisson » : la phase de respiration est décalée selon un hachage de l'identifiant.

**Personnalisation** :
- 3 zones de couleur (vêtement principal, secondaire, accessoire) choisies dans les 14 couleurs, avec le **contrôle de contraste** du linter en direct : un choix illisible est refusé avec une explication, il n'est pas corrigé en silence ;
- motif de dentelle personnel (graine + famille de motifs) sur le bord du voile, de la cape ou du couvercle de cercueil ;
- équipement visible par pièces superposées.

### 8.8 La convention centrale : Ombres et Spectres

C'est **l'image du jeu**. Elle doit être comprise sans légende.

| État | Rendu | Animation | Où on le voit |
|---|---|---|---|
| **Humain présent** | Couleurs pleines, bords nets, ombre portée | Pose de classe, animation complète | Partout |
| **Ombre en combat** | **Aplat Noir Ombre** sur toute la silhouette, **liseré Or de 2 px** (1×), aucun détail intérieur, **petit sceau de classe doré** sur la poitrine, nom au-dessus en Or | Mêmes poses que l'humain, mais **décalées de 120 ms** (un écho) | Combats, Barque |
| **Ombre dans les rues** | **Projection** sur un mur de papier : silhouette noire étirée en perspective, à 60 % d'opacité, **sans liseré** tant qu'on ne la survole pas | Marche lente, arrêts | Port-Glas, au plus 1 visible pour 3 humains |
| **Ombre au repos** (révision) | Silhouette noire **debout sur sa tige de marionnette, rangée dans un râtelier**, avec une étiquette (nom, classe, niveau, langue). **Aucune durée d'absence** (vie privée), **jamais suspendue** (la « tringle » se lisait comme une pendaison, y compris pour le modèle d'image qui l'a refusée, 04 §4) | Léger frémissement | **Coulisses de l'Agence** : on recrute en **levant** l'Ombre hors de son râtelier |
| **Spectre** (allié à terre) | Silhouette en **Papier blanc** bordée d'un **pointillé de découpe** (« à découper suivant le pointillé »), avec une icône de ciseaux sur la ligne. **Toujours debout**, jamais couchée au sol (un contour couché se lit comme une scène de crime) | Flotte à 8 px au-dessus du sol | Combat, 2 tours |
| **Âme égarée** | Papier blanc à **bord effiloché**, sans pointillé | Dérive lente | Monde |

**Liserés de prestige (révision, accord avec le [game design](01-game-design.md) §5.4 et la [production](03-production-business.md) §6.3).** La Renommée posthume fait évoluer le liseré (argent, puis or, puis « liseré du Registre » animé). **Les liserés d'Ombre sont uniquement gagnables** : la boutique n'en vend aucun, pour que le prestige ne ressemble jamais à un achat. Elle vend des tenues de papier, des poses de Clip et des thèmes de Testament, sans rapport avec le prestige. Pour que la convention reste lisible :
- l'Ombre a **toujours** un aplat Noir Ombre et un liseré **clair** : seules les teintes de la palette qui font au moins **7:1 sur Noir** sont permises (Papier pour l'« argent », Or, Cuivre Pâle, Rose Faire-part, Bleu Lavis) ;
- les cosmétiques changent le **motif** du liseré (pointillé, torsadé, dentelle découpée, animé), jamais son épaisseur minimale (2 px à 1×) ;
- le **socle de combat** de l'Ombre reste le disque pointillé Or et le **sceau de classe** reste doré, quel que soit le liseré : c'est l'information de jeu, elle ne se vend pas ;
- le Carmin et la Turquoise (couleurs sémantiques) sont interdits en liseré.

**Pourquoi ça marche** : le noir et l'or dominent l'œil sans jamais concurrencer les humains en couleur, et la règle du « 1 pour 3 » garantit que **la première image d'une rue montre toujours plus de couleur que de noir**. Le compteur public (« Présents / Ombres au travail ») rend la densité honnête.

### 8.9 Lisibilité en combat

**Hiérarchie visuelle**, du plus fort au plus faible : 1. télégraphes ennemis ; 2. acteurs ; 3. réservations fantômes alliées ; 4. grille ; 5. décor.

| Élément | Codage par la couleur | Codage par la forme (obligatoire, indépendant de la couleur) |
|---|---|---|
| Allié humain | Socle Turquoise | **Disque plein** |
| Ombre alliée | Socle Or | **Disque en pointillé** |
| Ennemi | Socle Carmin | **Disque crénelé** (dents de scie) |
| Neutre (objet, coffre) | Socle Ardoise | **Losange** |
| Case dangereuse au prochain tour | Carmin | **Hachures à 45°** + icône de l'effet |
| Zone alliée (Complainte, etc.) | Turquoise | **Semis de gouttes** |
| Contrat du Notaire | Prune | **Cachet de cire** épinglé sur la cible |
| Réservation fantôme d'un allié | Turquoise à 40 % | **Silhouette en calque** sur la case visée + initiale du joueur |
| Ligne de vue bloquée | — | Ligne en **tirets** qui s'arrête sur l'obstacle |

- **Intentions ennemies** : une **pancarte** en papier au-dessus de chaque monstre avec l'icône de l'action, un chiffre (dégâts prévus) et une flèche vers la cible ou la zone. Au plus 3 icônes d'état par unité, et au-delà « +N ».
- **Prévisualisation** : au survol d'un sort, la plage de dégâts s'affiche sur chaque cible (« 18-22 »), avec un **marqueur de dos ou de flanc** quand le placement donne un critique (D3).
- **Vue tactique** (touche Tab, ou permanente en option) : grille plate vue de dessus, chaque acteur remplacé par son pictogramme de classe dans son socle codé. Elle n'est **jamais retirée** (D8).
- **Modes daltoniens** : les formes font déjà le travail. Le mode ajoute des **motifs** sur les zones (hachures, points, croix) et permet de remplacer le couple Turquoise/Carmin par Indigo Encre/Cuivre Pâle.
- **Taille des textes en combat** : 14 px minimum à 1×, chiffres de dégâts en 18 px gras, échelle d'UI de 100 à 200 %.
- **Accessibilité motrice et visuelle** : option « mouvements réduits » (dentelles fixes, pas de secousse d'écran, pas de noir de scène) ; **aucun flash de plus de 3 Hz** (norme de photosensibilité) ; police alternative pour la dyslexie.

### 8.10 Interface : la papeterie de l'Agence

**Style** : une papeterie administrative. Fiches cartonnées, onglets de classeur, trombones, tampons, cachets de cire, enveloppes à fenêtre. Fond Papier, texte Noir, accents Indigo Encre. Les fenêtres sont des **fiches** qui se posent avec une petite ombre portée, et la fermeture est un geste de classement.

**Polices** (licences libres à vérifier une à une ; toutes doivent couvrir ñ, ã, õ, ç, á, é, í, ó, ú, ü, ¿, ¡) :
- **Texte courant** : une sans-serif à haute lisibilité sous licence SIL OFL (candidate : Atkinson Hyperlegible).
- **Titres** : une serif à empattements marqués, de caractère « imprimerie XIXe », sous OFL (candidate : une serif variable OFL du catalogue Google Fonts).
- **Tampons et formulaires** : une police « machine à écrire » sous licence libre.
- Police **dyslexie** proposée en option.
- Les polices sont embarquées **en sous-ensembles** (FR/ES/PT) pour tenir le budget de poids (§9.8).

**Aucun texte dans les images.** Tout texte est rendu par l'UI, ce qui permet la localisation et la mise à l'échelle.

**Écran 1 : combat (HUD)**

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [Phase de cordée  ●●●○  21 s | réserve 74 s (+20 s/phase)] [Tour 3] [Tab] │
│                                                                           │
│        ┌───────────┐                                                      │
│        │ ⚔ 14 → Inès│  ← pancarte d'intention (Rat-Poney)                 │
│        └───────────┘                                                      │
│              ▲ socle crénelé carmin       ░░ hachures carmin = danger T+1 │
│     ◆ coffre                                                              │
│   (Ombre de Mariela : disque pointillé or, écho 120 ms)                   │
│                                                                           │
│ ┌ Inès (Pleureuse) ─────────────┐  ┌ Cordée ───────────────────────────┐  │
│ │ Vie ▓▓▓▓▓▓░░ 72/96            │  │ Prêts : 1 sur 2 (noms masqués)    │  │
│ │ Actions ●●●●○○  Mouvement ●●●○│  │ Ombre de Mariela (Testament)      │  │
│ │ [1][2][3][4][5][6][7][8]      │  │ ↶ Annuler ma dernière action      │  │
│ │ Clauses posées : Interposition│  │ [Ping ⚑][Ping ✚][Ping ⟲][Ping ?]  │  │
│ └───────────────────────────────┘  └───────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────┘
```

**Écran 2 : la carte de retour (rapport d'absence)**, une enveloppe à fenêtre scellée d'un cachet cuivre, qui s'ouvre au premier clic

```
┌──────────────────────── AGENCE D'INTÉRIM DU TRÉPAS ────────────────────────┐
│  Pendant votre absence (19 h), votre Ombre a :                             │
│   · aidé 23 intérimaires (dont 2 de votre Confrérie)                       │
│   · déclenché 4 Accords, dont « La Valse Lente » (découverte par Doña Pepa)│
│   · gagné 120 Mérites (plafond sur 7 jours : 187/300)                      │
│  ┌─────────────────────────┐   3 remerciements :                           │
│  │ ▶ Votre meilleur moment │   Hugo vous salue d'un coup de chapeau        │
│  │   (replay, 12 s)        │   [Répondre d'un geste]                       │
│  └─────────────────────────┘                                               │
│  Inès vous a invité (invitation envoyée par elle) : Barque, Salines.      │
│  [ Accepter ]   [ Plus tard ]          [ Modifier mon Testament ]          │
└────────────────────────────────────────────────────────────────────────────┘
```

**Écran 3 : l'éditeur de Testament**, un **formulaire T-12** à cases à cocher : 6 à 12 lignes « SI [condition] ALORS [action] », chaque menu déroulant étant une liste fermée, avec un **bac à sable** qui rejoue 3 combats types et montre ce que l'Ombre aurait fait.

**Écran 4 : les Coulisses de l'Agence**, des râteliers d'Ombres debout sur leur tige, rangées avec du vide pour que les étiquettes se lisent, avec des filtres (classe, niveau, langue, réputation), une fiche au survol (Testament résumé en 3 icônes, renommée posthume) et un geste qui lève l'Ombre hors du râtelier. Deux boutons : **Recruter** (l'Ombre joue son Testament) ou **Prendre les fils** (Régie, 01 §5.8).

**Écran 5 : le Clip jouable** (navigateur, sans compte) : la vidéo verticale de 20 s, puis le plateau figé avec un bandeau « À toi, un tour. », un minuteur facultatif et le classement après validation. Bouton final : « Jouer pour de vrai (90 s) ».

**Pings iconographiques** (sans langue) : **12** pictogrammes découpés, la liste du [game design](01-game-design.md) §4.4, chacun avec une couleur sémantique **et** une forme.

### 8.11 Effets visuels (VFX)

- **Grammaire** : les effets sont des **découpes animées** (confettis, rubans, bandes, anneaux, avions de papier), jamais des particules lumineuses génériques. Ils ont au plus 64 éléments à l'écran par effet et durent de 0,4 à 1,2 s. Le combat ne doit jamais attendre une animation : la résolution est immédiate, l'effet suit (D3, signal #23 sur les animations trop longues).
- **Dégâts** : petite **déchirure** sur la silhouette (une encoche découpée qui se referme en 0,5 s) + **éclaboussure d'encre** indigo (3 à 5 gouttes découpées).
- **Mise hors de combat d'un monstre** : la silhouette se **froisse** et s'effondre en confettis de papier, puis un commis de l'Agence passe la ramasser avec un formulaire (1 s, accélérable, comme dans le [game design](01-game-design.md) §7.1). Gag constant, lisible, sans gore.
- **Soin** : une bande de papier kraft qui s'enroule.
- **Accord** : noir de scène de 120 ms, double projecteur, et le **nom de l'Accord** qui tombe en **tampon** sur l'écran (police « tampon », Indigo Encre ou Carmin selon le type).
- **Momentomètre** : quand un moment est clippable, un petit **déclic d'appareil** et un coin de pellicule se plient en haut à droite (discret, désactivable).

### 8.12 La carte du monde : la Maquette du Registre

- Une **carte dépliante** de papier, posée sur le bureau de l'Agence et vue de trois quarts. Les régions fermées sont des **volets encore pliés**, sur lesquels on ne voit que le dos du papier et un tampon « FERMÉ PAR ARRÊTÉ ». Quand les Chantiers ouvrent une région, le volet se **déplie** en direct pour tout le serveur (un événement filmable).
- Le **Fleuve Lent** est un ruban de papier calque indigo. Les Attroupements en cours **pulsent** (cercles de papier qui s'agrandissent), les Chantiers ont leur pronostic épinglé, et le tampon DÉMENTI s'y abat.
- Les Glas trouvés par le serveur apparaissent comme de **petites cloches de cuivre** posées sur la carte.

### 8.13 Références stylistiques (génériques et non protégées)

Ce sont des **techniques et des traditions**, pas des œuvres ni des artistes à imiter. Les prompts et les briefs d'agents ne citent **aucun nom d'artiste, de studio ou d'œuvre**.

- **Théâtre d'ombres** (tradition, notamment les ombres chinoises des cabarets européens du XIXe) : silhouettes noires articulées sur un écran éclairé.
- **Théâtres de papier imprimés du XIXe siècle** : décors en coulisses successives, avant-scène, rideau.
- **Portraits-silhouettes** du XVIIIe siècle : profils découpés en noir sur fond clair.
- **Papier découpé et dentelles de papier européennes** : symétries pliées, napperons, lambrequins.
- **Livres animés (pop-up)** et kirigami : volumes obtenus par pliage et couches.
- **Gravure sur bois et images populaires imprimées** : aplats francs, couleurs posées en à-plat avec léger décalage de repérage.
- **Danse macabre** (fresques médiévales européennes, domaine public) : **uniquement** au Clocher sans fond (et au Quai des Partances s'il ouvre), en sobre monochrome et sans ornement floral.
- **Enseignes, plaques émaillées et papeterie administrative** anciennes : pour l'UI.

### 8.14 Ce qu'il faut éviter

**Liste noire visuelle (le linter et la revue humaine la vérifient)**
- **Fête des morts et appropriation** (décision du jury) : pas de guirlandes de fanions ajourés multicolores suspendues en travers des rues, pas de crânes décorés, pas de fleurs orange rituelles (le « souci » orange du concept c1 est **abandonné**), pas d'autels ni d'offrandes, pas de squelette élégant en robe et grand chapeau, pas de visages peints en crâne. Un panel LatAm valide dès la fake door.
- **Le style du concurrent** : pas de proportions « grosse tête » à 1/3, pas de monstre rond, laineux et mignon en premier ennemi, pas de portails circulaires de téléportation, pas de couvre-chefs ou coiffures signatures qui rappelleraient ses classes, pas d'icônes de ressources « PA/PM », pas d'œufs-reliques comme Graal.
- **Les styles proches qui feraient « imitation »** : pas de traits de contour noirs grattés et filiformes avec des personnages aux yeux ronds sur fond sale (le « cartoon gothique » d'un célèbre jeu de survie) ; pas de personnages plats évoluant dans un monde en volume (convention d'une célèbre série de RPG de plateforme) ; pas d'esthétique de papier froissé en 3D ; pas d'encrage épais et sombre « gothique » du tactical roguelike de référence.
- **Le « slop »** : aucun dégradé doux, aucun rendu 3D lissé, aucune lueur générique, aucun personnage aux proportions réalistes, aucun texte incrusté dans une image.
- **Symboles involontaires** : les générateurs de motifs symétriques (ordre 4 en particulier) peuvent produire des **croix à branches coudées** ou d'autres symboles haineux. Le linter compare chaque motif à une liste de formes interdites (gabarits, dans toutes les rotations et symétries), et les motifs personnalisés des joueurs passent par le même contrôle.
- **Vêtements rituels et silhouettes à connotation (révision, issue de la revue des concept arts)** : aucune **capuche pointue ni cagoule** (le *capirote* des processions de la Semaine sainte, rite réel du public ES et LatAm, et, en noir, la lecture haineuse évidente pour le public anglophone) ; aucun **couvre-chef ethnique** porté comme marqueur d'un groupe humain réel (chapeau conique asiatique, sombrero, keffieh…) ; aucune **croix**, étoile à 5, 6 ou 8 branches, croissant ou autre symbole religieux hors des motifs de dentelle déjà validés ; aucun **contour de corps couché** (Spectre toujours debout) ; aucune silhouette « **pendue** » (Ombres debout sur leur tige) ; aucun **gabarit d'enfant** (tête au 1/4, carrure adulte, en particulier dans les zones d'ivresse) ; le **genre** choisi pour une classe doit se lire. Ces formes sont ajoutées à la liste noire du linter (gabarits de silhouette comparés par IoU) et au suffixe négatif des prompts (§13.3).

**Pièges de ressemblance narrative (idées libres, expression protégée).** La prémisse « la Mort arrête de travailler » a des ancêtres célèbres. Les idées sont libres ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) : « on peut reprendre les mécaniques, pas l'expression »), mais il faut s'écarter de leurs **signes expressifs** et ne jamais prétendre « jamais vu ».

| Œuvre ancêtre (type) | Signes expressifs à éviter |
|---|---|
| Un roman portugais où la Mort cesse de tuer dans un pays (très connu au Brésil) | Lettres de la Mort sur papier **violet**, signature en minuscules, la Mort qui tombe amoureuse. Les communiqués de Madame sont des **affiches syndicales** typographiées en Noir et Indigo |
| Une série de fantasy humoristique anglaise où la Mort est mise à la retraite | Mort squelettique qui parle EN PETITES CAPITALES, cheval blanc, goût pour le curry et les chats, faux. Madame n'a **ni squelette, ni faux, ni monture** |
| Un jeu d'aventure culte où un agent de voyage vend des passages aux âmes | Billets d'or, train des bonnes âmes, esthétique de la fête des morts, « Département de la Mort ». Notre Agence fait de l'**intérim**, pas des voyages : aucun « billet » |
| Une comédie fantastique où l'au-delà est une salle d'attente bureaucratique à tickets | Tickets numérotés, guichet du destin, maquettes de maison hantée. Le Clocher et le Quai des Partances n'ont **ni tickets ni guichet** |
| Des films d'animation sur la fête des morts | Toute l'iconographie listée plus haut |
| Un action-RPG japonais où l'on recrute les compagnons d'autres joueurs | Le mécanisme est libre ; on ne revendique simplement pas l'invention des « compagnons asynchrones » dans la communication. On revendique la combinaison « vrais joueurs absents + MMO + phase de cordée » |

**Lexique interdit** (linter de texte) : aucun nom de lieu, de classe, de monnaie, de dieu ou de créature d'un jeu existant, ni de l'écosystème du concurrent. La liste est tenue dans `lore/liste-noire.txt`.

**Test de la prémisse (révision).** Le tableau ci-dessus ne suffit pas : le public brésilien connaît le roman portugais, le public anglophone connaît la fantasy humoristique anglaise. Le fake door pose la question ouverte « À quoi cela vous fait-il penser ? » à des panels FR, EN et BR ; au-delà de 20 % de citations d'une œuvre, on bascule sur l'angle préparé du **Rachat** (§1.1).

### 8.15 Notre papier n'est pas du papercraft généré (fiche de durcissement)

Le « diorama de papier découpé » est l'un des styles que les générateurs d'images produisent le plus en 2026. On aura donc des accusations de « slop », même fausses (signal n°18). La réponse est dans le style lui-même et dans la preuve :

| Ce que le papercraft généré fait | Ce que fait Lendemort, et que le linter vérifie |
|---|---|
| Profondeur douce, flou de champ, lumière dorée diffuse | Isométrie stricte sans perspective, une seule lumière en haut à gauche, ombres dures, aucun flou de profondeur |
| Palette libre, dégradés, reflets | 16 jetons + 3 carnations, aplats seulement, aucun dégradé |
| Textures de papier photographiques, froissé 3D | Un seul shader de grain procédural, aucun froissé, tranche de carton à 1,5 px |
| Personnages figés, visages lisses | **Rig visible** (goupilles aux articulations), animation **à-coups** de marionnette à 12 i/s, visages en découpe à crans |
| Détails illisibles en petit | Silhouette lisible à 48 px, IoU ≤ 0,70 entre classes |
| Aucune trace de fabrication | **Timelapse depuis git** de chaque asset, registre de provenance, fichier DSL lisible |

**Règle de communication** : la **première image publique** du jeu est un **timelapse** (une marionnette qui naît commit par commit, puis bouge à l'écran), pas une image fixe. Chaque capture publiée a son lien vers le fichier source.

---

## 9. Pipeline d'assets : un dev solo, des agents, zéro image générée

### 9.1 Principe

Le pipeline suit la conclusion de l'étude : **source vectorielle, runtime raster**, et chaque étape produit un **artefact texte vérifiable** ([art-par-le-code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md), « Atelier Vectoriel Agentique »). La voie code **retire** les étapes de génération d'images de ce pipeline (pas de Recraft, pas de vectorisation de rendus IA). Les agents n'y **dessinent** pas d'illustration d'un seul jet, ce que l'étude déconseille (irrégulier, coûteux en tokens) : ils **assemblent et paramètrent** des primitives dans un DSL, comme on assemblait des symboles dans Flash.

### 9.2 Outils (tous gratuits ; licences à revérifier au moment de l'intégration)

| Rôle | Outil | Remarque |
|---|---|---|
| Langage des assets | **DSL TypeScript maison** `@lendemort/papier` | Primitives (découpe, ajour, frise, symétrie, pli, pièce, marionnette), jetons de style, graines |
| Moteur de rendu en jeu | **PixiJS v8** (MIT) | Atlas, un shader de grain et de lumière de scène |
| Rastérisation SVG au build | **resvg** (Rust, binding Node) | Rendu SVG → PNG déterministe, identique sur toutes les machines |
| Encodage et atlas | **sharp** (Apache-2.0) + empaqueteur *maxrects* | WebP/AVIF, atlas 1× et 2× |
| Couleur et daltonisme | **culori** (MIT) + matrices de Machado | Le module `palette` du linter |
| Planches de contrôle et captures en jeu | **Playwright** (Apache-2.0) | Rendu de scènes réelles, captures de référence |
| Régression visuelle | **pixelmatch** (ISC) | Images de référence (« golden ») |
| Timelapses | git + **ffmpeg** (outil local) | Une image par commit d'asset |
| Critique visuelle | Agent Claude **en lecture d'image** | Il **commente** les rendus (proportions, lisibilité), il ne produit aucune image |
| Audio | **Web Audio API** + format de partition maison | §10 |

### 9.3 Le linter d'art (`npm run lint:art`)

| Contrôle | Seuil | Bloquant |
|---|---|---|
| Palette | Chaque `fill` et chaque `stroke` est l'un des 16 jetons exacts, ou l'une des 3 carnations sur une pièce taggée `peau`. Les rôles sont respectés (l'Or n'apparaît que sur les assets taggés `ombre` ou `piquet`) | Oui |
| Épaisseurs | Trait ≥ 1,5 px, ajour ≥ 3 px, bande entre ajours ≥ 2 px, à l'échelle 1× | Oui |
| Bords | Acteurs : aucun déplacement de bord (découpe nette). Décor : déchirure présente | Oui |
| Silhouette | Rendu en noir plein à 48 et 64 px. IoU entre deux classes ≤ 0,70 après alignement ; IoU entre deux monstres d'une même zone ≤ 0,75 | Oui |
| Contraste acteur/sol | ΔL* ≥ 35 (révision, durcissement §8.1) entre la teinte dominante de l'acteur et le sol de sa zone, sous les 4 gels | Oui |
| Connotations | Gabarits interdits (capuche pointue, silhouette pendue, contour couché, couvre-chefs ethniques, symboles religieux) comparés par IoU sous toutes rotations ; gabarit adulte | Oui |
| Daltonisme | Couples sémantiques : ΔE ≥ 20 sous deutéranopie, protanopie et tritanopie | Oui |
| Sémantique | Les socles et télégraphes portent **à la fois** la couleur et la forme prévues (§8.9) | Oui |
| Complexité | ≤ 400 nœuds de chemin par pièce de personnage, ≤ 1 500 par tuile de décor | Avertissement |
| Texte | Aucun élément `<text>` ni texte vectorisé dans un asset | Oui |
| Symboles interdits | Corrélation avec les gabarits interdits sous toutes les rotations et symétries < seuil | Oui |
| Liste noire de forme | Proportions de tête > 0,30 de la hauteur pour un personnage joueur | Oui |
| Poids | Atlas de zone ≤ budget (§9.8) | Oui |

Le linter tourne en CI à chaque commit. Un asset qui échoue **n'atteint jamais** la revue humaine.

### 9.4 Les étapes, de la fiche à l'atlas

1. **Fiche d'asset** (JSON) : écrite par l'auteur ou par un agent depuis un brief de l'auteur. Elle contient le rôle, le morphotype, la zone, le couple de couleurs, les 3 effets (pour un monstre), la silhouette en une phrase et le gag muet. Exemple : `{ "id": "rat-poney", "morpho": "quadrupede", "zone": "faubourgs", "silhouette": "poney à museau de rat, selle usée, pancarte INTERDIT", "effets": ["charge","ronge-couvert"] }`.
2. **Composition dans le DSL** (agent) : assemblage de primitives du **kit** (§9.5), choix des graines, pose des pièces sur le rig de son morphotype.
3. **Rendu SVG**, puis **linter** (automatique).
4. **Planche de contrôle** (automatique) : l'asset en couleur sous 4 gels, en noir à 48 et 64 px, à côté des assets de sa zone et des 4 classes, et **dans une scène de combat réelle**.
5. **Critique par un agent vision** (automatique) : une liste de remarques (« la selle disparaît à 48 px », « trop proche de l'Ours Empaillé »). L'agent compositeur corrige, avec au plus 3 itérations.
6. **Revue humaine par lots** : l'auteur voit 20 à 40 planches dans une interface de tri (Valider / Corriger avec une note / Rejeter). C'est la seule étape humaine, et elle est obligatoire.
7. **Build** : rastérisation 1× et 2×, atlas, et export du rig et des animations en JSON.
8. **Registre de provenance** (automatique) : une ligne par asset (§9.6).
9. **Image de référence** : la capture en jeu est figée comme référence et toute régression visuelle échoue en CI.

### 9.5 Comment on garantit la cohérence

- **Jetons de style** (`style/tokens.json`) : palette et rôles, épaisseurs, décalages d'ombre, proportions, angle iso, paramètres du grain. **Aucun asset ne contient une valeur en dur.**
- **Kit de primitives** (~120 au MVP) : yeux (8 formes), bouches (6), mains-mitaines (5 poses), chapeaux (12 gabarits), plis (6), bordures déchirées (4 bruits), ajours (20 motifs), frises de lambrequin (10), fenêtres (8), toits (8), meubles (20)… Un nouvel asset se compose **à partir du kit**. Une nouvelle primitive est elle-même un asset, avec sa planche et sa revue.
- **Planche maîtresse** par zone : 1 image de référence validée par l'auteur (la planche du spike S2 pour Port-Glas). Les nouveaux assets de la zone sont comparés à elle.
- **Skill Claude « Atelier Papier »** sur le modèle du skill `algorithmic-art` (manifeste esthétique → paramètres → variations seedées : [art-par-le-code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md)). Il contient la bible (§8), les jetons, le kit, la liste noire et 10 exemples commentés de bons et de mauvais assets.
- **Graines déterministes** : même graine, même asset, sur toutes les machines. C'est indispensable pour les Clips rendus partout à l'identique.

### 9.6 Provenance, preuves et divulgation

- **Registre de provenance** (`provenance/registre.jsonl`), une ligne par asset : identifiant, chemin de la fiche, commit, session d'agent (identifiant), version du modèle, résumé de l'instruction donnée à l'agent, nombre d'itérations, résultat du linter, **relecteur humain et date de validation**.
- **Timelapses** générés depuis l'historique git : par asset (« naissance d'un rat-poney en 9 commits ») et par zone. C'est la matière brute des devlogs, et la réponse aux soupçons d'« image IA ».
- **Page « Comment ce jeu est fait »**, générée depuis le dépôt : nombre d'assets, d'itérations, d'heures de revue humaine, liste des outils, et la divulgation exacte.

**Le point que l'utilisateur ne voit pas : le mot exact de la divulgation.** Les visuels de Lendemort ne viennent d'aucun modèle de génération d'images, mais ils sont **dessinés par du code que des agents IA ont écrit**. Un critique pourra dire « c'est l'IA qui a fait l'art », et la dissimulation coûte plus cher que l'usage (Big Walk : plus de 400 avis négatifs pour moins de 0,1 % de code IA non divulgué : [perception de l'IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)). Formulation recommandée, partout identique :

> « Aucune image du jeu ni de sa promotion ne sort d'un générateur d'images. Chaque visuel est un programme : du code écrit avec des agents IA, relu et validé pièce par pièce par l'auteur. Pendant la conception, nous avons exploré l'ambiance avec 12 images générées par IA ; aucune n'est dans le jeu, aucune n'a servi de modèle à décalquer, et nous les montrons sur cette page. Les preuves (historique, timelapses, registre) sont publiques. Aucune voix n'est générée. Le texte original est écrit par l'auteur. La musique : voir la section Audio. »

**Sur Steam**, on **coche la divulgation IA** pour le contenu pré-généré et on y écrit la même phrase. Prétendre « aucune IA » serait faux ; dire précisément ce qu'elle fait et ne fait pas est la position la plus solide face à la cible (signal #17 : « déclarer, ne jamais cacher »).

**Une seule version des faits sur les images d'exploration (révision, critique bloquante).** La bible recommandait de ne rien générer ; l'étape de concept art de la proposition a pourtant produit **12 images** (10 livrées, 2 refus) avec un modèle d'image via fal, à titre de cibles d'ambiance (04). Plutôt que de les détruire en silence, ce qui serait du blanchiment si cela se savait, le dossier retient l'option **divulguer et cloisonner** :
- les 12 images et leurs prompts sont **conservés en archive interne datée** (ce dossier de proposition), **jamais copiés dans le dépôt du jeu**, jamais vectorisés, décalqués ni utilisés comme source ;
- elles ne sont **plus des cibles de production** : le spike S2 et la revue d'art se jugent **uniquement sur des rendus du code**, comparés à des captures de jeux du genre et à la planche maîtresse validée en code (§9.9) ; la « planche comparative à côté de l'image IA » proposée au 04 §5.3 est abandonnée ;
- elles sont **publiées volontairement** sur la page « Comment ce jeu est fait » **avant** toute communication sur la DA, avec la phrase ci-dessus, pour qu'aucun tiers ne les « découvre » ;
- le coût de ces générations est inscrit au budget (03 §8.1) : fal **a été utilisé** une fois, pour la conception.

### 9.7 Inventaire du MVP, volume par mois et coûts

**Inventaire MVP** (Port-Glas, Halles, Faubourgs, Salines, Pension des Tilleuls, Barque, Clip)

| Famille | Contenu | Nombre d'assets |
|---|---|---:|
| Classes | 4 marionnettes × 17 pièces × 2 orientations × 2 corpulences | ~270 pièces |
| Équipement visible (révision : une pièce ne change que la coiffe, le dos et les couleurs, 01 §8.3) | ~60 coiffes et dos (niveaux 1-35) × 2 orientations, communs aux classes, recalés par le rig | ~120 |
| **Animations** (oubliées dans la première version) | 4 classes × ~16 animations (attente, pose de classe, marche, 3 lancers, coup reçu, mise à terre, Spectre, relevé, victoire, 6 émotes partagées) ; ~13 morphotypes de monstres × ~6 animations | ~140 animations (données de rig, pas des images) |
| Monstres et boss | ~13 morphotypes × ~12 pièces × 2 orientations | ~310 |
| PNJ | Kit de PNJ (têtes, chapeaux, corps, accessoires) pour ~30 PNJ assemblés | ~90 |
| Tuiles | 5 environnements × ~30 types (variantes par graine) | ~150 |
| Props et décor | 5 environnements × ~40 | ~200 |
| Toiles de fond et fermes | 5 environnements × 3 couches + Lucarne | ~20 |
| Générateurs de dentelle | Familles de motifs paramétriques | ~15 |
| Icônes | 64 sorts, ~250 objets, 30 états, 60 ressources, 80 icônes d'UI, 24 pings | ~510 |
| Composants d'UI | Fiches, onglets, tampons, jauges, boutons, enveloppes | ~90 |
| VFX | ~40 recettes de sorts + 20 génériques | ~60 |
| Carte (Maquette) | Volets, rubans, marqueurs | ~30 |
| Vitrine (Steam, site, Clip) | Capsules, key art, fonds | ~15 |
| **Total** | | **~1 880 assets** + ~140 animations + variantes procédurales (MVP d'alpha à 4 classes et 1 zone : environ 60 % de ce volume) |

**Débit** (révision : les chiffres de la première version, « une session = une marionnette complète », « 1 minute par planche », « 300 à 450 assets validés par mois », **n'étaient pas sourcés**). Ils deviennent des **hypothèses à mesurer** pendant le spike S2 en moteur : nombre de sessions d'agent par asset et par animation, minutes de revue humaine par planche, taux de rejet. Le calendrier du 03 est recalculé sur ces mesures à la porte G0. Hypothèse de départ **[HYPOTHÈSE]** : 300 à 400 sessions d'art pour le MVP d'alpha, autant pour le contenu de l'accès anticipé.

**Temps humain** (le vrai goulot : [capacité de production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)) : on budgète **4 h par semaine** de revue d'art et d'audio dans le tableau du temps humain (03 §3.6), à confirmer par la mesure S2. Si la mesure dépasse ce budget, on réduit le volume (moins de props uniques, plus de générateurs paramétriques) plutôt que la qualité.

**Flux cosmétique** : la règle « au moins 50 % des cosmétiques gagnables » impose de produire au moins deux cosmétiques gagnables pour un vendu. Budget : ~40 pièces par trimestre après l'accès anticipé, comptées dans le débit art de chaque mise à jour.

**Coûts**

| Poste | Coût |
|---|---:|
| Achat d'assets | **0 €** |
| Génération d'images | **0 €** (aucune en production) |
| Outils | 0 € (open source) |
| Sessions d'agent | Incluses dans l'abonnement Claude (part du plafond hebdomadaire) |
| CI pour le linter et les rendus | Runner auto-hébergé sur la machine de calcul (03 §1.8), sans facturation à la minute |
| Images d'exploration de la conception (§9.6, 04) | 12 générations via fal, **déjà faites et divulguées** ; aucune autre prévue |

**Après le MVP** : une région demande environ 250 à 350 nouveaux assets (tuiles, props, 4 à 6 monstres, 1 boss, équipement) et leurs animations, plus ~12 000 mots de texte. La cadence d'une région tous les 6 à 9 mois (01 §8.1) est calculée sur ce volume et sur le temps humain mesuré, pas sur le seul débit art.

### 9.8 Budget de poids et de performance

Objectif de P1 : **client de moins de 15 Mo, jouable en moins de 5 s, 60 i/s sur un portable à GPU intégré.**

| Poste | Budget |
|---|---:|
| Code (moteur, règles, UI), compressé | ~3 Mo |
| Atlas 1× : Port-Glas + 2 zones + 4 classes + monstres | ~4 Mo |
| Atlas 2× (chargés à la demande selon l'écran) | ~5 Mo (hors démarrage) |
| Polices en sous-ensembles FR/ES/PT | ~0,5 Mo |
| Audio (partitions + synthés + petit lot d'échantillons facultatif) | ~0,5 Mo |
| Données de jeu | ~1 Mo |
| **Lecteur de Clip jouable** | **< 1,5 Mo** : arène, 4 classes, 1 monstre, atlas 1× (objectif de la [production](03-production-business.md)) |
| **Premier chargement du client** | **< 4 Mo**, le reste en streaming |
| **Client complet du MVP** | **~14 Mo** |

**Règles de rendu** : au plus 4 textures d'atlas par scène, un seul shader de post-traitement (grain + lumière de scène + gel), aucun filtre temps réel coûteux par sprite. Révision : une ombre précalculée sur une pièce articulée tournerait avec la pièce et casserait la règle « une seule lumière en haut à gauche » ; l'ombre portée des acteurs est donc **calculée par pièce à l'exécution**, comme un simple décalage dans l'espace écran (même texture, teinte multipliée, aucune passe de flou), et son coût est mesuré à 100 marionnettes animées sur GPU intégré (spike S6). Le décor garde des ombres précalculées.

### 9.9 Le spike S2 « Art et son en moteur » (révision : il remplace le test sur image fixe)

La première version jugeait la DA sur une **image fixe**. Or l'animation est ce qui révèle le « slop », et les seules preuves en code étaient trois SVG statiques, nettement en dessous des images d'exploration. Le S2 est donc refait **en moteur**, et **uniquement sur des rendus du code**.

**Livrables** (tout sort du vrai pipeline : DSL → SVG → linter → atlas → PixiJS) :
1. **Deux marionnettes animées à 60 i/s dans PixiJS** : une classe (la Porteuse) et un monstre (le Rat-poney), avec attente, marche, 2 lancers, coup reçu et mise à terre, en deux orientations.
2. **La scène de combat des Salines** rendue par le moteur, avec l'interface, les télégraphes, une Ombre, un Spectre debout, la lumière de scène et le shader de papier.
3. **Port-Glas au crépuscule** (la future image de la page Steam), avec 4 humains en couleur et 1 Ombre projetée, en vidéo de 15 s.
4. **Line-up des 4 classes** en couleur, puis en noir à 64 et 48 px, dans un ordre mélangé pour le test de reconnaissance (Pleureuse dans sa nouvelle silhouette).
5. **Spike audio** : 2 thèmes (une maquette du compositeur pressenti et une version en synthèse code) et 10 effets sonores, joués sur la même scène.
6. **Variante « contrôle »** culturelle : la même scène de Port-Glas avec les guirlandes ajourées et l'orange de c1, montrée au panel LatAm à côté de la version retenue.

**Protocole** :
- **au moins 50 répondants** de **28 à 41 ans issus du genre**, recrutés hors de la communauté acquise, plus des panels ES/LatAm, BR et US de 15 personnes chacun pour la lecture culturelle (Pleureuse, Ombres, carnations) ;
- test **à l'aveugle** à côté de 2 ou 3 jeux du genre sans nom, en **vidéo** : « Lequel paraît le plus premium ? », « Ce jeu vous paraît-il enfantin ou "jeu mobile" ? », « À quoi vous fait penser ce style ? » ;
- reconnaissance des classes à partir de leur nom et d'une phrase ; question ouverte sur les ressemblances culturelles ;
- **mesure de production** : sessions d'agent et minutes de revue humaine par asset et par animation, pour recalculer l'inventaire (§9.7) et le calendrier (03 §3.6).

**Critères** : au moins 70 % « premium » ; **au plus 25 % « enfantin ou mobile »** ; au moins 90 % de reconnaissance des classes en silhouette ; **aucune** lecture d'appropriation ou de connotation (capuche, pendaison, couleur de peau) ; musique : la maquette retenue préférée à l'aveugle face à un thème de référence du genre par au moins 40 %. **Zone grise** (de 60 à 70 % « premium ») : on corrige et on **refait le test**, on ne pivote pas sur un bruit. Si l'image échoue deux fois, on décide **avant la landing** : style « graphique » assumé et plus nocturne (les aplats francs des cibles 08 et 10 du 04, refaits en code), ou bascule sur le pipeline hybride de P2 **sans toucher au design**, avec une nouvelle divulgation.

### 9.10 Ce que la vitrine exige aussi (à ne pas oublier)

- **Capsules Steam**, toutes produites par le même pipeline. Formats à revérifier dans Steamworks au moment du dépôt (ordre de grandeur actuel : en-tête 920×430, petite capsule 462×174, capsule principale 1232×706, capsule verticale 748×896, bibliothèque 600×900, héros de bibliothèque 3840×1240, logo transparent). L'avantage de la voie code : un format de plus, c'est un rendu de plus, pas un dessin de plus.
- **Captures et bande-annonce** : uniquement du jeu réel (règle Steam pour les captures). C'est automatique ici.
- **Favicon, icône d'application Electron, vignette Discord, images Open Graph des Clips** (1200×630, générées par Clip).
- **Kit presse** : logo en SVG, fonds, 10 captures et la page « Comment ce jeu est fait ».

---

## 10. Audio : des thèmes humains, une couche adaptative écrite sur carton perforé

### 10.1 Direction musicale

La musique et l'univers font la **mémoire** et la **portée** du genre. C'est le commentaire le plus liké du corpus tactique (7 600), et des musiques de zone sont encore citées dix ans après (signal #24 de la [voix des joueurs](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)). La musique de combat est un **pilier**.

**Révision (critique bloquante).** La première version faisait écrire toute la musique, note à note, par des agents, tout en affirmant publiquement que l'IA « ne compose jamais ». C'était faux, et sur le pilier de mémoire du genre (signal n°24), c'est le pire endroit pour mentir. Deux corrections : (1) les **thèmes qui restent en mémoire** (thème principal, 2 thèmes de combat, thèmes de boss, thème de Madame) sont **commandés dès l'alpha à un compositeur humain crédité**, rémunéré en partage de revenus (un écart au cadrage « aucune ressource hors abonnement », soumis à l'arbitrage de l'utilisateur, 03 §8.4) et livrés en **stems enregistrés ou rendus en haute qualité** ; (2) la **couche adaptative** (variations, transitions, ponctuations d'Accord, ambiances) et les effets sonores restent écrits en code par des agents sous la direction de l'auteur, et c'est **dit tel quel**. Si aucun compositeur n'est engagé à la porte G1, toute la musique reste en code et la divulgation devient : « Musique composée par du code écrit avec des agents IA, sous la direction de l'auteur ». Un test d'écoute à l'aveugle a lieu dans les spikes S1 et S3.

**L'idée** : à Port-Glas, la musique vient d'un **orgue de Barbarie**, un instrument qui joue des **cartons perforés**, c'est-à-dire de la musique écrite sur papier. Toute la bande-son de Lendemort est **écrite comme des cartons** : des partitions en données (format tracker), lues par des instruments **synthétisés en direct dans le navigateur**. La fiction (une ville de papier), la contrainte (zéro asset acheté, client léger) et la technique (des données que des agents écrivent) se rejoignent.

**Palette instrumentale** (européenne, artisanale, légèrement désaccordée) : orgue de Barbarie, harmonium, accordéon (avec parcimonie, cliché oblige), clarinette basse, basson, contrebasse pizzicato, violon, clavecin, glockenspiel, **cloches** (les Glas), timbales et percussions de papier (froissements, claquements de carton, tampons).

**Ce qu'on évite** : les nappes épiques génériques, la musique « orchestrale de bande-annonce », les instruments et rythmes identifiables de la fête des morts ou de musiques traditionnelles latino-américaines, et tout ce qui imite la bande-son d'un autre jeu.

### 10.2 Leitmotifs

| Motif | Instrument | Forme | Usage |
|---|---|---|---|
| **Madame** | Cloche grave + violoncelle synthétique | 4 notes descendantes, **jamais résolues** avant la Grande Négociation | Communiqués, Piquet, fin du premier Glas |
| **L'Agence** | Harmonium + clics de machine à écrire en rythme | Marche à 2 temps, bureaucratique et guillerette | Port-Glas, menus, missions |
| **La Ligue** | Clavecin FM | Menuet à 3 temps, ornements maniérés | Ville-Rente, Salines, Huissiers, *Le Perpétuel* |
| **Les Ombres** | Harmonica de verre (synthèse) + souffle inversé | 3 notes en écho, la 3e en retard | Coulisses, recrutement, rapport d'absence |
| **Les Glas** | 7 cloches à synthèse modale, chacune sur sa note | Chaque Glas trouvé ajoute sa note au motif du **thème principal**, qui se complète à mesure que le serveur avance | Thème principal, Mur des Épitaphes |
| **Marcel** et **Mlle Pénultième** | Basson / clarinette | Motif sautillant et hésitant / motif précis et pressé | Onboarding |

**Les PNJ « parlent » en musique** : un personnage nommé a un **motif de 2 à 4 notes** sur son instrument quand sa bulle s'ouvre. C'est la seule « voix » du jeu (§10.5).

### 10.3 Musique de combat adaptative

- **4 couches** synchronisées (stems) par thème de combat : **socle** (contrebasse et percussions de papier), **harmonie** (orgue ou accordéon), **mélodie** (l'instrument de la zone) et **tension** (cloche grave, ostinato).
- **Règles** : la tension monte quand un télégraphe ennemi menace plus de 50 % de la Vie d'un allié, en phase 3 de boss ou quand un allié est Spectre. La musique se relâche après un Accord.
- **Accord** : une **ponctuation** (2 à 3 notes dans la tonalité courante) calée sur le temps suivant, avec au plus 250 ms d'attente. Le visuel, lui, est immédiat.
- **Pas de tic-tac pour le minuteur** de la phase de cordée (le stress est mesuré dans le spike S1 et doit rester sous 2,5 sur 5). Pendant les 5 dernières secondes, une simple note pédale monte, et elle est désactivable.
- **Victoire** : une fanfare de 3 s au plus. On ne fait **jamais attendre** le joueur pour une musique.
- **Boss** : un thème propre par boss nommé, construit sur le motif de sa région.

### 10.4 Effets sonores (SFX)

Tous sont synthétisés par code (recettes paramétriques et déterministes), ce qui permet des **variations infinies sans répétition** : chaque son reçoit des micro-variations de hauteur, de durée et de filtre à partir d'une graine.

| Famille | Recette | Exemples | Nombre au MVP |
|---|---|---|---:|
| Papier | Bruit filtré, craquements granulaires | Froissement (mise hors de combat), déchirure (dégât), pli (Plieur), page (UI) | ~40 |
| Ciseaux et découpe | Transitoires métalliques courts + bruit | Spectre (ciseaux sur pointillé), apparition d'un acteur | ~10 |
| Tampons et bureau | Choc grave + claquement | Accord, DÉMENTI, validation, cachet de cire | ~15 |
| Cloches | Synthèse modale (partiels de cloche) | Glas, Clocher sans fond, Battant Fou | ~15 |
| Bois, métal, eau | Karplus-Strong, modal, bruit filtré | Cercueil planté, bocaux, Barque, flaques | ~40 |
| Créatures | Synthèse formantique **non vocale** (pas de voix humaine imitée) | Cacardement d'oie, couinement de rat-poney, bourdon de frelon | ~40 |
| UI | Clics de papier, onglets, enveloppes | Ouverture de fiche, ping, recrutement d'Ombre | ~25 |
| Ambiances | Couches génératives non répétitives | Quai, Halles, vent de lande, verger, eau des archives | ~10 |
| **Total** | | | **~195** |

**Option à coût nul, non obligatoire** : une **séance de bruitage maison** de 2 h (papier, carton, ciseaux, tampon, enregistrés au téléphone par l'auteur) donnerait ~300 prises réelles et une signature sonore authentique. Elle est compatible avec « aucun achat d'assets » et « aucune génération ». Elle serait **divulguée** comme bruitage de l'auteur.

### 10.5 Voix

- **Aucune voix générée**, ni par IA ni par synthèse vocale : c'est une ligne rouge de la cible (signal #24 et doctrine IA de l'[acquisition](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)).
- **Pas de voix humaine non plus au MVP** (aucun budget de comédiens). Les PNJ ont leur **motif musical** et les créatures des cris **non vocaux**.
- **Après revenus** : éventuellement, une comédienne humaine créditée pour **les seules lignes de Madame** à la Grande Négociation. C'est une rareté qui devient un événement.

### 10.6 Pipeline audio

0. **Thèmes humains** (`audio/stems/`) : le compositeur livre les thèmes en stems (4 couches par thème de combat), crédités dans le jeu et au registre de provenance. La couche adaptative les découpe et les enchaîne sur les barres de mesure.
1. **Partition adaptative** (`audio/cartons/*.json`) : variations, transitions, ponctuations, ambiances, écrites par un agent **sous la direction de l'auteur**, qui choisit, refuse et demande des variations. **Divulguées comme telles**, mot pour mot : « couche adaptative composée par du code écrit avec des agents IA ».
2. **Instruments** (`audio/instruments/*.ts`) : un synthé par instrument (modal pour les cloches, Karplus-Strong pour les cordes pincées, FM pour le clavecin et l'orgue, anches désaccordées pour l'accordéon et l'harmonium, bruit filtré pour les percussions de papier). Optionnellement, quelques échantillons **CC0** pour enrichir les timbres, avec la licence vérifiée et consignée au registre.
3. **Lecture en direct** dans le client (Web Audio API) : les partitions pèsent quelques Ko, et la musique complète du MVP tient en quelques centaines de Ko. La musique de combat bascule entre couches sur les barres de mesure.
4. **Rendu hors ligne** (OfflineAudioContext) pour les Clips, les bandes-annonces et la bande originale publiable. Normalisation au niveau de loudness cible (environ −16 LUFS pour la musique exportée), contrôle de crête.
5. **Linter audio** : durée des boucles, absence de clics aux raccords, niveau relatif des couches, densité spectrale (pas de bruit agressif au-delà de 8 kHz dans les ambiances), et contrôle de la **variété** (pas deux occurrences identiques d'un même SFX en moins de 3 s).
6. **Écoute humaine** : l'auteur valide chaque morceau dans une page de lecture comparée (A/B entre versions), comme pour la revue d'art.
7. **Registre de provenance** : même format que pour les visuels.

**Volume du MVP** (dont ~4 thèmes humains) : ~10 morceaux (Port-Glas, Halles, Faubourgs, Salines, Barque, Coulisses, Lucarne et menus, thème principal, Faire-part, Doyenne), 2 thèmes de combat à 4 couches, 6 ponctuations, ~195 SFX, soit environ **25 min de musique**. Débit : environ 2 à 4 morceaux par mois en parallèle du reste.

**Le contrat du compositeur** (révision : il n'attend plus les premiers revenus) : commande signée **dès l'alpha**, partage de revenus (de l'ordre de 3 % du net, à négocier), crédit visible, **licence streamer** incluse et interdiction d'enregistrer la musique dans un système de détection de droits. Repli si personne n'accepte ces conditions : musique entièrement en code, divulguée comme telle, ou pistes sous licence libre (CC0, CC-BY) d'une liste blanche, créditées.

### 10.7 Licences et streamers

- **Ni Suno ni Udio** : procès en cours, risques de discontinuité ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), R7).
- **Licence streamer publiée** dès la fake door : toute la musique et tous les sons peuvent être diffusés et monétisés en vidéo et en stream, sans demande.
- **Aucun enregistrement dans un système de détection de droits** : le jeu ne doit jamais faire réclamer la vidéo d'un créateur, c'est son principal canal d'acquisition.
- **À savoir** : la protection par le droit d'auteur de la couche composée par agents est incertaine (exigence d'auteur humain) ; les thèmes du compositeur, eux, sont protégés. Ce n'est pas grave pour nous, puisqu'on veut que tout le monde la diffuse.

### 10.8 Accessibilité audio

- Curseurs séparés (musique, ambiances, SFX, interface, ponctuations d'Accord).
- Option **mono**.
- **Indicateurs visuels pour toute mécanique sonore** : les poussées sonores de la Pleureuse et les cases-cloches du Clocher ont toujours un équivalent visuel (anneaux, pointillés). Aucune information de jeu ne passe uniquement par le son.
- Sous-titres pour les sons signifiants (« [Le Glas sonne au loin] »).

---

## 11. Tout ce à quoi on ne pense pas (liste de contrôle)

| # | Point | Où c'est traité |
|---|---|---|
| 1 | Un univers où « on ne peut pas mourir » appelle des blagues sur le suicide dans le chat : filtre, modération, message de ressources d'aide en 3 langues | §2.2 |
| 2 | Les joueurs réellement décédés : protocole « Dernier Contrat » pour les Ombres | §7.5 |
| 3 | Les comptes supprimés ou bannis : l'Ombre disparaît, les Accords nommés sont anonymisés, les replays mis à jour | §7.5 |
| 4 | La règle « aucun texte de jeu généré » coûte ~45 000 mots au MVP, soit 40 à 60 h d'écriture pure, le double avec les réécritures | §2.5 |
| 5 | La traduction (EN, ES, puis PT-BR) est du texte généré si elle est faite par machine : transcréation native intégrale, divulgation « aucun texte **original** généré » | §2.5 |
| 6 | Les jeux de mots ne se traduisent pas : fiches de transcréation, test oral des noms en ES et PT-BR | §2.4 |
| 7 | La palette d'origine contenait l'orange « souci », une fleur rituelle de la fête des morts : abandonnée | §8.14 |
| 8 | Les dentelles animées au vent évoquent les guirlandes de fanions : uniquement en bordure d'architecture et monochromes | §8.4 |
| 9 | Madame ne doit pas ressembler à un squelette élégant à grand chapeau | §6, §8.14 |
| 10 | La prémisse a des ancêtres célèbres (roman portugais, fantasy anglaise, jeu d'aventure, comédie fantastique) : s'écarter de leurs signes expressifs | §8.14 |
| 11 | Les générateurs de motifs symétriques peuvent produire des symboles haineux : détecteur dans le linter, y compris pour les motifs des joueurs | §8.14, §9.3 |
| 12 | « Zéro image IA » est vrai **en jeu et en marketing**, mais l'art est du code écrit par des agents **et** 12 images d'exploration ont été générées pendant la conception : phrase de divulgation exacte, images montrées volontairement, case cochée sur Steam | §9.6 |
| 12 bis | La musique : thèmes humains crédités, couche adaptative en code, divulguée telle quelle | §10 |
| 12 ter | Capuche pointue, silhouettes pendues, Spectre couché, couvre-chefs ethniques, gabarits d'enfant : linter et prompts | §8.14 |
| 13 | Les Pronostics peuvent déclencher un descripteur PEGI « jeux de hasard » : lire la grille avant de figer | §2.2 |
| 14 | PEGI 16 ne s'obtient pas par le style papier seul : il faut l'assumer par le ton | §2.2 |
| 15 | Les noms d'Ombres sont affichés dans les rues : filtre de noms plus strict | §7.5 |
| 16 | Le flou des cartes à côté de personnages nets a été le grief n°1 d'un portage concurrent : 3 zooms fixes, chacun avec ses atlas | §8.6 |
| 17 | Tous les personnages qui « respirent à l'unisson » : phase de respiration décalée par hachage | §8.7 |
| 18 | Photosensibilité : aucun flash au-dessus de 3 Hz, option « mouvements réduits » | §8.9 |
| 19 | Les polices doivent couvrir ñ, ã, õ, ç, ¿, ¡ et avoir une licence libre vérifiée | §8.10 |
| 20 | Aucun texte dans les images, sinon la localisation casse | §8.10, §9.3 |
| 21 | La musique ne doit jamais faire réclamer la vidéo d'un créateur : licence streamer, aucun système de détection de droits | §10.7 |
| 22 | La musique composée par agents est peu protégée par le droit d'auteur : ce n'est pas un actif à défendre | §10.7 |
| 23 | Les capsules Steam (7 formats) et les images Open Graph des Clips sont aussi des assets à produire | §9.10 |
| 24 | La satire de la grève peut être lue politiquement : se moquer de tous les camps à égalité | §2.2 |
| 25 | Les carnations doivent représenter tous les joueurs : 3 jetons bruns dédiés (Noisette, Café, Ébène), plus aucune peau grise, validation BR et LatAm | §8.2 |
| 26 | Le cycle jour/nuit change la lisibilité : le contrôle de contraste du linter tourne sous les 4 gels | §8.5, §9.3 |
| 27 | Les Ombres « en trop » dans les rues donneraient une image de cimetière : 1 pour 3, projetées, compteur public | §8.8 |
| 28 | Les animations ne doivent jamais faire attendre le combat : résolution immédiate, effet à la suite | §8.11 |

---

## 12. Décisions à prendre (par l'auteur)

| # | Décision | Options | Recommandation | Quand |
|---|---|---|---|---|
| A1 | Traduction EN, ES puis PT-BR | Assistée + transcréée par natifs et divulguée / humaine intégrale | **Assistée + transcréée**, charte « aucun texte **original** généré » ; devis sur 2 000 mots en phase 0 | Avant la signature de la charte |
| A2 | Images d'exploration | **Tranché** (révision) : 12 images ont été générées pendant la conception (04). Elles sont divulguées, archivées hors du dépôt du jeu et ne servent plus de cible ; aucune autre génération n'est prévue | — | Fait |
| A3 | Bruitage maison | Oui (2 h, 0 €) / non (100 % synthèse) | **Oui** : signature sonore et récit de devlog | Avant l'alpha |
| A4 | Pronostics de la Lucarne | Garder / renommer en « prédictions » sans mise | Lire la grille PEGI, puis trancher | Avant la classification |
| A5 | Noms de travail (Lendemort, Port-Glas, Madame, classes) | Valider / remplacer | Test oral **et de recherche** dans les **4 langues** (FR, EN, ES, PT-BR) **avant** la fake door ; « Lendemort » se lit « lend more » en anglais. Trois noms de rechange préparés : **Morte-Saison**, **Sept Glas** (EN *Seven Knells*), **Port-Glas** | M1 |
| A6 | Compositeur humain | Commande dès l'alpha (partage de revenus) / partitions en code seulement | **Commande dès l'alpha** des thèmes clés ; code pour la couche adaptative ; repli divulgué si personne n'accepte | Avant G1 |

---

## 13. Prompts de concept art

### 13.1 Règle d'usage (à lire avant tout)

La voie code de P1 interdit toute image générée **en jeu et dans le marketing**. Révision : la première version de cette section proposait un moodboard « facultatif », puis parlait d'images « détruites après validation », alors que le 04 les disait « archivées » et que le 03 affirmait que fal n'était « pas utilisé ». Il n'y a plus qu'une version des faits :
1. **Usage par défaut : fiches de scène pour le pipeline code.** Chaque prompt décrit la composition, les couches, les couleurs et les silhouettes qu'un agent traduit en scène dans le DSL `@lendemort/papier`.
2. **Ce qui a eu lieu** : ces prompts ont été passés **une fois** dans un modèle d'image via fal pendant la conception (12 générations, 10 images, voir le [04](04-concept-art.md)). Ces images sont **archivées dans ce dossier de proposition**, jamais copiées dans le dépôt du jeu, jamais publiées comme visuels du jeu, jamais vectorisées ni décalquées, et elles **ne servent plus de cible** de production (§9.6, §9.9). Leur existence et leur contenu sont **montrés volontairement** sur la page « Comment ce jeu est fait ».
3. **Aucune autre génération d'image n'est prévue.** Si l'auteur en voulait une, elle suivrait la même règle et serait ajoutée à la même page.

Les prompts ci-dessous sont corrigés des défauts relevés dans la revue (Pleureuse sans voile pointu, Ombres debout sur leur tige, Spectre debout, interdits religieux et culturels ajoutés au suffixe).

### 13.2 Préfixe de style commun (à placer en tête de chaque prompt)

```text
STYLE: Layered cut-paper diorama in a European paper-theatre and shadow-puppet tradition. Isometric 2:1 camera (26.565 degrees), no perspective distortion. Every shape is a flat matte paper cut-out: characters and interactive objects have crisp scissor-cut edges with a thin pale cardboard edge highlight on the lit side; scenery has hand-torn fibrous edges. No outlines, no ink lines, no gradients, no gloss, no painterly texture. Volume comes only from stacked paper layers, each casting a short, slightly soft drop shadow toward the bottom-right from a single top-left light. Subtle procedural paper-fiber grain over everything. Strict 16-colour palette, flat fills only: cream paper #F1E6CF, shadow black #15131C, night indigo #23264F, ink indigo #3E4A94, wash blue #8FA3CF, lock turquoise #2E8C8A, verdigris #6FA58C, heath olive #7C7A3A, copper #B3612F, pale copper #E6A374, seal carmine #A3243B, announcement pink #E3A1A8, plum #5E2F5B, crepe lilac #A68AC0, slate #5A5F6B, and gold #E2B04A used ONLY as the thin rim of black shadow-people. Decorative paper lace appears only as monochrome borders on architecture (lambrequin awning valances, doilies, cornice friezes). Characters are articulated paper puppets with visible pivot joints, head exactly one quarter of body height, mitten hands, distinct feet per character type. Adult dark-satirical tone, melancholic and funny, readable silhouettes first. No text, no letters, no numbers, no logos.
```

### 13.3 Suffixe négatif commun

```text
AVOID: Day of the Dead imagery, sugar skulls, painted skull faces, marigold flowers, papel picado bunting or flag garlands strung across streets, altars, elegant skeleton lady in a big hat, scythes, grim reaper skeletons; chibi big-head proportions, round fluffy mascot monsters, circular teleport portals; thick black ink outlines, scratchy gothic cartoon linework, flat characters walking in a 3D world, crumpled 3D paper look; 3D render, soft airbrush gradients, glow effects, lens flare, photorealism, realistic human proportions; gore, blood, wounds; religious symbols, crosses, stars of any religion, crescents; pointed hoods, capirote, hooded robes with pointed tips; conical Asian hats or any ethnic headwear used as a marker; figures hanging from rails or ropes; bodies lying flat like crime-scene outlines; child-like proportions; any readable text, numbers, letters, logos, watermarks, signatures.
```

### 13.4 Les 10 prompts

**1. Key art (vitrine, page Steam)** · format 16:9 et déclinaison 2:3 · équivalent code : scène `keyart-quai`
```text
[STYLE PREFIX] Key art. Dusk on the quay of Port-Glas, a river port built as tiered paper terraces in ink indigo and night indigo, rooftops trimmed with long copper lambrequin lace valances fluttering in the wind, warm pale-copper lanterns. Center stage: a four-person team in full colour mid-fight on a clearly visible isometric tile grid against a giant rat-pony (a pony-sized rat with a worn saddle and a blank prohibition sign hanging from it). Left: a tall woman carrying a coffin strapped diagonally on her back plants it into the ground as cover, wood-shaving paper confetti bursting. Right: a mourner wrapped in a wide heavy mantilla falling in a rounded dome to the knees, holding a large mourning handkerchief like a banner, releases concentric paper rings. Back: a notary with a tall narrow hat flings a paper-airplane contract that pins onto the rat with a plum wax seal. Among them, one ally is a pure black shadow-person with a thin gold rim and no inner detail, moving a split second behind the others like an echo. Background: a giant shadow-theatre screen on the plaza shows the same fight as black shadow play. An empty bell tower without its bell dominates the skyline. Scenery desaturated, characters at full saturation, a theatrical spotlight ellipse on the fight. Leave calm sky space in the upper third. [NEGATIVE SUFFIX]
```

**2. Line-up des classes** · format 21:9 · équivalent code : planche `lineup-mvp` (spike S2)
```text
[STYLE PREFIX] Character line-up on a plain cream paper backdrop with a thin slate floor line, four articulated paper-puppet adventurers standing in front three-quarter view, evenly spaced, same scale, each in their idle character pose. 1) Coffin-Bearer (woman): broad shoulders, wool cap, a long dark wooden coffin strapped diagonally across her back rising above her head, thick-soled wide boots, copper and slate clothes. 2) Mourner (man, clearly masculine build): a wide heavy mantilla in crepe lilac falling in a rounded dome to the knees, no point at all, holding a large mourning handkerchief at arm's length like a banner, heeled ankle boots visible under the hem. 3) Embalmer (woman): wide leather apron forming a trapezoid, a belt of glass preserving jars making bumps on her silhouette, hooks on a back rack, clogs, turquoise and pale copper. 4) Notary (man): very tall narrow top hat, slim body, a long contract scroll trailing three tiles behind him on the floor, quill worn at the belt like a rapier, pointed shoes, ink indigo and plum. Below each character, the same character as a solid black silhouette at small size to prove instant recognition. Each silhouette shape is radically different: diagonal rectangle, rounded dome with a banner, wide trapezoid, vertical I with a horizontal tail. [NEGATIVE SUFFIX]
```

**3. Deux héros : fiches de personnage** · format 16:9 · équivalent code : planches `heros-clotilde` et `heros-anselme`
```text
[STYLE PREFIX] Two character sheets side by side on cream paper, each with a front three-quarter view, a back three-quarter view, one action pose and an exploded puppet-parts view showing the 17 separate cut-out pieces with small pivot pins. LEFT, Clotilde Quatre-Planches, Coffin-Bearer: tall, strong, wry half-smile, wool cap in slate, patched copper jacket, coffin with a custom lace-pattern lid strapped diagonally across her back; action pose: slamming the coffin upright into the ground as cover, paper wood shavings flying. RIGHT, Master Anselme Sous-Seing, Notary: thin, elegant, ironic eyebrows, very tall narrow ink-indigo top hat, plum waistcoat, a contract scroll trailing far behind on the floor, quill sheathed like a sword; action pose: unrolling a contract that folds itself into a paper airplane while a plum wax seal stamps in mid-air. Both clearly adults in their thirties to forties, expressive through posture rather than facial detail. [NEGATIVE SUFFIX]
```

**4. Combat en jeu avec interface** · format 16:9 (capture de jeu) · équivalent code : scène `combat-salines` (planche S2 n° 2)
```text
[STYLE PREFIX] In-game screenshot of a turn-based tactical combat, isometric 2:1 diamond grid of 64x32 tiles clearly visible, set in salt marshes: a checkerboard of pale pink and turquoise salt ponds made of translucent paper layers, a few water tiles inside the grid, white cone-shaped salt heaps used as cover with three visible notches showing how much they have melted, wooden dikes with lace-cut railings, a windmill in the background. Enemies: a bailiff in a long coat and bowler hat, a thin clerk holding a briefcase like a shield, and an elite rich man in a verdigris sedan chair carried by two exhausted porters; a long striped eel arches out of a water tile. Each enemy stands on a carmine notched saw-tooth disc base with a small paper placard above its head showing an icon and an arrow toward its next target. Player team: a coffin-bearer, a mourner and a notary in full colour on solid turquoise disc bases; one ally is a black shadow-person with a thin gold rim on a dotted gold disc base; one fallen ally is a white paper cut-out standing upright with a dotted cut line and a tiny scissors mark, floating slightly above the ground (never lying down). Tiles threatened next turn are carmine with 45-degree hatching; an ally zone is speckled with turquoise paper drops. Scenery desaturated and dimmed like a stage under work light, actors fully saturated. Bottom of the screen: an interface made of stationery index cards, folder tabs, round rubber-stamp buttons and a row of eight square spell slots with paper icons, a turn timer drawn as a paper strip; all text replaced by neutral placeholder bars. [NEGATIVE SUFFIX]
```

**5. Carte du monde : la Maquette du Registre** · format 16:9 · équivalent code : scène `carte-maquette`
```text
[STYLE PREFIX] A large fold-out paper world map lying on an administrative desk, seen from a three-quarter top view, lit by a desk lamp from top-left. The map is a pop-up diorama of one river valley: a long river of translucent night-indigo tracing paper springs at the foot of a very tall dark bell tower that plunges into the ground at the top of the map, then flows down past terraced orchards with round paper trees, a walled quarter of tall ogive-windowed mansions and topiary gardens in verdigris and plum, a hill covered by an endless hospital with rows of tiny beds, a tiered indigo port town with copper lace, overflowing suburbs of stacked shacks, furniture and vegetable plots, and ends in pink and turquoise salt marshes by the sea. Several panels are still folded shut, showing only the blank back of the paper and a large round carmine rubber-stamp shape. Small copper bells sit on two regions. Concentric paper circles pulse on spots where fights are happening. Paper clips, a pen and a rubber stamp lie on the desk around the map. [NEGATIVE SUFFIX]
```

**6. Région A : les Faubourgs (porte gratuite)** · format 16:9 · équivalent code : planche maîtresse `zone-faubourgs`
```text
[STYLE PREFIX] Environment concept, isometric view of overflowing suburbs and allotment gardens where nothing has been thrown away for three hundred years: shacks built on top of other shacks, cliffs made of stacked wardrobes, chairs and beds, two-hundred-year-old cabbages the size of armchairs, attic windows spilling old furniture, crooked chimneys, plain white sheets drying on lines, lace doilies pinned on every windowsill, a mass of ivy that has swallowed a wheelbarrow. Palette dominated by slate and heath olive with cream paper. A narrow street forms a clear isometric tile grid where some tiles hold pushable furniture. Two rat-ponies sniff around a toppled armchair; a three-hundred-year-old goose with tiny spectacles glares from a balcony. Grey late-afternoon stage light, long soft layer shadows, torn fibrous edges on every scenery piece, crisp cut edges on the creatures. Funny, melancholic, cluttered yet perfectly readable. [NEGATIVE SUFFIX]
```

**7. Région B : les Vergers de l'automne refusé** · format 16:9 · équivalent code : planche maîtresse `zone-vergers`
```text
[STYLE PREFIX] Environment concept, isometric view of terraced orchards that have refused autumn for three centuries: round paper-cut trees still fully green in a copper autumn landscape, heavy overripe fruits hanging without ever falling, a few fallen fruits leaving sticky puddles on the tile grid, wooden ladders, a huge screw wine press in the background owned by an aristocratic league, a drunken hornet flying crooked. Palette: pale copper and night indigo with cream paper, plum accents on the fruit. Late-afternoon theatre gel, very long indigo layer shadows, torn fibrous edges on scenery, crisp cut edges on the creatures. One tree has visibly re-glued a dead leaf back onto its branch. Warm, decadent, slightly drunk atmosphere, perfectly readable. [NEGATIVE SUFFIX]
```

**8. Planche du bestiaire** · format 3:2 · équivalent code : planche `bestiaire-mvp`
```text
[STYLE PREFIX] A naturalist specimen board: eight creature cut-outs pinned with brass pins on cream paper in a 4x2 grid, each with an empty paper label below and a small solid black silhouette of itself in the corner. 1) Rat-pony: pony-sized rat with a worn saddle and a blank prohibition sign. 2) Three-hundred-year-old goose with tiny spectacles and a very long S-shaped neck. 3) A skinny scruffy cat with a neck tag showing nine crossed-out tally marks. 4) A mass of immortal ivy with heart-shaped cut leaves that has swallowed a wheelbarrow, one wheel still sticking out. 5) A plump pigeon wearing a minuscule bowler hat and a tiny satchel. 6) A long striped eel arching out of water, an old fishing hook worn like a medal. 7) A stocky salt-worker with a huge salt rake and a crust of salt on his shoulders. 8) A rich man in a gilded sedan chair (rendered in verdigris) carried by two exhausted porters. Every creature has a radically different silhouette, a funny wordless detail and crisp scissor-cut edges. [NEGATIVE SUFFIX]
```

**9. Ville-hub sociale : la place de Port-Glas** · format 16:9 · équivalent code : scène `hub-port-glas` (planche S2 n° 1)
```text
[STYLE PREFIX] Isometric view of the central plaza of Port-Glas at early evening, a lively social hub. Around a campfire on the quay, players in full colour gather in groups of two to four, some waving, some pointing at a notice board. The temp agency building has a stern facade with folder-tab shaped windows and a huge round rubber-stamp shape across it. A tall wall of names cut out in relief stands on one side; a mechanical barrel organ with a punched cardboard book sits on the quay; a flat-bottomed ferry boat with a lambrequin awning arrives full of passengers. On the cream paper walls, a few long black shadow-people are projected like shadow-theatre silhouettes walking beside the crowd, clearly fewer than the coloured players (about one shadow for every three people). Ink indigo and copper dominate, warm pale-copper lanterns, lace valances fluttering. Busy but readable, the colourful humans always dominate the image. [NEGATIVE SUFFIX]
```

**10. Le moment signature : les Coulisses des Ombres** · format 16:9 et 9:16 · équivalent code : scène `coulisses-recrutement`
```text
[STYLE PREFIX] The backstage of a paper theatre inside the temp agency: wooden racks hold dozens of black shadow puppets standing upright on thin control rods, spaced out so each tag is readable, each pure black with a thin gold rim, each a different silhouette (coffin carriers, dome-mantilla mourners with a handkerchief banner, top-hatted notaries, aproned embalmers), each with a small blank paper tag. In the foreground a single colourful player, a mourner in a crepe lilac mantilla, lifts one shadow puppet out of its rack; the chosen shadow starts to stand on its own, its gold rim catching the light. Behind them, on a large backlit cream paper screen, the projected silhouette of that same shadow is already fighting side by side with other colourful players, as if the absent owner were still helping. In the lower corner, a window envelope with a copper (never carmine) wax seal rests on a desk, slightly open. Warm backstage work lights, ropes, counterweights, a curtain edge. Tone: tender, funny and a little uncanny: nobody plays alone, even when their friends are asleep. [NEGATIVE SUFFIX]
```

### 13.5 Contrôle de cohérence des prompts

- Les 10 prompts partagent **le même préfixe et le même suffixe**. Seul le bloc central change.
- Chaque prompt cite **au moins une** des conventions centrales (Ombre noire à liseré or, Spectre en pointillé, acteurs nets contre décor déchiré, grille isométrique visible, lumière de scène).
- Aucun prompt ne cite d'artiste, de studio, de film, de jeu ni de marque.
- Les personnages sont **adultes** et **non sexualisés** ; le ton est satirique et mélancolique (PEGI 16 par le ton, pas par le gore).
- Le rapport humains/Ombres respecte la règle du « 1 pour 3 » dans toutes les scènes de rue (prompts 1 et 9).

---

*Fin du document 02. Documents liés de la proposition P1 : [01 — game design](01-game-design.md) (combat, classes, valeurs du bestiaire, quêtes, progression, onboarding) et [03 — production et business](03-production-business.md) (stack, budgets techniques, modèle, lancement). En cas d'écart sur un chiffre de jeu, le 01 fait foi ; sur un budget technique, le 03.*
