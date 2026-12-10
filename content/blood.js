// Unit: Blood (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 18; text written for this app.
import composition from './blood/composition.js';
import erythrocytes from './blood/erythrocytes.js';
import leukocytes from './blood/leukocytes.js';
import hemostasis from './blood/hemostasis.js';
import bloodTypes from './blood/blood-types.js';
import questions from './blood/questions.js';
import glossary from './blood/glossary.js';
import spicy from './blood/spicy.js';

export default {
  id: 'blood',
  title: 'Blood',
  intro: 'Lab values, anemia, infection risk, anticoagulants and transfusions are daily nursing work. This unit covers what blood is made of, red and white cells, platelets and clotting, and blood types.',
  lessons: [composition, erythrocytes, leukocytes, hemostasis, bloodTypes],
  questions,
  glossary,
  spicy,
};
