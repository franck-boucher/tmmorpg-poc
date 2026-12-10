# POC balade : un personnage, un quartier, une caméra libre

But : valider ensemble la méthode de rendu **en mouvement**. Un seul personnage, aucun combat, aucune grille.
On marche, on tourne la caméra, on zoome, on joue avec les réglages, on regarde les images par seconde.

![Cible, POC avant corrections, POC après corrections](captures/comparaison.png)

À gauche la cible. Au milieu le POC avant le tour 2 de corrections. À droite la vue d'ouverture d'aujourd'hui.
**Les sections « Ce qui est fait » et « Chiffres » plus bas datent d'avant les corrections. Ce qui a changé est dans « Corrections tour 2 » puis « Corrections tour 1 », juste ici.**

**Pour tester : lis d'abord [A-TESTER.md](A-TESTER.md).**

## Vérification finale (10 décembre)

- `node tests/final/verif.mjs` (serveur lancé) : 23 contrôles bons, console sans erreur, aucune requête hors de la machine.
- Banc : 60 images par seconde tenues à 100 %, pire image 16,8 ms. Coût réel : haut 4,4 ms, moyen 3,3 ms, bas 3,8 ms (± 1 ms).
- Captures : `captures/final-1.png` (place), `final-2.png` (devant une porte), `final-3.png` (haut de l'escalier), `final-4.png` (vue large).
- **Corrigé** : l'étiquette « Heure » du panneau était trop longue et coupait la liste. La capture `final-porte.png` montrait une maison effacée : le personnage y était posé par l'URL plus près du mur que la marche ne le permet (z = -2,72 au lieu de -2,6). Capture refaite, `outils/vues.sh` corrigé. En marchant, la maison ne s'efface pas.
- Générations IA : 0.

## Corrections tour 2 (10 décembre, après le deuxième test)

Le testeur a dit : bon à montrer, pas encore propre. Trois choses gâchaient la balade : des collisions manquantes sur l'esplanade,
les maisons trouées qui laissaient des cadres de fenêtres flottants, et un doré qui était un voile sépia.
Les 12 défauts sont repris un par un ci-dessous. Mesures : Chrome sans écran, vraie carte graphique (Apple M4 Pro), 1600 x 900.
Scripts et journaux dans `tests/corrections2/`. **Je n'ai toujours pas vu l'image bouger à l'œil** : tout vient de captures et de mesures image par image.

![Avant (à gauche) et après (à droite) : maisons trouées, pressoir traversé](captures/t2-avant-apres.png)

Les images de droite ont été prises avant le changement de look (points 3 et 4) : les couleurs d'aujourd'hui sont celles de `captures/t2-ouverture.png` et `captures/final-*.png`.

### 1. Collisions de l'esplanade (corrigé)

- Le pressoir arrête le personnage. La cause : une condition qui ignorait tout obstacle rond « trop haut ». Elle est retirée. Le rayon colle au socle octogonal (4,45 m).
  Vérifié : W tenu 3 s vers le pressoir, on glisse autour et on reste à 4,75 m du centre (`captures/t2-pressoir-collision.png`).
- On ne passe plus derrière les balustrades. La zone marchable s'arrête 28 cm avant elles, avec trois ouvertures (grand escalier, terrasse de l'Est, escalier de la cour), et chaque balustrade a un volume.
  Vérifié : course vers le nord, arrêt à z = -31,34 ; les trois ouvertures se franchissent toujours.
- Les obstacles ont maintenant une hauteur de pied : une balustrade de terrasse ne bloque pas celui qui marche en dessous.

### 2. Maisons trouées (corrigé, par un choix net : tout ou rien)

- Le cône de tramage ne troue plus que les **petits objets** (tonneaux, réverbères, vigne, arbres, balustrades). Maisons, pressoir et murs de pierre ne sont jamais troués.
- Toute maison traversée par la ligne caméra-personnage **s'efface en entier**, en 0,35 s (cinq maisons au plus). Il n'y a plus d'état « à moitié troué ».
- Chaque maison porte un numéro dans ses sommets : on efface cette maison-là et rien d'autre. Avant, on effaçait une boîte, qui mordait de 85 cm sur les voisines.
- Vérifié sur les trois vues du testeur (`captures/t2-avant-apres.png`, `captures/t2-maison-effacee.png`).
- Le prix : dans une rue étroite, une maison de côté qui ne cache pas le personnage reste entière et peut remplir un tiers de l'écran (deuxième ligne de la planche).

### 3. Le doré (refait)

![Doré à 0, au défaut (0,28), à 1](captures/t2-dore-0-defaut-1.png)

- Avant : un voile chaud posé surtout sur les clairs, plus un soleil et des hautes lumières orangés. Toute l'image virait au sépia, ciel compris.
- Maintenant : **ombres chaudes, lumières neutres, ciel gris-bleu**, comme sur la cible. Le filtre doré teinte les tons moyens et sombres (pierre, terre, bois) et épargne ce qui est déjà bleu (ciel, ardoises, vitres) et les très clairs.
- Le curseur se sent : de 0 à 1 l'image change de 15 sur 255 en moyenne (avant : 2,7 à 4,9).
- Défauts changés : teinte des ombres `#8a6a48` (force 0,16), force des lumières 0,05, température -0,05, soleil `#fff2e0`, saturation du ciel 0,7, luminosité du ciel 1,0, doré 0,28, oranges ternis 0,36.

| Vue | clairs rouge/bleu | sombres rouge/bleu |
|---|---|---|
| cible | 0,92 | 1,68 |
| avant, place | 1,22 | 1,08 |
| après, ouverture | 1,07 | 1,63 |
| après, place | 1,28 | 1,37 |
| après, face au nord | 0,95 | 1,38 |

Sur la place les clairs restent chauds : ce sont les pavés au soleil, pas le ciel. L'image entière reste plus chaude que la cible (rouge/bleu 1,07 à 1,35 contre 1,02), en partie parce que nos vues montrent moins de ciel.

### 4. Contraste et blancs (corrigé)

- Contraste 1,05 vers 1,3, avec un **pivot réglable** (nouveau curseur, 0,40) : les clairs montent plus que les sombres ne descendent. Exposition 1,6 vers 1,7, gamma 1,06 vers 1,0.

| Vue | luminance | écart-type | noirs (p2) | blancs (p98) |
|---|---|---|---|---|
| cible | 124 | 66 | 14 | 232 |
| avant, place | 113 | 57 | 11 à 17 | 212 |
| après, ouverture | 114 | 61 | 17 | 224 |
| après, place | 103 | 59 | 13 | 211 |
| après, face au nord | 147 | 65 | 14 | 222 |
| après, face au soleil | 126 | 83 | 6 | 236 |

- Face au soleil l'image reste trop contrastée et laiteuse (écart 83). J'ai baissé la lueur et les rayons (0,24 et 0,22 vers 0,18), ça ne suffit pas.
- De près dans l'ombre (devant une porte) l'image est sombre et brune : luminance 64.

### 5. Le personnage (NON corrigé)

- Le Gardien est toujours trapu et son bouclier change toujours de forme selon la direction. Rien n'a bougé.
- Le refaire demande un nouveau mannequin 3D plus élancé, avec le bouclier modélisé dedans, puis une planche par direction : 9 à 12 générations. J'en avais 4. Je n'ai pas voulu livrer un personnage à moitié refait.
- C'est le premier chantier du prochain tour. La filière est prête (`../personnage-8dir/m2-mannequin-3d/`).

### 6. Caméra dans la pierre (corrigé)

- La caméra n'entre plus jamais dans une terrasse. Dans l'ordre : elle monte (15°, puis jusqu'à 35°) ; si ça ne suffit pas elle **glisse vers le côté libre le plus proche** et revient dès que la vue voulue est libre ; sinon elle se rapproche (2 m au plus près).
- Les touches restent relatives à la vue voulue, pas à la vue glissée : pas de virage surprise en tenant W.
- Balayage de 58 positions x 8 directions : **0 vue sous le terrain**, 83 % des vues à pleine distance, 18 vues à moins de 4,4 m (bord nord de l'esplanade, pied des murs).
- Les deux vues du testeur : `captures/t2-pied-esplanade.png` (la caméra a glissé le long du mur), `captures/t2-bout-rue-est.png` (plus de vue de toit : le bord du quartier ne fait plus monter la caméra).

### 7. Sauts de taille du sprite (corrigé)

- La distance de la caméra et le zoom ne changent plus de plus de 1,7 fois leur valeur par seconde. La caméra regarde aussi en éventail (±29°) pour se rapprocher avant de toucher une terrasse.
- La vraie cause des gros sauts était ailleurs : l'aimant qui cale la taille sur un nombre entier de pixels amplifiait jusqu'à 4 fois les variations. La taille affichée est maintenant bornée à 2,3 % par image.
- Mesuré avec le script du testeur : **0 saut de plus de 3 %** sur les 11 gestes (maximum 2,4 %). Avant : 15 à 20 sauts sur les tours et le zoom, jusqu'à 17 %.
- Il reste des à-coups de position à l'écran quand on tourne près de l'esplanade : 14 pixels par image au carré au pire (13 avant). La distance change vite, sans saut de taille.

### 8. Scintillement en « bas » (corrigé)

- Mesure : c'est le flou de profondeur qui cache le scintillement des lointains, pas l'anticrénelage. « Bas » garde donc le flou (16 échantillons) et MSAA x2.
- Face au soleil : 2,8 % vers 1,0 % de pixels qui clignotent. Vigne : 1,3 % vers 0,6 %. « Haut » : inchangé (0,35 à 0,77 %).
- Les fils de vigne ne sont pas épaissis avec la distance : pas fait.

### 9. Préréglages (vérifié, « moyen » revu)

- Le banc relancé 3 fois par préréglage : « moyen » ne coûtait pas plus que « haut », l'écart du testeur était du bruit (± 1 ms d'une mesure à l'autre). Mais il ne coûtait pas moins non plus.
- « Moyen » passe à l'échelle 0,85 (1360 x 765) et 16 échantillons de flou. Coût réel, médianes : haut 4,6 ms, moyen 4,3 ms, bas 3,5 ms. 60 images par seconde tenues à 100 % partout.
- Sur cette machine l'essentiel du coût est fixe. **Aucune machine modeste testée** : à faire par toi avec `?bench=1` sur un portable.

### 10. Bloom et fenêtres (à moitié)

- Seuil du bloom 1,25 vers 0,95, course de la force portée à 3. De jour l'effet reste discret : 4 % des pixels changent d'un bout à l'autre. Plus fort, l'image devient laiteuse.
- Les libellés disent maintenant « surtout la nuit » pour les fenêtres et les lanternes.
- Halos nacrés de l'esplanade : taille divisée par deux. La nuit ce ne sont plus deux grosses taches (`captures/final-nuit.png`).

### 11. Revenir au départ (corrigé)

- Bouton **« Revenir au départ (R) »** en haut du panneau, et touche **R** : position, regard, lacet, tangage et zoom d'ouverture.
- « Réinitialiser » s'appelle maintenant « Réinitialiser les réglages ».

### 12. Petites collisions

- (a) corrigé : le déplacement est découpé en sous-pas de 15 cm. Simulation à 10 images par seconde en courant : plus aucune traversée.
- (b) corrigé : la plate-bande ouest de la place est un obstacle. On ne marche plus dans les buissons.
- (c) gardé : on monte le muret de 40 cm entre la place et la vigne n'importe où, en glissant.

### Sans régression

- 15 contrôles vérifiés (`tests/corrections2/log-final.txt`) : W, A, S, D, flèches, W+S, course, souris, molette, R, bouton de retour, clavier rendu au jeu, réinitialisation, réglage et position gardés au rechargement.
- Panneau : 79 contrôles, tous reviennent à l'image de départ. Console propre partout.
- Les réglages sauvegardés d'avant ce tour sont ignorés (nouvelle clé), sinon les nouveaux défauts ne se verraient pas.

### Ce qui reste, dit franchement

- **Je n'ai pas vu l'image bouger.** Le glissement de la caméra au pied des murs et les maisons qui s'effacent en entier sont des choix de mise en scène. À juger à l'œil.
- **Le personnage** : rien de fait (point 5). C'est le plus gros défaut visible.
- **Une maison effacée laisse son ombre au sol, son soubassement, et la fumée de sa cheminée.**
- **Une maison s'efface d'un bloc** quand le centre du personnage passe derrière son coin : avant ça, il peut être à moitié caché (on voit sa silhouette).
- **Rue étroite, caméra de côté** : la maison voisine reste entière et prend de la place à l'écran.
- **Le pressoir vu de très près** : ses pièces à moins de 2,6 m de la caméra s'effacent en tramage, par morceaux (`captures/final-haut-escalier.png`, à droite).
- **Bord nord de l'esplanade, caméra côté ville haute** : elle glisse et se rapproche à 4 m, en plongée.
- **Le look** : plus proche de la cible, pas identique. Plus chaud qu'elle, laiteux face au soleil, sombre de près dans l'ombre. Le ciel a moins de nuages sombres que la cible.
- **Jour gris et nuit** : vérifiés d'un coup d'œil seulement (`captures/final-jour-gris.png`, `captures/final-nuit.png`).
- **Bloom de jour** : toujours discret.
- **Trois recoins** (entre un tonneau et un mur) où un balayage aléatoire reste coincé. Non reproduits au clavier, ni par le testeur ni par moi.
- **Machine modeste, vrai clavier azerty, écran Retina, autre navigateur** : non testés.
- **Générations IA de ce tour : 0 sur 4.**

Captures de ce tour : `captures/t2-*.png`, `captures/final-*.png` et `captures/comparaison.png` (refaites). Captures de travail : `tests/corrections2/cap/`.

## Corrections tour 1 (10 décembre, après le premier test)

*(Section d'époque. Le trou dans les maisons, la caméra dans la pierre, les sauts de distance et le look décrits ici ont été repris au tour 2, voir plus haut.)*

Le testeur a dit : la méthode de rendu tient en mouvement, mais la caméra plombe le POC. Voici ce qui a été fait, point par point, et ce qui reste.
Mesures : Chrome sans écran, vraie carte graphique (Apple M4 Pro), 1600 x 900. Scripts dans `tests/corrections1/`. Je n'ai toujours pas vu l'image bouger à l'œil.

![Les cas de caméra qui posaient problème](captures/t1-planche-camera.png)

### 1. La caméra ne se colle plus au personnage (corrigé)

Avant : dans les rues, elle se rapprochait à 1,6 m ou passait en vue de dessus. Maintenant elle garde la distance demandée, et c'est le décor qui s'efface :

- **Un trou autour du personnage.** Tout ce qui est entre la caméra et lui s'efface dans une ellipse (par tramage, sans transparence). Le trou est serré pour ce qui est juste devant lui, large pour une maison entière. `captures/t1-rue-est-trou.png`
- **La maison où se trouve la caméra s'efface en entier**, en 0,2 s. Pareil pour une maison collée devant l'objectif. Il en reste 30 cm de soubassement. `captures/t1-camera-dans-maison.png`
- **Ce qui touche la caméra s'efface** (moins de 2,6 m).
- La caméra n'est plus retenue que par le terrain (sol, terrasses) et le bord du quartier. Là elle monte de 15° au plus, puis se rapproche, jamais à moins de 4,5 m.

| Tour complet de caméra, zoom 18,5 m | Avant | Après |
|---|---|---|
| Place | 9,4 à 18,5 m, 47 images à saut de taille | 18,4 à 18,5 m, 0 saut |
| Rue de l'Est | 4,0 à 18,1 m | 15,7 à 18,5 m, 0 saut |
| Ruelle | 1,6 à 18,5 m | 12,5 à 18,5 m, 18 images à saut (bord ouest du quartier) |
| Cour | 3,7 à 18,4 m | 12,8 à 18,5 m, 7 images à saut |
| Esplanade | 2,2 à 18,5 m | 18,5 m, 0 saut |
| Vigne | 12,6 à 18,5 m | 14,0 à 18,5 m, 0 saut |

(« saut » = la taille du personnage change de plus de 2 % en une image, sur 362 images.)

### 2. Le personnage ne se couche plus et n'entre plus dans les murs (corrigé)

Le panneau du personnage ne penche plus que de 22° au plus vers la caméra (réglable). En vue plongeante il reste debout, un peu raccourci.
Sa profondeur est celle d'un panneau bien vertical posé sur ses pieds : il ne peut plus être mangé par le mur derrière lui.
La plongée maxi passe de 72° à 55°. `captures/t1-plongee-porte.png` (c'était `tests/tour1/cap/13-plongee-contre-mur.png`).

### 3. Le flou de profondeur marche dès le chargement (corrigé)

Il était calculé avec une hauteur d'image de 1 pixel. Il est maintenant recalculé à chaque changement de taille (fenêtre, échelle de résolution).
Vérifié : 8,00 px à 900 px de haut au chargement, 6,22 px après un passage à 1100 x 700. L'échelle de résolution revient bien à l'image de départ.

### 4. Le look par défaut (corrigé, pas encore au niveau de la cible)

Nouveaux défauts, ceux proposés par le testeur : contraste 1,05, exposition 1,6, gamma 1,06, lumières teintées jaune paille (#ffe6b0) à 0,18, doré 0,34, oranges ternis 0,30, ciel plus clair, bloom plus tôt.
La vue d'ouverture est dans la vigne : on voit le ciel, la place, l'escalier, le pressoir.

| | Luminance | Écart-type | Noirs | Blancs | Rouge/bleu des clairs |
|---|---|---|---|---|---|
| Cible | 124 | 66 | 14 | 232 | 0,92 |
| Avant (vue d'ouverture) | 91 | 46 | 22 | 182 | 1,39 |
| Après (vue d'ouverture) | 114 | 60 | 18 | 223 | 1,11 |
| Après (place, face au nord) | 105 | 56 | 14 | 206 | 1,31 |

Les réglages enregistrés dans ton navigateur avant ces corrections sont ignorés (les défauts ont changé).

### 5. Le personnage (à moitié corrigé)

- Plus clair (luminosité 0,62 → 0,88), il prend plus la couleur du soleil (0,6 → 0,8), liseré chaud du côté du soleil au lieu du liseré froid.
- Lumière minimale 0,34 la nuit : il se lit. Taille 0,92 (1,56 m).
- Dans la vigne, les rangs qui le cachent s'effacent autour de lui. Juste devant lui (moins de 30 cm) ils restent, et on voit sa silhouette à 35 % à travers.
- Son ombre est toujours là, calculée autrement (voir 12).
- **Pas fait : le bouclier.** Il change toujours de forme selon la direction, et le personnage reste trapu. Il faut redessiner les 16 lignes de l'atlas (96 images). Avec 4 générations je n'aurais pas tenu la cohérence. À refaire dans la filière du personnage, pas ici.

### 6. Les bords du quartier (en partie corrigé)

- Zoom maxi 48 → 32 m. On ne voit plus les silhouettes blanches de la vallée. `captures/t1-zoom-max.png`
- La caméra reste dans une boîte autour du quartier (6 m de marge). Au bord elle se rapproche en douceur.
- Au bas de la vigne et au bout des rues, le parapet s'efface devant le personnage. `captures/t1-bout-vigne.png`, `captures/t1-bout-ouest.png`
- **Reste :** à ces endroits, le bas de l'écran montre encore le mur de soutènement vu de dehors.

### 7. Les objets entre la caméra et le personnage (corrigé)

C'est le trou du point 1, le fondu de près, et la silhouette à 35 % quand un objet tout proche le cache. Le réverbère ne barre plus l'écran, le toit de la tourelle non plus.

### 8. Les pièges de focus du panneau (corrigé)

- Après un choix dans une liste ou une case, le clavier revient au jeu.
- Une lettre tapée dans une liste ou dans un champ de nombre part au jeu (W fait marcher, 1,52 m en 0,8 s) et ne change pas la valeur.
- Un clic dans un champ de nombre sélectionne tout : on tape la nouvelle valeur, puis Entrée.
- Un clic sur l'image rend le clavier au jeu.

### 9. Petits défauts de mouvement

- (a) Contre un mur, le personnage repasse en attente au bout de 0,15 s. Corrigé.
- (b) La molette a son propre lissage, le même en avant et en arrière (8 par seconde). Un cran reste doux. Si on roule d'un coup jusqu'à la borne, la taille change encore de 17 % en une image au départ : c'est la vitesse demandée.
- (c) Tangage de 1° à 55° et retour, piloté image par image : 1 à-coup sur 182 images (2 px). Les 30 à 40 à-coups du test venaient des pas de la souris simulée.

### 10. Le panneau (corrigé)

- Changer l'heure affiche un message : les réglages de Teinte, Image, Bloom, Brume et Soleil sont remplacés. Le libellé le dit aussi.
- « MSAA x8 » n'est plus proposé si la carte ne le fait pas (ici le maximum est 4).
- « Lueur » s'appelle « lueur (visible face au soleil) ».
- Les dossiers ouverts, la position du personnage et la caméra sont gardés au rechargement.
- Nouveaux réglages : ombre du personnage, liseré chaud, penche vers la caméra, silhouette si caché, efface ce qui cache le personnage, taille du trou, efface ce qui touche la caméra. 77 contrôles. Tous reviennent à l'image de départ.

### 11. Scintillement et arbres (à moitié)

- Les feuillages ne deviennent plus blancs au soleil ou à contre-jour : leurs clairs sont écrasés et réchauffés. Les arbres sont du coup un peu plus plats.
- Scintillement (même mesure que le testeur) : place 0,27 % (0,34 avant), vigne 0,56 % (1,06 avant), face au soleil 0,70 %, à travers un trou 0,46 %.
- **Pas fait :** épaissir les fils de vigne et les montants des fenêtres lointaines. La baisse mesurée vient surtout des feuillages moins clairs.

### 12. Performance (une vraie correction, une réserve)

- La carte d'ombre du décor n'est plus recalculée quand le personnage bouge. Elle l'est au chargement et quand un réglage change.
- L'ombre du personnage est calculée directement dans les matières du décor (son dessin projeté depuis le soleil). Elle suit l'animation.
- Triangles par image : 1 074 000 → 537 000. Appels de dessin : 116 → 69.
- Coût réel d'une image : haut 4,4 à 5,5 ms (6,0 avant), moyen 3,9 ms (4,3 avant), échelle 2 : 11,7 ms (12,5 avant). 60 images par seconde tenues à 100 %.
- **Réserve : le préréglage « bas » n'a pas gagné** (2,7 à 3,9 ms selon les essais, 2,2 avant). Le trou et l'ombre du personnage ajoutent un petit calcul à chaque pixel du décor.
- Toujours aucune machine modeste testée. Pas de découpage par zone.

### Ce qui reste, dit franchement

- **Je n'ai pas vu l'image bouger.** Le trou et les maisons qui s'effacent sont à juger à l'œil : c'est un choix de mise en scène, pas seulement une correction.
- **Le trou est tramé.** De près on voit les points. Avec le flou de profondeur son bord bave un peu.
- **Dans une rue étroite avec la caméra loin, l'écran montre surtout le dos d'une maison** avec le personnage dans le trou (`captures/t1-rue-est-trou.png`, `captures/t1-ruelle.png`). Lisible, pas beau. Il faut tourner la caméra dans l'axe de la rue.
- **Contre le mur de l'esplanade, caméra côté mur** : elle est dans la terrasse, à 4,5 m, et on voit le personnage par un trou dans la pierre (`captures/t1-contre-mur-esplanade.png`). Pareil au nord de l'esplanade.
- **Près des terrasses et aux bords du quartier la distance change encore** (ruelle et cour : 7 à 18 images à saut sur un tour rapide).
- **Une maison effacée laisse ses ombres au sol** et son soubassement.
- **Le personnage n'est pas dans l'ombre des maisons** : il reste éclairé par le soleil même à l'ombre (c'était déjà le cas). Ça aide à le lire, mais c'est faux.
- **Bouclier et carrure** : pas touchés (point 5). Devant une porte il remplit encore presque toute la largeur (`captures/t1-porte-echelle.png`).
- **Le look** : encore un peu sombre et plus orange que la cible, surtout face au nord. Face au soleil l'image est très claire, laiteuse plutôt que dorée (`captures/final-contre-jour.png`).
- **Nuit et jour gris** : vérifiés d'un coup d'œil seulement après le changement des défauts.
- **Fils de vigne, fenêtres lointaines** : scintillent toujours un peu.
- **Performance sur machine modeste** : inconnue. Le préréglage « bas » n'est pas plus léger qu'avant.
- **Non testé** : vrai clavier azerty, écran Retina réel, autre navigateur que Chrome.
- **Générations IA de ce tour : 0 sur 4.**

Captures de ce tour : `captures/t1-*.png`, `captures/final-*.png` (refaites), `captures/comparaison.png`, `captures/banc-*.png`. Captures de travail : `tests/corrections1/cap/`.

## Lancer

```
./lancer.sh
```

Puis ouvrir http://localhost:8820/ dans Chrome. Rien à compiler, rien à télécharger : Three.js et le panneau sont dans `vendor/`.
Mesure automatique : http://localhost:8820/?bench=1 (19 secondes de parcours, puis un bilan à l'écran).

## Contrôles

| Geste | Effet |
|---|---|
| Z Q S D (azerty), W A S D (qwerty) ou les flèches | marcher, par rapport à la caméra |
| Maj | courir |
| R | revenir au point de départ (position et caméra d'ouverture) |
| T | le personnage tourne sur place (pour voir ses 8 directions) |
| M | changer de méthode de sprite (m2 ↔ m1) |
| Cliquer-glisser, bouton gauche ou droit | tourner la caméra autour du personnage |
| Molette | zoom avant et arrière, doux, borné de 3,5 à 32 m |
| H | masquer ou montrer l'aide |
| P | masquer ou montrer le panneau |

Les touches sont lues par leur position sur le clavier, pas par leur lettre. Les deux claviers marchent sans réglage.
La caméra va d'une vue rasante (1°, on voit la ville haute et le ciel) à une vue plongeante (55°).
Au premier lancement on démarre dans la vigne, face à la place, à l'escalier et au pressoir. Ensuite le POC se souvient d'où tu étais.

## Le panneau de réglages

En haut à droite. Tout est replié au départ. Chaque changement est gardé dans le navigateur.

- **Réinitialiser les réglages** : revient aux valeurs par défaut (sans bouger le personnage).
- **Revenir au départ (R)** : remet le personnage et la caméra à la vue d'ouverture.
- **Copier les réglages** : met tous les réglages en JSON dans le presse-papiers. Colle-les-moi, j'en ferai les nouveaux défauts.
- **Heure** : fin de journée (défaut), jour gris, nuit aux lanternes.
- **Teinte** : doré (filtre de film : dore les tons moyens et sombres, épargne le ciel), température, teinte et force des ombres, teinte et force des hautes lumières, oranges ternis.
- **Image** : contraste, pivot du contraste, saturation, exposition, gamma, vignettage, grain.
- **Bloom** : force, seuil.
- **Flou de profondeur** : actif, force, zone nette.
- **Brume** : densité (vallée et lointain), début, deux couleurs, rayons de soleil, lueur vers le soleil.
- **Soleil et ambiance** : angle, hauteur, intensité, couleur, lumière d'ambiance (ciel et sol), ciel, lanternes, fenêtres.
- **Ombres** : actives, qualité, douceur.
- **Personnage** : méthode de sprite (m2 ou m1) et bouton pour basculer, tourner sur place et vitesse du tour, marcher sur place, vitesse d'animation (1 = pieds calés sur le sol), foulée en course, taille, calage au pixel (5 modes), éclairage par la scène, luminosité, part de couleur du soleil, lumière minimale, contour renforcé, vitesses de marche et de course.
- **Caméra** : champ, cadrage, lissage du suivi, évitement du sol et des terrasses, effacement de ce qui cache le personnage, taille du trou.
- **Qualité** : préréglage bas / moyen / haut, échelle de résolution, anticrénelage, occlusion, lumières des lanternes, finesse du flou.
- **Affichage** : compteur, aide.

## Paramètres d'URL

- Position et caméra : `x`, `z`, `regard`, `lacet`, `tangage`, `zoom` (mètres et degrés).
- `ui=0` : ni panneau, ni compteur, ni aide. Ignore aussi la sauvegarde du navigateur.
- `preset=bas|moyen|haut`, `heure=jour|gris|nuit`, `defaut=1` (ignore la sauvegarde), `bench=1`.
- `t=12` : fige le temps des effets (captures reproductibles). `anim=marche` : force une animation. `phase=0.25` : position dans le cycle.
- `perso.methode=m1` : l'autre jeu de sprites. `perso.tourner=1` : tourne sur place dès l'ouverture.
- N'importe quel réglage : `section.cle=valeur`. Exemples : `teinte.dore=0.5`, `perso.calage=entier`, `soleil.couleur=xffe0b0` (x à la place de #).

## Ce qui est fait

**Le lieu.** Un quartier de 56 x 56 m marchables, tout sorti du kit de la finale : la place, la rue de l'Ouest (belvédère au bout), la rue de l'Est, une rue montante en escalier, une ruelle en pas d'âne, une cour avec son puits, un bout de vigne avec ses murets, le grand escalier, et l'esplanade haute où le pressoir domine (12 m de haut, 4 m au-dessus de la place). 18 maisons détaillées. Autour : la ville haute en gradins avec 6 hôtels de pierre, 22 tours à dôme ou à flèche, et des maisons simplifiées dans la brume. Le ciel peint fait tout le tour de l'horizon (image répétée en miroir).

**Marcher.** Le sol est fait de 17 zones plates ou en pente. Le personnage glisse le long des murs et des objets, monte les escaliers, descend le petit muret de la vigne, ne sort jamais du quartier. Un test fait le grand tour (202 m, 26 étapes) : tout passe.

**L'échelle.** Le personnage fait 1,70 m. L'ouverture d'une porte fait 1,92 m (2,08 m avec le seuil). Vérifié avec le nouveau sprite sur `captures/dir-m2-porte.png` : la tête arrive nettement sous le linteau. Si c'est encore trop grand, le curseur « taille » est là pour trancher ensemble.

**La caméra.** Elle suit avec un léger lissage (0,1 s). Si une maison passe entre elle et le personnage, elle **monte d'abord** pour passer au-dessus du toit, et ne se rapproche que si monter ne suffit pas. Elle ne rentre ni dans les maisons, ni dans le sol, ni dans le pressoir, ni dans le feuillage des arbres. Objectif à décentrement : le personnage est plus bas que le centre, le ciel entre dans l'image, les verticales restent droites.

**Le personnage en mouvement.** C'était le problème connu : la finale calait le sprite au pixel entier, pour une caméra fixe. Cinq modes au choix dans le panneau, comparés dans `captures/calage-comparaison.png` :

| Mode | Principe | Mesuré |
|---|---|---|
| aucun (témoin) | plus proche voisin, taille libre | pixels du dessin inégaux, ça fourmille |
| net lissé | taille libre ; chaque pixel reste un carré franc, seule la frontière est lissée sur 1 pixel d'écran | aucun saut, aucun à-coup ; un peu doux quand la taille tombe entre deux entiers |
| **adaptatif (défaut)** | net lissé + la taille s'aimante sur l'entier le plus proche (à 7 % près) + le pied se cale sur un pixel entier quand le personnage ne bouge plus à l'écran | aussi net que la finale à l'arrêt ; en marche : 2 à-coups de plus de 0,25 px en 3 s, aucun saut de taille |
| paliers entiers | la taille saute de 1 à 2, 3, 4 pixels d'écran | un saut de 100 % en zoomant de 1,5 à 2,5 |
| pixel entier (finale) | paliers + pied calé à chaque image | 18 à-coups en 3 s de marche (jusqu'à 0,95 px), 30 dans l'escalier |

Mon choix : **adaptatif**. La méthode de la finale tremble dès que ça bouge, les chiffres le montrent.

**Le décor en mouvement.** Mipmaps et filtrage anisotrope sur toutes les matières. Ombres stables : la carte d'ombre est fixe et n'est recalculée que si le personnage ou le soleil bouge. Feuillages adoucis par l'anticrénelage. J'ai mesuré le scintillement en tournant la caméra par pas de moins d'un pixel : j'ai trouvé puis corrigé des surfaces superposées qui clignotaient (mur de l'esplanade, marche de la vigne). Pixels qui clignotent fort sur la place : 0,148 % avant, **0,016 % après**.

**Le look.** Par défaut : un filtre doré léger, plus fort vers les clairs (les ombres restent bleu-gris), un soleil un peu plus chaud, un contraste monté de 0,55 à 0,78, un ciel moins bleu. La brume s'allume vers le soleil et des rayons partent de sa position. La brume lointaine prend la couleur du ciel qui est derrière : les tours s'y fondent. Regarde vers l'ouest (`captures/final-contre-jour.png`) : c'est là que le doré « de film » se voit le mieux.

**Les mesures.** Compteur en haut à gauche : images par seconde, temps moyen et pire sur 2 s, travail du processeur, appels de dessin, triangles, résolution réelle, direction et taille du sprite. `?bench=1` fait un tour complet, un zoom, puis une course jusqu'en haut du grand escalier, et affiche un bilan.

## Chiffres

Mac M4 Pro, Chrome sans écran, 1600 x 900. « Coût réel » = temps d'une image avec les ombres recalculées, sans attendre l'écran.

| Préréglage | Coût réel d'une image | Détail |
|---|---|---|
| haut | 6,3 ms | MSAA 4, ombres 4096, flou, occlusion |
| moyen | 4,9 ms | MSAA 2, ombres 2048, flou |
| bas | 2,5 ms | 1200 x 675, pas de MSAA, ombres 1024, pas de flou, pas de lumières de lanternes |

- Parcours complet : 60 images par seconde tenues à 100 %, pire image 16,8 ms (l'écran limite à 60).
- 537 000 triangles construits, 67 à 116 appels de dessin. 1 074 000 triangles dessinés quand les ombres sont recalculées.
- Chargement : environ 0,3 s de construction.
- **Générations IA : 0** sur 8 permises. Tout vient des images déjà payées de la finale.

## Le personnage en 8 directions (ajout du 10 décembre)

![Marche dans les 8 directions](captures/dir-m2-planche-marche.png)

Le Gardien a maintenant ses 8 directions, sans aucun miroir, en attente et en marche. Deux méthodes l'ont fabriqué ; le choix est expliqué dans `../personnage-8dir/CHOIX.md`.

- **m2 (défaut)** : mannequin 3D redessiné par l'IA. 8 images de marche par direction, relief tiré du modèle 3D.
- **m1** : planches IA directes. Plus belle sur certaines vues, mais la carrure change d'une direction à l'autre. Touche M pour comparer sur place.

Ce que fait le code (`js/personnage.js`) :

- **Direction** : angle entre le regard du personnage et la caméra, coupé en 8 secteurs de 45°. Il faut dépasser la frontière de 5° pour changer : pas de clignotement.
- **Demi-tour** : le regard rejoint la nouvelle direction en un dixième de seconde, en passant par les directions intermédiaires.
- **Attente** à l'arrêt, **marche** dès qu'on bouge.
- **Pieds calés** : l'animation avance avec la distance réellement parcourue, pas avec le temps. Un cycle de marche = 1,25 m (m2) ou 1,19 m (m1). Contre un mur, le personnage ralentit et sa marche aussi.
- **Course (Maj)** : il n'existe pas d'animation de course. La marche est jouée avec une foulée 1,6 fois plus longue. Les pieds glissent donc un peu en course.
- **Ombres** : ombre de contact sous les pieds, ombre douce autour, et ombre portée découpée dans la carte d'ombre du soleil.
- **Lumière** : le sprite reçoit le soleil, le ciel et les lanternes de la scène. J'ai retiré le reflet brillant, qui rendait le contour bleu clair.
- **Vitesses** : marche 1,9 m/s (au lieu de 3,2), course 4,6 m/s (au lieu de 6,5). À 3,2 m/s avec les pieds calés, la marche devenait un trottinement.
- **De près** : sous 9 m de zoom, le cadrage se recentre, sinon les pieds sortaient de l'image.

Test automatique : `node outils/test-directions.mjs m2` (ou `m1`). 24 vérifications, toutes bonnes pour les deux méthodes :

| Vérification | Résultat |
|---|---|
| Marche dans les 8 directions | bonne direction affichée, 8 images vues sur 8 (m1 : 6 ou 4) |
| Pieds calés en marche | 1,253 m par cycle mesurés pour 1,253 attendus (m1 : 1,187) |
| Course dans les 8 directions | 4,6 m/s, 2,005 m par cycle |
| Tour de caméra complet à l'arrêt | S, SO, O, NO, N, NE, E, SE dans l'ordre |
| Tour par pas de 0,5° | 8 changements de direction, pas un de plus |
| Va-et-vient de ±3° sur une frontière | 0 changement en 80 allers-retours |
| Zoom mini (3,5 m) et maxi (48 m) | 1 pixel du dessin = 10 px d'écran, puis 0,77 px |
| Tourner sur place (T), bascule (M) | les 8 directions passent, m2 ↔ m1 |
| Images par seconde pendant le test | 60 |

Captures : `captures/dir-m2-*.png` et `captures/dir-m1-*.png` (une par cas), et les planches `dir-*-planche-marche.png`, `dir-*-planche-tour.png`, `dir-planche-divers.png`.

Le format d'un personnage est décrit en tête de `js/personnage.js` : un atlas, une carte de relief, un JSON (taille de case, ancrage du pied, et pour chaque animation et chaque direction : ligne, première colonne, nombre d'images). `outils/atlas-poc.mjs` traduit les JSON des deux méthodes vers ce format. Une direction absente est remplacée par la plus proche, en miroir si besoin.

## Les fichiers

- `index.html`, `lancer.sh`
- `js/main.js` : assemblage, boucle, banc de mesure.
- `js/quartier.js` : le lieu, le sol marchable, les collisions.
- `js/personnage.js` : le sprite, les 8 directions, les deux jeux d'images, la marche calée sur la distance, les 5 modes de calage.
- `assets/personnage/gardien-m2.*` et `gardien-m1.*` : les deux atlas (copiés de `../personnage-8dir/`). `ancien/` : le Gardien à une seule direction.
- `js/camera.js` : clavier, souris, orbite, retenue par le terrain et le bord du quartier.
- `js/monde.js` : ce que le décor sait du personnage (trou, maisons effacées, fondu de près, ombre du personnage).
- `tests/tour1/` : les scripts et captures du testeur. `tests/corrections1/` : les mêmes scripts relancés après corrections, plus mes vérifications (`v-*.mjs`).
- `js/post.js` : brume, rayons, flou, bloom, étalonnage.
- `js/reglages.js` : valeurs par défaut, préréglages, panneau.
- `js/effets.js` : halos, flammes, fumées, feuilles, panache (5 appels de dessin en tout).
- `js/kit.js`, `js/pieces.js`, `js/tex.js`, `js/rng.js` : le kit de la finale, copié, à peine retouché.
- `vendor/` : Three.js 0.170.0 et lil-gui 0.20.0.
- `outils/` : `fabrique.py` et `prepare.py` (copies de la finale), plus les tests. Faire `npm install` dans `outils/` avant de les lancer.
  - `test-directions.mjs` (8 directions, pieds calés, tour de caméra, zoom), `atlas-poc.mjs`, `montage.mjs` (planches de captures).
  - `test-controles.mjs` (21 vérifications clavier, souris, molette), `test-parcours.mjs`, `test-calage-marche.mjs`, `calage.mjs`, `banc.mjs`.
  - `scintillement.mjs` + `scintillement.py` + `carte-scintillement.py`, `vues.sh`, `photo.mjs`, `panneau.mjs`, `capture.sh`.
- `captures/` : `final-*.png` (14 vues), `comparaison.png`, `calage-comparaison.png`, `banc-*.png`, et `iterations/` (14 tours, 51 images).

## Ce que j'ai appris (à garder pour la suite)

- **Le pixel entier ne tient pas en mouvement.** Il faut filtrer « net aux bords », et ne caler au pixel que quand l'image est immobile.
- **À 1 ou 2 pixels d'écran par pixel du dessin, tout saut de taille se voit** (de 1 à 2, c'est le double). Les paliers entiers ne marchent qu'en zoom fort.
- **La couleur de la brume doit être celle du ciel derrière.** Sinon les tours lointaines sont plus claires que le ciel et ont l'air découpées.
- **Le doré vient surtout de la direction du regard.** Face au soleil, la brume s'allume et l'image devient dorée toute seule. Le filtre ne fait que soutenir.
- **Deux surfaces au même endroit clignotent dès que la caméra bouge.** Invisible sur une image fixe. Il faut mesurer en mouvement.
- **Une caméra qui se rapproche pour éviter un mur colle au personnage.** Monter au-dessus du toit ne suffit pas non plus (vue de dessus). Le mieux trouvé : la caméra ne bouge pas, c'est le mur qui s'efface.
- **Un panneau qui fait face à la caméra se couche quand elle plonge.** Il faut limiter son inclinaison et lui donner la profondeur d'un panneau vertical.
- **Un réglage en pixels doit être recalculé à chaque changement de taille d'image.** Sinon il est faux au chargement (le flou éteint).
- **L'ombre d'un personnage plat se calcule sans carte d'ombre** : on projette son dessin depuis le soleil. La carte d'ombre du décor peut alors rester fixe.
- **Un trou de 40 cm entre deux niveaux de sol se voit de loin** comme une bande bleue (on voit la brume à travers). Chaque dénivelé doit avoir son mur.

## Défauts, dits franchement

- **Je n'ai pas vu l'image bouger.** Je travaille sur des captures et des mesures image par image. La fluidité ressentie, c'est à toi de la juger.
- **Pas d'animation de course.** En course, c'est la marche accélérée, foulée allongée : les pieds glissent un peu. Il faudrait une vraie course (le rig de m2 en fournit une, non dessinée).
- **Le bouclier de m2 est trop grand et rond.** Vu de l'ouest il cache le corps. Le bras qui le porte ne bouge pas en marchant.
- **L'attente de m2 est raide** (jambes écartées, épée pointée). De dos, l'écharpe peut se lire comme une barbe.
- **L'acier du Gardien tire sur le bleu** dans cette lumière chaude. Curseurs « luminosité » et « prend la couleur du soleil » pour régler.
- **Le sprite est dessiné pour une caméra à 20° de plongée.** En vue rasante ou très plongeante, il est un peu faux (on voit trop ou pas assez le dessus du casque).
- **m1 change de carrure** entre S et SE, et sa marche vers N, NE et SE n'a que 4 poses.
- **Les captures du haut de ce fichier (`final-*.png`, `comparaison.png`) montrent encore l'ancien Gardien** à une direction. Je ne les ai pas refaites.
- **Le Gardien est trapu.** À 1,70 m il reste large devant une porte.
- **Aucune machine modeste testée.** Tout le quartier est dessiné à chaque image (pas de découpage par zone) : 1 million de triangles avec les ombres. Le préréglage « bas » est là pour ça, mais il n'est pas prouvé.
- **Écran Retina** : à l'échelle 1 l'image est calculée en pixels « logiques », donc un peu douce. À l'échelle 2 elle est nette et coûte 4 fois plus. Pas mesuré.
- **Testé dans Chrome seulement.**
- **Les rayons de soleil sont un effet d'écran.** Les bandes glissent quand la caméra tourne.
- **Il reste un peu de scintillement** : façades vues en rasant, fils de la vigne, feuillages lointains.
- **Les arbres restent des paquets de cartes.** À contre-jour on voit les cartes claires.
- **La nuit est sombre**, le personnage y est peu lisible, les halos nacrés de l'esplanade sont trop gros.
- **La ville haute** a de grands murs de soutènement nus et des hôtels qui se ressemblent. Les fenêtres nacrées sont discrètes.
- (remplacé au tour 1, voir plus haut) **Évitement de la caméra approximatif** : les maisons sont des boîtes, sans cheminées ni encorbellements. Un faîte de toit peut encore cacher le personnage. Près du pressoir la caméra se rapproche d'un coup.
- **Collisions simples** : on traverse les marches de seuil des portes. Dans la ruelle, quelques fenêtres sont au ras du sol.
- **En mode adaptatif**, quand la taille tombe juste entre deux entiers (par exemple 1,5), le sprite est un peu plus doux qu'à 2.
- **De près (zoom à moins de 6 m)**, les matières du décor sont floues à côté des pixels nets du personnage.
- **Vu de loin et de haut**, on voit le bord du monde : murs aveugles et vallée vide au sud.
