export default {
  id: 'axial',
  title: 'The Axial Skeleton',
  summary: 'The skull, vertebral column and thoracic cage.',
  objectives: [
    'Identify the cranial and facial bones and major sutures.',
    'Describe the regions and curvatures of the vertebral column and features of a typical vertebra.',
    'Compare cervical, thoracic and lumbar vertebrae.',
    'Describe the sternum and true, false and floating ribs.',
  ],
  sections: [
    {
      id: 'skull',
      title: 'The skull',
      levels: [
        `<p>Your <b>skull</b> is a super-strong helmet made of bones that fit together like puzzle pieces. The top part, the <b>cranium</b>, wraps around your brain. The front part makes your <b>face</b>: your cheeks, nose and jaw.</p>
<p>The only skull bone that moves is your <b>jaw</b>, so you can talk and chew.</p>`,
        `<p>The <b>skull</b> has two parts:</p>
<ul>
<li>The <b>cranium</b> (8 bones) encloses and protects the brain: <b>frontal</b> (forehead), two <b>parietal</b> (top and sides), two <b>temporal</b> (sides, around the ears), <b>occipital</b> (back and base), <b>sphenoid</b> and <b>ethmoid</b> (in the floor of the skull).</li>
<li>The <b>facial bones</b> (14 bones) form the face, including the <b>maxillae</b> (upper jaw), <b>mandible</b> (lower jaw, the only movable skull bone), <b>zygomatic</b> bones (cheekbones) and <b>nasal</b> bones.</li>
</ul>
<p>Skull bones are joined by immovable joints called <b>sutures</b>. The <b>foramen magnum</b> is a big hole in the occipital bone where the spinal cord connects to the brain. Air-filled spaces called <b>sinuses</b> make the skull lighter.</p>`,
        `<p>The <b>skull</b> (22 bones) = <b>cranium</b> (8) + <b>facial skeleton</b> (14). Plus associated bones: hyoid and auditory ossicles.</p>
<table>
<tr><th>Cranial bone</th><th>Key features</th></tr>
<tr><td><b>Frontal</b> (1)</td><td>Forehead, roof of orbits, frontal sinuses</td></tr>
<tr><td><b>Parietal</b> (2)</td><td>Superior and lateral cranial walls</td></tr>
<tr><td><b>Temporal</b> (2)</td><td>External acoustic meatus, mastoid process (air cells), styloid process, zygomatic process, mandibular fossa (TMJ); petrous part houses middle and inner ear</td></tr>
<tr><td><b>Occipital</b> (1)</td><td><b>Foramen magnum</b>, occipital condyles (articulate with atlas)</td></tr>
<tr><td><b>Sphenoid</b> (1)</td><td>"Keystone" bat-shaped bone; <b>sella turcica</b> holds the pituitary gland; sphenoid sinuses</td></tr>
<tr><td><b>Ethmoid</b> (1)</td><td>Cribriform plate (olfactory nerve passage), crista galli, perpendicular plate (part of nasal septum), superior and middle nasal conchae</td></tr>
</table>
<p><b>Facial bones</b> (14): mandible (1), maxillae (2), zygomatic (2), nasal (2), lacrimal (2), palatine (2), inferior nasal conchae (2), vomer (1). The <b>maxillae</b> are the keystone of the face (all facial bones except the mandible articulate with them).</p>
<p><b>Major sutures</b>: <b>coronal</b> (frontal/parietals), <b>sagittal</b> (between parietals), <b>lambdoid</b> (parietals/occipital), <b>squamous</b> (parietal/temporal).</p>
<p><b>Paranasal sinuses</b> (frontal, sphenoid, ethmoid, maxillary) lighten the skull and warm and humidify air. The <b>hyoid</b> bone in the neck does not articulate with any other bone; it anchors the tongue.</p>`,
        `<ul>
<li><b>Basilar skull fractures</b> (base of skull): look for <b>raccoon eyes</b> (periorbital bruising), <b>Battle sign</b> (bruising over the mastoid) and <b>CSF leaking</b> from the nose or ears (clear fluid that tests positive for glucose, or a "halo sign" on gauze). Do not insert nasogastric tubes or suction through the nose; it could enter the brain.</li>
<li><b>Increased ICP</b>: the cranium cannot expand, so swelling or bleeding compresses the brain. Watch level of consciousness first, then pupils and vital signs (Cushing triad is late).</li>
<li><b>Mastoiditis</b> can follow untreated ear infections because mastoid air cells connect to the middle ear.</li>
<li><b>Mandible fractures</b> treated with wired jaws: keep <b>wire cutters at the bedside</b> in case of vomiting or airway compromise.</li>
<li><b>Sinusitis</b>: pain over the frontal and maxillary sinuses, worse leaning forward.</li>
<li><b>Craniosynostosis</b>: early closure of a suture in infants causes an abnormal head shape and may need surgery.</li>
</ul>`,
        `<p>The skull has a dual developmental origin: the neurocranium (cranial vault and base) and viscerocranium (face and jaws), with neural crest cells contributing the frontal bone, facial skeleton and much of the anterior skull base, and paraxial mesoderm forming the parietal and posterior bones. The coronal suture lies at the neural crest-mesoderm boundary, which is maintained by Twist1 and Ephrin-Eph signaling; disturbing this boundary causes craniosynostosis. Syndromic craniosynostoses (Apert, Crouzon, Pfeiffer, Muenke) arise mostly from gain-of-function FGFR2 and FGFR3 mutations, while TWIST1 haploinsufficiency causes Saethre-Chotzen. Sutures contain Gli1+ and Axin2+ mesenchymal stem cells that sustain calvarial growth and repair (Zhao, 2015).</p>
<p>The skull base biomechanics of traumatic brain injury involve rotational acceleration producing diffuse axonal injury, and coup-contrecoup contusions concentrated where the brain abuts bony ridges (the orbital roofs and sphenoid wings), explaining the frontal and temporal pole predilection of contusions. Decompressive craniectomy lowers ICP but trials (DECRA, RESCUE-ICP) show reduced mortality at the cost of more survivors with severe disability, an ethical trade-off in discussions with families.</p>`,
      ],
      remember: 'Cranial bones "PEST OF 6": Parietal, Ethmoid, Sphenoid, Temporal, Occipital, Frontal (the 6 types; parietal and temporal are paired = 8 bones). Facial bones "Virgil Can Not Make My Pet Zebra Laugh": Vomer, Conchae, Nasal, Maxilla, Mandible, Palatine, Zygomatic, Lacrimal.',
    },
    {
      id: 'vertebral-column',
      title: 'The vertebral column',
      figure: 'spine',
      levels: [
        `<p>Your <b>backbone</b> is not just one bone. It is a stack of 24 little bones called <b>vertebrae</b> plus two at the bottom, like a stack of spools on a string. This lets you bend and twist.</p>
<p>The "string" through the middle is your <b>spinal cord</b>, the main message cable from your brain. The bones protect it like a tunnel. Squishy pads called <b>discs</b> sit between the bones like little pillows to soften bumps when you jump.</p>`,
        `<p>The <b>vertebral column</b> (spine) supports the head and trunk, protects the spinal cord, and lets the body bend. It has <b>26 bones</b> in adults, in five regions:</p>
<ul>
<li><b>Cervical</b> (neck): 7 vertebrae (C1 to C7). C1 is the <b>atlas</b> (holds up the head) and C2 is the <b>axis</b> (lets the head turn "no").</li>
<li><b>Thoracic</b> (chest): 12 vertebrae (T1 to T12); attach to the ribs.</li>
<li><b>Lumbar</b> (lower back): 5 vertebrae (L1 to L5); the biggest, carry the most weight.</li>
<li><b>Sacrum</b>: 5 fused vertebrae forming the back of the pelvis.</li>
<li><b>Coccyx</b> (tailbone): 4 small fused vertebrae.</li>
</ul>
<p><b>Intervertebral discs</b> between vertebrae cushion them. The spine has natural <b>curves</b> that make it springy and strong, like the letter S seen from the side.</p>`,
        `<p><b>Regions</b>: 7 cervical, 12 thoracic, 5 lumbar, sacrum (5 fused), coccyx (about 4 fused) = 26 bones in adults (33 in the infant).</p>
<p><b>Curvatures</b>: cervical and lumbar curves are <b>lordotic</b> (concave posteriorly; secondary curves developing as the infant lifts its head and walks); thoracic and sacral curves are <b>kyphotic</b> (concave anteriorly; primary curves present at birth). Curves increase resilience and flexibility.</p>
<p><b>Typical vertebra</b>: <b>body</b> (weight-bearing, anterior), <b>vertebral arch</b> (pedicles + laminae) enclosing the <b>vertebral foramen</b> (forms the vertebral canal for the spinal cord), <b>spinous process</b> (posterior, palpable), two <b>transverse processes</b>, superior and inferior <b>articular processes</b> (facet joints). <b>Intervertebral foramina</b> between adjacent vertebrae transmit spinal nerves.</p>
<table>
<tr><th>Region</th><th>Distinctive features</th></tr>
<tr><td><b>Cervical</b></td><td>Small bodies; <b>transverse foramina</b> (vertebral arteries); bifid spinous processes (C2 to C6). <b>Atlas (C1)</b>: no body or spinous process; articulates with occipital condyles ("yes" nod). <b>Axis (C2)</b>: <b>dens</b> (odontoid process) is the pivot for rotation ("no"). C7 (vertebra prominens) has a long palpable spinous process.</td></tr>
<tr><td><b>Thoracic</b></td><td>Heart-shaped bodies; <b>costal facets</b> for ribs; long spinous processes pointing downward</td></tr>
<tr><td><b>Lumbar</b></td><td>Massive kidney-shaped bodies; short, hatchet-shaped spinous processes; bear the most weight</td></tr>
<tr><td><b>Sacrum</b></td><td>Fused S1 to S5; articulates with hip bones at the sacroiliac joints; sacral foramina</td></tr>
<tr><td><b>Coccyx</b></td><td>Fused tailbone; muscle attachment</td></tr>
</table>
<p><b>Intervertebral discs</b>: an outer <b>anulus fibrosus</b> (fibrocartilage rings) and an inner gel-like <b>nucleus pulposus</b> that absorbs compression.</p>`,
        `<ul>
<li><b>Spinal precautions</b> for possible cervical spine injury: maintain inline stabilization, use a cervical collar, log roll with enough staff. Injuries at <b>C3 to C5</b> threaten the phrenic nerve and breathing ("C3, 4, 5 keeps the diaphragm alive").</li>
<li><b>Lumbar puncture</b> is done below the end of the spinal cord (about L1 to L2 in adults), usually at <b>L3 to L4 or L4 to L5</b>. Position the patient curled in the fetal position or sitting bent forward to widen the spaces. Afterward, watch for headache.</li>
<li><b>Herniated disc</b>: the nucleus pulposus pushes through the anulus, most often at L4 to L5 or L5 to S1, compressing a nerve root (sciatica: pain radiating down the leg). Teach body mechanics: bend at the knees, keep loads close.</li>
<li><b>Abnormal curvatures</b>: <b>scoliosis</b> (lateral curve; screen adolescents with the forward bend test), <b>kyphosis</b> (exaggerated thoracic curve, osteoporosis), <b>lordosis</b> (exaggerated lumbar curve, pregnancy, obesity).</li>
<li>The <b>vertebra prominens (C7)</b> is a landmark for counting vertebrae during assessment.</li>
</ul>`,
        `<p>Vertebral segmentation arises from somites generated by the segmentation clock, an oscillating network of Notch, Wnt and FGF signaling (HES7, LFNG) in the presomitic mesoderm interacting with a posterior-to-anterior wavefront, and each vertebra forms by resegmentation from the caudal half of one sclerotome and the cranial half of the next. Mutations in clock genes (DLL3, MESP2, LFNG, HES7) cause spondylocostal dysostosis. Regional vertebral identity is specified by Hox codes; for example, Hox10 paralogs suppress rib formation in the lumbar region.</p>
<p>The nucleus pulposus derives from notochord, and its large vacuolated notochordal cells disappear in humans in childhood, replaced by chondrocyte-like cells, coinciding with the onset of disc degeneration; species retaining notochordal cells (some dogs) are protected. Disc pain involves ingrowth of nociceptive fibers into fissured anulus and vertebral endplate changes (Modic changes); basivertebral nerve ablation targets endplate-mediated pain. Adolescent idiopathic scoliosis is polygenic, with the strongest association at LBX1 and links to ADGRG6 (GPR126) and possibly proprioceptive and cilia defects, and bracing reduces progression to surgical curves (BrAIST trial).</p>`,
      ],
      remember: 'Vertebrae counts by meal time: "Breakfast at 7, lunch at 12, dinner at 5" (7 cervical, 12 thoracic, 5 lumbar). Atlas holds up the world (head) and nods "yes"; axis is the pivot for "no."',
    },
    {
      id: 'thoracic-cage',
      title: 'The thoracic cage',
      levels: [
        `<p>Your <b>ribs</b> make a bony cage around your chest, like a birdcage that protects your heart and lungs. In front, most ribs connect to a flat bone called the <b>breastbone</b> (sternum) with bendy cartilage, so your chest can get bigger when you take a deep breath.</p>`,
        `<p>The <b>thoracic cage</b> protects the heart and lungs and supports the shoulder girdle. It is made of:</p>
<ul>
<li>The <b>sternum</b> (breastbone): a flat bone in the middle of the chest with three parts: the <b>manubrium</b> (top), <b>body</b> (middle) and <b>xiphoid process</b> (small tip at the bottom).</li>
<li><b>12 pairs of ribs</b>, all attached to thoracic vertebrae in back:
  <ul>
  <li><b>True ribs</b> (pairs 1 to 7) attach directly to the sternum with their own cartilage.</li>
  <li><b>False ribs</b> (pairs 8 to 12) attach indirectly or not at all. Pairs 11 and 12 are <b>floating ribs</b> with no front attachment.</li>
  </ul></li>
</ul>`,
        `<p><b>Thoracic cage</b> = thoracic vertebrae + 12 pairs of ribs + costal cartilages + sternum. Functions: protects thoracic organs, supports the pectoral girdle and upper limbs, provides attachment for respiratory and other muscles, and moves during breathing.</p>
<p><b>Sternum</b>: <b>manubrium</b> (jugular/suprasternal notch, clavicular notches, articulates with the clavicles and rib 1), <b>body</b> (articulates with ribs 2 to 7), <b>xiphoid process</b> (ossifies by about age 40; attachment for diaphragm). The <b>sternal angle</b> (angle of Louis), where manubrium meets body, is at the level of the <b>second rib</b> and the T4/T5 disc.</p>
<p><b>Ribs</b>: <b>true (vertebrosternal) ribs 1 to 7</b> attach directly via their own costal cartilages; <b>false ribs 8 to 12</b>: ribs 8 to 10 (vertebrochondral) attach to the cartilage of the rib above; <b>11 and 12 (floating, vertebral)</b> have no anterior attachment. A typical rib has a head (articulates with vertebral bodies), neck, tubercle (articulates with transverse process), shaft and a <b>costal groove</b> on the inferior border that carries intercostal vessels and nerve.</p>`,
        `<ul>
<li><b>Landmarks for assessment</b>: the <b>sternal angle</b> marks rib 2, so the second intercostal space is just below it; use this to count ribs and locate heart sounds (aortic area: 2nd ICS right sternal border; pulmonic: 2nd ICS left).</li>
<li><b>CPR</b>: compress on the <b>lower half of the sternum</b>, avoiding the xiphoid process (which can lacerate the liver). Rib fractures can occur during effective CPR.</li>
<li><b>Rib fractures</b> hurt with every breath, so patients take shallow breaths and are at risk for <b>pneumonia</b> and atelectasis. Prioritize pain control and incentive spirometry. <b>Flail chest</b> (several adjacent ribs broken in two places) causes paradoxical chest movement and needs urgent care.</li>
<li><b>Chest tubes and thoracentesis</b> are placed just <b>above</b> the rib (over its superior border) to avoid the neurovascular bundle in the costal groove under each rib.</li>
<li><b>Sternotomy</b> (open-heart surgery): teach sternal precautions (no heavy lifting or pushing up with arms for several weeks; splint chest with a pillow when coughing).</li>
</ul>`,
        `<p>Rib cage mechanics combine "pump-handle" motion of upper ribs (increasing anteroposterior diameter, axis through the costovertebral joints) and "bucket-handle" motion of lower ribs (increasing transverse diameter), with costal cartilage elasticity storing energy for passive expiration. Costal cartilage calcification with age stiffens the chest wall, reducing compliance, and contributes to rib fracture risk during CPR.</p>
<p>Flail chest pathophysiology is driven more by underlying pulmonary contusion and pain-limited ventilation than by paradoxical motion itself. Surgical stabilization of rib fractures (SSRF) has gained support: RCTs and meta-analyses show reduced ventilator days, pneumonia and tracheostomy in selected flail chest patients, though benefits in nonflail fractures are less certain. Pectus excavatum, the most common chest wall deformity, is treated with the minimally invasive Nuss procedure, with cryoablation of intercostal nerves now used to reduce postoperative opioid requirements.</p>`,
      ],
      remember: 'Ribs: "True to 7, false 8 to 12, floating 11 and 12" (floating ribs "float" with no front attachment). Sternal angle = rib 2 ("Louis has 2 ribs").',
    },
  ],
  flashcards: [
    { front: 'Divisions of the skeleton', back: 'Axial (skull, vertebral column, thoracic cage; 80 bones) and appendicular (limbs, girdles; 126 bones).' },
    { front: 'Eight cranial bones', back: 'Frontal, 2 parietal, 2 temporal, occipital, sphenoid, ethmoid.' },
    { front: 'Only movable skull bone', back: 'Mandible.' },
    { front: 'Foramen magnum', back: 'Large opening in the occipital bone where the spinal cord joins the brainstem.' },
    { front: 'Sella turcica', back: 'Depression in the sphenoid bone that holds the pituitary gland.' },
    { front: 'Four major sutures', back: 'Coronal, sagittal, lambdoid, squamous.' },
    { front: 'Signs of basilar skull fracture', back: 'Raccoon eyes, Battle sign, CSF leak from nose or ears.' },
    { front: 'Number of cervical, thoracic, lumbar vertebrae', back: '7, 12, 5.' },
    { front: 'Atlas vs axis', back: 'Atlas (C1): supports skull, "yes" motion. Axis (C2): dens is the pivot for "no" rotation.' },
    { front: 'Primary vs secondary spinal curves', back: 'Primary (thoracic, sacral): kyphotic, present at birth. Secondary (cervical, lumbar): lordotic, develop later.' },
    { front: 'Parts of an intervertebral disc', back: 'Outer anulus fibrosus (fibrocartilage) and inner nucleus pulposus (gel).' },
    { front: 'Usual lumbar puncture level', back: 'L3 to L4 or L4 to L5 (below the end of the spinal cord).' },
    { front: 'Scoliosis vs kyphosis vs lordosis', back: 'Scoliosis: lateral curve. Kyphosis: exaggerated thoracic hump. Lordosis: exaggerated lumbar curve.' },
    { front: 'Three parts of the sternum', back: 'Manubrium, body, xiphoid process.' },
    { front: 'Sternal angle landmark', back: 'Level of the second rib (and T4/T5).' },
    { front: 'True, false and floating ribs', back: 'True 1 to 7 (direct to sternum), false 8 to 12, floating 11 and 12 (no anterior attachment).' },
    { front: 'Where to place a needle or chest tube relative to a rib', back: 'Over the superior border of the rib, avoiding the neurovascular bundle under the rib.' },
  ],
};
