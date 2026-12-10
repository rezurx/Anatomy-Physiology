export default {
  id: 'kidney-anatomy',
  title: 'Kidney Anatomy and the Nephron',
  summary: 'Where the kidneys are, their internal regions and blood supply, their many jobs, and the parts of the nephron, the unit that makes urine.',
  objectives: [
    'Describe the location, coverings and internal regions of the kidney.',
    'Trace blood flow through the kidney, including the afferent and efferent arterioles.',
    'Name the parts of the nephron in order and describe the filtration membrane and juxtaglomerular apparatus.',
    'List the functions of the kidneys and relate them to lab values and kidney injury.',
  ],
  sections: [
    {
      id: 'kidney-structure',
      title: 'The kidneys: location, structure and blood supply',
      figure: 'kidney',
      levels: [
        `<p>You have two <b>kidneys</b>, each about the size of your fist and shaped like a bean. They sit in your back, just under your ribs, one on each side of your spine. Their job is to clean your blood. All of your blood passes through them many times a day. They pull out waste and extra water and turn it into <b>pee</b> (urine). The pee drips down two tubes called <b>ureters</b> into your <b>bladder</b>, which holds it until you go to the bathroom.</p>`,
        `<p>The <b>urinary system</b> includes two <b>kidneys</b>, two <b>ureters</b>, the <b>urinary bladder</b> and the <b>urethra</b>.</p>
<p><b>Location</b>: the kidneys lie against the back wall of the abdomen, behind the peritoneum (<b>retroperitoneal</b>), at about the level of the T12 to L3 vertebrae. The right kidney sits a little lower because the liver is above it. Each is about 11 cm long, about the size of a bar of soap.</p>
<p><b>Internal regions</b>:</p>
<ul>
<li><b>Renal cortex</b>: the outer layer.</li>
<li><b>Renal medulla</b>: cone-shaped <b>renal pyramids</b> separated by renal columns.</li>
<li>Urine drains from the tip of each pyramid (the <b>papilla</b>) into a <b>minor calyx</b>, then a <b>major calyx</b>, then the funnel-shaped <b>renal pelvis</b>, which becomes the <b>ureter</b>.</li>
</ul>
<p>The <b>hilum</b> is the notch where the renal artery, renal vein, ureter and nerves enter and leave.</p>
<p><b>Jobs of the kidneys</b>: remove wastes (urea, creatinine, uric acid, drugs); control water, electrolytes and <b>acid-base</b> balance; help control <b>blood pressure</b> (renin); make <b>erythropoietin</b> (EPO), which tells the bone marrow to make red blood cells; and activate <b>vitamin D</b>.</p>`,
        `<p><b>Coverings</b> (inside out): the fibrous <b>renal capsule</b>, a cushioning <b>adipose capsule</b> (perirenal fat) and the <b>renal fascia</b>, which anchors the kidney. Loss of fat (rapid weight loss) can let a kidney drop (nephroptosis) and kink the ureter.</p>
<p><b>Blood supply</b>: the kidneys are only about 0.5% of body weight but receive about <b>20 to 25% of cardiac output</b> (roughly 1,200 mL per minute). Pathway:</p>
<p>Renal artery → segmental arteries → interlobar arteries → arcuate arteries (along the cortex-medulla border) → cortical radiate arteries → <b>afferent arteriole</b> → <b>glomerulus</b> (capillary knot) → <b>efferent arteriole</b> → <b>peritubular capillaries</b> (around cortical tubules) and <b>vasa recta</b> (long straight capillaries along deep loops) → venules → cortical radiate, arcuate and interlobar veins → renal vein.</p>
<p>This is a <b>portal system</b>: two capillary beds in a row. The glomerulus is a high-pressure bed for filtration; the peritubular capillaries are a low-pressure bed that takes back reabsorbed water and solutes.</p>
<p><b>Nerves</b>: sympathetic fibers constrict the arterioles (lowering filtration in shock or stress) and stimulate renin release.</p>`,
        `<p><b>Kidney function labs</b>:</p>
<ul>
<li><b>Creatinine</b> (about 0.6 to 1.2 mg/dL in adults; lower with less muscle mass): the best routine blood marker of filtration. Doubling of creatinine means roughly halving of GFR.</li>
<li><b>BUN</b> (about 7 to 20 mg/dL): rises with kidney failure, but also with dehydration, GI bleeding, high-protein intake and steroids. A BUN:creatinine ratio above 20:1 suggests a <b>prerenal</b> cause such as dehydration.</li>
<li><b>eGFR</b>: estimated filtration rate; below 60 mL/min/1.73 m² for 3 months or more defines chronic kidney disease (with other criteria). Drug doses are adjusted to it.</li>
<li><b>Urine output</b>: report less than <b>0.5 mL/kg/hr</b> (about 30 mL/hr in an average adult) for 2 or more hours.</li>
</ul>
<p><b>Acute kidney injury</b> causes:</p>
<ul>
<li><b>Prerenal</b> (low blood flow): dehydration, hemorrhage, heart failure, shock. Most common; reversible if perfusion is restored quickly.</li>
<li><b>Intrarenal</b> (damage to kidney tissue): acute tubular necrosis from prolonged ischemia or <b>nephrotoxins</b> such as aminoglycosides, vancomycin, NSAIDs and IV contrast.</li>
<li><b>Postrenal</b> (blockage of outflow): enlarged prostate, stones, tumors, a kinked catheter. Check the catheter and scan the bladder first.</li>
</ul>
<p><b>Costovertebral angle (CVA) tenderness</b> (pain when tapping over the kidney in the back) suggests <b>pyelonephritis</b>. After a kidney biopsy, watch for bleeding: vital signs, flank pain and blood in the urine.</p>`,
        `<p>Human nephron number varies more than tenfold (roughly 200,000 to over 2 million per kidney in autopsy studies by Bertram and colleagues) and is fixed by about 36 weeks of gestation; no new nephrons form after birth. Brenner's <b>hyperfiltration hypothesis</b> proposes that low nephron endowment (from low birth weight, prematurity or maternal undernutrition) forces each nephron to filter more, driving glomerular hypertension, sclerosis and later hypertension and CKD, a pathway that may help explain some disparities in kidney disease.</p>
<p>Kidney disease risk is also shaped by <b>APOL1</b> variants (G1 and G2), common in people of recent West African ancestry because they protect against African sleeping sickness; two risk alleles substantially raise the risk of focal segmental glomerulosclerosis, HIV-associated nephropathy and hypertension-attributed kidney failure. Partly in response to concerns about race-based medicine, the NKF-ASN task force recommended the <b>2021 CKD-EPI equation</b>, which estimates GFR without a race coefficient, and encouraged greater use of cystatin C. Small-molecule APOL1 channel inhibitors are now in clinical trials.</p>`,
      ],
      clinical: `<p><b>Low urine output: check the tube before you call.</b> When output drops, first look for a kinked or clamped catheter and use a bladder scanner, because blockage (postrenal) is quick to fix. Then report output under 0.5 mL/kg/hr, and review the medication list for nephrotoxic drugs.</p>`,
      remember: 'Kidney jobs: "A WET BED" (Acid-base, Water, Electrolytes, Toxin removal, Blood pressure, Erythropoietin, vitamin D). Flow of urine: "Papilla, minor, major, pelvis, ureter": "Pee Makes Many People Urinate." Afferent arrives, Efferent exits.',
    },
    {
      id: 'nephron',
      title: 'The nephron: the kidney\'s filtering unit',
      figure: 'nephron',
      levels: [
        `<p>Each kidney is packed with about a <b>million</b> tiny filters called <b>nephrons</b>. Each nephron starts with a little ball of blood vessels wrapped in a cup, like a fist pushed into a balloon. Blood gets squeezed through the ball, and water and small stuff leak into the cup. Then that liquid flows through a long, twisty tube. Along the tube, the body takes back what it needs (water, sugar and salt) and leaves the waste behind. What is left at the end is urine.</p>`,
        `<p>The <b>nephron</b> is the functional unit of the kidney. There are about <b>1 million</b> in each kidney. Each nephron has two main parts:</p>
<ol>
<li>The <b>renal corpuscle</b>: the <b>glomerulus</b> (a ball of capillaries) inside the <b>glomerular capsule</b> (Bowman's capsule). Blood is filtered here.</li>
<li>The <b>renal tubule</b>, which processes the filtrate:
<ul>
<li><b>Proximal convoluted tubule</b> (PCT): reabsorbs most water and nutrients.</li>
<li><b>Nephron loop</b> (loop of Henle): dips into the medulla and back; helps concentrate urine.</li>
<li><b>Distal convoluted tubule</b> (DCT): fine-tunes salt and water.</li>
</ul></li>
</ol>
<p>Several nephrons drain into a <b>collecting duct</b>, which carries urine through the medulla to the papilla.</p>
<p>Three processes make urine: <b>filtration</b> (blood to tubule), <b>reabsorption</b> (tubule back to blood) and <b>secretion</b> (blood into tubule).</p>`,
        `<p><b>The filtration membrane</b> has three layers that filtrate passes through:</p>
<ol>
<li><b>Fenestrated endothelium</b> of the glomerular capillaries (pores block blood cells).</li>
<li>The <b>basement membrane</b>, which is negatively charged and repels most proteins such as albumin.</li>
<li>The visceral layer of the capsule, made of <b>podocytes</b>, whose interlocking foot processes leave narrow <b>filtration slits</b>.</li>
</ol>
<p>Water, glucose, amino acids, ions, urea and creatinine pass easily. Blood cells and most plasma proteins do not; protein or blood in the urine signals damage.</p>
<p><b>Tubule cells match their jobs</b>: the PCT has simple cuboidal cells with a dense <b>brush border</b> (microvilli) and many mitochondria for heavy reabsorption; thin segments of the loop are simple squamous; the DCT has cuboidal cells with few microvilli.</p>
<p><b>Two types of nephrons</b>:</p>
<ul>
<li><b>Cortical nephrons</b> (about 85%): short loops, mostly in the cortex.</li>
<li><b>Juxtamedullary nephrons</b> (about 15%): corpuscles near the medulla, long loops plunging deep, surrounded by the <b>vasa recta</b>. They make concentrated urine possible.</li>
</ul>
<p><b>Juxtaglomerular apparatus</b> (JGA), where the DCT touches the afferent arteriole:</p>
<ul>
<li><b>Macula densa</b> cells in the tubule sense NaCl in the filtrate.</li>
<li><b>Juxtaglomerular (granular) cells</b> in the afferent arteriole wall sense stretch and secrete <b>renin</b>.</li>
</ul>`,
        `<p><b>Urinalysis clues to nephron damage</b>:</p>
<ul>
<li><b>Proteinuria</b> (protein, especially albumin): damage to the filtration barrier from diabetes or hypertension. The urine <b>albumin-to-creatinine ratio</b> is the screening test for diabetic kidney disease; foamy urine is a clue.</li>
<li><b>Hematuria</b> with red cell casts: glomerulonephritis.</li>
<li>Muddy brown granular casts: acute tubular necrosis.</li>
</ul>
<p><b>Nephrotic vs nephritic syndrome</b>:</p>
<ul>
<li><b>Nephrotic</b>: heavy proteinuria (over 3.5 g a day), low albumin, generalized <b>edema</b> (often around the eyes), high cholesterol and clotting risk. Weigh daily, monitor edema, skin care.</li>
<li><b>Nephritic</b> (such as post-streptococcal glomerulonephritis in children 1 to 3 weeks after strep throat or impetigo): hematuria (cola- or tea-colored urine), hypertension, oliguria and mild edema.</li>
</ul>
<p><b>Protecting nephrons</b>: control blood pressure and glucose; ACE inhibitors or ARBs reduce proteinuria (monitor potassium and creatinine); avoid NSAIDs in clients with kidney disease or heart failure; hydrate before IV contrast when ordered.</p>`,
        `<p>The glomerular barrier's selectivity depends mainly on the <b>slit diaphragm</b>, a zipper-like protein complex between podocyte foot processes built from <b>nephrin</b> (NPHS1) and podocin (NPHS2). Mutations in <i>NPHS1</i> cause congenital nephrotic syndrome of the Finnish type, which first proved that podocytes, not just the basement membrane, prevent albumin loss. Podocytes are terminally differentiated with very limited ability to regenerate, so podocyte loss (podocytopenia) drives progressive glomerulosclerosis, and podocyte injury is a common final pathway in diabetic nephropathy, FSGS and minimal change disease.</p>
<p>The classic "charge barrier" theory has been debated: some studies suggest albumin filters more than thought and is largely retrieved by the proximal tubule via the <b>megalin-cubilin</b> receptor complex, so tubular dysfunction contributes to albuminuria. The <b>gel permeation/diffusion</b> model (Smithies) proposes that the basement membrane acts as a size-selective gel whose permeability depends on the filtration rate itself. Single-cell RNA sequencing atlases (Kidney Precision Medicine Project) now map dozens of distinct epithelial states, including injured "failed repair" proximal tubule cells that may drive fibrosis after AKI.</p>`,
      ],
      clinical: `<p><b>Foamy urine and puffy eyes deserve a closer look.</b> They suggest protein leaking through damaged glomeruli. Weigh the client daily on the same scale, assess edema, and expect a urine albumin-to-creatinine ratio, especially in clients with diabetes or high blood pressure.</p>`,
      remember: 'Nephron path: "Glomerulus, Bowman, PCT, Loop, DCT, Collecting duct": "Good Boys Play Loud Drums Constantly." The three processes: "Filter, take Back, Secrete" (FBS, like the blood test). Podocytes have "feet" that make "slits."',
    },
  ],
  flashcards: [
    { front: 'Organs of the urinary system', back: 'Two kidneys, two ureters, the urinary bladder and the urethra.' },
    { front: 'Where are the kidneys?', back: 'Retroperitoneal, against the posterior abdominal wall at about T12 to L3; the right is slightly lower.' },
    { front: 'Renal cortex vs medulla', back: 'Cortex is the outer layer; the medulla contains the renal pyramids.' },
    { front: 'Path of urine from papilla to ureter', back: 'Papilla, minor calyx, major calyx, renal pelvis, ureter.' },
    { front: 'Hilum of the kidney', back: 'Notch where the renal artery, vein, ureter and nerves enter and leave.' },
    { front: 'Fraction of cardiac output the kidneys receive', back: 'About 20 to 25%.' },
    { front: 'Afferent vs efferent arteriole', back: 'Afferent brings blood into the glomerulus; efferent carries it out to the peritubular capillaries.' },
    { front: 'Peritubular capillaries', back: 'Low-pressure capillaries around the tubules that take back reabsorbed water and solutes.' },
    { front: 'Vasa recta', back: 'Long straight capillaries along the loops of juxtamedullary nephrons.' },
    { front: 'Hormone the kidney makes to stimulate red blood cell production', back: 'Erythropoietin (EPO).' },
    { front: 'Functional unit of the kidney', back: 'The nephron (about 1 million per kidney).' },
    { front: 'Renal corpuscle', back: 'The glomerulus plus the glomerular (Bowman\'s) capsule.' },
    { front: 'Order of the renal tubule', back: 'Proximal convoluted tubule, nephron loop, distal convoluted tubule, then collecting duct.' },
    { front: 'Three layers of the filtration membrane', back: 'Fenestrated endothelium, basement membrane, podocytes with filtration slits.' },
    { front: 'Podocytes', back: 'Cells of the capsule\'s inner layer whose foot processes form filtration slits.' },
    { front: 'Juxtamedullary nephrons', back: 'About 15% of nephrons, with long loops that allow concentrated urine.' },
    { front: 'Macula densa', back: 'Tubule cells in the JGA that sense NaCl in the filtrate.' },
    { front: 'Juxtaglomerular (granular) cells secrete...', back: 'Renin.' },
    { front: 'Urine output to report in an adult', back: 'Less than 0.5 mL/kg/hr (about 30 mL/hr) for 2 or more hours.' },
    { front: 'Prerenal, intrarenal and postrenal AKI', back: 'Prerenal: low blood flow. Intrarenal: kidney tissue damage. Postrenal: outflow blockage.' },
  ],
};
