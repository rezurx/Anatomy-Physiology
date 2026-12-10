export default {
  id: 'resp-control',
  title: 'Control of Breathing and Respiratory Disorders',
  summary: 'How the brainstem and chemoreceptors set breathing, responses to exercise and altitude, and asthma, COPD, pneumonia and other common lung disorders.',
  objectives: [
    'Describe the brainstem respiratory centers and the role of central and peripheral chemoreceptors.',
    'Explain why carbon dioxide is the main driver of breathing.',
    'Describe breathing changes with exercise and high altitude.',
    'Compare asthma, COPD, pneumonia and tuberculosis and their nursing care.',
  ],
  sections: [
    {
      id: 'breathing-control',
      title: 'Control of breathing',
      levels: [
        `<p>You don't have to remember to breathe. A part of your brain near the back of your neck does it for you, even when you sleep. It keeps track of the <b>carbon dioxide</b> in your blood. When there's too much (like when you run), it makes you breathe faster and deeper. You can hold your breath for a little while, but soon your brain makes you breathe again.</p>`,
        `<p>Breathing is controlled by <b>respiratory centers</b> in the <b>brainstem</b>: the <b>medulla oblongata</b> (sets the basic rhythm) and the <b>pons</b> (smooths the pattern).</p>
<p>Nerves (the <b>phrenic</b> and <b>intercostal</b> nerves) carry signals from the brainstem to the breathing muscles.</p>
<p>The strongest signal to breathe is a <b>rise in carbon dioxide</b> (CO<sub>2</sub>) in the blood, not a drop in oxygen. That's why holding your breath gets uncomfortable fast: CO<sub>2</sub> builds up.</p>
<p>Other things that change breathing: exercise, emotions (anxiety), pain, fever, talking, and voluntary control from the cerebral cortex (you can hold your breath or sing).</p>
<p><b>Hyperventilation</b> (fast, deep breathing) blows off too much CO<sub>2</sub>, causing dizziness and tingling in the lips and fingers.</p>`,
        `<p><b>Brainstem centers</b>:</p>
<ul>
<li><b>Ventral respiratory group</b> (medulla): rhythm generator (including the pre-Bötzinger complex); drives inspiration and, during forced breathing, expiration.</li>
<li><b>Dorsal respiratory group</b> (medulla): integrates input from chemoreceptors and stretch receptors.</li>
<li><b>Pontine respiratory group</b>: fine-tunes transitions between inspiration and expiration (smooth rhythm during sleep, speech, exercise).</li>
</ul>
<p><b>Chemoreceptors</b>:</p>
<ul>
<li><b>Central chemoreceptors</b> (medulla): respond to <b>H<sup>+</sup> in cerebrospinal fluid</b>, which reflects arterial CO<sub>2</sub> (CO<sub>2</sub> crosses the blood-brain barrier and forms H<sup>+</sup>). They provide about 70 to 80% of the CO<sub>2</sub> drive.</li>
<li><b>Peripheral chemoreceptors</b> (carotid and aortic bodies): respond to low <b>P<sub>O2</sub></b> (only when it falls below about 60 mmHg), high CO<sub>2</sub> and low pH (such as metabolic acidosis).</li>
</ul>
<p>The <b>Hering-Breuer reflex</b> (stretch receptors) prevents overinflation. Irritant receptors trigger coughing and bronchoconstriction.</p>
<p><b>Exercise</b>: ventilation rises sharply at the start (from the brain and joint receptors) before blood gases change; arterial P<sub>O2</sub> and P<sub>CO2</sub> stay nearly normal during moderate exercise.</p>
<p><b>High altitude</b>: lower P<sub>O2</sub> → peripheral chemoreceptors increase ventilation; over days, kidneys release more EPO (more RBCs) and 2,3-BPG rises. <b>Acute mountain sickness</b> (headache, nausea, insomnia) can progress to high-altitude pulmonary or cerebral edema.</p>`,
        `<p><b>Opioids and sedatives depress the brainstem respiratory centers.</b> Monitor sedation level (sedation comes before respiratory depression), respiratory rate and depth, SpO<sub>2</sub> and, ideally, capnography. If the rate is low and the client is hard to rouse: stimulate, give oxygen, and give <b>naloxone</b> as ordered. Naloxone may wear off before the opioid, so keep monitoring.</p>
<p><b>Abnormal breathing patterns</b>:</p>
<ul>
<li><b>Kussmaul</b>: deep, rapid, regular breathing to blow off CO<sub>2</sub> in metabolic acidosis (DKA, kidney failure).</li>
<li><b>Cheyne-Stokes</b>: cycles of increasing then decreasing depth with periods of apnea; heart failure, brain injury, near death.</li>
<li><b>Biot (ataxic)</b>: irregular breaths and pauses; brainstem damage, increased ICP.</li>
<li><b>Apnea</b>: absence of breathing.</li>
</ul>
<p><b>Chronic CO<sub>2</sub> retainers</b> (some severe COPD): titrate O<sub>2</sub> to the ordered target (often 88 to 92%) rather than maximizing it, and watch for drowsiness from rising CO<sub>2</sub>. Never withhold oxygen from a hypoxic client, though.</p>
<p><b>Obstructive sleep apnea</b>: snoring, witnessed apneas, daytime sleepiness, hypertension; treat with CPAP, weight loss; be careful with opioids and sedatives after surgery.</p>
<p><b>Hyperventilation from anxiety</b>: coach slow breathing; treat the cause and rule out hypoxia, PE and acidosis first.</p>`,
        `<p>The <b>pre-Bötzinger complex</b> (discovered 1991) is the kernel of inspiratory rhythm generation; its neurons express neurokinin-1 receptors and μ-opioid receptors, explaining why opioids slow breathing rate so selectively. Expiratory rhythm arises from a separate oscillator (the parafacial respiratory group, also involved in central CO<sub>2</sub> chemosensitivity via retrotrapezoid nucleus Phox2b neurons; PHOX2B mutations cause congenital central hypoventilation syndrome, "Ondine's curse").</p>
<p>The carotid body senses hypoxia in glomus cells via mitochondrial complex I and O<sub>2</sub>-sensitive K<sup>+</sup> channels, triggering depolarization and transmitter release (ATP, dopamine). Carotid body hyperactivity contributes to sympathetic overactivity in hypertension, heart failure and sleep apnea. In December 2024 the FDA approved the first drug for obstructive sleep apnea (tirzepatide, for adults with obesity), and hypoglossal nerve stimulation provides an implantable alternative for CPAP-intolerant patients.</p>`,
      ],
      remember: 'The drive to breathe is "CO2, not O2." Central chemoreceptors read CSF H+ (from CO2); peripheral (carotid and aortic bodies) kick in when PO2 falls below 60. Kussmaul = "Keto acid, Kidney failure: blowing off acid."',
    },
    {
      id: 'resp-disorders',
      title: 'Common respiratory disorders',
      levels: [
        `<p>Sometimes lungs get sick. In <b>asthma</b>, the airways get tight and swollen, making it hard to breathe and causing wheezing. Inhalers help open them. <b>Smoking</b> can slowly damage the lungs for good. <b>Pneumonia</b> is an infection that fills some air sacs with fluid, causing cough, fever and trouble breathing.</p>`,
        `<ul>
<li><b>Asthma</b>: airways become inflamed and narrow (bronchospasm, swelling, mucus) in response to triggers such as allergens, exercise, cold air, smoke and infections. Wheezing, cough, chest tightness, shortness of breath. Usually reversible.</li>
<li><b>COPD</b> (chronic obstructive pulmonary disease): long-term airflow limitation, mostly from <b>smoking</b>. Includes <b>emphysema</b> (destroyed alveolar walls, air trapping) and <b>chronic bronchitis</b> (productive cough for at least 3 months in 2 consecutive years). Not fully reversible.</li>
<li><b>Pneumonia</b>: infection of the lungs (bacteria, viruses, fungi) with fluid in the alveoli. Fever, productive cough, chest pain, crackles, low SpO<sub>2</sub>.</li>
<li><b>Tuberculosis</b> (TB): bacterial infection spread through the air. Cough over 3 weeks, night sweats, weight loss, coughing blood.</li>
<li><b>Lung cancer</b>: leading cause of cancer death; mostly smoking-related.</li>
<li><b>Cystic fibrosis</b>: inherited; thick, sticky mucus clogs lungs and pancreas.</li>
</ul>`,
        `<p><b>Asthma pathophysiology</b>: type 2 inflammation (mast cells, eosinophils, IgE) → bronchial smooth muscle constriction, mucosal edema and mucus plugs → airway narrowing, worse on <b>expiration</b> (wheezing, air trapping).</p>
<p><b>Emphysema</b>: protease destruction of alveolar walls (smoking; alpha-1 antitrypsin deficiency in some younger patients) → fewer, larger air spaces, less surface area, loss of elastic recoil → airways collapse on exhalation, <b>barrel chest</b>, pursed-lip breathing, "pink puffer."</p>
<p><b>Chronic bronchitis</b>: goblet cell hyperplasia, excess mucus, impaired cilia → chronic productive cough, frequent infections, hypoxemia, cyanosis, right heart failure (<b>cor pulmonale</b>), "blue bloater."</p>
<p><b>Pneumonia</b>: consolidation (alveoli filled with exudate) → impaired gas exchange; dullness to percussion and bronchial breath sounds over the area. Risk: older age, aspiration, immobility, smoking, ventilators, immunosuppression.</p>
<p><b>TB</b>: <i>Mycobacterium tuberculosis</i> is walled off in granulomas (latent infection, not contagious); it can reactivate (active TB, contagious). Screening with skin test or interferon-gamma release assay; diagnosis with sputum smears/culture and chest X-ray.</p>
<p><b>Cystic fibrosis</b>: autosomal recessive CFTR mutation → defective chloride transport → thick secretions; salty sweat (sweat chloride test).</p>`,
        `<p><b>Asthma care</b>:</p>
<ul>
<li><b>Rescue</b>: short-acting beta-2 agonist (albuterol) or, per newer guidelines, an inhaled steroid plus formoterol combination.</li>
<li><b>Controller</b>: inhaled corticosteroids (rinse mouth after use to prevent thrush).</li>
<li>With two inhalers: <b>bronchodilator first</b>, wait about 5 minutes, then the steroid.</li>
<li><b>Danger signs</b>: inability to speak in sentences, accessory muscle use, SpO<sub>2</sub> below 90%, and a <b>"silent chest"</b> (wheezing stops because air isn't moving): an emergency.</li>
</ul>
<p><b>COPD care</b>: smoking cessation (the single most effective intervention), bronchodilators, pulmonary rehab, vaccines (flu, pneumococcal, RSV, COVID-19), controlled oxygen, high-calorie small frequent meals, pursed-lip breathing, and early treatment of exacerbations.</p>
<p><b>Pneumonia care</b>: obtain sputum culture <b>before</b> the first antibiotic dose (don't delay antibiotics), oxygen, fluids, cough and deep breathing, ambulation, head of bed elevated, vaccines for prevention.</p>
<p><b>TB care</b>: airborne isolation in a negative-pressure room with N95 respirators until three negative sputum smears; multidrug therapy for 4 to 9 months (rifampin turns body fluids orange; isoniazid can cause hepatotoxicity and neuropathy, so give vitamin B6); <b>directly observed therapy</b> for adherence.</p>`,
        `<p>COPD is now viewed as heterogeneous with multiple "treatable traits": eosinophilic COPD responds to inhaled steroids (blood eosinophils of 300 or more predict benefit) and to biologics: <b>dupilumab</b> reduced exacerbations in type 2-high COPD (BOREAS, NOTUS) and was approved for COPD in 2024, followed by mepolizumab in 2025. <b>Ensifentrine</b>, an inhaled dual PDE3/PDE4 inhibitor, was approved in 2024 as the first novel COPD maintenance mechanism in decades. "Pre-COPD" and PRISm (preserved ratio impaired spirometry) identify at-risk people before classic obstruction appears.</p>
<p>In asthma, the GINA guidelines (since 2019) no longer recommend SABA-only treatment for adults and adolescents, because even mild asthma carries risk of severe exacerbations and death; as-needed low-dose ICS-formoterol (anti-inflammatory reliever) reduces severe exacerbations versus SABA alone. Biologics targeting IgE, IL-5, IL-4R&alpha; and TSLP can induce clinical remission in severe asthma, now a formal treatment goal.</p>`,
      ],
      clinical: `<p><b>A wheezing child who suddenly goes quiet is getting worse, not better.</b> A "silent chest" means so little air is moving that it can't make a wheeze. Look at effort, color, SpO<sub>2</sub> and ability to speak. Give the rescue treatment and call for help immediately.</p>`,
      remember: 'Emphysema "Pink Puffer" (thin, pursed lips, barrel chest); chronic bronchitis "Blue Bloater" (cyanotic, edematous, productive cough). Two inhalers: "Bronchodilator Before steroid" (open the door, then send in the cleaning crew). Rinse after steroid inhalers to prevent thrush.',
    },
  ],
  flashcards: [
    { front: 'Brainstem areas controlling breathing', back: 'Medulla oblongata (rhythm) and pons (smooths the pattern).' },
    { front: 'Strongest stimulus to breathe', back: 'Rising CO2 (detected as H+ in CSF by central chemoreceptors).' },
    { front: 'Peripheral chemoreceptor locations', back: 'Carotid and aortic bodies.' },
    { front: 'When does low O2 drive breathing?', back: 'When arterial PO2 falls below about 60 mmHg.' },
    { front: 'Hering-Breuer reflex', back: 'Stretch receptors prevent lung overinflation.' },
    { front: 'Effects of high altitude', back: 'Increased ventilation, more EPO and RBCs over days, increased 2,3-BPG.' },
    { front: 'Kussmaul respirations', back: 'Deep, rapid breathing to blow off CO2 in metabolic acidosis (DKA).' },
    { front: 'Cheyne-Stokes respirations', back: 'Crescendo-decrescendo breathing with periods of apnea; heart failure, brain injury, dying.' },
    { front: 'Opioid overdose reversal', back: 'Naloxone; monitor because it may wear off before the opioid.' },
    { front: 'Asthma triad', back: 'Bronchospasm, airway inflammation/edema, mucus.' },
    { front: 'Emphysema vs chronic bronchitis', back: 'Emphysema: destroyed alveoli, air trapping, barrel chest. Bronchitis: mucus, productive cough, cyanosis, cor pulmonale.' },
    { front: 'Silent chest in asthma', back: 'Ominous: so little airflow that wheezing stops. Emergency.' },
    { front: 'Order for two inhalers', back: 'Bronchodilator first, wait about 5 minutes, then inhaled steroid.' },
    { front: 'After an inhaled corticosteroid', back: 'Rinse mouth to prevent oral candidiasis (thrush).' },
    { front: 'Most effective COPD intervention', back: 'Smoking cessation.' },
    { front: 'Pneumonia: when to collect sputum culture', back: 'Before the first antibiotic dose, without delaying antibiotics.' },
    { front: 'Latent vs active TB', back: 'Latent: walled off, not contagious. Active: symptoms, contagious, airborne isolation.' },
    { front: 'Rifampin side effect to teach', back: 'Orange-red body fluids (urine, tears); can stain contact lenses.' },
    { front: 'Cystic fibrosis cause and test', back: 'Autosomal recessive CFTR mutation; sweat chloride test.' },
  ],
};
