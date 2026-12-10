# À tester ensemble

## Lancer

```
./docs/rendu/poc-balade/lancer.sh
```

Puis ouvrir http://localhost:8820/ dans Chrome. Marche hors ligne. Mesure automatique : http://localhost:8820/?bench=1

## Contrôles

- **ZQSD**, **WASD** ou flèches : marcher. **Maj** : courir.
- **Cliquer-glisser** : tourner la caméra. **Molette** : zoom (3,5 à 32 m).
- **T** : le personnage tourne sur place. **M** : autre jeu de sprites. **R** : retour au départ.
- **P** : panneau. **H** : aide.

## Six choses à regarder

1. **Fluidité** : marche, course, tour de caméra.
2. **Tremblement du sprite** : zoome lentement en marchant. Vibre-t-il ? Change-t-il de taille par sauts ? (Personnage > calage au pixel.)
3. **8 directions** : touche T, puis tourne autour de lui. Reste-t-il le même personnage ? Compare avec M.
4. **Échelle** : colle-le à une porte (`captures/final-2.png`). Curseur Personnage > taille.
5. **Doré et contraste** : Teinte > doré, Image > contraste. Quand c'est bon, « Copier les réglages » et colle-les-moi.
6. **Images par seconde** : compteur en haut à gauche, puis `?bench=1`, si possible sur un portable.

## Défauts connus

- Gardien trapu, bouclier trop grand, attente raide.
- Pas d'animation de course : les pieds glissent.
- Une maison qui cache le personnage s'efface d'un bloc. Son ombre reste.
- Scintillement léger : façades rasantes, vigne.
- Halos colorés trop gros sur l'esplanade. Pressoir troué vu de près.
- Arbres en cartes. Nuit trop sombre.
- Testé sur Mac M4 Pro et Chrome seulement. Je n'ai pas vu l'image bouger.
