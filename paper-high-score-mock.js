/* Original high-score acceptance mocks (papers 06 and 07) for the
   site-high-score edition. Nothing here is copied from papers 01-05: the
   passages, prompts, options, explanations and email tasks are written for
   this file only.

   Each entry of EXAM_HIGH_SCORE_MOCK_BANKS is the `bank` argument of
   makePaper(number, bank) in paper-mock.js:
     [sectionId, rows, material?, sharedOptions?]
   Question numbers, points (2 / 3 / 10) and the A-D option order are produced
   by that constructor. This file only supplies content plus the two answer
   position strings and the two cloze-skill rows that the constructor reads by
   paper number.

   Integration (one of):
     window.installHighScoreMocks(makePaper, positions, clozeSkills);
   or, inside paper-mock.js,
     positions.push(...window.EXAM_HIGH_SCORE_MOCK_META.positions);
     clozeSkills.push(...window.EXAM_HIGH_SCORE_MOCK_META.clozeSkills);
     ... makePaper(6, banks[0]), makePaper(7, banks[1])
*/
(() => {
  // 40 answer letters per paper, in section order:
  // dialogue 5, words 10, cloze 15, reading-1 5, reading-2 5.
  // Each string holds 10 A, 10 B, 10 C and 10 D, with no letter repeated more
  // than twice in a row.
  const positions = [
    'DCACBDBCADDACADACDBABACDDCCABBDDBBACBBCA',
    'CACDBBACACBDBABDBDCCDCACCDBBAACDBDADBDAA',
  ];

  // One primary teaching cue per cloze blank, in question order.
  const clozeSkills = [
    ['collocation', 'context', 'logic', 'context', 'context',
      'context', 'logic', 'logic', 'collocation', 'logic',
      'context', 'logic', 'context', 'context', 'collocation'],
    ['collocation', 'logic', 'collocation', 'context', 'context',
      'logic', 'context', 'context', 'logic', 'context',
      'context', 'logic', 'context', 'context', 'context'],
  ];

  // ── Paper 06 ──────────────────────────────────────────────────────────────
  const paper6 = [
    ['dialogue', [
      ['—I’ve checked the sign-up list twice, but I still can’t find my name.\n—____ Maybe the form reached us before you paid.', ['Let’s look at it together.', 'I’ve never been there.', 'That’s a lovely name.', 'You can keep the change.'], 0, '前句说“名单上没有我”，后句提出一种可能并暗示一起核对，只有 Let’s look at it together 能接。后三项分别回答“地点”“名字”“找零”，都不是对名单问题的回应。'],
      ['—Would it be all right if we moved our meeting to Friday?\n—____ I’m away on Friday. Could we do Monday instead?', ['Friday is a good film.', 'I’m afraid Friday doesn’t suit me.', 'Yes, it’s on the second floor.', 'No, I haven’t read it.'], 1, '后句给出周五不在的原因并改约周一，前句必须是婉拒周五。若选以 Yes 开头的肯定项，会与“周五不行”直接矛盾；film 和 second floor 答的是另外的问题。'],
      ['—How did the first rehearsal go?\n—____ We still need to practise the last scene.', ['It’s in the music room.', 'I’ve lost my ticket.', 'Better than I expected.', 'It’s my turn.'], 2, 'How 问的是情况好坏，答句先给总体评价、再补一处不足，Better than I expected 正好承担前半句。其余三项分别答地点、票和轮次，都没有评价。'],
      ['—The printer has run out of paper again.\n—____ There should be some in the cupboard under the desk.', ['It’s a colour photo.', 'That was last year.', 'That was quick.', 'I’ll fetch some.'], 3, '后句告诉纸可能放在哪儿，前句应是“我去拿”的行动承诺，才能与 under the desk 的线索衔接。另外三项答的是照片、去年和速度。'],
      ['—Thanks for covering my shift yesterday.\n—____ Just let me know a bit earlier next time.', ['I don’t have one.', 'No problem.', 'It costs ten yuan.', 'See you there.'], 1, '对方先道谢，回答要先表示“没关系”，再顺势提一个下次的小要求。其余三项答的是“有没有”“价钱”“再见”，都不接道谢。'],
    ]],
    ['words', [
      ['Keep a **spare** key with a neighbour in case you lock yourself out.', ['备用的', '沉重的', '生锈的', '借来的'], 0, 'in case you lock yourself out 说明这把钥匙另外准备、应急用，spare 指“备用的”。易错“借来的”：钥匙是自己存放，不涉及归还。'],
      ['She **turned down** the second interview because it was on the day of her exam.', ['接受了', '拒绝了', '推迟了', '转交了'], 1, 'because 后说面试与考试同一天，所以只能是不去，turned down 表示拒绝。易错“推迟了”：推迟是 put off，且考试日期不会因面试改变。'],
      ['I **came across** an old map while I was tidying the cupboard.', ['量过了', '小心收好', '偶然发现', '扔掉了'], 2, '整理柜子时看到旧地图，是事先没料到的发现，came across 表示偶然遇到、发现。易错“小心收好”和“扔掉了”：原句只说他“看到”，没有交代之后怎样处理；“量过了”更与看见旧地图无关，came 也不表示“走过来”。'],
      ['He was **reluctant** to lend his camera, but he finally agreed.', ['不愿意的', '着急的', '有空的', '粗心的'], 0, 'but ... finally agreed 说明态度前后有变化：起初不想借，最后才答应。reluctant 与“愿意”相反。'],
      ['Please book the tickets **in advance**; the last show sold out in a day.', ['临时', '提前', '便宜地', '随意地'], 1, '分号后说上一场一天就卖完，是在解释“为什么要早订”，in advance 表示提前。与价钱无关。'],
      ['The morning bus was **held up** by road works near the bridge.', ['被取消了', '被延误了', '被清洗了', '被预订了'], 1, 'road works 是时间被拖住的原因，held up 表示受阻、延误。若选“取消”，不会只说“桥附近施工”这一处。'],
      ['The curtains do not **match** the new carpet, so we may change them.', ['遮盖', '搭配', '剪短', '购买'], 1, 'so we may change them 说明问题出在颜色或样式不协调，match 表示相配。易错“剪短”和“购买”：窗帘与新地毯之间不存在剪短或买下的关系；遮盖是 cover，也不合 this ... the carpet 的搭配。'],
      ['She wore a **plain** white shirt because the interview rules asked for simple clothes.', ['素色的', '鲜艳的', '宽大的', '旧式的'], 0, 'simple clothes 与 plain 对应，指没有花纹装饰的素色。文中没有提到颜色浓淡、尺码或新旧。'],
      ['We need to **work out** how much paint the wall will take.', ['擦掉', '刷上', '估算出', '借到'], 2, '后接 how much，是把用量算出来，work out 表示计算、估算。易错“刷上”：刷上只说了动作，没有回答“用多少”；“擦掉”“借到”与 how much 搭配不通。'],
      ['It took us two hours to **get through** the whole list of questions.', ['抄写', '完成', '评论', '重写'], 1, 'two hours 与 the whole list 说明把整份问题过完，get through 表示做完、处理完。若选“评论”，只表示发表看法，与 the whole list 的“过完全部”矛盾。'],
    ]],
    ['cloze', [
      [null, ['deal with', 'agree with', 'begin with', 'argue with'], 0, '第一段说家长决定“换一种方式处理这个问题”，下文给出的正是具体做法，所以是 deal with the problem。易错 agree with：它要接人或意见，不能接 the problem；begin with 只表示“以……开始”，argue with 是“与……争论”，都凑不出“换一种方式解决”。'],
      [null, ['simple', 'empty', 'noisy', 'late'], 0, 'on paper 与 the first morning 形成对照：纸上写起来简单，实际第一天就乱了。simple 承接后文“打印时间表、要求提前五分钟到”的轻描淡写。易错 empty 和 noisy：时间表本身无所谓“空”或“吵”；late 放入 looked ____ 会变成“看起来很晚”，下面却说准点出发，方向相反。'],
      [null, ['but', 'so', 'or', 'for'], 0, '前半句“准点出发”是顺利的，后半句 it did not stay together 是问题，前后相反，用 but。so 表结果，会与后文的混乱矛盾。'],
      [null, ['notice', 'decide', 'promise', 'refuse'], 0, '后一句说那两个孩子其实在路口等灯，说明走在前面的大人没有察觉少人：did not notice that two children were missing 是“没注意到少了两个人”。易错 decide、promise：两者都要求有人主动做出决定或许诺，与“谁也没发现”的情形相反；refuse 后接 that 从句读不出“没发现”。'],
      [null, ['behind', 'beside', 'above', 'inside'], 0, '一名大人走在队尾，为的是不让人掉队，leave somebody behind 是“把某人落在后面”。beside、inside 与“掉队”无关。'],
      [null, ['enough', 'also', 'ever', 'still'], 0, '前面给出速度“十五分钟一公里”，后面说这对最小的孩子来说够慢，slow enough for 是形容词 + enough 的固定搭配。易错 also、ever、still：三者都是副词，填进 slow ____ for 会破坏结构；still 还会把“够慢”说成“仍然慢”，与后面 for the youngest children 的评价不搭。'],
      [null, ['until', 'unless', 'although', 'because'], 0, '选一个等待地点，一直等到大家都跟上来，wait until 表示等到某个时刻或状态。易错 unless：它表条件，不接“等”这个动作；although 表让步，会把“等到齐”读成“尽管到齐”；because 要求因果，而 caught up 是等待的终点。'],
      [null, ['because', 'although', 'unless', 'instead'], 0, '“心情更好”与“路上有时间说话”是因果，用 because。although 会把因果说成让步，语义相反。'],
      [null, ['saved', 'cost', 'lent', 'wasted'], 0, '结合上句“校门口的车少了”，家长省下的是每周一小时的开车时间，save somebody an hour 表示省下时间。cost 是花费，方向相反。'],
      [null, ['so', 'but', 'or', 'if'], 0, '雨天有些家庭改开车，结果路面又忙起来，前后是因果，用 so。易错 but：它会把结果说成转折；or 是选择，if 是条件，都无法把“改开车”与“路面又忙”连成先后结果。'],
      [null, ['learned', 'borrowed', 'forgotten', 'repaired'], 0, 'that 从句写的是一条道理，属于“学到”。borrowed、repaired 都不能接一条道理作宾语。'],
      [null, ['not', 'also', 'even', 'only'], 0, '本句把 slowest member 与 fastest one 并置：要照顾最慢的那位，而不是最快的那位，逗号后是“X, not Y”式的同位否定，不是 not ... but 的成对结构。易错 only：它会把意思读成“只照顾最快的那个”，与本段主旨相反；also、even 放在这里语法不通。'],
      [null, ['tidy', 'heavy', 'quiet', 'narrow'], 0, '本段反复说“纸上看着行、路上却失败”，所以是“纸上看起来井井有条的时间表”。heavy、quiet、narrow 都不能评价一份时间表是否清楚好用。'],
      [null, ['before', 'after', 'while', 'since'], 0, '先在少数孩子中试一条新路线，再向全校公布，顺序是 before。易错 after：它会把先后倒过来，“公布之后再小范围试”与本段“先验证再推广”的意图相反；while 要求同时发生，since 表原因或“自从”，都不合。'],
      [null, ['spread', 'return', 'hide', 'break'], 0, '如果这条路线可行，步行巴士就可能“推广”到别的街道，spread to 表示扩散到。return、hide 与“别的街道”搭配不通。'],
    ], `
The road outside Woodfield Primary is busy at half past eight. Cars stop in the middle of the road, and children have to walk between them. Last autumn, a group of parents decided to [1] the problem in a different way.

Their idea was a “walking bus”: a bus route, but on foot. Children join at a stop near their home and walk to the school gate with two adults. On paper the plan looked [2]. The group printed a timetable and asked everyone to reach their stop five minutes early.

On the first morning the bus left on time, [3] it did not stay together. Some children walked quickly, while others stopped to look at the leaves. When the group reached the third stop, the adult at the front did not [4] that two children were missing. They were waiting at a crossing for the light to change.

The parents made two changes. One adult now walks at the back, so nobody is left [5]. They also wrote the walking speed on the timetable: about one kilometre in fifteen minutes, which is slow [6] for the youngest children. And they chose a corner where the group could wait [7] everyone had caught up.

By the second week, the number of cars outside the gate had fallen. The children arrived together and in a better mood, [8] they had time to talk on the way. One parent said the bus had [9] her an hour of driving each week.

The walking bus is not perfect. When it rains hard, some families drive instead, [10] the road is busy again. The parents accept this. What they have [11] is that a plan for a group has to suit its slowest member, [12] its fastest one. A timetable that looks [13] on paper can still fail on the pavement.

Next term the group hopes to add a second route. They will test it with a small number of children [14] announcing it to the whole school. If the route works, the walking bus may [15] to other streets.`],
    ['reading-1', [
      ['What does a new member receive for the yearly fee?', ['One plot, a key to the gate and a place at a monthly session.', 'A shed of their own and a wheelbarrow to keep.', 'All twelve plots and a set of tools.', 'A place on the waiting list for a family.'], 0, '第一段把新成员得到的东西列为三样：一块地、一把大门钥匙、每月一次入门课的名额，正确项正是这三样的合并。易错项把棚里的公用工具说成私有，或把等待名单说成新成员能拿到的东西。'],
      ['What does “these” in paragraph 2 refer to?', ['The twelve plots.', 'The forks, spades and wheelbarrow.', 'The keys to the gate.', 'The paths between plots.'], 1, '第二段说花园的棚里有叉、铲和手推车，“但这些属于所有人”。these 指前一句刚列举的三样工具。易错项 plots 是分给个人使用的，正与“属于大家”相反。'],
      ['Why are tall trees not allowed?', ['They cost more than small ones.', 'They take water from the tap.', 'They shade the plots next to them.', 'They block the path to the shed.'], 2, '第三段直接给出理由：tall trees 会 shade the plots beside them，遮住旁边地块的阳光。易错“从同一个水龙头取水”：水龙头是第二段讲浇水的来源，与树为什么被禁无关；“挡路”“价钱”原文都没有提。'],
      ['What happens if a member cannot visit for over a month?', ['The plot is sold to the council.', 'The member pays a larger fee.', 'Another family may use the plot until the member returns.', 'The member must return the key permanently.'], 2, '第四段说地块可能被借给等待名单上的家庭，“直到你回来”，即暂时借出。易错项说钥匙永久归还，文中没有这个要求。'],
      ['Why did the garden group put up this notice?', ['To teach readers how to grow vegetables.', 'To give the rules and arrangements of a shared garden.', 'To advertise a shop that sells garden tools.', 'To describe the history of a community hall.'], 1, '全文由费用、工具、路径、树高、闲置处理和入门课组成，都是在交代规则与安排。易错项“教人种菜”只对应最后一段一次入门课，撑不起全文目的。'],
    ], `
Grow Your Own at Mill Lane Garden

Mill Lane Garden has twelve small plots behind the community hall. Six are used by families who have gardened here for years; the other six are free this spring. For a small yearly fee, a new member receives one plot, a key to the gate, and a place at the beginners’ session on the first Sunday of each month.

A plot is about the size of a large table. Water comes from one tap near the gate. The garden has forks, spades and a wheelbarrow in the shed, but these belong to everyone. Please clean them and put them back before you leave; the shed is locked at dusk.

Keep the paths between plots clear, because the paths are shared. Small fruit trees are welcome if they stay below two metres, but tall trees are not: they shade the plots beside them. Produce is for your own use. If you have too much, put it on the table by the gate for others; please do not sell it.

The garden is run by members, not by the council. If you cannot visit for more than a month, tell the secretary. Your plot may then be lent to a family on the waiting list until you return. A plot that is not used for a full season is offered to the next name on the list.

The beginners’ session covers watering, soil and simple tools. You do not need to bring anything except gloves. Ask at the hall office, or come to the gate on a Saturday morning, when members are usually there.`],
    ['reading-2', [
      ['What was the main problem at September’s sale?', ['There were not enough clothes for the buyers.', 'Buyers found it hard to judge size and appearance.', 'The hall was closed before lunchtime.', 'Parents refused to bring shoes.'], 1, '第二段给出两个原因：标签尺码不等于孩子需要的尺码；衣服叠成一堆看不见样子。正确项把这两点合并转述。易错项说衣服不够，而第一段明说到中午还剩一半。'],
      ['Why was a tape measure placed beside each item in the photo?', ['To show that the item was almost new.', 'To give the real measurement of the item.', 'To show the price the group wanted.', 'To make the colours easier to see.'], 1, '第三段说每件衣服平铺拍照、旁边放软尺，紧接着说明相册按胸围或腰围排序，可见软尺用来给出真实尺寸。文中没有谈新旧、价格或颜色。'],
      ['What does the fall in returned items suggest?', ['The clothes were of better quality this year.', 'The group sold fewer items than last year.', 'Buyers chose more carefully before collecting.', 'The online album was hard to use.'], 2, '退回从 22 件降到 4 件，说明买家在看清尺寸和样子之后选得更准。易错“卖出的件数比往年少”：原文说从约六十件增到近两百件，方向相反；“质量更好”没提，全文只讲尺码与外观；“相册难用”与后文保留帮助台的做法不符，也解释不了退回下降。'],
      ['Why does the group keep a help desk?', ['To sell the remaining clothes at a lower price.', 'To help families who cannot use the online album.', 'To check that every buyer has paid.', 'To take new photos during the sale.'], 1, '最后一段说明并非每个家庭都有打印机或能打开相册的手机，所以留一张桌子让人现场看、现场摸。其余三项文中都没有依据。'],
      ['What can be inferred about the parent group’s attitude?', ['They will stop using the hall for future sales.', 'They think the old method was faster.', 'They accept that the new method does not suit everyone.', 'They believe photos can replace all other help.'], 2, '结尾保留人工方式并说“我们还能这样做”，说明他们承认线上相册不是人人适用。易错项说照片能取代一切，与保留帮助台的做法相反。'],
    ], `
Last September the parent group at Northgate School held a second-hand uniform sale in the hall. Parents brought in grown-out jumpers, skirts and shoes, and the group laid everything on long tables by size. By lunchtime, half the clothes were still there and several buyers had left without anything.

The group asked buyers what had gone wrong. Two answers came back again and again. First, the size on a label is not always the size a child needs: one brand’s “age 11” fits a much smaller child than another’s. Second, a buyer could not see what a jumper looked like when it was folded in a pile. People were opening bags and holding clothes against each other, which made the hall crowded.

This year the group tried a different method. Each item was photographed flat, with a tape measure beside it. Photos went into an online album, sorted by type and then by chest or waist measurement. Buyers chose items online and collected them at a two-hour window on Saturday. Unsold items stayed in the album for the next sale.

The number of items taken home rose from about sixty to nearly two hundred. Just as important, only four items came back, compared with twenty-two last year. The group is pleased, but it has not closed the tables completely. A help desk stays open during the collection window, because not every family has a printer or a phone that can show the album. “Some people just want to hold the jumper,” one parent said. “We can still do that.”`],
    ['insert', [
      [null, null, 2, '第一段说板上贴满纸却没人停下来看，本空要收住“问题在于太多，而不是太少”：Too many notices can hide the ones that matter 直接承接。易错“取下过期的纸”是第四段写日期时才谈的做法，位置不对。'],
      [null, null, 3, '上文让先判断哪些信息真的需要贴，下文两个例子分别对应“影响全班”和“只影响一个人”，本空必须是这条判断标准：Ask whether a notice affects everyone or only one class. 易错“取下过期的纸”是下一段的动作，“每周固定整理”是最后一段的做法，都不在这句要补的判断标准上。'],
      [null, null, 0, '上文说每类信息给一个固定区域，下文 It also makes the board look calmer 用 also 追加另一个好处，所以本空要先给出第一个好处：Readers then know where to look without reading every sheet. 易错“Take down anything whose date has passed.”是第四段写了日期之后才该做的动作；“Tidying on the same afternoon each week turns it into a habit.”是最后一段的收尾，都不在“分区的好处”上。'],
      [null, null, 4, '本段讲日期，下文说旧纸会挡住仍然有用的通知，本空应是动手取下的动作：Take down anything whose date has passed. 易错“给每张纸写日期”正是上一句已经交代的事；“每周固定整理五分钟”是最后一段的做法。'],
      [null, null, 1, '上文说每周末花五分钟整理，下文说定期清理的板子才会有人真看；中间需要一句把“固定时间整理”变成习惯：Tidying on the same afternoon each week turns it into a habit. 易错“取下过期的纸”是上一段已经说过的具体动作，这里要的是“变成习惯”。'],
    ], `
Walk down the corridor past the science rooms and you will find the class notice board. It is covered with paper: club times, lost pens, a photo of someone’s cat. Yet almost nobody stops to read it. [1]

Start by deciding what really needs to be on the board. [2] A notice about a changed homework deadline belongs there; a note about one person’s pencil case does not.

Then give each kind of news its own space. Keep the left side for dates that affect the whole class, and the right side for clubs and trips. [3] It also makes the board look calmer, and people are more likely to trust what they see.

Write a date at the top of every page, and a short line saying when the news stops being useful. [4] Old paper does not just look untidy; it covers the news that still matters.

Finally, tidy the board for five minutes at the end of each week. [5] A board that is cleared regularly becomes something people actually read.`,
      ['Readers then know where to look without reading every sheet.', 'Tidying on the same afternoon each week turns it into a habit.',
       'Too many notices can hide the ones that matter.', 'Ask whether a notice affects everyone or only one class.',
       'Take down anything whose date has passed.']],
    ['grammar', [
      [null, ['helped'], 'Last spring 提示过去，help 的规则过去式为 helped。'],
      [null, ['a'], 'fee 以辅音音素开头，第一次提到用 a small fee。'],
      [null, ['volunteers'], 'twenty 后接可数名词复数，volunteer 加 -s。'],
      [null, ['clearly'], '修饰动词 mark，用副词 clearly。'],
      [null, ['who', 'that'], '先行词 students 指人且在从句中作主语，用 who 或 that。'],
      [null, ['to drink'], 'remind somebody to do something，提醒某人做某事。'],
      [null, ['but', 'yet'], '早晨凉爽与仍摆两张水桌形成转折，用 but 或 yet。'],
      [null, ['counting'], 'finish doing something，finish 后接动词 -ing。'],
      [null, ['their'], '指 each runner 的用时，time 前用 their。'],
      [null, ['on'], '具体到某天上午用 on，on Monday morning。'],
    ], `
Last spring our class [1] (help) organise a charity run around the school field. Each runner paid [2] small fee, and the money went to a children’s hospital. We needed twenty [3] (volunteer) to stand along the route.

Our teacher asked us to mark the corners [4] (clear) so runners would not take a wrong turn. Two students [5] had bikes rode ahead and checked the path. The organiser reminded everyone [6] (drink) some water before the start. The morning was cool, [7] we still put out two water tables beside the track.

After we finished [8] (count) the money, we wrote a short report for the school website. Each runner received a card with [9] (they) finishing time on it, and the class put the report up [10] Monday morning.`],
    ['sentence', [
      ['I’m not sure ____.（这道题该怎么解）', ['how to solve this problem', 'how to work out this problem', 'how I can solve this problem', 'how I should solve this problem'], 'how to solve this problem。四种写法都成立：how + to do（solve / work out），以及 how + 主语 + can / should + do；不能写成疑问语序 how can I solve。'],
      ['The old benches ____ by the school last summer.（被换掉了）', ['were replaced', 'were changed', 'got replaced'], 'were replaced。last summer 定过去，benches 作主语用被动 were + 过去分词；主语是复数，不能写 was replaced。got replaced 口语可接受，正式书面优先 were replaced。'],
      ['While I ____ the poster, the lights went out.（正在涂色）', ['was colouring', 'was coloring', 'was painting'], 'was colouring。While 引出过去某一刻正在进行的动作，用 was + -ing；colour 的英式与美式拼写都接受。'],
      ['The monitor asked us to ____ after the meeting.（把椅子搬回原处）', ['put the chairs back', 'move the chairs back', 'return the chairs'], 'put the chairs back。ask somebody to do；back 表示放回原处，也可说 move ... back 或 return the chairs。'],
      ['The notice board is ____ for all the new posters.（不够大）', ['not big enough', 'not large enough'], 'not big enough。enough 修饰形容词时必须后置，否定式为 not + 形容词 + enough，不能写 not enough big。'],
    ]],
    ['email', [[
      '假设你是 Lin，负责学校开放日的失物招领处。家长 Mr Brown 参观时把一把黑伞落在报告厅。请给他写一封英语邮件，说明伞在哪里、什么时候可以来取、领取时需要说明什么，并欢迎他下次再来。正文约 40 个英语单词。',
      'Dear Mr Brown,\n\nYour black umbrella is at the lost-property desk beside the main hall. You can collect it any school day between nine and four. When you come, please tell the staff the date you visited and describe the handle. We hope to see you again.\n\nBest wishes,\nLin',
      ['内容（4 分）：伞在哪里、可取时间、领取需说明的信息、欢迎再来，各 1 分，缺一项扣 1 分。',
       '语言（4 分）：位置与时间表达准确，时态统一用一般现在时或 can；每处影响理解的错误扣 1 分，同一拼写错误反复出现只扣一次。',
       '格式（2 分）：有称呼和署名各 1 分；正文少于 30 词或多于 60 词扣 1 分。',
       '扣分示例：只写 “Your umbrella is in our school. Please come.” 有位置但没有时间、凭证和邀请，内容得 1 分；写成 “You can collect it in nine o’clock” 属语言错误，扣 1 分；结尾漏写署名再扣 1 分。',
       '自评规则：拿到成绩页后，先数正文词数是否落在 30–60 之间，再逐个问句核对——伞在哪里说清了吗？可取时间具体到时段了吗？领取要说明什么写了吗？结尾有没有欢迎再来？四项都答“是”，内容分即拿满；哪一项答“否”，那一项就是下次同类题目要先补的句子，不要靠加形容词凑字数。'],
    ]]],
  ];

  // ── Paper 07 ──────────────────────────────────────────────────────────────
  const paper7 = [
    ['dialogue', [
      ['—Do you still have the note I left on your desk?\n—____ I put it in the blue folder.', ['It’s a nice desk.', 'Yes, I kept it.', 'No, I’m not free.', 'You left at six.'], 1, '后句交代便条被放进了蓝色文件夹，说明“还留着”。其余三项分别评价桌子、回应邀请、说明时间，都不回答“还有没有”。'],
      ['—We’re short of helpers for the book sale.\n—____ I can come after my class at three.', ['What time does it end?', 'I’d rather not.', 'That’s a heavy box.', 'How much is it?'], 0, '后句给出“三点以后能来”，说明愿意帮忙但在确认时段，问结束时间才接得上。I’d rather not 与后句直接矛盾。'],
      ['—The lab is closed this afternoon.\n—____ We can do the experiment tomorrow morning.', ['I’ve lost my gloves.', 'It can wait.', 'The window is open.', 'It was cheaper.'], 1, '后句提出改到明天上午做实验，前句应表示“这件事可以等”，It can wait 正好接上。“我丢了手套”与实验改期无关；“窗户开着”“价格更便宜”也都接不上改期的提议。'],
      ['—Sorry, I took your umbrella by mistake.\n—____ I didn’t notice until it started raining.', ['That’s all right.', 'Mind the step.', 'It’s on the shelf.', 'You were first.'], 0, '对方道歉，回答说“没关系”并补一句自己也没发现，语义连贯。提醒小心台阶、说明书架位置、说明先后顺序，都答非所问；安慰与客套的话也不能替代对道歉的回应。'],
      ['—Could I borrow your notes for one evening?\n—____ Please bring them back before the quiz.', ['Sure, as long as you return them.', 'I don’t take notes.', 'The quiz is easy.', 'It’s near the door.'], 0, '后句提出“测验前还我”的条件，前句应是带条件的答应。若答“我不记笔记”，就直接否定了借出的可能，与后句矛盾。'],
    ]],
    ['words', [
      ['The two maps are **identical**, so you can use either one.', ['完全相同的', '画得很慢的', '过期的', '折叠的'], 0, 'either one 表示随便用哪一张都行，说明两张完全一样。易错“折叠的”：折叠是 folded，与“用哪张都行”无关。'],
      ['Our teacher **pointed out** that the graph had no title.', ['指出了', '加快了', '擦掉了', '延期了'], 0, 'that 从句指出的是具体缺陷，point out 意为指出问题。加快、擦掉、延期都不能把“没有标题”当成被交付的内容。'],
      ['The path **narrows** sharply after the bridge, so go slowly.', ['变窄', '变宽', '变平', '变亮'], 0, 'so go slowly 提示路况变差，narrows 表示变窄。变宽是 widens，与“慢行”的提示相反。'],
      ['Please **keep an eye on** the soup while I answer the phone.', ['照看一下', '尝一口', '端走', '倒掉'], 0, '说话人要去接电话，请对方代为看管正在煮的汤。尝、端、倒都不是“代为看着”的意思。'],
      ['The hall was **packed** with parents on the first night.', ['空荡的', '挤满人的', '破旧的', '整洁的'], 1, 'packed with parents 说明人多，packed 在这里表示挤满。空荡与 with parents 矛盾。'],
      ['He **apologised** for arriving late and explained the bus delay.', ['为……道歉', '为……付费', '为……庆祝', '为……投票'], 0, '介词 for 后接 arriving late 这一过错，apologise for 表示为某事道歉。易错“为……付费”：付费是 pay for，对象是钱而不是过错；“为……庆祝”是 celebrate，“为……投票”是 vote for，都接不上迟到这种失礼行为。'],
      ['The label on the box **warns** users not to open it in the rain.', ['提醒……不要', '允许', '要求', '帮助'], 0, 'not to open it in the rain 是警示内容，warn somebody not to do 表示提醒不要做。易错“允许”：允许是 allow somebody to do，语气正相反；“要求”是 ask/tell somebody to do，不带“否则有危险”的意味；“帮助”接 help somebody (to) do，也解释不了 not to。'],
      ['Her voice was so **faint** that we asked her to speak up.', ['微弱的', '生气的', '尖锐的', '快速的'], 0, 'speak up 是“说大声点”，说明原本音量太小，faint 指声音微弱。易错“尖锐的”：尖锐说的是音色，音量并不小，别人不会要求她说大声点；“生气的”“快速的”同样解释不了这一请求。'],
      ['The club meets **every other Friday**, starting next week.', ['每隔一个周五', '每个周五', '连续两个周五', '周五下午'], 0, 'every other + 名词表示“每隔一个”，即两周一次。易错“每个周五”：那是 every Friday，会把两周一回读成每周；“连续两个周五”要用 row 类表达，而不是 every other；“周五下午”是 Friday afternoon，都没有用到 other。'],
      ['We had to **give up** our seats to an elderly couple.', ['让出', '预订', '擦净', '修补'], 0, 'to an elderly couple 说明座位转给了别人，give up 在这里是让出。易错“预订”：预订是 book，方向相反；“擦净”“修补”是对物品的动作，而座位并没有被清洁或修理，只是换了使用者。'],
    ]],
    ['cloze', [
      [null, ['reading', 'cleaning', 'cooking', 'driving'], 0, '第一段把她的工作写成 reading aloud to the residents，读的是短篇故事，还给每个角色换了声音，所以是 reading。易错 cleaning、cooking、driving 与“书、故事、角色”都对不上。'],
      [null, ['bored', 'pleased', 'worried', 'angry'], 1, 'She expected the residents to be ____ when she finished 写的是她事先的预期，下一句 Instead the room was quiet 正说明预期落空：她本以为大家会高兴，结果一片安静，所以是 pleased。易错 bored：若填 bored，就成了“她本以为他们会无聊”，而 Instead 之后的反差（安静）反倒与该预期一致，逻辑说不通。'],
      [null, ['give', 'repeat', 'forget', 'hide'], 0, '老人就故事提了一个问题，而 Mei could not give the answer，即答不上来，正是她误以为“没人感兴趣”的起因。give an answer 是固定搭配。易错 repeat：重复只要把原话再说一遍，不存在被问住；forget 接 the answer 会变成“忘了这个答案”，与“当下答不出”不同；hide 是藏起来，更说不通。'],
      [null, ['questions', 'pictures', 'presents', 'letters'], 0, '后文 Mrs Lau 讲自家在港口开的小店、Mr Chen 讲年轻时造的船，讲的都是老人自己的经历，说明她问的是问题：ask somebody questions about something。易错 presents、letters：老人答的是经历，不是收到东西；pictures 也引不出“讲自己年轻时的事”。'],
      [null, ['talking', 'listening', 'writing', 'walking'], 0, '前一句写两位老人一个接一个讲自己的事，the talking went on until the tea arrived 表示谈话一直进行到茶点时间。易错 listening：本句主语是“谈话”本身，发出者是两位老人；writing 的主语应是 Mei；walking 与“讲到茶点”不搭。'],
      [null, ['until', 'unless', 'although', 'because'], 0, '“一直讲到茶点时间”表示持续到某一时刻，用 until。易错 because：它会把时间终点说成原因；unless 表条件，although 表让步，都交代不了“讲到茶点”这一界限。'],
      [null, ['listening', 'talking', 'reading', 'writing'], 0, '这一段写她合上书、改由老人讲，Most of the hour was spent ____ and writing 里与 writing 并列的是她自己在听，所以是 listening。易错 reading：她已把书合上，只在老人要求时才读一页；talking 会与“老人讲”重复，也丢掉“记”的另一半。'],
      [null, ['timetable', 'recipe', 'notice', 'map'], 0, '她要知道这一小时多长、之后赶哪班车，看的是时间表。易错 recipe 和 map：食谱回答“怎么做菜”，地图回答“往哪走”，都不回答“几点”；notice 通常只给一件事的时间和地点，撑不起“多长、赶哪班车”。'],
      [null, ['before', 'after', 'during', 'without'], 0, '她把听到的内容记下来，为的是下一周接着问；记完才回家，所以是 before she went home，这与 because 从句说的“下周要问这些事”前后一致。易错 after：那就成了回家以后才记，与“当场写下姓名和细节”矛盾；during 要接同时发生的事件，without 表“没有做”，都与事实相反。'],
      [null, ['strangers', 'neighbours', 'teachers', 'doctors'], 0, 'not to think of the residents as ____ 是 Mei 教新志愿者的第一句话：别把老人当成陌生人，要开口问、把人当熟人，这与她让志愿者“准备三个问题”的做法一致。易错 neighbours、teachers、doctors：文中没有交代志愿者与老人是邻居、师生或医患关系，属凭空补身份；而且这些身份都预设了已经认识，与“别当成陌生人”想强调的“主动去认识”相反。'],
      [null, ['start', 'close', 'copy', 'lose'], 0, '与后文对照：她原想用自己的声音“开启”一场谈话（start a conversation），结果发现老人要的是有人问、然后等。易错 close：她换的是做法而不是关掉活动，后文她仍每周到场；copy 和 lose 与 a conversation 搭配后都不是“开启”的意思。'],
      [null, ['so', 'but', 'or', 'for'], 1, '前句是她原来的想法（用自己的声音开启一场谈话），后句是老人真正的需要（有人问、然后等），两者对照，用 but。易错 so：填 so 就成了“因为老人需要有人问，所以她原想自己讲”，因果颠倒；or 表选择、for 表原因，都连不上这两句。'],
      [null, ['silence', 'reason', 'purpose', 'answer'], 0, '本段讲“问完要等”：Volunteers often fill the ____ with another question 是说志愿者常拿下一个问题把沉默填满，而 Mei 学会留一点。fill the silence 是固定搭配，后文 so an answer had room to grow 也指给回答留出空间。易错 answer：把“回答”填满，与紧接着“让回答有生长空间”自相矛盾；reason、purpose 与 fill ... with a question 搭配后都不成话。'],
      [null, ['recorded', 'bought', 'hid', 'counted'], 0, '她把听到的内容写进本子，供下一位志愿者接着问，所以是记录。易错 counted：计数只处理数量，留不住“孙女的名字、一座小镇、一种蛋糕”这类内容；bought 和 hid 更与“让下一位接着问”的目的相反。'],
      [null, ['listen', 'shout', 'sleep', 'argue'], 0, 'the most useful thing she did was to ____ well, not to read well 里与 read 并列，取动词原形，讲她最终最有用的不是“读得好”而是“听得好”，所以是 listen，与第一段的 reading 构成对照。易错 shout、argue：两者都与“留出沉默等对方说完”相反；sleep 更与“最有用的做法”不搭。'],
    ], `
Mei had volunteered at the care home for three months. Her job was [1] aloud to the residents on Saturday mornings. She chose short stories and read them well, with a different voice for each character. She expected the residents to be [2] when she finished.

Instead the room was quiet. One woman asked a question about the story, and Mei could not [3] the answer. She went home that evening sure that nobody was interested in the books, and that she had been wasting their time.

The next Saturday she tried something else. She closed the book and asked the residents [4] about their own lives. Mrs Lau described the shop her family had run near the harbour. Mr Chen talked about the boat he had built as a young man. Mei hardly opened the book at all, and the [5] went on [6] the tea arrived.

That afternoon Mei changed her plan for the whole term. She still brought a book, but she used it only when a resident asked her to read a page. Most of the hour was spent [7] and writing. She also began to arrive twenty minutes early, so she could look at the [8] and see how long she had, and which bus she needed to catch afterwards.

She wrote down each resident’s name and one or two things they had said, and did this [9] she went home, because she wanted to ask about those things the following week. Small details helped: a granddaughter’s name, a town, a kind of cake.

The home now has a small group of new volunteers every Saturday. Mei trains them herself. She tells them not to think of the residents as [10], and she asks them to prepare three questions before they come, not three pages to read.

What Mei had learned was simple. She had wanted to [11] a conversation with her own voice, [12] the residents mostly needed someone to ask and then wait. Volunteers often fill the [13] with another question. Mei learned to leave a little of it, so an answer had room to grow. She [14] everything she heard, and the next volunteer could begin where the last one stopped. In the end, the most useful thing she did was to [15] well, not to read well.`],
    ['reading-1', [
      ['What should a visitor who arrives after the gate closes do?', ['Wait in the car park until eight o’clock.', 'Walk in through the side path.', 'Wait until the 9.15 break to be let in.', 'Ask a guide to reopen the gate.'], 2, '文中说大门七点四十五开、八点十五关，迟到者“在九点十五的休息时段入场”，所以要在园外等到九点十五。易错“在停车场等到八点”：停车场只是等待地点，没有“八点入场”的安排。'],
      ['Why must torches be covered with red paper?', ['Red light is brighter for reading maps.', 'White light spoils other people’s night vision.', 'Red paper keeps the torch dry.', 'The field has no white bulbs.'], 1, '第二段明说白光会让别人难以看清天空，用红纸罩住是为了不破坏他人已经适应的黑暗视觉。易错“红光更亮”与原文方向相反。'],
      ['What happens if the sky is completely overcast?', ['Visitors are asked to come again the following month.', 'The shared telescopes are packed away for the month.', 'The evening is held on the next clear Thursday.', 'Groups of more than six write a week early.'], 2, '第四段说若天色完全阴沉，活动改到下一个晴朗的周四，决定在当天下午四点前登在网站上。易错“下个月再来”：原文改的是日期不是月份，周四就在同一个月内；“共用望远镜收起一个月”原文没写，阴天只改日期；“六人以上提前一周报名”是末段报名的规矩，回答的是“怎么加入”。'],
      ['What is provided for visitors who have no telescope?', ['A printed star map.', 'A place at one of the shared telescopes.', 'A seat inside the warm room.', 'A short talk before the gate opens.'], 1, '第四段说场上架了共用望远镜、每个都要排队，并明说 You do not need your own instrument，由导览员替你架好仪器、指给你看哪里，所以没有设备的人排共用镜即可。易错“打印星图”：星图在第二段写作 if you have one，是可带可不带，不是活动方提供的；“室内座位”和“开门前的讲话”都不解决“没有望远镜”这一具体困难。'],
      ['What is the purpose of the last paragraph?', ['To explain the history of the field.', 'To give the monthly dates and say how to join.', 'To warn readers about the price of telescopes.', 'To compare two places for watching stars.'], 1, '末段给出每月日期、免费和报名邮箱，属于告知时间与参加方式。易错“提醒价格”：文中明说 no charge。'],
    ], `
Night Sky Evening — Hillside Field

Join us on the first Thursday of each month for an evening of star watching. Gates open at 7.45 and close at 8.15. If you arrive after the gate is closed, please wait in the car park; latecomers are admitted at the 9.15 break.

Wear warm clothes and bring a torch, a printed star map if you have one, and a flask. White light makes it hard for everyone else to see the sky, so cover your torch with red paper before you enter. The red light is enough to read a map by, and it will not spoil other visitors’ eyes.

Meet at the notice board by the gate at 8.00 for a short talk. Guides will then walk with you to the viewing area, which is a flat part of the field away from the road. Please keep to the marked path, because the ground beyond it is soft after rain. Shining a torch at another visitor’s telescope is not allowed.

Shared telescopes are set up on the field, and there is a queue for each one. You do not need your own instrument: a guide will set up a telescope for you and show you where to look. If the sky is completely overcast, the evening is moved to the next clear Thursday; the decision is posted on our website by four o’clock on the day.

There is no charge. The next dates are 5 March, 2 April and 7 May. To join, send one email to the address on the website with the number of people in your group. Groups of more than six should write a week early.`],
    ['reading-2', [
      ['What was the problem with the old paper timetable?', ['It was printed in the wrong colour.', 'It was often out of date and hard to read.', 'It listed only one bus an hour.', 'It was kept inside the driver’s cab.'], 1, '第一段说末班车从六点十分改到六点二十五分，纸表没换，两周里人们按旧时间在雨里等、然后走路回家；第二段说雨水从玻璃一角渗进去把字迹弄花，还有人把电话号码写在星期日那一栏上。正确项是这两处合并：过时、又难读。易错“一小时只有一班”：原文没有提班次密度，属凭空补；“颜色印错”“放在司机室里”也都没有依据。'],
      ['What did the village do after the first screen was put up?', ['Removed it and returned to paper.', 'Moved it to a brighter wall and made the letters larger.', 'Added a second screen at the shop.', 'Asked the bus company to change the route.'], 1, '第三段给出两处改动：屏幕移到邮局墙上（那里整晚亮灯）并把字体放大。易错“拆掉”：会上讨论过拆除，但结论是改而不是拆。'],
      ['Why does the screen show a countdown as well as the timetable?', ['To sell more tickets.', 'To help people decide whether to wait.', 'To replace the printed timetable entirely.', 'To warn drivers about road works.'], 1, '第四段引司机的话说乘客最想知道还要等多久，并说倒计时帮人决定“等还是走”。纸表仍留在候车亭，所以“完全取代”不对。'],
      ['What does the village’s experience suggest?', ['A new device should be tested with the people who use it.', 'Paper timetables are always better than screens.', 'Screens are too expensive for small villages.', 'Bus times change too often to print.'], 0, '两次调整（换位置、加大字号、加倒计时）都来自乘客和司机的反馈，结尾说相关的人先看最终方案再定，说明新设备要与使用者一起试用。其余三项都没有依据或与结论相反：文中没说纸表更好、没谈价格，也没说班次改动太频繁。'],
      ['Which sentence best describes the writer’s attitude?', ['The writer doubts that the screen will last.', 'The writer thinks the change was worth the trouble.', 'The writer prefers the old paper timetable.', 'The writer blames the bus company.'], 1, '末段说加倒计时之后问司机的人少了，司机也不用在每一站解释延误；作者把这两个结果与“两位居民仍念旧”并置，可判断作者认为这番折腾值得。易错“怀疑屏幕能否用久”：文中没有这类保留意见；“更爱旧纸表”只是两位居民的态度，作者拿它作对照而非自述立场；“责怪公交公司”更无依据，公司只改了时刻，没换纸表的是村里。'],
    ], `
The bus shelter in Little Hampton had a paper timetable behind glass for thirty years. It worked well enough until the bus company changed the last service of the day from ten past six to twenty-five past six. The paper was not replaced. For two weeks, people stood in the rain at the old time, and then walked home.

The paper had other problems. Rain got in through a corner of the glass and made the ink run. Someone had written a phone number across the Sunday column. The parish council decided to put up a screen showing the times, and paid for it from a small fund.

The first screen lasted a month. It was fixed to the wall of the closed shop, which is on the shaded side of the road. In winter, the letters were hard to read from four o’clock, and older residents said they could not see them at all. Removing the screen was discussed at a meeting; instead, the council moved it to the post office wall, where a lamp is on all evening, and used a larger typeface.

A second change came from the drivers. They pointed out that passengers mainly want to know how long they have to wait for the next bus, not what left an hour ago. The screen now shows a countdown as well as the timetable. A small printed card below it explains what to do if the screen stops working, and the paper timetable stays in the shelter for anyone who prefers it.

Not everyone is pleased. Two residents said they missed the paper, and one said the screen is too bright at night. But since the countdown was added, fewer people have asked the driver when the next bus leaves, and the driver of the six twenty-five says he no longer has to explain the delay at every stop. The council has now asked the drivers and a group of regular passengers to look at a final design before anything else is fixed.`],
    ['insert', [
      [null, null, 1, '第一段只列了一天要带的水、食物和一件轻便防水衣，接着就是 nothing more，本空要回答“为什么不必多带”：Signs at every junction show the way, and the walk ends before dark. 易错“A pack that is held close to your body will not swing about.” 和“Set the straps so the bag sits between your shoulders and your hips.”讲的都是背包怎么背，回答不了“带的东西为什么少”；“The forecast decides where things go in your bag.”属最后一段的装包话题。'],
      [null, null, 3, '下文先比较背带过低会压肩、过高会撞头，再把重心转到装包，所以本空就是调背带：Set the straps so the bag sits between your shoulders and your hips. 易错“Choose a pair with a thick sole that grips the ground, and wear it in first.”讲的是鞋，隔了一段才出现；“The forecast decides where things go in your bag.”是全文最后一空的内容，都不在“背带高低”这一句上。'],
      [null, null, 4, '上文要求把重物贴近背部、不要放在包底，下文说背包不乱晃能省力，中间这句要交代“贴身”的直接结果：A pack that is held close to your body will not swing about. 易错“Set the straps so the bag sits between your shoulders and your hips.”上一段已经说过，重复；易错“Choose a pair with a thick sole that grips the ground, and wear it in first.”跳到鞋上，与本句“背法”不接。'],
      [null, null, 0, '上文说薄底会硌脚、扭脚会让行程提前结束，本空必须给出对鞋的要求：Choose a pair with a thick sole that grips the ground, and wear it in first. 易错“Set the straps so the bag sits between your shoulders and your hips.”与“A pack that is held close to your body will not swing about.”都还在讲背包，接不上“鞋”；易错“The forecast decides where things go in your bag.”属下一段的装包。'],
      [null, null, 2, '上文说出发前一晚看预报，下文说可能下雨就把防水衣放在最上面，本空要把两者连起来：The forecast decides where things go in your bag. 易错“Signs at every junction show the way, and the walk ends before dark.”回答的是第一段“为什么不必多带”；易错“Choose a pair with a thick sole that grips the ground, and wear it in first.”属上一段的鞋，与“装包顺序”无关。'],
    ], `
A day walk along a marked trail is easier than it looks. You need water, food for one day and a light waterproof, nothing more. [1]

Start with the bag itself. [2] A bag that sits low on your back will pull at your shoulders by the afternoon, while one that rides too high will hit your head on low branches.

Then think about weight. Put the heavy items, such as your water bottle, close to your back, not at the bottom of the bag. [3] A bag that stays still uses far less energy than one that swings from side to side.

Your shoes matter as much as the bag. A thin sole lets you feel every stone, and a turned ankle can end the walk early. [4]

Check the forecast the evening before you leave. [5] If rain is likely, put the waterproof at the top of the bag, where you can reach it without unpacking everything.

Finally, tell someone where you are going and when you expect to be back. Trails are usually well marked, but a path can be closed after heavy rain.`,
      ['Choose a pair with a thick sole that grips the ground, and wear it in first.', 'Signs at every junction show the way, and the walk ends before dark.',
       'The forecast decides where things go in your bag.', 'Set the straps so the bag sits between your shoulders and your hips.',
       'A pack that is held close to your body will not swing about.']],
    ['grammar', [
      [null, ['joined'], 'Last summer 提示过去，join 的规则过去式为 joined。'],
      [null, ['an'], 'hour 的 h 不发音，以元音音素开头，用 an。'],
      [null, ['bags'], 'two 后接可数名词复数，bag 要加 -s 变成 bags；此处说的是每个志愿者领两个垃圾袋。'],
      [null, ['carefully'], '修饰动词 picked，用副词 carefully。'],
      [null, ['who', 'that'], '先行词 the student 指人且在从句中作主语，用 who 或 that。'],
      [null, ['to wear'], 'tell somebody to do something，告诉某人做某事。'],
      [null, ['but', 'yet'], 'It rained lightly all morning, ____ nobody wanted to stop. 逗号后是并列分句，前后是转折：下雨却没人想停，用 but 或 yet。不能填 although / though：这两个连词引出的让步从句后置时语法上并非不可，但语义会变成“尽管没人想停”，把“没人想停”当成已知的让步前提；本句是两个并列事实的转折（下了一上午小雨，却没人想停），用 but 或 yet 才是对等的并列。'],
      [null, ['collecting'], 'stop doing 表示停止正在进行的动作；此处是停下捡拾、改为称重，用 -ing。'],
      [null, ['its'], '指 river 自己的河岸，bank 前用 its。'],
      [null, ['in'], 'take part in + 活动，此处把 take part 与 the clean-up 连起来，填 in。'],
    ], `
Last summer our class [1] (join) a river clean-up with a local group. We met at eight in the morning and were given [2] hour of training beside the bridge. Each of us received gloves, a stick with a hook and two large [3] (bag).

We worked along the west bank and picked up rubbish [4] (careful), so that nothing sharp could cut through a glove. The student [5] found a whole bicycle wheel was given a special bag. Our teacher told everyone [6] (wear) boots, because the mud near the water was deep. It rained lightly all morning, [7] nobody wanted to stop.

By noon we had filled forty bags. We stopped [8] (collect) rubbish and weighed what we had found. The group will return to the river and clean [9] (it) bank again next spring, and our class hopes to take part [10] the clean-up again.`],
    ['sentence', [
      ['Could you tell me ____?（下一班车什么时候开）', ['when the next bus leaves', 'when the next bus will leave', 'when the next bus is leaving'], 'when the next bus leaves。宾语从句用陈述语序；leaves、will leave、is leaving 都成立，但不能写 when does the next bus leave。'],
      ['The windows ____ before the storm arrived.（被关上了）', ['were closed', 'had been closed', 'were shut'], 'were closed。arrived 是过去，关窗更早，用 were closed 或过去完成被动 had been closed 都成立；shut 的过去分词同形，也可接受。'],
      ['Look! The children ____ a snowman in the garden.（正在堆）', ['are making', 'are building'], 'are making。Look 提示现在进行时；snowman 的常用搭配是 make a snowman，也可说 build a snowman。'],
      ['It is important ____ before you cross.（先看两边）', ['to look both ways', 'to check both ways'], 'to look both ways。It is + 形容词 + to do 结构；表示“向两边看”的固定说法是 look both ways（也可说 check both ways），不能说 look both sides。'],
      ['The box was ____ for me to carry alone.（太重）', ['too heavy', 'far too heavy'], 'too heavy。too + 形容词 + for somebody + to do 表示“太……以至于不能”；far too heavy 加强语气也正确。'],
    ]],
    ['email', [[
      '假设你是 Wen。同学 Ivy 下周要在升旗仪式上用英语做一分钟发言，她很紧张。请给她写一封英语邮件，建议她讲什么、怎么练、什么时候练，并说明这样安排的理由。正文约 40 个英语单词。',
      'Dear Ivy,\n\nTell us how you learned to ride a bike; it is a story only you can tell. Practise it aloud twice every evening and record yourself once. Short daily practice is better than one long rehearsal, because you will remember the rhythm.\n\nBest wishes,\nWen',
      ['内容（4 分）：发言内容、练习方式、练习时间、理由各 1 分，缺一项扣 1 分。',
       '语言（4 分）：建议句用一般现在时或 should；每处影响理解的错误扣 1 分，同一错误反复出现只扣一次。',
       '格式（2 分）：有称呼和署名各 1 分；正文少于 30 词或多于 60 词扣 1 分。',
       '扣分示例：只写 “Don’t worry. You can do it.” 无内容建议、无练法、无理由，内容得 0 分；写成 “You should practices it every evening” 属语言错误，扣 1 分；全篇没有署名，格式只得 1 分。',
       '自评规则：拿到成绩页后，先数正文词数，再逐个问句核对——内容建议具体吗？怎么练写清楚了吗？什么时候练有明确时间吗？理由用 because 或 so 说清了吗？四项都答“是”，内容分即拿满；哪一项答“否”，那一项就是下次同类题目要先补的句子，别用 “Try your best” 这类空话占词数。'],
    ]]],
  ];

  const banks = [paper6, paper7];
  const numbers = [6, 7];

  window.EXAM_HIGH_SCORE_MOCK_META = { numbers, positions, clozeSkills };

  window.EXAM_HIGH_SCORE_MOCK_BANKS = banks;

  /* Optional integration helper. Extends the constructor's answer-position and
     cloze-skill tables in place (once), then builds papers 06 and 07 through
     the existing makePaper, so question ids, points and option order stay in
     the hands of paper-mock.js. */
  window.installHighScoreMocks = function installHighScoreMocks(makePaper, positionTable, skillTable) {
    if (typeof makePaper !== 'function') throw new TypeError('installHighScoreMocks needs makePaper');
    if (!Array.isArray(positionTable) || !Array.isArray(skillTable)) {
      throw new TypeError('installHighScoreMocks needs the positions and clozeSkills arrays');
    }
    if (positionTable.length < numbers[0] - 1) {
      for (let i = positionTable.length; i < numbers[0] - 1; i += 1) positionTable.push(null);
    }
    if (skillTable.length < numbers[0] - 1) {
      for (let i = skillTable.length; i < numbers[0] - 1; i += 1) skillTable.push(null);
    }
    numbers.forEach((number, index) => {
      positionTable[number - 1] = positions[index];
      skillTable[number - 1] = clozeSkills[index];
    });
    return numbers.map((number, index) => makePaper(number, banks[index]));
  };
})();

