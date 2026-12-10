export default {
  id: 'leukocytes',
  title: 'White Blood Cells and Platelets',
  summary: 'The five types of leukocytes, the differential count, leukemias and neutropenia, and platelet structure and disorders.',
  objectives: [
    'Identify the five types of leukocytes and their main functions.',
    'Interpret a WBC differential, including a left shift.',
    'Describe leukemia, leukocytosis and leukopenia with related nursing care.',
    'Describe platelet formation, function and thrombocytopenia precautions.',
  ],
  sections: [
    {
      id: 'wbc-types',
      title: 'Types of white blood cells',
      figure: 'wbcTypes',
      levels: [
        `<p><b>White blood cells</b> are your body's soldiers. There are five kinds, and each has a different job. Some eat germs, some fight worms and allergies, and some make special weapons called antibodies. When you are sick, your body makes extra soldiers to win the fight.</p>`,
        `<p><b>Leukocytes</b> (white blood cells, WBCs) defend the body. Unlike RBCs, they have a <b>nucleus</b> and can leave the blood to fight in tissues.</p>
<p>Two groups, based on whether you can see granules in them under a microscope:</p>
<ul>
<li><b>Granulocytes</b>: <b>neutrophils</b>, <b>eosinophils</b>, <b>basophils</b>.</li>
<li><b>Agranulocytes</b>: <b>lymphocytes</b>, <b>monocytes</b>.</li>
</ul>
<table><tr><th>Cell</th><th>% of WBCs</th><th>Main job</th></tr>
<tr><td>Neutrophil</td><td>50 to 70%</td><td>First responder; eats bacteria</td></tr>
<tr><td>Lymphocyte</td><td>20 to 40%</td><td>B cells make antibodies; T cells kill infected cells</td></tr>
<tr><td>Monocyte</td><td>2 to 8%</td><td>Becomes a macrophage in tissues; big eater</td></tr>
<tr><td>Eosinophil</td><td>1 to 4%</td><td>Parasites (worms), allergies</td></tr>
<tr><td>Basophil</td><td>0.5 to 1%</td><td>Releases histamine (inflammation, allergy)</td></tr></table>`,
        `<p><b>Granulocytes</b>:</p>
<ul>
<li><b>Neutrophils</b>: multi-lobed nucleus (3 to 5 lobes; "polys" or PMNs), pale lilac granules. Phagocytose bacteria using <b>respiratory burst</b> (oxidants) and defensins. Live hours to a few days. Immature forms are <b>bands</b>.</li>
<li><b>Eosinophils</b>: bilobed nucleus, red-orange granules (stain with eosin). Release enzymes that damage parasitic worms; dampen allergic reactions; rise in allergies, asthma and parasitic infections.</li>
<li><b>Basophils</b>: bilobed or S-shaped nucleus hidden by dark purple granules containing <b>histamine</b> (vasodilator) and <b>heparin</b> (anticoagulant). Related to tissue mast cells.</li>
</ul>
<p><b>Agranulocytes</b>:</p>
<ul>
<li><b>Lymphocytes</b>: large round nucleus with a thin rim of cytoplasm. <b>B cells</b> become plasma cells that make antibodies; <b>T cells</b> (helper, cytotoxic) direct and carry out cell-mediated immunity; <b>NK cells</b> kill virus-infected and tumor cells. Mostly found in lymphoid tissue, not blood.</li>
<li><b>Monocytes</b>: largest WBC, kidney- or horseshoe-shaped nucleus. Enter tissues and become <b>macrophages</b> (phagocytes and antigen-presenting cells).</li>
</ul>
<p>WBCs leave capillaries by <b>diapedesis</b> (squeezing between endothelial cells), follow chemical signals (<b>chemotaxis</b>) and engulf invaders (<b>phagocytosis</b>).</p>`,
        `<p><b>Interpreting the differential</b>:</p>
<ul>
<li><b>Neutrophilia</b>: acute bacterial infection, inflammation, tissue damage, stress, <b>corticosteroids</b> (demargination).</li>
<li><b>Left shift</b>: more <b>bands</b> (immature neutrophils) than usual, meaning the marrow is rushing out reinforcements: suggests serious bacterial infection or sepsis.</li>
<li><b>Lymphocytosis</b>: viral infections (mononucleosis, pertussis), chronic lymphocytic leukemia.</li>
<li><b>Eosinophilia</b>: allergies, asthma, parasites, some drug reactions (such as DRESS).</li>
<li><b>Monocytosis</b>: chronic infections (tuberculosis), recovery phase of infection.</li>
<li><b>Lymphopenia</b>: HIV (CD4 count), steroids, chemo.</li>
</ul>
<p><b>Neutropenic precautions</b> (ANC below 1,000, especially below 500): private room, strict hand hygiene, no fresh flowers or standing water, avoid sick visitors, and follow agency diet policy (many have moved away from strict "neutropenic diets" to standard safe food handling). Avoid rectal temperatures, suppositories and enemas. Report a temperature of 38 &deg;C (100.4 &deg;F) or higher right away.</p>`,
        `<p>Neutrophils kill by more than phagocytosis: <b>neutrophil extracellular traps (NETs)</b> are webs of decondensed chromatin studded with histones and granule proteases (released after PAD4-mediated histone citrullination). NETs trap microbes but also drive thrombosis (immunothrombosis), autoimmunity (lupus, vasculitis) and organ injury in sepsis and severe COVID-19.</p>
<p>Leukocyte extravasation follows a multistep adhesion cascade: <b>selectin</b>-mediated rolling (P- and E-selectin on endothelium binding PSGL-1), chemokine-triggered <b>integrin</b> activation (LFA-1, Mac-1 changing to high-affinity conformations), firm adhesion to ICAM-1, crawling, and transendothelial migration (mostly paracellular, via PECAM-1 and JAM proteins). Leukocyte adhesion deficiency type I (CD18 defect) causes delayed umbilical cord separation and recurrent infections without pus despite very high blood neutrophil counts.</p>
<p>Monocyte-derived macrophages coexist with embryonically seeded tissue-resident macrophages (microglia, Kupffer cells, alveolar macrophages) that self-renew locally, overturning the older view that all tissue macrophages derive from blood monocytes.</p>`,
      ],
      remember: 'Most to least common: "Never Let Monkeys Eat Bananas" (Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils). Granulocytes are "BEN" (Basophils, Eosinophils, Neutrophils). Eosinophils fight worms: "Eos eat worms."',
    },
    {
      id: 'wbc-platelet-disorders',
      title: 'Platelets and white cell disorders',
      levels: [
        `<p><b>Platelets</b> are tiny pieces of cells that rush to a cut and stick together like a pile of band-aids to stop the bleeding. Sometimes the body makes too many or too few blood cells. <b>Leukemia</b> is a cancer where the body makes lots of broken white blood cells that can't do their job.</p>`,
        `<p><b>Platelets</b> (thrombocytes) are small fragments of large marrow cells called <b>megakaryocytes</b>. They have no nucleus and live about <b>7 to 10 days</b>. About one-third are stored in the <b>spleen</b>.</p>
<p>Platelets help stop bleeding by forming a <b>platelet plug</b> and releasing chemicals that start clotting.</p>
<ul>
<li><b>Thrombocytopenia</b>: low platelets (below 150,000). Causes bruising, tiny red-purple spots called <b>petechiae</b>, nosebleeds and bleeding gums.</li>
<li><b>Leukocytosis</b>: WBC count above about 10,000 (often infection).</li>
<li><b>Leukopenia</b>: WBC count below about 5,000 (higher infection risk).</li>
<li><b>Leukemia</b>: cancer of WBC-forming cells. The marrow fills with abnormal cells, crowding out normal RBCs, WBCs and platelets.</li>
</ul>`,
        `<p><b>Leukemias</b> are named by the cell line and speed:</p>
<ul>
<li><b>Acute</b> (rapid, immature "blast" cells) versus <b>chronic</b> (slower, more mature cells).</li>
<li><b>Lymphocytic (lymphoblastic)</b> versus <b>myelogenous (myeloid)</b>.</li>
<li>ALL is the most common childhood cancer; AML is the most common acute leukemia in adults; CLL is the most common leukemia in older adults in Western countries; CML is linked to the <b>Philadelphia chromosome</b> (BCR-ABL fusion).</li>
</ul>
<p>Leukemia symptoms come from marrow failure: <b>anemia</b> (fatigue, pallor), <b>neutropenia</b> (infections, fever) and <b>thrombocytopenia</b> (bleeding, bruising), plus bone pain and enlarged lymph nodes, liver or spleen. Ironically, the WBC count is often very high, but the cells don't work.</p>
<p><b>Infectious mononucleosis</b> (Epstein-Barr virus): fever, sore throat, swollen lymph nodes, fatigue and atypical lymphocytes; the spleen can enlarge and rupture, so avoid contact sports for at least 3 to 4 weeks.</p>
<p><b>Platelet function</b> is blocked by <b>aspirin</b> (irreversibly, for the platelet's life span) and other NSAIDs (reversibly).</p>`,
        `<p><b>Bleeding precautions</b> (platelets below about 50,000; stricter below 20,000):</p>
<ul>
<li>Soft toothbrush, electric razor, no flossing if gums bleed.</li>
<li>Avoid IM injections, rectal temperatures, enemas and suppositories when possible; apply pressure 5 to 10 minutes after needle sticks.</li>
<li>No aspirin or NSAIDs; check for blood in urine, stool, emesis; watch for headache or confusion (brain bleed).</li>
<li>Fall prevention; avoid straining (stool softeners); blow nose gently.</li>
<li>Platelet transfusion thresholds are often about 10,000 for prophylaxis in stable patients, higher before procedures or with active bleeding.</li>
</ul>
<p><b>Immune thrombocytopenia (ITP)</b>: antibodies destroy platelets. Often follows a viral illness in children and resolves; adults may need steroids, IVIG, TPO agonists or splenectomy.</p>
<p><b>Tumor lysis syndrome</b> can follow chemo for leukemias and lymphomas: dying cells release potassium, phosphate and uric acid (with low calcium), risking kidney failure and arrhythmias. Prevent with aggressive hydration and allopurinol or rasburicase.</p>`,
        `<p>Leukemia treatment exemplifies targeted therapy: <b>imatinib</b> (2001) inhibits the BCR-ABL tyrosine kinase and turned CML into a chronic condition with near-normal life expectancy; some patients in deep molecular remission can stop therapy (treatment-free remission). Asciminib binds the myristoyl pocket of ABL (allosteric, "STAMP" inhibitor), active against many resistance mutations.</p>
<p>In B-ALL, <b>CAR T cells</b> (tisagenlecleucel, the first FDA-approved CAR T therapy in 2017) and bispecific T-cell engagers (blinatumomab, CD19 x CD3) induce deep remissions; antigen-negative relapse (CD19 loss) is a major escape mechanism, prompting dual-target designs. CAR T toxicities include <b>cytokine release syndrome</b> (treated with the IL-6 receptor antibody tocilizumab) and neurotoxicity (ICANS). In 2024 the FDA added a boxed warning about secondary T-cell malignancies after CAR T therapy.</p>
<p>Platelets are increasingly recognized as immune cells: they express Toll-like receptors, bind bacteria, form platelet-neutrophil aggregates that promote NET release, and secrete chemokines and growth factors that shape inflammation and tumor metastasis.</p>`,
      ],
      clinical: `<p><b>Petechiae that don't blanch</b> (stay red when pressed) mean bleeding into the skin. In a client with low platelets, look in the mouth and at the legs. In a child with fever and a spreading non-blanching rash, think <b>meningococcal sepsis</b>: this is an emergency.</p>`,
      remember: 'Low platelet precautions: "Soft brush, electric shave, no shots, no aspirin." CML = "Philadelphia Chromosome, Pretty Much CML." Mono spleen: "no contact sports or the spleen goes splat."',
    },
  ],
  flashcards: [
    { front: 'Five types of leukocytes, most to least common', back: 'Neutrophils, lymphocytes, monocytes, eosinophils, basophils ("Never Let Monkeys Eat Bananas").' },
    { front: 'Granulocytes vs agranulocytes', back: 'Granulocytes: neutrophils, eosinophils, basophils. Agranulocytes: lymphocytes, monocytes.' },
    { front: 'Neutrophil', back: 'Most common WBC (50 to 70%); multi-lobed nucleus; first responder phagocyte for bacteria.' },
    { front: 'Eosinophil', back: 'Red-orange granules, bilobed nucleus; fights parasitic worms, involved in allergies and asthma.' },
    { front: 'Basophil', back: 'Rarest WBC; dark granules with histamine and heparin; inflammation and allergy.' },
    { front: 'Lymphocyte types', back: 'B cells (antibodies via plasma cells), T cells (cell-mediated immunity), NK cells.' },
    { front: 'Monocyte', back: 'Largest WBC; kidney-shaped nucleus; becomes a macrophage in tissues.' },
    { front: 'Diapedesis', back: 'WBCs squeezing out of capillaries between endothelial cells into tissues.' },
    { front: 'Left shift', back: 'Increase in band (immature) neutrophils, suggesting acute bacterial infection or sepsis.' },
    { front: 'Platelets: origin and life span', back: 'Fragments of megakaryocytes; live 7 to 10 days.' },
    { front: 'Thrombocytopenia signs', back: 'Petechiae, bruising (purpura), nosebleeds, bleeding gums, blood in urine or stool.' },
    { front: 'Bleeding precautions', back: 'Soft toothbrush, electric razor, avoid IM shots and rectal routes, no aspirin or NSAIDs, pressure after sticks, fall prevention.' },
    { front: 'Philadelphia chromosome', back: 'BCR-ABL fusion (t(9;22)) in CML; targeted by imatinib.' },
    { front: 'Most common childhood cancer', back: 'Acute lymphoblastic leukemia (ALL).' },
    { front: 'Why do leukemia patients bleed and get infections?', back: 'Abnormal cells crowd the marrow, so normal platelets, RBCs and working WBCs drop.' },
    { front: 'Aspirin and platelets', back: 'Irreversibly blocks platelet COX, so the effect lasts the platelet\'s life (7 to 10 days).' },
    { front: 'Tumor lysis syndrome labs', back: 'High potassium, phosphate, uric acid; low calcium. Prevent with fluids and allopurinol or rasburicase.' },
  ],
};
