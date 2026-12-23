// Local progress and settings. Everything is stored on this device in localStorage.
// Export/import moves progress by file. js/sync.js keeps devices in step using syncDoc/applyRemote below.

const KEY = 'ap-tutor-v1';
const DAY = 24 * 60 * 60 * 1000;

// Leitner-style spaced repetition: box n means "next review in INTERVALS[n] days".
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60];

const defaults = () => ({
  settings: { depth: 3, theme: 'auto', fontScale: 1, rate: 1, voice: '', name: 'Megan', breaks: true },
  cards: {},      // cardId -> { box, due, seen, lapses }
  questions: {},  // questionId -> { right, wrong, last, lastCorrect }
  lessons: {},    // lessonId -> { opened, completed }
  quizzes: [],    // [{ at, scope, score, total }]
  media: {},      // audio src -> seconds into it, so podcasts pick up where she stopped
  mediaAt: {},    // audio src -> when that position was saved
  settingsAt: {}, // setting -> when it was last changed
  resetAt: 0,     // last "Reset progress"; anything older is dropped when devices merge
  restoredAt: 0,  // last "Load backup"; cancels an earlier reset so the backup is kept
});

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw) return defaults();
    const d = defaults();
    return { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
  } catch {
    return defaults();
  }
}

// kind 'media' is a podcast position, which changes constantly while playing.
function save(kind = 'progress') {
  persist();
  listeners.forEach((fn) => fn(kind));
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

const listeners = new Set();
export const onChange = (fn) => listeners.add(fn);

export const getSettings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; state.settingsAt[k] = Date.now(); save(); }

// ---- Lessons ----
export function markLesson(id, field) {
  const l = state.lessons[id] || (state.lessons[id] = {});
  if (!l[field]) { l[field] = Date.now(); save(); }
}
export const lessonState = (id) => state.lessons[id] || {};

// ---- Podcast position ----
export const mediaPos = (src) => state.media[src] || 0;
export function setMediaPos(src, t) { if (mediaPos(src) !== t) { state.media[src] = t; state.mediaAt[src] = Date.now(); save('media'); } }

// ---- Flashcards ----
export function cardState(id) { return state.cards[id]; }

export function gradeCard(id, grade, now = Date.now()) {
  // grade: 0 again, 1 hard, 2 good, 3 easy
  const c = state.cards[id] || { box: 0, due: now, seen: 0, lapses: 0 };
  if (grade === 0) { c.box = 0; c.lapses++; }
  else if (grade === 1) { c.box = Math.max(1, c.box); }
  else if (grade === 2) { c.box = Math.min(c.box + 1, INTERVALS.length - 1); }
  else { c.box = Math.min(c.box + 2, INTERVALS.length - 1); }
  c.seen++;
  // "Again" comes back in 10 minutes in the same session.
  c.due = grade === 0 ? now + 10 * 60 * 1000 : now + INTERVALS[c.box] * DAY;
  state.cards[id] = c;
  save();
  return c;
}

export function dueCards(allIds, now = Date.now()) {
  return allIds.filter((id) => state.cards[id] && state.cards[id].due <= now);
}
export function newCards(allIds) { return allIds.filter((id) => !state.cards[id]); }

// ---- Quiz questions ----
export function recordAnswer(id, correct) {
  const q = state.questions[id] || { right: 0, wrong: 0 };
  correct ? q.right++ : q.wrong++;
  q.last = Date.now();
  q.lastCorrect = correct;
  state.questions[id] = q;
  save();
}
export const questionState = (id) => state.questions[id];

export function recordQuiz(scope, score, total) {
  state.quizzes.push({ at: Date.now(), scope, score, total });
  state.quizzes = state.quizzes.slice(-MAX_QUIZZES);
  save();
}
export const quizHistory = () => state.quizzes;

// Questions answered wrong last time are "missed" and come back in review.
export function missedQuestionIds(allIds) {
  return allIds.filter((id) => state.questions[id] && state.questions[id].lastCorrect === false);
}

// Mastery for a set of question ids and card ids, 0..1.
export function mastery(questionIds, cardIds) {
  let pts = 0, max = 0;
  for (const id of questionIds) {
    max += 1;
    const q = state.questions[id];
    if (q) pts += q.lastCorrect ? 1 : 0.25 * Math.min(q.right, 2);
  }
  for (const id of cardIds) {
    max += 1;
    const c = state.cards[id];
    if (c) pts += Math.min(c.box / 3, 1);
  }
  return max ? pts / max : 0;
}

// ---- Backup ----
export const exportData = () => JSON.stringify({ app: 'ap-tutor', version: 1, exported: new Date().toISOString(), data: state }, null, 2);
export function importData(text) {
  const parsed = JSON.parse(text);
  if (parsed.app !== 'ap-tutor' || !parsed.data) throw new Error('Not an A&P Tutor backup file.');
  const d = defaults();
  const resetAt = Math.max(state.resetAt, parsed.data.resetAt || 0);
  state = { ...d, ...parsed.data, settings: { ...d.settings, ...(parsed.data.settings || {}) }, resetAt, restoredAt: Date.now() };
  save();
}
export function resetAll() {
  const { settings, settingsAt, restoredAt } = state;
  // Always later than a restore, even within the same millisecond.
  state = { ...defaults(), settings, settingsAt, restoredAt, resetAt: Math.max(Date.now(), restoredAt + 1) };
  save();
}

// ---- Merging two devices ----
// The merge works record by record, so studying on two devices (even offline) never loses either
// side: the most recent answer or card grade wins, and finished lessons and quiz results add up.
// A new kind of progress added to the state must be added to syncDoc and mergeDocs to be synced.

// Theme, text size, voice and reading speed suit one device, so they stay there.
const SYNCED_SETTINGS = ['depth', 'name', 'breaks', 'spicy', 'textbook', 'podRate'];
const MAX_QUIZZES = 200;

export function syncDoc() {
  const settings = {}, settingsAt = {};
  for (const k of SYNCED_SETTINGS) {
    if (state.settings[k] !== undefined) settings[k] = state.settings[k];
    if (state.settingsAt[k]) settingsAt[k] = state.settingsAt[k];
  }
  const { cards, questions, lessons, quizzes, media, mediaAt, resetAt, restoredAt } = state;
  return structuredClone({ cards, questions, lessons, quizzes, media, mediaAt, settings, settingsAt, resetAt, restoredAt });
}

// When a card was last graded, worked out from its due date (see gradeCard), so progress saved
// before syncing existed merges correctly too.
const gradedAt = (c) => c.due - (c.box ? INTERVALS[c.box] * DAY : 10 * 60 * 1000);

// Combine two maps of records. On a tie the second one (remote) wins.
function mergeMap(a = {}, b = {}, time, combine) {
  const out = { ...a };
  for (const [id, y] of Object.entries(b)) {
    const x = a[id];
    out[id] = x === undefined ? y : combine(x, y, time(x, id) > time(y, id) ? x : y);
  }
  return out;
}

export function mergeDocs(local, remote) {
  const resetAt = Math.max(local.resetAt || 0, remote.resetAt || 0);
  const restoredAt = Math.max(local.restoredAt || 0, remote.restoredAt || 0);
  const cut = resetAt > restoredAt ? resetAt : 0;
  const since = (map, time) => (cut ? Object.fromEntries(Object.entries(map).filter(([id, v]) => time(v, id) > cut)) : map);

  const cards = mergeMap(local.cards, remote.cards, gradedAt, (x, y, newest) => ({ ...newest, seen: Math.max(x.seen, y.seen), lapses: Math.max(x.lapses, y.lapses) }));
  const questions = mergeMap(local.questions, remote.questions, (q) => q.last || 0, (x, y, newest) => ({ ...newest, right: Math.max(x.right, y.right), wrong: Math.max(x.wrong, y.wrong) }));

  const lessons = {};
  for (const src of [local.lessons || {}, remote.lessons || {}]) {
    for (const [id, l] of Object.entries(src)) {
      for (const [field, at] of Object.entries(l)) {
        if (at <= cut) continue;
        const m = lessons[id] || (lessons[id] = {});
        m[field] = m[field] ? Math.min(m[field], at) : at;
      }
    }
  }

  const byKey = new Map([...(local.quizzes || []), ...(remote.quizzes || [])].filter((q) => q.at > cut).map((q) => [`${q.at}|${q.scope}`, q]));
  const quizzes = [...byKey.entries()].sort(([a, x], [b, y]) => x.at - y.at || (a < b ? -1 : 1)).map(([, q]) => q).slice(-MAX_QUIZZES);

  const at = (doc, src) => doc.mediaAt?.[src] || 0;
  const media = {}, mediaAt = {};
  for (const src of new Set([...Object.keys(local.media || {}), ...Object.keys(remote.media || {})])) {
    const from = remote.media?.[src] === undefined || at(local, src) > at(remote, src) ? local : remote;
    if (cut && at(from, src) <= cut) continue;
    media[src] = from.media[src];
    if (at(from, src)) mediaAt[src] = at(from, src);
  }

  const base = defaults().settings;
  const settings = {}, settingsAt = {};
  for (const k of SYNCED_SETTINGS) {
    const x = local.settings?.[k], y = remote.settings?.[k];
    const tx = local.settingsAt?.[k] || 0, ty = remote.settingsAt?.[k] || 0;
    // Neither dated: keep whichever one she actually changed from the default.
    const useLocal = y === undefined || tx > ty || (tx === ty && x !== undefined && y === base[k]);
    const v = useLocal ? x : y;
    if (v !== undefined) settings[k] = v;
    if (Math.max(tx, ty)) settingsAt[k] = Math.max(tx, ty);
  }

  // Keep fields written by a newer version of the app that this one does not know about.
  return { ...remote, cards: since(cards, gradedAt), questions: since(questions, (q) => q.last || 0), lessons, quizzes, media, mediaAt, settings, settingsAt, resetAt, restoredAt };
}

// Compare by content, whatever order the keys are in.
const canonical = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x));

// Merge a copy from another device into this one. Does not notify onChange, so it cannot loop.
// Returns the merged copy, whether this device gained anything, and whether the remote copy is behind.
export function applyRemote(remote) {
  const local = syncDoc();
  const doc = mergeDocs(local, remote || {});
  const known = Object.fromEntries(Object.keys(local).map((k) => [k, doc[k]]));
  const changed = canonical(known) !== canonical(local);
  if (changed) {
    const copy = structuredClone(known);
    state = { ...state, ...copy, settings: { ...state.settings, ...copy.settings }, settingsAt: { ...state.settingsAt, ...copy.settingsAt } };
    persist();
  }
  return { doc, changed, behind: !remote || canonical(doc) !== canonical(remote) };
}

// For tests.
export const _reset = () => { state = defaults(); };
