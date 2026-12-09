export default {
  id: 'cardiac-smooth',
  title: 'Cardiac and Smooth Muscle',
  summary: 'How heart muscle and the muscle in organ walls differ from skeletal muscle.',
  objectives: [
    'Describe the structure of cardiac muscle and explain why the heart cannot be tetanized.',
    'Explain autorhythmicity and the role of calcium in cardiac contraction.',
    'Describe smooth muscle structure, regulation by calcium and calmodulin, and single-unit vs multiunit types.',
    'Relate drugs that act on cardiac and smooth muscle to their mechanisms.',
  ],
  sections: [
    {
      id: 'cardiac-muscle',
      title: 'Cardiac muscle',
      levels: [
        `<p>Your heart is made of a special muscle that never takes a long break. Its cells hold hands with each other, so when one squeezes, the message zooms to all the others, and the whole heart squeezes together like a team. Your heart even has its own drummer that keeps the beat, so you don't have to remember to make it beat.</p>`,
        `<p><b>Cardiac muscle</b> is found only in the heart wall (the <b>myocardium</b>).</p>
<ul>
<li>It is <b>striated</b>, like skeletal muscle, because it has sarcomeres.</li>
<li>Its cells are short, <b>branched</b>, and usually have <b>one nucleus</b>.</li>
<li>Cells are joined by <b>intercalated discs</b>, which hold them together and let electrical signals pass directly from cell to cell. This lets the heart contract as one unit.</li>
<li>It is <b>involuntary</b>. Special <b>pacemaker cells</b> start each beat on their own (<b>autorhythmicity</b>). Nerves and hormones only speed it up or slow it down.</li>
<li>It has tons of <b>mitochondria</b> and relies almost entirely on <b>aerobic</b> metabolism, so it needs a constant oxygen supply.</li>
</ul>`,
        `<p><b>Intercalated discs</b> contain <b>desmosomes</b> (mechanical anchors that resist pulling apart) and <b>gap junctions</b> (channels that pass ions so the action potential spreads). The heart behaves as a <b>functional syncytium</b>.</p>
<p><b>Excitation-contraction coupling</b> in cardiac muscle relies on <b>calcium-induced calcium release</b>: during the action potential, L-type Ca<sup>2+</sup> channels let a small amount of extracellular Ca<sup>2+</sup> in, which triggers ryanodine receptors to release much more Ca<sup>2+</sup> from the SR. So cardiac contraction depends on <b>extracellular calcium</b>, unlike skeletal muscle.</p>
<p>The cardiac action potential has a long <b>plateau phase</b> (Ca<sup>2+</sup> entry balances K<sup>+</sup> exit), giving a <b>long refractory period</b> (about 250 ms) that lasts almost as long as the contraction. This <b>prevents tetanus</b>, so the heart always relaxes and refills between beats.</p>
<p>Cardiac muscle prefers fatty acids as fuel but can use glucose, lactate and ketones. It is very fatigue-resistant but extremely sensitive to oxygen loss.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li><b>Myocardial ischemia</b>: heart muscle can't build an oxygen debt, so reduced blood flow quickly causes chest pain (angina) and, if prolonged, infarction. Priorities: oxygen if hypoxic, aspirin, nitroglycerin (if no contraindications), and rapid reperfusion.</li>
<li><b>Potassium</b> and <b>calcium</b> levels directly change cardiac excitability. Both hyperkalemia and hypokalemia can cause deadly dysrhythmias. Never give IV potassium as a push, and use a cardiac monitor for high-rate replacement.</li>
<li><b>Digoxin</b> increases contractility by raising intracellular Ca<sup>2+</sup>. Check the apical pulse for a full minute and hold for a rate under 60 (adults). <b>Hypokalemia increases digoxin toxicity</b> (nausea, vision changes like yellow halos, dysrhythmias).</li>
<li><b>Calcium channel blockers</b> and <b>beta blockers</b> reduce cardiac contractility and heart rate; check blood pressure and pulse before giving.</li>
</ul>`,
        `<p>Cardiac excitation-contraction coupling is a local control system: each L-type channel cluster triggers a calcium "spark" from a cluster of RyR2 channels in a dyad, and the whole-cell transient is the sum of thousands of sparks. Graded calcium entry thus produces graded SR release, allowing beat-to-beat inotropic control. Sympathetic beta-1 stimulation via PKA phosphorylates L-type channels, RyR2 and phospholamban (relieving SERCA2a inhibition), increasing both contractility and relaxation rate (lusitropy).</p>
<p>In heart failure, SERCA2a downregulation, RyR2 leak (hyperphosphorylation, oxidation) and NCX upregulation reduce SR calcium content and predispose to delayed afterdepolarizations and arrhythmia. Catecholaminergic polymorphic ventricular tachycardia (RYR2 or CASQ2 mutations) causes exercise-induced arrhythmic sudden death and is treated with beta blockers and flecainide, which also inhibits RyR2. Cardiac myosin modulators (mavacamten as inhibitor, omecamtiv mecarbil as activator) act at the sarcomere rather than calcium handling, avoiding the arrhythmic and mortality penalties of classic calcium-raising inotropes like milrinone.</p>`,
      ],
      remember: 'Cardiac muscle "BISON": Branched, Intercalated discs, Single nucleus, Own pacemaker, Never tetanizes. Calcium in the heart: "a little Ca from outside triggers a lot from inside" (calcium-induced calcium release).',
    },
    {
      id: 'smooth-muscle',
      title: 'Smooth muscle',
      figure: 'smoothMuscle',
      levels: [
        `<p>Smooth muscle lives in the walls of your tubes and bags: your stomach, intestines, bladder and blood vessels. It squeezes slowly and gently, all by itself. It pushes food through your belly like squeezing toothpaste out of a tube, and it makes blood vessels wider or narrower.</p>`,
        `<p><b>Smooth muscle</b> is found in the walls of hollow organs: the digestive tract, airways, blood vessels, bladder and uterus. It also controls the size of the pupil.</p>
<ul>
<li>Its cells are <b>spindle-shaped</b> (thick in the middle, pointed ends) with <b>one nucleus</b>.</li>
<li>It has actin and myosin but <b>no sarcomeres</b>, so it is <b>not striated</b>.</li>
<li>It is <b>involuntary</b>, controlled by the autonomic nervous system, hormones and local chemicals.</li>
<li>It contracts <b>slowly</b> and can stay contracted for a long time with very little energy.</li>
</ul>
<p>In the digestive tract, smooth muscle layers squeeze in waves called <b>peristalsis</b> that push food along.</p>`,
        `<p><b>Structure:</b> thin and thick filaments are arranged diagonally and anchored to <b>dense bodies</b> (like Z discs) in the cytoplasm and on the membrane, so the cell twists like a corkscrew as it contracts. The SR is sparse, and there are no T tubules; instead, <b>caveolae</b> (small membrane pouches) concentrate Ca<sup>2+</sup> channels.</p>
<p><b>Regulation by calcium:</b> smooth muscle has <b>no troponin</b>. Instead:</p>
<ol>
<li>Ca<sup>2+</sup> enters from the extracellular fluid (and some from the SR).</li>
<li>Ca<sup>2+</sup> binds <b>calmodulin</b>.</li>
<li>The Ca<sup>2+</sup>-calmodulin complex activates <b>myosin light chain kinase (MLCK)</b>.</li>
<li>MLCK phosphorylates myosin heads, allowing cross-bridges to form.</li>
<li>Relaxation occurs when <b>myosin light chain phosphatase</b> removes the phosphate.</li>
</ol>
<p>The <b>latch state</b> keeps cross-bridges attached for long periods with little ATP use, ideal for maintaining blood vessel tone and sphincters.</p>
<p><b>Two types:</b></p>
<ul>
<li><b>Single-unit (visceral)</b>: cells linked by gap junctions contract together, some act as pacemakers, and stretch triggers contraction. Found in the GI tract, uterus, bladder and small vessels.</li>
<li><b>Multiunit</b>: each cell is separately innervated, giving fine control. Found in large airways, large arteries, the iris and arrector pili.</li>
</ul>
<p>Smooth muscle has a wide length-tension range (the <b>stress-relaxation response</b>), letting the bladder or stomach stretch to hold a lot without a big rise in pressure. Smooth muscle can also divide (hyperplasia), as in the uterus during pregnancy.</p>`,
        `<p>Drugs and conditions that act on smooth muscle:</p>
<ul>
<li><b>Asthma</b>: bronchial smooth muscle constricts. <b>Albuterol</b> (beta-2 agonist) relaxes it within minutes; expect tremor and tachycardia.</li>
<li><b>Nitroglycerin</b> releases nitric oxide, relaxing vascular smooth muscle and dilating veins. Watch for headache and hypotension. Never combine with PDE5 inhibitors like sildenafil.</li>
<li><b>Oxytocin</b> strengthens uterine contractions in labor and controls postpartum bleeding. Monitor contraction frequency and fetal heart rate, and stop the infusion for tachysystole (more than 5 contractions in 10 minutes).</li>
<li><b>Paralytic ileus</b> after abdominal surgery or with opioids is a halt in GI smooth muscle activity. Assess bowel sounds, flatus and distention; encourage walking.</li>
<li><b>Bladder</b>: anticholinergics (oxybutynin) relax the detrusor for overactive bladder; bethanechol stimulates it for urinary retention.</li>
<li><b>Calcium channel blockers</b> dilate arteries by blocking calcium entry into vascular smooth muscle.</li>
</ul>`,
        `<p>Smooth muscle force is regulated by calcium sensitivity as well as calcium concentration: RhoA/Rho kinase inhibits myosin light chain phosphatase, increasing force at constant calcium (calcium sensitization), which contributes to hypertension, vasospasm and asthma airway hyperresponsiveness. Fasudil, a Rho kinase inhibitor, is used for cerebral vasospasm in Japan, and netarsudil lowers intraocular pressure. Nitric oxide acts through soluble guanylyl cyclase and cGMP-dependent protein kinase (PKG), which both lower calcium and activate myosin phosphatase; PDE5 inhibitors prolong cGMP signaling, and sGC stimulators (riociguat) and activators treat pulmonary hypertension.</p>
<p>Interstitial cells of Cajal generate slow waves in the GI tract and are lost in gastroparesis and in Hirschsprung-related dysmotility; gastrointestinal stromal tumors arise from them (KIT mutations, treated with imatinib). Vascular smooth muscle cells switch from contractile to synthetic phenotypes in atherosclerosis and restenosis, the target of drug-eluting stents (sirolimus, everolimus, paclitaxel).</p>`,
      ],
      remember: 'Smooth muscle calcium path: "Calcium Calls Calmodulin, Calmodulin Kicks MLCK." Single-unit = "SINGing together" (gap junctions, organs). Multiunit = "Many solo singers" (iris, big airways).',
    },
  ],
  flashcards: [
    { front: 'Key features of cardiac muscle', back: 'Striated, branched, one or two nuclei, intercalated discs, involuntary, autorhythmic.' },
    { front: 'Two junctions in intercalated discs', back: 'Desmosomes (hold cells together) and gap junctions (spread the electrical signal).' },
    { front: 'Why can\'t the heart be tetanized?', back: 'The long plateau and refractory period last nearly as long as the contraction.' },
    { front: 'Calcium-induced calcium release', back: 'Extracellular Ca2+ entering via L-type channels triggers ryanodine receptors to release SR Ca2+ (cardiac muscle).' },
    { front: 'Digoxin nursing check', back: 'Apical pulse 1 full minute; hold if under 60 in adults; watch for hypokalemia and toxicity signs.' },
    { front: 'Smooth muscle location', back: 'Walls of hollow organs: GI tract, airways, blood vessels, bladder, uterus; also iris.' },
    { front: 'What replaces troponin in smooth muscle?', back: 'Calmodulin, which activates myosin light chain kinase (MLCK).' },
    { front: 'Dense bodies', back: 'Anchor points for thin filaments in smooth muscle, acting like Z discs.' },
    { front: 'Latch state', back: 'Smooth muscle cross-bridges stay attached for long periods using little ATP.' },
    { front: 'Single-unit vs multiunit smooth muscle', back: 'Single-unit: gap junctions, contracts as one (GI, uterus, bladder). Multiunit: each cell innervated (iris, large airways, large arteries).' },
    { front: 'Peristalsis', back: 'Waves of smooth muscle contraction that propel contents through tubes like the GI tract.' },
    { front: 'Stress-relaxation response', back: 'Smooth muscle adapts to stretch so hollow organs can fill without a large pressure rise.' },
    { front: 'Nitroglycerin mechanism and key warning', back: 'Releases nitric oxide to relax vascular smooth muscle; never combine with PDE5 inhibitors.' },
    { front: 'Oxytocin and tachysystole', back: 'Stop the infusion if more than 5 contractions in 10 minutes.' },
  ],
};
