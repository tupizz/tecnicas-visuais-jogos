// Complete reference for all 9 chapters of "The Game Narrative Toolbox"
// (Tobias Heussner, Toiya Kristen Finley, Jennifer Brandes Hepler, Ann Lemay — Focal Press, 2015, 263 pages).

export const LIVRO_NARRATIVA = {
  id: 'narrativa',
  rota: 'livros/narrativa',
  sigla: 'GNT',
  categoria: 'narrativa',
  titulo: 'The Game Narrative Toolbox',
  subtitulo: 'Concept to shipping: interactive narrative design, worldbuilding iceberg, characters, dialogue trees, production, cutscenes and troubleshooting',
  autor: 'Tobias Heussner, Toiya Kristen Finley, Jennifer Brandes Hepler & Ann Lemay',
  edicao: '1st Edition (Focal Press, 2015 · ISBN 978-1-138-78708-7 · 9 chapters · 263 pages)',
  url: 'https://www.routledge.com/The-Game-Narrative-Toolbox/Heussner-Finley-Hepler-Lemay/p/book/9781138787087',
};

export const PARTES_NARRATIVA = {
  fundamentos: 'I · Foundations, Concept & Worldbuilding',
  elementos: 'II · Characters & Story Structure',
  producao: 'III · Production, Dialogue, Cutscenes & Troubleshooting',
};

export const CAPS_NARRATIVA = [
  {
    id: 'o-que-e-narrative-design',
    num: 1,
    parte: 'fundamentos',
    paginas: 'Ch. 1 · pp. 1-22',
    pt: 'What Is Narrative Design? Role & Team Nexus',
    en: 'Bridging Game Writing, Systems Design & Production',
    foco: 'Role & Team',
    resumo: 'Clarifies the boundary between **Game Writer** (authors lines, scenes and lore) and **Narrative Designer** (architects *how* story fuses with mechanics, UI, audio and level design) — serving as the team’s information nexus.',
    secoes: [
      ['1.1', 'Champion of the interactive story', 'A Narrative Designer merges writer and game designer instincts: safeguarding harmony between gameplay and theme (preventing *ludonarrative dissonance*) and translating story into actionable tasks for art, code and levels.'],
      ['1.2', 'Being a nexus of team information', 'Keep the living story bible tight and scannable: engineers, artists and level designers rarely have time for 200 pages of prose — deliver crisp briefs, tables and visual references!'],
      ['1.3', 'Scaling across AAA, Indie, Mobile & Social', 'AAA teams split Lead Writer, Narrative Designer and Editor; indie/mobile teams balance 2-minute session hooks and tight screen-space text limits.'],
    ],
    arquitetura: `Clean Boundary:
  Game Writer        ──> Crafts character voice, dialogue, lore and scripts
  Narrative Designer ──> Designs HOW players experience story via mechanics,
                         levels, UI, audio, pacing and choice systems`,
    decisoes: [
      ['When should Narrative Design join production?', 'Day one of pre-production: bolting story onto finished levels turns narrative into ignorable wallpaper.'],
      ['Concise documentation rule', 'Ship 1-2 page scannable briefs with clear bullets; if a level designer has to dig through 80 paragraphs to learn a room’s mood, the doc failed.'],
    ],
    armadilhas: 'Writing giant novels nobody on the team reads, isolating story from core gameplay verbs or confusing "more words" with "better narrative."',
    busca: 'narrative design game writer role team nexus ludonarrative dissonance indie mobile aaa',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['component'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'conceito-pitch-jogue-nao-conte',
    num: 2,
    parte: 'fundamentos',
    paginas: 'Ch. 2 · pp. 23-48',
    pt: 'The Concept: "Play, Do Not Tell" & High-Concept Pitch',
    en: 'One-Liners, Interactive Hooks & Pitch Docs',
    foco: 'Concept',
    resumo: 'Adapts classic "Show, do not Tell" for games — **"Play, do not Tell"** — and teaches how to distill an idea into a razor-sharp *High Concept* one-liner and compelling pitch.',
    secoes: [
      ['2.1', 'Play, Do Not Tell', 'Books tell; film shows; games let the player **act and feel the fallout**. Convert passive backstory dumps into playable opening actions that communicate conflict immediately.'],
      ['2.2-2.3', 'The High Concept (One-Liner) & Pitch Doc', 'One crisp sentence linking **protagonist fantasy + core gameplay verb + world/conflict + hook** ("You play X doing Y in Z before W"). Pitch docs present hook, audience, gameplay pillars and arc visually in a few pages.'],
    ],
    arquitetura: `High-Concept One-Liner Formula:
  [Protagonist Fantasy] + [Core Gameplay Verb] + [World / Conflict] + [Stakes / Twist]
  Litmus test: if it omits what players DO minute-to-minute, it is a movie — not a game!`,
    decisoes: [
      ['How do you verify a concept works as a game?', 'Strip away cutscenes and text from the pitch: if the core interactive verb alone sparks tension and curiosity, the concept holds.'],
    ],
    armadilhas: 'Pitching 500 years of fictional mythology without ever explaining what the player actually does with the controller.',
    busca: 'concept play dont tell high concept one liner pitch document hook',
    fichas: ['foco'],
    termos: ['loop'],
    padroes: ['arquitetura-performance'],
    engine: ['arquitetura-runtime'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'worldbuilding-iceberg',
    num: 3,
    parte: 'fundamentos',
    paginas: 'Ch. 3 · pp. 49-76',
    pt: 'Worldbuilding: Macro vs. Micro & The Worldbuilding Iceberg',
    en: 'Story Bibles, Deep Coherence & Licensed IP Rules',
    foco: 'Worldbuilding',
    resumo: 'Teaches credible worldbuilding balancing **Macro** (history, rules, ecology) and **Micro** (the street, doorway, daily object) through the **Worldbuilding Iceberg** and Chris Avellone’s insights.',
    secoes: [
      ['3.1-3.2', 'Macro vs. Micro Worldbuilding & Research', 'Starting **Macro** (cosmology, geopolitics, magic/tech rules) ensures global coherence; starting **Micro** (one tavern, one street, one worn tool) yields immediate lived-in texture where players stand. Draw from real history and life rather than recycling cliches from other games.'],
      ['3.3', 'The Worldbuilding Iceberg', 'The team must know 100% of the world’s internal logic (the submerged 90%: economy, laws, climate, architecture, taboos), while players directly see only the **top 10% tip** — dumping the submerged 90% turns play into a textbook lecture!'],
      ['3.4-3.5', 'Experiencing the World & Licensed IPs', 'Reveal worlds through **architecture, clothing, prices, slang, discarded props and level layout**, not just codex logs. On licensed IPs, respect canon and tone while protecting player agency.'],
    ],
    arquitetura: `The Worldbuilding Iceberg (Ch. 3):
           ╱╲          10% SHOWN TO PLAYERS (streets, slang, props, concise lines)
      ────╱──╲────     ← waterline (NEVER infodump the 90% in opening text!)
         ╱    ╲
        ╱ 90%  ╲       SUBMERGED IN STORY BIBLE (economy, laws, history, climate)
       ╱________╲      Keeps art, sound, levels and writing invisibly coherent`,
    decisoes: [
      ['How much lore belongs in opening dialogue?', 'Only what makes the immediate action meaningful; tuck deeper lore into optional props, environments and side talks for curious players.'],
      ['Consistent world rules', 'Define firm costs and limits on magic or tech in the Story Bible — constraints create dramatic tension and smart puzzles; unlimited power kills stakes.'],
    ],
    armadilhas: 'Opening with encyclopedia infodumps, designing pretty settings without asking "how do people eat and work here?" or breaking your own established rules.',
    busca: 'worldbuilding macro micro iceberg story bible lore research avellone licensed ip',
    fichas: ['gramatica', 'variacao', 'decal'],
    termos: ['semente'],
    padroes: ['type-object', 'prototype'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'personagens-ego-jogador',
    num: 4,
    parte: 'elementos',
    paginas: 'Ch. 4 · pp. 77-104',
    pt: 'Player-Characters, NPCs & Supporting Player Ego',
    en: 'Blank Slate vs. Defined Heroes, Distinct Voices & Tropes',
    foco: 'Characters',
    resumo: 'Covers player-character archetypes (blank slate, defined, hybrid), crafting memorable NPCs that support — without stealing — the player’s spotlight, distinct voices and tropes vs. stereotypes (with Rhianna Pratchett).',
    secoes: [
      ['4.1', 'Player-Character Archetypes', 'Contrasts **Blank Slate** (maximum self-projection, *Skyrim*), **Defined Character** (deep emotional arc, *The Last of Us*) and **Hybrid** (core identity shaped by player tone choices, *Mass Effect* Shepard).'],
      ['4.2-4.3', 'Memorable NPCs & Supporting Player Ego', 'NPCs amplify the player’s journey: capable allies who **never steal the climax from the player** ("GMPC syndrome"), antagonists with understandable motives and voices recognizable even with speaker names hidden.'],
      ['4.4', 'Diversity, Tropes vs. Stereotypes', '**Tropes** are shared cultural shorthand that you can deepen or subvert with real humanity; **stereotypes** flatten people into hollow caricatures. Diverse casts grow from authentic goals, flaws and lived contexts.'],
    ],
    arquitetura: `Lean Game Character Sheet:
  Want (visible goal) · Need (hidden flaw) · Gameplay Role (ally/merchant/rival)
  Voice Test: hide speaker names in the script — can you still tell who speaks?`,
    decisoes: [
      ['Silent or voiced protagonist?', 'Silent eases self-projection in systemic/FPS worlds and cuts VO cost; voiced unlocks rich dramatic chemistry and instant reactions, provided lines match player actions.'],
      ['How do you stop companion NPCs from annoying players?', 'Give genuine gameplay utility, stop doorway blocking, rotate barks with strict cooldowns and never let an NPC spoil a puzzle before the player tries!'],
    ],
    armadilhas: 'Creating a writer-favorite NPC who outshines the player in every cutscene, giving every cast member identical voice rhythms or relying on lazy stereotypes.',
    busca: 'characters player character npc player ego voice tropes stereotypes diversity rhianna pratchett',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['type-object', 'state'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'estrutura-historia-agencia',
    num: 5,
    parte: 'elementos',
    paginas: 'Ch. 5 · pp. 105-134',
    pt: 'Story Structure, Player Agency & Narrative Docs',
    en: 'Linear, Branching, Foldback, Open Narratives & Beat Sheets',
    foco: 'Structure',
    resumo: 'Examines **Player Agency**, compares **Linear**, **Branching** and **Open** narratives, balances epic vs. relatable stakes and lays out practical story documentation (with Tom Jubert).',
    secoes: [
      ['5.1-5.2', 'Player Agency & What Makes a Game Story', '**Agency** is the felt truth that choices reshape events or meaning — far beyond picking ending A/B/C! Games weave **embedded** (authored) story with **emergent** (system-driven) player stories.'],
      ['5.3', 'Structures: Linear, Branching & Open Narratives', '**Linear / String of Pearls:** tight cinematic pacing with tactical freedom inside arenas. **Branching / Foldback:** choices alter relationships and paths that reconverge at key nodes (tames budget!). **Open / Modular:** story nodes discovered in any order across open worlds.'],
      ['5.4-5.5', 'Epic vs. Relatable Stakes & Story Documentation', 'Saving the galaxy only lands if players care about a personal bond. Layer docs cleanly: **Story Overview (1 page) -> Beat Sheet -> Quest Docs -> Dialogue Spreadsheet**.'],
    ],
    arquitetura: `Layered Narrative Documentation:
  1. High Concept (1 line) ─> 2. Story Overview (1-2 pp.)
  ─> 3. Story Bible (world + cast) ─> 4. Beat Sheet / Quest Flow ─> 5. Dialogue Sheet`,
    decisoes: [
      ['How do you deliver real agency without exploding scope?', 'Pair **Foldback (Convergence)** with **World-State Flags**: shift NPC reactions, available allies and call-back lines using tracked flags instead of building 8 duplicate levels seen by 10% of players.'],
    ],
    tabela: {
      titulo: 'Game Story Structures Compared (Ch. 5)',
      colunas: ['Structure', 'Pacing Control', 'Production Cost', 'Best Fit'],
      linhas: [
        ['Linear / String of Pearls', 'Maximum', 'Low-Med', 'Cinematic action, horror, narrative platformers'],
        ['Foldback Branching', 'High', 'Med-High', 'Choice-driven RPGs (Mass Effect, The Witcher)'],
        ['Pure Exponential Branching', 'Medium', 'Exponential!', 'Short visual novels & compact interactive fiction'],
        ['Open / Modular (Hub & World)', 'Low (player-led)', 'High', 'Open worlds (Skyrim, Breath of the Wild)'],
      ],
    },
    armadilhas: 'Promising infinite branches without budget (`2^N` explosion), relying on generic "save the world" stakes with zero personal anchor or letting big choices go unacknowledged.',
    busca: 'story structure player agency linear branching foldback open narrative beat sheet documentation tom jubert',
    fichas: ['foco'],
    termos: ['checkpoint', 'fsm'],
    padroes: ['state', 'event-queue'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'implementacao-producao-espaco-narrativo',
    num: 6,
    parte: 'producao',
    paginas: 'Ch. 6 · pp. 135-158',
    pt: 'Implementation, Production, Perspective & Environmental Story',
    en: 'Attention Span, Camera Perspective, Environmental Props & String Lock',
    foco: 'Production',
    resumo: 'Shows how story actually lands in the engine: player attention budgets, graphical perspective (1st vs. 3rd vs. isometric) as a storytelling lens, **Environmental Narrative** and production milestones.',
    secoes: [
      ['6.1-6.2', 'Narrative Space, Attention Span & Graphical Perspective', 'Combat, traversal and UI split player attention — place story beats in quiet valleys! **Perspective shapes empathy:** 1st-person heightens immediacy and dread; 3rd-person showcases body language; isometric spotlights group tactics and living dioramas.'],
      ['6.3', 'Environmental Narrative', 'Turns the level itself into a silent narrator: an abandoned dinner table, claw marks across a doorway, torn posters and lighting tell what happened with zero spoken words!'],
      ['6.4', 'Production Execution, Dependencies & Asset Sheets', 'Syncs narrative to engineering schedules: **String Lock** before VO recording and localization, unique line IDs, audio/animation tags and weekly syncs across art, audio and code.'],
    ],
    arquitetura: `Real Narrative Production Pipeline:
  Quest Design ─> Greybox Level ─> Draft Text / Temp TTS Playtest
  ─> String Lock ─> VO Recording + Localization (+40% UI buffer) ─> In-Game QA`,
    decisoes: [
      ['When should voice-over be recorded?', 'Only after greybox levels and pacing pass playtesting with text or temp TTS — studio pick-up sessions after late design cuts burn budget fast!'],
      ['Where should exposition live without halting gameplay?', 'Blend environmental props + brief traversal *walk-and-talk* exchanges, never during intense firefights where players miss every word!'],
    ],
    armadilhas: 'Recording VO before pacing is locked, triggering plot-critical dialogue during loud combat or forgetting localization and animation lead times.',
    busca: 'implementation production environmental narrative storytelling perspective first person third person string lock vo dependencies',
    fichas: ['decal', 'foco', 'sombra'],
    termos: ['streaming'],
    padroes: ['event-queue', 'dirty-flag'],
    engine: ['anatomia-mundo', 'sistema-audio'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'dialogo-ambiente-interativo',
    num: 7,
    parte: 'producao',
    paginas: 'Ch. 7 · pp. 159-184',
    pt: 'Dialogue Craft: Ambient Barks vs. Interactive Trees',
    en: 'Hub-and-Spoke Trees, Action Barks, MMO & Mobile Rules',
    foco: 'Dialogue',
    resumo: 'Hands-on craft for both core dialogue formats — **Ambient (*Barks*)** and **Interactive (Trees/Hubs)** — tailored to action games, RPGs, MMOs and mobile/social.',
    secoes: [
      ['7.1-7.2', 'Ambient Dialogue (Barks) & Action Games', '*Barks* are ultra-short lines (3-10 words) triggered by engine events (combat, weather, idle, flanking). In action games every line communicates tactical state + personality instantly, backed by 3-5 variants and cooldowns to stop robotic looping.'],
      ['7.3', 'Interactive Dialogue: Hub-and-Spoke & Honest Choice Labels', 'Structure conversations around **Hub-and-Spoke** nodes (optional lore spokes return to the hub cleanly) plus forward-moving commitments. Choice paraphrase labels MUST accurately match the tone and intent of the spoken line!'],
      ['7.4-7.5', 'MMOs, Mobile/Social & Universal Quality Rules', 'Mobile/social games demand crisp 1-2 sentence bursts per tap. Universal rules: **cut empty small-talk greetings**, enter scenes late and leave early, read every line **out loud** and cap spoken turns to ~15-25 words!'],
    ],
    arquitetura: `Hub-and-Spoke Interactive Dialogue (clean, zero dead ends):
                  ┌──> [Ask about Clue A] ──┐
  [Opening] ──> [CENTRAL HUB] ◀─────────────┘
                  ├──> [Ask about Lore B] ──┘
                  └──> [Commit / Advance] ──> (Set flag + Next beat)`,
    decisoes: [
      ['Paraphrase labels vs. verbatim choice text?', 'Short paraphrases work smoothly in voiced games (stopping players from reading the exact line before hearing it), provided the tone never betrays player intent (e.g. clicking "Disagree" and watching your hero insult an ally!).'],
      ['Ideal word count per spoken line?', 'Target ~15-25 words (1-2 sentences) in RPG/action dialogue, and 3-8 words for combat barks.'],
    ],
    tabela: {
      titulo: 'Ambient Barks vs. Interactive Dialogue (Ch. 7)',
      colunas: ['Dimension', 'Ambient / Barks', 'Interactive (Trees / Hubs)'],
      linhas: [
        ['Typical length', '3-10 words', '10-25 words per turn'],
        ['Trigger', 'Engine event (damage, alert, zone)', 'Player initiation / scene trigger'],
        ['Primary hazard', 'Annoying repetition ("machine gun")', 'Text walls / misleading choice labels'],
        ['Golden rule', '3-5 variants + cooldown + priority', 'Hub-and-Spoke + tone-honest labels'],
      ],
    },
    armadilhas: 'Cramming 8-line monologues into tiny boxes, surprising players with an out-of-character spoken line, looping one combat bark 20 times or never reading dialogue aloud.',
    busca: 'dialogue ambient barks interactive tree hub and spoke choices vo concise action rpg mmo mobile',
    fichas: ['foco'],
    termos: ['fsm', 'pool'],
    padroes: ['state', 'event-queue'],
    engine: ['sistema-audio', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'cutscenes-cinematicas',
    num: 8,
    parte: 'producao',
    paginas: 'Ch. 8 · pp. 185-204',
    pt: 'Cutscenes, Cinematics & Protecting Player Agency',
    en: 'Real-Time vs. Pre-Rendered, Budget Scaling & Script Format',
    foco: 'Cinematics',
    resumo: 'Separates real-time **Cutscenes** from pre-rendered **Cinematics**, shows when taking away control is truly earned and scales presentation across RPGs, MMOs and indie/mobile budgets.',
    secoes: [
      ['8.1', 'Cutscenes vs. Cinematics & the Cost of Taking Control', 'Removing player input is narrative’s priciest currency: cut only when exact facial acting, dramatic staging or time skips cannot be played — and **always allow skipping**!'],
      ['8.2-8.3', 'Scaling by Budget & Genre', 'AAA/RPG: real-time in-engine cutscenes preserve custom gear and load cleanly; Indie/Mobile: illustrated panels (*motion comics*), expressive portraits and tight intro/outro beats deliver heart at 1/20 the cost; MMOs: never trap one player in long movies while their party moves on!'],
      ['8.4', 'Cutscene Script Formatting', 'Use clean scene headers, concise visual action lines (only what the camera actually sees!), centered speaker cues and brief acting notes for animators and VO directors.'],
    ],
    arquitetura: `Cutscene Gatekeeper Checklist:
  1. Can players PLAY this beat (scripted event / walk-and-talk)? -> PLAY IT!
  2. If a cutscene is essential: brief (< 90 s), visually dynamic, skippable + subtitled!
  3. Sacred rule: NEVER use a cutscene to steal a victory the player just earned!`,
    decisoes: [
      ['Real-time engine cutscene vs. pre-rendered video?', 'Real-time mirrors player outfits/state, shrinks install size and blends seamlessly back into play; pre-rendered fits stylized intros/outros or trailers.'],
    ],
    armadilhas: 'Putting an unskippable cutscene right before a tough boss with no checkpoint after it, or making the hero lose in a cutscene right after winning the gameplay fight!',
    busca: 'cutscenes cinematics pre rendered real time agency skippable script formatting rpg mobile mmo',
    fichas: ['foco', 'aces'],
    termos: ['cadencia'],
    padroes: ['state', 'command'],
    engine: ['alem-do-motor', 'sistema-animacao'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'troubleshooting-revisao-narrativa',
    num: 9,
    parte: 'producao',
    paginas: 'Ch. 9 · pp. 205-230',
    pt: 'Narrative Troubleshooting, Production Cuts & Pacing Fixes',
    en: 'Surviving Scope Cuts, Editing Fat & Narrative QA',
    foco: 'Editing & QA',
    resumo: 'Tackles late-production reality: patching plot holes, tightening sluggish pacing, surviving cut levels/characters cleanly and running thorough conditional-flag narrative QA.',
    secoes: [
      ['9.1', 'Surviving mid-production scope cuts', 'Levels, bosses and side characters WILL get cut: keep load-bearing plot reveals portable (never welded to one cuttable room) and merge thin secondary NPCs into stronger combined characters!'],
      ['9.2', 'Diagnosing pacing, motivation & dissonance', 'Surgical playtest checks: *Can the player state their immediate goal AND why it matters? Where do energy valleys drag? Do any lines contradict what the player just did?*'],
      ['9.3', 'Surgical trimming & Narrative QA', 'Trim 20-30% excess text on the final edit pass, verify every conditional dialogue flag (zero lines mentioning a dead NPC!) and audit continuity after final level tweaks.'],
    ],
    arquitetura: `Pre-String-Lock Narrative QA Checklist:
  [ ] Does every critical beat survive if an optional area is skipped?
  [ ] Was 20-30% wordiness cut during an out-loud table read?
  [ ] Were all state-flag combinations (alive/dead, quest order) tested?
  [ ] Can fresh playtesters summarize their current motivation in 1 sentence?`,
    decisoes: [
      ['How do you salvage a key reveal when its whole level gets cut?', 'Relocate the reveal into a camp dialogue, an environmental radio/note in the next area or merge the cut NPC’s function into an existing ally — never leave a silent plot hole!'],
    ],
    armadilhas: 'Clinging to darling scenes that kill pacing, leaving orphaned lines referencing cut features or skipping state-flag permutation QA.',
    busca: 'troubleshooting editing narrative scope cuts pacing continuity flags narrative qa',
    fichas: ['foco'],
    termos: ['checkpoint', 'perfil'],
    padroes: ['state'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
];

export const MAP_NARRATIVA = Object.fromEntries(CAPS_NARRATIVA.map(c => [c.id, c]));
