// Shared case-study behaviour: Telegram-style chat replay + screenshot gallery with lightbox.
// Each page defines window.CASE_STUDY = { chats, first, groups } in its own data script before this file.
(() => {
  'use strict';

  const data = window.CASE_STUDY;
  if (!data) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chats = data.chats;

  const chatEl = document.getElementById('chat');
  const descEl = document.getElementById('chat-desc');
  const playBtn = document.getElementById('play-btn');
  const statusEl = document.getElementById('phone-status');
  const phoneEl = document.getElementById('phone');
  const tabs = [...document.querySelectorAll('.tab')];
  let current = data.first;
  let runId = 0;
  let lastKb = null;

  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
  const scrollDown = () => chatEl.scrollTo({ top: chatEl.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });

  function bubble(step) {
    const li = document.createElement('li');
    li.className = 'msg msg--' + step.from;
    const main = document.createElement('p');
    main.className = 'msg__ar' + (step.mono ? ' mono' : '');
    if (step.ar) { main.dir = step.mono ? 'ltr' : 'rtl'; main.lang = 'ar'; main.textContent = step.ar; }
    else { main.dir = 'ltr'; main.textContent = step.text; }
    li.appendChild(main);
    if (step.en) {
      const en = document.createElement('p');
      en.className = 'msg__en';
      en.lang = 'en';
      en.textContent = step.en;
      li.appendChild(en);
    }
    return li;
  }

  function addNode(node) { chatEl.appendChild(node); scrollDown(); return node; }

  async function render(id, animate) {
    const my = ++runId;
    chatEl.innerHTML = '';
    lastKb = null;
    for (const step of chats[id].steps) {
      if (my !== runId) return;
      if (step.sys) {
        if (animate) await wait(500);
        const s = document.createElement('li'); s.className = 'sys'; s.textContent = step.sys; addNode(s);
        continue;
      }
      if (step.tap) {
        if (animate) await wait(900);
        if (lastKb) [...lastKb.children].forEach((b) => b.classList.toggle('tapped', b.textContent === step.tap));
        const s = document.createElement('li'); s.className = 'sys'; s.textContent = step.label; addNode(s);
        continue;
      }
      if (animate) {
        if (step.from === 'bot') {
          statusEl.textContent = 'typing…';
          const t = document.createElement('li'); t.className = 'typing'; t.setAttribute('aria-hidden', 'true');
          t.innerHTML = '<i></i><i></i><i></i>';
          addNode(t);
          await wait(Math.min(2200, 700 + (step.ar || step.text).length * 6));
          t.remove();
          statusEl.textContent = 'bot';
        } else {
          await wait(800);
        }
        if (my !== runId) return;
      }
      addNode(bubble(step));
      if (step.kb) {
        const kb = document.createElement('li');
        kb.className = 'kb' + (step.kb.length === 1 ? ' kb--one' : '');
        kb.setAttribute('aria-label', 'Buttons');
        step.kb.forEach((label) => { const b = document.createElement('span'); b.textContent = label; b.lang = 'ar'; kb.appendChild(b); });
        lastKb = addNode(kb);
      }
    }
    if (my === runId) playBtn.textContent = '↻ Replay';
  }

  function select(id, animate) {
    current = id;
    tabs.forEach((t) => {
      const on = t.dataset.chat === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) phoneEl.setAttribute('aria-labelledby', t.id);
    });
    descEl.textContent = chats[id].desc;
    playBtn.textContent = '▶ Play';
    if (animate) render(id, true);
    else { runId++; chatEl.innerHTML = ''; statusEl.textContent = 'bot'; }
  }

  if (chatEl) {
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.chat, true));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); select(next.dataset.chat, true);
      });
    });
    playBtn.addEventListener('click', () => render(current, true));

    // Show the first conversation statically, then play it once when it scrolls into view.
    select(data.first, false);
    render(data.first, false).then(() => { playBtn.textContent = '▶ Play'; });
    if ('IntersectionObserver' in window && !reduceMotion) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); render(current, true); }
      }, { threshold: 0.4 });
      io.observe(phoneEl);
    }
  }

  // Gallery: items are [file name with extension, caption]
  const galRoot = document.getElementById('gallery-groups');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  let opener = null;

  (data.groups || []).forEach((g) => {
    const wrap = document.createElement('div');
    wrap.className = 'gal-group';
    const h = document.createElement('h3'); h.textContent = g.title; wrap.appendChild(h);
    const grid = document.createElement('div'); grid.className = 'gal ' + (g.cls || '');
    g.items.forEach(([file, cap]) => {
      const fig = document.createElement('figure');
      fig.className = 'shot' + (g.chat ? ' shot--chat' : '');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Enlarge: ' + cap);
      const img = document.createElement('img');
      img.src = 'images/' + file; img.alt = cap; img.loading = 'lazy'; img.decoding = 'async';
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        opener = btn;
        lbImg.src = img.src; lbImg.alt = cap; lbCap.textContent = cap;
        if (typeof lb.showModal === 'function') lb.showModal(); else window.open(img.src, '_blank');
      });
      const fc = document.createElement('figcaption'); fc.textContent = cap;
      fig.append(btn, fc);
      grid.appendChild(fig);
    });
    wrap.appendChild(grid);
    galRoot.appendChild(wrap);
  });

  if (lb) {
    lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', () => { if (opener) opener.focus(); });
  }
})();
