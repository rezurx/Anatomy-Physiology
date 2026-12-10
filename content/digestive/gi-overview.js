export default {
  id: 'gi-overview',
  title: 'Overview, Mouth and Esophagus',
  summary: 'The organs and processes of digestion, the four layers of the GI wall, how digestion is controlled, and what happens in the mouth, pharynx and esophagus.',
  objectives: [
    'List the organs of the alimentary canal and the accessory digestive organs.',
    'Describe the six digestive processes and the four layers of the GI wall.',
    'Explain how nerves and hormones control digestion.',
    'Describe chewing, saliva and the three phases of swallowing, and relate them to aspiration and reflux.',
  ],
  sections: [
    {
      id: 'gi-organs',
      title: 'The digestive system and the GI wall',
      figure: 'giTract',
      levels: [
        `<p>Your body is built from food, but food has to be broken into tiny pieces before your body can use it. That is the job of the <b>digestive system</b>. It is basically one long tube, from your <b>mouth</b> to your <b>bottom</b>. Along the way, the <b>stomach</b> squishes food into mush, the <b>small intestine</b> pulls out the good stuff and sends it into your blood, and the <b>large intestine</b> soaks up water. What is left over leaves as poop.</p>
<p>Some helpers sit next to the tube and squirt in juices: your spit glands, the <b>liver</b>, the <b>gallbladder</b> and the <b>pancreas</b>.</p>`,
        `<p>The digestive system has two groups of organs:</p>
<ul>
<li>The <b>alimentary canal</b> (GI tract), one continuous tube: <b>mouth</b> → <b>pharynx</b> → <b>esophagus</b> → <b>stomach</b> → <b>small intestine</b> → <b>large intestine</b> → <b>anus</b>.</li>
<li><b>Accessory organs</b> that help but food never passes through: <b>teeth</b>, <b>tongue</b>, <b>salivary glands</b>, <b>liver</b>, <b>gallbladder</b> and <b>pancreas</b>.</li>
</ul>
<p><b>Six digestive processes</b>:</p>
<ol>
<li><b>Ingestion</b>: taking food in.</li>
<li><b>Propulsion</b>: moving it along (swallowing and <b>peristalsis</b>, waves of muscle squeezing).</li>
<li><b>Mechanical digestion</b>: physically breaking food up (chewing, stomach churning).</li>
<li><b>Chemical digestion</b>: enzymes break big molecules into small ones.</li>
<li><b>Absorption</b>: nutrients move into blood or lymph.</li>
<li><b>Defecation</b>: getting rid of what is left.</li>
</ol>`,
        `<p><b>Four layers of the GI wall</b> (inside to outside), the same plan from esophagus to anus:</p>
<ul>
<li><b>Mucosa</b>: epithelium (stratified squamous in the mouth, esophagus and anus, where there is wear and tear; simple columnar from stomach to rectum, for secretion and absorption), <b>lamina propria</b> (loose connective tissue with blood vessels, lymphatics and <b>MALT</b>, mucosa-associated lymphoid tissue) and a thin <b>muscularis mucosae</b>.</li>
<li><b>Submucosa</b>: dense connective tissue with larger vessels and the <b>submucosal plexus</b> (Meissner), which controls secretion.</li>
<li><b>Muscularis externa</b>: an inner <b>circular</b> and outer <b>longitudinal</b> layer of smooth muscle (the stomach adds an inner <b>oblique</b> layer). Between them is the <b>myenteric plexus</b> (Auerbach), which controls motility. The upper esophagus has skeletal muscle.</li>
<li><b>Serosa</b>: the visceral peritoneum. The esophagus has an <b>adventitia</b> (plain connective tissue) instead.</li>
</ul>
<p><b>Peritoneum</b>: the serous membrane of the abdomen. The <b>mesentery</b> is a double fold that holds the intestines in place and carries their vessels and nerves. <b>Retroperitoneal</b> organs sit behind it: most of the duodenum, the pancreas, the ascending and descending colon (and the kidneys).</p>
<p><b>Control</b>: the <b>enteric nervous system</b> (the two plexuses) runs short reflexes on its own; long reflexes involve the CNS. Parasympathetic (vagus) stimulation increases digestion; sympathetic stimulation slows it. Hormones such as <b>gastrin</b>, <b>secretin</b> and <b>cholecystokinin (CCK)</b> coordinate the organs.</p>`,
        `<p><b>GI assessment order</b>: inspect, <b>auscultate</b>, then percuss and palpate. Listening before touching keeps palpation from changing bowel sounds. Normal bowel sounds are irregular clicks and gurgles (about 5 to 30 per minute); listen in all four quadrants.</p>
<ul>
<li><b>Hypoactive or absent</b> sounds: after abdominal surgery, with opioids, or with <b>paralytic ileus</b>. Diet is advanced as peristalsis returns (passing flatus is the classic sign).</li>
<li><b>High-pitched, tinkling</b> or rushing sounds above a blockage suggest early <b>bowel obstruction</b>.</li>
</ul>
<p><b>Anticholinergics</b> (and opioids) slow the gut; constipation is expected and should be prevented with a bowel regimen. <b>Sympathetic</b> activation (pain, fear, shock) shunts blood away from the gut, which is why critically ill clients get stress ulcers and feeding intolerance.</p>
<p><b>Peritonitis</b> (inflamed peritoneum, often from a perforation) causes a rigid, board-like abdomen, rebound tenderness and guarding, and is a surgical emergency.</p>`,
        `<p>The <b>enteric nervous system</b> contains hundreds of millions of neurons, more than the spinal cord, and can run peristalsis even when cut off from the CNS. Rhythmic electrical <b>slow waves</b> are generated by <b>interstitial cells of Cajal</b>, which act as pacemakers; smooth muscle contracts only when slow waves reach threshold and trigger action potentials. Loss of these cells is implicated in diabetic gastroparesis and slow-transit constipation, and KIT mutations in them give rise to gastrointestinal stromal tumors (treated with imatinib).</p>
<p>Gut-brain signaling is faster than once thought. Bohórquez and colleagues (Science, 2018) showed that some enteroendocrine cells form synapses ("neuropods") with vagal sensory neurons and signal nutrient arrival by glutamate within milliseconds, not only by slow hormone release. The ENS also develops from neural crest cells that migrate down the gut; failure of migration to the distal colon causes <b>Hirschsprung disease</b>, an aganglionic segment that cannot relax.</p>`,
      ],
      clinical: `<p><b>Listen before you press.</b> Always auscultate the abdomen before palpating. After abdominal surgery, ask about flatus and check bowel sounds before advancing the diet, and encourage early walking to help wake the bowel up.</p>`,
      remember: 'Order of the tube: "Mouth, Pharynx, Esophagus, Stomach, Small, Large, Anus." Wall layers inside to out: "MSMS" (Mucosa, Submucosa, Muscularis, Serosa). Myenteric = Motility, subMucosal = Mucus/secretion. Assessment: "Look, Listen, then Lay hands on."',
    },
    {
      id: 'mouth-esophagus',
      title: 'Mouth, swallowing and the esophagus',
      levels: [
        `<p>Digestion starts in your <b>mouth</b>. Your <b>teeth</b> chop and grind food. Your <b>tongue</b> mixes it with <b>spit</b> (saliva), which makes it wet and slippery and even starts breaking down starch. Then you swallow. A little flap closes over your windpipe so the food goes down the right way, into a tube called the <b>esophagus</b>. The esophagus squeezes the food down to your stomach, kind of like squeezing toothpaste out of a tube. It works even if you are upside down!</p>`,
        `<p><b>Mouth</b> (oral cavity): mechanical and chemical digestion begin here.</p>
<ul>
<li><b>Teeth</b>: 20 baby (deciduous) teeth, 32 adult (permanent) teeth. Chewing is called <b>mastication</b>.</li>
<li><b>Tongue</b>: moves food and forms it into a ball called a <b>bolus</b>.</li>
<li><b>Saliva</b> (1 to 1.5 L a day) moistens food and contains <b>salivary amylase</b> (starts digesting starch), <b>lysozyme</b> (kills bacteria) and mucus.</li>
<li>Three pairs of <b>salivary glands</b>: <b>parotid</b> (in front of the ear), <b>submandibular</b> and <b>sublingual</b>.</li>
</ul>
<p><b>Swallowing</b> (deglutition) moves the bolus through the pharynx into the <b>esophagus</b>. The <b>epiglottis</b> covers the airway so food does not go into the lungs.</p>
<p>The <b>esophagus</b> is a muscular tube about 25 cm long behind the trachea. It moves food by <b>peristalsis</b>. At the bottom, the <b>lower esophageal sphincter</b> (LES) opens to let food into the stomach and closes to keep acid out.</p>`,
        `<p><b>Saliva</b> is about 99.5% water plus electrolytes, mucin, salivary amylase, a small amount of lingual lipase (active later in the stomach), lysozyme, IgA and defensins. The submandibular glands make most of the resting saliva; the parotids add serous, amylase-rich saliva when eating. Salivation is controlled mainly by <b>parasympathetic</b> nerves (cranial nerves VII and IX); sympathetic stimulation makes it thick and scant (dry mouth when nervous).</p>
<p><b>Three phases of swallowing</b>:</p>
<ol>
<li><b>Voluntary (oral) phase</b>: the tongue pushes the bolus back into the oropharynx.</li>
<li><b>Pharyngeal phase</b> (involuntary): touch receptors trigger the <b>swallowing center</b> in the medulla and pons. The soft palate and uvula rise to close the nasopharynx, the larynx rises and the epiglottis folds down, the vocal folds close, and breathing briefly stops.</li>
<li><b>Esophageal phase</b> (involuntary): the upper esophageal sphincter relaxes and peristalsis carries the bolus to the stomach in a few seconds.</li>
</ol>
<p>The esophagus has <b>stratified squamous</b> epithelium, an <b>adventitia</b>, and muscle that changes from skeletal (upper third) to mixed to smooth (lower third). It pierces the diaphragm at the <b>esophageal hiatus</b>. The LES is a physiological sphincter (no thick ring of muscle), helped by the diaphragm crura.</p>`,
        `<p><b>Dysphagia and aspiration</b>: after a stroke, with Parkinson disease, ALS or advanced dementia, the pharyngeal phase may be weak or uncoordinated. Signs include coughing or choking with meals, a wet or gurgly voice, pocketing food, drooling and recurrent pneumonia.</p>
<ul>
<li>Screen swallowing before giving anything by mouth (including pills) after a stroke; refer to speech-language pathology.</li>
<li>Sit the client <b>upright at 90 degrees</b>, use a <b>chin tuck</b>, small bites and slow pacing, and thickened liquids if ordered. Keep upright 30 minutes after eating. Have suction available.</li>
</ul>
<p><b>GERD</b> (gastroesophageal reflux disease): a weak LES lets acid back up. Teach: elevate the head of the bed 6 to 8 inches, avoid lying down for 2 to 3 hours after eating, eat smaller meals, lose weight if needed, and limit triggers (fatty foods, chocolate, caffeine, alcohol, peppermint, smoking). Chronic reflux can cause <b>Barrett esophagus</b>, a precancerous change from squamous to columnar epithelium (metaplasia).</p>
<p><b>Hiatal hernia</b>: part of the stomach slides up through the esophageal hiatus, worsening reflux. Older adults and clients with obesity are at higher risk.</p>`,
        `<p><b>Achalasia</b> results from loss of inhibitory neurons (which release nitric oxide and VIP) in the myenteric plexus, so the LES fails to relax and peristalsis is absent; the esophagus dilates above a "bird's beak" narrowing. High-resolution manometry with the Chicago Classification divides it into three types with different responses to treatment. <b>Peroral endoscopic myotomy</b> (POEM), in which the muscle is cut through a tunnel in the submucosa, rivals laparoscopic Heller myotomy but causes more reflux afterward.</p>
<p><b>Eosinophilic esophagitis</b> is a type 2 (allergic) inflammatory disease driven by food antigens, IL-13 and IL-5; it presents with dysphagia and food impaction in young men with atopy. Treatment includes elimination diets, swallowed topical steroids, PPIs, and dupilumab (an IL-4 receptor alpha antibody, FDA approved for EoE in 2022). Potassium-competitive acid blockers such as <b>vonoprazan</b> (approved for erosive esophagitis in November 2023) block the proton pump reversibly without needing acid activation, giving faster and steadier acid suppression than PPIs.</p>`,
      ],
      clinical: `<p><b>Pills count as food for a client who can't swallow safely.</b> A stroke client must pass a swallow screen before any oral intake, including medications. If you see coughing, choking or a wet voice during meals, stop feeding, keep them upright and notify the provider and speech therapy.</p>`,
      remember: 'Salivary glands from big to small: "Parotid Party, Sub-man, Sub-lingual." Swallowing: "Oral is Optional (voluntary); Pharynx and Esophagus are Automatic." Aspiration safety: "Sit at 90, tuck the chin, stay up 30."',
    },
  ],
  flashcards: [
    { front: 'Organs of the alimentary canal in order', back: 'Mouth, pharynx, esophagus, stomach, small intestine, large intestine, anus.' },
    { front: 'Accessory digestive organs', back: 'Teeth, tongue, salivary glands, liver, gallbladder, pancreas.' },
    { front: 'Six digestive processes', back: 'Ingestion, propulsion, mechanical digestion, chemical digestion, absorption, defecation.' },
    { front: 'Peristalsis', back: 'Waves of smooth muscle contraction that push food along the GI tract.' },
    { front: 'Four layers of the GI wall (inside out)', back: 'Mucosa, submucosa, muscularis externa, serosa (adventitia in the esophagus).' },
    { front: 'Myenteric plexus controls...', back: 'Motility (GI movement). It lies between the circular and longitudinal muscle layers.' },
    { front: 'Submucosal plexus controls...', back: 'Secretion and local blood flow.' },
    { front: 'Mesentery', back: 'Double fold of peritoneum that anchors the intestines and carries their vessels and nerves.' },
    { front: 'Effect of parasympathetic (vagus) stimulation on digestion', back: 'Increases motility and secretion ("rest and digest").' },
    { front: 'Salivary amylase', back: 'Enzyme in saliva that begins digesting starch.' },
    { front: 'Three pairs of salivary glands', back: 'Parotid, submandibular, sublingual.' },
    { front: 'Number of adult teeth', back: '32 permanent (20 deciduous in children).' },
    { front: 'Bolus', back: 'Ball of chewed food mixed with saliva, ready to swallow.' },
    { front: 'What closes over the larynx during swallowing?', back: 'The epiglottis.' },
    { front: 'Where is the swallowing center?', back: 'Medulla and pons.' },
    { front: 'Lower esophageal sphincter (LES)', back: 'Opens to let food into the stomach and closes to keep acid out of the esophagus.' },
    { front: 'Epithelium of the esophagus', back: 'Stratified squamous (resists wear and tear).' },
    { front: 'Order of abdominal assessment', back: 'Inspect, auscultate, percuss, palpate.' },
    { front: 'Barrett esophagus', back: 'Precancerous metaplasia of the lower esophagus from squamous to columnar epithelium, caused by chronic reflux.' },
    { front: 'Aspiration precautions', back: 'Upright 90 degrees, chin tuck, small bites, thickened liquids if ordered, stay upright 30 minutes after meals.' },
  ],
};
