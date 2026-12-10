export default {
  id: 'fluid-electrolytes',
  title: 'Body Fluids and Electrolytes',
  summary: 'Where the body\'s water is, how it moves and is balanced, what each major electrolyte does, and what happens when levels run too high or too low.',
  objectives: [
    'Describe the fluid compartments and the forces that move water between them.',
    'Explain how water intake and output are balanced, and recognize fluid deficit and excess.',
    'Describe the roles, normal ranges and regulation of sodium, potassium, calcium, magnesium, chloride and phosphate.',
    'Recognize signs and treatments of common electrolyte imbalances and choose among IV fluid types.',
  ],
  sections: [
    {
      id: 'fluid-compartments',
      title: 'Fluid compartments and water balance',
      figure: 'fluidCompartments',
      levels: [
        `<p>More than half of your body is <b>water</b>! Most of it is tucked inside your cells, like juice inside grapes. The rest is outside the cells: some is in your blood, and some fills the tiny spaces between cells. Every day you lose water when you pee, sweat and even breathe out, and you get water back by drinking and eating. When you don't drink enough, your brain makes you feel <b>thirsty</b>.</p>`,
        `<p>Water is about <b>60%</b> of body weight in a young adult man, a little less in women (more fat, which holds little water) and older adults, and about <b>75%</b> in infants (who dehydrate quickly).</p>
<p><b>Two main compartments</b>:</p>
<ul>
<li><b>Intracellular fluid</b> (ICF): inside cells, about <b>two-thirds</b> of body water.</li>
<li><b>Extracellular fluid</b> (ECF): outside cells, about <b>one-third</b>. It includes:
<ul><li><b>Interstitial fluid</b> (between cells), about three-quarters of the ECF.</li>
<li><b>Plasma</b> (fluid part of blood), about one-quarter of the ECF.</li>
<li>Small amounts of other fluids (cerebrospinal, joint, eye fluids).</li></ul></li>
</ul>
<p><b>Water balance</b>: intake (about 2.5 L a day from drinks, food and metabolism) must equal output (urine, sweat, breath and feces). <b>Thirst</b> (from the hypothalamus) and <b>ADH</b> are the main controls.</p>
<p>Water moves between compartments by <b>osmosis</b>, following solutes, especially sodium.</p>`,
        `<p><b>Daily water balance</b> (typical adult, about 2,500 mL):</p>
<ul>
<li>Intake: drinks about 1,600 mL, food about 700 mL, <b>metabolic water</b> (from cellular respiration) about 200 mL.</li>
<li>Output: urine about 1,500 mL, skin about 600 mL, lungs about 300 mL, feces about 100 mL. Skin and lung losses are <b>insensible</b> (not noticed) and rise with fever, burns and fast breathing.</li>
</ul>
<p><b>Thirst</b>: hypothalamic osmoreceptors respond to a rise of just 1 to 2% in plasma osmolality; low blood volume (via angiotensin II) and a dry mouth also trigger it. Drinking relieves thirst before the water is absorbed (from stretch of the stomach and moistening of the mouth), which prevents overdrinking.</p>
<p><b>Composition</b>: the ECF is rich in <b>Na<sup>+</sup></b>, <b>Cl<sup>-</sup></b> and <b>HCO<sub>3</sub><sup>-</sup></b>; the ICF is rich in <b>K<sup>+</sup></b>, <b>Mg<sup>2+</sup></b>, <b>phosphate</b> and proteins. The Na<sup>+</sup>/K<sup>+</sup> pump maintains this difference. Because sodium is the main ECF solute, <b>sodium determines where water goes</b>: "water follows salt."</p>
<p><b>Between plasma and interstitial fluid</b> (Starling forces): capillary <b>hydrostatic pressure</b> pushes fluid out; plasma protein (<b>oncotic</b>) pressure pulls it in; lymph returns the extra. <b>Edema</b> results from:</p>
<ul>
<li>raised capillary pressure (heart failure, venous clots, fluid overload),</li>
<li>low plasma proteins (liver failure, malnutrition, nephrotic syndrome),</li>
<li>leaky capillaries (inflammation, burns, sepsis),</li>
<li>blocked lymph drainage (lymph node removal).</li>
</ul>`,
        `<p><b>Fluid volume deficit</b> (hypovolemia): thirst, dry mucous membranes, decreased skin turgor (less reliable in older adults), <b>tachycardia</b>, weak pulse, <b>orthostatic hypotension</b>, low urine output with high specific gravity, rising BUN and hematocrit (hemoconcentration), weight loss, and in infants a sunken fontanel and no tears. Older adults may show confusion.</p>
<p><b>Fluid volume excess</b> (hypervolemia): <b>weight gain</b>, edema, <b>crackles</b> in the lungs, shortness of breath, <b>jugular venous distention</b>, bounding pulse, hypertension, low BUN and hematocrit (hemodilution).</p>
<p><b>Daily weight</b> is the best indicator of fluid change: 1 L of fluid ≈ 1 kg ≈ 2.2 lb. Weigh at the same time, on the same scale, in similar clothing.</p>
<p><b>IV fluid types</b>:</p>
<ul>
<li><b>Isotonic</b> (0.9% NaCl, lactated Ringer's): stay in the ECF and expand blood volume; used for dehydration, blood loss and shock. Watch for overload in heart failure.</li>
<li><b>Hypotonic</b> (0.45% NaCl): water shifts into cells; used for cellular dehydration (hypernatremia). Avoid with increased intracranial pressure or burns.</li>
<li><b>Hypertonic</b> (3% NaCl): pulls water out of cells; for severe symptomatic hyponatremia or cerebral edema, given slowly with close sodium monitoring, often through a central line.</li>
<li><b>D5W</b>: isotonic in the bag but, once the glucose is used, acts as free water (hypotonic).</li>
</ul>`,
        `<p>The classic Starling picture (filtration at the arterial end, reabsorption at the venous end) has been revised. The <b>endothelial glycocalyx</b>, a gel of proteoglycans lining capillaries, creates the effective oncotic barrier, and the oncotic pressure that matters is the one just beneath it, not in the whole interstitium. Levick and Michel (2010) concluded that in most tissues at steady state there is little or no venous-end reabsorption: nearly all filtered fluid returns via <b>lymph</b>. This "no-absorption rule" helps explain why infusing albumin often fails to pull edema back into vessels, and why glycocalyx injury in sepsis contributes to capillary leak.</p>
<p>Fluid type matters in critical illness: large volumes of 0.9% saline (154 mEq/L each of Na<sup>+</sup> and Cl<sup>-</sup>) cause <b>hyperchloremic metabolic acidosis</b> and may impair kidney perfusion. The SMART trial (NEJM, 2018) found that balanced crystalloids (lactated Ringer's, Plasma-Lyte) modestly reduced a composite of death, new dialysis and persistent kidney dysfunction compared with saline in ICU patients, although later large trials (BaSICS, PLUS) found smaller or no differences. Work by Titze and colleagues using <sup>23</sup>Na MRI showed that skin and muscle can store sodium nonosmotically, bound to glycosaminoglycans, challenging the idea that sodium balance is fully explained by water balance.</p>`,
      ],
      clinical: `<p><b>Daily weight beats intake and output.</b> A gain of 1 kg (2.2 lb) is about 1 liter of retained fluid. In heart failure and kidney disease, weigh every morning after voiding, before breakfast, on the same scale, and report a rapid gain (often more than 2 to 3 lb in a day or 5 lb in a week).</p>`,
      remember: 'Body water "60-40-20": 60% of body weight is water, 40% is ICF, 20% is ECF. "Water follows salt." Hypovolemia: "dry and fast" (dry mouth, fast pulse). Hypervolemia: "wet and heavy" (crackles, weight gain). "A liter is a kilo is 2.2 pounds."',
    },
    {
      id: 'electrolytes',
      title: 'The major electrolytes',
      figure: 'electrolyteTable',
      levels: [
        `<p>Some of the tiny things dissolved in your body water are <b>electrolytes</b>, like salt. They carry tiny electric charges, and your nerves and muscles, including your heart, use them to send signals. You need just the right amount of each. Too much or too little can make muscles weak or twitchy, and it can even make your heartbeat go wrong. Foods like bananas, milk and salty snacks give you different electrolytes.</p>`,
        `<p><b>Electrolytes</b> are substances that form charged particles (<b>ions</b>) in water. They control fluid balance, nerve and muscle function, and acid-base balance. Key ones (typical adult blood ranges):</p>
<ul>
<li><b>Sodium</b> (Na<sup>+</sup>), 135 to 145 mEq/L: main ECF ion; controls water balance and nerve impulses.</li>
<li><b>Potassium</b> (K<sup>+</sup>), 3.5 to 5.0 mEq/L: main ICF ion; critical for heart rhythm and muscle function.</li>
<li><b>Calcium</b> (Ca<sup>2+</sup>), about 8.5 to 10.5 mg/dL: bones and teeth, muscle contraction, nerve signals, blood clotting.</li>
<li><b>Magnesium</b> (Mg<sup>2+</sup>), about 1.5 to 2.5 mg/dL: enzymes, nerves, muscles and heart rhythm.</li>
<li><b>Chloride</b> (Cl<sup>-</sup>), 98 to 106 mEq/L: follows sodium; part of stomach acid.</li>
<li><b>Phosphate</b>, about 2.5 to 4.5 mg/dL: bones, ATP, buffers. It rises when calcium falls, and vice versa.</li>
<li><b>Bicarbonate</b> (HCO<sub>3</sub><sup>-</sup>), 22 to 26 mEq/L: the main buffer in blood.</li>
</ul>
<p>Labs and textbooks vary slightly in their exact ranges.</p>`,
        `<p><b>Regulation</b>:</p>
<ul>
<li><b>Sodium</b>: aldosterone (saves Na<sup>+</sup>), ANP (dumps Na<sup>+</sup>); plasma sodium concentration mostly reflects <b>water</b> balance (ADH and thirst).</li>
<li><b>Potassium</b>: aldosterone (excretes K<sup>+</sup>); <b>insulin</b>, epinephrine and <b>alkalosis</b> shift K<sup>+</sup> into cells; <b>acidosis</b> and cell damage (crush injury, burns, hemolysis) shift it out. The kidneys excrete about 90% of daily K<sup>+</sup>.</li>
<li><b>Calcium</b>: <b>PTH</b> raises blood calcium (bone resorption, kidney reabsorption, vitamin D activation); <b>calcitonin</b> lowers it slightly; <b>calcitriol</b> increases gut absorption. About 40% of blood calcium is bound to albumin, so low albumin lowers total calcium without changing the active ionized calcium.</li>
<li><b>Magnesium</b>: kidney handling (much is reabsorbed in the thick ascending limb). Low magnesium makes low potassium and low calcium hard to correct.</li>
<li><b>Chloride</b> follows sodium and moves opposite to bicarbonate.</li>
<li><b>Phosphate</b>: PTH increases its excretion; the kidneys clear it, so it rises in CKD.</li>
</ul>
<p><b>Why imbalances affect excitability</b>: K<sup>+</sup> sets the resting membrane potential, so both high and low K<sup>+</sup> disturb heart rhythm. Ca<sup>2+</sup> stabilizes sodium channels: low calcium makes nerves fire too easily (<b>tetany</b>), and high calcium makes them sluggish.</p>`,
        `<p><b>Hyponatremia</b> (under 135): headache, confusion, nausea, seizures. Causes: SIADH, excess water, diuretics, vomiting. Correct chronic hyponatremia slowly (usually no more than 8 mEq/L in 24 hours) to avoid <b>osmotic demyelination</b>. <b>Hypernatremia</b> (over 145): thirst, restlessness, confusion; often in older adults or anyone who cannot reach water.</p>
<p><b>Hypokalemia</b> (under 3.5): muscle weakness, cramps, constipation, flat T waves and <b>U waves</b>, arrhythmias; increases <b>digoxin toxicity</b>. Causes: loop and thiazide diuretics, vomiting, NG suction, diarrhea. <b>IV potassium is never given IV push</b>; dilute it and infuse slowly with a pump (commonly no faster than 10 mEq/hr peripherally per policy); check urine output first. Oral K<sup>+</sup> with food and water.</p>
<p><b>Hyperkalemia</b> (over 5.0): weakness, paresthesias, <b>peaked T waves</b>, wide QRS, cardiac arrest. Causes: kidney failure, potassium-sparing diuretics, ACE inhibitors, acidosis, cell destruction. Rule out a hemolyzed sample. Treatment: <b>calcium gluconate</b> (protects the heart), <b>insulin with dextrose</b> and albuterol (shift K<sup>+</sup> into cells), potassium binders or dialysis (remove it).</p>
<p><b>Hypocalcemia</b>: tingling around the mouth, muscle cramps, <b>Chvostek</b> sign (facial twitch when tapping the cheek), <b>Trousseau</b> sign (hand spasm with a BP cuff), prolonged QT, seizures. Watch after <b>thyroid or parathyroid surgery</b>. <b>Hypercalcemia</b> ("stones, bones, groans, psychiatric overtones"): kidney stones, bone pain, constipation, confusion; causes include cancer and hyperparathyroidism.</p>
<p><b>Hypomagnesemia</b>: tremors, hyperreflexia, <b>torsades de pointes</b>; common with alcohol use disorder and long-term PPIs. <b>Hypermagnesemia</b> (kidney failure, IV magnesium sulfate for preeclampsia): loss of deep tendon reflexes, respiratory depression; antidote is <b>calcium gluconate</b>.</p>`,
        `<p>Plasma sodium reflects the ratio of total exchangeable cations to total body water, formalized in the <b>Edelman equation</b> (Na<sub>plasma</sub> ≈ [Na<sub>e</sub> + K<sub>e</sub>] / TBW − constant). This is why potassium replacement raises serum sodium, and why hyponatremia is fundamentally a disorder of water. In hyponatremia, brain cells adapt over about 48 hours by exporting osmolytes (myo-inositol, glutamine, taurine); rapid correction then shrinks cells, injuring oligodendrocytes in the pons and elsewhere (<b>osmotic demyelination syndrome</b>). Guidelines therefore cap correction, and "desmopressin clamp" strategies are used to prevent overcorrection.</p>
<p>Hyperkalemia management has changed with newer binders: <b>patiromer</b> (2015) and <b>sodium zirconium cyclosilicate</b> (2018) exchange K<sup>+</sup> in the gut more predictably than sodium polystyrene sulfonate, which is linked to intestinal necrosis. Their main use is enabling continued RAAS inhibition in CKD and heart failure. Calcium's protective effect works not by lowering K<sup>+</sup> but by restoring the gap between resting membrane potential and threshold, stabilizing myocardial excitability within minutes. Magnesium is needed for the Na<sup>+</sup>/K<sup>+</sup> ATPase and normally blocks ROMK channels in the kidney; when magnesium is low, potassium wastes through these channels, explaining refractory hypokalemia.</p>`,
      ],
      clinical: `<p><b>Potassium can stop a heart: never push it.</b> IV potassium must be diluted and run on a pump at the rate your policy allows, never as an IV push or bolus. Before giving it, confirm adequate urine output, and put the client on a cardiac monitor when replacing large amounts or when levels are dangerous.</p>`,
      remember: 'Normal "135-145 sodium, 3.5-5 potassium": "Sodium is the big spender, potassium the tiny tyrant." Low Ca2+: "CATS" (Convulsions, Arrhythmias, Tetany, Spasms and stridor). High Ca2+: "Stones, bones, groans, psychiatric overtones." Hyperkalemia treatment: "C BIG K Drop" (Calcium, Bicarbonate, Insulin, Glucose, Kayexalate or other binder, Dialysis).',
    },
  ],
  flashcards: [
    { front: 'Percent of adult body weight that is water', back: 'About 60% (higher in infants, lower in women and older adults).' },
    { front: 'ICF vs ECF share of body water', back: 'ICF about two-thirds; ECF about one-third.' },
    { front: 'Two main parts of the ECF', back: 'Interstitial fluid (about three-quarters) and plasma (about one-quarter).' },
    { front: 'Main ECF cation vs main ICF cation', back: 'Sodium outside cells; potassium inside cells.' },
    { front: 'Insensible water loss', back: 'Unnoticed loss through skin and lungs; rises with fever and rapid breathing.' },
    { front: 'Thirst center', back: 'The hypothalamus (osmoreceptors).' },
    { front: 'Four causes of edema', back: 'Raised capillary pressure, low plasma proteins, leaky capillaries, blocked lymph drainage.' },
    { front: 'Best indicator of fluid gain or loss', back: 'Daily weight: 1 kg (2.2 lb) is about 1 L of fluid.' },
    { front: 'Signs of fluid volume deficit', back: 'Thirst, dry mucosa, tachycardia, orthostatic hypotension, low urine output, high specific gravity.' },
    { front: 'Signs of fluid volume excess', back: 'Weight gain, edema, crackles, JVD, bounding pulse, hypertension.' },
    { front: 'Isotonic IV fluids', back: '0.9% NaCl and lactated Ringer\'s; expand ECF volume.' },
    { front: 'Normal sodium', back: '135 to 145 mEq/L.' },
    { front: 'Normal potassium', back: '3.5 to 5.0 mEq/L.' },
    { front: 'Normal total calcium', back: 'About 8.5 to 10.5 mg/dL.' },
    { front: 'ECG sign of hyperkalemia', back: 'Tall, peaked T waves (then wide QRS).' },
    { front: 'ECG sign of hypokalemia', back: 'Flat T waves and U waves.' },
    { front: 'Chvostek and Trousseau signs indicate...', back: 'Hypocalcemia.' },
    { front: 'First drug to protect the heart in severe hyperkalemia', back: 'IV calcium gluconate.' },
    { front: 'Antidote for magnesium toxicity', back: 'Calcium gluconate.' },
    { front: 'Can IV potassium be given IV push?', back: 'Never. Dilute it and infuse slowly on a pump.' },
  ],
};
