# Projet tactical MMORPG 2027-2031 : index général

**Mis à jour le** 10 décembre 2026.

Un MMO tactique au tour par tour, PEGI 16, jouable dans le navigateur et sur Steam, conçu par un développeur seul et produit par des agents IA.

---

## État actuel (10 décembre 2026)

- **Priorité : valider le rendu avec un POC jouable.** Le créateur a validé la méthode de rendu sur image fixe (« super bon résultat, il faut insister sur cette méthode »). Il reste à la prouver en mouvement, avec un seul personnage.
- **Le lore est en pause.** Le créateur fera une passe de son côté plus tard. Rien n'est validé côté lore.
- **Le combat et les groupes de personnages attendent.** On valide d'abord le rendu et la méthode pour un personnage.

| Document | Contenu |
|---|---|
| [**Journal du rendu**](rendu/JOURNAL.md) | Les décisions de rendu, datées : la v2 jugée « Minecraft », les six pistes, la méthode retenue, les retours du créateur du 10 décembre un par un, les preuves qui restent à faire, les dossiers en cours |
| [**Univers : état de la réflexion**](univers/README.md) | Le lore en pause : ce que contient chaque fichier, les propositions en une page, les risques, les questions ouvertes, ce qui n'est pas décidé |

**Travail en cours** (dossiers créés à partir du 10 décembre, dans `rendu/`) :

- [`rendu/personnage-8dir/`](rendu/personnage-8dir/CHOIX.md) : le Gardien dessiné dans les 8 directions, par deux méthodes. Le choix est expliqué dans `CHOIX.md`.
- [`rendu/poc-balade/`](rendu/poc-balade/A-TESTER.md) : un petit quartier où l'on se déplace avec WASD ou ZQSD, caméra à la souris, zoom à la molette, panneau de réglages de rendu (teinte, contraste), mesure des fps. **Prêt à tester** : `./docs/rendu/poc-balade/lancer.sh`, puis http://localhost:8820/. Quoi regarder : `A-TESTER.md`.

---

## Exploration v3 (en cours)

Depuis les notes du créateur du 6 décembre, **les propositions v2 sont remplacées par cette direction** : son propre scénario, et une méthode de rendu à valider. La v2 (`propositions-v2/`) reste archivée telle quelle, en lecture seule.

| Document | Contenu |
|---|---|
| [**Notes du créateur**](univers/00-notes-du-createur.md) | Le texte source, mot pour mot. C'est la référence |
| [**Univers**](univers/UNIVERS.md) | Son scénario en dix lignes, les deux sociétés, les noms, le lingo, les 12 classes, les noms du jeu, les questions à trancher. Proposition non validée, en pause |
| [**Verdict sur le rendu**](rendu/VERDICT-RENDU.md) | Les six pistes testées, la méthode retenue, ce qui est prouvé, ce qui ne l'est pas, les prochaines preuves |
| [Scène finale](rendu/finale/) | Le prototype qui mélange les pistes A, B et F, validé par le créateur le 10 décembre ([README](rendu/finale/README.md), [meilleure capture](rendu/finale/captures/meilleure.png)) |

---

## Propositions v2 (archivées)

La v1 (`propositions/`) a été **rejetée le 5 décembre 2026** et reste archivée telle quelle, pour mémoire et pour y reprendre des idées. Les sections 1 à 3 et la « prochaine étape » plus bas décrivent cette v1 archivée : son plan, ses dates et ses portes ne s'appliquent plus. La v2 se trouve dans `propositions-v2/` ; elle est à son tour remplacée par l'exploration v3 ci-dessus.

> **Par où commencer (v2).** Lire le [comparatif et la recommandation](propositions-v2/00-COMPARATIF-ET-RECOMMANDATION.md), puis les [réponses à tes notes](propositions-v2/REPONSES-A-TES-NOTES.md) et le [plan par priorités](propositions-v2/PLAN-PRIORISE.md).

| Document | Contenu |
|---|---|
| [**Comparatif et recommandation**](propositions-v2/00-COMPARATIF-ET-RECOMMANDATION.md) | Les 3 propositions en un écran chacune, le tableau comparatif, la recommandation (LISIÈRE, avec des greffes de CLAMEUR et d'OUBLIANCE), les questions pour choisir |
| [Réponses à tes notes](propositions-v2/REPONSES-A-TES-NOTES.md) | Combat en phase d'équipe et PvP, contrat Anthropic, verdict HD-2D, préférences face à l'étude, changements depuis la v1 |
| [Plan par priorités](propositions-v2/PLAN-PRIORISE.md) | Ce qu'il faut prouver, construire, tester, et quand étudier la monétisation ; sans dates, un critère par étape |
| [Sélection](propositions-v2/SELECTION.md) | Notes des six concepts v2, fusions et greffes |

| Proposition | Ton | Dossier |
|---|---|---|
| **P1 LISIÈRE** (**recommandée**) : colons endettés sur une terre interdite, phares à rallumer | Exil, mélancolie chaleureuse | [DOSSIER](propositions-v2/p1-lisiere/DOSSIER.md) |
| **P2 OUBLIANCE** : une cité où l'on paie avec ses souvenirs | Gothique urbain, dur, intime | [DOSSIER](propositions-v2/p2-oubliance/DOSSIER.md) |
| **P3 CLAMEUR** : la renommée rend fort, puis change les héros en géants | Héroïque, guerrier, drôle | [DOSSIER](propositions-v2/p3-clameur/DOSSIER.md) |

**Recherches v2** (`propositions-v2/recherche/`) : [01 HD-2D par le code](propositions-v2/recherche/01-hd2d-par-le-code.md) (avec le [prototype](propositions-v2/hd2d-poc/README.md)) · [02 Droits IA et usage commercial](propositions-v2/recherche/02-droits-ia-usage-commercial.md) · [03 Préférences face à l'étude](propositions-v2/recherche/03-preferences-vs-etude.md) · [04 ADN des univers préférés](propositions-v2/recherche/04-adn-univers-jeux-preferes.md) · [05 Socle combat, classes, mercenaires](propositions-v2/recherche/05-socle-combat-classes-mercenaires.md) · [06 Monde ouvert et serveurs](propositions-v2/recherche/06-monde-ouvert-serveurs.md)

---

## L'étude et la v1 archivée

Le dossier `docs/` réunit l'étude et la v1 des propositions :

1. **L'étude** (`etude/`) : ce qui fait le succès et l'échec d'un jeu, ce que veulent les joueurs, la faisabilité solo avec agents. Elle aboutit aux 14 lois du succès.
2. **Les propositions** (`propositions/`) : six concepts candidats, une sélection, trois propositions finales (une par voie de direction artistique) et la recommandation.

> **Par où commencer (v1, archivée).** Lire le [comparatif et la recommandation](propositions/00-COMPARATIF-ET-RECOMMANDATION.md), qui renvoie à tout le reste. Pour comprendre d'où viennent les critères, lire ensuite le [document maître de l'étude](etude/00-synthese/SECRETS-DU-SUCCES.md).

---

## 1. Décision en cours

| Document | Contenu |
|---|---|
| [**Comparatif et recommandation**](propositions/00-COMPARATIF-ET-RECOMMANDATION.md) | Les 3 propositions en une page chacune, la comparaison sur les 14 lois, la faisabilité, le potentiel et le risque, la recommandation (LENDEMORT avec greffes), les décisions à prendre maintenant et le plan des 6 prochaines semaines avec ses critères go/no-go |
| [Sélection des trois propositions](propositions/SELECTION.md) | Notes du jury sur les 6 concepts, contraintes de composition, greffes et idées écartées |

## 2. Les trois propositions finales

| Proposition | Voie DA | Dossier consolidé | Volets détaillés |
|---|---|---|---|
| **P1 LENDEMORT** : « MMO tactique au tour par tour, coopératif, monde partagé » (**recommandée**) | Art par le code | [DOSSIER](propositions/p1-lendemort/DOSSIER.md) | [01 Game design](propositions/p1-lendemort/01-game-design.md) · [02 Univers et DA](propositions/p1-lendemort/02-univers-et-direction-artistique.md) · [03 Production et business](propositions/p1-lendemort/03-production-business.md) · [04 Concept art](propositions/p1-lendemort/04-concept-art.md) |
| **P2 ÉTIAGE** : « MMO tactique au tour par tour, coopératif, à marées » | Hybride divulgué | [DOSSIER](propositions/p2-etiage/DOSSIER.md) | [CONTEXT (bible canonique, fait foi)](propositions/p2-etiage/CONTEXT.md) · [01 Game design](propositions/p2-etiage/01-game-design.md) · [02 Univers et DA](propositions/p2-etiage/02-univers-et-direction-artistique.md) · [03 Production et business](propositions/p2-etiage/03-production-business.md) · [04 Concept art](propositions/p2-etiage/04-concept-art.md) · [script de quantification de palette](propositions/p2-etiage/concept-art/pipeline/quantize_palette.py) |
| **P3 GISANT** : « MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs. » | Génération IA assumée et divulguée | [DOSSIER](propositions/p3-gisant/DOSSIER.md) | [01 Game design](propositions/p3-gisant/01-game-design.md) · [02 Univers et DA](propositions/p3-gisant/02-univers-et-direction-artistique.md) · [03 Production et business](propositions/p3-gisant/03-production-business.md) · [04 Concept art](propositions/p3-gisant/04-concept-art.md) |

Le concept art de chaque proposition se trouve dans son sous-dossier `concept-art/` ([P1](propositions/p1-lendemort/concept-art/), [P2](propositions/p2-etiage/concept-art/), [P3](propositions/p3-gisant/concept-art/)). Ce sont des images d'exploration générées par IA pendant la conception, plus les rendus SVG écrits par un agent pour P1 ([svg/](propositions/p1-lendemort/concept-art/svg/)). Aucune n'est un asset de production.

## 3. Les six concepts candidats

| Concept | Devenu |
|---|---|
| [C1 LENDEMORT](propositions/concepts-candidats/c1.md) | Socle de P1 |
| [C2 SYSTOLE](propositions/concepts-candidats/c2.md) | Greffé : Accords nommés, pings, combats publics (P1, P3), Battement (P3) |
| [C3 VELLUMOIRE](propositions/concepts-candidats/c3.md) | Écarté ; pronostic public et tampon DÉMENTI repris partout |
| [C4 NÉCROFOIRE](propositions/concepts-candidats/c4.md) | Greffé : Clip jouable, Pass de bande (P1), Expédition, île-citadelle (P2) |
| [C5 ÉTIAGE](propositions/concepts-candidats/c5.md) | Socle de P2 |
| [C6 GISANT](propositions/concepts-candidats/c6.md) | Socle de P3 |

---

## 4. L'étude

Index détaillé et commenté, fichier par fichier : [README de l'étude](etude/README.md).

### 4.1 Synthèses (`etude/00-synthese`)

- [**SECRETS-DU-SUCCES**](etude/00-synthese/SECRETS-DU-SUCCES.md) : **document maître**. L'équation du succès, les 14 lois, les anti-lois, la fenêtre face à l'installé, les 10 décisions structurantes, les questions ouvertes, les idées folles et la grille de notation des propositions.
- [Voix des joueurs consolidée](etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md) : 25 signaux sur cinq familles de sources, ce que les joueurs veulent, ne veulent pas et ne veulent plus.
- [Piliers du succès](etude/00-synthese/piliers-du-succes.md) : les 16 piliers pondérés à partir de 60 jeux.
- [Ce que veulent les joueurs](etude/00-synthese/ce-que-veulent-les-joueurs.md) : attentes, paradoxes, frise 2016-2031.
- [Leçons Dofus et Wakfu](etude/00-synthese/lecons-dofus-wakfu.md) : 22 ans d'Ankama, ce qu'il faut garder, corriger et dépasser.
- [Faisabilité solo + IA](etude/00-synthese/faisabilite-solo-ia.md) : stack, pipeline d'assets, scope, budget, spikes.

### 4.2 Dossiers sources

| Dossier | Fichiers |
|---|---|
| **01-ankama** : l'écosystème Ankama et les MMO au tour par tour | [Dofus 1 (2004-2009)](etude/01-ankama/dofus-1-genese-2004-2009.md) · [Dofus 2 (2009-2015)](etude/01-ankama/dofus-2-fracture-2009-2015.md) · [Dofus 2015-2026](etude/01-ankama/dofus-2015-2026-touch-retro-unity.md) · [Wakfu 2012-2018](etude/01-ankama/wakfu-2012-2018.md) · [Wakfu 2018-2026](etude/01-ankama/wakfu-2018-2026.md) · [Écosystème, Waven et flops](etude/01-ankama/ankama-ecosysteme-waven-flops.md) · [Concurrents dans le monde](etude/01-ankama/mmo-tour-par-tour-concurrents-monde.md) |
| **02-succes** : les succès des dix dernières années | [AAA, monde ouvert](etude/02-succes/aaa-open-world-action.md) · [F2P, gacha, live-service](etude/02-succes/f2p-gacha-live-service.md) · [Indés et solo](etude/02-succes/indes-solo-dev.md) · [MMO, succès et renaissances](etude/02-succes/mmo-succes-renaissances.md) · [Roblox, mobile, web](etude/02-succes/roblox-mobile-web-social.md) · [RPG au tour par tour](etude/02-succes/rpg-tour-par-tour-bg3-dos2-e33-persona.md) · [Sandbox, survie, coop](etude/02-succes/sandbox-survie-coop.md) · [Stratégie, cartes, autobattlers](etude/02-succes/strategie-cartes-autobattler.md) · [Tactiques](etude/02-succes/tactiques-xcom-itb-fe-unicorn-darkest.md) |
| **03-flops** : déceptions et échecs | [Déceptions très attendues](etude/03-flops/deceptions-tres-attendues.md) · [Flops puis rédemption](etude/03-flops/flops-puis-redemption.md) · [Live-service](etude/03-flops/live-service-flops.md) · [MMO de gros studios](etude/03-flops/mmo-flops-gros-studios.md) · [MMO indés et crowdfunding](etude/03-flops/mmo-flops-indes-crowdfunding.md) |
| **04-tendances** : 2016-2031 | [Business et monétisation](etude/04-tendances/business-monetisation-2016-2026.md) · [Culture, viralité, communauté](etude/04-tendances/culture-viralite-communaute.md) · [Design, tendances et lassitudes](etude/04-tendances/design-tendances-et-lassitudes.md) · [Perception de l'IA](etude/04-tendances/ia-dans-le-jeu-video-perception.md) · [Polémiques culturelles](etude/04-tendances/polemiques-culturelles-et-ventes.md) · [Projection 2026-2031 et public francophone](etude/04-tendances/projection-2026-2031-et-public-francophone.md) |
| **05-tech-ia** : technique, assets et IA | [Art par le code](etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md) · [Faisabilité d'un MMO solo](etude/05-tech-ia/faisabilite-mmo-solo.md) · [Génération d'assets IA](etude/05-tech-ia/generation-assets-ia-2026.md) · [Jeux IA natifs](etude/05-tech-ia/jeux-ia-natifs-et-frontiere.md) · [Moteur et architecture d'agents](etude/05-tech-ia/moteur-et-architecture-agents.md) |
| **06-complements** : lacunes comblées | [Acquisition et perception de l'IA](etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md) · [Architecture sociale](etude/06-complements/architecture-sociale-mmo-guildes-interdependance.md) · [Capacité de production des agents](etude/06-complements/capacite-production-agents-et-validation-stack.md) · [Combat multijoueur et PvP](etude/06-complements/combat-tactique-multijoueur-pvp-equilibrage.md) · [Économie, robinets et puits, RMT](etude/06-complements/economie-mmo-faucets-sinks-rmt.md) · [Motivations et segmentation](etude/06-complements/motivations-joueurs-segmentation-cible.md) · [Rétention, progression, onboarding](etude/06-complements/retention-progression-onboarding-respect-du-temps.md) · [Risques juridiques](etude/06-complements/risques-juridiques-ip-ia-regulation.md) · [Taille de marché](etude/06-complements/taille-marche-tam-sam-som-tactical-mmo.md) · [Unit economics](etude/06-complements/unit-economics-monetisation-mmo-indie-et-financement.md) · [Modèle P&L (tableur)](etude/06-complements/unit-economics-modele-pl.xlsx) |
| **07-youtube** : créateurs et commentaires | [**Synthèse**](etude/07-youtube/SYNTHESE-YOUTUBE.md) · [Direction artistique](etude/07-youtube/direction-artistique.md) · [Dofus](etude/07-youtube/dofus.md) · [Gacha, F2P, Roblox](etude/07-youtube/gacha-f2p-roblox-jeunes.md) · [IA et jeux](etude/07-youtube/ia-et-jeux.md) · [Indés et marketing](etude/07-youtube/indes-solo-dev-et-marketing.md) · [Live-service et hype](etude/07-youtube/live-service-et-flops-hype.md) · [Déclin des MMO](etude/07-youtube/mmo-declin-et-flops.md) · [Succès des MMO](etude/07-youtube/mmo-succes.md) · [Design tactique](etude/07-youtube/tactique-tour-par-tour-design.md) · [Tech MMO solo](etude/07-youtube/tech-mmo-solo-et-outils.md) · [Tendances et lassitudes](etude/07-youtube/tendances-lassitudes-joueurs.md) · [Wakfu, Waven, Ankama](etude/07-youtube/wakfu-waven-ankama.md) |
| **08-forums** : forums officiels Ankama | [**Synthèse**](etude/08-forums/SYNTHESE-FORUMS.md) · [Joueurs Dofus](etude/08-forums/forum-dofus-joueurs.md) · [Studio et Lab](etude/08-forums/forum-dofus-studio-et-lab.md) · [Touch, Rétro, Waven](etude/08-forums/forum-dofus-touch-retro-waven.md) · [Wakfu](etude/08-forums/forum-wakfu.md) · [International](etude/08-forums/forums-ankama-international.md) |
| **09-jvc-x** : JV.com et X | [**Synthèse JV.com**](etude/09-jvc-x/SYNTHESE-JVC.md) · [**Synthèse X**](etude/09-jvc-x/SYNTHESE-X.md) · [JV.com Dofus 2019-2026](etude/09-jvc-x/jvc-dofus-2019-2026.md) · [JV.com archives 2009-2018](etude/09-jvc-x/jvc-dofus-archives-2009-2018.md) · [JV.com tendances 2024-2026](etude/09-jvc-x/jvc-tendances-joueurs-2024-2026.md) · [JV.com Wakfu, Rétro, Touch, Waven](etude/09-jvc-x/jvc-wakfu-retro-touch-waven.md) · [X Dofus et Ankama](etude/09-jvc-x/x-dofus-ankama.md) · [X tendances IA et gamedev](etude/09-jvc-x/x-tendances-ia-gamedev.md) · [X Wakfu, Waven, tactique](etude/09-jvc-x/x-wakfu-waven-tactique.md) |

---

## 5. Règles transverses du projet

- **Univers 100 % original** : aucun nom, personnage, lieu, classe ou élément d'une IP existante. Le jeu n'est **jamais présenté publiquement comme le successeur** d'un autre jeu. Les documents internes citent l'installé pour l'analyse, pas la communication.
- **Transparence sur l'IA** : chaque image d'exploration générée est étiquetée comme telle dans les documents ; ce qui est montré au public suit la divulgation propre à la voie retenue.
- **Chiffres** : les conventions [FAIT], [CALCUL], [ESTIMATION], [ANALYSE] et [EXTRAPOLATION] de l'étude s'appliquent aux propositions. Une projection n'est pas une mesure.
- **Prochaine étape** : le plan des six semaines (7 décembre 2026 → 17 janvier 2027), puis la porte S0 (31 janvier 2027) et G0 (26 février 2027), décrits dans le [comparatif](propositions/00-COMPARATIF-ET-RECOMMANDATION.md#6-le-plan-des-six-prochaines-semaines).
