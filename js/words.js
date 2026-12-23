// Word lessons and the Word Map: the parts of the Word Parts area that teach.
// (Flashcards, Decode It, Build It and the slide viewer live in app.js.)
import * as store from './store.js';
import { partByForm, wordsWith } from '../content/wordparts.js';
import { WORD_LESSONS } from '../content/wordlessons.js';
import { WORD_MAP, mapBranches } from '../content/wordmap.js';

const PASS = 4; // right answers out of 5 that complete a lesson

export function createWordViews({ main, esc, sayBtn, shuffle, toast }) {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const isDone = (l) => !!store.lessonState(l.key).completed;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const fixHTML = (text) => `<div class="box fix"><b>✏️ Fix:</b> ${esc(text)}</div>`;

  // ---------- A word part, opened up: meaning, examples, link to its lesson ----------
  const lessonOfForm = (form) => WORD_LESSONS.find((l) => l.parts.some((p) => p.form === form));
  function partDetailHTML(forms, { link = true } = {}) {
    return forms.map((f) => {
      const p = partByForm[f];
      const ex = wordsWith(f).slice(0, 3);
      const l = link && lessonOfForm(f);
      return `<div class="part-detail">
        <p><b class="part-form">${esc(p.form)}</b> means <b>${esc(p.meaning)}</b></p>
        <ul>${ex.map((w) => `<li><span class="part-split">${w.pieces.map((pc, i) => (w.forms[i] === f ? `<mark>${esc(pc)}</mark>` : esc(pc))).join('<i>·</i>')}</span> ${sayBtn(w.word)}<br><span class="small muted">${esc(w.meaning)}</span></li>`).join('')}</ul>
        ${l ? `<p class="small"><a href="#/wordparts/lesson/${l.n}">Lesson ${l.n}: ${esc(l.title)}</a></p>` : ''}</div>`;
    }).join('');
  }

  // ---------- Lesson list for the Word Parts home ----------
  function lessonListHTML() {
    const done = WORD_LESSONS.filter(isDone).length;
    const next = WORD_LESSONS.find((l) => !isDone(l));
    return `
      <h2 id="word-lessons">Lessons</h2>
      <p class="small muted">${done} of ${WORD_LESSONS.length} done. Each one has a comic, a podcast, a cheat sheet and a quick check. Start at the top, or jump to the system you are studying.</p>
      <div class="meter"><i style="width:${Math.round((done / WORD_LESSONS.length) * 100)}%"></i></div>
      ${next ? `<p><a class="btn primary" href="#/wordparts/lesson/${next.n}">${done || store.lessonState(next.key).opened ? 'Continue' : 'Start'}: ${esc(next.title)}</a></p>` : '<p class="result-good">All 17 lessons done. You can read almost any medical word now.</p>'}
      <div class="word-lessons">${WORD_LESSONS.map((l) => `
        <a class="word-lesson ${isDone(l) ? 'done' : ''}" href="#/wordparts/lesson/${l.n}">
          <img src="${l.comic.pages[0].src}" alt="" loading="lazy" decoding="async" width="160" height="90">
          <span><b>${l.n}. ${esc(l.title)}</b><span class="small muted">${esc(l.goal)}</span></span>
          <span class="wl-state" aria-label="${isDone(l) ? 'Done' : ''}">${isDone(l) ? '✓' : l.icon}</span></a>`).join('')}</div>`;
  }

  // ---------- Podcast player: speed, skip, chapters, and it remembers her place ----------
  let playing = null; // the audio or video on the current page
  const stopMedia = () => { if (playing) { savePos(playing); playing.pause(); playing = null; } };
  window.addEventListener('hashchange', stopMedia);
  window.addEventListener('pagehide', () => playing && savePos(playing));
  function savePos(el) {
    if (!el.dataset.media || !el.duration) return;
    const near = el.duration - el.currentTime < 20;
    store.setMediaPos(el.dataset.media, near ? 0 : Math.floor(el.currentTime));
  }

  function audioHTML(l) {
    const a = l.audio;
    const pos = store.mediaPos(a.src);
    return `<section class="card" id="wl-listen">
      <h2>🎧 Listen</h2>
      <p class="small muted">${a.minutes} minutes, two hosts. ${pos ? `You stopped at <b>${fmt(pos)}</b>.` : 'Good for the car or the gym.'} After you play it once it is saved on this device for offline.</p>
      <audio id="wl-audio" controls preload="none" src="${a.src}" data-media="${a.src}"></audio>
      <div class="row audio-tools">
        <button class="btn small" data-skip="-15" aria-label="Back 15 seconds">↺ 15s</button>
        <button class="btn small" data-skip="30" aria-label="Forward 30 seconds">30s ↻</button>
        <label class="small">Speed <select id="wl-rate" aria-label="Playback speed">${[0.8, 1, 1.25, 1.5, 1.75, 2].map((r) => `<option value="${r}" ${r === (store.getSettings().podRate || 1) ? 'selected' : ''}>${r}x</option>`).join('')}</select></label>
      </div>
      <details><summary><b>Jump to a topic</b></summary><div class="chapters">${a.chapters.map(([t, title]) => `<button class="chapter" data-seek="${t}"><span class="muted">${fmt(t)}</span> ${esc(title)}</button>`).join('')}</div></details>
      ${a.fix.map(fixHTML).join('')}
    </section>`;
  }

  function wireAudio(l) {
    const el = $('#wl-audio');
    const start = store.mediaPos(l.audio.src);
    let pending = start || null; // where to jump once the file knows its length
    const applyPending = () => { if (pending !== null && el.readyState >= 1) { el.currentTime = pending; pending = null; } };
    const seek = (t) => { pending = Math.max(0, t); applyPending(); el.play().catch(() => toast('Could not play. Check your connection and try again.')); };
    el.addEventListener('loadedmetadata', () => { applyPending(); el.playbackRate = Number($('#wl-rate')?.value || 1); });
    el.addEventListener('play', () => {
      if (playing && playing !== el) playing.pause();
      playing = el;
      el.playbackRate = Number($('#wl-rate')?.value || 1);
      if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: l.title, artist: 'A&P Tutor word lessons', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    });
    el.addEventListener('pause', () => savePos(el));
    let last = 0;
    el.addEventListener('timeupdate', () => { if (Math.abs(el.currentTime - last) > 10) { last = el.currentTime; savePos(el); } });
    $$('[data-skip]').forEach((b) => (b.onclick = () => seek((pending ?? el.currentTime) + Number(b.dataset.skip))));
    $$('[data-seek]').forEach((b) => (b.onclick = () => seek(Number(b.dataset.seek))));
    $('#wl-rate').onchange = (e) => { store.setSetting('podRate', Number(e.target.value)); el.playbackRate = Number(e.target.value); };
  }

  // ---------- Comic: swipe through pages, tap one to read it big ----------
  function comicHTML(l) {
    return `<section class="card" id="wl-comic">
      <h2>💬 Read the comic</h2>
      <p class="small muted">Swipe for the next page. Tap a page to make it big.</p>
      <div class="comic" id="comic" tabindex="0" aria-label="Comic pages">${l.comic.pages.map((p) => `
        <figure><button class="comic-page" data-page="${p.n}" aria-label="Page ${p.n}, ${esc(p.title)}. Open full screen"><img src="${p.src}" alt="Comic page ${p.n}: ${esc(p.title)}" loading="${p.n === 1 ? 'eager' : 'lazy'}" decoding="async" width="1600" height="900"></button>
        <figcaption>${p.n} of ${l.comic.pages.length}. ${esc(p.title)}</figcaption></figure>`).join('')}</div>
      <div class="row comic-nav"><button class="btn small" id="cm-prev">← Back</button><span class="small muted" id="cm-n">1 of ${l.comic.pages.length}</span><button class="btn small primary" id="cm-next">Next →</button></div>
      <div id="cm-fix" aria-live="polite"></div>
    </section>`;
  }

  function wireComic(l) {
    const strip = $('#comic');
    const pages = l.comic.pages;
    let i = 0;
    const show = () => { $('#cm-n').textContent = `${i + 1} of ${pages.length}`; $('#cm-prev').disabled = i === 0; $('#cm-next').disabled = i === pages.length - 1; $('#cm-fix').innerHTML = pages[i].fix ? fixHTML(pages[i].fix) : ''; };
    const go = (k) => { i = Math.min(Math.max(k, 0), pages.length - 1); strip.scrollTo({ left: i * strip.clientWidth, behavior: 'smooth' }); show(); };
    let settle;
    strip.addEventListener('scroll', () => { clearTimeout(settle); settle = setTimeout(() => { i = Math.round(strip.scrollLeft / strip.clientWidth); show(); }, 120); }, { passive: true });
    strip.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } });
    $('#cm-prev').onclick = () => go(i - 1);
    $('#cm-next').onclick = () => go(i + 1);
    strip.addEventListener('click', (e) => { const b = e.target.closest('[data-page]'); if (b) openBig(pages, Number(b.dataset.page) - 1, go, b); });
    show();
  }

  function openBig(pages, start, onClose, opener) {
    let i = start;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Comic, full screen');
    const draw = () => {
      const p = pages[i];
      box.innerHTML = `<div class="lb-scroll"><img src="${p.src}" alt="Comic page ${p.n}: ${esc(p.title)}"></div>
        ${p.fix ? `<div class="lb-fix">✏️ ${esc(p.fix)}</div>` : ''}
        <div class="lb-bar"><button class="btn small" data-lb="prev" ${i === 0 ? 'disabled' : ''}>← Back</button><span class="small">${i + 1} of ${pages.length}</span>
        <button class="btn small" data-lb="next" ${i === pages.length - 1 ? 'disabled' : ''}>Next →</button><button class="btn small" data-lb="close">✕ Close</button></div>`;
      box.querySelector('[data-lb="close"]').focus();
    };
    const close = () => { document.removeEventListener('keydown', keys); window.removeEventListener('hashchange', close); document.body.classList.remove('no-scroll'); box.remove(); if (opener?.isConnected) { onClose(i); opener.focus({ preventScroll: true }); } };
    const step = (d) => { const k = i + d; if (k >= 0 && k < pages.length) { i = k; draw(); } };
    const keys = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') { // keep focus inside the dialog
        const f = $$('button:not(:disabled)', box);
        const at = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-lb]'); if (b) ({ prev: () => step(-1), next: () => step(1), close })[b.dataset.lb](); });
    document.addEventListener('keydown', keys);
    window.addEventListener('hashchange', close);
    document.body.classList.add('no-scroll');
    document.body.append(box);
    draw();
  }

  // ---------- Quick check ----------
  function wireCheck(l) {
    const box = $('#wl-check');
    let qs, i, score, picked;
    const start = () => { qs = shuffle(l.check).map(([stem, answer, wrong, why]) => ({ stem, answer, why, choices: shuffle([answer, ...wrong]) })); i = 0; score = 0; picked = null; draw(); };
    const draw = () => {
      if (i >= qs.length) {
        const ok = score >= PASS;
        if (ok) store.markLesson(l.key, 'completed');
        const next = WORD_LESSONS[l.n + 1];
        box.innerHTML = `<p class="${ok ? 'result-good' : 'result-bad'}">${score} of ${qs.length}. ${ok ? 'Lesson done!' : `You need ${PASS} to finish this lesson.`}</p>
          <p class="muted">${ok ? 'Nice work. Practice these parts as flashcards to make them stick.' : 'Look over the cheat sheet, then try again.'}</p>
          <div class="row"><button class="btn ${ok ? '' : 'primary'}" id="ck-again">Try again</button>${ok && next ? `<a class="btn primary" href="#/wordparts/lesson/${next.n}">Next: ${esc(next.title)}</a>` : ''}</div>`;
        $('#ck-again').onclick = start;
        return;
      }
      const q = qs[i];
      box.innerHTML = `<p class="small muted">Question ${i + 1} of ${qs.length}</p><p class="q-stem">${esc(q.stem)}</p>
        <ul class="choices">${q.choices.map((c, k) => `<li><button class="choice ${picked === null ? '' : c === q.answer ? 'correct' : k === picked ? 'wrong' : ''}" data-c="${k}" ${picked === null ? '' : 'disabled'}><span>${esc(c)}</span></button></li>`).join('')}</ul>
        ${picked === null ? '' : `<div class="explain" role="status"><b>${q.choices[picked] === q.answer ? 'Correct.' : `Not quite. It is ${esc(q.answer)}.`}</b> ${esc(q.why)}</div><p><button class="btn primary" id="ck-next">${i + 1 < qs.length ? 'Next question' : 'See my score'}</button></p>`}`;
      $$('[data-c]', box).forEach((b) => (b.onclick = () => { picked = Number(b.dataset.c); if (q.choices[picked] === q.answer) score++; draw(); $('#ck-next').focus({ preventScroll: true }); }));
      if ($('#ck-next')) $('#ck-next').onclick = () => { i++; picked = null; draw(); };
    };
    start();
  }

  // ---------- Lesson page ----------
  function viewWordLesson(n) {
    const l = WORD_LESSONS[Number(n)];
    if (!l) return (main.innerHTML = '<p>Lesson not found. <a href="#/wordparts">Word Parts</a></p>');
    store.markLesson(l.key, 'opened');
    const prev = WORD_LESSONS[l.n - 1], next = WORD_LESSONS[l.n + 1];
    main.innerHTML = `
      <p class="crumbs"><a href="#/wordparts">Word Parts</a> / Lesson ${l.n}${isDone(l) ? ' · ✓ done' : ''}</p>
      <h1>${l.icon} ${esc(l.title)}</h1>
      <p>${esc(l.goal)}</p>
      ${comicHTML(l)}
      ${audioHTML(l)}
      ${l.video ? `<section class="card"><h2>🎬 Watch</h2><p class="small muted">${esc(l.video.title)}, ${esc(l.video.length)}. Sound on.</p>
        <video class="wl-video" controls playsinline preload="none" poster="${l.video.poster}" src="${l.video.src}"></video>${l.video.fix.map(fixHTML).join('')}</section>` : ''}
      <section class="card"><h2>📋 Cheat sheet</h2><ul class="cheat">${l.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>
      ${l.parts.length ? `<section class="card"><h2>🧩 Word parts in this lesson</h2>
        <p class="small muted">Tap one to see it in real words.</p>
        <div class="chips" id="wl-parts">${l.parts.map((p) => `<button class="chip" data-form="${esc(p.form)}" aria-expanded="false"><b>${esc(p.form)}</b> ${esc(p.meaning)}</button>`).join('')}</div>
        <div id="wl-part" class="part-box" aria-live="polite" hidden></div>
        <div class="row"><a class="btn" href="#/cards/wp-lesson-${l.n}">🃏 Flashcards (${l.parts.length})</a>
        <a class="btn" href="#/wordparts/decode/${l.n}">🔍 Decode It</a><a class="btn" href="#/wordparts/build/${l.n}">🧱 Build It</a></div></section>` : ''}
      ${l.slides.length ? `<section class="card"><h2>🖼️ Pictures</h2><div class="slide-thumbs">${l.slides.map((s) => `<a href="#/wordparts/slides/${s.n}"><img src="${s.src}" alt="" loading="lazy" decoding="async" width="320" height="180"><span class="small">${esc(s.title)}</span></a>`).join('')}</div></section>` : ''}
      <section class="card"><h2>✅ Quick check</h2><div id="wl-check"></div></section>
      <div class="row lesson-nav">${prev ? `<a class="btn" href="#/wordparts/lesson/${prev.n}">← ${esc(prev.title)}</a>` : ''}${next ? `<a class="btn" href="#/wordparts/lesson/${next.n}">${esc(next.title)} →</a>` : '<a class="btn" href="#/wordparts">Word Parts</a>'}</div>`;
    wireComic(l);
    wireAudio(l);
    wireCheck(l);
    const v = $('.wl-video');
    if (v) v.addEventListener('play', () => { if (playing && playing !== v) playing.pause(); playing = v; });
    if ($('#wl-parts')) $('#wl-parts').onclick = (e) => {
      const b = e.target.closest('[data-form]');
      if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true';
      $$('#wl-parts .chip').forEach((c) => c.setAttribute('aria-expanded', 'false'));
      const box = $('#wl-part');
      box.hidden = open;
      if (!open) { b.setAttribute('aria-expanded', 'true'); box.innerHTML = partDetailHTML([b.dataset.form], { link: false }); box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    };
  }

  // ---------- Word Map ----------
  let map = { open: new Set(['0']), hide: false, q: '' };
  function viewWordMap() {
    const leafText = ([forms, meaning]) => `${(forms || []).join(' ')} ${meaning}`.toLowerCase();
    const leafHTML = (item, id) => {
      const [forms, meaning] = item;
      if (!forms) return `<li class="leaf"><span class="node fact">${esc(meaning)}</span></li>`;
      return `<li class="leaf"><button class="node leaf-btn" data-leaf="${id}" aria-expanded="false"><b>${esc(forms.join(', '))}</b><span class="leaf-mean"> ${esc(meaning)}</span></button><div class="leaf-more" hidden></div></li>`;
    };
    const tree = () => {
      const q = map.q.trim().toLowerCase().replace(/^-|-$/g, '');
      let hits = 0;
      const html = WORD_MAP.children.map((b, bi) => {
        const groups = b.children.map((g, gi) => {
          const items = g.items.map((it, ii) => [it, `${bi}.${gi}.${ii}`]).filter(([it]) => !q || leafText(it).includes(q));
          if (q && !items.length) return '';
          hits += items.length;
          const id = `${bi}.${gi}`;
          const open = !!q || map.open.has(id);
          return `<li><div class="node-row"><button class="node group" data-node="${id}" aria-expanded="${open}">${esc(g.title)} <span class="count">${items.length}</span></button><a class="small" href="#/wordparts/lesson/${g.lesson}">Lesson ${g.lesson}</a></div>
            ${open ? `<ul>${items.map(([it, lid]) => leafHTML(it, lid)).join('')}</ul>` : ''}</li>`;
        }).join('');
        if (q && !groups) return '';
        const open = !!q || map.open.has(String(bi));
        return `<li><button class="node branch b${bi}" data-node="${bi}" aria-expanded="${open}">${b.icon} ${esc(b.title)}</button>${open ? `<ul>${groups}</ul>` : ''}</li>`;
      }).join('');
      $('#map-tree').innerHTML = html ? `<ul class="map ${map.hide ? 'hide' : ''}"><li><span class="node root">${esc(WORD_MAP.title)}</span><ul>${html}</ul></li></ul>` : '<p class="muted">No word part matches that. Try a shorter piece, like "cardi".</p>';
      $('#map-hits').textContent = q ? `${hits} match${hits === 1 ? '' : 'es'}` : '';
    };
    main.innerHTML = `
      <p class="crumbs"><a href="#/wordparts">Word Parts</a> / Word Map</p>
      <h1>🗺️ Word Map</h1>
      <p>All 17 lessons on one map. Tap a branch to open it, then tap a word part to see it in real words.</p>
      <div class="card map-tools">
        <input type="search" id="map-q" placeholder="Find a word part or a meaning" aria-label="Find a word part or a meaning" value="${esc(map.q)}">
        <div class="row"><button class="btn small" id="map-all">Open all</button><button class="btn small" id="map-none">Close all</button>
        <button class="btn small ${map.hide ? 'primary' : ''}" id="map-hide" aria-pressed="${map.hide}">🙈 Quiz me: hide meanings</button><span class="small muted" id="map-hits" role="status"></span></div>
      </div>
      <div id="map-tree"></div>`;
    tree();
    $('#map-q').oninput = (e) => { map.q = e.target.value; tree(); };
    $('#map-all').onclick = () => { WORD_MAP.children.forEach((b, bi) => { map.open.add(String(bi)); b.children.forEach((_, gi) => map.open.add(`${bi}.${gi}`)); }); tree(); };
    $('#map-none').onclick = () => { map.open.clear(); tree(); };
    $('#map-hide').onclick = (e) => { map.hide = !map.hide; e.target.classList.toggle('primary', map.hide); e.target.setAttribute('aria-pressed', map.hide); tree(); };
    $('#map-tree').onclick = (e) => {
      const node = e.target.closest('[data-node]');
      if (node) {
        if (map.q.trim()) return; // while searching, every match stays open
        const id = node.dataset.node;
        map.open.has(id) ? map.open.delete(id) : map.open.add(id);
        tree();
        $(`[data-node="${id}"]`).focus({ preventScroll: true });
        return;
      }
      const leaf = e.target.closest('[data-leaf]');
      if (!leaf) return;
      const more = leaf.nextElementSibling;
      const open = leaf.getAttribute('aria-expanded') === 'true';
      leaf.setAttribute('aria-expanded', String(!open));
      more.hidden = open;
      if (!open && !more.innerHTML) { const [bi, gi, ii] = leaf.dataset.leaf.split('.').map(Number); more.innerHTML = partDetailHTML(WORD_MAP.children[bi].children[gi].items[ii][0], { link: false }); }
    };
  }

  return { viewWordLesson, viewWordMap, lessonListHTML, mapSize: mapBranches().length };
}
