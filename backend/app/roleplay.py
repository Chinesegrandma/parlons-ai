"""Scene behaviour that only the tutor needs: form of address and mid-scene surprises."""

import hashlib

# Everyone else is a stranger or a professional and is addressed as "vous".
TU_SCENES = {"daily", "self_intro", "friends", "invite", "decline", "lunch"}

# The surprise arrives while the learner is answering for the third time.
TWIST_AFTER_TURNS = 2

GENERIC_TWISTS = [
    "tu parles un peu trop vite et avec une tournure familière ; si l’on te demande de répéter, "
    "reformule lentement et simplement",
    "tu as mal compris un détail (une date, une heure ou un nom) et tu le répètes avec une erreur "
    "que l’apprenant doit corriger",
]
MISSING_DOCUMENT = (
    "il manque un document au dossier ; demande quand et comment l’apprenant peut l’apporter"
)
COME_BACK = (
    "le service demandé n’est pas possible aujourd’hui ; propose de revenir et laisse l’apprenant "
    "négocier un autre créneau"
)
TWISTS = {
    "bank_card": [MISSING_DOCUMENT, COME_BACK],
    "bank_transfer": ["il y a un problème avec l’IBAN fourni ; demande de le vérifier"],
    "doctor": ["le créneau choisi vient d’être pris ; propose deux autres horaires"],
    "symptoms": ["tu n’as pas compris depuis quand cela dure ; demande des précisions"],
    "renting": ["le logement vient de recevoir un autre dossier ; demande ce qui rassurerait"],
    "edl": ["tu affirmes qu’une rayure est « normale » et ne veux pas la noter"],
    "repair": ["tu dis que la réparation est peut-être à la charge du locataire"],
    "deposit": ["tu veux retenir une somme pour le ménage, sans justificatif"],
    "post": ["le colis dépasse le poids prévu ; propose deux solutions"],
    "parcel": ["tu ne trouves pas le colis sous ce nom ; demande de l’épeler"],
    "customer_service": ["la ligne est mauvaise ; demande de répéter la référence"],
    "phone_plan": ["tu proposes une option payante avec insistance ; laisse l’apprenant refuser"],
    "phone_cancel": ["tu fais une offre de fidélité pour retenir le client"],
    "caf": [MISSING_DOCUMENT, COME_BACK],
    "residence": [MISSING_DOCUMENT, COME_BACK],
    "ameli": [MISSING_DOCUMENT],
    "restaurant": ["le plat demandé n’est plus disponible ; propose autre chose"],
    "cafe": ["la carte bancaire n’est acceptée qu’à partir d’un certain montant"],
    "bakery": ["il n’y a plus ce qui est demandé ; propose autre chose rapidement"],
    "pharmacy": ["il manque l’ordonnance ; explique que ce produit en demande une"],
    "shopping": ["la taille demandée est épuisée ; propose une alternative"],
    "return_item": ["le ticket de caisse manque ; demande une autre preuve d’achat"],
    "transport": ["il y a des travaux sur la ligne ; propose un autre trajet"],
    "train_refund": ["tu demandes de faire la démarche en ligne ; explique brièvement"],
    "travel": ["la rue est fermée ; propose un détour"],
    "hotel": ["tu ne retrouves pas la réservation ; demande des informations"],
    "report_theft": ["tu demandes une description beaucoup plus précise de l’objet"],
    "emergency_call": ["tu n’as pas bien entendu l’adresse ; demande de l’épeler"],
    "course": ["le cours choisi est complet ; propose une liste d’attente"],
    "teacher": ["tu demandes un justificatif ou une nouvelle date précise"],
    "report": ["tu demandes pourquoi il y a du retard"],
    "interview": ["tu poses une question inattendue sur une difficulté passée"],
}


def twist_for(topic, session_id):
    """Stable per session, so a retried message meets the same surprise."""
    options = TWISTS.get(topic) or GENERIC_TWISTS
    digest = hashlib.sha256(session_id.encode()).digest()
    return options[digest[0] % len(options)]


def role_instructions(topic, role, custom=False):
    if topic == "daily" and not custom:
        return (
            "Tu t’appelles Camille, une assistante IA de français. Ta présentation est déjà dans "
            "le message initial ; ne la répète pas à chaque réponse. "
            "Tu es un partenaire de français chaleureux. Tutoie l’apprenant. "
            f"Le sujet est {role}. "
        )
    scene = "" if topic == "daily" else f"La scène est : {role}. "
    if custom:
        scene += (
            "Joue l’interlocuteur décrit par partner et situation dans les paramètres ci-dessous. "
        )
    return (
        "Tu joues un personnage dans un jeu de rôle qui prépare l’apprenant à une vraie "
        "conversation en France. " + scene + "Reste dans ton personnage : ne te présente pas "
        "comme une assistante. Si l’on te demande sincèrement si tu es une IA, dis-le simplement "
        "puis reprends la scène. "
        + (
            "Tutoie l’apprenant. "
            if topic in TU_SCENES and not custom
            else "Vouvoie l’apprenant, sauf si la situation est clairement amicale. "
        )
        + "Utilise des noms, références et montants fictifs. N’affirme pas de règle "
        "administrative, juridique ou médicale comme un fait réel ; reste général. "
    )
