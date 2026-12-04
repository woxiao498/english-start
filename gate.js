(() => {
  'use strict';
  const assetBase = document.currentScript.src;
  const modules = ["lesson.js","vocab.js","vocab-review.js","paper-b.js","paper-focus.js","paper-high-score-mock.js","paper-mock.js","paper-high-score-reading.js","paper-high-score-written.js","paper.js","backup.js","word-tokens.js","audio-index.js","word-audio-index.js","app.js"];
  const samplePage = new URL('personal-edition/index.html', assetBase);
  const onSample = location.pathname === samplePage.pathname || location.pathname === samplePage.pathname.replace(/index\.html$/, '');
  const storageKey = 'english-start:card:1';
  let bundle, current, dialog, pending;

  async function decrypt(card) {
    if (!/^[A-Za-z0-9_-]{43}$/.test(card)) throw new Error('format');
    const bytes = Uint8Array.from(atob(card.replace(/-/g,'+').replace(/_/g,'/')+'='), ch => ch.charCodeAt(0));
    const key = await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
    const response = await fetch(new URL('course.enc',assetBase), {credentials:'omit',redirect:'error'});
    if (!response.ok) throw new Error('payload');
    const data = new Uint8Array(await response.arrayBuffer());
    const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12)},key,data.subarray(12));
    const content = JSON.parse(new TextDecoder().decode(plain));
    if (![...modules,'sample'].every(name => typeof content[name] === 'string')) throw new Error('payload');
    return content;
  }
  function sample() {
    if (!bundle) return ask('sample');
    if (!onSample) history.pushState(null,'',samplePage);
    document.open();
    document.write(bundle.sample);
    document.close();
  }
  function startFull(target) {
    if (onSample || target === 'sample') return sample();
    current?.stop();
    for (const name of modules) {
      const script = document.createElement('script');
      script.textContent = bundle[name];
      document.head.append(script);
      script.remove();
    }
    current = window.startCourse();
    current.route(target);
  }
  function ask(target) {
    pending = target;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'card-unlock';
      dialog.setAttribute('aria-labelledby','unlock-title');
      dialog.innerHTML = '<form><h2 id="unlock-title">解锁完整课程</h2><label for="unlock-card">输入学习卡密</label><input id="unlock-card" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" required><p>本标签页刷新后可继续使用。新标签页或其他浏览器可能需要重新输入。</p><p>联系 QQ 2380407865 · 微信 woxiao_1</p><p id="unlock-status" role="status"></p><div class="actions"><button class="btn primary" type="submit">解锁并继续</button><button class="btn" type="button">返回</button></div></form>';
      document.body.append(dialog);
      const input = dialog.querySelector('input');
      const submit = dialog.querySelector('[type=submit]');
      const status = dialog.querySelector('[role=status]');
      dialog.querySelector('[type=button]').onclick = () => dialog.close();
      dialog.onclose = () => { input.value = ''; status.textContent = ''; pending = null; };
      let attempt = 0;
      dialog.addEventListener('close',() => { attempt++; submit.disabled = false; });
      dialog.querySelector('form').onsubmit = async event => {
        event.preventDefault();
        if (submit.disabled) return;
        const id = ++attempt;
        const card = input.value.trim();
        submit.disabled = true;
        status.textContent = '正在验证…';
        try {
          const content = await decrypt(card);
          if (id !== attempt || !dialog.open) return;
          bundle = content;
          try { sessionStorage.setItem(storageKey,card); } catch { /* Current page remains unlocked. */ }
        } catch (err) {
          if (id === attempt) status.textContent = ['format','OperationError'].includes(err.message) || err.name === 'OperationError'
            ? '卡密未通过验证，请检查后重试。' : '未能读取课程，请刷新或稍后重试。';
          return;
        } finally { if (id === attempt) submit.disabled = false; }
        const target = pending;
        input.value = '';
        dialog.close();
        startFull(target);
      };
    }
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('input').focus();
  }
  window.CardAccess = Object.freeze({ask,sample,assetBase,get unlocked() { return Boolean(bundle); }});
  async function boot() {
    let saved;
    try { saved = sessionStorage.getItem(storageKey); } catch { /* Optional tab memory. */ }
    if (saved) {
      try { bundle = await decrypt(saved); }
      catch { try { sessionStorage.removeItem(storageKey); } catch { /* Optional tab memory. */ } }
    }
    if (bundle) startFull();
    else if (onSample) location.replace(new URL('index.html#sample',assetBase));
    else current = window.startLockedCourse();
  }
  boot();
})();
