# GISANT, partie 4 : concept art (voie génération IA à fond)

> **Proposition** : P3 GISANT (nom de travail ; repli « Le Gisant »). Sous-titre : *MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs.*
> **Voie de DA** : génération IA à fond, assumée, divulguée et rendue diégétique (sigle **œil fermé** pour ce qui est rêvé par machine, sigle **main** pour ce qui est bâti par un humain).
> **Date** : 4 décembre 2026. **Auteur de cette partie** : directeur artistique (agent), à partir de la [bible artistique](02-univers-et-direction-artistique.md) (§10 et §14) et du [game design](01-game-design.md).
> **Statut de ces images** : exploration interne de DA. **Aucune n'est validée pour un usage public** (bible §10.12 : « aucune image non validée en public »). Toutes portent, de droit, le sigle œil fermé : elles sont la matière du Rêve, rien de plus.
>
> **Mise à jour v2 (après revue)** : ces images ont été produites avec Nano Banana, **désormais exclu de la production** tant que sa licence n'est pas validée pour un jeu PEGI 16 (les conditions de Google interdisent les clients destinés aux moins de 18 ans). Elles **ne sont ni publiables ni réutilisables** comme références de production, et le spike S2 sera refait avec des modèles admis. Elles montrent aussi les **designs de classes de la v1**, abandonnés : le Fossoyeur (devenu Puisatier), la Sangsue au masque à bec (remplacée par la Harponneuse), le Reliquaire à cage (devenu Échafaudeur). Voir le §5, qui fait foi.

---

## 0. En bref

- **11 images livrées** (10 sujets de la bible, plus une retouche ciblée du moment signature), toutes générées par **Nano Banana 2.1** sur fal :
  - `google/nano-banana-2.1` (texte vers image) pour les **deux planches maîtresses** : la key art (style, palette, lumière) et la planche des quatre classes (personnages) ;
  - `google/nano-banana-2.1/edit` (édition multi-références) pour **toutes les autres**, avec la key art en référence de style et, quand des personnages apparaissent, la planche des classes en référence de personnages. C'est exactement le schéma du pipeline de la bible (§11.2 : « planches maîtresses en références dès qu'elles existent »).
- **Budget** : 11 générations sur les 12 autorisées (2 en texte vers image, 9 en édition dont 1 refusée par le modèle sans image produite, puis relancée avec un prompt reformulé). Résolution 2K, PNG.
- **Sujet non produit** : le n° 8 de la bible, *le Ventre* (région ouverte par un Spasme, absente du MVP), conformément à la note de décompte de la bible. La génération restante a été mieux employée à corriger le **moment signature**, l'image la plus importante pour la page Steam.
- **Verdict honnête en une ligne** : la voie IA tient sa promesse de **richesse et de cohérence** (une même main, une même palette, des personnages reconnaissables d'une image à l'autre) mais **pas encore celle de l'« enluminure rêvée »** : le rendu tire vers la bande dessinée encrée contemporaine plutôt que vers le manuscrit et le vitrail, et plusieurs règles dures de la bible sont violées (fausses lettres, symbole religieux, corps du dieu trop anatomique, couleurs de signal dans le Rêve). Tout cela est corrigeable par le pipeline prévu (LoRA de style, quantification, linter), mais **rien de ceci n'est montrable tel quel**.

---

## 1. Méthode

### 1.1 Chaîne de génération

1. **Planches maîtresses d'abord** (lot 1, en parallèle) : key art 16:9 et line-up des classes 1:1, en texte vers image.
2. **Toutes les autres images** (lot 2, en parallèle) : édition multi-références avec la key art comme « planche maîtresse de style » (référence 1) et la line-up comme « feuille de modèle » (référence 2) quand des personnages apparaissent.
3. **Une relance** (bestiaire refusé, reformulé) et **une retouche ciblée** (porte du moment signature ouverte sur l'antre d'un autre joueur), en édition de l'image elle-même.

| Paramètre | Valeur |
|---|---|
| Modèles | `google/nano-banana-2.1` (images 01, 02) ; `google/nano-banana-2.1/edit` (images 03 à 11) |
| Résolution | 2K (2752 × 1536 en 16:9 ; 2048 × 2048 en 1:1 ; 1792 × 2400 en 3:4) |
| Raisonnement du modèle | `thinking_level: high` |
| Formats | 16:9 pour key art, scènes, carte ; 3:4 pour les portraits en pied ; 1:1 pour les planches (line-up, bestiaire) |
| Post-traitement | **Aucun** (images brutes). Le pipeline de la bible (quantification sur 37 couleurs, contour d'encre unifié, linter) n'a pas été appliqué : ces images montrent donc la sortie du modèle *avant* normalisation. |

### 1.2 Prompts : structure exacte

Chaque prompt est la concaténation, séparée par des lignes vides, de : **préfixe commun** + (consigne de référence, pour les éditions) + **prompt spécifique de la bible** + `Avoid:` suivi du **négatif commun**. Nano Banana n'a pas de champ « negative prompt » : le négatif est donc intégré au texte.

**Écart volontaire par rapport à la bible** : le préfixe de la bible commence par « GISANT dreamed-illumination style ». Le mot « GISANT » a été retiré (« Dreamed-illumination style. ») parce que les modèles qui savent écrire ont tendance à **inscrire en toutes lettres** un nom propre présent dans le prompt ; or le titre doit être posé par code, jamais généré (bible §9.2). Recommandation : corriger le préfixe de la bible dans ce sens.

**[PRÉFIXE COMMUN]** (tel qu'envoyé) :

```
Dreamed-illumination style. A dark mythic fantasy illustration that blends a medieval illuminated manuscript, gothic stained glass and Renaissance anatomical engraving. Matte painted surfaces, hand-made feel, consistent dark ink contour lines of even weight, shading in three flat value bands, no glossy rendering. Strictly limited palette: bone ivory #F1E6CC, crimson #A8263A, bile green #98A83A, vein blue #3A5A9E, deep ink #1C1620, relic gold #E0AA3E used only for thin gilded accents and filigree. Key light from the upper left like sunlight through stained glass: warm gold shafts, cool blue shadows. The world is the body of a colossal nameless god lying dead and dreaming across the land, always depicted as sacred architecture and landscape: ribs as cathedral flying buttresses, teeth as towers, flesh as weathered stone and draped fabric. Never gore, no blood, no exposed organs, no real-world religious symbols. Mood: mature, melancholic, quietly uncanny, with a hint of absurd humor. Strong readable silhouettes, calm low-detail floors, rich detail only on walls and vaults. No text, no letters, no numbers, no logo, no watermark, no signature.
```

**[NÉGATIF COMMUN]** (tel qu'envoyé, après « Avoid: ») :

```
photorealism, glossy digital painting, 3D render look, plastic skin, lens flare, bokeh, volumetric fog haze, anime, chibi, oversized round heads, big round eyes, cute mascot, generic fantasy plate armor, gore, blood, exposed organs, intestines, skulls as decoration, crosses, crescents, six-pointed stars, halos of real religions, extra fingers, deformed hands, garbled text, fake letters, watermark, clusters of small holes, neon colors, teal or violet colors in the background
```

Dans les blocs de prompt ci-dessous, `[PRÉFIXE COMMUN]` et `[NÉGATIF COMMUN]` désignent exactement ces deux textes ; tout le reste est reproduit mot pour mot.

---

## 2. Les images

### 01. Key art : la cathédrale des côtes

![Key art : la cathédrale des côtes](concept-art/01-key-art-cathedrale-des-cotes.png)

**Légende.** Une cordée de quatre Locataires (Fossoyeur, Sangsue, Reliquaire, Insomniaque) charge trois Parasites (la Ronce, l'Escalier, la Masse tassée) dans une nef dont les arcs sont des côtes. Au sol, des chevrons et des anneaux lumineux annoncent les intentions ennemies ; au fond, une petite porte marquée d'une paume ouverte : l'entrée d'un Creux.

**Intention.** Le principe U1 de la bible : « l'idée tient en une image ». La cordée à hauteur d'épaule, jamais la vue zénithale ; le corps du dieu traité en architecture ; la frontière visible entre le Rêve (peint) et le Tracé (marqueurs géométriques).

**Ce qu'elle valide.** La lisibilité des quatre silhouettes de classe en action ; la lumière de vitrail haut gauche ; le « sacré, pas le gore » (aucune chair à vif, la voûte est un drapé de pierre) ; l'idée que le marqueur d'intention au sol se lit même dans une image riche. Elle sert de **planche maîtresse de style** pour toutes les images suivantes.

**Modèle.** `google/nano-banana-2.1` (texte vers image), 16:9, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Wide cinematic key art. Inside a vast cathedral carved in the ribcage of the sleeping god: ivory rib arches rise like flying buttresses, crimson stained-glass light pours between the ribs onto a calm stone-like floor of pale flesh. In the foreground, a party of four human adventurers fights mid-action, seen at shoulder height in three-quarter view: a gravedigger swinging an oversized shovel, a hunchbacked bloodletter with glass tubes on her back stretching a living tube toward an enemy, a massive reliquary-bearer with a tall gold-and-bone cage on his back stepping in front of an ally, and a tall thin insomniac woman in a nightcap raising a lantern on a pole. Facing them, dreamlike creatures born from memories: a coiled thorn bush with a single crimson flower, a nervous creature made of wooden stairs, a hunched heavy mass with its head sunk into its shoulders. On the floor, glowing diegetic markers show what the enemies will do next: simple luminous chevrons and ring shapes on specific floor tiles, clean and geometric, clearly distinct from the painted world. Composition leads the eye from the party to a small wooden door in the background marked with an open-palm emblem. Epic but intimate, tense moment just before impact.

Avoid: [NÉGATIF COMMUN].
```

### 02. Line-up des quatre classes

![Line-up des quatre classes](concept-art/02-line-up-quatre-classes.png)

**Légende.** De gauche à droite : le Fossoyeur (triangle évasé, pelle démesurée), la Sangsue (arc bossu, éventail de tubes de verre), le Reliquaire (rectangle haut, cage d'or et d'os, épaulières d'os), l'Insomniaque (ligne verticale, bonnet à lanterne, perche).

**Intention.** Une feuille de modèle qui fixe les quatre silhouettes dominantes de la bible (§10.4) sur une même ligne de sol, pour servir de référence de personnages.

**Ce qu'elle valide.** Les quatre formes dominantes sont distinctes en silhouette (test L1 à faire en noir plein) ; les proportions adultes ; les outils démesurés comme signature de classe ; l'absence de tout code visuel « mascotte ».

**Modèle.** `google/nano-banana-2.1` (texte vers image), 1:1, 2K. (La bible demandait du 21:9 ; le cadrage carré a été choisi pour la planche de référence, au prix de figures plus petites.)

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Character line-up sheet, four playable classes standing side by side on a plain ivory vellum background with a thin gold filigree border, full body, three-quarter front view, same scale, same ground line, each with a distinct silhouette readable in solid black. Adult proportions, head about one fifth of body height. From left to right: (1) the Gravedigger, wide-based triangular silhouette, oversized iron shovel held diagonally, leather apron, tool belt, hobnailed boots, a small lantern on a hook; (2) the Leech, hunched arc silhouette, fan of glass tubes rising from her back, long gloves, short beaked mask pushed up on her forehead, vials at the belt, crimson accents; (3) the Reliquary, tall rectangular silhouette, a gold and bone reliquary cage on his back taller than his head with old bones visible inside, bone shoulder plates, arms spread in a guarding stance, gold accents; (4) the Insomniac, very tall thin vertical silhouette, nightcap with a tiny lantern at its tip, nightgown under a watchman's long coat, iron-shod slippers, dark blue circles under wide open eyes, a lantern on a long pole, vein-blue accents. Each in a characteristic idle pose. Clean, readable, model-sheet clarity.

Avoid: [NÉGATIF COMMUN].
```

### 03. Odile Sansommeil, l'Insomniaque

![Odile Sansommeil, l'Insomniaque](concept-art/03-odile-sansommeil-insomniaque.png)

**Légende.** Odile, qui n'a pas dormi depuis onze ans, au bord du lac de larmes sous la paupière géante. D'un pincement de doigts, elle déplace un instant : deux copies translucides du prochain geste d'une créature flottent près d'elle, l'une pleine, l'autre en pointillé (les intentions T1 et T2 du combat).

**Intention.** Incarner la classe-signature du game design (§7.4) et sa mécanique (déplacer une intention dans le temps) dans un portrait narratif ; tester la marge d'enluminure.

**Ce qu'elle valide.** La continuité de personnage depuis la line-up (bonnet à lanterne, manteau, perche, cernes) ; la marge de manuscrit avec papillons de nuit ; la mise en image d'une règle de combat sans un mot (plein / pointillé). Les cils-forêt renversée fonctionnent.

**Modèle.** `google/nano-banana-2.1/edit`, références : 01 (style) + 02 (personnages), 3:4, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Reference image 2 is the character model sheet: Odile is the Insomniac class (far right on the sheet); keep her costume, nightcap lantern, coat and pole consistent with it, but she is an adult woman.

Full-body character illustration of Odile, an adult woman who has not slept in eleven years. Very tall and slender, slightly stooped, nightcap whose tip ends in a tiny brass lantern, painted dark blue circles under huge alert eyes, wild hair escaping the cap, white nightgown under a heavy vein-blue watchman's coat with brass buttons, iron-shod slippers. She holds a lantern on a long wooden pole in one hand; with the other she pinches the air as if moving an invisible moment from one place to another, and two faint translucent copies of a creature's next move hover beside her, one solid and one dotted. Background: the edge of a still lake of tears under a giant closed eyelid, eyelashes hanging from the ceiling like an inverted forest, reflections in gold. Expression: exhausted, sharp, faintly amused. Illuminated-manuscript margin with tiny painted moths.

Avoid: [NÉGATIF COMMUN].
```

### 04. Tobie Châsse, le Reliquaire

![Tobie Châsse, le Reliquaire](concept-art/04-tobie-chasse-reliquaire.png)

**Légende.** Tobie porte sur le dos les os de sa mère dans une châsse d'or et d'os ; planté sur un pont-côte de Côtebasse, il étend le bras pour protéger quelqu'un hors champ et parle à la cage par-dessus son épaule.

**Intention.** Le ton de GISANT en un personnage : digne, tendre, un peu drôle ; montrer Côtebasse (la ville dans les côtes) et la diversité des Locataires.

**Ce qu'elle valide.** La cage reste identique à la line-up (référence tenue) tout en changeant de visage, d'âge et de carnation : le multi-référence permet bien de **décliner un même costume sur plusieurs personnes**, ce qui est le besoin de la création de personnage. Côtebasse (fenêtres dans les côtes, flèches gothiques) est immédiatement lisible.

**Modèle.** `google/nano-banana-2.1/edit`, références : 01 + 02, 3:4, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Reference image 2 is the character model sheet: Tobie is the Reliquary class (third from left on the sheet); keep the gold-and-bone cage on his back, bone shoulder plates and overall silhouette consistent with it, but give him the face and build described below.

Full-body character illustration of Tobie, a broad-shouldered middle-aged man, warm brown skin, short grey beard, calm protective eyes. On his back he carries a tall reliquary cage of gold and bone, taller than his head, holding the bones of his mother wrapped in faded crimson cloth; small ex-voto tokens hang from its bars. Bone plates strapped on his shoulders, quilted ivory gambeson, heavy boots, leather straps crossing his chest. He stands planted on a stone-like rib bridge in Côtebasse, one arm extended sideways as if shielding someone just out of frame, and he is quietly talking to the cage over his shoulder. Shafts of gold light cut between two enormous ivory ribs behind him; tiny town windows glow inside the ribs. Dignified, tender, slightly funny.

Avoid: [NÉGATIF COMMUN].
```

### 05. Combat en jeu avec interface (maquette d'écran)

![Combat en jeu avec interface](concept-art/05-combat-en-jeu-avec-ui.png)

**Légende.** Capture simulée d'un Battement en Diastole : grille isométrique sur un sol d'os calme, alliés sur socles sarcelle avec leurs plans fantômes, Parasites sur cases vermillon, intentions marquées, lien tressé violet d'un Accord. Interface « reliure » : frise en haut, anneau-cœur au centre, portraits à gauche, Consignes en pictogrammes « si → alors » à droite, sorts, gouttes de Souffle et empreintes de Pas en bas, bouton « Prêt » en poing.

**Intention.** Répondre à la question la plus dangereuse de la voie IA : **une DA riche reste-t-elle lisible en combat ?** (pari non prouvé listé par la bible, §15). Montrer les deux couches : le Rêve peint dessous, le Tracé net dessus.

**Ce qu'elle valide.** Le principe des deux couches fonctionne visuellement : le sol calme sous la grille, les murs riches hors zone jouable, les couleurs de signal qui ressortent. L'écran tient sans texte (U7). C'est la meilleure preuve que l'idée de « la reliure » est séduisante.

**Ce qu'elle ne valide pas.** L'interface est *peinte* par le modèle, pas *tracée* : en jeu, elle sera du SVG produit par code (sigle main), jamais une image générée. Détails faux : deux Fossoyeurs au lieu d'une Sangsue distincte, trois Parasites au lieu de quatre, des coches au lieu des chiffres I / II, cinq sorts au lieu de six, le panneau de droite liste des alliés et non les défenseurs.

**Modèle.** `google/nano-banana-2.1/edit`, références : 01 + 02, 16:9, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Reference image 2 is the character model sheet: keep the four classes' costumes, props and silhouettes consistent with it (gravedigger with oversized shovel and leather apron; leech with a fan of glass tubes on her back; reliquary-bearer with a tall gold-and-bone cage on his back and bone shoulder plates; very tall thin insomniac with a nightcap ending in a tiny lantern, long watchman's coat and lantern pole). They appear small on the isometric grid.

In-game screenshot mock-up of a turn-based tactics game in fixed isometric 2:1 view. A diamond grid of 9 by 11 tiles on a calm, low-detail floor of pale bone-colored flesh inside a dreamed chamber with ivory rib pillars and a crimson stained-glass window at the back; the background is slightly desaturated and veiled in cool blue. On the grid: four small human characters (gravedigger, leech, reliquary-bearer, insomniac) on round teal base markers, with translucent teal ghost silhouettes showing their planned moves; four dream creatures on diamond-shaped vermilion base markers. Vermilion tile highlights show enemy intentions, some solid and some dotted, each marked with a small engraved roman-numeral-like tick shape (one tick or two ticks, no letters). A braided violet line links two allies and one enemy to preview a combo. Clean flat vector user interface framed like a book binding in ivory vellum with thin gold borders: a top bar split into two columns of four small icon slots, a circular heart-shaped timer at top center with an ivory arc and a segmented gold reserve arc, four ally portraits on the left, a right panel listing enemies each with a small "if-then" pair of pictograms, a bottom bar with six square spell icons, a row of droplet pips and a row of footprint pips, and a round confirm button. All interface elements are pictograms only, no readable text. Sharp, legible, high contrast between the painted world and the vector overlay.

Avoid: [NÉGATIF COMMUN].
```

### 06. Carte du monde (portulan)

![Carte du monde en portulan](concept-art/06-carte-du-monde-portulan.png)

**Légende.** Le dieu couché en travers d'une mer froide : la mâchoire-port et ses navires, la barbe-forêt, la main levée vers des nuages d'or, la paupière close sur un lac, l'oreille en terrasses de nacre, la ville empilée dans les côtes, le ventre en voûtes plissées voilées de brume, les jambes qui se perdent dans le vélin blanc. Roses des vents, rhumbs dorés, cartouches vides pour les noms posés par code.

**Intention.** Faire tenir la géographie entière (dix régions) dans une image de carte ancienne, support de la carte du monde en jeu et du marketing.

**Ce qu'elle valide.** La lecture « un corps = un continent » est instantanée ; les cartouches vides et l'absence de lettres permettent la pose du texte par code dans les trois langues ; la palette tient.

**Ce qu'elle ne valide pas.** C'est l'image qui **viole le plus nettement la bible** : le dieu est lisible comme un **cadavre humain entier** (visage presque crâne, bouche hurlante, jambes et pieds anatomiques). Or la bible interdit « le dieu entier en plan large qui ressemble à une dépouille » (§10.12). À refaire en poussant l'abstraction géographique (reliefs, architectures, aucun visage complet), probablement avec un croquis de mise en page imposé.

**Modèle.** `google/nano-banana-2.1/edit`, référence : 01, 16:9, 2K (la bible demandait du 3:2).

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Wide antique portolan-style world map, hand-painted on aged ivory vellum. Lying across a cold sea, seen from above at a slight angle, the colossal body of a nameless god forms the land itself, depicted as mountain ranges and architecture rather than anatomy: the open jaw is a harbor bay with tooth-towers and ships, the beard is a pale white forest, a single raised open hand rises toward a sky of gold clouds, a closed eyelid shelters a still blue lake, an ear forms a spiral of nacre terraces, the ribcage holds a stacked city with glowing windows, the belly is a region of pleated ochre-green vaults still veiled in mist, the far legs fade into unexplored blank parchment. Compass roses, rhumb lines in thin gold, small painted sea creatures in the margins, empty cartouches left blank for labels added later. Illuminated border with tiny dream creatures. No letters.

Avoid: [NÉGATIF COMMUN].
```

### 07. Région : l'Œil Clos

![Région : l'Œil Clos](concept-art/07-region-oeil-clos.png)

**Légende.** Sous une paupière immense, un lac de larmes immobile ; les cils pendent du plafond comme une forêt renversée. Des bulles de rêve dorées enferment des souvenirs du dieu (un escalier d'enfant, une bille, une ronce). Un chemin de pierres d'ivoire mène à une petite porte marquée de l'œil fermé. Deux minuscules Locataires à lanterne donnent l'échelle.

**Intention.** Tester une région « belle et inquiétante » sans aucun recours au gore, et la lisibilité du sigle œil fermé dans le décor.

**Ce qu'elle valide.** La meilleure image de la série sur le plan de l'atmosphère : le corps devient architecture (piliers-cils, voûtes), les bulles-souvenirs sont un excellent dispositif narratif (et un futur support de collection), la palette bleu de veine / ivoire / or est exactement celle de la bible. Les bulles réutilisent spontanément la Ronce et l'Escalier de la key art : la référence de style transporte aussi le bestiaire.

**Modèle.** `google/nano-banana-2.1/edit`, référence : 01, 16:9, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Environment concept art: beneath an immense closed eyelid lies a perfectly still underground lake of tears. Giant eyelashes hang from the dark curved ceiling like an inverted forest of pale trunks. The water mirrors everything in deep vein blue with soft gold reflections. Large translucent dream bubbles rise slowly from the lake, each containing a tiny painted scene from the god's memories (a child's stair, a spinning marble, a garden bramble), framed like miniature illuminations. A narrow path of slippery ivory stones crosses the lake toward a small wooden door marked with a closed-eye emblem. Two tiny human figures with lanterns give scale. Hushed, beautiful, unsettling.

Avoid: [NÉGATIF COMMUN].
```

### 08. Bestiaire : planche gravée

![Bestiaire : planche gravée](concept-art/08-bestiaire-planche-gravee.png)

**Légende.** Huit Parasites en cellules de planche d'histoire naturelle, chacun avec sa vignette de silhouette noire : la Ronce, l'Escalier nerveux, l'essaim de dents de lait, le Chœur-psautier aux pages de vitrail, la Masse tassée, le Cal cornu stratifié, le Glyphe troué, la Chandelle à pattes de héron.

**Intention.** L'écran Bestiaire (§10.9) et le langage de formes par Humeur (§7.3) : pointu, rond, tassé, vertical, modulaire, troué.

**Ce qu'elle valide.** La seconde meilleure image : chaque créature est **originale, drôle et inquiétante à la fois**, sans rien d'une mascotte ; la **vignette de silhouette** prouve que les formes se lisent en noir plein (règle L1) ; la Ronce, l'Escalier et la Masse sont fidèles à la key art (cohérence de personnage pour des créatures, pas seulement pour des humains). Le format planche est directement réutilisable en jeu.

**Ce qu'elle ne valide pas.** Les pages de vitrail du Chœur portent des **motifs en croix** : symbole religieux réel, interdit par U5 et par le linter (§10.10, règle 8). Le halo de la Chandelle frôle « l'auréole ». Les hachures de gravure sont faibles (la bible prévoit de les poser par shader, pas de les générer).

**Historique.** Premier essai (prompt littéral de la bible) refusé par le modèle sans image (`no_media_generated`, cause non communiquée ; hypothèses : « baby teeth », « holed creature »). Relance avec une formulation adoucie et sans numérotation (pour éviter que des chiffres soient dessinés).

**Modèle.** `google/nano-banana-2.1/edit`, référence : 01, 1:1, 2K.

**Prompt exact (relance, image livrée).**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout. Reuse the designs of the three creatures seen on the right of reference image 1 (coiled thorn bush with a crimson flower, creature made of wooden stairs, hunched heavy grey mass).

Bestiary plate in the style of an engraved natural-history page on ivory vellum, thin gold border and illuminated corners, a clean grid of eight framed cells, each cell with a small color accent (vein blue, soft crimson, bile green, gold, ivory, ink). One whimsical dream creature per cell, drawn with fine engraved hatching and flat color, in side view, with a small solid black silhouette thumbnail in the corner of the cell: a coiled thorn bush with one crimson flower; a nervous little creature made of wooden stairs; three small ivory tooth-shaped critters walking on tiny thin legs; a choir creature shaped like an open hymn book whose pages are stained-glass panes; a heavy hunched grey mass with its head sunk between its shoulders; a horned block of layered stone strata; a floating broken ornamental glyph with missing pieces; a lit candle walking on tall heron legs with a flame like a ring of light. Scientific, curious, slightly absurd, museum-catalog clarity, no readable text, no numbers.

Avoid: [NÉGATIF COMMUN].
```

<details>
<summary>Prompt du premier essai (refusé, aucune image produite)</summary>

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

The coiled thorn bush with a crimson flower, the creature made of wooden stairs and the hunched heavy mass from reference image 1 must appear on the plate with the same design.

Bestiary plate in the style of an engraved natural-history page, ivory vellum, thin gold border and illuminated corners, six labeled-by-symbol sections arranged in a grid, each section framed with a small color accent (vein blue, soft crimson, bile green, gold, ivory, ink). Eight dream creatures drawn with engraved hatching and flat color: a coiled thorn bush with one crimson flower; a nervous little creature made of wooden stairs; a swarm of three baby teeth on tiny legs; a choir creature shaped like an open hymn book with stained-glass mouths; a heavy hunched mass with its head sunk between its shoulders; a horned callus block with layered strata; a floating holed glyph-like creature with missing pieces; a candle on heron legs with a flame like a halo. Each creature shown in side view with a small black silhouette thumbnail beside it. Scientific, curious, slightly absurd, no readable text.

Avoid: [NÉGATIF COMMUN].
```

</details>

### 09. Ville-hub : la Mâchoire et l'Étal entre les dents

![Ville-hub : la Mâchoire](concept-art/09-hub-la-machoire.png)

**Légende.** Le port bâti sur la mâchoire inférieure du dieu, à l'heure dorée : des dents devenues tours habitées (balcons, échelles, linge), un marché entre les dents, des barques le long d'un quai couleur de gencive, le palais du dieu en voûte peinte de fresques. Un fonctionnaire du Syndic en haut-de-forme mesure un étal ; un prêcheur agite une cloche sous un mur d'affiches.

**Intention.** La satire de voisinage (15 % du ton) et la vie sociale du hub gratuit ; le Syndic qui « facture la lumière ».

**Ce qu'elle valide.** Le hub est vivant, drôle et lisible ; l'idée « dents = tours » fonctionne parfaitement ; la foule est variée et adulte. Le passage de la Mâchoire vers la mer, encadré par la rangée de dents, est une image de marque forte.

**Ce qu'elle ne valide pas.** Les affiches portent des **pseudo-lettres** (rejet automatique par le linter, règle 5 : « la signature IA la plus moquée »). À masquer ou à remplacer par des affiches tracées par code.

**Modèle.** `google/nano-banana-2.1/edit`, référence : 01, 16:9, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Lively social hub at golden hour: a harbor town built on the lower jaw of the sleeping god. Gigantic ivory teeth have become tall inhabited towers with wooden balconies, ladders, laundry lines and lanterns; a bustling market fills the gaps between the teeth with striped awnings, stalls of dried dream-creature curios, sea salt and nails. Fishing boats moor along the gum-colored stone quay. The sky is the vaulted palate of the god, painted with faded ancient frescoes. Dozens of small diverse adult townsfolk in coats, aprons and nightcaps chat, trade and gather; a tall thin official in a bone top hat measures a stall with a huge measuring rod; a street preacher rings a hand bell under a wall of stamped posters. Warm, crowded, funny and slightly eerie.

Avoid: [NÉGATIF COMMUN].
```

### 10. Moment signature : le Mur des Portes (premier jet)

![Le Mur des Portes, premier jet](concept-art/10-mur-des-portes-moment-signature.png)

**Légende.** La nuit, la falaise de mâchoire percée de portes et d'escaliers, la foule en file ; la cordée vue de dos devant la porte centrale qui pulse ; au-dessus, la paupière close du dieu occupe le ciel.

**Intention.** L'image de la promesse du jeu : « les donjons sont les antres des autres joueurs ». Elle doit faire sentir qu'on entre **dans l'esprit de quelqu'un**.

**Ce qu'elle valide.** La cordée de dos est fidèle à la line-up (pelle, éventail de tubes, cage, bonnet à lanterne) : la référence de personnages tient même en vue arrière. La composition (cordée au centre, porte, paupière) est juste.

**Ce qu'elle rate.** Le cœur du sujet : **la porte est fermée**, on ne voit pas l'antre de l'autre joueur ; il y a des dizaines de portes, pas des milliers. D'où la retouche 11.

**Modèle.** `google/nano-banana-2.1/edit`, références : 01 + 02, 16:9, 2K.

**Prompt exact.**

```
[PRÉFIXE COMMUN]

Reference image 1 is the master style plate of this world: match its ink contour lines, flat three-band shading, matte hand-made texture, palette and stained-glass lighting. Create a completely new composition; do not copy the reference layout.

Reference image 2 is the character model sheet: keep the four classes' costumes, props and silhouettes consistent with it (gravedigger with oversized shovel and leather apron; leech with a fan of glass tubes on her back; reliquary-bearer with a tall gold-and-bone cage on his back and bone shoulder plates; very tall thin insomniac with a nightcap ending in a tiny lantern, long watchman's coat and lantern pole). The party is seen from behind.

Signature moment. At night, the Wall of Doors: an immense cliff of ivory jawbone pierced by thousands of small wooden doors of every size, each with a little enamel plate above it marked only by an open-palm emblem and simple pictograms; crowds of tiny townsfolk queue and cheer at the most popular ones. One door in the center pulses with a heartbeat glow, crimson then blue. A party of four adventurers stands at its threshold, seen from behind at shoulder height. Through the open door we glimpse the lair another player has built: a dreamlike chamber where captured dream creatures, each marked by a tiny closed-eye emblem above their heads, wait in deliberate formation, and faint geometric pictogram pairs glow above them like whispered rules, revealing what they will do. The feeling: entering someone else's mind. Far above, the god's closed eyelid fills the sky.

Avoid: [NÉGATIF COMMUN].
```

### 11. Moment signature : la porte ouverte sur l'antre d'un autre joueur (retouche)

![Le Mur des Portes, porte ouverte](concept-art/11-mur-des-portes-porte-ouverte.png)

**Légende.** Même scène, mais la porte centrale est grande ouverte, son encadrement pulse du cramoisi au bleu. Dans l'antre bâti par un autre Locataire attendent, en formation voulue, la Ronce, l'Escalier, la Masse et la Chandelle ; au-dessus de chacun flotte le sigle œil fermé, et au-dessus de l'antre une paire de pictogrammes « forme → forme » (une Consigne lisible) murmure ce qu'ils vont faire.

**Intention.** Corriger le premier jet par une **édition ciblée de l'image elle-même** (seule la porte change), technique que le pipeline utilisera en production pour les retouches.

**Ce qu'elle valide.** Tout le concept de GISANT tient enfin dans un plan : la foule (le social), la cordée (le combat à quatre), l'antre bâti (le contenu des joueurs), les créatures rêvées marquées de l'œil fermé (la divulgation diégétique), la Consigne en pictogramme (la règle lisible). L'édition a respecté le reste de l'image presque au pixel. **C'est l'image candidate pour la capsule Steam**, après correction.

**Ce qu'elle ne valide pas.** La lueur de la porte vire au **magenta et au bleu-violet** : couleurs de signal réservées au Tracé (violet = Accord), interdites dans le Rêve (L7). Les plaques d'émail à paume restent rares. La Consigne flottante devrait être tracée par code (sigle main), pas peinte.

**Modèle.** `google/nano-banana-2.1/edit`, référence unique : l'image 10, 16:9, 2K.

**Prompt exact (édition seule, sans préfixe).**

```
Edit this exact illustration, keeping the same style, palette, ink lines, composition, crowd, cliff of doors, giant closed eyelid in the sky and the four adventurers seen from behind exactly as they are. Change only the central arched wooden door: it is now swung wide open, and its frame pulses with a crimson-to-blue heartbeat glow. Through the open doorway we glimpse the lair another player has built: a small dreamlike chamber of ivory ribs with a calm pale floor, where four captured dream creatures (a coiled thorn bush with one crimson flower, a creature made of wooden stairs, a hunched heavy grey mass, a candle walking on heron legs) stand in a deliberate defensive formation; above each creature floats a tiny closed-eye emblem (a downward arc with four small lashes), and faint glowing geometric pictogram pairs (a simple shape, an arrow, another simple shape) hover above them like whispered rules. Also add, above several of the small doors in the cliff, small ivory enamel plates bearing an open-palm emblem. No text, no letters, no numbers, no real-world religious symbols.
```

---

## 3. Critique honnête

### 3.1 Ce que les images réussissent

1. **La cohérence, d'abord.** Onze images, un seul modèle, une même main : trait d'encre régulier, aplats en trois valeurs, lumière haut gauche, palette ivoire / cramoisi / bleu de veine / or. La méthode « planche maîtresse de style + feuille de personnages en références » fonctionne : la cage du Reliquaire, le bonnet de l'Insomniaque, la Ronce et l'Escalier traversent sept images sans dériver de façon gênante. C'est l'argument central de la voie IA, et il est démontré.
2. **Le monde est original et tient en une phrase visuelle.** Dents-tours, côtes-nefs, cils-forêt, paupière-ciel : rien n'évoque Ankama ni un autre jeu connu. Aucun code « mascotte » (têtes rondes, grands yeux) n'apparaît, les personnages sont des adultes.
3. **« Le sacré, pas le gore » est tenu partout sauf sur la carte.** Le corps est architecture, drapé et pierre ; aucune image ne montre de sang ni d'organe.
4. **Le bestiaire est le point fort de la DA.** Huit créatures inventives, lisibles en silhouette, avec l'humour absurde prévu (25 % du ton). Les vignettes noires valident l'idée de la règle L1.
5. **La lisibilité tactique est crédible.** La maquette de combat montre que sol calme, murs riches et couleurs de signal peuvent cohabiter : le pari « DA riche + combat lisible » n'est pas perdu d'avance.
6. **Le coût.** Onze images de qualité présentable en interne pour un coût de l'ordre du dollar (tarif catalogue relevé dans la bible : environ 0,05 $ l'image en 1K, davantage en 2K) et moins d'une heure de travail d'agent : la promesse économique de la voie est réelle.

### 3.2 Ce que les images ratent

1. **Le style n'est pas encore « l'enluminure rêvée ».** Le rendu est celui d'une **bande dessinée encrée contemporaine** (proche d'un style « roman graphique / jeu indé de 2020 »), pas d'un manuscrit enluminé ni d'un vitrail : peu de plombs noirs, pas de lettrines ni de marges historiées hors des cadres, pas d'or appliqué en filets, hachures de gravure quasi absentes. C'est le défaut majeur : ce style générique est justement celui que les joueurs hostiles à l'IA reconnaissent le plus vite comme « slop ».
2. **Les visages masculins sont génériques** (Fossoyeur, Reliquaire de la line-up, foule) : même mâchoire, même barbe, même regard. Les visages féminins (Odile) sont plus singuliers.
3. **Violations des règles dures de la bible, à chaque fois détectables par le linter prévu** :
   - fausses lettres sur les affiches du hub (règle 5) ;
   - motifs en croix sur le Chœur-psautier du bestiaire (U5, règle 8) ;
   - corps du dieu lisible comme une dépouille sur la carte (§10.12) ;
   - magenta et bleu-violet dans la lueur de la porte (L7) ; teintes proches du sarcelle dans la maquette de combat (acceptables là, puisqu'elles y figurent le Tracé).
4. **La Sangsue est un « médecin de peste » à masque à bec porté sur le visage** (la bible demandait un masque court relevé sur le front). Le médecin de peste est un archétype ultra-courant dans le jeu vidéo : il affaiblit l'originalité de la classe. À corriger dans la feuille de personnage.
5. **La précision de comptage et de consigne est faible** : quatre Parasites demandés, trois dessinés ; six sorts demandés, cinq ; deux Fossoyeurs dans la maquette ; chiffres I / II remplacés par des coches. Le modèle comprend une scène, pas un cahier des charges.
6. **Aucune image ne prouve l'isométrique de production.** Les personnages en jeu doivent tenir en 48 à 96 px de haut, en vue 3/4 face et 3/4 dos, sur une tuile 64 × 32 : la maquette 05 le suggère mais n'en est pas un asset.

### 3.3 Ce qu'il faudra pour atteindre cette qualité (et la dépasser) en jeu

| Écart | Ce qu'il faut faire | Où c'est prévu |
|---|---|---|
| Le style dérive vers la BD générique | Entraîner **un LoRA de style par famille d'assets** (fonds, personnages, Parasites, icônes) sur 30 à 60 planches **retouchées et validées**, en commençant par 01, 07 et 08 ; ajouter au prompt des références génériques plus précises (plombs de vitrail, filets d'or, marges historiées) ; garder la key art et le bestiaire comme références permanentes | Bible §11.2 et §11.7 |
| Palette et couleurs de signal | **Quantification déterministe** sur la palette de 37 couleurs, rejet si ΔE moyen > 8 et si plus de 0,5 % de pixels tombent dans le sarcelle ou le violet | Bible §10.3 et §10.10 |
| Trait inégal entre images | **Contour d'encre unifié** posé par code (2 px à 1x, E1), suppression des « poils » sous 6 px ; hachures posées par shader | Bible §10.5 |
| Fausses lettres, croix, anatomie | Linter automatique (OCR, vision LLM avec liste de contrôle, détecteur de trypophobie) **avant** toute revue humaine | Bible §10.10 |
| Passage de l'illustration au sprite | Recette « planche de pièces » (`fal-ai/nano-banana-pro/edit`) : chaque personnage et Parasite décomposé en pièces détourées (tête, buste, bras, outil), puis **rig de découpe animé par code** ; deux vues dessinées, miroir pour les quatre directions | Bible §10.7 et §11.3 |
| Lisibilité à 48 px | Test L1 systématique en noir plein, panel du spike S2, classifieur ; retouche des silhouettes trop proches | Bible §10.8 |
| Interface et Consignes | **Jamais générées** : SVG tracé par code depuis des gabarits validés (sigle main). La maquette 05 sert de cible de mise en page, pas d'asset | Bible §10.9 |
| Visages et personnages nommés | Feuilles de personnage maîtresses par PNJ (face, profil, expressions) et réinjection systématique en référence ; retouche humaine des visages clés, documentée dans la Fiche de fabrication | Bible §9.3, §11.7 |
| Validation publique | Aucune de ces images ne sort avant le **spike S2** (A/B « divulgation diégétique » contre « mention sèche », seuil de bascule à 35 % de rejet vers le pipeline hybride de P2) | Bible §13 |

**Ordre de bataille recommandé pour le spike S2** : (1) refaire 05 en vrai : fond généré (Rêve) + grille, socles, intentions et interface en SVG par code (Tracé) ; (2) corriger 11 (lueur hors violet, plaques à paume) et en tirer la capsule Steam avec titre et sigle posés par code ; (3) corriger 08 (Chœur sans croix) comme planche Bestiaire du test ; (4) refaire 06 avec un dieu abstrait en paysage. Ce sont les trois planches exigées par le protocole S2, plus la carte qui pose le plus gros risque de « malaise face au cadavre ».

---

## 4. Fichiers produits

| N° | Fichier | Modèle | Références | Format |
|---|---|---|---|---|
| 01 | [concept-art/01-key-art-cathedrale-des-cotes.png](concept-art/01-key-art-cathedrale-des-cotes.png) | `google/nano-banana-2.1` | aucune | 16:9, 2752 × 1536 |
| 02 | [concept-art/02-line-up-quatre-classes.png](concept-art/02-line-up-quatre-classes.png) | `google/nano-banana-2.1` | aucune | 1:1, 2048 × 2048 |
| 03 | [concept-art/03-odile-sansommeil-insomniaque.png](concept-art/03-odile-sansommeil-insomniaque.png) | `google/nano-banana-2.1/edit` | 01 + 02 | 3:4, 1792 × 2400 |
| 04 | [concept-art/04-tobie-chasse-reliquaire.png](concept-art/04-tobie-chasse-reliquaire.png) | `google/nano-banana-2.1/edit` | 01 + 02 | 3:4, 1792 × 2400 |
| 05 | [concept-art/05-combat-en-jeu-avec-ui.png](concept-art/05-combat-en-jeu-avec-ui.png) | `google/nano-banana-2.1/edit` | 01 + 02 | 16:9, 2752 × 1536 |
| 06 | [concept-art/06-carte-du-monde-portulan.png](concept-art/06-carte-du-monde-portulan.png) | `google/nano-banana-2.1/edit` | 01 | 16:9, 2752 × 1536 |
| 07 | [concept-art/07-region-oeil-clos.png](concept-art/07-region-oeil-clos.png) | `google/nano-banana-2.1/edit` | 01 | 16:9, 2752 × 1536 |
| 08 | [concept-art/08-bestiaire-planche-gravee.png](concept-art/08-bestiaire-planche-gravee.png) | `google/nano-banana-2.1/edit` | 01 | 1:1, 2048 × 2048 |
| 09 | [concept-art/09-hub-la-machoire.png](concept-art/09-hub-la-machoire.png) | `google/nano-banana-2.1/edit` | 01 | 16:9, 2752 × 1536 |
| 10 | [concept-art/10-mur-des-portes-moment-signature.png](concept-art/10-mur-des-portes-moment-signature.png) | `google/nano-banana-2.1/edit` | 01 + 02 | 16:9, 2752 × 1536 |
| 11 | [concept-art/11-mur-des-portes-porte-ouverte.png](concept-art/11-mur-des-portes-porte-ouverte.png) | `google/nano-banana-2.1/edit` | 10 | 16:9, 2752 × 1536 |

Toutes ces images sont **rêvées par machine** au sens de la règle du jeu (§9.1) : si l'une d'elles était un jour publiée, elle porterait le sigle œil fermé et une Fiche de fabrication (modèle, date du 4 décembre 2026, références, retouches, validateur).

---

## 5. Décisions après revue (v2, fait foi)

### 5.1 Ce que la revue a établi

| Constat | Images concernées | Décision |
|---|---|---|
| **Risque d'étiquette « Darkest Dungeon-like »** : encrage brun-gris de BD contemporaine, classes en costumes d'époque, masque à bec de la Sangsue (archétype du médecin de peste), Fossoyeur proche du pilleur de tombes, Reliquaire en allure de croisé ; monde-cadavre de titan qui évoque aussi Xenoblade | 01, 02, 03, 04, 05, 10, 11 | Feuilles de classes **refaites** avec l'interdit d'archétypes du game design (§7) ; « Darkest Dungeon-like » et « Xenoblade » ajoutés à la revue de distance (partie 3, §3.4) ; style poussé vers le **vitrail réel** (plombs épais, aplats saturés, filets d'or appliqués), loin de la BD encrée |
| **Palette terne** pour un jeune joueur | Toutes | Un **accent vif par classe** (cramoisi C2, or O2, bleu V2, ocre I3) ; au moins 15 % de surface saturée dans les scènes de combat |
| **Visages masculins identiques** | 02, 05, 09 | Feuilles de visages par personnage nommé, réinjectées en référence ; diversité contrôlée par le brief |
| **Odile porte une capuche** dans la key art, pas le bonnet de nuit de la feuille | 01 | Le bonnet de nuit est obligatoire (game design §7.4) |
| **Corps exhibé** : la carte montre un crâne à la bouche hurlante, des jambes et des pieds anatomiques ; le ciel du Mur des Portes est une paupière de **peau** ridée ; la « Masse tassée » est un humanoïde nu prostré | 06, 10, 11, 01, 08 | Croquis de mise en page **abstrait imposé** pour toute vue d'ensemble ; **aucune peau visible dans les plans larges** (linter, règle 10) ; le Remords devient un rocher drapé sans visage ni membres ; risque R19 relevé à P = 4 ; test de dégoût sur les 18-25 ans |
| **Symboles religieux** : motifs en croix sur le Chœur-psautier, **fleur de lys** sur la cage du Reliquaire, halo en auréole de la Chandelle | 08, 02, 04 | Liste noire religieuse dans le linter (règle 9) ; couche liturgique du lexique retirée (Osselets, Refrain, Chandelière) |
| **Couleurs de signal dans le Rêve** : magenta et violet dans la lueur de la porte | 11 | Rejet automatique (L7) ; lueur cramoisi → bleu de veine seulement |
| **Maquette de combat fausse et illisible à l'échelle** : deux Fossoyeurs, trois créatures au lieu de quatre, cinq sorts au lieu de six, panneau de droite sans défenseurs, personnages minuscules | 05 | Remplacée par une **vraie capture** (§5.2) ; la lisibilité à 48-96 px n'est **pas** prouvée par ces images |
| **Fausses lettres** | 09 | Affiches tracées par code (linter, règle 5) |

### 5.2 Plan de reprise avant S2 (modèles admis uniquement)

1. **Vraie capture de combat** (la priorité absolue) : fond généré par un modèle admis (Rêve), grille, socles, intentions et **interface en SVG tracés par code** (Tracé), **sprites des 4 classes v2 et de 4 Songes à la taille de jeu** (48-96 px, rig ou rendu 3D selon S2b). **Test de lecture chronométré sur 20 joueurs** : identifier en moins de 10 s qui va frapper quelle case et à quel temps (cible ≥ 80 % de bonnes réponses).
2. **Line-up v2** des quatre classes (Puisatier, Harponneuse, Échafaudeur, Insomniaque) en noir plein à 48 px puis en couleur, avec les accents vifs, comparée au corpus d'archétypes bannis.
3. **Key art v2** : la cordée v2 sous une voûte de côtes, plombs de vitrail réels, aucune peau visible.
4. **Mur des Portes v2** (capsule Steam candidate) : porte ouverte sur l'antre d'un autre joueur, ciel de voûte et non de paupière, lueur sans violet ni magenta.
5. **Bestiaire v2** : huit Songes sans croix ni auréole, Remords en rocher drapé.
6. **Carte v2** depuis un croquis abstrait (reliefs, architectures, aucun visage complet).

Budget : une douzaine de générations après l'entraînement de deux LoRA de style (personnages, fonds), soit quelques dizaines de dollars, plus le temps de revue humaine. Ces planches servent au **panel fermé S2** ; aucune ne sort en public avant le verrouillage de la DA (novembre 2027).

### 5.3 Ce que ces images gardent comme enseignement

- La méthode « planche maîtresse de style + feuille de personnages en références » tient la cohérence sur onze images : elle sera reproduite avec des modèles admis et des LoRA.
- Les idées de mise en scène sont bonnes et conservées : dents-tours du hub, cils-forêt de l'Œil Clos, bulles-souvenirs, porte ouverte sur l'antre d'un autre joueur, vignettes de silhouette du Bestiaire.
- La voie générative prouve sa richesse en illustration, **pas encore** sa tenue en sprite de jeu animé : c'est l'objet du spike S2b, qui la compare à la voie 3D → sprites et à la voie code.
