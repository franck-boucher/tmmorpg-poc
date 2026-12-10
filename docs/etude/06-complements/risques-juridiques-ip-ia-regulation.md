# Risques juridiques : proximité avec Ankama, droits sur les sorties IA, monnaies virtuelles, loot boxes, plateformes et mineurs

> **Périmètre** : risques juridiques d'un tactical MMORPG « successeur spirituel » de Dofus/Wakfu, développé par un dev solo français avec des agents IA (Claude Code, fal et modèles tiers), vendu sur PC (Steam) et peut-être plus tard sur mobile et console.
> **Période couverte** : 2012 (Tetris c. Xio) à décembre 2026 (proposition de Digital Fairness Act du 11/11/2026).
> **Méthode** : lecture directe de **sources primaires** (Légifrance, texte du DSA, RGPD, loi brésilienne 15.211/2025 sur planalto.gov.br, licences GitHub, CGU d'Anthropic, fal, Recraft, ElevenLabs et Google AI Studio, fiche Hugging Face de Z-Image, doc Steamworks, App Review Guidelines d'Apple, communiqué de l'US Copyright Office). Wikipedia sert **uniquement pour des faits datés** (procès, dates, signatures). J'ai aussi recoupé les dossiers 04 et 05 de l'étude. **Limite** : le quota de recherches web de la session était épuisé au début de ce dossier. Je n'ai donc travaillé qu'en lecture directe d'URL connues, sans recherche par mots-clés. Plusieurs points restent à vérifier (voir « Zones d'ombre »).
> **Date** : 4 décembre 2026. **Ce document n'est pas un avis juridique.** Il prépare une consultation d'avocat.
> **Légende** : **[FAIT]** = vérifié dans la source citée ; **[ANALYSE]** = mon raisonnement ; **[À VÉRIFIER]** = de mémoire ou non sourcé dans cette passe.

---

## TL;DR

- **Bombe n° 1, inattendue : les CGU grand public d'Anthropic pour l'EEE.** [FAIT] Les Consumer Terms (version du 8 oct. 2025, contractant Anthropic Ireland) s'appliquent aux consommateurs résidant dans l'EEE ou en Suisse. Leur section 11 est intitulée « Non-commercial use only » et dit : « You agree that you will not use our Services for any commercial or business purposes ». La cession des Outputs (section 4) est accordée « Subject to your compliance with our Terms ». **Un jeu commercial codé avec un abonnement Pro/Max sous ces CGU fragilise la chaîne de droits sur tout le code.** [FAIT, vérifié le 03/12/2026] La page « Legal and compliance » de Claude Code dit explicitement que les Consumer Terms s'appliquent aux utilisateurs « Free, Pro, Max, and Ultra », et les Commercial Terms aux utilisateurs « Team, Enterprise, and Claude API » ([doc Claude Code](https://code.claude.com/docs/en/legal-and-compliance)). Mitigation : basculer la production sur les **Commercial Terms** (clé API Console, ou offre Team/Enterprise). Elles cèdent les Outputs au client et ajoutent une **indemnisation PI** (section K.1). À trancher **avant** d'écrire du code de production.
- **Bombe n° 2 : Hunyuan3D depuis la France.** [FAIT] La licence Tencent définit le territoire comme le monde « excluding the territory of the European Union, United Kingdom and South Korea ». Elle impose aussi une licence spéciale au-delà de 1 M de MAU. Pourtant, fal affiche « Commercial use » sur l'endpoint, et ses CGU font porter au client le respect des licences tierces. **Exclure Hunyuan du pipeline.** Alternatives : TRELLIS.2 sous MIT (dépendances à vérifier), offres payantes Tripo ou Meshy, ou modélisation procédurale dans Blender.
- **Les sorties IA pures ne sont probablement pas protégeables.** [FAIT US] Pour l'US Copyright Office (rapport Part 2, 29/01/2025), la protection ne peut pas reposer sur « the mere provision of prompts ». Seuls comptent l'expression humaine perceptible, la sélection, l'arrangement et les modifications. [ANALYSE UE/FR] L'originalité au sens de la CJUE est la « création intellectuelle propre » d'une personne physique, ce qui conduit à la même conclusion. **Nos sprites seront copiables.** La défense passe donc par la **marque**, le **secret** (serveur fermé), la **concurrence déloyale et le parasitisme** (spécificité française très utile), la **retouche humaine documentée** et la **compilation** (le jeu comme ensemble).
- **Face à Ankama, on peut reprendre les mécaniques, pas l'expression.** [FAIT] La grille, le tour par tour, des points d'action et de mouvement et l'initiative sont des **idées et des fonctionnalités** : CJUE *SAS Institute* (2012), *Tetris c. Xio* (2012), *Spry Fox c. 6waves* (2012). En revanche, la combinaison d'éléments expressifs (silhouettes, palette, iconographie, UI, noms, lore) est attaquable, comme l'a montré la condamnation de *Mino* pour avoir repris le « look and feel » de Tetris. **En France, le vrai risque est le parasitisme et la publicité comparative**, par exemple un slogan « comme Wakfu mais mieux ». Ce n'est pas tant le droit d'auteur.
- **Ankama est réputé procédurier, mais je n'ai pas trouvé de procès vérifié contre un « Dofus-like » ou un serveur privé.** [FAIT] Le seul fait judiciaire vérifié est une condamnation d'Ankama en 2024 pour des « procédures-bâillons » contre ses propres salariés (Wikipédia FR, citant Gamekult du 04/03/2024). La réponse d'Ankama aux serveurs privés 1.29 a été **commerciale** : serveurs 1.29 officiels en 2016, puis Dofus Rétro le 24/09/2019. [À VÉRIFIER] Les actions contre les émulateurs relèvent de la rumeur communautaire.
- **Monétisation : zéro hasard payant, zéro cash-out, et on est hors de presque toutes les régulations.** [FAIT] Les JONUM (loi SREN, art. 40, expérimentation de 3 ans) sont réservés aux **majeurs** et soumis à une déclaration à l'ANJ et au contrôle anti-blanchiment. Une monnaie premium **revendable contre de l'argent réel** ou un marché P2P en euros nous y ferait entrer. Les loot boxes payantes sont considérées comme du jeu d'argent en Belgique (2018). Au Brésil, elles sont **interdites dans les jeux accessibles aux mineurs depuis le 17/03/2026**, avec des amendes allant jusqu'à 10 % du CA brésilien. Elles sont classées M ou R18+ en Australie depuis sept. 2024. PEGI impose un **PEGI 16 minimum** pour les « paid random items » (2026).
- **Le modèle Ogrines de Dofus (monnaie premium échangeable contre la monnaie de jeu, sans cash-out) reste légal**, mais il est sous surveillance consommateur : principes CPC de 2025 sur les monnaies virtuelles [À VÉRIFIER, texte non relu], proposition de **Digital Fairness Act du 11/11/2026** (dark patterns, design addictif, « certain video game monetisation practices »). Règle simple : afficher le **prix en euros**, ne pas vendre de paquets qui laissent un reliquat obligatoire, ne pas créer d'urgence artificielle.
- **DSA pour une micro-entreprise : obligations légères mais réelles.** [FAIT] L'art. 19 exempte les micro et petites entreprises de la section « plateformes en ligne » (sauf l'art. 24(3)). L'art. 15(2) les exempte du rapport de transparence. **Restent** les points de contact, des CGU claires, la **notification et action (art. 16)** et l'**exposé des motifs** pour chaque sanction de compte (art. 17), y compris la mention des moyens automatisés.
- **RGPD et bannissements automatisés** [FAIT] : l'art. 22 donne le droit à une « human intervention » et le droit de contester. Or les joueurs **détestent** les appels traités par une IA : 4 des 10 avis négatifs les plus utiles de The Finals sur Steam portent sur ce point (dossier 04). **Détection automatique possible, sanction définitive validée par un humain.**
- **Mineurs** [FAIT] : en France, un mineur consent seul au traitement de ses données à partir de **15 ans** (art. 45 de la loi Informatique et Libertés). La loi « majorité numérique » 2023-566 vise les **réseaux sociaux** et son entrée en vigueur dépend d'un décret (subordonné à l'avis de la Commission européenne). [ANALYSE] **Le chat libre ouvert aux moins de 15 ans est le risque n° 1 sur le plan de la réputation.** Recommandation : public cible 16+, ou chat restreint pour les mineurs.
- **Stop Killing Games** [FAIT] : la Commission a **refusé une obligation légale** le 16/06/2026 et promis un code de conduite. Mais le DFA est déposé, UFC-Que Choisir poursuit Ubisoft (31/03/2026) et l'AB-1921 californien est voté par l'Assemblée. **Un engagement écrit de fin de vie** (serveur publié) protège juridiquement **et** sert de marketing.
- **Budget juridique minimal** [ANALYSE] : environ 300-800 € de consultation, plus le dépôt de marque (INPI 190 € pour une classe [À VÉRIFIER]), un Merchant of Record (Paddle, 5 % + 0,50 $, dossier 05) qui absorbe TVA et fraude, et environ 2 jours d'agent pour produire CGU, politique de confidentialité, registre RGPD et workflow DSA.

---

## Chronologie & chiffres clés

| Date | Événement | Portée pour nous | Source |
|---|---|---|---|
| 02/05/2012 | CJUE *SAS Institute c. WPL* (C-406/10) : la fonctionnalité d'un programme, son langage et ses formats de données ne sont pas protégés par le droit d'auteur | Les mécaniques sont libres en droit de l'UE | [À VÉRIFIER : référence de mémoire, arrêt non relu] |
| 30/05/2012 | *Tetris Holding c. Xio* (D.N.J., juge Wolfson) : *Mino* contrefait le « look and feel » (plateau de 20×10, pièce fantôme, aperçu, couleurs) ; les règles ne sont pas protégées | Copier l'expression visuelle d'un jeu = contrefaçon, même si les règles sont libres | [Wikipedia](https://en.wikipedia.org/wiki/Tetris_Holding,_LLC_v._Xio_Interactive,_Inc.) |
| 2012 | *Spry Fox c. Lolapps/6waves* (W.D. Wash.) : motion to dismiss rejetée, « focus on what is similar, not what is different » ; accord en oct. 2012, Spry Fox récupère les deux jeux | Un reskin thématique ne protège pas | [Wikipedia](https://en.wikipedia.org/wiki/Spry_Fox,_LLC_v._Lolapps,_Inc.) |
| 2012 | Dofus : Ogrines échangeables contre des kamas sur la P2M, pour lutter contre la vente « interdite » de kamas | Précédent de monnaie premium non convertible en argent | [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 04/2018 | Commission belge des jeux de hasard : loot boxes de FIFA 18, Overwatch et CS:GO = jeux de hasard ; amendes jusqu'à 800 000 € | Loot box payante interdite de fait en Belgique | [Wikipedia Loot box](https://en.wikipedia.org/wiki/Loot_box) |
| 04/2018 → 03/2022 | Pays-Bas : la KSA vise les loot boxes à objets transférables ; EA condamné en 2020, puis le Conseil d'État annule en mars 2022 (FUT = partie d'un jeu d'adresse) | Les items **transférables** sont le facteur aggravant | [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| 25/10/2016 et 24/09/2019 | Serveurs 1.29 officiels, puis Dofus Rétro | Ankama répond aux serveurs privés par une offre commerciale | [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus) |
| 2021 | Allemagne : la loi de protection de la jeunesse intègre les loot boxes dans les « pièges à coûts » de la classification | Classification USK plus sévère | [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| 03/2023 | Autriche : le tribunal de district d'Hermagor juge les packs FUT contraires à la loi sur les jeux d'argent (jour exact non confirmé) | Jurisprudence nationale disparate | [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| 07/07/2023 | Loi 2023-566 « majorité numérique » (réseaux sociaux, 15 ans), entrée en vigueur suspendue à un décret | Indirectement applicable (chat ≠ réseau social ?) | [Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047799533) |
| 10/01/2024 | Steam autorise l'IA avec déclaration (pré-générée ou générée en direct) | Déclaration obligatoire | [Steamworks](https://partner.steamgames.com/doc/gettingstarted/contentsurvey), dossier 05 |
| 04/03/2024 | Ankama condamné pour « procédures-bâillons » contre des salariés (Gamekult) | Profil procédurier, mais en droit du travail | [Wikipédia FR Ankama](https://fr.wikipedia.org/wiki/Ankama) |
| 21/05/2024 | Loi SREN, art. 40 : JONUM en expérimentation de 3 ans, majeurs uniquement, gains non monétaires, plafond de 25 % du CA pour les récompenses | Toute revente en euros d'objets numériques est très encadrée | [Légifrance art. 40](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563458) |
| 01/08/2024 → 02/08/2026 | AI Act en vigueur ; l'art. 50 (transparence) s'applique le 2 août 2026 | PNJ conversationnels = information obligatoire | [artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/50/) |
| 09/2024 | Australie : loot boxes payantes = classement M ; jeu d'argent simulé = R18+ | Classement plus sévère | [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| 18/09/2024 | Nintendo/TPC assignent Pocketpair à Tokyo pour violation de **brevets** (5 M¥ chacun et injonction) ; Pocketpair modifie des mécaniques par patch | Le risque « mécanique » passe par les brevets, pas le droit d'auteur | [Wikipedia Palworld](https://en.wikipedia.org/wiki/Palworld) |
| 01/2025 | FTC c. miHoYo/HoYoverse (Genshin Impact) : accord à 20 M$ pour des pratiques liées aux loot boxes (vente aux moins de 16 ans, coûts réels et probabilités mal affichés, dark patterns) ; jour exact non relu | Les régulateurs visent le gacha | [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| 29/01/2025 | US Copyright Office, rapport Part 2 : pas de protection pour les simples prompts | Nos assets IA ne sont pas protégés en tant que tels | [copyright.gov](https://www.copyright.gov/newsnet/2025/1060.html) |
| 13/06/2025 | Licence Hunyuan3D-2.1 : UE, Royaume-Uni et Corée du Sud exclus, licence à demander au-delà de 1 M de MAU | Inutilisable légalement depuis la France | [GitHub LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE) |
| 17/09/2025 | Brésil : loi 15.211 (ECA Digital), art. 20 : loot boxes **interdites** dans les jeux destinés ou « probablement accessibles » aux mineurs ; en vigueur le **17/03/2026** | Marché MMO majeur | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm) |
| 08/10/2025 | Consumer Terms Anthropic (EEE) : section 11 « Non-commercial use only » | Chaîne de droits sur le code | [Anthropic](https://www.anthropic.com/legal/consumer-terms) |
| 10/2025 | Udio règle avec UMG et bascule vers un modèle sous licence (48 h pour télécharger) | Les services de musique IA peuvent changer de modèle du jour au lendemain | [Wikipedia Udio](https://en.wikipedia.org/wiki/Udio) |
| 11/2025 | GEMA c. OpenAI (Munich) : GEMA gagne sur les paroles | Front européen des entraînements | [Wikipedia AI & copyright](https://en.wikipedia.org/wiki/Artificial_intelligence_and_copyright) |
| 16/06/2026 | Stop Killing Games : la Commission refuse une obligation légale et annonce un code de conduite d'ici fin 2026 | Pas d'obligation, mais pression forte | [Wikipedia SKG](https://en.wikipedia.org/wiki/Stop_Killing_Games) |
| d'ici 07/2026 | PEGI : jeux avec « paid random items » classés PEGI 16 minimum (échéance selon Wikipedia ; page PEGI primaire en 404) | Loot box = perte du public 12+ | [Wikipedia Loot box](https://en.wikipedia.org/wiki/Loot_box), dossier 04 (SELL oct. 2026) |
| 07/2026 | Bartz c. Anthropic : accord de 1,5 Md$ approuvé | Risque « entraînement » porté par les fournisseurs, pas par nous | [Wikipedia](https://en.wikipedia.org/wiki/Artificial_intelligence_and_copyright) |
| 31/07/2026 | GEMA c. Suno (Munich) : Suno perd | Musique Suno juridiquement fragile | [Wikipedia Suno](https://en.wikipedia.org/wiki/Suno_AI) |
| 18/09/2026 | Second procès UMG/Sony contre Suno (60 202 enregistrements, modèles v6) | Idem | [Wikipedia Suno](https://en.wikipedia.org/wiki/Suno_AI) |
| 21/10/2026 | CGU Recraft : les assets du **plan gratuit appartiennent à Recraft**, sans usage commercial | Utiliser uniquement le plan payant | [Recraft](https://www.recraft.ai/terms) |
| 09/11/2026 | Avis attendu du tribunal de Tokyo (Nintendo c. Pocketpair) ; pas de jugement connu au 30/11 | À suivre | [Wikipedia Palworld](https://en.wikipedia.org/wiki/Palworld) |
| 11/11/2026 | Proposition de **Digital Fairness Act** (remplacerait la directive sur les pratiques commerciales déloyales) : dark patterns, design addictif, monétisation des jeux | Cadre qui s'appliquera pendant notre fenêtre de lancement | [Wikipedia DFA](https://en.wikipedia.org/wiki/Digital_Fairness_Act) |

---

## Analyse détaillée

### 1. Propriété intellectuelle face à Ankama

#### 1.1 Ce que le droit protège, et ce qu'il ne protège pas

**[FAIT] Les idées et règles de jeu sont libres.**
- Dans *Tetris c. Xio*, le tribunal a écarté de la protection les éléments fondamentaux : faire tomber des blocs, les tourner, compléter des lignes, perdre quand la pile atteint le haut. Il a en revanche protégé leur **expression**, avec des éléments précis : plateau de 20×10, blocs aléatoires au départ, pièce fantôme, aperçu de la pièce suivante, changement de couleur à l'atterrissage, remplissage final. Il a aussi retenu une atteinte au **trade dress** (couleurs et style des pièces dans le marketing). Injonction permanente ([Wikipedia](https://en.wikipedia.org/wiki/Tetris_Holding,_LLC_v._Xio_Interactive,_Inc.)).
- Dans *Spry Fox c. 6waves*, la grille et l'idée générale ont été jugées non protégées. Mais la **hiérarchie des objets** et la **créature qui bloque le joueur** ont été retenues comme expressives, malgré un changement de thème (yéti au lieu d'ours) et de rendu (3D au lieu de 2D). Le juge a conclu qu'il faut regarder « what is similar, not what is different » ([Wikipedia](https://en.wikipedia.org/wiki/Spry_Fox,_LLC_v._Lolapps,_Inc.)).
- En droit de l'UE, *SAS Institute* (CJUE, C-406/10) exclut du droit d'auteur la fonctionnalité d'un programme. *Nintendo c. PC Box* (C-355/12) traite le jeu vidéo comme une œuvre complexe, protégée au-delà du seul logiciel. [À VÉRIFIER : références de mémoire, arrêts non relus dans cette passe.]
- En France, l'adage « les idées sont de libre parcours » est constant. Le jeu vidéo est une **œuvre complexe** dont chaque composante (code, graphismes, musique, textes) est protégée selon son régime propre (Cass. 1re civ., 25 juin 2009, *Cryo*, n° 07-20.387). [À VÉRIFIER : référence de mémoire.]

**[ANALYSE] Traduction pour Dofus/Wakfu.**

| Élément | Statut probable | Décision |
|---|---|---|
| Combat au tour par tour sur grille (iso ou carrée), phase de placement, initiative | Idée / mécanique, libre | **OK** |
| Ressource d'action et ressource de déplacement par tour | Mécanique, libre | **OK**, mais avec **notre propre vocabulaire** et notre iconographie (pas d'étoile bleue PA ni de botte verte PM) |
| Abréviations « PA/PM » | Termes descriptifs (« points d'action ») utilisés par de nombreux jeux ; dépôt comme marque peu probable [À VÉRIFIER dans TMview] | Éviter quand même, pour la **différenciation** et l'argument « jeu original » |
| Classes liées à des dieux, 12 classes, archétypes (guerrier, archer, soigneur) | Archétypes = idées. Mais 12 classes **portant les noms et symboles des dieux** de Wakfu = expression | Archétypes OK ; panthéon, noms, symboles et nombre « 12 » à éviter |
| Œufs-reliques à collectionner (« Dofus »), quête de 6 œufs primordiaux | Idée générique (collectibles légendaires) ; **nom, forme d'œuf et structure narrative** = expression et marque | **Interdit** sous cette forme |
| Monstres iconiques (Bouftou, Tofu, Larve, Chafer...) | Personnages = œuvres protégées et souvent marques | **Interdit**, y compris en clin d'œil |
| Monnaie « Kamas », monnaie premium « Ogrines », place de marché « HDV » | Noms protégeables (marques probables [À VÉRIFIER]) | **Interdit** ; renommer |
| Style chibi, grosses têtes, couleurs vives, iso 2D | Le **style** n'est pas protégé en soi | OK **si** nos silhouettes et nos palettes ne sont pas confondables avec un personnage précis |
| Interface : timeline d'initiative, barre de sorts, cases de portée bleues et rouges | Éléments fonctionnels largement repris par le genre ; l'**agencement global et le rendu** peuvent constituer un look and feel | Concevoir notre UI from scratch, ne jamais demander à un agent « fais une UI comme Dofus » |
| Lore (Krosmoz, Douze, Ogrest, Eliatropes, Incarnam, Amakna) | Œuvres protégées et marques (Krosmoz) | **Interdit** |
| Données de serveur privé 1.29 (maps, sorts, protocole) | Données et code dérivés du jeu d'Ankama | **Interdit absolu** : aucun import, aucun dataset, aucun code d'émulateur |

#### 1.2 Marques

**[À VÉRIFIER] Je n'ai pas pu consulter INPI, EUIPO ou TMview**, qui demandent une recherche interactive. Il est très probable qu'Ankama détienne des marques sur « DOFUS », « WAKFU », « KROSMOZ », « ANKAMA », et peut-être sur des noms de produits (Krosmaster, Waven) ou de monnaies, dans les classes 9 (logiciels), 28 (jeux), 41 (divertissement) et 16/25 (produits dérivés).
**[ANALYSE] Conséquences :**
1. Le **nom** de notre jeu, de ses monnaies, de ses classes et de ses lieux doit passer une **recherche d'antériorité** sur [TMview](https://www.tmdn.org/tmview/) et [data.inpi.fr](https://data.inpi.fr), en classes 9, 28 et 41. L'agent peut préparer la liste ; la vérification se fait à la main.
2. **Pas de mot-clé Ankama dans le marketing** : pas de tag « Dofus-like » dans les pubs payantes, pas d'achat du mot-clé « Wakfu » sur Google Ads ou Steam, pas de slogan « le vrai successeur de Dofus ». Ce que **disent les joueurs** sur X ou YouTube, en revanche, ne nous engage pas.
3. La **publicité comparative** est licite en France sous conditions (Code de la consommation, art. L.122-1 et suivants) : comparaison objective de caractéristiques vérifiables, sans dénigrement, sans tirer indûment profit de la notoriété de la marque et sans présenter le produit comme une imitation [À VÉRIFIER : rédaction exacte]. « Comme Wakfu mais mieux » coche presque toutes les mauvaises cases. **À bannir de toute communication publique.**

#### 1.3 Concurrence déloyale et parasitisme : le vrai risque français

**[ANALYSE]** En France, même sans contrefaçon, une action sur le fondement de la responsabilité civile (art. 1240 du Code civil) est possible pour **parasitisme**. Selon la jurisprudence commerciale, cela consiste à se placer dans le sillage d'un autre pour profiter, sans rien dépenser, de ses efforts et de sa notoriété [À VÉRIFIER : formulation exacte de la Cour de cassation]. C'est l'arme naturelle d'Ankama contre un jeu qui revendiquerait publiquement la filiation. Les facteurs aggravants : reprise de **plusieurs** éléments distinctifs à la fois, communication qui cite Dofus ou Wakfu, ciblage de leurs communautés (Discord, forums), débauchage avec informations confidentielles.
**Le même outil nous protège** contre des clones de nos assets IA non protégés par le droit d'auteur (voir § 2).

#### 1.4 Brevets

**[FAIT]** L'affaire Nintendo/TPC c. Pocketpair porte sur des **brevets** (mécanique de capture), pas sur le droit d'auteur. Les demandeurs réclament 5 M¥ chacun plus une injonction. Pocketpair a modifié des mécaniques par patch et invoque l'antériorité du mod *Pocket Souls*. Sur 23 brevets américains déposés par Nintendo, un seul aurait été accordé. Le tribunal de Tokyo devait se prononcer le 9 novembre 2026, sans jugement connu au 30/11/2026 ([Wikipedia](https://en.wikipedia.org/wiki/Palworld)). [À VÉRIFIER] Le réexamen ordonné par l'USPTO fin 2025 sur un brevet Nintendo n'a pas pu être vérifié.
**[ANALYSE]** En Europe, les programmes d'ordinateur « en tant que tels » sont exclus de la brevetabilité (art. 52 CBE), et Ankama n'est pas connu pour déposer des brevets. **Risque faible dans l'UE ; risque à évaluer avant une sortie au Japon ou aux États-Unis** (recherche Espacenet sur le déposant « Ankama », [À VÉRIFIER]).

#### 1.5 Historique judiciaire d'Ankama

- **[FAIT]** Condamnation en 2024 pour des « procédures-bâillons » contre des salariés (Wikipédia FR, citant Gamekult du 04/03/2024) ([Wikipédia FR Ankama](https://fr.wikipedia.org/wiki/Ankama)).
- **[FAIT]** Face aux serveurs privés 1.29, la seule réponse documentée est **commerciale** : serveurs 1.29 officiels le 25/10/2016, fermés après un bug de duplication, puis Dofus Rétro le 24/09/2019 ([Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus)). Wikipédia mentionne l'existence d'émulateurs (« référence souhaitée »), sans action en justice.
- **[FAIT]** Signes de fragilité : piratage, via l'infrastructure d'un prestataire externe, de documents de travail de la saison 5 de la série Wakfu, mis en vente 100 000 $ par le pirate ; Ankama a déclaré ne pas payer de rançon (février 2026), fuite de données clients (fin avril 2026) ([Wikipédia FR Ankama](https://fr.wikipedia.org/wiki/Ankama)). Waven en baisse de 72 % d'activité et liquidation de Blue Banshee (dossier 01).
- **[ZONE D'OMBRE]** Aucune action contre un « Dofus-like » commercial (par ex. les MMO tactiques asiatiques ou indés) n'a été trouvée dans cette passe.
- **[ANALYSE]** Un éditeur fragilisé et réputé procédurier peut voir dans un concurrent qui se revendique « successeur » un **adversaire idéal** : une procédure, même perdue, coûte plus cher à un solo dev qu'à Ankama. **La meilleure défense est de ne jamais donner de prise** : identité 100 % originale et communication qui ne cite jamais Ankama.

#### 1.6 Contrainte pratique des agents

Selon le brief de l'étude (non vérifié par moi), Claude Code a pour consigne de ne pas recréer un jeu existant précis. **[ANALYSE]** C'est cohérent avec notre intérêt juridique. Les specs remises aux agents doivent décrire **notre** jeu, sans jamais écrire « reproduire le sort X de Dofus » ou « UI comme Wakfu ». Les prompts d'images ne doivent **jamais** contenir « Wakfu style », « Dofus », « Ankama » ni des noms de personnages. Il ne faut **jamais** utiliser une capture Ankama comme image de référence (img2img, IP-Adapter, LoRA). Les CGU de fal interdisent en plus de générer du contenu qui « replicates or closely mimics » les données d'entraînement de modèles tiers ([fal](https://fal.ai/terms)). **Conserver les logs de prompts** constitue une preuve de création indépendante.

---

### 2. Droits sur les assets et le code générés par IA

#### 2.1 Protégeabilité des sorties

- **[FAIT, États-Unis]** Rapport Part 2 de l'US Copyright Office (29/01/2025) ([communiqué](https://www.copyright.gov/newsnet/2025/1060.html)) :
  - la protection exige qu'un humain ait déterminé des éléments expressifs suffisants ;
  - « the mere provision of prompts » ne suffit pas ;
  - sont protégeables l'œuvre humaine perceptible dans la sortie ainsi que les **arrangements et modifications créatifs** ;
  - l'usage de l'IA en assistance, ou l'inclusion de matériel IA dans une œuvre humaine plus large, « does not bar copyrightability » ;
  - aucune réforme législative n'est jugée nécessaire.
- **[FAIT, Chine]** Le tribunal Internet de Pékin a reconnu un droit d'auteur sur des images IA le 27/11/2023 ([Wikipedia](https://en.wikipedia.org/wiki/Artificial_intelligence_and_copyright)). **[FAIT, Royaume-Uni]** La loi de 1988 (CDPA, s.9(3)) attribue les œuvres « computer-generated » à la personne qui a pris les dispositions nécessaires (même source). Le paysage mondial n'est donc pas uniforme.
- **[ANALYSE, UE/France]** L'auteur est une **personne physique** (CPI, art. L.111-1 et L.113-1). L'originalité, au sens de la CJUE (*Infopaq*, *Painer*, *Cofemel*), suppose des choix libres et créatifs qui reflètent la personnalité de l'auteur [À VÉRIFIER : références de mémoire]. Un sprite issu d'un prompt sans retouche a très peu de chances d'être protégé. [À VÉRIFIER] Un tribunal de Prague aurait refusé en 2023 la protection d'une image générée.
- **[ANALYSE, code]** Le code écrit par Claude sous la direction architecturale du dev (specs, revues, refactors, choix) a de meilleures chances d'être protégé que les images : les choix d'architecture et d'arrangement sont humains. Mais l'incertitude existe. **Le code serveur ne doit donc jamais être distribué.**

**Thaler** : [FAIT, vérifié le 03/12/2026] dans *Thaler c. Perlmutter*, la Cour d'appel du circuit de D.C. a confirmé en mars 2025 le refus d'enregistrer une œuvre dont l'« auteur » est une IA, et la Cour suprême a refusé d'examiner l'affaire (statut au plus tard en mars 2026) ([Wikipedia AI & copyright](https://en.wikipedia.org/wiki/Artificial_intelligence_and_copyright)). L'exigence d'un auteur humain est donc acquise aux États-Unis. Il n'existe **pas** d'arrêt « Thaler » de la CJUE : le dossier DABUS européen concernait les **brevets** (OEB).

#### 2.2 Stratégie de protection recommandée (empilement)

1. **Marque** (le seul monopole sûr) : nom du jeu, logo, peut-être noms de la monnaie et de la mascotte. INPI pour commencer (≈ 190 € la première classe en ligne, plus par classe supplémentaire [À VÉRIFIER]), puis marque de l'UE (EUIPO ≈ 850 € la première classe [À VÉRIFIER]) quand le jeu décolle. Classes 9, 41 et peut-être 28. **Déposer avant toute annonce publique du nom.**
2. **Secret** : serveur autoritaire fermé, données de gameplay côté serveur, pas de client facile à datamine (assets packés, au moins obfusqués), CGU qui interdisent le ripping, l'extraction et les serveurs privés **tant que le jeu est exploité**.
3. **Retouche humaine documentée** sur les assets **identitaires** (logo, mascotte, héros des classes, key art). Recadrage, repeint, composition et palette choisis à la main, avec historique de versions (git LFS et un fichier `PROVENANCE.md` par asset : modèle, prompt, seed, date, retouches). Inutile pour les 3 000 assets d'arrière-plan.
4. **Compilation et sélection** : le jeu comme ensemble (sélection et arrangement des assets, monde, quêtes, textes réécrits) reste une œuvre humaine.
5. **Parasitisme / concurrence déloyale** (§ 1.3) contre les clones qui reprendraient nos assets en masse.
6. **Droit sui generis des bases de données** (directive 96/9) [ANALYSE, faible] : il protège l'investissement dans l'**obtention, la vérification ou la présentation** des données, mais pas dans leur **création** (jurisprudence CJUE *British Horseracing*, [À VÉRIFIER]). Faible rempart pour des données de jeu qu'on crée nous-mêmes.

#### 2.3 Conditions d'utilisation des fournisseurs

| Fournisseur / modèle | Propriété des sorties | Usage commercial | Pièges | Statut |
|---|---|---|---|---|
| **Anthropic, Consumer Terms (EEE)** : Claude.ai, Claude Code sur plans Free, Pro, Max et Ultra ([FAIT, doc Claude Code](https://code.claude.com/docs/en/legal-and-compliance)) | Cession « all our right, title, and interest (if any) », **sous réserve du respect des CGU** | **Section 11 : « Non-commercial use only »** | Usage pro sous des CGU grand public, donc chaîne de droits contestable | [FAIT] [Consumer Terms](https://www.anthropic.com/legal/consumer-terms) |
| **Anthropic, Commercial Terms** (API, offres qui y renvoient) | « Customer owns its Outputs » + cession | Oui | Indemnisation PI (K.1), avec exclusions : modifications, combinaisons, marques, usage sciemment contrefaisant. Pas de produit concurrent ni d'entraînement de modèle | [FAIT] [Commercial Terms](https://www.anthropic.com/legal/commercial-terms) (17/06/2025) |
| **fal** (plateforme) | Aucune revendication de fal ; sorties « not unique across users », usage « at Customer's sole risk » | Oui, selon le modèle | Le client assume les **licences tierces** ; interdiction d'imiter les données d'entraînement | [FAIT] [fal Terms](https://fal.ai/terms) (08/09/2026) |
| **Hunyuan3D** (Tencent) | Tencent ne revendique rien | **Territoire hors UE, Royaume-Uni et Corée du Sud** ; licence spéciale au-delà de 1 M de MAU | fal affiche « Commercial use », mais la licence d'origine exclut l'UE | [FAIT] [LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE) ; [fal](https://fal.ai/models/fal-ai/hunyuan-3d/v3.1/pro/image-to-3d) |
| **TRELLIS.2** (Microsoft) | MIT | Oui | Dépendances (nvdiffrast, nvdiffrec) sous licences propres, peut-être non commerciales [À VÉRIFIER] | [FAIT] [GitHub](https://github.com/microsoft/TRELLIS.2) |
| **Recraft** | Payant : « You own all Assets » ; **gratuit : propriété de Recraft** | Payant : oui ; gratuit : **non** | Entraînement sur nos entrées et assets **activé par défaut** (désactivable) ; galerie publique pour le gratuit | [FAIT] [Recraft](https://www.recraft.ai/terms) (21/10/2026) |
| **Nano Banana / Gemini** (Google) | « Google won't claim ownership » ; contenu similaire possible pour d'autres | Oui | **18 ans et plus** ; interdit dans des clients destinés aux moins de 18 ans ; **services payants uniquement** pour des clients mis à disposition d'utilisateurs de l'EEE, du Royaume-Uni et de Suisse | [FAIT] [AI Studio Terms](https://aistudio.google.com/docs/terms) (23/03/2026). Via fal, c'est le contrat fal qui s'applique en premier [ANALYSE] |
| **Z-Image** (Tongyi-MAI) | Apache 2.0 | Oui | Vérifier le fichier LICENSE complet du dépôt | [FAIT] [Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) |
| **ElevenLabs** | « you retain all rights in and to your Output » | Gratuit : non commercial ; payant : commercial | Licence large et irrévocable accordée à ElevenLabs sur le contenu ; musique soumise à un avenant séparé | [FAIT] [ElevenLabs](https://elevenlabs.io/terms-of-use) (09/10/2026) |
| **Suno** | Non vérifié | Payant uniquement (dossier 05) | UMG et Sony toujours en procès ; second procès le 18/09/2026 ; **Suno perd contre la GEMA** (31/07/2026) ; 20 téléchargements/mois en Pro | [FAIT] [Wikipedia](https://en.wikipedia.org/wiki/Suno_AI) |
| **Udio** | Non vérifié | Modèle passé au « licensed music » après l'accord UMG (10/2025), 48 h pour télécharger | **Risque de discontinuité** | [FAIT] [Wikipedia](https://en.wikipedia.org/wiki/Udio) |
| **PixelLab, Retro Diffusion** | Non vérifié (pages CGU inaccessibles : 404 ou vides) | Non vérifié | **À lire avant usage** | [ZONE D'OMBRE] |

**[ANALYSE] Musique : un risque concret pour la viralité.** Une musique issue d'un modèle sous procès peut déclencher des **revendications Content ID** sur les vidéos des streamers et YouTubeurs, par exemple si le morceau ressemble trop à un enregistrement existant. C'est un frein direct au bouche-à-oreille. **Recommandation** : musique d'ElevenLabs (payant), de Stable Audio, ou procédurale ou modulaire générée par code. Prévoir un mode « streamer-safe » et une licence publique « vous pouvez monétiser vos vidéos ».

#### 2.4 Règles de divulgation IA des plateformes

- **Steam** [FAIT] ([Steamworks](https://partner.steamgames.com/doc/gettingstarted/contentsurvey)) :
  - « **Pre-Generated** » désigne tout contenu « that ships with your game and is consumed by players » ; Valve le revoit comme un contenu non IA ;
  - « **Live-Generated** » s'ajoute à ces règles, avec description obligatoire des **garde-fous** contre les contenus illégaux ; pas de contenu sexuel adulte généré en direct ;
  - « Efficiency gains through the use of these tools is not the focus of this section ». [ANALYSE] Le code assisté par IA n'est pas le cœur de la déclaration, contrairement aux images, sons et textes livrés.
  - La page Steam affiche un encart « AI Generated Content Disclosure » (dossier 05).
- **Apple** [FAIT] ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)) :
  - 3.1.1 : affichage des probabilités des loot boxes avant achat ; monnaie achetée via IAP obligatoire, qui ne peut pas expirer ;
  - 1.2 : UGC et chat exigent un filtrage, un signalement, un blocage et un contact publié ;
  - 5.1.2(i) : consentement explicite avant de partager des données personnelles avec une « third-party AI ».
  - [ANALYSE] Un PNJ sous LLM qui reçoit les messages des joueurs déclenche cette règle.
- **Google Play** : affichage des probabilités depuis 2019 [FAIT, Wikipedia Loot box] ; politique sur les apps de contenu généré par IA [À VÉRIFIER].
- **Epic, Nintendo** : pas de règle de divulgation IA vérifiée dans cette passe [ZONE D'OMBRE].
- **[ANALYSE] Stratégie** : déclaration Steam **honnête et précise**, cohérente avec le positionnement « conçu par un humain, construit par des agents » (dossier 04). Une omission découverte plus tard coûte bien plus cher (avis négatifs, retrait) que la divulgation.

#### 2.5 AI Act

- **[FAIT]** L'art. 50 s'applique le **2 août 2026** ([texte](https://artificialintelligenceact.eu/article/50/)) :
  - 50(1) : les **fournisseurs** de systèmes qui interagissent avec des personnes doivent les informer qu'elles parlent à une IA, sauf si c'est évident ;
  - 50(2) : marquage machine des sorties synthétiques, à la charge des **fournisseurs de modèles génératifs** ;
  - 50(4) : les **deepfakes** doivent être signalés par les déployeurs, avec un régime allégé pour les œuvres « evidently artistic, creative, satirical, fictional ».
  - Sanctions : jusqu'à 15 M€ ou 3 % du CA pour les autres obligations ([Wikipedia AI Act](https://en.wikipedia.org/wiki/Artificial_Intelligence_Act)). Pour les PME, c'est le montant le plus faible qui s'applique ([FAIT, art. 99(6)](https://artificialintelligenceact.eu/article/99/) : « whichever thereof is lower » ; l'art. 99(4)(g) vise bien les obligations de l'art. 50).
- **[ANALYSE] Pour nous** :
  - des sprites de fantasy pré-générés ne sont **pas** des deepfakes, et le marquage incombe aux fournisseurs ;
  - si l'on ajoute des **PNJ conversationnels sous LLM**, on devient probablement « fournisseur » ou intégrateur du système. Il faut alors une **mention claire au premier contact** (« ce personnage est animé par une IA »).
  - [À VÉRIFIER] Le « Digital Omnibus » (nov. 2025) proposait des reports et des délais de grâce, notamment sur 50(2). Son adoption n'a pas été vérifiée ; la page de l'article 50 indique un paragraphe « amended ».

---

### 3. Monétisation et monnaies virtuelles

#### 3.1 France : jeux d'argent et JONUM

- **[ANALYSE]** Le droit français des jeux d'argent (Code de la sécurité intérieure, art. L.320-1 et suivants) repose sur quatre critères cumulatifs :
  1. une offre au public ;
  2. un sacrifice financier ;
  3. une espérance de gain ;
  4. l'intervention, même partielle, du hasard.

  [À VÉRIFIER : texte exact non relu.] Une loot box payante dont le contenu a une valeur **monétisable** remplit les quatre critères.
- **[FAIT]** Loi SREN, art. 40 ([Légifrance](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563458)) : les JONUM sont autorisés « à titre expérimental et pour une durée de trois ans » à compter de la promulgation (21/05/2024). Le régime :
  - participation réservée aux **majeurs** ayant consenti un sacrifice financier ;
  - gains **non monétaires** ;
  - objets non revendables à l'éditeur ;
  - récompenses accessoires plafonnées (≤ 25 % du CA annuel du jeu) ;
  - obligations de prévention du jeu excessif, de lutte anti-blanchiment et de lutte contre la fraude.

  L'art. 41 confie à l'ANJ la déclaration préalable, la vérification d'âge, le compte unique, des pouvoirs d'enquête et des sanctions : interdiction jusqu'à 3 ans, 100 000 € pour obstruction ([Légifrance art. 41](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563459)).
- **[ANALYSE] Ce qui nous ferait basculer dans les JONUM ou le jeu d'argent** :
  - des objets obtenus aléatoirement après paiement et **cessibles à titre onéreux** (NFT, marché en euros, revente sur une plateforme tierce que nous tolérons ou facilitons) ;
  - une monnaie premium **reconvertible** en euros ou en crypto.
- **Ce qui reste hors champ** :
  - une boutique cosmétique **à prix fixe** ;
  - une monnaie premium échangeable contre la monnaie de jeu **sans sortie vers l'argent réel** (modèle Ogrines, [Wikipédia FR Dofus](https://fr.wikipedia.org/wiki/Dofus)) ;
  - un abonnement ;
  - des drops aléatoires **gagnés en jeu**, sans paiement direct.
- **[ANALYSE] Autres régimes déclenchés par un marché P2P en argent réel** :
  - intermédiation de paiement (agrément ou statut d'agent de paiement au titre de DSP2) ;
  - lutte anti-blanchiment ;
  - **DAC7**, qui impose aux plateformes de déclarer au fisc les revenus des vendeurs [À VÉRIFIER : applicabilité aux biens numériques entre joueurs].

  Pour un solo dev, c'est **ingérable**. Le marché « argent réel » est à exclure, la question est close.

#### 3.2 Loot boxes dans le monde

| Juridiction | Règle | Source |
|---|---|---|
| Belgique | Loot boxes payantes = jeu de hasard (2018), amendes jusqu'à 800 000 € ; application inégale (82 des 100 meilleures apps iPhone en vendaient encore en 2022) | [FAIT] [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| Pays-Bas | La KSA vise les objets **transférables** ; le Conseil d'État annule la sanction contre EA en mars 2022 | [FAIT] idem |
| Allemagne | Loot boxes = « pièges à coûts » dans la classification (loi jeunesse 2021) | [FAIT] idem |
| Autriche | FUT jugé illégal (tribunal de district d'Hermagor, mars 2023, décision de première instance) ; Sony ne fait pas appel et doit rembourser les plaignants | [FAIT] idem |
| Royaume-Uni | Pas de loi ; principes de l'industrie, guide ASA de 2021 sur la mention des loot boxes dans les pubs et les fiches | [FAIT] idem |
| Espagne | Projet de loi sur les loot boxes | [ZONE D'OMBRE] non couvert par les sources lues |
| **Brésil** | **Loi 15.211/2025, art. 20 : loot boxes interdites** dans les jeux destinés ou « probablement accessibles » aux mineurs ; art. 21 : chat et échanges entre joueurs limités **par défaut** et sous consentement parental ; art. 17 : outils de supervision, limitation des récompenses de temps passé ; amende (art. 35, II) jusqu'à **10 % du CA du groupe au Brésil**, ou, à défaut de CA, de 10 à 1 000 R$ par utilisateur inscrit, avec un **plafond de 50 M R$ par infraction**. **En vigueur le 17/03/2026**, s'applique quel que soit le lieu d'établissement | [FAIT] [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm) |
| Australie | Loot boxes payantes = M ; jeu d'argent simulé = R18+ (sept. 2024) | [FAIT] [Wikipedia](https://en.wikipedia.org/wiki/Loot_box) |
| Chine | Probabilités publiées (2017), interdit aux moins de 8 ans, plafonds pour les moins de 18 ans (2019) | [FAIT] idem |
| États-Unis | FTC c. HoYoverse : 20 M$ (janv. 2025) | [FAIT] idem |
| PEGI (Europe) | « Paid random items » = **PEGI 16 minimum** (réforme 2026) | [FAIT] idem + dossier 04 |
| Apple, Google, consoles | Affichage des probabilités obligatoire (2017-2019) | [FAIT] idem |

**[ANALYSE]** Le Brésil est le cas le plus dur pour un MMO tactique **mignon** : un style chibi coloré rend l'« accès probable » par des mineurs presque certain. Même sans loot box, l'art. 21 impose un **chat restreint par défaut** pour ce public. **Le Brésil doit être traité comme un marché à part entière dès la conception** (contrôle parental, réglages par défaut protecteurs).

#### 3.3 Droit de la consommation sur les monnaies et les prix

- **[À VÉRIFIER, texte non relu]** Principes clés du **réseau CPC** sur les monnaies virtuelles dans les jeux (2025, après une action contre Star Stable) :
  - prix indiqué en monnaie réelle ;
  - pas de paquets forçant l'achat de montants inutiles ;
  - pas de pression ni d'urgence ;
  - protection renforcée des mineurs ;
  - information claire sur le droit de rétractation.
- **[FAIT]** Le **Digital Fairness Act** a été proposé le 11/11/2026 pour remplacer la directive sur les pratiques commerciales déloyales. Il vise les dark patterns, le design addictif et « certain video game monetisation practices » ([Wikipedia](https://en.wikipedia.org/wiki/Digital_Fairness_Act)). La consultation a été massivement investie par des joueurs, notamment ceux de Stop Killing Games. **[ANALYSE]** Adoption probable vers 2028, soit pendant notre fenêtre d'exploitation. Concevoir **dès maintenant** comme si le texte s'appliquait.
- **[À VÉRIFIER, mémoire]** Droit de rétractation pour le contenu numérique (directive 2011/83, transposée à l'art. L.221-28 du Code de la consommation) : il est perdu seulement si le consommateur a donné un **consentement exprès** à l'exécution immédiate **et** reconnu renoncer à son droit. Il faut donc une **case à cocher au checkout**. Un Merchant of Record (Paddle) gère en partie ce point.
- **[À VÉRIFIER]** Directive Omnibus (2019/2161) et DGCCRF : l'affichage d'une réduction de prix doit se référer au prix le plus bas des 30 derniers jours (art. 6 bis de la directive 98/6, qui vise les **biens**). L'application aux biens numériques reste à confirmer avec l'avocat. À appliquer par prudence aux promos de la boutique.

---

### 4. Plateforme, données et mineurs

#### 4.1 DSA : ce qu'une micro-entreprise doit vraiment faire

**[FAIT]**
- **Exemptions** :
  - l'art. 19 exclut les micro et petites entreprises (recommandation 2003/361 : moins de 50 salariés et CA ≤ 10 M€ pour les petites) de la **section 3** (obligations des plateformes en ligne), sauf l'art. 24(3) et sauf pour les VLOP. Il prévoit un délai de grâce de 12 mois après la perte du statut ([art. 19](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_19.html)) ;
  - l'art. 15(2) exempte du **rapport annuel de transparence** ([art. 15](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_15.html)).
  - [ANALYSE] L'art. 28 (protection des mineurs) relève de la section 3, donc nous en sommes exemptés au titre du DSA. **Le RGPD, la loi brésilienne, PEGI et la réputation s'appliquent quand même.**
- **Obligations qui restent** (hébergeur et plateforme) :
  - **Points de contact** pour les autorités (art. 11) et pour les utilisateurs (art. 12), par voie électronique et pas uniquement via un bot [À VÉRIFIER : formulation exacte de l'art. 12] ;
  - **CGU** claires sur la modération, y compris les outils automatisés et le traitement des réclamations (art. 14). Explication compréhensible si le service s'adresse surtout à des mineurs [À VÉRIFIER, art. 14(3)] ;
  - **Notification et action** (art. 16) : mécanisme électronique et facile d'accès, accusé de réception, décision « timely, diligent, non-arbitrary and objective », information sur l'usage de moyens automatisés ([art. 16](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_16.html)) ;
  - **Exposé des motifs** (art. 17) pour chaque suspension de compte, restriction, retrait ou rétrogradation : faits, **moyens automatisés utilisés**, fondement légal ou contractuel, voies de recours ([art. 17](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_17.html)) ;
  - **Art. 18** : signalement aux autorités des infractions menaçant la vie ou la sécurité [À VÉRIFIER, mémoire].
- **[ANALYSE]** Coordinateur en France : l'Arcom (désignée par la loi SREN [À VÉRIFIER]). Tout ce dispositif s'automatise bien avec des agents : formulaire de signalement, gabarits de décision motivée, journal. **La décision finale reste humaine.**

#### 4.2 RGPD

- **Bases légales** [ANALYSE] :
  - **contrat** : compte, jeu, achats ;
  - **intérêt légitime** : sécurité, anti-triche, télémétrie technique, avec test de mise en balance documenté ;
  - **consentement** : analytics non essentiels, cookies du site (règles CNIL), e-mails marketing.
- **Mineurs** [FAIT] : art. 45 de la loi Informatique et Libertés, « un mineur peut consentir seul » à partir de **15 ans** ; en dessous, consentement **conjoint** du mineur et du titulaire de l'autorité parentale ([CNIL](https://www.cnil.fr/fr/le-cadre-national/la-loi-informatique-et-libertes)). Cela ne concerne que les traitements fondés sur le consentement.
- **Bannissements et art. 22** [FAIT] ([texte](https://gdpr-info.eu/art-22-gdpr/)) :
  - interdiction des décisions « based solely on automated processing » produisant des effets juridiques ou significatifs ;
  - exception si la décision est nécessaire au contrat, mais il faut alors garantir « the right to obtain human intervention » et le droit de contester.
  - [À VÉRIFIER] La CJUE a donné une lecture large de la notion de « décision » dans l'arrêt *SCHUFA* (C-634/21, déc. 2023).
  - [ANALYSE] Le bannissement définitif d'un compte payant, avec des centaines d'heures investies, a un effet « significatif ». **Règle** : la détection comportementale automatique peut **suspendre provisoirement** (gel du compte, file d'attente), mais **le ban définitif est validé par un humain**. Il faut aussi un appel examiné par un humain, informer des « logic involved » dans la politique de confidentialité (art. 13(2)(f)) et mentionner l'automatisation dans l'exposé des motifs DSA.
- **Chat** [ANALYSE] :
  - durée de conservation courte (par ex. 30 à 90 jours, plus longue en cas de signalement) ;
  - pas de lecture systématique par un LLM tiers sans base légale ni information ;
  - en cas de modération par l'API Claude, il y a **transfert vers les États-Unis** : vérifier la certification Data Privacy Framework du fournisseur ou les clauses contractuelles types, et l'indiquer [À VÉRIFIER : statut DPF d'Anthropic et de fal].
- **AIPD (analyse d'impact)** [À VÉRIFIER] : probablement requise en cas de surveillance comportementale à grande échelle et de données de mineurs (liste CNIL).
- **Sanctions** [À VÉRIFIER] : la CNIL dispose d'une procédure simplifiée pour les petits dossiers (amende plafonnée à 20 000 €). La fuite de données d'Ankama en avril 2026 rappelle que **la sécurité est elle-même une obligation du RGPD** (art. 32).

#### 4.3 Âge et vérification

- **[FAIT]** La loi 2023-566 impose aux **réseaux sociaux** de refuser l'inscription des moins de 15 ans sans autorisation parentale, de vérifier l'âge selon un référentiel Arcom et prévoit une amende jusqu'à 1 % du CA mondial. Son entrée en vigueur est fixée par décret, au plus tard trois mois après la réponse de la Commission européenne sur la conformité au droit de l'UE ([Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047799533)).
- **[ANALYSE]** Un MMO dont la fonction principale est de jouer n'est probablement pas un « réseau social » au sens de cette loi. Mais la tendance (interdiction des réseaux sociaux aux moins de 15 ans, vérification d'âge chez Roblox et Discord, dossier 04) va vers un **élargissement**. [ZONE D'OMBRE] L'état des textes français de 2026 sur les moins de 15 ans n'a pas été vérifié.
- **Options** [ANALYSE] :
  - **A**, public 16+ déclaré, PEGI 12 sans chat libre pour les mineurs : simple et peu risqué, mais on se coupe d'une partie du public jeune ;
  - **B**, tous publics avec **chat restreint** pour les moins de 15 ou 16 ans : phrases prédéfinies et emotes, pas de messages privés d'inconnus, amis seulement via code, conforme à l'esprit de l'art. 21 brésilien ;
  - **C**, chat libre pour tous : **à exclure** pour un solo dev, car un seul incident de grooming suffit à tuer le jeu.

  **Recommandation : B**, avec déclaration d'âge à l'inscription et contrôle parental minimal.

#### 4.4 Stop Killing Games et pérennité

- **[FAIT]** Initiative citoyenne européenne : 1 294 188 signatures valides, remise le 23/02/2026. Le 16/06/2026, la Commission répond qu'elle « cannot propose a legal obligation » ; elle propose un code de conduite et une campagne d'information d'ici fin 2026. Au Royaume-Uni, débat le 03/11/2025 sans réforme. En Californie, l'AB-1921 est voté par l'Assemblée (29/05/2026, 43-16) et en attente au Sénat. **UFC-Que Choisir poursuit Ubisoft** pour The Crew (31/03/2026) sur le terrain de l'information trompeuse ([Wikipedia](https://en.wikipedia.org/wiki/Stop_Killing_Games)).
- **[ANALYSE]** En France, le risque immédiat est le **droit de la consommation** (pratique commerciale trompeuse sur la durée de vie), pas une loi spécifique. **Mitigation** :
  - ne jamais vendre un « achat à vie » ;
  - indiquer dans les CGU la durée minimale d'exploitation garantie ;
  - **s'engager publiquement** à publier un serveur auto-hébergeable en fin de vie.

  Cet engagement **lève aussi l'interdiction des serveurs privés** à ce moment-là. C'est cohérent avec la recommandation du dossier 04 et c'est un argument marketing.

---

## Matrice risque × probabilité × impact × mitigation

Échelle de 1 à 5. Le **score** est P × I. Probabilité estimée **avec le projet tel que décrit** (style chibi, positionnement Wakfu-like, agents, fal), **avant** mitigation.

| # | Risque | P | I | Score | Mitigation | Coût |
|---|---|---|---|---|---|---|
| R1 | Production commerciale sous les **Consumer Terms EEE d'Anthropic** (non commercial, cession conditionnelle) → chaîne de droits du code contestable (due diligence d'un éditeur, rachat, litige) | 4 | 4 | **16** | Passer aux Commercial Terms (clé API / Console, ou offre entreprise qui y renvoie) ; demander confirmation écrite au support Anthropic sur Claude Code + Max ; question n° 1 à l'avocat | € (surcoût API possible) |
| R2 | Parasitisme / concurrence déloyale / publicité comparative illicite (« comme Wakfu mais mieux ») | 3 | 4 | **12** | Interdire toute mention d'Ankama dans la com ; nom, lore et vocabulaire originaux ; guide de marque interne | 0 |
| R3 | Usage de **Hunyuan3D** depuis l'UE (licence territoriale) | 3 | 3 | **9** | Liste noire de modèles dans le pipeline ; TRELLIS.2 (MIT, deps à vérifier), Tripo ou Meshy payants | 0 |
| R4 | Copie de nos assets IA (non protégés) par des clones, surtout asiatiques ou mobiles | 4 | 2 | **8** | Marque, secret serveur, retouche humaine sur les assets identitaires, provenance documentée, action en parasitisme | € |
| R5 | Contrefaçon de marque (nom de jeu, monnaie ou classe trop proche d'une marque existante, Ankama ou autre) | 2 | 4 | **8** | Recherche TMview/INPI ; dépôt de **notre** marque avant l'annonce | €€ |
| R6 | Look and feel / personnages trop proches (silhouettes, UI, monstres) → contrefaçon de droit d'auteur | 2 | 5 | **10** | Liste des interdits (§ 1.1) ; aucune référence Ankama dans les prompts ; revue « test du joueur moyen » avant publication de tout key art | 0 |
| R7 | Musique générée qui ressemble à des œuvres protégées → Content ID sur les streams, retrait | 3 | 3 | **9** | Pas de Suno/Udio pour l'OST ; ElevenLabs payant ou génération procédurale ; licence « streamer-safe » publiée | € |
| R8 | **Plan gratuit** d'un générateur (Recraft, ElevenLabs) → asset possédé par le fournisseur ou non commercial | 3 | 3 | **9** | Plans payants uniquement pour la prod ; colonne « plan » dans `PROVENANCE.md` | € |
| R9 | Code ou asset sous licence incompatible tiré par un agent (GPL, CC-BY sans attribution, modèle Sketchfab, police) | 3 | 3 | **9** | Scanner de licences (ScanCode/SBOM) en CI ; whitelist CC0, MIT et Apache ; fichier `THIRD_PARTY.md` généré | 0 |
| R10 | Déclaration IA Steam incomplète → retrait ou mauvaise presse | 2 | 4 | **8** | Déclaration exhaustive et ton assumé | 0 |
| R11 | AI Act art. 50 (PNJ LLM non signalés) | 2 | 2 | 4 | Mention au premier contact | 0 |
| R12 | Ajout ultérieur de **loot boxes payantes** (Belgique, Brésil, PEGI 16, Australie) | 2 (si discipline) | 5 | **10** | Charte de monétisation publique : **aucun hasard payant, jamais** | 0 |
| R13 | Monnaie premium : prix opaques, paquets forcés, urgence (CPC, DFA, DGCCRF) | 3 | 3 | **9** | Prix en euros affiché à côté de chaque objet ; paquets à multiples exacts ; pas de minuteur FOMO | 0 |
| R14 | Marché P2P en euros, NFT, cash-out → JONUM, anti-blanchiment, DSP2, DAC7 | 1 (si exclu) | 5 | 5 | Exclu par design ; CGU anti-RMT | 0 |
| R15 | Droit de rétractation mal géré (remboursements, litiges) | 3 | 2 | 6 | Case à cocher de renonciation ; Merchant of Record | 0 |
| R16 | DSA : absence de notification et action, de motivation, de point de contact | 3 | 2 | 6 | Formulaire en jeu + web ; gabarits art. 17 ; page « Contact légal » | 0 |
| R17 | RGPD : chat, télémétrie, transferts US, bannissements automatisés (art. 22) | 3 | 3 | **9** | Registre, politique de confidentialité, durées de conservation, DPF/CCT, ban définitif humain, AIPD si nécessaire | € |
| R18 | **Incident avec un mineur** (grooming, harcèlement) sur le chat | 2 | 5 | **10** | Option B (§ 4.3), signalement en 1 clic, mots-clés d'alerte, coopération avec les autorités (art. 18 DSA) | € |
| R19 | Brésil : loi 15.211 (réglages par défaut, supervision parentale) | 3 | 3 | **9** | Contrôle parental, réglages protecteurs par défaut pour les mineurs, aucune loot box | € |
| R20 | Fermeture du jeu → action consommateur (modèle UFC c. Ubisoft) | 1 | 3 | 3 | Clause de fin de vie et serveur publiable | 0 |
| R21 | Brevets (Japon, États-Unis) sur une mécanique | 1 | 3 | 3 | Recherche Espacenet avant une sortie dans ces pays | € |
| R22 | Données de modèles Google via des clients destinés aux mineurs (Gemini : 18+) | 2 | 2 | 4 | Ne pas utiliser Gemini pour du **live** auprès des joueurs ; prégénérer seulement | 0 |
| R23 | Structure juridique inadaptée (responsabilité personnelle, TVA) | 2 | 3 | 6 | SASU ou EI avec séparation du patrimoine professionnel, à voir avec un expert-comptable ; Merchant of Record | € |
| R24 | Faille de sécurité / fuite de données (cas Ankama, avril 2026) | 2 | 4 | 8 | Mots de passe hachés, 2FA, pas de stockage de cartes (MoR), journal d'incidents, procédure de notification CNIL sous 72 h | € |

**Top 5 à traiter avant d'écrire du code de production** : R1, R2/R6, R3, R8/R9 (hygiène de licences), R12/R13 (charte de monétisation).

### Tableau des piliers (angle juridique)

| Pilier | Exposition (/10, 10 = très exposé) | Tire vers le haut (protège) | Tire vers le bas (expose) |
|---|---|---|---|
| DA & graphismes | 7 | Style original, retouche humaine, pipeline 3D vers sprites avec nos propres shaders | Chibi « à la Wakfu », assets IA non protégés, modèles mal licenciés |
| Univers, lore & identité | 6 | Panthéon, noms et vocabulaire propres ; marque déposée | Clins d'œil Krosmoz, Kamas, Dofus |
| Mécaniques cœur | 2 | Les mécaniques sont libres (UE/US) | Brevets hors UE (faible) |
| Économie & monétisation | 6 | Cosmétique à prix fixe, pas de cash-out | Loot boxes, P2P en euros, prix opaques |
| Social & communauté | 7 | Chat restreint pour les mineurs, signalement, modération humaine finale | Chat libre, messages privés ouverts, public jeune |
| Gestion live & communication | 5 | Charte publique, motivation des sanctions, clause de fin de vie | Bans par IA sans appel, communication « Wakfu-like » |
| Réalisation technique | 4 | Serveur fermé, sécurité, SBOM | Licences GPL embarquées, fuite de données |
| Business & marketing | 6 | Marque, MoR, structure adaptée | Consumer Terms Anthropic, publicité comparative |

---

## Voix des joueurs (pertinentes pour le risque)

- **Steam, The Finals, 10 avis négatifs les plus utiles relevés le 03/12/2026** : 4 sur 10 visent l'**IA au support et dans les appels de bannissement**. On y lit « Ai slop responses » et « copy paste response from their AI agents » ([Steam](https://steamcommunity.com/app/2073850/negativereviews/?browsefilter=toprated&l=english), relevé dans le dossier 04). **[OPINION MAJORITAIRE dans cet échantillon]** Être jugé par une machine sans recours humain est vécu comme une injustice. Cela converge avec l'art. 22 du RGPD et l'art. 17 du DSA : **juridique et communauté disent la même chose.**
- **Stop Killing Games** : 1,29 M de signatures valides et environ 3 000 réponses à la consultation DFA en deux semaines, « mostly from gamers » ([Wikipedia DFA](https://en.wikipedia.org/wiki/Digital_Fairness_Act)). **[OPINION MAJORITAIRE]** Les joueurs veulent une garantie de pérennité.
- **Communauté Dofus** : l'existence durable de serveurs privés 1.29, puis le lancement de Dofus Rétro, montrent une demande pour une « version figée » ([Wikipédia FR](https://fr.wikipedia.org/wiki/Dofus)). **[ANALYSE]** Autoriser plus tard des serveurs communautaires officiels capte cette demande au lieu de la combattre.
- **[ZONE D'OMBRE]** Pas de recherche forum ou X possible dans cette passe (quota épuisé) sur la perception des « Dofus-like » par la fanbase Ankama, ni sur d'éventuelles mises en demeure.

---

## Patterns transversaux

1. **Le droit protège l'expression et la marque, pas le gameplay.** Tous les procès de clonage gagnés (Tetris, Spry Fox) portent sur une **accumulation d'éléments expressifs**. Le seul levier sérieux sur une mécanique est le **brevet** (Nintendo), et il reste faible en Europe.
2. **L'IA déplace la valeur juridique vers la marque, le secret et la relation.** Un asset généré ne vaut presque rien juridiquement. Une communauté, un nom déposé et un serveur fermé valent beaucoup.
3. **Les CGU des fournisseurs sont la nouvelle couche de risque.** Elles changent souvent (Recraft le 21/10/2026, ElevenLabs le 09/10/2026, fal le 08/09/2026, Suno le 03/09/2026) et peuvent retirer des droits (Udio : 48 h pour télécharger). Il faut une **veille de CGU** (agent mensuel) et un **gel des versions** des modèles utilisés.
4. **La régulation de la monétisation converge vers un seul message** : pas de hasard payant, prix lisibles, mineurs protégés (Belgique → Brésil → PEGI → DFA). Ce qui était toléré en 2018 deviendra interdit d'ici 2028.
5. **La justice automatisée est rejetée à la fois par la loi et par les joueurs.** C'est la zone où un dev solo est le plus tenté d'automatiser.
6. **La pérennité devient une obligation de fait** (consommateurs, Californie, DFA), avant de devenir une obligation de droit.

---

## Leçons concrètes pour notre tactical MMORPG

### À faire

1. **Avant le premier commit de production** : clarifier R1 (contrat Anthropic). Garder un `LEGAL/CONTRACTS.md` avec la version des CGU de chaque fournisseur à la date d'usage (archive PDF).
2. **Registre de provenance des assets** (`PROVENANCE.md` ou base SQLite) : modèle, endpoint fal, version, plan (payant), prompt, seed, date, retouches humaines, licence. Il est généré automatiquement par l'agent du pipeline.
3. **Liste blanche de modèles** dans le code du pipeline. Toute génération hors liste échoue.
4. **Lexique original** : glossaire des termes du jeu (ressources de combat, monnaies, classes, lieux) avec vérification TMview avant validation. Règle : aucun terme repris de Dofus ou Wakfu, même descriptif.
5. **Dépôt de marque INPI** du nom définitif avant la première annonce (vidéo, Steam « coming soon », Discord public).
6. **Charte de monétisation publique** : prix fixes, cosmétiques et abonnement ou premium, aucun hasard payant, aucun cash-out, prix affichés en euros.
7. **Pack conformité** généré par agent et relu par l'avocat : CGU/EULA, politique de confidentialité, mentions légales, politique de modération (DSA art. 14), gabarits d'exposé des motifs (art. 17), formulaire de notification (art. 16), registre RGPD, procédure de violation de données, clause de fin de vie.
8. **Modération** : l'agent trie, l'humain décide les sanctions définitives, et l'appel est toujours relu par un humain.
9. **Mineurs** : option B (chat restreint), réglages protecteurs par défaut, contrôle parental, marché brésilien traité explicitement.
10. **Déclaration IA Steam** exhaustive, et mention en jeu si des PNJ sont animés par un LLM.

### À éviter

- Toute mention d'Ankama, Dofus ou Wakfu dans le marketing, les tags payants, les mots-clés publicitaires ou les fiches Store.
- Tout prompt ou toute image de référence contenant de la PI Ankama, toute donnée issue d'émulateurs 1.29.
- Hunyuan3D, Suno/Udio pour l'OST, les plans gratuits de Recraft ou ElevenLabs.
- Loot boxes, gacha, NFT, marché en euros, monnaie premium reconvertible.
- Bans définitifs 100 % automatiques et support 100 % chatbot.
- Messages privés libres pour les mineurs.

### Idées à voler

- **Modèle Ogrines sans cash-out** : il canalise le RMT (« mettre fin aux très courantes et interdites ventes de kamas ») tout en restant hors du régime JONUM. À combiner avec des prix en euros affichés.
- **Dofus Rétro** comme réponse commerciale aux serveurs privés. Chez nous, l'équivalent est un « serveur communautaire officiel » plus tard, puis la publication du serveur en fin de vie.
- **Transparence comme bouclier** : rendre publics la charte de monétisation, la politique de modération, le registre de provenance IA (version publique) et l'engagement de fin de vie. Chaque document réduit un risque juridique **et** gagne la confiance des joueurs (dossier 04).

---

## Checklist conformité à J-90 du lancement

**Contrats et droits**
- [ ] Production de code sous Commercial Terms Anthropic (ou confirmation écrite que l'abonnement utilisé autorise l'usage commercial)
- [ ] Toutes les générations de production faites sur des **plans payants** ; archive des CGU à la date d'usage
- [ ] Aucun modèle à licence territoriale incompatible (Hunyuan) ; dépendances de TRELLIS.2 vérifiées si utilisé
- [ ] Registre de provenance complet ; retouche humaine documentée sur logo, mascotte, héros et key art
- [ ] SBOM et scan de licences du code et des assets tiers ; `THIRD_PARTY.md` à jour ; polices sous licence vérifiée

**Propriété intellectuelle**
- [ ] Marque déposée (INPI, puis EUIPO), recherche d'antériorité archivée
- [ ] Revue « distance Ankama » : noms, lore, silhouettes, UI et monstres comparés côte à côte par une tierce personne
- [ ] Communication relue : zéro mention d'Ankama, Dofus ou Wakfu
- [ ] EULA : interdiction du ripping, des serveurs privés pendant l'exploitation et du RMT ; clause de fin de vie

**Monétisation et consommation**
- [ ] Aucun mécanisme aléatoire payant (direct ou indirect via la monnaie premium)
- [ ] Prix en euros visibles, paquets sans reliquat forcé, pas de minuteur artificiel
- [ ] Checkout avec renonciation expresse au droit de rétractation ; Merchant of Record configuré (TVA OSS, factures)
- [ ] Mentions légales et CGV conformes ; durée minimale d'exploitation annoncée

**DSA et plateforme**
- [ ] Points de contact (autorités et utilisateurs) publiés
- [ ] Politique de modération dans les CGU (outils automatisés inclus)
- [ ] Formulaire de signalement (en jeu et web) avec accusé de réception
- [ ] Gabarits d'exposé des motifs (art. 17) et procédure d'appel humaine
- [ ] Procédure de signalement aux autorités (art. 18)

**RGPD et mineurs**
- [ ] Registre des traitements, bases légales, durées de conservation (chat, logs, télémétrie)
- [ ] Politique de confidentialité (logique de l'anti-triche, art. 13(2)(f) ; transferts hors UE)
- [ ] DPA signés avec les sous-traitants (hébergeur, MoR, fournisseurs IA traitant des données de joueurs)
- [ ] AIPD si surveillance comportementale à grande échelle ou nombreux mineurs
- [ ] Déclaration d'âge, chat restreint pour les moins de 15/16 ans, contrôle parental, réglages Brésil
- [ ] Bannière cookies du site conforme CNIL (refus aussi simple que l'acceptation)
- [ ] Procédure de violation de données (notification CNIL sous 72 h)

**Plateformes**
- [ ] Questionnaire Steam (contenu et IA) rempli ; classification IARC/PEGI si console ou mobile
- [ ] Mention IA en jeu si PNJ LLM (AI Act art. 50(1))
- [ ] Apple 5.1.2(i) et 1.2 si sortie iOS

---

## Questions à soumettre à un avocat (consultation de 300 à 800 €)

1. Les **Consumer Terms EEE d'Anthropic** (section 11 « Non-commercial use only », cession conditionnelle des Outputs) rendent-ils fragile la titularité du code produit avec Claude Code sur un abonnement Pro/Max ? Faut-il régulariser le code déjà écrit, et comment ?
2. Le code et les assets générés par IA puis **retouchés et assemblés** par moi sont-ils protégeables en droit français ? Quelle documentation constitue la meilleure preuve (logs git, `PROVENANCE.md`, constat d'huissier, enveloppe Soleau, horodatage) ?
3. Quelle est la limite entre **inspiration de genre** et **parasitisme** vis-à-vis d'Ankama ? Peut-on écrire « tactical MMORPG au tour par tour » ? Peut-on citer Dofus dans une interview ou en réponse à une question de joueur ?
4. Mon lexique (liste fournie) et mon nom de jeu présentent-ils un risque de confusion avec des marques existantes ? Quelles classes déposer ?
5. Utiliser via fal un modèle dont la licence d'origine **exclut l'UE** (Hunyuan3D) est-il un risque réel ? Qui est responsable : fal, moi ?
6. Une **monnaie premium échangeable entre joueurs contre la monnaie de jeu** (modèle Ogrines), sans cash-out, peut-elle être requalifiée en JONUM ou en jeu d'argent ? Quid si des sites tiers revendent notre monnaie de jeu en euros malgré nos CGU ?
7. Quels **drops aléatoires** restent sûrs ? Par exemple, un coffre gagné en jeu mais dont la clé s'achète avec une monnaie elle-même achetable : est-ce une loot box indirecte ?
8. Notre jeu avec chat public est-il une « **plateforme en ligne** » au sens du DSA ? Confirmer l'exemption art. 19 et la liste exacte des obligations restantes.
9. **Art. 22 RGPD** : une suspension provisoire automatique, puis un ban définitif validé par un humain, suffisent-ils ? Faut-il une AIPD ?
10. Modération ou PNJ via **API d'un fournisseur US** : base de transfert (DPF, CCT), information des joueurs, contrat de sous-traitance ?
11. **Mineurs** : âge minimal conseillé dans les CGU ; capacité d'un mineur à contracter et à payer (actes de la vie courante) ; consentement parental pour les achats ?
12. **Brésil** : la loi 15.211 s'applique-t-elle à un jeu sur Steam sans entité brésilienne ? Quelles mesures minimales (art. 17, 20, 21) ?
13. **Engagement de fin de vie** : comment le rédiger pour qu'il soit crédible sans créer de responsabilité excessive ? Licence du serveur publié ?
14. **Structure** : micro-entreprise, EI ou SASU pour exploiter un jeu en ligne avec paiements internationaux et responsabilité éditoriale ?
15. **Déclaration IA Steam** : niveau de détail recommandé ; la déclaration publique peut-elle être utilisée contre nous (aveu d'absence de droit d'auteur) ?
16. **Musique** : quels engagements de licence exiger d'un service de génération musicale pour une OST commerciale diffusée en stream ?

---

## Zones d'ombre (non vérifié dans cette passe)

- **Méthode** : le quota de recherches web de la session était épuisé dès le début. Tout repose sur la lecture directe d'URL connues et sur les dossiers 01, 04 et 05. **Aucune source X, YouTube ou forum n'a pu être ajoutée.**
- **Marques Ankama** (INPI, EUIPO, TMview) : non consultées (interfaces dynamiques). Existence et classes des marques « Dofus », « Wakfu », « Krosmoz », « Kamas » et « Ogrines » **non confirmées**.
- **Brevets Ankama** : recherche Espacenet non faite.
- **Actions d'Ankama contre des serveurs privés ou des clones** : aucune trouvée ; le détail de l'affaire des « procédures-bâillons » n'est connu que par Wikipédia, qui cite Gamekult.
- **Réexamen USPTO** du brevet Nintendo et issue de l'avis de Tokyo du 9/11/2026 : non vérifiés.
- **Thaler c. Perlmutter** : résolu lors de la vérification du 03/12/2026 (D.C. Circuit mars 2025, refus de la Cour suprême). Affaire de Prague (2023) : toujours de mémoire, absente de la page Wikipedia consultée.
- **Références CJUE** (*SAS Institute*, *PC Box*, *Infopaq*, *Painer*, *Cofemel*, *SCHUFA*, *British Horseracing*) et **Cass. 2009 *Cryo*** : de mémoire, non relues.
- **Principes CPC 2025 sur les monnaies virtuelles** : page de la Commission en 404, contenu cité de mémoire.
- **PEGI 2026** : page officielle en 404 ; règle « PEGI 16 pour les paid random items » tirée de Wikipedia et du dossier 04 (SELL).
- **Digital Omnibus** (report de l'AI Act) : adoption non vérifiée.
- **Claude Code / Max** : résolu le 03/12/2026, la doc Claude Code place Free, Pro, Max et Ultra sous les Consumer Terms. **Reste non vérifié** : le contenu des Consumer Terms **hors EEE** (pertinent seulement si le dev réside hors EEE), et une éventuelle tolérance écrite d'Anthropic pour un usage professionnel individuel. **Point toujours critique.**
- **CGU PixelLab, Retro Diffusion, Tripo, Meshy (payant), Stable Audio** : non lues.
- **Espagne** (projet de loi sur les loot boxes), **Royaume-Uni** (évaluation des principes de l'industrie) : non couverts.
- **Directive Omnibus** appliquée aux biens numériques et **DAC7** appliqué aux échanges entre joueurs : à confirmer.
- **Tarifs INPI et EUIPO** : de mémoire.
- **Consigne Claude Code « ne pas recréer un jeu existant »** : reprise du brief, non vérifiée par moi.
- **Statut DPF** d'Anthropic et de fal pour les transferts UE vers États-Unis : non vérifié.
- **Textes français 2026 sur les moins de 15 ans et les réseaux sociaux** : non vérifiés.

---

## Verification (2026-12-03)

Passe de fact-checking adversariale : pour chacune des affirmations les plus structurantes, j'ai cherché à la réfuter en relisant la source primaire (WebFetch direct). Le quota de WebSearch était épuisé pendant cette passe, donc **aucune recherche par mots-clés**, seulement de la lecture d'URL. **Aucune source Reddit ou ResetEra** n'était présente dans le fichier ; aucune n'a été ajoutée.

| # | Affirmation testée | Verdict | Source relue | Correction apportée |
|---|---|---|---|---|
| 1 | Consumer Terms Anthropic (EEE, 08/10/2025) : section 11 « Non-commercial use only », cession des Outputs « Subject to your compliance with our Terms » | **CONFIRMÉ** | [consumer-terms](https://www.anthropic.com/legal/consumer-terms) | Aucune |
| 1b | Claude Code sur Max relève-t-il des Consumer Terms ? (était [À VÉRIFIER]) | **CONFIRMÉ, et aggravé** : Free, Pro, Max **et Ultra** relèvent des Consumer Terms ; Team, Enterprise et API relèvent des Commercial Terms | [doc Claude Code](https://code.claude.com/docs/en/legal-and-compliance) | TL;DR, tableau fournisseurs et zones d'ombre mis à jour. Le risque R1 tient toujours : la mitigation (clé API ou Team/Enterprise) est la bonne |
| 2 | Licence Hunyuan3D-2.1 : territoire hors UE, Royaume-Uni et Corée du Sud ; licence spéciale au-delà de 1 M de MAU ; fal affiche « Commercial use » | **CONFIRMÉ** (licence du 13/06/2025 ; libellé « Commercial use » présent sur la page fal, sans détail de licence) | [LICENSE](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE), [fal](https://fal.ai/models/fal-ai/hunyuan-3d/v3.1/pro/image-to-3d) | Date précisée. Nuance : la page fal porte sur Hunyuan **v3.1**, la licence relue est celle de la **2.1**. La licence de la v3.x n'a pas été relue |
| 3 | US Copyright Office, Part 2 (29/01/2025) : pas de protection par « the mere provision of prompts » ; l'assistance IA n'empêche pas la protection ; pas de réforme législative | **CONFIRMÉ** | [copyright.gov](https://www.copyright.gov/newsnet/2025/1060.html) | Aucune. Ajout : *Thaler c. Perlmutter* confirmé en appel (mars 2025), Cour suprême saisie sans succès |
| 4 | *Tetris c. Xio* (30/05/2012, D.N.J., juge Wolfson) : expression protégée (20×10, pièce fantôme, aperçu...), trade dress, injonction permanente | **CONFIRMÉ** | [Wikipedia](https://en.wikipedia.org/wiki/Tetris_Holding,_LLC_v._Xio_Interactive,_Inc.) | Aucune |
| 5 | Brésil, loi 15.211 du 17/09/2025 : loot boxes interdites (art. 20) dans les jeux destinés ou probablement accessibles aux mineurs ; en vigueur le 17/03/2026 ; chat restreint par défaut (art. 21) ; amendes | **CONFIRMÉ avec correction** | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm) | L'entrée en vigueur au 17/03/2026 résulte d'un **amendement** (art. 41-A). Amende : 10 % du CA du groupe au Brésil, **ou** 10 à 1 000 R$ par utilisateur à défaut de CA, **plafond** de 50 M R$ par infraction (et non « ou 50 M R$ ») |
| 6 | Loi SREN, art. 40 : JONUM 3 ans, majeurs, pas de gain monétaire, pas de revente à l'éditeur, 25 % du CA | **CONFIRMÉ** | [Légifrance](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563458) | Aucune |
| 7 | DSA art. 19 : exemption des micro et petites entreprises de la section 3, sauf art. 24(3), délai de 12 mois, sauf VLOP | **CONFIRMÉ** | [art. 19](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_19.html) | Aucune |
| 8 | Stop Killing Games : 1 294 188 signatures valides, remise le 23/02/2026, refus de la Commission le 16/06/2026, débat britannique le 03/11/2025, AB-1921 (43-16, 29/05/2026), UFC-Que Choisir c. Ubisoft (31/03/2026) | **CONFIRMÉ** | [Wikipedia SKG](https://en.wikipedia.org/wiki/Stop_Killing_Games) | Aucune. Note : la page Wikipedia est incohérente sur le vote en commission sénatoriale de l'AB-1921 ; ne pas citer ce vote |
| 9 | Ankama condamné en 2024 pour « procédures-bâillons » ; piratage Wakfu S5 « rançon 100 000 $ » | **Confirmé pour le premier point, corrigé pour le second** | [Wikipédia FR Ankama](https://fr.wikipedia.org/wiki/Ankama) | Le piratage visait un **prestataire externe** et portait sur des documents de travail mis **en vente** 100 000 $ par le pirate. Ce n'était pas une demande de rançon adressée à Ankama, qui a déclaré ne pas payer. Aucune action d'Ankama contre des serveurs privés ou des clones n'est mentionnée : **zone d'ombre maintenue** |
| 10 | AI Act : art. 50 applicable le 02/08/2026 ; sanctions 15 M€ / 3 % ; PME = montant le plus faible | **CONFIRMÉ** | [art. 50](https://artificialintelligenceact.eu/article/50/), [art. 99](https://artificialintelligenceact.eu/article/99/) | [À VÉRIFIER] retiré sur l'art. 99(6). Les deux pages signalent des passages « amended » (Digital Omnibus) sans détail : contenu exact des amendements **non vérifié** |
| 11 | PEGI 16 minimum pour les « paid random items » | **PARTIELLEMENT CONFIRMÉ** : Wikipedia indique une application « by July 2026 » ; la page PEGI primaire est en 404 | [Wikipedia Loot box](https://en.wikipedia.org/wiki/Loot_box) | Datation précisée, statut de source secondaire assumé |
| 12 | Loot boxes : Belgique (jusqu'à 800 000 €), Autriche (05/03/2023), FTC c. HoYoverse (17/01/2025, 20 M$) | **Confirmé sur le fond, dates corrigées** | [Wikipedia Loot box](https://en.wikipedia.org/wiki/Loot_box) | Autriche : « mars 2023, tribunal de district d'Hermagor » (jour non confirmé). FTC : « janvier 2025 », société nommée miHoYo (jour non relu). Belgique : 800 000 € est un **plafond légal encouru**, pas une amende prononcée |
| 13 | Digital Fairness Act proposé le 11/11/2026 | **CONFIRMÉ** (COM(2026) 1100 final, règlement qui remplacerait et abrogerait la directive 2005/29) | [Wikipedia DFA](https://en.wikipedia.org/wiki/Digital_Fairness_Act) | Aucune. Wikipedia est incohérente sur les dates de consultation (juillet ou octobre 2025) |
| 14 | Steam : définitions Pre-Generated / Live-Generated, phrase sur les « efficiency gains » | **CONFIRMÉ** (citations exactes) | [Steamworks](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) | La page n'affiche aucune date : la date du 10/01/2024 vient du dossier 05, pas de cette page |

**Bilan** : aucune affirmation structurante n'a été réfutée. Quatre corrections factuelles (amendes brésiliennes, nature du piratage Ankama, dates Autriche et FTC) et trois [À VÉRIFIER] levés (Claude Max, *Thaler*, art. 99 AI Act). **Le constat central du dossier se renforce** : un abonnement Max ou Ultra est explicitement soumis aux CGU grand public non commerciales dans l'EEE. **Ce qui reste fragile** : toutes les références CJUE et Cass. citées de mémoire, les tarifs INPI/EUIPO, les principes CPC 2025, le contenu des amendements Digital Omnibus, la licence Hunyuan **v3.x**, et le dossier ne contient **aucune voix de joueur** hors de l'échantillon Steam The Finals (aucun forum, X ou YouTube consulté).

---

## Sources

**Textes et décisions (primaires)**
- https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049563368 (loi SREN 2024-449)
- https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563458 (art. 40, JONUM)
- https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563459 (art. 41, ANJ)
- https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047799533 (loi 2023-566, majorité numérique)
- https://www.cnil.fr/fr/le-cadre-national/la-loi-informatique-et-libertes (art. 45)
- https://gdpr-info.eu/art-22-gdpr/
- https://www.eu-digital-services-act.com/Digital_Services_Act_Article_15.html
- https://www.eu-digital-services-act.com/Digital_Services_Act_Article_16.html
- https://www.eu-digital-services-act.com/Digital_Services_Act_Article_17.html
- https://www.eu-digital-services-act.com/Digital_Services_Act_Article_19.html
- https://www.eu-digital-services-act.com/Digital_Services_Act_Article_28.html
- https://artificialintelligenceact.eu/article/50/
- https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm (Brésil, ECA Digital)
- https://www.copyright.gov/newsnet/2025/1060.html (US Copyright Office, Part 2)
- https://www.copyright.gov/ai/

**Licences et CGU**
- https://www.anthropic.com/legal/consumer-terms
- https://www.anthropic.com/legal/commercial-terms
- https://www.anthropic.com/legal/aup
- https://code.claude.com/docs/en/legal-and-compliance (périmètre Consumer / Commercial Terms pour Claude Code)
- https://artificialintelligenceact.eu/article/99/ (sanctions AI Act)
- https://fal.ai/terms
- https://fal.ai/models/fal-ai/hunyuan-3d/v3.1/pro/image-to-3d
- https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1/blob/main/LICENSE
- https://github.com/microsoft/TRELLIS.2
- https://www.recraft.ai/terms
- https://elevenlabs.io/terms-of-use
- https://aistudio.google.com/docs/terms
- https://huggingface.co/Tongyi-MAI/Z-Image-Turbo
- https://partner.steamgames.com/doc/gettingstarted/contentsurvey
- https://developer.apple.com/app-store/review/guidelines/

**Faits datés (Wikipedia, usage factuel uniquement)**
- https://en.wikipedia.org/wiki/Tetris_Holding,_LLC_v._Xio_Interactive,_Inc.
- https://en.wikipedia.org/wiki/Spry_Fox,_LLC_v._Lolapps,_Inc.
- https://en.wikipedia.org/wiki/Palworld
- https://en.wikipedia.org/wiki/Loot_box
- https://en.wikipedia.org/wiki/Artificial_intelligence_and_copyright
- https://en.wikipedia.org/wiki/Artificial_Intelligence_Act
- https://en.wikipedia.org/wiki/Suno_AI
- https://en.wikipedia.org/wiki/Udio
- https://en.wikipedia.org/wiki/Stop_Killing_Games
- https://en.wikipedia.org/wiki/Digital_Fairness_Act
- https://fr.wikipedia.org/wiki/Ankama
- https://fr.wikipedia.org/wiki/Dofus
- https://en.wikipedia.org/wiki/Dofus

**Voix des joueurs**
- https://steamcommunity.com/app/2073850/negativereviews/?browsefilter=toprated&l=english (The Finals, via le dossier 04)

**Outils de vérification à utiliser (non consultés)**
- https://www.tmdn.org/tmview/ ; https://data.inpi.fr ; https://worldwide.espacenet.com

**Dossiers internes recoupés**
- `docs/etude/05-tech-ia/generation-assets-ia-2026.md`, `05-tech-ia/faisabilite-mmo-solo.md`, `04-tendances/business-monetisation-2016-2026.md`, `04-tendances/projection-2026-2031-et-public-francophone.md`, `04-tendances/ia-dans-le-jeu-video-perception.md`, `01-ankama/dofus-2015-2026-touch-retro-unity.md`, `01-ankama/wakfu-2018-2026.md`
