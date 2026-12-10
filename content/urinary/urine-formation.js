export default {
  id: 'urine-formation',
  title: 'Making Urine: Filtration, Reabsorption and Secretion',
  summary: 'How the glomerulus filters blood, how GFR is controlled, what each part of the tubule takes back or adds, how urine is concentrated, and where diuretics act.',
  objectives: [
    'Describe the pressures that drive glomerular filtration and define GFR.',
    'Explain how GFR is kept steady by autoregulation and changed by nerves and hormones.',
    'Describe reabsorption and secretion in each part of the tubule, including transport maximum.',
    'Explain the countercurrent mechanism and relate each tubule segment to the diuretics that act there.',
  ],
  sections: [
    {
      id: 'filtration',
      title: 'Glomerular filtration',
      figure: 'glomerulus',
      levels: [
        `<p>Think of the glomerulus like a coffee filter. Blood is pushed into it under pressure, and water plus tiny things (salt, sugar, waste) squeeze through the holes. Big things, like blood cells and proteins, are too big and stay in the blood. Your kidneys filter about <b>180 liters</b> a day. That is like filling a bathtub! But you only pee out about 1 to 2 liters, because your body takes almost all of that water back.</p>`,
        `<p><b>Glomerular filtration</b> is the first step in making urine. Blood pressure pushes water and small solutes out of the glomerulus into the capsule. The fluid is now called <b>filtrate</b>.</p>
<ul>
<li>Filtrate contains water, glucose, amino acids, salts (Na<sup>+</sup>, K<sup>+</sup>, Cl<sup>-</sup>, HCO<sub>3</sub><sup>-</sup>), urea and creatinine.</li>
<li>It should <b>not</b> contain blood cells or large proteins.</li>
</ul>
<p>The <b>glomerular filtration rate</b> (GFR) is how much filtrate both kidneys make per minute: about <b>125 mL/min</b>, or about <b>180 L a day</b>. Since we make only about 1 to 2 L of urine a day, about <b>99%</b> of the filtrate is reabsorbed.</p>
<p>Filtration is passive: it depends on <b>blood pressure</b>. If blood pressure falls too low (shock, severe dehydration), filtration drops and urine output falls.</p>`,
        `<p><b>Net filtration pressure</b> (NFP) is the balance of three forces:</p>
<ul>
<li><b>Glomerular hydrostatic pressure</b> (blood pressure in the glomerulus), about <b>55 mmHg</b>, pushes fluid <b>out</b>. It is unusually high because the efferent arteriole is narrower than the afferent.</li>
<li><b>Capsular hydrostatic pressure</b>, about <b>15 mmHg</b>, pushes back.</li>
<li><b>Blood colloid osmotic pressure</b> (from plasma proteins), about <b>30 mmHg</b>, pulls water back in.</li>
</ul>
<p>NFP = 55 − (15 + 30) = about <b>10 mmHg</b>. Small changes in these pressures cause large changes in GFR.</p>
<p><b>Controlling GFR</b>:</p>
<ul>
<li><b>Autoregulation</b> (intrinsic) keeps GFR nearly constant over a mean arterial pressure of about 80 to 180 mmHg:
<ul><li><b>Myogenic mechanism</b>: when stretched by high pressure, afferent arteriole smooth muscle constricts.</li>
<li><b>Tubuloglomerular feedback</b>: if the macula densa senses too much NaCl (filtrate flowing too fast), it signals the afferent arteriole to constrict.</li></ul></li>
<li><b>Sympathetic nerves</b> (extrinsic): in hemorrhage or shock, strong afferent constriction lowers GFR to save blood volume, and renin is released.</li>
<li><b>Hormones</b>: angiotensin II constricts the efferent arteriole more, helping keep GFR up when pressure falls; <b>ANP</b> increases GFR.</li>
</ul>`,
        `<p><b>Shock and the kidneys</b>: when mean arterial pressure falls below about 65 mmHg, autoregulation fails and GFR drops. Falling urine output is often one of the earliest measurable signs of poor perfusion, so hourly output is tracked in critically ill clients.</p>
<p><b>Drugs that alter glomerular pressure</b>:</p>
<ul>
<li><b>NSAIDs</b> block prostaglandins that dilate the afferent arteriole.</li>
<li><b>ACE inhibitors and ARBs</b> block angiotensin II, relaxing the efferent arteriole.</li>
<li>Combining both with a diuretic (the "<b>triple whammy</b>") can cause acute kidney injury, especially in older adults or during dehydration. Watch creatinine and teach clients on these drugs to avoid over-the-counter NSAIDs.</li>
</ul>
<p>A small rise in creatinine (up to about 30%) after starting an ACE inhibitor is expected and reflects reduced glomerular pressure, which protects the kidney long term; a larger rise needs evaluation (such as renal artery stenosis).</p>
<p><b>Creatinine clearance</b> (from a 24-hour urine and a blood level) estimates GFR. For a 24-hour urine: discard the first morning void, then save every void for 24 hours, including a final void at the end time, keeping the container cold.</p>`,
        `<p>Glomerular filtration is governed by the Starling equation, GFR = K<sub>f</sub> × [(P<sub>GC</sub> − P<sub>BS</sub>) − (π<sub>GC</sub> − π<sub>BS</sub>)]. Because filtration concentrates plasma proteins along the capillary, π<sub>GC</sub> rises from afferent to efferent ends; in some species filtration reaches <b>filtration equilibrium</b> before the efferent end, making GFR highly plasma-flow dependent. K<sub>f</sub>, the ultrafiltration coefficient, is huge in glomeruli (about 100 times that of muscle capillaries), and mesangial cell contraction can reduce it.</p>
<p><b>Tubuloglomerular feedback</b> works through adenosine: macula densa cells take up NaCl through NKCC2, and the resulting ATP release is converted to adenosine, which constricts the afferent arteriole via A1 receptors. This mechanism explains a major benefit of <b>SGLT2 inhibitors</b>: by blocking proximal glucose and sodium reabsorption, they raise NaCl delivery to the macula densa, restore afferent tone and lower intraglomerular pressure in hyperfiltering diabetic kidneys. Trials such as CREDENCE (2019), DAPA-CKD (2020) and EMPA-KIDNEY (2022) showed slower CKD progression, the characteristic early "eGFR dip" being a sign of this hemodynamic effect.</p>`,
      ],
      clinical: `<p><b>Watch for the "triple whammy."</b> An ACE inhibitor or ARB, a diuretic and an NSAID together can tip a dehydrated or older client into acute kidney injury. Ask about over-the-counter ibuprofen and naproxen, and report a rising creatinine or falling urine output.</p>`,
      remember: 'Net filtration: "55 out, 15 + 30 back, 10 wins." GFR "125 a minute, 180 a day, 99% comes back." Afferent "Arrives," Efferent "Exits," and a tight Efferent raises glomerular pressure.',
    },
    {
      id: 'reabsorption-secretion',
      title: 'Reabsorption, secretion and concentrating urine',
      figure: 'tubuleMap',
      levels: [
        `<p>After filtering, the kidney has a big problem: it just threw out a lot of good stuff along with the waste. So as the liquid flows through the long tube, cells along the walls grab back the good things, like sugar, salt and most of the water, and put them back in the blood. They also toss a few extra wastes into the tube. By the end, what is left is mostly waste and a little water: urine.</p>`,
        `<p><b>Tubular reabsorption</b> moves substances from the filtrate back into the blood. <b>Tubular secretion</b> moves substances from the blood into the filtrate.</p>
<ul>
<li><b>Proximal convoluted tubule</b> (PCT): does most of the work. It reabsorbs about <b>65%</b> of water and sodium and normally <b>all</b> of the glucose and amino acids, plus most bicarbonate and potassium.</li>
<li><b>Nephron loop</b>: the <b>descending limb</b> lets water out; the <b>ascending limb</b> pumps salt out but keeps water in. This sets up a salty medulla that later lets the body make concentrated urine.</li>
<li><b>Distal convoluted tubule</b> (DCT) and <b>collecting duct</b>: fine-tuning under hormone control. <b>Aldosterone</b> saves sodium (and water) and gets rid of potassium. <b>ADH</b> (antidiuretic hormone) lets the collecting duct take back water.</li>
</ul>
<p><b>Secretion</b> removes things the body wants to get rid of: hydrogen ions (acid), potassium, ammonium, creatinine and many drugs (such as penicillin).</p>`,
        `<p><b>How reabsorption works</b>: the <b>Na<sup>+</sup>/K<sup>+</sup> ATPase</b> on the blood side of tubule cells keeps cell sodium low. Sodium then flows in from the filtrate, often carrying glucose or amino acids with it (secondary active transport, such as SGLT2 in the PCT). Water follows solutes by osmosis through <b>aquaporins</b>.</p>
<p><b>Transport maximum</b> (T<sub>m</sub>): carriers can be saturated. For glucose, when plasma glucose rises above about <b>180 to 200 mg/dL</b> (the renal threshold), the excess spills into the urine (<b>glycosuria</b>) and pulls water with it (<b>osmotic diuresis</b>), causing the polyuria and thirst of uncontrolled diabetes.</p>
<p><b>Segment by segment</b>:</p>
<ul>
<li><b>PCT</b>: about 65% of Na<sup>+</sup> and water, all glucose and amino acids, about 80 to 90% of HCO<sub>3</sub><sup>-</sup>; secretes H<sup>+</sup>, NH<sub>4</sub><sup>+</sup>, creatinine and drugs. Filtrate stays isotonic (about 300 mOsm).</li>
<li><b>Descending limb</b>: permeable to water, not salt; filtrate becomes concentrated (up to about 1,200 mOsm at the bottom of long loops).</li>
<li><b>Thick ascending limb</b>: impermeable to water; actively pumps Na<sup>+</sup>, K<sup>+</sup> and 2 Cl<sup>-</sup> out (the <b>NKCC2</b> transporter). Filtrate leaves <b>dilute</b> (about 100 mOsm), and the medulla becomes salty.</li>
<li><b>DCT</b>: Na<sup>+</sup>/Cl<sup>-</sup> cotransport; Ca<sup>2+</sup> reabsorption under <b>PTH</b>.</li>
<li><b>Collecting duct</b>: <b>principal cells</b> reabsorb Na<sup>+</sup> and secrete K<sup>+</sup> (aldosterone) and reabsorb water through aquaporin-2 (<b>ADH</b>); <b>intercalated cells</b> secrete H<sup>+</sup> or HCO<sub>3</sub><sup>-</sup> for acid-base balance.</li>
</ul>
<p>The <b>countercurrent multiplier</b> (the loop's opposite flows) builds the salty medullary gradient, and the <b>vasa recta</b> (countercurrent exchanger) preserve it. Urea recycling adds to the gradient. With ADH present, water leaves the collecting duct into this salty medulla, producing urine up to about 1,200 mOsm; without ADH, urine can be as dilute as about 50 to 100 mOsm.</p>`,
        `<p><b>Diuretics by site</b> (and their key nursing concerns):</p>
<ul>
<li><b>Osmotic</b> (mannitol): filtered but not reabsorbed, so water stays in the tubule. Used for cerebral edema; watch for fluid shifts and heart failure.</li>
<li><b>Carbonic anhydrase inhibitors</b> (acetazolamide), PCT: altitude sickness, glaucoma; cause metabolic acidosis.</li>
<li><b>Loop diuretics</b> (furosemide, bumetanide), thick ascending limb (NKCC2): the most powerful. Risks: <b>hypokalemia</b>, hypovolemia, hypotension and <b>ototoxicity</b> (give IV doses slowly).</li>
<li><b>Thiazides</b> (hydrochlorothiazide), DCT: first-line for hypertension. Risks: <b>hypokalemia</b>, hyponatremia, high glucose and uric acid, and <b>high calcium</b> (helpful for some kidney stones and bones).</li>
<li><b>Potassium-sparing</b> (spironolactone, which blocks aldosterone; amiloride and triamterene, which block sodium channels), collecting duct: risk of <b>hyperkalemia</b>, especially with ACE inhibitors or kidney disease; avoid salt substitutes (potassium chloride).</li>
<li><b>SGLT2 inhibitors</b> (empagliflozin, dapagliflozin), PCT: glucose in urine; risk of genital yeast infections, UTIs, volume depletion and euglycemic DKA.</li>
</ul>
<p><b>Teaching for any diuretic</b>: take it in the morning (to avoid nighttime urination), weigh daily at the same time (a gain of more than 2 to 3 lb in a day or 5 lb in a week should be reported in heart failure), rise slowly, and know the signs of low potassium (weakness, cramps, irregular heartbeat).</p>`,
        `<p>Single-gene disorders mirror diuretics precisely: <b>Bartter syndrome</b> (loss of NKCC2, ROMK, ClC-Kb or barttin) resembles chronic loop diuretic use, with salt wasting, hypokalemic alkalosis and hypercalciuria; <b>Gitelman syndrome</b> (loss of NCC) resembles thiazide use, with hypokalemia, hypomagnesemia and low urinary calcium; <b>Liddle syndrome</b> (gain-of-function ENaC mutations that prevent its degradation) causes salt-sensitive hypertension with hypokalemia and responds to amiloride, not spironolactone. These "experiments of nature" established the molecular map of the nephron.</p>
<p>The countercurrent multiplier in the outer medulla depends on active NaCl transport, but how the <b>inner medulla</b>, whose thin ascending limb has no active transport, generates its steep gradient remains an open problem; urea recycling via UT-A transporters, and the three-dimensional organization of tubules and vessels revealed by modeling and imaging (Layton and colleagues), are leading explanations. On the drug side, <b>finerenone</b>, a nonsteroidal mineralocorticoid receptor antagonist approved in 2021 for CKD with type 2 diabetes, reduces kidney and cardiovascular events with less hyperkalemia and fewer hormonal side effects than spironolactone.</p>`,
      ],
      clinical: `<p><b>Check potassium before giving a diuretic.</b> Loop and thiazide diuretics waste potassium; potassium-sparing diuretics retain it. Know the client's latest K<sup>+</sup> (normal about 3.5 to 5.0 mEq/L), hold and report abnormal values per policy, and watch the cardiac rhythm in clients on digoxin, where low potassium raises toxicity risk.</p>`,
      remember: 'Loop "Loses a Lot" (most powerful, loses K+). Thiazides "Throw out sodium, Trap calcium." Potassium-sparing "Spare K+, so Spare the salt substitute." ADH: "Adds Dat H2O back." Aldosterone: "Salt in, potassium out."',
    },
  ],
  flashcards: [
    { front: 'Normal GFR', back: 'About 125 mL/min (about 180 L/day).' },
    { front: 'What percent of filtrate is reabsorbed?', back: 'About 99%.' },
    { front: 'Glomerular hydrostatic pressure, capsular hydrostatic pressure, blood colloid osmotic pressure', back: 'About 55, 15 and 30 mmHg, giving a net filtration pressure of about 10 mmHg.' },
    { front: 'Why is glomerular pressure so high?', back: 'The efferent arteriole is narrower than the afferent arteriole.' },
    { front: 'Myogenic mechanism', back: 'Afferent arteriole constricts when stretched, protecting the glomerulus from high pressure.' },
    { front: 'Tubuloglomerular feedback', back: 'Macula densa senses high NaCl and signals afferent constriction to lower GFR.' },
    { front: 'Effect of sympathetic stimulation on GFR', back: 'Afferent arteriole constriction lowers GFR; renin is released.' },
    { front: 'Where does most reabsorption occur?', back: 'The proximal convoluted tubule (about 65% of water and sodium, all glucose and amino acids).' },
    { front: 'Renal threshold for glucose', back: 'About 180 to 200 mg/dL; above this, glucose appears in the urine.' },
    { front: 'Descending vs ascending limb permeability', back: 'Descending: water leaves, salt stays. Thick ascending: salt pumped out, water stays.' },
    { front: 'What does ADH do in the kidney?', back: 'Inserts aquaporin-2 channels so the collecting duct reabsorbs water, making concentrated urine.' },
    { front: 'What does aldosterone do in the kidney?', back: 'Increases Na+ reabsorption and K+ secretion in the collecting duct (water follows sodium).' },
    { front: 'Substances secreted into the tubule', back: 'H+, K+, NH4+, creatinine and many drugs.' },
    { front: 'Countercurrent multiplier', back: 'Opposite flows in the nephron loop that build a salty medullary gradient for concentrating urine.' },
    { front: 'Site of action of loop diuretics', back: 'Thick ascending limb (NKCC2 transporter).' },
    { front: 'Site of action of thiazides', back: 'Distal convoluted tubule (Na+/Cl- cotransporter).' },
    { front: 'Major electrolyte risk with spironolactone', back: 'Hyperkalemia.' },
    { front: 'Key risk of IV furosemide given too fast', back: 'Ototoxicity (hearing loss), plus hypokalemia and hypotension.' },
    { front: 'Best time to take a diuretic', back: 'In the morning, to avoid nighttime urination.' },
    { front: 'Triple whammy', back: 'ACE inhibitor or ARB + diuretic + NSAID together, a common cause of acute kidney injury.' },
  ],
};
