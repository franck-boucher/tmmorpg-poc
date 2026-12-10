# ÉTIAGE — 02. Univers et direction artistique (voie hybride)

> *« Quand la mer se retire, on y va ensemble. »*
> MMO tactique au tour par tour, coopératif, à marées. FR *étiage*, ES *estiaje*, PT *estiagem*.

Date : 4 décembre 2026. Document de conception, proposition P2.
Voie de DA : **hybride**. L'IA (via fal) produit des **bases** : fonds peints, matières, planches de référence, illustrations de reliques. Le **code** produit la cohérence, l'animation et l'état : quantification de palette, shader d'encre unique, rigs, niveau d'eau en temps réel. Tout est **divulgué pièce par pièce**.
Sources : l'étude (`../../etude/`) et la sélection (`../SELECTION.md`, `../concepts-candidats/c5.md`). Tous les noms, lieux, classes, créatures et termes de ce document sont originaux. Aucun ne reprend un élément d'Ankama ni d'un autre jeu (contrôle détaillé au §14.3).

> **Révision éditoriale du 4 décembre 2026.** La référence unique des noms, chiffres, sorts et dates est [CONTEXT.md](CONTEXT.md) : **en cas de conflit, il fait foi**. Ce volet a été aligné sur le game design (01) : les noms de régions, de Strates et de créatures de ce document sont devenus canoniques ; les **règles** (sorts, mutateurs, chiffres) sont celles de 01. Changements majeurs :
> 1. **Voie hybride resserrée** : la génération ne fournit plus que les fonds lointains, les matières et des planches de référence ; personnages, créatures, plateau, interface, lettrage, Nacre et key art finale sont faits par le code (§12) ; aucune image publiée avant que le shader soit prouvé en moteur ;
> 2. **audio sans génération** : plus de Stable Audio ni d'ambiances ou SFX générés au lancement ; musique de caractère faite maison ou compositeur sous licence, au choix de l'auteur (§13) ;
> 3. **vrai PEGI 16** (jurons réels, mort crue, horreur ponctuelle) et **part surnaturelle visible** (le joueur est un Rendu, chaque classe a une Épiphanie) ;
> 4. la Harponneuse devient l'**Haleuse** (collision de nom) ; nouvelle classe, la **Rebouteuse** ; Strate 0 « les Fondations » à l'accès anticipé ;
> 5. Carnace reformulée sans vocabulaire ecclésiastique ; la Veuve des Ancres ne dépend plus d'un allié « humain » ;
> 6. narration : Livre I complet à l'accès anticipé, choix à conséquences personnelles, cinématiques gravées animées par le code, voix humaines de la communauté ;
> 7. personnalisation : nuancier libre quantifié, teintures de prestige gagnées ;
> 8. langues : FR, EN, ES, PT-BR à l'accès anticipé, traduction par agents relue et signée par des natifs sous contrat (plus de rémunération en Nacre).

---

## 0. En bref

1. **Le mythe tient en une phrase et produit les mécaniques** : *« Une civilisation sombre le jour où elle croit avoir écrit sa dernière loi. »* La Grande Eau ne détruit pas, elle **range**. Chaque Strate est un spécimen de sa collection, et sa dernière loi continue de s'appliquer sous l'eau : ce sont les **mutateurs**. La fiction explique donc pourquoi chaque saison change les règles du combat.
2. **Le fil rouge narratif est une menace sur le hub lui-même.** La Capitainerie rédige depuis trois siècles le *Code de la Pile* et se garde bien de le terminer. Une secte, les **Assoiffés**, veut le finir pour que la mer « conserve » Haute-Pile pour l'éternité.
3. **Ton PEGI 16 assumé : cynisme marin, bureaucratie, mort, dette et horreur ponctuelle.** On pille des tombes, les noyés ont des comptes à régler, les notaires morts tamponnent encore, les Pendus de la Mangrove font peur pour de vrai. Jurons réels, mort montrée crûment (sans gore détaillé), aucune satire de religions ni de peuples réels, pas de sexualité explicite. Le joueur est un **Rendu**, recraché par la mer avec de la nacre dans les veines : c'est la part surnaturelle visible du fantasme.
4. **13 régions** : Haute-Pile et cinq régions des Hauts (monde permanent, niveaux 1 à 60), la Strate 0 de l'accès anticipé, quatre Strates détaillées et six en réserve, la Citadelle-île qui reste après chaque saison, et les Échos (zones noyées rejouables).
5. **17 créatures fichées** (silhouette à 48 px, rôle tactique, télégraphe, comportement) et **10 personnages clés**.
6. **La bible artistique s'appelle « la Carte marine peinte »** : taille-douce et lavis, encre indigo d'épaisseur variable, hachures calculées par shader, palette verrouillée de 5 teintes par lieu plus l'accent **Nacre**. Une seule chose est irisée dans tout le jeu : **ce qui reste**.
7. **La règle visuelle qui sert la promesse « pas de wipe »** : le Lest (temporaire) porte une **croûte de sel mate**, les acquis permanents portent un **liseré de nacre**. Le joueur voit à tout moment ce qu'il gardera. À la conversion de fin de Strate, la croûte se fend et la nacre apparaît.
8. **Le pipeline hybride resserré** : l'IA ne fournit que des fonds lointains, des matières et des planches de référence à redessiner, jamais un pixel final de personnage, de créature, de plateau ou d'interface. Un linter d'art à 12 règles chiffrées et une **Fiche de fabrication** publique par asset, consultable dans l'encyclopédie.
9. **Coûts** : environ 600 $ de génération pour le MVP sous la voie resserrée (environ 1 000 $ dans le détail historique du §12.7, avant resserrement), environ 300 $ par Strate, 60 à 120 $ par mois en régime de croisière. Le vrai goulot, c'est la **revue humaine** : 4 à 6 h par semaine pour 250 à 400 assets validés par mois.
10. **Audio** : **aucun son généré** (ni voix, ni musique, ni ambiance, ni SFX au lancement). Musique de caractère (accordéon, percussions de chantier, chants de halage chantés par des voix humaines de la communauté) ou thème confié à un compositeur sous licence, au choix de l'auteur après test à l'aveugle ; prises de son maison ; et une musique **qui plonge** (filtre sous l'eau quand la marée monte).
11. **Ce à quoi on ne pense pas** : localisation des jeux de mots, traduction et règle « aucun texte généré », Content ID des streamers, conditions d'âge des modèles, palette de télégraphes réservée, mal des transports dû à la parallaxe, photosensibilité des caustiques, cosmétiques de 4 époques sur un même corps, et même les jurons de capitaine déjà pris par une BD célèbre (§14).
12. **10 prompts de concept art** en anglais, avec un préfixe de style commun et un négatif commun. Ce sont des **bases** à retravailler, jamais des images publiables telles quelles (§16).

---

## 1. Sept règles d'écriture de l'univers

Elles découlent de l'étude et s'appliquent à tout texte, lieu ou créature.

| # | Règle | Pourquoi (étude) |
|---|---|---|
| U1 | **Chaque élément de lore porte une règle de jeu, et chaque règle de jeu a une explication dans le monde.** La marée, le Sel, la Nacre, le Lest, les Repêchés, les mutateurs, le Treuil et le Spectre sont tous diégétiques. | Les joueurs veulent un monde « cohérent de l'intérieur » (2 500 likes), pas un réel reskinné ([YouTube DA](../../etude/07-youtube/direction-artistique.md) §I) |
| U2 | **Lore court, drôle, dans le monde.** Au plus 3 bulles de 60 mots par dialogue, et le reste dans les objets, les décors et les étiquettes. | La vidéo de lore Dofus est la plus vue du corpus (712 000 vues), mais les pavés de dialogue sont sautés ([ce que veulent les joueurs](../../etude/00-synthese/ce-que-veulent-les-joueurs.md), V16) |
| U3 | **Aucun texte face au joueur n'est généré.** L'auteur écrit tout. Les agents peuvent relire, compter et vérifier la cohérence, mais ils n'écrivent pas la phrase lue par le joueur. | Le texte et la prose qui « sonnent IA » sont disqualifiants ; la frontière acceptée passe entre code et contenu perçu ([SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md), loi 11) |
| U4 | **Le mystère n'est jamais résolu par un PNJ.** La vérité de la Grande Eau se reconstitue par fragments : Strates, bouteilles et pages du Grimoire. | Le lore-puzzle nourrit la communauté créatrice de contenu ([culture et viralité](../../etude/04-tendances/culture-viralite-communaute.md)) |
| U5 | **Le sombre se raconte par l'absurde administratif, pas par l'horreur cosmique.** Notaires, huissiers, comptables et curateurs plutôt que tentacules. | Distinction nette avec les jeux marins d'horreur existants, et ton adulte voulu par la cible (« on veut du sang, pas des paillettes », [YouTube DA](../../etude/07-youtube/direction-artistique.md) §B) |
| U6 | **Les joueurs écrivent l'histoire du serveur**, mais dans des **formes contraintes** : noms du Grimoire, bouteilles à gabarits, fossiles, statues. | Mémoire de serveur et découverte unique (Grimoire canonique, [SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md) §6.7) ; modération réaliste pour un solo |
| U7 | **Zéro clin d'œil à une IP existante**, y compris « pour rire ». | Parasitisme : risque français principal ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.3) |

---

## 2. Mythe fondateur : le Cabinet de la Grande Eau

### 2.1 Le monde physique

- **La Grande Eau** est une mer sans rivage connu. Elle monte et descend selon des cycles de plusieurs mois que personne n'a jamais su prédire avec certitude, ce qui n'empêche pas la Capitainerie de publier des pronostics.
- Quand elle descend très bas (l'**étiage**), elle découvre des civilisations entières, intactes, recouvertes d'une fine couche de **nacre**. Les habitants sont figés, conservés dans la saumure. Certains se réveillent quand l'air les touche : ce sont les **Repêchés**.
- Les **Hauts** sont les seules terres que la mer n'a jamais recouvertes, ou si peu. Ce sont des landes, des vasières, des falaises et des mangroves, peuplées de gens têtus.
- **Haute-Pile** est une cité bâtie sur des pilotis plantés dans les toits d'une ville engloutie, elle-même posée sur les toits d'une autre. Son nom est un aveu : c'est littéralement une **pile de villes**. Les fondations les plus profondes n'ont jamais été atteintes.

### 2.2 Ce qu'on raconte à Haute-Pile (trois versions contradictoires)

Le mythe n'est jamais donné « officiellement ». Trois versions circulent, et chacune est portée par une institution (§5). Elles se contredisent volontairement, ce qui nourrit les théories des joueurs (U4).

**Version de la Capitainerie, « les Tables » (rationaliste, bureaucratique).**
> La Grande Eau est un phénomène naturel régi par des Tables de marée. Les Tables sont incomplètes, mais elles le seront bientôt, sous réserve de crédits supplémentaires.
Usage en jeu : pronostics chiffrés, tampons, rapports. Humour : l'institution n'a jamais eu raison, et elle le sait.

**Version des Repêchés, « le Classement » (la plus inquiétante).**
> La Grande Eau est une archiviste. Elle lit les peuples. Quand un peuple croit avoir écrit sa dernière loi, quand il pense qu'il n'y a plus rien à ajouter, elle considère le dossier comme **complet**, le referme et le range. La nacre, c'est son vernis de conservation. Les marées, c'est elle qui aère sa collection.
Usage en jeu : c'est la clé de lecture des Strates. Chaque civilisation engloutie a été rangée au moment où elle a proclamé sa loi ultime, et cette **Loi résiduelle** s'applique toujours dans ses ruines : ce sont les mutateurs de combat.

**Version des tavernes, « la Soif » (populaire, triviale).**
> La mer a soif, c'est tout. Elle boit des villes comme on boit des chopes, et elle recrache les os. Ne cherche pas plus loin et paie ta tournée.
Usage en jeu : humour, chansons de taverne, jurons. C'est aussi la version des Assoiffés, qui la prennent au premier degré (§5.1).

### 2.3 La vérité de design (ce que l'auteur sait, ce que le joueur découvre)

Document interne, jamais publié en bloc. Il garantit la cohérence sur 10 ans de Strates.

1. **La version du Classement est vraie, mais incomplète.** La Grande Eau range bien les civilisations « complètes ». Ce qu'aucune version ne dit, c'est qu'elle **rend** aussi : chaque étiage est une consultation, et ce qui est pillé, emporté et transformé par les vivants **sort de la collection**. Les Pilleurs ne sont pas des voleurs, ce sont des lecteurs. C'est la justification de fond de la conversion de fin de Strate : ce que vous avez remonté et transformé en acquis permanents (nacre) est vraiment à vous.
2. **Haute-Pile est elle-même un dossier ouvert.** Ses fondateurs étaient des Repêchés. Si la Pile proclame sa dernière loi, elle sera rangée. C'est pour cela que la Capitainerie ne termine jamais le *Code de la Pile* et y ajoute à chaque Étale un « amendement provisoire ». Ce secret est le fil rouge long (§10.2).
3. **La règle de conception des Strates en découle** : une Strate = une société qui a voulu **clore** quelque chose (légaliser la mer, sanctifier la douleur, emprunter à l'avenir, faire lever le monde), et sa Loi résiduelle = la caricature mécanique de cette clôture. Toute nouvelle Strate doit passer ce test en une phrase.
4. **Le cycle ne s'arrête pas.** Il n'y a ni boss final de la Grande Eau ni « fin du monde » prévue. Le mythe est un **moteur**, pas une intrigue à conclure, sinon le jeu proclamerait lui aussi sa dernière loi.

### 2.4 Lexique de base et localisation

Les jeux de mots ne se traduisent pas d'eux-mêmes. Chaque terme a été choisi pour exister **dans les trois langues** quand c'est possible. Les propositions ES et PT sont à faire valider par des locuteurs natifs avant la fake door (§14.1).

| FR | ES | PT-BR | Sens en jeu |
|---|---|---|---|
| Étiage | Estiaje | Estiagem | Nom du jeu ; niveau le plus bas des eaux |
| Grande Eau | Gran Agua | Grande Água | La mer |
| Haute-Pile | Alta Pila | Alta Pilha | Cité-hub permanente |
| Les Hauts | Las Alturas | Os Altos | Régions permanentes |
| Strate | Estrato | Estrato | Monde saisonnier |
| Décrue | Bajante | Vazante | Semaines 1 à 7, l'eau descend |
| Remontée | Repunte | Enchente | Semaines 8 à 10, l'eau revient |
| Étale | Estoa | Estofo | Intersaison (c'est le terme marin exact dans les trois langues) |
| Plongée | Inmersión | Mergulho | Expédition instanciée |
| Treuil | Torno | Guincho | Vote doubler ou remonter |
| Corne | Cuerno | Corneta | Recherche de groupe |
| Bac | Barcaza | Balsa | Transport partagé |
| Sel | Sal | Sal | Monnaie échangeable de Strate |
| Nacre | Nácar | Nácar | Monnaie liée et matière du permanent |
| Lest | Lastre | Lastro | Couche de puissance normalisée de Strate |
| Souffle | Aliento | Fôlego | Ressource d'action |
| Pas | Paso | Passo | Ressource de déplacement |
| Repêché | Rescatado | Resgatado | Compagnon PNJ |
| Passeur | Barquero | Barqueiro | Vétéran qui guide un novice |
| Criée | Lonja | Lota | Place de marché (remplace « HDV » du brief, terme à éviter, cf. [juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.1) |
| Calfat | Calafate | Calafate | Classe tank |
| Haleuse / Haleur | Sirgadora / Sirgador | Sirgadora / Sirgador | Classe tireuse |
| Glaneur / Glaneuse | Espigador / Espigadora | Respigador / Respigadora | Classe soutien |
| Saumurier / Saumurière | Salmuerero / Salmuerera | Salmoureiro / Salmoureira | Classe d'invocation |
| Rebouteuse / Rebouteux | Componedora / Componedor | Endireita | Classe de soutien-soin à risque |
| Ressac | Resaca | Ressaca | Bloc de 4 semaines entre deux Strates |
| Rendu | Devuelto | Devolvido | Le joueur, recraché par la mer |

L'anglais est ajouté à l'accès anticipé (EN : *Low Tide*, *Great Water*, *High Stack*, *Stratum*, *Ebb*, *Flood*, *Slack water*, *Dive*, *Winch*, *Horn*, *Salt*, *Nacre*, *Ballast*, *Breath*, *Step*, *Fished-up*, *Caulker*, *Hauler*, *Gleaner*, *Brinekeeper*, *Bonesetter*). Le titre est **A/B testé** au fake door (« Étiage » contre « La Grande Eau » et « Marée basse ») : *estiagem* évoque aussi la sécheresse au Brésil, *estiaje* au Mexique, ce qui peut servir ou desservir.

Note : chaque classe existe aux deux genres, avec la même silhouette signature (§11.7). La classe s'appelait « Harponneuse » dans les premières versions. Le nom a été **abandonné le 4 décembre 2026** : c'est très probablement le nom d'une tourelle d'une classe d'ingénieurs marins chez l'éditeur installé (à confirmer sur les encyclopédies, mais le doute suffit). « Haleuse » (celle qui hale, qui ramène) devient le nom de marque. La revue de distance couvre désormais les noms de **sorts et d'invocations**, pas seulement les classes (§14.3).

---

## 3. Ton PEGI 16 et humour

### 3.1 Grille de contenu

| Catégorie | Permis | Limite | Interdit |
|---|---|---|---|
| Violence | Combats, KO, cadavres de monstres utilisés en jeu (Saumurier), noyés conservés, corps gonflés, os brisés (Rebouteuse) | Le sang est encré en bordeaux, il peut gicler sur le plateau mais jamais en gros plan ; la mort est montrée crûment (noyade, saisie, corps), sans détail anatomique | Démembrement détaillé, torture montrée, violence contre des enfants |
| Mort | Omniprésente, comique (« noyé deux fois »), administrative (certificats de décès contestés), **parfois crue et triste** (Repêchés qu'on ne sauve pas) | Le deuil des PNJ est traité avec sincérité | Suicide, présenté ou suggéré ; mort réelle |
| Horreur | **Ponctuelle et assumée** : Mangrove des Pendus, noyés qui parlent sous l'eau, bocaux qui regardent | Jamais de jump scare sonore au-delà du mixage normal, jamais de flash | Horreur cosmique générique (U5) |
| Langage | **Jurons réels** dans les dialogues de quai et de taverne (« putain », « bordel », équivalents ES, PT-BR, EN), jurons inventés (§3.3), insultes de quai | Pas d'insulte sexuelle ou discriminante ; filtre de grossièretés désactivable pour le texte du jeu | Insultes visant des groupes réels |
| Religion | Cultes inventés (Assoiffés, Saignée réglementaire), satire du charlatanisme et de la bureaucratie sacrée | Aucun symbole religieux réel (croix, croissant, étoile, etc.) | Satire d'une religion réelle, de ses rites ou de ses règles alimentaires |
| Politique | Satire des institutions éternelles : notariat, banque, corporations | Pas d'allusion à l'actualité ni à des personnes réelles | Partis, dirigeants, conflits réels |
| Sexualité | Romances suggérées, couples de PNJ de tous genres | Sous-entendus de taverne, rares | Tout contenu explicite ou nudité |
| Substances | Tavernes, rhum de varech, saumure | Ivresse comique, jamais comme bonus de combat | Drogues réelles |
| Jeu d'argent | Le thème de la dette (Strate Escompte) | Aucune mécanique de mise payante, aucune loot box | Tout ce qui ressemble à un casino payant ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §3) |

La classification sera faite via IARC (gratuit sur les boutiques numériques). La cible PEGI 16 vient du cadrage : thèmes sombres et humour libre. La grille vise **un vrai PEGI 16, pas un PEGI 12 déguisé ni un PEGI 18** : jurons, mort crue et horreur ponctuelle sont permis, les colonnes « Interdit » ne sont jamais franchies.

### 3.2 Les cinq ressorts comiques

1. **La bureaucratie survit à tout.** Les morts tamponnent, les huissiers saisissent sous l'eau, la Capitainerie publie un formulaire de réclamation contre la marée.
2. **La logique poussée au bout.** Une société qui légalise la mer finit noyée sous ses propres actes. Le Saumurier conserve tout, y compris sa tante.
3. **Le cynisme du pilleur.** Personne ne se demande s'il est moral de piller des tombes, on se demande si c'est rentable. La morale arrive toujours trop tard, sous forme d'amende.
4. **Le décalage d'époque.** Les Repêchés parlent la langue juridique, religieuse ou financière de leur civilisation et ne comprennent pas qu'ils sont morts depuis trois siècles.
5. **L'institution qui a toujours tort et le sait.** Pronostics de la Capitainerie, tampon DÉMENTI et rapports d'erreur signés.

### 3.3 Exemples de répliques (écrites par l'auteur, longueur cible ≤ 20 mots)

- **Gaspard Deux-Fois-Noyé** : « Noyé deux fois. La première, c'était un accident. La seconde, une question de principe. »
- **Capitainerie, pronostic** : « 58 % de chances que la citadelle tombe avant la semaine 9. Les 42 % restants refusent de commenter. »
- **Notaire repêché** : « Je suis mort intestat. C'est le seul document que je n'aie jamais signé. »
- **Dame Rascasse (Criée)** : « Tout ce que la mer rend, je le revends. Elle prendra sa commission plus tard. »
- **Calfat (devise)** : « Une fuite, c'est une opinion. Mon maillet est un argument. »
- **Haleuse (devise)** : « Je ne cours après rien. Les choses viennent à moi. »
- **Glaneur (devise)** : « Je ne vole pas. Je ramasse avant les autres. »
- **Saumurier (devise)** : « Rien ne se perd. Tout se conserve. »
- **Conservateur Formol** : « Tout ce qui meurt bien mérite une vitrine. Vous, par exemple, vous êtes bien partis. »
- **Huissier de Fond (en combat)** : « Saisie conservatoire. Vous récupérerez votre relique en me tuant dans les délais légaux. »
- **Panneau de quai** : « Interdit de pêcher les ancêtres. »
- **Message système, KO** : « Vous êtes provisoirement noyé. Votre Spectre est prié de continuer à travailler. »

**Jurons inventés** : « Vase et varech ! », « Par les sept brasses ! », « Nom d'un étai ! », « Saumure ! », « Que la mer te range ! » (insulte grave). Il faut éviter les jurons de capitaine rendus célèbres par une bande dessinée connue, ils sont immédiatement reconnaissables (§14.3).

### 3.4 Règles de forme du texte

- Une bulle de PNJ fait au plus 60 mots, et un dialogue au plus 3 bulles. Au-delà, c'est un objet à lire (lettre, registre), facultatif.
- Les textes de quêtes sont **à double niveau** : une ligne d'objectif neutre (« Rapporter le testament ») et une ligne d'humour facultative (« … pour prouver qu'il est bien mort et donc exonéré »).
- Les noms propres sont prononçables dans les trois langues, sans apostrophe et sans lettre doublée inutile.
- Budget de texte MVP : **25 000 à 35 000 mots FR**, soit environ 75 000 à 105 000 mots pour les trois langues. C'est un poste de coût caché (§14.1).

---

## 4. Lore : chronologie de la Pile

Les dates sont en « marées » (M) : une marée = un cycle complet. L'an zéro est la fondation de Haute-Pile.

| Date | Événement | Trace dans le jeu |
|---|---|---|
| Avant M0 | Des civilisations inconnues sont rangées sous ce qui deviendra la Pile. Leurs toits forment les fondations | Bas-Pile : on voit des toits sous les pontons ; quête « Ce qu'il y a dessous » (post-MVP) |
| M0 | Un groupe de Repêchés sans nom plante les premiers pilotis dans les toits de la ville la plus haute | Statue sans visage de la place du Bac |
| M12 | Fondation de la **Capitainerie** et première Table de marée, fausse | Première Table encadrée dans le hall, tamponnée DÉMENTI |
| M40 | Les **Compagnies de Plongée** obtiennent le droit de pillage contre un impôt en Sel | Charte affichée à la Criée ; les guildes de joueurs sont des Compagnies |
| M77 | Le **Musée** ouvre « pour que la mer sache qu'on a lu ses livres » | Vitrines, fossiles de joueurs |
| M102 | Premier amendement provisoire au *Code de la Pile*. La Capitainerie découvre qu'un code fini est dangereux | Registre scellé dans la Capitainerie (indice du fil rouge) |
| M140 | Schisme des **Assoiffés**, qui veulent que la Pile soit conservée pour toujours | Graffitis « FINISSEZ LE CODE » dans Bas-Pile |
| M211 | La **Grande Remontée** engloutit trois quartiers ; naissance de Bas-Pile, à moitié dans l'eau | Quartier semi-noyé, tutoriel de la marée |
| M300 (aujourd'hui) | La mer a été haute pendant une génération entière. Les Compagnies vivent des Hauts. **Elle commence à se retirer** | Lancement de l'accès anticipé : la carte montre la ligne d'eau qui tremble |
| M300 (accès anticipé) | **Strate 0 : les Fondations.** La mer découvre pour la première fois la ville sur laquelle la Pile est bâtie | La première Décrue a lieu le jour de l'ouverture : l'accroche datée est jouable le jour où on la vend |
| M300 + 6 mois | **Strate I : la Paraphie** | Date publiée seulement à J−45, une fois le contenu certifié |

Le récit de lancement colle au calendrier réel : l'accès anticipé ouvre le jour même où la mer se retire pour la première fois depuis une génération, et ce qu'elle découvre, ce sont **les fondations de Haute-Pile** : la ville où se trouve la réponse au fil rouge. La Strate 0 sert de test grandeur nature de la promesse.

---

## 5. Factions et nations

### 5.1 Les institutions de Haute-Pile

Ce ne sont pas des camps PvP. Ce sont des **pôles sociaux** qui donnent des quêtes, une réputation purement cosmétique (titres, tenues, ornements de Comptoir) et un point de vue sur le mythe.

| Institution | Rôle en jeu | Ton | Couleur emblème | Forme emblème |
|---|---|---|---|---|
| **La Capitainerie** | Pronostics publics, Tables, tampon DÉMENTI, annonces de Décrue et de Remontée, Rapport de Marée | Bureaucratie lucide, autodérision | Vert-de-gris `#6E8F7E` | Sceau rond barré d'une vague |
| **Les Compagnies de Plongée** | Ce sont les guildes des joueurs ; maisons appelées **Comptoirs** ; licences de Plongée | Corporatisme fier, bannières | Ocre de quai `#C08A3E` | Écu en forme de cloche de plongée |
| **La Criée** | Place de marché, enchères, ordres PNJ plancher et plafond, séquestre | Marchandage, gouaille | Rouge vareuse `#A6402F` | Balance à crochet |
| **Le Musée** | Fossiles (replays), Grimoire canonique, collections, statues | Curateurs obsessionnels, un peu morbides | Toile de voile `#E4D8BC` + nacre | Vitrine à pied de griffe |
| **La Confrérie des Repêchés** (Bas-Pile) | Recrutement des Repêchés compagnons, quartier semi-noyé, droits civiques contestés | Mélancolie comique ; ils réclament des « certificats de vie » | Bleu noyé `#3E8A8C` | Étiquette d'orteil |
| **Les Assoiffés** | Antagonistes récurrents ; événements de sabotage pendant la Remontée | Sectaires polis, sinistres | Blanc de sel `#F7F4EC` sur encre | Coupe renversée |

**Les Assoiffés, en détail** (PEGI 16) : ils croient que la conservation par la mer est l'immortalité. Leur but est de terminer le *Code de la Pile* pour que Haute-Pile soit rangée « intacte, pour toujours ». Ils ne sont pas violents, mais pire : ils sont **serviables**. Ils proposent leur aide, puis signent des choses à votre place. Leurs agents se reconnaissent à leurs lèvres gercées (ils refusent de boire).

### 5.2 Les peuples des Hauts

| Peuple | Région | Mode de vie | Trait visuel | Trait de jeu |
|---|---|---|---|---|
| **Les Vasiers** | Vasières de Mornegrève | Pêcheurs sur la vase, glissent en luges à pousse-pied | Bottes cuissardes, chapeaux plats, tout est gris-ocre | Donneurs de quêtes de départ ; métiers de cueillette en vase |
| **Les Bergers de Sel** | Lande aux Ancres | Clans d'éleveurs de brebis à toison salée | Capes de laine croûtées de sel, bâtons de berger à crochet d'ancre | Réputation de clan ; transhumance (événement de zone) |
| **Les Orguistes** | Orgues de Basalte | Village vertical qui joue des colonnes de basalte avec le vent | Foulards qui claquent, cordes, nacelles | Combat en hauteur ; sons de vent jouables (piste musicale réactive) |
| **Les Pendards** | Mangrove des Pendus | Hors-la-loi, déserteurs des Compagnies, contrebandiers de Sel | Racines tressées dans les cheveux, lanternes vertes | Marché gris : prix hors bandes, mais séquestre allongé |

### 5.3 Les nations englouties (principe des Strates)

Chaque Strate est une **nation morte** qui a sa grammaire visuelle, sa Loi résiduelle (mutateurs), ses Repêchés, son style gravé pour les cosmétiques et sa citadelle. Le §7 détaille quatre Strates et en liste six autres en réserve. Test d'acceptation de toute nouvelle Strate :
1. Elle tient en une phrase : « un peuple qui a voulu *clore* X ».
2. Sa loi produit **2 à 3 mutateurs** qui changent une règle de combat, pas seulement un chiffre.
3. Elle a une **forme de base** que personne n'a utilisée dans les Strates précédentes (rectangle, crochet, disque, bulle…).
4. Elle a un **instrument signature** pour son motif musical.
5. Elle ne satirise aucun groupe réel identifiable.

### 5.4 Les classes dans le monde

Quatre classes à l'accès anticipé, puis la Rebouteuse, chacune liée à un métier de Haute-Pile **et** à une part de surnaturel : le métier donne la silhouette et l'humour, la nacre du Rendu donne le moment épique. Les silhouettes sont testées en noir plein à 48-64 px (§11.7).

#### Calfat / Calfate : le tank qui bâtit
- **Dans le monde** : les calfats étanchent les coques et les pilotis de Haute-Pile au goudron et à l'étoupe. Sans eux, la Pile coulerait en une marée. Ils sont respectés, sales et sentent le brai.
- **Silhouette** : torse en **tonneau** cerclé (largeur 1,4 fois les autres classes), jambes courtes, **maillet** à long manche porté sur l'épaule. Signature à 48 px : la masse ronde surmontée d'une barre oblique.
- **Pose d'attente** : tapote les cercles de son tonneau-plastron au maillet, à l'écoute d'une fuite.
- **Moment épique (Épiphanie)** : *Mur de la Grande Eau*. La nacre de ses veines s'allume, il frappe le sol, et la mer se dresse en rempart autour de la cordée. Les télégraphes ennemis se brisent dessus comme des vagues sur une digue.

#### Haleuse / Haleur : la tireuse qui attire et ancre
- **Dans le monde** : héritière des haleurs qui ramenaient au quai les épaves dérivantes, au harpon et au câble. Les Compagnies se l'arrachent.
- **Silhouette** : longue **diagonale du harpon** (1,8 fois sa hauteur, épaisseur minimale de 3 px à 1x), corps fin, natte de corde qui retombe dans le dos, rouleau de câble à la hanche. Signature à 48 px : une ligne oblique qui dépasse largement le corps.
- **Pose d'attente** : fait tourner la corde du harpon en lasso lent, regard au loin.
- **Moment épique (Épiphanie)** : *La Baleinière noyée*. Elle tire sur une corde qui plonge dans le sol ; une épave spectrale surgit, harponne trois ennemis et les hale au centre du plateau.

#### Glaneur / Glaneuse : le soutien qui lit les intentions
- **Dans le monde** : ramasseurs de ce que les autres oublient. Ils lisent les traces de pas et les intentions. Les ennemis les détestent, les Compagnies aussi un peu. **Visage humain ordinaire**, sourire en coin (le concept art l'a dessiné en gobelin : à corriger).
- **Silhouette** : **sac énorme** sur le dos (1,2 fois la hauteur du corps), dos voûté, lanterne pendue au sac, longue pince de ramassage. Signature à 48 px : un gros ovale qui écrase une petite silhouette.
- **Pose d'attente** : fouille dans son sac et en sort un objet incongru (aléatoire parmi 12 : une botte, un poisson, un tampon…).
- **Moment épique (Épiphanie)** : *Lire la mer*. Il colle l'oreille au sol ; la mer lui récite l'avenir. Tous les télégraphes à +2 s'affichent en encre bleue, et il en vole un.

#### Saumurier / Saumurière : l'invocateur qui conserve
- **Dans le monde** : conservateurs de poisson devenus conservateurs de tout. Ils mettent en saumure ce qui meurt, monstres compris, et lui trouvent un second usage. Le Musée les emploie et les redoute.
- **Silhouette** : **bocal dans le dos** dans lequel flotte une créature (variable selon les cosmétiques), long tablier, corps maigre, louche à long manche. Signature à 48 px : un rectangle arrondi translucide au-dessus d'une épaule.
- **Pose d'attente** : tapote le bocal. La créature à l'intérieur tapote en retour.
- **Moment épique (Épiphanie)** : *Le Grand Bocal*. Il débouche son bocal ; la saumure inonde le plateau et tous les cadavres se relèvent un tour, ruisselants, à son service. PEGI 16 assumé.

#### Rebouteuse / Rebouteux : la soigneuse qui fait mal
- **Dans le monde** : les rebouteux soignent les Pilleurs que les médecins de la Pile refusent. Ils remettent les os à la main, saignent les fièvres et font payer en nature. On les craint autant qu'on les aime.
- **Silhouette** : petite, épaules énormes, **tablier de cuir couvert d'os cousus**, lancette, seau de sangsues. Signature à 48 px : le triangle des épaules et le seau.
- **Pose d'attente** : fait craquer ses doigts un par un, puis ceux d'un allié s'il est à côté.
- **Moment épique (Épiphanie)** : *Remettre les os*. Elle plonge les mains dans la nacre de ses propres veines ; tous les Spectres alliés se relèvent, et elle chancelle.

Les **sorts, coûts et chiffres** de toutes les classes sont ceux du game design (01 §6), seule référence. Les exemples de sorts des versions précédentes de ce volet sont retirés pour éviter deux règles concurrentes.


---

## 6. Régions du monde

### 6.1 Vue d'ensemble

| # | Région | Couche | Niveaux | Statut | Identité visuelle en une ligne | Gimmick de gameplay |
|---|---|---|---|---|---|---|
| 1 | **Haute-Pile** | Permanent (hub) | — | MVP | Ville verticale de bric et de broc, pilotis, cordages, linge, lanternes | Densité sociale, bac, Corne, Criée, Musée |
| 2 | **Vasières de Mornegrève** | Permanent | 1-15 | Accès anticipé (gratuit) | Vase luisante grise et ocre, clocher englouti à moitié | Vase molle (+1 Pas par case), flaques de marée |
| 3 | **Lande aux Ancres** | Permanent | 15-30 | Accès anticipé | Plateau de bruyère, ancres géantes plantées dans la terre | Vent qui pousse, hauteurs qui conditionnent les critiques |
| 4 | **Orgues de Basalte** | Permanent | 30-40 | Avec la Strate I | Falaises en colonnes hexagonales, nacelles, embruns | Verticalité, chutes, échos sonores qui révèlent |
| 5 | **Mangrove des Pendus** | Permanent | 40-50 | 1.0 | Palétuviers pétrifiés, racines pendantes, lanternes vertes | Racines qui agrippent, eau saumâtre opaque |
| 6 | **La Salière** | Permanent | 50-60 | Après la 1.0 |
| 6 bis | **Strate 0 : les Fondations** | Saison (accès anticipé) | Lest 1-30 | 1er juin 2028 | La ville sous la Pile : toits empilés, échafaudages noyés, pilotis-racines | Eaux mortes, Courant de fond (paramétriques) | Désert de sel blanc aveuglant, mirages | Mirages : faux télégraphes à démasquer |
| 7 | **Strate I : la Paraphie** | Saison | Lest 1-30 | 1re saison | Ville de notaires : tours de registres, sceaux de cire géants | Tampons, délais légaux, saisies |
| 8 | **Strate II : Carnace** | Saison | Lest 1-30 | 2e saison | Cité de barbiers-chirurgiens : sols peints de schémas de découpe | Les soins blessent, critiques sur les lignes de découpe |
| 9 | **Strate III : Escompte** | Saison | Lest 1-30 | Réserve | République bancaire : coffres, colonnades, pièces corrodées | Dette différée, refinancement |
| 10 | **Strate IV : le Levain** | Saison | Lest 1-30 | Réserve | Cité de boulangers : dômes de croûte, fournils, farine | Le terrain lève, les buffs fermentent |
| 11 | **Les Citadelles-îles** | Permanent (après saison) | 40 | Après chaque Strate | La citadelle de la Strate reste émergée, gainée de nacre | Raid de mémoire, collections, prestige |
| 12 | **Les Échos** | Instance | Lest normalisé | Pendant l'Étale | Zones noyées des Strates passées, rendues en lavis bleuté | Rejouer une époque figée |

### 6.2 Fiches régionales

#### 1. Haute-Pile (hub)
- **Vue** : une ville qui monte en spirale autour d'un ancien beffroi englouti. Les étages inférieurs sont faits de toits anciens, les étages supérieurs de **morceaux rapportés des Strates** : une coupole de la Paraphie vissée sur un entrepôt, un fronton de Carnace en guise de porte. **La Pile grandit visiblement à chaque saison** : chaque Strate ajoute 3 à 5 éléments architecturaux permanents.
- **Quartiers** : Port du Bac (arrivée, foule), la Criée (marché couvert, enchères criées), la Capitainerie (tour à horloge de marée, panneau des pronostics), le Musée (coupole irisée, seule architecture nacrée de la ville), la Place des Monuments (statues de Compagnies en sel compressé, puis gainées de nacre quand l'exploit est confirmé), les Comptoirs (maisons de guilde), Bas-Pile (quartier semi-noyé des Repêchés, ruelles en pontons).
- **Gameplay** : aucun combat, sauf les Joutes de l'Étale dans l'Arène des Cordages. Le panneau de la Capitainerie affiche le pronostic en temps réel. Le bac part toutes les 90 s vers le camp avancé, et tout le monde y est visible.
- **Lumière** : crépuscule doré permanent dans les hauteurs, pénombre bleue dans Bas-Pile.

#### 2. Vasières de Mornegrève (1-15)
- **Vue** : immenses étendues de vase au reflet de ciel, chenaux sinueux, carcasses de barques, **clocher englouti** à mi-hauteur qui sert de repère sur toute la carte. Villages de Vasiers sur échasses.
- **Gameplay** : cases de **vase molle** (+1 Pas pour y entrer) ; **flaques de marée** qui se remplissent tous les 3 tours (télégraphe cyan) ; premier contact avec la ligne d'eau. Tutoriel de cordée : la première Plongée gratuite se fait dans la crypte du clocher.
- **Créatures** : Crabe-Amphore, Gobe-Laisse, Goéland Saisisseur ; mini-boss Bernard-Clocher.
- **Récolte** : salicorne, coques, sel gris, récupérés en battant des **gardiens de récolte** qui changent avec la marée (D6).

#### 3. Lande aux Ancres (15-30)
- **Vue** : plateau balayé par le vent, bruyère violacée, **ancres colossales** plantées dans le sol (preuve que la mer était là), cairns, bergeries de pierre sèche.
- **Gameplay** : **vent** (direction télégraphiée, pousse d'une case en fin de tour les unités non ancrées dans son axe) ; **buttes** (une case plus haute donne le critique en hauteur) ; brebis qui laissent des cases de sel.
- **Créatures** : Brebis de Sel, Ancre-Errante, Laissard ; boss la Veuve des Ancres.
- **Événement de zone** : la Transhumance, une escorte coopérative de troupeau, deux fois par semaine.

#### 4. Orgues de Basalte (30-40, avec la Strate I)
- **Vue** : falaises en colonnes hexagonales, villages accrochés, nacelles à poulies, embruns qui montent.
- **Gameplay** : élévation sur 3 niveaux, **chute** (repousser une unité au bord lui inflige des dégâts de chute et la fait descendre d'un niveau), **colonnes sonores** (frapper une colonne révèle les unités invisibles dans un rayon de 3 cases).
- **Créature** : Gargouille de Gouttière.

#### 5. Mangrove des Pendus (40-50, 1.0)
- **Vue** : forêt de palétuviers pétrifiés dont les racines aériennes pendent comme des cordes, eau saumâtre opaque, lanternes vertes des Pendards. C'est la région la plus sombre du monde permanent (PEGI 16 assumé).
- **Gameplay** : **eau opaque** (les unités dans l'eau ne sont visibles qu'à 2 cases), **racines** (une case racine agrippe : 0 Pas au tour suivant).
- **Créature** : Pendu de Palétuvier.

#### 6. La Salière (50-60, après la 1.0)
- **Vue** : désert de sel blanc, ciel trop clair, **mirages** de villes qui n'existent pas (ou plus). C'est la seule région où la palette monte vers le blanc.
- **Gameplay** : **mirages**, c'est-à-dire des télégraphes ennemis dont un sur trois est faux. Le Glaneur les démasque. Défi d'élite optionnel avec multiplicateur de difficulté choisi.

#### 7 à 10. Strates (voir §7)

#### 11. Les Citadelles-îles
- À la fin de chaque Strate, sa citadelle reste émergée, **gainée de nacre**, et s'ajoute à la carte permanente comme une île. On y trouve une instance de raid « de mémoire » à 4 humains (prestige), les vitrines de la saison et la statue de la Compagnie qui l'a prise.
- **Rendu** : on conserve la palette de la Strate, mais toutes les arêtes portent le liseré nacré. C'est la preuve visuelle que le monde **grandit** au lieu d'être effacé.

#### 12. Les Échos
- Les zones noyées sont rejouables en instance **dès leur noyade** (« Dernière plongée », pendant la Strate) puis pour toujours ; deux fois par cycle, un **Ressac** en rouvre une avec un mutateur inédit. Elles sont rendues dans un **lavis bleuté** : la palette de la Strate est désaturée de 40 % et une couche d'eau translucide recouvre tout. C'est une époque figée, lisible comme telle.

---

## 7. Les Strates

### 7.1 Strate I : la Paraphie (« l'empire des notaires qui voulurent légaliser la mer »)

- **En une phrase** : un peuple qui a voulu **clore le droit** en rédigeant l'acte qui ferait de la mer une propriété privée. La mer a lu l'acte et a rangé le dossier.
- **Forme de base** : le **rectangle** (registres, liasses, colonnes de dossiers) et le **disque** (sceaux de cire).
- **Palette verrouillée** (5 teintes + Nacre) : encre ferro-gallique `#2B2340`, cire à cacheter `#8E2A2E`, vélin jauni `#E2D3A8`, bronze vert-de-gris `#5E7A5A`, ardoise `#6F7480`. La cire est volontairement **désaturée** (`#8E2A2E`, et non un rouge vif) pour ne jamais se confondre avec le vermillon réservé aux télégraphes (§11.2).
- **Instrument signature** : percussions de tampons et de presses, clavecin désaccordé, plume qui gratte en rythme.
- **Mutateurs (Loi résiduelle : « Nul acte sans sceau »)**, règles exactes en 01 §5.15 :
  1. **Tamponnage** : chaque sort ajoute un tampon au registre du lanceur ; à 3 tampons, chaque sort coûte +2 Souffle ; un allié adjacent (humain, Repêché ou Conserve) **contresigne** pour 1 Souffle et remet le registre à zéro. Les ennemis ont aussi un registre.
  2. **Saisie** (désactivable en Plongée tranquille) : un ennemi porteur de sceau qui met un personnage à terre désactive l'une de ses reliques ; on la récupère en le tuant dans les 2 tours.
  (L'ancien « Délai légal » est retiré : il exigeait un état « étourdi » absent du jeu et alourdissait la lecture.)
- **Zones (6 + citadelle)** : Greffes Basses (semaine 1), Archives Inondées (2), Champ de Bornes du Cadastre (3), Quai des Saisies (4), Salle des Pas-Perdus (5 : chaque Pas non dépensé est perdu, et ça se voit), Chancellerie (6), puis la citadelle **Scellebourg** et sa Tour du Dernier Paraphe (7 et Remontée).
- **Repêchés de la Strate** : clercs et huissiers. Pilotés ou en gambits, ils contresignent comme n'importe quel allié ; leur gambit par défaut contresigne l'allié le plus proche dont le registre est plein.
- **Style gravé des cosmétiques** : filets d'encadrement de registre, enluminures géométriques, cachets de cire en médaillon.
- **Boss de citadelle** : Maître Aldebert Contreseing (§9).

### 7.2 Strate II : Carnace (« la corporation des barbiers-chirurgiens »)

- **En une phrase** : un peuple qui a voulu **clore la douleur** en la déclarant sainte. Ses saints guérisseurs soignaient par la saignée, et plus on souffrait, plus on était sauvé.
- **Cadrage de sensibilité** : la cible satirique est le **charlatanisme médical** et le corporatisme (barbiers-chirurgiens, saignées, pots d'apothicaire). Révision du 4 décembre 2026 : **plus aucun vocabulaire ecclésiastique** (ni saint, ni basilique, ni cloître, ni mère supérieure, ni reliquaire), pour ne heurter aucun public, en particulier latino-américain. Carnace est une **corporation**, pas une théocratie. Son emblème est un **couperet stylisé en forme de goutte**.
- **Forme de base** : le **crochet** (crocs de boucher, lancettes) et l'**arc brisé** (voûtes).
- **Palette** : sang séché `#5A1F24`, rose de lard `#D9A9A0`, marbre veiné `#E8DFC8`, or de corporation terni `#B08D3C`, fer froid `#3A3F45`.
- **Instrument signature** : chœur sans paroles (échantillons CC0), lancettes métalliques, grosse caisse étouffée comme un pouls.
- **Mutateurs (Loi résiduelle : « La guérison est une épreuve »)**, 2 au plus :
  1. **Saignée réglementaire** : tout soin inflige d'abord 50 % de sa valeur en dégâts, puis rend 150 % de sa valeur en régénération sur 2 tours. On ne soigne jamais en urgence ; on soigne à l'avance. La Rebouteuse y brille.
  2. **Lignes de découpe** (désactivable en Plongée tranquille) : le sol est peint de schémas de découpe en pointillés. Un coup porté depuis une case de ligne vers une cible sur la même ligne est toujours critique.
- **Zones** : Parvis des Lancettes, Hospice des Pansés, Halle aux Crochets, Réfectoire de la Diète, Cabinet des Dents, puis la citadelle **l’Amphithéâtre Saignant** (boss : la Doyenne Phlébotome).
- **Style gravé des cosmétiques** : planches anatomiques (stylisées, jamais réalistes), ex-voto, rinceaux de lancettes.

### 7.3 Strate III : Escompte (réserve, « la république qui emprunta à la marée »)

- **En une phrase** : un peuple qui a voulu **clore l'avenir** en le dépensant d'avance. Il a emprunté à la marée elle-même, et la marée a saisi la ville.
- **Forme de base** : le **coin** et la **pièce** (disques empilés, escaliers de colonnes).
- **Palette** : vert billet `#1E3B33`, or terni `#C6A15B`, papier-monnaie `#F0E9D8`, bordeaux de coffre `#7A2E3A`, gris bleu d'acier `#434A5C`.
- **Mutateurs (« Tout se paie plus tard »)** : **Dette différée** (les dégâts reçus sont payés au tour suivant ; on peut les **refinancer** sur une unité adjacente, alliée ou ennemie, avec 20 % d'intérêts) ; **Taux variable** (le coût en Souffle des sorts de dégâts varie de −1 à +1 selon un indicateur affiché, télégraphié un tour à l'avance) ; **Faillite** (un ennemi qui tombe avec une dette en cours explose en pièces et inflige sa dette à ses voisins).
- **Instrument signature** : caisse enregistreuse mécanique, cuivres graves, cliquetis de pièces.

### 7.4 Strate IV : le Levain (réserve, « la république qui fit lever la croûte terrestre »)

- **En une phrase** : un peuple de boulangers qui a voulu **clore la faim**. Il a ensemencé la terre elle-même, la croûte terrestre a levé, puis elle est retombée.
- **Forme de base** : la **bulle** et le **dôme**.
- **Palette** : croûte dorée `#E7C88F`, brun de four `#8B5A2B`, farine `#F5EEDF`, suie `#3D3A33`, braise `#C0603A`.
- **Mutateurs (« Tout ce qui repose lève »)** : **Levée** (toute case inoccupée pendant 2 tours monte d'un niveau, ce qui donne un terrain vivant) ; **Fermentation** (les buffs gagnent +1 par tour mais disparaissent au 3e, « trop levé, ça retombe ») ; **Fournée** (toutes les 4 tours, les cases marquées « four » brûlent ; télégraphe orange à motif de grille, jamais vermillon).
- **Instrument signature** : pétrin rythmique, accordéon, bulles d'eau.

### 7.5 Réserve de Strates (une ligne chacune, test du §5.3 passé)

| Nom | « Un peuple qui a voulu clore… » | Loi résiduelle (idée de mutateur) | Forme de base |
|---|---|---|---|
| **Le Cadastre** | …la géographie en mesurant tout | Une case n'existe que si un allié l'a vue au tour précédent | Triangle d'arpentage |
| **Les Dentellières de Fil-Clair** | …le vide en le brodant | Les lignes de vue passent par les « jours » de la dentelle (motif de trous) | Rosace |
| **La Chorale Muette** | …le bruit en interdisant la parole | Pas de chat en Plongée : pings seulement ; un ping coûte 1 Pas | Onde |
| **Le Lazaret** | …la contagion en isolant tout le monde | Deux alliés adjacents partagent leurs altérations | Cercle barré |
| **Les Horodateurs du Quai** | …l'attente en numérotant les files | L'ordre d'action ennemi est révélé, mais il est immuable | Ticket |
| **La Confiserie Royale** | …l'amertume en sucrant tout | Les cases de sel deviennent du sucre qui colle (immobilise 1 tour) | Spirale |

---

## 8. Bestiaire

Chaque créature est une **donnée** (stats, sorts, gambits) simulée avant d'être jouée (D9). Ses visuels suivent la règle « **forme de base + un accessoire narratif** ». Les silhouettes sont validées en noir plein à 48 px, et toute créature doit montrer **de quel côté elle regarde** (yeux, bec, pince), parce que le dos et la face comptent pour les critiques.

Légende : **T** = télégraphe (ce que l'ennemi annonce pour le tour suivant).

| # | Créature | Région | Silhouette (test 48 px) | Rôle | Comportement et télégraphe |
|---|---|---|---|---|---|
| 1 | **Crabe-Amphore** | Vasières | Demi-ovale d'amphore sur 6 pattes en éventail | Tank lent | T : pince adjacente qui **agrippe** (0 Pas pour la cible). Si son amphore est brisée (40 % des PV), il fuit à 2 cases par tour : dilemme poursuite ou ignorer |
| 2 | **Gobe-Laisse** | Vasières | Poisson debout sur ses nageoires, grosse bouche | Escarmoucheur | T : saut de 3 cases avec zone d'atterrissage visible ; s'enterre dans la vase (invulnérable 1 tour) s'il n'a pas bougé |
| 3 | **Goéland Saisisseur** | Vasières, Haute-Pile (événements) | Ailes en V, bec crochu, sacoche volée | Voleur | T : cible un porteur de consommable et vole une charge ; s'envole au 3e tour. Le Glaneur peut *Ramasser* ce qu'il lâche |
| 4 | **Bernard-Clocher** (mini-boss) | Vasières | Bernard-l'ermite logé dans un **clocher entier** | Contrôle de zone | T : **la cloche sonne dans 2 tours**, et toutes les cases en croix autour sont étourdissantes. On peut le retourner (Harpon plus Digue) pour exposer son abdomen (critique garanti) |
| 5 | **Brebis de Sel** | Lande | Nuage de laine anguleux, pattes fines | Troupeau | Se déplace en groupe de 3 à 5. À sa mort, la toison laisse 2 cases de **sel** (−1 Pas). T : charge en ligne si une brebis du groupe est touchée |
| 6 | **Ancre-Errante** | Lande | Grande ancre qui se traîne sur son jas, chaîne en queue | Contrôle | T : lance sa chaîne et attire la cible de 3 cases. Insensible au vent. Combo dangereux avec la marée |
| 7 | **Laissard** | Lande, Strates | Corvidé voûté, cou nu, plumes en haillons | Finisseur | Cible toujours l'unité aux PV les plus bas ; T indique sa cible deux tours à l'avance. Il frappe les Spectres, ce qui coupe leurs Murmures |
| 8 | **La Veuve des Ancres** (boss) | Lande | Silhouette en voile de deuil géante, couronne d'ancres suspendues | Boss de région | Phase 1 : elle lâche les ancres une à une (zones T à 2 tours). Phase 2 : elle « épouse » un personnage (lien : les dégâts qu'il subit sont doublés, sauf s'il reste adjacent à **un allié, quel qu'il soit** : humain, Repêché, Conserve ou Bocal). Boss du chapitre 4 du fil rouge : **jouable en solo** avec Repêchés, comme toute la progression principale. PEGI 16 : la Veuve a noyé ses sept maris, et chaque ancre porte un nom |
| 9 | **Gargouille de Gouttière** | Orgues | Bec-verseur de pierre, ailes courtes | Artillerie en hauteur | T : jet d'eau en arc qui **fait monter l'eau** d'un niveau sur la case visée |
| 10 | **Pendu de Palétuvier** | Mangrove | Silhouette verticale pendue par des racines, pieds qui frôlent l'eau | Piège | Immobile, invisible à plus de 2 cases. T : racines qui agrippent dans un rayon de 2. Tué, il libère un Repêché rare |
| 11 | **Clerc Gonflé** | Paraphie | Corps ballon de noyé, manches de lustrine, plume à l'oreille | Gêneur | À sa mort, il explose en **nuage d'encre** (3 cases qui bloquent la ligne de vue pendant 2 tours). T : visible même s'il meurt hors de son tour |
| 12 | **Sceau Vivant** | Paraphie | Grand tampon à manche, base ronde | Contrôle de terrain | T : tamponne une zone de 2×2 « SCELLÉ » (cases inutilisables tant qu'un joueur ne les a pas contresignées pour 1 Pas). Le texte « SCELLÉ » est dessiné par le code et traduit |
| 13 | **Liasse** | Paraphie | Essaim de feuillets mouillés en tourbillon | Nuisible | Se divise en 2 quand elle est touchée par un sort de zone ; se reforme si les morceaux sont adjacents. Il faut la frapper à cible unique |
| 14 | **Huissier de Fond** | Paraphie | Long manteau détrempé, chapeau haut, registre sous le bras | Voleur légal | Pratique la Saisie (mutateur). T : « saisie conservatoire » annoncée sur une cible un tour à l'avance. On l'**ancre** pour l'empêcher de fuir avec la relique |
| 15 | **Frère Saigneur** | Carnace | Silhouette encapuchonnée, deux lancettes en ciseaux | Soigneur ennemi | Soigne ses alliés selon la Saignée réglementaire : ils prennent des dégâts d'abord. Le tuer **avant** la régénération est un vrai choix |
| 16 | **Porc d’Apothicaire** | Carnace | Énorme porc portant un reliquaire sur le dos | Bélier | T : charge en ligne droite jusqu'au premier obstacle. Une digue l'arrête net (étourdi). La relique du dos est récupérable |
| 17 | **Maître Aldebert Contreseing** (boss de citadelle) | Paraphie | Notaire géant dont le corps est une **pile d'actes** reliés, une plume comme sceptre | Boss de 1 à 4 humains, Repêchés compris (versions récit, standard, prestige : 01 §5.14) | Phase 1 « Lecture de l'acte » : il annonce 3 clauses (3 télégraphes simultanés), et il faut en « faire annuler » une par contresignature de 2 personnages. Phase 2 « Codicille » : la marée monte d'une case par tour, et chaque clause non annulée scelle une case. Phase 3 « Dernière signature » : il tente de signer l'acte de propriété de la mer, et les 4 joueurs doivent occuper les 4 encriers |

**Gardiens de récolte** (D6) : à chaque marée, le gardien d'une ressource change de famille. La salicorne des Vasières est gardée par des Gobe-Laisse pendant la Décrue, puis par des Crabes-Amphores pendant la Remontée. Un bot écrit pour un gardien ne vaut rien contre le suivant. Pour l'art, le **même** squelette et 70 % des pièces sont réutilisés, et seuls l'accessoire et la palette changent.

---

## 9. Personnages clés

| Personnage | Rôle | Silhouette et signe distinctif | Fonction de design |
|---|---|---|---|
| **Mamie Godille** | Passeuse du bac, première rencontre | Petite, très large, une godille deux fois plus haute qu'elle, pipe éteinte | Tutoriel du monde ; accueille chaque joueur qui « s'échoue » ; lance la phrase de la promesse |
| **Gaspard Deux-Fois-Noyé** | Repêché mentor | Maigre, costume de poissonnier d'une époque inconnue, étiquette d'orteil (convention des Repêchés) | Tutoriel du combat et des Repêchés ; humour noir ; premier compagnon gratuit |
| **Ysolde Brague, Maîtresse de Marée** | Chef de la Capitainerie | Longue, raide, manteau à épaulettes en forme de vagues, **tampon DÉMENTI** à la ceinture | Voix des pronostics ; gardienne du secret du Code ; ni alliée ni ennemie |
| **Basile Formol, Conservateur** | Directeur du Musée | Rond, gants blancs, monocle à loupe, odeur de formol signalée par des bulles | Grimoire, fossiles, collections ; morbide et attachant |
| **Dame Rascasse** | Crieuse en chef de la Criée | Corpulente, voix énorme (signalée par des lignes de son dessinées), tablier à poches | Économie, Bulletin et Rapport de Marée ; explique les bandes de prix sans jargon |
| **Frère Reflux** | Chef des Assoiffés | Très grand, robe blanche craquelée de sel, lèvres gercées, toujours souriant | Antagoniste du fil rouge ; propose son aide ; ne combat jamais directement avant le chapitre final d'un arc |
| **Maître Étoupe** | Maître des Calfats | Barbe goudronnée en tresses, tonneau cabossé | Quêtes de classe Calfat |
| **Nell Ardillon** | Maîtresse des Haleuses | Borgne, cent cicatrices de corde aux avant-bras | Quêtes de classe Haleuse ; défis de précision |
| **Pochon** | Doyen des Glaneurs | Minuscule sous un sac gigantesque, dont on ne voit que les yeux | Quêtes de classe Glaneur ; il « trouve » toujours ce que le joueur a perdu |
| **Tante Ermeline** | Maîtresse des Saumuriers… **dans un bocal** | Une tête de vieille dame conservée, très bavarde, dans un bocal porté par son neveu | Quêtes de classe Saumurier ; ressort comique central ; donne la quête « Le bocal de famille » |

**Antagonistes de Strate** : chaque Strate a un « figé » principal, une figure de sa Loi qui refuse d'admettre que tout est fini (Maître Aldebert Contreseing pour la Paraphie, la Doyenne Phlébotome pour Carnace). On les combat, mais leurs dialogues les rendent tragiques : ils défendent un monde qui n'existe plus.

---

## 10. Narration

### 10.1 Trois couches narratives

| Couche | Ce qu'elle raconte | Qui l'écrit | Rythme | Format |
|---|---|---|---|---|
| **Le fil rouge permanent** « La Dernière Loi » | Le secret du Code de la Pile et les Assoiffés | L'auteur | Un chapitre par palier de 10 niveaux, puis un chapitre par Étale | Quêtes courtes, objets à lire, lieux qui changent |
| **Le récit de saison** (chaque Strate) | Une civilisation, sa Loi, ses figés, sa chute | L'auteur, sur un gabarit de Strate | Hebdomadaire pendant la Décrue (une zone, une révélation), final pendant la Remontée | Pages de registre trouvées, Repêchés qui parlent, citadelle |
| **L'histoire du serveur** | Ce que les joueurs ont fait | Les joueurs, dans des formes contraintes | Continu | Grimoire, fossiles, statues, bouteilles, Gazette de la Pile |

### 10.2 Le fil rouge « La Dernière Loi » (monde permanent)

**Livre I (niveaux 1-30) : complet à l'accès anticipé**, avec sa fin. Le Livre II (30-50) arrive avec les Orgues de Basalte et la Mangrove. Six **cinématiques gravées**, animées par le code à partir des planches de la bible, ponctuent le Livre I ; les moments clés sont **dits par des voix humaines** de la communauté (§13.4).

- **Chapitre 1, « Échoué »** (Vasières, 1-10). Le joueur se réveille dans la vase, couvert d'une fine pellicule de nacre. Mamie Godille le ramasse : « Encore un que la mer a rendu. » Est-il un Repêché ? Personne ne le dit. Il signe sa licence de Plongée (premier tampon de sa vie) et découvre la Corne avec Gaspard.
- **Chapitre 2, « Le registre du dessous »** (Vasières, 10-15, fin de la zone gratuite). Dans la crypte du clocher, le joueur trouve un registre qui mentionne la Pile, daté d'avant sa fondation. Cliffhanger : la dernière page est arrachée, et l'écriture ressemble à celle de la Capitainerie.
- **Chapitre 3, « Transhumance »** (Lande, 15-22). Les Bergers de Sel disparaissent, et les Assoiffés recrutent dans les bergeries. Frère Reflux apparaît, aimable, et rend un service au joueur, qui devra le payer plus tard. **Premier choix à conséquence** : le joueur se lie à l'une des trois institutions (Capitainerie, Musée, Confrérie des Repêchés), ce qui change ses alliés, deux quêtes et l'épilogue.
- **Chapitre 4, « La Veuve »** (Lande, 22-28). La Veuve des Ancres « garde » une page du Code. Boss de région, jouable en solo. **Deuxième choix à conséquence** : dans son repaire, trois Repêchés sont enchaînés aux ancres ; on ne peut en sauver qu'un avant que l'eau monte. Celui qu'on sauve rejoint l'escouade **pour toujours** ; les autres sont perdus pour ce personnage, et l'un d'eux réapparaît, changé, dans le Livre II.
- **Épilogue du Livre I, « Le Code »** (28-30). Révélation : le Code de la Pile existe, il est presque terminé, et la page arrachée du chapitre 2 est celle qui le clôt. Le joueur choisit de **brûler, cacher ou rendre** la page. Ce choix change son titre, ses alliés, l'ouverture de son Livre II et la réaction des PNJ ; il ne fracture jamais le monde partagé.
- **Livre II** (Orgues de Basalte et Mangrove des Pendus, 30-50). Les Orguistes entendent dans le vent la « voix » de la mer qui lit, puis les Pendards font la contrebande de pages du Code.
- **Révélations majeures** : une toutes les 2 Strates, écrites d'avance à partir de la vérité de design (§2.3). Exemples : les fondateurs de la Pile étaient des Repêchés (Strate 0 et I) ; la mer *rend* ce qu'on lui prend (Strates II et III).
- **Chaque Étale** ajoute un « amendement provisoire » public, choisi par le **Banc de la Pile** parmi trois options écrites par l'auteur (01 §10.5). Le fil rouge devient aussi la chronique du serveur.

### 10.3 Six quêtes exemples

1. **« Succession ouverte »** (Paraphie, Décrue semaine 2, cordée conseillée).
   - *Accroche* : Maître Prosper Liard, notaire repêché, veut récupérer son propre testament dans les Archives Inondées. Il doit prouver qu'il est mort pour être exonéré de l'impôt sur la fortune des vivants.
   - *Déroulé* : Plongée de 3 combats sous le mutateur Tamponnage. Au 2e combat, un Huissier de Fond « saisit » le testament (Saisie) ; il faut l'ancrer avant qu'il ne fuie.
   - *Chute* : le testament lègue tout « à la mer ». Liard pâlit, si c'est possible pour un noyé. Récompense : Sel et un cosmétique gravé « filet de registre ».
2. **« Le bocal de famille »** (quête de classe Saumurier, niveau 12).
   - *Accroche* : Tante Ermeline veut un bocal plus grand, « avec vue ».
   - *Déroulé* : récupérer du verre de clocher (Bernard-Clocher), de la saumure de qualité (Vasiers) et un couvercle digne de ce nom (Criée).
   - *Chute* : le nouveau bocal a vue… sur la Capitainerie, et Ermeline commence à espionner Ysolde Brague. Point d'entrée vers le fil rouge.
3. **« Contre-expertise »** (Capitainerie, chaque Décrue).
   - *Accroche* : la Capitainerie publie un pronostic (« 71 % : la Liasse géante ne sera pas vaincue avant jeudi »).
   - *Déroulé* : objectif communautaire. Si le pronostic est contredit, la Capitainerie appose publiquement le **tampon DÉMENTI** sur son propre panneau, et tous les participants reçoivent le titre « Démenteur de la semaine ». C'est l'objectif collectif hebdomadaire.
   - *Chute* : Ysolde Brague signe le démenti avec un plaisir mal dissimulé.
4. **« Première brasse »** (Passeurs, toute l'année).
   - *Accroche* : un vétéran accepte d'accompagner un novice dans sa première Plongée profonde.
   - *Déroulé* : la Plongée n'est validée que si le novice survit et que les deux votent ensemble au Treuil.
   - *Chute* : le vétéran gagne de la Nacre et un titre ; le novice reçoit un « certificat de baptême » cosmétique signé du nom de son Passeur (texte assemblé par gabarit).
5. **« Inventaire de Décrue »** (quête hebdomadaire de Strate, facultative, cumulable 3 semaines).
   - *Accroche* : le Musée veut un spécimen de chaque créature de la zone découverte cette semaine.
   - *Déroulé* : on « fiche » une créature en la battant avec une condition (de dos, en hauteur, dans l'eau).
   - *Chute* : la planche du bestiaire de la Strate se remplit au Musée, avec le nom du premier ficheur. Jamais quotidienne, jamais perdue (D7).
6. **« Ne buvez pas l'eau »** (événement Assoiffés, Remontée semaine 9).
   - *Accroche* : des Assoiffés sabotent les digues du camp avancé pour accélérer la Remontée.
   - *Déroulé* : défense coopérative à 4 sur la ligne d'eau, où les Calfats sont rois.
   - *Chute* : si les joueurs tiennent, le camp gagne un tour de marée (24 h) dans le pronostic, publiquement crédité à la cordée.

### 10.4 Calendrier des événements (cycle de Strate type)

| Moment | Événement | Mise en scène visuelle et sonore |
|---|---|---|
| J-30 | Annonce datée « La mer se retire le … » | Carte gravée animée, ligne d'eau qui tremble ; teaser de 15 s |
| Jour 1, 20 h CET (16 h à São Paulo, 13 h à Mexico) | **Première Décrue** : tout le monde plonge le même jour | La mer recule sur la carte, puis fondu de la gravure vers le décor peint ; la cloche de la Capitainerie sonne 7 coups |
| Chaque jeudi à 20 h (Paris), semaines 2 à 7, cérémonie rejouée à 20 h (Brasília) | Une zone se découvre | La palette globale passe d'un cran plus chaud et plus sec (LUT hebdomadaire, §11.5) |
| Semaine 4 | **Seconde vague** animée par un créateur, Courant porteur (XP ×2 sous la médiane) | Bannières sur le bac, chant de quai |
| Semaine 8 | **Début de la Remontée** | Grade de couleur qui refroidit ; le motif musical passe sous filtre « sous l'eau » ; les zones extérieures se couvrent de lavis bleu |
| Semaines 8 à 10 | Pronostic public de la chute de la citadelle, tampons DÉMENTI | Panneau de la Capitainerie en direct |
| Fin de semaine 10 | **Conversion** : le Lest devient acquis permanents | La croûte de sel de chaque objet se fend et révèle sa nacre (animation de 3 s, rejouable au Musée) |
| Étale (1 à 4 semaines) | Fête de l'Étale, Joutes, Échos, Nuit des Bouteilles, inauguration de la statue | Haute-Pile pavoisée, nouvelle architecture vissée sur la Pile |

### 10.5 L'histoire écrite par les joueurs

- **Grimoire canonique** : le premier à découvrir une combinaison mutateur × relique lui donne un nom, choisi dans une **liste de fragments** (adjectif + nom + complément, environ 3 000 fragments traduits dans les trois langues). On évite ainsi la modération de texte libre et les problèmes de traduction. Exemple : « La Clause Mouillée du Saumurier Pressé ».
- **Fossiles** : chaque joueur expose au Musée le replay de sa meilleure Plongée. Le rendu reprend le style de la Strate, gravé et nacré.
- **Statues** : la Compagnie qui abat le boss de citadelle a sa statue en sel compressé, gainée de nacre à la conversion. Les membres sont reconnaissables à leur silhouette et à leurs couleurs, parce que la statue est générée par le code à partir de leurs personnages, pas par l'IA.
- **Bouteilles à la mer** : en fin de Strate, chaque joueur peut écrire un message **à gabarits** (« Méfie-toi de… », « Ici, j'ai perdu… », « Essaie… avec… ») plus un nom de lieu et un nom de joueur. Les messages se retrouvent dans la Strate suivante. Avec des gabarits, ils sont traduisibles automatiquement et modérables par simple liste.
- **La Gazette de la Pile** (après la 1.0, budget horaire oblige ; 03 §12.1) : 300 mots par mois, écrits par l’auteur (pas par un agent), qui racontent trois exploits réels du serveur. C'est du temps humain incompressible, environ 1 h par semaine, et une signature d'auteur.
- **L'amendement provisoire** : à chaque Étale, l'auteur écrit un article du Code de la Pile inspiré d'un fait de joueurs. Exemple : « Art. 17 bis : il est interdit de doubler au Treuil plus de neuf fois de suite, en mémoire de la Compagnie des Ongles Noirs. »

### 10.6 Ce que la narration ne fait pas

- Elle ne s'appuie sur aucune cinématique longue ni aucun doublage intégral : six cinématiques gravées courtes (30 à 90 s) et des voix humaines sur les moments clés seulement.
- Elle ne fait aucun choix narratif qui divise le **serveur** en camps ; les choix changent **le personnage** (alliés, Repêchés, titres, quêtes).
- Elle n'utilise aucun texte généré à l'exécution et aucun PNJ conversationnel sous LLM. Cela évite l'obligation d'information de l'art. 50 de l'AI Act ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.5) et le rejet d'une IA mise en vitrine ([SELECTION](../SELECTION.md), c3 écarté).
- Elle ne raconte pas la vérité sur la Grande Eau d'un seul coup : elle la livre par **révélations majeures, une toutes les deux Strates**. Le mystère avance, il ne stagne pas.

---

## 11. Bible artistique : la Carte marine peinte (voie hybride)

### 11.1 Principe et cinq règles d'or

> **L'IA fournit la matière, le code impose la forme.** Aucun pixel généré n'est montré brut. Tout passe par la quantification de palette, le shader d'encre et le linter. ([génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md) §2 et patterns ; [SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md) D8)

1. **Lisibilité avant richesse.** La vue tactique est de première classe et n'est jamais retirée. La beauté vit dans les fonds peints et dans le cadre, le plateau de jeu reste clair (loi 10).
2. **La silhouette est sacrée.** Chaque classe et chaque créature passe le test en noir plein à 48 px. Il n'y a jamais de gabarit unique visible ([YouTube DA](../../etude/07-youtube/direction-artistique.md), TL;DR 1).
3. **Une palette par lieu, verrouillée** : 5 teintes, plus l'encre, le papier et la Nacre. Les couleurs de gameplay sont **réservées** et n'apparaissent jamais dans le décor.
4. **Seul ce qui reste brille.** La Nacre (irisation) est **exclusivement** réservée aux acquis permanents, aux monuments, au Musée et aux citadelles-îles. Le temporaire est mat et croûté de sel.
5. **L'eau est le personnage principal.** Le niveau d'eau est une donnée affichée partout, en temps réel, par le code.

### 11.2 Palettes (codes hex)

#### Constantes globales (tous lieux)

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Encre | Encre indigo | `#1B1A22` | Contours, hachures, texte |
| Papier | Vélin | `#EFE6D2` | Fond d'UI, grain papier, fiches |
| Ombre teintée | Indigo d'ombre | `#2B2D4A` | Multiplié à 35 % dans les ombres |
| Eau profonde | Grande Eau | `#1F4E5F` | Mer, zones noyées |
| Eau médiane | Bleu noyé | `#3E8A8C` | Eau peu profonde |
| Écume | Écume | `#DCEBE4` | Ligne de rivage, crêtes |
| Sel | Blanc de sel | `#F7F4EC` | Croûte du Lest, cases de sel |
| **Nacre (accent)** | Nacre | `#F3EEF8`, dégradé irisé `#F3EEF8` → `#CFE3EA` → `#E8D3E6` | **Uniquement le permanent** : rendu par shader (angle de vue et temps), jamais peint dans une image générée |

#### Couleurs de gameplay réservées (interdites dans tout décor, linter bloquant)

| Signal | Couleur | Hex | Redondance obligatoire (daltonisme) |
|---|---|---|---|
| Intention ennemie (télégraphe) | Vermillon | `#E0492F` | **Hachures diagonales** à 45° + icône du type d'effet + pulsation lente (≤ 1 Hz) |
| Allié / réservation de case | Cobalt | `#2F6FD6` | **Pointillés** + initiale du joueur |
| Marée à venir | Cyan de marée | `#38B6C9` | **Ligne ondulée** tiretée + compte à rebours en tours |
| Zone bénéfique | Vert d'algue | `#3FAE6A` | **Cercles concentriques** |
| Sel ou ralentissement | Blanc de sel + encre | `#F7F4EC` / `#1B1A22` | **Quadrillage** croisé |
| Danger d'environnement non ennemi (four, chute) | Orange braise | `#E8902E` | **Grille** + icône |

**Règle de saturation** : dans la couche décor des scènes de combat, aucune teinte ne dépasse **55 % de saturation** (OKLCh, chroma ≤ 0,12). Les signaux de gameplay sont à **≥ 70 %**. Le linter refuse tout asset de décor qui franchit le seuil.

#### Palettes de lieux (5 teintes chacune)

| Lieu | Dominante | Secondaire | Ombre locale | Lumière | Accent local |
|---|---|---|---|---|---|
| Haute-Pile | Bois goudronné `#3B2A24` | Ocre de quai `#C08A3E` | Vert-de-gris `#6E8F7E` | Toile de voile `#E4D8BC` | Rouge vareuse `#A6402F` |
| Bas-Pile | Bleu noyé `#3E8A8C` | Bois pourri `#4A3F35` | Vase `#2F3A3A` | Écume `#DCEBE4` | Lanterne `#D9A441` |
| Vasières | Vase `#5B5A4A` | Sable mouillé `#9C8E62` | Chenal `#4F6B6A` | Ciel de vase `#D8D2C0` | Paille `#C9B98A` |
| Lande aux Ancres | Bruyère `#6B4A6E` | Herbe rase `#7C8A4E` | Granite `#55585E` | Ciel gris `#A7B3B8` | Rouille d'ancre `#9E4E2B` |
| Orgues de Basalte | Basalte `#2E3138` | Lichen `#B5A642` | Bleu d'abîme `#26404A` | Embruns `#CFE0E3` | Tuile `#B5603F` |
| Mangrove des Pendus | Nuit verte `#24343A` | Feuillage `#3F5E4B` | Eau opaque `#1E2B2A` | Mousse claire `#C7C2A0` | Lanterne verte `#8AA37B` |
| La Salière | Sel `#F7F4EC` | Ocre pâle `#E3D3B0` | Ombre bleue `#9FB3C2` | Blanc chaud `#FFF9EE` | Mirage `#B8A3C9` |
| Paraphie | Encre ferro-gallique `#2B2340` | Vélin jauni `#E2D3A8` | Ardoise `#6F7480` | Vélin clair `#F0E6C6` | Cire `#8E2A2E` / bronze `#5E7A5A` |
| Carnace | Sang séché `#5A1F24` | Marbre `#E8DFC8` | Fer froid `#3A3F45` | Rose de lard `#D9A9A0` | Or terni `#B08D3C` |
| Escompte | Vert billet `#1E3B33` | Papier-monnaie `#F0E9D8` | Acier `#434A5C` | Or clair `#E2C98A` | Bordeaux `#7A2E3A` |
| Levain | Croûte `#E7C88F` | Brun de four `#8B5A2B` | Suie `#3D3A33` | Farine `#F5EEDF` | Braise désaturée `#B86A48` |

Note : la Paraphie a six entrées, parce que le bronze et la cire se partagent le rôle d'accent selon la zone (cire dans les Greffes, bronze dans la Chancellerie). La règle reste « 5 teintes visibles à la fois ».

**Règle de quantification** : chaque image générée est projetée en **OKLab** sur la palette de son lieu (5 teintes + encre + papier + ombre teintée, soit 8 couleurs). Le tramage ordonné (Bayer 4×4) n'est autorisé qu'entre **deux teintes adjacentes en luminance**. Les dégradés deviennent des aplats tramés, comme sur une gravure coloriée.

### 11.3 Formes et silhouettes

- **Grammaire par lieu** : Haute-Pile = verticales empilées, porte-à-faux, obliques de cordages ; Vasières = horizontales molles ; Lande = verticales rigides (ancres) sur horizon bas ; Paraphie = rectangles et disques ; Carnace = crochets et arcs brisés ; Escompte = coins et piles de disques ; Levain = bulles et dômes.
- **Personnages** : environ **4 têtes de haut** (tête = 1/4 de la hauteur), ce qui correspond au ratio que la communauté réclamait pour des personnages petits à l'écran. On évite le chibi et la grosse tête, rejetés comme « enfantins » par un public de 35 ans ([YouTube DA](../../etude/07-youtube/direction-artistique.md), leçon 2).
- **Une forme signature par classe** (tonneau, diagonale, ovale du sac, bocal translucide), placée dans une **zone sacrée** du rig qu'aucun cosmétique ne peut masquer.
- **Créatures** : forme de base simple + **un** accessoire narratif (amphore, clocher, reliquaire, registre). La direction du regard doit être lisible.
- **Proportions monstrueuses** : 3 tailles normalisées (1 case, 2×2, 3×3). Les boss dépassent du plateau et débordent dans le cadre peint, ce qui est spectaculaire sans gêner la grille.

### 11.4 Lignes et encre

- **Contour extérieur** des personnages : 3 px à 1x (1080p), 2 px pour les créatures d'une case vues de loin, 4 px pour les boss. **L'épaisseur varie** de ±30 % selon l'orientation par rapport à la lumière : plus épais côté ombre, comme un trait de burin.
- **Traits intérieurs** : 1,5 px, d'encre indigo à 70 % d'opacité.
- **Hachures** : générées par le shader selon la luminance (3 seuils) et **ancrées au monde**, pas à l'écran, pour éviter l'effet de « grouillement » quand la caméra bouge :
  - luminance de 0,55 à 0,7 : hachures simples à 45° ;
  - de 0,35 à 0,55 : croisées à 45° et 135° ;
  - sous 0,35 : croisées denses + trait horizontal.
- **Texte dans l'image** : interdit dans toute image générée. Tous les lettrages (cartouches, tampons « SCELLÉ », étiquettes) sont posés par le code, en police libre, et traduits.

### 11.5 Lumière, eau et matières

- **Lumière clé** fixe depuis le haut à gauche (azimut de 10 h 30, élévation de 45°) pour tout le jeu. Les ombres sont teintées indigo (`#2B2D4A`, multiplication à 35 %). Il n'y a pas de cycle jour-nuit sur le plateau, pour la lisibilité. Le cycle vit dans les fonds peints du hub.
- **Grade de marée** : une LUT globale par semaine de Strate. Pendant la Décrue, chaque semaine ajoute +3 % de chaleur et −2 % de bleu ; pendant la Remontée, la tendance s'inverse plus vite (−6 % par semaine). Le joueur **sent** la saison sans lire un chiffre.
- **Eau** : masque de hauteur par tuile, avec un uniforme `waterLevel`. Les cases sous l'eau reçoivent une teinte `#3E8A8C` à 45 %, des caustiques animées et une ondulation du contour. La ligne d'écume est calculée par champ de distance (SDF) au rivage. Pas de maillage dynamique (brief §4).
- **Nacre** : shader d'iridescence (interférence en couche mince approchée, fonction de l'angle et du temps) appliqué à un **masque** que seuls les acquis permanents portent. Elle n'est jamais présente dans une image générée : c'est la signature du code.
- **Sel** : texture de croûte cristalline (base générée, quantifiée) en surimpression mate. Elle est portée par tout le Lest, et c'est elle qui se fend à la conversion.
- **Matières générées** (pierre noyée, bois goudronné, corail, sel, vase, cire) : tuiles sans couture, quantifiées, utilisées **sous** l'encre et les hachures, jamais seules.

### 11.6 Caméra et perspective

- **Plateau** : projection isométrique 2:1 (dimétrique, 26,565°). Tuile de base de **128 × 64 px à 1x**, plateaux de 12 × 12 à 18 × 18 cases. Élévation : un niveau = 24 px.
- **Trois zooms** :
  1. **Tactique** (plateau entier, personnages de 48 à 64 px) ;
  2. **Standard** (personnages d'environ 110 px) ;
  3. **Contemplation**, hors combat, jusqu'à 1,5x.
  Le test de silhouette se fait au zoom tactique.
- **Le cadre peint** : chaque plateau est une « île » posée dans une scène peinte (fond généré) en **3 à 5 couches de parallaxe**. Au début du combat, la **mise au point** fait passer les fonds à 65 % de luminosité, avec un flou de 2 px et une désaturation de 20 %. Le plateau ressort comme une gravure sur une peinture.
- **Mode tactique pur** : vue de dessus orthographique, monochrome encre sur vélin, avec motifs de gameplay seuls. Il est accessible à tout moment par une touche et par l'option « toujours ». Le retrait d'un tel mode a fait partir un joueur daltonien et myope de Dofus (630 likes, [segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)).
- **Carte du monde** : vue verticale gravée (carte marine), où la ligne d'eau est la seule animation permanente.

### 11.7 Personnages : rig, équipement, Repêchés, Spectre

- **Fabrication** (voie hybride resserrée) : planches de référence générées (face, dos, profil, ¾) qui servent **uniquement de référence** → **redessin** par agents en **pièces SVG** nommées (tête, torse, bras haut et bas, mains, jambes, pieds, accessoire signature, et pour la tenue : coiffe, col, plastron, ceinture, bottes, cape), avec recouvrements arrondis aux articulations et mains SVG maison → **rig TypeScript maison** en JSON (os 2D, slots, skins, événements), compatible avec un sous-ensemble du format Spine → rastérisation en atlas 1x et 2x au build. **Aucun pixel généré ne reste sur un personnage ou une créature.** Si le redessin SVG échoue au spike S2 (personnage rigué jugé moins bon que la planche), bascule immédiate des personnages sur la voie 3D → sprites de l'étude (meilleure note, 8,0/10) ou sur la voie code de P1, sans attendre un second échec.
- **Un gabarit par classe à l'accès anticipé** (morphologie unique tous genres, pieds et posture propres à chaque classe), un second gabarit après la 1.0 si la production le permet : la combinatoire des cosmétiques reste maîtrisable (§14.5).
- **Animations par classe** (MVP) : attente signature, marche (2 directions dessinées, 4 par miroir), 3 archétypes de lancer (contact, tir, zone), coup reçu, KO → Spectre, victoire, 3 emotes. **Procédural secondaire** : respiration (0,25 Hz, amplitude de 2 %), écrasement et étirement à l'impact (0,9/1,1 pendant 120 ms), retard de ressort sur les pièces lourdes (le **liquide du bocal du Saumurier** clapote avec un ressort amorti : signature gratuite), anticipation de 2 images avant chaque coup.
- **Équipement visible par calques** : 6 slots cosmétiques (coiffe, col, plastron, ceinture, bottes, cape) + l'arme. L'accessoire signature de classe se **restyle** (tonneau gravé, harpon nacré) mais ne se **masque** jamais. Option « masquer les cosmétiques des autres » : 84 % des joueurs de RS3 veulent pouvoir masquer, 63 % jugent les cosmétiques hors univers anti-immersifs ([ce que veulent les joueurs](../../etude/00-synthese/ce-que-veulent-les-joueurs.md)).
- **Couleurs personnalisables** (révision du 4 décembre 2026) : 3 zones (tissu, cuir, métal), **nuancier libre** quantifié sur la palette globale du jeu (64 teintes, toutes compatibles avec le shader et les règles de saturation), plus des **teintures rares gagnées en jeu** (la **teinture de Nacre**, irisée par shader, est la teinture de prestige, réservée aux exploits). Option « masquer les apparences des autres ». Le choix du joueur prime : il n'y a **plus de réharmonisation automatique** des couleurs au lieu (seul le grade de marée global s'applique).
- **Cosmétiques de Strate** : ils gardent leur **motif gravé** d'époque (filet de registre, rinceaux de lancettes) et prennent les couleurs choisies par le joueur, avec le liseré nacré. Pour maîtriser la production, ce sont des **calques génériques** communs à toutes les classes (coiffe, col, cape, ornement d'arme), recolorés par le code : un cosmétique = 1 calque × 7 classes, pas 7 dessins.
- **Repêchés** : peau bleutée désaturée, algues aux articulations, **étiquette d'orteil** (ou de poignet) visible au zoom standard. Ils ne portent **jamais** d'outline cobalt d'allié humain, mais un outline bleu noyé `#3E8A8C`. On distingue toujours d'un coup d'œil un humain d'un PNJ, ce qui compte pour le classement Cordée et pour l'honnêteté sociale.
- **Spectre** (personnage à terre qui continue de jouer) : le shader **retire les aplats** et ne garde que l'encre et les hachures. Le personnage devient sa propre gravure, avec des bulles qui montent. Les Murmures sont de petites bulles iconographiques. C'est distinct des « Ombres » noir et or de P1.

### 11.8 Lisibilité en combat : règles chiffrées

| Règle | Seuil | Vérification |
|---|---|---|
| Contraste télégraphe / sol | ≥ 3:1 (luminance relative, critère WCAG non textuel) | Linter sur chaque tuile × chaque signal |
| Contraste personnage / décor après mise au point | ≥ 2,5:1 | Rendu automatique de 20 plateaux types |
| Distinction des signaux en vision daltonienne (deutéranopie, protanopie, tritanopie simulées) | ΔE2000 ≥ 20 **ou** motif différent | Linter (simulation Machado 2009) |
| Durée d'un effet de sort | ≤ 600 ms, ≤ 3 couches de VFX | Données de sort |
| Particules au-dessus des télégraphes | Interdit (les VFX passent **sous** la couche de télégraphe) | Ordre de rendu fixe |
| Clignotement | ≤ 3 Hz partout ; caustiques ≤ 1 Hz | Linter d'animation |
| Silhouettes de classe | IoU entre silhouettes noires de classes différentes ≤ 0,75 à 48 px ; reconnaissance ≥ 90 % sur 20 testeurs | Script + test humain (spike S2) |
| Texte d'UI | Corps ≥ 14 px à 1080p, interligne ≥ 1,4 | Revue d'UI |
| Taille de l'eau | La montée est **toujours** annoncée N tours avant, avec ligne ondulée et compteur | Règle de données |

### 11.9 Interface

- **Principe** : un « carnet de bord » de vélin et d'encre, mais **hiérarchisé comme un outil**, avec la stat d'abord ([YouTube DA](../../etude/07-youtube/direction-artistique.md), leçon 8). L'interface est en DOM (HTML/CSS), nette à toute résolution, thémable, avec une taille de texte réglable de 80 à 150 %.
- **Typographies** (licences libres OFL, à vérifier) : titres dans une **didone ou une gravure historique** libre ; corps de texte en **Atkinson Hyperlegible** (conçue pour la lisibilité) ; chiffres tabulaires pour les PV et le Sel.
- **Iconographie maison** (aucune reprise des codes du genre) : **Souffle = 6 à 8 bulles** cyan pâle qui se vident (une par point, plafond 8) ; **Pas = empreintes dans le sable mouillé**, ocre, qui s'effacent ; PV = **jauge de flottaison** (ligne de flottaison sur une coque) ; Lest = **pierre à corde** ; réserve de temps = **sablier de sel**. Toutes les icônes sont en SVG écrit et vérifié par le code.
- **Pings sans langue** (greffe c2) : 12 pictogrammes gravés (« ici », « attention », « je prends », « besoin de digue », « harponne ça », « on double », « on remonte », etc.), chacun avec un son court distinct.

**Écran de combat (zoom standard, 1920 × 1080), maquette :**

```
┌──────────────────────────────────────────────────────────────────────────┐
│ [Marée ≈≈≈ +1 case dans 2 tours]   PHASE D'ÉQUIPE  [sablier] 25s │ réserve 75s │  ← bandeau de marée et chrono
│ ┌────────┐                                              ┌──────────────┐ │
│ │Cordée  │      fond peint (parallaxe, flou, -35 %)     │ Intentions   │ │
│ │♦ Ana   │        ◇◇◇◇◇◇◇◇◇◇◇◇◇◇  plateau iso 14×14       │ ennemies     │ │
│ │♦ Tiago │       ◇◇◇▨▨◇◇◇◇◇◇◇◇◇  ▨ = télégraphe vermillon │ (liste       │ │
│ │♦ Lucía │      ◇◇◇◇▨▨◇◇◇◇~~~~◇◇  ~ = marée à venir (cyan)│ triée par    │ │
│ │☐ Gaspard│     ◇◇◇◇◇◇◇◇◇◇~~~~◇◇  · = réservation cobalt │ ordre)       │ │
│ │ (Repêché)│                                             └──────────────┘ │
│ └────────┘                                                                │
│ [12 pings]                                     [Mode tactique : T]        │
│ ┌──────────────────────────────────────────────────────────────────────┐  │
│ │ ○○○ Souffle 6/6   ooo Pas 3/3  │ [1][2][3][4][5][6][7][8] sorts │ [Lest] │  │
│ │ ▬▬▬▬▬▬▬▬ flottaison 118/140     │  Tampons ▣▣▣ (mutateur Paraphie)       │  │
│ └──────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

Les losanges ♦ marquent les humains (outline cobalt) et le carré ☐ le Repêché (outline bleu noyé, étiquette). Les pictogrammes de cette maquette sont des repères de mise en page : l'interface réelle utilise les icônes SVG maison.

**Autres écrans clés** :
- **Le Treuil** (fin d'étage de Plongée) : deux leviers gravés, « Doubler » (la prime de profondeur s'affiche en Sel, seule chose en jeu) et « Remonter ». Les votes des 4 cordiers apparaissent comme des nœuds sur un câble. Une égalité vaut « remonter » : on ne force jamais la prudence des autres.
- **La Carte gravée de Strate** : vue du dessus, ligne d'eau animée, zones datées (« découverte le 12 mars »), pronostic de la Capitainerie en cartouche, densité de joueurs par zone en points de lanterne.
- **La Fiche de fabrication** (clic droit sur n'importe quel asset → « Comment c'est fait ») : vignette de la base générée, étapes de retravail (avant et après), modèle, date, commit et signature de l'auteur (§12.6).
- **Le Musée** : vitrines de fossiles jouables, planches du bestiaire remplies par les joueurs, Grimoire.

### 11.10 Références stylistiques génériques (non protégées)

On n'utilise que des **traditions** et des **techniques**, jamais un artiste, un studio ni une œuvre identifiable. Ces termes peuvent figurer dans les prompts.

| Référence | Ce qu'on en prend |
|---|---|
| Cartes marines anciennes et portulans | Lignes de rhumb, roses des vents, cartouches, côtes hachurées |
| Gravure en taille-douce (eau-forte, burin) | Trait d'épaisseur variable, hachures croisées pour les valeurs |
| Planches naturalistes du XIXe siècle | Bestiaire en planche, échelle graduée, vues multiples |
| Scrimshaw (gravure de marins sur os ou dent) | Trait fin encré sur fond crème, motifs marins |
| Ex-voto marins (tableaux de naufrage peints en remerciement) | Naïveté dramatique, ciels chargés, humour noir involontaire |
| Étiquettes de bocaux d'apothicaire et de conserverie | Cartouches, filets, typographie d'étiquette (posée par le code) |
| Affiches lithographiques de compagnies maritimes (1890-1930) | Aplats francs, cadrages, ciels en dégradé tramé |
| Registres notariaux, papiers timbrés, cachets de cire | Paraphie : filets, sceaux, écritures en colonnes |
| Lavis d'encre et aquarelle de carnet de voyage | Fonds peints, eau, profondeur atmosphérique |

### 11.11 À éviter (liste bloquante, reprise dans le linter de prompts)

- **Tout nom d'artiste, de studio, de film, de jeu ou de franchise** dans un prompt, y compris « in the style of » et les adjectifs dérivés de noms propres. Le précédent des cartes « façon Ghibli » de BO7 (note utilisateurs 1,5) suffit ([perception IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md)).
- Le rendu photoréaliste, « painterly brillant » générique, plastique, aérographe ou « render 3D ». Ce sont les signatures IA les plus reconnues ([génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md), À éviter).
- L'éclairage violet ou néon (« l'éclairage violet trahit déjà la direction », 282 likes).
- Chibi, grosses têtes, yeux d'anime.
- **Les clichés pirates** (pavillon à tête de mort, tricorne, perroquet, jambe de bois, coffre au trésor) : territoire d'autres jeux, et c'est « générique ».
- **Les clichés d'horreur cosmique** (tentacules, cultistes encapuchonnés devant une idole marine, yeux multiples) : proximité avec des jeux marins existants et avec le mythe de l'Atlantide. Notre sombre est administratif.
- Les sirènes, tritons, krakens et Atlantide nommée.
- Les codes visuels d'Ankama : PA en étoile bleue, PM en botte verte, timeline d'initiative à portraits, cases de portée bleu et rouge pleines, œufs reliques, nations divines au nombre de douze ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.1).
- Tout texte, chiffre ou logo dans une image générée (il serait illisible ou faux).
- Les mains générées : toutes les mains sont des pièces SVG du rig.
- Les captures d'écran de jeux existants comme images de référence (img2img, IP-Adapter, LoRA) : interdit absolu ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.6).

---

## 12. Pipeline d'assets hybride (solo + agents)

> **Voie hybride resserrée (révision du 4 décembre 2026).** Pour répondre au rejet mesuré des images générées dans un jeu payant (voix des joueurs, signal 8) et au style « BD encrée propre » reconnaissable des modèles actuels, la génération est limitée à **trois familles** : fonds lointains (couches arrière de parallaxe), matières sans couture, et planches de **référence** à redessiner. **Personnages, créatures, plateau, props de premier plan, interface, icônes, lettrage, Nacre et key art finale sont faits par le code** (SVG écrit ou redessiné par agents, rigs, shader). Les tableaux ci-dessous restent valables pour ces trois familles ; les lignes « pièces vectorielles générées », « cosmétiques générés », « props » et « reliques » passent en redessin par agents (coût de génération réduit d'environ 40 %, coût en sessions accru, à mesurer en S2). Aucune image n'est publiée avant que le shader soit prouvé en moteur.


### 12.1 Architecture

```
  BIBLE EXÉCUTABLE (repo /art)
  tokens.json (palettes, seuils) · silhouettes.json · prompts/ (préfixes, négatifs) · linter/
          │
          ▼
  ① EXPLORATION ─── Z-Image Turbo (brouillons) · Nano Banana 2.1 (multi-références)
          │   sélection HUMAINE (planche contact, 30 s par image)
          ▼
  ② BASES GÉNÉRÉES ── LoRA de style par famille (Z-Image trainer) · Recraft Styles (vectoriel)
          │                · Seedream 5.5 (PNG transparent) · Z-Image tiling (matières)
          ▼
  ③ NORMALISATION CODE ── détourage · segmentation (SAM 3) · vectorisation · quantification OKLab
          │                 · recadrage sur ligne de base · découpe en pièces nommées (agent vision)
          ▼
  ④ ASSEMBLAGE CODE ── rig TS (JSON) · animation procédurale · parallaxe · atlas 1x/2x
          │
          ▼
  ⑤ LINTER D'ART (12 règles, bloquant) ──✗──► retour à ② ou ③
          │ ✓
          ▼
  ⑥ REVUE HUMAINE EN LOT ── galerie : accepter / rejeter / annoter (signature)
          │
          ▼
  ⑦ FICHE DE FABRICATION ── JSON de provenance + vignettes avant/après → jeu + site
          │
          ▼
  ⑧ RUNTIME ── PixiJS v8 · shader unique (quantif. légère, encre, hachures, eau, nacre)
```

### 12.2 Matrice des outils et modèles

Prix catalogue relevés dans l'étude (décembre 2026, [génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md) §1 à §8). Les licences sont à revérifier dans une **matrice de licences par endpoint** avant toute production (À faire n° 9 de l'étude).

| Usage | Endpoint fal | Prix catalogue | Licence et conditions (étude) | Statut |
|---|---|---|---|---|
| Brouillons, moodboards | `fal-ai/z-image/turbo` | 0,005 $/MP | Z-Image Apache 2.0 (vérifier le LICENSE complet) | **Retenu** |
| Style maison par famille | `fal-ai/z-image-trainer` → `z-image/turbo/lora` | 0,00226 $/step ; inférence 0,0085 $/MP | Apache 2.0 | **Retenu** (cœur de la cohérence) |
| Matières sans couture | `fal-ai/z-image/turbo/tiling` (+ LoRA) | 0,02 à 0,025 $/MP | Apache 2.0 | **Retenu** |
| Planches de référence multi-références | `google/nano-banana-2.1` (+ `/edit`) | ≈ 0,047 $/image 1K | Google ne revendique rien ; **18 ans et plus** ; services payants dans l'EEE ; via fal, c'est le contrat fal qui s'applique en premier ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.3) | **Retenu**, avec vérification de la clause d'âge (§14.2) |
| Fonds peints grand format | `blackforestlabs/flux-3/text-to-image` | 0,048 $/image | À vérifier dans la matrice | Retenu sous réserve |
| Props et reliques sur fond transparent | `bytedance/seedream/v5.5/text-to-image` (+ `/edit`) | 0,03 $/unité | À vérifier dans la matrice | Retenu sous réserve |
| Pièces vectorielles, icônes | `recraft/v4/style/text-to-vector` | 0,05 $ (pro 0,12 $) | Payant : propriété de l'utilisateur ; **entraînement sur nos assets activé par défaut, à désactiver** ; gratuit : propriété de Recraft | **Retenu** (plan payant uniquement, opt-out activé) |
| Vectorisation | `recraft/vectorize/pro`, `fal-ai/image2svg` | 0,04 $ / 0,005 $ | Idem Recraft | Retenu |
| Segmentation | `fal-ai/sam-3/image` | 0,005 $ | — | Retenu |
| Détourage | `fal-ai/bria/background/remove` | 0,018 $ | — | Retenu |
| Agrandissement | `fal-ai/seedvr/upscale/image` | 0,001 $/MP | — | Retenu |
| SFX | `elevenlabs/sound-effects/v3` | 0,002 $/s | Payant : commercial | Retenu (§13) |
| Ambiances longues | `mirelo-ai/sfx2.0` | 0,01 $/s | À vérifier | Retenu sous réserve |
| Textures musicales | `fal-ai/stable-audio-3/medium` | 0,0376 $ | Données entièrement licenciées | Retenu en appoint (§13) |
| 3D (Hunyuan3D) | `fal-ai/hunyuan-3d/*` | 0,02 $ | **Licence d'origine hors UE** | **Exclu** |
| Musique Suno, Udio | — | — | Procès en cours, GEMA | **Exclu** |
| TTS, voix | tous | — | Choix de conception | **Exclu** |

Hors fal : rien d'obligatoire. PixelLab et Retro Diffusion ne servent pas (pixel art hors DA). Pas de Spine (rig maison).

### 12.3 Étapes par famille d'assets

**A. Personnages jouables** (le plus exigeant ; c'est la cible du spike S2)
1. L'auteur valide une **bible de silhouettes** : 4 classes × 2 gabarits, en noir plein, dessinées **par le code** (formes paramétriques) avant toute génération.
2. Génération de **planches de référence** (Nano Banana 2.1, avec en références la silhouette, la palette et une planche déjà validée) : face, ¾, dos, profil. 30 à 50 essais par gabarit.
3. L'auteur sélectionne 1 planche (on s'arrête à 1 sur 20 en moyenne).
4. Génération de **planches de pièces détachées** (Recraft Styles avec style ID maison) à partir de la planche retenue : tête, torse, bras, jambes, pieds, accessoire. Ou vectorisation de la planche puis découpe.
5. Un agent nettoie les SVG (moins de 300 chemins par pièce, palette imposée, calques nommés) et pose les pivots d'articulation.
6. Rig JSON + animations écrites par agent à partir d'une bibliothèque de poses + procédural secondaire.
7. Linter (silhouette, IoU, palette, poids) → rendu de contrôle en 3 zooms → revue humaine → Fiche.
Les **mains, visages et accessoires signature** sont **redessinés en SVG par le code** à partir de la référence, jamais repris tels quels.

**B. Créatures**
Même chaîne, avec deux raccourcis : **squelettes partagés par morphotype** (bipède, quadrupède, crustacé, volatile, essaim, objet animé) et **70 % de réutilisation** des pièces entre variantes de gardiens. Les essaims (Liasse) et les créatures-objets (Sceau Vivant) sont surtout procéduraux : particules et transformations.

**C. Fonds peints en parallaxe**
1. Prompt de scène avec le préfixe commun (§16) et le LoRA du lieu ; génération en 2K (FLUX 3 ou Nano Banana) ; 10 à 15 essais par scène.
2. Séparation en **3 à 5 couches** : segmentation SAM 3 plus extension (outpainting) des zones masquées.
3. Quantification OKLab sur la palette du lieu, puis tramage.
4. Passage au shader d'encre **une seule fois au build** (les hachures du fond sont figées, celles du plateau sont dynamiques).
5. Export en AVIF ou WebP à 2 résolutions ; budget de 400 à 900 Ko par scène complète.

**D. Matières (tuiles)**
Z-Image tiling + LoRA « matières », générées en 1024², quantifiées et testées en mosaïque 4×4 pour détecter les répétitions visibles. On les utilise comme textures **sous** les formes de tuiles, elles-mêmes **dessinées par le code** (losanges iso, bords, falaises).

**E. Props** (barques, bornes, ancres, bocaux)
Seedream 5.5 avec fond transparent → quantification → contour d'encre par shader → ligne de base imposée. Prévoir 4 variantes générées par prop et 8 variantes procédurales (rotation, miroir, usure, algues).

**F. Reliques** (illustrations de cartes de draft)
Illustration générée dans un **cadre gravé fixe** dessiné par le code, nom et effet posés par le code. Format 512 × 640. Chaque relique a une couleur de rareté donnée par le **cadre**, jamais par l'illustration.

**G. Icônes** (sorts, objets, pings)
Priorité au **SVG écrit par agent** à partir de gabarits (forme de base + glyphe), qui coûte 0 $ et reste 100 % contrôlable. Recraft Styles uniquement pour les objets figuratifs complexes.

**H. Effets de sorts**
Particules et formes SVG **par le code** : gouttes, éclaboussures d'encre, éclats de sel, tourbillons. Pas de vidéo générée au MVP. Les effets doivent être courts (≤ 600 ms) et passer **sous** les télégraphes.

**I. Cartes de combat**
Salles écrites à la main (40 au MVP), assemblées en Plongées. Placement de props par bruit de Poisson et variations par graine. Validation par simulation (certification c6). Aucune génération d'image : seules les tuiles et les props générés en amont sont réutilisés.

### 12.4 Le shader unique (runtime) : passes et budget

| Passe | Rôle | Coût visé (GPU intégré, 1080p) |
|---|---|---|
| 1. Masque d'eau | Hauteur de tuile comparée au niveau d'eau : teinte, caustiques, SDF d'écume | 0,6 ms |
| 2. Quantification légère | Rattrape les dérives d'éclairage dynamique vers la palette du lieu (LUT 3D 32³) | 0,3 ms |
| 3. Contours | Sobel sur la luminance, la profondeur et l'ID d'objet → encre d'épaisseur variable | 0,8 ms |
| 4. Hachures | 3 seuils de luminance, textures de hachures ancrées au monde | 0,5 ms |
| 5. Nacre | Iridescence sur masque (acquis permanents seulement) | 0,1 ms |
| 6. Grain papier et LUT de marée | Grain multiplié à 6 %, grade hebdomadaire | 0,2 ms |
| **Total** | | **≈ 2,5 ms** sur un budget de 16,6 ms (60 i/s) |

- **Mode sobre** (option et détection automatique) : sans hachures dynamiques ni caustiques, pour les GPU faibles et le mode « performance ».
- **Spike de performance** obligatoire sur un GPU intégré de milieu de gamme (brief §4, géométrie recalculée par l'eau).

### 12.5 Linter d'art : 12 règles

| # | Règle | Seuil | Action |
|---|---|---|---|
| L1 | Écart à la palette **avant** quantification | ≥ 85 % des pixels à ΔE2000 ≤ 12 d'une teinte du lieu | Rejet (asset trop loin, la quantification créerait des artefacts) |
| L2 | Saturation du décor de combat | Chroma OKLCh ≤ 0,12 | Rejet |
| L3 | Couleurs réservées de gameplay | Aucune teinte à ΔE ≤ 10 des 6 signaux | Rejet |
| L4 | Silhouette à 48 px | IoU ≤ 0,75 avec les autres classes ou créatures de même taille | Rejet |
| L5 | Direction du regard | Classifieur de vision : « de quel côté regarde-t-il ? » à ≥ 90 % de confiance | Revue humaine |
| L6 | Texte parasite | OCR : zéro glyphe détecté dans une image générée | Rejet |
| L7 | Brillance « IA » | Moins de 2 % de pixels spéculaires saturés ; gradient de lissage sous le seuil | Rejet |
| L8 | Anatomie | Mains et visages viennent du rig (pièce SVG), pas de l'image générée | Bloquant par construction |
| L9 | Contraste télégraphes | ≥ 3:1 sur chaque tuile du lieu | Rejet de la tuile |
| L10 | Daltonisme | Simulation des 3 types : signaux distincts (ΔE ≥ 20 ou motif) | Rejet |
| L11 | Poids | Pièce ≤ 300 chemins SVG ; scène de fond ≤ 900 Ko | Rejet |
| L12 | Prompt | Aucun terme de la liste noire (§11.11), présence du préfixe de style | Blocage **avant** génération |

Le linter tourne en CI sur chaque commit d'art. Un rapport visuel (planche contact avec les échecs surlignés) est envoyé à l'auteur.

### 12.6 Fiche de fabrication et divulgation pièce par pièce

**Schéma** (`provenance/<asset-id>.json`, publié tel quel sur le site) :

```json
{
  "asset": "creature/paraphie/sceau-vivant",
  "version": 3,
  "bases_generees": [
    {"modele": "google/nano-banana-2.1", "date": "2027-02-11",
     "role": "planche de référence (face, dos, profil)", "essais": 27, "retenu": 1,
     "references": ["bible/silhouettes/objet-anime.svg", "bible/palettes/paraphie.json"]},
    {"modele": "recraft/v4/style/text-to-vector", "date": "2027-02-12",
     "role": "pièces détachées", "style_id": "etiage-creatures-v2"}
  ],
  "retravail_code": [
    "quantification OKLab sur la palette Paraphie (8 couleurs)",
    "redessin SVG du manche et de la base (agent, revu)",
    "rig objet-anime v1, 4 animations dont 1 procédurale",
    "lettrage SCELLÉ posé par le code, traduit FR/ES/PT"
  ],
  "linter": {"passe": true, "regles": "L1-L12", "rapport": "lint/2027-02-12/sceau.html"},
  "commit": "a41f9c2",
  "signature": "auteur, validé le 2027-02-13",
  "part_generee_visible_estimee": "texture de la base (environ 30 % de la surface), le reste est redessiné"
}
```

**Les trois niveaux de divulgation** :
1. **En jeu** : la Fiche de chaque asset est consultable **dans l'encyclopédie** (onglet « Comment c'est fait »), avec une pastille discrète « base générée ». Il n'y a **pas** de clic droit « Comment c'est fait ? » sur chaque objet du monde : la transparence est totale mais ne rappelle pas l'IA en permanence.
2. **Page Steam** (projet de déclaration, formulation « assist » et relecture humaine, ce qui correspond au profil des gagnants mesuré : 59 % de formulations « assist », 21 % de relecture humaine revendiquée, [acquisition et IA cible](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) :
   > *Des modèles d'IA générative produisent les bases de certains visuels : fonds de décor lointains, matières, et planches de référence que l'auteur et ses outils redessinent ensuite entièrement en vectoriel. Aucun personnage, aucune créature, aucun élément d'interface ni aucun texte à l'écran n'est une image générée. Tout est mis en palette, encré et animé par du code, vérifié par un outil de contrôle et validé à la main par l'auteur. La fiche de fabrication de chaque élément est consultable dans l'encyclopédie du jeu. Les traductions sont préparées par des outils d'IA puis relues et signées par des traducteurs natifs. Aucune voix, aucune musique, aucun son du jeu n'est généré par IA.*
3. **Site « Comment ce jeu est fait »** : galerie avant/après, timelapses de fabrication d'une Strate, dépôt public du linter et des tokens de la bible.

**Formulation publique** : « Conçu par une personne, construit avec des agents. Bases générées, puis redessinées par le code. » C'est un **choix assumé et borné**, jamais une excuse : « indé donc obligé » est vécu comme une gifle (3 000 likes, [SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md) D8). Mots interdits : « vibe coded », « 100 % IA », « en X heures », « fait par Claude ».

**Content Credentials** : poser un manifeste C2PA sur les images publiées (site, presse, Steam) pour prouver la chaîne de fabrication et se défendre contre les faux positifs « AI SLOP » et les clones. Point à vérifier techniquement. « Être propre ne suffit plus, il faut pouvoir le prouver » ([SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md), loi 11).

**Jamais de DA provisoire montrée comme définitive** : aucune image de jeu publique avant que le **shader soit prouvé en moteur** (spike S2, captures du moteur et non images fixes). Exception explicite pour le fake door de janvier 2027 : les visuels y sont marqués **« concept, base générée »** avec leur Fiche, et ne prétendent pas être le jeu.

### 12.7 Coûts de génération

**MVP** (Haute-Pile, 2 régions des Hauts, 4 classes, 40 salles de Plongée, 30 reliques), avec un facteur de rejet de 5 à 15 selon les familles. Calcul indicatif sur les prix catalogue, pas un devis.

| Poste | Volume final | Essais | Coût unitaire | Total |
|---|---|---|---|---|
| Exploration et moodboards | — | 2 000 brouillons Z-Image + 500 Nano Banana | 0,005 $ / 0,047 $ | 34 $ |
| LoRA de style (6 familles × 3 itérations) | 6 | 18 entraînements × ~1 500 steps | 0,00226 $/step | 61 $ |
| Planches de référence des personnages | 8 gabarits | 320 | 0,047 $ | 15 $ |
| Pièces vectorielles des personnages | 8 × 22 pièces | 530 | 0,05 $ | 27 $ |
| Cosmétiques (6 slots) | 120 pièces | 480 | 0,05 $ | 24 $ |
| Créatures (planches + pièces) | 40 familles | 600 planches + 1 800 pièces | 0,047 $ / 0,05 $ | 118 $ |
| Boss (4) | 4 | 200 | 0,1 $ | 20 $ |
| Fonds peints en parallaxe | 40 scènes, 160 couches | 1 600 | 0,06 $ | 96 $ |
| Matières sans couture | 60 | 600 × 4 MP | 0,025 $/MP | 60 $ |
| Props | 300 | 1 200 | 0,03 $ | 36 $ |
| Reliques | 30 | 240 | 0,047 $ | 11 $ |
| Icônes figuratives (le reste est écrit en SVG) | 120 | 360 | 0,05 $ | 18 $ |
| Segmentation, détourage, agrandissement | — | ~4 000 opérations | 0,001 à 0,018 $ | 40 $ |
| SFX | 600 | 2 400 × 3 s | 0,002 $/s | 15 $ |
| Ambiances longues | 30 | 60 × 120 s | 0,01 $/s | 72 $ |
| Textures musicales d'appoint | 50 | 100 | 0,0376 $ | 4 $ |
| **Sous-total** | | | | **≈ 650 $** |
| Marge d'itération du style (spikes, refontes, +50 %) | | | | ≈ 325 $ |
| **Total MVP** | | | | **≈ 975 à 1 000 $** |

**Par Strate** (5 à 7 zones à 70 % de réutilisation, 20 à 25 monstres, 2 à 3 mutateurs, 15 à 20 reliques) :

| Poste | Total |
|---|---|
| 1 LoRA de lieu (3 itérations) | 10 $ |
| 12 à 15 scènes de fond en parallaxe | 45 $ |
| 20 matières | 20 $ |
| 8 nouvelles familles de créatures + 15 variantes | 60 $ |
| 1 boss de citadelle | 15 $ |
| 80 props | 12 $ |
| 20 reliques | 8 $ |
| 40 cosmétiques gravés | 10 $ |
| Architecture ajoutée à Haute-Pile (3 à 5 éléments) | 10 $ |
| Audio (ambiances, SFX propres à la Strate) | 30 $ |
| Divers et marge (+30 %) | 70 $ |
| **Total** | **≈ 290 à 300 $** |

**Régime de croisière** : 60 à 120 $ par mois (cosmétiques de boutique, gardiens de récolte, événements). C'est **hors abonnement Claude**, ce que le cadrage accepte pour fal. Il faut le budgéter comme une ligne fixe dans le P&L ([génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md), À faire n° 10).

### 12.8 Volume par mois et temps humain

| Phase | Assets validés par mois | Temps de revue de l'auteur | Sessions d'agents (art) |
|---|---|---|---|
| Mois 1 et 2 du MVP (bible, LoRA, spikes) | 40 à 80 | 6 à 8 h/semaine (direction, pas production) | 25 à 35 |
| Mois 3 à 6 du MVP (production) | 300 à 450 | 4 à 6 h/semaine | 20 à 30 par mois |
| Production d'une Strate (6 à 8 semaines) | 250 à 350 au total | 4 h/semaine | 60 à 90 sur les 250 à 400 sessions de la Strate |
| Croisière | 80 à 150 | 2 h/semaine | 8 à 12 |

- **Le goulot est l'œil humain, pas la génération.** À 30 s par asset en planche contact, une heure valide environ 120 assets, mais la fatigue de jugement réduit la qualité au-delà de 45 min. Il vaut mieux faire des sessions courtes, quatre fois par semaine.
- Estimation de 2 000 à 2 600 sessions pour tout le MVP (brief §6), dont environ **250 à 350 pour l'art et l'audio**. C'est à mesurer dès le spike S2 ([capacité de production](../../etude/06-complements/capacite-production-agents-et-validation-stack.md)).

### 12.9 Plan de crise IA

- **Si un artefact IA est repéré par un joueur** (main à six doigts, texte fantôme, incohérence) : correction en 24 à 72 h, publication factuelle de l'erreur, de la fiche avant/après et du correctif, puis remerciement public du joueur avec un titre en jeu « Œil de Vigie ». C'est le modèle Clair Obscur, sans le déni ([perception IA](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md), À faire n° 10).
- **Si le jeu est accusé à tort** d'être « 100 % IA » : on renvoie aux fiches, au linter et aux timelapses, sans agressivité.
- **Si un modèle change de licence** : la matrice de licences désigne pour chaque famille d'assets un modèle de repli. Les bases déjà retravaillées restent valides si la licence d'origine le permettait au moment de la génération, d'où l'importance de **dater** chaque fiche.

---

## 13. Audio

La musique est le commentaire le plus liké du corpus tactique (7 600 likes), le seul pilier unanimement salué sur Dofus Unity, et les musiques d'origine donnent « des frissons dès l'intro » ([SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md), loi 10 ; [leçons Dofus-Wakfu](../../etude/00-synthese/lecons-dofus-wakfu.md), §9). Il faut la traiter comme un **actif à vingt ans**, pas comme un habillage.

### 13.1 Direction musicale

- **Identité** : musique de **port et de profondeur**. Cordes frottées graves, bois (clarinette basse, basson), accordéon, percussions de chantier naval (maillets, chaînes, cliquet du treuil), cloches de brume. Pas d'orchestre épique générique.
- **Le thème d'Étiage** : 8 mesures en ré dorien, rythme de **chant de halage** à 2 temps marqué par le cliquet du Treuil. Il est décliné partout : au hub (accordéon), en Plongée (cordes graves), à la conversion (boîte à musique nacrée), au menu (piano désaccordé).
- **Un motif par Strate** joué par son instrument signature (§7) : tampons et clavecin pour la Paraphie, chœur sans paroles et pouls étouffé pour Carnace, mécanique de caisse et cuivres pour Escompte, pétrin et accordéon pour le Levain. Le motif de Strate **contrepointe** le thème d'Étiage : on entend la Pile et la civilisation engloutie en même temps.
- **Musique adaptative à la marée** (c'est l'idée audio signature) : chaque piste existe en 4 stems (basse, harmonie, mélodie, percussions). Le niveau d'eau du plateau pilote un **filtre passe-bas** et une réverbération « sous l'eau » : quand la marée monte, la musique **plonge**. Pendant la Remontée, la mélodie perd un instrument par semaine. À la conversion, tout remonte en clair.
- **Thème de combat** : boucle de 90 s en 3 intensités (exploration, combat, boss), transitions sur les temps forts. Le boss de citadelle a un thème propre.

### 13.2 Fabrication de la musique : une décision à trancher, deux voies chiffrées

Révision du 4 décembre 2026 : la version précédente (partition écrite par l'auteur, rendue avec des banques orchestrales CC0, textures Stable Audio) ne tenait pas la comparaison avec la référence de la cible (Expedition 33), contredisait la déclaration Steam et supposait une compétence de composition non établie. On ne garde **aucune musique générée**, et l'on choisit entre deux voies :

| | **Voie A : musique de caractère faite maison** (chemin à 0 €) | **Voie B : compositeur humain sous licence** |
|---|---|---|
| Quoi | Pas d'orchestre de banque : **accordéon, percussions de chantier** (maillets, chaînes, cliquet du Treuil enregistrés), **chants de halage** chantés par des **voix humaines de la communauté** (contrats d'artiste-interprète), cloches et nappes synthétisées par code | Le **thème d'Étiage** et **un motif par Strate**, écrits et produits par un compositeur, sous licence (droits de diffusion ouverts aux créateurs) |
| Qui écrit | L'auteur, mélodies en MIDI assistées par agents pour l'harmonisation et les déclinaisons ; instruments joués par des bénévoles enregistrés ou des banques CC0 d'instruments **solistes** | Le compositeur ; l'auteur dirige |
| Coût | 0 € ; 2 à 3 h par semaine de l'auteur pendant la phase 1 | 1 500 à 3 000 € pour le thème, 500 à 1 000 € par Strate |
| Risque | Qualité mélodique non prouvée | Budget hors abonnement Claude |

**Règle de décision** : trois mélodies candidates (deux de la voie A, une maquette de la voie B si le budget est accepté) sont jugées **à l'aveugle** par les testeurs du spike S1. Si aucune mélodie de la voie A n'obtient au moins 70 % de l'adhésion de la meilleure, la voie B est recommandée, et l'utilisateur tranche le budget.

Dans les deux voies : stems (basse, harmonie, mélodie, percussions), musique qui **plonge** avec la marée (§13.1), mixage à −16 LUFS (web) et −14 LUFS (Steam), crête vraie à −1 dBTP, Ogg Opus avec repli AAC.

### 13.3 SFX et ambiances : aucun son généré au lancement

- **SFX** : prises de son maison (eau, cordages, papier, tampons, bocaux, os, cuir), banques **CC0** et **synthèse procédurale** par code (impacts, UI). 4 variantes par son, plus une variation aléatoire par le code (hauteur ±4 %, volume ±2 dB, départ décalé). Aucun SFX généré par IA au lancement ; si cela change, la déclaration Steam est mise à jour avant.
- **Ambiances** : enregistrements de terrain CC0 et maison, superposés par le code avec des événements ponctuels (mouette, cloche, grincement de pilotis) espacés aléatoirement de 8 à 40 s. Le ressac n'est jamais une boucle audible ([SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md) D8).
- **Signatures sonores de gameplay** (priorité absolue au mixage, jamais masquées) : télégraphe ennemi (cliquetis sec), montée de la marée (ressac qui s'approche, spatialisé du côté de l'eau), carte posée dans la file d'engagement (clic de corde), verrou d'équipe (tic de cliquet), Treuil (cliquet), Épiphanie (gong de cloche noyée), conversion (nacre : glissando cristallin), DÉMENTI (coup de tampon).
- **Réglages** : 7 bus de volume (musique, ambiance, SFX de combat, interface, pings, signatures de gameplay, Haute-Pile), plus un mode « sous-titres sonores » qui affiche les sons importants sous forme d'icônes, pour l'accessibilité.

### 13.4 Voix : aucune voix générée

- Il n'y a **ni doublage ni TTS**. Les voix TTS sont la première chose que la presse attaque, et ARC Raiders a dû réenregistrer des répliques ([génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md) §8).
- **Les barks non verbaux** (grognements, rires, « hop ! », jurons étouffés) sont enregistrés par des **humains** :
  - **pas de barks au MVP** (temps de l'auteur) ; ils arrivent avec l'accès anticipé par des **voix de la communauté** : appel à enregistrements en FR, EN, ES et PT-BR, avec cession de droits écrite et consentement RGPD. Les droits des artistes-interprètes s'appliquent même pour un grognement : il faut un contrat type, à faire valider (§14.2).
- **Les moments clés du fil rouge** (6 cinématiques gravées du Livre I, répliques de boss) sont **dits par des voix humaines** de la communauté, sous le même contrat. Pas de doublage intégral.
- **La langue des Repêchés** : un charabia inventé, construit par l'auteur à partir de phonèmes communs aux trois langues, qui sonne « ancien » sans être une vraie langue. Il est enregistré par des humains, jamais synthétisé.

### 13.5 Streamers et créateurs

- **Licence publique créateurs** : toute la musique peut être utilisée dans des vidéos monétisées, sans réclamation. On ne dépose **aucune** musique dans Content ID. Une musique issue d'un modèle sous procès pourrait déclencher des revendications sur les vidéos des streamers, ce qui casserait le bouche-à-oreille ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.3).
- **Mode « diffusion »** : un bouton qui coupe toute piste dont la licence de diffusion serait ambiguë (il ne devrait y en avoir aucune).
- **Pack créateurs** : stems du thème d'Étiage, logos et fonds de la Carte gravée en haute définition, avec leurs Fiches.

---

## 14. Ce à quoi tu ne penses pas

### 14.1 Langues et texte

- **Les jeux de mots ne voyagent pas.** « Haute-Pile », « Deux-Fois-Noyé », « Démenteur », « Salle des Pas-Perdus » ou « Contreseing » doivent avoir un équivalent **drôle** en ES et en PT-BR, pas seulement exact. Il faut prévoir une colonne « intention comique » dans le fichier de traduction.
- **Traduire, c'est générer du texte.** Décision du 4 décembre 2026 : traduction par agents **relue, corrigée et signée par des traducteurs natifs payés sous contrat** (à l'acte), et **divulguée** comme telle (déclaration Steam, crédits). Langues à l'accès anticipé : **FR, EN, ES, PT-BR** (l'anglais pèse 38 % des avis Steam du concurrent ; le pari de volume ne tient pas sans lui). Plus aucune rémunération en Nacre pour un travail de traduction (risque de requalification en travail dissimulé). Le texte reste court par construction (gabarits, pictogrammes, lore dans les objets) : 30 000 à 35 000 mots FR pour l'accès anticipé.
  - **Chemin de repli à 0 €** (si l'utilisateur refuse ce budget, 03 §8.1) : FR et EN seulement à l'accès anticipé, anglais relu par des bénévoles crédités (titre honorifique sans valeur en jeu, à valider par l'avocat), ES et PT-BR ajoutés quand la base payante les finance.
- **« Estiaje » veut aussi dire « sécheresse saisonnière »** en espagnol courant, ce qui est un bon sens. Il faut vérifier les homonymes et l'encombrement SEO dans chaque pays (le Mexique et l'Argentine n'ont pas les mêmes usages), ainsi que la marque dans les classes 9, 28 et 41 ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §1.2).
- **Les noms de joueurs dans les statues, les fossiles et le Grimoire** doivent passer par le filtre de pseudonymes, parce qu'ils deviennent du contenu permanent.

### 14.2 Droit et conditions des outils

- **Clause d'âge de Nano Banana** : les conditions Google mentionnent 18 ans et plus et interdisent l'usage dans des clients destinés aux mineurs. Notre jeu est classé PEGI 16 et n'appelle pas le modèle à l'exécution (tout est pré-généré), mais il faut le **faire confirmer** dans la matrice de licences. À défaut, on bascule les planches de référence sur Seedream ou FLUX.
- **Recraft entraîne par défaut sur nos assets** : il faut désactiver l'option le premier jour et en garder une capture datée.
- **Sorties « not unique across users »** (fal) : un autre jeu peut obtenir une image proche. Notre défense est la marque, le code et la DA, pas l'asset, qui n'est pas protégeable sans apport humain suffisant ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.1 et 2.2). Le retravail par le code **augmente** cet apport humain : il faut le documenter dans les Fiches.
- **Garder les logs de prompts** : c'est la preuve de création indépendante en cas de litige.
- **CGU Anthropic** : produire un jeu commercial avec un plan grand public pose une question de chaîne de droits (la section 11 des Consumer Terms parle d'usage non commercial). Point à soumettre à l'avocat avec les autres questions de l'étude ([juridique](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) §2.3).
- **Voix de la communauté** : cession de droits d'artiste-interprète, consentement RGPD et retrait possible. Pas de mineurs enregistrés.

### 14.3 Originalité : contrôles faits pour ce document

| Terme ou idée | Risque vérifié | Décision |
|---|---|---|
| « HDV » (brief) | Terme d'usage chez Ankama, à renommer selon l'étude juridique | Remplacé par **la Criée** |
| Jurons de capitaine célèbres (« mille… », « tonnerre de… ») | Immédiatement associés à une bande dessinée connue | Jurons inventés (§3.3) |
| « Dieu noyé », sirènes, Atlantide, kraken | Associés à des œuvres connues ou génériques | Aucun ; la mer n'est pas une divinité nommée |
| Nation marine ingénieure | Proximité possible avec une nation marine d'un MMO tactique concurrent | Aucune nation marine dans les Hauts ; Haute-Pile est une cité de pilleurs |
| Classes à engrenages ou à vapeur | Idem | Aucune ; technologie de voile, de treuil et de goudron |
| Nombre « douze » (dieux, classes) | Code d'Ankama | Évité partout |
| Horlogers ou maîtres du temps | Archétype de classe d'Ankama | Pas de Strate horlogère ; « Horodateurs du Quai » parle de files d'attente, pas de temps |
| Ombres noir et or | Convention de P1 | Le Spectre de P2 est en gravure sans aplats |
| Pirates, coffres, tête de mort | Territoire d'autres jeux, générique | Exclus (§11.11) |
| Horreur cosmique marine | Proximité avec des jeux de pêche ou de navigation inquiétants | Le sombre passe par l'absurde administratif (U5) |
| **« Harponneuse »** (nom de classe des premières versions) | Très probablement le nom d'une tourelle d'une classe d'ingénieurs marins chez l'éditeur installé | **Renommée « Haleuse »** le 4 décembre 2026 ; la revue de distance couvre désormais classes, **sorts et invocations**, vérifiés sur les encyclopédies des jeux concurrents |
| Vocabulaire ecclésiastique de Carnace (saint, basilique, cloître, mère supérieure, reliquaire) | Sensibilité religieuse, notamment en Amérique latine | Remplacé par un vocabulaire médical et corporatif (§7.2) |

### 14.4 Accessibilité et confort

- **Mal des transports** : parallaxe réglable de 0 à 100 % et désactivable ; pas de tremblement de caméra par défaut.
- **Photosensibilité** : caustiques à 1 Hz au plus et sans flash ; option « eau calme ».
- **Daltonisme** : trois préréglages, plus la redondance par motif déjà obligatoire (§11.2).
- **Myopie et petits écrans** : mode tactique monochrome, taille d'interface jusqu'à 150 %.
- **21 % des joueurs adultes américains déclarent un handicap** (ESA 2025, [segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md)). C'est un public, pas une option.

### 14.5 Technique et production

- **Poids du premier lancement navigateur** (budget unique, aligné sur 03 §1.3) : moins de 5 Mo avant la première image, 15 Mo avant le premier combat, 25 Mo pour la première Plongée complète. Les fonds peints sont lourds : streaming par zone, AVIF et 2 résolutions, atlas en KTX2/Basis pour le GPU.
- **La dette d'assets à chaque Strate** : chaque cosmétique de Strate doit rester compatible avec **tous** les gabarits et toutes les animations futures. Il faut un rendu automatique « toutes classes × tous cosmétiques × 5 animations » en CI, pour ne pas reproduire la dette des emotes de Dofus sur squelette commun ([YouTube DA](../../etude/07-youtube/direction-artistique.md), leçon 3).
- **La Citadelle-île hérite d'une palette étrangère.** Le linter doit vérifier qu'une île de la Paraphie posée à côté d'une île de Carnace reste lisible sur la carte du monde. C'est la raison du liseré de nacre commun.
- **Les fonds générés vieillissent avec leurs modèles.** Une Strate de 2029 sera faite avec de meilleurs modèles que celle de 2027. Le shader unique et la quantification servent aussi à **niveler** les générations de modèles.
- **Le monde grandit, le hub aussi** : Haute-Pile reçoit 3 à 5 éléments d'architecture par saison. Il faut prévoir dès le MVP des **emplacements** (« greffons ») dans la composition de la ville, sinon elle deviendra un patchwork illisible en 5 ans.
- **Les packs visuels et sonores commutables** sont prévus dans l'architecture (thèmes d'UI, packs de sons), comme le demandent les joueurs ([SECRETS](../../etude/00-synthese/SECRETS-DU-SUCCES.md) D8). La communauté pourra proposer des thèmes d'UI, ce qui en fait un co-directeur artistique encadré.

### 14.6 Communication

- **Ne jamais montrer une image de jeu qui n'a pas passé tout le pipeline**, même « juste un aperçu ». Les visuels du fake door sont marqués « concept, base générée » (§12.6).
- **Tester l'attrait sur un public hostile** : la planche du spike S2 et la key art passent aussi devant JV.com et X, pas seulement devant les inscrits de la landing.
- **Le premier devlog doit être un avant/après**, pas une belle image : c'est la preuve qui désarme le procès en « slop ».
- **La première image publique** suit D1 : l'eau qui recule sur la carte gravée et découvre une ville engloutie, puis une cordée de 3 humains au combat. C'est le prompt n° 1 (§16), une fois retravaillé.

---

## 15. Spikes d'art et critères (rappel et précisions)

| Spike | Contenu art | Budget | Critères |
|---|---|---|---|
| **S2 : rendu hybride en moteur + test de divulgation** (révision : plus d'image fixe) | **Dans PixiJS** : 1 personnage (Haleuse) redessiné en SVG par agents et rigué, 1 fond découpé en 3 couches de parallaxe, 1 plateau 12×12 avec relief, eau à deux niveaux et une digue, le **shader complet** (quantification, hachures ancrées au monde, contour variable, Nacre) ; **captures et vidéo du moteur** ; Fiche de fabrication ; A/B avec et sans mention | < 20 $ de rendu, ~50 $ de génération | ≥ 70 % de « premium » ; < 20 % de commentaires « slop » ou « tromperie » avec divulgation, **mesurés aussi sur un public hostile** (fil JV.com, X) et pas seulement sur la landing ; silhouettes reconnues à ≥ 90 % à 48 px ; le personnage SVG rigué jugé au moins aussi bon que sa planche générée. **Échec du redessin SVG → personnages en voie 3D → sprites ou voie code, immédiatement** |
| S2-bis : **animation** | 1 classe (Saumurier), rig complet, 5 animations, procédural du bocal | ~10 $ | Le jugement « vivant » doit être ≥ celui d'une animation de référence faite main, à l'aveugle sur 20 testeurs |
| S2-ter : **performance** (mesure **avant** de publier un chiffre de coût de shader) | Shader complet + eau sur GPU intégré ; cibles de rendu multiples pour la profondeur et l'identifiant d'objet (PixiJS 2D ne les fournit pas nativement) | 0 $ | ≥ 60 i/s en 1080p, ≥ 30 i/s en mode sobre sur la machine la plus faible du panel |

S2-bis est ajouté parce que **l'animation est le révélateur de qualité** : les images fixes IA sont devenues bonnes, mais les animations restent le point où le « fait main » se voit ([génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md), pattern 3).

---

## 16. Prompts de concept art

### Mode d'emploi

> **Correction du 4 décembre 2026** (relevée par le concept art, 04 §3.2) : les prompts ci-dessous demandaient de la nacre (« iridescent », « mother-of-pearl », « nacre sheen ») alors que le §11.5 interdit toute Nacre dans une image générée. **Retirer ces mots de tous les prompts** et laisser une zone plate de couleur clé que le shader d'iridescence remplira. Écrire « rubber stamp » et **jamais « seal »** pour le Sceau Vivant (contresens « phoque ») ; décrire les faîtages (« weathervane shaped like a fish ») pour éviter croix et couronnes ; préciser « human, ordinary adult face » pour le Glaneur. Sous la voie resserrée, les prompts 2, 3, 4, 5 et 9 ne produisent que des **références de redessin**, jamais des assets ; la key art finale sera une **composition en moteur** (fond généré lointain + personnages et boss rigués), centrée sur **un combat contre un boss**.

- Ces prompts produisent des **bases** pour le pipeline hybride, pas des images publiables. Toute sortie passe par la quantification, l'encre, le linter et la revue (§12). Aucune ne sort brute, ni en jeu ni en marketing.
- **Modèle conseillé** : `google/nano-banana-2.1` avec 3 à 6 images de référence de la bible (silhouettes, palettes, planches déjà validées) dès qu'elles existent ; `blackforestlabs/flux-3/text-to-image` pour les grands formats ; brouillons avec `fal-ai/z-image/turbo`.
- Les éléments d'interface du prompt n° 5 ne servent qu'à **l'ambiance** : l'interface réelle est en DOM, écrite par le code.
- **Aucun nom d'artiste, de studio ni d'œuvre.** Le préfixe et le négatif sont communs et passent le linter de prompts (L12).
- Les dimensions indiquées correspondent aux usages finaux : capsule et fonds Steam, écran 16:9, planches.

### Préfixe de style commun (à coller en tête de chaque prompt)

```
STYLE PREFIX — "ÉTIAGE / painted sea chart":
Original fantasy world. Hand-engraved antique nautical chart aesthetic fused with painted illustration:
copperplate etching linework, confident variable-width outlines in dark indigo ink (#1B1A22),
cross-hatching to build shadows, flat colour fields with a light watercolour wash, aged vellum paper
grain (#EFE6D2). Strictly limited palette: tarred wood brown #3B2A24, quay ochre #C08A3E, brick red
#A6402F, verdigris #6E8F7E, sailcloth cream #E4D8BC, deep sea teal #1F4E5F, shallow water #3E8A8C,
sea foam #DCEBE4, shadows tinted indigo #2B2D4A. Low overall saturation, strong value contrast,
bold readable silhouettes, single key light from upper left, no glossy highlights.
Characters about four heads tall, adult proportions, expressive but grounded faces.
Tone: adult, wry and grim maritime humour; salvagers of drowned civilisations; melancholy
bureaucracy rather than horror. Clean composition, generous negative space.
No text, no letters, no numbers, no logos, no watermark, no signature.
```

### Négatif commun

```
NEGATIVE: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look,
bloom, lens flare, bokeh, neon, purple lighting, oversaturated colours, anime eyes, chibi, big heads,
cute mascot, pirate skull flag, tricorn hat, parrot, peg leg, treasure chest, mermaid, tentacles,
cosmic horror idol, hooded cultists around altar, crosses or real religious symbols, gore, blood
spray, nudity, gibberish text, fake lettering, extra fingers, malformed hands, duplicated limbs,
watermark, signature, frame border unless requested.
```

### Prompt 1 : key art et moment signature, « le Jour de Décrue »

Usage : première image publique (D1), capsule Steam, teaser. Format 16:9 (3840 × 2160) et déclinaison verticale 2:3 (fond de bibliothèque).

```
[STYLE PREFIX]
Epic key art, the signature moment of the world: "the day the sea withdraws".
Left third: HAUTE-PILE, a vertical salvager city built on wooden stilts driven into the roofs of
older drowned cities, stacked balconies, rope bridges, laundry lines, warm lanterns, crowds of tiny
figures on every quay, a wide flat ferry packed with adventurers pushing off.
Centre and right: the sea visibly RETREATING in a long curved tide line of foam, its receding edge
drawn like an engraved contour line on a chart, revealing a colossal drowned civilisation of notaries:
towers made of stacked ledgers and bound registers, domes shaped like giant wax seals, colonnades of
filing cabinets, everything glazed with a thin iridescent mother-of-pearl sheen and crusted with salt,
water still pouring down monumental staircases.
Foreground, on a wet stone ledge at the new waterline: a rope party of THREE adventurers seen from
three-quarter back, about to descend: a stocky caulker with a barrel-shaped torso and a long mallet
on the shoulder; a lean harpooner whose long harpoon makes a strong diagonal across the frame;
a gaunt brine-keeper with a large glass jar strapped to his back, a small pickled creature floating
inside. Their silhouettes must read instantly.
Lighting: low golden late-afternoon light from upper left, long indigo-tinted shadows, the drowned city
in cooler teal tones, the only shimmer is the nacre glaze.
Composition: strong diagonal from the city (left, warm) to the revealed ruins (right, cool), the tide
line as a leading curve; leave clean negative space in the upper right sky for a logo added later.
Mood: awe, greed, camaraderie, a touch of dread.
```
Variante B (même prompt, cadrage carte) : *« Same scene seen from directly above as an antique engraved sea chart: the coastline and the drowned city are drawn in hatching, the receding water is a flat teal wash with an animated-looking foam contour, tiny lantern dots show hundreds of people converging on the newly revealed districts, a decorative empty cartouche and an original compass rose in the corners. »* Elle sert de base à l'animation « la carte se découvre » de l'annonce.

### Prompt 2 : line-up des quatre classes

Usage : écran de sélection, page Steam, bible de silhouettes. Format 21:9 (5040 × 2160), fond neutre.

```
[STYLE PREFIX]
Character line-up sheet on plain vellum background, four adventurer classes standing side by side
on a single ground line, full body, front three-quarter view, equal scale, generous spacing,
each with a distinctive silhouette readable even as a solid black shape:
1) CALFAT (caulker-tank): broad barrel-shaped torso bound with iron hoops like a cask, short sturdy
legs, tar-stained leather apron, oakum fibres tucked in the belt, a long-handled caulking mallet resting
on one shoulder, pitch bucket at the hip; calm, immovable stance.
2) HARPONNEUSE (harpooner): lean and tall, a very long barbed harpoon held diagonally across the body,
coiled rope on the hip, a thick braided rope-like plait down the back, weathered oilskin coat, focused
squint; dynamic contrapposto.
3) GLANEUR (gleaner-support): small hunched figure almost crushed under an enormous patched sack
bigger than his body, a lantern hanging from the sack, a long pair of salvage tongs, curious eyes
peeking from under a wide hat; mischievous pose.
4) SAUMURIER (brine-keeper-summoner): gaunt, long butcher-style apron, ladle with a very long handle,
a big glass jar strapped on the back with a small pickled sea creature floating inside that is
looking at the viewer; dry, deadpan expression.
Mixed genders across the line-up, adult faces, weathered skin, practical salvage gear,
colour accents taken only from the restricted palette. Even lighting, no background scenery,
small cast shadows on the ground line.
```

### Prompt 3 : héroïne, la Haleuse (planche de personnage)

Usage : référence de rig (planche de pièces), fiche de classe. Format 3:2 (3000 × 2000).

```
[STYLE PREFIX]
Character model sheet of an adult woman harpooner named only by role, on plain vellum background.
Turnaround: front, three-quarter, side profile and back views at identical scale, neutral A-pose
variant beside a dynamic throwing pose. Lean athletic build, about four heads tall, sun- and salt-weathered
skin, one eye narrowed from years of aiming, small scars like rope burns on the forearms, a heavy rope
plait down her back ending in an iron ring. Oilskin coat in verdigris, quay-ochre leather harness,
brick-red neck scarf. Signature prop: an extremely long barbed harpoon (almost twice her height) with
a coiled line attached; show the harpoon head and the reel as separate detail callouts.
Include a row of three facial expressions (focused, smug, exhausted) and a separate callout of her boots
and belt buckle (visible equipment layers).
Clean separations between garment pieces, readable joints at shoulders, elbows, hips and knees
(this sheet will be cut into animation pieces). No text labels.
```

### Prompt 4 : héros, le Saumurier (planche de personnage)

Usage : référence de rig, fiche de classe, mascotte de l'humour noir. Format 3:2.

```
[STYLE PREFIX]
Character model sheet of an adult man brine-keeper (a summoner who preserves the dead in brine),
plain vellum background. Turnaround front, three-quarter, side and back views at identical scale, plus
one casting pose: he raises a long ladle and a ribbon of salty brine arcs out of the jar.
Gaunt, tall, long neck, thin moustache, sleeves rolled up, long stained apron in sailcloth cream with
indigo-tinted shadows, rubber gloves, salt crystals on the boots. Signature prop: a large glass
preserving jar strapped on his back with leather straps and a brass lid; inside, a small odd sea creature
floats in cloudy green brine and reacts to his mood (show three small callouts of the creature: curious,
annoyed, asleep). The jar must read as a translucent rounded rectangle above one shoulder in silhouette.
Callouts: jar strap buckle, ladle, a shelf of small labelled jars (labels blank).
Dry, deadpan humour in the face; slightly macabre but never gory.
Clean separation of garment pieces and joints for cut-out animation. No text.
```

### Prompt 5 : scène de combat en jeu avec interface (vue isométrique sur grille)

Usage : référence d'ambiance pour le plateau et la mise au point ; jamais montrée telle quelle. Format 16:9 (1920 × 1080 puis agrandissement).

```
[STYLE PREFIX]
In-game screenshot mock-up of a turn-based tactical battle, isometric 2:1 camera, a 14 by 14 diamond grid
drawn as thin ink lines on a stone floor inside the FLOODED ARCHIVES of a drowned notary city: shelves of
swollen ledgers, fallen wax seals as round obstacles, puddles. The board is a crisp, slightly desaturated
"engraved island" set inside a softer, blurred painted background of towering archive stacks (parallax
depth, background dimmed).
Units: three adventurers (barrel-torso caulker, harpooner with long diagonal harpoon, brine-keeper with
jar on his back) each with a thin cobalt-blue outline and a small dotted cobalt ring under their feet;
one drowned companion with bluish skin and a toe tag, outlined in muted teal. Enemies: a bloated drowned
clerk in sleeve protectors, and a living giant rubber stamp golem.
Gameplay overlays: enemy intention zones as vermillion cells filled with diagonal hatching; a dashed
cyan wavy line along one edge showing where sea water will rise next turn, with the first row of tiles
already shimmering under shallow water; a few cells crusted with white salt cross-hatching.
UI frame (placeholder shapes only, no readable text): top centre a tide gauge ribbon and a sand-timer
icon; left a column of four small party portraits in ink medallions; right a narrow list panel of enemy
intentions as icons; bottom a parchment bar with three bubble-shaped action pips, three wet footprint
movement pips, eight square spell slots with engraved icons, and a waterline-style health gauge.
Overall: clear, readable, calm colours on the board, saturated colours reserved for overlays.
```

### Prompt 6 : carte du monde

Usage : carte gravée en jeu (fond), site, affiche. Format 4:3 (4000 × 3000).

```
[STYLE PREFIX]
Antique engraved sea chart of an original fantasy world called the Great Water, top-down,
on aged vellum. Rhumb lines radiating from an original ornate compass rose (not a historical copy),
hatched coastlines, depth soundings shown as tiny dots (no numbers), decorative sea swell engraving.
Landmasses: in the north-west, a cluster of permanent highlands: grey-ochre mudflats with winding
channels and a half-sunken bell tower; a heather moor studded with giant anchors stuck in the ground;
hexagonal basalt cliffs; a dark petrified mangrove; a blinding white salt desert with faint mirage cities.
At the centre, HAUTE-PILE, a tiny vertical stilt city drawn as a stacked pictogram, with ferry routes
in dotted lines. To the south-east, a vast area where the sea is shallower and the outline of a drowned
city appears beneath the water as ghostly hatched shapes, partly revealed by a receding tide contour.
Two small nacre-glazed islands mark former citadels. Margins: original sea creatures drawn as
naturalist vignettes (an amphora crab, a walking mudskipper fish, a seal-shaped stamp golem), an empty
decorative cartouche and an empty scale bar. Muted hand-coloured washes inside the restricted palette.
No text, no labels, no numbers.
```

### Prompt 7 : région A, les Vasières de Mornegrève

Usage : fond en parallaxe d'une région de départ, base de LoRA de lieu. Format 21:9 (5040 × 2160), couches séparables.

```
[STYLE PREFIX] (use the Mudflats sub-palette: mud #5B5A4A, wet sand #9C8E62, channel #4F6B6A,
mud sky #D8D2C0, straw #C9B98A)
Wide landscape of endless tidal mudflats at low tide under a pale overcast sky that reflects in the
wet mud like a mirror. Meandering channels, stranded wooden boats, a half-buried drowned bell tower
leaning in the middle distance as the landmark of the region, villages of fisherfolk on tall stilts,
a figure gliding on a wooden mud-sled pushing with one leg. Small amphora crabs, walking mudskipper
fish and a pair of thieving gulls for scale. Foreground: a clear, flat, readable area of firm mud and
shallow tide pools where a combat board could sit.
Compose in clearly separable depth layers: far sky and horizon, distant stilt village and bell tower,
midground channels and boats, foreground mud ledge. Calm, melancholic, faintly comic.
```

### Prompt 8 : région B, la Paraphie (Strate des notaires)

Usage : fonds de la première Strate, LoRA de lieu, planche de référence pour la citadelle. Format 21:9, couches séparables.

```
[STYLE PREFIX] (use the Paraphie sub-palette: iron-gall ink #2B2340, yellowed vellum #E2D3A8,
slate #6F7480, pale vellum #F0E6C6, muted sealing-wax red #8E2A2E, verdigris bronze #5E7A5A)
A drowned empire of notaries just uncovered by the retreating sea. Monumental architecture built from
the grammar of paperwork: towers made of stacked bound ledgers, bridges of rolled deeds, round plazas
shaped like giant wax seals with cracked crests, colonnades of filing drawers, a great hall of lost steps
with an endless worn staircase. Everything glazed with a thin nacre sheen, crusted with salt and
barnacles, seaweed hanging from balconies, sea water draining in thin falls from every window.
In the far distance, the citadel: a needle-like tower crowned by a colossal quill, the Tower of the Last
Signature. A few drowned clerks with bloated bodies still sit at their desks, frozen mid-stamp.
Mood: solemn, absurd, sinister bureaucracy. Compose in separable layers (sky, far citadel, mid towers,
foreground plaza ledge clear and flat for gameplay).
```

### Prompt 9 : planche du bestiaire

Usage : référence de silhouettes et de proportions pour les créatures du MVP et de la Paraphie. Format 3:2 (3600 × 2400).

```
[STYLE PREFIX]
Naturalist plate in the manner of a nineteenth-century field guide, plain vellum background, eight
original creatures arranged in a neat grid with a thin engraved scale bar beneath each (no numbers),
side or three-quarter view, each one readable as a unique solid silhouette and clearly showing which
way it faces:
1) AMPHORA CRAB: crab living in a broken clay amphora, six splayed legs.
2) MUDSKIPPER GULPER: fish standing upright on its fins, huge mouth.
3) SEIZING GULL: hook-billed gull clutching a stolen satchel.
4) BELL-TOWER HERMIT CRAB: a huge hermit crab living inside an entire stone bell tower (show it smaller
   in scale on the plate with a scale bar).
5) SALT EWE: sheep with an angular fleece crusted with salt crystals, thin legs.
6) WANDERING ANCHOR: a rusted ship anchor that drags itself on its stock, chain like a tail, faint eyes
   in the crown.
7) BLOATED CLERK: drowned office clerk with a balloon-like swollen body, sleeve protectors, quill
   behind the ear, ink dripping.
8) LIVING SEAL: a giant animated rubber stamp with a round base and a carved handle like a head.
Consistent line weight, cross-hatched shading, colour only as light washes within the restricted palette.
Slightly grotesque, darkly funny, never gory. No text labels.
```

### Prompt 10 : la ville-hub sociale, Haute-Pile

Usage : écran de connexion, fonds du hub, page d'accueil. Format 16:9 et 21:9, couches séparables.

```
[STYLE PREFIX]
HAUTE-PILE at dusk, the social heart of the world: a dense vertical city of salvagers rising in a spiral
around an ancient drowned belfry, built on tarred wooden stilts driven into the roofs of older sunken
towns (visible under the shallow water at the base). Upper districts made of mismatched architecture
salvaged from different drowned civilisations: a wax-seal dome bolted onto a warehouse, a carved
pediment used as a door. Key landmarks: a covered fish-auction market hall with crowds and hanging
scales; a harbour-master tower with a large tide clock and a public board covered in posted notices
(blank); a museum with the only iridescent mother-of-pearl dome in the city; a plaza of statues made of
compressed salt; a ferry pier where a wide flat ferry crowded with adventurers is arriving; a horn
tower with a giant brass horn. Rope bridges, laundry lines, warm lanterns, smoke, seagulls.
The lower quarter is half flooded, with plank walkways and bluish lantern light, inhabited by drowned
folk with toe tags. Dozens of tiny adventurers of four distinct silhouettes (barrel torso, long diagonal
harpoon, huge sack, jar on the back) mingle everywhere to sell the feeling of a crowded MMO hub.
Warm amber light up high, cool blue in the depths. Separable depth layers.
```

---

## Sources de l'étude citées

- Synthèse : [SECRETS-DU-SUCCES](../../etude/00-synthese/SECRETS-DU-SUCCES.md) (lois 10 et 11, D8, fautes symboliques, Grimoire §6.7), [ce que veulent les joueurs](../../etude/00-synthese/ce-que-veulent-les-joueurs.md) (V16, cosmétiques masquables), [leçons Dofus-Wakfu](../../etude/00-synthese/lecons-dofus-wakfu.md) (musique comme identité, univers fort et produit faible).
- Technique et IA : [génération d'assets IA 2026](../../etude/05-tech-ia/generation-assets-ia-2026.md) (modèles, prix, cohérence, audio, licences), [art par le code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md) (rig maison, shaders, pipeline hybride).
- Perception et lancement : [IA dans le jeu vidéo, perception](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md), [acquisition et perception de l'IA par la cible](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [culture et viralité](../../etude/04-tendances/culture-viralite-communaute.md).
- DA vue par les joueurs : [YouTube, direction artistique](../../etude/07-youtube/direction-artistique.md), [YouTube Dofus](../../etude/07-youtube/dofus.md), [synthèse forums](../../etude/08-forums/SYNTHESE-FORUMS.md), [synthèse JV.com](../../etude/09-jvc-x/SYNTHESE-JVC.md), [synthèse X](../../etude/09-jvc-x/SYNTHESE-X.md).
- Droit : [risques juridiques, IP, IA et régulation](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md).
- Public et production : [motivations et segmentation](../../etude/06-complements/motivations-joueurs-segmentation-cible.md), [capacité de production des agents](../../etude/06-complements/capacite-production-agents-et-validation-stack.md).
- Propositions : [sélection](../SELECTION.md), [concept c5](../concepts-candidats/c5.md).
