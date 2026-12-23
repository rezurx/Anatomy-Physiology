// The 17 word lessons (0 to 16) behind the Word Parts screen. Each one ties together a NotebookLM
// comic and podcast, an original cheat sheet and quick check, and the matching
// word parts (via wordmap.js), example words and slides (via wordparts.js).
//
// comic.pages: one short description per page (used as alt text and caption).
// comic.fix / audio.fix / video.fix: corrections shown right next to the media. Every comic page was
// read and every recording was transcribed and checked; anything wrong or misleading gets a note.
// check: [question, right answer, [three wrong answers], why]. Choices are shuffled in the app.
import { formsForLesson } from './wordmap.js';
import { partByForm, WORDS, SLIDES } from './wordparts.js';

const RAW = [
  {
    title: 'How medical words are built', icon: '🚂', goal: 'See any medical word as a short train of parts.',
    points: [
      'A word can have up to four parts: prefix (front), root (middle), combining vowel (the joiner), suffix (end). Many words skip one or more.',
      'Drop the "o" before a suffix that starts with a vowel: gastr + itis = gastritis.',
      'Keep the "o" before a suffix that starts with a consonant: gastr + o + scopy = gastroscopy.',
      'Between two roots, keep the "o" even before a vowel: oste + o + arthr + itis.',
      'Word parts are clues, not contracts. Artery once meant "air pipe", and osteoarthritis is mostly worn cartilage.',
    ],
    comic: { slug: 'train', pages: ['Maya is stuck on "pericarditis"', 'A word is a four-car train', 'Start at the caboose', 'Why osteoarthritis keeps its "o"', 'Decode hypoglycemia'],
      fix: { 2: 'The rule in one line: a combining "o" drops before a vowel suffix. "Card" here is a short form of cardi/o, so pericarditis loses the whole "io".' } },
    check: [
      ['Which part of a medical word usually names the body part?', 'The root', ['The prefix', 'The suffix', 'The combining vowel'], 'The root is the cargo of the train: cardi/o is heart, gastr/o is stomach.'],
      ['Why is it "gastritis" and not "gastroitis"?', 'The suffix starts with a vowel, so the "o" drops', ['Stomach words never use "o"', 'The "o" is only used before a prefix', 'It is a spelling exception'], '-itis starts with a vowel, so the combining vowel is not needed.'],
      ['Which word is built correctly?', 'gastroscopy', ['gastrscopy', 'gastriscopy', 'scopygastro'], '-scopy starts with a consonant, so the "o" stays to make it easy to say.'],
      ['In "gastroenterology", why is there an "o" before "enter"?', 'The "o" is kept between two roots, even before a vowel', ['"Enter" is a suffix', 'It stands for "organ"', 'It is a mistake that stuck'], 'gastr + o + enter + o + logy: stomach, intestine, study of.'],
      ['What does "clues, not contracts" mean?', 'Word parts give a smart first guess, but check the real definition', ['Word parts are usually wrong', 'Only doctors can decode words', 'Every word has all four parts'], 'Anemia is literally "no blood", but it really means too few red cells or too little hemoglobin.'],
    ],
  },
  {
    title: 'The decoding toolkit', icon: '🧰', goal: 'Read any new word in four steps, starting from the end.',
    points: [
      'Step 1: suffix. What category is it: a disease, a test, a surgery, a description?',
      'Step 2: prefix, if there is one. Where, how much, or how fast?',
      'Step 3: root. Which body part or substance?',
      'Step 4: say it in that order. Peri + card + itis: inflammation, around, the heart.',
      'No prefix? Go straight from the suffix to the root. Two roots? Read them left to right.',
    ],
    comic: { slug: 'backward', pages: ['Three hundred flashcards', 'Medical words snap together like bricks', 'Suffix, then prefix, then root', 'Picture pericarditis', 'Bradycardia and subcutaneous'], fix: {} },
    check: [
      ['Which part do you read first?', 'The suffix', ['The prefix', 'The root', 'The longest part'], 'The ending tells you what kind of word it is, so everything else has a place to land.'],
      ['Decode "subcutaneous".', 'Pertaining to below the skin', ['Inflammation of the skin', 'Cutting into the skin', 'Above the skin'], '-ous is pertaining to, sub- is below, cutane/o is skin.'],
      ['Decode "hypoglycemia".', 'Too little sugar in the blood', ['Too much sugar in the blood', 'Sugar in the urine', 'Too little blood'], '-emia is a blood condition, hypo- is too little, glyc/o is sugar.'],
      ['A word has no prefix. What do you do?', 'Read the suffix, then the root', ['Guess a prefix', 'Skip the word', 'Read the root, then stop'], 'Gastritis has no prefix: inflammation, stomach.'],
      ['Decode "pericarditis".', 'Inflammation around the heart', ['Surgery around the heart', 'A slow heart', 'Inflammation inside the heart'], 'It is inflammation of the pericardium, the sac around the heart.'],
    ],
  },
  {
    title: 'Prefixes: where and which way', icon: '🧭', goal: 'Use prefixes as directions on the body map.',
    points: [
      'Learn them as opposite pairs: ab- away and ad- toward, endo- in and exo- out, supra- above and infra- or sub- below.',
      'Inter- is between (an interstate runs between states). Intra- is inside one thing.',
      'Abduction takes the arm away. Adduction adds it back to the body.',
      'Hyper- and hypo- can mean position (hypodermic, under the skin) or amount (hypoglycemia, too little).',
      'Say "A B duction" and "A D duction" out loud on the floor. Mishearing them moves the wrong way.',
    ],
    comic: { slug: 'opposites', pages: ['Abduction or adduction?', 'Away from the midline, toward the midline', 'Between the ribs, inside the cell', 'Endocrine in, exocrine out', 'Below the collarbone, above the kidney', 'Four opposite pairs'], fix: {} },
    check: [
      ['Moving your arm out to the side, away from your body, is:', 'abduction', ['adduction', 'circumduction', 'intraduction'], 'Ab- is away, like being abducted.'],
      ['Where is an intercostal muscle?', 'Between ribs', ['Inside a rib', 'Below the ribs', 'Around the heart'], 'Inter- is between and cost/o is rib.'],
      ['An intravenous (IV) line goes:', 'inside a vein', ['between veins', 'around a vein', 'beside a vein'], 'Intra- is within.'],
      ['The suprarenal glands sit:', 'above the kidneys', ['below the kidneys', 'behind the bladder', 'inside the kidneys'], 'Supra- is above and ren/o is kidney. They are the adrenal glands.'],
      ['Retroperitoneal organs, such as the kidneys, are:', 'behind the peritoneum', ['in front of the peritoneum', 'inside the stomach', 'around the peritoneum'], 'Retro- is behind or backward.'],
    ],
  },
  {
    title: 'Prefixes: how much, how fast, what color', icon: '🎚️', goal: 'Let the prefix set the gauge: low, normal, high, slow, fast.',
    points: [
      'Brady- is slow and tachy- is fast. Adult heart rate: under 60 is bradycardia, over 100 is tachycardia.',
      'Hypo- is too little and hyper- is too much: hypokalemia is low potassium, hyperkalemia is high.',
      'A- goes before a consonant (apnea) and an- goes before a vowel (anuria). Both mean without.',
      'Olig- is scanty: oliguria is very little urine. Anuria is almost none. Both can warn of kidney trouble.',
      'Colors: erythr/o red, leuk/o white, cyan/o blue, melan/o black, xanth/o yellow.',
    ],
    comic: { slug: 'gauge', pages: ['Scary words on a chart', 'Brady- and tachy-', 'Eu-, dys-, a- and an-', 'Hypo- and hyper- in the blood labs', 'Four for four'],
      fix: { 5: 'The little box at the bottom right mixes up two labels. Tachy- means fast, and hyper- means high or too much.' } },
    check: [
      ['A resting adult heart rate of 48 is:', 'bradycardia', ['tachycardia', 'eupnea', 'hypocardia'], 'Brady- is slow. Under 60 beats a minute is bradycardia in adults, though fit athletes can be normal there.'],
      ['Hyperkalemia is:', 'too much potassium in the blood', ['too little potassium in the blood', 'too much sodium in the blood', 'too much calcium in the blood'], 'Kal/o is potassium. High levels can cause dangerous heart rhythms.'],
      ['Which word means normal, easy breathing?', 'eupnea', ['dyspnea', 'apnea', 'tachypnea'], 'Eu- is good or normal.'],
      ['Very little urine is called:', 'oliguria', ['polyuria', 'dysuria', 'nocturia'], 'Olig- is few or scanty.'],
      ['Blue skin from low oxygen is:', 'cyanosis', ['erythema', 'jaundice', 'melanosis'], 'Cyan/o is blue, like cyan ink.'],
    ],
  },
  {
    title: 'Suffixes: conditions and symptoms', icon: '🌡️', goal: 'Know what is wrong from the ending alone.',
    points: [
      '-itis is inflammation. It is not always infection.',
      '-emia is in the blood. -uria is in the urine. Glycemia and glycosuria are different places.',
      '-penia is too few. -osis or -cytosis is often too many: leukopenia and leukocytosis.',
      'Vessel trouble: -stenosis narrows, -sclerosis hardens, -malacia softens (bone, cartilage).',
      '-trophy is size of cells. -plasia is number of cells. Hypertrophy is bigger, hyperplasia is more.',
    ],
    comic: { slug: 'endings', pages: ['Nineteen letters of trouble', '-megaly means enlarged', 'Four endings, four problems', 'Hepatosplenomegaly falls apart', 'Glomerulonephritis'],
      fix: { 5: 'The box says suffixes always name what is wrong. That is true for this lesson, but other suffixes name a test (-gram), a surgery (-ectomy) or a description (-al). You meet those in lesson 5.' } },
    check: [
      ['Which suffix means enlargement?', '-megaly', ['-malacia', '-penia', '-ptosis'], 'Splenomegaly is an enlarged spleen.'],
      ['Thrombocytopenia is:', 'too few platelets', ['too many platelets', 'a clot in a vein', 'inflamed platelets'], '-penia is too few, and a thrombocyte is a platelet. Watch for bruising and bleeding.'],
      ['Muscle cells get bigger after months of lifting. That is:', 'hypertrophy', ['hyperplasia', 'atrophy', 'dysplasia'], '-trophy is growth in size. -plasia is about the number or formation of cells.'],
      ['Osteomalacia is:', 'softening of bone', ['hardening of bone', 'bone cancer', 'bone pain'], '-malacia is softening.'],
      ['Which one is a symptom of pain?', 'neuralgia', ['neuroglia', 'neuropathy', 'neurology'], '-algia is pain, so neuralgia is nerve pain.'],
    ],
  },
  {
    title: 'Suffixes: procedures, tests and specialists', icon: '🩺', goal: 'Tell cut out, cut into and new opening apart every time.',
    points: [
      '-ectomy cuts it out. -otomy cuts into it. -ostomy makes a new opening (stoma is Greek for mouth).',
      '-gram is the record, -graph is the machine, -graphy is the process. You read an electrocardiogram.',
      '-scopy is looking, -scope is the tool. -centesis is a needle puncture to drain fluid.',
      '-logist is the specialist, -logy is the field.',
      '-al, -ac, -ar, -ary, -ic, -ous and -eal all just mean "pertaining to".',
    ],
    comic: { slug: 'surgery', pages: ['Tracheotomy or tracheostomy?', '-ectomy takes it out', '-otomy cuts in', '-ostomy makes a new opening', 'Hysterectomy or hysterotomy?'], fix: {} },
    check: [
      ['Removing the gallbladder is a:', 'cholecystectomy', ['cholecystotomy', 'cholecystostomy', 'cholecystography'], '-ectomy is cut out.'],
      ['A patient has a colostomy. They have:', 'a new opening from the colon to the skin', ['their colon removed', 'a camera exam of the colon', 'an inflamed colon'], '-ostomy is a new opening, so expect to care for a stoma.'],
      ['The paper tracing of the heart\'s electrical activity is the:', 'electrocardiogram', ['electrocardiograph', 'electrocardiography', 'echocardioscope'], '-gram is the record.'],
      ['Draining fluid from around the lung with a needle is:', 'thoracentesis', ['thoracotomy', 'thoracostomy', 'thoracoscopy'], '-centesis is a puncture to remove fluid.'],
      ['Which word means "looking into a joint with a scope"?', 'arthroscopy', ['arthroplasty', 'arthrocentesis', 'arthrodesis'], '-scopy is looking with an instrument.'],
    ],
  },
  {
    title: 'Cells, tissues and skin words', icon: '🧫', goal: 'Picture a cell or a skin layer straight from its name.', groups: ['cells', 'skin', 'general'], units: ['cells', 'tissues', 'integumentary'],
    points: [
      '-cyte is a cell, -blast is a builder, -clast is a breaker.',
      'Squamous is flat like scales, cuboidal is cube shaped, columnar is tall like a column.',
      'Simple is one layer, stratified is many. Pseudostratified only looks layered: every cell touches the base.',
      'Epidermis is upon the dermis. The hypodermis is below it.',
      'One letter matters: hidr/o is sweat, hydr/o is water. Hyperhidrosis is too much sweating.',
    ],
    comic: { slug: 'cells', pages: ['Two hundred random passwords', 'A lysosome breaks things down', 'Squamous and pseudostratified', 'Hydr or hidr?', 'Onychomycosis and cytotoxic'], fix: {} },
    check: [
      ['Lysosome literally means:', 'a body that breaks things down', ['a color body', 'a fat cell', 'a cell nucleus'], 'Lys- is break down and -some is body. Lysosomes digest waste.'],
      ['Pseudostratified epithelium:', 'looks layered, but every cell touches the basement membrane', ['has many true layers', 'has no basement membrane', 'is made of flat scales'], 'Pseudo- is false.'],
      ['Hyperhidrosis is:', 'too much sweating', ['too much water in the body', 'too much oil on the skin', 'very dry skin'], 'Hidr/o is sweat. Hydr/o is water.'],
      ['Onychomycosis is a:', 'fungal infection of a nail', ['fungal infection of the scalp', 'tumor of a nail', 'loss of hair'], 'Onych/o is nail and myc/o is fungus.'],
      ['A transdermal patch sends medicine:', 'through the skin', ['under a nail', 'into a vein', 'between cells of the gut'], 'Trans- is across or through, derm/o is skin.'],
    ],
  },
  {
    title: 'Bones, joints and muscle words', icon: '🦴', goal: 'Read a muscle name as a map of where it is and what it does.', groups: ['skeletal', 'muscular'], units: ['skeletal', 'muscular'],
    points: [
      'Osteoblasts build bone. Osteoclasts chew it up. Osteocytes keep it going.',
      'Myel/o has two jobs: bone marrow in blood words, spinal cord in nerve words. My/o is muscle.',
      'Spine curves: kyphosis is a hump, lordosis is a swayback, scoliosis is a sideways curve.',
      'Muscle clues: shape (deltoid), size (maximus, longus), heads (biceps), direction (rectus, oblique), action (extensor).',
      'Sternocleidomastoid is an address: breastbone, collarbone, bump behind the ear.',
    ],
    comic: { slug: 'muscles', pages: ['Extensor carpi radialis longus', 'Shape and size clues', 'Direction, heads and addresses', 'Find the muscle from its name', 'Rectus femoris and gluteus maximus'],
      fix: { 3: 'The triceps label points at the front of the arm. The triceps is on the back. The front muscle is the biceps.', 4: 'The arm in the small panel is turned palm up. Extensor carpi radialis longus runs along the thumb side of the back of the forearm.' } },
    check: [
      ['Which cell breaks bone down?', 'osteoclast', ['osteoblast', 'osteocyte', 'chondrocyte'], 'Clast is break. Blast is build.'],
      ['A sideways curve of the spine is:', 'scoliosis', ['kyphosis', 'lordosis', 'spondylosis'], 'Scoli/o is crooked.'],
      ['How many heads does the triceps have?', 'Three', ['Two', 'Four', 'One'], 'Tri- is three and -ceps is head.'],
      ['Rectus in a muscle name means:', 'straight fibers', ['slanted fibers', 'largest', 'near the rectum'], 'Rectus femoris runs straight down the thigh. Oblique is slanted.'],
      ['Osteomyelitis is an infection or inflammation of:', 'bone and bone marrow', ['bone and muscle', 'the spinal cord only', 'joint cartilage'], 'Oste/o is bone and myel/o here is marrow.'],
    ],
  },
  {
    title: 'Nervous system and senses words', icon: '🧠', goal: 'Break fifteen-letter nerve words into roots you can draw.', groups: ['nervous'], units: ['nervous'],
    points: [
      'Dendr/o is tree, so dendrites branch. Oligodendrocyte: a cell with few branches.',
      'Gli/o is glue. We now know glia do far more than hold things together.',
      'Meninges, outside in: dura mater (tough mother), arachnoid (spider-like), pia mater (gentle mother).',
      'Afferent arrives at the brain and cord. Efferent exits.',
      'Hemiplegia is one side, paraplegia is the legs, quadriplegia is all four limbs. Aphasia is trouble with language.',
    ],
    comic: { slug: 'nerves', pages: ['Oligodendrocyte?!', 'Trees, stars and glue', 'Below the spider layer', 'Neuralgia and polyneuropathy', 'Three words, three maps'], fix: {} },
    check: [
      ['Which meninx is the "tough mother"?', 'Dura mater', ['Pia mater', 'Arachnoid mater', 'Alma mater'], 'Dura is tough, like durable. It is the outer layer.'],
      ['Cerebrospinal fluid flows in the subarachnoid space, which is:', 'below the arachnoid layer', ['above the dura', 'inside a neuron', 'between the skull and scalp'], 'Sub- is below, so it lies between the arachnoid and the pia.'],
      ['Weakness or paralysis of one side of the body after a stroke uses the prefix:', 'hemi-', ['para-', 'quadri-', 'poly-'], 'Hemi- is half, as in hemiplegia and hemiparesis.'],
      ['Efferent neurons carry signals:', 'out from the brain and cord to muscles and glands', ['from the skin to the cord', 'only within the brain', 'from the eye to the brain'], 'Efferent exits. Afferent arrives.'],
      ['Aphasia is a problem with:', 'language', ['swallowing', 'hearing', 'balance'], 'Phas/o is speech. Do not mix it up with dysphagia, trouble swallowing.'],
    ],
  },
  {
    title: 'Endocrine system words', icon: '🦋', goal: 'Read a hormone name as an address or a job.', groups: ['endocrine'], units: ['endocrine'],
    points: [
      'Endocrine glands secrete into the blood. Exocrine glands secrete through a duct.',
      '-tropin or -tropic means it acts on a target: thyrotropin acts on the thyroid.',
      'Adrenal and epinephrine say the same thing, in Latin and in Greek: near the kidney, upon the kidney.',
      'Glucagon raises blood sugar. Insulin lowers it. Calcitonin tones down calcium.',
      'The three polys of diabetes: polyuria, polydipsia, polyphagia.',
    ],
    comic: { slug: 'hormones', pages: ['Endocrine or exocrine?', 'Adrenal means on the kidney', 'Follow -tropin to its target', 'Hormones named for their job', 'Antidiuretic hormone'],
      fix: { 3: 'Some of the arrows land on the kidney. ACTH acts on the adrenal cortex, the outer layer of the small gland on top.' } },
    check: [
      ['Thyrotropin (TSH) acts on the:', 'thyroid', ['thymus', 'adrenal gland', 'pituitary'], '-tropin is acting on. TSH comes from the pituitary and targets the thyroid.'],
      ['Polydipsia is:', 'being very thirsty', ['being very hungry', 'passing a lot of urine', 'sweating a lot'], '-dipsia is thirst.'],
      ['Antidiuretic hormone tells the kidneys to:', 'hold on to water', ['make more urine', 'release glucose', 'dump potassium'], 'Anti- is against, and a diuretic makes you pass urine.'],
      ['Which hormone raises blood sugar?', 'Glucagon', ['Insulin', 'Calcitonin', 'Prolactin'], 'Glucagon tells the liver to release glucose.'],
      ['Acromegaly is enlargement of the:', 'hands, feet and face', ['thyroid', 'liver', 'heart'], 'Acr/o is extremities. The cause is too much growth hormone in an adult.'],
    ],
  },
  {
    title: 'Blood and immunity words', icon: '🩸', goal: 'Read a blood report as color, cell and amount.', groups: ['blood'], units: ['blood', 'immune'],
    points: [
      'The recipe: color or cue, then cell, then amount. Leuk + o + cyt + osis: white, cell, too many.',
      '-penia is too few. Pancytopenia is too few of every blood cell type.',
      'Eosinophils love red-orange eosin dye, basophils love blue basic dye, neutrophils are neutral.',
      'A thrombus stays where it formed. An embolus travels.',
      'Hemostasis is stopping blood loss. Homeostasis is keeping the body steady.',
    ],
    comic: { slug: 'blood', pages: ['Four words, forty syllables', 'Red cells and white cells', 'White cells named for their dyes', 'Odd shapes, odd sizes, odd amounts', 'Pancytopenia'],
      fix: { 4: 'The "poly + cyt + emia" tiles sit over white cells. Polycythemia is too many red blood cells. Too many white cells is leukocytosis.', 5: '"Missing" is too strong. Pancytopenia means red cells, white cells and platelets are all low.' } },
    video: { src: 'video/wordparts/clot.mp4', lesson: 'blood/hemostasis', poster: 'img/wordparts/clot-poster.webp', title: 'How thrombocytes build a blood clot', length: '1 min',
      fix: ['The fibrin seal is strong but not permanent. Once the vessel heals, plasmin dissolves the clot (fibrinolysis).', 'Thrombocytes, or platelets, are pieces of larger cells called megakaryocytes, not whole cells.'] },
    check: [
      ['Leukocytosis is:', 'too many white blood cells', ['too few white blood cells', 'too many red blood cells', 'a blood clot'], 'It often points to infection or inflammation.'],
      ['A clot that travels through the blood is an:', 'embolus', ['thrombus', 'erythrocyte', 'eosinophil'], 'A thrombus stays put. If it breaks loose, it is an embolus.'],
      ['Which cell is named for loving a neutral dye?', 'neutrophil', ['basophil', 'eosinophil', 'monocyte'], '-phil is loving. Neutrophils are the most common white cell.'],
      ['Pancytopenia means:', 'all blood cell types are low', ['all blood cell types are high', 'only platelets are low', 'red cells have odd shapes'], 'Pan- is all, cyt/o is cell, -penia is too few.'],
      ['Hemostasis is:', 'stopping bleeding', ['a steady internal environment', 'bursting of red cells', 'making new blood cells'], 'Hem/o is blood and -stasis is stopping.'],
    ],
  },
  {
    title: 'Heart and blood vessel words', icon: '❤️', goal: 'Name every wall, door and pipe of the heart from its roots.', groups: ['heart'], units: ['heart', 'vessels'],
    points: [
      'Heart wall, outside in: pericardium around, epicardium upon, myocardium muscle, endocardium within.',
      'Atrium is an entry hall. Ventricle is a little belly. The septum is the wall between.',
      'Tricuspid is on the right. Bicuspid, or mitral, is on the left. "Try it before you buy it": tri comes first.',
      'Systole squeezes. Diastole relaxes and fills.',
      'Atherosclerosis is fatty plaque in an artery. Arteriosclerosis is any hardening of the arteries.',
    ],
    comic: { slug: 'heart', pages: ['Dozens of Latin words for one organ', 'Layers around the heart', 'A two-story house', 'Doors named for their shapes', 'Systole, diastole and endocarditis'],
      fix: {
        1: '"Myocardum" in the cloud is a typo. The word is myocardium.',
        3: 'One red arrow on the right edge points out of a pulmonary vein. All the pulmonary veins carry blood into the left atrium.',
        4: 'Blood goes one way through each valve, from atrium to ventricle, even though some arrows point both ways. The right side carries oxygen-poor blood, so those arrows should be blue.',
        5: 'The first panel has this backward. The spark from the sinoatrial (SA) node makes the atria contract. The signal then pauses at the AV node and spreads to the ventricles, which contract (ventricular systole). Diastole is the relaxing and filling between beats.',
      } },
    check: [
      ['The muscle layer of the heart is the:', 'myocardium', ['endocardium', 'epicardium', 'pericardium'], 'My/o is muscle.'],
      ['A signal from the SA node first makes the:', 'atria contract', ['ventricles contract', 'atria relax', 'valves inflame'], 'The SA node fires, the atria squeeze, and then the AV node passes the signal down.'],
      ['Diastole is when the ventricles:', 'relax and fill', ['contract', 'stop for good', 'pump to the aorta'], 'It is the bottom number of a blood pressure.'],
      ['Phlebitis is inflammation of a:', 'vein', ['artery', 'valve', 'lymph node'], 'Phleb/o and ven/o both mean vein. A phlebotomist draws blood from one.'],
      ['The coronary arteries are named for a:', 'crown', ['corner', 'horn', 'color'], 'They circle the top of the heart like a crown.'],
    ],
  },
  {
    title: 'Respiratory system words', icon: '🫁', goal: 'Follow one breath from the nose to the air sacs.', groups: ['respiratory'], units: ['respiratory'],
    points: [
      'Follow the air: rhin/o or nas/o, pharyng/o, laryng/o, trache/o, bronch/o, alveol/o.',
      '-pnea is breathing: apnea none, dyspnea hard, tachypnea fast, orthopnea only easy when upright.',
      'Pneum/o can mean lung or air. A pneumothorax is air where it should not be, in the chest around the lung.',
      'Capn/o is carbon dioxide: hypercapnia is too much. Ox/o is oxygen: hypoxia is too little in the tissues.',
      'Say pharynx "FAIR-inks" and larynx "LAIR-inks". The "n" comes after the "y".',
    ],
    comic: { slug: 'breath', pages: ['Why are these words so random?', 'Nose, sinuses and throat', 'Voice box, windpipe and trapdoor', 'Bronchi to alveoli', 'One map from top to bottom'],
      fix: { 2: 'The sinuses are drawn inside the nasal passage. Real paranasal sinuses are hollow spaces in the skull bones around the nose.', 4: 'The arrows in the circle are hard to follow. Oxygen moves from the air sac into the blood, and carbon dioxide moves from the blood into the air sac.' } },
    check: [
      ['Put them in order as you breathe in:', 'pharynx, larynx, trachea, bronchi', ['larynx, pharynx, trachea, bronchi', 'trachea, larynx, pharynx, bronchi', 'pharynx, trachea, larynx, bronchi'], 'Throat, voice box, windpipe, branches.'],
      ['Orthopnea is:', 'breathing that is only comfortable sitting up', ['fast breathing', 'no breathing', 'noisy breathing'], 'Orth/o is upright. Ask how many pillows the patient sleeps on.'],
      ['Rhinorrhea is:', 'a runny nose', ['a nosebleed', 'nose surgery', 'a blocked ear'], 'Rhin/o is nose and -rrhea is flow.'],
      ['Hypercapnia is too much:', 'carbon dioxide in the blood', ['oxygen in the blood', 'air in the stomach', 'mucus in the lungs'], 'Capn/o is carbon dioxide.'],
      ['Gas exchange happens in the:', 'alveoli', ['bronchi', 'larynx', 'pleura'], 'Alveol/o is a small hollow sac.'],
    ],
  },
  {
    title: 'Digestive system words', icon: '🍽️', goal: 'Take apart a 27-letter word by following the food.', groups: ['digestive'], units: ['digestive'],
    points: [
      'Follow the food: or/o or stomat/o, esophag/o, gastr/o, duoden/o, jejun/o, ile/o, col/o, rect/o.',
      'Hepat/o is liver, chol/e is bile, cholecyst/o is gallbladder, -lithiasis is having stones.',
      'Dysphagia is trouble swallowing. Dysphasia is trouble with language. One letter apart.',
      'Hematemesis is vomiting blood. Melena is black, tarry stool from digested blood.',
      'Esophago-gastro-duodeno-scopy (EGD): look into the esophagus, stomach and duodenum.',
    ],
    comic: { slug: 'food', pages: ['Twenty-seven letters?!', 'The food-route map', 'Slice the word into stops', '-scopy means looking inside', 'Now read colonoscopy'],
      fix: { 2: 'The duodenum is about twelve finger-widths long, not wide. That is about 25 cm (10 inches).' } },
    check: [
      ['An EGD looks at the:', 'esophagus, stomach and duodenum', ['colon only', 'liver and gallbladder', 'mouth and throat only'], 'The roots are in the order the scope travels.'],
      ['Cholelithiasis is:', 'gallstones', ['kidney stones', 'liver inflammation', 'a bile duct surgery'], 'Chol/e is bile, lith/o is stone, -iasis is a condition.'],
      ['Dysphagia is trouble:', 'swallowing', ['speaking', 'breathing', 'digesting fat'], '-phagia is eating or swallowing. These patients are at risk of aspiration.'],
      ['A sublingual tablet goes:', 'under the tongue', ['on the skin', 'inside the cheek', 'in the rectum'], 'Lingu/o is tongue.'],
      ['Hepatomegaly is:', 'an enlarged liver', ['an inflamed liver', 'an enlarged spleen', 'a liver tumor'], 'Hepat/o is liver and -megaly is enlargement.'],
    ],
  },
  {
    title: 'Urinary, fluid and electrolyte words', icon: '💧', goal: 'Trace a drop of urine and read the electrolytes.', groups: ['urinary'], units: ['urinary', 'fluids'],
    points: [
      'Follow the drop: glomerulus, tubules, renal pelvis (pyel/o), ureter, bladder (cyst/o), urethra.',
      'Ureter has two e\'s, and you have two of them. Urethra has one e, and you have one.',
      '-uria is urine: poly- a lot, olig- a little, an- none, dys- painful, noct- at night, hemat- bloody.',
      'Natr/o is sodium, kal/o is potassium, calc/o is calcium.',
      'Water follows salt. A cell swells in a hypotonic fluid and shrinks in a hypertonic one.',
    ],
    comic: { slug: 'urine', pages: ['Twenty-letter tongue twisters', 'Kidney, yarn ball and tubules', 'The kidney funnel and two ureters', 'One bladder, one urethra', 'The whole path'],
      fix: { 2: 'Each kidney has about one million nephrons, not millions.', 4: 'Cystitis means bladder inflammation. Infection is the most common cause, but not the only one.' } },
    check: [
      ['Which tube carries urine from a kidney to the bladder?', 'Ureter', ['Urethra', 'Uterus', 'Renal artery'], 'Two e\'s, two ureters.'],
      ['Pyelonephritis is an infection of the:', 'renal pelvis and kidney', ['bladder', 'urethra', 'prostate'], 'Pyel/o is renal pelvis and nephr/o is kidney. Expect fever and flank pain.'],
      ['Hyponatremia is:', 'low sodium in the blood', ['low potassium in the blood', 'low calcium in the blood', 'low nitrogen in the blood'], 'Natr/o is sodium (Na).'],
      ['Waking at night to urinate is:', 'nocturia', ['dysuria', 'oliguria', 'hematuria'], 'Noct/o is night.'],
      ['Cystoscopy looks inside the:', 'bladder', ['kidney', 'gallbladder', 'uterus'], 'On its own, cyst/o usually means urinary bladder. The gallbladder is cholecyst/o.'],
    ],
  },
  {
    title: 'Reproductive system and development words', icon: '🌱', goal: 'Handle two root words for the same organ.', groups: ['reproductive'], units: ['reproductive'],
    points: [
      'Latin often names the anatomy and Greek often names the disease or surgery: uterine but hysterectomy, ovarian but oophorectomy.',
      'Uterus has two Greek roots: hyster/o and metr/o (endometrium).',
      'Salping/o is the uterine tube, colp/o is the vagina, orchi/o is the testis.',
      'Mamm/o and mast/o are both breast: mammogram, mastectomy.',
      'Gravida is how many pregnancies. Para is how many births past 20 weeks. Twins count as one birth.',
    ],
    comic: { slug: 'repro', pages: ['Why does the chart speak another language?', 'Latin for anatomy, Greek for surgery', 'Endometrium and hysterectomy', 'Ovary and testis flip-cards', 'Two languages, one body'],
      fix: { 2: '"Latin for anatomy, Greek for disease" is a handy pattern, not a rule. Vaginitis uses the Latin root for a disease, and endometrium uses the Greek one for normal anatomy.' } },
    check: [
      ['A hysterectomy removes the:', 'uterus', ['ovary', 'breast', 'uterine tube'], 'Hyster/o is uterus. Removing an ovary is oophorectomy.'],
      ['Endometriosis is uterine-type lining growing:', 'outside the uterus', ['inside a vein', 'too thin', 'only during pregnancy'], 'Endo- is within and metr/o is uterus, but in this disease the tissue is in the wrong place.'],
      ['Orchitis is inflammation of the:', 'testis', ['ovary', 'prostate', 'breast'], 'Orchi/o is testis.'],
      ['Amenorrhea is:', 'no menstrual periods', ['painful periods', 'heavy periods', 'milk production'], 'A- is without, men/o is month, -rrhea is flow.'],
      ['A patient is gravida 3, para 2. They have:', 'been pregnant 3 times with 2 births past 20 weeks', ['3 children and 2 grandchildren', 'had 5 pregnancies', 'given birth 3 times'], 'Gravida is pregnancies, including a current one. Para is births past 20 weeks.'],
    ],
  },
  {
    title: 'Plurals, look-alikes and traps', icon: '🪤', goal: 'Stop losing easy points to one wrong letter.',
    points: [
      '-a to -ae (vertebrae), -us to -i (bronchi), -um to -a (atria), -on to -a (ganglia).',
      '-is to -es (diagnoses), -ix or -ex to -ices (cortices), -nx to -nges (phalanges).',
      'Bacteria, data and criteria are already plural. One of them is a bacterium.',
      'Not every -us word follows the rule: viruses, sinuses, fetuses, and plexuses.',
      'Ileum has an e, like eat. Ilium has an i, like hip.',
    ],
    comic: { slug: 'plurals', pages: ['Minus three points', 'Swap the ending', 'Bacteria is already plural', '-is, -ix, -nx and -ma', 'Fixed every one'], fix: {} },
    check: [
      ['What is the plural of vertebra?', 'vertebrae', ['vertebras', 'vertebri', 'vertebrum'], '-a becomes -ae.'],
      ['What is the singular of bacteria?', 'bacterium', ['bacterias', 'bacterius', 'bacteria'], '-um becomes -a, so bacteria is already plural.'],
      ['The ileum is part of the:', 'small intestine', ['hip bone', 'large intestine', 'ear'], 'Ileum with an e, like eat. The ilium is the hip bone.'],
      ['A patient lying face down is:', 'prostrate', ['prostate', 'supine', 'proximal'], 'The prostate is a gland. In nursing notes you will usually see "prone" for face down.'],
      ['What is the plural of diagnosis?', 'diagnoses', ['diagnosises', 'diagnosa', 'diagnosi'], '-is becomes -es.'],
    ],
  },
];

// One podcast per lesson, in lesson order. Chapters are [seconds, topic].
const AUDIO = [
  { minutes: 22, chapters: [[0, 'Why "artery" means air pipe'], [95, 'The four building blocks'], [245, 'The combining vowel, a word lubricant'], [334, 'When to keep the O and when to drop it'], [409, 'Why medical spelling looks so odd'], [492, 'Suffix, prefix, middle'], [599, 'Practice words'], [757, 'When the literal meaning misleads'], [896, 'The color code'], [1004, 'Look-alikes and plurals'], [1214, 'Wrap-up']],
    fix: ['At 7:39, the double r in hemorrhage does not come from two pieces meeting. It belongs to the suffix itself: hem + o + rrhage.'] },
  { minutes: 18, chapters: [[0, 'A mistake hiding in "artery"'], [86, 'A word is a train'], [284, 'Rule 1: drop the O before a vowel'], [379, 'Rule 2: keep the O between roots'], [531, 'Read it back to front'], [621, 'Practice words'], [735, 'Clues, not contracts'], [889, 'Why this is worth learning']],
    fix: [] },
  { minutes: 24, chapters: [[0, 'Why one vowel matters'], [113, 'Learn them in opposite pairs'], [151, 'Away and toward: ab, ad, circum'], [308, 'Inside and outside: endo, exo, intra, extra'], [450, 'Between: inter'], [603, 'Below and above: hypo, hyper, sub, supra, epi'], [866, 'Around, beside, behind: peri, para, retro'], [995, 'Across and through: trans, dia'], [1123, 'Before and after: ante, pre, post'], [1286, 'Quick self-quiz']],
    fix: ['The rule that endo means action and intra means location (about 8:50) is only a loose habit. The endocardium is a layer, not an action. Both prefixes simply mean inside.'] },
  { minutes: 23, chapters: [[0, 'The cheat code'], [112, 'Counting: mono, bi, tri, quadri, tetra'], [265, 'Many and half: poly, hemi, semi'], [334, 'Size: micro, macro, mega'], [420, 'Few, all, none: olig, pan, a, an'], [582, 'Speed: brady, tachy'], [658, 'Good and bad: eu, dys'], [740, 'Too low, too high: hypo, hyper'], [838, 'Balance: iso, homeo, neo, auto, anti'], [937, 'Colors: erythr, leuk, cyan, melan, poli, xanth'], [1148, 'Decode the big words']],
    fix: ['At 10:35, a racing heart does not pump "empty air". Its chambers just have less time to fill, so each beat moves less blood.', 'At 17:24, low-oxygen blood is dark red, not blue. The skin only looks blue because of how light passes through it.'] },
  { minutes: 23, chapters: [[0, 'Read the last chapter first'], [120, '-itis or -algia: fire or alarm?'], [288, '-osis, -iasis, -pathy'], [402, 'Blood conditions: -emia'], [475, 'Too few, too many: -penia, -cytosis'], [607, 'Size: -megaly, -trophy, -plasia'], [732, 'Soft, hard, narrow: -malacia, -sclerosis, -stenosis'], [806, 'Drooping and stretching: -ptosis, -ectasis'], [900, 'The double r family'], [990, '-cele, -lysis, -plegia, -paresis'], [1063, '-oma: is it always cancer?'], [1140, 'Decode five big words']],
    fix: ['At 18:29, the hosts say the prefix tells you what an -oma is made of. It is the root: lip (fat) in lipoma, hemat (blood) in hematoma.'] },
  { minutes: 24, chapters: [[0, 'What is the surgeon planning?'], [120, '-ectomy, -otomy, -ostomy'], [353, 'Repairs: -plasty, -pexy, -rrhaphy, -desis'], [582, '-tripsy: crushing stones'], [667, 'Looking and measuring: -scopy, -metry'], [765, '-graph, -gram, -graphy'], [886, 'Fluid and tissue samples'], [983, 'Specialists: -logist, -iatrist, -ist'], [1064, 'Pertaining to, and little ones']],
    fix: ['At 4:22, the hosts call every -ostomy permanent. Many are temporary. A colostomy or tracheostomy can often be closed later.'] },
  { minutes: 26, chapters: [[0, 'From brick wall to window'], [95, 'Cells: cyt, plasm, some'], [211, 'Chromosomes: colored bodies'], [273, 'The nucleus: nucle and kary'], [352, 'Mitochondria: thread granules'], [411, 'Eating and drinking: phag, pin, endo, exo'], [494, 'Water loving, water fearing'], [546, 'Isotonic, hypotonic, hypertonic'], [647, 'Tissue shapes and layers'], [835, 'Epithelium and its odd origin'], [913, 'Fat, fibers, blast, chondr'], [1008, 'Skin layers'], [1205, 'Melanin, oil, hair and nails'], [1329, 'The sweat and water trap'], [1380, 'Wrap-up']],
    fix: [] },
  { minutes: 23, chapters: [[0, 'Your pinky toe and a Roman army'], [99, 'Bone cells: blasts build, clasts cut'], [224, 'Long bones: diaphysis, epiphysis'], [273, 'Hard and spongy bone'], [373, 'Bones named after everyday things'], [503, 'Ilium or ileum? Bone landmarks'], [558, 'Curves of the spine'], [605, 'Joints, ligaments, tendons'], [766, 'How joints move'], [872, 'Muscle roots: my, sarc, fasci'], [1020, 'Seven clues in a muscle name'], [1191, 'Read a muscle like a map']],
    fix: [] },
  { minutes: 17, chapters: [[0, 'The tough mother'], [127, 'Neurons and glial cells'], [226, 'Dendrites, axons, ganglia'], [276, 'Myelin, and its other meaning'], [373, 'Parts of the brain'], [490, 'The meninges'], [557, 'Afferent, efferent, autonomic'], [646, 'When signals fail'], [745, 'The ear'], [792, 'The eye'], [879, 'Putting it together']],
    fix: [] },
  { minutes: 25, chapters: [[0, 'The mucus factory mistake'], [130, 'Endocrine and exocrine glands'], [318, 'What hormone means'], [363, 'Glands named by place and shape'], [500, 'Pancreas: all flesh'], [555, 'Pituitary and hypophysis'], [641, 'Tropic hormones: TSH and ACTH'], [761, 'Adrenaline or epinephrine?'], [816, 'Insulin, glucagon, aldosterone and more'], [981, 'Too much, too little'], [1077, 'The two diabetes words'], [1242, 'The three polys'], [1304, 'Diseases named after people']],
    fix: ['At 18:58, the kidneys do filter the extra sugar. They just cannot take it all back, so the leftover sugar stays in the urine.', 'Diabetes insipidus is now often called AVP deficiency or AVP resistance (AVP is another name for ADH). You may see either name.'] },
  { minutes: 27, chapters: [[0, 'Reading your blood report'], [96, 'Color, cell, amount'], [142, 'Blood roots: hem, hemat, -emia'], [287, 'Red cells and hemoglobin'], [420, 'White cells'], [655, 'Monocytes and macrophages'], [726, 'Platelets and clotting'], [877, 'Thrombus or embolus?'], [955, 'Shapes and counts'], [1118, 'The lymph system'], [1227, 'Spleen and thymus'], [1274, 'Antigens and antibodies'], [1312, 'Fever and the immune fight']],
    fix: ['At 13:34, anticoagulants such as heparin and warfarin do not stop platelets from clumping. They block the clotting proteins that make fibrin. Aspirin is the kind that stops platelets clumping.', 'At 18:19, hemophilia usually means one clotting factor is low or missing, so clots form slowly and poorly. It is not a lack of every clotting protein.'] },
  { minutes: 22, chapters: [[0, 'A pump and a set of pipes'], [120, 'Heart walls: epi, myo, endo, peri'], [240, 'Atria and ventricles'], [350, 'Valves: tricuspid, bicuspid, mitral'], [513, 'Systole and diastole'], [577, 'The spark: SA node and AV node'], [667, 'Arteries, veins, capillaries'], [780, 'Vessel coats and the lumen'], [842, 'Coronary arteries: the crown'], [893, 'Clogged pipes: from plaque to heart attack'], [1050, 'Rhythm trouble, aneurysm, edema'], [1122, 'Tools, and why EKG has a K'], [1187, 'Wrap-up']],
    fix: ['At 19:21, the K in EKG comes from the German spelling, Elektrokardiogramm. The machine itself was developed by Willem Einthoven, who was Dutch.'] },
  { minutes: 25, chapters: [[0, 'Follow one breath'], [110, 'Nose and sinuses'], [231, 'Throat, voice box and epiglottis'], [331, 'Windpipe'], [360, 'The upside-down tree: bronchi'], [458, 'Alveoli and surfactant'], [574, 'Lungs, chest and pleura'], [680, 'Diaphragm, and the word for mind'], [781, 'Compliance, ventilation, respiration'], [855, 'Breathing patterns: the -pnea words'], [995, 'Oxygen: hypoxia or hypoxemia?'], [1110, 'Carbon dioxide: capn'], [1181, 'Diseases decoded'], [1334, 'Procedures']],
    fix: [] },
  { minutes: 22, chapters: [[0, 'A map of the gut'], [101, 'Mouth or stomach? stomat and gastr'], [168, 'Tongue and saliva'], [241, 'Esophagus and GERD'], [285, 'Stomach and its gatekeeper'], [360, 'Small intestine: duoden, jejun, ile'], [450, 'Large intestine: cec, col, sigmoid'], [511, 'Liver, pancreas and bile'], [647, 'Abdomen, peritoneum, peristalsis'], [755, 'Enzymes and sugars: -ase, -ose'], [836, 'When digestion goes wrong'], [960, 'Cirrhosis, ascites, diverticula'], [1087, 'Decode the big words']],
    fix: ['At 10:13, a gallstone sitting in the gallbladder is often painless. Most people with gallstones never feel them until one moves or blocks a duct.', 'At 15:50, bright red blood usually means a bleed low in the gut, but not always. A fast, heavy bleed in the stomach can also come out red, and that is an emergency.', 'At 16:12, most cirrhosis does not destroy the bile ducts. Bilirubin builds up because scarred, damaged liver cells cannot process it well.'] },
  { minutes: 23, chapters: [[0, 'Your decoder ring'], [119, 'Kidney: nephr and ren'], [154, 'Glomerulus: the ball of yarn'], [256, 'Tubules and the loop of Henle'], [324, 'Ureter, bladder, urethra'], [424, 'Stones'], [470, 'Reading the -uria words'], [670, 'When waste backs up: azotemia, uremia'], [720, 'Water and tonicity'], [874, 'Electrolytes'], [1020, 'Acids and bases'], [1218, 'Putting it together']],
    fix: ['At 19:43, the hosts overdo it. A blood pH of 7.30 is a real problem, but proteins do not melt. They work less well, and very low pH (under about 7.2) is where it gets dangerous fast.'] },
  { minutes: 21, chapters: [[0, 'One organ, two names'], [142, 'Uterus: uter, hyster, metr'], [258, 'Tubes: salping'], [317, 'The neck trap: cervic'], [369, 'Prostate or prostrate?'], [455, 'Testes: orchid, didym'], [531, 'Seeds and eggs: sperm, ov, oo'], [584, 'The monthly words: men'], [631, 'The follicle'], [668, 'Corpus luteum and progesterone'], [790, 'Zygote to embryo to fetus'], [885, 'Gravida, para, natal, partum'], [929, 'Amnion, placenta, teratogen'], [1054, 'Decode the big words']],
    fix: ['At 1:36, Latin for anatomy and Greek for disease is a handy habit, not a rule. Vaginitis and cervicitis are disease words with Latin roots.'] },
  { minutes: 23, chapters: [[0, 'One wrong letter'], [140, 'Why Greek and Latin?'], [260, 'Plural rules'], [350, 'Words that are already plural'], [422, 'Ileum or ilium?'], [568, 'Ureter, perineal, prostate'], [638, '-ectomy, -otomy, -ostomy'], [675, 'Opposites: hypo, hyper, inter, intra'], [790, 'Abduction and adduction'], [857, 'Chameleon roots'], [1033, 'Silent letters and hard spellings'], [1133, 'Sound-alikes in your notes']],
    fix: ['At 11:00, not every -ostomy is permanent. Many are closed again later.'] },
].map((a, n) => ({ src: `audio/wordparts/lesson-${String(n).padStart(2, '0')}.m4a`, ...a }));

const DRILLABLE = WORDS.filter((w) => w.forms.filter(Boolean).length >= 2);

export const WORD_LESSONS = RAW.map((l, n) => {
  const parts = formsForLesson(n).map((f) => partByForm[f]).filter(Boolean);
  const forms = new Set(parts.map((p) => p.form));
  return {
    n, key: `wordparts/lesson-${n}`, units: [], ...l,
    comic: { ...l.comic, pages: l.comic.pages.map((title, i) => ({ n: i + 1, title, src: `img/wordparts/lessons/${l.comic.slug}-${i + 1}.webp`, fix: l.comic.fix[i + 1] || '' })) },
    audio: AUDIO[n],
    parts,
    words: DRILLABLE.filter((w) => w.forms.some((f) => forms.has(f))),
    slides: SLIDES.filter((s) => s.lesson === n),
  };
});
export const lessonsForUnit = (unitId) => WORD_LESSONS.filter((l) => l.units.includes(unitId));
