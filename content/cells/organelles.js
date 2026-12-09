export default {
  id: 'organelles',
  title: 'Cytoplasm and Organelles',
  summary: 'The cell\'s internal machinery: ER, Golgi, mitochondria, lysosomes, cytoskeleton and more.',
  objectives: [
    'Distinguish cytosol, organelles and inclusions.',
    'Describe the structure and function of each major organelle.',
    'Trace the path of a secreted protein through the endomembrane system.',
    'Describe the cytoskeleton and surface extensions (cilia, flagella, microvilli).',
  ],
  sections: [
    {
      id: 'membranous',
      title: 'Organelles with membranes',
      figure: 'cell',
      levels: [
        `<p>Inside a cell are tiny parts called <b>organelles</b> ("little organs"). Each one has a job, like workers in a factory.</p>
<ul>
<li>The <b>mitochondria</b> are the power plants. They turn food into energy the cell can use.</li>
<li>The <b>ER</b> is a folded factory floor where things get built.</li>
<li>The <b>Golgi</b> is the post office. It packs things up and ships them out.</li>
<li>The <b>lysosomes</b> are the clean-up crew and recycling trucks. They break down trash and old parts.</li>
</ul>`,
        `<p>The <b>cytoplasm</b> is everything between the membrane and the nucleus. It includes the jelly-like fluid (<b>cytosol</b>) and the <b>organelles</b>.</p>
<ul>
<li><b>Mitochondria:</b> make most of the cell's <b>ATP</b> (energy) using oxygen. Cells that work hard, like muscle, have lots of them.</li>
<li><b>Rough ER:</b> a folded membrane covered with ribosomes. It makes proteins that will be shipped out of the cell or put into membranes.</li>
<li><b>Smooth ER:</b> no ribosomes. It makes lipids (fats) and steroid hormones, helps break down drugs and toxins, and stores calcium in muscle.</li>
<li><b>Golgi apparatus:</b> receives proteins from the ER, modifies them, sorts them, and packages them into vesicles.</li>
<li><b>Lysosomes:</b> sacs of digestive enzymes that break down worn-out parts and things the cell has swallowed.</li>
<li><b>Peroxisomes:</b> break down fatty acids and toxic substances like alcohol and hydrogen peroxide.</li>
</ul>`,
        `<p>The <b>cytoplasm</b> = <b>cytosol</b> (intracellular fluid with dissolved proteins, ions and nutrients) + <b>organelles</b> + <b>inclusions</b> (stored nutrients such as glycogen granules and lipid droplets, and pigments like melanin).</p>
<table>
<tr><th>Organelle</th><th>Structure</th><th>Function</th></tr>
<tr><td><b>Mitochondria</b></td><td>Double membrane; inner membrane folded into <b>cristae</b>; matrix contains their own DNA and ribosomes</td><td>Aerobic cellular respiration; produce most ATP</td></tr>
<tr><td><b>Rough ER</b></td><td>Flattened sacs (cisterns) studded with ribosomes, continuous with the nuclear envelope</td><td>Synthesizes proteins for secretion, membranes and lysosomes; begins glycosylation</td></tr>
<tr><td><b>Smooth ER</b></td><td>Tubules without ribosomes</td><td>Lipid and steroid synthesis, detoxification (liver), glycogen breakdown, Ca2+ storage (sarcoplasmic reticulum in muscle)</td></tr>
<tr><td><b>Golgi apparatus</b></td><td>Stacked, flattened sacs with a cis (receiving) and trans (shipping) face</td><td>Modifies, sorts and packages proteins into secretory vesicles, membrane vesicles, or lysosomes</td></tr>
<tr><td><b>Lysosomes</b></td><td>Membrane sacs with acid hydrolases (pH about 5)</td><td>Intracellular digestion, <b>autophagy</b> of worn-out organelles, autolysis</td></tr>
<tr><td><b>Peroxisomes</b></td><td>Membrane sacs with oxidases and <b>catalase</b></td><td>Detoxify (alcohol, free radicals), convert H<sub>2</sub>O<sub>2</sub> to water, break down very long chain fatty acids</td></tr>
</table>
<p><b>Path of a secreted protein</b> (the endomembrane system): ribosome on rough ER → into the ER lumen → transport vesicle → Golgi (modified, sorted) → secretory vesicle → exocytosis.</p>`,
        `<p>Organelles show up in clinical reasoning more than you might think:</p>
<ul>
<li><b>Smooth ER and drug metabolism:</b> liver cells' smooth ER holds the <b>cytochrome P450</b> enzymes. Some drugs (e.g. phenytoin, rifampin, carbamazepine) <b>induce</b> these enzymes and speed up breakdown of other drugs, so doses may need adjusting. Chronic alcohol use also increases smooth ER, which is part of why tolerance develops.</li>
<li><b>Mitochondria and hypoxia:</b> without oxygen, mitochondria cannot make ATP efficiently. Cells switch to anaerobic glycolysis, producing <b>lactic acid</b>. A rising serum lactate is a key marker of poor perfusion in <b>sepsis and shock</b>.</li>
<li><b>Lysosomal storage diseases</b> such as <b>Tay-Sachs</b> (missing enzyme causes lipid buildup in neurons) cause progressive neurological decline in infants.</li>
<li><b>Peroxisomes and the liver:</b> help break down alcohol, along with cytosolic alcohol dehydrogenase and the smooth ER.</li>
<li><b>Cyanide and carbon monoxide</b> poisoning block the mitochondrial electron transport chain (CO also blocks oxygen delivery by binding hemoglobin), so cells cannot use oxygen even if it is present.</li>
</ul>`,
        `<p>Organelle biology has moved from static catalogs to dynamic networks. The ER, the largest membrane system, is continuous with the nuclear envelope and forms contact sites (membrane contact sites, 10 to 30 nm gaps tethered by proteins such as VAPs, extended synaptotagmins and the ERMES-equivalent PDZD8) with mitochondria, endosomes, lipid droplets and the plasma membrane, where non-vesicular lipid transfer and Ca2+ exchange occur. ER-mitochondria contacts mark sites of mitochondrial fission (Drp1 constriction) and mtDNA replication.</p>
<p>Protein quality control links organelles to disease: misfolded proteins in the ER trigger the <b>unfolded protein response</b> (IRE1, PERK, ATF6 branches), which adapts or, if chronic, triggers apoptosis via CHOP (implicated in beta-cell failure in type 2 diabetes). Lysosomes are signaling hubs: mTORC1 is recruited to the lysosomal surface by Rag GTPases and Ragulator when amino acids are abundant, coupling nutrient status to growth; TFEB, the master regulator of lysosome biogenesis, is phosphorylated and held in the cytoplasm by mTORC1. Mitochondrial quality control involves PINK1 accumulation on depolarized mitochondria and Parkin-mediated ubiquitination for mitophagy, a pathway whose loss causes familial Parkinson disease. The mitochondrial genome (16,569 bp, 37 genes, 13 encoding respiratory chain subunits) is maternally inherited and exists in hundreds to thousands of copies per cell, so mitochondrial diseases show heteroplasmy and threshold effects.</p>`,
      ],
      clinical: `<p><b>Lactate as a perfusion marker.</b> In septic shock, a serum lactate above about 2 mmol/L suggests tissues are not getting enough oxygen and are relying on anaerobic metabolism. Sepsis bundles call for measuring lactate and remeasuring if it is elevated.</p>`,
      remember: 'Secretory path, "Ribosomes Read, ER Edits, Golgi Gift-wraps, Vesicles Deliver." Mitochondria = powerhouse; lysosomes = "lyse" (break down).',
    },
    {
      id: 'nonmembranous',
      title: 'Ribosomes, cytoskeleton and centrosome',
      levels: [
        `<p>Some parts of the cell do not have a skin around them.</p>
<ul>
<li><b>Ribosomes</b> are tiny machines that build proteins, like little 3D printers.</li>
<li>The <b>cytoskeleton</b> is like the cell's bones and muscles. It is a web of tiny sticks and ropes that holds the cell's shape and helps it move.</li>
<li>The <b>centrosome</b> helps the cell split into two cells.</li>
</ul>`,
        `<ul>
<li><b>Ribosomes</b> make proteins. They are built from RNA and protein. <b>Free ribosomes</b> float in the cytosol and make proteins used inside the cell. <b>Bound ribosomes</b> sit on the rough ER and make proteins for export or for membranes.</li>
<li>The <b>cytoskeleton</b> is a network of protein fibers that gives the cell its shape, holds organelles in place, and helps the cell and its parts move. It has three types: thin <b>microfilaments</b> (actin), medium <b>intermediate filaments</b> (strong ropes), and thick hollow <b>microtubules</b> (tracks and tubes).</li>
<li>The <b>centrosome</b> is near the nucleus and contains two <b>centrioles</b>. It organizes microtubules, including the spindle that pulls chromosomes apart during cell division.</li>
</ul>`,
        `<p><b>Ribosomes</b> (rRNA + protein; large and small subunits) are the sites of protein synthesis. Free ribosomes make cytosolic proteins; ER-bound ribosomes make secretory, membrane and lysosomal proteins.</p>
<p><b>Cytoskeleton</b>:</p>
<table>
<tr><th>Fiber</th><th>Protein</th><th>Size</th><th>Functions</th></tr>
<tr><td><b>Microfilaments</b></td><td>Actin</td><td>Thinnest (about 7 nm)</td><td>Cell shape, cell movement (amoeboid), cytokinesis (contractile ring), muscle contraction with myosin, core of microvilli</td></tr>
<tr><td><b>Intermediate filaments</b></td><td>Various (e.g. keratin)</td><td>About 10 nm</td><td>Resist tension (mechanical strength); anchor desmosomes. Keratin is the type in epithelial cells</td></tr>
<tr><td><b>Microtubules</b></td><td>Tubulin</td><td>Thickest, hollow (about 25 nm)</td><td>Cell shape, tracks for moving organelles and vesicles (with motor proteins kinesin and dynein), mitotic spindle, core of cilia and flagella</td></tr>
</table>
<p>The <b>centrosome</b> (microtubule organizing center) contains a pair of <b>centrioles</b> (each nine triplets of microtubules) and organizes the mitotic spindle. Centrioles also form the <b>basal bodies</b> of cilia and flagella.</p>`,
        `<p>Cytoskeleton facts with clinical payoff:</p>
<ul>
<li><b>Chemotherapy that targets microtubules:</b> <b>vincristine</b> and vinblastine block microtubule assembly; <b>paclitaxel</b> (taxanes) prevents disassembly. Either way, the mitotic spindle fails and dividing cells die. Microtubules also run along nerve axons, so a classic side effect is <b>peripheral neuropathy</b> (numbness and tingling in hands and feet): assess and report it.</li>
<li><b>Colchicine</b> (for gout) binds tubulin and blocks neutrophil migration into the joint.</li>
<li><b>Intermediate filaments as tumor markers:</b> pathologists stain for keratin (epithelial, carcinoma) or vimentin (connective tissue, sarcoma) to identify a tumor's origin.</li>
<li>Abnormal tau protein (a microtubule-associated protein) forms tangles in <b>Alzheimer disease</b>.</li>
</ul>`,
        `<p>Eukaryotic 80S ribosomes (60S + 40S, about 80 proteins and four rRNAs) differ from bacterial 70S ribosomes, the basis for selective antibiotics (aminoglycosides and tetracyclines on 30S, macrolides and linezolid on 50S). Mammalian mitochondrial ribosomes (55S) retain bacterial-like features, so some antibiotics have mitochondrial toxicity: aminoglycoside ototoxicity is strongly associated with the mitochondrial 12S rRNA variant m.1555A>G, and linezolid can cause lactic acidosis and myelosuppression with prolonged use.</p>
<p>Microtubules are polar polymers of αβ-tubulin heterodimers (13 protofilaments) exhibiting <b>dynamic instability</b>: GTP-tubulin caps promote growth while GTP hydrolysis in the lattice favors catastrophe. Drugs exploit this at distinct sites: vinca alkaloids bind the vinca domain at the inter-dimer interface, taxanes bind β-tubulin on the luminal side, stabilizing the lattice. Actin filaments treadmill, regulated by nucleators (Arp2/3 for branched networks, formins for linear bundles), cofilin severing, and profilin-actin delivery. Intermediate filament mutations produce tissue-specific diseases (keratin 5/14 in epidermolysis bullosa simplex, lamin A in progeria and some cardiomyopathies, desmin myopathy, GFAP in Alexander disease). Centriole duplication is controlled by PLK4 once per cycle; centrosome amplification is common in tumors and drives chromosomal instability.</p>`,
      ],
      remember: 'Cytoskeleton thin to thick: "Micro-Inter-Tubule" or "MIT": Microfilaments (actin), Intermediate filaments, microTubules.',
    },
    {
      id: 'extensions',
      title: 'Cell surface extensions: cilia, flagella, microvilli',
      levels: [
        `<p>Some cells have tiny hairs on the outside. In your airway, these hairs (<b>cilia</b>) wave back and forth like a stadium crowd doing "the wave" to sweep dust and germs up and out of your lungs.</p>
<p>Sperm cells have one long tail (a <b>flagellum</b>) that whips around to help them swim. Cells in your gut have lots of tiny bumps (<b>microvilli</b>) that make more space to soak up food.</p>`,
        `<ul>
<li><b>Cilia:</b> short, hairlike projections that move in waves to push fluid or mucus across the cell surface. In the airways, they move mucus (with trapped dust and germs) up toward the throat. In the uterine tubes, they help move the egg.</li>
<li><b>Flagellum:</b> a long whiplike tail that moves the whole cell. In humans, only sperm have one.</li>
<li><b>Microvilli:</b> tiny fingerlike folds of the membrane that <b>increase surface area</b> for absorption. They form the "brush border" in the small intestine and kidney tubules. They do not move on their own.</li>
</ul>`,
        `<ul>
<li><b>Cilia:</b> motile projections with a core of microtubules in a <b>9 + 2</b> arrangement (axoneme), anchored by a basal body. <b>Dynein</b> motor arms make adjacent doublets slide, producing a power stroke and recovery stroke. Found on respiratory epithelium (mucociliary escalator) and uterine tube lining. Most cells also have a single nonmotile <b>primary cilium</b> (9 + 0) that acts as a sensor.</li>
<li><b>Flagella:</b> longer, same 9 + 2 structure; propel the cell. Only sperm in humans.</li>
<li><b>Microvilli:</b> nonmotile extensions of the plasma membrane with an <b>actin</b> core. They increase surface area up to about 20-fold for absorption (intestinal and kidney tubule epithelium).</li>
</ul>
<p>Common exam trap: cilia and flagella contain <b>microtubules</b>; microvilli contain <b>actin microfilaments</b>.</p>`,
        `<p>Clinical links:</p>
<ul>
<li><b>Smoking</b> paralyzes and then destroys airway cilia. Mucus pools, causing the chronic "smoker's cough" and more respiratory infections. Some ciliary function can recover after quitting, which is worth teaching.</li>
<li><b>Primary ciliary dyskinesia</b> (including Kartagener syndrome) causes chronic sinus and lung infections and infertility because cilia and sperm flagella cannot move properly.</li>
<li><b>Cystic fibrosis</b> makes mucus so thick that cilia cannot clear it. Airway clearance (chest physiotherapy, vests, inhaled hypertonic saline) helps.</li>
<li><b>Celiac disease</b> flattens intestinal villi and microvilli, so absorption falls: diarrhea, weight loss, anemia and vitamin deficiencies.</li>
<li>Anesthesia and dry oxygen impair ciliary clearance, one reason post-op patients are coached to <b>cough, deep breathe and use the incentive spirometer</b>.</li>
</ul>`,
        `<p>The motile axoneme is one of the most complex cellular machines, with over 600 proteins: outer and inner dynein arms, radial spokes and the central pair apparatus that coordinate asymmetric bending. Cryo-electron tomography has resolved microtubule inner proteins (MIPs) inside doublets. Primary ciliary dyskinesia is genetically heterogeneous (more than 50 genes, e.g. DNAH5 and DNAI1 in outer dynein arm defects), and situs inversus in about half of patients reflects loss of nodal cilia that generate a leftward flow at the embryonic node to break left-right symmetry.</p>
<p>Primary cilia are signaling compartments: Hedgehog pathway components (Patched, Smoothened, Gli) traffic through the cilium, and the ciliary membrane is a diffusion-isolated domain gated at the transition zone. Defects cause <b>ciliopathies</b>, a multisystem disease family (autosomal dominant and recessive polycystic kidney disease via polycystin-1/2 and fibrocystin, Bardet-Biedl syndrome, nephronophthisis, Joubert syndrome). Microvilli are built from parallel actin bundles crosslinked by villin, fimbrin and espin, tethered to the membrane by myosin-1a, and organized by protocadherin-based intermicrovillar adhesion links; their counterparts in the inner ear, stereocilia, are mechanotransducers whose tip links gate the hair cell channel (TMC1/2).</p>`,
      ],
      remember: 'Cilia and flagella move and have microTubules (9+2). Microvilli just sit there and absorb, built on actin.',
    },
  ],
  flashcards: [
    { front: 'Cytoplasm vs cytosol', back: 'Cytoplasm = everything between membrane and nucleus. Cytosol = just the fluid part.' },
    { front: 'Mitochondria', back: 'Double-membrane organelle (inner folds = cristae) that makes most ATP by aerobic respiration; has its own DNA.' },
    { front: 'Rough ER', back: 'Ribosome-studded membrane sacs that make secretory, membrane and lysosomal proteins.' },
    { front: 'Smooth ER', back: 'Lipid and steroid synthesis, detoxification (liver), Ca2+ storage (muscle sarcoplasmic reticulum).' },
    { front: 'Golgi apparatus', back: 'Modifies, sorts and packages proteins into vesicles (cis face receives, trans face ships).' },
    { front: 'Lysosome', back: 'Membrane sac of acid digestive enzymes; breaks down debris, bacteria and worn-out organelles (autophagy).' },
    { front: 'Peroxisome', back: 'Contains oxidases and catalase; detoxifies alcohol and free radicals, breaks down very long chain fatty acids.' },
    { front: 'Free vs bound ribosomes', back: 'Free: proteins used in cytosol. Bound (on rough ER): proteins for secretion, membranes, lysosomes.' },
    { front: 'Three cytoskeleton fibers (thin to thick)', back: 'Microfilaments (actin), intermediate filaments (e.g. keratin), microtubules (tubulin).' },
    { front: 'Centrosome', back: 'Microtubule organizing center with two centrioles; organizes the mitotic spindle.' },
    { front: 'Cilia vs microvilli core', back: 'Cilia: microtubules (9+2). Microvilli: actin microfilaments.' },
    { front: 'Function of microvilli', back: 'Increase surface area for absorption (brush border of intestine and kidney tubules).' },
    { front: 'Secretory protein pathway', back: 'Rough ER ribosome → ER lumen → transport vesicle → Golgi → secretory vesicle → exocytosis.' },
  ],
};
