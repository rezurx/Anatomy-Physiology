// Unit: The Digestive System and Metabolism (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapters 23 and 24; text written for this app.
import overview from './digestive/gi-overview.js';
import stomach from './digestive/stomach-intestine.js';
import accessory from './digestive/accessory-colon.js';
import digestion from './digestive/digestion-absorption.js';
import metabolism from './digestive/metabolism.js';
import questions from './digestive/questions.js';
import glossary from './digestive/glossary.js';
import spicy from './digestive/spicy.js';

export default {
  id: 'digestive',
  title: 'Digestive System & Metabolism',
  intro: 'Nurses deal with the gut every shift: bowel sounds, feeding tubes, GI bleeds, nausea, nutrition and blood sugar. This unit follows food from the mouth to the colon, then follows the nutrients into your cells to see how they become energy and heat.',
  lessons: [overview, stomach, accessory, digestion, metabolism],
  questions,
  glossary,
  spicy,
};
