# Journal des décisions de rendu

Ce journal note, dans l'ordre, ce qui a été décidé sur le rendu et pourquoi. Le détail technique reste dans [VERDICT-RENDU.md](VERDICT-RENDU.md) et dans les README de chaque dossier.

Dernière mise à jour : 10 décembre 2026.

## Où on en est, en trois lignes

- La méthode de rendu est **validée par le créateur pour l'image fixe** (10 décembre) : « super bon résultat, il faut insister sur cette méthode ».
- Elle n'est **pas encore prouvée pour un jeu qui bouge**. C'est le travail en cours : un personnage dans 8 directions et un POC où l'on se balade.
- Le combat, les groupes de personnages et le lore attendent. On valide d'abord le rendu et la méthode pour **un seul personnage**.

## 6 décembre 2026 : le rendu v2 est jugé « Minecraft »

Le créateur regarde la proposition v2 « Oubliance » et son prototype HD-2D fait par le code (`docs/propositions-v2/hd2d-poc/`). Son avis, noté dans [ses notes](../univers/00-notes-du-createur.md) :

- L'image générée par IA ([key art](../propositions-v2/p2-oubliance/concept-art/01-key-art.png)) est le style voulu : l'ambiance, les couleurs. Seule réserve : le chevalier est un peu trop clair par rapport au reste.
- Le rendu HD-2D par le code n'est pas assez détaillé : « on dirait plus Minecraft que Octopath Traveler ».
- Il faut explorer d'autres options et valider une méthode viable. Sans méthode de rendu, le projet est remis en question.

**Décision :** le key art devient l'image cible. On lance six pistes en parallèle pour trouver une méthode.

## Entre le 6 et le 10 décembre : six pistes, puis une scène finale

Les six pistes sont dans `pistes/`. La note est la moyenne sur 100 de trois jurés (image, méthode, technique), reprise du verdict. Ces notes ne sont archivées que dans le verdict.

| Piste | Méthode | Note | Verdict |
|---|---|---|---|
| [A](pistes/a-code-pousse/README.md) | Tout par le code, aucune image | 70 | **Gardée pour les volumes.** Vraie 3D, caméra libre, rendu léger. Mais les matières sont trop propres et les personnages font « poupée ». |
| [B](pistes/b-ia-matiere/README.md) | Images IA nettoyées et posées par le code | 68 | **Gardée pour les matières et les objets.** La matière la plus riche. Mais ses maisons sont des images collées sur des boîtes. |
| [F](pistes/f-personnages-animes/README.md) | Personnages IA en pixel art, animés | 61 | **Gardée pour les personnages.** Les meilleurs personnages, de loin. Mais son décor est une affiche plate. |
| [D](pistes/d-3d-ia-rendu-pixel/README.md) | Modèles 3D IA, toute l'image pixelisée | 56 | **Gardée comme outil** pour les directions. Rendu écarté : gros pixels partout, personnages boueux. |
| [E](pistes/e-decor-peint-projete/README.md) | Un décor entier peint par l'IA, mis en relief | 52 | **Écartée**, sauf pour des lieux à caméra fixe. La plus belle image fixe, mais elle casse dès que la caméra bouge. |
| [C](pistes/c-reference-reproduite/README.md) | Le code recopie des références IA | 48 | **Écartée.** Comme A, en moins beau et quatre fois plus lourd. |

**Décision :** mélanger A, B et F dans une [scène finale](finale/README.md). Elle a eu deux tours de correction (21 captures). Elle est meilleure que chacune des six pistes. Le verdict la situe entre 70 et 75 sur 100 par rapport à la cible ; son auteur se donnait 8 sur 10, ce qui est généreux.

Coût de toute l'exploration : 51 générations d'images, entre 4,7 et 6 $ environ. Les montants sont des estimations au tarif public, pas la facture.

## La méthode retenue, pas à pas

**Le principe :** le code tient la forme, l'IA ne donne que la peau des choses.

**Décor**

1. Le code construit les volumes en vraie 3D avec un kit de pièces réutilisables : maisons, toits, lucarnes, escaliers, murs (`finale/js/kit.js`, `pieces.js`).
2. L'IA peint des planches de matières vues à plat (pavés, moellons, ardoise, enduit, bois) et des planches de fenêtres et de portes.
3. Un script nettoie tout en une seconde (`finale/outils/prepare.py`) : découpe, palette commune, textures qui se raccordent, relief calculé.
4. Le code habille les volumes, mélange le sol (pavé, terre, mousse, flaques) et règle la lumière, la brume, le ciel et le flou.

**Objets**

- La structure (réverbères, balustrades, étal) est faite par le code.
- Les feuillages et les petits objets viennent de planches IA détourées par le code.

**Personnages**

1. L'IA dessine une image de référence par personnage.
2. Avec cette référence, l'IA dessine une planche de 8 poses (environ 0,07 $).
3. Un script (`finale/outils/fabrique.py`, 3 secondes pour 7 personnages) détoure, retrouve la grille de pixels, verrouille la palette, ajoute le contour et le relief, et met tout le monde à la même échelle.
4. Le code affiche le sprite sur un panneau, avec des pixels entiers, et l'éclaire avec les lumières de la scène. Le personnage n'est donc pas plus clair que le décor.

**Deux règles**

- Toujours donner à l'IA une planche déjà validée comme référence, sinon le style dérive.
- Ne jamais pixeliser le décor, et ne jamais faire peindre un écran entier par l'IA.

## 10 décembre 2026 : le créateur valide la méthode

Son avis général : « C'est super, c'est du super bon résultat. Il faut insister sur cette méthode. »

Ses retours, un par un, avec ce que chacun entraîne :

| N° | Retour du créateur | Ce que cela entraîne |
|---|---|---|
| 1 | Il faut tester un personnage dans les 8 directions. | Dossier `personnage-8dir/`. La scène finale n'a qu'une direction par personnage : c'était déjà le trou le plus grave du verdict. |
| 2 | Les personnages sont un peu trop grands par rapport aux portes. | Réduire l'échelle des personnages. Le README de la finale mesurait environ 20 % de trop. |
| 3 | Par rapport à l'image cible, il manque un petit côté doré, comme un filtre de film : léger, mais qui donne une ambiance. | Ajouter un étalonnage doré léger. Le verdict notait déjà que l'image est plus bleue que la cible. |
| 4 | Il manque un poil de contraste. | Monter un peu le contraste, et le rendre réglable. |
| 5 | Ne pas s'occuper du combat ni de plusieurs personnages pour l'instant. On valide le rendu et la méthode pour un personnage d'abord. | La grille de combat, les attaques et les groupes sortent du périmètre. |
| 6 | Il veut un POC : déplacement avec WASD, caméra qui tourne à la souris, zoom et dézoom à la molette. Le but est de tester ensemble la fluidité, le comportement du rendu au déplacement et les fps. | Dossier `poc-balade/`. |
| 7 | Il veut un petit panneau de contrôle pour jouer avec les réglages de rendu : teinte, contraste, et d'autres réglages pertinents. | Panneau de réglages dans le POC. |
| 8 | La ville ne doit pas être trop grande : pouvoir se balader, avoir un peu de profondeur, mais pas immense. | Un petit quartier, pas une ville. |
| 9 | Le lore attend : « on verra plus tard, ou je ferai une passe de mon côté ». Toute la réflexion actuelle doit être notée dans un dossier. | Réflexion archivée dans [docs/univers/README.md](../univers/README.md) et dans ce journal. |

**Décision :** on continue sur cette méthode. La prochaine étape est un POC jouable avec un seul personnage.

## Les preuves qui restent à faire

La validation du 10 décembre porte sur une image fixe. Voici ce qui n'est pas encore prouvé, par priorité.

1. **Un personnage dans 8 directions**, avec au moins une marche, qui reste reconnaissable d'une direction à l'autre. Fait dans `personnage-8dir/`, à juger par le créateur.
2. **La caméra qui bouge.** Dans la finale, le sprite est calé au pixel entier pour une caméra fixe et ne rapetisse pas avec la distance. Il faut voir s'il tremble quand la caméra tourne et zoome. POC prêt dans `poc-balade/`, à juger par le créateur.
3. **Les fps en déplacement**, à mesurer sur la machine du créateur avec le POC. La finale tient 5,9 ms par image sur un Mac M4 Pro, caméra fixe.
4. **Une machine modeste.** Rien n'a été mesuré sur un portable à carte graphique intégrée, dans aucune piste. Objectif du verdict : 16 ms par image en 1600 × 900.
5. **L'échelle et la couleur** : personnages à la bonne taille face aux portes, côté doré, contraste (retours 2, 3 et 4). Le créateur doit juger sur pièce avec le panneau de réglages.
6. **Un second lieu avec le même kit**, sans nouvelle pièce écrite à la main.
7. **Dix personnages de suite** qui gardent les mêmes proportions. Le style a déjà dérivé sur six personnages. Repoussé : un seul personnage pour l'instant.
8. **Les arbres et le monument.** Les arbres restent des paquets de cartes et le pressoir est à moitié caché.

Défauts connus de la finale, à garder en tête : l'architecture est une place de village à colombages, pas la grande ville de pierre de la cible ; il n'y a pas de rayons de lumière ni de brume en profondeur ; la vue de nuit redevient orange.

Plan de repli noté dans le verdict : si les 8 directions échouent avec des planches IA, on se rabat sur des sprites tirés de modèles 3D (piste D), moins beaux mais sûrs.

## Les dossiers en cours

| Dossier | But | État au 10 décembre |
|---|---|---|
| [`personnage-8dir/`](personnage-8dir/CHOIX.md) | Un seul personnage, le Gardien, dans les 8 directions, par deux méthodes. | Fait le 10 décembre. Méthode retenue : m2 (mannequin 3D redessiné par l'IA). Voir `personnage-8dir/CHOIX.md`. |
| [`poc-balade/`](poc-balade/A-TESTER.md) | Un petit quartier où l'on déplace un personnage avec WASD, caméra à la souris, zoom à la molette, panneau de réglages de rendu, compteur de fps. | Fait le 10 décembre, deux tours de corrections. À tester par le créateur : `poc-balade/A-TESTER.md`. |

Dossiers terminés, en lecture seule : `pistes/` (les six pistes) et `finale/` (la scène validée).

## 10 décembre 2026 (soir) : le POC et les 8 directions sont prêts à tester

**Lancer :** `./docs/rendu/poc-balade/lancer.sh`, puis http://localhost:8820/ dans Chrome. Quoi regarder : [poc-balade/A-TESTER.md](poc-balade/A-TESTER.md).

Ce qui est fait, retour par retour :

| Retour | Réponse | Où |
|---|---|---|
| 8 directions | Le Gardien a ses 8 directions, attente et marche, sans miroir. Deux méthodes comparées. Retenue : m2 (mannequin 3D redessiné par l'IA), plus régulière. m1 (planches IA directes) est plus belle sur une pose mais la carrure change. | [personnage-8dir/CHOIX.md](personnage-8dir/CHOIX.md) |
| Trop grand devant les portes | Gardien à 1,70 m, taille réglable dans le panneau. Il reste large : c'est le dessin, pas l'échelle. | `poc-balade/captures/final-2.png` |
| Côté doré, contraste | Étalonnage refait : curseur « doré (filtre de film) » à 0,28, contraste à 1,3. Tout est réglable. | panneau, dossiers Teinte et Image |
| POC WASD, souris, molette | Fait. ZQSD marche aussi. | [poc-balade/README.md](poc-balade/README.md) |
| Panneau de réglages | 79 réglages en 11 dossiers, gardés dans le navigateur, bouton pour les copier. | idem |
| Ville pas trop grande | Une place, un escalier, une esplanade, trois rues, une vigne. | `poc-balade/captures/final-4.png` |

Vérification finale (Mac M4 Pro, Chrome sans écran avec la vraie carte graphique, 1600 × 900) :

- 23 contrôles automatiques bons : WASD, ZQSD, flèches, course, souris, molette, panneau, T, M. Console sans erreur. Aucune requête hors de la machine.
- Parcours de 19 s : 60 images par seconde tenues à 100 %, pire image 16,8 ms. Coût réel d'une image : haut 4,4 ms, moyen 3,3 ms, bas 3,8 ms (à ± 1 ms près, donc pas d'écart net entre les trois).
- 537 000 triangles, 69 appels de dessin.
- Script : `poc-balade/tests/final/verif.mjs`. Captures : `poc-balade/captures/final-1.png` à `final-4.png`.

Générations fal de ce chantier : **29** (m1 : 17, dont 1 échec ; m2 : 12 ; POC : 0). Coût connu : environ 2,7 $, plus un modèle 3D au prix non communiqué.

Ce qui n'est pas prouvé : la fluidité ressentie (personne n'a encore vu l'image bouger), une machine modeste, un autre navigateur. Défauts principaux : Gardien trapu au bouclier trop grand, pas d'animation de course, maisons qui s'effacent d'un bloc, arbres, nuit.

## Ce qu'il faudra ajouter à ce journal

- Le résultat de `personnage-8dir/` et de `poc-balade/`, avec l'avis du créateur.
- Les réglages de teinte et de contraste qu'il aura choisis dans le panneau.
- Les mesures de fps sur sa machine, puis sur une machine modeste.
