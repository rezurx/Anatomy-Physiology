export default {
  id: 'membrane',
  title: 'Cells and the Plasma Membrane',
  summary: 'What a cell is, and how its outer membrane is built and what it does.',
  objectives: [
    'State the cell theory and place the cell in the levels of organization.',
    'Describe the fluid mosaic model of the plasma membrane.',
    'Explain why phospholipids form a bilayer.',
    'List the functions of membrane proteins and the glycocalyx.',
  ],
  sections: [
    {
      id: 'what-is-a-cell',
      title: 'What is a cell?',
      levels: [
        `<p>Your body is made of tiny building blocks called <b>cells</b>. They are so small you need a microscope to see them. You have trillions of them!</p>
<p>Think of each cell like a tiny room in a giant house. Every room has walls, a control center, and little machines that keep it working. Different rooms do different jobs: some help you move, some help you think, and some carry air around your body.</p>`,
        `<p>The <b>cell</b> is the smallest unit that is alive. The <b>cell theory</b> says that all living things are made of cells, cells are the basic unit of life, and new cells only come from existing cells.</p>
<p>Your body is organized in levels: chemicals make up <b>cells</b>, similar cells make <b>tissues</b>, tissues make <b>organs</b>, organs work together as <b>organ systems</b>, and all the systems together make the <b>organism</b> (you). Most human cells have three main parts: the <b>plasma membrane</b> (outer boundary), the <b>cytoplasm</b> (everything inside), and the <b>nucleus</b> (which holds DNA).</p>`,
        `<p>The <b>cell</b> is the basic structural and functional unit of life, and the cellular level sits between the chemical and tissue levels of organization. The <b>cell theory</b> states: (1) all organisms are composed of cells, (2) the cell is the smallest unit of life, and (3) cells arise only from preexisting cells.</p>
<p>The adult body contains roughly 30 trillion human cells of about 200 types. A generalized human cell has three regions: the <b>plasma membrane</b>, the <b>cytoplasm</b> (cytosol plus organelles and inclusions), and the <b>nucleus</b>. Cell shape reflects function: flat squamous cells line surfaces for diffusion, long neurons carry signals, and biconcave red blood cells maximize surface area for gas exchange. Mature red blood cells are the notable human cell with no nucleus.</p>`,
        `<p>For nursing, think of disease as "cells not doing their job." Nearly every condition you will treat starts at the cellular level: a cell that is starved of oxygen (ischemia), poisoned, infected, or dividing out of control.</p>
<p>The body holds about 30 trillion human cells. The way they are organized (cell, tissue, organ, system) is the same way you will assess a patient: a lab value like potassium tells you about cell membranes, a wound tells you about tissues, and vital signs tell you about systems. Remember that mature <b>red blood cells have no nucleus or mitochondria</b>, which is why they cannot repair themselves and live only about 120 days, and why they rely on glycolysis for energy.</p>`,
        `<p>Current estimates (Sender, Fuchs and Milo, 2016) put a 70 kg reference adult at about 3.0 x 10<sup>13</sup> human cells, of which about 84% are red blood cells by number, plus a similar order of bacterial cells. By mass, muscle and adipocytes dominate. The classical "about 200 cell types" undercounts what single-cell transcriptomics now resolves (the Human Cell Atlas catalogs many hundreds of transcriptionally distinct states), which raises the conceptual question of whether "cell type" is a discrete category or a region in a continuous state space.</p>
<p>Cell theory (Schleiden, Schwann, and Virchow's <i>omnis cellula e cellula</i>) holds well but has instructive edge cases: syncytia such as skeletal muscle fibers and the syncytiotrophoblast, which form by fusion and contain many nuclei; anucleate erythrocytes and platelets; and the endosymbiotic origin of mitochondria, which retain their own genome and divide by fission independently of the cell cycle.</p>`,
      ],
      remember: 'Cell theory in 3 words: all, smallest, from. All life is cells, cells are the smallest living unit, cells come from cells.',
    },
    {
      id: 'membrane-structure',
      title: 'The plasma membrane: structure',
      figure: 'membrane',
      levels: [
        `<p>Every cell has a soft, thin skin around it called the <b>membrane</b>. It is like a soap bubble that keeps the inside of the cell in and the outside out.</p>
<p>The membrane is made of tiny pieces that each have a "head" that likes water and two "tails" that hate water. They line up in two rows with their tails hiding in the middle, away from the water, like a sandwich where the bread is the heads and the filling is the tails.</p>`,
        `<p>The <b>plasma membrane</b> is the outer boundary of the cell. It is made mostly of <b>phospholipids</b>. Each phospholipid has a <b>hydrophilic</b> ("water-loving") head and two <b>hydrophobic</b> ("water-fearing") tails.</p>
<p>Because there is water both inside and outside the cell, the phospholipids form a <b>double layer</b> (bilayer): heads face the water on both sides, and tails face each other in the middle. Proteins float in this layer, and <b>cholesterol</b> is tucked between the tails. Scientists call this the <b>fluid mosaic model</b> because the parts can move around (fluid) and it is made of many different pieces (mosaic).</p>`,
        `<p>The plasma membrane follows the <b>fluid mosaic model</b>: a <b>phospholipid bilayer</b> (about 7 to 10 nm thick) in which proteins are embedded or attached. Phospholipids are <b>amphipathic</b>: a polar, hydrophilic phosphate head and two nonpolar, hydrophobic fatty acid tails. In water they spontaneously form a bilayer with heads facing the extracellular fluid and cytosol and tails forming the hydrophobic core.</p>
<ul>
<li><b>Cholesterol</b> wedges between phospholipids and stabilizes membrane fluidity (less fluid when warm, prevents stiffening when cold).</li>
<li><b>Integral proteins</b> are embedded in the bilayer; <b>transmembrane proteins</b> span it completely (channels, carriers, receptors).</li>
<li><b>Peripheral proteins</b> attach loosely to the inner or outer surface (enzymes, links to the cytoskeleton).</li>
<li><b>Glycolipids</b> and <b>glycoproteins</b> carry carbohydrate chains on the outer surface, forming the <b>glycocalyx</b> ("sugar coat").</li>
</ul>
<p>The hydrophobic core is the reason the membrane is <b>selectively permeable</b>: small nonpolar molecules (O<sub>2</sub>, CO<sub>2</sub>, lipids, steroid hormones) pass easily, while ions and large polar molecules need protein help.</p>`,
        `<p>Clinically, the lipid bilayer explains a lot of drug behavior. <b>Lipid-soluble</b> drugs and gases cross membranes easily: that is why anesthetic gases, steroid hormones, and drugs like benzodiazepines reach the brain quickly. Charged or highly polar drugs cross poorly and often need to be given IV or need a transporter.</p>
<p>Structure review you must know for exams: phospholipid bilayer (hydrophilic heads out, hydrophobic tails in), cholesterol for fluidity, integral and peripheral proteins, and the glycocalyx. The glycocalyx is the cell's "ID badge": the <b>ABO blood group antigens</b> are carbohydrate chains on red cell glycolipids and glycoproteins, which is why a transfusion mismatch triggers an immune attack. Damage to membranes (burns, crush injuries, hemolysis) releases intracellular contents such as <b>potassium</b> into the blood, so watch for hyperkalemia.</p>`,
        `<p>The fluid mosaic model (Singer and Nicolson, 1972) has been refined considerably. Membranes are not homogeneous two-dimensional fluids: lateral heterogeneity arises from cholesterol and sphingolipid-enriched nanodomains ("lipid rafts," now typically described as transient, 10 to 200 nm, ordered domains), cortical actin "fences" with transmembrane "pickets" that compartmentalize diffusion (Kusumi's hop-diffusion model), and protein crowding, with proteins occupying perhaps 20 to 30% of membrane area.</p>
<p>The bilayer is also <b>asymmetric</b>: phosphatidylserine (PS) and phosphatidylethanolamine are enriched on the cytosolic leaflet by ATP-dependent flippases, while phosphatidylcholine and sphingomyelin dominate the outer leaflet. Loss of asymmetry via scramblases (e.g. TMEM16F) exposes PS, which is an "eat me" signal for phagocytes during apoptosis and a procoagulant surface on activated platelets (relevant in Scott syndrome). Membrane curvature, lipid packing defects, and hydrophobic mismatch with transmembrane helices regulate protein sorting and function, and the bilayer's lateral pressure profile can gate mechanosensitive channels such as Piezo1/2.</p>`,
      ],
      remember: 'Heads love water, tails hate it. "Phospho-LIPID: the lipid tails hide inside."',
    },
    {
      id: 'membrane-functions',
      title: 'What the membrane does',
      levels: [
        `<p>The membrane is like a <b>security guard</b> at the door of the cell. It lets good things in, like food and water, and keeps bad things out. It also lets trash leave.</p>
<p>The membrane has little <b>doors</b> (made of protein) for special things to go through, and little <b>name tags</b> on the outside so cells can tell who is a friend.</p>`,
        `<p>The membrane has several jobs:</p>
<ul>
<li><b>Barrier:</b> separates the inside of the cell from the outside.</li>
<li><b>Selective permeability:</b> controls what goes in and out.</li>
<li><b>Communication:</b> <b>receptor</b> proteins catch signals like hormones.</li>
<li><b>Identification:</b> sugar chains on the outside act like name tags so the immune system can recognize your own cells.</li>
<li><b>Connections:</b> proteins help cells stick to each other.</li>
</ul>`,
        `<p>Functions of the plasma membrane and its proteins (a common exam list):</p>
<ul>
<li><b>Transport:</b> channels and carriers move specific solutes; pumps use ATP.</li>
<li><b>Receptors for signal transduction:</b> a ligand (hormone, neurotransmitter) binds and triggers a change inside the cell.</li>
<li><b>Enzymatic activity:</b> some membrane proteins catalyze reactions at the surface.</li>
<li><b>Cell-cell recognition:</b> the <b>glycocalyx</b> lets cells (including immune cells) distinguish self from non-self.</li>
<li><b>Intercellular joining:</b> proteins form <b>cell junctions</b> (tight junctions, desmosomes, gap junctions; covered in Tissues).</li>
<li><b>Attachment</b> to the cytoskeleton and extracellular matrix to maintain shape.</li>
</ul>
<p>The membrane also maintains a <b>membrane potential</b>: a voltage across it (inside negative, about -70 mV in many cells) created by unequal ion distribution. This is the basis for nerve and muscle signaling.</p>`,
        `<p>Many medications act on membrane proteins, so this list is really a pharmacology preview:</p>
<ul>
<li><b>Receptors:</b> beta blockers (metoprolol) block beta-adrenergic receptors; insulin works through the insulin receptor.</li>
<li><b>Channels:</b> calcium channel blockers (amlodipine, diltiazem) lower blood pressure; lidocaine blocks sodium channels.</li>
<li><b>Pumps and transporters:</b> digoxin inhibits the Na+/K+ pump; proton pump inhibitors (omeprazole) block the stomach's H+/K+ pump; SSRIs block the serotonin transporter.</li>
<li><b>Recognition:</b> the glycocalyx and membrane proteins (like HLA/MHC) are what make blood typing and organ matching necessary.</li>
</ul>
<p>The resting membrane potential depends heavily on <b>potassium</b>. That is why abnormal serum K+ (normal about 3.5 to 5.0 mEq/L) is dangerous: it changes how excitable heart and muscle cells are and can cause fatal dysrhythmias.</p>`,
        `<p>Membrane proteins make up roughly a quarter of human protein-coding genes and are the targets of a majority of approved drugs, with G protein-coupled receptors (about 800 human GPCRs) alone the target of roughly a third. Functional classes overlap: many transporters have channel-like states, some receptors are ion channels (ligand-gated nicotinic and GABA<sub>A</sub> receptors), and some are enzymes (receptor tyrosine kinases, receptor guanylyl cyclases).</p>
<p>The resting potential is well approximated by the Goldman-Hodgkin-Katz equation, dominated by the high resting K+ permeability (K2P "leak" channels and Kir channels), so E<sub>m</sub> sits near but above E<sub>K</sub> (about -90 mV). The Na+/K+-ATPase contributes a small direct electrogenic component (a few mV) but mainly maintains the gradients over time. Hyperkalemia depolarizes cells by reducing the K+ gradient, which paradoxically reduces excitability through sodium channel inactivation, explaining peaked T waves progressing to widened QRS and sine-wave rhythms.</p>`,
      ],
      clinical: `<p><b>Hyperkalemia and cell damage.</b> Tissue injury (crush injuries, burns, rhabdomyolysis, hemolyzed blood samples) spills intracellular K+ into the blood. A hemolyzed lab sample can show a falsely high potassium, so a surprising result is often redrawn before treatment.</p>`,
      remember: 'Membrane protein jobs, "TREC-JA": Transport, Receptors, Enzymes, Cell recognition, Joining, Attachment.',
    },
  ],
  flashcards: [
    { front: 'Cell theory (3 parts)', back: 'All living things are made of cells; the cell is the smallest unit of life; cells come only from preexisting cells.' },
    { front: 'Three main parts of a human cell', back: 'Plasma membrane, cytoplasm, nucleus.' },
    { front: 'Fluid mosaic model', back: 'The membrane is a fluid phospholipid bilayer with a "mosaic" of proteins, cholesterol and carbohydrates that can move laterally.' },
    { front: 'Amphipathic', back: 'A molecule with both a hydrophilic (polar) part and a hydrophobic (nonpolar) part, like a phospholipid.' },
    { front: 'Role of cholesterol in the membrane', back: 'Stabilizes membrane fluidity across temperatures.' },
    { front: 'Integral vs peripheral protein', back: 'Integral: embedded in the bilayer (transmembrane ones span it). Peripheral: loosely attached to one surface.' },
    { front: 'Glycocalyx', back: 'The carbohydrate "sugar coat" on the outer cell surface from glycolipids and glycoproteins; used for cell recognition (e.g. ABO antigens).' },
    { front: 'Selectively permeable', back: 'The membrane lets some substances cross freely (small nonpolar ones) and restricts others (ions, large polar molecules).' },
    { front: 'Typical resting membrane potential', back: 'About -70 mV (inside negative), mainly set by K+ leak.' },
    { front: 'Normal serum potassium', back: 'About 3.5 to 5.0 mEq/L.' },
  ],
};
