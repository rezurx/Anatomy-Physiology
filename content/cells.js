// Unit: The Cell (BIOL 2010). Based on the topics of OpenStax Anatomy & Physiology 2e, Chapter 3,
// written fresh for this app at five depth levels.
import membrane from './cells/membrane.js';
import transport from './cells/transport.js';
import organelles from './cells/organelles.js';
import nucleus from './cells/nucleus.js';
import proteinSynthesis from './cells/protein-synthesis.js';
import cellCycle from './cells/cell-cycle.js';
import questions from './cells/questions.js';
import glossary from './cells/glossary.js';
import spicy from './cells/spicy.js';

export default {
  id: 'cells',
  title: 'The Cell',
  intro: 'Every disease, drug and lab value you will meet in nursing comes back to cells. This unit covers how cells are built, how they move things in and out, how they read their DNA, and how they divide.',
  lessons: [membrane, transport, organelles, nucleus, proteinSynthesis, cellCycle],
  questions,
  glossary,
  spicy,
};
