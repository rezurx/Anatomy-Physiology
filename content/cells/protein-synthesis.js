export default {
  id: 'protein-synthesis',
  title: 'Protein Synthesis',
  summary: 'How a gene becomes a protein: transcription, translation, the genetic code and mutations.',
  objectives: [
    'Explain the central dogma (DNA to RNA to protein).',
    'Describe transcription and mRNA processing.',
    'Describe translation, including the roles of mRNA, tRNA and ribosomes.',
    'Use the genetic code and predict the effect of mutations.',
  ],
  sections: [
    {
      id: 'transcription',
      title: 'From DNA to RNA: transcription',
      figure: 'dogma',
      levels: [
        `<p>The DNA instruction book is too precious to leave the nucleus, a bit like a library book you are not allowed to take home. So the cell makes a <b>copy of just one recipe</b> to take out. That copy is called <b>messenger RNA</b> (mRNA).</p>
<p>Making this copy is called <b>transcription</b>, which is a fancy word for "writing it down."</p>`,
        `<p>Cells use DNA instructions to make <b>proteins</b>. This happens in two steps. Step one is <b>transcription</b>, which happens in the <b>nucleus</b>.</p>
<ol>
<li>An enzyme called <b>RNA polymerase</b> attaches to the start of a gene (the <b>promoter</b>).</li>
<li>It unzips that part of the DNA and builds a matching strand of <b>messenger RNA (mRNA)</b>, using one DNA strand as a template. In RNA, <b>U (uracil)</b> pairs with A instead of T.</li>
<li>When it reaches the end of the gene, the mRNA is released.</li>
</ol>
<p>Before leaving the nucleus, the mRNA is edited: parts that do not code for protein (<b>introns</b>) are cut out, and the coding parts (<b>exons</b>) are joined together. Then the mRNA exits through a nuclear pore.</p>`,
        `<p>The <b>central dogma</b>: DNA → (transcription) → RNA → (translation) → protein. A <b>gene</b> is a DNA segment that carries the code for a polypeptide (or functional RNA).</p>
<p><b>Transcription</b> (nucleus) produces RNA from a DNA template:</p>
<ol>
<li><b>Initiation:</b> transcription factors help <b>RNA polymerase</b> bind the <b>promoter</b> (e.g. TATA box) upstream of the gene. The DNA unwinds locally.</li>
<li><b>Elongation:</b> RNA polymerase reads the <b>template (antisense) strand</b> 3' to 5' and builds complementary RNA 5' to 3' (A-U, T-A, C-G, G-C). The RNA matches the <b>coding (sense) strand</b>, with U in place of T.</li>
<li><b>Termination:</b> at the end of the gene, the pre-mRNA is released.</li>
</ol>
<p><b>mRNA processing</b> turns pre-mRNA into mature mRNA: a <b>5' cap</b> and a <b>poly-A tail</b> are added (protect the mRNA and help export and translation), and <b>splicing</b> by spliceosomes removes <b>introns</b> and joins <b>exons</b>. <b>Alternative splicing</b> lets one gene produce several different proteins.</p>
<p>Three RNA types work in protein synthesis: <b>mRNA</b> (carries the code), <b>tRNA</b> (brings amino acids), <b>rRNA</b> (part of ribosomes).</p>`,
        `<p>Clinical links:</p>
<ul>
<li><b>Gene expression is regulated</b>: steroid and thyroid hormones enter cells, bind intracellular receptors, and act as transcription factors. That is why <b>corticosteroids</b> and <b>thyroid hormone</b> take hours to days to show their full effect, unlike drugs acting on membrane receptors.</li>
<li>Corticosteroids reduce inflammation partly by turning off transcription of inflammatory genes. Long-term use has wide side effects (hyperglycemia, infection risk, bone loss, poor wound healing) because they change gene expression in many tissues. They must be tapered, not stopped abruptly.</li>
<li><b>mRNA vaccines</b> (e.g. COVID-19 vaccines) deliver mRNA in lipid nanoparticles. Cells translate it into a viral protein that trains the immune system. The mRNA never enters the nucleus and does not change the person's DNA, a common patient question.</li>
<li><b>Rifampin</b> (TB) blocks bacterial RNA polymerase. Teach patients it turns urine, sweat and tears orange-red and can stain contact lenses.</li>
</ul>`,
        `<p>RNA polymerase II transcribes mRNA and most regulatory RNAs; Pol I makes 45S pre-rRNA in the nucleolus and Pol III makes tRNA and 5S rRNA. Pol II initiation requires general transcription factors (TFIID binding via TBP, TFIIB, TFIIF, TFIIE, TFIIH whose CDK7 phosphorylates Ser5 of the CTD heptad repeat YSPTSPS) and Mediator bridging enhancer-bound activators. Promoter-proximal pausing (NELF, DSIF) released by P-TEFb (CDK9) phosphorylating Ser2 is a major rate-limiting control point. The CTD phosphorylation code coordinates co-transcriptional capping, splicing and 3' end processing (CPSF recognition of AAUAAA, cleavage and polyadenylation).</p>
<p>About 95% of multi-exon human genes are alternatively spliced. Splicing errors cause disease (about 10 to 15% of pathogenic point mutations affect splicing), and splicing is now therapeutically targetable: <b>nusinersen</b>, an antisense oligonucleotide, blocks an intronic splicing silencer in SMN2 to restore exon 7 inclusion in spinal muscular atrophy, and <b>risdiplam</b> is an oral small molecule with the same effect. Eteplirsen-type exon-skipping oligonucleotides restore the reading frame in some Duchenne muscular dystrophy mutations. Nucleoside-modified mRNA (N1-methylpseudouridine, Karikó and Weissman, Nobel 2023) evades innate RNA sensors such as TLR7/8 and RIG-I, increasing translation and reducing inflammation, which enabled mRNA vaccines.</p>`,
      ],
      remember: 'TRANScription = TRANSfer the words to a new copy (same language, nucleic acid). TRANSLation = TRANSLATE into a new language (amino acids).',
    },
    {
      id: 'translation',
      title: 'From RNA to protein: translation',
      levels: [
        `<p>The mRNA copy travels out of the nucleus to a <b>ribosome</b>, the cell's protein-building machine.</p>
<p>The ribosome reads the message three letters at a time. Each three-letter "word" means one building block, called an <b>amino acid</b>. Little helpers bring the right blocks, and the ribosome snaps them together in a long chain, like snapping beads onto a necklace. When the chain is done, it folds up into a <b>protein</b>, which can be part of your hair, a muscle, or a helper that makes chemical reactions happen.</p>`,
        `<p>Step two of protein synthesis is <b>translation</b>, which happens at <b>ribosomes</b> in the cytoplasm.</p>
<ul>
<li>The ribosome reads mRNA three bases at a time. Each group of three is a <b>codon</b>, and each codon stands for one <b>amino acid</b>.</li>
<li><b>Transfer RNA (tRNA)</b> molecules carry amino acids. Each tRNA has an <b>anticodon</b> that matches a codon on the mRNA.</li>
<li>Translation begins at the <b>start codon AUG</b>. The ribosome moves along the mRNA, and amino acids are linked by <b>peptide bonds</b> into a chain.</li>
<li>It ends at a <b>stop codon</b>. The finished chain (polypeptide) folds into a working protein.</li>
</ul>`,
        `<p><b>Translation</b> converts the mRNA base sequence into an amino acid sequence at the ribosome.</p>
<ul>
<li><b>Codon:</b> three-base sequence on mRNA specifying one amino acid. There are 64 codons: 61 code for amino acids and 3 are <b>stop codons</b> (UAA, UAG, UGA). <b>AUG</b> is the <b>start codon</b> and codes for methionine. The code is <b>redundant</b> (most amino acids have several codons) but not ambiguous.</li>
<li><b>Anticodon:</b> three-base sequence on tRNA, complementary to the codon. Each tRNA carries a specific amino acid.</li>
</ul>
<ol>
<li><b>Initiation:</b> the small ribosomal subunit binds mRNA and finds AUG; the initiator tRNA (methionine) pairs with it; the large subunit joins.</li>
<li><b>Elongation:</b> the ribosome has three sites: <b>A</b> (aminoacyl, incoming tRNA), <b>P</b> (peptidyl, holds the growing chain) and <b>E</b> (exit). A peptide bond forms between the amino acids; the ribosome shifts one codon (translocation).</li>
<li><b>Termination:</b> a stop codon enters the A site, a release factor binds, and the polypeptide is released.</li>
</ol>
<p>Proteins destined for secretion start with a <b>signal sequence</b> that directs the ribosome to the rough ER. After translation, many proteins are folded with help from <b>chaperones</b> and modified in the ER and Golgi.</p>
<p><b>Worked example:</b> DNA template 3'-TAC GGA TTT ACT-5' → mRNA 5'-AUG CCU AAA UGA-3' → Met-Pro-Lys-stop.</p>`,
        `<p>Many <b>antibiotics</b> work by blocking bacterial ribosomes, which are different from ours:</p>
<ul>
<li><b>Aminoglycosides</b> (gentamicin, tobramycin): <b>nephrotoxic and ototoxic</b>. Monitor peak and trough levels, BUN and creatinine, urine output, and hearing (tinnitus, hearing loss) and balance.</li>
<li><b>Tetracyclines</b> (doxycycline): avoid in pregnancy and young children (tooth discoloration); take with a full glass of water and stay upright to prevent esophageal injury; avoid taking with dairy, antacids or iron.</li>
<li><b>Macrolides</b> (azithromycin): can prolong the QT interval.</li>
</ul>
<p><b>Why proteins matter to nurses:</b> enzymes, hormones like insulin, antibodies, hemoglobin, clotting factors and albumin are all proteins. Low <b>albumin</b> (normal about 3.5 to 5.0 g/dL) reflects poor nutrition or liver disease and causes edema because albumin holds water in the bloodstream. Protein intake supports wound healing.</p>`,
        `<p>The ribosome is a ribozyme: peptidyl transfer is catalyzed by 28S rRNA in the peptidyl transferase center, with no protein side chains within catalytic distance, supporting RNA-world hypotheses. Eukaryotic initiation is largely cap-dependent: eIF4F (eIF4E cap binding, eIF4G scaffold, eIF4A helicase) recruits the 43S complex (40S, eIF2-GTP-Met-tRNAi, eIF3), which scans to the first AUG in good Kozak context. Elongation uses eEF1A for aminoacyl-tRNA delivery and eEF2 for translocation (the target of diphtheria toxin and Pseudomonas exotoxin A, which ADP-ribosylate diphthamide). Termination uses eRF1, a tRNA mimic recognizing all three stop codons, with eRF3.</p>
<p>Translation is a major control point: the integrated stress response phosphorylates eIF2α (via PERK, GCN2, PKR, HRI), dampening global initiation while selectively translating ATF4 through upstream ORFs, and mTORC1 controls cap-dependent initiation via 4E-BP phosphorylation. mRNA surveillance includes nonsense-mediated decay (premature stop codons upstream of an exon junction complex), which shapes phenotypes and whether a nonsense mutation behaves as a null allele; read-through agents (ataluren) and nonsense suppressor tRNAs are therapeutic approaches. Ribosome profiling (Ingolia, 2009) revealed pervasive translation of small ORFs and alternative start sites.</p>`,
      ],
      remember: 'Start codon AUG ("AUGust starts"). Stops: UAA "U Are Away," UAG "U Are Gone," UGA "U Go Away."',
    },
    {
      id: 'mutations',
      title: 'Mutations',
      levels: [
        `<p>Sometimes there is a <b>typo</b> in the DNA instructions. This is called a <b>mutation</b>.</p>
<p>Some typos do not matter at all, like spelling "colour" instead of "color." Some change the meaning a little. And some make the instructions not work, which can cause sickness. Mutations can also be how living things slowly change over very long times.</p>`,
        `<p>A <b>mutation</b> is a change in the DNA sequence. Mutations can happen from copying mistakes or from damage by things like <b>UV light</b>, <b>radiation</b>, <b>tobacco smoke</b> and certain chemicals (<b>mutagens</b>).</p>
<ul>
<li><b>Point (substitution) mutation:</b> one base is swapped for another. It may change one amino acid, or none at all.</li>
<li><b>Insertion or deletion:</b> a base is added or removed. This shifts how every following codon is read (<b>frameshift</b>) and usually ruins the protein.</li>
</ul>
<p>Example: in <b>sickle cell disease</b>, a single base change makes one wrong amino acid in hemoglobin, which makes red blood cells bend into a sickle shape.</p>`,
        `<p><b>Mutations</b> are permanent changes in DNA sequence, caused by replication errors or mutagens (UV, ionizing radiation, chemicals).</p>
<table>
<tr><th>Type</th><th>Change</th><th>Effect</th></tr>
<tr><td><b>Silent</b></td><td>Base substitution, codon still codes the same amino acid</td><td>None (redundancy of the code)</td></tr>
<tr><td><b>Missense</b></td><td>Substitution changes one amino acid</td><td>Variable; e.g. sickle cell (glutamate to valine in beta-globin)</td></tr>
<tr><td><b>Nonsense</b></td><td>Substitution creates a stop codon</td><td>Truncated, usually nonfunctional protein</td></tr>
<tr><td><b>Frameshift</b></td><td>Insertion or deletion not in multiples of 3</td><td>Shifts reading frame; all downstream codons change</td></tr>
</table>
<p><b>Somatic</b> mutations occur in body cells and are not inherited (but can cause cancer). <b>Germline</b> mutations are in eggs or sperm and can be passed to offspring.</p>`,
        `<ul>
<li><b>Sickle cell disease:</b> missense mutation in beta-globin. Sickled cells block small vessels, causing painful <b>vaso-occlusive crises</b>. Nursing priorities: pain control (often opioids), <b>hydration</b>, oxygen if hypoxic, warmth, and infection prevention. Triggers include dehydration, cold, infection, hypoxia and stress.</li>
<li><b>Cystic fibrosis:</b> most commonly a deletion of three bases (removing one amino acid, phenylalanine 508) in the CFTR chloride channel; the protein misfolds and is destroyed. Teach pancreatic enzyme replacement with meals and airway clearance.</li>
<li><b>Sun protection</b> matters because UV causes DNA mutations in skin cells, leading to skin cancers. Teach sunscreen, protective clothing and skin checks (ABCDE of melanoma).</li>
<li>Smoking cessation education: tobacco contains many mutagens and carcinogens.</li>
</ul>`,
        `<p>Variant interpretation in clinical genomics follows ACMG/AMP criteria (pathogenic to benign, five tiers), with a large burden of variants of uncertain significance. Effects are not predictable from class alone: synonymous variants can disrupt splicing enhancers or codon-dependent folding kinetics, missense effects depend on structural context (now often modeled with AlphaMissense-type predictors), and nonsense variants escaping NMD (in the last exon) can produce dominant-negative truncated proteins.</p>
<p>CFTR illustrates mutation-class-specific pharmacology: F508del (class II folding/trafficking defect) is corrected by elexacaftor/tezacaftor plus the potentiator ivacaftor, now effective for about 90% of patients, while G551D (class III gating) responds to ivacaftor alone. Sickle cell disease now has gene-based therapies: exagamglogene autotemcel (Casgevy, 2023) uses CRISPR-Cas9 to disrupt the BCL11A erythroid enhancer in autologous stem cells, reactivating fetal hemoglobin, and lovotibeglogene autotemcel adds an anti-sickling beta-globin via lentivirus. UV induces cyclobutane pyrimidine dimers and 6-4 photoproducts (C>T and CC>TT signatures, COSMIC SBS7), repaired by nucleotide excision repair; its deficiency causes xeroderma pigmentosum with a roughly 1,000-fold or greater skin cancer risk.</p>`,
      ],
      remember: 'Frameshift example: THE FAT CAT ATE THE RAT. Delete one letter (THE ATC ATA TET HER AT) and everything after it becomes nonsense.',
    },
  ],
  flashcards: [
    { front: 'Central dogma', back: 'DNA → (transcription) → RNA → (translation) → protein.' },
    { front: 'Where do transcription and translation occur?', back: 'Transcription: nucleus. Translation: ribosomes in the cytoplasm (free or on rough ER).' },
    { front: 'Enzyme that makes RNA', back: 'RNA polymerase (binds the promoter).' },
    { front: 'Introns vs exons', back: 'Introns are removed (intervening). Exons are kept and expressed.' },
    { front: 'mRNA processing steps', back: '5\' cap, poly-A tail, splicing out of introns.' },
    { front: 'Codon vs anticodon', back: 'Codon: 3 bases on mRNA. Anticodon: complementary 3 bases on tRNA.' },
    { front: 'Start codon', back: 'AUG (methionine).' },
    { front: 'Stop codons', back: 'UAA, UAG, UGA.' },
    { front: 'Roles of mRNA, tRNA, rRNA', back: 'mRNA carries code; tRNA brings amino acids; rRNA forms ribosomes and catalyzes peptide bonds.' },
    { front: 'Ribosome A, P, E sites', back: 'A: incoming aminoacyl-tRNA. P: holds growing peptide chain. E: exit for empty tRNA.' },
    { front: 'Missense vs nonsense mutation', back: 'Missense: one amino acid changed. Nonsense: creates a premature stop codon.' },
    { front: 'Frameshift mutation', back: 'Insertion or deletion (not a multiple of 3) that shifts the reading frame, changing all downstream codons.' },
    { front: 'Mutation in sickle cell disease', back: 'Missense point mutation in beta-globin (glutamate replaced by valine).' },
    { front: 'Do mRNA vaccines change DNA?', back: 'No. The mRNA stays in the cytoplasm, is translated, and is broken down. It never enters the nucleus.' },
  ],
};
