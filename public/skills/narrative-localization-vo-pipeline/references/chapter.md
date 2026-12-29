# Ch. 4: Beware of Localization (Tim Langdell’s Production Rules)

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)
- **Pages:** Ch. 11 · pp. 217-226
- **Focus:** Localization
- **Skill:** `narrative-localization-vo-pipeline` (https://tecnicas-visuais-jogos.vercel.app/skills/narrative-localization-vo-pipeline/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#localizacao-armadilhas

## Chapter summary

**Tim Langdell’s** field guide against the costliest localization mistakes in games: **never concatenate strings**, mandatory translator context notes, lip-sync timing, gender/plurals, cultural adaptation and in-game LQA.

## Section map & key mechanics

### 11.1 — Golden Rule: NEVER Concatenate Strings!

Assembling `"You found " + num + " " + adj + " " + item` in code **breaks almost every non-English language** via word order, grammatical gender, declensions and plural rules (Slavic languages have 3+ plural forms!). Author whole parameterized sentences with ICU plural/gender support!

### 11.2 — Translation Notes, Local Color & Cultural Pitfalls

Without context notes, `"Fire!"` gets translated as "Flames!" instead of "Shoot!". Record **speaker, listener, tone, max character limit and UI context**; puns and idioms need *transcreation*, never literal translation.

### 11.3 — Lip-Sync, Game-Literate Translators & In-Game LQA

Translated VO often runs 20-40% longer (breaking lip-sync and hardcoded cutscene timers!). Hire translators who actually play games and run **LQA inside the compiled game** (not just spreadsheets) to catch UI truncation and inverted meaning.

## Architecture & workflow

```text
Broken (fails localization):
  msg = "You found " + adj + " " + noun;   // word order, gender & plurals fail!

Safe (localization-ready):
  { id: "UI_FOUND_ITEM", text: "You found {item_acc}.",
    context: "HUD toast on pickup; max 36 chars; speaker: system" }
```

## Key production decisions

### How much headroom should UI and audio timers reserve?

Reserve **+35-40%** UI text width and drive dialogue/cutscene timing from the localized audio clip duration (never hardcode `sleep(2.4s)`!).

## Common pitfalls

Concatenating phrase fragments in code, sending bare spreadsheets with zero speaker/context column, hardcoding English subtitle durations or skipping live in-game LQA.
