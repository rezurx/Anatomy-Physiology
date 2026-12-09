// Read-aloud using the browser's built-in Web Speech API (free, works offline on most devices).
// Text is split into sentences so long sections play reliably on iOS and Chrome.

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
export const supported = !!synth && typeof SpeechSynthesisUtterance !== 'undefined';

let queue = [];
let current = null;
let paused = false;
let opts = { rate: 1, voice: '' };
let hooks = { onStart() {}, onEnd() {}, onItem() {} };

export function configure(o) { opts = { ...opts, ...o }; }
export function setHooks(h) { hooks = { ...hooks, ...h }; }

export function voices() {
  if (!supported) return [];
  return synth.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
}

// Convert lesson HTML to speakable text: drops figures and tidies abbreviations.
export function htmlToSpeech(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  div.querySelectorAll('figure, .no-speak, script, style').forEach((n) => n.remove());
  div.querySelectorAll('li').forEach((li) => li.append('. '));
  div.querySelectorAll('td, th').forEach((c) => c.append(', '));
  div.querySelectorAll('tr, p, h2, h3, h4').forEach((c) => c.append('. '));
  return tidy(div.textContent);
}

export function tidy(text) {
  return text
    .replace(/Na\+\/K\+/g, 'sodium potassium')
    .replace(/\bATP\b/g, 'A T P')
    .replace(/\bmRNA\b/g, 'messenger R N A')
    .replace(/\btRNA\b/g, 'transfer R N A')
    .replace(/\brRNA\b/g, 'ribosomal R N A')
    .replace(/\bDNA\b/g, 'D N A')
    .replace(/\bRNA\b/g, 'R N A')
    .replace(/\bER\b/g, 'E R')
    .replace(/(\d)\s?nm\b/g, '$1 nanometers')
    .replace(/(\d)\s?µm\b/g, '$1 micrometers')
    .replace(/(\d)\s?mOsm\b/g, '$1 milliosmoles')
    .replace(/\be\.g\./g, 'for example')
    .replace(/\bi\.e\./g, 'that is')
    .replace(/\s*\.\s*\.(\s*\.)*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sentences(text) {
  const parts = text.match(/[^.!?]+[.!?]+["')\]]*|\S[^.!?]*$/g) || [text];
  // Merge very short fragments so speech does not sound choppy.
  const out = [];
  for (const p of parts.map((s) => s.trim()).filter(Boolean)) {
    if (out.length && (out[out.length - 1].length < 40)) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out;
}

// items: [{ id, label, text }]
export function speak(items) {
  if (!supported) return false;
  stop(true);
  queue = items.flatMap((it) => sentences(it.text).map((s, i) => ({ ...it, s, first: i === 0 })));
  paused = false;
  hooks.onStart();
  next();
  return true;
}

function pickVoice() {
  const list = voices();
  return list.find((v) => v.name === opts.voice) || list.find((v) => v.default) || list[0] || null;
}

function next() {
  current = queue.shift();
  if (!current) { hooks.onEnd(); return; }
  if (current.first) hooks.onItem(current);
  const u = new SpeechSynthesisUtterance(current.s);
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v ? v.lang : 'en-US';
  u.rate = opts.rate;
  u.onend = () => { if (current && !paused) next(); };
  u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') next(); };
  synth.speak(u);
}

export function togglePause() {
  if (!supported) return false;
  if (paused) { paused = false; synth.resume(); if (!synth.speaking) next(); }
  else { paused = true; synth.pause(); }
  return paused;
}

export function stop(silent) {
  if (!supported) return;
  queue = [];
  current = null;
  paused = false;
  synth.cancel();
  if (!silent) hooks.onEnd();
}

export const isPaused = () => paused;
