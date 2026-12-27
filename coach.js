window.createStudyCoach = function (ui) {
  'use strict';
  const {el,button,heading,card,course,paperMode,storageUnavailable,lessons,openLesson,display,backup,home,prep} = ui;
  const {skills,classify,routes,empty,merge,valid} = window.COACH_DATA;
  const {drills,words,letters} = window.SPRINT_BANK;
  const key='english-start:coach:1', day=86400000;
  const onDay=t=>Math.floor((t+8*3600000)/day);
  const dataById=new Map(drills.map(q=>[q.id,q]));
  const gapById=new Map(words.filter(w=>w.kind==='phrases').map((w,i)=>[w.id,dataById.get('g-'+i)]));
  const daysToExam=()=>Math.ceil((Date.UTC(2027,0,10)-onDay(Date.now())*day)/day);
  const read=()=>{try { const s=JSON.parse(localStorage.getItem(key)); return valid(s)?s:empty(); } catch {return empty();}};
  let data=read();
  function save(){
    data=merge(read(),data);
    try {localStorage.setItem(key,JSON.stringify(data));} catch {storageUnavailable();}
  }
  function record(q,ok) {
    const old=data.log[q.id], at=Date.now(), streak=ok?(old?.streak||0)+1:0;
    data.log[q.id]={at,n:(old?.n||0)+1,right:(old?.right||0)+Number(ok),streak,ok,
      due:(onDay(at)+[1,1,3,7,14,30][Math.min(5,streak)])*day-8*3600000};
    save();
  }
  const btn=(name,fn,primary=false)=>button(name,'btn'+(primary?' primary':''),fn);
  const line=(...items)=>{const div=el('div',null,'coach-row');div.append(...items);return div;};
  const note=t=>el('p',t,'note');
  const show=(name,sub,draw)=>display(()=>{
    card.classList.add('on-coach');card.setAttribute('aria-label',name);
    heading('英语起步 · 自学',name,sub);
    if (['学习报告','跨设备同步','错题与标记','应用写作','问老师','今日学习','考点专练','词汇与搭配'].includes(name)) {
      ui.studyNav(({'学习报告':'progress','跨设备同步':'progress','应用写作':'writing'})[name] || null);
    }
    draw();
  });
  function box(title,sub,...items){
    const div=el('section',null,'coach-block');div.append(el('h2',title));
    if(sub)div.append(note(sub));
    div.append(...items);return div;
  }
  function evidence(){
    let records={};try {records=JSON.parse(localStorage.getItem('english-start:papers:1'))||{};}catch{}
    const groups={}, mistakes=[], seen=new Set();
    function count(id,ok,at,points=1,fix=false){
      const g=groups[id] ||= {id,total:0,right:0,loss:0,recent:0,lastError:0,practised:0};
      g.total++;g.right+=+ok;
      if(!ok){ g.loss+=points;g.lastError=Math.max(g.lastError,at||1); }
      if(fix&&ok) g.practised=Math.max(g.practised,at);
      g.recent=Math.max(g.recent,at||0);
    }
    for(const paper of paperMode.allPapers){
      const last=records[paper.id]?.last;
      if(!last?.answers)continue;
      for(const section of paper.sections)for(const q of section.questions){
        const mark=paperMode.scoreQuestion(q,last);
        if(['blank','pending'].includes(mark.kind))continue;
        const id=classify(section,q),ok=mark.score===q.points;
        count(id,ok,last.at,q.points-mark.score);
        if(!ok)mistakes.push({paper,section,q,id,at:last.at||0,corrected:last.corrected?.[q.id]});
      }
    }
    let today=0;
    const due=[],failed=[];
    for(const [id,r] of Object.entries(data.log)){
      const q=dataById.get(id);if(!q)continue;
      seen.add(id); if(onDay(r.at)===onDay(Date.now()))today++;
      count(q.skill,r.ok,r.at,1,true);
      if(r.due<=Date.now())due.push(q);
      if(!r.ok)failed.push(q);
    }
    due.sort((a,b)=>data.log[a.id].due-data.log[b.id].due);
    const groupsList=Object.values(groups).sort((a,b)=> (Number(b.lastError>b.practised)-Number(a.lastError>a.practised))||b.loss-a.loss||b.recent-a.recent);
    return {groupsList,mistakes,seen,today,due,failed};
  }
  const bySkill=id=>drills.filter(q=>q.skill===id);
  const rank=q=>{const r=data.log[q.id];return !r?0:r.due<=Date.now()?-1:r.at;};
  function pick(items,n=3){
    return items.slice().sort((a,b)=>rank(a)-rank(b)).slice(0,n);
  }
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const skillRun=(id,back=plan)=>round(pick(bySkill(id)),back,skills[id].name);
  function study(id,back){
    const s=skills[id],lesson=lessons.find(l=>l.id===s.lesson);
    openLesson(lesson,!!course.lessons[lesson.id]?.complete,{label:'再练 · '+s.name,run:()=>skillRun(id,back)});
  }
  function round(items,back=plan,title='今日练习'){
    let pos=0,score=0;
    function question(){
      const q=items[pos];
      if(!q)return show('本轮完成','本轮答对 '+score+' / '+items.length+' 题',()=>{
        const wrong=items.filter(q=>!data.log[q.id]?.ok);
        card.append(box(wrong.length?'明天再巩固':'换个情境再检查',wrong.length?'明天优先复习这些题。':'复习会按实际作答安排到明天、3 天、7 天或更久以后。'));
        for(const q of wrong)card.append(box(q.prompt,q.options[0]+' · '+q.why,btn('补课 · '+skills[q.skill].name,()=>study(q.skill,back))));
        card.append(line(btn('返回上一页',back,true),btn('学习报告',report),btn('回首页',home)));
      });
      const skill=skills[q.skill];
      show(title,'第 '+(pos+1)+' / '+items.length+' 题 · '+skill.name,()=>{
        const frame=el('section',null,'drill');
        if(q.term)frame.append(note('根据语境选择【 】中词语的意思'));
        frame.append(el('h2',q.prompt,'drill-text'));
        const feedback=el('div',null,'why');feedback.hidden=true;feedback.setAttribute('role','status');
        const options=el('div',null,'quiz-options');
        let locked=false;
        shuffle(q.options).forEach((option,i)=>{
          const control=btn('',()=>{
            if(locked)return;locked=true;
            const ok=option===q.options[0];
            score+=+ok;record(q,ok);
            for(const b of options.children){b.disabled=true;if(b.dataset.right)b.dataset.result='correct';}
            if(!ok) control.dataset.result='retry';
            feedback.hidden=false;
            feedback.append(el('strong',ok?'答对了':'答错了，正确答案 · '+q.options[0]),el('p',q.why),note(skill.tip));
            const next=btn(pos+1<items.length?'下一题':'看本轮结果',()=>{pos++;question();},true);
            feedback.append(line(next,btn('问老师',()=>tools.tutor(q.prompt+' '+q.options[0]+' '+q.why,()=>{pos++;question();}))));
            next.focus({preventScroll:true});feedback.scrollIntoView({block:'nearest'});
          });
          control.classList.add('option');
          control.append(el('span','ABCD'[i],'option-letter'),el('span',option,'option-text'));
          if(option===q.options[0])control.dataset.right='yes';
          options.append(control);
        });
        frame.append(options,feedback);card.append(frame,line(btn('退出本轮',back)));
      });
    }
    question();
  }
  function makePlan(){
    const ev=evidence(),d=daysToExam(),track=data.route;
    const target=[6,10,16][track]+(d>=3&&d<=15?2:d>=0&&d<=2?-3:0);
    const defaults=[['request','word','time','plural','phrase','dialogue'],['contrast','past','detail','phrase','form','word'],['link','indirect','logic','main','progress','why']][track];
    const weak=ev.groupsList.filter(g=>g.lastError && g.practised<=g.lastError).map(g=>g.id);
    const pool=Object.keys(skills);
    const offset=Math.abs(onDay(Date.now()))%pool.length;
    const focus=[...new Set([...weak,...defaults,...pool.slice(offset),...pool.slice(0,offset)])];
    const chosen=new Map();
    function add(q){if(q && chosen.size<Math.max(0,target-ev.today)&&onDay(data.log[q.id]?.at||0)!==onDay(Date.now()))chosen.set(q.id,q);}
    ev.due.slice(0,Math.ceil(target/2)).forEach(add);
    for(const id of focus){
      const items=bySkill(id).filter(q=>!ev.seen.has(q.id)||data.log[q.id].due<=Date.now());
      pick(items,3).forEach(add);
    }
    if(chosen.size<target-ev.today)pick(drills,drills.length).forEach(add);
    const items=[...chosen.values()];
    return {...ev,d,target,focus,items,weak};
  }
  function plan(){
    const p=makePlan();
    show('今日学习', (p.d>=0?'距英语考试 '+p.d+' 天 · ':'常规练习 · ')+routes[data.route],()=>{
      const buttons=routes.map((label,i)=>{
        const b=btn(label,()=>{data.route=i;data.changed=Date.now();save();plan();},i===data.route);
        b.setAttribute('aria-pressed',i===data.route);return b;
      });
      const desc=['先认词和读懂短句，配合基础课程。','优先补失分考点，用新题检查能否独立作答。','优先处理错题，再练篇章、语法和限时卷。'][data.route];
      card.append(line(...buttons),note(desc));
      const meter=el('progress');meter.max=p.target;meter.value=Math.min(p.today,p.target);
      meter.setAttribute('aria-label','今日专项进度');
      const names=[...new Set(p.items.map(q=>skills[q.skill].name))];
      card.append(box(p.items.length?'今天还剩 '+p.items.length+' 题':'今日目标已完成',
        '已练 '+p.today+' 题 · 目标 '+p.target+' 题 · 到期复习 '+p.due.length+' 题',meter,
        note(names.join('、')||'想继续的话，可以挑一套专项或者练一封邮件。'),
        p.items.length?btn('开始今日练习',()=>round(p.items),true):btn('查看学习报告',report,true)));
      const top=p.weak[0]||p.items[0]?.skill||p.focus[0];
      const routeEvidence=p.groupsList.find(g=>g.id===top);
      if (routeEvidence)card.append(note('推荐依据 · '+skills[top].name+' 已答 '+routeEvidence.total+' 题，答错 '+(routeEvidence.total-routeEvidence.right)+' 题。'));
      card.append(box('补一课 · '+skills[top].name,skills[top].tip,btn('看讲解再练',()=>study(top,plan))));
      card.append(box('按卷面练','整篇阅读、语法填空和完成句子等 9 组练习。交卷后按失分选下一组，单独记录成绩。',btn('选卷面练习',paperMode.openFit)));
      if(data.route===0){const next=lessons.find(l=>!l.practiceUnit&&!course.lessons[l.id]?.complete);if(next)card.append(box('基础课程',next.title,btn('继续学课',()=>openLesson(next))));}
      if(data.route===2)card.append(box('限时训练',p.d>=0&&p.d<=2?'临考优先回顾错题，保持熟悉的节奏。':'可选一组限时长文，整套模考建议预留两小时。',line(btn('选冲高分专项',paperMode.openHighScore),btn('选模考卷',paperMode.openMockList))));
      card.append(line(btn('错题与标记',mistakes),btn('全部考点',topics),btn('练写作',tools.writing)));
    });
  }
  function report(){
    const p=makePlan();
    show('学习报告','试卷取最近一次已核分作答，专项取每道题最后一次作答。跳题和待核对题不进入正确率。',()=>{
      card.append(box('今日 '+p.today+' 题 · 累计专项 '+p.seen.size+' 题','到期 '+p.due.length+' 题 · 试卷失分 '+p.mistakes.length+' 题 · 专项待订正 '+p.failed.length+' 题',
        line(btn('今日学习',plan,true),btn('错题与标记',mistakes),btn('跨设备同步',tools.sync))));
      if(!p.groupsList.length)card.append(box('还没有作答数据','先做一组练习，报告会按考点更新。',btn('开始摸底',prep)));
      for(const g of p.groupsList){
        const percent=Math.round(g.right/g.total*100);
        const bar=el('progress');bar.max=g.total;bar.value=g.right;bar.setAttribute('aria-label',skills[g.id].name);
        const state=g.total<3?'样本较少':percent<70?'建议补课':percent<90?'继续巩固':'表现稳定';
        card.append(box(skills[g.id].name+' · '+percent+'%',g.right+' / '+g.total+' 题答对 · '+state,bar,line(btn('练同一考点',()=>skillRun(g.id,report)),btn('补课',()=>study(g.id,report)))));
      }
    });
  }
  function mistakes(){
    const p=makePlan();
    show('错题与标记','保留原卷失分，方便和订正后的表现对照。',()=>{
      if(p.failed.length)card.append(btn('重练专项错题（'+p.failed.length+'）',()=>round(p.failed,mistakes,'专项错题'),true));
      if(p.due.length)card.append(btn('到期复习（'+p.due.length+'）',()=>round(p.due,mistakes,'到期复习')));
      let records={};try{records=JSON.parse(localStorage.getItem('english-start:papers:1'))||{};}catch{}
      const list=p.mistakes.slice();
      for(const paper of paperMode.allPapers) for(const section of paper.sections)for(const q of section.questions){
        if(records[paper.id]?.last?.flags?.[q.id]&&!list.some(x=>x.paper===paper&&x.q===q))list.push({paper,section,q,id:classify(section,q),flag:true});
      }
      if(!list.length) card.append(note('暂时没有需要回看的试卷题目。'));
      for(const {paper,section,q,id,corrected,flag} of list){
        const starred=records[paper.id]?.last?.flags?.[q.id];
        card.append(box((starred?'★ ':'')+skills[id].name+' · '+(flag?'标记题':corrected?'原题已订正':'原卷失分'),paper.title+' · 第 '+q.id+' 题',
          line(btn('查看原题',()=>paperMode.openResults(paper,section.id,q.id)),btn('练同考点',()=>skillRun(id,mistakes)))));
      }
      const retry=paperMode.mistakeButton();
      if(retry)card.append(retry);
      card.append(line(btn('回今日学习',plan),btn('看报告',report)));
    });
  }
  function topics(){
    show('考点专练','共 '+drills.length+' 题 · 先复习到期题，再练新题。每轮 3 题。',()=>{
      for(const s of Object.values(skills)){
        const rows=bySkill(s.id);
        card.append(box(s.name+' · '+rows.length+' 题',s.tip,line(btn('练 3 题',()=>skillRun(s.id,topics)),btn('从讲解开始',()=>study(s.id,topics)))));
      }
    });
  }
  function lexicon(){
    show('词汇与搭配','530 个单词 · 200 个固定搭配。展开词条查看例句或搭配。',()=>{
      const input=el('input');input.placeholder='搜单词、中文或例句';input.type='search';input.setAttribute('aria-label',input.placeholder);
      const select=el('select');select.setAttribute('aria-label','词汇主题');
      for(const value of ['全部主题',...new Set(words.map(w=>w.topic))])select.append(el('option',value));
      const out=el('div');
      function filter(){
        const term=input.value.trim().toLowerCase();
        const rows=words.filter(w=>(!select.selectedIndex||w.topic===select.value)&&(w.example+w.zh+w.term).toLowerCase().includes(term));
        out.replaceChildren(note(rows.length+' 个词条 · 已练 '+rows.filter(w=>data.log[w.id]).length+' 个'));
        const actions=line();
        actions.classList.add('lex-actions');
        if(rows.length)actions.append(btn('开始这组 · '+Math.min(10,rows.length)+' 题',()=>round(pick(rows.map(w=>dataById.get(w.id)),10),lexicon,'词汇与搭配'),true));
        const gaps=rows.filter(w=>w.kind==='phrases').map(w=>gapById.get(w.id)).filter(Boolean);
        if(gaps.length)actions.append(btn('搭配补全 · '+Math.min(10,gaps.length)+' 题',()=>round(pick(gaps,10),lexicon,'搭配补全')));
        if(rows.length)out.append(actions);
        let limit=0;
        function more(){
          out.querySelector('.more-words')?.remove();
          for(const w of rows.slice(limit,limit+40)){
            const details=el('details',null,'word-entry');
            const summary=el('summary',null,'word-preview');
            summary.append(el('strong',w.term),el('span',w.zh),el('span',data.log[w.id]?'✓ 已练':'未练','note'));
            details.append(summary,el('p',w.example));
            out.append(details);
          }
          limit+=40;
          if(rows.length>limit)out.append(button('显示更多','btn more-words',more));
        }
        more();
      }
      input.addEventListener('input',filter);select.addEventListener('change',filter);card.append(line(input,select),out);filter();
    });
  }
  function explain(row,paper,section,q,mark,last,back){
    const id=classify(section,q),s=skills[id];
    if(mark.kind==='blank'&&!last.flags?.[q.id])return;
    if(mark.score===q.points&&!last.flags?.[q.id]&&id!=='email')return;
    const retry=btn('练同考点 · '+s.name,()=>skillRun(id,back));
    retry.classList.add('soft');
    const controls=line(btn('补课 · '+s.name,()=>study(id,back)),retry);
    if(id==='email')controls.append(btn('检查这封邮件',()=>tools.checkText(q.prompt,last.answers?.[q.id]||'',back)));
    else controls.append(btn('问老师',()=>tools.tutor([section.passage,q.prompt,q.reference].filter(Boolean).join('\n'),back)));
    row.append(box('考点 · '+s.name,s.tip,controls));
  }
  function shortcuts(parent){
    parent.append(line(btn('考点专练',topics),btn('词汇与搭配',lexicon),btn('应用写作',tools.writing),btn('问老师',()=>tools.tutor('',home))));
  }
  function dashboard(intro,task,courseFirst){
    data=merge(data,read());
    const p=makePlan(),active=task.kind==='timed'||task.label==='继续摸底卷'||courseFirst;
    const main=intro.querySelector('.actions');
    const route=btn('今日计划 · '+routes[data.route]+'  ›',plan);route.setAttribute('aria-label','今日计划');route.classList.add('switch-route');
    const head=el('div',null,'hero-eyebrow');head.append(el('span','自主备考'),route);
    intro.prepend(head);
    const primary=main.querySelector('.primary');
    if(!active && (p.groupsList.length||p.seen.size||data.changed)){
      if(primary)primary.classList.remove('primary');
      if(!courseFirst)main.querySelector('.foundation-start')?.remove();
      main.prepend(btn(p.items.length?'继续今日练习':'查看今日报告',p.items.length?plan:report,true));
      intro.querySelector('h1').textContent=p.items.length?'今天练 '+p.items.length+' 题':'今日练习已完成';
      intro.querySelector('.lead').textContent=p.items.length?'先练'+[...new Set(p.items.map(t=>'「'+skills[t.skill].name+'」'))].slice(0,2).join('、')+'。':'今天已练 '+p.today+' 题，复习会按作答情况安排。';
    }
  }
  const tools=window.createNotebook({el,btn,box,line,note,show,card,backup,home,legacy:ui.legacy,openLesson,get:()=>data,save,report,skills,letters,lessons,study,merge});
  return {dashboard,report,plan,topics,lexicon,mistakes,writing:tools.writing,tutor:()=>tools.tutor(),sync:tools.sync,explain,shortcuts};
};
