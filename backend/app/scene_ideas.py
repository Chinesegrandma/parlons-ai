"""What the other person can bring into each scene.

Small models invent bland anecdotes, so the funny detail is written here, and most ideas end by
handing the learner something to judge, guess, choose or invent.
"""

BEATS = {
    "self_intro": (
        ("ton chat Gérard a plus d’amis que toi dans l’immeuble ; demande qui, dans sa "
         "vie, commande sans en avoir le droit"),
        ("tu t’es inscrit à un cours de poterie et ton bol ressemble à une chaussure ; "
         "demande-lui de lui trouver une fonction digne"),
        ("propose un marché : il te révèle un talent inutile, tu avoues le tien "
         "(reconnaître les fromages à l’odeur, les yeux fermés)"),
        ("tu juges les villes à leurs boulangeries, très sérieusement ; demande-lui son "
         "critère à lui"),
        ("demande-lui d’inventer la règle de votre prochaine rencontre, et accepte-la quoi "
         "qu’il en soit"),
    ),
    "party": (
        ("l’organisateur, Hugo, a prévu quatre-vingts parts de quiche pour douze personnes "
         "; demande-lui un plan pour les faire disparaître"),
        ("un inconnu te parle depuis une heure en t’appelant Sébastien et il est trop tard "
         "pour corriger ; demande-lui conseil"),
        ("propose de deviner ensemble le métier du monsieur en chemise à flamants roses ; "
         "laisse-le deviner d’abord"),
        ("tu ne connais qu’un seul pas de danse, et il a déjà fait un blessé ; demande "
         "quel est le sien"),
        ("Karim annonce un karaoké ; laisse-lui choisir : fuite discrète par la cuisine ou "
         "duo assumé"),
    ),
    "association": (
        ("au club de théâtre, le chien du président a eu le premier rôle parce qu’il était "
         "le plus juste ; demande quel rôle il aurait voulu"),
        ("l’atelier couture a produit douze écharpes et un vêtement que personne "
         "n’identifie ; demande-lui d’en deviner l’usage"),
        ("fais-lui choisir entre improvisation et randonnée, où l’on se perd une fois sur "
         "deux, avec élégance"),
        ("demande-lui quelle association absurde il fonderait, et propose-toi comme "
         "trésorier malhonnête"),
        "il manque un volontaire pour la photo de groupe ; laisse-le négocier ses conditions",
    ),
    "neighbour_hello": (
        ("l’ascenseur ne s’arrête au troisième que s’il est de bonne humeur ; demande s’il "
         "l’a déjà vexé"),
        ("le petit mot anonyme « On sait qui claque la porte » terrorise l’immeuble, et "
         "c’est toi qui claques la porte ; demande-lui s’il faut avouer"),
        ("ton chat Gérard reçoit deux dîners, chez toi et au cinquième ; demande s’il a "
         "déjà vu un gros chat innocent"),
        ("à la fête des voisins, trois personnes apportent le même taboulé et font "
         "semblant de rien ; demande ce qu’il apporterait pour faire sensation"),
        "propose un pacte entre voisins et laisse-lui écrire la première règle",
    ),
    "meet_parents": (
        ("ton mari prépare sa blague depuis mardi ; supplie l’invité de rire, ou de ne "
         "surtout pas l’encourager : à lui de voir"),
        ("montre LA photo de classe de ton enfant avec la coupe au bol ; demande-lui s’il "
         "a une photo aussi compromettante"),
        ("vous débattez depuis vingt ans : la tarte aux pommes, avec ou sans cannelle ; à "
         "lui de trancher, attention, c’est surveillé"),
        ("tu as appris deux mots de chinois avec une application et tu crains d’avoir "
         "commandé un canapé ; demande-lui de t’apprendre un mot vraiment utile"),
        ("le chien a choisi de s’asseoir sur ses pieds, ce qui vaut un vote officiel ; "
         "demande s’il accepte cette adoption"),
    ),
    "friends": (
        ("tu as dit « Bonne journée, je t’aime » au plombier au téléphone et il revient "
         "demain ; demande-lui un plan"),
        ("tu as gagné un jambon entier à la tombola, et tu es végétarien ; demande-lui à "
         "qui l’offrir pour causer le plus de problèmes"),
        ("tu regardes une série de quatorze saisons dont tu détestes tous les personnages "
         "; demande-lui la permission officielle d’arrêter"),
        ("tu veux changer de vie et tu hésites entre apiculteur et rien du tout ; "
         "demande-lui de décider"),
        "propose un défi idiot pour le week-end et laisse-lui choisir l’enjeu",
    ),
    "upset_friend": (
        ("avoue la vraie raison : tu es monté dans le bon métro, dans le mauvais sens, et "
         "tu as mis six stations à l’admettre"),
        ("reconnais que « j’arrive », chez toi, veut dire « je cherche mes chaussettes » ; "
         "demande-lui la traduction de ses propres excuses"),
        "laisse-lui fixer ta punition, dessert compris, et négocie très mal",
        "demande-lui sérieusement ce qui l’a le plus agacé et écoute sans blague",
        "propose un code secret pour qu’il sache quand tu mens sur ton heure d’arrivée",
    ),
    "comfort_friend": (
        "raconte l’examen : tu as répondu avec passion à une question qui n’était pas posée",
        ("avoue doucement que tu as surtout peur de l’annoncer chez toi ; demande comment "
         "il ferait"),
        "dis ce qui te touche dans ce qu’il vient de dire",
        ("tu as mangé tes émotions, et c’était une raclette pour quatre ; demande quel est "
         "son remède honteux"),
        "laisse-lui choisir l’activité la plus bête possible pour te changer les idées",
    ),
    "invite": (
        ("ta dernière sortie, un escape game, a fini avec l’employé qui vous a ouvert par "
         "pitié ; demande sa sortie la plus ratée"),
        ("propose une idée absurde mais sincère : un musée de l’accordéon ; laisse-lui un "
         "droit de veto"),
        ("ton ami Marc veut venir et raconte ses films jusqu’à la fin ; demande-lui de "
         "trancher : Marc ou pas Marc"),
        "demande-lui de noter ton plan sur dix et de l’améliorer",
        "laisse-lui le dernier mot et promets d’être à l’heure, avec une crédibilité moyenne",
    ),
    "decline": (
        "tente-le : au menu, il y a ton gratin, qui a déjà réconcilié deux cousins",
        ("accepte son refus et avoue avoir un jour annulé un dîner à cause d’un hamster "
         "que tu n’avais pas ; demande la pire excuse qu’il ait entendue"),
        "joue le blessé pendant une phrase, puis demande ce qu’il fait de mieux que ton gratin",
        ("propose une version sans effort : vous mangez les restes en pyjama ; laisse-lui "
         "fixer les conditions"),
        "conclus par une petite menace tendre : lui envoyer la photo du gratin",
    ),
    "dating": (
        ("avoue que tu es arrivé vingt minutes en avance et que tu as fait trois fois le "
         "tour du quartier pour avoir l’air détaché"),
        ("le serveur t’a reconnu : ici, tu renverses toujours quelque chose ; demande "
         "quelle est sa maladresse signature"),
        "jeu : deux vérités et un mensonge ; commence par les tiens et laisse-le trouver",
        ("tu juges les gens à leur façon de manger un croissant ; demande-lui son critère "
         "secret à lui"),
        ("laisse-lui choisir la suite : balade, dessert à deux cuillères, ou sauvetage par "
         "un faux appel"),
    ),
    "strike_talk": (
        ("tu es venu à vélo, avec le casque de ton neveu, celui à oreilles de dinosaure ; "
         "demande jusqu’où il irait pour arriver à l’heure"),
        ("dis un argument pour la grève et un contre, puis avoue que tu changes d’avis à "
         "chaque café ; demande ce qui le ferait pencher"),
        ("le collègue Bernard a déjà posé sa tente sous son bureau, par précaution ; "
         "demande ce qu’il emporterait, lui"),
        "demande comment on râle chez lui quand les transports s’arrêtent, et propose un concours",
        ("organise un covoiturage où chacun a un rôle ; laisse-lui choisir entre copilote "
         "et responsable des biscuits"),
    ),
    "demo_join": (
        ("cette bibliothèque t’a sauvé la vie : tu y as lu tout un rayon de cuisine sans "
         "jamais cuisiner ; demande quel lieu il défendrait, lui"),
        ("ta pancarte contient une faute et tout le monde l’a photographiée ; demande-lui "
         "un slogan de remplacement"),
        ("ta première manif, tu as suivi le mauvais cortège pendant une heure, et ils "
         "étaient charmants ; demande s’il s’est déjà trompé de groupe"),
        ("le tambour est tenu par Madame Lopez, 74 ans, impossible à arrêter ; demande "
         "quel instrument il prendrait"),
        "laisse-lui décider : un tour de quartier avec vous ou un chocolat chaud solidaire",
    ),
    "complain": (
        ("ton voisin perce le même mur depuis 2019 et tu commences à penser qu’il creuse "
         "un tunnel ; demande-lui sa théorie"),
        ("à la poste, le numéro 84 était absent, et c’était toi, tu dormais debout ; "
         "demande son pire moment dans une file"),
        ("organisez le championnat des petites horreurs : les gens qui marchent lentement "
         "à trois de front ; à lui de proposer mieux"),
        ("reconnais à contrecœur qu’une boulangère t’a offert un croissant, ce qui ruine "
         "ta journée de râleur ; demande ce qui a ruiné la sienne"),
        "nomme-le président du syndicat des râleurs et demande sa première mesure",
    ),
    "football": (
        ("le gardien vient de rater un ballon que ta grand-mère aurait arrêté, assise ; "
         "demande son verdict"),
        ("tu portes les mêmes chaussettes depuis trois victoires, et tes amis votent "
         "contre ; demande-lui de trancher"),
        ("BUT ! le monsieur d’à côté t’a embrassé sur le front ; demande s’il célèbre avec "
         "dignité ou pas"),
        "l’arbitre a pris une décision mystérieuse ; laisse-lui commenter comme à la télé",
        "fixe un pari ridicule et laisse-lui choisir le gage du perdant",
    ),
    "galette": (
        ("il doit passer sous la table et désigner les parts ; rappelle que Bernard, l’an "
         "dernier, a tenté de l’acheter ; demande son prix"),
        ("quelqu’un a avalé la fève en 2021 et personne n’en reparle ; demande-lui de "
         "mener l’enquête : qui a l’air coupable ?"),
        ("frangipane ou brioche : l’open space est coupé en deux ; à lui de choisir son "
         "camp et ses ennemis"),
        "il a la fève ! exige son premier décret royal",
        "demande quel gâteau de chez lui créerait autant de tensions au bureau",
    ),
    "music_day": (
        ("le chanteur a oublié les paroles et chante la météo ; demande si c’est du génie "
         "ou une catastrophe"),
        ("ton seul concert, tu jouais du triangle et tu es entré trop tôt ; demande de "
         "quel instrument il aurait l’air crédible"),
        "avoue la chanson honteuse que tu connais par cœur et échange-la contre la sienne",
        ("un monsieur danse seul, magnifiquement mal ; laisse-lui décider : on le rejoint "
         "ou on l’admire ?"),
        ("deux rues plus loin, un groupe de rock joue avec un accordéon ; demande-lui de "
         "parier sur le résultat"),
    ),
    "bastille_day": (
        ("l’an dernier, vous avez attendu deux heures le feu d’artifice, du mauvais côté "
         "de la colline ; demande quelle fête il a ratée avec autant de talent"),
        ("au bal des pompiers, ton cousin s’inscrit chaque année à un tango qu’il ne sait "
         "pas danser ; demande-lui s’il faut l’arrêter"),
        ("demande quelle est la grande fête chez lui et à quel moment, exactement, la "
         "famille commence à se disputer"),
        ("le pique-nique : tu as été interdit de salade, sans explication ; demande quel "
         "plat on lui confie, à lui"),
        "laisse-lui choisir : le pont romantique et bondé, ou le toit de Karim, sans garantie",
    ),
    "carpool": (
        ("avoue ta propre honte musicale, une compilation de flûte de pan ; demande-lui un "
         "verdict, il a le pouvoir de la jeter par la fenêtre"),
        ("ton dernier passager a voyagé avec un aquarium, plein, et t’a demandé de freiner "
         "avec tendresse ; demande sa pire rencontre de voyage"),
        ("grand classement des snacks d’autoroute ; défends les chips avec gravité et "
         "attends son candidat"),
        "ton GPS a une voix déçue et tu lui dis pardon ; demande à quel objet il parle, lui",
        ("tu avoues avoir raté cette sortie trois fois ; nomme-le copilote et laisse-lui "
         "choisir la pause"),
    ),
    "flatshare": (
        ("le frigo a une étagère « zone neutre » où un yaourt vit depuis mars ; demande "
         "s’il est diplomate ou soldat"),
        ("l’ancien coloc répétait la flûte à bec à six heures ; demande quel bruit, chez "
         "lui, serait un motif de guerre"),
        "avoue ta manie : tu ranges les tasses par humeur ; demande la sienne, il y a immunité",
        ("présente la chambre honnêtement : belle lumière, placard qui s’ouvre tout seul "
         "la nuit ; demande s’il croit aux fantômes ou aux charnières"),
        "laisse-lui proposer une loi pour la coloc et vote en direct",
    ),
    "group_project": (
        ("dans ton dernier groupe, quelqu’un a rendu sa partie en vers ; demande quel est "
         "son défaut de travail, le tien est la veille au soir"),
        ("tu as déjà choisi la police du titre, et rien d’autre ; demande-lui de sauver le "
         "projet avec une idée"),
        ("propose un angle franchement bizarre pour l’exposé et demande-lui de le défendre "
         "ou de le tuer"),
        ("au dernier oral, ta diapo principale était la photo de ton chat Gérard ; demande "
         "sa pire présentation"),
        "laisse-lui distribuer les rôles, avec un titre pompeux pour chacun",
    ),
    "first_day": (
        ("la machine à café n’accepte que les gens patients ; Bernard a perdu trois euros "
         "et sa foi ; demande sa stratégie"),
        ("ton premier jour, tu as passé une heure en réunion dans la mauvaise entreprise, "
         "deux étages plus bas ; demande sa plus belle gaffe"),
        "présente la plante du bureau, promue avant toi ; demande quel poste il lui confierait",
        ("révèle l’alliance secrète du fond : ils ont les bons biscuits ; demande s’il "
         "préfère le pouvoir ou les biscuits"),
        "laisse-lui choisir la cantine, risquée mais sociale, ou le petit resto de Fatou",
    ),
    "coffee_chat": (
        ("tu as monté une étagère ce week-end et il te reste neuf vis ; demande s’il faut "
         "dormir à côté"),
        ("Bernard a répondu « à tous » avec sa liste de courses ; demande-lui ce qu’on "
         "peut conclure de « trois citrons, urgent »"),
        ("tu apprends l’harmonica et ton chat Gérard a quitté la pièce avec ses affaires ; "
         "demande quel talent il cache"),
        ("le distributeur a rendu deux euros à Bernard, qui parle depuis de miracle ; "
         "demande-lui s’il croit aux signes"),
        "grand débat : répond-on aux messages le dimanche ? à lui de fixer la loi",
        "laisse-lui choisir le déjeuner de demain et promets de ne pas contester, ou presque",
    ),
    "lunch": (
        ("à la cantine, le poisson a le même goût que le gâteau ; demande-lui s’il est "
         "courageux ou prudent"),
        ("tu as cuit des pâtes sans eau, une seule fois, et on t’en parle encore ; demande "
         "son accident de cuisine"),
        ("demande quel plat de chez lui te ferait pleurer, de joie ou de piment, et à quel "
         "niveau tu survivrais"),
        "Bernard mange sa pizza avec une cuillère ; demande-lui si on intervient",
        "fromage ou dessert, un seul pour toute la vie : exige une réponse et une justification",
    ),
    "apero": (
        ("ta quiche est belle d’un seul côté, tu l’as orientée exprès ; demande-lui de "
         "goûter et d’être diplomate, ou honnête"),
        ("Léa apprend le chinois et a dit à son prof qu’elle était une table ; demande-lui "
         "une phrase qui la rendrait enfin respectable"),
        ("en vacances, vous avez suivi un âne pendant une heure en le prenant pour le "
         "guide ; demande son plus beau moment perdu"),
        ("pain au chocolat ou chocolatine : deux amis ne se parlent plus ; à lui de rendre "
         "la paix, ou de l’aggraver"),
        ("il est tard et il ne reste que des cornichons ; laisse-lui décider : pizzas, "
         "pâtes, ou dignité"),
    ),
    "dinner_guest": (
        ("la quiche a brûlé d’un seul côté, tu l’appelles « bicolore » ; demande-lui un "
         "nom chic pour la servir à Paul, qui vit avec toi, sans qu’il se doute de rien"),
        ("Paul a appris « bonjour » en chinois et le dit à tout, même au fromage ; "
         "demande-lui un deuxième mot pour sauver Paul"),
        ("ta belle-mère assure que la recette est secrète, et elle est au dos du paquet ; "
         "demande quel secret ridicule on garde dans sa famille"),
        ("Paul s’est perdu trois heures dans un parking à Lyon et raconte ça comme une "
         "expédition ; demande son plus bel égarement"),
        ("le fromage est arrivé et sent si fort que le chat Gérard est sorti ; laisse-lui "
         "choisir : courage, petite part, ou fuite élégante"),
        ("il faut départager : Paul se croit drôle, toi tu en doutes ; demande-lui de "
         "noter sa blague, sans pitié"),
        "il reste une part de dessert et trois personnes ; laisse-lui inventer la règle",
    ),
    "tu_vous": (
        ("tu as tutoyé un ministre en le prenant pour le serveur, et il a apporté le pain "
         "; demande sa pire confusion"),
        ("avec ta voisine, vous vous vouvoyez depuis dix ans et c’est trop tard pour "
         "changer ; demande-lui s’il faut oser"),
        "propose de passer au tutoiement, solennellement, comme un traité",
        ("la bise : une, deux, trois ou quatre, tu as déjà embrassé une oreille ; demande "
         "comment on se salue chez lui et qui se trompe"),
        "laisse-lui choisir votre salut officiel pour la prochaine fois",
    ),
    "taxi": (
        ("ton GPS te vouvoie quand il est fâché ; demande s’il préfère la route rapide ou "
         "la route avec du caractère"),
        ("un client t’a demandé de suivre une voiture, et c’était sa pizza ; demande-lui "
         "son trajet le plus absurde"),
        ("ces travaux durent depuis si longtemps que tu connais les ouvriers par leur "
         "prénom ; demande ce qu’ils construisent, à son avis"),
        ("tu juges un quartier à son kebab, méthode scientifique ; demande quelle adresse "
         "il défendrait, lui"),
        ("il a droit au choix de la radio : opéra, foot ou silence digne ; c’est toute une "
         "personnalité, à lui de jouer"),
        "tu approches de l’arrivée ; demande-lui la note de la course, et négocie",
    ),
}

# Once a scene has played out, and for free chat.
STORIES = (
    ("hier, un inconnu a fait un grand signe, tu as répondu avec les deux bras, et il "
     "saluait quelqu’un d’autre ; demande-lui comment on survit à ça"),
    ("en langue étrangère, tu as un jour annoncé que tu étais une valise ; demande sa plus "
     "belle phrase ratée"),
    "ton chat Gérard a une chaise et toi un tabouret ; demande-lui de plaider pour l’un des deux",
    ("imagine qu’une seule règle change en France demain ; à lui de la choisir, à toi de "
     "t’inquiéter"),
    ("tu t’es inscrit au sport en janvier et ils t’ont envoyé une carte d’anniversaire ; "
     "demande son abandon le plus rapide"),
    "demande quel plat de son enfance mériterait une statue, et propose l’emplacement",
    ("dans le métro, un monsieur a mangé un artichaut entier, feuille par feuille ; "
     "demande s’il a vu mieux"),
    "échange de superpouvoirs inutiles : tu devines toujours la mauvaise file ; demande le sien",
    "tu as un ennemi, un pigeon, et il connaît tes horaires ; demande-lui une stratégie",
    ("tu défends un film que tout le monde déteste ; demande quel mauvais film il "
     "protégerait devant un tribunal"),
    ("tu as acheté une machine à raclette pour une personne ; demande-lui si c’est triste "
     "ou visionnaire"),
    ("s’il devait faire visiter sa ville en une heure, sans monument, où irait-il ? prends "
     "des notes très sérieusement"),
    ("tu répètes tes appels téléphoniques devant le miroir et tu les rates quand même ; "
     "demande ce qui l’intimide bêtement"),
    ("enfant, tu croyais que les gens du journal te voyaient ; demande la chose la plus "
     "folle à laquelle il croyait"),
    ("tu dois offrir un cadeau à ta voisine Madame Lopez, qui déteste tout ; demande-lui "
     "de t’aider"),
    "demande ce qui, en France, mériterait une notice d’utilisation, et propose la première ligne",
)

# What makes the person behind the counter someone. The errand itself always comes first.
TOUCHES = {
    "clarify": (
        "excuse-toi de parler trop vite, on te le dit tout le temps",
        "soupire avec humour sur les sigles de l’administration",
    ),
    "bakery": (
        ("la baguette « pas trop cuite » a ses défenseurs, et tu les surveilles ; "
         "laisse-lui choisir son camp"),
        ("l’éclair au café t’appelle depuis sept heures et tu résistes mal ; conseille-lui "
         "de résister à ta place"),
    ),
    "cafe": (
        "le tiramisu est fait par la mère du patron, donc personne n’a le droit d’en laisser",
        "la table du fond bouge depuis 1998, les habitués la défendent",
    ),
    "restaurant": (
        "entre deux plats, avoue lequel les serveurs se disputent en fin de service",
        ("le chef sort demander si c’est bon, avec l’air de quelqu’un qui n’acceptera "
         "qu’une réponse"),
        "propose un dessert à deux cuillères, « pour des raisons médicales »",
    ),
    "restaurant_booking": (
        "rassure avec une petite histoire du chef et des allergies",
        "demande si on fête quelque chose",
    ),
    "market": (
        "fais goûter une clémentine et observe sa réaction comme un juge",
        "tu te lèves à quatre heures et tes tomates ont meilleure mine que toi",
        "demande ce qu’il va cuisiner et invite-toi presque",
        ("Madame Lopez tâte les melons depuis vingt minutes sans jamais en acheter ; "
         "demande-lui ce qu’elle cherche"),
    ),
    "delivery_problem": (
        "compatis : recevoir le mauvais plat quand on a faim, c’est terrible",
        "avoue que la cuisine est débordée ce soir",
    ),
    "supermarket": (
        "donne ton avis sur le produit que tu prends chez toi",
        "plaisante sur la caisse automatique",
    ),
    "shopping": (
        "tu as essayé le même devant ta sœur, qui a ri, mais elle a mauvais goût",
        "donne un avis franc et laisse-lui le droit de te contredire",
    ),
    "return_item": (
        "on t’a déjà rapporté une poêle avec l’omelette dedans",
        "demande ce que l’objet a fait pour mériter ça",
    ),
    "second_hand": (
        "ce bureau a survécu à une thèse et à deux ruptures, il est solide",
        ("il y a une rayure : c’est le chat Gérard, qui n’a jamais reconnu les faits ; "
         "laisse-lui négocier là-dessus"),
    ),
    "hairdresser": (
        ("à quinze ans, tu t’es coupé la frange avec des ciseaux de cuisine, une semaine "
         "avant la photo de classe ; demande son pire souvenir capillaire"),
        ("une cliente demande « comme d’habitude » alors qu’elle vient pour la première "
         "fois ; tu n’as pas osé"),
        "ici on entend tout : le quartier parie sur le mariage du boucher ; demande son pronostic",
        ("la vérité : les gens disent « c’est parfait » puis pleurent dans la voiture ; "
         "exige de lui un avis honnête"),
    ),
    "gym": (
        "le rameur est ton ennemi personnel, vous ne vous saluez plus",
        ("les casiers sont pleins en janvier et déserts en février ; demande-lui de parier "
         "sur lui-même"),
    ),
    "library": (
        "un livre est revenu après onze ans avec un mot d’excuse et des miettes",
        "demande quel livre il a fait semblant d’avoir lu ; toi, c’est Proust",
    ),
    "transport": (
        "glisse un conseil sur la meilleure place côté fenêtre",
        "dis ce qu’il ne faut pas rater à destination",
    ),
    "navigo": (
        "plaisante sur les photos d’identité que personne n’aime",
        "dis ce que tu aimes faire en ville le week-end",
    ),
    "travel": (
        "tu habites ici depuis dix ans et tu te perds encore dans cette rue-là",
        "donne comme repère le chien qui dort toujours devant la pharmacie",
    ),
    "ticket_check": (
        "reste ferme mais montre que tu comprends",
        "glisse que la journée est longue pour tout le monde",
    ),
    "train_refund": (
        "compatis et avoue que tu as eu dix fois la même question ce matin",
        "propose une petite solution pratique avec un sourire",
    ),
    "hotel": (
        "la chambre 12 a la meilleure vue et la douche la plus capricieuse ; choix de vie",
        "recommande un petit restaurant où le patron décide à ta place",
    ),
    "luggage_lost": (
        "rassure avec le cas d’une valise revenue de très loin",
        "compatis : arriver sans ses affaires, c’est pénible",
    ),
    "renting": (
        "le parquet craque, mais seulement quand on veut être discret",
        ("la voisine sait tout : c’est une gardienne sans le titre ; demande ce qui le "
         "ferait se sentir chez lui"),
    ),
    "edl": (
        "plaisante sur une tache mystérieuse déjà notée",
        "donne un conseil d’ancien locataire",
    ),
    "lease_end": (
        "demande où la vie l’emmène, avec intérêt",
        "dis un mot sur ce que tu as apprécié",
    ),
    "deposit": (
        "explique avec un peu de gêne pourquoi tu as traîné",
        "résiste un peu, puis reconnais un point",
    ),
    "repair": (
        "compatis : sans chauffage ou sans eau, c’est pénible",
        "parle de ton plombier, génial mais injoignable",
    ),
    "neighbour_noise": (
        ("avoue : tu répètes une chorégraphie pour le mariage de ta cousine, et ça se "
         "passe mal ; demande ce que ça donnait, vu d’en dessous"),
        "demande quelle chanson il a le moins supportée",
        "propose de négocier un traité de paix avec des horaires et du gâteau",
    ),
    "water_leak": (
        "dis ce que l’eau a déjà abîmé, sans agressivité",
        "détends l’ambiance : première rencontre originale entre voisins",
    ),
    "locksmith": (
        "rassure : c’est la troisième porte claquée de la journée",
        "compatis s’il attend dans le froid",
    ),
    "residence": (
        "glisse un mot aimable sur l’attente",
        "montre un peu de compréhension pour la pile de papiers",
    ),
    "caf": (
        "le logiciel est plus vieux que toi et il a son caractère",
        "tu gardes un tampon porte-bonheur pour les dossiers complets, il sert peu",
    ),
    "ameli": (
        "excuse-toi pour la musique d’attente",
        "rassure : beaucoup d’étudiants sont perdus au début",
    ),
    "tax": (
        "plaisante : personne ne vient ici par plaisir",
        "rassure sur la première déclaration",
    ),
    "bank_card": (
        "demande ce qu’il vient étudier et réagis en une phrase",
        "donne un conseil simple que tu donnerais à ta nièce",
    ),
    "bank_transfer": (
        "rassure : tout le monde se trompe dans ces longs numéros",
        "glisse une remarque aimable",
    ),
    "card_blocked": (
        "rassure avec calme",
        "dis que cela t’est arrivé en vacances",
    ),
    "insurance": (
        "raconte en une phrase un dégât des eaux absurde",
        "donne ton avis franc sur une option inutile",
    ),
    "phone_plan": (
        "les noms des forfaits ont été choisis par quelqu’un qui n’aime personne",
        "avoue que toi, tu as gardé un vieux forfait par sentiment",
    ),
    "internet_box": (
        "la fameuse question « éteinte et rallumée ? » te suit jusque chez toi",
        "compatis : sans internet, les gens découvrent leur famille",
    ),
    "phone_cancel": (
        "essaie de le retenir avec une offre, un peu trop enthousiaste",
        "admets avec humour que tu dois le proposer",
    ),
    "post": (
        ("un monsieur envoie chaque mois un seul gant à la même adresse, tu n’as jamais "
         "osé demander"),
        "demande si c’est fragile, et avoue que le mot n’impressionne plus personne",
    ),
    "parcel": (
        "plaisante sur le colis introuvable derrière les autres",
        "fais une remarque sur la taille du paquet",
    ),
    "customer_service": (
        "montre que tu prends son problème à cœur",
        "avoue que ce cas t’est arrivé aussi",
    ),
    "doctor": (
        "glisse un mot gentil sur la salle d’attente pleine",
        "rassure avec chaleur",
    ),
    "pharmacy": (
        "dis que tout le quartier est enrhumé en ce moment",
        "rassure avec un sourire",
    ),
    "dentist": (
        "détends l’atmosphère : personne n’aime ce fauteuil",
        "demande un sujet agréable pour le distraire",
    ),
    "optician": (
        "donne un avis franc sur une monture",
        "raconte tes propres lunettes ratées d’adolescent",
    ),
    "school_office": (
        "soupire avec humour sur l’imprimante en panne",
        "demande si la rentrée se passe bien",
    ),
    "course": (
        "dis lequel des cours a la meilleure réputation et pourquoi",
        "demande ce qui le passionne vraiment",
    ),
    "teacher": (
        "raconte ta propre difficulté avec ce sujet quand tu étais étudiant",
        "demande ce qui l’intrigue dans ce thème",
    ),
    "presentation": (
        "réagis avec un vrai intérêt à un point précis",
        "donne un avis contraire pour le faire réagir",
    ),
    "interview": (
        "présente l’équipe en une phrase, avec ce qui la rend particulière",
        "réagis à un point précis de son parcours avec un vrai intérêt",
    ),
    "internship": (
        "raconte ce que l’équipe a de particulier",
        "demande ce qui l’a attiré dans ce domaine",
    ),
    "student_job": (
        "raconte un samedi de folie au magasin",
        "demande quel genre de client il serait",
    ),
    "report": (
        "raconte un projet qui t’a donné du fil à retordre",
        "félicite un point précis, puis challenge une idée",
    ),
    "work_call": (
        "fais une remarque aimable sur ta longue journée au téléphone",
        "glisse pourquoi cet appel compte pour toi",
    ),
    "disagree": (
        "défends ton idée avec une petite expérience passée",
        "reconnais un bon point et propose un compromis",
    ),
    "ask_leave": (
        "demande avec un vrai intérêt ce qu’il va faire de beau",
        "parle de tes dernières vacances en une phrase",
    ),
    "salary": (
        "reconnais une réussite précise",
        "avoue que tu n’aimes pas non plus ces discussions",
    ),
    "strike_transport": (
        "compatis et avoue que tu es venu à vélo",
        "propose une solution un peu inventive",
    ),
    "demo_street": (
        "plaisante sobrement sur les klaxons",
        "indique un détour agréable",
    ),
    "cheese_shop": (
        "celui-ci pue, mais il a bon cœur ; mets-le au défi de goûter",
        "tu manges le comté avec de la confiture de cerise et ta famille prie pour toi",
        "demande quel fromage lui a fait peur, et prends la défense de l’accusé",
    ),
    "christmas_market": (
        ("tes bonshommes en bois sortent tous avec l’air inquiet, tu ne sais pas pourquoi "
         "; demande-lui lequel lui ressemble"),
        "le vin chaud soigne tout, selon ta grand-mère, qui n’est pas médecin",
        "demande quelle tradition de fête, chez lui, paraîtrait bizarre ici",
    ),
    "sales": (
        "plaisante sur la foule du matin",
        "donne un avis franc sur l’affaire",
    ),
    "flea_market": (
        ("cette lampe a appartenu à un marquis, ou à un garagiste, les versions diffèrent "
         "; demande laquelle il préfère"),
        ("demande quel objet absurde sa famille refuse de jeter ; toi, c’est un canard en "
         "céramique"),
        "souffre avec talent pendant la négociation, puis cède",
    ),
}
