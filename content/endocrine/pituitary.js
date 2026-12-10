export default {
  id: 'pituitary',
  title: 'Hypothalamus and Pituitary',
  summary: 'The control center of the endocrine system: anterior and posterior pituitary hormones and their disorders.',
  objectives: [
    'Describe how the hypothalamus controls the anterior and posterior pituitary.',
    'List the anterior pituitary hormones and their targets and actions.',
    'Describe ADH and oxytocin and explain SIADH and diabetes insipidus.',
    'Relate growth hormone excess and deficiency to clinical findings.',
  ],
  sections: [
    {
      id: 'anterior-pituitary',
      title: 'The hypothalamus and anterior pituitary',
      figure: 'pituitary',
      levels: [
        `<p>Deep in your head, under your brain, there is a pea-sized gland called the <b>pituitary</b>. It is often called the "master gland" because it tells many other glands what to do. But it has a boss too: the <b>hypothalamus</b>, a part of the brain right above it. The hypothalamus tells the pituitary, and the pituitary tells the other glands.</p>`,
        `<p>The <b>pituitary gland</b> (hypophysis) hangs below the hypothalamus by a stalk and sits in the <b>sella turcica</b> of the sphenoid bone. It has two parts:</p>
<ul>
<li><b>Anterior pituitary</b> (front): real glandular tissue that makes its own hormones when the hypothalamus sends <b>releasing</b> or <b>inhibiting hormones</b>.</li>
<li><b>Posterior pituitary</b> (back): nerve tissue that stores and releases hormones made by the hypothalamus.</li>
</ul>
<p><b>Anterior pituitary hormones</b>:</p>
<ul>
<li><b>GH</b> (growth hormone): growth of bones and muscles, metabolism.</li>
<li><b>TSH</b> (thyroid-stimulating hormone): tells the thyroid to make thyroid hormone.</li>
<li><b>ACTH</b> (adrenocorticotropic hormone): tells the adrenal cortex to make cortisol.</li>
<li><b>FSH</b> and <b>LH</b>: control the ovaries and testes.</li>
<li><b>PRL</b> (prolactin): milk production.</li>
</ul>`,
        `<p><b>Hypothalamic-hypophyseal portal system</b>: hypothalamic neurons release hormones into a capillary bed in the median eminence; portal veins carry them directly to a second capillary bed in the anterior pituitary, so tiny amounts reach high concentrations.</p>
<table><tr><th>Hypothalamic hormone</th><th>Anterior pituitary effect</th></tr>
<tr><td>TRH</td><td>Stimulates TSH (and prolactin)</td></tr>
<tr><td>CRH</td><td>Stimulates ACTH</td></tr>
<tr><td>GnRH</td><td>Stimulates FSH and LH</td></tr>
<tr><td>GHRH</td><td>Stimulates GH</td></tr>
<tr><td>Somatostatin (GHIH)</td><td>Inhibits GH (and TSH)</td></tr>
<tr><td>Dopamine (PIH)</td><td>Inhibits prolactin</td></tr></table>
<p><b>TSH, ACTH, FSH and LH</b> are <b>tropic</b> hormones: they act on other endocrine glands.</p>
<p><b>Growth hormone</b>: promotes protein synthesis and cell division, mostly through <b>insulin-like growth factor 1 (IGF-1)</b> made by the liver. It is <b>anabolic</b> for protein and bone but raises blood glucose (anti-insulin effect) and promotes fat breakdown. Secretion peaks during deep sleep and with exercise, fasting and stress.</p>
<p><b>Prolactin</b> stimulates milk production after birth; suckling raises it. <b>FSH</b> stimulates follicle growth and sperm production; <b>LH</b> triggers ovulation and testosterone production.</p>`,
        `<p>Pituitary disorders in nursing:</p>
<ul>
<li><b>GH excess</b>: before growth plates close it causes <b>gigantism</b>; after they close it causes <b>acromegaly</b>: enlarged hands, feet, jaw and tongue, coarse facial features, sleep apnea, hypertension and glucose intolerance. Usually a pituitary adenoma.</li>
<li><b>GH deficiency</b> in children: short stature, delayed growth; treated with daily or weekly GH injections. Plot growth on charts.</li>
<li><b>Pituitary tumors</b> can press on the <b>optic chiasm</b>, causing loss of peripheral vision (bitemporal hemianopia) and headaches.</li>
<li><b>Transsphenoidal hypophysectomy</b> (surgery through the nose): afterward, avoid coughing, sneezing, blowing the nose, bending over and straining (risk of CSF leak); test clear nasal drainage for glucose; watch for diabetes insipidus (high urine output). Use mouth care instead of toothbrushing until healed.</li>
<li><b>Prolactinoma</b>: milky nipple discharge, missed periods, infertility, low libido; treated with dopamine agonists (cabergoline).</li>
<li><b>Postpartum pituitary necrosis</b> (Sheehan syndrome) after severe hemorrhage: failure to lactate and later hypopituitarism.</li>
</ul>`,
        `<p>Hypopituitarism typically loses hormones in a characteristic order as a mass expands (GH, then LH/FSH, then TSH, then ACTH), with prolactin often rising from stalk compression that interrupts dopamine inhibition (the "stalk effect"). Pituitary apoplexy (hemorrhage into an adenoma) presents with sudden headache, visual loss, ophthalmoplegia and acute adrenal insufficiency, so stress-dose hydrocortisone is given before imaging confirms the diagnosis.</p>
<p>Acromegaly is diagnosed by elevated IGF-1 and failure of GH suppression after oral glucose; treatment is transsphenoidal surgery, then somatostatin analogs (octreotide, lanreotide, pasireotide), the GH receptor antagonist pegvisomant, or radiation. Long-acting weekly GH formulations (somapacitan, lonapegsomatropin, somatrogon) have reduced injection burden in pediatric GH deficiency. Immune checkpoint inhibitors (particularly anti-CTLA-4) can cause hypophysitis, presenting with headache and fatigue from ACTH deficiency, which is usually permanent.</p>`,
      ],
      remember: 'Anterior pituitary hormones "FLAT PiG": FSH, LH, ACTH, TSH, PRL, GH (FLAT = tropic hormones; PiG = direct). Acromegaly: "my hat, ring and shoes don\'t fit anymore."',
    },
    {
      id: 'posterior-pituitary',
      title: 'Posterior pituitary: ADH and oxytocin',
      levels: [
        `<p>The back part of the pituitary releases two hormones. One, called <b>ADH</b>, tells your kidneys to save water when you are thirsty, so you pee less. The other, <b>oxytocin</b>, helps a mom push her baby out and helps her milk flow. It is sometimes called the "cuddle hormone."</p>`,
        `<p>The <b>posterior pituitary</b> stores and releases two hormones made by the hypothalamus:</p>
<ul>
<li><b>Antidiuretic hormone (ADH)</b>, also called <b>vasopressin</b>: makes the kidneys <b>hold onto water</b>, so urine becomes more concentrated and less of it is made. It is released when the blood gets too concentrated (dehydration) or blood pressure falls. Alcohol <b>blocks</b> ADH, which is why drinking makes you pee more.</li>
<li><b>Oxytocin</b>: causes <b>uterine contractions</b> during labor and the <b>milk let-down</b> reflex during breastfeeding. It also plays a role in bonding.</li>
</ul>`,
        `<p><b>Hypothalamic-hypophyseal tract</b>: neurons in the supraoptic and paraventricular nuclei of the hypothalamus make ADH and oxytocin; the hormones travel down their axons and are stored in axon terminals in the posterior pituitary until nerve impulses trigger release.</p>
<p><b>ADH</b>: <b>osmoreceptors</b> in the hypothalamus detect rising plasma osmolality (normal about 275 to 295 mOsm/kg); baroreceptors detect large drops in blood volume or pressure. ADH inserts <b>aquaporin-2</b> water channels into the collecting ducts of the kidney, so water is reabsorbed. At high levels it also <b>constricts blood vessels</b> (hence "vasopressin"). Inhibited by alcohol, high blood volume, and low osmolality.</p>
<p><b>Oxytocin</b>: stretch of the cervix triggers release (positive feedback, the <b>Ferguson reflex</b>); suckling triggers milk ejection by contracting myoepithelial cells around milk glands.</p>`,
        `<p>ADH disorders are mirror images. Know them cold:</p>
<table><tr><th></th><th>Diabetes insipidus (DI): too little ADH effect</th><th>SIADH: too much ADH</th></tr>
<tr><td>Urine</td><td>Huge volume (can exceed 3 L/day), very dilute, low specific gravity (under 1.005)</td><td>Small volume, concentrated, high specific gravity</td></tr>
<tr><td>Serum sodium</td><td><b>High</b> (hypernatremia), high serum osmolality</td><td><b>Low</b> (dilutional hyponatremia), low serum osmolality</td></tr>
<tr><td>Body fluid</td><td>Dehydration, extreme thirst</td><td>Water retention, weight gain (usually no edema)</td></tr>
<tr><td>Causes</td><td>Head injury, pituitary surgery, tumors (central DI); lithium (nephrogenic DI)</td><td>Small cell lung cancer, head injury, meningitis, drugs (SSRIs, carbamazepine), postoperative pain and nausea</td></tr>
<tr><td>Treatment</td><td><b>Desmopressin</b> (DDAVP) for central DI; fluids</td><td><b>Fluid restriction</b>, treat cause, hypertonic saline if severe, tolvaptan; correct sodium slowly</td></tr></table>
<p>Nursing care: <b>strict intake and output</b>, <b>daily weights</b> (same time, same scale), monitor serum sodium and neuro status (confusion, seizures with low sodium; seizure precautions in severe hyponatremia).</p>
<p><b>Oxytocin (Pitocin)</b>: induces or augments labor and controls postpartum hemorrhage. Monitor contractions and fetal heart rate continuously; stop the infusion for tachysystole or fetal distress. High doses can cause water intoxication because oxytocin has mild ADH-like effects.</p>
<p><b>Vasopressin</b> infusions are used as a vasopressor in septic shock and cardiac arrest.</p>`,
        `<p>Hyponatremia evaluation starts with serum osmolality, volume status and urine osmolality and sodium; SIADH is a diagnosis of exclusion requiring euvolemia, inappropriately concentrated urine (above 100 mOsm/kg), urine sodium above about 30 mEq/L, and normal thyroid and adrenal function. Treatment options beyond fluid restriction include oral urea and vaptans (tolvaptan, a V2 antagonist, carries a hepatotoxicity warning and risks overly rapid correction). Correction limits (generally no more than 8 to 10 mEq/L in 24 hours for chronic hyponatremia) prevent osmotic demyelination; relowering with D5W and desmopressin ("DDAVP clamp") can rescue overcorrection.</p>
<p>The name "diabetes insipidus" is being replaced by "arginine vasopressin deficiency" (central) and "arginine vasopressin resistance" (nephrogenic) to prevent confusion with diabetes mellitus, after reports of patient harm from mix-ups. Copeptin, a stable fragment of the vasopressin precursor, now aids diagnosis after hypertonic saline or arginine stimulation, outperforming the classic water deprivation test.</p>`,
      ],
      clinical: `<p><b>DI vs SIADH shortcut:</b> DI = "Dry Inside" (dehydrated, high sodium, peeing gallons of dilute urine). SIADH = "Soaked Inside And Dilute Hyponatremia" (holding water, low sodium, little concentrated urine). Daily weights and sodium checks for both.</p>`,
      remember: 'ADH = "Adds Da H2O back." Posterior pituitary "stores, doesn\'t make": ADH and oxytocin are made in the hypothalamus. "Alcohol blocks ADH, so you break the seal." DI: high sodium, lots of urine. SIADH: low sodium, little urine.',
    },
  ],
  flashcards: [
    { front: 'Why the hypothalamus controls the pituitary', back: 'It sends releasing and inhibiting hormones to the anterior pituitary and makes the hormones stored in the posterior pituitary.' },
    { front: 'Hypothalamic-hypophyseal portal system', back: 'Blood vessels carrying hypothalamic hormones directly to the anterior pituitary.' },
    { front: 'Six anterior pituitary hormones', back: 'GH, TSH, ACTH, FSH, LH, prolactin.' },
    { front: 'Tropic hormones', back: 'Hormones that stimulate other endocrine glands: TSH, ACTH, FSH, LH.' },
    { front: 'What inhibits prolactin?', back: 'Dopamine from the hypothalamus.' },
    { front: 'Growth hormone actions', back: 'Stimulates growth via IGF-1; builds protein and bone; raises blood glucose; breaks down fat.' },
    { front: 'Gigantism vs acromegaly', back: 'GH excess before vs after growth plates close.' },
    { front: 'Pituitary tumor visual sign', back: 'Bitemporal hemianopia from optic chiasm compression.' },
    { front: 'After transsphenoidal surgery, avoid', back: 'Coughing, sneezing, nose blowing, bending, straining, toothbrushing; watch for CSF leak and DI.' },
    { front: 'Posterior pituitary hormones', back: 'ADH (vasopressin) and oxytocin, made in the hypothalamus.' },
    { front: 'ADH action', back: 'Inserts aquaporins in kidney collecting ducts to reabsorb water.' },
    { front: 'Oxytocin actions', back: 'Uterine contractions in labor; milk let-down.' },
    { front: 'Diabetes insipidus findings', back: 'Large volumes of dilute urine, low urine specific gravity, high serum sodium, thirst.' },
    { front: 'SIADH findings', back: 'Concentrated low-volume urine, low serum sodium, water retention.' },
    { front: 'Main treatment for SIADH', back: 'Fluid restriction and treat the cause; correct sodium slowly.' },
    { front: 'Main treatment for central DI', back: 'Desmopressin (DDAVP).' },
  ],
};
