export default {
  id: 'autonomic',
  title: 'The Autonomic Nervous System',
  summary: 'Sympathetic and parasympathetic divisions, their neurotransmitters and receptors, and the drugs that act on them.',
  objectives: [
    'Compare the somatic and autonomic motor pathways.',
    'Compare the anatomy and effects of the sympathetic and parasympathetic divisions.',
    'Identify cholinergic and adrenergic receptors and their effects.',
    'Predict the effects of drugs that mimic or block autonomic signals.',
  ],
  sections: [
    {
      id: 'ans-divisions',
      title: 'Sympathetic vs parasympathetic',
      figure: 'ansCompare',
      levels: [
        `<p>Part of your nervous system runs on autopilot. It has two sides. One is the <b>gas pedal</b>: when you are scared or excited, it makes your heart pound, your breathing speed up and your eyes open wide, so you can run or fight. The other side is the <b>brake</b>: when you are relaxed, it slows your heart and helps you digest your food.</p>`,
        `<p>The <b>autonomic nervous system (ANS)</b> controls things you don't consciously control: heart rate, blood pressure, breathing rate, digestion, sweating, pupil size and bladder function. It has two main divisions that usually have <b>opposite</b> effects:</p>
<table><tr><th>Organ</th><th>Sympathetic ("fight or flight")</th><th>Parasympathetic ("rest and digest")</th></tr>
<tr><td>Pupils</td><td>Dilate</td><td>Constrict</td></tr>
<tr><td>Heart rate</td><td>Increases</td><td>Decreases</td></tr>
<tr><td>Airways</td><td>Dilate</td><td>Constrict</td></tr>
<tr><td>Digestion</td><td>Slows</td><td>Speeds up</td></tr>
<tr><td>Salivation</td><td>Decreases (dry mouth)</td><td>Increases</td></tr>
<tr><td>Bladder</td><td>Holds urine</td><td>Empties</td></tr>
<tr><td>Blood glucose</td><td>Increases (liver releases glucose)</td><td>No major effect</td></tr>
<tr><td>Sweat glands</td><td>Increase sweating</td><td>No effect</td></tr></table>
<p>Most organs get signals from both divisions (<b>dual innervation</b>), and the balance between them sets how the organ works at any moment.</p>`,
        `<p><b>Two-neuron chain</b>: unlike the somatic system (one motor neuron straight to skeletal muscle), the ANS uses a <b>preganglionic neuron</b> (cell body in the CNS) that synapses in an <b>autonomic ganglion</b> with a <b>postganglionic neuron</b>, which goes to the effector.</p>
<table><tr><th>Feature</th><th>Sympathetic</th><th>Parasympathetic</th></tr>
<tr><td>Origin</td><td><b>Thoracolumbar</b> (T1 to L2, lateral horns)</td><td><b>Craniosacral</b> (brainstem via CN III, VII, IX, X; sacral S2 to S4)</td></tr>
<tr><td>Ganglia location</td><td>Near the spinal cord (sympathetic chain, collateral ganglia)</td><td>Near or in the target organ (terminal ganglia)</td></tr>
<tr><td>Fiber lengths</td><td>Short preganglionic, long postganglionic</td><td>Long preganglionic, short postganglionic</td></tr>
<tr><td>Divergence</td><td>High: widespread, mass activation</td><td>Low: localized, discrete effects</td></tr>
<tr><td>Postganglionic neurotransmitter</td><td>Mostly <b>norepinephrine</b> (adrenergic); ACh to sweat glands</td><td><b>Acetylcholine</b> (cholinergic)</td></tr></table>
<p>All preganglionic neurons in both divisions release <b>ACh</b>. The <b>adrenal medulla</b> acts like a modified sympathetic ganglion: preganglionic fibers stimulate it to release <b>epinephrine</b> (about 80%) and norepinephrine into the blood, extending the sympathetic response.</p>
<p>The <b>vagus nerve (CN X)</b> carries about 75% of all parasympathetic outflow. Some structures have <b>sympathetic-only</b> innervation: most blood vessels, sweat glands, arrector pili and the adrenal medulla. Vascular tone is controlled by changing sympathetic firing up or down.</p>
<p>Control centers: the <b>hypothalamus</b> is the main integration center, with the brainstem (cardiovascular and respiratory centers) and spinal reflexes.</p>`,
        `<p>Reading the ANS in your client:</p>
<ul>
<li><b>Sympathetic activation</b> (pain, anxiety, hypoglycemia, hypovolemia, sepsis, withdrawal): tachycardia, high BP, dilated pupils, pale cool clammy skin, rapid breathing, high glucose. In <b>early shock</b>, compensation by the sympathetic system keeps BP normal for a while; <b>rising heart rate and narrowing pulse pressure</b> are earlier warnings than low BP.</li>
<li><b>Beta blockers</b> can mask the tachycardia and tremor of hypoglycemia and shock. Sweating is still present because it is cholinergic.</li>
<li><b>Vasovagal response</b> (fainting with pain, fear, straining or venipuncture): sudden parasympathetic surge causes bradycardia and hypotension. Lay the client down and raise the legs.</li>
<li><b>Older adults</b> often have blunted autonomic reflexes, so they are at risk for orthostatic hypotension. Teach them to rise slowly, dangling legs before standing.</li>
<li><b>Diabetic autonomic neuropathy</b> causes orthostatic hypotension, gastroparesis, bladder retention, erectile dysfunction and "hypoglycemia unawareness."</li>
</ul>`,
        `<p>The "fight or flight versus rest and digest" dichotomy oversimplifies: the divisions often act in coordinated patterns rather than as opposites (for example, sexual response requires parasympathetic erection and sympathetic ejaculation: "Point and Shoot"), and sympathetic outflow is highly organ-specific rather than all-or-none except in extreme stress. Heart rate variability reflects the balance of vagal and sympathetic influences on the sinoatrial node; low HRV predicts mortality after myocardial infarction and in heart failure.</p>
<p>Sympathetic overactivity is a therapeutic target: renal denervation (catheter-based ablation of renal sympathetic nerves) modestly lowers blood pressure in resistant hypertension and gained FDA approval in 2023 for selected patients. Postural orthostatic tachycardia syndrome (POTS), with heart rate rising 30 bpm or more on standing without hypotension, increased after COVID-19 and is managed with fluids, salt, compression, graded exercise, and drugs such as ivabradine, midodrine or fludrocortisone. In septic shock, excessive catecholamine exposure contributes to myocardial and immune dysfunction, the rationale for studies of short-acting beta-1 blockade (esmolol, landiolol) with mixed results.</p>`,
      ],
      remember: 'Sympathetic = "fight, flight, fright and (sometimes) frolic"; Parasympathetic = "rest, digest, and Feed and Breed." Sympathetic = thoracoLUMBAR ("Sympathetic is in the Small of the back"); Parasympathetic = CRANIOSACRAL. Sex: "Parasympathetic Points, Sympathetic Shoots."',
    },
    {
      id: 'ans-receptors',
      title: 'Autonomic receptors and drugs',
      levels: [
        `<p>Messages in this autopilot system are carried by chemical keys that fit into locks on organs. Medicines can act like fake keys to turn things on, or like gum stuck in the lock to block the real key. That is how some medicines slow your heart, open your airways or dry up drool.</p>`,
        `<p>Autonomic neurotransmitters work by binding <b>receptors</b> on target cells:</p>
<ul>
<li><b>Cholinergic receptors</b> bind <b>acetylcholine</b>: <b>nicotinic</b> (on all ganglion neurons, the adrenal medulla and skeletal muscle) and <b>muscarinic</b> (on parasympathetic target organs and sweat glands).</li>
<li><b>Adrenergic receptors</b> bind <b>norepinephrine</b> and <b>epinephrine</b>: <b>alpha</b> (alpha-1, alpha-2) and <b>beta</b> (beta-1, beta-2, beta-3).</li>
</ul>
<p>Drugs can be <b>agonists</b> (activate receptors, mimic the transmitter) or <b>antagonists</b> (block receptors).</p>`,
        `<table><tr><th>Receptor</th><th>Main location</th><th>Main effect</th></tr>
<tr><td>Nicotinic</td><td>Autonomic ganglia, adrenal medulla, skeletal muscle (NMJ)</td><td>Always excitatory</td></tr>
<tr><td>Muscarinic</td><td>Parasympathetic targets, sweat glands</td><td>Slows heart, constricts pupils and airways, increases GI activity, secretions, bladder emptying</td></tr>
<tr><td>Alpha-1</td><td>Most vascular smooth muscle, iris dilator, bladder neck, prostate</td><td>Vasoconstriction, pupil dilation, urinary retention</td></tr>
<tr><td>Alpha-2</td><td>Presynaptic nerve terminals (CNS)</td><td>Reduces norepinephrine release (lowers sympathetic outflow)</td></tr>
<tr><td>Beta-1</td><td>Heart, kidney (renin)</td><td>Increases heart rate and contractility; renin release</td></tr>
<tr><td>Beta-2</td><td>Bronchioles, skeletal muscle vessels, uterus, liver</td><td>Bronchodilation, vasodilation in muscle, uterine relaxation, glycogen breakdown</td></tr>
<tr><td>Beta-3</td><td>Fat tissue, bladder</td><td>Lipolysis, bladder relaxation</td></tr></table>
<p><b>Ending the signal</b>: ACh is broken down quickly by <b>acetylcholinesterase</b>, so parasympathetic effects are brief and local. Norepinephrine is removed more slowly by <b>reuptake</b> and enzymes (<b>MAO</b> and <b>COMT</b>), and epinephrine circulates in the blood, so sympathetic effects last longer.</p>`,
        `<p><b>Drug classes nurses give every day</b>:</p>
<ul>
<li><b>Beta-1 blockers</b> (metoprolol, atenolol; "-olol"): lower HR and BP. Hold for HR under 60 or low BP per orders. Nonselective beta blockers (propranolol) also block beta-2 and can trigger <b>bronchospasm</b>, so avoid them in asthma.</li>
<li><b>Beta-2 agonists</b> (albuterol): bronchodilate; side effects tremor and tachycardia.</li>
<li><b>Alpha-1 blockers</b> (tamsulosin, prazosin; "-osin"): relax the prostate and vessels; watch for <b>first-dose orthostatic hypotension</b>; give at bedtime.</li>
<li><b>Alpha-2 agonists</b> (clonidine): lower BP centrally; <b>do not stop abruptly</b> (rebound hypertension).</li>
<li><b>Epinephrine</b>: first-line for <b>anaphylaxis</b> (IM in the outer thigh): alpha-1 raises BP, beta-1 supports the heart, beta-2 opens the airways.</li>
<li><b>Anticholinergics</b> (atropine, oxybutynin, diphenhydramine, scopolamine): block muscarinic receptors: dry mouth, urinary retention, constipation, blurred vision, tachycardia, confusion. Avoid in older adults when possible (Beers criteria), in glaucoma and in BPH. Atropine treats symptomatic bradycardia.</li>
<li><b>Cholinergic drugs</b> (bethanechol, pyridostigmine, donepezil) increase parasympathetic effects; toxicity causes SLUDGE and bradycardia; atropine is the antidote.</li>
</ul>`,
        `<p>Receptor subtypes explain selectivity: muscarinic M1 (CNS, gastric), M2 (heart; Gi-coupled, opens GIRK channels to slow pacemaker firing), M3 (glands, smooth muscle, endothelial NO release); beta receptors are Gs-coupled (cAMP up); alpha-1 is Gq-coupled (IP3 and calcium); alpha-2 is Gi-coupled. Beta-1 selectivity is dose-dependent and is lost at high doses. Beta-3 agonists (mirabegron, vibegron) treat overactive bladder without anticholinergic cognitive burden, an important advance since cumulative anticholinergic exposure has been associated with dementia risk in observational studies.</p>
<p>Receptor regulation matters clinically: chronic agonist exposure causes desensitization and downregulation via GRKs and beta-arrestin, explaining albuterol tolerance, while beta blocker therapy upregulates receptors, explaining rebound tachycardia and angina with abrupt withdrawal. Biased agonism, preferentially activating G protein or arrestin pathways, is a drug design strategy (for example, oliceridine at the mu-opioid receptor). Pheochromocytoma management requires alpha blockade before beta blockade to avoid unopposed alpha-mediated hypertensive crisis.</p>`,
      ],
      clinical: `<p><b>Anticholinergic toxicity</b>: "Hot as a hare, blind as a bat, dry as a bone, red as a beet, mad as a hatter, full as a flask." Fever, dilated pupils, dry skin, flushing, delirium, urinary retention and tachycardia.</p>`,
      remember: '"Beta-1 for 1 heart, Beta-2 for 2 lungs." Drug endings: "-olol" = beta blocker, "-osin" = alpha-1 blocker. Cholinergic overdose = SLUDGE (or "DUMBBELSS": Diarrhea, Urination, Miosis, Bradycardia, Bronchospasm, Emesis, Lacrimation, Salivation, Sweating). Anticholinergic: "can\'t see, can\'t pee, can\'t spit, can\'t poop."',
    },
  ],
  flashcards: [
    { front: 'ANS two-neuron chain', back: 'Preganglionic neuron (CNS) synapses in a ganglion with a postganglionic neuron to the effector.' },
    { front: 'Sympathetic origin', back: 'Thoracolumbar (T1 to L2).' },
    { front: 'Parasympathetic origin', back: 'Craniosacral (CN III, VII, IX, X and S2 to S4).' },
    { front: 'Sympathetic effects on the heart, lungs, pupils, gut', back: 'Increase HR and contractility, bronchodilate, dilate pupils, slow digestion.' },
    { front: 'Parasympathetic effects on the heart, lungs, pupils, gut', back: 'Decrease HR, bronchoconstrict, constrict pupils, increase digestion.' },
    { front: 'Main sympathetic postganglionic neurotransmitter', back: 'Norepinephrine (except sweat glands: ACh).' },
    { front: 'Parasympathetic postganglionic neurotransmitter', back: 'Acetylcholine.' },
    { front: 'Adrenal medulla', back: 'Modified sympathetic ganglion releasing epinephrine and norepinephrine into blood.' },
    { front: 'Nerve carrying most parasympathetic output', back: 'Vagus nerve (CN X).' },
    { front: 'Nicotinic vs muscarinic receptors', back: 'Nicotinic: ganglia, adrenal medulla, NMJ. Muscarinic: parasympathetic target organs and sweat glands.' },
    { front: 'Alpha-1 receptor effect', back: 'Vasoconstriction, pupil dilation, bladder neck contraction.' },
    { front: 'Beta-1 receptor effect', back: 'Increased heart rate and contractility; renin release.' },
    { front: 'Beta-2 receptor effect', back: 'Bronchodilation, vasodilation in skeletal muscle, uterine relaxation.' },
    { front: 'Why avoid propranolol in asthma?', back: 'Nonselective; blocks beta-2 and can cause bronchospasm.' },
    { front: 'Clonidine teaching', back: 'Do not stop abruptly (rebound hypertension).' },
    { front: 'First-line drug for anaphylaxis', back: 'IM epinephrine in the anterolateral thigh.' },
    { front: 'Anticholinergic side effects', back: 'Dry mouth, urinary retention, constipation, blurred vision, tachycardia, confusion.' },
    { front: 'Antidote for cholinergic toxicity', back: 'Atropine (plus pralidoxime for organophosphates).' },
  ],
};
