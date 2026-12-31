// Bilingual book hub (/livros) and deep-dive chapter readers (/livros/padroes, /livros/engine,
// /livros/ux-ui, /livros/teoria, /livros/narrativa, /livros/escrita, /livros/storytelling),
// plus bidirectional cross-links for visual techniques (/t/:id) and glossary terms (/glossario).
import {
  CAPS_ESCRITA, CAPS_NARRATIVA, CAPS_STORYTELLING, CAPS_TEORIA, CAPS_UX,
  ENGINE, ENGINE_MAP,
  LIVRO_ENGINE, LIVRO_ESCRITA, LIVRO_NARRATIVA, LIVRO_PADROES, LIVRO_STORYTELLING, LIVRO_TEORIA, LIVRO_UX,
  MAP_ESCRITA, MAP_NARRATIVA, MAP_STORYTELLING, MAP_TEORIA, MAP_UX,
  PADROES, PADROES_MAP,
  PARTES_ENGINE, PARTES_ESCRITA, PARTES_NARRATIVA, PARTES_PADROES, PARTES_STORYTELLING, PARTES_TEORIA, PARTES_UX,
  ids, l, lang, situacoes, termos
} from './textos.js';
import { cabecalho, voltar } from './guia.js';
import { livros as livrosDesign } from './design/leitura.js';
import { marca } from './navegacao.js';
import { diagramaLivro } from './livros-diagramas.js';
import { capaLivro, emblemaCapitulo, graficoBibliotecaLivros, iconeExplicacao } from './livros-capas.js';
import { TOTAL_SKILLS } from './skills-proprias.js';
import { SKILL_BY_CHAPTER, SKILLS_BY_CHAPTER, SKILLS_DADOS } from './skills-dados.js';
import { GPP_VIDEO_COMPLETO, GPP_VIDEOS, gppWatchUrl } from './livros-padroes-videos.js';
import { GEA_VIDEO_COMPLETO, GEA_VIDEOS, geaWatchUrl } from './livros-engine-videos.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';
const TERMOS_MAP = Object.fromEntries(termos.map(t => [t.id, t]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])\*([^*]+)\*/g, '$1<em>$2</em>');
const nomePrompt = id => situacoes[id]?.[0] || ids[id]?.[2] || id;
const isPt = () => lang === 'pt-BR';
const capPref = l('Ch.', 'Cap.');

// Structured book specs used across the hub, individual readers, cross-links & search.
export const LIVROS_ESTRUTURADOS = [
  {
    id: 'engine',
    sigla: 'GEA',
    rota: 'livros/engine',
    livro: LIVRO_ENGINE,
    partes: PARTES_ENGINE,
    caps: ENGINE,
    map: ENGINE_MAP,
    proxRota: '/livros/padroes',
    proxRotulo: `Game Programming Patterns (20 ${l('ch.', 'caps.')}) →`,
    placeholder: l('Subsystem, section or term (e.g. allocator, ASTC, Job System, Early-Z, BVH, Handle)', 'Subsistema, seção ou termo (ex.: allocator, ASTC, Job System, Early-Z, BVH, Handle)'),
    desc: l(
      'All 16 chapters and core sections of Game Engine Architecture 2nd Edition (Jason Gregory) with subsystem diagrams, trade-offs and technical cross-links.',
      'Todos os 16 capítulos e seções críticas de Game Engine Architecture 2ª Edição (Jason Gregory) detalhados em português com diagramas, trade-offs e conexões práticas.'
    ),
    chavesExtra: 'gea gregory engine architecture arquitetura',
    videos: { completo: GEA_VIDEO_COMPLETO, capitulos: GEA_VIDEOS, watchUrl: geaWatchUrl },
  },
  {
    id: 'ux-ui',
    sigla: 'UXUI',
    rota: 'livros/ux-ui',
    livro: LIVRO_UX,
    partes: PARTES_UX,
    caps: CAPS_UX,
    map: MAP_UX,
    proxRota: '/livros/teoria',
    proxRotulo: `Game Design Theory (${CAPS_TEORIA.length} ${l('ch.', 'caps.')}) →`,
    placeholder: l('Topic, law or UI pattern (e.g. Gestalt, Fitts, diegetic HUD, WCAG, focus, wireflow)', 'Tema, lei ou padrão de UI (ex.: Gestalt, Fitts, HUD diegético, WCAG, foco, wireflow)'),
    desc: l(
      'All 11 chapters (8 structured modules) of The Pocket Mentor for Video Game UX UI (Simon Brewer) covering cognitive psychology, Gestalt, diegetic HUDs, accessibility and playtesting.',
      'Todos os 11 capítulos (8 módulos) de The Pocket Mentor for Video Game UX UI (Simon Brewer) cobrindo psicologia cognitiva, Gestalt, HUD diegético, acessibilidade e playtesting.'
    ),
    chavesExtra: 'ux ui brewer gestalt hud diegetic wcag accessibility playtest wireflow',
  },
  {
    id: 'teoria',
    sigla: 'GDT',
    rota: 'livros/teoria',
    livro: LIVRO_TEORIA,
    partes: PARTES_TEORIA,
    caps: CAPS_TEORIA,
    map: MAP_TEORIA,
    proxRota: '/livros/narrativa',
    proxRotulo: `The Game Narrative Toolbox (${CAPS_NARRATIVA.length} ${l('ch.', 'caps.')}) →`,
    placeholder: l('Concept or genre critique (e.g. taxonomy, core mechanism, elegance, randomness, onboarding)', 'Conceito ou crítica de gênero (ex.: taxonomia, mecanismo central, elegância, aleatoriedade, ensino)'),
    desc: l(
      'All chapters of Game Design Theory (Keith Burgun): interactive taxonomy, core mechanisms, elegance, input vs. output randomness, meaningful decisions and genre critiques.',
      'Todos os capítulos de Game Design Theory (Keith Burgun): taxonomia interativa, mecanismo central, elegância, aleatoriedade de entrada vs. saída, decisões reais e críticas de gêneros.'
    ),
    chavesExtra: 'burgun theory teoria elegance elegancia randomness aleatoriedade taxonomy taxonomia',
  },
  {
    id: 'narrativa',
    sigla: 'GNT',
    rota: 'livros/narrativa',
    livro: LIVRO_NARRATIVA,
    partes: PARTES_NARRATIVA,
    caps: CAPS_NARRATIVA,
    map: MAP_NARRATIVA,
    proxRota: '/livros/escrita',
    proxRotulo: `Game Writing (${CAPS_ESCRITA.length} ${l('modules', 'módulos')}) →`,
    placeholder: l('Narrative tool or concept (e.g. story bible, iceberg, hub-and-spoke, barks, cutscenes)', 'Ferramenta ou conceito narrativo (ex.: bíblia, iceberg, hub-and-spoke, barks, cutscenes)'),
    desc: l(
      'All 9 chapters of The Game Narrative Toolbox (Heussner, Finley, Hepler, Lemay): pillars, play-don-t-tell, worldbuilding iceberg, player agency, dialogue trees, cutscenes and troubleshooting.',
      'Todos os 9 capítulos de The Game Narrative Toolbox (Heussner, Finley, Hepler, Lemay): pilares, jogue-não-conte, iceberg de mundo, agência, diálogos, cutscenes e revisão.'
    ),
    chavesExtra: 'heussner finley hepler lemay narrative toolbox story bible dialogue barks cutscenes',
  },
  {
    id: 'escrita',
    sigla: 'GWR',
    rota: 'livros/escrita',
    livro: LIVRO_ESCRITA,
    partes: PARTES_ESCRITA,
    caps: CAPS_ESCRITA,
    map: MAP_ESCRITA,
    proxRota: '/livros/storytelling',
    proxRotulo: `Interactive Storytelling (${CAPS_STORYTELLING.length} ${l('modules', 'módulos')}) →`,
    placeholder: l('Writing skill or pipeline (e.g. golden path, localization, VO, dialogue engine, cities, mask)', 'Técnica de escrita ou pipeline (ex.: golden path, localização, VO, motor de diálogo, cidades, máscara)'),
    desc: l(
      'All 18 chapters (9 structured modules) of Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.): golden path, localization, voice recording, dialogue engines, cities and player mask.',
      'Todos os 18 capítulos (9 módulos) de Game Writing: Narrative Skills for Videogames, 2ª Ed. (Chris Bateman et al.): golden path, localização, VO, motores de diálogo, cidades e máscara do jogador.'
    ),
    chavesExtra: 'bateman game writing localization vo dialogue engine cities environmental mask',
  },
  {
    id: 'storytelling',
    sigla: 'IST',
    rota: 'livros/storytelling',
    livro: LIVRO_STORYTELLING,
    partes: PARTES_STORYTELLING,
    caps: CAPS_STORYTELLING,
    map: MAP_STORYTELLING,
    proxRota: '/livros/ux-ui',
    proxRotulo: `Pocket Mentor UX UI (${CAPS_UX.length} ${l('modules', 'módulos')}) →`,
    placeholder: l('Storytelling technique (e.g. character arc, branching, foldback, story environment, agency)', 'Técnica de storytelling (ex.: arco, ramificação, foldback, ambiente narrativo, agência)'),
    desc: l(
      'All 5 parts and 14 chapters (7 structured modules) of Interactive Storytelling (Andrew Glassner): character psychology, plot craft, game rules, branching vs. foldback, interactive pitfalls and story environments.',
      'Todas as 5 partes e 14 capítulos (7 módulos) de Interactive Storytelling (Andrew Glassner): psicologia de personagem, trama, regras, ramificação vs. foldback, armadilhas e story environments.'
    ),
    chavesExtra: 'glassner interactive storytelling fiction branching foldback hypertext story environment',
  },
];

const EXTRA_MAP = Object.fromEntries(LIVROS_ESTRUTURADOS.map(b => [b.id, b]));

const skillBar = (book, chapterId) => {
  const list = SKILLS_BY_CHAPTER[`${book}:${chapterId}`] || [];
  if (!list.length) return '';
  return list.map(s => `<div class="skill-strip"><span class="pe g">${s.specialty ? l('Deep-Dive Skill', 'Skill Avançada') : 'agentskills.io'}</span><code>${s.name}</code>
    <a href="/skills/${s.name}">${l('Open Agent Skill →', 'Abrir Agent Skill →')}</a>
    <a href="/skills/${s.name}/SKILL.md" data-raw>SKILL.md</a>
    <a href="/skills/${s.name}/SKILL.md" download="${s.name}-SKILL.md" data-raw>${l('Download', 'Baixar')}</a></div>`).join('');
};

const renderTabela = tab => tab ? `<h3>${fmt(tab.titulo)}</h3>
  <div class="livro-tabela-wrap"><table class="livro-tabela">
    <thead><tr>${tab.colunas.map(col => `<th>${fmt(col)}</th>`).join('')}</tr></thead>
    <tbody>${tab.linhas.map(row => `<tr>${row.map(cell => `<td>${fmt(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>` : '';

export const TRILHAS = [
  {
    id: 'memoria',
    titulo: l('Memory, caches & GC pauses', 'Memória, cache e pausas de GC'),
    resumo: l(
      'When the game hitches from repeated allocations, fragmentation, scattered heap objects or mobile VRAM pressure.',
      'Quando o jogo trava por alocações repetidas, fragmentação, objetos espalhados na heap ou excesso de VRAM no celular.'
    ),
    padroes: ['data-locality', 'object-pool', 'flyweight'],
    engine: ['engenharia-cache', 'sistemas-memoria', 'ferramentas-perfil'],
    extras: [],
    fichas: ['instancia', 'particulas', 'decal'],
    termos: ['pool', 'cpu', 'perfil', 'mip-streaming'],
    prompt: 'alocadores',
  },
  {
    id: 'streaming',
    titulo: l('Large worlds, chunks & streaming', 'Mundos grandes, chunks e streaming'),
    resumo: l(
      'How to split a city or open world into sectors loaded and unloaded on demand without freezing frames or leaking memory.',
      'Como dividir uma cidade ou mapa enorme em setores carregados e descartados sob demanda, sem congelar a tela nem vazar memória.'
    ),
    padroes: ['spatial-partition', 'state', 'event-queue', 'object-pool'],
    engine: ['recursos-streaming', 'anatomia-mundo', 'gameplay-chunks'],
    extras: [['escrita', 'mmo-storytelling-cidades']],
    fichas: ['lod', 'clipmap', 'impostor'],
    termos: ['streaming', 'mip-streaming', 'checkpoint'],
    prompt: 'setores',
  },
  {
    id: 'visibilidade',
    titulo: l('Visibility, culling & batched drawing', 'Visibilidade, culling e desenho em lote'),
    resumo: l(
      'Stop sending 80-90% hidden geometry to the GPU, cut draw calls and keep triangle counts steady on dense streets and forests.',
      'Parar de enviar 80–90% de geometria oculta à GPU, reduzir chamadas de desenho e manter triângulos sob controle em ruas e florestas.'
    ),
    padroes: ['spatial-partition', 'dirty-flag', 'flyweight', 'data-locality'],
    engine: ['motor-renderizacao', 'colisao-fisica', 'matematica-3d'],
    extras: [],
    fichas: ['culling', 'instancia', 'lod', 'recorte', 'interior'],
    termos: ['culling', 'draw-call', 'batching', 'instancing', 'overdraw'],
    prompt: 'spatial-partition',
  },
  {
    id: 'loop-paralelo',
    titulo: l('Game loop, frame pacing & parallelism', 'Laço de jogo, cadência e paralelismo'),
    resumo: l(
      'Keep physics consistent at any refresh rate, smooth out stutters and split generation or decoding across workers without duplicating memory.',
      'Manter física estável em qualquer taxa de tela, evitar stutters e distribuir geração/decodificação entre workers sem duplicar memória.'
    ),
    padroes: ['game-loop', 'double-buffer', 'update-method', 'event-queue'],
    engine: ['loop-multiprocessamento', 'depuracao-profiling', 'entrada-hid'],
    extras: [],
    fichas: ['quaternion', 'aa', 'sombra'],
    termos: ['loop', 'passo', 'cadencia', 'orcamento'],
    prompt: 'job-system',
  },
  {
    id: 'desacoplamento',
    titulo: l('Decoupling & data-driven architecture', 'Desacoplamento e arquitetura orientada a dados'),
    resumo: l(
      'Scale building families, species, enemies and subsystems without tangled inheritance trees or hidden Singletons.',
      'Escalar tipos de prédios, espécies, inimigos e subsistemas sem virar um emaranhado de herança rígida nem Singletons ocultos.'
    ),
    padroes: ['arquitetura-performance', 'component', 'type-object', 'prototype', 'observer', 'command', 'singleton'],
    engine: ['arquitetura-runtime', 'anatomia-mundo', 'gameplay-chunks'],
    extras: [['escrita', 'dialogo-intercambiavel-motores']],
    fichas: ['gramatica', 'variacao', 'wfc'],
    termos: ['fsm', 'semente'],
    prompt: 'desacoplar',
  },
  {
    id: 'graficos-som',
    titulo: l('Rendering pipeline, lighting, motion & audio', 'Pipeline gráfico, iluminação, movimento e áudio'),
    resumo: l(
      'From depth precision (Reversed-Z) and hardware texture compression (ASTC) to PBR, cascaded shadows, TAA, animation and 3D audio.',
      'Da precisão de profundidade (Reversed-Z) e texturas comprimidas (ASTC) até PBR, sombras em cascata, TAA, animação e áudio 3D.'
    ),
    padroes: ['double-buffer', 'flyweight', 'state'],
    engine: ['motor-renderizacao', 'sistema-animacao', 'sistema-audio', 'alem-do-motor'],
    extras: [],
    fichas: ['pbr', 'ibl', 'sombra', 'aa', 'aces', 'bruma', 'rayleigh'],
    termos: ['profundidade', 'z-fighting', 'pbr', 'hdr', 'taa', 'deformacao'],
    prompt: 'texturas-gpu',
  },
  {
    id: 'ux-acessibilidade',
    titulo: l('UX clarity, HUD hierarchy & accessibility', 'UX, hierarquia de HUD e acessibilidade'),
    resumo: l(
      'Stop losing players to noisy HUDs, broken gamepad focus, low contrast, missing captions or walls of tutorial text.',
      'Parar de perder jogadores para HUDs poluídos, foco quebrado no controle, baixo contraste, falta de legendas ou muros de texto no tutorial.'
    ),
    padroes: ['state', 'observer', 'dirty-flag'],
    engine: ['entrada-hid', 'sistema-audio'],
    extras: [
      ['ux-ui', 'psicologia-ux-leis'],
      ['ux-ui', 'representacao-ui-atencao'],
      ['ux-ui', 'pesquisa-acessibilidade-testes'],
      ['ux-ui', 'sistemas-ui-padroes'],
      ['teoria', 'falsas-escolhas-ensino-teoria-jogos'],
    ],
    fichas: ['blur', 'cor', 'foco'],
    termos: ['escala-srgb', 'aliasing', 'passo'],
    prompt: 'ux-hud',
  },
  {
    id: 'teoria-elegancia',
    titulo: l('Core rules, elegance & meaningful decisions', 'Regras centrais, elegância e decisões reais'),
    resumo: l(
      'Design systems with deep emergent strategy per rule, replace unfair output dice rolls with input randomness and eliminate false choices.',
      'Projetar sistemas com alta profundidade por regra, trocar aleatoriedade injusta de saída por aleatoriedade de entrada e eliminar escolhas falsas.'
    ),
    padroes: ['type-object', 'bytecode', 'state'],
    engine: ['arquitetura-runtime', 'gameplay-chunks'],
    extras: [
      ['teoria', 'morte-do-tetris-taxonomia'],
      ['teoria', 'mecanismo-central-elegancia'],
      ['teoria', 'aleatoriedade-simetria-balanco'],
      ['storytelling', 'estrutura-jogo-regras-gameplay'],
    ],
    fichas: ['wfc', 'gramatica'],
    termos: ['semente', 'fsm'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'narrativa-mundo',
    titulo: l('Interactive narrative, dialogue & living cities', 'Narrativa interativa, diálogo e cidades vivas'),
    resumo: l(
      'Combine play-don-t-tell pillars, foldback/storylet structures, criteria-driven bark engines and environmental storytelling across districts.',
      'Unir pilares jogue-não-conte, estruturas foldback/storylets, motores de barks por critérios e narrativa ambiental nas ruas e bairros.'
    ),
    padroes: ['event-queue', 'observer', 'type-object'],
    engine: ['anatomia-mundo', 'sistema-audio'],
    extras: [
      ['narrativa', 'conceito-pitch-jogue-nao-conte'],
      ['narrativa', 'dialogo-ambiente-interativo'],
      ['escrita', 'dialogo-intercambiavel-motores'],
      ['escrita', 'mmo-storytelling-cidades'],
      ['escrita', 'avatar-mascara-contratos-jogo'],
      ['storytelling', 'estruturas-fusao-ramificacao-hipertexto'],
      ['storytelling', 'story-environments-intensidade-participacao'],
    ],
    fichas: ['interior', 'desgaste', 'gramatica', 'neblina'],
    termos: ['streaming', 'fsm'],
    prompt: 'narrativa-ambiente',
  },
];

const campoBusca = placeholder => `<div class="pesquisa">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
  <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${placeholder}" placeholder="${placeholder}">
  <kbd aria-hidden="true">/</kbd></div>`;

const limparBtn = `<button type="button" id="limpar" hidden>${l('Clear search and filters', 'Limpar busca e filtros')}</button>`;
const opcoes = obj => Object.entries(obj).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

const linksFichas = lista => lista.filter(id => ids[id]).map(id => `<a class="chip" href="/t/${id}">${ids[id][2]}</a>`).join('');
const linksTermos = lista => lista.filter(id => TERMOS_MAP[id]).map(id => `<a class="chip" href="/glossario#${id}">${TERMOS_MAP[id].pt}</a>`).join('');
const linksPadroes = lista => lista.filter(id => PADROES_MAP[id]).map(id => `<a class="chip" href="/livros/padroes#${id}">${capPref} ${PADROES_MAP[id].num} · ${PADROES_MAP[id].pt}</a>`).join('');
const linksEngine = lista => lista.filter(id => ENGINE_MAP[id]).map(id => `<a class="chip" href="/livros/engine#${id}">${capPref} ${ENGINE_MAP[id].num} · ${ENGINE_MAP[id].pt}</a>`).join('');
const linksExtras = pares => (pares || []).map(([bookId, capId]) => {
  const b = EXTRA_MAP[bookId];
  const ch = b?.map[capId];
  return ch ? `<a class="chip" href="/${b.rota}#${ch.id}">${b.sigla} ${capPref} ${ch.num} · ${ch.pt}</a>` : '';
}).filter(Boolean).join('');

// Unified Mastery Bar shown on technique pages (/t/:id): Visual -> Lab -> Book -> Skill -> Prompt.
// Ranks matches by specificity (exact id -> primary ficha -> non-intro chapter) so links feel hand-curated.
export function barraMestriaFicha(id) {
  const termo = termos
    .filter(t => t.fichas.includes(id))
    .sort((a, b) => (b.id === id) - (a.id === id) || (b.fichas[0] === id) - (a.fichas[0] === id) || a.fichas.length - b.fichas.length)[0];
  const candidatos = [
    ...PADROES.filter(x => x.fichas.includes(id)).map(x => ({ book: 'padroes', item: x, label: `GPP ${capPref} ${x.num}`, href: `/livros/padroes#${x.id}` })),
    ...LIVROS_ESTRUTURADOS.flatMap(b => b.caps.filter(x => (x.fichas || []).includes(id)).map(x => ({ book: b.id, item: x, label: `${b.sigla} ${capPref} ${x.num}`, href: `/${b.rota}#${x.id}` }))),
  ].sort((a, b) =>
    (b.item.busca.toLowerCase().includes(id)) - (a.item.busca.toLowerCase().includes(id))
    || (b.item.fichas[0] === id) - (a.item.fichas[0] === id)
    || (b.item.num > 1 && b.item.id !== 'singleton') - (a.item.num > 1 && a.item.id !== 'singleton')
    || a.item.fichas.length - b.item.fichas.length
  );
  const top = candidatos[0];
  const skill = top ? SKILL_BY_CHAPTER[`${top.book}:${top.item.id}`] : null;
  const items = [
    `<span class="mestria-passo ativo"><span class="m-num">1</span>${l('Visual diff', 'Visual')}</span>`,
    termo ? `<a class="mestria-passo" href="/glossario#${termo.id}"><span class="m-num">2</span>${l('Lab', 'Lab')}: ${termo.pt}</a>` : '',
    top ? `<a class="mestria-passo" href="${top.href}"><span class="m-num">3</span>${l('Book', 'Livro')}: ${top.label}</a>` : '',
    skill ? `<a class="mestria-passo" href="/skills/${skill.name}"><span class="m-num">4</span>${l('AI Skill', 'Skill IA')}: ${skill.name}</a>` : '',
    `<a class="mestria-passo" href="/prompts#${id}"><span class="m-num">5</span>${l('Prompt', 'Prompt')} →</a>`,
  ].filter(Boolean);
  return `<nav class="barra-mestria" aria-label="${l('Learning and implementation path', 'Caminho de estudo e implementação')}">${items.join('')}</nav>`;
}

// Cross-link section displayed on each of the 59 visual technique pages (/t/:id).
export function livrosDaFicha(id) {
  const ps = PADROES.filter(p => p.fichas.includes(id));
  const extras = LIVROS_ESTRUTURADOS.flatMap(b =>
    b.caps.filter(c => (c.fichas || []).includes(id)).map(c => ({ b, c }))
  );
  if (!ps.length && !extras.length) return '';
  return `<section class="contexto livros-ficha"><h2>${l('In the reference books', 'Nos livros de referência')}</h2>
    ${ps.map(p => `<details><summary>${capPref} ${p.num} · ${p.pt} <span>Game Programming Patterns · ${p.en}</span></summary><p>${fmt(p.intencao)}</p><a href="/livros/padroes#${p.id}">${l('Read full chapter', 'Ler capítulo completo')}</a></details>`).join('')}
    ${extras.map(({ b, c }) => `<details><summary>${capPref} ${c.num} · ${c.pt} <span>${b.livro.titulo} · ${c.paginas}</span></summary><p>${fmt(c.resumo)}</p><a href="/${b.rota}#${c.id}">${l('Read chapter & sections', 'Ler capítulo e seções')}</a></details>`).join('')}
  </section>`;
}

function shellPagina({ rota, titulo, descricao, estilo, classe, conteudo, ativa }) {
  const canon = `${URL_BASE}/${rota}`;
  const mdTwin = `${URL_BASE}/${rota}.md`;
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo} · ${marca}</title>
<meta name="description" content="${esc(descricao)}">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:url" content="${canon}">
<link rel="canonical" href="${canon}">
<link rel="alternate" type="text/markdown" href="${mdTwin}">
<link rel="modulepreload" href="/livros-busca.js">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body>
<main class="${classe}">
${cabecalho(ativa)}
${conteudo}
<footer class="mu"><p>${l(
  'LLM &amp; Agent access: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/' + rota + '.md" data-raw>Raw Markdown</a> · <a href="/skills">' + TOTAL_SKILLS + ' Agent Skills (agentskills.io)</a>.',
  'Acesso para LLMs e Agentes: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/' + rota + '.md" data-raw>Markdown puro</a> · <a href="/skills">' + TOTAL_SKILLS + ' Agent Skills (agentskills.io)</a>.'
)}</p></footer>
</main>
<script src="/comum.js"></script><script type="module" src="/livros-busca.js"></script></body></html>`;
}

// 1. Unified Books Hub (/livros and /pt/livros) covering all 9 classic books + 9 tracks + 75 searchable chapters.
export function paginaLivros(estilo) {
  const todos = [
    ...PADROES.map(p => ({
      livro: 'padroes',
      sigla: 'GPP',
      rota: `/livros/padroes#${p.id}`,
      num: p.num,
      parte: PARTES_PADROES[p.parte],
      paginas: p.paginas,
      pt: p.pt,
      en: p.en,
      resumo: p.intencao,
      trilhas: TRILHAS.filter(t => t.padroes.includes(p.id)).map(t => t.id).join(' '),
      busca: [p.pt, p.en, p.foco, p.intencao, p.busca, PARTES_PADROES[p.parte], 'gpp nystrom patterns padroes'].join(' '),
    })),
    ...LIVROS_ESTRUTURADOS.flatMap(b => b.caps.map(c => ({
      livro: b.id,
      sigla: b.sigla,
      rota: `/${b.rota}#${c.id}`,
      num: c.num,
      parte: b.partes[c.parte],
      paginas: c.paginas,
      pt: c.pt,
      en: c.en,
      resumo: c.resumo,
      trilhas: TRILHAS.filter(t =>
        (b.id === 'engine' && t.engine.includes(c.id))
        || (t.extras || []).some(([bk, cid]) => bk === b.id && cid === c.id)
      ).map(t => t.id).join(' '),
      busca: [c.pt, c.en, c.foco, c.resumo, c.busca, b.partes[c.parte], c.secoes.map(s => s[1]).join(' '), b.chavesExtra].join(' '),
    }))),
  ];

  const trilhasOpcoes = Object.fromEntries(TRILHAS.map(t => [t.id, t.titulo]));
  const totalCaps = todos.length;
  const conteudo = `
  ${voltar('/', l('Library', 'Biblioteca'))}
  <h1>${l('9 classic game development books', '9 livros clássicos de desenvolvimento de jogos')}</h1>
  <p class="intro-livros">${l(
    `Every major game-dev craft pillar in one structured workbench — <strong>7 full book guides (${totalCaps} deep-dive chapters, 26 comparison tables, 62 inline SVGs)</strong> covering engine architecture, programming patterns, UX/UI, design theory, narrative design, game writing and interactive storytelling, plus <strong>2 playable game-design books (31 interactive chapters)</strong> and <strong>${SKILLS_DADOS.length} installable Agent Skills</strong>.`,
    `Todos os pilares do desenvolvimento de jogos em uma bancada estruturada — <strong>7 guias completos de livros (${totalCaps} capítulos aprofundados, 26 tabelas comparativas, 62 diagramas SVG)</strong> cobrindo arquitetura de engines, padrões, UX/UI, teoria de design, narrative design, game writing e storytelling interativo, mais <strong>2 livros jogáveis de game design (31 capítulos interativos)</strong> e <strong>${SKILLS_DADOS.length} Agent Skills instaláveis</strong>.`
  )}</p>

  <h2 class="livros-secao-titulo">${l('1. Engine & code architecture', '1. Arquitetura de motores e código')}</h2>
  ${graficoBibliotecaLivros(isPt())}
  ${diagramaLivro('hub-livros', isPt())}
  <div class="livros-grade livros-grade-3 livros-destaque">
    <a class="livro-cartao com-capa" href="/livros/padroes">
      ${capaLivro('padroes', isPt())}
      <span class="livro-tag">${l(`Book 1 · ${PADROES.length} chapters · 20 videos`, `Livro 1 · ${PADROES.length} capítulos · 20 vídeos`)}</span>
      <strong>${LIVRO_PADROES.titulo}</strong>
      <span class="mu">${LIVRO_PADROES.autor} · ${LIVRO_PADROES.edicao}</span>
      <span class="livro-cta">${l('Open all 20 chapters →', 'Abrir todos os 20 capítulos →')}</span>
    </a>
    <a class="livro-cartao com-capa" href="/livros/engine">
      ${capaLivro('engine', isPt())}
      <span class="livro-tag">${l(`Book 2 · ${ENGINE.length} chapters · 16 videos`, `Livro 2 · ${ENGINE.length} capítulos · 16 vídeos`)}</span>
      <strong>${LIVRO_ENGINE.titulo}</strong>
      <span class="mu">${LIVRO_ENGINE.autor} · ${LIVRO_ENGINE.edicao}</span>
      <span class="livro-cta">${l('Open all 16 chapters →', 'Abrir todos os 16 capítulos →')}</span>
    </a>
    <a class="livro-cartao com-capa" href="/skills">
      ${capaLivro('skills', isPt())}
      <span class="livro-tag">${l(`AI Agents · ${SKILLS_DADOS.length} SKILL.md files`, `Agentes IA · ${SKILLS_DADOS.length} arquivos SKILL.md`)}</span>
      <strong>${l('Shareable Agent Skills', 'Agent Skills Compartilháveis')}</strong>
      <span class="mu">${l('All 7 structured books distilled into agentskills.io skills with triggers, gotchas, measurable gates, 62 SVGs & llms.txt.', 'Todos os 7 livros estruturados destilados em skills agentskills.io com gatilhos, armadilhas, métricas, 62 SVGs e llms.txt.')}</span>
      <span class="livro-cta">${l(`Browse & download ${TOTAL_SKILLS} skills →`, `Explorar e baixar ${TOTAL_SKILLS} skills →`)}</span>
    </a>
  </div>

  <h2 class="livros-secao-titulo">${l('2. Game design, systems, feel & UX/UI', '2. Game design, sistemas, feel e UX/UI')}</h2>
  <div class="livros-grade">
    <a class="livro-cartao com-capa" href="/livros/ux-ui">
      ${capaLivro('ux-ui', isPt())}
      <span class="livro-tag">${l(`Book 3 · ${CAPS_UX.length} modules (11 ch.) · 2025`, `Livro 3 · ${CAPS_UX.length} módulos (11 caps.) · 2025`)}</span>
      <strong>${LIVRO_UX.titulo}</strong>
      <span class="mu">${LIVRO_UX.autor} · ${l('Cognitive UX laws, Gestalt perception, diegetic/spatial HUDs, focus systems, WCAG accessibility & playtesting.', 'Leis cognitivas de UX, Gestalt, HUD diegético/espacial, foco, acessibilidade WCAG e playtesting.')}</span>
      <span class="livro-cta">${l(`Open ${CAPS_UX.length} UX/UI modules →`, `Abrir ${CAPS_UX.length} módulos de UX/UI →`)}</span>
    </a>
    <a class="livro-cartao com-capa" href="/livros/teoria">
      ${capaLivro('teoria', isPt())}
      <span class="livro-tag">${l(`Book 4 · ${CAPS_TEORIA.length} chapters · Systems Philosophy`, `Livro 4 · ${CAPS_TEORIA.length} capítulos · Teoria de Sistemas`)}</span>
      <strong>${LIVRO_TEORIA.titulo}</strong>
      <span class="mu">${LIVRO_TEORIA.autor} · ${l('Interactive taxonomy, core mechanisms, rule elegance, input vs. output randomness, invisible onboarding & genre critiques.', 'Taxonomia interativa, mecanismo central, elegância, aleatoriedade de entrada vs. saída, ensino invisível e críticas de gênero.')}</span>
      <span class="livro-cta">${l(`Open all ${CAPS_TEORIA.length} chapters →`, `Abrir todos os ${CAPS_TEORIA.length} capítulos →`)}</span>
    </a>
    ${livrosDesign.map((b, i) => `<a class="livro-cartao com-capa" href="/design#${b.id}">
      ${capaLivro(b.id, isPt())}
      <span class="livro-tag">${b.id === 'swink'
        ? l(`Book ${i + 5} · ${b.capitulos.length} playable chapters · 19 videos`, `Livro ${i + 5} · ${b.capitulos.length} capítulos jogáveis · 19 vídeos`)
        : l(`Book ${i + 5} · ${b.capitulos.length} playable chapters`, `Livro ${i + 5} · ${b.capitulos.length} capítulos jogáveis`)}</span>
      <strong>${b.nome}</strong>
      <span class="mu">${b.autor} · ${b.resumo}</span>
      <span class="livro-cta">${l('Open interactive chapter index →', 'Abrir índice interativo →')}</span>
    </a>`).join('')}
  </div>

  <h2 class="livros-secao-titulo">${l('3. Narrative design, game writing & interactive storytelling', '3. Narrative design, escrita de jogos e storytelling interativo')}</h2>
  <div class="livros-grade livros-grade-3">
    <a class="livro-cartao com-capa" href="/livros/narrativa">
      ${capaLivro('narrativa', isPt())}
      <span class="livro-tag">${l(`Book 7 · ${CAPS_NARRATIVA.length} chapters · Production Craft`, `Livro 7 · ${CAPS_NARRATIVA.length} capítulos · Produção`)}</span>
      <strong>${LIVRO_NARRATIVA.titulo}</strong>
      <span class="mu">${LIVRO_NARRATIVA.autor} · ${l('Narrative pillars, play-don-t-tell, story bibles, iceberg worldbuilding, Hub-and-Spoke dialogues, cutscenes & fixes.', 'Pilares narrativos, jogue-não-conte, bíblias, iceberg de mundo, diálogos Hub-and-Spoke, cutscenes e revisão.')}</span>
      <span class="livro-cta">${l(`Open all ${CAPS_NARRATIVA.length} chapters →`, `Abrir todos os ${CAPS_NARRATIVA.length} capítulos →`)}</span>
    </a>
    <a class="livro-cartao com-capa" href="/livros/escrita">
      ${capaLivro('escrita', isPt())}
      <span class="livro-tag">${l(`Book 8 · ${CAPS_ESCRITA.length} modules (18 ch.) · 2nd Ed.`, `Livro 8 · ${CAPS_ESCRITA.length} módulos (18 caps.) · 2ª Ed.`)}</span>
      <strong>${LIVRO_ESCRITA.titulo}</strong>
      <span class="mu">${LIVRO_ESCRITA.autor} · ${l('Golden Path, localization traps, VO directing, criteria dialogue engines, cities that tell stories & the player mask.', 'Golden Path, armadilhas de localização, direção de VO, motores de diálogo, cidades narrativas e máscara do jogador.')}</span>
      <span class="livro-cta">${l(`Open ${CAPS_ESCRITA.length} writing modules →`, `Abrir ${CAPS_ESCRITA.length} módulos de escrita →`)}</span>
    </a>
    <a class="livro-cartao com-capa" href="/livros/storytelling">
      ${capaLivro('storytelling', isPt())}
      <span class="livro-tag">${l(`Book 9 · ${CAPS_STORYTELLING.length} modules (14 ch.) · 529 pp.`, `Livro 9 · ${CAPS_STORYTELLING.length} módulos (14 caps.) · 529 p.`)}</span>
      <strong>${LIVRO_STORYTELLING.titulo}</strong>
      <span class="mu">${LIVRO_STORYTELLING.autor} · ${l('Character masks & arcs, plot craft, game rules vs. story, branching/foldback, interactive pitfalls & story environments.', 'Máscaras e arcos, trama, regras vs. história, ramificação/foldback, armadilhas interativas e story environments.')}</span>
      <span class="livro-cta">${l(`Open ${CAPS_STORYTELLING.length} storytelling modules →`, `Abrir ${CAPS_STORYTELLING.length} módulos de storytelling →`)}</span>
    </a>
  </div>

  <section id="trilhas" class="trilhas-bloco">
    <h2>${l(`Start from the problem you want to solve (${TRILHAS.length} tracks)`, `Comece pelo problema que você quer resolver (${TRILHAS.length} trilhas)`)}</h2>
    <div class="trilhas-grade">
      ${TRILHAS.map(t => `<article class="trilha" id="trilha-${t.id}">
        <h3>${t.titulo}</h3>
        <p class="mu">${t.resumo}</p>
        <div class="trilha-links">
          ${t.padroes.length ? `<span class="trilha-rotulo">${l('Patterns (GPP)', 'Padrões (GPP)')}</span><div>${linksPadroes(t.padroes)}</div>` : ''}
          ${t.engine.length ? `<span class="trilha-rotulo">Engine (GEA)</span><div>${linksEngine(t.engine)}</div>` : ''}
          ${t.extras?.length ? `<span class="trilha-rotulo">${l('UX, Design & Narrative books', 'Livros de UX, Design e Narrativa')}</span><div>${linksExtras(t.extras)}</div>` : ''}
          <span class="trilha-rotulo">${l('Visuals & glossary', 'Visual e glossário')}</span><div>${linksFichas(t.fichas)}${linksTermos(t.termos)}</div>
        </div>
        <a class="atalho-prompt" href="/prompts#${t.prompt}">${l('Build prompt', 'Montar prompt')} · ${nomePrompt(t.prompt)} →</a>
      </article>`).join('')}
    </div>
  </section>

  <section id="catalogo-livros" class="catalogo-livros">
    <h2>${l(`Search all ${totalCaps} structured book chapters`, `Buscar em todos os ${totalCaps} capítulos estruturados`)}</h2>
    <div class="filtros livros-filtros">
      ${campoBusca(l('Pattern, subsystem, UX law, narrative tool or symptom (e.g. SoA, ASTC, Gestalt, foldback, barks)', 'Padrão, subsistema, lei de UX, ferramenta narrativa ou sintoma (ex.: SoA, ASTC, Gestalt, foldback, barks)'))}
      <select disabled id="livro" aria-label="${l('Book', 'Livro')}">
        <option value="">${l(`All 7 structured books (${totalCaps})`, `Todos os 7 livros (${totalCaps})`)}</option>
        <option value="padroes">Game Programming Patterns (${PADROES.length})</option>
        <option value="engine">Game Engine Architecture (${ENGINE.length})</option>
        <option value="ux-ui">Pocket Mentor UX UI (${CAPS_UX.length})</option>
        <option value="teoria">Game Design Theory (${CAPS_TEORIA.length})</option>
        <option value="narrativa">Game Narrative Toolbox (${CAPS_NARRATIVA.length})</option>
        <option value="escrita">Game Writing 2nd Ed. (${CAPS_ESCRITA.length})</option>
        <option value="storytelling">Interactive Storytelling (${CAPS_STORYTELLING.length})</option>
      </select>
      <select disabled id="trilha" aria-label="${l('Study track', 'Trilha de estudo')}">
        <option value="">${l(`All ${TRILHAS.length} tracks`, `Todas as ${TRILHAS.length} trilhas`)}</option>
        ${opcoes(trilhasOpcoes)}
      </select>
    </div>
    <div class="resultado"><span id="contador" role="status">${totalCaps} ${l('chapters', 'capítulos')}</span>${limparBtn}</div>
    <div class="lista-capitulos">
      ${todos.map(item => `<a class="cap-linha" href="${item.rota}" data-livro="${item.livro}" data-trilhas="${item.trilhas}" data-chaves="${esc(item.busca)}">
        <span class="cap-meta"><span class="pe g">${item.sigla} ${capPref} ${item.num}</span> <span class="mu">${item.parte} · ${item.paginas}</span></span>
        <strong>${item.pt}</strong>
        <span class="cap-en">${item.en}</span>
        <span class="cap-resumo">${fmt(item.resumo)}</span>
      </a>`).join('')}
    </div>
  </section>`;

  return shellPagina({
    rota: 'livros',
    titulo: l('9 Classic Game Dev Books · Architecture, UX, Design & Narrative', '9 Livros Clássicos de Jogos · Arquitetura, UX, Design e Narrativa'),
    descricao: l(
      `Structured reference of ${totalCaps} chapters across 7 classic books (GPP, GEA, Brewer UX/UI, Burgun Design Theory, Narrative Toolbox, Game Writing, Interactive Storytelling) plus 31 playable game design chapters and ${SKILLS_DADOS.length} Agent Skills.`,
      `Guia estruturado de ${totalCaps} capítulos em 7 livros clássicos (GPP, GEA, Brewer UX/UI, Burgun Teoria, Narrative Toolbox, Game Writing, Interactive Storytelling), mais 31 capítulos jogáveis de design e ${SKILLS_DADOS.length} Agent Skills.`
    ),
    estilo,
    classe: 'livros-hub',
    conteudo,
    ativa: '/livros',
  });
}

// 2. Game Programming Patterns reader (/livros/padroes and /pt/livros/padroes)
export function paginaPadroes(estilo) {
  const blocoVideoCap = p => {
    const v = GPP_VIDEOS[p.id];
    if (!v) return '';
    const watch = gppWatchUrl(p.id);
    const label = l(
      `Play animated chapter ${p.num}: ${p.pt} (${v.dur}, Portuguese narration)`,
      `Assistir aula animada do Cap. ${p.num}: ${p.pt} (${v.dur})`
    );
    return `<figure class="cap-video">
      <div class="cap-video-bar">
        <span class="cap-video-tag"><span class="cap-vid-dot" aria-hidden="true"></span>${l('Animated chapter video (pt-BR)', 'Aula animada do capítulo')}</span>
        <span class="cap-video-meta">${v.ts}–${v.endTs} · ${v.dur} · <a href="${watch}" target="_blank" rel="noopener">YouTube ↗</a></span>
      </div>
      <button class="cap-vid-btn" type="button" data-yt-id="${GPP_VIDEO_COMPLETO.youtubeId}" data-yt-start="${v.start}" data-yt-end="${v.end}" aria-label="${esc(label)}">
        <img src="${v.poster}" width="800" height="450" loading="lazy" alt="${esc(label)}">
        <span class="cap-vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Watch chapter', 'Assistir capítulo')} · ${v.dur}</span></span>
      </button>
    </figure>`;
  };

  const bloco = p => `<details id="${p.id}" data-parte="${p.parte}" data-chaves="${esc([p.pt, p.en, p.foco, p.intencao, p.busca, PARTES_PADROES[p.parte]].join(' '))}">
    <summary><strong>${capPref} ${p.num} · ${p.pt}</strong> <span>${p.en} · ${p.paginas}</span></summary>
    <div class="conceito livro-conceito">
      ${emblemaCapitulo('padroes', p, isPt(), (SKILLS_BY_CHAPTER[`padroes:${p.id}`] || []).length)}
      <p class="livro-meta"><span class="pe g">${PARTES_PADROES[p.parte]}</span> <span class="pe">${p.foco}</span> <span class="mu">${p.paginas}</span></p>
      ${skillBar('padroes', p.id)}
      <p class="intencao">${fmt(p.intencao)}</p>
      ${blocoVideoCap(p)}
      <h3>${iconeExplicacao('diagrama')} ${l('Interactive visual architecture chart', 'Diagrama visual interativo da arquitetura')}</h3>
      ${diagramaLivro(p.id, isPt())}
      <h3>${l('How it works in practice', 'Como funciona na prática')}</h3>
      <div class="passos-explicacao">${p.comoFunciona.map((par, i) => `<div class="passo-ex" style="--d:${Math.min(i * 50, 250)}ms"><span class="passo-n">${i + 1}</span><p>${fmt(par)}</p></div>`).join('')}</div>
      <h3>${l('Structure & flow', 'Estrutura e fluxo')}</h3>
      <pre class="esquema"><code>${esc(p.mecanismo)}</code></pre>
      <div class="livro-duas">
        <div><h3>${iconeExplicacao('usar')} ${l('When to use it', 'Quando usar')}</h3><p>${fmt(p.quandoUsar)}</p></div>
        <div><h3>${iconeExplicacao('evitar')} ${l('When to avoid & pitfalls', 'Quando evitar e armadilhas')}</h3><p>${fmt(p.evitar)}</p></div>
      </div>
      <h3>${l('Design decisions in the chapter', 'Decisões de design do capítulo')}</h3>
      <dl class="decisoes">${p.decisoes.map(([q, r]) => `<dt>${fmt(q)}</dt><dd>${fmt(r)}</dd>`).join('')}</dl>
      ${renderTabela(p.tabela)}
      <div class="livro-duas">
        <div><h3>${iconeExplicacao('custo')} ${l('Cost & trade-off', 'Custo e trade-off')}</h3><p>${fmt(p.custo)}</p></div>
        <div><h3>${iconeExplicacao('verificar')} ${l('How to verify in your game', 'Como conferir no jogo')}</h3><p>${fmt(p.verNoJogo)}</p></div>
      </div>
      <h3>${l('Connections in the library', 'Conexões na biblioteca')}</h3>
      <div class="conexoes-livro">
        ${p.engine.length ? `<div><span class="trilha-rotulo">Game Engine Architecture</span>${linksEngine(p.engine)}</div>` : ''}
        ${p.fichas.length ? `<div><span class="trilha-rotulo">${l('Visual techniques', 'Técnicas visuais')}</span>${linksFichas(p.fichas)}</div>` : ''}
        ${p.termos.length ? `<div><span class="trilha-rotulo">${l('Glossary experiments', 'Experimentos do glossário')}</span>${linksTermos(p.termos)}</div>` : ''}
      </div>
      <div class="referencia">
        <a href="/prompts#${p.prompt}">${l('Build prompt', 'Montar prompt')} · ${nomePrompt(p.prompt)} →</a>
        <a href="#${p.id}">${l('Link to this chapter', 'Link deste capítulo')}</a>
      </div>
    </div>
  </details>`;

  const gppSkillsCount = SKILLS_DADOS.filter(s => s.book === 'padroes').length;
  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('All 9 books', 'Todos os 9 livros'))}<a class="topo" href="/livros/engine">Game Engine Architecture (16 ${l('ch.', 'caps.')}) →</a></nav>
  <header class="livro-heroi">
    ${capaLivro('padroes', isPt(), true)}
    <div class="livro-heroi-info">
      <div class="livro-meta"><span class="pe g">${PADROES.length} ${l('chapters', 'capítulos')}</span> <span class="pe">▶ 20 ${l('videos · 43 min', 'vídeos · 43 min')}</span> <span class="pe">${gppSkillsCount} Agent Skills</span> <span class="pe">4 ${l('matrices', 'tabelas')}</span></div>
      <h1>${LIVRO_PADROES.titulo}</h1>
      <p class="mu">${LIVRO_PADROES.autor} · ${LIVRO_PADROES.edicao}</p>
      <div class="livro-heroi-acoes">
        <a class="chip chip-yt" href="${GPP_VIDEO_COMPLETO.url}" target="_blank" rel="noopener">▶ ${l('Full book video on YouTube (43m) ↗', 'Livro completo no YouTube (43 min) ↗')}</a>
        <a class="chip" href="/livros/padroes.md" data-raw>${l('Raw Markdown (.md)', 'Markdown puro (.md)')}</a>
        <a class="chip" href="/skills#livro=padroes">${l('Browse 20 Agent Skills →', 'Ver 20 Agent Skills →')}</a>
        <a class="chip" href="${LIVRO_PADROES.url}" target="_blank" rel="noopener">${l('Original web book ↗', 'Versão web original ↗')}</a>
      </div>
    </div>
  </header>
  <details class="livro-video-completo">
    <summary><strong>▶ ${l('Watch the full illustrated book (all 20 chapters · 43m 08s · pt-BR)', 'Assistir ao livro completo ilustrado (todos os 20 capítulos · 43m 08s)')}</strong> <span class="mu">${l('Or open any chapter below to jump straight to its segment', 'Ou abra qualquer capítulo abaixo para assistir ao trecho exato')}</span></summary>
    <figure class="cap-video cap-video-full">
      <button class="cap-vid-btn" type="button" data-yt-id="${GPP_VIDEO_COMPLETO.youtubeId}" data-yt-start="0" aria-label="${esc(l(GPP_VIDEO_COMPLETO.tituloEn, GPP_VIDEO_COMPLETO.tituloPt))}">
        <img src="${GPP_VIDEO_COMPLETO.poster}" width="960" height="540" loading="lazy" alt="${esc(l(GPP_VIDEO_COMPLETO.tituloEn, GPP_VIDEO_COMPLETO.tituloPt))}">
        <span class="cap-vid-play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Play full book', 'Reproduzir livro completo')} · ${GPP_VIDEO_COMPLETO.duracao}</span></span>
      </button>
    </figure>
  </details>
  <div class="filtros livros-leitor-filtros">
    ${campoBusca(l('Pattern, symptom or term (e.g. cache, pool, dirty flag, quadtree, FSM)', 'Padrão, sintoma ou termo (ex.: cache, pool, dirty flag, quadtree, FSM)'))}
    <select disabled id="parte" aria-label="${l('Book part', 'Parte do livro')}">
      <option value="">${l('All 6 parts', 'Todas as 6 partes')}</option>
      ${opcoes(PARTES_PADROES)}
    </select>
  </div>
  <div class="resultado"><span id="contador" role="status">${PADROES.length} ${l('chapters', 'capítulos')}</span>${limparBtn}</div>
  <div class="bancada">
    <nav class="indice" aria-label="${l('Chapter index', 'Índice dos capítulos')}"></nav>
    <div class="verbetes">
      <div id="correspondencias"></div>
      ${Object.entries(PARTES_PADROES).map(([k, titulo]) => `<section><h2>${titulo}</h2>${PADROES.filter(p => p.parte === k).map(bloco).join('')}</section>`).join('')}
    </div>
  </div>`;

  return shellPagina({
    rota: 'livros/padroes',
    titulo: `Game Programming Patterns · 20 ${l('chapters', 'capítulos')}`,
    descricao: l(
      'All 20 chapters and 19 patterns from Game Programming Patterns (Robert Nystrom) with mechanisms, design decisions, costs and technical links.',
      'Todos os 20 capítulos e 19 padrões de Game Programming Patterns (Robert Nystrom) detalhados em português com decisões de design, custos e conexões técnicas.'
    ),
    estilo,
    classe: 'glossario livro-leitor',
    conteudo,
    ativa: '/livros',
  });
}

// 3. Reusable deep-dive book reader used for GEA, UX/UI, Game Design Theory, Narrative Toolbox, Game Writing & Interactive Storytelling.
function paginaLivroEstruturado(spec, estilo) {
  const { id: bookId, rota, livro, partes, caps, proxRota, proxRotulo, placeholder, desc, videos } = spec;
  const numPartes = Object.keys(partes).length;
  const blocoVideoCap = c => {
    const v = videos?.capitulos?.[c.id];
    if (!v) return '';
    const watch = videos.watchUrl(c.id);
    const label = l(
      `Play animated chapter ${c.num}: ${c.pt} (${v.dur}, Portuguese narration)`,
      `Assistir aula animada do Cap. ${c.num}: ${c.pt} (${v.dur})`
    );
    return `\n      <figure class="cap-video">
      <div class="cap-video-bar">
        <span class="cap-video-tag"><span class="cap-vid-dot" aria-hidden="true"></span>${l('Animated chapter video (pt-BR)', 'Aula animada do capítulo')}</span>
        <span class="cap-video-meta">${v.ts}–${v.endTs} · ${v.dur} · <a href="${watch}" target="_blank" rel="noopener">YouTube ↗</a></span>
      </div>
      <button class="cap-vid-btn" type="button" data-yt-id="${videos.completo.youtubeId}" data-yt-start="${v.start}" data-yt-end="${v.end}" aria-label="${esc(label)}">
        <img src="${v.poster}" width="800" height="450" loading="lazy" alt="${esc(label)}">
        <span class="cap-vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Watch chapter', 'Assistir capítulo')} · ${v.dur}</span></span>
      </button>
    </figure>`;
  };
  const bloco = c => `<details id="${c.id}" data-parte="${c.parte}" data-chaves="${esc([c.pt, c.en, c.foco, c.busca, partes[c.parte]].join(' '))}">
    <summary><strong>${capPref} ${c.num} · ${c.pt}</strong> <span>${c.en} · ${c.paginas}</span></summary>
    <div class="conceito livro-conceito">
      ${emblemaCapitulo(bookId, c, isPt(), (SKILLS_BY_CHAPTER[`${bookId}:${c.id}`] || []).length)}
      <p class="livro-meta"><span class="pe g">${partes[c.parte]}</span> <span class="pe">${c.foco}</span> <span class="mu">${c.paginas}</span></p>
      ${bookId === 'engine' && c.id === 'motor-renderizacao' ? `<div class="deep-cta-banner"><div><strong>${l('Deep Chapter Edition (Steps 1–8 Verified · 168/168 Ledger · 65 Visually Inspected Figures)', 'Edição Profunda do Capítulo (Etapas 1–8 Verificadas · 168/168 Ledger · 65 Figuras Inspecionadas)')}</strong><span class="mu">${l('3-provenance split, 25 redrawn SVGs + 65 ASCII diagrams, HyperFrames explainer, interactive Z-Buffer calculator, cross-book map & 2025–2026 updates.', 'Separação em 3 proveniências, 25 SVGs + 65 diagramas ASCII, explicador HyperFrames, calculadora de Z-Buffer, mapa entre livros e atualizações 2025–2026.')}</span></div><a class="chip chip-acao" href="/livros/engine/motor-renderizacao">${l('Open Deep Chapter →', 'Abrir Capítulo Profundo →')}</a></div>` : ''}
      ${skillBar(bookId, c.id)}
      <p class="intencao">${fmt(c.resumo)}</p>${blocoVideoCap(c)}
      <h3>${iconeExplicacao('diagrama')} ${l('Interactive illustrated concept chart', 'Diagrama visual interativo do conceito')}</h3>
      ${diagramaLivro(c.id, isPt())}
      <h3>${l('Section map & core concepts', 'Mapa das seções e conceitos-chave')}</h3>
      <dl class="secoes-livro">${c.secoes.map(([num, tit, d], i) => `<dt style="--d:${Math.min(i * 45, 250)}ms"><code>${num}</code> ${fmt(tit)}</dt><dd style="--d:${Math.min(i * 45, 250)}ms">${fmt(d)}</dd>`).join('')}</dl>
      <h3>${l('Architecture & operational flow', 'Arquitetura e fluxo prático')}</h3>
      <pre class="esquema"><code>${esc(c.arquitetura)}</code></pre>
      <h3>${l('Production design & engineering decisions', 'Decisões práticas de produção')}</h3>
      <dl class="decisoes">${c.decisoes.map(([q, r]) => `<dt>${fmt(q)}</dt><dd>${fmt(r)}</dd>`).join('')}</dl>
      ${renderTabela(c.tabela)}
      <div class="alerta-armadilha">
        <h3>${iconeExplicacao('evitar')} ${l('Classic production pitfalls', 'Armadilhas clássicas em produção')}</h3>
        <p>${fmt(c.armadilhas)}</p>
      </div>
      <h3>${l('Connections in the library', 'Conexões na biblioteca')}</h3>
      <div class="conexoes-livro">
        ${c.padroes?.length ? `<div><span class="trilha-rotulo">Game Programming Patterns</span>${linksPadroes(c.padroes)}</div>` : ''}
        ${c.engine?.length ? `<div><span class="trilha-rotulo">Game Engine Architecture</span>${linksEngine(c.engine)}</div>` : ''}
        ${c.fichas?.length ? `<div><span class="trilha-rotulo">${l('Visual techniques', 'Técnicas visuais')}</span>${linksFichas(c.fichas)}</div>` : ''}
        ${c.termos?.length ? `<div><span class="trilha-rotulo">${l('Glossary experiments', 'Experimentos do glossário')}</span>${linksTermos(c.termos)}</div>` : ''}
      </div>
      <div class="referencia">
        <a href="/prompts#${c.prompt}">${l('Build prompt', 'Montar prompt')} · ${nomePrompt(c.prompt)} →</a>
        <a href="#${c.id}">${l('Link to this chapter', 'Link deste capítulo')}</a>
      </div>
    </div>
  </details>`;

  const bkSkillsCount = SKILLS_DADOS.filter(s => s.book === bookId).length;
  const bkTablesCount = caps.filter(c => c.tabela).length;
  const vidCount = videos ? Object.keys(videos.capitulos).length : 0;
  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('All 9 books', 'Todos os 9 livros'))}<a class="topo" href="${proxRota}">${proxRotulo}</a></nav>
  <header class="livro-heroi">
    ${capaLivro(bookId, isPt(), true)}
    <div class="livro-heroi-info">
      <div class="livro-meta"><span class="pe g">${caps.length} ${l('chapters', 'capítulos')}</span>${videos ? ` <span class="pe">▶ ${vidCount} ${l(`videos · ${videos.completo.minutos}`, `vídeos · ${videos.completo.minutos}`)}</span>` : ''} <span class="pe">${bkSkillsCount} Agent Skills</span>${bkTablesCount ? ` <span class="pe">${bkTablesCount} ${l('matrices', 'tabelas')}</span>` : ''}</div>
      <h1>${livro.titulo}</h1>
      <p class="mu">${livro.autor} · ${livro.edicao}</p>
      <div class="livro-heroi-acoes">${videos ? `\n        <a class="chip chip-yt" href="${videos.completo.url}" target="_blank" rel="noopener">▶ ${l(`Full book video on YouTube (${videos.completo.minutos}) ↗`, `Livro completo no YouTube (${videos.completo.minutos}) ↗`)}</a>` : ''}
        <a class="chip" href="/${rota}.md" data-raw>${l('Raw Markdown (.md)', 'Markdown puro (.md)')}</a>
        <a class="chip" href="/skills#livro=${bookId}">${l(`Browse ${bkSkillsCount} Agent Skills →`, `Ver ${bkSkillsCount} Agent Skills →`)}</a>
        <a class="chip" href="${livro.url}" target="_blank" rel="noopener">${l('Publisher / book page ↗', 'Página do livro ↗')}</a>
      </div>
    </div>
  </header>${videos ? `
  <details class="livro-video-completo">
    <summary><strong>▶ ${l(`Watch the full illustrated book (all ${vidCount} chapters · ${videos.completo.duracao} · pt-BR)`, `Assistir ao livro completo ilustrado (todos os ${vidCount} capítulos · ${videos.completo.duracao})`)}</strong> <span class="mu">${l('Or open any chapter below to jump straight to its segment', 'Ou abra qualquer capítulo abaixo para assistir ao trecho exato')}</span></summary>
    <figure class="cap-video cap-video-full">
      <button class="cap-vid-btn" type="button" data-yt-id="${videos.completo.youtubeId}" data-yt-start="0" aria-label="${esc(l(videos.completo.tituloEn, videos.completo.tituloPt))}">
        <img src="${videos.completo.poster}" width="960" height="540" loading="lazy" alt="${esc(l(videos.completo.tituloEn, videos.completo.tituloPt))}">
        <span class="cap-vid-play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Play full book', 'Reproduzir livro completo')} · ${videos.completo.duracao}</span></span>
      </button>
    </figure>
  </details>` : ''}
  <div class="filtros livros-leitor-filtros">
    ${campoBusca(placeholder)}
    <select disabled id="parte" aria-label="${l('Book part', 'Parte do livro')}">
      <option value="">${l(`All ${numPartes} parts`, `Todas as ${numPartes} partes`)}</option>
      ${opcoes(partes)}
    </select>
  </div>
  <div class="resultado"><span id="contador" role="status">${caps.length} ${l('chapters', 'capítulos')}</span>${limparBtn}</div>
  <div class="bancada">
    <nav class="indice" aria-label="${l('Chapter index', 'Índice dos capítulos')}"></nav>
    <div class="verbetes">
      <div id="correspondencias"></div>
      ${Object.entries(partes).map(([k, titulo]) => `<section><h2>${titulo}</h2>${caps.filter(c => c.parte === k).map(bloco).join('')}</section>`).join('')}
    </div>
  </div>`;

  return shellPagina({
    rota,
    titulo: `${livro.titulo} · ${caps.length} ${l('chapters', 'capítulos')}`,
    descricao: desc,
    estilo,
    classe: 'glossario livro-leitor',
    conteudo,
    ativa: '/livros',
  });
}

export const paginaEngine = estilo => paginaLivroEstruturado(EXTRA_MAP['engine'], estilo);
export const paginaUxUi = estilo => paginaLivroEstruturado(EXTRA_MAP['ux-ui'], estilo);
export const paginaTeoria = estilo => paginaLivroEstruturado(EXTRA_MAP['teoria'], estilo);
export const paginaNarrativa = estilo => paginaLivroEstruturado(EXTRA_MAP['narrativa'], estilo);
export const paginaEscrita = estilo => paginaLivroEstruturado(EXTRA_MAP['escrita'], estilo);
export const paginaStorytelling = estilo => paginaLivroEstruturado(EXTRA_MAP['storytelling'], estilo);
