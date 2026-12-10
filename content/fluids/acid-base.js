export default {
  id: 'acid-base',
  title: 'Acid-Base Balance',
  summary: 'What pH means, where acids come from, how buffers, lungs and kidneys keep blood pH between 7.35 and 7.45, and how to read an arterial blood gas.',
  objectives: [
    'Define pH, acid, base and buffer, and give the normal arterial pH range.',
    'Describe the bicarbonate, phosphate and protein buffer systems and the roles of the lungs and kidneys.',
    'Identify the four primary acid-base disorders, their causes and their compensation.',
    'Interpret an arterial blood gas step by step and relate findings to nursing care.',
  ],
  sections: [
    {
      id: 'buffers',
      title: 'pH, buffers, lungs and kidneys',
      figure: 'phScale',
      levels: [
        `<p>Some things are sour, like lemon juice. That is <b>acid</b>. Some things are slippery, like soap. That is <b>base</b>. Scientists measure this with a number called <b>pH</b>. Your blood has to stay at almost exactly the same pH, just a tiny bit on the base side. Your body has three helpers to keep it there: <b>buffers</b> in your blood that soak up extra acid like a sponge, your <b>lungs</b>, which breathe out acid as carbon dioxide, and your <b>kidneys</b>, which pee out acid.</p>`,
        `<p><b>pH</b> measures how acidic or basic a solution is, on a scale from 0 to 14. Lower pH means more hydrogen ions (H<sup>+</sup>), so more <b>acidic</b>. Higher pH means fewer H<sup>+</sup>, so more <b>basic</b> (alkaline). 7 is neutral. Each whole number is a tenfold change.</p>
<p>Normal arterial blood pH is <b>7.35 to 7.45</b>.</p>
<ul>
<li>Below 7.35: <b>acidosis</b>.</li>
<li>Above 7.45: <b>alkalosis</b>.</li>
</ul>
<p>Even small changes affect enzymes, nerves and the heart. pH below about 6.8 or above about 7.8 is usually fatal.</p>
<p>The body makes acid all the time (CO<sub>2</sub> from metabolism, lactic acid, ketones). Three systems keep pH in range:</p>
<ol>
<li><b>Chemical buffers</b> (act in seconds): take up or release H<sup>+</sup>.</li>
<li><b>Lungs</b> (minutes): breathe faster to blow off CO<sub>2</sub> (an acid), or slower to keep it.</li>
<li><b>Kidneys</b> (hours to days): excrete H<sup>+</sup> and make or save bicarbonate (a base). Slowest, but most powerful.</li>
</ol>`,
        `<p>The key equation links the lungs and kidneys:</p>
<p style="text-align:center"><b>CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>-</sup></b></p>
<p>Carbonic anhydrase (in red blood cells and kidney cells) speeds the first step. More CO<sub>2</sub> pushes the reaction right, making more H<sup>+</sup> (more acidic). Fewer H<sup>+</sup> pulls it left.</p>
<p><b>Buffer systems</b>:</p>
<ul>
<li><b>Bicarbonate buffer</b>: the most important buffer in the ECF. HCO<sub>3</sub><sup>-</sup> binds excess H<sup>+</sup>; carbonic acid releases H<sup>+</sup> when blood becomes too basic. Its power comes from being an open system: the lungs remove CO<sub>2</sub> and the kidneys adjust HCO<sub>3</sub><sup>-</sup>.</li>
<li><b>Phosphate buffer</b>: important inside cells and in urine.</li>
<li><b>Protein buffers</b>: the most plentiful buffers overall, including <b>hemoglobin</b> in red blood cells, which binds H<sup>+</sup> released as CO<sub>2</sub> is carried.</li>
</ul>
<p><b>Respiratory regulation</b>: central chemoreceptors in the medulla respond to rising CO<sub>2</sub> (via H<sup>+</sup> in the CSF) by increasing breathing. Hyperventilation raises pH; hypoventilation lowers it.</p>
<p><b>Renal regulation</b>: tubule cells secrete H<sup>+</sup>, reabsorb filtered HCO<sub>3</sub><sup>-</sup> and generate <b>new</b> bicarbonate. The secreted H<sup>+</sup> is buffered in urine by phosphate and <b>ammonia</b> (forming ammonium, NH<sub>4</sub><sup>+</sup>), so urine can be as acidic as pH 4.5. Only the kidneys can rid the body of fixed (non-volatile) acids such as sulfuric and phosphoric acid from protein metabolism.</p>`,
        `<p><b>Normal arterial blood gas (ABG) values</b>:</p>
<ul>
<li><b>pH</b> 7.35 to 7.45</li>
<li><b>PaCO<sub>2</sub></b> 35 to 45 mmHg (the <b>respiratory</b> part; CO<sub>2</sub> acts as an acid)</li>
<li><b>HCO<sub>3</sub><sup>-</sup></b> 22 to 26 mEq/L (the <b>metabolic</b> part; a base)</li>
<li>PaO<sub>2</sub> 80 to 100 mmHg; SaO<sub>2</sub> 95 to 100%</li>
</ul>
<p><b>Drawing an ABG</b>: perform an <b>Allen test</b> before a radial stick if your facility requires it, apply firm pressure for at least 5 minutes after (longer with anticoagulants), place the sample on ice if it will not be analyzed promptly, and note the oxygen the client is receiving.</p>
<p><b>Potassium and pH move together across cell membranes</b>: in acidosis, H<sup>+</sup> enters cells and K<sup>+</sup> leaves, causing <b>hyperkalemia</b>; in alkalosis, the reverse, causing <b>hypokalemia</b>. Correcting acidosis (for example with insulin in DKA) can drop potassium quickly.</p>
<p><b>Medications that affect acid-base</b>: loop and thiazide diuretics (alkalosis), acetazolamide (acidosis), antacids (alkalosis), salicylate overdose (early respiratory alkalosis, then metabolic acidosis), opioids and benzodiazepines (respiratory depression and respiratory acidosis).</p>`,
        `<p>The <b>Henderson-Hasselbalch equation</b> for the bicarbonate system, pH = 6.1 + log([HCO<sub>3</sub><sup>-</sup>] / (0.03 × PaCO<sub>2</sub>)), shows that pH depends on the <b>ratio</b> of bicarbonate to dissolved CO<sub>2</sub> (normally 20:1), not on either alone. Although the pK<sub>a</sub> of 6.1 is far from 7.4 (making it a poor buffer in a closed system), physiological control of both PaCO<sub>2</sub> and HCO<sub>3</sub><sup>-</sup> makes it the dominant ECF buffer.</p>
<p>An alternative, the <b>Stewart physicochemical approach</b>, argues that H<sup>+</sup> and HCO<sub>3</sub><sup>-</sup> are dependent variables determined by three independent ones: the <b>strong ion difference</b> (mainly Na<sup>+</sup> − Cl<sup>-</sup>), total weak acids (mainly albumin and phosphate), and PaCO<sub>2</sub>. It explains elegantly why saline causes acidosis (it lowers the SID by adding equal Na<sup>+</sup> and Cl<sup>-</sup>) and why hypoalbuminemia causes a hidden alkalosis. Kidney ammoniagenesis in the proximal tubule (from glutamine, upregulated by acidosis and hypokalemia) is the main adaptive response to chronic acid loads, and its decline is a key reason metabolic acidosis accompanies CKD.</p>`,
      ],
      clinical: `<p><b>When acidosis is corrected, watch potassium fall.</b> Acidosis pushes potassium out of cells, so a client may look hyperkalemic but be depleted overall. As insulin, fluids or ventilation correct the pH, potassium shifts back into cells and can drop fast. Recheck electrolytes often and keep the client on a cardiac monitor.</p>`,
      remember: 'Normal ABG: "7.35-7.45, 35-45, 22-26." CO2 = acid (lungs); HCO3- = base (kidneys). Speed of defenders: "Buffers in seconds, Breathing in minutes, Bladder (kidneys) in days." Potassium follows the acid: "Acidosis, K+ goes up; alkalosis, K+ goes down."',
    },
    {
      id: 'acid-base-disorders',
      title: 'Acid-base disorders and reading an ABG',
      figure: 'abgSteps',
      levels: [
        `<p>Sometimes the body's acid-base balance gets knocked off. If you can't breathe out enough carbon dioxide (like when you are breathing too slowly), acid builds up. If you breathe too fast (like when panicking), you blow off too much. If you have a bad stomach bug and lose lots of fluid, or if your body makes too much acid when sugar levels go very high, that throws it off too. Nurses check a special blood test, a <b>blood gas</b>, to see what is wrong and which helper (lungs or kidneys) is trying to fix it.</p>`,
        `<p>There are four main acid-base problems:</p>
<ul>
<li><b>Respiratory acidosis</b>: too much CO<sub>2</sub> because breathing is too slow or shallow (COPD, opioid overdose, weak breathing muscles). pH down, PaCO<sub>2</sub> up.</li>
<li><b>Respiratory alkalosis</b>: too little CO<sub>2</sub> from breathing too fast (anxiety, pain, fever, high altitude). pH up, PaCO<sub>2</sub> down.</li>
<li><b>Metabolic acidosis</b>: too much acid or too little bicarbonate (diabetic ketoacidosis, kidney failure, severe diarrhea, lactic acidosis in shock). pH down, HCO<sub>3</sub><sup>-</sup> down.</li>
<li><b>Metabolic alkalosis</b>: too much bicarbonate or loss of acid (vomiting, NG suction, too many antacids, diuretics). pH up, HCO<sub>3</sub><sup>-</sup> up.</li>
</ul>
<p><b>Compensation</b>: the other system tries to fix it. The lungs compensate for metabolic problems (quickly), and the kidneys compensate for respiratory problems (over days).</p>`,
        `<p><b>Reading an ABG in steps</b>:</p>
<ol>
<li><b>pH</b>: below 7.35 is acidosis; above 7.45 is alkalosis.</li>
<li><b>PaCO<sub>2</sub></b>: does it explain the pH? High CO<sub>2</sub> explains acidosis; low CO<sub>2</sub> explains alkalosis. If yes, the problem is <b>respiratory</b>.</li>
<li><b>HCO<sub>3</sub><sup>-</sup></b>: low HCO<sub>3</sub><sup>-</sup> explains acidosis; high explains alkalosis. If yes, the problem is <b>metabolic</b>.</li>
<li><b>Compensation</b>: if the other value has moved in the direction that pushes pH back toward normal, compensation is happening. If pH is still abnormal, it is <b>partially compensated</b>; if pH is back in the normal range, it is <b>fully compensated</b> (look at which side of 7.40 the pH is on to name the original problem).</li>
</ol>
<p><b>ROME</b>: <b>R</b>espiratory <b>O</b>pposite (pH and PaCO<sub>2</sub> move in opposite directions), <b>M</b>etabolic <b>E</b>qual (pH and HCO<sub>3</sub><sup>-</sup> move in the same direction).</p>
<p><b>Examples</b>:</p>
<ul>
<li>pH 7.30, PaCO<sub>2</sub> 55, HCO<sub>3</sub><sup>-</sup> 24: uncompensated respiratory acidosis.</li>
<li>pH 7.32, PaCO<sub>2</sub> 30, HCO<sub>3</sub><sup>-</sup> 15: metabolic acidosis, partially compensated (the lungs are blowing off CO<sub>2</sub>).</li>
<li>pH 7.37, PaCO<sub>2</sub> 58, HCO<sub>3</sub><sup>-</sup> 32: fully compensated respiratory acidosis (typical of chronic COPD).</li>
</ul>
<p><b>Anion gap</b> = Na<sup>+</sup> − (Cl<sup>-</sup> + HCO<sub>3</sub><sup>-</sup>), normally about 8 to 12. A <b>high</b> gap in metabolic acidosis means an added acid (ketones, lactate, toxins, kidney failure). A <b>normal</b> gap means bicarbonate was lost (diarrhea) and replaced by chloride.</p>`,
        `<p><b>Nursing priorities by disorder</b>:</p>
<ul>
<li><b>Respiratory acidosis</b>: support breathing. Position upright, encourage coughing and deep breathing, give naloxone for opioid overdose, and prepare for noninvasive ventilation (BiPAP) or intubation. In chronic CO<sub>2</sub> retainers, give oxygen to reach the ordered target (often 88 to 92%) while monitoring for worsening drowsiness. Signs: headache, drowsiness, confusion.</li>
<li><b>Respiratory alkalosis</b>: treat the cause (pain, anxiety, fever, hypoxemia, pulmonary embolism, early sepsis); coach slow breathing. Signs: lightheadedness, tingling around the mouth and fingers (low ionized calcium).</li>
<li><b>Metabolic acidosis</b>: treat the cause (insulin and fluids for DKA, perfusion for lactic acidosis, dialysis for kidney failure). Watch for <b>Kussmaul respirations</b>, hyperkalemia, arrhythmias and decreasing level of consciousness. Bicarbonate is reserved for specific situations.</li>
<li><b>Metabolic alkalosis</b>: replace fluids and chloride (normal saline) and potassium; stop unnecessary NG suction or antacids. Watch for hypokalemia, muscle cramps, slow shallow breathing and arrhythmias.</li>
</ul>
<p>On exams, first decide if the condition is respiratory or metabolic using the client story: a postoperative client on morphine with slow breathing points to respiratory acidosis; a client vomiting for 3 days points to metabolic alkalosis; a client with type 1 diabetes, fruity breath and deep breathing points to metabolic acidosis.</p>`,
        `<p>Expected compensation can be predicted. In metabolic acidosis, <b>Winter's formula</b> gives the expected PaCO<sub>2</sub> = 1.5 × HCO<sub>3</sub><sup>-</sup> + 8 (± 2). A measured PaCO<sub>2</sub> higher than predicted reveals a <b>concurrent respiratory acidosis</b> (for example a tiring patient in DKA), which is an indication for urgent ventilatory support. In metabolic alkalosis, PaCO<sub>2</sub> rises by about 0.7 mmHg per 1 mEq/L rise in HCO<sub>3</sub><sup>-</sup>. Acute respiratory acidosis raises HCO<sub>3</sub><sup>-</sup> about 1 per 10 mmHg CO<sub>2</sub> rise (buffering); chronic, about 3.5 to 4 (renal).</p>
<p>The anion gap should be corrected for albumin (gap rises about 2.5 for each 1 g/dL that albumin falls below 4), since albumin is the main unmeasured anion; otherwise lactic acidosis in hypoalbuminemic ICU patients is missed. The <b>delta-delta</b> (change in anion gap versus change in bicarbonate) reveals mixed disorders, such as a high-gap acidosis with a coexisting metabolic alkalosis from vomiting. In the BICAR-ICU trial (Lancet, 2018), sodium bicarbonate for severe metabolic acidemia (pH 7.20 or below) did not improve the overall primary outcome but reduced mortality and dialysis need in the prespecified subgroup with acute kidney injury, refining a long-standing controversy.</p>`,
      ],
      clinical: `<p><b>Slow breathing after opioids can mean rising CO<sub>2</sub>.</b> A drowsy client on opioids with a respiratory rate under 10 may be developing respiratory acidosis even when the pulse oximeter looks fine, especially on supplemental oxygen. Stimulate the client, support the airway, hold further opioids, and have naloxone ready.</p>`,
      remember: 'ROME: "Respiratory Opposite, Metabolic Equal." Causes: vomiting = "Vomit away acid, Alkalosis"; diarrhea = "Diarrhea Drains base, acidosis." Slow breathing = "CO2 is the Cork that keeps acid in." Fast breathing blows it off, causing alkalosis.',
    },
  ],
  flashcards: [
    { front: 'Normal arterial pH', back: '7.35 to 7.45.' },
    { front: 'Normal PaCO2', back: '35 to 45 mmHg.' },
    { front: 'Normal HCO3-', back: '22 to 26 mEq/L.' },
    { front: 'What does a low pH mean?', back: 'More hydrogen ions: acidosis.' },
    { front: 'Carbonic acid equation', back: 'CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-.' },
    { front: 'Most important ECF buffer', back: 'The bicarbonate buffer system.' },
    { front: 'Three lines of defense against pH change, fastest to slowest', back: 'Chemical buffers (seconds), lungs (minutes), kidneys (hours to days).' },
    { front: 'How do the kidneys correct acidosis?', back: 'Secrete H+ (buffered by phosphate and ammonia) and reabsorb and generate HCO3-.' },
    { front: 'Respiratory acidosis: cause and ABG', back: 'Hypoventilation; pH low, PaCO2 high.' },
    { front: 'Respiratory alkalosis: cause and ABG', back: 'Hyperventilation; pH high, PaCO2 low.' },
    { front: 'Metabolic acidosis: causes and ABG', back: 'DKA, kidney failure, diarrhea, lactic acidosis; pH low, HCO3- low.' },
    { front: 'Metabolic alkalosis: causes and ABG', back: 'Vomiting, NG suction, antacids, diuretics; pH high, HCO3- high.' },
    { front: 'ROME', back: 'Respiratory Opposite, Metabolic Equal (direction of pH vs PaCO2 or HCO3-).' },
    { front: 'Who compensates for a metabolic disorder?', back: 'The lungs (quickly).' },
    { front: 'Who compensates for a respiratory disorder?', back: 'The kidneys (over days).' },
    { front: 'Partially vs fully compensated', back: 'Partial: compensation started but pH still abnormal. Full: pH back in the normal range.' },
    { front: 'Anion gap formula and normal value', back: 'Na+ − (Cl- + HCO3-); about 8 to 12.' },
    { front: 'Potassium in acidosis', back: 'Tends to rise as H+ enters cells and K+ leaves.' },
    { front: 'Interpret: pH 7.30, PaCO2 55, HCO3- 24', back: 'Uncompensated respiratory acidosis.' },
    { front: 'Interpret: pH 7.48, PaCO2 44, HCO3- 32', back: 'Uncompensated metabolic alkalosis.' },
  ],
};
