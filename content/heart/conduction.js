export default {
  id: 'conduction',
  title: 'Electrical Conduction and the ECG',
  summary: 'How the heart starts its own beat, the conduction pathway, the cardiac action potential, and reading the basic ECG and common rhythms.',
  objectives: [
    'Describe autorhythmicity and the pacemaker potential of the SA node.',
    'Trace the cardiac conduction pathway and explain the AV node delay.',
    'Compare the contractile cardiac action potential with skeletal muscle.',
    'Identify ECG waves and intervals and recognize common dysrhythmias.',
  ],
  sections: [
    {
      id: 'conduction-system',
      title: 'The conduction system',
      figure: 'conduction',
      levels: [
        `<p>Your heart has its own built-in spark plug called the <b>SA node</b>. It sends out a tiny electrical signal about once every second. The signal spreads across the top of the heart, waits a moment, then zooms down to the bottom. That makes the top squeeze first, then the bottom. Your brain can speed it up or slow it down, but the heart starts each beat by itself.</p>`,
        `<p>Cardiac muscle is <b>autorhythmic</b>: special cells generate their own electrical impulses without nerves.</p>
<p><b>Conduction pathway</b>:</p>
<ol>
<li><b>Sinoatrial (SA) node</b> in the right atrium: the natural <b>pacemaker</b>, firing about <b>60 to 100</b> times per minute.</li>
<li>Impulse spreads across both atria, which contract.</li>
<li><b>Atrioventricular (AV) node</b>: <b>delays</b> the signal briefly so the atria finish emptying into the ventricles.</li>
<li><b>AV bundle</b> (bundle of His) → <b>right and left bundle branches</b> down the septum.</li>
<li><b>Purkinje fibers</b> spread the signal through the ventricle walls, which contract from the apex upward, squeezing blood out like toothpaste.</li>
</ol>
<p>The autonomic nervous system adjusts the rate: <b>sympathetic</b> nerves speed it up; the <b>vagus nerve</b> (parasympathetic) slows it.</p>`,
        `<p><b>Pacemaker (SA node) potential</b>: these cells have no stable resting potential. A slow inward Na<sup>+</sup> leak (the "funny current," I<sub>f</sub>, through HCN channels) gradually depolarizes the cell; T-type Ca<sup>2+</sup> channels push it to threshold; then L-type <b>Ca<sup>2+</sup> channels</b> produce the upstroke (not fast Na<sup>+</sup> channels); K<sup>+</sup> efflux repolarizes.</p>
<p><b>Backup pacemakers</b>: if the SA node fails, the AV node (junction) fires at about <b>40 to 60</b>/min; the ventricles (Purkinje fibers) at about <b>20 to 40</b>/min.</p>
<p><b>Contractile cardiac cell action potential</b>:</p>
<ul>
<li>Phase 0: fast Na<sup>+</sup> influx (rapid depolarization).</li>
<li>Phase 1: brief K<sup>+</sup> efflux.</li>
<li>Phase 2: <b>plateau</b>, as Ca<sup>2+</sup> enters through L-type channels, balancing K<sup>+</sup> leaving. This triggers calcium-induced calcium release from the SR and sustained contraction.</li>
<li>Phase 3: K<sup>+</sup> efflux repolarizes. Phase 4: resting.</li>
</ul>
<p>The plateau makes the <b>refractory period</b> almost as long as the contraction, so cardiac muscle <b>cannot be tetanized</b>: it must relax and refill between beats.</p>
<p><b>Intercalated discs</b> contain <b>gap junctions</b> that let the impulse pass cell to cell, so the atria and ventricles each contract as a unit (functional syncytium).</p>`,
        `<p><b>Drugs and the conduction system</b>:</p>
<ul>
<li><b>Beta blockers</b> (metoprolol, "-olol"): slow rate and AV conduction, lower BP. Hold for HR below about 60 or SBP below about 90 per orders; can mask hypoglycemia; caution in asthma (nonselective).</li>
<li><b>Calcium channel blockers</b> (diltiazem, verapamil): slow the SA and AV nodes (rate control in atrial fibrillation).</li>
<li><b>Digoxin</b>: slows AV conduction and strengthens contraction. Toxicity: nausea, vomiting, vision changes (yellow-green halos), bradycardia, dysrhythmias; <b>low potassium raises toxicity risk</b>. Therapeutic level about 0.5 to 2.0 ng/mL (lower targets for heart failure).</li>
<li><b>Atropine</b>: blocks vagal effects; first-line for symptomatic bradycardia.</li>
<li><b>Adenosine</b>: briefly blocks the AV node to stop SVT. Give as a rapid IV push followed by a fast saline flush; warn the client about a brief feeling of doom or flushing and a short pause on the monitor.</li>
</ul>
<p><b>Artificial pacemakers</b> take over when the conduction system fails (for example, complete heart block). Teach: carry the device card, avoid strong magnets and keep cell phones about 6 inches away from the device, report hiccups, dizziness or a pulse below the set rate, and limit arm raising on the insertion side for a few weeks.</p>
<p><b>Vagal maneuvers</b> (bearing down, coughing, ice to the face) can slow the heart and may stop some SVTs; they can also cause bradycardia during straining at stool.</p>`,
        `<p>SA node automaticity is a coupled-clock system: the <b>membrane clock</b> (HCN4, T- and L-type Ca<sup>2+</sup> channels) is entrained by the <b>calcium clock</b>, local spontaneous Ca<sup>2+</sup> releases from ryanodine receptors that activate the sodium-calcium exchanger (NCX), generating inward current late in diastolic depolarization. Ivabradine selectively blocks I<sub>f</sub> to slow sinus rate without lowering contractility, used in heart failure with a resting HR of 70 or above despite beta blockers.</p>
<p><b>Channelopathies</b> illustrate each current: long QT syndrome types 1 and 2 (loss of K<sup>+</sup> currents I<sub>Ks</sub> and I<sub>Kr</sub>; KCNQ1, KCNH2/hERG) and type 3 (gain of late Na<sup>+</sup> current, SCN5A); Brugada syndrome (SCN5A loss of function); catecholaminergic polymorphic VT (RYR2). hERG blockade is the reason many drugs (some antibiotics, antipsychotics, ondansetron, methadone) carry QT warnings, and drug development now uses the CiPA framework to model proarrhythmic risk.</p>
<p><b>Conduction system pacing</b> (His bundle and left bundle branch area pacing) captures the native Purkinje network to produce narrow, physiologic activation, an alternative to right ventricular apical pacing, which causes dyssynchrony and pacing-induced cardiomyopathy. Leadless pacemakers implanted directly in the ventricle avoid lead and pocket complications.</p>`,
      ],
      remember: 'Conduction path: "SA, AV, His, Bundles, Purkinje": "Sally Always Has Bad Pickles." Pacemaker rates "60, 40, 20": SA 60 to 100, AV 40 to 60, ventricles 20 to 40. Check apical pulse and potassium before digoxin.',
    },
    {
      id: 'ecg',
      title: 'Reading the ECG',
      figure: 'ecg',
      levels: [
        `<p>An <b>ECG</b> is a picture of your heart's electricity. Stickers on your chest pick up the tiny signals, and a machine draws them as a wiggly line. Each heartbeat makes the same little pattern of bumps. Doctors and nurses look at the bumps to see if the heart is beating the right way.</p>`,
        `<p>An <b>electrocardiogram</b> (ECG or EKG) records the heart's electrical activity from electrodes on the skin. Each normal beat has three main parts:</p>
<ul>
<li><b>P wave</b>: atrial depolarization (the atria are about to contract).</li>
<li><b>QRS complex</b>: ventricular depolarization (the ventricles are about to contract). Atrial repolarization is hidden here.</li>
<li><b>T wave</b>: ventricular repolarization (the ventricles reset).</li>
</ul>
<p>A normal rhythm that starts in the SA node with a rate of 60 to 100 is called <b>normal sinus rhythm</b>. Below 60 is <b>bradycardia</b>; above 100 is <b>tachycardia</b>.</p>
<p>An abnormal rhythm is a <b>dysrhythmia</b> (arrhythmia).</p>`,
        `<p><b>Normal intervals</b> (each small box = 0.04 seconds; each large box = 0.20 seconds at standard speed):</p>
<ul>
<li><b>PR interval</b>: 0.12 to 0.20 s (start of P to start of QRS). Reflects AV node delay. Longer than 0.20 s = first-degree AV block.</li>
<li><b>QRS duration</b>: 0.06 to 0.10 s (under 0.12). Wide QRS means slow spread through the ventricles (bundle branch block or a ventricular beat).</li>
<li><b>QT interval</b>: varies with rate; corrected QT (QTc) normally under about 0.44 to 0.46 s. Long QT raises the risk of torsades de pointes.</li>
<li><b>ST segment</b>: should be flat (isoelectric). Elevation suggests acute injury (STEMI) or pericarditis; depression suggests ischemia.</li>
</ul>
<p><b>Quick rate</b>: 300 divided by the number of large boxes between R waves, or count R waves in a 6-second strip and multiply by 10.</p>
<p>The electrical event (ECG) comes just before the mechanical event (contraction): P wave → atrial systole; QRS → ventricular systole; T wave → ventricles begin to relax.</p>`,
        `<table><tr><th>Rhythm</th><th>What you see</th><th>Nursing priorities</th></tr>
<tr><td><b>Sinus tachycardia</b></td><td>Normal waves, rate over 100</td><td>Treat the cause: pain, fever, hypovolemia, anxiety, hypoxia</td></tr>
<tr><td><b>Atrial fibrillation</b></td><td>No P waves, wavy baseline, <b>irregularly irregular</b> rhythm</td><td>Rate control, <b>anticoagulation</b> (stroke risk from atrial clots), assess for apical-radial pulse deficit</td></tr>
<tr><td><b>Atrial flutter</b></td><td>"Sawtooth" flutter waves</td><td>Rate control, anticoagulation, possible cardioversion or ablation</td></tr>
<tr><td><b>SVT</b></td><td>Very fast (often 150 to 250), narrow QRS</td><td>Vagal maneuvers, adenosine, synchronized cardioversion if unstable</td></tr>
<tr><td><b>Ventricular tachycardia</b></td><td>Wide, fast, regular QRS</td><td><b>Check pulse.</b> Pulse and stable: amiodarone. Unstable: synchronized cardioversion. No pulse: CPR and defibrillate</td></tr>
<tr><td><b>Ventricular fibrillation</b></td><td>Chaotic, no QRS, no pulse</td><td><b>CPR and defibrillate immediately</b>; epinephrine, amiodarone</td></tr>
<tr><td><b>Asystole</b></td><td>Flat line</td><td>Check leads and another lead; CPR, epinephrine. <b>Do not shock</b></td></tr>
<tr><td><b>Third-degree AV block</b></td><td>P waves and QRS unrelated, slow ventricular rate</td><td>Atropine may not work; transcutaneous pacing, then permanent pacemaker</td></tr></table>
<p><b>Always assess the client, not the monitor</b>: a flat line with a talking patient is a loose lead.</p>
<p><b>Electrolytes</b>: hyperkalemia gives <b>tall peaked T waves</b> and eventually wide QRS; hypokalemia gives flat T waves and U waves; low magnesium predisposes to torsades.</p>`,
        `<p>The surface ECG reflects the <b>vector sum</b> of myocardial dipoles: each lead records the projection of the cardiac vector onto its axis, so leads facing an advancing depolarization wavefront record a positive deflection. The T wave is upright in most leads, despite repolarization being the opposite charge change, because repolarization proceeds roughly <b>epicardium to endocardium</b> (epicardial cells have shorter action potentials, partly from larger I<sub>to</sub>), the reverse direction of depolarization.</p>
<p>Atrial fibrillation is initiated mostly by ectopic triggers in the <b>pulmonary vein sleeves</b> and maintained by atrial remodeling (fibrosis, shortened refractoriness). Pulmonary vein isolation by catheter ablation is standard; <b>pulsed field ablation</b>, which uses electroporation that preferentially affects myocardium and spares esophagus and phrenic nerve, gained FDA approval in 2023 to 2024 and spread rapidly. EAST-AFNET 4 (2020) showed early rhythm control improves outcomes, and CASTLE-AF showed ablation reduces mortality in AF with heart failure.</p>
<p>AI-enhanced ECG analysis (convolutional neural networks on 12-lead tracings) can detect low ejection fraction, hidden atrial fibrillation during sinus rhythm, hyperkalemia and even estimate "ECG age," and consumer smartwatches with single-lead ECGs have FDA clearance for AF detection, raising questions about screening and false positives.</p>`,
      ],
      clinical: `<p><b>Treat the patient, not the monitor.</b> If the monitor shows a scary rhythm, look at the client first and check a pulse. If they are unresponsive with no pulse, call a code and start CPR. If they are talking to you, check the leads. Rhythms that cannot be shocked (asystole, PEA) need CPR, epinephrine and a search for causes (the "Hs and Ts").</p>`,
      remember: '"Shock the VF and pulseless VT; never shock a flat line." A-fib: "irregularly irregular, no P, clot risk." Hyperkalemia = "peaked T, beware." ECG boxes: small 0.04 s, big 0.20 s; PR "point twelve to point twenty."',
    },
  ],
  flashcards: [
    { front: 'Natural pacemaker of the heart and its rate', back: 'SA node, 60 to 100 beats per minute.' },
    { front: 'Conduction pathway', back: 'SA node → atria → AV node → bundle of His → bundle branches → Purkinje fibers.' },
    { front: 'Why does the AV node delay the impulse?', back: 'To let the atria finish emptying into the ventricles before they contract.' },
    { front: 'Backup pacemaker rates', back: 'AV junction 40 to 60; ventricles 20 to 40 per minute.' },
    { front: 'What causes the SA node upstroke?', back: 'Calcium influx through L-type Ca2+ channels (not fast sodium channels).' },
    { front: 'Plateau phase of the cardiac action potential', back: 'Ca2+ enters through L-type channels while K+ leaves; prolongs contraction and the refractory period.' },
    { front: 'Why can\'t cardiac muscle be tetanized?', back: 'Its long refractory period lasts nearly as long as the contraction.' },
    { front: 'Role of gap junctions in the heart', back: 'Let impulses pass directly between cells so chambers contract as a unit.' },
    { front: 'P wave, QRS, T wave', back: 'P: atrial depolarization. QRS: ventricular depolarization. T: ventricular repolarization.' },
    { front: 'Normal PR interval', back: '0.12 to 0.20 seconds.' },
    { front: 'Normal QRS duration', back: 'Under 0.12 seconds (about 0.06 to 0.10).' },
    { front: 'ECG sign of hyperkalemia', back: 'Tall, peaked T waves (later wide QRS).' },
    { front: 'Atrial fibrillation on ECG', back: 'No P waves, irregularly irregular rhythm.' },
    { front: 'Major risk of atrial fibrillation', back: 'Stroke from clots forming in the atria; needs anticoagulation.' },
    { front: 'Ventricular fibrillation treatment', back: 'Immediate CPR and defibrillation.' },
    { front: 'Should you shock asystole?', back: 'No. CPR, epinephrine and find the cause.' },
    { front: 'Digoxin toxicity signs', back: 'Nausea, vomiting, visual halos (yellow-green), bradycardia, dysrhythmias. Worse with low potassium.' },
    { front: 'How to give adenosine', back: 'Rapid IV push followed immediately by a fast saline flush; expect a brief pause.' },
  ],
};
