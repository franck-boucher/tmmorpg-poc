# Tech : construire un MMO petit ou solo, et les outils IA (passe YouTube)

> **Périmètre** : ce que disent les créateurs YouTube et surtout les joueurs et développeurs en commentaires sur la construction d'un MMO par une seule personne ou une très petite équipe. Sujets : serveur autoritaire et netcode, backends (SpacetimeDB/BitCraft, Orleans, Mirror, Node/WebSocket), coût serveur, anti-bot, choix du moteur (Godot / Unity / Unreal / web) pour un projet piloté par agents, Claude Code appliqué au jeu vidéo, et pipeline 3D vers sprites 2D.
>
> **Date de collecte** : 3-4 décembre 2026. Vues et likes relevés à cette date.
>
> **Requêtes yt-dlp (ytsearch10 à 20)** :
> - « solo developer MMO devlog »
> - « making an MMO alone server authoritative »
> - « SpacetimeDB BitCraft »
> - « Godot multiplayer MMO devlog »
> - « why you shouldn't make an MMO indie »
> - « MMO server costs indie »
> - « Claude Code game development »
> - « vibe coding multiplayer game AI »
> - « 3D to 2D sprites pipeline Blender isometric »
> - « Dead Cells art pipeline 3D to pixel art »
> - « pre-rendered 3D sprites indie game how »
> - « AI sprite generation game assets pixel art 2026 »
> - « créer un MMORPG seul »
> - « anti bot MMO detection »
> - « netcode explained game multiplayer »
> - « Godot vs Unity 2025 indie »
> - « Colyseus multiplayer »
>
> **Méthode** : 16 vidéos retenues. Les 16 transcripts ont été récupérés et lus. Pour 13 d'entre elles, j'ai aussi lu les ~80 commentaires « top », avec leur nombre de likes. Trois vidéos (HUZ REPLAY, Waydot, Stefan 3D AI) étaient déjà dans le cache d'autres passes. Je les relis ici sous l'angle technique.
>
> **Limites** :
> - YouTube a bloqué les téléchargements (HTTP 429, « confirm you're not a bot ») pendant environ 15 minutes. J'ai attendu puis relancé, sans contournement.
> - Plusieurs transcripts n'existaient que sous forme de **piste auto-doublée**. C'est le cas de Noia, Keone Somers, Clydiie, Waydot, JORMXO et Stefan 3D AI (en arabe), et de Brendan Jowett (en bengali). Je les ai lus et paraphrasés. Je ne les cite jamais mot pour mot, car les mots exacts en anglais ne sont pas fiables.
> - Le transcript HUZ REPLAY est une traduction automatique anglaise d'une vidéo en français.
> - Les vidéos **Colyseus** et **GodotCon / netfox** trouvées avaient trop peu de vues (moins de 4 000) et aucun débat en commentaires. Je ne les ai pas retenues.
> - Aucune vidéo sur le **pipeline 3D vers sprites isométriques façon Dofus** n'a dépassé quelques centaines de vues. J'ai retenu à la place le tutoriel « sprites façon Donkey Kong Country » (800 000 vues), qui est la référence grand public du pré-rendu 3D vers sprite.

---

## TL;DR

1. **Le consensus « ne fais pas de MMO en premier jeu » reste très fort, mais il a glissé.** Josh Strife Hayes (2021) chiffre le minimum : un million de dollars, environ 7 500 heures en solo, une équipe et une base de joueurs déjà acquise. Son commentaire le plus liké : « Yeah, but my game will be different. » (1 600 likes). En 2025-2026, en revanche, les commentaires saluent les devlogs MMO solo qui *avancent vraiment* : Noia (« d'habitude personne ne finit un MMO », 442 likes), Birthright, Elegon.
2. **Pour un solo, la technique n'est plus le mur principal. L'audience l'est.** Sur les quatre piliers de Josh (argent, temps, compétence, équipe), l'IA et les nouveaux backends réduisent les trois premiers. Le cinquième, une base de joueurs préexistante, n'est réduit par aucun outil. Lythravel, MMO fait seul avec Claude Code, plafonne à **6 joueurs simultanés** pour environ 1 000 inscrits.
3. **SpacetimeDB est la techno backend qui a le plus d'élan sur YouTube** : 827 000 vues pour la keynote 1.0, des commentaires massivement enthousiastes. Le commentaire n°1 (10 000 likes) est une pique sur l'IA : « he didn't say "AI" once so it must be good ». Le seul témoignage solo détaillé (Keone Somers, Elegon : 198 tables, 46 vues, serveurs US et EU) confirme le gain de productivité. Les réserves des développeurs portent sur la licence (source-available), les benchmarks auto-publiés et le verrouillage.
4. **Le coût serveur annoncé par les vendeurs n'est pas négligeable en temps réel.** SpacetimeDB chiffre BitCraft (des milliers de joueurs connectés) à environ **5 $ de l'heure**, soit environ 3 600 $ par mois. Al Dente Software a testé **1 000 clients** sur Azure et juge la **bande passante très chère**. Le tour par tour change radicalement l'équation, mais aucune vidéo ne le mesure : c'est à prouver par un test de charge.
5. **Le netcode temps réel fait peur aux développeurs, et à juste titre.** Tom Weiland (470 000 vues) : prédiction client, réconciliation, plateformes mobiles. En commentaires, on recommande le LAN, le solo, ou « du 2D sans physique où les millisecondes comptent peu ». Un commentateur qui fait du **tour simultané sur grille** dit ne pas connaître ces douleurs. Le tour par tour est perçu comme une **porte de sortie** du problème.
6. **Anti-bot : l'histoire de RuneScape (Colonello, 821 000 vues) est un avertissement pour un jeu à tours.**
   - Les CAPTCHA ont été contournés par du **crowdsourcing humain** (FatigueOperator).
   - Les « random events » ont fini par **gêner plus les joueurs que les bots**.
   - Un événement déterministe a été **annulé**, parce qu'un bot le réussissait mieux qu'un humain.
   - Ce qui a marché : l'obfuscation du client (des millions de bots bannis en 2011), les poursuites contre les éditeurs de bots, et la détection côté serveur.
7. **Dofus, octobre 2026 (HUZ REPLAY)** : « des bots partout ». Tot reconnaît que l'IA accélère les créateurs de bots, et propose des QTE de type CAPTCHA. Les joueurs répondent deux choses : les QTE favorisent les bots, et il faut une **modération par IA sur les logs de comportement** (68 likes, l'idée la plus likée). Ils veulent surtout **voir** l'action (« bannir 10 000 bots qui reviennent le lendemain ne change rien »).
8. **Claude Code pour faire des jeux : un enthousiasme réel, et une limite bien identifiée.** Les commentaires les plus likés ne contestent pas la technique : « Now make it Fun... and that's the difficult part » (1 000 likes), « this is farcry from Temu » (1 600 likes). Ce qui marche, selon les créateurs :
   - un prototype de combat en **capsules** d'abord ;
   - une **image cible** plutôt qu'un texte ;
   - **un changement à la fois**, testé ;
   - des moteurs pilotés **en headless**.
9. **Moteur : Godot sort bien des tests « Claude ».** Clydiie a fait 8 jours sur Godot, une version Unity en 21 h, puis Unreal en 37 h, de loin la plus pénible. Claude a fait tourner Godot et Unity sans éditeur ; Unreal a exigé un script maison. Côté industrie, Godot souffre d'une image de risque (adoption, maturité) et d'une **décompilation triviale** (1 500 likes de surprise). Pour un MMO à serveur autoritaire, ce dernier point pèse peu : la logique et le contenu sensible restent côté serveur.
10. **Le pré-rendu 3D vers sprite est un savoir-faire documenté, automatisable et apprécié des joueurs.** Le tuto Donkey Kong Country (800 000 vues) donne la recette : caméra fixe et longue focale, rendu 1K, réduction bilinéaire, palette indexée, batch automatisé. Les commentaires sont enthousiastes (« Pre rendered graphics are so cool », 1 000 likes) et **hostiles à l'IA** (« Subscribed for the AI hate », 242 likes). Un pipeline 3D vers sprites **fait par l'outil, pas par la génération d'image**, échappe à l'étiquette « AI slop ».

---

## Corpus

| # | Vidéo | Chaîne | Vues | Date | Transcript | Commentaires |
|---|---|---|---|---|---|---|
| 1 | [5 Things you need to make an MMO](https://www.youtube.com/watch?v=y692Z0C1dOM) | Josh Strife Hayes | 205 846 | 03/05/2021 | oui | oui (top 80) |
| 2 | [1 Year of Game Development : Noia Online](https://www.youtube.com/watch?v=0wKo5WSImYY) | Noia Dev | 540 475 | 19/05/2023 | oui (doublage arabe) | oui |
| 3 | [Building an MMO the hardest way possible](https://www.youtube.com/watch?v=qb4LVY2CFNY) | Birthright | 40 185 | 26/02/2025 | oui | oui |
| 4 | [A breakthrough in game dev - SpacetimeDB 1.0](https://www.youtube.com/watch?v=kzDnA_EVhTU) | SpacetimeDB | 826 674 | 04/03/2025 | oui | oui |
| 5 | [How Do You Build an MMO on Your Own? (Keone Somers)](https://www.youtube.com/watch?v=663LCFrWx54) | SpacetimeDB | 8 750 | 20/11/2026 | oui (doublage arabe) | non (20 commentaires) |
| 6 | [Making a Runescape-inspired MMO in Godot - architecture](https://www.youtube.com/watch?v=Gfwjj6yGypo) | Al Dente Software | 20 685 | 03/07/2025 | oui | non (137, peu likés) |
| 7 | [Why Making Multiplayer Games SUCKS](https://www.youtube.com/watch?v=eQt7TwCr6ao) | Tom Weiland | 470 689 | 08/09/2021 | oui | oui |
| 8 | [How Cheaters Defeated RuneScape's Best Bot Detection](https://www.youtube.com/watch?v=B8i26g45WeY) | Colonello | 821 071 | 02/12/2025 | oui | oui |
| 9 | [ANKAMA RÉAGIT AUX BOTS SUR DOFUS](https://www.youtube.com/watch?v=7Tl_ST2HcJM) | HUZ REPLAY | 99 832 | 29/10/2026 | oui (traduit) | oui |
| 10 | [Why Does the Games Industry Reject Godot?](https://www.youtube.com/watch?v=c9gFyAbt23w) | Dan Does Dev | 649 456 | 01/08/2025 | oui | oui |
| 11 | [I Spent 12 Days Making a Game With Claude... I Almost Quit](https://www.youtube.com/watch?v=gxeMisB4J9E) | Clydiie | 229 212 | 12/11/2026 | oui (doublage arabe) | oui |
| 12 | [I Gave Claude $15,000 To Build A Video Game!](https://www.youtube.com/watch?v=tpbXZyRxWNY) | Brendan Jowett | 836 618 | 29/10/2026 | oui (doublage bengali) | oui |
| 13 | [Are AI MMOs Actually Good Yet?](https://www.youtube.com/watch?v=ICg972ImqaM) | Waydot | 52 221 | 05/11/2026 | oui (doublage arabe) | oui |
| 14 | [This Is What Opus 5.5 Max Built in 36 Hours for 2,175 USD](https://www.youtube.com/watch?v=doR2RhsneRA) | Stefan 3D AI | 879 572 | 28/09/2026 | oui (doublage arabe) | oui |
| 15 | [AI Can Make Games Now… So Where's Our DREAM MMORPG?!](https://www.youtube.com/watch?v=DuL7ygRcGIA) | JORMXO | 2 089 | 11/11/2026 | oui (doublage arabe) | non (5 commentaires) |
| 16 | [How I Made Those "Donkey Kong Country" Style Sprites](https://www.youtube.com/watch?v=3PVnKZr0x3o) | Spacepig22 | 799 988 | 13/06/2025 | oui | oui |

Vidéos récentes (2025-2026) : 13 sur 16, dont 7 publiées en septembre-novembre 2026.

---

## Analyse par vidéo

### 1. Josh Strife Hayes : « 5 Things you need to make an MMO » (2021)
**Thèse du créateur** : les idées ne valent rien (« the ideas guy is not a position you need to fill »). Il faut cinq choses avant de commencer : argent, temps, compétences, équipe, base de joueurs.
- [03:00](https://www.youtube.com/watch?v=y692Z0C1dOM&t=180s) Budgets de référence : WoW environ 55 M$, ESO environ 200 M$, FFXIV environ 120 M$. Un petit MMO « réussi » se vise vers **1 M$**.
- [04:00](https://www.youtube.com/watch?v=y692Z0C1dOM&t=240s) **40 à 50 % du budget en marketing.** Moteur, serveur, bande passante, sécurité et support client sont à ajouter.
- [07:00](https://www.youtube.com/watch?v=y692Z0C1dOM&t=420s) En solo : 48 h par semaine pendant environ 3 ans, soit **environ 7 500 heures**. Plus on étire, plus la technologie vieillit avant la sortie.
- [14:02](https://www.youtube.com/watch?v=y692Z0C1dOM&t=842s) Le point le plus dur : **une base de joueurs avant la sortie**, via une franchise, des développeurs connus ou une communauté.
- [20:04](https://www.youtube.com/watch?v=y692Z0C1dOM&t=1204s) Le contre-exemple qui marche : Adam Bohn (AdventureQuest). Des centaines de petits jeux Flash, puis le MMO une fois **argent, équipe et public acquis**.

### 2. Noia Online : un an de devlog MMO (2023)
**Créateur** : un développeur solo avec un job à côté, qui s'impose deux règles : « aucun jour vide » et un devlog toutes les deux semaines.
- [01:01](https://www.youtube.com/watch?v=0wKo5WSImYY&t=61s) Il part d'un kit acheté sur l'Asset Store (**uMMORPG 2D**, réseau Mirror) et d'assets Patreon. L'image qu'il donne : on achète un studio et on ajoute des pièces.
- [04:01](https://www.youtube.com/watch?v=0wKo5WSImYY&t=241s) Le mur de l'animation 2D : chaque frame est un redessin, et le volume explose avec le nombre d'armes. Sa solution hybride : marche en sprites, armes en **os** pivotés en 3D, soit 16 dessins par personnage et un seul par arme.
- [06:01](https://www.youtube.com/watch?v=0wKo5WSImYY&t=361s) Formules de dégâts et progression des stats **pilotées par tableur**.
- [13:03](https://www.youtube.com/watch?v=0wKo5WSImYY&t=783s) Le serveur d'alpha est **hébergé dans son bureau**, avec un climatiseur mobile acheté pour l'occasion. Il remplace les PNJ « monstres amicaux » par des objets interactifs légers, ce qui libère beaucoup de CPU serveur.
- [15:03](https://www.youtube.com/watch?v=0wKo5WSImYY&t=903s) Le jour de l'alpha : **plus de 400 comptes**, un bug majeur corrigé dans l'heure, puis la page itch.io.

### 3. Birthright : « Building an MMO the hardest way possible » (2025)
**Créateur** : un ex-chercheur en chimie théorique, sans expérience de jeu, qui écrit un MMO navigateur en **JavaScript vanilla** avec son propre moteur canvas.
- [00:00](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=0s) L'accès se fait par clé demandée sur Discord, **uniquement pour freiner les bots**.
- [02:00](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=120s) Le plan : 9 mécaniques développées indépendamment, livrées en **9 tech demos** de 2 mois chacune. Il ne révèle que les objectifs de la démo en cours, pour éviter de trop promettre (« je te regarde, Ashes of Creation »). La première démo, « Club Penguin », se limite à une carte et un chat : le **social d'abord**.
- [04:00](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=240s) Pourquoi le web : pas de téléchargement, multijoueur facile, indépendant de l'OS. Il refuse frameworks, Unity et Godot.
- [05:01](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=301s) Infra : VPS DigitalOcean, Docker Compose, Cloudflare en offre gratuite, nginx en reverse proxy, serveur d'authentification, serveur de jeu en WebSocket.
- [07:02](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=422s) Première erreur reconnue : Redux pour l'état client et serveur. Il prévoit 10 à 20 h de refonte.
- [09:03](https://www.youtube.com/watch?v=qb4LVY2CFNY&t=543s) La démo a été accélérée « d'un facteur deux » grâce aux **packs d'assets itch.io** (Sunnyside World, Sprout Lands).

### 4. SpacetimeDB 1.0 : la keynote (Clockwork Labs, 2025)
**Thèse** : un MMO exige d'habitude Kubernetes, microservices, proxies et commits à deux phases, donc des dizaines de spécialistes. SpacetimeDB réduit tout à trois primitives : **tables** (stockage), **reducers** (calcul transactionnel), **requêtes d'abonnement** (temps réel).
- [01:11](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=71s) BitCraft, studio de 40 personnes, a été construit avec « une poignée » d'ingénieurs de jeu.
- [07:17](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=437s) Le backend **entier** de BitCraft tourne dedans : chat, terrain, positions, IA, physique. La logique est colocalisée avec les données en mémoire (moins d'1 µs contre environ 400 µs pour une base distante).
- [10:18](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=618s) Sécurité : le client ne modifie les données **que via les reducers**. Exemple montré : refuser l'équipement d'un objet si le niveau est insuffisant. La visibilité est réglée ligne par ligne.
- [12:20](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=740s) Delivery Z, MMO mobile fait par 8 personnes, a été livré en **3 mois**. 95 % du temps a servi au client, le backend était « plug-and-play » (témoignage choisi par le vendeur).
- [16:21](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=981s) Coût : faire tourner BitCraft avec des milliers de joueurs connectés coûterait **environ 5 $ de l'heure** sur Maincloud.
- [17:21](https://www.youtube.com/watch?v=kzDnA_EVhTU&t=1041s) Toute modification d'état est historisée, et un rewind/replay est annoncé.

### 5. Keone Somers (Elegon) : « How do you build an MMO on your own? » (novembre 2026)
**Témoignage** : le seul MMO solo de ce corpus qui approche d'un accès anticipé Steam. Client Godot en C#, serveur SpacetimeDB en Rust. Profil : développeur .NET, pas développeur de jeu.
- [02:02](https://www.youtube.com/watch?v=663LCFrWx54&t=122s) **Deux serveurs**, US et EU, pour la latence. Son idéal reste un serveur unique. Le doublement de la taille du monde a dégradé les temps de chargement.
- [08:12](https://www.youtube.com/watch?v=663LCFrWx54&t=492s) Son premier « secret » : un **bouton de feedback en jeu** et un **playtest ouvert 24 h sur 24**. Les retours des joueurs sont d'une précision surprenante.
- [10:13](https://www.youtube.com/watch?v=663LCFrWx54&t=613s) Son deuxième « secret » : l'IA, utilisée avec mesure. Au début, il écrivait environ 90 % du code avec un LLM en appoint. Il travaille aujourd'hui avec des **agents tous les jours**. Selon lui, le projet aurait pris « des années » sans eux.
- [24:36](https://www.youtube.com/watch?v=663LCFrWx54&t=1476s) **198 tables**. Chaque structure est définie une seule fois, et les bindings C#, TypeScript et Rust sont générés. Il juge ingérable un backend .NET + ENet + Postgres classique.
- [29:41](https://www.youtube.com/watch?v=663LCFrWx54&t=1781s) Chaque reducer commence par les mêmes contrôles : compte valide, validation du message, **rate limit** par joueur. Il recommande de limiter le débit de *toute* action, pas seulement du chat.
- [31:43](https://www.youtube.com/watch?v=663LCFrWx54&t=1903s) Le chat passe par des **tables d'événements** : diffusé aux abonnés, jamais stocké.
- [35:22](https://www.youtube.com/watch?v=663LCFrWx54&t=2122s) Il **auto-héberge** l'image Docker officielle sur Railway, avec un serveur d'authentification Rust maison (Steam et Discord via OIDC). Il a commencé sur Maincloud et envisage d'y revenir.
- [40:31](https://www.youtube.com/watch?v=663LCFrWx54&t=2431s) Ses timers sont de simples **lignes planifiées** : expiration des annonces du marché, cooldowns d'une heure. Pas de cron ni de boucle de vérification.
- [47:47](https://www.youtube.com/watch?v=663LCFrWx54&t=2867s) Des **kill switches** par système (échange, marché, événements). Il coupe un système en cas de duplication, corrige et republie **sans déconnecter** les joueurs. Il s'est inspiré du code serveur de BitCraft, ouvert.
- [55:56](https://www.youtube.com/watch?v=663LCFrWx54&t=3356s) Des **vues par zone** : le client ne reçoit que ce qui entoure son personnage. Cela empêche de fabriquer des cartes de spawns ou de boss (anti-triche).
- [64:05](https://www.youtube.com/watch?v=663LCFrWx54&t=3845s) Objectif : accès anticipé Steam mi-2027, sans wipe, environ 18 mois après le début.

### 6. Al Dente Software : MMO « à la RuneScape » sous Godot, architecture (2025)
- [00:00](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=0s) Trois mois de travail, presque tout côté serveur. Le client n'est qu'un « minimum ».
- [01:00](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=60s) Test de **1 000 clients simultanés dans une même zone** sur une infra Azure « incroyablement bon marché ». Il s'arrête là parce que **la bande passante coûte très cher** et que son protocole n'est pas encore optimisé.
- [02:00](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=120s) Architecture : WebSocket SignalR, acteurs **Microsoft Orleans** (un « grain » par joueur, inventaire, mouvement), tout sur Kubernetes. Orleans redistribue les grains et survit à la perte d'un serveur.
- [06:04](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=364s) Ticks de **100 ms** (10 par seconde, contre environ 0,6 s pour RuneScape), découpés par zones.
- [09:08](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=548s) Tout input client est une **requête** que le serveur valide (« je voudrais couper cet arbre »).
- [10:09](https://www.youtube.com/watch?v=Gfwjj6yGypo&t=609s) Des **tests automatisés** pilotent les ticks à la main, et un seul bouton revalide toutes les features.

### 7. Tom Weiland : « Why Making Multiplayer Games SUCKS » (2021)
- [02:00](https://www.youtube.com/watch?v=eQt7TwCr6ao&t=120s) Pas de confiance au client, à cause des tricheurs. Donc le mouvement est calculé par le serveur, et donc l'input paraît mou.
- [03:00](https://www.youtube.com/watch?v=eQt7TwCr6ao&t=180s) La prédiction client oblige à **réconcilier deux « lignes temporelles »**.
- [05:01](https://www.youtube.com/watch?v=eQt7TwCr6ao&t=301s) Sur un bateau en mouvement, tout casse. Sa solution : un **double immobile du bateau** sous l'eau, qui sert au calcul.

### 8. Colonello : la guerre de RuneScape contre les bots (décembre 2025)
**Thèse** : les « random events » étaient l'arme anti-bot de Jagex, et **les bots ont gagné**.
- [02:01](https://www.youtube.com/watch?v=B8i26g45WeY&t=121s) Premiers bots : des clics sur coordonnées fixes. La parade : une **rotation imperceptible de la caméra**.
- [03:02](https://www.youtube.com/watch?v=B8i26g45WeY&t=182s) La « fatigue » avec CAPTCHA (2002) a été contournée par **FatigueOperator** : des humains résolvent les CAPTCHA des autres contre des points. Résultat : inefficace contre les bots, pénible pour les joueurs.
- [09:05](https://www.youtube.com/watch?v=B8i26g45WeY&t=545s) Les random events (2004) : PNJ à qui il faut répondre, sinon téléportation. Monstres « gardiens » qui tuent les bots de récolte. Le labyrinthe est resté **non botté pendant des années**.
- [15:12](https://www.youtube.com/watch?v=B8i26g45WeY&t=912s) Échec : la « tangle vine » (il ne faut *pas* bouger pendant 10 s) tuait **les humains**, dont le réflexe est de fuir. Retirée en 3 heures.
- [29:22](https://www.youtube.com/watch?v=B8i26g45WeY&t=1762s) Les bots par **injection dans le client** (Aryan, open source, multi-instances) résolvent tous les events sauf le labyrinthe. Jagex les attaque en justice, et des forks repoussent « comme une hydre ».
- [35:27](https://www.youtube.com/watch?v=B8i26g45WeY&t=2127s) L'event « Speedy Gnome » est annulé à quelques heures du lancement : parcours **identique à chaque fois**, donc un bot le réussit mieux qu'un humain.
- [42:32](https://www.youtube.com/watch?v=B8i26g45WeY&t=2552s) Les bots qui lisent la mémoire du client en cours d'exécution rendent les random events inutiles.
- [45:36](https://www.youtube.com/watch?v=B8i26g45WeY&t=2736s) 2011 : obfuscation complète, **un client légèrement différent par joueur**, et des millions de bans (environ 40 % de la population selon Jagex). Suivent des poursuites contre les vendeurs de bots, puis le retrait des random events en 2012.
- [48:39](https://www.youtube.com/watch?v=B8i26g45WeY&t=2919s) Sur OSRS, les events agressifs font **quitter les joueurs**. En 2014, un vote les rend optionnels et inoffensifs.

### 9. HUZ REPLAY : Ankama et les bots sur Dofus (octobre 2026)
**Créateur** : un vétéran de Dofus qui défend globalement Ankama sur les prix, mais décrit une situation de crise.
- [00:00](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=0s) Inventaire : donjons, récolte, métiers, forgemagie, AvA, Koliséum, quêtes et succès sont tous bottés. Le marché est « scripté » : après une MAJ, tout est dataminé et acheté en une seconde.
- [01:00](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=60s) Tot (Ankama) : l'arrivée de l'IA permet aux bots de s'adapter « toujours plus vite ». Il demande aux joueurs d'arrêter d'acheter des kamas.
- [04:03](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=243s) La piste évoquée : des **QTE** de type CAPTCHA (un prototype existait sur la bêta Retro). Le créateur prévient qu'un bot couplé à une IA les passera.
- [09:07](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=547s) 80 à 100 bots dans les donjons Songes injecteraient **plus de 200 M de ressources par heure** (chiffre du créateur). Un modérateur humain pourrait les bannir à vue. Ankama devrait utiliser l'IA pour détecter.
- [17:14](https://www.youtube.com/watch?v=7Tl_ST2HcJM&t=1034s) Les teams « business » font de la R&D en bêta, spéculent et monopolisent les ressources. Ce sont des « parasites » qui rationalisent le jeu.

### 10. Dan Does Dev : « Why Does the Games Industry Reject Godot? » (2025)
- [00:08](https://www.youtube.com/watch?v=c9gFyAbt23w&t=8s) Trois freins : **adoption** (un cercle vicieux de recrutement), **maturité** (fonctions AAA manquantes), **sécurité**.
- [02:10](https://www.youtube.com/watch?v=c9gFyAbt23w&t=130s) Un jeu Godot se **décompile trivialement**, sources et assets compris. Exemple cité : *Diapers, Please* volé et revendu.
- [05:11](https://www.youtube.com/watch?v=c9gFyAbt23w&t=311s) En contrepoint : une documentation exemplaire, une prise en main en quelques jours, le code source ouvert pour combler les manques, et le précédent de l'exode post-tarification Unity.

### 11. Clydiie : 12 jours avec Claude sur trois moteurs (novembre 2026)
**Créateur** : développeur Unreal expérimenté. Il fait refaire le même jeu d'action (inspiré d'Onimusha) sous Godot, Unity puis Unreal 5.
- [00:00](https://www.youtube.com/watch?v=gxeMisB4J9E&t=0s) Il commence par un **prototype de combat en capsules** : si le combat n'est pas fun, le reste ne sert à rien. Claude installe Godot lui-même dans son espace de travail.
- [02:00](https://www.youtube.com/watch?v=gxeMisB4J9E&t=120s) L'environnement restait plat jusqu'à ce qu'il fasse générer des **concept arts comme cible visuelle**. Les **limites d'usage** ont pris une grande partie des 8 jours sur Godot.
- [03:01](https://www.youtube.com/watch?v=gxeMisB4J9E&t=181s) Unity : Claude installe Unity Hub et Unity 6, puis pilote le moteur **en headless** par script. La version Unity est faite en environ 21 h (15 h effectives), en réutilisant l'acquis de Godot.
- [06:02](https://www.youtube.com/watch?v=gxeMisB4J9E&t=362s) Unreal : il faut l'éditeur ouvert, avec des crashs et des régressions en cascade. Il a failli abandonner.
- [07:03](https://www.youtube.com/watch?v=gxeMisB4J9E&t=423s) Ce qui a débloqué : **un changement, un test, une revue**, et un script pour un Unreal semi-headless.
- [11:09](https://www.youtube.com/watch?v=gxeMisB4J9E&t=669s) Bilan : plus de 700 tâches automatisées sur Unreal, environ 37 h. Il a dû passer à l'abonnement maximal. Ses trois conseils : combat en capsules, image cible, un changement à la fois.

### 12. Brendan Jowett : « I Gave Claude $15,000 To Build A Video Game! » (octobre 2026)
- [00:00](https://www.youtube.com/watch?v=tpbXZyRxWNY&t=0s) Le même jeu de survie sous Unreal + Blender, fait **quatre fois** : en 10 min, 1 h, 10 h et 100 h. La version 100 h a mobilisé 54 agents et plus de 25 milliards de tokens, soit **plus de 14 000 $ au prix de l'API**.
- [02:00](https://www.youtube.com/watch?v=tpbXZyRxWNY&t=120s) La version 10 min coûte environ 2,18 $ et 3,3 M de tokens. Elle n'est jouable que grâce aux assets Unreal existants.
- [19:00](https://www.youtube.com/watch?v=tpbXZyRxWNY&t=1140s) La version 100 h ajoute des systèmes **non demandés** (planeur, bateau). Le monde est grand et les assets externes sont gratuits et crédités. Aucune évaluation du *fun* n'est faite.

### 13. Waydot : « Are AI MMOs Actually Good Yet? » (novembre 2026)
- [00:05](https://www.youtube.com/watch?v=ICg972ImqaM&t=5s) Un site d'évaluation de modèles montre l'évolution sur un an : d'un **cube** en 2025 à un MMO 3D jouable en un seul prompt en 2026. Claude occupe les deux premières places.
- [07:11](https://www.youtube.com/watch?v=ICg972ImqaM&t=431s) World of ClaudeCraft : projet de 48 h, passé en open source avec plus de 90 contributeurs, puis **dérive crypto**. Waydot le déconseille.
- [09:12](https://www.youtube.com/watch?v=ICg972ImqaM&t=552s) Critiques : **27 boutons** à l'écran, saturation des couleurs, aucune direction. Une démo « prouver que l'IA peut », pas un jeu.
- [14:14](https://www.youtube.com/watch?v=ICg972ImqaM&t=854s) Lythravel : un dev solo, environ 16 zones (niveaux 1 à 50), donjons, montures. Il dit sur Reddit qu'il ne lit ni n'écrit vraiment le code et qu'il décrit les systèmes à Claude. Le jeu est jugé « raisonnablement bien fait ».
- [17:15](https://www.youtube.com/watch?v=ICg972ImqaM&t=1035s) Pourquoi l'IA : un MMO, c'est « client, serveur, trop de systèmes ». Sans IA, il lui aurait fallu des années.
- [18:17](https://www.youtube.com/watch?v=ICg972ImqaM&t=1097s) **6 joueurs simultanés au maximum, environ 1 000 inscrits.** Il viserait 50 à 100 joueurs. L'humain reste nécessaire pour que « tout s'emboîte ».

### 14. Stefan 3D AI : Opus 5.5 et un clone de WoW en 36 h (septembre 2026)
- [00:00](https://www.youtube.com/watch?v=doR2RhsneRA&t=0s) Le dossier préparatoire est énorme : références, centaines d'images choisies, ses « skills » de création de personnages, **Unity MCP + Blender MCP** et une API de génération d'assets.
- [04:02](https://www.youtube.com/watch?v=doR2RhsneRA&t=242s) L'agent fait du **greybox**, joue, puis itère, avec environ 10 sous-agents en parallèle.
- [07:03](https://www.youtube.com/watch?v=doR2RhsneRA&t=423s) Bilan : 7,85 milliards de tokens (99 % en cache), environ 2 200 $ au prix de l'API, 100 % de son quota hebdomadaire, environ 7 000 crédits d'assets.
- [20:10](https://www.youtube.com/watch?v=doR2RhsneRA&t=1210s) Sa propre conclusion : pour rendre le jeu fun, il faut du talent. L'exécution par l'IA est bluffante, la conception reste humaine.

### 15. JORMXO : « Où est notre MMORPG de rêve ? » (novembre 2026)
- [01:01](https://www.youtube.com/watch?v=DuL7ygRcGIA&t=61s) Il relaie des projets Reddit : Pawbound, MMO inspiré de Ragnarok fait en environ 30 jours, et Lythravel, fait avec Claude Code en environ 6 semaines.
- [02:02](https://www.youtube.com/watch?v=DuL7ygRcGIA&t=122s) Son envie : **combiner des systèmes éprouvés** (événements dynamiques de GW2, combat de BDO, métiers de RuneScape). Il rappelle qu'il faut toujours réseau, sécurité, DA et une **vision tenue**.

### 16. Spacepig22 : sprites « Donkey Kong Country » par pré-rendu 3D (2025)
- [05:02](https://www.youtube.com/watch?v=3PVnKZr0x3o&t=302s) Modèles en pièces rigides, textures fractales. **Exagérer** les détails : ce qui se voit en HD disparaît en sprite.
- [07:03](https://www.youtube.com/watch?v=3PVnKZr0x3o&t=423s) Fichier de base référencé dans tous les fichiers d'animation. Caméra **longue focale** (60 mm) à 45°, rendu carré 1K, grille de pixels modélisée, éclairage fixe à deux lumières.
- [10:04](https://www.youtube.com/watch?v=3PVnKZr0x3o&t=604s) Retoucher le modèle pour la basse résolution : pupilles d'au moins un pixel calées sur la grille, yeux en shader pur noir et pur blanc, mèches épaissies.
- [15:07](https://www.youtube.com/watch?v=3PVnKZr0x3o&t=907s) Rendre au moins 4 fois plus grand (en puissance de 2), réduire en **bilinéaire**, convertir en **palette indexée** (16 couleurs SNES) et choisir le tramage.
- [18:10](https://www.youtube.com/watch?v=3PVnKZr0x3o&t=1090s) **Automatisation** : une action Photoshop enregistrée puis un batch sur tout le dossier de rendus. Il reste une retouche manuelle des yeux.

---

## Ce que disent les commentaires

Les thèmes sont classés par poids : fréquence × likes. Les citations sont courtes et traduites quand nécessaire, le reste est paraphrasé.

### Thème 1 : « Ton MMO ne sera pas différent ». Le scepticisme de principe (très fort)
- Josh Strife Hayes : « Yeah, but my game will be different. » (**1 600 likes**). Recette satirique du MMO Kickstarter (fausse vidéo, toutes les features promises) : **1 100 likes**. « Une tonne d'argent » répété cinq fois : 546 likes. L'analogie du chemin de gravier et de l'autoroute : 303 likes.
- Birthright : « In 2 months: avoid this early game dev mistakes » (214 likes) et « and he was never heard of again » (26 likes). Un commentaire prévoit franchement l'échec, sans méchanceté : les chances sont contre un MMO solo.
- **Nuance forte** : des développeurs conseillent de *construire quand même* un petit serveur autoritaire pour apprendre, puis d'essayer de le tricher avec Cheat Engine (100 likes), ou de commencer par un MUD (18 likes). Le rappel des Gower et de RuneScape (57 likes) et la liste de MMO faits seuls (Sherwood Dungeon, 8BitMMO, 45 likes) nuancent le « c'est impossible ».

### Thème 2 : admiration pour les solos qui avancent vraiment (fort)
- Noia : « faire tout un MMO seul, c'est fou » (477 likes). « Personne ne finit un MMO, mais toi tu as une chance » (442 likes). La transparence sur les dépenses et la discipline sont saluées (142 likes).
- Birthright : « enfin un indé qui connaît vraiment le génie logiciel » (46 likes).
- Waydot : le développeur de Lythravel remercie dans les commentaires. Il a 5 joueurs en ligne pour la première fois depuis longtemps (128 likes). Cela confirme l'ordre de grandeur de l'audience.
- **Leçon des commentaires** : on respecte la **régularité** (devlog toutes les 2 semaines), la **transparence** (coûts, erreurs) et la compétence technique visible.

### Thème 3 : l'enthousiasme technique pour SpacetimeDB, et ses angles morts (très fort en likes)
- « he didn't say "AI" once so it must be good » (**10 000 likes**). C'est le signal le plus net du corpus : le public valorise une techno qui ne se vend **pas** sur l'IA.
- Blagues sur la hype (« 10 ans d'expérience SpacetimeDB exigés », 3 500 likes), sur l'outil devenu plus gros que le jeu (2 000 likes), éloges de la présentation (415 à 1 000 likes).
- Témoignage : un développeur a construit toute l'architecture de son jeu autour de SpacetimeDB et dit qu'il n'aurait pas pu tout faire seul sans (75 likes). Un autre a retrouvé l'espoir de faire un jeu « réservé aux gros studios » (160 likes).
- **Critiques** :
  - « colocaliser calcul et données, c'est l'avant-cloud, des procédures stockées améliorées » (271 likes) ;
  - un benchmark jugé inéquitable, puisque Postgres n'était pas en mémoire (21 likes) ;
  - un scepticisme général envers les présentations « révolutionnaires » (46 likes) ;
  - une licence floue sur le nombre d'instances autorisées (20 likes) ;
  - la licence n'est que source-available, avec une ouverture promise sous 4 ans (précision ajoutée au commentaire de 1 900 likes).

### Thème 4 : le netcode est une souffrance, le tour par tour un refuge (moyen-fort)
- Tom Weiland : le cycle « ça ne marche pas / ça marche et je ne sais pas pourquoi » (2 600 likes). « J'ai choisi le LAN : si un tricheur gâche la partie, tu vas le frapper » (2 400 likes). « Les joueurs ne connaissent pas ces complications » (748 likes).
- Des conseils techniques très likés : CharacterController plutôt que rigidbody pour un mouvement identique client/serveur (388 likes). Écraser l'état local avec celui du serveur puis re-simuler les inputs en tampon (69 likes).
- « Je suis content d'être resté en 2D sans physique, où les millisecondes comptent peu » (10 likes). Un développeur en **tour simultané sur grille** n'a pas ces douleurs (7 likes). Pas de multijoueur en ligne pour un premier projet (61 likes).

### Thème 5 : anti-bot. Nostalgie RuneScape et colère Dofus (fort)
- RuneScape : les commentaires sont surtout **nostalgiques**. Le loot des bots tués par un random event (1 300 likes), les events dangereux qui manquent (413 likes).
- **Les random events ont aussi fait partir des humains** : « après 9 fois en 20 minutes, j'ai arrêté de jouer » (101 likes). « Une gêne légère », quand la téléportation dans un jeu en clic-pour-bouger coûte en fait de longues minutes (99 likes). Un joueur raconte être resté bloqué une heure dans un event qu'il ne comprenait pas, faute d'anglais (25 likes).
- Mécanique révélée en commentaire : Jagex changeait les **ID d'objets** dans les events à chaque MAJ pour piéger les bots. Rester bloqué valait un ban (157 likes). Les rumeurs anti-random-events venaient de créateurs de bots (19 likes).
- Dofus : « 20 ans plus tard, rien ne change » (126 likes). Idée ironique d'un « donjon où on tape les bots bannis » (121 likes).
- **La proposition la plus likée est une modération IA** qui analyse les logs de jeu de chaque compte sur 3 mois pour classer joueur ou bot, pour quelques centimes par utilisateur (68 likes).
- Les QTE sont rejetés : ils avantagent les bots, et « grâce à l'IA, tu fais un bot socket en 1 semaine » (9 likes). Les joueurs demandent de la **visibilité** sur les résultats et des contrôles **ciblés**, pas des contraintes pour tout le monde (14 likes).
- Un joueur fait le lien avec l'économie : tant que s'équiper passe par le farm et l'HDV plutôt que par le jeu, l'achat de kamas restera inévitable. Il cite WoW comme contre-exemple (7 likes).

### Thème 6 : Godot. Affection des indés, doute de l'industrie (fort)
- « J'utilise Godot pour ne pas avoir de job corporate » (**5 300 likes**). « Battlefield 6 utilise Godot pour son éditeur de cartes » (3 500 likes). Le parallèle avec Blender, longtemps méprisé (1 800 likes).
- La décompilation surprend (1 500 likes). Des développeurs corrigent aussitôt : Unity et Unreal se décompilent aussi, et Godot propose l'export en tokens binaires et le chiffrement (317 et 311 likes).
- Critiques de fond : pas de support dédié (1 800 likes), une communauté d'entraide jugée moins bonne (214 likes), des fonctions qui prennent des années à arriver (58 likes), une gestion de la VRAM à l'exécution limitée en 3D (22 likes). En revanche, **en 2D, le moteur brille** (23 likes).

### Thème 7 : les jeux faits par Claude. Bluffant mais « Temu » (très fort)
- Brendan Jowett : « this is farcry from Temu » (**1 600 likes**). « Now make it Fun... and that's the difficult part » (**1 000 likes**). « Seuls les développeurs d'asset flips doivent s'inquiéter » (108 likes).
- Stefan 3D AI : « En 2018, ça aurait levé des fonds sur Kickstarter » (**1 700 likes**). « Les avocats de Blizzard voudraient votre adresse » (1 000 likes). « Le 90 % restant devient 99 % avec l'IA » (32 likes).
- Clydiie : merci pour un *vrai* projet et un workflow montré, pas un clickbait « AAA en 3 h » (68 likes). Le résultat est bon **parce qu'il est déjà développeur** (41 likes). « Les SFX de Claude se ressemblent tous » (74 likes).
- **Conseils pratiques plébiscités** :
  - ajouter une touche **F9 de rapport de bug** qui capture l'état du jeu et une capture d'écran, puis laisser un agent traiter les rapports (**510 likes**) ;
  - générer les personnages via une API 3D (rig et animation inclus) plutôt que dans Blender (59 likes) ;
  - faire auditer la maintenabilité du code par un vrai développeur (54 likes).
- Waydot : « la raison de se connecter au jour 400 n'est pas encore automatisée » (13 likes). Un développeur MMO solo (Unity + 80 % Claude Code) rappelle que **la plupart des MMO IA ratent le M** : zones cloisonnées, faible distance d'affichage, combien de joueurs par zone ? (2 likes, mais l'argument est central).

### Thème 8 : le pré-rendu 3D vers sprite. Désir esthétique et méfiance envers l'IA (fort)
- « Pre rendered graphics are so cool » (1 000 likes). « 8 ans de Photoshop sans connaître les actions » (391 likes). Rare utilisait DeBabelizer pour « SNESifier » les palettes (957 likes).
- « Subscribed for the AI hate » (242 likes). Une artiste se dit soulagée par la note anti-IA du créateur (31 likes). Je n'ai pas vu cette note dans le transcript ; elle est sans doute à l'écran ou en description.
- Les outils de romhack et de sprite sont jugés « faits par des programmeurs, pour des programmeurs » (152 likes). Il existe une demande d'outils accessibles.

---

## Ce que les joueurs veulent / ne veulent pas / ne veulent plus

### Ils veulent
- **Un développeur qui montre son travail réel** : workflow, coûts, erreurs, régularité. C'est la confiance construite par le devlog (Noia, Birthright, Clydiie).
- **Une action anti-bot visible et ciblée**, éventuellement par IA sur les logs, avec des bans qui tiennent dans le temps.
- **Du fun, pas des systèmes.** C'est la critique n°1 des jeux faits par IA (1 000 likes).
- **Des systèmes éprouvés recombinés** (JORMXO), plutôt qu'une « révolution » de plus.
- **Une esthétique pré-rendue ou pixel soignée**, faite avec intention.
- **Un outil qui n'a pas besoin de se vendre sur l'IA** (10 000 likes sous SpacetimeDB).

### Ils ne veulent pas
- **Le clone « Temu »**, réchauffé à partir d'un MMO existant (WoW, Far Cry) : 1 600 likes.
- **Les CAPTCHA et QTE imposés à tous** : contournés par les bots, punitifs pour les humains (RuneScape, Dofus).
- **Les promesses sans preuve** : Kickstarter, feature lists infinies, Ashes of Creation cité comme repoussoir.
- **L'UI surchargée** des démos IA (27 boutons).
- **La dérive crypto** des projets IA ouverts (World of ClaudeCraft).

### Ils ne veulent plus
- **Les annonces « 20 ans de guerre contre les bots » sans résultat** (Dofus, 126 likes).
- **Les events anti-bot dangereux ou bloquants** (OSRS les a rendus optionnels par vote).
- **La vitrine « j'ai fait un AAA en 3 heures »** sans workflow ni assets crédités (68 likes).

---

## Évaluation par pilier (quand pertinent)

| Pilier | Ce que dit la passe YouTube | Signal pour nous |
|---|---|---|
| **Technique (backend)** | SpacetimeDB : élan fort, un témoignage solo crédible (Elegon). Orleans et SignalR sont viables mais lourds (Kubernetes). Le Node + WebSocket fait maison marche pour démarrer (Birthright). | La base-serveur transactionnelle est la voie solo. Prévoir rate limit, kill switches et vues par zone dès la v0. |
| **Technique (netcode)** | Le temps réel épuise les développeurs (prédiction, réconciliation). | Le tour par tour supprime ce coût. Il faut le **revendiquer** comme choix d'architecture. |
| **Technique (moteur)** | Claude pilote Godot et Unity en headless. Unreal est pénible. L'industrie doute de Godot, les indés l'adorent, et il brille en 2D. | Godot reste crédible pour un client 2D. Le web reste à évaluer à part (aucune vidéo ne compare web et Godot pour des agents). |
| **Coût / ops** | Environ 5 $/h pour BitCraft en temps réel (vendeur). « La bande passante est chère » à 1 000 clients en temps réel (Azure). Serveur dans un bureau pour une alpha (Noia). | Le tour par tour doit être chiffré par **test de charge**. Pas de cloud hyperscaler par défaut. |
| **Anti-bot / économie** | CAPTCHA et events : échec à long terme. Obfuscation, détection serveur, justice et économie moins farmable : mieux. Les joueurs Dofus veulent une détection IA et des résultats visibles. | La détection côté serveur (logs, comportement) et le design économique priment sur les QTE. |
| **Onboarding / UI** | Les MMO IA sont critiqués pour leur UI saturée et l'absence de direction. | L'UI doit être conçue, pas générée. |
| **DA / pipeline** | Le pré-rendu 3D vers sprites est documenté, automatisable et aimé. L'art IA est rejeté. Animation 2D : coût exponentiel, d'où des hybrides os + sprites (Noia). | Un pipeline Blender headless vers sprites isométriques, avec palette et grille contrôlées, est à privilégier face à la génération d'images brute. |
| **Social** | Birthright commence par « Club Penguin » (le social d'abord). « Les MMO IA ratent le M. » | Une carte partagée, le chat et le groupe dès la première démo. |
| **Gestion live** | Elegon : bouton feedback en jeu, playtest 24/7, hotfix sans déconnexion. Touche F9 de rapport de bug traitée par agent (510 likes). | La boucle joueur → agent → patch est le cœur de l'avantage d'un solo. |
| **Business / audience** | Josh : 40-50 % du budget en marketing, base de joueurs préalable indispensable. Lythravel : 6 joueurs simultanés. | La technique ne crée pas de public. Il faut un devlog régulier dès maintenant. |

---

## Divergences avec l'étude web (05-tech-ia) et apports nouveaux

Dossiers relus : `05-tech-ia/faisabilite-mmo-solo.md` et `05-tech-ia/moteur-et-architecture-agents.md`.

### Convergences (la passe YouTube confirme)
- **SpacetimeDB comme backend solo** : la vidéo Elegon confirme en pratique ce que le web tirait du blog vendeur. Elle ajoute des détails non relevés côté web : auto-hébergement Docker sur Railway, auth OIDC maison, timers par lignes planifiées, rate limit dans chaque reducer.
- **Kill switches, vues serveur anti-cartographie, chat non stocké** : idées déjà présentes côté web et confirmées en vidéo avec des horodatages.
- **Le tour par tour comme avantage netcode** : les commentaires de développeurs (Tom Weiland) le confirment indirectement.
- **Bot = menace n°1 et contrainte de design** : RuneScape et Dofus le confirment avec force.

### Divergences ou nuances
1. **Coût serveur.** Le web estime « quelques dizaines d'euros par mois jusqu'à environ 1 000 DAU » et « le coût serveur n'est pas le problème ». YouTube donne des chiffres plus élevés **pour du temps réel** : environ 5 $/h, soit environ 3 600 $/mois, pour BitCraft, et une bande passante « très chère » à 1 000 clients sur Azure. Ce n'est pas contradictoire, puisque notre jeu est au tour par tour. Mais l'estimation web reste **non prouvée** et doit être validée par un test de charge avec bots. Il faut aussi éviter les hyperscalers facturés à la bande passante.
2. **Le web recommandait une stack TypeScript plutôt que Godot pour les agents.** La passe YouTube montre Claude **très à l'aise avec Godot** : installation autonome, headless, résultat jugé « impressionnant » (119 likes). Le débat web contre Godot reste ouvert. YouTube n'apporte aucune preuve en faveur du web, faute de vidéo comparative à forte audience.
3. **Anti-bot par design.** Le web proposait un « tribunal communautaire » (Botany Bay) et la détection comportementale. YouTube ajoute une **contre-leçon** qui manquait :
   - tout défi **déterministe** se botte mieux qu'il ne se joue (Speedy Gnome) ;
   - les défis imposés **font fuir les humains** (tangle vine, OSRS) ;
   - les CAPTCHA se contournent par **crowdsourcing humain**.

   Côté Dofus, les joueurs **réclament** une détection IA. C'est un des rares usages de l'IA qu'ils plébiscitent.
4. **La décompilation du client Godot** est absente de l'étude web. Elle a peu d'impact sur un MMO à serveur autoritaire, mais elle compte pour le contenu non publié (dataminage, que HUZ décrit déjà sur Dofus). Il faut garder les données sensibles **côté serveur** et ne livrer au client que ce qui est révélé.
5. **L'audience.** Le web propose un « mégaserveur conçu pour 500 à 3 000 joueurs simultanés ». YouTube montre que les MMO solo IA de 2026 plafonnent à **une poignée de joueurs simultanés** (Lythravel : 6). Le vrai risque n'est pas l'infra, c'est le **remplissage**. Il vaut mieux concevoir un jeu qui reste fun à 20 joueurs connectés.

### Apports nouveaux (absents du web)
- **La touche F9 de rapport de bug traitée par agent** (510 likes) : une capture de l'état du jeu et une capture d'écran, qui entrent directement dans la boucle d'agents.
- **La méthode Clydiie** : combat en capsules, puis image cible, puis un changement à la fois. Et le coût réel des **limites d'usage**, qui ont pris la majorité de ses 8 jours sur Godot.
- **Les ordres de grandeur de coût Claude** : 2,18 $ pour 10 min, environ 2 200 $ pour 36 h, plus de 14 000 $ pour 100 h avec 54 agents, aux prix de l'API.
- **La recette concrète du pré-rendu** : longue focale, grille de pixels modélisée, rendu 4x, réduction bilinéaire, palette indexée, batch, et exagération des détails.
- **L'hybride sprites + os** pour éviter l'explosion combinatoire des animations par arme (Noia).
- **La stratégie de démos par mécanique**, sans dévoiler la suite (Birthright), pour éviter l'effet Ashes of Creation.
- **La perception de la marque** : vendre une techno ou un jeu **sans le mot IA** rapporte (10 000 likes).

---

## Leçons concrètes pour notre tactical MMORPG

### À faire
1. **Revendiquer le tour par tour comme choix d'ingénierie.** Pas de prédiction ni de réconciliation : le client envoie une intention, le serveur valide. Le dire dans les devlogs, car les développeurs le comprennent immédiatement.
2. **Backend base-serveur transactionnelle** (SpacetimeDB ou équivalent). Dès la v0, appliquer le **gabarit de reducer Elegon** : contrôle du compte, validation, rate limit par action, puis mutation.
3. **Kill switches par système** (échange, HDV, craft, événements) et **hotfix sans déconnexion**, dès la première alpha.
4. **Vues par zone ou par carte** : le client ne reçoit que ce qu'il voit. Recettes et drops non découverts restent côté serveur (contre le dataminage décrit sur Dofus).
5. **Anti-bot côté serveur et par l'économie, pas par CAPTCHA** :
   - journaliser chaque action de combat et de récolte ;
   - détection comportementale par agent, hors ligne ;
   - bans par vagues différées ;
   - **un bilan public régulier**, demandé par les joueurs.
6. **Aucun contenu répétable strictement déterministe et rentable.** S'il existe un « parcours parfait » rejouable, un bot le fera mieux. Il faut de la variation (placement, IA ennemie, objectifs) **sans** punir l'humain distrait.
7. **Test de charge avec 1 000 clients bots headless** avant tout chiffrage d'hébergement. Préférer un serveur dédié à forfait de bande passante (Hetzner, OVH) à un hyperscaler.
8. **Boucle feedback → agent** : un bouton de feedback en jeu et une touche de rapport de bug qui joint l'état sérialisé du combat (graine + commandes) et une capture. Un agent trie, reproduit dans le simulateur, puis propose un patch.
9. **Méthode de prod avec Claude** :
   - prototype du combat en primitives (cases et pions gris) jusqu'à ce qu'il soit fun ;
   - **image cible** pour chaque écran ou carte ;
   - **un changement, un test** ;
   - moteur piloté en headless ;
   - budget d'abonnement dimensionné, car les limites d'usage sont le goulot réel.
10. **Pipeline DA « Blender headless vers sprites isométriques »** inspiré de Spacepig22 :
    - caméra isométrique fixe et longue focale ;
    - grille de pixels modélisée et rendu 4x ;
    - réduction bilinéaire, palette indexée par biome ou classe ;
    - script batch, avec des détails exagérés pour la petite taille.

    Ce pipeline est piloté par agents, reproductible, et **ne relève pas de la génération d'image IA** aux yeux des joueurs.
11. **Animations hybrides** : corps en frames pré-rendues, armes et accessoires en pièces séparées montées par os. On évite ainsi N armes × M animations × 8 directions.
12. **Démos par mécanique** façon Birthright, avec le **social d'abord** (carte partagée, chat, groupe). Ne pas annoncer la feuille de route complète.
13. **Devlog régulier** (toutes les 2 semaines), transparent sur les coûts (tokens, serveurs) et les erreurs. C'est ce que les commentaires récompensent, et c'est le seul remède au pilier « base de joueurs » de Josh.
14. **Concevoir pour une faible population** : le jeu doit rester vivant à 20-50 joueurs connectés (PvE en groupe, échanges asynchrones, HDV), avant de rêver au mégaserveur.

### À éviter
- **Le clone recombiné d'un MMO existant** : « Temu » est l'insulte la plus likée du corpus.
- **Vendre le jeu sur l'IA.** Montrer le résultat et le savoir-faire. L'IA est un outil de prod, pas un argument marketing.
- **Les CAPTCHA, QTE ou events punitifs** comme anti-bot principal.
- **L'UI générée sans direction** (la démo aux 27 boutons).
- **Unreal pour ce projet** : pénible même pour un expert piloté par Claude, et sans intérêt pour du 2D isométrique.
- **Le cloud hyperscaler facturé à la bande passante** avant d'avoir mesuré.
- **Annoncer une feuille de route exhaustive** (effet Ashes of Creation).
- **Toute association crypto** ou NFT, même par une communauté open source (World of ClaudeCraft).

### Idées à voler
- **Le double immobile** (Tom Weiland) : calculer dans un repère fixe ce qui bouge visuellement. Utile pour des plateformes ou cartes mobiles en combat.
- **Les tables d'événements** pour le chat et les notifications : diffusées, jamais stockées.
- **Les lignes planifiées** pour cooldowns, expirations HDV et buffs longs.
- **Le client légèrement différent par joueur** (Jagex 2011), en version moderne : protocole versionné et champs permutés par build, pour casser les bots « socket » à chaque patch.
- **Le loot des bots tués** comme spectacle communautaire (souvenir RuneScape à 1 300 likes), à rapprocher du « donjon des bots bannis » rêvé par les joueurs Dofus (121 likes). Ce serait un événement scénarisé à partir de bots *déjà prouvés*.
- **Un site compagnon généré depuis les mêmes bindings serveur** (armurerie des personnages, carte, alertes de boss sur Discord), comme Keone le prévoit.

---

## Sources

Vidéos (vues et dates relevées les 3 et 4 décembre 2026) :
- Josh Strife Hayes, *5 Things you need to make an MMO*, 03/05/2021 : https://www.youtube.com/watch?v=y692Z0C1dOM
- Noia Dev, *1 Year of Game Development : Noia Online*, 19/05/2023 : https://www.youtube.com/watch?v=0wKo5WSImYY
- Birthright, *Building an MMO the hardest way possible [Devlog]*, 26/02/2025 : https://www.youtube.com/watch?v=qb4LVY2CFNY
- SpacetimeDB, *A breakthrough in game dev - SpacetimeDB 1.0*, 04/03/2025 : https://www.youtube.com/watch?v=kzDnA_EVhTU
- SpacetimeDB, *How Do You Build an MMO on Your Own? (with Keone Somers)*, 20/11/2026 : https://www.youtube.com/watch?v=663LCFrWx54
- Al Dente Software, *Making a Runescape-inspired MMO in Godot - Project overview and architecture*, 03/07/2025 : https://www.youtube.com/watch?v=Gfwjj6yGypo
- Tom Weiland, *Why Making Multiplayer Games SUCKS*, 08/09/2021 : https://www.youtube.com/watch?v=eQt7TwCr6ao
- Colonello, *How Cheaters Defeated RuneScape's Best Bot Detection - A Documentary*, 02/12/2025 : https://www.youtube.com/watch?v=B8i26g45WeY
- HUZ REPLAY, *ANKAMA RÉAGIT AUX BOTS SUR DOFUS*, 29/10/2026 : https://www.youtube.com/watch?v=7Tl_ST2HcJM
- Dan Does Dev, *Why Does the Games Industry Reject Godot?*, 01/08/2025 : https://www.youtube.com/watch?v=c9gFyAbt23w
- Clydiie, *I Spent 12 Days Making a Game With Claude... I Almost Quit*, 12/11/2026 : https://www.youtube.com/watch?v=gxeMisB4J9E
- Brendan Jowett, *I Gave Claude $15,000 To Build A Video Game!*, 29/10/2026 : https://www.youtube.com/watch?v=tpbXZyRxWNY
- Waydot, *Are AI MMOs Actually Good Yet?*, 05/11/2026 : https://www.youtube.com/watch?v=ICg972ImqaM
- Stefan 3D AI, *This Is What Opus 5.5 Max Built in 36 Hours for 2,175 USD*, 28/09/2026 : https://www.youtube.com/watch?v=doR2RhsneRA
- JORMXO, *AI Can Make Games Now… So Where's Our DREAM MMORPG?!*, 11/11/2026 : https://www.youtube.com/watch?v=DuL7ygRcGIA
- Spacepig22, *How I Made Those "Donkey Kong Country" Style Sprites*, 13/06/2025 : https://www.youtube.com/watch?v=3PVnKZr0x3o

Dossiers de l'étude web relus :
- `docs/etude/05-tech-ia/faisabilite-mmo-solo.md`
- `docs/etude/05-tech-ia/moteur-et-architecture-agents.md`
