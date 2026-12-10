// Unit: The Endocrine System (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 17; text written for this app.
import hormones from './endocrine/hormones.js';
import pituitary from './endocrine/pituitary.js';
import thyroidParathyroid from './endocrine/thyroid-parathyroid.js';
import adrenal from './endocrine/adrenal.js';
import pancreas from './endocrine/pancreas.js';
import questions from './endocrine/questions.js';
import glossary from './endocrine/glossary.js';
import spicy from './endocrine/spicy.js';

export default {
  id: 'endocrine',
  title: 'Endocrine System',
  intro: 'Diabetes, thyroid disease, steroids and stress responses fill hospital floors, and nursing exams love feedback loops. This unit covers how hormones work, the hypothalamus and pituitary, thyroid and parathyroids, adrenals, and the pancreas.',
  lessons: [hormones, pituitary, thyroidParathyroid, adrenal, pancreas],
  questions,
  glossary,
  spicy,
};
