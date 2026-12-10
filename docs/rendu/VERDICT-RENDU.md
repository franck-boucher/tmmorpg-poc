# Verdict sur le rendu

## 1. La réponse en 5 lignes

- **Oui pour l'image, pas encore pour le jeu.** On a une méthode qui sort une belle image fixe, sans look « Minecraft » et sans look « image IA ». Elle n'est pas encore prouvée pour un jeu qui bouge.
- **La méthode** : le code construit les volumes en vraie 3D, l'IA fournit les matières et le dessin des personnages, le code nettoie et assemble tout.
- **Distance à la cible** : je situe la finale entre 70 et 75 sur 100. Son auteur se met 8 sur 10, c'est généreux. La finale est une jolie place de village ; la cible est une grande ville de pierre vue de loin.
- **Ce qui manque encore à l'œil** : la profondeur et l'échelle (la ville haute, ses dômes et ses flèches ne sont qu'esquissés dans la brume), la grandeur du pressoir (à moitié caché), le sol ocre et la vigne du premier plan, des arbres crédibles, la lumière en rayons dans la brume, des personnages aussi nets que ceux de la cible.
- **Ce qui n'est pas prouvé** : les personnages vus de dos et de côté, la caméra qui bouge, une machine modeste. Le rendu ne bloque plus le projet à ce stade, mais la méthode n'est pas validée tant que ces trois preuves ne sont pas faites.

## 2. La comparaison et les six pistes

![Cible, ancien rendu, finale](finale/captures/comparaison.png)

À gauche la cible, au milieu l'ancien rendu, à droite la finale. Autres vues : [meilleure capture](finale/captures/meilleure.png), [second angle](finale/captures/vue2.png).

Note : moyenne sur 100 des trois jurés (image, méthode, technique). Ces notes ne sont archivées dans aucun fichier du dossier ; les README des pistes ne contiennent que la note que chaque auteur se donne (A 5,5 ; B 6,5 ; C 6 ; D 6 ; E 7,5 ; F 7,5 ; finale 8 sur 10), plus flatteuse.

| Piste | Méthode | Note | Ce qu'elle apporte | Décision |
|---|---|---|---|---|
| [A](pistes/a-code-pousse/captures/meilleure.png) | Tout par le code, aucune image | 70 | Vraie 3D, profondeur, caméra libre, rendu léger | **Gardée pour les volumes.** Matières trop propres, personnages « poupée » |
| [B](pistes/b-ia-matiere/captures/meilleure.png) | Images IA nettoyées et posées par le code | 68 | La matière la plus riche, un nettoyage automatique | **Gardée pour les matières et les objets.** Ses maisons sont des images collées sur des boîtes |
| [F](pistes/f-personnages-animes/captures/meilleure.png) | Personnages IA en pixel art, animés | 61 | Les meilleurs personnages, de loin, et des attaques animées | **Gardée pour les personnages.** Son décor est une affiche plate |
| [D](pistes/d-3d-ia-rendu-pixel/captures/meilleure.png) | Modèles 3D IA, toute l'image pixelisée | 56 | La seule preuve d'un personnage dans 8 directions avec une marche | **Gardée en outil** pour les directions. Rendu écarté : gros pixels partout, personnages boueux |
| [E](pistes/e-decor-peint-projete/captures/meilleure.png) | Un décor entier peint par l'IA, mis en relief | 52 | La plus belle image fixe des six | **Écartée** sauf lieux à caméra fixe : chaque écran est unique et casse dès que la caméra bouge |
| [C](pistes/c-reference-reproduite/captures/meilleure.png) | Le code recopie des références IA | 48 | Un banc de comparaison asset par asset | **Écartée** : comme A, en moins beau et quatre fois plus lourd |

J'ai regardé chaque capture : le classement me paraît juste. La piste E a la meilleure image (76 pour le juré « image ») mais la plus mauvaise méthode (40 et 41). La finale, qui mélange A, B et F, est meilleure que chacune des six.

## 3. La méthode retenue, pas à pas

**Décor**
1. Le code construit les volumes : maisons, toits, lucarnes, escaliers, murs, monument. Ce sont des pièces réutilisables.
2. L'IA peint des planches de matières vues à plat (pavés, moellons, ardoise, enduit, bois) et des planches de fenêtres et de portes.
3. Un script nettoie tout en une seconde : découpe, palette commune, textures qui se raccordent, relief calculé.
4. Le code habille les volumes avec ces matières, mélange le sol (pavé, terre, mousse, flaques) et règle la lumière, la brume, le ciel et le flou.

**Objets**
- Structure (réverbères, balustrades, escaliers, étal) : le code.
- Feuillages, vigne vierge, petits objets : planches IA détourées par le code.

**Personnages**
1. L'IA dessine une image de référence par personnage.
2. Avec cette référence, l'IA dessine une planche de 8 poses (environ 0,07 $).
3. Un script (3 secondes pour 7 personnages) détoure, retrouve la grille de pixels, verrouille la palette, ajoute contour et relief, et met tout le monde à la même échelle.
4. Le code affiche le sprite avec des pixels entiers et l'éclaire avec les lumières de la scène, pour qu'il ne soit pas plus clair que le décor. Ta remarque sur le chevalier trop clair est traitée.

**Animations**
- Attaques et sorts : planche IA où chaque pose est décrite une à une.
- Attente : petit mouvement fait par le code.
- Vidéo IA : écartée pour les actions (le bouclier du gardien change de couleur en plein geste).
- Le tri des bonnes poses reste manuel.

**Deux règles** : toujours donner à l'IA une planche déjà validée comme référence (sinon le style dérive : 2 planches sur 9 jetées en piste B) ; ne jamais pixeliser le décor ni faire peindre un écran entier par l'IA.

## 4. Ce qui est prouvé, ce qui ne l'est pas

**Prouvé**
- Le « Minecraft » a disparu. Toits, pavés, murs et lanternes ont une vraie matière. Vu de près, c'est au niveau de la cible ; vu d'ensemble, non.
- Pas de look IA visible sur cette scène : l'IA ne donne que la peau des choses, le code tient la forme.
- Personnages corrects, cohérents avec le décor, avec des animations d'action. Ils restent plus sombres et moins lisibles que ceux de la cible.
- Coût très bas : environ 0,77 $ d'images pour toute la scène finale.
- Rendu rapide sur un Mac puissant : 5,9 ms par image.

**Pas prouvé**
- **Une seule direction par personnage.** Pas de dos, pas de profil. C'est le trou le plus grave pour un tactical.
- **Aucune mesure sur une machine modeste**, dans aucune piste.
- **Caméra mobile** : le calage des sprites au pixel entier est fait pour une caméra fixe.
- **Tenue du style en quantité** : il a déjà dérivé sur 6 personnages (tailles de tête).
- **Monde continu** : la place est posée à la main.

**Raté dans la finale, à dire franchement**
- Le pressoir est caché par les maisons et rapetissé : 1,5 fois une maison au lieu de 2,5.
- Les arbres restent des paquets de cartes, visibles dans le second angle.
- Les personnages sont environ 20 % trop grands face aux portes.
- L'image est plus bleue que la cible, et la vue de nuit redevient orange.
- L'architecture n'est pas celle de la cible : des maisons à colombages basses, là où la cible montre de hauts immeubles de pierre. Les dômes et les flèches ne sont que des silhouettes floues au fond.
- Le feuillage est rose-brun et plat ; la vigne du premier plan est maigre.
- Pas de rayons de lumière ni de brume en profondeur : l'image est plus plate que la cible.

## 5. Les prochaines preuves, par priorité

1. **Un personnage complet dans 4 directions.** Piste à tester : un modèle 3D riggé sert de mannequin, l'IA le redessine en pixel art. *Réussi si* : 4 directions × 4 animations (attente, marche, attaque, coup reçu), le personnage reste reconnaissable sans retouche à la main, et le tri prend moins de 30 minutes en tout.
2. **Une machine modeste.** *Réussi si* : la scène finale tient 16 ms par image en 1600 × 900 sur un portable à carte graphique intégrée, quitte à couper le flou et alléger les ombres, sans que l'image perde son charme.
3. **La caméra qui bouge et un second lieu.** *Réussi si* : la caméra glisse sur la place sans sprites qui tremblent, et un deuxième lieu différent (par exemple la vigne et la ville haute de la cible) sort du même kit sans nouvelle pièce écrite à la main, hors monument.
4. **Dix personnages de suite.** *Réussi si* : placés côte à côte, ils ont les mêmes proportions et la même taille de pixel, avec moins d'une planche jetée sur cinq.
5. **Les arbres et le monument.** *Réussi si* : dans une capture au format de la cible, on ne voit plus les cartes des arbres et le pressoir domine la place comme dans la cible.

Si la preuve 1 échoue, on se rabat sur les sprites tirés de modèles 3D (piste D) : moins beaux, mais sûrs. Si la preuve 2 échoue, il faut revoir la densité du décor avant tout le reste.

## 6. Le coût en générations IA

Relevé dans les PROVENANCE.md :

- Piste A : 0.
- Piste B : 9, soit 0,92 $.
- Piste C : 6, soit 0,25 à 0,45 $.
- Piste D : 9, soit 1,5 à 2,5 $.
- Piste E : 7 dont 1 échec, soit 0,30 à 0,37 $.
- Piste F : 10 dont 2 vidéos, soit 0,96 $.
- Finale : 10 dont 1 échec, soit 0,77 $.

**Total : 51 générations, environ 4,7 à 6 $.**

Le nombre de générations est réel. Les montants sont des estimations au tarif public, pas la facture : seul le rig de la piste D (0,80 $) est un prix confirmé.
