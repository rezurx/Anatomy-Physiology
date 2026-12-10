// Unit: The Lymphatic and Immune System (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 21; text written for this app.
import lymphaticInnate from './immune/lymphatic-innate.js';
import adaptive from './immune/adaptive.js';
import disorders from './immune/disorders.js';
import questions from './immune/questions.js';
import glossary from './immune/glossary.js';
import spicy from './immune/spicy.js';

export default {
  id: 'immune',
  title: 'Lymphatic and Immune System',
  intro: 'Infection control, vaccines, allergies, HIV, transplants and fever in a chemo patient: the immune system drives a huge share of nursing decisions. This unit covers the lymphatic system, innate defenses and inflammation, T cells, B cells and antibodies, and immune disorders.',
  lessons: [lymphaticInnate, adaptive, disorders],
  questions,
  glossary,
  spicy,
};
