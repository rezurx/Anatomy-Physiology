export default {
  id: 'hormones',
  title: 'Hormones and How They Work',
  summary: 'What the endocrine system is, the chemical classes of hormones, how they act on cells, and how their levels are controlled.',
  objectives: [
    'Compare the endocrine and nervous systems and list the major endocrine glands.',
    'Classify hormones as amino acid-based or steroid and relate class to transport and mechanism.',
    'Describe second-messenger and intracellular receptor mechanisms of hormone action.',
    'Explain negative and positive feedback and the three kinds of stimuli that trigger hormone release.',
  ],
  sections: [
    {
      id: 'endocrine-overview',
      title: 'The endocrine system',
      figure: 'endocrineGlands',
      levels: [
        `<p>Your body has two ways to send messages. Your nerves are like text messages: super fast and sent to one place. Your <b>endocrine system</b> is like mailing letters: it sends chemical messages called <b>hormones</b> through your blood. They travel slower, but they reach the whole body and their effects can last a long time. Hormones help you grow, use energy, handle stress and grow up into an adult.</p>`,
        `<p>The <b>endocrine system</b> is made of <b>glands</b> that release <b>hormones</b> directly into the blood. Hormones travel everywhere but only affect <b>target cells</b> that have the right <b>receptor</b>, like a key that only fits certain locks.</p>
<p><b>Major endocrine glands</b>: hypothalamus, pituitary, pineal, thyroid, parathyroids, thymus, adrenals, pancreas (islets), and the gonads (ovaries and testes). Many other organs also make hormones: heart, kidneys, stomach, intestines, fat tissue and the placenta.</p>
<table><tr><th></th><th>Nervous system</th><th>Endocrine system</th></tr>
<tr><td>Signal</td><td>Electrical impulses and neurotransmitters</td><td>Hormones in the blood</td></tr>
<tr><td>Speed</td><td>Milliseconds</td><td>Seconds to days</td></tr>
<tr><td>Duration</td><td>Brief</td><td>Can last hours to weeks</td></tr>
<tr><td>Target</td><td>Specific cells</td><td>Any cell with the receptor</td></tr></table>
<p>Hormones control <b>growth</b>, <b>metabolism</b>, <b>reproduction</b>, <b>fluid and electrolyte balance</b>, and the <b>stress response</b>.</p>`,
        `<p><b>Exocrine vs endocrine</b>: exocrine glands secrete through ducts onto surfaces (sweat, salivary); endocrine glands are ductless and secrete into interstitial fluid and blood. The pancreas, gonads and others are mixed glands.</p>
<p><b>Types of chemical signaling</b>:</p>
<ul>
<li><b>Endocrine</b>: hormone travels through the blood to distant targets.</li>
<li><b>Paracrine</b>: acts on nearby cells (for example, somatostatin in pancreatic islets).</li>
<li><b>Autocrine</b>: acts on the same cell that released it.</li>
<li><b>Neuroendocrine</b>: neurons release hormones into blood (ADH, oxytocin, hypothalamic releasing hormones).</li>
</ul>
<p>The <b>hypothalamus</b> links the nervous and endocrine systems: it controls the pituitary, which in turn controls the thyroid, adrenal cortex and gonads.</p>`,
        `<p>Endocrine disorders are usually problems of <b>too much</b> (hyper-) or <b>too little</b> (hypo-) hormone, or of <b>resistance</b> to a hormone (as in type 2 diabetes).</p>
<ul>
<li>Many endocrine drugs are <b>hormone replacement</b> (levothyroxine, insulin, hydrocortisone, estrogen) and need consistent timing and monitoring of levels.</li>
<li>Endocrine problems often cause <b>vague</b>, slowly developing symptoms: fatigue, weight change, mood change, temperature intolerance, changes in skin and hair. Ask about these in the history.</li>
<li><b>Lab timing</b> matters: cortisol is highest in the early morning, so samples may be drawn around 8 a.m.; some tests require fasting or stimulation and suppression testing.</li>
<li>Endocrine emergencies include DKA, HHS, hypoglycemia, thyroid storm, myxedema coma, adrenal crisis and hypocalcemic tetany.</li>
</ul>`,
        `<p>The boundary between nervous and endocrine signaling has blurred: neurons release peptides that act hormonally, and adipose tissue, bone (osteocalcin, FGF23), muscle (myokines) and gut (incretins) are now recognized endocrine organs. Endocrine-disrupting chemicals such as bisphenol A and some phthalates and PFAS can interfere with hormone receptors and synthesis, with effects that can follow non-monotonic dose-response curves; regulatory responses differ between the EU and US.</p>
<p>The incretin revolution illustrates translational endocrinology: GLP-1 receptor agonists (semaglutide) and dual GIP/GLP-1 agonists (tirzepatide) produce large weight loss and reduce cardiovascular events (SELECT trial), kidney outcomes (FLOW trial) and possibly other conditions, shifting obesity toward treatment as a chronic endocrine disease.</p>`,
      ],
      remember: 'Endocrine = "endo" (into) the blood, no ducts; exocrine = "exits" through a duct. Nervous system = text message (fast, short); endocrine = mailed letter (slow, lasting).',
    },
    {
      id: 'hormone-action',
      title: 'Hormone chemistry and mechanisms',
      levels: [
        `<p>Hormones are like keys, and cells have locks called receptors. Some hormones can't get inside the cell, so they knock on the door and a messenger inside passes the news along. Other hormones are made of fat-like stuff, so they slip right through the wall and talk directly to the cell's control center.</p>`,
        `<p>Hormones come in two main chemical types:</p>
<ul>
<li><b>Water-soluble</b> hormones (most amino acid-based hormones: proteins, peptides and catecholamines like epinephrine). They <b>cannot cross</b> the cell membrane, so they bind receptors on the cell surface and use a <b>second messenger</b> inside the cell. They act <b>quickly</b>.</li>
<li><b>Lipid-soluble</b> hormones (<b>steroids</b> made from cholesterol, like cortisol, estrogen and testosterone, plus <b>thyroid hormone</b>). They <b>cross</b> the membrane and bind receptors inside the cell, turning genes on or off. They act more <b>slowly</b> but their effects last longer.</li>
</ul>
<p>How much a target cell responds depends on the <b>amount of hormone</b>, the <b>number of receptors</b>, and how strongly the hormone binds.</p>`,
        `<p><b>Classes</b>:</p>
<ul>
<li><b>Amino acid derivatives</b>: catecholamines (epinephrine, norepinephrine, dopamine) and thyroid hormones (T<sub>3</sub>, T<sub>4</sub>), both from tyrosine; melatonin from tryptophan.</li>
<li><b>Peptides and proteins</b>: ADH, oxytocin, insulin, glucagon, GH, PTH and most others.</li>
<li><b>Steroids</b>: cortisol, aldosterone, estrogens, progesterone, testosterone; and calcitriol (active vitamin D).</li>
</ul>
<p><b>Transport</b>: water-soluble hormones travel free in plasma and have short half-lives (minutes). Lipid-soluble hormones travel bound to <b>carrier proteins</b> (such as thyroxine-binding globulin, albumin) and have longer half-lives; only the <b>free</b> fraction is active.</p>
<p><b>Mechanisms</b>:</p>
<ol>
<li><b>Second-messenger (G protein) system</b>: hormone (first messenger) binds a membrane receptor, activating a G protein, which activates <b>adenylyl cyclase</b> to make <b>cAMP</b> (second messenger). cAMP activates <b>protein kinase A</b>, which phosphorylates proteins to change cell activity. Other pathways use <b>IP<sub>3</sub>, DAG and Ca<sup>2+</sup></b> (phospholipase C). Each step <b>amplifies</b> the signal.</li>
<li><b>Receptor tyrosine kinase</b>: insulin and growth factors activate enzyme-linked receptors.</li>
<li><b>Intracellular receptors</b>: steroid or thyroid hormone binds a receptor in the cytoplasm or nucleus; the complex binds DNA and changes <b>transcription</b>, so new proteins are made.</li>
</ol>
<p><b>Receptor regulation</b>: <b>up-regulation</b> (more receptors when hormone is low) and <b>down-regulation</b> (fewer receptors with chronically high hormone). Hormones can interact: <b>permissive</b> (one needed for another to work), <b>synergistic</b> (combined effect greater than the sum) or <b>antagonistic</b> (opposing, like insulin and glucagon).</p>`,
        `<p>Why the chemistry matters for nursing:</p>
<ul>
<li><b>Peptide hormones are destroyed by digestion</b>, so <b>insulin</b>, GH and oxytocin are injected or infused. (Oral semaglutide is a rare exception that uses an absorption enhancer and must be taken on an empty stomach with a small sip of water.)</li>
<li><b>Steroids and thyroid hormone work orally</b> because they are absorbed intact. Their effects take time: levothyroxine dose changes need about <b>6 to 8 weeks</b> before rechecking TSH.</li>
<li><b>Abrupt stopping</b> of long-term steroids is dangerous because the body's own production has been suppressed (see adrenal lesson). Taper as ordered.</li>
<li>Protein-binding interactions: conditions that change carrier proteins (pregnancy, estrogen therapy, liver disease) alter total hormone levels, which is why free T<sub>4</sub> is often measured.</li>
<li>Insulin resistance in type 2 diabetes reflects reduced receptor signaling; exercise and weight loss improve sensitivity.</li>
</ul>`,
        `<p>About a third of approved drugs target G protein-coupled receptors. Biased signaling (G protein vs beta-arrestin pathways) and receptor desensitization via GRK phosphorylation shape hormone responses over time; pulsatile versus continuous exposure produces opposite effects at the GnRH receptor, the basis for continuous GnRH agonists (leuprolide) suppressing the reproductive axis in prostate cancer and central precocious puberty.</p>
<p>Nuclear receptors (steroid, thyroid, vitamin D, retinoid and PPAR families) act as ligand-activated transcription factors recruiting coactivators and corepressors; tissue-selective modulators (SERMs such as tamoxifen and raloxifene, selective androgen receptor modulators) exploit differences in coregulator expression to be agonists in one tissue and antagonists in another. Some steroid effects are too rapid for transcription, mediated by membrane-associated receptors (nongenomic signaling), such as rapid glucocorticoid effects at high doses.</p>`,
      ],
      remember: '"Steroids Sneak inside; peptides Push the doorbell (second messenger)." Lipid-soluble = slow and lasting; water-soluble = fast and fleeting. Thyroid hormone acts like a steroid even though it is made from an amino acid.',
    },
    {
      id: 'hormone-regulation',
      title: 'Controlling hormone release',
      levels: [
        `<p>Your body works hard to keep hormone levels "just right," like a thermostat in a house. When there is too little hormone, the gland makes more. When there is enough, the gland slows down. That way things don't go too high or too low.</p>`,
        `<p>Most hormones are controlled by <b>negative feedback</b>: when a hormone's effect is achieved, the gland releases less. Example: when blood sugar rises, insulin is released; as blood sugar falls back to normal, insulin release slows.</p>
<p>A few use <b>positive feedback</b>, where the response causes even more hormone release until some event ends it. Example: <b>oxytocin</b> in labor, where contractions cause more oxytocin, which causes stronger contractions, until the baby is born.</p>
<p>Glands are triggered by three kinds of stimuli:</p>
<ul>
<li><b>Humoral</b>: changing levels of something in the blood (blood glucose triggers insulin; low calcium triggers PTH).</li>
<li><b>Hormonal</b>: another hormone (TSH from the pituitary triggers the thyroid).</li>
<li><b>Neural</b>: nerve signals (sympathetic nerves trigger the adrenal medulla to release epinephrine).</li>
</ul>`,
        `<p><b>Axes</b>: many hormones are controlled by three-tier loops: hypothalamus (releasing hormone) → anterior pituitary (tropic hormone) → target gland (final hormone). The final hormone feeds back to <b>inhibit</b> both the hypothalamus and pituitary. Examples:</p>
<ul>
<li><b>HPT axis</b>: TRH → TSH → T<sub>3</sub>/T<sub>4</sub>.</li>
<li><b>HPA axis</b>: CRH → ACTH → cortisol.</li>
<li><b>HPG axis</b>: GnRH → FSH, LH → estrogen, progesterone, testosterone.</li>
</ul>
<p><b>Rhythms</b>: hormone secretion often follows circadian rhythms (cortisol peaks around waking; GH and melatonin rise during sleep) or pulses (GnRH every 60 to 90 minutes).</p>
<p><b>Nervous system override</b>: stress can override normal feedback, raising cortisol and catecholamines and blood glucose regardless of feedback signals.</p>
<p><b>Hormone removal</b>: hormones are broken down by the liver and kidneys or by target cells; liver or kidney failure can prolong hormone and drug effects.</p>`,
        `<p>Reading feedback loops is the key to endocrine lab interpretation:</p>
<ul>
<li><b>Primary</b> disorder (the target gland is the problem): final hormone and tropic hormone move in <b>opposite</b> directions. Primary hypothyroidism: low T<sub>4</sub>, <b>high TSH</b> (the pituitary is shouting at a failing thyroid).</li>
<li><b>Secondary</b> disorder (the pituitary is the problem): both move in the <b>same</b> direction. Pituitary failure: low TSH and low T<sub>4</sub>.</li>
<li>Exogenous hormones suppress the axis: long-term prednisone suppresses ACTH, so the adrenal glands shrink and cannot respond to stress.</li>
<li><b>Stress hyperglycemia</b>: surgery, infection and critical illness raise glucose even in people without diabetes. Monitor glucose and treat as ordered.</li>
<li>Shift work and poor sleep disrupt circadian hormones, contributing to weight gain and insulin resistance.</li>
</ul>`,
        `<p>Feedback architecture includes long loops (target hormone to hypothalamus and pituitary), short loops (pituitary hormone to hypothalamus) and ultrashort loops (autoregulation). Set points are not fixed: they shift with illness (nonthyroidal illness syndrome, with low T<sub>3</sub> and often normal or low TSH as an adaptive or maladaptive response), aging, and pregnancy (hCG cross-reacts with the TSH receptor, lowering TSH in the first trimester, so trimester-specific ranges apply).</p>
<p>Dynamic testing exploits feedback: suppression tests (dexamethasone suppression for Cushing syndrome, oral glucose suppression of GH for acromegaly) check whether a hormone responds to negative feedback, and stimulation tests (cosyntropin for adrenal insufficiency, glucagon or insulin tolerance tests for GH deficiency) check reserve. Autonomous secretion that fails to suppress points to a tumor.</p>`,
      ],
      remember: 'Negative feedback = "thermostat" (most hormones). Positive feedback = "snowball" (oxytocin in labor, LH surge). Stimuli "HHN": Humoral, Hormonal, Neural. Labs: "Primary = opposite directions; Secondary = same direction."',
    },
  ],
  flashcards: [
    { front: 'Endocrine vs exocrine glands', back: 'Endocrine: ductless, secrete hormones into blood. Exocrine: secrete through ducts onto surfaces.' },
    { front: 'Major endocrine glands', back: 'Hypothalamus, pituitary, pineal, thyroid, parathyroids, thymus, adrenals, pancreas, gonads.' },
    { front: 'Target cell', back: 'A cell with receptors for a specific hormone.' },
    { front: 'Paracrine vs autocrine', back: 'Paracrine: acts on nearby cells. Autocrine: acts on the cell that released it.' },
    { front: 'Water-soluble hormone mechanism', back: 'Binds a membrane receptor and acts through a second messenger like cAMP; fast.' },
    { front: 'Lipid-soluble hormone mechanism', back: 'Crosses the membrane, binds an intracellular receptor and changes gene transcription; slower, lasting.' },
    { front: 'Steroid hormones', back: 'Made from cholesterol: cortisol, aldosterone, estrogen, progesterone, testosterone, calcitriol.' },
    { front: 'cAMP pathway', back: 'Hormone, receptor, G protein, adenylyl cyclase, cAMP, protein kinase A, cellular response.' },
    { front: 'Why insulin is injected', back: 'It is a peptide and would be digested if swallowed.' },
    { front: 'Up-regulation vs down-regulation', back: 'Up: more receptors when hormone is low. Down: fewer receptors with chronic high hormone.' },
    { front: 'Permissive, synergistic, antagonistic', back: 'Permissive: one hormone needed for another to act. Synergistic: combined effect larger than sum. Antagonistic: opposite effects.' },
    { front: 'Negative vs positive feedback example', back: 'Negative: insulin and blood glucose. Positive: oxytocin in labor.' },
    { front: 'Three stimuli for hormone release', back: 'Humoral, hormonal, neural.' },
    { front: 'HPA axis', back: 'CRH (hypothalamus), ACTH (anterior pituitary), cortisol (adrenal cortex).' },
    { front: 'Primary vs secondary endocrine disorder labs', back: 'Primary: target hormone and tropic hormone move in opposite directions. Secondary: same direction.' },
  ],
};
