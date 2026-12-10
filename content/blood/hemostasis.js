export default {
  id: 'hemostasis',
  title: 'Hemostasis and Clotting',
  summary: 'How bleeding stops (vascular spasm, platelet plug, coagulation), how clots dissolve, and the bleeding and clotting disorders and drugs nurses manage.',
  objectives: [
    'Describe the three steps of hemostasis.',
    'Outline the coagulation cascade and fibrinolysis.',
    'Relate coagulation tests to anticoagulant drugs and their antidotes.',
    'Recognize hemophilia, DIC, HIT and venous thromboembolism.',
  ],
  sections: [
    {
      id: 'hemostasis-steps',
      title: 'How bleeding stops',
      figure: 'coagulation',
      levels: [
        `<p>When you cut yourself, your body does three things fast. First, the broken blood tube <b>squeezes tight</b> to slow the leak. Second, <b>platelets</b> pile up to plug the hole. Third, sticky threads called <b>fibrin</b> make a net that catches blood cells and turns into a scab. Later, when the skin heals, your body melts the clot away.</p>`,
        `<p><b>Hemostasis</b> means stopping bleeding. It has three steps:</p>
<ol>
<li><b>Vascular spasm</b>: the damaged vessel constricts right away, reducing blood flow.</li>
<li><b>Platelet plug formation</b>: platelets stick to exposed collagen in the vessel wall, get activated, and release chemicals that attract more platelets. This plug works for small breaks.</li>
<li><b>Coagulation</b> (blood clotting): a series of reactions turns the plasma protein <b>fibrinogen</b> into <b>fibrin</b> threads that trap cells and strengthen the plug into a clot.</li>
</ol>
<p>After the vessel heals, the clot is dissolved by <b>fibrinolysis</b>.</p>
<p>Clotting needs <b>calcium</b> and <b>vitamin K</b> (the liver uses vitamin K to make several clotting factors).</p>`,
        `<p><b>Platelet plug</b>: platelets adhere to exposed collagen with the help of <b>von Willebrand factor</b> (vWF), change shape, and release ADP, serotonin and <b>thromboxane A<sub>2</sub></b>, which recruit and activate more platelets (positive feedback). Intact endothelium normally prevents this by releasing <b>prostacyclin</b> and nitric oxide.</p>
<p><b>Coagulation cascade</b> (factors are mostly liver-made proteins, numbered I to XIII):</p>
<ul>
<li><b>Extrinsic pathway</b>: damaged tissue releases <b>tissue factor</b> (factor III), which activates factor VII. Fast (seconds).</li>
<li><b>Intrinsic pathway</b>: triggered by contact with collagen or negatively charged surfaces; factors XII, XI, IX, VIII. Slower (minutes).</li>
<li><b>Common pathway</b>: both activate <b>factor X</b> → Xa converts <b>prothrombin</b> (II) to <b>thrombin</b> → thrombin converts <b>fibrinogen</b> (I) to <b>fibrin</b> → factor XIII cross-links fibrin into a stable mesh.</li>
</ul>
<p>Calcium (factor IV) is needed at many steps. <b>Vitamin K-dependent factors</b>: II, VII, IX, X ("1972").</p>
<p><b>Clot retraction</b> pulls the wound edges together; <b>fibrinolysis</b>: tissue plasminogen activator (<b>tPA</b>) converts plasminogen to <b>plasmin</b>, which digests fibrin. Fibrin fragments include <b>D-dimer</b>.</p>`,
        `<p><b>Coagulation tests and drugs</b>:</p>
<table><tr><th>Drug</th><th>Action</th><th>Monitor</th><th>Reversal</th></tr>
<tr><td><b>Heparin</b> (IV/subQ)</td><td>Boosts antithrombin</td><td><b>aPTT</b> (about 1.5 to 2.5 times control) or anti-Xa</td><td><b>Protamine sulfate</b></td></tr>
<tr><td>Enoxaparin (LMWH)</td><td>Mainly anti-Xa</td><td>Platelets, renal function; usually no routine labs</td><td>Protamine (partial)</td></tr>
<tr><td><b>Warfarin</b> (oral)</td><td>Blocks vitamin K-dependent factors</td><td><b>PT/INR</b> (target usually 2 to 3)</td><td><b>Vitamin K</b>; 4-factor PCC if bleeding</td></tr>
<tr><td>Apixaban, rivaroxaban</td><td>Direct Xa inhibitors</td><td>No routine labs</td><td>Andexanet alfa or PCC</td></tr>
<tr><td>Dabigatran</td><td>Direct thrombin inhibitor</td><td>No routine labs</td><td>Idarucizumab</td></tr>
<tr><td>Alteplase (tPA)</td><td>Dissolves clots</td><td>Neuro checks, bleeding</td><td>Stop infusion; cryoprecipitate</td></tr></table>
<p><b>Warfarin teaching</b>: keep vitamin K intake (leafy greens) <b>consistent</b>, not zero; many drug and herb interactions (antibiotics, NSAIDs, ginkgo, garlic); report bleeding; regular INR checks; avoid in pregnancy. Warfarin takes days to work, so it is "bridged" with heparin when starting.</p>
<p><b>Subcutaneous heparin/enoxaparin</b>: inject in the abdomen at least 2 inches from the navel, don't aspirate or rub; leave the air bubble in prefilled enoxaparin syringes.</p>`,
        `<p>The classic intrinsic/extrinsic cascade describes test-tube clotting (and the PT and aPTT assays) but not physiology. The <b>cell-based model</b> describes three overlapping phases on cell surfaces: <b>initiation</b> (tissue factor-bearing cells generate small amounts of FXa and thrombin), <b>amplification</b> (thrombin activates platelets and cofactors V and VIII and factor XI), and <b>propagation</b> (tenase and prothrombinase complexes on activated platelet phosphatidylserine produce a thrombin burst). This explains why factor XII deficiency causes no bleeding despite a long aPTT, while factor VIII and IX deficiencies cause severe hemophilia.</p>
<p>Because FXI contributes more to thrombosis than to hemostasis, it is a target for "safer" anticoagulants: abelacimab and osocimab (antibodies), asundexian and milvexian (oral small molecules). Asundexian was inferior to apixaban for stroke prevention in atrial fibrillation (OCEANIC-AF, stopped in 2023), but FXI programs continue in other settings.</p>
<p>Natural anticoagulants hold the cascade in check: <b>antithrombin</b> (enhanced by heparin's pentasaccharide), the <b>protein C/protein S</b> system (activated by thrombin bound to thrombomodulin, inactivating Va and VIIIa), and tissue factor pathway inhibitor. Factor V Leiden (resistance to activated protein C) is the most common inherited thrombophilia in people of European ancestry.</p>`,
      ],
      remember: 'Vitamin K factors: "1972" (factors 10, 9, 7, 2). "PT/INR for WarfaRIN (PT = Patient Taking warfarin); aPTT for heParin (the Ps go together)." Antidotes: "Hep → Protamine; Warfarin → vitamin K."',
    },
    {
      id: 'clotting-disorders',
      title: 'Bleeding and clotting disorders',
      levels: [
        `<p>Sometimes blood doesn't clot well, so even a small cut keeps bleeding. That's <b>hemophilia</b>. Other times blood clots when it shouldn't, like a clump in a leg vein. That clot can break off and travel to the lungs, which is very dangerous. Moving your legs and walking helps prevent that.</p>`,
        `<p><b>Bleeding disorders</b>:</p>
<ul>
<li><b>Hemophilia</b>: an inherited lack of a clotting factor (<b>hemophilia A</b>: factor VIII, most common; <b>hemophilia B</b>: factor IX). It is <b>X-linked recessive</b>, so it mostly affects males. Bleeding into joints and muscles is common.</li>
<li><b>Von Willebrand disease</b>: the most common inherited bleeding disorder; affects both sexes; causes nosebleeds, heavy periods and easy bruising.</li>
<li><b>Vitamin K deficiency</b>: newborns get a vitamin K shot at birth because their gut lacks the bacteria that make it.</li>
<li><b>Liver disease</b> reduces clotting factor production.</li>
</ul>
<p><b>Clotting disorders</b>:</p>
<ul>
<li><b>Thrombus</b>: a clot attached in an unbroken vessel. <b>Embolus</b>: a clot (or fat, air) that travels.</li>
<li><b>Deep vein thrombosis (DVT)</b>: clot in a deep leg vein. It can break off and cause a <b>pulmonary embolism (PE)</b>.</li>
</ul>`,
        `<p><b>Virchow's triad</b>: three factors that promote venous thrombosis:</p>
<ul>
<li><b>Stasis</b> of blood (immobility, long flights, atrial fibrillation, heart failure).</li>
<li><b>Endothelial injury</b> (surgery, trauma, IV catheters, smoking).</li>
<li><b>Hypercoagulability</b> (cancer, pregnancy, estrogen therapy, inherited conditions such as factor V Leiden, dehydration).</li>
</ul>
<p><b>DVT signs</b>: one-sided calf or thigh swelling, warmth, redness, pain; many are silent. <b>PE signs</b>: sudden shortness of breath, chest pain worse with breathing, tachycardia, anxiety, low SpO<sub>2</sub>, coughing blood.</p>
<p><b>Disseminated intravascular coagulation (DIC)</b>: a severe illness (sepsis, trauma, obstetric emergencies, cancer) triggers widespread clotting that <b>uses up</b> platelets and clotting factors, so the person both clots and bleeds. Labs: low platelets, low fibrinogen, long PT and aPTT, high D-dimer.</p>
<p><b>Heparin-induced thrombocytopenia (HIT)</b>: an immune reaction to heparin, usually 5 to 10 days after starting, causing a drop in platelets <b>and</b> new clots.</p>`,
        `<p><b>VTE prevention</b>: early ambulation, leg exercises, hydration, <b>sequential compression devices</b> (not on a leg with a known DVT), and anticoagulant prophylaxis per risk scores. Teach travelers to walk and flex their calves.</p>
<p><b>Suspected DVT</b>: do not massage the leg; report, elevate per orders; diagnosis by compression ultrasound (D-dimer is useful to <b>rule out</b> in low-risk clients because it is sensitive but not specific).</p>
<p><b>Suspected PE</b>: raise the head of the bed, give oxygen, call the rapid response team, stay with the client, prepare for CT pulmonary angiography and anticoagulation (thrombolytics if massive).</p>
<p><b>HIT</b>: suspect when platelets fall by more than 50% after about 5 days of heparin. <b>Stop all heparin</b> (including flushes and enoxaparin), start a non-heparin anticoagulant (argatroban, fondaparinux, or a DOAC), and document a heparin allergy. Do not give platelets routinely.</p>
<p><b>DIC</b>: treat the cause; replace platelets, plasma, cryoprecipitate (fibrinogen) for bleeding; bleeding precautions; monitor for oozing from IV sites and gums, hematuria and organ ischemia.</p>
<p><b>Hemophilia</b>: replace the missing factor; for a joint bleed use RICE (rest, ice, compression, elevation); avoid aspirin, NSAIDs and IM injections; contact sports are discouraged.</p>`,
        `<p>Hemophilia care has changed rapidly. <b>Emicizumab</b>, a bispecific antibody bridging FIXa and FX, mimics factor VIII cofactor function, is given subcutaneously weekly to monthly, and works despite FVIII inhibitors (alloantibodies that occur in about 30% of severe hemophilia A patients on replacement). It interferes with aPTT-based assays, so FVIII activity must be measured with chromogenic bovine assays. "Rebalancing" agents lower natural anticoagulants instead: concizumab and marstacimab (anti-TFPI antibodies, approved 2024) and fitusiran (siRNA against antithrombin, approved 2025). AAV gene therapies are approved for hemophilia B (etranacogene dezaparvovec) and A (valoctocogene roxaparvovec), though FVIII expression from the latter declines over years.</p>
<p>HIT is caused by IgG antibodies against <b>platelet factor 4 (PF4)/heparin</b> complexes that activate platelets via Fc&gamma;RIIa, generating procoagulant microparticles and thrombin. The same anti-PF4 mechanism, without heparin, underlies <b>vaccine-induced immune thrombotic thrombocytopenia</b> (VITT), seen after adenoviral-vector COVID-19 vaccines, and spontaneous HIT. Diagnosis combines the 4Ts score, PF4 immunoassay and functional assays (serotonin release assay).</p>`,
      ],
      clinical: `<p><b>Never massage a calf that might have a clot.</b> Calf pain, swelling and warmth on one side in a postoperative or immobile client suggests DVT. Massaging can dislodge the clot into the lungs. If the same client suddenly becomes short of breath with chest pain and a racing heart, treat it as a pulmonary embolism and call for help.</p>`,
      remember: 'Virchow\'s triad: "SHE": Stasis, Hypercoagulability, Endothelial injury. Hemophilia A = factor eight ("A-ight"); B = factor nine ("Be-nine"). DIC = "Death Is Coming": clotting everywhere uses up the factors, so then bleeding everywhere.',
    },
  ],
  flashcards: [
    { front: 'Three steps of hemostasis', back: 'Vascular spasm, platelet plug formation, coagulation.' },
    { front: 'Role of von Willebrand factor', back: 'Helps platelets stick to exposed collagen.' },
    { front: 'Thromboxane A2', back: 'Released by activated platelets; causes vasoconstriction and platelet aggregation. Blocked by aspirin.' },
    { front: 'Extrinsic pathway trigger', back: 'Tissue factor (factor III) released by damaged tissue; activates factor VII.' },
    { front: 'Common pathway', back: 'Factor X → Xa; prothrombin → thrombin; fibrinogen → fibrin; factor XIII cross-links fibrin.' },
    { front: 'Vitamin K-dependent clotting factors', back: 'II, VII, IX, X ("1972").' },
    { front: 'Fibrinolysis', back: 'tPA converts plasminogen to plasmin, which digests fibrin. D-dimer is a breakdown product.' },
    { front: 'Heparin: lab and antidote', back: 'aPTT (or anti-Xa); protamine sulfate.' },
    { front: 'Warfarin: lab and antidote', back: 'PT/INR (usual goal 2 to 3); vitamin K (PCC for serious bleeding).' },
    { front: 'Warfarin diet teaching', back: 'Keep vitamin K (green leafy vegetables) intake consistent, not eliminated.' },
    { front: 'Hemophilia A vs B', back: 'A: factor VIII deficiency (most common). B: factor IX. Both X-linked recessive.' },
    { front: 'Most common inherited bleeding disorder', back: 'Von Willebrand disease.' },
    { front: 'Thrombus vs embolus', back: 'Thrombus: clot attached in a vessel. Embolus: a traveling clot or other mass.' },
    { front: 'Virchow\'s triad', back: 'Stasis, endothelial injury, hypercoagulability.' },
    { front: 'Signs of pulmonary embolism', back: 'Sudden dyspnea, pleuritic chest pain, tachycardia, anxiety, low SpO2, possible hemoptysis.' },
    { front: 'DIC labs', back: 'Low platelets and fibrinogen, prolonged PT and aPTT, high D-dimer.' },
    { front: 'HIT management', back: 'Stop all heparin including flushes; start a non-heparin anticoagulant such as argatroban.' },
  ],
};
