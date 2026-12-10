export default {
  id: 'male-repro',
  title: 'The Male Reproductive System',
  summary: 'The testes, ducts, glands and penis, how sperm are made by meiosis, the path sperm travel, and the hormones that control it all.',
  objectives: [
    'Identify the organs of the male reproductive system and the path of sperm from testis to urethra.',
    'Describe the contributions of the seminal vesicles, prostate and bulbourethral glands to semen.',
    'Describe spermatogenesis and the roles of Sertoli and Leydig cells.',
    'Explain the hypothalamic-pituitary-gonadal axis and the effects of testosterone, and relate them to common clinical problems.',
  ],
  sections: [
    {
      id: 'male-anatomy',
      title: 'Male reproductive anatomy',
      figure: 'maleRepro',
      levels: [
        `<p>The male body makes tiny swimming cells called <b>sperm</b>. Sperm are made in two oval organs called <b>testes</b>, which hang in a skin pouch, the <b>scrotum</b>. They hang outside the body because sperm grow best a little cooler than the inside of your body. From there, sperm travel through a long set of tubes, get mixed with special fluids from several glands, and leave through the <b>penis</b>. One sperm joining with an egg from the female body can start a new baby.</p>`,
        `<p><b>Organs</b>:</p>
<ul>
<li><b>Testes</b> (testicles): make sperm and the hormone <b>testosterone</b>. They sit in the <b>scrotum</b>, which keeps them about 2 to 3 °C cooler than body temperature.</li>
<li><b>Epididymis</b>: a coiled tube on the back of each testis where sperm mature and are stored.</li>
<li><b>Ductus deferens</b> (vas deferens): carries sperm up from the scrotum into the pelvis. (A vasectomy cuts this tube.)</li>
<li><b>Ejaculatory duct</b>: formed where the ductus deferens joins the duct of the seminal vesicle; empties into the urethra inside the prostate.</li>
<li><b>Urethra</b>: carries both urine and semen out through the <b>penis</b> (but never at the same time).</li>
</ul>
<p><b>Accessory glands</b> add fluid to make <b>semen</b>:</p>
<ul>
<li><b>Seminal vesicles</b>: most of the volume, rich in <b>fructose</b> (sperm fuel).</li>
<li><b>Prostate gland</b>: surrounds the urethra below the bladder; adds a milky fluid.</li>
<li><b>Bulbourethral glands</b>: a small amount of clear mucus before ejaculation.</li>
</ul>`,
        `<p><b>Scrotum and temperature</b>: the <b>dartos</b> muscle (smooth, wrinkles the skin) and the <b>cremaster</b> muscle (skeletal, pulls the testes closer to the body) respond to cold. The <b>pampiniform plexus</b> of veins surrounds the testicular artery and cools incoming blood by countercurrent heat exchange.</p>
<p><b>Inside the testis</b>: each is divided into lobules packed with coiled <b>seminiferous tubules</b>, where sperm are made. Between tubules, <b>interstitial (Leydig) cells</b> make testosterone. The path of sperm:</p>
<p>Seminiferous tubules → rete testis → efferent ductules → <b>epididymis</b> → <b>ductus deferens</b> (through the spermatic cord and inguinal canal) → ampulla → <b>ejaculatory duct</b> → prostatic, membranous and spongy <b>urethra</b>.</p>
<p><b>Semen</b> (about 2 to 5 mL per ejaculation, with roughly 20 to 150 million sperm per mL):</p>
<ul>
<li>Seminal vesicles (about 60 to 70%): alkaline fluid with fructose, prostaglandins and clotting proteins.</li>
<li>Prostate (about 25 to 30%): milky fluid with citrate, enzymes and <b>PSA</b> (prostate-specific antigen), which later liquefies semen.</li>
<li>Bulbourethral glands: mucus that lubricates and neutralizes acidic urine residue in the urethra.</li>
</ul>
<p>The alkaline semen helps sperm survive the acidic vagina.</p>
<p><b>Penis</b>: three columns of erectile tissue, two dorsal <b>corpora cavernosa</b> and a ventral <b>corpus spongiosum</b> that surrounds the urethra and forms the <b>glans</b>. <b>Erection</b> is parasympathetic (nitric oxide relaxes arterial smooth muscle and blood fills the erectile tissue); <b>ejaculation</b> is sympathetic.</p>`,
        `<p><b>Testicular self-exam</b>: monthly, after a warm shower, rolling each testis between the thumb and fingers. Testicular cancer is the most common cancer in males about 15 to 35 years old and is highly curable when found early; report a painless lump, heaviness or change in size.</p>
<p><b>Testicular torsion</b>: the testis twists on its spermatic cord, cutting off blood flow. Sudden severe scrotal pain, swelling, nausea and an absent cremasteric reflex, often in adolescents. This is a <b>surgical emergency</b>: the testis is usually saved if treated within about 6 hours.</p>
<p><b>Benign prostatic hyperplasia</b> (BPH): an enlarged prostate squeezes the urethra, causing a weak stream, hesitancy, frequency, <b>nocturia</b> and retention. Drugs:</p>
<ul>
<li><b>Alpha blockers</b> (tamsulosin): relax prostate smooth muscle; risk of <b>orthostatic hypotension</b>, so take at bedtime and rise slowly.</li>
<li><b>5-alpha reductase inhibitors</b> (finasteride): shrink the prostate over months; lower PSA by about half; pregnant people should not handle crushed tablets.</li>
</ul>
<p>After <b>TURP</b> (transurethral resection of the prostate), continuous bladder irrigation keeps clots from blocking the catheter: pink or light red urine is expected, but bright red urine with clots, or no output, must be reported. Bladder spasms are common.</p>
<p><b>PDE5 inhibitors</b> (sildenafil) for erectile dysfunction must not be combined with <b>nitrates</b> (severe hypotension). Erectile dysfunction can be an early warning sign of cardiovascular disease.</p>`,
        `<p>Male sexual development is a cascade: the Y-linked gene <i>SRY</i> activates <i>SOX9</i> in the bipotential gonad, which drives Sertoli cell differentiation. Sertoli cells secrete <b>anti-Müllerian hormone</b> (AMH), causing the Müllerian ducts to regress, while fetal Leydig cell testosterone maintains the Wolffian ducts (epididymis, ductus deferens, seminal vesicles). External genitalia and the prostate depend on <b>dihydrotestosterone</b> (DHT) made by 5α-reductase type 2; deficiency of this enzyme produces ambiguous or female-appearing genitalia at birth with virilization at puberty, a natural experiment that inspired finasteride's development.</p>
<p>A widely cited meta-analysis (Levine and colleagues, 2017, updated 2023) reported that average sperm concentration fell by roughly 50% between 1973 and 2018, with the decline possibly accelerating; critics point to changes in counting methods and selection of study populations, and the causes (endocrine disruptors, obesity, smoking, heat) remain debated. Sperm become capable of fertilizing only after <b>capacitation</b> in the female tract, which depends on the sperm-specific calcium channel <b>CatSper</b>; its activation by progesterone produces hyperactivated motility near the egg. Male hormonal contraception (such as a daily nestorone-testosterone gel) is in late-stage clinical trials.</p>`,
      ],
      clinical: `<p><b>Sudden scrotal pain is an emergency until proven otherwise.</b> Testicular torsion can destroy the testis within hours. Don't wait to see if it improves: notify the provider immediately, keep the client NPO in anticipation of surgery, and support the scrotum.</p>`,
      remember: 'Path of sperm: "SEVEN UP" (Seminiferous tubules, Epididymis, Vas deferens, Ejaculatory duct, Nothing, Urethra, Penis). Erection vs ejaculation: "Point and Shoot" (Parasympathetic points, Sympathetic shoots). Gland volume: "Seminal Vesicles Supply most."',
    },
    {
      id: 'sperm-hormones',
      title: 'Making sperm, and the hormones that control it',
      figure: 'gametogenesis',
      levels: [
        `<p>Most cells in your body have two copies of each set of instructions (genes), one from Mom and one from Dad. Sperm and eggs are special: they only have <b>one copy</b>. That way, when a sperm and an egg join, the new baby has two copies again, half from each parent. To make sperm, the testes use a special kind of cell division called <b>meiosis</b>. Starting at puberty, the testes make millions of sperm every day, all controlled by messages from the brain.</p>`,
        `<p><b>Spermatogenesis</b> is the making of sperm in the <b>seminiferous tubules</b>. It begins at <b>puberty</b> and continues throughout life, producing millions of sperm a day. It uses <b>meiosis</b>, a type of cell division that halves the chromosome number:</p>
<ul>
<li>Body cells are <b>diploid</b> (2n = 46 chromosomes).</li>
<li>Sperm and eggs are <b>haploid</b> (n = 23).</li>
</ul>
<p>Each starting cell makes <b>four sperm</b>. The whole process takes about 2 to 2.5 months.</p>
<p>A <b>sperm</b> has three parts: a <b>head</b> (DNA, capped by the <b>acrosome</b> full of enzymes to get into the egg), a <b>midpiece</b> (packed with mitochondria for energy) and a <b>tail</b> (flagellum) for swimming.</p>
<p><b>Hormones</b>: the hypothalamus releases <b>GnRH</b>, which tells the anterior pituitary to release <b>FSH</b> and <b>LH</b>. In males, LH makes the testes produce <b>testosterone</b>, and FSH (with testosterone) supports sperm production.</p>
<p><b>Testosterone</b> causes the changes of male puberty: deeper voice, facial and body hair, larger muscles and bones, growth of the penis and testes, and sex drive.</p>`,
        `<p><b>Stages of spermatogenesis</b> (from the outer edge of the tubule toward the lumen):</p>
<ol>
<li><b>Spermatogonia</b> (2n): stem cells that divide by mitosis. One daughter stays a stem cell; the other moves inward.</li>
<li><b>Primary spermatocyte</b> (2n) undergoes <b>meiosis I</b> → two <b>secondary spermatocytes</b> (n, chromosomes still doubled).</li>
<li><b>Meiosis II</b> → four <b>spermatids</b> (n).</li>
<li><b>Spermiogenesis</b>: spermatids lose most cytoplasm and grow an acrosome and tail, becoming <b>spermatozoa</b>, which are released into the lumen. They gain the ability to swim in the epididymis.</li>
</ol>
<p><b>Sertoli (sustentacular) cells</b> line the tubules. Their tight junctions form the <b>blood-testis barrier</b>, which hides developing sperm (genetically different from the body's cells) from the immune system. They nourish developing sperm, respond to FSH, make <b>androgen-binding protein</b> (keeps testosterone high in the tubule) and secrete <b>inhibin</b>.</p>
<p><b>Hypothalamic-pituitary-gonadal (HPG) axis</b>:</p>
<ul>
<li>GnRH (pulses) → FSH and LH.</li>
<li><b>LH</b> → Leydig cells → <b>testosterone</b>.</li>
<li><b>FSH</b> → Sertoli cells → spermatogenesis support.</li>
<li><b>Negative feedback</b>: testosterone inhibits GnRH and LH; <b>inhibin</b> inhibits FSH.</li>
</ul>
<p>Testosterone is converted in some tissues to the more potent <b>DHT</b> (prostate, hair follicles, external genitalia) or to <b>estradiol</b> (bone, brain). It also stimulates erythropoietin, so men tend to have higher hematocrits.</p>`,
        `<p><b>Testosterone therapy</b>: used for confirmed low testosterone (hypogonadism). Monitor hematocrit (can cause polycythemia), PSA and lipids. Gels can transfer to children or partners by skin contact: wash hands, cover the site. Because external testosterone suppresses LH and FSH, it <b>shuts down sperm production</b> and can cause infertility, which surprises many clients. Anabolic steroid misuse causes testicular shrinkage, acne, mood changes, liver damage and heart disease.</p>
<p><b>Male infertility</b> accounts for about half of infertile couples' problems. Contributors: varicocele (enlarged pampiniform veins that warm the testis), heat (hot tubs, laptops on the lap), smoking, alcohol, obesity, anabolic steroids, chemotherapy and radiation (sperm banking should be offered before cancer treatment), and infections such as mumps orchitis.</p>
<p><b>Vasectomy</b>: semen is not sperm-free right away; another form of contraception is needed until a follow-up semen analysis confirms no sperm (often about 3 months). Testosterone and ejaculate volume are essentially unchanged.</p>
<p><b>Prostate cancer screening</b>: PSA testing for ages 55 to 69 is an individual decision after discussing benefits and harms (USPSTF, 2018). PSA also rises with BPH, prostatitis and recent ejaculation or catheterization.</p>`,
        `<p>GnRH must be secreted in <b>pulses</b> (about every 1 to 2 hours) to stimulate gonadotropins; continuous GnRH agonist exposure paradoxically <b>down-regulates</b> pituitary GnRH receptors, a principle exploited by leuprolide for androgen deprivation in prostate cancer and for puberty suppression. Pulsatility is driven by <b>KNDy neurons</b> of the arcuate nucleus (co-expressing kisspeptin, neurokinin B and dynorphin); inactivating mutations of <i>KISS1R</i> cause hypogonadotropic hypogonadism, and Kallmann syndrome (anosmia plus hypogonadism) results from failed migration of GnRH neurons from the olfactory placode during development.</p>
<p>Spermatogenesis is organized in time and space: in humans a "cycle of the seminiferous epithelium" takes about 16 days, and about 4.5 cycles complete spermatogenesis (roughly 74 days in classic tritiated-thymidine studies, though more recent estimates are shorter). Because spermatogonia divide continuously throughout life, <b>de novo point mutations</b> accumulate with paternal age (about one to two new mutations per year of father's age), linking older fathers to modestly increased risk of conditions such as achondroplasia and some neurodevelopmental disorders. In contrast, maternal age mainly increases chromosomal aneuploidy.</p>`,
      ],
      clinical: `<p><b>Testosterone therapy can cause infertility.</b> Outside testosterone shuts off the brain's LH and FSH signals, so the testes stop making sperm. Make sure clients who want future children know this, and monitor hematocrit, because testosterone can thicken the blood.</p>`,
      remember: 'Male hormones: "FSH Feeds Sertoli (sperm), LH Lights up Leydig (testosterone)." Sperm parts: "Head has the Hat (acrosome) and the Heredity, midpiece has the Motor (mitochondria), tail does the Travel." One spermatocyte makes 4 sperm; one oocyte makes 1 egg.',
    },
  ],
  flashcards: [
    { front: 'Why is the scrotum outside the body?', back: 'Sperm develop best about 2 to 3 °C below core body temperature.' },
    { front: 'Where are sperm made?', back: 'In the seminiferous tubules of the testes.' },
    { front: 'Where do sperm mature and get stored?', back: 'The epididymis.' },
    { front: 'Path of sperm', back: 'Seminiferous tubules, epididymis, ductus (vas) deferens, ejaculatory duct, urethra, penis.' },
    { front: 'Which gland contributes most of the semen volume?', back: 'The seminal vesicles (fructose-rich, alkaline fluid).' },
    { front: 'Prostate contribution to semen', back: 'Milky fluid with citrate, enzymes and PSA.' },
    { front: 'Bulbourethral glands', back: 'Secrete mucus that lubricates and neutralizes the urethra before ejaculation.' },
    { front: 'Leydig (interstitial) cells', back: 'Make testosterone in response to LH.' },
    { front: 'Sertoli (sustentacular) cells', back: 'Support and nourish developing sperm, form the blood-testis barrier, respond to FSH, secrete inhibin.' },
    { front: 'Spermatogenesis produces how many sperm per primary spermatocyte?', back: 'Four.' },
    { front: 'Diploid vs haploid', back: 'Diploid (2n) = 46 chromosomes; haploid (n) = 23 chromosomes.' },
    { front: 'Three parts of a sperm', back: 'Head (nucleus and acrosome), midpiece (mitochondria), tail (flagellum).' },
    { front: 'Acrosome', back: 'Enzyme-filled cap on the sperm head that helps it penetrate the egg.' },
    { front: 'Effect of LH in males', back: 'Stimulates Leydig cells to make testosterone.' },
    { front: 'Effect of FSH in males', back: 'Stimulates Sertoli cells to support spermatogenesis.' },
    { front: 'Inhibin', back: 'Sertoli cell hormone that inhibits FSH (negative feedback).' },
    { front: 'Erection is controlled by... ejaculation by...', back: 'Parasympathetic; sympathetic ("point and shoot").' },
    { front: 'Erectile tissues of the penis', back: 'Two corpora cavernosa and one corpus spongiosum (surrounds the urethra).' },
    { front: 'Testicular torsion', back: 'Twisting of the spermatic cord; sudden severe pain; surgical emergency (about 6 hours).' },
    { front: 'Key safety teaching for sildenafil', back: 'Never combine with nitrates (severe hypotension).' },
  ],
};
