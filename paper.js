/* Standalone paper flow; lesson and practice state are not imported. */
window.PAPER_MODE = (() => {
  'use strict';
  const key = 'english-start:papers:1';
  const text = (value) => String(value ?? '');
  const clean = (value) => text(value).normalize('NFKC').toLowerCase().trim().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
  const questions = (paper) => paper.sections.flatMap((section) => section.questions);
  const maxPoints = (paper) => questions(paper).reduce((acc, question) => acc + question.points, 0);
  const validScore = (score, max) => typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= max;
  const format = (value) => Number(value.toFixed(2));
  function scoreQuestion(question, result) {
    const answer = text(result.answers?.[question.id]).trim();
    if (!answer) return { score: 0, kind: 'blank' };
    if (question.options) return { score: answer === question.answer ? question.points : 0, kind: 'auto' };
    if (!question.manual && question.accepted?.some((item) => clean(item) === clean(answer))) return { score: question.points, kind: 'auto' };
    if (!question.manual && !question.reviewUnmatched && question.accepted?.length) return { score: 0, kind: 'auto' };
    const checked = result.review?.[question.id];
    return validScore(checked, question.points) ? { score: checked, kind: 'review' } : { score: 0, kind: 'pending' };
  }
  function summarize(paper, result) {
    const sections = paper.sections.map((section) => section.questions.reduce((summary, question) => {
      const item = scoreQuestion(question, result);
      summary.score += item.score;
      summary.max += question.points;
      if (item.kind === 'pending') summary.pending += question.points;
      else if (item.kind === 'blank') summary.blank++;
      else summary.knownLoss += question.points - item.score;
      return summary;
    }, { title: section.title, score: 0, max: 0, pending: 0, blank: 0, knownLoss: 0 }));
    return sections.reduce((all, section) => ({ sections, score: all.score + section.score,
      max: all.max + section.max, pending: all.pending + section.pending }), { score: 0, max: 0, pending: 0 });
  }
  const totalLabel = (summary) => summary.pending
    ? `已计 ${format(summary.score)} / ${summary.max} 分 · 另有 ${summary.pending} 分待核对`
    : `本卷参考得分 ${format(summary.score)} / ${summary.max} 分`;

  function buildMixed(passageGroups) {
    let number = 0;
    const sets = [
      ['dialogue', 'Ⅰ 补全对话', [{ tasks: window.EXAM_BRIDGE }], 2],
      ['words', 'Ⅱ 词汇', [{ tasks: window.CONTEXT_WORDS }], 2],
      ['cloze', 'Ⅲ 完形填空', [window.CLOZE_INTRO], 2],
      ['reading', 'Ⅳ 阅读理解', passageGroups, 3],
      ['insert', 'Ⅳ 阅读 · 短文选句', [window.SENTENCE_INSERT], 3],
      ['grammar', 'Ⅴ 语法填空', [window.GRAMMAR_INTRO], 2],
      ['sentence', 'Ⅵ 完成句子', [{ tasks: window.SENTENCE_WRITING }], 3],
      ['email', 'Ⅶ 应用写作', [{ tasks: [window.EMAIL_WRITING] }], 10],
    ];
    return {
      id: 'mixed', title: '原创综合练习卷', note: '将本站备考练习整合成一次作答。部分题你可能见过，分数仅反映这份卷，不换算为高考分数。',
      sections: sets.flatMap(([id, name, groups, points]) => groups.map((group, index) => {
        const start = number + 1;
        const blanks = ['cloze', 'insert', 'grammar'].includes(id);
        const passage = group.lines?.map((line, i) => {
          const offset = group.tasks.findIndex((task) => task.blank === i);
          return blanks && offset >= 0 ? line.replace('____', `[${start + offset}] ____`) : line;
        }).join('\n\n');
        return { id: groups.length > 1 ? `${id}-${index + 1}` : id, title: group.title ? `${name} · ${group.title}` : name, passage,
          questions: group.tasks.map((task) => {
            const n = String(++number);
            let prompt = task.prompt;
            if (id === 'dialogue') prompt = task.dialogueLines.join('\n');
            if (id === 'words') prompt = `选出方括号中单词在此处的意思。\n${task.wordLine.map((part, i) => i === 1 ? `[${part}]` : part).join('')}`;
            if (blanks) prompt = `填第 ${n} 空。`;
            if (id === 'sentence') prompt = `${task.line}\n中文提示：${task.chinese}`;
            return { id: n, points, prompt, options: task.options?.map(({ id, label }) => ({ id, label })),
              answer: task.options ? task.answer : undefined,
              accepted: id === 'grammar' ? [task.answer] : task.accepted,
              reviewUnmatched: id === 'sentence', openEnded: id === 'email',
              reference: id === 'sentence' ? task.line.replace('____', task.answer) : id === 'email' ? task.example : id === 'grammar' ? task.answer+' · '+(task.takeaway||task.hint||'') : task.success || task.takeaway,
              rubric: id === 'email' ? task.checks : undefined };
          }),
        };
      })),
    };
  }

  function create({ studyNav, coach, el, button, heading, card, render, storageUnavailable, suggestLesson, reviewPractice, enterPaper, backToPrep }) {
    function readRecords() {
      try {
        const records = JSON.parse(localStorage.getItem(key));
        return records && typeof records === 'object' && !Array.isArray(records) ? records : {};
      } catch { return null; }
    }
    const entries = Object.assign(Object.create(null), readRecords());
    const a = buildMixed([window.READING_INTRO, window.READING_STORY, window.READING_GUIDE]);
    const forms = [a, window.EXAM_B].filter(Boolean);
    const topics = window.EXAM_FOCUS || [];
    const clozePractice = new Map(topics.filter(topic => topic.clozeSkill).map(topic => [topic.clozeSkill, topic]));
    const mocks = window.EXAM_MOCKS || [];
    // 冲高分专项分两类：限时长文真计时（带 minutes），书面题只给建议时长（不带 minutes）。
    const highScoreTimed = (window.EXAM_HIGH_SCORE_READING || []).filter(paper => paper.minutes);
    const highScoreWritten = (window.EXAM_HIGH_SCORE_WRITTEN || []).map(paper => ({
      ...paper,
      suggestedMinutes: paper.minutes,
      minutes: undefined,
    }));
    const highScore = [...highScoreTimed, ...highScoreWritten];
    const highScoreType = paper => paper.sections[0].id.replace(/^reading-\d+$/, 'reading');
    // 所有需要「到时自动交卷」的卷子：模考 + 限时高分专项。
    const timed = [...mocks, ...highScoreTimed];
    const inHighScore = (paper) => highScore.includes(paper);
    const inTimedHighScore = (paper) => highScoreTimed.includes(paper);
    // 高分验收卷：paper-high-score-mock.js 装入的 mock-06 / 07。
    const highScoreMockIds = new Set((window.EXAM_HIGH_SCORE_MOCK_META?.numbers || [])
      .map((number) => `mock-${number}`));
    const inMockHighScore = (paper) => highScoreMockIds.has(paper.id);
    const formLabel = (paper) => paper === a ? 'A 卷' : 'B 卷';
    const paperTitle = (paper) => paper === a ? `${a.title} · A 卷` : paper.title;
    let selected = null;
    let view = 'list';
    let expandedTopic = null;
    let sectionIndex = 0;
    let resultIndex = 0;
    let liveClock = null;
    let disposePaper;
    function leaveWorkspace() {
      disposePaper?.();
      disposePaper = null;
    }
    const retried = new Set();
    const historyLimit = 5;
    const usableResult = (item) => item && typeof item === 'object' && item.answers && typeof item.answers === 'object' && !Array.isArray(item.answers);
    const attempts = (record) => [record.last, ...(Array.isArray(record.past) ? record.past : [])].filter(usableResult).slice(0, historyLimit);
    const attemptLabel = (item, index) => `${index === 0 ? '最近一次' : `往前第 ${index} 次`}${Number.isFinite(item.at) ? ` · ${new Date(item.at).toLocaleString('zh-CN', { hour12: false })}` : ' · 未记录时间'}`;
    const get = (paper) => {
      if (!entries[paper.id] || typeof entries[paper.id] !== 'object' || Array.isArray(entries[paper.id])) entries[paper.id] = {};
      return entries[paper.id];
    };
    const latest = (paper, records = readRecords()) => {
      if (records && Object.hasOwn(records, paper.id)) entries[paper.id] = records[paper.id];
      return get(paper);
    };
    const save = (paper = selected, submitting = false) => {
      try {
        const records = readRecords() || entries;
        if (paper.minutes && records[paper.id]?.last && (submitting || !entries[paper.id].last)) {
          entries[paper.id] = records[paper.id];
          return;
        }
        const previousCorrections = paper.minutes && records[paper.id]?.last?.corrected;
        if (previousCorrections && entries[paper.id].last) {
          const result = entries[paper.id].last;
          result.corrected = { ...previousCorrections, ...result.corrected };
        }
        localStorage.setItem(key, JSON.stringify({ ...records, [paper.id]: entries[paper.id] }));
      } catch { storageUnavailable(); }
    };
    const nextForm = () => {
      const drafts = forms.find((paper) => get(paper).draft);
      if (drafts) return drafts;
      const played = forms.filter((paper) => attempts(get(paper)).length);
      const fresh = forms.find((paper) => !played.includes(paper));
      if (fresh) return fresh;
      const recent = played.reduce((newest, paper) => {
        const at = attempts(get(paper))[0]?.at || 0;
        return !newest || at >= (attempts(get(newest))[0]?.at || 0) ? paper : newest;
      }, null);
      return forms[(forms.indexOf(recent) + 1) % forms.length];
    };
    const change = (next) => { view = next; render(true); };
    const promptNode = (q) => {
      const node = el('p', null, 'paper-text');
      q.prompt.split(/(\*\*[^*]+\*\*)/).forEach((part) => node.append(part.startsWith('**') && part.endsWith('**') ? el('u', part.slice(2, -2)) : part));
      return node;
    };
    function choiceLabels(question, value, select) {
      return question.options.map((option, index) => {
        const label = el('label', null, 'option');
        const input = el('input');
        input.type = 'radio';
        input.name = `paper-${question.id}`;
        input.value = option.id;
        input.checked = option.id === value;
        input.addEventListener('change', () => select(option.id));
        label.append(input, el('span', String.fromCharCode(65 + index), 'option-letter'), el('span', option.label, 'option-text'));
        return label;
      });
    }
    function writtenInput(question, value, select) {
      const input = el(question.openEnded || question.rubric ? 'textarea' : 'input');
      if (input.tagName === 'INPUT') input.type = 'text';
      else input.rows = 5;
      input.setAttribute('aria-label', `第 ${question.id} 题答案`);
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.maxLength = 1600;
      input.value = text(value);
      input.addEventListener('input', () => select(input.value));
      return input;
    }
    const start = (paper) => {
      selected = paper;
      const record = paper.minutes ? latest(paper) : get(paper);
      if (paper.minutes && (record.last || settleMock(paper, record))) return openResults(paper);
      record.draft ||= { answers: {}, section: 0 };
      if (paper.minutes) record.draft.deadline ||= Date.now() + paper.minutes * 60_000;
      sectionIndex = Number.isInteger(record.draft.section) ? Math.min(paper.sections.length - 1, Math.max(0, record.draft.section)) : 0;
      save();
      change('work');
    };
    function openResults(paper, sectionId, questionId, attemptIndex = 0) {
      selected = paper;
      resultIndex = attemptIndex;
      enterPaper?.();
      change('result');
      if (!sectionId) return;
      const panel = card.querySelector(`[data-paper-section="${sectionId}"]`);
      if (!panel) return;
      panel.open = true;
      const target = panel.querySelector(`[data-paper-question="${questionId}"]`) || panel.querySelector('summary');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
    function submitPaper(paper, record, timedOut = false) {
      if (!record.draft || (paper.minutes && record.last)) return false;
      const { answers, deadline } = record.draft;
      if (!paper.minutes) record.past = attempts(record).slice(0, historyLimit - 1);
      record.last = { answers: { ...answers }, flags: record.draft.flags || {}, review: {}, at: timedOut ? deadline : Date.now() };
      if (timedOut) record.last.timedOut = true;
      delete record.draft;
      save(paper, true);
      return true;
    }
    function settleMock(paper, record) {
      return record.draft?.deadline <= Date.now() && submitPaper(paper, record, true);
    }
    function activeDraft(paper) {
      const record = paper.minutes ? latest(paper) : get(paper);
      if (paper.minutes && (record.last || settleMock(paper, record))) {
        openResults(paper);
        return null;
      }
      return record.draft;
    }
    function clockText(clock, deadline) {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      clock.textContent = `剩余 ${Math.floor(seconds / 3600)}:${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
      clock.toggleAttribute('data-ending', seconds <= 300);
    }
    function clockFor(paper, host = card) {
      if (!paper.minutes) return;
      const bar = el('div', null, 'mock-clock');
      const clock = el('span');
      clock.setAttribute('role', 'timer');
      bar.append(clock);
      if (host === card) bar.append(el('span', '到时自动交卷'));
      else clock.setAttribute('aria-label', '倒计时，到时自动交卷');
      liveClock = clock;
      host.append(bar);
      clockText(clock, get(paper).draft.deadline);
      return bar;
    }
    function tickMocks() {
      let submitted = false;
      for (const paper of timed) {
        if (get(paper).draft?.deadline <= Date.now() && settleMock(paper, latest(paper))) submitted = true;
      }
      if (submitted && card.querySelector('.mock-board, .high-score-board, .fit-rows')) render(false);
      if (!liveClock?.isConnected) return;
      const record = get(selected);
      if (record.last) return openResults(selected);
      if (record.draft) clockText(liveClock, record.draft.deadline);
    }
    function openMockList() {
      enterPaper?.();
      change('mocks');
    }
    function openHighScore() {
      if (view === 'result' && inHighScore(selected)) expandedTopic = highScoreType(selected);
      enterPaper?.();
      change('highScoreList');
    }
    function highScoreList() {
      const stored = readRecords();
      for (const paper of highScoreTimed) settleMock(paper, latest(paper, stored));
      heading(null, '冲高分专项', '按题型展开。限时组开始即计时，到时自动交卷。书面题可反复练。');
      card.setAttribute('aria-label', '冲高分专项');
      studyNav('papers');
      const board = el('div', null, 'high-score-board');
      const types = [['reading', '阅读理解'], ['cloze', '完形填空'], ['insert', '短文选句'],
        ['grammar', '篇章语法填空'], ['sentence', '完成句子'], ['email', '应用写作']];
      for (const [id, label] of types) {
        const papers = highScore.filter(paper => highScoreType(paper) === id);
        if (!papers.length) continue;
        const group = el('details', null, 'practice-group');
        group.dataset.drillType = id;
        group.setAttribute('name', 'high-score-topics');
        group.open = expandedTopic === id;
        group.addEventListener('toggle', () => {
          if (!group.isConnected) return;
          if (group.open) expandedTopic = id;
          else if (expandedTopic === id) expandedTopic = null;
        });
        const summary = el('summary');
        summary.append(label, el('span', `${papers.length} 组`, 'practice-meta'));
        const list = el('ul', null, 'practice-rows');
        for (const paper of papers) {
          const row = el('li', null, 'practice-row');
          row.dataset.drill = paper.id;
          const name = el('div');
          const title = (paper.minutes ? paper.title : paper.sections[0].title).split(' · ').at(-1);
          const time = paper.minutes ? `限时 ${paper.minutes} 分钟` : `建议 ${paper.suggestedMinutes} 分钟 · 不限时`;
          name.append(el('strong', title), el('span', `${questions(paper).length} 题 · ${time}`, 'practice-meta'));
          row.append(name, prepButton(paper, title, true));
          list.append(row);
        }
        group.append(summary, list);
        board.append(group);
      }
      card.append(board);
      if (backToPrep) card.append(button('回备考页', 'btn', backToPrep));
    }
    function openMockReview() {
      enterPaper?.();
      change('mockReview');
    }
    function mockReviewButton() { return button('跨卷复盘', 'btn', openMockReview); }
    function submittedMocks(stored = readRecords() || entries) {
      return mocks.map(paper => ({ paper, result: attempts(stored[paper.id] || {})[0] }))
        .filter(({ result }) => result).sort((a, b) => (b.result.at || 0) - (a.result.at || 0));
    }
    function mockMistakes(reports = submittedMocks()) {
      const mistakes = [];
      for (const { paper, result } of reports) {
        for (const section of paper.sections) {
          for (const question of section.questions) {
            const mark = scoreQuestion(question, result);
            if (mark.kind !== 'auto' || mark.score >= question.points) continue;
            if (question.options && !question.options.some(option => option.id === text(result.answers[question.id]).trim())) continue;
            mistakes.push({ paper, section, question, result, id: `${paper.id}/${question.id}` });
          }
        }
      }
      return mistakes;
    }
    const isCorrected = ({ result, question }) => result.corrected?.[question.id] === true;
    function openMistakes() {
      retried.clear();
      enterPaper?.();
      change('mistakes');
    }
    function mistakeButton() {
      const items = mockMistakes();
      if (!items.length) return null;
      const count = items.filter(item => !isCorrected(item)).length;
      return button(count ? `重做错题（${count} 题）` : '重做错题（已做完）', 'btn', openMistakes);
    }
    function appendMistakeButton(parent = card) {
      const control = mistakeButton();
      if (control) parent.append(control);
    }
    function showMistakes() {
      heading('限时模拟考', '重做错题', '逐题重做模考中自动判错的选择题和填空题。确认答案后可以看解析。');
      card.setAttribute('aria-label', '重做错题');
      const items = mockMistakes();
      const pending = items.filter(item => !isCorrected(item));
      const round = pending.filter(item => !retried.has(item.id));
      const item = round[0];
      if (!item) {
        if (items.length) card.append(el('p', `已经重做答对 ${items.length - pending.length} 题。\n${pending.length ? `尚有 ${pending.length} 题待复练。` : '这批错题都已复练。'}`, 'paper-text'));
        else card.append(el('p', '模考交卷后，可以在这里重做自动判错的题。', 'note'));
        if (pending.length) card.append(button('再练剩下的题', 'btn primary', openMistakes));
        card.append(mockReviewButton());
        return;
      }
      const { paper, section, question, result, id } = item;
      card.append(el('p', `${paper.title} · ${section.title} · 待复练 ${pending.length} 题`, 'note'));
      if (section.passage) {
        const passage = el('details', null, 'paper-panel');
        const original = el('div', section.passage, 'speech paper-text');
        original.lang = 'en';
        passage.append(el('summary', '展开原文'), original);
        card.append(passage);
      }
      const field = el('fieldset', null, 'paper-question');
      const footer = el('div', null, 'actions');
      const advance = () => { retried.add(id); change('mistakes'); };
      const skip = button('暂时跳过', 'btn', advance);
      let value;
      const submit = button('确认答案', 'btn primary', () => {
        if (!value?.trim() || field.disabled) return;
        const correct = scoreQuestion(question, { answers: { [question.id]: value } }).score === question.points;
        if (correct) {
          const current = latest(paper).last;
          if (current?.at === result.at && current?.answers?.[question.id] === result.answers[question.id]) {
            current.corrected = { ...current.corrected, [question.id]: true };
            save(paper);
          }
        }
        const feedback = el('div', null, 'paper-panel');
        feedback.tabIndex = -1;
        feedback.setAttribute('role', 'status');
        const answer = question.options?.find(option => option.id === question.answer)?.label ?? question.accepted.join(' / ');
        feedback.append(el('strong', correct ? '这次答对了。' : '这次还没答对。'),
          el('p', `参考答案：${answer}`, 'paper-text'), el('p', question.reference, 'note'));
        for (const radio of field.querySelectorAll('input[type="radio"]')) {
          if (radio.value === question.answer) radio.parentElement.dataset.result = 'correct';
          else if (radio.checked) radio.parentElement.dataset.result = 'retry';
        }
        field.disabled = true;
        footer.before(feedback);
        footer.replaceChildren(button(round.length > 1 ? '下一题' : '看复练小结', 'btn primary', advance));
        feedback.focus();
      });
      submit.disabled = true;
      const select = selected => { value = selected; submit.disabled = !selected.trim(); };
      field.append(el('legend', `第 ${question.id} 题`), promptNode(question));
      if (question.options) field.append(...choiceLabels(question, undefined, select));
      else {
        const input = writtenInput(question, '', select);
        input.addEventListener('keydown', event => {
          if (event.key === 'Enter' && !event.isComposing && !submit.disabled) submit.click();
        });
        field.append(input);
      }
      footer.append(submit, skip);
      card.append(field, footer);
    }
    function mockReview() {
      const reports = submittedMocks();
      heading('限时模拟考', '跨卷复盘', '反复丢分的题型排在前面。未答和待核对分别计数。');
      card.setAttribute('aria-label', '跨卷复盘');
      if (!reports.length) {
        card.append(el('p', '交卷后，这里会按题型汇总结果。', 'note'), button('返回模拟考', 'btn', openMockList));
        return;
      }
      const groups = new Map();
      const clozeLosses = new Map();
      for (const { paper, result } of reports) {
        for (const section of paper.sections) {
          const id = section.id.startsWith('reading-') ? 'reading' : section.id;
          if (!groups.has(id)) groups.set(id, {
            id, title: id === 'reading' ? '阅读理解' : id === 'insert' ? '短文选句' : section.title.replace(/^[Ⅰ-Ⅶ]\s+/, ''),
            missed: 0, points: 0, missedPapers: new Set(), blank: 0, pending: 0, checked: 0, links: {},
          });
          const group = groups.get(id);
          for (const question of section.questions) {
            const mark = scoreQuestion(question, result);
            const target = { paper, sectionId: section.id, questionId: question.id };
            if (mark.kind === 'blank') {
              group.blank++;
              group.links.blank ||= target;
            } else if (mark.kind === 'pending') {
              group.pending++;
              group.links.pending ||= target;
            } else {
              group.checked++;
              if (mark.score < question.points) {
                group.missed++;
                group.points += question.points - mark.score;
                group.missedPapers.add(paper.id);
                group.links.missed ||= target;
                if (question.clozeSkill) {
                  const skill = question.clozeSkill;
                  clozeLosses.set(skill, (clozeLosses.get(skill) || 0) + 1);
                }
              }
            }
          }
        }
      }
      const rows = [...groups.values()].sort((a, b) =>
        b.missedPapers.size - a.missedPapers.size || b.points - a.points || b.pending - a.pending);
      const total = key => rows.reduce((sum, group) => sum + group[key], 0);
      const info = el('section', null, 'mock-review-summary');
      info.append(el('h2', `已交 ${reports.length} / ${mocks.length} 套`),
        el('p', `已核对 ${total('checked')} 题 · 未答 ${total('blank')} 题 · 待核对 ${total('pending')} 题`, 'note'));
      card.append(info);
      const scores = el('details', null, 'paper-panel mock-review-scores');
      const scoreList = el('ul');
      for (const { paper, result } of reports) {
        const summary = summarize(paper, result);
        const blanks = summary.sections.reduce((sum, section) => sum + section.blank, 0);
        scoreList.append(el('li', `${paper.title} · ${totalLabel(summary)} · 未答 ${blanks} 题`));
      }
      scores.append(el('summary', '各套模考成绩'), scoreList);
      card.append(scores);
      const details = el('section', null, 'mock-review-types');
      details.append(el('h2', '各题型复盘'));
      for (const group of rows) {
        const row = el('article', null, 'mock-review-row');
        row.append(el('h3', group.title));
        if (group.missedPapers.size >= 2) row.append(el('p', `${group.missedPapers.size} 套出现已答失分`, 'mock-review-repeat'));
        const loss = group.missed ? `，其中失分 ${group.missed} 题（${format(group.points)} 分）` : '';
        row.append(el('p', `已核对 ${group.checked} 题${loss} · 未答 ${group.blank} 题 · 待核对 ${group.pending} 题`, 'note'));
        const actions = el('div', null, 'mock-review-actions');
        for (const [kind, label] of [['missed', '看失分题'], ['pending', '核对题目'], ['blank', '看未答题']]) {
          const target = group.links[kind];
          if (!target) continue;
          const control = button(`${label} · ${target.paper.title.slice(-2)}`, 'btn', () => {
            latest(target.paper);
            openResults(target.paper, target.sectionId, target.questionId);
          });
          actions.append(control);
        }
        if (group.missed) {
          const practice = reviewPractice?.(group.id);
          if (practice) actions.append(button(practice.label, 'btn', practice.run));
        }
        if (group.id === 'cloze') {
          for (const [skill, count] of [...clozeLosses].sort((a, b) => b[1] - a[1])) {
            const topic = clozePractice.get(skill);
            if (topic) actions.append(button(`练${topic.skillLabel}（${count} 题失分）`, 'btn', () => start(topic)));
          }
        }
        row.append(actions);
        details.append(row);
      }
      card.append(details);
      appendMistakeButton();
      card.append(button('返回模拟考', 'btn', openMockList));
    }
    function openFit() {
      enterPaper?.();
      change('fit');
    }
    const fitGroups = window.EXAM_FIT.groups;
    function fitList() {
      const { paper } = window.EXAM_FIT;
      const stored = readRecords() || entries;
      for (const item of mocks) settleMock(item, latest(item, stored));
      const report = submittedMocks(entries)[0];
      const parts = report && summarize(report.paper, report.result).sections;
      const rows = fitGroups.map(group => {
        const section = group.sections[0];
        const record = latest(group, stored);
        const last = attempts(record)[0];
        const index = report?.paper.sections.findIndex(s => s.id === section.id) ?? -1;
        const newer = last && (index < 0 || last.at >= report.result.at);
        const stats = newer ? summarize(group, last).sections[0] : parts?.[index];
        const source = newer ? '分项练习' : stats ? '卷 ' + report.paper.title.slice(-2) : '';
        const reason = stats && [
          stats.knownLoss && '已答失分 ' + format(stats.knownLoss) + ' 分',
          stats.blank && '未答 ' + stats.blank + ' 题',
          stats.pending && '待核对 ' + stats.pending + ' 分'
        ].filter(Boolean).join(' · ');
        return { group, section, record, stats, source, reason, review: newer ? group : report?.paper };
      });
      const choose = score => rows.filter(row => score(row) > 0).sort((a, b) => score(b) - score(a))[0];
      const pick = rows.find(row => row.record.draft) || choose(row => row.stats?.pending)
        || choose(row => row.stats?.knownLoss) || choose(row => row.stats?.blank)
        || rows.find(row => !row.stats && row.section.id === 'grammar') || rows.find(row => !row.stats);
      const again = (group, label) => button(label, 'btn primary', () => { latest(group); start(group); });
      heading('原创练习 · 不限时', '按卷面练', '按试卷题号分成 9 组。先独立作答，交卷后看解析。建议用时共 110 分钟，整卷另留 10 分钟检查。');
      studyNav('papers');
      if (pick) {
        const { group, section, record, stats, source, reason, review } = pick;
        const panel = el('section', null, 'paper-panel fit-next');
        const resume = !!record.draft;
        const check = !resume && stats?.pending;
        const title = resume ? '继续上次' : check ? '先核对' : '建议先练';
        const tip = resume ? '已答 ' + section.questions.filter(q => answered(q, record.draft)).length + ' / ' + section.questions.length + ' 题，接着上次的答案写。'
          : reason ? source + ' · ' + reason : section.id === 'grammar' ? '在一篇短文里独立写出 10 个答案，试试不看选项能写对几个。' : '这组还没有作答记录。';
        panel.append(el('h2', title + ' · ' + section.title.replace(/^[Ⅰ-Ⅶ]+ /, '')), el('p', tip, 'note'));
        if (check) {
          const part = review.sections.find(s => s.id === section.id);
          const q = part.questions.find(q => scoreQuestion(q, get(review).last).kind === 'pending');
          panel.append(button('去核对答案', 'btn primary', () => openResults(review, part.id, q.id)));
        } else {
          panel.append(again(group, resume ? '继续作答' : record.last ? '重做这组' : '开始这组'));
        }
        card.append(panel);
      }
      const list = el('ul', null, 'practice-rows fit-rows');
      for (const { group, section, record, stats, source, reason } of rows) {
        const row = el('li', null, 'practice-row');
        const name = el('div');
        const qs = section.questions;
        const range = qs.length > 1 ? qs[0].id + '–' + qs.at(-1).id : qs[0].id;
        name.append(el('strong', section.title), el('span', '第 ' + range + ' 题 · ' + maxPoints(group) + ' 分 · ' + group.suggestedMinutes + ' 分钟', 'practice-meta'));
        if (record.draft) name.append(el('span', '分项练习进行中', 'practice-meta'));
        else if (stats) name.append(el('span', source + ' · ' + (reason || '已得满分'), 'practice-meta'));
        row.append(name, prepButton(group, group.title, true));
        list.append(row);
      }
      card.append(list);
      const full = el('section', null, 'paper-panel');
      full.append(el('h2', '整卷自测 · 新材料'), el('p', '第 16 卷与上面 9 组题目不同。61 题，满分 150 分。开始后连续计时 120 分钟，交卷后仅可查看和订正。', 'note'),
        prepButton(paper, paper.title));
      card.append(full, button('返回试卷列表', 'btn', () => change('list')));
    }

    function mockList() {
      const stored = readRecords();
      for (const paper of mocks) settleMock(paper, latest(paper, stored));
      const running = mocks.find(paper => get(paper).draft && !get(paper).last);
      const next = running || mocks.find(paper => !get(paper).last);
      heading('广东中职 3＋证书 · 原创', '限时模拟考', '每套 61 题、150 分，限时 120 分钟。开始后持续计时，离开或刷新后可回来续考。');
      studyNav('papers');
      const board = el('section', null, 'mock-board');
      board.append(el('h2', '模拟卷进度'));
      const rows = el('div', null, 'mock-rows');
      board.append(rows);
      for (const paper of mocks) {
        const record = get(paper);
        const row = el('div', null, 'mock-row');
        const status = record.last ? (record.last.timedOut ? '到时交卷' : '已交卷') : record.draft ? '进行中' : '未使用';
        const title = el('strong', paper.title);
        if (paper === window.EXAM_FIT.paper) title.append(el('span', '篇章训练', 'mock-high-score-tag'));
        if (inMockHighScore(paper)) title.append(el('span', '高分验收卷', 'mock-high-score-tag'));
        row.append(title, el('span', status, 'note'));
        if (record.last) row.append(button(`查看${paper.title}成绩`, 'btn', () => openResults(paper)));
        else if (inMockHighScore(paper) || Number(paper.id.slice(5)) >= 8) {
          // 高分验收卷可以单独选做，也可以同时有几套在进行中，所以每行各自给入口。
          row.append(button(`${record.draft ? '继续' : '开始'}${paper.title}`, 'btn', () => {
            const shared = readRecords();
            for (const item of timed) settleMock(item, latest(item, shared));
            if (get(paper).last) return openResults(paper);
            enterPaper?.();
            start(paper);
          }));
        } else if (paper === next) {
          row.append(button((running ? '继续' : '开始') + paper.title, 'btn primary', () => {
            const shared = readRecords();
            for (const item of mocks) settleMock(item, latest(item, shared));
            const available = mocks.find(item => get(item).draft && !get(item).last) || mocks.find(item => !get(item).last);
            if (available !== next) return change('mocks');
            start(next);
          }));
        } else {
          row.append(el('span', running ? '交完进行中的卷后按序开启' : '完成上一套后开启', 'locked-badge'));
        }
        rows.append(row);
      }
      card.append(board);
      if (mocks.some(paper => inMockHighScore(paper))) {
        card.append(el('p', '「高分验收卷」是两套新的 61 题整卷，建议第一次闭卷、按 120 分钟做完，用来检验节奏和弱项。它不预测考试分数，也不代表正式成绩。', 'note'));
      }
      if (!next) card.append(el('p', '本批新卷已全部交卷。可以查看各套成绩与解析。', 'note mock-finished'));
      if (mocks.some(paper => attempts(get(paper)).length)) card.append(mockReviewButton());
      appendMistakeButton();
      if (backToPrep) card.append(button('回备考页', 'btn', backToPrep));
    }
    function prepButton(paper, title, compact = false) {
      const record = entries[paper.id] || {};
      const draft = record.draft;
      const submitted = !draft && attempts(record).length > 0;
      const action = draft ? '继续' : submitted ? '查看' : '开始';
      const control = button(compact ? submitted ? '查看成绩' : action : `${action}${title}`, 'btn', () => {
        if (submitted) return openResults(paper);
        enterPaper?.();
        start(paper);
      });
      if (compact) control.setAttribute('aria-label', `${control.textContent}：${title}`);
      return control;
    }
    function nextStudy() {
      const stored = readRecords() || entries;
      const running = timed.find(({ id }) => stored[id]?.draft?.deadline > Date.now() && !stored[id].last);
      if (running) return { kind: 'timed', label: `继续${running.title}`, note: `${inTimedHighScore(running) ? '这组高分长文' : '模考'}计时仍在继续，回到刚才那一部分。`, open: () => {
        enterPaper?.();
        start(running);
      } };
      const diagnostic = window.EXAM_B || a;
      const practice = stored[diagnostic.id] || {};
      if (practice.draft) return { kind: 'diagnosis', label: '继续摸底卷', note: '接着答上次的原创 B 卷。', open: () => {
        latest(diagnostic);
        enterPaper?.();
        start(diagnostic);
      } };
      const reports = submittedMocks(stored);
      const remaining = mockMistakes(reports).filter(item => !isCorrected(item)).length;
      if (remaining) return { kind: 'mistakes', label: `重做错题（${remaining} 题）`, note: '重做上次答错的题，再决定补哪一课。', open: openMistakes };
      if (reports.length) return { kind: 'review', label: '查看模考复盘', note: '对照几套模考的失分和未答题。', open: openMockReview };
      if (attempts(practice).length) return { kind: 'diagnosis', label: '查看摸底结果', note: '从这份答卷的失分题选下一项练习。', open: () => {
        latest(diagnostic);
        openResults(diagnostic);
      } };
      return { kind: 'start', label: '做一套摸底卷', note: '先用 26 题摸底，找出最该补的考点。', open: () => {
        latest(diagnostic);
        enterPaper?.();
        start(diagnostic);
      } };
    }
    function list() {
      heading('整卷作答 · 统一交卷', '试卷', '单独做题只是练习，不计入试卷成绩。这里可以按整卷作答，交卷后再看参考答案。');
      studyNav('papers');
      const directory = el('div', null, 'exam-directory');
      card.append(directory);
      const mixed = el('section', null, 'paper-panel');
      if (mocks.length) {
        const mockPanel = el('section', null, 'paper-panel');
        mockPanel.append(el('h2', '限时模拟考'), el('p', '61 题 · 150 分 · 120 分钟', 'note'), button('进入模拟考', 'btn primary', openMockList));
        directory.append(mockPanel);
      }
      const fitPanel = el('section', null, 'paper-panel');
      fitPanel.append(el('h2', '按卷面练'), el('p', '9 组 · 读整篇文章，自己写答案', 'note'), button('选卷面练习', 'btn', openFit));
      directory.append(fitPanel);
      if (highScore.length) {
        const highPanel = el('section', null, 'paper-panel');
        highPanel.append(el('h2', '冲高分专项'), el('p', `限时长文 ${highScoreTimed.length} 组 · 书面题 ${highScoreWritten.length} 组`, 'note'),
          button('进入冲高分专项', 'btn', openHighScore));
        directory.append(highPanel);
      }
      const next = nextForm();
      const anySubmitted = forms.some((paper) => attempts(get(paper)).length);
      mixed.append(el('h2', '原创综合练习卷'), el('p', `${questions(a).length} 题 · 卷面 ${maxPoints(a)} 分 · 不计时`, 'note'),
        el('p', '原创 A、B 卷的题型和分值相同，题目不同；A 卷含站内练习。先做没做过的一套，没交卷就续做同一套。', 'note'));
      mixed.append(button(get(next).draft ? `继续答卷（${formLabel(next)}）` : anySubmitted ? `换一套题（${formLabel(next)}）` : '开始答卷（A 卷）', 'btn', () => start(next)));
      for (const paper of forms) {
        const count = attempts(get(paper)).length;
        if (count) mixed.append(button(`查看 ${formLabel(paper)}成绩`, 'btn', () => openResults(paper)));
      }
      directory.append(mixed);
    }
    function answered(question, draft) { return Boolean(text(draft.answers?.[question.id]).trim()); }
    const questionLabel = (question, draft) => `${draft.flags?.[question.id] ? '★ ' : ''}${question.id} ${answered(question, draft) ? '已答' : '未答'}`;
    function work() {
      const paper = selected;
      let draft = get(paper).draft;
      const section = paper.sections[sectionIndex];
      card.classList.add('on-paper');
      const masthead = document.querySelector('.masthead');
      const tools = el('div', null, 'exam-tools');
      masthead.append(tools);
      clockFor(paper, tools);
      const layout = el('div', null, 'paper-layout');
      const title = el('div', null, 'paper-heading');
      const name = el('h1', section.title);
      name.tabIndex = -1;
      title.append(el('p', topics.includes(selected) ? '题型专项' : paperTitle(selected), 'tag'), name);
      const answers = el('div', null, 'answer-pane');
      layout.append(title);
      const moved = el('p', '', 'gate-note');
      moved.setAttribute('role', 'status');
      moved.hidden = true;
      if (section.id === 'insert') answers.append(el('p', '每个选项最多用一次。同一句选到另一空时，原来的那空会清空。', 'gate-note'), moved);
      const status = el('p', '', 'note');
      status.id = 'paper-count';
      const shortcuts = new Map();
      const update = () => {
        status.textContent = `已答 ${questions(selected).filter((q) => answered(q, draft)).length} / ${questions(selected).length} 题`;
        for (const [q, item] of shortcuts) {
          item.textContent = questionLabel(q, draft);
          item.classList.toggle('is-flagged', !!draft.flags?.[q.id]);
        }
      };
      update();
      const nav = el('nav', null, 'paper-sections');
      nav.setAttribute('aria-label', '试卷题型');
      const go = (i, questionId = null) => {
        draft = activeDraft(paper);
        if (!draft) return;
        draft.section = sectionIndex = i; draft.current = questionId || null; draft.sheetOpen = false;
        save(); render(true);
        if (questionId) {
          const field = document.getElementById(`paper-item-${questionId}`);
          field?.focus();
          field?.scrollIntoView({ block: 'start' });
        }
      };
      selected.sections.forEach((part, i) => {
        const next = button(part.title, 'btn', () => go(i));
        if (i === sectionIndex) next.setAttribute('aria-current', 'step');
        nav.append(next);
      });
      const sheet = el('section', null, 'paper-sheet');
      sheet.id = 'answer-sheet';
      sheet.setAttribute('aria-label', '按题号跳转');
      const sheetTitle = el('h2', '选择题号或题型');
      sheetTitle.tabIndex = -1;
      sheet.append(sheetTitle);
      const grid = el('div', null, 'paper-sheet-grid');
      selected.sections.forEach((part, i) => part.questions.forEach((q) => {
        const jump = button(questionLabel(q, draft), 'btn', () => {
          go(i, q.id);
        });
        shortcuts.set(q, jump);
        grid.append(jump);
      }));
      if (selected.sections.length > 1) sheet.append(nav);
      sheet.append(grid); update();
      title.append(status);
      card.append(layout, sheet);
      let lastQuestion;
      const source = section.passage && el('div', section.passage, 'speech paper-text passage-pane');
      const gaps = new Map();
      const scrollToItem = (target) => {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      };
      if (source) {
        if (paper === window.EXAM_FIT.paper || fitGroups.includes(paper)) {
          const chunks = section.passage.split(/(\[\d+\] ____)/);
          if (chunks.length > 1) {
            source.replaceChildren();
            chunks.forEach((chunk, i) => {
              if (i % 2 === 0) return source.append(chunk);
              const gap = el('span', chunk, 'passage-gap');
              gaps.set(chunk.slice(1, chunk.indexOf(']')), gap);
              source.append(gap);
            });
          }
        }
        source.lang = 'en';
        source.tabIndex = 0;
        source.setAttribute('role', 'region');
        source.setAttribute('aria-label', '原文');
        layout.classList.add('with-passage');
        layout.append(source);
        const controls = el('nav', null, 'paper-jumps');
        controls.setAttribute('aria-label', '原文与答题区');
        controls.append(button('原文', 'btn', () => {
          source.focus({ preventScroll: true });
          const gap = gaps.get(current.id);
          if (gap) gap.scrollIntoView({ block: 'center' });
          else layout.scrollTop = 0;
        }), button('题目', 'btn', () => scrollToItem(lastQuestion)));
        tools.append(controls);
      }
      layout.append(answers);
      for (const q of section.questions) {
        const field = el('fieldset', null, 'paper-question');
        field.id = `paper-item-${q.id}`;
        field.tabIndex = -1;
        const flag = button('', 'btn mark-item', () => {
          draft = activeDraft(paper);
          if (!draft) return;
          draft.flags ||= {};
          if (draft.flags[q.id]) delete draft.flags[q.id]; else draft.flags[q.id] = true;
          draft.current = q.id;
          refreshFlag(); save(); update();
        });
        function refreshFlag() {
          const marked = !!draft.flags?.[q.id];
          flag.textContent = marked ? '★ 已标记' : '☆ 标记';
          flag.setAttribute('aria-pressed', String(marked));
          flag.setAttribute('aria-label', '标记第 ' + q.id + ' 题');
        }
        refreshFlag();
        const label = '第 ' + q.id + ' 题 · ' + q.points + ' 分';
        const head = el('div', null, 'question-head');
        const number = el('strong', label);
        number.setAttribute('aria-hidden', 'true');
        head.append(number, flag);
        field.append(el('legend', label, 'sr-only'), head, promptNode(q));
        const store = (value) => {
          draft = activeDraft(paper);
          if (!draft) return;
          draft.answers ||= {};
          const replaced = [];
          if (section.id === 'insert') {
            for (const other of section.questions) {
              if (other.id !== q.id && draft.answers[other.id] === value) {
                delete draft.answers[other.id];
                replaced.push(other.id);
                const previous = card.querySelector(`input[name="paper-${other.id}"]:checked`);
                if (previous) previous.checked = false;
              }
            }
          }
          draft.answers[q.id] = value; draft.current = q.id;
          if (replaced.length) {
            moved.hidden = false;
            moved.textContent = `这个选项移到了第 ${q.id} 题；第 ${replaced.join('、')} 题恢复为未答。`;
            field.append(moved);
          } else { moved.hidden = true; moved.textContent = ''; }
          save(); update();
        };
        if (q.options) {
          field.append(...choiceLabels(q, draft.answers?.[q.id], store));
        } else {
          field.append(writtenInput(q, draft.answers?.[q.id], store));
        }
        answers.append(field);
      }
      const footer = el('div', null, 'actions section-actions');
      if (sectionIndex > 0) footer.append(button('上一部分', 'btn', () => go(sectionIndex - 1)));
      if (sectionIndex + 1 < selected.sections.length) footer.append(button('下一部分', 'btn', () => go(sectionIndex + 1)));
      footer.append(button('交卷', 'btn', () => change('confirm')));
      const all = questions(paper);
      let current = section.questions.find(q => q.id === draft.current) || section.questions[0];
      const bar = el('nav', null, 'question-bar');
      bar.setAttribute('aria-label','逐题导航');
      function step(delta) {
        const target = all[all.indexOf(current) + delta];
        if (!target) return;
        const index = paper.sections.findIndex(s => s.questions.includes(target));
        if (index !== sectionIndex) return go(index, delta > 0 && paper.sections[index].passage ? null : target.id);
        draft = activeDraft(paper);
        if (!draft) return;
        draft.current = target.id;
        draft.sheetOpen = false;
        save();
        current = target;
        toggleSheet(false);
        scrollToItem(document.getElementById('paper-item-' + current.id));
      }
      const prev = button('上一题','btn', () => step(-1));
      const next = button('下一题','btn primary', () => current === all.at(-1) ? change('confirm') : step(1));
      const show = button('答题卡', 'btn', () => {
        draft = activeDraft(paper);
        if (!draft) return;
        draft.sheetOpen = sheet.hidden;
        save();
        toggleSheet(draft.sheetOpen);
        if (!sheet.hidden) {
          sheet.scrollTop = 0;
          sheetTitle.focus({preventScroll:true});
        } else {
          document.getElementById('paper-item-' + current.id)?.focus({preventScroll:true});
        }
      });
      show.setAttribute('aria-controls', sheet.id);
      function toggleSheet(open) {
        sheet.hidden = !open;
        layout.hidden = open;
        show.setAttribute('aria-expanded', String(open));
        tools.querySelector('.paper-jumps')?.toggleAttribute('hidden', open);
        paint();
      }
      const fields = Array.from(answers.querySelectorAll('fieldset'));
      const paint = () => {
        lastQuestion = fields[section.questions.indexOf(current)];
        for (const [id, gap] of gaps) {
          if (id === current.id) gap.setAttribute('aria-current', 'true');
          else gap.removeAttribute('aria-current');
        }
        for (const field of fields) field.toggleAttribute('data-current', field === lastQuestion);
        prev.disabled = current === all[0];
        next.textContent = current === all.at(-1) ? '交卷' : '下一题';
        show.textContent = sheet.hidden ? (all.indexOf(current) + 1) + '/' + all.length + ' 答题卡' : '收起答题卡';
      };
      for (const [i, q] of section.questions.entries()) {
        const f = fields[i];
        const select = () => { if (current !== q) { current = q; paint(); } };
        f.addEventListener('focusin', select);
        f.addEventListener('pointerdown', select);
      }
      answers.append(footer);
      bar.append(prev, show, next);
      card.append(bar);
      toggleSheet(Boolean(draft.sheetOpen));

      // 以实际滚动容器为准。桌面双栏翻题时保留左栏的阅读位置。
      const syncPosition = (event) => {
        if (sheet.hidden && bar.isConnected) {
          const pane = event.currentTarget;
          if (gaps.size && document.activeElement === source && pane === layout) return;
          const bounds = pane.getBoundingClientRect();
          const probe = bounds.top + Math.min(90, bounds.height * 0.3);
          const focused = fields.findIndex(field => field.contains(document.activeElement));
          const box = fields[focused]?.getBoundingClientRect();
          if (box && box.bottom > bounds.top && box.top < bounds.bottom) return;
          const index = fields.findIndex(field => field.offsetHeight && field.getBoundingClientRect().bottom > probe);
          if (index >= 0 && current !== section.questions[index]) {
            current = section.questions[index];
            paint();
          }
        }
      };
      layout.addEventListener('scroll', syncPosition);
      answers.addEventListener('scroll', syncPosition);
      disposePaper = () => tools.remove();
      if (draft.current && sheet.hidden) {
        const target = document.getElementById('paper-item-' + current.id);
        lastQuestion = target;
        target?.scrollIntoView({block:'start'});
      }
    }
    function confirm() {
      const paper = selected;
      const blank = questions(paper).filter((q) => !answered(q, get(paper).draft)).length;
      heading(paperTitle(selected), '确认交卷', `${blank ? `还有 ${blank} 题未答，交卷后这些题计 0 分。` : '所有题都已作答。'}交卷会锁定这次答案；提交后才显示参考答案。`);
      const marked = Object.keys(get(paper).draft.flags || {});
      if (marked.length) card.append(el('p','还有标记题待检查 · ' + marked.join('、'), 'gate-note'));
      clockFor(paper);
      card.append(button('继续答题', 'btn', () => change('work')), button('确认交卷并查看成绩', 'btn primary', () => {
        if (!activeDraft(paper)) return;
        submitPaper(paper, get(paper));
        resultIndex = 0;
        change('result');
      }));
    }
    function result() {
      const history = attempts(get(selected));
      const last = history[resultIndex];
      if (!last) return list();
      last.review ||= {};
      heading(paperTitle(selected), fitGroups.includes(selected) ? '分项成绩' : '整卷成绩', '这是本卷的参考得分，不是官方成绩，也不会折算到课程进度。开放题在参考答案旁核对。');
      if (last.timedOut) card.append(el('p', '考试时间已到，系统已交卷。', 'gate-note'));
      const switcher = el('nav', null, 'paper-sections');
      switcher.setAttribute('aria-label', '同一试卷的交卷记录');
      const attemptButtons = history.map((item, index) => {
        const control = button('', 'btn', () => { resultIndex = index; change('result'); });
        if (resultIndex === index) control.setAttribute('aria-current', 'page');
        switcher.append(control);
        return control;
      });
      if (attemptButtons.length > 1) card.append(switcher);
      const comparison = el('p', '', 'note');
      comparison.setAttribute('role', 'status');
      const total = el('p', '', 'paper-total');
      total.setAttribute('role', 'status');
      const overview = el('section', null, 'score-overview');
      const counts = el('div', null, 'score-counts');
      overview.append(total, counts, comparison);
      card.append(overview);
      const groupLabels = [];
      const followUps = [];
      const filter = el('input');
      filter.type = 'checkbox';
      const filterLabel = el('label', null, 'paper-review-filter');
      filterLabel.append(filter, '只看失分、未答和待核对');
      const reviewStatus = el('p', '', 'note');
      reviewStatus.setAttribute('role', 'status');
      const allCorrect = el('p', '本卷所有题均已核对并获得满分。', 'note');
      const filterBar = el('div', null, 'paper-review-tools');
      filterBar.append(filterLabel, reviewStatus, allCorrect);
      card.append(filterBar);
      const priorities = el('p', '', 'paper-priorities');
      card.append(priorities);
      function updateFilter() {
        const focused = document.activeElement;
        let lost = 0;
        let pending = 0;
        let blank = 0;
        for (const { panel, rows } of followUps) {
          let needsReview = false;
          for (const { question, row, badge } of rows) {
            const mark = scoreQuestion(question, last);
            const kind = mark.kind === 'pending' ? '待核对' : mark.kind === 'blank' ? '未答' : mark.score < question.points ? '失分' : '正确';
            badge.dataset.status = kind;
            badge.textContent = kind;
            const unchecked = mark.kind === 'pending';
            const missed = !unchecked && mark.score < question.points;
            if (unchecked) pending++;
            if (missed) lost++;
            if (mark.kind === 'blank') blank++;
            row.hidden = filter.checked && !unchecked && !missed;
            needsReview ||= unchecked || missed;
          }
          panel.hidden = filter.checked && !needsReview;
        }
        reviewStatus.textContent = '需回看 ' + (lost + pending) + ' 题，包含未答题和待核对题。';
        counts.replaceChildren(...['正确', '失分', '未答', '待核对'].map((name, i) => {
          const count = [questions(selected).length - lost - pending, lost - blank, blank, pending][i];
          return el('span', name + ' ' + count + ' 题');
        }));
        allCorrect.hidden = !filter.checked || lost + pending > 0;
        if (focused?.closest('[hidden]')) filter.focus();
      }
      filter.addEventListener('change', () => {
        updateFilter();
        if (!filter.checked || followUps.some(({ panel }) => panel.open && !panel.hidden)) return;
        const first = followUps.find(({ panel }) => !panel.hidden);
        if (first) first.panel.open = true;
      });
      function update() {
        for (const { section, followUp } of followUps) {
          followUp.hidden = !followUp.childElementCount || !section.questions.some((q) => {
            const mark = scoreQuestion(q, last);
            return mark.kind !== 'pending' && mark.score < q.points;
          });
        }
        const report = summarize(selected, last);
        total.textContent = totalLabel(report);
        const sections = report.sections.map((part, index) => ({ ...part, index }));
        const weak = sections.filter(part => part.knownLoss > 0).sort((a, b) => b.knownLoss - a.knownLoss);
        const targets = weak.length ? weak : sections.filter(part => part.blank > 0);
        priorities.replaceChildren();
        if (targets.length) {
          priorities.append(el('strong', weak.length ? '优先回看已答失分' : '回看未答题'), ...targets.slice(0, 3).map(({ index }) =>
            button(report.sections[index].title, 'btn', () => {
              const heading = groupLabels[index];
              heading.parentElement.open = true;
              heading.focus();
              const firstMiss=followUps[index].rows.find(({question})=>{const m=scoreQuestion(question,last);return m.kind!=='blank' && m.kind!=='pending' && m.score<question.points;});
              if(firstMiss){firstMiss.row.focus({preventScroll:true});firstMiss.row.scrollIntoView({block:'start'});}
            })));
        }
        priorities.hidden = !targets.length;
        const totals = history.map((attempt) => summarize(selected, attempt));
        attemptButtons.forEach((control, i) => { control.textContent = `${attemptLabel(history[i], i)} · ${totalLabel(totals[i])}`; });
        const previous = totals[resultIndex + 1];
        if (previous && !previous.pending && !report.pending) {
          const delta = format(report.score - previous.score);
          comparison.textContent = delta ? `与同卷上一次相比：${delta > 0 ? '+' : ''}${delta} 分。重做同卷不等于新卷也能拿这个分。` : '与同卷上一次得分相同。';
        } else comparison.textContent = previous ? '两次都完成核分后再比较，本次不把待核对当作零分。' : '';
        groupLabels.forEach((label, index) => {
          const part = report.sections[index];
          label.textContent = `${part.title} · ${format(part.score)} / ${part.max} 分${part.pending ? `（另 ${part.pending} 分待核对）` : ''}`;
        });
        updateFilter();
      }
      for (const section of selected.sections) {
        const panel = el('details', null, 'paper-panel');
        panel.dataset.paperSection = section.id;
        const followUp = el('div', null, 'paper-follow-up');
        const practice = reviewPractice?.(section.id, selected.id);
        const lesson = (['dialogue','words'].includes(section.id) || selected.id === 'mixed-b' || section.questions.every(q => q.lessonId)) ? null : suggestLesson?.(section.id, practice);
        if (lesson) followUp.append(el('p', '先看错在哪里，再补课或直接复练。', 'note'), lesson);
        if (practice) followUp.append(button(practice.label, 'btn', practice.run));
        if (mocks.includes(selected)) {
          const group = fitGroups.find(g => g.sections[0].id === section.id);
          if (group) followUp.append(button(get(group).draft ? '继续这组卷面练习' : get(group).last ? '重做这组卷面练习' : '换一组卷面练习',
            'btn soft', () => { latest(group); start(group); }));
        }
        panel.append(followUp);
        const rows = [];
        followUps.push({ section, followUp, panel, rows });
        if (section.passage) {
          const original = el('details', null, 'paper-source');
          original.append(el('summary', '看这部分原文'), el('div', section.passage, 'speech paper-text'));
          panel.append(original);
        }
        const label = el('summary');
        panel.prepend(label);
        groupLabels.push(label);
        for (const q of section.questions) {
          const row = el('section', null, 'paper-question');
          row.dataset.paperQuestion = q.id;
          row.tabIndex = -1;
          row.setAttribute('aria-label', `第 ${q.id} 题解析`);
          const value = last.answers?.[q.id];
          const displayed = q.options?.find((o) => o.id === value)?.label || value || '未答';
          const ref = q.options?.find((o) => o.id === q.answer)?.label || q.reference || q.accepted?.[0];
          const mark = scoreQuestion(q, last);
          const status = el('strong', `第 ${q.id} 题 · ${mark.kind === 'pending' ? '待核对' : `${mark.score} / ${q.points} 分`}`);
          const head = el('div', null, 'question-head');
          const badge = el('span', '', 'score-badge');
          head.append(status, badge);
          const pair = el('div', null, 'answer-pair');
          pair.append(el('p', '你的答案：' + displayed, 'paper-text'));
          if (ref) pair.append(el('p', '参考答案：' + (q.explanation ? q.accepted[0] : ref), 'paper-text'));
          row.append(head, promptNode(q), pair);
          if (q.explanation) {
            if (q.example) row.append(el('p', q.example, 'paper-text'));
            row.append(el('p', '解析 · ' + q.explanation, 'note'));
            if (q.accepted.length > 1) {
              const variants = el('details', null, 'answer-variants');
              const list = el('ul');
              for (const answer of q.accepted.slice(1)) list.append(el('li', answer));
              variants.append(el('summary', '其他参考写法'), list);
              row.append(variants);
            }
          } else if (q.options && q.reference) row.append(el('p', '解析 · ' + q.reference, 'note'));
          if (last.flags?.[q.id]) status.prepend('★ ');
          const paperForReview = selected, savedIndex = resultIndex;
          const back = () => openResults(paperForReview, section.id, q.id, savedIndex);
          coach().explain(row, selected, section, q, mark, last, back);
          if (q.lessonId && mark.score < q.points) {
            const paper = selected;
            const index = resultIndex;
            const retry = reviewPractice?.(section.id, paper.id, q.lessonId,
              () => openResults(paper, section.id, q.id, index)) || practice;
            const target = suggestLesson?.(section.id, retry, q.lessonId);
            if (target) row.append(target);
            if (retry) row.append(button(retry.label, 'btn', retry.run));
          }
          const clozeTopic = clozePractice.get(q.clozeSkill);
          if (clozeTopic && mark.kind === 'auto' && mark.score < q.points) {
            row.append(button(`复练${clozeTopic.skillLabel}`, 'btn', () => start(clozeTopic)));
          }
          if (q.rubric) {
            const list = el('ul');
            for (const line of q.rubric) list.append(el('li', line));
            row.append(list);
          }
          if (mark.kind === 'pending' || mark.kind === 'review') {
            status.textContent += mark.kind === 'review' ? '（人工核对）' : '';
            const input = el('input');
            input.id = `paper-review-${q.id}`;
            input.type = 'number'; input.min = '0'; input.max = String(q.points); input.step = '0.5';
            if (mark.kind === 'review') input.value = String(mark.score);
            const label = el('label', `核对第 ${q.id} 题（0–${q.points} 分）`);
            label.htmlFor = input.id;
            const message = el('p', '', 'note');
            message.setAttribute('role', 'status');
            row.append(label, input, button('确认这题得分', 'btn', () => {
              const score = input.valueAsNumber;
              if (!validScore(score, q.points)) { message.textContent = '请按本题分值范围填写。'; return; }
              const current = selected.minutes ? latest(selected).last || last : last;
              last.review = current.review = { ...current.review, [q.id]: score };
              status.textContent = (last.flags?.[q.id] ? '★ ' : '') + `第 ${q.id} 题 · ${score} / ${q.points} 分（人工核对）`;
              message.textContent = '已计入整卷。';
              save();
              update();
            }), message);
          }
          panel.append(row);
          rows.push({ question: q, row, badge });
        }
        card.append(panel);
      }
      update();
      if (fitGroups.includes(selected)) {
        const group = selected;
        card.append(button('返回卷面练习', 'btn primary', openFit),
          button(get(group).draft ? '继续这组' : '重做这组', 'btn', () => { latest(group); start(group); }));
        return;
      }
      if (inHighScore(selected)) {
        card.append(button('返回冲高分专项', 'btn primary', openHighScore));
        if (!selected.minutes) card.append(button(get(selected).draft ? '继续这组' : '重做这组（不计时）', 'btn', () => start(selected)));
        if (backToPrep) card.append(button('回备考页', 'btn', backToPrep));
        return;
      }
      if (selected.minutes) {
        card.append(button('返回模拟考', 'btn primary', openMockList), button('按卷面练', 'btn', openFit), mockReviewButton());
        appendMistakeButton();
        if (backToPrep) card.append(button('回备考页', 'btn', backToPrep));
        return;
      }
      card.append(button('返回试卷列表', 'btn', () => change('list')));
      if (backToPrep) card.append(button('回备考页', 'btn', backToPrep));
      if (forms.includes(selected)) {
        const paper = selected;
        const next = nextForm();
        if (next !== paper) card.append(button(get(next).draft ? `继续答卷（${formLabel(next)}）` : `换一套题（${formLabel(next)}）`, 'btn primary', () => start(next)));
        card.append(button(get(paper).draft ? `继续这套（${formLabel(paper)}）` : `重做本套（${formLabel(paper)}）`, 'btn', () => start(paper)));
      } else {
        const paper = selected;
        card.append(button(get(paper).draft ? '继续这组专项' : '重做这组专项', 'btn', () => start(paper)));
      }
    }
    if (timed.length) {
      window.setInterval(tickMocks, 1000);
      document.addEventListener('visibilitychange', tickMocks);
      window.addEventListener('storage', event => {
        if (event.key !== key) return;
        const records = readRecords();
        for (const paper of new Set([...timed, ...highScore])) latest(paper, records);
        tickMocks();
      });
      tickMocks();
    }
    return {
      allPapers: [...forms, ...topics, ...mocks, ...highScore], scoreQuestion, openResults, openMockList,
      leaveWorkspace, openFit,
      resetView() { view = 'list'; },
      show() { ({ list, work, confirm, result, fit: fitList, mocks: mockList, highScoreList, mockReview, mistakes: showMistakes })[view](); },
      mockButton() { return mocks.length ? button('进入模拟考', 'btn primary', openMockList) : null; },
      openHighScore,
      highScoreTimed,
      highScoreWritten,
      mistakeButton,
      nextStudy,
      diagnosticButton(compact = false) { return prepButton(window.EXAM_B || a, '原创 B 卷', compact); },
      topicButton(paper, compact = false) { return prepButton(paper, paper.title, compact); },
      startTopic(paper) { enterPaper?.(); start(paper); },
      showResults(parent) {
        const actions = (...items) => {
          const row = el('div', null, 'actions record-row');
          row.append(...items);
          parent.append(row);
        };
        const reports = [...forms, ...topics, ...mocks].filter((paper) => attempts(get(paper)).length);
        const completedTopics = highScore.filter(paper => attempts(get(paper)).length).length;
        if (completedTopics) actions(el('p', `冲高分专项已交 ${completedTopics} / ${highScore.length} 组`),
          button('查看专项成绩', 'btn', openHighScore));
        if (!reports.length && !completedTopics) parent.append(el('p', '还没有原创练习成绩。做完一组并交卷，成绩就会显示。', 'note'));
        if (reports.some(paper => paper.minutes)) actions(mockReviewButton());
        for (const paper of reports) {
          const history = attempts(get(paper));
          actions(el('p', `${paper.title}：${totalLabel(summarize(paper, history[0]))}`),
            button(`查看${paper.title}的记录（${history.length} 次）`, 'btn', () => openResults(paper)));
        }
        const archived = entries['2026'];
        if (archived && (archived.draft || attempts(archived).length)) {
          parent.append(el('p', '本机保留了旧版 2026 年答卷。可随备份导出，本版不能续答或重新评分。', 'note'));
        }
      },
    };
  }
  return { create };
})();
