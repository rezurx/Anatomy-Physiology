// Unit: The Heart (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 19; text written for this app.
import anatomy from './heart/anatomy.js';
import conduction from './heart/conduction.js';
import cardiacOutput from './heart/cardiac-output.js';
import questions from './heart/questions.js';
import glossary from './heart/glossary.js';
import spicy from './heart/spicy.js';

export default {
  id: 'heart',
  title: 'The Heart',
  intro: 'Chest pain, heart failure, rhythms on the monitor, apical pulses before digoxin: cardiac care runs through every hospital unit. This unit covers heart anatomy and blood flow, the coronary arteries, the conduction system and ECG, and cardiac output.',
  lessons: [anatomy, conduction, cardiacOutput],
  questions,
  glossary,
  spicy,
};
