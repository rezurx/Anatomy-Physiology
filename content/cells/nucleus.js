export default {
  id: 'nucleus',
  title: 'The Nucleus and DNA',
  summary: 'The control center: the nucleus, how DNA is built and packed, and how it is copied.',
  objectives: [
    'Describe the nuclear envelope, nuclear pores, nucleolus and chromatin.',
    'Describe the structure of DNA and the base-pairing rules.',
    'Explain how DNA is packaged into chromatin and chromosomes.',
    'Outline semiconservative DNA replication.',
  ],
  sections: [
    {
      id: 'nucleus-structure',
      title: 'The nucleus',
      levels: [
        `<p>The <b>nucleus</b> is the cell's <b>boss</b> or control center. It is usually a round ball near the middle of the cell.</p>
<p>Inside it is the cell's instruction book, called <b>DNA</b>. The DNA has all the directions for building you and keeping you alive. The nucleus has a wall with little windows (pores) so messages can go in and out.</p>`,
        `<p>The <b>nucleus</b> is the control center of the cell. It holds the cell's <b>DNA</b>, which contains the genes (instructions) for making proteins.</p>
<ul>
<li>The <b>nuclear envelope</b> is a double membrane around the nucleus.</li>
<li><b>Nuclear pores</b> are openings in the envelope that let molecules like RNA move in and out.</li>
<li>The <b>nucleolus</b> is a dark spot inside the nucleus where ribosome parts are made.</li>
<li><b>Chromatin</b> is DNA wrapped around proteins. When the cell divides, chromatin coils up tightly into <b>chromosomes</b>.</li>
</ul>
<p>Most cells have one nucleus. Red blood cells have none, and skeletal muscle cells have many.</p>`,
        `<p>The <b>nucleus</b> contains the genome and directs protein synthesis, and therefore cell structure and function.</p>
<ul>
<li><b>Nuclear envelope:</b> a double phospholipid membrane; the outer membrane is continuous with the rough ER. Lined internally by the <b>nuclear lamina</b> (intermediate filaments called lamins) that supports the nucleus.</li>
<li><b>Nuclear pores:</b> large protein complexes that regulate traffic: mRNA and ribosomal subunits exit; proteins (histones, transcription factors, polymerases) enter. Small molecules pass freely.</li>
<li><b>Nucleoplasm:</b> the gel-like fluid inside.</li>
<li><b>Nucleolus:</b> not membrane-bound; site of <b>ribosomal RNA (rRNA) synthesis</b> and ribosomal subunit assembly. Prominent in cells making lots of protein.</li>
<li><b>Chromatin:</b> DNA + histone proteins. <b>Euchromatin</b> is loosely packed and actively transcribed; <b>heterochromatin</b> is tightly packed and mostly inactive.</li>
</ul>
<p>Multinucleate cells: skeletal muscle fibers, osteoclasts. Anucleate: mature erythrocytes.</p>`,
        `<p>Nursing connections:</p>
<ul>
<li>Because mature red blood cells have no nucleus, they cannot make new proteins or repair themselves. A rising <b>reticulocyte count</b> (young RBCs that still have some RNA) shows the bone marrow is responding to anemia or bleeding.</li>
<li>Nuclear changes are how pathologists diagnose cancer: <b>large, dark, irregular nuclei</b> with prominent nucleoli and many dividing cells suggest malignancy. On a Pap smear report, terms like "dysplasia" refer partly to these nuclear changes.</li>
<li><b>Antinuclear antibodies (ANA)</b> are antibodies against nuclear components. A positive ANA is a screening test for autoimmune diseases such as <b>systemic lupus erythematosus</b>.</li>
</ul>`,
        `<p>The nuclear pore complex (NPC) is a roughly 110 to 120 MDa assembly in vertebrates built from about 30 distinct nucleoporins in multiples of eight. Its central channel is filled with intrinsically disordered FG-repeat nucleoporins forming a selective phase (models include the "selective hydrogel" and "virtual gate"). Passive diffusion falls off for molecules above roughly 30 to 60 kDa, while karyopherins (importins and exportins) carrying NLS or NES cargo traverse rapidly. Directionality is set by the Ran-GTP gradient (RCC1, the Ran GEF, is chromatin-bound; RanGAP is cytoplasmic).</p>
<p>The nucleolus is a prototypical biomolecular condensate with tripartite organization (fibrillar center, dense fibrillar component and granular component) arising partly from liquid-liquid phase separation of nucleophosmin and fibrillarin with rRNA. Chromatin is spatially organized: chromosomes occupy territories, segregate into A (active) and B (inactive) compartments, and are folded into topologically associating domains (TADs) by cohesin-mediated loop extrusion halted at convergent CTCF sites, as revealed by Hi-C. Disruption of TAD boundaries can rewire enhancer-promoter contacts and cause developmental disease (e.g. limb malformations at the EPHA4 locus). Lamin A mutations (LMNA) cause laminopathies including Hutchinson-Gilford progeria (progerin, a farnesylated truncated lamin; treated with the farnesyltransferase inhibitor lonafarnib).</p>`,
      ],
      remember: 'NucleOLus makes ribosomes ("OL" like "Oh, Little ribosome factory").',
    },
    {
      id: 'dna-structure',
      title: 'DNA, genes and chromosomes',
      levels: [
        `<p><b>DNA</b> is a very long, twisty ladder. The rungs of the ladder are made of four letters: <b>A, T, C and G</b>. A always holds hands with T, and C always holds hands with G.</p>
<p>The order of the letters spells out instructions, a bit like letters spelling words. A <b>gene</b> is one instruction, like a recipe for one thing your body needs. DNA is so long that the cell wraps it around tiny spools to fit it inside, like winding thread on spools.</p>`,
        `<p><b>DNA</b> (deoxyribonucleic acid) is a <b>double helix</b>, shaped like a twisted ladder. It is built from <b>nucleotides</b>. Each nucleotide has a <b>sugar</b> (deoxyribose), a <b>phosphate</b>, and a <b>nitrogen base</b>.</p>
<ul>
<li>The sides of the ladder are sugar and phosphate.</li>
<li>The rungs are pairs of bases: <b>adenine (A) pairs with thymine (T)</b> and <b>cytosine (C) pairs with guanine (G)</b>.</li>
</ul>
<p>A <b>gene</b> is a section of DNA that codes for one protein (or a functional RNA). DNA wraps around proteins called <b>histones</b> to form <b>chromatin</b>. Before a cell divides, chromatin coils up into visible <b>chromosomes</b>. Human body cells have <b>46 chromosomes</b> (23 pairs): one set from mom and one from dad.</p>`,
        `<p>DNA is a <b>double-stranded helix</b> of nucleotides (deoxyribose + phosphate + nitrogenous base). The two strands are <b>antiparallel</b> (one runs 5' to 3', the other 3' to 5') and joined by <b>hydrogen bonds</b> between <b>complementary bases</b>: A-T (2 hydrogen bonds) and G-C (3 hydrogen bonds). A and G are <b>purines</b> (double ring); C and T are <b>pyrimidines</b> (single ring). The sugar-phosphate backbone is held together by covalent phosphodiester bonds.</p>
<p><b>Packaging:</b> DNA wraps around 8 histone proteins to form a <b>nucleosome</b> ("beads on a string"). Nucleosomes coil into chromatin fibers, which loop and fold further. During cell division, each chromosome condenses fully.</p>
<p>Human somatic cells are <b>diploid (2n = 46)</b>: 22 pairs of autosomes + 1 pair of sex chromosomes (XX or XY). Gametes are <b>haploid (n = 23)</b>. After replication, a chromosome consists of two identical <b>sister chromatids</b> joined at a <b>centromere</b>.</p>
<p><b>DNA vs RNA:</b> RNA is single-stranded, has the sugar <b>ribose</b>, and uses <b>uracil (U)</b> instead of thymine.</p>`,
        `<p>Genetics shows up constantly in nursing:</p>
<ul>
<li><b>Chromosome number errors</b> (nondisjunction) cause conditions like <b>Down syndrome (trisomy 21)</b>, Turner syndrome (45,X) and Klinefelter syndrome (47,XXY). Risk of trisomy rises with maternal age.</li>
<li><b>Karyotype</b> tests look at chromosome number and structure; <b>genetic testing</b> looks for specific mutations (e.g. BRCA1/2 for breast and ovarian cancer risk). Nurses support informed consent and refer to genetic counseling.</li>
<li><b>Pharmacogenomics:</b> gene variants change drug response. Example: variants in CYP2C19 reduce activation of clopidogrel; variants in CYP2D6 change codeine metabolism (ultra-rapid metabolizers can make dangerous amounts of morphine).</li>
<li>Many chemotherapy drugs and radiation work by <b>damaging DNA</b> in dividing cells.</li>
</ul>`,
        `<p>The haploid human reference genome is about 3.1 Gb (the telomere-to-telomere T2T-CHM13 assembly, 2022, closed the remaining gaps, mainly centromeric satellite arrays and rDNA arrays) and encodes about 19,000 to 20,000 protein-coding genes, which occupy only about 1 to 2% of sequence. Roughly half is transposable-element derived (LINE-1, Alu, ERVs). Each diploid nucleus holds about 2 m of DNA compacted into a roughly 6 to 10 µm nucleus.</p>
<p>The B-form helix has about 10.5 bp per turn with major and minor grooves through which proteins read sequence. The nucleosome core wraps 147 bp in 1.65 left-handed turns around an octamer (H2A, H2B, H3, H4 x2), with linker histone H1. The textbook "30 nm fiber" is now considered largely an in vitro structure; in situ chromatin (ChromEMT) appears as a disordered 5 to 24 nm polymer of varied packing density. Histone tail modifications (H3K4me3 at active promoters, H3K27ac at active enhancers, H3K27me3 by Polycomb PRC2, H3K9me3 in constitutive heterochromatin) and CpG methylation by DNMTs constitute epigenetic layers that are reset in germline and early embryo and are dysregulated in cancer (e.g. IDH1/2 mutant oncometabolite 2-hydroxyglutarate inhibiting TET demethylases).</p>`,
      ],
      remember: '"AT the Car Garage": A pairs with T, C pairs with G. In RNA, "U" replaces T (A-U).',
    },
    {
      id: 'replication',
      title: 'DNA replication',
      levels: [
        `<p>Before a cell splits into two, it has to <b>copy its whole instruction book</b> so each new cell gets one.</p>
<p>The cell unzips the DNA ladder down the middle. Then helper machines read each half and add the matching letters (A with T, C with G). Now there are two ladders that are exactly the same! Each new ladder keeps one old side and gets one new side.</p>`,
        `<p><b>DNA replication</b> happens before a cell divides, so each new cell gets a full copy.</p>
<ol>
<li>An enzyme called <b>helicase</b> unwinds and "unzips" the DNA by breaking the hydrogen bonds between bases.</li>
<li><b>DNA polymerase</b> reads each old strand and adds matching nucleotides to build a new strand (A with T, C with G).</li>
<li><b>DNA ligase</b> seals any gaps in the new strands.</li>
</ol>
<p>Each new DNA molecule has one old strand and one new strand. This is called <b>semiconservative replication</b>. DNA polymerase also proofreads its work, so mistakes are rare.</p>`,
        `<p><b>DNA replication</b> occurs during the <b>S phase</b> of interphase and is <b>semiconservative</b>: each daughter molecule contains one parental (template) strand and one newly synthesized strand.</p>
<ol>
<li><b>Initiation:</b> replication begins at many <b>origins</b>, forming replication bubbles with two replication forks. <b>Helicase</b> unwinds the helix; single-strand binding proteins keep strands apart; topoisomerase relieves twisting ahead of the fork.</li>
<li><b>Priming:</b> <b>primase</b> lays down a short RNA primer, because DNA polymerase can only add to an existing strand.</li>
<li><b>Elongation:</b> <b>DNA polymerase</b> adds nucleotides only in the <b>5' to 3' direction</b>. The <b>leading strand</b> is made continuously toward the fork; the <b>lagging strand</b> is made discontinuously in short <b>Okazaki fragments</b> away from the fork.</li>
<li><b>Finishing:</b> primers are replaced with DNA, and <b>DNA ligase</b> joins Okazaki fragments.</li>
</ol>
<p>Proofreading by DNA polymerase and repair enzymes keeps the error rate very low. Errors that remain are <b>mutations</b>.</p>`,
        `<p>Replication is the target of many drugs, so this is pharmacology again:</p>
<ul>
<li><b>Antimetabolite chemotherapy</b> (methotrexate, 5-fluorouracil) blocks nucleotide production, so cells in S phase cannot copy DNA. Rapidly dividing normal cells are hit too: <b>bone marrow</b> (low WBCs, platelets, RBCs), <b>GI lining</b> (mucositis, nausea, diarrhea) and <b>hair follicles</b> (alopecia). Monitor CBC, especially the absolute neutrophil count, and teach infection precautions.</li>
<li><b>Fluoroquinolone antibiotics</b> (ciprofloxacin) block bacterial topoisomerases (DNA gyrase). Several antivirals (acyclovir, many HIV drugs) are nucleoside analogs that stop viral DNA synthesis.</li>
<li><b>Methotrexate toxicity</b> is reversed with leucovorin rescue. Methotrexate is also used at low weekly doses for rheumatoid arthritis: a classic medication-error risk is taking it daily instead of weekly.</li>
</ul>`,
        `<p>Eukaryotic replication licenses origins in G1 by loading the MCM2-7 helicase as an inactive double hexamer (ORC, Cdc6 and Cdt1), then fires them in S phase through CDK and DDK (Cdc7-Dbf4) phosphorylation that recruits Cdc45 and GINS to form the active CMG helicase. Separating licensing (low CDK) from firing (high CDK) ensures once-per-cycle replication; geminin inhibits Cdt1 to prevent re-licensing. Pol α-primase initiates, Pol ε synthesizes the leading strand and Pol δ the lagging strand, with PCNA as the sliding clamp loaded by RFC. FEN1 and RNase H2 remove flaps and primers.</p>
<p>Fidelity arises in layers: base selection (about 10<sup>-4</sup> to 10<sup>-5</sup>), 3'-to-5' exonuclease proofreading (about 100-fold), and post-replicative mismatch repair (MutSα/MutLα, about 100 to 1,000-fold), yielding about 10<sup>-9</sup> to 10<sup>-10</sup> errors per base per division. Germline mismatch repair defects cause <b>Lynch syndrome</b> with microsatellite instability, and MMR-deficient tumors respond well to PD-1 blockade because of their high neoantigen load. The end-replication problem shortens telomeres (TTAGGG repeats) each division; telomerase (TERT with its RNA template TERC) counteracts this in stem cells and in about 85 to 90% of cancers (often via TERT promoter mutations), while the rest use recombination-based ALT.</p>`,
      ],
      remember: 'Replication crew in order: "Helicase Hacks it open, Primase Primes, Polymerase Paints, Ligase Locks."',
    },
  ],
  flashcards: [
    { front: 'Nuclear envelope', back: 'Double membrane around the nucleus with nuclear pores; outer membrane continuous with rough ER.' },
    { front: 'Nucleolus', back: 'Site of rRNA synthesis and ribosomal subunit assembly. Not membrane-bound.' },
    { front: 'Chromatin vs chromosome', back: 'Chromatin: DNA + histones, loosely packed (interphase). Chromosome: fully condensed chromatin seen during division.' },
    { front: 'Euchromatin vs heterochromatin', back: 'Euchromatin: loose, active. Heterochromatin: tightly packed, mostly inactive.' },
    { front: 'Nucleotide components', back: 'A sugar, a phosphate group and a nitrogenous base.' },
    { front: 'Base-pairing rules in DNA', back: 'A pairs with T (2 H-bonds); G pairs with C (3 H-bonds).' },
    { front: 'Purines vs pyrimidines', back: 'Purines (double ring): adenine, guanine. Pyrimidines (single ring): cytosine, thymine, uracil.' },
    { front: 'Three differences between DNA and RNA', back: 'RNA is single-stranded, has ribose (not deoxyribose), and uses uracil instead of thymine.' },
    { front: 'Nucleosome', back: 'DNA wrapped around 8 histone proteins ("bead" on the string).' },
    { front: 'Human diploid and haploid numbers', back: 'Diploid 2n = 46 (body cells); haploid n = 23 (gametes).' },
    { front: 'Sister chromatids', back: 'Two identical copies of a replicated chromosome joined at the centromere.' },
    { front: 'Semiconservative replication', back: 'Each new DNA molecule has one original strand and one new strand.' },
    { front: 'Helicase / DNA polymerase / ligase', back: 'Helicase unwinds; DNA polymerase adds nucleotides 5\' to 3\' and proofreads; ligase seals fragments.' },
    { front: 'Leading vs lagging strand', back: 'Leading: made continuously. Lagging: made in Okazaki fragments, later joined by ligase.' },
    { front: 'When does DNA replication occur?', back: 'S phase of interphase.' },
  ],
};
