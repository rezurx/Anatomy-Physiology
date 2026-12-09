export default {
  id: 'neurophysiology',
  title: 'Neurophysiology: Signals and Synapses',
  summary: 'Resting membrane potential, action potentials, synapses and neurotransmitters.',
  objectives: [
    'Explain how the resting membrane potential is created and maintained.',
    'Describe the phases of an action potential, the refractory period and the all-or-none principle.',
    'Describe chemical synaptic transmission, EPSPs and IPSPs, and summation.',
    'Identify major neurotransmitters and relate them to drugs and disorders.',
  ],
  sections: [
    {
      id: 'resting-potential',
      title: 'The resting membrane potential',
      levels: [
        `<p>A resting neuron is like a stretched rubber band or a charged battery. It is ready to fire. It keeps a little bit of electricity stored by keeping different tiny charged particles inside and outside the cell.</p>`,
        `<p>Neurons send messages using electricity made by moving charged particles called <b>ions</b>.</p>
<ul>
<li>Outside the cell there is lots of <b>sodium (Na<sup>+</sup>)</b>.</li>
<li>Inside the cell there is lots of <b>potassium (K<sup>+</sup>)</b>.</li>
</ul>
<p>Because of this difference, the inside of a resting neuron is slightly <b>negative</b> compared to the outside, about <b>-70 millivolts (mV)</b>. This is the <b>resting membrane potential</b>. The cell is "polarized," ready to fire.</p>
<p>The <b>sodium-potassium pump</b> keeps the difference going by pumping 3 Na<sup>+</sup> out and 2 K<sup>+</sup> in, using ATP.</p>`,
        `<p>The resting potential (about -70 mV) results from:</p>
<ol>
<li><b>Concentration gradients</b>: Na<sup>+</sup> high outside, K<sup>+</sup> high inside (maintained by the Na<sup>+</sup>/K<sup>+</sup> ATPase).</li>
<li><b>Different permeability</b>: at rest, the membrane has many open <b>K<sup>+</sup> leak channels</b> and few Na<sup>+</sup> leak channels. K<sup>+</sup> diffuses out, leaving behind negatively charged proteins, so the inside becomes negative. The resting potential is therefore close to the K<sup>+</sup> equilibrium potential (about -90 mV), pulled slightly upward by some Na<sup>+</sup> leak.</li>
<li>The <b>pump</b> moves 3 Na<sup>+</sup> out for every 2 K<sup>+</sup> in, adding a small extra negative charge and, more importantly, keeping the gradients from running down.</li>
</ol>
<p>Membrane channels: <b>leak</b> channels (always open), <b>ligand-gated</b> (open when a chemical binds), <b>voltage-gated</b> (open at a certain voltage) and <b>mechanically gated</b> (open with stretch or pressure).</p>
<p><b>Graded potentials</b> are small local changes in membrane voltage (in dendrites and cell body) whose size depends on stimulus strength. They fade with distance. If they push the trigger zone to <b>threshold</b> (about -55 mV), an action potential fires.</p>`,
        `<p>Electrolytes directly change excitability:</p>
<ul>
<li><b>Hyperkalemia</b> (high K<sup>+</sup>, above 5.0 mEq/L): less K<sup>+</sup> leaves cells, so the resting potential becomes less negative (partly depolarized). Early on cells are more excitable; later, sodium channels get stuck inactivated, causing muscle weakness and dangerous cardiac dysrhythmias (peaked T waves, then wide QRS). Expect cardiac monitoring, IV calcium gluconate to stabilize the heart, insulin with glucose to shift K<sup>+</sup> into cells, and drugs or dialysis to remove it.</li>
<li><b>Hypokalemia</b> (below 3.5 mEq/L): cells become hyperpolarized and harder to excite, causing muscle weakness, cramps, constipation (ileus), flattened T waves, U waves and dysrhythmias. Never give K<sup>+</sup> IV push; dilute it and use a pump.</li>
<li><b>Sodium</b> problems mainly affect brain cells through water shifts. Hyponatremia causes confusion, headache and seizures; correct it slowly to avoid osmotic demyelination.</li>
</ul>`,
        `<p>The Goldman-Hodgkin-Katz equation predicts resting potential from relative permeabilities: at rest, P<sub>K</sub>:P<sub>Na</sub>:P<sub>Cl</sub> is roughly 1:0.04:0.45. The pump is electrogenic, contributing only a few millivolts directly; its main role is maintaining gradients, and it consumes a large fraction of brain ATP. Cardiac glycosides inhibit it, raising intracellular Na<sup>+</sup> and, through NCX, Ca<sup>2+</sup>.</p>
<p>Hyperkalemia's biphasic effect reflects depolarization-induced sodium channel inactivation (h-gate closure), explaining why elevated potassium ultimately reduces excitability and conduction velocity. Calcium antagonizes this by shifting the voltage dependence of sodium channel gating (surface charge screening), restoring the gap between resting and threshold potential, which is the rationale for IV calcium even with normal serum calcium. Osmotic demyelination syndrome risk is highest when chronic hyponatremia (over 48 hours) is corrected by more than about 8 to 10 mEq/L in 24 hours, especially with alcohol use disorder, malnutrition or hypokalemia.</p>`,
      ],
      remember: '"Potassium Pours out, sodium Sits outside." Pump: "3 Na out, 2 K in" ("3 sodas out, 2 kings in"). Rest = -70, threshold = -55, peak = about +30.',
    },
    {
      id: 'action-potential',
      title: 'The action potential',
      figure: 'actionPotential',
      levels: [
        `<p>When a neuron gets a strong enough poke, it fires! A wave of electricity zips down the long arm of the cell, like a row of dominoes falling one after another. It either fires all the way or not at all, like flicking a light switch.</p>`,
        `<p>An <b>action potential</b> (nerve impulse) is a quick flip in the membrane's charge that travels down the axon.</p>
<ol>
<li><b>Threshold</b>: a stimulus raises the voltage to about -55 mV.</li>
<li><b>Depolarization</b>: sodium channels open, Na<sup>+</sup> rushes in, and the inside becomes positive (about +30 mV).</li>
<li><b>Repolarization</b>: sodium channels close and potassium channels open. K<sup>+</sup> flows out, and the inside becomes negative again.</li>
<li><b>Hyperpolarization</b>: so much K<sup>+</sup> leaves that the voltage dips below resting for a moment, then returns to -70 mV.</li>
</ol>
<p>Action potentials are <b>all-or-none</b>: if threshold is reached, the impulse fires at full strength. A stronger stimulus makes neurons fire <b>more often</b>, not bigger.</p>`,
        `<p><b>Ion channel events</b>:</p>
<ul>
<li><b>Voltage-gated Na<sup>+</sup> channels</b> have an activation gate (opens fast at threshold) and an inactivation gate (closes shortly after). Opening creates positive feedback: depolarization opens more Na<sup>+</sup> channels.</li>
<li><b>Voltage-gated K<sup>+</sup> channels</b> open slowly at the peak and close slowly, causing repolarization and the after-hyperpolarization (undershoot).</li>
</ul>
<p><b>Refractory periods</b>:</p>
<ul>
<li><b>Absolute refractory period</b>: Na<sup>+</sup> channels are open or inactivated; no stimulus can trigger a new action potential. This ensures one-way propagation and limits firing rate.</li>
<li><b>Relative refractory period</b>: during hyperpolarization, only a stronger-than-normal stimulus can trigger an action potential.</li>
</ul>
<p><b>Propagation</b>: in unmyelinated axons the action potential regenerates at each patch of membrane (<b>continuous conduction</b>, slow). In myelinated axons it jumps node to node (<b>saltatory conduction</b>, fast). Speed rises with axon diameter and myelination.</p>
<p><b>Stimulus intensity</b> is coded by <b>frequency</b> of action potentials and by the <b>number</b> of neurons activated.</p>`,
        `<p>Drugs and toxins that act on action potentials:</p>
<ul>
<li><b>Local anesthetics</b> (lidocaine, bupivacaine) block voltage-gated Na<sup>+</sup> channels so pain signals cannot fire. Small C fibers (pain) are blocked first, then touch, then motor fibers. Watch for <b>local anesthetic systemic toxicity</b>: perioral numbness, metallic taste, tinnitus, then seizures and cardiac arrest; treatment includes lipid emulsion.</li>
<li><b>Antiseizure drugs</b> such as phenytoin, carbamazepine and lamotrigine slow sodium channel recovery to limit rapid firing. Phenytoin needs therapeutic level monitoring (about 10 to 20 mcg/mL) and causes gingival hyperplasia; teach good oral hygiene.</li>
<li><b>Class I antidysrhythmics</b> (lidocaine IV) block cardiac Na<sup>+</sup> channels.</li>
<li><b>Tetrodotoxin</b> (pufferfish) blocks Na<sup>+</sup> channels and causes paralysis.</li>
</ul>`,
        `<p>Voltage-gated sodium channels (Nav1.1 to 1.9) differ by tissue: Nav1.5 in heart (SCN5A, Brugada and long QT 3), Nav1.1 in inhibitory interneurons (SCN1A loss of function causes Dravet syndrome, so sodium channel blockers worsen seizures there), and Nav1.7 in nociceptors. SCN9A loss-of-function causes congenital insensitivity to pain, while gain-of-function causes erythromelalgia. Suzetrigine, a selective Nav1.8 blocker, was FDA-approved in 2025 as a non-opioid analgesic for moderate to severe acute pain, the first new analgesic class in decades.</p>
<p>Local anesthetics show use-dependent (phasic) block, binding preferentially to open and inactivated channels, so rapidly firing fibers are blocked more. Differential blockade depends more on fiber length exposed and myelination than diameter alone. Lipid emulsion rescue in LAST likely works through a "lipid sink" plus direct cardiotonic and scavenging effects.</p>`,
      ],
      remember: 'Action potential: "Sodium Swims in, Potassium Paddles out." Phases "TDRH": Threshold, Depolarize, Repolarize, Hyperpolarize ("To Do Really Hard things"). All-or-none: "you can\'t be a little bit pregnant."',
    },
    {
      id: 'synapses',
      title: 'Synapses and neurotransmitters',
      levels: [
        `<p>Neurons don't actually touch each other. There is a tiny gap between them. To send a message across, a neuron throws out little chemical messengers, like passing notes in class. The next neuron catches the notes and decides whether to pass the message on.</p>`,
        `<p>A <b>synapse</b> is where a neuron passes a message to another cell. The sending cell is <b>presynaptic</b>, and the receiving cell is <b>postsynaptic</b>.</p>
<ol>
<li>An action potential reaches the axon terminal.</li>
<li>The terminal releases <b>neurotransmitters</b> into the <b>synaptic cleft</b>.</li>
<li>Neurotransmitters bind to <b>receptors</b> on the next cell.</li>
<li>This either <b>excites</b> the next cell (makes it more likely to fire) or <b>inhibits</b> it (less likely to fire).</li>
<li>The signal ends when the neurotransmitter is broken down, taken back up (<b>reuptake</b>) or drifts away.</li>
</ol>
<p>Important neurotransmitters include <b>acetylcholine</b>, <b>dopamine</b>, <b>serotonin</b>, <b>norepinephrine</b>, <b>GABA</b> (the main "calm down" signal) and <b>glutamate</b> (the main "go" signal).</p>`,
        `<p><b>Chemical synapse steps</b>: the action potential opens voltage-gated <b>Ca<sup>2+</sup> channels</b> in the terminal; Ca<sup>2+</sup> triggers vesicle exocytosis; neurotransmitter binds receptors, opening ion channels (<b>ionotropic</b>, fast) or activating G proteins and second messengers (<b>metabotropic</b>, slower, longer-lasting).</p>
<p><b>Postsynaptic potentials</b>:</p>
<ul>
<li><b>EPSP</b> (excitatory): depolarizes, usually by Na<sup>+</sup> entry. Moves the cell toward threshold.</li>
<li><b>IPSP</b> (inhibitory): hyperpolarizes, usually by Cl<sup>-</sup> entry or K<sup>+</sup> exit. Moves the cell away from threshold.</li>
</ul>
<p>A neuron fires only if the sum of inputs at the trigger zone reaches threshold. <b>Temporal summation</b>: one presynaptic neuron fires rapidly. <b>Spatial summation</b>: many presynaptic neurons fire at once.</p>
<p><b>Electrical synapses</b> (gap junctions) pass current directly; they are fast and found in some brain regions, cardiac muscle and smooth muscle.</p>
<table><tr><th>Neurotransmitter</th><th>Main roles</th></tr>
<tr><td>Acetylcholine</td><td>NMJ, parasympathetic, memory</td></tr>
<tr><td>Norepinephrine</td><td>Sympathetic, alertness, mood</td></tr>
<tr><td>Dopamine</td><td>Movement, reward, motivation</td></tr>
<tr><td>Serotonin</td><td>Mood, sleep, appetite, GI motility</td></tr>
<tr><td>Glutamate</td><td>Main excitatory CNS transmitter; learning</td></tr>
<tr><td>GABA</td><td>Main inhibitory transmitter in the brain</td></tr>
<tr><td>Glycine</td><td>Inhibitory in the spinal cord</td></tr>
<tr><td>Endorphins</td><td>Natural opioids; pain relief</td></tr>
<tr><td>Substance P</td><td>Pain transmission</td></tr></table>`,
        `<p>Synapses are where most psychiatric and neurologic drugs work:</p>
<ul>
<li><b>SSRIs</b> (sertraline, fluoxetine) block serotonin reuptake. Benefits take 2 to 6 weeks. Watch for suicidal thoughts in young people early in treatment, and for <b>serotonin syndrome</b> (agitation, fever, sweating, clonus, hyperreflexia) when combined with other serotonergic drugs such as tramadol, linezolid, St. John's wort or MAOIs.</li>
<li><b>Benzodiazepines</b> (lorazepam) enhance GABA, calming the brain and stopping seizures; risk of respiratory depression, especially with opioids or alcohol. Reversal: flumazenil (can trigger seizures).</li>
<li><b>Parkinson disease</b> results from loss of dopamine neurons: tremor at rest, rigidity, slow movement and shuffling gait. <b>Levodopa/carbidopa</b> replaces dopamine; avoid high-protein meals at dose times.</li>
<li><b>Antipsychotics</b> block dopamine receptors; watch for extrapyramidal symptoms and <b>neuroleptic malignant syndrome</b> (high fever, lead-pipe rigidity, altered mental status).</li>
<li><b>Opioids</b> mimic endorphins. Assess sedation and respiratory rate; naloxone reverses them.</li>
<li><b>Alzheimer disease</b> involves loss of acetylcholine neurons; donepezil inhibits acetylcholinesterase.</li>
</ul>`,
        `<p>Synaptic plasticity underlies learning: long-term potentiation at glutamatergic synapses requires coincident presynaptic release and postsynaptic depolarization to relieve Mg<sup>2+</sup> block of NMDA receptors, admitting Ca<sup>2+</sup> and triggering AMPA receptor insertion. NMDA receptor antagonists include ketamine (rapid-acting antidepressant via esketamine, likely involving disinhibition and BDNF-mTOR signaling) and memantine (Alzheimer). Excitotoxicity from excessive glutamate contributes to injury in stroke, trauma and ALS (riluzole reduces glutamate release).</p>
<p>The monoamine hypothesis of depression is incomplete: SSRIs block reuptake within hours but act over weeks, implicating downstream neuroplasticity. Newer agents include the GABA-A positive allosteric modulators brexanolone and zuranolone for postpartum depression. In Parkinson disease, motor symptoms appear only after roughly 50 to 70% of nigral dopamine neurons are lost; long-term levodopa causes motor fluctuations and dyskinesias, addressed with continuous delivery (subcutaneous foslevodopa/foscarbidopa) or deep brain stimulation. Anti-amyloid antibodies (lecanemab, donanemab) modestly slow early Alzheimer decline but carry risk of amyloid-related imaging abnormalities (ARIA), higher in APOE4 homozygotes.</p>`,
      ],
      remember: 'GABA = "Gotta Always Be Asleep" (main inhibitory). Glutamate = "Go Go Glutamate" (main excitatory). Dopamine = "Do the movement and get the reward" (low = Parkinson). Serotonin = "Sunshine and Sleep." EPSP Excites, IPSP Inhibits.',
    },
  ],
  flashcards: [
    { front: 'Resting membrane potential', back: 'About -70 mV; inside negative relative to outside.' },
    { front: 'Main ion inside vs outside a neuron at rest', back: 'K+ high inside; Na+ high outside.' },
    { front: 'Sodium-potassium pump', back: 'Uses ATP to move 3 Na+ out and 2 K+ in, maintaining gradients.' },
    { front: 'Why is the resting potential negative?', back: 'K+ leaks out through many leak channels, leaving negative proteins inside.' },
    { front: 'Graded potential', back: 'Small local voltage change whose size varies with stimulus; fades with distance.' },
    { front: 'Threshold', back: 'About -55 mV; voltage at which an action potential fires.' },
    { front: 'Depolarization', back: 'Voltage-gated Na+ channels open; Na+ rushes in; inside becomes positive.' },
    { front: 'Repolarization', back: 'Na+ channels inactivate; K+ channels open; K+ flows out.' },
    { front: 'Absolute refractory period', back: 'No new action potential possible; ensures one-way travel.' },
    { front: 'All-or-none principle', back: 'Once threshold is reached the action potential fires at full size; intensity is coded by frequency.' },
    { front: 'How local anesthetics work', back: 'Block voltage-gated Na+ channels.' },
    { front: 'Signs of local anesthetic systemic toxicity', back: 'Perioral numbness, metallic taste, tinnitus, seizures, cardiac arrest.' },
    { front: 'Trigger for neurotransmitter release', back: 'Ca2+ entry into the axon terminal.' },
    { front: 'EPSP vs IPSP', back: 'EPSP depolarizes (toward threshold); IPSP hyperpolarizes (away).' },
    { front: 'Temporal vs spatial summation', back: 'Temporal: one neuron firing rapidly. Spatial: many neurons firing at once.' },
    { front: 'Main excitatory and inhibitory brain neurotransmitters', back: 'Glutamate (excitatory) and GABA (inhibitory).' },
    { front: 'Neurotransmitter lost in Parkinson disease', back: 'Dopamine.' },
    { front: 'Serotonin syndrome signs', back: 'Agitation, fever, sweating, tachycardia, clonus, hyperreflexia.' },
    { front: 'Hyperkalemia emergency treatment', back: 'IV calcium gluconate, insulin with glucose, then remove K+; cardiac monitoring.' },
  ],
};
