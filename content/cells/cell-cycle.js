export default {
  id: 'cell-cycle',
  title: 'Cell Division, Cancer and Differentiation',
  summary: 'The cell cycle, mitosis, what goes wrong in cancer, cell death, and stem cells.',
  objectives: [
    'Describe the phases of the cell cycle and the role of checkpoints.',
    'Describe the events of each stage of mitosis and cytokinesis.',
    'Compare mitosis and meiosis.',
    'Explain how loss of cell cycle control leads to cancer, and define apoptosis.',
    'Explain cell differentiation and types of stem cells.',
  ],
  sections: [
    {
      id: 'interphase',
      title: 'The cell cycle and interphase',
      levels: [
        `<p>Cells grow, and then they split into two. That is how you grow bigger and how a scraped knee heals. This pattern of growing and splitting is called the <b>cell cycle</b>.</p>
<p>Most of the time, the cell is just doing its job and getting ready. That busy "getting ready" time is called <b>interphase</b>. During it, the cell grows, copies its instruction book (DNA), and checks that everything is right before splitting.</p>`,
        `<p>The <b>cell cycle</b> is the series of events from when a cell forms until it divides. It has two main parts:</p>
<ul>
<li><b>Interphase</b> (most of the cycle): the cell grows and does its normal job.
  <ul>
  <li><b>G1</b> (gap 1): the cell grows and makes proteins and organelles.</li>
  <li><b>S</b> (synthesis): the cell <b>copies its DNA</b>.</li>
  <li><b>G2</b> (gap 2): more growth and final preparation for division.</li>
  </ul></li>
<li><b>Mitotic (M) phase:</b> the nucleus divides (<b>mitosis</b>) and then the cytoplasm divides (<b>cytokinesis</b>).</li>
</ul>
<p>Some cells, like many nerve cells, leave the cycle and stop dividing. This resting state is called <b>G0</b>. There are <b>checkpoints</b> where the cell checks for problems, such as damaged DNA, before moving on.</p>`,
        `<p>The <b>cell cycle</b> = <b>interphase</b> (G1, S, G2) + <b>M phase</b> (mitosis + cytokinesis).</p>
<ul>
<li><b>G1:</b> growth, normal metabolism, organelle duplication. Variable length; cells may exit to <b>G0</b> (nondividing: most neurons and cardiac muscle cells; some, like hepatocytes, can re-enter when needed).</li>
<li><b>S:</b> DNA replication; centrosomes also duplicate. Each chromosome now consists of two <b>sister chromatids</b>.</li>
<li><b>G2:</b> synthesis of proteins needed for division; final checks.</li>
</ul>
<p><b>Regulation:</b> the cycle is driven by <b>cyclins</b> and <b>cyclin-dependent kinases (Cdks)</b>. Cyclin levels rise and fall; when bound, they activate Cdks that push the cell to the next phase. <b>Checkpoints</b> stop the cycle if something is wrong:</p>
<ul>
<li><b>G1 checkpoint</b> (most important): Is the cell big enough? Is DNA undamaged? Are growth signals present? If not, the cell enters G0 or repairs.</li>
<li><b>G2 checkpoint:</b> Was DNA fully and correctly replicated?</li>
<li><b>M (spindle) checkpoint:</b> Are all chromosomes attached to the spindle before sister chromatids separate?</li>
</ul>
<p>The protein <b>p53</b> halts the cycle when DNA is damaged and can trigger cell death if repair fails.</p>`,
        `<p>Why cell cycle knowledge matters at the bedside:</p>
<ul>
<li><b>Tissue healing depends on cell type.</b> Epithelium (skin, GI lining) and bone marrow divide constantly and heal or replace quickly. Liver cells sit in G0 but can regenerate. Most <b>neurons and cardiac muscle cells cannot divide</b>, so a stroke or myocardial infarction causes permanent damage replaced by scar tissue. That is why "time is brain" and "time is muscle."</li>
<li><b>Chemotherapy</b> is often <b>cell-cycle specific</b> (e.g. antimetabolites in S phase, vinca alkaloids and taxanes in M phase) or <b>non-specific</b> (e.g. alkylating agents). Giving combinations and repeated cycles hits more cancer cells as they enter vulnerable phases.</li>
<li>Rapidly dividing normal cells get hit too: expect <b>bone marrow suppression</b> (nadir often about 7 to 14 days after treatment), <b>mucositis</b>, <b>nausea and vomiting</b> and <b>hair loss</b>.</li>
</ul>`,
        `<p>Cell cycle commitment in mammals is governed by the <b>restriction point</b> in late G1: mitogen signaling induces cyclin D-CDK4/6, which (with cyclin E-CDK2 positive feedback) hyperphosphorylates Rb, releasing E2F transcription factors to drive S-phase genes. Live-cell CDK2 sensors (Spencer and Meyer) showed a bifurcation at mitotic exit: cells with rising CDK2 activity commit to the next cycle, while CDK2-low cells enter a quiescent state influenced by p21 and mitogen levels inherited from the mother cell. CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) exploit this in HR+ breast cancer.</p>
<p>The DNA damage response uses ATM (double-strand breaks) and ATR (replication stress, single-stranded DNA) to activate CHK2 and CHK1, which inhibit CDC25 phosphatases and stabilize p53 (via phosphorylation that blocks MDM2-mediated degradation). p53 induces p21 (CDK inhibitor), DNA repair genes, and pro-apoptotic PUMA and NOXA. The G2/M transition depends on cyclin B-CDK1 activation by CDC25 overcoming WEE1 inhibition; WEE1 and ATR inhibitors are in clinical development to push p53-deficient tumor cells into lethal mitoses. The spindle assembly checkpoint generates the mitotic checkpoint complex (MAD2, BUBR1, BUB3, CDC20) at unattached kinetochores, inhibiting APC/C until all kinetochores are bioriented.</p>`,
      ],
      remember: 'Interphase order "Go Sally Go!": G1, S, G2, then Mitosis.',
    },
    {
      id: 'mitosis',
      title: 'Mitosis and cytokinesis',
      figure: 'mitosis',
      levels: [
        `<p>When a cell is ready, it splits into two <b>twin</b> cells. This is called <b>mitosis</b>. It happens in steps:</p>
<ol>
<li>The DNA bunches up into little X shapes so it is easy to move.</li>
<li>The X shapes line up in the middle, like kids in a line.</li>
<li>Each X gets pulled apart into two halves, one half to each side.</li>
<li>The cell pinches in the middle, like squeezing a balloon, and becomes two cells.</li>
</ol>
<p>Each new cell gets the exact same instructions as the first one.</p>`,
        `<p><b>Mitosis</b> divides the nucleus so each new cell gets an identical copy of the DNA. It has four stages (remember <b>PMAT</b>):</p>
<ol>
<li><b>Prophase:</b> chromatin coils into visible chromosomes (each an X of two sister chromatids). The nuclear envelope breaks down and the <b>spindle</b> forms.</li>
<li><b>Metaphase:</b> chromosomes line up in the <b>middle</b> of the cell.</li>
<li><b>Anaphase:</b> sister chromatids are pulled <b>apart</b> to opposite ends.</li>
<li><b>Telophase:</b> two new nuclei form at the two ends, and chromosomes uncoil.</li>
</ol>
<p><b>Cytokinesis</b> then pinches the cytoplasm into two. The result is <b>two identical daughter cells</b>, each with 46 chromosomes.</p>`,
        `<p><b>Mitosis</b> produces two genetically identical diploid daughter nuclei. It is used for growth, tissue repair and replacement.</p>
<ul>
<li><b>Prophase:</b> chromatin condenses into chromosomes (two sister chromatids joined at the centromere). Centrosomes move apart and the <b>mitotic spindle</b> of microtubules forms. The nucleolus disappears and the nuclear envelope breaks down (some texts call this last part <b>prometaphase</b>, when spindle microtubules attach to <b>kinetochores</b> on the centromeres).</li>
<li><b>Metaphase:</b> chromosomes align at the <b>metaphase plate</b> (cell equator).</li>
<li><b>Anaphase:</b> centromeres split and sister chromatids separate (now each is a chromosome) and are pulled toward opposite poles as kinetochore microtubules shorten. The shortest phase.</li>
<li><b>Telophase:</b> chromosomes arrive at the poles and decondense; nuclear envelopes and nucleoli re-form; the spindle disassembles.</li>
<li><b>Cytokinesis:</b> usually begins in late anaphase; a <b>contractile ring</b> of actin microfilaments forms a <b>cleavage furrow</b> that pinches the cell in two.</li>
</ul>
<table>
<tr><th></th><th>Mitosis</th><th>Meiosis</th></tr>
<tr><td>Purpose</td><td>Growth, repair</td><td>Make gametes (eggs, sperm)</td></tr>
<tr><td>Divisions</td><td>1</td><td>2</td></tr>
<tr><td>Daughter cells</td><td>2, diploid (46), identical</td><td>4, haploid (23), genetically different</td></tr>
<tr><td>Crossing over</td><td>No</td><td>Yes (prophase I)</td></tr>
</table>`,
        `<ul>
<li><b>Wound healing</b> depends on mitosis of epithelial cells and fibroblasts. Anything that slows cell division or protein synthesis slows healing: <b>malnutrition</b> (especially protein, vitamin C and zinc deficiency), <b>corticosteroids</b>, <b>chemotherapy and radiation</b>, <b>diabetes</b>, poor perfusion, smoking and older age. Assess these risk factors in every surgical and wound patient.</li>
<li><b>Nondisjunction</b> (chromosomes failing to separate in anaphase) during meiosis causes trisomies such as Down syndrome.</li>
<li><b>Hazardous drugs:</b> antineoplastic agents that disrupt mitosis can harm healthy staff. Follow safe-handling precautions (chemo gloves, gowns, closed-system transfer devices, proper disposal), and patients' body fluids may be hazardous for about 48 hours after treatment.</li>
</ul>`,
        `<p>Chromosome segregation fidelity depends on kinetochore biorientation and tension sensing. Aurora B kinase at the inner centromere destabilizes incorrect (e.g. syntelic or merotelic) attachments by phosphorylating the Ndc80 complex; correct amphitelic attachments under tension pull Ndc80 away from Aurora B. Once all kinetochores are attached, the spindle assembly checkpoint is silenced, APC/C<sup>Cdc20</sup> ubiquitinates securin and cyclin B, and liberated separase cleaves the cohesin subunit Rad21 (Scc1), triggering anaphase. Centromeric cohesin is protected until then by shugoshin-PP2A (and in meiosis I, through anaphase I, enabling the reductional division).</p>
<p>Merotelic attachments evade the checkpoint and are a major source of lagging chromosomes and aneuploidy in tumors; lagging chromosomes can form micronuclei whose envelope ruptures, causing chromothripsis and activating cGAS-STING. Maternal age-related aneuploidy arises largely from age-dependent loss of cohesin in oocytes arrested in prophase I for decades, as cohesin is not efficiently replenished. Cytokinesis requires RhoA activation at the equatorial cortex by the centralspindlin complex and Ect2, driving formin-nucleated actin and myosin II contractility, with ESCRT-III mediating final abscission.</p>`,
      ],
      remember: 'PMAT: Prophase (Prepare), Metaphase (Middle), Anaphase (Apart), Telophase (Two nuclei).',
    },
    {
      id: 'cancer-apoptosis',
      title: 'Cancer and cell death',
      levels: [
        `<p>Normally, cells follow the rules: they only split when the body needs new cells, and they stop when there are enough.</p>
<p>Sometimes a cell breaks the rules and keeps splitting and splitting when it should not. That pile of extra cells is called a <b>tumor</b>. When the rule-breaking cells can spread to other parts of the body, it is called <b>cancer</b>.</p>
<p>Cells also have a "self-destruct" button for when they are old or broken. Pressing it is a normal, tidy way to clean up, and it helps keep you healthy.</p>`,
        `<p><b>Cancer</b> happens when cells divide out of control because mutations break the normal checks on the cell cycle.</p>
<ul>
<li><b>Oncogenes</b> are like a stuck <b>gas pedal</b>: mutated genes that push cells to divide too much.</li>
<li><b>Tumor suppressor genes</b> are like the <b>brakes</b>: genes such as <b>p53</b> that normally stop division. If both copies are broken, the brakes fail.</li>
</ul>
<p>A <b>benign</b> tumor stays in one place. A <b>malignant</b> tumor (cancer) invades nearby tissue and can spread through blood or lymph to other places (<b>metastasis</b>).</p>
<p><b>Apoptosis</b> is programmed cell death: a tidy, planned self-destruct. It removes damaged, old or unneeded cells, such as the webbing between fingers before birth. <b>Necrosis</b> is messy, unplanned cell death from injury, which causes inflammation.</p>`,
        `<p><b>Cancer</b> is uncontrolled cell proliferation resulting from accumulated mutations that disable cell cycle controls.</p>
<ul>
<li><b>Proto-oncogenes</b> normally promote division (growth factors, receptors, signaling proteins). Mutated, they become <b>oncogenes</b> that are always "on" (e.g. RAS, HER2). Usually one mutated copy is enough (gain of function).</li>
<li><b>Tumor suppressor genes</b> normally inhibit division or trigger apoptosis (e.g. <b>p53</b>, <b>RB</b>, <b>BRCA1/2</b>). Both copies usually must be lost (loss of function).</li>
<li>Cancer usually requires <b>several mutations</b> over time, which is why risk rises with age and carcinogen exposure.</li>
</ul>
<table>
<tr><th>Benign</th><th>Malignant</th></tr>
<tr><td>Slow growth, encapsulated, well differentiated, does not invade or metastasize</td><td>Rapid growth, invasive, poorly differentiated (anaplasia), can <b>metastasize</b> via blood or lymph</td></tr>
</table>
<p><b>Apoptosis</b> (programmed cell death): an orderly, energy-requiring process where enzymes (caspases) dismantle the cell, which shrinks and fragments into membrane-bound pieces that phagocytes engulf without inflammation. <b>Necrosis</b>: uncontrolled death from injury (ischemia, toxins); the cell swells and ruptures, releasing contents and causing <b>inflammation</b>.</p>`,
        `<p>Nursing priorities connected to this content:</p>
<ul>
<li><b>Cancer warning signs</b> ("CAUTION"): Change in bowel or bladder habits, A sore that does not heal, Unusual bleeding or discharge, Thickening or lump, Indigestion or difficulty swallowing, Obvious change in a wart or mole, Nagging cough or hoarseness.</li>
<li><b>Screening and prevention:</b> know your current guidelines (they change) for colorectal, breast, cervical (HPV vaccination prevents many cervical cancers) and lung cancer (low-dose CT for eligible smokers).</li>
<li><b>Necrosis</b> appears in wound care as black or brown <b>eschar</b> and yellow <b>slough</b>, which delay healing and may need debridement. Dead tissue from ischemia (e.g. MI) releases cell contents like <b>troponin</b>, which is how we diagnose heart attacks.</li>
<li><b>Tumor lysis syndrome:</b> when chemo kills many cancer cells quickly, released contents cause <b>hyperkalemia, hyperphosphatemia, hypocalcemia and hyperuricemia</b>, risking kidney failure and dysrhythmias. Prevent with aggressive hydration and allopurinol or rasburicase; monitor labs and urine output.</li>
</ul>`,
        `<p>Hanahan and Weinberg's hallmarks of cancer (updated 2022) include sustained proliferative signaling, evading growth suppressors, resisting cell death, replicative immortality, angiogenesis, invasion and metastasis, deregulated cellular energetics (Warburg effect), immune evasion, plus enabling characteristics (genome instability, tumor-promoting inflammation) and newer candidates (phenotypic plasticity, non-mutational epigenetic reprogramming, polymorphic microbiomes, senescent cells). Knudson's two-hit hypothesis, derived from retinoblastoma epidemiology, explains why germline tumor suppressor carriers (RB1, TP53 in Li-Fraumeni, BRCA1/2) develop early, multifocal cancers. Normal tissues also harbor large clones with driver mutations (e.g. NOTCH1 in esophagus, clonal hematopoiesis with DNMT3A and TET2), so mutation is necessary but not sufficient.</p>
<p>Apoptosis proceeds via the intrinsic pathway (BCL-2 family balance: BAX/BAK pore formation in the outer mitochondrial membrane, cytochrome c release, apoptosome formation with APAF1 and caspase-9) or extrinsic pathway (Fas or TNF-family death receptors, FADD, caspase-8), converging on executioner caspases-3 and -7. The BCL-2 inhibitor <b>venetoclax</b> exploits this in CLL and AML. Regulated necrotic forms are now recognized: necroptosis (RIPK1, RIPK3, MLKL), pyroptosis (inflammasome, caspase-1, gasdermin D pores), and ferroptosis (iron-dependent lipid peroxidation controlled by GPX4), each with distinct immunological consequences.</p>`,
      ],
      clinical: `<p><b>Neutropenic precautions</b> during chemotherapy: frequent hand hygiene, avoid sick visitors, no fresh flowers or standing water, and report a temperature of about 100.4 °F (38 °C) or higher right away. Fever in a neutropenic patient is an emergency.</p>`,
      remember: 'Oncogene = stuck gas pedal. Tumor suppressor = broken brakes. Apoptosis = tidy self-destruct; necrosis = messy explosion with inflammation.',
    },
    {
      id: 'differentiation',
      title: 'Stem cells and differentiation',
      levels: [
        `<p>You started as just <b>one cell</b>! That cell split again and again. Then the cells started to become different kinds: some became skin, some became heart, and some became brain. Becoming a special kind of cell is called <b>differentiation</b>.</p>
<p><b>Stem cells</b> are like blank, uncolored cells that can still become many different things. You still have some, and they help your body fix itself and make new blood every day.</p>`,
        `<p>Every cell in your body has the same DNA, yet a nerve cell and a skin cell look and act completely differently. That is because each cell type <b>turns on</b> only certain genes and keeps others off. The process of a cell becoming specialized is called <b>differentiation</b>.</p>
<p><b>Stem cells</b> are unspecialized cells that can divide and make more stem cells, and can also become specialized cells.</p>
<ul>
<li><b>Totipotent:</b> can become any cell, including the placenta (the fertilized egg).</li>
<li><b>Pluripotent:</b> can become any body cell (early embryo cells).</li>
<li><b>Multipotent:</b> can become a few related types (e.g. bone marrow stem cells make all blood cells).</li>
</ul>`,
        `<p><b>Differentiation</b> is the process by which unspecialized cells become specialized in structure and function by <b>selective gene expression</b>: all somatic cells have the same genome, but different genes are transcribed (regulated by transcription factors and chromatin packing).</p>
<p><b>Stem cells</b> are capable of <b>self-renewal</b> (dividing to make more stem cells) and <b>differentiation</b>. Classification by <b>potency</b>:</p>
<table>
<tr><th>Potency</th><th>Can become</th><th>Example</th></tr>
<tr><td><b>Totipotent</b></td><td>Every cell type including extraembryonic tissue (placenta)</td><td>Zygote and very early (morula) cells</td></tr>
<tr><td><b>Pluripotent</b></td><td>Any cell of the three germ layers (ectoderm, mesoderm, endoderm)</td><td>Embryonic stem cells (inner cell mass); induced pluripotent stem cells</td></tr>
<tr><td><b>Multipotent</b></td><td>Several cell types within one lineage</td><td>Hematopoietic stem cells (all blood cells), mesenchymal stem cells</td></tr>
<tr><td><b>Unipotent</b></td><td>One cell type</td><td>Some epidermal and muscle satellite cells</td></tr>
</table>
<p>Adult tissues retain <b>adult (somatic) stem cells</b> in niches (bone marrow, skin basal layer, intestinal crypts) for renewal and repair.</p>`,
        `<ul>
<li><b>Hematopoietic stem cell transplant</b> (bone marrow or peripheral blood stem cell transplant) treats leukemia, lymphoma and other blood disorders. Patients have extremely low counts before engraftment and need strict infection prevention. Donor cells attacking the recipient is <b>graft-versus-host disease</b> (skin rash, diarrhea, liver problems).</li>
<li><b>Cord blood banking</b> collects stem cells from the umbilical cord at birth; families may ask nurses about it.</li>
<li><b>Growth factors</b> stimulate stem cells: filgrastim (G-CSF) raises neutrophils after chemotherapy (may cause bone pain); erythropoietin-stimulating agents raise RBCs in kidney disease (monitor hemoglobin and blood pressure).</li>
</ul>`,
        `<p>Waddington's landscape metaphor has been formalized by single-cell lineage tracing and transcriptomics, which show differentiation as trajectories through high-dimensional state space with attractor states stabilized by gene regulatory network feedback and chromatin. Pioneer transcription factors (FOXA, SOX2, OCT4) can bind nucleosomal DNA and open closed chromatin. Yamanaka and Takahashi (2006) showed that OCT4, SOX2, KLF4 and c-MYC reprogram fibroblasts to induced pluripotent stem cells (Nobel 2012, shared with Gurdon for nuclear transfer), and direct lineage conversion (e.g. fibroblasts to neurons with ASCL1, BRN2, MYT1L) bypasses pluripotency.</p>
<p>Clinical translation is advancing: autologous iPSC-derived dopaminergic neurons for Parkinson disease and stem cell-derived islet cells (e.g. zimislecel) for type 1 diabetes have entered clinical trials with encouraging early results, while challenges include tumorigenicity from residual pluripotent cells, immunogenicity (approaches include HLA-edited hypoimmune lines), and functional maturation. Partial reprogramming with transient OSK expression can reverse some epigenetic aging markers in mice, an active and debated area in aging research. Stem cell niche signaling (Wnt and R-spondin in intestinal crypts, the basis for organoid culture by Clevers' group; CXCL12 and SCF in bone marrow) maintains self-renewal and is hijacked by cancer stem cell populations.</p>`,
      ],
      remember: 'Potency goes down like a staircase: Toti (total) > Pluri (plural, many) > Multi (several) > Uni (one).',
    },
  ],
  flashcards: [
    { front: 'Phases of the cell cycle', back: 'Interphase (G1, S, G2) and M phase (mitosis + cytokinesis).' },
    { front: 'What happens in S phase?', back: 'DNA replication (and centrosome duplication).' },
    { front: 'G0', back: 'Nondividing resting state outside the cycle (e.g. most neurons, cardiac muscle).' },
    { front: 'Cyclins and Cdks', back: 'Regulatory proteins: cyclins activate cyclin-dependent kinases that drive the cell through the cycle.' },
    { front: 'Three cell cycle checkpoints', back: 'G1 (most important), G2, and M (spindle) checkpoint.' },
    { front: 'Role of p53', back: 'Tumor suppressor: halts the cell cycle for DNA repair or triggers apoptosis. "Guardian of the genome."' },
    { front: 'Stages of mitosis', back: 'Prophase, metaphase, anaphase, telophase (PMAT), then cytokinesis.' },
    { front: 'Metaphase', back: 'Chromosomes line up at the metaphase plate (cell equator).' },
    { front: 'Anaphase', back: 'Sister chromatids separate and move to opposite poles.' },
    { front: 'Cytokinesis', back: 'Division of the cytoplasm by a contractile ring of actin forming a cleavage furrow.' },
    { front: 'Mitosis vs meiosis outcome', back: 'Mitosis: 2 identical diploid cells. Meiosis: 4 genetically different haploid gametes.' },
    { front: 'Oncogene vs tumor suppressor gene', back: 'Oncogene: mutated proto-oncogene stuck "on" (gas pedal). Tumor suppressor: brakes lost when both copies mutated (e.g. p53, RB).' },
    { front: 'Benign vs malignant', back: 'Benign: localized, encapsulated, no metastasis. Malignant: invasive, can metastasize.' },
    { front: 'Apoptosis vs necrosis', back: 'Apoptosis: programmed, orderly, no inflammation. Necrosis: injury-induced, cell swells and bursts, causes inflammation.' },
    { front: 'Differentiation', back: 'Cells become specialized by expressing different genes, though all share the same DNA.' },
    { front: 'Stem cell potency (most to least)', back: 'Totipotent > pluripotent > multipotent > unipotent.' },
    { front: 'Example of multipotent stem cell', back: 'Hematopoietic stem cells in red bone marrow (make all blood cells).' },
    { front: 'Tumor lysis syndrome labs', back: 'High K+, high phosphate, low calcium, high uric acid.' },
  ],
};
