// Complete reference for "Interactive Storytelling: Techniques for 21st Century Fiction"
// (Andrew Glassner, A K Peters / CRC Press, 2004, 529 pages · All 5 parts & 14 chapters).

export const LIVRO_STORYTELLING = {
  id: 'storytelling',
  rota: 'livros/storytelling',
  sigla: 'IST',
  categoria: 'narrativa',
  titulo: 'Interactive Storytelling',
  subtitulo: 'Techniques for 21st-century fiction: character psychology, plot, branching & hypertext, interactive pitfalls and Story Environments',
  autor: 'Andrew Glassner',
  edicao: '1st Edition (A K Peters / CRC Press, 2004 · 5 parts · 14 chapters · 529 pages)',
  url: 'https://www.routledge.com/Interactive-Storytelling-Techniques-for-21st-Century-Fiction/Glassner/p/book/9781568812212',
};

export const PARTES_STORYTELLING = {
  narrativa: 'I-II · People, Characters, Plot & Story Technique (Ch. 1-4)',
  jogo: 'III · Game Experience, Rules & Gameplay (Ch. 5-7)',
  fusao: 'IV-V · Merging Structures, Pitfalls & Story Environments (Ch. 8-14)',
};

export const CAPS_STORYTELLING = [
  {
    id: 'pessoas-historias-personagem',
    num: 1,
    parte: 'narrativa',
    paginas: 'Ch. 1-2 · pp. 3-52',
    pt: 'People, Stories, Games & Character Psychology',
    en: 'Public Mask, Internal Flaws & Action Under Pressure (Glassner Ch. 1-2)',
    foco: 'Character Psychology',
    resumo: 'Examines why humans love both stories and games, then builds Glassner’s **3-Layer Character Model** (public mask, hidden flaw/values and active goal under pressure).',
    secoes: [
      ['Ch. 1', 'People, Stories & Games', 'Stories deliver author-shaped **emotional transformation**; games deliver player-steered **agency and mastery**. Merging both requires characters and worlds designed to respond dramatically to human decisions!'],
      ['Ch. 2', 'Character Architecture (Mask, Flaw & Arc)', 'Believable characters live in tension between their **Public Mask** (how they want to appear), their **Inner Truth/Flaw** (fear, pride, vulnerability) and an **Active Goal** forcing choices. Even a monster or alien only hits hard emotionally when it targets the protagonist’s specific vulnerability!'],
    ],
    arquitetura: `Glassner’s Character Engine (Ch. 2):
  [ Public Mask ]  <── friction ──>  [ Hidden Flaw / Fear ]
         │                                     │
         └──────────> [ Choices Under Pressure ] <┘  (reveals true character!)`,
    decisoes: [
      ['How do you make an antagonist or threat memorable?', 'Design the obstacle to challenge the hero’s exact **psychological or physical weak spot** so every encounter advances character growth.'],
    ],
    armadilhas: 'Defining characters only through visual style or stat sheets without naming what they fear losing or what inner contradiction drives them.',
    busca: 'glassner interactive storytelling people stories character psychology mask flaw arc goal',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['type-object'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'trama-tecnicas-narrativas',
    num: 2,
    parte: 'narrativa',
    paginas: 'Ch. 3-4 · pp. 53-124',
    pt: 'Plot Architecture, Tension Curves & Story Technique',
    en: 'Causality, Pacing Valleys, Foreshadowing, Irony & Suspense (Ch. 3-4)',
    foco: 'Plot & Pacing',
    resumo: 'Covers the inner mechanics of **Plot** (causality, tension curves, turning points, subplots, setup/payoff) and classic **Story Technique** (POV, foreshadowing, dramatic irony and suspense).',
    secoes: [
      ['Ch. 3', 'Plot, Tension Curves & Causality', 'Real plot is never "A and then B and then C" — it is **"A, THEREFORE B, BUT C"** (causality + conflict!). Alternate rising tension peaks with quiet recovery valleys — nonstop 100% intensity numbs players fast!'],
      ['Ch. 4', 'Story Technique: Foreshadowing, Irony & Suspense', '**Foreshadowing** plants visual/verbal clues early so twists feel earned and inevitable; **Suspense** comes from letting the audience spot the ticking bomb under the table, not cheap jump scares; **Point of View** controls what players know vs. what the world hides.'],
    ],
    arquitetura: `Healthy Pacing Curve (Peaks + Recovery Valleys):
  Tension ▲              /\         /\
          │      /\     /  \   /\  /  \  (climax)
          │  ___/  \___/    \_/  \/    \___ (resolution)
          └────────────────────────────────> Time (valleys make peaks hit harder!)`,
    decisoes: [
      ['How do you plant foreshadowing cleanly in games?', 'Introduce a threat, tool or character quirk in a low-stakes space 20 minutes before the climax so players feel sharp ("I saw the clues!") when it pays off.'],
    ],
    armadilhas: 'Running nonstop combat with zero breathing valleys (causes fatigue) or springing arbitrary twists with zero prior setup (*deus ex machina*).',
    busca: 'glassner plot tension curve pacing causality foreshadowing suspense dramatic irony point of view',
    fichas: ['foco', 'neblina'],
    termos: ['cadencia'],
    padroes: ['state'],
    engine: ['alem-do-motor'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'estrutura-jogo-regras-gameplay',
    num: 3,
    parte: 'jogo',
    paginas: 'Ch. 5-7 · pp. 125-196',
    pt: 'Game Experience, Rules, Scoring & Gameplay Alignment',
    en: 'Flow, Incentive Design & Aligning Scoring with Theme (Ch. 5-7)',
    foco: 'Game Systems',
    resumo: 'Examines the gameplay half of the merger — *Flow*, the behavioral incentives baked into rules and scoring, and aligning mechanical rewards with dramatic themes.',
    secoes: [
      ['Ch. 5', 'Game Experience & Flow', 'Players enter *Flow* when challenge tracks rising skill with crystal-clear feedback; jarring UI friction, unfair rules or abrupt narrative stops shatter that state immediately.'],
      ['Ch. 6-7', 'Rules, Scoring & Theme-Aligned Gameplay', '**Your rules and scoring system are your game’s true moral compass:** if dialogue praises diplomacy while XP and loot reward only combat kills, players will follow the scoring! Align mechanical incentives with the dramatic arc.'],
    ],
    arquitetura: `Mechanic <-> Theme Alignment (Glassner Ch. 6-7):
  What XP / loot / score rewards  ===  What the story theme celebrates!
  If they clash ──> Ludonarrative Dissonance (players always follow the rules!)`,
    decisoes: [
      ['How do you prevent narrative-scoring conflict?', 'Audit every XP, currency and achievement source: if peaceful, stealth or curious play earns less reward than brute force, rebalance the reward curves!'],
    ],
    armadilhas: 'Writing a theme about empathy or mystery inside a ruleset that rewards only rapid destruction and grinding.',
    busca: 'glassner game experience flow rules scoring gameplay dissonance incentives theme',
    fichas: ['foco'],
    termos: ['loop', 'checkpoint'],
    padroes: ['command', 'state'],
    engine: ['gameplay-chunks'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'estruturas-fusao-ramificacao-hipertexto',
    num: 4,
    parte: 'fusao',
    paginas: 'Ch. 8-9 · pp. 197-258',
    pt: 'Merging Structures, Branching Narratives & Hypertext',
    en: 'Combinatorial Explosion, String of Pearls, Foldback & Storylets (Ch. 8-9)',
    foco: 'Interactive Structure',
    resumo: 'Dissects every topology trying to unite story and interactivity — **Linear, Pure Branching, String of Pearls, Foldback/Braided, Open-Structure and Hypertext** — pinpointing where each succeeds or explodes.',
    secoes: [
      ['Ch. 8', 'Structures for Merging Story & Game', 'Surveys the full spectrum (from fiction/film to tabletop and RPGs): **String of Pearls** (open playable arenas linked by authored story pearls), **Foldback / Braided** (branches diverge and reconverge with state memory) and **Open-Structure** world-state narratives.'],
      ['Ch. 9', 'Pure Branching (Combinatorial Explosion) & Hypertext', 'Proves the harsh math of naive trees: just 10 binary choices produce `2^10 = 1,024` distinct endings — 99.9% of authored content is never seen on one playthrough! Shows how **hypertext / recombineable nodes** and **state variables** sustain felt agency without exponential cost.'],
    ],
    arquitetura: `Interactive Story Topologies (Glassner Ch. 8-9):
  Pure Tree:        ● ─> ●● ─> ●●●● ─> 2^N leaves (unsustainable!)
  String of Pearls: [Open Arena] ─> (Pearl) ─> [Open Arena] ─> (Pearl)
  Foldback / Braid: ● ─> [Branch A / B] ─> (Shared beat + flags shift reactions!)`,
    decisoes: [
      ['Hypertext/Storylets vs. Foldback?', 'Pick **Foldback** when you want escalating dramatic acts and a tight climax; pick **Storylets/Hypertext** (nodes unlocked by state preconditions) for exploratory worlds and emergent tales (*80 Days*, *Fallen London*).'],
    ],
    tabela: {
      titulo: 'Story x Game Merging Topologies (Glassner Ch. 8-9)',
      colunas: ['Topology', 'Content Growth', 'Felt Agency', 'Main Risk'],
      linhas: [
        ['Pure Branching Tree', 'Exponential (2^N)', 'Very high', 'Unbuildable at scale; 95%+ unseen per run'],
        ['String of Pearls', 'Linear O(N)', 'Local / tactical', 'Local choices rarely alter macro plot'],
        ['Foldback / Braided', 'Linear + flags', 'High (if acknowledged)', 'Feels fake if convergence forgets choices'],
        ['Storylets / Hypertext', 'Modular O(N)', 'Very high', 'Needs careful curation to sustain dramatic arcs'],
      ],
    },
    armadilhas: 'Drawing an unconstrained branching tree with zero convergence nodes, or reconverging branches with zero character memory of what the player chose.',
    busca: 'glassner merging structures branching combinatorial explosion hypertext string of pearls foldback storylets',
    fichas: ['foco'],
    termos: ['fsm', 'checkpoint'],
    padroes: ['state', 'type-object'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'armadilhas-comuns-ficcao-interativa',
    num: 5,
    parte: 'fusao',
    paginas: 'Ch. 10 · pp. 259-290',
    pt: 'Common Pitfalls of Interactive Storytelling',
    en: 'Myth of Interactivity, Moon Logic, Painful Repeats & Climactic Cutscenes',
    foco: 'Pitfalls',
    resumo: 'One of the sharpest troubleshooting chapters in game narrative: catalogs immersion killers including **The Myth of Interactivity, Needless Demands, Moon Logic, Painful Repetition, Hidden Actions and Climactic Cutscenes that Steal Agency**.',
    secoes: [
      ['10.1', 'The Myth of Interactivity, Deception & Hidden Actions', 'Hollow clicks with zero effect fake interactivity; **Deception** breaks implicit world rules; **Hidden Actions** and **Arbitrary Complexity ("Moon Logic")** force players to rub random inventory objects together just to progress!'],
      ['10.2', 'Repeat Painlessly & Broken Difficulty', '**Repeat Painlessly:** never force players to sit through a 2-minute dialogue or 5-minute walk every time they fail a boss! Place retry checkpoints immediately before the challenge so experimentation stays joyful.'],
      ['10.3', 'Climactic Cutscenes (Agency Theft) & Player Profiling', '**The cardinal sin of interactive narrative:** you play 10 hours to face the villain — and at the climactic instant the game takes control away and resolves the moment inside a **climactic cutscene** ("Wait — that character was ME!"). The climax MUST be played by the player!'],
    ],
    arquitetura: `Interactive Narrative Blacklist (Glassner Ch. 10):
  x Climactic cutscene snatching control during the decisive moment
  x Painful repetition (die -> rewatch long speech before boss)
  x Moon Logic / hidden interactions with zero logical world clue
  x Deception / breaking the player’s contract mid-story`,
    decisoes: [
      ['How do you stage a huge climax without stealing control?', 'Let the player execute the final decisive action or choice directly on the controller (with dynamic in-engine staging around them), saving cutscenes strictly for the aftermath.'],
    ],
    armadilhas: 'Putting checkpoints before long speeches, shipping illogical puzzle solutions only the writer could guess or stripping control during the emotional peak.',
    busca: 'glassner common pitfalls myth of interactivity moon logic repeat painlessly climactic cutscenes agency theft deception',
    fichas: ['foco'],
    termos: ['checkpoint', 'cadencia'],
    padroes: ['state', 'command'],
    engine: ['alem-do-motor', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'story-environments-intensidade-participacao',
    num: 6,
    parte: 'fusao',
    paginas: 'Ch. 11-12 · pp. 291-396',
    pt: 'Story Environments, Participation Intensity & Investment',
    en: 'Adaptive Worlds, Participation Intensity Law & Environment as Character',
    foco: 'Reactive Worlds',
    resumo: 'Glassner’s visionary centerpiece: **Story Environments** — adaptive worlds populated by goal-driven characters, the law of **Participation Intensity** (abrupt drops shatter *Flow*!) and separating **Participation from Investment**.',
    secoes: [
      ['12.1', 'Story Environment Architecture (Adaptation, Structure & Presentation)', 'Moves beyond static scripts by separating: (1) **Goal-Driven Characters** living and acting even off-camera, (2) an **Adaptive Structure Manager** shaping beats around player actions and (3) coherent dramatic **Presentation**.'],
      ['12.2', 'Participation Intensity (The Narrative Flow Law)', 'Glassner nails a key UX/narrative law: **a sudden swing in Participation Intensity destroys Flow**! Snapping harshly between 100% frenetic control and 0% passive watching (5-minute movie) jars players out of immersion — ramp participation gently or keep light active micro-agency!'],
      ['12.3', 'Participation vs. Investment & Environment as Character', 'Separates **player investment** from **character investment** (you care deeply about clearing a jump even if Mario never worries) and explores **Environment as Character** (weather, living city, mood-shifting architecture fueling systemic drama).'],
    ],
    arquitetura: `Adaptive Story Environment (Glassner Ch. 12):
  [ Goal-Driven Characters ] + [ Environment as Character ]
              │                             │
              ▼                             ▼
  [ Adaptive Story Director ] ◀── Player Actions (Smooth Participation Intensity!)`,
    decisoes: [
      ['How do you smooth Participation Intensity shifts?', 'During story beats, keep players walking, looking around, picking lines or examining props (30-60% participation) instead of slamming from 100% straight to 0%!'],
    ],
    tabela: {
      titulo: 'Scripted Plot vs. Adaptive Story Environment (Ch. 12)',
      colunas: ['Dimension', 'Static Script', 'Story Environment (Glassner)'],
      linhas: [
        ['Off-camera NPCs', 'Frozen waiting for trigger box', 'Pursue personal goals and react to world state'],
        ['Player participation', 'Jarring 100% play <-> 0% movie', 'Smooth continuous intensity (preserves Flow)'],
        ['Role of environment', 'Static backdrop', 'Active living character shaping mood & stakes'],
        ['Replayability', 'Low (fixed beats)', 'High (stories emerge from player x world)'],
      ],
    },
    armadilhas: 'Jerking players violently between frantic combat and 5-minute passive movies, or populating reactive worlds with passive NPCs who hold zero independent goals.',
    busca: 'glassner story environments participation intensity flow investment environment as character adaptive drama manager',
    fichas: ['foco', 'vento', 'bruma'],
    termos: ['fsm', 'navmesh'],
    padroes: ['state', 'observer', 'event-queue'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'design-para-participacao-experimentos',
    num: 7,
    parte: 'fusao',
    paginas: 'Ch. 13-14 · pp. 397-470',
    pt: 'Designing for Participation, Reputation & Practical Experiments',
    en: 'Stock vs. Rounded Characters, Reputation & Emergent AI Drama (Ch. 13-14)',
    foco: 'Participation',
    resumo: 'Closes the book by translating theory into practice: balancing instantly readable stock characters against deep leads, building visible reputation systems and onboarding casual vs. veteran participants.',
    secoes: [
      ['Ch. 13', 'Designing for Participation (Characters, Reputation & Roles)', 'Balances instantly legible **stock supporting characters** alongside nuanced leads, models **visible reputation** (public deeds build the player’s or villain’s fame across the world) and offers graceful participation on-ramps for newcomers and experts.'],
      ['Ch. 14', 'Participatory Fiction Experiments', 'Applies the framework in concrete prototypes blending clean rules, NPC goals, spatial constraints and visible mood signals so memorable stories emerge organically — a direct foundation for modern AI-driven narrative worlds!'],
    ],
    arquitetura: `Readable Reputation & Participation Loop:
  Public Player Action ─> Updates World Reputation / NPC Mood
       ─> NPCs remark, shift stance or open/close routes ─> Player feels living consequence!`,
    decisoes: [
      ['How do Story Environments apply in the LLM era?', 'Never hand an unconstrained LLM free-form prose: give every NPC explicit goals, reputation memory, personality guardrails and whitelisted action primitives (Sandbox + Story Environment) for coherent, verifiable emergent drama!'],
    ],
    armadilhas: 'Tracking hidden reputation scores that never visibly change how NPCs treat the player, or demanding open-ended improvisation without clear cues and boundaries.',
    busca: 'glassner designing for participation reputation stock characters experiments narrative ai emergent story',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['subclass-sandbox', 'type-object'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
];

export const MAP_STORYTELLING = Object.fromEntries(CAPS_STORYTELLING.map(c => [c.id, c]));
