export default {
  id: 'spinal-cord',
  title: 'Spinal Cord, Spinal Nerves and Reflexes',
  summary: 'The spinal cord\'s structure and tracts, spinal nerves and plexuses, dermatomes and reflexes.',
  objectives: [
    'Describe the gross anatomy and cross-sectional structure of the spinal cord.',
    'Identify major ascending and descending tracts and where they cross.',
    'Describe spinal nerves, the major plexuses and dermatomes.',
    'Describe the components of a reflex arc and common clinical reflexes.',
  ],
  sections: [
    {
      id: 'cord-anatomy',
      title: 'The spinal cord and its tracts',
      figure: 'spinalCord',
      levels: [
        `<p>Your <b>spinal cord</b> is a thick bundle of nerves that runs down the middle of your backbone, like a cable inside a protective tube. It carries messages up to your brain and down to your body. If it gets badly hurt, messages can't get through, and parts of the body below the injury may stop moving or feeling.</p>`,
        `<p>The <b>spinal cord</b> runs from the base of the brain (the medulla) through the vertebral canal to about the level of the <b>first or second lumbar vertebra</b>. Below that, a bundle of nerve roots called the <b>cauda equina</b> ("horse's tail") continues down.</p>
<p>In cross-section, the cord has:</p>
<ul>
<li><b>Gray matter</b> in the center shaped like a butterfly or the letter H. The <b>dorsal (posterior) horns</b> receive sensory signals; the <b>ventral (anterior) horns</b> contain motor neurons.</li>
<li><b>White matter</b> around the outside, made of <b>tracts</b> (bundles of axons) that carry signals <b>up</b> to the brain (ascending, sensory) or <b>down</b> from the brain (descending, motor).</li>
</ul>
<p>The cord has two jobs: <b>conduct signals</b> between the brain and body, and handle <b>reflexes</b> on its own.</p>`,
        `<p><b>Gross anatomy</b>: the cord has <b>cervical</b> and <b>lumbar enlargements</b> (nerve supply to the limbs) and ends at the <b>conus medullaris</b> (L1 to L2 in adults). The <b>filum terminale</b> (pia) anchors it to the coccyx. It is covered by the same three meninges as the brain.</p>
<p><b>Gray matter</b>: dorsal horns (sensory interneurons), ventral horns (somatic motor neurons), and <b>lateral horns</b> (T1 to L2; sympathetic preganglionic neurons). The central canal contains CSF.</p>
<p><b>Major tracts</b>:</p>
<table><tr><th>Tract</th><th>Carries</th><th>Crosses (decussates)</th></tr>
<tr><td>Dorsal column (fasciculus gracilis and cuneatus)</td><td>Fine touch, vibration, proprioception</td><td>Medulla</td></tr>
<tr><td>Spinothalamic (anterolateral)</td><td>Pain, temperature, crude touch</td><td>Spinal cord, near entry level</td></tr>
<tr><td>Spinocerebellar</td><td>Unconscious proprioception to cerebellum</td><td>Mostly does not cross to the opposite cerebellum</td></tr>
<tr><td>Lateral corticospinal (pyramidal)</td><td>Voluntary motor control</td><td>Medulla (pyramids)</td></tr></table>
<p>Motor pathways use an <b>upper motor neuron</b> (cortex to cord) and a <b>lower motor neuron</b> (ventral horn to muscle).</p>`,
        `<p><b>Spinal cord injury (SCI)</b> nursing:</p>
<ul>
<li><b>Level matters</b>: C1 to C4 injuries may need a ventilator; C5 and below keep diaphragm function but intercostals may be lost. <b>Quadriplegia (tetraplegia)</b> follows cervical injury; <b>paraplegia</b> follows thoracic or lumbar injury.</li>
<li><b>Spinal shock</b>: right after injury, loss of all reflexes, flaccid paralysis and bowel and bladder function below the injury; can last days to weeks.</li>
<li><b>Neurogenic shock</b> (injuries at or above T6): loss of sympathetic tone causes <b>hypotension and bradycardia</b> with warm, dry skin. Treat with fluids, vasopressors and atropine.</li>
<li><b>Autonomic dysreflexia</b> (injury at or above T6): a noxious stimulus below the injury (most often a <b>full bladder</b>, then constipation, tight clothing, or pressure injury) triggers <b>severe hypertension</b>, pounding headache, flushing and sweating above the injury and bradycardia. <b>Actions: sit the client up</b>, loosen clothing, find and remove the cause (check the catheter for kinks, bladder scan), and give antihypertensives if needed. It is an emergency because it can cause stroke.</li>
<li><b>Brown-Sequard syndrome</b> (half-cord injury): same-side loss of motor and fine touch, opposite-side loss of pain and temperature.</li>
<li><b>Cauda equina syndrome</b> (from severe disc herniation): saddle numbness, urinary retention or incontinence, and leg weakness. Surgical emergency.</li>
</ul>`,
        `<p>Acute SCI care emphasizes avoiding secondary injury: maintain MAP of about 85 to 90 mm Hg for the first several days (evidence moderate), early decompression within 24 hours when feasible (STASCIS and pooled analyses show better neurologic recovery), and avoidance of routine high-dose methylprednisolone given modest benefit and increased complications. The ASIA Impairment Scale (A to E) classifies completeness based on sacral sparing; incomplete injuries have far better prognosis.</p>
<p>Recovery research includes epidural electrical stimulation targeting dorsal roots, which has enabled some people with chronic complete motor paralysis to stand and step with training, and a brain-spine interface that links cortical decoding to spinal stimulation to restore volitional walking. Brown-Sequard pattern follows from where tracts cross: dorsal columns and corticospinal tracts decussate in the medulla, while spinothalamic fibers cross within one or two segments of entry. Central cord syndrome (often hyperextension in older adults with cervical stenosis) affects arms more than legs because cervical fibers lie medially in the lateral corticospinal tract.</p>`,
      ],
      clinical: `<p><b>Autonomic dysreflexia</b> in a client with an injury at T6 or above: sudden severe hypertension, pounding headache and flushing. <b>Sit them up first</b>, then check the bladder and catheter. Most episodes stop once the trigger is removed.</p>`,
      remember: 'Dorsal = sensory in ("Dorsal = Detects"); Ventral = motor out ("Ventral = Voluntary moVement"). "Spinothalamic: Pain and Temperature cross right away; Dorsal columns and motor cross in the medulla." Autonomic dysreflexia: "Sit up, Search the bladder."',
    },
    {
      id: 'spinal-nerves',
      title: 'Spinal nerves, plexuses and dermatomes',
      levels: [
        `<p>Lots of nerves branch out from your spinal cord, one pair at each level of your backbone, like branches from a tree trunk. Some of them weave together into tangles that then send nerves into your arms and legs. Each nerve takes care of feeling on its own stripe of skin.</p>`,
        `<p>There are <b>31 pairs of spinal nerves</b>: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal. Each spinal nerve is <b>mixed</b>: it carries both sensory and motor fibers.</p>
<ul>
<li>Each nerve forms from a <b>dorsal root</b> (sensory, with a <b>dorsal root ganglion</b> holding sensory cell bodies) and a <b>ventral root</b> (motor).</li>
<li>Nerves to the limbs first weave together in networks called <b>plexuses</b>: <b>cervical</b> (neck, diaphragm), <b>brachial</b> (arm), <b>lumbar</b> (front of thigh) and <b>sacral</b> (back of thigh, leg, foot).</li>
<li>A <b>dermatome</b> is the area of skin supplied by one spinal nerve.</li>
</ul>`,
        `<p><b>Structure of a nerve</b>: each axon is wrapped in <b>endoneurium</b>, fascicles in <b>perineurium</b>, and the whole nerve in <b>epineurium</b>. After the roots join, a spinal nerve splits into a <b>dorsal ramus</b> (back muscles and skin) and a <b>ventral ramus</b> (front and sides of the trunk and the limbs). Thoracic ventral rami form the <b>intercostal nerves</b> and do not form plexuses.</p>
<p><b>Plexuses and key nerves</b>:</p>
<ul>
<li><b>Cervical (C1 to C5)</b>: <b>phrenic nerve</b> (C3 to C5) to the diaphragm.</li>
<li><b>Brachial (C5 to T1)</b>: <b>axillary</b> (deltoid), <b>musculocutaneous</b> (biceps), <b>radial</b> (extensors of the arm and wrist), <b>median</b> (forearm flexors, thumb), <b>ulnar</b> (intrinsic hand muscles, pinky side).</li>
<li><b>Lumbar (L1 to L4)</b>: <b>femoral</b> (quadriceps, front of thigh) and <b>obturator</b> (adductors).</li>
<li><b>Sacral (L4 to S4)</b>: <b>sciatic</b> (the largest nerve; splits into tibial and common fibular nerves), and <b>pudendal</b> (perineum, external sphincters).</li>
</ul>
<p><b>Landmark dermatomes</b>: C6 thumb, C7 middle finger, C8 little finger, <b>T4 nipple</b> line, <b>T10 umbilicus</b>, L1 inguinal area, L4 medial leg and big toe area, L5 top of the foot, S1 lateral foot and sole.</p>`,
        `<p>Clinical connections:</p>
<ul>
<li><b>Shingles</b> (herpes zoster) follows one dermatome on one side because the virus reactivates in one dorsal root ganglion. Teach about the shingles vaccine for adults 50 and older (and immunocompromised adults 19 and older). Lesions are contagious to people who have not had chickenpox until crusted.</li>
<li><b>Carpal tunnel syndrome</b> compresses the <b>median nerve</b> at the wrist: numbness of the thumb, index and middle fingers, worse at night; positive Phalen and Tinel signs.</li>
<li><b>Sciatica</b>: pain radiating down the back of the leg, often from an L4 to S1 disc herniation compressing a nerve root.</li>
<li><b>Epidural and spinal anesthesia</b> levels are checked by dermatome using ice or a pinprick; a block rising above T4 can affect breathing and blood pressure.</li>
<li><b>Brachial plexus injury</b> at birth (Erb palsy, C5 to C6) leaves the arm hanging with the hand turned in ("waiter's tip").</li>
<li><b>Crutch palsy</b>: leaning on crutches compresses the radial nerve in the axilla. Teach weight-bearing on the hands.</li>
</ul>`,
        `<p>Dermatome maps vary between individuals and between published charts (Foerster vs Keegan-Garrett), with substantial overlap, so a single root lesion often produces less sensory loss than expected; myotomes and reflexes add localization (C5 biceps, C6 brachioradialis, C7 triceps, L4 patellar, S1 Achilles). Peripheral nerve injury is graded by Seddon (neurapraxia, axonotmesis, neurotmesis) or Sunderland (five degrees); neurapraxia recovers fully in weeks, whereas neurotmesis needs surgical repair and recovers incompletely.</p>
<p>The recombinant zoster vaccine (two doses) is about 90% effective against shingles and postherpetic neuralgia and has replaced the live vaccine; observational studies have linked it with a reduced risk of dementia, a finding under active investigation. Regional anesthesia increasingly uses ultrasound-guided fascial plane blocks (erector spinae, PENG, TAP) that target nerves within muscle layers rather than at the plexus.</p>`,
      ],
      remember: 'Spinal nerves "8, 12, 5, 5, 1" like a breakfast, lunch, dinner schedule (C at 8, T at 12, L at 5, S at 5, plus one coccygeal). "C3, 4, 5 keeps the diaphragm alive." "T4 at the teat, T10 at the belly butTEN." Carpal tunnel = Median nerve ("the median is the middle of the wrist").',
    },
    {
      id: 'reflexes',
      title: 'Reflexes',
      figure: 'reflexArc',
      levels: [
        `<p>When you touch something hot, your hand jerks back before you even think "ouch!" That is a <b>reflex</b>. Your spinal cord makes the decision all by itself, super fast, to keep you safe. Your brain finds out a moment later.</p>`,
        `<p>A <b>reflex</b> is a fast, automatic, unplanned response to a stimulus. Many are handled by the spinal cord without waiting for the brain.</p>
<p>A <b>reflex arc</b> has five parts:</p>
<ol>
<li><b>Receptor</b>: detects the stimulus (like heat or stretch).</li>
<li><b>Sensory neuron</b>: carries the signal to the spinal cord.</li>
<li><b>Integration center</b>: in the spinal cord or brainstem (sometimes an interneuron).</li>
<li><b>Motor neuron</b>: carries the command out.</li>
<li><b>Effector</b>: the muscle or gland that responds.</li>
</ol>
<p>Examples: the <b>knee-jerk</b> (patellar) reflex, pulling your hand from a hot stove, blinking when something touches your eye, and the gag reflex.</p>`,
        `<p><b>Types of reflexes</b>:</p>
<ul>
<li><b>Stretch reflex</b> (monosynaptic): tapping a tendon stretches the muscle; <b>muscle spindles</b> send signals directly to motor neurons, and the same muscle contracts. Example: patellar reflex (L2 to L4). The antagonist relaxes (<b>reciprocal inhibition</b>).</li>
<li><b>Golgi tendon reflex</b>: <b>Golgi tendon organs</b> sense excessive tension and cause the muscle to relax, protecting the tendon.</li>
<li><b>Withdrawal (flexor) reflex</b> (polysynaptic): a painful stimulus causes flexors to pull the limb away.</li>
<li><b>Crossed extensor reflex</b>: while one leg withdraws from a painful stimulus, the opposite leg extends to hold your weight.</li>
<li><b>Superficial reflexes</b>: elicited by stroking the skin, such as the plantar reflex.</li>
</ul>
<p>Reflexes can be <b>somatic</b> (skeletal muscle) or <b>autonomic</b> (visceral, such as pupil, baroreceptor and bladder-emptying reflexes). <b>Innate</b> reflexes are inborn; <b>acquired</b> reflexes are learned through practice.</p>
<p><b>Deep tendon reflexes</b> are graded 0 (absent), 1+ (diminished), <b>2+ (normal)</b>, 3+ (brisk), and 4+ (very brisk with clonus).</p>`,
        `<p>Reflex testing in nursing practice:</p>
<ul>
<li><b>Babinski sign</b>: stroking the sole makes the big toe go <b>up</b> and the toes fan out. This is <b>normal in infants</b> up to about age 1 to 2 but in adults signals <b>upper motor neuron</b> damage (stroke, spinal cord injury, brain tumor). The normal adult response is toes curling down.</li>
<li><b>Magnesium sulfate</b> for preeclampsia: check deep tendon reflexes, respirations and urine output regularly. <b>Loss of patellar reflexes</b> is an early sign of magnesium toxicity; stop the infusion and have <b>calcium gluconate</b> ready.</li>
<li><b>Hyperreflexia and clonus</b> may signal worsening preeclampsia, hypocalcemia, serotonin syndrome or upper motor neuron injury.</li>
<li><b>Hyporeflexia</b> occurs with hypothyroidism, hypermagnesemia, hypokalemia, and lower motor neuron or peripheral nerve disease (Guillain-Barre).</li>
<li><b>Newborn reflexes</b> (Moro, rooting, sucking, palmar grasp, stepping) show normal neurologic development and disappear on schedule; persistence can signal a problem.</li>
<li><b>Brain death</b> assessment includes absent brainstem reflexes (pupillary, corneal, gag, cough, oculocephalic) and an apnea test; spinal reflexes can persist.</li>
</ul>`,
        `<p>Stretch reflex gain is not fixed: gamma motor neurons set muscle spindle sensitivity (alpha-gamma coactivation), and descending pathways modulate reflex excitability. Upper motor neuron lesions remove descending inhibition (especially reticulospinal), causing spasticity, hyperreflexia, clonus and the Babinski sign, which reflects disinhibition of a primitive flexor withdrawal synergy normally suppressed by the maturing corticospinal tract. The Jendrassik maneuver (clenching teeth or hooking fingers) reinforces reflexes via increased fusimotor drive and reduced presynaptic inhibition.</p>
<p>Spasticity treatment targets these mechanisms: baclofen (GABA-B agonist, oral or intrathecal; abrupt withdrawal of intrathecal baclofen causes a life-threatening syndrome with fever, rigidity and seizures), tizanidine (alpha-2 agonist), and botulinum toxin for focal spasticity. Selective dorsal rhizotomy reduces afferent drive in cerebral palsy.</p>`,
      ],
      remember: 'Reflex arc "Real Smart Interns Make Errors" (Receptor, Sensory neuron, Integration center, Motor neuron, Effector). DTR grading: "2+ is normal, like a couple." Babinski: "toes up = brain messed up (unless you\'re a baby)." Magnesium: "no reflexes, no more mag."',
    },
  ],
  flashcards: [
    { front: 'Where does the adult spinal cord end?', back: 'Conus medullaris at about L1 to L2; cauda equina continues below.' },
    { front: 'Dorsal vs ventral horn', back: 'Dorsal: sensory input. Ventral: motor neuron cell bodies.' },
    { front: 'Lateral horn', back: 'Sympathetic preganglionic neurons, T1 to L2.' },
    { front: 'Spinothalamic tract', back: 'Pain and temperature; crosses in the spinal cord near entry.' },
    { front: 'Dorsal column pathway', back: 'Fine touch, vibration, proprioception; crosses in the medulla.' },
    { front: 'Lateral corticospinal tract', back: 'Voluntary motor; crosses in the medullary pyramids.' },
    { front: 'Neurogenic shock signs', back: 'Hypotension, bradycardia, warm dry skin (injury at or above T6).' },
    { front: 'Autonomic dysreflexia first action', back: 'Sit the client up, then find and remove the trigger (usually bladder).' },
    { front: 'Brown-Sequard syndrome', back: 'Same-side motor and fine touch loss; opposite-side pain and temperature loss.' },
    { front: 'Cauda equina syndrome', back: 'Saddle anesthesia, bladder dysfunction, leg weakness; surgical emergency.' },
    { front: 'Number of spinal nerve pairs', back: '31: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.' },
    { front: 'Dorsal vs ventral root', back: 'Dorsal: sensory (with dorsal root ganglion). Ventral: motor.' },
    { front: 'Four plexuses', back: 'Cervical, brachial, lumbar, sacral.' },
    { front: 'Phrenic nerve origin', back: 'C3 to C5 (cervical plexus); supplies the diaphragm.' },
    { front: 'Nerve in carpal tunnel syndrome', back: 'Median nerve.' },
    { front: 'Largest nerve in the body', back: 'Sciatic nerve (sacral plexus).' },
    { front: 'Dermatome landmarks', back: 'T4 nipple line, T10 umbilicus, C6 thumb, L5 top of foot, S1 lateral foot.' },
    { front: 'Five parts of a reflex arc', back: 'Receptor, sensory neuron, integration center, motor neuron, effector.' },
    { front: 'Monosynaptic reflex example', back: 'Patellar (knee-jerk) stretch reflex.' },
    { front: 'Normal deep tendon reflex grade', back: '2+.' },
    { front: 'Positive Babinski in an adult means', back: 'Upper motor neuron damage.' },
    { front: 'Early sign of magnesium toxicity', back: 'Loss of deep tendon reflexes; antidote is calcium gluconate.' },
  ],
};
