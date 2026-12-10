// Lab practical drills: "name that structure".
// For each figure, list the labels that name a structure. In the drill those labels are
// replaced by numbered pins, and the student names each pin (multiple choice or typed).
// Entry forms:
//   'Text'                      label text is the answer
//   ['Text', 'Answer']          label text, cleaner answer
//   { t: ['Line 1', 'Line 2'], a: 'Answer' }   a label split across lines
//   Multi-line entries are matched first; a single-text entry then pins every remaining
//   label with exactly that text (so a repeated label never gives the answer away).
// alt: other accepted spellings for typed answers.

export const PRACTICAL = {
  cell: [
    'nucleus', 'nucleolus', ['rough ER (with ribosomes)', 'Rough ER'], 'Golgi apparatus',
    { t: 'mitochondrion', a: 'Mitochondrion', alt: ['mitochondria'] }, 'lysosome', 'peroxisome', ['free ribosomes', 'Free ribosomes'], 'centrosome',
  ],
  membrane: [
    ['hydrophilic head', 'Phospholipid head (hydrophilic)'], ['hydrophobic tails', 'Fatty acid tails (hydrophobic)'],
    'channel protein', 'cholesterol', 'glycoprotein', 'peripheral protein',
  ],
  skin: [
    'Epidermis', 'Dermis', 'Hypodermis', 'hair shaft', 'sebaceous gland', { t: 'arrector pili', a: 'Arrector pili muscle', alt: ['arrector pili'] },
    'hair bulb', 'sweat gland', 'sweat pore', 'blood vessels',
  ],
  longBone: [
    'Articular cartilage', ['Spongy bone (red marrow)', 'Spongy bone'], 'Epiphyseal line', 'Compact bone', 'Periosteum',
    ['Medullary cavity (yellow marrow)', 'Medullary cavity'], 'Nutrient artery',
    { t: ['Proximal', 'epiphysis'], a: 'Proximal epiphysis' }, { t: ['Diaphysis', '(shaft)'], a: 'Diaphysis' }, { t: ['Distal', 'epiphysis'], a: 'Distal epiphysis' },
  ],
  spine: [
    ['Cervical (C1 to C7)', 'Cervical vertebrae'], ['Thoracic (T1 to T12)', 'Thoracic vertebrae'], ['Lumbar (L1 to L5)', 'Lumbar vertebrae'],
    ['Sacrum (5 fused)', 'Sacrum'], ['Coccyx (3 to 5 fused)', 'Coccyx'],
  ],
  upperLimb: [
    'Clavicle', 'Scapula', 'Humerus', ['Radius (thumb side)', 'Radius'], ['Ulna (pinky side)', 'Ulna'], ['Carpals (8)', 'Carpals'], ['Metacarpals (5)', 'Metacarpals'], ['Phalanges (14)', 'Phalanges'],
  ],
  synovialJoint: [
    'Bone', ['Articular cartilage (hyaline)', 'Articular cartilage'], ['Joint cavity with synovial fluid', 'Joint cavity'], 'Synovial membrane', 'Fibrous capsule', 'Ligament',
  ],
  muscleLevels: [
    { t: ['Muscle', '(epimysium)'], a: 'Muscle (wrapped in epimysium)' }, 'tendon', { t: ['Fascicles', '(perimysium)'], a: 'Fascicle (wrapped in perimysium)' },
    { t: ['Muscle fiber', '(one cell; endomysium)'], a: 'Muscle fiber (wrapped in endomysium)' }, { t: ['Myofibril', '(chain of sarcomeres)'], a: 'Myofibril' },
  ],
  sarcomere: [
    ['A band (thick filament length, unchanged)', 'A band'], 'I band', 'H zone', { t: 'Z disc', a: 'Z disc', alt: ['z line'] }, 'M line',
  ],
  nmj: [
    ['Motor neuron axon terminal', 'Axon terminal'], ['Synaptic vesicles with ACh', 'Synaptic vesicles'], ['Synaptic cleft (ACh diffusing)', 'Synaptic cleft'],
    ['ACh receptors (Na+ channels)', 'ACh receptors'], ['Motor end plate (muscle fiber)', 'Motor end plate'],
  ],
  injectionSites: ['Deltoid', 'Ventrogluteal', 'Vastus lateralis', 'acromion', 'iliac crest', ['ASIS', 'Anterior superior iliac spine (ASIS)'], { t: 'greater trochanter', a: 'Greater trochanter' }],
  neuron: [
    'Dendrites', { t: ['Cell body', '(soma, nucleus)'], a: 'Cell body (soma)' }, 'Axon hillock', 'Myelin sheath', 'Node of Ranvier', 'Axon', { t: ['Axon', 'terminals'], a: 'Axon terminals' },
  ],
  brain: [
    { t: 'Frontal', a: 'Frontal lobe' }, { t: 'Parietal', a: 'Parietal lobe' }, { t: 'Occipital', a: 'Occipital lobe' }, { t: 'Temporal', a: 'Temporal lobe' },
    'Cerebellum', 'Brainstem', 'Central sulcus',
  ],
  spinalCord: [
    ['Dorsal (posterior) horn: sensory', 'Dorsal (posterior) horn'], ['Dorsal column: fine touch, vibration', 'Dorsal column'], ['Gray matter (cell bodies)', 'Gray matter'],
    ['Lateral corticospinal: motor', 'Lateral corticospinal tract'], ['Spinothalamic: pain, temperature', 'Spinothalamic tract'], ['Ventral (anterior) horn: motor', 'Ventral (anterior) horn'],
    'Dorsal root ganglion', 'Spinal nerve', ['Ventral root (motor)', 'Ventral root'],
  ],
  eye: [
    'Cornea', 'Iris', 'Lens', ['Pupil (opening in iris)', 'Pupil'], 'Sclera', ['Retina (rods, cones)', 'Retina'], ['Optic nerve (CN II)', 'Optic nerve'],
    ['Fovea (sharpest vision)', 'Fovea'], ['Optic disc = blind spot', 'Optic disc'], 'Vitreous humor',
  ],
  ear: [
    ['Semicircular canals: rotation', 'Semicircular canals'], ['Ossicles: malleus, incus, stapes', 'Ossicles'], ['Vestibulocochlear nerve (CN VIII)', 'Vestibulocochlear nerve'],
    ['Cochlea: hearing', 'Cochlea'], ['Auditory (eustachian) tube', 'Auditory (eustachian) tube'], ['Eardrum', 'Tympanic membrane (eardrum)'], ['Ear canal', 'External auditory canal'],
  ],
  endocrineGlands: [
    'Hypothalamus', 'Pituitary', 'Pineal', 'Thyroid', ['Parathyroids (back)', 'Parathyroids'], 'Thymus', ['Adrenals (on kidneys)', 'Adrenal glands'],
    ['Pancreas (islets)', 'Pancreas'], ['Ovaries (female)', 'Ovaries'], ['Testes (male, below)', 'Testes'],
  ],
  thyroid: ['Trachea', 'Lobe', 'Isthmus', ['Colloid (stores T3/T4)', 'Colloid'], 'Follicular cells', 'C cells'],
  adrenal: [
    'Kidney', 'Adrenal gland', { t: 'MEDULLA', a: 'Adrenal medulla' }, 'Capsule',
    ['G: Glomerulosa: aldosterone (salt)', 'Zona glomerulosa'], ['F: Fasciculata: cortisol (sugar)', 'Zona fasciculata'], ['R: Reticularis: androgens (sex)', 'Zona reticularis'],
  ],
  wbcTypes: ['Neutrophil', 'Lymphocyte', 'Monocyte', 'Eosinophil', 'Basophil'],
  heart: [
    'Right atrium', 'Left atrium', { t: ['Right', 'ventricle'], a: 'Right ventricle' }, { t: ['Left', 'ventricle', '(thickest wall)'], a: 'Left ventricle' },
    { t: 'Tricuspid', a: 'Tricuspid valve' }, { t: 'Mitral', a: 'Mitral (bicuspid) valve', alt: ['mitral valve', 'bicuspid valve'] },
    { t: ['Superior', 'vena cava'], a: 'Superior vena cava' }, { t: ['Inferior', 'vena cava'], a: 'Inferior vena cava' },
    ['Pulmonary trunk (to lungs)', 'Pulmonary trunk'], ['Aorta (to body)', 'Aorta'], { t: ['Pulmonary veins', '(from lungs)'], a: 'Pulmonary veins' },
  ],
  coronary: [
    'Aorta', { t: ['Right coronary', 'artery (RCA)'], a: 'Right coronary artery', alt: ['rca'] }, { t: ['Left anterior', 'descending (LAD)'], a: 'Left anterior descending artery', alt: ['lad'] },
    { t: 'Circumflex', a: 'Circumflex artery' }, { t: 'Left main', a: 'Left main coronary artery' },
  ],
  conduction: [
    { t: ['1. SA node', 'pacemaker, 60 to 100'], a: 'SA node' }, { t: ['2. AV node', 'delay, 40 to 60'], a: 'AV node' }, ['3. Bundle of His', 'Bundle of His'],
    ['4. Bundle branches', 'Bundle branches'], { t: ['5. Purkinje fibers', '20 to 40'], a: 'Purkinje fibers' },
  ],
  pulsePoints: ['Temporal', 'Carotid', ['Apical (heart)', 'Apical'], 'Brachial', 'Radial', 'Femoral', ['Popliteal (behind knee)', 'Popliteal'], 'Posterior tibial', 'Dorsalis pedis'],
  vesselWalls: [['Tunica intima (endothelium)', 'Tunica intima'], ['Tunica media (smooth muscle)', 'Tunica media'], ['Tunica externa (collagen)', 'Tunica externa']],
  fetalCirculation: [
    'Placenta', { t: ['Umbilical vein', '(O2-rich)'], a: 'Umbilical vein' }, { t: ['1. Ductus venosus', '(skips liver)'], a: 'Ductus venosus' },
    { t: ['2. Foramen ovale', '(skips lungs)'], a: 'Foramen ovale' }, { t: ['3. Ductus arteriosus', '(skips lungs)'], a: 'Ductus arteriosus' },
    { t: ['Umbilical arteries', '(O2-poor, back to placenta)'], a: 'Umbilical arteries' },
  ],
  lymphatic: ['Cervical nodes', 'Thymus', 'Axillary nodes', 'Thoracic duct', 'Spleen', 'Cisterna chyli', 'Inguinal nodes'],
  antibody: ['Antigen', { t: ['Antigen-binding site', '(variable region, Fab)'], a: 'Antigen-binding site (Fab)' }, 'Light chain', 'Heavy chain', 'Disulfide bonds', { t: ['Constant region (Fc)', 'sets the class: G, A, M, E, D'], a: 'Constant region (Fc)' }],
  respTract: ['Nasal cavity', 'Pharynx', 'Larynx', 'Trachea', 'Primary bronchi', 'Bronchioles', ['Right lung (3 lobes)', 'Right lung'], ['Left lung (2 lobes)', 'Left lung'], 'Diaphragm', 'Oral cavity'],
  alveolus: ['Terminal bronchiole', 'Alveolus', 'Respiratory membrane'],
  giTract: ['Mouth', 'Esophagus', 'Liver', 'Gallbladder', 'Ascending colon', 'Cecum', 'Appendix', 'Salivary gland', 'Stomach', 'Pancreas', 'Transverse colon', 'Small intestine', 'Descending colon', 'Sigmoid colon', 'Rectum and anus'],
  stomach: [
    'Esophagus', 'Lower esophageal sphincter', 'Cardia', 'Lesser curvature', 'Pyloric sphincter', 'Duodenum', ['Pylorus (antrum)', 'Pylorus'], 'Fundus',
    ['Rugae (folds)', 'Rugae'], 'Body', 'Greater curvature',
  ],
  villus: [['Microvilli (brush border)', 'Microvilli'], 'Absorptive epithelium', 'Intestinal crypt', 'Villus', ['Lacteal: fats to lymph', 'Lacteal'], ['Capillary (from arteriole)', 'Capillary']],
  biliary: ['Liver', 'Right and left hepatic ducts', 'Common hepatic duct', 'Common bile duct', 'Pancreatic duct', 'Pancreas', 'Cystic duct', 'Gallbladder', ['Ampulla and sphincter (of Oddi)', 'Hepatopancreatic ampulla and sphincter (of Oddi)'], 'Duodenum'],
  kidney: ['Renal capsule', 'Renal cortex', ['Renal pyramid (medulla)', 'Renal pyramid'], 'Minor calyx', 'Renal pelvis', 'Renal vein', 'Renal artery', 'Ureter', 'Hilum'],
  nephron: [
    'Afferent arteriole', 'Efferent arteriole', 'Glomerulus', ['Glomerular (Bowman) capsule', 'Glomerular (Bowman) capsule'], 'Proximal convoluted tubule',
    'Descending limb', ['Nephron loop (of Henle)', 'Nephron loop (loop of Henle)'], 'Thick ascending limb', 'Distal convoluted tubule', 'Collecting duct',
  ],
  bladder: [{ t: 'Ureter', a: 'Ureter' }, ['Detrusor muscle (wall)', 'Detrusor muscle'], ['Rugae (folds)', 'Rugae'], 'Trigone', ['Internal sphincter (involuntary)', 'Internal urethral sphincter'], ['External sphincter (voluntary)', 'External urethral sphincter'], 'Urethra'],
  maleRepro: ['Urinary bladder', 'Seminal vesicle', ['Ductus (vas) deferens', 'Ductus (vas) deferens'], 'Testis', 'Scrotum', ['Ejaculatory duct (in prostate)', 'Ejaculatory duct'], 'Prostate gland', 'Bulbourethral gland', 'Urethra', 'Epididymis', ['Penis (glans)', 'Glans penis']],
  femaleRepro: ['Fundus', ['Uterine (fallopian) tube', 'Uterine (fallopian) tube'], 'Fimbriae', ['Ovary (with follicles)', 'Ovary'], 'Endometrium', 'Myometrium', 'Cervix', 'Vagina', 'Isthmus', ['Ampulla (fertilization)', 'Ampulla'], 'Infundibulum', 'Body of uterus'],
};

// Normalize an entry to { texts: [...], answer, alt }.
export function practicalEntries(figId) {
  return (PRACTICAL[figId] || []).map((e) => {
    if (typeof e === 'string') return { texts: [e], answer: cap(e), alt: [] };
    if (Array.isArray(e)) return { texts: [e[0]], answer: e[1], alt: [] };
    const texts = Array.isArray(e.t) ? e.t : [e.t];
    return { texts, answer: e.a || cap(texts[0]), alt: e.alt || [] };
  });
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);
