export default {
  id: 'contraction',
  title: 'How Muscles Contract',
  summary: 'Nerve signal to calcium to cross-bridges, plus motor units, tension and the energy muscles run on.',
  objectives: [
    'Describe events at the neuromuscular junction and excitation-contraction coupling.',
    'Explain the sliding filament model and the cross-bridge cycle, including the roles of ATP and calcium.',
    'Explain motor units, recruitment, summation, tetanus, muscle tone, and isotonic vs isometric contraction.',
    'Compare ATP sources, fiber types and causes of fatigue.',
  ],
  sections: [
    {
      id: 'neuromuscular-junction',
      title: 'The neuromuscular junction',
      figure: 'nmj',
      levels: [
        `<p>Your brain talks to your muscles through long wires called <b>nerves</b>. At the end of the nerve, there is a tiny gap before the muscle. The nerve squirts out a chemical messenger that floats across the gap and tells the muscle, "Squeeze now!"</p>`,
        `<p>A skeletal muscle only contracts when a <b>motor neuron</b> tells it to. The place where the neuron meets the muscle fiber is the <b>neuromuscular junction (NMJ)</b>.</p>
<ol>
<li>A nerve signal (action potential) reaches the end of the motor neuron.</li>
<li>The neuron releases the neurotransmitter <b>acetylcholine (ACh)</b> into the small gap, the <b>synaptic cleft</b>.</li>
<li>ACh binds to <b>receptors</b> on the muscle fiber, which starts an electrical signal in the muscle.</li>
<li>That signal causes the muscle's internal storage tubes to release <b>calcium</b>, and calcium triggers contraction.</li>
<li>The enzyme <b>acetylcholinesterase</b> breaks down ACh so the signal stops.</li>
</ol>`,
        `<p><b>NMJ events in detail:</b></p>
<ol>
<li>The action potential opens <b>voltage-gated Ca<sup>2+</sup> channels</b> in the axon terminal; Ca<sup>2+</sup> entry triggers exocytosis of ACh vesicles.</li>
<li>ACh diffuses across the cleft and binds <b>nicotinic ACh receptors</b> on the <b>motor end plate</b> (a folded region of sarcolemma). These are ligand-gated channels that let Na<sup>+</sup> in (and some K<sup>+</sup> out).</li>
<li>The resulting <b>end plate potential</b> depolarizes the membrane to threshold, opening voltage-gated Na<sup>+</sup> channels and firing a muscle <b>action potential</b>.</li>
<li><b>Acetylcholinesterase</b> in the cleft rapidly hydrolyzes ACh into acetate and choline.</li>
</ol>
<p><b>Excitation-contraction coupling:</b> the action potential spreads along the sarcolemma and down the <b>T tubules</b>. Voltage-sensitive <b>DHP receptors</b> in the T tubule are mechanically linked to <b>ryanodine receptors</b> on the SR, which open and release Ca<sup>2+</sup> into the sarcoplasm. Ca<sup>2+</sup> binds troponin, tropomyosin shifts, and cross-bridges form.</p>`,
        `<p>The NMJ is a common drug and disease target:</p>
<ul>
<li><b>Myasthenia gravis</b>: antibodies attack ACh receptors, causing weakness that <b>worsens with activity</b> and improves with rest: drooping eyelids (ptosis), double vision, trouble chewing, swallowing and breathing. Treated with <b>pyridostigmine</b> (an acetylcholinesterase inhibitor). Give it on time, 30 to 60 minutes before meals.</li>
<li><b>Myasthenic crisis</b> (too little ACh effect) and <b>cholinergic crisis</b> (too much drug) both cause respiratory weakness. Cholinergic crisis adds "SLUDGE" signs (salivation, lacrimation, urination, defecation, GI cramps, emesis). Monitor vital capacity and be ready to support the airway.</li>
<li><b>Neuromuscular blockers</b> (rocuronium, vecuronium, succinylcholine) paralyze skeletal muscle during intubation and surgery. They give <b>no sedation or pain relief</b>, so the client must also be sedated. <b>Sugammadex</b> reverses rocuronium and vecuronium.</li>
<li><b>Botulinum toxin</b> blocks ACh release, causing flaccid paralysis (botulism) or, in tiny doses, treating spasticity, migraine and wrinkles.</li>
<li><b>Organophosphate</b> insecticides and nerve agents block acetylcholinesterase, flooding synapses with ACh. Treatment: atropine and pralidoxime.</li>
</ul>`,
        `<p>NMJ safety factor: each nerve impulse releases far more ACh than needed to reach threshold, so mild receptor loss is silent; myasthenia appears when the safety factor falls below 1 at some junctions, producing a decremental response on repetitive nerve stimulation. Most generalized myasthenia involves anti-AChR antibodies (complement-mediated end plate destruction); others have anti-MuSK or anti-LRP4 antibodies. MuSK disease responds poorly to pyridostigmine but well to rituximab. Newer therapies include complement C5 inhibitors (eculizumab, ravulizumab, zilucoplan) and neonatal Fc receptor blockers (efgartigimod, rozanolixizumab) that accelerate IgG clearance. Lambert-Eaton myasthenic syndrome, by contrast, is caused by antibodies to presynaptic P/Q-type calcium channels, often paraneoplastic with small cell lung cancer, and shows strength that improves briefly with repeated effort.</p>
<p>Succinylcholine is a depolarizing blocker; in upregulated or extrajunctional receptors (burns, denervation, prolonged immobility, crush injury after about 24 to 72 hours) it can cause lethal hyperkalemia. Malignant hyperthermia arises from RYR1 or CACNA1S variants causing uncontrolled SR calcium release; dantrolene inhibits RYR1.</p>`,
      ],
      remember: 'NMJ order: "Nerve fires, Calcium in, ACh out, Sodium in, Muscle fires." ACh-ase = "ACh, ASta la vista." Myasthenia = "My muscles get Weaker with Work." Neuromuscular blockers: "Paralyzed, not asleep."',
    },
    {
      id: 'cross-bridge',
      title: 'The sliding filament model and cross-bridge cycle',
      levels: [
        `<p>Think of a team pulling a rope hand over hand. The thick threads are the team, and their little arms reach out, grab the thin rope, pull, let go and grab again. They need energy for every pull, and that energy comes from a tiny fuel called <b>ATP</b>, which your body makes from food.</p>`,
        `<p>The <b>sliding filament model</b> says that muscles shorten because thin (actin) filaments <b>slide</b> past thick (myosin) filaments. The filaments themselves don't get shorter; they overlap more.</p>
<p>The steps, simplified:</p>
<ol>
<li><b>Calcium</b> is released inside the muscle cell and uncovers binding spots on actin.</li>
<li><b>Myosin heads</b> attach to actin, forming <b>cross-bridges</b>.</li>
<li>The heads pivot and pull actin toward the center (the <b>power stroke</b>).</li>
<li><b>ATP</b> binds and the heads let go, then re-cock and grab again.</li>
</ol>
<p>The muscle <b>relaxes</b> when calcium is pumped back into storage, which also needs ATP.</p>`,
        `<p><b>The cross-bridge cycle:</b></p>
<ol>
<li><b>Cross-bridge formation:</b> an energized myosin head (holding ADP and P<sub>i</sub>) binds an exposed site on actin.</li>
<li><b>Power stroke:</b> release of P<sub>i</sub> and then ADP makes the head pivot, pulling the thin filament toward the M line.</li>
<li><b>Detachment:</b> a new <b>ATP</b> binds the myosin head, causing it to release actin.</li>
<li><b>Re-cocking:</b> myosin ATPase hydrolyzes ATP to ADP + P<sub>i</sub>, returning the head to its high-energy position.</li>
</ol>
<p>The cycle repeats as long as Ca<sup>2+</sup> and ATP are present. Many heads cycle out of sync so the filament never slips back.</p>
<p><b>Relaxation:</b> when nerve stimulation stops, ACh is broken down, the <b>SERCA pump</b> (Ca<sup>2+</sup>-ATPase) moves Ca<sup>2+</sup> back into the SR, troponin releases Ca<sup>2+</sup>, and tropomyosin covers actin again.</p>
<p>ATP has three jobs in muscle: power the stroke (via re-cocking), detach myosin from actin, and pump calcium back into the SR.</p>
<p><b>Length-tension relationship:</b> a sarcomere generates the most force at an intermediate length with optimal overlap. Overstretched (too little overlap) or overly shortened (filaments jam together) sarcomeres generate less force.</p>`,
        `<p>Bedside connections:</p>
<ul>
<li><b>Rigor mortis</b>: after death, ATP runs out, so myosin heads stay locked to actin. It begins about 2 to 6 hours after death and fades over 1 to 3 days as proteins break down. This matters in postmortem care: position the body, close the eyes and insert dentures early.</li>
<li><b>Calcium imbalances</b> change excitability. <b>Hypocalcemia</b> makes nerves and muscles <b>more</b> excitable (tetany, cramps, Chvostek and Trousseau signs). <b>Hypercalcemia</b> causes weakness, lethargy and decreased reflexes.</li>
<li><b>Calcium channel blockers</b> (diltiazem, verapamil, amlodipine) reduce calcium entry in cardiac and smooth muscle, lowering blood pressure and heart rate. They barely affect skeletal muscle, which relies mainly on SR calcium.</li>
<li>The <b>Frank-Starling law</b> of the heart is the length-tension relationship in action: more stretch from more filling gives a stronger beat, up to a point.</li>
</ul>`,
        `<p>Single-molecule studies (optical traps) show a myosin II working stroke of about 5 to 10 nm with roughly 2 to 6 pN force per head; the duty ratio of skeletal myosin is low, so many heads are needed to sustain sliding. Strain-dependent ADP release explains the Fenn effect: muscles liberate more energy when allowed to shorten and do work. Calcium regulation is cooperative: troponin C binding and tropomyosin movement follow the three-state model (blocked, closed and open), and strongly bound myosin heads themselves recruit neighboring sites.</p>
<p>Thick-filament regulation has emerged as a second control layer: myosin heads folded back onto the filament backbone (interacting-heads motif, super-relaxed state) are switched on by filament strain (mechanosensing), not just calcium. Length-dependent activation at the myofilament level, partly through titin strain, is the molecular basis of the Frank-Starling mechanism.</p>`,
      ],
      remember: 'Cross-bridge cycle "Attach, Pull, Release, Reset" = "All People Run Races." ATP\'s three jobs: "Detach, Re-cock, Pump calcium back." No ATP = stuck = rigor mortis.',
    },
    {
      id: 'motor-units-tension',
      title: 'Motor units and muscle tension',
      levels: [
        `<p>To pick up a feather, your brain only turns on a few tiny parts of your muscle. To lift a heavy backpack, it turns on lots and lots of them. And when you stand still, a few parts stay switched on so you don't flop over like a noodle.</p>`,
        `<p>A <b>motor unit</b> is one motor neuron plus all the muscle fibers it controls. When the neuron fires, all of its fibers contract.</p>
<ul>
<li><b>Small motor units</b> (few fibers per neuron) allow fine control, as in the eye and finger muscles.</li>
<li><b>Large motor units</b> (thousands of fibers) produce big, strong movements, as in the thigh.</li>
</ul>
<p>To make a stronger contraction, the nervous system uses <b>recruitment</b>: it turns on more motor units. It can also fire them <b>faster</b>.</p>
<p>Two kinds of contraction:</p>
<ul>
<li><b>Isotonic</b>: the muscle changes length and moves a load (lifting a cup).</li>
<li><b>Isometric</b>: the muscle builds tension but does not change length (pushing against a wall, holding a plank).</li>
</ul>
<p><b>Muscle tone</b> is a slight, constant contraction that keeps muscles firm and ready.</p>`,
        `<p><b>A muscle twitch</b> (response to one action potential) has three phases: <b>latent period</b> (excitation-contraction coupling, no tension yet), <b>contraction period</b> (cross-bridge cycling raises tension) and <b>relaxation period</b> (Ca<sup>2+</sup> pumped back).</p>
<p><b>Graded responses</b> (how one muscle varies its force):</p>
<ul>
<li><b>Wave (temporal) summation:</b> a second stimulus before full relaxation adds to the first, because more Ca<sup>2+</sup> accumulates.</li>
<li><b>Incomplete (unfused) tetanus:</b> rapid stimulation with brief partial relaxations.</li>
<li><b>Complete (fused) tetanus:</b> stimulation so fast there is no relaxation; maximal sustained tension.</li>
<li><b>Recruitment</b> (multiple motor unit summation): small units are recruited first, then larger ones (<b>size principle</b>).</li>
<li><b>Treppe</b> ("staircase"): successive twitches get slightly stronger in a rested muscle as Ca<sup>2+</sup> and warmth build.</li>
</ul>
<p><b>Isotonic contractions</b> come in two kinds: <b>concentric</b> (muscle shortens, as in lifting a dumbbell) and <b>eccentric</b> (muscle lengthens while resisting, as in lowering it slowly). Eccentric work produces the most force and the most next-day soreness.</p>
<p><b>Lever systems</b>: muscles pull on bones (levers) around joints (fulcrums). The muscle's fixed attachment is the <b>origin</b>, the moving attachment is the <b>insertion</b>. The muscle that does the main movement is the <b>agonist (prime mover)</b>; the <b>antagonist</b> opposes it; <b>synergists</b> help, and <b>fixators</b> stabilize the origin.</p>`,
        `<p>Nursing applications:</p>
<ul>
<li><b>Isometric exercises</b> (quad sets, gluteal sets) keep strength in immobilized clients and those in casts. Caution: isometric straining raises blood pressure, and the <b>Valsalva maneuver</b> (bearing down) can trigger bradycardia, so teach clients with cardiac disease to breathe out during effort.</li>
<li><b>Tetanus</b> the disease (from <i>Clostridium tetani</i>) is different from physiological tetanus: its toxin blocks inhibitory neurons, causing painful sustained spasms such as lockjaw (trismus). Keep the room dark and quiet, and confirm tetanus immunization (Td or Tdap every 10 years, or 5 years for a dirty wound).</li>
<li><b>Muscle tone assessment</b> is part of neuro exams: <b>flaccid</b> (no tone, lower motor neuron damage), <b>spastic</b> (velocity-dependent increased tone, upper motor neuron damage such as stroke), and <b>rigid</b> (lead-pipe or cogwheel, Parkinson disease).</li>
<li><b>Muscle strength grading</b> from 0 (no contraction) to 5 (full strength against full resistance) is documented on every neuro and musculoskeletal assessment.</li>
</ul>`,
        `<p>The Henneman size principle reflects the intrinsic excitability of motoneurons: smaller somata have higher input resistance and reach threshold first, so slow, fatigue-resistant units are recruited before fast fatigable ones. Rate coding and recruitment contribute differently by muscle: small hand muscles finish recruitment at about 50% of maximal force and then rely on firing rate, while large proximal muscles recruit up to 80 to 90%. High-density surface EMG decomposition now allows noninvasive tracking of individual motor units, used in research on aging and rehabilitation.</p>
<p>In amyotrophic lateral sclerosis and after polio, surviving motor neurons sprout to reinnervate orphaned fibers, creating giant motor units (large, polyphasic motor unit potentials on EMG). Post-polio syndrome, decades later, may reflect metabolic failure of these overextended units. Eccentric-induced delayed-onset muscle soreness stems from sarcomere disruption and inflammation, with the "repeated bout effect" providing protection after a single session.</p>`,
      ],
      remember: 'ISOMETRIC = SAME length ("metric" = measure stays the same). ISOTONIC = same tension, length changes. Concentric = Contracts and shortens; Eccentric = Extends under load. Strength grades 0 to 5: "0 nothing, 1 flicker, 2 can\'t beat gravity, 3 beats gravity, 4 some resistance, 5 normal."',
    },
    {
      id: 'muscle-energy',
      title: 'Muscle energy, fiber types and fatigue',
      levels: [
        `<p>Muscles need energy to work, just like a car needs gas. They have a tiny bit of fuel ready right away, then they burn sugar, and for long, slow work they use oxygen to burn sugar and fat. If you work really hard, your muscles get tired and you have to rest so they can fill back up.</p>`,
        `<p>Muscles need <b>ATP</b>, but they store only enough for a few seconds. They make more three ways:</p>
<ol>
<li><b>Creatine phosphate</b>: a quick backup that recharges ATP in seconds (about 10 to 15 seconds of all-out effort, like a sprint).</li>
<li><b>Anaerobic glycolysis</b>: breaks down glucose <b>without oxygen</b>. It is fast but makes only 2 ATP per glucose and produces <b>lactate</b>.</li>
<li><b>Aerobic respiration</b>: uses <b>oxygen</b> in the mitochondria to burn glucose, fatty acids and amino acids. It is slow but makes about 30 to 32 ATP per glucose. This powers long activity like walking or jogging.</li>
</ol>
<p><b>Muscle fatigue</b> is when a muscle can no longer contract as strongly, even though it is still being told to. Rest and oxygen help it recover.</p>
<p>Regular exercise changes muscles: <b>endurance</b> training adds capillaries and mitochondria, while <b>resistance</b> training makes fibers bigger (<b>hypertrophy</b>). Not using a muscle makes it shrink (<b>atrophy</b>).</p>`,
        `<p><b>Fiber types:</b></p>
<table><tr><th>Feature</th><th>Slow oxidative (type I)</th><th>Fast oxidative-glycolytic (type IIa)</th><th>Fast glycolytic (type IIx)</th></tr>
<tr><td>Speed</td><td>Slow</td><td>Fast</td><td>Fast</td></tr>
<tr><td>Main ATP source</td><td>Aerobic</td><td>Aerobic and anaerobic</td><td>Anaerobic glycolysis</td></tr>
<tr><td>Myoglobin, capillaries, mitochondria</td><td>High (red fibers)</td><td>High to intermediate</td><td>Low (white fibers)</td></tr>
<tr><td>Fiber size and force</td><td>Small, low force</td><td>Intermediate</td><td>Large, high force</td></tr>
<tr><td>Fatigue</td><td>Resistant</td><td>Moderately resistant</td><td>Fatigues quickly</td></tr>
<tr><td>Examples</td><td>Postural muscles of the back, soleus</td><td>Leg muscles in sprinting and walking</td><td>Arm muscles for lifting heavy loads</td></tr></table>
<p><b>Oxygen debt</b> (excess postexercise oxygen consumption) is the extra oxygen used after exercise to restore creatine phosphate, convert lactate back to glucose in the liver (Cori cycle), and reload myoglobin.</p>
<p><b>Causes of fatigue</b> include ionic imbalances (K<sup>+</sup> buildup outside fibers, reduced Ca<sup>2+</sup> release), accumulation of P<sub>i</sub>, glycogen depletion, and central (nervous system) fatigue. Lactic acid alone is no longer thought to be the main cause.</p>`,
        `<p>Nursing applications:</p>
<ul>
<li><b>Disuse atrophy</b> starts within days of bed rest: older adults can lose a few percent of leg strength per day of immobility. Early mobilization, ROM and physical therapy are key nursing interventions.</li>
<li><b>Lactate</b> is a key lab in <b>sepsis</b>: a level of 2 mmol/L or more suggests tissue hypoperfusion, and 4 or more prompts aggressive fluid resuscitation. Remeasure if elevated.</li>
<li><b>Creatinine</b>, the breakdown product of muscle creatine phosphate, is the main kidney function lab. Clients with low muscle mass (frail older adults, amputees) may have low creatinine that overstates kidney function.</li>
<li><b>Exercise teaching</b>: build activity gradually; for clients on insulin, exercise increases glucose uptake into muscle, so check glucose and carry fast-acting carbs.</li>
</ul>`,
        `<p>Lactate is not a waste product but a shuttled fuel: it moves from glycolytic fibers to oxidative fibers, heart and brain (Brooks' lactate shuttle) and serves as a gluconeogenic substrate. Elevated lactate in sepsis often reflects beta-2 adrenergic stimulation of aerobic glycolysis rather than pure tissue hypoxia, which is why lactate clearance guides resuscitation but capillary refill time performed similarly in the ANDROMEDA-SHOCK trial.</p>
<p>Fiber type is plastic: calcineurin-NFAT signaling and PGC-1alpha drive slow, oxidative programs in response to endurance training, whereas mTORC1 activation by mechanical load and leucine drives hypertrophy. ICU-acquired weakness (critical illness myopathy and polyneuropathy) involves selective myosin loss, mitochondrial dysfunction, and sodium channel inactivation that makes fibers electrically inexcitable; early mobilization and minimizing deep sedation are the main preventive strategies.</p>`,
      ],
      remember: 'ATP sources fastest to slowest: "Cash, Credit card, Long-term loan" (Creatine phosphate, glycolysis, aerobic). Type I = "slow and red, like a turkey\'s leg meat" (dark meat, endurance). Type II = fast and white, "white breast meat for quick wing flaps."',
    },
  ],
  flashcards: [
    { front: 'Neuromuscular junction neurotransmitter', back: 'Acetylcholine (ACh), binding nicotinic receptors on the motor end plate.' },
    { front: 'Enzyme that ends the NMJ signal', back: 'Acetylcholinesterase.' },
    { front: 'Excitation-contraction coupling', back: 'Action potential travels down T tubules, DHP receptors open ryanodine receptors, SR releases Ca2+, Ca2+ binds troponin.' },
    { front: 'Myasthenia gravis', back: 'Autoimmune antibodies against ACh receptors; weakness worse with activity; treated with pyridostigmine.' },
    { front: 'Cholinergic crisis signs', back: 'Weakness plus SLUDGE: salivation, lacrimation, urination, defecation, GI cramps, emesis.' },
    { front: 'Neuromuscular blockers', back: 'Paralyze skeletal muscle but give no sedation or analgesia.' },
    { front: 'Sliding filament model', back: 'Thin filaments slide past thick filaments, increasing overlap; filaments do not shorten.' },
    { front: 'Cross-bridge cycle steps', back: 'Attach, power stroke, detach (ATP binds), re-cock (ATP hydrolyzed).' },
    { front: 'Three jobs of ATP in muscle', back: 'Energize the myosin head, detach myosin from actin, pump Ca2+ back into the SR.' },
    { front: 'Rigor mortis', back: 'Stiffening after death because no ATP is available to detach myosin from actin.' },
    { front: 'Motor unit', back: 'One motor neuron and all the muscle fibers it controls.' },
    { front: 'Recruitment', back: 'Activating more motor units to increase force; small units first (size principle).' },
    { front: 'Complete tetanus', back: 'Smooth sustained maximal contraction from stimulation too rapid for any relaxation.' },
    { front: 'Isotonic vs isometric', back: 'Isotonic: length changes, load moves. Isometric: tension rises, length stays the same.' },
    { front: 'Concentric vs eccentric', back: 'Concentric: muscle shortens. Eccentric: muscle lengthens while resisting.' },
    { front: 'Agonist, antagonist, synergist, fixator', back: 'Prime mover; opposes it; assists it; stabilizes the origin.' },
    { front: 'Flaccid vs spastic vs rigid tone', back: 'Flaccid: lower motor neuron. Spastic: upper motor neuron. Rigid: Parkinson disease.' },
    { front: 'Three ways muscle makes ATP', back: 'Creatine phosphate, anaerobic glycolysis (2 ATP, lactate), aerobic respiration (about 30 to 32 ATP).' },
    { front: 'Slow oxidative (type I) fibers', back: 'Red, many mitochondria and capillaries, high myoglobin, fatigue-resistant, postural.' },
    { front: 'Fast glycolytic (type IIx) fibers', back: 'White, large, powerful, anaerobic, fatigue quickly.' },
    { front: 'Oxygen debt (EPOC)', back: 'Extra oxygen used after exercise to restore creatine phosphate, process lactate and reload myoglobin.' },
    { front: 'Sepsis lactate threshold', back: '2 mmol/L or more suggests hypoperfusion; 4 or more needs aggressive fluids.' },
  ],
};
