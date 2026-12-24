import type { Line, PrepTopic } from "./prep";

/** How a native speaker might put it: shown first to fluent learners, one tap away for others. */
export const naturalPhrases: Record<Exclude<PrepTopic, "daily">, readonly Line[]> = {
  bank_card: [
    ["Je viens de m’installer ici et je souhaiterais ouvrir un compte chez vous.", "我刚搬到这里，想在贵行开个户。", "I’ve just moved here and would like to open an account with you."],
    ["Il y a des frais de tenue de compte, ou c’est offert pour les étudiants ?", "有账户管理费吗，还是学生免费？", "Are there account fees, or is it free for students?"],
  ],
  bank_transfer: [
    ["Je n’arrive pas à ajouter le bénéficiaire, ça bloque à la dernière étape.", "我加不了收款人，卡在最后一步。", "I can’t add the payee, it gets stuck at the last step."],
    ["Il sera crédité sous combien de temps, à peu près ?", "大概多久能到账？", "Roughly how long until it arrives?"],
  ],
  doctor: [
    ["Vous n’auriez pas une petite place cette semaine, même tôt le matin ?", "这周还能挤出个空吗？一大早也行。", "Any chance of a slot this week, even early?"],
    ["Si quelqu’un se désiste, vous pourriez me rappeler ?", "如果有人取消，能给我回个电话吗？", "If someone cancels, could you call me back?"],
  ],
  symptoms: [
    ["Ça me lance dès que je bouge.", "我一动就一阵阵抽痛。", "It throbs as soon as I move."],
    ["Je traîne ça depuis une bonne semaine.", "这毛病拖了我整整一个星期。", "I’ve been dragging this around for a good week."],
  ],
  renting: [
    ["L’annonce m’intéresse beaucoup, est-ce qu’il serait possible de visiter ?", "我对这套房很感兴趣，可以看房吗？", "I’m very interested in the listing. Could I view it?"],
    ["Le quartier est plutôt calme le soir ?", "这一带晚上还算安静吧？", "Is the area fairly quiet in the evening?"],
  ],
  post: [
    ["Je voudrais l’envoyer en suivi, au cas où.", "保险起见，我想寄可追踪的。", "I’d like it tracked, just in case."],
    ["Ça met combien de temps, en gros ?", "大概要多久？", "Roughly how long does it take?"],
  ],
  customer_service: [
    ["Ça fait trois fois que j’appelle et on me renvoie d’un service à l’autre.", "我打了三次了，一直被推来推去。", "This is my third call and I keep being passed around."],
    ["J’aimerais avoir une trace écrite de ce que vous me dites.", "您说的这些，我希望能有书面记录。", "I’d like what you’re telling me in writing."],
  ],
  restaurant: [
    ["Qu’est-ce que vous nous conseillez, aujourd’hui ?", "今天有什么推荐？", "What would you recommend today?"],
    ["On va se laisser tenter par un dessert.", "我们抵挡不住，来份甜点吧。", "We’ll let ourselves be tempted by a dessert."],
  ],
  cafe: [
    ["Je vais vous prendre un allongé, s’il vous plaît.", "给我来杯淡一点的咖啡。", "I’ll have a long coffee, please."],
    ["Je peux vous régler tout de suite ?", "我可以现在就付吗？", "Can I pay you now?"],
  ],
  shopping: [
    ["Je regarde juste, merci.", "我随便看看，谢谢。", "Just looking, thanks."],
    ["Ça taille grand ou petit, ce modèle ?", "这款偏大还是偏小？", "Does this run large or small?"],
  ],
  transport: [
    ["Il y a moins cher si je pars plus tôt ?", "早点走会便宜些吗？", "Is it cheaper if I leave earlier?"],
    ["J’ai combien de temps pour ma correspondance ?", "我换乘有多少时间？", "How long do I have for my connection?"],
  ],
  travel: [
    ["Excusez-moi, je suis un peu perdu(e), je cherche la mairie.", "不好意思，我有点迷路，在找市政厅。", "Excuse me, I’m a bit lost, I’m looking for the town hall."],
    ["C’est faisable à pied ?", "走路能到吗？", "Is it walkable?"],
  ],
  self_intro: [
    ["Ça fait un an que je suis en France, et je m’y plais bien.", "我来法国一年了，挺喜欢这儿的。", "I’ve been in France a year and I like it here."],
    ["À la base, je viens de Chengdu.", "我老家是成都的。", "I’m originally from Chengdu."],
  ],
  friends: [
    ["Tu ne devineras jamais ce qui m’est arrivé !", "你绝对猜不到我遇到了什么事！", "You’ll never guess what happened to me!"],
    ["J’étais mort(e) de rire.", "我笑死了。", "I was dying of laughter."],
  ],
  invite: [
    ["Ça te tente, un ciné ce soir ?", "今晚想去看电影吗？", "Fancy a film tonight?"],
    ["Sans pression, hein, dis-moi si t’es dispo.", "没压力啊，你有空就说一声。", "No pressure, just tell me if you’re free."],
  ],
  decline: [
    ["C’est super gentil, mais là, je suis vraiment crevé(e).", "太感谢了，但我现在真的累坏了。", "That’s so kind, but I’m really worn out."],
    ["Ce n’est que partie remise !", "下次一定！", "We’ll do it another time!"],
  ],
  course: [
    ["J’hésite encore entre ces deux options.", "这两门选修我还在犹豫。", "I’m still torn between these two options."],
    ["La charge de travail est lourde, dans ce cours ?", "这门课作业多吗？", "Is the workload heavy in this course?"],
  ],
  teacher: [
    ["Je me permets de venir vous voir au sujet du dernier devoir.", "冒昧来找您，是想问一下上次的作业。", "I wanted to see you about the last assignment."],
    ["Serait-il envisageable d’avoir quelques jours de plus ?", "有可能多给我几天时间吗？", "Would a few extra days be possible?"],
  ],
  report: [
    ["On est dans les temps, à un détail près.", "进度正常，只差一个小问题。", "We’re on schedule, bar one detail."],
    ["Je reviens vers vous dès que j’ai du nouveau.", "一有新消息我就告诉您。", "I’ll get back to you as soon as I have news."],
  ],
  interview: [
    ["Ce qui m’attire dans ce poste, c’est surtout la variété des missions.", "这个职位最吸引我的是工作内容多样。", "What draws me to this role is the variety of tasks."],
    ["Avec le recul, je m’y prendrais autrement.", "现在回头看，我会换种做法。", "Looking back, I’d go about it differently."],
  ],
  caf: [
    ["Je me permets de vous relancer, mon dossier est toujours en attente.", "想再跟您确认一下，我的材料还在等待处理。", "I’m following up, as my file is still pending."],
    ["On m’avait dit que tout était en règle.", "之前有人告诉我材料都没问题。", "I was told everything was in order."],
  ],
  residence: [
    ["Je voudrais m’assurer qu’il ne manque rien au dossier.", "我想确认材料没有缺漏。", "I’d like to make sure nothing is missing from my file."],
    ["Je crains de me retrouver sans titre valable entre-temps.", "我担心这期间没有有效的居留。", "I’m worried about being without a valid permit meanwhile."],
  ],
  ameli: [
    ["Mes remboursements n’arrivent plus depuis deux mois.", "我两个月没收到报销了。", "I haven’t had any refunds for two months."],
    ["Vous pouvez me dire où ça coince ?", "能告诉我卡在哪一步吗？", "Can you tell me where it’s stuck?"],
  ],
  edl: [
    ["Je préférerais qu’on le note noir sur blanc.", "我希望能白纸黑字写下来。", "I’d rather we put it in black and white."],
    ["Je prends quelques photos, si ça ne vous ennuie pas.", "您不介意的话，我拍几张照片。", "I’ll take a few photos, if you don’t mind."],
  ],
  repair: [
    ["Ça ne peut vraiment pas attendre la semaine prochaine.", "这真的等不到下周。", "This really can’t wait until next week."],
    ["Je compte sur vous pour me tenir au courant.", "麻烦您有消息告诉我。", "I’m counting on you to keep me posted."],
  ],
  deposit: [
    ["Sauf erreur de ma part, le délai est dépassé.", "如果我没弄错的话，已经过期限了。", "Unless I’m mistaken, the deadline has passed."],
    ["Je souhaiterais régler ça à l’amiable.", "我希望能友好解决。", "I’d like to settle this amicably."],
  ],
  parcel: [
    ["D’après le suivi, il serait arrivé hier.", "根据物流信息，昨天就到了。", "According to tracking, it arrived yesterday."],
    ["Vous pouvez jeter un œil derrière, s’il vous plaît ?", "能麻烦您到后面看一眼吗？", "Could you take a look in the back, please?"],
  ],
  phone_plan: [
    ["Je consomme surtout de la data, je n’appelle presque jamais.", "我主要用流量，几乎不打电话。", "I mostly use data, I hardly ever call."],
    ["Et une fois la promo terminée, on passe à combien ?", "优惠期过后是多少钱？", "And what’s the price once the offer ends?"],
  ],
  phone_cancel: [
    ["Ma décision est prise, je vous remercie.", "我已经决定了，谢谢。", "My mind is made up, thank you."],
    ["Je ne suis pas intéressé(e) par une contre-offre.", "我不需要其他优惠方案。", "I’m not interested in a counter-offer."],
  ],
  pharmacy: [
    ["Vous auriez quelque chose pour calmer la toux ?", "有什么能止咳的吗？", "Do you have something to ease a cough?"],
    ["Il n’y a pas de contre-indication avec mon traitement ?", "和我正在吃的药不冲突吧？", "Does it clash with what I’m taking?"],
  ],
  bakery: [
    ["Je vais vous prendre une tradition, pas trop cuite.", "给我来根传统法棍，别烤太焦。", "I’ll have a tradition, not too well done."],
    ["Vous me mettrez aussi deux croissants.", "再帮我拿两个可颂。", "And two croissants as well, please."],
  ],
  return_item: [
    ["Il a lâché au bout de deux jours.", "用了两天就坏了。", "It gave out after two days."],
    ["Un avoir ne m’arrange pas, je préférerais un remboursement.", "代金券对我不方便，我更想退款。", "A credit note doesn’t suit me, I’d prefer a refund."],
  ],
  train_refund: [
    ["Du coup, j’ai raté ma correspondance.", "结果我没赶上换乘。", "So I missed my connection."],
    ["À quoi est-ce que j’ai droit, dans ce cas-là ?", "这种情况我能得到什么补偿？", "What am I entitled to in that case?"],
  ],
  hotel: [
    ["J’ai réservé au nom de Chen, pour deux nuits.", "我用“陈”这个姓订了两晚。", "I booked under Chen, for two nights."],
    ["Il serait possible de libérer la chambre un peu plus tard ?", "可以晚一点退房吗？", "Could I check out a little later?"],
  ],
  lunch: [
    ["Je vous suis, je n’ai rien prévu.", "我跟你们走，我没安排。", "I’m in, I’ve nothing planned."],
    ["On se fait ça vite fait ou on se pose ?", "是快快吃完还是坐下慢慢吃？", "A quick bite or shall we sit down?"],
  ],
  first_day: [
    ["N’hésitez pas à me dire si je m’y prends mal.", "我要是做得不对，请直说。", "Do tell me if I’m going about it wrong."],
    ["Je prends mes marques, mais ça va.", "我还在适应，不过挺好的。", "I’m finding my feet, but it’s fine."],
  ],
  disagree: [
    ["Je vois où vous voulez en venir, cela dit…", "我明白您的意思，不过……", "I see where you’re going, that said…"],
    ["Et si on coupait la poire en deux ?", "要不我们各让一步？", "What if we met halfway?"],
  ],
  report_theft: [
    ["Je ne m’en suis rendu compte qu’en sortant du métro.", "我出了地铁才发现。", "I only noticed when I got out of the metro."],
    ["Tout s’est passé très vite, je n’ai pas eu le temps de réagir.", "一切发生得很快，我来不及反应。", "It all happened so fast, I couldn’t react."],
  ],
  emergency_call: [
    ["Il a perdu connaissance il y a deux minutes.", "他两分钟前失去了意识。", "He lost consciousness two minutes ago."],
    ["Je reste en ligne, dites-moi quoi faire.", "我不挂电话，请告诉我怎么做。", "I’ll stay on the line, tell me what to do."],
  ],
  clarify: [
    ["Excusez-moi, j’ai décroché à la fin.", "不好意思，最后那段我没跟上。", "Sorry, I lost you at the end."],
    ["Autrement dit, je dois revenir avec le document ?", "也就是说，我得带着文件再来一趟？", "In other words, I need to come back with the document?"],
  ],
  restaurant_booking: [
    ["Vous auriez encore de la place pour quatre, vers vingt heures ?", "八点左右还有四个人的位子吗？", "Would you still have room for four around eight?"],
    ["On risque d’avoir dix minutes de retard, ça ira ?", "我们可能晚到十分钟，可以吗？", "We may be ten minutes late, is that all right?"],
  ],
  delivery_problem: [
    ["Il doit y avoir eu une erreur, ce n’est pas du tout ce qu’on avait demandé.", "应该是弄错了，这完全不是我们点的。", "There must be a mix-up, it’s not at all what we ordered."],
    ["Vous pouvez faire un geste, vu l’attente ?", "等了这么久，能给点补偿吗？", "Could you do something for us, given the wait?"],
  ],
  market: [
    ["Ils ont l’air superbes, vos abricots.", "您家的杏看着真好。", "Your apricots look gorgeous."],
    ["Mettez-m’en une petite poignée de plus.", "再给我加一小把。", "Throw in another small handful."],
  ],
  supermarket: [
    ["Vous savez si vous allez être réapprovisionnés ?", "您知道会补货吗？", "Do you know if you’ll be restocked?"],
    ["Je crois que vous l’avez compté deux fois.", "您好像扫了两次。", "I think you’ve rung that up twice."],
  ],
  second_hand: [
    ["Si je le prends aujourd’hui, vous me le faites à combien ?", "我今天就拿走的话，您多少钱给我？", "If I take it today, what’s your best price?"],
    ["C’est votre dernier prix ?", "这是最低价吗？", "Is that your final price?"],
  ],
  hairdresser: [
    ["Rafraîchissez juste la coupe, sans trop toucher à la longueur.", "稍微修一下就好，长度别动太多。", "Just tidy it up, without losing much length."],
    ["Je vous fais confiance, tant que ça reste facile à coiffer.", "听您的，只要好打理就行。", "I trust you, as long as it’s easy to manage."],
  ],
  gym: [
    ["Je voudrais éviter de m’engager sur un an.", "我不想签一年的合同。", "I’d rather not commit for a year."],
    ["Et si je pars en cours d’année, ça se passe comment ?", "要是中途离开怎么办？", "What happens if I leave partway through the year?"],
  ],
  library: [
    ["Je cherche un roman qui se lise bien, pas trop littéraire.", "我想找本好读的小说，别太文学。", "I’m after an easy read, nothing too literary."],
    ["Je peux le faire mettre de côté ?", "可以帮我预留吗？", "Could you set it aside for me?"],
  ],
  navigo: [
    ["Ça vaut le coup, si je ne le prends que trois jours par semaine ?", "我一周只坐三天的话，划算吗？", "Is it worth it if I only travel three days a week?"],
    ["Je peux me faire rembourser le mois entamé ?", "已经开始的这个月能退钱吗？", "Can I get this part-used month refunded?"],
  ],
  ticket_check: [
    ["Je suis de bonne foi, regardez, j’ai la preuve d’achat.", "我不是故意的，您看，这是购票凭证。", "It was an honest mistake, look, here’s my proof of purchase."],
    ["Vous ne pourriez pas faire preuve d’indulgence, pour cette fois ?", "这次能不能通融一下？", "Could you let it go, just this once?"],
  ],
  taxi: [
    ["Je suis un peu pressé(e), on y sera dans combien de temps ?", "我有点赶，还要多久到？", "I’m in a bit of a hurry, how long until we get there?"],
    ["Vous pouvez me laisser au feu, ça ira très bien.", "在红绿灯那儿放我下来就行。", "Drop me at the lights, that’ll be fine."],
  ],
  carpool: [
    ["Ça roule plutôt bien, on devrait être à l’heure.", "路上挺顺的，应该能准时到。", "Traffic’s fine, we should be on time."],
    ["Tu me déposes où ça t’arrange.", "哪儿方便就在哪儿放我下来。", "Drop me wherever suits you."],
  ],
  luggage_lost: [
    ["J’ai toutes mes affaires dedans, je n’ai plus rien à me mettre.", "我所有东西都在里面，连换洗衣服都没了。", "All my things are in it, I’ve nothing left to wear."],
    ["Les achats de première nécessité sont pris en charge ?", "买必需品的费用能报销吗？", "Are essential purchases covered?"],
  ],
  flatshare: [
    ["Je suis assez facile à vivre, mais j’ai besoin d’un minimum de calme.", "我挺好相处的，不过需要基本的安静。", "I’m easy to live with, but I do need some quiet."],
    ["Vous êtes plutôt du genre à manger ensemble ou chacun de son côté ?", "你们是一起吃饭还是各吃各的？", "Do you tend to eat together or separately?"],
  ],
  lease_end: [
    ["Je vous confirme mon départ par courrier recommandé.", "我会用挂号信正式确认退租。", "I’ll confirm my departure by registered post."],
    ["Je suis arrangeant(e) pour les visites, dites-moi ce qui vous convient.", "看房时间我可以配合，您方便就行。", "I’m flexible about viewings, tell me what suits you."],
  ],
  neighbour_noise: [
    ["Je ne voudrais pas jouer les rabat-joie, mais…", "我不想扫大家的兴，不过……", "I don’t want to be a killjoy, but…"],
    ["L’immeuble est très mal isolé, vous n’y êtes pour rien.", "这楼隔音很差，不能怪您。", "The building is badly soundproofed, it’s not your fault."],
  ],
  water_leak: [
    ["Je suis vraiment navré(e), je ne m’étais rendu compte de rien.", "真对不起，我完全没发现。", "I’m terribly sorry, I hadn’t noticed a thing."],
    ["Le mieux, c’est qu’on voie ça avec nos assurances.", "最好让我们双方的保险来处理。", "It’s best we sort it out through our insurers."],
  ],
  locksmith: [
    ["Avant que vous vous déplaciez, je veux un prix ferme.", "您出发之前，我要一个确定的价格。", "Before you come out, I want a firm price."],
    ["À ce tarif-là, je vais me renseigner ailleurs.", "这个价的话，我再问问别家。", "At that price, I’ll ask around."],
  ],
  tax: [
    ["Je suis complètement perdu(e) dans toutes ces cases.", "这么多格子，我完全搞不清。", "I’m completely lost with all these boxes."],
    ["Si je me suis trompé(e), je peux encore rectifier ?", "如果填错了，还能更正吗？", "If I got it wrong, can I still correct it?"],
  ],
  card_blocked: [
    ["Je n’ai jamais mis les pieds dans ce magasin.", "我从来没去过这家店。", "I’ve never set foot in that shop."],
    ["Je conteste formellement cette opération.", "我正式对这笔交易提出异议。", "I formally dispute this transaction."],
  ],
  insurance: [
    ["Concrètement, en cas de pépin, ça se passe comment ?", "说具体点，出了事要怎么办？", "In practice, what happens if something goes wrong?"],
    ["Je préfère payer un peu plus et être bien couvert(e).", "我宁愿多付一点，保障全些。", "I’d rather pay a bit more and be well covered."],
  ],
  internet_box: [
    ["J’ai tout débranché et rebranché, rien n’y fait.", "我全拔了重插，还是没用。", "I’ve unplugged everything and plugged it back in, no luck."],
    ["Je travaille de chez moi, ça me pose un vrai problème.", "我在家办公，这对我影响很大。", "I work from home, so this is a real problem."],
  ],
  dentist: [
    ["Ça m’élance par moments, surtout la nuit.", "时不时抽痛，尤其是晚上。", "It throbs now and then, especially at night."],
    ["Je ne suis pas très rassuré(e), je vous avoue.", "说实话，我有点紧张。", "I’m a bit nervous, I must admit."],
  ],
  optician: [
    ["Je cherche quelque chose de discret, qui passe partout.", "我想要低调百搭的。", "I want something subtle that goes with everything."],
    ["Qu’est-ce qu’il restera à ma charge, au final ?", "最后我自己要付多少？", "What will I end up paying myself?"],
  ],
  counselling: [
    ["En ce moment, j’ai du mal à garder la tête hors de l’eau.", "最近我有点撑不住了。", "I’m struggling to keep my head above water."],
    ["Je préférerais en parler directement avec la personne.", "我更想直接和咨询师说。", "I’d rather discuss it with the person directly."],
  ],
  er_triage: [
    ["Je me suis tordu la cheville en descendant du bus.", "我下公交时扭到了脚踝。", "I twisted my ankle getting off the bus."],
    ["La douleur devient difficilement supportable.", "疼得快受不了了。", "The pain is getting hard to bear."],
  ],
  party: [
    ["Je squatte un peu le buffet, je l’avoue.", "我承认，我一直赖在自助餐台边上。", "I’m hogging the buffet, I admit."],
    ["On s’est déjà croisés quelque part, non ?", "我们是不是在哪儿见过？", "Haven’t we met somewhere?"],
  ],
  meet_parents: [
    ["Je me suis régalé(e), vraiment.", "我吃得特别香，真的。", "I really enjoyed that."],
    ["Il ne fallait pas vous donner tout ce mal !", "您太费心了！", "You shouldn’t have gone to all that trouble!"],
  ],
  neighbour_hello: [
    ["Si jamais vous avez besoin d’un coup de main, n’hésitez pas.", "您要是需要帮忙，尽管说。", "If you ever need a hand, just ask."],
    ["Je commence tout juste à prendre mes repères.", "我刚开始熟悉这里。", "I’m just starting to find my way around."],
  ],
  association: [
    ["Je suis rouillé(e), mais motivé(e) !", "我生疏了，不过很有热情！", "I’m rusty, but keen!"],
    ["Histoire de voir si ça me plaît.", "就是想看看喜不喜欢。", "Just to see if I like it."],
  ],
  upset_friend: [
    ["Je ne vais pas te mentir, ça m’est resté en travers de la gorge.", "不瞒你说，这事我一直咽不下去。", "I won’t lie, it’s been hard to swallow."],
    ["Je préfère crever l’abcès plutôt que de laisser traîner.", "我宁愿说开，也不想一直拖着。", "I’d rather clear the air than let it drag on."],
  ],
  comfort_friend: [
    ["Tu as le droit de craquer, tu sais.", "你可以崩溃一下的，没关系。", "You’re allowed to fall apart, you know."],
    ["Je suis là si tu as besoin de vider ton sac.", "想倾诉的话，我在。", "I’m here if you need to get it off your chest."],
  ],
  dating: [
    ["Je suis un peu timide au début, ça passe après.", "我刚开始有点害羞，熟了就好。", "I’m a bit shy at first, it wears off."],
    ["Le courant passe bien, je trouve.", "我觉得我们挺合得来的。", "I think we really click."],
  ],
  school_office: [
    ["Je suis pris(e) par le temps, la préfecture me le réclame.", "我时间很紧，省府在催我交。", "I’m pressed for time, the prefecture is asking for it."],
    ["On m’a renvoyé(e) vers vous.", "他们让我来找您。", "They sent me to you."],
  ],
  group_project: [
    ["Je veux bien m’y coller, si ça arrange tout le monde.", "如果大家都方便，我来做也行。", "I don’t mind doing it, if that suits everyone."],
    ["Il faudrait qu’on accélère un peu, là.", "我们得加快点进度了。", "We need to speed up a bit."],
  ],
  presentation: [
    ["J’attirerais votre attention sur ce point.", "我想请大家注意这一点。", "I’d draw your attention to this point."],
    ["Votre question dépasse un peu le cadre de mon exposé, mais…", "您的问题有点超出我的报告范围，不过……", "That goes slightly beyond my presentation, but…"],
  ],
  internship: [
    ["Votre offre correspond exactement à ce que je recherche.", "贵公司的岗位正是我想找的。", "Your offer is exactly what I’m looking for."],
    ["Y a-t-il une possibilité d’embauche à l’issue du stage ?", "实习结束后有机会留用吗？", "Is there a chance of being hired afterwards?"],
  ],
  student_job: [
    ["J’apprends vite et je n’ai pas peur du coup de feu.", "我学得快，也不怕忙的时候。", "I learn fast and I don’t mind the rush."],
    ["Je peux m’arranger pour les remplacements au pied levé.", "临时替班我也可以安排。", "I can manage last-minute cover."],
  ],
  coffee_chat: [
    ["J’ai la tête dans le guidon, en ce moment.", "我最近忙得晕头转向。", "I’m flat out at the moment."],
    ["Vivement vendredi !", "真盼着周五！", "Roll on Friday!"],
  ],
  work_call: [
    ["Je vous la passe dès qu’elle raccroche.", "她一挂电话我就给您转过去。", "I’ll put you through as soon as she’s off the phone."],
    ["Je transmets et on vous rappelle dans la journée.", "我会转告，今天之内给您回电。", "I’ll pass it on and we’ll call you back today."],
  ],
  ask_leave: [
    ["Je me suis arrangé(e) avec Léa pour qu’elle prenne le relais.", "我和 Léa 说好了，由她接手。", "I’ve arranged with Léa for her to take over."],
    ["Je suis cloué(e) au lit avec une grosse grippe.", "我得了重感冒，下不了床。", "I’m stuck in bed with a bad flu."],
  ],
  salary: [
    ["J’estime que ma rémunération ne reflète plus mes responsabilités.", "我认为我的薪资已经和职责不相称了。", "I feel my pay no longer reflects my responsibilities."],
    ["Quelle serait votre marge de manœuvre ?", "您有多大的调整空间？", "How much room do you have?"],
  ],
  strike_transport: [
    ["Je suis complètement bloqué(e), là.", "我现在完全走不了。", "I’m completely stuck here."],
    ["Vous me conseillez de tenter le coup ou de reporter ?", "您建议我试试看，还是改期？", "Would you risk it or postpone?"],
  ],
  strike_talk: [
    ["Je suis partagé(e) sur la question.", "这个问题我挺矛盾的。", "I’m in two minds about it."],
    ["C’est un droit, mais c’est toujours les mêmes qui trinquent.", "这是权利，但倒霉的总是同一批人。", "It’s a right, but it’s always the same people who pay for it."],
  ],
  demo_street: [
    ["Je ne fais que passer, j’habite au numéro douze.", "我只是路过，我住 12 号。", "I’m only passing through, I live at number twelve."],
    ["Il vaut mieux que j’attende ou que je contourne ?", "我是等一等好，还是绕路好？", "Should I wait or go round?"],
  ],
  demo_join: [
    ["Je comprends votre combat, même si je connais mal le sujet.", "虽然我不太了解，但我理解你们的诉求。", "I understand your fight, even if I don’t know much about it."],
    ["Je préfère me renseigner avant de signer quoi que ce soit.", "签任何东西之前，我想先了解一下。", "I’d rather read up before signing anything."],
  ],
  apero: [
    ["Allez, juste un fond, je conduis.", "好吧，就倒一点点，我要开车。", "Go on, just a drop, I’m driving."],
    ["Je ne vais pas tarder, moi.", "我差不多该走了。", "I’d better be off soon."],
  ],
  dinner_guest: [
    ["Il ne fallait pas, c’est un vrai festin !", "您太客气了，简直是大餐！", "You shouldn’t have, it’s a real feast!"],
    ["Je cale, mais c’était divin.", "我实在吃不下了，但太美味了。", "I’m stuffed, but it was divine."],
  ],
  cheese_shop: [
    ["J’aimerais sortir des sentiers battus.", "我想试试不那么常见的。", "I’d like something off the beaten track."],
    ["Il ne sera pas trop fait, d’ici samedi ?", "到周六会不会熟过头？", "Won’t it be overripe by Saturday?"],
  ],
  tu_vous: [
    ["On peut laisser tomber le vous, non ?", "咱们别“您”来“您”去了吧？", "Shall we drop the vous?"],
    ["J’ai encore du mal à savoir quand tutoyer.", "我还是拿不准什么时候该用“你”。", "I still struggle to know when to say tu."],
  ],
  complain: [
    ["On marche sur la tête !", "真是乱套了！", "It’s completely upside down!"],
    ["Je te jure, c’est le pompon.", "我跟你讲，这真是绝了。", "I swear, that takes the biscuit."],
  ],
  football: [
    ["Il l’a loupé, c’est pas possible !", "这都能踢飞，不会吧！", "He missed it, I don’t believe it!"],
    ["On s’est fait voler, là.", "我们这是被黑了。", "We were robbed."],
  ],
  christmas_market: [
    ["Ça réchauffe, par ce froid de canard !", "这么冷的天，喝了真暖和！", "That warms you up in this freezing cold!"],
    ["Je craque, je vous prends les deux.", "忍不住了，两个我都要。", "I give in, I’ll take both."],
  ],
  galette: [
    ["J’ai failli me casser une dent !", "我差点把牙硌掉！", "I nearly broke a tooth!"],
    ["C’est truqué, tu l’as eue l’an dernier aussi !", "有黑幕，你去年也吃到了！", "It’s rigged, you got it last year too!"],
  ],
  sales: [
    ["C’est une affaire, à ce prix-là.", "这个价真划算。", "It’s a bargain at that price."],
    ["J’attends la dernière démarque, quitte à le rater.", "我等最后一轮降价，错过也认了。", "I’ll wait for the final markdown, even if I miss out."],
  ],
  music_day: [
    ["Ils mettent une ambiance de folie !", "他们把气氛搞得太嗨了！", "They’re creating a crazy atmosphere!"],
    ["On se laisse porter, on verra bien où ça nous mène.", "随便走走，看看会逛到哪儿。", "Let’s go with the flow and see where it leads."],
  ],
  bastille_day: [
    ["Il va falloir jouer des coudes pour avoir une bonne place.", "要占到好位置得挤一挤。", "We’ll have to elbow our way to a good spot."],
    ["Tu fais le pont, toi ?", "你连休吗？", "Are you taking the long weekend?"],
  ],
  flea_market: [
    ["Je l’ai repérée de loin, votre lampe.", "我老远就看中您这盏灯了。", "I spotted your lamp from afar."],
    ["Allez, on coupe la poire en deux ?", "来，咱们各让一步？", "Come on, meet me halfway?"],
  ],
};
