import type { Line, PrepTopic } from "./prep";

/** Key words of each scene, and what a learner may type to find it. */
export const sceneWords: Record<PrepTopic, { words: readonly Line[]; search: string }> = {
  daily: {
    words: [
      ["une anecdote", "小趣事", "a story"],
      ["avoir envie de", "想要", "to feel like"],
      ["d’habitude", "平时", "usually"],
      ["prévu", "计划好的", "planned"],
      ["ça dépend", "看情况", "it depends"],
    ],
    search: "聊天 闲聊",
  },
  clarify: {
    words: [
      ["répéter", "重复", "to repeat"],
      ["lentement", "慢慢地", "slowly"],
      ["épeler", "拼写", "to spell"],
      ["reformuler", "换个说法", "to rephrase"],
      ["ça veut dire quoi", "这是什么意思", "what does it mean"],
    ],
    search: "听不懂 没听懂 comprendre 慢一点",
  },
  bakery: {
    words: [
      ["une baguette tradition", "传统法棍", "a traditional baguette"],
      ["bien cuit", "烤得焦一点", "well baked"],
      ["une viennoiserie", "酥皮甜点", "a pastry"],
      ["une part", "一份", "a slice"],
      ["l’appoint", "正好的零钱", "exact change"],
    ],
    search: "面包 可颂 蛋糕 boulangerie croissant",
  },
  cafe: {
    words: [
      ["un allongé", "淡咖啡", "a long coffee"],
      ["une noisette", "加少许奶的浓缩", "espresso with a dash of milk"],
      ["sur place", "堂食", "to have here"],
      ["à emporter", "带走", "to take away"],
      ["au comptoir", "在吧台", "at the counter"],
    ],
    search: "咖啡 奶茶 café",
  },
  restaurant: {
    words: [
      ["l’addition", "账单", "the bill"],
      ["le plat du jour", "今日主菜", "today’s special"],
      ["une carafe d’eau", "免费自来水一壶", "a jug of tap water"],
      ["saignant", "三分熟", "rare"],
      ["à point", "五分到七分熟", "medium"],
    ],
    search: "吃饭 餐厅 点菜 menu",
  },
  restaurant_booking: {
    words: [
      ["une réservation", "预订", "a booking"],
      ["complet", "满座", "fully booked"],
      ["une allergie", "过敏", "an allergy"],
      ["en terrasse", "在露台", "on the terrace"],
      ["un acompte", "订金", "a deposit"],
    ],
    search: "订餐 素食 清真 végétarien halal booking",
  },
  market: {
    words: [
      ["une livre", "半公斤", "half a kilo"],
      ["une botte", "一把（菜）", "a bunch"],
      ["mûr", "熟的", "ripe"],
      ["de saison", "当季的", "in season"],
      ["un étal", "摊位", "a stall"],
    ],
    search: "买菜 水果 蔬菜 marché légumes",
  },
  delivery_problem: {
    words: [
      ["une commande", "订单", "an order"],
      ["le livreur", "送餐员", "the delivery rider"],
      ["il manque…", "少了……", "… is missing"],
      ["froid", "凉的", "cold"],
      ["un remboursement", "退款", "a refund"],
    ],
    search: "点餐 uber eats deliveroo livraison",
  },
  supermarket: {
    words: [
      ["un rayon", "货架区", "an aisle"],
      ["la caisse", "收银台", "the till"],
      ["un ticket de caisse", "小票", "a receipt"],
      ["en promotion", "促销", "on offer"],
      ["périmé", "过期的", "out of date"],
    ],
    search: "超市 收银 carrefour monoprix courses",
  },
  shopping: {
    words: [
      ["la taille", "尺码", "the size"],
      ["une cabine", "试衣间", "a fitting room"],
      ["serré", "紧的", "tight"],
      ["large", "宽松的", "loose"],
      ["essayer", "试穿", "to try on"],
    ],
    search: "买衣服 鞋 vêtements",
  },
  return_item: {
    words: [
      ["un échange", "换货", "an exchange"],
      ["un remboursement", "退款", "a refund"],
      ["un avoir", "代金券", "a credit note"],
      ["le ticket de caisse", "小票", "the receipt"],
      ["la garantie", "保修", "the warranty"],
    ],
    search: "退货 换货 退款 remboursement",
  },
  second_hand: {
    words: [
      ["d’occasion", "二手的", "second-hand"],
      ["une annonce", "广告/帖子", "a listing"],
      ["une rayure", "划痕", "a scratch"],
      ["négocier", "讲价", "to negotiate"],
      ["un défaut", "瑕疵", "a defect"],
    ],
    search: "二手 leboncoin vinted 家具 砍价 meuble",
  },
  hairdresser: {
    words: [
      ["une coupe", "剪发", "a haircut"],
      ["les pointes", "发尾", "the ends"],
      ["la frange", "刘海", "the fringe"],
      ["un dégradé", "渐变/层次", "a fade or layers"],
      ["la tondeuse", "推子", "clippers"],
    ],
    search: "剪头发 发型 coiffeur salon",
  },
  gym: {
    words: [
      ["un abonnement", "会员/订阅", "a membership"],
      ["sans engagement", "无合约", "no commitment"],
      ["résilier", "解约", "to cancel"],
      ["les frais d’inscription", "报名费", "joining fee"],
      ["un cours collectif", "团课", "a group class"],
    ],
    search: "健身 运动 basic fit sport",
  },
  library: {
    words: [
      ["emprunter", "借入", "to borrow"],
      ["rendre", "归还", "to return"],
      ["prolonger", "续借", "to renew"],
      ["un roman", "小说", "a novel"],
      ["un justificatif de domicile", "住址证明", "proof of address"],
    ],
    search: "图书馆 借书 bibliothèque médiathèque",
  },
  transport: {
    words: [
      ["un aller simple", "单程票", "a single"],
      ["un aller-retour", "往返票", "a return"],
      ["le quai", "站台", "the platform"],
      ["une correspondance", "换乘", "a connection"],
      ["une place assise", "座位", "a seat"],
    ],
    search: "买票 火车 sncf tgv billet train",
  },
  navigo: {
    words: [
      ["un abonnement", "定期票", "a pass"],
      ["recharger", "充值", "to top up"],
      ["valider", "刷卡", "to tap in"],
      ["un tarif réduit", "优惠价", "a reduced fare"],
      ["une zone", "区域", "a zone"],
    ],
    search: "地铁 公交 metro rer bus navigo imagine r 月票 交通卡",
  },
  travel: {
    words: [
      ["tout droit", "一直走", "straight on"],
      ["au coin", "在拐角", "on the corner"],
      ["traverser", "穿过", "to cross"],
      ["à côté de", "在……旁边", "next to"],
      ["se perdre", "迷路", "to get lost"],
    ],
    search: "迷路 地图 chemin",
  },
  ticket_check: {
    words: [
      ["un contrôle", "检查", "an inspection"],
      ["une amende", "罚款", "a fine"],
      ["en règle", "合规的", "in order"],
      ["un procès-verbal", "违章单", "a penalty notice"],
      ["contester", "提出异议", "to contest"],
    ],
    search: "逃票 罚款 contrôleur amende métro",
  },
  taxi: {
    words: [
      ["une course", "一趟车", "a ride"],
      ["le compteur", "计价器", "the meter"],
      ["un embouteillage", "堵车", "a traffic jam"],
      ["déposer", "放下（乘客）", "to drop off"],
      ["le coffre", "后备箱", "the boot"],
    ],
    search: "出租车 uber vtc 打的",
  },
  train_refund: {
    words: [
      ["un retard", "晚点", "a delay"],
      ["supprimé", "取消的", "cancelled"],
      ["une indemnisation", "赔偿", "compensation"],
      ["échanger", "改签", "to exchange"],
      ["un justificatif de retard", "晚点证明", "proof of delay"],
    ],
    search: "晚点 退票 火车 sncf retard",
  },
  carpool: {
    words: [
      ["le covoiturage", "拼车", "carpooling"],
      ["un trajet", "路程", "a trip"],
      ["une aire d’autoroute", "高速服务区", "a motorway rest area"],
      ["le péage", "收费站", "the toll"],
      ["déposer", "放下", "to drop off"],
    ],
    search: "顺风车 blablacar covoiturage",
  },
  hotel: {
    words: [
      ["une réservation", "预订", "a booking"],
      ["le petit-déjeuner", "早餐", "breakfast"],
      ["la clé", "钥匙/房卡", "the key"],
      ["l’étage", "楼层", "the floor"],
      ["régler", "结账", "to settle the bill"],
    ],
    search: "酒店 住宿 旅馆 hôtel",
  },
  luggage_lost: {
    words: [
      ["le tapis à bagages", "行李传送带", "the baggage belt"],
      ["une étiquette", "标签", "a tag"],
      ["une valise", "行李箱", "a suitcase"],
      ["une réclamation", "书面投诉", "a claim"],
      ["livrer", "送达", "to deliver"],
    ],
    search: "机场 飞机 aéroport bagage avion",
  },
  renting: {
    words: [
      ["le loyer", "房租", "the rent"],
      ["un garant", "担保人", "a guarantor"],
      ["les charges", "杂费", "service charges"],
      ["un bail", "租约", "a lease"],
      ["la caution", "押金", "the deposit"],
    ],
    search: "看房 公寓 appartement studio visale 中介",
  },
  flatshare: {
    words: [
      ["une colocation", "合租", "a flatshare"],
      ["le loyer", "房租", "the rent"],
      ["les charges comprises", "包杂费", "bills included"],
      ["le ménage", "打扫", "the cleaning"],
      ["les parties communes", "公共区域", "shared areas"],
    ],
    search: "合租 室友 coloc colocation 找房",
  },
  edl: {
    words: [
      ["l’état des lieux", "房屋状况检查", "the inventory"],
      ["une rayure", "划痕", "a scratch"],
      ["une tache", "污渍", "a stain"],
      ["un compteur", "水电表", "a meter"],
      ["signer", "签字", "to sign"],
    ],
    search: "验房 入住 搬家 état des lieux",
  },
  lease_end: {
    words: [
      ["le préavis", "通知期", "notice period"],
      ["un congé", "退租通知", "notice to leave"],
      ["une lettre recommandée", "挂号信", "registered letter"],
      ["meublé", "带家具的", "furnished"],
      ["l’état des lieux de sortie", "退房检查", "exit inspection"],
    ],
    search: "退租 搬家 préavis 解约 déménagement",
  },
  deposit: {
    words: [
      ["le dépôt de garantie", "押金", "the deposit"],
      ["une retenue", "扣款", "a deduction"],
      ["un justificatif", "凭证", "proof"],
      ["restituer", "退还", "to return"],
      ["un délai", "期限", "a time limit"],
    ],
    search: "押金 caution 退租 房东",
  },
  repair: {
    words: [
      ["une panne", "故障", "a breakdown"],
      ["une fuite", "漏水", "a leak"],
      ["le chauffage", "暖气", "the heating"],
      ["un plombier", "水管工", "a plumber"],
      ["en urgence", "紧急", "urgently"],
    ],
    search: "暖气 坏了 维修 房东 propriétaire chauffage",
  },
  neighbour_noise: {
    words: [
      ["le bruit", "噪音", "noise"],
      ["déranger", "打扰", "to disturb"],
      ["baisser le son", "调低音量", "to turn down the sound"],
      ["le palier", "楼梯口", "the landing"],
      ["un voisin", "邻居", "a neighbour"],
    ],
    search: "噪音 扰民 bruit voisin 吵",
  },
  water_leak: {
    words: [
      ["une fuite", "漏水", "a leak"],
      ["le plafond", "天花板", "the ceiling"],
      ["couper l’eau", "关水", "to turn off the water"],
      ["un dégât des eaux", "水损", "water damage"],
      ["un plombier", "水管工", "a plumber"],
    ],
    search: "漏水 水管 dégât des eaux fuite plombier 保险",
  },
  locksmith: {
    words: [
      ["un serrurier", "锁匠", "a locksmith"],
      ["une serrure", "锁", "a lock"],
      ["claquer", "“砰”地关上", "to slam"],
      ["un devis", "报价单", "a quote"],
      ["le déplacement", "上门费", "call-out fee"],
    ],
    search: "钥匙 锁 serrurier clé 开锁",
  },
  residence: {
    words: [
      ["un titre de séjour", "居留证", "a residence permit"],
      ["un récépissé", "临时收据", "a receipt"],
      ["une convocation", "约见通知", "an appointment letter"],
      ["la préfecture", "省府", "the prefecture"],
      ["expirer", "到期", "to expire"],
    ],
    search: "居留 签证 préfecture anef visa vls-ts 移民局",
  },
  caf: {
    words: [
      ["une allocation", "补助", "a benefit"],
      ["l’APL", "住房补助", "housing benefit"],
      ["un dossier", "申请材料", "a file"],
      ["un justificatif", "证明材料", "supporting document"],
      ["un allocataire", "领取人", "a claimant"],
    ],
    search: "房补 apl 补助 caf logement",
  },
  ameli: {
    words: [
      ["la carte Vitale", "医保卡", "the health card"],
      ["une feuille de soins", "就诊报销单", "a treatment form"],
      ["un remboursement", "报销", "a refund"],
      ["une mutuelle", "补充医保", "top-up insurance"],
      ["le numéro de sécu", "社保号", "social security number"],
    ],
    search: "社保 医保 cpam carte vitale 报销 sécurité sociale",
  },
  tax: {
    words: [
      ["une déclaration de revenus", "报税", "a tax return"],
      ["un numéro fiscal", "税号", "a tax number"],
      ["un avis d’impôt", "税单", "a tax notice"],
      ["une case", "（表格的）格子", "a box"],
      ["un revenu", "收入", "income"],
    ],
    search: "税 报税 impôts 退税",
  },
  bank_card: {
    words: [
      ["un compte courant", "活期账户", "a current account"],
      ["un RIB", "银行账户信息单", "bank details"],
      ["les frais", "费用", "fees"],
      ["un découvert", "透支", "an overdraft"],
      ["un conseiller", "顾问", "an adviser"],
    ],
    search: "开户 银行 RIB banque compte",
  },
  bank_transfer: {
    words: [
      ["un virement", "转账", "a transfer"],
      ["le bénéficiaire", "收款人", "the payee"],
      ["un IBAN", "国际账号", "an IBAN"],
      ["le montant", "金额", "the amount"],
      ["instantané", "即时的", "instant"],
    ],
    search: "汇款 iban virement",
  },
  card_blocked: {
    words: [
      ["faire opposition", "挂失/冻结", "to block a card"],
      ["un débit", "扣款", "a debit"],
      ["une fraude", "欺诈", "fraud"],
      ["contester", "提出异议", "to dispute"],
      ["un plafond", "限额", "a limit"],
    ],
    search: "盗刷 挂失 诈骗 opposition fraude arnaque 丢卡",
  },
  insurance: {
    words: [
      ["une attestation", "证明", "a certificate"],
      ["la franchise", "自付额", "the excess"],
      ["un sinistre", "出险", "a claim event"],
      ["couvrir", "承保", "to cover"],
      ["le vol", "盗窃", "theft"],
    ],
    search: "保险 assurance habitation attestation",
  },
  phone_plan: {
    words: [
      ["un forfait", "套餐", "a plan"],
      ["sans engagement", "无合约", "no commitment"],
      ["une carte SIM", "SIM 卡", "a SIM card"],
      ["les données", "流量", "data"],
      ["garder son numéro", "保留号码", "to keep one’s number"],
    ],
    search: "电话卡 流量 手机 forfait sim free orange",
  },
  internet_box: {
    words: [
      ["la box", "路由器/光猫", "the router"],
      ["une panne", "故障", "an outage"],
      ["un voyant", "指示灯", "an indicator light"],
      ["brancher", "插上", "to plug in"],
      ["la fibre", "光纤", "fibre"],
    ],
    search: "网络 wifi 宽带 fibre 断网 orange free sfr",
  },
  phone_cancel: {
    words: [
      ["résilier", "解约", "to cancel"],
      ["l’engagement", "合约期", "the commitment"],
      ["des frais de résiliation", "解约费", "cancellation fees"],
      ["une confirmation", "确认", "a confirmation"],
      ["le prélèvement", "自动扣款", "direct debit"],
    ],
    search: "退订 解约 套餐 résiliation",
  },
  post: {
    words: [
      ["un colis", "包裹", "a parcel"],
      ["un timbre", "邮票", "a stamp"],
      ["une lettre recommandée", "挂号信", "a registered letter"],
      ["l’expéditeur", "寄件人", "the sender"],
      ["peser", "称重", "to weigh"],
    ],
    search: "寄信 快递 挂号信 la poste colissimo",
  },
  parcel: {
    words: [
      ["un avis de passage", "未投递通知", "a missed delivery slip"],
      ["un point relais", "代收点", "a pick-up point"],
      ["un code de retrait", "取件码", "a collection code"],
      ["une pièce d’identité", "身份证件", "ID"],
      ["livrer", "投递", "to deliver"],
    ],
    search: "快递 包裹 取件 point relais mondial relay",
  },
  customer_service: {
    words: [
      ["une réclamation", "投诉", "a complaint"],
      ["un numéro de client", "客户号", "a customer number"],
      ["une facture", "账单", "a bill"],
      ["patienter", "稍等", "to hold"],
      ["résoudre", "解决", "to solve"],
    ],
    search: "客服 投诉 退款",
  },
  doctor: {
    words: [
      ["un rendez-vous", "预约", "an appointment"],
      ["un créneau", "空档时间", "a slot"],
      ["un généraliste", "全科医生", "a GP"],
      ["le médecin traitant", "主治家庭医生", "your registered doctor"],
      ["annuler", "取消", "to cancel"],
    ],
    search: "医生 看病 doctolib médecin",
  },
  symptoms: {
    words: [
      ["la fièvre", "发烧", "a fever"],
      ["la toux", "咳嗽", "a cough"],
      ["avoir la nausée", "恶心", "to feel sick"],
      ["depuis hier", "从昨天起", "since yesterday"],
      ["une ordonnance", "处方", "a prescription"],
    ],
    search: "感冒 发烧 头疼 malade",
  },
  pharmacy: {
    words: [
      ["une ordonnance", "处方", "a prescription"],
      ["un comprimé", "药片", "a tablet"],
      ["un sirop", "糖浆", "a syrup"],
      ["une posologie", "用量", "the dosage"],
      ["générique", "仿制药", "generic"],
    ],
    search: "药 买药 感冒药 pharmacie 药店",
  },
  dentist: {
    words: [
      ["une carie", "蛀牙", "a cavity"],
      ["une dent de sagesse", "智齿", "a wisdom tooth"],
      ["un détartrage", "洗牙", "a scale and polish"],
      ["une anesthésie", "麻醉", "an anaesthetic"],
      ["un devis", "报价单", "a quote"],
    ],
    search: "牙 牙疼 洗牙 dentiste dent",
  },
  optician: {
    words: [
      ["une monture", "镜框", "a frame"],
      ["des verres", "镜片", "lenses"],
      ["une ordonnance", "处方", "a prescription"],
      ["la vue", "视力", "eyesight"],
      ["le reste à charge", "自付部分", "what you pay yourself"],
    ],
    search: "眼镜 近视 opticien lunettes 隐形眼镜",
  },
  counselling: {
    words: [
      ["un psychologue", "心理咨询师", "a psychologist"],
      ["une séance", "一次咨询", "a session"],
      ["le stress", "压力", "stress"],
      ["confidentiel", "保密的", "confidential"],
      ["en visio", "视频方式", "by video"],
    ],
    search: "心理 压力 焦虑 抑郁 psy psychologue",
  },
  emergency_call: {
    words: [
      ["une ambulance", "救护车", "an ambulance"],
      ["inconscient", "失去意识的", "unconscious"],
      ["respirer", "呼吸", "to breathe"],
      ["saigner", "流血", "to bleed"],
      ["les pompiers", "消防急救", "the fire and rescue service"],
    ],
    search: "急救 救护车 15 112 samu urgence",
  },
  er_triage: {
    words: [
      ["les urgences", "急诊", "the emergency department"],
      ["une douleur", "疼痛", "a pain"],
      ["gonflé", "肿了", "swollen"],
      ["une radio", "X 光", "an X-ray"],
      ["un traitement", "正在用的药", "medication"],
    ],
    search: "急诊 医院 受伤 hôpital urgences 骨折",
  },
  report_theft: {
    words: [
      ["voler", "偷", "to steal"],
      ["porter plainte", "报案", "to file a complaint"],
      ["un récépissé", "回执", "a receipt"],
      ["un témoin", "证人", "a witness"],
      ["le commissariat", "警察局", "the police station"],
    ],
    search: "小偷 被偷 手机丢 警察 police vol plainte",
  },
  self_intro: {
    words: [
      ["je viens de…", "我来自……", "I come from…"],
      ["étudier", "学习", "to study"],
      ["un loisir", "爱好", "a hobby"],
      ["l’accent", "口音", "the accent"],
      ["enchanté", "幸会", "nice to meet you"],
    ],
    search: "认识 介绍 présentation",
  },
  party: {
    words: [
      ["une soirée", "聚会", "a party"],
      ["faire connaissance", "认识", "to get to know"],
      ["l’ambiance", "气氛", "the mood"],
      ["trinquer", "碰杯", "to clink glasses"],
      ["un verre", "一杯（酒）", "a drink"],
    ],
    search: "派对 soirée fête 搭话",
  },
  association: {
    words: [
      ["une association", "社团/协会", "a club"],
      ["une cotisation", "会费", "a membership fee"],
      ["débutant", "初学者", "beginner"],
      ["un bénévole", "志愿者", "a volunteer"],
      ["adhérer", "加入", "to join"],
    ],
    search: "社团 兴趣班 志愿者 asso bénévolat 运动",
  },
  neighbour_hello: {
    words: [
      ["emménager", "搬入", "to move in"],
      ["l’immeuble", "（住宅）楼", "the building"],
      ["le tri", "垃圾分类", "recycling"],
      ["le gardien", "门房", "the caretaker"],
      ["le quartier", "街区", "the neighbourhood"],
    ],
    search: "邻居 打招呼 bonjour voisins 垃圾",
  },
  meet_parents: {
    words: [
      ["enchanté", "幸会", "pleased to meet you"],
      ["accueillir", "接待", "to welcome"],
      ["un petit cadeau", "小礼物", "a small gift"],
      ["se resservir", "再添一份", "to have seconds"],
      ["manquer à", "让……想念", "to be missed by"],
    ],
    search: "家长 男朋友 女朋友 beaux-parents",
  },
  friends: {
    words: [
      ["quoi de neuf", "最近怎么样", "what’s new"],
      ["une série", "电视剧", "a series"],
      ["crevé", "累坏了", "worn out"],
      ["sympa", "不错的", "nice"],
      ["raconter", "讲述", "to tell"],
    ],
    search: "聊天 朋友 amis",
  },
  upset_friend: {
    words: [
      ["vexé", "不高兴的", "hurt"],
      ["en vouloir à", "生……的气", "to hold it against"],
      ["prévenir", "提前告诉", "to let know"],
      ["s’excuser", "道歉", "to apologise"],
      ["se rattraper", "弥补", "to make up for it"],
    ],
    search: "吵架 生气 道歉 dispute",
  },
  comfort_friend: {
    words: [
      ["déçu", "失望的", "disappointed"],
      ["le moral", "心情", "morale"],
      ["soutenir", "支持", "to support"],
      ["ça va aller", "会好的", "it’ll be all right"],
      ["se confier", "倾诉", "to open up"],
    ],
    search: "安慰 鼓励 难过 réconforter",
  },
  invite: {
    words: [
      ["ça te dit", "你想不想", "do you fancy"],
      ["libre", "有空的", "free"],
      ["se retrouver", "碰头", "to meet up"],
      ["plutôt", "更倾向", "rather"],
      ["partant", "愿意参加的", "up for it"],
    ],
    search: "约 出去玩 电影 sortie",
  },
  decline: {
    words: [
      ["dommage", "可惜", "what a shame"],
      ["déjà pris", "已经有安排", "already busy"],
      ["une autre fois", "下次", "another time"],
      ["une excuse", "理由", "an excuse"],
      ["c’est gentil", "你真好", "that’s kind"],
    ],
    search: "拒绝 没空 refuser",
  },
  dating: {
    words: [
      ["un rendez-vous", "约会", "a date"],
      ["plaire à", "被……喜欢", "to be liked by"],
      ["gêné", "尴尬的", "awkward"],
      ["partager l’addition", "AA 制", "to split the bill"],
      ["se revoir", "再见面", "to meet again"],
    ],
    search: "约会 恋爱 tinder rencard amour",
  },
  school_office: {
    words: [
      ["la scolarité", "教务处", "the registrar’s office"],
      ["un certificat de scolarité", "在读证明", "an enrolment certificate"],
      ["un relevé de notes", "成绩单", "a transcript"],
      ["s’inscrire", "注册", "to enrol"],
      ["un délai", "期限/等待时间", "a time frame"],
    ],
    search: "教务 注册 成绩单 certificat cvec université",
  },
  course: {
    words: [
      ["un semestre", "学期", "a semester"],
      ["un crédit", "学分", "a credit"],
      ["obligatoire", "必修的", "compulsory"],
      ["une option", "选修课", "an elective"],
      ["l’emploi du temps", "课表", "the timetable"],
    ],
    search: "选课 课表 学分 fac université",
  },
  teacher: {
    words: [
      ["un devoir", "作业", "an assignment"],
      ["un délai", "宽限/期限", "an extension"],
      ["une note", "分数", "a grade"],
      ["la consigne", "要求", "the instructions"],
      ["rattraper", "补（课）", "to catch up"],
    ],
    search: "老师 延期 作业 教授 prof",
  },
  group_project: {
    words: [
      ["se répartir", "分工", "to divide up"],
      ["une consigne", "要求", "instructions"],
      ["faire le point", "对进度", "to take stock"],
      ["une partie", "部分", "a part"],
      ["rendre", "交（作业）", "to hand in"],
    ],
    search: "小组 同学 组员 projet groupe",
  },
  presentation: {
    words: [
      ["un exposé", "课堂报告", "a presentation"],
      ["une diapo", "幻灯片", "a slide"],
      ["en conclusion", "最后总结", "in conclusion"],
      ["une source", "资料来源", "a source"],
      ["un plan", "提纲", "an outline"],
    ],
    search: "演讲 报告 答辩 ppt exposé soutenance oral",
  },
  interview: {
    words: [
      ["un parcours", "经历", "a background"],
      ["une compétence", "能力", "a skill"],
      ["un point fort", "优点", "a strength"],
      ["un poste", "职位", "a position"],
      ["motivé", "有动力的", "motivated"],
    ],
    search: "面试 求职 entretien embauche 找工作",
  },
  internship: {
    words: [
      ["un stage", "实习", "an internship"],
      ["une convention", "实习协议", "an agreement"],
      ["la gratification", "实习津贴", "the allowance"],
      ["une mission", "工作任务", "a task"],
      ["un tuteur", "带教人", "a supervisor"],
    ],
    search: "实习 stage convention 简历 cv",
  },
  student_job: {
    words: [
      ["un temps partiel", "兼职", "part-time"],
      ["un CDD", "定期合同", "a fixed-term contract"],
      ["un CDI", "长期合同", "a permanent contract"],
      ["une fiche de paie", "工资单", "a payslip"],
      ["disponible", "有空的", "available"],
    ],
    search: "打工 兼职 job étudiant 964 cv 简历 零工",
  },
  first_day: {
    words: [
      ["l’accueil", "前台", "reception"],
      ["un badge", "门卡", "a badge"],
      ["une équipe", "团队", "a team"],
      ["un contrat", "合同", "a contract"],
      ["se présenter", "自我介绍", "to introduce oneself"],
    ],
    search: "入职 新工作",
  },
  coffee_chat: {
    words: [
      ["la machine à café", "咖啡机", "the coffee machine"],
      ["un pot", "（办公室）小酒会", "office drinks"],
      ["débordé", "忙疯了", "swamped"],
      ["les congés", "假期", "time off"],
      ["bon courage", "加油", "good luck"],
    ],
    search: "闲聊 茶水间 同事 pause café",
  },
  lunch: {
    words: [
      ["la cantine", "食堂", "the canteen"],
      ["un plat à emporter", "外带餐", "a takeaway"],
      ["partager", "分享", "to share"],
      ["ça te dit", "你想不想", "do you fancy"],
      ["l’addition", "账单", "the bill"],
    ],
    search: "午饭 食堂 同事",
  },
  report: {
    words: [
      ["l’avancement", "进度", "progress"],
      ["un retard", "延误", "a delay"],
      ["une étape", "阶段", "a stage"],
      ["prioritaire", "优先的", "a priority"],
      ["valider", "确认通过", "to approve"],
    ],
    search: "汇报 开会 réunion projet",
  },
  work_call: {
    words: [
      ["joindre", "联系上", "to reach"],
      ["ne quittez pas", "请稍等（别挂）", "please hold"],
      ["rappeler", "回电话", "to call back"],
      ["épeler", "拼写", "to spell"],
      ["un message", "留言", "a message"],
    ],
    search: "电话 留言 téléphone appel",
  },
  disagree: {
    words: [
      ["je comprends, mais…", "我理解，但……", "I see, but…"],
      ["un compromis", "折中办法", "a compromise"],
      ["proposer", "提议", "to suggest"],
      ["un inconvénient", "缺点", "a drawback"],
      ["à mon avis", "在我看来", "in my view"],
    ],
    search: "不同意 开会 反对",
  },
  ask_leave: {
    words: [
      ["poser des congés", "请假", "to book time off"],
      ["un arrêt de travail", "病假单", "a sick note"],
      ["prendre le relais", "接手", "to take over"],
      ["un remplaçant", "替班的人", "a stand-in"],
      ["un jour férié", "公共假日", "a public holiday"],
    ],
    search: "请假 病假 休假 congés arrêt maladie vacances",
  },
  salary: {
    words: [
      ["une augmentation", "加薪", "a pay rise"],
      ["brut", "税前", "gross"],
      ["net", "税后/到手", "net"],
      ["une prime", "奖金", "a bonus"],
      ["négocier", "谈判", "to negotiate"],
    ],
    search: "工资 加薪 salaire brut net 涨薪",
  },
  strike_transport: {
    words: [
      ["une grève", "罢工", "a strike"],
      ["perturbé", "受影响的", "disrupted"],
      ["supprimé", "取消的", "cancelled"],
      ["le trafic", "（列车）运行情况", "traffic"],
      ["un préavis de grève", "罢工预告", "a strike notice"],
    ],
    search: "罢工 grève sncf ratp 火车 停运",
  },
  strike_talk: {
    words: [
      ["faire grève", "（参加）罢工", "to go on strike"],
      ["un syndicat", "工会", "a union"],
      ["une revendication", "诉求", "a demand"],
      ["la retraite", "退休", "retirement"],
      ["un gréviste", "罢工者", "a striker"],
    ],
    search: "罢工 工会 退休 syndicat 政治",
  },
  demo_street: {
    words: [
      ["une manifestation", "游行示威", "a demonstration"],
      ["un cortège", "游行队伍", "a march"],
      ["un détour", "绕路", "a detour"],
      ["bloqué", "封住的", "blocked"],
      ["un trottoir", "人行道", "a pavement"],
    ],
    search: "游行 示威 manif police 封路",
  },
  demo_join: {
    words: [
      ["un tract", "传单", "a leaflet"],
      ["une pancarte", "标语牌", "a placard"],
      ["un slogan", "口号", "a slogan"],
      ["une pétition", "请愿书", "a petition"],
      ["défendre", "捍卫", "to defend"],
    ],
    search: "游行 口号 标语 manif pétition",
  },
  apero: {
    words: [
      ["l’apéro", "餐前酒聚会", "pre-dinner drinks"],
      ["trinquer", "碰杯", "to clink glasses"],
      ["grignoter", "吃零嘴", "to nibble"],
      ["santé", "干杯", "cheers"],
      ["un sirop", "（兑水的）糖浆饮料", "a cordial"],
    ],
    search: "喝酒 聚会 apéritif 干杯 酒",
  },
  dinner_guest: {
    words: [
      ["une entrée", "前菜", "a starter"],
      ["le plat", "主菜", "the main course"],
      ["débarrasser", "收拾餐桌", "to clear the table"],
      ["se servir", "自己取用", "to help oneself"],
      ["régaler", "款待", "to treat"],
    ],
    search: "做客 晚餐 礼物 dîner invité",
  },
  cheese_shop: {
    words: [
      ["doux", "温和的", "mild"],
      ["fort", "味道重的", "strong"],
      ["un morceau", "一块", "a piece"],
      ["la croûte", "（奶酪）外皮", "the rind"],
      ["au lait cru", "生奶的", "raw milk"],
    ],
    search: "奶酪 红酒 葡萄酒 fromage vin caviste",
  },
  tu_vous: {
    words: [
      ["tutoyer", "用“你”称呼", "to say tu"],
      ["vouvoyer", "用“您”称呼", "to say vous"],
      ["la bise", "贴面礼", "cheek kisses"],
      ["serrer la main", "握手", "to shake hands"],
      ["poli", "礼貌的", "polite"],
    ],
    search: "您 你 贴面 礼仪 bise tutoiement vouvoiement 打招呼",
  },
  complain: {
    words: [
      ["râler", "抱怨", "to grumble"],
      ["en avoir marre", "受够了", "to be fed up"],
      ["pénible", "烦人的", "annoying"],
      ["n’importe quoi", "胡闹/离谱", "nonsense"],
      ["ça me saoule", "烦死我了（口语）", "it’s getting on my nerves"],
    ],
    search: "吐槽 抱怨 râler 天气 口语",
  },
  football: {
    words: [
      ["un but", "进球", "a goal"],
      ["l’arbitre", "裁判", "the referee"],
      ["une faute", "犯规", "a foul"],
      ["la mi-temps", "中场休息", "half-time"],
      ["un supporter", "球迷", "a fan"],
    ],
    search: "足球 世界杯 看球 foot match bar 体育",
  },
  christmas_market: {
    words: [
      ["un vin chaud", "热红酒", "mulled wine"],
      ["un marron chaud", "热栗子", "a roasted chestnut"],
      ["l’artisanat", "手工艺", "crafts"],
      ["un paquet cadeau", "礼品包装", "gift wrapping"],
      ["la consigne", "（杯子）押金", "the cup deposit"],
    ],
    search: "圣诞 圣诞节 noël 礼物 热红酒",
  },
  galette: {
    words: [
      ["la galette des rois", "国王饼", "king cake"],
      ["la fève", "藏在饼里的小瓷人", "the hidden charm"],
      ["une couronne", "王冠", "a crown"],
      ["la frangipane", "杏仁奶油馅", "almond cream"],
      ["une part", "一份", "a slice"],
    ],
    search: "国王饼 一月 épiphanie 传统 fève",
  },
  sales: {
    words: [
      ["les soldes", "（法定）打折季", "the sales"],
      ["une réduction", "折扣", "a discount"],
      ["une démarque", "降价", "a markdown"],
      ["une cabine d’essayage", "试衣间", "a fitting room"],
      ["soldé", "打折的", "on sale"],
    ],
    search: "打折 折扣 购物 soldes promo",
  },
  music_day: {
    words: [
      ["un groupe", "乐队", "a band"],
      ["un concert", "演出", "a concert"],
      ["les paroles", "歌词", "lyrics"],
      ["l’ambiance", "气氛", "the atmosphere"],
      ["une scène", "舞台", "a stage"],
    ],
    search: "音乐 音乐节 演唱会 夏天 concert 6月21日",
  },
  bastille_day: {
    words: [
      ["un feu d’artifice", "烟花", "fireworks"],
      ["un défilé", "阅兵/游行队列", "a parade"],
      ["un bal", "舞会", "a dance"],
      ["un jour férié", "公共假日", "a public holiday"],
      ["faire le pont", "（夹假日）连休", "to take a long weekend"],
    ],
    search: "国庆 烟花 阅兵 7月14日 14 juillet",
  },
  flea_market: {
    words: [
      ["une brocante", "旧货市集", "a flea market"],
      ["chiner", "淘旧货", "to hunt for bargains"],
      ["marchander", "讲价", "to haggle"],
      ["ancien", "旧的/古董的", "old"],
      ["l’appoint", "正好的零钱", "exact change"],
    ],
    search: "旧货 古董 brocante vide-grenier 淘宝 二手",
  },
};
