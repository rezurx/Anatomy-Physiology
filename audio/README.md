# Recorded pronunciations

Put one MP3 per glossary term in `audio/terms/`, named with the term's slug:
lowercase, with every run of spaces or punctuation turned into a single `-`.

| Term | File |
|---|---|
| Erythropoietin | `audio/terms/erythropoietin.mp3` |
| Disseminated intravascular coagulation | `audio/terms/disseminated-intravascular-coagulation.mp3` |
| Na+/K+ pump | `audio/terms/na-k-pump.mp3` |

The deploy workflow runs `node tools/audio-manifest.mjs`, which lists the clips so the app
plays them. Any term without a clip falls back to the device's built-in voice.
Replacing a file is fine: the app sees the new version on the next deploy.

## How the current clips were made

All 833 clips use the ElevenLabs voice "Bella" with the `eleven_v4` model, set to English
with the tag `[strong American accent]`. Most terms were spelled out from their `say` hint
(for example `TEE-nee-ee KOH-lye`), because phonetic symbols and Latin spellings came out
with a French accent. To replace one word, record it the same way and save it over the old file.
