export default {
  id: 'senses',
  title: 'The Senses',
  summary: 'General senses and pain, then vision, hearing and balance, smell and taste.',
  objectives: [
    'Classify sensory receptors and describe how pain is detected and perceived.',
    'Describe the structure of the eye and the pathway of light and vision.',
    'Describe the structures of the ear and how hearing and balance work.',
    'Describe how smell and taste are detected.',
  ],
  sections: [
    {
      id: 'general-senses',
      title: 'Sensory receptors and pain',
      levels: [
        `<p>Your body is covered with tiny detectors. Some feel a gentle touch, some feel hot and cold, and some feel pain. Pain is like an alarm bell. It tells you something might be hurting your body so you can stop and protect yourself.</p>`,
        `<p><b>Sensory receptors</b> detect changes (stimuli) and turn them into nerve signals. They are classified by what they detect:</p>
<ul>
<li><b>Mechanoreceptors</b>: touch, pressure, vibration, stretch, hearing and balance.</li>
<li><b>Thermoreceptors</b>: heat and cold.</li>
<li><b>Nociceptors</b>: pain (tissue damage).</li>
<li><b>Chemoreceptors</b>: chemicals (taste, smell, blood O<sub>2</sub>, CO<sub>2</sub> and pH).</li>
<li><b>Photoreceptors</b>: light (in the eye).</li>
</ul>
<p><b>General senses</b> (touch, pain, temperature, body position) are found all over the body. <b>Special senses</b> (vision, hearing, balance, taste, smell) have special organs in the head.</p>
<p>Many receptors <b>adapt</b>: they stop responding to a constant stimulus. That is why you stop noticing your clothes or a smell after a while. Pain receptors adapt very little.</p>`,
        `<p><b>Receptors by location</b>: <b>exteroceptors</b> (body surface), <b>interoceptors</b> (visceral organs and vessels) and <b>proprioceptors</b> (muscles, tendons, joints: body position).</p>
<p><b>Skin receptors</b>: free nerve endings (pain, temperature), Merkel discs (light touch), Meissner (tactile) corpuscles (light touch, in dermal papillae), Pacinian (lamellar) corpuscles (deep pressure and vibration), Ruffini endings (skin stretch). Proprioceptors include muscle spindles and Golgi tendon organs.</p>
<p><b>Pain pathway</b>: nociceptors send signals along fast <b>A-delta</b> fibers (sharp, well-localized "first pain") and slow <b>C</b> fibers (dull, burning, aching "second pain") to the dorsal horn, where <b>substance P</b> and glutamate pass the signal to neurons of the <b>spinothalamic tract</b>, which relay to the thalamus and cortex.</p>
<ul>
<li><b>Referred pain</b>: pain from an organ felt on the skin because they share spinal segments (heart pain in the left arm and jaw; gallbladder pain in the right shoulder).</li>
<li><b>Gate control theory</b>: touch signals (large A-beta fibers) can "close the gate" in the dorsal horn, reducing pain. That is why rubbing a bump helps.</li>
<li><b>Descending modulation</b>: the brain releases endorphins and enkephalins to dampen pain.</li>
<li><b>Phantom limb pain</b>: pain felt in an amputated limb from ongoing activity in pain pathways.</li>
</ul>`,
        `<p><b>Pain is what the client says it is.</b> Nursing pain care:</p>
<ul>
<li>Assess with a validated scale: 0 to 10 numeric scale, FACES for children, FLACC for infants and nonverbal children, and PAINAD for clients with dementia. Use <b>OLDCARTS</b> (onset, location, duration, character, aggravating factors, relieving factors, timing, severity).</li>
<li>Recognize <b>nociceptive</b> pain (tissue injury; aching, throbbing) vs <b>neuropathic</b> pain (nerve damage; burning, shooting, electric). Neuropathic pain responds poorly to opioids but better to gabapentin, pregabalin, duloxetine or tricyclics.</li>
<li><b>Multimodal analgesia</b> combines acetaminophen, NSAIDs, regional anesthesia and nondrug methods (ice, heat, repositioning, distraction, TENS) to reduce opioid needs.</li>
<li>Reassess pain after interventions (for example 30 to 60 minutes after an oral dose, 15 to 30 minutes after IV) and monitor sedation before respiratory depression.</li>
<li>Chest pain referred to the jaw, arm or back, especially in women and people with diabetes, may be atypical MI. Treat it seriously.</li>
</ul>`,
        `<p>Pain processing involves peripheral sensitization (inflammatory mediators such as prostaglandins, bradykinin and NGF lower nociceptor thresholds via TRPV1 and Nav1.7/1.8 modulation) and central sensitization (NMDA-dependent wind-up in the dorsal horn, loss of inhibitory interneuron tone and microglial activation), which underlies allodynia and hyperalgesia. Nociplastic pain, a third mechanistic category alongside nociceptive and neuropathic, describes conditions like fibromyalgia with altered central processing and no clear tissue or nerve damage.</p>
<p>The 2022 CDC opioid guideline emphasizes individualized care rather than rigid dose thresholds, nonopioid first-line therapy for many conditions, and naloxone co-prescribing for higher-risk patients. Opioid-induced hyperalgesia can paradoxically increase pain sensitivity with high-dose or prolonged use. TRPM8 (cold, menthol) and TRPV1 (heat, capsaicin) discoveries earned the 2021 Nobel Prize; high-concentration capsaicin patches defunctionalize nociceptors for neuropathic pain.</p>`,
      ],
      remember: 'Receptor types "Mighty Tigers Never Chase Photographers" (Mechano, Thermo, Noci, Chemo, Photo). Pain assessment "OLDCARTS." Fast pain = A-delta ("A for Acute"); slow pain = C fibers ("C for Chronic, Crummy ache").',
    },
    {
      id: 'vision',
      title: 'Vision',
      figure: 'eye',
      levels: [
        `<p>Your eye works like a camera. Light comes in through the black dot in the middle, called the <b>pupil</b>. A clear <b>lens</b> focuses the light onto the back of your eye, where special cells catch it and send a picture message to your brain. Some cells see in dim light, and some see colors.</p>`,
        `<p><b>Parts of the eye</b>:</p>
<ul>
<li><b>Cornea</b>: clear front window that bends light.</li>
<li><b>Iris</b>: colored muscle that changes the size of the <b>pupil</b> (the opening) to control how much light enters.</li>
<li><b>Lens</b>: clear, flexible structure that focuses light.</li>
<li><b>Retina</b>: the light-sensing layer at the back, containing <b>rods</b> (dim light, black and white) and <b>cones</b> (bright light, color, sharp detail).</li>
<li><b>Optic nerve</b> (CN II): carries signals to the brain.</li>
<li><b>Sclera</b>: the tough white outer layer.</li>
</ul>
<p><b>Accessory structures</b>: eyelids, eyelashes, <b>conjunctiva</b> (thin membrane lining the lids and covering the white of the eye), <b>lacrimal glands</b> (tears) and six <b>extrinsic eye muscles</b> that move the eye.</p>
<p>Vision is processed in the <b>occipital lobe</b>.</p>`,
        `<p><b>Three layers (tunics)</b>: fibrous (sclera and cornea), vascular or uvea (<b>choroid</b>, ciliary body, iris) and sensory (retina).</p>
<p><b>Chambers</b>: the anterior segment holds <b>aqueous humor</b>, made by the ciliary body and drained through the <b>canal of Schlemm</b>; it nourishes the lens and cornea and sets intraocular pressure (normal about 10 to 21 mm Hg). The posterior segment holds gel-like <b>vitreous humor</b>.</p>
<p><b>Focusing</b>: the cornea does most of the bending; the lens fine-tunes. For near vision, the ciliary muscle contracts, the lens rounds up (<b>accommodation</b>), pupils constrict, and eyes converge. <b>Myopia</b> (nearsighted): image focuses in front of the retina (concave lens fixes). <b>Hyperopia</b> (farsighted): behind the retina (convex lens). <b>Presbyopia</b>: age-related loss of lens flexibility. <b>Astigmatism</b>: uneven cornea curvature.</p>
<p><b>Retina</b>: the <b>macula lutea</b> with its central <b>fovea centralis</b> contains only cones and gives sharpest vision. The <b>optic disc</b> (blind spot) has no photoreceptors. Rods contain <b>rhodopsin</b> (made from vitamin A); cones come in three types (red, green, blue). Light hyperpolarizes photoreceptors, signals pass to bipolar cells and then ganglion cells, whose axons form the optic nerve.</p>
<p><b>Pathway</b>: optic nerve → <b>optic chiasm</b> (fibers from the medial half of each retina cross) → optic tract → thalamus (lateral geniculate nucleus) → primary visual cortex (occipital lobe).</p>`,
        `<p>Eye care in nursing:</p>
<ul>
<li><b>Glaucoma</b>: increased intraocular pressure damages the optic nerve. <b>Open-angle</b> (most common) is painless with gradual loss of <b>peripheral vision</b>; teach lifelong eye drops (for example latanoprost, timolol) and pressing the inner corner of the eye after drops. <b>Acute angle-closure</b> is an emergency: sudden severe eye pain, halos, nausea, fixed mid-dilated pupil. Avoid anticholinergics in angle-closure glaucoma.</li>
<li><b>Cataracts</b>: clouding of the lens, causing blurry, glare-sensitive vision. After surgery, avoid bending, lifting and rubbing the eye; report sudden pain or vision loss.</li>
<li><b>Macular degeneration</b>: loss of <b>central</b> vision, leading cause of blindness in older adults.</li>
<li><b>Diabetic retinopathy</b>: teach annual dilated eye exams.</li>
<li><b>Retinal detachment</b>: flashes of light, new floaters and a "curtain" over the vision. Emergency.</li>
<li><b>Chemical splash</b>: flush immediately with large amounts of water or saline for at least 15 minutes.</li>
<li><b>Night blindness</b> can signal vitamin A deficiency.</li>
<li>For clients with low vision, announce yourself, describe the room using clock positions, and keep paths clear.</li>
</ul>`,
        `<p>Phototransduction: photon absorption isomerizes 11-cis retinal to all-trans, activating rhodopsin, transducin and phosphodiesterase 6, which lowers cGMP and closes cGMP-gated cation channels, hyperpolarizing the rod. One rhodopsin can close hundreds of channels, allowing single-photon detection. Intrinsically photosensitive retinal ganglion cells containing melanopsin project to the suprachiasmatic nucleus for circadian entrainment and contribute to the pupillary light reflex, which is why some blind people retain circadian light responses.</p>
<p>Retinal therapies have advanced: anti-VEGF intravitreal injections (aflibercept, ranibizumab, faricimab) transformed neovascular macular degeneration and diabetic macular edema; complement inhibitors (pegcetacoplan, avacincaptad pegol) slow geographic atrophy growth modestly. Voretigene neparvovec, an AAV gene therapy for RPE65-associated retinal dystrophy, was the first FDA-approved gene therapy for an inherited disease. Low-dose atropine eye drops are used to slow childhood myopia progression, a growing global problem linked to reduced outdoor time.</p>`,
      ],
      remember: 'Rods = dim light ("Rods for the dark, like a fishing Rod at night"); Cones = Color and Clarity. Myopia: "My eyes see near" (can\'t see far). Glaucoma = "Gradual Goodbye to the periphery"; macular degeneration = "the Middle goes Missing."',
    },
    {
      id: 'hearing-balance',
      title: 'Hearing and balance',
      figure: 'ear',
      levels: [
        `<p>Sounds are wiggles in the air. Your outer ear catches them like a funnel. They make your eardrum shake, then three teeny bones wiggle, and that makes fluid swish inside a snail-shaped tube. Tiny hairs in the snail feel the swishing and send a message to your brain: "That's music!" Other parts of your inner ear tell you if you are upside down or spinning.</p>`,
        `<p>The ear has three parts:</p>
<ul>
<li><b>Outer (external) ear</b>: the <b>auricle (pinna)</b> and the <b>ear canal</b>, ending at the <b>tympanic membrane</b> (eardrum).</li>
<li><b>Middle ear</b>: an air-filled space with three tiny bones, the <b>ossicles</b>: <b>malleus</b> (hammer), <b>incus</b> (anvil) and <b>stapes</b> (stirrup). The <b>auditory (eustachian) tube</b> connects it to the throat and equalizes pressure.</li>
<li><b>Inner ear</b>: the <b>cochlea</b> (snail-shaped; hearing) and the <b>vestibular apparatus</b> (<b>semicircular canals</b> and <b>vestibule</b>; balance).</li>
</ul>
<p>Signals travel along the <b>vestibulocochlear nerve (CN VIII)</b> to the brain. Hearing is processed in the <b>temporal lobe</b>.</p>`,
        `<p><b>Pathway of sound</b>: sound waves → ear canal → tympanic membrane vibrates → malleus → incus → stapes → stapes pushes on the <b>oval window</b> → pressure waves in the fluid (perilymph) of the cochlea → <b>basilar membrane</b> vibrates → <b>hair cells</b> in the <b>spiral organ (organ of Corti)</b> bend against the tectorial membrane → K<sup>+</sup> enters, hair cells release neurotransmitter → cochlear nerve → brainstem → thalamus → auditory cortex. Pressure waves exit at the <b>round window</b>.</p>
<p><b>Pitch</b> is coded by location along the basilar membrane: high frequencies near the base (oval window), low frequencies near the apex. <b>Loudness</b> is coded by how strongly hair cells are bent (more firing). Human hearing range: about 20 to 20,000 Hz.</p>
<p><b>Balance (equilibrium)</b>:</p>
<ul>
<li><b>Static equilibrium and linear acceleration</b>: the <b>utricle</b> and <b>saccule</b> in the vestibule contain maculae with hair cells topped by a gel with tiny calcium crystals (<b>otoliths</b>) that shift with gravity.</li>
<li><b>Dynamic equilibrium (rotation)</b>: the three <b>semicircular canals</b> are at right angles; fluid (endolymph) in them moves the <b>cupula</b> in each ampulla when the head turns.</li>
</ul>
<p>Balance also depends on vision and proprioception, integrated by the brainstem and cerebellum.</p>`,
        `<p>Ear and hearing in nursing:</p>
<ul>
<li><b>Conductive</b> hearing loss (outer or middle ear: earwax, otitis media, otosclerosis) vs <b>sensorineural</b> (inner ear or CN VIII: aging (<b>presbycusis</b>, high tones first), noise, ototoxic drugs). The <b>Weber</b> test lateralizes to the bad ear in conductive loss and to the good ear in sensorineural loss.</li>
<li><b>Ototoxic drugs</b>: aminoglycosides (gentamicin, vancomycin at high levels), loop diuretics (especially rapid IV furosemide), high-dose aspirin, cisplatin. Ask about <b>tinnitus</b>, dizziness and hearing changes.</li>
<li><b>Otitis media</b> is common in young children because their eustachian tubes are short and horizontal. Teach no bottle propping and no smoke exposure. To give ear drops to a child under 3, pull the pinna <b>down and back</b>; for adults, <b>up and back</b>.</li>
<li><b>Meniere disease</b>: excess endolymph causes episodes of vertigo, tinnitus, fullness and fluctuating hearing loss. Teach a low-sodium diet and fall precautions.</li>
<li><b>BPPV</b> (benign paroxysmal positional vertigo): loose otoliths cause brief spinning with head position changes; treated with repositioning maneuvers (Epley).</li>
<li>Communicating with hard-of-hearing clients: face them, reduce background noise, speak clearly and lower your pitch instead of shouting.</li>
</ul>`,
        `<p>Cochlear amplification depends on outer hair cells, whose motor protein prestin changes cell length with voltage, amplifying basilar membrane motion; this active process produces otoacoustic emissions, used for newborn hearing screening. Inner hair cells are the true sensory transducers, with mechanotransduction channels (TMC1/2) at stereocilia tips opened by tip links. Mammalian hair cells do not regenerate, so noise and ototoxic loss is permanent; aminoglycoside susceptibility is markedly increased by the mitochondrial MT-RNR1 m.1555A>G variant, prompting rapid genotyping in some neonatal units before gentamicin.</p>
<p>Cochlear implants bypass hair cells to stimulate the spiral ganglion directly; early implantation (by about 12 months) gives the best spoken language outcomes. OTOF gene therapy for congenital deafness from otoferlin deficiency restored hearing in children in trials reported in 2024. Over-the-counter hearing aids became available in the US in 2022, and hearing loss is the largest potentially modifiable risk factor for dementia in Lancet Commission analyses; the ACHIEVE trial suggested hearing intervention slowed cognitive decline in higher-risk older adults.</p>`,
      ],
      remember: 'Ossicles in order: "My Itchy Shoe" or "Hammer, Anvil, Stirrup" (malleus, incus, stapes). Ear drops: "kids down and back, grown-ups up and back." Ototoxic drugs: "A Lot Of Crap" (Aminoglycosides, Loops, Aspirin, Cisplatin).',
    },
    {
      id: 'chemical-senses',
      title: 'Smell and taste',
      levels: [
        `<p>Your nose and tongue are chemical detectors. When you sniff a cookie, tiny bits of smell float up into your nose and stick to special cells that tell your brain "cookie!" Your tongue has taste buds that tell you if something is sweet, salty, sour, bitter or savory. Most of what you call "flavor" is actually smell, which is why food tastes boring when your nose is stuffed.</p>`,
        `<p><b>Smell (olfaction)</b>: <b>olfactory receptor cells</b> in the roof of the nasal cavity detect odor molecules dissolved in mucus. Signals travel along the <b>olfactory nerve (CN I)</b> to the olfactory bulb and then to the brain, including the <b>limbic system</b>. That is why smells can trigger strong memories and emotions.</p>
<p><b>Taste (gustation)</b>: <b>taste buds</b>, mostly on the tongue's <b>papillae</b>, detect five basic tastes:</p>
<ul>
<li><b>Sweet</b> (sugars), <b>salty</b> (sodium), <b>sour</b> (acids), <b>bitter</b> (many toxins and drugs), and <b>umami</b> (savory, from glutamate).</li>
</ul>
<p>Every region of the tongue can detect all five tastes; the old "tongue map" is a myth.</p>`,
        `<p><b>Olfaction details</b>: olfactory receptor cells are <b>bipolar neurons</b> and are among the few neurons replaced throughout life (from basal stem cells, about every 30 to 60 days). Their axons pass through the <b>cribriform plate</b> of the ethmoid bone. Humans have about 400 types of olfactory receptors (G protein-coupled), and combinations let us distinguish a huge number of odors. Olfaction is the only sense that does <b>not</b> relay through the thalamus before reaching the cortex.</p>
<p><b>Gustation details</b>: taste buds contain gustatory cells with microvilli (taste hairs) in a taste pore. They are replaced every 7 to 10 days. Salty and sour work through ion channels; sweet, bitter and umami use G protein-coupled receptors. Taste is carried by three cranial nerves: <b>facial (VII)</b> for the anterior two-thirds of the tongue, <b>glossopharyngeal (IX)</b> for the posterior third, and <b>vagus (X)</b> for the throat and epiglottis. Signals go to the medulla, thalamus and the gustatory cortex (insula).</p>
<p><b>Flavor</b> combines taste, smell, texture and temperature.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li><b>Loss of smell and taste</b> occurs with aging, colds, COVID-19, zinc deficiency, smoking, head injury (shearing of olfactory fibers at the cribriform plate) and many drugs. It reduces appetite and enjoyment of food and can lead to poor nutrition, so offer flavorful foods, attractive presentation and good oral hygiene.</li>
<li>Clients who cannot smell may miss <b>smoke, gas leaks and spoiled food</b>. Teach use of smoke and natural gas detectors and date-labeling food.</li>
<li><b>Chemotherapy</b> and radiation often cause taste changes (metallic taste); plastic utensils, cold foods and tart flavors may help.</li>
<li>Bitter-tasting medications for children can be mixed with a small amount of food (not essential foods like formula or milk, to avoid aversion).</li>
<li><b>Clear fluid from the nose</b> after a facial or head injury may be CSF leaking through a cribriform plate fracture. Test for glucose and do not suction or insert anything nasally.</li>
<li>Smell loss is an early sign in <b>Parkinson</b> and <b>Alzheimer</b> disease.</li>
</ul>`,
        `<p>Olfactory receptor genes form the largest mammalian gene family (about 400 functional human genes and many pseudogenes); each olfactory sensory neuron expresses a single receptor allele, and all neurons expressing the same receptor converge on one or two glomeruli in the olfactory bulb, creating a spatial odor map (Axel and Buck, Nobel 2004). COVID-19 anosmia arose mainly from infection of sustentacular support cells (which express ACE2), not the neurons, explaining frequent recovery; persistent cases are treated with olfactory training, with limited evidence for other therapies.</p>
<p>Taste receptor biology extends beyond the tongue: bitter receptors (T2Rs) on airway epithelium increase ciliary beat and nitric oxide release to defend against bacteria, and T2R38 genotype has been associated with chronic rhinosinusitis outcomes. Sweet and umami receptors (T1R heterodimers) in gut enteroendocrine cells contribute to incretin secretion. Olfactory dysfunction is a strong predictor of 5-year mortality in older adults, independent of dementia, possibly reflecting general neurodegeneration and frailty.</p>`,
      ],
      remember: 'Five tastes "Sweet Sally Sours Bitter Umami" or "SSSBU" (sweet, salty, sour, bitter, umami). Taste nerves "7, 9, 10": front two-thirds (VII), back third (IX), throat (X). Smell is the "thalamus skipper."',
    },
  ],
  flashcards: [
    { front: 'Five receptor types by stimulus', back: 'Mechanoreceptors, thermoreceptors, nociceptors, chemoreceptors, photoreceptors.' },
    { front: 'Sensory adaptation', back: 'Decreased response to a constant stimulus; pain receptors adapt little.' },
    { front: 'A-delta vs C pain fibers', back: 'A-delta: fast, sharp, localized. C: slow, dull, burning, aching.' },
    { front: 'Referred pain', back: 'Visceral pain felt on the skin sharing the same spinal segment (heart to left arm and jaw).' },
    { front: 'Gate control theory', back: 'Touch input via large fibers can inhibit pain transmission in the dorsal horn.' },
    { front: 'Pain scale for adults with dementia', back: 'PAINAD.' },
    { front: 'Rods vs cones', back: 'Rods: dim light, black and white. Cones: bright light, color, detail (concentrated in fovea).' },
    { front: 'Blind spot', back: 'Optic disc, where the optic nerve leaves; no photoreceptors.' },
    { front: 'Fovea centralis', back: 'Center of the macula; only cones; sharpest vision.' },
    { front: 'Aqueous humor drainage', back: 'Canal of Schlemm; blockage raises intraocular pressure (glaucoma).' },
    { front: 'Accommodation', back: 'Lens rounds for near vision as the ciliary muscle contracts.' },
    { front: 'Myopia vs hyperopia', back: 'Myopia: nearsighted, focus in front of retina. Hyperopia: farsighted, focus behind retina.' },
    { front: 'Open-angle glaucoma vs macular degeneration', back: 'Glaucoma: peripheral vision loss. Macular degeneration: central vision loss.' },
    { front: 'Retinal detachment warning signs', back: 'Flashes, new floaters, a curtain over vision.' },
    { front: 'Three ossicles', back: 'Malleus, incus, stapes.' },
    { front: 'Organ of hearing', back: 'Spiral organ (organ of Corti) in the cochlea.' },
    { front: 'Semicircular canals vs vestibule', back: 'Canals: rotational (dynamic) balance. Vestibule (utricle, saccule): static balance and linear acceleration.' },
    { front: 'Conductive vs sensorineural hearing loss', back: 'Conductive: outer or middle ear. Sensorineural: inner ear or CN VIII.' },
    { front: 'Ear drop position by age', back: 'Under 3: pinna down and back. Adults: up and back.' },
    { front: 'Common ototoxic drugs', back: 'Aminoglycosides, loop diuretics, high-dose aspirin, cisplatin.' },
    { front: 'Five basic tastes', back: 'Sweet, salty, sour, bitter, umami.' },
    { front: 'Cranial nerves for taste', back: 'VII (anterior two-thirds), IX (posterior third), X (throat).' },
    { front: 'Sense that does not relay through the thalamus first', back: 'Smell (olfaction).' },
  ],
};
