// Two devices sharing a fake GitHub. Each device is its own copy of the modules with its own storage.
import assert from 'node:assert/strict';

const DAY = 86400000;
let file = null, version = 0, online = true, beforePut = null, isPrivate = true, tokenOk = true, puts = 0;
const reply = (status, body = {}) => ({ status, ok: status < 300, headers: new Headers(), json: async () => body });
globalThis.fetch = async (url, o = {}) => {
  if (!online) throw new TypeError('offline');
  assert.ok(url.startsWith('https://api.github.com/repos/jo/progress'));
  assert.equal(o.headers.Authorization, 'Bearer tok_123');
  if (!tokenOk) return reply(401);
  if (!url.includes('/contents/')) return reply(200, { private: isPrivate });
  if (o.method !== 'PUT') return file ? reply(200, { sha: `v${version}`, content: file.replace(/(.{60})/g, '$1\n') }) : reply(404);
  if (beforePut) { const f = beforePut; beforePut = null; await f(); }
  const b = JSON.parse(o.body);
  if (file ? b.sha !== `v${version}` : b.sha) return reply(409);
  file = b.content; version++; puts++;
  return reply(200);
};
const shared = () => JSON.parse(Buffer.from(file, 'base64').toString('utf8')).data;

// store.js reads localStorage as it loads, and sync.js imports './store.js', so each device is a
// separate copy of the js folder's two modules with its storage bound in.
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = mkdtempSync(join(tmpdir(), 'ap-sync-'));
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
async function device(name) {
  const mem = {};
  globalThis[`ls_${name}`] = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
  mkdirSync(join(root, name));
  for (const f of ['store.js', 'sync.js']) {
    const src = readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8');
    writeFileSync(join(root, name, f), `const localStorage = globalThis.ls_${name};\n${src}`);
  }
  const load = (f) => import(pathToFileURL(join(root, name, f)));
  return { store: await load('store.js'), sync: await load('sync.js'), mem };
}

try {
  const phone = await device('phone'), laptop = await device('laptop');
  const creds = { repo: 'jo/progress', token: 'tok_123' };
  const now = Date.now();

  // Both already have separate progress before connecting.
  phone.store.gradeCard('c1', 3, now - 2 * DAY);
  phone.store.gradeCard('both', 3, now - 5 * DAY);
  phone.store.markLesson('cells/membrane', 'completed');
  phone.store.setSetting('name', 'Mégan 🩺');
  phone.store.setSetting('theme', 'dark');
  laptop.store.gradeCard('both', 0, now - 1 * DAY); // later, and got it wrong
  laptop.store.recordAnswer('q1', false);
  laptop.store.recordQuiz('cells', 7, 10);

  isPrivate = false;
  await assert.rejects(phone.sync.connect(creds), /public/);
  assert.equal(phone.sync.isOn(), false);
  isPrivate = true;

  await phone.sync.connect(creds);
  const code = phone.sync.makeCode();
  assert.match(code, /^[\w-]+$/);
  assert.deepEqual(laptop.sync.readCode(`https://x.test/#/connect/${code}`), creds);
  assert.equal(laptop.sync.readCode('nonsense'), null);
  await laptop.sync.connect(laptop.sync.readCode(code));
  await phone.sync.syncNow();

  for (const d of [phone, laptop]) {
    assert.equal(d.store.cardState('c1').box, 2);
    assert.equal(d.store.cardState('both').box, 0, 'the later grade wins');
    assert.ok(d.store.lessonState('cells/membrane').completed);
    assert.deepEqual(d.store.missedQuestionIds(['q1']), ['q1']);
    assert.equal(d.store.quizHistory().length, 1);
    assert.equal(d.store.getSettings().name, 'Mégan 🩺');
  }
  assert.equal(laptop.store.getSettings().theme, 'auto', 'theme stays on its own device');
  assert.deepEqual(phone.store.syncDoc(), laptop.store.syncDoc());

  // Nothing new: no save.
  const before = puts;
  await phone.sync.syncNow(); await laptop.sync.syncNow();
  assert.equal(puts, before);

  // Offline work waits, then merges with what the other device did meanwhile.
  online = false;
  phone.store.recordAnswer('q2', true);
  await phone.sync.syncNow();
  assert.equal(phone.sync.getStatus().state, 'offline');
  online = true;
  laptop.store.recordAnswer('q3', true);
  await laptop.sync.syncNow();
  await phone.sync.syncNow();
  assert.ok(shared().questions.q2 && shared().questions.q3);

  // Both save at the same moment: the loser retries, nobody is overwritten.
  phone.store.recordAnswer('q4', true);
  laptop.store.recordAnswer('q5', true);
  beforePut = () => laptop.sync.syncNow();
  await phone.sync.syncNow();
  assert.ok(shared().questions.q4 && shared().questions.q5);

  // Fields from a newer app version survive.
  const d = shared(); d.studyPlan = { day: 3 };
  file = Buffer.from(JSON.stringify({ app: 'ap-tutor', version: 1, data: d })).toString('base64'); version++;
  phone.store.recordAnswer('q6', true);
  await phone.sync.syncNow();
  assert.deepEqual(shared().studyPlan, { day: 3 });

  // A podcast position: the latest wins, even when it moves back to the start.
  phone.store.setMediaPos('a.mp3', 300);
  await phone.sync.syncNow(); await laptop.sync.syncNow();
  await new Promise((r) => setTimeout(r, 5));
  laptop.store.setMediaPos('a.mp3', 0);
  await laptop.sync.syncNow(); await phone.sync.syncNow();
  assert.equal(phone.store.mediaPos('a.mp3'), 0);

  // Reset reaches the other device and does not come back; a backup loaded afterwards sticks.
  const backup = phone.store.exportData();
  assert.ok(!backup.includes('tok_123'), 'backups never contain the key');
  await new Promise((r) => setTimeout(r, 5));
  phone.store.resetAll();
  await phone.sync.syncNow(); await laptop.sync.syncNow(); await phone.sync.syncNow();
  for (const x of [phone, laptop]) {
    assert.equal(x.store.cardState('c1'), undefined);
    assert.equal(x.store.questionState('q1'), undefined);
    assert.equal(x.store.quizHistory().length, 0);
    assert.equal(x.store.getSettings().name, 'Mégan 🩺');
  }
  laptop.store.importData(backup);
  await laptop.sync.syncNow(); await phone.sync.syncNow();
  assert.equal(phone.store.cardState('c1').box, 2);

  // A file we cannot read is never overwritten.
  const good = file;
  file = Buffer.from('oops').toString('base64');
  phone.store.recordAnswer('q7', true);
  await phone.sync.syncNow();
  assert.equal(phone.sync.getStatus().state, 'error');
  assert.equal(file, Buffer.from('oops').toString('base64'));
  file = good;

  // A key that was turned off is reported, and progress stays.
  tokenOk = false;
  await phone.sync.syncNow();
  assert.equal(phone.sync.getStatus().state, 'auth');
  assert.ok(phone.store.questionState('q7'));
  phone.sync.disconnect();
  assert.equal(phone.mem['ap-tutor-sync'], undefined);

  console.log('✔ Sync tests passed');
} finally {
  rmSync(root, { recursive: true, force: true });
}
