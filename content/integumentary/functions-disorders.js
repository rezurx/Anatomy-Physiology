export default {
  id: 'functions-disorders',
  title: 'Skin Functions, Burns, Cancer and Pressure Injuries',
  summary: 'What the skin does for the body, and the skin problems nurses manage most.',
  objectives: [
    'Describe the protective, thermoregulatory, sensory, metabolic and excretory functions of skin.',
    'Explain how skin helps regulate body temperature.',
    'Describe vitamin D synthesis in the skin.',
    'Classify burns by depth and estimate burn size with the rule of nines.',
    'Compare basal cell carcinoma, squamous cell carcinoma and melanoma, and apply the ABCDE rule.',
    'Describe the stages and prevention of pressure injuries.',
  ],
  sections: [
    {
      id: 'skin-functions',
      title: 'What the skin does',
      levels: [
        `<p>Your skin has lots of jobs:</p>
<ul>
<li>It is a <b>shield</b> that keeps out germs, dirt and sunlight.</li>
<li>It is a <b>raincoat</b> that keeps water inside you so you do not dry out.</li>
<li>It is a <b>thermostat</b>: it helps you cool off by sweating and keeps heat in when you are cold.</li>
<li>It <b>feels</b> things: soft, hot, cold, or ouch!</li>
<li>When sunshine touches it, it makes <b>vitamin D</b>, which helps make strong bones.</li>
</ul>`,
        `<p>Functions of the integumentary system:</p>
<ul>
<li><b>Protection:</b> a physical barrier against germs, chemicals and injury; melanin blocks UV; the acidic surface (acid mantle) slows bacterial growth; immune cells catch invaders.</li>
<li><b>Prevents water loss:</b> keratin and lipids waterproof the skin.</li>
<li><b>Body temperature regulation:</b> sweating and changes in blood flow to the skin.</li>
<li><b>Sensation:</b> receptors for touch, pressure, pain and temperature.</li>
<li><b>Vitamin D production:</b> UV light converts a cholesterol-based molecule in skin into vitamin D, needed to absorb calcium.</li>
<li><b>Excretion:</b> small amounts of waste (urea, salts) leave in sweat.</li>
</ul>
<p><b>Temperature control:</b> when hot, blood vessels in the skin widen (vasodilation) to release heat and you sweat. When cold, skin vessels narrow (vasoconstriction) to keep heat in the core, and you shiver.</p>`,
        `<p><b>Functions</b>:</p>
<ol>
<li><b>Protection</b>: chemical barriers (low pH acid mantle about pH 4 to 6, sebum, antimicrobial peptides such as dermcidin and defensins, melanin), physical barriers (keratinized cells, lamellar lipids, tight junctions) and biological barriers (dendritic cells, macrophages, DNA as a UV absorber).</li>
<li><b>Thermoregulation</b> (negative feedback via the hypothalamus): heat loss by <b>dermal vasodilation</b> (radiation, conduction, convection) and <b>evaporation of sweat</b>; heat conservation by <b>vasoconstriction</b> and reduced sweating. Insensible perspiration loses about 500 mL/day.</li>
<li><b>Cutaneous sensation</b>: exteroceptors for touch, pressure, vibration, temperature and pain.</li>
<li><b>Metabolic functions</b>: <b>vitamin D synthesis</b>. UVB converts 7-dehydrocholesterol in the epidermis to cholecalciferol (vitamin D3), which is hydroxylated in the <b>liver</b> (to calcidiol, 25(OH)D) and then the <b>kidneys</b> (to calcitriol, 1,25(OH)<sub>2</sub>D, the active form). Calcitriol increases intestinal calcium absorption.</li>
<li><b>Blood reservoir</b>: dermal vessels hold about 5% of blood volume, which can be diverted to muscles or vital organs by vasoconstriction.</li>
<li><b>Excretion</b> of nitrogenous wastes and salts in sweat.</li>
</ol>`,
        `<ul>
<li><b>Vitamin D deficiency</b> is common in people with limited sun exposure, darker skin at high latitudes, obesity, older adults, and kidney or liver disease. It causes rickets in children and osteomalacia in adults. In chronic kidney disease, the kidneys cannot activate vitamin D, so patients may need calcitriol itself.</li>
<li><b>Thermoregulation in vulnerable groups:</b> newborns (large surface area, little fat) and older adults (reduced sweating, vasoconstriction and shivering) are at risk for both hypothermia and heat illness.</li>
<li><b>Peripheral vasoconstriction</b> in shock or hypothermia makes skin cool, pale and mottled; this shunts blood to vital organs, so cold extremities are an important assessment finding.</li>
<li><b>Fever management:</b> antipyretics lower the hypothalamic set point. External cooling (ice packs) without lowering the set point can trigger shivering, which raises heat production. Avoid alcohol baths.</li>
<li><b>Skin as a portal:</b> any break (IV, incision, drain, pressure injury) bypasses the barrier. Hand hygiene and aseptic technique protect it.</li>
</ul>`,
        `<p>Cutaneous thermoregulation relies on a sympathetic noradrenergic vasoconstrictor system and a separate active vasodilator system (cholinergic nerves co-releasing vasoactive intestinal peptide and NO-dependent mechanisms), responsible for up to 90% of cutaneous vasodilation during heat stress; skin blood flow can rise from about 250 mL/min to 6 to 8 L/min, placing large demands on cardiac output in heat. Arteriovenous anastomoses in glabrous skin (palms, soles, face) serve as rapid heat exchangers, used in palm-cooling devices for athletes. Thermal sensing uses TRP channels: TRPV1 (above about 43 °C and capsaicin), TRPM8 (cool and menthol), TRPA1 (noxious cold and irritants), and TRPM3; Julius and Patapoutian shared the 2021 Nobel for temperature and touch receptors.</p>
<p>Cutaneous vitamin D3 synthesis is self-limiting: prolonged UVB converts previtamin D3 and vitamin D3 to inactive photoproducts (lumisterol, tachysterol, suprasterols), so sunburn does not produce toxicity. Production falls with age (less 7-DHC), melanin (more UVB required) and latitude (little UVB above about 37° in winter). Large RCTs (VITAL, D-Health) found vitamin D supplementation in replete populations did not reduce cancer incidence, cardiovascular events or fractures, while D-Health and VITAL secondary analyses suggested modest reductions in cancer mortality and autoimmune disease, a nuanced picture for patient education.</p>`,
      ],
      remember: 'Skin is a "SHIELD": Sensation, Heat regulation, Immune and physical protection, Excretion, Locks water in, vitamin D. Vitamin D path: Skin, then Liver, then Kidney ("SLK").',
    },
    {
      id: 'burns',
      title: 'Burns',
      figure: 'ruleOfNines',
      levels: [
        `<p>A <b>burn</b> is when heat, fire, hot water, chemicals, electricity or too much sun hurts the skin. A small burn, like touching a hot pan, makes the skin red and sore. A bad burn goes deep and can hurt the whole body because the skin cannot do its jobs anymore.</p>
<p>The most important thing: cool a small burn with cool (not icy) running water and get a grown-up. Big burns need a doctor right away.</p>`,
        `<p><b>Burns</b> are tissue damage from heat, electricity, radiation or chemicals. They are classified by depth:</p>
<ul>
<li><b>First-degree (superficial):</b> only the epidermis. Red, painful, no blisters (like a mild sunburn). Heals in a few days.</li>
<li><b>Second-degree (partial thickness):</b> epidermis and part of the dermis. Red, very painful, <b>blisters</b>. Heals in weeks.</li>
<li><b>Third-degree (full thickness):</b> the entire epidermis and dermis are destroyed. The skin may look white, brown, black or leathery. It is often <b>not painful</b> at the center because nerve endings are destroyed. Needs skin grafts.</li>
</ul>
<p>Big burns are dangerous because the body loses lots of fluid through the damaged skin, can get serious infections, and has trouble keeping its temperature. The <b>rule of nines</b> estimates how much of the body is burned.</p>`,
        `<p><b>Burn depth</b>:</p>
<table>
<tr><th>Depth</th><th>Layers</th><th>Appearance</th><th>Pain</th><th>Healing</th></tr>
<tr><td><b>Superficial (1st degree)</b></td><td>Epidermis</td><td>Red, dry, blanches, no blisters</td><td>Painful</td><td>3 to 6 days, no scar</td></tr>
<tr><td><b>Superficial partial thickness (2nd degree)</b></td><td>Epidermis + upper dermis</td><td>Red, moist, blisters, blanches</td><td>Very painful</td><td>Within about 2 to 3 weeks, minimal scar</td></tr>
<tr><td><b>Deep partial thickness (2nd degree)</b></td><td>Into reticular dermis</td><td>Red or waxy white, less moist</td><td>Pressure only</td><td>Over 3 weeks; often grafted; scars</td></tr>
<tr><td><b>Full thickness (3rd degree)</b></td><td>Entire epidermis and dermis, possibly hypodermis</td><td>White, brown, black, leathery (eschar), does not blanch</td><td>Little or none centrally (nerves destroyed)</td><td>Requires grafting</td></tr>
<tr><td><b>Fourth degree</b></td><td>Extends into muscle, tendon, bone</td><td>Charred</td><td>None</td><td>Surgery, possible amputation</td></tr>
</table>
<p><b>Rule of nines</b> (adult total body surface area, TBSA): head and neck 9%, each upper limb 9%, anterior trunk 18%, posterior trunk 18%, each lower limb 18%, perineum 1%. The patient's palm (including fingers) is about 1% TBSA for scattered burns.</p>
<p><b>Why severe burns are life-threatening</b>: loss of fluid and electrolytes (capillary leak causing hypovolemic "burn shock"), infection (loss of barrier), hypothermia, and a hypermetabolic state.</p>`,
        `<p><b>Burn nursing priorities</b>:</p>
<ul>
<li><b>Airway first:</b> suspect inhalation injury with facial burns, singed nasal hair, soot in the mouth or sputum, hoarseness or stridor, or burns in an enclosed space. Airway edema can close the airway quickly; early intubation may be needed. Carbon monoxide poisoning gives falsely normal SpO<sub>2</sub>; give 100% oxygen.</li>
<li><b>Fluid resuscitation</b> (emergent phase, first 24 to 48 hours): the <b>Parkland formula</b> estimates lactated Ringer's at <b>4 mL x kg x %TBSA</b> over 24 hours, with <b>half in the first 8 hours from the time of the burn</b> and half over the next 16 hours. Titrate to urine output of about 0.5 mL/kg/hour in adults.</li>
<li><b>Expect hyperkalemia</b> early (cell destruction) and later hypokalemia as fluid shifts back.</li>
<li><b>Pain</b> management with IV opioids (IM absorption is unreliable with fluid shifts), especially before dressing changes.</li>
<li><b>Infection control</b> and nutrition (very high calorie and protein needs).</li>
<li><b>Circumferential full-thickness burns</b> of limbs or chest can restrict circulation or breathing; escharotomy may be needed. Check distal pulses.</li>
<li><b>First aid:</b> cool with running cool water for about 20 minutes (not ice), remove jewelry, cover with a clean dry dressing.</li>
</ul>`,
        `<p>Burn pathophysiology has three Jackson zones: coagulation (irreversible necrosis), stasis (ischemic but salvageable; can progress to necrosis over 48 hours with hypoperfusion, edema or infection, the rationale for careful resuscitation), and hyperemia (vasodilated, usually recovers). Burns above about 20% TBSA trigger systemic capillary leak driven by histamine, prostaglandins, bradykinin, complement and oxygen radicals, and endothelial glycocalyx shedding. Over-resuscitation ("fluid creep," with many centers infusing well beyond Parkland estimates) causes abdominal and extremity compartment syndromes and ARDS, prompting interest in colloid rescue, permissive targets and computer-guided protocols.</p>
<p>Severe burns induce the most profound hypermetabolic response of any trauma, with resting energy expenditure up to about 1.5 to 2 times normal and catecholamine-driven catabolism persisting for a year or more; propranolol and oxandrolone reduce muscle wasting in pediatric burn trials. Early excision and grafting within days improves survival. Autologous split-thickness grafts remain standard, with expansion techniques (meshing, Meek micrografting), dermal substitutes (Integra), cultured epidermal autografts, and spray-on autologous skin cell suspensions (ReCell) reducing donor-site needs. Burn wound infection follows colonization by Staphylococcus aureus and Pseudomonas aeruginosa; silver-based dressings and mafenide (which penetrates eschar but can cause metabolic acidosis through carbonic anhydrase inhibition) are standard topical agents.</p>`,
      ],
      clinical: `<p><b>Parkland example:</b> a 70 kg adult with 40% TBSA burns needs 4 x 70 x 40 = 11,200 mL of lactated Ringer's in 24 hours: 5,600 mL in the first 8 hours (from the time of injury, not arrival), and 5,600 mL over the next 16 hours. Adjust based on urine output.</p>`,
      remember: 'Rule of nines: Head 9, each Arm 9, each Leg 18, Front 18, Back 18, Perineum 1. Parkland: "4 x kilos x %burn, half in the first 8."',
    },
    {
      id: 'skin-cancer',
      title: 'Skin cancer',
      levels: [
        `<p>Too much sun can hurt the tiny instructions (DNA) inside skin cells. After many years, some cells can start growing out of control, and that is <b>skin cancer</b>.</p>
<p>To stay safe: wear sunscreen, hats and sunglasses, play in the shade at midday, and never use tanning beds. If you see a mole that looks strange or is changing, show a grown-up or a doctor.</p>`,
        `<p><b>Skin cancer</b> is the most common cancer. The biggest risk factor is <b>ultraviolet (UV) radiation</b> from the sun or tanning beds, which damages DNA in skin cells. Three main types:</p>
<ul>
<li><b>Basal cell carcinoma:</b> the most common and least dangerous. It grows slowly and rarely spreads. Often looks like a shiny, pearly bump.</li>
<li><b>Squamous cell carcinoma:</b> the second most common. It can spread if not treated. Often a scaly, red patch or sore that does not heal.</li>
<li><b>Melanoma:</b> cancer of melanocytes. It is the most dangerous because it spreads quickly. Often looks like an unusual or changing mole.</li>
</ul>
<p>Use the <b>ABCDE</b> rule to check moles: Asymmetry, Border irregular, Color varied, Diameter larger than a pencil eraser, Evolving (changing).</p>`,
        `<table>
<tr><th></th><th>Basal cell carcinoma (BCC)</th><th>Squamous cell carcinoma (SCC)</th><th>Melanoma</th></tr>
<tr><td>Cells of origin</td><td>Stratum basale keratinocytes</td><td>Keratinocytes of the stratum spinosum</td><td>Melanocytes</td></tr>
<tr><td>Frequency</td><td>Most common (about 80%)</td><td>Second most common</td><td>Least common of the three but causes most skin cancer deaths</td></tr>
<tr><td>Appearance</td><td>Shiny, pearly, dome-shaped nodule, often with visible vessels; may ulcerate centrally</td><td>Scaly, red, crusted plaque or ulcer; often on sun-exposed scalp, ears, lips, hands</td><td>Irregular pigmented lesion, often from a new or changing mole</td></tr>
<tr><td>Metastasis</td><td>Very rare (locally invasive)</td><td>Possible if untreated</td><td>Can spread early to lymph nodes and organs</td></tr>
</table>
<p><b>ABCDE rule for melanoma</b>: <b>A</b>symmetry, <b>B</b>order irregularity, <b>C</b>olor variation (several shades, black, blue, red, white), <b>D</b>iameter over 6 mm (pencil eraser), <b>E</b>volving (changing in size, shape, color, or new symptoms like bleeding or itching). Prognosis depends mostly on depth of invasion (thickness).</p>
<p><b>Risk factors</b>: UV exposure (especially blistering sunburns in childhood and tanning beds), fair skin, many or atypical moles, family history, immunosuppression.</p>`,
        `<ul>
<li><b>Patient teaching for prevention:</b> broad-spectrum sunscreen SPF 30 or higher, applied generously and reapplied every 2 hours and after swimming; seek shade between 10 a.m. and 4 p.m.; wear hats, sunglasses and protective clothing; avoid tanning beds; monthly skin self-exams.</li>
<li><b>Photosensitizing drugs</b> raise sunburn risk: tetracyclines (doxycycline), sulfonamides, fluoroquinolones, thiazides, amiodarone, isotretinoin, some NSAIDs. Teach sun protection.</li>
<li><b>Organ transplant recipients</b> on immunosuppressants have a very high risk of squamous cell carcinoma and need regular skin checks.</li>
<li><b>Skin assessment</b> on every head-to-toe exam: look at the scalp, between toes, soles and nail beds (acral melanoma is relatively more common in people with darker skin and is often diagnosed late).</li>
<li>After melanoma treatment, teach to watch for new or changing lesions and swollen lymph nodes.</li>
</ul>`,
        `<p>Cutaneous melanoma has among the highest tumor mutational burdens of any cancer, dominated by the UV signature (C>T at dipyrimidines). About half harbor BRAF V600E, about a quarter NRAS mutations, and others NF1 loss; acral and mucosal melanomas (not UV driven) have lower mutation burden and more structural variants (KIT, CCND1 amplification). The MAPK pathway is targeted by combined BRAF and MEK inhibitors (dabrafenib plus trametinib), avoiding the paradoxical MAPK activation and cutaneous squamous cell carcinomas seen with BRAF inhibitor monotherapy. Immune checkpoint blockade transformed survival: combined nivolumab and ipilimumab achieved roughly 50% 10-year overall survival in advanced melanoma (CheckMate 067), and perioperative (neoadjuvant) PD-1 blockade improves event-free survival in resectable stage III disease. Personalized mRNA neoantigen vaccines combined with pembrolizumab (mRNA-4157/V940) reduced recurrence in a phase 2b trial.</p>
<p>BCC is driven by Hedgehog pathway activation (PTCH1 loss, SMO activation), treatable with vismodegib or sonidegib in advanced disease; germline PTCH1 mutations cause Gorlin syndrome. Cutaneous SCC in organ transplant recipients may be 65 to 250 times more frequent than in the general population, and switching from calcineurin inhibitors to mTOR inhibitors (sirolimus) reduces new SCCs. Nicotinamide (vitamin B3) reduced new keratinocyte cancers by about 23% in high-risk patients (ONTRAC), though a later trial in transplant recipients did not confirm benefit.</p>`,
      ],
      remember: 'Melanoma ABCDE: Asymmetry, Border, Color, Diameter over 6 mm (eraser), Evolving. Basal = Bump that\'s Benign-ish (pearly, rarely spreads). Melanoma = Most Murderous.',
    },
    {
      id: 'pressure-injuries',
      title: 'Pressure injuries',
      levels: [
        `<p>If you lie or sit in one spot for a very long time, the skin over your bony parts gets squished and does not get enough blood. The skin can get hurt and form a sore. This is called a <b>pressure injury</b> (or bed sore).</p>
<p>People who cannot move well, like some people in the hospital, need help changing position often so their skin stays healthy.</p>`,
        `<p>A <b>pressure injury</b> (pressure ulcer, bedsore) is damage to skin and deeper tissue caused by <b>pressure</b> over time, usually over a bony area. Pressure squeezes blood vessels, so tissue does not get oxygen and dies.</p>
<p>Common spots: <b>sacrum and tailbone</b>, <b>heels</b>, <b>hips</b>, elbows, shoulder blades and the back of the head.</p>
<p>Risk factors: not being able to move, poor nutrition, moisture (sweat, urine, stool), friction and shear (skin dragging against sheets), and poor blood flow.</p>
<p>Prevention: change position at least every 2 hours, use special mattresses and cushions, keep skin clean and dry, and eat enough protein.</p>`,
        `<p><b>Pressure injuries</b> result from sustained pressure (or pressure combined with <b>shear</b>) that compresses capillaries, causing ischemia and necrosis, often deeper tissue first (muscle is more sensitive to ischemia than skin). Prolonged pressure above capillary closing pressure is most damaging over <b>bony prominences</b> with thin soft-tissue padding.</p>
<p><b>NPIAP staging</b>:</p>
<table>
<tr><th>Stage</th><th>Description</th></tr>
<tr><td><b>Stage 1</b></td><td>Intact skin with <b>nonblanchable erythema</b> (may look different in darkly pigmented skin)</td></tr>
<tr><td><b>Stage 2</b></td><td>Partial-thickness loss with exposed dermis; pink-red moist wound bed or intact/ruptured serum-filled blister</td></tr>
<tr><td><b>Stage 3</b></td><td>Full-thickness skin loss; adipose visible; may have slough, undermining or tunneling; no bone, tendon or muscle</td></tr>
<tr><td><b>Stage 4</b></td><td>Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone</td></tr>
<tr><td><b>Unstageable</b></td><td>Full-thickness loss obscured by slough or eschar</td></tr>
<tr><td><b>Deep tissue pressure injury</b></td><td>Intact or non-intact skin with persistent, nonblanchable deep red, maroon or purple discoloration</td></tr>
</table>
<p>Pressure injuries are <b>not reverse-staged</b>: a healing stage 4 is documented as a "healing stage 4."</p>`,
        `<ul>
<li><b>Risk assessment:</b> the <b>Braden Scale</b> scores sensory perception, moisture, activity, mobility, nutrition and friction/shear (total 6 to 23; <b>18 or lower</b> indicates risk, and lower scores mean higher risk). Assess on admission and regularly.</li>
<li><b>Prevention bundle:</b> reposition at least every 2 hours in bed (every 1 hour in a chair, with weight shifts every 15 minutes if able); keep the head of the bed at <b>30 degrees or lower</b> when possible to reduce shear; use a 30-degree lateral tilt; float heels off the bed; use pressure-redistributing surfaces; lift, do not drag (draw sheet); manage moisture; optimize nutrition and hydration.</li>
<li><b>Do not massage</b> reddened bony prominences; it can damage tissue further.</li>
<li><b>Medical device injuries</b> occur under oxygen tubing, masks, casts, catheters and ID bands: pad and check under devices.</li>
<li><b>Healing support:</b> protein, calories, vitamin C, zinc; keep the wound moist but surrounding skin dry; remove necrotic tissue (debridement) as ordered; monitor for infection (odor, increased drainage, warmth, fever).</li>
</ul>`,
        `<p>Tissue injury from sustained loading arises from multiple mechanisms beyond capillary occlusion: direct cell deformation (cytoskeletal damage and membrane permeabilization in myocytes within minutes at high strains, demonstrated in engineered muscle and MRI-based finite element models), ischemia, reperfusion injury and impaired lymphatic clearance. Deep tissue injuries originate at the muscle-bone interface where internal strains peak, explaining their apparently sudden surface appearance days after the insult. Microclimate (temperature and humidity) and shear strongly modulate tolerance.</p>
<p>Evidence for prevention is surprisingly mixed: a large multicenter RCT (TURN study) found no difference in incidence between 2-, 3- and 4-hour turning intervals on high-density foam mattresses in nursing home residents at moderate and high risk, and Cochrane reviews find low-certainty evidence for many surfaces and nutritional supplements, though prophylactic multilayer silicone foam dressings on the sacrum and heels reduce incidence in ICU patients. Pressure injuries remain a quality indicator, and CMS treats hospital-acquired stage 3 and 4 injuries as "never events" not reimbursed, which shapes documentation on admission.</p>`,
      ],
      remember: 'Pressure injury stages by depth: 1 = red skin that won\'t blanch, 2 = skin open (dermis), 3 = fat, 4 = bone, muscle or tendon. Braden 18 or less = at risk. "Turn every 2, HOB at 30, float the heels."',
    },
  ],
  flashcards: [
    { front: 'Six functions of skin', back: 'Protection, thermoregulation, sensation, vitamin D synthesis, blood reservoir, excretion.' },
    { front: 'Skin response to heat', back: 'Dermal vasodilation and sweating (evaporative cooling).' },
    { front: 'Skin response to cold', back: 'Dermal vasoconstriction, reduced sweating; shivering adds heat.' },
    { front: 'Vitamin D synthesis pathway', back: 'UVB converts 7-dehydrocholesterol in skin to D3; liver then kidneys activate it to calcitriol.' },
    { front: 'First-degree (superficial) burn', back: 'Epidermis only; red, painful, no blisters.' },
    { front: 'Second-degree (partial thickness) burn', back: 'Epidermis and part of dermis; blisters, very painful.' },
    { front: 'Third-degree (full thickness) burn', back: 'Entire epidermis and dermis; white, brown or black, leathery; little pain centrally; needs grafts.' },
    { front: 'Rule of nines (adult)', back: 'Head 9, each arm 9, each leg 18, anterior trunk 18, posterior trunk 18, perineum 1.' },
    { front: 'Parkland formula', back: '4 mL x kg x %TBSA of lactated Ringer\'s over 24 h; half in first 8 h from burn time.' },
    { front: 'Signs of inhalation injury', back: 'Facial burns, singed nasal hair, soot in mouth or sputum, hoarseness, stridor.' },
    { front: 'Most common skin cancer', back: 'Basal cell carcinoma (pearly nodule, rarely metastasizes).' },
    { front: 'Most deadly skin cancer', back: 'Melanoma (cancer of melanocytes).' },
    { front: 'ABCDE of melanoma', back: 'Asymmetry, Border irregularity, Color variation, Diameter over 6 mm, Evolving.' },
    { front: 'Stage 1 pressure injury', back: 'Intact skin with nonblanchable erythema.' },
    { front: 'Stage 4 pressure injury', back: 'Full-thickness loss exposing bone, tendon or muscle.' },
    { front: 'Braden Scale at-risk score', back: '18 or lower (lower = higher risk).' },
    { front: 'Pressure injury prevention basics', back: 'Reposition every 2 h, HOB 30 degrees or lower, float heels, manage moisture, nutrition, pressure-redistributing surfaces.' },
  ],
};
