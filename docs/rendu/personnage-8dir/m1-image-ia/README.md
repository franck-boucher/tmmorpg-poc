# Le Gardien dans 8 directions. Méthode 1 : tout en image IA

Lancer : `python3 -m http.server 8821`, puis http://localhost:8821/apercu.html
Boutons : marche, attente, pause, vitesse x0,5. Options d'URL : `?anim=attente`, `?fige=2` (image fixe), `?t=95` (instant fixe).

![Aperçu](captures/apercu.png)
![Planche](captures/planche.png)

## Ce qui est livré

- `sprites/gardien.png` : atlas de 680 x 544 px. 8 lignes (S, SO, O, NO, N, NE, E, SE), cellules de 68 x 68.
- `sprites/gardien_n.png` : la carte de relief (normales), même découpage.
- `sprites/gardien.json` : pour chaque direction, la ligne et les colonnes de l'attente et de la marche. Ancrage du pied : (34, 66) dans la cellule. Durées : attente 1400 ms, marche 760 ms par cycle.
- `apercu.html` : les 8 directions en x4 et x1 sur fond neutre, et en x2 sur un morceau du décor de la finale, en déplacement.
- `outils/fabrique.py` : la fabrique. `outils/fabrique_finale.py` est la copie non modifiée de celle de la finale, dont je reprends les fonctions.
- `PROVENANCE.md` : les 17 générations, une par une.

**Aucun miroir.** Les 8 directions sont dessinées. L'épée reste dans la main droite et le bouclier au bras gauche : de profil vers l'ouest le bouclier couvre le corps, vers l'est on voit le bras d'épée.

## La méthode, pas à pas

1. **Planche de rotation** (1 génération) à partir de la référence validée. Elle sert de guide, pas d'asset.
2. **Une planche de marche par direction**, avec la vue de la planche de rotation en référence. 6 poses décrites une à une.
3. **Poses debout** : redessinées par l'IA à partir d'une image de marche (« change seulement les jambes »), 4 directions en une seule génération.
4. **Fabrique** (2,5 secondes pour tout) : détourage du vert, découpe des poses, réduction à 63 px de haut, palette commune de 32 couleurs, nettoyage, contour, relief, atlas et JSON.
5. **Attente** : faite par le code, comme dans la finale. Le torse puis la tête descendent d'un pixel. 4 images.

Ce que j'ai ajouté à la fabrique de la finale :
- une découpe qui tient quand les poses se touchent (coupe à la colonne la moins remplie) ;
- **une seule palette pour les 8 directions**, calculée sur les 8 poses debout ;
- la même hauteur (63 px) pour toutes les directions ;
- un ancrage sur le casque et non sur les pieds : les pieds s'écartent pendant la marche, le casque non.

## Chiffres

| | |
|---|---|
| Générations | 17 sur 20 permises (16 images, 1 échec) |
| Coût | 1,14 $ relevé, soit **0,14 $ par direction** |
| Temps machine | 25 à 80 secondes par planche IA, 2,5 secondes de fabrique |
| Temps de tri | 3 à 5 minutes par planche : regarder, choisir les poses, relancer si besoin |
| **Taux de rejet** | **5 planches de marche sur 12 (42 %)**. Sur les 16 images : 9 servent dans l'atlas, 2 ont servi de référence, 5 sont jetées |

Causes des rejets : épée qui disparaît (1), poses qui se touchent (2), poses presque identiques (2).

## Retouché à la main

Aucun pixel. Mais il y a du **tri manuel**, écrit dans `sources()` de la fabrique :
- l'ordre des poses de chaque marche ;
- NO : la 1re pose montrait le bouclier de face, je l'ai remplacée par la 4e ;
- N, NE, SE : le modèle a rendu plus de poses que demandé, j'en ai choisi 4 ;
- la hauteur de coupe entre deux rangées, donnée à la main pour 3 planches.

## Ce que j'ai appris sur le modèle

- **Il ne sait pas dessiner « tourné vers la gauche » sur demande.** 3 essais ratés. Ce qui marche : lui donner l'image retournée en miroir par le code et lui demander d'échanger l'épée et le bouclier.
- Les consignes longues échouent sans image. Les consignes courtes passent.
- Il ne respecte pas le nombre de poses : 6 demandées, 5, 8 ou 12 reçues.
- « Seules les jambes changent » donne un haut du corps stable, mais des jambes qui bougent trop peu.
- **Il change les proportions d'une planche à l'autre.** C'est le défaut principal, voir plus bas.

## Défauts, dits franchement

1. **Le personnage change de carrure quand il tourne.** À hauteur égale (63 px), le casque fait 22 px de large en SO et SE, 19 en O et E, 16 à 17 en S, N, NO, NE. Les deux vues de 3/4 face sont trapues, comme la référence validée. Les six autres sont plus élancées. En jeu, le Gardien grossira d'un coup en passant de S à SE. J'ai tenté de corriger avec la génération 17 : le modèle n'a pas suivi.
2. **Les cycles de marche ne sont pas tous au même niveau.** S, SO, O, NO, E ont 6 poses avec une vraie alternance des jambes. **N, NE et SE n'ont que 4 poses** (pas, debout, pas, debout) : c'est une marche traînante, moins fluide.
3. **NO** : les deux poses de contact sont la même image. De dos à cette taille cela se voit peu, mais le cycle est faux.
4. **N et NE se ressemblent trop.** NE montre un bout de joue et le bras d'épée, guère plus.
5. **Le bouclier change de forme** : en amande sur 6 vues, plus rond avec des rivets en SO.
6. **Le visage de face (S) est une tache brune** à 63 px. La référence de 3/4 est plus lisible.
7. **Les pieds qui ne glissent pas : non prouvé.** J'ai mesuré 44 px par cycle sur le profil et je l'ai écrit dans le JSON. L'aperçu déplace les personnages à cette vitesse. Mais je ne vois que des images fixes : il faut que tu regardes l'aperçu en mouvement.
8. **Les boucles sans à-coup : non prouvé non plus**, pour la même raison. Les hauteurs sont stables (60 à 64 px sur toutes les poses de marche), c'est tout ce que je peux affirmer.
9. Le personnage est sombre (verrou de valeur de la finale). Sur fond neutre il paraît terne, sur le décor il tient.
10. Le fond de l'aperçu est une capture de la finale : on y voit les anciens personnages.
11. `outils/.venv` (61 Mo) contient Pillow et numpy, absents de la machine. À supprimer ou à ignorer si le dossier est versionné.

## Mon avis : la méthode tient-elle pour 12 classes x 8 animations ?

**Pour le coût, oui. Pour la qualité, pas telle quelle.**

- Le compte : 12 classes x 8 animations x 8 directions = 768 planches. Avec 42 % de rejet, environ 1 300 générations, soit **90 à 120 $**. Ce n'est pas un problème.
- Le tri : 3 à 5 minutes par planche, soit **65 à 110 heures** à regarder des planches. C'est lourd pour un dev solo, mais faisable par des agents.
- Ce qui bloque : **la cohérence**. Le modèle redessine le personnage à chaque planche. Sur un seul personnage et une seule animation, j'ai déjà une carrure qui varie de 35 % et trois cycles sur huit à 4 poses. Sur 768 planches, la dérive sera partout.
- L'attaque sera pire que la marche : le geste doit rester lisible et identique dans 8 directions, et le modèle ne sait pas tourner un geste.

Ce que je ferais :
1. **Ne pas laisser l'IA choisir les proportions ni les poses.** Lui donner pour chaque image un guide qui fixe la silhouette (un mannequin 3D rendu dans la bonne direction et la bonne pose, comme l'outil de la piste D) et ne lui demander que d'habiller ce guide.
2. Garder de cette méthode ce qui marche : la référence en entrée, le miroir plus l'échange d'équipement pour les vues vers la gauche, la pose debout tirée d'une image de marche, la fabrique.
3. Réduire le besoin : 5 directions dessinées et 3 en miroir pour les classes sans équipement asymétrique. Pour le Gardien, le miroir n'est pas crédible (le bouclier changerait de bras).

**Note que je me donne : 6 sur 10.** Les 8 directions existent, sans miroir, dans le style de la finale, pour 1,14 $. Mais le personnage n'a pas la même carrure partout et trois marches sont pauvres.
