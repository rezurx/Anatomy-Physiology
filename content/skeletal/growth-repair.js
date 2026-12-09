export default {
  id: 'growth-repair',
  title: 'Bone Growth, Remodeling and Repair',
  summary: 'How bones form and grow, how calcium is balanced, how fractures heal, and osteoporosis.',
  objectives: [
    'Compare intramembranous and endochondral ossification.',
    'Describe growth in length at the epiphyseal plate and growth in width.',
    'Explain bone remodeling and the hormonal control of blood calcium.',
    'Classify fractures and describe the stages of fracture repair.',
    'Describe osteoporosis, its risk factors and prevention.',
  ],
  sections: [
    {
      id: 'ossification',
      title: 'How bones form and grow',
      levels: [
        `<p>Before you were born, your skeleton started out as soft, bendy <b>cartilage</b> and tough sheets of tissue. Little by little, it turned into hard bone. This is called <b>ossification</b>, which means "becoming bone."</p>
<p>Kids grow taller because the long bones have <b>growth plates</b> near their ends. These plates keep making new bone, pushing the ends farther apart. When you finish growing, usually in your late teens, the growth plates turn completely into bone and you stop getting taller.</p>`,
        `<p><b>Ossification</b> is the formation of bone. There are two ways:</p>
<ul>
<li><b>Intramembranous ossification:</b> bone forms directly from sheets of embryonic connective tissue. This makes the <b>flat bones</b> of the skull and the clavicles.</li>
<li><b>Endochondral ossification:</b> bone replaces a <b>cartilage model</b>. This makes most bones, including the long bones.</li>
</ul>
<p>The soft spots on a baby's head (<b>fontanels</b>) are areas where skull bones have not finished forming yet.</p>
<p><b>Growth in length</b> happens at the <b>epiphyseal (growth) plate</b>: cartilage cells divide and are replaced by bone. <b>Growth in width</b> happens as osteoblasts add bone to the outside while osteoclasts remove bone from the inside. Growth hormone, thyroid hormone and sex hormones (estrogen and testosterone) control growth. At the end of puberty, the plates close.</p>`,
        `<p><b>Intramembranous ossification</b>: bone develops directly from <b>mesenchyme</b>. Mesenchymal cells cluster into an ossification center and become osteoblasts, which secrete osteoid that calcifies; trabeculae form woven bone, and the periosteum forms; compact bone later replaces superficial spongy bone. Produces flat bones of the skull, some facial bones, mandible and clavicles.</p>
<p><b>Endochondral ossification</b>: bone replaces a <b>hyaline cartilage model</b>:</p>
<ol>
<li>Bone collar forms around the diaphysis.</li>
<li>Cartilage in the center calcifies; chondrocytes die, leaving cavities.</li>
<li>The periosteal bud (vessels, osteoprogenitors, osteoclasts) invades, forming the <b>primary ossification center</b> and spongy bone.</li>
<li>The diaphysis elongates and a medullary cavity forms; <b>secondary ossification centers</b> appear in the epiphyses (around birth).</li>
<li>Epiphyses ossify; hyaline cartilage remains only at the <b>articular surfaces</b> and <b>epiphyseal plates</b>.</li>
</ol>
<p><b>Zones of the epiphyseal plate</b> (epiphysis to diaphysis): <b>resting (reserve)</b>, <b>proliferation</b> (chondrocytes divide in stacks), <b>hypertrophy</b> (cells enlarge), <b>calcification</b> (matrix calcifies, cells die), <b>ossification</b> (osteoblasts lay down bone). Growth in length is <b>interstitial</b> growth of cartilage on the epiphyseal side, replaced by bone on the diaphyseal side.</p>
<p><b>Appositional growth</b> increases diameter: osteoblasts beneath the periosteum add bone while osteoclasts enlarge the medullary cavity.</p>
<p><b>Hormones</b>: growth hormone (via IGF-1) stimulates the plate; thyroid hormone modulates GH; at puberty, testosterone and estrogen cause a growth spurt and then <b>plate closure</b> (estrogen is the main closure signal in both sexes).</p>`,
        `<ul>
<li><b>Fontanels</b>: the posterior fontanel closes by about 2 months, the anterior by about 12 to 18 months. A <b>bulging</b> fontanel (when calm and upright) suggests increased intracranial pressure; a <b>sunken</b> fontanel suggests dehydration.</li>
<li><b>Growth plate injuries</b> in children are often missed on X-ray; tenderness over a growth plate after injury is treated as a fracture until proven otherwise.</li>
<li><b>Long-term corticosteroids</b> in children can slow growth; growth should be monitored on charts.</li>
<li><b>Growth hormone disorders</b>: excess before plate closure causes <b>gigantism</b>; after closure, <b>acromegaly</b> (bones thicken: large hands, feet, jaw). Deficiency in childhood causes short stature.</li>
<li><b>Achondroplasia</b>, the most common skeletal dysplasia, is caused by a gain-of-function FGFR3 mutation that slows the proliferation zone, shortening long bones while intramembranous bones grow normally.</li>
</ul>`,
        `<p>Growth plate chondrocytes are organized by a PTHrP-Indian hedgehog (IHH) negative feedback loop: PTHrP from periarticular resting chondrocytes keeps proliferating cells from hypertrophy; prehypertrophic chondrocytes secrete IHH, which stimulates PTHrP and chondrocyte proliferation, setting the length of the proliferative column. Resting zone chondrocytes include skeletal stem cells (PTHrP+) that form a niche after secondary ossification center formation (Mizuhashi, 2018). Hypertrophic chondrocytes are not merely dying: lineage tracing shows many transdifferentiate into osteoblasts and marrow stromal cells. Runx2 and Osterix (Sp7) are master transcription factors of osteoblast commitment; Runx2 haploinsufficiency causes cleidocranial dysplasia (absent clavicles, delayed fontanel closure), reflecting its role in intramembranous ossification.</p>
<p>FGFR3 signaling inhibits chondrocyte proliferation and differentiation. Vosoritide, a C-type natriuretic peptide analog acting via NPR-B/cGMP to antagonize FGFR3-MAPK signaling, increases annual growth velocity in children with achondroplasia (approved 2021), and other FGFR3-directed therapies (infigratinib, a tyrosine kinase inhibitor) are in trials. Estrogen's role in plate fusion was established by men with aromatase deficiency or estrogen receptor-α mutations, who remain tall with open plates despite normal testosterone.</p>`,
      ],
      remember: 'INTRAmembranous = flat skull bones and clavicle ("INTRA = INside the membrane, no cartilage"). ENDOCHONDRAL = "ENDO-CHONDRo" = bone INside a CARTILAGE model (most bones). Plate zones: "Real People Have Coffee Often" (Resting, Proliferation, Hypertrophy, Calcification, Ossification).',
    },
    {
      id: 'remodeling-calcium',
      title: 'Remodeling and calcium balance',
      levels: [
        `<p>Even after you stop growing, your bones are always being <b>rebuilt</b>. Old bits get chewed away and new bone is laid down, like repainting an old fence one board at a time. Your whole skeleton gets mostly replaced about every 10 years!</p>
<p>Bones also work like a <b>calcium bank</b>. Your heart, muscles and nerves need calcium all the time. If your blood is low on calcium, your body takes some from your bones. If you have extra, it puts some back. That is why eating calcium and getting vitamin D matter so much.</p>`,
        `<p><b>Remodeling</b> is the continuous process of breaking down old bone (by <b>osteoclasts</b>) and forming new bone (by <b>osteoblasts</b>). It repairs tiny cracks, reshapes bone in response to stress, and helps control blood calcium.</p>
<ul>
<li>Bones get <b>stronger</b> when they are used: weight-bearing exercise builds bone.</li>
<li>Bones get <b>weaker</b> without stress: bed rest or space flight causes bone loss.</li>
</ul>
<p><b>Blood calcium</b> must stay in a narrow range because nerves, muscles, the heart and blood clotting depend on it. Two hormones control it:</p>
<ul>
<li><b>Parathyroid hormone (PTH)</b>: released when blood calcium is <b>low</b>. It raises calcium by stimulating osteoclasts to break down bone, helping the kidneys keep calcium, and activating vitamin D.</li>
<li><b>Calcitonin</b>: from the thyroid, released when blood calcium is <b>high</b>. It lowers blood calcium (its effect is small in adults).</li>
</ul>`,
        `<p><b>Bone remodeling</b> involves coordinated <b>resorption</b> (osteoclasts) and <b>deposition</b> (osteoblasts) in remodeling units. About 5 to 10% of the skeleton is replaced each year; spongy bone turns over faster than compact bone.</p>
<p><b>Control of remodeling</b>:</p>
<ol>
<li><b>Hormonal</b> (calcium homeostasis, a negative feedback loop):
  <ul>
  <li><b>Low blood Ca2+</b> → parathyroid glands release <b>PTH</b> → osteoclast activity increases (indirectly, via osteoblast RANKL), kidneys reabsorb more Ca2+ and excrete phosphate, kidneys make more <b>calcitriol</b> (active vitamin D), which increases intestinal Ca2+ absorption → blood Ca2+ rises.</li>
  <li><b>High blood Ca2+</b> → thyroid parafollicular (C) cells release <b>calcitonin</b> → inhibits osteoclasts → blood Ca2+ falls (minor role in adults).</li>
  </ul></li>
<li><b>Mechanical stress</b> (<b>Wolff's law</b>): bone grows or remodels in response to the forces placed on it. Weight-bearing bones are thicker; bones of the dominant arm are heavier; unused bones atrophy.</li>
</ol>
<p>Other hormones: <b>estrogen</b> and <b>testosterone</b> protect bone mass; <b>glucocorticoids</b> and <b>thyroid hormone excess</b> promote bone loss.</p>
<p><b>Dietary needs</b>: calcium, phosphorus, vitamin D (calcium absorption), vitamin C (collagen), vitamin K (bone proteins), magnesium and protein.</p>`,
        `<ul>
<li><b>Hypocalcemia</b> (for example after thyroid or parathyroid surgery, which can damage the parathyroids): numbness and tingling around the mouth and fingers, muscle cramps, <b>Chvostek sign</b> (facial twitch when tapping the facial nerve), <b>Trousseau sign</b> (carpal spasm with a BP cuff inflated), laryngospasm, seizures, prolonged QT. Keep IV calcium gluconate available after thyroidectomy.</li>
<li><b>Hypercalcemia</b>: fatigue, weakness, constipation, kidney stones, confusion, shortened QT. Causes include hyperparathyroidism, cancer and immobility.</li>
<li><b>Immobility</b> causes rapid bone resorption, raising urinary calcium and kidney stone risk. Encourage mobility and fluids.</li>
<li><b>Calcium and vitamin D teaching</b>: dietary sources (dairy, fortified plant milks, leafy greens, canned fish with bones). Calcium carbonate is best absorbed with food; calcium citrate can be taken anytime. Split doses (absorption is best at 500 mg or less at a time). Separate calcium from levothyroxine, iron and some antibiotics (tetracyclines, fluoroquinolones) by several hours.</li>
<li>Albumin binds calcium, so a low albumin lowers total calcium; ionized calcium is the physiologically active form.</li>
</ul>`,
        `<p>Extracellular Ca2+ is sensed by the calcium-sensing receptor (CaSR), a class C GPCR on parathyroid chief cells and renal thick ascending limb cells. CaSR activation suppresses PTH secretion and renal Ca2+ reabsorption; inactivating mutations cause familial hypocalciuric hypercalcemia (heterozygous, benign) and neonatal severe hyperparathyroidism (homozygous), while calcimimetics (cinacalcet, etelcalcetide) treat secondary hyperparathyroidism in CKD. PTH's effects depend on kinetics: continuous elevation favors resorption, while intermittent daily PTH or PTHrP analogs (teriparatide, abaloparatide) are anabolic, increasing osteoblast number via reduced sclerostin, inhibition of osteoblast apoptosis and activation of lining cells.</p>
<p>Mechanotransduction underlying Wolff's law (formalized as Frost's mechanostat with strain thresholds for modeling and remodeling) acts largely through osteocytes downregulating sclerostin with loading and upregulating it with unloading. Spaceflight produces about 1 to 1.5% loss of hip bone mineral density per month, incompletely recovered after return; countermeasures (resistive exercise devices, bisphosphonates) reduce but do not eliminate loss. Disordered remodeling in CKD (CKD-mineral and bone disorder) ranges from high-turnover osteitis fibrosa to adynamic bone disease and is linked to vascular calcification and cardiovascular mortality.</p>`,
      ],
      clinical: `<p><b>After thyroidectomy</b>, check for tingling around the mouth, muscle twitching, and Chvostek and Trousseau signs. These suggest hypocalcemia from parathyroid injury. Report immediately and keep IV calcium gluconate at the bedside.</p>`,
      remember: 'PTH "Pulls calcium To the blood" (raises Ca). CalciTONin "TONes down" calcium. Wolff\'s law: "Use it or lose it."',
    },
    {
      id: 'fractures',
      title: 'Fractures and how they heal',
      levels: [
        `<p>A <b>fracture</b> is a broken bone. Bones are strong, but a big fall or crash can crack or snap them.</p>
<p>The amazing thing is that bones can <b>fix themselves</b>! First a blood clot forms. Then the body makes a soft patch, then a hard bony bump over the break, and finally it smooths it out. A cast keeps the bone still and straight while it heals, like holding two pieces of a broken stick together while glue dries.</p>`,
        `<p>A <b>fracture</b> is a break in a bone. Types include:</p>
<ul>
<li><b>Closed (simple)</b>: the bone does not break through the skin. <b>Open (compound)</b>: the bone breaks through the skin, with high infection risk.</li>
<li><b>Complete</b> (bone broken all the way through) or <b>incomplete</b>.</li>
<li><b>Comminuted</b>: broken into many pieces. <b>Greenstick</b>: bends and cracks on one side, common in children's flexible bones.</li>
<li><b>Displaced</b> (ends out of line) or <b>nondisplaced</b>.</li>
</ul>
<p><b>Healing steps</b>:</p>
<ol>
<li>A blood clot (<b>hematoma</b>) forms.</li>
<li>A soft <b>callus</b> of cartilage and fibers bridges the break.</li>
<li>A hard <b>bony callus</b> replaces the soft one.</li>
<li><b>Remodeling</b> reshapes the bone over months.</li>
</ol>
<p>Treatment: <b>reduction</b> (lining the ends back up) and <b>immobilization</b> (cast, splint, or surgery with plates and screws).</p>`,
        `<p><b>Fracture classification</b>: position (<b>nondisplaced</b> vs <b>displaced</b>), completeness, skin integrity (<b>open/compound</b> vs <b>closed/simple</b>), and pattern:</p>
<table>
<tr><th>Type</th><th>Description</th></tr>
<tr><td><b>Transverse</b></td><td>Break straight across the long axis</td></tr>
<tr><td><b>Oblique</b> / <b>spiral</b></td><td>Diagonal break / twisting force spirals around the shaft (spiral fractures in infants raise suspicion of abuse)</td></tr>
<tr><td><b>Comminuted</b></td><td>Bone fragments into three or more pieces (common in older adults)</td></tr>
<tr><td><b>Compression</b></td><td>Bone is crushed (vertebrae in osteoporosis)</td></tr>
<tr><td><b>Depressed</b></td><td>Broken bone pressed inward (skull)</td></tr>
<tr><td><b>Greenstick</b></td><td>Incomplete; one side bends, other side breaks (children)</td></tr>
<tr><td><b>Epiphyseal</b></td><td>Through the growth plate</td></tr>
<tr><td><b>Pathologic</b></td><td>Through bone weakened by disease (osteoporosis, tumor) with minimal trauma</td></tr>
</table>
<p><b>Repair</b>:</p>
<ol>
<li><b>Hematoma formation</b> (hours): torn vessels bleed and clot; bone cells die; inflammation and swelling.</li>
<li><b>Fibrocartilaginous (soft) callus</b> (days to about 3 weeks): capillaries grow in; phagocytes clean debris; fibroblasts and chondroblasts form a callus of collagen and cartilage that splints the break.</li>
<li><b>Bony (hard) callus</b> (weeks to months): osteoblasts convert the soft callus to spongy (woven) bone.</li>
<li><b>Bone remodeling</b> (months to years): excess material removed; compact bone restores the shaft shape, guided by stress.</li>
</ol>
<p><b>Treatment</b>: <b>closed reduction</b> (manipulation without surgery) or <b>open reduction</b> (surgery, often with internal fixation: <b>ORIF</b>), then immobilization.</p>`,
        `<ul>
<li><b>Neurovascular checks</b> distal to a fracture or cast (the <b>6 Ps</b>): <b>pain</b>, <b>pallor</b>, <b>pulselessness</b>, <b>paresthesia</b>, <b>paralysis</b>, <b>poikilothermia</b> (coolness). Also check capillary refill and compare to the other side.</li>
<li><b>Compartment syndrome</b>: swelling within a closed fascial compartment cuts off blood flow. The earliest and most important sign is <b>pain out of proportion</b> to the injury, especially with passive stretch, not relieved by opioids. Loss of pulse is a late sign. Notify the provider immediately; loosen or bivalve the cast as ordered; keep the limb at heart level (not above, which lowers perfusion). Fasciotomy may be needed within hours.</li>
<li><b>Open fractures</b> need prompt IV antibiotics and tetanus status checked; cover the wound with a sterile dressing.</li>
<li><b>Cast care</b>: elevate above the heart for the first 24 to 48 hours to reduce swelling (if compartment syndrome is not suspected), handle a wet plaster cast with palms, not fingertips, keep it dry, never insert objects to scratch, and report hot spots, odor or drainage (possible pressure sore or infection).</li>
<li><b>Hip fractures</b> in older adults present with a shortened, externally rotated leg; they carry high mortality and risks of delirium, DVT, pneumonia and pressure injuries.</li>
<li><b>Smoking, diabetes, NSAIDs (possibly), steroids and poor nutrition</b> slow fracture healing.</li>
</ul>`,
        `<p>Fracture healing recapitulates development and is one of few processes in adults that regenerates tissue without scar. Secondary (indirect) healing with callus occurs under relative stability (casts, intramedullary nails, external fixators) and proceeds via endochondral ossification; primary (direct) healing occurs under absolute stability with anatomic compression (plates and lag screws), where cutting cones of osteoclasts and osteoblasts cross the fracture line directly without callus. Strain theory (Perren) predicts tissue type: interfragmentary strain above about 10% prevents bone formation, 2 to 10% favors cartilage, and under 2% permits direct bone formation, guiding fixation choices.</p>
<p>Periosteal skeletal stem cells are major contributors to callus formation, with distinct periosteal versus marrow progenitor populations (Debnath, 2018). Inflammation is essential early (IL-6, TNF, macrophages); excessive or prolonged inflammation, poor vascularity and mechanical instability cause delayed union or nonunion (about 5 to 10% of fractures). Biological augmentation includes autologous bone graft (osteogenic, osteoinductive and osteoconductive), BMP-2 (approved for open tibial fractures and spinal fusion, tempered by complications such as ectopic bone and inflammatory swelling), and low-intensity pulsed ultrasound with inconsistent evidence. Teriparatide and romosozumab accelerate healing in animal models with mixed human data.</p>`,
      ],
      clinical: `<p><b>Compartment syndrome</b> is a limb-threatening emergency. The key early sign is pain out of proportion to the injury, worse with passive stretch of the muscles, and not relieved by opioids. Do not elevate the limb above heart level; notify the provider right away.</p>`,
      remember: 'Fracture repair: "Hematoma, Soft callus, Hard callus, Remodel" = "Happy Students Have Results." Neurovascular "6 Ps": Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia.',
    },
    {
      id: 'bone-disorders',
      title: 'Osteoporosis and other bone disorders',
      levels: [
        `<p>As people get older, especially grandmas, their bones can get thin and full of holes, a bit like a sponge with too many holes. This is called <b>osteoporosis</b>. Thin bones break easily, even from a small fall.</p>
<p>To keep bones strong for life: drink milk or eat other calcium foods, get some sunshine or vitamin D, and do lots of running, jumping and playing. Bones you use get stronger!</p>`,
        `<p><b>Osteoporosis</b> is a disease in which bone breakdown is faster than bone building, so bones become thin, porous and fragile. It often has no symptoms until a bone breaks. Common fracture sites: <b>hip, spine (vertebrae) and wrist</b>.</p>
<p><b>Risk factors</b>: female sex (especially after menopause, when estrogen drops), older age, small thin frame, family history, low calcium and vitamin D, lack of exercise, smoking, heavy alcohol use, and long-term steroid use.</p>
<p><b>Prevention</b>: build strong bones while young; calcium and vitamin D; weight-bearing exercise (walking, running, dancing, lifting); no smoking.</p>
<p>Other bone disorders: <b>rickets</b> (soft bones in children from lack of vitamin D) and <b>osteomalacia</b> (the same in adults).</p>`,
        `<p><b>Osteoporosis</b>: reduced bone mass and deteriorated microarchitecture (thinned trabeculae, porous cortex) with increased fracture risk; bone matrix composition is normal. Resorption exceeds deposition. Diagnosed by <b>DEXA</b> (dual-energy X-ray absorptiometry): <b>T-score -2.5 or lower</b> = osteoporosis; between -1.0 and -2.5 = osteopenia (low bone mass); or by a fragility fracture.</p>
<p><b>Risk factors</b>: postmenopausal estrogen loss (bone loss accelerates in the first years after menopause), age, female sex, low peak bone mass, white or Asian ancestry (though people of all backgrounds are affected), low body weight, family history of hip fracture, smoking, alcohol, glucocorticoids, hyperthyroidism, hyperparathyroidism, physical inactivity, low calcium or vitamin D.</p>
<p><b>Peak bone mass</b> is reached around age 30; building it through adolescence and young adulthood is the best protection.</p>
<p><b>Other disorders</b>:</p>
<ul>
<li><b>Osteomalacia</b> (adults) and <b>rickets</b> (children): inadequate mineralization of osteoid, usually from vitamin D deficiency; soft bones that bend (bowed legs in rickets).</li>
<li><b>Paget disease of bone</b>: excessive, disorganized remodeling producing thick but weak bone; elevated ALP; bone pain and deformity.</li>
<li><b>Osteogenesis imperfecta</b>: genetic collagen defect causing brittle bones and blue sclerae.</li>
</ul>`,
        `<ul>
<li><b>Fall prevention</b> is the most important way to prevent hip fractures: remove throw rugs, add night lights and grab bars, nonslip footwear, review sedating and blood-pressure-lowering medications, vision checks, and strength and balance exercise.</li>
<li><b>Kyphosis</b> ("dowager's hump") and loss of height suggest vertebral compression fractures. Measure height at checkups.</li>
<li><b>Medications</b>: bisphosphonates (first line), denosumab, raloxifene (selective estrogen receptor modulator; risk of DVT, report leg swelling), anabolic agents (teriparatide, abaloparatide, romosozumab) for very high risk. Calcium and vitamin D supplementation alongside.</li>
<li><b>Glucocorticoid-induced osteoporosis</b> begins within months of starting steroids; patients on long-term prednisone often need bone protection.</li>
<li><b>Screening</b>: DEXA is recommended for women 65 and older and for younger postmenopausal women at increased risk (guidelines vary for men).</li>
<li><b>Safe handling</b>: move patients with osteoporosis gently (lift sheets, avoid pulling on limbs), since bones can fracture with minimal force.</li>
</ul>`,
        `<p>Fracture risk assessment combines BMD with clinical risk factors (FRAX estimates 10-year probability of major osteoporotic and hip fracture, with treatment thresholds set by country), and trabecular bone score adds microarchitectural information from DEXA images. Imminent fracture risk is highest in the 1 to 2 years after a fracture, motivating fracture liaison services and "anabolic first" sequencing in very high-risk patients: romosozumab followed by alendronate reduced fractures more than alendronate alone (ARCH), and teriparatide outperformed risedronate for vertebral fractures (VERO). Sequence matters: switching from denosumab to teriparatide causes transient bone loss, while anabolic-then-antiresorptive sequences maximize gains.</p>
<p>Romosozumab (anti-sclerostin) has dual action (increasing formation, decreasing resorption) but carries a boxed warning for MI and stroke based on an imbalance in ARCH, so it is avoided after recent cardiovascular events. Bisphosphonate "drug holidays" after 3 to 5 years balance persistent skeletal retention and residual protection against rare atypical femur fractures, whose risk rises with duration and is higher in Asian women and with femoral bowing. Denosumab discontinuation without bisphosphonate follow-up causes rebound high turnover and multiple vertebral fractures in some patients.</p>`,
      ],
      remember: 'DEXA T-score: -1 and above normal, -1 to -2.5 osteopenia, -2.5 or below osteoporosis ("Two and a half and you\'re porous"). Prevent hip fractures by preventing falls.',
    },
  ],
  flashcards: [
    { front: 'Intramembranous ossification', back: 'Bone forms directly from mesenchyme; flat skull bones, clavicles.' },
    { front: 'Endochondral ossification', back: 'Bone replaces a hyaline cartilage model; most bones including long bones.' },
    { front: 'Zones of the epiphyseal plate (epiphysis to diaphysis)', back: 'Resting, proliferation, hypertrophy, calcification, ossification.' },
    { front: 'Growth in width is called', back: 'Appositional growth.' },
    { front: 'Hormone mainly responsible for closing growth plates', back: 'Estrogen (in both sexes).' },
    { front: 'Anterior fontanel closes by', back: 'About 12 to 18 months.' },
    { front: 'Bone remodeling', back: 'Continuous resorption by osteoclasts and deposition by osteoblasts.' },
    { front: 'Wolff\'s law', back: 'Bone remodels in response to the mechanical stresses placed on it.' },
    { front: 'PTH effects on calcium', back: 'Raises blood Ca2+: increases bone resorption, renal Ca2+ reabsorption, calcitriol production.' },
    { front: 'Calcitonin', back: 'Thyroid C-cell hormone that lowers blood Ca2+ by inhibiting osteoclasts.' },
    { front: 'Signs of hypocalcemia', back: 'Perioral tingling, cramps, Chvostek and Trousseau signs, laryngospasm, seizures, prolonged QT.' },
    { front: 'Open vs closed fracture', back: 'Open (compound): bone breaks through skin. Closed (simple): skin intact.' },
    { front: 'Greenstick fracture', back: 'Incomplete fracture where bone bends and cracks on one side (children).' },
    { front: 'Stages of fracture repair', back: 'Hematoma, fibrocartilaginous (soft) callus, bony (hard) callus, remodeling.' },
    { front: 'Earliest sign of compartment syndrome', back: 'Pain out of proportion to the injury, worse with passive stretch, unrelieved by opioids.' },
    { front: 'Osteoporosis DEXA T-score', back: '-2.5 or lower.' },
    { front: 'Osteoporosis risk factors', back: 'Postmenopause, age, female, thin frame, family history, smoking, alcohol, steroids, inactivity, low calcium and vitamin D.' },
    { front: 'Rickets vs osteomalacia', back: 'Both are poor mineralization (usually vitamin D deficiency): rickets in children, osteomalacia in adults.' },
  ],
};
