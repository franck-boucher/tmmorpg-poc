# ÉTIAGE — 04. Concept art (voie hybride)

> *« Quand la mer se retire, on y va ensemble. »*
> MMO tactique au tour par tour, coopératif, à marées.

Date : 4 décembre 2026. Proposition P2, volet concept art.
Rôle : direction artistique. Sources : [02-univers-et-direction-artistique.md](02-univers-et-direction-artistique.md) (bible « la Carte marine peinte », §11, pipeline §12, prompts §16) et [01-game-design.md](01-game-design.md).

> **Révision éditoriale du 4 décembre 2026.** Les noms canoniques sont dans [CONTEXT.md](CONTEXT.md). La classe dessinée sous le nom de « Harponneuse » s'appelle désormais l'**Haleuse** (collision de nom avec un jeu existant ; le dessin ne change pas). Après les revues critiques, la voie hybride est **resserrée** : ces images ne sont **plus des cibles d'assets** pour les personnages, les créatures, le plateau et l'interface, qui seront redessinés et rendus par le code ; elles servent de **références de redessin** et de **planches d'ambiance internes**. Aucune n'est publiée telle quelle, pas même sur la landing du fake door sans la mention « concept, base générée » et sa Fiche. Trois défauts relevés par les critiques sont traités au §3.2 : la maquette de combat 05 contredit les règles (ressources, emplacements, cordée, plateau plat), le key art 01 ne montre ni combat ni danger, et le style « BD encrée propre » est reconnaissable comme typique d'un modèle. Le budget de génération étant épuisé, **aucune image n'a été régénérée** : les corrections sont décrites, et la key art de combat contre un boss sera une **composition en moteur** après le spike S2.

---

## 0. En bref

- **13 images** dans `concept-art/` : **12 générées** avec fal, soit le budget complet (12 générations, retry compris), et **1 produite par le code** à partir d'une image générée (n° 12, sans génération). Il y a 11 images finales générées, plus un premier essai écarté (05b), conservé pour la critique.
- **Modèles** : `google/nano-banana-2.1` (texte → image) pour la seule key art, puis `google/nano-banana-2.1/edit` (édition à partir de références) pour les 11 autres. Chaque image suivante reçoit la key art et/ou la planche de personnages comme **images de référence** : c'est ce qui tient la cohérence du style et des visages d'une image à l'autre. Résolution 2K, `thinking_level: high`, PNG, une sortie par appel, aucun seed fixé.
- **Ce qui est montré de la logique hybride** : deux planches de découpe pour rig (03 et 11), un test de silhouettes noires et de sprites sur tuile isométrique (11), et surtout **un avant/après réel** (07 → 12). L'image générée y est reprojetée par un script en OKLab sur la palette verrouillée des Vasières (8 couleurs), avec un tramage Bayer 4×4 limité aux teintes voisines en luminance (bible §11.2). Le script, `concept-art/pipeline/quantize_palette.py`, fait 60 lignes en Python standard et traite l'image en moins d'une seconde.
- **Statut de toutes ces images** : ce sont des **bases** et des **cibles**, pas des assets. Aucune ne doit sortir brute, ni en jeu ni en marketing (bible §16, « mode d'emploi »). Si l'une d'elles est publiée, elle porte sa Fiche de fabrication (§12.6).
- **Verdict court** : la cohérence de style entre les 12 images est très bonne, l'univers est lisible et original, et le plateau de combat (05) prouve que la lecture tactique tient dans ce style. Les ratés sont nets et instructifs. Le rendu tire vers une BD encrée propre plutôt que vers une vraie taille-douce, et ce sont **le shader et la quantification** qui devront apporter la signature. Il reste aussi des fuites de texte, une croix et une couronne, deux contresens du mot « seal », et des mains générées. Détail au §3.

---

## 1. Méthode de génération (reproductible)

### 1.1 Ordre de fabrication

1. **Key art** (01) en texte → image : elle fixe le trait, la palette et les trois aventuriers.
2. **Line-up** (02) en édition, avec la key art comme référence : il fixe les quatre classes.
3. **Huit images en lot** (03 à 10) en édition, avec selon le cas la key art, le line-up ou les deux comme références.
4. **Deux images de correction et d'extension** : 05 (le combat, deuxième essai) et 11 (la planche de production Calfat, Glaneur et silhouettes).
5. **Passage par le code** : 07 → 12 (quantification de palette, sans génération).

### 1.2 Blocs de prompt communs (texte exact)

Chaque prompt se lit dans l'ordre **[EN-TÊTE DE RÉFÉRENCE] + [PRÉFIXE] + [CORPS] + [AVOID]**, avec une ligne vide entre les blocs. Le corps de chaque image est donné au §2. Quand un bloc diffère du bloc commun, la différence est écrite à côté de l'image.

**PRÉFIXE (P)**, celui du §16 de la bible avec l'en-tête court :

```
STYLE PREFIX — painted sea chart:
Original fantasy world. Hand-engraved antique nautical chart aesthetic fused with painted illustration: copperplate etching linework, confident variable-width outlines in dark indigo ink (#1B1A22), cross-hatching to build shadows, flat colour fields with a light watercolour wash, aged vellum paper grain (#EFE6D2). Strictly limited palette: tarred wood brown #3B2A24, quay ochre #C08A3E, brick red #A6402F, verdigris #6E8F7E, sailcloth cream #E4D8BC, deep sea teal #1F4E5F, shallow water #3E8A8C, sea foam #DCEBE4, shadows tinted indigo #2B2D4A. Low overall saturation, strong value contrast, bold readable silhouettes, single key light from upper left, no glossy highlights. Characters about four heads tall, adult proportions, expressive but grounded faces. Tone: adult, wry and grim maritime humour; salvagers of drowned civilisations; melancholy bureaucracy rather than horror. Clean composition, generous negative space. No text, no letters, no numbers, no logos, no watermark, no signature.
```

**AVOID (N)**, le négatif de la bible sous forme de clause (Nano Banana n'a pas de champ de prompt négatif) :

```
AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, lens flare, bokeh, neon, purple lighting, oversaturated colours, anime eyes, chibi, big heads, cute mascot, pirate skull flag, tricorn hat, parrot, peg leg, treasure chest, mermaid, tentacles, cosmic horror idol, hooded cultists around altar, crosses or real religious symbols, gore, blood spray, nudity, gibberish text, fake lettering, extra fingers, malformed hands, duplicated limbs, watermark, signature, frame border.
```

**EN-TÊTE DE RÉFÉRENCE (H)**, pour les images à plusieurs références (03, 04, 05b, 10) :

```
Use the attached reference images ONLY as the reference for rendering style (indigo ink linework, cross-hatching, light watercolour wash, vellum paper grain, restricted palette) and for the designs of the adventurers they show. Create a NEW image; do not copy their compositions.
```

Les références sont passées dans `image_urls`, avec les URL fal des images 01 et 02 (et de l'image 03 pour la n° 11).

---

## 2. Les images

### 01. Key art : « le Jour de Décrue »

![Key art, le Jour de Décrue](concept-art/01-key-art-jour-de-decrue.png)

- **Légende** : à gauche, Haute-Pile sur ses pilotis, son bac chargé d'aventuriers et sa foule sur les quais. À droite, la mer qui se retire en courbe d'écume et découvre la Paraphie : tours de registres, dômes-sceaux, colonnades de classeurs et escaliers qui ruissellent. Au premier plan, une cordée de trois (Calfat, Haleuse, Saumurier) vue de trois quarts dos.
- **Intention** : poser en une image le moment signature (D1 de la bible) et la promesse « on y va ensemble ». Elle sert aussi d'**ancre de style** pour toutes les images suivantes.
- **Ce qu'elle valide** : la lecture immédiate des trois silhouettes (tonneau, diagonale du harpon, bocal) ; le contraste chaud/froid entre la ville vivante et la ville noyée ; l'architecture « grammaire de la paperasse » ; l'espace négatif en haut à droite, prêt pour un logo.
- **Modèle** : `google/nano-banana-2.1` (texte → image), 16:9, 2K (2752 × 1536). Pas de référence.
- **Prompt exact** : `P` + corps ci-dessous + `N` (sans en-tête de référence).

```
Epic key art, the signature moment of the world: the day the sea withdraws.
Left third: a vertical salvager city built on wooden stilts driven into the roofs of older drowned cities, stacked balconies, rope bridges, laundry lines, warm lanterns, crowds of tiny figures on every quay, a wide flat ferry packed with adventurers pushing off.
Centre and right: the sea visibly RETREATING in a long curved tide line of foam, its receding edge drawn like an engraved contour line on a chart, revealing a colossal drowned civilisation of notaries: towers made of stacked ledgers and bound registers, domes shaped like giant wax seals, colonnades of filing cabinets, everything glazed with a thin iridescent mother-of-pearl sheen and crusted with salt, water still pouring down monumental staircases.
Foreground, on a wet stone ledge at the new waterline: a rope party of THREE adventurers seen from three-quarter back, about to descend: a stocky caulker with a barrel-shaped torso bound with iron hoops and a long mallet on the shoulder; a lean woman harpooner whose very long harpoon makes a strong diagonal across the frame; a gaunt brine-keeper with a large glass jar strapped to his back, a small pickled creature floating inside. Their silhouettes must read instantly.
Lighting: low golden late-afternoon light from upper left, long indigo-tinted shadows, the drowned city in cooler teal tones, the only shimmer is the nacre glaze.
Composition: strong diagonal from the city (left, warm) to the revealed ruins (right, cool), the tide line as a leading curve; leave clean negative space in the upper right sky for a logo added later.
Mood: awe, greed, camaraderie, a touch of dread.
```

### 02. Line-up des quatre classes

![Line-up des quatre classes](concept-art/02-lineup-quatre-classes.png)

- **Légende** : de gauche à droite, le Calfat (torse-tonneau cerclé de fer, maillet, seau de brai), la Haleuse (ciré vert-de-gris, foulard brique, natte, harpon), le Glaneur (écrasé sous un sac rapiécé, lanterne, pinces) et le Saumurier (tablier taché, louche, bocal sur le dos).
- **Intention** : fixer les quatre classes du MVP, leurs formes signatures (bible §11.3) et l'échelle commune d'environ 4 têtes.
- **Ce qu'elle valide** : quatre silhouettes nettement différentes en masse (large, verticale-diagonale, ronde et basse, verticale avec un rectangle à l'épaule) ; des proportions adultes, sans chibi ; une variété de genres et d'âges. Cette planche devient la **référence de personnages** des images 03 à 11.
- **Modèle** : `google/nano-banana-2.1/edit`, 1:1, 2K (2048 × 2048). Référence : 01.
- **Prompt exact** : en-tête spécifique + `P` + corps + `N`.

```
Use the attached key art ONLY as the reference for rendering style (ink linework, cross-hatching, watercolour wash, vellum paper, palette) and for the designs of the three adventurers in its foreground (barrel-torso caulker with mallet, lean woman harpooner, gaunt brine-keeper with a jar on his back). Create a NEW image; do not copy the scene.
```
```
Character line-up sheet on plain vellum background, four adventurer classes standing side by side on a single ground line, full body, front three-quarter view, equal scale, generous spacing, each with a distinctive silhouette readable even as a solid black shape:
1) caulker-tank (man): broad barrel-shaped torso bound with iron hoops like a cask, short sturdy legs, tar-stained leather apron, oakum fibres tucked in the belt, a long-handled caulking mallet resting on one shoulder, pitch bucket at the hip; calm, immovable stance.
2) harpooner (woman): lean and tall, a very long barbed harpoon held diagonally across the body, coiled rope on the hip, a thick braided rope-like plait down the back, weathered verdigris oilskin coat, brick-red neck scarf, focused squint; dynamic contrapposto.
3) gleaner-support (man): small hunched figure almost crushed under an enormous patched sack bigger than his body, a lantern hanging from the sack, a long pair of salvage tongs, curious eyes peeking from under a wide hat; mischievous pose.
4) brine-keeper-summoner (man): gaunt, long butcher-style apron, ladle with a very long handle, a big glass jar strapped on the back with a small pickled sea creature floating inside that is looking at the viewer; dry, deadpan expression.
Adult faces, weathered skin, practical salvage gear, colour accents taken only from the restricted palette. Even lighting, no background scenery, small cast shadows on the ground line. No text labels.
```

### 03. La Haleuse : turnaround et planche de découpe (logique hybride)

![Haleuse, turnaround et découpe](concept-art/03-harponneuse-planche-decoupe.png)

- **Légende** : en haut, le turnaround (face, trois quarts, profil, dos). En bas à gauche, le personnage **éclaté en pièces de pantin** (tête, torse, bras haut et bas, cuisses, tibias, bottes, pans de manteau, natte, harpon). En bas à droite, une pose de lancer, trois expressions (concentrée, narquoise, épuisée) et deux détails : la pointe du harpon et le dévidoir.
- **Intention** : montrer **la première étape du pipeline personnage** (bible §11.7). L'IA fournit la planche, des agents la redessinent en pièces SVG nommées, puis le rig TypeScript les anime.
- **Ce qu'elle valide** : la constance du personnage d'une vue à l'autre (même visage que dans 02 et 05) ; la natte terminée par un anneau, lisible au dos, qui sert de signature arrière ; l'idée d'un découpage par slots (coiffe, col, plastron, ceinture, bottes, cape). Elle montre aussi **ce que l'IA ne sait pas faire** : les pièces n'ont pas de recouvrement arrondi aux articulations, les mains sont générées (interdit par la bible) et la natte est détachée de la tête sans point d'ancrage. Le redessin vectoriel reste indispensable.
- **Modèle** : `google/nano-banana-2.1/edit`, 1:1, 2K. Références : 02, 01.
- **Prompt exact** : `H` + `P` + corps + `N`.

```
Character model sheet for cut-out 2D animation of the woman harpooner from the reference line-up (same face, verdigris oilskin coat, brick-red neck scarf, long rope-like plait ending in an iron ring, quay-ochre leather harness), on plain vellum background.
Top row: turnaround of four full-body views at identical scale: front, three-quarter, side profile, back; neutral standing pose.
Bottom left: an exploded cut-out view of the same character separated into clean flat puppet pieces laid out neatly with small gaps between them: head, torso, upper arms, forearms, hands, thighs, shins, boots, coat tails, scarf, plait, and the harpoon as a separate piece; each piece with a clean closed ink outline and flat colour, like paper-doll parts ready to be rigged.
Bottom right: one dynamic throwing pose, a row of three small head studies (focused, smug, exhausted), and a detail callout of the barbed harpoon head and the rope reel.
Signature prop: an extremely long barbed harpoon almost twice her height. Clean separations between garment pieces, readable joints at shoulders, elbows, hips and knees. No text labels, no numbers.
```

### 04. Le Saumurier : planche de personnage

![Saumurier, planche de personnage](concept-art/04-saumurier-planche.png)

- **Légende** : turnaround en quatre vues, une grande pose d'incantation (la louche tire un ruban de saumure hors du bocal), puis en bas la créature du bocal (curieuse, agacée, endormie), la boucle de sangle, la louche et une étagère de bocaux aux étiquettes vierges.
- **Intention** : fixer la mascotte d'humour noir et sa **signature procédurale** : le liquide du bocal clapote avec un ressort amorti (§11.7). La créature réagit à l'humeur du personnage, ce qui fait une émote gratuite.
- **Ce qu'elle valide** : le bocal se lit comme un rectangle arrondi translucide au-dessus de l'épaule, en profil comme de dos ; le pince-sans-rire du visage ; le ruban de saumure comme langage de VFX (une courbe, quelques gouttes, ≤ 3 couches). La correction de prompt « fish-like creature with fins (no tentacles) » a supprimé les appendices en tentacules apparus dans 02.
- **Modèle** : `google/nano-banana-2.1/edit`, 3:4, 2K (1792 × 2400). Références : 02, 01.
- **Prompt exact** : `H` + `P` + corps + `N`.

```
Character model sheet of the gaunt brine-keeper man from the reference line-up (a summoner who preserves the dead in brine), plain vellum background.
Top: turnaround of front, three-quarter, side and back views at identical scale.
Middle: one large casting pose: he raises a long-handled ladle and a ribbon of cloudy green brine arcs out of the jar on his back.
Tall, long neck, thin moustache, sleeves rolled up, long stained apron in sailcloth cream with indigo-tinted shadows, rubber gloves, salt crystals on his boots. Signature prop: a large glass preserving jar strapped on his back with leather straps and a brass lid; inside floats a small odd fish-like creature with fins and big round eyes (no tentacles) in cloudy green brine. The jar must read as a translucent rounded rectangle above one shoulder in silhouette.
Bottom row callouts: the same jar creature three times (curious, annoyed, asleep), the jar strap buckle, the ladle, a small shelf of preserving jars with blank labels.
Dry, deadpan humour in the face; slightly macabre but never gory. Clean separation of garment pieces and joints for cut-out animation. No text.
```

### 05. Combat en jeu : les Archives noyées (version retenue)

![Combat, archives noyées](concept-art/05-combat-archives-noyees.png)

- **Légende** : un plateau isométrique 2:1 sur dalles claires, dans une salle d'archives noyée en arrière-plan flou et assombri. Côté joueurs : Calfat, Haleuse et Saumurier, en **outline cobalt** avec un anneau pointillé, et un Repêché en **outline bleu noyé** (peau bleutée, algues). Côté ennemis : un Commis gonflé et un Sceau vivant (tampon géant). Les surcouches : un **télégraphe vermillon hachuré**, une **ligne cyan tiretée** de marée avec la rangée de cases déjà sous l'eau, et des **cases de sel** en quadrillage. L'interface est un bandeau de marée avec sablier, des médaillons de cordée, un panneau d'intentions, trois bulles de Souffle, trois empreintes de Pas, huit emplacements de sorts et une jauge de flottaison.
- **Intention** : répondre à la question qui tue la voie hybride (« la lisibilité tactique survit-elle à un style peint ? ») et servir de cible d'ambiance pour la mise au point du plateau (§11.6).
- **Écarts avec les règles (révision)** : l'interface montre **3 bulles de Souffle** (la base est de 6, plafond 8), **7 emplacements de sorts lisibles** (8 au niveau 20), **5 portraits** pour une cordée de 4, et un plateau **plat** de 14 × 14 sans hauteurs 0 à 3, sans eau profonde distincte de l'eau basse et sans digue, alors que la hauteur et le niveau d'eau sont le cœur tactique. L'image donne une impression de « jeu de société mobile ». La maquette réelle sera refaite **en moteur** (spike S2) : plateau 12 × 12 avec relief, eau à deux niveaux, une digue du Calfat, file d'engagement en bas d'écran, 6 à 8 Souffle, 8 sorts, 4 médaillons.
- **Ce qu'elle valide** : la règle « le plateau est une gravure posée sur une peinture » fonctionne : fond sombre et désaturé, plateau clair, signaux saturés. Les **codes de gameplay réservés** se lisent sans légende, chacun avec son motif redondant (hachures, tirets ondulés, quadrillage) ; l'humain se distingue du Repêché par la couleur d'outline ; aucune reprise des codes du genre (pas d'étoile, de botte ni de timeline à portraits). Cette image vaut un **brief de maquette DOM** : l'interface réelle sera codée (§11.9).
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Référence : 02 seule. La key art a été retirée volontairement, parce que le premier essai en recopiait la ville.
- **Prompt exact** : en-tête spécifique + préfixe **réduit** + corps + AVOID spécifique.
  - En-tête : `Use the attached reference image ONLY as the reference for rendering style (indigo ink linework, cross-hatching, light watercolour wash, vellum paper grain, restricted palette) and for the designs of the four adventurers it shows. Create a NEW image.`
  - Préfixe : `P` dans lequel la phrase des personnages devient « Characters about four heads tall, adult proportions. » et d'où sont retirées les phrases « Tone: … » et « Clean composition, generous negative space. ».
  - AVOID : `AVOID: robot, mecha, armour golem, houses, stilt city, ships,` + `N` de « photorealism » à « big heads » + `, pirate skull flag, tricorn hat, parrot, treasure chest, mermaid, tentacles, crosses or real religious symbols, gore, gibberish text, fake lettering, letters on seals, extra fingers, duplicated limbs, watermark, signature.`

```
In-game screenshot mock-up of a turn-based tactical battle seen with a true isometric 2:1 camera: a diamond-shaped board of 14 by 14 tiles drawn as thin ink lines on pale flagstones. The setting is the flooded archive hall of a drowned notary city: the blurred, dimmed background is made ONLY of towering shelves of swollen ledgers, filing drawers and salt-crusted archive stacks fading into teal haze (no houses, no stilts, no city, no boats). On the board: three fallen giant wax seals as round obstacles, puddles, scattered soggy papers (blank).
Units, small and readable on the board:
- three adventurers from the reference: the barrel-torso caulker with mallet, the woman harpooner with her long diagonal harpoon, the gaunt brine-keeper with the big glass jar clearly visible on his back; each has a thin cobalt-blue outline and a dotted cobalt ring under the feet.
- one drowned companion ally: a drowned sailor with bluish-grey skin, seaweed at the elbows and knees and a paper tag tied to his big toe, outlined in muted teal instead of cobalt.
- enemies (no outline): a bloated drowned clerk with sleeve protectors and a quill behind the ear; and a living rubber stamp: a giant wooden office stamp with a round rubber base and a carved wooden handle, hopping on the base, angry little eyes carved in the handle (NOT a robot, NOT armour, NOT metal).
Gameplay overlays on the tiles: a cluster of six vermillion (#E0492F) tiles filled with diagonal hatching in front of the stamp (enemy intention); a dashed cyan (#38B6C9) wavy line running along the right edge of the board where sea water will rise next turn, with the outer row of tiles already under shallow translucent water; three tiles crusted with white salt in a cross-hatch pattern.
UI frame around the board (placeholder shapes only, no readable text, no numbers): top centre a tide gauge ribbon with a small sand-timer icon; left a column of four small ink medallion portraits; right a narrow vellum panel listing enemy intentions as three small icons; bottom a vellum bar with three bubble-shaped action pips, three wet footprint pips, eight square spell slots with engraved icons, and a waterline-style health gauge.
Overall: the board is clear, calm and slightly desaturated, the saturated colours are reserved for the overlays.
```

### 05b. Combat, premier essai (écarté, conservé pour la critique)

![Combat, premier essai écarté](concept-art/05b-combat-premier-essai-ecarte.png)

- **Pourquoi il est écarté** : (1) le fond recopie la ville sur pilotis de la key art au lieu des archives ; (2) le « stamp golem » est devenu un **robot de laiton** générique, hors univers ; (3) l'outline bleu noyé est tombé sur le Glaneur et sur le Commis ennemi, ce qui casse la règle humain/Repêché/ennemi ; (4) le bocal du Saumurier ne se voit pas. Le télégraphe hachuré et la ligne cyan étaient déjà justes.
- **Leçon de prompt** : ne jamais écrire « golem » ; décrire l'objet (« wooden office stamp… NOT a robot ») ; ne pas passer en référence une image dont on ne veut pas le décor.
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Références : 01, 02. **Prompt** : `H` + `P` + corps + `N` sans « frame border ». Le corps reprend le Prompt 5 de la bible (§16), avec « the FLOODED ARCHIVES » écrit en minuscules, « engraved island » sans guillemets, « three adventurers from the reference line-up (barrel-torso caulker, woman harpooner with long diagonal harpoon, brine-keeper with jar on his back) » et « (placeholder shapes only, no readable text, no numbers) ».

### 06. Carte du monde gravée

![Carte du monde](concept-art/06-carte-du-monde.png)

- **Légende** : la Grande Eau vue de dessus. Au nord-ouest, les Hauts permanents : Vasières avec leur clocher, Lande aux Ancres, Orgues de Basalte, Mangrove pétrifiée, Salière et ses mirages. Au centre, Haute-Pile en pictogramme empilé, d'où partent les routes de bac en pointillés. Au sud-est, une Strate fantôme hachurée sous l'eau, découverte par un contour de marée. On voit aussi les deux îles-citadelles, la rose des vents, le cartouche et l'échelle vides, et des vignettes de crabe-amphore et de gobe-vase.
- **Intention** : base de la carte gravée en jeu (§11.6), sur laquelle la ligne d'eau est la seule animation permanente, et base de l'animation d'annonce « la carte se découvre ».
- **Ce qu'elle valide** : le registre « portulan » (lignes de rhumb, côtes hachurées, sondes en points) ; la géographie des régions telle que la décrit la bible ; la Strate noyée lisible comme un plan de ville sous l'eau, ce qui donne une très bonne base pour un masque de révélation animé par le code. Le cartouche est resté **vide**, comme demandé.
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Référence : 01.
- **Prompt exact** :
  - En-tête : `Use the attached reference image ONLY as the reference for rendering style (indigo ink linework, cross-hatching, light watercolour wash, vellum paper grain, restricted palette). Create a NEW image; do not copy its composition.`
  - Préfixe : `P` sans la phrase « Characters about four heads tall, adult proportions, expressive but grounded faces. ».
  - AVOID : `AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, lens flare, bokeh, neon, purple lighting, oversaturated colours, pirate skull flag, treasure chest, mermaid, tentacles, kraken, cosmic horror idol, crosses or real religious symbols, gibberish text, fake lettering, watermark, signature.`

```
Antique engraved sea chart of an original fantasy world, top-down, on aged vellum. Rhumb lines radiating from an original ornate compass rose (not a historical copy), hatched coastlines, depth soundings shown as tiny dots (no numbers), decorative sea swell engraving.
Landmasses: in the north-west, a cluster of permanent highlands: grey-ochre mudflats with winding channels and a half-sunken bell tower; a heather moor studded with giant anchors stuck in the ground; hexagonal basalt cliffs; a dark petrified mangrove; a blinding white salt desert with faint mirage cities.
At the centre, the hub city: a tiny vertical stilt city drawn as a stacked pictogram, with ferry routes in dotted lines. To the south-east, a vast area where the sea is shallower and the outline of a drowned city appears beneath the water as ghostly hatched shapes, partly revealed by a receding tide contour.
Two small nacre-glazed islands mark former citadels. Margins: original sea creatures drawn as naturalist vignettes (an amphora crab, a walking mudskipper fish, a seal-shaped stamp golem), an empty decorative cartouche and an empty scale bar. Muted hand-coloured washes inside the restricted palette.
No text, no labels, no numbers, no letters anywhere, the cartouche is left blank.
```

### 07. Région de départ : les Vasières de Mornegrève

![Vasières de Mornegrève](concept-art/07-vasieres-de-mornegreve.png)

- **Légende** : une vasière infinie à marée basse sous un ciel de vase qui se reflète. On y voit des chenaux en méandres, des barques échouées, le **clocher noyé penché** (repère de la région), des villages de pêcheurs sur pilotis et un glisseur sur luge à vase. Des crabes-amphores, un gobe-vase et deux goélands voleurs donnent l'échelle. Le premier plan est **plat et dégagé** pour poser un plateau.
- **Intention** : fond en parallaxe de la région 1-15 et base d'une future LoRA de lieu.
- **Ce qu'elle valide** : la **sous-palette des Vasières** est respectée sans dérive (vase, sable mouillé, chenal, ciel de vase, paille) ; le ton « calme, mélancolique, vaguement comique » ; des plans de profondeur nettement séparables (ciel, pilotis et clocher, chenaux et barques, premier plan). C'est **la meilleure image de la série** pour un usage en jeu.
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Référence : 01.
- **Prompt exact** :
  - En-tête : celui de l'image 06, sans « , restricted palette ».
  - Préfixe : `P` sans la phrase « Strictly limited palette: … #2B2D4A. », avec la phrase des personnages réduite à « Characters about four heads tall, adult proportions. », et suivi de la ligne `Use the Mudflats sub-palette only: mud #5B5A4A, wet sand #9C8E62, channel #4F6B6A, mud sky #D8D2C0, straw #C9B98A, plus indigo ink #1B1A22 and indigo shadow #2B2D4A.`
  - AVOID : `AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, lens flare, bokeh, neon, purple lighting, oversaturated colours, anime eyes, chibi, pirate skull flag, parrot, treasure chest, mermaid, tentacles, crosses or real religious symbols, gibberish text, fake lettering, watermark, signature, frame border.`

```
Wide landscape of endless tidal mudflats at low tide under a pale overcast sky that reflects in the wet mud like a mirror. Meandering channels, stranded wooden boats, a half-buried drowned bell tower leaning in the middle distance as the landmark of the region, villages of fisherfolk on tall stilts, a figure gliding on a wooden mud-sled pushing with one leg. Small amphora crabs, walking mudskipper fish and a pair of thieving gulls for scale. Foreground: a clear, flat, readable area of firm mud and shallow tide pools where a combat board could sit.
Compose in clearly separable depth layers: far sky and horizon, distant stilt village and bell tower, midground channels and boats, foreground mud ledge. Calm, melancholic, faintly comic.
```

### 08. Première Strate : la Paraphie, empire des notaires

![La Paraphie](concept-art/08-paraphie-strate-des-notaires.png)

- **Légende** : la Paraphie à peine découverte. Une tour de registres reliés, un pont d'actes roulés, des colonnades de tiroirs à dossiers, des escaliers qui ruissellent et des algues aux balcons. Au loin se dresse la **Tour de la Dernière Signature** couronnée d'une plume colossale. Au premier plan, une place-sceau fendue et deux greffiers noyés figés en plein coup de tampon.
- **Intention** : fond de la première Strate et planche de référence de la citadelle. Le sombre y est **administratif**, pas cosmique.
- **Ce qu'elle valide** : la « grammaire de la paperasse » tient à l'échelle monumentale ; l'humour noir passe sans gore (les greffiers morts au travail) ; la plume-citadelle fait une silhouette d'horizon mémorable.
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Référence : 01.
- **Prompt exact** :
  - En-tête : identique à celui de l'image 07.
  - Préfixe : `P` sans la phrase de palette ni la phrase des personnages, suivi de la ligne `Use the drowned-notaries sub-palette only: iron-gall ink #2B2340, yellowed vellum #E2D3A8, slate #6F7480, pale vellum #F0E6C6, muted sealing-wax red #8E2A2E, verdigris bronze #5E7A5A.`
  - AVOID : `AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, lens flare, bokeh, neon, purple lighting, oversaturated colours, anime eyes, chibi, pirate skull flag, treasure chest, mermaid, tentacles, cosmic horror idol, hooded cultists around altar, crosses or real religious symbols, gore, gibberish text, fake lettering, watermark, signature, frame border.`

```
A drowned empire of notaries just uncovered by the retreating sea. Monumental architecture built from the grammar of paperwork: towers made of stacked bound ledgers, bridges of rolled deeds, round plazas shaped like giant wax seals with cracked crests, colonnades of filing drawers, a great hall of lost steps with an endless worn staircase. Everything glazed with a thin nacre sheen, crusted with salt and barnacles, seaweed hanging from balconies, sea water draining in thin falls from every window.
In the far distance, the citadel: a needle-like tower crowned by a colossal quill, the Tower of the Last Signature. A few drowned clerks with bloated bodies still sit at their desks, frozen mid-stamp.
Mood: solemn, absurd, sinister bureaucracy. Compose in separable layers (sky, far citadel, mid towers, foreground plaza ledge clear and flat for gameplay). No writing on any document, seal or ledger.
```

### 09. Planche du bestiaire

![Planche du bestiaire](concept-art/09-bestiaire-planche.png)

- **Légende** : huit créatures en planche naturaliste, chacune avec une échelle graduée sans chiffres. Dans l'ordre : crabe-amphore, gobe-vase, goéland saisisseur avec sa sacoche volée, bernard-clocher, brebis de sel, ancre errante, Commis gonflé, Sceau vivant.
- **Intention** : référence de silhouettes et de proportions pour les créatures du MVP et de la Paraphie (bible §8). Le format reprend celui du Musée, où les joueurs complètent les planches.
- **Ce qu'elle valide** : une famille visuelle cohérente, avec la règle « forme simple + un accessoire narratif » (amphore, clocher, sacoche) ; l'humour grotesque sans gore ; le format de planche avec échelles, prêt pour l'interface du Musée. Le **goéland**, la **brebis de sel** et le **bernard-clocher** se lisent immédiatement en silhouette.
- **Modèle** : `google/nano-banana-2.1/edit`, 1:1, 2K. Références : 02, 01.
- **Prompt exact** :
  - En-tête : `Use the attached reference images ONLY as the reference for rendering style (indigo ink linework, cross-hatching, light watercolour wash, vellum paper grain, restricted palette). Create a NEW image; do not copy their compositions and do not include the human adventurers.`
  - Préfixe : `P` sans la phrase des personnages.
  - AVOID : `AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, neon, purple lighting, oversaturated colours, anime eyes, chibi, cute mascot, mermaid, tentacles, kraken, cosmic horror idol, crosses or real religious symbols, gore, blood spray, gibberish text, fake lettering, duplicated limbs, watermark, signature, frame border.`

```
Naturalist plate in the manner of a nineteenth-century field guide, plain vellum background, eight original creatures arranged in a neat grid of 3 rows, with a thin engraved scale bar beneath each (no numbers), side or three-quarter view, each one readable as a unique solid silhouette and clearly showing which way it faces:
1) amphora crab: crab living in a broken clay amphora, six splayed legs.
2) mudskipper gulper: fish standing upright on its fins, huge mouth.
3) seizing gull: hook-billed gull clutching a stolen satchel.
4) bell-tower hermit crab: a huge hermit crab living inside an entire stone bell tower (shown smaller in scale on the plate).
5) salt ewe: sheep with an angular fleece crusted with salt crystals, thin legs.
6) wandering anchor: a rusted ship anchor that drags itself on its stock, chain like a tail, faint eyes in the crown.
7) bloated clerk: drowned office clerk with a balloon-like swollen body, sleeve protectors, quill behind the ear, ink dripping.
8) living seal: a giant animated rubber stamp with a round base and a carved handle like a head.
Consistent line weight, cross-hatched shading, colour only as light washes within the restricted palette. Slightly grotesque, darkly funny, never gory. No text labels, no captions, no numbers.
```

### 10. La ville-hub : Haute-Pile

![Haute-Pile](concept-art/10-haute-pile-hub.png)

- **Légende** : Haute-Pile, empilée autour d'un beffroi noyé. On y reconnaît la halle à la criée avec ses balances, la tour du capitaine de port et son horloge des marées, le panneau d'avis, le **dôme-sceau boulonné sur un entrepôt**, la place des statues de sel, la tour du cornet, le **Musée au dôme nacré** (le seul de la ville), un bac bondé qui accoste, et des passerelles couvertes d'aventuriers aux quatre silhouettes de classe.
- **Intention** : écran de connexion, fonds du hub, page d'accueil. Elle doit vendre « MMO vivant » au premier regard.
- **Ce qu'elle valide** : la densité sociale (des dizaines de petits personnages dont on reconnaît tonneau, harpon, sac et bocal) ; l'architecture de récupération faite de civilisations noyées recollées ; des repères de quartier mémorables (cornet, dôme-sceau, horloge) qui serviront de points de rendez-vous.
- **Modèle** : `google/nano-banana-2.1/edit`, 16:9, 2K. Références : 01, 02.
- **Prompt exact** : `H` + `P` + corps + AVOID. Le AVOID est `N` sans « blood spray, » ni « extra fingers, malformed hands, duplicated limbs, », avec « signs with writing, » ajouté après « fake lettering, ».

```
The salvager hub city at dusk, the social heart of the world: a dense vertical city of salvagers rising in a spiral around an ancient drowned belfry, built on tarred wooden stilts driven into the roofs of older sunken towns (visible under the shallow water at the base). Upper districts made of mismatched architecture salvaged from different drowned civilisations: a wax-seal dome bolted onto a warehouse, a carved pediment used as a door. Key landmarks: a covered fish-auction market hall with crowds and hanging scales; a harbour-master tower with a large tide clock (no numerals) and a public board covered in blank posted notices; a museum with the only iridescent mother-of-pearl dome in the city; a plaza of statues made of compressed salt; a ferry pier where a wide flat ferry crowded with adventurers is arriving; a horn tower with a giant brass horn. Rope bridges, laundry lines, warm lanterns, smoke, seagulls.
The lower quarter is half flooded, with plank walkways and bluish lantern light, inhabited by drowned folk with toe tags. Dozens of tiny adventurers of four distinct silhouettes (barrel torso, long diagonal harpoon, huge sack, jar on the back) mingle everywhere to sell the feeling of a crowded MMO hub.
Warm amber light up high, cool blue in the depths. Separable depth layers.
```

### 11. Planche de production : Calfat et Glaneur, découpe, test de silhouettes (logique hybride)

![Calfat et Glaneur, découpe et silhouettes](concept-art/11-calfat-glaneur-decoupe-silhouettes.png)

- **Légende** : en haut, le Calfat en quatre vues et le Glaneur de face et de profil. Au milieu, le Calfat **éclaté en pièces de rig** (tête, torse-tonneau, bras, mains, tablier, jambes, bottes, maillet, seau). En bas, les **quatre classes en silhouettes noires pleines**, puis les mêmes en **petits sprites posés sur des tuiles isométriques**.
- **Intention** : montrer la chaîne complète de la voie hybride sur une seule planche : base générée → pièces à redessiner en SVG → test de lisibilité à l'échelle du jeu (bible §11.3, §11.8, spike S2).
- **Ce qu'elle valide** : à l'œil, les quatre silhouettes noires sont distinctes par la masse (tonneau large, verticale + diagonale, boule basse, verticale + rectangle d'épaule). Les sprites sur tuile restent identifiables à très petite taille. La planche complète la couverture des quatre classes avec 02, 03 et 04.
- **Modèle** : `google/nano-banana-2.1/edit`, 1:1, 2K. Références : 02, 03 (la planche de découpe sert de modèle de mise en page).
- **Prompt exact** :
  - En-tête : `Use the attached reference images ONLY as the reference for rendering style (indigo ink linework, cross-hatching, light watercolour wash, vellum paper grain, restricted palette), for the layout logic of a cut-out animation model sheet, and for the designs of the adventurers in the line-up. Create a NEW image.`
  - Préfixe : `P` sans les phrases « Tone: … » et « Clean composition, generous negative space. ».
  - AVOID : `AVOID: photorealism, 3D render, CGI, glossy plastic, airbrushed, smooth digital painting look, bloom, neon, purple lighting, oversaturated colours, anime eyes, chibi, big heads, cute mascot, pirate skull flag, tricorn hat, parrot, peg leg, treasure chest, tentacles, gore, nudity, gibberish text, fake lettering, extra fingers, malformed hands, duplicated limbs, watermark, signature, frame border.`

```
Production sheet on plain vellum background, three horizontal bands:
Top band: the barrel-torso caulker from the line-up in four views at identical scale (front, three-quarter, side, back) and, next to him, the small gleaner crushed under his enormous patched sack with a lantern, in front and side views at the same scale.
Middle band: an exploded cut-out view of the caulker split into clean flat puppet pieces laid out with small gaps: head, barrel torso with iron hoops, upper arms, forearms, hands, apron, thighs, shins, boots, mallet, pitch bucket; each piece with a closed ink outline and flat colour, like paper-doll parts ready for a 2D bone rig.
Bottom band: a silhouette readability test: the four adventurer classes of the line-up (caulker, harpooner, gleaner, brine-keeper) drawn as four solid flat black silhouettes side by side, then the same four shown very small as tiny in-game sprites standing on four isometric diamond floor tiles, each instantly recognisable by its signature shape (barrel, long diagonal harpoon, huge sack, jar on the back).
No text labels, no numbers, no arrows with writing.
```

### 12. Les Vasières après passage dans le code (preuve de la voie hybride, zéro génération)

![Vasières après quantification par le code](concept-art/12-vasieres-apres-quantification-code.png)

- **Légende** : l'image 07, réduite à 1376 × 768 puis **reprojetée par un script** sur la palette verrouillée des Vasières : 5 teintes de lieu + encre indigo `#1B1A22` + vélin `#EFE6D2` + indigo d'ombre `#2B2D4A`, soit 8 couleurs exactement. Le tramage ordonné Bayer 4×4 n'est autorisé qu'entre deux teintes proches en luminance (ΔL OKLab < 0,16). Les dégradés de l'IA deviennent des **aplats tramés de gravure coloriée**.
- **Intention** : montrer concrètement la règle d'or §11.1, « l'IA fournit la matière, le code impose la forme ». C'est la première brique du shader d'encre (§12.4).
- **Ce qu'elle valide** : (1) le code **verrouille la palette** à 8 valeurs, si bien que la dérive de couleur du modèle n'atteint plus le jeu ; (2) le rendu gagne immédiatement l'identité « carte imprimée » que le prompt seul n'obtient pas (comparer 07 et 12) ; (3) le coût est quasi nul : 60 lignes de Python standard écrites par un agent, moins d'une seconde par image, donc réalisable au build sur des milliers d'assets. Les limites sont visibles : le ciel prend un grain de trame un peu sale, et il manque les hachures calculées par luminance et ancrées au monde. Ce sont les deux étapes suivantes du shader.
- **Outil** : `concept-art/pipeline/quantize_palette.py` (Python 3, bibliothèque standard seule ; conversion en BMP par `sips`). Aucun modèle d'IA.

---

## 3. Critique honnête

### 3.1 Ce que les images réussissent

1. **La cohérence de série.** Douze images, un seul monde : même encre, même lavis, même vélin, mêmes visages. La stratégie « key art d'abord, puis édition avec références » a fonctionné du premier coup. La Haleuse est reconnaissable de 01 à 02, 03, 05 et 11. Pour un dev solo, c'est le point le plus important : **la cohérence est obtenue par des références, pas par du talent de dessin**.
2. **L'originalité.** Aucun pirate, aucune sirène, aucun tentacule (sauf un léger écart en 02, voir plus bas), aucun code d'interface du genre. Ce qui tient le monde, ce sont la paperasse noyée, le sel, la vase et les bocaux, et c'est immédiatement identifiable. Rien ne rappelle l'univers de l'installé.
3. **La lisibilité tactique (05).** C'était le risque n° 1 de la voie hybride, et il est levé **en principe**. Fond sombre et flou, plateau clair, signaux saturés avec motif redondant, outline par appartenance : on lit l'état du combat en deux secondes.
4. **Les silhouettes de classe** (02, 11). Les quatre formes signatures fonctionnent en noir plein. Le Glaneur (boule basse) et le Calfat (tonneau large) sont les plus solides.
5. **Le ton PEGI 16 « cynisme administratif ».** Les greffiers morts qui tamponnent encore (08), le Commis gonflé (09), la créature du bocal agacée (04) : l'humour noir passe sans gore. C'est le bon registre pour la génération qui a grandi sur ces jeux et qui a aujourd'hui 30 à 40 ans.
6. **La Vasière (07)** est presque un fond de jeu : palette respectée, plans séparables, premier plan prêt pour un plateau.
7. **La preuve par le code (12).** Un script de 60 lignes donne plus de « signature » qu'un paragraphe de prompt. C'est l'argument central de la voie hybride, désormais démontré et plus seulement affirmé.

### 3.2 Ce que les images ratent (et pourquoi)

| Problème | Où | Cause probable | Correction |
|---|---|---|---|
| **Le rendu est une BD encrée propre plus qu'une taille-douce** : traits de largeur quasi uniforme, hachures rares et décoratives, aplats lisses | toutes | Le modèle tire vers le style « illustration encrée » moyen ; « copperplate etching » est sous-pondéré | Ne pas compter sur le prompt : **les hachures viennent du shader** (§11.4, 3 seuils, ancrées au monde) et la quantification (12) fait le reste. À terme, LoRA de style entraînée sur 30 à 50 planches validées puis retravaillées |
| **Fuites de texte** : fausse légende sur le grand sceau, chiffres romains et lettres sur l'horloge, notes griffonnées sur le panneau, glyphes dans l'écume | 08, 10, 01 | Les modèles « remplissent » les objets porteurs d'écriture (sceaux, horloges, affiches) | Passe automatique de détection de texte (OCR) + inpainting ; décrire « blank wax seal with a simple shell emblem » plutôt que « seal with crests » ; tout lettrage est posé par le code (§11.4) |
| **Symboles interdits** : **croix** au sommet du beffroi, **couronne** héraldique sur le sceau, fleur de lys sur la rose des vents | 10, 08, 06 | Les clichés architecturaux et héraldiques européens sont dans les données ; le négatif ne suffit pas | Ajouter au linter de prompts (L12) une détection visuelle de motifs religieux et héraldiques ; décrire les faîtages (« weathervane shaped like a fish ») au lieu de les laisser implicites |
| **Contresens « seal »** : le « Sceau vivant » est devenu un **phoque** (*seal* en anglais) posé sur un tampon (09) et un phoque en pull sur la carte (06) | 06, 09 | Homonyme anglais | Règle de prompt : écrire « rubber stamp » et **jamais « seal »** pour une créature. Ironie : le phoque-tampon de 09 est drôle et pourrait devenir une variante, mais il trahit le design |
| **Créature générique** : le tampon vivant devenu robot de laiton | 05b | « golem » tire vers un cliché fantasy-steampunk | Décrire l'objet, pas la catégorie ; corrigé en 05 |
| **Anatomie et décompte** : crabe-amphore à 8 pattes + pinces au lieu de 6, ancre errante sans les yeux demandés, plume du Commis dans les cheveux | 09 | Le décompte et les détails fins sont des faiblesses connues | Le redessin SVG par agents corrige ; la fiche de créature (§8) fait foi, pas l'image |
| **Tentacules** sur la créature du bocal | 02 | « sea creature » tire vers le poulpe | Corrigé en 04 (« fish-like creature with fins ») |
| **Dérive de personnage** : Saumurier pieds nus en 02, en bottes en 04 ; harpon nettement plus court en 05 qu'en 02 | 02, 04, 05 | Les références tiennent le visage mieux que les accessoires | La **planche de pièces SVG** devient la référence unique ; l'IA n'est plus consultée pour l'identité une fois la planche validée |
| **Le harpon disparaît à petite échelle** : c'est la forme signature de la Haleuse, et il devient un trait fin d'environ 1 px sur les sprites de 11 et dans 05 | 05, 11 | La finesse réaliste ne survit pas à 48 px | Règle de rig : accessoire signature avec **épaisseur minimale de 3 px à 1x** et longueur exagérée au zoom tactique ; test IoU (§11.8) avant validation |
| **Planches de découpe non rigables** : pas de recouvrement arrondi aux articulations, mains générées, maillet dupliqué, natte sans point d'ancrage | 03, 11 | Le modèle imite une planche de découpe sans en comprendre la fonction | Usage prévu : ces planches sont des **références de redessin** pour les agents SVG (§11.7), pas des découpes directes. Les mains sont des pièces SVG maison |
| **Lumière et heure** : pas de « golden hour » en 01, le « crépuscule » de 10 ressemble à une fin d'après-midi, aucune nuit bleue dans le bas quartier noyé | 01, 10 | Le prompt surchargé dilue l'instruction de lumière | Lumière et cycle jour-nuit sont **posés par le code** (LUT de marée §11.5) sur des fonds neutres ; on génère des fonds en éclairage neutre |
| **La Nacre est peinte** (dôme du Musée en 10, et « nacre sheen » demandé en 01 et 08) | 01, 08, 10 | **Erreur de prompt héritée de la bible** : §11.5 dit que la Nacre n'est *jamais* dans une image générée, mais les prompts §16 la demandent | Corriger les prompts §16 : retirer « iridescent / mother-of-pearl / nacre » et laisser un **masque** (zone plate couleur clé) que le shader d'iridescence remplira |
| **Images aplaties** : les « couches séparables » demandées ne le sont pas réellement | 07, 08, 10 | Un modèle d'image sort un seul calque | Étape pipeline : estimation de profondeur + segmentation + inpainting des fonds (§12.3) ; ou générer chaque couche séparément avec la même référence |
| **Premier plan de la Paraphie encombré** : le grand sceau au centre et les greffiers à droite occupent la zone de jeu | 08 | Composition « illustration » plutôt que « fond de plateau » | Pour les fonds de combat, prompt dédié « empty foreground » + masque ; garder 08 comme image d'ambiance et de marketing |
| **Le Glaneur a un visage de gobelin** | 02, 11 | « mischievous, small, hunched » tire vers la créature fantasy | Préciser « human, ordinary adult face, wry smile » ; c'est important pour que les joueurs du Glaneur se projettent |
| **La maquette de combat contredit les règles** (révision) : 3 bulles de Souffle au lieu de 6, 7 sorts au lieu de 8, 5 portraits pour 4, plateau plat sans hauteur ni eau à deux niveaux | 05 | Le prompt décrivait l'interface sans les budgets du game design, et « pale flagstones » a aplati le relief | Refaire **en moteur** (S2), pas en génération : relief 0-3, eau basse et profonde, digue, budgets réels |
| **La key art ne vend ni combat ni danger** (révision) : une carte postale de départ, sans boss ni enjeu | 01 | Le moment signature choisi était la Décrue, pas l'affrontement | Nouvelle key art : une cordée face à **Maître Aldebert Contreseing** pendant que la mer monte, composée en moteur (fond lointain généré, personnages et boss rigués en SVG, Épiphanie de l'Haleuse en action) |
| **Ouvriers du port, sans surnaturel visible** (révision) | 01, 02, 03, 04, 11 | La bible ne donnait aucune part magique aux classes | Ajouter la nacre dans les veines (le joueur est un Rendu) et une Épiphanie par classe ; rendue **par le shader**, jamais peinte |
| **Style « BD encrée propre » reconnaissable** comme typique d'un modèle (révision) | toutes | Signature du modèle | La voie resserrée ne garde de la génération que les fonds lointains et les matières, passés par la quantification (12) et le shader ; personnages et créatures redessinés en SVG |

### 3.3 Ce qu'il faudra pour atteindre cette qualité en jeu (et la dépasser)

Les images ci-dessus montrent **le plafond d'une base générée**. Le jeu ne doit pas les afficher. Il doit afficher ce que le code en fait. Voici le chemin, par ordre de priorité :

1. **Le shader d'encre unique (§12.4) avant tout autre asset.** Il fait la quantification de palette (déjà prouvée en 12), les hachures par seuils de luminance ancrées au monde, le contour à épaisseur variable selon la lumière, les ombres indigo multipliées, le masque de Nacre et les caustiques. C'est lui qui donne la signature « Carte marine peinte » et qui masque l'hétérogénéité des générations. Critère : 20 plateaux types rendus automatiquement, contrastes du §11.8 vérifiés par script.
2. **Personnages en SVG + rig maison, jamais en image générée.** Les planches 02, 03, 04 et 11 alimentent un agent de redessin vectoriel : pièces nommées, recouvrements d'articulation, mains maison, deux gabarits A/B, accessoire signature à épaisseur minimale. Le test des silhouettes (IoU ≤ 0,75 à 48 px, reconnaissance ≥ 90 % sur 20 testeurs) se passe **sur les SVG**, pas sur ces images.
3. **Une bibliothèque de références figée.** Ces 12 images, une fois retouchées et validées, deviennent le jeu de références (3 à 6 par appel) de toute la production, puis la base d'une LoRA de style et de LoRA de lieu (Vasières, Paraphie). Il faut **interdire la génération sans référence** après la key art.
4. **Le linter de prompts et d'images (§12.5) enrichi des leçons de cette série** : homonymes interdits (« seal », « golem »), mots de Nacre interdits dans les prompts, OCR de texte parasite, détection de croix, couronnes et motifs religieux, décompte des pattes non fiable (validation humaine), saturation du décor ≤ 55 % mesurée après quantification.
5. **Fonds découpés en couches de parallaxe** : profondeur + segmentation + inpainting, puis mise au point du plateau (65 % de luminosité, flou de 2 px, −20 % de saturation). Le plateau reste généré **par le code** : tuiles et matières sans couture quantifiées, eau par masque de hauteur et uniforme `waterLevel`.
6. **L'interface entièrement en DOM**, à partir de la maquette 05 : icônes SVG maison (bulles de Souffle, empreintes de Pas, jauge de flottaison, sablier de sel), typographies libres, aucun texte généré.
7. **La revue humaine**, le vrai goulot : 4 à 6 h par semaine (§12.8). Cette série en donne l'ordre de grandeur. Sur 12 générations, 1 a été rejetée, et **chacune des 11 autres demande au moins une retouche** (texte, symbole, anatomie ou lumière). Il faut budgéter 1 à 2 générations par asset validé, pas 1.
8. **La divulgation** : chaque image publiée (key art en capsule Steam, carte, hub) porte sa Fiche de fabrication avec la base générée, les étapes de retouche, le modèle et la date. La série 07 → 12 est le **premier exemple public parfait** de « Comment c'est fait » : la montrer telle quelle dans le devblog d'annonce.

### 3.4 Note de direction artistique

*(Note du 4 décembre 2026, édition en chef : la conclusion ci-dessous reste juste, mais elle est durcie. L'IA garde l'idéation et la matière des fonds lointains ; tout ce qui est personnage, créature, plateau, interface et key art passe par le code. Le shader doit être prouvé en moteur avant toute image publique.)*

La voie hybride n'est pas « l'IA dessine et on corrige ». Cette série montre que **l'IA est excellente pour l'idéation et la cohérence de monde, et médiocre pour la signature et la précision**. On lui confie donc la matière (fonds, ambiances, références de personnages, bestiaire) ; on confie au code tout ce qui doit être exact, reconnaissable et vivant : palette, encre, eau, Nacre, silhouettes, texte et interface. Si le shader du point 1 tient ses promesses sur 20 plateaux, ÉTIAGE aura une identité visuelle **que l'on ne peut pas obtenir avec un simple prompt**. C'est la meilleure réponse au soupçon « encore un jeu IA ».

---

## 4. Fichiers produits

| N° | Fichier | Modèle | Format | Références |
|---|---|---|---|---|
| 01 | `concept-art/01-key-art-jour-de-decrue.png` | `google/nano-banana-2.1` | 16:9, 2752 × 1536 | aucune |
| 02 | `concept-art/02-lineup-quatre-classes.png` | `google/nano-banana-2.1/edit` | 1:1, 2048 × 2048 | 01 |
| 03 | `concept-art/03-harponneuse-planche-decoupe.png` | `google/nano-banana-2.1/edit` | 1:1, 2048 × 2048 | 02, 01 |
| 04 | `concept-art/04-saumurier-planche.png` | `google/nano-banana-2.1/edit` | 3:4, 1792 × 2400 | 02, 01 |
| 05 | `concept-art/05-combat-archives-noyees.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 02 |
| 05b | `concept-art/05b-combat-premier-essai-ecarte.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 01, 02 |
| 06 | `concept-art/06-carte-du-monde.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 01 |
| 07 | `concept-art/07-vasieres-de-mornegreve.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 01 |
| 08 | `concept-art/08-paraphie-strate-des-notaires.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 01 |
| 09 | `concept-art/09-bestiaire-planche.png` | `google/nano-banana-2.1/edit` | 1:1, 2048 × 2048 | 02, 01 |
| 10 | `concept-art/10-haute-pile-hub.png` | `google/nano-banana-2.1/edit` | 16:9, 2752 × 1536 | 01, 02 |
| 11 | `concept-art/11-calfat-glaneur-decoupe-silhouettes.png` | `google/nano-banana-2.1/edit` | 1:1, 2048 × 2048 | 02, 03 |
| 12 | `concept-art/12-vasieres-apres-quantification-code.png` | aucun (script) | 16:9, 1376 × 768 | dérivée de 07 |
| — | `concept-art/pipeline/quantize_palette.py` | script Python, bibliothèque standard | — | — |

Budget fal : **12 générations sur 12 autorisées** (1 en texte → image, 11 en édition avec références). Paramètres communs : 2K, `thinking_level: high`, PNG, `num_images: 1`.
