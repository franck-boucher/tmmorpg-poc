# Comparatif des trois propositions et recommandation

**Date** : 4 décembre 2026. Document de décision, à lire en premier.
**Entrées** : les trois dossiers consolidés ([P1 LENDEMORT](p1-lendemort/DOSSIER.md), [P2 ÉTIAGE](p2-etiage/DOSSIER.md), [P3 GISANT](p3-gisant/DOSSIER.md)), la [note de sélection](SELECTION.md) et le [document maître de l'étude](../etude/00-synthese/SECRETS-DU-SUCCES.md) (les 14 lois du succès).
**Rappel du cadrage** : viser le pari (12 000 à 20 000 payants et au-delà, risque accepté) ; dev solo, tout est produit par des agents ; PC et navigateur d'abord ; PEGI 16 ; une voie de direction artistique par proposition (code, hybride, IA à fond) ; univers 100 % original, jamais présenté comme le successeur d'un jeu existant ; modèle économique tranché par les données.

> **La recommandation en trois lignes.** On retient **LENDEMORT (P1, art par le code)** comme base, avec huit greffes prises à ÉTIAGE et à GISANT. C'est la seule proposition sans facteur proche de zéro, et ses risques se testent en 12 semaines pour quelques milliers d'euros. Elle a deux faiblesses, que les greffes et les portes de décision traitent : un aimant moins fort que celui d'ÉTIAGE, et un scénario central qui ne paie pas de salaire. Les six prochaines semaines servent à le prouver ou à l'infirmer : prototype de combat, art en moteur, puis ouverture du fake door.

> **Images de ce document.** Les key arts ci-dessous sont des **images d'exploration générées par IA** pendant la conception, y compris pour LENDEMORT dont la voie interdit pourtant toute image générée en jeu et dans le marketing. Aucune n'est un visuel du jeu. Seuls les rendus marqués « rendu du code » montrent ce que la production sait faire aujourd'hui.

---

## Sommaire

1. [Les trois propositions, une page chacune](#1-les-trois-propositions-une-page-chacune)
2. [Tableau comparatif sur les 14 lois du succès](#2-tableau-comparatif-sur-les-14-lois-du-succès)
3. [Faisabilité, potentiel, risque, direction artistique](#3-faisabilité-potentiel-risque-direction-artistique)
4. [La recommandation](#4-la-recommandation)
5. [Les décisions à prendre maintenant](#5-les-décisions-à-prendre-maintenant)
6. [Le plan des six prochaines semaines](#6-le-plan-des-six-prochaines-semaines)
7. [Ce qui ferait changer la recommandation](#7-ce-qui-ferait-changer-la-recommandation)
- [Annexe : comparabilité des chiffres](#annexe--comparabilité-des-chiffres)

---

## 1. Les trois propositions, une page chacune

### P1. LENDEMORT : « MMO tactique au tour par tour, coopératif, monde partagé »

> **« Ici, personne ne joue seul, même quand ses amis dorment. »**

![LENDEMORT : key art d'exploration, le quai de Port-Glas au crépuscule (image générée par IA, conception)](p1-lendemort/concept-art/01-key-art-quai.png)

*Image d'exploration générée par IA pendant la conception. Elle ne sert ni d'asset ni de cible de production.*

| La grille des Salines (rendu du code) | La Porteuse (rendu du code) |
|---|---|
| ![LENDEMORT : grille de combat isométrique tracée par du code](p1-lendemort/concept-art/svg/rendus/02-grille-combat-salines.png) | ![LENDEMORT : marionnette de la Porteuse tracée par du code](p1-lendemort/concept-art/svg/rendus/01-personnage-porteuse.png) |

*Rendus de SVG écrits par un agent, sans image source. La grammaire du style est là, mais le rendu reste trop « flat design » : d'où la DA durcie et le spike S2 refait en moteur.*

| | |
|---|---|
| **L'idée** | La Mort est en grève depuis 312 ans. Les joueurs, les **Entendants**, sont les seuls à pouvoir faire sonner les Sept Glas, et chaque Glas fait repartir des gens qu'on aime. Satire noire et mélancolie. |
| **L'idée folle** | **Les absents jouent encore.** Un joueur déconnecté reste dans le monde en **Ombre**, silhouette noire bordée d'or, jouée par le **Testament** qu'il a écrit (6 à 12 règles, sans LLM). Les présents la recrutent ; à son retour, il lit ce que son Ombre a fait. |
| **Combat** | **Phase de cordée** : tous les alliés jouent dans la même phase, dans l'ordre qu'ils veulent, avec résolution immédiate. Bougie de 30 s, réserve de 90 s rechargée de 20 s à chaque phase, mode sans minuteur votable. Ennemis télégraphiés, **Accords** entre deux alliés, critiques au placement. |
| **Solo et escouade** | **Régie** : en solo, on pilote soi-même 1 à 2 compagnons, y compris ses propres personnages. Compagnon à 80 %, sans butin ; +35 % de butin par humain. |
| **Viralité** | **Clip jouable** : chaque coup d'éclat devient un défi d'un tour, rejouable sans compte dans le navigateur. |
| **Social et monde** | Un seul monde, Promotions mensuelles, **Allégeance** Agence contre Syndicat, Chantiers, Arène 2v2. |
| **Modèle** | Porte gratuite (niveaux 1-15) + **Contrat** unique à 14,99 € en accès anticipé, 19,99 € à la 1.0, qui inclut tout l'arc. **Cercle des Mécènes** cosmétique à 4,99 €/mois, facultatif. |
| **DA** | **Voie code** : théâtre de papier et d'ombres, 16 teintes, marionnettes riggées, linter. Thèmes musicaux confiés à un compositeur humain. |
| **Calendrier** | Spikes jusqu'à fin février 2027 ; **accès anticipé en septembre 2028** (FR, EN, ES ; PT-BR six mois plus tard) ; 1.0 visée en septembre 2029. |
| **Coût** | MVP d'alpha : 2 200 à 3 090 sessions d'agent. Avant lancement, hors salaire : ~26 k€ si Anthropic confirme l'usage commercial, ~80 k€ s'il faut passer par l'API. |
| **Projections** | Payants actifs à EA+12 / EA+36 : ~225 / ~335 (pessimiste, 45 %) ; **~2 000 / ~3 300 (central, 45 %)** ; ~11 200 / ~18 200 (optimiste, 10 %). Le central fait vivre le jeu (+1 280 €/mois), **il ne paie pas de salaire**. |

**Forces.** C'est le seul consensus du jury (79,3, avec 2 points d'écart). Il répond directement au premier motif de départ du genre, la solitude. Son fossé est difficile à copier pour l'installé : une équipe gratuite faite de vrais joueurs cannibaliserait le multi-compte et le mode héros payant. Les assets ne coûtent rien et la preuve anti-IA est vérifiable (fichier source, historique git, timelapse).
**Faiblesses.** L'aimant est moins fort qu'un départ à égalité daté. Le business central ne paie pas de salaire. La prémisse « la Mort en grève » a des ancêtres littéraires, d'où un angle de repli déjà préparé, « le Rachat ». Le papier en code risque d'être lu comme « mignon, lisse, mobile ». Enfin, le contenu de l'accès anticipé a été doublé après les critiques, ce qui menace la petite boucle.
**Ce que seuls les tests trancheront.** Le plaisir de la phase de cordée et l'équilibre entre Ombres et humains (S1), la tenue esthétique du papier en code (S2), la conversion du Clip et le coût d'acquisition (S3).

---

### P2. ÉTIAGE : « MMO tactique au tour par tour, coopératif, à marées »

> **« Quand la mer se retire, on y va ensemble. »** (ES *Estiaje*, PT-BR *Estiagem*, EN *Low Tide*)

![ÉTIAGE : key art d'exploration, le Jour de Décrue (base générée par IA, usage interne)](p2-etiage/concept-art/01-key-art-jour-de-decrue.png)

*Base générée par IA, usage interne. La key art publique sera composée en moteur.*

| Base générée (Vasières) | La même après quantification par le code |
|---|---|
| ![ÉTIAGE : Vasières de Mornegrève, base générée](p2-etiage/concept-art/07-vasieres-de-mornegreve.png) | ![ÉTIAGE : Vasières après quantification de palette par script](p2-etiage/concept-art/12-vasieres-apres-quantification-code.png) |

| | |
|---|---|
| **L'idée** | Deux fois par an, la mer se retire et découvre une civilisation engloutie aux lois absurdes : la **Strate**. Tout le serveur y plonge le même jour, à puissance normalisée. Dix semaines plus tard, la **Remontée** rassemble tout le monde vers la citadelle. |
| **L'idée folle** | **Un MMO dont la carte respire.** Une zone émerge chaque jeudi à 20 h, et la carte rétrécit pour rassembler, jamais pour éliminer. Chaque Strate laisse une île-citadelle permanente, et son équipement devient des **reliques d'époque**. Rien n'est détruit. |
| **Combat** | Le plan d'abord, puis la résolution : une **file d'engagement** réordonnable et un **verrou d'équipe**, puis la file se résout d'un bloc. Ni course au clic ni avantage de latence. L'eau monte d'un cran tous les N tours. Chaque classe a une **Épiphanie** par combat. |
| **Solo et escouade** | Deux **Repêchés** pilotables à la main (escouade de 3 dans un seul client), à 75 % de l'efficacité d'un humain. |
| **Social et monde** | Monde permanent (Haute-Pile et les Hauts), cohorte datée, **Concessions** entre Compagnies, ligue de Joutes permanente, Grimoire. |
| **Modèle** | **Gratuit pour toujours + Abonnement à 6,99 €/mois**, avec pause automatique, Garantie de marée et boutique entièrement gagnable en jeu. Plan B, le Billet de Strate à 14,99 €. |
| **DA** | **Voie hybride resserrée** : seuls les fonds lointains, les matières et les planches de référence sont générés. Personnages, créatures, plateau, interface et key art sont faits par le code. Aucun son généré. |
| **Calendrier** | G0 au 30 avril 2027 ; **accès anticipé le 1er juin 2028 avec la Strate 0** ; Strate I le 30 novembre 2028. FR, EN, ES, PT-BR à l'accès anticipé. |
| **Coût** | 2 200 à 3 200 sessions avant l'accès anticipé. Budget avant revenus : 6,5 à 8 k€ (chemin minimal), ~28 k€ (central), ~51 k€ (haut), hors rémunération. |
| **Projections** | Abonnés à M12 / M36 : ~270 / ~300 (pessimiste) ; **~1 080 / ~1 440 (central)** ; ~8 150 / ~13 300 (pari, qui exige ≥ 90 000 préinscrits et 150 000 wishlists à G3). Sans l'effet Strate, le central tombe à ~425 abonnés. |

**Forces.** C'est le meilleur aimant mesuré de l'étude : un serveur neuf multiplie la fréquentation par 2,3 à 4,8. ÉTIAGE le transforme en institution, sans fragmenter le monde et sans wipe. C'est le premier choix du juré marché (81), avec un nom trilingue et l'accroche la plus « événement » du lot. Son combat est le plus équitable entre l'Europe et l'Amérique latine.
**Faiblesses.** Une civilisation neuve tous les six mois, c'est un tapis roulant de production dont le coût réel ne sera connu qu'avec la Strate 0. Le rendez-vous du jeudi 20 h crée une pression de calendrier pour l'adulte à 5 h par semaine. Le modèle « gratuit + abonnement » est le plus faible des simulations de l'étude. Le système est dense (Lest, reliques, Remontée, Concessions, Épiphanies, mutateurs). Le juré joueurs lui a donné la note la plus basse (54).
**Ce que seuls les tests trancheront.** L'effet Strate sur la rétention (mesurable dès juillet 2028), le coût de production d'une Strate, la tenue du shader hybride face au procès en « slop », et l'audience d'une IP sans marque.

---

### P3. GISANT : « MMO tactique au tour par tour. Les donjons sont les antres des autres joueurs. »

> **« Qu'est-ce que tu cacherais au fond de ton Creux ? »** (nom de travail ; cinq noms inventés en test)

![GISANT : key art d'exploration, une cordée sous une voûte de côtes (image générée par IA, modèle exclu depuis)](p3-gisant/concept-art/01-key-art-cathedrale-des-cotes.png)

*Image générée par IA (sigle « œil fermé ») avec un modèle exclu depuis de la production. Interne, ni publiable ni réutilisable ; elle montre des classes abandonnées.*

![GISANT : le Mur des Portes, porte ouverte sur l'antre d'un autre joueur (exploration IA)](p3-gisant/concept-art/11-mur-des-portes-porte-ouverte.png)

| | |
|---|---|
| **L'idée** | Chaque joueur creuse un **Creux** dans le cadavre d'un dieu qui rêve. Il y place les **Songes** qu'il a capturés et les programme en **Consignes** muettes (des icônes). Pendant qu'il dort, d'autres viennent y combattre. |
| **L'idée folle** | **L'auteur écrit les règles, les joueurs écrivent les donjons, la machine rêve les formes.** La divulgation de l'IA devient la fiction : ce que rêve le dieu porte l'œil fermé, ce que bâtissent les humains porte la main. |
| **Combat** | **Le Battement** : toute l'équipe planifie en même temps sur deux temps (T1, T2), contre des intentions ennemies affichées. Souffle 5, Pas 4 ; 40 s par tour, mode entre amis sans minuteur. C'est le pari combat le plus audacieux du lot. |
| **Solo et escouade** | Deux **Rêvés** (Parasites capturés) pilotés à la main. Seuls les Grands Creux de Confrérie sont fermés au joueur solo. |
| **Social et monde** | Surtout asynchrone (les antres, le rapport du matin), plus des **Foyers** publics qu'on rejoint au battement suivant, des JcJ 2v2 et 3v3 dès l'accès anticipé et des boss de monde jusqu'à 200 joueurs. |
| **Modèle** | Zone gratuite illimitée (niveaux 1-20) + **Bail à 6,99 €/mois** par humain, qui ne vend que ce qui existe. **Aucune boutique, jamais.** Le Creux reste jouable par les autres quand le Bail prend fin. |
| **DA** | **Voie IA à fond**, « enluminure rêvée » : le Rêve est généré (sur des modèles autorisés, normalisé par code), le Tracé tactique est fait en code et jamais retiré. Le modèle Nano Banana est exclu jusqu'à validation par un avocat. Aucune image générée publique avant novembre 2027. |
| **Calendrier** | Spikes de mars à août 2027, G1 au 31 août 2027 ; **accès anticipé en octobre 2028** (FR et EN complets) ; 1.0 en 2030. |
| **Coût** | MVP réestimé à **~4 460 sessions d'agent**, soit 1,6 fois le MVP type. Branche A (dans le cadrage) : ~4 000 € de tests ; branche B (le pari) : ~72 k€ de trésorerie avant l'accès anticipé, plus les Commercial Terms (API à ~25-36 k$). |
| **Projections** | Baux à M12 : ~190 (pessimiste) ; **~2 370 (central, qui exige déjà deux fois l'acquisition et 1,5 fois la conversion du scénario équivalent de l'étude)** ; ~20 800 (pari, activé si ≥ 150 000 wishlists et K-factor des liens ≥ 0,3). |

**Forces.** C'est le plafond le plus haut. Seule P3 casse durablement la sécheresse de contenu d'un solo, puisque les donjons sont produits par les joueurs et certifiés par simulation. Elle se diffuse par lien, son contenu sans texte est multilingue par nature, et c'est l'idée la plus facile à pitcher du lot.
**Faiblesses.** Elle cumule les inconnues : il faut assez de bâtisseurs, un combat simultané plaisant (or personne ne le demande) et un public qui tolère l'art généré dans un jeu payant (19 avis francophones sur 24 y sont hostiles dans l'étude). C'est aussi le MVP le plus gros. Le cadavre peut repousser (dégoût, trypophobie) et le jeu risque l'étiquette « Clash au tour par tour ». Enfin, le pari sort explicitement du cadrage budgétaire.
**Ce que seuls les tests trancheront.** S3 (combat simultané, sans art), S2 (panel sur l'art généré, avec bascule vers l'hybride dès 20 % de rejet), S1 (taux de bâtisseurs), S4 (agent-solveur contre l'économie).

---

## 2. Tableau comparatif sur les 14 lois du succès

Notes sur 5, données par l'analyste à partir des dossiers [ESTIMATION]. Elles servent à **classer**, pas à mesurer : aucune proposition n'a encore été jouée. Les lois 1 et 2 sont des seuils (une note faible y est éliminatoire) ; le succès est multiplicatif, donc **la note la plus basse compte autant que le total**.

| # | Loi | P1 LENDEMORT | P2 ÉTIAGE | P3 GISANT |
|---|---|---|---|---|
| 1 | **Confiance** (rien de vendu ne touche la puissance ; un modèle figé) | **4,5** : charte en 11 points, aucune monnaie premium, tout l'arc dans le Contrat ; trois étages (Contrat, cosmétiques, Mécènes) à garder lisibles | **4** : abonnement avec pause automatique et boutique gagnable ; plan B Billet de Strate (changement de modèle possible avant l'accès anticipé) | **4,5** : aucune boutique, le Bail ne vend que ce qui existe, le Creux survit au Bail |
| 2 | **Idée nette** (une phrase, un verbe) | **4** : « les absents jouent encore » ; trois idées (Ombres, cordée, Clip) au lieu d'une | **4** : « la mer se retire, on y plonge tous le même jour » ; système dense derrière | **4** : la phrase la plus pitchable ; mais maker + combat simultané + capture + IA |
| 3 | **Les autres joueurs** (le produit, ce sont les autres) | **5** : même les absents aident ; +35 % par humain ; Veillée, Attroupements | **4,5** : cohorte datée, Remontée qui concentre la population, Corne | **3,5** : social surtout asynchrone ; Foyers en rattrapage ; risque de « monde peu habité » |
| 4 | **Temps de l'adulte** (rien de quotidien, tout rattrapable) | **5** : aucune quotidienne, Élan hors ligne, combats de 2-4 min, Ombre active pendant l'absence | **3,5** : Échos et Courant porteur pour rattraper, mais un rendez-vous hebdomadaire daté | **4,5** : asynchrone par nature, rapport du matin, aucun minuteur hors combat |
| 5 | **Prestige gagné** | **4,5** : Glas fêlés, Renommée posthume, 10 Échelons, objets nommés, rien de vendu | **5** : reliques d'époque, Grimoire, citadelle gravée, tampons DÉMENTI | **4,5** : Panthéon, Grimoire, Respect ; tout se gagne |
| 6 | **Zéro temps mort** (diagnostic B, remède C) | **4** : phase de cordée fluide, contre-mesures à la course au clic ; reste à prouver | **4** : plan puis résolution, équitable en latence ; on attend le dernier qui valide | **3,5** : le plus radical ; charge mentale la plus haute ; remède que personne ne demande |
| 7 | **Régularité** (la cadence bat le volume) | **3,5** : Promotions mensuelles, saisons ; zones et textes faits main (~45 000 mots au MVP) | **3** : calendrier public de 26 semaines, mais une Strate par semestre au coût inconnu | **4,5** : le contenu vient des joueurs ; Spasmes toutes les deux semaines |
| 8 | **Aimant ≠ piège** (attirer, puis retenir au mois 3) | **4** : piège fort (Ombres, rapport d'absence), aimant moyen (Promotions, Clip) | **4,5** : aimant le mieux mesuré, piège par la permanence des acquis | **4** : aimant par lien, piège par son propre Creux visité |
| 9 | **Premier verdict** (une seule chance) | **4** : accès anticipé large (3 zones, 6 classes), aucune date publique | **3,5** : Strate 0 au jour 1 ; MVP réduit de 40 %, donc plus mince | **3** : catalogue de Creux encore vide au lancement (100 Antres d'amorçage) ; MVP le plus lourd |
| 10 | **Identité contrainte** (le générique tue) | **4** : convention Ombre noire et or, papier vérifié par linter ; risque « flat design » et papercraft courant | **3,5** : carte marine gravée et nacre ; risque du rendu « BD encrée propre » des modèles | **3** : richesse maximale, mais « look IA » et risque de rejet du cadavre |
| 11 | **Transparence IA** (on punit la dissimulation ; le contenu perçu reste rejeté) | **5** : aucune image générée en jeu ni en marketing, preuve par git ; images d'exploration divulguées | **4** : fiche de fabrication par asset ; contenu généré limité aux fonds lointains | **3** : divulgation exemplaire et diégétique, mais du contenu perçu généré face au public le plus hostile mesuré |
| 12 | **Friction nulle** | **5** : client web de moins de 15 Mo, Clip sans compte, moins de 5 s | **4,5** : premier combat en moins de 90 s depuis un lien, Plongée du jour | **4,5** : Creux jouable par lien sans compte ; assets plus lourds |
| 13 | **Petite boucle parfaite** | **3,5** : MVP d'alpha à une boucle, mais contenu d'accès anticipé doublé | **3,5** : MVP réduit, mais la machinerie de Strate en second système | **2,5** : ~4 460 sessions ; maker, capture, combat simultané, JcJ et boss de monde |
| 14 | **Audience construite avant** | **4** : Clip et fake door dès février 2027, devlogs, Faire-part | **3,5** : fake door de janvier à avril 2027, Plongée du jour, Strates en événements Steam | **3,5** : satellite viral en juillet 2027, mais aucune image publique avant novembre 2027 |
| | **Total (sur 70)** | **60** | **55** | **52,5** |
| | **Note la plus basse** | **3,5** (lois 7, 13) | **3** (loi 7) | **2,5** (loi 13), **3** (lois 9, 10, 11) |
| | **Jury de sélection** (moyenne / écart) | 79,3 / 2 | 68,3 / 27 | 69,3 / 8 |

**Les trois tests éliminatoires issus des voix des joueurs** ([document maître §8.3](../etude/00-synthese/SECRETS-DU-SUCCES.md)) :

| Test | P1 | P2 | P3 |
|---|---|---|---|
| **Test du conseil** : un vétéran peut-il dire « fais du multi » ou « ne joue pas seul » ? | Passe : Régie gratuite, groupe humain 2,5 à 3 fois plus rentable, Ombres | Passe : Repêchés pilotables, un humain = un client | Passe, avec une réserve : les Grands Creux de Confrérie sont fermés au solo |
| **Test du premier contact** : premier combat en moins de 5 min, sans téléphone ni boutique | Passe (moins de 5 s) | Passe (moins de 90 s) | Passe (lien sans compte) |
| **Test de l'étiquette** : peut-on le résumer par « un énième MMO tour par tour » ? | Risque modéré : l'accroche doit rester « Ombres », pas « genre » | Risque faible : l'accroche est un événement | Risque d'une autre étiquette : « Clash au tour par tour » (R20) |

---

## 3. Faisabilité, potentiel, risque, direction artistique

| Critère | P1 LENDEMORT | P2 ÉTIAGE | P3 GISANT |
|---|---|---|---|
| **Approche DA** | **Code** : théâtre de papier et d'ombres, 16 teintes + 3 carnations, marionnettes à 17 pièces, linter d'art, timelapses depuis git. Zéro image générée en jeu. | **Hybride** : fonds lointains, matières et références générés, puis quantifiés et encrés par le code ; personnages, créatures, plateau et interface en code. Divulgation pièce par pièce. | **IA à fond** : Rêve généré (Z-Image, FLUX), normalisé par code ; Tracé tactique en code ; trois sigles (œil fermé, main outillée, main). |
| **Coût d'assets** | Nul (code) | fal, faible (bases) | ~1 700 $ sur le MVP, puis 60-120 $/mois |
| **MVP (sessions d'agent)** | 2 200-3 090 (alpha à une boucle) + 2 500-3 500 (contenu de l'accès anticipé) | 2 200-3 200 avant l'accès anticipé | ~4 460 (confiance faible à moyenne) |
| **Accès anticipé** | Septembre 2028 | 1er juin 2028 | Octobre 2028 |
| **Budget avant lancement, hors salaire** | ~26 k€ (Anthropic confirme) / ~80 k€ (API) | 6,5-8 k€ / ~28 k€ / ~51 k€ | Branche A ~4 k€ (tests) ; branche B ~72 k€ de trésorerie + API ~25-36 k$ |
| **Respect du cadrage « abonnement Claude seul »** | Pour la création, oui ; écarts listés pour l'exploitation (hébergement, transcréation, compositeur, avocat) | Chemin minimal dans le cadrage, au prix de sacrifices | Le pari sort du cadrage, et le dossier le dit en tête |
| **Multiplicateur de faisabilité** (grille de l'étude) | 1,0 | 0,9 [ESTIMATION] : cadence de Strate | 0,7 [ESTIMATION] : masse critique de bâtisseurs requise (la v1 annonçait 0,85, retiré par la v2) |
| **Potentiel central** | ~2 000 payants actifs à EA+12, ~3 300 à EA+36 | ~1 080 abonnés à M12, ~1 440 à M36 | ~2 370 Baux à M12 (hypothèses les plus optimistes) |
| **Potentiel pari** | ~11 200 / ~18 200 payants actifs (≈ 10 %) | ~8 150 / ~13 300 abonnés | ~20 800 Baux à M12 |
| **Porte d'activation du pari** | Implicite (G3 : 50 000 wishlists) | ≥ 90 000 préinscrits et 150 000 wishlists à G3 | ≥ 150 000 wishlists, K-factor ≥ 0,3, J7 du Playtest ≥ 45 % |
| **Risques à 20 (avant parade)** | Usage commercial Anthropic ; épuisement du dev ; divulgation incomplète | Audience insuffisante | Rejet de la DA générée ; manque de bâtisseurs ; épuisement ; trésorerie personnelle |
| **Risque le plus coûteux à découvrir tard** | Le papier lu comme « enfantin » (S2, 6 semaines) | Une Strate coûte trop cher à produire (connu en 2028) | Les bâtisseurs ne bâtissent pas (S1, été 2027) |
| **Réversibilité** | Haute : si le papier échoue, le pipeline hybride de P2 sert de repli sans toucher au design | Moyenne : repli code ou 3D vers sprites | Moyenne : bascule hybride à 20 % de rejet, Tracé seul à 35 % |
| **Fossé face à l'installé** | Fort : une équipe gratuite de vrais joueurs cannibaliserait son multi-compte | Moyen : l'installé sait faire des serveurs à départ égal | Fort : aucun MMO tactique n'a de donjons de joueurs |

**Lecture.** P1 est la plus faisable et la plus sûre par unité de risque. P3 a le plafond le plus haut, mais le plus de facteurs proches de zéro. P2 a le meilleur aimant et la production la plus exposée dans la durée. Ce n'est pas P1 qui a le meilleur scénario central : sur le papier, c'est P3, puis P1, puis P2. Mais le central de P3 repose sur des hypothèses que l'étude ne soutient pas encore, et les trois dossiers ne mesurent pas leurs payants dans la même unité (voir l'annexe).

---

## 4. La recommandation

### 4.1 On retient LENDEMORT (P1), comme base

**Pourquoi celle-ci.**

1. **Aucun facteur proche de zéro.** Le succès est multiplicatif : une seule loi ratée annule les autres. LENDEMORT a le meilleur total (60 sur 70), et surtout la meilleure note plancher (3,5). GISANT a un zéro potentiel sur les lois 11 et 13 : l'art généré face à la cible la plus hostile, et le scope le plus lourd. ÉTIAGE en a un sur la loi 7 : la cadence de Strate, dont le coût est inconnu jusqu'en 2028.
2. **Le seul consensus.** Premier ou deuxième pour les trois jurés, avec 2 points d'écart. Aucun juré ne lui trouve de faille rédhibitoire.
3. **Il attaque la cause racine.** L'étude montre que le genre meurt de solitude, causée par le tour séquentiel et le multi-compte. Les Ombres, la Régie gratuite et la phase de cordée cassent la chaîne au premier maillon, et l'installé ne peut pas les copier sans se renier.
4. **Le risque est concentré là où il coûte le moins à tester.** Les trois inconnues décisives (plaisir de la cordée, tenue du papier, viralité du Clip) se tranchent en 12 semaines, pour 2 à 3,5 k€ hors abonnement. Les inconnues de GISANT se tranchent en neuf mois, et celle d'ÉTIAGE (le coût d'une Strate) seulement après le lancement.
5. **La position la plus forte sur l'IA.** « Aucune image générée, et voici le fichier source » est l'argument le plus solide face à la cible. Il est aussi réversible : si le papier échoue, on bascule sur l'hybride d'ÉTIAGE sans changer le jeu.
6. **Il ne renonce pas à l'audace.** Ombres jouées par Testament, phase de cordée, Clip jouable, Mort en grève : ce sont trois ruptures de genre et un univers qui ne ressemble à rien d'existant. Le cadrage demande de « tout chambouler » ; P1 le fait sur le combat et le social, là où le genre est malade, plutôt que sur la production d'images, là où la cible est hostile.

**Ce que la recommandation n'efface pas.** Le scénario central de P1 **ne paie pas de salaire** (~2 000 payants actifs à EA+12, +1 280 €/mois). L'ambition de 12 000 à 20 000 payants correspond à son scénario optimiste, à environ 10 % de probabilité. C'est vrai des trois propositions : aucune ne place le pari dans son central. P1 est celle qui y arrive avec le moins de conditions préalables non prouvées.

### 4.2 À quelles conditions

| # | Condition | Mesure | Échéance |
|---|---|---|---|
| C1 | **Droits sur le code** : Anthropic confirme par écrit l'usage commercial sous Max ou Ultra, ou tu acceptes le budget API | Porte S0 | 31 janvier 2027 |
| C2 | **La phase de cordée est un plaisir** | S1 : préférée au séquentiel par ≥ 65 %, stress ≤ 2,5/5 (≤ 3 pour le quartile lent), « jouer avec des bots » ≤ 20 %, Régie agréable ≥ 60 %, ≥ 24 joueurs | Semaine 5 |
| C3 | **Le papier en code tient la comparaison** | S2 : ≥ 70 % « premium », ≤ 25 % « enfantin ou mobile », ≥ 90 % de reconnaissance des classes, aucune connotation, ≥ 50 répondants de 28 à 41 ans | Semaine 5 |
| C4 | **L'accroche prend et la viralité existe** | S3 : ≥ 2 000 e-mails, ≥ 35 % des ouvertures de Clip qui jouent le tour, coût par compte mesuré, prémisse rattachée à une œuvre existante par ≤ 20 % | G0, 26 février 2027 |
| C5 | **Le modèle économique est tranché par les données** | Le fake door compare Contrat seul, Contrat + Mécènes et abonnement d'accès. Le gagnant est figé **avant** l'accès anticipé, et ne change plus jamais après | G0 |
| C6 | **La petite boucle d'abord** | Le contenu doublé de l'accès anticipé est un **plafond, pas un engagement** : recalculé à G2 sur le débit mesuré, avec une version de repli à 2 zones, 4 classes et 1 donjon | G2, novembre 2027 |
| C7 | **Le pari se déclare sur des mesures** | Les leviers du pari ne s'activent qu'à la porte G3 (voir la greffe G8) ; la règle d'arrêt (< 800 payants actifs à EA+12) est acceptée dès maintenant | G3, été 2028 |

### 4.3 Ce qu'on greffe des deux autres

| # | Greffe | Origine | Ce qu'elle corrige dans P1 | Coût | Quand |
|---|---|---|---|---|---|
| G1 | **Bras E « plan puis résolution »** dans le spike S1 : file d'engagement réordonnable et verrou d'équipe de 3 s, comparés à la phase de cordée | ÉTIAGE §5.3 | Équité de latence entre Lyon et São Paulo, et repli tout prêt si la cordée tourne à la course | ~1 semaine d'agent (même moteur de règles) | Semaines 4-5 |
| G2 | **Arène à planification simultanée et cachée des deux camps** | ÉTIAGE (Joutes), GISANT (temps caché) | Un JcJ au tour par tour sans asymétrie d'information ni temps mort | Inclus dans l'Arène 2v2 | Contenu de l'accès anticipé |
| G3 | **Ouvertures de saison datées et rien d'effacé** : chaque saison s'ouvre sur un rendez-vous public (« le Glas sonne jeudi à 20 h »), la carte de saison se resserre quand la population baisse, et l'écran de fin de saison affiche d'abord ce qui reste | ÉTIAGE (Décrue, Remontée, fiche « ce qui reste ») | L'aimant, point faible de P1 (loi 8), sans le tapis roulant des Strates | Design de saison, sans nouvelle machinerie | Saison 1 (EA+3) |
| G4 | **Décote ×0,6 des cohortes auto-sélectionnées** (Discord, Playtest) avant toute comparaison avec un seuil de porte | ÉTIAGE §19.1 | Des portes de décision biaisées par les fans | Nul | Dès G0 |
| G5 | **Pipeline de quantification de palette** comme repli prêt si S2 échoue deux fois | ÉTIAGE (`quantize_palette.py`) | Rend crédible la bascule hybride sans réinventer l'outil | Déjà écrit | Si S2 échoue |
| G6 | **Trois sigles de provenance** sur chaque asset : œil fermé (généré : uniquement les 12 images d'exploration), main outillée (code écrit avec des agents), main (textes, thèmes du compositeur) | GISANT §17.2 | Rend la divulgation lisible objet par objet, au lieu d'une seule page | Faible (le registre de provenance existe) | Page « Comment ce jeu est fait » |
| G7 | **Testament en grammaire d'icônes muettes**, et **red team « agent-solveur »** qui pilote le client avant de figer l'économie ; la porte gratuite ne produit rien d'échangeable | GISANT (Consignes, S4, anti-bot) | Testament lisible en quatre langues sans traduction ; économie conçue contre l'agent-botteur | Éditeur de Testament ; spike S4 de 2 à 3 semaines | Phase 1 (prototype) |
| G8 | **Plan survie et plan pari, avec une porte d'activation chiffrée** : à G3, ≥ 150 000 wishlists, K-factor des Clips ≥ 0,3 et J7 du Playtest ≥ 45 % déclenchent les leviers du pari (Promotion de lancement avec 30 créateurs en 4 langues, PT-BR dès l'accès anticipé, infrastructure testée à 20 000 simultanés). Avant cela, aucun euro du pari n'est engagé | GISANT §16.4, ÉTIAGE §19.2 | Assume le pari sans en payer le coût avant d'en avoir la preuve | Nul avant G3 | G3 |

**Ce qu'on ne greffe pas, et pourquoi.** La machinerie de Strate d'ÉTIAGE à l'accès anticipé : c'est un second jeu à produire. Le Battement à deux temps de GISANT : charge mentale et refonte complète ; il reste en réserve si les bras B et E échouent tous deux. L'art généré de GISANT : il contredit la voie code et sa preuve. **Le Creux** reste en revanche la piste longue de P1. Les Caveaux de Confrérie, prévus après l'accès anticipé, sont la porte d'entrée d'un contenu produit par les joueurs et certifié par simulation, à envisager après la 1.0 si les bâtisseurs existent.

### 4.4 Les deux autres propositions ne sont pas jetées

- **ÉTIAGE est le plan B désigné.** Il redevient candidat si S3 échoue sur toutes les variantes (< 2 000 e-mails), ou si le test des trois pitchs (semaine 5) montre que l'accroche « événement » bat nettement l'accroche « expérience ».
- **GISANT est la réserve de plafond.** Son Creux est la meilleure réponse connue à la sécheresse de contenu d'un solo. Il revient à l'ordre du jour après la 1.0 de P1, sous forme de module, si les Caveaux montrent une vraie population de bâtisseurs.

---

## 5. Les décisions à prendre maintenant

Ces décisions te reviennent. Aucune ne peut être prise par un agent, et les six semaines du plan en dépendent.

| # | Décision | Options | Recommandation | Échéance |
|---|---|---|---|---|
| 1 | **Retenir LENDEMORT comme base**, avec les greffes G1 à G8 | P1 / P2 / P3 / attendre le test des pitchs | P1 + greffes ; le test des pitchs de la semaine 5 sert de contrôle, pas de préalable | Cette semaine |
| 2 | **Écrire à Anthropic** pour obtenir une confirmation écrite de l'usage commercial de Claude Code sous Max ou Ultra (c'est toi qui envoies la demande), et **décider dès maintenant** de ce que tu feras sans réponse au 31 janvier | (a) budget API, ~55 k€ avant lancement (~80 k€ de budget total hors salaire) ; (b) prototype non commercial en attendant ; (c) arrêt | Envoyer la semaine 1 ; préparer la position (b) comme défaut | Envoi semaine 1, porte S0 au 31 janvier 2027 |
| 3 | **Budget hors abonnement des six semaines** | ~2 à 3,5 k€ : panels rémunérés S1 et S2 (~1,3-2 k€), test d'acquisition payante (500-1 000 €, lancé en semaine 6), domaine et landing, consultation d'avocat facultative (300-800 €) | Oui : sans panels rémunérés, les portes sont biaisées | Semaine 1 |
| 4 | **Principe des écarts au cadrage** pour la suite : hébergement (~400-460 €/mois après lancement), transcréation native (2 000-3 500 € par langue), compositeur en partage de revenus (~3 % du net), avocat et comptable (~6 k€ + 120-240 €/mois) | Accepter le principe / refuser (et accepter les risques listés au dossier P1 §21.1) | Accepter le principe ; les montants se valident à G0 | G0 (26 février 2027) |
| 5 | **Subsistance et règle d'arrêt** : de quoi vis-tu pendant ~21 mois avant le lancement (~68 k€ avec 2 000 €/mois si Anthropic confirme) ? Acceptes-tu que le central ne paie pas de salaire, et la règle d'arrêt (< 800 payants actifs à EA+12) ? | Oui / non / financement à chercher (aides CNC, FAJV) | À trancher honnêtement avant G0 : c'est le risque R6 | G0 |
| 6 | **Être le visage du projet** : devlogs vidéo en voix humaine, timelapses, notes signées | Oui / partiellement / non | Oui, à partir de l'ouverture de la landing (semaine 6) | Semaine 4 |
| 7 | **Ton temps** : ~41 h par semaine pendant les spikes, dont ~12 h de revue de code. Les fêtes tombent en semaines 3 et 4 | Disponible / plan allégé | Confirmer ta disponibilité semaine par semaine ; le plan absorbe une semaine 3 allégée | Cette semaine |
| 8 | **Les 12 images d'exploration générées pour P1** : les publier sur la page « Comment ce jeu est fait » avant la landing (position du dossier) ou les archiver sans publication | Publier / archiver | Publier : une divulgation découverte plus tard coûte plus cher (risque R17, noté 20) | Avant la landing (semaine 6) |
| 9 | **Le nom** : valider la liste du test oral et de recherche dans 4 langues | LENDEMORT, Morte-Saison, Sept Glas, Port-Glas | Lancer le test ; aucune annonce avant le dépôt | Semaine 1 |
| 10 | **Le modèle économique à mesurer** : autoriser le fake door à tester Contrat seul, Contrat + Mécènes et abonnement d'accès, et t'engager à figer le gagnant avant l'accès anticipé | Oui / non | Oui : c'est la seule façon de trancher le modèle « par les données », comme le demande le cadrage | Semaine 5 (rédaction de la landing) |

---

## 6. Le plan des six prochaines semaines

**Fenêtre** : du lundi 7 décembre 2026 au dimanche 17 janvier 2027. **Point go/no-go** : lundi 18 janvier 2027.
C'est la première moitié de la phase 0 de LENDEMORT (12 semaines, jusqu'à G0 le 26 février 2027), resserrée pour obtenir **avant la fin janvier** les deux verdicts qui décident de tout : le combat (S1) et l'art (S2). Le fake door s'ouvre en semaine 6, **seulement si S2 est passé**, car la landing ne montre que des rendus du moteur validés. Son verdict complet tombe à G0.

### 6.1 Semaine par semaine

| Semaine | Dates | Combat (S1) et technique | Art et son (S2) | Audience, juridique, organisation | Auteur (h) |
|---|---|---|---|---|---:|
| **1** | 7 → 13 déc. | Monorepo, CI, lexique interdit ; `rules` v0 (grille, ligne de vue, Actions, Mouvement, intentions ennemies) ; **mesure du plafond d'agents** (5 jours : au moins 2,5 agents × 35 h) | Fiches d'assets de la Porteuse et du Rat-poney ; DSL `@lendemort/papier` v0 ; règles du linter (palette, silhouette à 48 px, symboles interdits) | **Lettre à Anthropic** (S0) et questions de licence à Clockwork Labs ; test oral et recherche du nom dans 4 langues ; **recrutement des panels** (S1 : ≥ 24 joueurs ; S2 : ≥ 50 répondants de 28 à 41 ans hors communauté, plus ES/LatAm, BR, US), à lancer tôt à cause des fêtes | 41 |
| **2** | 14 → 20 déc. | **Prototype de combat en formes blanches, en ligne à 4** : bras A (séquentiel) et B (phase de cordée) ; IA à gambits v0 pour le bras C (1 humain + 2 Ombres autonomes) ; premiers essais internes | Marionnette de la Porteuse riggée et animée en moteur (60 i/s, 12 i/s de marionnette) ; grain de papier et lumière de scène | Brouillon de la page « Comment ce jeu est fait » (avec les trois sigles, greffe G6) | 41 |
| **3** | 21 → 27 déc. (fêtes) | Bras D (Régie : 1 humain pilote 2 personnages) ; **injection de latence** (50, 150, 250 ms, gigue comprise) ; déterminisme vérifié sur Node, JSC, SpiderMonkey et 3 navigateurs | Scène de combat des Salines en moteur, avec la table de lisibilité (socles, hachures, pancartes d'intention) | Semaine allégée : les agents travaillent en autonomie sur tests et simulateur ; revue humaine en lot | ~25 |
| **4** | 28 déc. → 3 janv. | **Bras E (greffe G1)** : file d'engagement et verrou d'équipe ; pré-test sur 8 joueurs pour corriger les bugs et le tutoriel de 10 min ; budget de perf (60 FPS sur GPU intégré, Ombre < 300 ms au p95) | Rat-poney animé ; Port-Glas au crépuscule en vidéo ; line-up des 4 classes du MVP ; spike audio (couche adaptative en code) | Rédaction des 3 variantes de landing (FR, EN, ES) et du questionnaire de prix (Contrat, Contrat + Mécènes, abonnement) ; préparation de 3 Clips v0 tirés des replays du prototype | ~35 |
| **5** | 4 → 10 janv. | **S1 officiel** : ≥ 24 joueurs en intra-sujet sur les bras A à E, avec le bras de latence | **S2 officiel** : panel à l'aveugle en vidéo, face à 2 ou 3 jeux du genre, sur des rendus du code uniquement ; mesure des sessions et des minutes de revue par asset | **Test des trois pitchs** auprès du panel S2 (LENDEMORT, ÉTIAGE, GISANT, présentés en texte et sur un schéma neutre, ordre tiré au sort) | 45 |
| **6** | 11 → 17 janv. | Analyse de S1 ; correctifs ; décision sur la forme du tour (B, E ou repli) | Analyse de S2 ; correctifs ; deuxième passage si on est dans la zone grise | **Si S2 est passé** : page « Comment ce jeu est fait » en ligne, puis **landing et fake door** A/B/C (+ questions de prix, d'« enfantin ou mobile », de prémisse et d'IA avec la divulgation exacte), Discord, 3 Clips, premier devlog ouvert par un timelapse, **test d'acquisition payante** lancé | 43 |

Un **agent Vérificateur de cohérence** compare chaque semaine les documents aux données. Au-delà de 45 h par semaine trois semaines de suite, on coupe du périmètre, pas du sommeil.

### 6.2 Les critères go/no-go du lundi 18 janvier 2027

**Règle de zone grise** (reprise de P1) : un résultat à moins de 5 points d'un seuil ne déclenche pas de pivot. On corrige et on refait le test. Les cohortes auto-sélectionnées sont décotées de ×0,6 (greffe G4).

| Domaine | GO (on continue jusqu'à G0) | Pivot ou correction | NO-GO ou reconcept |
|---|---|---|---|
| **Combat (S1)** | Bras B ou E préféré au séquentiel par ≥ 65 % ; stress ≤ 2,5/5 et ≤ 3/5 pour le quartile lent ; inactivité ≤ 20 % ; « j'ai dû me dépêcher » ≤ 25 % ; compris sans aide en 10 min par ≥ 70 % ; cases perdues à 250 ms ≤ 5 % de plus qu'à 50 ms | E ≥ 65 % et B < 65 % : **on adopte le plan puis résolution** (greffe G1). Stress trop haut : bougie à 40 s, réservation renforcée, nouveau test | B et E tous deux < 50 % face au séquentiel : la promesse « zéro temps mort » ne tient pas sous cette forme, on reprend le concept |
| **Ombres et Régie (S1)** | Bras C « viable mais moins bien qu'avec des humains » pour ≥ 70 % ; D « agréable » pour ≥ 60 % ; « jouer avec des bots » ≤ 20 % | C ou D préférés à B : 1 compagnon maximum, efficacité à 70 %, nouveau test. « Bots » > 30 % : les Ombres sortent de l'accroche | — (on corrige sans arrêter) |
| **Art (S2)** | ≥ 70 % « premium » ; ≤ 25 % « enfantin ou mobile » ; ≥ 90 % de reconnaissance des classes ; aucune lecture de connotation ou d'appropriation ; ≥ 50 répondants | Premier échec : DA durcie et nouveau test (la landing glisse d'une à deux semaines). Lecture de connotation : refonte iconographique, aucune communication avant | Deuxième échec : **bascule sur le pipeline hybride** (greffe G5) avec une nouvelle divulgation, S2 rejoué ; aucune image publique d'ici là |
| **Pitchs (contrôle)** | Le pitch LENDEMORT est premier ou à moins de 15 points du premier en intention de jouer | Un autre pitch le dépasse de ≥ 15 points : signalé à G0, avec un bras « événement » ajouté au fake door | — (ce contrôle ne suffit pas, seul, à déclencher un changement) |
| **Production** | Plafond d'agents mesuré ≥ 2,5 agents × 35 h ; débit d'art mesuré compatible avec ~1 880 assets au MVP ; temps de l'auteur ≤ 45 h | Débit inférieur de plus de 30 % : calendrier recalculé à G0, périmètre de l'accès anticipé réduit (condition C6) | — |
| **Juridique** | Lettre envoyée ; nom libre dans au moins une des 4 options ; position par défaut sur S0 décidée | Pas de réponse d'Anthropic : on continue les spikes (jetables) jusqu'au 31 janvier | 31 janvier sans confirmation et budget API refusé : **arrêt du projet commercial** ou prototype non commercial |
| **Fake door (premiers jours)** | Signaux seulement : ≥ 5 % des visiteurs laissent un e-mail ; « enfantin ou mobile » ≤ 25 % ; coût par compte relevé | — | Verdict complet à G0 : < 2 000 e-mails toutes variantes, alors **arrêt ou reconcept**, et ÉTIAGE redevient candidat |

### 6.3 Ce qui suit, jusqu'à G0

| Date | Étape |
|---|---|
| 31 janvier 2027 | **Porte S0** (Anthropic), bloquante |
| Semaines 7 à 11 | Fake door et S3 au complet : 10 Clips publiés, ≥ 2 000 e-mails, ≥ 35 % des ouvertures de Clip jouées, coût par compte (au-dessus de ~0,75 €, la publicité n'est pas un levier), prémisse ≤ 20 % (sinon, angle du « Rachat ») |
| 26 février 2027 | **G0** : calendrier recalculé sur les débits mesurés, modèle économique choisi (condition C5), écarts au cadrage validés (décision 4), GO phase 1 (prototype, mars à mai 2027) |

---

## 7. Ce qui ferait changer la recommandation

| Signal | Conséquence |
|---|---|
| S1 : ni la phase de cordée ni le plan puis résolution ne battent le séquentiel | Le combat de P1 n'est pas prouvé ; on teste en 2 semaines l'initiative groupée, puis le Battement de GISANT comme dernier recours ; sinon reconcept |
| S2 échoue deux fois **et** l'hybride ne passe pas non plus | La voie code perd son avantage ; ÉTIAGE et LENDEMORT repartent à égalité sur la DA |
| Fake door : < 2 000 e-mails toutes variantes, ou l'accroche « événement » bat l'accroche « expérience » d'au moins 1,5 fois en conversion | **ÉTIAGE devient la base**, en lui greffant les Ombres limitées et le Clip |
| S1 montre que les joueurs adorent concevoir leurs Testaments (création, partage, Nuit des Testaments plébiscités) | Accélérer la piste Caveaux, puis Creux (GISANT) après la 1.0 |
| Anthropic refuse, et tu refuses le budget API | Aucune des trois propositions n'est commercialisable en l'état ; seul un prototype non commercial reste possible |

---

## Annexe : comparabilité des chiffres

- **Unités différentes.** P1 compte des **payants actifs** (détenteurs du Contrat actifs dans le mois, avec un achat unique et des Mécènes en sus), comme l'étude. P2 et P3 comptent des **abonnés** (~3,40 à 3,50 € nets par mois chacun). À nombre égal, un abonné rapporte plus dans la durée qu'un détenteur de Contrat ; en revanche, le Contrat filtre mieux les bots et convertit plus haut.
- **Hypothèses différentes.** Le central de P1 reprend celui de l'étude. Le central de P3 exige deux fois l'acquisition et 1,5 fois la conversion du scénario équivalent de l'étude. P2 a reconstruit ses projections avec un petit modèle Python ascendant, qui n'est pas versionné dans le projet : son volet production dit pourtant le contraire, et il faut corriger l'un ou l'autre.
- **Probabilités.** Seul P1 affecte des probabilités à ses scénarios (45/45/10). P2 et P3 conditionnent le pari à des portes chiffrées (préinscrits, wishlists, K-factor), ce que la greffe G8 reprend.
- **Ce que disent les trois dossiers, unanimement.** Le pari de 12 000 à 20 000 payants n'est le scénario central d'aucune proposition. C'est une issue possible, à environ une chance sur dix, qu'on rend observable par des portes au lieu de la promettre.
- **Sources de vérité.** Pour P1, [01](p1-lendemort/01-game-design.md) fait foi sur le jeu et [03](p1-lendemort/03-production-business.md) sur le budget et le calendrier. Pour P2, c'est [CONTEXT.md](p2-etiage/CONTEXT.md). Pour P3, c'est le §23 de [01](p3-gisant/01-game-design.md).
