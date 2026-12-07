window.startLockedCourse = function () {
  'use strict';

  const lessons = window.LESSONS;
  const mainLessons = lessons.filter((item) => !item.practiceUnit);
  const unitPractice = lessons.filter((item) => item.practiceUnit);
  const card = document.querySelector('#card');
  const returnHome = document.querySelector('#return-home');
  const progress = document.querySelector('#progress');
  const storageNote = document.querySelector('#storage-note');
  const key = 'english-start:course:1';
  const legacyKey = 'english-start:first-hello:1';
  const reviewKey = 'english-start:learned-review:1';
  const examScoreKey = 'english-start:2026-score:1';
  const readingSessionKey = 'english-start:reading-session:1';
  const readingModes = ['readingStart', 'reading', 'readingStory', 'readingGuide'];
  const writingSessionKey = 'english-start:writing-session:1';
  const writingLimits = { grammar: 40, sentence: 160, sentenceBridge: 160, email: 1600 };
  // 题型用于推荐课程；旧满分只用于显示以前手填的成绩。
  const examSections = [
    ['dialogue', '补全对话', 10, ['request-reply', 'conversation-purpose', 'service-borrow', 'service-directions', 'service-booking']],
    ['words', '词汇', 20, ['context-actions', 'phrases-in-context', 'vocab-borrow-lend', 'vocab-return-keep', 'vocab-library-reading']],
    ['cloze', '完形填空', 30, ['context-cloze', 'link-a-list', 'cloze-collocations', 'cloze-later-clue', 'cloze-read-back']],
    ['reading', '阅读理解', 30, ['notice-whole', 'reading-main-idea', 'reading-inference', 'reading-question-words', 'reading-paraphrase', 'reading-exceptions', 'notice-deadline', 'notice-condition', 'notice-change', 'reading-order', 'reading-examples', 'reading-purpose', 'past-story', 'future-notice', 'compare-direction', 'compare-quantity', 'compare-reading', 'reason-or-purpose', 'purpose-or-result', 'reason-purpose-reading', 'rules-can-must', 'rules-mustnt-optional', 'rules-who-reading', 'passive-roles', 'passive-no-agent', 'passive-notice', 'relative-people', 'relative-things', 'relative-notice', 'poster-signup', 'poster-no-experience', 'poster-compare']],
    ['insert', '短文选句', 15, ['reference-basics', 'link-a-sentence', 'insert-reference', 'insert-relation', 'insert-both-sides']],
    ['grammar', '语法填空', 20, ['noun-count', 'past-form', 'one-with-article', 'adjective-adverb', 'time-duration', 'own-things', 'after-ing', 'enough-to', 'present-routine', 'present-negative', 'present-questions', 'past-negative', 'past-questions', 'future-will', 'future-negative', 'gap-what', 'gap-word-job', 'gap-spend-ing']],
    ['sentence', '完成句子', 15, ['embedded-question', 'past-in-progress', 'advice-pride', 'sentence-past-phrase', 'sentence-location-question', 'sentence-proud-boundary']],
    ['email', '应用写作', 10, ['email-plan', 'email-use-details', 'email-specific-reason', 'email-revise']],
  ];
  const screens = ['example', 'build', 'transfer', 'done'];
  const defaultStepLabels = ['先看一句', '拼一句', '认一句'];
  const examTopics = window.EXAM_FOCUS || [];
  let activeAudio = null;
  let lesson = null;
  let state = null;
  let examFollowUp = null;
  let practiceMode = null;
  let directory = null;
  const course = load();
  const practiceDrafts = {};
  const practiceSets = window.NOTICE_TRANSFER;
  const vocabRound = null;
  const vocab = {
    status() {
      const learned = Object.entries(window.VOCAB_COUNTS).reduce((sum,[id,n]) => sum + (course.lessons[id]?.complete ? n : 0),0);
      return { learned };
    },
    taught(id) {
      if (!window.VOCAB_COUNTS[id]) return;
      try {
        const key = 'english-start:vocab:1';
        const saved = JSON.parse(localStorage.getItem(key)) || {};
        saved.introduced ||= {};
        saved.history ||= {};
        saved.introduced[id] ||= Date.now();
        localStorage.setItem(key, JSON.stringify(saved));
      } catch { storageUnavailable(); }
    }
  };
  const paperMode = {
    nextStudy: () => ({kind:'start',label:'做一套摸底卷',note:'原创 B 卷共 26 题，可跳题，交卷后按失分找练习。',open:() => CardAccess.ask('diagnostic')}),
    mistakeButton: () => null,
    showResults: parent => parent.append(el('p','输入卡密后可查看试卷成绩。','note'))
  };

  function fresh(complete = false) {
    return { screen: 'example', filled: [], buildPassed: false, transferPassed: false, complete };
  }

  function storageUnavailable() {
    storageNote.textContent = '这个浏览器不允许保存进度，关掉页面后可能需要重来。';
  }

  function normalize(saved, item, legacy = false) {
    if (!saved || !screens.includes(saved.screen)) return fresh();
    if (!item.build) return saved; // Preserve opaque paid drafts until the full lesson can validate them.
    const order = item.build.order;
    const filled = order && Array.isArray(saved.filled) && saved.filled.length <= order.length &&
      saved.filled.every((id, i) => id === order[i]) ? saved.filled : [];
    const buildPassed = order ? filled.length === order.length : saved.buildPassed === true;
    const transferPassed = buildPassed && saved.transferPassed === true;
    let screen = saved.screen;
    if (screen === 'done' && !transferPassed) screen = 'transfer';
    if (screen === 'transfer' && !buildPassed) screen = 'build';
    return { screen, filled, buildPassed, transferPassed, complete: screen === 'done' || (!legacy && saved.complete === true) };
  }

  function load() {
    const result = { active: null, lessons: {} };
    let raw, legacy;
    try {
      raw = window.localStorage.getItem(key);
      if (raw === null) legacy = window.localStorage.getItem(legacyKey);
    } catch {
      storageUnavailable();
      return result;
    }
    try {
      if (raw !== null) {
        const saved = JSON.parse(raw);
        for (const item of lessons) {
          const draft = saved?.lessons?.[item.id];
          if (draft && screens.includes(draft.screen)) result.lessons[item.id] = normalize(draft, item);
        }
        if (lessons.some((item) => item.id === saved?.active) && result.lessons[saved.active]) result.active = saved.active;
      } else if (legacy) {
        const old = JSON.parse(legacy);
        if (old && screens.includes(old.screen)) {
          const first = lessons[0];
          result.lessons[first.id] = normalize(old, first, true);
          result.active = first.id;
        }
      }
    } catch {
      // A broken save should not prevent opening the course.
    }
    return result;
  }

  function save() {
    try {
      window.localStorage.setItem(key, JSON.stringify(course));
    } catch {
      storageUnavailable();
    }
  }

  function openLesson(item, replay = false, followUp = null) {
    if (!item.build) return CardAccess.ask('lesson=' + item.id);
    directory = null;
    practiceMode = null;
    lesson = item;
    examFollowUp = followUp;
    const previous = course.lessons[item.id];
    state = (!previous || replay) ? fresh(previous?.complete) : previous;
    course.lessons[item.id] = state;
    course.active = item.id;
    save();
    render(true);
  }

  function backToCourse() {
    lesson = null;
    state = null;
    practiceMode = null;
    directory = null;
    render(true);
  }

  function conversationDone() {
    return ['first-hello', 'ask-name', 'first-conversation'].every((id) => course.lessons[id]?.complete);
  }

  function practiceLabel(mode) {
    return '开始' + ({readingStart:'短阅读导学', review:'一分钟回练', noticeReview:'通知复习'}[mode] || mode);
  }
  function eligibleReviewTasks(mode) {
    return window.REVIEW_REQUIREMENTS[mode].filter(ids => ids.every(id => course.lessons[id]?.complete)).map(requires => ({requires}));
  }
  function eligibleNoticeTasks() { return eligibleReviewTasks('noticeReview'); }
  function openPractice(mode, restart, focus) {
    CardAccess.ask('practice=' + mode + (focus ? '/' + focus : ''));
  }
  function el(tag, text, className) {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(label, className, onClick) {
    const item = el('button', label, className);
    item.type = 'button';
    item.addEventListener('click', onClick);
    return item;
  }

  function english(element) {
    element.lang = 'en';
    return element;
  }

  function wordText(element, text, context = text, status) {
    const tokens = window.WORD_TOKENS?.scan(text, context) || [];
    const parts = [];
    let end = 0;
    for (const { word, start, key: wordKey } of tokens) {
      const src = window.WORD_AUDIO?.urlFor(wordKey);
      parts.push(text.slice(end, start));
      if (!src) parts.push(word);
      else {
        const control = english(button(word, 'word-sound', () => {
          speak(window.WORD_TOKENS.spoken(wordKey), status, { src, control, label: word });
        }));
        control.title = `听单词：${word}`;
        parts.push(control);
      }
      end = start + word.length;
    }
    element.replaceChildren(...parts, text.slice(end));
    return element;
  }

  function wordLine(tag, text, className, status) {
    return wordText(english(el(tag, null, className)), text, text, status);
  }

  function feedback(id) {
    const element = el('p', '', 'feedback');
    element.id = id;
    element.setAttribute('role', 'status');
    element.setAttribute('aria-atomic', 'true');
    return element;
  }

  function tell(element, message, tone) {
    if (tone) element.dataset.tone = tone;
    else delete element.dataset.tone;
    element.textContent = message;
  }

  function heading(tag, title, subtitle, target = card) {
    const titleNode = el('h1', title);
    titleNode.tabIndex = -1;
    if (tag) target.append(el('p', tag, 'tag'));
    target.append(titleNode, el('p', subtitle, 'lead'));
  }

  function go(next) {
    state.screen = next;
    if (next === 'done' && !state.complete) {
      state.complete = true;
      vocab?.taught(lesson.id);
    }
    save();
    render(true);
  }

  function actionRow(...children) {
    const row = el('div', null, 'actions');
    row.append(...children);
    return row;
  }

  function actions(...children) {
    card.append(actionRow(...children));
  }

  function soundButton(label, text, status) {
    const control = button(label, 'btn sound', () => speak(text, status));
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('fill', 'none');
    const shape = document.createElementNS(ns, 'path');
    shape.setAttribute('d', 'M3 9h4l5-4v14l-5-4H3z M16 9a4 4 0 0 1 0 6 M18 6a8 8 0 0 1 0 12');
    shape.setAttribute('stroke', 'currentColor');
    shape.setAttribute('stroke-width', '1.7');
    shape.setAttribute('stroke-linejoin', 'round');
    shape.setAttribute('stroke-linecap', 'round');
    icon.append(shape);
    control.prepend(icon);
    return control;
  }

  function audioFeedback(id = 'audio-feedback') {
    const node = feedback(id);
    node.dataset.audio = '';
    return node;
  }

  function stopAudio() {
    const previous = activeAudio;
    activeAudio = null;
    if (!previous) return;
    window.clearTimeout(previous.timer);
    if (previous.control) delete previous.control.dataset.playing;
    try { previous.cancel?.(); } catch { /* Audio must not block navigation. */ }
  }

  function speak(text, status, options = {}) {
    stopAudio();
    const word = Boolean(options.control);
    const note = status || card.querySelector(word ? '#word-audio-feedback' : '#audio-feedback');
    if (!word) card.querySelectorAll('[data-audio]').forEach((item) => tell(item, '', null));
    const report = (message, tone) => { if (note) tell(note, message, tone); };
    const unavailable = location.protocol === 'file:'
      ? '没能播放这段语音。请完整解压课程包，用浏览器打开首页。也可以看文字继续。'
      : '没能播放这段语音。请刷新再试；若从聊天里打开，可换系统浏览器。也可以看文字继续。';
    const started = (playback, message) => {
      if (activeAudio !== playback) return;
      window.clearTimeout(playback.timer);
      report(message, 'ok');
    };
    const release = (playback) => {
      if (playback.control) delete playback.control.dataset.playing;
    };
    const ended = (playback) => {
      if (activeAudio !== playback) return;
      window.clearTimeout(playback.timer);
      activeAudio = null;
      release(playback);
      report(word ? `「${options.label}」读完了。再点一次可以重听。` : '播放结束。想再听就点一次。', 'ok');
    };

    function speakLocally() {
      const synth = window.speechSynthesis;
      const playback = { timer: 0, control: options.control };
      const failed = () => {
        if (activeAudio !== playback) return;
        stopAudio();
        report(unavailable, 'hint');
      };
      activeAudio = playback;
      try {
        const voices = (synth?.getVoices() || []).filter((voice) => voice.localService && /^en(?:[-_]|$)/i.test(voice.lang));
        const voice = voices.find((item) => /^en[-_]us$/i.test(item.lang)) || voices[0];
        if (!voice || typeof window.SpeechSynthesisUtterance !== 'function') return failed();
        const phrase = new window.SpeechSynthesisUtterance(text);
        phrase.voice = voice;
        phrase.lang = voice.lang;
        phrase.rate = 0.84;
        phrase.onstart = () => started(playback, word ? `正在用设备的音色读「${options.label}」。` : '正在用设备的英语音色朗读。');
        phrase.onend = () => ended(playback);
        phrase.onerror = failed;
        playback.cancel = () => synth.cancel();
        playback.timer = window.setTimeout(failed, 5000);
        synth.speak(phrase);
      } catch { failed(); }
    }

    const src = options.src || window.LESSON_AUDIO?.urlFor(text);
    if (!src || typeof window.Audio !== 'function') return speakLocally();
    const playback = { timer: 0, control: options.control };
    const fallback = (error) => {
      if (activeAudio !== playback) return;
      stopAudio();
      if (error?.name === 'NotAllowedError') {
        report('浏览器拦住了播放。请再点一次；仍没声音，可以用系统浏览器打开。', 'hint');
      } else speakLocally();
    };
    activeAudio = playback;
    if (options.control) options.control.dataset.playing = '';
    report(word ? `正在读「${options.label}」…` : '正在载入语音…', null);
    try {
      const media = new window.Audio();
      playback.cancel = () => {
        media.pause();
        media.removeAttribute('src');
        media.load();
      };
      media.addEventListener('playing', () => started(playback, word ? `正在读「${options.label}」。` : '正在播放。'));
      media.addEventListener('ended', () => ended(playback), { once: true });
      media.addEventListener('error', fallback, { once: true });
      media.preload = 'none';
      media.src = src;
      playback.timer = window.setTimeout(fallback, 8000);
      // Call play during the tap; deferring it can lose the browser's user gesture.
      media.play()?.catch(fallback);
    } catch (error) { fallback(error); }
  }

  function recommendedLesson() {
    // Older paid-course drafts must not hide unfinished free lessons.
    const unfinished = item => !course.lessons[item.id]?.complete;
    const available = item => Boolean(item.build) && unfinished(item);
    return lessons.find(item => item.id === course.active && available(item))
      || mainLessons.find(available)
      || mainLessons.find(unfinished);
  }

  function examDate(now = Date.now()) {
    if (now >= Date.parse('2027-01-10T11:00:00+08:00')) return null;
    const day = 24 * 60 * 60 * 1000;
    const chinaDate = Math.floor((now + 8 * 60 * 60 * 1000) / day);
    const days = Date.UTC(2027, 0, 10) / day - chinaDate;
    const line = el('p', days ? `距 2027 年 3＋证书英语考试还有 ${days} 天。 ` : '英语科今天 09:00–11:00。 ', 'note home-reassurance exam-date');
    const source = el('a', '考试时间公告');
    source.href = 'https://szeb.sz.gov.cn/szzkw/qt/tzgg/content/post_13074749.html';
    line.append(source);
    return line;
  }

  function home() {
    const dialogueFinished = conversationDone();
    const nextLesson = recommendedLesson();
    const hero = el('section', null, 'home-hero');
    const intro = el('div', null, 'home-intro');
    const task = paperMode.nextStudy();
    const saved = nextLesson && course.lessons[nextLesson.id];
    const courseFirst = Boolean(nextLesson?.build) || nextLesson && task.kind !== 'timed'
      && (saved || (task.kind === 'start' && Object.keys(course.lessons).length));
    heading(null, '3＋证书英语备考', courseFirst ? '按当前进度接着学。' : task.note, intro);
    const examStart = button('按题型找课（免费）', 'btn exam-start', () => route('free-topics'));
    const controls = [examStart];
    let primary;
    let details;
    if (nextLesson) {
      const start = button(`${saved ? '继续' : '开始'}${nextLesson.number}`, 'btn foundation-start', () => openLesson(nextLesson));
      if (!nextLesson.build) start.classList.add('locked-entry');
      details = el('p', nextLesson.title, 'home-next');
      details.id = 'home-next';
      if (saved) {
        const step = screens.indexOf(saved.screen);
        const name = (nextLesson.stepLabels || defaultStepLabels)[step];
        if (name) details.append(el('span', `第 ${step + 1} 步 · ${name}`, 'home-step'));
      }
      start.setAttribute('aria-describedby', details.id);
      if (courseFirst) primary = start;
      else controls.unshift(start);
    }
    primary ||= button(task.label, 'btn', task.open);
    primary.classList.add('primary');
    intro.append(actionRow(primary, ...controls));
    if (details) intro.append(details);
    const date = examDate();
    if (date) intro.append(date);
    const mistakes = (courseFirst || task.kind !== 'mistakes') && paperMode.mistakeButton();
    if (mistakes) intro.append(actionRow(mistakes));
    hero.append(intro, document.querySelector('#intro-art').content.cloneNode(true));
    card.append(hero);
    const learned = mainLessons.filter((item) => course.lessons[item.id]?.complete).length;
    const practiced = unitPractice.filter((item) => course.lessons[item.id]?.complete).length;
    const strip = el('div', null, 'home-progress-strip');
    const meter = el('progress');
    meter.max = mainLessons.length;
    meter.value = learned;
    meter.setAttribute('aria-label', '正课完成进度');
    strip.append(el('p', `已学完 ${learned} / ${mainLessons.length} 课 · 单元加练 ${practiced} / ${unitPractice.length} 节`, 'home-progress'), meter);
    card.append(strip);
    card.append(el('p','前 10 个单元免费（含单元加练）。第 11 单元起、专项练习和试卷需卡密解锁。','note'));
    studyNav(true);

    const review = el('details', null, 'practice-group home-review');
    review.append(el('summary', '复习已学内容'));
    const words = vocab?.status();
    if (words?.learned) {
      const resume = vocabRound && vocabRound.index < vocabRound.tasks.length;
      review.append(actionRow(button(resume ? '继续词汇复习' : '复习几个词', 'btn', openVocab),
        el('p', resume ? '这一轮还没做完 · 选做'
          : words.due ? `有 ${words.due} 个已学词可复习 · 选做` : '只复习学过的词 · 选做', 'note')));
    }
    if (dialogueFinished) review.append(actionRow(button(practiceLabel('review'), 'btn', () => openPractice('review')), button('回练第三课', 'btn', () => {
      const conversation = lessons.find((item) => item.id === 'first-conversation');
      openLesson(conversation, course.lessons[conversation.id].screen === 'done');
    })));
    if (eligibleReviewTasks('learnedReview').length) review.append(actionRow(button('按学过的内容练', 'btn', () => openPractice('learnedReview'))));
    if (eligibleNoticeTasks().length) review.append(actionRow(button(practiceLabel('noticeReview'), 'btn', () => openPractice('noticeReview'))));

    const list = el('section', null, 'course-list home-lessons');
    const title = el('h2', '先从这三小课起步');
    title.id = 'lessons-title';
    list.setAttribute('aria-labelledby', title.id);
    list.append(title, lessonRows(lessons.slice(0, 3)));
    card.append(list);
    if (review.childElementCount > 1) card.append(review);
    const sampleLink = el('a', '练习包样章（需学习卡密）', 'sample-link');
    sampleLink.href = 'personal-edition/index.html';
    const sample = el('p', '个人练习包 · ', 'home-sample');
    sample.append(sampleLink);
    card.append(sample);
  }

  function lessonRows(items) {
    const rows = el('ol', null, 'course-rows');
    items.forEach((item) => {
      const previous = course.lessons[item.id];
      const row = el('li');
      const control = button(null, 'lesson-link', () => openLesson(item));
      control.dataset.lesson = item.id;
      if (!item.build) control.classList.add('locked-entry');
      const num = el('span', String(lessons.indexOf(item) + 1).padStart(2, '0'), 'lesson-number');
      num.setAttribute('aria-hidden', 'true');
      const label = el('span', item.title, 'lesson-title');
      const status = el('span', previous?.complete ? '已完成' : previous ? '进行中' : '未开始', 'lesson-status');
      if (!item.build) status.textContent += ' · 锁定';
      if (previous?.complete) status.dataset.complete = '';
      control.append(num, label, status);
      row.append(control);
      rows.append(row);
    });
    return rows;
  }

  function lessonDirectory() {
    const units = [
      ['见面和打招呼', 0, 3], ['看懂校园通知', 3, 7], ['读懂一句话', 7, 12],
      ['从句子读到短文', 12, 19], ['动笔前先学句式', 19, 31], ['词组和邮件审题', 31, 33],
      ['阅读细节进阶', 33, 36],
      ['办事通知：截止、条件和变更', 36, 39, '分清什么时候交、规则对谁生效、实际去哪儿。'],
      ['短邮件：细节、理由和检查', 39, 42, '从一句「我喜欢」写到有细节、有理由的正文。'],
      ['完形：搭配、线索和回读', 42, 45, '先读空格附近，再往后找证据，最后回填检查。'],
      ['校园服务：借用、问路和约时间', 45, 48, '先听明白对方要什么，再核对方向和最后的安排。'],
      ['把短文读成整体：顺序、例子和意图', 48, 51, '分清先后、观点与例子，再判断作者写这段是为了什么。'],
      ['一般现在时：习惯、否定与问答', 51, 54, '从 I read 到 Does she read?，分清变化跟着谁。'],
      ['一般过去时：否定、问答与故事', 54, 57, '从 didn’t 和 Did 问答，走到读懂过去发生的事。'],
      ['说将来：会做、不会做与通知变更', 57, 60, '从 will 和 won’t 读出下一步安排。'],
      ['读懂比较：谁更多、数字和范围', 60, 63, '看清 than 两边，读出数字界线，再按指定范围找证据。'],
      ['读懂原因、目的和结果', 63, 66, '分清为什么做、想做到什么，以及最后真的怎样。'],
      ['读懂校园规则：允许、必须和禁止', 66, 69, '分清必须、禁止和不必，再找出适用于自己的规定。'],
      ['读懂被动句：谁做的、什么变了', 69, 72, '先找受影响的人或物，再找原文有没有交代谁做的。'],
      ['长句先读主干：哪一批人、哪样东西', 72, 75, '用 who 或 that 后的描述找对人或物，再读动作和安排。'],
      ['场景词汇：借东西、留多久、什么时候还', 75, 78, '在句子里认出 borrow、lend、keep 和 return，不用单独默写。'],
      ['读社团招新海报：报名、条件与时间', 78, 81, '找准报名和集合地点，再按条件和时间挑活动。'],
      ['短文选句：看前面，也看后面', 81, 84, '找到代词指谁、句子怎样转折或举例，再放回原文核对。'],
      ['语法填空：先判断空里缺什么', 84, 87, '没括号先找缺的信息，有括号先看词在句子里做什么。'],
      ['完成句子：看两边，只补缺的部分', 87, 90, '用时间、语序和固定搭配核对要补的半句；课末可以选做书写。'],
      ['看时间表：按同一行的字段找信息', 90, 93, '先按星期几和几点定到一行，再用通知排掉被改过的旧信息。'],
      ['看报名表和回执：按栏名填、按状态走', 93, 96, '先按栏名把信息填进对应的一栏，再按回执状态决定下一步，最后只改更正通知点名的一项。'],
      ['看价签和优惠：单价、门槛和小票', 96, mainLessons.length, '先分清单价和成组价，再读清数量与对象门槛，最后拿两份材料核对小票上收费不符的那一项。'],
    ];
    const catalog = el('div', null, 'lesson-directory');
    const next = recommendedLesson();
    for (const [index, [label, start, end, goal]] of units.entries()) {
      const items = mainLessons.slice(start, end);
      const practice = unitPractice.filter((item) => item.practiceUnit === index + 1);
      const all = items.concat(practice);
      const complete = all.filter((item) => course.lessons[item.id]?.complete).length;
      const group = el('details', null, 'unit-group');
      group.open = all.includes(next);
      const toggle = el('summary');
      const number = el('span', String(index + 1).padStart(2, '0'), 'lesson-number unit-index');
      toggle.setAttribute('aria-label', `第 ${index + 1} 单元，${label}，已完成 ${complete} 节，共 ${all.length} 节`);
      toggle.append(number, el('strong', label), el('span', `${complete}/${all.length} 已完成`, 'lesson-status'));
      group.append(toggle, el('p', `第 ${start + 1}–${end} 课${goal ? ` · ${goal}` : ''}`, 'note'), lessonRows(items));
      if (practice.length) group.append(el('p', `单元加练（选做 · ${practice.length} 节）`, 'note'), lessonRows(practice));
      catalog.append(group);
    }
    card.append(catalog);
  }

  const studyAreas = [
    ['lessons', '课程目录', '按单元找课', 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z M20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z'],
    ['choices', '点选练习', '不用打字', 'M4 5h16v14H4z M8 12l2.5 2.5L16 9'],
    ['writing', '书写练习', '选做填空与邮件', 'M13.5 6.5l4 4 M4 20l1-5L16 4l4 4L9 19z'],
    ['papers', '试卷', '限时模拟、看成绩', 'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6'],
    ['progress', '学习进度', '查看已学课程', 'M4 20h16 M7 16v-4 M12 16V8 M17 16V4'],
  ];

  function studyNav(detailed = false) {
    const nav = el('nav', null, detailed ? 'study-nav home-nav' : 'study-nav');
    nav.setAttribute('aria-label', '学习分区');
    for (const [id, title, description, shape] of studyAreas) {
      const item = button(title, 'btn', () => { if (paidDirectory(id)) return CardAccess.ask(id); directory = id; render(true); });
      if (detailed) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS(svg.namespaceURI, 'path');
        path.setAttribute('d', shape);
        svg.append(path);
        const caption = el('span', null, 'nav-caption');
        caption.append(el('strong', title), el('span', description, 'nav-description'));
        item.replaceChildren(svg, caption);
        item.setAttribute('aria-label', title);
      }
      if (paidDirectory(id)) item.classList.add('locked-entry');
      if (directory === id) item.setAttribute('aria-current', 'page');
      nav.append(item);
    }
    card.append(nav);
  }

  function examLessonTopics(completed, freeOnly = false) {
    const topics = el('section', null, 'course-list');
    if (!freeOnly) topics.append(el('h2', '按题型找课'));
    topics.append(el('p', freeOnly
      ? '先选你容易卡住的题型。下面推荐的课程不用卡密，做完课不等于拿到卷面分。'
      : '如果某一类题容易卡住，可以先回去学对应的方法。完成课程不等于已经拿到卷面分。', 'note'));
    for (const [, title, , ids] of examSections) {
      const candidates = lessons.filter((item) => ids.includes(item.id) && (!freeOnly || item.build));
      const row = el('section', null, 'exam-score-row');
      row.append(el('h3', title), el('p', `对应正课：已完成 ${candidates.filter((item) => completed(item.id)).length} / ${candidates.length} 节`, 'note'));
      const pending = candidates.find((item) => !completed(item.id));
      const target = pending || (freeOnly ? candidates[0] : null);
      if (target) row.append(button(`${pending ? '补课' : '复习'}：${target.title}`, 'btn', () => openLesson(target, !pending)));
      topics.append(row);
    }
    return topics;
  }

  function showFreeExamTopics() {
    heading('英语起步 · 免费课程', '按题型找课', '按你最容易丢分的题型找一节课。');
    card.setAttribute('aria-label', '按题型找课');
    studyNav();
    card.append(examLessonTopics((id) => Boolean(course.lessons[id]?.complete), true));
    const diagnostic = el('section', null, 'course-list');
    diagnostic.append(el('h2', '想做一套摸底卷？'),
      el('p', '上面的课程免费。原创摸底卷、专项练习和试卷需卡密。', 'note'),
      button('原创摸底卷（需卡密）', 'btn locked-entry', () => CardAccess.ask('diagnostic')));
    card.append(diagnostic);
  }

  function showLearningProgress() {
    const completed = (id) => Boolean(course.lessons[id]?.complete);
    const learned = mainLessons.filter((item) => completed(item.id)).length;
    const practiced = unitPractice.filter((item) => completed(item.id)).length;
    const started = mainLessons.filter((item) => course.lessons[item.id] && !completed(item.id)).length;
    heading('课程和试卷分开看', '学习进度', '你可以看学到哪儿、原创练习卷的成绩，或按题型找课。');
    card.setAttribute('aria-label', '学习进度');
    studyNav();
    const overview = el('section', null, 'course-list');
    overview.append(el('h2', `已学完 ${learned} / ${mainLessons.length} 课`));
    const bar = el('progress');
    bar.max = mainLessons.length;
    bar.value = learned;
    bar.setAttribute('aria-label', '已完成课程');
    overview.append(bar, el('p', `进行中 ${started} 课 · 未开始 ${mainLessons.length - learned - started} 课`, 'note'),
      el('p', `单元加练已完成 ${practiced} / ${unitPractice.length} 节`, 'note'));
    const next = recommendedLesson();
    if (next) overview.append(button(`${course.lessons[next.id] ? '继续' : '下一课：'}${next.title}`, 'btn primary', () => openLesson(next)));
    if (window.STUDY_BACKUP) overview.append(button('备份与恢复', 'btn', () => { directory = 'backup'; render(true); }));
    card.append(overview);

    const results = el('section', null, 'course-list');
    results.append(el('h2', '整卷成绩'));
    paperMode.showResults(results);
    results.append(button('去试卷', 'btn', () => CardAccess.ask('papers')));
    let previous;
    try { previous = JSON.parse(window.localStorage.getItem(examScoreKey)); } catch { /* Optional older record. */ }
    const oldScores = examSections.filter(([id, , max]) => typeof previous?.[id] === 'number' && previous[id] >= 0 && previous[id] <= max);
    if (oldScores.length) {
      const archive = el('details');
      archive.append(el('summary', '以前手填的成绩（不计入整卷）'));
      for (const [id, title, max] of oldScores) archive.append(el('p', `${title}：${previous[id]} / ${max} 分`, 'note'));
      results.append(archive);
    }
    card.append(results);
    card.append(examLessonTopics(completed));
  }

  function showStudyBackup() {
    const backup = window.STUDY_BACKUP;
    heading('留在你手上', '备份与恢复', '把学习记录存成一个本地文件。恢复只补本机没有的记录，不覆盖已有进度，不联网。');
    card.setAttribute('aria-label', '备份与恢复');
    const panel = el('section', null, 'course-list');
    const note = feedback('backup-feedback');
    const details = el('p', '', 'note');
    let plan;
    let selection = 0;
    panel.append(el('h2', '本地学习记录'), el('p', '备份文件可包含课程、复习及试卷记录。未解锁时只能恢复免费课进度；其他记录请保留原备份。文件可能包含你写过的试卷答案，请不要公开分享。', 'note'),
      el('p', '同一课已打开过就保留本机进度。恢复前建议关闭其他正在使用本站的标签页。', 'note'));
    const download = button('下载备份文件', 'btn', () => {
      try {
        const data = backup.exported(window.localStorage);
        const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
        const link = el('a');
        link.href = url;
        link.download = `english-start-backup-${new Date().toISOString().slice(0, 10)}.json`;
        link.hidden = true;
        panel.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        tell(note, '已请求浏览器下载。请在下载列表确认并保留文件。', 'ok');
      } catch (error) { tell(note, `无法下载备份：${error.message}`, 'hint'); }
    });
    const input = el('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.id = 'backup-file';
    const label = el('label', '选择本站备份文件（JSON）');
    label.htmlFor = input.id;
    const apply = button('补入缺少的记录并重新打开', 'btn primary', () => {
      if (!plan?.changes.size) return;
      try { backup.restore(window.localStorage, plan); }
      catch (error) {
        plan = null;
        input.value = '';
        apply.disabled = true;
        details.textContent = '';
        tell(note, error.message, 'hint');
        return;
      }
      window.location.reload();
    });
    apply.disabled = true;
    input.addEventListener('change', async () => {
      const current = ++selection;
      apply.disabled = true;
      details.textContent = '';
      plan = null;
      const file = input.files?.[0];
      if (!file) { tell(note, '', null); return; }
      tell(note, '正在读取，不会先写入学习记录。', null);
      try {
        if (file.size > backup.maxSize) throw new Error('请选择不超过 2 MB 的备份。');
        const records = backup.decoded(await file.text());
        if (current !== selection || !panel.isConnected) return;
        plan = backup.previewFree(window.localStorage, records, (old) => normalize(old, lessons[0], true));
        const deferredNote = plan.deferred ? '其他记录未导入。请保留原备份，解锁完整版后可再次导入。' : '';
        const count = plan.counts.lessons;
        details.textContent = ['可补入：免费课进度 ' + count + ' 项。', deferredNote].filter(Boolean).join(' ');
        if (!plan.changes.size) {
          tell(note, '没有可补入的免费课进度。本机已有的条目不会被覆盖。', 'hint');
          return;
        }
        tell(note, '预览完成，尚未写入。确认后会刷新。', 'hint');
        apply.disabled = false;
      } catch (error) {
        if (current === selection && panel.isConnected) tell(note, `未导入：${error.message}`, 'hint');
      }
    });
    const controls = el('div', null, 'written-form');
    controls.append(label, input, details, note, apply);
    panel.append(download, controls);
    card.append(panel);
    actions(button('回学习进度', 'btn', () => { directory = 'progress'; render(true); }));
  }

  function openVocab() { CardAccess.ask('vocab'); }
  function showDirectory() {
    if (directory === 'backup') return showStudyBackup();
    if (paidDirectory(directory)) { const target = directory; directory = null; home(); CardAccess.ask(target); return; }
    if (directory === 'progress') return showLearningProgress();
    if (directory === 'free-topics') return showFreeExamTopics();
    if (directory === 'lessons') {
      heading('英语起步 · 学习路线', '课程目录', '按主题找课。默认展开首页推荐课程所在的单元，也可以打开其他组。');
      card.setAttribute('aria-label', '课程目录');
      studyNav();
      lessonDirectory();
      return;
    }
  }

  function exampleDetails(title, lines, className, note) {
    const details = el('details', null, className);
    const list = el('ul');
    for (const [phrase, translation] of lines) {
      const row = el('li');
      row.append(wordText(english(el('strong', null)), phrase), el('span', translation));
      list.append(row);
    }
    details.append(el('summary', title), list);
    if (note) details.append(el('p', note, 'note'));
    return details;
  }

  function showExample() {
    const example = lesson.example;
    heading(null, example.title || '先看一句', `${lesson.scene} ${lesson.goal}`);
    if (example.dialogue) {
      const dialogue = el('ol', null, 'dialogue');
      for (const line of example.dialogue) {
        const row = el('li', null, 'dialogue-line');
        row.dataset.dialogueLine = '';
        if (line.yours) row.dataset.yours = '';
        const status = audioFeedback(`line-audio-${dialogue.children.length + 1}`);
        row.append(el('p', line.speaker, 'speaker'), wordLine('p', line.english, 'line-en'),
          el('p', line.chinese, 'line-zh'), soundButton('听这句', line.english, status), status);
        row.querySelector('button').setAttribute('aria-label', `听这句：${line.speaker}，${line.english}`);
        dialogue.append(row);
      }
      card.append(dialogue);
    } else {
      const phrase = english(el('p', null, 'sentence'));
      if (example.parts) {
        example.parts.forEach((part, index) => {
          const span = el('span', null, index === 2 ? 'name' : undefined);
          wordText(span, part, example.english);
          phrase.append(span);
        });
      } else wordText(phrase, example.english);
      const speech = el('section', null, 'speech lesson-example');
      speech.append(el('h2', '示范例句', 'study-label'), phrase, el('p', example.chinese, 'translation'), soundButton('听一遍', example.english));
      if (phrase.querySelector('.word-sound')) speech.append(el('p', '点句子里的单词，可以单独听它。', 'note word-hint'));
      if (example.english.length > 64 || example.english.includes('\n')) phrase.classList.add('sentence-long');
      const meanings = el('ul', null, 'meanings');
      for (const part of example.meanings) {
        const item = el('li');
        item.append(english(el('strong', part.english)), el('span', part.chinese));
        meanings.append(item);
      }
      card.append(speech);
      if (meanings.children.length) {
        const wordBank = el('section', null, 'lesson-words');
        wordBank.append(el('h2', '这课的词和短语', 'study-label'), meanings);
        card.append(wordBank);
      }
    }
    if (lesson.letters) {
      const letters = el('details', null, 'alphabet');
      letters.append(el('summary', '字母还不熟？'), el('p', '这些字母就在上面那句里。点一下，可以听字母的名字。', 'note'));
      const letterButtons = el('div', null, 'letters');
      for (const letter of lesson.letters) {
        const item = english(button(`${letter.upper} ${letter.lower}`, 'btn', () => speak(letter.speech)));
        letterButtons.append(item);
      }
      letters.append(letterButtons);
      card.append(letters);
    }
    if (example.teaching) {
      const explanation = el('section', null, 'lesson-explanation');
      const steps = el('ol', null, 'teaching-steps');
      for (const step of example.teaching) steps.append(el('li', step));
      explanation.append(el('h2', '怎么读这句话', 'study-label'), steps);
      card.append(explanation);
    }
    const guidance = window.LESSON_GUIDANCE?.[lesson.id];
    if (guidance) {
      const walkthrough = el('section', null, 'lesson-explanation lesson-guidance');
      const steps = el('ol', null, 'teaching-steps');
      for (const step of guidance) steps.append(el('li', step));
      walkthrough.append(el('h2', '用例句走一遍', 'study-label'), steps);
      card.append(walkthrough);
    }
    if (example.extraExample) {
      const { title, lines } = example.extraExample;
      card.append(exampleDetails(title, lines, 'lesson-extra'));
    }
    card.append(audioFeedback());
    actions(button(example.next || '试着拼一句', 'btn primary', () => go('build')));
  }

  function build() {
    const task = lesson.build;
    if (task.options) {
      choice(task, 'build', 'buildPassed', task.next, 'transfer', task.backLabel || '回看对话', 'example');
      return;
    }
    const order = task.order;
    const tiles = new Map(task.tiles.map((tile) => [tile.id, tile]));
    heading(null, '点卡片，拼成一句', task.prompt);
    const builder = el('section', null, 'builder');
    const slots = el('div', null, 'slots');
    slots.setAttribute('role', 'group');
    slots.setAttribute('aria-label', '已经拼出的词');
    const controls = el('div', null, 'tiles');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '可以点的词卡');
    const note = feedback('build-feedback');
    const nextNote = feedback('next-feedback');
    const waiting = order.length === 3 ? '三张卡都放好就能往下走。' : '把卡片都放好就能往下走。';
    nextNote.classList.add('next-feedback', 'gate-note');
    const next = button(`下一步：${lesson.stepLabels?.[2] || '认一句'}`, 'btn primary', () => {
      if (state.filled.length < order.length) {
        tell(nextNote, waiting, 'hint');
        return;
      }
      go('transfer');
    });
    next.setAttribute('aria-describedby', nextNote.id);
    const buttons = new Map();

    function update() {
      slots.replaceChildren(...order.map((_, i) => {
        const tile = tiles.get(state.filled[i]);
        const slot = el('span', tile ? tile.text : '…', 'slot');
        if (tile) {
          slot.dataset.filled = '';
          english(slot);
        } else {
          slot.setAttribute('aria-hidden', 'true');
        }
        return slot;
      }));
      const all = state.filled.length === order.length;
      for (const [id, control] of buttons) {
        const used = state.filled.includes(id);
        control.tabIndex = used ? -1 : 0;
        if (used) control.setAttribute('aria-disabled', 'true');
        else control.removeAttribute('aria-disabled');
      }
      next.toggleAttribute('data-waiting', !all);
      nextNote.hidden = all;
      tell(nextNote, all ? '' : waiting, all ? null : 'hint');
    }

    for (const tile of task.tiles) {
      const control = english(button(tile.text, 'tile', () => {
        if (state.filled.includes(tile.id)) return;
        const expected = order[state.filled.length];
        if (tile.id !== expected) {
          tell(note, task.hints?.[state.filled.length] || tile.hint || '想想示范里哪个词放在前面。', 'hint');
          return;
        }
        const focusWasHere = document.activeElement === control;
        state.filled.push(tile.id);
        state.buildPassed = state.filled.length === order.length;
        save();
        update();
        if (state.filled.length === order.length) {
          tell(note, `拼好了！${lesson.example.english}`, 'ok');
          if (focusWasHere) next.focus();
        } else {
          tell(note, `${tile.text} 放好了。`, 'ok');
          if (focusWasHere) Array.from(buttons.values()).find((item) => item.tabIndex === 0)?.focus();
        }
      }));
      buttons.set(tile.id, control);
      controls.append(control);
    }
    update();
    if (state.filled.length === order.length) tell(note, `拼好了！${lesson.example.english}`, 'ok');
    builder.append(el('h2', '已经拼出的句子', 'study-label'), slots, el('h2', '可以点的词卡', 'study-label'), controls, note);
    card.append(builder);
    const reset = button('重拼', 'btn', () => {
      state.filled = [];
      state.buildPassed = false;
      state.transferPassed = false;
      save();
      update();
      tell(note, '可以重新点卡片了。', null);
    });
    const advance = el('div', null, 'next-action');
    advance.append(next, nextNote);
    actions(advance, button('回看例句', 'btn', () => go('example')), reset);
  }

  function checkTransfer() {
    choice(lesson.transfer, 'transfer', 'transferPassed', '完成这一课', 'done', lesson.build.guide ? '回看带读' : '回上一步', 'build');
  }

  function choice(task, id, field, nextLabel, nextScreen, backLabel, backScreen) {
    const attempt = state;
    showChoice(task, {
      id, nextLabel, backLabel,
      passed: () => attempt[field],
      pass: () => { attempt[field] = true; save(); },
      advance: () => go(nextScreen),
      back: () => go(backScreen),
    });
  }

  function showChoice(task, { id, nextLabel, backLabel, passed, pass, advance, back, waitingText, onHint }) {
    heading(null, task.title || '换个名字，还认得吗？', task.prompt);
    const questionHeading = card.querySelector('h1');
    questionHeading.id = id + '-question-title';
    const workspace = el('div', null, 'practice-workspace');
    workspace.setAttribute('aria-labelledby', questionHeading.id);
    card.append(workspace);
    const evidenceLines = [];
    const evidenceIndexes = [].concat(task.evidence ?? []);
    let passageTitle;
    let readingJumps;
    let currentBlank;
    if (task.passage) {
      const passage = english(el('section', null, 'speech bridge-dialogue reading-passage'));
      passageTitle = el('h2', task.passage.title);
      passageTitle.tabIndex = -1;
      passage.append(passageTitle);
      task.passage.lines.forEach((line, index) => {
        const paragraph = el('p', line, 'line-en');
        if (task.blank !== undefined && line.includes('____')) {
          const [before, after] = line.split('____');
          const blankNumber = task.passage.tasks.findIndex((item) => item.blank === index);
          const completed = index < task.blank ? task.passage.tasks[blankNumber] : null;
          const value = completed?.options.find((option) => option.id === completed.answer)?.label;
          const slot = el('strong', value ?? `(${blankNumber + 1}) ____`, 'cloze-blank');
          slot.toggleAttribute('data-empty', value === undefined);
          if (index === task.blank) {
            slot.dataset.current = '';
            currentBlank = slot;
          }
          paragraph.replaceChildren(before, slot, after);
        } else wordText(paragraph, line);
        passage.append(paragraph);
        if (evidenceIndexes.includes(index)) {
          const labelText = evidenceIndexes.length > 1 ? `原文依据 ${evidenceLines.length + 1}` : '原文依据';
          const label = el('h3', labelText, 'reading-evidence-label');
          label.lang = 'zh-CN';
          label.hidden = true;
          label.tabIndex = -1;
          paragraph.before(label);
          evidenceLines.push({ paragraph, label });
        }
      });
      workspace.append(passage);
    } else if (task.wordLine) {
      const lines = english(el('div', null, 'speech bridge-dialogue'));
      const sentence = el('p', null, 'line-en');
      const context = task.wordLine.join('');
      task.wordLine.forEach((part, index) => {
        const span = el('span', null, index === 1 ? 'target-word' : undefined);
        wordText(span, part, context);
        sentence.append(span);
      });
      lines.append(sentence);
      workspace.append(lines);
    } else if (task.dialogueLines) {
      const lines = el('div', null, 'speech bridge-dialogue');
      lines.lang = task.linesLanguage || 'en';
      for (const line of task.dialogueLines) lines.append(wordLine('p', line, 'line-en'));
      workspace.append(lines);
    } else if (task.english) {
      const prompt = el('div', null, 'speech');
      prompt.append(wordLine('p', task.english, 'sentence'));
      if (task.englishOptions) {
        prompt.append(soundButton('听对方说', task.english), audioFeedback());
      }
      workspace.append(prompt);
    }
    if (task.glossary?.length) {
      const glossary = el('details', null, 'question-glossary');
      glossary.append(el('summary', '有词不认识？看看词义'));
      const list = el('ul', null, 'meanings');
      for (const [term, meaning] of task.glossary) {
        const item = el('li');
        item.append(english(el('strong', term)), document.createTextNode(meaning));
        list.append(item);
      }
      glossary.append(list);
      workspace.append(glossary);
    }
    if (task.guide) {
      const guide = el('section', null, 'guided-panel');
      guide.append(el('h2', '带着你找线索', 'study-label'), el('p', task.guide, 'guided-note'));
      workspace.append(guide);
    }
    if (task.conditionHelp) {
      const { title, examples, method } = task.conditionHelp;
      workspace.append(exampleDetails(title, examples, 'reading-help', method));
    }
    const answerArea = el('section', null, 'answer-area');
    const answerTitle = el('h2', '选择一个答案', 'answer-heading');
    answerTitle.id = id + '-answer-heading';
    answerArea.setAttribute('aria-labelledby', answerTitle.id);
    answerArea.append(answerTitle);
    const options = el('div', null, 'options');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-labelledby', answerTitle.id);
    options.setAttribute('aria-label', task.optionLanguage ? '选择答案' : task.blank !== undefined ? (task.sentenceOptions ? '选择填入空格的整句' : '选择填入空格的词') : task.passage ? '选择阅读答案' : task.wordLine ? '选择画线词的意思' : task.englishOptions ? '选择要说的英语' : '选择句子的意思');
    const note = feedback(`${id}-feedback`);
    const finish = button(nextLabel, 'btn primary', () => {
      if (passed()) advance();
      else if (waitingText) tell(note, waitingText, 'hint');
    });
    const gate = el('p', waitingText || '先选一个答案，答对就能继续。', 'gate-note');
    gate.id = `${id}-gate`;
    finish.setAttribute('aria-describedby', `${gate.id} ${note.id}`);
    const controls = new Map();

    function focusReadingTarget(target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center' });
    }

    function showResult() {
      gate.hidden = passed();
      finish.disabled = !waitingText && !passed();
      finish.toggleAttribute('data-waiting', Boolean(waitingText) && !passed());
      if (!passed()) return;
      for (const [optionId, control] of controls) {
        control.setAttribute('aria-disabled', 'true');
        control.tabIndex = -1;
        if (optionId === task.answer) control.dataset.result = 'correct';
        else delete control.dataset.result;
      }
      if (currentBlank) {
        currentBlank.textContent = task.options.find((option) => option.id === task.answer).label;
        currentBlank.removeAttribute('data-empty');
      }
      for (const { paragraph, label } of evidenceLines) {
        paragraph.classList.add('reading-evidence');
        label.hidden = false;
      }
      if (evidenceLines.length) {
        // 答对后重建跳转条时保留「回看原文」，不能只留依据按钮。
        readingJumps.replaceChildren(button('回看原文', 'btn reading-jump', () => focusReadingTarget(passageTitle)),
          ...evidenceLines.map(({ label }, index) => {
            const text = evidenceLines.length === 1 ? '回看原文依据' : `回看依据 ${index + 1}`;
            return button(text, 'btn reading-jump', () => focusReadingTarget(label));
          }));
      }
      tell(note, task.success, 'ok');
    }

    for (const [optionIndex, option] of task.options.entries()) {
      const control = button('', 'option', () => {
        if (passed()) return;
        if (option.id !== task.answer) {
          for (const item of controls.values()) delete item.dataset.result;
          control.dataset.result = 'retry';
          onHint?.();
          tell(note, task.hints?.[option.id] || option.hint || '再读一遍空格前后的句子。', 'hint');
          return;
        }
        const focusWasHere = document.activeElement === control;
        pass();
        showResult();
        if (focusWasHere) finish.focus();
      });
      if (task.englishOptions || task.optionLanguage === 'en') english(control);
      const letter = el('span', String.fromCharCode(65 + optionIndex), 'option-letter');
      letter.setAttribute('aria-hidden', 'true');
      control.append(letter, el('span', option.label, 'option-text'));
      controls.set(option.id, control);
      options.append(control);
    }
    if (passageTitle) {
      const toAnswers = button('到答题区', 'btn reading-jump', () => focusReadingTarget(passed() ? finish : options.firstElementChild));
      readingJumps = el('div', null, 'reading-jumps');
      readingJumps.append(button('回看原文', 'btn reading-jump', () => focusReadingTarget(passageTitle)));
      workspace.insertBefore(toAnswers, passageTitle.parentElement);
      workspace.append(readingJumps);
    }
    answerArea.append(options, note, gate);
    card.append(answerArea);
    if (backLabel) actions(finish, button(backLabel, 'btn', back));
    else actions(finish);
    showResult();
  }

  function done() {
    const result = lesson.done;
    const next = lesson.practiceUnit ? null : mainLessons[mainLessons.indexOf(lesson) + 1];
    const nextPractice = lesson.practiceUnit && unitPractice.slice(unitPractice.indexOf(lesson) + 1)
      .find((item) => item.practiceUnit === lesson.practiceUnit);
    heading(`${lesson.number}完成`, result.title, result.subtitle);
    const practice = el('section', null, 'speech lesson-example');
    const phrase = wordLine('p', result.english, 'sentence');
    if (result.english.length > 64 || result.english.includes('\n')) phrase.classList.add('sentence-long');
    practice.append(el('h2', '这课记住一句', 'study-label'), phrase, el('p', result.practice, 'translation'),
      soundButton('再听示范', result.audio || lesson.example.english), audioFeedback());
    card.append(practice);
    if (examFollowUp) {
      const followUp = examFollowUp;
      actions(button(followUp.label, 'btn primary', followUp.run), button('回备考页', 'btn', openExamPrep));
      return;
    }
    if (window.NOTICE_TRANSFER[lesson.id]) actions(button(practiceSets[lesson.id].label, 'btn', () => openPractice(lesson.id, true)));
    const replay = button('再练一次', 'btn', () => openLesson(lesson, true));
    if (lesson.id === 'notice-whole') actions(button(practiceLabel('readingStart'), 'btn', () => openPractice('readingStart')),
      el('p', '选做：看一道阅读题怎么回通知里找依据。', 'note'));
    if (lesson.id === 'embedded-question') actions(button('去看选做书写练习', 'btn', () => {
      lesson = null;
      state = null;
      directory = 'writing';
      render(true);
    }));
    const practiceLink = {
      'request-reply': ['bridge', '去练补全对话'], 'conversation-purpose': ['bridge', '去练补全对话'],
      'context-actions': ['context', '去练句中词义'], 'context-cloze': ['cloze', '去练微型完形'],
      'reading-main-idea': ['readingStory', '去练校园故事'], 'reading-inference': ['reading', '去练短阅读'],
      'link-a-sentence': ['insert', '去练短文选句'], 'enough-to': ['grammar', '去练语法填空'],
      'advice-pride': ['sentence', '去练完成句子'], 'phrases-in-context': ['context', '去练句中词义'],
      'email-plan': ['email', '去写短邮件'], 'email-revise': ['email', '去写短邮件'],
      'notice-change': ['reading', '去练短阅读'], 'cloze-read-back': ['cloze', '去练微型完形'],
      'service-booking': ['bridge', '去练补全对话'], 'reading-purpose': ['readingGuide', '去练午餐指南'],
      'insert-both-sides': ['insert', '去练短文选句'], 'gap-spend-ing': ['grammar', '去练语法填空'],
      'sentence-proud-boundary': ['sentenceBridge', '去练补句进阶（选做）'],
    }[lesson.id];
    if (practiceLink) actions(button(practiceLink[1], 'btn', () => openPractice(practiceLink[0])));
    const lessonId = lesson.id;
    const currentReview = practiceDrafts.learnedReview;
    if ((!currentReview || currentReview.index >= currentReview.tasks.length)
      && eligibleReviewTasks('learnedReview').some((task) => task.requires.includes(lessonId))) {
      actions(button('练刚学的内容', 'btn', () => openPractice('learnedReview', true, lessonId)));
    }
    if (lesson.practiceUnit) actions(...(nextPractice ? [button('下一节加练', 'btn primary', () => openLesson(nextPractice))] : []),
      button('回课程目录', nextPractice ? 'btn' : 'btn primary', () => {
        lesson = null;
        state = null;
        directory = 'lessons';
        render(true);
        const row = card.querySelector(`[data-lesson="${lessonId}"]`);
        row.closest('details').open = true;
        row.focus();
      }), replay);
    else if (next) actions(button((next.build ? '下一课：' : '解锁下一课：') + next.title, 'btn primary', () => openLesson(next)), replay,
      ...(lesson.id === 'first-conversation' && conversationDone() ? [button(practiceLabel('review'), 'btn', () => openPractice('review'))] : []),
      ...(lesson.id === 'notice-whole' && eligibleNoticeTasks().length ? [button(practiceLabel('noticeReview'), 'btn', () => openPractice('noticeReview'))] : []));
    else if (eligibleNoticeTasks().length) actions(button(practiceLabel('noticeReview'), 'btn primary', () => openPractice('noticeReview')),
      button('回课程首页', 'btn', backToCourse), replay);
    else if (conversationDone()) actions(button(practiceLabel('review'), 'btn primary', () => openPractice('review')),
      button('回课程首页', 'btn', backToCourse), replay);
    else actions(button('回课程首页', 'btn primary', backToCourse), replay);
  }

  function lessonTrack(index, names) {
    const list = el('ol', null, 'lesson-track');
    list.setAttribute('aria-label', '本课步骤（仅显示进度）');
    names.forEach((name, step) => {
      const item = el('li');
      const marker = el('span', String(step + 1), 'step-marker');
      marker.setAttribute('aria-hidden', 'true');
      if (step === index) item.setAttribute('aria-current', 'step');
      if (step < index) item.dataset.past = '';
      item.append(marker, el('span', name));
      list.append(item);
    });
    return list;
  }

  function render(moveFocus) {
    stopAudio();
    returnHome.hidden = !lesson && !practiceMode && !directory;
    returnHome.parentElement.classList.toggle('is-learning', !returnHome.hidden);
    returnHome.closest('.site').classList.toggle('is-home', returnHome.hidden);
    const inLesson = Boolean(lesson && !practiceMode && !directory);
    card.classList.toggle('lesson-page', inLesson);
    progress.classList.toggle('lesson-progress-text', inLesson);
    if (inLesson) progress.setAttribute('aria-hidden', 'true');
    else progress.removeAttribute('aria-hidden');
    card.replaceChildren();
    if (directory) {
      progress.hidden = true;
      showDirectory();
    } else if (!lesson) {
      progress.hidden = true;
      card.setAttribute('aria-label', '课程首页');
      home();
    } else {
      const index = screens.indexOf(state.screen);
      const names = lesson.stepLabels || defaultStepLabels;
      progress.hidden = index >= names.length;
      progress.textContent = progress.hidden ? '' : `第 ${index + 1} 步，共 ${names.length} 步 · ${names[index]}`;
      card.setAttribute('aria-label', `${lesson.number}：${lesson.title}`);
      const chapter = el('div', null, 'lesson-heading');
      chapter.append(el('span', lesson.number, 'lesson-number'), el('p', lesson.title, 'lesson-context'));
      card.append(chapter, lessonTrack(index, names));
      ({ example: showExample, build, transfer: checkTransfer, done })[state.screen]();
    }
    if (card.querySelector('.word-sound') && !card.querySelector('#word-audio-feedback')) {
      const note = audioFeedback('word-audio-feedback');
      const row = card.querySelector('.actions');
      if (row) row.before(note);
      else card.append(note);
    }
    if (moveFocus) {
      card.querySelector('h1').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function paidDirectory(id) { return ['choices','writing','papers','exam','vocab'].includes(id); }
  function route(target) {
    if (!target) return;
    const [kind,value] = target.split('=');
    const num = /^\d+$/.test(kind) ? kind : kind === 'lesson' && /^\d+$/.test(value) ? value : null;
    if (kind === 'lesson' || num) {
      const item = num ? lessons[Number(num)-1] : lessons.find(l => l.id === value);
      if (item) openLesson(item);
      return;
    }
    if (kind === 'sample') return CardAccess.sample();
    if (kind === 'practice' && !value) return route('choices');
    if (kind === 'prep') return route('exam');
    if (kind === 'exams') return route('papers');
    if (kind === 'exam' && value) return route('papers');
    if (kind === 'practice') {
      const [mode,focus] = value.split('/');
      if (!CardAccess.unlocked) return CardAccess.ask(target);
      if (Object.hasOwn(practiceSets,mode)) openPractice(mode,Boolean(focus),focus);
      return;
    }
    if (kind === 'diagnostic') {
      if (!CardAccess.unlocked) return CardAccess.ask(target);
      return paperMode.diagnosticButton().click();
    }
    if (paidDirectory(kind) && !CardAccess.unlocked) return CardAccess.ask(kind);
    if (kind === 'vocab') return openVocab();
    if (paidDirectory(kind) || ['lessons','progress','backup','free-topics'].includes(kind)) {
      lesson = null;
      practiceMode = null;
      directory = kind;
      if (kind === 'papers') paperMode.resetView();
      render(true);
    }
  }
  function followHash() {
    const target = location.hash.slice(1);
    if (target) history.replaceState(null,'',location.href.split('#')[0]);
    route(target);
  }
  const listeners = new AbortController();
  returnHome.addEventListener('click', backToCourse, { signal:listeners.signal });
  window.addEventListener('pagehide', stopAudio, { signal:listeners.signal });
  window.addEventListener('hashchange', followHash, { signal:listeners.signal });
  save();
  render(false);
  followHash();
  return { route, stop() { listeners.abort(); stopAudio(); } };
};
