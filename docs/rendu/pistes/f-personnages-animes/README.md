# Piste F — personnages détaillés et animés

**Voir** : `python3 -m http.server 8806`, puis http://localhost:8806/ (touche **B** : banc d'animation). Captures dans `captures/`.

## La méthode, pas à pas

1. Une image de référence par personnage (IA), en pixel art, sur fond vert uni.
2. À partir de cette image : soit une vidéo courte (méthode 1), soit une planche de poses (méthode 2).
3. `outils/fabrique.py` nettoie tout : détourage, réduction sur une grille régulière (82 à 106 px de haut), **palette verrouillée** (24 à 30 couleurs), pixels isolés, contour, relief. Il baisse aussi la clarté : aucun personnage n'est plus clair que le décor.
4. Dans la page, un seul matériau éclaire les sprites avec les lumières de la scène et garde des pixels de taille égale.

## Les trois méthodes, verdict

| Méthode | Résultat | Cohérence mesurée |
|---|---|---|
| 1. Vidéo IA puis découpe | Le plus fluide. Bien pour la marche de l'Oublié (le code trouve la boucle). Raté sur l'attaque du gardien : **le bouclier devient rouge en plein geste**, pixels flous. | 84 à 87 % de couleurs communes, pire image 77 % |
| 2. Planche pose par pose | **La meilleure.** Net, stable, pas cher. Il faut décrire chaque pose : le premier essai de marche donnait 4 poses identiques, le second est bon. Poses parfois retournées, taille qui varie (±9 %). | 88 à 92 % |
| 3. Os par le code | Respiration seulement. Gratuit, stable, incapable d'une attaque. Le sprite vient de l'IA, pas du code. | 93 à 96 % |

## Code ou IA

- **IA** : les 6 personnages, leurs poses, le fond (maisons, mur, brume), 8 objets.
- **Code** : nettoyage des sprites, relief, éclairage, pavés, terrasse, marches, grille, ombres, halos, post-traitement, interface.

## Coût et temps

- **10 générations fal** sur 12 (8 images, 2 vidéos), environ **0,96 $** : images 0,05 à 0,07 $, vidéo de 4 s environ 0,22 $. Détail dans `PROVENANCE.md`.
- Temps : image ou planche 20 à 30 s ; vidéo environ 1 min ; nettoyage 0,03 à 0,3 s par animation. Le vrai coût est le tri des images (5 à 10 min par animation).
- Performance : **environ 2,7 ms par image** en 1600×900 (Apple M4 Pro, `?rep=40`), 173 appels de dessin, 2,1 Mo d'assets.

## Monde ouvert : ce qui passe, ce qui ne passe pas

- **Passe** : la chaîne des personnages (un script, une palette par personnage, planches de 100 Ko). Compter 1 à 2 $ et une demi-heure par personnage. Les objets détourés se posent partout.
- **Ne passe pas** : le fond, une seule image peinte, caméra fixe. Il faut le décor d'une autre piste.
- **À prouver** : les 4 directions (ici une seule, plus le miroir), et la tenue du style sur 50 personnages.

## Défauts restants

- Les 4 personnages générés ensemble ont de plus grosses têtes que le gardien : le style dérive.
- Les objets ont des pixels plus gros que ceux des personnages.
- Animations courtes (4 à 11 images), une seule direction, pas de vue de dos.
- Quatre personnages ne font que respirer ; le second Oublié est une copie reteintée.

## Note

**7,5 / 10** de proximité avec la cible. Personnages : 8,5. Décor : beau, mais c'est une image.
