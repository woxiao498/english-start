/* 原创卷面练习。整卷与分项分别出题，共用本站原有答卷、核分和存档机制。 */
(() => {
  'use strict';
  const mock = [], practice = [];
  function add(target, id, title, first, points, items, passage) {
    const questions = items.map((item, i) => ({ id: String(first + i), points, ...item }));
    target.push({ id, title, questions, ...(passage ? { passage } : {}) });
  }
  const choice = (prompt, options, answer, reference, skill) => ({
    prompt, answer, reference, skill,
    options: options.split('|').map((label, i) => ({ id: 'ABCDE'[i], label }))
  });
  function cloze(target, passage, items) {
    add(target, 'cloze', 'Ⅲ 完形填空', 16, 2, items.map(([options, key, reason, clozeSkill], i) => ({
      ...choice('选择第 ' + (16 + i) + ' 空的最佳答案。', options, key, reason,
        clozeSkill === 'collocation' ? 'phrase' : clozeSkill), clozeSkill
    })), passage);
  }
  function insert(target, passage, options, keys, reasons) {
    add(target, 'insert', 'Ⅳ 短文选句', 41, 3, reasons.map(([reason, skill], i) =>
      choice('为第 ' + (41 + i) + ' 空选一句话。每项只用一次。', options, keys[i], reason, skill)), passage);
  }
  function blank(prompt, keys, reason, skill, reviewUnmatched = false) {
    const accepted = keys.split('|');
    return { prompt, accepted, skill, reviewUnmatched, explanation: reason, reference: accepted[0] + ' · ' + reason };
  }
  function grammar(target, passage, items) {
    add(target, 'grammar', 'Ⅴ 语法填空', 46, 2, items.map(([hint, ...answers], i) =>
      blank('第 ' + (46 + i) + ' 空' + (hint ? '，用 ' + hint + ' 的适当形式填空。' : '，填一个恰当的词。'), ...answers)), passage);
  }
  function complete(prompt, keys, reason, skill = 'sentence') {
    const item = blank(prompt, keys, reason, skill, true);
    item.example = prompt.replace(/____（[^）]+）/, item.accepted[0]);
    return item;
  }
  function email(prompt, reference, content) {
    return {
      prompt: prompt + ' 正文约 40 个英文单词。请写完整邮件，勿使用真实个人信息。',
      reference, openEnded: true, skill: 'email',
      rubric: ['练习自评 · 内容 6 分（每项 2 分）' + content,
        '语言 3 分 · 句子完整、动词形式正确、表达连贯各 1 分。',
        '格式 1 分 · 称呼、结束语、署名齐全。表达可以不同，按要求核对即可。']
    };
  }


  add(mock, 'dialogue', 'Ⅰ 补全对话', 1, 2, [
    choice('A: I’m afraid I’ve broken your cup.\nB: ____ I’ve got another one.','Here you are.|Never mind.|Help yourself.|You’re welcome.','B','对方在道歉，后面说还有一个杯子。Never mind 表示不必介意，You’re welcome 用于回应感谢。','comfort'),
    choice('A: Would you mind moving your bag? I’d like to sit here.\nB: ____ I’ll put it on my knee.','Yes, please.|I’m afraid so.|It’s taken.|Not at all.','D','问的是介不介意。后面马上移包，说明不介意。Yes, please 一般用来接受提议。','request'),
    choice('A: Our class won first prize in the singing competition!\nB: ____ When can I see the video?','Congratulations!|Good luck!|Take it easy.|What a pity!','A','won 说明结果已出，听到好消息要祝贺。Good luck 用在比赛之前。','good'),
    choice('A: How would you like your eggs?\nB: ____, please.','Two more|In ten minutes|Boiled|At the table','C','how 问鸡蛋的做法。数量、时间和地点都能在餐馆里问到，但这里要说煮的还是煎的。','dialogue'),
    choice('A: Hello, may I speak to Miss Green?\nB: ____ Shall I take a message?','Speaking.|She’s out at the moment.|This is Miss Green.|You’ve got the wrong number.','B','主动帮忙捎口信，说明接电话的人能联系到她，但她眼下不在。Speaking 表示本人正在接听。','dialogue')
  ]);
  add(mock, 'words', 'Ⅱ 句中词义', 6, 2, [
    choice('The kitchen is small, but there is **room** for one more chair.','空间|房间|机会|客房','A','one more chair 是要放进去的实物。room 在此不可数，表示可利用的空间。','word'),
    choice('The ticket price **covers** lunch, so you won’t have to pay for your meal.','遮盖|报道|走过|包含','D','不用另外付餐费，说明票价里已经算了午餐。报道新闻也能用 cover，但主语是票价。','word'),
    choice('I missed the first bus and had to **catch** the next one.','抓住|感染|赶上|听清','C','the next one 代指下一班车。catch a bus 是赶车，和前半句 missed 呼应。','word'),
    choice('It was her first day at the hotel, so she was shown how to **deal with** complaints.','提出|处理|调查|避免','B','顾客提出投诉，酒店员工要应对投诉。调查只是可能采取的一步，deal with 的范围更广。','phrase'),
    choice('He left school at sixteen to **support** his family by working in a shop.','赞同|养活|支撑|鼓励','B','by working 提示经济来源。对象是家人，语境指挣钱供养他们。','word'),
    choice('I can’t **make out** the number on that bus without my glasses.','编出|填写|看清|算出','C','without my glasses 点明视力问题。号码已经写在车上，无须计算。','phrase'),
    choice('The bank has opened a new **branch** near our school.','分行|树枝|学科|支流','A','看主语 bank 和动词 opened。这里是银行新设的营业机构。','word'),
    choice('Please **hold on** while I put you through to the manager.','坚持下去|抓紧扶手|稍后再打|别挂电话','D','put you through 表示把电话接过去，要求对方留在线上，稍后再打就得先挂断。','phrase'),
    choice('The nurse took my temperature and said it was **normal**.','普通的|正常的|常见的|典型的','B','测的是体温，normal 表示处在正常范围，不能把它当成在描述人的平凡。','word'),
    choice('The outdoor show was **put off** until Monday because of the rain.','取消|提前|推迟|结束','C','until Monday 交代了改到哪一天。取消没有重新安排时间这个含义。','phrase')
  ]);

  add(practice, 'dialogue', 'Ⅰ 补全对话', 1, 2, [
    choice('A: I’m going to take my driving test tomorrow.\nB: ____ I’m sure you can do it.','Congratulations!|That’s all right.|Good luck!|Well done!','C','tomorrow 表示还没有考，先祝好运。Congratulations 和 Well done 都要等取得成绩之后。','good'),
    choice('A: Could you keep an eye on my suitcase for a minute?\nB: ____ I’ll be right here.','Of course.|That’s mine.|I’d love one.|No, thank you.','A','请求的是帮忙照看行李。后面说会留在原地，表明接受请求。','request'),
    choice('A: Sorry, I didn’t quite catch your name.\nB: ____ That’s L-E-E.','Nice to meet you.|How do you do?|It’s my pleasure.|It’s Lee.','D','didn’t catch 表示没有听清，下一句还拼出了姓氏，所以要先重复姓名。','dialogue'),
    choice('A: I’ve got a job interview at nine. What if I’m late?\nB: ____ We still have an hour and it’s only a ten-minute walk.','Hurry up!|Don’t worry.|What a shame!|You’re right.','B','还有一小时，步行只需十分钟，这两个时间用来安慰对方。Hurry up 反而会加重担心。','comfort'),
    choice('A: Shall we meet at the library at two?\nB: ____ My class ends at half past two.\nA: All right. See you at three.','That suits me.|Where is it?|How about an hour later?|How long will it take?','C','两点还在上课，最后约三点。比两点晚一小时的提议同时符合上下两句。','dialogue')
  ]);
  add(practice, 'words', 'Ⅱ 句中词义', 6, 2, [
    choice('The new machine can **run** for eight hours on a single battery.','奔跑|运转|经营|流动','B','主语是机器，电池提供动力，八小时说明能运转多久。','word'),
    choice('I’d like to **book** a table for four this Friday evening.','预订|记录|购买|布置','A','给出就餐人数和未来时间。book 在 to 后是动词，表示预订座位。','word'),
    choice('A white cat suddenly appeared in the middle of the road, so the driver **slowed down**.','靠边|转弯|掉头|减速','D','slow 描述速度变慢。司机可能靠边，但这个短语没有交代方向。','phrase'),
    choice('There is no **charge** for children under six at this museum.','指控|电量|费用|责任','C','博物馆规定入场年龄，no charge 指不用付钱。电量也可用 charge，但这里没有电器。','word'),
    choice('After trying on three pairs of shoes, I finally found a pair that **fit** me.','合脚|吸引|保护|适应','A','try on 的对象是鞋，fit 说鞋的大小正好。适应环境通常用 fit in 或 adapt。','word'),
    choice('We **ran out of** milk, so I went to the shop to buy some more.','倒掉了|洒出了|用完了|带走了','C','要再去买，表示原有的牛奶没有了。run out of 只说明用尽，没有说被倒掉。','phrase'),
    choice('The bus was so crowded that I had to **stand** all the way home.','忍受|代表|站立|坚持','C','车上拥挤，暗示没有座位。表示忍受时，stand 通常还要接让人受不了的事物。','word'),
    choice('A sign at the entrance says, “Please **keep off** the grass.”','修剪|保护|清除|勿踩','D','off 表示离开草地表面，告示直接要求人不要踩上去。保护是目的。','phrase'),
    choice('The shop will **deliver** your new desk to your home on Tuesday.','送到|发表|交出|生产','A','主语是商店，desk 是货物，to your home 指送货目的地。发表演说搭配 a speech。','word'),
    choice('I didn’t plan to visit the old street. I found it **by chance** on my way to the station.','提前|偶然|独自|特意','B','didn’t plan 直接排除特意去。by chance 表示没有计划、碰巧遇到。','phrase')
  ]);

  cloze(mock,
    'The first time I worked at a bicycle shop, I thought the most important tool was the biggest one on the wall. My teacher, Mr Sun, soon taught me a different [16] ____.\n\n' +
    'One morning a girl brought in a bicycle. “It makes a funny noise,” she said. Before she could say anything else, I turned the bicycle upside down and began to [17] ____ the wheels. They went round smoothly. I checked the chain, too. Nothing was [18] ____.\n\n' +
    '“Are you sure you heard it?” I asked. The girl looked down at her shoes. Mr Sun put the bicycle back on the ground. “When do you hear this [19] ____?” he asked her [20] ____.\n\n' +
    '“Only when I go over a bump,” she replied. “And it comes from somewhere [21] ____ me.” She pointed to the back of the bicycle.\n\n' +
    'Mr Sun asked me to [22] ____ the bicycle a little and let it drop. There was a clear knock. This time I heard it [23] ____. A small metal box under the seat was [24] ____. Each time the bicycle moved up and down, the box [25] ____ the seat. It took me less than a minute to [26] ____ the two screws that held it in place.\n\n' +
    'The girl rode over a bump outside. She came back with a [27] ____. “It’s quiet now!”\n\n' +
    'Before she left, I stopped her to [28] ____ for doubting her. “Next time,” she said, “let me [29] ____ my sentence.”\n\n' +
    'I still have many tools in my own shop today, [30] ____ the first thing I do is listen.',
    [
      ['language|lesson|game|subject','B','结尾写到作者学会先听人说完。teach sb. a lesson 在这里是让人从经历中学到道理。','collocation'],
      ['paint|wash|replace|turn','D','下一句 went round smoothly 表明作者先让车轮转起来，尚未查出要更换的零件。','context'],
      ['wrong|ready|missing|new','A','车轮转动顺畅，链条也查过，接下来作者甚至怀疑女孩。Nothing was wrong 表示没有发现异常。','context'],
      ['news|song|noise|voice','C','this 指回女孩开头说的 a funny noise。voice 通常指人的嗓音。','context'],
      ['angrily|gently|carelessly|proudly','B','女孩被质疑后低下头，师傅耐心询问出现的情境，让她继续说。gently 符合安抚的语气。','context'],
      ['behind|above|opposite|in front of','A','紧接着女孩指向车后部。从骑车人的位置看，声音来自身后。','context'],
      ['push|clean|lift|ride','C','let it drop 需要先抬起车。这个动作模拟过颠簸路面。','logic'],
      ['instead|again|either|too','D','之前只有女孩听见，这是作者第一次也听到了。肯定句末的“也”用 too。','logic'],
      ['empty|dirty|loose|locked','C','后文要处理固定盒子的螺丝。能上下晃动并发出碰撞声，说明松了。','context'],
      ['covered|hit|carried|protected','B','knock 是敲击声。上下起伏时松动的盒子撞到车座，hit 的过去式仍是 hit。','context'],
      ['count|hide|collect|tighten','D','held it in place 表明螺丝负责固定。解决松动应拧紧，tighten the screws。','collocation'],
      ['ticket|question|smile|warning','C','试骑后说安静了，问题解决。with a smile 表示面带笑容。','context'],
      ['prepare|apologize|pay|wait','B','doubting her 是自己做错的事。apologize for doing sth. 表示为某事道歉。','collocation'],
      ['finish|copy|translate|read','A','开头女孩还没说完，作者就动手。finish my sentence 指让她把话说完。','context'],
      ['so|or|because|but','D','工具仍有很多，最先做的却是听人说，前后形成转折。','logic']
    ]);

  cloze(practice,
    'On the day of our school’s cooking show, my job was to sell bowls of soup. By noon the line outside our tent was getting [16] ____. I was happy until I saw a man taste his soup, put down his spoon and walk [17] ____ without finishing it.\n\n' +
    'A second customer did the same. I quickly tried the soup [18] ____. It was warm and smelled wonderful, but there was far too much [19] ____ in it. I needed a glass of water after just one spoonful.\n\n' +
    '“Did you add two teaspoonfuls as I asked?” I said to Bo, my partner. He nodded. “So did I,” I said. We had [20] ____ done the same job!\n\n' +
    'There were only twenty minutes [21] ____ before the judges arrived. Bo wanted to [22] ____ the soup and start again. “That would take an hour,” I said. Then I noticed a large pot of potatoes and carrots on the next table. They were cooked in water [23] ____ any salt.\n\n' +
    'We asked the team next to us for [24] ____ to use some of their vegetables and cooking water. They kindly [25] ____. We mixed everything together and [26] ____ the soup once more. This time it was just right.\n\n' +
    'We didn’t win a prize, [27] ____ our pot was empty by the end of the show. Before going home, Bo and I made a [28] ____ of all the jobs for our next show. Beside each job we wrote just [29] ____ name. The name beside “add salt” was not mine. It was [30] ____. Next time I would leave that job to Bo.',
    [
      ['shorter|cheaper|longer|heavier','C','有更多人来排队才能解释 I was happy。队伍用 long 描述长度。','context'],
      ['away|upstairs|in|backwards','A','没喝完就放下勺子离开摊位。walk away 表示走开。','collocation'],
      ['itself|himself|yourself|myself','D','主语是 I，作者决定亲自尝一尝。反身代词与亲自动手的人一致。','context'],
      ['sugar|salt|pepper|oil','B','先看到想喝水，再读到用无盐蔬菜和最后的 add salt。后两处排除了辣椒等干扰。','context'],
      ['neither|never|both|each other','C','Bo 点头，作者又说 So did I。两人都加了盐，用 both。','logic'],
      ['passed|lost|spent|left','D','时间 + left 表示还剩多少时间。评委还没到，强调只剩二十分钟。','collocation'],
      ['hand out|throw away|take back|look after','B','start again 表示另做一锅，所以 Bo 想把原来的汤倒掉。','context'],
      ['without|including|except|against','A','要让过咸的汤变淡，借来的水和菜不能再含盐。without any salt 就是不放盐。','logic'],
      ['money|information|permission|space','C','要用别人的食材，得先得到同意。ask for permission to do sth. 表示请求许可。','collocation'],
      ['refused|forgot|left|agreed','D','后面真的把食材混合了，说明邻组答应了请求。','logic'],
      ['tasted|ordered|served|sold','A','下一句就判断咸淡正好，所以这里再次品尝，而非再卖一次。','context'],
      ['if|but|since|unless','B','没获奖是遗憾，锅空了却说明汤受欢迎，连接这层反差用 but。','logic'],
      ['list|change|choice|pair','A','all the jobs 和 Beside each job 表明他们逐条列出任务。make a list of 表示列清单。','collocation'],
      ['our|another|every|one','D','前面的问题是同一件事做了两遍。这次每项工作只写一个名字。','logic'],
      ['mine|theirs|his|hers','C','最后一句说下次由 Bo 加盐。his 在这里代替 his name，指 Bo 的名字。','context']
    ]);

  add(mock, 'reading-1', 'Ⅳ 阅读理解 A', 31, 3, [
    choice('Why did the writer choose a seat near the door?','To help people find the entrance.|To leave easily if she felt uncomfortable.|To listen to the kitchen staff.|To keep a seat for her grandmother.','B','第一段说不用挤过别人就能离开，紧接着交代她不愿和陌生人说话。座位是给自己留的退路。','why'),
    choice('What was unusual about the books in the library?','They could only be read once.|They had no titles on the list.|They were people with stories to tell.|They were all written by local cooks.','C','第二段说读者借的是一个人，时间到了换读者。厨师只是其中一本“书”。','detail'),
    choice('What made the writer start talking about her own family?','The smell of fresh bread.|A question about her school.|A photograph of a kitchen.|A sound made with two spoons.','D','先定位 two spoons，再顺读到奶奶厨房的回忆。照片是几天后才带来的。','detail'),
    choice('What does “that question” in the last paragraph refer to?','What does home sound like to you?|How long can I borrow a book?|Where did you learn to cook?|Would you like a bowl of rice?','A','回到上段找真正写在卡片上的问句。碗和米饭属于回忆，不能当成指代内容。','refer'),
    choice('Which is the best title for the story?','A Cook Who Opened a Restaurant|How to Take Better Family Photos|From a Quiet Reader to a Living Book|The Last Day of a City Library','C','开头怕和陌生人交谈，结尾报名当一本书，标题要覆盖身份变化。做饭和照片只是中间的线索。','main')
  ], 'I chose the chair nearest the door. If I wanted to leave, I could do so without pushing past anyone. “Anna, you’ll enjoy it,” I told myself. Talking to strangers had never been easy for me, and now my friend Lily, who had promised to come with me, was ill at home.\n\n' +
    'It was my first visit to the Living Library at our town hall. Here you could borrow a person instead of a book. You chose a title from a list and had fifteen minutes to talk to the person behind it. Then a bell rang and another reader took your place.\n\n' +
    'I picked “Thirty Years in a Kitchen”. A retired cook sat down opposite me. I had prepared six questions about his work, but as soon as I opened my notebook, I forgot how to begin. He waited for a moment. Then he took two spoons from his bag and tapped them together.\n\n' +
    'Suddenly I was back in my grandmother’s kitchen. She used to tap two spoons together to call us in for dinner. Before I knew it, I was telling him about the blue bowls she kept for us and the rice that sometimes stuck to the bottom of her pot. When the bell rang, my six questions were still on the page.\n\n' +
    '“I thought you were supposed to tell me your story,” I said. He laughed. “I did. That was how my mother called us, too.” He handed me a card. On the back he had written, “What does home sound like to you?”\n\n' +
    'A few days later I returned with a photograph of my grandmother and a pair of old spoons. I had decided to become a book myself. I knew that question would be a good way to open my story. This time I chose a seat in the middle of the room.');

  add(mock, 'reading-2', 'Ⅳ 阅读理解 B', 36, 3, [
    choice('What did the students want to find out?','Which drinks were the most popular.|Why customers preferred cold drinks.|How much paper a shop used.|Whether a different question could reduce the use of lids.','D','首段问能否只改一句话，就少用一些杯盖。饮品种类、温度和纸张用量都没有作为研究目标。','purpose'),
    choice('What stayed the same during the two weeks?','The price of the drinks.|The words used by the workers.|The number of lids used.|The weather outside the shop.','A','第二段明确说 drinks and prices stayed the same。问题的问法、用盖数和天气都有变化。','detail'),
    choice('How many fewer lids were used in the second week?','24.|48.|72.|120.','B','第一周用 120 个，第二周用 72 个。问 fewer 要相减，72 只是第二周的用量。','detail'),
    choice('Why did the students mention the rain?','To explain a change in drink prices.|To show why the shop closed early.|To offer another possible reason for the result.|To prove that customers disliked the new question.','C','下雨可能使更多人坐在店内，从而少用杯盖。只比较两周还不能排除这种影响。','why'),
    choice('Where would this passage most likely appear?','In a school science magazine.|On a list of drink prices.|In a guide to making paper cups.|On a sign asking people to keep dry.','A','全文按提出问题、试验、记录、讨论局限展开，适合校园科学刊物。文中有饮料却没有价目表。','purpose')
  ], 'At a small drink shop near their school, a group of students noticed that many people took the plastic lids off their cups as soon as they sat down. Could the shop use fewer lids simply by changing a few words? The students decided to find out.\n\n' +
    'For two weeks, they watched the shop for an hour after school each day. During the first week, workers put a lid on each cup unless a customer said, “No lid, please.” In the second week, workers asked, “Would you like a lid?” before putting one on. The drinks and prices stayed the same. A lid was free in both weeks.\n\n' +
    'During the hours the students watched, the shop sold 150 drinks each week. In the first week, 120 went out with lids. In the second, only 72 did. Asking a question seemed to make a difference.\n\n' +
    'But there was something else to think about. It rained almost every afternoon in the second week. More customers may have stayed inside to finish their drinks. Someone sitting at a table is less likely to need a lid than someone walking along a busy street.\n\n' +
    'The students plan to repeat the test. Next time, they will try both ways of serving drinks on the same day and also record whether each customer stays or leaves. These extra notes may help them understand the change better.');

  add(practice, 'reading-1', 'Ⅳ 阅读理解 A', 31, 3, [
    choice('Why did the writer want to finish the table quickly?','He hoped to sell it at the market.|He needed it for his homework.|He had promised to make it for a birthday.|He wanted a photograph for a job interview.','D','第一段要带自己作品的照片去面试。礼物送给谁和为什么赶时间是两个问题。','why'),
    choice('What did Grandpa do when the writer brought him the table?','He measured its legs.|He tried to use it in his usual chair.|He took a picture of it.|He asked for a different colour.','B','爷爷把桌子拉近，坐在常坐的椅子上用它。量尺寸发生在作者回学校之前。','detail'),
    choice('What does “it” in “I had missed it completely” mean?','The way Grandpa used the chair.|The cost of the wood.|The date of the interview.|The colour of the newspaper.','A','前面提到椅子宽扶手挡住桌子，后面又观察他读报的习惯。作者忽略的是爷爷怎样坐着用桌。','refer'),
    choice('How did the writer solve the problem?','By making the chair lower.|By cutting the top into two pieces.|By changing the position of the legs.|By buying a lighter newspaper.','C','文中原桌面保留，桌腿从四角向里移，腾出位置让桌子靠近。注意区分桌腿与椅腿。','detail'),
    choice('What did the writer learn from the experience?','A valuable gift must be made by hand.|A good design starts with the user.|A clear photo can hide a mistake.|The best furniture takes years to make.','B','末段作者先指向爷爷看报的照片。故事重心是使用者的需要，面试照片只是起因。','main')
  ], 'My first job interview was the following Monday. The company made furniture, and the manager had written, “Dear Ben, please bring a photograph of something you have made at school.” It was Thursday already. I worked late in the school workshop to finish a small table for my grandfather.\n\n' +
    'On Friday I carried it to his flat. The top was smooth and all four legs stood firmly on the floor. I put it by the window, where the light was best for a photograph. Grandpa thanked me and pulled it over to his usual chair. He sat down, opened his newspaper and tried to pull the table closer.\n\n' +
    'One of the table legs stopped against the wide arm of the chair. Grandpa had to bend far forward to put his tea down. He had read his paper in that chair every morning for years. It was such an ordinary part of his day that I had missed it completely.\n\n' +
    'I put my camera away. For the next half hour, I watched where he rested his arms, how he turned the pages and which hand he used to pick up his cup. I measured the chair and took the table back to school.\n\n' +
    'Our teacher let me use the workshop on Saturday. I kept the same top but moved the legs in from the corners so that the edge of the table could reach over the arm of the chair. On Sunday, Grandpa could reach his tea without looking up from the sports news.\n\n' +
    'At the interview I showed two photographs. One was of the finished table. The other was of Grandpa reading in his chair. When the manager asked which picture I would look at first if I had to design another table, I pointed to the second one.');

  add(practice, 'reading-2', 'Ⅳ 阅读理解 B', 36, 3, [
    choice('What question did the class try to answer?','Does drawing a route help people remember it?|How often should a visitor check a map?|Which park has the shortest path?|Can a phone show the fastest route?','A','第一段的问题是画路线能否帮助记住路线。公园地图是试验材料。','purpose'),
    choice('What did both groups do before the break?','They walked through a real park.|They drew the route from memory.|They looked at the same map for two minutes.|They chose a route for another group.','C','both groups 的共同条件是同一张地图和相同的观察时间。只有第二组动笔描画。','detail'),
    choice('How many students in the drawing group marked all the turns correctly?','Six.|Nine.|Fifteen.|Twenty.','C','定位 drawing group 和 all the turns，找到 15 人。6 是两组答对人数之差，20 是每组人数。','detail'),
    choice('Why was an imaginary park used?','To make the route longer.|To make sure nobody knew the route already.|To let the class visit the park later.|To help students find a real bus stop.','B','虚构公园意味着没人因以前去过而占优势。先前是否熟悉路线会干扰比较。','why'),
    choice('Which statement is supported by the test?','Drawing saves time on every journey.|All students should stop using phone maps.|Drawing is best for remembering street names.|More students in the drawing group remembered every turn.','D','试验直接比较的是两组记对全部拐弯的人数。没有测旅途时间或街名，也没有比较手机。','main')
  ], 'If you have to find your way through a new place, you may look at a map several times. Would drawing the route while looking at the map help you remember it later? A geography class tried a small test.\n\n' +
    'The class made a map of an imaginary park with a lake, a tower and several paths. The park did not exist, so no one could have visited it before. A red line showed a route with five turns from the bus stop to the tower.\n\n' +
    'Forty students from another class picked numbers from a bag to form two equal groups. Both groups looked at the same map for two minutes. The first group simply studied it. As they looked, students in the second group also copied the route onto maps showing only the park and its paths. All maps were then collected.\n\n' +
    'After a ten-minute break, each student received a fresh map without the line and tried to mark the route from memory. Nine students in the first group got all five turns right. In the drawing group, fifteen did.\n\n' +
    'The difference is interesting, but the class tested only one short route on paper. Finding your way in a real park full of people may be quite different. The class would like to try a longer route next and see whether the students still remember it the following day.');

  insert(mock,
    'Many people keep a diary when they travel. They write about famous buildings and take pictures of beautiful views. When I came home from my first trip alone, however, something was missing from my diary. [41] ____ I could see the station in a photograph, but I could no longer remember the tune a man had played outside it.\n\n' +
    'On my next trip I took a different kind of diary with me. [42] ____ It was the recording app on my phone. Every evening I chose one sound from the day and saved a few seconds of it.\n\n' +
    'At first I looked for something special, like music at a street show. [43] ____ The soft ring of a bicycle bell, for example, brought back a quiet morning by the river more clearly than any concert did.\n\n' +
    'There was one problem. After a week I had seven files with names like “Recording 006”. [44] ____ Was that the rain on a boat or water falling into a pool? Now I add the place and date to each file before going to bed.\n\n' +
    'Last Sunday my sister asked to hear about my trip. [45] ____ She closed her eyes, listened for a moment and said, “I feel as if I’m there.”',
    'But ordinary sounds often worked better.|Instead of opening my photo album, I played her the bicycle bell.|It had no sounds in it.|I could not always tell where I had made each recording.|This one had neither paper nor a cover.',
    'CEADB', [
      ['先找 missing 的内容。后句看得见车站却想不起曲调，缺的是声音。It 指前面的日记。','refer'],
      ['This one 承接 different kind of diary。没有纸和封面，下一句才揭示它是手机应用。','refer'],
      ['前句追求特别的声音，后面举日常车铃为例。But 负责从特别转向普通。','link'],
      ['文件名只有编号，雨水和池水又难区分，后面才用地点和日期解决来源不明的问题。','link'],
      ['her 指妹妹，下一句 listened 要求前面有播放动作。车铃还照应第三段。','refer']
    ]);

  insert(practice,
    'On my first morning at the repair café, I arrived with a broken clock and a book to read while I waited. A volunteer pulled out a chair beside his desk. [41] ____ “You’re going to help me fix it,” he said. I put my book back in my bag.\n\n' +
    'He asked me to describe the trouble. I told him the clock kept stopping. [42] ____ “About ten past two,” I replied. “The hands always stop in the same place.”\n\n' +
    'We took off the glass cover and slowly moved the longer hand round the clock. [43] ____ The short hand was bent towards the glass, leaving too little space for the other hand to pass.\n\n' +
    'The volunteer gave me a small tool and showed me how to press the short hand back into place. [44] ____ This time the longer hand went past the shorter one without touching it. We put the cover back on.\n\n' +
    'A month later a neighbour knocked on my door with a clock just like mine. I nearly took it from her and told her to come back later. [45] ____ I pulled out a second chair and asked her to sit beside me.',
    'Then we tried the same test again.|“At what time?” he asked.|But I remembered my morning at the café.|I thought he wanted me to sit there and read.|Just past the number two, it caught on the shorter hand.',
    'DBEAC', [
      ['第一段带了书，志愿者拉椅子后，作者以为可以坐下看书。后面的答复打破这个预期。','link'],
      ['下一句答的是具体时刻。上一句只说会停，所以还要追问几点。','link'],
      ['it 指较长的分针。两点十分左右，两针都在数字 2 附近。下文解释了为什么两针会相碰。','refer'],
      ['This time 说明调整后又试了一遍。the same test 指前面转动分针的动作。','refer'],
      ['作者本来差点让邻居离开，后来却拉出椅子。But 引出改变做法的原因，照应开头。','link']
    ]);

  grammar(mock,
    'Last term, a new student joined our class. On her first day she [46] ____ (ask) me how to get to the school farm. I pointed to a small map by the gate. She looked at it [47] ____ (careful) and said, “I can see the farm, but where are we?”\n\n' +
    'It was [48] ____ first time I had looked at the map through a visitor’s eyes. All the school [49] ____ (building) were on it, but the map did not show the position of the reader. I finally understood [50] ____ the new student meant by her question.\n\n' +
    'With [51] ____ (we) art teacher’s help, we spent a week [52] ____ (make) a new map. We drew a red star at the gate [53] ____ wrote “You are here” beside it. We hung the map low on the wall so that even young children were tall enough [54] ____ (see) it.\n\n' +
    'Now a copy of the map hangs at each entrance. The stars are in different places, of course. Each one tells visitors exactly where they are standing when they read the map. Last week a father thanked us [55] ____ helping him find his son’s classroom without asking anyone for directions.',
    [
      ['ask','asked','on her first day 把动作放在上学期那一天。ask 是规则动词，末尾加 ed。','past'],
      ['careful','carefully','空里回答“怎么看”，修饰 looked at 这个动作。看起来很小心才用 looked careful。','form'],
      ['','the','这里指我第一次这样看地图。It was the first time 后面接过去完成时。','gap'],
      ['building','buildings','All 和 were 都指向多个建筑。school 修饰后面的名词，只把 building 变复数。','plural'],
      ['','what','把从句还原为 the student meant something。缺的是 meant 的宾语，用 what 表示她所指的事。','indirect',true],
      ['we','our','后面已有 art teacher，名词前要用 our。ours 可以单独使用，不能直接修饰 teacher。','form'],
      ['make','making','spent a week 后接做的事，用 spend time doing。make 去掉末尾 e 再加 ing。','form'],
      ['','and','drew 和 wrote 是同一主语的两个并列动作。then 单独放在这里不能充当并列连词。','link',true],
      ['see','to see','tall enough 后接不定式，表示个子够高，能看见地图。enough 放在形容词之后。','form'],
      ['','for','us 是感谢的对象，helping 后面说原因。thank sb. for doing sth. 表示因做了某事感谢某人。','prep']
    ]);
  add(mock, 'sentence', 'Ⅵ 完成句子', 56, 3, [
    complete('My brother ____（给我买了一本词典） yesterday.','bought me a dictionary|bought a dictionary for me','yesterday 要求一般过去时。buy 的过去式是 bought，物品放前面时给某人用 for。','past'),
    complete('Could you tell me ____（下一班火车什么时候出发）?','when the next train leaves|when the next train will leave|when the next train is leaving|what time the next train leaves|what time the next train will leave','把直接问句里的 does 去掉，主语 the next train 放在动词前。按时刻表出发可用一般现在时。','indirect'),
    complete('We ____（正在等公共汽车） when it suddenly began to rain.','were waiting for the bus|were waiting for a bus|were waiting for buses','雨突然下起来时等车的动作正在进行。主语是 we，用 were waiting，等某物要有 for。','progress'),
    complete('You ____（最好不要熬夜） before the exam.','had better not stay up late|had better not stay up|’d better not stay up late|’d better not stay up','had better 的否定形式把 not 放在 better 后，接动词原形，不加 to。'),
    complete('Our coach ____（为我们感到骄傲） after we won the game last Sunday.','was proud of us|felt proud of us|took pride in us','上周日用过去时。proud 配 of，名词 pride 配 in，介词后用 us。','prep')
  ]);
  add(mock, 'email', 'Ⅶ 应用写作', 61, 10, [email(
    '假定你是陈晨，外国朋友 Emma 想了解中国的传统手艺。请给她写一封英文邮件，介绍一种你喜欢的传统手艺，说说人们用它做什么，并说明你喜欢它的原因。',
    'Dear Emma,\n\nMy favourite traditional Chinese art is paper cutting. People cut red paper into flowers and animals and put them on windows during the Spring Festival. I love it because an ordinary piece of paper can make a whole room feel warm.\n\nBest wishes,\nChen Chen',
    ' · 点明一种传统手艺，介绍它的用途，说清喜欢它的具体原因。'
  )]);

  grammar(practice,
    'Two months ago, our class visited a small radio station in town. A woman at the front desk gave each of us [46] ____ orange card. “On this card, write down one thing you can hear,” she said. We [47] ____ (stand) there for a minute without saying a word.\n\n' +
    'At first I thought the room was quiet. Then I began to notice the little [48] ____ (sound) around me. Someone was turning the pages of a book, [49] ____ a clock was ticking above the door. My friend Jack held [50] ____ (he) card close to his ear. He could even hear the card moving against his hair.\n\n' +
    'The woman smiled and invited us [51] ____ (follow) her into another room. She broke a carrot in front [52] ____ a microphone. When she played the recording, it sounded just like a branch breaking in the wind. Everyone laughed [53] ____ (loud).\n\n' +
    'Before leaving, I asked her [54] ____ she had learned the trick. “By [55] ____ (listen) to everyday things,” she said. “You can start on your way home.” That afternoon the bus ride home was a lot more interesting than usual.',
    [
      ['','an','第一次说到一张卡片，orange 以元音音素开头。判断 a 或 an 要听紧跟空格的词。','gap',true],
      ['stand','stood','事情发生在两个月前，stand 的过去式是不规则变化 stood。for a minute 说明持续多久。','past'],
      ['sound','sounds','后面列出翻书声和钟声，指多种具体的声音，名词用复数。','plural'],
      ['','and|while|as','翻书和钟走是两个同时出现的声音。可并列叙述，也可表达同时发生。','link',true],
      ['he','his','空后是 card，表达“他的卡片”。这里用物主代词，不能填宾格 him。','form'],
      ['follow','to follow','invited 的宾语 us 已给出，接着说邀请我们做什么，用 invite sb. to do sth.。','form'],
      ['','of','表示在麦克风前面，完整短语是 in front of。不要只看到后面的 a 就另填冠词。','prep'],
      ['loud','loudly|loud','修饰 laughed，用副词。loudly 很常见，loud 也可作副词表示大声地。','form'],
      ['','how','回答 By ... 给出方法。从句里不缺事物，问的是“怎样学会”，用 how。','indirect',true],
      ['listen','listening','by 表示通过某种方式，是介词。介词后动词变成 doing，后面的 to 是 listen to 的一部分。','form']
    ]);
  add(practice, 'sentence', 'Ⅵ 完成句子', 56, 3, [
    complete('The print on this ticket is ____（太小了，我奶奶看不清）.','too small for my grandmother to read|too small for my grandma to read|so small that my grandmother cannot read it|so small that my grandma can’t read it|so small that my grandmother can’t read it|so small that my grandma cannot read it','用 too ... for sb. to do 时，read 的对象就是主语，不再加 it。用 that 从句则要补 it。'),
    complete('I wonder ____（她昨天为什么迟到）.','why she was late yesterday|why she arrived late yesterday|why she came late yesterday','why 后先放 she 再放 was，不要沿用 Why was she ... 的疑问语序。','indirect'),
    complete('Mr Li ____（在这所学校任教） since 2021.','has taught at this school|has been teaching at this school|has taught in this school|has been teaching in this school','since 2021 表示从过去延续到现在。主语为单数，teach 的过去分词是 taught，强调持续也可用 has been teaching。','form'),
    complete('My sister is looking forward to ____（收到你的来信）.','hearing from you|receiving your letter|getting your letter|receiving a letter from you|getting a letter from you','题干已经有 to。look forward to 里的 to 是介词，后面写 hearing，不能再写 to hear。','prep'),
    complete('Please ____（一到家就给我打电话）.','call me as soon as you get home|phone me as soon as you get home|call me as soon as you arrive home|give me a call as soon as you get home|call me the moment you get home','祈使句用动词原形。as soon as 引导的时间从句用一般现在时，get home 中间不加 to。')
  ]);
  add(practice, 'email', 'Ⅶ 应用写作', 61, 10, [email(
    '假定你是王敏，要参加学校的英语故事比赛。请写一封英文邮件给外教 Mr Brown，说明参赛计划和你遇到的一个具体困难，并向他请教解决办法。',
    'Dear Mr Brown,\n\nI plan to enter our school’s English storytelling competition next Friday. I know my story well, but I often forget the first few lines when I face an audience. Could you give me some advice on how to begin with confidence?\n\nBest wishes,\nWang Min',
    ' · 说明参赛计划，描述一个具体困难，针对困难礼貌请教。'
  )]);

  const paper = { id: 'mock-16', title: '原创模拟卷 16', minutes: 120, sections: mock };
  const pace = [5, 8, 20, 14, 14, 10, 15, 12, 12];
  const groups = practice.map((section, i) => ({
    id: 'fit-' + section.id, title: '卷面练习 · ' + section.title.replace(/^[Ⅰ-Ⅶ]+ /, ''),
    sections: [section], suggestedMinutes: pace[i]
  }));
  window.EXAM_MOCKS = [...window.EXAM_MOCKS, paper];
  window.EXAM_FOCUS = [...window.EXAM_FOCUS, ...groups];
  window.EXAM_FIT = { paper, groups };
})();
