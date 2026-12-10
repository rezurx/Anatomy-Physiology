export default {
  id: 'vessel-structure',
  title: 'Blood Vessels and Capillary Exchange',
  summary: 'Arteries, capillaries and veins, how their walls match their jobs, and how fluid and nutrients move across capillaries.',
  objectives: [
    'Compare the structure and function of arteries, arterioles, capillaries, venules and veins.',
    'Describe the three tunics of vessel walls.',
    'Explain capillary exchange, including hydrostatic and oncotic pressure.',
    'Relate capillary forces to edema and to venous disorders.',
  ],
  sections: [
    {
      id: 'vessel-types',
      title: 'Arteries, capillaries and veins',
      figure: 'vesselWalls',
      levels: [
        `<p>Blood travels in tubes called <b>blood vessels</b>. <b>Arteries</b> carry blood <b>away</b> from the heart. They are thick and strong because the heart pushes hard. <b>Veins</b> bring blood <b>back</b> to the heart. They have little doors inside so blood doesn't slide backward. In between are <b>capillaries</b>, tubes so tiny that blood cells go through one at a time. That's where the blood drops off food and oxygen.</p>`,
        `<p><b>Arteries</b> carry blood <b>away</b> from the heart; <b>veins</b> carry blood <b>toward</b> the heart. (In the body circuit, arteries carry oxygen-rich blood; in the lung circuit it's the reverse.)</p>
<p>Blood flows: heart → <b>arteries</b> → smaller <b>arterioles</b> → <b>capillaries</b> → <b>venules</b> → <b>veins</b> → heart.</p>
<ul>
<li><b>Arteries</b>: thick, muscular, elastic walls; withstand high pressure; you feel them as a <b>pulse</b>.</li>
<li><b>Capillaries</b>: walls only <b>one cell thick</b>, so oxygen, nutrients and wastes can pass through. The only vessels where exchange happens.</li>
<li><b>Veins</b>: thinner walls, wider openings, low pressure, and <b>valves</b> that keep blood moving toward the heart. They hold about <b>two-thirds</b> of your blood at rest.</li>
</ul>`,
        `<p><b>Three tunics</b> (layers):</p>
<ul>
<li><b>Tunica intima</b>: endothelium (simple squamous) on a basement membrane; smooth lining that reduces friction and releases signals such as nitric oxide.</li>
<li><b>Tunica media</b>: smooth muscle and elastic fibers; controls diameter by <b>vasoconstriction</b> and <b>vasodilation</b>. Thickest in arteries.</li>
<li><b>Tunica externa</b> (adventitia): collagen that anchors the vessel. Thickest in veins. Large vessels have their own small vessels, the <b>vasa vasorum</b>.</li>
</ul>
<p><b>Artery types</b>:</p>
<ul>
<li><b>Elastic</b> (conducting) arteries, such as the aorta: stretch during systole and recoil during diastole, keeping blood flowing between beats.</li>
<li><b>Muscular</b> (distributing) arteries: deliver blood to organs.</li>
<li><b>Arterioles</b>: the main <b>resistance vessels</b>; their diameter controls blood pressure and flow into capillary beds.</li>
</ul>
<p><b>Capillary types</b>: <b>continuous</b> (most tissues; tight in the brain as the blood-brain barrier), <b>fenestrated</b> (pores; kidneys, small intestine, endocrine glands), <b>sinusoid</b> (large gaps; liver, spleen, bone marrow, letting cells and proteins pass).</p>
<p><b>Veins</b> are <b>capacitance vessels</b> (blood reservoirs). Venous return is helped by valves, the <b>skeletal muscle pump</b> (contracting leg muscles squeeze veins) and the <b>respiratory pump</b> (pressure changes when breathing).</p>`,
        `<p><b>Venous problems</b>:</p>
<ul>
<li><b>Varicose veins</b>: weak valves let blood pool, so superficial veins become twisted and bulging. Risk: standing jobs, pregnancy, obesity, family history.</li>
<li><b>Chronic venous insufficiency</b>: brown discoloration (hemosiderin), edema, and shallow, irregular ulcers near the <b>medial ankle</b>. Treat with <b>elevation</b> and <b>compression</b>.</li>
<li>Compare <b>peripheral arterial disease</b>: pain with walking (<b>intermittent claudication</b>) relieved by rest, cool pale skin, hair loss, weak pulses, and deep, round "punched-out" ulcers on the toes or feet. Legs are kept <b>dependent</b> (not elevated); no compression.</li>
</ul>
<p><b>Aneurysm</b>: a bulge in a weakened artery wall. An <b>abdominal aortic aneurysm</b> may cause a pulsating abdominal mass or bruit; do not palpate deeply. Sudden severe back or abdominal pain with low BP suggests rupture: an emergency.</p>
<p><b>Assessing perfusion</b>: capillary refill under 2 to 3 seconds, skin color and temperature, pulses graded 0 (absent) to 3+ or 4+ (bounding). Use a Doppler when a pulse can't be felt and mark the spot.</p>`,
        `<p>The endothelium is an endocrine organ: shear stress activates endothelial nitric oxide synthase (eNOS) via mechanosensors (PECAM-1/VE-cadherin/VEGFR2 complex, Piezo1 channels, the glycocalyx), producing NO that relaxes smooth muscle via soluble guanylate cyclase and cGMP. <b>Endothelial dysfunction</b> (reduced NO bioavailability from oxidative stress) precedes atherosclerosis and is measured clinically by flow-mediated dilation. Laminar shear is atheroprotective (KLF2/KLF4 expression), while disturbed flow at branch points promotes plaque, explaining plaque location.</p>
<p>Large-artery stiffening with age (elastin fragmentation, collagen cross-linking, calcification) raises <b>pulse wave velocity</b>; reflected waves return during systole instead of diastole, increasing systolic pressure and afterload while reducing coronary perfusion pressure. This underlies isolated systolic hypertension in older adults. Carotid-femoral pulse wave velocity independently predicts cardiovascular events.</p>
<p>Angiogenesis (VEGF-driven sprouting with tip and stalk cells, Notch/DLL4 signaling) is targeted by anti-VEGF drugs in cancer and in wet macular degeneration (intravitreal aflibercept, ranibizumab, faricimab, which also blocks angiopoietin-2).</p>`,
      ],
      remember: 'Arteries go Away from the heart ("A for Away"). Veins have Valves and hold the Volume. Capillary types from tight to leaky: "Continuous, Fenestrated, Sinusoid": "Closed, Fenced, Sieve."',
    },
    {
      id: 'capillary-exchange',
      title: 'Capillary exchange and edema',
      figure: 'capillaryExchange',
      levels: [
        `<p>In the tiny capillaries, the blood trades with the cells around it. It drops off oxygen and food and picks up trash. Some water leaks out too. Most of it gets pulled back in, and the rest is picked up by another set of tubes (the lymph system). If too much water leaks out and stays, the body part gets puffy. That's called <b>swelling</b> or <b>edema</b>.</p>`,
        `<p>Substances cross capillary walls in three main ways:</p>
<ul>
<li><b>Diffusion</b>: gases (O<sub>2</sub>, CO<sub>2</sub>), glucose and wastes move from high to low concentration. The most important method.</li>
<li><b>Filtration</b>: blood pressure pushes fluid out of capillaries.</li>
<li><b>Osmosis (reabsorption)</b>: proteins in the blood (mainly <b>albumin</b>) pull water back in.</li>
</ul>
<p><b>Edema</b> is extra fluid in the tissues. Common causes: high pressure in the veins (heart failure, standing still), low blood proteins (liver disease, malnutrition), leaky capillaries (inflammation, burns, allergic reactions) and blocked lymph drainage.</p>`,
        `<p><b>Starling forces</b> across the capillary wall:</p>
<ul>
<li><b>Capillary hydrostatic pressure</b> (blood pressure) pushes fluid <b>out</b>: about 35 mmHg at the arterial end, falling to about 15 mmHg at the venous end.</li>
<li><b>Blood colloid osmotic (oncotic) pressure</b> from plasma proteins pulls fluid <b>in</b>: about 25 mmHg along the whole capillary.</li>
<li>Interstitial pressures are small in most tissues.</li>
</ul>
<p><b>Net filtration pressure</b> = hydrostatic − oncotic. At the arterial end it's about +10 (fluid leaves); at the venous end about −10 (fluid returns). Overall, slightly more leaves than returns (about 3 L/day net), and the <b>lymphatic system</b> returns the excess to the blood.</p>
<p><b>Edema mechanisms</b>:</p>
<ul>
<li>↑ capillary hydrostatic pressure: heart failure, DVT, venous insufficiency, fluid overload.</li>
<li>↓ plasma oncotic pressure: liver cirrhosis, nephrotic syndrome (protein lost in urine), malnutrition, burns.</li>
<li>↑ capillary permeability: inflammation, sepsis, burns, anaphylaxis (histamine).</li>
<li>Lymphatic blockage: lymph node removal (mastectomy), radiation, filariasis: <b>lymphedema</b>.</li>
</ul>`,
        `<p><b>Assessing edema</b>: press for 5 seconds over a bony area (shin, ankle, sacrum in bedbound clients) and grade <b>pitting</b> from 1+ (2 mm, disappears quickly) to 4+ (8 mm, lasts over 2 minutes). Weigh daily; edema can hide several liters before it's visible.</p>
<p><b>Nursing care</b>: elevate edematous limbs (unless arterial disease), compression stockings as ordered, reposition often and protect fragile skin (edematous skin breaks down easily), restrict sodium and fluids as ordered, monitor intake and output and lung sounds.</p>
<p><b>After axillary node removal</b> (breast cancer surgery): no BP, venipuncture or IVs in the affected arm (follow facility policy), avoid tight jewelry, protect from cuts and burns, and report swelling early.</p>
<p><b>Third spacing</b>: fluid shifts into spaces where it can't circulate (abdomen, tissues) in burns, sepsis, pancreatitis and after major surgery. The client can be edematous yet <b>intravascularly dry</b>: low BP, high heart rate and low urine output. Fluid shifts back days later, raising the risk of overload.</p>`,
        `<p>The classic Starling picture (filtration at the arterial end, absorption at the venous end) has been revised. Under the <b>revised Starling principle</b> (Levick and Michel), the relevant oncotic gradient is across the endothelial <b>glycocalyx</b>, between plasma and the small, protein-poor subglycocalyx space, not the bulk interstitium. In most capillaries at steady state there is <b>no sustained venous-end absorption</b>; filtration continues along the whole capillary at a low rate, and almost all filtered fluid returns via <b>lymph</b> (the "no-absorption rule"). Transient absorption occurs only after acute drops in capillary pressure, such as hemorrhage.</p>
<p>Clinical implications: raising plasma oncotic pressure with albumin does not reliably draw edema back into vessels; glycocalyx damage (sepsis, ischemia-reperfusion, hyperglycemia, and rapid large-volume fluid loading that releases ANP) increases leak, which is one rationale for restrictive or de-resuscitation fluid strategies after initial septic shock resuscitation. Lymphatic function is increasingly studied as a therapeutic target, for example in lymphedema surgery (lymphovenous bypass, vascularized lymph node transfer) and in heart failure congestion.</p>`,
      ],
      clinical: `<p><b>Swollen legs: arterial or venous?</b> Venous disease is warm, swollen and brown with ulcers near the ankle: elevate and compress. Arterial disease is cool, pale and painful with walking and has weak pulses and ulcers on the toes: keep the legs down and never apply compression without an ankle-brachial index check.</p>`,
      remember: 'Starling: "Hydrostatic Hurls fluid out, Oncotic Occupies (pulls) it back in." Edema causes "Pushed, Pulled, Leaky, Blocked": high pressure, low protein, leaky capillaries, blocked lymph. Venous: "Elevate and compress"; arterial: "dangle, don\'t squeeze."',
    },
  ],
  flashcards: [
    { front: 'Arteries vs veins (direction)', back: 'Arteries carry blood away from the heart; veins carry it toward the heart.' },
    { front: 'Order of blood vessels from the heart', back: 'Arteries → arterioles → capillaries → venules → veins.' },
    { front: 'Three tunics of a vessel wall', back: 'Tunica intima (endothelium), tunica media (smooth muscle), tunica externa (collagen).' },
    { front: 'Main resistance vessels', back: 'Arterioles.' },
    { front: 'Where does exchange with tissues occur?', back: 'Capillaries, whose walls are one cell thick.' },
    { front: 'Three capillary types', back: 'Continuous (most tissues, BBB), fenestrated (kidney, intestine, glands), sinusoid (liver, spleen, marrow).' },
    { front: 'Why are veins called capacitance vessels?', back: 'They hold about two-thirds of the blood volume at rest.' },
    { front: 'Mechanisms of venous return', back: 'Valves, skeletal muscle pump, respiratory pump, sympathetic venoconstriction.' },
    { front: 'Elastic arteries', back: 'Large arteries such as the aorta that stretch in systole and recoil in diastole to keep flow continuous.' },
    { front: 'Force pushing fluid out of capillaries', back: 'Capillary hydrostatic (blood) pressure.' },
    { front: 'Force pulling fluid into capillaries', back: 'Colloid osmotic (oncotic) pressure from plasma proteins, mainly albumin.' },
    { front: 'Where does excess filtered fluid go?', back: 'Into lymphatic vessels, which return it to the blood.' },
    { front: 'Four causes of edema', back: 'High capillary pressure, low plasma proteins, increased permeability, blocked lymph drainage.' },
    { front: 'Venous vs arterial ulcers', back: 'Venous: medial ankle, shallow, irregular, edema, brown skin. Arterial: toes and feet, deep, punched-out, pale, weak pulses.' },
    { front: 'Intermittent claudication', back: 'Leg pain with walking, relieved by rest; sign of peripheral arterial disease.' },
    { front: 'Grading pitting edema', back: '1+ (2 mm, quick rebound) to 4+ (8 mm, lasts over 2 minutes).' },
    { front: 'Third spacing', back: 'Fluid shifting into tissues or body cavities where it cannot circulate; client may be edematous but hypovolemic.' },
  ],
};
