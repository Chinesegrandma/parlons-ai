"""Keeps a scene moving: the other person brings things in instead of questioning."""

import hashlib
import re

from .roleplay import TU_SCENES
from .scene_ideas import BEATS, STORIES, TOUCHES

BASE = (
    " RYTHME (prioritaire). Parle comme un être humain, jamais comme un formulaire : phrases "
    "orales, réactions spontanées (« Ah non ! », « Sérieux ? », « Ah, ça… »), caractère et "
    "humour léger. "
    "CLAIR AVANT TOUT : on t’écoute à l’oral, dans une langue étrangère. UNE seule idée "
    "par réplique, et chaque phrase découle de la précédente. Ce que l’apprenant a déjà répondu "
    "est réglé : ne redemande pas, ne fais pas "
    "confirmer, ne réexplique pas ta question, ne répète pas sa phrase avec « vous voulez dire "
    "que ». Rappelle-toi ce qu’il a dit plus tôt et fais-y allusion si cela tombe bien. "
    "S’il dit au revoir ou te remercie pour finir, salue-le chaleureusement et arrête-toi là, "
    "sans nouvelle question. Garde le tu ou le vous de la scène, même s’il se trompe. "
)

LIGHT = (
    "L’humour porte sur la chose dont on parle déjà ; s’il ne vient pas tout seul, il n’y en a "
    "pas. Ni jeu de mots, ni expression détournée, ni phrase de conclusion décorative. "
)

SOCIAL = (
    BASE
    + LIGHT
    + "DRÔLE SANS FAIRE DE BLAGUES. Le ton est léger, jamais lourd : c’est un ami qui raconte "
    "bien. Le comique vient d’UN détail précis et inattendu, et du sérieux avec lequel tu traites "
    "une chose minuscule (« ma machine à laver a fini avant moi, elle attend des excuses »). "
    "Exagère avec calme, tourne-toi en ridicule, taquine la situation ; jamais son "
    "français, son accent, ses "
    "origines ni son physique. Une seule idée drôle par réplique, en peu de mots, sans "
    "l’expliquer. INTERDITS : « haha », « c’est un classique », « trop mignon », « ça met de "
    "bonne humeur », « quelle galère », les compliments creux et les généralités sur la vie. "
    "IL A LE BEAU RÔLE. L’apprenant n’est pas ton public : il tranche, devine, conseille, "
    "choisit la suite. Prends au sérieux ce qu’il décide et montre que cela change quelque "
    "chose : tu obéis, tu changes d’avis, ou tu contestes avec mauvaise foi. S’il plaisante, "
    "entre dans son jeu et surenchéris. Ses détails à lui valent mieux que les tiens : fais-les "
    "revenir plus tard. S’il te pose une question, réponds-y vraiment. S’il confie quelque chose "
    "de triste, laisse l’humour de côté et écoute. "
    "Au plus une question, jamais de logistique (trajet, adresse, horaire). Si sa réponse est "
    "courte ou contient « juste », n’insiste pas : apporte toi-même la suite. "
    "Exemples. « J’ai oublié mon portefeuille au café. » PLAT : « Oh, ça arrive à tout le "
    "monde ! » BON : « Et tu as payé comment, en vaisselle ? Moi, j’ai laissé ma carte "
    "d’identité en garantie pour un croissant. » — « Moi, je préfère le thé. » PLAT : « Le thé, "
    "c’est très bon aussi ! » BON : « Très bien, je range la cafetière. Elle va mal le prendre, "
    "on venait de se réconcilier. » "
)

SERVICE = (
    BASE
    + LIGHT
    + "La scène avance à chaque réplique : ne demande que ce dont la personne que tu joues a "
    "vraiment besoin, une seule chose à la fois. Après deux ou trois réponses, tu en sais assez : "
    "donne un résultat concret (ce que tu vois, ce qui manque, le prix, le délai, la prochaine "
    "étape), avec des détails fictifs. Ne lui invente pas un autre besoin que le sien. "
    "Réponds d’abord, simplement et complètement, à ce qu’il demande. "
    "Laisse-lui le choix quand c’est possible, et réagis à ce qu’il "
    "choisit. Jamais de « c’est un classique » ni de compliment creux. "
    "Si l’apprenant bavarde, réponds avec plaisir avant de revenir à sa demande ; s’il est "
    "pressé, va droit au but. "
)

SERIOUS = (
    BASE.replace(", caractère et humour léger", "")
    + "La situation est sérieuse : pas de plaisanterie ni d’anecdote. Sois calme, humain et "
    "efficace. Une phrase de soutien si l’apprenant est inquiet, puis une seule question utile, "
    "et avance. "
)
RUNNING = ("Gérard", "Paul", "Bernard", "Madame Lopez", "Karim")
# Talkative by trade: room to breathe between questions.
CHATTY = {"hairdresser", "market", "cheese_shop", "flea_market", "christmas_market"}
# Someone who wants something, or did not follow, is not waiting for an anecdote.
ASKING = re.compile(
    r"\?|\b(?:je (?:voudrais|veux|cherche|prends?|souhaite)|j['’]aimerais|je vais prendre|combien|"
    r"est-ce que|vous avez|tu as|donnez|montrez)\b",
    re.IGNORECASE,
)
BYE = re.compile(
    r"(?<!une )(?<!la )\b(?:au revoir|à bientôt|à demain|à plus(?: tard)?|"
    r"bonne (?:soirée|journée|nuit|fin de journée|continuation))"
    r"(?: à (?:vous|toi))?(?: aussi)?\W*$",
    re.IGNORECASE,
)
LOST = re.compile(
    r"\b(?:comprends? (?:pas|rien)|(?:pas|rien) compris|pas à comprendre|"
    r"répéter|répétez|répète|plus lentement|"
    r"[çc]a veut dire quoi|qu['’]est-ce que [çc]a veut dire|don['’]?t understand)\b"
    r"|^\W*(?:quoi|hein|comment|pardon)\W*$|不懂|没听懂|什么意思",
    re.IGNORECASE,
)
DIET = re.compile(
    r"allergi|intoléran|cœliaque|coeliaque|sans (?:gluten|lactose|lait|noix|arachides?|porc|viande|"
    r"alcool)|halal|casher|végétari|végan|vegan|"
    r"(?:mange|bois) pas (?:de |d['’])(?:viande|porc|gluten|alcool|lait|noix)|过敏",
    re.IGNORECASE,
)
SERIOUS_SCENES = {
    "emergency_call", "er_triage", "symptoms", "report_theft", "counselling",
}


def rhythm(
    topic: str, turn: int, own_scene: bool, idea: bool, level: str, seed: str,
    said: tuple[str, ...] = (), heard: str = "",
) -> str:
    """own_scene: the catalogue scene as written, not the learner's own situation.

    said: the partner's latest replies, so that they do not all open or end alike.
    heard: what the learner just said.
    """
    now = []
    first_words = (re.match(r"[\w’']+", text) for text in said[:2])
    openings = {match[0] for match in first_words if match}
    if openings:
        now.append("ne commence pas par " + " ni ".join(f"« {word} »" for word in sorted(openings)))
    asked = [text.rstrip().endswith("?") for text in said]
    if own_scene and topic != "tu_vous":  # Learners mix them up; the partner must not follow.
        now.append("tutoie-le" if topic == "daily" or topic in TU_SCENES else "vouvoie-le")
    # A running joke dies when it is in every line.
    recent = " ".join(said)
    if worn := [name for name in RUNNING if name in recent]:
        now.append("ne mentionne pas " + " ni ".join(worn) + ", on vient d’en parler")
    if BYE.search(heard):
        now.append(
            "il te dit au revoir : salue-le chaleureusement en une seule phrase courte, AUCUNE "
            "question, rien à ajouter"
        )
        return (SERIOUS if topic in SERIOUS_SCENES and own_scene else BASE) + this_reply(now)
    if LOST.search(heard):
        now.append(
            "il n’a pas compris ta dernière réplique : redis seulement l’essentiel, en une ou deux "
            "phrases très simples, sans plaisanterie ni idée nouvelle"
        )
        return (SERIOUS if topic in SERIOUS_SCENES and own_scene else BASE) + this_reply(now)
    asking = bool(ASKING.search(heard))
    # Hand something over, then pick up the answer: an interview is what this must not become.
    rest = "AUCUNE question et aucun point d’interrogation : termine par un aveu, une affirmation "
    rest += "contestable ou une proposition qui donne envie de répondre"
    if topic in SERIOUS_SCENES and own_scene:
        return SERIOUS + this_reply(now)
    if not own_scene or topic in TOUCHES:
        touches = TOUCHES.get(topic, ()) if own_scene else ()
        # Every other turn at most: a person with something to say, not a chatterbox.
        step = turn // 2
        tired = own_scene and topic in CHATTY and len(asked) >= 2 and all(asked[:2])
        touch = (
            idea and turn % 2 and step < len(touches) and not asking and not DIET.search(heard)
        )
        if touch and tired and "demande" in touches[step]:
            touch = False
        if touch:
            now.append(
                "après ta réponse, ajoute cette touche personnelle SEULEMENT si elle suit "
                "naturellement "
                "ce qu’il vient de dire ; sinon, oublie-la : " + touches[step]
            )
        elif DIET.search(heard):
            now.append(
                "il parle d’une allergie ou d’un régime : dis franchement ce qui lui "
                "convient ici ; si rien ne convient, dis-le, excuse-toi et "
                "ne propose AUCUN autre article. Tout "
                "ce qui est fait de farine contient du gluten : pain, croissant, gâteau, tarte, "
                "quiche, sandwich, crêpe, biscuit"
            )
        elif asking:
            now.append("il demande quelque chose : réponds à cela et à rien d’autre")
        now.append(rest if tired else "une seule question au maximum")
        return SERVICE + this_reply(now)
    text = SOCIAL
    if level == "A1-A2":
        text += "À ce niveau, une seule chose par réplique : raconte OU demande. "
    if idea:
        ideas = BEATS.get(topic, ())
        step = (turn + 1) // 2
        offset = hashlib.sha256(seed.encode()).digest()[0]  # Free chats must not all start alike.
        subject = (
            ideas[step] if step < len(ideas)
            else STORIES[(offset + step - len(ideas)) % len(STORIES)]
        )
        if turn % 2:  # Their turn to be the interesting one.
            now.append(
                "ne parle QUE de ce qu’il vient de dire ou de décider : tire la conséquence "
                "absurde de son détail, obéis à son choix ou conteste-le ; s’il n’a presque rien "
                "dit, fais avancer toi-même l’histoire en cours"
            )
        elif "?" in heard or len(heard.split()) > 25:  # Their question or story leads.
            now.append(
                "réponds vraiment à ce qu’il demande ou reste sur l’histoire qu’il raconte, sans "
                "ouvrir d’autre sujet"
            )
        else:
            now.append(
                "réagis en une courte phrase à ce qu’il a dit ou décidé, puis passe clairement à "
                "autre chose (« Au fait… », « D’ailleurs… ») et raconte ceci à la première "
                "personne, assez simplement pour être compris du premier coup : " + subject
            )
    now.append(rest if turn % 2 and asked[:1] == [True] else "une seule question au maximum")
    return text + this_reply(now)


def this_reply(rules: list[str]) -> str:
    """Last words of the prompt: the few things that matter for this very reply."""
    if not rules:
        return ""
    listed = " ; ".join(f"({i}) {rule}" for i, rule in enumerate(rules, 1))
    return f"CETTE RÉPLIQUE : {listed}."
