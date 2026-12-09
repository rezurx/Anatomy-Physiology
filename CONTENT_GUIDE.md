# Adding or editing content

Each unit lives in `content/<unit>.js` with lessons in `content/<unit>/`. Copy the Cells unit as a template.

## Lesson file

```js
export default {
  id: 'transport',                 // unique within the unit, used in URLs
  title: 'Membrane Transport',
  summary: 'One sentence.',
  objectives: ['...'],
  sections: [
    {
      id: 'osmosis',               // unique within the unit
      title: 'Osmosis and tonicity',
      figure: 'tonicity',          // optional key from content/figures.js
      levels: [                    // exactly 5 HTML strings
        `<p>Like I'm 5</p>`,
        `<p>High school</p>`,
        `<p>College (exam level)</p>`,
        `<p>Nursing (clinical)</p>`,
        `<p>Expert</p>`,
      ],
      clinical: `<p>Shown at College level and above.</p>`,  // optional
      remember: 'A mnemonic, shown at every level.',
    },
  ],
  flashcards: [{ front: 'Term', back: 'Answer' }],
};
```

## Writing each level

- **Level 1 (Like I'm 5):** short sentences, everyday comparisons, no jargon. Still correct.
- **Level 2 (High school):** introduce key terms in bold with plain definitions.
- **Level 3 (College):** everything a BIOL 2010/2020 exam expects. Tables are great.
- **Level 4 (Nursing):** assume level 3 is known; add lab values, drugs, IV fluids, patient teaching, priority and safety (NCLEX thinking).
- **Level 5 (Expert):** molecular mechanisms, numbers, named pathways, current research and open questions.

## Questions (`content/<unit>/questions.js`)

```js
{ id: 'q-tr-10', lesson: 'transport', level: 4, type: 'mc', tags: ['nclex'],
  stem: '...', choices: ['...', '...', '...', '...'], answer: 2, explain: 'Why, including why the others are wrong.' }
```

`type: 'sata'` takes an array of answer indices. Tags: `teas`, `nclex`. Aim for questions at 4 or more levels per lesson.

## Glossary and spicy mnemonics

- `glossary.js`: `{ term, say: 'oz-MOH-sis', parts: 'word roots', def, lesson }`. CAPITALS mark the stressed syllable.
- `spicy.js`: keyed by section id. Crude and shocking is fine (it helps memory); slurs or jokes punching down at groups of people are not.

## Style rules

- No em dashes (the validator checks this).
- Run `npm test` before committing. It checks that every section has 5 levels, answer indices are valid, ids are unique, and more.
- When adding files, add them to the `ASSETS` list in `sw.js` and bump `VERSION` so devices pick up the update.
