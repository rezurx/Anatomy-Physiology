// Unit: Fluid, Electrolyte and Acid-Base Balance (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 26; text written for this app.
import fluids from './fluids/fluid-electrolytes.js';
import acidBase from './fluids/acid-base.js';
import questions from './fluids/questions.js';
import glossary from './fluids/glossary.js';
import spicy from './fluids/spicy.js';

export default {
  id: 'fluids',
  title: 'Fluid, Electrolyte & Acid-Base Balance',
  intro: 'This is where A&P turns into bedside nursing: IV fluids, potassium, daily weights and blood gases. This unit ties together the heart, kidneys, lungs and hormones you have already learned to explain how the body keeps its water, salts and pH in a narrow safe range.',
  lessons: [fluids, acidBase],
  questions,
  glossary,
  spicy,
};
