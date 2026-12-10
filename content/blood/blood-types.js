export default {
  id: 'blood-types',
  title: 'Blood Types and Transfusion',
  summary: 'ABO and Rh antigens and antibodies, compatibility, hemolytic disease of the newborn, and safe transfusion practice.',
  objectives: [
    'Explain how ABO and Rh blood types are determined by surface antigens.',
    'Predict donor and recipient compatibility, including universal donors and recipients.',
    'Explain hemolytic disease of the newborn and the role of Rh immune globulin.',
    'Describe nursing responsibilities and reactions in blood transfusion.',
  ],
  sections: [
    {
      id: 'abo-rh',
      title: 'ABO and Rh blood groups',
      figure: 'bloodTypes',
      levels: [
        `<p>Everyone's red blood cells wear tiny name tags. Some have an <b>A</b> tag, some have a <b>B</b> tag, some have both (<b>AB</b>), and some have none (<b>O</b>). Your body knows its own tags. If blood with the wrong tags gets in, your body attacks it. That's why doctors check your blood type before giving you someone else's blood.</p>`,
        `<p>Blood type depends on <b>antigens</b> (marker molecules) on the surface of RBCs.</p>
<p><b>ABO system</b>:</p>
<table><tr><th>Type</th><th>Antigen on RBC</th><th>Antibodies in plasma</th><th>Can receive RBCs from</th></tr>
<tr><td>A</td><td>A</td><td>Anti-B</td><td>A, O</td></tr>
<tr><td>B</td><td>B</td><td>Anti-A</td><td>B, O</td></tr>
<tr><td>AB</td><td>A and B</td><td>None</td><td>A, B, AB, O</td></tr>
<tr><td>O</td><td>None</td><td>Anti-A and anti-B</td><td>O only</td></tr></table>
<ul>
<li><b>Type O negative</b> is the <b>universal donor</b> (for red cells).</li>
<li><b>Type AB positive</b> is the <b>universal recipient</b>.</li>
</ul>
<p><b>Rh system</b>: if your RBCs have the <b>Rh (D) antigen</b>, you are Rh <b>positive</b> (about 85% of people). If not, you are Rh <b>negative</b>.</p>`,
        `<p><b>Agglutination</b>: if mismatched blood is given, the recipient's antibodies bind the donor RBC antigens, causing clumping (<b>agglutination</b>) and destruction (<b>hemolysis</b>). Free hemoglobin can damage the kidneys.</p>
<p><b>Inheritance</b>: A and B alleles are <b>codominant</b>; O is recessive. Type A can be AA or AO; type O is OO. Two type A parents (AO x AO) can have a type O child.</p>
<p><b>Key difference between ABO and Rh antibodies</b>:</p>
<ul>
<li>Anti-A and anti-B antibodies appear in early infancy without exposure to foreign blood (triggered by similar antigens on gut bacteria). They are <b>IgM</b> and do not cross the placenta.</li>
<li>Anti-Rh (anti-D) antibodies form <b>only after</b> an Rh-negative person is <b>exposed</b> to Rh-positive blood (transfusion or pregnancy). They are <b>IgG</b> and <b>can cross the placenta</b>.</li>
</ul>
<p><b>Hemolytic disease of the newborn (HDN)</b> (erythroblastosis fetalis): an Rh-negative mother carrying an Rh-positive baby is exposed to fetal blood at delivery and makes anti-D antibodies. In a <b>later</b> Rh-positive pregnancy, those IgG antibodies cross the placenta and destroy fetal RBCs, causing anemia, jaundice and, if severe, heart failure and swelling (hydrops fetalis).</p>`,
        `<p><b>Preventing Rh disease</b>: give <b>Rh immune globulin</b> (RhoGAM, anti-D) to Rh-negative, unsensitized mothers:</p>
<ul>
<li>At about <b>28 weeks</b> of pregnancy.</li>
<li>Within <b>72 hours after delivery</b> if the baby is Rh-positive.</li>
<li>After any event that can mix blood: miscarriage, abortion, ectopic pregnancy, amniocentesis, abdominal trauma, bleeding.</li>
</ul>
<p>RhoGAM is given <b>IM to the mother</b>, never to the baby. It removes fetal Rh-positive cells before the mother's immune system notices them. It is a blood product, so explain and get consent per policy.</p>
<p><b>Indirect Coombs test</b> (antibody screen) checks the mother's blood for anti-D; <b>direct Coombs test</b> checks whether the baby's (or transfusion recipient's) RBCs are coated with antibodies.</p>
<p><b>ABO incompatibility</b> (mother type O, baby A or B) is more common than Rh disease but usually milder, causing early newborn jaundice.</p>`,
        `<p>ABO antigens are carbohydrate structures built on the <b>H antigen</b> by glycosyltransferases: the A allele adds N-acetylgalactosamine, the B allele adds galactose, and the O allele has a frameshift giving a nonfunctional enzyme, leaving unmodified H. The rare <b>Bombay phenotype</b> (hh, lacking H) produces anti-H and can only receive Bombay blood. ABO antigens are also expressed on endothelium and secreted in body fluids (FUT2 "secretor" status), which links ABO type to von Willebrand factor levels (type O has about 25% lower vWF, slightly more bleeding, less thrombosis) and to susceptibility to norovirus and some other infections.</p>
<p>The Rh locus has two homologous genes, <b>RHD</b> and <b>RHCE</b>; most European-ancestry D-negative people have a complete RHD deletion, while many African-ancestry D-negative people carry inactive RHD pseudogenes. Partial and weak D variants complicate RhIG decisions and are increasingly resolved by RHD genotyping. Cell-free fetal DNA testing of maternal plasma can determine fetal RHD status, allowing targeted RhIG only when the fetus is D-positive. Enzymatic conversion of A and B RBCs to O (bacterial glycosidases from the gut microbiome) is an active research area for universal donor blood.</p>`,
      ],
      remember: 'Your plasma "hates" what your cells don\'t have: type A cells, anti-B plasma. "O gives to all (universal donor), AB takes from all (universal recipient)." RhoGAM: "Rh-negative MOM gets it at 28 weeks and within 72 hours."',
    },
    {
      id: 'transfusion',
      title: 'Blood transfusion',
      levels: [
        `<p>If someone loses a lot of blood, they can get blood from a kind <b>donor</b>. Before giving it, nurses check very carefully that the blood type matches. While the blood goes in, the nurse watches the person closely to make sure their body is okay with the new blood.</p>`,
        `<p>A <b>transfusion</b> gives a person blood or blood parts from a donor. Common products:</p>
<ul>
<li><b>Packed red blood cells (PRBCs)</b>: for anemia and blood loss. One unit raises Hgb about <b>1 g/dL</b>.</li>
<li><b>Platelets</b>: for very low platelets or bleeding.</li>
<li><b>Fresh frozen plasma (FFP)</b>: replaces clotting factors.</li>
<li><b>Cryoprecipitate</b>: concentrated fibrinogen and some factors.</li>
</ul>
<p>Before a transfusion, the lab does a <b>type and crossmatch</b>, mixing donor cells with the patient's plasma to check for reactions.</p>
<p>Some people refuse transfusions for religious or personal reasons (for example, many Jehovah's Witnesses). Respect their choices and discuss alternatives.</p>`,
        `<p><b>Plasma compatibility is the reverse of red cell compatibility</b>: plasma contains antibodies, so <b>AB plasma</b> is the universal plasma donor and type O patients can receive plasma of any ABO type.</p>
<p><b>Transfusion reactions</b>:</p>
<ul>
<li><b>Acute hemolytic</b> (ABO mismatch, usually clerical error): fever, chills, low back or flank pain, chest tightness, hypotension, dark urine, sense of doom. Can cause DIC and kidney failure. Often in the <b>first 15 minutes</b>.</li>
<li><b>Febrile non-hemolytic</b>: fever and chills from donor WBC cytokines; most common; reduced by leukoreduction.</li>
<li><b>Allergic</b>: hives, itching; severe cases are anaphylaxis (bronchospasm, hypotension).</li>
<li><b>Circulatory overload (TACO)</b>: dyspnea, crackles, hypertension, JVD; risk in elderly and heart failure.</li>
<li><b>Transfusion-related acute lung injury (TRALI)</b>: sudden respiratory distress within 6 hours with low or normal BP and noncardiogenic pulmonary edema.</li>
<li><b>Delayed hemolytic</b> (days later) and infection transmission (rare with modern screening).</li>
</ul>`,
        `<p><b>Giving PRBCs safely</b>:</p>
<ol>
<li>Verify the order, consent and baseline vital signs (including temperature).</li>
<li>Use an <b>18- to 20-gauge</b> IV (larger for rapid transfusion; smaller is acceptable when needed) and a <b>blood administration set with a filter</b>.</li>
<li>Prime and run only with <b>0.9% normal saline</b>; never dextrose (hemolysis) or lactated Ringer's (calcium can cause clotting) in the same line, and no medications.</li>
<li><b>Two qualified people</b> check the patient's identity (two identifiers), blood type, unit number and expiration at the bedside.</li>
<li>Start <b>slowly</b> and <b>stay with the client for the first 15 minutes</b>; recheck vital signs after 15 minutes and per policy.</li>
<li>Complete within <b>4 hours</b> of spiking the bag.</li>
</ol>
<p><b>If a reaction is suspected</b>: <b>STOP the transfusion</b>, keep the IV open with new tubing and normal saline, stay with the client, check vitals, notify the provider and blood bank, send the bag and tubing to the lab, and collect blood and urine samples as ordered. For TACO, also sit the client upright and expect diuretics.</p>
<p><b>Massive transfusion</b> can cause <b>hypocalcemia</b> (citrate preservative binds calcium), hyperkalemia, hypothermia (use a blood warmer) and dilutional coagulopathy.</p>`,
        `<p>Restrictive transfusion thresholds are now standard: trials (TRICC, FOCUS, TRISS, TRACS and others) and AABB guidelines support transfusing most hospitalized stable adults at Hgb below <b>7 g/dL</b> (8 for cardiac surgery or preexisting cardiovascular disease). The 2023 MINT trial in acute myocardial infarction with anemia found a nonsignificant trend favoring a liberal (Hgb 10) strategy, so MI is an area of ongoing debate. <b>Patient blood management</b> combines restrictive thresholds, preoperative anemia treatment (IV iron), cell salvage and tranexamic acid.</p>
<p>In trauma, balanced resuscitation with plasma, platelets and RBCs in about 1:1:1 ratios (PROPPR) and prehospital plasma or <b>whole blood</b> (low-titer group O whole blood) aim to prevent trauma-induced coagulopathy. Tranexamic acid given within 3 hours reduces bleeding deaths (CRASH-2) but increases harm when given later. Pathogen reduction technologies (amotosalen/UVA, riboflavin/UV) inactivate bacteria, viruses and leukocytes in platelets and plasma, reducing septic platelet transfusion reactions, the leading infectious risk of transfusion today.</p>`,
      ],
      clinical: `<p><b>Most fatal hemolytic reactions come from identification errors</b>, not lab problems. The bedside check with two people and two identifiers is the single most important safety step. If anything does not match exactly (a misspelled name, a wrong date of birth), do not hang the blood. Call the blood bank.</p>`,
      remember: 'Transfusion: "Saline only, stay 15, done in 4." Reaction? "STOP, Saline, Stay, Send." Universal plasma donor is AB, the opposite of red cells (O).',
    },
  ],
  flashcards: [
    { front: 'What determines ABO blood type?', back: 'A and/or B antigens on the RBC surface (type O has neither).' },
    { front: 'Antibodies in type A plasma', back: 'Anti-B.' },
    { front: 'Antibodies in type O plasma', back: 'Both anti-A and anti-B.' },
    { front: 'Universal red cell donor and recipient', back: 'Donor: O negative. Recipient: AB positive.' },
    { front: 'Universal plasma donor', back: 'Type AB (its plasma has no anti-A or anti-B).' },
    { front: 'Rh positive means', back: 'RBCs carry the Rh (D) antigen. About 85% of people.' },
    { front: 'When are anti-Rh antibodies made?', back: 'Only after an Rh-negative person is exposed to Rh-positive blood.' },
    { front: 'Hemolytic disease of the newborn', back: 'Maternal anti-D IgG crosses the placenta and destroys an Rh-positive fetus\'s RBCs, usually in a later pregnancy.' },
    { front: 'RhoGAM timing', back: 'Rh-negative mother: about 28 weeks, within 72 hours after delivery of an Rh-positive baby, and after any bleeding event.' },
    { front: 'Agglutination', back: 'Clumping of RBCs when antibodies bind their antigens.' },
    { front: 'Only IV fluid used with blood', back: '0.9% normal saline.' },
    { front: 'How long to stay with a client starting blood', back: 'The first 15 minutes; most acute hemolytic reactions happen early.' },
    { front: 'Maximum time to infuse a unit of PRBCs', back: '4 hours.' },
    { front: 'Signs of acute hemolytic reaction', back: 'Fever, chills, flank or low back pain, hypotension, tachycardia, dark urine, chest tightness, sense of doom.' },
    { front: 'First action for a suspected transfusion reaction', back: 'Stop the transfusion; keep IV open with new tubing and normal saline; stay with client; notify provider and blood bank.' },
    { front: 'TACO vs TRALI', back: 'TACO: overload, hypertension, JVD, responds to diuretics. TRALI: lung injury, often hypotension, not fluid overload.' },
    { front: 'One unit of PRBCs raises Hgb by about', back: '1 g/dL (Hct about 3%).' },
  ],
};
