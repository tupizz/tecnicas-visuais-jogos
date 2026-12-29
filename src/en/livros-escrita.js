// Complete reference for "Game Writing: Narrative Skills for Videogames, 2nd Edition"
// (Edited by Chris Bateman + 12 industry veterans, Bloomsbury Academic, 2021, 457 pages · All 18 chapters).

export const LIVRO_ESCRITA = {
  id: 'escrita',
  rota: 'livros/escrita',
  sigla: 'GW2',
  categoria: 'narrativa',
  titulo: 'Game Writing: Narrative Skills for Videogames',
  subtitulo: 'All 18 chapters: nonlinear narrative, golden path, localization traps, voice acting, dialogue engines, urban storytelling and the player’s mask',
  autor: 'Chris Bateman (ed.) · Dansky, DeMarle, Pratchett, Adams, Bartle, Dimopoulos, Despain & more',
  edicao: '2nd Edition (Bloomsbury Academic, 2021 · ISBN 978-1-5013-4895-2 · 18 chapters · 457 pages)',
  url: 'https://www.bloomsbury.com/uk/game-writing-9781501348969/',
};

export const PARTES_ESCRITA = {
  oficio: 'I · Narrative Craft, Nonlinearity & Guiding Players (Ch. 1-10)',
  sistemas: 'II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)',
  mundos: 'III · MMOs, Narrative Cities, Script Formats & Play Contracts (Ch. 15-18)',
};

export const CAPS_ESCRITA = [
  {
    id: 'narrativa-basico-escrita',
    num: 1,
    parte: 'oficio',
    paginas: 'Ch. 1-3 · pp. 1-72',
    pt: 'Foundations of Game Narrative & Interactive Writing',
    en: 'Immersion, Reward, Identification & Writing Inside Gameplay (Dansky, Jacobs, Boon)',
    foco: 'Foundations',
    resumo: 'Synthesizes the opening 3 chapters (Richard Dansky, Stephen Jacobs, Richard Boon): the 3 purposes of game narrative (**Immersion, Reward & Identification**), shared vocabulary and keeping gameplay inside every line.',
    secoes: [
      ['Ch. 1', 'The Purpose of Game Narrative (Richard Dansky)', 'Game narrative serves three core roles: **Immersion** (grounds space and actions with emotional weight), **Reward** (reveals and payoffs honoring player effort) and **Identification** (anchors who you are and why you care). Separates story, character, setting, backstory, cutscenes, scripted events and in-game artifacts.'],
      ['Ch. 2', 'The Basics of Narrative (Stephen Jacobs)', 'Adapts dramatic structure (setup, rising conflict, crisis, climax, resolution), theme, arcs and pacing to an interactive medium where players steer the tempo.'],
      ['Ch. 3', 'Writing for Games (Richard Boon)', 'Teaches how to keep **gameplay inside the writing**: leverage the real tools the engine offers (dialogue, item descriptions, scripted events, UI) with lean collaborative craft.'],
    ],
    arquitetura: `The Game Narrative Triad (Dansky Ch. 1):
  [ Immersion ]      ──> Grounds the 3D space with emotional weight
  [ Reward ]         ──> Pays off mastery and exploration with revelations
  [ Identification ] ──> Anchors the player’s role and motivation`,
    decisoes: [
      ['Story vs. Backstory', 'Backstory happened BEFORE the player picked up the controller; Story happens RIGHT NOW through player action — never let backstory crowd out the playable present!'],
    ],
    armadilhas: 'Writing a passive screenplay where players merely click through disconnected fights to reach the next movie.',
    busca: 'game writing dansky jacobs boon immersion reward identification backstory interactive artifacts',
    fichas: ['foco'],
    termos: ['loop'],
    padroes: ['arquitetura-performance'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'narrativa-nao-linear-golden-path',
    num: 2,
    parte: 'oficio',
    paginas: 'Ch. 4-5 · pp. 73-114',
    pt: 'Nonlinear Narrative & Keeping the Player on Track',
    en: 'Modular Layering, The Golden Path & Breadcrumbing (DeMarle, Bateman)',
    foco: 'Flow & Guidance',
    resumo: 'Pairs **Mary DeMarle** (*Deus Ex*, *Guardians of the Galaxy*) on modular nonlinear storytelling with **Chris Bateman** on balancing freedom vs. clarity through **The Spine, Golden Path & Breadcrumbing**.',
    secoes: [
      ['Ch. 4', 'Modular Nonlinear Game Narrative (Mary DeMarle)', 'Merge story and freedom without continuity breaks: (1) eliminate internal contradictions, (2) deploy **multiple storytelling vehicles** (architecture, comms, props, dialogue), (3) **layer details** (brief mandatory layer + deep optional layers) and (4) **think modular** (story beats that survive out-of-order discovery).'],
      ['Ch. 5', 'The Spine, Golden Path & Breadcrumbing (Chris Bateman)', 'Resolves **Freedom vs. Clarity**: chart the **Spine** and **Golden Path** — the critical path completing the game — and nudge straying players with **Breadcrumbing** (physical breadcrumbs: lighting, landmarks, trails, sound + subtle dialogue/journal reminders) without heavy-handed rails!'],
    ],
    arquitetura: `Freedom Without Losing the Player:
  [ Golden Path / Spine ] ──> Unmistakable primary arc (light, landmarks, dialogue)
         ├──> [ Modular Side Branches ]         (optional depth layers)
         └──> [ Physical & Verbal Breadcrumbs ] (gentle guidance, no invisible walls)`,
    decisoes: [
      ['How strongly should you signpost?', 'Signpost the Golden Path boldly (sightlines, light, landmarks) while rewarding curiosity on side trails — getting lost accidentally frustrates; wandering intentionally delights!'],
    ],
    armadilhas: 'Building open spaces where players have zero idea where to go next, or writing nonlinear modules that falsely assume an optional scene already occurred.',
    busca: 'nonlinear narrative mary demarle modular layers golden path spine breadcrumbing chris bateman freedom clarity signposting',
    fichas: ['foco', 'sombra', 'neblina'],
    termos: ['navmesh', 'checkpoint'],
    padroes: ['state'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'personagens-comedia-licencas-publico',
    num: 3,
    parte: 'oficio',
    paginas: 'Ch. 6-10 · pp. 115-216',
    pt: 'Characters, Scripted Events, Comedy, Licenses & Audience Needs',
    en: 'Action Characterization, Comedy Timing, IPs & Accessibility (Walsh, Dansky, Pratchett)',
    foco: 'Voice & Audience',
    resumo: 'Gathers 5 craft chapters: game characters (Andrew S. Walsh), cutscenes & scripted events (Dansky), interactive comedy (Kuehnel & Entin), licensed worlds (James Swallow) and audience/disability needs (Rhianna Pratchett).',
    secoes: [
      ['Ch. 6-7', 'Characters in Motion & Scripted Events (Walsh & Dansky)', 'Game characters prove who they are by how they **act under pressure** beside the player; real-time **scripted events** (*Half-Life* style without hijacking the camera) deliver spectacle while keeping control intact!'],
      ['Ch. 8-9', 'Writing Comedy & Licensed Worlds (Kuehnel/Entin & Swallow)', '**Game comedy** battles unpredictable player timing (lean on situational, physical and varied reactive humor — NEVER repeat a punchline!). On **licenses**, honor franchise DNA while carving room for fresh player agency.'],
      ['Ch. 10', 'Needs of the Audience & Players with Disabilities (Rhianna Pratchett)', 'Serving your audience includes players with sensory, motor or cognitive disabilities: clean writing, thoughtful subtitles, pacing breathers and emotional clarity widen who can share your story.'],
    ],
    arquitetura: `Dramatic Delivery Ladder:
  1. In-World Scripted Event (player keeps camera & controls!)
  2. Crisp Reactive Dialogue / Situational Comedy (play-once jokes!)
  3. Short Cutscene (only when bespoke staging/acting is irreplaceable)`,
    decisoes: [
      ['Why do repeated jokes ruin game comedy?', 'Comedy lives on surprise; an NPC repeating the exact same punchline 12 times turns hilarious into unbearable — flag comic barks as *play-once*!'],
    ],
    armadilhas: 'Looping comic barks indefinitely, neglecting subtitle timing/accessibility or snatching camera control for tiny routine events.',
    busca: 'characters scripted events comedy humor timing licenses audience accessibility rhianna pratchett walsh dansky',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['state', 'observer'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'localizacao-armadilhas',
    num: 4,
    parte: 'sistemas',
    paginas: 'Ch. 11 · pp. 217-226',
    pt: 'Beware of Localization (Tim Langdell’s Production Rules)',
    en: 'Never Concatenate Strings, Context Notes, Lip-Sync & LQA',
    foco: 'Localization',
    resumo: '**Tim Langdell’s** field guide against the costliest localization mistakes in games: **never concatenate strings**, mandatory translator context notes, lip-sync timing, gender/plurals, cultural adaptation and in-game LQA.',
    secoes: [
      ['11.1', 'Golden Rule: NEVER Concatenate Strings!', 'Assembling `"You found " + num + " " + adj + " " + item` in code **breaks almost every non-English language** via word order, grammatical gender, declensions and plural rules (Slavic languages have 3+ plural forms!). Author whole parameterized sentences with ICU plural/gender support!'],
      ['11.2', 'Translation Notes, Local Color & Cultural Pitfalls', 'Without context notes, `"Fire!"` gets translated as "Flames!" instead of "Shoot!". Record **speaker, listener, tone, max character limit and UI context**; puns and idioms need *transcreation*, never literal translation.'],
      ['11.3', 'Lip-Sync, Game-Literate Translators & In-Game LQA', 'Translated VO often runs 20-40% longer (breaking lip-sync and hardcoded cutscene timers!). Hire translators who actually play games and run **LQA inside the compiled game** (not just spreadsheets) to catch UI truncation and inverted meaning.'],
    ],
    arquitetura: `Broken (fails localization):
  msg = "You found " + adj + " " + noun;   // word order, gender & plurals fail!

Safe (localization-ready):
  { id: "UI_FOUND_ITEM", text: "You found {item_acc}.",
    context: "HUD toast on pickup; max 36 chars; speaker: system" }`,
    decisoes: [
      ['How much headroom should UI and audio timers reserve?', 'Reserve **+35-40%** UI text width and drive dialogue/cutscene timing from the localized audio clip duration (never hardcode `sleep(2.4s)`!).'],
    ],
    armadilhas: 'Concatenating phrase fragments in code, sending bare spreadsheets with zero speaker/context column, hardcoding English subtitle durations or skipping live in-game LQA.',
    busca: 'localization tim langdell avoid concatenation strings context plural gender lip sync lqa translation culture',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['type-object'],
    engine: ['sistemas-memoria', 'sistema-audio'],
    prompt: 'acessibilidade',
  },
  {
    id: 'atores-de-voz-vo',
    num: 5,
    parte: 'sistemas',
    paginas: 'Ch. 12 · pp. 227-254',
    pt: 'Writing for Voice Actors (VO) & Booth Direction',
    en: 'Adding Magic: Spoken Word Craft & Session Protection (Coray Seifert)',
    foco: 'Voice Acting',
    resumo: 'Shows how to write for the **spoken human voice** (not silent page reading), protect actor vocal cords during combat sessions, supply concrete booth direction and capture natural performances.',
    secoes: [
      ['12.1', 'Spoken Word vs. Written Prose', 'Eyes breeze past dense nested clauses; voices stumble! Write with natural breath rhythm, contractions and punchy phrasing — scrub tongue-twisters and harsh sibilant clusters (`s`/`sh`) right in front of the mic.'],
      ['12.2', 'Accommodating the Human Voice & Session Order', 'Schedule screaming, death and combat effort lines **at the end of the session** (never first — saves vocal cords!), include phonetic pronunciation guides for invented names and tell actors the **preceding beat and physical distance** (whispering beside vs. shouting across 20 m).'],
    ],
    arquitetura: `Pro VO Recording Line Entry:
  ID: CH02_ALLY_044 | Speaker: MARA | Listener: PLAYER (15m, heavy rain)
  Direction: [winded, tense urgency — DO NOT shout, guard nearby]
  Pronunciation: "Kaelen" = KAY-len
  Line: "Over here — Kaelen’s generator will not hold another minute."`,
    decisoes: [
      ['How many takes per line in the booth?', 'Usually **3 sequential takes (ABC)** for key lines and bark variants — gives audio editors rhythmic options without expensive re-bookings.'],
    ],
    armadilhas: 'Recording battle screams in hour one, omitting physical distance/emotion in booth scripts (flat "radio announcer" reads) or skipping pronunciation guides.',
    busca: 'voice actors vo coray seifert spoken word pronunciation booth direction takes session',
    fichas: ['foco'],
    termos: ['pool'],
    padroes: ['event-queue'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'dialogo-intercambiavel-motores',
    num: 6,
    parte: 'sistemas',
    paginas: 'Ch. 13-14 · pp. 255-314',
    pt: 'Interchangeable Dialogue & Dialogue Engines (Adams & Bateman)',
    en: 'Speech Spaces, Vocal Inflections & Event-Driven Dialogue Engines',
    foco: 'Dialogue Systems',
    resumo: 'Two legendary technical chapters: **Dr. Ernest Adams** on mapping speech spaces, simultaneous events and vocal inflections; and **Chris Bateman** on engineering event-driven and state-aware **Dialogue Engines**.',
    secoes: [
      ['Ch. 13.1', 'Speech Space, Simultaneous Events & Interruptions (Ernest Adams)', 'Maps every game event that triggers speech (single-line, optional multi-line, long commentary). Enforces strict **simultaneous-event & interruption rules** (priority, short expiry queue or clean cut — never overlapping crosstalk or stale lines firing 10 seconds late!).'],
      ['Ch. 13.2', 'Vocal Inflections & Modular Recording Rules', 'When stitching dynamic commentary (e.g. sports play-by-play), pitch contour shifts by sentence role (**declarative, imperative, interrogative**)! To avoid "Frankenstein splicing", record **same time of day, same mic, fixed mic distance** and never mix clips across years!'],
      ['Ch. 14', 'Dialogue Engine Architectures (Chris Bateman)', 'Classifies production engines: **Event-Driven** (direct actions, spatial triggers and game-state events, e.g. *eat pellet -> eat ghost*), **Choice Trees/Hubs** and **Rule/Criteria Engines** (score live world state to pick the most specific unused bark!).'],
    ],
    arquitetura: `Event & Criteria-Driven Dialogue Engine (Adams + Bateman):
  Game Event (e.g. HP < 20% + Rain + Target = Boss)
    ─> Score Criteria Specificity (most matching facts = highest priority!)
    ─> Check Speaker Exclusivity + Cooldown + Interruption Queue
    ─> Play sharpest matching clip (mark spent so next trigger varies!)`,
    decisoes: [
      ['When should you splice interchangeable audio clips?', 'Mainly in sports/racing commentary covering hundreds of names — and even then record multiple pitch inflections in the same booth session! Narrative games should record complete lines selected via criteria engines.'],
    ],
    tabela: {
      titulo: 'Game Dialogue Engine Types Compared (Bateman Ch. 14)',
      colunas: ['Engine Kind', 'How Lines Trigger', 'Best Use', 'Critical Safeguard'],
      linhas: [
        ['Linear / Sequential', 'Ordered list fired by triggers', 'Walk-and-talk, tight beats', 'Handle mid-sentence combat interruption cleanly'],
        ['Choice Tree / Hub', 'Explicit player picks + flags', 'RPGs, detective games, visual novels', 'Test flag permutations & tone-honest labels'],
        ['Event / Criteria Engine', 'Queries world state for sharpest match', 'Reactive barks (Left 4 Dead, Hades, Uncharted)', 'Cooldowns, per-speaker exclusivity & expiry TTL'],
      ],
    },
    armadilhas: 'Letting stale queued lines fire 8 seconds after combat ends, splicing clips recorded at different mic distances/inflections or omitting interruption priority.',
    busca: 'interchangeable dialogue ernest adams dialogue engines chris bateman event driven triggers criteria inflections interruption barks',
    fichas: ['foco'],
    termos: ['fsm', 'pool'],
    padroes: ['event-queue', 'state', 'type-object'],
    engine: ['sistema-audio', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'mmo-storytelling-cidades',
    num: 7,
    parte: 'mundos',
    paginas: 'Ch. 15-16 · pp. 315-364',
    pt: 'MMO Storytelling & "The Tales Cities Tell"',
    en: 'Phasing vs. Instancing (Bartle) & Urban Environmental Storytelling (Dimopoulos)',
    foco: 'Worlds & Cities',
    resumo: 'Unites **Dr. Richard Bartle** (MUD co-creator) on persistent-world MMO storytelling (**Phasing vs. Instancing**, Theme Park vs. Sandbox) with **Dr. Konstantinos Dimopoulos** (*Virtual Cities*) on **urban design and city storytelling**!',
    secoes: [
      ['Ch. 15', 'Massively Multiplayer Storytelling (Dr. Richard A. Bartle)', 'Maps **Theme Park vs. Sandbox** at strategic and tactical levels, tackles **endlessness** and daily quests, and contrasts the two shared-world tools: **Instancing** (private copy for a party) vs. **Phasing** (the same open street changes visually based on each player’s quest progress!).'],
      ['Ch. 16.1', 'The Tales Cities Tell (Dr. Konstantinos Dimopoulos)', 'Three urban-world approaches: **Recreation** (faithful real city), **Inspiration** (distilling real elements into a fresh layout) and **Invention** (coherent fantastical urbanism). Always open with 3 questions: *Where is the city? When do events occur? How big is it?*'],
      ['Ch. 16.2', 'Spot Rules for Great Narrative Game Cities', 'Every memorable game city needs a **guiding vision**, **legible urban structure** (vertical landmarks, distinct districts with unmistakable materials/silhouettes, clear avenues, transition zones) so architecture itself tells social and economic history — with zero text dumps!'],
    ],
    arquitetura: `Urban Storytelling Blueprint (Dimopoulos Ch. 16):
  1. 3 Opening Questions: Where? · When? · What scale?
  2. Approach:            Recreation  |  Inspiration  |  Invention
  3. Urban Legibility:    Landmarks + Distinct Districts + Sightline Axes + Facade History`,
    decisoes: [
      ['Instancing vs. Phasing in shared worlds?', 'Use **Instancing** for dramatic private climaxes without strangers photobombing; use **Phasing** to make an open city visibly evolve after player quests (watch out for splitting friends across phases!).'],
      ['How does a city tell stories through architecture alone?', 'Differentiate districts by height, density, materials, wear, foliage and lighting — every block should reveal who lives there, what era built it and what happened recently.'],
    ],
    tabela: {
      titulo: 'Three Approaches to Game Cities (Dimopoulos Ch. 16)',
      colunas: ['Approach', 'Fidelity', 'Narrative Strength', 'Main Watch-Out'],
      linhas: [
        ['Recreation', 'Real streets & facades', 'Historical authenticity & local recognition', 'True scale can create slow empty commutes'],
        ['Inspiration', 'Essence + spatial synthesis', 'Packs iconic landmarks without tedium', 'Keep material and climate logic consistent'],
        ['Invention', 'Original / fantastical', 'Maximum thematic & mechanical expression', 'Without urban logic (water, food, routes) feels fake'],
      ],
    },
    armadilhas: 'Building uniform copy-paste city blocks with zero landmarks or district identity, or breaking MMO immersion by making 40 players queue for the same unique boss respawn.',
    busca: 'mmo storytelling richard bartle phasing instancing theme park sandbox narrative cities dimopoulos tales cities tell urbanism landmarks recreation inspiration invention',
    fichas: ['gramatica', 'variacao', 'lod', 'decal'],
    termos: ['streaming', 'navmesh'],
    padroes: ['type-object', 'flyweight'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'formatos-roteiro-interativo',
    num: 8,
    parte: 'mundos',
    paginas: 'Ch. 17 · pp. 365-378',
    pt: 'Interactive Script Formats (Screenplay, Flowchart, Sheet & Code)',
    en: 'Production Pipeline Formats & Conditional Tokens (Wendy Despain)',
    foco: 'Tools & Formats',
    resumo: '**Wendy Despain’s** practical guide to the 4 script formats shipped across real studios — weighing human readability, engine import, localization safety and conditional tokens.',
    secoes: [
      ['17.1', 'Screenplay Format & Flowcharts / Graphs', '**Screenplays** (Final Draft, FadeIn, Celtx) read cleanly for linear cutscenes yet import poorly into engines. **Flowcharts / Node Graphs** (Twine, Articy, Yarn) map branching topology and bottlenecks visually!'],
      ['17.2', 'Spreadsheets & Pseudo-Coded Scripts', '**Spreadsheets** (CSV/JSON holding `StringID`, `Speaker`, `Line`, `Context`, `Condition`, `MaxChars`, `AudioFile`) power real production localization, VO booths and automated engine import! **Pseudo-coded tokens** (`{LoveInterest:Princess|Prince}`) require strict localization care for gendered grammar!'],
    ],
    arquitetura: `Engine- & LLM-Ready Dialogue Sheet Schema:
  | StringID      | Speaker | Condition       | MaxCh | Context / VO Dir      | Text (EN) |
  | Q04_GUARD_01  | GUARD   | rep_city >= 2   | 64    | Gate, friendly nod    | Go ahead. |`,
    decisoes: [
      ['Best format for indie or AI-assisted workflows?', 'Author in **Ink / Yarn Spinner** (or structured JSON/CSV with `StringID` + `Condition` + `Context`) rather than `.docx` files: validates broken links at build time, exports cleanly to localization and stays 100% machine-readable!'],
    ],
    tabela: {
      titulo: 'The 4 Interactive Script Formats Compared (Despain Ch. 17)',
      colunas: ['Format', 'Human Reading', 'Engine Import', 'Best Application'],
      linhas: [
        ['Screenplay', 'Excellent', 'Poor (manual)', 'Linear cutscenes & table reads'],
        ['Flowchart / Graph', 'Great for topology', 'Good (Ink, Yarn, Articy)', 'Branching dialogue, hubs & quest trees'],
        ['Spreadsheet / CSV', 'Tabular / scalable', 'Excellent (automated)', 'Barks, localization, VO & large databases'],
        ['Pseudo-Code / Tokens', 'Technical', 'Direct in engine', 'Dynamic swaps (watch gendered languages!)'],
      ],
    },
    armadilhas: 'Writing thousands of lines in `.docx` without stable String IDs (nightmare for VO and localization) or abusing `{he/she}` token swaps that break inflected languages.',
    busca: 'interactive script formats wendy despain screenplay flowchart spreadsheet csv pseudo code ink yarn string id',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['bytecode', 'type-object'],
    engine: ['sistemas-memoria', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'avatar-mascara-contratos-jogo',
    num: 9,
    parte: 'mundos',
    paginas: 'Ch. 18 · pp. 379-400',
    pt: 'The Avatar, the Player’s Mask & Play Contracts',
    en: 'The 8 Play Contracts Between Designer & Player (Chris Bateman)',
    foco: 'Identity & Contract',
    resumo: 'Closes the 2nd edition with **Chris Bateman’s** theory of the **Play Contract** — mapping the 8 distinct ways a game avatar acts as an interactive mask between author and player.',
    secoes: [
      ['18.1', 'Playing with Dolls: The Avatar as a Mask', 'Unlike film (watching from outside), games hand the player a **mask** (the avatar): you are simultaneously yourself and the character. Violating the unspoken contract about who steers breaks trust instantly!'],
      ['18.2', 'The 8 Play Contracts', 'Maps every real contract: (1) **Solely a Mask** (silent avatar, pure projection), (2) **Player and Developer Take Turns** (play + cutscene rhythm), (3) **You Choose From Our Choices** (branching RPG), (4) **Our World, Your Story** (systemic sandbox), (5) **Your World, Our Rules** (builder/creator), (6) **Avatar as Mischief Maker** (*Untitled Goose Game*), (7) **Avatar as Witness** and (8) **Avatar as Invitation**.'],
    ],
    arquitetura: `The Play Contract Spectrum (Bateman Ch. 18):
  [ Author Control ] ◀───────────────────────────────────────▶ [ Player Control ]
  Take Turns (Cutscenes) · Curated Choices · Pure Mask · Our World, Your Story`,
    decisoes: [
      ['Why declare your Play Contract upfront?', 'Players embrace almost any contract as long as it stays **honest and consistent**! Promising "Our World, Your Story" and then forcing a betrayal inside a mandatory cutscene shatters immersion.'],
    ],
    armadilhas: 'Mixing conflicting contracts mid-game (granting total moral freedom for 10 hours, then forcing an out-of-character act in an unskippable cutscene).',
    busca: 'avatar player mask play contract chris bateman witness mischief maker themes identity',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['state'],
    engine: ['alem-do-motor'],
    prompt: 'narrativa-ambiente',
  },
];

export const MAP_ESCRITA = Object.fromEntries(CAPS_ESCRITA.map(c => [c.id, c]));
