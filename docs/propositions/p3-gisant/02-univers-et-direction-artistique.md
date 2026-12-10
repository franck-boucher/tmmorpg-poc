# GISANT, partie 2 : univers et direction artistique (voie génération IA à fond)

> **Proposition** : P3 GISANT (nom de travail ; repli « Le Gisant »). Sous-titre : *MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs.*
> **Question-promesse** : « Qu'est-ce que tu cacherais au fond de ton Creux ? »
> **Voie de DA** : génération IA à fond, assumée, divulguée et **rendue diégétique** (le dieu rêve par machine, les Locataires bâtissent à la main).
> **Date** : 4 décembre 2026. **Public** : PEGI 16, adultes (la génération qui a grandi sur le tactique au tour par tour). **Langues** : FR / ES / PT-BR au jour 1.
> **Sources principales** : [document maître](../../etude/00-synthese/SECRETS-DU-SUCCES.md) (L10 identité contrainte, L11 transparence IA, D8), [voix des joueurs consolidée](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md), [génération d'assets IA 2026](../../etude/05-tech-ia/generation-assets-ia-2026.md), [perception IA de la cible](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md), [perception IA générale](../../etude/04-tendances/ia-dans-le-jeu-video-perception.md), [risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md), [faisabilité solo + IA](../../etude/00-synthese/faisabilite-solo-ia.md), [DA vue par YouTube](../../etude/07-youtube/direction-artistique.md), [art par le code](../../etude/05-tech-ia/art-par-le-code-vectoriel-procedural.md), [sélection des propositions](../SELECTION.md).
> **Règle d'originalité** : aucun nom, lieu, classe, créature, objet ni code visuel repris d'Ankama ou d'un autre jeu. GISANT ne se présente jamais comme le « successeur » de quoi que ce soit ([risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md) : le vrai risque en France est le parasitisme, pas le droit d'auteur).

---

> **Version 2 (4 décembre 2026, après revue).** Cette partie fait foi pour le **visuel et le lore**. Les **règles, nombres et noms** font foi dans le [game design](01-game-design.md) (et ses constantes au §23) ; les tables de cette partie (bestiaire, sorts, Spasmes) en sont des vues générées depuis `packages/content`. Changements majeurs : trois sigles de divulgation au lieu de deux ; antagoniste qui ne porte plus de thèse sur l'art génératif ; classes refaites contre les archétypes connus (Puisatier, Harponneuse, Échafaudeur, Insomniaque) ; couche liturgique retirée (Osselets au lieu de Reliques, Refrain au lieu d'Hymnaire, aucune croix, fleur de lys, auréole ni chasuble) ; Nano Banana retiré du pipeline de production tant que sa licence n'est pas validée ; seuil de bascule du spike S2 abaissé à 20 % de rejet ; aucune image générée montrée en public avant le verrouillage de la DA ; bande originale commandée à un compositeur humain.

## 0. En une page

1. **Le monde est un corps.** Un dieu sans nom est tombé il y a trois siècles. Il est couché en travers du monde, long comme une chaîne de montagnes, il ne pourrit pas et **il rêve**. Ses rêves engendrent les **Songes**, des créatures faites de ses souvenirs. Les **Locataires**, des squatteurs venus par la mer, vivent dans sa carcasse : un port sur la mâchoire, un marché entre les dents, des tavernes dans les côtes. Le **Syndic** facture la lumière qui passe entre les côtes.
2. **La frontière est la fiction, avec trois sigles.** Ce que le dieu rêve est produit par machine et porte l'**œil fermé**. Ce qu'un humain conçoit et valide mais que des agents ont aidé à exécuter porte la **main outillée**. Ce qu'un humain fait seul porte la **main**. La divulgation n'est pas une mention cachée : c'est la première règle de la fiction. Elle n'est **jamais retournée contre le jeu** : l'antagoniste ne prêche pas contre l'art génératif (§2.2).
3. **Le combat est le pouls du dieu.** Chaque tour de combat est un battement : **Diastole** (le cœur se remplit : on planifie ensemble) puis **Systole** (il se contracte : tout se résout). Plus les Locataires se battent, plus le dieu s'agite : ce sont les **Spasmes**, toutes les deux semaines, qui révèlent fresques, Feuillets et noms de lieux.
4. **Ton** : mythique et inquiétant (45 %), absurde et satirique (40 %), tendre (15 %). Le cadavre est traité comme une **architecture et un paysage**, jamais comme un corps exhibé : pas de sang, pas d'organes, pas de peau visible dans les plans larges. Les rêves saignent de l'encre et de l'or.
5. **Style visuel : « l'enluminure rêvée »** : fonds peints aux allures de vitrail civil et de manuscrit (plombs noirs, filets d'or), Songes illustrés comme des planches de bestiaire gravées, palette verrouillée de 6 teintes (ivoire d'os, cramoisi, vert de bile, bleu de veine, encre, or), un **accent vif par classe jouable**, et par-dessus une **couche tactique vectorielle tracée par le code**, jamais retirée, avec des couleurs de signal **réservées**.
6. **Pipeline** : l'IA fournit la matière, le code impose la forme. Modèles admis seulement après validation juridique (Z-Image et FLUX 3 Klein avec LoRA de style ; Seedream et Recraft si leur licence passe ; **Nano Banana exclu de la production** tant qu'un avocat n'a pas validé l'usage pour un jeu PEGI 16). Personnages et Songes : la voie se tranche au spike S2b entre **3D générée rendue en sprites** (la mieux notée de l'étude pour l'animation et l'équipement visible) et 2D en pièces riggées. Post-traitement déterministe, linter, registre de provenance, Fiche de fabrication. **Coût MVP : environ 1 700 $ avec une réserve ×2** (fourchette du brief : 1 500 à 2 000 $).
7. **Audio** : aucune voix IA, ni Suno ni Udio. **Thème principal et motif du battement commandés à un compositeur humain** dès la tranche verticale (sigle main, crédité) ; couches adaptatives en code (main outillée). Les sons des Songes peuvent être générés (œil fermé).
8. **Les deux risques majeurs** : le rejet de l'IA par la cible (85 % des joueurs core sous la neutralité ; un article de juin 2026 avance « jusqu'à −53 % de ventes » pour les jeux à IA générative, **[méthode non vérifiée, corrélation probablement confondue avec la qualité]**), et le « slop » qui finit par se voir. Parades : frontière tracée par la fiction, cœur du jeu (les donjons) agencé par des humains, contraintes de style vérifiées par script, aucune image générée publique avant le verrouillage de la DA, spike S2 avec seuil de bascule à **20 % de rejet**. Les **packs visuels commutables** (Rêve, hybride, Tracé) permettent la bascule sans toucher au gameplay.

## 1. Principes directeurs de l'univers

| # | Principe | Ce qu'il impose concrètement | Appui dans l'étude |
|---|---|---|---|
| U1 | **L'idée tient en une image** : une cordée de 4 humains en plein combat sous une voûte de côtes rêvée, intentions ennemies télégraphiées au sol. | Toute communication publique commence par ce plan. Jamais la base vue de haut (étiquette « Clash au tour par tour »). | [L2 idée nette](../../etude/00-synthese/SECRETS-DU-SUCCES.md), D1 |
| U2 | **Rêvé = machine ; bâti avec outils = main outillée ; fait main = main.** | Sigle sur chaque créature, lieu, objet, texte, son. Fiche de fabrication au survol. Dans le doute, le sigle le plus « machine » l'emporte. | [L11](../../etude/00-synthese/SECRETS-DU-SUCCES.md) : « cacher est pire qu'utiliser » |
| U3 | **Zéro texte face au joueur sans auteur humain.** | Quêtes, Feuillets, épitaphes, noms : écrits par l'auteur, relus par des natifs ES / PT-BR crédités. | « Insulté en tant qu'humain » ([cible IA §4.3](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)) |
| U4 | **Le sacré, pas le gore.** | Le corps est architecture, géologie, textile. Pas de sang, pas d'organe montré, pas de chair à vif. Test sur image fixe avant chaque région. | Risque « cadavre » relevé par le jury ([SELECTION §4](../SELECTION.md)) |
| U5 | **Aucune religion réelle, ni dans l'image ni dans les mots.** | Ni croix, ni fleur de lys, ni croissant, ni étoile à six branches, ni auréole, ni chasuble, ni iconographie d'une fête réelle. **Lexique inventé** à la place du lexique d'Église (pas de reliques, châsses, ex-voto, processions, psaumes, chapelles). Le dieu n'appartient à aucun culte existant. Relecture du lexique complet par des natifs ES et BR croyants avant S2. | Public catholique majoritaire en ES / BR : sensibilité à tester |
| U6 | **Lisibilité avant richesse.** | La couche tactique vectorielle est un citoyen de première classe : elle reste lisible quelle que soit la richesse du fond. | [L10](../../etude/00-synthese/SECRETS-DU-SUCCES.md), joueur daltonien parti (630 likes) |
| U7 | **Sans texte, donc trilingue.** | Consignes, pings, Creux, signalétique du Mur des Portes : en icônes. Le texte est réservé à la quête et au lore. | « Monde unique cross-langues » faisable ([c6 §6](../concepts-candidats/c6.md)) |
| U8 | **Un mystère qui avance chaque semaine.** | Chaque Spasme révèle un Feuillet du rêve, écrit à la main. Le nom du dieu n'est jamais dit. | [L7 régularité](../../etude/00-synthese/SECRETS-DU-SUCCES.md) |

---

## 2. Mythe fondateur

### 2.1 La Chute, telle que la racontent les trois voix du monde

Le joueur ne reçoit jamais « la vérité » d'un narrateur omniscient. Il reçoit trois versions qui se contredisent, chacune portée par une faction, et il assemble la sienne au fil des Feuillets.

**Version des Embaumeurs (les derniers fidèles)**
> « Il ne s'est pas effondré. Il s'est allongé. Il était las de tenir le ciel, alors il s'est couché sur le monde comme on se couche sur un enfant qui a froid. Depuis, il rêve pour nous. Chaque chose que vous creusez en lui est une chose que vous lui volez. »

**Version des Prédicateurs du Réveil**
> « Il est tombé parce que nous avons cessé de le rêver. Un dieu tient tant qu'on le rêve, et nous avons préféré dormir sans lui. Maintenant c'est lui qui rêve de nous, et le jour où il ouvrira l'œil, tout ce qu'il a rêvé disparaîtra. Les Songes. Les paysages. Peut-être vous. Repentez-vous, et payez votre cotisation. »

**Version du Syndic de la Copropriété du Gisant**
> « Dossier n° 1. Objet : chute d'une divinité sur parcelles non cadastrées. Conclusion : le défunt n'ayant pas laissé d'héritier, le bien est réputé vacant et revient à la copropriété. Les charges de lumière sont dues à compter du premier jour. »

### 2.2 Ce que l'auteur sait (bible interne, révélée par fragments)

Cette section n'est jamais publiée telle quelle. Elle sert de boussole aux Feuillets, aux quêtes et aux Spasmes.

1. **Le dieu n'est ni mort ni vivant : il est *sans dessein*.** Avant la Chute, il était rêvé par ses fidèles, qui lui donnaient forme et intention. Quand ils ont cessé, il est tombé. Depuis, il rêve sans fin. Ses rêves sont splendides ; ce que les Locataires bâtissent en eux leur donne un sens. C'est le moteur de la frontière « rêvé / bâti » : une collaboration, pas un procès.
2. **Les Creux sont les premières choses réelles du monde.** Tout ce qui existe dans la chair est rêvé, sauf ce que bâtissent les Locataires. Un Creux est une pensée humaine posée dans un rêve divin. C'est pour cela que les Songes capturés *obéissent* aux Consignes : dans un Creux, ils reçoivent enfin une intention.
3. **Chaque combat fait battre le Cœur une fois.** Le système du Battement est littéral. Les Spasmes sont la somme des battements de tous les Locataires. Le Cœur Arrêté, au centre du thorax, n'est pas ouvert au lancement. Il est le sommet de la saga.
4. **La Nourrice** (antagoniste) veut que **le dieu dorme à jamais**. Chaque combat le fait battre une fois, et chaque battement le rapproche du Réveil qu'elle redoute (elle croit qu'il effacera tout ce qu'il a rêvé, enfants compris). Elle chante des berceuses qui **endorment des Creux entiers** : leurs portes cessent de pulser, plus personne n'y descend, le dieu s'apaise. Elle n'est pas « méchante » : elle protège ce qu'elle aime. **Elle ne porte aucune thèse sur l'art génératif** (v2) : le jeu n'oppose jamais « rêvé » et « fait main » comme le mal et le bien, il les fait cohabiter.
5. **Le Réveil n'aura peut-être jamais lieu.** Les Prédicateurs ont tort sur le calendrier (d'où le tampon DÉMENTI) mais pas forcément sur le fond. Le jeu ne tranche pas avant l'an 3 au plus tôt, et peut ne jamais trancher.
6. **Le nom du dieu** est un trou dans le langage. Les Songes de la famille des *Oublis* sont nés de ce nom perdu. Aucun texte ne l'écrit jamais.

### 2.3 Chronologie du monde (en années après la Chute, « a.C. »)

| Date | Événement | Trace en jeu |
|---|---|---|
| Avant la Chute | Le dieu tient le ciel ; ses fidèles le rêvent chaque nuit. | Fresques effacées dans le Palais ; Feuillet n° 1 |
| An 0 | **La Chute.** Le corps tombe d'est en ouest ; la mer s'engouffre dans la bouche. | La Mâchoire devient une baie ; carte du monde |
| 0 à 12 | Les fidèles veillent le corps et deviennent les Embaumeurs. Premiers Songes. | Quête « Le Premier Rêvé » (Acte I) |
| 40 | Arrivée des premiers bateaux. **Baptiste Premier-Clou** plante un clou dans une gencive et y suspend sa lanterne : premier abri, puis premier Creux. | Le Clou, monument du port ; dernier Creux de la colonne vertébrale |
| 61 | Fondation du **Syndic**. Premier règlement de copropriété (217 articles). | Article cité dans chaque « Avis de passage » |
| 112 | Les côtes sont murées et vitrées : naissance de **Côtebasse**. Instauration de la taxe de lumière. | Quête « La Lumière facturée » (Acte II) |
| 190 | Premier **Spasme** documenté : la Fièvre de 190. Les Prédicateurs du Réveil se constituent. | Archives du Collège |
| 233 | Le **Mur des Portes** dépasse mille portes. Le Syndic numérote chaque porte. | Plaque d'émail à chaque porte (UI en code) |
| 287 | Trente Creux s'endorment en une nuit : leurs portes cessent de pulser. Première apparition attestée de **la Nourrice**. | Fil rouge de l'Acte III |
| **300** | **Ouverture du jeu.** Le Gisant s'agite plus que jamais. Les Fournées arrivent. | Le joueur débarque |

---

## 3. Ton, PEGI 16 et humour

### 3.1 La grille de ton (v2 : plus d'absurde, moins de sermon)

| Registre | Part | Exemple | Ce qu'il ne faut jamais faire |
|---|---:|---|---|
| **Mythique et inquiétant** | 45 % | La lumière d'une côte qui passe au rouge lent quand le cœur bat ; des Embaumeurs qui lavent une dent de dix mètres. | Le grandiloquent creux, la prophétie au kilomètre. |
| **Absurde et satirique** | 40 % | Un Songe né de la peur des escaliers qui fabrique des marches partout ; un huissier qui verbalise un dieu ; une Assemblée des Locataires qui vote la couleur des cils. | La blague qui casse la tension d'un boss ; toute blague sur l'argent réel du joueur. |
| **Tendre** | 15 % | Tobie qui parle aux os de sa mère ; une Quenotte qui rapporte une bille. | Le pathos appuyé. |

La satire vise des cibles **universelles** (propriétaires, paperasse, prédicateurs de fin du monde, marchands de miracles), pas seulement la copropriété française. Elle est **co-écrite par des auteurs natifs ES et PT-BR**, crédités et payés, qui écrivent leurs propres gags au lieu de traduire les nôtres. Les joueurs ont aussi leurs espaces d'humour libre, modérés (chat, noms de Confrérie, cartes de visite de Creux : game design §13.4).

Différenciation avec les deux autres propositions ([SELECTION §3](../SELECTION.md)) : P1 est une satire noire (la Mort en grève), P2 un cynisme marin. P3 est **le rêve et l'absurde**.

### 3.2 Ce que PEGI 16 permet et ce que GISANT s'interdit quand même

- **Permis et utilisé** : peur et malaise (créatures inquiétantes, rêves qui dérapent), violence de combat sur des créatures fantastiques, deuil, foi perdue, exploitation d'un cadavre sacré, spéculation sur le divin, langage un peu cru chez certains PNJ (dockers, Locataires), mort de PNJ nommés.
- **Interdit par la charte** :
  - sang, organes, chair à vif, démembrement montré, gros plans de dents ou d'yeux réalistes ;
  - **textures trypophobiques** (amas de petits trous), un risque réel pour un monde de chair : règle dure du linter (§10.10) ;
  - sexualisation des personnages ou des Songes ;
  - symboles religieux réels ;
  - jeux de hasard (cohérent avec « aucune boutique », [risques juridiques](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)) ;
  - toute mise en scène d'automutilation ;
  - peau humaine ou divine visible dans les plans larges du corps du dieu (§10.12).
- **Descripteurs PEGI visés** : violence et peur ; langage grossier léger. Questionnaire Steam « contenu mature » : violence fantastique, pas de nudité.

### 3.3 L'humour, avec des exemples prêts à l'emploi

- **Les Avis de passage du Syndic** (un par semaine, sur le panneau du port) : « Il est rappelé aux Locataires qu'il est interdit de faire sécher son linge sur les cils. » ; « Le Syndic décline toute responsabilité en cas de Réveil. »
- **Les pronostics des Prédicateurs** : « 71 % que le Ventre reste fermé cette semaine. » Puis tampon **DÉMENTI** en travers de l'affiche quand les joueurs réussissent.
- **Les épitaphes** des visiteurs dévorés, composées dans une grammaire écrite à la main (sujet + verbe + complément, 3 langues) : « Ici repose un optimiste. Il croyait que la Ronce dormait. »
- **Les souvenirs absurdes du dieu**, qui nomment les Songes : sa peur des escaliers, une dent de lait, un hymne dont il a oublié la fin, l'odeur d'un premier amour, le jour où il a perdu à un jeu de billes contre un nuage.
- **Le vocabulaire immobilier appliqué au divin** : « T2 avec vue sur la luette », « charges divines comprises » (gags FR ; les co-auteurs ES et PT-BR écrivent les leurs, par exemple sur le *casero* ou le *síndico*).
- **Les absurdités du Syndic, universelles** : un formulaire pour déclarer un Réveil, en trois exemplaires ; une amende pour stationnement sur un cil.

---

## 4. Le monde : la géographie d'un corps

### 4.1 Vue d'ensemble

Le corps du Gisant est couché sur le flanc gauche, tête à l'est, dans une mer froide. Il mesure environ 140 km de la couronne aux talons. Les Locataires ne connaissent bien que la tête et le haut du thorax. Le reste s'ouvre **au calendrier de l'auteur**, quand il est prêt (v2 : jamais par un objectif mondial). Les Spasmes révèlent des fresques, des Feuillets et des noms de lieux.

```
                 LA MAIN OUVERTE (paume vers le ciel, lieu de pèlerinage)
                        |
   L'OREILLE ── L'ŒIL CLOS ── LA MÂCHOIRE (port, hub, zone gratuite)
        \           |              |
       LA BARBE (forêt chenue)   LA GORGE
                                   |
                          CÔTEBASSE (2e hub, dans les côtes)
                                   |
                     LE CŒUR ARRÊTÉ (scellé)   LE VENTRE (Spasme)
                                   |
                         LES ABYSSES (moelle, sous l'échine ; Spasme)
                                   |
                     LES TALONS (le Bout du Monde, après l'an 1)
```

Chaque région a une **mécanique de terrain unique** (au MVP, seules celles de la Mâchoire et de Côtebasse sont produites et chiffrées ; les autres arrivent avec leur région) qui s'applique à la fois aux zones sauvages, aux Antres de l'auteur et aux Creux des joueurs creusés dans cette région. Ainsi, un Creux creusé dans le Ventre n'a pas la même grammaire tactique qu'un Creux de la Barbe : la région de creusement est un choix de design pour le bâtisseur.

### 4.2 Les dix régions

#### 1. La Mâchoire : le port, le hub, la zone gratuite (niveaux 1 à 20)
- **Fiction** : la bouche du dieu, entrouverte sur la mer. Le port est construit sur la mâchoire inférieure ; les dents sont devenues des tours d'habitation ; le **marché entre les dents** (l'Étal) occupe les interstices. Le **Mur des Portes** est la face interne de la mandibule, une falaise d'os percée de milliers de portes.
- **Identité visuelle** : ivoire d'os dominant (I1 à I4), ombres bleu de veine, lumière de fin d'après-midi dorée qui entre par la bouche. Formes : verticales arrondies (dents), arches basses (palais). Le ciel de la scène est le **palais du dieu**, une voûte peinte de fresques effacées.
- **Mécanique de terrain** : **les Dents qui bougent**. Certaines cases sont des racines de dents mobiles : tous les 3 battements, elles se lèvent (obstacle, couvert) ou s'abaissent (passage), toujours télégraphiées un battement à l'avance.
- **Faune** : Quenottes, Crachins, Marchepieds (Habitudes, Tendresses).
- **Contenu** : colonne de quête Acte I, 60 Antres de l'auteur (cote 1 à 4), le Mur des Portes et ses Foyers, le Clou de Baptiste.
- **Gratuit, illimité** : c'est la Mâchoire du modèle économique (D5).

#### 2. La Barbe : la forêt chenue (niveaux 6 à 16, zone gratuite)
- **Fiction** : la barbe du dieu, devenue une forêt de poils blancs hauts comme des pins, où vivent des bûcherons de poils et des cueilleurs de pellicules-sel.
- **Identité visuelle** : blanc-ivoire et vert de bile pâle, brume, troncs fibreux et parallèles. Contre-jour permanent.
- **Mécanique de terrain** : **Poils-troncs** qui bloquent les lignes de vue ; le Puisatier et certaines Frappes lourdes les coupent (la ligne de vue s'ouvre jusqu'à la fin du combat).
- **Faune** : Marchepieds, Ronces rêvées, Mouches-à-prière.
- **Ce qu'on y trouve** : le premier boss nommé sauvage, **Le Barbier**, un Songe-souvenir du rasoir du dieu, qui rase une ligne entière de poils par Systole.

#### 3. La Gorge : la descente (niveaux 16 à 20, passage vers le payant)
- **Fiction** : le gosier, une descente en spirale vers le thorax. Courants d'air chaud, échos.
- **Identité visuelle** : cramoisi profond et encre, spirale qui sert de composition à toutes les scènes, lumière qui vient d'en bas (rare : signale le danger).
- **Mécanique de terrain** : **Déglutition** : la grille glisse d'une rangée vers le bas tous les 4 battements (tout ce qui est sur la dernière rangée sort du combat sans mourir : on « descend »).
- **Boss de fin d'Acte I** : **Le Hoquet**, voir §7.3.

#### 4. Côtebasse : la ville dans les côtes (niveaux 20 à 30, deuxième hub)
- **Fiction** : douze côtes murées et vitrées forment autant de quartiers superposés. Le Syndic y siège. La lumière n'entre que par les interstices entre les côtes, et **elle est facturée**.
- **Identité visuelle** : la grande halle voûtée par excellence (architecture gothique civile, sans iconographie religieuse). Côtes en arcs-boutants ivoire, vitraux cramoisi et or, rais de lumière découpés au couteau, intérieurs sombres d'encre. Tavernes, escaliers, coursives.
- **Mécanique de terrain** : **Rais de lumière taxée** : les cases éclairées réduisent de 1 le coût du premier sort de qui y commence sa Diastole (jamais de Souffle en plus), mais une case éclairée occupée deux battements de suite « déclenche le compteur » (une petite pénalité ou un Songe-huissier apparaît, télégraphié).
- **Contenu** : Acte II, deuxième galerie de portes (la **Galerie des Côtes**, dédiée aux Fournées), siège des Confréries, salle des Annales du Syndic (rapport économique public mensuel de D6, mis en scène).

#### 5. L'Œil Clos : le lac sous la paupière (niveaux 28 à 36)
- **Fiction** : sous la paupière fermée, un lac de larmes immobile. C'est là que le rêve « fuit » : les rêves y remontent comme des bulles. C'est aussi **l'origine du sigle œil fermé** : les Locataires marquent d'un œil clos tout ce qui vient de là.
- **Identité visuelle** : bleu de veine dominant, reflets or, cils géants en forêt renversée au plafond, bulles de rêve qui contiennent des scènes peintes (les seules images « non contraintes » du jeu, en vignettes, jamais en combat).
- **Mécanique de terrain** : **Larmes** (cases glissantes : on glisse d'une case de plus dans la direction du déplacement) et **Bulles** (une case-bulle échange T1 et T2 pour l'unité qui y entre : l'action prévue au premier temps passe au second).
- **Contenu** : Acte III, la quête des Portes endormies, la Nourrice.

#### 6. L'Oreille : la Conque (niveaux 30 à 38)
- **Fiction** : l'oreille du dieu, une conque géante qui entend tout ce qui se dit dans le monde. Les Embaumeurs y chuchotent leurs prières ; les Prédicateurs y crient leurs pronostics.
- **Identité visuelle** : spirales nacrées ivoire et or, cartilage traité comme des orgues, lumière diffuse sans ombres.
- **Mécanique de terrain** : **Résonance** : les Effets de zone se propagent d'une case supplémentaire le long des spirales ; les pings y ont une portée doublée.
- **Spécificité audio** : chaque Creux de l'Oreille a une **signature musicale** générée par la position des pièces (musique en code, §12).

#### 7. La Main Ouverte : la paume tournée vers le ciel (niveaux 25 à 40, événements)
- **Fiction** : le bras droit est resté levé, la main ouverte vers le ciel. On y monte en pèlerinage. Les lignes de la main sont des vallées.
- **Identité visuelle** : or de relique et ivoire au soleil, ciel immense, très peu de cramoisi. C'est la région la plus lumineuse du jeu : un repos visuel volontaire.
- **Mécanique de terrain** : **Lignes de la main** : couloirs qui doublent la portée des déplacements en ligne droite mais interdisent de changer de direction pendant le déplacement.
- **Contenu** : le **Panthéon** (les meilleurs Creux mensuels y deviennent des donjons permanents, chacun sur une ligne de la main, avec un petit gisant de pierre à l'effigie du bâtisseur), les **Nuits du Gisant** (tournoi asynchrone), les grands événements.

#### 8. Le Ventre (calendrier de l'auteur ; niveaux 32 à 40)
- **Fiction** : l'abdomen, une suite de nefs souterraines où le rêve digère. Lacs d'acide doré, voûtes plissées.
- **Identité visuelle** : vert de bile et or sale, encre profonde, lumière qui monte des lacs. Formes plissées, organiques mais **architecturales** (plis de tissu, drapés de pierre, jamais d'intestins reconnaissables : test sur image fixe obligatoire).
- **Mécanique de terrain** : **Péristaltisme** (une rangée entière se décale d'une case latéralement à chaque Systole, telle une vague) et **Montée d'acide** (le niveau monte d'une rangée tous les 5 battements, télégraphié).
- **Ouverture** : au calendrier de l'auteur avec l'Acte III (cible interne : accès anticipé + 4 mois). Le Spasme « Gargouillis » en fait seulement entendre les grondements.

#### 9. Les Abysses (calendrier de l'auteur ; boss nommés, groupes humains ou escouade solo)
- **Fiction** : sous l'échine, la moelle du dieu, une nuit lumineuse. Les grands Cauchemars y dorment.
- **Identité visuelle** : encre presque totale, moelle luminescente bleu de veine et or, silhouettes immenses à contre-jour. Le seul endroit où le fond peint est presque noir, d'où une couche tactique encore plus contrastée.
- **Mécanique de terrain** : **Pulsation de moelle** : tous les 3 battements, les cases de moelle projettent une Poussée télégraphiée d'une case. (La « Pénombre » de la v1, qui cachait des cases, est retirée : elle contredisait l'intention lisible.)
- **Boss nommés** (Graal des Osselets, D7) : Celui-Qui-Tombe, la Mère-Dent, le Premier Cauchemar (§7.3).

#### 10. Le Cœur Arrêté (scellé au lancement)
- **Fiction** : au centre du thorax, derrière Côtebasse, une chambre fermée. On entend le Cœur battre pendant les combats, de plus en plus fort selon la Profondeur. Personne n'y est jamais entré.
- **Rôle** : sommet de la saga, ouvert au calendrier de l'auteur après la 1.0. La somme mondiale des battements est affichée comme une jauge de fête, sans pouvoir d'ouverture.
- **Identité visuelle (réservée)** : la seule région où le cramoisi pourra dominer.

**Réservées pour plus tard** : les Talons (le Bout du Monde), le Bras gauche enseveli, le Nombril (un puits sans fond).

### 4.3 Où sont les Creux, physiquement

- **Le Mur des Portes** (Mâchoire) : la paroi interne de la mandibule, percée de portes en bois de toutes tailles. Chaque porte est **un Creux réel** d'un joueur. Au-dessus de chaque porte, une plaque d'émail tracée par le code : sigle main, cote certifiée (1 à 10), taux de réussite, durée estimée, drapeau de langue du bâtisseur, marque « premier passage ». **Les portes populaires deviennent des lieux de foule** : file visible, encouragements, emotes.
- **Les Foyers** : quand un combat est en cours derrière une porte, la porte **pulse** au rythme du battement (lueur cramoisie en Systole, bleue en Diastole). On peut le rejoindre au battement suivant.
- **La Galerie des Côtes** (Côtebasse) : portes des Fournées et des Confréries (Grands Creux).
- **Les Lignes de la Main** : Panthéon.
- **Les portes sauvages** : les Antres de l'auteur (100 à l'accès anticipé, 300 à la 1.0) sont aussi des portes, mais dispersées dans les régions sauvages et marquées du sigle main avec la signature de l'auteur. On les découvre en explorant.

À l'intérieur, un Creux est creusé dans la chair de la région choisie : il en hérite la palette, la mécanique de terrain et l'ambiance sonore.

---

## 5. Factions et peuples

### 5.1 Les six factions

Aucune faction n'impose de JcJ ou de camp exclusif (le JcJ forcé est une faute symbolique, [§2.3 du document maître](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). Le joueur gagne de la **Faveur** auprès de chacune par ses quêtes. La Faveur débloque des cosmétiques, des décors de Creux et des Feuillets, jamais de puissance.

| Faction | Qui | Ce qu'elle veut | Rôle en jeu | Signe visuel |
|---|---|---|---|---|
| **Le Syndic de la Copropriété du Gisant** | Gestionnaires, huissiers, géomètres. Siège à Côtebasse. | Que tout soit cadastré, facturé, en règle. | Donne les Avis de passage, tient l'Étal (règles du marché, séquestre, ordres PNJ), publie les Annales mensuelles. Humour. | Plaques d'émail, toises, cachets de cire cramoisie |
| **Les Embaumeurs** | Descendants des fidèles. Veillent le corps, lavent les dents, chantent à l'Oreille. | Qu'on respecte le corps ; que l'on creuse moins. | Quêtes de respect (réparer ce qu'on a abîmé), gardiens des Feuillets anciens. Ambivalents envers les joueurs. | Robes ivoire, mains bandées d'or, encens |
| **Les Prédicateurs du Réveil** | Prophètes de carrefour, crieurs. | Que le dieu se réveille, quitte à ce que tout disparaisse. | Annoncent les Spasmes 7 jours avant, publient le **pronostic public**, se font **DÉMENTIR**. | Cloches à main, affiches tamponnées |
| **Le Collège des Anatomistes** | Savants graveurs. Cataloguent tout. | Tout nommer, tout dessiner, tout classer. | Tiennent le **Bestiaire canonique** (noms donnés par les premiers capteurs), le **Grimoire des Accords** (noms donnés par les premiers groupes), et la **Fiche de fabrication** de chaque chose (le sigle, en fiction, est leur tampon). | Planches gravées, burins, loupes |
| **Les Confréries** | Les guildes de joueurs. | Ce que leurs membres décident. | Grands Creux de Confrérie, vitrines, bannières (composées à partir de pièces héraldiques dessinées par le code, jamais d'image téléversée). | Bannières héraldiques |
| **La Berceuse** | Secte des Dormeurs, menée par la Nourrice. | Que le dieu dorme à jamais, donc que plus personne ne se batte dans sa chair. | Antagoniste de la colonne de quête (Actes II et III), responsables des Portes endormies. | Voiles bleus, berceaux, comptines |

### 5.2 Les trois Rives (origines des Locataires)

À la création du personnage, on choisit sa **Rive d'origine**. Elle change l'allure (tenue de départ, motifs, coiffes) et quelques lignes de dialogue, **jamais les statistiques**. Les Rives ne correspondent à aucun pays réel, ni à aucune des trois langues du jeu.

| Rive | Culture | Motifs visuels | Ce qu'elle apporte |
|---|---|---|---|
| **Les Salants** | Marins et sauniers, arrivés les premiers. Pragmatiques, superstitieux. | Toiles cirées, nœuds, sel en cristaux, bleu de veine | Une emote « jeter du sel » contre le mauvais sort |
| **Les Cloutiers** | Charpentiers, forgerons de clous, bâtisseurs. Héritiers de Baptiste Premier-Clou. | Tabliers, clous en couronne, ivoire et or | Une emote « planter un clou » (on la voit beaucoup au Mur des Portes) |
| **Les Lanterniers** | Gens de la nuit, lanterniers, guetteurs. | Bonnets, lanternes, cramoisi sombre | Une emote « garder la lampe » (les Foyers) |

### 5.3 La création de personnage, en bref

- 4 classes ; **2 gabarits par classe** (A et B, pas genrés dans l'interface), qui changent réellement la silhouette (hauteur, carrure) tout en restant reconnaissables comme la même classe.
- **Rampe de carnations Locataires** distincte de la chair du dieu (§10.3) : les personnages ne se fondent jamais dans le décor.
- Coiffes, visage (8 variantes), Rive, couleur d'accent de tenue (parmi 6 teintes de palette).
- Tout est **assemblé par pièces** (§11.3) : la création de personnage ne génère jamais d'image en direct (aucune génération côté joueur).

---

## 6. Personnages clés

Aucun personnage ne parle avec une voix synthétique. Tous ont des « cris » enregistrés par des humains (§12.3). Tous les noms seront relus par des natifs ES et PT-BR, qui pourront proposer un équivalent localisé (les noms parlants comme « Quenotte » doivent fonctionner dans chaque langue).

| Personnage | Faction | Rôle | Silhouette (à 64 px) | Ce qu'on retient |
|---|---|---|---|---|
| **Le Gisant** | — | Le monde lui-même. | Jamais montré en entier. On voit un profil de montagne, une paupière, une main. | Son battement, qu'on entend dans chaque combat. |
| **Nini Quenotte** | Syndic (passeuse) | Guide du tutoriel. Arracheuse de dents de métier : c'est elle qui « ouvre » les portes du Mur (une dent arrachée = une porte). | Petite, énorme pince sur l'épaule, tablier taché d'or. | « Ouvre grand. » Elle traite le Mur des Portes comme une dentition. |
| **Maître Anselme Toisé** | Syndic | Syndic en chef. Mesure tout avec une toise plus grande que lui. | Très grand, très mince, toise verticale, haut-de-forme en os. | Il n'est jamais méchant : juste parfaitement réglementaire. Ses Avis de passage sont la rubrique comique hebdomadaire. |
| **Mère Myrrhe** | Embaumeurs | Dernière grande prêtresse. Confie les quêtes de respect et les Feuillets anciens. | Voile ivoire jusqu'au sol, mains bandées d'or. | Elle vous reproche chaque Creux, puis vous demande de l'aide. |
| **Frère Tocsin** | Prédicateurs | Annonce les Spasmes, publie les pronostics. | Silhouette en cloche (manteau évasé), cloche à main au bout d'un bras levé. | Il a toujours tort sur la date, jamais sur le fond. Collection d'affiches DÉMENTIES dans son dos. |
| **Ilario Burin** | Collège des Anatomistes | Graveur du Bestiaire. Inscrit le nom de chaque mutation et de chaque Accord. | Voûté sur une planche, loupe énorme vissée à l'œil. | Il « valide par simulation » : en fiction, il rejoue l'Accord cent fois sur sa planche. |
| **Baptiste Premier-Clou** | Légende | Le premier Locataire. Son Creux est le dernier de la colonne de quête (niveau 40). | Statue au port : un homme qui tient un clou plus grand que lui. | On découvre à la fin que son Creux est vide : il n'y a mis que des Consignes. |
| **La Nourrice** | La Berceuse | Antagoniste. Chante pour que le dieu dorme. Endort des Creux entiers. | Silhouette ample, berceau d'os porté sur le ventre, voile bleu. | Sa thèse est séduisante : « Laissez-le dormir. Tout ce que vous aimez est dans son rêve. » |
| **Odile Sansommeil** | — (héroïne Insomniaque) | Visage des Insomniaques dans le key art et la quête. N'a pas dormi depuis onze ans. | Longiligne, **bonnet de nuit** à pompon-lanterne (jamais de capuche), cernes peints en bleu, chemise de nuit sous un manteau de veilleur. | Elle voit les rêves du dieu comme des intentions : elle déplace les choses d'un temps. |
| **Tobie Étai** | — (héros Échafaudeur) | Visage des Échafaudeurs. Il a monté son échafaudage avec les os de sa mère, qui fut la meilleure charpentière du port. | Massif, échafaudage de perches et d'os sur le dos plus haut que sa tête, maillet à la ceinture. | Il parle à l'échafaudage. L'échafaudage, parfois, répond par un craquement. |
| **Vieille Bêche** | Mentor Puisatier | Maîtresse des Puisatiers. | Courbée, tarière tenue à deux mains, chapeau en tuile. | « Un trou, c'est une phrase. Il faut savoir où mettre le point. » |
| **Capitaine Amarre** | Mentor Harponneuse | Ancienne baleinière des Salants, chasse les Songes depuis les quais. | Petite et sèche, harpon deux fois plus grand qu'elle, chaîne enroulée sur l'épaule. | « On ne vise pas où il est. On vise où il sera. » |

---

## 7. Classes, sorts et bestiaire

### 7.1 Les quatre classes : silhouette, pose, animation d'attente (v2)

Demande précise des joueurs : **une pose, une animation d'attente et une silhouette propres à chaque classe**, équipement visible ([L10](../../etude/00-synthese/SECRETS-DU-SUCCES.md)). Proportions : **tête = 1/4,5 de la hauteur** (adulte stylisé ; la valeur des prompts est alignée). Outils **surdimensionnés** pour porter la silhouette.

**Interdit d'archétypes** (game design §7) : ni masque à bec ni médecin de peste, ni croisé ni chasuble, ni pilleur de tombes ni fossoyeur, ni nonne ni moine, ni robe de mage étoilée, ni capuche d'assassin. Les feuilles de la v1 (concept art 02 à 05) sont **caduques** sur ce point et doivent être refaites.

| Classe | Rôle | Silhouette | Pose de garde | Animation d'attente (3 à 5 s, boucle) | Accent vif (palette) | Équipement visible |
|---|---|---|---|---|---|---|
| **Puisatier** | Modifie le terrain | Triangle évasé : treuil à manivelle sur le dos, tarière démesurée à l'épaule | Tarière plantée en vrille dans le sol | Donne deux tours de manivelle, écoute la chair qui grince | Ocre I3 + or O2 | Casque de cuir à visière, corde en bandoulière, bottes cloutées |
| **Harponneuse** | Dégâts à distance spectaculaires | Diagonale : harpon plus long qu'elle, tambour de chaîne à la hanche | Harpon pointé, pied arrière ancré | Fait tourner la chaîne, la rattrape d'un geste sec | Cramoisi vif C2 sur le ciré | Ciré à col montant, bottes de pont, crochets |
| **Échafaudeur** | S'interpose, bâtit des murs d'os | Rectangle haut : échafaudage de perches et d'os sanglé dans le dos | De face, maillet levé, l'autre bras écarté | Resserre un nœud de l'échafaudage, tape un clou | Or O2 sur clous et ferrures | Gilet matelassé clouté, maillet, Ossements accrochés aux perches |
| **Insomniaque** | Déplace d'un temps les intentions ennemies | Ligne verticale : lanterne au bout d'une perche, bonnet de nuit à lanterne | Lanterne levée, l'autre main en visière | Bâille, se force à rouvrir grand les yeux ; la lanterne oscille | Bleu de veine vif V2 | Bonnet de nuit (jamais de capuche), chemise sous manteau de guetteur, pantoufles ferrées |

Test de silhouette obligatoire : les 4 classes × 2 gabarits, en noir plein à 48 px, reconnues à **95 %** par un panel de 20 personnes et à **≥ 98 %** par le classifieur du linter, **et** distance minimale à un corpus de silhouettes de classes de jeux connus (dont les jeux de donjon gothiques) : au-dessus du seuil de similarité, refonte.

### 7.2 Langage visuel des sorts

Les sorts, leurs coûts et leurs effets sont **canoniques dans le game design (§7)** ; cette partie ne fixe que leur langage visuel. Règle commune : un effet de Systole dure au plus 600 ms, garde la couleur d'accent de la classe dans le Rêve, et laisse toujours la lecture au Tracé (couleurs de signal).

| Classe | Signature visuelle | Exemple |
|---|---|---|
| Puisatier | La chair s'ouvre en spirale de forage ; poussière d'os ocre | *Creuser* : vrille, puis fosse à bord net |
| Harponneuse | Trait de chaîne tendu, gerbe d'écume cramoisie à l'impact | *Tir de baleinier* : un trait qui traverse toute la salle |
| Échafaudeur | Perches et os qui se montent en trois images | *Os-bouclier* : un étai d'os jaillit du sol |
| Insomniaque | Fantôme d'intention qui glisse d'un temps (plein → pointillé) | *Contretemps* : l'icône de l'intention se décale sous les yeux de tous |

**Accords** : quand deux actions forment un Accord, leurs deux couleurs d'accent se tressent un instant avant le nom imprimé en or. Exemple d'Accord caché : Fosse + Poussée de l'Échafaudeur + Harpon sur la même cible au même temps : la cible tombe dans la fosse et entraîne celle qui lui est enchaînée. Le nom est choisi par les découvreurs dans une grammaire écrite à la main dans les langues du jeu.

### 7.3 Le bestiaire : les six Humeurs du rêve

Les 60 familles de Songes sont réparties en **six Humeurs**, selon la nature du souvenir dont elles sont nées. **Chaque Humeur correspond à une teinte de la palette, à un langage de formes et à un rôle tactique.** L'Humeur fixe la teinte d'accent, la forme et le comportement ; le modèle ne fournit que la chair.

| Humeur | Souvenirs | Accent | Langage de formes | Rôle tactique | Familles au MVP / au total |
|---|---|---|---|---|---|
| **Peurs** | Phobies, cauchemars d'enfance | Bleu de veine | Angles pointus, asymétrie, membres trop longs | Contrôle, recul forcé, zones interdites | 5 / 10 |
| **Tendresses** | Affections, premiers amours, doudous | Cramoisi rosé (C0, C1) | Rondeurs, formes enveloppantes | Soin, attraction, liens | 5 / 10 |
| **Hontes** | Gênes, secrets, fautes | Vert de bile | Formes tassées, recroquevillées, cachées (jamais un corps humain nu) | Poison, dissimulation, malus | 5 / 10 |
| **Gloires** | Victoires, chants, fiertés | Or de relique | Verticales, symétrie, couronnes, rayons | Renforts, puissance, protection d'alliés | 5 / 10 |
| **Habitudes** | Gestes répétés, routines, objets familiers | Ivoire d'os | Modules répétés, motifs en série | Terrain, répétition, invocations | 5 / 10 |
| **Oublis** | Ce que le dieu a perdu : noms, fins de chansons | Encre | Formes trouées, incomplètes, pièces manquantes | Silence, effacement, vol de ressource | 5 / 10 |

**Fiches (vue générée depuis `packages/content` ; rangs, capacités et nombres : game design §8.2).** La chance de capture dépend du **rang** (game design §8.3) ; la pitié de variante rare est de **60 tentatives** sur la famille, pour toutes les familles. Aucune rareté n'est plafonnée dans le monde.

| # | Songe | Humeur | Rang | Souvenir d'origine | Région | Silhouette (taille) | Comportement télégraphié | Consigne typique en défense | Variante rare |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **La Ronce rêvée** | Habitudes | 2 | Le roncier du jardin où il se cachait enfant | Barbe, Mâchoire | Buisson de tiges en spirale, une seule fleur cramoisie (M) | *Enraciner* : immobilise l'intrus adjacent 1 temps | « Si un intrus est à 2 cases du Cœur, place-toi devant lui » | **Ronce d'hiver** (tiges de givre, ralentit en plus) |
| 2 | **Le Marchepied** | Peurs | 3 | Sa peur des escaliers | Barbe, Côtebasse | Corps en marches d'escalier, petites jambes affolées (M) | *Dégringolade* : ligne de 3, Poussée 2 | « Si un intrus est aligné sous moi, dégringole » | **Colimaçon** (poussée en spirale qui oblige à tourner) |
| 3 | **La Quenotte** | Tendresses | 1 | Sa première dent de lait | Mâchoire | Petite dent sur pattes, en essaim (S) | Mord en T1 ; *Repousse* : renaît sur sa case après 2 battements sauf si la case est comblée | « Si un intrus bouge, suis-le » | **Quenotte dorée** (repousse en 1 battement) |
| 4 | **Le Refrain** | Gloires | 5 | Un chant dont il a oublié la fin | Oreille, Côtebasse | Chœur en forme de livre ouvert, bouches en verre coloré, **sans aucun motif de croix** (M) | *Ritournelle* : battements pairs, +25 % de dégâts aux Songes à ≤ 3 cases ; ondes visibles au sol dès la Diastole | « Reste derrière les autres » | **Refrain inachevé** (s'interrompt et étourdit tout le monde) |
| 5 | **Le Doux-Leurre** | Tendresses | 2 | L'odeur de son premier amour | Œil Clos | Fleur-lanterne penchée, pétales comme des cils (M) | Attire d'une case vers lui l'intrus le plus proche en T1 | « Si un intrus est plus près du Cœur que moi, attire-le » | **Leurre fané** (attire de 2 cases mais seulement ses alliés) |
| 6 | **Le Remords** | Hontes | 3 | Une parole qu'il regrette | Côtebasse, Ventre | **Rocher drapé d'un tissu lourd**, sans visage ni membres humains (L, 2×2) | *Hanter* : suit l'intrus le plus blessé, +30 % de dégâts contre lui | « Poursuis le plus blessé » | **Remords tenace** (garde sa cible 2 battements de plus) |
| 7 | **Le Cal** | Habitudes | 3 | Le cal de sa main à force de tenir le ciel | Main Ouverte | Bloc corné, carapace en strates (M) | Chaque Frappe reçue de face réduit les suivantes de 10 % ; vulnérable de dos | « Si un intrus est de mon côté, tourne-toi vers lui » | **Cal d'or** (renvoie 10 %) |
| 8 | **Le Crachin** | Hontes | 1 | Une fois où il a postillonné en parlant | Mâchoire, Gorge | Petite gargouille ronde, bouche immense (S) | Crache à 3-5 cases en T2 ; la case touchée devient glissante | « Si un intrus est en ligne droite, tire » | **Crachin d'encre** (la case touchée bloque la vue) |
| 9 | **Le Mot-Oublié** | Oublis | 4 | Un mot qu'il n'a jamais retrouvé | Œil Clos, Oreille | Glyphe flottant, troué, sans lettre lisible (S) | En T1, « oublie » un sort de l'intrus ciblé pour 1 battement | « Si un intrus prépare une action lourde, fais-la oublier » | **Nom perdu** (fait oublier 2 sorts) |
| 10 | **La Mouche-à-vœux** | Oublis | 2 | Les vœux qu'il n'a pas eu le temps d'exaucer | Barbe, Oreille | Nuée de petites mains ailées (S, essaim) | Vole 1 Souffle à l'intrus adjacent en T1 | « Si un intrus a 4 Souffle ou plus, vole-le » | **Mouche exaucée** (rend le Souffle volé à un allié) |
| 11 | **Le Lendemain** | Peurs | 4 | Sa peur du jour d'après | Œil Clos | Silhouette d'ombre très étirée, toujours un pas derrière (M) | **Agit toujours en T2** ; retarde d'un temps l'effet d'un intrus | « Si un intrus utilise un effet, retarde-le » | **Surlendemain** (retarde de 2 temps) |
| 12 | **La Chandelière** | Gloires | 2 | La petite lumière qu'on laissait allumée pour lui | Abysses, Œil Clos | Bougie à pattes de héron, flamme en anneau (jamais en auréole) (S) | Éclaire 3×3 ; en T2, +1 portée aux Songes éclairés | « Si un intrus est à 3 cases, éclaire-le » | **Chandelière noire** |
| 13 | **Le Grelot** | Peurs | 1 | La fièvre d'un hiver d'enfance | Partout pendant le Spasme Fièvre | Petite boule tremblante couverte de clochettes (S) | Brûle les cases adjacentes en Systole | « Si un intrus est adjacent, tremble » | **Grelot de glace** |
| 14 | **Le Hoquet** | Habitudes | Boss | Un hoquet qui a duré trois jours | Gorge (boss d'Acte I) | Grand sac d'air à anneaux (3×3) | Tous les 3 battements, pousse tous les combattants d'une case vers la gauche (onde télégraphiée) | — | Non capturable ; ses Hoquetons le sont |
| 15 | **La Cicatrice** | Hontes | 4 | La blessure de la Chute | Ventre | Long ruban couturé qui serpente sur 4 cases (L) | Se scinde en deux à mi-vie ; chaque moitié agit sur un temps différent | « Si je suis coupée, que chaque moitié protège une porte » | **Cicatrice dorée** |
| 16 | **Le Billard** | Gloires | 4 | Le jour où il a perdu aux billes contre un nuage | Main Ouverte | Bille énorme de nacre, yeux peints (M) | En Systole, roule en ligne droite jusqu'à un obstacle et pousse tout sur son passage | « Si deux intrus sont alignés, roule » | **Bille de nuage** |

Les familles du game design absentes de ce tableau (Acouphène, Vitrailleuse, Clepsydre, Gloutonne, Premier Amour, Vertèbre errante, Paupière) suivent les mêmes règles de forme par Humeur.

**Boss nommés des Abysses** (groupes humains, ou escouade solo avec pitié deux fois plus longue ; durée 10 à 15 min, au moins N battements même contre une équipe optimisée ; table de butin publique, Osselets jamais sous 1 % sans pitié, D7) :
- **Celui-Qui-Tombe** : le souvenir de la Chute elle-même. L'arène est une colonne verticale de 7 × 15 ; à chaque Systole, la rangée du haut s'effondre. On combat en descendant. Signature visuelle : une silhouette immense, bras écartés, qui tombe éternellement en arrière-plan. Osselet : *le Clou de la Chute*.
- **La Mère-Dent** : la reine des Quenottes, une mâchoire de nacre qui pond des dents. Elle « se referme » sur une zone de 3 × 3 tous les 4 battements, télégraphié deux battements à l'avance. Osselet : *la Couronne de lait*.
- **Le Premier Cauchemar** : le tout premier rêve du dieu après la Chute. Il n'a pas de forme fixe : à chaque phase, il emprunte le comportement d'une Humeur. Il **lit la méta** (idée 6.8) : sa phase la plus fréquente est celle qui punit l'Accord le plus utilisé du mois précédent, et l'auteur publie ce choix. Osselet : *la Paupière*.

**Le Bestiaire canonique** : quand des joueurs capturent une **mutation inédite** (combinaison de parties jamais vue, §11.3), les **10 premiers groupes** de la semaine sont gravés et la nomment pour tout le monde à partir d'une grammaire de syllabes écrite à la main dans les 3 langues. Ilario Burin la grave au Bestiaire, avec le nom des découvreurs. Le **portrait** de la mutation, lui, est un rêve : il est composé à partir des parties déjà générées et validées, jamais d'une nouvelle génération à la volée.

**Les Rêvés** (compagnons, D4) : jusqu'à 2 Songes capturés suivent le joueur seul. Repère visuel : un petit **halo en forme d'œil fermé** au-dessus de leur tête en combat, et un contour légèrement plus fin que celui des humains. En mode Consigne, ils suivent leurs Consignes sans lire la télégraphie ; en mode escouade, le joueur les pilote lui-même. Dans les deux cas, ils n'activent que des Accords mineurs.

---

## 8. Narration

### 8.1 Principes

- **La moitié du contenu est écrite à la main** : colonne de quête (niveaux 1 à 40), régions sauvages, boss nommés ([réponse à la faille « puzzle sans aventure », SELECTION §4](../SELECTION.md)). L'autre moitié, ce sont les Creux des joueurs.
- **Aucun texte généré face au joueur.** L'auteur écrit. Les agents relisent la cohérence, vérifient le lexique et préparent des brouillons de traduction ; des natifs ES et PT-BR réécrivent et sont crédités. La Fiche de fabrication d'un texte l'indique.
- **Volume réaliste** pour un auteur seul : environ 35 000 mots FR au MVP (60 quêtes × ~300 mots, 60 fiches de bestiaire × ~80 mots, 26 Feuillets × ~150 mots, signalétique et Avis de passage). À ~1 500 mots par semaine, cela représente environ 24 semaines d'écriture en parallèle du développement.
- **Une quête = un combat qui change quelque chose** : chaque quête de la colonne a au moins une **contrainte tactique inédite** (escorte, obstruction, survie, terrain qui bouge), jamais « tue 10 Quenottes ».

### 8.2 La colonne vertébrale en trois actes et un épilogue (structure canonique : game design §10.5)

**Acte I, « L'État des lieux » (la Mâchoire, la Barbe, la Gorge ; niveaux 1 à 20 ; gratuit ; accès anticipé)**

| Quête | Niveau | Donneur | Ce qu'on fait | Contrainte tactique | Récompense |
|---|---:|---|---|---|---|
| **Les clés** | 1 | Nini Quenotte | Débarquer, premier combat en moins de 2 min contre une Quenotte dans une gencive, première capture. Le Creux vient plus tard dans la première heure. | Un seul temps au premier combat ; T2 introduit au deuxième. | Premier Rêvé |
| **Le Mur des Portes** | 3 | Nini Quenotte | Traverser son premier **vrai** Creux de joueur (cote 1), puis creuser sa première salle. | Déduire une Consigne ennemie en la voyant se répéter. | Accès au Mur, Creux en Profondeur 1 |
| **La dent qui bouge** | 6 | Un locataire de la tour-dent n° 14 | Une tour-dent se déchausse ; défendre les habitants pendant qu'on la cale. | Terrain mobile (Dents qui bougent) ; tenir 6 battements. | Décor de Creux « dent étayée » |
| **Le Barbier** | 12 | Bûcherons de la Barbe | Vaincre le souvenir du rasoir qui tond la forêt. | Une ligne de Poils-troncs disparaît par Systole ; couverts de plus en plus rares. | Osselet de socle, objet nommé *la Toise du Barbier* (table publique) |
| **Avis de passage** | 15 | Maître Toisé | Un huissier du Syndic vient mesurer votre Creux. Il ne faut **pas** le blesser, seulement l'empêcher d'atteindre votre Cœur pendant 5 battements. | Obstruction pure : huissiers invulnérables, on pousse, on bloque, on creuse. | Dérogation (+1 emplacement de décor) et le premier fou rire |
| **Le Hoquet** | 20 | Frère Tocsin | Le Prédicateur annonce que le Hoquet de la Gorge « annonce la fin ». Le vaincre pour descendre vers le thorax. | Boss : poussée collective télégraphiée tous les 3 battements. | Fin complète de l'acte ; passage vers Côtebasse |

**Acte II, « La Lumière facturée » (Côtebasse, la Main Ouverte ; niveaux 20 à 30 ; accès anticipé)**
- **La côte n° 7** : une famille ne peut plus payer la lumière ; son quartier s'éteint. On découvre que la taxe finance... l'entretien du Mur des Portes. Pas de méchant simple.
- **Les Embaumeurs en colère** : Mère Myrrhe exige qu'on rebouche les Creux abandonnés. On visite trois Creux de joueurs **inactifs depuis 60 jours** (toujours jouables, jamais supprimés) et on les « veille ». Le monde garde la mémoire des absents.
- **La première Porte endormie** : une porte du Mur a cessé de pulser. Son Creux est plongé dans un sommeil chanté ; plus personne n'y entre, son bâtisseur ne peut plus rien y changer. La Berceuse entre en scène.
- **Le pèlerinage de la Main** (niveau 28) : monter à la paume, découvrir le Panthéon et les statues couchées des meilleurs bâtisseurs.
- **Le Refrain sans bouche** (niveau 30, boss de fin d'acte) : un Refrain colossal dont le chant dicte l'ordre des intentions ; on le fait taire en lui volant ses temps forts.

**Acte III, « Ce que rêve le dieu » (l'Œil Clos, l'Oreille, le Ventre ; niveaux 30 à 40 ; au calendrier de l'auteur)**
- **Sous la paupière** : entrer dans le lac de larmes ; les bulles de rêve montrent des fragments de la vie du dieu (Feuillets illustrés, sigle œil fermé).
- **Les Portes endormies** : la Nourrice a endormi dix Creux du Mur. Pour les réveiller, il faut les retrouver en **lisant les signes de vie du Mur** : replays récents, Murmures de salut, lanternes des bâtisseurs présents, files devant les portes. Le joueur apprend à lire la vie sociale du monde, pas à traquer la machine.
- **La Berceuse** : combat contre la Nourrice dans une salle où les intentions ennemies sont **chantées** (télégraphie sonore en plus de visuelle) ; l'Insomniaque y est roi.
- **Le premier clou** (niveau 40) : on entre enfin dans le Creux de Baptiste Premier-Clou, le tout premier Antre de l'auteur. Il est presque vide : quelques Songes, et des Consignes d'une élégance folle. Dernière ligne de la colonne : « Il n'y a rien à cacher au fond d'un Creux. Il y a quelqu'un. »

**Épilogue, « Les Abysses »** (niveau 40, au calendrier de l'auteur) : trois boss nommés à l'ouverture, un de plus par saison.

### 8.3 Les Spasmes : l'événement de quinzaine (douze premiers, liste canonique)

Chaque Spasme est annoncé **7 jours avant** par Frère Tocsin, avec un **pronostic public** et un objectif coopératif mondial **normalisé par humain actif** (même difficulté à 300 et à 30 000 joueurs) et **jamais punitif**. Le mutateur traverse tous les Creux. Chaque Spasme révèle un **Feuillet** (texte de l'auteur + illustration rêvée). **Un Spasme n'ouvre jamais de région ni de niveau** : il révèle des fresques, des Feuillets, des toponymes, une vague d'Accords cachés ou des cosmétiques. Cadence : **toutes les deux semaines**, mutateurs réutilisables d'une saison à l'autre ; temps d'auteur réel estimé à 30-45 min par Spasme (choix, Feuillet de 150 mots, relecture).

| # | Spasme | Mutateur (dans tous les Creux et zones) | Objectif (par Locataire actif) | Ce qui se révèle si réussi | Pronostic initial |
|---:|---|---|---|---|---|
| 1 | **Fièvre** | Tous les 3 battements, 4 cases (graine visible) deviennent Écume brûlante 1 battement, télégraphiées ; des Grelots apparaissent | 40 battements | Fresque des Gencives, toponymes | « 64 % que la fièvre retombe seule » |
| 2 | **Crampe** | Tous les 4 battements, la grille se contracte d'une rangée sur un bord annoncé | 3 Creux de cote ≥ 3 traversés | Décor « crampe » pour les Creux | « 58 % que la crampe dure » |
| 3 | **Hoquet** | Tous les 3 battements, toutes les unités poussées d'une case dans une direction annoncée | 2 Accords différents | Vague d'Accords cachés | « 77 % que le Grimoire reste muet » |
| 4 | **Frisson** | Lignes de vue limitées à 5 cases | 1 visite d'un Creux d'une autre langue | Signalétique du Mur enrichie | « 69 % que les Rives restent chacune chez soi » |
| 5 | **Bâillement** | Diastole +10 s ; Effets de T2 +10 % | 1 Creux re-certifié ou 3 Creux visités | Décors « oreillers » | « 52 % » |
| 6 | **Gargouillis** | Péristaltisme : une rangée glisse latéralement à chaque Systole, télégraphiée | 40 battements | Fresque et Feuillet du Ventre (grondements, pas d'ouverture) | « 71 % que la fresque reste muette » |
| 7 | **Larme** | Cases glissantes aléatoires télégraphiées | 3 captures de Tendresses | Rive de l'Œil Clos en lore | « 61 % » |
| 8 | **Démangeaison** | Songes +1 Pas | 1 Creux d'un joueur de moins de 14 jours visité | Galerie des Nouveaux au Mur | « 66 % que les nouveaux restent seuls » |
| 9 | **Rêve lucide** | Les défenseurs montrent aussi leur **Présage** du battement suivant (zone grisée, sans temps) | 1 Creux de cote ≥ 6 réussi | Famille des Lucides (lore et cosmétique) | « 55 % » |
| 10 | **Insomnie** | Pas de capture ; +50 % de Loyers | 1 salle ajoutée à un Grand Creux (ou 1 Creux amélioré) | Bannières de Confrérie animées | « 73 % » |
| 11 | **Murmure** | Les pings portent deux fois plus loin ; les intentions sont aussi chuchotées (son) | 2 combats en groupe humain | Quartier des Échos (lore) | « 68 % » |
| 12 | **Le Grand Battement** | Le Cœur bat deux fois par tour : un troisième temps bref (Effets seulement) | 60 battements | Feuillet majeur, jauge du Cœur | « 81 % que le Cœur reste muet » |

Règle de sécurité : un Spasme ne change **jamais** l'équilibrage des classes (préavis de 2 semaines pour tout équilibrage, jamais collé à une promotion). Un mutateur trop punitif est retiré en moins de 24 h, avec message.

### 8.4 L'histoire écrite par les joueurs

GISANT est un monde où **les joueurs écrivent les noms**, et où l'auteur écrit la grammaire. **Ce qui est gravé à jamais** passe par des grammaires écrites à la main dans les langues du jeu. **Ce qui est éphémère** (chat, cartes de visite de Creux, noms de Confrérie relus) est libre et modéré.

| Mécanisme | Ce que le joueur écrit | Où ça reste | Garde-fou |
|---|---|---|---|
| **Grimoire des Accords** | Le nom d'un Accord inédit, choisi par les 10 premiers groupes de la semaine qui le déclenchent (comptes anciens au palier de confiance) | Gravé au Grimoire, visible en combat au déclenchement | Grammaire de mots ; validation par simulation avant gravure |
| **Bestiaire canonique** | Le nom d'une mutation inédite | Bestiaire, avec le nom du capteur | Grammaire de syllabes ; liste de blocage trilingue |
| **Panthéon** | Un Creux entier | Ligne de la Main, petit gisant à l'effigie du bâtisseur, à jamais | Concours mensuel classé par réussite × votes uniques × simulation |
| **Épitaphes** | Une phrase composée de blocs | Au Mur, sous la porte, pendant 7 jours | Grammaire fermée |
| **Carte de visite de Creux** (v2) | 80 caractères de texte libre | À l'entrée du Creux, affichage désactivable | Filtre, signalement, palier de confiance |
| **Toponymie** | Le nom d'un sous-lieu, par les 10 premiers groupes à en terminer le cœur après un Spasme | Sur la carte, pour toujours | Grammaire + validation de l'auteur |
| **Chronique de Fournée** | Rien à écrire : la chronique est composée par **gabarits écrits par l'auteur** remplis avec les faits (premiers, records, Accords) | Galerie des Côtes | Aucun texte génératif : des modèles à trous, comme des faire-part |
| **Annales du Syndic** | — | Rapport mensuel public (économie, D6), mis en scène comme un bulletin | Données réelles, commentaires écrits par l'auteur |

### 8.5 Les autres rendez-vous

- **Les Fournées** (départs à égalité à date fixe), chacune animée par un créateur, avec sa galerie de portes.
- **Les Nuits du Gisant** : chaque nuit, des Creux et des escouades de Rêvés s'affrontent par Consignes interposées ; classement saisonnier ; un e-sport sans réflexes ni horaire.
- **Les époques rêvées** (saisons après M+3) : le dieu rêve d'une autre époque de sa vie (« Le Temps des Fidèles », « L'Hiver des Billes »). Mutateurs, palette d'époque (par exemple une rampe sépia), prestige rapatrié.
- **La Nuit de la Chute** (anniversaire annuel) : le corps entier frissonne ; un Feuillet majeur ; un boss mondial asynchrone dont chaque Creux est une écaille.

---

## 9. La frontière de divulgation : œil fermé et main

### 9.1 La règle, en trois sigles (v2)

> **Œil fermé** : une machine générative a produit la matière perceptible (image, son, texte machine comme la traduction de chat).
> **Main outillée** : un humain a conçu, choisi, validé et en répond, mais des agents ont exécuté une partie du travail (code, tracé d'interface, orchestration, brouillon de traduction réécrit, gabarits).
> **Main** : un humain l'a fait sans production machine (agencement d'un Creux, texte écrit par l'auteur, cri enregistré, musique composée par le compositeur).
> **Dans le doute, le sigle le plus « machine » l'emporte.**

Slogan vérifiable : *« Chaque donjon de ce monde est agencé et programmé par un humain. Ce que rêve le dieu, une machine le rêve pour lui. »* (Le verbe « agencé et programmé » est exact : les Songes d'un Creux sont rêvés, mais leur placement et leurs Consignes sont humains.)

### 9.2 Le tableau complet

| Catégorie | Sigle | Production | Ce que dit la Fiche de fabrication |
|---|---|---|---|
| Illustrations des Songes (bestiaire, portraits) | Œil fermé | Modèles de la liste blanche (§11.2), retouches par code, validation humaine | Modèle, date, références, retouches, validateur |
| Sprites de combat des Songes et des classes | Œil fermé | Voie choisie au spike S2b (3D générée rendue en sprites, ou pièces 2D riggées) | Idem + « animé par code » |
| Fonds peints, paysages, tuiles de décor | Œil fermé | Modèles admis + LoRA de style + quantification | Idem |
| Illustrations des Spasmes et des Feuillets | Œil fermé (image) + main (texte) | Image générée, texte de l'auteur | Deux lignes séparées |
| Icônes d'Osselets, d'objets, cosmétiques | Œil fermé | Modèle vectoriel admis ou image + vectorisation | Idem |
| Sons des Songes, ambiances de rêve | Œil fermé | Modèles audio admis (plans payants) | Modèle, date |
| Traduction automatique du chat | Œil fermé | Modèle de traduction | Original au survol |
| **Chaque Creux de joueur** (agencement et Consignes) | **Main** | Par un humain ; ses créatures gardent leur propre œil fermé | Bâtisseur, date, version, certification |
| **Les Antres de l'auteur** | **Main** | L'éditeur des joueurs, utilisé par l'auteur | Auteur, date, timelapse |
| **Textes écrits par l'auteur** (quêtes, Feuillets, fiches, Avis) | **Main** | Écrits par l'auteur sans brouillon machine | Auteur |
| Textes traduits (ES, PT-BR, EN) | **Main outillée** | Brouillon d'agent, réécriture et signature par un relecteur natif | Traducteur, « brouillon machine : oui » |
| Rapports du matin, pronostics, chroniques | **Main outillée** | Gabarits écrits par l'auteur, remplis par du code | Auteur des gabarits |
| Règles, sorts, Consignes, équilibrage | **Main outillée** | Conçus par l'auteur, implémentés et simulés par agents | Auteur, simulation de référence |
| Couche tactique, interface, pictogrammes | **Main outillée** | Tracés par du code écrit avec des agents, gabarits validés par l'auteur | « Tracé par code écrit avec des agents, relu et signé » |
| **Thème principal et motif du battement** | **Main** | Commandés à un compositeur humain, crédité | Compositeur |
| Couches musicales adaptatives | **Main outillée** | Motifs du compositeur, orchestration et rendu par code et agents | Idem |
| Cris des personnages | **Main** | Enregistrés par l'auteur et des proches, traités | Nom des voix |
| Logo, titre, typographie | **Main outillée** | Composés typographiquement et en vecteurs par code, jamais générés | Indispensable : un logo généré n'est **pas** protégeable |
| Visuels marketing | Œil fermé + main outillée | Générés ; titres et logos posés par code | Sigle dans un coin de chaque visuel |

### 9.3 Les sigles et la Fiche de fabrication, à l'écran

- **Œil fermé** : un arc vers le bas, quatre cils, tracé encre sur médaillon ivoire. **Main** : une paume ouverte, cinq doigts écartés, même médaillon. 14 px à 1x, toujours dans le coin bas droit de la vignette, de la fiche ou du survol. Forme différente, pas seulement couleur différente (daltonisme).
- **Au survol** (ou appui long sur la manette) : la **Fiche de fabrication**, un petit feuillet gravé du Collège des Anatomistes.

```
FICHE DE FABRICATION · Collège des Anatomistes
Songe : Ronce rêvée (Habitudes) · variante « d'hiver »
Sigle : ŒIL FERMÉ (rêvé par machine)
Matière : <modèle admis et version> · 2027-09-14 · réf. planche maîtresse HAB-01, HAB-03
Retouches : palette verrouillée (code), contour d'encre (code)
Animation : rig de découpe, 6 animations, par code
Validé par : l'auteur · 2027-03-15
Comportement, Consignes, chiffres : MAIN OUTILLÉE (auteur, implémenté par agents)
```

- **Page « Comment ce jeu est fait »** (site + menu du jeu) : la règle, le tableau ci-dessus, la liste des modèles et de leurs licences, le budget de génération, les timelapses, le registre de provenance consultable.
- **Déclaration Steam** (brouillon, à rédiger aussi en anglais) : « Ce jeu contient des images et des sons générés par IA, présentés dans la fiction comme les rêves d'un dieu et signalés un par un en jeu (sigle œil fermé, fiche de fabrication). Ils sont générés avant la sortie avec des modèles sous licence commerciale, puis retravaillés par code et validés un par un par l'auteur. Tous les donjons sont agencés par des humains ; les règles, l'interface et les couches musicales sont conçues par des humains et exécutées en partie par des agents ; les textes sont écrits par des humains (traductions à partir de brouillons machine réécrits par des natifs) ; le thème principal est composé par un humain. Aucune voix générée, aucune génération en direct ; la traduction automatique du chat est signalée. » Formulation « assist + relecture humaine » : celle des gagnants dans l'étude Sulka Haro ([cible IA §4.5](../../etude/06-complements/acquisition-lancement-mmo-et-perception-ia-cible.md)).

### 9.4 Les pièges auxquels on ne pense pas

1. **« Main » ne veut pas dire « sans outil ».** Un joueur peut concevoir son Creux en s'aidant d'un assistant externe. Le sigle main dit « bâti par un Locataire (un compte humain) qui en répond », pas « sans aide ». La page de fabrication le précise.
2. **Les modèles d'image ont été entraînés sur des œuvres sans consentement.** Une partie de la cible rejette l'IA pour cette raison, pas seulement pour le rendu. Ne **jamais** écrire « IA éthique » ou « IA responsable » : aucun modèle d'image de la liste blanche n'est entraîné sur des données entièrement licenciées (seul l'audio de Stable Audio 3 l'est). Le dire honnêtement sur la page de fabrication.
3. **Le sigle œil fermé peut être lu comme « contenu caché » ou « avertissement ».** À tester dans le spike S2 avec les 3 langues.
4. **Les modèles changent et disparaissent** (exemple : ElevenLabs SFX V2 retiré le 1er février 2027, [génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md)). Les fiches doivent référencer la version exacte ; les LoRA, références et sorties brutes sont archivées ; le post-traitement par code garantit que des sorties d'un nouveau modèle restent dans le style.
5. **Les faux positifs « AI SLOP » toucheront aussi les éléments « main ».** D'où le registre de provenance, les timelapses de construction des 300 Antres et les sources de la couche tactique dans le dépôt ([L11](../../etude/00-synthese/SECRETS-DU-SUCCES.md) : « être propre ne suffit plus, il faut pouvoir le prouver »).
6. **AI Act, art. 50** : des sprites de fantasy pré-générés ne sont pas des deepfakes et le marquage machine incombe aux fournisseurs de modèles ; GISANT n'a aucun PNJ conversationnel. Nos sigles vont **au-delà** de l'obligation légale ([risques juridiques §2.5](../../etude/06-complements/risques-juridiques-ip-ia-regulation.md)).
7. **Les assets générés sont copiables** (non protégeables sans apport humain suffisant). On suppose que l'auteur **ne sait pas dessiner** : aucune promesse de retouche manuelle. La défense est la marque, le code serveur, l'ensemble du jeu, le parasitisme en droit français, et le logo typographique tracé par code.

---

## 10. Bible artistique : « l'enluminure rêvée »

### 10.1 L'intention en trois phrases

1. Le monde doit avoir l'air **rêvé par un dieu** : riche, foisonnant, lumineux comme un vitrail, inquiétant comme un manuscrit qu'on ne devrait pas lire.
2. Le plateau de jeu doit avoir l'air **tracé par un humain** : net, vectoriel, sobre, d'une lisibilité absolue.
3. Les deux couches ne se mélangent jamais : **le rêve est le décor, le tracé est la règle**. Cette séparation est à la fois un principe de lisibilité tactique et l'image même de la frontière de divulgation.

Pourquoi ce style résiste au « slop » : l'étude montre que la signature IA se voit surtout dans le rendu lisse, brillant, à l'éclairage générique et aux détails décoratifs sans logique ([génération d'assets §1 et §9](../../etude/05-tech-ia/generation-assets-ia-2026.md)). L'enluminure rêvée impose l'inverse : **mat, plat ou presque, contour d'encre, palette fermée, motifs à logique** (chaque ornement raconte un souvenir). Les contraintes « lissent » les défauts typiques ([L10](../../etude/00-synthese/SECRETS-DU-SUCCES.md) : « contrainte = style »).

### 10.2 Les deux couches

| Couche | Ce qu'elle contient | Production | Sigle | Règle |
|---|---|---|---|---|
| **Le Rêve** | Fonds peints, sols de chair, Songes, personnages, objets, illustrations, portraits | Générée (fal) puis normalisée par code | Œil fermé | Palette verrouillée, aucune couleur de signal, valeurs moyennes sous la grille |
| **Le Tracé** | Grille, intentions télégraphiées, plans alliés, prévisualisations, Consignes, UI, pings, plaques du Mur | Code vectoriel | Main | Seule à utiliser les couleurs de signal ; toujours au-dessus ; jamais désactivée |

### 10.3 Palette avec codes hexadécimaux

**Palette maîtresse du Rêve (37 couleurs, 6 rampes)**. Toute image générée est quantifiée sur cette palette (plus la rampe des carnations pour les personnages). L'index 0 est le plus clair.

| Rampe | 0 | 1 | 2 | 3 | 4 | 5 | 6 | Usage |
|---|---|---|---|---|---|---|---|---|
| **Encre** (E) | `#0E0B10` | `#1C1620` | `#2B2230` | `#3D3242` | `#54485A` | `#6E6274` | | Contours (E1), ombres profondes, Abysses, Oublis |
| **Ivoire d'os** (I) | `#FBF6EA` | `#F1E6CC` | `#E2D1AA` | `#C8B285` | `#A38D63` | `#7A6847` | `#54472F` | Os, dents, architecture, Habitudes, UI (fond I1) |
| **Cramoisi** (C) | `#F6C9BC` | `#E8917F` | `#CF5A4A` | `#A8263A` | `#7D1428` | `#4F0B1A` | | Chair-architecture, vitraux, Tendresses (C0-C1), lueur de Systole |
| **Vert de bile** (B) | `#E4EAA2` | `#C3CF5E` | `#98A83A` | `#6C7A26` | `#46511A` | `#2A3110` | | Ventre, Barbe (pâle), Hontes, poisons |
| **Bleu de veine** (V) | `#C9D8F0` | `#93AEDD` | `#5E80C2` | `#3A5A9E` | `#253D73` | `#16244A` | | Ombres froides, Œil Clos, Peurs, Insomniaques, lueur de Diastole |
| **Or de relique** (O) | `#FFF0C2` | `#F5D27A` | `#E0AA3E` | `#B98224` | `#875A16` | `#57390C` | | Lumière, reliques, filets d'enluminure, Gloires |

**Rampe des carnations Locataires (8 couleurs, personnages uniquement)** : `#F3DCC8`, `#E7BF9F`, `#D29C76`, `#B57B56`, `#8F5B3C`, `#6B412A`, `#4B2C1D`, `#35201A`. Règle : un personnage porte toujours au moins 30 % de tissu ou d'équipement hors des rampes Cramoisi et Ivoire, pour ne jamais se fondre dans la chair du dieu.

**Couleurs de signal du Tracé (réservées, interdites au Rêve)**

| Rôle | Couleur | Forme associée (obligatoire, pour le daltonisme) |
|---|---|---|
| Allié, plan allié fantôme | Sarcelle `#2EC4B6` | Socle rond, trait continu |
| Défenseur / ennemi, intention | Vermillon `#FF6B35` | Socle en losange |
| Intention en **T1** | Vermillon plein + chiffre romain **I** | Trait plein |
| Intention en **T2** | Vermillon à 60 % + chiffre romain **II** | Trait pointillé |
| Zone de danger | Hachures vermillon à 45° | Hachures |
| **Accord** (prévisualisation et déclenchement) | Violet `#9B7BFF` | Lien tressé entre les unités |
| Sélection, curseur | Blanc chaud `#FFFDF5` | Contour double |
| Rêvé (compagnon) | Halo œil fermé ivoire `#F1E6CC` | Pictogramme |

Le linter rejette toute image du Rêve dont plus de 0,5 % des pixels tombent dans les plages de teinte du sarcelle (170° à 185°, saturation > 45 %) ou du violet (255° à 285°, saturation > 35 %). **Ainsi, le violet signifie toujours « Accord » et le sarcelle toujours « allié »**, quelle que soit la richesse du fond.

**Modes daltoniens** (3 préréglages + personnalisé) : deutéranopie (vermillon → orange `#FF9F1C`, sarcelle → bleu `#3A86FF`), protanopie (vermillon → jaune `#FFD60A`), tritanopie (sarcelle → `#06D6A0` → rose `#EF476F` pour l'ennemi). Les formes (socle rond / losange, trait plein / pointillé, I / II) portent l'information même sans couleur.

### 10.4 Formes

- **Le corps du dieu = architecture gothique.** Côtes en arcs-boutants, palais en voûte, dents en tours, cartilage en tuyaux d'orgue, plis du ventre en drapés de pierre. Règle : si un élément du corps ressemble plus à un organe qu'à un bâtiment, il est rejeté.
- **Les Locataires = silhouettes compactes et outils démesurés.** Tête = 1/4,5 de la hauteur. Mains lisibles mais simplifiées (4 doigts autorisés en stylisation, jamais 6). Chaque classe a une forme dominante : triangle évasé (Puisatier), arc bossu (Harponneuse), rectangle haut (Échafaudeur), ligne verticale (Insomniaque).
- **Les Songes = langage de formes par Humeur** (§7.3) : Peurs pointues et asymétriques, Tendresses rondes, Hontes tassées, Gloires verticales et symétriques, Habitudes modulaires, Oublis troués et incomplets.
- **Échelles en cases** : S (1 case, 48 à 64 px de haut à 1x), M (1 case, 64 à 96 px), L (2 × 2, 128 à 160 px), Boss (3 × 3 et plus).
- **Ornement** : filets et rinceaux d'enluminure **uniquement** sur les cadres d'UI, les reliques et les illustrations du Bestiaire. Jamais sur le sol de combat.

### 10.5 Lignes

- **Contour d'encre unifié** appliqué par code : 2 px à 1x (4 px à 2x), couleur E1 `#1C1620`, extérieur uniquement. Les lignes intérieures sont générées par le modèle puis assombries et simplifiées par code (seuil de longueur minimale : 6 px ; les « poils » de détail sont supprimés).
- **Ligne d'or** : un filet de 1 px O2 `#E0AA3E` autour des objets de valeur (reliques, cosmétiques rares) et des Songes de variante rare. C'est le seul « effet brillant » toléré.
- **Hachures de gravure** pour les ombres des illustrations du Bestiaire (en pleine page uniquement), à 45°, appliquées par shader, jamais générées.

### 10.6 Lumière

- **Source principale fixe** : haut gauche (environ 10 h 30), chaude (O1). Ombres portées vers le bas droit, couleur V4 multipliée. **Trois bandes de valeur** par objet (lumière, ton moyen, ombre), plus un rehaut optionnel.
- **Lumière de vitrail** : rais découpés nets (jamais de flou volumétrique générique), teintés C2 ou O2 selon la région.
- **Le pouls lumineux** (signature du jeu) : pendant la **Diastole**, le Rêve est voilé (désaturation de 35 %, luminance -15 %, teinte vers V3) pour que le Tracé ressorte et que l'on réfléchisse ; pendant la **Systole**, le voile se lève et une lueur cramoisie pulse depuis les parois au rythme du battement. Le joueur sent le cœur sans qu'un seul mot l'explique.
- **Interdits** : lens flare, bokeh, halos génériques, éclairage de contre-jour sur tous les sujets, reflets spéculaires de « plastique ».

### 10.7 Caméra et perspective

- **Combat et exploration** : isométrique 2:1 (angle de 26,565°), caméra fixe, sans rotation (cela divise par deux les vues à produire). Tuile de base 64 × 32 px à 1x ; atlas 1x et 2x ; trois niveaux de zoom (0,75 / 1 / 1,5).
- **Personnages et Songes** : deux vues dessinées (3/4 face, 3/4 dos), **miroir** pour obtenir les quatre directions iso.
- **Fonds peints** : composés en quatre plans : lointain peint (parallaxe hors combat seulement), décor moyen peint et découpé, **sol de grille** (tuiles iso), premier plan en silhouettes d'encre (rare, jamais sur la grille).
- **Règle du sol calme** : sous la grille jouable, seules les basses fréquences sont autorisées (filtre médian par case et plafond de contraste local). Le détail vit sur les murs, les voûtes et hors de la zone jouable.
- **Illustrations** (Bestiaire, Feuillets, Spasmes) : vues de face ou de trois quarts, cadrées comme des planches, marge d'enluminure.
- **Marketing** : jamais de vue zénithale d'un Creux (D1). Toujours la cordée à hauteur d'épaule ou en iso rapprochée.

### 10.8 Lisibilité en combat : les règles vérifiables

| # | Règle | Seuil | Vérifié par |
|---|---|---|---|
| L1 | Silhouette reconnaissable en noir plein à 48 px | ≥ 95 % (panel), ≥ 98 % (classifieur), confusion entre familles < 5 % | Linter + panel du spike |
| L2 | Contraste du Songe sur son fond | ΔE ≥ 20 entre masse principale et moyenne du fond, sur 20 fonds tirés au hasard | Linter in situ |
| L3 | Contraste des intentions sur le sol | ≥ 4,5:1 sur 95 % des pixels de la case | Linter in situ |
| L4 | Effets de sort simultanés par case | ≤ 2 | Moteur |
| L5 | Durée d'un effet de Systole | ≤ 600 ms par action, accélérable ×2 et ×4 | Moteur |
| L6 | Accent d'Humeur présent | ≥ 15 % de la surface du Songe | Linter |
| L7 | Couleurs de signal absentes du Rêve | < 0,5 % des pixels | Linter |
| L8 | **Mode tactique** (touche Tab) | Fond remplacé par un aplat E2, grille ivoire, unités en pictogrammes vectoriels | Toujours disponible, jamais retiré |
| L9 | Mouvements réduits | Pouls lumineux et parallaxe désactivables | Option d'accessibilité |
| L10 | Taille d'interface | 100 à 150 %, police minimale de 14 px à 100 % | Option |

### 10.9 Interface : « la reliure »

- **Matière** : vélin ivoire (I1) aux bords d'encre, filets d'or (O2), coins de reliure. **Pas de parchemin de peau** (trop littéral pour le thème) : du vélin de livre.
- **Typographie** (polices sous licence SIL OFL, à vérifier avant usage) : titres en romain gravé à empattements de style ancien (famille IM Fell), texte courant en humane lisible avec tous les accents ES / PT (famille Alegreya), chiffres tabulaires pour les combats. **Le titre « GISANT » est dessiné en lettrage propre** (tracé vectoriel par code, retouché à la main), jamais généré.
- **Pictogrammes** : jeu complet de pictogrammes de Consignes (conditions et actions), d'ordres (Garde, Déplacement, Frappe, Effet) et de pings, tracés en SVG par code à partir de gabarits validés par l'auteur. Ils portent le sigle main.

**Les six écrans-clés (description pour maquette)**

1. **HUD de combat**
   - En haut, la **frise du Battement** : deux colonnes, T1 et T2, chacune découpée en quatre cases d'ordre (Garde → Déplacement → Frappe → Effet) où apparaissent les portraits des unités qui agiront.
   - Au centre en haut, l'**anneau de Diastole** : 25 s en arc ivoire, réserve de 75 s en arc or segmenté, cœur au centre qui gonfle.
   - À gauche, les 4 portraits d'alliés humains et des Rêvés (halo œil fermé), avec leurs plans affichés en fantômes sarcelle sur la grille.
   - À droite, la liste des défenseurs, chacun avec sa **Consigne active** en pictogrammes (« si ⟨intrus à 2 cases du Cœur⟩ → ⟨se placer devant⟩ »).
   - En bas : 6 sorts, jauge de Souffle (gouttes), jauge de Pas (empreintes), bouton « Prêt » (fin anticipée).
   - Sur la grille : intentions ennemies en vermillon (I plein, II pointillé), lien violet d'Accord prévisualisé.
2. **Le Mur des Portes** (dans le monde, pas un menu) : la falaise d'os, les portes, les plaques d'émail ; survol d'une porte = plaque agrandie (bâtisseur et sigle main, cote, réussite, durée, langue, « premier passage »), file d'attente visible, porte qui pulse si un Foyer est en cours.
3. **Le Rapport du matin** : un feuillet plié. « Cette nuit : 11 visiteurs, 9 ont échoué. » Carte de chaleur des chutes dans le Creux, replay de 20 s du seul groupe qui a atteint le Cœur, Loyers gagnés, épitaphes laissées, bouton « revanche ».
4. **L'Éditeur de Consignes** : tablette de pictogrammes 8 conditions × 8 actions au MVP (6 × 6 dans le satellite S1) ; on glisse un pictogramme « si » sur un pictogramme « alors » ; aperçu immédiat sur une grille-fantôme ; certification lancée d'un bouton.
5. **Le Bestiaire** : planches gravées par Humeur, compteur de captures, **pitié visible** (« variante rare garantie dans 37 captures »), nom canonique et nom du capteur, Fiche de fabrication.
6. **La Fiche de fabrication** : feuillet du Collège (§9.3), accessible partout au survol.

### 10.10 Le linter d'art (règles dures, rejet automatique)

1. Pixels hors palette après quantification : 0 (par construction). **Perte ΔE moyenne avant quantification > 8** : rejet (l'image était hors style).
2. Couleurs de signal dans le Rêve : > 0,5 % → rejet.
3. Silhouette : échec L1 → rejet. Remplissage de la boîte englobante hors de [0,25 ; 0,75] → revue.
4. **Détecteur de trypophobie** : plus de 6 petites cavités fermées de taille comparable dans une zone de 32 × 32 px → rejet.
5. Détecteur de texte : toute forme que l'OCR lit comme une lettre ou un chiffre dans le Rêve → rejet (les fausses lettres sont la signature IA la plus moquée).
6. Anatomie : vision LLM sur les humanoïdes (nombre de doigts, symétrie des yeux, membres en trop) → revue humaine si doute.
7. Distance de style : distance d'embedding (CLIP ou DINO) au corpus des planches maîtresses de la même Humeur sous le seuil, et au-dessus du seuil vers les autres Humeurs.
8. Organe reconnaissable, sang, symbole religieux réel : vision LLM avec liste de contrôle → revue humaine systématique.
9. **Liste noire religieuse (v2)** : croix (y compris en motif de vitrail ou de reliure), fleur de lys, auréole, chasuble, étole, mitre, croissant, étoile à six branches → rejet automatique.
10. **Peau dans les plans larges (v2)** : toute vue d'ensemble du corps du dieu (carte, ciel, panorama) part d'un **croquis de mise en page abstrait** imposé (reliefs, architectures, aucun visage complet, aucun membre anatomique) ; détection de texture de peau ou de visage humain sur une surface > 5 % de l'image → rejet.
11. **Archétypes (v2)** : classifieur de silhouettes et de costumes contre un corpus d'archétypes bannis (masque à bec, croisé, nonne, pilleur de tombes, capuche d'assassin) → rejet au-dessus du seuil.

### 10.11 Références stylistiques (génériques, non protégées)

À utiliser comme vocabulaire de prompts et de bible : **enluminure médiévale** (lettrines, marges historiées, bestiaires de manuscrits), **vitrail gothique** (plombs noirs, couleurs en aplats lumineux), **gravure anatomique de la Renaissance** (planches écorchées traitées en architecture, hachures), **vitrail civil** (plombs noirs épais, filets d'or appliqués, aplats lumineux, comme dans les halles et les hôtels de ville), **cabinets de curiosités**, **panneaux peints à volets** (sans iconographie religieuse), **portulans et cartes anciennes** (pour la carte du monde), **images populaires gravées sur bois** (pour les Avis de passage), **papier marbré** (gardes de l'UI), **symbolisme de la fin du XIXe siècle** comme mouvement (atmosphères de rêve, aplats décoratifs).

### 10.12 Ce qu'il faut éviter

- **Toute imitation nommée** : aucun nom d'artiste (vivant ou mort), de studio, de film, de série ou de jeu dans un prompt ou un brief. Les précédents BO7 « style Ghibli » et les clones montrent que c'est la faute la plus coûteuse ([génération d'assets, À éviter](../../etude/05-tech-ia/generation-assets-ia-2026.md)).
- **Les codes visuels de l'installé** : têtes rondes surdimensionnées, grands yeux ronds, mascottes mignonnes, énergie bleue lumineuse, œufs de dragon à collectionner (notre Graal, ce sont des **Osselets**), archétypes de classes au costume reconnaissable. Rien, jamais, ne doit être « Dofus-like ».
- **Les codes des jeux de donjon gothiques et des mondes-cadavres de titans** (v2) : la revue de distance (partie 3, §3.4) compare chaque feuille de classe, chaque key art et chaque écran clé à un corpus de référence qui inclut les jeux de donjon gothiques à l'encre brun-gris (étiquette « Darkest Dungeon-like ») et les mondes bâtis sur le corps d'un titan (étiquette « Xenoblade »). Ces noms ne figurent **jamais** dans un prompt ; ils figurent dans la liste de contrôle humaine. Parade de style : pousser vers l'**enluminure et le vitrail réels** (plombs, filets d'or, aplats lumineux, couleurs saturées dans la palette), loin de la BD encrée brun-gris.
- **La palette terne** : chaque classe jouable porte un accent vif ; les scènes de combat gardent au moins 15 % de surface en couleurs saturées de la palette (cramoisi C2, or O1, bleu V2).
- **Les signatures IA** : rendu brillant et lisse, peau plastique, flou d'arrière-plan, éclairage de studio, détails décoratifs sans logique, fausses lettres, doigts en trop, symétrie parfaite des visages, « painterly » générique.
- **Le gore et le corps exhibé** : sang, organes, chair à vif, gros plans réalistes d'yeux ou de dents.
- **La pornographie du cadavre** : jamais le dieu entier en plan large qui ressemble à une dépouille. On le voit comme un paysage, une architecture, une montagne.
- **La DA provisoire montrée** : aucune image non validée en public (la DA est jugée sur image fixe, [L10](../../etude/00-synthese/SECRETS-DU-SUCCES.md)).
- **Les vues zénithales de Creux** dans le marketing.

---

## 11. Pipeline d'assets (solo + agents)

### 11.1 Principe

> **L'IA fournit la matière, le code impose la forme, l'humain choisit.** Le goulot n'est plus de produire, c'est de **curer et normaliser** ([génération d'assets, patterns](../../etude/05-tech-ia/generation-assets-ia-2026.md)).

L'auteur est **directeur artistique** : il ne dessine pas, il valide, rejette et retouche ponctuellement. Les agents génèrent, nettoient, contrôlent et tracent la provenance.

### 11.2 Outils et modèles (liste blanche, plans payants uniquement, v2)

**Règle** : un modèle n'entre dans le pipeline de **production** qu'après validation juridique de sa licence et des CGU de fal pour un jeu **PEGI 16** (ouvert aux 16-17 ans), archivage daté, et inscription dans le skill `art-gen-fal`. La CI **bloque dès maintenant** tout asset dont la Fiche cite un modèle non admis. Décision tranchée en **semaine 2 de P0**, avant le spike S2.

| Usage | Outil / endpoint (fal sauf mention) | Statut v2 | Prix catalogue relevé (déc. 2026) | Pourquoi |
|---|---|---|---|---|
| Brouillons, exploration en masse | `fal-ai/z-image/turbo` (+ `/lora`) | Candidat prioritaire | 0,005 $/MP ; 0,0085 $/MP avec LoRA | Poids ouverts (Apache 2.0), LoRA entraînable : le style survit à un retrait de modèle |
| Tuiles sans couture | `fal-ai/z-image/turbo/tiling` + LoRA | Candidat | 0,025 $/MP | Mode tiling natif |
| Planches maîtresses, illustrations, édition multi-références | `blackforestlabs/flux-3/klein` (+ `/edit`, + LoRA) | Candidat prioritaire | ≈ 0,04-0,05 $ [À VÉRIFIER] | Édition cohérente et LoRA entraînable |
| Fonds 2K | `blackforestlabs/flux-3/text-to-image` | Candidat | 0,048 $ | 2K natif, contrôle de mise en page |
| LoRA de style | `fal-ai/z-image-trainer` ou `blackforestlabs/flux-3/klein/base/trainer` | Candidat | 0,00226 $/step ; 0,0043 $/unité | Un LoRA par famille d'assets |
| Sprites et objets transparents | `bytedance/seedream/v5.5/edit` | **Si la licence passe** | 0,03 $ | PNG transparent natif |
| Icônes vectorielles | `recraft/v4/style/text-to-vector` | **Si la licence passe** (entraînement sur nos entrées à désactiver) | 0,05 $ | Sortie SVG |
| Modèles 3D pour la voie « 3D → sprites » | Modèle image → 3D à licence admise (choix en S2b) | À évaluer en S2b | [À VÉRIFIER] | Voie la mieux notée de l'étude pour l'animation et l'équipement visible |
| Détourage, segmentation | `fal-ai/birefnet/v2`, `bria/rmbg-3`, `fal-ai/sam-3/image` | Candidats | 0,0006 à 0,018 $ | Découpe en pièces |
| Agrandissement | `fal-ai/seedvr/upscale/image` | Candidat | 0,001 $/MP | Atlas 2x |
| SFX | `elevenlabs/sound-effects/v3` | Si la licence passe | 0,002 $/s | Boucles sans couture |
| Ambiances longues | `fal-ai/stable-audio-3/medium` | Candidat | 0,0376 $ | Entraîné sur données licenciées |
| `google/nano-banana-2.1`, `nano-banana-pro` (Gemini) | — | **Exclu de la production** tant qu'un avocat n'a pas validé l'usage pour un jeu PEGI 16 (les conditions Google interdisent les clients destinés aux moins de 18 ans) ; pas de LoRA possible | — | Il a servi à l'**exploration interne** du concept art (partie 4) ; aucune de ces images n'est réutilisable en production ni montrable en public |

**Liste noire** : Hunyuan3D (licence qui exclut l'UE), Suno et Udio, tous les plans gratuits (droits), toute référence à des images d'Ankama ou d'un autre jeu, tout modèle sans conditions commerciales claires. **Préalable bloquant** : matrice de licences par endpoint, et code produit sous **Commercial Terms** Anthropic.

### 11.3 Les étapes, de l'idée à l'asset en jeu

| # | Étape | Qui | Sortie | Temps humain |
|---:|---|---|---|---|
| 0 | **Bible exécutable** : `tokens.json` (palette, contours, proportions, échelles), `humeurs.yaml`, règles du linter | Auteur + agent | Dépôt `art/bible/` | 2 semaines au départ |
| 1 | **Planches maîtresses** : 40 images validées (palette, 4 classes, 6 Songes (un par Humeur), 6 sols, 6 fonds, 6 icônes, 6 illustrations, 6 PNJ) | Agent génère 30 à 50 candidats par planche ; l'auteur choisit et retouche | `art/refs/` versionné | 1 semaine |
| 2 | **LoRA de style** : un par famille (Songes, personnages, sols, fonds, icônes, illustrations) entraîné sur les planches maîtresses | Agent | 6 LoRA archivés | 0 |
| 3 | **Brief structuré** : gabarit YAML (Humeur, souvenir, région, taille, rôle, silhouette voulue) | Auteur écrit le souvenir en une ligne ; agent remplit | `art/prompts/*.yaml` | 2 min par famille |
| 4 | **Exploration** : 8 à 16 brouillons Z-Image + LoRA | Agent | Planche contact | 10 s pour choisir |
| 5 | **Mise au propre** : FLUX 3 Klein edit + LoRA de l'Humeur, avec 4 à 6 références (planche maîtresse de l'Humeur + 2 Songes validés + palette) | Agent | Illustration haute définition | — |
| 6 | **Sprite de production** selon la voie choisie en S2b : (a) **3D → sprites** : modèle 3D généré depuis la planche, rig par script Blender, rendu en sprites avec un shader d'encre (contour, 3 bandes de valeur) dans les 2 vues et les animations ; ou (b) **planche de pièces** 2D, avec les zones cachées peintes en complément et des **vues propres pour les accessoires asymétriques** (le miroir casse le harpon, la tarière et l'échafaudage) | Agent | Sprites ou pièces | — |
| 7 | **Post-traitement déterministe** : détourage, segmentation SAM-3, quantification sur la palette (sans tramage), suppression des micro-détails, contour d'encre 2 px, ligne de base et échelle | Code | Pièces propres | 0 |
| 8 | **Linter + QA** : règles du §10.10, vision LLM, métriques ; planche contact des survivants | Code + agent QA | Rapport + planche | 0 |
| 9 | **Revue humaine en lot** : planches de 36, une touche pour valider, une pour rejeter, une pour « retouche » | Auteur | Décisions | 20 à 25 min par jour |
| 10 | **Rig de découpe et animation par code** : pivots proposés par l'agent, ajustés par l'auteur au besoin ; 6 animations (attente, déplacement, sort, frappe, blessure, chute) + capture (dissolution en encre et or) ; 12 images/s assumé + animation secondaire procédurale (respiration, balancement) | Agent + code | Rig JSON | **15 à 30 min par rig au début, 5 à 10 min en régime** [ESTIMATION à mesurer en S2b] |
| 11 | **Atlas et intégration** : 1x et 2x, miroir pour 4 directions, équipement visible en calques sur les os | Code | Atlas | 0 |
| 12 | **Linter in situ** : L2, L3, L7 sur 20 fonds | Code | Rapport | 0 |
| 13 | **Provenance** : entrée JSON par asset (endpoint, version, date, prompt haché, seed, références, retouches, validateur) → Fiche de fabrication générée | Agent « greffier » | `art/provenance/` + fiche en jeu | 0 |

**Grammaire de parties** (le multiplicateur) : chaque famille dispose d'une bibliothèque de pièces (3 corps, 3 têtes, 3 jeux de membres, 4 appendices, 5 motifs = 540 combinaisons). Le code assemble les variantes **sans nouvelle génération**. Les mutations rares sont des combinaisons rares. Une génération donne donc des dizaines de créatures jouables, toutes cohérentes, toutes déjà validées pièce par pièce.

**Animation : pourquoi des rigs et pas de la vidéo générée** : l'animation est le révélateur de la qualité ; les images générées par vidéo « bouillonnent » d'une image à l'autre et dérivent ([génération d'assets §5](../../etude/05-tech-ia/generation-assets-ia-2026.md)). Le rig de découpe garde la silhouette exacte à chaque image, se pilote entièrement par code et permet l'équipement visible.

### 11.4 Organisation du dépôt et des agents

```
art/
  bible/        tokens.json · palette.gpl · humeurs.yaml · formes.md · interdits.md
  refs/         planches maîtresses validées (versionnées, signées)
  prompts/      gabarits YAML par catégorie (parasite, classe, sol, fond, icône, illustration)
  lora/         identifiants et jeux d'entraînement
  clean/        pièces normalisées (PNG indexés)
  rigs/         rigs JSON + animations
  provenance/   une fiche JSON par asset
  lint/         rapports et planches contact
tools/art/      quantize · outline · baseline · lint-silhouette · trypo-check · ocr-check
                contact-sheet · rig-build · atlas · fiche
stockage objet  sorties brutes archivées (hors git), jamais supprimées
```

Extrait de `tokens.json` :

```json
{
  "palette": { "E1": "#1C1620", "I1": "#F1E6CC", "C3": "#A8263A", "B2": "#98A83A", "V3": "#3A5A9E", "O2": "#E0AA3E" },
  "signal_reserve": { "allie": "#2EC4B6", "ennemi": "#FF6B35", "accord": "#9B7BFF" },
  "contour": { "1x": 2, "2x": 4, "couleur": "E1" },
  "proportions": { "tete_sur_hauteur": 0.222 },
  "iso": { "ratio": "2:1", "tuile_1x": [64, 32] },
  "lumiere": { "direction_deg": 135, "bandes": 3 },
  "silhouette": { "test_px": 48, "seuil_classifieur": 0.98 }
}
```

Rôles d'agents (noms internes, jamais utilisés en communication publique) : **Rêveur** (génération), **Embaumeur** (nettoyage et normalisation), **Anatomiste** (QA et linter), **Monteur** (rigs et animations), **Greffier** (provenance et fiches), **Accordeur** (audio).

### 11.5 Coûts : MVP détaillé

Prix catalogue fal relevés par l'étude ; nombre d'essais = facteur de rejet estimé.

| Poste | Quantité finale | Essais par final | Prix unitaire | Coût |
|---|---:|---:|---:|---:|
| Exploration et planches maîtresses | 3 000 brouillons + 400 mises au propre | — | 0,005 $ / 0,047 $ | ≈ 34 $ |
| LoRA de style (6, avec 1 réentraînement) | 12 entraînements | — | ≈ 4,5 $ | ≈ 55 $ |
| Illustrations du Bestiaire (30 familles × 4) | 120 | 5 | 0,047 $ | ≈ 28 $ |
| Planches de pièces des Songes (30 × 2 vues) | 60 | 8 | 0,15 $ | ≈ 72 $ |
| Planches de classes (4 × 2 gabarits × 3 tenues × 2 vues, + vues propres des accessoires asymétriques) | 64 | 8 | 0,15 $ | ≈ 77 $ |
| Pièces d'équipement visible et cosmétiques | 300 | 4 | 0,03 $ | ≈ 36 $ |
| PNJ (portraits + planches) | 40 | 6 | 0,15 $ | ≈ 36 $ |
| Fonds peints 2K (salles, hubs, zones) | 150 | 6 | 0,048 $ | ≈ 43 $ |
| Tuiles de sol iso | 600 | 5 | 0,025 $ | ≈ 75 $ |
| Illustrations de Spasmes et Feuillets | 26 | 6 | 0,15 $ | ≈ 23 $ |
| Icônes (reliques, objets, ressources) | 800 | 3 | 0,05 $ | ≈ 120 $ |
| Utilitaires (détourage, segmentation, agrandissement) | ≈ 4 000 passes | — | ≈ 0,02 $ | ≈ 80 $ |
| Effets i2v (optionnel) | 60 | 3 × 3 s | 0,0273 $/s | ≈ 15 $ |
| Audio généré (SFX, ambiances) | 800 SFX + 70 ambiances | 3 | — | ≈ 60 $ |
| Marketing (key art, capsules Steam, fonds de trailer) | 40 + 60 s de vidéo | 10 | 0,21 $ ; 0,15 $/s | ≈ 120 $ |
| **Total nominal** | **≈ 2 900 assets finaux** (hors variantes par grammaire) | | | **≈ 860 $** |
| **Avec réserve ×2** (itérations de DA, changement de modèle, reprises après spike) | | | | **≈ 1 700 $** |

C'est cohérent avec la fourchette de l'étude (quelques centaines à ≈ 2 000 $, [génération d'assets](../../etude/05-tech-ia/generation-assets-ia-2026.md) ; 800 à 1 500 $ en préproduction, [faisabilité §3.6](../../etude/00-synthese/faisabilite-solo-ia.md)) et avec le budget du brief (1 500 à 2 000 $).

### 11.6 Volume par mois et calendrier

**Capacité réelle** : elle est bornée par la revue humaine, pas par la génération. À 20-25 minutes par jour et 4 à 6 secondes par décision sur planche contact, l'auteur prend 200 à 300 décisions par jour, soit 4 000 à 6 000 par mois. Avec 15 à 20 % d'acceptation après filtrage automatique, cela donne **600 à 900 assets finaux par mois en pointe**.

| Phase | Période (relative) | Production | Coût | Jalon |
|---|---|---|---|---|
| **Bible et spike S2** | S1 à S4 | 40 planches maîtresses, 1 planche de démonstration avec sigles | ≈ 80 $ | Seuils S2 (§13) |
| **Pipeline et satellite S1** | M2 à M3 | Outils `tools/art/`, 6 LoRA, assets du « Creux à partager » (1 classe, 8 Songes, 1 salle de 9 × 11, Mur minimal) : ≈ 150 assets | ≈ 120 $ | Satellite jouable |
| **Production MVP** | M4 à M8 | ≈ 2 500 assets (pointe à 700-900 par mois) | ≈ 1 000 $ | Région et demie complète |
| **Polissage et marketing** | M9 à M15 | Reprises, Spasmes 1 à 12, page Steam, trailer | ≈ 300 $ | Playtests Steam par vagues |
| **Après l'accès anticipé** | Mensuel | 2 familles de Songes, 4 illustrations de Spasmes, 30 cosmétiques, 20 icônes, un morceau de région par trimestre | **60 à 120 $ par mois** | 60 familles atteintes vers M+15 |

### 11.7 Garantir la cohérence dans la durée

1. **Les références sont la loi** : chaque génération reçoit les planches maîtresses de son Humeur ou de sa famille.
2. **Le post-traitement est le style** : un nouveau modèle peut remplacer un ancien, mais il passe par la même quantification, le même contour et le même linter.
3. **Graines et versions verrouillées**, sorties brutes archivées : tout asset peut être régénéré ou expliqué.
4. **Planche de cohérence mensuelle** : un agent compose une planche de 100 assets tirés au hasard ; l'auteur la regarde 5 minutes. Toute dérive déclenche un réentraînement de LoRA.
5. **Packs visuels commutables** (D8) : le jeu référence des identifiants d'assets, jamais des fichiers. Un pack « hybride » (P2) ou « code » (P1) peut remplacer le pack « Rêve » sans toucher au gameplay. **C'est l'assurance-vie de la voie IA.**

### 11.8 Risques DA et parades

| Risque | Probabilité | Impact | Parade |
|---|---|---|---|
| Rejet de l'IA par la cible (« slop », boycott, remboursements) | Élevée | Fatal | Trois sigles, donjons agencés par des humains, aucune image générée publique avant la DA verrouillée, S2 sur panel hors Discord avec bascule à 20 %, packs commutables |
| Licence d'un modèle incompatible avec PEGI 16 | Moyenne | Élevé | Validation juridique en semaine 2 de P0, CI qui bloque, LoRA sur poids ouverts |
| Étiquette « Darkest Dungeon-like » | Moyenne | Élevé | Interdit d'archétypes, revue de distance, style vitrail réel et accents vifs |
| Faux positifs « AI SLOP » sur la partie humaine | Moyenne | Élevé | Provenance publique, timelapses des 300 Antres, dépôt de la couche tactique montrable |
| Dérive de style sur 3 000 assets | Moyenne | Moyen | Références, LoRA, linter, planche mensuelle |
| Illisibilité en combat (fond trop riche) | Moyenne | Élevé | Voile de Diastole, sol calme, couleurs réservées, mode tactique |
| Malaise face au cadavre (image de corps, trypophobie) | **Élevée** | Élevé | Règle architecture > organe, croquis abstrait imposé pour toute vue d'ensemble, aucune peau dans les plans larges, test de dégoût sur les 18-25 ans |
| Sensibilité religieuse (ES, BR) | Moyenne | Moyen | Lexique liturgique retiré, liste noire du linter, relecture du lexique complet par des natifs croyants avant S2 |
| Changement de conditions ou retrait d'un modèle | Élevée sur 3 ans | Moyen | Matrice de licences, archives, post-traitement indépendant du modèle |
| Copie des assets par des tiers | Élevée | Faible | Marque, code serveur, ensemble ; les assets ne sont pas l'actif |
| Accusation « écrit par IA » contre les textes | Moyenne | Élevé | L'auteur écrit ; Fiche « brouillon assisté : non » quand c'est vrai ; devlogs écrits à la main |

---

## 12. Audio

### 12.1 Principes

- La musique fait la mémoire d'un jeu (commentaire le plus liké du corpus tactique : 7 600 likes ; « des sons qu'on entend depuis 20 ans ») ; l'ambiance mal faite fait couper le son ([voix des joueurs, signal 24](../../etude/00-synthese/VOIX-DES-JOUEURS-CONSOLIDEE.md)). Donc : **musique forte, ambiances non répétitives, son réglable par source**.
- **Aucune voix générée.** Ni Suno ni Udio (procès en cours, [génération d'assets §8](../../etude/05-tech-ia/generation-assets-ia-2026.md)).
- **Le thème principal et le motif du battement sont commandés à un compositeur humain** dès la tranche verticale (sigle **main**, crédité, mis en avant). Les couches adaptatives sont produites en code à partir de ses motifs (sigle **main outillée**). **Les sons des créatures et les ambiances de rêve peuvent être « rêvés »** (sigle œil fermé). La frontière s'applique aussi à l'oreille.

### 12.2 Le battement : la signature sonore

- Un « lub-dub » composé (grave, boisé, un peu organique), qui est **l'horloge de tout le combat**.
- **Tempo par Profondeur du Creux** : P1 48 BPM, P2 56, P3 64, P4 72, P5 80, P6 88, P7 96. Plus on descend, plus le dieu s'agite.
- **Diastole** : le battement s'étouffe, un pad tenu s'ouvre lentement (filtre), l'harmonie reste en suspens. **Systole** : les actions de **T1 tombent sur le « lub », celles de T2 sur le « dub »** ; chaque ordre (Garde, Déplacement, Frappe, Effet) a sa couleur percussive. Le joueur *entend* l'ordre de résolution.
- **Accord découvert** : un motif de cloches de trois notes, propre à chaque Accord (dérivé de son identifiant), qui devient sa signature au Grimoire.

### 12.3 Musique, effets et voix

| Élément | Contenu | Production | Sigle |
|---|---|---|---|
| **Thème principal et motif du battement** | Un thème mémorable (la « chanson du Gisant ») et le lub-dub signature | **Commande à un compositeur humain** : 1 500 à 3 000 € ou partage de revenus (2 % du net pendant 24 mois) [ESTIMATION], licence publique pour les streamers | Main |
| **Thèmes de région** | Variations du thème principal par région (Mâchoire : orgue de barbarie ; Côtebasse : orgue et cloches ; Œil Clos : verres frottés…) | Arrangés en code et par agents à partir des motifs du compositeur ; banques d'échantillons sous licence claire, vérifiées une par une | Main outillée |
| **Musique adaptative** | Couches : base, tension (selon le plus bas PV allié), victoire, capture ; transitions calées sur le battement | Moteur audio (WebAudio) | Main outillée |
| **Signature de Creux** | Dans l'Oreille, chaque Creux a un motif dérivé de l'agencement de ses pièces | Code | Main |
| **Sons des Songes** | Cris, pas, attaques, par Humeur (Peurs : grincements ; Tendresses : souffles ; Gloires : cuivres brefs…) | ElevenLabs SFX v3, puis normalisation | Œil fermé |
| **Ambiances de rêve** | Boucles longues de 2 à 10 min par région, désynchronisées et recomposées par granulation en code | Mirelo SFX 2.0, Stable Audio 3, puis code | Œil fermé |
| **Interface et Tracé** | Clics, validation, pings, tampons | Synthèse en code | Main |
| **Cris des personnages** | ≈ 250 onomatopées (4 classes × 2 gabarits × 15 + 12 PNJ × 8), aucun mot | **Enregistrés par l'auteur et des proches**, avec une cession de droits écrite, puis traités (hauteur, formants) | Main |

### 12.4 Pipeline audio

1. **Bible sonore** : table des timbres par Humeur et par région, plage de tempo, interdits (pas de cri humain réaliste de douleur, pas de son « organique humide » insistant).
2. **Composition** : le compositeur écrit le thème et le motif du battement ; les agents produisent les variations et le rendu adaptatif à partir de ses motifs (main outillée). L'auteur ne fait passer aucune proposition d'agent pour de la composition humaine. Chaque piste a une fiche.
3. **Génération des SFX** : 3 essais par son ; tri en planche d'écoute (un clic pour valider) ; normalisation automatique.
4. **Normes** : musique à -18 LUFS intégrés, ambiances à -24 LUFS, crêtes SFX à -1 dBTP ; Ogg Opus (96 kbit/s musique stéréo, 64 kbit/s SFX mono) ; chargement paresseux par région pour le client web.
5. **Mixage par source** : 5 curseurs (musique, battement, combat, ambiances, interface) + option « couper le battement » (certains joueurs le trouveront anxiogène) + **mode streamer** (seule la musique « main », avec une licence publique de monétisation des vidéos).
6. **Accessibilité** : chaque information sonore a un équivalent visuel (intentions chantées de la Nourrice = aussi des pictogrammes).
7. **Extension** : si les revenus le permettent, commander au même compositeur les thèmes complets de région et de saison.

**Coût audio du MVP** : ≈ 60 $ de génération, **1 500 à 3 000 € de commande musicale** (ou partage de revenus), banques d'échantillons sous licence claire (à vérifier une par une).

---

## 13. Le spike S2 : prouver la voie avant de produire (protocole unifié v2)

- **Budget** : ≈ 80 $ de génération + petit budget de recrutement de panel [ESTIMATION : 300 à 600 €]. **Durée** : 3 semaines. **Après** la validation juridique de la liste blanche : toutes les images sont produites avec des modèles admis.
- **Matériel** : une planche fixe 16:9 (un combat à Côtebasse avec la cordée de 4 refaite, 6 Songes, la couche tactique tracée par code, les sigles), une planche du Bestiaire, une vue du Mur des Portes, déclinées en **quatre bras visuels** : (A) génération IA, divulgation diégétique ; (B) génération IA, mention sèche ; (C) pack **hybride** (bases générées sous la surface, couche code dominante) ; (D) pack **Tracé** (vectoriel par code, sans IA).
- **Échantillon** : **panel fermé** (questionnaire non indexé, images filigranées « exploration ») : au moins **200 répondants par bras**, dont **la moitié recrutée hors Discord** (joueurs de MMO tactiques et de RPG recrutés dans des communautés généralistes FR, ES, PT-BR et EN) ; les visiteurs de la fausse page publique ne voient que le pack Tracé.
- **Mesure de rejet sur une intention d'achat simulée** : chaque répondant voit le prix du Bail et choisit « je m'abonnerais / peut-être / non, à cause de… ». Le rejet compté est le « non, à cause des images ou de l'IA ».
- **Critères** : au moins 70 % jugent l'image « premium » ; moins de 20 % de rejet « slop » ; le bras A est moins rejeté que le bras B ; le sigle œil fermé est compris (et pas lu comme un avertissement) par au moins 60 % sans explication. Ces seuils sont des **hypothèses de travail**, posées avant le test et non sourcées dans l'étude.
- **Tests annexes** : dégoût face au cadavre **sur un sous-échantillon de 18-25 ans** (moins de 15 % de « dérangeant au point de ne pas jouer »), sensibilité religieuse (relecture du lexique et des images par des natifs ES et BR croyants), reconnaissance des silhouettes à 48 px.
- **Décision** : rejet ≤ 20 % et A ≥ C : voie Rêve. **Rejet entre 20 et 35 %**, ou C nettement devant A : **pipeline hybride de P2**. **Rejet > 35 %**, ou D devant A et C : **pack Tracé** (la proposition rejoint la voie code). Dans tous les cas, l'univers et le gameplay ne changent pas, grâce aux packs commutables.
- **Pas d'image générée en public** avant le verrouillage de la DA (fin 2027) : la fausse page et « Le Creux à partager » utilisent le pack Tracé.

## 14. Prompts de concept art

Usage : exploration de DA, spike S2, page Steam et marketing. Toutes ces images portent le **sigle œil fermé** et une mention de fabrication. Le titre, le logo et tout texte sont posés **par code** après génération, jamais générés. Modèles conseillés : `google/nano-banana-2.1` (avec les planches maîtresses en références dès qu'elles existent) pour les images de personnages et de scènes, `blackforestlabs/flux-3/text-to-image` pour les grands formats. Chaque prompt = **préfixe commun + prompt spécifique**, et chaque génération passe ensuite par la quantification de palette et le contour d'encre.

> **Note v2** : les prompts ci-dessous sont ceux de la v1, qui ont servi à l'exploration interne de la partie 4 (avec un modèle désormais exclu de la production). Corrections à appliquer avant toute nouvelle génération : retirer « GISANT » du préfixe (le modèle écrit le nom dans l'image) ; remplacer « head about one fifth » par « head about 2/9 of body height » ; remplacer les descriptions de classes par celles du §7.1 (tarière et treuil, harpon et ciré, échafaudage d'os, bonnet de nuit) ; remplacer « cathedral » par « vaulted hall » ; ajouter au négatif « plague doctor, beaked mask, crusader, chasuble, nun, monk, fleur-de-lis, cross pattern, halo, human skin, nude figure, brown-grey ink comic style ». Toute vue d'ensemble du dieu part d'un croquis de mise en page abstrait.

**Préfixe de style commun (à coller avant chaque prompt)**

```
GISANT dreamed-illumination style. A dark mythic fantasy illustration that blends a medieval illuminated
manuscript, gothic stained glass and Renaissance anatomical engraving. Matte painted surfaces, hand-made feel,
consistent dark ink contour lines of even weight, shading in three flat value bands, no glossy rendering.
Strictly limited palette: bone ivory #F1E6CC, crimson #A8263A, bile green #98A83A, vein blue #3A5A9E,
deep ink #1C1620, relic gold #E0AA3E used only for thin gilded accents and filigree.
Key light from the upper left like sunlight through stained glass: warm gold shafts, cool blue shadows.
The world is the body of a colossal nameless god lying dead and dreaming across the land, always depicted
as sacred architecture and landscape: ribs as cathedral flying buttresses, teeth as towers, flesh as weathered
stone and draped fabric. Never gore, no blood, no exposed organs, no real-world religious symbols.
Mood: mature, melancholic, quietly uncanny, with a hint of absurd humor. Strong readable silhouettes,
calm low-detail floors, rich detail only on walls and vaults. No text, no letters, no numbers, no logo,
no watermark, no signature.
```

**Négatif commun (si le modèle l'accepte)**

```
photorealism, glossy digital painting, 3D render look, plastic skin, lens flare, bokeh, volumetric fog haze,
anime, chibi, oversized round heads, big round eyes, cute mascot, generic fantasy plate armor, gore, blood,
exposed organs, intestines, skulls as decoration, crosses, crescents, six-pointed stars, halos of real religions,
extra fingers, deformed hands, garbled text, fake letters, watermark, clusters of small holes, neon colors,
teal or violet colors in the background
```

**1. Key art (16:9, recadrable en capsule Steam 460 × 215 et 616 × 353)**

```
Wide cinematic key art. Inside a vast cathedral carved in the ribcage of the sleeping god: ivory rib arches
rise like flying buttresses, crimson stained-glass light pours between the ribs onto a calm stone-like floor
of pale flesh. In the foreground, a party of four human adventurers fights mid-action, seen at shoulder
height in three-quarter view: a gravedigger swinging an oversized shovel, a hunchbacked bloodletter with glass
tubes on her back stretching a living tube toward an enemy, a massive reliquary-bearer with a tall gold-and-bone
cage on his back stepping in front of an ally, and a tall thin insomniac woman in a nightcap raising a lantern
on a pole. Facing them, dreamlike creatures born from memories: a coiled thorn bush with a single crimson
flower, a nervous creature made of wooden stairs, a hunched heavy mass with its head sunk into its shoulders.
On the floor, glowing diegetic markers show what the enemies will do next: simple luminous chevrons and
ring shapes on specific floor tiles, clean and geometric, clearly distinct from the painted world.
Composition leads the eye from the party to a small wooden door in the background marked with an open-palm
emblem. Epic but intimate, tense moment just before impact.
```

**2. Line-up des quatre classes (21:9, fond neutre)**

```
Character line-up sheet, four playable classes standing side by side on a plain ivory vellum background
with a thin gold filigree border, full body, three-quarter front view, same scale, same ground line,
each with a distinct silhouette readable in solid black. Adult proportions, head about one fifth of body
height. From left to right: (1) the Gravedigger, wide-based triangular silhouette, oversized iron shovel held
diagonally, leather apron, tool belt, hobnailed boots, a small lantern on a hook; (2) the Leech, hunched arc
silhouette, fan of glass tubes rising from her back, long gloves, short beaked mask pushed up on her forehead,
vials at the belt, crimson accents; (3) the Reliquary, tall rectangular silhouette, a gold and bone reliquary
cage on his back taller than his head with old bones visible inside, bone shoulder plates, arms spread in a
guarding stance, gold accents; (4) the Insomniac, very tall thin vertical silhouette, nightcap with a tiny
lantern at its tip, nightgown under a watchman's long coat, iron-shod slippers, dark blue circles under wide
open eyes, a lantern on a long pole, vein-blue accents. Each in a characteristic idle pose. Clean, readable,
model-sheet clarity.
```

**3. Héroïne : Odile Sansommeil, l'Insomniaque (2:3, portrait en pied)**

```
Full-body character illustration of Odile, an adult woman who has not slept in eleven years. Very tall and
slender, slightly stooped, nightcap whose tip ends in a tiny brass lantern, painted dark blue circles under
huge alert eyes, wild hair escaping the cap, white nightgown under a heavy vein-blue watchman's coat with
brass buttons, iron-shod slippers. She holds a lantern on a long wooden pole in one hand; with the other she
pinches the air as if moving an invisible moment from one place to another, and two faint translucent copies
of a creature's next move hover beside her, one solid and one dotted. Background: the edge of a still lake of
tears under a giant closed eyelid, eyelashes hanging from the ceiling like an inverted forest, reflections in
gold. Expression: exhausted, sharp, faintly amused. Illuminated-manuscript margin with tiny painted moths.
```

**4. Héros : Tobie Châsse, l'Échafaudeur (2:3, portrait en pied)**

```
Full-body character illustration of Tobie, a broad-shouldered middle-aged man, warm brown skin, short grey
beard, calm protective eyes. On his back he carries a tall reliquary cage of gold and bone, taller than his
head, holding the bones of his mother wrapped in faded crimson cloth; small ex-voto tokens hang from its bars.
Bone plates strapped on his shoulders, quilted ivory gambeson, heavy boots, leather straps crossing his chest.
He stands planted on a stone-like rib bridge in Côtebasse, one arm extended sideways as if shielding someone
just out of frame, and he is quietly talking to the cage over his shoulder. Shafts of gold light cut between
two enormous ivory ribs behind him; tiny town windows glow inside the ribs. Dignified, tender, slightly funny.
```

**5. Scène de combat en jeu avec UI (16:9, capture d'écran simulée)**

```
In-game screenshot mock-up of a turn-based tactics game in fixed isometric 2:1 view. A diamond grid of
9 by 11 tiles on a calm, low-detail floor of pale bone-colored flesh inside a dreamed chamber with ivory rib
pillars and a crimson stained-glass window at the back; the background is slightly desaturated and veiled in
cool blue. On the grid: four small human characters (gravedigger, leech, reliquary-bearer, insomniac) on round
teal base markers, with translucent teal ghost silhouettes showing their planned moves; four dream creatures
on diamond-shaped vermilion base markers. Vermilion tile highlights show enemy intentions, some solid and
some dotted, each marked with a small engraved roman-numeral-like tick shape (one tick or two ticks, no
letters). A braided violet line links two allies and one enemy to preview a combo. Clean flat vector user
interface framed like a book binding in ivory vellum with thin gold borders: a top bar split into two columns
of four small icon slots, a circular heart-shaped timer at top center with an ivory arc and a segmented gold
reserve arc, four ally portraits on the left, a right panel listing enemies each with a small "if-then" pair
of pictograms, a bottom bar with six square spell icons, a row of droplet pips and a row of footprint pips,
and a round confirm button. All interface elements are pictograms only, no readable text. Sharp, legible,
high contrast between the painted world and the vector overlay.
```

**6. Carte du monde (3:2, portulan)**

```
Antique portolan-style world map, hand-painted on aged ivory vellum. Lying across a cold sea, seen from above
at a slight angle, the colossal body of a nameless god forms the land itself, depicted as mountain ranges and
architecture rather than anatomy: the open jaw is a harbor bay with tooth-towers and ships, the beard is a pale
white forest, a single raised open hand rises toward a sky of gold clouds, a closed eyelid shelters a still
blue lake, an ear forms a spiral of nacre terraces, the ribcage holds a stacked city with glowing windows,
the belly is a region of pleated ochre-green vaults still veiled in mist, the far legs fade into unexplored
blank parchment. Compass roses, rhumb lines in thin gold, small painted sea creatures in the margins, empty
cartouches left blank for labels added later. Illuminated border with tiny dream creatures. No letters.
```

**7. Région : l'Œil Clos (16:9, environnement)**

```
Environment concept art: beneath an immense closed eyelid lies a perfectly still underground lake of tears.
Giant eyelashes hang from the dark curved ceiling like an inverted forest of pale trunks. The water mirrors
everything in deep vein blue with soft gold reflections. Large translucent dream bubbles rise slowly from the
lake, each containing a tiny painted scene from the god's memories (a child's stair, a spinning marble, a
garden bramble), framed like miniature illuminations. A narrow path of slippery ivory stones crosses the lake
toward a small wooden door marked with a closed-eye emblem. Two tiny human figures with lanterns give scale.
Hushed, beautiful, unsettling.
```

**8. Région : le Ventre (16:9, environnement)**

```
Environment concept art: a sequence of enormous underground naves where the dream is digested, built like a
cathedral of pleated stone drapery in bile green and dirty gold, never recognizable as intestines. Lakes of
glowing golden acid light the vaults from below, casting upward shadows. Wide terraces descend in steps;
one row of floor slabs has visibly slid sideways like a slow wave. Tiny hunched creatures cluster near the
shore, a long stitched ribbon-like creature coils along a balcony. A small party of four adventurers stands on
a ledge, their lanterns making warm points in the green gloom. Pilgrim ropes, abandoned measuring rods of a
surveyor, a faded official seal stamped on a pillar. Oppressive, majestic, eerie.
```

**9. Bestiaire (4:3, planche gravée)**

```
Bestiary plate in the style of an engraved natural-history page, ivory vellum, thin gold border and
illuminated corners, six labeled-by-symbol sections arranged in a grid, each section framed with a small
color accent (vein blue, soft crimson, bile green, gold, ivory, ink). Eight dream creatures drawn with engraved
hatching and flat color: a coiled thorn bush with one crimson flower; a nervous little creature made of wooden
stairs; a swarm of three baby teeth on tiny legs; a choir creature shaped like an open hymn book with
stained-glass mouths; a heavy hunched mass with its head sunk between its shoulders; a horned callus block with
layered strata; a floating holed glyph-like creature with missing pieces; a candle on heron legs with a flame
like a halo. Each creature shown in side view with a small black silhouette thumbnail beside it. Scientific,
curious, slightly absurd, no readable text.
```

**10. Ville-hub sociale : la Mâchoire et l'Étal entre les dents (16:9)**

```
Lively social hub at golden hour: a harbor town built on the lower jaw of the sleeping god. Gigantic ivory
teeth have become tall inhabited towers with wooden balconies, ladders, laundry lines and lanterns; a bustling
market fills the gaps between the teeth with striped awnings, stalls of dried dream-creature curios, sea salt and
nails. Fishing boats moor along the gum-colored stone quay. The sky is the vaulted palate of the god, painted
with faded ancient frescoes. Dozens of small diverse adult townsfolk in coats, aprons and nightcaps chat, trade
and gather; a tall thin official in a bone top hat measures a stall with a huge measuring rod; a street preacher
rings a hand bell under a wall of stamped posters. Warm, crowded, funny and slightly eerie.
```

**11. Moment signature : franchir la porte d'un autre joueur (16:9)**

```
Signature moment. At night, the Wall of Doors: an immense cliff of ivory jawbone pierced by thousands of small
wooden doors of every size, each with a little enamel plate above it marked only by an open-palm emblem and
simple pictograms; crowds of tiny townsfolk queue and cheer at the most popular ones. One door in the center
pulses with a heartbeat glow, crimson then blue. A party of four adventurers stands at its threshold, seen from
behind at shoulder height. Through the open door we glimpse the lair another player has built: a dreamlike
chamber where captured dream creatures, each marked by a tiny closed-eye emblem above their heads, wait in
deliberate formation, and faint geometric pictogram pairs glow above them like whispered rules, revealing
what they will do. The feeling: entering someone else's mind. Far above, the god's closed eyelid fills the sky.
```

> Note sur le décompte : la liste de sujets demandée (key art, line-up, 2 héros, combat avec UI, carte, 2 régions, bestiaire, hub, moment signature) compte 11 sujets ; les 11 prompts sont donc livrés. Pour un lot strict de 10, retirer le n° 8 (le Ventre) : c'est une région ouverte par Spasme, qui n'apparaît pas dans le MVP initial, alors que le moment signature (n° 11) est l'image la plus importante pour la page Steam.

---

## 15. Ce que cette partie transmet aux autres parties de P3

- **Au combat (D3)** : les mécaniques de terrain par région (§4.2), le pouls lumineux et sonore synchronisé sur T1 / T2 (§10.6, §12.2), les couleurs réservées et les formes (§10.3).
- **À l'économie et au modèle (D5, D6)** : aucune boutique ; tous les cosmétiques se gagnent ; le Syndic et les Annales mettent en scène le rapport mensuel public.
- **À la production (D9)** : les 13 étapes du pipeline, les outils `tools/art/`, la provenance, les packs commutables, le budget (≈ 860 $ nominal, ≈ 1 700 $ avec réserve) et la capacité (600 à 900 assets par mois en pointe).
- **Au lancement (D10)** : le key art et le moment signature, la Fiche de fabrication, la déclaration Steam, la page « Comment ce jeu est fait », le spike S2 et son seuil de bascule.
- **Paris non prouvés propres à cette partie** : la tolérance de la cible à une DA générée même diégétique ; la lisibilité d'une DA riche en combat ; le malaise face au thème du cadavre ; la compréhension du sigle œil fermé dans les trois langues ; la capacité de l'auteur à écrire seul environ 35 000 mots sans que l'on puisse l'accuser d'écrire avec une IA.
