export default {
  id: 'thyroid-parathyroid',
  title: 'Thyroid and Parathyroid Glands',
  summary: 'Thyroid hormone synthesis and effects, hyper- and hypothyroidism, and calcium control by PTH.',
  objectives: [
    'Describe the structure of the thyroid and the synthesis and actions of T3 and T4.',
    'Compare hyperthyroidism and hypothyroidism and their treatments.',
    'Explain how PTH, calcitriol and calcitonin regulate blood calcium.',
    'Recognize parathyroid disorders and hypocalcemia after neck surgery.',
  ],
  sections: [
    {
      id: 'thyroid',
      title: 'The thyroid gland',
      figure: 'thyroid',
      levels: [
        `<p>Your <b>thyroid</b> is a butterfly-shaped gland in the front of your neck. It works like the gas pedal for your body's engine. Too much thyroid hormone and you run hot, fast and jittery. Too little and you feel cold, slow and sleepy. To make its hormone, the thyroid needs <b>iodine</b>, which comes from foods like iodized salt and seafood.</p>`,
        `<p>The <b>thyroid gland</b> sits in the front of the neck below the larynx, with two lobes joined by an <b>isthmus</b>.</p>
<p>It makes:</p>
<ul>
<li><b>Thyroid hormone</b>: <b>T<sub>4</sub></b> (thyroxine) and <b>T<sub>3</sub></b> (triiodothyronine). These raise the body's <b>metabolic rate</b> (how fast cells burn fuel), increase heat production, and are needed for normal growth and brain development.</li>
<li><b>Calcitonin</b>: lowers blood calcium (a minor role in adults).</li>
</ul>
<p>Thyroid hormone needs <b>iodine</b>. Release is controlled by <b>TSH</b> from the pituitary, which is controlled by <b>TRH</b> from the hypothalamus.</p>`,
        `<p><b>Structure</b>: the thyroid is made of spherical <b>follicles</b> lined by <b>follicular cells</b> around a lumen of <b>colloid</b> containing <b>thyroglobulin</b>. <b>Parafollicular (C) cells</b> between follicles make calcitonin.</p>
<p><b>Synthesis</b>:</p>
<ol>
<li>Follicular cells make thyroglobulin and secrete it into the colloid.</li>
<li>Iodide is actively transported into the cell (sodium-iodide symporter) and moved into the colloid.</li>
<li>Iodide is oxidized to iodine (by <b>thyroid peroxidase</b>) and attached to tyrosines on thyroglobulin.</li>
<li>Iodinated tyrosines couple to form T<sub>3</sub> and T<sub>4</sub>, stored in colloid.</li>
<li>TSH stimulates endocytosis of colloid; enzymes split off T<sub>3</sub> and T<sub>4</sub>, which enter the blood.</li>
</ol>
<p>Most secreted hormone is T<sub>4</sub>, but <b>T<sub>3</sub> is the more active form</b>; tissues convert T<sub>4</sub> to T<sub>3</sub>. Both travel mostly bound to thyroxine-binding globulin.</p>
<p><b>Effects</b>: raise basal metabolic rate and O<sub>2</sub> use; increase heat production (calorigenic effect); increase heart rate and contractility (by increasing beta receptors); support growth, bone development and nervous system maturation; increase breakdown of fats and carbohydrates.</p>`,
        `<table><tr><th></th><th>Hyperthyroidism</th><th>Hypothyroidism</th></tr>
<tr><td>Most common cause</td><td><b>Graves disease</b> (antibodies stimulate TSH receptor)</td><td><b>Hashimoto thyroiditis</b> (autoimmune destruction); iodine deficiency worldwide</td></tr>
<tr><td>Metabolism</td><td>Weight loss despite big appetite, heat intolerance, sweating</td><td>Weight gain, cold intolerance, fatigue</td></tr>
<tr><td>Heart</td><td>Tachycardia, palpitations, atrial fibrillation</td><td>Bradycardia</td></tr>
<tr><td>Nervous</td><td>Anxiety, tremor, insomnia, hyperreflexia</td><td>Slowed thinking, depression, slow reflexes</td></tr>
<tr><td>GI</td><td>Diarrhea</td><td>Constipation</td></tr>
<tr><td>Skin and hair</td><td>Warm, moist skin; fine hair</td><td>Dry, coarse skin and hair; puffy face (myxedema)</td></tr>
<tr><td>Labs (primary)</td><td>Low TSH, high T<sub>4</sub>/T<sub>3</sub></td><td>High TSH, low T<sub>4</sub></td></tr>
<tr><td>Special</td><td>Exophthalmos (bulging eyes) in Graves</td><td>Menstrual irregularity, high cholesterol</td></tr>
<tr><td>Treatment</td><td>Methimazole or PTU, beta blockers for symptoms, radioactive iodine, thyroidectomy</td><td>Levothyroxine for life</td></tr></table>
<p><b>Nursing priorities</b>:</p>
<ul>
<li><b>Levothyroxine</b>: take on an <b>empty stomach</b>, same time daily (usually 30 to 60 minutes before breakfast), separate from calcium, iron and antacids by 4 hours; report palpitations or chest pain (too much). Start low in older adults and those with heart disease.</li>
<li><b>Thyroid storm</b> (hyperthyroid crisis): fever, extreme tachycardia, agitation, delirium; can follow surgery, infection or stress. Treat with antithyroid drugs, iodine (after antithyroid drug), beta blockers, steroids and cooling (no aspirin, which frees thyroid hormone).</li>
<li><b>Myxedema coma</b>: severe hypothyroidism with hypothermia, bradycardia, hypoventilation and stupor. Give IV levothyroxine, warm passively, and support breathing.</li>
<li><b>Radioactive iodine</b>: limit close contact (especially with children and pregnant people) for several days, use separate utensils, flush twice. Contraindicated in pregnancy.</li>
<li><b>After thyroidectomy</b>: watch the airway (keep a tracheostomy tray at bedside), check for bleeding at the back of the neck, assess voice (laryngeal nerve injury) and watch for <b>hypocalcemia</b> from parathyroid damage.</li>
<li><b>Congenital hypothyroidism</b> is screened in all newborns because untreated it causes intellectual disability.</li>
</ul>`,
        `<p>Thyroid hormone action is tissue-tuned by deiodinases: type 1 and type 2 deiodinases convert T<sub>4</sub> to T<sub>3</sub> (type 2 locally in brain, pituitary, brown fat), while type 3 inactivates hormone to reverse T<sub>3</sub>. Pituitary type 2 deiodinase explains why TSH responds to T<sub>4</sub> levels and why some patients on levothyroxine report persistent symptoms despite normal TSH; trials of combination T<sub>4</sub>/T<sub>3</sub> therapy have not shown consistent benefit, though a DIO2 polymorphism subgroup is under study.</p>
<p>Subclinical hypothyroidism (high TSH, normal free T<sub>4</sub>) in older adults usually should not be treated: the TRUST trial found no symptomatic benefit of levothyroxine in adults over 65. Graves orbitopathy can be treated with teprotumumab, an IGF-1 receptor antibody that reduces proptosis but can cause hearing impairment and hyperglycemia. Resmetirom, a liver-targeted thyroid hormone receptor beta agonist, was approved in 2024 for MASH (metabolic dysfunction-associated steatohepatitis) with fibrosis.</p>`,
      ],
      remember: 'Hyperthyroid = "everything speeds up and heats up"; hypothyroid = "everything slows down and cools off." T3 is "the real Thing." Levothyroxine: "empty stomach, same time, wait to eat." Thyroid storm: no aspirin.',
    },
    {
      id: 'parathyroid',
      title: 'Parathyroid glands and calcium balance',
      levels: [
        `<p>Behind your thyroid are four tiny glands, each about the size of a grain of rice. They are the <b>parathyroids</b>, and their job is to keep the calcium in your blood just right. Your muscles and nerves need the perfect amount of calcium to work. Too little and your muscles twitch and cramp.</p>`,
        `<p>The <b>parathyroid glands</b> (usually four) sit on the back of the thyroid. They make <b>parathyroid hormone (PTH)</b>, the main hormone that <b>raises blood calcium</b>.</p>
<p>When blood calcium drops, PTH:</p>
<ul>
<li>Pulls calcium out of <b>bones</b> (by stimulating osteoclasts).</li>
<li>Makes the <b>kidneys</b> keep more calcium (and get rid of more phosphate).</li>
<li>Makes the kidneys activate <b>vitamin D</b>, which helps the <b>intestines</b> absorb more calcium from food.</li>
</ul>
<p><b>Calcitonin</b> from the thyroid does the opposite (lowers calcium), but it plays only a small role in adults.</p>
<p>Normal total serum calcium is about <b>8.5 to 10.5 mg/dL</b>.</p>`,
        `<p><b>Regulation</b>: <b>chief cells</b> sense blood Ca<sup>2+</sup> through a calcium-sensing receptor: low Ca<sup>2+</sup> increases PTH (humoral stimulus); high Ca<sup>2+</sup> suppresses it.</p>
<p><b>Calcitriol</b> (1,25-dihydroxyvitamin D): vitamin D made in skin or eaten is converted in the liver to 25-hydroxyvitamin D (the form measured to check vitamin D status) and in the kidney to calcitriol (stimulated by PTH). Calcitriol increases intestinal Ca<sup>2+</sup> and phosphate absorption.</p>
<p><b>Phosphate</b> moves opposite to calcium in the blood. PTH lowers phosphate by increasing its loss in urine. In kidney failure, phosphate rises and calcitriol falls, so calcium falls and PTH rises (<b>secondary hyperparathyroidism</b>).</p>
<p><b>Why calcium matters</b>: Ca<sup>2+</sup> is needed for nerve and muscle function, heart contraction, blood clotting, and hormone and neurotransmitter release. Low extracellular Ca<sup>2+</sup> makes Na<sup>+</sup> channels open more easily, so nerves fire spontaneously (tetany).</p>`,
        `<p>Calcium disorders in nursing:</p>
<ul>
<li><b>Hypocalcemia</b> (after thyroid or parathyroid surgery, kidney failure, low magnesium, massive blood transfusion, pancreatitis): perioral and fingertip tingling, muscle cramps, <b>Chvostek sign</b> (tapping the facial nerve causes twitching), <b>Trousseau sign</b> (BP cuff inflation causes carpal spasm), laryngospasm, seizures, prolonged QT. Keep <b>IV calcium gluconate</b> at the bedside after thyroidectomy; give slowly with cardiac monitoring.</li>
<li><b>Hypercalcemia</b> (primary hyperparathyroidism, cancer, immobility): "<b>stones, bones, groans, moans and thrones</b>": kidney stones, bone pain and fractures, abdominal pain and constipation, depression and confusion, and polyuria. Also muscle weakness and shortened QT. Treat with IV saline, then loop diuretics if ordered, calcitonin, bisphosphonates; encourage mobility and fluids.</li>
<li><b>Albumin correction</b>: about 40% of calcium is bound to albumin, so low albumin lowers total calcium without changing the active ionized calcium. Ionized calcium is the most accurate measure.</li>
<li>Clients on <b>dialysis</b> take phosphate binders with meals and may need calcitriol.</li>
</ul>`,
        `<p>The calcium-sensing receptor (CaSR) is a GPCR whose set point determines PTH secretion; inactivating mutations cause familial hypocalciuric hypercalcemia (benign, low urinary calcium, no surgery needed), and activating mutations cause autosomal dominant hypocalcemia. Calcimimetics (cinacalcet, etelcalcetide) increase CaSR sensitivity, treating secondary hyperparathyroidism in dialysis and parathyroid carcinoma. FGF23 from osteocytes is a phosphaturic hormone that suppresses calcitriol; excess causes tumor-induced osteomalacia and X-linked hypophosphatemia, now treated with the anti-FGF23 antibody burosumab.</p>
<p>Chronic hypoparathyroidism, most often after neck surgery, was historically treated with calcium and calcitriol, which risks hypercalciuria and kidney damage; palopegteriparatide (TransCon PTH), a long-acting PTH prodrug, was FDA approved in 2024 to replace the missing hormone physiologically. Primary hyperparathyroidism is now usually found incidentally on routine calcium screening; parathyroidectomy is curative and recommended for symptomatic disease or criteria such as age under 50, osteoporosis or kidney stones.</p>`,
      ],
      clinical: `<p><b>After thyroidectomy:</b> ask the client every few hours about tingling around the mouth or in the fingers, and check Chvostek and Trousseau signs. Tingling is an early warning of hypocalcemia from parathyroid injury; report it before tetany or laryngospasm develops.</p>`,
      remember: 'PTH "Pulls calcium To the blood" from bone, kidney and gut. CalciTONin "TONes down" calcium. Hypercalcemia: "stones, bones, groans, moans and thrones." Low calcium = twitchy ("CATs go numb": Convulsions, Arrhythmias, Tetany, numbness and tingling).',
    },
  ],
  flashcards: [
    { front: 'Thyroid follicle contents', back: 'Colloid containing thyroglobulin, the storage form of thyroid hormone.' },
    { front: 'Element required for thyroid hormone', back: 'Iodine.' },
    { front: 'T3 vs T4', back: 'T4 is secreted most; T3 is the more active form (made from T4 in tissues).' },
    { front: 'Main effects of thyroid hormone', back: 'Raises metabolic rate and heat, increases heart rate, supports growth and brain development.' },
    { front: 'Cells that make calcitonin', back: 'Parafollicular (C) cells of the thyroid.' },
    { front: 'Graves disease', back: 'Autoimmune hyperthyroidism from TSH receptor-stimulating antibodies; exophthalmos.' },
    { front: 'Hashimoto thyroiditis', back: 'Autoimmune hypothyroidism; most common US cause of hypothyroidism.' },
    { front: 'Labs in primary hypothyroidism', back: 'High TSH, low free T4.' },
    { front: 'Levothyroxine teaching', back: 'Empty stomach, same time daily, separate from calcium and iron, lifelong; report palpitations.' },
    { front: 'Thyroid storm signs', back: 'High fever, severe tachycardia, agitation, delirium.' },
    { front: 'Myxedema coma signs', back: 'Hypothermia, bradycardia, hypoventilation, decreased consciousness.' },
    { front: 'Post-thyroidectomy priorities', back: 'Airway, bleeding, voice changes, hypocalcemia (calcium gluconate at bedside).' },
    { front: 'PTH effects', back: 'Raises blood calcium: bone resorption, kidney Ca2+ reabsorption, calcitriol activation; lowers phosphate.' },
    { front: 'Chvostek vs Trousseau sign', back: 'Chvostek: facial twitch on tapping. Trousseau: carpal spasm with BP cuff. Both mean hypocalcemia.' },
    { front: 'Hypercalcemia symptoms', back: 'Stones, bones, groans, moans, thrones: kidney stones, bone pain, GI pain, confusion, polyuria.' },
    { front: 'Calcium and phosphate relationship', back: 'Usually inverse; kidney failure raises phosphate and lowers calcium.' },
  ],
};
