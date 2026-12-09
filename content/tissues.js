// Unit: Tissues (BIOL 2010). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 4; text written for this app.
import epithelial from './tissues/epithelial.js';
import connective from './tissues/connective.js';
import muscleNervous from './tissues/muscle-nervous.js';
import membranesRepair from './tissues/membranes-repair.js';
import questions from './tissues/questions.js';
import glossary from './tissues/glossary.js';
import spicy from './tissues/spicy.js';

export default {
  id: 'tissues',
  title: 'Tissues',
  intro: 'Cells team up into four kinds of tissue. Knowing them lets you read a biopsy report, predict how an injury will heal, and understand why some diseases hit where they do.',
  lessons: [epithelial, connective, muscleNervous, membranesRepair],
  questions,
  glossary,
  spicy,
};
