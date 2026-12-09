// Unit: Integumentary System (BIOL 2010). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 5; text written for this app.
import layers from './integumentary/layers.js';
import accessory from './integumentary/accessory.js';
import functionsDisorders from './integumentary/functions-disorders.js';
import questions from './integumentary/questions.js';
import glossary from './integumentary/glossary.js';
import spicy from './integumentary/spicy.js';

export default {
  id: 'integumentary',
  title: 'Integumentary System',
  intro: 'The skin is the first thing you assess on every patient. It tells you about oxygenation, hydration, perfusion, nutrition and liver function, and it is the barrier you protect with every IV, dressing and turn.',
  lessons: [layers, accessory, functionsDisorders],
  questions,
  glossary,
  spicy,
};
