export default {
  id: 'digestion-absorption',
  title: 'Chemical Digestion and Absorption',
  summary: 'Which enzymes break down carbohydrates, proteins, fats and nucleic acids, where they work, and how the products, water, vitamins and minerals get into blood or lymph.',
  objectives: [
    'For each class of nutrient, name the enzymes, their sources and the end products of digestion.',
    'Explain how monosaccharides and amino acids are absorbed into blood.',
    'Describe emulsification, micelles and chylomicrons in fat absorption.',
    'Explain where and how water, vitamins (especially B12) and minerals are absorbed, and relate this to clinical conditions.',
  ],
  sections: [
    {
      id: 'chemical-digestion',
      title: 'Breaking food down: enzymes',
      figure: 'enzymeMap',
      levels: [
        `<p>Food is made of big molecules, like long chains of beads. Your body can only soak up single beads. So your gut uses tiny chemical scissors called <b>enzymes</b> to snip the chains apart. There are different scissors for different foods: some cut up <b>starch</b> (like bread) into sugar, some cut up <b>protein</b> (like meat or beans) into amino acids, and some cut up <b>fat</b>. Spit, the stomach, the pancreas and the small intestine each add their own scissors.</p>`,
        `<p><b>Chemical digestion</b> uses enzymes to split large molecules by adding water (<b>hydrolysis</b>).</p>
<ul>
<li><b>Carbohydrates</b> (starch, sugars) → <b>monosaccharides</b> (glucose, fructose, galactose). Enzymes: salivary and pancreatic <b>amylase</b>, then brush border enzymes (maltase, sucrase, lactase).</li>
<li><b>Proteins</b> → <b>amino acids</b>. Enzymes: <b>pepsin</b> (stomach), <b>trypsin</b> and <b>chymotrypsin</b> (pancreas), then brush border peptidases.</li>
<li><b>Fats</b> (triglycerides) → <b>fatty acids</b> and <b>monoglycerides</b>. Bile first emulsifies the fat, then pancreatic <b>lipase</b> digests it.</li>
<li><b>Nucleic acids</b> (DNA, RNA) → sugars, phosphates and bases. Enzymes: pancreatic <b>nucleases</b>, then brush border enzymes.</li>
</ul>
<p>Most chemical digestion happens in the <b>small intestine</b>, using enzymes from the pancreas and the brush border.</p>`,
        `<p><b>Carbohydrates</b>: salivary amylase starts starch digestion (it is inactivated by stomach acid); <b>pancreatic amylase</b> continues it in the duodenum, producing maltose, maltotriose and α-dextrins. Brush border enzymes finish: <b>α-dextrinase</b>, <b>maltase</b> (maltose → 2 glucose), <b>sucrase</b> (sucrose → glucose + fructose) and <b>lactase</b> (lactose → glucose + galactose). Cellulose (fiber) is not digested by human enzymes.</p>
<p><b>Proteins</b>: <b>pepsin</b> (works best at pH about 2) digests 10 to 15% of protein in the stomach. In the small intestine, <b>trypsin</b>, <b>chymotrypsin</b> and <b>carboxypeptidase</b> from the pancreas and <b>aminopeptidase</b> and <b>dipeptidase</b> from the brush border yield amino acids, dipeptides and tripeptides.</p>
<p><b>Lipids</b>: lingual and gastric lipase do a little. Most fat digestion happens in the duodenum: <b>bile salts emulsify</b> large fat globules into tiny droplets (more surface area), then <b>pancreatic lipase</b> splits each triglyceride into <b>two free fatty acids and a monoglyceride</b>. Phospholipases and cholesterol esterase handle the other lipids.</p>
<p><b>Nucleic acids</b>: pancreatic ribonuclease and deoxyribonuclease → nucleotides; brush border <b>nucleosidases</b> and <b>phosphatases</b> → pentose sugars, phosphates and nitrogenous bases.</p>`,
        `<p><b>Lactose intolerance</b>: lactase normally declines after childhood in most of the world's adults. Undigested lactose draws water into the bowel and is fermented by bacteria, causing bloating, gas and diarrhea. Teach lactose-free products, lactase supplements, and other calcium sources.</p>
<p><b>Pancreatic insufficiency</b> (chronic pancreatitis, cystic fibrosis, pancreatic cancer or surgery): poor fat digestion causes <b>steatorrhea</b> (pale, bulky, greasy, foul-smelling stools that float) and weight loss. <b>Pancrelipase</b> capsules go with every meal and snack; do not crush or chew the enteric-coated beads (they can be sprinkled on applesauce for children). Monitor stool character and weight.</p>
<p><b>Celiac disease</b>: an immune reaction to gluten (wheat, barley, rye) flattens the villi, causing malabsorption, diarrhea, anemia, osteoporosis and failure to thrive in children. Treatment is a lifelong gluten-free diet; read labels and watch for hidden gluten in medications.</p>
<p><b>Orlistat</b>, a weight-loss drug, blocks lipase, so it causes oily stools and can reduce absorption of fat-soluble vitamins; a multivitamin is taken at least 2 hours apart from it.</p>`,
        `<p>Most adults worldwide are <b>lactase nonpersistent</b>; continued expression into adulthood arose independently several times in herding populations through regulatory variants in an enhancer within the neighboring <i>MCM6</i> gene (for example, −13910C>T in northern Europeans and several distinct variants in East African pastoralists), a textbook case of convergent evolution and gene-culture coevolution. Ancient DNA shows lactase persistence rose to high frequency in Europe only within the last few thousand years, long after dairying began, suggesting strong selection during famine or disease.</p>
<p>Trypsin activation is tightly controlled: trypsin can activate more trypsinogen (autoactivation), so the pancreas makes SPINK1 (a trypsin inhibitor) and trypsin can cleave itself. Gain-of-function mutations in <i>PRSS1</i> (cationic trypsinogen) and loss-of-function mutations in <i>SPINK1</i> or <i>CFTR</i> cause hereditary and idiopathic chronic pancreatitis, supporting the theory that premature intra-acinar trypsin activation starts the disease. Lipase digestion occurs at the oil-water interface and requires <b>colipase</b>, which anchors lipase to emulsified droplets coated in bile salts that would otherwise displace it.</p>`,
      ],
      clinical: `<p><b>Pancrelipase goes with food, every time.</b> It digests only what is in the gut alongside it. Give it with each meal and snack, don't crush the beads, and track stools: fewer, firmer, less greasy stools mean the dose is working.</p>`,
      remember: 'Enzyme names tell you the target: "-ase" + what it cuts (lact-ase cuts lactose, lip-ase cuts lipid, prote-ase cuts protein). End products: "Carbs to Monosaccharides, Proteins to Amino acids, Fats to Fatty acids and Monoglycerides." Lactose = Glucose + Galactose: "Lactose has two G\'s."',
    },
    {
      id: 'absorption',
      title: 'Absorption: getting nutrients into the body',
      levels: [
        `<p>Once food is snipped into tiny pieces, the pieces have to get from inside the gut into your body. The cells lining the small intestine grab them and pass them into tiny <b>blood vessels</b> inside each villus. Sugar and protein pieces go into the blood, which takes them to the <b>liver</b> first, like a security checkpoint. Fat pieces are different: they get packed into little fat bubbles and go into special tubes called <b>lymph vessels</b> first, then later join the blood.</p>`,
        `<p><b>Absorption</b> is the movement of nutrients from the gut into blood or lymph, mostly in the <b>small intestine</b> (especially the duodenum and jejunum).</p>
<ul>
<li><b>Monosaccharides</b> and <b>amino acids</b> → <b>blood capillaries</b> in the villi → <b>hepatic portal vein</b> → liver.</li>
<li><b>Fats</b> → packed into <b>chylomicrons</b> → <b>lacteals</b> (lymph) → eventually the bloodstream.</li>
<li><b>Water</b>: follows absorbed nutrients and salts by osmosis. Most is absorbed in the small intestine; the colon takes up much of the rest.</li>
<li><b>Vitamins</b>: <b>fat-soluble</b> vitamins (<b>A, D, E, K</b>) are absorbed along with fat. Water-soluble vitamins (B and C) are absorbed with water, except <b>vitamin B<sub>12</sub></b>, which needs <b>intrinsic factor</b> from the stomach and is absorbed in the <b>ileum</b>.</li>
<li><b>Minerals</b>: iron and calcium are absorbed mainly in the duodenum. Calcium absorption needs <b>vitamin D</b>.</li>
</ul>`,
        `<p><b>Carbohydrates</b>: glucose and galactose enter enterocytes by <b>secondary active transport</b> with Na<sup>+</sup> (the <b>SGLT1</b> cotransporter, powered by the Na<sup>+</sup>/K<sup>+</sup> pump on the basolateral side); fructose enters by facilitated diffusion (<b>GLUT5</b>). All three leave the cell through <b>GLUT2</b> into capillaries.</p>
<p><b>Proteins</b>: amino acids enter by several Na<sup>+</sup>-dependent cotransporters; dipeptides and tripeptides enter with H<sup>+</sup> (PepT1) and are split inside the cell. Infants can absorb some intact proteins (such as antibodies in breast milk) by endocytosis.</p>
<p><b>Lipids</b>:</p>
<ol>
<li>Bile salts gather fatty acids, monoglycerides, cholesterol and fat-soluble vitamins into <b>micelles</b>, which ferry them through the watery layer to the brush border.</li>
<li>Lipids diffuse into the enterocyte (bile salts stay behind and are reused in the ileum).</li>
<li>In the smooth ER, they are rebuilt into triglycerides and packaged with cholesterol, phospholipids and proteins into <b>chylomicrons</b>.</li>
<li>Chylomicrons are too big for capillaries, so they leave by exocytosis into <b>lacteals</b> → lymph → <b>thoracic duct</b> → left subclavian vein. Short- and medium-chain fatty acids go straight into blood.</li>
</ol>
<p><b>Water and electrolytes</b>: of about 9 L a day, roughly 80% is absorbed in the small intestine and most of the rest in the colon. Water follows Na<sup>+</sup> (osmosis). <b>Iron</b> is absorbed as ferrous iron (Fe<sup>2+</sup>) in the duodenum and controlled by the body's needs; vitamin C improves it. <b>Calcium</b> absorption is increased by <b>calcitriol</b> (active vitamin D) under PTH control.</p>`,
        `<p><b>Oral rehydration solution</b> (ORS) works because of SGLT1: glucose pulls sodium into cells, and water follows, even when cholera or other infections are making the gut secrete fluid. Plain water or sugary sports drinks and juice (too much sugar, too little sodium) are less effective and can worsen diarrhea.</p>
<p><b>Vitamin B<sub>12</sub> deficiency</b> (megaloblastic anemia, numbness and tingling, memory problems, a smooth red tongue): causes include <b>pernicious anemia</b> (autoimmune loss of intrinsic factor), gastrectomy, gastric bypass, ileal resection or Crohn disease, long-term PPIs or metformin, and a vegan diet. If absorption is the problem, B<sub>12</sub> is given by <b>injection</b> (or high-dose oral), often for life. Neurologic damage may be permanent if treatment is delayed.</p>
<p><b>Fat malabsorption</b> (cystic fibrosis, cholestasis, short bowel) means low <b>A, D, E and K</b>: night blindness, bone loss, neuropathy and bleeding (watch the INR).</p>
<p><b>After bariatric surgery</b> (especially Roux-en-Y), lifelong supplements of iron, calcium citrate, vitamin D, B<sub>12</sub> and a multivitamin are needed because the duodenum is bypassed and less acid and intrinsic factor are made.</p>
<p><b>Iron</b> pills: best absorbed on an empty stomach with vitamin C; take apart from calcium, antacids, tea and dairy. Expect dark stools.</p>`,
        `<p>The 1978 Lancet called oral rehydration therapy "potentially the most important medical advance this century," because the discovery that glucose-coupled Na<sup>+</sup> absorption remains intact in cholera (whose toxin permanently activates G<sub>s</sub>, raising cAMP and driving CFTR chloride secretion) let a cheap solution replace IV fluids for millions of children. SGLT1 couples 2 Na<sup>+</sup> to each glucose, and its water cotransport is debated. Whether GLUT2 also moves to the apical membrane at high luminal glucose remains controversial.</p>
<p>Chylomicron assembly requires <b>apolipoprotein B-48</b>, made from the same gene as hepatic apoB-100 by <b>RNA editing</b> (APOBEC-1 converts a C to U, creating a stop codon), and <b>microsomal triglyceride transfer protein</b> (MTP). MTP loss causes abetalipoproteinemia (fat malabsorption, acanthocytes, vitamin E deficiency neuropathy); the MTP inhibitor lomitapide treats homozygous familial hypercholesterolemia at the cost of steatosis. Iron absorption is governed by <b>hepcidin</b>, a liver hormone that degrades the iron exporter ferroportin; inflammation raises hepcidin (anemia of inflammation), and HFE mutations lower it (hereditary hemochromatosis). Pernicious anemia autoantibodies target the parietal cell H<sup>+</sup>/K<sup>+</sup> ATPase and intrinsic factor.</p>`,
      ],
      clinical: `<p><b>Give B12 by shot when the gut can't absorb it.</b> Clients with pernicious anemia, gastric bypass or ileal resection lack intrinsic factor or the absorption site, so oral B12 in normal doses won't work. Watch for numbness, tingling and memory changes, and teach that treatment is often lifelong.</p>`,
      remember: 'Fat-soluble vitamins: "ADEK go with fat" (they hide in fat, like a deck of cards in a greasy pocket). Route: "Sugars and amino acids ride the Portal bus to the liver; fats take the Lymph limo." B12 needs a "Pass" (intrinsic factor) and gets in at the "End" (terminal ileum).',
    },
  ],
  flashcards: [
    { front: 'Hydrolysis', back: 'Splitting a molecule by adding water; how digestive enzymes work.' },
    { front: 'End products of carbohydrate digestion', back: 'Monosaccharides: glucose, fructose, galactose.' },
    { front: 'End products of protein digestion', back: 'Amino acids (plus some dipeptides and tripeptides).' },
    { front: 'End products of fat digestion', back: 'Free fatty acids and monoglycerides.' },
    { front: 'Where does most chemical digestion happen?', back: 'The small intestine.' },
    { front: 'Lactase splits lactose into...', back: 'Glucose and galactose.' },
    { front: 'Sucrase splits sucrose into...', back: 'Glucose and fructose.' },
    { front: 'Pepsin', back: 'Stomach enzyme (from pepsinogen) that begins protein digestion; works best at about pH 2.' },
    { front: 'Pancreatic proteases', back: 'Trypsin, chymotrypsin, carboxypeptidase.' },
    { front: 'Emulsification', back: 'Bile salts break large fat globules into small droplets, increasing surface area for lipase.' },
    { front: 'Micelle', back: 'Bile salt cluster that carries fatty acids, monoglycerides and fat-soluble vitamins to the brush border.' },
    { front: 'Chylomicron', back: 'Lipoprotein package made in enterocytes that carries absorbed fats into lacteals.' },
    { front: 'Where do absorbed sugars and amino acids go first?', back: 'Hepatic portal vein to the liver.' },
    { front: 'How is glucose absorbed?', back: 'Secondary active transport with Na+ (SGLT1), then out via GLUT2.' },
    { front: 'Fat-soluble vitamins', back: 'A, D, E, K.' },
    { front: 'Vitamin B12 absorption requires... and occurs in...', back: 'Intrinsic factor; the terminal ileum.' },
    { front: 'Pernicious anemia', back: 'Autoimmune loss of intrinsic factor, causing B12 deficiency; treated with B12 injections.' },
    { front: 'Steatorrhea', back: 'Fatty, pale, bulky, foul-smelling stool from fat malabsorption.' },
    { front: 'Why does oral rehydration solution contain glucose and sodium?', back: 'SGLT1 absorbs them together, and water follows by osmosis.' },
    { front: 'Celiac disease', back: 'Immune reaction to gluten that damages villi; treated with a lifelong gluten-free diet.' },
  ],
};
