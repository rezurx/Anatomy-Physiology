// Unit: The Urinary System (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 25; text written for this app.
import anatomy from './urinary/kidney-anatomy.js';
import formation from './urinary/urine-formation.js';
import regulation from './urinary/urine-regulation.js';
import questions from './urinary/questions.js';
import glossary from './urinary/glossary.js';
import spicy from './urinary/spicy.js';

export default {
  id: 'urinary',
  title: 'Urinary System',
  intro: 'Intake and output, catheters, creatinine, potassium and diuretics are part of almost every nursing shift. This unit covers how the kidneys are built, how the nephron turns blood into urine, how hormones fine-tune it, and how the bladder stores and empties it.',
  lessons: [anatomy, formation, regulation],
  questions,
  glossary,
  spicy,
};
