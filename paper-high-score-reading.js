/* 冲高分限时长文题库（原创英文）。沿用 paper-focus.js 的专项对象 schema。
 *
 * 形状：window.EXAM_HIGH_SCORE_READING = [ { id, title, minutes, sections: [ { id, title, questions, passage } ] } ]
 *   - id 一律 "high-score-" 开头，全站唯一。
 *   - 题号题面 id 保持数字字符串（"1"…），这样既有 paper 引擎能照常显示「第 N 题」；
 *     题目 id 只需在本组内唯一（成绩按 paper.id 分卷保存）。
 *   - minutes 是本组建议时长，仅供整合层展示；本文件不建计时器、不读时钟。
 *   - section.id 取既有专项引擎认得的取值：reading-1 / reading-2 / reading-3 / cloze / insert。
 *   - 选择题字段与 paper-focus 一致：{ id, points, prompt, options:[{id,label}], answer, reference }。
 *     reference 会显示在交卷后的解析区；每条的「证据：…」开头即原文依据句。
 *   - evidence 是可选字段，只在阅读组提供（原文片段的逐字引用，供整合层做原文定位/高亮）。
 *     完形与选句组的依据句直接写在 reference 的「证据：」之后，不再重复一份 evidence。
 *   - cloze / insert 的 passage 用 [n] 标空位，空号必须与题目 id 一一对应。
 *
 * 整合前请注意（对照当前 paper.js 读出来的实际行为，不是猜测）：
 *   1) paper.js:171-174 `const record = paper.minutes ? latest(paper) : get(paper)`，
 *      随后 `record.draft.deadline ||= Date.now() + paper.minutes * 60_000`。
 *      也就是说，只要被塞进 window.EXAM_FOCUS 的条目带 minutes，既有引擎就会自己开倒计时、
 *      到时自动交卷（paper.js:193 的 `paper.minutes && record.last` 也按限时卷处理）。
 *      本文件不另造计时器；是否限时、限多久，完全由整合层决定把不带 minutes 的副本放进去，
 *      还是把这个对象原样放进去。两组语义都成立，这里只负责给出建议时长。
 *   2) app.js:791 会遍历 examTopics 生成题型卡，描述取自 app.js:784-790 的 descriptions 表。
 *      那张表只认 cloze / insert / grammar / sentence / email，没有 reading-1 / reading-2 / reading-3，
 *      `el('p', undefined)` 会渲染成一个空段落（app.js:392 有 null 判断，不会崩）。
 *      整合时建议给 descriptions 补 reading 三键，否则三张阅读卡下面会各多一个空行。
 *   3) app.js:92 按 section.id 反查同类题，paper.js:87 的 examSection() 已经把 reading-N 归一成 reading，
 *      所以本文件用 reading-1/2/3 是安全取值，不需要改引擎。
 */
window.EXAM_HIGH_SCORE_READING = (() => {
  'use strict';

  const pick = (id, points, prompt, labels, correct, reference, evidence) => {
    const letters = 'ABCDE'.slice(0, labels.length);
    return {
      id, points, prompt, reference, evidence,
      options: labels.map((label, index) => ({ id: letters[index], label })),
      answer: letters[correct],
    };
  };

  const markBlanks = (passage) => passage.trim().replace(/\[(\d+)\]/g, '[$1] ____');

  const topic = (id, title, minutes, sectionId, sectionTitle, questions, passage) => ({
    id, title, minutes,
    sections: [{ id: sectionId, title: sectionTitle, questions, passage }],
  });

  /* ── 阅读 1：社区工具借用点（通知 + 条款） ── */
  const readingOne = topic('high-score-reading-1', '冲高分阅读 · 社区工具借用点', 12,
    'reading-1', '阅读 · 通知与条款', [
      pick('1', 3, 'What does "the person on duty" mean in the notice?', [
        'The person who pays to join the shed.',
        'The person who teaches the evening classes.',
        'The person who is working in the shed at that time.',
        'The person who repairs the broken tools.',
      ], 2,
        '证据：第二段写「bring a letter with your address and show it to the person on duty」，紧接着一句是「we write down only your name and your phone number」，说明这个人在现场接待借用人、登记姓名电话，也就是那个时间在棚里值班的人。最有迷惑性的是 B：evening classes 在文中确实出现过，但那是一张给想学用某类工具的人看的名单，贴在门边，和登记借还无关；课是别人上的，通知也没说上课的人管借还。A 与同段第一句 Joining is free 直接冲突；D 把 repair 当成有专人修理，通知讲的是工具坏了怎么处理，不是维修工的岗位。',
        'The first time you borrow a tool, bring a letter with your address and show it to the person on duty. … we write down only your name and your phone number.'),
      pick('2', 3, 'Which sentence is closest in meaning to "If we have a second one of the same kind, you may keep the first tool for another week"?', [
        'You may keep the first tool longer only when the shed has another one like it.',
        'You may keep the tool for two weeks whether or not the shed has another one.',
        'You can borrow a second tool of the same kind instead of the first one.',
        'You must return the first tool and wait a week before borrowing again.',
      ], 0,
        '证据：原句有两个条件——先打电话，而且库里要有同款的第二件；满足了才能「再留一周」。最有迷惑性的是 B：七天加七天确实是两周，但 B 抹掉了「要有第二件」这个条件，把偶然的优待说成了固定的两周。C 误读 second one（那是留给下一位借用人的同款工具，不是让你换借）；D 无依据。',
        'If you need a tool for longer, ring the number on the door before the seventh day. If we have a second one of the same kind, you may keep the first tool for another week.'),
      pick('3', 3, 'What does the notice mean by "Nothing is charged for the first repair"?', [
        'You pay a small amount for the first repair.',
        'The shed keeps your tool after the first repair.',
        'A repaired tool cannot be borrowed a second time.',
        'You do not pay for the first repair.',
      ], 3,
        '证据：Nothing is charged 就是「不收费」。最有迷惑性的是 A：下一句确实提到 small payment，但那是「同一个人一年内弄坏三件之后」的事，不是第一次。B、C 都是把 repair 误当成「收走工具」或「禁止再借」，原文没有这个意思。',
        'If a tool comes back broken, tell us when you return it. Nothing is charged for the first repair.'),
      pick('4', 3, 'A student asks to borrow a saw. What would the person on duty most probably say?', [
        'You can take it home today and bring it back in a week.',
        'You must pay before you can borrow any tool.',
        'You cannot borrow it, but you can join a class to learn to use one.',
        'You should ask a friend to borrow it for you.',
      ], 2,
        '证据要跨两处读：第五段说「We cannot lend anything that cuts wood or metal」，锯属于切木头的工具；同一段又说门边贴了 evening classes 的名单，「for anyone who wants to learn」。把这两句合起来，就是「不能借，但可以去学」。最有迷惑性的是 A：多数工具确实能借七天，但锯不在可借范围里，时长再好也没用。B 与 Joining is free 冲突；D 与「do not pass a tool to a friend」冲突，原文还要求「Bring it back to the shed yourself」。',
        'We cannot lend anything that cuts wood or metal. … There is a list of evening classes on the noticeboard beside the door for anyone who wants to learn.'),
      pick('5', 3, 'What is the notice mainly written to do?', [
        'To persuade readers to give their old tools to the shed.',
        'To explain how the Share Shed works and what borrowers must do.',
        'To compare the Share Shed with a tool shop.',
        'To describe a day in the life of a repair worker.',
      ], 1,
        '证据：全文按「什么时候开、谁能借、借多久、什么不能借、坏了怎么办」排列，句句是规则和做法，没有一句是劝人把工具送来（A），也没有和商店比价格（C），更没有写某个人的一天（D）。最有迷惑性的是 A：文中 Free、tools、repair 三个词反复出现，很容易被读成「欢迎捐赠或加入」的招人帖；但通知通篇称呼的是借用的人（your first borrow、bring it back yourself），要求读者做的是「怎么借、怎么还」，不是「怎么捐」。',
        'The Share Shed is a small wooden building behind the community hall. It opens on Tuesday and Thursday afternoons …'),
    ], markBlanks(`
The Share Shed

The Share Shed is a small wooden building behind the community hall. It opens on Tuesday and Thursday afternoons from 2 p.m. to 6 p.m., and on the first Saturday morning of each month.

Anyone who lives in the neighbourhood may borrow one tool at a time. Joining is free. The first time you borrow a tool, bring a letter with your address and show it to the person on duty. The letter is handed back to you at once; we write down only your name and your phone number.

Most tools may be kept for seven days. A drill may be kept for three, because more people are waiting for it. If you need a tool for longer, ring the number on the door before the seventh day. If we have a second one of the same kind, you may keep the first tool for another week.

Please do not pass a tool to a friend. Bring it back to the shed yourself, even when the friend will use it next.

We cannot lend anything that cuts wood or metal. These tools need training, and we do not have enough people to teach every borrower. There is a list of evening classes on the noticeboard beside the door for anyone who wants to learn.

If a tool comes back broken, tell us when you return it. Nothing is charged for the first repair. We ask for a small payment only when the same person breaks three tools in one year; after that we will talk with you before lending again.`));

  /* ── 阅读 2：班级菜园轮值（记叙） ── */
  const readingTwo = topic('high-score-reading-2', '冲高分阅读 · 菜园轮值表', 14,
    'reading-2', '阅读 · 记叙与变化', [
      pick('1', 3, 'What is the passage mainly about?', [
        'Why a class stopped watering its garden in April.',
        'How a class made its garden work easier to see and check.',
        'How a teacher grew the best beans in the school.',
        'Why students should not play football at noon.',
      ], 1,
        '证据：全文的矛盾是「排好了每天浇水的安排，却有人不照做」——第五组两周只在四天浇过水，菜畦干了。解决办法是「记本子、把表贴到教室门上、写上下一个人的名字」，结尾点题「how easy it was to see what we had done」。最有迷惑性的是 A：四月菜畦确实干了，但那是问题，不是主题，而且班级并没有停止浇水。C 把结尾的 beans 当成重点，可老师自己说 the beans were not the point；D 只是同学推托的借口。',
        'what changed was not how much we cared, but how easy it was to see what we had done.'),
      pick('2', 3, 'What does "It made the work visible" mean?', [
        'It made the work easy to see and check.',
        'It made the work take less time.',
        'It made the work more important than lessons.',
        'It made the work look better in photographs.',
      ], 0,
        '证据：visible 在上一句是「记本子」的结果，下一句紧接着说「we moved the plan … to the door」「wrote the name of the person who would water next」，都是在让人看见谁做了、谁没做。所以是「看得见、查得到」。最有迷惑性的是 B：看得见确实也可能变快，但本文的证据全指向「可查看」，没有一处谈时间长短。C、D 是把 visible 的日常义硬套过来。',
        'The notebook did not make us kinder. It made the work visible.'),
      pick('3', 3, 'Group five watered on only four days. What did the notebook show that a teacher\'s reminder could not?', [
        'Why the weather had turned hot in April.',
        'That football practice was more important than the garden.',
        'Which groups were doing the work and which were not.',
        'How much the beans would sell for in June.',
      ], 2,
        '证据：老师把本子上的记录当众念出来，读出的是「Fourteen days, and group three had watered on eleven of them; group five, on four」，再往下是「Nobody laughed, because most of us had written them at least once」。这些数字把「谁做了多少」摆到台面上。最有迷惑性的是 B：足球在第二段出现过，是周五那组推托的理由，但本文没有评价足球和菜园哪个重要，那属于读者的引申。A、D 文中完全没有。',
        'Fourteen days, and group three had watered on eleven of them; group five, on four.'),
      pick('4', 3, 'What does the writer mean by "The notebook did not make us kinder"?', [
        'The change came from seeing the records, not from becoming better people.',
        'The class did not become friendlier to each other.',
        'The notebook was not given to every group.',
        'Students wrote in the notebook only when they were happy.',
      ], 0,
        '证据：这句话后面立刻跟「It made the work visible」，再往后是两条具体改动，最后一段又重申「不是我们更在乎了，而是更容易看见做过什么」。三处指向同一个意思。最有迷惑性的是 B：kinder 字面上确实可以指「更友善」，但本文讨论的是浇水这件活，不是同学关系，选 B 等于把一句比喻读成了人际评价。',
        'The notebook did not make us kinder. It made the work visible.'),
      pick('5', 3, 'Which sentence is closest in meaning to "what changed was not how much we cared, but how easy it was to see what we had done"?', [
        'We cared more than before, so the garden improved.',
        'We did less work but cared more about the garden.',
        'The garden improved because we stopped writing things down.',
        'We cared as much as before, but the records helped us act on it.',
      ], 3,
        '证据：原句是 not A but B 的结构——A（在乎的程度）没变，B（能否看见）变了。最有迷惑性的是 A：它把 not 读漏了，正好把作者否定的那一半当成了原因。C 与全文相反（记录是解决办法，不是问题）；B 把「没变多」读成「变少了」。',
        'what changed was not how much we cared, but how easy it was to see what we had done.'),
    ], markBlanks(`
Nobody wanted the Friday watering.

We are thirty students in five groups, and the garden has fifteen beds, so each group looks after three of them. Beds in the sun need water every day, not once a week, so the plan was simple: every group waters its own beds every day. The board only settled who filled the big can by the tap for everybody: group one on Monday, group two on Tuesday, group three on Wednesday, group four on Thursday, group five on Friday. For two weeks it worked. Then the weather turned hot, and the group with the Friday turn began to find notes on their desks: "Can you do ours? We have football."

By April group five's beds were dry while the others were green. Ms Chen did not tell us to be more careful. She put a small notebook beside the tap and asked every group to write down the day, the time, and how much water they used. Nobody liked the notebook at first. It felt like homework.

Two weeks later she read the pages aloud. Fourteen days, and group three had watered on eleven of them; group five, on four. Under group five's name the same two words appeared eight times: "not today". Nobody laughed, because most of us had written them at least once.

The notebook did not make us kinder. It made the work visible. After that we changed two things. First, we moved the plan from the back of the store room, where nobody looked, to the door of the classroom. Second, each group wrote the name of the person who would water next, not just the group number. When someone was away, the name on the door made it easy to ask a friend.

In June we picked more beans than any other class. Ms Chen said the beans were not the point. I think she was right: what changed was not how much we cared, but how easy it was to see what we had done.`));

  /* ── 阅读 3：五分钟休息（说明 + 议论） ── */
  const readingThree = topic('high-score-reading-3', '冲高分阅读 · 五分钟休息', 15,
    'reading-3', '阅读 · 说明与议论', [
      pick('1', 3, 'What is the text mainly about?', [
        'How to build a revision timetable for the last week of term.',
        'Why students should take longer breaks between classes.',
        'How phones can help students remember what they read.',
        'Why a certain kind of break leaves the mind less ready to study.',
      ], 3,
        '证据：全文围绕「25 分钟学习 + 5 分钟休息」这一安排展开，比较两种休息方式，结尾给出判断标准「will my mind be emptier or fuller」。最有迷惑性的是 C：文中确实反复出现 phone，但手机休息是作者批评的那一组，方向正好相反。A 谈的是排时间表，本文没教怎么排；B 主张的不是「更长」，而是「让脑子空下来」。',
        'A phone break fills the eyes and the mind with new information … The break feels pleasant because something is happening. It just is not rest.'),
      pick('2', 3, 'Why does the writer compare the two groups?', [
        'To prove that walking outside is better exercise than using a phone.',
        'To explain how long each period of work should last.',
        'To show that feeling rested is not the same as being ready to remember.',
        'To suggest that any classroom test of this idea is too short to mean much.',
      ], 2,
        '证据：两组结果的对照句写得很清楚——「Suppose that after four blocks both groups say they feel rested, and that only the second group can remember more of what they read.」这句话的作用就是把「感觉休息到了」和「记得住」分开。最有迷惑性的是 A：第二组确实在户外走动，但作者从没比较运动量，他比较的是脑子接收到的新信息。D 是把「这只是个设想」推成「没法判断」，可作者要讲的恰恰是从这个对比里能看出的区别。',
        'Suppose that after four blocks both groups say they feel rested, and that only the second group can remember more of what they read.'),
      pick('3', 3, 'What does "the break has eaten the time it was supposed to save" mean?', [
        'The break has taken more time than the timetable allows.',
        'The break has used up time without giving the rest it was meant to give.',
        'The break has made the next study block shorter.',
        'The break has saved time for the subjects the student likes.',
      ], 1,
        '证据：这句在最后一段的假设句里——「If the answer is fuller, the break has eaten …」。前面说休息的作用是让脑子「空一点」，如果反而更满，就等于白白吃掉了本该省下来的时间。最有迷惑性的是 A：它只算钟表上的分钟数，可五分钟并没有超时，被吃掉的是「休息的效果」，不是时长。',
        'after these five minutes, will my mind be emptier or fuller? If the answer is fuller, the break has eaten the time it was supposed to save.'),
      pick('4', 3, 'The writer says that "That minute of boredom is not a fault in the plan". What does this suggest?', [
        'Feeling bored at the start of a break can be a sign that the break is working.',
        'Students should choose breaks that are never boring.',
        'A plan with no boring moments is badly made.',
        'Boredom during a break should be reported to the teacher.',
      ], 0,
        '证据：这句后面紧接「it is part of it」，再下一句解释「When nothing new arrives, the mind goes back over what it has just learned」。也就是说，无聊正是脑子回头整理的时刻。最有迷惑性的是 B：它把 boring 当成要躲开的坏东西，可作者恰恰在替无聊说话。C 把「计划里有无聊」推成「有无聊才算好计划」，超出了原文。',
        'That minute of boredom is not a fault in the plan; it is part of it. When nothing new arrives, the mind goes back over what it has just learned.'),
      pick('5', 3, 'Which sentence is closest in meaning to "This does not mean that every break must be silent"?', [
        'Every break should be completely silent.',
        'Silence is the only useful kind of break.',
        'Talking during a break is never a good idea.',
        'Some talking during a break is acceptable.',
      ], 3,
        '证据：这句是为了防止读者走极端，后面马上给了例子「Walking to the water machine and greeting a friend is fine」，还给了真正的标准（脑子是更空还是更满）。最有迷惑性的是 A：它把否定句读成了肯定句，正好是作者要澄清的误解。B、C 都在说「只有安静才行」，与下一句的例子直接冲突。',
        'This does not mean that every break must be silent. Walking to the water machine and greeting a friend is fine.'),
    ], markBlanks(`
The five-minute break that does not work

Walk past any classroom in the last week of term and you will hear the same advice: take a break, look at something far away, move your legs. Most students do this. Fewer do it well.

Imagine a class trying this: twenty-five minutes of reading, then five minutes off. One group of students spend the break on their phones. Another group walk outside or stand by a window and look at the trees. Suppose that after four blocks both groups say they feel rested, and that only the second group can remember more of what they read.

The reason is not difficult. A phone break fills the eyes and the mind with new information at exactly the moment the mind is trying to put the old information in order. The break feels pleasant because something is happening. It just is not rest.

What the second group did was less interesting to watch. Standing by a window, you may feel bored for the first minute. That minute of boredom is not a fault in the plan; it is part of it. When nothing new arrives, the mind goes back over what it has just learned.

This does not mean that every break must be silent. Walking to the water machine and greeting a friend is fine. The question to ask is a simple one: after these five minutes, will my mind be emptier or fuller? If the answer is fuller, the break has eaten the time it was supposed to save.`));

  /* ── 完形 1：校运会记分（叙事，15 空） ── */
  const clozeOne = topic('high-score-cloze-1', '冲高分完形 · 校运会记分', 18,
    'cloze', '完形 · 叙事', [
      pick('1', 2, '填第 1 空。', ['sea', 'line', 'pair', 'piece'], 0,
        '证据：前一句说「Names I knew came one after another」，本句说「my page turned into a … of numbers with no class names on it」——名字一个接一个涌来，整页都是数字。a sea of 表示「一大片、多得数不清」，正好接住这个语气。最有迷惑性的是 B：a line of numbers 语法完全通，也是记分表上常见的样子，但一行数字写在一页纸上，撑不起「整页都被数字占满」和前面的 one after another；这里要的是「多到淹没」的量。D 另有一处硬伤：a piece of 后面要跟不可数或单数意义的名词，a piece of numbers 不成立。'),
      pick('2', 2, '填第 2 空。', ['kept', 'finished', 'stopped', 'enjoyed'], 2,
        '证据：空格后是「to look back at the page」——要回头看刚写的那几行，就得先停下笔。stop writing 是「停下写这个动作」，后面的 to look back 表目的。最有迷惑性的是 A：kept writing to look back 语法上通，但意思成了「一边写一边回看」，与「I could not tell which class the third line belonged to」（已经乱到分不清）矛盾——正因为写不下去了才会停。'),
      pick('3', 2, '填第 3 空。', ['size', 'name', 'colour', 'time'], 1,
        '证据：上一段的问题正是「numbers with no class names on it」，所以表格顶端补的应该是每班的班名。下一句「One column for each class」也印证了这一点。最有迷惑性的是 D：体育记分表上确实常有 time 这一栏，但那栏在每行的记录里，不在「每一列的开头」。'),
      pick('4', 2, '填第 4 空。', ['start', 'practise', 'agree', 'finish'], 3,
        '证据：引号里说「we can add up the scores」——加总分是收尾动作，所以要等记录结束。最有迷惑性的是 A：When we start 读起来也顺，但刚开场就加总分没有意义，与 add up（把已经记下的加起来）冲突。'),
      pick('5', 2, '填第 5 空。', ['but', 'so', 'because', 'unless'], 0,
        '证据：前半句「felt stupid」是承认自己没想出来，后半句「I knew she was right」是承认对方对，两句方向相反，用 but 转折。最有迷惑性的是 C：because 会把「她是对的」说成「我觉得自己笨」的原因，逻辑反了——真正的原因是没想到这个办法。'),
      pick('6', 2, '填第 6 空。', ['long', 'neat', 'new', 'full'], 1,
        '证据：后半句是「but I could read it」——but 提示前后相反，所以前面该是「不够整齐」一类的小缺点。最有迷惑性的是 D：full（写满了）在语法上完全通，而且记了一上午确实写得很满；但「写满」不是缺点，撑不起这个 but，而后文的重点正是「乱但能读」。'),
      pick('7', 2, '填第 7 空。', ['first', 'missing', 'final', 'own'], 2,
        '证据：时间是「In the afternoon」，此前已经记了一上午，此刻要交的自然是最终成绩。下一句「I was afraid I would need another hour to count」也说明这是结算环节。最有迷惑性的是 A：first 与 afternoon 的时间顺序相反。'),
      pick('8', 2, '填第 8 空。', ['Instead', 'Therefore', 'Besides', 'However'], 3,
        '证据：前一句担心「还要一小时」，后一句实际「easy」「in ten minutes」，两句话的走向相反，用 However。最有迷惑性的是 A：Instead 需要前文先否掉一个动作（「不是……而是……」），这里前文只是担心，并没有被否定的做法。'),
      pick('9', 2, '填第 9 空。', ['handed', 'posted', 'lent', 'read'], 0,
        '证据：宾语是「her a clean list」，双宾语结构 hand somebody something 表示「把某物递给某人」，与前面的交成绩场景吻合。最有迷惑性的是 B：posted 要接 to her 或 her a letter，而且邮寄解决不了「十分钟内交上去」这件事。'),
      pick('10', 2, '填第 10 空。', ['repeat', 'choose', 'solve', 'copy'], 2,
        '证据：下一句是「She found a way to make a big problem smaller」——她给的是办法，不是替他把题做完。「did not solve the problem for me」正好点出这个分寸。最有迷惑性的是 D：copy 需要宾语是答案或作业，而且与后面「给方法」的对比不成立。'),
      pick('11', 2, '填第 11 空。', ['louder', 'smaller', 'longer', 'safer'], 1,
        '证据：上一句说的是「the problem」，把问题变小才叫解决思路；本段开头还有一句「felt stupid」，说明他原先是被问题的规模压住了。最有迷惑性的是 D：safer 在语法上通，但全文没有一处涉及危险或安全。'),
      pick('12', 2, '填第 12 空。', ['until', 'unless', 'though', 'before'], 3,
        '证据：空格所在句是「when a job looks simple, I ask myself one question … I begin」，问句的内容（先想好怎么组织信息）必须发生在动手之前才有用。最有迷惑性的是 A：until 只有在 not … until 的结构里才表示「直到……才」，此处是肯定句，读成「我一直问自己，直到开始」会变成「开始之后就不问了」，正好反了。'),
      pick('13', 2, '填第 13 空。', ['organize', 'translate', 'hide', 'borrow'], 0,
        '证据：问句是「how will I … the information when it starts to grow」，前面整篇讲的都是把散乱的名字和数字整理成表格。最有迷惑性的是 B：translate（翻译）与信息变多、变乱无关。'),
      pick('14', 2, '填第 14 空。', ['doing', 'taking', 'making', 'giving'], 2,
        '证据：save somebody from doing something 是固定搭配，而「犯错」的英语是 make mistakes，两者叠起来就是 from making mistakes。最有迷惑性的是 A：do mistakes 是中文思维直译，英语不这么说。'),
      pick('15', 2, '填第 15 空。', ['anything', 'nothing', 'something', 'everything'], 1,
        '证据：but 在此处等于 except——「除了一分钟之外，什么也不花」，所以前面必须是否定意义的 nothing。最有迷惑性的是 A：anything but 是「绝不是」，costs anything but a minute 会变成「绝不止一分钟」，与全文「这问题很便宜」的态度相反。'),
    ], markBlanks(`
Last October I was given a clipboard and asked to keep the results of the long jump on sports day. It sounded like the easiest job on the field. For the first hour I wrote down each distance as the judge called it, and every line had a name beside it.

Then two classes began to jump at the same time. Names I knew came one after another, and my page turned into a [1] of numbers with no class names on it. I could not tell which class the third line belonged to. The judge called the next name, and I [2] writing to look back at the page.

My partner Rui was standing beside me. She took a second sheet of paper and drew a table with four columns. At the top of each column she wrote the [3] of one class. "One column for each class," she said. "When we [4], we can add up the scores."

I looked at her table and felt stupid, [5] I knew she was right. For the next hour I wrote inside the boxes. My page was not [6], but I could read it, and I could find any name on it.

In the afternoon the head teacher asked for the [7] results. I was afraid I would need another hour to count the lines. [8], the columns made the counting easy. I added one column, then the next, and [9] her a clean list in ten minutes.

Rui did not [10] the problem for me. She found a way to make a big problem [11]. Since that day, when a job looks simple, I ask myself one question [12] I begin: how will I [13] the information when it starts to grow? It has saved me from [14] mistakes more than once, and it costs [15] but a minute at the beginning.`));

  /* ── 完形 2：旧物交换分区（说明 + 建议，13 空） ── */
  const clozeTwo = topic('high-score-cloze-2', '冲高分完形 · 旧物交换分区', 16,
    'cloze', '完形 · 说明与建议', [
      pick('1', 2, '填第 1 空。', ['mess', 'hurry', 'line', 'circle'], 0,
        '证据：前一句把书、衣服、杯子、自行车全堆在四张长桌上，后一句有人问「Is this table for clothes?」却没人答得上来——这是乱，不是排队。in a mess 是固定表达。最有迷惑性的是 C：in a line 也通，但 line 意味着有序排列，与后文「找不到东西在哪」矛盾。'),
      pick('2', 2, '填第 2 空。', ['although', 'so', 'unless', 'because'], 3,
        '证据：前句「Nobody could answer」，后句「the answer changed every time someone put something down」——后句是前句的原因，用 because。最有迷惑性的是 B：so 会把因果倒过来，变成「没人回答，所以答案一直在变」，讲不通。'),
      pick('3', 2, '填第 3 空。', ['Why', 'How', 'When', 'Who'], 1,
        '证据：老师问的这句是为了逼学生想「动线」：一个人进来以后靠什么找到东西。下一段落的动作是「把大厅分成四个区、贴纸牌」，全是在回答「怎么找」。最有迷惑性的是 D：Who 会问「谁来找」，可是后面解决的并不是人的问题，而是东西放哪儿的问题。'),
      pick('4', 2, '填第 4 空。', ['carried', 'painted', 'divided', 'locked'], 2,
        '证据：空格后是「the hall into four areas」，divide … into … 是「把……分成……」。后半句「with paper signs」说明分区的工具是纸牌。最有迷惑性的是 B：painted 与 paper signs 冲突，纸牌是贴的，不是刷的。'),
      pick('5', 2, '填第 5 空。', ['When', 'Although', 'Unless', 'Before'], 0,
        '证据：主句「they could see where to go without asking」说的是人进门那一刻的情形，用 When 引导时间状语。最有迷惑性的是 D：Before 要求「还没进门就看见了」，与 came in 的动作顺序相反。'),
      pick('6', 2, '填第 6 空。', ['lost', 'found', 'moved', 'bought'], 1,
        '证据：先行词是 the bicycle，从句说它「had been in everybody’s way」，现在有了自己的角落，find a corner of its own 表示「找到了自己的位置」。最有迷惑性的是 C：moved 后面要接 to 才能说清去向，此处没有介词。'),
      pick('7', 2, '填第 7 空。', ['but', 'or', 'though', 'so'], 3,
        '证据：把衣服区放在门口，目的是让提包的人不必穿过整个大厅——前半是做法，后半是结果，用 so。最有迷惑性的是 A：but 会让两句对立，可「省得穿过大厅」正是「放在门口」的好处，方向一致。'),
      pick('8', 2, '填第 8 空。', ['price', 'size', 'name', 'colour'], 2,
        '证据：四个区的名字在上一段已经列过（books, clothes, kitchen things, too big for a table），这里写的是把这些名字放大到眼睛的高度。下一段又说「A good sign answers a question」，可见全文在讲牌子。最有迷惑性的是 B：size 与后半句「in large letters」意思重了，而且「写出每个区有多大」跟前半句「of each area」在逻辑上接不上。'),
      pick('9', 2, '填第 9 空。', ['put', 'taken', 'turned', 'given'], 0,
        '证据：put something back 是「把某物放回原处」，与「back to its usual state」搭配。上一句「most things had found a new home」说明东西都处理完了，接下来是复原场地。最有迷惑性的是 C：turn back 是「往回走／翻转」，不能带 the hall 这样的宾语表示「恢复原状」。'),
      pick('10', 2, '填第 10 空。', ['busier', 'better', 'smaller', 'older'], 1,
        '证据：下一句紧接着解释「I think she meant it was easier to use」——「更好用」对应 better。最有迷惑性的是 A：交换日人多，busier 看着合理，但紧跟着的解释说的是「好用」，不是「更热闹」。'),
      pick('11', 2, '填第 11 空。', ['so', 'because', 'if', 'but'], 3,
        '证据：前半「she was being kind」是客气话，后半「she was right」是真心认同，中间是让步转折。最有迷惑性的是 A：so 会把客气话当成原因，读成「因为客气，所以她说对了」，逻辑不成立。'),
      pick('12', 2, '填第 12 空。', ['write', 'forget', 'ask', 'repeat'], 2,
        '证据：整句是「A good sign answers a question before a person has to … it」——好牌子在你开口问之前就把问题答了，所以要填 ask。上一段「they could see where to go without asking」是同一层意思的呼应。最有迷惑性的是 D：repeat 要有「已经问过」的前提，与 before 冲突。'),
      pick('13', 2, '填第 13 空。', ['At last', 'In fact', 'By chance', 'Instead'], 1,
        '证据：前句「That is worth fifteen minutes」是评价，后句「it may save a whole morning」把这份价值再往上推一层，用 In fact 递进。最有迷惑性的是 A：At last 表示「终于」，需要前面有一段等待或波折，这里没有。'),
    ], markBlanks(`
When our class planned a swap day, we thought the difficult part would be getting people to bring things. The difficult part turned out to be the tables.

On the morning of the swap, everything went onto four long tables in the hall: books, clothes, cups, and a bicycle. Within twenty minutes the tables were in a [1]. People stood in front of them and asked, "Is this table for clothes?" Nobody could answer, [2] the answer changed every time someone put something down.

Our teacher did not tell us to start again. She asked one question: "[3] will a person find what he wants?" We had no answer, so we did the simplest thing we could think of. We [4] the hall into four areas with paper signs: books, clothes, kitchen things, and "too big for a table".

It took us fifteen minutes. It changed the whole day. [5] people came in, they could see where to go without asking. The bicycle, which had been in everybody's way, [6] a corner of its own.

Two smaller changes helped as well. We put the clothes area near the door, [7] people carrying bags did not have to walk through the hall. We also wrote the [8] of each area in large letters at eye level, not at the bottom of the sign where nobody looks.

By noon, most things had found a new home, and we had [9] the hall back to its usual state. One visitor said the room looked [10] than usual. I think she meant it was easier to use. I also think she was being kind, [11] she was right.

The lesson was not about swapping. It was about how much a sign can do. A good sign answers a question before a person has to [12] it. That is worth fifteen minutes. [13], it may save a whole morning.`));

  /* ── 短文选句：把笔记变成清单（5 空，5 个整句各用一次） ── */
  const insertSentences = [
    'You will probably find that you can name only six or seven.',
    'Split it into two smaller questions.',
    'It takes about forty minutes, and it is best done in one sitting.',
    'A list that grows is more useful than one written in a single evening.',
    'Mark those places; they are your revision list.',
  ];
  const insertOne = topic('high-score-insert-1', '冲高分选句 · 把笔记变成清单', 12,
    'insert', '短文选句 · 指代与段落关系', [
      pick('1', 3, '填第 1 空。', insertSentences, 2,
        '证据：这一空在首段末尾，作用是给下文一个总起。紧接着的两段是「First, put the notes away」「Next, open your notes」，中间还有一个 Then 和一个 Finally，说明后面是一整套按顺序做的步骤；本句正好交代「要花四十分钟、一次做完」。最有迷惑性的是 D（A list that grows…）：它谈的是清单会长大，属于结尾段的收束，不是开头的安排。',
        'Here is a way to turn those notes into a list you can use. [1] First, put the notes away and close the book.'),
      pick('2', 3, '填第 2 空。', insertSentences, 0,
        '证据：后一句是「The gaps in this list are not a failure」——gaps 指清单上的缺口，所以前面必须已经出现「你能写下的并不多」这层意思。本句的 six or seven 正好与之呼应。最有迷惑性的是 E（Mark those places…）：它也谈「缺口」，但 those places 需要先有具体指代对象，此处前文还没有具体的地方被提到。',
        'write the title of the topic and, under it, every question you can remember being asked about it. [2] The gaps in this list are not a failure; they are the most useful thing on the page.'),
      pick('3', 3, '填第 3 空。', insertSentences, 1,
        '证据：前一句「If a line takes more than two minutes to write, the question is too big」已经把问题定义为「太大」，本句接的是处置办法——把它拆成两个小问题，it 指前句那个 question。最有迷惑性的是 E：Mark those places 在这里没有可标记的对象，因为前句说的是「写一行花太久」，不是在纸上留白。',
        'If a line takes more than two minutes to write, the question is too big. [3]'),
      pick('4', 3, '填第 4 空。', insertSentences, 4,
        '证据：前一句「the fastest way to find the places where you cannot yet say the idea in your own words」刚点出「地方」，本句用 those places 直接承接，并说明这些地方就是复习清单。最有迷惑性的是 C（It takes about forty minutes…）：它与「朗读」毫无关系，而且四十分钟这个话题早在首段已经交代过。',
        'This sounds childish, and it is also the fastest way to find the places where you cannot yet say the idea in your own words. [4]'),
      pick('5', 3, '填第 5 空。', insertSentences, 3,
        '证据：前一句是「add one question each time you meet something new」——清单在长；后一句「By the morning of the test, the list has become a map」——长得够多才成地图。本句讲「会长大的清单比一晚写成的更有用」，正好卡在两句之间。最有迷惑性的是 A：name only six or seven 说的是清单太短，这里的方向相反。',
        'keep the list where you will see it in the days before the test, and add one question each time you meet something new. [5] By the morning of the test, the list has become a map of what you know.'),
    ], markBlanks(`
Some students copy down everything the teacher says. Their notes look complete, but on the night before a test they cannot find the three ideas that matter. Here is a way to turn those notes into a list you can use. [1]

First, put the notes away and close the book. On a blank page, write the title of the topic and, under it, every question you can remember being asked about it. [2] The gaps in this list are not a failure; they are the most useful thing on the page.

Next, open your notes and answer your own questions, one short line each. If a line takes more than two minutes to write, the question is too big. [3]

Then read the whole list aloud once. This sounds childish, and it is also the fastest way to find the places where you cannot yet say the idea in your own words. [4]

Finally, keep the list where you will see it in the days before the test, and add one question each time you meet something new. [5] By the morning of the test, the list has become a map of what you know.`));

  const readingFour = topic('high-score-reading-4', '冲高分阅读 · 晚间实训室', 12,
    'reading-4', '阅读 · 实训室预约须知', [
      pick('1', 3, 'What should a student do to use a computer at 6:30 on Wednesday?', [
        'Ask at the desk on Wednesday afternoon.',
        'Book by noon on Tuesday and arrive before 6:40 on Wednesday.',
        'Book before 5:30 on Wednesday and attend the safety talk.',
        'Wait until 6:40 and ask for any computer that is still free.',
      ], 1, '第一段给出预约期限：前一天中午前。第二段说每场开始 10 分钟后释放未签到的预约，因此应在周三 6:40 前到。5:30 是设备讲解的时间，和电脑预约无关。'),
      pick('2', 3, 'What does “released” mean in the notice?', [
        'Moved to a different room.',
        'Tested by the teacher.',
        'Made available to someone else.',
        'Reserved until the student arrives.',
      ], 2, '后一句说等候的学生可以使用这些空位，released 是把没签到的时段归还给等候队列。D 的意思恰好相反，预约不会一直保留。'),
      pick('3', 3, 'Who can use the cutting machine on Thursday?', [
        'A student who attended Tuesday’s safety talk and books a place in time.',
        'A student who has watched the video and has ten minutes to spare.',
        'Any student who arrives at the desk before 5:30 that evening.',
        'Any group of two students working on the same project.',
      ], 0, '第三段给出两个要求：参加周二的现场讲解，再另行预约。网上视频供复习，不能替代现场讲解。'),
      pick('4', 3, 'Why does the centre ask students to cancel bookings they cannot use?', [
        'To give teachers more time to check equipment.',
        'To let the centre close on time.',
        'To reduce the cost of running the room.',
        'To give waiting students time to plan their visit.',
      ], 3, '末段说提前释放时段可以让等候的人还来得及安排，部分同学下课前就要决定怎样回家。B 只在时间话题上相近，原文没说取消预约会让实训室提前或准时关门。'),
      pick('5', 3, 'What is the notice mainly for?', [
        'To invite students to a single evening event.',
        'To explain how students can book and use the room fairly.',
        'To teach students how to operate a cutting machine.',
        'To ask students to buy their own equipment.',
      ], 1, '全文说明预约、签到、候补、安全讲解及取消规则。设备讲解只是一项使用条件，文章未教具体的操作步骤。'),
    ], `
Evening Practice Room

The skills centre opens its practice room from Tuesday to Thursday. Each evening has two one-hour sessions, starting at 5:30 and 6:30. To reserve a computer, fill in the online form by noon on the previous day.

Sign in at the front desk when you arrive. If you have not signed in ten minutes after the session starts, your place will be released. Students waiting at the desk can then use any free computer, in the order they arrived.

The cutting machine has a separate booking list. Before booking it, you must attend the safety talk in person at 5:30 on a Tuesday. There is a video to help you remember the rules, but watching it does not count as attending the talk.

If you cannot come, cancel as soon as you know. Waiting students can get an earlier message and plan their visit. Some need to decide how to get home before their last class ends.`.trim());

  const readingFive = topic('high-score-reading-5', '冲高分阅读 · 准时交付的订单', 14,
    'reading-5', '阅读 · 修鞋店的交付记录', [
      pick('1', 3, 'Why did Niko first want to improve the machine?', [
        'Customers had complained about the noise it made.',
        'She thought the machine caused most late orders.',
        'The repair shop planned to sell it.',
        'She had never learned how to use it.',
      ], 1, '首段说 Niko 以为订单延误源于机器太慢。A 是可能发生的事，但原文没有顾客抱怨噪音。'),
      pick('2', 3, 'What did the red labels show?', [
        'Which pairs could be collected first.',
        'Which pairs needed a new sole.',
        'Which pairs had arrived that morning.',
        'Which pairs needed to wait for a part.',
      ], 3, '第三段说明缺零件的鞋用红标签；到件后另行处理。当天到店的订单不一定贴红签。'),
      pick('3', 3, 'What happened in the following two weeks?', [
        'Late orders went down while repair time stayed about the same.',
        'The time needed for each repair fell by half.',
        'The shop finished more than twice as many pairs.',
        'The shop stopped accepting jobs that needed special parts.',
      ], 0, '第四段说延误从每周大约五份降到一份，单次修理的用时基本相同。不能从这个变化推断总单量翻番。'),
      pick('4', 3, 'What does “the usual time no longer applies” mean in the last paragraph?', [
        'Workers can spend as long as they want on the job.',
        'Customers should get used to waiting longer for every order.',
        'The normal collection date does not suit that particular order.',
        'The shop will close early when a part is missing.',
      ], 2, '有些订单需要等零件，顾客应当知道为什么这单不能按一般日期领取。B 把个别情况扩大成每笔订单。'),
      pick('5', 3, 'Which lesson did Niko learn from the change?', [
        'New equipment is the surest way to save time.',
        'A clear record can help a team address the real cause of delay.',
        'Customers prefer the same promise for every repair.',
        'Repair workers should avoid sharing tasks.',
      ], 1, '记录显示时间主要耗在等件及重复查看上。分类和通知解决了这两件事。A 把 Niko 最初的猜测当成结论，机器并没有换。'),
    ], `
Niko worked in a shoe repair shop during her work placement. The shop sometimes missed the collection dates written on its receipts. She thought its old machine was too slow and suggested replacing it.

Her supervisor asked her to follow ten orders and note when each one moved to the next step. The machine was busy, but most pairs spent very little time on it. Shoes often sat on a shelf for a day while a part was on its way. Meanwhile, different workers picked up the same pair, checked the order and then put it back.

The shop tried a new system. A red label marked any pair still waiting for a part. One worker checked the red labels each morning and put ready pairs on a separate shelf. When a part would arrive late, the worker phoned the customer and agreed on a new collection date.

Over the next two weeks, the shop went from about five late orders a week to one. Each repair took about the same amount of time once the work began, and the old machine stayed.

“I was looking at the machine because I could see it turning,” Niko said. “The record showed where we were really losing time. And when the usual time no longer applies, the customer deserves to know why.”`.trim());

  const clozeThree = topic('high-score-cloze-3', '冲高分完形 · 开放日的信息台', 18,
    'cloze', '完形 · 开放日的信息台', [
      pick('1', 2, '填第 1 空。', ['take part', 'take place', 'make up', 'set off'], 1, '主语是 a talk，问题是讲座在哪里举行，用 take place。take part 要用人作主语，表示参加。'),
      pick('2', 2, '填第 2 空。', ['belonged', 'turned', 'pointed', 'carried'], 2, '为了回答场地问题，工作人员指地图上的房间。point to 是指向，turn to 通常表示转向或求助。'),
      pick('3', 2, '填第 3 空。', ['so', 'or', 'since', 'but'], 3, '指的是印好的旧地图，但上午实际换了房间。so 会把互相冲突的两条信息连成结果。'),
      pick('4', 2, '填第 4 空。', ['record', 'fold', 'hide', 'borrow'], 0, '后文把原房间和新房间写到板上，说明板子负责记录变更。hide 表示藏起来，和给人看矛盾。'),
      pick('5', 2, '填第 5 空。', ['private', 'original', 'empty', 'largest'], 1, 'replacement 指换上的新房间，与它并列对照的是原来的房号。空不空并非表格分类依据。'),
      pick('6', 2, '填第 6 空。', ['crowded', 'familiar', 'coloured', 'unconfirmed'], 3, '前句说两条消息尚待确认，所以用问号标未核实的信息。familiar 表示熟悉，不能解释为什么标问号。'),
      pick('7', 2, '填第 7 空。', ['unless', 'although', 'if', 'because'], 2, '未确认时，就让访客去工作人员处询问，if 引出适用条件。unless 会变成「除非无法确认」，意思相反。'),
      pick('8', 2, '填第 8 空。', ['instead', 'apart', 'because', 'as'], 0, 'instead of 接 doing；前后是以前叫人回来与现在主动收集问题两种做法。because of 会引出原因。'),
      pick('9', 2, '填第 9 空。', ['refuse', 'memorise', 'promise', 'explain'], 3, '访客被指上楼，老师请人说明缘由。memorise 意为记住，既不能回答访客也没有这个交际目的。'),
      pick('10', 2, '填第 10 空。', ['better', 'rather', 'less', 'faster'], 1, 'rather than 表示用改变做法来解决问题，避免互相责怪。better than 单纯比较程度，无法连起当前句式。'),
      pick('11', 2, '填第 11 空。', ['disappeared', 'closed', 'grown', 'stopped'], 2, '板子需要额外帮手，说明等候队伍变长了。disappeared 会让找帮手的理由不成立。'),
      pick('12', 2, '填第 12 空。', ['take', 'look', 'fall', 'put'], 0, '一人离开后下一人接手，用 take over。look over 是检查。'),
      pick('13', 2, '填第 13 空。', ['much', 'a little', 'enough', 'another'], 2, '后面是 everyone to sit down，需要足够多的椅子。another 后一般直接接单数可数名词，不能搭 chairs。'),
      pick('14', 2, '填第 14 空。', ['less', 'fewer', 'little', 'every'], 1, '指示牌回答了多数人的问题，问同一个问题的人变少。people 是复数，比较数量用 fewer。'),
      pick('15', 2, '填第 15 空。', ['quick', 'popular', 'polite', 'accurate'], 3, '故事的转折是印刷信息过时，先核实后回答。polite 是礼貌，不能解决信息正确与否。'),
    ], markBlanks(`
Our class ran an information desk at the school open day. The first visitor asked where a photography talk would [1]. I [2] to a room on the printed map, [3] the talk had moved downstairs that morning. By the time I heard about the move, several visitors were already climbing the stairs.

We put a small board behind the desk to [4] changes. On each line we put the [5] room number on the left and the replacement on the right. The teacher told us that two other announcements still needed to be checked. We marked any details that were [6] with a question mark. We agreed that [7] we could not check a change in time, we would ask visitors to speak to a member of staff.

We used small slips to collect questions [8] of telling people to come back later. When the teacher asked one of us to [9] why visitors had been sent upstairs, we showed her both maps. In the end we changed our method [10] than blaming anyone for the mistake.

Later a second volunteer joined us, because the queue had [11] while only one helper was free. We introduced short shifts so that one helper could [12] over as soon as another left.

The next day we found [13] chairs for everyone to sit down and moved the signs to the entrance. Most visitors found the right floor straight away, so [14] people asked the same question than on the first day. I used to think answering quickly was the most important skill. Now I always check that the answer is [15] before I give it.`));

  const insertTwoSentences = ["We needed a way to guide visitors without using the lights.","I no longer thought that a simple backup plan was a waste of time.","That small gap was now more useful than any of our signs.","As soon as the doors opened, the first group slowed down at the turn.","Instead of waiting for the power to come back, we changed the route."];
  const insertTwo = topic("high-score-insert-2", "冲高分选句 · 展览前的一次停电", 12,
    'insert', "短文选句 · 叙事顺序与回扣", [
      pick('1', 3, '填第 1 空。', insertTwoSentences, 0,
        "前一句说停电后远处箭头难以辨认，后一句说明开门前只剩二十分钟。这里先交代要解决的问题：不用照明也要能引导人。E 是找到纸地图第二条路之后的做法，这里还没介绍新路线。",
        "The arrows near the far wall were hard to read. [1] We still had twenty minutes before the visitors arrived."),
      pick('2', 3, '填第 2 空。', insertTwoSentences, 4,
        "前一句地图上出现靠窗的第二条路，后一句搬桌子检查通行，都是改路线而非等待来电。A 只提出引路需求，没说明接下来为什么搬桌子。",
        "It showed a second path beside the windows. [2] We moved two tables away from the windows."),
      pick('3', 3, '填第 3 空。', insertTwoSentences, 2,
        "前一句只有转身所需的空隙，后一句 there 是把志愿者安排在这个位置。C 的 That small gap 有明确所指；D 已经出现访客，不合此处仍在布置的时间。",
        "There was just enough space between a table and the wall for a person to turn. [3] We placed a student there."),
      pick('4', 3, '填第 4 空。', insertTwoSentences, 3,
        "前段已经安排引路人，后一句 our helper 开始给访客指路；D 把时间推进到开门后，且 at the turn 回扣转弯的位置。C 只说空隙有用，不能引出第一批访客已到。",
        "We placed a student there to show visitors where to go. [4] Our helper pointed to the window."),
      pick('5', 3, '填第 5 空。', insertTwoSentences, 1,
        "前一句决定继续用备用路线，后一句作者主动把备用图写进下次计划。B 写出态度改变，呼应开头觉得没必要；E 是之前采取的行动，放这里会打乱时间。",
        "We kept the new route for the rest of the day. [5] On Monday I added a backup map to our plan."),
    ], markBlanks(`
Our class prepared a small photo show in the school hall. My job was to place arrows near the doors. On Friday afternoon, the teacher suggested drawing a paper map as a backup. I thought it was unnecessary. The arrows were clear when the lights were on.

Just before the show began on Saturday, the lights went out. The room was not completely dark, but the arrows near the far wall were hard to read. [1] We still had twenty minutes before the visitors arrived.

A classmate took out the paper map we had finally drawn. It showed a second path beside the windows. [2] We moved two tables away from the windows and checked whether a group could walk past safely.

At one point there was just enough space between a table and the wall for a person to turn. [3] We placed a student there to show visitors where to go.

[4] Our helper pointed to the window and the visitors found the next display. After a few minutes, the group was moving smoothly through the hall.

When the lights came back, nobody asked us to move the tables again. We kept the new route for the rest of the day. [5] On Monday I added a backup map to our plan for the next show.`));

  const insertThreeSentences = ["A short visit, however, does not always mean that a better choice was made.","This is where a few simple categories can help.","A school book shelf can be easy to use without showing every book at once.","Still, labels alone cannot help when the books behind them are all alike.","The students could then compare fewer books without losing the chance to see an unusual one."];
  const insertThree = topic("high-score-insert-3", "冲高分选句 · 旧书共享架该怎么摆", 12,
    'insert', "短文选句 · 说明文论证与例外", [
      pick('1', 3, '填第 1 空。', insertThreeSentences, 2,
        "首段从一长排书带来的选择多过渡到如何整理，C 给出总观点：易用不等于一次展示全部。A 需要先出现访问时间短的数据，首段还没开始观察。",
        "The club thought this would give everyone more choices. [1] The question was how to organise the shelf."),
      pick('2', 3, '填第 2 空。', insertThreeSentences, 0,
        "前一句有人不到一分钟就走，后一句有人很早就退书，说明快不等于选得合适。C 讲展示数量，不直接回应速度和选择质量的反差。",
        "Some took the nearest book and left in less than a minute. [2] Several of those students returned their books before finishing the first chapter."),
      pick('3', 3, '填第 3 空。', insertThreeSentences, 1,
        "前一句是看过太多标题记不住，后一句是按书类挂牌。B 的 categories 恰好承接问题，又引出分类方案。D 要等标签已经引入，不能先说标签不够。",
        "They had forgotten which book they had liked at the start. [3] The club sorted the books into stories, hobbies and short reads."),
      pick('4', 3, '填第 4 空。', insertThreeSentences, 3,
        "前一段刚说给每类挂牌，后一句举例同类内容过于相似。D 用 Still 提出这一步的局限，标签有了也要有真实多样性。B 只推出分类，没有说明分类失效的条件。",
        "The club put a small sign above each group. [4] If the short reads section held only books about sport, a student who wanted a short mystery still had little choice."),
      pick('5', 3, '填第 5 空。', insertThreeSentences, 4,
        "前面有三个不同分组的样书，也保留全架；后面的回访说更多同学愿意读完。E 同时解释减少眼前比较对象、保留探索机会。A 是早前观察到的反例，不是这项设计带来的结果。",
        "The main shelf was still there, so anyone could look further if they wanted. [5] In the next check, more students said they had found something they wanted to finish."),
    ], markBlanks(`
At one school, students put books they had finished on a shelf near the lunch room. At first, all the books stood in one long row. The club thought this would give everyone more choices. [1] The question was how to organise the shelf without making it less interesting.

The club watched students use the shelf for a week. Some took the nearest book and left in less than a minute. [2] Several of those students returned their books before finishing the first chapter. They said they had not found a story they really wanted.

Other students read the titles from one end of the shelf to the other. By the time they reached the far end, they had forgotten which book they had liked at the start. [3] The club sorted the books into stories, hobbies and short reads, and put a small sign above each group.

[4] If the short reads section held only books about sport, a student who wanted a short mystery still had little choice. The club decided to keep different topics within each group.

Finally, the club made a small front display with three examples from different groups. The main shelf was still there, so anyone could look further if they wanted. [5] In the next check, more students said they had found something they wanted to finish.`));


  return [readingOne, readingTwo, readingThree, clozeOne, clozeTwo, insertOne, insertTwo, insertThree, readingFour, readingFive, clozeThree];
})();
