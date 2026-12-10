# Gardien en 8 directions, méthode 2 : le mannequin 3D

Voir : `python3 -m http.server 8822` dans ce dossier, puis http://localhost:8822/apercu.html
(boutons en bas : variante a ou b, pause, ralenti). Captures : `captures/apercu.png`, `captures/planche.png`.

## Le résultat en trois lignes

- **Ça marche.** Les 8 directions sont là, attente (4 images) et marche (8 images), sans aucun miroir : l'épée reste dans la main droite et le bouclier au bras gauche partout.
- **Variante à garder : la b** (le rendu 3D sert de mannequin, l'IA redessine par-dessus). La variante a (rendu 3D réduit) est propre mais ressemble à de la 3D rapetissée : pas de visage, pas de planches sur le bouclier.
- **Ce que la 3D apporte vraiment** : la pose, la taille, l'ancrage et le rythme de la marche sont justes par construction. L'IA n'a plus qu'à peindre. Les 8 planches sont passées du premier coup.

## Fichiers livrés

| Fichier | Contenu |
|---|---|
| `sprites/gardien.png` | atlas final (variante b), 592 x 1184, cellule de 74 x 74, 16 lignes (8 directions x attente, marche) |
| `sprites/gardien.json` | directions, lignes, nombre d'images, durée par image, ancre (37, 67), foulée et vitesse de marche, mesures |
| `sprites/gardien_n.png` | normales, **tirées du modèle 3D** (pas un relief deviné comme en finale) |
| `sprites/gardien_e.png` | lumière propre (noire : le Gardien n'en a pas), pour rester compatible avec le chargeur de la finale |
| `sprites/gardien_a.*` | la variante a, mêmes cellules, pour comparer |
| `apercu.html` | les 8 directions en x1 et x4 sur fond neutre, en x2 sur le décor de la finale, patrouille en octogone, a et b côte à côte |
| `outils/` | toute la chaîne, rejouable |

Le sprite fait 63 pixels de haut en attente vue de face, comme en finale (34,9 pixels par mètre). Même palette de 30 couleurs que la finale, tirée de la même image de référence.

## La méthode, pas à pas

1. **Pose en A** (1 image IA). La référence validée est de trois quarts, bouclier collé au corps : impossible à rigger. L'IA la redessine de face, bras écartés, en figurine peinte. `assets/src/m2-g1-apose.png`
2. **Image vers 3D** (Trellis 2) : `assets/glb/gardien-trellis.glb`, 58 000 triangles.
3. **Rig automatique** (Meshy) : 24 os, marche fournie. `assets/glb/gardien-marche.glb`
4. **Réglages par le code** (`outils/cuire.mjs`), voir plus bas : bouclier rendu rigide, bras du bouclier figé, pose d'attente.
5. **Cuisson** (`outils/cuisson.html` piloté par `outils/cuire.mjs`) : caméra du jeu (orthographique, plongée de 20°), 8 directions x 12 images, couleur + normales, 8 pixels rendus par pixel de sprite. **10 secondes pour les 192 images.**
6. **Variante a** (`outils/fabrique8.py a`) : traits intérieurs tirés des normales, réduction, couleurs accordées à la référence, palette, nettoyage, contour. 5 secondes.
7. **Variante b** : `outils/mannequin.py` range les poses d'une direction en planche 3 x 3 (1 attente + 8 marche) sur fond vert. L'IA d'édition reçoit cette planche et la planche validée de la finale, avec la consigne « même place, même pose, style de l'image 2 ». Une génération par direction.
8. **Fabrique b** (`outils/fabrique8.py b`) : détourage, recalage de chaque pose sur la silhouette de son mannequin, réduction par vote, palette, nettoyage, contour, normales du mannequin. La respiration de l'attente est faite par os, avec le code de la finale. 27 secondes pour tout.

Pour rejouer : `cd outils && npm install` (puppeteer-core, pilote le Chrome installé), serveur sur 8822, `node outils/cuire.mjs`, puis `python outils/fabrique8.py a gardien_a` et `python outils/fabrique8.py b` (Python avec Pillow et numpy).

## Temps et coût

| Étape | Temps | Coût |
|---|---|---|
| Une fois par personnage : pose en A | environ 15 s | 0,07 $ |
| Une fois par personnage : modèle 3D | environ 25 s | non communiqué (quelques dizaines de centimes au plus) |
| Une fois par personnage : rig + marche | environ 70 s | 0,80 $ (prix relevé par la piste D) |
| **Par direction** (1 attente + 8 marche) : 1 planche IA en 2K | moins de 40 s | **0,075 $** |
| Par direction : cuisson + fabrique | environ 5 s | 0 |

Le Gardien complet (8 directions, 2 animations) : **12 générations sur 20 permises, environ 1,6 à 1,9 $**, dont 0,60 $ pour les 8 planches. Détail dans `PROVENANCE.md`.

## Taux de rejet

- **Planches de direction : 0 rejet sur 8.** Toutes gardées telles quelles, première tentative.
- **Recalage : 72 poses sur 72 à leur place sans décalage.** Recouvrement moyen de la silhouette dessinée avec celle du mannequin : 96,5 % (pire pose : 91,3 %). Échelle : 1,00 sur les 8 planches.
- **1 essai écarté** : la même planche demandée en 1K avec « gros pixels ». Pas plus lisible, un peu plus bruitée (`captures/t13-2k-vs-1k.png`).
- **1 animation écartée** : le clip « Idle » de Meshy. Le personnage y est voûté comme un bossu. L'attente part de la pose de repos du modèle.

## Ce qui a été réglé à la main

Aucun pixel retouché. Mais quatre réglages faits à la main dans le code, pour ce personnage :

1. **Bouclier rigide.** Le rig automatique le tord comme du caoutchouc. Tout ce qui dépasse x = 0,54 m en pose de repos est attaché en bloc à l'avant-bras (4 761 sommets).
2. **Bras du bouclier figé.** L'animation générique de marche balance les deux bras : le bouclier passait devant le visage. Le bras gauche garde sa pose de repos, baissé de 18° et tourné de 35° vers l'avant. Résultat : le bouclier ne bouge pas du tout pendant la marche.
3. **Pose d'attente** : bras de l'épée baissé de 24°, coude plié de 14°.
4. **Réduction par vote** : les traits sombres ne comptent que pour 30 % dans le vote, sinon le sprite se couvre de points noirs (`captures/t12-moyenne-vs-vote.png`).

Compter une vingtaine de minutes de réglage par personnage qui porte un objet large.

## Variante a ou variante b ?

| | a : rendu 3D réduit | b : mannequin redessiné par l'IA |
|---|---|---|
| Ressemble à la planche validée | non, 3D rapetissée | oui |
| Visage | absent (ombre du casque) | lisible de trois quarts, moyen de face |
| Bouclier | texture brouillée | planches de bois, rivets |
| Stabilité d'une image à l'autre | parfaite | bonne, quelques détails qui bougent |
| Coût par direction | 0 | 0,075 $ |

**Garder b.** Garder a comme filet de sécurité et comme mannequin : elle ne coûte rien.

## Pieds qui glissent, boucle, ancrage

- **Ancre** : le même point du sol (sous le bassin) tombe sur le pixel (37, 67) dans les 96 images. C'est la caméra 3D qui le garantit, pas un calcul sur l'image.
- **Boucle** : le clip de marche revient exactement à sa première pose. 8 images prises à intervalles égaux.
- **Glissement** : la foulée est mesurée sur le squelette, 1,33 m par cycle. Le JSON donne la vitesse à respecter (`vitesseMS` : 1,25 m/s). Contrôle sur le sprite : le pied posé recule de 5 à 6 pixels par image, pour 5,8 attendus.
- La patrouille en octogone de `apercu.html` montre les 8 directions en déplacement réel à cette vitesse.

## Défauts, dits franchement

- **Je n'ai pas pu regarder l'animation en mouvement**, seulement des images fixes et des mesures. À vérifier à l'œil dans `apercu.html`.
- **Le bouclier a changé** : rond et très grand, au lieu de l'ovale allongé de la référence. C'est le modèle 3D qui l'a fait rond. Vu de l'ouest, il cache presque tout le corps.
- **Le bouclier est immobile** pendant la marche (bras figé). Lisible, mais raide.
- **Vue de dos (N)** : les pans de l'écharpe forment un V brun sous le casque qui peut se lire comme une barbe. À corriger dans la consigne (écharpe sans pans dans le dos).
- **Vue de face (S)** : le visage se réduit à une barbe, les yeux disparaissent sur plusieurs images. L'IA dessine environ deux fois plus fin que notre grille de 63 pixels ; la réduction mange les détails. La finale avait la même perte.
- **Détails qui changent d'une direction à l'autre** : l'écharpe flotte au vent vers l'ouest et l'est, pend ailleurs ; le bord du casque est plus ou moins large.
- **Marche vers l'ouest, images 6 à 8** : la jambe et l'épée du côté caché se mélangent.
- **L'attente est raide** : pose en A, jambes écartées, épée pointée devant. Moins de caractère que la garde de la finale.
- **Couleurs communes avec la référence : 66 %** en moyenne, contre 87 à 90 % en finale. Normal en partie (le dos n'a pas les mêmes couleurs que la face), mais le rouge de la jupe pèse plus qu'avant.
- Sur le décor, les sprites sont collés sans la lumière de la scène : plus ternes que le Gardien de la finale juste à côté.
- Plongée de 20° choisie à l'œil. Si la caméra du jeu descend beaucoup plus, il faudra recuire (10 secondes) et redessiner (0,60 $).

## Mon avis : la méthode tient-elle pour 12 classes x 8 animations ?

**Oui pour les humanoïdes, avec trois réserves.**

Ce qui tient :
- Le coût. Par classe : environ 1,2 $ de mise en place. Par animation de 8 images : 0,60 $ pour les 8 directions. Soit environ **75 $ pour 12 classes x 8 animations x 8 directions** (768 planches).
- La régularité. La pose, la taille et l'ancrage ne dépendent plus de l'IA. Le recalage donne une note par pose : en dessous de 90 %, on rejette sans regarder.
- Les normales viennent du modèle : la lumière de la scène tombe juste dans toutes les directions.

Les réserves :
1. **Les animations.** Le rig ne donne que marche et course. Attaques, sorts, coups reçus : il faut une autre source (la bibliothèque de Meshy a 697 animations, une par appel, non testée ici) ou des poses par os écrites à la main. C'est le vrai chantier.
2. **Les accessoires.** Chaque objet large (bouclier, cape, robe, arc) demande un réglage à la main. Le bouclier a pris trois essais. Une robe de mage sera pire.
3. **La relecture.** 768 planches ne se regardent pas une par une. Il faut une planche de contrôle par classe et des alertes automatiques (recalage, surface, couleurs), plus un coup d'œil humain sur l'animation.

À faire avant de généraliser : une attaque du Gardien avec cette chaîne, et un personnage en robe.
