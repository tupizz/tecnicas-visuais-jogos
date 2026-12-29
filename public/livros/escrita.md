# Game Writing: Narrative Skills for Videogames — Chris Bateman (ed.) · Dansky, DeMarle, Pratchett, Adams, Bartle, Dimopoulos, Despain & more
---


---

> 2nd Edition (Bloomsbury Academic, 2021 · ISBN 978-1-5013-4895-2 · 18 chapters · 457 pages)
---

> Interactive page: https://tecnicas-visuais-jogos.vercel.app/livros/escrita
---


---

# Ch. 1: Foundations of Game Narrative & Interactive Writing

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** I · Narrative Craft, Nonlinearity & Guiding Players (Ch. 1-10)
- **Pages:** Ch. 1-3 · pp. 1-72
- **Focus:** Foundations
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#narrativa-basico-escrita

## Chapter summary

Synthesizes the opening 3 chapters (Richard Dansky, Stephen Jacobs, Richard Boon): the 3 purposes of game narrative (**Immersion, Reward & Identification**), shared vocabulary and keeping gameplay inside every line.

## Section map & key mechanics

### Ch. 1 — The Purpose of Game Narrative (Richard Dansky)

Game narrative serves three core roles: **Immersion** (grounds space and actions with emotional weight), **Reward** (reveals and payoffs honoring player effort) and **Identification** (anchors who you are and why you care). Separates story, character, setting, backstory, cutscenes, scripted events and in-game artifacts.

### Ch. 2 — The Basics of Narrative (Stephen Jacobs)

Adapts dramatic structure (setup, rising conflict, crisis, climax, resolution), theme, arcs and pacing to an interactive medium where players steer the tempo.

### Ch. 3 — Writing for Games (Richard Boon)

Teaches how to keep **gameplay inside the writing**: leverage the real tools the engine offers (dialogue, item descriptions, scripted events, UI) with lean collaborative craft.

## Architecture & workflow

```text
The Game Narrative Triad (Dansky Ch. 1):
  [ Immersion ]      ──> Grounds the 3D space with emotional weight
  [ Reward ]         ──> Pays off mastery and exploration with revelations
  [ Identification ] ──> Anchors the player’s role and motivation
```

## Key production decisions

### Story vs. Backstory

Backstory happened BEFORE the player picked up the controller; Story happens RIGHT NOW through player action — never let backstory crowd out the playable present!

## Common pitfalls

Writing a passive screenplay where players merely click through disconnected fights to reach the next movie.

---

# Ch. 2: Nonlinear Narrative & Keeping the Player on Track

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** I · Narrative Craft, Nonlinearity & Guiding Players (Ch. 1-10)
- **Pages:** Ch. 4-5 · pp. 73-114
- **Focus:** Flow & Guidance
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#narrativa-nao-linear-golden-path

## Chapter summary

Pairs **Mary DeMarle** (*Deus Ex*, *Guardians of the Galaxy*) on modular nonlinear storytelling with **Chris Bateman** on balancing freedom vs. clarity through **The Spine, Golden Path & Breadcrumbing**.

## Section map & key mechanics

### Ch. 4 — Modular Nonlinear Game Narrative (Mary DeMarle)

Merge story and freedom without continuity breaks: (1) eliminate internal contradictions, (2) deploy **multiple storytelling vehicles** (architecture, comms, props, dialogue), (3) **layer details** (brief mandatory layer + deep optional layers) and (4) **think modular** (story beats that survive out-of-order discovery).

### Ch. 5 — The Spine, Golden Path & Breadcrumbing (Chris Bateman)

Resolves **Freedom vs. Clarity**: chart the **Spine** and **Golden Path** — the critical path completing the game — and nudge straying players with **Breadcrumbing** (physical breadcrumbs: lighting, landmarks, trails, sound + subtle dialogue/journal reminders) without heavy-handed rails!

## Architecture & workflow

```text
Freedom Without Losing the Player:
  [ Golden Path / Spine ] ──> Unmistakable primary arc (light, landmarks, dialogue)
         ├──> [ Modular Side Branches ]         (optional depth layers)
         └──> [ Physical & Verbal Breadcrumbs ] (gentle guidance, no invisible walls)
```

## Key production decisions

### How strongly should you signpost?

Signpost the Golden Path boldly (sightlines, light, landmarks) while rewarding curiosity on side trails — getting lost accidentally frustrates; wandering intentionally delights!

## Common pitfalls

Building open spaces where players have zero idea where to go next, or writing nonlinear modules that falsely assume an optional scene already occurred.

---

# Ch. 3: Characters, Scripted Events, Comedy, Licenses & Audience Needs

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** I · Narrative Craft, Nonlinearity & Guiding Players (Ch. 1-10)
- **Pages:** Ch. 6-10 · pp. 115-216
- **Focus:** Voice & Audience
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#personagens-comedia-licencas-publico

## Chapter summary

Gathers 5 craft chapters: game characters (Andrew S. Walsh), cutscenes & scripted events (Dansky), interactive comedy (Kuehnel & Entin), licensed worlds (James Swallow) and audience/disability needs (Rhianna Pratchett).

## Section map & key mechanics

### Ch. 6-7 — Characters in Motion & Scripted Events (Walsh & Dansky)

Game characters prove who they are by how they **act under pressure** beside the player; real-time **scripted events** (*Half-Life* style without hijacking the camera) deliver spectacle while keeping control intact!

### Ch. 8-9 — Writing Comedy & Licensed Worlds (Kuehnel/Entin & Swallow)

**Game comedy** battles unpredictable player timing (lean on situational, physical and varied reactive humor — NEVER repeat a punchline!). On **licenses**, honor franchise DNA while carving room for fresh player agency.

### Ch. 10 — Needs of the Audience & Players with Disabilities (Rhianna Pratchett)

Serving your audience includes players with sensory, motor or cognitive disabilities: clean writing, thoughtful subtitles, pacing breathers and emotional clarity widen who can share your story.

## Architecture & workflow

```text
Dramatic Delivery Ladder:
  1. In-World Scripted Event (player keeps camera & controls!)
  2. Crisp Reactive Dialogue / Situational Comedy (play-once jokes!)
  3. Short Cutscene (only when bespoke staging/acting is irreplaceable)
```

## Key production decisions

### Why do repeated jokes ruin game comedy?

Comedy lives on surprise; an NPC repeating the exact same punchline 12 times turns hilarious into unbearable — flag comic barks as *play-once*!

## Common pitfalls

Looping comic barks indefinitely, neglecting subtitle timing/accessibility or snatching camera control for tiny routine events.

---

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

---

# Ch. 5: Writing for Voice Actors (VO) & Booth Direction

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)
- **Pages:** Ch. 12 · pp. 227-254
- **Focus:** Voice Acting
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#atores-de-voz-vo

## Chapter summary

Shows how to write for the **spoken human voice** (not silent page reading), protect actor vocal cords during combat sessions, supply concrete booth direction and capture natural performances.

## Section map & key mechanics

### 12.1 — Spoken Word vs. Written Prose

Eyes breeze past dense nested clauses; voices stumble! Write with natural breath rhythm, contractions and punchy phrasing — scrub tongue-twisters and harsh sibilant clusters (`s`/`sh`) right in front of the mic.

### 12.2 — Accommodating the Human Voice & Session Order

Schedule screaming, death and combat effort lines **at the end of the session** (never first — saves vocal cords!), include phonetic pronunciation guides for invented names and tell actors the **preceding beat and physical distance** (whispering beside vs. shouting across 20 m).

## Architecture & workflow

```text
Pro VO Recording Line Entry:
  ID: CH02_ALLY_044 | Speaker: MARA | Listener: PLAYER (15m, heavy rain)
  Direction: [winded, tense urgency — DO NOT shout, guard nearby]
  Pronunciation: "Kaelen" = KAY-len
  Line: "Over here — Kaelen’s generator will not hold another minute."
```

## Key production decisions

### How many takes per line in the booth?

Usually **3 sequential takes (ABC)** for key lines and bark variants — gives audio editors rhythmic options without expensive re-bookings.

## Common pitfalls

Recording battle screams in hour one, omitting physical distance/emotion in booth scripts (flat "radio announcer" reads) or skipping pronunciation guides.

---

# Ch. 6: Interchangeable Dialogue & Dialogue Engines (Adams & Bateman)

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)
- **Pages:** Ch. 13-14 · pp. 255-314
- **Focus:** Dialogue Systems
- **Skill:** `dialogue-engines-interchangeable` (https://tecnicas-visuais-jogos.vercel.app/skills/dialogue-engines-interchangeable/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#dialogo-intercambiavel-motores

## Chapter summary

Two legendary technical chapters: **Dr. Ernest Adams** on mapping speech spaces, simultaneous events and vocal inflections; and **Chris Bateman** on engineering event-driven and state-aware **Dialogue Engines**.

## Section map & key mechanics

### Ch. 13.1 — Speech Space, Simultaneous Events & Interruptions (Ernest Adams)

Maps every game event that triggers speech (single-line, optional multi-line, long commentary). Enforces strict **simultaneous-event & interruption rules** (priority, short expiry queue or clean cut — never overlapping crosstalk or stale lines firing 10 seconds late!).

### Ch. 13.2 — Vocal Inflections & Modular Recording Rules

When stitching dynamic commentary (e.g. sports play-by-play), pitch contour shifts by sentence role (**declarative, imperative, interrogative**)! To avoid "Frankenstein splicing", record **same time of day, same mic, fixed mic distance** and never mix clips across years!

### Ch. 14 — Dialogue Engine Architectures (Chris Bateman)

Classifies production engines: **Event-Driven** (direct actions, spatial triggers and game-state events, e.g. *eat pellet -> eat ghost*), **Choice Trees/Hubs** and **Rule/Criteria Engines** (score live world state to pick the most specific unused bark!).

## Architecture & workflow

```text
Event & Criteria-Driven Dialogue Engine (Adams + Bateman):
  Game Event (e.g. HP < 20% + Rain + Target = Boss)
    ─> Score Criteria Specificity (most matching facts = highest priority!)
    ─> Check Speaker Exclusivity + Cooldown + Interruption Queue
    ─> Play sharpest matching clip (mark spent so next trigger varies!)
```

## Key production decisions

### When should you splice interchangeable audio clips?

Mainly in sports/racing commentary covering hundreds of names — and even then record multiple pitch inflections in the same booth session! Narrative games should record complete lines selected via criteria engines.

## Game Dialogue Engine Types Compared (Bateman Ch. 14)

| Engine Kind | How Lines Trigger | Best Use | Critical Safeguard |
| --- | --- | --- | --- |
| Linear / Sequential | Ordered list fired by triggers | Walk-and-talk, tight beats | Handle mid-sentence combat interruption cleanly |
| Choice Tree / Hub | Explicit player picks + flags | RPGs, detective games, visual novels | Test flag permutations & tone-honest labels |
| Event / Criteria Engine | Queries world state for sharpest match | Reactive barks (Left 4 Dead, Hades, Uncharted) | Cooldowns, per-speaker exclusivity & expiry TTL |

## Common pitfalls

Letting stale queued lines fire 8 seconds after combat ends, splicing clips recorded at different mic distances/inflections or omitting interruption priority.

---

# Ch. 7: MMO Storytelling & "The Tales Cities Tell"

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** III · MMOs, Narrative Cities, Script Formats & Play Contracts (Ch. 15-18)
- **Pages:** Ch. 15-16 · pp. 315-364
- **Focus:** Worlds & Cities
- **Skill:** `environmental-storytelling-cities` (https://tecnicas-visuais-jogos.vercel.app/skills/environmental-storytelling-cities/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#mmo-storytelling-cidades

## Chapter summary

Unites **Dr. Richard Bartle** (MUD co-creator) on persistent-world MMO storytelling (**Phasing vs. Instancing**, Theme Park vs. Sandbox) with **Dr. Konstantinos Dimopoulos** (*Virtual Cities*) on **urban design and city storytelling**!

## Section map & key mechanics

### Ch. 15 — Massively Multiplayer Storytelling (Dr. Richard A. Bartle)

Maps **Theme Park vs. Sandbox** at strategic and tactical levels, tackles **endlessness** and daily quests, and contrasts the two shared-world tools: **Instancing** (private copy for a party) vs. **Phasing** (the same open street changes visually based on each player’s quest progress!).

### Ch. 16.1 — The Tales Cities Tell (Dr. Konstantinos Dimopoulos)

Three urban-world approaches: **Recreation** (faithful real city), **Inspiration** (distilling real elements into a fresh layout) and **Invention** (coherent fantastical urbanism). Always open with 3 questions: *Where is the city? When do events occur? How big is it?*

### Ch. 16.2 — Spot Rules for Great Narrative Game Cities

Every memorable game city needs a **guiding vision**, **legible urban structure** (vertical landmarks, distinct districts with unmistakable materials/silhouettes, clear avenues, transition zones) so architecture itself tells social and economic history — with zero text dumps!

## Architecture & workflow

```text
Urban Storytelling Blueprint (Dimopoulos Ch. 16):
  1. 3 Opening Questions: Where? · When? · What scale?
  2. Approach:            Recreation  |  Inspiration  |  Invention
  3. Urban Legibility:    Landmarks + Distinct Districts + Sightline Axes + Facade History
```

## Key production decisions

### Instancing vs. Phasing in shared worlds?

Use **Instancing** for dramatic private climaxes without strangers photobombing; use **Phasing** to make an open city visibly evolve after player quests (watch out for splitting friends across phases!).

### How does a city tell stories through architecture alone?

Differentiate districts by height, density, materials, wear, foliage and lighting — every block should reveal who lives there, what era built it and what happened recently.

## Three Approaches to Game Cities (Dimopoulos Ch. 16)

| Approach | Fidelity | Narrative Strength | Main Watch-Out |
| --- | --- | --- | --- |
| Recreation | Real streets & facades | Historical authenticity & local recognition | True scale can create slow empty commutes |
| Inspiration | Essence + spatial synthesis | Packs iconic landmarks without tedium | Keep material and climate logic consistent |
| Invention | Original / fantastical | Maximum thematic & mechanical expression | Without urban logic (water, food, routes) feels fake |

## Common pitfalls

Building uniform copy-paste city blocks with zero landmarks or district identity, or breaking MMO immersion by making 40 players queue for the same unique boss respawn.

---

# Ch. 8: Interactive Script Formats (Screenplay, Flowchart, Sheet & Code)

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** III · MMOs, Narrative Cities, Script Formats & Play Contracts (Ch. 15-18)
- **Pages:** Ch. 17 · pp. 365-378
- **Focus:** Tools & Formats
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#formatos-roteiro-interativo

## Chapter summary

**Wendy Despain’s** practical guide to the 4 script formats shipped across real studios — weighing human readability, engine import, localization safety and conditional tokens.

## Section map & key mechanics

### 17.1 — Screenplay Format & Flowcharts / Graphs

**Screenplays** (Final Draft, FadeIn, Celtx) read cleanly for linear cutscenes yet import poorly into engines. **Flowcharts / Node Graphs** (Twine, Articy, Yarn) map branching topology and bottlenecks visually!

### 17.2 — Spreadsheets & Pseudo-Coded Scripts

**Spreadsheets** (CSV/JSON holding `StringID`, `Speaker`, `Line`, `Context`, `Condition`, `MaxChars`, `AudioFile`) power real production localization, VO booths and automated engine import! **Pseudo-coded tokens** (`{LoveInterest:Princess|Prince}`) require strict localization care for gendered grammar!

## Architecture & workflow

```text
Engine- & LLM-Ready Dialogue Sheet Schema:
  | StringID      | Speaker | Condition       | MaxCh | Context / VO Dir      | Text (EN) |
  | Q04_GUARD_01  | GUARD   | rep_city >= 2   | 64    | Gate, friendly nod    | Go ahead. |
```

## Key production decisions

### Best format for indie or AI-assisted workflows?

Author in **Ink / Yarn Spinner** (or structured JSON/CSV with `StringID` + `Condition` + `Context`) rather than `.docx` files: validates broken links at build time, exports cleanly to localization and stays 100% machine-readable!

## The 4 Interactive Script Formats Compared (Despain Ch. 17)

| Format | Human Reading | Engine Import | Best Application |
| --- | --- | --- | --- |
| Screenplay | Excellent | Poor (manual) | Linear cutscenes & table reads |
| Flowchart / Graph | Great for topology | Good (Ink, Yarn, Articy) | Branching dialogue, hubs & quest trees |
| Spreadsheet / CSV | Tabular / scalable | Excellent (automated) | Barks, localization, VO & large databases |
| Pseudo-Code / Tokens | Technical | Direct in engine | Dynamic swaps (watch gendered languages!) |

## Common pitfalls

Writing thousands of lines in `.docx` without stable String IDs (nightmare for VO and localization) or abusing `{he/she}` token swaps that break inflected languages.

---

# Ch. 9: The Avatar, the Player’s Mask & Play Contracts

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** III · MMOs, Narrative Cities, Script Formats & Play Contracts (Ch. 15-18)
- **Pages:** Ch. 18 · pp. 379-400
- **Focus:** Identity & Contract
- **Skill:** `game-characters-player-mask` (https://tecnicas-visuais-jogos.vercel.app/skills/game-characters-player-mask/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#avatar-mascara-contratos-jogo

## Chapter summary

Closes the 2nd edition with **Chris Bateman’s** theory of the **Play Contract** — mapping the 8 distinct ways a game avatar acts as an interactive mask between author and player.

## Section map & key mechanics

### 18.1 — Playing with Dolls: The Avatar as a Mask

Unlike film (watching from outside), games hand the player a **mask** (the avatar): you are simultaneously yourself and the character. Violating the unspoken contract about who steers breaks trust instantly!

### 18.2 — The 8 Play Contracts

Maps every real contract: (1) **Solely a Mask** (silent avatar, pure projection), (2) **Player and Developer Take Turns** (play + cutscene rhythm), (3) **You Choose From Our Choices** (branching RPG), (4) **Our World, Your Story** (systemic sandbox), (5) **Your World, Our Rules** (builder/creator), (6) **Avatar as Mischief Maker** (*Untitled Goose Game*), (7) **Avatar as Witness** and (8) **Avatar as Invitation**.

## Architecture & workflow

```text
The Play Contract Spectrum (Bateman Ch. 18):
  [ Author Control ] ◀───────────────────────────────────────▶ [ Player Control ]
  Take Turns (Cutscenes) · Curated Choices · Pure Mask · Our World, Your Story
```

## Key production decisions

### Why declare your Play Contract upfront?

Players embrace almost any contract as long as it stays **honest and consistent**! Promising "Our World, Your Story" and then forcing a betrayal inside a mandatory cutscene shatters immersion.

## Common pitfalls

Mixing conflicting contracts mid-game (granting total moral freedom for 10 hours, then forcing an out-of-character act in an unskippable cutscene).
