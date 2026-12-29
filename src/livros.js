// Bilingual book hub (/livros) and deep-dive chapter readers (/livros/padroes, /livros/engine),
// plus bidirectional cross-links for visual techniques (/t/:id) and glossary terms (/glossario).
import {
  ENGINE, ENGINE_MAP, LIVRO_ENGINE, LIVRO_PADROES, PADROES, PADROES_MAP,
  PARTES_ENGINE, PARTES_PADROES, ids, l, lang, situacoes, termos
} from './textos.js';
import { cabecalho, voltar } from './guia.js';
import { livros as livrosDesign } from './design/leitura.js';
import { marca } from './navegacao.js';
import { diagramaLivro } from './livros-diagramas.js';
import { SKILL_BY_CHAPTER, SKILLS_BY_CHAPTER, SKILLS_DADOS } from './skills-dados.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';
const TERMOS_MAP = Object.fromEntries(termos.map(t => [t.id, t]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])\*([^*]+)\*/g, '$1<em>$2</em>');
const nomePrompt = id => situacoes[id]?.[0] || ids[id]?.[2] || id;
const isPt = () => lang === 'pt-BR';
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
    fichas: ['pbr', 'ibl', 'sombra', 'aa', 'aces', 'bruma', 'rayleigh'],
    termos: ['profundidade', 'z-fighting', 'pbr', 'hdr', 'taa', 'deformacao'],
    prompt: 'texturas-gpu',
  },
];

const campoBusca = placeholder => `<div class="pesquisa">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
  <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${placeholder}" placeholder="${placeholder}">
  <kbd aria-hidden="true">/</kbd></div>`;

const limparBtn = `<button type="button" id="limpar" hidden>${l('Clear search and filters', 'Limpar busca e filtros')}</button>`;
const opcoes = obj => Object.entries(obj).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
const capPref = l('Ch.', 'Cap.');

const linksFichas = lista => lista.filter(id => ids[id]).map(id => `<a class="chip" href="/t/${id}">${ids[id][2]}</a>`).join('');
const linksTermos = lista => lista.filter(id => TERMOS_MAP[id]).map(id => `<a class="chip" href="/glossario#${id}">${TERMOS_MAP[id].pt}</a>`).join('');
const linksPadroes = lista => lista.filter(id => PADROES_MAP[id]).map(id => `<a class="chip" href="/livros/padroes#${id}">${capPref} ${PADROES_MAP[id].num} · ${PADROES_MAP[id].pt}</a>`).join('');
const linksEngine = lista => lista.filter(id => ENGINE_MAP[id]).map(id => `<a class="chip" href="/livros/engine#${id}">${capPref} ${ENGINE_MAP[id].num} · ${ENGINE_MAP[id].pt}</a>`).join('');

// Unified Mastery Bar shown on technique pages (/t/:id): Visual -> Lab -> Book -> Skill -> Prompt.
// Ranks matches by specificity (exact id -> primary ficha -> non-intro chapter) so links feel hand-curated.
export function barraMestriaFicha(id) {
  const termo = termos
    .filter(t => t.fichas.includes(id))
    .sort((a, b) => (b.id === id) - (a.id === id) || (b.fichas[0] === id) - (a.fichas[0] === id) || a.fichas.length - b.fichas.length)[0];
  const candidatos = [
    ...PADROES.filter(x => x.fichas.includes(id)).map(x => ({ book: 'padroes', item: x, label: `GPP ${capPref} ${x.num}`, href: `/livros/padroes#${x.id}` })),
    ...ENGINE.filter(x => x.fichas.includes(id)).map(x => ({ book: 'engine', item: x, label: `GEA ${capPref} ${x.num}`, href: `/livros/engine#${x.id}` })),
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
  const es = ENGINE.filter(e => e.fichas.includes(id));
  if (!ps.length && !es.length) return '';
  return `<section class="contexto livros-ficha"><h2>${l('In the engineering books', 'Nos livros de engenharia')}</h2>
    ${ps.map(p => `<details><summary>${capPref} ${p.num} · ${p.pt} <span>Game Programming Patterns · ${p.en}</span></summary><p>${fmt(p.intencao)}</p><a href="/livros/padroes#${p.id}">${l('Read full chapter', 'Ler capítulo completo')}</a></details>`).join('')}
    ${es.map(e => `<details><summary>${capPref} ${e.num} · ${e.pt} <span>Game Engine Architecture · ${e.paginas}</span></summary><p>${fmt(e.resumo)}</p><a href="/livros/engine#${e.id}">${l('Read chapter & sections', 'Ler capítulo e seções')}</a></details>`).join('')}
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
  'LLM &amp; Agent access: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/' + rota + '.md" data-raw>Raw Markdown</a> · <a href="/skills">' + SKILLS_DADOS.length + ' Agent Skills (agentskills.io)</a>.',
  'Acesso para LLMs e Agentes: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/' + rota + '.md" data-raw>Markdown puro</a> · <a href="/skills">' + SKILLS_DADOS.length + ' Agent Skills (agentskills.io)</a>.'
)}</p></footer>
</main>
<script src="/comum.js"></script><script type="module" src="/livros-busca.js"></script></body></html>`;
}

// 1. Unified Books Hub (/livros and /pt/livros) covering all 4 books in the library + 6 engineering tracks + 36 searchable chapters.
export function paginaLivros(estilo) {
  const todos = [
    ...PADROES.map(p => ({
      livro: 'padroes',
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
    ...ENGINE.map(e => ({
      livro: 'engine',
      rota: `/livros/engine#${e.id}`,
      num: e.num,
      parte: PARTES_ENGINE[e.parte],
      paginas: e.paginas,
      pt: e.pt,
      en: e.en,
      resumo: e.resumo,
      trilhas: TRILHAS.filter(t => t.engine.includes(e.id)).map(t => t.id).join(' '),
      busca: [e.pt, e.en, e.foco, e.resumo, e.busca, PARTES_ENGINE[e.parte], e.secoes.map(s => s[1]).join(' '), 'gea gregory engine'].join(' '),
    })),
  ];

  const trilhasOpcoes = Object.fromEntries(TRILHAS.map(t => [t.id, t.titulo]));
  const conteudo = `
  ${voltar('/', l('Library', 'Biblioteca'))}
  <h1>${l('Books, architecture & patterns', 'Livros, arquitetura e padrões')}</h1>
  <p class="intro-livros">${l(
    `Every chapter from <strong>${LIVRO_PADROES.titulo}</strong> (${PADROES.length} chapters) and <strong>${LIVRO_ENGINE.titulo}</strong> (${ENGINE.length} chapters), organized by book, subsystem and real engineering problem — alongside the interactive Game Design book studies.`,
    `Todo o conteúdo estruturado de <strong>${LIVRO_PADROES.titulo}</strong> (${PADROES.length} capítulos) e <strong>${LIVRO_ENGINE.titulo}</strong> (${ENGINE.length} capítulos), organizado por livro, subsistema e problema prático — ao lado dos estudos interativos de Game Design.`
  )}</p>

  <h2 class="livros-secao-titulo">${l('Engine & programming architecture', 'Arquitetura de motores e padrões')}</h2>
  ${diagramaLivro('hub-livros', isPt())}
  <div class="livros-grade livros-grade-3 livros-destaque">
    <a class="livro-cartao" href="/livros/padroes">
      <span class="livro-tag">${l(`Book 1 · ${PADROES.length} chapters · 19 patterns`, `Livro 1 · ${PADROES.length} capítulos · 19 padrões`)}</span>
      <strong>${LIVRO_PADROES.titulo}</strong>
      <span class="mu">${LIVRO_PADROES.autor} · ${LIVRO_PADROES.edicao}</span>
      <span class="livro-cta">${l('Open all 20 chapters →', 'Abrir todos os 20 capítulos →')}</span>
    </a>
    <a class="livro-cartao" href="/livros/engine">
      <span class="livro-tag">${l(`Book 2 · ${ENGINE.length} chapters · 1,018 pages`, `Livro 2 · ${ENGINE.length} capítulos · 1.018 páginas`)}</span>
      <strong>${LIVRO_ENGINE.titulo}</strong>
      <span class="mu">${LIVRO_ENGINE.autor} · ${LIVRO_ENGINE.edicao}</span>
      <span class="livro-cta">${l('Open all 16 chapters →', 'Abrir todos os 16 capítulos →')}</span>
    </a>
    <a class="livro-cartao" href="/skills">
      <span class="livro-tag">${l(`AI Agents · ${SKILLS_DADOS.length} SKILL.md files`, `Agentes IA · ${SKILLS_DADOS.length} arquivos SKILL.md`)}</span>
      <strong>${l('Shareable Agent Skills', 'Agent Skills Compartilháveis')}</strong>
      <span class="mu">${l('Every chapter packaged in agentskills.io format with triggers, gotchas, validation gates, SVG diagrams & llms.txt.', 'Cada capítulo empacotado no padrão agentskills.io com gatilhos, armadilhas, portões de validação, diagramas SVG e llms.txt.')}</span>
      <span class="livro-cta">${l(`Browse & download ${SKILLS_DADOS.length} skills →`, `Explorar e baixar ${SKILLS_DADOS.length} skills →`)}</span>
    </a>
  </div>

  <h2 class="livros-secao-titulo">${l('Game design & game feel (interactive chapters)', 'Game design e game feel (capítulos interativos)')}</h2>
  <div class="livros-grade">
    ${livrosDesign.map(b => `<a class="livro-cartao" href="/design#${b.id}">
      <span class="livro-tag">${b.capitulos.length} ${l('playable chapters', 'capítulos jogáveis')}</span>
      <strong>${b.nome}</strong>
      <span class="mu">${b.autor} · ${b.resumo}</span>
      <span class="livro-cta">${l('Open chapter index →', 'Abrir índice de capítulos →')}</span>
    </a>`).join('')}
  </div>

  <section id="trilhas" class="trilhas-bloco">
    <h2>${l('Start from the engineering problem', 'Comece pelo problema que você quer resolver')}</h2>
    <div class="trilhas-grade">
      ${TRILHAS.map(t => `<article class="trilha" id="trilha-${t.id}">
        <h3>${t.titulo}</h3>
        <p class="mu">${t.resumo}</p>
        <div class="trilha-links">
          <span class="trilha-rotulo">${l('Patterns (GPP)', 'Padrões (GPP)')}</span><div>${linksPadroes(t.padroes)}</div>
          <span class="trilha-rotulo">Engine (GEA)</span><div>${linksEngine(t.engine)}</div>
          <span class="trilha-rotulo">${l('Visuals & glossary', 'Visual e glossário')}</span><div>${linksFichas(t.fichas)}${linksTermos(t.termos)}</div>
        </div>
        <a class="atalho-prompt" href="/prompts#${t.prompt}">${l('Build prompt', 'Montar prompt')} · ${nomePrompt(t.prompt)} →</a>
      </article>`).join('')}
    </div>
  </section>

  <section id="catalogo-livros" class="catalogo-livros">
    <h2>${l(`Search all ${todos.length} engineering chapters`, `Buscar em todos os ${todos.length} capítulos`)}</h2>
    <div class="filtros livros-filtros">
      ${campoBusca(l('Pattern, subsystem, acronym or symptom (e.g. SoA, ASTC, BVH, pool, streaming)', 'Padrão, subsistema, sigla ou sintoma (ex.: SoA, ASTC, BVH, pool, streaming)'))}
      <select disabled id="livro" aria-label="${l('Book', 'Livro')}">
        <option value="">${l('Both engineering books', 'Os dois livros')}</option>
        <option value="padroes">Game Programming Patterns (20)</option>
        <option value="engine">Game Engine Architecture (16)</option>
      </select>
      <select disabled id="trilha" aria-label="${l('Study track', 'Trilha de estudo')}">
        <option value="">${l('All tracks', 'Todas as trilhas')}</option>
        ${opcoes(trilhasOpcoes)}
      </select>
    </div>
    <div class="resultado"><span id="contador" role="status">${todos.length} ${l('chapters', 'capítulos')}</span>${limparBtn}</div>
    <div class="lista-capitulos">
      ${todos.map(item => `<a class="cap-linha" href="${item.rota}" data-livro="${item.livro}" data-trilhas="${item.trilhas}" data-chaves="${esc(item.busca)}">
        <span class="cap-meta"><span class="pe g">${item.livro === 'padroes' ? 'GPP' : 'GEA'} ${capPref} ${item.num}</span> <span class="mu">${item.parte} · ${item.paginas}</span></span>
        <strong>${item.pt}</strong>
        <span class="cap-en">${item.en}</span>
        <span class="cap-resumo">${fmt(item.resumo)}</span>
      </a>`).join('')}
    </div>
  </section>`;

  return shellPagina({
    rota: 'livros',
    titulo: l('Books, architecture & patterns', 'Livros, arquitetura e padrões'),
    descricao: l(
      'Structured reference of all 20 chapters of Game Programming Patterns and 16 chapters of Game Engine Architecture, connected to visual techniques and interactive labs.',
      'Guia completo em português dos 20 capítulos de Game Programming Patterns e dos 16 capítulos de Game Engine Architecture, conectados às técnicas visuais e ao laboratório.'
    ),
    estilo,
    classe: 'livros-hub',
    conteudo,
    ativa: '/livros',
  });
}

// 2. Game Programming Patterns reader (/livros/padroes and /pt/livros/padroes)
export function paginaPadroes(estilo) {
  const bloco = p => `<details id="${p.id}" data-parte="${p.parte}" data-chaves="${esc([p.pt, p.en, p.foco, p.intencao, p.busca, PARTES_PADROES[p.parte]].join(' '))}">
    <summary><strong>${capPref} ${p.num} · ${p.pt}</strong> <span>${p.en} · ${p.paginas}</span></summary>
    <div class="conceito livro-conceito">
      <p class="livro-meta"><span class="pe g">${PARTES_PADROES[p.parte]}</span> <span class="pe">${p.foco}</span> <span class="mu">${p.paginas}</span></p>
      ${skillBar('padroes', p.id)}
      <p class="intencao">${fmt(p.intencao)}</p>
      <h3>${l('Visual architecture diagram', 'Diagrama visual da arquitetura')}</h3>
      ${diagramaLivro(p.id, isPt())}
      <h3>${l('How it works in practice', 'Como funciona na prática')}</h3>
      ${p.comoFunciona.map(par => `<p>${fmt(par)}</p>`).join('')}
      <h3>${l('Structure & flow', 'Estrutura e fluxo')}</h3>
      <pre class="esquema"><code>${esc(p.mecanismo)}</code></pre>
      <div class="livro-duas">
        <div><h3>${l('When to use it', 'Quando usar')}</h3><p>${fmt(p.quandoUsar)}</p></div>
        <div><h3>${l('When to avoid & pitfalls', 'Quando evitar e armadilhas')}</h3><p>${fmt(p.evitar)}</p></div>
      </div>
      <h3>${l('Design decisions in the chapter', 'Decisões de design do capítulo')}</h3>
      <dl class="decisoes">${p.decisoes.map(([q, r]) => `<dt>${fmt(q)}</dt><dd>${fmt(r)}</dd>`).join('')}</dl>
      ${renderTabela(p.tabela)}
      <div class="livro-duas">
        <div><h3>${l('Cost & trade-off', 'Custo e trade-off')}</h3><p>${fmt(p.custo)}</p></div>
        <div><h3>${l('How to verify in your game', 'Como conferir no jogo')}</h3><p>${fmt(p.verNoJogo)}</p></div>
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

  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('Books & architecture', 'Livros e arquitetura'))}<a class="topo" href="/livros/engine">Game Engine Architecture (16 ${l('ch.', 'caps.')}) →</a></nav>
  <h1>${LIVRO_PADROES.titulo}</h1>
  <p class="mu">${LIVRO_PADROES.autor} · ${LIVRO_PADROES.edicao} · <a href="${LIVRO_PADROES.url}" target="_blank" rel="noopener">${l('Original web book ↗', 'Versão web original ↗')}</a></p>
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

// 3. Game Engine Architecture reader (/livros/engine and /pt/livros/engine)
export function paginaEngine(estilo) {
  const bloco = c => `<details id="${c.id}" data-parte="${c.parte}" data-chaves="${esc([c.pt, c.en, c.foco, c.busca, PARTES_ENGINE[c.parte]].join(' '))}">
    <summary><strong>${capPref} ${c.num} · ${c.pt}</strong> <span>${c.en} · ${c.paginas}</span></summary>
    <div class="conceito livro-conceito">
      <p class="livro-meta"><span class="pe g">${PARTES_ENGINE[c.parte]}</span> <span class="pe">${c.foco}</span> <span class="mu">${c.paginas}</span></p>
      ${skillBar('engine', c.id)}
      <p class="intencao">${fmt(c.resumo)}</p>
      <h3>${l('Visual subsystem diagram', 'Diagrama visual do subsistema')}</h3>
      ${diagramaLivro(c.id, isPt())}
      <h3>${l('Section map & core concepts', 'Mapa das seções e conceitos-chave')}</h3>
      <dl class="secoes-livro">${c.secoes.map(([num, tit, desc]) => `<dt><code>${num}</code> ${fmt(tit)}</dt><dd>${fmt(desc)}</dd>`).join('')}</dl>
      <h3>${l('Subsystem architecture & flow', 'Arquitetura e fluxo do subsistema')}</h3>
      <pre class="esquema"><code>${esc(c.arquitetura)}</code></pre>
      <h3>${l('Production architecture decisions', 'Decisões arquiteturais de produção')}</h3>
      <dl class="decisoes">${c.decisoes.map(([q, r]) => `<dt>${fmt(q)}</dt><dd>${fmt(r)}</dd>`).join('')}</dl>
      ${renderTabela(c.tabela)}
      <h3>${l('Classic production pitfalls', 'Armadilhas clássicas em produção')}</h3>
      <p>${fmt(c.armadilhas)}</p>
      <h3>${l('Connections in the library', 'Conexões na biblioteca')}</h3>
      <div class="conexoes-livro">
        ${c.padroes.length ? `<div><span class="trilha-rotulo">Game Programming Patterns</span>${linksPadroes(c.padroes)}</div>` : ''}
        ${c.fichas.length ? `<div><span class="trilha-rotulo">${l('Visual techniques', 'Técnicas visuais')}</span>${linksFichas(c.fichas)}</div>` : ''}
        ${c.termos.length ? `<div><span class="trilha-rotulo">${l('Glossary experiments', 'Experimentos do glossário')}</span>${linksTermos(c.termos)}</div>` : ''}
      </div>
      <div class="referencia">
        <a href="/prompts#${c.prompt}">${l('Build prompt', 'Montar prompt')} · ${nomePrompt(c.prompt)} →</a>
        <a href="#${c.id}">${l('Link to this chapter', 'Link deste capítulo')}</a>
      </div>
    </div>
  </details>`;

  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('Books & architecture', 'Livros e arquitetura'))}<a class="topo" href="/livros/padroes">Game Programming Patterns (20 ${l('ch.', 'caps.')}) →</a></nav>
  <h1>${LIVRO_ENGINE.titulo}</h1>
  <p class="mu">${LIVRO_ENGINE.autor} · ${LIVRO_ENGINE.edicao} · <a href="${LIVRO_ENGINE.url}" target="_blank" rel="noopener">${l('Official book site ↗', 'Site oficial do livro ↗')}</a></p>
  <div class="filtros livros-leitor-filtros">
    ${campoBusca(l('Subsystem, section or term (e.g. allocator, ASTC, Job System, Early-Z, BVH, Handle)', 'Subsistema, seção ou termo (ex.: allocator, ASTC, Job System, Early-Z, BVH, Handle)'))}
    <select disabled id="parte" aria-label="${l('Book part', 'Parte do livro')}">
      <option value="">${l('All 5 parts', 'Todas as 5 partes')}</option>
      ${opcoes(PARTES_ENGINE)}
    </select>
  </div>
  <div class="resultado"><span id="contador" role="status">${ENGINE.length} ${l('chapters', 'capítulos')}</span>${limparBtn}</div>
  <div class="bancada">
    <nav class="indice" aria-label="${l('Chapter index', 'Índice dos capítulos')}"></nav>
    <div class="verbetes">
      <div id="correspondencias"></div>
      ${Object.entries(PARTES_ENGINE).map(([k, titulo]) => `<section><h2>${titulo}</h2>${ENGINE.filter(c => c.parte === k).map(bloco).join('')}</section>`).join('')}
    </div>
  </div>`;

  return shellPagina({
    rota: 'livros/engine',
    titulo: `Game Engine Architecture · 16 ${l('chapters', 'capítulos')}`,
    descricao: l(
      'All 16 chapters and core sections of Game Engine Architecture 2nd Edition (Jason Gregory) with subsystem diagrams, trade-offs and technical cross-links.',
      'Todos os 16 capítulos e seções críticas de Game Engine Architecture 2ª Edição (Jason Gregory) detalhados em português com diagramas, trade-offs e conexões práticas.'
    ),
    estilo,
    classe: 'glossario livro-leitor',
    conteudo,
    ativa: '/livros',
  });
}
