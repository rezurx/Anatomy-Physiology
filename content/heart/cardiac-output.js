export default {
  id: 'cardiac-output',
  title: 'Cardiac Cycle, Cardiac Output and Heart Failure',
  summary: 'Systole and diastole, pressure and valve events, the factors that set cardiac output, and heart failure.',
  objectives: [
    'Describe the phases of the cardiac cycle and when each valve opens and closes.',
    'Define stroke volume, cardiac output and ejection fraction.',
    'Explain how preload, afterload and contractility change stroke volume.',
    'Describe heart failure and its nursing management.',
  ],
  sections: [
    {
      id: 'cardiac-cycle',
      title: 'The cardiac cycle',
      figure: 'cardiacCycle',
      levels: [
        `<p>Each heartbeat has two parts. First the heart <b>squeezes</b> to push blood out. Then it <b>relaxes</b> so it can fill back up. Squeeze, relax, squeeze, relax, about 70 times a minute, every minute of your life. The squeeze is called <b>systole</b> and the relax is called <b>diastole</b>.</p>`,
        `<p>The <b>cardiac cycle</b> is everything that happens in one heartbeat.</p>
<ul>
<li><b>Systole</b>: contraction. Blood is pushed out of a chamber.</li>
<li><b>Diastole</b>: relaxation. The chamber fills with blood.</li>
</ul>
<p>The atria contract first (atrial systole), topping off the ventricles. Then the ventricles contract (ventricular systole), pushing blood into the pulmonary trunk and aorta. Then everything relaxes.</p>
<p>Blood always flows from <b>higher pressure to lower pressure</b>. Valves open and close because of pressure differences: they open when the pressure behind them is higher and close when blood tries to flow backward.</p>
<p>At a heart rate of 75, one cycle lasts about 0.8 seconds: diastole takes more time than systole, giving the heart time to fill (and the coronary arteries time to feed the heart muscle).</p>`,
        `<p><b>Phases</b> (left side; the right side is the same with lower pressures):</p>
<ol>
<li><b>Ventricular filling</b> (mid-to-late diastole): AV valves open, semilunar valves closed. About 70 to 80% of filling is passive; the <b>atrial kick</b> adds the last 20 to 30%. Volume at the end is <b>end-diastolic volume</b> (EDV, about 120 to 130 mL).</li>
<li><b>Isovolumetric contraction</b>: ventricles start contracting; pressure rises above atrial pressure, so AV valves close (<b>S1</b>). All valves closed; volume unchanged.</li>
<li><b>Ventricular ejection</b>: pressure exceeds aortic pressure (about 80 mmHg), semilunar valves open, blood is ejected. About 70 mL leaves (stroke volume), leaving the <b>end-systolic volume</b> (ESV, about 50 to 60 mL).</li>
<li><b>Isovolumetric relaxation</b>: ventricles relax; pressure falls below aortic pressure, semilunar valves close (<b>S2</b>, with the dicrotic notch on the aortic pressure tracing). All valves closed.</li>
<li>When ventricular pressure falls below atrial pressure, AV valves open and filling begins again.</li>
</ol>
<p>Peak pressures: left ventricle about <b>120 mmHg</b> in systole; right ventricle about <b>25 mmHg</b>. Both eject the same stroke volume.</p>`,
        `<p><b>Why the atrial kick matters</b>: in <b>atrial fibrillation</b> the atria quiver instead of contracting, losing up to 20 to 30% of filling. Clients with stiff ventricles (older adults, hypertension, aortic stenosis) can decompensate when AF starts, especially with a fast rate that shortens diastole.</p>
<p><b>Tachycardia</b> shortens diastole much more than systole, so very fast rates reduce filling and coronary perfusion: cardiac output can fall, and ischemic chest pain can appear.</p>
<p><b>Valve problems</b> map to the cycle:</p>
<ul>
<li><b>Aortic stenosis</b>: systolic murmur; classic triad of angina, syncope and heart failure (dyspnea). Avoid sudden drops in preload or afterload.</li>
<li><b>Mitral regurgitation</b>: systolic murmur at the apex; blood leaks back into the left atrium and lungs.</li>
<li><b>Mitral stenosis</b>: diastolic murmur; left atrium enlarges, leading to AF and pulmonary congestion. Often from rheumatic fever.</li>
</ul>
<p>After a mechanical valve replacement, clients need <b>lifelong warfarin</b> (DOACs are not used) and antibiotic prophylaxis before some dental procedures.</p>`,
        `<p>The <b>pressure-volume loop</b> captures the cycle: filling along the end-diastolic pressure-volume relationship (EDPVR, reflecting compliance), isovolumetric contraction as a vertical line, ejection to the end-systolic point that lies on the <b>end-systolic pressure-volume relationship</b> (ESPVR), whose slope (Ees, elastance) is a load-independent index of contractility. Loop area equals stroke work. Arterial elastance (Ea = end-systolic pressure / SV) represents afterload; ventricular-arterial coupling (Ea/Ees about 0.5 to 1) determines mechanical efficiency.</p>
<p>Diastole is active: relaxation requires ATP-dependent Ca<sup>2+</sup> reuptake by <b>SERCA2a</b> (regulated by phospholamban, which is phosphorylated by PKA during sympathetic stimulation, speeding relaxation: lusitropy) and the release of titin's stored elastic energy that produces early diastolic suction. Impaired relaxation and increased titin and collagen stiffness underlie <b>heart failure with preserved ejection fraction</b> (HFpEF).</p>`,
      ],
      remember: 'S1 "lub" = AV valves close = systole starts. S2 "dub" = semilunar valves close = diastole starts. Valves move by pressure only: "high pushes open, backflow slams shut."',
    },
    {
      id: 'cardiac-output-hf',
      title: 'Cardiac output and heart failure',
      levels: [
        `<p><b>Cardiac output</b> is how much blood your heart pumps in one minute, about 5 liters, which is all your blood. When you run, your heart beats faster and harder to pump even more. When the heart gets weak, it can't keep up. That is called <b>heart failure</b>. Blood backs up, and people get puffy legs or trouble breathing.</p>`,
        `<p><b>Cardiac output (CO) = heart rate (HR) &times; stroke volume (SV)</b>.</p>
<ul>
<li><b>Stroke volume</b>: blood pumped by one ventricle per beat (about 70 mL).</li>
<li>At rest: 75 beats/min &times; 70 mL ≈ <b>5 L/min</b>.</li>
<li>During hard exercise, CO can rise 4 to 5 times (more in trained athletes).</li>
</ul>
<p>Factors that raise heart rate: sympathetic nerves, epinephrine, thyroid hormone, fever, low blood volume. Factors that slow it: parasympathetic (vagus) activity, beta blockers, being a trained athlete (bigger stroke volume).</p>
<p><b>Heart failure</b> means the heart cannot pump enough blood to meet the body's needs. Causes include coronary artery disease and heart attacks, high blood pressure, valve disease and cardiomyopathy. Symptoms include shortness of breath, fatigue, swelling, weight gain and coughing.</p>`,
        `<p><b>Stroke volume = EDV − ESV</b>. Three factors control it:</p>
<ul>
<li><b>Preload</b>: how much the ventricle is stretched by filling (EDV). <b>Frank-Starling law</b>: more stretch → stronger contraction (within limits), so the heart pumps out what comes in, and both sides stay matched.</li>
<li><b>Contractility</b>: force of contraction independent of stretch. Raised by sympathetic stimulation, epinephrine, calcium, digoxin (positive inotropes); lowered by acidosis, hypoxia, beta blockers, damaged muscle (negative inotropes).</li>
<li><b>Afterload</b>: the pressure the ventricle must overcome to eject blood (mainly arterial pressure). Higher afterload (hypertension, aortic stenosis) → lower SV and a heart that must work harder, eventually thickening (hypertrophy).</li>
</ul>
<p><b>Ejection fraction (EF)</b> = SV ÷ EDV; normal is about <b>55 to 70%</b>.</p>
<p><b>Heart failure types</b>: <b>HFrEF</b> (reduced EF, 40% or less: weak pump, systolic failure) and <b>HFpEF</b> (preserved EF, 50% or more: stiff ventricle that fills poorly, diastolic failure). <b>Compensation</b> (sympathetic activation, RAAS with fluid retention, remodeling) helps at first but eventually worsens the failure.</p>
<p><b>BNP</b> (B-type natriuretic peptide) is released by stretched ventricles; high levels support a heart failure diagnosis.</p>`,
        `<p><b>Heart failure nursing care</b>:</p>
<ul>
<li><b>Daily weights</b> at the same time, same scale, same clothing, after voiding. Report a gain of about <b>2 to 3 lb in a day or 5 lb in a week</b> (fluid, not fat).</li>
<li>Strict intake and output; sodium restriction (often about 2 g/day) and fluid limits as ordered.</li>
<li>Position upright (high Fowler's) for dyspnea; oxygen as needed; monitor lung sounds, JVD and edema.</li>
<li><b>Medications</b>: guideline therapy for HFrEF includes an ARNI (sacubitril/valsartan) or ACE inhibitor/ARB, an evidence-based <b>beta blocker</b> (carvedilol, metoprolol succinate, bisoprolol), a mineralocorticoid antagonist (spironolactone), and an <b>SGLT2 inhibitor</b> (dapagliflozin, empagliflozin). <b>Loop diuretics</b> (furosemide) relieve congestion.</li>
<li>Monitor <b>potassium</b>: low with loop diuretics (risk with digoxin), high with ACE inhibitors, ARBs and spironolactone. ACE inhibitors can cause a dry cough and rarely angioedema.</li>
</ul>
<p><b>Acute decompensated HF / pulmonary edema</b>: severe dyspnea, crackles, pink frothy sputum, anxiety. Sit the client upright with legs dangling, give oxygen, IV furosemide, nitrates (preload reduction), and prepare for noninvasive ventilation.</p>
<p><b>Cardiogenic shock</b>: CO too low to perfuse organs: hypotension, cool clammy skin, low urine output, confusion. Treat with inotropes (dobutamine, milrinone), vasopressors and mechanical support.</p>`,
        `<p>Neurohormonal blockade transformed HFrEF outcomes: the "four pillars" (ARNI, evidence-based beta blocker, MRA, SGLT2 inhibitor) together reduce mortality by an estimated 60% relative to no therapy, and STRONG-HF (2022) supported rapid up-titration within weeks after hospitalization. SGLT2 inhibitors benefit patients with and without diabetes and across the EF spectrum (DAPA-HF, EMPEROR-Reduced, EMPEROR-Preserved, DELIVER), via mechanisms still debated: natriuresis, ketone metabolism, reduced cardiac fibrosis and improved renal hemodynamics. Finerenone (FINEARTS-HF, 2024) reduced events in HFmrEF/HFpEF.</p>
<p>HFpEF is now viewed as a systemic syndrome driven by obesity, inflammation and comorbidities: semaglutide (STEP-HFpEF) and tirzepatide (SUMMIT) improved symptoms and, for tirzepatide, reduced HF events in obese HFpEF. Specific etiologies like <b>transthyretin amyloid cardiomyopathy</b> (ATTR-CM), often missed in older adults with HFpEF, are treated with stabilizers (tafamidis, acoramidis) and silencers (vutrisiran, approved for ATTR-CM in 2025).</p>
<p>Myosin modulators target the sarcomere directly: mavacamten and aficamten (myosin inhibitors) reduce hypercontractility in obstructive hypertrophic cardiomyopathy, while omecamtiv mecarbil (a myosin activator) modestly reduced events in HFrEF but was not approved.</p>`,
      ],
      clinical: `<p><b>Weigh heart failure clients every morning.</b> One liter of retained fluid weighs about 1 kg (2.2 lb). A weight gain shows up days before the crackles and swelling do, so it is the earliest warning that fluid is building. Teach clients to weigh themselves at home and call their provider when the number climbs.</p>`,
      remember: 'CO = HR x SV. SV depends on "PAC": Preload, Afterload, Contractility. Frank-Starling: "the more you stretch it, the harder it snaps back" (like a rubber band, until it\'s overstretched). HF daily weight: "2 in a day or 5 in a week, call."',
    },
  ],
  flashcards: [
    { front: 'Systole vs diastole', back: 'Systole: contraction and ejection. Diastole: relaxation and filling.' },
    { front: 'What opens and closes heart valves?', back: 'Pressure differences across the valve.' },
    { front: 'Isovolumetric contraction', back: 'Ventricles contract with all valves closed; pressure rises but volume does not change.' },
    { front: 'Atrial kick', back: 'Atrial contraction adds the final 20 to 30% of ventricular filling; lost in atrial fibrillation.' },
    { front: 'Normal EDV, ESV, SV', back: 'EDV about 120 to 130 mL; ESV about 50 to 60 mL; SV about 70 mL.' },
    { front: 'Cardiac output formula and normal value', back: 'CO = HR x SV; about 5 L/min at rest.' },
    { front: 'Stroke volume formula', back: 'SV = EDV - ESV.' },
    { front: 'Preload', back: 'Degree of ventricular stretch from filling (EDV).' },
    { front: 'Afterload', back: 'Resistance the ventricle must overcome to eject blood (mainly arterial pressure).' },
    { front: 'Contractility', back: 'Strength of contraction independent of stretch; changed by inotropes.' },
    { front: 'Frank-Starling law', back: 'More stretch from filling produces a stronger contraction, matching output to input.' },
    { front: 'Normal ejection fraction', back: 'About 55 to 70%.' },
    { front: 'HFrEF vs HFpEF', back: 'HFrEF: EF 40% or less, weak pump. HFpEF: EF 50% or more, stiff ventricle that fills poorly.' },
    { front: 'BNP', back: 'Released by stretched ventricles; elevated in heart failure.' },
    { front: 'Heart failure weight gain to report', back: 'About 2 to 3 lb in a day or 5 lb in a week.' },
    { front: 'Position for acute pulmonary edema', back: 'High Fowler\'s with legs dangling (reduces venous return).' },
    { front: 'Signs of aortic stenosis (classic triad)', back: 'Angina, syncope, heart failure (dyspnea).' },
    { front: 'Anticoagulant after mechanical valve replacement', back: 'Lifelong warfarin (DOACs are not used).' },
  ],
};
