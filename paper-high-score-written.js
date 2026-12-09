/* Original high-score written practice for the 3+ certificate exam.
   Paper ids start with high-score- so they never collide with focus-* topics.
   Question numbers stay local to each paper, as in paper-focus.js.
   Each object keeps the focus schema (id, title, sections[{id, title, questions, passage}]) and adds minutes.
   paper.js only draws `reference` (text) and `rubric` (list of lines), so every teaching note lives there:
   wrong answers are appended to reference, and the writing checklist, deduction examples and the weaker sample
   are appended to rubric. No field is kept that the engine would never render. */
window.EXAM_HIGH_SCORE_WRITTEN = (() => {
  const markers = (text) => text.trim().replace(/\[(\d+)\]/g, '[$1] ____');
  const blankPrompt = (n, cued) => `填第 ${n} 空（${cued ? '用括号内词的适当形式' : '填一个词或简短词组'}）。`;
  /* accepted 第一项是首选写法，其余是同义或同样成立的写法，都参与自动判分。
     题面只说「填什么形式」，绝不出现任何一个可接受答案。 */
  const gap = (n, cued, primary, variants, reference, commonErrors) => {
    const wrong = (commonErrors || []).map((item) => `✗ ${item.answer}——${item.why}`).join('；');
    return {
      id: String(n), points: 2,
      prompt: blankPrompt(n, cued),
      accepted: [primary, ...variants],
      reference: wrong ? `${reference}\n错误示例：${wrong}` : reference,
    };
  };
  /* 完成句子：意思对、结构对即可。没列进 accepted 的说法不直接判错，交卷后按语义核对、可给部分分。 */
  const sentence = (n, prompt, accepted, reference) => ({
    id: String(n), points: 3, prompt, accepted, reference, reviewUnmatched: true,
  });
  const email = (prompt, reference, rubric) => ({
    id: '1', points: 10, openEnded: true, prompt, reference, rubric,
  });
  const paper = (id, title, minutes, sectionId, sectionTitle, questions, passage) => ({
    id: `high-score-${id}`, title, minutes,
    sections: [{ id: sectionId, title: sectionTitle, questions, passage }],
  });

  const grammarOne = paper('grammar-1', '高分书面 · 篇章语法填空（一）', 10, 'grammar', '篇章语法填空 · 屋顶花园', [
    gap(1, true, 'decided', [], 'decided。Two years ago 把这一段的动作定在过去；decide 的过去式是 decided。', [
      { answer: 'decide', why: '原形不能表示已经发生的事。' },
      { answer: 'was decided', why: '这里是班里自己作决定，不是被动。' },
    ]),
    gap(2, true, 'careful', [], 'careful。空后是名词 plan，要用形容词；care 是名词或动词，不能直接修饰 plan。', [
      { answer: 'carefully', why: '副词一般不能直接放在名词前修饰它。' },
      { answer: 'care', why: 'care 不是形容词，a care plan 不是这个意思。' },
    ]),
    gap(3, true, 'tomatoes', [], 'tomatoes。and beans 并列，说的是多个西红柿；tomato 是可数名词，复数加 -es。', [
      { answer: 'tomato', why: '这里不是一类事物，而是好几颗。' },
      { answer: 'tomatos', why: 'tomato 的复数要加 -es。' },
    ]),
    gap(4, true, 'lighter', [], 'lighter。than 提示比较级；light 是单音节形容词，比较级加 -er。', [
      { answer: 'light', why: '有 than 就要用比较级。' },
      { answer: 'more light', why: '单音节词 light 直接加 -er，不用 more。' },
    ]),
    gap(5, false, 'but', ['yet', 'although', 'while'], 'but。前半句说每天都浇水，后半句说叶子还是发蔫，still 提示前后是对比关系：but、yet 表转折，although、while 表让步或对比，都成立。', [
      { answer: 'so', why: 'so 引出结果；浇水不是叶子发蔫的原因。' },
      { answer: 'because', why: '后半句讲的是结果，不是浇水的原因。' },
    ]),
    gap(6, true, 'to collect', [], 'to collect。how to do 表示「怎样做」，how 后面接不定式。', [
      { answer: 'collect', why: 'how 后面不能直接跟动词原形。' },
      { answer: 'collecting', why: 'how doing 不成立；how about doing 才是那个结构。' },
    ]),
    gap(7, true, 'slowly', [], 'slowly。空里修饰动词 grew，要用副词；slow 是形容词。', [
      { answer: 'slow', why: '形容词不能修饰动词 grew。' },
    ]),
    gap(8, true, 'had become', ['became'], 'had become。By the following June 指过去某个时间点（第二个六月）之前已经完成的转变，标准答案是过去完成时；口语叙事里也有人用一般过去时 became，但考试按「by + 过去时间」判，优先写 had become。后文 liked 也是过去时。', [
      { answer: 'has become', why: '后文 liked 是过去时，has become 会把时间拉到现在。' },
      { answer: 'become', why: '缺助动词，这里要完成时。' },
    ]),
    gap(9, false, 'where', ['in which'], 'where。先行词是 place，从句 students liked to rest at noon 主宾齐全，缺的是「在那里」这层地点意思，所以用关系副词 where；用「介词 + which」表达同一意思也成立（如 in which），两者都对。', [
      { answer: 'which', why: '关系代词 which 要在从句里充当主语或宾语，这里主宾都齐全。' },
      { answer: 'that', why: 'that 不能在从句里代替地点状语。' },
    ]),
    gap(10, true, 'have been picked', [], 'have been picked。Since then 表示从过去到现在；蔬菜是「被摘」的，用现在完成时的被动。', [
      { answer: 'are picked', why: '忽略了 Since then 表示持续到现在这一层。' },
      { answer: 'have picked', why: '蔬菜是被摘的，要用被动。' },
    ]),
  ], markers(`
Two years ago, our class [1] (decide) to build a small garden on the roof of the science building. Nobody believed that plants could grow there: the roof was hot, dry and far from any tap. Our teacher, Ms Chen, asked us to make a [2] (care) plan before we carried anything upstairs.

We planted [3] (tomato) and beans in old wooden boxes. The boxes turned out to be [4] (light) than we had expected, so two students could carry one together. Every morning before class, one group watered the plants, [5] the strong sun still made the leaves look tired. Ms Chen then showed us how [6] (collect) rainwater from the roof and store it in a big tank beside the stairs. After that, the plants grew [7] (slow) but safely.

By the following June, our garden [8] (become) the quietest place [9] students liked to rest at noon. Since then, the vegetables [10] (pick) every Friday by a different group and sent to the school kitchen. We have kept the project going for two years, and the roof is no longer the hottest corner of our school.`));

  const grammarTwo = paper('grammar-2', '高分书面 · 篇章语法填空（二）', 10, 'grammar', '篇章语法填空 · 工具图书馆', [
    gap(1, true, 'sounds', [], 'sounds。主语 The idea 是单数；这一段说现在的一般情况，用一般现在时。', [
      { answer: 'sound', why: '主语是单数，动词要加 -s。' },
      { answer: 'sounded', why: '这一段讲现在的情况，不是过去。' },
    ]),
    gap(2, true, 'were returned', ['have been returned', 'are returned'], 'were returned。括号里给的是 return，只能填 return 的某种形式，不能换成同义词。工具是「被还回来」的，要用被动。三种时态都说得通：把刚过去那一周当成一个完整的过去时段，用一般过去时的被动（were returned）；把还回来的结果延续到说话时，用现在完成时的被动（have been returned）；把每个星期六都有人还工具当成习惯，用一般现在时的被动（are returned）。', [
      { answer: 'returned', why: '工具不会自己去还，这里要用被动。' },
      { answer: 'had been returned', why: '前面没有过去的参照点，主句 look through 是现在时，用过去完成时不成立。' },
      { answer: 'were handed back', why: '括号只给了 return，换成 hand back 这种同义短语不算按提示作答。' },
    ]),
    gap(3, true, 'is repaired', [], 'is repaired。主语的中心词是 A tool，单数；工具是被修的，用一般现在时的被动。', [
      { answer: 'repair', why: '缺被动；工具不会自己修好。' },
      { answer: 'are repaired', why: 'with a loose handle 只是修饰语，中心词是单数 a tool。' },
    ]),
    gap(4, true, 'are given', [], 'are given。new users 是复数；这一句和后面的 shown 并列，都用被动。', [
      { answer: 'give', why: '用户是「被给」指南的；后面的 shown 也提示这里用被动。' },
      { answer: 'is given', why: 'new users 是复数，不用 is。' },
    ]),
    gap(5, true, 'safely', [], 'safely。空里修饰 use each machine，要用副词。', [
      { answer: 'safe', why: '形容词不能修饰动词 use。' },
    ]),
    gap(6, false, 'than', [], 'than。would rather do A than do B 是比较结构，前后都用动词原形。', [
      { answer: 'then', why: 'then 是「然后」，不能连接比较。' },
      { answer: 'to', why: 'would rather ... than ... 这里不用 to。' },
    ]),
    gap(7, true, 'to make', [], 'to make。借缝纫机是为了做一个包，用不定式表示目的。', [
      { answer: 'make', why: '两个动词连用，要用 to 说明目的。' },
      { answer: 'making', why: 'making 在这里不能表示目的。' },
    ]),
    gap(8, false, 'an', [], 'an。afternoon 以元音音素开头，用 an；in an afternoon 表示用一个下午。', [
      { answer: 'a', why: 'afternoon 开头是元音音素，用 an。' },
      { answer: 'the', why: '这里不是特指某一个下午。' },
    ]),
    gap(9, true, 'more difficult', [], 'more difficult。something 被形容词修饰时形容词放在后面；difficult 是多音节词，比较级用 more。', [
      { answer: 'difficulter', why: 'difficult 是多音节词，比较级用 more difficult。' },
      { answer: 'most difficult', why: '这里拿下一次和这一次比，不是最高级。' },
    ]),
    gap(10, false, 'on', [], 'on。具体到某一天（the first Sunday）前面用 on。', [
      { answer: 'in', why: 'in 多用于月份、年份这样较长的时段。' },
      { answer: 'at', why: 'at 用于具体时刻。' },
    ]),
  ], markers(`
A tool library opened in our neighbourhood last month. Instead of buying a drill for one small hole, people can borrow one for a day. The idea [1] (sound) simple, but it saves families both money and space.

Eight volunteers run the library. Every Saturday morning, they look through the tools that [2] (return) during the week. A tool with a loose handle [3] (repair) before it goes back on the shelf, and new users [4] (give) a short guide. They are also shown how to use each machine [5] (safe).

Most visitors live in small flats. They would rather borrow a ladder [6] keep one under the bed for years. Last week, a student borrowed a sewing machine [7] (make) a bag from old jeans. “I finished it in [8] afternoon,” she said. “Next time I want to try something [9] (difficult).”

The library also holds a free class [10] the first Sunday of every month, when an old repairer teaches simple skills. “People come for the tools,” he says, “and stay for the neighbours they meet.”`));

  const sentenceOne = paper('sentence-1', '高分书面 · 完成句子（一）', 8, 'sentence', '完成句子 · 校园活动', [
    sentence(1, 'Could you tell me ____?（图书馆周末几点关门）', [
      'what time the library closes at the weekend',
      'what time the library closes on weekends',
      'what time the library closes on the weekend',
      'when the library closes at the weekend',
      'when the library closes on weekends',
      'when the library closes on the weekend',
    ], 'what time the library closes at the weekend。间接问句用陈述语序（the library closes），不要写成 does the library close；what time 和 when 都可以。'),
    sentence(2, 'The notice says the workshop ____.（将在三楼举行）', [
      'will be held on the third floor',
      'will take place on the third floor',
      'is going to be held on the third floor',
      'is going to take place on the third floor',
    ], 'will be held on the third floor。活动「被举行」用 be held；take place 本身不带被动，意思一样。楼层用 on。'),
    sentence(3, 'I ____ when the rain started.（正在操场跑步）', [
      'was running on the playground',
      'was running on the sports field',
      'was running on the sports ground',
      'was running around the playground',
      'was running on the school playground',
    ], 'was running on the playground。过去某一刻正在做，用过去进行时；「操场」playground、sports field 都可以。'),
    sentence(4, '____, please turn off the lights.（你离开教室之前）', [
      'Before you leave the classroom',
      'Before leaving the classroom',
      'Before you go out of the classroom',
    ], 'Before you leave the classroom。before 后面可以接句子，也可以接 doing（before leaving）；主句是祈使句，前面这半句不用 will。'),
    sentence(5, 'Our teacher asked us to ____.（把书放回原处）', [
      'put the books back',
      'put the books back in place',
      'put the books back where they were',
      'return the books to their places',
      'put the books back on the shelf',
    ], 'put the books back。put ... back 就是「放回原处」；return the books to their places 意思相同，也可以。'),
  ]);

  const sentenceTwo = paper('sentence-2', '高分书面 · 完成句子（二）', 8, 'sentence', '完成句子 · 日常表达', [
    sentence(1, 'It is ____ to hand in the form before Friday.（很重要的）', [
      'very important',
      'quite important',
      'really important',
      'extremely important',
    ], 'very important。It is + 形容词 + to do 是这一句的骨架；中文是「很重要」，程度上要有 very / quite / really / extremely 这类词。只写 important 语法没错，但漏了「很」这层意思，交卷后会进人工核对，按「意思完整度」只给部分分（如 1–2 分）。'),
    sentence(2, 'She practises speaking English ____.（每天半小时）', [
      'for half an hour every day',
      'for half an hour a day',
      'half an hour every day',
      'half an hour a day',
      'for thirty minutes every day',
      'for thirty minutes a day',
    ], 'for half an hour every day。持续多久用 for + 时间段，频率用 every day / a day；口语里表示持续时间的短语可以省掉介词，所以 half an hour every day 这种不带 for 的写法也常见，两种都能接受。半小时写 half an hour 或 thirty minutes 都行。'),
    sentence(3, 'The more you practise, ____.（你进步得越快）', [
      'the faster you will improve',
      'the faster you will make progress',
      'the faster you improve',
    ], 'the faster you will improve。「the + 比较级，the + 比较级」；后半句用陈述语序，will 可以省。中文落点是「越快」，所以要出现 faster（或 more quickly）这一层。只写 the more progress you will make 是「进步越多」，没有回应「越快」，交卷后会进人工核对，按意思缺一半给部分分（如 1–2 分）。'),
    sentence(4, 'He was so tired that he ____.（一躺下就睡着了）', [
      'fell asleep as soon as he lay down',
      'fell asleep as soon as he lay on the bed',
      'fell asleep the moment he lay down',
      'went to sleep as soon as he lay down',
      'fell asleep as soon as he lay on his bed',
    ], 'fell asleep as soon as he lay down。so ... that 后面接结果；「一……就……」用 as soon as 或 the moment，两个动作都用过去式（lie 的过去式是 lay）。'),
    sentence(5, 'We are looking forward to ____.（再次见到你）', [
      'seeing you again',
      'meeting you again',
      'seeing you once again',
    ], 'seeing you again。look forward to 的 to 是介词，后面用 doing；see 和 meet 意思接近，都可以。'),
  ]);

  const emailOne = paper('email-1', '高分书面 · 应用写作（一）', 20, 'email', '应用写作 · 申请志愿项目', [
    email('你叫 Lin。市图书馆在招周末陪读志愿者，你想报名。给负责人 Ms Lee 写一封英语邮件：说明你想参加的项目、你周末能来的时间、你与孩子相处的经验，并问一个关于培训的问题。正文约 40 个英语单词，写清称呼和落款，不写真实姓名、学校或联系方式。',
      'Dear Ms Lee,\n\nI would like to join the weekend reading programme at the city library. I am free on Saturday mornings, and I have helped younger children with reading at the community centre. Could you tell me whether new volunteers receive any training?\n\nYours sincerely,\nLin',
      [
        '内容 4 分：①写明申请的是哪个项目（1 分，要点出「周末陪读」；只写 the programme 不算）②周末能来的时间（1 分）③与孩子相处的经验（1 分，只写「喜欢书和孩子」不算经验）④一个关于培训的具体问题（1 分）。',
        '语言 4 分：①句子完整、能一次读懂（2 分）②时态与常用搭配基本正确（1 分）③指代和连接清楚（1 分）。',
        '格式 2 分：①称呼与落款齐全（1 分）②正文 35–45 词、分段合理（1 分）。',
        '自评：本站不自动给分。交卷后在本题的「核对」里，先按上面三项逐条给分，再把三项相加填 0–10 分。',
        '扣分例：漏写可参加的时间 −1；没提问题 −1；通篇时态用错、读不懂 −2；缺称呼或缺落款 −1；正文少于 35 词或多于 45 词 −1。',
        '对照：参考答案里的范文满分 10 分；这条不完整示例在同一套评分项下只有 5 分——“Dear Ms Lee, I want to join the weekend reading programme. I like books and children. Please let me join. Yours, Lin”：内容 1（点名了周末陪读项目；没有可参加的时间，没有与孩子相处的经验，也没有问题）+ 语言 3（三句都能一次读懂，时态基本正确，但句与句之间没有连接）+ 格式 1（称呼落款齐全；示例共 17 个单词，少于 35 词）= 5 分。',
      ]),
  ]);

  const emailTwo = paper('email-2', '高分书面 · 应用写作（二）', 20, 'email', '应用写作 · 致歉与改约', [
    email('你叫 Yan。你和同学 Kim 约好周三下午一起排练，但那天你要去看牙医，去不了。给 Kim 写一封英语邮件：说明不能参加的是哪次活动、表示歉意、提出另一个时间，并说明你会在见面前先做好哪件事。正文约 40 个英语单词，写清称呼和落款，不写真实姓名、学校或联系方式。',
      'Dear Kim,\n\nI am sorry that I cannot come to the rehearsal on Wednesday afternoon. I have a dentist appointment at that time. Could we meet on Thursday after school instead? I will finish my part of the poster before we meet.\n\nBest wishes,\nYan',
      [
        '内容 4 分：①说明不能参加的是哪次活动、在什么时候（1 分，两项都写到才给；只写 on Wednesday 没说是排练不算）②致歉（1 分）③提出新的时间或替代办法（1 分）④交代自己在见面前先做好哪件事（1 分，要写出「事先」这一层才算）。',
        '语言 4 分：①句子完整、能一次读懂（2 分）②时态与常用搭配基本正确（1 分）③指代和连接清楚（1 分）。',
        '格式 2 分：①称呼与落款齐全（1 分）②正文 35–45 词、分段合理（1 分）。',
        '自评：本站不自动给分。交卷后在本题的「核对」里，先按上面三项逐条给分，再把三项相加填 0–10 分。',
        '扣分例：只写「不能来」没致歉 −1；没提出新的时间或替代办法 −1；通篇时态用错、读不懂 −2；缺称呼或缺落款 −1；正文少于 35 词或多于 45 词 −1。',
        '对照：参考答案里的范文满分 10 分；这条不完整示例在同一套评分项下只有 5 分——“Dear Kim, I cannot come to the rehearsal on Wednesday. I am busy. I will send the poster. Best, Yan”：内容 1（写到了排练和周三，但没有致歉，没有新的时间或替代办法，也没交代海报是见面前先发）+ 语言 3（三句都能一次读懂，时态基本正确，但句子之间没有连接）+ 格式 1（称呼落款齐全；示例共 16 个单词，少于 35 词）= 5 分。',
      ]),
  ]);

  const grammarThree = paper('grammar-3', '高分书面 · 篇章语法填空（三）', 10, 'grammar', '篇章语法填空 · 录制语音导览', [
    gap(1, true, 'visited', [], 'Last Friday 指已过去的时间，visit 加 -ed。', [
      { answer: 'have visited', why: '这里给出了明确的过去时间，叙述用一般过去时。' },
    ]),
    gap(2, true, 'volunteers', [], 'five 后用可数名词复数 volunteers。', [
      { answer: 'volunteer', why: '人数是五人，不用单数。' },
    ]),
    gap(3, true, 'quietly', [], '修饰动词 speak，用副词 quietly。', [
      { answer: 'quiet', why: 'quiet 是形容词，这里说明怎么说话。' },
    ]),
    gap(4, false, 'that', ['which'], '先行词 a map 指物，关系词在从句中作 showed 的主语，可用 that 或 which。', [
      { answer: 'where', why: 'where 充当地点状语，这里从句缺主语。' },
    ]),
    gap(5, true, 'to explain', [], 'ask somebody to do something，表示请某人做某事。', [
      { answer: 'explaining', why: 'asked me 后需要不定式说明老师的要求。' },
    ]),
    gap(6, false, 'Although', ['Though', 'Even though', 'While'], '制作小组觉得清楚，访客却没听明白。Although、Though 和 Even though 表让步，While 也能连接这里的看法对比。', [
      { answer: 'Because', why: '两边的体验形成对比，前面的清楚不是访客听不懂的原因。' },
    ]),
    gap(7, true, 'shorter', [], 'than before 提示比较，用 short 的比较级 shorter。', [
      { answer: 'shortest', why: '这里只比较修改前后两版。' },
    ]),
    gap(8, true, 'were tested', ['had been tested', 'got tested'], '录音文件接受测试，files 是复数。were tested 最直接；had been tested 强调在开馆前就测完。got tested 可用于较口语的表达。', [
      { answer: 'was tested', why: 'files 是复数，不能用 was。' },
    ]),
    gap(9, false, 'in', [], 'in charge of 是固定短语，表示负责。', [
      { answer: 'on', why: 'on 可以与 duty 连用，但不能替代 in charge of 中的 in。' },
    ]),
    gap(10, true, 'listening', [], 'look forward to 中的 to 是介词，后接 listening。空后的 to their suggestions 属于 listen to 的搭配。', [
      { answer: 'listen', why: 'look forward to 后接名词或动词的 -ing 形式。' },
    ]),
  ], markers(`
Last Friday our class [1] (visit) a small transport museum. Five [2] (volunteer) from the class signed up to make an audio guide. We were asked to speak [3] (quiet) in the recording room so that people in the next room could concentrate.

The first guide used a map [4] showed how passengers used to buy a ticket. Our teacher asked me [5] (explain) what the numbers on an old ticket meant. [6] the first version sounded clear to us, two visitors said that they could not follow the order of the steps.

We changed the order and made each recording [7] (short) than before. Before the museum opened on Monday, the files [8] (test) on two different phones. At present, each student is [9] charge of checking one recording after any change. We look forward to [10] (listen) to more visitors’ suggestions this week.`));

  const sentenceThree = paper('sentence-3', '高分书面 · 完成句子（三）', 9, 'sentence', '完成句子 · 实习前的准备', [
    sentence(1, 'Before you leave, please check ____.（所有的窗户是否都关好了）', [
      'whether all the windows are closed', 'if all the windows are closed',
      'whether all the windows have been closed', 'if all the windows have been closed',
      'that all the windows are closed', 'that all the windows have been closed',
    ], 'check whether/if all the windows are closed。宾语从句用陈述语序。这里 check that 也可表达检查并确认关窗。'),
    sentence(2, 'We ____ as soon as the new dates are confirmed.（会通知你）', [
      'will let you know', 'will inform you', 'will notify you', 'will tell you',
    ], 'will let you know。主句可用 will；as soon as 引出的时间从句用一般现在时表将来。只写 let you know 时要注意本句主句还缺将来表达。'),
    sentence(3, 'There is ____ in the waiting room.（足够两个人坐的地方）', [
      'enough room for two people to sit', 'enough space for two people to sit',
      'enough room for two people to sit down', 'enough space for two people to sit down',
    ], 'enough room for two people to sit。enough 放在名词前，for two people to sit 说明空间用途；room 和 space 在这里均表示空间。'),
    sentence(4, 'I ____ the instructions twice before I tried the machine.（已经把说明读了两遍）', [
      'had already read', 'had read', 'read',
    ], 'had already read。before I tried 给出过去参照点，过去完成时强调在那之前已读过。before 也能明确两个动作的先后，一般过去式 read 可以接受。空外已有 twice。'),
    sentence(5, 'The instructor showed us ____.（怎样安全地使用这台机器）', [
      'how to use this machine safely', 'how to operate this machine safely',
      'how we could use this machine safely', 'how we could operate this machine safely',
    ], 'how to use this machine safely。show somebody how to do 表示示范；用 how 加陈述语序也可，safely 修饰使用动作。'),
  ]);

  const emailThree = paper('email-3', '高分书面 · 应用写作（三）', 20, 'email', '应用写作 · 为文化展推荐习俗', [
    email('校园文化展正在征集互动项目。给策展小组写一封英语邮件，推荐你最喜欢的一项传统习俗，描述人们怎样参与、你喜欢它的原因，以及参观者在展位上可以亲手做什么。正文约 40 词，写清称呼，用 Club Member 署名。',
      'Dear Exhibition Team,\n\nMy favourite custom is making paper lanterns. In my family, we cut shapes into the paper so light shines through them. I love seeing our patterns glow in the dark. At the exhibition, visitors could make a small lantern to take home.\n\nBest wishes,\nClub Member',
      [
        '内容 4 分：点明最喜欢的习俗、描述人们的一项具体做法、说明自己喜欢的原因、提出参观者能动手做的事，各 1 分。',
        '语言 4 分：句子完整、意思清楚（2 分），描述习俗时动词形式恰当（1 分），理由与习俗之间的联系表达清楚（1 分）。',
        '格式 2 分：称呼策展小组并按题意落款（1 分），正文 35–45 词（1 分）。',
        '自评：交卷后逐项相加，在「核对」中填入 0–10 分。只邀请大家来参观时，补一句他们到场后能做什么。',
      ]),
  ]);

  const emailFour = paper('email-4', '高分书面 · 应用写作（四）', 20, 'email', '应用写作 · 向校园广播站请教听力练法', [
    email('你用校园广播站的英语节目练听力。给节目制作组写一封英语邮件，说清你在什么片段听漏了哪类信息、这造成了什么影响，并请对方推荐一种能用节目片段练习的方法。正文约 40 词，写清称呼，用 A Listener 署名。',
      'Dear Radio Team,\n\nWhen I listen to your weekend guide, I often miss the times because the speakers read the numbers quickly. Yesterday I wrote down the wrong starting time for a concert. Could you suggest a way to practise hearing times with your recordings?\n\nBest wishes,\nA Listener',
      [
        '内容 4 分：交代节目片段、指出听漏的具体信息、说明造成的影响、针对困难询问一种能用节目片段练习的方法，各 1 分。',
        '语言 4 分：句子完整、意思清楚（2 分），叙述困难和影响时动词形式恰当（1 分），请求的表达礼貌通顺（1 分）。',
        '格式 2 分：称呼节目制作组并按题意落款（1 分），正文 35–45 词（1 分）。',
        '自评：交卷后逐项相加，在「核对」中填入 0–10 分。只写 Please help me 时，补问怎样用录音练习自己容易听漏的那类信息。',
      ]),
  ]);

  return [grammarOne, grammarTwo, sentenceOne, sentenceTwo, emailOne, emailTwo, grammarThree, sentenceThree, emailThree, emailFour];
})();
