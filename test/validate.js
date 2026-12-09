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
