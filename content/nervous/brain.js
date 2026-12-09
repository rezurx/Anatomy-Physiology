export default {
  id: 'brain',
  title: 'The Brain and Cranial Nerves',
  summary: 'Brain regions and their jobs, how the brain is protected, and the 12 cranial nerves.',
  objectives: [
    'Identify the lobes of the cerebrum and the functions of major cortical areas.',
    'Describe the diencephalon, brainstem and cerebellum.',
    'Describe the meninges, ventricles and CSF flow, and the blood-brain barrier.',
    'Name the 12 cranial nerves, their functions and how to test them.',
  ],
  sections: [
    {
      id: 'brain-regions',
      title: 'Regions of the brain',
      figure: 'brain',
      levels: [
        `<p>Your brain has different parts that do different jobs, like rooms in a house. The big wrinkly top part is where you think, see, hear, remember and decide to move. The little part in the back helps you balance so you don't fall over. And the stalk at the bottom keeps you breathing and your heart beating, even while you sleep.</p>`,
        `<p>The brain has four main parts:</p>
<ul>
<li><b>Cerebrum</b>: the largest part, split into <b>left and right hemispheres</b> joined by the <b>corpus callosum</b>. Its wrinkled outer layer, the <b>cerebral cortex</b>, handles thinking, memory, language, voluntary movement and senses. Each hemisphere controls the <b>opposite</b> side of the body.</li>
<li><b>Diencephalon</b>: includes the <b>thalamus</b> (relay station for sensory signals) and the <b>hypothalamus</b> (controls body temperature, hunger, thirst and hormones through the pituitary gland).</li>
<li><b>Brainstem</b>: the <b>midbrain</b>, <b>pons</b> and <b>medulla oblongata</b>. It controls breathing, heart rate, blood pressure and reflexes like swallowing and coughing.</li>
<li><b>Cerebellum</b>: coordinates movement, balance and posture.</li>
</ul>
<p>The cerebrum has four main <b>lobes</b>: <b>frontal</b> (thinking, planning, personality, movement, speech production), <b>parietal</b> (touch, body awareness), <b>temporal</b> (hearing, memory, understanding language) and <b>occipital</b> (vision).</p>`,
        `<p><b>Cerebral surface</b>: ridges are <b>gyri</b>, grooves are <b>sulci</b>, and deep grooves are <b>fissures</b>. The <b>central sulcus</b> separates frontal and parietal lobes; the <b>lateral sulcus</b> separates the temporal lobe. The <b>insula</b> is hidden deep in the lateral sulcus.</p>
<p><b>Key cortical areas</b>:</p>
<ul>
<li><b>Primary motor cortex</b> (precentral gyrus, frontal lobe): voluntary movement, mapped as a "homunculus" with big areas for hands and face.</li>
<li><b>Primary somatosensory cortex</b> (postcentral gyrus, parietal lobe): touch, pain, temperature, proprioception.</li>
<li><b>Broca area</b> (usually left frontal lobe): speech production.</li>
<li><b>Wernicke area</b> (usually left temporal lobe): language comprehension.</li>
<li><b>Prefrontal cortex</b>: judgment, planning, personality, impulse control.</li>
<li><b>Primary visual cortex</b> (occipital) and <b>primary auditory cortex</b> (temporal).</li>
</ul>
<p><b>Deep structures</b>: <b>basal nuclei (ganglia)</b> fine-tune movement; the <b>limbic system</b> (hippocampus for forming memories, amygdala for fear and emotion) handles emotion and memory.</p>
<p><b>Brainstem</b>: the <b>midbrain</b> has visual and auditory reflex centers and the substantia nigra (dopamine); the <b>pons</b> relays between cerebrum and cerebellum and helps regulate breathing; the <b>medulla</b> contains the cardiovascular and respiratory centers and reflex centers for vomiting, coughing, sneezing and swallowing. The <b>reticular formation</b> runs through the brainstem and keeps the cortex awake (reticular activating system).</p>
<p><b>Cerebellum</b> compares intended movement with actual movement and corrects it; it affects the <b>same</b> side of the body.</p>`,
        `<p>Brain regions and nursing assessment:</p>
<ul>
<li><b>Stroke</b> signs depend on location. Use <b>BE FAST</b>: Balance, Eyes, Face drooping, Arm weakness, Speech difficulty, Time to call. Note the time last known well; clot-busting drugs (alteplase, tenecteplase) are usually given within 4.5 hours for eligible clients.</li>
<li><b>Left hemisphere</b> stroke: right-sided weakness, <b>aphasia</b> (Broca: expressive, knows what to say but can't get it out; Wernicke: receptive, fluent but meaningless speech), slow and cautious behavior.</li>
<li><b>Right hemisphere</b> stroke: left-sided weakness, <b>left neglect</b>, impulsivity and poor judgment, spatial problems. These clients are a high fall risk because they overestimate their abilities.</li>
<li><b>Frontal lobe injury</b> changes personality and judgment. <b>Cerebellar</b> problems cause ataxia (wide-based unsteady gait), intention tremor and a positive finger-to-nose test. Alcohol intoxication produces similar signs.</li>
<li>The <b>brainstem</b> controls vital signs, so brainstem compression from swelling causes <b>Cushing triad</b>: rising systolic BP with widened pulse pressure, bradycardia and irregular respirations, a late sign of herniation.</li>
<li><b>Hypothalamus</b> injury can cause temperature instability and diabetes insipidus (huge urine output).</li>
</ul>`,
        `<p>Modern neuroscience views brain function as distributed networks rather than isolated centers: the default mode, salience and central executive networks are identifiable with resting-state fMRI, and network disruption correlates with delirium, depression and dementia. Broca and Wernicke areas are nodes in a dorsal and ventral language stream connected by the arcuate fasciculus; conduction aphasia (impaired repetition) reflects damage to this pathway.</p>
<p>Stroke treatment has expanded: endovascular thrombectomy for large vessel occlusions benefits selected patients up to 24 hours (DAWN, DEFUSE 3), and trials (SELECT2, ANGEL-ASPECT) extended benefit to large core infarcts. Tenecteplase has become a preferred thrombolytic given as a single bolus. The cerebellum is increasingly recognized for cognitive and affective roles (cerebellar cognitive affective syndrome), contributing to executive function, language and emotional regulation via cerebello-thalamo-cortical loops.</p>`,
      ],
      remember: 'Lobes "Frontal = Future planning and Forward movement; Parietal = Perception of touch; Temporal = Tunes (hearing) and memory; Occipital = Optics." Broca = Broken speech (expressive); Wernicke = Word salad (receptive). Cerebellum controls the same side; cerebrum controls the opposite side.',
    },
    {
      id: 'brain-protection',
      title: 'Meninges, CSF and the blood-brain barrier',
      levels: [
        `<p>Your brain is soft, like tofu, so it needs lots of protection. First there is your hard skull. Under that are three thin covering layers. Then your brain floats in a clear liquid that cushions it like a pillow. Your brain even has a special gate that keeps a lot of germs and harmful stuff in the blood from getting in.</p>`,
        `<p>The brain and spinal cord are protected by:</p>
<ul>
<li><b>Bone</b>: the skull and vertebral column.</li>
<li><b>Meninges</b>: three membranes. From outside in: <b>dura mater</b> (tough), <b>arachnoid mater</b> (web-like), and <b>pia mater</b> (delicate, clings to the brain).</li>
<li><b>Cerebrospinal fluid (CSF)</b>: a clear fluid that cushions the brain and spinal cord, helps it float, and carries nutrients and wastes. It is made in the <b>ventricles</b> (hollow spaces in the brain).</li>
<li>The <b>blood-brain barrier (BBB)</b>: tightly sealed capillaries that keep many substances in the blood out of the brain.</li>
</ul>`,
        `<p><b>Meninges and spaces</b>: the <b>epidural space</b> (between skull and dura; a real space in the spinal canal used for epidurals), <b>subdural space</b> (between dura and arachnoid), and <b>subarachnoid space</b> (between arachnoid and pia; filled with CSF and large blood vessels). The dura forms folds (falx cerebri, tentorium cerebelli) and venous sinuses.</p>
<p><b>CSF</b> is produced mainly by the <b>choroid plexus</b> (capillaries covered by ependymal cells) in the ventricles: about 500 mL per day, with about 150 mL present at any time. Flow: <b>lateral ventricles</b> → interventricular foramen → <b>third ventricle</b> → cerebral aqueduct → <b>fourth ventricle</b> → subarachnoid space (and central canal) → reabsorbed into venous blood by <b>arachnoid granulations</b> in the dural venous sinuses.</p>
<p><b>Blood-brain barrier</b>: brain capillary endothelial cells joined by <b>tight junctions</b>, with a thick basement membrane and astrocyte foot processes. Water, O<sub>2</sub>, CO<sub>2</sub>, and lipid-soluble substances (alcohol, nicotine, anesthetics) cross easily; glucose and amino acids use carriers. Some areas lack a BBB (for example near the hypothalamus and vomiting center) so they can sense blood chemistry.</p>`,
        `<p>Protection-related emergencies:</p>
<ul>
<li><b>Epidural hematoma</b>: arterial bleed (often middle meningeal artery after a temporal skull fracture). Classic course: brief loss of consciousness, a <b>lucid interval</b>, then rapid decline. Emergency surgery.</li>
<li><b>Subdural hematoma</b>: venous bleed, can be slow, especially in older adults and people on anticoagulants or with heavy alcohol use. Watch for gradual confusion days to weeks after even a minor fall.</li>
<li><b>Subarachnoid hemorrhage</b>: often a ruptured aneurysm, "worst headache of my life."</li>
<li><b>Increased intracranial pressure (ICP)</b>: normal is about 5 to 15 mm Hg. Early signs: <b>change in level of consciousness</b> (the most sensitive), restlessness, headache. Late: pupil changes, Cushing triad, posturing. Nursing: head of bed 30 degrees, head midline, avoid hip flexion, avoid suctioning longer than 10 seconds, keep a quiet environment, prevent straining.</li>
<li><b>Meningitis</b>: fever, headache, stiff neck, photophobia, positive <b>Kernig</b> and <b>Brudzinski</b> signs. Bacterial meningitis needs <b>droplet precautions</b> and antibiotics fast. A <b>petechial rash</b> suggests meningococcal disease.</li>
<li><b>Hydrocephalus</b>: CSF builds up; infants show an enlarging head and bulging fontanel; treated with a <b>VP shunt</b>.</li>
<li><b>Lumbar puncture</b>: have the client curl into a fetal position; afterward, monitor for headache and CSF leak.</li>
</ul>`,
        `<p>The Monro-Kellie doctrine holds that because the skull is rigid, any increase in blood, CSF or brain volume must be offset by a decrease in another; compensation (CSF shift into the spinal canal, venous blood displacement) is exhausted at the steep part of the pressure-volume curve. Cerebral perfusion pressure equals MAP minus ICP; guidelines target CPP around 60 to 70 mm Hg and treat sustained ICP above about 22 mm Hg in traumatic brain injury. Hyperosmolar therapy (mannitol, hypertonic saline) and brief hyperventilation are temporizing measures; decompressive craniectomy reduces mortality but increases survival with severe disability (RESCUEicp).</p>
<p>The BBB limits more than 98% of small-molecule drugs and nearly all biologics; strategies to cross it include receptor-mediated transcytosis via transferrin receptor (used in antibody "shuttles"), focused ultrasound with microbubbles to transiently open tight junctions, and intrathecal delivery (nusinersen for spinal muscular atrophy). Meningeal lymphatic vessels, rediscovered in 2015, drain CSF macromolecules to cervical lymph nodes and may contribute to neuroinflammation and amyloid clearance.</p>`,
      ],
      clinical: `<p><b>Earliest sign of increased ICP</b> is a change in level of consciousness (restlessness, confusion, new drowsiness). Pupil changes and Cushing triad are <b>late</b> signs. Report early changes right away.</p>`,
      remember: 'Meninges outside in: "DAP" ("the brain wears a DAPper hat": Dura, Arachnoid, Pia). Dura = "durable"; Pia = "pious, clings tight." Cushing triad "BBR": high BP (wide pulse pressure), Bradycardia, irregular Respirations.',
    },
    {
      id: 'cranial-nerves',
      title: 'The cranial nerves',
      levels: [
        `<p>Besides the spinal cord, your brain has 12 pairs of special nerves that come straight out of it. They help you smell, see, move your eyes, feel your face, chew, hear, taste, swallow and shrug your shoulders. One of them even wanders down to your heart and tummy!</p>`,
        `<p>There are <b>12 pairs of cranial nerves</b>, numbered with Roman numerals. Some are <b>sensory</b>, some are <b>motor</b>, and some are <b>both</b>.</p>
<table><tr><th>#</th><th>Name</th><th>Main job</th></tr>
<tr><td>I</td><td>Olfactory</td><td>Smell</td></tr>
<tr><td>II</td><td>Optic</td><td>Vision</td></tr>
<tr><td>III</td><td>Oculomotor</td><td>Most eye movements, pupil constriction, eyelid opening</td></tr>
<tr><td>IV</td><td>Trochlear</td><td>Eye movement (down and in)</td></tr>
<tr><td>V</td><td>Trigeminal</td><td>Face sensation, chewing</td></tr>
<tr><td>VI</td><td>Abducens</td><td>Eye movement (outward)</td></tr>
<tr><td>VII</td><td>Facial</td><td>Facial expression, taste (front of tongue), tears and saliva</td></tr>
<tr><td>VIII</td><td>Vestibulocochlear</td><td>Hearing and balance</td></tr>
<tr><td>IX</td><td>Glossopharyngeal</td><td>Taste (back of tongue), swallowing, gag reflex</td></tr>
<tr><td>X</td><td>Vagus</td><td>Swallowing, speech, heart rate, digestion</td></tr>
<tr><td>XI</td><td>Accessory</td><td>Shoulder shrug, head turning</td></tr>
<tr><td>XII</td><td>Hypoglossal</td><td>Tongue movement</td></tr></table>`,
        `<p><b>Sensory, motor or both</b>: sensory only: I, II, VIII. Motor only: III, IV, VI, XI, XII. Both: V, VII, IX, X.</p>
<p><b>Parasympathetic fibers</b> travel in III (pupil constriction, lens focusing), VII (tear and salivary glands), IX (parotid gland) and X (thoracic and abdominal organs).</p>
<p><b>Details worth knowing</b>:</p>
<ul>
<li><b>CN V (trigeminal)</b> has three branches: ophthalmic (V1), maxillary (V2) and mandibular (V3, also motor to chewing muscles). It carries the sensory side of the <b>corneal reflex</b>; CN VII does the blink.</li>
<li><b>CN VII</b> controls all facial expression muscles. Damage causes facial paralysis on one side.</li>
<li><b>CN X (vagus)</b> is the longest cranial nerve and provides most parasympathetic output to the heart, lungs and gut.</li>
<li>Eye movements: CN IV (superior oblique) and CN VI (lateral rectus); all others by CN III.</li>
</ul>`,
        `<p><b>Testing cranial nerves</b> at the bedside:</p>
<ul>
<li><b>I</b>: identify a familiar smell with eyes closed, one nostril at a time.</li>
<li><b>II</b>: visual acuity (Snellen chart) and visual fields.</li>
<li><b>III, IV, VI</b>: follow a finger in an "H" pattern; check pupils (<b>PERRLA</b>: pupils equal, round, reactive to light and accommodation). A <b>fixed, dilated pupil</b> on one side may signal CN III compression from brain herniation, an emergency.</li>
<li><b>V</b>: light touch on the forehead, cheek and jaw; clench teeth.</li>
<li><b>VII</b>: raise eyebrows, close eyes tightly, smile, puff cheeks.</li>
<li><b>VIII</b>: whisper test, Weber and Rinne tests. Ototoxic drugs (aminoglycosides like gentamicin, loop diuretics like furosemide given fast) can damage hearing; ask about tinnitus.</li>
<li><b>IX and X</b>: say "ah" (uvula and soft palate rise evenly), gag reflex, swallow. <b>Check the gag and swallow before giving oral food or meds after a stroke or sedation</b> to prevent aspiration.</li>
<li><b>XI</b>: shrug shoulders and turn head against resistance.</li>
<li><b>XII</b>: stick out the tongue; it deviates <b>toward</b> the weak side.</li>
<li><b>Vagal stimulation</b> (straining, suctioning, vomiting) can slow the heart rate.</li>
</ul>`,
        `<p>Cranial nerve findings localize lesions precisely. A pupil-involving CN III palsy suggests compression (posterior communicating artery aneurysm or uncal herniation) because parasympathetic fibers run superficially, while a pupil-sparing CN III palsy suggests microvascular ischemia (diabetes) affecting the core. CN VI has the longest intracranial course and is a "false localizing sign" in raised ICP. Upper motor neuron facial weakness (stroke) spares the forehead because the upper face receives bilateral cortical input; lower motor neuron lesions (Bell palsy) involve the whole half face.</p>
<p>Vagus nerve stimulation is FDA-approved for refractory epilepsy and treatment-resistant depression, and paired VNS with rehabilitation is approved for upper limb recovery after stroke. The cholinergic anti-inflammatory pathway, in which vagal efferents suppress macrophage TNF via alpha-7 nicotinic receptors, is being tested in rheumatoid arthritis with implantable stimulators (FDA approved one such device in 2025).</p>`,
      ],
      remember: 'Names: "Oh Oh Oh To Touch And Feel Very Good Velvet. Ah, Heaven!" (Olfactory, Optic, Oculomotor, Trochlear, Trigeminal, Abducens, Facial, Vestibulocochlear, Glossopharyngeal, Vagus, Accessory, Hypoglossal). Function: "Some Say Marry Money, But My Brother Says Big Brains Matter More" (S = sensory, M = motor, B = both). Eye muscles: "LR6 SO4, all the rest 3."',
    },
  ],
  flashcards: [
    { front: 'Four main parts of the brain', back: 'Cerebrum, diencephalon, brainstem, cerebellum.' },
    { front: 'Four cerebral lobes and main roles', back: 'Frontal (planning, movement, personality, speech production), parietal (touch), temporal (hearing, memory, language comprehension), occipital (vision).' },
    { front: 'Primary motor vs somatosensory cortex', back: 'Motor: precentral gyrus (frontal). Somatosensory: postcentral gyrus (parietal).' },
    { front: 'Broca vs Wernicke aphasia', back: 'Broca: expressive, halting speech, comprehension intact. Wernicke: receptive, fluent but meaningless speech.' },
    { front: 'Thalamus vs hypothalamus', back: 'Thalamus: sensory relay. Hypothalamus: temperature, hunger, thirst, pituitary control.' },
    { front: 'Three parts of the brainstem', back: 'Midbrain, pons, medulla oblongata.' },
    { front: 'Medulla functions', back: 'Cardiovascular and respiratory centers; vomiting, coughing, sneezing, swallowing reflexes.' },
    { front: 'Cerebellum function and test', back: 'Coordination and balance; finger-to-nose, gait, Romberg.' },
    { front: 'Right vs left hemisphere stroke behavior', back: 'Right: left neglect, impulsive, poor judgment. Left: aphasia, slow and cautious.' },
    { front: 'BE FAST', back: 'Balance, Eyes, Face, Arm, Speech, Time.' },
    { front: 'Meninges from outside in', back: 'Dura mater, arachnoid mater, pia mater.' },
    { front: 'Where is CSF made and reabsorbed?', back: 'Made by choroid plexus in the ventricles; reabsorbed by arachnoid granulations.' },
    { front: 'CSF flow', back: 'Lateral ventricles, third ventricle, cerebral aqueduct, fourth ventricle, subarachnoid space.' },
    { front: 'Blood-brain barrier', back: 'Tight junctions of brain capillaries plus astrocyte feet; lipid-soluble substances cross easily.' },
    { front: 'Earliest sign of increased ICP', back: 'Change in level of consciousness.' },
    { front: 'Cushing triad', back: 'Widening pulse pressure (rising systolic BP), bradycardia, irregular respirations; late sign.' },
    { front: 'Epidural hematoma classic course', back: 'Brief loss of consciousness, lucid interval, then rapid decline (arterial bleed).' },
    { front: 'Signs of meningitis', back: 'Fever, headache, nuchal rigidity, photophobia, Kernig and Brudzinski signs.' },
    { front: '12 cranial nerves', back: 'Olfactory, optic, oculomotor, trochlear, trigeminal, abducens, facial, vestibulocochlear, glossopharyngeal, vagus, accessory, hypoglossal.' },
    { front: 'Cranial nerves for eye movement', back: 'III (most), IV (superior oblique), VI (lateral rectus).' },
    { front: 'Cranial nerves to test before oral intake after stroke', back: 'IX and X (gag and swallow).' },
    { front: 'Tongue deviation with CN XII lesion', back: 'Toward the weak (affected) side.' },
  ],
};
