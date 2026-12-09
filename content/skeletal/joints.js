export default {
  id: 'joints',
  title: 'Joints (Articulations)',
  summary: 'How bones connect, how synovial joints move, and what goes wrong with them.',
  objectives: [
    'Classify joints by structure (fibrous, cartilaginous, synovial) and by function (synarthrosis, amphiarthrosis, diarthrosis).',
    'Describe the parts of a synovial joint and the six types of synovial joints.',
    'Use correct terms for body movements at synovial joints.',
    'Compare osteoarthritis, rheumatoid arthritis and gout, and describe nursing care for joint problems.',
  ],
  sections: [
    {
      id: 'joint-classes',
      title: 'Classifying joints',
      levels: [
        `<p>A <b>joint</b> is any place where two bones meet. Some joints don't move at all, like the wiggly lines that hold your skull bones together. Some move a little, like the bones in your back. And some move a lot, like your knees, elbows and shoulders.</p>`,
        `<p>Joints can be grouped two ways.</p>
<p><b>By how much they move (function):</b></p>
<ul>
<li><b>Synarthrosis</b>: immovable (skull sutures).</li>
<li><b>Amphiarthrosis</b>: slightly movable (between vertebral bodies, pubic symphysis).</li>
<li><b>Diarthrosis</b>: freely movable (knee, shoulder, elbow).</li>
</ul>
<p><b>By what holds them together (structure):</b></p>
<ul>
<li><b>Fibrous</b>: bones joined by dense connective tissue.</li>
<li><b>Cartilaginous</b>: bones joined by cartilage.</li>
<li><b>Synovial</b>: bones separated by a fluid-filled cavity. These are the freely movable joints.</li>
</ul>`,
        `<p><b>Fibrous joints</b> (no cavity, dense regular connective tissue):</p>
<ul>
<li><b>Sutures</b>: between skull bones; synarthroses. In adults they may fuse into <b>synostoses</b>.</li>
<li><b>Syndesmoses</b>: bones joined by a ligament or <b>interosseous membrane</b> (distal tibiofibular joint, radius to ulna); amphiarthroses.</li>
<li><b>Gomphoses</b>: a tooth in its socket, held by the periodontal ligament; synarthroses.</li>
</ul>
<p><b>Cartilaginous joints</b> (no cavity):</p>
<ul>
<li><b>Synchondroses</b>: hyaline cartilage (epiphyseal plates, first rib to manubrium); synarthroses.</li>
<li><b>Symphyses</b>: fibrocartilage (intervertebral discs, pubic symphysis); amphiarthroses.</li>
</ul>
<p><b>Synovial joints</b> have a joint cavity and are almost all diarthroses. They are the most common joints in the limbs.</p>
<p>A key trade-off: the more a joint moves, the less stable it is, and vice versa.</p>`,
        `<p>Why classification matters at the bedside:</p>
<ul>
<li><b>Fontanels</b> are unfused fibrous regions between infant skull bones. The anterior fontanel closes by about 12 to 18 months, the posterior by about 2 months. A <b>bulging</b> fontanel (when the infant is calm and upright) suggests increased intracranial pressure; a <b>sunken</b> one suggests dehydration.</li>
<li><b>High ankle sprains</b> injure the distal tibiofibular syndesmosis and heal more slowly than common lateral ankle sprains.</li>
<li>The <b>pubic symphysis</b> loosens in pregnancy under the hormone relaxin, which can cause pelvic girdle pain.</li>
<li><b>Epiphyseal plate</b> (synchondrosis) fractures in children are graded by the Salter-Harris system and can stop growth, so children need follow-up.</li>
</ul>`,
        `<p>Joint classification is a simplification of a continuum of connective tissue interfaces. Craniosynostosis results from premature suture fusion, often from gain-of-function mutations in fibroblast growth factor receptors (FGFR2 in Crouzon, Apert and Pfeiffer syndromes) or TWIST1 haploinsufficiency (Saethre-Chotzen), revealing that suture patency is actively maintained by signaling between dura mater and osteogenic fronts. Synovial joint development (joint interzone formation) depends on GDF5 and Wnt/beta-catenin signaling that suppresses chondrogenesis in the interzone; GDF5 variants are associated with osteoarthritis susceptibility and height. The enthesis, where tendon or ligament inserts into bone through a graded fibrocartilage transition, is a distinct organ whose inflammation (enthesitis) is the hallmark of spondyloarthritis rather than synovitis.</p>`,
      ],
      remember: 'Function from least to most movement: "SAD" (Synarthrosis, Amphiarthrosis, Diarthrosis). Fibrous types "SSG": Sutures, Syndesmoses, Gomphoses (G for gums: the tooth joint).',
    },
    {
      id: 'synovial-joints',
      title: 'Synovial joints and body movements',
      figure: 'synovialJoint',
      levels: [
        `<p>The joints that move a lot have a special trick: a little bag of slippery juice between the bones, like oil in a squeaky door. The ends of the bones are covered in smooth, slick <b>cartilage</b>, so they glide without rubbing.</p>
<p>Different joints move different ways. Your elbow bends like a door hinge. Your shoulder and hip spin around like a joystick.</p>`,
        `<p>A <b>synovial joint</b> has:</p>
<ul>
<li><b>Articular cartilage</b> (hyaline) covering the bone ends.</li>
<li>A <b>joint (synovial) cavity</b> containing <b>synovial fluid</b>, which lubricates and nourishes the cartilage.</li>
<li>An <b>articular capsule</b>: an outer fibrous layer and an inner <b>synovial membrane</b> that makes the fluid.</li>
<li><b>Ligaments</b> that hold bone to bone.</li>
<li>Sometimes <b>bursae</b> (fluid sacs that cushion tendons) and <b>menisci</b> (cartilage pads, as in the knee).</li>
</ul>
<p>Common movements: <b>flexion</b> (bend, decrease the angle), <b>extension</b> (straighten), <b>abduction</b> (move away from the midline), <b>adduction</b> (move toward the midline), <b>rotation</b> and <b>circumduction</b> (moving in a cone shape).</p>`,
        `<p><b>Six types of synovial joints</b> (by shape and motion):</p>
<table><tr><th>Type</th><th>Motion</th><th>Example</th></tr>
<tr><td>Plane (gliding)</td><td>Gliding, nonaxial or multiaxial</td><td>Intercarpal, intertarsal, facet joints</td></tr>
<tr><td>Hinge</td><td>Flexion and extension (uniaxial)</td><td>Elbow (humeroulnar), knee, interphalangeal</td></tr>
<tr><td>Pivot</td><td>Rotation (uniaxial)</td><td>Atlantoaxial (C1 on C2), proximal radioulnar</td></tr>
<tr><td>Condyloid</td><td>Two axes: flexion/extension, abduction/adduction</td><td>Radiocarpal (wrist), metacarpophalangeal (knuckles)</td></tr>
<tr><td>Saddle</td><td>Two axes, wide range</td><td>Carpometacarpal joint of the thumb</td></tr>
<tr><td>Ball and socket</td><td>Multiaxial, including rotation</td><td>Shoulder, hip</td></tr></table>
<p><b>Special movements:</b></p>
<ul>
<li><b>Supination</b> (palm up or forward) and <b>pronation</b> (palm down or back) of the forearm.</li>
<li><b>Dorsiflexion</b> (toes up) and <b>plantar flexion</b> (point the toes) of the ankle.</li>
<li><b>Inversion</b> (sole turns medially) and <b>eversion</b> (sole turns laterally) of the foot.</li>
<li><b>Elevation/depression</b> (shrug), <b>protraction/retraction</b> (jaw or scapula forward and back), and <b>opposition</b> (thumb touching other fingertips).</li>
<li><b>Hyperextension</b>: extension beyond anatomical position.</li>
</ul>
<p>Synovial joint stability depends on the shape of the articular surfaces, ligaments, and muscle tone. The <b>knee</b> is the largest and most complex joint, with the anterior and posterior <b>cruciate ligaments</b> (ACL, PCL), medial and lateral <b>collateral ligaments</b> (MCL, LCL) and medial and lateral <b>menisci</b>. The <b>shoulder</b> is stabilized mostly by the <b>rotator cuff</b> muscles.</p>`,
        `<p>Nursing uses this vocabulary every shift:</p>
<ul>
<li><b>Range-of-motion (ROM) exercises</b>: active ROM (client moves), active-assisted, and passive ROM (nurse moves the joint) for immobile clients prevent <b>contractures</b>. Move each joint slowly to the point of resistance, never pain.</li>
<li><b>Footdrop</b> (fixed plantar flexion) develops in bedbound clients; prevent it with high-top sneakers or foot boots and ROM.</li>
<li><b>Knee injuries</b>: the "unhappy triad" (ACL, MCL and medial meniscus) follows a blow to the lateral knee with the foot planted.</li>
<li><b>Joint effusion</b> and <b>arthrocentesis</b>: fluid is sent for cell count, crystals, Gram stain and culture. Cloudy fluid with many white cells suggests <b>septic arthritis</b>, an emergency.</li>
<li><b>Bursitis</b> (olecranon, prepatellar "housemaid's knee") is inflammation of a bursa from overuse or pressure.</li>
<li><b>Dislocation</b> versus <b>subluxation</b>: complete versus partial loss of contact between articular surfaces. Assess neurovascular status before and after reduction.</li>
<li><b>Sprain</b> injures a ligament; <b>strain</b> injures a muscle or tendon. First aid: <b>RICE</b> (rest, ice, compression, elevation).</li>
</ul>`,
        `<p>Synovial joint lubrication is a mixed regime: boundary lubrication by lubricin (proteoglycan 4) and surface-active phospholipids, and fluid-film lubrication aided by hyaluronan, which gives synovial fluid its viscosity and shear-thinning behavior. Articular cartilage is aneural, avascular and nourished by diffusion driven by cyclic loading, so immobilization starves it. Its compressive resilience comes from aggrecan's fixed negative charge density drawing water into a type II collagen network (biphasic or triphasic poroelastic models). Chondrocytes have very limited repair capacity, which is why full-thickness defects heal with mechanically inferior fibrocartilage after marrow stimulation (microfracture). Autologous chondrocyte implantation and osteochondral grafts aim for hyaline-like repair.</p>
<p>ACL rupture leads to accelerated osteoarthritis regardless of reconstruction, and the KANON trial showed that structured rehabilitation with optional delayed reconstruction produced outcomes similar to early reconstruction in young active adults. Neuromuscular training programs reduce ACL injury rates, especially in female athletes, whose higher risk reflects valgus loading patterns, notch geometry and hormonal effects on ligament laxity.</p>`,
      ],
      remember: 'Synovial joint types "Please Help Pick Cute Sexy Boyfriends" (Plane, Hinge, Pivot, Condyloid, Saddle, Ball and socket). ABduction takes it AWAY (abducted by aliens); ADDuction ADDs it back to the body. Supination: you can hold a bowl of SOUP. Sprain = Stretched ligament; sTrain = Tendon or muscle.',
    },
    {
      id: 'joint-disorders',
      title: 'Joint disorders',
      levels: [
        `<p>Sometimes joints get sore and stiff. In some people, the smooth cartilage wears down over many years, so the bones rub and it hurts. In other people, the body's own defense system attacks the joints by mistake. And sometimes tiny sharp crystals build up in a joint, which really hurts. Doctors and nurses help with medicine, exercise and sometimes new joints made of metal and plastic.</p>`,
        `<p><b>Arthritis</b> means joint inflammation. Three common types:</p>
<ul>
<li><b>Osteoarthritis (OA)</b>: "wear and tear" breakdown of articular cartilage. The most common type, more common with age, obesity and joint injury. Pain is worse with activity and better with rest.</li>
<li><b>Rheumatoid arthritis (RA)</b>: an <b>autoimmune</b> disease where the immune system attacks the synovial membrane. It affects joints on both sides of the body, often the hands and wrists, with morning stiffness lasting more than an hour.</li>
<li><b>Gout</b>: <b>uric acid</b> crystals deposit in a joint, often the big toe, causing sudden, severe pain, redness and swelling.</li>
</ul>
<p>When a joint is badly damaged, surgeons can replace it (<b>arthroplasty</b>), for example a total knee or hip replacement.</p>`,
        `<table><tr><th></th><th>Osteoarthritis</th><th>Rheumatoid arthritis</th><th>Gout</th></tr>
<tr><td>Cause</td><td>Degeneration of articular cartilage; bone spurs (osteophytes)</td><td>Autoimmune synovitis; inflamed synovium (pannus) erodes cartilage and bone</td><td>Monosodium urate crystal deposition (hyperuricemia)</td></tr>
<tr><td>Pattern</td><td>Weight-bearing joints (knees, hips, spine), DIP joints; often asymmetric</td><td>Symmetric, small joints (MCP, PIP, wrists); spares DIP</td><td>Usually one joint, classically the first MTP (podagra)</td></tr>
<tr><td>Morning stiffness</td><td>Less than 30 minutes</td><td>More than 1 hour</td><td>Not typical; acute attacks often at night</td></tr>
<tr><td>Systemic signs</td><td>None</td><td>Fatigue, fever, rheumatoid nodules, anemia</td><td>Tophi with chronic disease; kidney stones</td></tr>
<tr><td>Hand findings</td><td>Heberden (DIP) and Bouchard (PIP) nodes</td><td>Ulnar deviation, swan-neck and boutonniere deformities</td><td>Tophi on ears, fingers, elbows</td></tr>
<tr><td>Labs</td><td>Normal</td><td>Rheumatoid factor, anti-CCP, high ESR and CRP</td><td>Urate crystals (needle-shaped, negatively birefringent) in joint fluid</td></tr></table>
<p>Other important disorders: <b>ankylosing spondylitis</b> (inflammatory arthritis of the spine and sacroiliac joints that can fuse vertebrae), <b>Lyme arthritis</b>, <b>septic arthritis</b>, and <b>sprains</b> and <b>dislocations</b>.</p>`,
        `<p><b>Nursing care by condition:</b></p>
<ul>
<li><b>OA</b>: weight loss (each pound lost removes about 4 pounds of force from the knee per step), low-impact exercise, heat for stiffness, acetaminophen or topical NSAIDs, assistive devices. Use a cane in the hand <b>opposite</b> the affected leg.</li>
<li><b>RA</b>: balance rest and activity, warm shower in the morning, joint protection. Drugs include NSAIDs, glucocorticoids, and DMARDs such as <b>methotrexate</b> (check liver function and blood counts, avoid alcohol, use contraception, take folic acid) and biologics like TNF inhibitors (screen for TB and hepatitis B before starting; watch for infection).</li>
<li><b>Gout</b>: during a flare give NSAIDs, colchicine or steroids; rest and elevate the joint. Long term, <b>allopurinol</b> lowers uric acid (drink 2 to 3 L of fluid daily). Teach to limit <b>purine-rich foods</b> (organ meats, shellfish, anchovies), beer and fructose-sweetened drinks. Thiazide and loop diuretics can trigger attacks.</li>
<li><b>After total knee replacement</b>: early mobilization, continuous passive motion if ordered, VTE prophylaxis, and goal of flexion to about 90 degrees. <b>After any arthroplasty</b>: watch for infection, bleeding, dislocation and DVT.</li>
<li><b>Septic arthritis</b>: a hot, swollen, painful joint with fever is septic until proven otherwise. Expect urgent aspiration, cultures, then IV antibiotics.</li>
</ul>`,
        `<p>Osteoarthritis is now understood as whole-joint disease, not passive wear: low-grade synovitis, subchondral bone remodeling (bone marrow lesions on MRI correlate with pain), and chondrocyte senescence with matrix metalloproteinase (MMP-13) and aggrecanase (ADAMTS-5) activity drive cartilage loss. Pain correlates poorly with radiographic severity, involving peripheral and central sensitization; this explains why exercise and weight loss outperform imaging-based expectations. Intra-articular corticosteroids give short-term relief; repeated injections may accelerate cartilage loss. Nerve growth factor antibodies (tanezumab) reduced pain but caused rapidly progressive OA, halting development.</p>
<p>RA pathogenesis involves citrullinated peptide autoimmunity (anti-CCP can appear years before symptoms) with smoking and periodontal Porphyromonas gingivalis as environmental triggers in HLA-DRB1 "shared epitope" carriers. Treat-to-target strategies using methotrexate as anchor drug, then biologic (TNF, IL-6, CTLA4-Ig, anti-CD20) or JAK inhibitor therapy, have transformed outcomes; the ORAL Surveillance trial found higher cardiovascular events and malignancy with tofacitinib versus TNF inhibitors in older high-risk patients, prompting boxed warnings. Gout management has shifted to treat-to-target serum urate below 6 mg/dL, starting allopurinol at a low dose with gradual titration and HLA-B*58:01 screening in high-risk ancestries (Han Chinese, Korean, Thai, and African American patients) to avoid severe cutaneous reactions.</p>`,
      ],
      clinical: `<p><b>Priority:</b> a single red, hot, swollen joint with fever is <b>septic arthritis</b> until proven otherwise, even in a client with known gout. Cartilage can be destroyed within days, so report it right away.</p>`,
      remember: 'OA vs RA: OA is "Old and Asymmetric, worse with Activity"; RA is "Really Autoimmune, Rises stiff (morning), and both sides." Gout foods: "Beer, Beef, Bivalves" (alcohol, red and organ meat, shellfish).',
    },
  ],
  flashcards: [
    { front: 'Functional joint classes', back: 'Synarthrosis (immovable), amphiarthrosis (slightly movable), diarthrosis (freely movable).' },
    { front: 'Structural joint classes', back: 'Fibrous, cartilaginous, synovial.' },
    { front: 'Three fibrous joints', back: 'Sutures, syndesmoses, gomphoses.' },
    { front: 'Synchondrosis vs symphysis', back: 'Synchondrosis: hyaline cartilage (epiphyseal plate). Symphysis: fibrocartilage (pubic symphysis, intervertebral discs).' },
    { front: 'Parts of a synovial joint', back: 'Articular cartilage, joint cavity with synovial fluid, articular capsule (fibrous layer plus synovial membrane), ligaments; sometimes bursae and menisci.' },
    { front: 'Six synovial joint types', back: 'Plane, hinge, pivot, condyloid, saddle, ball and socket.' },
    { front: 'Example of a saddle joint', back: 'Carpometacarpal joint of the thumb.' },
    { front: 'Example of a pivot joint', back: 'Atlantoaxial joint (C1 on C2); proximal radioulnar joint.' },
    { front: 'Abduction vs adduction', back: 'Abduction: away from midline. Adduction: toward midline.' },
    { front: 'Supination vs pronation', back: 'Supination: palm up (forward). Pronation: palm down (back).' },
    { front: 'Dorsiflexion vs plantar flexion', back: 'Dorsiflexion: toes up. Plantar flexion: pointing toes down.' },
    { front: 'Sprain vs strain', back: 'Sprain: ligament injury. Strain: muscle or tendon injury.' },
    { front: 'Unhappy triad of the knee', back: 'ACL, MCL and medial meniscus injury.' },
    { front: 'Anterior fontanel closure', back: 'About 12 to 18 months. Bulging suggests increased ICP; sunken suggests dehydration.' },
    { front: 'OA vs RA morning stiffness', back: 'OA: less than 30 minutes. RA: more than 1 hour.' },
    { front: 'Heberden vs Bouchard nodes', back: 'Heberden: DIP joints. Bouchard: PIP joints. Both in OA.' },
    { front: 'Gout crystal and classic joint', back: 'Monosodium urate; first metatarsophalangeal joint (podagra).' },
    { front: 'Allopurinol teaching', back: 'Lowers uric acid; drink 2 to 3 L fluid daily; report rash; not for acute flare relief.' },
    { front: 'Which hand holds the cane?', back: 'The hand opposite the affected leg.' },
    { front: 'Before starting a TNF inhibitor', back: 'Screen for tuberculosis and hepatitis B.' },
  ],
};
