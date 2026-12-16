// Validates every content unit: structure, five depth levels, question answers, ids, and style rules.
import { COURSES } from '../js/catalog.js';
import { FIGURES } from '../content/figures.js';

let errors = 0;
const fail = (msg) => { errors++; console.error('✘ ' + msg); };
const EM_DASH = /\u2014/; // project style: no em dashes

function checkText(where, s) {
  if (typeof s !== 'string' || !s.trim()) fail(`${where}: empty text`);
  else if (EM_DASH.test(s)) fail(`${where}: contains an em dash`);
}

let units = 0, sections = 0, cards = 0, questions = 0, terms = 0;
for (const course of COURSES) {
  for (const unit of course.units) {
    const d = unit.data;
    if (!d) continue;
    units++;
    const lessonIds = new Set();
    const sectionIds = new Set();
    for (const l of d.lessons) {
      if (lessonIds.has(l.id)) fail(`${unit.id}: duplicate lesson id ${l.id}`);
      lessonIds.add(l.id);
      checkText(`${l.id} title`, l.title);
      checkText(`${l.id} summary`, l.summary);
      if (!l.objectives?.length) fail(`${l.id}: no objectives`);
      for (const s of l.sections) {
        sections++;
        if (sectionIds.has(s.id)) fail(`${unit.id}: duplicate section id ${s.id}`);
        sectionIds.add(s.id);
        if (!Array.isArray(s.levels) || s.levels.length !== 5) fail(`${l.id}/${s.id}: needs exactly 5 levels`);
        s.levels.forEach((t, i) => checkText(`${l.id}/${s.id} level ${i + 1}`, t));
        if (s.clinical) checkText(`${s.id} clinical`, s.clinical);
        if (s.remember) checkText(`${s.id} remember`, s.remember);
        if (s.figure && !FIGURES[s.figure]) fail(`${s.id}: unknown figure ${s.figure}`);
      }
      for (const c of l.flashcards || []) {
        cards++;
        checkText(`${l.id} card front`, c.front);
        checkText(`${l.id} card back`, c.back);
      }
    }
    const qids = new Set();
    for (const q of d.questions || []) {
      questions++;
      const w = `${unit.id}/${q.id}`;
      if (qids.has(q.id)) fail(`${w}: duplicate question id`);
      qids.add(q.id);
      if (!lessonIds.has(q.lesson)) fail(`${w}: unknown lesson ${q.lesson}`);
      if (!(q.level >= 1 && q.level <= 5)) fail(`${w}: bad level`);
      checkText(`${w} stem`, q.stem);
      checkText(`${w} explain`, q.explain);
      q.choices.forEach((c) => checkText(`${w} choice`, c));
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (q.type === 'mc' && Array.isArray(q.answer)) fail(`${w}: mc must have a single answer`);
      if (q.type === 'sata' && (!Array.isArray(q.answer) || q.answer.length < 2)) fail(`${w}: sata needs 2+ answers`);
      if (!ans.every((a) => Number.isInteger(a) && a >= 0 && a < q.choices.length)) fail(`${w}: answer index out of range`);
      if (new Set(q.choices).size !== q.choices.length) fail(`${w}: duplicate choices`);
    }
    for (const g of d.glossary || []) {
      terms++;
      if (!lessonIds.has(g.lesson)) fail(`glossary ${g.term}: unknown lesson ${g.lesson}`);
      checkText(`glossary ${g.term} say`, g.say);
      checkText(`glossary ${g.term} def`, g.def);
    }
    for (const [k, v] of Object.entries(d.spicy || {})) {
      if (!sectionIds.has(k)) fail(`spicy: unknown section ${k}`);
      checkText(`spicy ${k}`, v);
    }
    // Every lesson should have questions at several levels.
    for (const l of d.lessons) {
      const levels = new Set(d.questions.filter((q) => q.lesson === l.id).map((q) => q.level));
      if (levels.size < 4) fail(`${l.id}: questions cover only levels ${[...levels].join(',')}`);
    }
  }
}
// ---- Practice content: lab practical pins, case studies, TEAS extras ----
const { PRACTICAL, practicalEntries } = await import('../content/practice/practical.js');
const { CASES } = await import('../content/practice/cases.js');
const { TEAS_EXTRA } = await import('../content/practice/teas.js');
const figUnits = new Set();
for (const c of COURSES) for (const u of c.units) for (const l of u.data?.lessons || []) for (const s of l.sections) if (s.figure) figUnits.add(s.figure);
let pins = 0;
for (const fig of Object.keys(PRACTICAL)) {
  if (!FIGURES[fig]) { fail(`practical: unknown figure ${fig}`); continue; }
  if (!figUnits.has(fig)) fail(`practical ${fig}: figure is not used in any lesson`);
  const labels = [...FIGURES[fig].svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  const answers = new Set();
  for (const e of practicalEntries(fig)) {
    pins++;
    const found = labels.some((_, i) => e.texts.every((t, j) => labels[i + j] === t));
    if (!found) fail(`practical ${fig}: label not found: ${e.texts.join(' / ')}`);
    if (answers.has(e.answer)) fail(`practical ${fig}: duplicate answer ${e.answer}`);
    answers.add(e.answer);
    checkText(`practical ${fig}`, e.answer);
  }
  if (answers.size < 3) fail(`practical ${fig}: needs at least 3 pins`);
}
const caseIds = new Set();
const unitIds = new Set(COURSES.flatMap((c) => c.units.map((u) => u.id)));
for (const c of CASES) {
  if (caseIds.has(c.id)) fail(`case ${c.id}: duplicate id`);
  caseIds.add(c.id);
  [c.title, c.intro, ...c.takeaways].forEach((t) => checkText(`case ${c.id}`, t));
  c.units.forEach((u) => unitIds.has(u) || fail(`case ${c.id}: unknown unit ${u}`));
  c.steps.forEach((s, i) => {
    [s.info, s.stem, s.explain, ...s.choices].forEach((t) => checkText(`case ${c.id} step ${i + 1}`, t));
    if (!(Number.isInteger(s.answer) && s.answer >= 0 && s.answer < s.choices.length)) fail(`case ${c.id} step ${i + 1}: bad answer`);
  });
}
const teasIds = new Set();
for (const q of TEAS_EXTRA) {
  if (teasIds.has(q.id)) fail(`teas ${q.id}: duplicate id`);
  teasIds.add(q.id);
  if (!['bio', 'chem', 'sci'].includes(q.topic)) fail(`teas ${q.id}: bad topic`);
  [q.stem, q.explain, ...q.choices].forEach((t) => checkText(`teas ${q.id}`, t));
  if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) fail(`teas ${q.id}: bad answer`);
}
const teasCount = (t) => TEAS_EXTRA.filter((q) => q.topic === t).length;
if (teasCount('bio') < 10 || teasCount('chem') < 9 || teasCount('sci') < 9) fail('teas: not enough questions for a mock exam');
console.log(`Practice: ${Object.keys(PRACTICAL).length} lab diagrams (${pins} pins), ${CASES.length} cases, ${TEAS_EXTRA.length} TEAS extra questions.`);

// ---- Word parts drill and slide deck ----
const WP = await import('../content/wordparts.js');
const { existsSync } = await import('node:fs');
const wpIds = new Set();
const wpForms = new Set();
for (const p of WP.PARTS) {
  if (wpIds.has(p.id)) fail(`wordparts: duplicate id ${p.id}`);
  if (wpForms.has(p.form)) fail(`wordparts: duplicate form ${p.form}`);
  wpIds.add(p.id); wpForms.add(p.form);
  if (!WP.GROUPS[p.group]) fail(`wordparts ${p.form}: unknown group ${p.group}`);
  if (p.kind === 'prefix' && p.group !== 'prefix') fail(`wordparts ${p.form}: prefix outside the prefix group`);
  if (p.kind === 'suffix' && p.group !== 'suffix') fail(`wordparts ${p.form}: suffix outside the suffix group`);
  if (p.kind === 'root' && !/^[a-z]+\/[a-z]+$/.test(p.form)) fail(`wordparts ${p.form}: root should look like cardi/o`);
  checkText(`wordparts ${p.form}`, p.meaning);
  if (!WP.wordsWith(p.form).length) fail(`wordparts ${p.form}: no example word`);
}
const wpWords = new Set();
for (const w of WP.WORDS) {
  if (wpWords.has(w.word)) fail(`wordparts: duplicate word ${w.word}`);
  wpWords.add(w.word);
  if (!/^[a-z]+$/.test(w.word)) fail(`wordparts ${w.word}: letters only`);
  if (w.pieces.length !== w.forms.length) fail(`wordparts ${w.word}: ${w.pieces.length} pieces but ${w.forms.length} part refs`);
  if (w.pieces.some((pc) => !pc)) fail(`wordparts ${w.word}: empty piece`);
  w.forms.forEach((f) => f && !WP.partByForm[f] && fail(`wordparts ${w.word}: unknown part ${f}`));
  checkText(`wordparts ${w.word}`, w.meaning);
}
if (WP.WORDS.filter((w) => w.forms.filter(Boolean).length >= 2).length < 40) fail('wordparts: not enough drill words');
WP.SLIDES.forEach((sl) => {
  checkText(`slide ${sl.n}`, sl.title);
  if (!existsSync(new URL(`../${sl.src}`, import.meta.url))) fail(`slide ${sl.n}: missing ${sl.src}`);
  if (!WP.SLIDE_LESSONS[sl.lesson]) fail(`slide ${sl.n}: unknown lesson ${sl.lesson}`);
});
WP.COMIC.forEach((sl) => existsSync(new URL(`../${sl.src}`, import.meta.url)) || fail(`comic ${sl.n}: missing ${sl.src}`));
WP.EPISODES.forEach((e) => { checkText('episode title', e.title); existsSync(new URL(`../${e.src}`, import.meta.url)) || fail(`episode missing ${e.src}`); });
console.log(`Word parts: ${WP.PARTS.length} parts, ${WP.WORDS.length} example words, ${WP.SLIDES.length} slides.`);

console.log(`Checked ${units} unit(s), ${sections} sections x 5 levels, ${cards} flashcards, ${questions} questions, ${terms} glossary terms.`);
if (errors) { console.error(`${errors} problem(s) found.`); process.exit(1); }
console.log('✔ Content OK');

// Every app file must be precached by the service worker so the app works offline.
import { readFileSync, readdirSync, statSync } from 'node:fs';
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const walk = (dir) => readdirSync(new URL(dir, import.meta.url)).flatMap((f) => {
  const rel = `${dir}${f}`;
  return statSync(new URL(rel, import.meta.url)).isDirectory() ? walk(rel + '/') : [rel];
});
const missing = [...walk('../js/'), ...walk('../content/')].map((p) => p.replace('../', '')).filter((p) => !sw.includes(`'${p}'`));
if (missing.length) { console.error('✘ Not in sw.js ASSETS: ' + missing.join(', ')); process.exit(1); }
console.log('✔ Service worker precaches all app files');
