export default {
  id: 'bone-tissue',
  title: 'Bone Tissue and Bone Structure',
  summary: 'What bones do, how they are shaped, and how bone is built from the outside in.',
  objectives: [
    'List the functions of the skeletal system.',
    'Classify bones by shape.',
    'Describe the gross anatomy of a long bone.',
    'Compare compact and spongy bone and describe the osteon.',
    'Describe the functions of osteoprogenitor cells, osteoblasts, osteocytes and osteoclasts.',
  ],
  sections: [
    {
      id: 'skeleton-functions',
      title: 'What bones do and their shapes',
      levels: [
        `<p>Your <b>bones</b> are your body's frame, like the wooden beams of a house. Without them, you would flop like a jellyfish!</p>
<p>Bones also:</p>
<ul>
<li><b>Protect</b> soft parts: your skull is a helmet for your brain, and your ribs are a cage around your heart and lungs.</li>
<li>Help you <b>move</b>: muscles pull on bones like ropes on levers.</li>
<li><b>Store</b> calcium, which your body needs, like a piggy bank.</li>
<li><b>Make blood</b>! The soft middle of some bones, called marrow, is a blood factory.</li>
</ul>
<p>Grown-ups have <b>206</b> bones. Babies have more, but some join together as they grow.</p>`,
        `<p>The <b>skeletal system</b> includes bones, cartilage, ligaments and joints. Functions:</p>
<ul>
<li><b>Support:</b> holds the body up and gives it shape.</li>
<li><b>Protection:</b> skull, vertebrae and ribs protect the brain, spinal cord, heart and lungs.</li>
<li><b>Movement:</b> bones act as levers that muscles pull on.</li>
<li><b>Mineral storage:</b> bones store <b>calcium</b> and phosphate and release them when the blood needs them.</li>
<li><b>Blood cell production</b> (hematopoiesis) in <b>red bone marrow</b>.</li>
<li><b>Fat storage</b> in <b>yellow bone marrow</b>.</li>
</ul>
<p>Bones are classified by shape: <b>long</b> (longer than wide, like the femur), <b>short</b> (cube-like, wrist and ankle bones), <b>flat</b> (thin, like the skull and sternum), <b>irregular</b> (complex shapes, like vertebrae), and <b>sesamoid</b> (small, inside tendons, like the kneecap).</p>`,
        `<p><b>Functions of bone</b>: support, protection, movement (levers for muscles), mineral storage and homeostasis (about 99% of body calcium; also phosphate), <b>hematopoiesis</b> in red marrow, triglyceride storage in yellow marrow, and endocrine regulation (osteocalcin, FGF23).</p>
<p>The adult skeleton has <b>206 bones</b>: the <b>axial skeleton</b> (80: skull, vertebral column, thoracic cage, hyoid, ear ossicles) and the <b>appendicular skeleton</b> (126: limbs and girdles).</p>
<table>
<tr><th>Shape</th><th>Description</th><th>Examples</th></tr>
<tr><td><b>Long</b></td><td>Longer than wide; shaft plus two ends; act as levers</td><td>Femur, humerus, phalanges, metacarpals</td></tr>
<tr><td><b>Short</b></td><td>Cube-shaped; stability and some motion</td><td>Carpals, tarsals</td></tr>
<tr><td><b>Flat</b></td><td>Thin, often curved; protection and muscle attachment</td><td>Cranial bones, sternum, ribs, scapulae</td></tr>
<tr><td><b>Irregular</b></td><td>Complex shapes</td><td>Vertebrae, facial bones, os coxae</td></tr>
<tr><td><b>Sesamoid</b></td><td>Small, round, embedded in tendons; protect tendons and improve leverage</td><td>Patella</td></tr>
</table>
<p>In adults, red marrow is found mainly in flat and irregular bones (sternum, hip bones, vertebrae) and the proximal ends of the femur and humerus; most long-bone cavities hold yellow marrow.</p>`,
        `<ul>
<li><b>Bone marrow biopsy</b> is usually taken from the <b>posterior iliac crest</b> (sometimes the sternum) because these bones keep red marrow in adults. Afterward, apply pressure and monitor for bleeding, especially in patients with low platelets.</li>
<li><b>Intraosseous (IO) access</b> into marrow (proximal tibia or humerus) is used in emergencies when an IV cannot be placed. Marrow drains into the circulation, so drugs and fluids work about as fast as IV.</li>
<li><b>Bone protects organs</b>, so fractures can injure them: rib fractures can puncture lungs (pneumothorax) or the spleen and liver; pelvic fractures can cause massive hidden bleeding; skull fractures can injure the brain.</li>
<li><b>Calcium homeostasis:</b> when serum calcium is low, bone is broken down to raise it. Normal total serum calcium is about 8.6 to 10.2 mg/dL (ranges vary by lab). Long-term low calcium intake or high PTH weakens bone.</li>
</ul>`,
        `<p>Bone is now recognized as an endocrine organ. Osteocytes secrete FGF23, which acts on kidney Klotho-FGFR complexes to promote phosphaturia and suppress 1α-hydroxylase; excess FGF23 causes X-linked hypophosphatemic rickets (PHEX loss) and tumor-induced osteomalacia, treated with the anti-FGF23 antibody burosumab. Undercarboxylated osteocalcin from osteoblasts has been proposed to regulate insulin secretion, male fertility and cognition in mice, though these findings were contested by independent osteocalcin-knockout lines (2020), a cautionary example in endocrine discovery. Sclerostin (SOST) from osteocytes inhibits Wnt signaling to suppress bone formation, the target of romosozumab.</p>
<p>Bone marrow is a niche ecosystem: hematopoietic stem cells localize near sinusoidal and arteriolar endothelium and LepR+ perivascular stromal cells secreting CXCL12 and SCF. Marrow adipose tissue expands with age, caloric restriction and radiation and is distinct from peripheral fat. Skeletal stem cells have been prospectively isolated in mice and humans (Chan, Longaker), with region-specific identities that may explain site-specific healing differences.</p>`,
      ],
      remember: 'Bone functions "SPAM HF": Support, Protection, Attachment for Movement, Mineral storage, Hematopoiesis, Fat storage. 206 bones = 80 axial + 126 appendicular.',
    },
    {
      id: 'bone-structure',
      title: 'Structure of a long bone',
      figure: 'longBone',
      levels: [
        `<p>A long bone, like the big bone in your leg, is shaped like a <b>dog bone</b>: a long middle part with two knobby ends.</p>
<p>The outside is very hard and smooth. Inside the ends, the bone looks like a hard <b>sponge</b>, full of little holes, which makes it strong but light. The middle of the long part is hollow and filled with soft <b>marrow</b>.</p>`,
        `<p>Parts of a <b>long bone</b>:</p>
<ul>
<li><b>Diaphysis:</b> the long shaft in the middle.</li>
<li><b>Epiphyses:</b> the two ends. They are covered with smooth <b>articular cartilage</b> where they meet other bones.</li>
<li><b>Epiphyseal plate</b> (growth plate): a layer of cartilage between the shaft and end where children's bones grow longer. In adults it becomes a line (<b>epiphyseal line</b>).</li>
<li><b>Medullary cavity:</b> the hollow center of the shaft, filled with marrow.</li>
<li><b>Periosteum:</b> a tough membrane covering the outside of the bone, with blood vessels and nerves.</li>
<li><b>Endosteum:</b> a thin membrane lining the inside.</li>
</ul>
<p>Bone tissue comes in two types: <b>compact bone</b> (dense and solid, on the outside) and <b>spongy bone</b> (lattice-like, inside the ends).</p>`,
        `<p><b>Gross anatomy of a long bone</b>:</p>
<ul>
<li><b>Diaphysis</b>: shaft of compact bone surrounding the <b>medullary (marrow) cavity</b> (yellow marrow in adults).</li>
<li><b>Epiphyses</b>: proximal and distal ends; outer compact bone, inner <b>spongy bone</b> with red marrow; covered by hyaline <b>articular cartilage</b>.</li>
<li><b>Metaphysis</b>: region between diaphysis and epiphysis, containing the <b>epiphyseal plate</b> (hyaline cartilage, growth in length) in children, or the <b>epiphyseal line</b> in adults.</li>
<li><b>Periosteum</b>: outer fibrous layer (dense irregular CT) and inner osteogenic layer (osteoprogenitor cells, osteoblasts, osteoclasts). Richly supplied with nerves and vessels; anchored by <b>perforating (Sharpey's) fibers</b>; attachment for tendons and ligaments.</li>
<li><b>Endosteum</b>: thin membrane lining internal surfaces (medullary cavity, trabeculae, canals).</li>
<li><b>Nutrient foramen</b>: opening for the nutrient artery.</li>
</ul>
<p><b>Microscopic structure</b>:</p>
<ul>
<li><b>Compact (cortical) bone</b>: organized into <b>osteons (Haversian systems)</b>, cylinders of concentric <b>lamellae</b> around a <b>central (Haversian) canal</b> carrying vessels and nerves. Osteocytes live in <b>lacunae</b> between lamellae and connect through tiny <b>canaliculi</b>. <b>Perforating (Volkmann) canals</b> run at right angles to connect central canals with the periosteum and medullary cavity.</li>
<li><b>Spongy (cancellous, trabecular) bone</b>: no osteons; a lattice of thin plates (<b>trabeculae</b>) aligned along lines of stress; spaces filled with red marrow. Lightens bone and houses hematopoiesis.</li>
</ul>`,
        `<ul>
<li><b>Periosteum is very pain-sensitive</b>, which is why fractures and bone bruises hurt so much, and why bone metastases cause severe pain. Bone pain that is worse at night is a red flag in cancer patients.</li>
<li><b>Growth plate fractures</b> (Salter-Harris) in children can stop or distort growth in that limb, so they need careful orthopedic follow-up.</li>
<li><b>Osteomyelitis</b> (bone infection) can spread through the rich blood supply; children often get it in the metaphysis of long bones. Treatment requires long courses of IV antibiotics (often 4 to 6 weeks via a PICC line).</li>
<li><b>Fat embolism</b> can follow fractures of long bones (especially the femur) or the pelvis: fat from yellow marrow enters the bloodstream. Watch for the classic triad within 24 to 72 hours: <b>respiratory distress</b>, <b>confusion</b> and <b>petechiae</b> (chest, axilla, conjunctiva).</li>
<li><b>Spongy bone</b> (vertebrae, hip, wrist) is lost faster in osteoporosis, so these are the classic fragility fracture sites.</li>
</ul>`,
        `<p>Bone is a hierarchical composite: type I collagen fibrils (about 100 nm diameter) mineralized with plate-like carbonated apatite crystals (a few nm thick) in gap zones and between fibrils, organized into lamellae with rotating fibril orientation (twisted plywood), osteons and trabeculae. This structure yields toughness through crack deflection at cement lines and lamellar interfaces, fibril sliding and microcracking. Aging and some drugs reduce toughness independent of density: advanced glycation end-product crosslinks (pentosidine) accumulate with age and diabetes, explaining why type 2 diabetics fracture at higher BMD.</p>
<p>The osteocyte lacunar-canalicular network is vast (estimated 3.7 trillion connections in an adult skeleton, surface area exceeding 200 m²). Fluid flow through canaliculi during loading generates shear stress on osteocyte dendrites, sensed via primary cilia, integrins, Piezo1 and connexin 43 hemichannels, which downregulates sclerostin and promotes formation. Osteocytes also remodel their own perilacunar matrix (osteocytic osteolysis), notably during lactation, contributing to mineral release. Cortical bone porosity rises with age through intracortical remodeling, contributing more to postmenopausal bone loss than previously appreciated (Seeman, Zebaze).</p>`,
      ],
      remember: 'DIAphysis = the DIAgonal long shaft. EPIphysis = the End Pieces. Osteon = "Haversian house": central canal in the middle, lamellae as rings, osteocytes in lacunae talking through canaliculi.',
    },
    {
      id: 'bone-cells',
      title: 'Bone cells',
      levels: [
        `<p>Bones are alive! They have little worker cells that build bone and others that break it down, like a crew that is always fixing up an old house.</p>
<ul>
<li><b>Builder cells</b> (osteoblasts) make new bone.</li>
<li><b>Keeper cells</b> (osteocytes) live inside the bone and check that it is healthy.</li>
<li><b>Chewer cells</b> (osteoclasts) eat away old bone so it can be replaced.</li>
</ul>`,
        `<p>Bone tissue has four kinds of cells:</p>
<ul>
<li><b>Osteoprogenitor (osteogenic) cells:</b> stem cells that divide and become osteoblasts.</li>
<li><b>Osteoblasts:</b> bone-<b>building</b> cells. They make the matrix (collagen) and help it harden with calcium.</li>
<li><b>Osteocytes:</b> mature bone cells trapped in the matrix they made. They maintain the bone and sense stress.</li>
<li><b>Osteoclasts:</b> large cells with many nuclei that <b>break down</b> (resorb) bone, releasing calcium into the blood.</li>
</ul>
<p>Bone is constantly being broken down and rebuilt. This is called <b>remodeling</b>.</p>`,
        `<table>
<tr><th>Cell</th><th>Origin</th><th>Function</th><th>Location</th></tr>
<tr><td><b>Osteoprogenitor (osteogenic)</b></td><td>Mesenchymal stem cells</td><td>Mitotic; differentiate into osteoblasts</td><td>Inner periosteum, endosteum, central canals</td></tr>
<tr><td><b>Osteoblast</b></td><td>Osteoprogenitor cells</td><td>Secrete <b>osteoid</b> (unmineralized matrix: collagen and proteoglycans) and initiate mineralization; do not divide</td><td>Bone surfaces where new bone forms</td></tr>
<tr><td><b>Osteocyte</b></td><td>Osteoblasts trapped in matrix</td><td>Maintain matrix, sense mechanical strain, signal osteoblasts and osteoclasts; most abundant bone cell</td><td>Lacunae, connected by canaliculi</td></tr>
<tr><td><b>Osteoclast</b></td><td>Fusion of monocyte/macrophage-lineage cells (hematopoietic origin)</td><td>Multinucleate; <b>resorb</b> bone with acid and enzymes at a ruffled border</td><td>Resorption pits (Howship lacunae) on bone surfaces</td></tr>
</table>
<p><b>Bone matrix</b>: about one-third organic (osteoid: mostly <b>collagen</b>, giving flexibility and tensile strength) and two-thirds inorganic (<b>hydroxyapatite</b>, calcium phosphate crystals, giving hardness and compressive strength). Without collagen bone shatters (brittle); without minerals it bends (rubbery).</p>
<p>Remember the difference: osteo<b>B</b>lasts <b>B</b>uild, osteo<b>C</b>lasts <b>C</b>hew (or "Cut").</p>`,
        `<ul>
<li><b>Bisphosphonates</b> (alendronate, risedronate, zoledronic acid) inhibit <b>osteoclasts</b> to treat osteoporosis and bone metastases. Oral alendronate teaching: take first thing in the morning with a <b>full glass of plain water</b> on an empty stomach, <b>stay upright for at least 30 minutes</b>, and wait 30 minutes before food, drinks or other medications (prevents esophagitis and poor absorption). Rare risks: osteonecrosis of the jaw (dental exams before starting) and atypical femur fractures.</li>
<li><b>Denosumab</b> blocks RANKL to stop osteoclast formation; doses should not be stopped abruptly without a plan (rebound bone loss and vertebral fractures).</li>
<li><b>Hypercalcemia of malignancy</b>: tumors stimulate osteoclasts (via PTHrP or bone metastases), causing confusion, constipation, polyuria, kidney stones and dysrhythmias ("bones, stones, groans and psychiatric overtones"). Treat with IV fluids, then bisphosphonates or calcitonin.</li>
<li><b>Alkaline phosphatase (ALP)</b> rises with osteoblast activity (healing fractures, Paget disease, bone metastases, growing children) as well as with liver disease.</li>
</ul>`,
        `<p>Osteoclastogenesis is governed by the RANKL/RANK/OPG axis: osteoblast-lineage cells and, predominantly, osteocytes express RANKL (with M-CSF), which binds RANK on monocyte-macrophage precursors, activating TRAF6, NF-κB, c-Fos and NFATc1 to drive fusion (DC-STAMP, OC-STAMP) and expression of resorptive machinery: integrin αvβ3 sealing zone, V-ATPase (TCIRG1) proton pumps and ClC-7 chloride channels acidifying the resorption lacuna to dissolve hydroxyapatite, and cathepsin K degrading collagen. Mutations in TCIRG1, CLCN7 and CA2 cause osteopetrosis (dense but brittle bone, marrow failure, cranial nerve compression), treated by HSCT in severe infantile forms. Osteoprotegerin is a decoy receptor for RANKL; estrogen increases OPG and suppresses RANKL, explaining postmenopausal bone loss.</p>
<p>Coupling of formation to resorption occurs in basic multicellular units within remodeling compartments canopied by bone lining cells. Coupling signals include matrix-released TGF-β1 and IGF-1, osteoclast-derived factors (sphingosine-1-phosphate, CTHRC1), and reverse signaling via vesicular RANK binding osteoblast RANKL (Ikebuchi, 2018). Bisphosphonates bind hydroxyapatite and are internalized by resorbing osteoclasts; nitrogen-containing bisphosphonates inhibit farnesyl pyrophosphate synthase in the mevalonate pathway, impairing small GTPase prenylation and osteoclast function, which also activates Vγ9Vδ2 T cells and causes the acute-phase reaction after IV zoledronate.</p>`,
      ],
      remember: 'Osteo-Blasts Build, osteo-Clasts Chew/Cut, osteo-Cytes Chill in lacunae (sit and maintain). Bisphosphonate teaching: "Water, Upright, Wait 30."',
    },
  ],
  flashcards: [
    { front: 'Functions of the skeletal system', back: 'Support, protection, movement, mineral (calcium, phosphate) storage, blood cell formation, fat storage.' },
    { front: 'Number of bones in the adult skeleton', back: '206 (80 axial, 126 appendicular).' },
    { front: 'Five bone shapes with examples', back: 'Long (femur), short (carpals), flat (sternum, skull), irregular (vertebrae), sesamoid (patella).' },
    { front: 'Red vs yellow marrow', back: 'Red: hematopoiesis (flat bones, vertebrae, hip, proximal femur/humerus in adults). Yellow: fat storage (long bone shafts).' },
    { front: 'Diaphysis', back: 'Shaft of a long bone; compact bone around the medullary cavity.' },
    { front: 'Epiphysis', back: 'End of a long bone; spongy bone inside, covered with articular cartilage.' },
    { front: 'Epiphyseal plate', back: 'Hyaline cartilage growth plate in children; becomes the epiphyseal line in adults.' },
    { front: 'Periosteum', back: 'Outer membrane of bone with an osteogenic layer; vessels, nerves, attachment via Sharpey\'s fibers.' },
    { front: 'Osteon (Haversian system)', back: 'Structural unit of compact bone: concentric lamellae around a central canal.' },
    { front: 'Canaliculi', back: 'Tiny canals connecting osteocytes in lacunae.' },
    { front: 'Spongy bone', back: 'Lattice of trabeculae without osteons; contains red marrow; lightens bone.' },
    { front: 'Osteoblast', back: 'Bone-building cell that secretes osteoid.' },
    { front: 'Osteocyte', back: 'Mature bone cell in a lacuna; maintains matrix and senses strain.' },
    { front: 'Osteoclast', back: 'Large multinucleate cell that resorbs bone.' },
    { front: 'Organic vs inorganic bone matrix', back: 'Organic (collagen): flexibility. Inorganic (hydroxyapatite): hardness.' },
    { front: 'How to take oral alendronate', back: 'Morning, empty stomach, full glass of plain water, stay upright 30 minutes, wait 30 minutes before food or other meds.' },
    { front: 'Fat embolism triad', back: 'Respiratory distress, confusion, petechiae, usually 24 to 72 hours after long bone or pelvic fracture.' },
  ],
};
