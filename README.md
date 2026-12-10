# tmmorpg-poc

Preuves de concept pour un MMO tactique au tour par tour, jouable dans le navigateur. Le dépôt contient surtout de la documentation (étude, propositions, univers, journal du rendu) et deux prototypes de rendu jouables en local.

Point d'entrée de la documentation : [`docs/README.md`](docs/README.md).

## Tester en local

### Prérequis

- **Python 3** (déjà présent sur macOS et la plupart des Linux). Il sert seulement de petit serveur de fichiers.
- Un navigateur récent avec WebGL. Testé sur **Chrome**.

Rien à compiler, aucune dépendance à installer : Three.js et lil-gui sont livrés dans `vendor/`.

### 1. Récupérer le dépôt

```bash
git clone https://github.com/franck-boucher/tmmorpg-poc.git
cd tmmorpg-poc
```

Le dépôt pèse plus d'un gigaoctet (beaucoup d'images). Pour aller plus vite : `git clone --depth 1 ...`.

### 2. Lancer le POC « balade »

Un petit quartier où l'on promène un personnage, avec caméra libre et panneau de réglages du rendu.

```bash
./docs/rendu/poc-balade/lancer.sh
```

Puis ouvrir http://localhost:8820/ dans Chrome. Il faut passer par ce serveur : ouvrir `index.html` directement depuis le disque ne marche pas (modules JavaScript).

Sous Windows, ou si le script ne se lance pas :

```bash
python3 -m http.server 8820 --directory docs/rendu/poc-balade
```

Autre port : `./docs/rendu/poc-balade/lancer.sh 9000`. Mesure automatique des performances : http://localhost:8820/?bench=1

**Contrôles**

| Touche | Action |
|---|---|
| ZQSD, WASD ou flèches | Marcher |
| Maj | Courir |
| Cliquer-glisser | Tourner la caméra |
| Molette | Zoom |
| T | Le personnage tourne sur place |
| M | Changer de jeu de sprites |
| R | Retour au départ |
| P | Panneau de réglages |
| H | Aide |

Ce qu'il faut regarder et les défauts connus : [`docs/rendu/poc-balade/A-TESTER.md`](docs/rendu/poc-balade/A-TESTER.md).

### 3. (Optionnel) La scène fixe « finale »

La scène qui a validé la méthode de rendu. Elle charge Three.js par CDN, donc il faut une connexion Internet.

```bash
python3 -m http.server 8810 --directory docs/rendu/finale
```

Puis ouvrir http://localhost:8810/.

## Outils de développement (facultatif)

Les dossiers `outils/` et `tests/` contiennent les scripts qui ont fabriqué les images et vérifié le POC (Node.js avec Puppeteer, Python). Ils ne sont pas nécessaires pour jouer. Pour les utiliser :

```bash
cd docs/rendu/poc-balade/outils && npm install
```

Les captures produites par les tests ne sont pas versionnées.
