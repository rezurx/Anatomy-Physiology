// Unit: Muscle Tissue and the Muscular System (BIOL 2010). Topics follow OpenStax Anatomy & Physiology 2e, Chapters 10 and 11; text written for this app.
import muscleStructure from './muscular/muscle-structure.js';
import contraction from './muscular/contraction.js';
import cardiacSmooth from './muscular/cardiac-smooth.js';
import muscleGroups from './muscular/muscle-groups.js';
import questions from './muscular/questions.js';
import glossary from './muscular/glossary.js';
import spicy from './muscular/spicy.js';

export default {
  id: 'muscular',
  title: 'Muscle Tissue & Muscles',
  intro: 'Every move, heartbeat, breath and swallow is muscle. This unit explains how a nerve signal becomes a pull, and connects it to IM injections, paralytics, rhabdo, myasthenia and the drugs that act on heart and smooth muscle.',
  lessons: [muscleStructure, contraction, cardiacSmooth, muscleGroups],
  questions,
  glossary,
  spicy,
};
