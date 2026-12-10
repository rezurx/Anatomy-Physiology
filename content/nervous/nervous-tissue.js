export default {
  id: 'nervous-tissue',
  title: 'Organization and Nervous Tissue',
  summary: 'How the nervous system is divided, and the neurons and glial cells that build it.',
  objectives: [
    'Describe the structural and functional divisions of the nervous system.',
    'Identify the parts of a neuron and classify neurons by structure and function.',
    'Describe the glial cells of the CNS and PNS and their roles.',
    'Explain myelination and why it speeds conduction, and relate it to demyelinating disease and nerve regeneration.',
  ],
  sections: [
    {
      id: 'ns-organization',
      title: 'Divisions of the nervous system',
      levels: [
        `<p>Your <b>nervous system</b> is your body's message center. Your <b>brain</b> is the boss, your <b>spinal cord</b> is the main highway, and <b>nerves</b> are the roads that reach every part of you.</p>
<p>Messages go both ways: from your body to your brain ("Ouch, that stove is hot!") and from your brain to your body ("Pull your hand away!"). It all happens super fast.</p>`,
        `<p>The nervous system has three basic jobs: <b>sensory input</b> (detect changes), <b>integration</b> (process and decide), and <b>motor output</b> (respond with muscles or glands).</p>
<p><b>Structural divisions:</b></p>
<ul>
<li><b>Central nervous system (CNS)</b>: the brain and spinal cord. It processes information.</li>
<li><b>Peripheral nervous system (PNS)</b>: all the nerves outside the CNS, including cranial nerves and spinal nerves. It carries messages to and from the CNS.</li>
</ul>
<p><b>Functional divisions of the PNS:</b></p>
<ul>
<li><b>Sensory (afferent)</b> division: carries signals <b>to</b> the CNS.</li>
<li><b>Motor (efferent)</b> division: carries signals <b>from</b> the CNS to muscles and glands. It has a <b>somatic</b> (voluntary, skeletal muscle) part and an <b>autonomic</b> (involuntary, smooth muscle, cardiac muscle and glands) part. The autonomic part splits into <b>sympathetic</b> ("fight or flight") and <b>parasympathetic</b> ("rest and digest").</li>
</ul>`,
        `<p><b>Sensory (afferent) division</b> includes <b>somatic sensory</b> fibers (skin, skeletal muscles, joints, special senses) and <b>visceral sensory</b> fibers (internal organs).</p>
<p><b>Motor (efferent) division</b>:</p>
<ul>
<li><b>Somatic nervous system</b>: one motor neuron from CNS to skeletal muscle; voluntary (plus reflexes).</li>
<li><b>Autonomic nervous system (ANS)</b>: a two-neuron chain (preganglionic and postganglionic) to cardiac muscle, smooth muscle and glands. Divisions: <b>sympathetic</b>, <b>parasympathetic</b>, and the <b>enteric</b> nervous system in the gut wall (sometimes called the "second brain").</li>
</ul>
<p><b>Gray vs white matter</b>: <b>gray matter</b> contains neuron cell bodies, dendrites and unmyelinated axons (processing); <b>white matter</b> is mostly myelinated axons (communication). A cluster of cell bodies is a <b>nucleus</b> in the CNS and a <b>ganglion</b> in the PNS. A bundle of axons is a <b>tract</b> in the CNS and a <b>nerve</b> in the PNS.</p>`,
        `<p>Why the divisions matter clinically:</p>
<ul>
<li><b>Neuro assessment</b> tests each part: level of consciousness and orientation (CNS integration), pupils and cranial nerves, motor strength, sensation, reflexes and coordination.</li>
<li>The <b>Glasgow Coma Scale (GCS)</b> scores eye opening (1 to 4), verbal response (1 to 5) and motor response (1 to 6), for a total of 3 to 15. A score of <b>8 or less</b> means severe brain injury and usually the need to protect the airway ("less than 8, intubate").</li>
<li><b>Upper motor neuron</b> lesions (brain, spinal cord) cause spastic weakness and brisk reflexes; <b>lower motor neuron</b> lesions (anterior horn, peripheral nerve) cause flaccid weakness, atrophy, fasciculations and lost reflexes.</li>
<li>Autonomic signs (heart rate, blood pressure, pupils, sweating) are often the first clues of pain, anxiety, hypoglycemia or shock.</li>
</ul>`,
        `<p>The CNS-PNS boundary is functional as well as anatomical: CNS axons are myelinated by oligodendrocytes and regenerate poorly, while PNS axons, myelinated by Schwann cells, regenerate well. The transition zone at the root entry zone is a common site of neurovascular compression (trigeminal neuralgia, hemifacial spasm). The enteric nervous system contains roughly 400 to 600 million neurons, can run reflexes independently, and communicates bidirectionally with the CNS (gut-brain axis); alpha-synuclein pathology in enteric neurons may precede CNS involvement in some Parkinson disease (Braak "body-first" hypothesis), and vagotomy cohorts showed modestly reduced Parkinson risk in some studies.</p>
<p>The GCS has known limits: intubated patients cannot be scored verbally, and its sum hides component detail. The FOUR score (eye, motor, brainstem reflexes, respiration) was designed to address this; reporting individual GCS components (for example E2 V3 M5) is preferred over a total.</p>`,
      ],
      remember: 'Afferent Arrives at the CNS; Efferent Exits ("SAME": Sensory Afferent, Motor Efferent). Gray matter = cell bodies ("gray = brains of the operation"); white matter = myelinated cables. GCS "less than 8, intubate."',
    },
    {
      id: 'neurons',
      title: 'Neurons',
      figure: 'neuron',
      levels: [
        `<p>A <b>neuron</b> is a nerve cell. It looks a bit like a tree: it has branches that catch messages, a body in the middle, and a long trunk that sends the message on. Some of your neurons are about as long as your leg!</p>`,
        `<p><b>Neurons</b> are the cells that carry electrical messages. Their parts:</p>
<ul>
<li><b>Cell body (soma)</b>: contains the nucleus and keeps the cell alive.</li>
<li><b>Dendrites</b>: short branches that <b>receive</b> signals and carry them toward the cell body.</li>
<li><b>Axon</b>: a single long fiber that <b>sends</b> signals away from the cell body to other cells.</li>
<li><b>Axon terminals</b>: the ends of the axon that release chemical messengers called <b>neurotransmitters</b>.</li>
<li><b>Myelin sheath</b>: a fatty wrapping around many axons that speeds up signals. Gaps in the myelin are called <b>nodes of Ranvier</b>.</li>
</ul>
<p>Neurons live a very long time but usually <b>cannot divide</b>, so most lost neurons are not replaced. They need a constant supply of <b>oxygen and glucose</b>.</p>`,
        `<p><b>Neuron details</b>: the cell body contains <b>Nissl bodies</b> (rough ER that makes proteins) and neurofibrils. The <b>axon hillock</b> (where the axon leaves the soma) joins the <b>initial segment</b>, the <b>trigger zone</b> where action potentials begin. Axons can branch into collaterals. Proteins and organelles move along the axon by <b>axonal transport</b> (anterograde, away from the soma, by kinesin; retrograde, back toward it, by dynein).</p>
<p><b>Structural classes</b>:</p>
<ul>
<li><b>Multipolar</b>: one axon, many dendrites. The most common; includes motor neurons and interneurons.</li>
<li><b>Bipolar</b>: one axon and one dendrite. Rare: retina, olfactory epithelium, inner ear.</li>
<li><b>Unipolar (pseudounipolar)</b>: a single process that splits into peripheral and central branches. Most sensory neurons; cell bodies sit in dorsal root ganglia.</li>
</ul>
<p><b>Functional classes</b>: <b>sensory (afferent)</b> neurons, <b>motor (efferent)</b> neurons, and <b>interneurons</b> (association neurons; about 99% of neurons, located in the CNS between sensory and motor neurons).</p>`,
        `<p>Clinical relevance:</p>
<ul>
<li>Neurons depend on aerobic metabolism and have no glucose stores. Brain cells start dying within about <b>4 to 6 minutes</b> without oxygen, which is why high-quality CPR and fast stroke treatment matter so much ("time is brain").</li>
<li><b>Hypoglycemia</b> shows up as neuro symptoms first: confusion, irritability, slurred speech, seizures. Always check a fingerstick glucose in a client with new confusion.</li>
<li>Retrograde axonal transport lets some toxins and viruses travel from the periphery to the CNS: <b>tetanus toxin</b>, <b>rabies</b> and <b>herpes viruses</b> (the varicella-zoster virus hides in sensory ganglia and returns as <b>shingles</b> along one dermatome).</li>
<li><b>Peripheral neuropathy</b> (common in diabetes) damages long sensory axons first, causing "stocking-glove" numbness. Teach daily foot inspection and proper footwear.</li>
</ul>`,
        `<p>Neurons are highly polarized cells whose axons can exceed a meter and contain over 99% of the cell's volume, making them dependent on long-distance axonal transport and local translation. Length-dependent neuropathies (diabetic, chemotherapy-induced with taxanes, vinca alkaloids and platinum agents) reflect this vulnerability, as does hereditary spastic paraplegia, caused by mutations affecting axonal transport and organelle shaping in the longest corticospinal axons.</p>
<p>Adult neurogenesis in humans persists in the olfactory system and, controversially, the hippocampal dentate gyrus, where postmortem studies disagree about rates in adulthood. Neurons are not truly immortal; they rely on autophagy and proteostasis, and failure of these systems underlies protein aggregation in Alzheimer (amyloid-beta, tau), Parkinson (alpha-synuclein), ALS and frontotemporal dementia (TDP-43). The axon initial segment concentrates voltage-gated sodium channels anchored by ankyrin-G, and its position and length are plastic, tuning neuronal excitability.</p>`,
      ],
      remember: 'Dendrites Deliver to the cell body; Axons Away. "Multi = Motor, Uni = sensory (Up to the brain), Bi = special senses (eye, nose, ear)." Interneurons are "In between" and make up most neurons.',
    },
    {
      id: 'glia-myelin',
      title: 'Glial cells and myelin',
      levels: [
        `<p>Neurons have helpers called <b>glial cells</b>. They feed the neurons, clean up messes, protect them from germs and wrap them in a fatty blanket. That blanket works like the plastic coating on a wire and helps messages travel super fast.</p>`,
        `<p><b>Neuroglia (glial cells)</b> support and protect neurons. Unlike most neurons, they <b>can divide</b>, which is why most brain tumors start from glial cells.</p>
<p><b>Glia of the CNS</b>:</p>
<ul>
<li><b>Astrocytes</b>: star-shaped; support neurons, control the chemical environment and help form the <b>blood-brain barrier</b>.</li>
<li><b>Microglia</b>: immune cells that eat microbes and debris.</li>
<li><b>Ependymal cells</b>: line the brain's fluid-filled spaces and help make <b>cerebrospinal fluid (CSF)</b>.</li>
<li><b>Oligodendrocytes</b>: wrap myelin around CNS axons.</li>
</ul>
<p><b>Glia of the PNS</b>:</p>
<ul>
<li><b>Schwann cells</b>: wrap myelin around PNS axons and help them regrow after injury.</li>
<li><b>Satellite cells</b>: surround and support neuron cell bodies in ganglia.</li>
</ul>`,
        `<p><b>Myelin</b> is many layers of glial plasma membrane, rich in lipids, wrapped around an axon. It insulates the axon so the action potential jumps from one <b>node of Ranvier</b> to the next: <b>saltatory conduction</b>. Myelinated axons conduct up to about 100 times faster than unmyelinated ones of similar size. Larger diameter axons also conduct faster.</p>
<ul>
<li>One <b>oligodendrocyte</b> myelinates segments of <b>many</b> CNS axons.</li>
<li>One <b>Schwann cell</b> myelinates a single segment of <b>one</b> PNS axon. Its outer layer, the <b>neurilemma</b>, contains its nucleus and guides regeneration.</li>
</ul>
<p><b>Nerve regeneration</b>: when a PNS axon is cut, the distal part degenerates (<b>Wallerian degeneration</b>), and Schwann cells form a <b>regeneration tube</b> that guides the regrowing axon (about 1 to 3 mm per day) if the cell body survives. In the CNS, oligodendrocytes do not form tubes, and astrocytes form glial scars and inhibitory molecules, so CNS regeneration is very limited.</p>
<p>Fiber types: <b>A fibers</b> (large, myelinated, fast; touch and motor), <b>B fibers</b> (thin, lightly myelinated; autonomic) and <b>C fibers</b> (small, unmyelinated, slow; dull aching pain and temperature).</p>`,
        `<p>Glia and myelin at the bedside:</p>
<ul>
<li><b>Multiple sclerosis (MS)</b>: an autoimmune attack on CNS myelin (oligodendrocytes). Symptoms vary by lesion site: vision loss (optic neuritis), double vision, numbness, weakness, fatigue, bladder problems. Symptoms often worsen with heat (Uhthoff phenomenon). Nursing: energy conservation, avoid hot baths, fall precautions, bladder management, and teaching about disease-modifying therapy injections or infusions.</li>
<li><b>Guillain-Barre syndrome (GBS)</b>: an autoimmune attack on PNS myelin, often after an infection. Weakness ascends from the legs upward and can reach the breathing muscles. <b>Priority: monitor respiratory function</b> (vital capacity, negative inspiratory force) and be ready for intubation. Most recover over weeks to months.</li>
<li><b>Gliomas</b> (such as glioblastoma) arise from glia because they can divide; neurons rarely form tumors.</li>
<li>Nerve repair after injury is slow (about an inch a month), so clients need realistic expectations and protection of numb areas during recovery.</li>
</ul>`,
        `<p>Glia are active partners: astrocytes take up glutamate (EAAT2), buffer potassium, supply lactate to neurons (astrocyte-neuron lactate shuttle, debated), and participate in "tripartite synapses." Microglia prune synapses during development via complement tagging (C1q, C3), and dysregulated pruning is implicated in schizophrenia (C4A copy number) and neurodegeneration (TREM2 variants raise Alzheimer risk). The glymphatic system, driven by astrocytic aquaporin-4 and most active in sleep, may clear metabolites including amyloid-beta.</p>
<p>MS therapy has shifted toward early high-efficacy treatment with anti-CD20 antibodies (ocrelizumab, ofatumumab), natalizumab (progressive multifocal leukoencephalopathy risk tied to JC virus antibody status) and sphingosine-1-phosphate modulators. Epstein-Barr virus infection appears to be a near-necessary trigger: a large military cohort showed a 32-fold increase in MS risk after EBV seroconversion. Remyelination therapies (clemastine, among others) are in trials. In GBS, IVIG and plasma exchange are equally effective; combining them adds no benefit.</p>`,
      ],
      clinical: `<p><b>Guillain-Barre priority:</b> ascending weakness can reach the diaphragm within days. Track vital capacity; a falling value (for example below about 20 mL/kg) or weak cough means the client may need intubation before blood gases worsen.</p>`,
      remember: 'CNS glia "AMEO": Astrocytes, Microglia, Ependymal, Oligodendrocytes. PNS glia "SS": Schwann and Satellite. "Oligos Own the CNS (many axons); Schwann cells Serve the PNS (one axon)." MS = Myelin in the CNS Shredded; GBS = Goes up from the Bottom.',
    },
  ],
  flashcards: [
    { front: 'CNS vs PNS', back: 'CNS: brain and spinal cord. PNS: cranial and spinal nerves and ganglia.' },
    { front: 'Afferent vs efferent', back: 'Afferent: sensory, toward the CNS. Efferent: motor, away from the CNS.' },
    { front: 'Somatic vs autonomic motor', back: 'Somatic: voluntary, skeletal muscle. Autonomic: involuntary, cardiac and smooth muscle and glands.' },
    { front: 'Gray vs white matter', back: 'Gray: cell bodies, dendrites, unmyelinated axons. White: myelinated axons.' },
    { front: 'Nucleus vs ganglion', back: 'Cluster of neuron cell bodies in the CNS vs the PNS.' },
    { front: 'Tract vs nerve', back: 'Bundle of axons in the CNS vs the PNS.' },
    { front: 'Glasgow Coma Scale range and critical score', back: '3 to 15; 8 or less means severe injury and likely intubation.' },
    { front: 'Upper vs lower motor neuron signs', back: 'UMN: spastic, hyperreflexia, Babinski. LMN: flaccid, atrophy, fasciculations, hyporeflexia.' },
    { front: 'Dendrite vs axon', back: 'Dendrites receive signals toward the soma; axon carries signals away.' },
    { front: 'Trigger zone', back: 'Axon hillock and initial segment, where action potentials start.' },
    { front: 'Three structural neuron types', back: 'Multipolar (most, motor), bipolar (retina, olfactory, inner ear), unipolar (sensory).' },
    { front: 'Interneurons', back: 'CNS neurons between sensory and motor neurons; about 99% of all neurons.' },
    { front: 'Four CNS glia', back: 'Astrocytes, microglia, ependymal cells, oligodendrocytes.' },
    { front: 'Two PNS glia', back: 'Schwann cells and satellite cells.' },
    { front: 'Which glia form the blood-brain barrier?', back: 'Astrocytes (with capillary endothelium).' },
    { front: 'Oligodendrocyte vs Schwann cell', back: 'Oligodendrocyte: myelinates many CNS axons. Schwann cell: one segment of one PNS axon; aids regeneration.' },
    { front: 'Saltatory conduction', back: 'Action potential jumps between nodes of Ranvier on myelinated axons.' },
    { front: 'Why can PNS axons regenerate but CNS axons usually cannot?', back: 'Schwann cells form regeneration tubes; CNS has glial scarring and inhibitory factors.' },
    { front: 'Multiple sclerosis', back: 'Autoimmune destruction of CNS myelin; symptoms worsen with heat.' },
    { front: 'Guillain-Barre syndrome priority', back: 'Ascending weakness; monitor respiratory function closely.' },
  ],
};
