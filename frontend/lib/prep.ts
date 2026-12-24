import type { Language, PracticeOptions, Topic } from "./types";
import { morePrep } from "./prep-more";
import { naturalPhrases } from "./prep-natural";
import { sceneWords } from "./scene-words";

/** [French, Chinese, English] */
export type Line = readonly [fr: string, zh: string, en: string];
/** [Chinese, English] */
export type Label = readonly [zh: string, en: string];
export type Prep = {
  /** Who the learner is talking to. */
  partner: Label;
  goals: readonly [Label, Label, Label];
  /** What the learner will need to say. */
  phrases: readonly Line[];
  /** What the other person is likely to ask. */
  questions: readonly Line[];
  bring?: readonly Label[];
  tip?: Label;
  sources?: readonly { label: string; url: string }[];
};

/**
 * Practical facts below were checked on this date through web searches that returned the
 * linked pages. The pages could not be opened directly from the development environment, so
 * a person should re-read them before relying on or changing a fact.
 */
export const CHECKED_ON = "2026-12-24";
const sp = (sheet: string) => ({
  label: `service-public.gouv.fr · ${sheet}`,
  url: `https://www.service-public.gouv.fr/particuliers/vosdroits/${sheet}`,
});

/** Useful in every situation, and always one tap away. */
export const survival: readonly Line[] = [
  [
    "Pardon, je n’ai pas compris.",
    "不好意思，我没听懂。",
    "Sorry, I didn’t understand.",
  ],
  [
    "Vous pouvez parler plus lentement, s’il vous plaît ?",
    "您可以说慢一点吗？",
    "Could you speak more slowly, please?",
  ],
  [
    "Vous pouvez répéter, s’il vous plaît ?",
    "您可以再说一遍吗？",
    "Could you repeat that, please?",
  ],
  [
    "Vous pouvez me l’écrire ?",
    "您可以帮我写下来吗？",
    "Could you write it down for me?",
  ],
  [
    "Donc, si j’ai bien compris…",
    "所以，如果我没理解错的话……",
    "So, if I’ve understood correctly…",
  ],
];

/** Expression challenges have their own setup page instead of a preparation sheet. */
export type PrepTopic = Exclude<Topic, `challenge_${string}`>;
export const hasPrep = (topic: Topic): topic is PrepTopic => topic in prep;

export const prep: Record<PrepTopic, Prep> = {
  ...morePrep,
  daily: {
    partner: ["Camille，你的法语伙伴", "Camille, your French partner"],
    goals: [
      ["说说今天发生的小事", "Talk about something from today"],
      ["说出一个喜好和原因", "Share a preference and why"],
      ["聊一个接下来的计划", "Mention an upcoming plan"],
    ],
    phrases: [
      ["Aujourd’hui, je suis allé(e) à…", "今天我去了……", "Today I went to…"],
      ["Ce qui m’a plu, c’est…", "我喜欢的是……", "What I liked was…"],
      ["Franchement, je préfère…", "说真的，我更喜欢……", "Honestly, I prefer…"],
      ["Ce week-end, je compte…", "这周末我打算……", "This weekend I plan to…"],
      ["Et toi, tu en penses quoi ?", "你呢，你怎么看？", "What do you think?"],
    ],
    questions: [
      [
        "Comment s’est passée ta journée ?",
        "你今天过得怎么样？",
        "How was your day?",
      ],
      ["Pourquoi tu aimes ça ?", "你为什么喜欢这个？", "Why do you like it?"],
      [
        "Tu fais quoi ce week-end ?",
        "你周末干什么？",
        "What are you doing this weekend?",
      ],
    ],
  },
  bank_card: {
    partner: ["银行顾问", "Bank adviser"],
    goals: [
      ["说明你想开户", "Say you want to open an account"],
      ["问清每月费用", "Ask about the monthly fees"],
      ["确认卡和 RIB 什么时候能拿到", "Confirm when you get the card and RIB"],
    ],
    phrases: [
      [
        "Bonjour, je voudrais ouvrir un compte courant.",
        "您好，我想开一个活期账户。",
        "Hello, I’d like to open a current account.",
      ],
      [
        "Je suis étudiant(e) et je viens d’arriver en France.",
        "我是学生，刚到法国。",
        "I’m a student and I’ve just arrived in France.",
      ],
      [
        "Combien coûte la carte par mois ?",
        "银行卡每个月多少钱？",
        "How much is the card per month?",
      ],
      [
        "Je recevrai ma carte dans combien de temps ?",
        "我多久能收到卡？",
        "How soon will I get my card?",
      ],
      [
        "Est-ce que je peux avoir un RIB, s’il vous plaît ?",
        "可以给我一份 RIB（银行账户信息单）吗？",
        "Could I have a RIB (bank details), please?",
      ],
    ],
    questions: [
      [
        "Vous avez une pièce d’identité et un justificatif de domicile ?",
        "您带了身份证件和住址证明吗？",
        "Do you have ID and proof of address?",
      ],
      [
        "Vous êtes hébergé(e) ou locataire ?",
        "您是借住还是租房？",
        "Are you staying with someone or renting?",
      ],
      [
        "Vous avez des revenus réguliers ?",
        "您有固定收入吗？",
        "Do you have a regular income?",
      ],
    ],
    bring: [
      ["有效护照或居留证", "Valid passport or residence permit"],
      [
        "住址证明（如房租收据；各银行要求不同）",
        "Proof of address, such as a rent receipt (varies by bank)",
      ],
      [
        "借住时：房主的住宿声明、其证件和住址证明",
        "If hosted: your host’s signed statement, ID and proof of address",
      ],
      [
        "学生证或注册证明（部分银行会要）",
        "Student card or enrolment certificate (some banks ask)",
      ],
    ],
    tip: [
      "如果银行拒绝开户，可以向法兰西银行申请“开户权”（droit au compte），这项手续免费。",
      "If a bank refuses you, you can apply to the Banque de France for the “droit au compte”. It is free.",
    ],
    sources: [sp("F2413"), sp("F2417")],
  },
  bank_transfer: {
    partner: ["银行顾问", "Bank adviser"],
    goals: [
      ["说明转账的国家和用途", "Say where and why you are transferring"],
      ["问清手续费", "Ask about the fee"],
      ["确认到账时间", "Confirm when it arrives"],
    ],
    phrases: [
      [
        "Je voudrais faire un virement, s’il vous plaît.",
        "我想转一笔账。",
        "I’d like to make a transfer, please.",
      ],
      [
        "C’est pour payer mon loyer.",
        "是用来付房租的。",
        "It’s to pay my rent.",
      ],
      ["Il y a des frais ?", "有手续费吗？", "Are there any fees?"],
      [
        "L’argent arrivera quand ?",
        "钱什么时候到账？",
        "When will the money arrive?",
      ],
      [
        "Comment j’ajoute un bénéficiaire ?",
        "我怎么添加收款人？",
        "How do I add a payee?",
      ],
    ],
    questions: [
      [
        "Vous avez l’IBAN du bénéficiaire ?",
        "您有收款人的 IBAN 吗？",
        "Do you have the payee’s IBAN?",
      ],
      [
        "C’est un virement ponctuel ou permanent ?",
        "是单次转账还是定期转账？",
        "One-off or standing order?",
      ],
      [
        "Quel est le motif du virement ?",
        "转账用途是什么？",
        "What is the transfer for?",
      ],
    ],
    tip: [
      "练习时请用虚构的账号，不要输入真实银行信息。",
      "Use made-up details here; never enter real bank information.",
    ],
  },
  doctor: {
    partner: ["诊所前台", "Medical receptionist"],
    goals: [
      ["提出预约请求", "Ask for an appointment"],
      ["问可预约的时间", "Ask what times are available"],
      ["复述并确认时间", "Repeat and confirm the time"],
    ],
    phrases: [
      [
        "Bonjour, je voudrais prendre rendez-vous.",
        "您好，我想预约。",
        "Hello, I’d like an appointment.",
      ],
      [
        "Vous avez un créneau cette semaine ?",
        "这周有空的时间吗？",
        "Do you have a slot this week?",
      ],
      [
        "C’est la première fois que je viens.",
        "我是第一次来。",
        "It’s my first visit.",
      ],
      [
        "Donc, jeudi à quinze heures, c’est bien ça ?",
        "所以是周四下午三点，对吗？",
        "So Thursday at 3 pm, is that right?",
      ],
      [
        "Je dois annuler mon rendez-vous de demain.",
        "我需要取消明天的预约。",
        "I need to cancel tomorrow’s appointment.",
      ],
    ],
    questions: [
      [
        "C’est pour quel motif ?",
        "是因为什么来看诊？",
        "What is the visit about?",
      ],
      [
        "Vous êtes déjà venu(e) au cabinet ?",
        "您以前来过我们诊所吗？",
        "Have you been here before?",
      ],
      [
        "Vous pouvez épeler votre nom ?",
        "您能拼一下您的姓吗？",
        "Could you spell your name?",
      ],
    ],
    bring: [
      [
        "Vitale 卡或社保证明（有的话）",
        "Carte Vitale or health-cover certificate, if you have one",
      ],
      [
        "补充医保（mutuelle）证明（有的话）",
        "Top-up insurance certificate, if you have one",
      ],
    ],
  },
  symptoms: {
    partner: ["全科医生", "General practitioner"],
    goals: [
      ["说清哪里不舒服", "Say what is wrong"],
      ["说出从什么时候开始", "Say since when"],
      ["问清药怎么吃", "Ask how to take the medicine"],
    ],
    phrases: [
      [
        "J’ai mal à la gorge depuis trois jours.",
        "我嗓子疼了三天了。",
        "I’ve had a sore throat for three days.",
      ],
      [
        "J’ai de la fièvre et je tousse.",
        "我发烧、咳嗽。",
        "I have a fever and a cough.",
      ],
      [
        "Ça me fait mal quand j’avale.",
        "我吞咽的时候会疼。",
        "It hurts when I swallow.",
      ],
      ["Je suis allergique à…", "我对……过敏。", "I’m allergic to…"],
      [
        "Je dois le prendre combien de fois par jour ?",
        "这个一天要吃几次？",
        "How many times a day do I take it?",
      ],
    ],
    questions: [
      ["Ça a commencé quand ?", "什么时候开始的？", "When did it start?"],
      [
        "Vous prenez des médicaments ?",
        "您在吃什么药吗？",
        "Are you taking any medication?",
      ],
      [
        "Vous avez des allergies ?",
        "您有过敏吗？",
        "Do you have any allergies?",
      ],
    ],
    tip: [
      "这里只练法语，不提供医疗建议。紧急情况请拨打 15 或 112。",
      "This is language practice, not medical advice. In an emergency call 15 or 112.",
    ],
    sources: [sp("F33954")],
  },
  caf: {
    partner: ["CAF 窗口工作人员", "CAF officer"],
    goals: [
      ["说明你的申请情况", "Explain your application"],
      ["问清还缺什么材料", "Ask which documents are missing"],
      ["确认下一步和等待时间", "Confirm next steps and timing"],
    ],
    phrases: [
      [
        "Je viens au sujet de ma demande d’aide au logement.",
        "我来问我的房补申请。",
        "I’m here about my housing benefit application.",
      ],
      [
        "J’ai fait ma demande en ligne le mois dernier.",
        "我上个月在网上申请的。",
        "I applied online last month.",
      ],
      [
        "Est-ce que mon dossier est complet ?",
        "我的材料齐了吗？",
        "Is my file complete?",
      ],
      [
        "Quel document est-ce qu’il manque ?",
        "还缺哪份文件？",
        "Which document is missing?",
      ],
      [
        "Est-ce que j’y ai droit avec ma situation ?",
        "以我的情况，我有资格申请吗？",
        "Am I eligible in my situation?",
      ],
    ],
    questions: [
      [
        "Vous avez votre numéro d’allocataire ?",
        "您有 CAF 用户编号吗？",
        "Do you have your CAF number?",
      ],
      [
        "Vous êtes boursier ou vous travaillez ?",
        "您有奖学金或者在工作吗？",
        "Do you have a grant or a job?",
      ],
      [
        "Votre bail est à votre nom ?",
        "租约上是您的名字吗？",
        "Is the lease in your name?",
      ],
    ],
    bring: [
      ["有效居留证或长期签证", "Valid residence permit or long-stay visa"],
      [
        "护照等身份证件、出生证明",
        "Passport or other ID, and birth certificate",
      ],
      ["租约和房东信息", "Lease and landlord details"],
      ["奖学金或工作证明（有的话）", "Proof of a grant or job, if any"],
    ],
    tip: [
      "2026 年 7 月 1 日起规则变了：持学生居留的非欧盟／EEE／瑞士学生，一般要有按社会标准发放的奖学金（bourse sur critères sociaux）、在工作或是学徒，才能领房补。申请前先向 CAF 确认自己的情况。",
      "Rules changed on 1 July 2026: students from outside the EU/EEA/Switzerland on a student permit generally need a means-tested grant (bourse sur critères sociaux), a job or an apprenticeship to qualify. Check your case with CAF first.",
    ],
    sources: [
      {
        label: "caf.fr · étudiants étrangers",
        url: "https://www.caf.fr/professionnels/actualites/apl-ce-qui-change-pour-certains-etudiants-etrangers",
      },
      sp("F1563"),
    ],
  },
  residence: {
    partner: ["省府窗口工作人员", "Prefecture officer"],
    goals: [
      ["说明你要续学生居留", "Say you are renewing a student permit"],
      ["问清材料是否齐全", "Check whether your file is complete"],
      ["问居留到期前拿不到怎么办", "Ask what happens if it expires first"],
    ],
    phrases: [
      [
        "Je viens pour le renouvellement de mon titre de séjour étudiant.",
        "我来办学生居留续签。",
        "I’m here to renew my student residence permit.",
      ],
      [
        "J’ai déposé ma demande en ligne sur le site de l’ANEF.",
        "我在 ANEF 网站上提交了申请。",
        "I applied online on the ANEF website.",
      ],
      [
        "Mon titre expire le mois prochain.",
        "我的居留下个月到期。",
        "My permit expires next month.",
      ],
      [
        "Est-ce que je peux avoir une attestation de prolongation ?",
        "可以给我一份延期证明吗？",
        "Can I get an extension certificate?",
      ],
      [
        "Où est-ce que je peux suivre mon dossier ?",
        "我在哪里可以查进度？",
        "Where can I follow my application?",
      ],
    ],
    questions: [
      [
        "Vous avez votre convocation ?",
        "您带了约见通知吗？",
        "Do you have your appointment letter?",
      ],
      [
        "Vous êtes inscrit(e) dans quel établissement ?",
        "您在哪所学校注册？",
        "Where are you enrolled?",
      ],
      [
        "Vous pouvez justifier de vos ressources ?",
        "您能证明经济来源吗？",
        "Can you show proof of funds?",
      ],
    ],
    bring: [
      [
        "当前居留证（或已验证的 VLS-TS）和护照",
        "Current permit (or validated VLS-TS) and passport",
      ],
      [
        "学校注册证明、成绩和出勤证明",
        "Enrolment certificate, transcripts and attendance record",
      ],
      ["经济来源证明", "Proof of funds"],
      ["住址证明", "Proof of address"],
    ],
    tip: [
      "学生居留续签在网上提交，一般是到期前 4 到 2 个月，有的地方要求更早（4 到 3 个月）。建议满 4 个月就交，并以本省的说明为准。",
      "Student renewals are filed online, usually 4 to 2 months before expiry; some places ask for 4 to 3. Apply as soon as the 4-month window opens and follow your prefecture’s instructions.",
    ],
    sources: [
      {
        label: "nord.gouv.fr · titre de séjour étudiant",
        url: "https://nord.gouv.fr/contenu/telechargement/95873/683407/file/FLYER%20TDS-2.pdf",
      },
      {
        label: "ANEF",
        url: "https://administration-etrangers-en-france.interieur.gouv.fr",
      },
    ],
  },
  ameli: {
    partner: ["社保客服", "Health insurance adviser"],
    goals: [
      ["说明你的注册进度", "Explain where your registration stands"],
      ["问清缺什么材料", "Ask what is missing"],
      ["问什么时候有正式号码", "Ask when you get your final number"],
    ],
    phrases: [
      [
        "Je suis étudiant(e) étranger(ère) et je me suis inscrit(e) en ligne.",
        "我是外国学生，已经在网上注册了。",
        "I’m an international student and I registered online.",
      ],
      [
        "J’ai seulement un numéro provisoire.",
        "我只有临时号码。",
        "I only have a temporary number.",
      ],
      [
        "Mon acte de naissance a été refusé. Pourquoi ?",
        "我的出生证明被拒了，为什么？",
        "My birth certificate was rejected. Why?",
      ],
      [
        "Quand est-ce que je pourrai avoir ma carte Vitale ?",
        "我什么时候能拿到 Vitale 卡？",
        "When can I get my carte Vitale?",
      ],
      [
        "Comment je me fais rembourser en attendant ?",
        "这段时间我怎么报销？",
        "How do I get reimbursed in the meantime?",
      ],
    ],
    questions: [
      [
        "Quel est votre numéro de sécurité sociale ?",
        "您的社保号码是多少？",
        "What is your social security number?",
      ],
      [
        "Vous êtes arrivé(e) en France à quelle date ?",
        "您是哪天到法国的？",
        "When did you arrive in France?",
      ],
      [
        "Vous avez envoyé quels documents ?",
        "您寄了哪些材料？",
        "Which documents did you send?",
      ],
    ],
    bring: [
      ["护照和居留证", "Passport and residence permit"],
      [
        "带父母信息的出生证明（可能需要翻译）",
        "Birth certificate showing parents (may need translating)",
      ],
      ["学校注册证明", "Enrolment certificate"],
      ["用于报销的 RIB", "RIB for reimbursements"],
    ],
    tip: [
      "外国学生注册用专门网站 etudiant-etranger.ameli.fr，注册免费。",
      "International students register on etudiant-etranger.ameli.fr. It is free.",
    ],
    sources: [
      {
        label: "etudiant-etranger.ameli.fr",
        url: "https://etudiant-etranger.ameli.fr",
      },
      {
        label: "etudiant.gouv.fr",
        url: "https://www.etudiant.gouv.fr/fr/la-couverture-sante-pour-les-etudiants-internationaux-217",
      },
    ],
  },
  renting: {
    partner: ["房产中介", "Letting agent"],
    goals: [
      ["介绍自己和入住时间", "Introduce yourself and your move-in date"],
      ["问清房租包含什么", "Ask what the rent includes"],
      ["问担保人和材料", "Ask about guarantor and documents"],
    ],
    phrases: [
      [
        "Bonjour, je viens pour la visite.",
        "您好，我来看房。",
        "Hello, I’m here for the viewing.",
      ],
      [
        "Les charges sont comprises dans le loyer ?",
        "房租包含杂费吗？",
        "Are charges included in the rent?",
      ],
      [
        "Le dépôt de garantie est de combien ?",
        "押金是多少？",
        "How much is the deposit?",
      ],
      [
        "J’ai la garantie Visale. Vous l’acceptez ?",
        "我有 Visale 担保，您接受吗？",
        "I have a Visale guarantee. Do you accept it?",
      ],
      [
        "Qu’est-ce que je dois mettre dans le dossier ?",
        "申请材料里要放什么？",
        "What should my application include?",
      ],
    ],
    questions: [
      ["Vous avez un garant ?", "您有担保人吗？", "Do you have a guarantor?"],
      [
        "Vous cherchez pour quelle date ?",
        "您想什么时候入住？",
        "When would you like to move in?",
      ],
      [
        "C’est pour combien de temps ?",
        "打算住多久？",
        "How long would you stay?",
      ],
    ],
    bring: [
      ["身份证件", "ID"],
      ["学生证或注册证明", "Student card or enrolment certificate"],
      [
        "担保人材料，或 Visale 的 visa 文件",
        "Guarantor’s documents, or your Visale “visa”",
      ],
    ],
    tip: [
      "房东能要求的材料有法定清单，超出清单的可以拒绝。没看房、没签约之前不要转账。",
      "Landlords may only ask for documents on a legal list. Never send money before viewing and signing.",
    ],
    sources: [sp("F1169")],
  },
  edl: {
    partner: ["房产中介", "Letting agent"],
    goals: [
      ["指出至少一处损坏", "Point out at least one defect"],
      ["要求写进验房单", "Ask for it to be written down"],
      ["确认能拿到一份副本", "Make sure you get a copy"],
    ],
    phrases: [
      [
        "Il y a une rayure ici, vous pouvez le noter ?",
        "这里有一道划痕，您可以记下来吗？",
        "There’s a scratch here, could you note it?",
      ],
      [
        "Le robinet fuit un peu.",
        "水龙头有点漏水。",
        "The tap leaks a little.",
      ],
      [
        "Est-ce qu’on peut tester le chauffage ?",
        "我们可以试一下暖气吗？",
        "Can we test the heating?",
      ],
      [
        "Je préfère prendre des photos.",
        "我想拍几张照片。",
        "I’d rather take some photos.",
      ],
      [
        "Je peux avoir une copie signée ?",
        "可以给我一份签好字的副本吗？",
        "Can I have a signed copy?",
      ],
    ],
    questions: [
      [
        "Tout vous semble en bon état ?",
        "您觉得都完好吗？",
        "Does everything look in good condition?",
      ],
      [
        "Vous avez vu quelque chose dans la cuisine ?",
        "厨房您发现什么问题吗？",
        "Did you notice anything in the kitchen?",
      ],
      [
        "Vous pouvez signer ici ?",
        "您可以在这里签字吗？",
        "Could you sign here?",
      ],
    ],
    tip: [
      "签字前逐间检查并拍照。入住后发现漏记的问题，可在验房后 10 天内要求补充；暖气问题可在供暖季第一个月内提出。",
      "Check every room and take photos before signing. You can ask to add missed defects within 10 days, and heating problems during the first month of the heating season.",
    ],
    sources: [
      sp("F31270"),
      {
        label: "anil.org · état des lieux",
        url: "https://www.anil.org/votre-besoin/louer/type-de-location/location-vide/etat-des-lieux/",
      },
    ],
  },
  repair: {
    partner: ["房东或物业", "Landlord or manager"],
    goals: [
      ["说清什么坏了", "Say what is broken"],
      ["说明有多着急", "Explain how urgent it is"],
      ["约定上门时间", "Agree on a visit time"],
    ],
    phrases: [
      [
        "Bonjour, je vous appelle parce que le chauffage ne marche plus.",
        "您好，我打电话是因为暖气坏了。",
        "Hello, I’m calling because the heating has stopped working.",
      ],
      [
        "Il y a une fuite d’eau sous l’évier.",
        "水槽下面漏水。",
        "There’s a leak under the sink.",
      ],
      [
        "C’est assez urgent, je n’ai plus d’eau chaude.",
        "比较急，我没有热水了。",
        "It’s quite urgent, I have no hot water.",
      ],
      [
        "Quelqu’un peut passer quand ?",
        "什么时候能有人来？",
        "When could someone come?",
      ],
      [
        "Je vous envoie des photos par message.",
        "我发照片给您。",
        "I’ll send you photos.",
      ],
    ],
    questions: [
      ["Depuis quand ça ne marche plus ?", "什么时候开始坏的？", "Since when?"],
      [
        "Vous avez coupé l’eau ?",
        "您关水阀了吗？",
        "Have you turned the water off?",
      ],
      [
        "Vous êtes chez vous demain matin ?",
        "您明天上午在家吗？",
        "Are you home tomorrow morning?",
      ],
    ],
    tip: [
      "电话之后再发一条书面消息，写明日期和问题，留下记录。",
      "After the call, send a written message with the date and problem so there is a record.",
    ],
  },
  deposit: {
    partner: ["房东", "Landlord"],
    goals: [
      ["说明退房日期", "Give the date you moved out"],
      ["要求退还押金", "Ask for your deposit back"],
      ["对扣款要求凭证", "Ask for proof of any deduction"],
    ],
    phrases: [
      [
        "Je vous appelle au sujet de mon dépôt de garantie.",
        "我打电话是关于我的押金。",
        "I’m calling about my deposit.",
      ],
      [
        "J’ai rendu les clés il y a plus d’un mois.",
        "我一个多月前就还了钥匙。",
        "I returned the keys over a month ago.",
      ],
      [
        "L’état des lieux de sortie était conforme.",
        "退房验房没有问题。",
        "The move-out inspection matched.",
      ],
      [
        "Vous pouvez m’envoyer les justificatifs ?",
        "您能把凭证发给我吗？",
        "Could you send me the supporting documents?",
      ],
      [
        "Quand est-ce que vous ferez le virement ?",
        "您什么时候转账？",
        "When will you make the transfer?",
      ],
    ],
    questions: [
      [
        "Vous êtes parti(e) à quelle date ?",
        "您是哪天搬走的？",
        "When did you leave?",
      ],
      [
        "Vous m’avez donné votre RIB ?",
        "您给我 RIB 了吗？",
        "Did you give me your RIB?",
      ],
      [
        "Et le ménage, vous l’avez fait ?",
        "那卫生您打扫了吗？",
        "Did you clean the place?",
      ],
    ],
    bring: [
      ["入住和退房两份验房单", "Move-in and move-out inspection reports"],
      ["归还钥匙的日期证明", "Proof of the date you returned the keys"],
      ["RIB", "RIB"],
    ],
    tip: [
      "从还钥匙算起：验房一致时最长 1 个月退还，有差异时最长 2 个月，扣款必须有凭证，正常老化不能扣钱。",
      "Counting from the day you return the keys: 1 month at most if the inspections match, 2 months otherwise. Deductions need proof; normal wear cannot be charged.",
    ],
    sources: [sp("F31269")],
  },
  post: {
    partner: ["邮局柜员", "Post office clerk"],
    goals: [
      ["说明寄什么、寄到哪", "Say what you are sending and where"],
      ["比较价格和时效", "Compare price and speed"],
      ["问追踪号码", "Ask for a tracking number"],
    ],
    phrases: [
      [
        "Je voudrais envoyer ce colis en Chine.",
        "我想把这个包裹寄到中国。",
        "I’d like to send this parcel to China.",
      ],
      [
        "Quelle est la solution la moins chère ?",
        "最便宜的方式是哪种？",
        "What’s the cheapest option?",
      ],
      ["Ça met combien de temps ?", "要多长时间？", "How long does it take?"],
      [
        "Il y a un numéro de suivi ?",
        "有追踪号码吗？",
        "Is there a tracking number?",
      ],
      [
        "Je voudrais l’envoyer en recommandé.",
        "我想寄挂号。",
        "I’d like to send it registered.",
      ],
    ],
    questions: [
      ["Qu’est-ce qu’il y a dedans ?", "里面是什么？", "What’s inside?"],
      [
        "Vous voulez une assurance ?",
        "您要买保险吗？",
        "Would you like insurance?",
      ],
      [
        "Vous avez rempli la déclaration de douane ?",
        "您填海关申报单了吗？",
        "Have you filled in the customs form?",
      ],
    ],
  },
  parcel: {
    partner: ["邮局柜员", "Post office clerk"],
    goals: [
      ["说明来取包裹", "Say you are collecting a parcel"],
      ["清楚地拼出名字", "Spell your name clearly"],
      ["找不到时问怎么办", "Ask what to do if it can’t be found"],
    ],
    phrases: [
      [
        "Bonjour, je viens chercher un colis.",
        "您好，我来取包裹。",
        "Hello, I’m here to collect a parcel.",
      ],
      [
        "Voici l’avis de passage et mon passeport.",
        "这是取件通知和我的护照。",
        "Here’s the delivery slip and my passport.",
      ],
      [
        "Je n’ai pas reçu d’avis, mais j’ai le numéro de suivi.",
        "我没收到通知单，但有追踪号。",
        "I didn’t get a slip, but I have the tracking number.",
      ],
      [
        "Le suivi dit qu’il est arrivé ici.",
        "追踪显示已经到这里了。",
        "Tracking says it arrived here.",
      ],
      [
        "Vous le gardez jusqu’à quand ?",
        "你们会保留到什么时候？",
        "Until when will you keep it?",
      ],
    ],
    questions: [
      ["Vous avez une pièce d’identité ?", "您有证件吗？", "Do you have ID?"],
      ["C’est à quel nom ?", "是什么名字？", "What name is it under?"],
      ["Vous pouvez signer ici ?", "请在这里签名。", "Could you sign here?"],
    ],
    bring: [
      [
        "有效证件原件（复印件和手机照片不行）",
        "Original valid ID (no photocopies or phone photos)",
      ],
      ["取件通知单或追踪号码", "Delivery slip or tracking number"],
      [
        "代取：书面委托书，以及双方证件原件",
        "Collecting for someone: signed authorisation and both original IDs",
      ],
    ],
    tip: [
      "保留时间通常约两周，以通知单上的日期为准。",
      "Parcels are usually kept for about two weeks; check the date on your slip.",
    ],
    sources: [
      {
        label: "aide.laposte.fr",
        url: "https://aide.laposte.fr/professionnel/contenu/quelles-pieces-dois-je-presenter-pour-retirer-un-colis-ou-une-lettre-recommandee-au-bureau-de-poste",
      },
    ],
  },
  customer_service: {
    partner: ["电话客服", "Phone adviser"],
    goals: [
      ["一句话说清问题", "State the problem in one sentence"],
      ["报出参考号码", "Give your reference number"],
      ["确认解决办法和时间", "Confirm the solution and timing"],
    ],
    phrases: [
      [
        "Bonjour, je vous appelle pour un problème de facture.",
        "您好，我打电话是因为账单有问题。",
        "Hello, I’m calling about a billing problem.",
      ],
      [
        "Ma référence client, c’est le…",
        "我的客户编号是……",
        "My customer reference is…",
      ],
      [
        "J’ai été prélevé(e) deux fois.",
        "我被扣了两次款。",
        "I was charged twice.",
      ],
      [
        "Vous pouvez m’envoyer une confirmation par mail ?",
        "您能给我发邮件确认吗？",
        "Could you confirm by email?",
      ],
      [
        "La ligne est mauvaise, vous pouvez répéter ?",
        "线路不好，您能再说一遍吗？",
        "The line is bad, could you repeat?",
      ],
    ],
    questions: [
      [
        "Vous pouvez me donner votre numéro de client ?",
        "请告诉我您的客户编号。",
        "Could I have your customer number?",
      ],
      [
        "Votre date de naissance, s’il vous plaît ?",
        "您的出生日期是？",
        "Your date of birth, please?",
      ],
      [
        "Vous pouvez patienter un instant ?",
        "您可以稍等一下吗？",
        "Could you hold for a moment?",
      ],
    ],
    tip: [
      "打电话前把编号、日期和金额写在纸上。练习时请用虚构信息。",
      "Write down references, dates and amounts before calling. Use made-up details here.",
    ],
  },
  restaurant: {
    partner: ["服务员", "Waiter"],
    goals: [
      ["说明用餐人数", "Say how many you are"],
      ["问推荐并点菜", "Ask for a recommendation and order"],
      ["礼貌地结账", "Ask politely for the bill"],
    ],
    phrases: [
      [
        "Bonsoir, une table pour deux, s’il vous plaît.",
        "晚上好，两位。",
        "Good evening, a table for two, please.",
      ],
      [
        "Qu’est-ce que vous nous conseillez ?",
        "您有什么推荐？",
        "What do you recommend?",
      ],
      [
        "Il y a des cacahuètes dedans ? Je suis allergique.",
        "里面有花生吗？我过敏。",
        "Does it contain peanuts? I’m allergic.",
      ],
      [
        "Une carafe d’eau, s’il vous plaît.",
        "请来一壶自来水（免费）。",
        "A jug of tap water, please (free).",
      ],
      [
        "L’addition, s’il vous plaît. On peut payer séparément ?",
        "请结账，可以分开付吗？",
        "The bill, please. Can we pay separately?",
      ],
    ],
    questions: [
      ["Vous avez réservé ?", "您订位了吗？", "Do you have a reservation?"],
      ["Vous avez choisi ?", "您选好了吗？", "Are you ready to order?"],
      [
        "Quelle cuisson pour la viande ?",
        "肉要几分熟？",
        "How would you like the meat cooked?",
      ],
    ],
  },
  cafe: {
    partner: ["咖啡馆服务员", "Café waiter"],
    goals: [
      ["打招呼并点一杯饮品", "Say hello and order a drink"],
      ["问有什么甜点", "Ask about desserts"],
      ["说清堂食还是外带", "Say for here or to go"],
    ],
    phrases: [
      [
        "Bonjour, je voudrais un café allongé, s’il vous plaît.",
        "您好，我要一杯淡一点的咖啡。",
        "Hello, a long black coffee, please.",
      ],
      [
        "Est-ce que vous avez du lait d’avoine ?",
        "有燕麦奶吗？",
        "Do you have oat milk?",
      ],
      ["C’est pour emporter.", "带走。", "It’s to take away."],
      [
        "Qu’est-ce que vous avez comme gâteaux ?",
        "有什么蛋糕？",
        "What cakes do you have?",
      ],
      ["Je peux payer par carte ?", "可以刷卡吗？", "Can I pay by card?"],
    ],
    questions: [
      ["Sur place ou à emporter ?", "堂食还是外带？", "For here or to go?"],
      ["Et avec ceci ?", "还要别的吗？", "Anything else?"],
      [
        "Je vous encaisse tout de suite ?",
        "现在就结账可以吗？",
        "Shall I take payment now?",
      ],
    ],
    tip: [
      "进门先说 Bonjour，离开说 Bonne journée，会顺利很多。",
      "Say Bonjour when you arrive and Bonne journée when you leave. It really helps.",
    ],
  },
  bakery: {
    partner: ["面包店店员", "Baker’s assistant"],
    goals: [
      ["快速说出要什么", "Order quickly"],
      ["说明口感或切片要求", "Say how you like it or ask for it sliced"],
      ["听懂价格并付钱", "Understand the price and pay"],
    ],
    phrases: [
      [
        "Bonjour, une baguette tradition, s’il vous plaît.",
        "您好，一根传统法棍。",
        "Hello, one baguette tradition, please.",
      ],
      [
        "Pas trop cuite, s’il vous plaît.",
        "不要烤太焦的。",
        "Not too well done, please.",
      ],
      [
        "Vous pouvez me la couper en deux ?",
        "可以帮我切成两段吗？",
        "Could you cut it in half?",
      ],
      [
        "Deux croissants et un pain au chocolat.",
        "两个可颂和一个巧克力面包。",
        "Two croissants and a pain au chocolat.",
      ],
      ["Ce sera tout, merci.", "就这些，谢谢。", "That’s all, thanks."],
    ],
    questions: [
      ["Et avec ceci ?", "还要别的吗？", "Anything else?"],
      ["Tranché ou entier ?", "切片还是整个？", "Sliced or whole?"],
      [
        "Vous avez l’appoint ?",
        "您有正好的零钱吗？",
        "Do you have the exact change?",
      ],
    ],
    tip: [
      "排队时先想好要什么，前面的人很多时店员会很快。",
      "Decide while you queue; it goes fast at busy times.",
    ],
  },
  pharmacy: {
    partner: ["药剂师", "Pharmacist"],
    goals: [
      [
        "说明症状或递上处方",
        "Describe the problem or hand over a prescription",
      ],
      ["问清用法用量", "Ask how to use it"],
      ["问能不能报销", "Ask about reimbursement"],
    ],
    phrases: [
      [
        "Bonjour, j’ai une ordonnance.",
        "您好，我有处方。",
        "Hello, I have a prescription.",
      ],
      [
        "Vous avez quelque chose pour le mal de gorge ?",
        "有治嗓子疼的药吗？",
        "Do you have anything for a sore throat?",
      ],
      [
        "Je le prends avant ou après le repas ?",
        "饭前吃还是饭后吃？",
        "Before or after meals?",
      ],
      [
        "Je n’ai pas encore ma carte Vitale.",
        "我还没有 Vitale 卡。",
        "I don’t have my carte Vitale yet.",
      ],
      [
        "Je peux avoir une feuille de soins ?",
        "可以给我一张报销单吗？",
        "Can I have a reimbursement form?",
      ],
    ],
    questions: [
      ["C’est pour vous ?", "是您自己用吗？", "Is it for you?"],
      [
        "Vous avez des allergies ou un traitement ?",
        "您有过敏或正在用药吗？",
        "Any allergies or current treatment?",
      ],
      [
        "Vous avez votre carte Vitale ?",
        "您带 Vitale 卡了吗？",
        "Do you have your carte Vitale?",
      ],
    ],
    bring: [
      ["处方（ordonnance）", "Prescription"],
      [
        "Vitale 卡或社保证明、mutuelle 证明",
        "Carte Vitale or certificate, and top-up insurance",
      ],
    ],
    tip: [
      "没有 Vitale 卡也能买药：先付钱，拿 feuille de soins 再申请报销。夜间和节假日可在 3237.fr 免费查值班药房（打 3237 收费）。",
      "Without a carte Vitale you pay first and claim back with a feuille de soins. Find on-duty pharmacies free at 3237.fr (calling 3237 is charged).",
    ],
    sources: [
      {
        label: "ARS · pharmacies de garde",
        url: "https://www.nouvelle-aquitaine.ars.sante.fr/pharmacies-de-garde-de-nuits-dimanches-et-jours-feries",
      },
    ],
  },
  shopping: {
    partner: ["服装店店员", "Shop assistant"],
    goals: [
      ["说出想买什么", "Say what you want"],
      ["问尺码", "Ask about sizes"],
      ["要求试穿", "Ask to try it on"],
    ],
    phrases: [
      [
        "Je cherche une veste pour l’hiver.",
        "我想找一件冬天穿的外套。",
        "I’m looking for a winter jacket.",
      ],
      [
        "Vous l’avez en taille M ?",
        "这个有 M 码吗？",
        "Do you have it in medium?",
      ],
      ["Je peux l’essayer ?", "我可以试一下吗？", "Can I try it on?"],
      [
        "C’est un peu grand pour moi.",
        "对我来说有点大。",
        "It’s a bit big for me.",
      ],
      [
        "Je vais réfléchir, merci.",
        "我再想想，谢谢。",
        "I’ll think about it, thanks.",
      ],
    ],
    questions: [
      ["Je peux vous aider ?", "需要帮忙吗？", "Can I help you?"],
      ["Vous faites quelle taille ?", "您穿什么尺码？", "What size are you?"],
      [
        "Vous avez la carte de fidélité ?",
        "您有会员卡吗？",
        "Do you have a loyalty card?",
      ],
    ],
  },
  return_item: {
    partner: ["服装店店员", "Shop assistant"],
    goals: [
      ["说明商品的问题", "Explain the problem"],
      ["提出退款或换货", "Ask for a refund or exchange"],
      ["问清条件", "Ask about the conditions"],
    ],
    phrases: [
      [
        "Je voudrais échanger ce pull, s’il vous plaît.",
        "我想换这件毛衣。",
        "I’d like to exchange this jumper, please.",
      ],
      ["Il y a un défaut ici.", "这里有个瑕疵。", "There’s a defect here."],
      [
        "Je l’ai acheté hier, voici le ticket.",
        "我昨天买的，这是小票。",
        "I bought it yesterday, here’s the receipt.",
      ],
      [
        "Est-ce que je peux être remboursé(e) ?",
        "可以退款吗？",
        "Can I get a refund?",
      ],
      [
        "J’ai le paiement sur mon relevé de banque.",
        "我银行账单上有付款记录。",
        "The payment shows on my bank statement.",
      ],
    ],
    questions: [
      [
        "Vous avez le ticket de caisse ?",
        "您有购物小票吗？",
        "Do you have the receipt?",
      ],
      ["Vous l’avez porté ?", "您穿过了吗？", "Have you worn it?"],
      [
        "Un avoir, ça vous va ?",
        "给您购物抵用券可以吗？",
        "Would store credit be all right?",
      ],
    ],
    tip: [
      "在实体店买的东西，如果只是不喜欢，商家没有义务退换，以小票或店内政策为准。商品本身有缺陷时，有两年法定保障（garantie légale de conformité）。",
      "Shops need not take back an in-store purchase you simply changed your mind about; check the receipt or store policy. Faulty goods have a two-year legal guarantee (garantie légale de conformité).",
    ],
    sources: [
      {
        label: "inc-conso.fr",
        url: "https://www.inc-conso.fr/content/puis-je-exiger-le-remboursement-dun-produit-achete-dans-un-magasin",
      },
    ],
  },
  phone_plan: {
    partner: ["手机店店员", "Phone shop assistant"],
    goals: [
      ["说明流量和预算", "State your data needs and budget"],
      ["问有没有合约期", "Ask about commitment"],
      ["拒绝不需要的选项", "Refuse unwanted extras"],
    ],
    phrases: [
      [
        "Je cherche un forfait sans engagement.",
        "我想要没有合约期的套餐。",
        "I’d like a plan with no commitment.",
      ],
      [
        "J’ai besoin de beaucoup d’internet.",
        "我需要很多流量。",
        "I need plenty of data.",
      ],
      [
        "Le prix augmente après un an ?",
        "一年后会涨价吗？",
        "Does the price go up after a year?",
      ],
      [
        "Les appels vers la Chine sont inclus ?",
        "包含打到中国的电话吗？",
        "Are calls to China included?",
      ],
      [
        "Non merci, je n’ai pas besoin de cette option.",
        "不用了，我不需要这个选项。",
        "No thanks, I don’t need that option.",
      ],
    ],
    questions: [
      [
        "Vous voulez garder votre numéro ?",
        "您要保留原来的号码吗？",
        "Do you want to keep your number?",
      ],
      [
        "Vous avez un RIB et une pièce d’identité ?",
        "您有 RIB 和证件吗？",
        "Do you have a RIB and ID?",
      ],
      [
        "Vous consommez combien de gigas ?",
        "您用多少 G 流量？",
        "How much data do you use?",
      ],
    ],
    bring: [
      ["证件", "ID"],
      ["RIB（多数套餐要自动扣款）", "RIB (most plans use direct debit)"],
    ],
    tip: [
      "保留原号码需要 RIO 码：用原来的号码拨 3179 免费获取。",
      "To keep your number you need its RIO code: call 3179 free from that line.",
    ],
    sources: [
      {
        label: "arcep.fr",
        url: "https://www.arcep.fr/mes-demarches-et-services/consommateurs/fiches-pratiques/quelles-sont-les-conditions-et-consequences-de-la-resiliation-du-contrat-par-le-consommateur.html",
      },
    ],
  },
  phone_cancel: {
    partner: ["退订部门客服", "Cancellations adviser"],
    goals: [
      ["明确说要退订", "Clearly say you are cancelling"],
      ["拒绝挽留优惠", "Turn down the retention offer"],
      ["确认生效日期和费用", "Confirm the end date and any fee"],
    ],
    phrases: [
      [
        "Je voudrais résilier mon abonnement.",
        "我想退订我的套餐。",
        "I’d like to cancel my contract.",
      ],
      [
        "Je quitte la France à la fin du mois.",
        "我月底离开法国。",
        "I’m leaving France at the end of the month.",
      ],
      [
        "Merci, mais ma décision est prise.",
        "谢谢，但我已经决定了。",
        "Thanks, but I’ve decided.",
      ],
      [
        "Il y a des frais de résiliation ?",
        "有退订费用吗？",
        "Is there a cancellation fee?",
      ],
      [
        "Vous pouvez me le confirmer par écrit ?",
        "您能书面确认吗？",
        "Could you confirm it in writing?",
      ],
    ],
    questions: [
      [
        "Pour quelle raison souhaitez-vous partir ?",
        "您为什么想退订？",
        "Why do you want to leave?",
      ],
      [
        "Et si je vous propose une réduction ?",
        "如果我给您优惠呢？",
        "What if I offer a discount?",
      ],
      [
        "Vous êtes toujours sous engagement ?",
        "您还在合约期内吗？",
        "Are you still under commitment?",
      ],
    ],
    tip: [
      "运营商收到申请后，通知期最长 10 天。还在合约期内可能要付费，拨 3179 可查合约到期日。",
      "Notice is at most 10 days from when the operator receives your request. Fees may apply if you are still committed; 3179 tells you the end date.",
    ],
    sources: [
      {
        label: "arcep.fr",
        url: "https://www.arcep.fr/mes-demarches-et-services/consommateurs/fiches-pratiques/quelles-sont-les-conditions-et-consequences-de-la-resiliation-du-contrat-par-le-consommateur.html",
      },
    ],
  },
  transport: {
    partner: ["售票员", "Ticket clerk"],
    goals: [
      ["说明目的地和时间", "Give destination and time"],
      ["问票价和优惠", "Ask about price and discounts"],
      ["确认站台或换乘", "Confirm the platform or change"],
    ],
    phrases: [
      [
        "Un aller-retour pour Lyon, s’il vous plaît.",
        "一张去里昂的往返票。",
        "A return ticket to Lyon, please.",
      ],
      [
        "Je voudrais partir demain matin.",
        "我想明天早上走。",
        "I’d like to leave tomorrow morning.",
      ],
      [
        "Il y a une réduction pour les jeunes ?",
        "年轻人有优惠吗？",
        "Is there a youth discount?",
      ],
      [
        "C’est direct ou il y a un changement ?",
        "是直达还是要换乘？",
        "Is it direct or is there a change?",
      ],
      [
        "Il part de quel quai ?",
        "从哪个站台出发？",
        "Which platform does it leave from?",
      ],
    ],
    questions: [
      [
        "Aller simple ou aller-retour ?",
        "单程还是往返？",
        "One way or return?",
      ],
      [
        "Vous avez une carte de réduction ?",
        "您有优惠卡吗？",
        "Do you have a discount card?",
      ],
      [
        "Vous voulez partir à quelle heure ?",
        "您想几点出发？",
        "What time do you want to leave?",
      ],
    ],
  },
  train_refund: {
    partner: ["车站工作人员", "Station agent"],
    goals: [
      ["说明哪趟车出了什么问题", "Say which train and what happened"],
      ["问能不能改乘", "Ask to take another train"],
      ["问怎么申请赔偿", "Ask how to claim"],
    ],
    phrases: [
      [
        "Mon train a été supprimé. Qu’est-ce que je peux faire ?",
        "我的火车取消了，我该怎么办？",
        "My train was cancelled. What can I do?",
      ],
      [
        "Je peux prendre le train suivant avec ce billet ?",
        "我可以用这张票坐下一班吗？",
        "Can I take the next train with this ticket?",
      ],
      [
        "Je suis arrivé(e) avec une heure de retard.",
        "我晚到了一个小时。",
        "I arrived an hour late.",
      ],
      [
        "Comment est-ce que je demande une compensation ?",
        "我怎么申请赔偿？",
        "How do I claim compensation?",
      ],
      [
        "Vous pouvez me donner un justificatif de retard ?",
        "可以给我一份晚点证明吗？",
        "Could you give me a proof of delay?",
      ],
    ],
    questions: [
      ["Vous avez votre billet ?", "您有车票吗？", "Do you have your ticket?"],
      [
        "Quel était le numéro du train ?",
        "车次是多少？",
        "What was the train number?",
      ],
      [
        "Vous avez une correspondance ?",
        "您还要转车吗？",
        "Do you have a connection?",
      ],
    ],
    tip: [
      "TGV INOUI 和 Intercités 到站晚 30 分钟以上可在 g30.sncf.com 申请补偿，尽早申请；Ouigo 规则不同。火车取消时，全额退款通常要自己在出发前取消车票。",
      "TGV INOUI and Intercités arrivals over 30 minutes late qualify for compensation at g30.sncf.com; claim early. Ouigo has different rules. If a train is cancelled, you usually need to cancel your ticket yourself before departure for a full refund.",
    ],
    sources: [
      {
        label: "sncf-voyageurs.com",
        url: "https://www.sncf-voyageurs.com/fr/contactez-nous/en-cas-de-retard/tgv-inoui-intercites/",
      },
      {
        label: "sncf-connect.com",
        url: "https://www.sncf-connect.com/aide/retard-de-votre-train-et-remboursement",
      },
    ],
  },
  travel: {
    partner: ["热心路人", "Helpful passer-by"],
    goals: [
      ["礼貌地叫住对方", "Stop someone politely"],
      ["问怎么走", "Ask for directions"],
      ["复述路线", "Repeat the route"],
    ],
    phrases: [
      [
        "Excusez-moi, je cherche la gare.",
        "打扰一下，我在找火车站。",
        "Excuse me, I’m looking for the station.",
      ],
      ["C’est loin à pied ?", "走路远吗？", "Is it far on foot?"],
      [
        "Donc je tourne à gauche, puis tout droit ?",
        "所以我左转，然后直走？",
        "So I turn left, then straight on?",
      ],
      [
        "Vous pouvez me montrer sur le plan ?",
        "您可以在地图上指给我看吗？",
        "Could you show me on the map?",
      ],
      [
        "Merci beaucoup, bonne journée !",
        "非常感谢，祝您愉快！",
        "Thank you very much, have a nice day!",
      ],
    ],
    questions: [
      [
        "Vous êtes à pied ou en métro ?",
        "您走路还是坐地铁？",
        "On foot or by metro?",
      ],
      [
        "Vous connaissez le quartier ?",
        "您熟悉这一带吗？",
        "Do you know the area?",
      ],
      [
        "Vous voyez l’église là-bas ?",
        "您看到那边的教堂了吗？",
        "Do you see the church over there?",
      ],
    ],
  },
  hotel: {
    partner: ["酒店前台", "Hotel receptionist"],
    goals: [
      ["报出预订信息", "Give your booking details"],
      ["问早餐时间", "Ask about breakfast"],
      ["提出一个房间需求", "Make one request about the room"],
    ],
    phrases: [
      [
        "Bonsoir, j’ai une réservation au nom de…",
        "晚上好，我有预订，名字是……",
        "Good evening, I have a booking under…",
      ],
      [
        "Le petit-déjeuner est à quelle heure ?",
        "早餐几点？",
        "What time is breakfast?",
      ],
      [
        "Est-ce que je peux laisser ma valise ?",
        "我可以寄存行李吗？",
        "Can I leave my suitcase?",
      ],
      [
        "Le chauffage de la chambre ne marche pas.",
        "房间的暖气坏了。",
        "The heating in the room doesn’t work.",
      ],
      [
        "Il faut libérer la chambre à quelle heure ?",
        "几点之前要退房？",
        "What time is check-out?",
      ],
    ],
    questions: [
      ["C’est à quel nom ?", "用什么名字订的？", "What name is it under?"],
      [
        "Vous restez combien de nuits ?",
        "您住几晚？",
        "How many nights are you staying?",
      ],
      [
        "Vous prenez le petit-déjeuner ?",
        "您要早餐吗？",
        "Would you like breakfast?",
      ],
    ],
  },
  self_intro: {
    partner: ["刚认识的朋友", "Someone you just met"],
    goals: [
      ["介绍名字和来处", "Give your name and where you’re from"],
      ["说说学什么、为什么来法国", "Say what you study and why France"],
      ["反问对方一个问题", "Ask a question back"],
    ],
    phrases: [
      [
        "Moi, c’est… Enchanté(e) !",
        "我叫……，很高兴认识你！",
        "I’m… Nice to meet you!",
      ],
      [
        "Je viens de Chine, de la région de…",
        "我来自中国……",
        "I’m from China, from the… region.",
      ],
      ["Je fais des études de…", "我是学……的。", "I’m studying…"],
      [
        "Je suis en France depuis septembre.",
        "我九月来的法国。",
        "I’ve been in France since September.",
      ],
      [
        "Et toi, tu fais quoi dans la vie ?",
        "你呢，你是做什么的？",
        "And you, what do you do?",
      ],
    ],
    questions: [
      ["Tu viens d’où ?", "你从哪里来？", "Where are you from?"],
      ["Ça te plaît, la France ?", "你喜欢法国吗？", "Do you like France?"],
      [
        "Tu parles français depuis longtemps ?",
        "你学法语很久了吗？",
        "Have you spoken French for long?",
      ],
    ],
  },
  friends: {
    partner: ["一位朋友", "A friend"],
    goals: [
      ["分享一件近况", "Share some news"],
      ["自然地追问对方", "Ask a natural follow-up"],
      ["表达一种感受", "Say how you feel about it"],
    ],
    phrases: [
      [
        "Ça va, un peu crevé(e) en ce moment.",
        "还行，最近有点累。",
        "I’m all right, a bit worn out lately.",
      ],
      ["Figure-toi que…", "你猜怎么着……", "Guess what…"],
      ["Ah bon ? Raconte !", "真的吗？快说说！", "Really? Tell me!"],
      ["Ça ne m’étonne pas.", "我一点都不意外。", "I’m not surprised."],
      [
        "Il faut qu’on se voie bientôt !",
        "我们得赶紧见一面！",
        "We should meet up soon!",
      ],
    ],
    questions: [
      ["Quoi de neuf ?", "有什么新鲜事？", "What’s new?"],
      [
        "Et les cours, ça se passe bien ?",
        "课上得顺利吗？",
        "How are your classes going?",
      ],
      [
        "Tu fais quoi ce soir ?",
        "你今晚干什么？",
        "What are you up to tonight?",
      ],
    ],
  },
  invite: {
    partner: ["一位朋友", "A friend"],
    goals: [
      ["提出一个邀请", "Make an invitation"],
      ["商量时间", "Agree on a time"],
      ["确认见面地点", "Confirm where to meet"],
    ],
    phrases: [
      [
        "Ça te dit d’aller au cinéma samedi ?",
        "周六想去看电影吗？",
        "Fancy the cinema on Saturday?",
      ],
      [
        "Tu es libre vers dix-neuf heures ?",
        "你晚上七点左右有空吗？",
        "Are you free around seven?",
      ],
      [
        "On se retrouve devant le métro ?",
        "我们在地铁口见？",
        "Shall we meet outside the metro?",
      ],
      [
        "Sinon, on peut faire ça dimanche.",
        "不行的话周日也可以。",
        "Otherwise we could do Sunday.",
      ],
      ["Parfait, à samedi !", "太好了，周六见！", "Perfect, see you Saturday!"],
    ],
    questions: [
      ["C’est à quelle heure ?", "几点？", "What time is it?"],
      ["Il y aura qui ?", "还有谁？", "Who else is coming?"],
      [
        "Il faut apporter quelque chose ?",
        "要带什么东西吗？",
        "Should I bring anything?",
      ],
    ],
  },
  decline: {
    partner: ["一位朋友", "A friend"],
    goals: [
      ["先感谢邀请", "Say thank you first"],
      ["委婉拒绝并给理由", "Decline gently with a reason"],
      ["提出下次再约", "Suggest another time"],
    ],
    phrases: [
      [
        "C’est gentil, mais je ne peux pas samedi.",
        "谢谢你，但我周六不行。",
        "That’s kind, but I can’t on Saturday.",
      ],
      [
        "J’aurais bien aimé, mais j’ai déjà quelque chose.",
        "我很想去，但已经有安排了。",
        "I’d have loved to, but I have plans.",
      ],
      [
        "J’ai un examen lundi, il faut que je révise.",
        "我周一有考试，得复习。",
        "I have an exam on Monday, I need to study.",
      ],
      [
        "On remet ça à la semaine prochaine ?",
        "我们改到下周好吗？",
        "Shall we move it to next week?",
      ],
      ["Amusez-vous bien !", "你们玩得开心！", "Have fun!"],
    ],
    questions: [
      ["Même pas une heure ?", "一个小时都不行吗？", "Not even for an hour?"],
      ["Tu es sûr(e) ?", "你确定吗？", "Are you sure?"],
      ["Et dimanche, alors ?", "那周日呢？", "How about Sunday, then?"],
    ],
  },
  lunch: {
    partner: ["同事或同学", "Colleague or classmate"],
    goals: [
      ["自然地加入", "Join in naturally"],
      ["追问别人的话题", "Follow up on someone’s story"],
      ["约下次一起吃", "Suggest eating together again"],
    ],
    phrases: [
      [
        "Avec plaisir ! Vous allez où ?",
        "好啊！你们去哪儿？",
        "With pleasure! Where are you going?",
      ],
      ["Bon appétit !", "用餐愉快！", "Enjoy your meal!"],
      [
        "Tu as fait quoi ce week-end ?",
        "你周末做什么了？",
        "What did you do this weekend?",
      ],
      [
        "C’est la première fois que je goûte ça.",
        "我第一次吃这个。",
        "It’s my first time trying this.",
      ],
      [
        "On remet ça la semaine prochaine ?",
        "下周再一起吃？",
        "Shall we do this again next week?",
      ],
    ],
    questions: [
      ["Tu manges de tout ?", "你什么都吃吗？", "Do you eat everything?"],
      [
        "C’est comment, la cuisine chez toi ?",
        "你们那儿的菜是什么样的？",
        "What’s the food like back home?",
      ],
      [
        "Tu t’habitues à la vie ici ?",
        "你习惯这里的生活吗？",
        "Are you getting used to life here?",
      ],
    ],
  },
  course: {
    partner: ["教务秘书", "Academic secretary"],
    goals: [
      ["说明想选的课", "Say which course you want"],
      ["问名额和要求", "Ask about places and prerequisites"],
      ["确认截止日期", "Confirm the deadline"],
    ],
    phrases: [
      [
        "Je voudrais m’inscrire à ce cours.",
        "我想选这门课。",
        "I’d like to enrol in this course.",
      ],
      ["Il reste des places ?", "还有名额吗？", "Are there places left?"],
      [
        "Il compte pour combien de crédits ?",
        "这门课有几个学分？",
        "How many credits is it worth?",
      ],
      [
        "Deux de mes cours sont à la même heure.",
        "我有两门课时间冲突。",
        "Two of my classes clash.",
      ],
      [
        "Jusqu’à quand est-ce que je peux changer ?",
        "最晚什么时候可以改？",
        "Until when can I change?",
      ],
    ],
    questions: [
      ["Vous êtes en quelle année ?", "您读几年级？", "What year are you in?"],
      [
        "Vous avez votre numéro étudiant ?",
        "您有学号吗？",
        "Do you have your student number?",
      ],
      [
        "Vous avez l’accord du professeur ?",
        "老师同意了吗？",
        "Do you have the teacher’s approval?",
      ],
    ],
  },
  teacher: {
    partner: ["老师", "Teacher"],
    goals: [
      ["说明来意", "Say why you came"],
      ["问清楚不懂的地方", "Ask about what you didn’t get"],
      ["礼貌地请求延期或帮助", "Politely ask for time or help"],
    ],
    phrases: [
      [
        "Bonjour, vous avez une minute ?",
        "您好，您有一分钟吗？",
        "Hello, do you have a minute?",
      ],
      [
        "Je n’ai pas bien compris la consigne.",
        "作业要求我没太看懂。",
        "I didn’t quite understand the instructions.",
      ],
      [
        "Serait-il possible d’avoir un délai ?",
        "可以延期交吗？",
        "Would an extension be possible?",
      ],
      [
        "J’ai été malade la semaine dernière.",
        "我上周生病了。",
        "I was ill last week.",
      ],
      [
        "Je peux vous l’envoyer vendredi au plus tard.",
        "我最晚周五发给您。",
        "I can send it by Friday at the latest.",
      ],
    ],
    questions: [
      ["Vous avez un justificatif ?", "您有证明吗？", "Do you have proof?"],
      [
        "Quelle partie vous pose problème ?",
        "哪一部分有困难？",
        "Which part is difficult?",
      ],
      [
        "Vous avez besoin de combien de temps ?",
        "您需要多长时间？",
        "How much time do you need?",
      ],
    ],
  },
  first_day: {
    partner: ["带你的同事", "Colleague showing you round"],
    goals: [
      ["介绍自己", "Introduce yourself"],
      ["了解团队", "Learn about the team"],
      ["确认第一项任务", "Confirm your first task"],
    ],
    phrases: [
      [
        "Enchanté(e), je suis le nouveau stagiaire / la nouvelle stagiaire.",
        "很高兴认识您，我是新来的实习生。",
        "Nice to meet you, I’m the new intern.",
      ],
      [
        "Je travaille avec qui sur ce projet ?",
        "这个项目我和谁合作？",
        "Who do I work with on this project?",
      ],
      [
        "On se tutoie ou on se vouvoie ?",
        "我们用“你”还是“您”？",
        "Do we say tu or vous?",
      ],
      [
        "Par quoi est-ce que je commence ?",
        "我从哪里开始？",
        "Where should I start?",
      ],
      [
        "À qui est-ce que je peux poser mes questions ?",
        "我有问题可以问谁？",
        "Who can I ask if I have questions?",
      ],
    ],
    questions: [
      [
        "Vous avez déjà travaillé dans ce domaine ?",
        "您在这个领域工作过吗？",
        "Have you worked in this field?",
      ],
      [
        "On vous a donné votre badge ?",
        "给您门卡了吗？",
        "Have you got your badge?",
      ],
      [
        "Vous déjeunez avec nous ?",
        "您和我们一起吃午饭吗？",
        "Will you have lunch with us?",
      ],
    ],
  },
  report: {
    partner: ["项目负责人", "Project manager"],
    goals: [
      ["说明进展", "Report progress"],
      ["解释一个困难", "Explain a difficulty"],
      ["确认下一步和截止时间", "Confirm next steps and deadline"],
    ],
    phrases: [
      [
        "Voilà où nous en sommes.",
        "目前的进展是这样的。",
        "Here’s where we stand.",
      ],
      [
        "La première partie est terminée.",
        "第一部分已经完成了。",
        "The first part is finished.",
      ],
      [
        "J’ai rencontré une difficulté avec…",
        "我在……上遇到了困难。",
        "I ran into a difficulty with…",
      ],
      [
        "J’aurais besoin de deux jours de plus.",
        "我还需要两天时间。",
        "I’d need two more days.",
      ],
      ["La prochaine étape, c’est…", "下一步是……", "The next step is…"],
    ],
    questions: [
      [
        "Vous serez prêt(e) pour vendredi ?",
        "周五能准备好吗？",
        "Will you be ready by Friday?",
      ],
      ["Qu’est-ce qui vous bloque ?", "卡在哪里？", "What’s blocking you?"],
      ["Vous avez besoin d’aide ?", "需要帮忙吗？", "Do you need help?"],
    ],
  },
  disagree: {
    partner: ["开会的同事", "Colleague in a meeting"],
    goals: [
      ["先回应对方的观点", "Acknowledge their point"],
      ["说明你的顾虑", "Explain your concern"],
      ["提出替代方案", "Offer an alternative"],
    ],
    phrases: [
      [
        "Je comprends l’idée, mais…",
        "我理解这个想法，不过……",
        "I see the idea, but…",
      ],
      [
        "Je vois les choses un peu autrement.",
        "我的看法不太一样。",
        "I see things a little differently.",
      ],
      [
        "Ce qui m’inquiète, c’est le délai.",
        "我担心的是时间。",
        "What worries me is the timing.",
      ],
      [
        "Et si on commençait plutôt par… ?",
        "要不我们先从……开始？",
        "What if we started with… instead?",
      ],
      ["Qu’est-ce que vous en pensez ?", "您觉得呢？", "What do you think?"],
    ],
    questions: [
      ["Pourquoi pas lundi ?", "为什么周一不行？", "Why not Monday?"],
      ["Vous proposez quoi ?", "您有什么建议？", "What do you suggest?"],
      [
        "Ça prendrait combien de temps ?",
        "需要多长时间？",
        "How long would it take?",
      ],
    ],
  },
  interview: {
    partner: ["招聘官", "Recruiter"],
    goals: [
      ["简短介绍背景", "Briefly introduce your background"],
      ["举例说明一项优势", "Give an example of a strength"],
      ["向对方提一个问题", "Ask them a question"],
    ],
    phrases: [
      [
        "Je termine actuellement un master en…",
        "我正在读……硕士最后阶段。",
        "I’m currently finishing a master’s in…",
      ],
      [
        "Mon point fort, c’est l’organisation. Par exemple…",
        "我的优势是有条理，比如……",
        "My strength is organisation. For example…",
      ],
      [
        "Ce poste m’intéresse parce que…",
        "我对这个职位感兴趣是因为……",
        "I’m interested in this role because…",
      ],
      [
        "Je suis disponible à partir de mars.",
        "我三月起可以入职。",
        "I’m available from March.",
      ],
      [
        "À quoi ressemble une journée type ?",
        "平常的一天是什么样的？",
        "What does a typical day look like?",
      ],
    ],
    questions: [
      ["Parlez-moi de vous.", "请介绍一下您自己。", "Tell me about yourself."],
      [
        "Pourquoi notre entreprise ?",
        "为什么选择我们公司？",
        "Why our company?",
      ],
      [
        "Quel est votre point faible ?",
        "您的弱点是什么？",
        "What is your weakness?",
      ],
    ],
  },
  report_theft: {
    partner: ["警察局接待警员", "Police officer at the desk"],
    goals: [
      ["说清什么时候、在哪里、丢了什么", "Say when, where and what was stolen"],
      ["描述物品或嫌疑人", "Describe the item or person"],
      ["要一份报案回执", "Ask for the complaint receipt"],
    ],
    phrases: [
      [
        "Je voudrais porter plainte, on m’a volé mon téléphone.",
        "我要报案，我的手机被偷了。",
        "I’d like to report a crime: my phone was stolen.",
      ],
      [
        "Ça s’est passé hier soir dans le métro.",
        "是昨晚在地铁里发生的。",
        "It happened last night in the metro.",
      ],
      [
        "Mon passeport était dans le sac.",
        "我的护照在包里。",
        "My passport was in the bag.",
      ],
      [
        "Je n’ai pas vu la personne.",
        "我没看见那个人。",
        "I didn’t see the person.",
      ],
      [
        "Je peux avoir le récépissé, s’il vous plaît ?",
        "可以给我回执吗？",
        "Could I have the receipt, please?",
      ],
    ],
    questions: [
      [
        "Ça s’est passé où et à quelle heure ?",
        "在哪里、几点发生的？",
        "Where and at what time?",
      ],
      [
        "Vous pouvez décrire l’objet ?",
        "您能描述一下物品吗？",
        "Can you describe the item?",
      ],
      ["Il y avait des témoins ?", "有目击者吗？", "Were there any witnesses?"],
    ],
    bring: [
      ["身份证件或复印件", "ID or a copy"],
      [
        "物品信息（如手机 IMEI、购买凭证）",
        "Item details such as the phone’s IMEI and proof of purchase",
      ],
    ],
    tip: [
      "正在发生的危险请拨 17 或 112。不知道是谁偷的，可以在网上报案；普通遗失不算犯罪。丢了护照，还要联系本国使领馆。",
      "If danger is happening now, call 17 or 112. Theft by an unknown person can be reported online; simply losing something is not a crime. For a passport, also contact your consulate.",
    ],
    sources: [sp("F35460"), sp("F33954")],
  },
  emergency_call: {
    partner: ["急救接线员（模拟）", "Emergency operator (simulated)"],
    goals: [
      ["先说你在哪里", "Say where you are first"],
      ["说清发生了什么", "Say what happened"],
      ["回答问题，不先挂电话", "Answer questions and stay on the line"],
    ],
    phrases: [
      [
        "Bonjour, j’ai besoin d’une ambulance.",
        "您好，我需要救护车。",
        "Hello, I need an ambulance.",
      ],
      [
        "Je suis au 12, rue Victor-Hugo, à Lyon.",
        "我在里昂维克多雨果街 12 号。",
        "I’m at 12 rue Victor-Hugo, Lyon.",
      ],
      [
        "Mon ami est tombé et il ne répond pas.",
        "我朋友摔倒了，没有反应。",
        "My friend fell and isn’t responding.",
      ],
      [
        "Il respire, mais il ne parle pas.",
        "他有呼吸，但不说话。",
        "He’s breathing but not speaking.",
      ],
      [
        "Je parle un peu français. Vous parlez anglais ?",
        "我会一点法语，您说英语吗？",
        "I speak a little French. Do you speak English?",
      ],
    ],
    questions: [
      [
        "Quelle est l’adresse exacte ?",
        "具体地址是什么？",
        "What is the exact address?",
      ],
      [
        "La personne est consciente ?",
        "人有意识吗？",
        "Is the person conscious?",
      ],
      [
        "Quel est votre numéro de téléphone ?",
        "您的电话号码是多少？",
        "What’s your phone number?",
      ],
    ],
    tip: [
      "这里只是练习，不会拨出电话。真有急事请立刻拨打：15 医疗、17 警察、18 消防、112 通用；听说不便可短信 114。",
      "This is practice only and calls nobody. In a real emergency call 15 (medical), 17 (police), 18 (fire) or 112; text 114 if you cannot hear or speak.",
    ],
    sources: [sp("F33954")],
  },
  clarify: {
    partner: ["语速很快的工作人员", "A fast-talking clerk"],
    goals: [
      ["请对方放慢或重复", "Ask them to slow down or repeat"],
      ["用自己的话复述", "Rephrase what you heard"],
      ["确认日期和要做的事", "Confirm the date and what to do"],
    ],
    phrases: [
      [
        "Pardon, vous pouvez répéter plus lentement ?",
        "不好意思，您能慢一点再说一遍吗？",
        "Sorry, could you repeat that more slowly?",
      ],
      [
        "Je n’ai pas compris le mot « attestation ».",
        "我不懂 attestation 这个词。",
        "I didn’t understand the word “attestation”.",
      ],
      [
        "Ça veut dire quoi, exactement ?",
        "这具体是什么意思？",
        "What does that mean exactly?",
      ],
      [
        "Donc, je dois apporter ce papier avant vendredi ?",
        "所以我要在周五前把这份文件带来？",
        "So I need to bring this paper before Friday?",
      ],
      [
        "Vous pouvez me l’écrire, s’il vous plaît ?",
        "您可以帮我写下来吗？",
        "Could you write it down for me, please?",
      ],
    ],
    questions: [
      ["Vous me suivez ?", "您跟得上吗？", "Are you following?"],
      ["C’est clair pour vous ?", "您清楚了吗？", "Is that clear?"],
      [
        "Vous avez d’autres questions ?",
        "您还有别的问题吗？",
        "Any other questions?",
      ],
    ],
    tip: [
      "别只点头说 oui。把听到的内容复述一遍，是最有效的确认方法。",
      "Don’t just nod. Repeating what you heard is the best way to check.",
    ],
  },
};

const at = (language: Language) => (language === "en" ? 1 : 0);
export const label = (value: Label, language: Language) => value[at(language)];
export const meaning = (line: Line, language: Language) =>
  language === "en" ? line[2] : line[1];

/** One preparation sheet, whether curated here or generated for a learner's own situation. */
export type Sheet = {
  topic: Topic;
  title: string;
  partner: string;
  goals: string[];
  phrases: { fr: string; meaning: string }[];
  questions: { fr: string; meaning: string }[];
  /** Key words; absent from sheets saved before they existed and from generated ones. */
  words?: { fr: string; meaning: string }[];
  /** More idiomatic ways to say it; curated scenes only. */
  natural?: { fr: string; meaning: string }[];
  bring: string[];
  tip: string;
  sources: readonly { label: string; url: string }[];
  /** Present only for a learner's own situation. */
  situation?: string;
  role?: string;
  opening?: string;
};
export function sceneSheet(
  topic: PrepTopic,
  title: string,
  language: Language,
): Sheet {
  const scene = prep[topic];
  const lines = (items: readonly Line[]) =>
    items.map((line) => ({ fr: line[0], meaning: meaning(line, language) }));
  return {
    topic,
    title,
    partner: label(scene.partner, language),
    goals: scene.goals.map((goal) => label(goal, language)),
    phrases: lines(scene.phrases),
    questions: lines(scene.questions),
    words: lines(sceneWords[topic].words),
    natural: topic === "daily" ? [] : lines(naturalPhrases[topic]),
    bring: (scene.bring || []).map((item) => label(item, language)),
    tip: scene.tip ? label(scene.tip, language) : "",
    sources: scene.sources || [],
  };
}

type Level = PracticeOptions["level"];
/** What to learn first at this level, and what stays one tap away. Nothing is hidden for good. */
export function phrasesFor(sheet: Sheet, level: Level) {
  const natural = sheet.natural || [];
  if (level === "C1" && natural.length) return { first: natural, more: sheet.phrases };
  if (level !== "A1-A2" || sheet.phrases.length <= 3) return { first: sheet.phrases, more: natural };
  // The opening sentence states the errand; then the two shortest ones.
  const [opening, ...rest] = sheet.phrases;
  const short = [...rest].sort((a, b) => a.fr.length - b.fr.length).slice(0, 2);
  const first = sheet.phrases.filter((line) => line === opening || short.includes(line));
  return { first, more: sheet.phrases.filter((line) => !first.includes(line)) };
}
/** Everything worth having at hand during the conversation, easiest or most idiomatic first. */
export function phrasesAtHand(sheet: Sheet, level: Level) {
  const { first, more } = phrasesFor(sheet, level);
  return level === "B1-B2" ? first : [...first, ...more];
}
