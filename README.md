# A&P Tutor

An Anatomy & Physiology tutor for pre-nursing students, built around **BIOL 2010 / 2020 at Volunteer State Community College**.
Every lesson is written at **five depth levels**, and you can switch between them at any time:

| Level | Who it is for |
|---|---|
| 1. Like I'm 5 | Everyday words and comparisons, no jargon |
| 2. High school | Basic science words, simple cause and effect |
| 3. College | What BIOL 2010/2020 exams expect |
| 4. Nursing | Clinical connections, lab values, IV fluids, drugs, NCLEX thinking |
| 5. Expert | Graduate and research depth |

## Features

- **Depth slider** for the whole app, plus "Explain simpler" and "Go deeper" on every section.
- **Listen mode**: read-aloud of a section or a whole lesson, with speed and voice settings (built into the browser, free, works offline on most devices).
- **Pronunciation guide**: every key term has a phonetic respelling (CAPS = stressed syllable), word-part breakdown, and a 🔊 button.
- **Mnemonics** on every section, plus optional 🌶️ **spicy mnemonics** (crude humor, off by default, turn on under Me).
- **Flashcards with spaced repetition** (Again / Hard / Good / Easy) and a daily Review tab with a due-card badge.
- **Quizzes** matched to your depth level, including **TEAS-style** and **NCLEX-style** (with select-all-that-apply) questions, explanations for every answer, and redo-missed mode.
- **Weak-area tracking** per lesson.
- **Word Parts**: 17 short lessons, each with a comic, a podcast with chapters, a cheat sheet and a 5-question check. A tappable **Word Map** of all 314 prefixes, roots and suffixes (with search and a hide-the-meanings quiz mode). Spaced-repetition flashcards, plus **Decode It** (pick a word's meaning, then see it split apart) and **Build It** (assemble a word from part tiles), using 347 example words. Content in `content/wordparts.js`, `content/wordlessons.js` and `content/wordmap.js`; views in `js/words.js`; media in `img/wordparts/`, `audio/wordparts/` and `video/wordparts/`. The comics and podcasts are AI-made, so known mistakes in them are corrected in the `fix` notes shown beside them.
- **Lab practical drills**: structure labels on 39 diagrams turn into numbered pins; name each pin by picking or typing (spelling-tolerant), with zoom for phones. Pins live in `content/practice/practical.js`.
- **Clinical case studies**: 10 patients (DKA, MI, heart failure, COPD, burns, GI bleed, urosepsis, stroke, anaphylaxis, myasthenia gravis) that tie several systems together. `content/practice/cases.js`.
- **Timed mock exams**: unit exams, BIOL 2010/2020 midterms and cumulative finals, and a TEAS science mock (50 questions, 60 minutes, A&P plus extra biology, chemistry and scientific reasoning items in `content/practice/teas.js`). Flag, jump between questions, section breakdown at the end.
- **Megan as guide**: greeting, memory tricks, quiz cheers, coffee-break reminders and the Road to RN milestones.
- **Works on phone, tablet, laptop and desktop**, installs as an app, and works offline.
- **Progress on every device**: connect each device once and progress merges automatically, through one file in a private GitHub repository. Works offline and catches up later. Setup in [SYNC.md](SYNC.md).
- **Backup / restore** to a file.
- Dark mode and adjustable text size.

## Content status

| Unit | Status |
|---|---|
| The Cell (6 lessons, 20 sections x 5 levels, 85 flashcards, 74 questions, 67 pronounced terms) | ✅ Ready |
| Tissues (4 lessons, 12 sections x 5 levels, 67 flashcards, 60 questions, 60 pronounced terms) | ✅ Ready |
| Integumentary System (3 lessons, 10 sections x 5 levels, 49 flashcards, 43 questions, 42 pronounced terms, skin and rule-of-nines diagrams) | ✅ Ready |
| Bone Tissue & Skeleton (5 lessons, 15 sections x 5 levels, 90 flashcards, 62 questions, 73 pronounced terms, long bone, spine, upper limb, pelvis and synovial joint diagrams) | ✅ Ready |
| Muscle Tissue & Muscles (4 lessons, 12 sections x 5 levels, 74 flashcards, 51 questions, 64 pronounced terms, muscle organization, sarcomere, neuromuscular junction, smooth muscle and IM injection site diagrams) | ✅ Ready |
| Nervous System (6 lessons, 18 sections x 5 levels, 124 flashcards, 80 questions, 79 pronounced terms, neuron, action potential, brain, spinal cord, reflex arc, autonomic, eye and ear diagrams) | ✅ Ready |
| Endocrine System (5 lessons, 12 sections x 5 levels, 79 flashcards, 60 questions, 61 pronounced terms, gland map, pituitary, thyroid, adrenal and glucose balance diagrams) | ✅ Ready |
| Blood (5 lessons, 11 sections x 5 levels, 85 flashcards, 70 questions, 66 pronounced terms, spun-blood tube, RBC life cycle, white cell types, clotting cascade and ABO diagrams) | ✅ Ready |
| The Heart (3 lessons, 6 sections x 5 levels, 54 flashcards, 47 questions, 54 pronounced terms, chambers and flow, coronary arteries, conduction, ECG and cardiac cycle diagrams) | ✅ Ready |
| Blood Vessels and Circulation (3 lessons, 6 sections x 5 levels, 54 flashcards, 45 questions, 51 pronounced terms, vessel walls, capillary exchange, RAAS, pulse points and fetal circulation diagrams) | ✅ Ready |
| Lymphatic and Immune System (3 lessons, 6 sections x 5 levels, 55 flashcards, 45 questions, 50 pronounced terms, lymphatic map, inflammation, adaptive response and antibody diagrams) | ✅ Ready |
| Respiratory System (3 lessons, 6 sections x 5 levels, 56 flashcards, 46 questions, 45 pronounced terms, respiratory tract, alveolus, lung volume and oxygen curve diagrams) | ✅ Ready |
| Digestive System and Metabolism (5 lessons, 10 sections x 5 levels, 100 flashcards, 62 questions, 65 pronounced terms, GI tract, stomach, villus, biliary tree, enzyme table and metabolism map diagrams) | ✅ Ready |
| Urinary System (3 lessons, 6 sections x 5 levels, 60 flashcards, 42 questions, 48 pronounced terms, kidney, nephron, filtration pressure, tubule table and bladder diagrams) | ✅ Ready |
| Fluid, Electrolyte and Acid-Base Balance (2 lessons, 4 sections x 5 levels, 40 flashcards, 30 questions, 37 pronounced terms, fluid compartment, electrolyte table, pH scale and ABG diagrams) | ✅ Ready |
| Reproductive System and Development (3 lessons, 6 sections x 5 levels, 60 flashcards, 43 questions, 55 pronounced terms, male and female anatomy, gametogenesis, 28-day cycle and first-week embryo diagrams) | ✅ Ready |

All 16 units for BIOL 2010 and 2020 are in place: 160 sections at five levels, 1,132 flashcards, 860 questions and 917 pronounced terms. The unit list is still to be checked against her actual syllabus and textbook.

Content follows the topics of the free [OpenStax Anatomy & Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e) (CC BY 4.0), but the lesson text, questions and diagrams were written for this app. When her actual course textbook is known, add it to `TEXTBOOKS` in `js/catalog.js` and fill in each unit's `chapters` so units show matching chapter numbers.

## Run it

No build step. Any static web server works:

```bash
npm start            # python3 -m http.server 8080, then open http://localhost:8080
npm test             # validates all content and the spaced-repetition logic
```

## Put it online (free)

This repo includes a GitHub Pages workflow (`.github/workflows/pages.yml`). After merging to `main`:

1. On GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. The site deploys to `https://rezurx.github.io/Anatomy-Physiology/` (check the Pages settings for the exact URL).
3. On her phone or tablet, open the URL and add it to the home screen (Safari: Share > Add to Home Screen; Chrome: menu > Install app).

Note: GitHub Pages sites are public. The content has nothing personal in it, and her progress stays on her devices and, if sync is set up, in a private repository.

## Project layout

```
index.html, css/app.css     App shell and styles (mobile first)
js/app.js                   Views: home, unit, lesson, flashcards, review, quiz, search, settings
js/store.js                 Progress, spaced repetition, backup (localStorage)
js/sync.js                  Keeps devices in step through a private GitHub repository
js/speech.js                Read-aloud (Web Speech API)
js/catalog.js               Courses, units, depth levels, textbook mapping
content/cells.js            The Cell unit (lessons in content/cells/)
content/figures.js          Original SVG diagrams
sw.js, manifest.webmanifest Offline and install support
test/                       Content validator and store tests
```

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) to add a unit and [IMAGE_REQUESTS.md](IMAGE_REQUESTS.md) for illustrations to generate.

Clinical content is for study only. Always follow instructors, current guidelines and facility policy.
