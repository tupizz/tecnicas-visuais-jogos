---
name: narrative-localization-vo-pipeline
description: "Eliminate catastrophic localization and voice-over bugs using structured String-ID spreadsheets/Ink/Yarn, zero string concatenation, mandatory translator context, +40% UI headroom, and vocal-cord-safe VO session scheduling (Langdell, Seifert, Despain). Use when preparing scripts, localization tables, or VO recording."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)"
  source_chapter: "Ch. 4: Beware of Localization (Tim Langdell’s Production Rules)"
  source_pages: "Ch. 11 · pp. 217-226"
  domain: "narrative"
  part: "II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/narrative-localization-vo-pipeline"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/narrative-localization-vo-pipeline/SKILL.md"
---

# Localization-Safe Script Sheets, VO Booth Prep & String Lock

> Source: **Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)** — Ch. 4 (Ch. 11 · pp. 217-226).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Store every line in structured CSV/JSON/Ink keyed by stable `StringID` + `Speaker` + `Context` + `MaxChars`, **NEVER concatenate translated fragments in code**, drive timing from localized audio length, and schedule screams/efforts at the END of VO sessions.

## Workflow checklist

Progress:
- [ ] Step 1: Ban string concatenation (`"Found " + adj + " " + noun`) completely — author whole sentences with ICU plural/gender parameters.
- [ ] Step 2: Author dialogue in engine-importable formats (**CSV/JSON/Ink/Yarn**, never raw `.docx`) containing `StringID`, `Speaker`, `Listener`, `Tone/Context`, `Pronunciation`, and `MaxChars`.
- [ ] Step 3: Enforce **String Lock** after greybox pacing tests and BEFORE paying for VO recording or translation.
- [ ] Step 4: In VO booth scripts, specify physical distance and emotion per line, record 3 takes (ABC) for key lines, and schedule combat screams/efforts LAST to protect vocal health.
- [ ] Step 5: Run **pseudo-localization (+40% length + accented glyphs)** in CI and execute live **in-game LQA** (never spreadsheet-only!).

## Structural blueprint

```text
Localization-Safe Row:
  { id: "Q04_GATE_01", speaker: "GUARD", listener: "PLAYER (5m)", maxChars: 64,
    context: "Opening city gate, warm relief", pron: "Rio Preto = HEE-oh PREH-toh",
    en: "Gate is open. Welcome back, {name}." }
```

## Gotchas & LLM anti-patterns

- Concatenating adjectives and nouns breaks grammatical gender, cases, and word order in Portuguese, Spanish, German, French, and Slavic languages.
- Translating `"Fire!"` without a context column turns a combat order into a building-fire warning.
- Hardcoding English subtitle/cutscene timers (`2.2 s`) cuts off German/Portuguese voice clips mid-sentence.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run an automated pseudo-localization build (+40% width + diacritics) checking 0 clipped UI strings, 0 concatenated translation keys, and 100% populated `Context` columns before String Lock.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Saves indie and AI-assisted teams thousands of dollars in broken translations and wasted VO re-recordings.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/escrita#localizacao-armadilhas
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
