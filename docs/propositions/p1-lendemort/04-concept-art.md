# LENDEMORT — 04. Concept art (voie « art par le code »)

> **Proposition** : P1 LENDEMORT, « MMO tactique au tour par tour, coopératif, monde partagé ». Voie DA : **art par le code**.
> **Date** : 4 décembre 2026. Document interne de conception.
> **Rédigé par** : direction artistique de la proposition (agent), à partir de la bible [02 — univers et DA](02-univers-et-direction-artistique.md) (§8 et §13) et du [01 — game design](01-game-design.md).

---

## 0. À lire d'abord : statut de ces images

> **Révision éditoriale du 4 décembre 2026 (une seule version des faits).** Ces 12 générations ont bien eu lieu, via fal, alors que la bible recommandait de ne rien générer d'abord. Le dossier ne les cache pas et ne les détruit pas en silence : elles sont **divulguées** (elles seront montrées sur la page « Comment ce jeu est fait » avant toute communication sur la DA), **archivées dans ce dossier de proposition**, jamais copiées dans le dépôt du jeu, et **elles ne servent plus de cible de production**. Le spike S2 se juge uniquement sur des rendus du code (02 §9.6 et §9.9). La « planche de contrôle comparative » du §5.3 (point 4) est donc **abandonnée**. Plusieurs éléments de ces images sont **obsolètes** depuis la revue : le voile pointu de la Pleureuse (images 01, 02, 04, 10), le Spectre couché (04), la croix et l'étoile (04), le chapeau conique du saunier (08), les personnages à gabarit d'enfant (07, 09) et la guirlande en travers de la rue (09). Les prompts ci-dessous sont reproduits **tels qu'ils ont été envoyés** (journal) ; les prompts corrigés sont dans le 02 §13.

1. **Ce sont des images d'EXPLORATION, pas des assets ni des cibles.** La voie code interdit toute image générée **en jeu et dans le marketing** (02 §13.1). Les 10 images ci-dessous ont servi à explorer une ambiance pendant la conception. Elles ne seront **jamais utilisées comme visuels du jeu, jamais vectorisées, jamais décalquées et jamais utilisées comme source ni comme cible** d'un asset. Elles restent hors du dépôt du jeu et seront **montrées comme telles**, avec cette explication, sur la page « Comment ce jeu est fait ».
2. **Preuve de faisabilité jointe.** Pour montrer que le style est à la portée d'agents qui écrivent du code, la section 3 contient **3 fichiers SVG écrits à la main** (un personnage, une portion de grille de combat, une créature), sans image source ni décalque. Ils n'utilisent que les jetons de la palette verrouillée.
3. **Budget respecté.** 12 générations au total, échecs compris (10 images livrées, 2 refus du modèle, voir §4). L'auteur avait autorisé environ 10 images pour cette proposition.

### Modèles utilisés

| Rôle | Modèle (fal) | Réglages |
|---|---|---|
| Key art (image 01), texte → image | `google/nano-banana-2.1` | 16:9, résolution 2K, PNG, `thinking_level: high` |
| Images 02 à 10, édition sur référence | `google/nano-banana-2.1/edit` | référence = key art 01 (et, pour l'image 03, aussi la line-up 02) ; 2K, PNG, `thinking_level: high` |

Le modèle a été choisi par `recommend_model` (opération text-to-image, priorité qualité), puis la variante `/edit` pour garder le style de la key art sur tout le lot.

### Méthode de cohérence

- **Même préfixe de style** (02 §13.2) et **même suffixe négatif** (02 §13.3) en tête et en fin de chaque prompt (sauf les deux reprises après refus, §4, où ils ont été raccourcis).
- **La key art sert de référence de style** à toutes les autres images. Un paragraphe `REFERENCE` ajouté au prompt dit au modèle d'en reprendre la matière, la lumière et la palette, **pas la composition**, et corrige les défauts vus sur la key art (personnages trop sombres, proportions trop réalistes, articulations invisibles).
- **La line-up (02) sert de référence d'identité** pour les fiches de héros (03).
- **Formats** : 16:9 pour la key art, les scènes et la carte ; 1:1 pour les planches (03 fiches de héros, 08 bestiaire) ; 21:9 pour la line-up, comme le prévoit la planche `lineup-mvp` du spike S2 (quatre personnages de face à la même échelle).

### Textes communs (verbatim)

**Préfixe `[STYLE]`** (02 §13.2), placé en tête des prompts 01 à 07 et 09 :

```text
STYLE: Layered cut-paper diorama in a European paper-theatre and shadow-puppet tradition. Isometric 2:1 camera (26.565 degrees), no perspective distortion. Every shape is a flat matte paper cut-out: characters and interactive objects have crisp scissor-cut edges with a thin pale cardboard edge highlight on the lit side; scenery has hand-torn fibrous edges. No outlines, no ink lines, no gradients, no gloss, no painterly texture. Volume comes only from stacked paper layers, each casting a short, slightly soft drop shadow toward the bottom-right from a single top-left light. Subtle procedural paper-fiber grain over everything. Strict 16-colour palette, flat fills only: cream paper #F1E6CF, shadow black #15131C, night indigo #23264F, ink indigo #3E4A94, wash blue #8FA3CF, lock turquoise #2E8C8A, verdigris #6FA58C, heath olive #7C7A3A, copper #B3612F, pale copper #E6A374, seal carmine #A3243B, announcement pink #E3A1A8, plum #5E2F5B, crepe lilac #A68AC0, slate #5A5F6B, and gold #E2B04A used ONLY as the thin rim of black shadow-people. Decorative paper lace appears only as monochrome borders on architecture (lambrequin awning valances, doilies, cornice friezes). Characters are articulated paper puppets with visible pivot joints, head exactly one quarter of body height, mitten hands, distinct feet per character type. Adult dark-satirical tone, melancholic and funny, readable silhouettes first. No text, no letters, no numbers, no logos.
```

**Suffixe `[AVOID]`** (02 §13.3), placé en fin des prompts 01 à 07 et 09 :

```text
AVOID: Day of the Dead imagery, sugar skulls, painted skull faces, marigold flowers, papel picado bunting or flag garlands strung across streets, altars, elegant skeleton lady in a big hat, scythes, grim reaper skeletons; chibi big-head proportions, round fluffy mascot monsters, circular teleport portals; thick black ink outlines, scratchy gothic cartoon linework, flat characters walking in a 3D world, crumpled 3D paper look; 3D render, soft airbrush gradients, glow effects, lens flare, photorealism, realistic human proportions; gore, blood, wounds; any readable text, numbers, letters, logos, watermarks, signatures.
```

**Paragraphe `[REF-PERSOS]`** (ajouté aux images 02, 04 ; variantes notées image par image) :

```text
REFERENCE: The attached image is the approved key art of the project. Use it ONLY as the style reference: same paper material, same torn scenery edges and crisp actor edges, same layered drop shadows from top-left, same palette and lighting logic. Do not copy its composition. Style corrections compared to the reference: playable characters wear saturated palette colours (copper, crepe lilac, lock turquoise, plum, slate, pale copper) instead of dark navy; stylized puppet proportions with the head one quarter of the body height; small visible round pivot pins at shoulders, elbows, hips and knees; shadow-people have a clearly visible thin gold rim.
```

Chaque prompt envoyé est la concaténation, séparée par une ligne vide, de : préfixe, paragraphe de référence (sauf l'image 01), bloc propre à l'image, suffixe. Les blocs ci-dessous sont reproduits mot pour mot.

---

## 1. Les dix images

### 01. Key art : le quai de Port-Glas au crépuscule

![Key art : le quai de Port-Glas](concept-art/01-key-art-quai.png)

**Légende.** Crépuscule sur le quai de Port-Glas. Une équipe de quatre se bat sous un projecteur contre un rat-poney sellé, pancarte d'interdiction au cou. À gauche, la Porteuse plante son cercueil comme couvert ; au fond, le Notaire lance un contrat en avion de papier ; à droite, la Pleureuse lâche des anneaux concentriques. Une Ombre noire combat avec eux. Sur l'écran de théâtre d'ombres, la même scène est rejouée en silhouettes. Le clocher est vide.

**Intention.** Fixer la matière de tout le lot : papier mat découpé, toits indigo à lambrequins de cuivre, lanternes, projecteur de théâtre, grille visible au sol. C'est la référence de style de toutes les images suivantes.

**Ce qu'elle valide.** Le diorama de papier en couches tient en 16:9 ; le projecteur sur le combat fonctionne (décor sombre, acteurs éclairés) ; l'écran d'ombres en fond raconte la convention centrale sans un mot ; l'ensemble évite tous les marqueurs de la fête des morts.

**Ce qu'elle rate.** Les héros sont habillés en indigo sombre : on ne lit pas les classes en couleur. Les proportions sont réalistes (tête au 1/7, pas au 1/4). L'Ombre n'a presque pas de liseré or. Aucune articulation visible. La grille au sol est carrée en perspective, pas isométrique 2:1.

**Modèle.** `google/nano-banana-2.1` (texte → image), 16:9, 2K.

**Prompt.** `[STYLE]` + bloc ci-dessous + `[AVOID]` (pas de référence : c'est la première image).

```text
Key art. Dusk on the quay of Port-Glas, a river port built as tiered paper terraces in ink indigo and night indigo, rooftops trimmed with long copper lambrequin lace valances fluttering in the wind, warm pale-copper lanterns. Center stage: a four-person team in full colour mid-fight on a clearly visible isometric tile grid against a giant rat-pony (a pony-sized rat with a worn saddle and a blank prohibition sign hanging from it). Left: a tall woman carrying a coffin strapped diagonally on her back plants it into the ground as cover, wood-shaving paper confetti bursting. Right: a mourner with a very tall pointed veil releases concentric paper rings. Back: a notary with a tall narrow hat flings a paper-airplane contract that pins onto the rat with a plum wax seal. Among them, one ally is a pure black shadow-person with a thin gold rim and no inner detail, moving a split second behind the others like an echo. Background: a giant shadow-theatre screen on the plaza shows the same fight as black shadow play. An empty bell tower without its bell dominates the skyline. Scenery desaturated, characters at full saturation, a theatrical spotlight ellipse on the fight. Leave calm sky space in the upper third.
```

---

### 02. Line-up des quatre classes du MVP

![Line-up des classes](concept-art/02-lineup-classes.png)

**Légende.** De gauche à droite : la Porteuse (cercueil en diagonale, bonnet, bottes larges), le Pleureur (voile pointu lilas, clochette), l'Embaumeuse (tablier trapèze, ceinture de bocaux, râtelier à crochets, sabots), le Notaire (haut-de-forme, plume-rapière, rouleau qui traîne). Sous chacun, une petite silhouette noire.

**Intention.** Vérifier le **contrat de silhouette** : rectangle diagonal, triangle haut, trapèze large, « I » vertical à traîne.

**Ce qu'elle valide.** Les quatre gabarits sont radicalement différents et lisibles d'un coup d'œil ; les accessoires de dos marchent comme marqueurs (cercueil, pointe du voile, crochets, chapeau et rouleau) ; les pieds diffèrent bien d'une classe à l'autre ; les goupilles d'articulation apparaissent (coudes, genoux) ; la correction de saturation a pris (cuivre, lilas, turquoise, prune).

**Ce qu'elle rate.** Les « silhouettes » sous les personnages trichent : ce sont des formes géométriques génériques (un cercueil, un cône, un trapèze), pas les vraies silhouettes des personnages. Seul le Notaire a la sienne. Le test de reconnaissance à 48 px reste donc à faire pour de vrai, ce que font les SVG (§3). Les proportions sont encore trop réalistes (tête au 1/6 environ). Le Pleureur a l'air d'une femme : le genre visé n'est pas lisible.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. Format 21:9, 2K.

**Prompt.** `[STYLE]` + `[REF-PERSOS]` + bloc ci-dessous + `[AVOID]`.

```text
Character line-up on a plain cream paper backdrop with a thin slate floor line, four articulated paper-puppet adventurers standing in front three-quarter view, evenly spaced, same scale, each in their idle character pose. 1) Coffin-Bearer (woman): broad shoulders, wool cap, a long dark wooden coffin strapped diagonally across her back rising above her head, thick-soled wide boots, copper and slate clothes. 2) Mourner (man): a very tall pointed triangular veil in crepe lilac, extremely long sleeves touching the floor, feet hidden, holding a small hand bell. 3) Embalmer (woman): wide leather apron forming a trapezoid, a belt of glass preserving jars making bumps on her silhouette, hooks on a back rack, clogs, turquoise and pale copper. 4) Notary (man): very tall narrow top hat, slim body, a long contract scroll trailing three tiles behind him on the floor, quill worn at the belt like a rapier, pointed shoes, ink indigo and plum. Below each character, the same character as a solid black silhouette at small size to prove instant recognition. Each silhouette shape is radically different: diagonal rectangle, tall triangle, wide trapezoid, vertical I with a horizontal tail.
```

---

### 03. Fiches de héros : Clotilde (Porteuse) et Maître Anselme (Notaire)

![Fiches de héros Clotilde et Anselme](concept-art/03-fiches-heros-clotilde-anselme.png)

**Légende.** Deux fiches de personnage superposées. Pour chacun : face ¾, dos ¾, une pose d'action (Clotilde plante son cercueil dans une gerbe de copeaux ; Anselme déroule un contrat scellé de cire prune, qui s'envole en avion de papier) et une vue éclatée des pièces de la marionnette avec leurs goupilles.

**Intention.** Montrer que le **rig de marionnette** (02 §8.7) produit des personnages attachants et que la vue éclatée est exactement ce qu'un agent devra produire : des pièces séparées, avec leurs pivots.

**Ce qu'elle valide.** La référence d'identité marche très bien : les deux héros sont fidèles à la line-up (vêtements, couleurs, accessoires). La vue éclatée montre bien la logique de pièces et de goupilles. Le clin d'œil et le demi-sourire de Clotilde donnent du caractère sans détail de visage. Le couvercle de dentelle du cercueil est réussi.

**Ce qu'elle rate.** La vue éclatée n'a pas 17 pièces vraiment séparées (le torse et les bras restent souvent soudés), et son bassin en « culotte » prête à rire involontairement. Les proportions sont toujours trop réalistes. Le dos ¾ de Clotilde n'a pas la dentelle du couvercle. Le fond indigo encadre les planches au lieu du papier crème demandé.

**Modèle.** `google/nano-banana-2.1/edit`, références : key art 01 **et** line-up 02. Format 1:1, 2K.

**Prompt.** `[STYLE]` + bloc de références + bloc ci-dessous + `[AVOID]` dans lequel `religious symbols, crosses;` a été inséré après `grim reaper skeletons;`.

```text
REFERENCES: The first attached image is the approved key art (style reference only). The second attached image is the approved class line-up: keep the design of its first figure (the Coffin-Bearer woman with wool cap, copper jacket, slate trousers, coffin on her back) and of its fourth figure (the Notary with tall top hat, ink-indigo coat, plum waistcoat, trailing scroll, quill-rapier) consistent, but make them slightly more stylized: head one quarter of body height, small round pivot pins visible at every joint.

Two character sheets on cream paper, stacked one above the other in this square image, each sheet with a front three-quarter view, a back three-quarter view, one action pose and an exploded puppet-parts view showing the separate cut-out pieces (head, torso, pelvis, two-segment arms and legs, mitten hands, feet, back accessory, tool) laid out flat with small brass pivot pins. TOP, Clotilde, Coffin-Bearer: tall, strong, wry half-smile, wool cap in slate, patched copper jacket, coffin with a lace-pattern lid strapped diagonally across her back; action pose: slamming the coffin upright into the ground as cover, paper wood shavings flying. BOTTOM, Master Anselme, Notary: thin, elegant, ironic eyebrows, very tall narrow ink-indigo top hat, plum waistcoat, a contract scroll trailing far behind on the floor, quill sheathed like a sword; action pose: unrolling a contract that folds itself into a paper airplane while a plum wax seal stamps in mid-air. Both clearly adults in their thirties to forties, expressive through posture rather than facial detail. The coffin is plain wood with a lace motif, no cross or religious symbol.
```

---

### 04. Combat en jeu avec interface : les Salines

![Combat dans les Salines avec interface](concept-art/04-combat-salines-ui.png)

**Légende.** Capture de jeu fictive. Grille losange sur les marais salants : bassins roses et turquoise, tas de sel coniques à encoches, digues à rambarde ajourée, moulin au loin. En haut, les ennemis sur leurs socles crénelés carmin, avec pancartes d'intention (Huissier, Commis à mallette, Rentier en chaise à porteurs, Anguille qui jaillit d'une case d'eau). En bas, l'équipe sur ses disques turquoise, une Ombre sur son disque pointillé, un Spectre à terre. Cases menacées hachurées, zone alliée semée de gouttes. Interface de papeterie : fiches, onglets, tampons, huit emplacements de sorts, minuteur en bande de papier.

**Intention.** C'est l'image la plus importante : elle vérifie que la DA **ne recule jamais devant la lisibilité tactique** (02 §8.9).

**Ce qu'elle valide.** Toute la table de lisibilité fonctionne en image : disque plein, disque pointillé, disque crénelé, hachures à 45°, semis de gouttes, pancartes avec icône et flèche. La hiérarchie est juste : les télégraphes et les acteurs dominent, le décor recule. L'interface « papeterie » est crédible et sans texte. C'est la cible la plus proche de ce que le code sait produire (aplats, formes simples) : voir le SVG 02.

**Ce qu'elle rate.** Plusieurs écarts graves avec la bible :
- **Le Spectre est allongé au sol, comme un contour de scène de crime.** La bible veut une découpe **debout qui flotte**, en pointillé « à découper ». Le contour couché est une connotation à bannir.
- **Une croix sur le cercueil** et une **étoile à six branches** dans un emplacement de sort : symboles religieux réels, interdits par la charte (« aucun sacré réel »).
- La Pleureuse a perdu son voile pointu, et la Porteuse porte son cercueil sur l'épaule au lieu du dos : les silhouettes de classe se brouillent.
- La grille est un damier en perspective, pas une isométrie 2:1 de 64 × 32.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K.

**Prompt.** `[STYLE]` + `[REF-PERSOS]` + bloc ci-dessous + `[AVOID]`.

```text
In-game screenshot of a turn-based tactical combat, isometric 2:1 diamond grid of 64x32 tiles clearly visible, set in salt marshes: a checkerboard of pale pink and turquoise salt ponds made of translucent paper layers, a few water tiles inside the grid, white cone-shaped salt heaps used as cover with three visible notches showing how much they have melted, wooden dikes with lace-cut railings, a windmill in the background. Enemies: a bailiff in a long coat and bowler hat, a thin clerk holding a briefcase like a shield, and an elite rich man in a verdigris sedan chair carried by two exhausted porters; a long striped eel arches out of a water tile. Each enemy stands on a carmine notched saw-tooth disc base with a small paper placard above its head showing an icon and an arrow toward its next target. Player team: a coffin-bearer, a mourner and a notary in full colour on solid turquoise disc bases; one ally is a black shadow-person with a thin gold rim on a dotted gold disc base; one fallen ally is a white paper cut-out with a dotted cut line and a tiny scissors mark, floating slightly above the ground. Tiles threatened next turn are carmine with 45-degree hatching; an ally zone is speckled with turquoise paper drops. Scenery desaturated and dimmed like a stage under work light, actors fully saturated. Bottom of the screen: an interface made of stationery index cards, folder tabs, round rubber-stamp buttons and a row of eight square spell slots with paper icons, a turn timer drawn as a paper strip; all text replaced by neutral placeholder bars.
```

---

### 05. Carte du monde : la Maquette du Registre

![Carte du monde : la Maquette du Registre](concept-art/05-carte-maquette-registre.png)

**Légende.** Une carte dépliante en relief sur un bureau d'administration, sous une lampe. Le fleuve de calque indigo part du clocher, longe les vergers en terrasses, le quartier ceint de la Ligue (ogives et topiaires), la colline des Hospices aux lits alignés, Port-Glas, les Faubourgs entassés, et finit dans les salines roses et turquoise. Des volets encore pliés portent un gros tampon carmin. Deux cloches de cuivre, des cercles concentriques sur les combats en cours, trombones, stylo, tampon.

**Intention.** La carte du monde comme objet diégétique : un dossier qu'on déplie au fil des Chantiers (régions fermées = volets pliés et tamponnés).

**Ce qu'elle valide.** La métaphore marche immédiatement : on comprend les régions fermées, l'ordre du fleuve et les points chauds. Chaque région a son couple de couleurs et se lit à la silhouette (vergers ronds, ogives, lits, toits indigo, cabanes). C'est la cible la plus « vendeuse » du lot.

**Ce qu'elle rate.** **Le clocher a une cloche**, alors que le Clocher sans fond doit être vide et plonger dans le sol. La lampe projette un cône dégradé (interdit : la lumière doit être un gel ou un projecteur à aplat). Les volets pliés montrent un sceau illustré plutôt qu'un simple tampon rond.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K.

**Prompt.** `[STYLE]` + paragraphe de référence ci-dessous + bloc ci-dessous + `[AVOID]`.

```text
REFERENCE: The attached image is the approved key art of the project. Use it ONLY as the style reference: same paper material, same torn scenery edges and crisp actor edges, same layered drop shadows from top-left, same palette and lighting logic. Do not copy its composition.
```
```text
A large fold-out paper world map lying on an administrative desk, seen from a three-quarter top view, lit by a desk lamp from top-left. The map is a pop-up diorama of one river valley: a long river of translucent night-indigo tracing paper springs at the foot of a very tall dark bell tower that plunges into the ground at the top of the map, then flows down past terraced orchards with round paper trees, a walled quarter of tall ogive-windowed mansions and topiary gardens in verdigris and plum, a hill covered by an endless hospital with rows of tiny beds, a tiered indigo port town with copper lace, overflowing suburbs of stacked shacks, furniture and vegetable plots, and ends in pink and turquoise salt marshes by the sea. Several panels are still folded shut, showing only the blank back of the paper and a large round carmine rubber-stamp shape. Small copper bells sit on two regions. Concentric paper circles pulse on spots where fights are happening. Paper clips, a pen and a rubber stamp lie on the desk around the map.
```

---

### 06. Région A : les Faubourgs (porte gratuite)

![Les Faubourgs](concept-art/06-region-faubourgs.png)

**Légende.** Des faubourgs où rien n'a été jeté depuis trois siècles : cabanes empilées sur des cabanes, falaise d'armoires, de chaises et de lits, choux bicentenaires grands comme des fauteuils, napperons à chaque fenêtre, draps blancs, lierre qui a avalé une brouette. Deux rats-poneys flairent un fauteuil renversé. Une oie tricentenaire à lunettes toise la rue depuis son balcon.

**Intention.** La première zone du jeu, gratuite : elle doit être drôle, mélancolique, encombrée et pourtant lisible.

**Ce qu'elle valide.** Le ton : l'humour visuel muet de l'accumulation (la falaise de meubles, les choux géants, l'oie) fonctionne. La palette ardoise et olive sur papier crème est juste. Les napperons ne servent que de bordure d'architecture, comme le veut la règle des dentelles.

**Ce qu'elle rate.** La rue n'a pas de vraie grille de combat : quelques dalles, aucune case lisible. Les rats-poneys sont des rats ordinaires (ni selle, ni pancarte). Le niveau de détail (des centaines de meubles) est **le plus difficile à atteindre par le code** : voir §5.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K.

**Prompt.** `[STYLE]` + paragraphe de référence ci-dessous + bloc ci-dessous + `[AVOID]`.

```text
REFERENCE: The attached image is the approved key art of the project. Use it ONLY as the style reference: same paper material, same torn scenery edges and crisp actor edges, same layered drop shadows from top-left, same palette and lighting logic. Do not copy its composition, and do not reuse its indigo night palette: this scene is a grey late afternoon.
```
```text
Environment concept, isometric view of overflowing suburbs and allotment gardens where nothing has been thrown away for three hundred years: shacks built on top of other shacks, cliffs made of stacked wardrobes, chairs and beds, two-hundred-year-old cabbages the size of armchairs, attic windows spilling old furniture, crooked chimneys, plain white sheets drying on lines, lace doilies pinned on every windowsill, a mass of ivy that has swallowed a wheelbarrow. Palette dominated by slate and heath olive with cream paper. A narrow street forms a clear isometric tile grid where some tiles hold pushable furniture. Two rat-ponies sniff around a toppled armchair; a three-hundred-year-old goose with tiny spectacles glares from a balcony. Grey late-afternoon stage light, long soft layer shadows, torn fibrous edges on every scenery piece, crisp cut edges on the creatures. Funny, melancholic, cluttered yet perfectly readable.
```

---

### 07. Région B : les Vergers de l'automne refusé

![Les Vergers de l'automne refusé](concept-art/07-region-vergers.png)

**Légende.** Des vergers en terrasses qui refusent l'automne depuis trois siècles : arbres ronds encore verts dans un paysage cuivré, fruits trop mûrs qui ne tombent jamais, flaques collantes sur la grille, échelles, grand pressoir à vis de la Ligue où des rentiers en haut-de-forme trinquent. Un frelon ivre vole de travers. Sur un arbre, une feuille morte a été recollée à la branche avec du ruban adhésif.

**Intention.** Montrer qu'une région peut changer complètement d'ambiance (chaude, décadente, ivre) en gardant la même matière et la même palette.

**Ce qu'elle valide.** Le contraste vert contre cuivre dit « automne refusé » sans texte. La feuille recollée est exactement le genre de gag muet attendu. La grille en terrasses montre un vrai relief tactique (niveaux, échelles). Les rentiers de la Ligue sont lisibles comme faction (haut-de-forme, prune).

**Ce qu'elle rate.** Les fruits sont tous des prunes : il manque de variété. Le personnage assis au pied de l'échelle a l'air d'un enfant : à éviter dans une zone de beuverie (PEGI 16, oui, mais aucune ambiguïté sur l'âge). La grille est carrée et en perspective, pas isométrique. Les murs de terrasse ont des bords nets alors que le décor devrait avoir des bords déchirés.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K.

**Prompt.** `[STYLE]` + paragraphe de référence ci-dessous + bloc ci-dessous + `[AVOID]`.

```text
REFERENCE: The attached image is the approved key art of the project. Use it ONLY as the style reference: same paper material, same torn scenery edges and crisp actor edges, same layered drop shadows from top-left, same palette and lighting logic. Do not copy its composition or its night palette: this scene is a warm late afternoon.
```
```text
Environment concept, isometric view of terraced orchards that have refused autumn for three centuries: round paper-cut trees still fully green in a copper autumn landscape, heavy overripe fruits hanging without ever falling, a few fallen fruits leaving sticky puddles on the tile grid, wooden ladders, a huge screw wine press in the background owned by an aristocratic league, a drunken hornet flying crooked. Palette: pale copper and night indigo with cream paper, plum accents on the fruit. Late-afternoon theatre gel, very long indigo layer shadows, torn fibrous edges on scenery, crisp cut edges on the creatures. One tree has visibly re-glued a dead leaf back onto its branch. Warm, decadent, slightly drunk atmosphere, perfectly readable.
```

---

### 08. Planche du bestiaire

![Planche du bestiaire](concept-art/08-planche-bestiaire.png)

**Légende.** Une planche de cabinet de curiosités en 3 × 3 : rat-poney sellé avec sa pancarte vierge, vieille oie à lunettes, chat famélique, lierre qui a avalé une brouette, pigeon en chapeau melon et sacoche, anguille qui porte un vieil hameçon comme une médaille, saunier au grand râteau, rentier dans sa chaise à porteurs. Chaque case a son étiquette vide et sa silhouette noire dans un coin. La neuvième case est vide : les attaches sont ouvertes et des empreintes de pattes sortent du cadre. Le spécimen est parti tout seul, puisque rien ne meurt.

**Intention.** Vérifier que chaque créature a une silhouette radicalement différente et un gag muet, et que la règle « pas de mascotte ronde et duveteuse » tient.

**Ce qu'elle valide.** Les huit silhouettes sont toutes distinctes. Les gags muets fonctionnent (hameçon-médaille, chapeau du pigeon, case vide). C'est la planche la plus proche du style « aplats découpés » que le code produit (voir SVG 03). Elle est directement réutilisable comme fiche de travail pour les agents.

**Ce qu'elle rate.** Le chat n'a pas ses neuf marques barrées. Le saunier n'a pas de visage, contrairement aux autres humains. Le rat-poney porte une pancarte vierge mais sans le symbole d'interdiction. Les cadres sont lourds (indigo plein) au lieu d'épingles sur papier crème. Le rentier est en vert-de-gris : c'est voulu (la dorure de la Ligue), mais à côté de l'eau turquoise il se confond.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. Format 1:1, 2K. **Deuxième essai** : le premier (prompt de la bible, avec spécimens « épinglés », humains compris, et la phrase « did not stay dead ») a été refusé par le modèle (§4). Le préfixe a été raccourci et le vocabulaire adouci.

**Prompt exact (essai 2, complet).**

```text
STYLE: Layered cut-paper diorama in a European paper-theatre and shadow-puppet tradition. Every shape is a flat matte paper cut-out with crisp scissor-cut edges and a thin pale cardboard edge highlight on the lit side. No outlines, no ink lines, no gradients, no gloss, no painterly texture. Volume comes only from stacked paper layers, each casting a short, slightly soft drop shadow toward the bottom-right from a single top-left light. Subtle paper-fiber grain over everything. Strict palette, flat fills only: cream paper #F1E6CF, shadow black #15131C, night indigo #23264F, ink indigo #3E4A94, wash blue #8FA3CF, lock turquoise #2E8C8A, verdigris #6FA58C, heath olive #7C7A3A, copper #B3612F, pale copper #E6A374, seal carmine #A3243B, announcement pink #E3A1A8, plum #5E2F5B, crepe lilac #A68AC0, slate #5A5F6B. Whimsical, funny, readable silhouettes first. No text, no letters, no numbers, no logos.

REFERENCE: The attached image is the approved key art of the project (its saddled giant rat is the rat-pony). Use it ONLY as the style reference: same paper material, same crisp edges, same layered drop shadows, same palette. Do not copy its composition.

A cabinet-of-curiosities display board made of cream card, like a museum catalogue page: nine paper figurines arranged in a neat 3x3 grid, each held by small brass corner clips, each with an empty paper label below and a small solid black silhouette of itself in the corner of its cell. 1) Rat-pony: pony-sized rat with a worn leather saddle and a small blank round sign hanging from the saddle. 2) A very old goose with tiny round spectacles and a very long S-shaped neck. 3) A skinny scruffy cat with a neck tag showing nine small tally marks. 4) A mass of ivy with heart-shaped cut leaves that has swallowed a wheelbarrow, one wheel still sticking out. 5) A plump pigeon wearing a minuscule bowler hat and a tiny satchel. 6) A long striped eel arching out of a small paper wave, an old fishing hook worn like a medal. 7) A stocky salt-marsh worker with a huge wooden salt rake and white salt crystals on his shoulders. 8) A pompous rich man sitting in an ornate verdigris sedan chair carried by two tired porters. 9) The ninth cell is empty: open brass clips and a trail of small paw prints walking out of the frame, as if its figurine simply left. Every figurine has a radically different silhouette, a funny wordless detail and crisp scissor-cut edges.

AVOID: skulls, skeletons, Day of the Dead imagery, marigold flowers, bunting; chibi big-head proportions, round fluffy mascot monsters; thick black ink outlines, scratchy linework; 3D render, soft airbrush gradients, glow effects, photorealism; any readable text, numbers, letters, logos, watermarks, signatures.
```

---

### 09. Ville-hub sociale : la place de Port-Glas

![La place de Port-Glas](concept-art/09-hub-port-glas.png)

**Légende.** Début de soirée sur la place de Port-Glas. Des groupes de joueurs en couleur autour d'un feu, d'autres devant le tableau d'annonces. L'Agence d'intérim, façade sévère frappée d'un énorme sceau de cire. Le mur des noms en relief. Un orgue de Barbarie à carton perforé. Le bac à lambrequins qui accoste. Sur les murs de papier, quelques Ombres noires passent, moins nombreuses que les vivants.

**Intention.** Le hub doit donner envie de rester : chaleur, petits groupes, présence discrète des absents.

**Ce qu'elle valide.** La règle du « 1 pour 3 » est respectée : environ 5 Ombres pour une vingtaine de vivants, et la couleur domine. Le mur des noms, l'orgue et le bac racontent la ville sans un mot. L'architecture est cohérente avec la key art (mêmes maisons, mêmes lanternes).

**Ce qu'elle rate.**
- **Une guirlande de dentelle est tendue en travers de la rue** (en haut à droite) : c'est exactement ce que la bible interdit (risque de confusion avec les guirlandes de fête des morts).
- Le sceau de l'Agence est en carmin, couleur réservée au danger. Il devrait être un tampon rond en indigo encre.
- Plusieurs personnages ont des proportions d'enfant. Aucun ne porte de marqueur de classe (voile, cercueil, chapeau) : on voit « des gens », pas « des joueurs ».
- Les Ombres des rues devraient être des projections déformées à 60 % sur les murs. Ici ce sont des personnages noirs debout dans la rue, et certains ont un liseré or (réservé au combat et au survol).

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K.

**Prompt.** `[STYLE]` + paragraphe de référence ci-dessous + bloc ci-dessous + `[AVOID]`.

```text
REFERENCE: The attached image is the approved key art of the project, showing Port-Glas. Use it as the style and architecture reference: same paper material, same indigo houses with copper lambrequin lace and lanterns, same torn scenery edges and crisp actor edges, same layered drop shadows from top-left. Do not copy its composition. Style corrections compared to the reference: player characters wear saturated palette colours (copper, crepe lilac, lock turquoise, plum, slate, pale copper) instead of dark navy; stylized puppet proportions with the head one quarter of the body height; small visible round pivot pins at the joints.
```
```text
Isometric view of the central plaza of Port-Glas at early evening, a lively social hub. Around a campfire on the quay, players in full colour gather in groups of two to four, some waving, some pointing at a notice board. The temp agency building has a stern facade with folder-tab shaped windows and a huge round rubber-stamp shape across it. A tall wall of names cut out in relief stands on one side; a mechanical barrel organ with a punched cardboard book sits on the quay; a flat-bottomed ferry boat with a lambrequin awning arrives full of passengers. On the cream paper walls, a few long black shadow-people are projected like shadow-theatre silhouettes walking beside the crowd, clearly fewer than the coloured players (about one shadow for every three people). Ink indigo and copper dominate, warm pale-copper lanterns, lace valances fluttering. Busy but readable, the colourful humans always dominate the image.
```

---

### 10. Le moment signature : les Coulisses des Ombres

![Les Coulisses des Ombres](concept-art/10-coulisses-des-ombres.png)

**Légende.** Les coulisses d'un théâtre de papier, dans l'Agence. Sur des gradins de bois, des dizaines d'Ombres noires à liseré or sont rangées debout sur leurs tiges, chacune avec son étiquette vierge et sa silhouette de classe (haut-de-forme, voile pointu, cercueil, tablier). Au premier plan, une Pleureuse en lilas choisit une Ombre et la soulève de sa fente. Sur l'écran rétroéclairé, cette même Ombre joue déjà une scène avec des personnages en couleur. Dans le coin, une enveloppe à fenêtre scellée de cire.

**Intention.** L'image du jeu : le recrutement d'un ami absent (le Testament). Tendre, drôle, un peu étrange : « personne ne joue seul ».

**Ce qu'elle valide.** C'est **la meilleure image du lot**. Le concept des Ombres se comprend sans légende. Le liseré or est enfin net. Les silhouettes de classe se lisent en noir pur. La Pleureuse est saturée et a la bonne silhouette en triangle. L'écran rétroéclairé relie la coulisse et le combat.

**Ce qu'elle rate.** Le sceau de l'enveloppe est carmin au lieu de cuivre. Les Ombres sont un peu trop serrées pour qu'on lise les étiquettes (en jeu, il faudra une mise en page en rayonnage avec du vide). Les personnages en couleur sur l'écran ont des couleurs pâles, alors qu'une projection devrait être en silhouettes.

**Modèle.** `google/nano-banana-2.1/edit`, référence : key art 01. 16:9, 2K. **Deuxième essai** : le premier (prompt de la bible, avec des silhouettes « suspendues à des tringles » que l'on « décroche ») a été refusé par le modèle, très probablement parce que des dizaines de silhouettes humaines « pendues » déclenchent le filtre de sécurité (§4). Les Ombres sont maintenant **debout sur des tiges** de marionnette, ce qui est aussi plus fidèle au théâtre d'ombres réel.

**Prompt exact (essai 2, complet).**

```text
STYLE: Layered cut-paper diorama in a European paper-theatre and shadow-puppet tradition. Isometric 2:1 camera, no perspective distortion. Every shape is a flat matte paper cut-out: characters and interactive objects have crisp scissor-cut edges with a thin pale cardboard edge highlight on the lit side; scenery has hand-torn fibrous edges. No outlines, no ink lines, no gradients, no gloss, no painterly texture. Volume comes only from stacked paper layers, each casting a short, slightly soft drop shadow toward the bottom-right from a single top-left light. Subtle paper-fiber grain over everything. Strict palette, flat fills only: cream paper #F1E6CF, shadow black #15131C, night indigo #23264F, ink indigo #3E4A94, wash blue #8FA3CF, lock turquoise #2E8C8A, verdigris #6FA58C, heath olive #7C7A3A, copper #B3612F, pale copper #E6A374, seal carmine #A3243B, announcement pink #E3A1A8, plum #5E2F5B, crepe lilac #A68AC0, slate #5A5F6B, and gold #E2B04A used ONLY as the thin rim of the black shadow puppets. Characters are articulated paper puppets with visible pivot joints, head one quarter of body height, mitten hands. Warm, whimsical and tender tone, readable silhouettes first. No text, no letters, no numbers, no logos.

REFERENCE: The attached image is the approved key art of the project. Use it ONLY as the style reference: same paper material, same crisp actor edges, same layered drop shadows from top-left, same palette, same backlit shadow-theatre screen idea. Do not copy its composition. The colourful character must wear saturated crepe lilac and have stylized puppet proportions.

The backstage storage room of a paper puppet theatre inside an old office: long wooden racks hold dozens of flat black shadow puppets standing upright in neat rows, each mounted on a thin vertical wooden control rod slotted into the rack, each pure black with a thin gold rim and no inner detail, each a different silhouette (a figure carrying a long wooden box on its back, a figure with a very tall pointed veil, a figure with a tall top hat, a figure with a wide apron), each with a small blank paper tag tied to its rod. In the foreground a single colourful character, a mourner in a crepe lilac robe with a very tall pointed veil, happily lifts one shadow puppet out of its slot; the chosen puppet's gold rim catches the light and it starts to stand on its own, like a teammate ready to go. Behind them, on a large backlit cream paper screen, the silhouette of that same shadow puppet is already playing a scene side by side with colourful puppet characters. In the lower corner, a window envelope with a copper wax seal rests on a desk, slightly open. Warm backstage work lights, ropes, counterweights, a red curtain edge in plum. Tone: tender and funny: nobody plays alone.

AVOID: skulls, skeletons, Day of the Dead imagery, marigold flowers, bunting; chibi big-head proportions; thick black ink outlines, scratchy linework; 3D render, soft airbrush gradients, glow effects, lens flare, photorealism; any readable text, numbers, letters, logos, watermarks, signatures.
```

---

## 2. Planche récapitulative

| N° | Fichier | Format | Modèle | Référence | Essais | Note de cible (sur 5) |
|---|---|---|---|---|---|---|
| 01 | `concept-art/01-key-art-quai.png` | 16:9, 2752 × 1536 | nano-banana-2.1 | aucune | 1 | 3,5 (ambiance juste, héros trop sombres) |
| 02 | `concept-art/02-lineup-classes.png` | 21:9, 3168 × 1344 | nano-banana-2.1/edit | 01 | 1 | 4 (silhouettes justes, faux test à 48 px) |
| 03 | `concept-art/03-fiches-heros-clotilde-anselme.png` | 1:1, 2048 × 2048 | nano-banana-2.1/edit | 01 + 02 | 1 | 4 (identité tenue, éclaté imparfait) |
| 04 | `concept-art/04-combat-salines-ui.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 1 | 3,5 (lisibilité excellente, symboles interdits) |
| 05 | `concept-art/05-carte-maquette-registre.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 1 | 4,5 |
| 06 | `concept-art/06-region-faubourgs.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 1 | 4 (ton parfait, pas de grille) |
| 07 | `concept-art/07-region-vergers.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 1 | 4 |
| 08 | `concept-art/08-planche-bestiaire.png` | 1:1, 2048 × 2048 | nano-banana-2.1/edit | 01 | 2 (1 refus) | 4 |
| 09 | `concept-art/09-hub-port-glas.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 1 | 3 (guirlande interdite, pas de classes) |
| 10 | `concept-art/10-coulisses-des-ombres.png` | 16:9, 2752 × 1536 | nano-banana-2.1/edit | 01 | 2 (1 refus) | 5 |

---

## 3. Preuve de faisabilité : trois SVG écrits à la main

Ces trois fichiers ont été **écrits directement en SVG par un agent**, sans image de départ, sans vectorisation et sans décalque des images ci-dessus. Ils appliquent la bible à la lettre :
- **palette** : un script relève toutes les couleurs hexadécimales des trois fichiers. On en trouve 14, toutes dans les 16 jetons, et aucune autre (`grep -ohE '#[0-9A-Fa-f]{6}' svg/*.svg | sort -u`) ;
- **aucun contour** : chaque pièce est un aplat. Le volume vient d'un filtre unique `decoupe` : une **ombre portée** en Indigo Nuit à 35 %, décalée vers le bas à droite, et un **liseré de tranche** en Papier à 60 %, décalé de 1,5 px vers la lumière ;
- **décor déchiré, acteurs nets** : le décor passe par un filtre `dechire` (bruit fractal à 2 octaves et déplacement de 3 à 5 px), alors que les acteurs gardent leurs bords nets ;
- **un seul grain de papier** pour toute l'image (bruit de fibres en multiplication) ;
- **lumière de scène** (SVG 02) : le décor passe par une matrice qui ramène la saturation à 40 % et la luminosité à 85 %, alors que les acteurs et les télégraphes restent à 100 % ;
- **rig nommé** : les groupes s'appellent `torse`, `bras_D_bas`, `pied_G`, `dos_cercueil`, etc., avec une goupille visible à chaque pivot. Une animation se réduit à une rotation autour de l'origine du groupe ;
- **test de silhouette à 48 px** : un encart rend le même personnage en noir plein, par un filtre et non par un second dessin.

### SVG 01. Personnage : la Porteuse

![SVG Porteuse, rendu de contrôle](concept-art/svg/rendus/01-personnage-porteuse.png)

Fichier source : [`concept-art/svg/01-personnage-porteuse.svg`](concept-art/svg/01-personnage-porteuse.svg) (environ 11 Ko). Le PNG ci-dessus est un rendu de contrôle fait par Chrome sans interface.

Ce qu'il prouve : le **1/4** de la tête est atteint (ce que l'IA n'a jamais réussi) ; la silhouette « rectangle diagonal » se reconnaît à 48 px ; les mitaines, les bottes à semelle épaisse et la dentelle du couvercle (ajours de 3 px) tiennent ; le clin d'œil et le demi-sourire suffisent à donner un caractère.
Ce qui manque : la vue est presque de face (le vrai ¾ demande un second jeu de pièces) ; les pièces sont des primitives simples (rectangles arrondis), donc l'ensemble est plus « graphique » et moins artisanal que les images 02 et 03.

### SVG 02. Portion de grille de combat isométrique (Salines)

![SVG grille de combat, rendu de contrôle](concept-art/svg/rendus/02-grille-combat-salines.png)

Fichier source : [`concept-art/svg/02-grille-combat-salines.svg`](concept-art/svg/02-grille-combat-salines.svg) (environ 14 Ko).

Ce qu'il prouve : une **vraie isométrie 2:1** avec des cases de 64 × 32 (un motif de losanges calé sur la case (0,0) ; centre de la case (i,j) = (400 + 32(i − j), 140 + 16(i + j))) ; **toute la table de lisibilité de la bible** (disque plein, disque pointillé or, disque crénelé carmin, losange neutre, hachures à 45°, semis de gouttes, pancarte d'intention avec flèche vers la cible, réservation fantôme en calque, Spectre **debout** en pointillé de découpe avec ciseaux) ; une Ombre noire à liseré or **sans détail intérieur**, obtenue en deux passes (contour or élargi, puis aplat noir) ; la lumière de scène appliquée au seul décor.
Ce qui manque : la richesse du décor de l'image 04 (digues ajourées, moulin détaillé, interface) ; les tas de sel sont rudimentaires.

### SVG 03. Créature : le Rat-Poney

![SVG Rat-Poney, rendu de contrôle](concept-art/svg/rendus/03-creature-rat-poney.png)

Fichier source : [`concept-art/svg/03-creature-rat-poney.svg`](concept-art/svg/03-creature-rat-poney.svg) (environ 10 Ko).

Ce qu'il prouve : une créature « trop grande, trop vieille », avec rides en découpe, oreille rapiécée et couverture de selle effilochée ; le gag muet de la **pancarte d'interdiction vierge** ; quatre pattes à deux segments et goupilles, partagées par `<use>` (un seul dessin de patte, réutilisé quatre fois avec des angles différents : c'est la leçon de réutilisation de la bible) ; le socle crénelé carmin ; une silhouette lisible à 48 px.
Ce qui manque : le corps est une seule grande forme ; il faudra plus de couches (pelage en découpes, ventre, épaule) pour approcher la profondeur du rat de la key art.

**Verdict sur la faisabilité.** Les trois SVG atteignent la **grammaire** du style (aplats, couches, ombres, tranches, grain, conventions de jeu) et la **lisibilité** demandée, en quelques heures d'agent au total. Ils n'atteignent pas encore la **densité** ni la **chaleur artisanale** des images générées. Cet écart est réel, mesurable et chiffré en §5.

---

## 4. Journal des générations (12 sur 12 utilisées)

| # | Image | Résultat | Commentaire |
|---|---|---|---|
| 1 | 01 key art | livrée | texte → image |
| 2 | 02 line-up | livrée | édition sur référence |
| 3 | 04 combat | livrée | |
| 4 | 05 carte | livrée | |
| 5 | 06 Faubourgs | livrée | |
| 6 | 07 Vergers | livrée | |
| 7 | 08 bestiaire, essai 1 | **refusée** (`no_media_generated`) | Hypothèse : des figures humaines « épinglées » comme des spécimens, plus « did not stay dead », lues comme de la violence. |
| 8 | 09 hub | livrée | |
| 9 | 10 coulisses, essai 1 | **refusée** (`no_media_generated`) | Hypothèse : « des dizaines de silhouettes humaines pendues à des tringles », lu comme une pendaison. |
| 10 | 03 fiches de héros | livrée | double référence 01 + 02 |
| 11 | 08 bestiaire, essai 2 | livrée | figurines tenues par des coins de laiton, case vide = empreintes |
| 12 | 10 coulisses, essai 2 | livrée | Ombres debout sur tiges |

**Leçon à reporter dans la bible (§13.4) :** le prompt 10 et la convention « Ombre au repos suspendue à une tringle » (02 §8.8) ont le même problème de lecture que le modèle d'image. **Un joueur pourrait faire la même lecture.** Il est recommandé de remplacer, **dans le jeu aussi**, « suspendue à une tringle » par « rangée debout sur sa tige dans un râtelier ». C'est plus fidèle au théâtre d'ombres et sans connotation de pendaison. Même remarque pour le Spectre : jamais couché au sol.

---

## 5. Critique honnête et chemin vers cette qualité en jeu

### 5.1 Ce que les images réussissent

1. **Une identité forte et unifiée.** Les 10 images forment un seul monde : même papier, même lumière, mêmes indigo et cuivre. La méthode « key art en référence » a tenu sur tout le lot.
2. **Le ton.** Satire douce, mélancolie, gags muets (feuille recollée, pancarte vierge, case vide du bestiaire, oie à lunettes). On est en PEGI 16 par le ton, jamais par le gore.
3. **La convention des Ombres** se lit sans légende (01, 04, 10). C'est l'argument central du jeu, et il passe en image.
4. **La lisibilité tactique** (04) est déjà au niveau d'un jeu publié : socles codés par la forme, télégraphes, pancartes.
5. **Aucune contamination de l'imagerie de la fête des morts**, aucune IP existante reconnaissable.

### 5.2 Ce que les images ratent (systématiquement)

| Défaut | Images | Gravité | Correction |
|---|---|---|---|
| Proportions réalistes (tête au 1/6 ou 1/7, pas au 1/4) | toutes | haute : c'est la signature des personnages | en jeu, imposée par le rig (SVG 01 la tient) ; pour les prompts, l'IA ignore la consigne |
| Héros sombres et peu saturés, classes illisibles en foule | 01, 04, 09 | haute | carnations et 3 zones de couleur verrouillées par le linter |
| Symboles religieux (croix sur un cercueil, étoile à six branches) | 04 | **critique** (charte) | ajouter `religious symbols, crosses, stars of any religion` au suffixe ; lister ces formes dans le linter d'art |
| Spectre couché, en contour de scène de crime | 04 | **critique** (connotation) | Spectre toujours debout et flottant (SVG 02) ; à écrire noir sur blanc dans la bible |
| Guirlande de dentelle en travers d'une rue | 09 | haute (règle anti-confusion culturelle) | dentelle seulement en bordure d'architecture ; le linter peut le vérifier (une dentelle doit toucher une façade) |
| Carmin hors de son rôle (sceaux, enveloppe) | 09, 10 | moyenne | le carmin reste réservé au danger, le linter de palette le vérifie |
| Grille en perspective ou carrée au lieu de l'isométrie 2:1 | 01, 04, 06, 07 | moyenne (pour une image) ; nulle en jeu | la grille est générée par le moteur (SVG 02) |
| Dégradés et cônes de lumière (lampe, projecteur) | 01, 05 | faible | en jeu : projecteur = ellipse à aplat +15 % |
| Personnages à l'air enfantin | 07, 09 | moyenne (zone de beuverie, public adulte) | gabarits adultes seulement, revus à la planche de contrôle |
| Faux test de silhouette | 02 | moyenne | le test est fait par le linter (rendu noir à 48 px et calcul d'IoU), pas par une image |

### 5.3 L'écart entre ces images et ce que le code produira

Il faut le dire franchement : **les images générées sont plus riches que ce que la voie code produira au lancement.** Elles ont des micro-variations partout (tranches de carton irrégulières, ombres douces de contact entre couches proches, centaines d'objets uniques dans les Faubourgs). Les SVG (§3) montrent que la **grammaire** est atteignable, mais avec un rendu plus « graphique », plus proche du design plat que du diorama artisanal.

Ce qu'il faudra pour combler l'écart, par ordre d'impact :

1. **Le shader de papier fait 50 % du travail.** Grain de fibres, variation de luminosité de ±3 % par pièce (graine = identifiant de la pièce), tranche claire côté lumière, et **ombre de contact** (une deuxième ombre courte et sombre quand deux couches se touchent). En jeu, c'est un shader de fragment WebGL appliqué à l'atlas, pas un filtre SVG : les filtres `feTurbulence` coûtent trop cher en temps réel et ne servent qu'au prérendu.
2. **Des générateurs, pas des dessins, pour le décor.** La falaise de meubles de l'image 06 représente environ 150 pièces. À la main, c'est intenable ; avec un générateur paramétrique (`armoire(largeur, hauteur, portes, tiroirs, graine)`, `chaise(style, graine)`, puis un empileur sous contrainte de gravité), c'est un après-midi d'agent pour une famille d'objets réutilisable partout. Même logique pour les façades à lambrequins (générateur de dentelle par symétrie, déjà prévu en 02 §8.4), les arbres ronds des Vergers et les tas de sel.
3. **Des pièces de personnage plus riches que des primitives.** Les rectangles arrondis du SVG 01 doivent devenir des **formes dessinées par courbes**, avec 2 ou 3 couches par pièce (doublure, revers, pièce rapportée). C'est le poste qui demande le plus de jugement humain : il faut prévoir l'essentiel des 3 h de revue hebdomadaire de l'auteur sur les 4 classes du MVP, puis réutiliser le rig pour les PNJ.
4. ~~Une planche de contrôle comparative à côté de l'image générée.~~ **Abandonné (révision)** : noter chaque scène en code à côté de l'image IA qui lui sert de cible reviendrait à faire concevoir la DA par un générateur et à la faire recopier par des agents. Le spike S2 compare les rendus du code à des **captures de jeux du genre** et à la **planche maîtresse validée en code**, devant un panel de joueurs (02 §9.9).
5. **Les règles de lint issues de cette séance** : interdiction des formes religieuses (croix, étoiles à 6 ou 8 branches hors motifs de dentelle validés), dentelle obligatoirement fixée à une façade, carmin limité aux rôles de danger, test de silhouette réel à 48 px avec IoU ≤ 0,70 entre classes, gabarit adulte (tête au 1/4).
6. **Accepter un style un cran plus graphique, et plus dur, au lancement.** Si le spike S2 montre un écart trop grand, la bonne réponse n'est **pas** de réintroduire des images générées (cela casserait la promesse « 100 % code », qui est un argument de la proposition). C'est de **simplifier et de durcir** : moins d'objets mais plus gros, plus de vide, plus de théâtre, des découpes acérées, des ombres dures et une lumière nocturne (02 §8.1 règles 8 et 9). Révision : les SVG de preuve ont été jugés trop proches du « flat design » générique (têtes rondes, visages absents, animaux mignons) ; la prochaine preuve est une **marionnette animée en moteur** avec un visage expressif en découpe, pas une image fixe.

### 5.4 Recommandations immédiates

- ~~Garder comme cibles de référence pour le spike S2 : 04, 10, 08, 05.~~ **Révision** : aucune image générée n'est une cible de production. Les leçons de composition (aplats francs de 08 et 10, lisibilité de 04, métaphore de 05) sont réécrites en **fiches de scène textuelles** dans le 02 §13.
- **Fait dans la bible (02)** : Ombre au repos debout sur sa tige ; Spectre jamais couché ; symboles religieux, capuches pointues, couvre-chefs ethniques et gabarits d'enfant ajoutés au suffixe négatif et au linter (§8.14) ; sceaux de cire en prune ou en cuivre, jamais en carmin ; Pleureuse redessinée (mantille en dôme et mouchoir-étendard) ; 3 carnations brunes.
- **Publication** : ces images ne sont jamais présentées comme des visuels du jeu. Elles sont montrées **une fois, comme exploration divulguée**, sur la page « Comment ce jeu est fait ». Seuls les SVG, leurs rendus et les captures du moteur servent de démonstration du pipeline.

---

## 6. Fichiers produits

- `concept-art/01-key-art-quai.png`
- `concept-art/02-lineup-classes.png`
- `concept-art/03-fiches-heros-clotilde-anselme.png`
- `concept-art/04-combat-salines-ui.png`
- `concept-art/05-carte-maquette-registre.png`
- `concept-art/06-region-faubourgs.png`
- `concept-art/07-region-vergers.png`
- `concept-art/08-planche-bestiaire.png`
- `concept-art/09-hub-port-glas.png`
- `concept-art/10-coulisses-des-ombres.png`
- `concept-art/svg/01-personnage-porteuse.svg` et son rendu `concept-art/svg/rendus/01-personnage-porteuse.png`
- `concept-art/svg/02-grille-combat-salines.svg` et son rendu `concept-art/svg/rendus/02-grille-combat-salines.png`
- `concept-art/svg/03-creature-rat-poney.svg` et son rendu `concept-art/svg/rendus/03-creature-rat-poney.png`

*Fin du document 04. Documents liés : [01 — game design](01-game-design.md), [02 — univers et direction artistique](02-univers-et-direction-artistique.md), [03 — production et business](03-production-business.md).*
