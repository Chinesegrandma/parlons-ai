import type { Prep } from "./prep";

/** Everyday life in France, beyond the first errands. Facts follow CHECKED_ON in prep.ts. */
export const morePrep = {
  restaurant_booking: {
    partner: ["接电话的餐厅员工", "Restaurant staff on the phone"],
    goals: [
      ["说清日期、时间和人数", "Give the date, time and party size"],
      ["说明过敏或忌口", "Explain an allergy or diet"],
      ["确认预订用的名字", "Confirm the name on the booking"],
    ],
    phrases: [
      ["Je voudrais réserver une table pour quatre, samedi à vingt heures.", "我想订周六晚八点四个人的位子。", "I’d like to book a table for four, Saturday at eight."],
      ["Je suis allergique aux fruits de mer.", "我对海鲜过敏。", "I’m allergic to seafood."],
      ["Est-ce que vous avez des plats sans porc ?", "你们有不含猪肉的菜吗？", "Do you have dishes without pork?"],
      ["C’est possible en terrasse ?", "可以坐露台吗？", "Could we sit on the terrace?"],
    ],
    questions: [
      ["Pour combien de personnes ?", "几位？", "For how many people?"],
      ["C’est à quel nom ?", "用什么名字预订？", "What name is it under?"],
      ["Vous avez des allergies ?", "有过敏的东西吗？", "Do you have any allergies?"],
    ],
  },
  delivery_problem: {
    partner: ["餐厅员工", "Restaurant staff"],
    goals: [
      ["说明少了或送错了什么", "Say what is missing or wrong"],
      ["提出你想怎么解决", "Say how you want it fixed"],
      ["确认退款或重送的时间", "Confirm the refund or redelivery time"],
    ],
    phrases: [
      ["J’ai reçu une commande qui n’est pas la mienne.", "我收到的不是我点的。", "I received someone else’s order."],
      ["Il manque un plat.", "少了一道菜。", "A dish is missing."],
      ["Vous pouvez me renvoyer le bon plat ?", "可以重新送正确的菜吗？", "Can you send the right dish?"],
      ["Je préfère être remboursé(e).", "我更想要退款。", "I’d rather have a refund."],
    ],
    questions: [
      ["Vous avez le numéro de commande ?", "您有订单号吗？", "Do you have the order number?"],
      ["Qu’est-ce que vous avez reçu exactement ?", "您具体收到了什么？", "What exactly did you receive?"],
      ["Vous préférez un avoir ou un remboursement ?", "您要代金券还是退款？", "Credit or a refund?"],
    ],
  },
  market: {
    partner: ["热情的摊主", "Friendly stallholder"],
    goals: [
      ["说清种类和重量", "Say what you want and how much"],
      ["问哪天吃合适、怎么挑", "Ask about ripeness"],
      ["结账并道别", "Pay and say goodbye"],
    ],
    phrases: [
      ["Je vais prendre un kilo de tomates, s’il vous plaît.", "我要一公斤番茄。", "I’ll take a kilo of tomatoes, please."],
      ["C’est pour manger ce soir.", "今晚就吃。", "It’s to eat tonight."],
      ["Je peux goûter ?", "可以尝一下吗？", "Can I taste it?"],
      ["Ce sera tout, merci.", "就这些，谢谢。", "That’s all, thanks."],
    ],
    questions: [
      ["Et avec ceci ?", "还要别的吗？", "Anything else?"],
      ["C’est pour aujourd’hui ou pour demain ?", "今天吃还是明天吃？", "For today or tomorrow?"],
      ["Vous avez la monnaie ?", "您有零钱吗？", "Do you have change?"],
    ],
    tip: ["“une livre” 在市场上是半公斤。和摊主聊两句很正常，不用紧张。", "“Une livre” means half a kilo at the market. A little small talk is normal."],
  },
  supermarket: {
    partner: ["超市员工", "Supermarket employee"],
    goals: [
      ["问某样东西在哪", "Ask where something is"],
      ["听懂在哪条货架", "Understand which aisle"],
      ["解决结账时的小问题", "Sort out a problem at the till"],
    ],
    phrases: [
      ["Excusez-moi, je cherche la crème fraîche.", "不好意思，我在找鲜奶油。", "Excuse me, I’m looking for crème fraîche."],
      ["C’est dans quel rayon ?", "在哪个货架？", "Which aisle is it in?"],
      ["Le prix affiché n’est pas le même.", "标价和这个不一样。", "The displayed price is different."],
      ["Vous pouvez m’aider avec la caisse automatique ?", "您能帮我用一下自助结账吗？", "Can you help me with the self-checkout?"],
    ],
    questions: [
      ["Vous avez la carte de fidélité ?", "您有会员卡吗？", "Do you have a loyalty card?"],
      ["Vous voulez le ticket ?", "要小票吗？", "Would you like the receipt?"],
      ["Vous avez pesé vos fruits ?", "水果称过了吗？", "Did you weigh your fruit?"],
    ],
  },
  second_hand: {
    partner: ["二手卖家", "Private seller"],
    goals: [
      ["问清物品的状态", "Ask about the condition"],
      ["礼貌地讲价", "Negotiate politely"],
      ["说好怎么付款和搬走", "Agree on payment and pick-up"],
    ],
    phrases: [
      ["Il est toujours disponible ?", "还在吗？", "Is it still available?"],
      ["Est-ce qu’il a des défauts ?", "有什么瑕疵吗？", "Does it have any defects?"],
      ["Vous pourriez faire un petit geste sur le prix ?", "价格能稍微便宜点吗？", "Could you come down a little on the price?"],
      ["Je peux passer le chercher demain soir ?", "我明晚可以来取吗？", "Can I pick it up tomorrow evening?"],
    ],
    questions: [
      ["Vous proposez combien ?", "您出多少？", "How much are you offering?"],
      ["Vous venez comment ?", "您怎么来？", "How are you getting here?"],
      ["Vous payez en espèces ou par virement ?", "现金还是转账？", "Cash or transfer?"],
    ],
    tip: ["先看到东西再付款；不要点对方发来的“收款”链接。", "See the item before paying, and never open “payment” links sent by strangers."],
  },
  hairdresser: {
    partner: ["理发师", "Hairdresser"],
    goals: [
      ["描述想要的发型", "Describe the cut you want"],
      ["说清剪多短", "Say how much to cut"],
      ["确认价格", "Confirm the price"],
    ],
    phrases: [
      ["Juste les pointes, s’il vous plaît.", "只修发尾。", "Just the ends, please."],
      ["Plus court sur les côtés, mais pas trop dessus.", "两边短一点，上面别太短。", "Shorter on the sides, not too short on top."],
      ["Vous pouvez désépaissir un peu ?", "可以打薄一点吗？", "Could you thin it out a bit?"],
      ["Vous pouvez raccourcir encore un tout petit peu ?", "可以再短一点点吗？", "Could you take off a tiny bit more?"],
    ],
    questions: [
      ["Je coupe combien ?", "剪掉多少？", "How much shall I take off?"],
      ["Je vous fais un shampoing ?", "要洗头吗？", "Would you like a wash?"],
      ["La frange, on la garde ?", "刘海留着吗？", "Keep the fringe?"],
    ],
  },
  gym: {
    partner: ["健身房前台", "Gym receptionist"],
    goals: [
      ["问清价格和包含什么", "Ask about price and what is included"],
      ["问合同期和怎么取消", "Ask about commitment and cancelling"],
      ["约一次试练", "Arrange a trial session"],
    ],
    phrases: [
      ["C’est combien par mois, tout compris ?", "每月一共多少钱？", "How much is it a month, all included?"],
      ["Est-ce qu’il y a un engagement ?", "有最短合同期吗？", "Is there a minimum term?"],
      ["Comment on fait pour résilier ?", "怎么取消？", "How do I cancel?"],
      ["Je peux faire une séance d’essai ?", "可以先试一次吗？", "Can I have a trial session?"],
    ],
    questions: [
      ["Vous avez déjà fait de la musculation ?", "您练过力量吗？", "Have you done weight training before?"],
      ["Vous viendriez plutôt le matin ou le soir ?", "您一般早上来还是晚上来？", "Would you come mornings or evenings?"],
      ["Vous avez un RIB ?", "您有银行账户信息吗？", "Do you have your bank details?"],
    ],
  },
  library: {
    partner: ["图书馆员", "Librarian"],
    goals: [
      ["办一张借书证", "Register for a card"],
      ["问能借几本、多久", "Ask how many items and how long"],
      ["请对方推荐一本适合你的书", "Ask for a book at your level"],
    ],
    phrases: [
      ["Je voudrais m’inscrire à la médiathèque.", "我想办图书馆证。", "I’d like to join the library."],
      ["On peut emprunter combien de livres ?", "可以借几本？", "How many books can I borrow?"],
      ["Vous auriez un roman facile à lire ?", "有容易读的小说吗？", "Do you have an easy novel?"],
      ["Est-ce qu’il y a des ateliers de conversation ?", "有口语活动吗？", "Are there conversation groups?"],
    ],
    questions: [
      ["Vous habitez dans la commune ?", "您住在本市吗？", "Do you live in the town?"],
      ["Vous aimez quel genre d’histoires ?", "您喜欢什么类型的故事？", "What kind of stories do you like?"],
      ["Vous connaissez nos ressources en ligne ?", "您知道我们的线上资源吗？", "Do you know our online resources?"],
    ],
    tip: ["很多市立图书馆有免费的法语交流活动（atelier de conversation），可以当面问。", "Many public libraries run free conversation groups. Just ask."],
  },
  navigo: {
    partner: ["交通公司柜台员工", "Transport agency clerk"],
    goals: [
      ["说明你的情况（学生、年龄）", "Explain your status and age"],
      ["比较哪种票更划算", "Compare which pass suits you"],
      ["问什么时候生效", "Ask when it becomes valid"],
    ],
    phrases: [
      ["Je voudrais un abonnement étudiant.", "我想办学生月票/年票。", "I’d like a student pass."],
      ["Quelle est la formule la moins chère pour moi ?", "哪种对我最便宜？", "What’s the cheapest option for me?"],
      ["Il est valable à partir de quand ?", "从什么时候开始有效？", "When does it start?"],
      ["Ma carte ne marche plus.", "我的卡刷不了了。", "My card has stopped working."],
    ],
    questions: [
      ["Vous avez moins de vingt-six ans ?", "您不到 26 岁吗？", "Are you under 26?"],
      ["Vous avez votre certificat de scolarité ?", "您有在读证明吗？", "Do you have your enrolment certificate?"],
      ["Vous prenez les transports tous les jours ?", "您每天坐公交吗？", "Do you travel every day?"],
    ],
    tip: ["巴黎大区的 imagine R Étudiant 是给住在大区、当年 9 月 1 日未满 26 岁的学生的年票；其他城市各有学生票，请问当地公司。", "In the Paris region, imagine R Étudiant is a yearly pass for resident students under 26 on 1 September. Other cities have their own student fares."],
    sources: [{ label: "iledefrance-mobilites.fr · imagine R Étudiant", url: "https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/forfait-imagine-r-etudiant" }],
  },
  ticket_check: {
    partner: ["查票员", "Ticket inspector"],
    goals: [
      ["听懂对方要什么", "Understand what is requested"],
      ["冷静地解释情况", "Explain calmly what happened"],
      ["问清罚款和怎么申诉", "Ask about the fine and how to contest it"],
    ],
    phrases: [
      ["Voilà mon ticket.", "这是我的票。", "Here’s my ticket."],
      ["La machine ne marchait pas.", "机器坏了。", "The machine wasn’t working."],
      ["Je ne savais pas qu’il fallait valider.", "我不知道要刷卡/打票。", "I didn’t know I had to validate it."],
      ["Comment est-ce que je peux contester ?", "我怎么申诉？", "How can I contest this?"],
    ],
    questions: [
      ["Vous avez validé votre ticket ?", "您的票打过了吗？", "Did you validate your ticket?"],
      ["Vous êtes monté(e) où ?", "您在哪站上的车？", "Where did you get on?"],
      ["Vous avez une pièce d’identité ?", "您有证件吗？", "Do you have ID?"],
    ],
  },
  taxi: {
    partner: ["司机", "Driver"],
    goals: [
      ["说清目的地", "Give your destination"],
      ["问价格和要多久", "Ask about price and time"],
      ["说在哪里停", "Say where to stop"],
    ],
    phrases: [
      ["Je vais à la gare de Lyon, s’il vous plaît.", "去里昂火车站。", "To the Gare de Lyon, please."],
      ["Ça prend combien de temps à peu près ?", "大概要多久？", "About how long will it take?"],
      ["Vous pouvez me déposer juste là ?", "可以在这儿停吗？", "Can you drop me just here?"],
      ["Vous acceptez la carte ?", "可以刷卡吗？", "Do you take cards?"],
    ],
    questions: [
      ["Vous avez des bagages ?", "有行李吗？", "Any luggage?"],
      ["Vous préférez passer par les quais ?", "您想走河边那条路吗？", "Shall I take the riverside road?"],
      ["Votre train est à quelle heure ?", "您几点的火车？", "What time is your train?"],
    ],
  },
  carpool: {
    partner: ["拼车司机", "Carpool driver"],
    goals: [
      ["确认行程和下车地点", "Confirm the trip and drop-off"],
      ["路上聊聊天", "Make small talk on the way"],
      ["礼貌地提一个要求", "Make a polite request"],
    ],
    phrases: [
      ["Oui, c’est bien moi. Enchanté(e) !", "对，是我，很高兴认识你！", "Yes, that’s me. Nice to meet you!"],
      ["Tu peux me déposer près d’un métro ?", "能把我放在地铁站附近吗？", "Can you drop me near a metro?"],
      ["Ça te dérange si on baisse un peu la musique ?", "介意音乐小声点吗？", "Mind turning the music down a bit?"],
      ["Tu fais souvent ce trajet ?", "你常走这条路吗？", "Do you drive this way often?"],
    ],
    questions: [
      ["Tu vas faire quoi à Lyon ?", "你去里昂干什么？", "What are you doing in Lyon?"],
      ["Tu veux qu’on fasse une pause ?", "要休息一下吗？", "Shall we take a break?"],
      ["Tu viens d’où ?", "你是哪里人？", "Where are you from?"],
    ],
  },
  luggage_lost: {
    partner: ["机场行李柜台员工", "Baggage desk agent"],
    goals: [
      ["说明航班和行李", "Give your flight and describe the bag"],
      ["拿到登记编号", "Get a file reference"],
      ["问什么时候、送到哪", "Ask when and where it will be delivered"],
    ],
    phrases: [
      ["Ma valise n’est pas sur le tapis.", "我的箱子没出来。", "My suitcase isn’t on the belt."],
      ["C’est une grande valise noire avec un ruban rouge.", "是个大黑箱子，系着红带子。", "It’s a large black case with a red ribbon."],
      ["Vous pouvez me donner un numéro de dossier ?", "可以给我一个编号吗？", "Can you give me a reference number?"],
      ["Vous pouvez la livrer à mon adresse ?", "可以送到我住处吗？", "Can you deliver it to my address?"],
    ],
    questions: [
      ["Vous avez le reçu du bagage ?", "您有行李托运凭条吗？", "Do you have the baggage receipt?"],
      ["Vous arrivez de quel vol ?", "您坐的哪个航班？", "Which flight were you on?"],
      ["Qu’est-ce qu’il y a dedans ?", "里面有什么？", "What is in it?"],
    ],
    tip: ["离开机场前先在柜台登记（PIR），但它不等于正式投诉。书面投诉的期限一般是：损坏 7 天内、延误 21 天内。", "Report it at the desk (PIR) before leaving, but that is not a formal claim. Written claims are generally due within 7 days for damage and 21 days for delay."],
    sources: [{ label: "service-public.gouv.fr · F11370", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11370" }],
  },
  flatshare: {
    partner: ["未来的室友", "Future flatmate"],
    goals: [
      ["介绍自己和生活习惯", "Introduce yourself and your habits"],
      ["问清房租包含什么", "Ask what the rent includes"],
      ["了解打扫和请客的规矩", "Learn the rules on cleaning and guests"],
    ],
    phrases: [
      ["Je suis plutôt calme et je cuisine beaucoup.", "我比较安静，也常做饭。", "I’m fairly quiet and I cook a lot."],
      ["Le loyer, c’est charges comprises ?", "房租包水电网吗？", "Are bills included in the rent?"],
      ["Vous vous organisez comment pour le ménage ?", "你们怎么分工打扫？", "How do you share the cleaning?"],
      ["La chambre se libère quand ?", "房间什么时候空出来？", "When is the room free?"],
    ],
    questions: [
      ["Tu fais quoi dans la vie ?", "你是做什么的？", "What do you do?"],
      ["Tu te couches tard en général ?", "你一般睡得晚吗？", "Do you usually go to bed late?"],
      ["Tu comptes rester combien de temps ?", "你打算住多久？", "How long do you plan to stay?"],
    ],
  },
  lease_end: {
    partner: ["房东或中介", "Landlord or agency"],
    goals: [
      ["说明要退租和搬走的日期", "Say you are leaving and when"],
      ["确认通知期有多长", "Confirm the notice period"],
      ["约退房检查和看房时间", "Arrange the exit inspection and viewings"],
    ],
    phrases: [
      ["Je vous informe que je quitte le logement.", "我通知您，我要退租。", "I’m letting you know I’m moving out."],
      ["Quelle est la durée du préavis ?", "通知期是多久？", "How long is the notice period?"],
      ["Je vous envoie une lettre recommandée.", "我会给您寄挂号信。", "I’ll send you a registered letter."],
      ["On peut fixer une date pour l’état des lieux de sortie ?", "可以定退房检查的日期吗？", "Can we set a date for the exit inspection?"],
    ],
    questions: [
      ["Vous partez à quelle date ?", "您哪天走？", "What date are you leaving?"],
      ["Le logement est meublé ?", "房子带家具吗？", "Is it furnished?"],
      ["Je peux faire visiter en semaine ?", "我可以平日带人看房吗？", "May I show it on weekdays?"],
    ],
    tip: ["租客的通知期通常是：带家具 1 个月；不带家具 3 个月，住房紧张地区（zone tendue）1 个月，但信里要写明这个理由。", "Tenant notice is usually 1 month if furnished; 3 months if unfurnished, or 1 month in a “zone tendue” if your letter says so."],
  },
  neighbour_noise: {
    partner: ["楼上的邻居", "Upstairs neighbour"],
    goals: [
      ["礼貌地说明噪音问题", "Raise the noise problem politely"],
      ["说清什么时候最影响你", "Say when it bothers you"],
      ["找到双方能接受的办法", "Agree on a solution"],
    ],
    phrases: [
      ["Excusez-moi de vous déranger.", "不好意思打扰您。", "Sorry to disturb you."],
      ["On entend beaucoup la musique le soir.", "晚上能听到很大的音乐声。", "We can hear the music a lot at night."],
      ["Je me lève tôt et j’ai du mal à dormir.", "我要早起，睡不好。", "I get up early and struggle to sleep."],
      ["Vous pourriez baisser après vingt-deux heures ?", "晚上十点后可以小声点吗？", "Could you turn it down after ten?"],
    ],
    questions: [
      ["Ça s’entend vraiment chez vous ?", "您那儿真的听得到吗？", "Can you really hear it?"],
      ["C’est à quelle heure, en général ?", "一般是几点？", "What time is it usually?"],
      ["Ça vous irait si je mettais un tapis ?", "我铺块地毯行吗？", "Would a rug help?"],
    ],
  },
  water_leak: {
    partner: ["楼下的邻居", "Downstairs neighbour"],
    goals: [
      ["弄清漏水的位置", "Find out where the leak is"],
      ["说好马上做什么", "Agree on what to do right now"],
      ["约好一起填事故单", "Arrange to fill in the claim form"],
    ],
    phrases: [
      ["Je vais couper l’eau tout de suite.", "我马上关水。", "I’ll turn the water off right away."],
      ["Ça coule à quel endroit chez vous ?", "您家哪里在漏？", "Where is it leaking in your flat?"],
      ["J’appelle un plombier et mon assurance.", "我联系水管工和保险公司。", "I’ll call a plumber and my insurer."],
      ["On remplit le constat ensemble ?", "我们一起填事故单吧？", "Shall we fill in the form together?"],
    ],
    questions: [
      ["Vous avez laissé un robinet ouvert ?", "您是不是没关水龙头？", "Did you leave a tap on?"],
      ["Vous êtes assuré(e) ?", "您有保险吗？", "Are you insured?"],
      ["Le propriétaire est au courant ?", "房东知道了吗？", "Does the landlord know?"],
    ],
    tip: ["发现漏水后，一般要在 5 个工作日内向自己的住房保险报案；事故单（constat）能加快处理。", "Report water damage to your home insurer, generally within 5 working days. A shared “constat” speeds things up."],
    sources: [{ label: "justice.fr · dégât des eaux", url: "https://www.justice.fr/fiche/assurance-degats-eaux" }],
  },
  locksmith: {
    partner: ["锁匠公司接线员", "Locksmith on the phone"],
    goals: [
      ["说明门的情况", "Describe the door"],
      ["先问总价再让人来", "Get the full price before they come"],
      ["要求书面报价", "Ask for a written quote"],
    ],
    phrases: [
      ["La porte a claqué et mes clés sont à l’intérieur.", "门自己关上了，钥匙在里面。", "The door slammed and my keys are inside."],
      ["C’est combien au total, déplacement compris ?", "含上门费一共多少？", "How much in total, call-out included?"],
      ["Je voudrais un devis écrit avant les travaux.", "开工前我要书面报价。", "I want a written quote before any work."],
      ["Vous pouvez ouvrir sans changer la serrure ?", "能不换锁就打开吗？", "Can you open it without changing the lock?"],
    ],
    questions: [
      ["La porte est fermée à clé ou juste claquée ?", "是锁上了还是只是带上了？", "Is it locked or just shut?"],
      ["Vous êtes locataire ?", "您是租客吗？", "Are you the tenant?"],
      ["Vous êtes à quelle adresse ?", "您的地址？", "What is the address?"],
    ],
    tip: ["开锁骗局很多：别信楼道里的小广告，先问保险公司或房东有没有推荐，动工前一定拿到书面报价。", "Locksmith scams are common. Avoid leaflets, ask your insurer or landlord first, and get a written quote before work starts."],
    sources: [{ label: "economie.gouv.fr · dépannage à domicile", url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/plomberie-serrurerie-chauffage-choisir-le-bon-professionnel-pour-un-depannage-domicile" }],
  },
  tax: {
    partner: ["税务局工作人员", "Tax office clerk"],
    goals: [
      ["说明这是第一次报税", "Say it is your first return"],
      ["问你要不要报、报什么", "Ask whether and what to declare"],
      ["问怎么拿到税号", "Ask how to get a tax number"],
    ],
    phrases: [
      ["C’est ma première déclaration en France.", "这是我第一次在法国报税。", "It’s my first return in France."],
      ["Je n’ai pas encore de numéro fiscal.", "我还没有税号。", "I don’t have a tax number yet."],
      ["J’ai travaillé quelques mois l’année dernière.", "我去年工作了几个月。", "I worked for a few months last year."],
      ["Vous pouvez me montrer quelle case remplir ?", "可以告诉我填哪一栏吗？", "Can you show me which box to fill in?"],
    ],
    questions: [
      ["Vous êtes arrivé(e) en France quand ?", "您什么时候来法国的？", "When did you arrive in France?"],
      ["Vous avez eu des revenus ?", "您有收入吗？", "Did you have any income?"],
      ["Vous avez un compte à l’étranger ?", "您在国外有账户吗？", "Do you have a foreign account?"],
    ],
    tip: ["去年第一次到法国的人，一般今年要做第一次申报；国外的银行账户也要申报。具体情况请在税务网站上确认。", "If you arrived in France last year you generally file for the first time this year. Foreign bank accounts must be declared too. Check your case on the tax site."],
    sources: [{ label: "economie.gouv.fr · première déclaration", url: "https://www.economie.gouv.fr/particuliers/premiere-declaration-impot-revenus" }, { label: "impots.gouv.fr · première déclaration", url: "https://www.impots.gouv.fr/portail/particulier/questions/cest-ma-premiere-declaration-que-dois-je-declarer" }],
  },
  card_blocked: {
    partner: ["银行客服", "Bank support agent"],
    goals: [
      ["说清是丢了、被偷还是盗刷", "Say if it is lost, stolen or fraud"],
      ["要求马上冻结卡", "Ask to block the card now"],
      ["问怎么退回不明扣款", "Ask how to dispute a payment"],
    ],
    phrases: [
      ["Je voudrais faire opposition sur ma carte.", "我要挂失我的卡。", "I want to block my card."],
      ["Il y a un paiement que je n’ai pas fait.", "有一笔不是我付的。", "There’s a payment I didn’t make."],
      ["Comment je peux être remboursé(e) ?", "怎样才能退款？", "How can I get my money back?"],
      ["Je reçois une nouvelle carte quand ?", "新卡什么时候到？", "When will I get a new card?"],
    ],
    questions: [
      ["Vous avez encore la carte avec vous ?", "卡还在您身上吗？", "Do you still have the card?"],
      ["C’est un paiement de quel montant ?", "那笔是多少钱？", "How much was the payment?"],
      ["Vous avez cliqué sur un lien ?", "您点过什么链接吗？", "Did you click on a link?"],
    ],
    tip: ["发现后马上冻结：用银行 App，或打 0 892 705 705（收费，全天）。银行绝不会在电话里问您的密码或短信验证码。", "Block it at once in your bank app or on 0 892 705 705 (paid line, 24/7). A bank never asks for your PIN or text codes."],
    sources: [{ label: "service-public.gouv.fr · F35460", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35460/0_1" }],
  },
  insurance: {
    partner: ["保险顾问", "Insurance adviser"],
    goals: [
      ["说明住的房子", "Describe your home"],
      ["比较两种保障", "Compare two offers"],
      ["要到保险证明", "Get the certificate"],
    ],
    phrases: [
      ["Je suis locataire d’un studio de vingt mètres carrés.", "我租了一个 20 平的单间。", "I rent a 20 m² studio."],
      ["Qu’est-ce qui est couvert exactement ?", "到底保什么？", "What exactly is covered?"],
      ["Quel est le montant de la franchise ?", "自付额是多少？", "How much is the excess?"],
      ["J’ai besoin d’une attestation pour mon propriétaire.", "我要给房东一份保险证明。", "I need a certificate for my landlord."],
    ],
    questions: [
      ["Vous êtes locataire ou propriétaire ?", "您是租客还是业主？", "Tenant or owner?"],
      ["Vous avez des objets de valeur ?", "有贵重物品吗？", "Any valuables?"],
      ["Vous emménagez quand ?", "什么时候搬进去？", "When do you move in?"],
    ],
  },
  internet_box: {
    partner: ["网络技术客服", "Technical support agent"],
    goals: [
      ["描述网络问题", "Describe the problem"],
      ["跟着对方一步步检查", "Follow the checks"],
      ["约技术员上门", "Arrange a technician visit"],
    ],
    phrases: [
      ["Je n’ai plus internet depuis hier soir.", "从昨晚开始没有网了。", "I’ve had no internet since last night."],
      ["Le voyant est rouge.", "指示灯是红的。", "The light is red."],
      ["J’ai déjà redémarré la box.", "我已经重启过路由器了。", "I’ve already restarted the box."],
      ["Le technicien peut passer quand ?", "技术员什么时候能来？", "When can the technician come?"],
    ],
    questions: [
      ["Le voyant est de quelle couleur ?", "灯是什么颜色？", "What colour is the light?"],
      ["Vous êtes chez vous en ce moment ?", "您现在在家吗？", "Are you at home now?"],
      ["Vous avez la fibre ?", "您装的是光纤吗？", "Do you have fibre?"],
    ],
  },
  dentist: {
    partner: ["牙医", "Dentist"],
    goals: [
      ["说清哪里疼、多久了", "Say where and since when it hurts"],
      ["问要做什么治疗", "Ask what treatment is planned"],
      ["问价格和报销", "Ask about cost and refund"],
    ],
    phrases: [
      ["J’ai mal à une dent, en bas à droite.", "右下边有颗牙疼。", "I have a toothache, lower right."],
      ["Ça fait mal quand je bois froid.", "喝凉的就疼。", "It hurts when I drink something cold."],
      ["Est-ce que je peux avoir un devis ?", "可以给我一份报价吗？", "Could I have a quote?"],
      ["C’est remboursé par la mutuelle ?", "补充保险报销吗？", "Does my top-up insurance cover it?"],
    ],
    questions: [
      ["Ça fait mal depuis quand ?", "疼多久了？", "How long has it hurt?"],
      ["C’est sensible au froid ou au chaud ?", "对冷还是热敏感？", "Sensitive to cold or heat?"],
      ["Votre dernier contrôle date de quand ?", "上次检查是什么时候？", "When was your last check-up?"],
    ],
  },
  optician: {
    partner: ["配镜师", "Optician"],
    goals: [
      ["说明需要什么眼镜", "Explain what you need"],
      ["选镜框和镜片", "Choose frames and lenses"],
      ["问报销后自己付多少", "Ask what you pay after refunds"],
    ],
    phrases: [
      ["Je voudrais refaire mes lunettes.", "我想重新配眼镜。", "I’d like new glasses."],
      ["Quelles montures sont entièrement remboursées ?", "哪些镜框可以全额报销？", "Which frames are fully refunded?"],
      ["Je vois flou de loin.", "我看远处模糊。", "Distant things are blurry."],
      ["Elles glissent un peu, vous pouvez les régler ?", "有点往下滑，能调一下吗？", "They slip a bit, can you adjust them?"],
    ],
    questions: [
      ["Votre ordonnance date de quand ?", "处方是什么时候开的？", "When was your prescription written?"],
      ["Vous avez une mutuelle ?", "您有补充保险吗？", "Do you have top-up insurance?"],
      ["C’est pour la lecture ou pour tous les jours ?", "是阅读用还是日常戴？", "For reading or everyday wear?"],
    ],
  },
  counselling: {
    partner: ["心理咨询处前台", "Counselling practice secretary"],
    goals: [
      ["说明想约第一次咨询", "Ask for a first appointment"],
      ["简单说原因，不必说细节", "Give a brief reason, no details needed"],
      ["问费用和能否用英语等语言", "Ask about cost and languages"],
    ],
    phrases: [
      ["Je voudrais prendre un premier rendez-vous.", "我想约第一次咨询。", "I’d like a first appointment."],
      ["Je me sens stressé(e) et je dors mal.", "我压力大，睡不好。", "I feel stressed and I sleep badly."],
      ["Est-ce que c’est gratuit pour les étudiants ?", "学生免费吗？", "Is it free for students?"],
      ["Est-ce qu’il y a quelqu’un qui parle anglais ou chinois ?", "有会说英语或中文的人吗？", "Does anyone speak English or Chinese?"],
    ],
    questions: [
      ["Vous êtes étudiant(e) ?", "您是学生吗？", "Are you a student?"],
      ["Vous préférez au cabinet ou en visio ?", "您想当面还是视频？", "In person or by video?"],
      ["Quand êtes-vous disponible ?", "您什么时候有空？", "When are you available?"],
    ],
    tip: ["Santé Psy Étudiant 给高校学生每年最多 12 次免费咨询，不需要医生转介。如果有伤害自己的念头，请马上打 3114（全天免费）或 112。这里只练习怎么预约。", "Santé Psy Étudiant offers students up to 12 free sessions a year with no referral. If you have thoughts of harming yourself, call 3114 (free, 24/7) or 112 now. This scene only rehearses booking."],
    sources: [{ label: "etudiant.gouv.fr · Santé Psy Étudiant", url: "https://www.etudiant.gouv.fr/fr/sante-psy-etudiant-un-accompagnement-gratuit-2350" }],
  },
  er_triage: {
    partner: ["急诊接待护士", "Triage nurse"],
    goals: [
      ["说清发生了什么", "Say what happened"],
      ["说明疼痛的程度和时间", "Describe the pain and timing"],
      ["问要等多久、怎么等", "Ask about the wait"],
    ],
    phrases: [
      ["Je suis tombé(e) et je ne peux plus bouger le poignet.", "我摔了一跤，手腕动不了。", "I fell and can’t move my wrist."],
      ["J’ai très mal, je dirais huit sur dix.", "很疼，十分的话有八分。", "It hurts a lot, eight out of ten."],
      ["Je suis allergique à la pénicilline.", "我对青霉素过敏。", "I’m allergic to penicillin."],
      ["Il y a combien d’attente ?", "要等多久？", "How long is the wait?"],
    ],
    questions: [
      ["C’est arrivé quand ?", "什么时候发生的？", "When did it happen?"],
      ["Vous prenez un traitement ?", "您在服药吗？", "Are you taking any medication?"],
      ["Sur une échelle de un à dix, vous avez mal comment ?", "一到十，疼到几分？", "How bad is it from one to ten?"],
    ],
    tip: ["真有紧急情况请打 15 或 112，不要用这个 App。", "In a real emergency call 15 or 112. Do not use this app."],
  },
  party: {
    partner: ["聚会上刚认识的人", "Someone you just met"],
    goals: [
      ["说你和主人怎么认识的", "Say how you know the host"],
      ["找到一个共同话题", "Find something in common"],
      ["自然地结束或继续聊", "Move on or keep talking naturally"],
    ],
    phrases: [
      ["Je suis un(e) ami(e) de Léa, on est en cours ensemble.", "我是 Léa 的朋友，我们一起上课。", "I’m a friend of Léa’s from class."],
      ["Et toi, tu la connais d’où ?", "你呢，怎么认识她的？", "How do you know her?"],
      ["Je ne connais presque personne ici.", "这儿我几乎谁都不认识。", "I hardly know anyone here."],
      ["Je vais me chercher un verre, tu veux quelque chose ?", "我去拿喝的，你要什么吗？", "I’m getting a drink, want anything?"],
    ],
    questions: [
      ["Tu fais quoi dans la vie ?", "你是做什么的？", "What do you do?"],
      ["Tu es en France depuis longtemps ?", "你来法国很久了吗？", "Have you been in France long?"],
      ["Tu danses ?", "跳舞吗？", "Do you dance?"],
    ],
  },
  meet_parents: {
    partner: ["朋友的父母", "A friend’s parent"],
    goals: [
      ["礼貌地问好、送上小礼物", "Greet politely and offer a small gift"],
      ["回答关于你的问题", "Answer questions about yourself"],
      ["夸一夸饭菜或家里", "Compliment the meal or home"],
    ],
    phrases: [
      ["Merci beaucoup de m’accueillir.", "非常感谢您招待我。", "Thank you so much for having me."],
      ["J’ai apporté un petit quelque chose.", "我带了点小东西。", "I brought a little something."],
      ["C’est vraiment délicieux.", "真的很好吃。", "It’s really delicious."],
      ["Votre maison est très jolie.", "您家真漂亮。", "Your home is lovely."],
    ],
    questions: [
      ["Vous vous plaisez en France ?", "您在法国还习惯吗？", "Do you like living in France?"],
      ["Votre famille ne vous manque pas trop ?", "想家吗？", "Do you miss your family?"],
      ["Vous reprenez un peu de tarte ?", "再来点挞吗？", "A little more tart?"],
    ],
  },
  neighbour_hello: {
    partner: ["楼里的老邻居", "Long-time neighbour"],
    goals: [
      ["打招呼并介绍自己", "Say hello and introduce yourself"],
      ["问一件楼里的事", "Ask something about the building"],
      ["留下好印象", "End on a friendly note"],
    ],
    phrases: [
      ["Oui, je viens d’emménager. Enchanté(e) !", "对，我刚搬来，很高兴认识您！", "Yes, I’ve just moved in. Nice to meet you!"],
      ["Les poubelles, c’est quel jour ?", "哪天收垃圾？", "Which day are the bins collected?"],
      ["Si je fais du bruit, dites-le-moi.", "我要是吵到您，请告诉我。", "Tell me if I’m noisy."],
      ["Bonne journée, à bientôt !", "祝您愉快，回头见！", "Have a good day, see you!"],
    ],
    questions: [
      ["Vous vivez seul(e) ?", "您一个人住吗？", "Do you live alone?"],
      ["Vous avez trouvé le local à vélos ?", "您找到放自行车的地方了吗？", "Did you find the bike room?"],
      ["Le quartier vous plaît ?", "喜欢这个街区吗？", "Do you like the area?"],
    ],
    tip: ["在楼道、电梯、小店里先说一声 bonjour，在法国是基本礼貌。", "Saying bonjour first in stairwells, lifts and shops is basic courtesy in France."],
  },
  association: {
    partner: ["社团成员", "Club member"],
    goals: [
      ["说你对什么感兴趣", "Say what interests you"],
      ["问时间、水平和费用", "Ask about times, level and cost"],
      ["报名试一次", "Sign up for a trial"],
    ],
    phrases: [
      ["Je n’en ai jamais fait, c’est grave ?", "我从来没试过，没关系吧？", "I’ve never done it, is that a problem?"],
      ["C’est quel jour et à quelle heure ?", "星期几、几点？", "Which day and what time?"],
      ["Je peux venir essayer une fois ?", "可以先来试一次吗？", "Can I come and try once?"],
      ["J’aimerais surtout rencontrer des gens.", "我主要想认识人。", "I mainly want to meet people."],
    ],
    questions: [
      ["Tu as déjà pratiqué ?", "你以前练过吗？", "Have you done it before?"],
      ["Tu es libre le mardi soir ?", "周二晚上有空吗？", "Are you free on Tuesday evenings?"],
      ["Tu veux laisser ton mail ?", "要留个邮箱吗？", "Want to leave your email?"],
    ],
  },
  upset_friend: {
    partner: ["又迟到的朋友", "A friend who is late again"],
    goals: [
      ["平静地说出感受", "Say how you feel calmly"],
      ["举出具体的事", "Give a concrete example"],
      ["一起找个办法", "Find a solution together"],
    ],
    phrases: [
      ["Franchement, ça m’a un peu vexé(e).", "说真的，我有点不高兴。", "Honestly, I was a bit hurt."],
      ["C’est la troisième fois ce mois-ci.", "这是这个月第三次了。", "It’s the third time this month."],
      ["J’aurais préféré que tu me préviennes.", "我希望你提前跟我说一声。", "I wish you had told me."],
      ["On fait comment la prochaine fois ?", "下次怎么办？", "What do we do next time?"],
    ],
    questions: [
      ["Tu m’en veux ?", "你生我的气吗？", "Are you angry with me?"],
      ["Pourquoi tu ne m’as rien dit avant ?", "你之前怎么不说？", "Why didn’t you say so before?"],
      ["Je peux me rattraper ?", "我能补偿一下吗？", "Can I make it up to you?"],
    ],
  },
  comfort_friend: {
    partner: ["心情不好的朋友", "A friend having a bad week"],
    goals: [
      ["让对方感到被理解", "Show you understand"],
      ["多问、少急着给建议", "Ask before giving advice"],
      ["提出一件具体的事陪对方", "Offer something concrete"],
    ],
    phrases: [
      ["Oh non, je suis désolé(e) pour toi.", "哎呀，真替你难过。", "Oh no, I’m sorry."],
      ["Tu veux en parler ?", "想聊聊吗？", "Do you want to talk about it?"],
      ["C’est normal d’être déçu(e).", "失望是很正常的。", "It’s normal to feel disappointed."],
      ["Ça te dirait qu’on aille marcher ?", "想一起去走走吗？", "Fancy going for a walk?"],
    ],
    questions: [
      ["Tu as déjà raté un examen, toi ?", "你考砸过吗？", "Have you ever failed an exam?"],
      ["Tu ferais quoi à ma place ?", "换你会怎么办？", "What would you do in my place?"],
      ["Tu as cinq minutes ?", "你有五分钟吗？", "Do you have five minutes?"],
    ],
  },
  dating: {
    partner: ["约会对象", "Your date"],
    goals: [
      ["轻松地开场", "Break the ice"],
      ["多了解对方", "Get to know them"],
      ["说清想不想再见", "Say whether you want to meet again"],
    ],
    phrases: [
      ["Tu as passé une bonne journée ?", "今天过得好吗？", "Did you have a good day?"],
      ["Qu’est-ce que tu aimes faire le week-end ?", "周末喜欢做什么？", "What do you like doing at weekends?"],
      ["J’ai passé un très bon moment.", "我今天很开心。", "I had a really nice time."],
      ["On se revoit la semaine prochaine ?", "下周再见面吗？", "Shall we meet again next week?"],
    ],
    questions: [
      ["Tu cherches quoi, en ce moment ?", "你现在想找什么样的关系？", "What are you looking for at the moment?"],
      ["Tu bois quoi ?", "你喝什么？", "What are you drinking?"],
      ["On partage l’addition ?", "AA 吗？", "Shall we split the bill?"],
    ],
    tip: ["不想继续时直接说就好：Tu es très sympa, mais je préfère qu’on reste amis.", "If you are not interested, just say so: Tu es très sympa, mais je préfère qu’on reste amis."],
  },
  school_office: {
    partner: ["教务处工作人员", "Registrar’s office clerk"],
    goals: [
      ["说清要什么文件", "Say which document you need"],
      ["说明为什么急", "Explain the deadline"],
      ["确认什么时候能拿到", "Confirm when it will be ready"],
    ],
    phrases: [
      ["J’ai besoin d’un certificat de scolarité.", "我需要一份在读证明。", "I need an enrolment certificate."],
      ["C’est pour renouveler mon titre de séjour.", "是续居留用的。", "It’s for my residence permit renewal."],
      ["Il y a une erreur dans mon nom.", "我的名字写错了。", "There is a mistake in my name."],
      ["Je peux l’avoir avant vendredi ?", "周五前能拿到吗？", "Can I have it before Friday?"],
    ],
    questions: [
      ["Vous avez votre numéro étudiant ?", "您有学号吗？", "Do you have your student number?"],
      ["Vous êtes en quelle année ?", "您几年级？", "What year are you in?"],
      ["Vous avez payé la CVEC ?", "您交了 CVEC 吗？", "Have you paid the CVEC fee?"],
    ],
  },
  group_project: {
    partner: ["同组同学", "Groupmate"],
    goals: [
      ["说你想负责哪部分", "Say which part you will take"],
      ["提出时间安排", "Suggest a timeline"],
      ["温和地催进度", "Chase progress politely"],
    ],
    phrases: [
      ["Je peux m’occuper de l’introduction.", "我可以负责引言。", "I can do the introduction."],
      ["On se retrouve jeudi pour faire le point ?", "周四碰头对一下进度？", "Shall we meet on Thursday to catch up?"],
      ["Tu en es où de ta partie ?", "你那部分做到哪儿了？", "How far are you with your part?"],
      ["Je n’ai pas bien compris la consigne.", "我没太明白要求。", "I didn’t quite get the instructions."],
    ],
    questions: [
      ["Tu préfères écrire ou présenter ?", "你想写还是讲？", "Do you prefer writing or presenting?"],
      ["On fait ça sur quel outil ?", "用什么工具做？", "Which tool shall we use?"],
      ["Tu peux relire ma partie ?", "能帮我看看我那部分吗？", "Can you proofread my part?"],
    ],
  },
  presentation: {
    partner: ["听报告的老师", "Teacher listening to you"],
    goals: [
      ["介绍主题和结构", "Introduce the topic and outline"],
      ["用连接词过渡", "Move between points clearly"],
      ["应对听不懂或不会的问题", "Handle a hard question"],
    ],
    phrases: [
      ["Mon exposé porte sur…", "我的报告主题是……", "My presentation is about…"],
      ["Je vais d’abord parler de…, puis de…", "我先讲……，再讲……", "First I’ll cover…, then…"],
      ["C’est une bonne question. Je dirais que…", "这是个好问题。我认为……", "Good question. I’d say…"],
      ["Je n’ai pas la réponse, mais je peux chercher.", "我不知道答案，但我可以去查。", "I don’t know, but I can look it up."],
    ],
    questions: [
      ["Pourquoi avez-vous choisi ce sujet ?", "您为什么选这个题目？", "Why did you choose this topic?"],
      ["Quelles sont vos sources ?", "您的资料来源是什么？", "What are your sources?"],
      ["Vous pouvez donner un exemple ?", "能举个例子吗？", "Can you give an example?"],
    ],
  },
  internship: {
    partner: ["公司招聘负责人", "Recruiter"],
    goals: [
      ["说明时间和学校要求", "Give your dates and school requirements"],
      ["问具体做什么", "Ask about the tasks"],
      ["问津贴和实习协议", "Ask about pay and the agreement"],
    ],
    phrases: [
      ["Je cherche un stage de six mois à partir de mars.", "我找三月开始的六个月实习。", "I’m looking for a six-month internship from March."],
      ["Quelles seraient mes missions ?", "我具体做什么？", "What would my tasks be?"],
      ["Mon école a besoin d’une convention signée.", "学校需要签好的实习协议。", "My school needs a signed agreement."],
      ["Quel est le montant de la gratification ?", "实习津贴是多少？", "How much is the allowance?"],
    ],
    questions: [
      ["C’est un stage obligatoire ?", "是必修实习吗？", "Is it compulsory for your course?"],
      ["Vous connaissez notre secteur ?", "您了解我们这个行业吗？", "Do you know our field?"],
      ["Qui signe la convention dans votre école ?", "学校谁签协议？", "Who signs at your school?"],
    ],
    tip: ["实习必须有学校、公司和学生三方签的协议；超过 2 个月一般必须付最低津贴。", "Internships need an agreement signed by school, company and student. Above 2 months, a minimum allowance is generally due."],
    sources: [{ label: "economie.gouv.fr · accueil d’un stagiaire", url: "https://www.economie.gouv.fr/entreprises/gerer-ses-ressources-humaines-et-ses-salaries/accueil-dun-stagiaire-quelles-sont-vos" }],
  },
  student_job: {
    partner: ["店长", "Shop manager"],
    goals: [
      ["说明想找什么工作", "Say what job you want"],
      ["说清哪些时间能上班", "Give your availability"],
      ["问工资和合同", "Ask about pay and contract"],
    ],
    phrases: [
      ["Je cherche un travail à temps partiel.", "我在找兼职。", "I’m looking for part-time work."],
      ["Je suis disponible le soir et le week-end.", "我晚上和周末有空。", "I’m free evenings and weekends."],
      ["J’ai déjà travaillé dans un restaurant.", "我在餐厅工作过。", "I’ve worked in a restaurant before."],
      ["C’est quel type de contrat ?", "是什么合同？", "What kind of contract is it?"],
    ],
    questions: [
      ["Vous avez de l’expérience ?", "您有经验吗？", "Do you have experience?"],
      ["Vous pouvez commencer quand ?", "什么时候能开始？", "When can you start?"],
      ["Vous avez le droit de travailler combien d’heures ?", "您可以合法工作多少小时？", "How many hours may you work?"],
    ],
    tip: ["持学生居留的非欧盟学生一般每年最多工作 964 小时；开工前要有书面合同，别接受“先干着再说”。", "Non-EU students on a student permit may generally work up to 964 hours a year. Get a written contract before starting."],
    sources: [{ label: "service-public.gouv.fr · F2713", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2713" }],
  },
  coffee_chat: {
    partner: ["茶水间的同事", "Colleague at the coffee machine"],
    goals: [
      ["聊聊周末", "Talk about the weekend"],
      ["反问对方", "Ask back"],
      ["自然地回去工作", "Wrap up naturally"],
    ],
    phrases: [
      ["Rien de spécial, je me suis reposé(e). Et toi ?", "没什么特别的，休息了一下。你呢？", "Nothing special, I rested. And you?"],
      ["Il a fait un temps de chien !", "天气糟透了！", "The weather was awful!"],
      ["Tu pars en vacances cet été ?", "你夏天去度假吗？", "Are you going away this summer?"],
      ["Bon, j’y retourne. Bon courage !", "好，我回去干活了，加油！", "Right, back to it. Good luck!"],
    ],
    questions: [
      ["T’as fait quoi ce week-end ?", "周末干什么了？", "What did you do at the weekend?"],
      ["Tu t’y fais, au bureau ?", "在办公室适应了吗？", "Are you settling in?"],
      ["Tu viens au pot de départ de Marc ?", "Marc 的欢送酒会你去吗？", "Coming to Marc’s leaving drinks?"],
    ],
  },
  work_call: {
    partner: ["打来的客户", "A client calling"],
    goals: [
      ["礼貌地接起电话", "Answer politely"],
      ["说明同事不在", "Say your colleague is unavailable"],
      ["准确记下留言", "Take an accurate message"],
    ],
    phrases: [
      ["Je suis désolé(e), elle est en réunion.", "不好意思，她在开会。", "I’m sorry, she’s in a meeting."],
      ["C’est de la part de qui ?", "请问您是哪位？", "Who is calling, please?"],
      ["Vous voulez laisser un message ?", "您要留言吗？", "Would you like to leave a message?"],
      ["Vous pouvez m’épeler votre nom ?", "您的名字怎么拼？", "Could you spell your name?"],
    ],
    questions: [
      ["Elle est joignable à quelle heure ?", "她几点能接电话？", "When can I reach her?"],
      ["Vous pouvez noter mon numéro ?", "您能记一下我的号码吗？", "Can you take my number?"],
      ["C’est assez urgent, qui peut m’aider ?", "挺急的，谁能帮我？", "It’s urgent, who can help me?"],
    ],
  },
  ask_leave: {
    partner: ["你的主管", "Your manager"],
    goals: [
      ["说清请假的日期", "Give your dates"],
      ["解释原因（点到为止）", "Give a brief reason"],
      ["说明工作怎么交接", "Explain the handover"],
    ],
    phrases: [
      ["Je voudrais poser une semaine de congés en février.", "我想二月请一周假。", "I’d like to take a week off in February."],
      ["C’est pour le Nouvel An chinois, je rentre voir ma famille.", "是春节，我要回去看家人。", "It’s for Chinese New Year, I’m visiting family."],
      ["J’aurai terminé le dossier avant de partir.", "走之前我会把手上的事做完。", "I’ll finish the file before I leave."],
      ["Je suis malade, je ne peux pas venir aujourd’hui.", "我生病了，今天来不了。", "I’m ill, I can’t come in today."],
    ],
    questions: [
      ["Quelles dates exactement ?", "具体哪几天？", "Which dates exactly?"],
      ["Qui prend le relais ?", "谁来接手？", "Who will take over?"],
      ["Vous avez un arrêt de travail ?", "您有病假单吗？", "Do you have a sick note?"],
    ],
  },
  salary: {
    partner: ["你的主管", "Your manager"],
    goals: [
      ["说出明确的要求", "State a clear request"],
      ["用成绩来支撑", "Back it with results"],
      ["商量别的方案或时间", "Explore alternatives or a date"],
    ],
    phrases: [
      ["J’aimerais faire le point sur mon salaire.", "我想谈谈我的工资。", "I’d like to discuss my salary."],
      ["Cette année, j’ai pris en charge deux projets.", "今年我负责了两个项目。", "I took charge of two projects this year."],
      ["Je pensais à une augmentation de cinq pour cent.", "我想的是涨 5%。", "I was thinking of a five percent rise."],
      ["Si ce n’est pas possible maintenant, on peut en reparler quand ?", "现在不行的话，什么时候再谈？", "If not now, when can we revisit it?"],
    ],
    questions: [
      ["Vous vous basez sur quoi ?", "您的依据是什么？", "What are you basing that on?"],
      ["C’est brut ou net ?", "税前还是税后？", "Gross or net?"],
      ["Le télétravail vous intéresserait ?", "您对远程办公感兴趣吗？", "Would working from home interest you?"],
    ],
  },
  strike_transport: {
    partner: ["车站客服", "Station staff"],
    goals: [
      ["问哪些车还开", "Ask what is still running"],
      ["找到替代路线", "Find another way"],
      ["问车票能不能改或退", "Ask about changing or refunding"],
    ],
    phrases: [
      ["Est-ce que mon train circule ?", "我的车还开吗？", "Is my train running?"],
      ["Le prochain est à quelle heure ?", "下一班几点？", "When is the next one?"],
      ["Il y a un bus de remplacement ?", "有替代巴士吗？", "Is there a replacement bus?"],
      ["Je peux échanger mon billet sans frais ?", "可以免费改签吗？", "Can I change my ticket free of charge?"],
    ],
    questions: [
      ["Vous devez arriver à quelle heure ?", "您几点必须到？", "When do you need to be there?"],
      ["Vous pouvez partir demain ?", "您可以明天走吗？", "Could you leave tomorrow?"],
      ["Vous avez regardé l’application ?", "您看过 App 了吗？", "Have you checked the app?"],
    ],
    tip: ["罢工一般会提前通知。前一天晚上看交通公司 App 的班次；上班或考试受影响，尽早写信说明。", "Strikes are normally announced in advance. Check the operator’s app the evening before, and warn your school or work early."],
  },
  strike_talk: {
    partner: ["骑车上班的同事", "Colleague who cycles to work"],
    goals: [
      ["问清为什么罢工", "Ask why they are striking"],
      ["说出看法并留有余地", "Give a nuanced view"],
      ["和你家乡比较一下", "Compare with your home country"],
    ],
    phrases: [
      ["C’est pour quelle raison, cette fois ?", "这次是为什么？", "What is it about this time?"],
      ["Je comprends leurs revendications, mais c’est compliqué pour moi.", "我理解他们的诉求，但对我来说很不方便。", "I understand their demands, but it’s hard for me."],
      ["Chez moi, c’est beaucoup plus rare.", "在我们那儿少见得多。", "It’s much rarer where I’m from."],
      ["Je n’ai pas vraiment d’avis là-dessus.", "这事我没什么看法。", "I don’t really have a view on that."],
    ],
    questions: [
      ["Ça te gêne pour venir ?", "影响你来上班吗？", "Does it affect your commute?"],
      ["Il y a des grèves dans ton pays ?", "你们国家有罢工吗？", "Are there strikes in your country?"],
      ["Tu ferais grève, toi ?", "你会罢工吗？", "Would you go on strike?"],
    ],
    tip: ["问“为什么罢工”比直接评价更容易聊下去；不想表态也完全可以。", "Asking why works better than judging. You can always decline to give an opinion."],
  },
  demo_street: {
    partner: ["维持秩序的警察", "Police officer directing people"],
    goals: [
      ["说清你要去哪", "Say where you need to go"],
      ["问怎么绕路", "Ask for a detour"],
      ["问什么时候恢复通行", "Ask when it reopens"],
    ],
    phrases: [
      ["J’habite juste derrière, comment je peux passer ?", "我就住后面，怎么过去？", "I live just behind, how can I get through?"],
      ["Il faut faire le tour par où ?", "要从哪边绕？", "Which way round should I go?"],
      ["Ça va durer jusqu’à quelle heure ?", "会持续到几点？", "How long will it last?"],
      ["Quelle station de métro est ouverte ?", "哪个地铁站开着？", "Which metro station is open?"],
    ],
    questions: [
      ["Vous allez où exactement ?", "您具体去哪？", "Where are you going exactly?"],
      ["Vous avez un justificatif de domicile ?", "您有住址证明吗？", "Do you have proof of address?"],
      ["Vous êtes à pied ?", "您是步行吗？", "Are you on foot?"],
    ],
    tip: ["碰到游行先看地铁是否关站，绕开队伍两头；气氛紧张时尽快离开。", "Check which stations are closed and avoid the ends of the march. If it gets tense, leave early."],
  },
  demo_join: {
    partner: ["发传单的游行者", "Demonstrator handing out leaflets"],
    goals: [
      ["问他们要什么", "Ask what they want"],
      ["弄懂一句口号", "Understand a slogan"],
      ["礼貌地参与或拒绝", "Join in or decline politely"],
    ],
    phrases: [
      ["Vous manifestez pour quoi ?", "你们为什么游行？", "What are you demonstrating for?"],
      ["Ça veut dire quoi, ce slogan ?", "这句口号是什么意思？", "What does that slogan mean?"],
      ["C’est intéressant, mais je préfère ne pas signer.", "挺有意思，不过我不想签名。", "Interesting, but I’d rather not sign."],
      ["Bon courage à vous !", "加油！", "Good luck to you!"],
    ],
    questions: [
      ["Tu habites le quartier ?", "你住这附近吗？", "Do you live round here?"],
      ["Tu veux signer la pétition ?", "要签请愿书吗？", "Will you sign the petition?"],
      ["Tu veux marcher un peu avec nous ?", "要跟我们走一段吗？", "Want to walk with us a bit?"],
    ],
  },
  apero: {
    partner: ["请客的朋友", "The friend hosting"],
    goals: [
      ["选喝的，不喝酒也说得自然", "Choose a drink, or skip alcohol naturally"],
      ["举杯、聊起来", "Toast and chat"],
      ["适时告辞", "Leave at the right moment"],
    ],
    phrases: [
      ["Un jus, s’il te plaît, je ne bois pas d’alcool.", "来杯果汁吧，我不喝酒。", "Juice please, I don’t drink alcohol."],
      ["J’ai apporté des chips et du fromage.", "我带了薯片和奶酪。", "I brought crisps and cheese."],
      ["À la tienne !", "干杯！", "Cheers!"],
      ["Je vais y aller, je me lève tôt demain.", "我先走了，明天要早起。", "I should go, I’m up early tomorrow."],
    ],
    questions: [
      ["Tu veux goûter ?", "想尝尝吗？", "Want to try it?"],
      ["Tu restes manger ?", "留下来吃饭吗？", "Will you stay for dinner?"],
      ["On t’a déjà appris à trinquer ?", "有人教过你怎么碰杯吗？", "Has anyone shown you how to toast?"],
    ],
    tip: ["碰杯时看着对方的眼睛；带点小吃或饮料去就很得体。", "Look people in the eye when you toast. Bringing a snack or drink is always fine."],
  },
  dinner_guest: {
    partner: ["请客的主人", "Your host"],
    goals: [
      ["进门时得体地寒暄", "Greet your hosts well"],
      ["应对添菜和没吃过的菜", "Handle seconds and new dishes"],
      ["道谢和告别", "Say thank you and goodbye"],
    ],
    phrases: [
      ["Merci pour l’invitation, ça sent très bon !", "谢谢邀请，好香啊！", "Thanks for inviting me, it smells great!"],
      ["Je veux bien un petit peu, merci.", "来一点点就好，谢谢。", "Just a little, thank you."],
      ["C’était délicieux, mais je n’ai plus faim.", "很好吃，但我吃饱了。", "It was delicious, but I’m full."],
      ["Je peux vous aider à débarrasser ?", "我帮您收拾桌子吧？", "Can I help clear the table?"],
    ],
    questions: [
      ["Vous mangez de tout ?", "您什么都吃吗？", "Do you eat everything?"],
      ["Vous reprendrez du fromage ?", "再来点奶酪吗？", "More cheese?"],
      ["Qu’est-ce qu’on mange chez vous pour les fêtes ?", "你们过节吃什么？", "What do you eat at celebrations?"],
    ],
    tip: ["常见做法是晚到十来分钟，带花、巧克力或甜点；有忌口最好提前告诉主人。", "Arriving about ten minutes late with flowers, chocolates or dessert is common. Tell your host about food restrictions beforehand."],
  },
  cheese_shop: {
    partner: ["奶酪和酒铺老板", "Cheese and wine merchant"],
    goals: [
      ["说清几个人、多少预算", "Give numbers and budget"],
      ["描述口味", "Describe the taste you like"],
      ["问怎么搭配和保存", "Ask about pairing and storage"],
    ],
    phrases: [
      ["C’est pour un plateau pour six personnes.", "要做一个六人份的奶酪拼盘。", "It’s for a cheeseboard for six."],
      ["Je préfère quelque chose de doux.", "我喜欢味道温和的。", "I prefer something mild."],
      ["Quel vin irait bien avec ?", "配什么酒好？", "Which wine would go with it?"],
      ["J’ai un budget de vingt euros.", "我的预算是 20 欧。", "My budget is twenty euros."],
    ],
    questions: [
      ["Vous aimez les fromages forts ?", "您喜欢味道重的吗？", "Do you like strong cheese?"],
      ["C’est pour manger ce soir ?", "今晚吃吗？", "Is it for tonight?"],
      ["Je vous fais goûter ?", "给您尝一点？", "Would you like a taste?"],
    ],
  },
  tu_vous: {
    partner: ["朋友的同事，刚认识", "A friend’s colleague you just met"],
    goals: [
      ["先用 vous 得体地开口", "Start politely with vous"],
      ["听懂或提出改用 tu", "Notice or suggest switching to tu"],
      ["说错时自然地纠正", "Fix a slip naturally"],
    ],
    phrases: [
      ["Enchanté(e), moi c’est…", "很高兴认识您，我叫……", "Nice to meet you, I’m…"],
      ["On peut se tutoyer, si vous voulez.", "如果您愿意，我们可以用“你”。", "We can say tu if you like."],
      ["Pardon, je vous ai tutoyé sans faire attention.", "不好意思，我不小心用了“你”。", "Sorry, I said tu without thinking."],
      ["On se fait la bise ou on se serre la main ?", "贴面还是握手？", "A kiss on the cheek or a handshake?"],
    ],
    questions: [
      ["Vous connaissez Paul depuis longtemps ?", "您认识 Paul 很久了吗？", "Have you known Paul long?"],
      ["On se tutoie ?", "我们用“你”吧？", "Shall we say tu?"],
      ["Chez vous, on se salue comment ?", "你们那儿怎么打招呼？", "How do people greet each other where you’re from?"],
    ],
    tip: ["拿不准就先用 vous，等对方提出再换。贴面不是义务，伸手握手就可以。", "If unsure, start with vous and wait for the other person to switch. The bise is optional: just offer your hand."],
  },
  complain: {
    partner: ["爱吐槽的朋友", "A friend who loves to grumble"],
    goals: [
      ["附和对方的抱怨", "Agree with the grumbling"],
      ["吐槽一件自己的事", "Add a complaint of your own"],
      ["用幽默收尾", "End with a joke"],
    ],
    phrases: [
      ["M’en parle pas !", "别提了！", "Tell me about it!"],
      ["C’est toujours pareil.", "老是这样。", "It’s always the same."],
      ["Franchement, ça me saoule.", "说真的，烦死了。", "Honestly, I’m fed up."],
      ["Bon, au moins, il y a du bon pain.", "好吧，至少面包好吃。", "Well, at least the bread is good."],
    ],
    questions: [
      ["Tu trouves pas qu’on se moque de nous ?", "你不觉得这太过分了吗？", "Don’t you think it’s a joke?"],
      ["Et toi, qu’est-ce qui t’énerve le plus ici ?", "你呢，在这儿最烦什么？", "What annoys you most here?"],
      ["C’est comme ça aussi chez toi ?", "你们那儿也这样吗？", "Is it like that where you’re from?"],
    ],
    tip: ["对天气、火车、行政发牢骚是常见的聊天方式，不一定是真的生气。这些说法只对熟人用。", "Grumbling about weather, trains and paperwork is often just small talk. Keep these phrases for friends."],
  },
  football: {
    partner: ["邻桌的球迷", "A fan at the next table"],
    goals: [
      ["说你支持谁", "Say who you support"],
      ["跟着场上反应", "React to the match"],
      ["赛后聊两句", "Chat after the game"],
    ],
    phrases: [
      ["Je suis pour les bleus, évidemment !", "当然支持蓝队！", "I’m for the blues, of course!"],
      ["Il y avait faute, non ?", "那是犯规吧？", "That was a foul, wasn’t it?"],
      ["Quel but !", "好球！", "What a goal!"],
      ["Je n’y connais rien, tu m’expliques ?", "我完全不懂，你给我讲讲？", "I know nothing about it, can you explain?"],
    ],
    questions: [
      ["Tu regardes souvent le foot ?", "你常看球吗？", "Do you often watch football?"],
      ["Tu paries sur quel score ?", "你猜比分多少？", "What score do you predict?"],
      ["C’est quoi, le sport préféré chez toi ?", "你们那儿最喜欢什么运动？", "What’s the favourite sport back home?"],
    ],
  },
  christmas_market: {
    partner: ["圣诞市场摊主", "Stallholder"],
    goals: [
      ["点热饮或小吃", "Order a hot drink or snack"],
      ["挑一份礼物", "Choose a gift"],
      ["聊聊各自怎么过节", "Chat about celebrations"],
    ],
    phrases: [
      ["Un vin chaud, s’il vous plaît. Et un jus de pomme chaud.", "一杯热红酒，再来一杯热苹果汁。", "A mulled wine, please, and a hot apple juice."],
      ["C’est fait à la main ?", "是手工做的吗？", "Is it handmade?"],
      ["C’est pour offrir.", "是送人的。", "It’s a gift."],
      ["Joyeuses fêtes !", "节日快乐！", "Happy holidays!"],
    ],
    questions: [
      ["Je vous fais un paquet cadeau ?", "要礼品包装吗？", "Shall I gift-wrap it?"],
      ["C’est pour offrir à qui ?", "送给谁的？", "Who is it for?"],
      ["Vous faites quoi pour les fêtes ?", "过节您做什么？", "What are your plans for the holidays?"],
    ],
  },
  galette: {
    partner: ["分饼的同事", "Colleague sharing the galette"],
    goals: [
      ["问清游戏规则", "Ask how it works"],
      ["吃到或没吃到豆子时反应", "React to finding the fève or not"],
      ["介绍你家乡的一个传统", "Share a tradition of yours"],
    ],
    phrases: [
      ["Comment ça marche, cette tradition ?", "这个传统是怎么玩的？", "How does this tradition work?"],
      ["J’ai la fève !", "我吃到小瓷豆了！", "I’ve got the charm!"],
      ["Je choisis ma reine.", "我来选我的王后。", "I choose my queen."],
      ["Chez nous, on cache une pièce dans les raviolis.", "我们那儿把硬币包在饺子里。", "Back home we hide a coin in dumplings."],
    ],
    questions: [
      ["Tu préfères la frangipane ou la brioche ?", "你喜欢杏仁馅的还是奶油面包的？", "Almond or brioche?"],
      ["Tu as déjà eu la fève ?", "你吃到过小瓷豆吗？", "Have you ever found the charm?"],
      ["Il y a une tradition comme ça chez toi ?", "你们那儿有类似的传统吗？", "Do you have a tradition like this?"],
    ],
    tip: ["国王饼一月到处都有。吃的时候小心，别咬到里面的小瓷豆。", "You will find it everywhere in January. Watch your teeth: the charm is hard."],
  },
  sales: {
    partner: ["忙碌的店员", "Busy shop assistant"],
    goals: [
      ["确认折后价", "Check the discounted price"],
      ["找尺码或替代款", "Find a size or alternative"],
      ["问打折品能不能退", "Ask about returns"],
    ],
    phrases: [
      ["La réduction est déjà comprise ?", "这个价已经打过折了吗？", "Is the discount included?"],
      ["Vous l’avez en trente-huit ?", "有 38 码吗？", "Do you have it in a 38?"],
      ["Il va y avoir une deuxième démarque ?", "之后还会再降价吗？", "Will there be further reductions?"],
      ["Les articles soldés sont repris ou échangés ?", "打折商品可以退换吗？", "Can sale items be returned or exchanged?"],
    ],
    questions: [
      ["Vous voulez l’essayer ?", "您要试一下吗？", "Would you like to try it on?"],
      ["Vous l’avez trouvé dans quel rayon ?", "您在哪个区拿的？", "Which section was it in?"],
      ["Je vous le mets de côté ?", "要帮您留着吗？", "Shall I put it aside for you?"],
    ],
    tip: ["冬季打折一般从一月初开始，为期 4 周：2027 年大部分地区是 1 月 6 日到 2 月 2 日，个别省份不同。", "Winter sales generally last 4 weeks from early January: 6 January to 2 February 2027 in most areas, with local exceptions."],
    sources: [{ label: "economie.gouv.fr · soldes d’hiver 2027", url: "https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/les-dates-des-soldes-dhiver-en-2027" }],
  },
  music_day: {
    partner: ["一起听歌的陌生人", "A stranger enjoying the music"],
    goals: [
      ["聊聊正在演的音乐", "Talk about the music"],
      ["说你喜欢听什么", "Say what you listen to"],
      ["约着去下一处", "Agree on where to go next"],
    ],
    phrases: [
      ["J’adore l’ambiance !", "这气氛太棒了！", "I love the atmosphere!"],
      ["Moi, j’écoute plutôt du rap.", "我平时更多听说唱。", "I listen more to rap."],
      ["Il y a d’autres concerts dans le coin ?", "附近还有别的演出吗？", "Any other concerts nearby?"],
      ["On va voir ce qu’ils jouent là-bas ?", "去看看那边在演什么？", "Shall we see what they’re playing over there?"],
    ],
    questions: [
      ["Tu joues d’un instrument ?", "你会乐器吗？", "Do you play an instrument?"],
      ["Tu écoutes de la musique française ?", "你听法语歌吗？", "Do you listen to French music?"],
      ["Tu es là avec des amis ?", "你和朋友一起来的吗？", "Are you here with friends?"],
    ],
    tip: ["每年 6 月 21 日，全法国街头都有免费演出。", "Free concerts take over streets all over France every 21 June."],
  },
  bastille_day: {
    partner: ["约你出门的朋友", "A friend making plans"],
    goals: [
      ["问晚上怎么安排", "Ask about the plan"],
      ["说好时间和集合地点", "Agree on time and place"],
      ["问问国庆的习俗", "Ask about the traditions"],
    ],
    phrases: [
      ["C’est à quelle heure, le feu d’artifice ?", "烟花几点开始？", "What time are the fireworks?"],
      ["On se retrouve où ?", "在哪儿碰头？", "Where shall we meet?"],
      ["C’est quoi, le bal des pompiers ?", "“消防员舞会”是什么？", "What’s the firefighters’ ball?"],
      ["J’apporte de quoi pique-niquer.", "我带野餐的东西。", "I’ll bring picnic food."],
    ],
    questions: [
      ["Tu as déjà vu le défilé ?", "你看过阅兵吗？", "Have you seen the parade?"],
      ["Tu préfères y aller tôt ?", "你想早点去吗？", "Would you rather go early?"],
      ["C’est quand, la fête nationale chez toi ?", "你们的国庆是哪天？", "When is your national day?"],
    ],
  },
  flea_market: {
    partner: ["旧货摊主", "Flea market seller"],
    goals: [
      ["问东西的来历", "Ask about an object"],
      ["讲价", "Bargain"],
      ["确认能不能用", "Check it works"],
    ],
    phrases: [
      ["Elle date de quand, cette lampe ?", "这盏灯是什么年代的？", "How old is this lamp?"],
      ["Vous me la faites à quinze ?", "15 欧卖给我行吗？", "Would you take fifteen?"],
      ["Elle fonctionne encore ?", "还能用吗？", "Does it still work?"],
      ["Et si je prends les deux ?", "我两个都要呢？", "What if I take both?"],
    ],
    questions: [
      ["Vous collectionnez ?", "您搞收藏吗？", "Are you a collector?"],
      ["C’est pour décorer ou pour utiliser ?", "是摆着还是用？", "For decoration or for use?"],
      ["Vous avez l’appoint ?", "您有正好的零钱吗？", "Do you have the exact change?"],
    ],
  },
} satisfies Record<string, Prep>;
