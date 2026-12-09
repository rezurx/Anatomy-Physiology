export default {
  id: 'connective',
  title: 'Connective Tissue',
  summary: 'Cells, fibers and ground substance; loose and dense connective tissue; cartilage, bone and blood.',
  objectives: [
    'List the functions and common features of connective tissue.',
    'Describe the cells, fibers and ground substance of the extracellular matrix.',
    'Classify connective tissue proper and give examples and locations.',
    'Compare the three types of cartilage, and describe bone and blood as connective tissues.',
  ],
  sections: [
    {
      id: 'ct-components',
      title: 'What makes connective tissue',
      levels: [
        `<p>Connective tissue is the body's <b>glue, stuffing and support beams</b>. It holds your parts together and holds you up.</p>
<p>The cells in connective tissue are spread out, with lots of "stuff" between them. Imagine raisins in a bowl of jello with strings mixed in. The raisins are the cells, the jello is a goo, and the strings are fibers that make it strong or stretchy. Changing the jello and strings gives you very different things: soft fat, bendy cartilage in your ears, hard bone, or even runny blood!</p>`,
        `<p><b>Connective tissue</b> is the most abundant tissue in the body. It binds, supports and protects organs, stores fat, and transports substances (blood).</p>
<p>Unlike epithelium, connective tissue has <b>few cells</b> spread far apart, surrounded by lots of <b>extracellular matrix</b>. The matrix has two parts:</p>
<ul>
<li><b>Ground substance:</b> a gel or fluid that fills the space (can be liquid as in blood, rubbery as in cartilage, or hard as in bone).</li>
<li><b>Protein fibers:</b>
  <ul>
  <li><b>Collagen fibers:</b> very strong, resist pulling (like ropes).</li>
  <li><b>Elastic fibers:</b> stretch and snap back (like rubber bands).</li>
  <li><b>Reticular fibers:</b> thin fibers that form a supportive net.</li>
  </ul></li>
</ul>
<p>Most connective tissues have a good blood supply, but cartilage and tendons have very little, so they heal slowly.</p>`,
        `<p><b>Functions:</b> binding and support, protection, insulation, energy storage (fat), and transport (blood). All connective tissues arise from <b>mesenchyme</b> (embryonic mesoderm-derived tissue).</p>
<p><b>Components</b>: cells + extracellular matrix (ECM = ground substance + fibers).</p>
<ul>
<li><b>Cells:</b> "-blast" cells are immature and actively secrete matrix; "-cyte" cells are mature and maintain it. <b>Fibroblasts</b> (CT proper), <b>chondroblasts/chondrocytes</b> (cartilage), <b>osteoblasts/osteocytes</b> (bone), <b>hematopoietic stem cells</b> (blood). Also adipocytes, mast cells (release histamine and heparin), macrophages, plasma cells and other white blood cells.</li>
<li><b>Ground substance:</b> interstitial fluid, cell adhesion proteins (e.g. fibronectin) and <b>proteoglycans</b> (core protein + glycosaminoglycans such as hyaluronic acid and chondroitin sulfate) that trap water.</li>
<li><b>Fibers:</b> <b>collagen</b> (strongest, most abundant protein in the body; high tensile strength), <b>elastic</b> (elastin; recoil), <b>reticular</b> (thin type III collagen forming networks in soft organs like lymph nodes, spleen, bone marrow).</li>
</ul>
<p><b>Classification:</b> (1) connective tissue proper (loose and dense), (2) supportive connective tissue (cartilage and bone), (3) fluid connective tissue (blood and lymph).</p>`,
        `<ul>
<li><b>Vitamin C</b> is required to make stable collagen. Deficiency (scurvy) causes bleeding gums, easy bruising, poor wound healing and loosened teeth. Still seen in malnutrition, alcohol use disorder and very restricted diets.</li>
<li><b>Mast cells</b> release <b>histamine</b> in allergic reactions and anaphylaxis: vasodilation, leaky capillaries (edema, hypotension), bronchoconstriction, itching. Antihistamines block histamine receptors; <b>epinephrine</b> is the first-line treatment for anaphylaxis.</li>
<li><b>Corticosteroids</b> inhibit fibroblasts and collagen synthesis: thin, fragile skin, easy bruising, striae and delayed wound healing with long-term use.</li>
<li><b>Edema</b> is excess fluid in the ground substance of loose connective tissue. Assess pitting edema (graded 1+ to 4+) in dependent areas.</li>
<li><b>Ehlers-Danlos syndromes</b> (collagen defects) cause hypermobile joints, stretchy skin and fragile tissue; <b>Marfan syndrome</b> (fibrillin-1 defect affecting elastic fibers) causes tall stature, lens dislocation and aortic aneurysm/dissection risk.</li>
</ul>`,
        `<p>Collagen biosynthesis is a canonical multistep pathway: procollagen α-chains are hydroxylated on proline and lysine residues by prolyl-4-hydroxylase and lysyl hydroxylase (Fe2+, α-ketoglutarate and ascorbate dependent; ascorbate regenerates the reduced iron), glycosylated, assembled into a triple helix (Gly-X-Y repeats, glycine every third residue sitting in the helix core), secreted via large COPII carriers (TANGO1), cleaved of propeptides, and cross-linked extracellularly by lysyl oxidase (copper dependent). Each step maps to disease: hydroxylation (scurvy), glycine substitutions in COL1A1/COL1A2 (osteogenesis imperfecta, dominant negative), procollagen N-proteinase deficiency (dermatosparaxis EDS), lysyl oxidase inhibition by β-aminopropionitrile (lathyrism), and copper transport defects (Menkes disease).</p>
<p>The ECM is not inert scaffolding but a signaling reservoir: fibrillin microfibrils sequester latent TGF-β, and fibrillin-1 mutations in Marfan syndrome increase TGF-β signaling, motivating (with mixed trial results) losartan for aortic root dilation. Matrix stiffness is transduced by integrins and YAP/TAZ to direct mesenchymal stem cell fate (Engler, 2006) and drives fibrotic feed-forward loops. Hyaluronan size matters: high molecular weight HA is anti-inflammatory, while fragments signal via TLR2/4 and CD44; the naked mole-rat's very high molecular weight HA has been linked to its cancer resistance.</p>`,
      ],
      remember: 'Connective tissue = Cells + Matrix (ground substance + fibers). Fibers "CER": Collagen (strong rope), Elastic (rubber band), Reticular (net). "-Blast builds, -cyte sits."',
    },
    {
      id: 'ct-proper',
      title: 'Connective tissue proper: loose and dense',
      levels: [
        `<p>Some connective tissue is <b>loose and fluffy</b>, like packing peanuts or a soft pillow. It fills spaces between organs and holds water. <b>Fat</b> is a kind of loose connective tissue. It keeps you warm, cushions you, and stores extra energy for later.</p>
<p>Some connective tissue is <b>dense and tough</b>, like a rope or a leather strap. <b>Tendons</b> connect muscles to bones, and <b>ligaments</b> connect bones to other bones.</p>`,
        `<p><b>Connective tissue proper</b> comes in two groups:</p>
<ul>
<li><b>Loose connective tissue</b> has fewer fibers and more ground substance.
  <ul>
  <li><b>Areolar:</b> the most common; wraps and cushions organs and holds tissue fluid. Found under the skin and around organs.</li>
  <li><b>Adipose (fat):</b> stores energy, insulates and cushions.</li>
  <li><b>Reticular:</b> a net of fibers that supports organs like lymph nodes and the spleen.</li>
  </ul></li>
<li><b>Dense connective tissue</b> is packed with collagen fibers.
  <ul>
  <li><b>Dense regular:</b> fibers all run in one direction, very strong in that direction. Forms <b>tendons</b> and <b>ligaments</b>.</li>
  <li><b>Dense irregular:</b> fibers run in many directions, strong in all directions. Forms the <b>dermis</b> of the skin.</li>
  <li><b>Elastic:</b> lots of elastic fibers, found in large arteries like the aorta.</li>
  </ul></li>
</ul>`,
        `<table>
<tr><th>Tissue</th><th>Description</th><th>Function</th><th>Location</th></tr>
<tr><td><b>Areolar</b></td><td>Gel-like matrix with all three fiber types; fibroblasts, macrophages, mast cells, some WBCs</td><td>Wraps and cushions organs; holds tissue fluid; site of inflammation and immune defense</td><td>Under epithelia (lamina propria of mucous membranes), around organs and capillaries, hypodermis</td></tr>
<tr><td><b>Adipose</b></td><td>Closely packed adipocytes, nucleus pushed aside by a large lipid droplet ("signet ring")</td><td>Energy reserve, insulation, cushioning, endocrine (leptin)</td><td>Hypodermis, around kidneys and eyeballs, abdomen, breasts</td></tr>
<tr><td><b>Reticular</b></td><td>Network of reticular fibers in loose ground substance</td><td>Soft internal skeleton (stroma) supporting free cells</td><td>Lymph nodes, spleen, bone marrow</td></tr>
<tr><td><b>Dense regular</b></td><td>Parallel collagen fibers, fibroblasts in rows; few vessels</td><td>Great tensile strength in one direction</td><td>Tendons (muscle to bone), ligaments (bone to bone), aponeuroses</td></tr>
<tr><td><b>Dense irregular</b></td><td>Irregularly arranged collagen fibers</td><td>Withstands tension from many directions</td><td>Reticular layer of dermis, joint capsules, organ capsules</td></tr>
<tr><td><b>Elastic</b></td><td>Dense regular CT with many elastic fibers</td><td>Recoil after stretching; maintains pulsatile blood flow</td><td>Walls of large arteries, some ligaments of the vertebral column, bronchial tubes</td></tr>
</table>
<p><b>White adipose</b> stores energy; <b>brown adipose</b> (many mitochondria) produces heat (nonshivering thermogenesis), especially in newborns.</p>`,
        `<ul>
<li><b>Subcutaneous injections</b> go into the hypodermis (areolar and adipose tissue), which absorbs more slowly than muscle: insulin, heparin, enoxaparin and many vaccines. Rotate sites to prevent <b>lipohypertrophy</b> (lumpy fat that absorbs insulin unpredictably).</li>
<li><b>Newborns</b> rely on <b>brown fat</b> for heat. Cold stress burns brown fat, increasing oxygen and glucose use, risking hypoglycemia and respiratory distress. Keep newborns warm: skin-to-skin, dry them, hats.</li>
<li><b>Visceral (abdominal) fat</b> is metabolically active and linked to insulin resistance, hypertension and heart disease; waist circumference is a useful screening measure.</li>
<li><b>Tendons and ligaments</b> have poor blood supply, so sprains and strains heal slowly. Use RICE early (rest, ice, compression, elevation) and protect the injury during the weeks of collagen remodeling. Fluoroquinolones carry a boxed warning for <b>tendon rupture</b> (Achilles), especially in older adults and with steroids.</li>
<li><b>Cellulitis</b> is infection spreading through the loose dermis and subcutaneous tissue: mark the borders of redness to track spread.</li>
</ul>`,
        `<p>Adipose is an endocrine and immune organ. Adipocytes secrete leptin (proportional to fat mass; signals energy sufficiency to hypothalamic POMC and AgRP neurons; congenital leptin deficiency causes severe early obesity treatable with metreleptin), adiponectin (insulin sensitizing; inversely related to visceral adiposity), and in obesity a pro-inflammatory milieu with crown-like structures of macrophages around dying adipocytes. Thermogenic brown and beige adipocytes express UCP1, which uncouples the mitochondrial proton gradient from ATP synthesis to generate heat; adult humans retain active brown fat in supraclavicular and paravertebral depots (FDG-PET), inversely associated with cardiometabolic disease.</p>
<p>Tendon is a hierarchical composite (tropocollagen, fibrils, fibers, fascicles) with tenocytes in longitudinal rows; its viscoelastic and fatigue behavior depends on interfascicular matrix sliding. Healing produces scar with smaller-diameter type III collagen and lower mechanical quality, which motivates research on mechanobiology-guided rehabilitation and scleraxis-lineage progenitors. Fluoroquinolone tendinopathy is attributed to MMP upregulation, tenocyte toxicity and chelation of divalent cations, and fluoroquinolones are also linked epidemiologically to aortic aneurysm, consistent with an effect on ECM integrity.</p>`,
      ],
      remember: 'Tendons attach muscle To bone (T-T). Ligaments link bone to bone (L-L, "Ligaments Link"). Dense Regular = Ropes (one direction); Dense IRregular = In all directions (dermis).',
    },
    {
      id: 'cartilage-bone-blood',
      title: 'Cartilage, bone and blood',
      levels: [
        `<p>Some connective tissue is <b>bendy but firm</b>. That is <b>cartilage</b>. Wiggle the tip of your nose or your ear: that is cartilage! It also covers the ends of bones so they glide smoothly.</p>
<p><b>Bone</b> is connective tissue too, but its goo has turned hard with minerals like calcium, like concrete. And surprise: <b>blood</b> is a connective tissue as well! Its "goo" is liquid, so it flows everywhere, carrying food and oxygen.</p>`,
        `<p><b>Cartilage</b> is tough but flexible. Its cells (<b>chondrocytes</b>) sit in little pockets called <b>lacunae</b>. Cartilage has <b>no blood vessels</b>, so it heals very slowly. There are three types:</p>
<ul>
<li><b>Hyaline cartilage:</b> smooth and glassy. Covers ends of bones in joints, connects ribs to the sternum, and forms the trachea rings and nose.</li>
<li><b>Elastic cartilage:</b> very bendy. Found in the outer ear and epiglottis.</li>
<li><b>Fibrocartilage:</b> the toughest; absorbs shock. Found in the discs between vertebrae and in the knee (menisci).</li>
</ul>
<p><b>Bone</b> has a hard matrix of calcium salts and collagen. It supports and protects the body and stores calcium. Bone cells (<b>osteocytes</b>) also live in lacunae.</p>
<p><b>Blood</b> is a fluid connective tissue. Its matrix is <b>plasma</b>, and it carries red blood cells, white blood cells and platelets.</p>`,
        `<table>
<tr><th>Cartilage</th><th>Matrix</th><th>Function</th><th>Location</th></tr>
<tr><td><b>Hyaline</b> (most abundant)</td><td>Fine collagen fibers, glassy appearance</td><td>Support with flexibility, reduces friction</td><td>Articular cartilage, costal cartilage, larynx, trachea, nose, embryonic skeleton, epiphyseal plates</td></tr>
<tr><td><b>Elastic</b></td><td>Like hyaline plus many elastic fibers</td><td>Maintains shape while allowing great flexibility</td><td>External ear (auricle), epiglottis</td></tr>
<tr><td><b>Fibrocartilage</b></td><td>Thick collagen fibers dominate</td><td>Tensile strength and shock absorption</td><td>Intervertebral discs, pubic symphysis, menisci of the knee</td></tr>
</table>
<p>Cartilage is avascular and lacks nerves; most is surrounded by a <b>perichondrium</b> (dense irregular CT) that supplies nutrients by diffusion. Growth: <b>appositional</b> (from the perichondrium) and <b>interstitial</b> (chondrocytes dividing within).</p>
<p><b>Bone (osseous tissue)</b>: matrix is about one-third organic (collagen for flexibility) and two-thirds inorganic (hydroxyapatite calcium phosphate for hardness). Compact bone is organized in <b>osteons</b> (Haversian systems) with a central canal carrying vessels. Bone is highly vascular and heals well (details in the Skeletal unit).</p>
<p><b>Blood</b>: formed elements (erythrocytes, leukocytes, platelets) in a fluid matrix (plasma). The "fibers" are soluble fibrinogen that becomes fibrin during clotting. <b>Lymph</b> is also a fluid connective tissue.</p>`,
        `<ul>
<li><b>Osteoarthritis</b> is breakdown of articular (hyaline) cartilage: joint pain worse with activity, stiffness under 30 minutes in the morning, crepitus. Because cartilage cannot heal well, care focuses on weight management, exercise, pain control and eventually joint replacement.</li>
<li><b>Herniated disc</b>: the fibrocartilage ring of an intervertebral disc tears and the gel center presses on a nerve root (sciatica). Teach proper lifting (bend at knees, keep load close).</li>
<li><b>Meniscus tears</b> are common in twisting knee injuries; the inner meniscus has almost no blood supply and often does not heal on its own.</li>
<li><b>Blood</b> is a connective tissue: when you review a CBC, you are reading a tissue biopsy. Normal values to know now: Hgb about 12 to 16 g/dL (women) and 14 to 18 g/dL (men), WBC about 5,000 to 10,000/mm³, platelets about 150,000 to 400,000/mm³.</li>
</ul>`,
        `<p>Articular cartilage chondrocytes occupy only about 1 to 5% of the tissue volume and live in a hypoxic, aneural, avascular matrix rich in type II collagen and aggrecan, whose densely negative chondroitin and keratan sulfate chains generate a high fixed-charge density and Donnan osmotic swelling pressure that resists compression. Fluid pressurization carries most of the load in healthy cartilage (biphasic theory, Mow), and loss of proteoglycan early in osteoarthritis shifts load onto the solid matrix. OA is now viewed as a whole-joint disease involving synovitis, subchondral bone remodeling and low-grade inflammation, with ADAMTS-5 and MMP-13 as key matrix-degrading enzymes; disease-modifying drugs remain elusive (sprifermin, a recombinant FGF18, showed cartilage thickness gains in trials).</p>
<p>Intervertebral disc fibrocartilage combines an annulus fibrosus of lamellar type I collagen with a nucleus pulposus of notochord-derived cells in early life, replaced by chondrocyte-like cells with age; disc degeneration involves loss of hydration, annular fissures and ingrowth of nerves and vessels associated with discogenic pain. Blood as a "connective tissue" reflects shared mesodermal origin rather than structural similarity, and hematopoietic stem cells actually arise from hemogenic endothelium of the dorsal aorta through an endothelial-to-hematopoietic transition.</p>`,
      ],
      remember: 'Cartilage types: "Hyaline = Highway (most common, smooth joints)", "Elastic = Ear", "Fibro = Fighting forces (discs, knees)." Blood is connective tissue with a liquid matrix (plasma).',
    },
  ],
  flashcards: [
    { front: 'Main components of connective tissue', back: 'Cells and extracellular matrix (ground substance + protein fibers).' },
    { front: 'Three connective tissue fibers', back: 'Collagen (strength), elastic (stretch and recoil), reticular (supportive network).' },
    { front: '-blast vs -cyte', back: '-blast: immature cell that builds matrix. -cyte: mature cell that maintains it.' },
    { front: 'Embryonic origin of all connective tissue', back: 'Mesenchyme (from mesoderm).' },
    { front: 'Mast cells release', back: 'Histamine (vasodilation, increased capillary permeability) and heparin.' },
    { front: 'Areolar tissue: location and role', back: 'Under epithelia and around organs; cushions, holds fluid, site of inflammation.' },
    { front: 'Adipose tissue functions', back: 'Energy storage, insulation, cushioning, hormone secretion (leptin).' },
    { front: 'Brown vs white fat', back: 'Brown: many mitochondria, produces heat (newborns). White: stores energy.' },
    { front: 'Reticular tissue location', back: 'Lymph nodes, spleen, bone marrow (supportive stroma).' },
    { front: 'Dense regular CT', back: 'Parallel collagen fibers: tendons and ligaments.' },
    { front: 'Dense irregular CT', back: 'Collagen in many directions: dermis, joint and organ capsules.' },
    { front: 'Tendon vs ligament', back: 'Tendon: muscle to bone. Ligament: bone to bone.' },
    { front: 'Hyaline cartilage locations', back: 'Articular surfaces, costal cartilage, trachea, larynx, nose, growth plates.' },
    { front: 'Elastic cartilage locations', back: 'External ear and epiglottis.' },
    { front: 'Fibrocartilage locations', back: 'Intervertebral discs, pubic symphysis, knee menisci.' },
    { front: 'Why does cartilage heal slowly?', back: 'It is avascular; nutrients reach chondrocytes only by diffusion from the perichondrium.' },
    { front: 'Lacunae', back: 'Small cavities in cartilage or bone matrix that house chondrocytes or osteocytes.' },
    { front: 'Blood as connective tissue', back: 'Fluid matrix (plasma) with formed elements: RBCs, WBCs, platelets.' },
    { front: 'Vitamin C and connective tissue', back: 'Needed for collagen synthesis; deficiency (scurvy) causes bleeding gums and poor wound healing.' },
  ],
};
