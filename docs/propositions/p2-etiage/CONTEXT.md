# ÉTIAGE — CONTEXT.md (bible canonique)

> **Statut** : référence unique de la proposition P2, établie le 4 décembre 2026 par l'édition en chef après les deux revues critiques (joueurs, production).
> **Règle** : en cas de conflit entre ce fichier et un autre document (01, 02, 03, 04, DOSSIER), **ce fichier fait foi**. Tout nom, chiffre, sort ou date absent d'ici doit y être ajouté avant d'entrer dans le code. En production, ce fichier devient `CONTEXT.md` à la racine du monorepo et `content/canon.json` ; la CI refuse tout nom propre absent du glossaire (règle « nom inconnu = échec »).

---

## 1. Identité

| Élément | Canon |
|---|---|
| Titre de travail | **ÉTIAGE** (ES *estiaje*, PT-BR *estiagem*, EN *Low Tide* en sous-titre). Le titre est **A/B testé** au fake door contre « La Grande Eau » et « Marée basse » (le PT *estiagem* évoque aussi la sécheresse) |
| Promesse | « Quand la mer se retire, on y va ensemble. » |
| Sous-titre | MMO tactique au tour par tour, coopératif, à marées |
| Public | PEGI 16 assumé : jurons réels, mort crue, horreur ponctuelle (noyés, Mangrove des Pendus) ; jamais de gore détaillé, de sexualité explicite, de satire de religion réelle |
| Langues à l'accès anticipé | **FR, EN, ES, PT-BR** (traduction par agents, relue et signée par des natifs sous contrat, divulguée). Chemin de repli à 0 € : FR + EN seulement (voir 03 §8.1) |
| Plateformes | Navigateur sans installation + build Steam (Electron) ; mobile après la 1.0 |
| Voie de DA | Hybride **resserrée** : la génération (fal) ne fournit que les **fonds lointains, les matières et des planches de référence** à redessiner ; personnages, créatures, plateau, interface, lettrage, Nacre et key art finale sont **faits par le code** |

## 2. Monde

| Lieu | Couche | Niveaux | Disponibilité |
|---|---|---|---|
| **Haute-Pile** (et Bas-Pile, quartier semi-noyé) | Hub permanent | — | Accès anticipé |
| **Vasières de Mornegrève** | Hauts (permanent) | 1-15 | Accès anticipé, **gratuit** |
| **Lande aux Ancres** | Hauts | 15-30 | Accès anticipé |
| **Orgues de Basalte** | Hauts | 30-40 | Avec la Strate I |
| **Mangrove des Pendus** | Hauts | 40-50 | 1.0 |
| **La Salière** | Hauts | 50-60 | Après la 1.0 |
| **Citadelles-îles** | Hauts (une par Strate passée) | horizontal | À chaque Étale |
| **Échos** | Instances des zones noyées | Lest normalisé | Dès la noyade de la zone (« Dernière plongée ») |

Niveau maximum : **30 à l'accès anticipé, 40 avec la Strate I, 50 à la 1.0, 60 ensuite**. Au-delà du palier de 30, la progression est surtout **horizontale** (panoplies, maîtrises, reliques d'époque).

Institutions : Capitainerie (Ysolde Brague), Compagnies de Plongée (= guildes des joueurs, maisons = **Comptoirs**), Criée (Dame Rascasse), Musée (Basile Formol), Confrérie des Repêchés, Assoiffés (Frère Reflux). Mentor Repêché du tutoriel : **Gaspard Deux-Fois-Noyé**. Passeuse du bac : **Mamie Godille**.

Le joueur est un **Rendu** : la mer l'a rejeté sur la vase, des veines de nacre sous la peau. C'est la part surnaturelle visible : la Nacre lui donne une **Épiphanie** par combat (§5) et il entend les **Murmures** de la Grande Eau quand il tombe (Spectre).

## 3. Calendrier canonique

### 3.1 Le cycle de 26 semaines (écrit tel quel sur la page publique)

| Bloc | Durée | Contenu |
|---|---|---|
| **Strate** | 10 semaines | Décrue (semaines 1-7, une zone par jeudi) puis Remontée (semaines 8-10, 2 zones noyées par semaine, bornes publiées) |
| **Étale** | 2 semaines | Conversion, festival, citadelle qui devient région permanente |
| **Ressac A** | 4 semaines | Une zone d'Écho rouverte avec **un** mutateur inédit, une quête, une Plongée profonde ; 70 % de réutilisation |
| **Marée haute** | 6 semaines | Monde permanent, ligue de Joutes, Compagnies, Échos, préparation de la Strate suivante |
| **Ressac B** | 4 semaines | Idem Ressac A, avec un avant-goût de la civilisation suivante (teaser jouable) |

Le premier cycle de l'accès anticipé est particulier : **Strate 0 (6 semaines) + Étale (2) + Ressac A (4) + Marée haute (10) + Ressac B (4)**.

### 3.2 Dates (internes ; aucune n'est publiée avant certification du contenu à J−45)

| Événement | Date |
|---|---|
| G0 (fin de la phase 0) | vendredi 30 avril 2027 |
| G2 (MVP) | vendredi 18 février 2028 |
| G3 (pré-lancement) | vendredi 28 avril 2028 |
| **Accès anticipé + Strate 0 « les Fondations »** | **jeudi 1er juin 2028**, 20 h (Paris) |
| Fin de la Strate 0 | jeudi 13 juillet 2028 |
| **Strate I « la Paraphie »** | jeudi 30 novembre 2028 (été austral) |
| Porte de cadence GS2 (décide la Strate II) | fin février 2029 |
| Strate II « Carnace » + 1.0 | jeudi 31 mai 2029 (si GS2 et G-1.0 sont GO) |
| Strate III « Escompte » | jeudi 29 novembre 2029 |

### 3.3 Heures

- **Découverte de zone : le jeudi à 20 h (Paris)**. Heure d'été européenne : 15 h à São Paulo, 12 h à Mexico. Heure d'hiver : 16 h à São Paulo, 13 h à Mexico. La zone est ouverte pour tous à cette heure ; la **cérémonie du soir** (animation de la carte gravée, Corne bonifiée, pronostic) est rejouée à **20 h (Brasília)** pour la cohorte américaine.
- **Conversion de fin de Strate** : le jeudi de la semaine 10, 20 h (Paris), cérémonie rejouée à 20 h (Brasília).
- Patchs : mardi 10 h (Paris). Rapport de Marée : mensuel (hebdomadaire les 4 premières semaines de chaque Strate).

### 3.4 Règle de date publique

Aucune date de Strate n'est annoncée avant que son contenu soit **certifié** (`strate:certify` passé, J−45). Un retard s'annonce **sérieusement**, par l'auteur, avec ses raisons. Le tampon DÉMENTI est **réservé aux objectifs des joueurs**, jamais à un retard du studio.

## 4. Combat (résumé canonique, règles complètes en 01 §5)

| Paramètre | Canon |
|---|---|
| Grille | Carrée, vue isométrique, hauteurs 0-3 ; salles de Plongée 12 × 12, boss 14 × 16 |
| Ressources | **Souffle** 6 par tour (plafond 8, report d'1 par Apnée) ; **Pas** 3 (plafond 5) ; 1 Réaction (posture) |
| Sorts | 10 par classe, **8 équipés** au niveau 20 (6 aux niveaux 1-9, 7 aux niveaux 10-19) |
| Cordée | 1 à 4 personnages : humains et/ou Repêchés |
| Tour | Phase de cordée → phase adverse (télégraphes) → marée |
| **Phase de cordée à plusieurs humains** | **Plan, puis résolution groupée** : chacun pose son plan (fantômes, réservations de case) ; les actions alimentent une **file d'engagement** visible, triée par défaut par **tempo** (mouvements → contrôle → dégâts) et réordonnable ; quand tous ont validé, un **verrou d'équipe** de 3 s s'affiche, puis la file se résout d'un bloc. Une action devenue impossible est **caduque** et son Souffle rendu. Aucune course au clic, aucun avantage de latence |
| Seul humain (solo, avec ou sans Repêchés) | Résolution immédiate action par action, sans minuteur |
| Aléatoire | Plages de dégâts **tirées au début du tour** et affichées dans la prévisualisation : le hasard arrive avant la décision |
| Minuteur | Cordées publiques : **Plongée tranquille par défaut** (45 s + réserve 120 s) ; Plongée normale 25 s + 75 s ; solo sans minuteur |
| États | 8 au total : Mouillé, Salé, Englué, Ancré, Scellé, Saumuré, Désorienté, Abrité |
| Natures de dégâts | Choc et Sel |
| Spectre | À 0 PV : 2 tours de Spectre, un Murmure par tour, relève à 3 Souffle par un allié adjacent |
| **Épiphanie** | Le sort de niveau 20 de chaque classe : surnaturel, une fois par combat, mise en scène gravée de 2 s (passable) |

## 5. Classes

| Classe (F / M) | ES | PT-BR | EN | Rôle | Arrivée |
|---|---|---|---|---|---|
| **Calfate / Calfat** | Calafate | Calafate | Caulker | Protecteur, bâtisseur de digues | Accès anticipé |
| **Haleuse / Haleur** (ex-« Harponneuse », renommée pour collision avec une tourelle d'un jeu existant) | Sirgadora / Sirgador | Sirgadora / Sirgador | Hauler | Dégâts à distance, attire, ancre | Accès anticipé |
| **Glaneuse / Glaneur** | Espigadora / Espigador | Respigadora / Respigador | Gleaner | Soutien par l'information | Accès anticipé |
| **Saumurière / Saumurier** | Salmuerera / Salmuerero | Salmoureira / Salmoureiro | Brinekeeper | Invocation de conservation | Accès anticipé |
| **Rebouteuse / Rebouteux** | Componedora / Componedor | Endireita | Bonesetter | **Soutien-soigneur à risque** : ses soins se paient en PV (saignée) | Ressac B avant la Strate I (nov. 2028) |
| **Sonneuse / Sonneur de brume** | Campanera de niebla | Sineira da névoa | Fog-ringer | Contrôle de vision | Avec la Strate II |
| **Lamaneuse / Lamaneur** | Práctica / Práctico | Prática / Prático | Pilot | Positionnement d'équipe, courants | Après la 1.0 |

Épiphanies (sort de niveau 20) : Calfat **Mur de la Grande Eau** (la mer se dresse en rempart) ; Haleuse **La Baleinière noyée** (une épave spectrale ramène jusqu'à 3 cibles) ; Glaneur **Lire la mer** (révèle tous les télégraphes à +2 et en détourne un) ; Saumurier **Le Grand Bocal** (tous les cadavres se relèvent 1 tour) ; Rebouteuse **Remettre les os** (relève tous les Spectres alliés à 40 %, au prix de 25 % de ses PV).

Règles de sorts : 01 §6 fait foi. Les exemples de sorts de 02 §5.4 sont **retirés** (renvoi à 01).

## 6. Repêchés (compagnons)

- 2 au plus par joueur, **gratuits**, jamais vendus. Chacun a une classe jouable et un kit réduit (6 sorts).
- **Deux modes** : **piloté à la main** (le joueur décide pour eux : c'est l'escouade dans un seul client) en solo et en Plongée non classée ; ou **gambits** (4 lignes « si… alors… »).
- Efficacité plafonnée à **75 %** d'un humain (A/B en alpha entre 60 et 85 %), aucun soin critique, aucune ligne de butin propre (le butin revient au joueur).
- Ils **peuvent contresigner** et remplir toute condition de mutateur ou de boss. Ils ne déclenchent pas les reliques de cordée et ne comptent pas pour les classements Cordée.

## 7. Progression et conversion

- Trois couches : **Personnage** (permanent), **Lest** (puissance de Strate, normalisée), **Plongée** (reliques draftées, 20-45 min).
- Rang de Lest 1-30 en 8 à 12 h. Strate bouclable en 15 à 25 h.
- **Conversion de fin de Strate** (publiée à J−45, immuable ; ce qui **reste** est affiché en premier) :

| En Strate | Ce qui reste pour toujours |
|---|---|
| Chaque pièce de Lest de rang ≥ 15 | Une **relique d'époque** : effet de panoplie horizontal, utilisable dans les Hauts, les Échos, les Ressacs et les citadelles (budget égal, **jamais en classé**), + son apparence gravée |
| Trouvailles | Une **trouvaille gravée** (1 emplacement permanent) |
| Rang de Lest | XP permanente, une **maîtrise d'époque** (variante de sort), titre |
| Perle terne / orientée | Trophée au Collier des marées, titre, vitrine |
| Grimoire, Musée, monuments | Noms gravés, fossile, pilotis |
| **Ce qui est laissé à la mer** | Seulement le **gabarit** de rang (le chiffre de puissance en Strate) |

- **Aucune destruction** de monnaie ni d'objet à la conversion.

## 8. Économie

| Monnaie | Nature | Remarque |
|---|---|---|
| **Sel** | Échangeable, **permanente**, unique monnaie de marché | Plus de Liard. Les **ressources de Strate** (matériaux) sont neuves à chaque Strate : leur marché repart vierge, la monnaie non |
| **Nacre** | Liée au compte, prestige | Gagnée par exploits, conversion, Passages, collections |

Criée : un seul registre. Vente ouverte **aux mêmes seuils pour tous** (compte de plus de 7 jours et 10 h de jeu, ou palier de confiance par passkey), qu'on paie ou non.

## 9. Offre

| | **Gratuit** | **Abonnement** (6,99 €/mois, 17,99 €/trimestre, 59 €/an, par humain) |
|---|---|---|
| Haute-Pile, chat, Corne, Criée (achat et vente), Compagnies (créer et rejoindre), maison | Oui | Oui |
| Hauts | Vasières 1-15 (arc complet) | Tout |
| Strate en cours | Les **deux zones émergées les plus extérieures** (suit la marée), Échos de ces zones, **finale de la citadelle en version récit** | Tout : toutes les zones, citadelle complète, Plongées profondes |
| Ressacs | La zone du Ressac | Idem |
| Joutes | **Ligue classée permanente** | Idem |
| Plongée classée | Dans les zones gratuites | Partout |

- **Pause automatique** : un mois sans aucune connexion n'est pas facturé (crédit reporté). On ne paie jamais pour attendre.
- **Garantie de marée** : un abonnement pris en semaine 8 ou plus tard d'une Strate court jusqu'à la fin de l'Étale.
- **Boutique 100 % gagnable** : chaque cosmétique vendu en euros s'obtient aussi en jeu (même objet) ; les euros n'achètent qu'un raccourci d'apparence, jamais une exclusivité. Ouverte avec la Strate I.
- **Billet de Strate** (14,99 €, une Strate + son Écho à vie) : bras de test au fake door ; activé si la conversion à l'abonnement est < 4 % à GS1.
- Noms de fiction (« la Laisse », « l'Amarrage ») : **abandonnés** dans toute l'interface et la communication.

## 10. Strates

| # | Nom | « Un peuple qui a voulu clore… » | Mutateurs (2 au plus ; le second est optionnel en Plongée tranquille) | Citadelle / boss |
|---|---|---|---|---|
| 0 | **Les Fondations** (la ville sous la Pile) | …le chantier, en déclarant la Pile achevée | **Eaux mortes** (paramétrique : la marée monte tous les 2 tours) ; **Courant de fond** (paramétrique : toute case d'eau est un courant orienté vers le centre) | **La Première Pile** / la Contremaîtresse Sans-Nom |
| I | **La Paraphie** | …le droit, en légalisant la mer | **Tamponnage** (chaque sort ajoute un tampon au registre du lanceur ; à 3, +2 Souffle par sort ; un allié adjacent, humain ou Repêché, contresigne pour 1 Souffle et remet le registre à zéro ; les ennemis ont un registre) ; **Saisie** (optionnel en tranquille : un ennemi porteur de sceau qui met un personnage à terre désactive l'une de ses reliques ; on la récupère en le tuant dans les 2 tours) | **Scellebourg** / Maître Aldebert Contreseing |
| II | **Carnace** (corporation des barbiers-chirurgiens) | …la douleur, en la déclarant réglementaire | **Saignée réglementaire** (tout soin inflige d'abord 50 % de sa valeur, puis rend 150 % en 2 tours) ; **Lignes de découpe** (optionnel : coup porté le long d'une ligne peinte = critique) | **L'Amphithéâtre Saignant** / la Doyenne Phlébotome |
| III | **Escompte** | …l'avenir, en le dépensant d'avance | **Dette différée** ; **Faillite** (optionnel) | À écrire |
| IV | **Le Levain** | …la faim, en faisant lever la terre | **Levée** ; **Fermentation** (optionnel) | À écrire |

Zones de la Paraphie : Greffes Basses (S1), Archives Inondées (S2), Champ de Bornes du Cadastre (S3), Quai des Saisies (S4), Salle des Pas-Perdus (S5), Chancellerie (S6), Scellebourg (citadelle, S7).

Règle de production : un mutateur est **paramétrique** (données) ou **moteur** (code + ADR). **Au plus un mutateur moteur par Strate.** Les Échos jouent les mutateurs dans une **version figée** de leur Strate.

## 11. Social et conflits consentis

- Guildes = **Compagnies** (5 à 50 membres), maisons = **Comptoirs**.
- **Les Concessions** (couche de conflit, opt-in par Compagnie) : pendant la Remontée, les zones du camp avancé sont des Concessions que les Compagnies inscrites se disputent par des **Joutes de Concession** (4 contre 4, normalisées) et par la **course aux digues** (PvE en parallèle). Un joueur sans Compagnie inscrite n'est jamais attaquable. Gain : nom de la Compagnie gravé sur la citadelle, monument, et voix au **Banc de la Pile** qui choisit, parmi 3 options écrites par l'auteur, l'amendement du Code de la Pile du cycle suivant. Aucun pouvoir sur un autre joueur (ni taxe, ni accès bloqué).
- Ligue de **Joutes classées permanente**, saisons de 8 semaines, indépendantes des Strates, ouverte à tous.
- Plongée classée **illimitée** ; seules les 3 meilleures de la semaine comptent. Mode entraînement normalisé hors classement.
- Aucun faux joueur : les PNJ sont marqués comme PNJ. Les canaux de foule sont affichés et l'on peut rejoindre le canal d'un ami.

## 12. Doctrine IA et contenu

- Aucun texte face au joueur généré (traductions : agents + relecture native signée, divulguées) ; aucune voix générée ; **aucune musique ni ambiance générées** ; aucun SFX généré au lancement.
- Pas de traduction automatique du chat au lancement : pings et phrases prédéfinies traduites.
- Fiche de fabrication par asset, consultable dans l'**encyclopédie** et sur le site (pas de clic droit omniprésent).
- Le shader d'encre doit être **prouvé en moteur** (spike S2) avant toute publication d'image.

## 13. Glossaire minimal du joueur (budget : au plus 3 notions nouvelles par heure de jeu)

Heure 1 : Souffle, Pas, marée. Heure 2 : télégraphe, Repêché, Plongée. Heure 3 : relique, Treuil, Corne. Semaine 1 : Strate, Lest, Sel. Plus tard : Nacre, Échos, Ressac, Grimoire, Spectre, Concessions. Toute notion a une info-bulle de glossaire partout où elle apparaît.

## 14. Termes retirés (ne plus employer)

Harponneuse (→ Haleuse), Liard (→ Sel), Laisse / Amarrage comme noms d'offre (→ Gratuit / Abonnement), Équipage (→ Compagnie), Greffe englouti / Notaires de la Marée (→ la Paraphie), Tabellion Majeur (→ Aldebert Contreseing), La Conservation (→ Scellebourg), Grève des Tourbiers (→ Vasières de Mornegrève), Échines (→ Lande aux Ancres), Plateau des Hunes (→ Orgues de Basalte), Vieux Bertolde (→ Gaspard), Crabe-Bornier (→ Crabe-Amphore), Greffier-Lamproie (→ Lamproie-Greffière), Clerc Noyé (→ Clerc Gonflé), Huissier-Bernard (→ Huissier de Fond), Taverne du Ressac (→ Arène des Cordages), Sainte-Boucherie / Chair sanctifiée / Sainte Saignée (→ Carnace / Saignée réglementaire), Banque de la Marée (→ Escompte), Vice de forme, Prescription, Délai légal (mutateurs retirés), Marée haute de 13 semaines (→ cycle §3.1), jetons de Plongée classée, Mains absentes au sens de pénalité automatique.
