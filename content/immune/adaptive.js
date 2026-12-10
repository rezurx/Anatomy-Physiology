export default {
  id: 'adaptive',
  title: 'Adaptive Immunity: T Cells, B Cells and Antibodies',
  summary: 'Antigens, cell-mediated and humoral immunity, antibody classes, immunological memory, and active and passive immunity including vaccines.',
  objectives: [
    'Define antigen and describe antigen presentation by MHC molecules.',
    'Compare cell-mediated (T cell) and humoral (B cell) immunity.',
    'Describe the structure and five classes of antibodies.',
    'Compare primary and secondary responses and the four types of acquired immunity.',
  ],
  sections: [
    {
      id: 'adaptive-cells',
      title: 'T cells, B cells and antigen presentation',
      figure: 'adaptiveResponse',
      levels: [
        `<p>Your body also has a smart army that <b>learns</b>. When a new germ shows up, special cells study it and build weapons made just for that germ. <b>T cells</b> are like soldiers that attack infected cells. <b>B cells</b> make <b>antibodies</b>, sticky tags that grab germs. The army also keeps <b>memory cells</b>, so if the same germ comes back, it gets beaten fast, before you even feel sick.</p>`,
        `<p><b>Adaptive (specific) immunity</b> recognizes particular invaders, takes days to respond the first time, and <b>remembers</b>.</p>
<p>An <b>antigen</b> is any substance the immune system recognizes as foreign (or as a target), usually a protein or large carbohydrate on a microbe, toxin, transplanted tissue or cancer cell.</p>
<p>Two branches:</p>
<ul>
<li><b>Cell-mediated immunity</b>: <b>T cells</b> (mature in the thymus) attack infected or abnormal cells directly.</li>
<li><b>Humoral (antibody-mediated) immunity</b>: <b>B cells</b> (mature in bone marrow) become <b>plasma cells</b> that make <b>antibodies</b>, which circulate in blood and body fluids.</li>
</ul>
<p>Key T cell types: <b>helper T cells</b> (CD4) coordinate the whole response; <b>cytotoxic T cells</b> (CD8) kill infected and cancer cells; <b>regulatory T cells</b> calm the response down when it's done.</p>`,
        `<p><b>Antigen presentation</b> by <b>MHC</b> (major histocompatibility complex; in humans HLA) proteins:</p>
<ul>
<li><b>MHC class I</b>: on <b>all nucleated cells</b>; displays fragments of proteins made inside the cell. If a virus is inside, viral fragments appear, and <b>CD8 cytotoxic T cells</b> recognize and kill the cell (perforin, granzymes).</li>
<li><b>MHC class II</b>: only on <b>antigen-presenting cells</b> (APCs: dendritic cells, macrophages, B cells); displays fragments of engulfed material to <b>CD4 helper T cells</b>.</li>
</ul>
<p><b>Sequence</b>: a dendritic cell engulfs a pathogen in a tissue → travels to a lymph node → presents antigen on MHC II → a helper T cell with the matching receptor binds (plus costimulation) → the T cell is activated and <b>clonally expands</b> → helper T cells release <b>cytokines</b> (interleukins) that activate cytotoxic T cells and B cells.</p>
<p><b>B cell activation</b>: a B cell's receptor binds its specific antigen, the B cell presents it to a helper T cell, and the helper T cell activates it → clonal selection → most become <b>plasma cells</b> (antibody factories); some become long-lived <b>memory B cells</b>.</p>
<p><b>Self-tolerance</b>: lymphocytes that react strongly to self are eliminated during maturation (clonal deletion in the thymus and marrow); failure leads to autoimmunity.</p>`,
        `<p><b>CD4 count and HIV</b>: HIV infects helper T cells, so CD4 counts fall. Normal is about 500 to 1,500 cells/mm<sup>3</sup>; below <b>200</b> (or an AIDS-defining illness) is <b>AIDS</b>, with high risk of opportunistic infections (<i>Pneumocystis</i> pneumonia, candidiasis, Kaposi sarcoma, toxoplasmosis). Losing the "coordinator" cripples both branches.</p>
<p><b>Tissue typing</b>: HLA matching between donor and recipient reduces transplant rejection. Siblings have a 1 in 4 chance of a full HLA match.</p>
<p><b>Immune-boosting and suppressing therapies</b>:</p>
<ul>
<li><b>Checkpoint inhibitors</b> (pembrolizumab, nivolumab) release the brakes on T cells to attack cancer; they can cause immune-related inflammation in any organ (colitis, pneumonitis, thyroiditis, hepatitis, diabetes): report new diarrhea, cough or rash.</li>
<li><b>Transplant immunosuppressants</b> (tacrolimus, cyclosporine block T-cell activation): monitor drug levels, kidney function and infection risk.</li>
</ul>
<p>Lymphocyte counts and function fall with age (<b>immunosenescence</b>), one reason older adults respond less well to vaccines and get more severe infections.</p>`,
        `<p>Lymphocyte diversity arises from <b>V(D)J recombination</b> (RAG1/RAG2 cut and join gene segments, with junctional diversity from TdT nucleotide addition), producing over 10<sup>15</sup> potential receptor specificities from a few hundred gene segments. B cells further refine antibodies in germinal centers by <b>somatic hypermutation</b> and <b>class switching</b>, both driven by activation-induced cytidine deaminase (AID), with T follicular helper cells selecting higher-affinity clones (affinity maturation).</p>
<p>T-cell activation requires signal 1 (TCR-peptide-MHC), signal 2 (costimulation, CD28-B7) and signal 3 (cytokines). Inhibitory checkpoints (CTLA-4 competing for B7; PD-1 binding PD-L1) maintain tolerance; their blockade earned the 2018 Nobel Prize (Allison, Honjo). The 2025 Nobel Prize recognized the discovery of <b>regulatory T cells</b> and FOXP3 (Sakaguchi, Brunkow, Ramsdell): FOXP3 loss causes IPEX syndrome, and Treg-based therapies are in trials for autoimmunity and transplantation. CAR T cells engineered against CD19 have produced drug-free remissions in refractory lupus by "resetting" the B-cell compartment.</p>`,
      ],
      remember: 'MHC rule of 8: "CD4 x MHC II = 8, CD8 x MHC I = 8." Helper T (CD4) = the "general" that coordinates; cytotoxic T (CD8) = the "assassin." "B cells make Bullets (antibodies)."',
    },
    {
      id: 'antibodies-immunity',
      title: 'Antibodies, memory and vaccines',
      figure: 'antibody',
      levels: [
        `<p><b>Antibodies</b> are Y-shaped tags. Each one fits only one kind of germ, like a key fits one lock. When they stick to a germ, they slow it down and make it easy for other cells to find and eat. A <b>vaccine</b> is like a practice drill: it shows your body a harmless piece or copy of a germ, so your body learns how to fight it without you getting sick.</p>`,
        `<p><b>Antibodies</b> (immunoglobulins, Ig) are Y-shaped proteins made by plasma cells. Each binds one specific antigen.</p>
<p><b>Five classes</b> ("GAMED"):</p>
<ul>
<li><b>IgG</b>: most common (about 75 to 80%); main antibody of the <b>secondary</b> response; the only one that <b>crosses the placenta</b>.</li>
<li><b>IgA</b>: in body secretions: tears, saliva, mucus, <b>breast milk</b>.</li>
<li><b>IgM</b>: the <b>first</b> antibody made in a new infection; large (five units).</li>
<li><b>IgE</b>: <b>allergies</b> and parasites; binds mast cells and basophils.</li>
<li><b>IgD</b>: on B cell surfaces as a receptor.</li>
</ul>
<p><b>Immunity can be gained four ways</b>:</p>
<ul>
<li><b>Active natural</b>: getting the disease.</li>
<li><b>Active artificial</b>: getting a <b>vaccine</b>.</li>
<li><b>Passive natural</b>: antibodies from mom (placenta, breast milk).</li>
<li><b>Passive artificial</b>: receiving antibodies (immune globulin, antivenom, monoclonal antibodies).</li>
</ul>
<p><b>Active</b> immunity makes memory cells and lasts long; <b>passive</b> immunity works immediately but fades in weeks to months.</p>`,
        `<p><b>Antibody structure</b>: two identical <b>heavy chains</b> and two <b>light chains</b> joined by disulfide bonds. The tips of the Y (<b>variable regions</b>, Fab) form two antigen-binding sites; the stem (<b>constant region</b>, Fc) determines the class and what the antibody does (binding phagocytes, activating complement, crossing the placenta).</p>
<p><b>What antibodies do</b> ("PLAN"): <b>P</b>recipitation, <b>L</b>ysis (via complement), <b>A</b>gglutination, <b>N</b>eutralization (blocking toxins and viral binding sites), plus <b>opsonization</b> (tagging for phagocytes).</p>
<p><b>Primary vs secondary response</b>:</p>
<ul>
<li><b>Primary</b>: first exposure; lag of about 3 to 6 days; IgM rises first, peaks in 1 to 2 weeks; you may get sick.</li>
<li><b>Secondary</b>: re-exposure; memory cells respond within hours to days; much larger, faster, longer IgG response with higher affinity. This is the basis of vaccines and <b>booster</b> doses.</li>
</ul>
<p><b>Vaccine types</b>: live attenuated (MMR, varicella, intranasal flu, rotavirus), inactivated (polio injection, hepatitis A), subunit/recombinant/conjugate (hepatitis B, HPV, pneumococcal, Hib), toxoid (tetanus, diphtheria), and <b>mRNA</b> (COVID-19, RSV for older adults).</p>
<p><b>Herd immunity</b>: when enough people are immune, transmission chains break, protecting those who can't be vaccinated.</p>`,
        `<p><b>Vaccine administration</b>:</p>
<ul>
<li><b>Live vaccines</b> (MMR, varicella, intranasal influenza, yellow fever) are generally <b>contraindicated in pregnancy and in severe immunosuppression</b>. Two live injectable vaccines are given the same day or at least 28 days apart.</li>
<li>Check for prior severe allergic reactions; observe 15 minutes after vaccination (30 if there's a history of anaphylaxis); have epinephrine ready.</li>
<li>Mild fever, soreness and redness are common. Document the lot number, site and VIS given. Report adverse events to <b>VAERS</b>.</li>
<li>Infants: IM in the <b>vastus lateralis</b>; older children and adults: deltoid.</li>
</ul>
<p><b>Lab reasoning</b>: positive <b>IgM</b> means recent or current infection; positive <b>IgG</b> means past infection or vaccination (immunity). Example: hepatitis B surface antibody (anti-HBs) positive after vaccination indicates immunity.</p>
<p><b>Rh immune globulin</b>, <b>hepatitis B immune globulin</b> for exposed newborns, <b>tetanus immune globulin</b> for dirty wounds in unvaccinated people, and <b>rabies immune globulin</b> are examples of passive artificial immunity. <b>Nirsevimab</b> (a long-acting RSV monoclonal antibody) protects infants through their first RSV season.</p>
<p><b>Breastfeeding</b> provides IgA, which protects the infant's gut and airways.</p>`,
        `<p>mRNA vaccine technology depended on <b>nucleoside modification</b> (pseudouridine/N1-methylpseudouridine reduces innate sensing by TLR7/8 and RIG-I) and lipid nanoparticle delivery, recognized by the 2023 Nobel Prize (Karikó, Weissman). Lipid nanoparticles also act as adjuvants. Germinal center responses after mRNA vaccination persist for months, driving affinity maturation and broadening.</p>
<p><b>Original antigenic sin</b> (immune imprinting) biases responses to variant antigens toward the first strain encountered, complicating updated vaccines for influenza and SARS-CoV-2; strategies include structure-based immunogen design targeting conserved epitopes (stabilized prefusion RSV F, which enabled the first RSV vaccines approved in 2023, and influenza stem or mosaic nanoparticle vaccines aiming for "universal" protection).</p>
<p>Monoclonal antibodies are engineered for function: Fc mutations (YTE, LS) extend half-life by enhancing neonatal Fc receptor (FcRn) recycling, allowing single-dose seasonal protection (nirsevimab, clesrovimab); FcRn blockers (efgartigimod) do the opposite, lowering pathogenic IgG in myasthenia gravis.</p>`,
      ],
      clinical: `<p><b>No live vaccines in pregnancy or severe immunosuppression.</b> Before giving MMR, varicella or intranasal flu, ask about pregnancy, chemotherapy, high-dose steroids, transplant medications and HIV with a low CD4 count. When in doubt, hold the vaccine and check with the provider.</p>`,
      remember: 'Antibody classes "GAMED": IgG Goes across the placenta, IgA in secretions (Away from the body), IgM is the first ("Make it first"), IgE for allergies ("E for Eek, Epinephrine"), IgD on B cells. Antibody actions "PLAN." IgM = "infection now"; IgG = "got it before."',
    },
  ],
  flashcards: [
    { front: 'Antigen', back: 'A substance the immune system recognizes and targets, usually a protein or large carbohydrate.' },
    { front: 'Cell-mediated vs humoral immunity', back: 'Cell-mediated: T cells attack cells directly. Humoral: B cells/plasma cells make antibodies.' },
    { front: 'Where do B and T cells mature?', back: 'B cells: bone marrow. T cells: thymus.' },
    { front: 'Helper T cells', back: 'CD4 cells that coordinate immunity by releasing cytokines; activate B cells and cytotoxic T cells.' },
    { front: 'Cytotoxic T cells', back: 'CD8 cells that kill virus-infected and cancer cells displaying antigen on MHC I.' },
    { front: 'MHC I vs MHC II', back: 'MHC I: all nucleated cells, present to CD8. MHC II: antigen-presenting cells, present to CD4.' },
    { front: 'Antigen-presenting cells', back: 'Dendritic cells, macrophages, B cells.' },
    { front: 'Plasma cell', back: 'Activated B cell that secretes antibodies.' },
    { front: 'AIDS CD4 threshold', back: 'Below 200 cells/mm3 (or an AIDS-defining illness).' },
    { front: 'Antibody structure', back: 'Y-shaped: 2 heavy and 2 light chains; variable regions bind antigen, constant region sets function.' },
    { front: 'Five antibody classes', back: 'IgG, IgA, IgM, IgE, IgD ("GAMED").' },
    { front: 'Only antibody to cross the placenta', back: 'IgG.' },
    { front: 'First antibody in a new infection', back: 'IgM.' },
    { front: 'Antibody in breast milk and secretions', back: 'IgA.' },
    { front: 'Antibody in allergies', back: 'IgE.' },
    { front: 'Primary vs secondary response', back: 'Primary: slow, mostly IgM. Secondary: fast, large, mostly IgG, thanks to memory cells.' },
    { front: 'Four types of acquired immunity', back: 'Active natural (infection), active artificial (vaccine), passive natural (placenta, milk), passive artificial (immune globulin).' },
    { front: 'Live vaccine contraindications', back: 'Pregnancy and severe immunosuppression.' },
    { front: 'Infant IM vaccine site', back: 'Vastus lateralis.' },
  ],
};
