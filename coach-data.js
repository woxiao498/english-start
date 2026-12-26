// Stable IDs keep previous attempts readable. Only feedback is added to form B.
window.COACH_DATA = (() => {
  'use strict';
  const skills = {};
  for (const line of `request 请求与回应 request-reply 看对方请求什么，再看后一句能否帮忙。
comfort 安慰与鼓励 conversation-purpose 对方担心时，回应要缓解担忧，再给出信心的理由。
good 分享好消息 conversation-purpose 好消息要表达祝贺，坏消息才用遗憾或安慰。
word 语境词义 context-actions 把候选意思放回句中，检查它和动作对象是否吻合。
gap 搭配补全 cloze-collocations 先读中文提示，再把完整搭配放回句中核对语义。
phrase 固定搭配 phrases-in-context 把动词和介词当成一个整体，再核对宾语。
context 上下文线索 cloze-later-clue 先找后文能证明选项的词，再回填通读。
contrast 转折关系 cloze-read-back 两句话方向相反时考虑转折，前后互为原因和结果时考虑因果。
logic 逻辑关系 context-cloze 先判断两句之间的关系，再选合适的连接词。
time 时间核对 notice-time 圈出活动动词，区分开门、开始与结束时刻。
place 地点核对 notice-place 区分集合点、活动场地和改后的地点。
bring 自带与提供 notice-bring 看清谁提供物品，分清自带、借用和可选。
main 主旨概括 reading-main-idea 用全文的起因、变化和结局检验主旨，别只看一个细节。
why 原因与目的 reason-or-purpose 看清问的是原因还是目的，定位对应行为的前后两句。
purpose 判断用途 reading-purpose 看读者是谁、文字要读者做什么。
detail 阅读定位 reading-question-words 圈出题干中的人、事、时间，回原文核对细节。
link 上下句衔接 insert-both-sides 把选句放回去，读前后两句，核对人物、地点和逻辑。
refer 代词指代 insert-reference 向前找与代词在单复数和语义上都一致的名词。
past 一般过去时 past-form 先找过去时间，再检查动词是否需要不规则变化。
plural 名词复数 noun-count 注意数量词和可数名词的复数形式。
prep 介词搭配 time-duration 钟点前用 at，具体某天用 on，年份月份前用 in。
indirect 宾语从句 embedded-question 疑问词后使用主语在前、谓语在后的陈述语序。
progress 过去进行时 past-in-progress 过去某一时刻正在发生的动作，用 was 或 were 加动词的 ing 形式。
form 词形与句法 gap-word-job 先判断空格在句中作什么成分，再决定词形。
sentence 句子结构 sentence-past-phrase 先定主语和时间，再补全谓语与搭配。
email 应用写作 email-plan 先列收件人、目的和要求的细节，写完逐项划掉。`.split('\n')) {
    const [id, name, lesson, tip] = line.split(' ');
    skills[id] = {id, name, lesson, tip};
  }
  const tags = 'request comfort good phrase word word context contrast context time place bring main why purpose word link link refer past plural prep past indirect progress email'.split(' ');
  const notes = [
    'Could you help me 是请求。后面说现在有空，说明愿意帮忙。Of course 表示答应。Not at all 常用来回应道谢，I don’t think so 表示不同意，See you later 是道别。',
    'I’m afraid 表示担心，后句说对方已经练了很多次。Don’t worry 能安慰对方。I agree 反而像在肯定他会演不好。',
    '对方得到工作，是好消息。Glad to hear that 表示为他高兴。其余回答多用于坏消息、道歉或安慰。',
    '看宾语 papers 和地点 off the floor，动作是把地上的纸捡起来。接人、学会和加速都不能解释地上的纸。',
    '分号后说水面没有任何东西在动。still 在 is 后面描述湖面状态，意思是平静的。若表示仍然，后面还缺少描述状态的词。',
    '阳光从窗户照进房间，说明房间明亮。bright 形容人时才可能表示聪明。',
    'could not find 表明找不到钥匙，她以为自己弄丢了。planned 是计划，painted 是涂色，sold 是卖掉，都解释不了后文四处寻找的动作。',
    '她在书桌上找了，却没找到。前面是寻找，后面是落空，用 but 转折。because 引出原因，if 引出条件，or 表示另一个选择。',
    '后文说在英语书下面找到钥匙。school bag 可以装书。书桌已经找过，校门和窗户都不能解释书的位置。',
    null,null,null,
    '开头 Bo 想独自完成，结尾他会从一开始就找同学合作。首尾变化说明他学会了分工。省纸、活动取消和海报丢失都不符合结局。',
    '离开幕仅剩一小时，海报还有一半空白，说明时间不够。他仍要完成海报，也没有人让他买纸。',
    '开头直接问是否新到学校，后面分步骤教人找教室，符合新生指南。菜单、日记和故事都不具备这种用途。',
    'landmark 后逗号引出的 a place ... 是同位语，解释它是能帮助认路的显眼地点。图书馆和体育馆是例子，地图是使用的工具。',
    '下句说门锁着，说明当天图书馆没开。先交代关闭，才有换地方的原因。',
    'instead 表示改去另一处。后面出现美术老师和可用的桌子，说明大家去了美术室，并未回家。',
    'it 指上一句的彩铅盒。老师把它拿下来，说明它在高处，选 high shelf。'
  ];
  window.EXAM_B.sections.flatMap(s=>s.questions).forEach((q,i)=>{
    q.skill = tags[i];
    if (notes[i]) q.reference = notes[i];
  });
  function classify(section,q) {
    if (q.skill && skills[q.skill]) return q.skill;
    const ref=q.reference || '';
    if (q.clozeSkill) return ({context:'context',logic:'logic',collocation:'phrase'})[q.clozeSkill];
    if (section.id.startsWith('reading')) {
      if (/mainly|best title|main idea/i.test(q.prompt)) return 'main';
      if (/^why/i.test(q.prompt)) return 'why';
      if (/purpose|most likely from/i.test(q.prompt)) return 'purpose';
      return 'detail';
    }
    if (section.id==='grammar' || section.id==='sentence') {
      if (/进行时|正在/.test(ref)) return 'progress';
      if (/陈述语序|宾语从句/.test(ref)) return 'indirect';
      if (/复数/.test(ref)) return 'plural';
      if (/过去时|过去式/.test(ref)) return 'past';
    }
    if (section.id==='dialogue') {
      if (/安慰|担心|鼓励/.test(ref)) return 'comfort';
      if (/祝贺|好消息/.test(ref)) return 'good';
      if (/请求|帮忙/.test(ref)) return 'request';
      return 'dialogue';
    }
    return ({'cloze-logic':'logic','cloze-context':'context','cloze-collocation':'phrase',cloze:'context',words:'word',insert:'link',grammar:'form',sentence:'sentence',email:'email'})[section.id] || 'detail';
  }
  skills.dialogue={id:'dialogue',name:'对话意图',lesson:'conversation-purpose',tip:'先看对方在问什么，再对照回应是否切题。'};
  const routes=['零基础起步','稳定提分','高分冲刺'];
  const empty=()=>({route:1,changed:0,log:{},drafts:{}});
  const obj=x=>x && typeof x==='object' && !Array.isArray(x);
  const timestamp=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000;
  const valid=x=>obj(x)&&Number.isInteger(x.route)&&!!routes[x.route]&&timestamp(x.changed)&&obj(x.log)&&obj(x.drafts)
    && Object.entries(x.log).every(([id,r])=>/^[a-z0-9-]{1,50}$/.test(id)&&obj(r)&&timestamp(r.at)&&timestamp(r.due)&&[r.right,r.n,r.streak].every(timestamp)&&r.n>=r.right&&r.streak<=r.right&&typeof r.ok==='boolean')
    && Object.entries(x.drafts).every(([id,r])=>/^[a-z0-9-]{1,50}$/.test(id)&&obj(r)&&timestamp(r.at)&&typeof r.text==='string'&&r.text.length<=1600);
  function merge(a=empty(),b=empty()) {
    const result={...(b.changed>a.changed?b:a)};
    for (const k of ['log','drafts']) {
      result[k]={...a[k]};
      for(const [id,row] of Object.entries(b[k])) {
        if(!Object.hasOwn(result[k],id)||row.at>result[k][id].at) result[k][id]=row;
      }
    }
    return result;
  }
  return {skills, classify, routes, valid, merge, empty};
})();
