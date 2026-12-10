# Provenance des images générées (fal)

Modèle unique : `google/nano-banana-2.1/edit` (Nano Banana 2.1, édition avec image de référence), via le MCP fal.
9 générations au total (plafond : 14). Coût estimé par l'outil `estimate_cost` de fal, au prix public : environ 0,07 $ en 2K et 0,14 $ en 4K. **Total estimé : 0,92 $.** (Estimation, pas la facture.)

Les images brutes sont dans `assets/brut/`. Rien n'est retouché à la main : tout le nettoyage est dans `outils/nettoie.py`.

| # | Fichier | Référence donnée | Taille | Coût estimé | Utilisée ? |
|---|---|---|---|---|---|
| 1 | `g1-textures.png` | image cible | 2K, 1:1 | 0,07 $ | oui (4 textures) |
| 2 | `g2-facades.png` | image cible | 4K, 16:9 | 0,14 $ | oui (3 maisons) |
| 3 | `g3-objets.png` | image cible | 4K, 16:9 | 0,14 $ | **non** (style dessin à contours, incohérent avec les façades) |
| 4 | `g4-heros.png` | image cible | 2K, 16:9 | 0,07 $ | **non** (proportions « grosse tête », incohérentes avec les ennemis) |
| 5 | `g5-ennemis.png` | image cible | 2K, 16:9 | 0,07 $ | oui (2 Oubliés, chevalier) |
| 6 | `g6-fond.png` | image cible | 2K, 21:9 | 0,07 $ | oui (ciel et toits lointains) |
| 7 | `g7-heros-v2.png` | génération 5 | 2K, 16:9 | 0,07 $ | oui (4 héros) |
| 8 | `g8-objets-v2.png` | génération 2 | 4K, 16:9 | 0,14 $ | oui (9 objets) |
| 9 | `g9-facades-2.png` | génération 2 | 4K, 16:9 | 0,14 $ | oui (3 bâtiments) |

## Prompts (en anglais, tels qu'envoyés, résumés à l'essentiel près des listes d'objets)

**1. Textures.** « Use the attached image ONLY as a style and palette reference (…). Create a material texture atlas: a 2x2 grid of four square material swatches that fill the whole image edge to edge, no borders, no text. Every swatch is photographed perfectly flat and straight-on (orthographic), even diffuse overcast lighting, no cast shadows, uniform density so it can be tiled. Top-left: old worn cobblestone street paving seen from directly above (…). Top-right: weathered ashlar stone wall (…). Bottom-left: dark blue-grey slate roof shingles (…). Bottom-right: packed dirt ground with dry grass tufts and scattered rust-orange autumn leaves. »

**2. Façades.** « Use the attached image ONLY as a style and palette reference (the look of its old-town houses: realistic, highly detailed 3D-rendered game diorama, weathered materials, muted overcast autumn light, warm amber lit windows). Create a game asset sheet: three separate old lower-town houses side by side with clear gaps, each a strict flat FRONT ELEVATION (orthographic, zero perspective, no side walls), fully visible from ground line to chimney tops, same baseline. Background: one plain, perfectly uniform, solid pure magenta (#FF00FF), no ground, no sky, no shadows, no text. House 1: tall narrow half-timbered house (…). House 2: three-storey stone townhouse with quoins, shutters, arched doorway, mansard slate roof (…). House 3: low wide tavern, stone base, jettied timber upper floor, dark-red awning, blank hanging sign (…). Several windows glow with warm amber candle light. »

**3. Objets (rejetée).** Même fond magenta, grille 4 x 2 : réverbère à trois lanternes, tonneau, caisses et sac, vigne sur piquets, petit arbre d'automne, balustrade vue de face, vigne vierge, charrette. Référence : image cible.

**4. Héros (rejetée).** « sprite sheet of four ORIGINAL pixel-art characters (…) about 3 heads tall (…) strict coarse pixel grid about 96 pixels tall, hard edges, no anti-aliasing (…) medium-dark, slightly desaturated values (never bright white). Background magenta. » Gardien, archère, mage, soigneuse.

**5. Ennemis.** Même consigne de pixel art, tournés vers la gauche : « (1) a soulless feral humanoid: pale grey ashen skin, hairless, hunched forward, long arms, clawed fingers, hollow dark eyes, torn rags; (2) a second one, crouching low ready to pounce, wisps of hair, tattered dress, bared teeth; (3) a tall royal knight in dark blackened steel full plate, closed helm, torn dark crimson tabard and cape, holding a greatsword whose blade is the only bright thing: it shines pale teal with a faint violet iridescence. »

**6. Fond.** « wide background matte painting (…) upper two thirds: heavy overcast late-afternoon autumn sky, layered grey-blue clouds; lower third: distant old-town skyline seen straight on, rooftops, chimneys, dull bronze domes, thin spires, in two or three depth layers fading into pale blue-grey mist; the very bottom dissolves completely into mist. No characters, no text. »

**7. Héros v2.** Référence : la planche des ennemis (5). « Create a NEW matching sprite sheet of four ORIGINAL hero characters for the same game, in EXACTLY the same pixel-art style: same pixel size, same tall realistic proportions (about 6 heads tall, NOT chibi), same dark outlines, same muted dark palette, same character height as the knight. (…) facing RIGHT (…) » Gardien barbu en armure sombre avec grand écu, archère à capuche verte, mage en robe prune avec bâton, soigneuse en habit gris et écharpe rouille avec lanterne.

**8. Objets v2.** Référence : la planche des façades (2). « matching PROP sheet in EXACTLY the same rendering style as those houses: realistic 3D-rendered diorama look, weathered physical materials, NO ink outlines, NO cartoon look, same muted dark palette. » Mêmes huit objets que la génération 3. Le modèle a rendu neuf objets (deux balustrades) : les deux sont utilisées.

**9. Façades 2.** Référence : la planche des façades (2). « three NEW, different buildings for the same old lower-town, in EXACTLY the same rendering style, palette, scale and level of detail (…) » Petite chapelle de pierre à clocher vert-de-gris, maison étroite à pans de bois et enduit gris-bleu sur arcades, chai en pierre à grande porte cochère.
