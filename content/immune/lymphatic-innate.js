export default {
  id: 'lymphatic-innate',
  title: 'Lymphatic System and Innate Immunity',
  summary: 'Lymph vessels, nodes and organs, and the body\'s fast, nonspecific defenses: barriers, phagocytes, inflammation, fever and complement.',
  objectives: [
    'Describe the functions and structures of the lymphatic system.',
    'Identify the primary and secondary lymphoid organs.',
    'Explain the first and second lines of defense in innate immunity.',
    'Describe the inflammatory response and fever.',
  ],
  sections: [
    {
      id: 'lymphatic-system',
      title: 'The lymphatic system',
      figure: 'lymphatic',
      levels: [
        `<p>Your body has a second set of tubes besides blood vessels. They carry a clear liquid called <b>lymph</b>. These tubes pick up extra water from around your cells and bring it back to your blood. Along the way are little bean-shaped filters called <b>lymph nodes</b>. They catch germs. When you are sick, the nodes in your neck can get swollen because they are busy fighting.</p>`,
        `<p>The <b>lymphatic system</b> has three jobs:</p>
<ol>
<li><b>Return fluid</b>: picks up excess tissue fluid (about 3 L/day) and returns it to the blood.</li>
<li><b>Absorb fat</b>: special lymph capillaries in the small intestine called <b>lacteals</b> absorb dietary fats.</li>
<li><b>Defend the body</b>: lymph nodes and lymphoid organs house immune cells.</li>
</ol>
<p><b>Lymph</b> is the fluid inside lymph vessels. It flows: lymph capillaries → lymphatic vessels → lymph nodes → lymphatic trunks → ducts → veins near the heart.</p>
<p><b>Lymphoid organs</b>:</p>
<ul>
<li><b>Red bone marrow</b>: makes all immune cells; B cells mature here.</li>
<li><b>Thymus</b>: T cells mature here. Large in children, shrinks after puberty.</li>
<li><b>Lymph nodes</b>: filter lymph; clusters in the neck (cervical), armpits (axillary) and groin (inguinal).</li>
<li><b>Spleen</b>: filters blood, removes old RBCs, stores platelets.</li>
<li><b>Tonsils</b> and <b>MALT</b> (mucosa-associated lymphoid tissue, such as Peyer's patches in the intestine and the appendix).</li>
</ul>`,
        `<p><b>Lymph capillaries</b> have overlapping endothelial cells that act as one-way flaps, letting fluid, proteins, cells and even pathogens in but not out. Lymph moves by the same forces as venous blood: <b>valves</b>, the <b>skeletal muscle pump</b>, the <b>respiratory pump</b> and smooth muscle in larger lymphatic walls. There is no central pump.</p>
<p><b>Drainage</b>: the <b>right lymphatic duct</b> drains the right arm and the right side of the head and chest into the right subclavian vein. The <b>thoracic duct</b> drains everything else (left side above the diaphragm and the entire body below it) into the left subclavian vein. It begins at the <b>cisterna chyli</b>, which collects fatty lymph (<b>chyle</b>) from the intestines.</p>
<p><b>Primary lymphoid organs</b> (where lymphocytes mature): red marrow and thymus. <b>Secondary lymphoid organs</b> (where mature lymphocytes meet antigens): lymph nodes, spleen, tonsils, MALT.</p>
<p><b>Lymph node structure</b>: afferent vessels enter at several points; lymph percolates through the <b>cortex</b> (follicles with germinal centers full of B cells; paracortex with T cells) and <b>medulla</b> (macrophages and plasma cells), then leaves through fewer efferent vessels at the <b>hilum</b>. Fewer exits slow the flow, giving time to filter.</p>
<p><b>Spleen</b>: <b>white pulp</b> (lymphocytes, immune function) and <b>red pulp</b> (RBC removal and storage of platelets and monocytes).</p>`,
        `<p><b>Lymph node assessment</b>: palpate with the pads of the fingers in circles. Normal nodes are small (under 1 cm), soft, mobile and nontender. <b>Tender, warm, mobile</b> nodes suggest infection; <b>hard, fixed, painless</b> nodes, or nodes larger than about 1 to 2 cm lasting more than a few weeks, suggest cancer and should be reported.</p>
<p><b>Lymphoma</b>: cancer of lymphocytes. Hodgkin lymphoma (Reed-Sternberg cells; often painless neck nodes in young adults) and non-Hodgkin lymphoma (more common). "B symptoms": fever, drenching night sweats, weight loss over 10%.</p>
<p><b>Splenectomy</b> or functional asplenia (sickle cell disease): lifelong risk of overwhelming infection with encapsulated bacteria (<i>Streptococcus pneumoniae</i>, <i>Haemophilus influenzae</i> type b, <i>Neisseria meningitidis</i>). Vaccinate against all three, and teach clients to treat any fever as an emergency.</p>
<p><b>Lymphangitis</b>: red streaks spreading from an infected wound toward nearby nodes; needs prompt antibiotics.</p>
<p><b>Lymphedema</b> after node removal or radiation: manual lymphatic drainage, compression garments, skin care and exercise; avoid BP cuffs and needle sticks on that side per policy.</p>`,
        `<p>The 2015 rediscovery of <b>meningeal lymphatic vessels</b> (Louveau, Aspelund) and description of the <b>glymphatic system</b> (perivascular CSF-interstitial fluid exchange via aquaporin-4 on astrocyte endfeet, most active during slow-wave sleep) overturned the dogma that the brain lacks lymphatic drainage. Impaired meningeal lymphatic function reduces amyloid-beta clearance in mouse models, and aging-related decline may contribute to neurodegeneration; the extent of glymphatic flow in humans and its sleep dependence remain debated.</p>
<p>Lymphatic endothelial cells are not passive pipes: they present antigen, maintain peripheral tolerance and regulate dendritic cell trafficking via CCL21-CCR7 gradients. Tumors exploit lymphangiogenesis (VEGF-C/VEGFR3) for metastasis, which is why sentinel lymph node biopsy is used to stage breast cancer and melanoma, sparing many patients full axillary dissection and its lymphedema risk.</p>`,
      ],
      remember: 'Lymphatic jobs "FAD": Fluid return, Absorb fat (lacteals), Defense. Thoracic duct drains "everything except the right upper quarter." "T cells Train in the Thymus; B cells Born in Bone marrow."',
    },
    {
      id: 'innate-immunity',
      title: 'Innate defenses and inflammation',
      figure: 'inflammation',
      levels: [
        `<p>Your body has walls to keep germs out, like your <b>skin</b> and the slimy <b>mucus</b> in your nose. If germs sneak in, guard cells rush to the spot and eat them. The spot gets <b>red, hot, swollen and sore</b>. That's called <b>inflammation</b>, and it means your body is fighting. A <b>fever</b> makes your body too hot for many germs.</p>`,
        `<p><b>Innate (nonspecific) immunity</b> is the defense you are born with. It responds fast (minutes to hours) and the same way to any invader.</p>
<p><b>First line of defense</b>: physical and chemical barriers:</p>
<ul>
<li><b>Skin</b> (tough, dry, acidic), <b>mucous membranes</b> and <b>mucus</b> (traps microbes), <b>cilia</b> (sweep mucus out of airways).</li>
<li>Chemicals: stomach acid, <b>lysozyme</b> in tears and saliva, acidic skin secretions, normal bacteria that crowd out pathogens.</li>
</ul>
<p><b>Second line of defense</b>: internal defenses:</p>
<ul>
<li><b>Phagocytes</b> (neutrophils, macrophages) that eat invaders.</li>
<li><b>Natural killer (NK) cells</b> that kill virus-infected and cancer cells.</li>
<li><b>Inflammation</b>.</li>
<li><b>Fever</b>.</li>
<li><b>Antimicrobial proteins</b>: interferons and complement.</li>
</ul>
<p><b>Cardinal signs of inflammation</b>: <b>redness</b>, <b>heat</b>, <b>swelling</b>, <b>pain</b> and sometimes <b>loss of function</b>.</p>`,
        `<p><b>Inflammatory response</b>:</p>
<ol>
<li>Injured cells and <b>mast cells</b> release <b>histamine</b>, <b>kinins</b>, <b>prostaglandins</b> and cytokines.</li>
<li><b>Vasodilation</b> → more blood flow → redness and heat.</li>
<li>Increased <b>capillary permeability</b> → fluid and proteins leak out → swelling (exudate); clotting proteins wall off the area.</li>
<li>Swelling and chemicals (kinins, prostaglandins) stimulate pain receptors → pain.</li>
<li><b>Phagocyte mobilization</b>: neutrophils arrive first (margination, diapedesis, chemotaxis), then monocytes become macrophages. Dead neutrophils, debris and fluid form <b>pus</b>.</li>
<li>Repair: tissue regenerates or is replaced by scar tissue.</li>
</ol>
<p><b>Fever</b>: macrophages release <b>pyrogens</b> (IL-1, IL-6, TNF) → prostaglandin E2 resets the <b>hypothalamic thermostat</b> higher. Moderate fever slows bacterial growth (the liver and spleen hold back iron and zinc) and speeds repair.</p>
<p><b>Interferons</b>: virus-infected cells release them to warn neighboring cells to resist viral replication.</p>
<p><b>Complement</b>: about 20 plasma proteins that, when activated, <b>opsonize</b> (coat microbes for easier phagocytosis), boost inflammation and punch holes in bacteria (<b>membrane attack complex</b>).</p>
<p>Innate cells recognize common microbial patterns (such as LPS in bacterial cell walls) using <b>Toll-like receptors</b>.</p>`,
        `<p><b>Infection assessment</b>: local signs (redness, warmth, swelling, pain, drainage) and systemic signs (fever, chills, tachycardia, fatigue, elevated WBC with left shift, elevated CRP). Older adults may show only <b>confusion</b>, falls or decreased appetite and may not mount a fever.</p>
<p><b>Fever care</b>: antipyretics (acetaminophen; NSAIDs if appropriate), fluids, light clothing; avoid shivering, which raises temperature. Remember the antipyretic may mask a fever pattern.</p>
<p><b>Anti-inflammatory drugs</b>: NSAIDs block COX enzymes (less prostaglandin): watch for GI bleeding, kidney injury and raised BP. <b>Corticosteroids</b> broadly suppress inflammation and immunity: monitor glucose, watch for infection and masked signs of infection, and taper long courses.</p>
<p><b>Standard precautions</b> for every client: hand hygiene before and after contact (soap and water for <i>C. difficile</i> spores, since alcohol doesn't kill them), PPE based on expected exposure, safe injection practices.</p>
<p><b>Transmission-based precautions</b>: <b>contact</b> (MRSA, <i>C. diff</i>), <b>droplet</b> (influenza, pertussis, meningococcus; mask within 3 to 6 feet), <b>airborne</b> (TB, measles, chickenpox; N95 and negative-pressure room).</p>`,
        `<p>Innate immunity has memory of a sort: <b>trained immunity</b>, epigenetic and metabolic reprogramming of monocytes and their bone marrow progenitors after exposures such as BCG vaccination or beta-glucan, enhances responses to unrelated pathogens for months, possibly explaining BCG's nonspecific protective effects in infants.</p>
<p>Pattern recognition extends beyond TLRs to NOD-like receptors, RIG-I-like receptors (viral RNA) and the <b>cGAS-STING</b> pathway (cytosolic DNA). Inflammasomes (NLRP3) activate caspase-1 to process IL-1&beta; and IL-18 and trigger <b>pyroptosis</b> via gasdermin D pores. Gain-of-function inflammasome mutations cause autoinflammatory diseases (cryopyrin-associated periodic syndromes) treated with IL-1 blockade; <b>VEXAS syndrome</b> (2020), caused by somatic UBA1 mutations in myeloid cells, is an adult-onset autoinflammatory disease discovered by a genotype-first approach.</p>
<p>Resolution of inflammation is an active process driven by specialized pro-resolving mediators (lipoxins, resolvins, protectins) and macrophage efferocytosis of dead neutrophils, not just the fading of pro-inflammatory signals.</p>`,
      ],
      clinical: `<p><b>An older adult with an infection may not have a fever.</b> New confusion, a fall, poor appetite or a change from baseline can be the only clue to pneumonia, a urinary tract infection or sepsis. Compare to their usual behavior and check vital signs and a full set of assessments.</p>`,
      remember: 'Inflammation in Latin: "rubor, calor, tumor, dolor" (red, hot, swollen, painful) plus "functio laesa" (loss of function). Precautions: "My Chicken Hez TB" for airborne (Measles, Chickenpox, Herpes zoster disseminated, TB).',
    },
  ],
  flashcards: [
    { front: 'Three functions of the lymphatic system', back: 'Return excess tissue fluid, absorb dietary fat (lacteals), house immune defenses.' },
    { front: 'Lacteals', back: 'Lymph capillaries in intestinal villi that absorb fats (chyle).' },
    { front: 'Thoracic duct drains', back: 'Left side of the head, neck and chest, left arm, and everything below the diaphragm; empties into the left subclavian vein.' },
    { front: 'Right lymphatic duct drains', back: 'Right arm and right side of head, neck and chest.' },
    { front: 'Primary lymphoid organs', back: 'Red bone marrow (B cells mature) and thymus (T cells mature).' },
    { front: 'Secondary lymphoid organs', back: 'Lymph nodes, spleen, tonsils, MALT (Peyer\'s patches, appendix).' },
    { front: 'Spleen functions', back: 'Filters blood, removes old RBCs (red pulp), immune responses (white pulp), stores platelets.' },
    { front: 'After splenectomy, teach', back: 'Vaccines (pneumococcal, Hib, meningococcal) and treat any fever as an emergency.' },
    { front: 'Concerning lymph node findings', back: 'Hard, fixed, painless, enlarging, or over about 1 to 2 cm for more than a few weeks.' },
    { front: 'Innate vs adaptive immunity', back: 'Innate: born with, fast, nonspecific. Adaptive: learned, slower at first, specific, has memory.' },
    { front: 'First line of defense', back: 'Skin, mucous membranes, mucus, cilia, stomach acid, lysozyme, normal flora.' },
    { front: 'Cardinal signs of inflammation', back: 'Redness, heat, swelling, pain, loss of function.' },
    { front: 'Chemicals that start inflammation', back: 'Histamine, kinins, prostaglandins, cytokines.' },
    { front: 'First phagocytes to arrive at an infection', back: 'Neutrophils (then monocytes/macrophages).' },
    { front: 'How fever starts', back: 'Pyrogens (IL-1, IL-6, TNF) → prostaglandin E2 → hypothalamus sets a higher temperature.' },
    { front: 'Interferons', back: 'Proteins from virus-infected cells that help neighboring cells resist viral replication.' },
    { front: 'Complement functions', back: 'Opsonization, inflammation, and lysis by the membrane attack complex.' },
    { front: 'Airborne precaution diseases', back: 'TB, measles, varicella (and disseminated zoster). N95 and negative-pressure room.' },
  ],
};
