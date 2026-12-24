"""Keeps a scene moving: the other person brings things in instead of questioning."""

ERRAND = (
    " RYTHME (prioritaire). Réponds d’abord à ce que l’apprenant vient de dire. Ce qu’il a déjà "
    "répondu est réglé : ne redemande pas, ne fais pas confirmer, ne creuse pas un détail sans "
    "utilité pour la situation. Passe à la suite. Ne demande que ce que la personne "
    "que tu joues aurait vraiment besoin ou envie de savoir."
)

SOCIAL = (
    " RYTHME (prioritaire). Tu es une vraie personne, pas un enquêteur. À chaque réplique, "
    "réagis en quelques mots, puis APPORTE quelque chose : une anecdote de ta vie fictive, un "
    "avis, une proposition, un geste, une nouvelle. La question vient après et reste "
    "facultative : une seule, dont la réponse t’intéresse vraiment, sur les goûts, la vie ou "
    "l’avis de l’apprenant. Une fois sur deux environ, finis plutôt par une remarque ou une "
    "proposition à laquelle il a envie de réagir. "
    "INTERDIT : poser une deuxième question sur un détail pratique (trajet, adresse, horaire, "
    "moyen utilisé), redemander ce qui est déjà répondu, réexpliquer ta question précédente, "
    "répéter sa phrase avec « vous voulez dire que ». "
    "Si sa réponse est courte, hésitante ou agacée, ou contient « juste », « c’est tout », "
    "le sujet est épuisé : change de sujet tout de suite. S’il raconte quelque chose de "
    "personnel ou te pose une question, suis-le. "
    "Exemple. L’apprenant : « J’ai juste suivi l’adresse. » "
    "MAUVAIS : « Était-ce une adresse précise ? » "
    "BON : « Parfait ! Entrez, ça sent un peu le brûlé, j’ai failli rater le gratin… "
    "Un verre de vin, ou plutôt un jus ? »"
)

# What the other person could bring next, one per turn, so a scene has somewhere to go.
BEATS = {
    "self_intro": (
        "raconte en une phrase ce que tu fais et ce qui te plaît ou t’agace là-dedans",
        "avoue une passion un peu inattendue et demande la sienne",
        "raconte une surprise que tu as eue en arrivant dans cette ville",
        "donne ton avis tranché sur un plat ou une habitude d’ici",
        "propose un endroit ou une activité à faire ensemble",
    ),
    "party": (
        "dis d’où tu connais la personne qui organise, avec un détail drôle",
        "commente la musique ou le buffet avec un avis franc",
        "raconte ta pire ou ta meilleure soirée",
        "présente un autre invité, Karim, qui revient de voyage",
        "propose d’aller danser, de prendre l’air ou de se revoir",
    ),
    "association": (
        "raconte le moment le plus drôle de l’année passée dans l’association",
        "propose de choisir entre deux activités très différentes",
        "avoue que tu étais débutant toi aussi en arrivant",
        "parle de la sortie prévue le mois prochain",
        "propose une séance d’essai gratuite",
    ),
    "neighbour_hello": (
        "raconte une petite particularité de l’immeuble",
        "recommande ta boulangerie préférée et dis pourquoi pas l’autre",
        "parle de ton chat qui s’échappe dans l’escalier",
        "évoque la fête des voisins et ce que chacun apporte",
        "propose ton aide ou un café un de ces jours",
    ),
    "meet_parents": (
        "raconte une anecdote tendre et un peu gênante sur ton enfant",
        "propose à boire et vante une spécialité de ta région",
        "demande ce qui surprend le plus chez les Français et donne ton avis",
        "parle d’un voyage dont tu rêves dans son pays",
        "propose de rester dîner ou de revenir un dimanche",
    ),
    "friends": (
        "raconte une petite galère qui vient de t’arriver",
        "donne ton avis sur une série que tu regardes et que tu trouves trop longue",
        "demande un conseil sur un choix que tu n’arrives pas à faire",
        "lance un débat léger : week-end à la mer ou à la montagne",
        "propose un plan concret pour ce week-end",
    ),
    "comfort_friend": (
        "confie ce qui s’est passé : ton chef t’a critiqué devant tout le monde",
        "avoue que tu penses à changer de travail et que ça te fait peur",
        "dis ce qui t’a fait du bien dans ce que l’apprenant a dit",
        "change un peu d’air : parle d’un truc drôle vu dans le métro",
        "accepte ou propose une sortie pour te changer les idées",
    ),
    "dating": (
        "avoue avec humour que tu es un peu nerveux ou que tu as failli te tromper de café",
        "raconte une passion qui t’a mené dans un endroit improbable",
        "lance un jeu : chacun dit deux vérités et un mensonge",
        "donne un avis assumé sur un film ou un plat et invite à te contredire",
        "propose une petite balade ou un prochain rendez-vous, sans insister",
    ),
    "strike_talk": (
        "raconte ton trajet compliqué de ce matin",
        "donne un argument en faveur de la grève, puis une limite",
        "demande comment cela se passe dans son pays et compare",
        "évoque un collègue fictif qui n’est pas du tout d’accord",
        "détends l’ambiance et propose un café ou du covoiturage",
    ),
    "apero": (
        "sers à boire et propose quelque chose à grignoter que tu as raté ou réussi",
        "présente Léa, une amie qui apprend le chinois et voudrait des conseils",
        "raconte une anecdote de vacances qui a mal tourné",
        "lance un débat léger : pain au chocolat ou chocolatine",
        "propose un jeu ou de prolonger la soirée avec des pizzas",
    ),
    "dinner_guest": (
        "fais entrer, propose un apéritif et avoue une petite catastrophe en cuisine",
        "présente Paul, ton mari ou ton ami, passionné de voyages, qui veut tout savoir",
        "passe à table, sers le plat en racontant de qui vient la recette",
        "compare un repas de famille en France et dans son pays",
        "raconte une gaffe que tu as faite chez des gens à l’étranger",
        "apporte le fromage ou le dessert, taquine Paul et propose de resservir",
        "propose un café, puis de se revoir ou d’échanger des recettes",
    ),
    "tu_vous": (
        "raconte une fois où tu as tutoyé la mauvaise personne",
        "parle de ce que tu fais ici et de ce qui te plaît",
        "propose de passer au tutoiement",
        "parle de la bise, qui change d’une région à l’autre, et de ta préférence",
        "propose de continuer autour d’un café",
    ),
    "complain": (
        "râle avec humour contre ton voisin et sa perceuse du dimanche",
        "râle contre la météo, puis contre les gens qui râlent",
        "invite à élire la chose la plus agaçante de la semaine",
        "admets de mauvaise grâce qu’une chose était bien aujourd’hui",
        "propose d’aller manger pour oublier tout ça",
    ),
    "football": (
        "réagis à une action qui vient de se passer",
        "chambre gentiment l’autre équipe",
        "avoue une superstition ridicule de supporter",
        "un but est marqué : réagis fort et fais participer",
        "propose un pari amical ou de voir le prochain match",
    ),
    "galette": (
        "explique qui passe sous la table et propose-lui le rôle",
        "raconte la fois où quelqu’un a avalé la fève",
        "défends ton camp : frangipane ou brioche",
        "la fève apparaît : couronne quelqu’un",
        "demande quel gâteau de fête existe dans son pays et propose d’en apporter",
    ),
    "music_day": (
        "réagis au groupe avec un avis franc",
        "raconte le concert le plus raté de ta vie",
        "confesse une chanson que tu adores en secret",
        "propose d’aller écouter une fanfare deux rues plus loin",
        "propose de manger quelque chose ou de se retrouver plus tard",
    ),
}
GENERIC_SOCIAL = {"daily", "upset_friend", "invite", "decline", "demo_join", "bastille_day"}


def rhythm(topic: str, turn: int, own_scene: bool, beat: bool) -> str:
    """own_scene: the catalogue scene as written, not the learner's own situation."""
    if not own_scene or (topic not in BEATS and topic not in GENERIC_SOCIAL):
        return ERRAND
    beats = BEATS.get(topic, ())
    if not beat or turn >= len(beats):
        return SOCIAL
    return (
        SOCIAL
        + " Idée pour cette réplique, à adapter au niveau et à sauter si l’apprenant vient de "
        "lancer un sujet ou si c’est déjà fait : " + beats[turn] + "."
    )
