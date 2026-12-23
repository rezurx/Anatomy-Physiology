// The Word Map: John's NotebookLM mind map of the 17 word lessons, rebuilt as data so every
// branch can open and every word part can be tapped. Leaves are [forms, meaning]; `forms` that exist
// in PARTS (content/wordparts.js) link to their flashcard, examples and lesson. Leaves without forms
// ([null, text]) are rules or facts. `lesson` is the word lesson that teaches the branch.

export const WORD_MAP = {
  title: 'Medical word building',
  children: [
    { title: 'The decoding toolkit', icon: '🧰', children: [
      { title: 'Four kinds of word parts', lesson: 0, items: [
        [null, 'Prefix: the engine at the front. It changes the meaning (where, how much, how fast).'],
        [null, 'Root: the cargo in the middle. Usually a body part or substance.'],
        [null, 'Combining vowel: the coupling, usually "o", that joins the parts.'],
        [null, 'Suffix: the caboose at the end. It tells you what kind of word this is.'],
      ] },
      { title: 'Combining vowel rules', lesson: 0, items: [
        [null, 'Drop the "o" before a suffix that starts with a vowel: gastr + itis = gastritis.'],
        [null, 'Keep the "o" before a suffix that starts with a consonant: gastr + o + scopy = gastroscopy.'],
        [null, 'Keep the "o" between two roots, even before a vowel: gastr + o + enter + o + logy.'],
      ] },
      { title: 'Four-step decoding method', lesson: 1, items: [
        [null, 'Step 1: read the suffix first. What category of word is it?'],
        [null, 'Step 2: check the front for a prefix. Where, how much, or how fast?'],
        [null, 'Step 3: find the root in the middle. Which body part?'],
        [null, 'Step 4: say it in that order: suffix, prefix, root.'],
      ] },
    ] },
    { title: 'Prefixes', icon: '⬅️', children: [
      { title: 'Position and direction', lesson: 2, items: [
        [['ab-'], 'away from'], [['ad-'], 'toward'], [['endo-', 'intra-'], 'within, inside'],
        [['exo-', 'ecto-', 'extra-'], 'outside'], [['inter-'], 'between'], [['hypo-', 'sub-', 'infra-'], 'below, under'],
        [['hyper-', 'supra-', 'super-'], 'above, beyond'], [['ante-', 'pre-', 'pro-'], 'before, in front of'],
        [['post-'], 'after, behind'], [['epi-'], 'upon, on top of'], [['peri-', 'circum-'], 'around'],
        [['para-'], 'beside, near, abnormal'], [['trans-'], 'across, through'], [['retro-'], 'behind, backward'],
        [['dia-'], 'through, complete'], [['meta-'], 'after, beyond, change'],
      ] },
      { title: 'Amount, size and number', lesson: 3, items: [
        [['mono-', 'uni-'], 'one'], [['bi-', 'di-'], 'two'], [['tri-'], 'three'], [['quadri-', 'tetra-'], 'four'],
        [['multi-', 'poly-'], 'many'], [['hemi-', 'semi-'], 'half'], [['micro-'], 'small'], [['macro-', 'mega-'], 'large'],
        [['olig-'], 'few, scanty'], [['pan-'], 'all'], [['a-', 'an-'], 'without, not'],
      ] },
      { title: 'Speed, quality and normality', lesson: 3, items: [
        [['brady-'], 'slow'], [['tachy-'], 'fast'], [['dys-'], 'bad, painful, difficult'], [['eu-'], 'good, normal'],
        [['mal-'], 'bad'], [['neo-'], 'new'], [['homeo-'], 'same, steady'], [['iso-'], 'equal'],
        [['anti-', 'contra-'], 'against'], [['auto-'], 'self'], [['syn-', 'sym-'], 'together'],
      ] },
      { title: 'Colors', lesson: 3, items: [
        [['erythr/o'], 'red'], [['leuk/o'], 'white'], [['cyano-'], 'blue'], [['melan/o'], 'black, dark'],
        [['xantho-'], 'yellow'], [['chlor/o'], 'green'], [['poli/o'], 'gray'],
        [null, 'Jaund- means yellow (from French). Jaundice is yellow skin and eyes.'],
        [null, 'Cirrh- means tawny orange. Cirrhosis was named for the color of the scarred liver.'],
      ] },
    ] },
    { title: 'Suffixes', icon: '➡️', children: [
      { title: 'Conditions and symptoms', lesson: 4, items: [
        [['-itis'], 'inflammation'], [['-osis'], 'abnormal condition, increase'], [['-iasis'], 'condition, often from stones or parasites'],
        [['-algia', '-dynia'], 'pain'], [['-emia'], 'blood condition'], [['-penia'], 'deficiency, too few'],
        [['-megaly'], 'enlargement'], [['-malacia'], 'softening'], [['-sclerosis'], 'hardening'], [['-stenosis'], 'narrowing'],
        [['-rrhea'], 'flow, discharge'], [['-rrhage', '-rrhagia'], 'bursting forth of blood'], [['-plegia', '-paresis'], 'paralysis; weakness'],
        [['-pathy'], 'disease'], [['-oma'], 'tumor, mass'], [['-ptosis'], 'drooping'], [['-cele'], 'hernia, bulging'],
        [['-lysis'], 'breakdown, loosening'], [['-trophy'], 'growth, nourishment'], [['-plasia'], 'formation of cells'],
        [['-edema'], 'swelling'], [['-spasm'], 'sudden involuntary contraction'], [['-uria'], 'urine condition'], [['-ia', '-ism'], 'condition'],
      ] },
      { title: 'Procedures and tests', lesson: 5, items: [
        [['-ectomy'], 'surgical removal (cut out)'], [['-otomy'], 'cutting into (incision)'], [['-ostomy'], 'making a new opening'],
        [['-plasty'], 'surgical repair'], [['-centesis'], 'puncture to remove fluid'], [['-scopy', '-scope'], 'looking with an instrument; the instrument'],
        [['-gram'], 'record, picture'], [['-graph'], 'recording instrument'], [['-graphy'], 'process of recording'], [['-metry', '-meter'], 'measuring; the measuring device'],
      ] },
      { title: 'People, studies and descriptions', lesson: 5, items: [
        [['-logy'], 'study of'], [['-logist'], 'specialist'], [['-iatry'], 'medical treatment'],
        [['-al', '-ac', '-ar', '-ary', '-ic', '-ous', '-eal'], 'pertaining to'], [['-cyte'], 'cell'], [['-blast'], 'immature or building cell'],
        [['-clast'], 'breaking cell'], [['-phage', '-phagia'], 'eater; eating, swallowing'], [['-stasis'], 'stopping, standing still'],
        [['-poiesis', '-genesis'], 'making, formation'], [['-ole', '-ule'], 'small'], [['-ase'], 'enzyme'], [['-toxic'], 'poisonous'],
      ] },
    ] },
    { title: 'Body systems', icon: '🫀', children: [
      { title: 'Cells, tissues and skin', lesson: 6, items: [
        [['cyt/o'], 'cell'], [['nucle/o', 'kary/o'], 'nucleus'], [['hist/o'], 'tissue'], [['chondr/o'], 'cartilage'], [['aden/o'], 'gland'],
        [['lip/o', 'adip/o'], 'fat'], [['glyc/o', 'gluc/o'], 'sugar'], [['hydr/o'], 'water'], [['squam/o'], 'scale, flat cell'], [['phag/o'], 'eat, swallow'],
        [['derm/o', 'dermat/o', 'cutane/o'], 'skin'], [['kerat/o'], 'hard, horny tissue (or cornea)'], [['onych/o', 'ungu/o'], 'nail'],
        [['trich/o', 'pil/o'], 'hair'], [['seb/o'], 'oil'], [['hidr/o', 'sudor/i'], 'sweat'], [['myc/o'], 'fungus'],
      ] },
      { title: 'Roots that show up everywhere', lesson: 6, items: [
        [['path/o'], 'disease'], [['carcin/o'], 'cancer'], [['onc/o'], 'tumor'], [['py/o'], 'pus'], [['gen/o'], 'producing, origin'], [['ped/o'], 'child'],
        [['fibr/o'], 'fiber'], [['mit/o'], 'thread'], [['chrom/o'], 'color'], [['therm/o'], 'heat'], [['electr/o'], 'electricity'],
      ] },
      { title: 'Skeleton and joints', lesson: 7, items: [
        [['oste/o'], 'bone'], [['myel/o'], 'bone marrow or spinal cord'], [['arthr/o', 'articul/o'], 'joint'], [['cost/o'], 'rib'],
        [['crani/o'], 'skull'], [['vertebr/o', 'spondyl/o'], 'vertebra'], [['stern/o'], 'breastbone'], [['clavicul/o'], 'collarbone'],
        [['carp/o'], 'wrist'], [['tars/o'], 'ankle'], [['phalang/o'], 'finger and toe bones'], [['tendin/o'], 'tendon'], [['burs/o'], 'fluid sac by a joint'],
        [['kyph/o'], 'hump (upper spine)'], [['lord/o'], 'swayback (lower spine)'], [['scoli/o'], 'crooked (sideways curve)'],
      ] },
      { title: 'Muscles', lesson: 7, items: [
        [['my/o', 'muscul/o'], 'muscle'], [['sarc/o'], 'flesh'], [['fasci/o'], 'fascia, the wrapping around muscle'], [['kinesi/o'], 'movement'],
        [['ton/o'], 'tension, tone'], [['brachi/o'], 'arm'], [['femor/o'], 'thigh'],
        [null, 'Muscle names give clues: number of heads, size, shape, fiber direction, location and action.'],
      ] },
      { title: 'Nervous system and senses', lesson: 8, items: [
        [['neur/o'], 'nerve'], [['encephal/o'], 'brain'], [['cerebr/o'], 'cerebrum'], [['cephal/o'], 'head'], [['mening/o'], 'meninges, the wrappings of the brain and cord'],
        [['gli/o'], 'glue; support cells'], [['dendr/o'], 'tree, branching'], [['esthesi/o'], 'sensation'], [['phas/o'], 'speech'], [['psych/o'], 'mind'],
        [['ophthalm/o', 'ocul/o'], 'eye'], [['opt/o'], 'vision'], [['blephar/o'], 'eyelid'], [['retin/o'], 'retina'],
        [['ot/o', 'aur/i'], 'ear'], [['tympan/o', 'myring/o'], 'eardrum'],
      ] },
      { title: 'Endocrine system', lesson: 9, items: [
        [['-crine', 'crin/o'], 'secrete'], [['thyr/o'], 'thyroid (shield)'], [['hypophys/o'], 'pituitary'], [['adren/o'], 'adrenal gland'],
        [['cortic/o'], 'cortex, outer layer'], [['pancreat/o'], 'pancreas'], [['gonad/o'], 'sex glands'], [['acr/o'], 'extremities, tip'],
        [['-tropin'], 'acting on a target gland'], [['-dipsia'], 'thirst'],
      ] },
      { title: 'Blood and immunity', lesson: 10, items: [
        [['hem/o', 'hemat/o', 'sanguin/o'], 'blood'], [['thromb/o'], 'clot (or platelet)'], [['embol/o'], 'traveling clot or mass'], [['coagul/o'], 'clotting'],
        [['eosin/o', 'bas/o', 'neutr/o'], 'which dye the white cell loves'], [['phil/o'], 'loving'],
        [['lymph/o'], 'lymph fluid'], [['immun/o'], 'protection'], [['splen/o'], 'spleen'], [['thym/o'], 'thymus'],
      ] },
      { title: 'Heart and blood vessels', lesson: 11, items: [
        [['cardi/o'], 'heart'], [['coron/o'], 'crown; the arteries that circle the heart'], [['angi/o', 'vas/o', 'vascul/o'], 'vessel'], [['arteri/o'], 'artery'],
        [['ven/o', 'phleb/o'], 'vein'], [['aort/o'], 'aorta'], [['valvul/o'], 'valve'], [['ather/o'], 'fatty paste'], [['sphygm/o'], 'pulse'], [['steth/o'], 'chest'], [['ech/o'], 'sound, echo'],
        [null, 'Systole is contraction. Diastole is relaxation and filling.'],
      ] },
      { title: 'Respiratory system', lesson: 12, items: [
        [['rhin/o', 'nas/o'], 'nose'], [['pharyng/o'], 'throat'], [['laryng/o'], 'voice box'], [['trache/o'], 'windpipe'], [['bronch/o'], 'bronchus'],
        [['alveol/o'], 'air sac'], [['pneum/o', 'pneumon/o', 'pulmon/o'], 'lung or air'], [['pleur/o'], 'pleura, the lung covering'], [['thorac/o'], 'chest'],
        [['-pnea', 'spir/o'], 'breathing'], [['orth/o'], 'straight, upright'], [['ox/o'], 'oxygen'], [['capn/o'], 'carbon dioxide'],
      ] },
      { title: 'Digestive system', lesson: 13, items: [
        [['or/o', 'stomat/o'], 'mouth'], [['gloss/o', 'lingu/o'], 'tongue'], [['dent/o', 'odont/o'], 'tooth'], [['esophag/o'], 'esophagus'], [['gastr/o'], 'stomach'],
        [['enter/o'], 'intestine, usually the small one'], [['duoden/o'], 'duodenum'], [['ile/o'], 'ileum'], [['col/o'], 'colon'], [['proct/o', 'rect/o'], 'rectum'],
        [['hepat/o'], 'liver'], [['chol/e'], 'bile'], [['lith/o', '-lith'], 'stone'], [['lapar/o', 'celi/o'], 'abdomen'], [['-emesis'], 'vomiting'], [['pepsi/o'], 'digestion'],
      ] },
      { title: 'Urinary system and fluids', lesson: 14, items: [
        [['nephr/o', 'ren/o'], 'kidney'], [['pyel/o'], 'renal pelvis, the kidney funnel'], [['glomerul/o'], 'glomerulus, the filter'], [['ur/o'], 'urine'],
        [['ureter/o'], 'ureter (two, kidney to bladder)'], [['urethr/o'], 'urethra (one, bladder to outside)'], [['cyst/o', 'vesic/o'], 'bladder'], [['noct/o'], 'night'],
        [['natr/o'], 'sodium'], [['kal/o'], 'potassium'], [['calc/o'], 'calcium'], [['azot/o'], 'nitrogen'],
        [null, 'Acidosis: too much acid in the body. Alkalosis: too much base.'],
      ] },
      { title: 'Reproductive system', lesson: 15, items: [
        [['gynec/o'], 'woman'], [['hyster/o', 'metr/o'], 'uterus'], [['oophor/o'], 'ovary'], [['salping/o'], 'uterine tube'], [['colp/o'], 'vagina'],
        [['mamm/o', 'mast/o'], 'breast'], [['lact/o'], 'milk'], [['men/o'], 'month, menstruation'], [['orchi/o'], 'testis'], [['spermat/o'], 'sperm'], [['prostat/o'], 'prostate'],
        [['o/o'], 'egg'], [['nat/o'], 'birth'],
        [null, 'Gravida counts pregnancies. Para counts births past 20 weeks.'],
      ] },
    ] },
    { title: 'Plurals, look-alikes and traps', icon: '🪤', children: [
      { title: 'Greek and Latin plural rules', lesson: 16, items: [
        [null, '-a becomes -ae: vertebra, vertebrae'], [null, '-us becomes -i: bronchus, bronchi'], [null, '-um becomes -a: atrium, atria'],
        [null, '-is becomes -es: diagnosis, diagnoses'], [null, '-ix or -ex becomes -ices: appendix, appendices'], [null, '-on becomes -a: ganglion, ganglia'],
        [null, '-nx becomes -nges: phalanx, phalanges'], [null, '-ma becomes -mata: carcinoma, carcinomata (carcinomas is fine too)'],
      ] },
      { title: 'Common look-alikes and traps', lesson: 16, items: [
        [null, 'Ileum (small intestine) vs ilium (hip bone)'], [null, 'Ureter (two tubes) vs urethra (one tube)'],
        [null, '-ectomy (cut out) vs -otomy (cut into) vs -ostomy (new opening)'], [null, 'Hypo- (too little) vs hyper- (too much)'],
        [null, 'Inter- (between) vs intra- (within)'], [null, 'Prostate (gland) vs prostrate (lying face down)'],
        [null, '-tropin (acting on) vs -trophy (growth)'], [null, 'Hidr/o (sweat) vs hydr/o (water)'],
      ] },
    ] },
  ],
};

export const mapBranches = () => WORD_MAP.children.flatMap((b) => b.children);
export const formsForLesson = (n) => [...new Set(mapBranches().filter((c) => c.lesson === n).flatMap((c) => c.items).flatMap(([f]) => f || []))];
