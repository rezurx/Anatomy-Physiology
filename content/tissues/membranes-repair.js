export default {
  id: 'membranes-repair',
  title: 'Membranes, Inflammation and Tissue Repair',
  summary: 'Body membranes, the inflammatory response, how tissues heal, and how tissues adapt to stress.',
  objectives: [
    'Describe the mucous, serous, cutaneous and synovial membranes.',
    'Explain the cardinal signs and steps of inflammation.',
    'Compare regeneration and fibrosis, and primary and secondary intention healing.',
    'Define atrophy, hypertrophy, hyperplasia, metaplasia and dysplasia.',
  ],
  sections: [
    {
      id: 'body-membranes',
      title: 'Body membranes',
      levels: [
        `<p>Your body has thin, slippery or protective sheets called <b>membranes</b> that line and cover things.</p>
<ul>
<li>Your <b>skin</b> is the membrane on your outside.</li>
<li><b>Slimy membranes</b> line the inside of tubes that open to the outside, like your nose and mouth. The slime traps germs.</li>
<li><b>Slippery bags</b> wrap around your heart and lungs so they can move without rubbing, like a water balloon you push your fist into.</li>
<li><b>Joint linings</b> make a slippery oil so your joints move smoothly.</li>
</ul>`,
        `<p>A <b>membrane</b> is a thin sheet of tissue that covers a surface or lines a cavity. Most are epithelium plus connective tissue.</p>
<ul>
<li><b>Cutaneous membrane:</b> the skin.</li>
<li><b>Mucous membranes (mucosae):</b> line passages that open to the outside, like the digestive, respiratory, urinary and reproductive tracts. They are kept moist with <b>mucus</b>.</li>
<li><b>Serous membranes (serosae):</b> line closed body cavities and cover the organs inside. They make a slippery <b>serous fluid</b> that reduces friction. They have two layers: the <b>parietal</b> layer lines the cavity wall and the <b>visceral</b> layer covers the organ.
  <ul><li>Pleura (lungs), pericardium (heart), peritoneum (abdomen).</li></ul></li>
<li><b>Synovial membranes:</b> line joint cavities and make <b>synovial fluid</b>. They are made only of connective tissue.</li>
</ul>`,
        `<table>
<tr><th>Membrane</th><th>Tissues</th><th>Location</th><th>Function</th></tr>
<tr><td><b>Cutaneous</b></td><td>Keratinized stratified squamous epithelium (epidermis) on dense irregular CT (dermis)</td><td>Body surface</td><td>Protection; dry membrane</td></tr>
<tr><td><b>Mucous</b></td><td>Epithelium (often stratified squamous or simple columnar) on areolar CT (<b>lamina propria</b>)</td><td>Lines body cavities open to the exterior (digestive, respiratory, urogenital tracts)</td><td>Absorption, secretion, protection; moist with mucus</td></tr>
<tr><td><b>Serous</b></td><td>Simple squamous epithelium (<b>mesothelium</b>) on thin areolar CT</td><td>Lines closed ventral cavities: <b>pleura</b>, <b>pericardium</b>, <b>peritoneum</b></td><td>Serous fluid reduces friction between parietal and visceral layers</td></tr>
<tr><td><b>Synovial</b></td><td>Loose CT with no true epithelium</td><td>Lines freely movable (synovial) joints, bursae, tendon sheaths</td><td>Secretes synovial fluid: lubrication and nutrients for cartilage</td></tr>
</table>
<p>Naming rule for serous membranes: <b>parietal</b> = cavity wall, <b>visceral</b> = on the organ. The thin space between them (e.g. pleural cavity) normally contains only a small amount of fluid.</p>`,
        `<ul>
<li><b>Pleural effusion:</b> fluid builds up between the pleural layers, compressing the lung (dyspnea, decreased breath sounds). Treated with <b>thoracentesis</b>: position the patient sitting up, leaning over a table; afterward monitor for pneumothorax.</li>
<li><b>Pericarditis</b> causes sharp chest pain that improves when sitting up and leaning forward, and a <b>friction rub</b>. Fluid accumulation can cause <b>cardiac tamponade</b> (Beck's triad: hypotension, muffled heart sounds, JVD), an emergency.</li>
<li><b>Peritonitis</b> (e.g. from a ruptured appendix): rigid, board-like abdomen, rebound tenderness, fever. A surgical emergency.</li>
<li><b>Ascites</b> is fluid in the peritoneal cavity (often from liver cirrhosis). Measure abdominal girth and daily weight; paracentesis may be done.</li>
<li><b>Mucous membranes</b> are an assessment tool: dry mucous membranes suggest dehydration; pale conjunctivae suggest anemia; check oral mucosa for central cyanosis.</li>
</ul>`,
        `<p>Mesothelium is a specialized, mesoderm-derived epithelium with microvilli, glycosaminoglycan-rich surface secretions and surfactant-like phospholipids that provide boundary lubrication. Mesothelial cells retain plasticity (mesothelial-to-mesenchymal transition), contributing to peritoneal adhesions after surgery and to peritoneal membrane failure in long-term peritoneal dialysis. Malignant mesothelioma, strongly linked to amphibole asbestos with latency of 20 to 50 years, frequently harbors BAP1, CDKN2A and NF2 loss; germline BAP1 mutations define a tumor predisposition syndrome.</p>
<p>Pleural fluid turnover (about 0.1 to 0.2 mL/kg/hour) is governed by Starling forces across parietal pleural microvessels and drained by parietal lymphatic stomata. Light's criteria (pleural:serum protein above 0.5, LDH above 0.6, or pleural LDH above two-thirds the upper normal serum limit) distinguish exudates, from increased capillary permeability or impaired lymphatic drainage, from transudates driven by hydrostatic or oncotic imbalance, though they misclassify about 25% of transudates in diuresed heart failure patients (serum-effusion albumin gradient above 1.2 g/dL helps). Synovial fluid's viscosity depends on high molecular weight hyaluronan from type B synoviocytes, and lubricin (PRG4) provides boundary lubrication; PRG4 mutations cause camptodactyly-arthropathy-coxa vara-pericarditis syndrome.</p>`,
      ],
      remember: 'Parietal = Partition (wall of cavity). Visceral = on the Viscera (organ). Like a fist pushed into a balloon: the layer touching the fist is visceral.',
    },
    {
      id: 'inflammation',
      title: 'Inflammation',
      levels: [
        `<p>When you get a cut or a splinter, the spot turns <b>red</b>, gets <b>warm</b>, <b>puffy</b> and <b>sore</b>. That is called <b>inflammation</b>. It is not a bad thing! It is your body calling for help.</p>
<p>Your body opens up the blood vessels near the hurt spot so more blood and helper cells can rush in, like opening extra lanes on a road for ambulances. The helpers fight germs and clean up the mess, and then the healing begins.</p>`,
        `<p><b>Inflammation</b> is the body's quick, local response to tissue injury or infection. It helps prevent the spread of damage, removes debris and germs, and sets the stage for repair.</p>
<p>The <b>cardinal signs</b> of inflammation are: <b>redness</b>, <b>heat</b>, <b>swelling</b>, <b>pain</b>, and sometimes <b>loss of function</b>.</p>
<p>How it happens:</p>
<ol>
<li>Injured cells and mast cells release chemicals like <b>histamine</b>.</li>
<li>Nearby blood vessels widen (<b>vasodilation</b>), bringing more blood: redness and heat.</li>
<li>Vessels become leaky, so fluid leaks into the tissue: swelling. Pressure on nerves plus chemicals cause pain.</li>
<li>White blood cells move in to destroy germs and clean up dead cells (by phagocytosis).</li>
</ol>`,
        `<p><b>Inflammation</b> is a nonspecific (innate) defensive response to tissue injury.</p>
<p><b>Cardinal signs</b> (Latin): <b>rubor</b> (redness), <b>calor</b> (heat), <b>tumor</b> (swelling), <b>dolor</b> (pain), and <b>functio laesa</b> (loss of function).</p>
<ol>
<li><b>Chemical alarm:</b> injured cells, mast cells and macrophages release <b>inflammatory mediators</b>: histamine, prostaglandins, kinins (bradykinin), cytokines and complement.</li>
<li><b>Vascular changes:</b> arterioles <b>dilate</b> (hyperemia: redness, heat); capillary <b>permeability increases</b> so plasma proteins and fluid leak into tissue (<b>exudate</b>: swelling). Clotting proteins in the exudate form a fibrin mesh that walls off the area.</li>
<li><b>Cellular phase:</b> <b>neutrophils</b> arrive first (margination, diapedesis through vessel walls, chemotaxis toward chemicals), followed by <b>monocytes</b> that become <b>macrophages</b>. They phagocytize microbes and debris. <b>Pus</b> is dead neutrophils, debris and fluid.</li>
<li><b>Resolution</b> and repair.</li>
</ol>
<p><b>Acute</b> inflammation is rapid and short-lived (neutrophils). <b>Chronic</b> inflammation persists for weeks to years (macrophages, lymphocytes, fibrosis), as in rheumatoid arthritis or tuberculosis.</p>`,
        `<ul>
<li><b>Assessing for infection:</b> local signs (redness, warmth, swelling, pain, purulent drainage) and systemic signs (fever, elevated WBC with a "left shift," meaning more immature neutrophils called bands). Older adults may show only <b>confusion</b> or falls.</li>
<li><b>Anti-inflammatory drugs:</b> NSAIDs (ibuprofen, naproxen) block prostaglandin synthesis via COX enzymes. Risks: GI bleeding, kidney injury, increased cardiovascular risk; give with food. Aspirin also inhibits platelets. Corticosteroids broadly suppress inflammation but raise infection risk and blood glucose and can mask fever.</li>
<li><b>RICE</b> limits swelling after acute soft tissue injury: rest, ice (20 minutes at a time, with a cloth barrier), compression, elevation.</li>
<li><b>C-reactive protein (CRP)</b> and ESR are blood markers of inflammation used to track disease activity.</li>
<li><b>Sepsis</b> is a dysregulated, body-wide inflammatory response to infection: widespread vasodilation and capillary leak cause hypotension and organ dysfunction. Early recognition (fever or hypothermia, tachycardia, tachypnea, altered mental status, low blood pressure) saves lives.</li>
</ul>`,
        `<p>Leukocyte recruitment follows the canonical adhesion cascade: selectin-mediated tethering and rolling (E- and P-selectin on activated endothelium binding sialyl-Lewis X glycans), chemokine-triggered inside-out integrin activation (LFA-1 and Mac-1 binding ICAM-1; VLA-4 binding VCAM-1), firm arrest, crawling and paracellular or transcellular diapedesis. Defects define leukocyte adhesion deficiencies (LAD I: CD18/β2 integrin; LAD II: fucosylation defect of selectin ligands; LAD III: kindlin-3), with recurrent bacterial infections without pus and, in LAD I, delayed umbilical cord separation.</p>
<p>Resolution is an active program, not passive decay: a lipid mediator class switch from prostaglandins and leukotrienes to specialized pro-resolving mediators (lipoxins, resolvins, protectins, maresins derived from arachidonic acid, EPA and DHA; Serhan) halts neutrophil influx, and macrophage efferocytosis of apoptotic neutrophils via PS receptors (MerTK, TIM-4) triggers TGF-β and IL-10 release and reprogramming toward repair. Failure of resolution underlies chronic inflammatory disease. Sepsis pathophysiology involves simultaneous hyperinflammation and immunosuppression; Sepsis-3 (2016) defines it as life-threatening organ dysfunction (SOFA increase of 2 or more) caused by a dysregulated host response, and dozens of anti-cytokine trials have failed, reflecting patient heterogeneity now being addressed by endotype-based approaches.</p>`,
      ],
      clinical: `<p><b>Older adults and infection:</b> fever and a high WBC may be absent. New confusion, falls, loss of appetite or decreased function can be the first sign of pneumonia or a UTI. Report changes from baseline.</p>`,
      remember: 'Cardinal signs "Hot, Red, Swollen, Sore, and won\'t work": calor, rubor, tumor, dolor, functio laesa. Neutrophils are the first responders; macrophages are the clean-up crew that stays.',
    },
    {
      id: 'tissue-repair',
      title: 'Tissue repair and adaptation',
      levels: [
        `<p>After the clean-up, your body <b>fixes</b> the hurt spot. If the damage is small, new cells of the same kind fill it in, and it heals like nothing happened. If the damage is big or deep, the body patches it with tough material called a <b>scar</b>, like putting a patch on jeans. The patch is strong, but it is not quite the same as the original.</p>
<p>Cells can also change when life is hard on them. If you lift weights, muscle cells get bigger. If you stop using a muscle, it shrinks.</p>`,
        `<p>Tissue repair happens in two ways:</p>
<ul>
<li><b>Regeneration:</b> damaged tissue is replaced by the same kind of cells, restoring normal function. Epithelium, bone and blood regenerate well.</li>
<li><b>Fibrosis:</b> damaged tissue is replaced by dense connective tissue (<b>scar tissue</b>). Scar holds things together but does not do the original job. Heart muscle and brain mostly heal this way.</li>
</ul>
<p>When a wound heals, the body first forms a clot and a scab, then builds new pink tissue full of tiny blood vessels (<b>granulation tissue</b>), and finally strengthens and shrinks the area into a scar.</p>
<p>Cells also <b>adapt</b> to stress: <b>atrophy</b> (shrinking), <b>hypertrophy</b> (cells get bigger), <b>hyperplasia</b> (more cells).</p>`,
        `<p><b>Repair</b> depends on the tissue type and extent of injury: <b>regeneration</b> (same tissue) versus <b>fibrosis</b> (scar, mostly collagen from fibroblasts).</p>
<p><b>Steps of wound repair</b> (skin):</p>
<ol>
<li><b>Hemostasis and inflammation:</b> clot forms; inflammatory cells clear debris; the scab (dried clot) protects.</li>
<li><b>Proliferation / organization:</b> <b>granulation tissue</b> (new capillaries, fibroblasts making collagen, macrophages) fills the wound; epithelium regenerates across the surface beneath the scab.</li>
<li><b>Maturation / remodeling:</b> collagen reorganizes and strengthens over months; the scar shrinks and fades. Scar reaches only about 70 to 80% of original strength.</li>
</ol>
<p><b>Regenerative capacity</b>: high in epithelia, bone, areolar CT, dense irregular CT, blood-forming tissue; moderate in smooth muscle and dense regular CT; low in skeletal muscle and cartilage; very low or none in cardiac muscle and CNS nervous tissue.</p>
<table>
<tr><th>Adaptation</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Atrophy</b></td><td>Decrease in cell size (and tissue mass)</td><td>Immobilized limb, aging brain</td></tr>
<tr><td><b>Hypertrophy</b></td><td>Increase in cell size</td><td>Weight-lifter's muscles; left ventricle in hypertension</td></tr>
<tr><td><b>Hyperplasia</b></td><td>Increase in cell number</td><td>Uterine lining in menstrual cycle; benign prostatic hyperplasia</td></tr>
<tr><td><b>Metaplasia</b></td><td>One mature cell type replaced by another</td><td>Smoker's bronchi; Barrett's esophagus</td></tr>
<tr><td><b>Dysplasia</b></td><td>Disordered growth, abnormal cell size, shape and organization; can be precancerous</td><td>Cervical dysplasia on a Pap test</td></tr>
<tr><td><b>Neoplasia</b></td><td>"New growth": abnormal, uncontrolled proliferation (tumor)</td><td>Benign or malignant tumors</td></tr>
</table>`,
        `<p><b>Wound healing intentions</b> (core nursing content):</p>
<ul>
<li><b>Primary intention:</b> clean wound with edges brought together (sutured surgical incision). Heals fast, minimal scar. Assess for <b>approximation</b>, redness, drainage.</li>
<li><b>Secondary intention:</b> wound left open to fill with granulation tissue from the bottom up (pressure injuries, infected wounds). Healthy granulation tissue is <b>beefy red and moist</b>; pale or dusky tissue suggests poor perfusion. Slower, larger scar, higher infection risk.</li>
<li><b>Tertiary intention</b> (delayed primary closure): left open a few days (e.g. contaminated) then closed.</li>
</ul>
<p><b>Complications:</b> <b>dehiscence</b> (wound edges separate) and <b>evisceration</b> (organs protrude). For evisceration: stay with the patient, call for help, cover with <b>sterile saline-moistened dressing</b>, position with knees bent (low Fowler's), and do not try to push organs back. Risk factors: obesity, coughing, infection, malnutrition, diabetes, steroids.</p>
<p><b>Nutrition for healing:</b> protein, calories, vitamin C, vitamin A, zinc and adequate hydration. Watch albumin and prealbumin as nutritional markers.</p>
<p><b>Hypertrophy</b> of the left ventricle from chronic hypertension stiffens the heart and leads to heart failure: blood pressure control is protective.</p>`,
        `<p>Repair outcome is determined by the integrity of tissue architecture (an intact basement membrane scaffold permits regeneration), the presence of competent stem or progenitor cells, and the inflammatory milieu. Macrophage phenotypes transition from pro-inflammatory to pro-repair over the course of healing (the M1/M2 dichotomy is now viewed as a spectrum); depleting macrophages impairs repair, while persistent pro-inflammatory activation drives chronic wounds. Myofibroblasts (α-SMA+), arising from resident fibroblasts, pericytes and other sources, contract wounds and deposit collagen, and normally undergo apoptosis; their persistence, driven by TGF-β, mechanical tension and YAP/TAZ signaling, produces hypertrophic scars and keloids. Lineage studies in mouse skin identify distinct fibroblast lineages (En1+ fibroblasts responsible for scarring), and blocking their activation (verteporfin inhibition of YAP) produced regenerative, hair-bearing healing in mice.</p>
<p>Chronic wounds (diabetic foot ulcers, venous and pressure ulcers) are stalled in inflammation with excess protease activity, senescent fibroblasts, biofilms and microvascular dysfunction. Fetal skin heals scarlessly until roughly the early third trimester, a phenomenon linked to a distinct ECM composition (more hyaluronan and type III collagen) and lower inflammation. Idiopathic pulmonary fibrosis exemplifies pathological fibrosis from repetitive epithelial injury and aberrant repair; antifibrotics (nintedanib, pirfenidone) slow FVC decline but do not reverse fibrosis.</p>`,
      ],
      remember: 'Adaptations: Atrophy = Away (shrinks), HyperTROPHY = TROPHY muscles (bigger cells), HyperPLASIA = PLenty more cells, METAplasia = METAmorphosis (changes type), DYSplasia = DYSfunctional (precancer).',
    },
  ],
  flashcards: [
    { front: 'Four types of body membranes', back: 'Cutaneous, mucous, serous, synovial.' },
    { front: 'Mucous membrane: location', back: 'Lines body cavities open to the outside (digestive, respiratory, urinary, reproductive tracts).' },
    { front: 'Serous membrane: location and fluid', back: 'Lines closed ventral cavities and covers organs; secretes serous fluid to reduce friction.' },
    { front: 'Three serous membranes', back: 'Pleura (lungs), pericardium (heart), peritoneum (abdomen).' },
    { front: 'Parietal vs visceral layer', back: 'Parietal lines the cavity wall; visceral covers the organ.' },
    { front: 'Synovial membrane', back: 'Connective tissue membrane lining joint cavities; secretes synovial fluid.' },
    { front: 'Cardinal signs of inflammation', back: 'Redness, heat, swelling, pain, loss of function.' },
    { front: 'Cause of redness and heat in inflammation', back: 'Vasodilation increases local blood flow (hyperemia).' },
    { front: 'Cause of swelling in inflammation', back: 'Increased capillary permeability lets fluid and proteins leak into tissue.' },
    { front: 'First white blood cells to arrive at inflammation', back: 'Neutrophils, followed by monocytes that become macrophages.' },
    { front: 'Regeneration vs fibrosis', back: 'Regeneration: replacement by the same tissue. Fibrosis: replacement by scar (dense CT).' },
    { front: 'Granulation tissue', back: 'Pink, moist new tissue with capillaries and fibroblasts that fills a healing wound.' },
    { front: 'Tissues with poorest regeneration', back: 'Cardiac muscle and CNS nervous tissue.' },
    { front: 'Primary vs secondary intention', back: 'Primary: edges approximated (surgical incision). Secondary: open wound fills with granulation tissue.' },
    { front: 'Dehiscence vs evisceration', back: 'Dehiscence: wound edges separate. Evisceration: organs protrude; cover with sterile saline-moistened dressing.' },
    { front: 'Atrophy vs hypertrophy vs hyperplasia', back: 'Atrophy: smaller cells. Hypertrophy: larger cells. Hyperplasia: more cells.' },
    { front: 'Dysplasia', back: 'Abnormal cell size, shape and organization; may be precancerous.' },
  ],
};
