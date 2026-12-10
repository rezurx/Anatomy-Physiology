export default {
  id: 'erythrocytes',
  title: 'Red Blood Cells and Anemia',
  summary: 'RBC structure, hemoglobin and oxygen transport, the RBC life cycle and iron recycling, jaundice, and the major anemias.',
  objectives: [
    'Relate the structure of an erythrocyte to its function.',
    'Describe hemoglobin and how it carries oxygen and carbon dioxide.',
    'Trace the RBC life cycle, including EPO control and breakdown to bilirubin.',
    'Classify anemias and recognize nursing care for iron deficiency, B12 deficiency and sickle cell disease.',
  ],
  sections: [
    {
      id: 'rbc-structure',
      title: 'Erythrocytes and hemoglobin',
      levels: [
        `<p><b>Red blood cells</b> are tiny delivery trucks. Each one is shaped like a round candy pressed in the middle. They are packed with a red protein called <b>hemoglobin</b> that grabs oxygen in your lungs and drops it off everywhere else. That's what makes blood red.</p>`,
        `<p><b>Erythrocytes</b> (red blood cells, RBCs) are the most common blood cells.</p>
<ul>
<li>Shape: <b>biconcave disc</b>, about 7.5 micrometers across. This shape gives lots of surface area for gas exchange and lets them bend through tiny capillaries.</li>
<li>Mature RBCs have <b>no nucleus and no mitochondria</b>. They can't divide, and they make energy without using the oxygen they carry (anaerobic metabolism).</li>
<li>Each RBC holds about <b>280 million hemoglobin</b> molecules.</li>
</ul>
<p><b>Hemoglobin</b> (Hgb) has four protein chains (globins), each with a <b>heme</b> group containing <b>iron</b>. Each iron binds one O<sub>2</sub>, so one hemoglobin carries <b>four</b> oxygen molecules.</p>
<ul>
<li><b>Oxyhemoglobin</b>: oxygen bound, bright red.</li>
<li><b>Deoxyhemoglobin</b>: oxygen released, darker red (not blue).</li>
</ul>`,
        `<p><b>Structure-function</b>: lack of organelles leaves more room for hemoglobin; the spectrin cytoskeleton lets the cell deform through capillaries as narrow as 3 micrometers; anaerobic glycolysis means RBCs don't consume the oxygen they carry.</p>
<p><b>Hemoglobin</b>: adult HbA is <b>2 alpha + 2 beta</b> chains. Fetal HbF (2 alpha + 2 gamma) binds O<sub>2</sub> more tightly, pulling oxygen across the placenta.</p>
<p><b>Gas transport</b>:</p>
<ul>
<li><b>Oxygen</b>: about 98.5% bound to hemoglobin, 1.5% dissolved in plasma.</li>
<li><b>Carbon dioxide</b>: about 70% as <b>bicarbonate</b> (made in RBCs by carbonic anhydrase), about 20 to 23% bound to the globin as <b>carbaminohemoglobin</b>, about 7 to 10% dissolved.</li>
</ul>
<p>RBCs also contain enzymes such as carbonic anhydrase and help buffer blood pH. <b>Carbon monoxide</b> binds heme about 200 times more tightly than oxygen, blocking O<sub>2</sub> transport.</p>`,
        `<p><b>Pulse oximetry</b> (SpO<sub>2</sub>) estimates the percentage of hemoglobin saturated with oxygen; normal is about <b>95 to 100%</b>. Limits to know:</p>
<ul>
<li><b>Carbon monoxide poisoning</b>: standard pulse oximeters read carboxyhemoglobin as oxyhemoglobin, giving a falsely <b>normal</b> SpO<sub>2</sub>. Use co-oximetry and give 100% oxygen (hyperbaric if severe).</li>
<li><b>Severe anemia</b>: SpO<sub>2</sub> may be 99%, but there is too little hemoglobin to carry enough oxygen.</li>
<li>Poor perfusion, cold fingers, nail polish, motion, and <b>darker skin pigmentation</b> (overestimates SpO<sub>2</sub>, possibly hiding hypoxemia) all reduce accuracy. Check an ABG when it matters.</li>
</ul>
<p><b>Cyanosis</b> (bluish color) appears when about 5 g/dL of hemoglobin is deoxygenated, so anemic clients may be hypoxic without looking blue, and polycythemic clients may look blue sooner. In darker skin, look at the oral mucosa, conjunctivae and nail beds.</p>`,
        `<p>RBCs regulate their own oxygen delivery: <b>2,3-BPG</b> (from the Rapoport-Luebering shunt of glycolysis) binds the central cavity of deoxy-HbA, stabilizing the T (tense) state and right-shifting the dissociation curve. HbF's gamma chains bind 2,3-BPG poorly, explaining its higher affinity. Stored blood loses 2,3-BPG, so transfused RBCs temporarily unload oxygen poorly.</p>
<p>RBCs also act as <b>vascular signaling</b> cells: deoxygenated hemoglobin reduces nitrite to nitric oxide and releases ATP from RBCs in hypoxic tissues, causing local vasodilation (hypoxic vasodilation). Free hemoglobin from hemolysis scavenges NO, contributing to pulmonary hypertension and vasculopathy in hemolytic disorders.</p>
<p>Fetal hemoglobin reactivation is the basis of modern sickle cell therapy: <b>BCL11A</b> silences gamma-globin after birth, and <b>exagamglogene autotemcel (Casgevy)</b>, the first approved CRISPR therapy (FDA, December 2023), edits the BCL11A erythroid enhancer in the patient's stem cells to restore HbF.</p>`,
      ],
      remember: 'Hemoglobin: "4 chains, 4 hemes, 4 irons, 4 O2s." Carbon monoxide "cheats": it hugs heme 200 times tighter and fools the pulse ox. CO2 travels mostly as bicarbonate.',
    },
    {
      id: 'rbc-lifecycle',
      title: 'Life cycle of a red blood cell',
      figure: 'rbcCycle',
      levels: [
        `<p>A red blood cell lives about 4 months. When it gets old and tired, your <b>spleen</b> and <b>liver</b> take it apart. They save the iron to build new cells. The leftover yellow part leaves your body in your poop, which is part of why poop is brown.</p>`,
        `<p>RBCs live about <b>120 days</b>. Without a nucleus, they can't repair themselves.</p>
<p><b>Making RBCs</b>: when blood oxygen is low (bleeding, high altitude, lung disease), the <b>kidneys</b> release <b>erythropoietin (EPO)</b>. EPO tells the red bone marrow to make more RBCs. More RBCs carry more oxygen, and EPO release falls again. This is <b>negative feedback</b>.</p>
<p>Making RBCs requires <b>iron</b>, <b>vitamin B12</b>, <b>folic acid</b> and protein.</p>
<p><b>Breaking down RBCs</b>: old RBCs are eaten by macrophages, mostly in the <b>spleen</b> and <b>liver</b>.</p>
<ul>
<li>Globin → amino acids, reused.</li>
<li>Iron → saved and reused.</li>
<li>Heme (without iron) → <b>bilirubin</b>, a yellow pigment, sent to the liver and out in bile.</li>
</ul>`,
        `<p><b>Iron handling</b>: iron is absorbed in the duodenum, carried in blood by <b>transferrin</b>, and stored as <b>ferritin</b> (and hemosiderin) in the liver, spleen and marrow. Most daily iron comes from recycling old RBCs, not diet.</p>
<p><b>Heme breakdown</b>: heme → <b>biliverdin</b> (green) → <b>unconjugated (indirect) bilirubin</b>, which is fat-soluble and carried by albumin to the liver → the liver attaches glucuronic acid, making <b>conjugated (direct) bilirubin</b> (water-soluble) → secreted in bile → gut bacteria convert it to <b>urobilinogen</b> → <b>stercobilin</b> (brown feces) and some urobilin (yellow urine).</p>
<p><b>Jaundice</b> (yellow skin and sclera) happens when bilirubin builds up:</p>
<ul>
<li><b>Prehepatic</b> (hemolytic): too much RBC breakdown; mostly unconjugated bilirubin.</li>
<li><b>Hepatic</b>: liver can't process it (hepatitis, cirrhosis).</li>
<li><b>Posthepatic</b> (obstructive): bile can't leave (gallstone, tumor); conjugated bilirubin backs up, giving <b>dark urine</b> and <b>pale, clay-colored stools</b>.</li>
</ul>
<p>A high <b>reticulocyte count</b> shows the marrow is actively replacing lost or destroyed RBCs.</p>`,
        `<p><b>Newborn jaundice</b>: newborns break down HbF-rich RBCs quickly and have an immature liver enzyme, so bilirubin rises. Jaundice in the <b>first 24 hours</b> is never normal (suspect hemolysis, such as Rh or ABO incompatibility). High unconjugated bilirubin can cross the blood-brain barrier and cause <b>kernicterus</b>. Treatment: frequent feeding (bilirubin leaves in stool) and <b>phototherapy</b> (cover the eyes and genitals, expose maximum skin, monitor temperature and hydration).</p>
<p><b>Iron studies</b>:</p>
<ul>
<li><b>Ferritin</b> reflects iron stores; low ferritin is the most specific sign of iron deficiency. Ferritin also rises with inflammation, which can mask deficiency.</li>
<li>Iron deficiency: low serum iron, low ferritin, <b>high TIBC</b> (more empty transferrin).</li>
</ul>
<p><b>Polycythemia</b> (too many RBCs): secondary polycythemia from chronic hypoxia (COPD, high altitude, smoking) or testosterone therapy; polycythemia vera is a marrow cancer (JAK2 mutation). Thick blood raises clot and stroke risk; treatments include phlebotomy and hydration.</p>`,
        `<p><b>Hepcidin</b>, a liver hormone, is the master regulator of iron: it binds and degrades <b>ferroportin</b>, the only cellular iron exporter, trapping iron in enterocytes and macrophages. Hepcidin rises with iron loading and inflammation (via IL-6/STAT3), explaining <b>anemia of inflammation</b> (low serum iron despite adequate stores). Erythroferrone from erythroblasts suppresses hepcidin when erythropoiesis is active. Hereditary hemochromatosis (HFE C282Y) results from inappropriately low hepcidin.</p>
<p>RBC removal involves <b>eryptosis</b> signals: aging cells expose phosphatidylserine, lose CD47 ("don't eat me") function and accumulate band 3 clusters that bind natural antibodies, all flagging them for splenic macrophages. Splenic red pulp also filters rigid cells through interendothelial slits about 1 micrometer wide, a mechanical quality control that removes sickled and spherocytic cells.</p>
<p>Hypoxia sensing for EPO uses <b>HIF prolyl hydroxylases</b> (2019 Nobel Prize). HIF-PH inhibitors (daprodustat, approved by the FDA in 2023 for dialysis patients; roxadustat elsewhere) stabilize HIF to raise endogenous EPO and improve iron use.</p>`,
      ],
      remember: 'RBC life: "120 days, then the spleen slays." Bilirubin path: "Heme → Biliverdin (green) → Bilirubin (yellow) → Stercobilin (brown poop)": the color of a healing bruise. Obstructive jaundice: "dark pee, pale poo."',
    },
    {
      id: 'anemia',
      title: 'Anemia',
      levels: [
        `<p><b>Anemia</b> means your blood can't carry enough oxygen. Maybe you don't have enough red cells, or they don't have enough hemoglobin. People with anemia feel very tired, look pale, and get out of breath easily. Eating iron-rich food like meat, beans and spinach helps some kinds.</p>`,
        `<p><b>Anemia</b> is a lower than normal ability of blood to carry oxygen. Three main causes:</p>
<ul>
<li><b>Blood loss</b> (bleeding, heavy periods).</li>
<li><b>Not enough RBCs made</b> (lack of iron, B12 or folate; kidney disease; bone marrow failure).</li>
<li><b>Too many RBCs destroyed</b> (<b>hemolytic</b> anemia, such as sickle cell disease).</li>
</ul>
<p>Common signs: <b>fatigue</b>, weakness, <b>pallor</b>, shortness of breath, fast heart rate, dizziness and cold hands and feet.</p>
<p><b>Iron deficiency anemia</b> is the most common type worldwide.</p>`,
        `<table><tr><th>Anemia</th><th>Cause</th><th>RBC size</th><th>Clues</th></tr>
<tr><td>Iron deficiency</td><td>Blood loss, poor intake, pregnancy</td><td>Small, pale (microcytic, hypochromic)</td><td>Low ferritin, spoon nails, pica (craving ice)</td></tr>
<tr><td>Pernicious (B12)</td><td>No intrinsic factor (autoimmune) so B12 isn't absorbed</td><td>Large (macrocytic, megaloblastic)</td><td>Smooth beefy red tongue, numbness, balance problems</td></tr>
<tr><td>Folate deficiency</td><td>Poor diet, alcohol use, pregnancy</td><td>Large</td><td>No nerve damage; prevents neural tube defects</td></tr>
<tr><td>Aplastic</td><td>Marrow failure (drugs, radiation, autoimmune)</td><td>Normal</td><td>Low everything (pancytopenia)</td></tr>
<tr><td>Hemolytic</td><td>RBCs destroyed early</td><td>Varies</td><td>Jaundice, high reticulocytes, big spleen</td></tr>
<tr><td>Sickle cell</td><td>Inherited HbS (one amino acid change in beta globin)</td><td>Sickled</td><td>Pain crises, infections, strokes</td></tr>
<tr><td>Thalassemia</td><td>Inherited low globin chain production</td><td>Small</td><td>Mediterranean, Asian, African ancestry</td></tr></table>
<p><b>MCV</b> (mean corpuscular volume) sorts anemias by size: low (under 80 fL) microcytic, normal (80 to 100), high (over 100) macrocytic.</p>`,
        `<p><b>Iron supplements</b>: best absorbed on an empty stomach with <b>vitamin C</b> (orange juice); avoid taking with milk, antacids, tea or coffee. Expect <b>dark green or black stools</b> and constipation; liquid iron stains teeth (use a straw, rinse). Keep out of children's reach: iron overdose is a leading cause of poisoning deaths in young children. IV iron carries a small risk of anaphylaxis.</p>
<p><b>Pernicious anemia</b> requires lifelong <b>B12 injections</b> (or high-dose oral B12) because the lack of intrinsic factor blocks normal absorption. Also seen after gastric bypass or stomach removal and with long-term metformin or PPI use. Nerve damage can become permanent if untreated.</p>
<p><b>Sickle cell crisis</b> care: <b>Hydration</b> (IV fluids), <b>Oxygen</b> if hypoxic, and <b>Pain control</b> with scheduled opioids (do not undertreat). Avoid cold, high altitude, dehydration and strenuous exertion. Watch for <b>acute chest syndrome</b> (fever, chest pain, new infiltrate: an emergency) and stroke. Functional asplenia means high infection risk: keep vaccines current; children take daily penicillin prophylaxis. Hydroxyurea raises HbF and reduces crises.</p>`,
        `<p>Sickle cell disease results from a single <b>Glu6Val</b> substitution in beta globin; deoxy-HbS exposes a hydrophobic valine that docks into a pocket on an adjacent tetramer, nucleating 14-strand polymer fibers. Polymerization has a steep concentration dependence with a <b>delay time</b>: if RBCs traverse the microcirculation faster than the delay time, they reoxygenate before sickling, which is why small increases in HbF (which does not copolymerize) or decreased mean corpuscular Hb concentration have large clinical effects. Downstream pathology includes hemolysis-driven NO depletion, endothelial activation and neutrophil and platelet adhesion.</p>
<p>Treatments targeting these steps: hydroxyurea (HbF induction), L-glutamine (oxidative stress), crizanlizumab (anti-P-selectin; its confirmatory STAND trial failed). Voxelotor, an HbS polymerization inhibitor, was withdrawn worldwide in 2024 after excess deaths and vaso-occlusive events in follow-up studies. Curative options include matched sibling stem cell transplant and the 2023 gene therapies Casgevy (CRISPR HbF induction) and Lyfgenia (lentiviral anti-sickling beta globin), both requiring myeloablative conditioning, which limits access.</p>`,
      ],
      clinical: `<p><b>Iron deficiency in an adult man or postmenopausal woman means "find the bleed."</b> The most important cause to rule out is slow gastrointestinal blood loss, including colon cancer. Supplements treat the anemia but not the cause, so iron deficiency usually prompts a GI workup.</p>`,
      remember: 'Microcytic anemias "TAILS": Thalassemia, Anemia of chronic disease, Iron deficiency, Lead poisoning, Sideroblastic. Sickle crisis care "HOP": Hydration, Oxygen, Pain control. B12 needs Intrinsic Factor: "No IF, no B12."',
    },
  ],
  flashcards: [
    { front: 'RBC shape and why it matters', back: 'Biconcave disc: large surface area for gas exchange and flexibility to squeeze through capillaries.' },
    { front: 'What do mature RBCs lack?', back: 'A nucleus and mitochondria (so they can\'t divide and don\'t use the O2 they carry).' },
    { front: 'Hemoglobin structure', back: '4 globin chains (adult: 2 alpha, 2 beta), each with a heme containing iron. Carries 4 O2.' },
    { front: 'How is most CO2 carried in blood?', back: 'As bicarbonate (about 70%), made in RBCs by carbonic anhydrase.' },
    { front: 'Why can pulse oximetry mislead in CO poisoning?', back: 'It reads carboxyhemoglobin as oxyhemoglobin, showing a falsely normal SpO2.' },
    { front: 'RBC life span', back: 'About 120 days.' },
    { front: 'Regulation of RBC production', back: 'Low O2 → kidneys release EPO → marrow makes more RBCs → O2 rises → less EPO (negative feedback).' },
    { front: 'Nutrients needed to make RBCs', back: 'Iron, vitamin B12, folic acid, protein.' },
    { front: 'Iron transport and storage proteins', back: 'Transferrin carries iron in blood; ferritin stores it.' },
    { front: 'Fate of heme', back: 'Heme → biliverdin → bilirubin → liver conjugates → bile → stercobilin (brown stool).' },
    { front: 'Signs of obstructive jaundice', back: 'Dark urine, pale clay-colored stools, itching, yellow skin and sclera.' },
    { front: 'Jaundice in the first 24 hours of life', back: 'Pathologic (suspect hemolysis such as Rh or ABO incompatibility); never normal.' },
    { front: 'Iron deficiency anemia labs', back: 'Low Hgb, low MCV (microcytic), low ferritin, high TIBC.' },
    { front: 'Pernicious anemia cause and treatment', back: 'Lack of intrinsic factor so B12 isn\'t absorbed; lifelong B12 injections (or high-dose oral).' },
    { front: 'Teaching for oral iron', back: 'Take with vitamin C on empty stomach, avoid milk and antacids; dark stools and constipation expected; straw for liquid iron.' },
    { front: 'Sickle cell crisis priorities', back: 'Hydration, oxygen if hypoxic, pain control (opioids). Watch for acute chest syndrome.' },
    { front: 'Cause of sickle cell disease', back: 'HbS: a single amino acid change (glutamate to valine) in beta globin; autosomal recessive.' },
  ],
};
