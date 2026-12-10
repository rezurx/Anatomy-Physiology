export default {
  id: 'blood-pressure',
  title: 'Blood Pressure, Its Regulation and Shock',
  summary: 'What blood pressure is, how flow and resistance relate, how the nervous system, kidneys and hormones control BP, and hypertension and shock.',
  objectives: [
    'Define systolic, diastolic, pulse and mean arterial pressure.',
    'Relate blood flow, pressure and resistance, and the factors that change resistance.',
    'Explain short-term (baroreceptor) and long-term (renal, hormonal) BP regulation including RAAS.',
    'Recognize hypertension and the types and stages of shock.',
  ],
  sections: [
    {
      id: 'bp-flow',
      title: 'Blood pressure, flow and resistance',
      levels: [
        `<p><b>Blood pressure</b> is how hard your blood pushes on the walls of your blood tubes. It is like water pressure in a garden hose. When the heart squeezes, the pressure goes up (the top number). When the heart rests, it goes down (the bottom number). A normal blood pressure for a grown-up is about 120 over 80.</p>`,
        `<p><b>Blood pressure (BP)</b> is the force of blood against vessel walls, measured in <b>mmHg</b>. Clinically, "BP" means pressure in large arteries such as the brachial artery.</p>
<ul>
<li><b>Systolic pressure</b>: the peak, when the ventricles contract (about 120 or less).</li>
<li><b>Diastolic pressure</b>: the lowest, when the ventricles relax (about 80 or less).</li>
</ul>
<p>BP is highest in the aorta and drops as blood moves through the arterioles, capillaries and veins. It is nearly zero by the time blood reaches the right atrium.</p>
<p><b>Normal adult BP</b> (AHA/ACC): under 120/80. Elevated: 120 to 129 systolic with diastolic under 80. Stage 1 hypertension: 130 to 139 or 80 to 89. Stage 2: 140/90 or higher.</p>
<p>Blood flows from areas of higher pressure to lower pressure. <b>Resistance</b> (friction) opposes flow.</p>`,
        `<p><b>Key formulas</b>:</p>
<ul>
<li><b>Pulse pressure</b> = systolic − diastolic (about 40 mmHg). Widened in aortic regurgitation, stiff arteries and increased intracranial pressure; narrowed in shock, cardiac tamponade and heart failure.</li>
<li><b>Mean arterial pressure (MAP)</b> ≈ diastolic + 1/3 pulse pressure. For 120/80, MAP ≈ 93. MAP of at least <b>65 mmHg</b> is generally needed to perfuse organs.</li>
<li><b>Flow</b> = pressure difference ÷ resistance.</li>
<li><b>BP = cardiac output × peripheral resistance</b>.</li>
</ul>
<p><b>Factors that affect resistance</b>:</p>
<ul>
<li><b>Vessel diameter</b>: the most important and most adjustable. Resistance varies with 1/radius<sup>4</sup> (Poiseuille), so halving the radius increases resistance 16 times.</li>
<li><b>Blood viscosity</b>: raised by polycythemia and dehydration; lowered by anemia.</li>
<li><b>Vessel length</b>: more length (weight gain adds vessels) means more resistance.</li>
</ul>
<p><b>Velocity</b> is slowest in the capillaries because their total cross-sectional area is largest, giving time for exchange.</p>`,
        `<p><b>Measuring BP accurately</b>:</p>
<ul>
<li>Client seated 5 minutes, back supported, feet flat, legs uncrossed, arm supported at <b>heart level</b>, no caffeine, exercise or smoking for 30 minutes, empty bladder.</li>
<li><b>Cuff size</b>: bladder encircles about 80% of the arm. A cuff <b>too small</b> gives a falsely <b>high</b> reading; too large gives a falsely low reading.</li>
<li>Arm below heart level reads high; above heart level reads low.</li>
<li><b>Orthostatic hypotension</b>: a drop of 20 or more systolic or 10 or more diastolic within 3 minutes of standing (often with a rise in heart rate and dizziness). Common with dehydration, antihypertensives and older age. Teach clients to <b>rise slowly</b> and sit at the edge of the bed first.</li>
</ul>
<p><b>Hypertension</b> is often silent ("the silent killer"), damaging the heart (LV hypertrophy, heart failure, MI), brain (stroke), kidneys (CKD), eyes (retinopathy) and arteries. Lifestyle: weight loss, <b>DASH diet</b>, sodium restriction, potassium-rich foods (if kidneys are healthy), exercise, limit alcohol, stop smoking.</p>
<p>Common drug classes: thiazide diuretics, ACE inhibitors ("-pril"; dry cough, angioedema, hyperkalemia), ARBs ("-sartan"), calcium channel blockers ("-dipine"; ankle edema), beta blockers ("-olol").</p>
<p><b>Hypertensive emergency</b>: severe BP (often above 180/120) <b>with organ damage</b> (chest pain, neuro changes, kidney injury). Lower MAP by no more than about 25% in the first hour to avoid stroke from underperfusion.</p>`,
        `<p>The Poiseuille relationship is an idealization (laminar flow, Newtonian fluid, rigid tubes); in reality blood viscosity is shear-dependent and falls in small vessels (<b>Fåhræus-Lindqvist effect</b>, as RBCs migrate to the center, leaving a cell-free plasma layer at the wall), and flow can become turbulent at high velocity (Reynolds number above about 2,000), producing bruits and murmurs and promoting endothelial injury.</p>
<p>Hypertension trials support intensive targets for many patients: <b>SPRINT</b> (2015) showed a systolic target under 120 reduced cardiovascular events and mortality versus under 140 in high-risk adults, and ESPRIT and BPROAD supported similar benefits in broader and diabetic populations. The 2025 AHA/ACC guideline retained a target under 130/80 for most adults and added the PREVENT risk equations. Resistant hypertension has new options: aprocitentan (dual endothelin antagonist, approved 2024), aldosterone synthase inhibitors (baxdrostat, lorundrostat) and zilebesiran, an siRNA against hepatic angiotensinogen given every 6 months; renal denervation was FDA approved in 2023.</p>`,
      ],
      remember: 'BP = CO x resistance. MAP = DBP + 1/3 (SBP - DBP); keep it 65 or higher. Cuff too small reads too high ("tight cuff, high number"). Radius to the 4th power: a little squeeze makes a big difference.',
    },
    {
      id: 'bp-regulation',
      title: 'Regulating blood pressure and shock',
      figure: 'raas',
      levels: [
        `<p>Your body checks your blood pressure all the time with tiny sensors in your neck and chest. If pressure drops, like when you stand up fast, your brain tells your heart to beat faster and your blood tubes to squeeze tighter. Your kidneys help too, by holding on to more water. If someone loses a lot of blood and the body can't keep the pressure up, they go into <b>shock</b>, which is an emergency.</p>`,
        `<p>BP is controlled by:</p>
<ul>
<li><b>The nervous system</b> (fast, seconds): <b>baroreceptors</b> (pressure sensors) in the <b>carotid sinus</b> and <b>aortic arch</b> send signals to the cardiovascular center in the <b>medulla oblongata</b>. Low BP → more sympathetic activity → faster heart rate, stronger contractions and vasoconstriction → BP rises.</li>
<li><b>Hormones</b> (minutes to hours): epinephrine and norepinephrine raise BP; <b>angiotensin II</b>, <b>aldosterone</b> and <b>ADH</b> raise BP; <b>ANP</b> from the heart lowers it.</li>
<li><b>The kidneys</b> (long-term, days): adjust blood volume by keeping or getting rid of water and salt.</li>
</ul>
<p><b>Shock</b> is when tissues don't get enough blood flow (perfusion) to meet their needs. Signs: low BP, fast weak pulse, fast breathing, pale cool clammy skin, low urine output, confusion and anxiety.</p>`,
        `<p><b>Renin-angiotensin-aldosterone system (RAAS)</b>:</p>
<ol>
<li>Low BP or low blood volume (sensed by kidney juxtaglomerular cells) → kidneys release <b>renin</b>.</li>
<li>Renin converts liver-made <b>angiotensinogen</b> to <b>angiotensin I</b>.</li>
<li><b>ACE</b> (angiotensin-converting enzyme, mainly in the lungs) converts it to <b>angiotensin II</b>.</li>
<li>Angiotensin II: powerful <b>vasoconstriction</b>; stimulates <b>aldosterone</b> (adrenal cortex: keep Na<sup>+</sup> and water, excrete K<sup>+</sup>); stimulates <b>ADH</b> and <b>thirst</b>.</li>
<li>Result: higher resistance and higher blood volume → BP rises.</li>
</ol>
<p><b>ADH</b> (vasopressin) from the posterior pituitary makes kidneys reabsorb water; in large amounts it also constricts vessels. <b>ANP</b> and BNP from stretched heart chambers cause salt and water loss and vasodilation, opposing RAAS.</p>
<p><b>Types of shock</b>:</p>
<ul>
<li><b>Hypovolemic</b>: loss of volume (hemorrhage, burns, vomiting, diarrhea).</li>
<li><b>Cardiogenic</b>: pump failure (large MI, heart failure).</li>
<li><b>Distributive</b>: massive vasodilation: <b>septic</b> (infection), <b>anaphylactic</b> (allergy), <b>neurogenic</b> (spinal cord injury: low BP with <b>bradycardia</b> and warm skin).</li>
<li><b>Obstructive</b>: blocked flow (pulmonary embolism, tension pneumothorax, cardiac tamponade).</li>
</ul>`,
        `<p><b>Stages of shock</b>: compensated (BP may still be normal; tachycardia, anxiety, cool skin, decreased urine output) → progressive (falling BP, MAP below 65, acidosis, rising lactate, organ dysfunction) → refractory (irreversible). <b>Tachycardia and restlessness come before hypotension</b>: catch shock early.</p>
<p><b>Nursing priorities</b>: ABCs, oxygen, two large-bore IVs, fluid resuscitation (except cardiogenic: cautious fluids), monitor MAP, heart rate, urine output (goal at least <b>0.5 mL/kg/h</b>), mental status, lactate. Position supine (modified Trendelenburg with legs raised may help in hypovolemia; head of bed raised in cardiogenic shock with pulmonary edema).</p>
<p><b>Sepsis bundle</b> (hour-1): lactate, <b>blood cultures before antibiotics</b>, broad-spectrum antibiotics, 30 mL/kg crystalloid for hypotension or lactate 4 or higher, vasopressors (<b>norepinephrine first</b>) to keep MAP 65 or higher.</p>
<p><b>Anaphylaxis</b>: <b>IM epinephrine</b> (0.3 to 0.5 mg of 1 mg/mL in the anterolateral thigh for adults) first, then airway, oxygen, fluids, antihistamines and steroids as adjuncts. Teach EpiPen use.</p>
<p><b>Vasopressor safety</b>: infuse through a central line when possible; with a peripheral line, use a large proximal vein and check the site often. If extravasation occurs, stop the infusion and expect <b>phentolamine</b> to be injected locally.</p>
<p><b>ACE inhibitors and ARBs</b> block RAAS, lowering BP and protecting kidneys and heart, but can raise potassium and creatinine; they are contraindicated in pregnancy.</p>`,
        `<p>RAAS is more complex than the linear cascade: <b>ACE2</b> converts angiotensin II to angiotensin-(1-7), which acts on the Mas receptor to cause vasodilation and anti-fibrotic effects (the "protective arm"); ACE2 is also the SARS-CoV-2 entry receptor. Aldosterone has non-epithelial effects on heart and vessels (inflammation, fibrosis), which explains the mortality benefit of mineralocorticoid antagonists beyond diuresis. <b>Aldosterone escape</b> limits long-term ACE inhibitor effects.</p>
<p>The baroreflex resets: within days of sustained hypertension the operating point shifts upward, so baroreceptors defend the higher pressure, and long-term BP is set by the <b>renal pressure-natriuresis</b> relationship (Guyton model). Debate continues over the relative role of the sympathetic nervous system and the kidney; renal denervation and baroreflex activation therapy target the neural side. In septic shock, vasopressin, angiotensin II (Giapreza) and methylene blue (blocking NO-cGMP) are adjuncts for catecholamine-refractory vasodilation, and hydrocortisone hastens shock reversal.</p>`,
      ],
      clinical: `<p><b>Restless, anxious and a climbing heart rate can be the first signs of shock.</b> BP often stays normal until a large volume is lost (about 30% in a healthy adult), especially in young people and those on beta blockers (which blunt the tachycardia). Trend the vital signs and urine output, and don't wait for hypotension to call for help.</p>`,
      remember: 'RAAS path: "Renin Reaches Angiotensinogen, ACE Activates Angiotensin II, Aldosterone Acts." Types of shock "Hypo, Cardio, Distributive, Obstructive": "Have Cars Driven Off?" Neurogenic shock is the odd one: low BP with a slow pulse and warm skin.',
    },
  ],
  flashcards: [
    { front: 'Systolic vs diastolic pressure', back: 'Systolic: peak during ventricular contraction. Diastolic: lowest during relaxation.' },
    { front: 'Normal adult BP (AHA/ACC)', back: 'Under 120/80.' },
    { front: 'Stage 2 hypertension', back: '140/90 or higher.' },
    { front: 'Pulse pressure', back: 'Systolic minus diastolic (about 40 mmHg).' },
    { front: 'Mean arterial pressure formula', back: 'MAP ≈ diastolic + 1/3 (systolic - diastolic). Needs to be at least 65.' },
    { front: 'BP equation', back: 'BP = cardiac output x peripheral resistance.' },
    { front: 'Most important factor controlling resistance', back: 'Vessel diameter (resistance changes with the 4th power of the radius).' },
    { front: 'Why is flow slowest in capillaries?', back: 'Their total cross-sectional area is the largest, allowing time for exchange.' },
    { front: 'Cuff too small', back: 'Falsely high BP reading.' },
    { front: 'Orthostatic hypotension', back: 'Drop of 20 systolic or 10 diastolic within 3 minutes of standing.' },
    { front: 'Baroreceptor locations', back: 'Carotid sinus and aortic arch; signal the medulla.' },
    { front: 'RAAS sequence', back: 'Renin → angiotensinogen to angiotensin I → ACE (lungs) → angiotensin II → vasoconstriction, aldosterone, ADH, thirst.' },
    { front: 'Aldosterone effect', back: 'Kidneys retain Na+ and water and excrete K+.' },
    { front: 'Hormone from the heart that lowers BP', back: 'ANP (and BNP): sodium and water loss, vasodilation.' },
    { front: 'Four categories of shock', back: 'Hypovolemic, cardiogenic, distributive (septic, anaphylactic, neurogenic), obstructive.' },
    { front: 'Neurogenic shock signs', back: 'Hypotension with bradycardia and warm, dry skin (loss of sympathetic tone).' },
    { front: 'First drug for anaphylaxis', back: 'IM epinephrine in the anterolateral thigh.' },
    { front: 'First-line vasopressor in septic shock', back: 'Norepinephrine.' },
    { front: 'Minimum urine output in shock monitoring', back: 'At least 0.5 mL/kg/hour.' },
  ],
};
