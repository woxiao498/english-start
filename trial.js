'use strict';
const card = document.querySelector('#card');
const storageKey = 'english-start.public-trial.v1';
const fresh = () => ({ step: 0, filled: 0, build: false, transfer: false, done: false });
let records = Object.create(null);
let legacy = {};
try {
  const current = localStorage.getItem(storageKey);
  if (current !== null) records = JSON.parse(current) || Object.create(null);
  else legacy = JSON.parse(localStorage.getItem('english-start:course:1'))?.lessons || {};
} catch {}
for (const lesson of trialLessons) {
  if (records[lesson.id]) {
    records[lesson.id] = Object.assign(fresh(), records[lesson.id]);
  } else if (legacy[lesson.id]?.complete === true) {
    records[lesson.id] = { ...fresh(), step: 3, done: true };
  } else {
    records[lesson.id] = fresh();
  }
}
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(records)); } catch {}
}
function add(tag, text, parent = card, cls = '') {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  parent.append(el);
  return el;
}
function button(label, act, parent = card, cls = 'btn') {
  const el = add('button', label, parent, cls);
  el.onclick = act;
  return el;
}
function listen(english, parent = card, label = '听朗读') {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  button(label, () => {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(english);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  }, parent);
}
function example(l) {
  const e = l.example;
  if (e.dialogue) {
    for (const line of e.dialogue) {
      const row = add('blockquote', '');
      add('strong', line.speaker, row);
      add('p', line.english, row).lang = 'en';
      add('p', line.chinese, row);
      listen(line.english, row);
    }
  } else {
    const phrase = add('h2', e.parts ? '' : e.english);
    phrase.lang = 'en';
    if (e.parts) e.parts.forEach((part, i) => add('span', part, phrase, i === 2 ? 'name' : ''));
    listen(e.english);
  }
  if (e.chinese) add('p', e.chinese);
  for (const m of e.meanings || []) add('p', m.english + '　' + m.chinese);
  for (const line of e.teaching) add('p', line);
  if (e.extraExample) {
    add('h3', e.extraExample.title);
    for (const pair of e.extraExample.lines) add('p', pair.join('　'));
  }
  if (l.letters) {
    const box = add('details', '');
    add('summary', '字母还不熟？', box);
    for (const letter of l.letters) {
      const label = letter.upper + ' / ' + letter.lower;
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) listen(letter.speech, box, label);
      else add('span', label + '　', box);
    }
  }
}
function render() {
  window.speechSynthesis?.cancel();
  card.replaceChildren();
  const index = trialLessons.findIndex(l => location.hash === '#lesson=' + l.id);
  if (index < 0) {
    add('h1', '十课免费体验');
    if (location.hash) add('p', '这个链接不在公开体验范围内，请从目录选择。');
    add('p', '已完成 ' + trialLessons.filter(l => records[l.id].done).length + ' / 10 课', card, 'progress');
    const list = add('nav', '', card, 'trial-list');
    for (const l of trialLessons) {
      const link = add('a', l.number + ' · ' + l.title, list, 'course-home');
      link.href = '#lesson=' + l.id;
      if (records[l.id].done) add('small', '已完成', link);
    }
    return;
  }
  const l = trialLessons[index], state = records[l.id];
  const labels = l.stepLabels || ['先看一句', '拼一句', '认一句'];
  function go(step) {
    state.step = step;
    if (step === 3) state.done = true;
    save();
    render();
    window.scrollTo(0, 0);
  }
  add('p', l.number + ' / 十课体验', card, 'tag');
  add('h1', l.title);
  add('p', l.goal, card, 'lead');
  if (state.step === 3) {
    add('h2', l.done.title);
    for (const line of [l.done.subtitle, l.done.english, l.done.practice]) add('p', line);
    listen(l.done.audio || l.done.english);
    if (index === 9 && state.done) {
      const contact = add('section', '', card, 'trial-contact');
      add('h2', '加好友获取完整版', contact);
      add('p', '收到完整版后，可从目录直接选第 11 课继续。', contact);
      add('p', 'QQ　2380407865', contact);
      add('p', '微信　woxiao_1', contact);
    }
    const actions = add('div', '', card, 'actions');
    button('重学本课', () => {
      Object.assign(state, fresh(), { done: true });
      go(0);
    }, actions);
    if (index < 9) button('下一课：' + trialLessons[index+1].title, () => {
      location.hash = 'lesson=' + trialLessons[index+1].id;
    }, actions, 'btn primary');
    return;
  }
  const stages = [l.example, l.build, l.transfer];
  const task = stages[state.step];
  add('p', (state.step + 1) + ' / 3 · ' + labels[state.step], card, 'progress');
  add('h2', task.title || labels[state.step]);
  if (state.step === 0) {
    add('p', l.scene);
    example(l);
    button(task.next || '试着拼一句', () => go(1), add('div', '', card, 'actions'), 'btn primary');
    return;
  }
  const field = state.step === 1 ? 'build' : 'transfer';
  add('p', task.prompt);
  for (const line of task.dialogueLines || (task.english ? [task.english] : [])) {
    add('blockquote', line);
  }
  if (task.guide) add('p', task.guide);
  for (const pair of task.glossary || []) add('p', pair.join('　'));
  const assembled = task.tiles && add('p', '');
  const choices = add('div', '', card, task.tiles ? 'actions' : 'options');
  const note = add('p', '');
  note.setAttribute('role', 'status');
  const nav = add('div', '', card, 'actions');
  button(task.backLabel || '上一步', () => go(state.step - 1), nav);
  const next = button(task.next || (state.step === 1 ? labels[2] : '完成本课'), () => go(state.step + 1), nav, 'btn primary');
  const success = task.success || ('拼好了！' + l.example.english);
  function update() {
    next.disabled = !state[field];
    if (state[field]) note.textContent = success;
    if (assembled) assembled.textContent = '已经拼出：' + task.order.slice(0, state.filled).map(id => task.tiles.find(t => t.id === id).text).join(' ');
  }
  for (const item of task.tiles || task.options) {
    const control = button(item.text || item.label, () => {
      if (task.tiles) {
        if (item.id !== task.order[state.filled]) {
          note.textContent = task.hints?.[state.filled] || item.hint || '想想示范里哪个词放在前面。';
          return;
        }
        state.filled++;
        control.disabled = true;
        note.textContent = item.text + ' 放好了。';
        state[field] = state.filled === task.order.length;
      } else {
        state[field] = item.id === task.answer;
        note.textContent = state[field] ? success : item.hint;
      }
      save();
      update();
    }, choices, task.tiles ? 'tile' : 'option');
    if (task.tiles) control.disabled = task.order.indexOf(item.id) < state.filled;
  }
  update();
}
window.addEventListener('hashchange', render);
render();
