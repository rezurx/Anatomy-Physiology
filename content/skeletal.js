// Unit: Bone Tissue and the Skeletal System (BIOL 2010). Topics follow OpenStax Anatomy & Physiology 2e, Chapters 6 to 9; text written for this app.
import boneTissue from './skeletal/bone-tissue.js';
import growthRepair from './skeletal/growth-repair.js';
import axial from './skeletal/axial.js';
import appendicular from './skeletal/appendicular.js';
import joints from './skeletal/joints.js';
import questions from './skeletal/questions.js';
import glossary from './skeletal/glossary.js';
import spicy from './skeletal/spicy.js';

export default {
  id: 'skeletal',
  title: 'Bone Tissue & Skeleton',
  intro: 'Bones are living organs that hold you up, guard your organs, store calcium and make your blood. Falls, fractures, casts, joint replacements and arthritis make this one of the most practical units for nursing.',
  lessons: [boneTissue, growthRepair, axial, appendicular, joints],
  questions,
  glossary,
  spicy,
};
