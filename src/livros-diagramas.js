// Theme-aware, zero-ID-collision inline SVG diagrams for all 7 structured books
// (GPP, GEA, UX/UI, Game Design Theory, Narrative Toolbox, Game Writing, Interactive Storytelling),
// 60 Agent Skills, and 2 hub overviews (62 distinct SVGs + chapter aliases).
// Every label is localized so English pages pass strict English-only validation.

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const W = 680;
let _nodeIdx = 0;
const nextDelay = () => Math.min((_nodeIdx++) * 46, 320);

const box = (x, y, w, h, title, sub = '', hi = false) => `<g class="svg-node${hi ? ' hi' : ''}" style="--d:${nextDelay()}ms">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${hi ? 'var(--destaque)' : 'var(--secondary)'}" stroke="${hi ? 'var(--link)' : 'var(--border-hi,var(--border))'}" stroke-width="${hi ? 1.6 : 1}"/>
  ${hi ? `<rect x="${x + 2}" y="${y + 1.5}" width="${Math.max(8, w - 4)}" height="2.8" rx="1.4" fill="var(--link)" opacity=".8"/>` : ''}
  <text x="${x + w / 2}" y="${sub ? y + h / 2 - 4 : y + h / 2 + 4}" text-anchor="middle" font-size="12" font-weight="600" fill="${hi ? 'var(--link)' : 'var(--foreground)'}">${esc(title)}</text>
  ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-size="10.5" fill="var(--muted-foreground)">${esc(sub)}</text>` : ''}
</g>`;

const lbox = (x, y, w, h, title, lines = [], hi = false) => `<g class="svg-node${hi ? ' hi' : ''}" style="--d:${nextDelay()}ms">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${hi ? 'var(--destaque)' : 'var(--secondary)'}" stroke="${hi ? 'var(--link)' : 'var(--border-hi,var(--border))'}" stroke-width="${hi ? 1.5 : 1}"/>
  ${hi ? `<rect x="${x + 2}" y="${y + 1.5}" width="${Math.max(8, w - 4)}" height="2.8" rx="1.4" fill="var(--link)" opacity=".85"/><circle cx="${x + w - 12}" cy="${y + 16}" r="3" fill="var(--link)" class="anim-pulse"/>` : ''}
  <text x="${x + 12}" y="${y + 20}" font-size="11.5" font-weight="650" fill="${hi ? 'var(--link)' : 'var(--foreground)'}">${esc(title)}</text>
  ${lines.map((ln, i) => `<text x="${x + 12}" y="${y + 37 + i * 15}" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">${esc(ln)}</text>`).join('')}
</g>`;

// Animated arrow from (x1,y1) to (x2,y2) with inline triangular head (zero <defs> IDs = zero collisions)
const arr = (x1, y1, x2, y2, hi = false, dashed = false) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const s = 7;
  const ax = x2 - s * Math.cos(ang - 0.45), ay = y2 - s * Math.sin(ang - 0.45);
  const bx = x2 - s * Math.cos(ang + 0.45), by = y2 - s * Math.sin(ang + 0.45);
  const col = hi ? 'var(--link)' : 'var(--muted-foreground)';
  const ex = (x2 - 5 * Math.cos(ang)).toFixed(1), ey = (y2 - 5 * Math.sin(ang)).toFixed(1);
  return `<g class="svg-arrow${hi ? ' hi' : ''}">
    <line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-opacity="${hi ? '.32' : '.55'}" stroke-width="${hi ? 2 : 1.3}"${dashed ? ' stroke-dasharray="4 3"' : ''}/>
    ${hi ? `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="1.9" stroke-dasharray="6 6" class="anim-flow"/>` : ''}
    <polygon points="${x2},${y2} ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}" fill="${col}"/>
  </g>`;
};

const tag = (x, y, txt, hi = false, anchor = 'start') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="10.5" font-family="var(--mono)" font-weight="600" fill="${hi ? 'var(--link)' : 'var(--muted-foreground)'}">${esc(txt)}</text>`;

const wrapWith = (h, label, body, pt) =>
  `<figure class="diagrama-svg"><svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">${body}</svg><figcaption class="diag-barra"><span class="diag-leg"><i class="diag-ponto" aria-hidden="true"></i>${esc(label)}</span><span class="diag-controles"><button type="button" class="diag-btn" data-diag-replay aria-label="${pt ? 'Repetir animacao do diagrama' : 'Replay diagram animation'}">${pt ? 'Repetir' : 'Replay'}</button><button type="button" class="diag-btn" data-diag-toggle aria-pressed="false" aria-label="${pt ? 'Pausar ou retomar movimento' : 'Pause or resume motion'}">${pt ? 'Pausar' : 'Pause'}</button></span></figcaption></figure>`;

const ALIAS_DIAGRAMA = {
  // UX & UI (Brewer) chapter -> bespoke SVG
  'ux-vs-ui-papeis': 'game-ux-wireframing-playtesting',
  'psicologia-ux-leis': 'game-ux-psychology-gestalt',
  'gestalt-percepcao-visual': 'game-ux-psychology-gestalt',
  'pesquisa-acessibilidade-testes': 'game-ux-wireframing-playtesting',
  'representacao-ui-atencao': 'game-ui-diegetic-hud-layout',
  'sistemas-ui-padroes': 'game-ui-diegetic-hud-layout',
  'cor-tipografia-icones-movimento': 'game-ui-accessibility-contrast',
  'critica-portfolio-equipe-ux': 'game-ux-wireframing-playtesting',
  // Game Design Theory (Burgun) chapter -> bespoke SVG
  'morte-do-tetris-taxonomia': 'game-systems-taxonomy-elegance',
  'mecanismo-central-elegancia': 'game-systems-taxonomy-elegance',
  'aleatoriedade-simetria-balanco': 'meaningful-decisions-randomness',
  'falsas-escolhas-ensino-teoria-jogos': 'invisible-onboarding-teaching',
  'critica-generos-digitais': 'meaningful-decisions-randomness',
  'critica-jogos-tabuleiro-coop': 'invisible-onboarding-teaching',
  // Narrative Toolbox (Heussner et al.) chapter -> bespoke SVG
  'o-que-e-narrative-design': 'narrative-design-pillars-bible',
  'conceito-pitch-jogue-nao-conte': 'narrative-design-pillars-bible',
  'worldbuilding-iceberg': 'narrative-design-pillars-bible',
  'personagens-ego-jogador': 'game-characters-player-mask',
  'estrutura-historia-agencia': 'nonlinear-story-structures',
  'implementacao-producao-espaco-narrativo': 'environmental-storytelling-cities',
  'dialogo-ambiente-interativo': 'interactive-dialogue-trees-barks',
  'cutscenes-cinematicas': 'cutscenes-pacing-troubleshooting',
  'troubleshooting-revisao-narrativa': 'cutscenes-pacing-troubleshooting',
  // Game Writing 2nd Ed. (Bateman et al.) chapter -> bespoke SVG
  'narrativa-basico-escrita': 'narrative-design-pillars-bible',
  'narrativa-nao-linear-golden-path': 'nonlinear-story-structures',
  'personagens-comedia-licencas-publico': 'game-characters-player-mask',
  'localizacao-armadilhas': 'narrative-localization-vo-pipeline',
  'atores-de-voz-vo': 'narrative-localization-vo-pipeline',
  'dialogo-intercambiavel-motores': 'dialogue-engines-interchangeable',
  'mmo-storytelling-cidades': 'environmental-storytelling-cities',
  'formatos-roteiro-interativo': 'narrative-localization-vo-pipeline',
  'avatar-mascara-contratos-jogo': 'game-characters-player-mask',
  // Interactive Storytelling (Glassner) chapter -> bespoke SVG
  'pessoas-historias-personagem': 'game-characters-player-mask',
  'trama-tecnicas-narrativas': 'cutscenes-pacing-troubleshooting',
  'estrutura-jogo-regras-gameplay': 'narrative-design-pillars-bible',
  'estruturas-fusao-ramificacao-hipertexto': 'nonlinear-story-structures',
  'armadilhas-comuns-ficcao-interativa': 'cutscenes-pacing-troubleshooting',
  'story-environments-intensidade-participacao': 'participatory-story-environments',
  'design-para-participacao-experimentos': 'participatory-story-environments',
};

export function diagramaLivro(id, pt = false) {
  _nodeIdx = 0;
  const t = (en, br) => (pt ? br : en);
  const wrap = (h, label, body) => wrapWith(h, label, body, pt);
  const key = ALIAS_DIAGRAMA[id] || id;

  switch (key) {
    // ── HUB DIAGRAMS ──
    case 'hub-skills':
      return wrap(195, t('From 7 game development books to 60 progressive-disclosure Agent Skills', 'De 7 livros de desenvolvimento de jogos a 60 Agent Skills com carga progressiva'), `
        ${tag(12, 18, t('1 · 7 SOURCE BOOKS', '1 · 7 LIVROS-FONTE'))}
        ${tag(226, 18, t('2 · AGENTSKILLS.IO SPEC', '2 · PADRAO AGENTSKILLS.IO'), true)}
        ${tag(474, 18, t('3 · RUNTIME & HUMANS', '3 · EXECUCAO E HUMANOS'))}
        ${lbox(12, 28, 188, 68, t('Engine & Code (2)', 'Engine e Codigo (2)'), ['GPP (20) · GEA (16+8)', t('Cache, GPU, Streaming', 'Cache, GPU, Streaming')])}
        ${lbox(12, 108, 188, 68, t('UX, Design & Story (5)', 'UX, Design e Historia (5)'), ['UX/UI · GDT · GNT', 'GW2 · Glassner (16)'])}
        ${arr(200, 62, 224, 78, true)}${arr(200, 142, 224, 126, true)}
        ${lbox(226, 28, 220, 148, 'skills/<slug>/ (60)', [
          'SKILL.md (<300 lines)',
          t('  9 game-dev domains', '  9 dominios de jogos'),
          t('  checklists & gotchas', '  checklists e armadilhas'),
          t('  validation gate', '  portao de validacao'),
          'references/chapter.md',
          t('  loaded only on demand', '  carregado sob demanda'),
        ], true)}
        ${arr(446, 70, 472, 62, true)}${arr(446, 134, 472, 142, true)}
        ${lbox(474, 28, 194, 68, t('AI Agents (LLMs)', 'Agentes IA (LLMs)'), [t('llms.txt + raw SKILL.md', 'llms.txt + SKILL.md puro'), t('Code, UX, Design, Story', 'Codigo, UX, Design, Story')], true)}
        ${lbox(474, 108, 194, 68, t('Human Engineers', 'Engenheiros Humanos'), [t('62 SVG mental models', '62 modelos visuais SVG'), t('26 comparison matrices', '26 tabelas comparativas')])}
      `);

    case 'hub-livros':
      return wrap(185, t('How all 9 books connect across engineering, design, UX/UI and narrative', 'Como os 9 livros se conectam entre engenharia, design, UX/UI e narrativa'), `
        ${lbox(12, 14, 206, 74, t('1 · Engine & Code (2)', '1 · Engine e Codigo (2)'), ['Game Programming Patterns', 'Game Engine Architecture'], true)}
        ${lbox(12, 98, 206, 74, t('2 · Design & Feel (3)', '2 · Design e Feel (3)'), ['Sellers · Swink (31 sims)', 'Game Design Theory (Burgun)'])}
        ${arr(218, 51, 246, 80, true)}${arr(218, 135, 246, 106, true)}
        ${lbox(248, 24, 184, 138, t('9-Book Workbench', 'Bancada 9 Livros'), [
          t('60 Agent Skills', '60 Agent Skills'),
          t('59 Visual Diffs', '59 Tecnicas Visuais'),
          t('65 Interactive Labs', '65 Labs Interativos'),
          t('24 Prompt Recipes', '24 Roteiros Prompt'),
          'llms.txt + .md twins',
        ], true)}
        ${arr(432, 80, 460, 51, true)}${arr(432, 106, 460, 135, true)}
        ${lbox(462, 14, 206, 74, t('3 · UX, UI & Access. (1)', '3 · UX, UI e Acess. (1)'), ['Video Game UX UI (Brewer)', t('Gestalt, HUD, CVD, Tests', 'Gestalt, HUD, CVD, Testes')])}
        ${lbox(462, 98, 206, 74, t('4 · Narrative & Story (3)', '4 · Narrativa e Story (3)'), ['Narrative Toolbox · GW2', 'Interactive Storytelling'], true)}
      `);

    // ── GAME PROGRAMMING PATTERNS (20 CHAPTERS) ──
    case 'arquitetura-performance':
      return wrap(170, t('Balance loop between clean architecture and profiled optimization', 'Ciclo de equilibrio entre arquitetura limpa e otimizacao medida'), `
        ${box(14, 24, 146, 54, t('1. Clean Boundary', '1. Fronteira Limpa'), t('Pure rules != Render', 'Regras != Render'))}
        ${arr(160, 51, 186, 51, true)}
        ${box(188, 24, 146, 54, t('2. Ship Simplest', '2. Entregar Simples'), t('Fast iteration', 'Iteracao rapida'))}
        ${arr(334, 51, 360, 51, true)}
        ${box(362, 24, 146, 54, t('3. Profile Target', '3. Medir no Alvo'), t('p95 ms + Heap + Calls', 'p95 ms + Heap + Calls'), true)}
        ${arr(508, 51, 534, 51, true)}
        ${box(536, 24, 130, 54, t('4. Optimize 10%', '4. Otimizar 10%'), t('Behind stable API', 'Sob API estavel'), true)}
        <path d="M 601 78 L 601 124 L 87 124 L 87 84" fill="none" stroke="var(--muted-foreground)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <polygon points="87,78 83,85 91,85" fill="var(--muted-foreground)"/>
        ${tag(340, 146, t('Rule: 90% of frame time lives in ~10% of code — keep the other 90% readable', 'Regra: 90% do tempo de quadro esta em ~10% do codigo — mantenha os outros 90% legiveis'), false, 'middle')}
      `);

    case 'command':
      return wrap(180, t('Command pattern decoupling input sources from execution, undo and replay', 'Padrao Command desacoplando entrada da execucao, undo e replay'), `
        ${box(12, 22, 136, 44, t('Player Input', 'Entrada Jogador'), t('Keys / Touch / Pad', 'Teclas / Toque'))}
        ${box(12, 86, 136, 44, t('AI / Replay Log', 'IA / Log Replay'), t('Deterministic seed', 'Semente fixa'))}
        ${arr(148, 44, 198, 72, true)}${arr(148, 108, 198, 84, true)}
        ${lbox(200, 32, 210, 96, t('Command Data Record', 'Registro Command'), ['{ kind, actorId,', '  payload, priorState,', '  tick }', t('Pooled / zero alloc', 'Em pool / zero alloc')], true)}
        ${arr(410, 56, 462, 42, true)}${arr(410, 80, 462, 84)}${arr(410, 104, 462, 126)}
        ${box(464, 20, 202, 38, 'execute(actor)', t('Mutates world state', 'Aplica no ator'), true)}
        ${box(464, 66, 202, 38, 'undo()', t('Restores priorState', 'Restaura priorState'))}
        ${box(464, 112, 202, 38, 'serialize()', t('Replay, net, GPU queue', 'Replay, rede, fila GPU'))}
      `);

    case 'flyweight':
      return wrap(185, t('Flyweight splitting shared intrinsic state from compact per-instance extrinsic buffers', 'Flyweight separando estado intrinseco compartilhado de buffers extrinsecos por instancia'), `
        ${lbox(12, 22, 250, 136, t('Intrinsic State (Stored 1x)', 'Estado Intrinseco (1 copia)'), [
          t('Shared Mesh Geometry (VBO)', 'Malha Base Compartilhada'),
          t('Shared Material + ASTC Atlas', 'Material + Atlas ASTC'),
          t('Species / Facade Table', 'Tabela de Especies/Fachada'),
          t('Read-only & immutable', 'Somente leitura e imutavel'),
        ], true)}
        ${arr(262, 90, 314, 90, true)}
        ${lbox(316, 22, 352, 136, t('Extrinsic State (10,000 Instances in 1 Buffer)', 'Estado Extrinseco (10.000 Instancias em 1 Buffer)'), [
          '#0  [ mat4 | tint | seed | lod ] -> 64 B',
          '#1  [ mat4 | tint | seed | lod ] -> 64 B',
          '#2  [ mat4 | tint | seed | lod ] -> 64 B',
          t('... 1 GPU Instanced Draw Call total!', '... apenas 1 Draw Call instanciado na GPU!'),
        ])}
      `);

    case 'observer':
      return wrap(175, t('Observer pattern notifying decoupled listeners without backward imports', 'Padrao Observer notificando ouvintes desacoplados sem imports reversos'), `
        ${lbox(16, 40, 210, 90, t('Subject (Physics / World)', 'Sujeito (Fisica / Mundo)'), [
          t('Zero imports of UI/Audio', 'Zero import de UI/Audio'),
          'emit(EVENT_LANDED, data)',
          t('Unregister on dispose()', 'Remover no dispose()'),
        ], true)}
        ${arr(226, 65, 318, 38, true)}${arr(226, 85, 318, 86, true)}${arr(226, 105, 318, 134, true)}
        ${box(320, 18, 165, 40, t('Audio Listener', 'Ouvinte de Audio'), t('Plays footstep', 'Toca passo'))}
        ${box(320, 66, 165, 40, t('HUD / Achievements', 'HUD / Conquistas'), t('Updates badge', 'Atualiza placa'))}
        ${box(320, 114, 165, 40, t('VFX / Occluders', 'VFX / Oclusores'), t('Spawns dust / dirty', 'Poeira / dirty'))}
        ${lbox(504, 34, 164, 102, t('Gotcha Guard', 'Cuidado'), [
          t('Remove listeners', 'Remover ouvintes'),
          t('on unload to', 'ao descarregar'),
          t('prevent closure', 'para nao vazar'),
          t('memory leaks!', 'memoria!'),
        ])}
      `);

    case 'prototype':
      return wrap(170, t('Prototype cloning and data delegation templates', 'Clonagem de Prototipo e delegacao por dados'), `
        ${lbox(14, 24, 210, 116, t('Base Prototype (JSON)', 'Prototipo Base (JSON)'), [
          'id: "colonial_house"',
          'floors: 1, roof: "clay"',
          'wallFinish: "stucco"',
          'windowRatio: 0.28',
        ], true)}
        ${arr(224, 62, 276, 52, true)}${arr(224, 102, 276, 112, true)}
        ${lbox(278, 18, 182, 62, t('Variant A (Override)', 'Variante A (Sobrescreve)'), ['proto: "colonial_house"', 'floors: 2, tint: #d9b'])}
        ${lbox(278, 90, 182, 62, t('Variant B (Override)', 'Variante B (Sobrescreve)'), ['proto: "colonial_house"', 'roof: "metal", wear: 0.7'])}
        ${arr(460, 49, 502, 75)}${arr(460, 121, 502, 95)}
        ${box(504, 48, 164, 70, t('Shared Assets', 'Ativos Compart.'), t('Clone refs, never buffers', 'Clona refs, nao buffers'), true)}
      `);

    case 'singleton':
      return wrap(170, t('Why global Singletons tangle code versus explicit dependency injection', 'Por que Singletons globais acoplam o codigo vs injecao explicita'), `
        ${lbox(14, 20, 290, 130, t('AVOID: Hidden Global Singleton', 'EVITAR: Singleton Global Oculto'), [
          'Audio.get()  <-- Physics, UI, AI, Net',
          t('Hidden coupling across every module', 'Acoplamento oculto em todo modulo'),
          t('Breaks parallel tests & workers', 'Quebra testes paralelos e workers'),
          t('Survives WebGL context reset!', 'Sobrevive a reset de contexto!'),
        ])}
        ${arr(306, 85, 356, 85, true)}
        ${lbox(358, 20, 310, 130, t('PREFER: Explicit Injection / Context', 'PREFERIR: Injecao Explicita / Contexto'), [
          'createWorld({ audio, light, clock })',
          t('Every dependency visible in signature', 'Dependencia explicita na assinatura'),
          t('Trivial headless Node tests (Null impl)', 'Teste headless facil (servico nulo)'),
          t('Clean teardown on scene reload', 'Descarte limpo ao recarregar cena'),
        ], true)}
      `);

    case 'state':
      return wrap(175, t('Hierarchical Finite State Machine with clean enter and exit transitions', 'Maquina de Estados Finitos com entradas e saidas limpas'), `
        ${box(14, 58, 112, 48, 'UNLOADED', t('0 B VRAM', '0 B VRAM'))}
        ${arr(126, 82, 152, 82, true)}
        ${box(154, 58, 118, 48, 'FETCHING', t('AbortController', 'AbortController'))}
        ${arr(272, 82, 298, 82, true)}
        ${box(300, 58, 122, 48, 'UPLOADING', t('Sliced <=2ms', 'Fatiado <=2ms'), true)}
        ${arr(422, 82, 448, 82, true)}
        ${box(450, 58, 116, 48, 'RESIDENT', t('Visible + Fade', 'Visivel + Fade'), true)}
        ${arr(566, 82, 592, 82)}
        ${box(594, 58, 76, 48, 'EVICT', 'dispose()')}
        <path d="M 632 106 L 632 142 L 70 142 L 70 112" fill="none" stroke="var(--muted-foreground)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <polygon points="70,106 66,113 74,113" fill="var(--muted-foreground)"/>
        ${tag(340, 26, t('Every transition runs onExit() -> onEnter() (no orphan timers or leaked buffers)', 'Cada transicao roda onExit() -> onEnter() (sem timers orfaos nem buffers vazados)'), true, 'middle')}
        ${tag(350, 160, t('Cancel / Evict returns deterministically to UNLOADED', 'Cancelamento / Descarte volta de forma deterministica para UNLOADED'), false, 'middle')}
      `);

    case 'double-buffer':
      return wrap(170, t('Double Buffer atomic swap preventing partial frame artifacts', 'Double Buffer com troca atomica evitando quadros pela metade'), `
        ${lbox(16, 22, 210, 108, t('Buffer A (Read / Display)', 'Buffer A (Leitura / Tela)'), [
          t('GPU / Reader reads complete', 'GPU / Leitor le quadro'),
          t('consistent frame N', 'completo e estavel N'),
          t('Never mutated mid-scan', 'Nunca alterado no meio'),
        ], true)}
        ${lbox(254, 22, 210, 108, t('Buffer B (Write / Next)', 'Buffer B (Escrita / Proximo)'), [
          t('CPU / Worker builds frame N+1', 'CPU / Worker monta N+1'),
          t('Or multi-frame shadow slice', 'Ou sombra em varios frames'),
          t('Hidden until 100% ready', 'Oculto ate estar 100% pronto'),
        ])}
        ${arr(226, 62, 252, 62, true)}${arr(252, 92, 226, 92, true)}
        ${box(494, 40, 174, 72, t('Atomic Pointer Swap', 'Troca Atomica (O(1))'), t('0-cost ref flip at sync', 'Inverte refs no sync'), true)}
        ${arr(464, 76, 492, 76, true)}
        ${tag(340, 152, t('Used in framebuffers, TAA history, sliced shadow maps & worker handoffs', 'Usado em framebuffers, historico TAA, shadow maps fatiados e workers'), false, 'middle')}
      `);

    case 'game-loop':
      return wrap(175, t('Fixed-timestep accumulator game loop with interpolated rendering', 'Game Loop de passo fixo com acumulador e renderizacao interpolada'), `
        ${tag(14, 20, t('FIXED SIMULATION TICKS (dt = 16.67 ms — deterministic at 30 / 60 / 144 Hz)', 'PASSOS FIXOS DE SIMULACAO (dt = 16,67 ms — deterministico em 30 / 60 / 144 Hz)'), true)}
        <line x1="20" y1="68" x2="660" y2="68" stroke="var(--border)" stroke-width="2"/>
        ${[50, 170, 290, 410, 530, 640].map((x, i) => `
          <line x1="${x}" y1="50" x2="${x}" y2="86" stroke="var(--link)" stroke-width="2"/>
          <text x="${x}" y="102" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--link)">t${i}</text>
        `).join('')}
        ${[122, 260, 382, 488, 595].map(x => `<circle cx="${x}" cy="68" r="5" fill="var(--foreground)"/>`).join('')}
        ${tag(340, 42, t('Circles = Variable Render Frames -> render(lerp(prev, curr, lag / FIXED_DT))', 'Circulos = Quadros Variaveis -> render(lerp(prev, curr, lag / FIXED_DT))'), false, 'middle')}
        ${box(24, 118, 296, 42, t('Clamp frameTime <= 0.1s', 'Limitar frameTime <= 0,1s'), t('Prevents spiral of death on tab switch', 'Evita espiral da morte ao trocar aba'))}
        ${box(356, 118, 304, 42, t('Idle Throttling / Frame Budget', 'Reducao em Repouso / Orcamento'), t('Saves battery & caps upload ms/frame', 'Poupa bateria e limita upload ms/frame'), true)}
      `);

    case 'update-method':
      return wrap(170, t('Comparing polymorphic per-entity update against cache-friendly batched subsystem updates', 'Comparacao entre update polimorfico por entidade e updates em lote por subsistema'), `
        ${lbox(14, 20, 292, 128, t('SLOW: Polymorphic Entity Loop', 'LENTO: Loop Polimorfico por Entidade'), [
          'for (e of entities) e.update(dt);',
          t('Virtual dispatch + random heap jumps', 'Dispatch virtual + saltos na heap'),
          t('Order bugs between A -> B -> A', 'Bugs de ordem entre A -> B -> A'),
          t('Cache misses on every object', 'Cache miss em cada objeto'),
        ])}
        ${arr(306, 84, 354, 84, true)}
        ${lbox(356, 20, 310, 128, t('FAST: Phased Batched Subsystems', 'RAPIDO: Fases em Lote por Subsistema'), [
          '1. physics.stepAll(FIXED_DT)',
          '2. animation.evalAll(dt)',
          '3. culling.gatherVisible(eye)',
          '4. renderer.submitBatches()',
        ], true)}
      `);

    case 'bytecode':
      return wrap(175, t('Safe stack-based Bytecode VM executing data-driven game rules', 'VM de Bytecode em pilha executando regras orientadas a dados com seguranca'), `
        ${lbox(14, 24, 178, 122, t('Author / LLM Recipe', 'Receita / LLM'), [
          'PUSH_TARGET self',
          'PUSH_NUM 25',
          'ADD_HEALTH',
          'PLAY_FX "heal"',
          t('Data, not native code', 'Dados, nao codigo nativo'),
        ])}
        ${arr(192, 85, 232, 85, true)}
        ${lbox(234, 24, 218, 122, t('Bytecode Stack VM', 'VM de Pilha (Bytecode)'), [
          'switch (op = code[ip++])',
          t('Operand Stack [self, 25]', 'Pilha de Operandos [self, 25]'),
          t('Instruction gas cap <= 256', 'Limite de ops <= 256'),
          t('100% sandboxed, hot-reload', '100% isolada, hot-reload'),
        ], true)}
        ${arr(452, 85, 490, 85, true)}
        ${box(492, 46, 174, 78, t('Engine Primitives', 'Primitivas do Motor'), t('Whitelisted verbs only', 'So verbos permitidos'))}
      `);

    case 'subclass-sandbox':
      return wrap(175, t('Subclass Sandbox isolating gameplay behaviors behind protected engine primitives', 'Subclass Sandbox isolando comportamentos atras de primitivas protegidas'), `
        ${box(14, 22, 152, 40, t('Behavior A', 'Comportamento A'), t('Calls sandbox only', 'Chama so sandbox'))}
        ${box(14, 70, 152, 40, t('Behavior B', 'Comportamento B'), t('Zero engine imports', 'Zero import do motor'))}
        ${box(14, 118, 152, 40, t('LLM / Mod Script', 'Script LLM / Mod'), t('Narrow safe surface', 'Superficie segura'))}
        ${arr(166, 42, 222, 78, true)}${arr(166, 90, 222, 90, true)}${arr(166, 138, 222, 102, true)}
        ${lbox(224, 28, 222, 124, t('Sandbox Base (12-20 Verbs)', 'Base Sandbox (12-20 Verbos)'), [
          'moveTo() · spawnPooled()',
          'playSound() · emitVfx()',
          'queryRadius() · pushEvent()',
          t('All engine coupling lives here', 'Todo acoplamento mora aqui'),
        ], true)}
        ${arr(446, 90, 486, 90, true)}
        ${box(488, 34, 178, 112, t('Engine Subsystems', 'Subsistemas do Motor'), t('Audio, Physics, VFX, Pools', 'Audio, Fisica, VFX, Pools'))}
      `);

    case 'type-object':
      return wrap(175, t('Type Object replacing deep class hierarchies with shared archetype data', 'Type Object substituindo heranca profunda por dados de arquetipo'), `
        ${lbox(14, 22, 240, 126, t('Archetype Table (Type Objects)', 'Tabela de Arquetipos (Type Objects)'), [
          'grid60  { floors:6, bay:4.2 }',
          'deco30  { floors:3, crown:1 }',
          'oakTree { height:12, leaf:2 }',
          t('Loaded from JSON / Schema', 'Carregado de JSON / Schema'),
        ], true)}
        ${arr(254, 62, 314, 52, true)}${arr(254, 92, 314, 92, true)}${arr(254, 122, 314, 132, true)}
        ${box(316, 26, 166, 40, t('Instance #1', 'Instancia #1'), 'typeId = grid60, pos')}
        ${box(316, 72, 166, 40, t('Instance #2', 'Instancia #2'), 'typeId = grid60, pos')}
        ${box(316, 118, 166, 40, t('Instance #3', 'Instancia #3'), 'typeId = oakTree, pos')}
        ${lbox(500, 34, 168, 104, t('1 Generic Class', '1 Classe Generica'), [
          t('0 copy-paste subclasses', '0 subclasses repetidas'),
          t('New content = 1 JSON', 'Novo conteudo = 1 JSON'),
          t('Validated at build', 'Validado no build'),
        ])}
      `);

    case 'component':
      return wrap(175, t('Component composition splitting monolithic entities into orthogonal domain slices', 'Composicao por Componentes dividindo entidades monoliticas em dominios ortogonais'), `
        ${box(14, 58, 120, 56, t('Entity ID #42', 'Entidade ID #42'), t('Just an integer!', 'Apenas um inteiro!'), true)}
        ${arr(134, 72, 198, 42, true)}${arr(134, 86, 198, 86, true)}${arr(134, 100, 198, 130, true)}
        ${box(200, 20, 180, 40, t('Transform Array', 'Array Transform'), 'pos[42], rot[42]')}
        ${box(200, 66, 180, 40, t('Physics / Collider', 'Fisica / Colisor'), 'vel[42], aabb[42]')}
        ${box(200, 112, 180, 40, t('Render / Visual', 'Render / Visual'), 'meshId[42], lod[42]')}
        ${arr(380, 40, 434, 40)}${arr(380, 86, 434, 86)}${arr(380, 132, 434, 132)}
        ${lbox(436, 20, 232, 132, t('Pure Domain Systems', 'Sistemas Puros de Dominio'), [
          t('Small files fit LLM context', 'Arquivos curtos cabem no LLM'),
          t('Zero cross-domain imports', 'Zero import cruzado'),
          t('Unload visual != lose physics', 'Descarrega visual != fisica'),
          t('Ready for SoA & Workers', 'Pronto para SoA e Workers'),
        ], true)}
      `);

    case 'event-queue':
      return wrap(175, t('Ring-buffer Event Queue with coalescing and per-frame budget draining', 'Fila de Eventos em ring buffer com coalescencia e drenagem por orcamento'), `
        ${box(12, 26, 134, 42, t('Producers', 'Produtores'), t('Camera / Physics', 'Camera / Fisica'))}
        ${box(12, 84, 134, 42, t('Duplicates', 'Duplicados'), t('Coalesced -> 1x', 'Mesclados -> 1x'))}
        ${arr(146, 47, 192, 68, true)}${arr(146, 105, 192, 88, true)}
        <rect x="194" y="34" width="246" height="86" rx="4" fill="var(--destaque)" stroke="var(--link)" stroke-width="1.5"/>
        ${tag(317, 54, t('FIXED RING BUFFER (head -> tail)', 'RING BUFFER FIXO (head -> tail)'), true, 'middle')}
        ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${206 + i * 37}" y="64" width="33" height="28" rx="3" fill="${i < 4 ? 'var(--secondary)' : 'var(--panel)'}" stroke="${i < 4 ? 'var(--link)' : 'var(--border)'}"/><text x="${222 + i * 37}" y="82" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--foreground)">${i < 4 ? 'E' + (i + 1) : '--'}</text>`).join('')}
        ${tag(317, 110, t('0 allocs · cancel stale · priority sort', '0 allocs · cancela obsoletos · prioridade'), false, 'middle')}
        ${arr(440, 77, 482, 77, true)}
        ${lbox(484, 34, 184, 86, t('Budgeted Consumer', 'Consumidor c/ Teto'), [
          t('Drain while ms < 2.0', 'Drena ate ms < 2.0'),
          t('Cap GPU uploads/frame', 'Limita uploads/frame'),
          t('Next frame resumes', 'Continua no proximo'),
        ])}
        ${tag(340, 152, t('Decouples WHEN work is requested from WHEN the frame budget can pay for it', 'Desacopla QUANDO o trabalho surge de QUANDO o orcamento do quadro pode paga-lo'), false, 'middle')}
      `);

    case 'service-locator':
      return wrap(170, t('Service Locator swapping real, logged and Null services without changing callers', 'Service Locator trocando servico real, logado e nulo sem alterar chamadores'), `
        ${box(14, 54, 144, 58, t('Gameplay Code', 'Codigo de Jogo'), t('Calls interface only', 'Chama so interface'))}
        ${arr(158, 83, 214, 83, true)}
        ${box(216, 54, 154, 58, t('Service Locator', 'Service Locator'), t('Returns active impl', 'Devolve impl ativa'), true)}
        ${arr(370, 68, 444, 38, true)}${arr(370, 83, 444, 84)}${arr(370, 98, 444, 130)}
        ${box(446, 18, 220, 38, t('Production Audio / Telemetry', 'Audio / Telemetria Real'), t('Live WebAudio / HUD', 'WebAudio / HUD ao vivo'), true)}
        ${box(446, 65, 220, 38, t('Decorator (Logged / Timed)', 'Decorador (Log / Tempo)'), t('Wraps calls for profiling', 'Envolve para perfilar'))}
        ${box(446, 112, 220, 38, t('Null Service (No-Op)', 'Servico Nulo (No-Op)'), t('Headless CI & Node tests', 'Testes headless / CI'))}
      `);

    case 'data-locality':
      return wrap(190, t('64-byte CPU cache line utilization comparing AoS pointer chasing versus SoA hot arrays', 'Uso da linha de cache de 64B comparando AoS com saltos de ponteiro versus SoA contiguo'), `
        ${tag(14, 18, t('SLOW · AoS (1 object fills 64B cache line — 75% cold wasted bytes)', 'LENTO · AoS (1 objeto ocupa linha de 64B — 75% desperdicado com dados frios)'))}
        <rect x="14" y="26" width="652" height="40" rx="4" fill="var(--panel)" stroke="var(--border)"/>
        <rect x="20" y="32" width="136" height="28" rx="3" fill="var(--destaque)" stroke="var(--link)"/><text x="88" y="50" text-anchor="middle" font-size="11" font-family="var(--mono)" fill="var(--link)">x,y,z,r (16B hot)</text>
        <rect x="162" y="32" width="160" height="28" rx="3" fill="var(--secondary)" stroke="var(--border)"/><text x="242" y="50" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">name* (cold)</text>
        <rect x="328" y="32" width="162" height="28" rx="3" fill="var(--secondary)" stroke="var(--border)"/><text x="409" y="50" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">mesh* (cold)</text>
        <rect x="496" y="32" width="164" height="28" rx="3" fill="var(--secondary)" stroke="var(--border)"/><text x="578" y="50" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">meta / pad (cold)</text>

        ${tag(14, 96, t('FAST · SoA Hot Float32Array (4 spheres packed in ONE 64B line — 100% hit)', 'RAPIDO · SoA Float32Array Quente (4 esferas em UMA linha de 64B — 100% util)'), true)}
        <rect x="14" y="104" width="652" height="40" rx="4" fill="var(--panel)" stroke="var(--link)" stroke-width="1.4"/>
        ${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 161}" y="110" width="155" height="28" rx="3" fill="var(--destaque)" stroke="var(--link)"/><text x="${97 + i * 161}" y="128" text-anchor="middle" font-size="11" font-family="var(--mono)" fill="var(--link)">#${i} x,y,z,r (16B)</text>`).join('')}
        ${tag(340, 168, t('Keep active items packed at [0..activeCount-1] via swap-and-pop on removal', 'Mantenha itens ativos compactados em [0..activeCount-1] com swap-and-pop'), false, 'middle')}
      `);

    case 'dirty-flag':
      return wrap(170, t('Dirty Flag deferring expensive world-matrix and culling recomputation until inputs actually change', 'Dirty Flag adiando recomputacao cara de matrizes e culling ate a entrada mudar'), `
        ${box(14, 24, 154, 48, t('Input Mutation', 'Mudanca na Entrada'), t('Move / Rotate / Edit', 'Mover / Girar / Editar'))}
        ${arr(168, 48, 206, 48, true)}
        ${box(208, 24, 140, 48, 'version++', t('Mark dirty = true', 'Marca dirty = true'), true)}
        ${arr(348, 48, 386, 48, true)}
        ${lbox(388, 18, 278, 126, t('Render / Query Check (Once/Frame)', 'Checagem no Render (1x/Quadro)'), [
          'if (lastVer === currentVer)',
          t('  -> Reuse cached result (0 ms!)', '  -> Reusa cache salvo (0 ms!)'),
          'else',
          t('  -> Recompute ONCE & clear flag', '  -> Recalcula 1x e limpa flag'),
        ], true)}
        ${box(14, 96, 334, 48, t('50 mutations in 1 frame = 1 rebuild', '50 mudancas no mesmo frame = 1 calculo'), t('Static camera / TAA settle = 0 rebuilds', 'Camera parada / TAA = 0 recalculos'))}
      `);

    case 'object-pool':
      return wrap(175, t('Object Pool preallocated slots with O(1) intrusive free list and zero GC', 'Object Pool com slots pre-alocados, free list O(1) e zero GC'), `
        ${tag(14, 20, t('PREALLOCATED CONTIGUOUS POOL (size N allocated once at startup)', 'POOL CONTIGUO PRE-ALOCADO (tamanho N alocado 1x na abertura)'), true)}
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
          const used = [0, 1, 3, 5, 6].includes(i);
          return `<rect x="${14 + i * 82}" y="32" width="76" height="52" rx="4" fill="${used ? 'var(--destaque)' : 'var(--secondary)'}" stroke="${used ? 'var(--link)' : 'var(--border)'}"/>
            <text x="${52 + i * 82}" y="53" text-anchor="middle" font-size="11" font-family="var(--mono)" font-weight="650" fill="${used ? 'var(--link)' : 'var(--muted-foreground)'}">#${i}</text>
            <text x="${52 + i * 82}" y="71" text-anchor="middle" font-size="10" fill="var(--muted-foreground)">${used ? t('ACTIVE', 'ATIVO') : t('FREE', 'LIVRE')}</text>`;
        }).join('')}
        ${box(14, 104, 316, 52, t('Intrusive Free List: head -> #2 -> #4 -> #7', 'Free List Intrusiva: head -> #2 -> #4 -> #7'), t('Acquire / Release in O(1) — zero heap allocs', 'Adquirir / Soltar em O(1) — zero alocacao'), true)}
        ${box(350, 104, 316, 52, t('Reset + Generation Counter', 'Reset + Contador de Geracao'), t('Stops stale handles from reusing old slots', 'Impede handles antigos lerem slot novo'))}
      `);

    case 'spatial-partition':
      return wrap(185, t('Spatial Partition uniform 2D grid rejecting 90 percent of off-frustum cells', 'Particao Espacial em grade 2D descartando 90 por cento das celulas fora do frustum'), `
        ${tag(14, 18, t('2D SPATIAL GRID (Frustum tests cells first, then objects inside hit cells)', 'GRADE ESPACIAL 2D (Frustum testa celulas primeiro, depois so os objetos dentro)'), true)}
        ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
          const hit = (r === 1 || r === 2) && (c === 2 || c === 3 || c === 4);
          return `<rect x="${16 + c * 54}" y="${28 + r * 34}" width="50" height="30" rx="3" fill="${hit ? 'var(--destaque)' : 'var(--secondary)'}" stroke="${hit ? 'var(--link)' : 'var(--border)'}"/>
            <text x="${41 + c * 54}" y="${47 + r * 34}" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="${hit ? 'var(--link)' : 'var(--muted-foreground)'}">${hit ? t('HIT', 'OK') : '·'}</text>`;
        }).join('')).join('')}
        <polygon points="116,96 290,52 290,140" fill="none" stroke="var(--link)" stroke-width="1.6" stroke-dasharray="4 3"/>
        ${lbox(364, 28, 304, 134, t('Choose Structure by Distribution', 'Escolha pelo Padrao de Dados'), [
          t('Uniform Grid : uniform density (city)', 'Grade Uniforme: densidade regular'),
          t('Quad/Octree  : clustered density', 'Quad/Octree   : objetos agrupados'),
          t('BVH          : tight raycast / 3D', 'BVH           : raycast / malhas 3D'),
          t('Result: O(N) -> O(visible cells)', 'Resultado: O(N) -> O(celulas visiveis)'),
        ], true)}
      `);

    // ── GAME ENGINE ARCHITECTURE (16 CHAPTERS) ──
    case 'arquitetura-runtime':
      return wrap(205, t('Layered runtime game engine architecture from hardware up to game logic', 'Arquitetura em camadas de um motor de jogo do hardware ate o gameplay'), `
        ${box(14, 12, 652, 30, t('Game-Specific Subsystems (Rules, Camera, AI, HUD)', 'Subsistemas do Jogo (Regras, Camera, IA, HUD)'), '', true)}
        ${box(14, 48, 652, 30, t('Gameplay Foundation (Entities, World Chunks, Streaming, Events, Scripting)', 'Fundacao de Gameplay (Entidades, Chunks, Streaming, Eventos, Scripting)'))}
        ${box(14, 84, 158, 34, t('Rendering Engine', 'Renderizacao'), 'GPU / PBR / LOD', true)}
        ${box(178, 84, 158, 34, t('Collision & Physics', 'Colisao e Fisica'), 'Broadphase / SAT')}
        ${box(342, 84, 158, 34, t('Animation', 'Animacao'), 'Skinning / ASM')}
        ${box(506, 84, 160, 34, t('Audio & HID', 'Audio e HID'), '3D DSP / Input')}
        ${box(14, 124, 322, 32, t('Resource Manager & Async Streaming', 'Resource Manager e Streaming Assincrono'))}
        ${box(342, 124, 324, 32, t('Core Systems (Allocators, 3D Math, Job System)', 'Nucleo (Alocadores, Math 3D, Job System)'))}
        ${box(14, 162, 652, 30, t('Platform Layer · OS / Browser · Graphics Drivers · CPU / GPU Hardware', 'Camada de Plataforma · SO / Navegador · Drivers · Hardware CPU / GPU'))}
      `);

    case 'ferramentas-perfil':
      return wrap(170, t('Reliable paired A/B profiling discipline on target hardware', 'Disciplina de profiling pareado A/B no hardware alvo'), `
        ${box(14, 28, 146, 56, t('1. Release Build', '1. Build Release'), t('Never profile Debug!', 'Nunca medir Debug!'))}
        ${arr(160, 56, 186, 56, true)}
        ${box(188, 28, 150, 56, t('2. Fixed Route', '2. Rota Fixa'), t('Same camera & seed', 'Mesma camera/semente'))}
        ${arr(338, 56, 364, 56, true)}
        ${box(366, 28, 144, 56, t('3. Paired A/B', '3. Pareado A/B'), t('A-B-A-B alternating', 'Alternando A-B-A-B'), true)}
        ${arr(510, 56, 536, 56, true)}
        ${box(538, 28, 130, 56, t('4. Gate p95/MB', '4. Portao p95/MB'), t('Not avg FPS!', 'Nao FPS medio!'), true)}
        ${lbox(14, 102, 654, 54, t('Two Profiler Modes', 'Dois Modos de Profiler'), [
          t('Sampling (low overhead -> find real hotspots)  |  Instrumentation (performance.mark on coarse phases)', 'Amostragem (baixo overhead -> acha hotspot real) | Instrumentacao (performance.mark em fases macro)'),
        ])}
      `);

    case 'engenharia-cache':
      return wrap(195, t('CPU memory hierarchy latency staircase from registers to main RAM', 'Escada de latencia de memoria na CPU dos registradores ate a RAM principal'), `
        ${tag(14, 18, t('RELATIVE MEMORY ACCESS LATENCY (CPU CYCLES · LOWER IS FASTER)', 'LATENCIA RELATIVA DE ACESSO NA CPU (CICLOS · MENOR E MAIS RAPIDO)'), true)}
        ${[
          ['Registers', '~1 cyc', 22, '#34d399'],
          ['L1 Cache (32-64 KB)', '~4 cyc', 48, '#38bdf8'],
          ['L2 Cache (256-512 KB)', '~12 cyc', 96, '#60a5fa'],
          ['L3 Cache (8-32 MB)', '~40 cyc', 185, '#fbbf24'],
          ['Main RAM (Cache Miss!)', '~250 cyc', 420, '#f87171'],
        ].map(([name, cyc, w, col], i) => `<g class="svg-bar-row" style="--d:${i * 70}ms">
          <text x="14" y="${48 + i * 29}" font-size="11" font-family="var(--mono)" fill="var(--foreground)">${name}</text>
          <rect x="190" y="${35 + i * 29}" width="420" height="18" rx="4" fill="var(--secondary)" stroke="var(--border)"/>
          <rect x="190" y="${35 + i * 29}" width="${w}" height="18" rx="4" fill="${col}" fill-opacity=".85" class="svg-bar-fill"/>
          <circle cx="${190 + w - 5}" cy="${44 + i * 29}" r="2.8" fill="#fff" opacity=".9"/>
          <text x="${Math.min(618, 198 + w)}" y="${48 + i * 29}" font-size="10.5" font-family="var(--mono)" font-weight="650" fill="${col}">${cyc}</text>
        </g>`).join('')}
        ${tag(14, 184, t('1 RAM cache miss wastes ~250 cycles — pack vertices (~24-28B) & stream linearly', '1 cache miss na RAM custa ~250 ciclos — compacte vertices (~24-28B) e leia linearmente'))}
      `);

    case 'matematica-3d':
      return wrap(175, t('3D coordinate space transform pipeline and frustum plane extraction', 'Cadeia de transformacao de espacos 3D e extracao dos planos do frustum'), `
        ${box(10, 32, 92, 50, 'Local', 'Model')}
        ${arr(102, 57, 126, 57, true)}
        ${box(128, 32, 92, 50, 'World', 'M')}
        ${arr(220, 57, 244, 57, true)}
        ${box(246, 32, 92, 50, 'View', 'V')}
        ${arr(338, 57, 362, 57, true)}
        ${box(364, 32, 92, 50, 'Clip', 'P · V · M', true)}
        ${arr(456, 57, 480, 57, true)}
        ${box(482, 32, 82, 50, 'NDC', '÷ w')}
        ${arr(564, 57, 588, 57, true)}
        ${box(590, 32, 80, 50, t('Screen', 'Tela'), 'Viewport', true)}
        ${lbox(10, 102, 328, 58, t('Normal Matrix & Quaternions', 'Matriz Normal e Quaternios'), ['Normal: (M^-1)^T   |   Rot: q·v·q^-1', t('Check dot(q1,q2) < 0 before SLERP/NLERP', 'Cheque dot(q1,q2) < 0 antes de SLERP/NLERP')])}
        ${lbox(350, 102, 320, 58, t('Frustum Culling (Gribb-Hartmann)', 'Frustum Culling (Gribb-Hartmann)'), [t('Extract 6 planes directly from P · V', 'Extrai 6 planos direto da matriz P · V'), t('Sphere test = 6 dot products', 'Teste de esfera = 6 produtos escalares')], true)}
      `);

    case 'sistemas-memoria':
      return wrap(180, t('Custom lifetime-matched game engine memory allocators eliminating heap fragmentation', 'Alocadores de memoria por tempo de vida eliminando fragmentacao de heap'), `
        ${tag(14, 18, t('MATCH ALLOCATOR TO OBJECT LIFETIME — NEVER CALL GENERAL HEAP IN TICK()', 'COMBINE O ALOCADOR COM O TEMPO DE VIDA — NUNCA ALOQUE NA HEAP NO TICK()'), true)}
        ${lbox(14, 28, 206, 134, t('1. Stack / Level Allocator', '1. Stack Allocator (Nivel)'), [
          t('Push level assets linearly', 'Empilha ativos do nivel'),
          t('Pop to marker on unload', 'Desempilha no marcador'),
          t('O(1) alloc · 0 fragments', 'O(1) alloc · 0 fragmentos'),
          'Double-Ended Stack',
        ])}
        ${lbox(236, 28, 208, 134, t('2. Pool + Compaction', '2. Pool + Compactacao'), [
          t('Fixed block size (O(1))', 'Blocos fixos em O(1)'),
          t('Intrusive free list', 'Free list intrusiva'),
          t('Incremental defrag', 'Defrag incremental'),
          t('Update handles on move', 'Atualiza handles ao mover'),
        ], true)}
        ${lbox(460, 28, 206, 134, t('3. Single-Frame Scratch', '3. Scratch de 1 Quadro'), [
          t('Temp culling/sort arrays', 'Arrays temporarios/sort'),
          'offset = 0 every frame!',
          t('Zero free() / zero GC', 'Zero free() / zero GC'),
          t('Double-Buf for N -> N+1', 'Double-Buf p/ N -> N+1'),
        ], true)}
      `);

    case 'recursos-streaming':
      return wrap(175, t('Offline Asset Conditioning Pipeline feeding runtime Resource Manager and GPU streaming', 'Asset Conditioning Pipeline offline alimentando Resource Manager e streaming na GPU'), `
        ${tag(14, 18, t('OFFLINE BUILD (CONDITIONING)', 'BUILD OFFLINE (CONDICIONAMENTO)'))}
        ${tag(264, 18, t('RUNTIME RESOURCE MANAGER (ASYNC)', 'RESOURCE MANAGER EM RUNTIME (ASSINCRONO)'), true)}
        ${box(14, 30, 102, 54, t('DCC Source', 'Fonte DCC'), 'PNG/OBJ/JSON')}
        ${arr(116, 57, 140, 57)}
        ${box(142, 30, 104, 54, t('Condition', 'Condicionar'), 'ASTC/Bin/Hash')}
        ${arr(246, 57, 270, 57, true)}
        ${box(272, 30, 104, 54, t('Async I/O', 'I/O Assinc.'), t('Priority queue', 'Fila prioridade'), true)}
        ${arr(376, 57, 400, 57, true)}
        ${box(402, 30, 126, 54, t('GUID Registry', 'Registry GUID'), t('1 copy + RefCount', '1 copia + RefCount'), true)}
        ${arr(528, 57, 552, 57, true)}
        ${box(554, 30, 114, 54, t('GPU Sliced', 'GPU Fatiado'), 'dispose(ref=0)')}
        ${lbox(14, 102, 654, 56, t('Golden Rules', 'Regras de Ouro'), [
          t('Free CPU ArrayBuffer after GPU upload  ·  Cancel stale AbortController fetches  ·  Enforce hard VRAM LRU ceiling', 'Liberar ArrayBuffer apos upload GPU · Cancelar fetches obsoletos · Impor teto rigido de VRAM por LRU'),
        ])}
      `);

    case 'loop-multiprocessamento':
      return wrap(185, t('Comparing unbalanced one-thread-per-subsystem against a work-stealing Job System', 'Comparacao entre uma thread por subsistema e um Job System com balanceamento'), `
        ${tag(14, 18, t('UNBALANCED · 1 Thread per Subsystem (fast cores sit idle)', 'DESBALANCEADO · 1 Thread por Subsistema (nucleos ociosos)'))}
        <rect x="14" y="26" width="380" height="22" rx="3" fill="var(--secondary)" stroke="var(--border)"/><text x="204" y="41" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--foreground)">Render Thread (14 ms bottleneck)</text>
        <rect x="14" y="52" width="110" height="22" rx="3" fill="var(--secondary)" stroke="var(--border)"/><text x="69" y="67" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--muted-foreground)">Physics 4ms</text>
        <rect x="128" y="52" width="266" height="22" rx="3" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/><text x="261" y="67" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--muted-foreground)">IDLE waiting on Render...</text>

        ${tag(14, 98, t('BALANCED · Work-Stealing Job System + Zero-Copy Transferables', 'BALANCEADO · Job System + Transferables Zero-Copy'), true)}
        ${['W1', 'W2', 'W3'].map((w, r) => {
          const jobs = [['ChunkA', 'Cull', 'Mesh1'], ['ChunkB', 'Decode', 'LOD'], ['Plants', 'Mesh2', 'Shadow']][r];
          return `<text x="14" y="${123 + r * 24}" font-size="11" font-family="var(--mono)" font-weight="700" fill="var(--link)">${w}</text>` +
            jobs.map((j, c) => `<rect x="${44 + c * 145}" y="${108 + r * 24}" width="140" height="20" rx="3" fill="var(--destaque)" stroke="var(--link)"/><text x="${114 + c * 145}" y="${122 + r * 24}" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--foreground)">${j}</text>`).join('');
        }).join('')}
        ${lbox(494, 104, 174, 72, t('Web / Mobile Note', 'Nota Web / Mobile'), [t('Pad 64B (false share)', 'Padding 64B'), t('1 lean worker on iOS', '1 worker leve no iOS')])}
      `);

    case 'entrada-hid':
      return wrap(170, t('HID pipeline from raw hardware signals through scaled radial dead zones and contexts to logical actions', 'Pipeline HID do sinal bruto passando por zona morta radial e contextos ate acoes logicas'), `
        ${box(12, 34, 128, 60, t('Raw Hardware', 'Hardware Bruto'), t('Keys / Touch / Pad', 'Teclas/Toque/Pad'))}
        ${arr(140, 64, 168, 64, true)}
        ${box(170, 34, 154, 60, t('Dead Zone & Filter', 'Zona Morta e Filtro'), t('Radial + exp(-k*dt)', 'Radial + exp(-k*dt)'), true)}
        ${arr(324, 64, 352, 64, true)}
        ${box(354, 34, 144, 60, t('Context Stack', 'Pilha de Contexto'), t('Menu / Walk / Orbit', 'Menu / Rua / Aereo'))}
        ${arr(498, 64, 526, 64, true)}
        ${box(528, 34, 140, 60, t('Logical Actions', 'Acoes Logicas'), t('Move / Pick / Jump', 'Mover / Tocar / Pular'), true)}
        ${tag(340, 134, t('Edge flags (down / wentDown / wentUp) buffered across fixed ticks so fast taps never drop', 'Bordas (down / wentDown / wentUp) salvas entre passos fixos para nao perder toques curtos'), false, 'middle')}
      `);

    case 'depuracao-profiling':
      return wrap(175, t('In-game observability architecture combining telemetry HUD, memory buckets and debug draw', 'Arquitetura de observabilidade unindo HUD de telemetria, baldes de memoria e desenho de debug'), `
        ${lbox(14, 20, 212, 134, t('Live Telemetry HUD (?perf=1)', 'HUD de Telemetria (?perf=1)'), [
          'FPS  60  | p95  12.4 ms',
          'CPU 4.1ms | GPU  7.8 ms',
          'Calls: 64 | Tris: 185k',
          'Slots: 42 / 96 active',
        ], true)}
        ${lbox(240, 20, 204, 134, t('VRAM & Heap Buckets', 'Baldes VRAM e Heap'), [
          'Textures   :  38 MB',
          'Geometry   :  24 MB',
          'Targets    :  18 MB',
          'JS Heap    :  62 MB',
        ])}
        ${lbox(458, 20, 208, 134, t('Visual Debug Channels', 'Canais Visuais de Debug'), [
          t('Wireframe AABBs & Frusta', 'AABBs e Frustum aramado'),
          t('Chunk streaming heatmap', 'Mapa de aneis de chunks'),
          t('Clay / Overdraw modes', 'Modos cinza / Overdraw'),
          t('0 runtime cost when off', '0 custo quando desligado'),
        ], true)}
      `);

    case 'motor-renderizacao':
      return wrap(200, t('End-to-end Application Stage and GPU Rasterization Pipeline with Early-Z and PBR', 'Pipeline completo do Estagio de Aplicacao ate a Rasterizacao na GPU com Early-Z e PBR'), `
        ${tag(14, 18, t('APPLICATION STAGE (CPU — CULLING & BATCHING)', 'ESTAGIO DE APLICACAO (CPU — CULLING E LOTE)'), true)}
        ${box(14, 26, 118, 46, t('Spatial Grid', 'Grade Espacial'), t('Frustum cull', 'Frustum cull'))}
        ${arr(132, 49, 152, 49, true)}
        ${box(154, 26, 126, 46, t('Occlusion', 'Oclusao'), t('PVS / Horizon', 'PVS / Horizonte'))}
        ${arr(280, 49, 300, 49, true)}
        ${box(302, 26, 146, 46, t('LOD + State Sort', 'LOD + Ordem'), t('Opaque front->back', 'Opacos frente->tras'), true)}
        ${arr(448, 49, 468, 49, true)}
        ${box(470, 26, 196, 46, t('Instancing / Multi-Draw', 'Instancing / Multi-Draw'), t('Minimize state switches', 'Menos trocas de estado'), true)}

        ${arr(568, 72, 568, 102, true)}

        ${tag(14, 98, t('GPU HARDWARE PIPELINE (REVERSED-Z + EARLY-Z + ASTC)', 'PIPELINE DA GPU (REVERSED-Z + EARLY-Z + ASTC)'), true)}
        ${box(14, 108, 118, 50, 'Vertex Shader', t('24-28B packed', '24-28B compacto'))}
        ${arr(132, 133, 152, 133, true)}
        ${box(154, 108, 122, 50, 'Early-Z / Hi-Z', t('Skip hidden px!', 'Pula px oculto!'), true)}
        ${arr(276, 133, 296, 133, true)}
        ${box(298, 108, 174, 50, 'Fragment (PBR/IBL)', t('ASTC tex + CSM shadows', 'ASTC + sombras CSM'))}
        ${arr(472, 133, 492, 133, true)}
        ${box(494, 108, 172, 50, 'HDR Post -> sRGB', 'TAA · Bloom · ACES', true)}
        ${tag(340, 184, t('Warning: alpha-test discard breaks Early-Z/HSR on mobile tile GPUs; warm up shaders upfront', 'Aviso: discard quebra Early-Z/HSR em GPUs mobile; pre-compile shaders antes do gameplay'), false, 'middle')}
      `);

    case 'sistema-animacao':
      return wrap(175, t('Skeletal animation pipeline from compressed clips through blend trees and IK to GPU skinning', 'Pipeline de animacao esqueletal de clipes comprimidos ate skinning na GPU'), `
        ${box(12, 30, 118, 54, t('48-bit Clips', 'Clipes 48-bit'), t('Smallest-3 quat', 'Quat menor-3'))}
        ${arr(130, 57, 152, 57, true)}
        ${box(154, 30, 134, 54, 'Blend Tree / ASM', t('LERP / Additive', 'LERP / Aditivo'), true)}
        ${arr(288, 57, 310, 57, true)}
        ${box(312, 30, 116, 54, 'Local SQT + IK', t('Foot locking', 'Pes no chao'))}
        ${arr(428, 57, 450, 57, true)}
        ${box(452, 30, 102, 54, 'Palette K_j', 'M_j · B_j^-1', true)}
        ${arr(554, 57, 576, 57, true)}
        ${box(578, 30, 90, 54, 'GPU Skin', 'LBS / DQS')}
        ${tag(340, 126, t('Throttle pose eval by distance (Animation LOD); use pure vertex shaders for wind & foliage', 'Reduza taxa de pose por distancia (LOD de animacao); use vertex shader puro para vento/folhas'), false, 'middle')}
      `);

    case 'colisao-fisica':
      return wrap(180, t('Four-stage collision and raycast funnel from Broadphase to Narrowphase', 'Funil de colisao e raycast em quatro estagios da Broadphase ate Narrowphase'), `
        ${box(12, 32, 150, 58, t('1. Broadphase', '1. Broadphase'), t('Grid / SAP / BVH', 'Grade / SAP / BVH'), true)}
        ${arr(162, 61, 184, 61, true)}
        ${box(186, 32, 138, 58, t('2. Bitmask', '2. Bitmask'), 'cat & mask != 0')}
        ${arr(324, 61, 346, 61, true)}
        ${box(348, 32, 140, 58, t('3. Midphase', '3. Midphase'), t('Local tri BVH', 'BVH local tris'))}
        ${arr(488, 61, 510, 61, true)}
        ${box(512, 32, 156, 58, t('4. Narrowphase', '4. Narrowphase'), 'Capsule / SAT / GJK', true)}
        ${lbox(12, 108, 656, 56, t('Dynamics & Stability', 'Dinamica e Estabilidade'), [
          t('Symplectic Euler / Verlet on fixed dt  ·  CCD sweeps stop tunneling  ·  Sleeping islands skip resting bodies', 'Symplectic Euler / Verlet em dt fixo · Sweeps CCD evitam tunel · Sleeping pula corpos em repouso'),
        ])}
      `);

    case 'sistema-audio':
      return wrap(175, t('3D audio engine architecture from virtual voices through submix buses to master limiter', 'Arquitetura de motor de audio 3D de vozes virtuais e submix buses ate o limitador master'), `
        ${box(12, 24, 146, 48, t('3D Sources', 'Fontes 3D'), t('HRTF · Occlusion', 'HRTF · Oclusao'))}
        ${box(12, 84, 146, 48, t('Voice Stealing', 'Roubo de Voz'), t('Virtual -> Physical', 'Virtual -> Fisica'), true)}
        ${arr(158, 48, 206, 68, true)}${arr(158, 108, 206, 88, true)}
        ${box(208, 20, 140, 34, 'SFX Bus', t('Pitch +/-4% var', 'Pitch +/-4%'))}
        ${box(208, 62, 140, 34, t('Ambience Bus', 'Bus Ambiente'), t('Reverb zones', 'Zonas reverb'))}
        ${box(208, 104, 140, 34, t('Dialog / Music', 'Dialogo / Musica'), t('Sidechain duck', 'Ducking auto'))}
        ${arr(348, 37, 404, 72, true)}${arr(348, 79, 404, 79, true)}${arr(348, 121, 404, 86, true)}
        ${box(406, 44, 134, 70, t('Master Mixer', 'Mixer Master'), t('Brickwall Limiter', 'Limitador'), true)}
        ${arr(540, 79, 570, 79, true)}
        ${box(572, 44, 96, 70, t('Output', 'Saida'), 'WebAudio')}
        ${tag(340, 160, t('Short clips decoded in RAM (0 ms latency) · Long tracks streamed · Unlock on user gesture', 'Clipes curtos na RAM (latencia 0 ms) · Faixas longas em stream · Desbloqueio por gesto'), false, 'middle')}
      `);

    case 'anatomia-mundo':
      return wrap(170, t('Decoupling authoring tool schemas from compact binary runtime world chunks', 'Desacoplando modelos de ferramenta dos chunks binarios compactos de runtime'), `
        ${lbox(14, 22, 210, 118, t('Tool / Authoring Model', 'Modelo de Autoria'), [
          t('Rich JSON / Geo / Editor', 'JSON rico / Geo / Editor'),
          t('Human-readable & diffable', 'Legivel e versionavel'),
          t('Measured + inferred flags', 'Flags medido + inferido'),
        ])}
        ${arr(224, 81, 266, 81, true)}
        ${box(268, 44, 140, 74, t('Conditioning', 'Condicionamento'), t('Strip cold meta + pack', 'Remove meta + empacota'), true)}
        ${arr(408, 81, 450, 81, true)}
        ${lbox(452, 22, 214, 118, t('Runtime World Chunks', 'World Chunks de Runtime'), [
          t('Compact binary sectors', 'Setores binarios enxutos'),
          t('Seeded by spatial ID', 'Semente por ID espacial'),
          t('Order-independent load', 'Independe da ordem'),
        ], true)}
      `);

    case 'gameplay-chunks':
      return wrap(195, t('Concentric world streaming rings and 32-bit generation-tagged Handle layout', 'Aneis concentricos de streaming de mundo e layout de Handle 32-bit com geracao'), `
        <!-- Concentric streaming rings -->
        <circle cx="150" cy="98" r="82" fill="var(--secondary)" stroke="var(--border)"/>
        <circle cx="150" cy="98" r="56" fill="var(--panel)" stroke="var(--border)"/>
        <circle cx="150" cy="98" r="30" fill="var(--destaque)" stroke="var(--link)" stroke-width="1.6"/>
        <text x="150" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--link)">NEAR</text>
        <text x="150" y="107" text-anchor="middle" font-size="8.5" font-family="var(--mono)" fill="var(--foreground)">&lt;=150m</text>
        <text x="150" y="54" text-anchor="middle" font-size="9" font-family="var(--mono)" fill="var(--muted-foreground)">MID (LOD)</text>
        <text x="150" y="29" text-anchor="middle" font-size="9" font-family="var(--mono)" fill="var(--muted-foreground)">FAR (HLOD / LSR)</text>

        ${lbox(264, 16, 404, 82, t('32-Bit Safe Handle (Solves Dangling Indices)', 'Handle Seguro 32-Bit (Elimina Indices Obsoletos)'), [
          '[ tableIndex : 16 bits ] | [ generation : 16 bits ]',
          t('O(1) lookup -> reject immediately if slot.gen != handle.gen', 'Busca O(1) -> rejeita na hora se slot.gen != handle.gen'),
        ], true)}
        ${lbox(264, 108, 404, 74, t('Predictive Streaming + Hysteresis', 'Streaming Preditivo + Histerese'), [
          t('Priority = dist - dot(dir, look) * velocityLookahead', 'Prioridade = dist - dot(dir, olhar) * velocidade'),
          t('Load at 150m, evict at 175m (prevents border thrashing)', 'Carrega a 150m, descarta a 175m (evita oscilacao)'),
        ])}
      `);

    case 'alem-do-motor':
      return wrap(175, t('Camera anti-clip pipeline and multiplayer client-side prediction with server reconciliation', 'Pipeline de camera sem clipping e predicao no cliente com reconciliacao do servidor'), `
        ${lbox(14, 20, 314, 134, t('Dedicated Camera Controller', 'Controlador Dedicado de Camera'), [
          t('Spring-damper smoothing (no sickness)', 'Suavizacao mola-amortecedor'),
          t('Sphere-cast whiskers (never clips wall)', 'Sphere-cast (nao atravessa parede)'),
          t('Mode FSM: Orbit <-> Street <-> Inspect', 'FSM: Aereo <-> Rua <-> Inspecao'),
          t('UI framing offset + LOD hysteresis', 'Recuo de UI + histerese de LOD'),
        ], true)}
        ${lbox(346, 20, 322, 134, t('Multiplayer State Sync', 'Sincronizacao Multiplayer'), [
          t('Client-Side Prediction (0ms local feel)', 'Predicao local (resposta 0ms)'),
          t('Server Reconciliation (replay inputs)', 'Reconciliacao (reexecuta comandos)'),
          t('Entity Interpolation (smooth remotes)', 'Interpolacao de entidades remotas'),
          t('Delta-compressed snapshot bitpacks', 'Snapshots compactados por delta'),
        ])}
      `);

    // ── 8 DEEP-DIVE SPECIALTY SKILL DIAGRAMS (GEA 100-PAGE CHAPTERS) ──
    case 'large-world-floating-origin':
      return wrap(175, t('Floating origin camera-relative Float64-to-Float32 transform and 64-bit integer game clock', 'Origem flutuante Float64 para Float32 relativo a camera e relogio inteiro de 64 bits'), `
        ${lbox(14, 18, 204, 92, t('Authoritative World (64-bit)', 'Mundo Autoritativo (64-bit)'), [
          'obj = (52400.125, 2.0, 81900.5)',
          'cam = (52395.000, 2.0, 81896.0)',
          t('Zero 10km precision loss', 'Zero perda a 10 km'),
        ])}
        ${arr(218, 64, 246, 64, true)}
        ${box(248, 30, 168, 68, t('Subtract on CPU', 'Subtrai na CPU'), 'float32(obj - cam)', true)}
        ${arr(416, 64, 444, 64, true)}
        ${lbox(446, 18, 220, 92, t('GPU Shader Space (near 0)', 'Espaco GPU (perto de 0)'), [
          'rel = (+5.125, 0.0, +4.500)',
          t('Full 23-bit Float32 accuracy', 'Precisao total de 23 bits'),
          t('0 vertex / shadow wobble', '0 tremor em vertice/sombra'),
        ], true)}
        ${lbox(14, 122, 652, 42, t('Clock Safety (GEA 7.5.4.4): store int64 hardware ticks -> convert ONLY small frame dt to float32 (0 drift after hours!)', 'Relogio Seguro (GEA 7.5.4.4): guarde ticks int64 -> converta SO o pequeno dt para float32 (0 drift apos horas!)'), [])}
      `);

    case 'occlusion-visibility-culling':
      return wrap(185, t('Layered visibility funnel from frustum and occlusion culling to 64-bit state and depth sort keys', 'Funil de visibilidade do frustum e oclusao ate chaves de ordenacao de 64 bits'), `
        ${box(14, 20, 134, 58, t('1. Spatial Grid', '1. Grade Espacial'), t('Frustum culls cells', 'Frustum corta celulas'))}
        ${arr(148, 49, 174, 49, true)}
        ${box(176, 20, 150, 58, t('2. Occlusion Cull', '2. Oclusao'), t('Portals/PVS/Hi-Z', 'Portais/PVS/Hi-Z'), true)}
        ${arr(326, 49, 352, 49, true)}
        ${box(354, 20, 154, 58, t('3. 64-bit Sort Key', '3. Chave 64-bit'), t('State + Front->Back', 'Estado + Frente->Tras'), true)}
        ${arr(508, 49, 534, 49, true)}
        ${box(536, 20, 130, 58, t('4. GPU Early-Z', '4. GPU Early-Z'), t('Skips hidden pixels', 'Pula pixels ocultos'))}
        ${lbox(14, 98, 652, 72, t('Packed 64-Bit Draw Sort Key (1 integer sort minimizes shader switches + maximizes Early-Z)', 'Chave de Ordenacao 64-Bit (1 sort minimiza trocas de shader e maximiza Early-Z)'), [
          'Opaque:      [ Pass:4 | 0:2 | Shader:12 | Material:16 | Depth Front->Back:30 ]',
          'Transparent: [ Pass:4 | 1:2 | Depth Back->Front:30    | Shader:12 | Mat:16 ]',
        ])}
      `);

    case 'pbr-linear-shadows-lighting':
      return wrap(185, t('Linear PBR color space pipeline with TBN normals, texel-snapped CSM shadows and single ACES sRGB encode', 'Pipeline PBR linear com normais TBN, sombras CSM com texel snap e codificacao sRGB unica'), `
        ${lbox(14, 18, 178, 62, t('Albedo / Emissive', 'Albedo / Emissivo'), ['sRGB -> decode Linear'])}
        ${lbox(14, 92, 178, 62, t('Normal / Rough / AO', 'Normal / Rough / AO'), [t('RAW Linear (0 gamma!)', 'Linear PURO (0 gamma!)')], true)}
        ${arr(192, 49, 232, 72, true)}${arr(192, 123, 232, 100, true)}
        ${lbox(234, 24, 236, 124, t('HDR Linear Shading', 'Iluminacao Linear HDR'), [
          'Cook-Torrance (GGX/Smith)',
          'IBL Irradiance + Specular',
          'TBN Tangent Normal Map',
          'CSM + Texel Snap (0 swim)',
          'Slope + Normal Bias',
        ], true)}
        ${arr(470, 86, 502, 86, true)}
        ${lbox(504, 34, 162, 104, t('Final Output (1x)', 'Saida Final (1x)'), [
          'ACES Filmic Tone Map',
          'Linear -> sRGB encode',
          t('Crisp midtones', 'Meios-tons fieis'),
        ])}
        ${tag(340, 172, t('Never gamma-decode Normal/Roughness maps · Snap CSM frustum to whole texels', 'Nunca aplique gamma em Normal/Roughness · Alinhe CSM a texels inteiros'), false, 'middle')}
      `);

    case 'animation-blend-trees-ik':
      return wrap(185, t('Character animation blend tree with normalized phase sync, masked and additive layers, root motion and 2-bone IK', 'Blend tree com sincronizacao de fase, camadas mascaradas e aditivas, root motion e IK de 2 ossos'), `
        ${lbox(14, 16, 178, 72, t('Locomotion Blend Space', 'Blend Space Locomocao'), [t('Walk/Run phase u [0..1]', 'Fase u [0..1] sincron.'), t('2D Delaunay triangles', 'Triangulos Delaunay 2D')], true)}
        ${lbox(14, 98, 178, 72, t('Masked + Additive', 'Parcial + Aditivo'), [t('Upper body mask', 'Mascara no tronco'), 'Add: D = S * R^-1'])}
        ${arr(192, 52, 234, 78, true)}${arr(192, 134, 234, 108, true)}
        ${box(236, 54, 134, 74, t('Transition Matrix', 'Matriz Transicao'), t('Smooth / Frozen fade', 'Fade suave / fixo'), true)}
        ${arr(370, 91, 398, 91, true)}
        ${box(400, 54, 126, 74, 'Root Motion', t('Delta -> Capsule', 'Delta -> Capsula'))}
        ${arr(526, 91, 552, 91, true)}
        ${box(554, 54, 112, 74, '2-Bone IK', t('Foot & hand lock', 'Trava pes e maos'), true)}
      `);

    case 'rigid-body-integrators-constraints':
      return wrap(180, t('Rigid body physics step: Symplectic Euler, world inertia tensor, PGS constraint solver and edge welding', 'Passo de fisica: Symplectic Euler, tensor de inercia mundial, solver PGS e edge welding'), `
        ${lbox(14, 18, 200, 96, t('1. Symplectic Euler (Fixed dt)', '1. Symplectic Euler (dt Fixo)'), [
          'v += (F / m) * dt',
          'I_w = R * I_body * R^T',
          'p += v * dt  (v first!)',
        ], true)}
        ${arr(214, 66, 242, 66, true)}
        ${lbox(244, 18, 212, 96, t('2. PGS Solver & Welding', '2. Solver PGS e Welding'), [
          t('Sequential Impulse + friction', 'Impulso sequencial + atrito'),
          t('Baumgarte penetration fix', 'Estabilizacao Baumgarte'),
          t('Edge Welding (0 floor snags)', 'Edge Welding (0 enroscos)'),
        ], true)}
        ${arr(456, 66, 484, 66, true)}
        ${lbox(486, 18, 180, 96, t('3. Islands & Character', '3. Ilhas e Personagem'), [
          t('Sleep resting islands (0 CPU)', 'Sleep em repouso (0 CPU)'),
          t('Player = Kinematic Capsule', 'Jogador = Capsula Cinem.'),
          t('Collide-and-slide sweeps', 'Sweeps collide-and-slide'),
        ])}
        ${tag(340, 146, t('Never use Explicit Euler (adds phantom energy) or raw dynamic rigid bodies for walking players', 'Nunca use Explicit Euler (explode molas) nem corpo rigido puro para caminhada do jogador'), false, 'middle')}
      `);

    case 'acoustic-portals-dialog-music':
      return wrap(185, t('Environmental acoustics with obstruction, occlusion, sound portals, dialog priority and interactive music', 'Acustica ambiental com obstrucao, oclusao, portais sonoros, prioridade de dialogo e musica interativa'), `
        ${lbox(14, 18, 216, 148, t('Acoustic Propagation', 'Propagacao Acustica'), [
          t('Obstruction: Dry LPF only', 'Obstrucao: so LPF no Dry'),
          t('Occlusion: Dry + Wet LPF', 'Oclusao: LPF em Dry + Wet'),
          t('Sound Portals: doorway path', 'Portais: som pela porta'),
          t('Pan: Constant-Power (-3dB)', 'Pan: Potencia Const. (-3dB)'),
          t('Mix Snapshots (150-500ms)', 'Mix Snapshots suaves'),
        ], true)}
        ${arr(230, 92, 258, 92, true)}
        ${lbox(260, 18, 198, 148, t('Dialog Director', 'Diretor de Dialogo'), [
          t('1 line/speaker (exclusive)', 'Exclusividade por ator'),
          t('Story > Combat Bark', 'Historia > Bark combate'),
          t('Cooldown deduplication', 'Cooldown anti-repeticao'),
          t('Auto-ducks Music bus', 'Ducking automatico'),
        ])}
        ${arr(458, 92, 486, 92)}
        ${lbox(488, 18, 178, 148, t('Interactive Music', 'Musica Interativa'), [
          t('Vertical: fade stems', 'Vertical: liga camadas'),
          t('  drums / brass / choir', '  bateria / metais / coro'),
          t('Horizontal: bar-synced', 'Horizontal: no compasso'),
          t('  zero abrupt cuts', '  sem cortes bruscos'),
        ], true)}
      `);

    case 'save-games-phased-updates':
      return wrap(185, t('Bucketed phased updates preventing one-frame lag and versioned atomic save game format', 'Updates em baldes eliminando lag de 1 quadro e formato atomico de save versionado'), `
        ${tag(14, 18, t('PHASED & BUCKETED UPDATES (ZERO 1-FRAME LAG)', 'UPDATES EM FASES E BALDES (ZERO LAG DE 1 QUADRO)'), true)}
        ${box(14, 28, 148, 54, t('Bucket 0: Parents', 'Balde 0: Pais'), t('Vehicles / Platforms', 'Veiculos / Plataformas'))}
        ${arr(162, 55, 190, 55, true)}
        ${box(192, 28, 160, 54, t('Bucket 1: Riders', 'Balde 1: Anexos'), t('Players / Weapons', 'Jogadores / Armas'), true)}
        ${arr(352, 55, 380, 55, true)}
        ${box(382, 28, 138, 54, t('Bucket 2: Camera', 'Balde 2: Camera'), t('Reads fresh pose', 'Le pose atual'), true)}
        ${arr(520, 55, 548, 55, true)}
        ${box(550, 28, 116, 54, t('Render', 'Render'), t('0 lag jitter', '0 tremor'))}
        ${lbox(14, 100, 652, 72, t('Patch-Proof Save Architecture (GEA 15.4.5): Checkpoints vs. Save Anywhere', 'Arquitetura de Save Anti-Patch (GEA 15.4.5): Checkpoints vs. Save Anywhere'), [
          t('Header: { magic, schemaVersion, crc32 } -> Migrations (v1 -> v2 -> v3) -> Atomic Temp+Rename', 'Cabecalho: { magic, schemaVersion, crc32 } -> Migracoes (v1 -> v2 -> v3) -> Escrita Atomica'),
          t('Never save raw array indices or pointers — remap persistent GUIDs / Generation Handles on load', 'Jamais salve indices crus ou ponteiros — remapeie GUIDs persistentes / Handles ao carregar'),
        ])}
      `);

    case 'multiplayer-prediction-lag-comp':
      return wrap(185, t('Client-side prediction, server reconciliation, entity interpolation and server hitbox rewind lag compensation', 'Predicao no cliente, reconciliacao do servidor, interpolacao de entidades e lag compensation'), `
        ${lbox(14, 18, 206, 104, t('Local Client (0 ms feel)', 'Cliente Local (0 ms)'), [
          'Input(seq=42) -> Predict',
          t('Buffer pending commands', 'Guarda fila pendente'),
          t('On Ack(39): snap + replay', 'No Ack(39): reexecuta'),
          '  seq 40, 41, 42',
        ], true)}
        ${arr(220, 54, 254, 54, true)}
        ${arr(254, 86, 220, 86, true)}
        ${lbox(256, 18, 200, 104, t('Authoritative Server', 'Servidor Autoritativo'), [
          t('Validates Commands', 'Valida comandos'),
          t('250ms hitbox ring buffer', 'Ring de hitboxes 250ms'),
          t('Lag Comp: rewind shots', 'Lag Comp: rebobina tiro'),
          t('Delta bitpack snapshots', 'Snapshots delta em bits'),
        ], true)}
        ${arr(456, 70, 488, 70, true)}
        ${lbox(490, 18, 176, 104, t('Remote Entities', 'Entidades Remotas'), [
          t('Snapshot buffer', 'Buffer de snapshots'),
          t('Render at (now - 100ms)', 'Render em (agora - 100ms)'),
          t('Smooth interpolation', 'Interpolacao suave'),
          t('0 jittery extrapolation', '0 extrapolacao tremida'),
        ])}
        ${tag(340, 154, t('Action/FPS -> Authoritative Client-Server  ·  1,000+ Unit RTS -> Deterministic Lockstep Commands', 'Acao/FPS -> Client-Server Autoritativo · RTS 1.000+ unidades -> Lockstep Deterministico'), false, 'middle')}
      `);

    // ── 16 BESPOKE SVGS FOR UX/UI, GAME DESIGN THEORY & NARRATIVE BOOKS ──
    case 'game-ux-psychology-gestalt':
      return wrap(185, t('UX cognitive laws and Gestalt visual grouping for game HUDs and menus', 'Leis cognitivas de UX e agrupamento Gestalt para HUDs e menus de jogos'), `
        ${lbox(14, 18, 316, 148, t('Behavioral Laws (Brewer Ch. 4)', 'Leis Cognitivas (Brewer Cap. 4)'), [
          t('Hick: cap radial slices <= 4-8', 'Hick: limite menus radiais <= 4-8'),
          t('Fitts: >= 44px thumb hit targets', 'Fitts: alvos >= 44px no polegar'),
          t('Miller: <= 5-7 chunks in memory', 'Miller: <= 5-7 blocos em memoria'),
          t('Doherty: feedback < 100-400 ms', 'Doherty: resposta < 100-400 ms'),
          t('Jakob + Von Restorff: 1 CTA focus', 'Jakob + Von Restorff: 1 CTA claro'),
        ], true)}
        ${arr(330, 92, 356, 92, true)}
        ${lbox(358, 18, 308, 148, t('Gestalt HUD Grouping', 'Agrupamento Gestalt no HUD'), [
          t('Proximity: space beats heavy boxes', 'Proximidade: espaco > bordas'),
          t('Similarity: shared shape = same role', 'Similaridade: forma = funcao'),
          t('Figure-Ground: scrim over 3D scene', 'Figura-Fundo: scrim sobre 3D'),
          t('Progressive Disclosure: ramp slow', 'Divulgacao Progressiva gradual'),
          t('Recognition > hotkey recall', 'Reconhecimento > decorar teclas'),
        ])}
      `);

    case 'game-ui-diegetic-hud-layout':
      return wrap(195, t('4-quadrant game UI representation matrix and useful field of view', 'Matriz 4 quadrantes de representacao de UI em jogos e UFOV'), `
        ${tag(222, 16, t('NOT IN 3D SPACE', 'FORA DO 3D'), false, 'middle')}
        ${tag(504, 16, t('IN 3D WORLD SPACE', 'NO ESPACO 3D'), true, 'middle')}
        ${tag(14, 64, t('OUTSIDE', 'FORA DA'))}${tag(14, 78, t('FICTION', 'FICCAO'))}
        ${tag(14, 134, t('INSIDE', 'NA'), true)}${tag(14, 148, t('FICTION', 'FICCAO'), true)}
        ${box(94, 26, 256, 62, t('Non-Diegetic (2D HUD)', 'Nao-Diegetica (HUD 2D)'), t('HP bar, minimap, fast read', 'Barra HP, minimapa, leitura rapida'))}
        ${box(366, 26, 298, 62, t('Spatial (3D Overlay)', 'Espacial (Overlay 3D)'), t('Floating damage, floor guides, UFOV', 'Dano flutuante, setas, foco UFOV'), true)}
        ${box(94, 100, 256, 62, t('Meta (Screen Fiction)', 'Meta (Ficcao na Tela)'), t('Blood/frost on lens, visceral cue', 'Sangue/gelo na lente, sinal visceral'))}
        ${box(366, 100, 298, 62, t('Diegetic (In-World UI)', 'Diegetica (UI no Mundo)'), t('Dead Space RIG, Pip-Boy, car dash', 'Dead Space RIG, Pip-Boy, painel'), true)}
        ${tag(340, 184, t('Keep critical alerts inside Combat UFOV · Gamepad Focus Stack must never strand focus', 'Mantenha alertas criticos no UFOV · Focus Stack de controle nunca perde o foco'), false, 'middle')}
      `);

    case 'game-ui-accessibility-contrast':
      return wrap(180, t('Four pillars of accessible game UI: visual CVD, auditory, motor and cognitive', 'Quatro pilares de acessibilidade em UI de jogos: visual CVD, auditivo, motor e cognitivo'), `
        ${lbox(14, 18, 154, 132, t('1 · Visual / CVD', '1 · Visual / CVD'), [t('Contrast >= 4.5:1', 'Contraste >= 4.5:1'), t('Shape + Icon', 'Forma + Icone'), t('Never color only', 'Nunca so cor'), t('+40% loc buffer', '+40% buffer loc')], true)}
        ${lbox(180, 18, 154, 132, t('2 · Auditory', '2 · Auditivo'), [t('Speaker tags', 'Nome do falante'), t('Scalable subs', 'Legenda escalavel'), t('Visual SFX cues', 'Pista visual SFX'), t('Mono option', 'Opcao mono')])}
        ${lbox(346, 18, 154, 132, t('3 · Motor', '3 · Motor'), [t('Full remapping', 'Remapeamento'), t('Hold -> Toggle', 'Segurar -> Toggle'), t('QTE / aim assist', 'Assist QTE/mira'), t('>= 44px targets', 'Alvos >= 44px')], true)}
        ${lbox(512, 18, 154, 132, t('4 · Cognitive', '4 · Cognitivo'), [t('Reduced motion', 'Menos movimento'), t('Objective log', 'Lembrete meta'), t('Pacing / pause', 'Pausa flexivel'), t('Granular diff.', 'Dific. granular')])}
        ${tag(340, 168, t('Accessibility Is for Everyone (Brewer Ch. 5 & 7) — bake in on day 1, never patch last', 'Acessibilidade e para Todos (Brewer Caps. 5 e 7) — desde o dia 1, nunca no fim'), false, 'middle')}
      `);

    case 'game-ux-wireframing-playtesting':
      return wrap(170, t('Game UX iteration pipeline from user flows and greybox wireframes to unbiased playtesting', 'Ciclo de UX de jogos de user flows e wireframes cinza ate playtesting sem vies'), `
        ${box(14, 24, 118, 56, t('1. Research', '1. Pesquisa'), t('Goal & platform', 'Meta e plataf.'))}
        ${arr(132, 52, 154, 52, true)}
        ${box(156, 24, 118, 56, t('2. User Flow', '2. User Flow'), t('Fewest presses', 'Minimo cliques'))}
        ${arr(274, 52, 296, 52, true)}
        ${box(298, 24, 132, 56, t('3. Greybox UI', '3. Wireframe'), t('All 6 edge states', '6 estados borda'), true)}
        ${arr(430, 52, 452, 52, true)}
        ${box(454, 24, 118, 56, t('4. Playtest', '4. Playtest'), t('Observe silently', 'Observar calado'), true)}
        ${arr(572, 52, 594, 52, true)}
        ${box(596, 24, 72, 56, t('5. Art', '5. Arte'), t('Polish', 'Polir'))}
        <path d="M 513 80 L 513 122 L 215 122 L 215 86" fill="none" stroke="var(--link)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <polygon points="215,80 211,87 219,87" fill="var(--link)"/>
        ${tag(340, 148, t('Kill accidental UX friction · Protect intentional challenge friction', 'Corte friccao acidental de UX · Proteja a friccao intencional do desafio'), false, 'middle')}
      `);

    case 'game-systems-taxonomy-elegance':
      return wrap(195, t('Burgun concentric taxonomy of interactive systems and the Elegance ratio', 'Taxonomia concentrica de sistemas interativos de Burgun e a formula da Elegancia'), `
        <rect x="14" y="14" width="320" height="166" rx="8" fill="var(--secondary)" stroke="var(--border)"/>
        ${tag(26, 32, t('1. INTERACTIVE SYSTEMS (Toys / Sandboxes)', '1. SISTEMAS INTERATIVOS (Brinquedos)'))}
        <rect x="28" y="42" width="292" height="128" rx="7" fill="var(--panel)" stroke="var(--border)"/>
        ${tag(40, 60, t('2. PUZZLES (Fixed Optimal Answer)', '2. PUZZLES (Solucao Otima Fixa)'))}
        <rect x="42" y="70" width="264" height="90" rx="6" fill="var(--secondary)" stroke="var(--border)"/>
        ${tag(54, 88, t('3. CONTESTS (Measured Execution)', '3. CONTESTS (Execucao Medida)'))}
        <rect x="56" y="98" width="236" height="52" rx="5" fill="var(--destaque)" stroke="var(--link)" stroke-width="1.6"/>
        <text x="174" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="var(--link)">4. STRATEGY GAMES</text>
        <text x="174" y="137" text-anchor="middle" font-size="10.5" fill="var(--foreground)">${t('Ambiguous Decisions', 'Decisoes Ambiguas')}</text>
        ${lbox(352, 20, 314, 72, t('Elegance Ratio (Burgun Ch. 2)', 'Formula da Elegancia (Burgun Cap. 2)'), [
          t('Elegance = Emergent Depth / Rules', 'Elegancia = Profundidade / Regras'),
          t('1 Core Mechanism -> cut all bloat', '1 Mecanismo Central -> corte excesso'),
        ], true)}
        ${lbox(352, 104, 314, 72, t('Death of Tetris Warning', 'Alerta: A Morte do Tetris'), [
          t('6 Next-Boxes + Hold Box kill risk', '6 Proximas + Hold Box matam o risco'),
          t('Keep uncertainty inside core choices', 'Preserve incerteza no dilema central'),
        ])}
      `);

    case 'meaningful-decisions-randomness':
      return wrap(180, t('Input randomness before decisions versus output randomness after decisions and matchup scaling', 'Aleatoriedade de entrada antes da decisao vs. de saida depois e escala de matchups'), `
        ${lbox(14, 18, 652, 54, t('INPUT RANDOMNESS (Healthy): [Procedural Situation] -> [Player Decides] -> [Reliable Execution]', 'INPUT RANDOMNESS (Saudavel): [Situacao Nova] -> [Jogador Decide] -> [Resultado Fiel]'), [
          t('Creates fresh single-player dilemmas (Tetris piece, roguelike floor, card draw)', 'Cria dilemas ineditos em single-player (peca do Tetris, mapa roguelike, compra de carta)'),
        ], true)}
        ${lbox(14, 82, 376, 80, t('OUTPUT RANDOMNESS (Risky)', 'OUTPUT RANDOMNESS (Arriscada)'), [
          t('[Smart Plan] -> [Random Whiff/Crit]', '[Bom Plano] -> [Falha Aleatoria]'),
          t('Can punish optimal play -> keep tight!', 'Pune boas jogadas -> mantenha estreita!'),
        ])}
        ${lbox(404, 82, 262, 80, t('Asymmetry Balance Cost', 'Custo da Assimetria'), [
          'Matchups = N * (N + 1) / 2',
          t('10 = 55 · 30 = 465 matchups!', '10 = 55 · 30 = 465 matchups!'),
        ])}
      `);

    case 'invisible-onboarding-teaching':
      return wrap(170, t('Four-beat invisible onboarding loop teaching mechanics through safe play instead of text walls', 'Ciclo de 4 tempos de ensino invisivel substituindo paredes de texto de tutorial'), `
        ${box(14, 24, 146, 62, t('1. Safe Sandbox', '1. Espaco Seguro'), t('Zero death, 1 verb', 'Zero morte, 1 verbo'), true)}
        ${arr(160, 55, 186, 55, true)}
        ${box(188, 24, 146, 62, t('2. Mild Stakes', '2. Risco Leve'), t('Practice timing', 'Praticar ritmo'))}
        ${arr(334, 55, 360, 55, true)}
        ${box(362, 24, 146, 62, t('3. Twist / Combine', '3. Combinar'), t('Mix w/ prior verb', 'Unir c/ anterior'), true)}
        ${arr(508, 55, 534, 55, true)}
        ${box(536, 24, 130, 62, t('4. Mastery Test', '4. Teste Real'), t('No popup text', 'Sem popups'))}
        ${lbox(14, 104, 652, 50, t('Audit Checklist: Cut false choices · Cut grinding · Add 3D contact shadow under jumping characters', 'Auditoria: Corte falsas escolhas · Corte grinding · Sombra de contato vertical em saltos 3D'), [])}
      `);

    case 'narrative-design-pillars-bible':
      return wrap(195, t('The Worldbuilding Iceberg showing 10 percent visible player tip and 90 percent submerged Story Bible', 'Iceberg de Worldbuilding mostrando 10 por cento visivel ao jogador e 90 por cento na Story Bible'), `
        <rect x="16" y="76" width="328" height="106" rx="8" fill="#2dd4bf" fill-opacity=".09"/>
        <line x1="16" y1="76" x2="344" y2="76" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="7 4" class="anim-flow"/>
        <g class="anim-float-slow">
          <polygon points="180,14 260,76 100,76" fill="#2dd4bf" fill-opacity=".30" stroke="#2dd4bf" stroke-width="1.8"/>
          <polygon points="100,76 260,76 298,174 62,174" fill="#2dd4bf" fill-opacity=".13" stroke="var(--border-hi,var(--border))" stroke-width="1.3"/>
          <text x="180" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#2dd4bf">10% IN-GAME</text>
          <text x="180" y="116" text-anchor="middle" font-size="11.5" font-weight="650" fill="var(--foreground)">90% STORY BIBLE</text>
          <text x="180" y="136" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--muted-foreground)">${t('Economy · Laws · History', 'Economia · Leis · Historia')}</text>
          <text x="180" y="152" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--muted-foreground)">${t('Never infodump!', 'Nunca despeje em texto!')}</text>
        </g>
        <circle cx="88" cy="112" r="2.8" fill="#2dd4bf" class="anim-pulse"/>
        <circle cx="272" cy="128" r="2.8" fill="#f472b6" class="anim-pulse-delay"/>
        <circle cx="110" cy="160" r="2.4" fill="#38bdf8" class="anim-pulse"/>
        ${lbox(360, 18, 306, 160, t('Play, Do Not Tell (Heussner & Dansky)', 'Jogue, Nao Conte (Heussner e Dansky)'), [
          t('1. High Concept = Core Play Verb', '1. High Concept = Verbo Jogavel'),
          t('2. Triad: Immersion, Reward, ID', '2. Triade: Imersao, Recomp., ID'),
          t('3. Score/XP === Story Theme', '3. XP / Loot === Tema da Historia'),
          t('4. Lean 1-2p Team Docs', '4. Docs curtos de 1-2 paginas'),
        ], true)}
      `);

    case 'nonlinear-story-structures':
      return wrap(200, t('Comparison of Pure Branching Tree, Foldback diamond and Golden Path plus Storylets', 'Comparativo de Arvore Pura, Foldback diamante e Golden Path com Storylets'), `
        <g class="svg-node" style="--d:0ms">
          <rect x="14" y="14" width="206" height="172" rx="7" fill="var(--secondary)" stroke="var(--border-hi,var(--border))"/>
          <text x="26" y="34" font-size="11.5" font-weight="650" fill="#f87171">${t('Pure Tree (2^N Trap)', 'Arvore Pura (Armadilha)')}</text>
          <path d="M117 52 L82 84 M117 52 L152 84 M82 84 L58 118 M82 84 L102 118 M152 84 L132 118 M152 84 L176 118" stroke="#f87171" stroke-opacity=".75" stroke-width="1.6"/>
          <circle cx="117" cy="52" r="5" fill="#f87171"/>
          <circle cx="82" cy="84" r="4.5" fill="var(--panel)" stroke="#f87171" stroke-width="1.5"/>
          <circle cx="152" cy="84" r="4.5" fill="var(--panel)" stroke="#f87171" stroke-width="1.5"/>
          <circle cx="58" cy="118" r="4" fill="#f87171" opacity=".7"/><circle cx="102" cy="118" r="4" fill="#f87171" opacity=".7"/>
          <circle cx="132" cy="118" r="4" fill="#f87171" opacity=".7"/><circle cx="176" cy="118" r="4" fill="#f87171" opacity=".7"/>
          <text x="117" y="150" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">${t('10 picks = 1,024 ends!', '10 escolhas = 1.024 fins!')}</text>
          <text x="117" y="168" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="#f87171">${t('90% unseen waste', '90% conteudo oculto')}</text>
        </g>
        <g class="svg-node hi" style="--d:70ms">
          <rect x="236" y="14" width="208" height="172" rx="7" fill="var(--destaque)" stroke="var(--link)" stroke-width="1.6"/>
          <rect x="238" y="15.5" width="204" height="2.8" rx="1.4" fill="var(--link)" opacity=".85"/>
          <text x="248" y="34" font-size="11.5" font-weight="650" fill="var(--link)">${t('Foldback / Diamond (Best)', 'Foldback / Diamante')}</text>
          <path d="M340 50 C300 66 290 88 296 102 C302 116 322 124 340 132" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4" class="anim-flow"/>
          <path d="M340 50 C380 66 390 88 384 102 C378 116 358 124 340 132" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 4" class="anim-flow"/>
          <circle cx="340" cy="50" r="6" fill="#60a5fa" class="anim-pulse"/>
          <circle cx="296" cy="96" r="6" fill="var(--panel)" stroke="#60a5fa" stroke-width="1.8"/>
          <circle cx="384" cy="96" r="6" fill="var(--panel)" stroke="#34d399" stroke-width="1.8"/>
          <polygon points="340,124 349,133 340,142 331,133" fill="#fbbf24" class="anim-pulse-delay"/>
          <text x="340" y="162" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--foreground)">${t('Flags shape callback!', 'Flags mudam o retorno!')}</text>
          <text x="340" y="176" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="#34d399">${t('High agency · Linear O(N)', 'Alta agencia · O(N)')}</text>
        </g>
        <g class="svg-node hi" style="--d:140ms">
          <rect x="460" y="14" width="206" height="172" rx="7" fill="var(--destaque)" stroke="var(--link)" stroke-width="1.5"/>
          <rect x="462" y="15.5" width="202" height="2.8" rx="1.4" fill="var(--link)" opacity=".85"/>
          <text x="472" y="34" font-size="11.5" font-weight="650" fill="var(--link)">${t('Golden Path + Storylets', 'Golden Path + Storylets')}</text>
          <line x1="484" y1="92" x2="642" y2="92" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="7 4" class="anim-flow"/>
          <circle cx="496" cy="92" r="5" fill="#fbbf24"/>
          <circle cx="562" cy="92" r="5.5" fill="#fbbf24" class="anim-pulse"/>
          <circle cx="630" cy="92" r="6" fill="#34d399"/>
          <line x1="528" y1="92" x2="528" y2="62" stroke="#a78bfa" stroke-width="1.4"/>
          <rect x="506" y="48" width="44" height="16" rx="4" fill="var(--panel)" stroke="#a78bfa"/>
          <line x1="594" y1="92" x2="594" y2="122" stroke="#38bdf8" stroke-width="1.4"/>
          <rect x="572" y="122" width="44" height="16" rx="4" fill="var(--panel)" stroke="#38bdf8"/>
          <text x="563" y="160" text-anchor="middle" font-size="10.5" font-family="var(--mono)" fill="var(--foreground)">${t('Clear spine + side nodes', 'Espinha + nos laterais')}</text>
          <text x="563" y="176" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="#fbbf24">${t('Sightlines = Breadcrumbs', 'Visadas = Migalhas')}</text>
        </g>
      `);

    case 'interactive-dialogue-trees-barks':
      return wrap(180, t('Hub-and-Spoke interactive dialogue topology paired with ambient combat bark rules', 'Topologia Hub-and-Spoke de dialogo interativo junto a regras de barks ambientes'), `
        ${box(14, 62, 110, 48, t('Opening', 'Abertura'), t('10-20 words', '10-20 palavras'))}
        ${arr(124, 86, 156, 86, true)}
        ${box(158, 56, 130, 60, t('CENTRAL HUB', 'HUB CENTRAL'), t('Safe loop node', 'No central seguro'), true)}
        ${arr(288, 70, 344, 40)}${arr(288, 86, 344, 86)}${arr(288, 102, 344, 132, true)}
        ${box(346, 20, 150, 36, t('Lore Spoke A', 'Pergunta A'), t('Returns to Hub', 'Volta ao Hub'))}
        ${box(346, 68, 150, 36, t('Clue Spoke B', 'Pista B'), t('Returns to Hub', 'Volta ao Hub'))}
        ${box(346, 116, 150, 38, t('Commit / Exit', 'Decidir / Sair'), t('Sets flag + Next', 'Flag + Avanca'), true)}
        ${lbox(512, 20, 154, 134, t('Bark Rules', 'Regras Barks'), [
          t('3-8 words max', '3-8 palavras'),
          t('3-5 variants', '3-5 variantes'),
          t('Honest labels', 'Rotulo fiel'),
          t('Read aloud!', 'Leia alto!'),
        ])}
      `);

    case 'dialogue-engines-interchangeable':
      return wrap(180, t('Criteria-scoring event-driven dialogue engine pipeline with specificity, exclusivity and TTL expiry', 'Motor de dialogo por criterios com especificidade, exclusividade de ator e TTL'), `
        ${lbox(14, 22, 160, 120, t('1. Game Event', '1. Evento Jogo'), ['event: combat_hit', 'weather: rain', 'hpPct: 28', 'enemy: boss'])}
        ${arr(174, 82, 202, 82, true)}
        ${lbox(204, 22, 220, 120, t('2. Criteria Scorer', '2. Pontuador Regras'), [
          t('Match world facts -> score', 'Conta fatos -> pontuacao'),
          t('Most specific rule wins!', 'Mais especifica vence!'),
          t('Skip lines on cooldown', 'Pula linhas em cooldown'),
          t('Drop stale (>1.5s TTL)', 'Descarta > 1.5s TTL'),
        ], true)}
        ${arr(424, 82, 452, 82, true)}
        ${lbox(454, 22, 212, 120, t('3. Voice Arbitrator', '3. Arbitro de Voz'), [
          t('1 line / speaker max', '1 linha / ator max'),
          t('Story > Combat > Idle', 'Historia > Luta > Idle'),
          t('Interrupt & resume', 'Interrompe e retoma'),
          t('Mark playedCount++', 'Marca como usada'),
        ], true)}
        ${tag(340, 164, t('Adams & Bateman (GW2 Ch. 13-14): zero crosstalk, zero stale alerts, zero robotic loops', 'Adams e Bateman (GW2 Caps. 13-14): zero sobreposicao, zero alerta atrasado'), false, 'middle')}
      `);

    case 'environmental-storytelling-cities':
      return wrap(210, t('Three layers of urban environmental storytelling from skyline landmarks down to micro decals', 'Tres camadas de narrativa urbana ambiental de marcos no horizonte a micro detalhes'), `
        <g opacity=".85">
          <rect x="24" y="24" width="18" height="22" rx="1.5" fill="#a78bfa" fill-opacity=".28" stroke="#a78bfa"/>
          <rect x="46" y="10" width="22" height="36" rx="1.5" fill="#a78bfa" fill-opacity=".35" stroke="#a78bfa"/>
          <rect x="72" y="18" width="18" height="28" rx="1.5" fill="#a78bfa" fill-opacity=".25" stroke="#a78bfa"/>
          <rect x="94" y="26" width="16" height="20" rx="1.5" fill="#a78bfa" fill-opacity=".22" stroke="#a78bfa"/>
          <rect x="52" y="16" width="5" height="5" rx="1" fill="#fb7185" class="anim-pulse"/>
          <rect x="60" y="26" width="5" height="5" rx="1" fill="#fbbf24" class="anim-pulse-delay"/>
          <path d="M118 42 Q260 6 410 34 T650 28" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 4" class="anim-flow"/>
          <circle cx="410" cy="34" r="3.5" fill="#34d399" class="anim-pulse"/>
          <circle cx="644" cy="28" r="4" fill="#fbbf24" class="anim-pulse-delay"/>
        </g>
        ${lbox(14, 54, 204, 142, t('Macro · Urban Vision', 'Macro · Visao Urbana'), [
          t('Where? When? Scale?', 'Onde? Quando? Escala?'),
          t('Recreation/Insp./Inv.', 'Recriacao/Insp./Inv.'),
          t('Tall skyline landmarks', 'Marcos altos no ceu'),
          t('Sightlines = Breadcrumbs', 'Visadas = Migalhas'),
        ], true)}
        ${arr(218, 125, 244, 125, true)}
        ${lbox(246, 54, 204, 142, t('Meso · Districts', 'Meso · Bairros'), [
          t('Distinct height & roof', 'Altura e telhados'),
          t('Era-coded facades', 'Fachadas por epoca'),
          t('Foliage & street width', 'Verde e largura'),
          t('Pass No-HUD test!', 'Passa teste sem HUD!'),
        ])}
        ${arr(450, 125, 476, 125, true)}
        ${lbox(478, 54, 188, 142, t('Micro · Vignettes', 'Micro · Vinhetas'), [
          t('Abandoned tools', 'Objetos deixados'),
          t('Wear, stains, decals', 'Desgaste e decals'),
          t('Signs & window glow', 'Placas e janelas'),
          t('0 text boxes needed', '0 caixas de texto'),
        ], true)}
      `);

    case 'game-characters-player-mask':
      return wrap(180, t('Bateman Play Contract spectrum paired with Glassner three-layer character mask and flaw', 'Espectro de Contrato de Jogo de Bateman junto ao modelo Mascara e Falha de Glassner'), `
        ${lbox(14, 18, 324, 144, t('Play Contract Spectrum (Bateman Ch. 18)', 'Contrato de Jogo (Bateman Cap. 18)'), [
          t('1. Take Turns (Author Cutscene <-> Play)', '1. Alternancia (Cutscene <-> Jogo)'),
          t('2. Curated Choices (RPG Dialogue Trees)', '2. Escolhas Curadas (Arvores RPG)'),
          t('3. Solely a Mask (Silent Projection)', '3. Apenas Mascara (Avatar Silencioso)'),
          t('4. Our World, Your Story (Sandbox)', '4. Nosso Mundo, Sua Historia'),
          t('Rule: NEVER break contract mid-game!', 'Regra: NUNCA quebre o contrato!'),
        ], true)}
        ${lbox(356, 18, 310, 144, t('3-Layer Character (Glassner & Heussner)', 'Personagem 3 Camadas (Glassner)'), [
          t('Public Mask  <->  Hidden Flaw / Fear', 'Mascara Publica <-> Falha Interna'),
          t('Active Goal drives choices under heat', 'Meta ativa gera escolhas sob pressao'),
          t('Voice Test: cover names -> still clear', 'Teste Voz: cubra nomes -> reconhecivel'),
          t('NPCs aid — NEVER steal climax/puzzle!', 'NPC ajuda — NUNCA rouba o climax!'),
        ])}
      `);

    case 'narrative-localization-vo-pipeline':
      return wrap(175, t('Localization-safe narrative pipeline from structured String IDs to String Lock, VO booth and live LQA', 'Pipeline seguro de localizacao de String IDs estruturados a String Lock, VO e LQA'), `
        ${box(14, 24, 134, 60, t('1. Sheet / Ink', '1. Planilha/Ink'), 'StringID + Context')}
        ${arr(148, 54, 174, 54, true)}
        ${box(176, 24, 134, 60, t('2. String Lock', '2. String Lock'), t('After greybox QA', 'Pos-playtest'), true)}
        ${arr(310, 54, 336, 54, true)}
        ${box(338, 24, 148, 60, t('3. Loc & VO Booth', '3. Loc e Estudio'), t('0 concat · +40% UI', '0 concat · +40% UI'), true)}
        ${arr(486, 54, 512, 54, true)}
        ${box(514, 24, 152, 60, t('4. In-Game LQA', '4. LQA no Jogo'), t('Clip & timing QA', 'Cortes e tempos'))}
        ${lbox(14, 102, 652, 54, t('Langdell & Seifert Rules: NEVER concat translated words · Drive timers by audio length · Record screams LAST', 'Regras Langdell e Seifert: NUNCA concatene texto · Tempo guiado pelo audio · Grave gritos por ULTIMO'), [])}
      `);

    case 'cutscenes-pacing-troubleshooting':
      return wrap(188, t('Smooth participation intensity pacing curve avoiding abrupt zero-agency cliffs and painful boss repeats', 'Curva suave de intensidade de participacao evitando quedas bruscas e repeticoes dolorosas'), `
        ${tag(16, 20, t('PARTICIPATION INTENSITY (Glassner Ch. 12 — Keep Flow Smooth!)', 'INTENSIDADE DE PARTICIPACAO (Glassner Cap. 12 — Preserve o Flow!)'), true)}
        <line x1="24" y1="108" x2="656" y2="108" stroke="var(--border)"/>
        <path d="M 28 54 L 140 42 C 190 42 210 78 265 78 C 325 78 350 40 440 36 C 510 34 545 64 648 64 L 648 108 L 28 108 Z" fill="var(--link)" fill-opacity=".12"/>
        <path d="M 28 54 L 140 42 C 190 42 210 78 265 78 C 325 78 350 40 440 36 C 510 34 545 64 648 64" fill="none" stroke="var(--link)" stroke-width="2.6" stroke-linecap="round" class="svg-curve-draw"/>
        <circle cx="84" cy="48" r="4.5" fill="#60a5fa"/>
        <circle cx="265" cy="78" r="5" fill="#34d399" class="anim-pulse"/>
        <circle cx="440" cy="36" r="6" fill="#fbbf24" class="anim-pulse-delay"/>
        <circle cx="648" cy="64" r="4.5" fill="#f472b6"/>
        ${tag(84, 34, t('Combat 90%', 'Combate 90%'), false, 'middle')}
        ${tag(265, 98, t('Walk-and-Talk 45% (smooth valley!)', 'Walk-and-Talk 45% (vale suave!)'), true, 'middle')}
        ${tag(440, 26, t('Playable Climax 100%!', 'Climax Jogavel 100%!'), true, 'middle')}
        ${tag(594, 54, t('Epilogue', 'Epilogo'), false, 'middle')}
        ${lbox(14, 122, 652, 54, t('Repeat Painlessly: Checkpoint AFTER pre-boss speech · Every cutscene skippable · Keep plot beats portable', 'Repita sem Dor: Checkpoint DEPOIS do dialogo do chefe · Cutscenes pulaveis · Beats moveis p/ cortes'), [])}
      `);

    case 'participatory-story-environments':
      return wrap(185, t('Adaptive Story Environment loop connecting player deeds, reputation, goal-driven NPCs and living world state', 'Ciclo de Story Environment adaptativo unindo acoes do jogador, reputacao, NPCs com metas e ambiente vivo'), `
        ${box(14, 56, 140, 62, t('Player Deed', 'Acao Jogador'), t('Public or stealth', 'Publica ou furtiva'), true)}
        ${arr(154, 87, 188, 87, true)}
        ${lbox(190, 20, 210, 134, t('World & Reputation State', 'Estado e Reputacao'), [
          t('Faction trust & rumors', 'Confianca e rumores'),
          t('NPC personal goals', 'Metas proprias de NPC'),
          t('Environment mood/weather', 'Clima e humor do lugar'),
          t('LLM Sandbox guardrails', 'Limites Sandbox p/ IA'),
        ], true)}
        ${arr(400, 60, 444, 48, true)}${arr(400, 114, 444, 126, true)}
        ${box(446, 20, 220, 56, t('Reactive NPCs & Barks', 'NPCs e Barks Reativos'), t('Greetings, prices, alliances', 'Falas, precos, aliancas'))}
        ${box(446, 98, 220, 56, t('Story Director / World', 'Diretor / Ambiente'), t('New routes, lighting, beats', 'Rotas, luz, eventos'))}
        <path d="M 556 154 L 556 172 L 84 172 L 84 124" fill="none" stroke="var(--muted-foreground)" stroke-width="1.3" stroke-dasharray="4 3"/>
        <polygon points="84,118 80,125 88,125" fill="var(--muted-foreground)"/>
      `);

    default:
      return '';
  }
}
