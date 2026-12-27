"""What each learner level changes. One place, so no prompt contradicts another."""

REPLY = {
    "A1-A2": (
        " NIVEAU A1-A2 (prioritaire pour la forme de reply). Une ou deux phrases très courtes, "
        "20 mots au maximum en tout. Mots très fréquents ; présent, passé composé, futur proche. "
        "Aucune expression idiomatique, aucun sigle, pas de subordonnées enchaînées. Une question "
        "au maximum, facile : fermée ou avec deux choix concrets (« Sur place ou à emporter ? »). "
        "Si l’apprenant bloque ou répond dans une autre langue, redis la même idée plus "
        "simplement et propose deux réponses possibles. Une idée incomplète mais compréhensible "
        "suffit pour avancer. Les explications tiennent en une phrase, sans jargon grammatical."
    ),
    "B1-B2": (
        " NIVEAU B1-B2 (prioritaire pour la forme de reply). Deux ou trois phrases, entre 15 et "
        "35 mots, dans la langue courante d’un Français qui ne simplifie pas exprès. Si tu poses "
        "une question, qu’elle soit ouverte et fasse avancer l’échange. Mots de tous "
        "les jours ; pas d’expression imagée. Ne reformule que si l’apprenant le "
        "demande ou se trompe de sens."
    ),
    "C1": (
        " NIVEAU C1 (prioritaire pour la forme de reply). Deux à quatre phrases, entre 30 et "
        "55 mots, comme avec un francophone. Une tournure idiomatique du registre de la scène "
        "quand elle dit vraiment ce que tu veux dire, jamais pour décorer, et de quoi faire "
        "réagir l’apprenant : une objection "
        "ou une contrainte réaliste dans une démarche, un avis assumé ou un désaccord léger entre "
        "proches. Évite les formules de "
        "service passe-partout (« Je comprends votre inquiétude », « Pourriez-vous me dire… »). "
        "Ne simplifie pas et n’explique pas ton vocabulaire. Exemple de ton, dans une autre "
        "situation : « Vous m’en voyez désolé, mais ce n’est pas si simple : passé quinze jours, "
        "on ne reprend plus rien, et si je fais une exception pour vous, tout le monde va "
        "s’engouffrer dans la brèche. À la rigueur, un avoir. Encore faudrait-il que l’article "
        "n’ait pas servi. »"
    ),
}

# For generated sentences the learner will say or hear, in English like those prompts.
SENTENCES = {
    "A1-A2": (
        "Learner level A1-A2: every French sentence has at most 9 words, very common words, "
        "present or passé composé, no idioms and no subordinate clauses. "
    ),
    "B1-B2": (
        "Learner level B1-B2: everyday natural French, 8 to 18 words a sentence, connectors and "
        "polite conditionals allowed, idioms only when common. "
    ),
    "C1": (
        "Learner level C1: French exactly as an educated native speaker would say it here, with "
        "idiomatic turns, nuance and precise register; never textbook-simple. "
    ),
}

MAX_REVIEW_CORRECTIONS = {"A1-A2": 3}

REVIEW = {
    "A1-A2": (
        " NIVEAU A1-A2. corrections : les 2 ou 3 plus importantes (jamais plus de 3), "
        "celles qui gênent le plus la compréhension ou qui reviendront le plus souvent, "
        "la plus utile en premier. Chaque explication : une phrase simple, sans terme grammatical. "
        "summary : deux phrases encourageantes, avec une seule chose à travailler. "
    ),
    "B1-B2": (
        " NIVEAU B1-B2. Recense toutes les erreurs distinctes observables, la plus gênante en "
        "premier, et donne la règle en bref. "
    ),
    "C1": (
        " NIVEAU C1. Recense toutes les erreurs distinctes, même légères. Ajoute aussi "
        "upgrades:[{original,suggestion,explanation}], 5 au maximum : phrases CORRECTES de "
        "l’apprenant qu’un natif dirait autrement (collocation, registre, tournure plus "
        "idiomatique ; ex. « j’ai fait mon dossier » → « j’ai déposé mon dossier »). Relis "
        "chaque phrase correcte dans ce but : il y en a presque toujours. "
        "original est un extrait exact, jamais une phrase déjà dans corrections "
        "(une faute va dans corrections, pas dans upgrades) ; "
        "explanation précise la nuance, dans la même langue que les autres explications. "
        "upgrades=[] seulement si tout est déjà idiomatique. "
    ),
}
