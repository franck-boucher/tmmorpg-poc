# Droits IA : peut-on vendre un jeu fait avec Claude, fal et compagnie ?

> Recherche du 5 décembre 2026. Sources primaires lues ce jour (conditions, pages de prix, docs officielles). Hypothèse : tu résides en France, donc dans l'EEE (Espace économique européen). Ce document n'est pas un avis juridique. Il dit ce que les textes disent, et où ils sont flous.

## Réponse directe

1. **Non, tu n'as pas besoin de 55 k€.** La clause « non commerciale » existe bien dans les conditions grand public d'Anthropic pour l'EEE, et elles couvrent Max **et Ultra** : changer d'abonnement individuel ne la fait pas disparaître. Elle disparaît avec les offres sous conditions commerciales : **Team**, Enterprise ou clé API. La v1 a raté la sortie bon marché : **Team** (1 siège premium + 1 standard) coûte **120 $/mois** (payé à l'année) **ou 150 $/mois** (au mois), hors taxes, contre 100 $ pour Max.
2. **Je te conseille Team avant d'écrire le premier code de production** (le code du POC compris, s'il doit finir dans le jeu vendu). L'écart est de 20 à 50 $/mois. En échange, la cession des sorties devient propre et l'absence d'entraînement sur tes contenus est garantie par contrat (sur Max, tu peux seulement la désactiver dans les réglages). **Mais Team a trois conditions, vérifiées sur les pages d'aide d'Anthropic** : une **adresse e-mail professionnelle** (un nom de domaine à toi, pas Gmail) ; **au moins deux membres** ; et la mention que Team « n'est pas prévu pour un usage individuel ». Chaque siège est nominatif. Il te faut donc une **vraie deuxième personne** qui utilise son siège (testeur, proche qui t'aide). Sans elle, voir le point 3.
3. **Changer de fournisseur n'est pas nécessaire si Team marche pour toi.** Sinon, c'est la vraie solution de repli bon marché : les conditions grand public d'OpenAI pour l'EEE (ChatGPT, avec Codex inclus dans Plus et Pro) contiennent une annexe qui encadre l'usage commercial. Il est donc **prévu**, pas interdit. La clé API Anthropic dans Claude Code reste possible, mais coûte 1 000 à 8 000 $/mois à ton rythme (§3).
4. **L'IA du jeu lui-même** (PNJ qui parlent, génération à la volée pour les joueurs) passe **toujours par une clé API** facturée à l'usage, jamais par un abonnement. Ça, c'est vrai quelle que soit l'offre.
5. **Pour les assets** : fal convient si le modèle affiche le badge « Commercial use », mais le badge n'est pas une garantie (deux contre-exemples vérifiés au §5). Ne fais jamais tourner FLUX [dev] chez toi pour un jeu commercial. Pour la musique : Suno payant, ou les modèles marqués commerciaux sur fal. Eleven Music est utilisable dans un jeu indé sur ses plans payants, mais devient payant « Enterprise » au-delà de 500 000 $ de revenus du jeu.

---

## 1. Anthropic : ce que disent vraiment les textes

### 1.1 Quel contrat s'applique à ton abonnement Max ?

La page officielle de Claude Code est sans ambiguïté ([Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)) :
- les **Commercial Terms** s'appliquent « for Team, Enterprise, and Claude API users » ;
- les **Consumer Terms** (conditions grand public) s'appliquent aux plans Free, Pro, Max et Ultra.

Donc ton abonnement Max, Claude Code compris, relève des Consumer Terms.

### 1.2 La clause « non commerciale » : texte exact et portée

**Version lue** : [Consumer Terms](https://www.anthropic.com/legal/consumer-terms), en vigueur depuis le 8 octobre 2025. Contractant : Anthropic Ireland. Ces conditions s'appliquent aux consommateurs résidant dans l'EEE ou en Suisse.

**Où est la clause.** Elle n'a pas de section à elle. C'est un paragraphe titré *Non-commercial use only*, rangé dans la section 11 (« Disclaimer of warranties, limitations of liability, and indemnity »). Il dit en substance que tu acceptes de ne pas utiliser les Services « for any commercial or business purposes ». La même phrase ajoute qu'Anthropic n'est pas responsable de tes pertes de bénéfices ou d'activité.

**Ce qu'elle vise.** Elle vise **l'usage du service** (« use our Services »). Elle ne parle pas des outputs (les sorties : code, textes). Mais elle les touche par ricochet (voir 1.3).

**Pourquoi elle est là.** Le préambule définit le « consommateur » comme quelqu'un qui agit « entièrement ou principalement » hors de son activité professionnelle. Le droit européen de la consommation protège fortement les consommateurs. Cette clause permet à Anthropic d'exclure les pertes commerciales de sa responsabilité. C'est une lecture plausible, pas une certitude : le texte ne donne pas sa raison d'être.

**Une deuxième mention, plus étroite.** La section 2 limite à un usage personnel et non commercial les accès **d'évaluation** (essais limités). Ça ne concerne pas un abonnement Max payé.

**Hors EEE.** Vérifié sur la source primaire : la version américaine ([consumer-terms/US](https://www.anthropic.com/legal/consumer-terms/US), contractant Anthropic PBC, même date) **n'a pas** le paragraphe *Non-commercial use only*. Elle ne garde que la limite sur les accès d'évaluation. La clause est donc propre à la version EEE et Suisse. Ça ne t'aide pas : tu résides en France.

### 1.3 À qui appartiennent les outputs ?

- **Consumer Terms, section 4.** Anthropic te cède « all our right, title, and interest (if any) » sur les outputs, **sous réserve que tu respectes les conditions**.
- **Commercial Terms, section B** ([texte](https://www.anthropic.com/legal/commercial-terms), version du 17 juin 2025). Anthropic reconnaît que le client « owns its Outputs », puis cède ses droits éventuels. Mêmes réserves. S'y ajoutent deux choses que les Consumer Terms n'ont pas :
- **pas d'entraînement** sur tes contenus, écrit dans le contrat. Sous Consumer Terms (section 4), l'entraînement est actif sauf si tu le désactives dans tes réglages ; même désactivé, il reste possible sur tes retours (pouce haut ou bas) et sur les conversations signalées pour sécurité ;
- une **garantie contre les plaintes en propriété intellectuelle** (section K.1 : Anthropic te défend si un tiers t'attaque à cause d'un usage payant autorisé ou d'une sortie obtenue ainsi). **Mais sa portée est étroite pour un jeu.** La section K.3 l'exclut quand la plainte vient de **sorties que tu as modifiées** ou de leur **combinaison avec du contenu non fourni par Anthropic**. Or un jeu, c'est exactement ça. Ne compte pas sur cette garantie comme sur une assurance.

**Ce que ça change concrètement.** La cession est conditionnelle (« sous réserve de respecter les conditions »). En théorie, si tu fais un usage commercial sous Consumer Terms, cette condition n'est pas remplie. Mais deux faits relativisent beaucoup le risque :
1. **Anthropic ne revendique nulle part la propriété des outputs.** Aucune clause ne dit qu'ils lui reviennent si tu enfreins les conditions. Le « (if any) » reconnaît qu'Anthropic n'a peut-être aucun droit à céder.
2. **En droit européen, une sortie générée sans apport créatif humain n'est probablement pas protégée par le droit d'auteur** : il faut une création intellectuelle propre à un auteur humain. Ce qui protège ton jeu, c'est surtout ton apport : choix, assemblage, direction, retouches, univers. La cession d'Anthropic pèse peu de toute façon.

**Le vrai risque est contractuel.** Le paragraphe « Termination » (section 13 des Consumer Terms) permet à Anthropic de suspendre ou fermer ton compte sans préavis en cas de violation importante. Perdre ton outil principal au milieu de la production, c'est ça le danger concret. S'y ajoute un risque d'image lors d'un audit (éditeur, investisseur, rachat) : quelqu'un demandera sous quelles conditions le code a été produit.

### 1.4 Le runtime du jeu : ce qui est obligatoire, quelle que soit l'offre

- Un abonnement ne peut pas servir tes joueurs. La page Claude Code réserve l'authentification par abonnement (OAuth, valable pour Free, Pro, Max, Ultra, Team et Enterprise) à l'usage « ordinary » de Claude Code et des applications d'Anthropic. Les développeurs de produits doivent passer par une clé API (Console). Il est interdit de faire passer les requêtes de tes utilisateurs par un abonnement ([même page](https://code.claude.com/docs/en/legal-and-compliance)).
- La même page précise que les limites annoncées de Pro, Max et Ultra supposent un usage « ordinary, individual » de Claude Code et de l'Agent SDK. Des dizaines d'agents en parallèle plusieurs heures par jour peuvent donc buter sur des plafonds supplémentaires. Ce n'est pas une interdiction, mais un abonnement n'est pas un forfait illimité.
- La [Usage Policy](https://www.anthropic.com/legal/aup) (en vigueur depuis le 12 novembre 2026) impose à tout chatbot ou agent qui parle à des utilisateurs externes de **dire qu'il s'agit d'une IA**, au moins au début de chaque session ou dans l'interface. Pas besoin de nommer Claude. Elle interdit aussi de glorifier la violence graphique ou le gore : c'est à surveiller pour des PNJ générés dans un univers PEGI 16, pas un blocage.
- **Bonus que tu as déjà.** Max inclut **100 $/mois de crédits API** sur la Console, donc sous conditions commerciales (Ultra : 200 $ ; Team : 20 $ par siège standard et 100 $ par siège premium, mis en commun, plafond 500 $). Ils couvrent l'API, l'Agent SDK et Managed Agents, **mais pas Claude Code**. Ils expirent chaque mois, sans report ([doc crédits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)). Ils suffisent pour prototyper des PNJ.

---

## 2. Ce que la v1 a affirmé : juste ou exagéré ?

Ce que la v1 a écrit ([03-production-business.md](../../propositions/p1-lendemort/03-production-business.md) §3.7, §8.4, R4 ; [SECRETS-DU-SUCCES.md](../../etude/00-synthese/SECRETS-DU-SUCCES.md) Q1 et P0) : une clause non commerciale rend la chaîne de droits du code fragile. C'était le « risque juridique n°1 » (16 à 20 sur 25). La v1 en faisait une **porte bloquante S0** : écrire à Anthropic et attendre une confirmation écrite avant le 31 janvier 2027. À défaut, il fallait basculer sur l'API pour **~55 k€** avant le lancement.

| Affirmation v1 | Verdict |
|---|---|
| Max relève des Consumer Terms, qui contiennent une clause non commerciale pour l'EEE | **Juste**, vérifié ce jour |
| La cession des outputs dépend du respect des conditions | **Juste**, mais Anthropic ne revendique aucun output : la « chaîne de droits fragile sur tout le code » est **exagérée** |
| Seule alternative chiffrée : l'API, ~55 k€ | **Incomplet.** La v1 citait bien Team et Enterprise (§3.7), mais avec un prix « à vérifier », et n'a chiffré que l'API. Team coûte 120 à 150 $/mois hors taxes, sous conditions (2 membres, e-mail pro) |
| Porte bloquante : attendre une réponse écrite d'Anthropic | **Disproportionné.** Une réponse du support n'engage pas grand-chose ; changer d'offre règle la question pour peu d'argent. Seule question utile à poser, aux ventes et non au support : Team pour un dev solo avec un deuxième membre réel |
| Le calcul API lui-même (2 000 à 4 000 €/mois) | **Pas absurde, plutôt bas** pour de la production à plusieurs agents (voir §3). Raison de plus pour ne pas passer par l'API pour coder |

Bilan : les faits étaient bons, la gravité et le remède étaient faux.

---

## 3. Les options et leur coût réel

Prix publics relevés le 5 décembre 2026 sur [claude.com/pricing](https://claude.com/pricing) et sur la [page d'aide Team](https://support.claude.com/en/articles/9266767-what-is-the-team-plan). En dollars, hors taxes. La page d'aide précise que ce sont les prix américains : prix, devise et taxes varient selon le pays. Le prix exact pour la France s'affiche sur claude.ai/upgrade. En tant que particulier, ajoute la TVA française (20 %).

| Option | Conditions | Coût pour toi | Usage Claude Code | Remarques |
|---|---|---|---|---|
| **Max (actuel)** | Consumer Terms (clause non commerciale EEE) | 100 $/mois | 5× Pro, par tranche de 5 h et par semaine | + 100 $/mois de crédits API (hors Claude Code) |
| **Ultra** | Consumer Terms | 200 $/mois | 10× Pro par semaine, sans limite de 5 h (comptes vérifiés) | Même problème que Max. + 200 $/mois de crédits API |
| **Team, 1 premium + 1 standard** | **Commercial Terms** | **150 $/mois** (au mois) ou **120 $/mois** (à l'année) | Siège premium : 6,25× l'allocation Pro par session, avec limites hebdo | Minimum **2 membres**, e-mail pro obligatoire pour le créateur, « pas prévu pour un usage individuel », sièges nominatifs. Pas d'entraînement par défaut. + 120 $/mois de crédits API mis en commun. Crédits d'usage achetables au-delà des limites |
| **Enterprise** | Commercial Terms | 20 $/siège/mois + usage au tarif API, **20 sièges minimum**, facturé à l'année | Oui | Au moins 4 800 $/an d'avance avant le moindre usage : inadapté |
| **API seule (Console)** | Commercial Terms | À l'usage | Oui, avec une clé API | Voir le calcul ci-dessous |

**Le calcul API, refait à partir de tes vrais journaux.** Claude Code enregistre la consommation de chaque requête sur ton Mac. J'ai valorisé ces données au tarif public d'Opus 5.5 ([grille officielle](https://platform.claude.com/docs/en/about-claude/pricing)) :
- entrée 4 $, sortie 20 $ par million de jetons (« jeton » = morceau de mot) ;
- écriture en cache 5 $ (cache de 5 min) ou 8 $ (cache d'1 h) ;
- lecture en cache 0,20 $.

Pour comparer : Sonnet 5.5 coûte 2 $ / 10 $ et Haiku 5.5 0,10 $ / 0,50 $.

- **Toute l'étude et les propositions v1** (3 jours, ~12 heures actives, jusqu'à des dizaines d'agents en parallèle) : **~590 $** en équivalent API.
- **Un autre de tes projets perso, sur 34 jours de travail régulier** : ~1 030 $, soit **~30 $/jour, ~900 $/mois**.
- **Coût moyen d'une heure d'agent** : **15 à 20 $** sur Opus 5.5. Attention, c'est une estimation par agent, pas par heure de ta présence : avec plusieurs agents en parallèle, l'étude revient à ~50 $ par heure active.

Ordres de grandeur pour la production du jeu :
- un agent à la fois, rythme soutenu : **~1 000 $/mois** ;
- 2 à 3 agents en parallèle, 6 h par jour : **4 000 à 8 000 $/mois** sur Opus 5.5, à peu près moitié moins si Sonnet 5.5 fait l'essentiel.

La réduction de 50 % du traitement par lots (Batch) ne s'applique pas au travail interactif de Claude Code.

**Conclusion.** Pour coder, l'API coûte 10 à 50 fois plus cher qu'un abonnement. Elle sert au runtime du jeu (PNJ), pas à la production. Pour produire sous conditions commerciales, la bonne réponse est Team, si tu remplis ses conditions.

**Trois points à régler avant de souscrire Team** (vérifiés sur [Get started with the Team plan](https://support.claude.com/en/articles/9267247-get-started-with-the-team-plan) et [Purchase and manage seats](https://support.claude.com/en/articles/12004354-purchase-and-manage-seats-on-team-plans)) :
- **Une adresse e-mail professionnelle.** Le créateur du compte Team doit utiliser un domaine à lui : Gmail, Yahoo, Hotmail sont refusés. Il te faut donc un nom de domaine avec une boîte mail (le futur domaine du jeu fera l'affaire).
- **Deux membres réels.** La page d'aide dit : Team exige « a minimum of two members » et n'est « not intended for individual use ». Chaque siège est attribué à une personne nommée, seule à pouvoir s'en servir. Concrètement : invite une vraie deuxième personne qui utilise son siège (un testeur, un proche qui t'aide sur le design). Ne crée pas un deuxième compte pour toi-même : c'est interdit. Si tu n'as personne, demande aux ventes d'Anthropic si un solo est accepté ; sinon, replie-toi sur OpenAI (§4) ou sur la clé API.
- **Le volume d'usage.** Un siège premium vaut à peu près Max (6,25× contre 5× l'allocation Pro par session), pas Ultra. Mesure ta consommation hebdomadaire pendant le POC avant de t'engager à l'année. Au-delà des limites, Team permet d'acheter des crédits d'usage (facturés en plus).

**Le passage est simple.** Depuis Max, une mise à niveau « sur place » vers Team existe : ton abonnement Max est annulé et remboursé au prorata, tes conversations suivent. Seul effet de bord : le lien des crédits API de Max est coupé ; ceux de Team se réclament après 7 jours.

---

## 4. Les autres fournisseurs, en bref

| Fournisseur | Conditions grand public, résident EEE | Usage commercial des sorties |
|---|---|---|
| **OpenAI** (ChatGPT, Codex inclus dans les plans payants Plus et Pro) | [EU Terms of Use](https://openai.com/policies/eu-terms-of-use/), mise à jour du 16 janvier 2026, OpenAI Ireland | Tu possèdes les sorties, avec cession des droits d'OpenAI. Le texte vise l'usage personnel des consommateurs, mais contient un **« Business use of the Services addendum »** qui encadre explicitement l'usage commercial : l'usage pro est **prévu**, pas interdit. Contrepartie : en usage pro, c'est **toi** qui garantis OpenAI contre les plaintes de tiers, et le droit californien s'applique. Interdit : entraîner un modèle concurrent avec les sorties |
| **Google** (Gemini, AI Studio, API) | [Google Terms](https://policies.google.com/terms), 30 juillet 2026, Google Ireland ; [conditions API](https://aistudio.google.com/docs/terms), 23 mars 2026 | Google ne revendique pas la propriété du contenu généré. Usage professionnel possible. Pour l'API : seuls les services **payants** sont permis pour des applis servant des utilisateurs de l'EEE, et les services gratuits peuvent entraîner les modèles de Google sur tes données |

**Verdict.** OpenAI est plus clair qu'Anthropic sur l'usage pro d'un abonnement grand public. Ça ne justifie pas de quitter Claude si Team est accessible : il règle la question pour un surcoût faible, et tes outils (Claude Code, MCP fal) restent les mêmes. Si Team t'est fermé (pas de deuxième personne), OpenAI devient l'option sérieuse, au prix d'un changement d'outil (Codex au lieu de Claude Code). Le MCP fal n'est pas lié à Anthropic : il suit tes outils.

---

## 5. fal : droits sur les images, les modèles 3D et les sons

**Conditions de fal** ([fal.ai/terms](https://fal.ai/terms), 8 septembre 2026) :
- fal ne revendique aucun droit de propriété intellectuelle sur les sorties. Mais il ne te les cède pas non plus explicitement : le texte est muet sur leur propriété ;
- il ne garantit pas qu'elles sont originales ou sans contrefaçon, et prévient qu'un autre client peut obtenir une sortie identique ou proche ;
- la licence d'accès au service vaut pour un usage « personal or internal business use », plus un régime spécifique si tu sers des utilisateurs via l'API ;
- les modèles tiers peuvent avoir leurs propres conditions. Interdit aussi : générer du contenu qui reproduit ou imite de près les données d'entraînement d'un modèle.

**La règle pratique.** La FAQ officielle de fal ([doc](https://fal.ai/docs/documentation/model-apis/faq#can-i-use-generated-files-for-commercial-purposes)) dit que chaque modèle a sa licence. Les modèles utilisables commercialement portent un badge **« Commercial use »**, les autres un badge **« Research only »** (non commercial).

**Le piège FLUX [dev].** Sa licence actuelle ([FLUX [dev] Non-Commercial License v2.0](https://bfl.ai/legal/non-commercial-license-terms), 25 novembre 2025, qui couvre aussi FLUX.1 Kontext [dev], FLUX.1 Krea [dev] et FLUX.2 [dev]) autorise l'usage commercial **des images produites** (« for any purpose (including for commercial purposes) »), sauf pour entraîner un modèle concurrent. En revanche, faire tourner **le modèle** pour une activité qui rapporte de l'argent, même indirectement, n'est pas un usage « non commercial ». Conséquence :
- via fal, c'est permis : la page modèle de fal dit que FLUX.1 [dev] y est « suitable for personal and commercial use » et porte le badge « Commercial use ». Le contrat entre fal et Black Forest Labs n'est pas public : c'est une déclaration de fal ;
- **chez toi, sur ta machine, pour un jeu vendu : non**, sauf licence achetée à Black Forest Labs.

**Badges relevés le 5 décembre 2026 sur les pages modèles de fal** (tous « Commercial use » ; recontrôlés un par un pour F5-TTS, Kokoro, Chatterbox, IndexTTS-2, VibeVoice, Sana, HiDream-I1, Stable Diffusion 3.5 Large, Nano Banana Pro, TRELLIS, Hunyuan3D v2, Lyria 2, ACE-Step, MiniMax Music v2, MMAudio v2, Stable Audio) :

| Usage | Modèles |
|---|---|
| Image | FLUX.1 [dev], FLUX.1 [schnell], FLUX Kontext pro et [dev], FLUX.2 et FLUX.2 pro, FLUX LoRA, FLUX Krea LoRA, Nano Banana Pro, Qwen-Image, Z-Image Turbo, Recraft v3, Ideogram v3, Seedream v4, Stable Diffusion 3.5 Large, Sana, HiDream-I1 |
| 3D | Hunyuan3D v2 et v3, TRELLIS et TRELLIS.2, Tripo v2.5, Meshy v6 preview, Hyper3D Rodin, SAM 3 (objets 3D) |
| Musique et bruitages | Stable Audio 2.5 et Stable Audio, MiniMax Music v2, Lyria 2, ElevenLabs Music, ACE-Step, MMAudio v2, ElevenLabs Sound Effects v2 |
| Voix | ElevenLabs TTS multilingual v2, MiniMax Speech-02 HD, Chatterbox, Kokoro, IndexTTS-2, VibeVoice, F5-TTS |

**Pixel art et « art par le code ».** Je n'ai pas trouvé de modèle pixel art dédié dans le catalogue fal. Avec la méthode pixelcore, l'art est **du code écrit par Claude** : il suit donc le même régime que ton code (d'où l'intérêt de Team). Le skill [pixelcore](https://github.com/xikhar/pixelcore) est sous **licence MIT**, utilisable commercialement en gardant la mention de licence.

**Limite du badge.** C'est une déclaration de fal, pas une garantie. Deux contre-exemples vérifiés ce jour à la source :
- **F5-TTS** porte le badge « Commercial use » sur fal, alors que son [dépôt officiel](https://github.com/SWivid/F5-TTS) dit : code sous MIT, mais modèles pré-entraînés sous licence **CC-BY-NC** (non commerciale), à cause de leurs données d'entraînement ;
- **VibeVoice** (Microsoft) porte aussi le badge, alors que sa [fiche modèle](https://huggingface.co/microsoft/VibeVoice-1.5B) le limite à un usage de **recherche** et déconseille tout usage commercial.

Évite ces deux-là pour le jeu ; préfère ElevenLabs, MiniMax, Kokoro ou Chatterbox pour les voix. Pour tout asset qui finit dans le jeu, note dans un fichier `PROVENANCE.md` : le modèle, la date, une capture du badge et le lien vers la licence.

---

## 6. Musique et voix générées

| Service | Usage commercial | Point d'attention pour un jeu |
|---|---|---|
| **Suno** ([terms](https://suno.com/terms), en vigueur depuis le 3 septembre 2026) | **Plans payants (Pro, Premier)** : Suno te cède ses droits sur les sorties. Plan gratuit : usage personnel et non commercial seulement | Seuls les morceaux **téléchargés** par les canaux prévus, dans le quota mensuel de téléchargements de ton plan, peuvent être exploités commercialement, et ce droit survit à la résiliation. Les remix sont exclus. Retouches permises seulement si « incidental » (montage, conversion) ; ne retire jamais le filigrane ou les métadonnées de Suno. Pas de garantie qu'un droit d'auteur existe sur le morceau |
| **ElevenLabs, voix et bruitages** ([terms](https://elevenlabs.io/terms-of-use), 9 octobre 2026) | Plans payants : commercial. Plan gratuit : non commercial | Tu gardes les droits sur tes sorties, mais ElevenLabs reçoit une licence large sur ton contenu |
| **Eleven Music** ([conditions musique](https://elevenlabs.io/eleven-music-model-specific-terms), 9 octobre 2026) | Tous les plans, de Starter à Business : commercial **sauf film, TV, radio et « Studio Games »**. Seul le plan Enterprise Music lève cette exception. Le plan gratuit n'autorise aucun téléchargement et impose de citer Eleven Music | Un « Studio Game » est un jeu monétisé, **hors « Indie Game »**. Un jeu indé est donc couvert par les plans payants ordinaires. Indie Game : moins de 500 000 $ de revenus depuis la sortie (nets des commissions de plateforme, toutes monétisations comprises), et un studio sous 1 M$ de revenus de jeux sur l'exercice précédent. Si tu dépasses, tu as 60 jours pour passer à un plan qui couvre les Studio Games, sinon tu dois retirer la musique (les copies déjà distribuées restent permises). Plans Starter à Pro : « individual use only ». Reste flou : si la génération via fal relève de ces conditions, **à confirmer avant usage** |
| **Modèles musique sur fal** (Stable Audio, MiniMax, Lyria 2, ACE-Step) | Badge « Commercial use » | Le plus simple pour la bande-son, avec `PROVENANCE.md` |

---

## 7. Ce qui reste incertain

1. **La clause d'Anthropic et la définition du consommateur se mordent la queue.** Ces conditions s'adressent à des consommateurs, c'est-à-dire à des gens qui n'agissent pas pour leur activité professionnelle. Si tu agis en professionnel, tu n'es plus consommateur. Le texte ne dit pas alors quel contrat s'applique. Aucun cas public de sanction ne permet de trancher. Raison de plus pour basculer sur Team.
2. **Où commence le « commercial » pendant le POC ?** Un prototype personnel sans revenus est défendable sous Max, mais c'est une zone grise si tu as l'intention de vendre. Le surcoût de Team est trop faible pour que ça vaille le débat.
3. **Team pour un solo.** Les conditions sont confirmées (2 membres, e-mail pro, « pas prévu pour un usage individuel »). Ce qui reste incertain : si Anthropic accepte un dev solo avec un deuxième membre peu actif, et le volume réel d'un siège premium pour ton rythme. Le prix exact en France (devise, TVA) n'est visible qu'une fois connecté.
4. **Le statut juridique des sorties d'IA en droit européen** n'est pas tranché par la jurisprudence. Ce qui est protégeable, c'est ton apport humain. Documente-le : les choix, les prompts, les retouches.
5. **Les badges fal face aux licences d'origine** (F5-TTS et VibeVoice confirmés en contradiction) et **Eleven Music via fal pour un jeu** : à vérifier modèle par modèle.
6. **Tous ces textes changent.** Archive une copie PDF datée de chaque condition au moment où tu t'en sers (`LEGAL/CONTRACTS.md`).

## 8. Quand consulter un avocat

Pas maintenant : passer sur Team ne demande pas d'avocat. Une consultation ponctuelle (spécialiste propriété intellectuelle et numérique) devient utile :
- **avant de créer ta structure** (micro-entreprise ou société) et de lui transférer les droits du jeu ;
- **avant de signer** avec un éditeur, un investisseur ou une plateforme qui demande des garanties sur la propriété du code et des assets ;
- **si le jeu dépasse les seuils indie** d'Eleven Music ou d'une autre licence par paliers de revenus ;
- **avant de déposer le nom du jeu** (marque) ;
- **si Anthropic refuse ou complique la souscription Team** pour un solo et que tu envisages de rester sur Max pour du code commercial.

---

## Vérification (relecture adversariale du 5 décembre 2026)

Chaque affirmation a été recontrôlée sur la source primaire, téléchargée ce jour.

**Confirmé tel quel**
- Consumer Terms EEE : version du 8 octobre 2025, Anthropic Ireland, définition du consommateur, paragraphe *Non-commercial use only* en section 11 (texte exact), limite des accès d'évaluation en section 2, cession conditionnelle des outputs « (if any) » en section 4, suspension sans préavis pour violation importante.
- Page Claude Code *Legal and compliance* : Commercial Terms pour Team, Enterprise et API ; Consumer Terms pour Free, Pro, Max et Ultra ; abonnement interdit pour servir ses utilisateurs.
- Commercial Terms du 17 juin 2025 : « owns its Outputs », pas d'entraînement, garantie K.1.
- Usage Policy du 12 novembre 2026 : obligation de dire qu'un chatbot est une IA, sans nommer Claude ; interdiction de glorifier la violence graphique.
- Prix : Max 100 $, Ultra 200 $, Team standard 20/25 $, premium 100/125 $, Enterprise 20 $/siège avec 20 sièges minimum ; siège premium = 6,25× Pro par session ; tarifs API d'Opus 5.5 (4/20 $, cache 5/8/0,20 $), Sonnet 5.5 (2/10 $), Haiku 5.5 (0,10/0,50 $ jusqu'à 100 000 jetons de prompt) ; Batch -50 %, sans objet pour le travail interactif.
- Crédits API : 100 $ sur Max, hors Claude Code ; 120 $ pour 1 premium + 1 standard sur Team.
- Calcul sur tes journaux : recalculé, ~600 $ pour l'étude (3 jours) et ~1 030 $ pour l'autre projet (34 jours d'activité), tous deux sur Opus 5.5.
- OpenAI EU Terms du 16 janvier 2026 (OpenAI Ireland, annexe usage pro, propriété des sorties) ; Codex inclus dans Plus et Pro. Google Terms du 30 juillet 2026 ; conditions API Gemini du 23 mars 2026 (services payants obligatoires pour servir l'EEE).
- fal : conditions du 8 septembre 2026, FAQ des badges, badges des modèles recontrôlés. pixelcore sous MIT. Suno (3 septembre 2026) et ElevenLabs (9 octobre 2026) : plans payants commerciaux, plans gratuits non commerciaux.

**Corrigé ou complété**
1. **Team a des conditions que le texte sous-estimait** : e-mail pro obligatoire, 2 membres minimum, « pas prévu pour un usage individuel », sièges nominatifs. La recommandation tient, mais sous condition d'une vraie deuxième personne ; sinon OpenAI devient le vrai repli (réponse directe, §3, §4).
2. **Ultra a aussi la clause** : dit explicitement en réponse directe, puisque c'était la question (« un abo particulier »). Ajout de ses 200 $ de crédits API.
3. **Garantie PI des Commercial Terms** : la section K.3 l'exclut pour les sorties modifiées ou combinées à d'autres contenus. Sa valeur pour un jeu était surestimée.
4. **Entraînement** : sur Max, il peut déjà être désactivé dans les réglages. Team le garantit par contrat ; ce n'est pas « oui contre non ».
5. **Version hors EEE** : n'est plus une affirmation de seconde main. La version américaine, lue ce jour, n'a pas la clause.
6. **Prix** : ce sont des prix américains hors taxes ; ajout de la TVA française et du renvoi à claude.ai/upgrade. Enterprise est facturé à l'année (4 800 $ minimum).
7. **v1** : elle citait bien Team, avec un prix « à vérifier » ; verdict changé de « faux par omission » en « incomplet ».
8. **Coût horaire** : 15 à 20 $ par heure d'agent, pas par heure de présence (~50 $/h sur l'étude, avec agents en parallèle).
9. **FLUX [dev]** : licence citée mise à jour (v1.1.1 remplacée par la v2.0 du 25 novembre 2025, qui couvre aussi Kontext, Krea et FLUX.2 [dev]). Même conclusion. La « doc de fal » invoquée est en fait la page modèle de fal.
10. **Badges fal** : F5-TTS confirmé en licence CC-BY-NC à la source ; VibeVoice ajouté comme second contre-exemple (usage recherche).
11. **Conditions de fal** : elles ne te cèdent pas explicitement les sorties ; ajout de l'interdiction d'imiter les données d'entraînement.
12. **Eleven Music** : le tableau des droits est clair. Un jeu indé est couvert par tous les plans payants ordinaires ; seul le dépassement des seuils impose le plan Enterprise Music. Le plan gratuit n'autorise aucun téléchargement.
13. **Suno** : ajout du quota mensuel de téléchargements, des retouches limitées et de l'interdiction de retirer le filigrane.
14. **Ajouts utiles** : les limites des abonnements supposent un usage « ordinary, individual » (§1.4) ; la mise à niveau sur place de Max vers Team, remboursée au prorata (§3).

**Non vérifiable ici** : le prix exact affiché en France une fois connecté ; l'acceptation d'un solo sur Team par Anthropic ; le contrat entre fal et Black Forest Labs.
