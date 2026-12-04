// Generated from existing audio buttons by audio-build; no user text.
(() => {
  'use strict';
  const base = new URL('./audio/', document.currentScript.src);
  const files = new Map([["Bring a notebook.","en-8c557840a964f802.mp3"],["Bring a notebook. The school will lend you a pen.","en-3bd2973a539500fa.mp3"],["Bring a pen.","en-a4451d255a2eeb98.mp3"],["Hi, I’m Chen. What’s your name?","en-2d0ef8b73f7c36f7.mp3"],["Hi, I’m Lin.","en-f65740d5642509d1.mp3"],["I play basketball every day. I played basketball yesterday.","en-59dedafe28b804bf.mp3"],["Meet in Room 105.","en-39e94468ed4013e1.mp3"],["Meet in Room 203.","en-de920aff97fc2948.mp3"],["Meet in the computer lab.","en-10bccc911cc6bd00.mp3"],["Mei reads a book.","en-784f56893bacffd2.mp3"],["Nice to meet you, too.","en-e2489b9631535568.mp3"],["Nice to meet you.","en-39954823f73a76e3.mp3"],["Room 203","en-5bc1408ef44069b9.mp3"],["The club activity starts at 3 p.m. on Monday.","en-35f73b163796eadc.mp3"],["The meeting starts at 4 p.m. on Friday.","en-aa3df533de35a9f1.mp3"],["The meeting starts at 9 a.m. on Monday.","en-3671fe8a9c56f10c.mp3"],["The meeting starts at four p.m. Meet in Room 203. Bring a pen.","en-7af6c31426955a84.mp3"],["The room is quiet.","en-85a424662fa1f776.mp3"],["What’s your name?","en-f1308ce0cf77aa9d.mp3"],["aitch","en-0f1471cc0a0bf3c0.mp3"],["ell","en-baea96500997ff5c.mp3"],["em","en-84a47f61dd341ce7.mp3"],["en","en-dbd3a49d0d906b4e.mp3"],["eye","en-47c215b5f70eb9c9.mp3"]]);
  window.LESSON_AUDIO = Object.freeze({
    urlFor(text) {
      const file = files.get(text);
      return file ? new URL(file, base).href : null;
    },
  });
})();
