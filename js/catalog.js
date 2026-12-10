// Course map for Volunteer State Community College A&P.
// BIOL 2010 topics come from the Vol State nursing packet. BIOL 2020 topics follow the
// standard Tennessee A&P II sequence and should be confirmed against her syllabus.
//
// Textbook mapping: when her textbook is known, add it to TEXTBOOKS and fill in
// `chapters` on each unit (e.g. chapters: { openstax: '3', marieb12: '3' }).
// The unit page shows the chapter for whichever book is selected in Settings.

import cells from '../content/cells.js';
import tissues from '../content/tissues.js';
import integumentary from '../content/integumentary.js';
import skeletal from '../content/skeletal.js';
import muscular from '../content/muscular.js';
import nervous from '../content/nervous.js';
import endocrine from '../content/endocrine.js';
import blood from '../content/blood.js';
import heart from '../content/heart.js';
import vessels from '../content/vessels.js';
import immune from '../content/immune.js';
import respiratory from '../content/respiratory.js';
import digestive from '../content/digestive.js';
import urinary from '../content/urinary.js';
import fluids from '../content/fluids.js';
import reproductive from '../content/reproductive.js';

export const LEVELS = [
  { n: 1, name: 'Like I\'m 5', short: 'Age 5', desc: 'Everyday words, stories and comparisons. No jargon.' },
  { n: 2, name: 'High school', short: 'High school', desc: 'Basic science words, simple cause and effect.' },
  { n: 3, name: 'College', short: 'College', desc: 'What BIOL 2010/2020 expects on exams: correct terms and mechanisms.' },
  { n: 4, name: 'Nursing', short: 'Nursing', desc: 'Clinical connections, lab values, patient care and NCLEX thinking.' },
  { n: 5, name: 'Expert', short: 'Expert', desc: 'Graduate and research depth: molecular detail, numbers, open questions.' },
];

export const TEXTBOOKS = [
  { id: 'openstax', name: 'OpenStax Anatomy & Physiology 2e (free)', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' },
];

export const COURSES = [
  {
    id: 'biol2010',
    code: 'BIOL 2010',
    name: 'Anatomy & Physiology I',
    units: [
      { id: 'cells', title: 'The Cell', blurb: 'Membranes, transport, organelles, DNA, protein synthesis, cell division.', chapters: { openstax: '3' }, data: cells },
      { id: 'tissues', title: 'Tissues', blurb: 'Epithelial, connective, muscle and nervous tissue; membranes; healing.', chapters: { openstax: '4' }, data: tissues },
      { id: 'integumentary', title: 'Integumentary System', blurb: 'Skin layers, accessory structures, burns, wound healing.', chapters: { openstax: '5' }, data: integumentary },
      { id: 'skeletal', title: 'Bone Tissue & Skeleton', blurb: 'Bone cells, ossification, remodeling, axial and appendicular skeleton, joints.', chapters: { openstax: '6-9' }, data: skeletal },
      { id: 'muscular', title: 'Muscle Tissue & Muscles', blurb: 'Sliding filaments, excitation-contraction coupling, major muscles.', chapters: { openstax: '10-11' }, data: muscular },
      { id: 'nervous', title: 'Nervous System', blurb: 'Neurons, action potentials, synapses, brain, spinal cord, senses, ANS.', chapters: { openstax: '12-16' }, data: nervous },
    ],
  },
  {
    id: 'biol2020',
    code: 'BIOL 2020',
    name: 'Anatomy & Physiology II',
    note: 'Topic list not yet confirmed with Vol State. Check her syllabus.',
    units: [
      { id: 'endocrine', title: 'Endocrine System', blurb: 'Hormones, feedback loops, glands and disorders.', chapters: { openstax: '17' }, data: endocrine },
      { id: 'blood', title: 'Blood', blurb: 'Formed elements, hemostasis, blood types.', chapters: { openstax: '18' }, data: blood },
      { id: 'heart', title: 'The Heart', blurb: 'Anatomy, conduction, cardiac cycle, cardiac output.', chapters: { openstax: '19' }, data: heart },
      { id: 'vessels', title: 'Blood Vessels & Circulation', blurb: 'Pressure, flow, capillary exchange, shock.', chapters: { openstax: '20' }, data: vessels },
      { id: 'immune', title: 'Lymphatic & Immune System', blurb: 'Innate and adaptive immunity, antibodies, vaccines.', chapters: { openstax: '21' }, data: immune },
      { id: 'respiratory', title: 'Respiratory System', blurb: 'Ventilation, gas exchange, oxygen transport.', chapters: { openstax: '22' }, data: respiratory },
      { id: 'digestive', title: 'Digestive System & Metabolism', blurb: 'GI tract, digestion, absorption, metabolism, nutrition.', chapters: { openstax: '23-24' }, data: digestive },
      { id: 'urinary', title: 'Urinary System', blurb: 'Nephrons, filtration, reabsorption, urine.', chapters: { openstax: '25' }, data: urinary },
      { id: 'fluids', title: 'Fluid, Electrolyte & Acid-Base Balance', blurb: 'Compartments, electrolytes, ABGs, compensation.', chapters: { openstax: '26' }, data: fluids },
      { id: 'reproductive', title: 'Reproductive System & Development', blurb: 'Gametogenesis, cycles, pregnancy, development.', chapters: { openstax: '27-28' }, data: reproductive },
    ],
  },
];

export const allUnits = () => COURSES.flatMap((c) => c.units.map((u) => ({ ...u, course: c })));
export const findUnit = (id) => allUnits().find((u) => u.id === id);
export const readyUnits = () => allUnits().filter((u) => u.data);

export function findLesson(unitId, lessonId) {
  const unit = findUnit(unitId);
  if (!unit || !unit.data) return {};
  const idx = unit.data.lessons.findIndex((l) => l.id === lessonId);
  return { unit, lesson: unit.data.lessons[idx], index: idx };
}

// Stable, globally unique ids for SRS records.
export const cardId = (unitId, lessonId, i) => `${unitId}/${lessonId}/c${i}`;
export const questionKey = (unitId, q) => `${unitId}/${q.id}`;

export function unitCards(unit) {
  if (!unit.data) return [];
  return unit.data.lessons.flatMap((l) => (l.flashcards || []).map((c, i) => ({ ...c, id: cardId(unit.id, l.id, i), lesson: l, unit })));
}
export function unitQuestions(unit) {
  if (!unit.data) return [];
  return (unit.data.questions || []).map((q) => ({ ...q, key: questionKey(unit.id, q), unit }));
}
export const everyCard = () => readyUnits().flatMap(unitCards);
export const everyQuestion = () => readyUnits().flatMap(unitQuestions);
