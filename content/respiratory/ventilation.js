export default {
  id: 'ventilation',
  title: 'Breathing Mechanics and Gas Exchange',
  summary: 'How pressure changes move air, lung volumes and capacities, partial pressures and gas exchange, and how oxygen and carbon dioxide are carried.',
  objectives: [
    'Explain inspiration and expiration using Boyle\'s law and the muscles involved.',
    'Define the lung volumes and capacities and the factors that affect ventilation.',
    'Describe external and internal respiration using partial pressures.',
    'Interpret the oxyhemoglobin dissociation curve and its shifts.',
  ],
  sections: [
    {
      id: 'breathing-mechanics',
      title: 'How we breathe',
      figure: 'lungVolumes',
      levels: [
        `<p>Under your lungs is a big dome-shaped muscle called the <b>diaphragm</b>. When you breathe in, it pulls down and your ribs lift up. That makes your chest bigger, and air rushes in to fill the space. When you breathe out, the diaphragm relaxes and moves back up, and air is pushed out. You do this about 12 to 20 times a minute without even thinking.</p>`,
        `<p><b>Pulmonary ventilation</b> (breathing) has two phases:</p>
<ul>
<li><b>Inspiration</b> (breathing in): the <b>diaphragm</b> contracts and flattens, and the <b>external intercostal</b> muscles lift the ribs. The chest gets bigger, pressure inside the lungs drops below air pressure, and air flows in. This is an <b>active</b> process.</li>
<li><b>Expiration</b> (breathing out): at rest, the muscles relax, the elastic lungs recoil, the chest gets smaller, pressure rises, and air flows out. Normally <b>passive</b>.</li>
</ul>
<p>This works because of <b>Boyle's law</b>: when volume goes up, pressure goes down (and vice versa). Air always flows from higher to lower pressure.</p>
<p>A normal adult breathes about <b>12 to 20</b> times a minute, moving about 500 mL per breath (<b>tidal volume</b>).</p>`,
        `<p><b>Pressures</b>: atmospheric pressure is 760 mmHg at sea level. Intrapulmonary (alveolar) pressure falls about 1 mmHg below atmospheric during inspiration and rises about 1 mmHg above during expiration. <b>Intrapleural pressure</b> is always about 4 mmHg <b>below</b> intrapulmonary pressure, which keeps the lungs from collapsing.</p>
<p><b>Forced breathing</b>: accessory muscles of inspiration (sternocleidomastoid, scalenes, pectoralis minor) and of expiration (internal intercostals, abdominal muscles) are used.</p>
<p><b>Factors affecting ventilation</b>:</p>
<ul>
<li><b>Airway resistance</b>: bronchoconstriction (asthma), mucus, tumors.</li>
<li><b>Compliance</b> (stretchiness): lowered by fibrosis, surfactant deficiency, pulmonary edema, chest wall deformity or obesity; increased in emphysema (but recoil is lost).</li>
<li><b>Surface tension</b> (surfactant).</li>
</ul>
<p><b>Lung volumes</b> (approximate adult male values):</p>
<ul>
<li><b>Tidal volume</b> (TV) 500 mL; <b>inspiratory reserve</b> (IRV) 3,100 mL; <b>expiratory reserve</b> (ERV) 1,200 mL; <b>residual volume</b> (RV) 1,200 mL (can never be exhaled).</li>
<li><b>Vital capacity</b> = TV + IRV + ERV (about 4,800 mL). <b>Total lung capacity</b> = VC + RV (about 6,000 mL). Functional residual capacity = ERV + RV.</li>
</ul>
<p><b>Minute ventilation</b> = TV × rate. <b>Alveolar ventilation</b> = (TV − dead space) × rate; this is what matters for gas exchange, so slow deep breaths are more efficient than fast shallow ones.</p>`,
        `<p><b>Assessing breathing</b>: rate, depth, rhythm, effort, use of accessory muscles, retractions, nasal flaring, position (tripod), color, SpO<sub>2</sub>, breath sounds (crackles, wheezes, diminished).</p>
<p><b>Spirometry</b>: FEV<sub>1</sub> (forced expiratory volume in 1 second) and FVC.</p>
<ul>
<li><b>Obstructive</b> disease (asthma, COPD): trouble getting air <b>out</b>; FEV<sub>1</sub>/FVC ratio <b>below 0.70</b>; increased residual volume (air trapping).</li>
<li><b>Restrictive</b> disease (pulmonary fibrosis, obesity, neuromuscular weakness, kyphoscoliosis): trouble getting air <b>in</b>; reduced lung volumes, ratio normal or high.</li>
</ul>
<p><b>Positioning</b>: high Fowler's or tripod helps the diaphragm descend. For a client with one sick lung, "<b>good lung down</b>" improves matching of blood flow to ventilation.</p>
<p><b>Pursed-lip breathing</b> (in through the nose, out slowly through pursed lips, exhale twice as long) keeps small airways open in COPD; diaphragmatic breathing strengthens the diaphragm.</p>
<p><b>Neuromuscular threats</b>: high spinal cord injury (C3 to C5 innervate the diaphragm via the phrenic nerve: "C3, 4, 5 keeps the diaphragm alive"), Guillain-Barré and myasthenia crisis can cause respiratory failure; monitor vital capacity and negative inspiratory force.</p>`,
        `<p>Mechanical ventilation reverses normal physiology: positive-pressure breaths raise intrathoracic pressure, reducing venous return and cardiac output (especially with high PEEP or hypovolemia). <b>Ventilator-induced lung injury</b> results from volutrauma, barotrauma, atelectrauma (cyclic opening and closing) and biotrauma (inflammatory cytokine release); the ARDSNet trial (2000) showed that tidal volumes of 6 mL/kg predicted body weight reduced mortality versus 12 mL/kg. <b>Driving pressure</b> (plateau pressure minus PEEP) may be the best single predictor of outcome, as it normalizes tidal volume to the functional "baby lung."</p>
<p>Spontaneous breathing efforts in injured lungs can cause <b>patient self-inflicted lung injury</b> (P-SILI) through large transpulmonary pressure swings and pendelluft (air moving between lung regions), a concern with high-flow nasal oxygen or noninvasive ventilation in severe hypoxemia. Esophageal manometry estimates pleural pressure to individualize PEEP, and electrical impedance tomography visualizes regional ventilation at the bedside.</p>`,
      ],
      remember: 'Boyle\'s law: "Bigger chest, lower pressure, air rushes in." Phrenic nerve: "C3, 4, 5 keeps the diaphragm alive." Obstructive = "can\'t get it OUT" (low FEV1/FVC); restrictive = "can\'t get it IN" (small volumes).',
    },
    {
      id: 'gas-exchange',
      title: 'Gas exchange and gas transport',
      figure: 'o2Curve',
      levels: [
        `<p>Air has oxygen in it. In your lungs, oxygen moves from the air sacs into your blood, where red blood cells grab it. Your heart pumps it to your body. Your body's cells use the oxygen and make carbon dioxide, which is like exhaust. The blood carries the carbon dioxide back to your lungs, and you breathe it out.</p>`,
        `<p><b>Respiration</b> includes:</p>
<ol>
<li><b>Pulmonary ventilation</b>: moving air in and out.</li>
<li><b>External respiration</b>: gas exchange between alveoli and blood in the lungs.</li>
<li><b>Gas transport</b> in the blood.</li>
<li><b>Internal respiration</b>: gas exchange between blood and tissue cells.</li>
</ol>
<p>(Cellular respiration, using O<sub>2</sub> to make ATP in mitochondria, is the final step.)</p>
<p>Gases move by <b>diffusion</b> from where their concentration (partial pressure) is high to where it is low.</p>
<ul>
<li>In the lungs: O<sub>2</sub> moves into the blood; CO<sub>2</sub> moves out into the alveoli.</li>
<li>In the tissues: O<sub>2</sub> moves into the cells; CO<sub>2</sub> moves into the blood.</li>
</ul>
<p>Most oxygen travels attached to <b>hemoglobin</b>; most carbon dioxide travels as <b>bicarbonate</b>.</p>`,
        `<p><b>Partial pressure</b>: in a gas mixture, each gas contributes part of the total pressure (Dalton's law). Air is about 21% O<sub>2</sub>, so P<sub>O2</sub> at sea level ≈ 160 mmHg.</p>
<table><tr><th></th><th>P<sub>O2</sub> (mmHg)</th><th>P<sub>CO2</sub> (mmHg)</th></tr>
<tr><td>Alveolar air</td><td>104</td><td>40</td></tr>
<tr><td>Blood entering lungs (venous)</td><td>40</td><td>45</td></tr>
<tr><td>Blood leaving lungs (arterial)</td><td>about 100</td><td>40</td></tr>
<tr><td>Tissue cells</td><td>under 40</td><td>over 45</td></tr></table>
<p>O<sub>2</sub> has a big gradient (104 vs 40), while CO<sub>2</sub> has a small one (45 vs 40), but CO<sub>2</sub> is about <b>20 times more soluble</b>, so equal amounts move. Diffusion is also affected by membrane thickness and surface area.</p>
<p><b>Henry's law</b>: the amount of gas dissolving in a liquid is proportional to its partial pressure (basis for hyperbaric oxygen and decompression sickness).</p>
<p><b>Ventilation-perfusion matching</b>: low O<sub>2</sub> in an alveolus causes its arterioles to <b>constrict</b> (opposite of systemic vessels), sending blood to better-ventilated areas.</p>
<p><b>Oxyhemoglobin dissociation curve</b>: S-shaped. At P<sub>O2</sub> 100, Hb is about 98% saturated; at 40 (tissues at rest), about 75%, so only about a quarter of O<sub>2</sub> is unloaded at rest, leaving a reserve. The steep part means a small drop in P<sub>O2</sub> releases a lot of O<sub>2</sub> where tissues need it.</p>
<p><b>Shift to the right</b> (Hb releases O<sub>2</sub> more easily): increased CO<sub>2</sub>, acid (low pH, the <b>Bohr effect</b>), temperature and 2,3-BPG, as in exercising muscle. <b>Shift to the left</b> (Hb holds O<sub>2</sub> more tightly): the opposite, plus fetal hemoglobin and carbon monoxide.</p>
<p><b>CO<sub>2</sub> transport</b>: CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup> (carbonic anhydrase in RBCs). Bicarbonate leaves the RBC in exchange for chloride (<b>chloride shift</b>).</p>`,
        `<p><b>Normal arterial blood gas</b>: pH 7.35 to 7.45, PaO<sub>2</sub> 80 to 100 mmHg, PaCO<sub>2</sub> 35 to 45 mmHg, HCO<sub>3</sub><sup>−</sup> 22 to 26 mEq/L, SaO<sub>2</sub> 95 to 100%.</p>
<p><b>SpO<sub>2</sub> vs PaO<sub>2</sub></b> (because of the curve shape): SpO<sub>2</sub> 90% ≈ PaO<sub>2</sub> 60 mmHg. Below that, saturation falls off a cliff, so <b>an SpO<sub>2</sub> below 90% is a significant warning</b>. Many COPD clients with chronic CO<sub>2</sub> retention have a target of 88 to 92%.</p>
<p><b>Oxygen delivery devices</b>:</p>
<ul>
<li><b>Nasal cannula</b>: 1 to 6 L/min, about 24 to 44% O<sub>2</sub>.</li>
<li><b>Simple face mask</b>: 5 to 10 L/min (at least 5 to flush CO<sub>2</sub>).</li>
<li><b>Non-rebreather</b>: 10 to 15 L/min, up to about 90%; keep the reservoir bag inflated.</li>
<li><b>Venturi mask</b>: delivers a precise FiO<sub>2</sub> (useful in COPD).</li>
<li><b>High-flow nasal cannula</b>: heated, humidified, up to 60 L/min.</li>
</ul>
<p><b>Oxygen safety</b>: no smoking or open flames, check skin under tubing (ears, nares), humidify high flows.</p>
<p><b>Signs of hypoxia</b>: early restlessness, anxiety, confusion, tachycardia, tachypnea; late cyanosis, bradycardia. <b>Hypercapnia</b>: headache, drowsiness, flushed skin.</p>`,
        `<p>The sigmoidal oxygen curve arises from <b>cooperative binding</b>: in the Monod-Wyman-Changeux model, hemoglobin switches between a low-affinity T (tense) state and a high-affinity R (relaxed) state; O<sub>2</sub> binding stabilizes R, while H<sup>+</sup>, CO<sub>2</sub> (carbamino formation) and 2,3-BPG stabilize T. The Hill coefficient is about 2.8. The <b>Haldane effect</b>, the reciprocal of the Bohr effect, means deoxygenated Hb carries more CO<sub>2</sub> and H<sup>+</sup>; giving high-flow O<sub>2</sub> to some COPD patients raises PaCO<sub>2</sub> mainly through the Haldane effect and worsened V/Q matching (release of hypoxic vasoconstriction), not primarily through loss of "hypoxic drive."</p>
<p>Hyperoxia is not benign: liberal oxygen therapy increased mortality in acutely ill adults (IOTA meta-analysis, 2018), leading to recommendations to avoid SpO<sub>2</sub> above about 96%. Pulse oximeters overestimate saturation in people with darker skin pigmentation, leading to occult hypoxemia; this prompted 2025 FDA draft guidance requiring broader skin-tone testing of oximeters.</p>`,
      ],
      clinical: `<p><b>Restlessness and confusion can be the first sign of low oxygen.</b> Before giving a sedative to an agitated client, check SpO<sub>2</sub>, respiratory rate and breath sounds. Cyanosis is a late sign, and in a client with anemia it may never appear at all.</p>`,
      remember: 'Right shift = "Right to Release": CADET face Right (CO2, Acid, 2,3-DPG, Exercise, Temperature). SpO2 90 ≈ PaO2 60: "90-60 is the cliff." Oxygen devices by flow: "Cannula 1 to 6, Mask 5 to 10, Non-rebreather 10 to 15."',
    },
  ],
  flashcards: [
    { front: 'Main muscle of inspiration', back: 'The diaphragm (plus external intercostals).' },
    { front: 'Boyle\'s law in breathing', back: 'As chest volume increases, pressure decreases, so air flows in.' },
    { front: 'Is quiet expiration active or passive?', back: 'Passive: elastic recoil of the lungs and relaxation of muscles.' },
    { front: 'Normal adult respiratory rate', back: '12 to 20 breaths per minute.' },
    { front: 'Tidal volume', back: 'About 500 mL of air per normal breath.' },
    { front: 'Residual volume', back: 'Air left in the lungs after maximal exhalation (about 1,200 mL).' },
    { front: 'Vital capacity', back: 'TV + IRV + ERV; maximum air exhaled after a maximal inhalation.' },
    { front: 'Alveolar ventilation', back: '(Tidal volume - dead space) x rate.' },
    { front: 'Obstructive vs restrictive', back: 'Obstructive: FEV1/FVC below 0.70, air trapping (asthma, COPD). Restrictive: reduced volumes (fibrosis, obesity).' },
    { front: 'Nerve that controls the diaphragm', back: 'Phrenic nerve, from C3 to C5.' },
    { front: 'External vs internal respiration', back: 'External: alveoli and blood. Internal: blood and tissues.' },
    { front: 'Alveolar PO2 and PCO2', back: 'About 104 and 40 mmHg.' },
    { front: 'Right shift of the O2 curve', back: 'Hb releases O2 more easily: high CO2, acid, temperature, 2,3-BPG, exercise.' },
    { front: 'Bohr effect', back: 'Lower pH (more H+ and CO2) reduces Hb affinity for O2, promoting unloading.' },
    { front: 'Chloride shift', back: 'Bicarbonate leaves RBCs in exchange for chloride.' },
    { front: 'Normal ABG values', back: 'pH 7.35 to 7.45; PaCO2 35 to 45; HCO3 22 to 26; PaO2 80 to 100.' },
    { front: 'SpO2 90% corresponds to PaO2 of about', back: '60 mmHg.' },
    { front: 'Non-rebreather flow rate', back: '10 to 15 L/min, keep reservoir bag inflated.' },
    { front: 'Early signs of hypoxia', back: 'Restlessness, anxiety, confusion, tachycardia, tachypnea.' },
  ],
};
