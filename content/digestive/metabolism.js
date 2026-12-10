export default {
  id: 'metabolism',
  title: 'Metabolism, Nutrition and Body Temperature',
  summary: 'How cells turn glucose, fats and proteins into ATP, the fed and fasting states, macronutrients and vitamins, metabolic rate, and how the body keeps its temperature steady.',
  objectives: [
    'Distinguish anabolism and catabolism and outline glycolysis, the citric acid cycle and oxidative phosphorylation.',
    'Explain how fats and proteins enter energy pathways, including ketone and urea formation.',
    'Compare the absorptive (fed) and postabsorptive (fasting) states and their hormones.',
    'Describe macronutrients, vitamins, metabolic rate and the mechanisms of heat gain and loss.',
  ],
  sections: [
    {
      id: 'cell-metabolism',
      title: 'Cellular metabolism: making ATP',
      figure: 'metabolismMap',
      levels: [
        `<p>Your cells need energy to do everything: move, think, grow and keep you warm. The energy comes from food, but cells can't use a sandwich directly. They turn food into a tiny energy coin called <b>ATP</b>. Inside each cell are little power plants called <b>mitochondria</b>. They "burn" sugar and fat using the <b>oxygen</b> you breathe in, and they make lots of ATP. The leftovers are <b>carbon dioxide</b> (which you breathe out) and water.</p>`,
        `<p><b>Metabolism</b> is all the chemical reactions in the body.</p>
<ul>
<li><b>Catabolism</b>: breaking big molecules down, which <b>releases</b> energy.</li>
<li><b>Anabolism</b>: building big molecules up, which <b>uses</b> energy.</li>
</ul>
<p>Cells capture energy as <b>ATP</b> (adenosine triphosphate). <b>Cellular respiration</b> breaks down glucose in three main stages:</p>
<ol>
<li><b>Glycolysis</b> (in the cytoplasm): glucose → 2 <b>pyruvate</b>, a small net gain of 2 ATP. No oxygen needed.</li>
<li><b>Citric acid cycle</b> (Krebs cycle, in the mitochondria): pyruvate is broken down completely, releasing CO<sub>2</sub> and loading electron carriers (NADH and FADH<sub>2</sub>).</li>
<li><b>Electron transport chain</b> (inner mitochondrial membrane): the carriers drop off electrons, and the energy makes most of the ATP. <b>Oxygen</b> accepts the electrons at the end and forms <b>water</b>.</li>
</ol>
<p>Overall: glucose + oxygen → carbon dioxide + water + ATP (about 30 to 32 ATP per glucose).</p>
<p>Without enough oxygen, pyruvate becomes <b>lactic acid</b> (lactate), which yields only 2 ATP per glucose.</p>`,
        `<p><b>Glucose catabolism in detail</b>:</p>
<ul>
<li><b>Glycolysis</b>: 10 steps; uses 2 ATP and makes 4 (net 2) plus 2 NADH. Anaerobically, lactate dehydrogenase converts pyruvate to lactate to regenerate NAD<sup>+</sup> so glycolysis can continue.</li>
<li><b>Pyruvate oxidation</b>: in the mitochondrial matrix, each pyruvate → <b>acetyl CoA</b> + CO<sub>2</sub> + NADH.</li>
<li><b>Citric acid cycle</b>: acetyl CoA joins oxaloacetate to form citrate; each turn releases 2 CO<sub>2</sub> and produces 3 NADH, 1 FADH<sub>2</sub> and 1 ATP (GTP). Two turns per glucose.</li>
<li><b>Oxidative phosphorylation</b>: electrons pass along protein complexes, which pump H<sup>+</sup> into the intermembrane space. H<sup>+</sup> flows back through <b>ATP synthase</b>, driving ATP production (<b>chemiosmosis</b>). O<sub>2</sub> is the final electron acceptor. Older textbooks list 36 to 38 ATP; modern estimates are about 30 to 32.</li>
</ul>
<p><b>Glycogenesis</b> stores glucose as glycogen (liver and muscle); <b>glycogenolysis</b> breaks it down; <b>gluconeogenesis</b> makes new glucose from non-carbohydrates (lactate, glycerol, amino acids), mainly in the liver.</p>
<p><b>Lipids</b>: <b>lipolysis</b> splits triglycerides into glycerol (→ glycolysis) and fatty acids. <b>Beta-oxidation</b> chops fatty acids into acetyl CoA, which enters the citric acid cycle. Fat yields more than twice the energy per gram of carbohydrate. When acetyl CoA piles up (low insulin, little carbohydrate), the liver turns it into <b>ketone bodies</b> (ketogenesis), which brain, heart and muscle can burn.</p>
<p><b>Proteins</b>: amino acids are mostly used for building. For fuel, they are <b>deaminated</b> (amino group removed); the carbon skeleton enters glycolysis or the citric acid cycle, and the liver converts the toxic <b>ammonia</b> into <b>urea</b>, which the kidneys excrete. <b>Transamination</b> moves amino groups to make nonessential amino acids.</p>`,
        `<p><b>The fed and fasting states</b>:</p>
<ul>
<li><b>Absorptive (fed) state</b>, about 4 hours after a meal: <b>insulin</b> dominates. Glucose enters cells, and excess is stored as glycogen and fat; amino acids build protein.</li>
<li><b>Postabsorptive (fasting) state</b>: <b>glucagon</b>, epinephrine and cortisol dominate. The liver releases glucose (glycogenolysis, then gluconeogenesis); fat is broken down; most tissues switch to fatty acids to save glucose for the brain. In prolonged starvation, the brain adapts to use ketones, sparing muscle protein.</li>
</ul>
<p><b>Diabetic ketoacidosis</b> (DKA): without insulin, cells starve despite high glucose, lipolysis runs wild and ketones accumulate. Look for blood glucose usually above 250 mg/dL, ketones, <b>metabolic acidosis</b>, deep rapid <b>Kussmaul</b> respirations, fruity breath and dehydration. Treat with IV fluids, IV insulin and <b>potassium</b> replacement (insulin drives K<sup>+</sup> into cells, so serum K<sup>+</sup> can crash).</p>
<p><b>Lactic acidosis</b>: tissue hypoxia (shock, sepsis) forces anaerobic metabolism; a rising <b>lactate</b> (above 2 mmol/L, worrying at 4) signals poor perfusion.</p>
<p><b>High ammonia</b> in liver failure (encephalopathy) reflects failure of the urea cycle; protein should be adequate, not restricted, in most clients with cirrhosis.</p>
<p><b>Hypoglycemia</b> (under 70 mg/dL): shakiness, sweating, confusion. If the client can swallow, give 15 g of fast-acting carbohydrate, recheck in 15 minutes (the "rule of 15"), then a snack with protein.</p>`,
        `<p>ATP synthase is a rotary motor: proton flow through the F<sub>o</sub> ring spins a central stalk that drives conformational changes in the F<sub>1</sub> catalytic heads (Boyer's binding change mechanism, Nobel 1997 with Walker). Because the c-ring in mammals has 8 subunits, about 2.7 H<sup>+</sup> are needed per ATP synthesized, plus 1 more for transport, giving P/O ratios near 2.5 for NADH and 1.5 for FADH<sub>2</sub>, the basis for the revised 30 to 32 ATP per glucose.</p>
<p><b>Uncoupling protein 1</b> (UCP1) in brown adipose tissue lets protons leak back without making ATP, releasing the energy as heat (nonshivering thermogenesis). PET-CT studies in 2009 showed that many adults retain active brown fat, especially in cold, renewing interest in thermogenesis as an obesity target. Cells sense energy status through <b>AMPK</b> (activated by a high AMP:ATP ratio; promotes catabolism; activated indirectly by metformin) and <b>mTORC1</b> (activated by amino acids and insulin; promotes growth). Cancer cells often favor glycolysis even with oxygen present (the <b>Warburg effect</b>), which is exploited by FDG-PET imaging. In the clinic, <b>SGLT2 inhibitors</b> can cause euglycemic DKA, ketoacidosis with near-normal glucose, a dangerous diagnostic trap around surgery.</p>`,
      ],
      clinical: `<p><b>In DKA, check potassium before and during insulin.</b> Serum potassium may look normal or high at first, but total body potassium is low, and insulin will push it into cells. Insulin is usually held until K<sup>+</sup> is at least 3.3 mEq/L, and the client is placed on a cardiac monitor.</p>`,
      remember: 'Cellular respiration order: "Get Krebs Electrified" (Glycolysis, Krebs, Electron transport). Glycolysis "Gets 2" ATP; the ETC "Earns the most." Insulin = "Fed and store," glucagon = "Fasting and release." Rule of 15 for lows: "15 grams, 15 minutes, check again."',
    },
    {
      id: 'nutrition-temperature',
      title: 'Nutrition, metabolic rate and body temperature',
      levels: [
        `<p>Food gives you three big kinds of fuel: <b>carbohydrates</b> (bread, fruit, rice), <b>proteins</b> (meat, beans, eggs) and <b>fats</b> (oil, butter, nuts). You also need small amounts of <b>vitamins</b> and <b>minerals</b>, which are like the tools and spare parts your body needs to run. Burning food also makes <b>heat</b>, which keeps you warm. When you get too hot, you sweat to cool off. When you get too cold, you shiver to warm up. Your brain keeps your temperature just right, like a thermostat in a house.</p>`,
        `<p><b>Nutrients</b>:</p>
<ul>
<li><b>Macronutrients</b> (needed in large amounts, provide energy): <b>carbohydrates</b> (4 kcal per gram), <b>proteins</b> (4 kcal/g) and <b>fats</b> (9 kcal/g). Alcohol provides 7 kcal/g.</li>
<li><b>Vitamins</b>: organic molecules, mostly coenzymes. <b>Fat-soluble</b> (A, D, E, K) are stored in the body and can build up to toxic levels. <b>Water-soluble</b> (B vitamins and C) are mostly not stored and are needed regularly.</li>
<li><b>Minerals</b>: such as calcium, phosphorus, potassium, sodium, iron, iodine and zinc.</li>
<li><b>Water</b> and <b>fiber</b>.</li>
</ul>
<p>Essential nutrients are ones the body cannot make, such as 9 essential amino acids and 2 essential fatty acids (linoleic and alpha-linolenic).</p>
<p><b>Metabolic rate</b> is how fast the body uses energy. <b>Basal metabolic rate</b> (BMR) is the energy used at rest just to stay alive. Thyroid hormone is the main hormone that sets it.</p>
<p><b>Body temperature</b> (normal about 36.5 to 37.5 °C, or 97.7 to 99.5 °F) is controlled by the <b>hypothalamus</b>. Heat is made mostly by metabolism, especially in muscle and the liver.</p>`,
        `<p><b>Energy balance</b>: if intake equals expenditure, weight is stable. Total energy expenditure = BMR (about 60 to 70%) + physical activity + the <b>thermic effect of food</b> (about 10%, the energy used to digest and process a meal, highest for protein). BMR is higher with more lean muscle, in males, in children, with fever and with hyperthyroidism; lower with age and starvation.</p>
<p><b>Heat exchange</b> with the environment:</p>
<ul>
<li><b>Radiation</b>: infrared heat to cooler objects around us (the largest loss at rest in a cool room).</li>
<li><b>Conduction</b>: direct contact with a cooler object (cold bed, ice pack).</li>
<li><b>Convection</b>: moving air or water carries heat away (a fan).</li>
<li><b>Evaporation</b>: sweat and water from the lungs; the only way to lose heat when the air is hotter than the skin.</li>
</ul>
<p><b>Thermoregulation</b>: if the body is too hot, the hypothalamus triggers <b>vasodilation</b> of skin vessels and <b>sweating</b>. If too cold: skin <b>vasoconstriction</b>, <b>shivering</b>, and increased metabolism (thyroid hormone, epinephrine; brown fat in infants).</p>
<p><b>Fever</b>: pyrogens (from microbes and immune cells, such as IL-1) cause the hypothalamus to release prostaglandin E<sub>2</sub>, which raises the <b>set point</b>. The client shivers and feels cold as temperature rises ("chill"), then sweats when the set point falls back ("the fever breaks"). Antipyretics such as acetaminophen and ibuprofen lower prostaglandin production.</p>`,
        `<p><b>Nutrition assessment</b>: weight trends, BMI, intake records, unplanned weight loss (more than 5% in a month or 10% in 6 months is significant), muscle wasting, and chewing or swallowing problems. Albumin and prealbumin fall with inflammation and are no longer considered reliable markers of nutrition alone.</p>
<p><b>Refeeding syndrome</b>: when a starved client starts eating or receiving tube feeds or TPN, insulin surges drive <b>phosphate</b>, potassium and magnesium into cells. Severe <b>hypophosphatemia</b> can cause heart failure, respiratory failure and seizures. Start feeding slowly, check electrolytes daily, and give thiamine.</p>
<p><b>TPN</b> (total parenteral nutrition): given through a central line; check blood glucose regularly; use strict sterile technique (infection risk); do not stop abruptly (rebound hypoglycemia; hang 10% dextrose if a bag is unavailable).</p>
<p><b>Temperature emergencies</b>:</p>
<ul>
<li><b>Heat stroke</b>: core temperature above 40 °C (104 °F) with confusion; skin may be dry or still sweaty. Rapid cooling (cold water immersion if possible). Antipyretics do not help because the set point is not raised.</li>
<li><b>Hypothermia</b>: below 35 °C; rewarm, handle gently (risk of arrhythmias).</li>
<li><b>Malignant hyperthermia</b>: triggered by volatile anesthetics or succinylcholine in susceptible people; rising end-tidal CO<sub>2</sub>, muscle rigidity and a rapid temperature rise. Give <b>dantrolene</b>.</li>
</ul>
<p>Older adults and infants regulate temperature less effectively; older adults may have serious infection with little or no fever.</p>`,
        `<p>Doubly labeled water studies (Pontzer and colleagues, Science, 2021; about 6,400 people aged 8 days to 95 years) found that size-adjusted total energy expenditure peaks around age 1, declines to adult levels by about 20, stays <b>remarkably stable from 20 to 60</b> (including through pregnancy) and declines only after 60, challenging the idea that midlife weight gain is driven by a slowing metabolism. Related work on Hadza hunter-gatherers suggests <b>constrained energy expenditure</b>: very active people do not burn proportionally more total calories, because the body compensates by reducing other expenditures.</p>
<p>The hypothalamic set point is shaped by warm-sensitive neurons in the preoptic area, with TRPM2 identified as a heat sensor in these cells. Leptin, from adipose tissue, signals energy stores to arcuate POMC and AgRP neurons; its fall during dieting drives hunger and reduced thyroid activity (adaptive thermogenesis), which partly explains weight regain. Malignant hyperthermia typically arises from <i>RYR1</i> mutations that let calcium leak uncontrollably from the sarcoplasmic reticulum; dantrolene stabilizes the ryanodine receptor, dropping mortality from about 80% in the 1960s to under 5% today.</p>`,
      ],
      clinical: `<p><b>Start nutrition slowly in a starved client.</b> Refeeding syndrome can kill through low phosphate, potassium and magnesium. Know who is at risk (eating disorders, alcohol use disorder, prolonged NPO, cancer), check electrolytes before and during the first days of feeding, and give thiamine as ordered.</p>`,
      remember: 'Calories per gram: "4-4-9" (carbs, protein, fat) and alcohol is 7. Fat-soluble ADEK can be toxic because they are stored. Heat loss: "Really Cold Children Evaporate" (Radiation, Conduction, Convection, Evaporation). Malignant hyperthermia: "Dantrolene Douses the fire."',
    },
  ],
  flashcards: [
    { front: 'Catabolism vs anabolism', back: 'Catabolism breaks molecules down and releases energy; anabolism builds molecules and uses energy.' },
    { front: 'Where does glycolysis occur, and what is its net ATP yield?', back: 'Cytoplasm; net 2 ATP per glucose.' },
    { front: 'End product of glycolysis', back: 'Two pyruvate (plus 2 NADH and 2 net ATP).' },
    { front: 'Where is the citric acid (Krebs) cycle?', back: 'The mitochondrial matrix.' },
    { front: 'Final electron acceptor in the electron transport chain', back: 'Oxygen, which forms water.' },
    { front: 'About how much ATP does one glucose yield aerobically?', back: 'About 30 to 32 ATP (older texts say 36 to 38).' },
    { front: 'What happens to pyruvate without oxygen?', back: 'It becomes lactate (lactic acid), regenerating NAD+ so glycolysis continues.' },
    { front: 'Glycogenolysis vs gluconeogenesis', back: 'Glycogenolysis breaks down stored glycogen; gluconeogenesis makes new glucose from non-carbohydrates.' },
    { front: 'Beta-oxidation', back: 'Breakdown of fatty acids into acetyl CoA in the mitochondria.' },
    { front: 'Ketone bodies', back: 'Fuel made by the liver from acetyl CoA when insulin is low or carbohydrate is scarce.' },
    { front: 'Deamination', back: 'Removal of the amino group from an amino acid; the ammonia becomes urea in the liver.' },
    { front: 'Main hormone of the absorptive (fed) state', back: 'Insulin.' },
    { front: 'Main hormone of the postabsorptive (fasting) state', back: 'Glucagon (with epinephrine and cortisol).' },
    { front: 'Kussmaul respirations', back: 'Deep, rapid breathing that blows off CO2 to compensate for metabolic acidosis (as in DKA).' },
    { front: 'Calories per gram of carbohydrate, protein, fat, alcohol', back: '4, 4, 9, 7.' },
    { front: 'Fat-soluble vitamins and why they can be toxic', back: 'A, D, E, K; they are stored in body fat and liver.' },
    { front: 'Basal metabolic rate', back: 'Energy used at rest to maintain vital functions; set mainly by thyroid hormone.' },
    { front: 'Four ways the body loses heat', back: 'Radiation, conduction, convection, evaporation.' },
    { front: 'How does fever happen?', back: 'Pyrogens cause hypothalamic prostaglandin E2 release, raising the temperature set point.' },
    { front: 'Refeeding syndrome', back: 'Dangerous drops in phosphate, potassium and magnesium when feeding resumes after starvation.' },
  ],
};
