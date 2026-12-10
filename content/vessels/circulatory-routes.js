export default {
  id: 'circulatory-routes',
  title: 'Circulatory Routes, Pulse Points and Fetal Circulation',
  summary: 'The pulmonary and systemic circuits, major arteries and veins with clinical pulse and access sites, the hepatic portal system, and fetal circulation.',
  objectives: [
    'Compare the pulmonary and systemic circuits.',
    'Name the major arteries and veins and the pulse points used in assessment.',
    'Describe the hepatic portal system and cerebral arterial circle.',
    'Trace fetal circulation and the changes at birth.',
  ],
  sections: [
    {
      id: 'major-vessels',
      title: 'Major arteries, veins and pulse points',
      figure: 'pulsePoints',
      levels: [
        `<p>Blood goes on two trips. One is a short trip from the heart to the lungs and back to get oxygen. The other is a long trip from the heart to the whole body and back. You can feel the blood pumping in some places where a big artery is close to the skin, like your wrist and your neck. That beat is your <b>pulse</b>.</p>`,
        `<p><b>Two circuits</b>:</p>
<ul>
<li><b>Pulmonary circuit</b>: right ventricle → pulmonary arteries → lungs (pick up O<sub>2</sub>, drop off CO<sub>2</sub>) → pulmonary veins → left atrium.</li>
<li><b>Systemic circuit</b>: left ventricle → aorta → body → venae cavae → right atrium.</li>
</ul>
<p><b>The aorta</b> rises from the heart (ascending aorta), curves (aortic arch) and runs down the chest and abdomen (descending aorta). Branches of the arch: <b>brachiocephalic trunk</b> (which splits into the right subclavian and right common carotid), <b>left common carotid</b> and <b>left subclavian</b>.</p>
<p><b>Pulse points</b> (where an artery can be pressed against something firm): temporal, <b>carotid</b>, brachial, <b>radial</b>, femoral, popliteal, posterior tibial and <b>dorsalis pedis</b>. The <b>apical pulse</b> is heard over the heart.</p>`,
        `<p><b>Major arteries</b>:</p>
<ul>
<li>Head and neck: <b>common carotid</b> splits into internal carotid (brain) and external carotid (face, scalp); <b>vertebral arteries</b> run through the cervical vertebrae to the brain.</li>
<li>Upper limb: subclavian → axillary → <b>brachial</b> → radial and ulnar (joined by the palmar arches).</li>
<li>Abdomen: <b>celiac trunk</b> (stomach, liver, spleen), <b>superior</b> and <b>inferior mesenteric</b> (intestines), <b>renal arteries</b>. The aorta divides at about L4 into the <b>common iliacs</b>.</li>
<li>Lower limb: external iliac → <b>femoral</b> → popliteal → anterior tibial (→ dorsalis pedis) and posterior tibial.</li>
</ul>
<p><b>Cerebral arterial circle (circle of Willis)</b>: connects the internal carotid and basilar (vertebral) systems at the base of the brain, providing backup routes if one artery narrows.</p>
<p><b>Major veins</b>: superficial veins used for venipuncture include the <b>median cubital</b> (front of the elbow), cephalic and basilic. Deep veins parallel arteries. The <b>great saphenous vein</b> (longest vein, inner leg) is used for bypass grafts. The <b>jugular veins</b> drain the head; the azygos system drains the chest wall.</p>
<p><b>Hepatic portal system</b>: veins from the stomach, intestines, spleen and pancreas join into the <b>hepatic portal vein</b>, which takes nutrient-rich blood to the <b>liver</b> to be processed before it reaches the rest of the body. The liver then drains via hepatic veins into the inferior vena cava.</p>`,
        `<p><b>Clinical uses</b>:</p>
<ul>
<li><b>Carotid</b>: pulse check in adults and children during CPR (no more than 10 seconds); never press both carotids at once. <b>Brachial</b> pulse in infants.</li>
<li><b>Radial</b>: routine pulse; site for arterial blood gases after an <b>Allen test</b> (checks ulnar collateral flow).</li>
<li><b>Femoral</b>: access for cardiac catheterization. Afterward, keep the leg straight as ordered, check the site for bleeding or hematoma, and check pulses, color, temperature and sensation distal to the site.</li>
<li><b>Dorsalis pedis and posterior tibial</b>: assess circulation in peripheral arterial disease, casts and after leg surgery.</li>
<li><b>Jugular venous distension</b> (JVD): with the head of the bed at 30 to 45 degrees, visible distension above the clavicle suggests high right-sided pressure (right heart failure, fluid overload, tamponade).</li>
</ul>
<p><b>Portal hypertension</b> (from cirrhosis) backs blood up into connecting veins, causing <b>esophageal varices</b> (which can bleed massively), <b>caput medusae</b>, hemorrhoids, splenomegaly and ascites.</p>
<p><b>Stroke location</b> follows arteries: middle cerebral artery strokes cause weakness of the opposite face and arm more than the leg, and aphasia if on the dominant (usually left) side.</p>`,
        `<p>Collateral circulation varies widely: only about 20 to 50% of people have a complete circle of Willis, and the quality of leptomeningeal collaterals strongly predicts infarct growth and outcome in large-vessel stroke. Collateral status on CT angiography helps select patients for endovascular thrombectomy, which is now beneficial even for large established infarcts (SELECT2, ANGEL-ASPECT, 2023) and up to 24 hours in selected patients.</p>
<p>Portal hypertension is graded by the <b>hepatic venous pressure gradient</b> (HVPG; clinically significant at 10 mmHg or more, variceal bleeding risk at 12 or more). Nonselective beta blockers (carvedilol) reduce portal pressure and decompensation (PREDESCI), and a transjugular intrahepatic portosystemic shunt (TIPS) creates a channel between portal and hepatic veins for refractory bleeding or ascites, at the cost of hepatic encephalopathy from blood bypassing the liver.</p>`,
      ],
      remember: 'Aortic arch branches: "ABC\'S": Aortic arch gives the Brachiocephalic, left Common carotid, left Subclavian. Pulse points top to bottom: "Tempting Carrots Bring Radishes; Fine Pumpkins Pop Daily" (temporal, carotid, brachial, radial, femoral, popliteal, posterior tibial, dorsalis pedis).',
    },
    {
      id: 'fetal-circulation',
      title: 'Fetal circulation',
      figure: 'fetalCirculation',
      levels: [
        `<p>Before a baby is born, it can't breathe air. It gets oxygen from its mom through a cord attached to the <b>placenta</b>. The baby's heart has secret shortcuts so blood can skip the lungs, which aren't being used yet. When the baby takes its first breath, the shortcuts close.</p>`,
        `<p>Before birth, the <b>placenta</b> does the job of the lungs, kidneys and digestive tract. The fetus gets oxygen and nutrients from the mother's blood across the placenta (the bloods don't mix).</p>
<p>The <b>umbilical cord</b> has three vessels ("AVA"):</p>
<ul>
<li><b>Two umbilical arteries</b>: carry oxygen-poor blood <b>from</b> the fetus <b>to</b> the placenta.</li>
<li><b>One umbilical vein</b>: carries oxygen-rich blood <b>from</b> the placenta <b>to</b> the fetus.</li>
</ul>
<p>Since the fetal lungs are filled with fluid, three <b>shunts</b> send blood around the lungs and liver.</p>`,
        `<p><b>The three fetal shunts</b>:</p>
<ul>
<li><b>Ductus venosus</b>: carries most umbilical vein blood past the liver into the inferior vena cava.</li>
<li><b>Foramen ovale</b>: an opening in the interatrial septum; blood flows from the right atrium directly to the left atrium, skipping the lungs.</li>
<li><b>Ductus arteriosus</b>: connects the pulmonary trunk to the aorta, sending most blood leaving the right ventricle around the lungs.</li>
</ul>
<p>Fetal pulmonary resistance is <b>high</b> (collapsed, fluid-filled lungs with constricted vessels), and systemic resistance is <b>low</b> (the placenta is a low-resistance bed). That's why blood flows right to left through the shunts.</p>
<p><b>At birth</b>: the first breaths expand the lungs → pulmonary resistance falls; clamping the cord removes the placenta → systemic resistance rises. Left atrial pressure exceeds right, pushing the flap of the foramen ovale closed (it becomes the <b>fossa ovalis</b>). Higher oxygen and lower prostaglandins close the ductus arteriosus (it becomes the <b>ligamentum arteriosum</b>) within about 1 to 3 days. The ductus venosus becomes the ligamentum venosum; the umbilical vein becomes the round ligament of the liver.</p>`,
        `<p><b>Newborn assessment</b>: inspect the cord for <b>2 arteries and 1 vein</b>; a single umbilical artery is associated with other anomalies (often kidney) and is reported. Cord care: keep it clean and dry; it falls off in about 1 to 2 weeks.</p>
<p><b>Congenital heart defects</b>:</p>
<ul>
<li><b>Patent ductus arteriosus</b> (PDA): common in premature infants; continuous "machinery" murmur; may close with indomethacin or ibuprofen (prostaglandin inhibitors) or require surgery. In ductal-dependent defects, <b>prostaglandin E1</b> (alprostadil) keeps the ductus open until surgery.</li>
<li><b>Atrial septal defect</b> (ASD) and <b>ventricular septal defect</b> (VSD, most common): left-to-right shunts that increase lung blood flow (acyanotic).</li>
<li><b>Tetralogy of Fallot</b> (cyanotic): pulmonary stenosis, VSD, overriding aorta, right ventricular hypertrophy. "Tet spells" (sudden cyanosis): place the infant in the <b>knee-chest position</b>, calm them, and give oxygen.</li>
</ul>
<p><b>Pulse oximetry screening</b> of newborns after 24 hours (right hand and a foot) detects critical congenital heart disease before discharge.</p>`,
        `<p>Fetal oxygenation relies on several adaptations: <b>HbF</b> with higher O<sub>2</sub> affinity, high fetal cardiac output per kg, and <b>preferential streaming</b>: well-oxygenated blood from the ductus venosus is directed by the crista dividens and Eustachian valve across the foramen ovale to the left heart and then to the coronaries and brain, while deoxygenated SVC blood is directed to the right ventricle and ductus arteriosus toward the descending aorta and placenta. Fetal umbilical venous PO<sub>2</sub> is only about 30 to 35 mmHg ("Everest in utero"), yet delivery is adequate.</p>
<p>Ductal patency depends on PGE2 (from the placenta and ductal wall) and low oxygen; closure involves oxygen-sensing via mitochondrial reactive oxygen species and potassium channel inhibition, then structural remodeling. Acetaminophen also closes the PDA (likely via the peroxidase site of prostaglandin H synthase), and recent trials (BeNeDuctus, Baby-OSCAR) found that routine early PDA treatment in preterm infants does not improve outcomes, shifting practice toward expectant management.</p>`,
      ],
      clinical: `<p><b>Count the cord vessels.</b> Two arteries and one vein ("AVA") is normal. In a newborn with poor feeding, sweating with feeds, fast breathing or a blue color that doesn't improve with oxygen, think congenital heart disease and alert the provider.</p>`,
      remember: 'Cord: "AVA": two Arteries, one Vein; the Vein carries the good stuff (oxygen-rich), opposite of the adult rule. Fetal shunts: "Venosus skips the liver, Ovale skips the lungs (atria), Arteriosus skips the lungs (arteries)." Tetralogy "PROVe": Pulmonary stenosis, RV hypertrophy, Overriding aorta, VSD.',
    },
  ],
  flashcards: [
    { front: 'Pulmonary circuit', back: 'Right ventricle → pulmonary arteries → lungs → pulmonary veins → left atrium.' },
    { front: 'Systemic circuit', back: 'Left ventricle → aorta → body → venae cavae → right atrium.' },
    { front: 'Three branches of the aortic arch', back: 'Brachiocephalic trunk, left common carotid, left subclavian.' },
    { front: 'Common carotid divides into', back: 'Internal carotid (brain) and external carotid (face, scalp).' },
    { front: 'Circle of Willis', back: 'Arterial ring at the base of the brain linking carotid and vertebrobasilar systems; provides collateral flow.' },
    { front: 'Usual vein for venipuncture', back: 'Median cubital vein at the front of the elbow.' },
    { front: 'Great saphenous vein', back: 'Longest vein, inner leg; used for coronary bypass grafts.' },
    { front: 'Hepatic portal system', back: 'Veins from GI organs and spleen drain to the hepatic portal vein, sending blood to the liver before the general circulation.' },
    { front: 'Pulse for CPR in adults vs infants', back: 'Adults and children: carotid. Infants: brachial.' },
    { front: 'Allen test', back: 'Checks ulnar artery collateral flow before a radial arterial puncture.' },
    { front: 'After femoral cardiac catheterization', back: 'Keep leg straight as ordered; check site for bleeding and hematoma; check distal pulses, color, temperature, sensation.' },
    { front: 'Signs of portal hypertension', back: 'Esophageal varices, ascites, splenomegaly, caput medusae, hemorrhoids.' },
    { front: 'Umbilical cord vessels', back: 'Two arteries (to placenta, oxygen-poor) and one vein (to fetus, oxygen-rich).' },
    { front: 'Ductus venosus', back: 'Shunts umbilical vein blood past the liver into the IVC.' },
    { front: 'Foramen ovale', back: 'Opening between the atria; becomes the fossa ovalis after birth.' },
    { front: 'Ductus arteriosus', back: 'Connects pulmonary trunk to aorta; becomes the ligamentum arteriosum.' },
    { front: 'Why do fetal shunts close at birth?', back: 'Lung expansion lowers pulmonary resistance, cord clamping raises systemic resistance, and higher O2 and lower prostaglandins close the ductus.' },
    { front: 'Four defects of tetralogy of Fallot', back: 'Pulmonary stenosis, right ventricular hypertrophy, overriding aorta, VSD.' },
  ],
};
