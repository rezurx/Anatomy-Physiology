// Unit: The Nervous System (BIOL 2010). Topics follow OpenStax Anatomy & Physiology 2e, Chapters 12 to 16; text written for this app.
import nervousTissue from './nervous/nervous-tissue.js';
import neurophysiology from './nervous/neurophysiology.js';
import brain from './nervous/brain.js';
import spinalCord from './nervous/spinal-cord.js';
import autonomic from './nervous/autonomic.js';
import senses from './nervous/senses.js';
import questions from './nervous/questions.js';
import glossary from './nervous/glossary.js';
import spicy from './nervous/spicy.js';

export default {
  id: 'nervous',
  title: 'Nervous System',
  intro: 'Neuro checks, stroke alerts, pain, seizures, spinal injuries and half the drugs you will ever give all live here. This unit goes from a single neuron firing to the brain, spinal cord, autonomic system and senses.',
  lessons: [nervousTissue, neurophysiology, brain, spinalCord, autonomic, senses],
  questions,
  glossary,
  spicy,
};
