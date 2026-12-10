// Unit: Blood Vessels and Circulation (BIOL 2020). Topics follow OpenStax Anatomy & Physiology 2e, Chapter 20; text written for this app.
import structure from './vessels/structure.js';
import bloodPressure from './vessels/blood-pressure.js';
import routes from './vessels/circulatory-routes.js';
import questions from './vessels/questions.js';
import glossary from './vessels/glossary.js';
import spicy from './vessels/spicy.js';

export default {
  id: 'vessels',
  title: 'Blood Vessels and Circulation',
  intro: 'Blood pressure, edema, shock, pulses and IV sites: you will assess circulation on every patient. This unit covers vessel structure and capillary exchange, blood pressure and its control, shock, the major vessels and pulse points, and fetal circulation.',
  lessons: [structure, bloodPressure, routes],
  questions,
  glossary,
  spicy,
};
