// Unit: The Reproductive System and Development (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapters 27 and 28; text written for this app.
import male from './reproductive/male.js';
import female from './reproductive/female.js';
import development from './reproductive/development.js';
import questions from './reproductive/questions.js';
import glossary from './reproductive/glossary.js';
import spicy from './reproductive/spicy.js';

export default {
  id: 'reproductive',
  title: 'Reproductive System & Development',
  intro: 'From testicular self-exams to fundal checks, reproductive health runs through every area of nursing, and it is the foundation for maternity and pediatric courses. This unit covers male and female anatomy, how gametes are made, the hormonal cycles, and development from fertilization through birth.',
  lessons: [male, female, development],
  questions,
  glossary,
  spicy,
};
