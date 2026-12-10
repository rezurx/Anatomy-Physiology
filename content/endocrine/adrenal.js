export default {
  id: 'adrenal',
  title: 'The Adrenal Glands and Stress',
  summary: 'Adrenal cortex hormones (aldosterone, cortisol, androgens), the adrenal medulla, and their disorders.',
  objectives: [
    'Describe the zones of the adrenal cortex and the hormones each makes.',
    'Explain the actions of aldosterone and cortisol and how they are regulated.',
    'Compare Cushing syndrome and Addison disease and describe adrenal crisis.',
    'Describe the adrenal medulla and the stress response, including pheochromocytoma.',
  ],
  sections: [
    {
      id: 'adrenal-cortex',
      title: 'The adrenal cortex',
      figure: 'adrenal',
      levels: [
        `<p>On top of each kidney sits a small gland shaped like a little hat: the <b>adrenal gland</b>. Its outside part makes hormones that help your body handle stress, keep your blood pressure up and balance salt and water. One of them, <b>cortisol</b>, is your body's "stress hormone." It gives you energy when you are sick or hurt.</p>`,
        `<p>Each <b>adrenal gland</b> has two parts: the outer <b>cortex</b> and the inner <b>medulla</b>.</p>
<p>The <b>adrenal cortex</b> makes <b>steroid hormones</b> called corticosteroids:</p>
<ul>
<li><b>Mineralocorticoids</b>, mainly <b>aldosterone</b>: makes the kidneys <b>keep sodium</b> (and water with it) and <b>get rid of potassium</b>. This raises blood volume and blood pressure.</li>
<li><b>Glucocorticoids</b>, mainly <b>cortisol</b>: helps the body handle long-term stress by raising blood glucose, breaking down protein and fat for fuel, and <b>reducing inflammation and immune responses</b>.</li>
<li><b>Androgens</b> (sex hormones, mainly DHEA): contribute to pubic and underarm hair and sex drive, especially in females.</li>
</ul>`,
        `<p><b>Zones of the cortex</b> (outside in): <b>zona glomerulosa</b> (mineralocorticoids), <b>zona fasciculata</b> (glucocorticoids), <b>zona reticularis</b> (androgens).</p>
<p><b>Aldosterone regulation</b>: mainly by the <b>renin-angiotensin-aldosterone system (RAAS)</b> and blood <b>potassium</b>. Low blood pressure or low sodium delivery to the kidney causes the kidney to release <b>renin</b> → renin converts angiotensinogen (from the liver) to <b>angiotensin I</b> → <b>ACE</b> (mostly in the lungs) converts it to <b>angiotensin II</b>, a powerful vasoconstrictor that also stimulates aldosterone and thirst. <b>High K<sup>+</sup></b> directly stimulates aldosterone. <b>Atrial natriuretic peptide</b> (from a stretched heart) inhibits it. ACTH has only a minor effect.</p>
<p><b>Cortisol regulation</b>: the <b>HPA axis</b> (CRH → ACTH → cortisol) with negative feedback, a circadian peak in the early morning, and big increases during stress.</p>
<p><b>Cortisol effects</b>:</p>
<ul>
<li><b>Gluconeogenesis</b> in the liver; raises blood glucose (anti-insulin).</li>
<li>Breaks down muscle protein and mobilizes fat.</li>
<li><b>Anti-inflammatory and immunosuppressive</b>: stabilizes lysosomes, reduces prostaglandins and cytokines, lowers lymphocytes.</li>
<li><b>Permissive</b> for catecholamines: needed for normal vascular tone and blood pressure.</li>
<li>At high levels: suppresses bone formation and wound healing; affects mood and sleep.</li>
</ul>`,
        `<table><tr><th></th><th>Cushing syndrome (too much cortisol)</th><th>Addison disease (too little cortisol and aldosterone)</th></tr>
<tr><td>Common cause</td><td><b>Long-term glucocorticoid drugs</b>; pituitary adenoma (Cushing disease); adrenal tumor</td><td>Autoimmune destruction of the adrenal cortex; TB; abrupt steroid withdrawal causes secondary insufficiency</td></tr>
<tr><td>Look</td><td>Moon face, buffalo hump, central obesity with thin arms and legs, purple striae, thin fragile skin, easy bruising, acne, hirsutism</td><td><b>Bronze skin</b> hyperpigmentation (primary, from high ACTH), weight loss</td></tr>
<tr><td>Labs</td><td>High glucose, high sodium, <b>low potassium</b></td><td>Low glucose, <b>low sodium, high potassium</b></td></tr>
<tr><td>Body</td><td>Hypertension, fluid retention, osteoporosis, muscle wasting, infection risk, poor healing, mood swings</td><td>Hypotension, fatigue, weakness, salt craving, nausea, dehydration</td></tr>
<tr><td>Treatment</td><td>Taper drug, surgery for tumors</td><td>Lifelong hydrocortisone plus fludrocortisone</td></tr></table>
<p><b>Adrenal crisis</b> (acute adrenal insufficiency) is life-threatening: severe hypotension and shock, abdominal pain, vomiting, confusion, hypoglycemia, hyperkalemia. Triggers: infection, surgery, trauma, or <b>stopping steroids suddenly</b>. Treat with <b>IV hydrocortisone</b>, IV normal saline with dextrose, and fix the trigger.</p>
<p><b>Teaching for clients on long-term steroids or with Addison disease</b>: never stop steroids abruptly (taper); take with food in the morning; wear a medical alert ID; <b>"sick day rules"</b>: double or triple the dose during illness and fever as directed; carry an emergency hydrocortisone injection. Monitor for infection (signs may be masked), glucose, BP, weight and bone health.</p>
<p><b>Primary hyperaldosteronism</b> (Conn syndrome): hypertension with low potassium; treated with spironolactone or surgery.</p>`,
        `<p>Exogenous glucocorticoids are the most common cause of Cushing syndrome and of adrenal insufficiency (via HPA suppression); risk rises with doses equivalent to about 5 mg or more of prednisone daily for longer than 3 to 4 weeks, and with intra-articular, inhaled and topical routes more than once assumed. Joint Endocrine Society and ESE guidance (2024) recommends tapering and, when appropriate, morning cortisol testing before stopping, and stress-dose education for patients with possible suppression.</p>
<p>Endogenous Cushing is diagnosed with two of three screening tests (late-night salivary cortisol, 24-hour urine free cortisol, 1 mg overnight dexamethasone suppression), followed by ACTH to localize. Osilodrostat (an 11-beta-hydroxylase inhibitor) and relacorilant (a glucocorticoid receptor antagonist) expand medical options. Primary aldosteronism is far more common than once thought (perhaps 5 to 10% of hypertension, more in resistant hypertension) and is underscreened; aldosterone-to-renin ratio testing is recommended for all hypertensive patients in updated guidance, because targeted therapy (adrenalectomy or mineralocorticoid antagonists) reduces cardiovascular and kidney risk beyond BP lowering. Aldosterone synthase inhibitors (baxdrostat, lorundrostat) lowered BP in resistant hypertension in recent trials.</p>`,
      ],
      clinical: `<p><b>Never stop long-term steroids abruptly.</b> A client on prednisone for months who misses doses, vomits them up or has surgery can go into adrenal crisis: profound hypotension, hypoglycemia and shock. Notify the provider about missed doses and expect stress dosing for surgery and illness.</p>`,
      remember: 'Cortex zones and hormones: "GFR = Salt, Sugar, Sex" (Glomerulosa = mineralocorticoids/salt, Fasciculata = glucocorticoids/sugar, Reticularis = androgens/sex). "The deeper you go, the sweeter it gets." Cushing = too much cushion (moon face, hump); Addison = needs to "add" hormone (low BP, low sodium, high potassium, bronze skin).',
    },
    {
      id: 'adrenal-medulla',
      title: 'The adrenal medulla and the stress response',
      levels: [
        `<p>The inside of your adrenal gland makes <b>adrenaline</b>. When something scares you, like a big dog barking, adrenaline floods your body in seconds. Your heart races, you breathe faster and your muscles get ready to run. When the danger is gone, it fades away.</p>`,
        `<p>The <b>adrenal medulla</b> is part of the <b>sympathetic nervous system</b>. When sympathetic nerves stimulate it, it releases <b>epinephrine</b> (adrenaline, about 80%) and <b>norepinephrine</b> (about 20%) into the blood.</p>
<p>These hormones cause the <b>fight-or-flight</b> response:</p>
<ul>
<li>Faster, stronger heartbeat and higher blood pressure.</li>
<li>Wider airways and faster breathing.</li>
<li>More blood sent to muscles, less to the gut and skin.</li>
<li>Higher blood glucose for quick energy.</li>
<li>Dilated pupils and heightened alertness.</li>
</ul>`,
        `<p><b>Stress response</b> (general adaptation syndrome) has phases:</p>
<ol>
<li><b>Alarm reaction</b>: the hypothalamus triggers the sympathetic system and adrenal medulla; epinephrine and norepinephrine produce fight-or-flight within seconds. Glycogen breakdown raises glucose.</li>
<li><b>Resistance</b>: if stress continues, the hypothalamus releases CRH (and GHRH and TRH). ACTH drives cortisol release; aldosterone rises (via RAAS) to conserve sodium and water and support blood pressure. Cortisol provides fuel through gluconeogenesis and protein and fat breakdown.</li>
<li><b>Exhaustion</b>: with prolonged stress, body reserves run low; long-term high cortisol causes immune suppression, muscle wasting, hyperglycemia, hypertension and poor healing.</li>
</ol>
<p>Catecholamines are made from tyrosine (tyrosine → DOPA → dopamine → norepinephrine → epinephrine). Cortisol from the cortex passes into the medulla and increases the enzyme that converts norepinephrine into epinephrine, linking the two parts of the gland.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li><b>Pheochromocytoma</b>: a catecholamine-secreting tumor of the medulla. Classic triad: <b>episodic headache, sweating and palpitations</b>, with severe hypertension spikes. Diagnose with plasma or urine metanephrines. Before surgery, the client gets an <b>alpha blocker first</b>, then a beta blocker. <b>Do not palpate the abdomen</b> because pressure on the tumor can trigger a hypertensive crisis.</li>
<li><b>Chronic stress</b> contributes to hypertension, hyperglycemia, poor sleep and infection risk. Teach stress management, sleep hygiene and exercise.</li>
<li>Hospitalized clients are under physiological stress: expect higher glucose and BP; protect sleep; manage pain and anxiety.</li>
<li><b>Epinephrine</b> as a drug: anaphylaxis (IM), cardiac arrest (IV), and combined with local anesthetics to reduce bleeding and prolong numbness (not in fingers, toes, nose, ears or penis traditionally, although newer evidence supports safety in digits).</li>
</ul>`,
        `<p>Pheochromocytomas and paragangliomas have the highest heritability of any human tumor: about 30 to 40% carry germline mutations (SDHx, VHL, RET in MEN2, NF1), so genetic testing is recommended for all patients. Plasma free metanephrines are the most sensitive test because metanephrines are produced continuously within tumor cells, unlike episodic catecholamine release. SDHB-mutated tumors have high metastatic risk.</p>
<p>The allostatic load concept frames chronic stress as cumulative physiological wear across neuroendocrine, cardiovascular and metabolic systems. Glucocorticoid receptor resistance in chronically stressed immune cells may paradoxically allow inflammation to persist despite high cortisol. In critical illness, relative adrenal insufficiency is debated; trials of hydrocortisone in septic shock (ADRENAL, APROCCHSS) showed faster shock reversal, with mortality benefit only when combined with fludrocortisone in APROCCHSS.</p>`,
      ],
      remember: 'Medulla = "Middle = Mad (fight or flight)"; cortex = "Coat (outer) = Cortisol." Pheochromocytoma "5 Ps": Pressure (BP), Pain (headache), Perspiration, Palpitations, Pallor. "Alpha before beta" before surgery.',
    },
  ],
  flashcards: [
    { front: 'Adrenal cortex zones and hormones', back: 'Glomerulosa: aldosterone. Fasciculata: cortisol. Reticularis: androgens.' },
    { front: 'Aldosterone action', back: 'Kidneys retain Na+ and water and excrete K+; raises blood volume and pressure.' },
    { front: 'Main triggers for aldosterone', back: 'Angiotensin II (RAAS) and high potassium.' },
    { front: 'RAAS sequence', back: 'Renin converts angiotensinogen to angiotensin I; ACE converts it to angiotensin II; angiotensin II constricts vessels and triggers aldosterone.' },
    { front: 'Cortisol effects', back: 'Raises glucose (gluconeogenesis), breaks down protein and fat, anti-inflammatory, immunosuppressive.' },
    { front: 'Cushing syndrome signs', back: 'Moon face, buffalo hump, central obesity, purple striae, hyperglycemia, hypertension, hypokalemia, infection risk.' },
    { front: 'Addison disease signs', back: 'Hypotension, fatigue, weight loss, bronze skin, hyponatremia, hyperkalemia, hypoglycemia, salt craving.' },
    { front: 'Adrenal crisis treatment', back: 'IV hydrocortisone, IV saline with dextrose, treat trigger.' },
    { front: 'Sick day rule for steroid-dependent clients', back: 'Increase the steroid dose during illness as directed; never stop abruptly.' },
    { front: 'Most common cause of Cushing syndrome', back: 'Long-term glucocorticoid medication.' },
    { front: 'Adrenal medulla hormones', back: 'Epinephrine (about 80%) and norepinephrine.' },
    { front: 'Three stages of the stress response', back: 'Alarm, resistance, exhaustion.' },
    { front: 'Pheochromocytoma triad', back: 'Episodic headache, sweating, palpitations (with hypertension).' },
    { front: 'Pheochromocytoma nursing precaution', back: 'Do not palpate the abdomen; alpha blocker before beta blocker.' },
  ],
};
