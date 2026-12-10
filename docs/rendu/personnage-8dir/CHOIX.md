# Le Gardien en 8 directions : quelle méthode garder ?

**Choix : la méthode 2 (mannequin 3D redessiné par l'IA, variante b).** Elle est par défaut dans le POC. La méthode 1 reste disponible : touche M ou bouton « Basculer m1 ↔ m2 ».

Méthode 1, planches IA directes :

![Planche méthode 1](m1-image-ia/captures/planche.png)

Méthode 2, mannequin 3D redessiné :

![Planche méthode 2](m2-mannequin-3d/captures/planche.png)

Les deux dans le POC, éclairées par la scène (tour de caméra autour du personnage à l'arrêt) :

![m2 dans le POC](../poc-balade/captures/dir-m2-planche-tour.png)
![m1 dans le POC](../poc-balade/captures/dir-m1-planche-tour.png)

## Pourquoi la méthode 2

| Critère | m1 | m2 |
|---|---|---|
| Beauté d'une image seule | la meilleure (SO et SE surtout) | bonne, un peu plus brouillonne |
| Même personnage dans les 8 directions | non : carrure de 16 à 22 px, bouclier qui change de forme | oui : un seul modèle 3D derrière |
| Marche | 6 poses, ou 4 traînantes (N, NE, SE) ; une pose en double (NO) | 8 poses partout, boucle exacte |
| Pieds calés | foulée estimée | foulée mesurée sur le squelette |
| Relief pour la lumière | deviné | tiré du modèle 3D |
| Rejets | 42 % des planches | 0 sur 8 |
| Passage à 12 classes | tri à la main à chaque planche | pose et taille garanties, contrôle automatique |

En mouvement, la cohérence compte plus que la beauté d'une pose. Avec m1, le Gardien grossit d'un coup quand il tourne de S vers SE. Avec m2, non.

## Ce que m2 fait moins bien

- Le bouclier est rond et trop grand. Vu de l'ouest il cache presque tout le corps.
- Le bras du bouclier ne bouge pas pendant la marche.
- L'attente est raide (jambes écartées, épée pointée).
- De dos, l'écharpe peut se lire comme une barbe.
- Le visage de face est moins lisible que dans m1 SO.

## Le mélange à viser ensuite

Garder les poses de m2, et lui donner le dessin de m1 : utiliser les belles vues de m1 (SO, SE, O) comme image de style quand l'IA redessine le mannequin, et corriger le bouclier dans le modèle 3D (ovale, plus petit). Je ne l'ai pas fait ici : 0 génération utilisée sur 6.

## Non prouvé

Je n'ai vu que des captures. La fluidité de la marche se juge à l'œil dans le POC.
