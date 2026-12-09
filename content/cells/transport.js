export default {
  id: 'transport',
  title: 'Membrane Transport',
  summary: 'How things get into and out of cells: diffusion, osmosis, pumps and vesicles.',
  objectives: [
    'Compare passive and active transport.',
    'Explain diffusion, facilitated diffusion and osmosis, and the factors that affect them.',
    'Predict what happens to a cell in isotonic, hypotonic and hypertonic solutions.',
    'Describe the sodium-potassium pump and secondary active transport.',
    'Describe endocytosis, exocytosis, phagocytosis and receptor-mediated endocytosis.',
  ],
  sections: [
    {
      id: 'diffusion',
      title: 'Passive transport: diffusion',
      levels: [
        `<p>Imagine you spray perfume in one corner of a room. After a while, you can smell it everywhere. The perfume spread out all by itself from where there was a lot to where there was a little. That is called <b>diffusion</b>.</p>
<p>Cells use diffusion all the time. It is free: the cell does not have to spend any energy. Things just drift from crowded places to less crowded places.</p>`,
        `<p><b>Passive transport</b> moves substances without the cell using energy. The main type is <b>diffusion</b>: molecules move from an area of <b>high concentration</b> to an area of <b>low concentration</b>. We say they move "down" their <b>concentration gradient</b>, like a ball rolling downhill. It continues until things are evenly spread out (<b>equilibrium</b>).</p>
<ul>
<li><b>Simple diffusion:</b> small, nonpolar molecules like oxygen and carbon dioxide slip right through the lipid layer.</li>
<li><b>Facilitated diffusion:</b> molecules that cannot get through the lipids (like glucose or ions) use a protein <b>channel</b> or <b>carrier</b> to cross. Still downhill, still no energy.</li>
</ul>`,
        `<p><b>Passive transport</b> requires no cellular ATP; solutes move <b>down their concentration (or electrochemical) gradient</b> using their own kinetic energy.</p>
<ul>
<li><b>Simple diffusion</b> through the bilayer: small nonpolar or lipid-soluble substances (O<sub>2</sub>, CO<sub>2</sub>, fatty acids, steroids, alcohol).</li>
<li><b>Facilitated diffusion</b> via membrane proteins:
  <ul>
  <li><b>Channel-mediated:</b> water-filled pores for specific ions (e.g. K+ leak channels). Some are always open (leak) and some are <b>gated</b> (voltage-, ligand- or mechanically gated).</li>
  <li><b>Carrier-mediated:</b> the protein binds the solute and changes shape (e.g. GLUT transporters for glucose). Carriers show <b>specificity</b> and <b>saturation</b>: once all carriers are busy, the rate cannot increase (transport maximum).</li>
  </ul></li>
</ul>
<p><b>Factors that increase the diffusion rate:</b> steeper concentration gradient, higher temperature, smaller molecular size, greater membrane surface area, thinner membrane (shorter distance), and greater lipid solubility (for simple diffusion).</p>`,
        `<p>Diffusion is how oxygen gets from the alveoli into the blood and from capillaries into tissues. Any condition that <b>thickens the membrane</b> or <b>reduces surface area</b> slows it: pulmonary edema and pulmonary fibrosis increase diffusion distance, and emphysema destroys alveolar surface area. All three lead to hypoxemia. A patient's SpO<sub>2</sub> improving with supplemental oxygen reflects a steeper gradient.</p>
<p>Facilitated diffusion matters for glucose. In skeletal muscle and fat, the carrier <b>GLUT4</b> only moves to the membrane when <b>insulin</b> is present. In diabetes, glucose stays in the blood because these carriers are not inserted (type 1: no insulin; type 2: insulin resistance). Exercise also moves GLUT4 to the membrane independently of insulin, which is part of why activity lowers blood glucose, and why a diabetic patient may need a snack or insulin adjustment around exercise.</p>`,
        `<p>Net flux by simple diffusion follows Fick's first law, J = -D (dC/dx), and for a membrane J = P (C<sub>out</sub> - C<sub>in</sub>), where permeability P = (K D)/Δx incorporates the partition coefficient K. The Meyer-Overton correlation (permeability tracks oil-water partitioning) holds broadly for small solutes; deviations for very small polar molecules such as water and urea reflect transient defects in the bilayer and, physiologically, dedicated channels. Diffusion time scales with distance squared (t ≈ x²/2D), which is why diffusion is fast over micrometers but useless over centimeters, and why body plans evolved convective transport and thin exchange barriers (the alveolar-capillary barrier is about 0.2 to 0.6 µm).</p>
<p>Carrier-mediated flux shows Michaelis-Menten kinetics (J = J<sub>max</sub>[S]/(K<sub>m</sub>+[S])). GLUT isoforms illustrate tuning: GLUT1 (low K<sub>m</sub>, about 1 to 3 mM) supplies basal uptake in erythrocytes and the blood-brain barrier; GLUT2 (high K<sub>m</sub>, about 15 to 20 mM) in hepatocytes and beta cells lets uptake scale with glycemia, effectively acting as a glucose sensor; and GLUT4 is regulated by insulin-stimulated exocytic translocation from GSV storage vesicles via the PI3K/Akt/AS160-Rab pathway. Channels, by contrast, are not saturated at physiological concentrations and approach diffusion-limited conduction rates of 10<sup>6</sup> to 10<sup>8</sup> ions per second.</p>`,
      ],
      remember: 'Passive = "downhill, no ATP". Simple diffusion goes through the lipids; facilitated diffusion uses a protein door.',
    },
    {
      id: 'osmosis',
      title: 'Osmosis and tonicity',
      figure: 'tonicity',
      levels: [
        `<p><b>Osmosis</b> is when <b>water</b> moves through the cell's skin. Water likes to go where there is more "stuff" (like salt or sugar) dissolved in it, to even things out.</p>
<p>If you put a cell in very salty water, water leaves the cell and it <b>shrinks</b> like a raisin. If you put a cell in plain water, water rushes in and it <b>swells</b> like a balloon, and it might even pop! If the water outside is "just right," the cell stays the same. That is why the water in an IV bag at the hospital is made "just right" for your cells.</p>`,
        `<p><b>Osmosis</b> is the diffusion of <b>water</b> across a selectively permeable membrane. Water moves toward the side with <b>more solute</b> (less water). Water crosses through the bilayer and through water channels called <b>aquaporins</b>.</p>
<p><b>Tonicity</b> describes how a solution affects a cell's size:</p>
<ul>
<li><b>Isotonic:</b> same solute concentration as inside the cell. No net water movement. The cell stays normal.</li>
<li><b>Hypotonic:</b> lower solute outside. Water moves <b>into</b> the cell, which swells and may burst (for red blood cells, bursting is called <b>hemolysis</b>).</li>
<li><b>Hypertonic:</b> higher solute outside. Water moves <b>out of</b> the cell, which shrinks (<b>crenation</b>).</li>
</ul>
<p>Trick: "hypO" sounds like "O" for swelling into a round shape, and "hypER" makes cells sh<b>R</b>ink.</p>`,
        `<p><b>Osmosis</b> is the net diffusion of water across a selectively permeable membrane from a region of lower solute concentration (higher water concentration) to higher solute concentration, through the lipid bilayer and <b>aquaporins</b>. <b>Osmolarity</b> is the total concentration of solute particles (mOsm/L); normal body fluid osmolality is about 280 to 300 mOsm/kg. <b>Osmotic pressure</b> is the pressure needed to stop osmosis; the more nonpenetrating solute, the higher it is.</p>
<p><b>Tonicity</b> is the ability of a solution to change a cell's volume by changing its water content. It depends only on <b>nonpenetrating</b> solutes (those that cannot cross the membrane, such as Na+ in practice).</p>
<table>
<tr><th>Solution</th><th>Compared to cell</th><th>Net water flow</th><th>Effect on RBC</th></tr>
<tr><td>Isotonic</td><td>Same nonpenetrating solute</td><td>None</td><td>Normal</td></tr>
<tr><td>Hypotonic</td><td>Less solute outside</td><td>Into cell</td><td>Swells, may lyse (hemolysis)</td></tr>
<tr><td>Hypertonic</td><td>More solute outside</td><td>Out of cell</td><td>Shrinks (crenation)</td></tr>
</table>
<p>Watch the wording on exams: "hypo-" and "hyper-" always describe the <b>solution</b> relative to the cell, and water always moves toward the higher solute concentration.</p>`,
        `<p>Tonicity is the basis of IV fluid selection. Know these:</p>
<table>
<tr><th>Type</th><th>Examples</th><th>Where water goes</th><th>Used for / cautions</th></tr>
<tr><td><b>Isotonic</b></td><td>0.9% NaCl (normal saline), Lactated Ringer's, D5W in the bag</td><td>Stays in the extracellular space (expands blood volume)</td><td>Dehydration, blood loss, hypotension. Watch for fluid overload (crackles, edema, JVD) in heart failure and renal failure. D5W acts hypotonic once the glucose is metabolized.</td></tr>
<tr><td><b>Hypotonic</b></td><td>0.45% NaCl (half normal saline), 0.225% NaCl</td><td>Shifts into cells</td><td>Cellular dehydration, hypernatremia, DKA after initial resuscitation. <b>Avoid in increased intracranial pressure, head injury, stroke, burns and trauma</b>: cells swell (cerebral edema) and fluid leaves the vessels.</td></tr>
<tr><td><b>Hypertonic</b></td><td>3% NaCl, D10W, D5 0.45% NaCl (hypertonic in the bag)</td><td>Pulls water out of cells into the vessels</td><td>Severe symptomatic hyponatremia, cerebral edema. Give slowly with close sodium monitoring (correcting chronic hyponatremia too fast risks osmotic demyelination). Monitor for fluid volume overload.</td></tr>
</table>
<p>Never give sterile water IV: it is extremely hypotonic and causes hemolysis. Normal serum osmolality is about 275 to 295 mOsm/kg; serum sodium (135 to 145 mEq/L) is the main driver of it.</p>`,
        `<p>Van 't Hoff's relation gives ideal osmotic pressure π = iCRT (about 19.3 mmHg per mOsm/L at 37 °C), so the roughly 1 mOsm/L of plasma proteins that is effectively nonpermeant across capillaries generates the colloid osmotic (oncotic) pressure of about 25 mmHg, while transmembrane gradients of a few mOsm can drive large water fluxes across cell membranes. Real solutions are nonideal: the osmotic coefficient (about 0.93 for NaCl at physiological concentration) is why 0.9% NaCl, nominally 308 mOsm/L, measures nearer 286 mOsm/kg. Lactated Ringer's (about 273 mOsm/L calculated) is slightly hypotonic in vitro.</p>
<p>Effective permeability is captured by the reflection coefficient σ (0 for freely permeant, 1 for impermeant); Starling-Kedem-Katchalsky formulations use σ in J<sub>v</sub> = L<sub>p</sub>[(ΔP) - σ(Δπ)]. Urea is an "ineffective" osmolyte (σ near 0 across most cell membranes), which is why BUN contributes to osmolality but not to tonicity, and why the clinically relevant effective osmolality is 2[Na+] + glucose/18. Cells defend volume through regulatory volume decrease (KCl and taurine efflux via VRAC/LRRC8 channels) and increase (Na-K-2Cl cotransport), and brain cells chronically adapt to hyponatremia by losing organic osmolytes (myo-inositol, glutamine). Because reaccumulation of these osmolytes is slow, rapid correction leaves astrocytes and oligodendrocytes shrinking, providing the mechanistic basis for osmotic demyelination syndrome and the guideline limit of about 8 to 10 mEq/L per 24 hours.</p>`,
      ],
      clinical: `<p><b>NCLEX tip:</b> A client with a head injury should generally <b>not</b> receive hypotonic IV fluid (such as 0.45% NaCl), because water would move into brain cells and worsen cerebral edema and increased ICP.</p>`,
      remember: '"Water follows salt." Hypertonic: cell shRinks (think raisin). Hypotonic: cell swells into an "O" and may pop.',
    },
    {
      id: 'active-transport',
      title: 'Active transport and pumps',
      levels: [
        `<p>Sometimes a cell needs to move something from where there is a <b>little</b> to where there is a <b>lot</b>. That is like pushing a ball <b>up</b> a hill. It takes energy!</p>
<p>The cell uses its energy money, called <b>ATP</b>, to run little <b>pumps</b> in its membrane. One very famous pump trades salty sodium out and potassium in, over and over, all day long, to keep the cell ready to work.</p>`,
        `<p><b>Active transport</b> moves substances <b>against</b> their concentration gradient (from low to high). This takes energy, usually from <b>ATP</b>.</p>
<p>The most important example is the <b>sodium-potassium pump</b> (Na+/K+ pump). For each ATP it uses, it pumps <b>3 sodium ions out</b> of the cell and <b>2 potassium ions in</b>. This keeps sodium high outside the cell and potassium high inside. Nerves and muscles need these differences to send signals, and the pump also helps cells control their water and size.</p>
<p>Some transport uses the sodium "downhill" flow created by the pump to drag another molecule, like glucose, uphill at the same time. That is called <b>secondary active transport</b>.</p>`,
        `<p><b>Active transport</b> moves solutes <b>against</b> their gradient using energy.</p>
<ul>
<li><b>Primary active transport:</b> energy comes directly from ATP hydrolysis. The <b>Na+/K+ ATPase</b> moves <b>3 Na+ out and 2 K+ in per ATP</b>. It maintains the gradients (Na+ high in the ECF, K+ high in the ICF), contributes to the negative resting membrane potential, and controls cell volume. Other examples: Ca2+ pumps and the H+/K+ ATPase of the stomach.</li>
<li><b>Secondary active transport:</b> uses energy stored in the Na+ gradient (made by the pump) to move a second solute against its gradient. In a <b>symporter (cotransporter)</b> both move the same direction, e.g. <b>SGLT</b> (Na+-glucose) in the intestine and kidney. In an <b>antiporter (exchanger)</b> they move in opposite directions, e.g. the Na+/Ca2+ exchanger and Na+/H+ exchanger.</li>
</ul>
<p>Terms for any carrier: <b>uniport</b> (one solute), <b>symport</b> (two, same direction), <b>antiport</b> (two, opposite directions).</p>`,
        `<p>Two big clinical links:</p>
<ul>
<li><b>Digoxin</b> inhibits the Na+/K+ ATPase in heart cells. Less Na+ is pumped out, so the Na+/Ca2+ exchanger removes less Ca2+, and more Ca2+ is available for contraction (stronger heartbeat). <b>Hypokalemia increases digoxin toxicity</b> because K+ and digoxin compete for the same binding site on the pump. Check potassium and the apical pulse (hold if under 60 in adults, per facility protocol) before giving, and watch for nausea, vision changes (yellow-green halos) and dysrhythmias.</li>
<li><b>Oral rehydration solution</b> works because of SGLT1: sodium and glucose are absorbed together in the intestine, and water follows. That is why ORS contains both salt and sugar, and why it saves lives in cholera and pediatric diarrhea.</li>
</ul>
<p>Also: insulin and beta-2 agonists (albuterol) push K+ into cells by stimulating the Na+/K+ pump. That is why IV insulin with dextrose is an emergency treatment for hyperkalemia, and why it can cause hypokalemia. SGLT2 inhibitors (the "-gliflozins," e.g. empagliflozin) block glucose reabsorption in the kidney, causing glucose in the urine: teach patients about genital hygiene and hydration.</p>`,
        `<p>The Na+/K+-ATPase is a P-type ATPase (α subunit with ten transmembrane helices containing the ion and cardiotonic steroid binding sites, plus β and FXYD regulatory subunits) cycling through Post-Albers E1/E2 conformations with phosphorylation of a conserved aspartate. Its 3:2 stoichiometry makes it electrogenic. It consumes roughly 20 to 30% of resting whole-body ATP and more in neurons and renal epithelia. The free energy available from ATP hydrolysis (about -50 to -60 kJ/mol in vivo) only modestly exceeds the cost of moving 3 Na+ and 2 K+ against their electrochemical gradients, so the pump runs near thermodynamic limits.</p>
<p>Secondary active transporters convert the Na+ electrochemical gradient (about -15 kJ/mol per Na+ entering at -70 mV) into uphill flux. SGLT1's 2 Na+:1 glucose coupling can concentrate glucose more than 1,000-fold, whereas SGLT2's 1:1 coupling suits the high-capacity, low-affinity bulk reabsorption in proximal segment S1 (about 90% of filtered glucose). Most mammalian SLC transporters use an alternating-access mechanism (rocker-switch, rocking-bundle or elevator models), with structural biology (cryo-EM) now resolving inward- and outward-facing states. Endogenous cardiotonic steroids (ouabain-like compounds, marinobufagenin) have been proposed as natriuretic hormones, which remains debated.</p>`,
      ],
      remember: 'Na+/K+ pump: "3 Na out, 2 K in." Sodium is the salty sea outside, potassium is in the cell (both K-ell and K+).',
    },
    {
      id: 'vesicular',
      title: 'Vesicular transport: endocytosis and exocytosis',
      levels: [
        `<p>Some things are too big to fit through the cell's little doors. So the cell <b>wraps them up</b> in a bubble of membrane. Bringing something in this way is like the cell taking a bite. Sending something out is like the cell mailing a package: the bubble joins the outer skin and opens to the outside.</p>
<p>Some white blood cells "eat" germs this way. That is one of the ways your body fights infections.</p>`,
        `<p>Large particles and large amounts of fluid move in membrane bubbles called <b>vesicles</b>. This needs energy (ATP).</p>
<ul>
<li><b>Endocytosis</b> brings things <b>into</b> the cell.
  <ul>
  <li><b>Phagocytosis</b> ("cell eating"): taking in large particles like bacteria. White blood cells do this.</li>
  <li><b>Pinocytosis</b> ("cell drinking"): taking in drops of fluid.</li>
  <li><b>Receptor-mediated endocytosis:</b> receptors grab specific molecules, like cholesterol, and bring them in.</li>
  </ul></li>
<li><b>Exocytosis</b> sends things <b>out</b> of the cell. Nerve cells release chemical messages this way, and gland cells release hormones and mucus.</li>
</ul>`,
        `<p><b>Vesicular (bulk) transport</b> moves macromolecules and particles in membrane-bound vesicles and requires ATP.</p>
<ul>
<li><b>Phagocytosis:</b> pseudopods engulf large particles (bacteria, debris) to form a <b>phagosome</b>, which fuses with a lysosome for digestion. Done by macrophages and neutrophils.</li>
<li><b>Pinocytosis (fluid-phase endocytosis):</b> nonspecific uptake of extracellular fluid and dissolved solutes in small vesicles; common in absorptive cells.</li>
<li><b>Receptor-mediated endocytosis:</b> specific ligands bind receptors clustered in <b>clathrin-coated pits</b>; highly selective. Used for LDL cholesterol, iron (transferrin), and some hormones. Some viruses and toxins exploit it.</li>
<li><b>Exocytosis:</b> secretory vesicles (often from the Golgi) dock with the membrane using <b>SNARE</b> proteins and fuse, releasing contents (hormones, neurotransmitters, mucus, enzymes) and adding membrane to the cell surface. Often triggered by a rise in intracellular Ca2+.</li>
</ul>
<p>Transcytosis combines both: substances are moved across a cell (e.g. antibodies across the placenta or capillary walls).</p>`,
        `<p>Clinical connections:</p>
<ul>
<li><b>Familial hypercholesterolemia:</b> defective LDL receptors mean LDL cholesterol cannot be taken into liver cells by receptor-mediated endocytosis, so it stays in the blood. Patients have very high LDL, early heart disease and xanthomas. Statins increase LDL receptor numbers on liver cells.</li>
<li><b>Botulinum toxin</b> cleaves SNARE proteins, blocking exocytosis of acetylcholine at the neuromuscular junction. Result: flaccid paralysis (and the basis for therapeutic Botox). Infant botulism is linked to honey, so <b>no honey before age 1</b>.</li>
<li><b>Phagocytosis</b> is the job of neutrophils and macrophages. Patients with neutropenia (for example from chemotherapy) cannot fight bacteria well, so they need neutropenic precautions.</li>
<li><b>Insulin release</b> from beta cells and <b>neurotransmitter release</b> are both exocytosis triggered by Ca2+ entry.</li>
</ul>`,
        `<p>Endocytic routes are mechanistically distinct: clathrin-mediated endocytosis (adaptor AP2 recognizes cargo motifs such as YXXΦ and NPXY; dynamin GTPase performs scission), caveolae (caveolin and cavin coats, roles in mechanoprotection and lipid homeostasis), clathrin-independent carriers (CLIC/GEEC), and macropinocytosis (actin-driven, used by antigen-presenting cells and exploited by Ras-transformed cancer cells to scavenge protein). Phagocytosis is receptor-triggered (Fcγ receptors, complement receptors) and requires localized PI(4,5)P<sub>2</sub>/PI(3,4,5)P<sub>3</sub> turnover and actin remodeling.</p>
<p>The LDL receptor cycle illustrates pH-dependent sorting: in the early endosome (pH about 6) LDL dissociates and the receptor recycles, a round trip of roughly 10 minutes. PCSK9 binding prevents release and diverts LDLR to lysosomal degradation, which is why PCSK9 inhibitors (evolocumab, inclisiran) lower LDL. Exocytosis depends on the SNARE four-helix bundle (syntaxin-1 and SNAP-25 on the target membrane, synaptobrevin/VAMP2 on the vesicle) with Munc18, Munc13, complexin and the Ca2+ sensor synaptotagmin-1 enabling submillisecond, Ca2+-triggered fusion. Botulinum neurotoxin serotypes cleave specific SNAREs (BoNT/A and E cleave SNAP-25; B, D, F and G cleave VAMP; C cleaves syntaxin and SNAP-25), while tetanus toxin, also cleaving VAMP, travels retrogradely to block inhibitory interneurons and produce spastic rather than flaccid paralysis.</p>`,
      ],
      remember: '"Endo" = into (enter). "Exo" = exit. Phago = eating, pino = drinking.',
    },
  ],
  flashcards: [
    { front: 'Diffusion', back: 'Net movement of molecules from high to low concentration (down the gradient) without cellular energy.' },
    { front: 'Facilitated diffusion', back: 'Passive movement down a gradient through a channel or carrier protein; carriers show specificity and saturation.' },
    { front: 'Factors that speed diffusion', back: 'Steeper gradient, higher temperature, smaller molecules, more surface area, thinner membrane, more lipid solubility.' },
    { front: 'Osmosis', back: 'Diffusion of water across a selectively permeable membrane toward the side with more solute.' },
    { front: 'Hypotonic solution effect on RBC', back: 'Water enters; the cell swells and may lyse (hemolysis).' },
    { front: 'Hypertonic solution effect on RBC', back: 'Water leaves; the cell shrinks (crenation).' },
    { front: 'Examples of isotonic IV fluids', back: '0.9% NaCl (normal saline), Lactated Ringer\'s, D5W (in the bag).' },
    { front: 'Example of hypotonic IV fluid and a key caution', back: '0.45% NaCl. Avoid with increased ICP or head injury (worsens cerebral edema).' },
    { front: 'Na+/K+ pump stoichiometry', back: '3 Na+ out, 2 K+ in, per ATP.' },
    { front: 'Primary vs secondary active transport', back: 'Primary uses ATP directly (pump). Secondary uses an ion gradient made by a pump (e.g. Na+-glucose symport).' },
    { front: 'Symport vs antiport', back: 'Symport: two solutes move the same direction. Antiport: opposite directions.' },
    { front: 'Phagocytosis vs pinocytosis', back: 'Phagocytosis: "cell eating" of large particles. Pinocytosis: "cell drinking" of fluid.' },
    { front: 'Receptor-mediated endocytosis', back: 'Specific uptake of ligands bound to receptors in clathrin-coated pits (e.g. LDL cholesterol).' },
    { front: 'Exocytosis', back: 'Vesicle fuses with the plasma membrane and releases contents outside (hormones, neurotransmitters, mucus).' },
    { front: 'How digoxin works (cellular)', back: 'Inhibits Na+/K+ ATPase, raising intracellular Ca2+ and strengthening contraction. Hypokalemia increases toxicity.' },
  ],
};
