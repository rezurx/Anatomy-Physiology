export default {
  id: 'urine-regulation',
  title: 'Hormones, Urine and the Urinary Tract',
  summary: 'How ADH, aldosterone, renin, ANP and PTH adjust urine, what normal and abnormal urine looks like, the ureters, bladder and urethra, and the reflex that empties the bladder.',
  objectives: [
    'Explain how ADH, the renin-angiotensin-aldosterone system, natriuretic peptides and PTH regulate urine.',
    'Describe normal urine characteristics and interpret common urinalysis findings.',
    'Describe the structure of the ureters, bladder and urethra, including sphincters.',
    'Explain the micturition reflex and relate it to retention, incontinence, UTIs and catheter care.',
  ],
  sections: [
    {
      id: 'hormones-urine',
      title: 'Hormones that control urine, and what urine tells us',
      figure: 'raas',
      levels: [
        `<p>Your body has messengers called <b>hormones</b> that tell the kidneys what to do. When you are thirsty and low on water, a hormone tells the kidneys: "Keep the water!" Your pee becomes dark and there is less of it. When you drink lots of water, that hormone goes quiet, and your pee is light and there is more of it. That is why the color of your pee is a clue to how much water you have been drinking.</p>`,
        `<p>Hormones fine-tune how much water and salt leave in the urine:</p>
<ul>
<li><b>Antidiuretic hormone</b> (ADH, also called vasopressin) from the posterior pituitary: released when blood is too concentrated or volume is low. It makes the kidneys <b>save water</b>, so urine becomes small in amount and concentrated.</li>
<li><b>Aldosterone</b> from the adrenal cortex: makes the kidneys <b>save sodium</b> (and water follows) and <b>excrete potassium</b>.</li>
<li><b>Renin</b> from the kidney: released when blood pressure falls; starts the chain that makes <b>angiotensin II</b> (which squeezes blood vessels) and aldosterone.</li>
<li><b>Atrial natriuretic peptide</b> (ANP) from the heart: released when the atria are stretched by too much volume. It makes the kidneys <b>dump sodium and water</b>.</li>
<li><b>Parathyroid hormone</b> (PTH): makes the kidneys save calcium and get rid of phosphate.</li>
</ul>
<p><b>Normal urine</b>: pale yellow to amber (from urochrome), clear, slightly acidic (pH about 6), about 1 to 2 L a day, and about 95% water. It should not contain glucose, protein, blood, ketones or bacteria in meaningful amounts.</p>`,
        `<p><b>Renin-angiotensin-aldosterone system</b> (RAAS): low blood pressure, low NaCl at the macula densa or sympathetic stimulation causes JG cells to release <b>renin</b>. Renin converts angiotensinogen (from the liver) to angiotensin I; <b>ACE</b> (mostly in the lungs) converts it to <b>angiotensin II</b>, which:</p>
<ul>
<li>constricts arterioles (raising blood pressure),</li>
<li>stimulates <b>aldosterone</b> release and ADH release,</li>
<li>triggers thirst,</li>
<li>increases sodium reabsorption in the PCT.</li>
</ul>
<p><b>ADH</b>: hypothalamic <b>osmoreceptors</b> detect rising plasma osmolality (normally about 285 to 295 mOsm/kg) and trigger ADH release; a large drop in blood volume or pressure also triggers it. ADH binds V2 receptors on collecting duct cells, inserting <b>aquaporin-2</b> channels. Alcohol and caffeine inhibit ADH, increasing urine output.</p>
<p><b>Natriuretic peptides</b> (ANP, BNP): increase GFR, inhibit sodium reabsorption and inhibit renin, aldosterone and ADH. <b>BNP</b> (from stretched ventricles) is used as a blood test for heart failure.</p>
<p><b>Urine values</b>: <b>specific gravity</b> about <b>1.005 to 1.030</b> (high when concentrated, as in dehydration; fixed near 1.010 when the kidneys cannot concentrate or dilute); osmolality about 50 to 1,200 mOsm/kg; pH about 4.5 to 8.</p>
<p><b>Renal clearance</b> is the volume of plasma cleared of a substance per minute. A substance freely filtered and neither reabsorbed nor secreted (inulin, nearly so creatinine) has a clearance equal to GFR.</p>`,
        `<p><b>ADH disorders</b>:</p>
<ul>
<li><b>SIADH</b> (too much ADH; causes include small cell lung cancer, head injury, certain drugs): water retention, <b>dilutional hyponatremia</b>, concentrated urine, low urine output. Restrict fluids, monitor sodium and neuro status, seizure precautions. Correct chronic hyponatremia slowly to avoid osmotic demyelination.</li>
<li><b>Arginine vasopressin deficiency</b> (formerly central diabetes insipidus; too little ADH, as after pituitary surgery or head trauma) or <b>resistance</b> (formerly nephrogenic, as with lithium): huge volumes of dilute urine (specific gravity under 1.005), thirst, <b>hypernatremia</b> and dehydration. Desmopressin treats the deficiency form.</li>
</ul>
<p><b>Urinalysis clues</b>:</p>
<ul>
<li><b>Nitrites</b> and <b>leukocyte esterase</b>: urinary tract infection.</li>
<li><b>Glucose</b> and <b>ketones</b>: uncontrolled diabetes or DKA (or an SGLT2 inhibitor, which causes glycosuria on purpose).</li>
<li><b>Protein</b>: glomerular damage, preeclampsia in pregnancy.</li>
<li><b>Blood</b>: stones, infection, trauma, cancer, glomerulonephritis. Red or brown urine can also come from rhabdomyolysis (myoglobin), beets or drugs like rifampin or phenazopyridine (which turns urine orange).</li>
</ul>
<p><b>Collecting a clean-catch urine</b>: clean from front to back, start voiding into the toilet, then catch the midstream portion in the sterile cup. From a catheter, sample from the port with a sterile syringe, never from the drainage bag.</p>
<p><b>CKD complications</b>: fluid overload, <b>hyperkalemia</b>, metabolic acidosis, <b>anemia</b> (low EPO), and bone disease (high phosphate, low calcium, high PTH). Clients on hemodialysis with an <b>AV fistula</b>: feel for a thrill and listen for a bruit; no blood pressures, IVs or blood draws in that arm.</p>`,
        `<p>ADH binding to the V2 receptor activates G<sub>s</sub>, cAMP and protein kinase A, which phosphorylates aquaporin-2 at serine 256 and drives vesicle fusion with the apical membrane; longer exposure also increases AQP2 gene expression. Most inherited nephrogenic resistance results from X-linked <i>AVPR2</i> mutations, the rest from <i>AQP2</i> mutations. <b>Lithium</b> enters principal cells through ENaC and disrupts this pathway, which is why amiloride (an ENaC blocker) can lessen lithium-induced polyuria. In 2022 an international consensus renamed diabetes insipidus to <b>arginine vasopressin deficiency</b> and <b>resistance</b> to avoid confusion with diabetes mellitus, which had caused fatal errors in hospitals.</p>
<p><b>Tolvaptan</b>, a V2 receptor antagonist, treats euvolemic hyponatremia and slows cyst growth in <b>autosomal dominant polycystic kidney disease</b>, because cAMP drives cyst epithelial proliferation and fluid secretion; it requires liver monitoring. Kidney EPO production comes from peritubular interstitial fibroblast-like cells that sense oxygen via <b>hypoxia-inducible factor</b> (HIF), the pathway recognized by the 2019 Nobel Prize. HIF-prolyl hydroxylase inhibitors such as daprodustat (FDA approved in 2023 for anemia of CKD in dialysis patients) stabilize HIF to raise endogenous EPO as an oral alternative to injections.</p>`,
      ],
      clinical: `<p><b>Urine color and specific gravity are cheap hydration checks.</b> Dark, concentrated urine with high specific gravity suggests dehydration or SIADH; large volumes of pale urine with very low specific gravity after head injury or pituitary surgery suggest vasopressin deficiency. Track intake and output and daily weights, and report sudden changes.</p>`,
      remember: 'ADH = "Absolutely Don\'t Have-to-pee" (saves water). ANP = "Atria Need to Pee" (dumps salt and water). SIADH: "Soaked Inside" (too much water, low sodium); vasopressin deficiency: "Dry Inside" (pee it all out, high sodium). Normal specific gravity: "1.005 to 1.030."',
    },
    {
      id: 'urinary-tract',
      title: 'Ureters, bladder, urethra and urination',
      figure: 'bladder',
      levels: [
        `<p>Pee leaves each kidney through a long, thin tube called a <b>ureter</b>, which squeezes it down to the <b>bladder</b>. The bladder is a stretchy bag, like a balloon, that fills up slowly. When it gets full enough, it sends a message to your brain: "Time to go!" When you are ready, the bladder squeezes, a little door muscle relaxes, and the pee goes out through a tube called the <b>urethra</b>. Babies can't control that door muscle yet, which is why they wear diapers.</p>`,
        `<p><b>Ureters</b>: two muscular tubes (about 25 to 30 cm long) that carry urine from the kidneys to the bladder by <b>peristalsis</b>. They enter the bladder at an angle, which acts like a valve to keep urine from flowing back up.</p>
<p><b>Urinary bladder</b>: a hollow, muscular sac behind the pubic bone that stores urine. Its wall contains the <b>detrusor muscle</b> (smooth muscle) and is lined with <b>transitional epithelium</b> (urothelium), which stretches. The triangle between the two ureter openings and the urethra opening is the <b>trigone</b>. A typical adult bladder holds about 300 to 500 mL comfortably.</p>
<p><b>Urethra</b>: carries urine out of the body.</p>
<ul>
<li>Female: about <b>4 cm</b> long. Short and close to the anus, which is why women get more urinary tract infections.</li>
<li>Male: about <b>20 cm</b> long, passing through the prostate and penis; it also carries semen.</li>
</ul>
<p>Two sphincters control the outflow: the <b>internal urethral sphincter</b> (smooth muscle, involuntary) and the <b>external urethral sphincter</b> (skeletal muscle, <b>voluntary</b>).</p>`,
        `<p><b>Micturition</b> (urination) combines a spinal reflex with conscious control:</p>
<ol>
<li>As the bladder fills (around 200 to 300 mL), <b>stretch receptors</b> send signals to the sacral spinal cord (S2 to S4) and up to the brain, creating the urge.</li>
<li>The <b>pontine micturition center</b> in the brainstem coordinates voiding. The cerebral cortex can delay it until a suitable time by keeping the external sphincter closed.</li>
<li>When voiding is allowed, <b>parasympathetic</b> nerves (pelvic splanchnic) make the <b>detrusor contract</b> and the internal sphincter relax, and somatic (pudendal) signals to the external sphincter stop so it relaxes.</li>
</ol>
<p><b>Sympathetic</b> activity relaxes the detrusor and tightens the internal sphincter, favoring <b>storage</b>. In infants, voiding is a pure spinal reflex until the nervous system matures (usually toilet training around 2 to 3 years).</p>
<p><b>Structural details</b>: the ureter wall has a mucosa of transitional epithelium, a muscularis (inner longitudinal, outer circular, plus an extra layer in the lower third) and an adventitia. The bladder mucosa forms <b>rugae</b> when empty; its smooth trigone has no rugae, and infections tend to linger there. In males, the urethra has prostatic, membranous and spongy parts.</p>`,
        `<p><b>Urinary tract infection</b> (UTI): burning, frequency, urgency, cloudy or foul urine, suprapubic pain. Flank pain, fever and CVA tenderness suggest <b>pyelonephritis</b>. Older adults may show only <b>new confusion</b> or falls. Prevention teaching: drink fluids, wipe front to back, urinate after intercourse, don't hold urine for long periods.</p>
<p><b>Catheter-associated UTI (CAUTI)</b> prevention: insert only when truly needed and remove as soon as possible, use sterile technique for insertion, keep the closed system intact, keep the bag <b>below the bladder</b> and off the floor, avoid kinks and dependent loops, and do routine perineal care.</p>
<p><b>Urinary retention</b>: after surgery or anesthesia, with opioids or anticholinergics, or with an enlarged prostate (BPH). Assess for a distended bladder and use a <b>bladder scanner</b>; straight catheterization may be ordered for large volumes.</p>
<p><b>Incontinence types</b>:</p>
<ul>
<li><b>Stress</b>: leaking with coughing, sneezing or laughing (weak pelvic floor); Kegel exercises.</li>
<li><b>Urge</b>: sudden strong urge (overactive detrusor); bladder training, scheduled voiding, medications.</li>
<li><b>Overflow</b>: dribbling from an overfull bladder that cannot empty (BPH, nerve damage).</li>
<li><b>Functional</b>: can't reach the toilet in time (mobility or cognitive limits); prompted toileting, a clear path, a bedside commode.</li>
</ul>
<p><b>Kidney stones</b>: sudden, severe flank pain radiating to the groin, hematuria and nausea. Pain control, fluids, and <b>strain all urine</b> to catch the stone for analysis.</p>`,
        `<p>The urothelium is among the tightest epithelia in the body: umbrella cells covered with plaques of <b>uroplakins</b> form a near-impermeable barrier that can unfold and refold as the bladder fills. Uropathogenic <i>E. coli</i> attach to uroplakin Ia through FimH adhesins on type 1 pili and can invade umbrella cells, forming <b>intracellular bacterial communities</b> that evade antibiotics and may explain recurrent infections. FimH antagonists (mannosides) and vaccines targeting adhesins are in development. The IDSA (2019) advises <b>not</b> treating asymptomatic bacteriuria except in pregnancy and before urologic procedures that breach the mucosa, an important antibiotic stewardship target, especially in older adults where confusion is often wrongly attributed to bacteriuria.</p>
<p>Detrusor contraction is mediated mainly by acetylcholine on <b>M3 receptors</b> and relaxation by norepinephrine on <b>beta-3</b> receptors. Antimuscarinics for overactive bladder carry a cumulative <b>anticholinergic burden</b> associated in cohort studies with dementia risk, so beta-3 agonists (mirabegron, vibegron) are increasingly preferred in older adults. After spinal cord injury above the sacral center, <b>detrusor-sphincter dyssynergia</b> (bladder and sphincter contracting together) raises bladder pressure and threatens the kidneys; with injuries at T6 or above, a distended bladder can trigger <b>autonomic dysreflexia</b> (severe hypertension, pounding headache, bradycardia, flushing above the injury), managed by sitting the client up and immediately relieving the bladder.</p>`,
      ],
      clinical: `<p><b>Every catheter day raises infection risk.</b> Ask daily whether an indwelling catheter is still needed and advocate for removal. Keep the bag below bladder level and off the floor, keep the tubing free of kinks, and never disconnect the closed system to get a sample.</p>`,
      remember: 'Female urethra is short, so "Short way to trouble" (more UTIs); wipe "Front to Back." Parasympathetic "Pees" (detrusor contracts); sympathetic "Stores." Incontinence types: "SUFO" (Stress, Urge, Functional, Overflow). CAUTI: "Bag below the bladder, never on the floor."',
    },
  ],
  flashcards: [
    { front: 'ADH (vasopressin) effect on urine', back: 'Water is reabsorbed, so urine is concentrated and low in volume.' },
    { front: 'Main trigger for ADH release', back: 'Increased plasma osmolality sensed by hypothalamic osmoreceptors (also low blood volume).' },
    { front: 'Aldosterone effect on the kidney', back: 'Sodium reabsorption (water follows) and potassium excretion.' },
    { front: 'Angiotensin II actions', back: 'Vasoconstriction, aldosterone and ADH release, thirst, sodium reabsorption.' },
    { front: 'ANP effect', back: 'Increases sodium and water excretion; inhibits renin, aldosterone and ADH.' },
    { front: 'PTH effect on the kidney', back: 'Increases calcium reabsorption, increases phosphate excretion, activates vitamin D.' },
    { front: 'Normal urine specific gravity', back: 'About 1.005 to 1.030.' },
    { front: 'Normal urine pH', back: 'About 6 (range about 4.5 to 8).' },
    { front: 'Urinalysis signs of UTI', back: 'Positive nitrites and leukocyte esterase.' },
    { front: 'SIADH: sodium, urine and treatment', back: 'Low (dilutional) sodium, concentrated low-volume urine; fluid restriction.' },
    { front: 'Vasopressin deficiency (central DI): urine and sodium', back: 'Large volumes of dilute urine; high sodium. Treated with desmopressin.' },
    { front: 'Detrusor muscle', back: 'Smooth muscle of the bladder wall that contracts to empty it.' },
    { front: 'Trigone', back: 'Smooth triangular area of the bladder between the two ureter openings and the urethra.' },
    { front: 'Epithelium of the bladder', back: 'Transitional epithelium (urothelium), which stretches.' },
    { front: 'Internal vs external urethral sphincter', back: 'Internal: smooth muscle, involuntary. External: skeletal muscle, voluntary.' },
    { front: 'Female vs male urethra length', back: 'About 4 cm vs about 20 cm.' },
    { front: 'Which division contracts the detrusor?', back: 'Parasympathetic (pelvic splanchnic nerves, S2 to S4).' },
    { front: 'Four types of urinary incontinence', back: 'Stress, urge, overflow, functional.' },
    { front: 'Key CAUTI prevention steps', back: 'Avoid or remove catheters early, sterile insertion, closed system, bag below bladder and off the floor.' },
    { front: 'AV fistula care', back: 'Check thrill and bruit; no BP, IVs or blood draws in that arm.' },
  ],
};
