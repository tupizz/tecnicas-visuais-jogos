// Complete reference for "The Pocket Mentor for Video Game UX UI" (Simon Brewer, CRC Press, 2025, 195 pages).
// Organizes all 11 chapters into 8 practical modules covering UX Psychology, Gestalt, Accessibility,
// Research/Playtesting, UI Representation (Diegetic/Spatial/Meta/HUD), UI Systems & Visual Craft.

export const LIVRO_UX = {
  id: 'ux-ui',
  rota: 'livros/ux-ui',
  sigla: 'UX',
  categoria: 'ux',
  titulo: 'The Pocket Mentor for Video Game UX UI',
  subtitulo: 'Cognitive psychology, Gestalt perception, accessibility, diegetic HUD representation, UI systems, patterns and playtesting for games',
  autor: 'Simon Brewer (Principal UI/UX Designer, Supermassive Games)',
  edicao: '1st Edition (CRC Press / Routledge, 2025 · ISBN 978-1-003-36711-6 · 11 chapters · 195 pages)',
  url: 'https://www.routledge.com/The-Pocket-Mentor-for-Video-Game-UX-UI/Brewer/p/book/9781032433974',
};

export const PARTES_UX = {
  fundacao: 'I · UX Foundations & Player Psychology',
  processo: 'II · Research, Accessibility & Playtesting',
  interface: 'III · Visual Craft, UI Representation & Systems',
};

export const CAPS_UX = [
  {
    id: 'ux-vs-ui-papeis',
    num: 1,
    parte: 'fundacao',
    paginas: 'Ch. 1-3 · pp. 1-27',
    pt: 'UX vs. UI, Studio Roles & Player-Centered Mindset',
    en: 'Mission Control · Separating Flow from Visual Polish',
    foco: 'UX/UI Foundation',
    resumo: 'Demystifies the boundary between UX (how players think, feel and accomplish goals) and UI (the visual and interactive interface elements), maps studio roles and establishes the golden rule: "it is not about you — it is about the player."',
    secoes: [
      ['1.1-1.3', 'History is experience · Demystifying UX and UI', 'UX (User Experience) governs flows, mental models, cognitive load and emotional arc before, during and after interaction; UI (User Interface) manifests that flow in screens, HUDs, icons, typography, animation and audio feedback.'],
      ['2.1-2.2', 'Hunting the unicorn & real studio roles', 'In larger teams UX Designer, UI Artist, UI Technical Designer (UMG/Unity UI engineering), UI Motion Designer and Games User Researcher are distinct specialties — indie teams wear multiple hats, yet must still separate flow design from visual polish.'],
      ['3.1-3.3', 'Show vs. Tell & critical deconstruction', 'Build game UX instincts by dissecting shipped games: count button presses to the core loop, spot attention traps and favor "Show, do not Tell" over text walls.'],
    ],
    arquitetura: `Game UX/UI Decision Hierarchy:
  Player Goal (UX: what decision matters right now?)
    ─> User Flow & Wireframe (fewest steps, clear controller focus?)
    ─> Visual Interface (UI: hierarchy, contrast, color, icon, motion)
    ─> Validation (Playtest with fresh players who did NOT build it)`,
    decisoes: [
      ['When should UX start on a feature?', 'During pre-production alongside game design — painting pretty UI Art over a broken flow late in development never fixes a confusing experience.'],
      ['Friction in games vs. productivity apps', 'As Jordan DeVries (Jedi Team) puts it in the book: *"A game with no friction is effectively a screensaver."* Eliminate **accidental friction** (clumsy menus, unreadable fonts) so only **intentional challenge friction** remains!'],
    ],
    armadilhas: 'Treating UI as last-minute visual polish, designing for developer muscle memory or copying web-app patterns onto gamepad/TV/mobile action loops.',
    busca: 'ux ui difference studio roles player centered accidental friction intentional show tell wireframe flow',
    fichas: ['foco', 'aa'],
    termos: ['cadencia', 'loop'],
    padroes: ['arquitetura-performance', 'state'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'psicologia-ux-leis',
    num: 2,
    parte: 'fundacao',
    paginas: 'Ch. 4 · pp. 28-46',
    pt: 'UX Psychology & Core Cognitive Laws in Games',
    en: 'Hick, Fitts, Miller, Tesler, Jakob, Doherty & Biases',
    foco: 'Psychology',
    resumo: 'Gathers the behavioral psychology laws governing player attention, working memory and split-second choices: Hick, Fitts, Miller, Tesler, Jakob, Von Restorff, Doherty (< 400 ms), mental models, progressive disclosure and aesthetic-usability.',
    secoes: [
      ['4.1', 'Decision & Action Laws: Hick, Fitts & Doherty', '**Hick’s Law:** decision time grows logarithmically with options — trim and group combat choices. **Fitts’s Law:** time to hit a target depends on size and distance — frequent actions (and mobile touch controls) need generous hit targets near the thumb. **Doherty Threshold:** latency over **400 ms** breaks engagement (confirm every input immediately under 100-400 ms).'],
      ['4.2', 'Working Memory: Miller, Tesler & Cognitive Load', '**Miller’s Law:** working memory holds ~5-7 chunks at once — chunk inventories and HUD gauges cleanly. **Tesler’s Law (Conservation of Complexity):** irreducible complexity lives either in the system or on the player — absorb tedious bookkeeping inside the UI without flattening meaningful gameplay decisions.'],
      ['4.3', 'Mental Models, Jakob’s Law & Progressive Disclosure', '**Jakob’s Law:** players arrive with habits learned across thousands of games (gear icon = settings, rarity tiers grey->green->blue->purple->gold) — break conventions only for clear gain. **Progressive Disclosure:** unlock menus and telemetry gradually as mastery grows.'],
      ['4.4', 'Perceptual Biases: Von Restorff, Aesthetic-Usability, Peak-End & Serial Position', '**Von Restorff Effect:** the visually distinct item wins attention and recall (reserve for the single primary CTA or lethal alert!). **Aesthetic-Usability:** polished UI feels easier and earns more patience. **Peak-End Rule** & **Serial Position:** players remember the first item, last item and emotional peak best.'],
    ],
    arquitetura: `Player Cognitive Budget Under Pressure:
  [ Working Memory: 4-7 chunks ] ──> Chunk & cap options (Miller + Hick)
  [ System Response: < 400 ms  ] ──> Immediate audio/visual feedback (Doherty)
  [ Prior Conventions          ] ──> Honor mental models (Jakob)
  [ Selective Attention        ] ──> 1 dominant highlight per screen (Von Restorff)`,
    decisoes: [
      ['Recognition over Recall', 'Always prefer visual recognition (live button glyphs + action previews) over forcing players to memorize 18 hidden hotkeys.'],
      ['How do you tame cognitive load in deep RPG/RTS games?', 'Apply **Progressive Disclosure**: tuck secondary stats behind inspect tooltips/tabs and introduce new panels only after players master the current loop.'],
    ],
    tabela: {
      titulo: 'Core UX Psychology Laws Applied to Games (Ch. 4)',
      colunas: ['Law / Effect', 'Cognitive Mechanism', 'Concrete Game Application'],
      linhas: [
        ['Hick’s Law', 'More choices slow decisions', 'Cap radial weapon/ability wheels to 4-8 grouped slices'],
        ['Fitts’s Law', 'Bigger & closer targets win', 'Keep mobile touch targets >= 44-48 px inside thumb arcs'],
        ['Miller’s Law', 'Working memory holds ~5-7 chunks', 'Group character stats into 3-4 scannable clusters'],
        ['Doherty Threshold', 'Delays > 400 ms break flow', 'Show instant audio/visual feedback on clicks & loads'],
        ['Jakob’s Law', 'Players transfer prior UI habits', 'Respect standard icons, rarity scales and Back/Confirm keys'],
        ['Von Restorff Effect', 'The outlier grabs the eye first', 'Highlight only 1 primary CTA or lethal warning at a time'],
      ],
    },
    armadilhas: 'Dumping every system and 15 HUD counters in the first 2 minutes, overloading working memory during combat or reinventing universal icons for novelty.',
    busca: 'ux psychology hick fitts miller tesler jakob doherty von restorff aesthetic usability peak end cognitive load mental model progressive disclosure',
    fichas: ['foco'],
    termos: ['cadencia', 'loop'],
    padroes: ['command', 'state'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'gestalt-percepcao-visual',
    num: 3,
    parte: 'fundacao',
    paginas: 'Ch. 4 · pp. 47-55',
    pt: 'Gestalt Theory, Visual Perception & Core UX Principles',
    en: 'Proximity, Similarity, Continuity, Closure, Figure-Ground & Affordance',
    foco: 'Visual Perception',
    resumo: 'Explains how human vision parses interfaces in milliseconds via Gestalt principles (Proximity, Similarity, Continuity, Closure and Figure-Ground) paired with Affordance, Hierarchy and Feedback.',
    secoes: [
      ['4.5.1', 'Emergence, Proximity & Similarity', '**Proximity:** nearby elements read as one functional unit (ammo paired beside weapon silhouette without heavy boxes!). **Similarity:** shared shape, color and weight signal shared function (all destructive buttons or equippable gear follow one grammar).'],
      ['4.5.2', 'Continuity, Closure & Figure-Ground', '**Continuity:** the eye rides smooth alignments and guides (clean menus and quest paths). **Closure:** the brain completes partial outlines, enabling crisp minimal icons. **Figure-Ground:** sharp separation between foreground HUD/menus and noisy 3D worlds behind them (soft scrims, drop shadows, subtle blur).'],
      ['4.6', 'Core UX Principles: Affordance, Hierarchy, Feedback & Ergonomics', '**Affordance:** controls visibly signal whether they click, slide or toggle. **Hierarchy:** size, weight, contrast and placement dictate reading order. **Feedback:** every interaction returns instant multi-sensory confirmation.'],
    ],
    arquitetura: `Instant Gestalt Parsing (without heavy box clutter):
  [HP Bar] [Shield]       <── Proximity = survival cluster
  (generous whitespace)
  [Ammo]   [Grenade]      <── Proximity = combat cluster
  Subtle dark scrim / blur behind HUD ──> Crisp Figure-Ground over any 3D lighting`,
    decisoes: [
      ['Whitespace vs. heavy borders', 'Lead with **Proximity** (spacing) to group HUD readouts instead of boxing every stat — cuts clutter and lets the 3D scene breathe.'],
      ['Legibility across dynamic 3D lighting', 'Pure white HUD text vanishes against bright sky or snow: enforce **Figure-Ground** contrast with a subtle scrim, thin outline or consistent soft shadow across every biome.'],
    ],
    armadilhas: 'Equal spacing everywhere (players cannot tell which label owns which meter), floating text with zero backdrop contrast over bright 3D scenes or flat buttons indistinguishable from static labels.',
    busca: 'gestalt proximity similarity continuity closure figure ground affordance hierarchy feedback visual perception hud',
    fichas: ['foco', 'aces', 'bloom'],
    termos: ['tom', 'hdr'],
    padroes: ['dirty-flag'],
    engine: ['motor-renderizacao'],
    prompt: 'ux-hud',
  },
  {
    id: 'pesquisa-acessibilidade-testes',
    num: 4,
    parte: 'processo',
    paginas: 'Ch. 5 · pp. 56-76',
    pt: 'UX Research, Accessible Design, Wireframes & Playtesting',
    en: 'UX Is Not UI · Research, Accessibility, Flows & Usability Tests',
    foco: 'Process & Accessibility',
    resumo: 'Walks through the UX workflow before visual art begins: competitive research and personas, day-one accessibility ("Accessibility Is for Everyone"), low-fidelity wireframes/prototypes and unguided usability playtesting.',
    secoes: [
      ['5.1-5.2', 'Design Stages, Research & User Personas', 'Iterative loop: **Research & Planning -> Ideation & Wireframes -> Prototyping -> Playtest -> Refine**. Data-backed personas (motivations, hardware, play length) and competitive audits prevent designing on guesswork.'],
      ['5.3', 'Accessible Design ("Accessibility Is for Everyone")', 'Covers all 4 game accessibility pillars: **Visual** (WCAG contrast, Color Vision Deficiency palettes, scalable text & high-contrast modes), **Auditory** (speaker-tagged subtitles, directional visual cues for critical SFX), **Motor** (full remapping, hold-vs-toggle options, aim/QTE assists) and **Cognitive** (granular difficulty, objective reminders, reduced motion).'],
      ['5.4', 'Ideation, User Flows, Wireframes & Prototypes', 'Sketch **User Flows** (screen-to-screen graphs) and greybox **Wireframes** before any art polish — cheap enough to iterate 5 times in a single day. Clickable prototypes validate real controller/touch paths before engineering builds final screens.'],
      ['5.5-5.6', 'Usability Playtesting & UX Reality', 'Watch fresh players quietly (think-aloud protocol) without coaching: if 3 of 5 players stumble on the same button, the UI failed — never blame the player! Pair qualitative observation with telemetry funnels.'],
    ],
    arquitetura: `UX Loop (cheap to fail early, pricey to fix late):
  Research & Personas ─> User Flow ─> Greybox Wireframe ─> Interactive Prototype
        ▲                                                          │
        └───────── Fix flow ◀── Playtest (observe silently!) ◀─────┘`,
    decisoes: [
      ['When should accessibility enter the pipeline?', 'On day 1 of UI architecture (text scaling, HID remapping, shape+color redundancy). Bolting accessibility on at the end almost always gets cut under deadline pressure.'],
      ['How do you keep playtests unbiased?', 'Never hint ("click top right") or ask leading questions ("do you like this?"). Give realistic tasks ("equip stronger armor and save") and watch exactly where eyes and cursors hesitate.'],
    ],
    armadilhas: 'Jumping straight to glossy mockups before validating flows, relying solely on team opinions or treating accessibility as a post-launch patch.',
    busca: 'ux research personas accessibility colorblind cvd wcag subtitles remapping motor cognitive wireframe user flow prototype playtest usability',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['command', 'state'],
    engine: ['entrada-hid', 'depuracao-profiling'],
    prompt: 'acessibilidade',
  },
  {
    id: 'representacao-ui-atencao',
    num: 5,
    parte: 'interface',
    paginas: 'Ch. 6 · pp. 77-95',
    pt: 'UI Representation (Diegetic/Meta/Spatial/HUD) & Attention',
    en: 'Form vs. Function, 4-Quadrant UI, UFOV & Visual Routes',
    foco: 'UI Craft',
    resumo: 'Covers the canonical 4-quadrant game UI representation matrix (Non-Diegetic, Diegetic, Spatial, Meta), platform ergonomics (10-ft TV vs. PC vs. Mobile), Attentional Spotlight / UFOV / Inattentional Blindness, UI channels and defining a Visual Route.',
    secoes: [
      ['6.1-6.3', 'Form vs. Function, Platform Ergonomics & Visual Principles', 'Clear function first, art amplifying function. **Know your platform:** 10-foot living-room TVs (large type, 100% gamepad focus, safe areas), PC (precise cursor, hotkeys, ultrawide anchoring) and Mobile (thumb zones, >= 44 px hit targets, notches, one-handed play).'],
      ['6.4', 'The 4-Quadrant UI Representation Matrix', 'Crosses two axes — **Exists in game fiction?** x **Exists in 3D space?** — yielding: **Non-Diegetic** (classic 2D HUD), **Diegetic** (inside world & fiction: *Dead Space* RIG spine, physical map/watch), **Spatial** (in 3D space, outside fiction: floating health bars, world outlines) and **Meta** (in fiction, on the 2D screen plane: visor cracks, blood splatter).'],
      ['6.5', 'Attentional Spotlight, UFOV & Inattentional Blindness', 'Explains **endogenous** (voluntary) vs. **exogenous** (motion/sound-captured) attention, **Useful Field of View (UFOV)** — peripheral awareness shrinks sharply under combat stress! — and **Inattentional Blindness** (players completely miss a corner notification while locked onto a boss!).'],
      ['6.6-6.7', 'UI Channels & Visual Direction Routes (Style Guides)', 'Anatomy of the 5 channels (**Start Screen**, **Frontend Menus**, **Settings/Options**, **HUD**, **In-Game Overlays**) and building a Visual **Route** (Name, Slogan, Pillars, Execution, Mood Boards, Style Guide, Mockups/Previs and balancing the *Rule of Cool* against legibility).'],
    ],
    arquitetura: `4-Quadrant Game UI Matrix (Fagerholt & Lorentzon / Brewer Ch. 6):
                        In 3D world space?
                    NO                YES
  In fiction? NO   [ Non-Diegetic  ] [ Spatial       ]  (2D HUD · Floating bars)
              YES  [ Meta          ] [ Diegetic      ]  (Visor frost · Dead Space RIG)`,
    decisoes: [
      ['Diegetic vs. Non-Diegetic HUD?', 'Diegetic UI maximizes immersion (horror, sims, VR) at the cost of slower scan time and harder scaling/accessibility; fast competitive games favor crisp Non-Diegetic or Spatial indicators near the focal reticle (UFOV).'],
      ['How do you defeat Inattentional Blindness in combat?', 'Bring urgent cues near the center of attention (around reticle/character via Spatial/Meta UI) paired with an audio cue — never rely on tiny corner text during intense action!'],
    ],
    tabela: {
      titulo: 'The 4 Game UI Representation Quadrants (Ch. 6)',
      colunas: ['Type', 'In Fiction?', 'In 3D Space?', 'Real Examples', 'Key Trade-Off'],
      linhas: [
        ['Non-Diegetic', 'No', 'No (2D overlay)', 'Classic HP bar, minimap, inventory grid', 'Fastest read & scaling; breaks pure immersion'],
        ['Diegetic', 'Yes', 'Yes (in world)', 'Dead Space spine, Pip-Boy, car dashboard', 'Peak immersion; harder to read & scale cleanly'],
        ['Spatial', 'No', 'Yes (in world)', 'Floating damage numbers, floor arrows, outlines', 'Keeps eyes inside action center (UFOV)'],
        ['Meta', 'Yes', 'No (2D overlay)', 'Screen-edge blood, helmet frost/cracks', 'Visceral feeling with zero numbers; low precision'],
      ],
    },
    armadilhas: 'Parking urgent warnings outside the player’s UFOV, forcing illegible diegetic displays where precision matters or ignoring TV overscan safe areas and mobile notches.',
    busca: 'ui representation diegetic non diegetic spatial meta hud ufov useful field of view inattentional blindness platform tv mobile style guide',
    fichas: ['foco', 'aa', 'bloom'],
    termos: ['cadencia', 'tom'],
    padroes: ['state', 'observer'],
    engine: ['motor-renderizacao', 'entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'sistemas-ui-padroes',
    num: 6,
    parte: 'interface',
    paginas: 'Ch. 7 · pp. 96-107',
    pt: 'UI Systems, Gamepad Focus & Menu Design Patterns',
    en: 'Menu Manager, Focus System & Practical Component Patterns',
    foco: 'UI Architecture',
    resumo: 'Dives into production UI engineering: Menu Stack Managers, Gamepad/Keyboard Focus Systems, dynamic input glyph switching and the full toolkit of game UI patterns (Radial, Tabs, Grids, Cross Menus, Cards, Modals, Sliders).',
    secoes: [
      ['7.1', 'UI Systems Architecture: Menu Manager & Focus System', '**Menu Manager** owns screen stacks, modal guards and clean back-navigation. **Focus System** guarantees gamepad/keyboard focus is always visible, restores the previous item when closing submenus and swaps live input glyphs seamlessly when switching mouse <-> gamepad!'],
      ['7.2.1', 'Text, Interactive States & Progress Bars', 'Every control requires unmistakable **visual states**: Idle, Hover/Focus (high contrast for living-room gamepads!), Pressed, Selected/Active and Disabled — never indicated by color alone. Progress bars need clear scale, fill and delta feedback.'],
      ['7.2.2', 'Menu Patterns Across Gamepad, Mouse & Touch', 'Pattern selection: **Radial Menu** (fast analog stick combat selection, 4-8 slices), **Tab Menu** (shoulder-button L1/R1 switching), **Grid Menu** (inventories/shops — tune D-pad wrapping), **Cross Menu** (instant D-pad shortcuts), **Accordions/Dropdowns** (mouse-friendly, clumsy on sticks), **Cards**, **Modals**, **Notifications**, **Sliders/Steppers** and **Toggles**.'],
    ],
    arquitetura: `Resilient Game UI System:
  Input Layer (live Mouse / Keyboard / Gamepad / Touch detection)
    ─> Menu Stack Manager (Push Modal / Pop & Restore Prior Focus)
    ─> Explicit Focus Graph (Up/Down/Left/Right — never strand focus!)
    ─> Component States (Idle | Focus | Pressed | Active | Disabled)`,
    decisoes: [
      ['Radial Menu vs. Grid Menu on controllers?', 'Use a **Radial Menu** for real-time stick selection (weapons/items); use a **Grid + Shoulder Tabs (L1/R1)** for paused inventories with sorting and filtering.'],
      ['Why do gamepad menus break so often?', 'Deleting a focused item or closing a modal without restoring the focus handle strands players with zero cursor — treat UI focus as a strict state machine with guaranteed fallback!'],
    ],
    armadilhas: 'Forcing sluggish virtual analog cursors onto console grids, stranding focus when dynamic lists shrink or forgetting live button-prompt glyph switching.',
    busca: 'ui systems menu manager focus system gamepad controller patterns radial menu tab grid cross menu modal toast slider toggle button states',
    fichas: ['foco'],
    termos: ['fsm', 'loop'],
    padroes: ['state', 'command', 'observer'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'cor-tipografia-icones-movimento',
    num: 7,
    parte: 'interface',
    paginas: 'Ch. 7 · pp. 108-125',
    pt: 'Color, Colorblindness (CVD), Typography, Icons, Motion & Audio',
    en: 'UI Survival Guide · Contrast, +40% Localization, Motion & Workflow',
    foco: 'Visual & Accessibility',
    resumo: 'Delivers the visual and sensory survival guide: color semantics and Color Vision Deficiency (never color alone!), scalable typography with a +40% localization buffer, clear iconography, layout grids, responsive UI motion and accessible UI audio.',
    secoes: [
      ['7.3', 'Color Theory, Contrast & Color Vision Deficiency (CVD)', 'Restrict functional UI palettes to **2-4 semantic colors** (avoid rainbow clutter). For **Color Vision Deficiency (CVD)** — protanopia, deuteranopia, tritanopia — **never convey meaning through color alone**: always pair color + distinct shape/icon + label + customizable colorblind palettes!'],
      ['7.4', 'Typography, Scaling & the +40% Localization Buffer', 'Typography is your game’s voice: cap at 2 families (expressive display + ultra-clean sans body), size generously for TV and mobile, support dyslexia (clear spacing, avoid long ALL-CAPS paragraphs) and reserve a **+40% character buffer** in buttons and panels for longer languages (German, Portuguese, Russian).'],
      ['7.5-7.6', 'Iconography & Layout', 'Icons cross language barriers, yet bespoke abstract glyphs confuse players: pair new icons with labels/tooltips early, keep consistent stroke weight and grid geometry, and honor 5-10% screen-edge safe zones.'],
      ['7.7-7.9', 'UI Animation, UI Audio & Asset Workflow', '**Functional motion:** conveys state change, continuity (*cloning*/morphing cards) and depth (background blur), while staying snappy (120-240 ms) and interruptible! **UI Audio:** reinforces focus, confirm, error and alerts — always paired with visual equivalents for deaf/HoH players. **Workflow:** clear naming (`T_`, `BG_`, `IC_`), compressed atlases and 9-slice panels to protect VRAM.'],
    ],
    arquitetura: `UI Visual Survival Checklist:
  Color:      2-4 semantic colors · Contrast >= 4.5:1 · Shape + Icon redundancy (CVD!)
  Typography: Legible on 10-ft TV & 390px Mobile · +40% localization buffer
  Motion:     120-240 ms snappy · Interruptible input · Honors prefers-reduced-motion
  Audio+Vis:  Every critical sound cue has a matching visual indicator`,
    decisoes: [
      ['How fast should UI animations run?', 'Keep transitions and hover feedback crisp and interruptible (120-250 ms): if a player already pressed Confirm or Back, accept input immediately — never lock controls waiting for an animation to finish!'],
      ['Protecting VRAM in UI art', 'Pack icons into compressed texture atlases and use *9-slice scaling* for frames instead of shipping dozens of raw full-screen 4K backgrounds.'],
    ],
    tabela: {
      titulo: 'Game UI Redundancy & Safety Standards (Ch. 7)',
      colunas: ['Element', 'Common Failure', 'Golden Rule (Brewer)'],
      linhas: [
        ['Color & CVD', 'Red enemy vs. green ally with identical icons', 'Always pair color + distinct icon/shape + CVD palettes'],
        ['Typography', 'Button tightly fitted to English word length', 'Reserve +40% width buffer for localization + text scale'],
        ['Icons', 'Invented abstract symbol with no explanation', 'Simple silhouette + label/tooltip on first introduction'],
        ['UI Motion', 'Menu blocks input for 0.8 s while animating in', '120-240 ms, interruptible, reduced under reduced-motion'],
      ],
    },
    armadilhas: 'Using red/green alone for friend-or-foe, overflowing buttons in German/Portuguese without a 40% buffer, locking input during menu transitions or shipping un-sliced raw UI textures.',
    busca: 'color theory contrast colorblind cvd typography localization 40% dyslexia iconography layout safe zone ui animation audio workflow 9-slice atlas',
    fichas: ['aces', 'aa', 'foco'],
    termos: ['tom', 'mip-streaming'],
    padroes: ['flyweight', 'state'],
    engine: ['motor-renderizacao', 'sistema-audio'],
    prompt: 'acessibilidade',
  },
  {
    id: 'critica-portfolio-equipe-ux',
    num: 8,
    parte: 'processo',
    paginas: 'Ch. 8-11 · pp. 126-174',
    pt: 'UI Critique, Process Specs & Cross-Discipline Collaboration',
    en: 'Documenting Flows, Edge States & Engineering Handoff',
    foco: 'Collaboration & Quality',
    resumo: 'Closes the book showing how to document UX/UI reasoning (showing the *why* — flows, wireframes, playtest iterations — not only glossy final mockups), take ego-free critique and partner effectively with designers, artists and engineers.',
    secoes: [
      ['8.1-8.4', 'Document the process, not just final pixels', 'A strong UX spec (for both engineers and AI coding agents!) states the player goal, User Flow, greybox wireframe, platform constraints, playtest learnings and edge-case states.'],
      ['9-11', 'Constructive critique, studio handoff & UX impact', 'UX/UI bridges game-design rules, engine memory/frame budgets and art direction — explicit state tables, safe margins and player empathy elevate the entire title.'],
    ],
    arquitetura: `Clean UI Spec for Engineers & AI Agents:
  1. Player task & context (combat / pause / mobile / gamepad)
  2. Full state matrix (Idle, Focus, Pressed, Disabled, Empty, Error)
  3. Contrast/CVD rules & +40% localization buffer
  4. Measurable playtest acceptance criterion`,
    decisoes: [
      ['How do you hand off UI specs with zero rework?', 'Deliver screen flows + complete state sheets (including empty lists, long strings and network errors) + explicit focus maps before coding begins.'],
    ],
    armadilhas: 'Designing only the happy path (1 item, short English label, zero errors) and discovering late that empty states, long translations and disconnects shatter the layout.',
    busca: 'ui critique documentation spec portfolio case study collaboration empty error states handoff flow',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['arquitetura-performance'],
    engine: ['arquitetura-runtime'],
    prompt: 'ux-hud',
  },
];

export const MAP_UX = Object.fromEntries(CAPS_UX.map(c => [c.id, c]));
