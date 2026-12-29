// Agent Skills (https://agentskills.io/skill-creation/best-practices) generator,
// bilingual web pages (/skills, /skills/<slug>), raw SKILL.md + references/chapter.md,
// manifest.json, and LLM-readable Markdown twins (/llms.txt, /llms-full.txt, *.md).
import fs from 'node:fs';
import {
  DETALHES, ENGINE, ENGINE_MAP, LIVRO_ENGINE, LIVRO_PADROES, PADROES, PADROES_MAP,
  PARTES_ENGINE, PARTES_PADROES, PESOS, TECNICAS, ids, l, lang, oficina, situacoes, termos
} from './textos.js';
import { cabecalho, voltar } from './guia.js';
import { marca } from './navegacao.js';
import { diagramaLivro } from './livros-diagramas.js';
import { DOMINIOS_SKILLS, SKILLS_DADOS, SKILLS_MAP } from './skills-dados.js';
import { renderOrcamentoMarkdown } from './orcamento.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';
const TERMOS_MAP = Object.fromEntries(termos.map(t => [t.id, t]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replaceAll('"', '&quot;');
const fmt = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])\*([^*]+)\*/g, '$1<em>$2</em>');
const yamlQuote = s => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
const nomePrompt = id => situacoes[id]?.[0] || ids[id]?.[2] || id;
const pt = () => lang === 'pt-BR';

const chapterOf = s => (s.book === 'padroes' ? PADROES_MAP[s.chapterId] : ENGINE_MAP[s.chapterId]);
const bookTitleOf = s => (s.book === 'padroes' ? LIVRO_PADROES.titulo : `${LIVRO_ENGINE.titulo} (2nd ed.)`);
const bookRouteOf = s => (s.book === 'padroes' ? `/livros/padroes#${s.chapterId}` : `/livros/engine#${s.chapterId}`);
const domainLabel = (key, isPt = pt()) => (DOMINIOS_SKILLS[key] || [key, key])[isPt ? 1 : 0];

// Generate spec-compliant agentskills.io SKILL.md (universal English, <300 lines, 1-level reference).
export function renderSkillMarkdown(skill, enPadroesMap, enEngineMap, enIds, enTermosMap, enPartesPadroes, enPartesEngine) {
  const ch = skill.book === 'padroes' ? enPadroesMap[skill.chapterId] : enEngineMap[skill.chapterId];
  const bookLabel = skill.book === 'padroes'
    ? 'Game Programming Patterns (Robert Nystrom)'
    : 'Game Engine Architecture, 2nd Ed. (Jason Gregory)';
  const partLabel = skill.book === 'padroes' ? enPartesPadroes[ch.parte] : enPartesEngine[ch.parte];
  const pageUrl = `${URL_BASE}/skills/${skill.name}`;
  const rawUrl = `${URL_BASE}/skills/${skill.name}/SKILL.md`;
  const chapterUrl = `${URL_BASE}${bookRouteOf(skill)}`;
  const relTech = (ch.fichas || []).filter(id => enIds[id]).map(id => `- [${enIds[id][2]}](${URL_BASE}/t/${id}.md)`).join('\n');
  const relTerms = (ch.termos || []).filter(id => enTermosMap[id]).map(id => `- ${enTermosMap[id].pt} (${URL_BASE}/glossario#${id})`).join('\n');

  const lines = [
    '---',
    `name: ${skill.name}`,
    `description: ${yamlQuote(skill.description)}`,
    'license: MIT',
    'metadata:',
    '  author: tupizz/tecnicas-visuais-jogos',
    '  version: "1.0.0"',
    `  source_book: ${yamlQuote(bookLabel)}`,
    `  source_chapter: ${yamlQuote(`Ch. ${ch.num}: ${ch.pt}`)}`,
    `  source_pages: ${yamlQuote(ch.paginas)}`,
    `  domain: ${yamlQuote(skill.domain)}`,
    `  part: ${yamlQuote(partLabel)}`,
    `  canonical_url: ${yamlQuote(pageUrl)}`,
    `  raw_url: ${yamlQuote(rawUrl)}`,
    '---',
    '',
    `# ${skill.title}`,
    '',
    `> Source: **${bookLabel}** — Ch. ${ch.num} (${ch.paginas}).`,
    `> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.`,
    '',
    '## Default recommendation',
    '',
    skill.defaultRule,
    '',
    '## Workflow checklist',
    '',
    'Progress:',
    ...skill.checklist.map((step, i) => `- [ ] Step ${i + 1}: ${step}`),
    '',
    '## Structural blueprint',
    '',
    '```text',
    skill.blueprint,
    '```',
    '',
    '## Gotchas & LLM anti-patterns',
    '',
    ...skill.gotchas.map(g => `- ${g}`),
    '',
    '## Validation loop & acceptance gate',
    '',
    '1. Apply the pattern behind a clean module boundary.',
    `2. Run verification: ${skill.validation}`,
    '3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.',
    '',
    '## Why this matters in the AI era',
    '',
    skill.aiEraTip,
    '',
    '## Related library references',
    '',
    `- Full interactive chapter: ${chapterUrl}`,
    `- Detailed chapter reference: [references/chapter.md](references/chapter.md)`,
    ...(relTech ? ['', '### Visual techniques', relTech] : []),
    ...(relTerms ? ['', '### Interactive glossary labs', relTerms] : []),
    '',
  ];
  return lines.join('\n');
}

// Generate 1-level-deep progressive-disclosure reference (references/chapter.md) from book data.
export function renderChapterReferenceMarkdown(skill, enPadroesMap, enEngineMap, enPartesPadroes, enPartesEngine) {
  const isGpp = skill.book === 'padroes';
  const ch = isGpp ? enPadroesMap[skill.chapterId] : enEngineMap[skill.chapterId];
  const bookTitle = isGpp ? 'Game Programming Patterns — Robert Nystrom' : 'Game Engine Architecture (2nd ed.) — Jason Gregory';
  const partName = isGpp ? enPartesPadroes[ch.parte] : enPartesEngine[ch.parte];

  const out = [
    `# Ch. ${ch.num}: ${ch.pt}`,
    '',
    `- **Book:** ${bookTitle}`,
    `- **Part:** ${partName}`,
    `- **Pages:** ${ch.paginas}`,
    `- **Focus:** ${ch.foco}`,
    `- **Skill:** \`${skill.name}\` (${URL_BASE}/skills/${skill.name}/SKILL.md)`,
    `- **Interactive web page:** ${URL_BASE}${bookRouteOf(skill)}`,
    '',
  ];

  const mdTable = tab => tab ? [
    `## ${tab.titulo}`,
    '',
    `| ${tab.colunas.join(' | ')} |`,
    `| ${tab.colunas.map(() => '---').join(' | ')} |`,
    ...tab.linhas.map(row => `| ${row.join(' | ')} |`),
    '',
  ] : [];

  if (isGpp) {
    out.push('## Core intent', '', ch.intencao, '', '## How it works in practice', '');
    for (const p of ch.comoFunciona) out.push(p, '');
    out.push('## Structure & flow', '', '```text', ch.mecanismo, '```', '');
    out.push('## When to use', '', ch.quandoUsar, '', '## When to avoid & pitfalls', '', ch.evitar, '');
    out.push('## Design decisions in the chapter', '');
    for (const [q, a] of ch.decisoes) out.push(`### ${q}`, '', a, '');
    out.push(...mdTable(ch.tabela));
    out.push('## Cost & verification', '', `- **Cost / trade-off:** ${ch.custo}`, `- **How to verify:** ${ch.verNoJogo}`, '');
  } else {
    out.push('## Chapter summary', '', ch.resumo, '', '## Section map & key mechanics', '');
    for (const [sec, title, desc] of ch.secoes) out.push(`### ${sec} — ${title}`, '', desc, '');
    out.push('## Architecture & data flow', '', '```text', ch.arquitetura, '```', '');
    out.push('## Key engineering decisions', '');
    for (const [q, a] of ch.decisoes) out.push(`### ${q}`, '', a, '');
    out.push(...mdTable(ch.tabela));
    out.push('## Common pitfalls', '', ch.armadilhas, '');
  }
  return out.join('\n');
}

function shellSkillPage({ rota, titulo, descricao, estilo, classe, conteudo, mdPath }) {
  const can = `${URL_BASE}/${rota}`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)} · ${marca}</title>
<meta name="description" content="${escAttr(descricao)}"><link rel="canonical" href="${can}">
<link rel="alternate" type="text/markdown" href="${URL_BASE}${mdPath}">
<meta property="og:title" content="${escAttr(titulo)} · ${marca}"><meta property="og:description" content="${escAttr(descricao)}"><meta property="og:image" content="${URL_BASE}/og.jpg"><meta property="og:url" content="${can}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="${classe}">
${cabecalho('/skills')}
${conteudo}
<footer class="mu"><p>${l(
  `All ${SKILLS_DADOS.length} skills follow the open <a href="https://agentskills.io/skill-creation/best-practices" target="_blank" rel="noopener">agentskills.io</a> specification (MIT license). For LLMs &amp; crawlers: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/llms-full.txt" data-raw>llms-full.txt</a> · <a href="/skills/manifest.json" data-raw>manifest.json</a>.`,
  `Todas as ${SKILLS_DADOS.length} skills seguem a especificação aberta <a href="https://agentskills.io/skill-creation/best-practices" target="_blank" rel="noopener">agentskills.io</a> (licença MIT). Para LLMs e agentes: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/llms-full.txt" data-raw>llms-full.txt</a> · <a href="/skills/manifest.json" data-raw>manifest.json</a>.`
)}</p></footer>
</main><script src="/comum.js"></script><script type="module" src="/skills-busca.js"></script></body></html>`;
}

// 1. Skills Hub (/skills and /pt/skills)
export function paginaSkillsHub(estilo) {
  const isPt = pt();
  const dominiosOpcoes = Object.entries(DOMINIOS_SKILLS)
    .map(([k, [en, br]]) => `<option value="${k}">${isPt ? br : en}</option>`).join('');

  const cards = SKILLS_DADOS.map(s => {
    const ch = chapterOf(s);
    const labelBook = s.book === 'padroes' ? 'GPP' : 'GEA';
    const title = isPt ? s.titlePt : s.title;
    const keys = [s.name, s.title, s.titlePt, s.description, s.defaultRule, ch.pt, ch.en, ch.busca, s.domain].join(' ');
    return `<article class="skill-card" data-livro="${s.book}" data-dominio="${s.domain}" data-chaves="${escAttr(keys)}">
      <div class="cap-meta">
        <span class="pe g">${labelBook} ${l('Ch.', 'Cap.')} ${ch.num}</span>
        ${s.specialty ? `<span class="pe">${l('Deep-Dive', 'Avançada')}</span>` : ''}
        <span class="pe">${domainLabel(s.domain, isPt)}</span>
        <span class="mu">${ch.paginas}</span>
      </div>
      <h3><a href="/skills/${s.name}">${esc(title)}</a></h3>
      <p class="skill-slug"><code>${s.name}/SKILL.md</code></p>
      <p class="cap-resumo">${esc(s.description)}</p>
      <div class="skill-acoes">
        <label class="pack-check"><input type="checkbox" data-pack="${s.name}"><span>${l('In pack', 'No pacote')}</span></label>
        <a class="mais" href="/skills/${s.name}">${l('Open →', 'Abrir →')}</a>
        <a class="chip" href="/skills/${s.name}/SKILL.md" data-raw>SKILL.md</a>
        <a class="chip" href="/skills/${s.name}/SKILL.md" download="${s.name}-SKILL.md" data-raw>${l('Download', 'Baixar')}</a>
      </div>
    </article>`;
  }).join('');

  const defaultPackCmd = `for s in data-locality-soa-cache object-pool-zero-alloc spatial-partition-indexing flyweight-shared-state rendering-pipeline-culling-pbr occlusion-visibility-culling large-world-floating-origin world-streaming-handles-updates; do
  mkdir -p ~/.agents/skills/$s/references
  curl -fsSL ${URL_BASE}/skills/$s/SKILL.md -o ~/.agents/skills/$s/SKILL.md
  curl -fsSL ${URL_BASE}/skills/$s/references/chapter.md -o ~/.agents/skills/$s/references/chapter.md
done`;

  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('Books & architecture', 'Livros e arquitetura'))}<a class="topo" href="/llms.txt" data-raw>llms.txt (LLM Index) →</a></nav>
  <h1>${l('Game Dev Agent Skills (agentskills.io)', 'Agent Skills de Engenharia de Jogos (agentskills.io)')}</h1>
  <p class="intro-livros">${l(
    `Every chapter from <strong>Game Programming Patterns</strong> (20 skills) and <strong>Game Engine Architecture, 2nd ed.</strong> (16 chapter skills + 8 deep-dive specialty skills) distilled into <strong>${SKILLS_DADOS.length} shareable, spec-compliant Agent Skills</strong> — with intent-driven triggers, checklists, LLM gotchas, measurable gates, 46 inline SVG diagrams and clean Markdown twins.`,
    `Cada capítulo de <strong>Game Programming Patterns</strong> (20 skills) e <strong>Game Engine Architecture, 2ª ed.</strong> (16 skills de capítulo + 8 skills avançadas de aprofundamento) destilado em <strong>${SKILLS_DADOS.length} Agent Skills compartilháveis</strong> no padrão <code>agentskills.io</code> — com gatilhos claros, checklists, armadilhas de LLMs, portões de validação, 46 diagramas SVG e espelhos em Markdown.`
  )}</p>

  ${diagramaLivro('hub-skills', isPt)}

  <section class="llm-caixa" aria-label="${l('Skill Pack Builder & LLM endpoints', 'Montador de pacotes e endpoints para LLMs')}">
    <div class="llm-col pack-builder" id="pack-builder">
      <div class="pack-topo">
        <h2>${l('Build your 1-command AI Skill Pack', 'Monte seu pacote de Skills em 1 comando')}</h2>
        <span class="pe g" id="pack-count">8 skills</span>
      </div>
      <p class="mu">${l(
        'Pick a curated starter preset or check any skills below to generate one install command (or downloadable shell script) for Claude Code, Codex, Cursor or Antigravity.',
        'Escolha um preset pronto ou marque quaisquer skills abaixo para gerar um único comando de instalação (ou script .sh) para Claude Code, Codex, Cursor ou Antigravity.'
      )}</p>
      <div class="pack-presets" role="group" aria-label="${l('Curated skill presets', 'Presets de skills')}">
        <button type="button" class="pack-pre" data-preset="city" aria-pressed="true">${l('Mobile 3D Open World', 'Mundo Aberto 3D Mobile')}</button>
        <button type="button" class="pack-pre" data-preset="action" aria-pressed="false">${l('Snappy Action & Feel', 'Ação e Game Feel')}</button>
        <button type="button" class="pack-pre" data-preset="llm" aria-pressed="false">${l('Zero-Slop AI Game', 'Jogo c/ IA sem Slop')}</button>
        <button type="button" class="pack-pre" data-preset="webgl" aria-pressed="false">${l('WebGL / Three.js Rescue', 'Resgate WebGL / Three.js')}</button>
        <button type="button" class="pack-pre" data-preset="multi" aria-pressed="false">${l('Netcode, Saves & Audio', 'Rede, Saves e Áudio')}</button>
        <button type="button" class="pack-pre" data-preset="clear" aria-pressed="false">${l('Clear', 'Limpar')}</button>
      </div>
      <label class="pack-dir">${l('Install folder', 'Pasta de destino')}
        <select id="pack-target">
          <option value="~/.agents/skills">~/.agents/skills (${l('Universal / Antigravity / Codex', 'Universal / Antigravity / Codex')})</option>
          <option value=".claude/skills">.claude/skills (Claude Code)</option>
          <option value=".cursor/skills">.cursor/skills (Cursor)</option>
        </select>
      </label>
      <div class="cmd-wrap">
        <pre class="esquema"><code id="pack-cmd">${esc(defaultPackCmd)}</code></pre>
        <div class="pack-acoes">
          <button type="button" class="cop" id="pack-copy" data-copiar="${escAttr(defaultPackCmd)}">${l('Copy pack command', 'Copiar comando')}</button>
          <button type="button" class="btn-sec" id="pack-dl">${l('Download install-skills.sh', 'Baixar install-skills.sh')}</button>
          <span class="mu status-cop" role="status"></span>
        </div>
      </div>
    </div>
    <div class="llm-col">
      <h2>${l('Direct LLM & Agent endpoints', 'Endpoints diretos para LLMs e Agentes')}</h2>
      <ul class="llm-lista">
        <li><a href="/llms.txt" data-raw><code>/llms.txt</code></a> — ${l('Complete Markdown discovery index (llmstxt.org)', 'Índice completo em Markdown (llmstxt.org)')}</li>
        <li><a href="/llms-full.txt" data-raw><code>/llms-full.txt</code></a> — ${l(`Single-fetch Markdown digest of all 36 chapters, ${SKILLS_DADOS.length} skills, 59 visuals & 61 terms`, `Digest único em Markdown com 36 capítulos, ${SKILLS_DADOS.length} skills, 59 técnicas e 61 termos`)}</li>
        <li><a href="/skills/manifest.json" data-raw><code>/skills/manifest.json</code></a> — ${l(`Machine-readable JSON catalog of all ${SKILLS_DADOS.length} skills & URLs`, `Catálogo JSON legível por máquinas com as ${SKILLS_DADOS.length} skills e URLs`)}</li>
        <li><a href="/orcamento.md" data-raw><code>/orcamento.md</code></a> — ${l('Production frame-budget & VRAM targets in Markdown', 'Metas de quadro e VRAM em Markdown')}</li>
        <li><a href="/skills.md" data-raw><code>/skills.md</code></a> · <a href="/livros/padroes.md" data-raw><code>/livros/padroes.md</code></a> · <a href="/livros/engine.md" data-raw><code>/livros/engine.md</code></a> — ${l('Clean Markdown mirrors', 'Espelhos limpos em Markdown')}</li>
      </ul>
      <p class="mu" style="margin-top:12px">${l('Tip: press ⌘K / Ctrl+K on any page and hit Shift+Enter on a skill to copy its SKILL.md instantly.', 'Dica: pressione ⌘K / Ctrl+K em qualquer página e use Shift+Enter em uma skill para copiar o SKILL.md na hora.')}</p>
    </div>
  </section>

  <section class="catalogo-livros">
    <h2>${l(`Browse & filter all ${SKILLS_DADOS.length} Agent Skills`, `Explorar e filtrar todas as ${SKILLS_DADOS.length} Agent Skills`)}</h2>
    <div class="filtros livros-filtros">
      <div class="pesquisa">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${l('Search skills by name, symptom, pattern or subsystem', 'Buscar skills por nome, sintoma, padrão ou subsistema')}" placeholder="${l('Search skills (e.g. cache, pool, ASTC, floating origin, IK, netcode, streaming)', 'Buscar skills (ex.: cache, pool, ASTC, floating origin, IK, netcode, streaming)')}">
        <kbd aria-hidden="true">/</kbd>
      </div>
      <select disabled id="livro" aria-label="${l('Source book', 'Livro-fonte')}">
        <option value="">${l(`Both books (${SKILLS_DADOS.length} skills)`, `Os dois livros (${SKILLS_DADOS.length} skills)`)}</option>
        <option value="padroes">Game Programming Patterns (20)</option>
        <option value="engine">Game Engine Architecture (24)</option>
      </select>
      <select disabled id="dominio" aria-label="${l('Engineering domain', 'Domínio de engenharia')}">
        <option value="">${l('All 6 domains', 'Todos os 6 domínios')}</option>
        ${dominiosOpcoes}
      </select>
    </div>
    <div class="resultado"><span id="contador" role="status">${SKILLS_DADOS.length} skills</span><button type="button" id="limpar" hidden>${l('Clear search and filters', 'Limpar busca e filtros')}</button></div>
    <div class="lista-skills">${cards}</div>
  </section>`;

  return shellSkillPage({
    rota: 'skills',
    titulo: l(`Game Dev Agent Skills (${SKILLS_DADOS.length} agentskills.io Skills)`, `Agent Skills de Jogos (${SKILLS_DADOS.length} Skills agentskills.io)`),
    descricao: l(
      `${SKILLS_DADOS.length} shareable, agentskills.io-compliant Agent Skills distilled from Game Programming Patterns and Game Engine Architecture, with 46 inline SVG diagrams and llms.txt.`,
      `${SKILLS_DADOS.length} Agent Skills compartilháveis no padrão agentskills.io extraídas de Game Programming Patterns e Game Engine Architecture, com 46 diagramas SVG e llms.txt.`
    ),
    estilo,
    classe: 'livros-hub skills-hub',
    conteudo,
    mdPath: '/skills.md',
  });
}

// 2. Individual Skill Page (/skills/<slug> and /pt/skills/<slug>)
export function paginaSkill(skill, estilo, rawSkillMd) {
  const isPt = pt();
  const ch = chapterOf(skill);
  const idx = SKILLS_DADOS.findIndex(x => x.name === skill.name);
  const prev = SKILLS_DADOS[(idx + SKILLS_DADOS.length - 1) % SKILLS_DADOS.length];
  const next = SKILLS_DADOS[(idx + 1) % SKILLS_DADOS.length];
  const title = isPt ? skill.titlePt : skill.title;
  const bookLabel = bookTitleOf(skill);
  const installCmd = `mkdir -p ~/.agents/skills/${skill.name}/references && \\\ncurl -fsSL ${URL_BASE}/skills/${skill.name}/SKILL.md -o ~/.agents/skills/${skill.name}/SKILL.md && \\\ncurl -fsSL ${URL_BASE}/skills/${skill.name}/references/chapter.md -o ~/.agents/skills/${skill.name}/references/chapter.md`;

  const relFichas = (ch.fichas || []).filter(id => ids[id]).map(id => `<a class="chip" href="/t/${id}">${ids[id][2]}</a>`).join('');
  const relTermos = (ch.termos || []).filter(id => TERMOS_MAP[id]).map(id => `<a class="chip" href="/glossario#${id}">${TERMOS_MAP[id].pt}</a>`).join('');
  const siblingIds = skill.book === 'padroes' ? (ch.engine || []).map(id => `engine:${id}`) : (ch.padroes || []).map(id => `padroes:${id}`);
  const relSkills = siblingIds
    .map(k => SKILLS_DADOS.find(x => `${x.book}:${x.chapterId}` === k))
    .filter(Boolean)
    .map(x => `<a class="chip" href="/skills/${x.name}">${x.name}</a>`).join('');

  const firstFicha = (ch.fichas || []).find(id => ids[id]);
  const firstTermo = (ch.termos || []).find(id => TERMOS_MAP[id]);
  const masteryBar = `<nav class="barra-mestria" aria-label="${l('Learning and implementation path', 'Caminho de estudo e implementação')}">
    <a class="mestria-passo" href="${bookRouteOf(skill)}"><span class="m-num">1</span>${l('Book', 'Livro')}: ${skill.book === 'padroes' ? 'GPP' : 'GEA'} ${l('Ch.', 'Cap.')} ${ch.num}</a>
    ${firstFicha ? `<a class="mestria-passo" href="/t/${firstFicha}"><span class="m-num">2</span>${l('Visual', 'Visual')}: ${ids[firstFicha][2]}</a>` : ''}
    ${firstTermo ? `<a class="mestria-passo" href="/glossario#${firstTermo}"><span class="m-num">3</span>${l('Lab', 'Lab')}: ${TERMOS_MAP[firstTermo].pt}</a>` : ''}
    <span class="mestria-passo ativo"><span class="m-num">4</span>${l('AI Skill', 'Skill IA')}</span>
    ${ch.prompt ? `<a class="mestria-passo" href="/prompts#${ch.prompt}"><span class="m-num">5</span>${l('Prompt', 'Prompt')} →</a>` : ''}
  </nav>`;

  const conteudo = `
  <nav class="voltar">${voltar('/skills', l(`All ${SKILLS_DADOS.length} Agent Skills`, `Todas as ${SKILLS_DADOS.length} Agent Skills`))}<a class="topo" href="${bookRouteOf(skill)}">${l('Open book chapter', 'Abrir capítulo do livro')} →</a></nav>
  <p class="livro-meta">
    <span class="pe g">agentskills.io · MIT</span>
    ${skill.specialty ? `<span class="pe">${l('Deep-Dive Specialty', 'Aprofundamento')}</span>` : ''}
    <span class="pe">${bookLabel} · ${l('Ch.', 'Cap.')} ${ch.num}</span>
    <span class="pe">${domainLabel(skill.domain, isPt)}</span>
    <span class="mu">${ch.paginas}</span>
  </p>
  <h1>${esc(title)}</h1>
  <p class="skill-slug-lg"><code>skills/${skill.name}/SKILL.md</code></p>
  ${masteryBar}

  <div class="skill-toolbar">
    <button type="button" class="cop" data-copiar="${escAttr(rawSkillMd)}">${l('Copy SKILL.md', 'Copiar SKILL.md')}</button>
    <a class="btn-sec" href="/skills/${skill.name}/SKILL.md" download="SKILL.md" data-raw>${l('Download SKILL.md', 'Baixar SKILL.md')}</a>
    <a class="btn-sec" href="/skills/${skill.name}/SKILL.md" data-raw>${l('Raw SKILL.md', 'SKILL.md puro')}</a>
    <a class="btn-sec" href="/skills/${skill.name}/references/chapter.md" data-raw>${l('references/chapter.md', 'references/chapter.md')}</a>
    <span class="mu status-cop" role="status"></span>
  </div>

  ${diagramaLivro(skill.diagramId || skill.chapterId, isPt)}

  <div class="conceito livro-conceito">
    <h2>${l('Trigger description (frontmatter)', 'Descrição de ativação (frontmatter)')}</h2>
    <p class="intencao">${esc(skill.description)}</p>

    <h2>${l('Default recommendation', 'Recomendação padrão (default)')}</h2>
    <p>${fmt(skill.defaultRule)}</p>

    <h2>${l('Step-by-step workflow checklist', 'Checklist passo a passo')}</h2>
    <ul class="skill-check">${skill.checklist.map(step => `<li>${fmt(step)}</li>`).join('')}</ul>

    <h2>${l('Structural blueprint', 'Esqueleto estrutural')}</h2>
    <pre class="esquema"><code>${esc(skill.blueprint)}</code></pre>

    <div class="livro-duas">
      <div>
        <h2>${l('Gotchas & LLM anti-patterns', 'Armadilhas e erros típicos de LLMs')}</h2>
        <ul class="skill-gotchas">${skill.gotchas.map(g => `<li>${fmt(g)}</li>`).join('')}</ul>
      </div>
      <div>
        <h2>${l('Validation loop & acceptance gate', 'Loop de validação e critério de aceite')}</h2>
        <p>${fmt(skill.validation)}</p>
        <h3>${l('Why it matters in the AI era', 'Por que importa na era de IA')}</h3>
        <p>${fmt(skill.aiEraTip)}</p>
      </div>
    </div>

    <h2>${l('Install locally (Claude Code, Codex, Cursor, Antigravity)', 'Instalar localmente (Claude Code, Codex, Cursor, Antigravity)')}</h2>
    <div class="cmd-wrap">
      <pre class="esquema"><code>${esc(installCmd)}</code></pre>
      <button type="button" class="cop" data-copiar="${escAttr(installCmd)}">${l('Copy install snippet', 'Copiar comando')}</button>
      <span class="mu status-cop" role="status"></span>
    </div>

    <details class="raw-skill-box">
      <summary>${l('Preview complete raw SKILL.md', 'Ver SKILL.md completo em texto puro')}</summary>
      <div class="raw-pre"><pre><code>${esc(rawSkillMd)}</code></pre></div>
    </details>

    <h2>${l('Connected resources in this library', 'Recursos conectados na biblioteca')}</h2>
    <div class="conexoes-livro">
      <div><span class="trilha-rotulo">${l('Source book chapter', 'Capítulo no livro')}</span><a class="chip" href="${bookRouteOf(skill)}">${bookLabel} · ${l('Ch.', 'Cap.')} ${ch.num} · ${ch.pt}</a></div>
      ${relSkills ? `<div><span class="trilha-rotulo">${l('Complementary skills', 'Skills complementares')}</span>${relSkills}</div>` : ''}
      ${relFichas ? `<div><span class="trilha-rotulo">${l('Visual techniques', 'Técnicas visuais')}</span>${relFichas}</div>` : ''}
      ${relTermos ? `<div><span class="trilha-rotulo">${l('Interactive glossary labs', 'Experimentos do glossário')}</span>${relTermos}</div>` : ''}
      ${ch.prompt ? `<div><span class="trilha-rotulo">${l('Prompt recipe', 'Roteiro de prompt')}</span><a class="chip" href="/prompts#${ch.prompt}">${nomePrompt(ch.prompt)} →</a></div>` : ''}
    </div>
  </div>

  <nav class="nav">
    <a href="/skills/${prev.name}">← ${esc(isPt ? prev.titlePt : prev.title)}</a>
    <a href="/skills/${next.name}">${esc(isPt ? next.titlePt : next.title)} →</a>
  </nav>`;

  return shellSkillPage({
    rota: `skills/${skill.name}`,
    titulo: `${title} · Agent Skill`,
    descricao: skill.description,
    estilo,
    classe: 'livros-hub skill-pagina',
    conteudo,
    mdPath: `/skills/${skill.name}/SKILL.md`,
  });
}

// 3. Generate ALL machine/LLM files once on the English build pass.
export async function gerarArquivosLLM(publicDir) {
  const write = (rel, text) => {
    const dest = new URL(rel, publicDir);
    fs.mkdirSync(new URL('.', dest), { recursive: true });
    fs.writeFileSync(dest, text);
  };

  // Load canonical English sources explicitly so raw SKILL.md / llms.txt are always consistent.
  const enPad = await import('./en/livros-padroes.js');
  const enEng = await import('./en/livros-engine.js');
  const enIds = ids;
  const enTermosMap = TERMOS_MAP;

  const manifest = [];
  const rawSkillsByName = {};

  for (const s of SKILLS_DADOS) {
    const rawSkill = renderSkillMarkdown(s, enPad.PADROES_MAP, enEng.ENGINE_MAP, enIds, enTermosMap, enPad.PARTES_PADROES, enEng.PARTES_ENGINE);
    const refChap = renderChapterReferenceMarkdown(s, enPad.PADROES_MAP, enEng.ENGINE_MAP, enPad.PARTES_PADROES, enEng.PARTES_ENGINE);
    rawSkillsByName[s.name] = rawSkill;

    write(`skills/${s.name}/SKILL.md`, rawSkill);
    write(`skills/${s.name}/references/chapter.md`, refChap);

    const ch = s.book === 'padroes' ? enPad.PADROES_MAP[s.chapterId] : enEng.ENGINE_MAP[s.chapterId];
    manifest.push({
      name: s.name,
      title: s.title,
      titlePt: s.titlePt,
      description: s.description,
      book: s.book,
      specialty: Boolean(s.specialty),
      bookTitle: s.book === 'padroes' ? enPad.LIVRO_PADROES.titulo : enEng.LIVRO_ENGINE.titulo,
      chapter: ch.num,
      chapterId: s.chapterId,
      pages: ch.paginas,
      domain: s.domain,
      skillUrl: `${URL_BASE}/skills/${s.name}/SKILL.md`,
      referenceUrl: `${URL_BASE}/skills/${s.name}/references/chapter.md`,
      pageUrl: `${URL_BASE}/skills/${s.name}`,
      chapterUrl: `${URL_BASE}${bookRouteOf(s)}`,
      relatedTechniques: ch.fichas || [],
      relatedGlossary: ch.termos || [],
    });
  }

  write('skills/manifest.json', JSON.stringify({
    spec: 'https://agentskills.io/specification',
    bestPractices: 'https://agentskills.io/skill-creation/best-practices',
    library: URL_BASE,
    count: manifest.length,
    skills: manifest,
  }, null, 2) + '\n');

  // Clean Markdown index of all 36 skills (/skills.md)
  const skillsIndexMd = [
    '# Game Development Agent Skills (agentskills.io)',
    '',
    `> ${manifest.length} spec-compliant Agent Skills distilled from **Game Programming Patterns** (20 chapters) and **Game Engine Architecture, 2nd ed.** (16 chapters + 8 deep-dive specialties).`,
    `> Machine catalog: ${URL_BASE}/skills/manifest.json · Full site index: ${URL_BASE}/llms.txt`,
    '',
    '## Game Programming Patterns — Robert Nystrom (20 skills)',
    '',
    ...manifest.filter(m => m.book === 'padroes').map(m =>
      `- **[${m.name}](${m.skillUrl})** (Ch. ${m.chapter}, ${m.pages}) — ${m.description} ([reference](${m.referenceUrl}))`),
    '',
    '## Game Engine Architecture, 2nd Ed. — Jason Gregory (16 chapter skills + 8 deep-dive skills)',
    '',
    ...manifest.filter(m => m.book === 'engine').map(m =>
      `- **[${m.name}](${m.skillUrl})** (${m.specialty ? 'Deep-Dive · ' : ''}Ch. ${m.chapter}, ${m.pages}) — ${m.description} ([reference](${m.referenceUrl}))`),
    '',
  ].join('\n');
  write('skills.md', skillsIndexMd);

  // Clean Markdown exports of both books (/livros/padroes.md, /livros/engine.md, /livros.md)
  const gppMd = [
    `# ${enPad.LIVRO_PADROES.titulo} — ${enPad.LIVRO_PADROES.autor}`,
    '',
    `> ${enPad.LIVRO_PADROES.edicao}`,
    `> Interactive page: ${URL_BASE}/livros/padroes`,
    '',
    ...enPad.PADROES.map(ch => {
      const sk = SKILLS_DADOS.find(x => x.book === 'padroes' && x.chapterId === ch.id && !x.specialty);
      return renderChapterReferenceMarkdown(sk, enPad.PADROES_MAP, enEng.ENGINE_MAP, enPad.PARTES_PADROES, enEng.PARTES_ENGINE);
    }),
  ].join('\n---\n\n');
  write('livros/padroes.md', gppMd);

  const geaMd = [
    `# ${enEng.LIVRO_ENGINE.titulo} — ${enEng.LIVRO_ENGINE.autor}`,
    '',
    `> ${enEng.LIVRO_ENGINE.edicao}`,
    `> Interactive page: ${URL_BASE}/livros/engine`,
    '',
    ...enEng.ENGINE.map(ch => {
      const sk = SKILLS_DADOS.find(x => x.book === 'engine' && x.chapterId === ch.id && !x.specialty);
      return renderChapterReferenceMarkdown(sk, enPad.PADROES_MAP, enEng.ENGINE_MAP, enPad.PARTES_PADROES, enEng.PARTES_ENGINE);
    }),
  ].join('\n---\n\n');
  write('livros/engine.md', geaMd);

  const livrosHubMd = [
    '# Game Engineering & Architecture Books',
    '',
    `- [Game Programming Patterns (20 chapters)](${URL_BASE}/livros/padroes.md)`,
    `- [Game Engine Architecture, 2nd Ed. (16 chapters)](${URL_BASE}/livros/engine.md)`,
    `- [All ${SKILLS_DADOS.length} Agent Skills (agentskills.io)](${URL_BASE}/skills.md)`,
    `- [Interactive Game Design Books — Sellers & Swink](${URL_BASE}/design)`,
    '',
  ].join('\n');
  write('livros.md', livrosHubMd);

  // Clean Markdown twin for all 59 visual techniques (/t/<id>.md)
  const techSummaries = [];
  for (const [id, , nome, en, use, evite, peso, jogos] of TECNICAS) {
    const x = DETALHES[id] || oficina[id];
    const relSkills = SKILLS_DADOS
      .filter(s => {
        const ch = s.book === 'padroes' ? enPad.PADROES_MAP[s.chapterId] : enEng.ENGINE_MAP[s.chapterId];
        return (ch.fichas || []).includes(id);
      })
      .map(s => `- [${s.name}](${URL_BASE}/skills/${s.name}/SKILL.md)`);
    const md = [
      `# ${nome} (${en})`,
      '',
      `- **Web page:** ${URL_BASE}/t/${id}`,
      `- **Mobile cost (estimate):** ${PESOS[peso][0]}`,
      `- **Use when:** ${use}`,
      `- **Avoid when:** ${evite}`,
      `- **Games:** ${jogos}`,
      '',
      '## What to notice',
      '',
      x.repare,
      '',
      '## How it works',
      '',
      ...x.passos.map((p, i) => `${i + 1}. ${p}`),
      '',
      '## AI prompt template',
      '',
      x.pedido,
      '',
      ...(relSkills.length ? ['## Related Agent Skills', '', ...relSkills, ''] : []),
    ].join('\n');
    write(`t/${id}.md`, md);
    techSummaries.push(`- **[${nome}](${URL_BASE}/t/${id}.md)** (${en}, mobile: ${PESOS[peso][0]}): ${use}`);
  }

  // Clean Markdown export of all 61 glossary terms (/glossario.md)
  const glossMd = [
    '# Game Engineering Glossary (61 Interactive Terms)',
    '',
    `> Interactive labs: ${URL_BASE}/glossario`,
    '',
    ...termos.map(t => [
      `## ${t.pt} (${t.en})`,
      '',
      `- **Anchor:** ${URL_BASE}/glossario#${t.id}`,
      `- **Definition:** ${t.definicao}`,
      `- **How it works:** ${t.funciona}`,
      `- **Test in your game:** ${t.teste}`,
      '',
    ].join('\n')),
  ].join('\n');
  write('glossario.md', glossMd);
  write('orcamento.md', renderOrcamentoMarkdown());

  // Global bilingual search index for Cmd+K Command Palette (/search-index.json)
  const ptContent = await import('./content.js');
  const ptEng = await import('./engenharia.js');
  const ptPad = await import('./livros-padroes.js');
  const ptGea = await import('./livros-engine.js');
  const ptRoteiros = await import('./roteiros.js');
  const enRoteiros = await import('./en/roteiros.js');
  const { livros: designLivros } = await import('./design/livros.js');
  const ptTechMap = Object.fromEntries(ptContent.TECNICAS.map(t => [t[0], t]));
  const ptTermMap = Object.fromEntries(ptEng.termos.map(t => [t.id, t]));

  const searchIndex = [
    { kind: 'tool', href: '/orcamento', tEn: 'Frame Budget & Mobile VRAM Estimator', tPt: 'Orçamento de Quadro e VRAM Mobile', sEn: '16.6ms waterfall, ASTC vs RGBA8 & 3-step game triage', sPt: 'Cascata 16,6ms, ASTC vs RGBA8 e triagem em 3 passos', k: 'fps budget calculator vram astc diagnose triage stutter mobile' },
    { kind: 'tool', href: '/skills', tEn: `${SKILLS_DADOS.length} Agent Skills & Pack Builder`, tPt: `${SKILLS_DADOS.length} Agent Skills e Montador de Pacotes`, sEn: 'Installable agentskills.io SKILL.md packs for AI agents', sPt: 'Pacotes SKILL.md instaláveis para agentes de IA', k: 'skills agentskills claude codex cursor pack bundle install' },
    { kind: 'tool', href: '/matsynth', tEn: 'Matsynth PBR Material Studio', tPt: 'Estúdio de Materiais PBR Matsynth', sEn: 'Move light across six procedural bark and floor materials', sPt: 'Mova a luz em seis materiais procedurais', k: 'matsynth pbr textures normal roughness material' },
    { kind: 'tool', href: '/llms.txt', raw: true, tEn: 'llms.txt — LLM Discovery Index', tPt: 'llms.txt — Índice Markdown para LLMs', sEn: 'Clean Markdown endpoints for every book, skill and technique', sPt: 'Endpoints limpos em Markdown para livros, skills e técnicas', k: 'llms txt markdown raw ai crawler' },
    ...SKILLS_DADOS.map(s => {
      const ch = s.book === 'padroes' ? enPad.PADROES_MAP[s.chapterId] : enEng.ENGINE_MAP[s.chapterId];
      return {
        kind: 'skill', slug: s.name, href: `/skills/${s.name}`,
        tEn: s.title, tPt: s.titlePt,
        sEn: `${s.name} · ${s.book === 'padroes' ? 'GPP' : 'GEA'} Ch. ${ch.num}`,
        sPt: `${s.name} · ${s.book === 'padroes' ? 'GPP' : 'GEA'} Cap. ${ch.num}`,
        k: `${s.name} ${s.domain} ${ch.busca}`,
      };
    }),
    ...TECNICAS.map(([id, , nomeEn, en, useEn]) => {
      const ptRow = ptTechMap[id];
      return {
        kind: 'visual', href: `/t/${id}`,
        tEn: nomeEn, tPt: ptRow ? ptRow[2] : nomeEn,
        sEn: `${en} — ${useEn}`, sPt: ptRow ? `${en} — ${ptRow[4]}` : useEn,
        k: `${id} ${en}`,
      };
    }),
    ...enPad.PADROES.map(p => {
      const pPt = ptPad.PADROES_MAP[p.id];
      return {
        kind: 'book', href: `/livros/padroes#${p.id}`,
        tEn: `GPP Ch. ${p.num} · ${p.pt}`, tPt: `GPP Cap. ${p.num} · ${pPt.pt}`,
        sEn: p.en, sPt: pPt.en, k: `${p.busca} ${pPt.busca} nystrom patterns`,
      };
    }),
    ...enEng.ENGINE.map(e => {
      const ePt = ptGea.ENGINE_MAP[e.id];
      return {
        kind: 'book', href: `/livros/engine#${e.id}`,
        tEn: `GEA Ch. ${e.num} · ${e.pt}`, tPt: `GEA Cap. ${e.num} · ${ePt.pt}`,
        sEn: e.en, sPt: ePt.en, k: `${e.busca} ${ePt.busca} gregory engine`,
      };
    }),
    ...termos.map(t => {
      const tPt = ptTermMap[t.id];
      return {
        kind: 'lab', href: `/glossario#${t.id}`,
        tEn: t.pt, tPt: tPt ? tPt.pt : t.pt,
        sEn: t.definicao, sPt: tPt ? tPt.definicao : t.definicao,
        k: `${t.en} ${t.busca} ${tPt ? tPt.busca : ''}`,
      };
    }),
    ...designLivros.flatMap(b => b.capitulos.map(([capNome, , pergunta], i) => ({
      kind: 'design', href: `/design/${b.id}-${i + 1}`,
      tEn: `${b.id === 'sellers' ? 'Sellers' : 'Swink'} Ch. ${i + 1} · ${capNome}`,
      tPt: `${b.id === 'sellers' ? 'Sellers' : 'Swink'} Cap. ${i + 1} · ${capNome}`,
      sEn: pergunta, sPt: pergunta,
      k: `${b.id} ${b.nome} ${i + 1} ${capNome} game design feel`,
    }))),
    ...Object.entries(enRoteiros.situacoes).map(([id, [nomeEn]]) => ({
      kind: 'prompt', href: `/prompts#${id}`,
      tEn: `Prompt: ${nomeEn}`, tPt: `Prompt: ${ptRoteiros.situacoes[id]?.[0] || nomeEn}`,
      sEn: 'Engine-specific AI coding prompt recipe', sPt: 'Roteiro de prompt por motor',
      k: `prompt ${id}`,
    })),
  ];
  write('search-index.json', JSON.stringify(searchIndex));

  // Standard /llms.txt (llmstxt.org format)
  const llmsTxt = [
    '# Game Development Library',
    '',
    '> Bilingual open reference for game graphics, engine architecture, programming patterns, game feel, and 44 installable agentskills.io Agent Skills.',
    '> Every skill, book chapter, visual technique, and glossary entry is available in clean Markdown with zero HTML chrome.',
    '',
    '## Full Digest & Machine Catalogs',
    '',
    `- [Complete Markdown digest (all books, skills, techniques & glossary)](${URL_BASE}/llms-full.txt): Single-file knowledge corpus`,
    `- [Agent Skills JSON manifest](${URL_BASE}/skills/manifest.json): Machine-readable metadata for all ${SKILLS_DADOS.length} skills`,
    `- [Agent Skills Markdown index](${URL_BASE}/skills.md): All ${SKILLS_DADOS.length} skills grouped by book`,
    `- [Frame Budget & Diagnostics Reference](${URL_BASE}/orcamento.md): Production FPS, draw-call, VRAM & symptom triage targets`,
    `- [Global Search Index JSON](${URL_BASE}/search-index.json): Structured index of all 240+ techniques, skills, books, labs & prompts`,
    '',
    '## Complete Book Guides (Markdown)',
    '',
    `- [Game Programming Patterns — Robert Nystrom (20 chapters)](${URL_BASE}/livros/padroes.md): Full guide to all 19 patterns + architecture foundations`,
    `- [Game Engine Architecture, 2nd Ed. — Jason Gregory (16 chapters)](${URL_BASE}/livros/engine.md): Full guide to runtime layers, caches, allocators, streaming, Job Systems, GPU pipeline, animation, physics, audio & world chunks`,
    `- [Books Hub](${URL_BASE}/livros.md): Overview connecting engineering and game design books`,
    `- [Engineering Glossary (61 terms)](${URL_BASE}/glossario.md): Definitions, mechanics and game verification checks`,
    '',
    '## Agent Skills — Game Programming Patterns (20 SKILL.md files)',
    '',
    ...manifest.filter(m => m.book === 'padroes').map(m =>
      `- [${m.name}](${m.skillUrl}): ${m.title} (Ch. ${m.chapter}, ${m.pages}) — [chapter reference](${m.referenceUrl})`),
    '',
    '## Agent Skills — Game Engine Architecture (16 chapter + 8 deep-dive SKILL.md files)',
    '',
    ...manifest.filter(m => m.book === 'engine').map(m =>
      `- [${m.name}](${m.skillUrl}): ${m.title} (${m.specialty ? 'Deep-Dive · ' : ''}Ch. ${m.chapter}, ${m.pages}) — [chapter reference](${m.referenceUrl})`),
    '',
    '## Visual Techniques (59 Markdown pages)',
    '',
    ...TECNICAS.map(([id, , nome, en, use]) =>
      `- [${nome} (${en})](${URL_BASE}/t/${id}.md): ${use}`),
    '',
  ].join('\n');
  write('llms.txt', llmsTxt);

  // Complete /llms-full.txt digest
  const llmsFull = [
    '# Game Development Library — Complete LLM Digest',
    '',
    `> Source: ${URL_BASE} · Spec: https://agentskills.io/specification`,
    `> Contains: ${SKILLS_DADOS.length} agentskills.io SKILL.md specs + 20 Game Programming Patterns chapters + 16 Game Engine Architecture chapters + 59 visual techniques + 61 glossary terms.`,
    '',
    '========================================================================',
    `PART 1: ALL ${SKILLS_DADOS.length} AGENT SKILLS (AGENTSKILLS.IO FORMAT)`,
    '========================================================================',
    '',
    ...SKILLS_DADOS.map(s => rawSkillsByName[s.name]),
    '',
    '========================================================================',
    'PART 2: GAME PROGRAMMING PATTERNS (ALL 20 CHAPTERS)',
    '========================================================================',
    '',
    gppMd,
    '',
    '========================================================================',
    'PART 3: GAME ENGINE ARCHITECTURE, 2ND ED. (ALL 16 CHAPTERS)',
    '========================================================================',
    '',
    geaMd,
    '',
    '========================================================================',
    'PART 4: 59 VISUAL TECHNIQUES',
    '========================================================================',
    '',
    ...techSummaries,
    '',
    '========================================================================',
    'PART 5: 61 ENGINEERING GLOSSARY TERMS',
    '========================================================================',
    '',
    glossMd,
  ].join('\n');
  write('llms-full.txt', llmsFull);

  return rawSkillsByName;
}

// Compute raw SKILL.md strings in-memory for either language build (en or pt).
export async function carregarRawSkills() {
  const enPad = await import('./en/livros-padroes.js');
  const enEng = await import('./en/livros-engine.js');
  const enContent = await import('./en/content.js');
  const enEngTermos = await import('./en/engenharia.js');
  const enIds = Object.fromEntries(enContent.TECNICAS.map(t => [t[0], t]));
  const enTermosMap = Object.fromEntries(enEngTermos.termos.map(t => [t.id, t]));
  const map = {};
  for (const s of SKILLS_DADOS) {
    map[s.name] = renderSkillMarkdown(s, enPad.PADROES_MAP, enEng.ENGINE_MAP, enIds, enTermosMap, enPad.PARTES_PADROES, enEng.PARTES_ENGINE);
  }
  return map;
}

export { SKILLS_DADOS, SKILLS_MAP };
