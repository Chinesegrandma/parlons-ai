"""Bounded fictional complications for repeatable role-play sessions."""

import hashlib

EVENTS = {
    "bank_card": ("Un justificatif manque.", "La formule demandée n'est pas disponible."),
    "bank_transfer": ("Le bénéficiaire fictif est introuvable.", "Un délai imprévu est annoncé."),
    "doctor": ("Le créneau demandé est indisponible.", "Le rendez-vous fictif doit être déplacé."),
    "symptoms": ("Le personnage ne comprend pas un mot.", "Il demande de préciser la chronologie."),
    "renting": ("Le logement est déjà réservé.", "Une pièce manque dans le dossier fictif."),
    "post": ("Le colis n'a pas d'étiquette.", "Le tarif annoncé est différent du tarif attendu."),
    "customer_service": (
        "La référence fictive est introuvable.",
        "Le remboursement prend du retard.",
    ),
    "restaurant": ("Le plat choisi est épuisé.", "Une erreur apparaît sur l'addition."),
    "cafe": ("La boisson demandée est indisponible.", "La commande a été mal comprise."),
    "shopping": ("La taille demandée est épuisée.", "Le prix affiché diffère du prix en caisse."),
    "transport": ("Le train est annulé.", "Le quai change au dernier moment."),
    "travel": ("La rue est fermée.", "Le passant ne connaît qu'un itinéraire alternatif."),
    "self_intro": (
        "Il y a un malentendu sur un détail.",
        "Une question inattendue sur un loisir arrive.",
    ),
    "friends": ("Un ami doit changer ses plans.", "Un ami a un avis différent."),
    "invite": ("La personne n'est pas disponible à l'heure proposée.", "Le lieu est fermé."),
    "decline": ("L'ami propose une autre date.", "L'ami demande poliment une explication."),
    "course": ("Le cours est complet.", "Deux cours ont le même horaire."),
    "teacher": ("La consigne a été mal comprise.", "La date limite fictive a changé."),
    "report": ("Un délai est menacé.", "Une dépendance du projet est bloquée."),
    "interview": (
        "Le recruteur demande un exemple d'échec.",
        "Il demande de clarifier un résultat.",
    ),
}


EXTRA_EVENTS = {
    "bank_card": [
        "Le rendez-vous est écourté.",
        "Le justificatif de domicile est au nom d'un tiers.",
        "Le dépôt initial dépasse le budget prévu.",
        "Un type de compte ne permet pas l'option souhaitée.",
        "La carte ne peut être livrée à l'adresse actuelle.",
        "Le conseiller demande de comparer deux offres."
    ],
    "bank_transfer": [
        "Le montant saisi est incorrect.",
        "La devise souhaitée n'est pas disponible.",
        "Des frais imprévus sont annoncés.",
        "Le plafond fictif est dépassé.",
        "Le virement doit être confirmé par un autre moyen.",
        "Le destinataire signale un montant différent."
    ],
    "doctor": [
        "Le secrétariat propose un autre praticien.",
        "Le rendez-vous est avancé.",
        "Le cabinet change d'adresse.",
        "Le secrétariat demande le motif de la visite.",
        "Le créneau proposé est incompatible avec le travail.",
        "Il faut choisir entre deux horaires."
    ],
    "symptoms": [
        "Le personnage demande où se situe la douleur.",
        "Le personnage demande si le symptôme est intermittent.",
        "Il faut préciser un facteur déclencheur.",
        "Le personnage reformule un détail de travers.",
        "Il demande de décrire l'intensité avec des mots simples.",
        "Il demande une distinction entre deux symptômes."
    ],
    "renting": [
        "Le loyer annoncé exclut les charges.",
        "La visite doit être déplacée.",
        "La date d'entrée proposée ne convient pas.",
        "Le propriétaire demande une garantie supplémentaire fictive.",
        "Une pièce est plus petite que prévu.",
        "Le bail proposé a une durée différente."
    ],
    "post": [
        "Le carton est trop grand.",
        "L'adresse est incomplète.",
        "Le délai annoncé ne convient pas.",
        "Le colis est trop lourd pour le tarif prévu.",
        "Le suivi n'est pas inclus.",
        "Le destinataire est absent à la livraison."
    ],
    "customer_service": [
        "Le conseiller demande de reformuler la demande.",
        "Le produit de remplacement est indisponible.",
        "La livraison fictive est repoussée.",
        "Le numéro de dossier ne correspond pas.",
        "Le conseiller propose un avoir plutôt qu'un remboursement.",
        "Il faut choisir entre deux solutions."
    ],
    "restaurant": [
        "Le restaurant n'a plus de table à l'intérieur.",
        "Un ingrédient ne convient pas au client.",
        "Le plat arrive froid.",
        "L'accompagnement proposé est différent.",
        "Le serveur confond deux commandes.",
        "Le paiement séparé demande une précision."
    ],
    "cafe": [
        "La terrasse est complète.",
        "La machine à carte est en panne.",
        "Le lait souhaité est épuisé.",
        "Une commande à emporter est servie sur place.",
        "Le serveur propose une autre taille.",
        "Le prix de la formule ne correspond pas à l'affichage."
    ],
    "shopping": [
        "Le vêtement présente un défaut.",
        "La réduction ne s'applique pas au produit choisi.",
        "Le ticket fictif manque.",
        "La couleur demandée n'est plus disponible.",
        "Le magasin propose un avoir pour un échange.",
        "La livraison est plus tardive que prévu."
    ],
    "transport": [
        "Le billet proposé est pour un autre jour.",
        "La correspondance est trop courte.",
        "Le tarif réduit ne s'applique pas.",
        "Le train est complet.",
        "Le départ est déplacé dans une autre gare.",
        "Le trajet nécessite un changement supplémentaire."
    ],
    "travel": [
        "Le métro est fermé.",
        "Le chemin proposé est trop long à pied.",
        "Le passant a mal compris la destination.",
        "Un bus est dévié.",
        "Il faut choisir entre deux itinéraires.",
        "L'adresse est ambiguë."
    ],
    "self_intro": [
        "Le personnage confond le métier de l'apprenant.",
        "Il demande de préciser un centre d'intérêt.",
        "Il ne connaît pas la ville mentionnée.",
        "Il demande pourquoi l'apprenant a choisi un domaine.",
        "Il pose une question sur un projet futur.",
        "Il invite l'apprenant à comparer deux expériences."
    ],
    "friends": [
        "Le lieu de rencontre ferme plus tôt.",
        "Un ami a oublié le rendez-vous.",
        "Une autre personne rejoint le groupe.",
        "Le budget prévu ne convient pas à tout le monde.",
        "Un ami comprend mal une plaisanterie.",
        "Un ami demande un conseil sur un choix."
    ],
    "invite": [
        "Le budget de la sortie est trop élevé.",
        "La météo rend le plan impossible.",
        "Une autre personne veut venir.",
        "Le transport retour pose problème.",
        "La réservation est complète.",
        "L'ami propose une activité différente."
    ],
    "decline": [
        "L'ami propose un compromis.",
        "L'ami a déjà réservé une place.",
        "L'ami demande si une autre activité conviendrait.",
        "L'ami comprend mal la raison du refus.",
        "L'ami propose une visite plus courte.",
        "L'ami souhaite reprogrammer un autre jour."
    ],
    "course": [
        "Un prérequis manque.",
        "Le cours a changé de salle.",
        "Le nombre de crédits ne suffit pas.",
        "Le cours choisi est en ligne.",
        "Une place se libère dans un autre groupe.",
        "La date limite d'inscription est proche."
    ],
    "teacher": [
        "Un exemple demandé n'est pas disponible.",
        "Le professeur demande de préciser la difficulté.",
        "Le travail doit être rendu dans un autre format.",
        "Le professeur propose un délai différent.",
        "Le sujet du devoir a été mal compris.",
        "Il faut expliquer une absence."
    ],
    "report": [
        "Une estimation change.",
        "Le responsable demande de distinguer risque et problème.",
        "Un membre de l'équipe est absent.",
        "Une priorité concurrente apparaît.",
        "Le budget fictif est réduit.",
        "Le responsable demande une alternative plus rapide."
    ],
    "interview": [
        "Le recruteur demande un résultat mesurable.",
        "Il demande de justifier un changement de domaine.",
        "Il présente un désaccord professionnel fictif.",
        "Il demande de raconter une difficulté d'équipe.",
        "Il demande une explication pour un terme technique.",
        "Il demande de préciser les attentes du poste."
    ]
}
EVENTS = {topic: events + tuple(EXTRA_EVENTS[topic]) for topic, events in EVENTS.items()}
# Errands for students living in France.
EVENTS |= {
    "caf": (
        "Il manque un document au dossier.",
        "Il faut revenir un autre jour.",
        "L'agent ne retrouve pas le dossier fictif.",
    ),
    "residence": (
        "Il manque un document au dossier.",
        "Aucun créneau n'est disponible cette semaine.",
        "L'adresse du dossier n'est plus à jour.",
    ),
    "ameli": (
        "Il manque un document au dossier.",
        "La ligne est mauvaise et il faut répéter le numéro fictif.",
    ),
    "edl": (
        "L'agent dit qu'une rayure est normale et ne veut pas la noter.",
        "Une clé manque.",
        "Un appareil ne fonctionne pas.",
    ),
    "repair": (
        "La réparation serait peut-être à la charge du locataire.",
        "Le technicien ne peut pas venir avant la semaine suivante.",
    ),
    "deposit": (
        "Le propriétaire veut retenir une somme pour le ménage, sans justificatif.",
        "Le propriétaire dit ne pas avoir reçu la nouvelle adresse.",
    ),
    "parcel": (
        "Le colis est introuvable sous ce nom ; il faut l'épeler.",
        "La pièce d'identité ne porte pas le même nom que le colis.",
    ),
    "phone_plan": (
        "Le conseiller insiste pour vendre une option payante.",
        "Le forfait affiché n'est plus disponible.",
    ),
    "phone_cancel": (
        "Le conseiller fait une offre pour retenir le client.",
        "Le conseiller demande le motif du départ.",
    ),
    "pharmacy": (
        "Le produit demandé nécessite une ordonnance.",
        "Le produit est en rupture de stock.",
    ),
    "bakery": (
        "Il n'y a plus ce qui est demandé.",
        "La carte bancaire n'est pas acceptée pour ce petit montant.",
    ),
    "return_item": (
        "Le ticket de caisse manque.",
        "Le magasin propose un avoir au lieu d'un remboursement.",
    ),
    "train_refund": (
        "L'agent demande de faire la démarche en ligne.",
        "Le billet fictif est introuvable.",
    ),
    "hotel": (
        "La réservation est introuvable.",
        "La chambre n'est pas encore prête.",
    ),
    "lunch": (
        "Un plat ne convient pas à une personne du groupe.",
        "Tout le monde parle d'un sujet que l'apprenant ne connaît pas.",
    ),
    "first_day": (
        "Le badge n'est pas encore prêt.",
        "La personne qui devait accueillir l'apprenant est absente.",
    ),
    "disagree": (
        "Un collègue interrompt poliment.",
        "Un collègue demande un exemple concret.",
    ),
    "report_theft": (
        "Le policier demande une description beaucoup plus précise de l'objet.",
        "Il demande de préciser l'heure et le lieu.",
    ),
    "emergency_call": (
        "L'opérateur a mal entendu l'adresse et demande de l'épeler.",
        "Il demande de rester en ligne et de décrire ce que l'on voit.",
    ),
    "clarify": (
        "L'employé répète avec une erreur sur la date.",
        "L'employé utilise un sigle inconnu.",
    ),
}


EVERYDAY_EVENTS = {
    "restaurant_booking": (
        "Le restaurant est complet à l'heure demandée.",
        "La cuisine ne peut pas garantir l'absence de traces d'un allergène.",
    ),
    "delivery_problem": (
        "Le restaurant affirme que tout était dans le sac.",
        "La cuisine ferme dans dix minutes.",
    ),
    "market": (
        "Le produit demandé n'est plus de saison.",
        "Le marchand n'accepte pas la carte sous dix euros.",
    ),
    "supermarket": (
        "Le produit est en rupture de stock.",
        "La caisse automatique est bloquée.",
    ),
    "second_hand": (
        "Un autre acheteur propose le prix complet.",
        "Le meuble a une rayure absente de l'annonce.",
    ),
    "hairdresser": (
        "Le salon a du retard et propose une autre personne.",
        "La coupe demandée ne convient pas bien au type de cheveux, selon le salon.",
    ),
    "gym": (
        "Des frais d'inscription n'étaient pas annoncés.",
        "Le tarif étudiant ne s'applique qu'aux heures creuses.",
    ),
    "library": (
        "Le livre demandé est déjà emprunté.",
        "Il manque un justificatif de domicile.",
    ),
    "navigo": (
        "La photo fournie n'est pas acceptée.",
        "Le lecteur de carte ne reconnaît pas l'ancienne carte.",
    ),
    "ticket_check": (
        "Le ticket est valable dans une autre zone.",
        "Le téléphone avec le billet n'a plus de batterie.",
    ),
    "taxi": (
        "Une rue est fermée et le trajet sera plus long.",
        "Le terminal de carte ne fonctionne pas.",
    ),
    "carpool": (
        "Le point de rendez-vous a changé.",
        "Un autre passager a une heure de retard.",
    ),
    "luggage_lost": (
        "Le reçu du bagage est illisible.",
        "Le bagage a été localisé dans une autre ville.",
    ),
    "flatshare": (
        "Une autre personne est déjà très intéressée.",
        "La chambre se libère un mois plus tard que prévu.",
    ),
    "lease_end": (
        "Le propriétaire pense que le préavis est de trois mois.",
        "La date proposée pour l'état des lieux ne convient pas.",
    ),
    "neighbour_noise": (
        "Le voisin dit que le bruit vient d'un autre appartement.",
        "Une fête est déjà prévue ce week-end.",
    ),
    "water_leak": (
        "Le robinet d'arrêt est introuvable.",
        "Le voisin a déjà des dégâts sur ses meubles.",
    ),
    "locksmith": (
        "Le prix annoncé augmente pendant l'appel.",
        "Le serrurier ne peut venir que dans trois heures.",
    ),
    "tax": (
        "Le formulaire en ligne ne reconnaît pas la personne.",
        "Une fiche de paie manque.",
    ),
    "card_blocked": (
        "Un deuxième paiement inconnu vient d'apparaître.",
        "La nouvelle carte arrivera dans dix jours.",
    ),
    "insurance": (
        "L'offre la moins chère ne couvre pas le vol.",
        "L'attestation n'arrivera que demain.",
    ),
    "internet_box": (
        "Le technicien ne vient pas au rendez-vous.",
        "La panne concerne tout le quartier.",
    ),
    "dentist": (
        "Il faut un deuxième rendez-vous.",
        "Le soin proposé coûte plus cher que prévu.",
    ),
    "optician": (
        "L'ordonnance est trop ancienne.",
        "La monture choisie n'est plus disponible.",
    ),
    "counselling": (
        "Le premier créneau est dans trois semaines.",
        "Le psychologue demandé ne prend plus de nouveaux patients.",
    ),
    "er_triage": (
        "L'attente est de plusieurs heures.",
        "Il faut appeler un proche pour le retour.",
    ),
    "party": (
        "La musique est très forte et il faut répéter.",
        "Une troisième personne rejoint la conversation.",
    ),
    "meet_parents": (
        "Le plat servi contient un ingrédient que l'apprenant ne mange pas.",
        "Une question un peu personnelle est posée.",
    ),
    "neighbour_hello": (
        "Le voisin signale que le tri est mal fait dans l'immeuble.",
        "L'ascenseur est en panne.",
    ),
    "association": (
        "Le cours pour débutants est complet.",
        "L'horaire a changé cette année.",
    ),
    "upset_friend": (
        "L'ami se justifie au lieu de s'excuser.",
        "L'ami a lui aussi un reproche à faire.",
    ),
    "comfort_friend": (
        "L'ami n'a pas envie de recevoir de conseils.",
        "L'ami change brusquement de sujet.",
    ),
    "dating": (
        "Un long silence s'installe.",
        "L'autre personne préfère rester en amitié.",
    ),
    "school_office": (
        "Le service ferme dans cinq minutes.",
        "Le dossier d'inscription est incomplet.",
    ),
    "group_project": (
        "Un membre du groupe ne répond plus.",
        "La date de rendu est avancée.",
    ),
    "presentation": (
        "Le projecteur tombe en panne.",
        "L'enseignant demande de conclure en deux minutes.",
    ),
    "internship": (
        "L'entreprise ne propose que quatre mois.",
        "La signature de la convention prend du retard.",
    ),
    "student_job": (
        "Le poste demande de travailler le dimanche matin.",
        "Le gérant propose de commencer sans contrat écrit.",
    ),
    "coffee_chat": (
        "Le chef arrive au milieu de la conversation.",
        "Le collègue se plaint d'un autre collègue.",
    ),
    "work_call": (
        "Le client parle très vite et donne un long numéro.",
        "Le client est mécontent d'un retard.",
    ),
    "ask_leave": (
        "Un collègue est déjà absent aux mêmes dates.",
        "Le responsable propose de décaler d'une semaine.",
    ),
    "salary": (
        "Le budget de l'année est déjà fermé.",
        "Le responsable propose une prime unique.",
    ),
    "strike_transport": (
        "Le train annoncé vient d'être supprimé.",
        "Le bus de remplacement est complet.",
    ),
    "strike_talk": (
        "Un collègue gréviste rejoint la discussion.",
        "Le collègue demande un avis plus tranché.",
    ),
    "demo_street": (
        "La station de métro la plus proche est fermée.",
        "Le cortège change de rue.",
    ),
    "demo_join": (
        "La personne insiste pour obtenir une signature.",
        "Il y a trop de bruit pour bien s'entendre.",
    ),
    "apero": (
        "L'apéro se transforme en dîner.",
        "Quelqu'un propose un aliment inconnu.",
    ),
    "dinner_guest": (
        "Le plat contient un ingrédient que l'apprenant ne mange pas.",
        "Le repas dure et le dernier métro approche.",
    ),
    "cheese_shop": (
        "Le fromage demandé n'est pas encore à point.",
        "Le total dépasse le budget annoncé.",
    ),
    "tu_vous": (
        "La personne passe soudain au tutoiement.",
        "Un supérieur hiérarchique arrive dans la conversation.",
    ),
    "complain": (
        "L'ami trouve que l'apprenant est trop optimiste.",
        "L'ami se plaint maintenant du service au café.",
    ),
    "football": (
        "L'arbitre prend une décision contestée.",
        "L'écran s'éteint au mauvais moment.",
    ),
    "christmas_market": (
        "Le gobelet est consigné et il faut payer un supplément.",
        "L'article choisi est le dernier et il est abîmé.",
    ),
    "galette": (
        "Deux personnes disent avoir la fève.",
        "Il manque une part pour un collègue.",
    ),
    "sales": (
        "Le prix en caisse n'inclut pas la réduction.",
        "La dernière pièce a un petit défaut.",
    ),
    "music_day": (
        "La pluie commence à tomber.",
        "Le concert suivant est à l'autre bout de la ville.",
    ),
    "bastille_day": (
        "Le feu d'artifice est annulé à cause du vent.",
        "Le métro ferme plus tôt dans le quartier.",
    ),
    "flea_market": (
        "Un autre visiteur veut le même objet.",
        "Le vendeur ne prend que des espèces.",
    ),
}
EVENTS.update(EVERYDAY_EVENTS)


def scenario_event_prompt(
    topic: str, session_id: str, previous_turns: int, level: str = "B1-B2",
    state: str | None = None,
) -> str:
    events = EVENTS.get(topic)
    if not events:
        return ""
    digest = hashlib.sha256(session_id.encode()).digest()
    trigger = 1 + digest[0] % 5
    event = events[digest[1] % len(events)]
    if previous_turns < trigger or state == "resolved":
        return ""
    difficulty = {
        "A1-A2": "une difficulté simple avec vocabulaire accessible",
        "C1": "une contrainte à négocier avec nuances",
    }.get(level, "une difficulté concrète à résoudre")
    if previous_turns == trigger or state == "pending":
        return (
            " ÉVÉNEMENT FICTIF: introduis clairement maintenant, sans donner la solution : "
            + event + " Adapte la formulation : " + difficulty
            + ". Si déjà introduit dans le contexte, ne le répète pas. "
            "Donne une occasion de clarifier, négocier ou proposer une solution. "
            "Si réellement introduit, ajoute event_state=introduced et event_evidence="
            "une citation exacte de la réplique assistant qui introduit cet événement."
        )
    return (
        " Événement prévu précédemment : " + event
        + " Ne le réintroduis pas s’il a déjà été abordé. Vérifie le contexte : "
        "s’il reste à résoudre, réponds à la tentative réelle de l’apprenant. "
        "Si l’apprenant a réellement résolu le problème, poursuis naturellement et ajoute "
        "event_state=resolved et event_evidence=une citation exacte du dernier message user "
        "qui montre la résolution. Sinon, laisse ces champs vides."
    )
