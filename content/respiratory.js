// Unit: The Respiratory System (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 22; text written for this app.
import anatomy from './respiratory/anatomy.js';
import ventilation from './respiratory/ventilation.js';
import control from './respiratory/control-disorders.js';
import questions from './respiratory/questions.js';
import glossary from './respiratory/glossary.js';
import spicy from './respiratory/spicy.js';

export default {
  id: 'respiratory',
  title: 'Respiratory System',
  intro: 'Airway comes first in every emergency. Oxygen therapy, SpO2, breath sounds, asthma, COPD and pneumonia are daily nursing work. This unit covers the airways and alveoli, breathing mechanics and gas exchange, control of breathing and common lung disorders.',
  lessons: [anatomy, ventilation, control],
  questions,
  glossary,
  spicy,
};
