export default {
  id: 'blood-composition',
  title: 'Blood: Composition and Formation',
  summary: 'What blood is made of, what plasma carries, normal lab values, and how bone marrow makes every blood cell.',
  objectives: [
    'List the functions of blood and its normal physical characteristics.',
    'Describe the formed elements and the composition of plasma.',
    'Interpret hematocrit and a basic complete blood count.',
    'Describe hematopoiesis and the growth factors that control it.',
  ],
  sections: [
    {
      id: 'blood-overview',
      title: 'What blood is made of',
      figure: 'bloodComposition',
      levels: [
        `<p><b>Blood</b> is the red river inside you. Your heart pumps it everywhere. It carries air (oxygen) and food to every part of your body and takes the trash away. It has tiny <b>red cells</b> that carry oxygen, <b>white cells</b> that fight germs, and <b>platelets</b> that patch up cuts. They all float in a yellow liquid called <b>plasma</b>.</p>`,
        `<p>Blood is a <b>connective tissue</b> with a liquid matrix. An adult has about <b>5 liters</b> (about 7 to 8% of body weight).</p>
<p>If you spin blood in a tube, it separates into three layers:</p>
<ul>
<li><b>Plasma</b> (top, about <b>55%</b>): pale yellow fluid, about 92% water.</li>
<li><b>Buffy coat</b> (thin middle, under 1%): white blood cells and platelets.</li>
<li><b>Erythrocytes</b> (bottom, about <b>45%</b>): red blood cells. This percentage is the <b>hematocrit</b>.</li>
</ul>
<p><b>Functions</b>: transport (oxygen, nutrients, hormones, wastes), regulation (body temperature, pH, fluid volume) and protection (clotting, immunity).</p>
<p>Blood is slightly <b>alkaline</b>, with a normal pH of <b>7.35 to 7.45</b>, and about 38 &deg;C (100.4 &deg;F), a bit warmer than body surface temperature.</p>`,
        `<p><b>Formed elements</b>:</p>
<ul>
<li><b>Erythrocytes</b> (RBCs): about 4.2 to 6.1 million per microliter. Carry O<sub>2</sub> and some CO<sub>2</sub>.</li>
<li><b>Leukocytes</b> (WBCs): about 5,000 to 10,000 per microliter. Defense.</li>
<li><b>Platelets</b> (thrombocytes): about 150,000 to 400,000 per microliter. Cell fragments for hemostasis.</li>
</ul>
<p><b>Plasma</b> composition:</p>
<ul>
<li>Water (about 92%), the solvent.</li>
<li><b>Plasma proteins</b> (about 7%), mostly made by the liver:
  <ul>
  <li><b>Albumin</b> (about 54 to 60%): the main source of <b>colloid osmotic (oncotic) pressure</b>, which holds water in vessels; also a carrier for drugs, hormones, fatty acids and bilirubin.</li>
  <li><b>Globulins</b> (about 36%): alpha and beta globulins transport lipids and metals; gamma globulins are <b>antibodies</b> (made by plasma cells, not the liver).</li>
  <li><b>Fibrinogen</b> (about 4%): clotting protein. Plasma without fibrinogen and clotting factors is <b>serum</b>.</li>
  </ul></li>
<li>Other solutes (about 1%): electrolytes, nutrients, gases, hormones, wastes such as urea and creatinine.</li>
</ul>
<p>Blood is about 4.5 to 5.5 times more <b>viscous</b> than water, mainly because of RBCs. More RBCs (higher hematocrit) means thicker blood.</p>`,
        `<p><b>Reading a CBC</b> (typical adult ranges; labs vary):</p>
<table><tr><th>Test</th><th>Normal</th><th>Think about</th></tr>
<tr><td>Hemoglobin (Hgb)</td><td>Men 14 to 18, women 12 to 16 g/dL</td><td>Low: anemia, bleeding. High: dehydration, polycythemia, COPD, smoking</td></tr>
<tr><td>Hematocrit (Hct)</td><td>Men 42 to 52%, women 37 to 47%</td><td>Roughly 3 times Hgb. Rises with dehydration (hemoconcentration), falls with fluid overload</td></tr>
<tr><td>WBC</td><td>5,000 to 10,000/&micro;L</td><td>High: infection, inflammation, steroids, leukemia. Low: chemo, marrow failure</td></tr>
<tr><td>Platelets</td><td>150,000 to 400,000/&micro;L</td><td>Below 50,000: bleeding precautions. Below 20,000: spontaneous bleeding risk</td></tr></table>
<p><b>Albumin</b> normal is about 3.5 to 5.0 g/dL. Low albumin (liver failure, malnutrition, nephrotic syndrome, burns) lowers oncotic pressure, so fluid leaks into tissues: <b>edema</b> and <b>ascites</b>. It also leaves more of a protein-bound drug (such as warfarin or phenytoin) free and active.</p>
<p><b>Draw tips</b>: draw labs from the arm <b>without</b> an IV infusing (or above it per policy), because IV fluid dilutes results. A prolonged tourniquet can falsely raise potassium and hemoglobin.</p>`,
        `<p>Hematocrit is a ratio, not an amount: after acute hemorrhage, whole blood is lost in proportion, so Hct stays near normal until compensatory fluid shift (transcapillary refill) and resuscitation fluids dilute it over hours. This lag is why vital signs, lactate and base deficit, not the initial Hgb, guide early trauma resuscitation.</p>
<p>The Starling model of capillary exchange (hydrostatic versus oncotic pressure) has been revised by the <b>glycocalyx model</b>: the endothelial glycocalyx and the subglycocalyx space set the relevant oncotic gradient, and in most capillaries net absorption at the venous end is minimal, with most filtered fluid returning via lymph. This explains why albumin infusion often fails to pull edema fluid back into vessels and why glycocalyx shedding (sepsis, hypervolemia, hyperglycemia) increases capillary leak. Trials such as ALBIOS and SAFE found no mortality benefit for albumin over crystalloid in most critically ill patients.</p>
<p>Plasma proteomics now measures thousands of proteins at once (aptamer and proximity extension assays), and large biobank studies have linked plasma protein signatures to future disease risk and "organ aging" clocks.</p>`,
      ],
      remember: 'Spun blood: "55 plasma on top, 45 red on the bottom, buffy in the middle." Plasma proteins "AGF": Albumin (holds water), Globulins (antibodies), Fibrinogen (clots). Serum = plasma minus clotting factors.',
    },
    {
      id: 'hematopoiesis',
      title: 'Making blood cells (hematopoiesis)',
      levels: [
        `<p>Your blood cells don't live forever, so your body keeps making new ones. They are made inside your <b>bones</b>, in a soft, spongy middle called <b>bone marrow</b>. It's like a factory that makes millions of new blood cells every second.</p>`,
        `<p><b>Hematopoiesis</b> (hemopoiesis) is the making of blood cells. In adults, it happens in <b>red bone marrow</b>, mostly in flat bones (sternum, hips, ribs, skull, vertebrae) and the ends of long bones.</p>
<p>All blood cells come from one type of stem cell, the <b>hematopoietic stem cell</b> (hemocytoblast). It can become:</p>
<ul>
<li><b>Myeloid</b> cells: RBCs, platelets, and most WBCs (neutrophils, eosinophils, basophils, monocytes).</li>
<li><b>Lymphoid</b> cells: lymphocytes (B cells, T cells, natural killer cells).</li>
</ul>
<p>Before birth, blood is made in the yolk sac, then the liver and spleen, then bone marrow.</p>`,
        `<p><b>Stem cell hierarchy</b>: hematopoietic stem cell (self-renewing, multipotent) → <b>myeloid stem cell</b> or <b>lymphoid stem cell</b> → committed progenitors → mature cells.</p>
<ul>
<li><b>Erythropoiesis</b> (RBCs): proerythroblast → erythroblasts (making hemoglobin) → normoblast ejects its nucleus → <b>reticulocyte</b> (enters blood, matures in 1 to 2 days) → erythrocyte. Takes about 15 days.</li>
<li><b>Thrombopoiesis</b> (platelets): giant <b>megakaryocytes</b> in the marrow shed thousands of platelet fragments.</li>
<li><b>Leukopoiesis</b>: myeloblasts → granulocytes; monoblasts → monocytes; lymphoblasts → lymphocytes (T cells finish maturing in the thymus).</li>
</ul>
<p><b>Hematopoietic growth factors</b> (cytokines):</p>
<ul>
<li><b>Erythropoietin (EPO)</b>: from the <b>kidneys</b> when oxygen is low; drives RBC production.</li>
<li><b>Thrombopoietin (TPO)</b>: from the liver; drives platelet production.</li>
<li><b>Colony-stimulating factors (CSFs)</b> and <b>interleukins</b>: drive WBC production (for example G-CSF for neutrophils).</li>
</ul>
<p>With age, red marrow is replaced by fatty <b>yellow marrow</b>, which can switch back to red when demand is high.</p>`,
        `<p><b>Growth factors as drugs</b>:</p>
<ul>
<li><b>Epoetin alfa / darbepoetin</b> (ESAs) for anemia of chronic kidney disease and some chemotherapy anemia. Check Hgb; holding above about 11 g/dL raises risk of <b>hypertension, clots, stroke and MI</b> (boxed warning). Iron stores must be adequate or the drug won't work.</li>
<li><b>Filgrastim / pegfilgrastim</b> (G-CSF) to shorten neutropenia after chemo. Common side effect: <b>bone pain</b> (marrow expanding); loratadine or NSAIDs may help. Watch for rare splenic rupture (left upper quadrant or shoulder pain).</li>
<li><b>TPO receptor agonists</b> (romiplostim, eltrombopag) for chronic immune thrombocytopenia.</li>
</ul>
<p><b>Bone marrow aspiration and biopsy</b>: usually from the <b>posterior iliac crest</b> (sternum for aspiration only in adults). Afterward, apply pressure, monitor for bleeding and infection, and expect soreness for a few days.</p>
<p><b>Pancytopenia</b> (low RBCs, WBCs and platelets together) suggests a marrow problem: aplastic anemia, leukemia or other infiltration, chemotherapy, or radiation.</p>`,
        `<p>Classical tree models of hematopoiesis (strict multipotent → oligopotent → unipotent steps) have been revised by single-cell RNA sequencing and lineage tracing: differentiation appears as a <b>continuum</b>, with lineage bias established early, and megakaryocyte-biased stem cells able to bypass intermediate progenitors. Native (non-transplant) hematopoiesis in mice is sustained largely by long-lived progenitors rather than frequent stem cell divisions.</p>
<p><b>Clonal hematopoiesis of indeterminate potential (CHIP)</b>: with age, stem cells acquire somatic mutations (DNMT3A, TET2, ASXL1, JAK2) that expand clonally. CHIP is present in over 10% of people over 70, raises blood cancer risk only modestly (about 0.5 to 1% per year) but roughly doubles atherosclerotic cardiovascular risk, likely via inflammatory macrophages (IL-1&beta;/IL-6 signaling in TET2-mutant cells).</p>
<p>The marrow niche (perivascular CXCL12-abundant reticular cells, leptin receptor-positive stromal cells, endothelium, sympathetic nerves) regulates stem cell quiescence and trafficking. Plerixafor, a CXCR4 antagonist, mobilizes stem cells into blood for collection by disrupting CXCL12 retention.</p>`,
      ],
      clinical: `<p><b>Neutropenia is about the absolute neutrophil count (ANC)</b>, not the total WBC. ANC = WBC &times; (% neutrophils + % bands). An ANC below 1,000 is neutropenia and below 500 is severe. A neutropenic client may not show pus or redness, so <b>fever (38 &deg;C or higher) is an emergency</b>: cultures and IV antibiotics within about an hour.</p>`,
      remember: 'EPO comes from the kidney: "Kidneys Keep the red count up." "Never Let Monkeys Eat Bananas" lists WBCs from most to least common: Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils.',
    },
  ],
  flashcards: [
    { front: 'Normal adult blood volume', back: 'About 5 liters (7 to 8% of body weight).' },
    { front: 'Normal blood pH', back: '7.35 to 7.45 (slightly alkaline).' },
    { front: 'Three layers of centrifuged blood', back: 'Plasma (about 55%), buffy coat (WBCs and platelets, under 1%), erythrocytes (about 45%).' },
    { front: 'Hematocrit', back: 'Percentage of blood volume made of RBCs. About 42 to 52% in men, 37 to 47% in women.' },
    { front: 'Most abundant plasma protein and its main job', back: 'Albumin; maintains oncotic (colloid osmotic) pressure, holding water in vessels.' },
    { front: 'Plasma vs serum', back: 'Serum is plasma without fibrinogen and other clotting factors (what remains after blood clots).' },
    { front: 'Where are most plasma proteins made?', back: 'The liver (except gamma globulins, made by plasma cells).' },
    { front: 'Normal WBC count', back: 'About 5,000 to 10,000 per microliter.' },
    { front: 'Normal platelet count', back: 'About 150,000 to 400,000 per microliter.' },
    { front: 'Hematopoiesis', back: 'Formation of blood cells, in red bone marrow in adults.' },
    { front: 'Two stem cell lines from the hematopoietic stem cell', back: 'Myeloid (RBCs, platelets, granulocytes, monocytes) and lymphoid (lymphocytes).' },
    { front: 'Reticulocyte', back: 'Immature RBC that just lost its nucleus; matures in 1 to 2 days in the blood. High counts mean the marrow is responding.' },
    { front: 'Megakaryocyte', back: 'Giant marrow cell that fragments into platelets.' },
    { front: 'Erythropoietin (EPO): source and trigger', back: 'Kidneys, in response to low blood oxygen (hypoxia).' },
    { front: 'G-CSF drugs and key side effect', back: 'Filgrastim, pegfilgrastim; raise neutrophils after chemo. Bone pain.' },
    { front: 'Absolute neutrophil count formula', back: 'WBC x (% neutrophils + % bands). Below 500 is severe neutropenia.' },
    { front: 'Effect of low albumin', back: 'Lower oncotic pressure, so fluid leaks out: edema and ascites. More free drug for protein-bound drugs.' },
  ],
};
