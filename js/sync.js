// Keeps her progress in step across devices, with no server of our own.
// The shared copy is one file, progress.json, in a private GitHub repository. Each device holds a
// token that can only reach that repository. Setup steps are in SYNC.md.
//
// Never put a repository name or token in this file: this site and its source are public.
// They live in this device's localStorage, apart from the progress, so backups never contain them.
import * as store from './store.js';

const KEY = 'ap-tutor-sync';
const FILE = 'progress.json';
const API = 'https://api.github.com/repos/';
const PUSH_DELAY = 30 * 1000;            // group a burst of answers into one save
const MEDIA_DELAY = 5 * 60 * 1000;       // a podcast position alone is not urgent
const PULL_EVERY = 2 * 60 * 1000;        // while the app is on screen

let config = read();                     // { repo, token, last }
let status = { state: config ? 'idle' : 'off', message: '' };
let listener = () => {};

function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }
function write() {
  try { config ? localStorage.setItem(KEY, JSON.stringify(config)) : localStorage.removeItem(KEY); } catch { /* storage blocked */ }
}

export const isOn = () => !!config;
export const getStatus = () => ({ ...status, last: config?.last || 0 });
function setStatus(state, message = '', changed = false) { status = { state, message }; listener({ ...getStatus(), changed }); }

// ---- Codes that connect another device ----
export function makeCode() {
  return btoa(JSON.stringify([config.repo, config.token])).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
// Accepts the bare code or the whole link.
export function readCode(text) {
  try {
    const code = String(text).trim().split('#/connect/').pop();
    const [repo, token] = JSON.parse(atob(code.replace(/-/g, '+').replace(/_/g, '/')));
    return cleanRepo(repo) && typeof token === 'string' && token ? { repo: cleanRepo(repo), token } : null;
  } catch { return null; }
}
export function cleanRepo(text) {
  const m = String(text).trim().replace(/^https:\/\/github\.com\//i, '').replace(/(\.git)?\/*$/, '').match(/^[\w-]+\/[\w.-]+$/);
  return m ? m[0] : '';
}

// ---- GitHub ----
class SyncError extends Error { constructor(state, message) { super(message); this.state = state; } }

async function github(cfg, path, options = {}) {
  let res;
  try {
    res = await fetch(API + cfg.repo + path, {
      ...options, cache: 'no-store', referrerPolicy: 'no-referrer',
      headers: { Authorization: `Bearer ${cfg.token}`, Accept: 'application/vnd.github+json', ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
    });
  } catch { throw new SyncError('offline', 'No connection. Progress is safe here and will sync later.'); }
  if (res.status === 401) throw new SyncError('auth', 'The sync key has expired or was turned off. This device needs a new code.');
  if (res.status === 429 || (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0')) throw new SyncError('error', 'GitHub is busy. Trying again soon.');
  if (res.status === 403) throw new SyncError('auth', 'The sync key is not allowed to save. It needs "Contents: Read and write".');
  if (res.status >= 500) throw new SyncError('error', 'GitHub is having trouble. Trying again soon.');
  return res;
}

const toBase64 = (text) => { let s = ''; for (const b of new TextEncoder().encode(text)) s += String.fromCharCode(b); return btoa(s); };
const fromBase64 = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

async function pull(cfg) {
  const res = await github(cfg, `/contents/${FILE}`);
  if (res.status === 404) return { sha: undefined, doc: null }; // nothing saved yet
  if (!res.ok) throw new SyncError('error', `Could not read the shared copy (${res.status}).`);
  const file = await res.json();
  let parsed;
  try { parsed = JSON.parse(fromBase64(file.content)); } catch { /* handled below */ }
  // Never overwrite a file we cannot understand.
  if (parsed?.app !== 'ap-tutor' || !parsed.data) throw new SyncError('error', 'The shared copy could not be read, so nothing was changed.');
  return { sha: file.sha, doc: parsed.data };
}

// Returns false if another device saved in between.
async function push(cfg, doc, sha) {
  const body = JSON.stringify({ message: 'Update progress', content: toBase64(JSON.stringify({ app: 'ap-tutor', version: 1, data: doc })), sha });
  // keepalive lets a save finish while the app is closing, but browsers cap it at 64 KB.
  const res = await github(cfg, `/contents/${FILE}`, { method: 'PUT', body, keepalive: body.length < 60000 });
  if (res.status === 409 || res.status === 422) return false;
  if (res.status === 404) throw new SyncError('auth', 'The sync key cannot reach the progress repository.');
  if (!res.ok) throw new SyncError('error', `Could not save the shared copy (${res.status}).`);
  return true;
}

// Fetch, merge, and save if the shared copy is behind. Returns whether this device gained anything.
async function exchange(cfg, stillWanted) {
  let changed = false;
  for (let tries = 0; tries < 5; tries++) {
    if (tries) await new Promise((r) => setTimeout(r, 200 * tries + Math.random() * 300));
    const { sha, doc } = await pull(cfg);
    if (!stillWanted()) return changed; // disconnected or reconnected meanwhile
    const merged = store.applyRemote(doc);
    changed = changed || merged.changed;
    if (!merged.behind || await push(cfg, merged.doc, sha)) return changed;
  }
  throw new SyncError('error', 'Another device is saving. Trying again soon.');
}

// ---- Running it ----
let running = null, again = false, timer = 0, timerAt = 0, lastTry = 0;

export function syncNow() {
  if (!config) return Promise.resolve();
  if (running) { again = true; return running; }
  clearTimeout(timer); timer = 0;
  lastTry = Date.now();
  const cfg = config;
  setStatus('syncing');
  running = exchange(cfg, () => config === cfg).then(
    (changed) => { if (config === cfg) { cfg.last = Date.now(); write(); setStatus('idle', '', changed); } },
    (e) => {
      if (config !== cfg) return;
      setStatus(e.state || 'error', e.state ? e.message : 'Sync hit a problem. Trying again soon.');
    },
  ).finally(() => { running = null; if (again) { again = false; syncNow(); } });
  return running;
}

function schedule(delay) {
  if (!config) return;
  const at = Date.now() + delay;
  if (timer && timerAt <= at) return; // already due sooner
  clearTimeout(timer);
  timerAt = at;
  timer = setTimeout(() => { timer = 0; syncNow(); }, delay);
}

export function start(onUpdate) {
  listener = onUpdate;
  store.onChange((kind) => schedule(kind === 'media' ? MEDIA_DELAY : PUSH_DELAY));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (timer) syncNow(); }             // unsaved work: send it before she switches device
    else if (Date.now() - lastTry > 10000) syncNow();          // coming back: pick up the other device's work
  });
  window.addEventListener('online', () => syncNow());
  setInterval(() => { if (!document.hidden && Date.now() - lastTry > PULL_EVERY - 1000) syncNow(); }, PULL_EVERY);
  syncNow();
}

export async function connect({ repo, token }) {
  const cfg = { repo, token: token.trim(), last: 0 };
  const res = await github(cfg, '');
  if (res.status === 404) throw new Error('That key cannot see that repository. Check the name and which repository the key was given.');
  if (!res.ok) throw new Error(`GitHub answered with an error (${res.status}).`);
  if ((await res.json()).private !== true) throw new Error('That repository is public. Make it private first so progress stays private.');
  if (running) await running;
  await exchange(cfg, () => true); // proves the key can read and save before we keep it
  cfg.last = Date.now();
  config = cfg;
  write();
  setStatus('idle', '', true);
}

export function disconnect() {
  config = null;
  clearTimeout(timer); timer = 0;
  write();
  setStatus('off');
}
