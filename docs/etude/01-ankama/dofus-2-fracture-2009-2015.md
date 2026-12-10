# Dofus 2.0 (2009-2015) : refonte, fracture et nouvelle ère

> **Périmètre** : Dofus PC, du passage à la version 2.0 (décembre 2009) jusqu'à la refonte des métiers (2.29, juin 2015). Quelques repères avant (2008-2009) et après (fusions 2017, 1.29 « Vanilla » 2016, Dofus Rétro 2019, déclaration de Tot en 2019), parce qu'ils éclairent rétrospectivement la fracture.
> **Méthode** : recherche web FR/EN (environ 25 requêtes et 35 lectures de pages). Sources prioritaires : devblogs et annonces officielles Ankama relayés par JeuxOnLine (JOL), **critiques utilisateurs JOL** (avis de joueurs datés et notés), interviews de l'équipe (anti-bot, Tot), données chiffrées publiées par Ankama. Les médias (Engadget, Gamasutra, Millenium, Dexerto, Gamosaurus, Wikipédia) servent **uniquement aux faits** (dates, chiffres).
> **Non accessibles pendant cette session** : forum officiel Ankama (archives 2009-2015), forums jeuxvideo.com (HTTP 403), transcripts YouTube, et l'article académique de Vetel (2015) sur le décompte des joueurs, bloqué par un anti-bot. Le quota de recherches web de la session a été épuisé en cours de route. Voir « Zones d'ombre ».
> **Convention** : **[FAIT]** = chiffre ou date sourcés ; **[OPINION MAJORITAIRE]** = point qui revient dans la majorité des avis lus ; **[OPINION MINORITAIRE]** = point isolé ou contesté ; **[ESTIMATION]** = notre propre jugement d'analyste. Les avis de joueurs sont **paraphrasés** (une seule citation directe dans tout le dossier) pour rester sous les limites de reproduction.
> **Date de rédaction** : 2026-12-03.

---

## TL;DR

- **La 2.0 était une refonte technique totale** (client réécrit en ActionScript 3 / Adobe AIR, serveur réécrit, nouveau moteur graphique), lancée le 2/12/2009 sur des **serveurs neufs, personnages neufs seulement**. Le contenu, lui, n'a presque pas bougé. Les joueurs ont donc eu **le coût du changement sans la récompense**. **[FAIT]**
- **La fracture s'est vue tout de suite** : grogne sur le forum officiel, puis **migrations suspendues le 23/04/2010**. En urgence, Ankama a ramené l'ergonomie 1.29 (inventaire, chat, barre de menus) et optimisé les performances (+20 % de FPS sur les animations, fuites mémoire). **[FAIT]**
- **Frigost a sauvé la 2.0.** Les dix derniers serveurs FR ont migré le **18/06/2010**, soit **une semaine avant Frigost I (25/06/2010)**. Le contenu neuf a servi de « carotte » à la migration. Frigost II est sorti le 21/09/2010, Frigost III le 16/04/2013 (patch 2.11). **[FAIT]**
- **Le pic historique tombe en 2011, en pleine ère 2.0** : record de **216 000 connexions simultanées (2/3/2011)**, **2,5 millions de joueurs connectés par mois**, 10 millions de comptes créés dans l'année. La refonte n'a donc pas tué le jeu à court terme, elle l'a même porté. **[FAIT]**
- **Frigost a créé un vrai endgame THL, mais très élitiste.** En février 2013, seulement **0,53 %** des personnages de niveau 160-179 et **24,8 %** des 180-200 avaient battu le Glourséleste. Le donjon était quasi impensable en mono-compte. Ankama a dû baisser la difficulté (devblog du 7/2/2012). **[FAIT]**
- **Le multi-compte est le grand sujet toxique de l'ère.** Le jeu est devenu jouable de façon optimale à plusieurs comptes (4 à 8 selon les avis, chiffre non vérifié). Ankama l'a toléré et l'a **rentabilisé** (chaque compte paie un abonnement, payable en Ogrines). Le bonus d'XP de 2012 concerne en réalité les **personnages secondaires d'un même compte** (rerolls), pas le multi-boxing, et son but affiché était d'inciter à tester d'autres classes. C'est **le reproche n°1 dans les avis de joueurs**, avec les bots. **[OPINION MAJORITAIRE]**
- **Les Ogrines (2010) et la Bourse aux Kamas** ont permis de payer son abonnement avec des kamas, donc d'acheter des kamas avec des euros. Ce modèle hybride malin a financé le jeu, mais il a nourri la perception de **pay-to-win** et le farm industriel. En **novembre 2013**, la semaine d'abonnement passerait de **700 à 1 100 Ogrines** (date issue de Wikipédia, où la phrase est marquée « pertinence contestée » ; le prix de 1 100 OG la semaine est confirmé par la fiche JOL, mise à jour en 2017, sans date de changement). **[FAIT pour le prix, date non vérifiée]**
- **Les bots ont gangrené l'économie.** Lors de la campagne de 2013, Ankama a supprimé **plus de 2 millions de comptes** et en a banni **120 000 la première semaine**. Les bots ont riposté par des attaques DDoS. **[FAIT]**
- **Le Kolizéum (2.4, octobre 2011)** a remplacé les « traques » (PvP 1v1 jugé élitiste et toxique) par un PvP 3v3 consenti, classé (cote décrite comme « de type TrueSkill » dans le devblog d'août 2011, puis comme Glicko 2 dans la fiche JOL), mais **sans inter-serveur**. Ce fut une bonne idée de design, plombée par le multi-compte et des populations trop faibles par serveur. **[FAIT + ESTIMATION]**
- **L'érosion est lente, à partir de 2013** : déclin de population (Wikipédia), fusions de serveurs, puis **52 serveurs « classiques » ramenés à 12 en 2017**. Côté joueurs, on reproche la perte d'identité des classes, la complexité croissante, la perte d'entraide et un contenu « empilé ». **[FAIT + OPINION MAJORITAIRE]**
- **L'aveu final vient du fondateur.** En 2019, face au succès de Dofus Rétro (1.29), Tot reconnaît que le jeu a perdu au fil des années sa **simplicité**. Il évoque, **à titre d'hypothèse** et sans décision prise, l'idée de repartir de la 1.29 en cas de passage à la 3D (Unity). **[FAIT]**
- **La leçon pour nous** : on peut réussir une refonte technique **si elle arrive avec du contenu neuf et désirable**, si elle **préserve les réflexes du joueur** (UI, lisibilité) et **les rôles de classe**. Par ailleurs, **le multi-compte doit être tranché dès le design**, jamais laissé à l'économie.

---

## Chronologie & chiffres clés

| Date | Événement / chiffre | Type | Source |
|---|---|---|---|
| 08/10/2008 | 10 M de « joueurs », 1,5 M d'abonnés (chiffre ambigu, probablement cumulé), 150 pays, 30 % de joueurs hors francophonie | FAIT (communication Ankama) | https://dofus.jeuxonline.info/actualite/20551/quelques-chiffres-dofus |
| 03/03/2009 | Sondage officiel sur un serveur « mono-compte », débat sur la détection du multi | FAIT | https://dofus.jeuxonline.info/actualite/21979/mono-comptes-multi-comptes |
| 01/10/2009 | Plus de 500 000 abonnés actifs, 3 M de joueurs actifs mensuels, 25 M d'inscrits, abonnement à 5 €/mois, zone gratuite d'environ 10 % du jeu, environ 400 salariés, joueurs à 70 % en Europe, 15 % en Amérique du Nord et 15 % en Amérique du Sud | FAIT | https://www.gamedeveloper.com/game-platforms/interview-ankama-talks-i-dofus-i-animation-subscribers |
| 02/12/2009 | Lancement de **Dofus 2.0** : moteur AS3/Adobe AIR, client et serveur réécrits, serveurs neufs (Crocoburio, Li Crounch), personnages neufs seulement, XP et kamas doublés sur les nouveaux serveurs | FAIT | https://worthplaying.com/article/2009/12/18/news/71067-dofus-20-celebrates-successful-launch-new-content-coming-in-2010 ; https://www.engadget.com/2009-12-14-dofus-opens-their-new-version-dofus-2-0-to-simultaneous-praise.html |
| 02/12/2009 | Inquiétudes des joueurs : lag et mémoire (Flash/AIR), fin du mode fenêtré et du jeu dans le navigateur, île de Nowel retirée, peu de contenu neuf | FAIT (synthèse JOL) | https://dofus.jeuxonline.info/article/7839 |
| 25/02/2010 | Annonce des **Ogrines** (achat en euros ou en kamas ; abonnement, services, emplacements de personnage) | FAIT | https://dofus.jeuxonline.info/actualite/25928/ogrines-delorean |
| 22/04/2010 | Chiffre d'affaires d'Ankama **estimé** à environ **40 M€** par le blog GamesBrief (calcul : 570 000 abonnés × 5 € × 12 + environ 5 M€ d'autres revenus ; les 570 000 viennent d'un commentateur de mmodata.net) ; 3,5 M de personnes auraient déjà payé au moins une fois (chiffre Eurogamer jugé peu fiable par l'auteur) ; 30 M d'inscrits | ESTIMATION TIERCE (pas un chiffre publié par Ankama) | https://www.gamesbrief.com/2010/04/correction-ankama-are-making-40-million-in-revenue/ |
| 23/04/2010 | **Migrations 1.29 → 2.0 suspendues** (mécontentement) ; Ankama envisage de laisser des joueurs en 1.29 | FAIT | https://dofus.jeuxonline.info/actualite/26610/arret-temporaire-correctif-migrations |
| 07/05/2010 | Devblog Interface : retour de l'ergonomie 1.29 (inventaire en 3 parties, chat, accès directs), +20 % de FPS | FAIT | https://dofus.jeuxonline.info/actualite/26829/devblog-interface-20-nouveaux-changements |
| 21/05/2010 | Devblog : optimisations pour les vieux PC et le multi-client, serveur de test avec les personnages 1.29, sondage | FAIT | https://dofus.jeuxonline.info/actualite/26990/devblog-point-evolution-version-20 |
| 05/06/2010 | Frigost épisode 0 : île de Sakaï | FAIT | https://dofus.jeuxonline.info/actualites/extension |
| 18/06/2010 | **Migration des 10 derniers serveurs FR** (Ménalt, Maimane, Pouchecot, Silouate, Amayiro, Hyrkul, Helséphine, Kuri, Goultard, Ulette ; article JOL du 16/06/2010) ; Bourse aux Ogrines annoncée sous une semaine | FAIT | https://dofus.jeuxonline.info/actualite/27330/fin-migrations-serveurs-18-juin-prochain |
| 25/06/2010 | **Frigost I** (2.1) | FAIT | https://dofus.jeuxonline.info/actualites/extension |
| 04/07/2010 | Premier week-end de Frigost : Royalmouth battu par 21 610 personnages, Ben le Ripate par 141, Obsidiantre par 15 | FAIT | https://dofus.jeuxonline.info/actualite/27581/deux-premieres-semaines-frigost |
| 21/09/2010 | **Frigost II** (2.2) : 5 zones, 4 donjons, plus de 40 quêtes, rééquilibrage à la baisse de Frigost I | FAIT | https://dofus.jeuxonline.info/actualite/28439/dofus-220-frigost-ii |
| 17/11/2010 puis 21/01/2011 | Annonce des classes Roublard et Zobal (Inside Ankama, 17/11/2010), puis présentation de la « première Zobalerie » (21/01/2011) | FAIT | https://dofus.jeuxonline.info/actualites/extension |
| 02/03/2011 | **Record de 216 000 connexions simultanées** | FAIT | https://fr.wikipedia.org/wiki/Dofus |
| 05/07/2011 | Vulkania (île estivale temporaire) | FAIT | https://dofus.jeuxonline.info/actualites/extension |
| 29/08/2011 | Devblog Kolizéum (3v3 uniquement, cote « plus proche de TrueSkill que de Glicko » selon le devblog, pas d'inter-serveur « avant plusieurs années », fin des traques, Kolizétons : 1 jeton max par jour selon la meilleure cote de la veille) | FAIT | https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum |
| 11/09/2011 | 2 M de joueurs actifs par mois en francophonie, environ 500 000 abonnés, 3 M de joueurs dans le monde, environ 20 % de filles, cœur de cible 15-17 ans | FAIT (communication Ankama relayée) | https://www.krozmotion.com/en/2011/09/dofus-vs-world-of-warcraft-the-battle-for-popularity-in-france |
| 18/10/2011 | **Mise à jour 2.4 : Kolizéum** | FAIT | https://fr.wikipedia.org/wiki/Dofus |
| 28/12/2011 | **Année record** : 2,5 M de joueurs connectés par mois, 50 M de comptes depuis 2004, dont 10 M créés en 2011 | FAIT | https://dofus.jeuxonline.info/actualite/33902/2011-annee-record-dofus |
| 07/02/2012 | Devblog « Accessibilité de Frigost » : trop peu de vainqueurs des colosses, baisse de difficulté, problème de recherche de groupe pour les mono-comptes | FAIT | https://dofus.jeuxonline.info/actualite/34332/devblog-accessibilite-frigost |
| 21/02/2012 | Bonus d'XP pour les personnages secondaires d'un même compte et même serveur (x2 à x4 selon le nombre de personnages de niveau supérieur, plafond +300 %, hors serveur Héroïque) ; but affiché : tester d'autres classes | FAIT | https://dofus.jeuxonline.info/actualite/34511/devblog-bonus-experience-personnages-secondaires |
| 07/03/2013 | Chiffres de Frigost (février 2012 → février 2013) : +138 % d'accès à l'île ; Glours battu par 0,53 % des 160-179, 24,79 % des 180-200 et 67,89 % des niveaux 200 ; Eniripsa première classe parmi les 200 de Frigost | FAIT | https://dofus.jeuxonline.info/actualite/39238/devblog-chiffres-frigost-an-apres |
| 16/04/2013 | **Frigost III** (2.11). Date déduite de l'article anniversaire Gamosaurus du 16/04/2023 (« il y a 10 ans, jour pour jour ») | FAIT (source unique) | https://www.gamosaurus.com/?p=173074 |
| 25/06/2013 | 2.13 : Guerre des guildes / alliances, prismes, AvA | FAIT | https://fr.wikipedia.org/wiki/Dofus |
| 07/08/2013 | Campagne anti-bot : plus de 2 M de comptes supprimés, 120 000 bannis la 1re semaine, -65 à 70 % de bots en zone gratuite aux heures de pointe, DDoS en représailles | FAIT | https://www.millenium.org/news/128363.html |
| 05/11/2013 | Semaine d'abonnement : 700 → **1 100 Ogrines** (phrase marquée « pertinence contestée » sur Wikipédia ; prix de 1 100 OG, ou 1 000 OG en cas de réabonnement anticipé, confirmé par la fiche JOL sans date de changement) | FAIT probable (date non vérifiée) | https://fr.wikipedia.org/wiki/Dofus |
| 10/12/2013 | Bêta 2.17 : compagnons | FAIT | https://fr.wikipedia.org/wiki/Dofus |
| À partir de 2013 | Déclin de population, fusions de serveurs 2.0 (dates exactes non trouvées) | FAIT (non détaillé) | https://fr.wikipedia.org/wiki/Dofus |
| 08/09/2014 | 10 ans : « plus de 2,5 millions de joueurs actifs » par mois dans 150 pays « selon ses créateurs » ; serveur Épique (Ombre, mort définitive) lancé début septembre 2014 | FAIT (revendication) | https://dofus.jeuxonline.info/actualite/45666/dix-ans-dofus |
| 23/06/2015 | 2.29 : refonte des métiers (niveau max passé de 100 à 200) | FAIT | https://fr.wikipedia.org/wiki/Dofus ; https://www.millenium.org/guide/344691.html |
| 25/10/2016 | 1.29 ouverte à tous les abonnés (Eratz, Henual) après des « demandes incessantes » | FAIT | https://www.millenium.org/dofus/accueil/actualites/le-retour-de-la-1-29-sur-dofus-ankama-nostalrius-1-29-vanilla-150189 |
| 26/09 → 10/10/2017 | Fusions : 52 serveurs « classiques » au 1er mai 2017 (hors Ombre et Oto Mustam) → 12 ; dernières vagues les 26/09, 03/10 et 10/10/2017 | FAIT | https://dofus.jeuxonline.info/actualite/53332/fusion-serveurs-francais-c-fin |
| 06/08/2019 | Annonce de Dofus Rétro (1.29 figée), pour « combler une demande récurrente des joueurs » et après une faille de duplication d'objets présente depuis des années sur Eratz et Henual (serveurs restaurés aux données du 14 juillet) | FAIT | https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129 |
| Début octobre 2019 (article Dexerto mis à jour le 03/10/2019) | Tot : le jeu a perdu sa simplicité ; hypothèse (non décidée) : repartir de la 1.29 irait « bien plus vite » en cas de passage à la 3D | FAIT | https://www.dexerto.fr/jeux-video/dofus-unity-tot-avoue-defauts-2-0-repartir-bases-1-29-1093694/ |

> **Courbe de population** : aucune série temporelle publique fiable n'a été trouvée (pas de SteamCharts, Dofus n'étant pas sur Steam à l'époque). Ce qu'on peut reconstituer : environ 500 000 abonnés et 3 M de joueurs actifs mensuels en 2009, un **pic en 2011** (216 000 connexions simultanées, 2,5 M par mois), un **plateau déclaré en 2014** (« plus de 2,5 M actifs », revendication marketing à prendre avec prudence), un **déclin à partir de 2013** (fusions), puis **12 serveurs FR classiques en 2017**. En 2022, un serveur typique compte entre **1 000 et 4 000 joueurs simultanés** sur une journée (https://www.gamosaurus.com/?p=118801).

---

## Analyse détaillée

### Époque A : la bascule 2.0 (décembre 2009 → juin 2010)

**Contexte & chiffres.** Juste avant la 2.0, Dofus est au sommet de son modèle d'origine : plus de 500 000 abonnés actifs, 3 M de joueurs actifs mensuels, un abonnement à 5 € et une zone gratuite d'environ 10 % du jeu (Gamasutra, octobre 2009). La 2.0 est présentée comme une **réécriture complète** du client, du serveur et du moteur, avec en plus la promesse d'add-ons et de mods créés par les joueurs (Gamasutra). Elle arrive sur deux serveurs neufs, sans migration des personnages au départ, avec XP et kamas doublés pour accélérer le démarrage (Engadget, Worthplaying). Dans le même temps, la 1.29 sort en parallèle et continue de recevoir des patchs (1.29.1). Ankama maintient donc **deux jeux en même temps**.

**Pourquoi ça a coincé :**
1. **Le coût du changement sans contenu neuf.** JOL relève, le jour même, la déception face à l'absence de Frigost au lancement et au retrait de l'île de Nowel. La 2.0 apporte de nouveaux graphismes, mais peu à faire en plus. **[FAIT]** https://dofus.jeuxonline.info/article/7839
2. **Les performances.** AIR et Flash étaient gourmands : lag, fuites de mémoire et fin du mode fenêtré, alors que **le public de Dofus jouait sur des PC modestes et en multi-client**. Ankama en a fait sa « priorité absolue » en mai 2010 (sprites allégés, anti-aliasing désactivable, optimisation multi-client). **[FAIT]** https://dofus.jeuxonline.info/actualite/26990/devblog-point-evolution-version-20
3. **L'ergonomie cassée.** La 2.0 a déplacé la mémoire musculaire des joueurs : chat avec moins de lignes et des onglets complexes, boutons de menu supprimés, deux fenêtres à ouvrir pour s'équiper, émotes séparées. Ankama a dû **réintroduire l'organisation 1.29** (inventaire en trois parties, boutons de menu directs) et **un « mode 1.29 » activé par défaut pour le chat**. **[FAIT]** https://dofus.jeuxonline.info/actualite/26829/devblog-interface-20-nouveaux-changements
4. **L'ambiance.** Une partie des joueurs estime que le nouveau rendu a « brisé » l'ambiance d'origine ; pour la plupart, selon la synthèse Millenium de 2019, cela n'a rien changé. Plus tard, un avis utilisateur de 2013 jugera les graphismes trop parfaits malgré leur beauté, c'est-à-dire un rendu plus propre mais moins de charme. **[OPINION MINORITAIRE mais persistante]** https://www.millenium.org/guide/344691.html ; https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
5. **La migration forcée.** Les migrations sont suspendues le 23/04/2010, officiellement pour améliorer graphismes, performances globales et ergonomie ; des maisons ont aussi mal migré. BillFR (Ankama) promet qu'aucune perte d'inventaire ne sera à déplorer, et Manu (Ankama) poste un message d'apaisement sur le forum officiel en évoquant l'idée, à l'étude, de laisser certains joueurs en 1.29. L'article JOL compte 376 réactions. **[FAIT]** https://dofus.jeuxonline.info/actualite/26610/arret-temporaire-correctif-migrations

**Pourquoi ça a fini par passer :**
- **Écoute rapide et visible.** En cinq semaines, Ankama publie deux devblogs, un serveur de test qui accueille les personnages 1.29 et un sondage. **[FAIT]**
- **Le contenu comme levier.** Sakaï (Frigost épisode 0) sort le 5 juin, la migration le 18 juin et Frigost I le 25 juin. JOL note que la communauté 1.29 « trépignait » de migrer pour accéder au contenu de Sakaï. **[FAIT]** https://dofus.jeuxonline.info/actualite/27330/fin-migrations-serveurs-18-juin-prochain
- **La continuité préservée.** Personnages, succès et XP sont conservés (Gamasutra) : le joueur ne perd pas son investissement. **[FAIT]**

**Tableau des piliers, époque A** (notes /10 = [ESTIMATION] d'analyste à partir des sources ci-dessus)

| Pilier | Note | Tire vers le HAUT | Tire vers le BAS |
|---|---|---|---|
| DA & graphismes | 7 | Nouveau rendu plus fin, animations, style manga revendiqué | Ambiance 1.29 perçue comme perdue ; Bonta et Brâkmar jamais retouchées (rendu incohérent) |
| Level design & monde | 6 | Même monde, conservé | Rien de neuf au lancement, île de Nowel retirée |
| Game design global | 6 | Base tactique intacte | Aucun gain de gameplay pour justifier la rupture |
| Mécaniques cœur | 7 | Combat au tour par tour inchangé, sélection « par case » ajoutée | IA des monstres en chantier (sondage « Donnez votre avis sur l'IA en 2.0 ») |
| Équilibrage | 6 | Stable | Effets de bord de la conversion |
| Contenu | 3 | Promesse de Frigost | Lancement quasi sans contenu |
| Progression & endgame | 5 | Personnages conservés | Personnages neufs seulement au début |
| Histoire & narration | 5 | Bandes-son des albums Ankama (*L'Âme des Douze*, 02/12/2009) | Pas de narration nouvelle |
| Univers & identité | 8 | Le Krosmoz, univers fort et transmédia | Identité visuelle 1.29 diluée |
| Technique & performance | 3 | Moteur réécrit, base de travail saine | Lag, fuites mémoire, fin du mode fenêtré, multi-client pénible |
| Audio & musique | 7 | OST orchestrale | Son lié à l'updater pendant la bêta |
| Économie & monétisation | 6 | Ogrines annoncées, modèle hybride flexible | Confusion autour des Ogrines |
| Social & guildes | 6 | Communautés existantes | Serveurs coupés en deux (1.29 et 2.0, personnages séparés) |
| Gestion live & com | 7 | Devblogs, sondages, test, recul assumé | Calendrier de migration imposé puis retiré |
| Onboarding | 6 | Tutoriel refait | Fin du jeu dans le navigateur (barrière d'entrée) |
| Business & timing | 5 | Lancement avant Noël, XP doublée | Sortie sans contenu, double maintenance 1.29 et 2.0 |

**Voix des joueurs (époque A)**
- *JOL, synthèse communautaire du 02/12/2009* : l'inquiétude porte sur le lag, la mémoire et les bugs, la déception sur l'absence de contenu et le flou autour des Ogrines. L'article conseille même d'attendre trois à quatre jours avant de jouer. https://dofus.jeuxonline.info/article/7839
- *Forum officiel (via JOL, 23/04/2010)* : la grogne est assez forte pour que le studio suspende les migrations et évoque le maintien en 1.29. Les messages eux-mêmes n'étaient pas accessibles. https://dofus.jeuxonline.info/actualite/26610/arret-temporaire-correctif-migrations
- *Forum officiel (via devblog du 07/05/2010)* : les recensements de joueurs listent précisément les irritants d'interface, et Ankama les corrige un par un. Signe que **la plainte était ergonomique avant d'être esthétique**. https://dofus.jeuxonline.info/actualite/26829/devblog-interface-20-nouveaux-changements

---

### Époque B : l'âge d'or Frigost (mi-2010 → 2012)

**Contexte & chiffres.** Frigost arrive en épisodes : 0 (Sakaï) en juin 2010, I le 25/06/2010, II le 21/09/2010, III le 16/04/2013. L'extension est gratuite pour les abonnés. Suivent la classe Zobal (début 2011), Vulkania (île estivale, juillet 2011), le Kolizéum (octobre 2011) et le Steamer (classe ajoutée dans l'ère 2.x ; date non vérifiée ici). **2011 est l'année record** : 216 000 connexions simultanées (Wikipédia), 2,5 M de joueurs connectés par mois et 10 M de comptes créés (JOL, 28/12/2011). En 2010, un blog spécialisé (GamesBrief) **estime** le chiffre d'affaires d'Ankama à environ 40 M€ à partir d'un nombre d'abonnés lui-même estimé ; ce n'est pas un chiffre publié par Ankama.

**Pourquoi ça a marché :**
1. **Du contenu de haut niveau enfin à la hauteur.** Frigost apporte un vrai endgame THL (niveaux 170-199) : stratégies de boss exigeantes, plus de 50 objets par épisode, des maisons, des familiers uniques. Au premier week-end, seulement 15 personnages battent l'Obsidiantre. **La difficulté devient un événement communautaire.** **[FAIT]** https://dofus.jeuxonline.info/actualite/27581/deux-premieres-semaines-frigost
2. **Un rythme épisodique soutenu.** Il ne s'écoule qu'environ trois mois entre Frigost I et II, avec des événements saisonniers entre les deux (Foire du Trool, Agence Touriste, Halouine, Vulkania). **[FAIT]** https://dofus.jeuxonline.info/actualites/extension
3. **Un ajustement rapide.** Frigost II rééquilibre Frigost I à la baisse : dégâts des boss réduits, XP et kamas augmentés, recettes de clés simplifiées. **[FAIT]** https://dofus.jeuxonline.info/actualite/28439/dofus-220-frigost-ii
4. **La monétisation hybride des Ogrines.** Le joueur sans carte bancaire (cœur de cible de 15-17 ans) peut s'abonner en kamas via la Bourse aux Kamas, et le joueur aisé peut convertir ses euros en kamas. Les Ogrines obtenues sur la BaK sont liées au compte pour éviter la spéculation. **C'est un modèle de type « PLEX » qui a élargi la base payante.** **[FAIT + ESTIMATION]** https://dofus.jeuxonline.info/article/8190/ogrines
5. **Le Kolizéum, un PvP consenti et classé.** Il remplace les traques, jugées élitistes (les personnages faibles en étaient exclus), difficiles à équilibrer en 1v1 et génératrices de frustration entre agresseurs et victimes. Il offre aussi une **voie de progression alternative** (XP, quelques kamas, et un Kolizéton par jour au maximum, indexé sur la meilleure cote de la veille et non sur le nombre de victoires, ce qui limite le farm) : un excellent principe de design. Le devblog précise que l'XP y sera sans doute inférieure à celle du PvM. **[FAIT]** https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum

**Ce qui a déjà commencé à pourrir :**
1. **Un endgame taillé pour le multi-compte.** Ankama le reconnaît en février 2012 : très peu de joueurs battent les colosses, une partie du public ne passe pas le Korriandre, et **la recherche de groupe reste un vrai problème pour les mono-comptes**. Frigost III risquait d'être réservé à une infime minorité. **[FAIT]** https://dofus.jeuxonline.info/actualite/34332/devblog-accessibilite-frigost
2. **Une méta resserrée.** En 2013, **cinq classes (un tiers du roster) représentent plus de la moitié des niveaux 200 sur Frigost** (les cinq classes ne sont nommées que dans un graphique). L'Eniripsa est la classe la plus jouée parmi les 200 de Frigost **[FAIT]** ; l'explication « car obligatoire en soin » est notre interprétation **[ESTIMATION]**. L'affirmation selon laquelle Ankama constaterait que les joueurs choisissent tous les mêmes équipements n'a pas été retrouvée dans l'article **(non vérifié)**. https://dofus.jeuxonline.info/actualite/39238/devblog-chiffres-frigost-an-apres
3. **Le multi-compte laissé en zone grise.** Le bonus d'XP des personnages secondaires (février 2012) est réservé aux personnages d'un **même compte et d'un même serveur** ; son but affiché est d'inciter à tester d'autres classes, pas d'aider le mono-compte. Il accélère les rerolls mais ne règle pas le besoin d'une équipe complète en combat, que le multi-compte continue de combler. Le Kolizéum, lui, est **sans inter-serveur** : sur des serveurs qui se vident, les files d'attente s'allongent. **[FAIT + ESTIMATION]** https://dofus.jeuxonline.info/actualite/34511/devblog-bonus-experience-personnages-secondaires
4. **Les bots.** Ils occupent les zones gratuites et bloquent les nouveaux venus, tandis que le gold-farming entretient la vente de kamas ; l'ampleur est connue par la campagne de 2013 (Millenium). L'affirmation « dès 2011, JOL relaie des rappels à l'ordre » n'a pas de source précise **(non vérifié)**. **[FAIT pour 2013]** https://www.millenium.org/news/128363.html

**Tableau des piliers, époque B** ([ESTIMATION])

| Pilier | Note | HAUT | BAS |
|---|---|---|---|
| DA & graphismes | 8 | Frigost, île magnifique, rendu 2.0 maîtrisé | Décalage avec les vieilles zones non refaites |
| Level design & monde | 8 | Île en épisodes, villages, donjons signature (Korriandre, Kolosso, Glours) | Zones pré-Frigost délaissées (d'où le bonus d'XP pour les « faire revivre ») |
| Game design global | 7 | Kolizéum comme voie de progression alternative | Design pensé pour des équipes de 4 à 8 |
| Mécaniques cœur | 9 | Boss à mécaniques, nouvelles caractéristiques de retrait et d'esquive PA/PM | Fatigue du « dopeul » et du farm répétitif |
| Équilibrage | 5 | Patchs correctifs rapides | Méta à 5 classes, Eniripsa obligatoire, Cra jugé trop fort (avis de 2011) |
| Contenu | 9 | Rythme épisodique plus saisonniers | Frigost III attendu environ deux ans et demi après Frigost II (09/2010 → 04/2013) |
| Progression & endgame | 8 | Vrai endgame THL et objectifs de prestige | Élitisme : le Glours est quasi réservé au top |
| Histoire & narration | 6 | Quêtes de Frigost (plus de 40 par épisode) | Narration secondaire face au farm |
| Univers & identité | 9 | Krosmoz transmédia (série Wakfu à plus d'un million de téléspectateurs (non vérifié), mangas) | — |
| Technique & performance | 6 | Fuites mémoire corrigées | Restes AIR, DDoS |
| Audio & musique | 8 | Albums OST 2010-2011 (*Origines*, *Lux Æterna*, *Ignem Inferni*, *Deus Iræ*) | — |
| Économie & monétisation | 6 | Ogrines et BaK (s'abonner en kamas) | Les euros achètent des kamas, procès en pay-to-win, gold-farming |
| Social & guildes | 7 | Kolizéum en file solo, guildes, Goultarminator | Le multi-compte remplace les amis |
| Gestion live & com | 8 | Devblogs transparents avec des données chiffrées | — |
| Onboarding | 5 | Zone gratuite | Zones gratuites envahies par les bots |
| Business & timing | 9 | Pic historique 2011 | — |

**Voix des joueurs (époque B)**
- *Critique utilisateur JOL, 22/12/2011 (5/10)* : selon ce joueur, le studio a **favorisé le multi-compte pour des raisons de revenus**. Il cite aussi des classes (Cra) trop fortes pendant que d'autres déclinent, une communauté devenue immature, les Ogrines et un changement de version bogué. https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- *Forum jeuxvideo.com (2012, via extraits de recherche)* : des joueurs soupçonnent les revenus en kamas « trop faciles » d'être nourris par les bots, et d'autres expliquent que la vraie difficulté n'est pas de gagner des kamas mais de bien les dépenser. Les pages du forum sont restées inaccessibles (403), ce point n'a donc pas été vérifié en détail.
- *Devblog Ankama (synthèse des retours du forum, 07/02/2012)* : les mono-comptes signalent qu'ils n'arrivent pas à monter des groupes pour Frigost, et Ankama reconnaît le problème sans solution immédiate. https://dofus.jeuxonline.info/actualite/34332/devblog-accessibilite-frigost

---

### Époque C : maturité, érosion et économie sous tension (2013 → 2015)

**Contexte & chiffres.** Frigost III sort le 16/04/2013 (2.11), assorti d'une règle de verrouillage : il faut avoir battu les donjons au moins une fois pour équiper les nouvelles panoplies. La 2.13 (25/06/2013) ajoute les alliances et l'AvA (prismes, territoires), la 2.15 l'île de Kartonpath (septembre 2013), la 2.17 les compagnons (décembre 2013, une réponse PvE directe au manque de groupe). Viennent ensuite le Xélorium (septembre 2014), le serveur Épique Ombre à mort définitive (septembre 2014), puis la refonte des métiers en 2.29 (juin 2015). En parallèle : grande campagne anti-bot (août 2013), hausse du prix de la semaine en Ogrines de 700 à 1 100 (novembre 2013 selon Wikipédia, date non vérifiée), déclin de population et premières fusions (Wikipédia, dates non détaillées).

**Pourquoi des joueurs sont partis** (consolidé à partir des avis et des données) :
1. **Le multi-compte comme norme.** Un joueur seul ne peut plus suivre. Des avis de 2013 et 2014 décrivent des joueurs à quatre comptes ou plus et un jeu qui pousse à créer des comptes secondaires faute d'options solo, ce qui **réduit les interactions sociales**. **[OPINION MAJORITAIRE]** https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
2. **Les bots et l'économie.** Les ressources sont farmées par des bots, les prix s'effondrent sur les ressources et le métier de récolteur perd son sens. Ankama supprime plus de 2 M de comptes en 2013 (le chiffre donne l'échelle du problème). **[FAIT + OPINION MAJORITAIRE]** https://www.millenium.org/news/128363.html
3. **Le pay-to-win perçu.** Avec euros → Ogrines → kamas → équipement, un avis de 2014 décrit le jeu comme une machine à argent. **[OPINION MAJORITAIRE parmi les avis négatifs]**
4. **La perte d'identité des classes.** Un avis d'octobre 2013 juge que les classes n'ont plus de spécialisation claire (dégâts, entrave, soutien). Le guide Millenium (septembre 2019, donc bilan cumulé jusqu'en 2019 et non photographie de 2013) confirme que **8 des 12 classes d'origine ont été refondues** (Iop, Ecaflip, Féca, Xélor, Sadida, Eniripsa, Osamodas, Sacrieur) et que 6 classes ont été ajoutées depuis la 1.29. Il indique aussi que « le nombre de sorts de classe passe de 44 à 21 », formulation ambiguë dont le périmètre n'est pas précisé **(non vérifié)**. **[FAIT + OPINION MAJORITAIRE]** https://www.millenium.org/guide/344691.html
5. **L'empilement des systèmes.** Succès, Almanax, chasses aux trésors, idoles, trophées, compagnons, AvA, plus de 9 000 objets : la courbe d'apprentissage devient écrasante et l'entraide s'érode. Un avis de 2013 regrette que l'entraide ne soit plus ce qu'elle était. Tot, en 2019, met des mots sur le phénomène. **[FAIT + OPINION MAJORITAIRE]**
6. **Le PvM sacrifié au PvP/AvA** (avis d'octobre 2013) et des **bas niveaux mal calibrés** (PV des monstres trop élevés), si bien qu'on monte ses personnages secondaires avec des mules. **[OPINION MINORITAIRE à confirmer]**
7. **Un support et une modération jugés absents.** Un avis satirique de janvier 2014 décrit un MMO « hanté », sans maître de jeu ni support. **[OPINION, fréquente dans les avis négatifs]**

**Pourquoi d'autres sont restés :**
- **Le combat tactique reste unique** sur le marché francophone : addictif, très riche en classes, avec la quête des Dofus comme fil rouge de long terme. Des avis de 2015-2016 parlent d'un des meilleurs jeux en ligne et d'un univers immense. **[OPINION MAJORITAIRE parmi les avis positifs]** https://dofus.jeuxonline.info/critiques/DOFUS/tri/positives
- **Les guildes et alliances** : un avis de 2016 insiste sur le fait que le jeu se vit à plusieurs, et cite le Kolizéum et les combats d'alliances. **[OPINION]**
- **Le capital investi** : des années de personnages, d'équipement et de maisons, ce qui rend le départ coûteux (coût d'abandon). **[ESTIMATION]**
- **La diversification des serveurs** (Héroïque, Épique Ombre) donne aux vétérans un nouveau défi sans tout reconstruire. **[FAIT]**

**Tableau des piliers, époque C** ([ESTIMATION])

| Pilier | Note | HAUT | BAS |
|---|---|---|---|
| DA & graphismes | 7 | Zones neuves soignées | Rendu « trop parfait », vieilles zones incohérentes, passage au 16:9 tardif (2.36) |
| Level design & monde | 7 | Kartonpath, Xélorium, dimensions | Monde fragmenté par la téléportation, déplacements devenus inutiles |
| Game design global | 5 | Compagnons, AvA | Systèmes empilés, perte de simplicité |
| Mécaniques cœur | 7 | Le combat tactique reste excellent | Refontes successives qui cassent les habitudes |
| Équilibrage | 4 | Corrections fréquentes | Classes sans rôle, PvP déséquilibré, mono-compte contre multi-compte |
| Contenu | 7 | Volume important | « Plus de contenu que les joueurs ne peuvent absorber » (avis de 2013) |
| Progression & endgame | 6 | Frigost III, Xélorium, Épique | Verrouillage, farm répétitif, montée en niveau rapide qui dévalue l'effort |
| Histoire & narration | 6 | Lore Krosmoz | Peu mise en avant |
| Univers & identité | 8 | Transmédia (film *Dofus Livre 1 : Julith* annoncé) | Identité de gameplay diluée |
| Technique & performance | 6 | Client stable | DDoS, client AIR vieillissant |
| Audio & musique | 7 | — | Album *Requiem Sempiternam* prévu en 2012 mais jamais sorti (non vérifié) |
| Économie & monétisation | 4 | BaK stable | Bots, pay-to-win perçu, hausse du prix en Ogrines |
| Social & guildes | 5 | AvA, alliances | Multi-compte, perte d'entraide, toxicité |
| Gestion live & com | 5 | Campagne anti-bot chiffrée | Support jugé absent |
| Onboarding | 4 | — | Mur de systèmes, bas niveaux mal calibrés |
| Business & timing | 6 | Marque forte, plateau revendiqué de 2,5 M par mois | Déclin, fusions |

**Voix des joueurs (époque C)**
- *Critique JOL, 28/10/2013* : des classes sans spécialisation, une progression simplifiée et répétitive (succès, montée de niveau trop rapide), des mises à jour qui privilégient le PvP et l'AvA, le multi-compte comme gros point noir, une entraide en recul. https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- *Critique JOL, 02/11/2013 (5/10)* : un contenu qui grossit alors que la population stagne, des soucis d'équilibrage des classes et de finition du contenu. Les détails « graphismes trop lisses » et « farm de dopeuls lassant » n'ont pas pu être reconfirmés lors de la vérification **(non vérifié)**. https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- *Critique JOL, 13/06/2014 (4/10)* : des joueurs à quatre comptes ou plus, des bots partout sur la récolte, et l'achat de monnaie en euros vécu comme du pay-to-win. https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- *Critique JOL, 24/01/2014 (3/10)* : texte satirique sur un studio et un support « fantômes » et la triche. https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- *Critiques JOL de 2015-2016 (7 à 10/10)* : un tour par tour addictif, une immense variété de classes, un univers vaste, et un jeu qui se vit en guilde. https://dofus.jeuxonline.info/critiques/DOFUS/tri/positives
- Contexte : la note moyenne utilisateur JOL est de **8,14/10 sur 3 535 notes (223 critiques rédigées)**, toutes périodes confondues. Les avis négatifs se concentrent sur la gestion et l'économie, presque jamais sur le combat lui-même.

---

### Rétrospective : ce que 1.29 contre 2.x révèle (2016-2019)

- La 1.29 est rouverte à tous les abonnés en **octobre 2016**, après des « demandes incessantes » de la communauté (Millenium). Dofus Rétro est annoncé en **août 2019** comme réponse à une demande récurrente des joueurs.
- **Ce que les nostalgiques retrouvent dans la 1.29** (synthèse Millenium, 20/09/2019) : des rôles de classe nets, des Dofus obtenus par le drop (avec des bonus moindres), des HDV limités par cité (économie locale), pas de Havre-Sac donc pas de zaap de poche (« Il fallait marcher, longtemps »), moins de systèmes. **Ce qu'ils perdent** : contenu, confort, objets.
- **Le diagnostic du fondateur.** Tot (début octobre 2019), à propos de ce que le jeu a perdu au fil des années : « Ce quelque chose, c'est la simplicité. » Une semaine après le lancement de Rétro, il juge la fréquentation « vraiment incroyable » et annonce qu'une équipe sera dédiée au projet. Il émet l'**hypothèse**, sans décision, qu'en cas de passage à la 3D on irait « bien plus vite » en partant de la 1.29, avec une réintroduction progressive des mises à jour. https://www.dexerto.fr/jeux-video/dofus-unity-tot-avoue-defauts-2-0-repartir-bases-1-29-1093694/
- **Nuance** : l'attrait de la 1.29 tient en partie à la nostalgie et à la remise à zéro de l'économie (serveur neuf, tout le monde part à égalité). Les serveurs 1.29 historiques, eux, ont subi une faille de duplication d'objets pendant des années. **[FAIT]** https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129

---

## Patterns transversaux

1. **Une refonte technique sans contenu est perçue comme une perte nette.** Les joueurs ne « voient » pas un moteur réécrit, ils voient des repères déplacés et des performances dégradées. La 2.0 ne devient acceptable qu'**avec Frigost**. Règle : *ne jamais livrer de rupture sans récompense immédiate*.
2. **La mémoire musculaire vaut plus que la beauté.** Les premières concessions d'Ankama portent sur l'**ergonomie** (chat, inventaire, raccourcis), pas sur le style graphique.
3. **Le pic d'un MMO arrive souvent juste après une grosse extension désirable, pas au lancement de la nouvelle technologie** (2011, l'année post-Frigost).
4. **La difficulté d'élite crée du prestige mais fracture la population.** Le Glours, battu par 0,5 % des 160-179, est un motif de fierté pour le haut du panier et un mur pour les autres. Ankama a dû nerfer (2010, puis 2012), ce qui a ensuite été vécu comme une « mise en facilité » (avis de 2018, source non retrouvée, non vérifié).
5. **Le multi-compte est une drogue économique pour le studio** (un joueur paie plusieurs abonnements ; aucune donnée publique sur le nombre moyen de comptes par joueur) **et un poison social pour le jeu** : moins de besoin des autres, méta d'équipe solo, PvP déséquilibré, mono-comptes laissés pour compte. Chaque mesure à moitié (bonus d'XP intra-compte, serveurs mono tardifs) arrive trop tard.
6. **Une monnaie premium échangeable contre la monnaie du jeu, c'est une épée à double tranchant.** Elle donne l'accès aux mineurs et aux non-payants, mais elle légitime « argent réel → puissance » et rend le farm (bots) rentable.
7. **Les bots sont un problème de design autant que de modération.** Récolte libre, ressources échangeables, zone gratuite : tout cela forme un terrain idéal. Deux millions de comptes supprimés montrent l'échelle.
8. **Pas d'inter-serveur, donc mort lente des fonctions de matchmaking.** Le Kolizéum sans cross-server dépend de la population de chaque serveur. Quand la population baisse, les fusions massives de 2017 (52 → 12) deviennent la seule issue.
9. **La complexité s'accumule, la simplicité ne revient jamais d'elle-même.** Chaque mise à jour ajoute un système (succès, idoles, compagnons, AvA, Almanax, dimensions). Au bout de cinq ans, le jeu n'est plus apprenable par un nouveau. Le succès de Rétro est la preuve inverse.
10. **L'identité des classes est sacrée.** Les refontes qui homogénéisent les rôles (8 classes d'origine sur 12 refondues entre la 1.29 et 2019) sont vécues comme une perte de « personnalité ».
11. **Le transmédia porte la marque mais ne retient pas les joueurs.** Série Wakfu, mangas et albums donnent une aura énorme, mais les départs se jouent sur l'économie et le social.

---

## Leçons concrètes pour notre tactical MMORPG

### À faire
- **Trancher le multi-compte dès le jour 1.** Soit on l'interdit techniquement (un personnage actif par joueur), soit on l'**intègre en design** avec une seule personne qui contrôle une escouade dans un même client, et un équilibrage pensé pour ça. **Jamais de zone grise.** Notre variante : *un joueur = un héros + des compagnons IA* (les compagnons 2.17 sont arrivés quatre ans trop tard chez Dofus), et tout l'endgame difficile est **faisable en solo avec compagnons comme en groupe humain**, le groupe humain apportant un **bonus social** (loot, cosmétiques) plutôt qu'une nécessité.
- **Matchmaking et PvP inter-serveurs, ou un serveur unique (méga-shard).** Un Kolizéum sans cross-server meurt avec la population. Pour un dev solo, un **monde unique avec des instances** évite les fusions.
- **Garder des rôles de classe nets et assumés** (dégâts, entrave, soin, placement, invocation). Faire varier les builds par **variantes de sorts** plutôt qu'en lissant les classes.
- **Prévoir un budget de simplicité.** Chaque nouveau système doit en remplacer ou en fusionner un ancien. Viser un jeu **apprenable en une soirée, maîtrisable en un an** (« easy to play, hard to master » revient dans les avis positifs).
- **Rendre l'endgame d'élite visible et prestigieux, avec une échelle de difficulté** (comme les idoles et modificateurs que Dofus ajoutera plus tard) au lieu de nerfer le contenu de base. Le top garde son défi, la masse a une marche accessible.
- **Publier des données en devblog** (taux de complétion des boss, répartition des classes). C'est l'une des meilleures pratiques d'Ankama : cela crédibilise les rééquilibrages.
- **Livrer en épisodes** (0, I, II, III) avec un rythme court (environ trois mois) et des îles saisonnières temporaires (Vulkania, Nowel). C'est très adapté à une production par agents : petites tranches régulières.
- **Monétisation sans puissance.** Abonnement et cosmétiques. Si on crée une monnaie premium, **elle ne doit jamais s'échanger contre la monnaie du jeu ni contre de la puissance**. Le « s'abonner en jouant » peut passer par un **pass gagnable en jouant** non échangeable.
- **Une économie anti-bot par design** : ressources liées au personnage pour les composants clés, récolte instanciée ou à rendement décroissant, HDV régionaux (une leçon de la 1.29) pour une économie locale qui a du sens.
- **Pour toute refonte majeure : migration volontaire, personnages conservés, mode « classique » de l'interface et contenu neuf livré en même temps.**

### À éviter
- Une rupture visuelle ou d'interface **sans contenu neuf**.
- Des serveurs coupés en deux, avec des listes de personnages séparées.
- Un endgame qui exige une **équipe complète synchronisée** pour avancer (sinon le multi-compte devient obligatoire).
- Les bonus qui **récompensent la multiplication des comptes** ou des personnages au détriment du lien social.
- Une monnaie premium convertible en monnaie du jeu (pay-to-win perçu, rentabilité du bot-farming).
- Les refontes qui **rabotent** les classes, et l'empilement de systèmes « parce qu'il faut du contenu ».
- Un PvP 1v1 non consenti en monde ouvert pour des joueurs de niveaux hétérogènes (le précédent des traques).
- Un client lourd. **Le public d'un tactical MMO joue sur des machines modestes et lance souvent plusieurs fenêtres** : performance et légèreté (web, WebGL ou client natif léger) sont des piliers, pas des options.

### Idées à voler
- **Les épisodes d'île** avec un « épisode 0 » narratif gratuit qui prépare l'extension (Sakaï).
- **Le Kolizéum en file solo** : XP et monnaie dédiée plafonnée (1 Kolizéton par jour selon la cote), récompenses à paliers de cote (le montilier Kramkram exige une cote de 3 500 et 20 000 Kolizétons), et cote Glicko 2 (selon la fiche JOL).
- **Les serveurs à règles spéciales** (Héroïque, Épique à mort définitive) : le « hardcore » comme saison temporaire, ce que deviendra plus tard Temporis chez Ankama.
- **La remise à zéro périodique de l'économie** via des saisons. Le succès de Rétro montre l'attrait d'un départ à égalité.
- **Le bonus d'XP pour les personnages secondaires** (rattrapage), à appliquer au **joueur** et non au compte, combiné à la conservation des acquis.
- **Une marque transmédia** : notre avantage IA, c'est de pouvoir générer lore, BD courtes, musique et clips à coût marginal faible.

---

## Zones d'ombre

- **Forum officiel Ankama (2009-2015)** : non consulté directement. Les réactions sont connues seulement indirectement, via les résumés JOL et les devblogs (376 réactions sur l'arrêt des migrations, 249 sur la fin des migrations, 299 sur le devblog interface du 07/05/2010, 335 sur l'année record (ce dernier non revérifié)), sans accès au contenu des messages.
- **Forums jeuxvideo.com** : bloqués (HTTP 403). Les informations sur les bots et les kamas viennent d'extraits de recherche, non vérifiés en détail.
- **YouTube** (vidéos « pourquoi Dofus 1.29 était mieux », « la DA de Dofus 2.0 ») : aucune vidéo identifiée précisément, aucun transcript lu. **Il faut les rechercher dans une session ultérieure.**
- **X/Twitter 2009-2015** : non exploré.
- **Courbe d'abonnés 2012-2015** : aucun chiffre officiel. Ankama a cessé de publier ses abonnés après 2011, ce qui est en soi un signal faible. Pas de chiffre d'affaires vérifié pour 2012-2015.
- **Dates et ampleur des fusions de serveurs 2013-2015** : Wikipédia les mentionne sans détail ; seule la fusion de 2017 (52 → 12) est chiffrée.
- **Dates exactes des refontes de classes** (Sacrieur, Pandawa, Féca, Osamodas, etc.) et des sorties de classes (Steamer, Roublard, Zobal en 2011 confirmé par sa présentation) : non vérifiées une par une.
- **Otomaï** : aucune donnée spécifique trouvée sur le traitement de l'île d'Otomaï dans l'ère 2.x. Le serveur « Oto Mustam » a existé, mais sa date n'a pas été vérifiée.
- **Part réelle du multi-compte** (nombre de comptes par joueur) : aucune donnée publique trouvée. L'article académique de Vetel (2015) sur le décompte des joueurs, qui pourrait la contenir, était bloqué.
- **Ampleur de l'inflation des kamas** (prix d'objets de référence dans le temps) : aucune série trouvée.
- **La hausse du prix en Ogrines (2013)** : réaction des joueurs non documentée ici.
- **Le chiffre de 2,5 M de joueurs actifs mensuels en 2014** est une revendication marketing, invérifiable et potentiellement gonflée par les comptes gratuits, les mules et les bots.
- Le quota de recherches web de la session a été épuisé. Une seconde passe ciblée est recommandée (YouTube FR, archives du forum officiel, fil Steam de Dofus Rétro, Google Trends « Dofus » 2009-2015).

---

## Sources

- https://dofus.jeuxonline.info/actualite/25272/dofus-129-20-mise-jour-22-12-2009
- https://www.engadget.com/2009-12-14-dofus-opens-their-new-version-dofus-2-0-to-simultaneous-praise.html
- https://worthplaying.com/article/2009/12/18/news/71067-dofus-20-celebrates-successful-launch-new-content-coming-in-2010/
- https://www.gamedeveloper.com/game-platforms/interview-ankama-talks-i-dofus-i-animation-subscribers
- https://www.gamesbrief.com/2010/04/correction-ankama-are-making-40-million-in-revenue/
- https://www.krozmotion.com/en/2011/09/dofus-vs-world-of-warcraft-the-battle-for-popularity-in-france
- https://dofus.jeuxonline.info/actualite/20551/quelques-chiffres-dofus
- https://dofus.jeuxonline.info/actualite/21979/mono-comptes-multi-comptes
- https://dofus.jeuxonline.info/article/7839
- https://dofus.jeuxonline.info/actualite/25928/ogrines-delorean
- https://dofus.jeuxonline.info/article/8190/ogrines
- https://dofus.jeuxonline.info/actualite/26610/arret-temporaire-correctif-migrations
- https://dofus.jeuxonline.info/actualite/26829/devblog-interface-20-nouveaux-changements
- https://dofus.jeuxonline.info/actualite/26990/devblog-point-evolution-version-20
- https://dofus.jeuxonline.info/actualite/27330/fin-migrations-serveurs-18-juin-prochain
- https://dofus.jeuxonline.info/actualites/extension
- https://dofus.jeuxonline.info/actualite/27581/deux-premieres-semaines-frigost
- https://dofus.jeuxonline.info/actualite/28439/dofus-220-frigost-ii
- https://dofus.jeuxonline.info/actualite/32477/devblog-arenes-pvp-kolizeum
- https://dofus.jeuxonline.info/article/9900/kolizeum
- https://dofus.jeuxonline.info/actualite/33902/2011-annee-record-dofus
- https://dofus.jeuxonline.info/actualite/34332/devblog-accessibilite-frigost
- https://dofus.jeuxonline.info/actualite/34511/devblog-bonus-experience-personnages-secondaires
- https://dofus.jeuxonline.info/actualite/39238/devblog-chiffres-frigost-an-apres
- https://www.gamosaurus.com/?p=173074
- https://www.millenium.org/news/128363.html
- https://dofus.jeuxonline.info/actualite/45666/dix-ans-dofus
- https://dofus.jeuxonline.info/critiques/DOFUS/tri/negatives
- https://dofus.jeuxonline.info/critiques/DOFUS/tri/positives
- https://fr.wikipedia.org/wiki/Dofus
- https://www.millenium.org/guide/344691.html
- https://www.millenium.org/dofus/accueil/actualites/le-retour-de-la-1-29-sur-dofus-ankama-nostalrius-1-29-vanilla-150189
- https://dofus.jeuxonline.info/actualite/53332/fusion-serveurs-francais-c-fin
- https://www.gamosaurus.com/?p=118801
- https://dofus.jeuxonline.info/actualite/56671/dofus-annonce-dofus-retro-nouveau-serveur-version-129
- https://www.dexerto.fr/jeux-video/dofus-unity-tot-avoue-defauts-2-0-repartir-bases-1-29-1093694/

---

## Vérification (2026-12-03)

Passe de fact-checking adversariale : 15 affirmations clés relues directement sur leur source (WebFetch). Le quota de recherche web (WebSearch) était épuisé pendant cette passe ; aucune source indépendante supplémentaire n'a donc pu être cherchée, seules les sources citées ont été relues.

**Confirmées telles quelles**
- Lancement de la 2.0 le 02/12/2009 (Wikipédia) ; réécriture complète client, serveur et moteur, contenu inchangé, personnages et succès conservés (Gamasutra, 01/10/2009).
- Chiffres d'octobre 2009 : plus de 500 000 abonnés actifs, 3 M de joueurs actifs par mois, 25 M d'inscrits, 5 €/mois, zone gratuite d'environ 10 %, environ 400 salariés, 70/15/15 % Europe/Amérique du Nord/Amérique du Sud (Gamasutra).
- Synthèse JOL du 02/12/2009 : fin du mode fenêtré et du jeu par navigateur, île de Nowel retirée, Frigost absent, conseil (satirique) d'attendre 3 ou 4 jours.
- Suspension des migrations le 23/04/2010 (376 réactions) et migration des 10 derniers serveurs FR le 18/06/2010 (article du 16/06/2010, 249 réactions, « trépignait » confirmé).
- Devblog interface du 07/05/2010 : +20 % de FPS sur les animations, fuites mémoire, inventaire en trois parties.
- Sakaï le 05/06/2010, Frigost I le 25/06/2010, Frigost II le 21/09/2010 (5 zones, 4 donjons, plus de 40 quêtes, rééquilibrage de Frigost I), Vulkania le 05/07/2011.
- Premier week-end de Frigost : 21 610 / 141 / 15 vainqueurs (JOL, 04/07/2010).
- Record de 216 000 connexions simultanées le 02/03/2011 et Kolizéum en 2.4 le 18/10/2011 (Wikipédia, source unique).
- 2011 année record : 2,5 M de joueurs connectés par mois, 50 M de comptes depuis 2004, dont 10 M en 2011 (JOL, 28/12/2011).
- Krozmotion (11/09/2011) : 2 M de joueurs francophones actifs par mois, environ 500 000 abonnés, 3 M dans le monde, environ 20 % de joueuses, cœur de cible 15-17 ans.
- Devblog Frigost du 07/02/2012 : peu de vainqueurs des colosses, baisse de difficulté, groupes difficiles à monter pour les mono-comptes, risque d'un Frigost III réservé à une minorité.
- Chiffres Frigost du 07/03/2013 : +138 % d'accès, Glours à 0,53 % (160-179) et 24,79 % (180-200), cinq classes pour plus de la moitié des 200.
- Campagne anti-bot (Millenium, 07/08/2013) : plus de 2 M de comptes supprimés (dormants inclus), plus de 120 000 bannis la première semaine, 65 à 70 % de bots en moins aux heures de pointe en zone non abonnée, DDoS en représailles.
- 10 ans (JOL, 08/09/2014) : « plus de 2,5 millions de joueurs actifs » par mois, revendication d'Ankama.
- 2.29 le 23/06/2015, métiers de 100 à 200 niveaux.
- 1.29 ouverte aux abonnés (Millenium, 25/10/2016), « demandes incessantes de la communauté ».
- Fusions 2017 : 52 serveurs classiques au 1er mai, 12 restants.
- Note JOL : 8,14/10 sur 3 535 notes ; les critiques négatives des 22/12/2011, 28/10/2013, 24/01/2014 et 13/06/2014 existent et correspondent aux résumés.
- Gamosaurus (13/03/2022) : 1 000 à 4 000 utilisateurs simultanés par serveur classique sur une journée.
- Tot (Dexerto, octobre 2019) : citation « Ce quelque chose, c'est la simplicité » exacte.

**Corrigées**
- **40 M€ de chiffre d'affaires** : présenté comme fait, c'est en réalité une **estimation d'un blog** (GamesBrief), calculée à partir d'un nombre d'abonnés lui-même estimé par un commentateur. Reclassé en ESTIMATION TIERCE.
- **Bonus d'XP de février 2012** : il ne « récompense » pas le multi-compte et n'était pas « censé aider le mono-compte ». Il concerne les personnages secondaires d'un même compte et d'un même serveur (x2 à x4, plafond +300 %) et vise à faire tester d'autres classes. TL;DR et époque B corrigés.
- **Cote du Kolizéum « Glicko-2 »** : le devblog d'août 2011 décrit un système « plus proche de TrueSkill que de Glicko », alors que la fiche JOL parle de Glicko 2. La contradiction est désormais signalée.
- **« Monture exclusive à cote 3 500 »** : il s'agit du Kramkram, un **montilier** (20 000 Kolizétons, cote 3 500).
- **Ogrines 700 → 1 100 (05/11/2013)** : phrase marquée « pertinence contestée » sur Wikipédia ; le prix de 1 100 OG est confirmé, mais pas la date. Rétrogradé en FAIT probable.
- **Tot et Unity** : l'idée de repartir de la 1.29 était une **hypothèse** liée à un passage à la 3D, sans décision. Date ajustée (article mis à jour le 03/10/2019).
- **Mode « 1.29 » par défaut** : il concerne le chat seulement.
- **Millenium et l'ambiance 2.0** : la source dit que pour la plupart des joueurs « cela n'a rien changé », et non qu'ils y voyaient « un vent de fraîcheur ».
- **« Sorts par classe de 44 à 21 (variantes supprimées) »** : la source dit « nombre de sorts de classe », sans préciser le périmètre, et ne parle pas de suppression de variantes. Le guide date de 2019 (bilan cumulé, pas de 2013). Marqué non vérifié.
- **Eniripsa « car obligatoire en soin »** et **« mêmes équipements »** : la cause est une interprétation, le second point est absent de la source. Requalifiés.
- **Zobal** : annonce dès le 17/11/2010 (avec le Roublard), présentation détaillée le 21/01/2011.
- **Écart Frigost II → III** : environ deux ans et demi, pas « près de trois ans ».
- **Réactions au devblog de mai 2010** : 299, pas 154.
- **Critique JOL du 02/11/2013** : le résumé a été recentré sur ce qui a pu être reconfirmé.

**Marquées « non vérifié »**
- Série Wakfu à plus d'un million de téléspectateurs ; album *Requiem Sempiternam* jamais sorti ; avis de 2018 sur la « mise en facilité » ; « dès 2011, JOL relaie des rappels à l'ordre sur les bots » ; nombre de comptes par multi-compteur (4 à 8).

**Contrôle des sources** : aucune source Reddit ni ResetEra dans le fichier. Aucune URL fabriquée détectée : toutes les URL relues ont répondu et correspondent au contenu cité. La citation directe de Tot est exacte.

**Données manquantes à chercher dans une passe ultérieure (quota épuisé)** : sources indépendantes pour le record de 216 000 connexions (Wikipédia est l'unique source) ; date réelle de la hausse en Ogrines ; dates de sortie du Steamer, du Roublard et des fusions de 2013-2015 ; chiffres de Dofus Rétro au lancement (septembre 2019) ; vidéos YouTube rétrospectives FR sur la 2.0 ; fils jeuxvideo.com de 2010 sur la migration.
