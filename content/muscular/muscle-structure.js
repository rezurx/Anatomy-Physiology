export default {
  id: 'muscle-structure',
  title: 'Skeletal Muscle Structure',
  summary: 'From whole muscle down to the sarcomere, and the three muscle tissue types.',
  objectives: [
    'Compare skeletal, cardiac and smooth muscle and list the functions of muscle.',
    'Describe the connective tissue wrappings of a skeletal muscle.',
    'Identify the parts of a muscle fiber, myofibril and sarcomere.',
    'Explain the roles of actin, myosin, troponin and tropomyosin.',
  ],
  sections: [
    {
      id: 'muscle-types',
      title: 'Three types of muscle',
      levels: [
        `<p>Muscles are the parts of your body that <b>pull</b>. When a muscle gets shorter, it pulls on something and makes it move.</p>
<p>You have three kinds. One kind moves your bones when you decide to move, like when you kick a ball. One kind is your <b>heart</b>, which squeezes all day and night without you thinking about it. The last kind is in your tummy and tubes, gently squeezing food and blood along.</p>`,
        `<p>There are three types of muscle tissue:</p>
<ul>
<li><b>Skeletal muscle</b>: attached to bones, <b>voluntary</b> (you control it), and <b>striated</b> (striped under a microscope).</li>
<li><b>Cardiac muscle</b>: found only in the heart, <b>involuntary</b>, and striated.</li>
<li><b>Smooth muscle</b>: in the walls of hollow organs such as the stomach, intestines, bladder, uterus and blood vessels. It is <b>involuntary</b> and <b>not striated</b>.</li>
</ul>
<p>Muscles do four main jobs: <b>move</b> the body, keep your <b>posture</b>, <b>stabilize joints</b>, and make <b>heat</b> (that is why you shiver when cold).</p>`,
        `<table><tr><th>Feature</th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr>
<tr><td>Cell shape</td><td>Long, cylindrical fibers</td><td>Branched cells</td><td>Spindle-shaped</td></tr>
<tr><td>Nuclei</td><td>Many, at the edge</td><td>One or two, central</td><td>One, central</td></tr>
<tr><td>Striations</td><td>Yes</td><td>Yes</td><td>No</td></tr>
<tr><td>Control</td><td>Voluntary (somatic nerves)</td><td>Involuntary (autonomic, pacemaker)</td><td>Involuntary (autonomic, hormones, stretch)</td></tr>
<tr><td>Special features</td><td>Neuromuscular junctions, T tubules</td><td>Intercalated discs with gap junctions and desmosomes</td><td>Dense bodies, gap junctions in single-unit type</td></tr>
<tr><td>Regeneration</td><td>Limited (satellite cells)</td><td>Very limited</td><td>Good</td></tr></table>
<p>All muscle tissue shares four properties: <b>excitability</b> (responds to stimuli), <b>contractility</b> (shortens), <b>extensibility</b> (stretches) and <b>elasticity</b> (recoils). Muscle cells are called <b>fibers</b> (skeletal) or <b>myocytes</b>; the prefixes <b>myo-</b> and <b>sarco-</b> mean muscle and flesh.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li><b>Heat production</b>: skeletal muscle makes most body heat. <b>Shivering</b> after surgery raises oxygen demand; warm the client. <b>Malignant hyperthermia</b> (see the muscle disorders lesson) is runaway muscle heat production.</li>
<li>Because cardiac muscle barely regenerates, a <b>myocardial infarction</b> leaves permanent scar tissue. That is why "time is muscle" in heart attacks.</li>
<li>Smooth muscle drugs: bronchodilators relax airway smooth muscle; nitrates relax vascular smooth muscle; oxytocin contracts uterine smooth muscle.</li>
<li>Muscle mass is a key part of nutrition and fall-risk assessment. <b>Sarcopenia</b> (age-related muscle loss) increases falls, frailty and hospital stays.</li>
</ul>`,
        `<p>Skeletal muscle is the body's largest organ by mass (about 40% of body weight) and a major endocrine and metabolic organ: it is the main site of insulin-stimulated glucose disposal (GLUT4 translocation), so loss of muscle mass and intramyocellular lipid accumulation drive insulin resistance. Contracting muscle releases myokines such as IL-6 (acting anti-inflammatory in this context), irisin and myostatin; myostatin (GDF-8) loss of function causes hypermuscularity in cattle, dogs and rare humans, and myostatin and activin pathway inhibitors are being studied for sarcopenia and to preserve lean mass during GLP-1 receptor agonist weight loss.</p>
<p>Satellite cells (Pax7-positive stem cells beneath the basal lamina) drive skeletal muscle regeneration; their exhaustion contributes to progression of muscular dystrophies. Cardiomyocyte renewal in adult humans is under 1% per year (carbon-14 dating studies), explaining why infarcts heal by scar.</p>`,
      ],
      remember: 'Skeletal = Striated and Steered by you; Cardiac = Cross-striped and Constant; Smooth = Slow, Silent (no stripes) and Self-run. Four properties "EEEC": Excitable, Extensible, Elastic, Contractile.',
    },
    {
      id: 'muscle-anatomy',
      title: 'From whole muscle to myofibril',
      figure: 'muscleLevels',
      levels: [
        `<p>A muscle is like a big rope made of smaller ropes, and those are made of even smaller strings. Each tiny string can pull. When lots of strings pull at once, the whole rope pulls hard.</p>
<p>The muscle is tied to your bone with a strong cord called a <b>tendon</b>. You can feel one at the back of your ankle.</p>`,
        `<p>Skeletal muscles are organized in bundles inside bundles:</p>
<ul>
<li>The whole <b>muscle</b> is wrapped in <b>epimysium</b>.</li>
<li>Inside are bundles called <b>fascicles</b>, each wrapped in <b>perimysium</b>.</li>
<li>Each fascicle holds many <b>muscle fibers</b> (muscle cells), each wrapped in <b>endomysium</b>.</li>
<li>Each fiber is packed with <b>myofibrils</b>, which are made of protein <b>filaments</b>: thin <b>actin</b> and thick <b>myosin</b>.</li>
</ul>
<p>The wrappings join together at the end of the muscle to form a <b>tendon</b>, which attaches muscle to bone. A broad, flat tendon is called an <b>aponeurosis</b>.</p>`,
        `<p><b>Connective tissue layers</b> (outside in): epimysium (dense irregular, around the whole muscle), perimysium (around each fascicle, carries vessels and nerves), endomysium (areolar tissue around each fiber, with capillaries). These are continuous with the tendon and periosteum. <b>Deep fascia</b> separates muscles into compartments.</p>
<p><b>The muscle fiber</b> is a huge multinucleated cell formed by fusion of myoblasts. Special terms:</p>
<ul>
<li><b>Sarcolemma</b>: plasma membrane.</li>
<li><b>Sarcoplasm</b>: cytoplasm, rich in <b>glycogen</b> and <b>myoglobin</b> (an oxygen-storing red protein).</li>
<li><b>Sarcoplasmic reticulum (SR)</b>: smooth ER that stores and releases <b>Ca<sup>2+</sup></b>. Its enlarged ends are <b>terminal cisternae</b>.</li>
<li><b>Transverse (T) tubules</b>: inward folds of the sarcolemma that carry the action potential deep into the fiber. One T tubule plus two terminal cisternae form a <b>triad</b>.</li>
<li><b>Myofibrils</b>: long chains of sarcomeres that fill the fiber.</li>
</ul>
<p>Fiber arrangement affects function: <b>parallel</b> (sartorius, long range), <b>convergent</b> (pectoralis major), <b>pennate</b> (feather-like, many fibers, strong, such as rectus femoris), and <b>circular</b> sphincters (orbicularis oris).</p>`,
        `<p>Clinical relevance of muscle architecture:</p>
<ul>
<li><b>Compartment syndrome</b>: deep fascia does not stretch, so swelling inside a compartment (forearm, lower leg) crushes vessels and nerves. Watch for pain on passive stretch and tense, firm compartments.</li>
<li><b>Myoglobin</b> leaks from damaged muscle in <b>rhabdomyolysis</b> (crush injury, prolonged lying after a fall, extreme exercise, statins). It turns urine tea- or cola-colored and can cause acute kidney injury. Expect a high <b>CK</b> level and aggressive IV fluids with a urine output goal.</li>
<li>Tendons and aponeuroses heal slowly because they are poorly vascularized. <b>Achilles tendon rupture</b> gives a "pop" and a positive Thompson test (squeezing the calf does not plantar flex the foot).</li>
<li><b>IM injections</b> go into muscle because its rich capillary network absorbs drugs faster than subcutaneous tissue.</li>
</ul>`,
        `<p>The extracellular matrix of muscle transmits force laterally as well as longitudinally: costameres link Z discs through the dystrophin-glycoprotein complex to laminin-211 in the basal lamina. Loss of dystrophin (Duchenne, X-linked, frameshift deletions) makes the sarcolemma fragile under eccentric load, causing calcium influx, necrosis and fibrofatty replacement. Exon-skipping antisense oligonucleotides (eteplirsen and others) restore a reading frame for a shortened dystrophin, and a micro-dystrophin AAV gene therapy (delandistrogene moxeparvovec) received FDA approval, though its functional benefit in confirmatory trials has been debated and safety concerns, including deaths from acute liver failure, have restricted its use in some patients.</p>
<p>Pennation angle trades shortening velocity and excursion for force: physiological cross-sectional area (PCSA), not anatomical size, predicts maximal force. Fascia is now recognized as a sensory organ with dense free nerve endings, a proposed contributor to myofascial pain.</p>`,
      ],
      remember: 'Wrappings outside to inside: "Epi, Peri, Endo" = "Every Proper Entrance" (Epimysium, Perimysium, Endomysium). Muscle > Fascicle > Fiber > Myofibril > Filament: "My Fat Fish Makes Fillets."',
    },
    {
      id: 'sarcomere',
      title: 'The sarcomere',
      figure: 'sarcomere',
      levels: [
        `<p>Inside each tiny muscle string are two kinds of even tinier threads lined up next to each other. The thick threads have little arms. When you want to move, the little arms grab the thin threads and pull them closer, like hands pulling a rope. Everything gets a little shorter, and your muscle squeezes.</p>`,
        `<p>A <b>sarcomere</b> is the smallest unit of a muscle that can contract. Myofibrils are long chains of sarcomeres lined up end to end.</p>
<ul>
<li>Each sarcomere runs from one <b>Z disc</b> to the next.</li>
<li><b>Thin filaments</b> are mostly <b>actin</b> and attach to the Z discs.</li>
<li><b>Thick filaments</b> are made of <b>myosin</b> and sit in the middle.</li>
</ul>
<p>The overlapping thick and thin filaments create the stripes (striations) you see in skeletal and cardiac muscle. When a muscle contracts, the thin filaments slide toward the center, and the sarcomere gets shorter.</p>`,
        `<p><b>Bands and zones:</b></p>
<ul>
<li><b>A band</b>: the full length of the thick filaments (dArk). Its length does not change during contraction.</li>
<li><b>I band</b>: thin filaments only (lIght). It is cut in half by the Z disc and <b>shortens</b> in contraction.</li>
<li><b>H zone</b>: center of the A band with thick filaments only. It <b>shortens or disappears</b> in contraction.</li>
<li><b>M line</b>: middle of the sarcomere, where proteins hold the thick filaments together.</li>
<li><b>Z disc</b>: anchors thin filaments and marks the sarcomere's ends.</li>
</ul>
<p><b>Proteins:</b></p>
<ul>
<li><b>Myosin</b>: each molecule has a tail and two <b>heads</b> that bind actin and split ATP (ATPase).</li>
<li><b>Actin</b>: has <b>myosin-binding sites</b>.</li>
<li><b>Tropomyosin</b>: a strand that covers actin's binding sites at rest.</li>
<li><b>Troponin</b>: a complex that holds tropomyosin in place and binds <b>Ca<sup>2+</sup></b>. When calcium binds troponin, tropomyosin moves and the binding sites are exposed.</li>
<li><b>Titin</b>: a giant elastic protein that anchors myosin to the Z disc and helps the sarcomere spring back.</li>
</ul>`,
        `<p>Sarcomere proteins in nursing practice:</p>
<ul>
<li><b>Troponin</b> (cardiac troponin I and T) is the preferred blood test for <b>myocardial infarction</b>. Cardiac troponins differ slightly from skeletal ones, so they are heart-specific. High-sensitivity troponin rises within about 1 to 3 hours and stays elevated for 7 to 14 days. Expect serial draws (for example at 0 and 1 to 3 hours).</li>
<li><b>Creatine kinase (CK)</b> rises with skeletal muscle damage: rhabdomyolysis, crush injuries, statin myopathy, IM injections and vigorous exercise.</li>
<li>Hypertrophic cardiomyopathy, a leading cause of sudden cardiac death in young athletes, is most often caused by mutations in sarcomere proteins (myosin, myosin-binding protein C).</li>
</ul>`,
        `<p>Titin, the largest known protein (about 34,000 amino acids), acts as a molecular spring setting passive tension and as a mechanosensor; truncating TTN variants are the most common genetic cause of dilated cardiomyopathy. Nebulin acts as a thin-filament ruler in skeletal muscle; its mutations cause nemaline myopathy.</p>
<p>Hypertrophic cardiomyopathy results largely from MYH7 and MYBPC3 mutations that increase the number of myosin heads in the active "disordered relaxed" state rather than the energy-sparing "super-relaxed" state, causing hypercontractility and impaired relaxation. Mavacamten and aficamten, cardiac myosin inhibitors, stabilize the super-relaxed state, reducing left ventricular outflow tract gradients; trials (EXPLORER-HCM, SEQUOIA-HCM) improved symptoms and exercise capacity, with echocardiographic monitoring required because of risk of systolic dysfunction. Omecamtiv mecarbil, by contrast, is a myosin activator studied in heart failure with reduced ejection fraction.</p>`,
      ],
      clinical: `<p><b>Rhabdomyolysis alert:</b> a client found on the floor after a long down-time with muscle pain, weakness and dark tea-colored urine needs a CK level, urinalysis, potassium check (dying muscle releases K<sup>+</sup>, risking dysrhythmias), and aggressive IV fluids. Monitor urine output closely.</p>`,
      remember: 'A band = dArk and never chAnges length. I band = lIght and shrInks. H zone: "H is in the Heart (center) and Hides during contraction." Z disc = the end of the sarcomere, "Z is the end of the alphabet." Troponin "TRaps" calcium, tropomyosin "covers the MYOSIN spots."',
    },
  ],
  flashcards: [
    { front: 'Three types of muscle tissue', back: 'Skeletal (voluntary, striated), cardiac (involuntary, striated, intercalated discs), smooth (involuntary, nonstriated).' },
    { front: 'Four functions of muscle', back: 'Movement, posture, joint stability, heat production.' },
    { front: 'Four properties of muscle tissue', back: 'Excitability, contractility, extensibility, elasticity.' },
    { front: 'Intercalated discs', back: 'Junctions between cardiac muscle cells with gap junctions and desmosomes, letting the heart contract as a unit.' },
    { front: 'Epimysium, perimysium, endomysium', back: 'Wrap the whole muscle, each fascicle, and each fiber, respectively.' },
    { front: 'Fascicle', back: 'Bundle of muscle fibers wrapped in perimysium.' },
    { front: 'Tendon vs aponeurosis', back: 'Tendon: cord of dense regular tissue attaching muscle to bone. Aponeurosis: broad flat sheet.' },
    { front: 'Sarcolemma', back: 'Plasma membrane of a muscle fiber.' },
    { front: 'Sarcoplasmic reticulum', back: 'Smooth ER of a muscle fiber that stores and releases calcium.' },
    { front: 'T tubules', back: 'Inward extensions of the sarcolemma carrying action potentials deep into the fiber.' },
    { front: 'Triad', back: 'One T tubule plus two terminal cisternae of the SR.' },
    { front: 'Myoglobin', back: 'Red oxygen-storing protein in muscle; leaks into urine in rhabdomyolysis.' },
    { front: 'Sarcomere', back: 'Contractile unit from Z disc to Z disc.' },
    { front: 'What shortens in contraction?', back: 'I band and H zone shorten; A band stays the same length.' },
    { front: 'Role of troponin', back: 'Binds calcium, shifting tropomyosin off actin\'s myosin-binding sites.' },
    { front: 'Role of tropomyosin', back: 'Covers myosin-binding sites on actin at rest.' },
    { front: 'Titin', back: 'Giant elastic protein anchoring myosin to the Z disc; gives passive tension and recoil.' },
    { front: 'Best lab marker for myocardial infarction', back: 'Cardiac troponin (I or T).' },
    { front: 'Rhabdomyolysis signs and labs', back: 'Muscle pain, weakness, dark tea-colored urine; very high CK; hyperkalemia; risk of acute kidney injury.' },
  ],
};
