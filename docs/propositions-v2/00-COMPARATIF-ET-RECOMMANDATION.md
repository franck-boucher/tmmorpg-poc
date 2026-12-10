# Propositions v2 : comparatif et recommandation

> **À quoi sert ce document.** À choisir. Trois univers posés sur le même socle de jeu : un écran par proposition, un tableau, ma recommandation, puis les questions qui t'aideront à trancher. Le détail est dans chaque dossier.
> **À lire aussi.** [Réponses à tes notes](REPONSES-A-TES-NOTES.md) (PvP, contrat Anthropic, HD-2D, préférences, changements depuis la v1) et le [plan par priorités](PLAN-PRIORISE.md).
> **Mots utiles.** *PvE / PvP* : combat contre des monstres / entre joueurs. *Layer* : copie d'une région, ouverte seulement quand il y a foule. *POC* : prototype qui prouve une idée.

---

## 1. Ce qui est commun aux trois

Seul l'univers change. Le jeu dessous est le même ([recherche 05](recherche/05-socle-combat-classes-mercenaires.md), [recherche 06](recherche/06-monde-ouvert-serveurs.md)).

- **Combat court.** En PvE, les monstres annoncent leur coup, toute l'équipe joue ensemble dans l'ordre qu'elle veut, puis les monstres exécutent. En PvP, les deux équipes planifient en même temps et tout se résout dans un ordre fixe : personne ne commence. Combat courant : 2 à 4 minutes ; boss : 10 à 15.
- **Classes simples.** 12 archétypes classiques (tank, assassin, archer, mage, soigneur, etc.), toujours affichés à côté du nom du monde. 8 à l'ouverture, 4 ou 5 au prototype. 6 sorts en combat choisis parmi 15, une posture (une réaction préparée qui se déclenche seule), un arbre d'environ 40 passifs, réinitialisation gratuite. Équipe de 4 en PvE, 3 contre 3 en PvP.
- **Mercenaires.** Déconnecté, ton personnage peut être loué. Celui qui l'embauche paie, une part de l'argent est détruite : aucune monnaie n'est créée, donc pas d'inflation. Le mercenaire de guilde passe en premier et rapporte plus. Il reste plus faible qu'un humain, et le groupe humain reste le plus rentable.
- **Monde ouvert sans chargement.** Le combat se pose sur le terrain, sans changer de carte. Chargement seulement pour la téléportation, les donjons et les arènes. **Un seul monde Europe au départ**, layers en soupape : c'est un désaccord avec ta demande, expliqué dans les réponses. Pas de saisons : des cohortes de départ dans le même monde.
- **Art.** Pixel art éclairé, rendu par le code, cible HD-2D. L'IA sert partout sans restriction. Le critère est le résultat : pas de « look IA », mesuré à l'aveugle auprès de joueurs, et l'usage de l'IA est dit dès le premier jour.
- **Monétisation.** Jamais de pay-to-win. Étude après le POC et le test d'intérêt.

---

## 2. P1 — LISIÈRE (recommandée)

![Image clé de LISIÈRE : une compagnie sur un chemin de lanternes, un phare rallumé, un géant d'écorce dans la brume](p1-lisiere/concept-art/01-key-art-v2.png)

*Image générée par IA (fal, Nano Banana Pro). Repère d'ambiance, pas cible de style. Ce que le code rend aujourd'hui : [capture](p1-lisiere/concept-art/05-rendu-code.png).*

**Accroche.** *Dors une nuit sur la Rive, et tu ne rentreras plus. Pourtant, ses ruines chantent les comptines de ton enfance.*

**Univers.** Des colons endettés débarquent sur un continent interdit, la Rive, pour y extraire la Sève, une résine qui éclaire et donne des pouvoirs. Qui y dort une nuit ne peut plus repartir. Les ruines prouvent que **nos ancêtres** ont vécu ici, puis sont repartis : le joueur l'apprend dès la première région. Ceux qui abusent de la Sève prennent racine et deviennent des **Restés**, nos morts, qu'on « éteint » sans les tuer. Le serveur rallume un à un les phares des ancêtres pour retrouver ses morts et la route du retour.

**Ton.** Frontière et exil. Mélancolique, mais chaleureux et drôle au comptoir.

**Lingo phare.** « Lanterne ? — Allumée. » (ça va ? je suis vivant). « Au compte » (pas mon problème). « Débit ! » (juron de la compagnie marchande). Un **Crotté** de la dernière marée (un débutant). Chez l'ordre religieux-soldat des Fanaux : « Mèche haute ! », les **lumignons** et les **braises**, « rendre sa flamme », et l'ordre le plus dur : **Moucher**, achever un frère qui prend racine.

**Signatures.**
- **La Poussée** : quand une région est prête, tout le serveur plante des jalons vers le prochain phare et les tient en PvE. Le phare se rallume, la brume recule, la région s'ouvre. Les joueurs nomment les lieux par vote.
- **L'Envoi** : on envoie de l'argent au pays (il sort du jeu), la famille répond par des lettres de cinq lignes.
- **Les Grands Restés** : des géants d'écorce réveillés par chaque phare rallumé, que tout le serveur affronte ensemble.

**Mercenaires.** Ton personnage « prend le quart » : tout le monde doit son billet, donc personne ne dort pour rien.

**Classes (prototype).** Rempart · Gardien, Couteau · Assassin, Panseur · Soigneur, Fondeur · Mage.

**Force.** Son lore règle trois problèmes mortels de l'étude. **Risque n°1.** La lecture coloniale (une ruée, une compagnie à monopole), à tester devant des joueurs hispanophones et lusophones.

[Dossier complet](p1-lisiere/DOSSIER.md)

---

## 3. P2 — OUBLIANCE

![Image clé d'OUBLIANCE : la cité de Vespéranne à l'heure grise, un soldat en émail blanc devant des vignes d'automne](p2-oubliance/concept-art/01-key-art.png)

*Image générée par IA (fal, Nano Banana Pro). Plus douce et dorée que le ton visé. Rendu par le code : [capture](p2-oubliance/concept-art/05-rendu-code.png).*

**Accroche.** *À Vespéranne, on paie avec ses souvenirs. Toi, tu as tout vendu. Alors tu peux tout boire.*

**Univers.** Dans une cité-empire, on presse les souvenirs comme du raisin. Un souvenir sert de **monnaie** (un « mardi » pour un souvenir banal, une « noce » pour un souvenir heureux) ou se **boit** pour gagner ce qu'il contient : le geste d'un soldat, un incendie qu'on a vu. Mais chaque souvenir étranger bu en chasse un des siens. Le joueur est un **neuf** : il a tout vendu, il est vide, donc il peut tout boire. La ville le méprise, le craint et l'embauche. En fond, le mystère du Jour Creux : l'Empereur a bu le même jour de toute la ville pour tenir les remparts, et la Cour cherche un nouveau récipient.

**Ton.** Gothique urbain, dur, intime. Gens chaleureux, humour de marché.

**Lingo phare.** L'argot des receleurs, court et facile à taper dans le chat : « Bien cousu ? — Serré. » (ça va ? ça tient), **cousu** (pote), « J'te garde » (merci), **un fil** (un contrat), **mité** (foutu), **du neuf** (excellent), **découdre** (tuer), « Charpie ! » (juron).

**Signatures.**
- **La Flambée** : une fois par combat, tu brûles un vrai souvenir de jeu (« le soir où on a tenu le gué ») pour sauver l'équipe. Il est perdu, mais les PNJ le racontent ensuite comme une rumeur.
- **La Déteinte** : un quartier pauvre perd ses couleurs, les joueurs le reteignent ensemble.
- **Les grands crus** : les donjons sont des souvenirs que des barons ont bus (une mer, une forêt d'enfance, un hiver).

**Mercenaires.** Ton **pli** : tes habitudes de combat pressées en fiole, que les autres louent.

**Classes (prototype).** Émaillé · Gardien, Découseur · Assassin, Couseuse · Soigneuse, Sinistré · Mage.

**Force.** La meilleure matière de lore des trois, et celle qui colle le plus à ton « par-dessus tout ». **Risque n°1.** Trop sombre pour la génération Dofus, et un pilier fait de texte, le contenu IA le plus méprisé.

[Dossier complet](p2-oubliance/DOSSIER.md)

---

## 4. P3 — CLAMEUR

![Image clé de CLAMEUR : quatre compagnons sur une crête boueuse face à un géant de pierre agenouillé qui souffle dans une trompe](p3-clameur/concept-art/01-key-art.png)

*Image générée par IA (fal, Nano Banana Pro). Une cible, pas un asset. Cible et rendu par le code côte à côte : [capture](p3-clameur/concept-art/06-cible-vs-code.png).*

**Accroche.** *Ici, on devient ce qu'on raconte de toi. Ta légende te rend fort. Laisse-la trop grandir, et elle se met à jouer à ta place.*

**Univers.** Sur ce continent, la renommée a un poids physique : **le Bruit**. Trop de Bruit, et le héros **tourne** : il devient sa chanson, puis un géant qui marche en rejouant sa légende. Il y a trois siècles, une guerre en a produit des dizaines : ils ont rasé le continent, puis se sont pétrifiés. Il y a un an, une voix inconnue a chanté une geste interdite sur un pont. Le Bruit est revenu, la guerre aussi. Les joueurs forment des **franches**, compagnies libres qui servent tous les peuples.

**Ton.** Héroïque, guerrier, drôle. Humour de soldat et de comptoir, morts qui restent morts.

**Lingo phare.** « Rentre entier. » (salut des franches). **Mettre la cire** (partir au front : on s'y bouche les oreilles). **Mort deux fois** (mort sans chanson, donc oublié). « Qu'il ait de l'écho » (formule de deuil). **Du bronze** (l'argent, taillé dans les cloches fondues). « De l'affiche ! » (génial). Lexique écrit d'emblée en français, espagnol et portugais.

**Signatures.**
- **Tourner** : un état choisi, plus fort (+1 point d'action), mais ta légende joue un sort par tour à ta place et des chasseurs te mettent à prix. Réversible.
- **Le réveil des géants** : quand une région fait trop de bruit, un géant se lève et coupe un village pendant des jours. Il se combat par fragments, à toute heure, avec une jauge commune à tout le serveur.
- **La Geste** : le serveur chante les vrais exploits des joueurs (couplets, crieurs, affiches).

**Mercenaires.** Ton **écho** : quand tu poses ta voix, ta légende se bat sans toi, selon les couplets de ta chanson.

**Classes (prototype).** Gardien, Lame, Chirurgien (soigneur), Mage d'orage, Archer.

**Force.** Le lore le plus visible des trois, et l'épique de Warcraft 3 et Space Marine 2. **Risque n°1.** L'étiquette « Wakfu-like », éliminatoire selon l'étude.

[Dossier complet](p3-clameur/DOSSIER.md)

---

## 5. Le tableau

| | P1 LISIÈRE | P2 OUBLIANCE | P3 CLAMEUR |
|---|---|---|---|
| **Ton** | Exil, mélancolie chaleureuse | Cité dure, intime | Héroïque, drôle |
| **Ton goût** | Bon : fraternité des Fanaux (Space Marine 2), une règle qui fabrique une culture (Clair Obscur), lingo. Moins « badass » au départ | **Le plus proche** : langue de rue, vécu des PNJ (Cyberpunk), puissance qui coûte (Dishonored) | Fort : épique (Warcraft 3, Space Marine 2), lingo de tranchée. Moins sombre que tes goûts |
| **Potentiel selon l'étude** | **Le plus haut** : monde agrandi par paliers, rendez-vous communs, sortie de monnaie, PvE d'abord | Le plus bas : ton risqué pour la cible, pilier en texte, comparaisons (Dishonored, *Remember Me*) | Haut si le test d'étiquette passe : une seule population, rendez-vous géants, la Geste est un crochet unique |
| **Faisabilité** | **La meilleure** : nature, brume et lanternes, ce que le code rend déjà bien | La plus faible : la ville baroque est le décor le plus cher ; le rendu actuel fait « Minecraft » | Moyenne : géants en 3D, chant généré, proportions par peuple |
| **Risque principal** | Lecture coloniale ; humour non prouvé | « Trop sombre » ; texte IA | « Wakfu-like » ; attaquer Ankama sur son terrain |
| **Notes des jurés** (goût / succès / faisabilité, sur 100) | 82 / **80** / **79** | **86** / 67 / 65 | 77 / 77 / 68 |
| **Grille de goût** (sur 24, seuil 18) | 21 | 20 | 22 |

**Important.** Les jurés et les grilles sont des agents IA, pas des joueurs. Ces notes servent à trier, pas à décider. Le test auprès de joueurs, première étape du [plan](PLAN-PRIORISE.md), tranchera.

**Ce que les trois partagent comme point faible.** Les personnages rendus par le code sont encore loin des images IA : petits, une seule animation, un « look programmeur ». Le volume d'animation est le chantier n°1, quelle que soit la proposition.

---

## 6. Ma recommandation : P1 LISIÈRE, avec des greffes

### 6.1 Pourquoi P1

1. **Son lore règle à lui seul trois causes de mort de l'étude.** Un monde trop grand pour sa population : ici, le monde s'agrandit phare par phare, quand il y a assez de joueurs. L'absence de rendez-vous commun : les Poussées et les Grands Restés rassemblent le serveur. L'inflation : l'Envoi et la part détruite retirent de la monnaie.
2. **C'est la plus faisable par le code.** Lumière, brume, lanternes et terrain naturel sont ce que le prototype rend déjà le mieux. P2 demande une cité baroque, le décor le plus cher.
3. **Elle est loin d'Ankama.** Pas de jeux de mots, pas de mascottes, pas d'univers coloré façon Dofus. Le risque « énième Dofus-like », éliminatoire, est plus faible que pour P3.
4. **Elle est coopérative d'abord.** Tout ce qui fait avancer le monde se joue en PvE ; le PvP est sur inscription. C'est ce que l'étude recommande : 7 jeux tactiques purement PvP sur 7 ont fermé dans son échantillon.
5. **Les mercenaires s'expliquent en une phrase** : tout le monde doit son billet.

**Ce que tu y perds, franchement.** P1 n'est pas ta préférée : c'est P2. Et elle part de bas : un colon endetté n'a pas la puissance d'un Space Marine. Les parades sont dans le dossier (montée en puissance visible sur le sprite, Fanaux, Grands Restés), mais pour l'héroïsme dès la première minute, P3 fait mieux.

**Le second choix est P3.** Si le test montre une lecture coloniale dominante chez les joueurs hispanophones et lusophones, ou un ton jugé trop mou, on bascule sur P3, à condition qu'elle passe son test d'étiquette. **P2 reste viable** si tu veux parier sur ton goût, mais seulement après un test « trop sombre ? » réussi.

### 6.2 Les greffes

**De P3 vers P1**
- **Le Défi juré** avant un combat (« personne ne tombe », « en 5 tours »). Tenu : butin et une ligne dans la gazette. Raté : rien de perdu. Peu cher, et ça donne un enjeu à chaque combat.
- **Le son de la Geste**, posé sur la Feuille de Quai et les surnoms de P1 : un motif musical par faction, des refrains courts criés par la foule, en trois langues.
- **Le géant rendu faisable**, pour les Grands Restés : debout 48 à 72 heures, combattu par fragments à toute heure (la France et l'Amérique latine jouent toutes les deux), points de vie adaptés au nombre de joueurs, une seule jauge pour tous les layers.
- **Les cinq premières minutes** : « Jouer » dans le navigateur, compte invité, premier combat avant la deuxième minute.
- **La règle anti-coups-ratés en PvP** (une frappe de mêlée suit sa cible si elle reste à une case) et le **tournoi d'échos**, un PvP entre mercenaires simulé par le serveur, qui survit à une petite population. Ces deux-là valent pour toutes les propositions.

**De P2 vers P1**
- **Un argot court pour le chat.** Le lingo de P1 est riche en mots de faction, pauvre en mots que les joueurs taperont. Il faut 10 à 15 mots courts côté colons, à la manière de « cousu » ou « J'te garde ».
- **Trois raisons à la création** : pourquoi tu as pris le billet (la dette, la peine, la fuite). Chacune colore les premières quêtes.

**À ne pas greffer.** L'état « tourner » de P3 ferait double emploi avec les veinures de P1. La Flambée de P2 demande un système de souvenirs propre à son univers.

---

## 7. Les questions pour choisir

1. **Le ton.** Lequel te donne envie d'ouvrir le jeu chaque soir : la mélancolie chaleureuse de P1, la dureté intime de P2, l'héroïsme drôle de P3 ?
2. **Le héros.** Partir de bas et devenir redoutable (P1, P2), ou être un héros dès la première minute (P3) ?
3. **Le test avant le choix.** On montre d'abord deux ou trois pitchs à des joueurs (captures du code, dix répliques, trois langues) et on choisit ensuite ? Ou tu tranches maintenant ?
4. **La lecture coloniale de P1.** D'accord pour la tester devant un panel hispanophone et lusophone avant d'écrire plus de lore, et pour basculer sur P3 si elle ne passe pas ?
5. **Les greffes.** Lesquelles te plaisent ? Y a-t-il d'autres idées à reprendre des dossiers, des six concepts ou de la v1 ?
6. **Les serveurs.** Acceptes-tu un seul monde Europe au départ, le serveur par continent devenant l'état cible quand la population le justifie ?
7. **Le contrat.** As-tu une vraie deuxième personne qui utiliserait un siège Claude Team, et un nom de domaine pour l'adresse e-mail pro ? Sinon, es-tu d'accord pour passer à OpenAI ?
8. **Les noms.** Les trois sont des noms de travail. Pistes : Rivambre (P1), Vespéranne (P2), Clamora (P3). Une préférence, un veto ?
