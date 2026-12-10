export default {
  id: 'pancreas',
  title: 'Pancreas, Diabetes and Other Glands',
  summary: 'Insulin and glucagon, diabetes mellitus and its emergencies, and the pineal, thymus, gonads and hormone-making organs.',
  objectives: [
    'Describe the pancreatic islets and the opposing actions of insulin and glucagon.',
    'Compare type 1 and type 2 diabetes and recognize DKA, HHS and hypoglycemia.',
    'Apply core nursing knowledge of insulin and glucose management.',
    'Describe hormones of the pineal gland, thymus, gonads and other organs.',
  ],
  sections: [
    {
      id: 'insulin-glucagon',
      title: 'Insulin and glucagon',
      figure: 'glucoseBalance',
      levels: [
        `<p>Your body runs on sugar from food. Your <b>pancreas</b> makes two hormones that keep your blood sugar just right. When you eat and your sugar goes up, <b>insulin</b> unlocks your cells so sugar can go inside and be used. When you haven't eaten for a while and your sugar goes down, <b>glucagon</b> tells your liver to let some stored sugar out. They work like a seesaw.</p>`,
        `<p>The <b>pancreas</b> is both an exocrine gland (digestive enzymes) and an endocrine gland. Its endocrine cells are in clusters called <b>pancreatic islets</b> (islets of Langerhans).</p>
<ul>
<li><b>Beta cells</b> make <b>insulin</b>, which <b>lowers</b> blood glucose by helping cells (especially muscle and fat) take in glucose, and by helping the liver store glucose as glycogen.</li>
<li><b>Alpha cells</b> make <b>glucagon</b>, which <b>raises</b> blood glucose by telling the liver to break down glycogen and make new glucose.</li>
</ul>
<p>Normal fasting blood glucose is about <b>70 to 99 mg/dL</b>.</p>`,
        `<p><b>Islet cells</b>: alpha (glucagon), beta (insulin, about 70% of islet cells), delta (<b>somatostatin</b>, which inhibits both insulin and glucagon locally), and PP cells (pancreatic polypeptide).</p>
<p><b>Insulin</b> (after a meal):</p>
<ul>
<li>Inserts <b>GLUT4</b> glucose transporters into muscle and fat cell membranes.</li>
<li>Promotes <b>glycogenesis</b> (glycogen storage), <b>lipogenesis</b> (fat storage) and protein synthesis.</li>
<li>Inhibits gluconeogenesis, glycogen breakdown and fat breakdown.</li>
<li>Moves <b>potassium into cells</b>.</li>
<li>Stimulated by high glucose, amino acids, GI hormones (incretins like GLP-1) and parasympathetic activity.</li>
</ul>
<p>The brain, liver, kidneys and RBCs take up glucose without needing insulin.</p>
<p><b>Glucagon</b> (fasting): promotes <b>glycogenolysis</b>, <b>gluconeogenesis</b>, and release of glucose by the liver; also promotes fat breakdown and ketone production. Stimulated by low glucose, high amino acids and sympathetic activity.</p>
<p>Other hormones that raise glucose (counterregulatory): epinephrine, cortisol, GH.</p>`,
        `<p>Insulin and glucagon at the bedside:</p>
<ul>
<li><b>Hyperkalemia treatment</b> uses IV regular insulin (with dextrose to prevent hypoglycemia) because insulin drives K<sup>+</sup> into cells.</li>
<li><b>Glucagon</b> (injection or nasal powder) treats severe hypoglycemia when the client cannot swallow; turn them on their side because it can cause vomiting. Teach family members how to use it.</li>
<li>Insulin is the most common <b>high-alert medication</b>: double-check doses with another nurse per policy, use insulin syringes or pens only, and never use "U" as an abbreviation.</li>
<li><b>Pancreatitis</b> or pancreatectomy can damage islets and cause diabetes.</li>
</ul>`,
        `<p>Insulin secretion is coupled to glucose metabolism: glucose enters beta cells via GLUT2 (GLUT1 in humans predominantly), glucokinase acts as the glucose sensor, rising ATP/ADP closes K-ATP channels (SUR1/Kir6.2), depolarization opens calcium channels and triggers exocytosis. Sulfonylureas close K-ATP channels directly; activating mutations in KCNJ11 cause neonatal diabetes that can switch from insulin to sulfonylurea therapy. Incretins (GLP-1, GIP) amplify glucose-dependent secretion via cAMP, which is why GLP-1 agonists rarely cause hypoglycemia alone.</p>
<p>Glucagon is increasingly viewed as a partner in disease: inappropriate hyperglucagonemia contributes to hyperglycemia in both type 1 and type 2 diabetes ("bihormonal hypothesis"), and the liver-alpha cell axis links amino acid metabolism to glucagon secretion. Triple agonists of GLP-1, GIP and glucagon receptors (retatrutide) exploit glucagon's energy expenditure and hepatic fat-lowering effects for weight loss.</p>`,
      ],
      remember: 'Insulin = "In" (puts glucose into cells, lowers it); glucaGON = "glucose is GONe, make more" (raises it). "Beta cells Build insulin; Alpha cells Add sugar."',
    },
    {
      id: 'diabetes',
      title: 'Diabetes mellitus',
      levels: [
        `<p>In <b>diabetes</b>, the body has trouble using sugar. Either the pancreas stops making insulin, or the body stops listening to insulin. The sugar gets stuck in the blood instead of going into cells. People with diabetes check their blood sugar, eat carefully, exercise and often take medicine or insulin shots to stay healthy.</p>`,
        `<p><b>Diabetes mellitus</b> is a group of diseases with <b>high blood glucose</b> (hyperglycemia).</p>
<ul>
<li><b>Type 1</b>: the immune system destroys beta cells, so the body makes <b>little or no insulin</b>. Usually starts in childhood or young adulthood. <b>Insulin is required</b>.</li>
<li><b>Type 2</b>: the body's cells don't respond well to insulin (<b>insulin resistance</b>), and the pancreas gradually can't keep up. Linked to genetics, obesity and inactivity. About 90 to 95% of cases. Treated with lifestyle changes, oral or injectable medicines, and sometimes insulin.</li>
<li><b>Gestational diabetes</b>: develops during pregnancy; raises future type 2 risk.</li>
</ul>
<p><b>Classic signs</b> ("3 Ps"): <b>polyuria</b> (lots of urine), <b>polydipsia</b> (thirst), <b>polyphagia</b> (hunger), plus weight loss (especially type 1), fatigue and blurred vision.</p>
<p><b>Diagnosis</b>: fasting glucose 126 mg/dL or higher, A1C 6.5% or higher, 2-hour glucose tolerance test 200 or higher, or a random glucose 200 or higher with symptoms. <b>Prediabetes</b>: fasting 100 to 125 or A1C 5.7 to 6.4%.</p>`,
        `<p><b>Why the symptoms happen</b>: glucose above the kidney threshold (about 180 mg/dL) spills into urine, pulling water with it (osmotic diuresis → polyuria → dehydration → thirst). Cells starve for glucose despite high blood levels → hunger and fat and protein breakdown → weight loss.</p>
<p><b>Ketoacidosis</b>: with no insulin (type 1), fat breakdown is unchecked; the liver turns fatty acids into <b>ketone bodies</b>, which are acids. Blood pH falls (metabolic acidosis); the body tries to blow off CO<sub>2</sub> with deep, rapid <b>Kussmaul respirations</b>; breath smells fruity (acetone).</p>
<p><b>Long-term complications</b> (from damage to blood vessels and nerves):</p>
<ul>
<li><b>Microvascular</b>: retinopathy (blindness), nephropathy (kidney failure), neuropathy (numb feet, gastroparesis).</li>
<li><b>Macrovascular</b>: heart attack, stroke, peripheral artery disease.</li>
<li>Poor wound healing and infections, leading to foot ulcers and amputations.</li>
</ul>
<p><b>A1C</b> (glycated hemoglobin) reflects average glucose over about <b>3 months</b> (the life span of RBCs). Many adults aim for below 7%.</p>`,
        `<table><tr><th></th><th>Hypoglycemia</th><th>DKA</th><th>HHS</th></tr>
<tr><td>Glucose</td><td><b>Below 70</b> mg/dL</td><td>Usually above 250</td><td>Often above 600</td></tr>
<tr><td>Who</td><td>Anyone on insulin or sulfonylureas</td><td>Mostly type 1</td><td>Mostly type 2, older adults</td></tr>
<tr><td>Onset</td><td>Sudden</td><td>Hours to a day</td><td>Days</td></tr>
<tr><td>Signs</td><td>Shaky, sweaty, anxious, hungry, tachycardia, confusion, seizures</td><td>Kussmaul breathing, fruity breath, nausea, abdominal pain, dehydration, ketones, pH below 7.3</td><td>Severe dehydration, confusion, very high osmolality, no or minimal ketones</td></tr>
<tr><td>Treatment</td><td><b>Rule of 15</b>: 15 g fast carbs, recheck in 15 minutes, repeat if still below 70, then a snack with protein. Unconscious: IV dextrose or glucagon.</td><td>IV fluids first, then IV regular insulin infusion; replace potassium; add dextrose when glucose falls to about 200 to 250</td><td>Aggressive IV fluids, insulin, electrolytes</td></tr></table>
<p><b>Insulin basics</b>:</p>
<ul>
<li>Rapid-acting (lispro, aspart): onset about 15 minutes; give with meals. Short-acting (<b>regular</b>): onset 30 to 60 minutes; the only insulin given IV. Intermediate (<b>NPH</b>): cloudy; peaks 4 to 12 hours. Long-acting (glargine, detemir, degludec): no peak; basal coverage; <b>do not mix</b> with other insulins.</li>
<li>Mixing NPH with regular: <b>"clear before cloudy"</b> (draw up regular first).</li>
<li>Rotate injection sites within the same region; the abdomen absorbs fastest.</li>
<li><b>Potassium in DKA</b>: serum K<sup>+</sup> may look normal or high, but total body K<sup>+</sup> is depleted, and insulin drives it into cells. Confirm K<sup>+</sup> is at least 3.3 mEq/L before starting insulin, and monitor closely.</li>
<li><b>Sick day rules</b>: keep taking insulin, check glucose every 2 to 4 hours, check ketones, drink fluids, call for persistent vomiting or high ketones.</li>
<li><b>Foot care</b>: inspect daily with a mirror, wear well-fitting shoes, never go barefoot, trim nails straight across (or see a podiatrist), avoid heating pads.</li>
<li><b>Metformin</b>: hold before iodinated contrast and with kidney impairment (lactic acidosis risk). <b>SGLT2 inhibitors</b> (-gliflozin) cause glucose in urine (genital infections) and rarely euglycemic DKA; <b>GLP-1 agonists</b> (-glutide) cause nausea and must be reported with severe abdominal pain (pancreatitis).</li>
</ul>`,
        `<p>Type 1 diabetes is now staged before symptoms: stage 1 (two or more islet autoantibodies, normal glucose), stage 2 (dysglycemia), stage 3 (clinical diabetes). Teplizumab, an anti-CD3 antibody, delays progression from stage 2 to stage 3 by a median of about 2 years and was FDA approved in 2022, prompting autoantibody screening of relatives. Stem cell-derived islet therapies (zimislecel) have produced insulin independence in early trials, though they require immunosuppression; gene-edited "hypoimmune" islets aim to avoid it.</p>
<p>Automated insulin delivery ("closed-loop" or hybrid artificial pancreas) systems linking CGM with pumps improve time-in-range and reduce hypoglycemia across ages, and CGM metrics (time in range 70 to 180 mg/dL, goal above 70%) complement A1C. In type 2 diabetes, agent selection is driven by comorbidity: SGLT2 inhibitors for heart failure and CKD, GLP-1 receptor agonists for atherosclerotic disease and obesity. Remission of type 2 diabetes through substantial weight loss (DiRECT trial; bariatric surgery) reframes it as partly reversible beta-cell dysfunction driven by ectopic fat.</p>`,
      ],
      clinical: `<p><b>When in doubt, treat as hypoglycemia.</b> A shaky, sweaty, confused client with diabetes gets a glucose check right away. If you cannot check, give fast carbs. A few minutes of extra sugar does little harm, but untreated hypoglycemia can cause seizures and brain injury.</p>`,
      remember: 'Hypoglycemia: "cold and clammy, need some candy." Hyperglycemia: "hot and dry, sugar\'s high." Mixing insulin: "clear before cloudy" (RN: Regular then NPH). DKA = "Dehydrated, Kussmaul, Acidotic." Rule of 15.',
    },
    {
      id: 'other-glands',
      title: 'Pineal, thymus, gonads and other hormone makers',
      levels: [
        `<p>Some other body parts make hormones too. A tiny gland in your brain makes a "sleepy time" hormone when it gets dark. Your heart, kidneys, stomach and even your fat make hormones. And when you grow up, your ovaries or testes make the hormones that cause puberty.</p>`,
        `<ul>
<li><b>Pineal gland</b> (in the brain): makes <b>melatonin</b>, which rises in darkness and helps control the sleep-wake cycle.</li>
<li><b>Thymus</b> (in the chest, large in children): makes <b>thymosins</b> that help <b>T cells</b> mature. It shrinks after puberty.</li>
<li><b>Ovaries</b>: make <b>estrogens</b> and <b>progesterone</b>, which drive female puberty, the menstrual cycle and pregnancy.</li>
<li><b>Testes</b>: make <b>testosterone</b>, which drives male puberty, sperm production, muscle and bone growth, and sex drive.</li>
<li><b>Other organs</b>: the <b>kidneys</b> make <b>erythropoietin (EPO)</b> (red blood cell production) and renin; the <b>heart</b> makes <b>atrial natriuretic peptide (ANP)</b>, which lowers blood volume and pressure; the <b>stomach and intestines</b> make gastrin, secretin and others; <b>fat</b> makes <b>leptin</b> (tells the brain you are full); the <b>placenta</b> makes hCG, estrogen and progesterone.</li>
</ul>`,
        `<p><b>Melatonin</b>: light hitting the retina signals the suprachiasmatic nucleus of the hypothalamus, which inhibits the pineal gland; darkness allows melatonin release. It sets circadian rhythms and seasonal changes.</p>
<p><b>Gonadal hormones</b> are controlled by the HPG axis (GnRH → FSH/LH). <b>Inhibin</b> from the gonads specifically inhibits FSH.</p>
<p><b>Heart and kidney hormones</b>:</p>
<ul>
<li><b>ANP and BNP</b>: released when the atria and ventricles are stretched; promote sodium and water loss (natriuresis), dilate vessels and inhibit renin and aldosterone; opposite of RAAS.</li>
<li><b>EPO</b>: released when kidney O<sub>2</sub> is low; stimulates RBC production in red marrow.</li>
<li><b>Calcitriol</b>: active vitamin D made in the kidney.</li>
</ul>
<p><b>Adipose hormones</b>: <b>leptin</b> (satiety, energy balance) and <b>adiponectin</b> (improves insulin sensitivity; lower in obesity). <b>Ghrelin</b> from the stomach increases hunger.</p>
<p><b>Aging</b>: GH, estrogen (menopause), testosterone (gradual) and melatonin decline; thyroid function and glucose tolerance may change.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li><b>BNP</b> levels help diagnose and monitor <b>heart failure</b>; higher values mean more cardiac stretch.</li>
<li><b>Anemia of chronic kidney disease</b> results from low EPO; it is treated with erythropoiesis-stimulating agents (epoetin alfa). Monitor BP and hemoglobin (target usually not above about 11 g/dL due to clot and stroke risk); check iron levels.</li>
<li>Athletes may misuse EPO or anabolic steroids ("doping"); risks include clots, stroke, liver damage, infertility and mood changes.</li>
<li><b>Menopause</b>: falling estrogen causes hot flashes, vaginal dryness and bone loss; hormone therapy decisions are individualized.</li>
<li><b>Melatonin</b> can help jet lag and some sleep problems; in hospitals, protect darkness and sleep at night to support circadian rhythms and reduce delirium.</li>
<li><b>Testosterone therapy</b> requires monitoring of hematocrit (polycythemia) and teaching to prevent transfer of topical gels to children and partners.</li>
</ul>`,
        `<p>Leptin deficiency (rare congenital LEP mutations) causes severe early obesity reversed by recombinant leptin (metreleptin, also approved for lipodystrophy), but common obesity involves leptin resistance with high leptin, so leptin therapy is ineffective there. The melanocortin pathway downstream of leptin (POMC, MC4R) is the most common monogenic obesity cause, and setmelanotide, an MC4R agonist, treats specific genetic obesities.</p>
<p>The heart's natriuretic peptides underpin sacubitril/valsartan therapy: neprilysin inhibition raises ANP and BNP (so BNP is no longer a reliable marker on this drug, while NT-proBNP remains valid). FGF21 analogs (efruxifermin, pegozafermin) are in trials for MASH. The 2024 Menopause Society and other bodies reaffirmed that, for symptomatic women under 60 or within 10 years of menopause without contraindications, benefits of hormone therapy generally outweigh risks, a revision from interpretations of the early 2000s WHI findings; in 2025 the FDA moved to remove boxed warnings from many menopausal hormone therapy products.</p>`,
      ],
      remember: 'Melatonin = "Mellow in the dark." Thymus = "T cells Train in the Thymus." EPO = "Erythrocytes Please Organize" (kidney sends it when oxygen is low). ANP = "Absolutely No Pressure" (lowers BP and volume, opposite of aldosterone).',
    },
  ],
  flashcards: [
    { front: 'Pancreatic islet cells and hormones', back: 'Alpha: glucagon. Beta: insulin. Delta: somatostatin.' },
    { front: 'Insulin actions', back: 'Lowers glucose: glucose uptake (GLUT4), glycogen, fat and protein synthesis; moves K+ into cells.' },
    { front: 'Glucagon actions', back: 'Raises glucose: glycogen breakdown and gluconeogenesis in the liver.' },
    { front: 'Normal fasting blood glucose', back: 'About 70 to 99 mg/dL.' },
    { front: 'Type 1 vs type 2 diabetes', back: 'Type 1: autoimmune beta-cell loss, no insulin. Type 2: insulin resistance with declining secretion.' },
    { front: 'Three Ps of diabetes', back: 'Polyuria, polydipsia, polyphagia.' },
    { front: 'Diabetes diagnostic thresholds', back: 'Fasting glucose 126 or more, A1C 6.5% or more, 2-hour OGTT 200 or more, or random 200 or more with symptoms.' },
    { front: 'A1C reflects', back: 'Average glucose over about 3 months.' },
    { front: 'Rule of 15', back: '15 g fast carbs, recheck in 15 minutes, repeat if below 70, then a snack.' },
    { front: 'DKA signs', back: 'Hyperglycemia, ketones, metabolic acidosis, Kussmaul respirations, fruity breath, dehydration.' },
    { front: 'DKA treatment order', back: 'IV fluids first, then IV regular insulin; replace potassium; add dextrose as glucose falls.' },
    { front: 'HHS vs DKA', back: 'HHS: type 2, extreme glucose, severe dehydration, little or no ketones.' },
    { front: 'Only insulin given IV', back: 'Regular insulin.' },
    { front: 'Mixing regular and NPH', back: 'Clear before cloudy: draw up regular first.' },
    { front: 'Melatonin', back: 'Pineal hormone released in darkness; regulates sleep-wake cycles.' },
    { front: 'ANP/BNP action', back: 'Released with heart stretch; increase sodium and water loss and lower BP.' },
    { front: 'Erythropoietin source and trigger', back: 'Kidneys; low oxygen; stimulates RBC production.' },
    { front: 'Leptin', back: 'Hormone from fat that signals fullness to the brain.' },
  ],
};
