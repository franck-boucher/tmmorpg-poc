# Provenance des générations IA (piste D)

Total : **9 générations fal** sur un plafond de 10 (2 images de concept, 6 modèles 3D, 1 rig automatique). La dixième n'a pas été utilisée.

Les prix ci-dessous sont ceux que l'outil fal a bien voulu donner. Quand il ne donne pas de prix, c'est écrit « non communiqué » : le chiffre à côté est alors une estimation, pas une facture.

| # | Modèle fal | Sert à | Durée | Coût |
|---|---|---|---|---|
| 1 | `fal-ai/nano-banana-2.1` (texte vers image, 4K) | planche de concept des 6 personnages | 38 s | non communiqué (estimé 0,15 à 0,30 $) |
| 2 | `fal-ai/nano-banana-2.1` (texte vers image, 4K) | planche de concept du décor (2 maisons, terrasse à escalier, accessoires) | 30 s | non communiqué (estimé 0,15 à 0,30 $) |
| 3 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/maison-a.glb` : maison à colombages | 34 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 4 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/maison-b.glb` : maison de pierre à tourelle | 36 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 5 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/terrasse.glb` : mur de terrasse, balustrade, escalier | 19 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 6 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/accessoires.glb` : réverbère, tonneau, caisse (un seul modèle, découpé par le code) | 22 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 7 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/heros-1.glb` : gardien, archère, mage (un seul modèle, découpé) | 28 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 8 | `fal-ai/trellis-2` (image vers 3D) | `assets/glb/persos-2.glb` : soigneuse, Oublié, chevalier du Roi (un seul modèle, découpé) | 28 s | tarif catalogue 0,05 $ l'unité (nombre d'unités par requête non communiqué) |
| 9 | `fal-ai/meshy/rigging` (rig automatique) | squelette de l'Oublié + animations de marche et de course (`oublie-marche.glb`, `oublie-course.glb`) | 25 s | 0,80 $ |

**Coût total estimé : entre 1,5 et 2,5 $.** Seul le rig (0,80 $) est un prix sûr ; le reste dépend de tarifs que l'outil n'a pas détaillés.

Réglages Trellis (les mêmes pour les 6) : `resolution` 1024, `texture_size` 2048, `decimation_target` 60000, `seed` 7. Entrée : un morceau découpé dans une des deux planches de concept (`assets/concepts/*.png`), fond retiré par le code.

Réglages du rig : `height_meters` 1.7, entrée = l'Oublié isolé du modèle `persos-2.glb` et réexporté par `exporter.html`.

## Prompt 1 : planche des personnages

> Character concept sheet for a tactical RPG. Six separate full-body characters standing side by side in one row, evenly spaced with clear empty gaps between them, on a flat uniform mid-grey background, no ground, no cast shadows, no text, no labels. Each is a hand-painted stylized 3D miniature figurine seen from the front, slightly from above, with stylized proportions about three and a half heads tall (large head, sturdy legs, chunky hands and boots), standing upright in a relaxed A-pose with arms slightly away from the body, weapon held in one hand pointing down or resting upright. Flat even overcast lighting, muted desaturated colors, dark values, nothing bright white, clear readable silhouettes, rich small costume details.
> From left to right:
> 1. A guardian: stocky man in dark worn steel plate armor with a dull blue tabard, closed helmet, large kite shield on one arm, short sword.
> 2. An archer: young woman in a dark green hooded cloak and brown leather, auburn braid, longbow in hand, quiver on her back.
> 3. A mage: thin man in a long deep plum robe with ochre trim, wide-brimmed hat, wooden staff topped with a small amber crystal.
> 4. A healer: woman in a long grey-blue dress with a cream apron and shawl, hair in a bun under a headscarf, carrying a small brass lantern.
> 5. A feral forgotten one: a pale ashen hairless humanoid, hunched forward, gaunt, long arms with clawed hands, hollow dark eyes, torn rags of grey cloth, savage posture.
> 6. A royal knight: tall imposing knight in dark blackened steel armor with tarnished gold trim, crested helmet, dark crimson cape, holding a longsword whose blade glows pale cyan.

## Prompt 2 : planche du décor

> Game asset concept sheet. Four separate objects arranged in a clean 2x2 grid with wide empty margins between them, on a flat uniform mid-grey background, no ground plane, no cast shadows, no text, no labels, no frames. Each object is shown in three-quarter view from slightly above, as a hand-painted stylized 3D miniature model, with flat even overcast lighting (no strong baked shadows). Muted autumn palette: cold blue-grey slate, warm ochre plaster, dark brown timber, weathered grey-brown stone, small warm amber lit windows. Rich small details: individual stones, roof tiles, beams, hinges.
> Top-left: a tall narrow old town house, three storeys, rough stone ground floor with an arched wooden door, half-timbered upper floors slightly overhanging, steep blue-grey slate roof with two dormers and two brick chimneys, small lit mullioned windows, a vine with red autumn leaves climbing one corner.
> Top-right: a wider two-storey old stone house with a slate mansard roof, dormer windows, a small corner turret topped by a tarnished brass conical spire, wooden shutters, a faded dark red shop awning, lit windows, one chimney.
> Bottom-left: a modular piece of stone terrace seen from the front three-quarter: a straight weathered stone retaining wall with a classical stone balustrade on top, and in its middle a straight stone staircase of ten steps descending toward the viewer, with low stone side walls ending in square posts.
> Bottom-right: a small group of street props standing clearly apart from each other: one tall ornate cast-iron street lamp with a glowing amber glass lantern, one oak barrel with iron hoops, one wooden crate, one burlap sack.

## Ce qui n'est pas généré

Sol pavé, feuilles, vigne, arbres, flèches et dômes du fond, brume, ciel, grille, lumières, contours, palette, interface : tout cela est écrit en code (dossier `js/`). L'image cible `01-key-art.png` n'a servi qu'à en tirer la palette de 61 couleurs.
