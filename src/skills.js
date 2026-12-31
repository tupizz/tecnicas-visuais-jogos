// Agent Skills (https://agentskills.io/skill-creation/best-practices) generator,
// bilingual web pages (/skills, /skills/<slug>), raw SKILL.md + references/chapter.md,
// manifest.json, and LLM-readable Markdown twins (/llms.txt, /llms-full.txt, *.md).
import fs from 'node:fs';
import {
  CAPS_ESCRITA, CAPS_NARRATIVA, CAPS_STORYTELLING, CAPS_TEORIA, CAPS_UX,
  DETALHES, ENGINE, ENGINE_MAP,
  LIVRO_ENGINE, LIVRO_ESCRITA, LIVRO_NARRATIVA, LIVRO_PADROES, LIVRO_STORYTELLING, LIVRO_TEORIA, LIVRO_UX,
  MAP_ESCRITA, MAP_NARRATIVA, MAP_STORYTELLING, MAP_TEORIA, MAP_UX,
  PADROES, PADROES_MAP,
  PARTES_ENGINE, PARTES_ESCRITA, PARTES_NARRATIVA, PARTES_PADROES, PARTES_STORYTELLING, PARTES_TEORIA, PARTES_UX,
  PESOS, TECNICAS, ids, l, lang, oficina, situacoes, termos
} from './textos.js';
import { cabecalho, voltar } from './guia.js';
import { marca } from './navegacao.js';
import { diagramaLivro } from './livros-diagramas.js';
import { capaLivro, emblemaCapitulo, iconeExplicacao } from './livros-capas.js';
import { DOMINIOS_SKILLS, SKILLS_DADOS, SKILLS_MAP } from './skills-dados.js';
import { GPP_VIDEOS, gppWatchUrl } from './livros-padroes-videos.js';
import { GEA_VIDEOS, geaWatchUrl } from './livros-engine-videos.js';
import { renderOrcamentoMarkdown } from './orcamento.js';
import { renderPersonagemMarkdown } from './personagem-3d.js';
import { SKILLS_PROPRIAS, TOTAL_SKILLS, comandoInstalar } from './skills-proprias.js';
import { renderDeepChapterMarkdownGea } from './capitulo-profundo.js';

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

// Unified 7-book registry (locale-aware via src/textos.js)
const BOOK_REG = {
  padroes: { sigla: 'GPP', route: '/livros/padroes', livro: LIVRO_PADROES, partes: PARTES_PADROES, caps: PADROES, map: PADROES_MAP },
  engine: { sigla: 'GEA', route: '/livros/engine', livro: LIVRO_ENGINE, partes: PARTES_ENGINE, caps: ENGINE, map: ENGINE_MAP },
  'ux-ui': { sigla: 'UXUI', route: '/livros/ux-ui', livro: LIVRO_UX, partes: PARTES_UX, caps: CAPS_UX, map: MAP_UX },
  teoria: { sigla: 'GDT', route: '/livros/teoria', livro: LIVRO_TEORIA, partes: PARTES_TEORIA, caps: CAPS_TEORIA, map: MAP_TEORIA },
  narrativa: { sigla: 'GNT', route: '/livros/narrativa', livro: LIVRO_NARRATIVA, partes: PARTES_NARRATIVA, caps: CAPS_NARRATIVA, map: MAP_NARRATIVA },
  escrita: { sigla: 'GWR', route: '/livros/escrita', livro: LIVRO_ESCRITA, partes: PARTES_ESCRITA, caps: CAPS_ESCRITA, map: MAP_ESCRITA },
  storytelling: { sigla: 'IST', route: '/livros/storytelling', livro: LIVRO_STORYTELLING, partes: PARTES_STORYTELLING, caps: CAPS_STORYTELLING, map: MAP_STORYTELLING },
};

const chapterOf = s => BOOK_REG[s.book].map[s.chapterId];
const bookTitleOf = s => (s.book === 'engine' ? `${LIVRO_ENGINE.titulo} (${l('2nd ed.', '2ª ed.')})` : BOOK_REG[s.book].livro.titulo);
const bookSiglaOf = s => BOOK_REG[s.book].sigla;
const bookRouteOf = s => `${BOOK_REG[s.book].route}#${s.chapterId}`;
const domainLabel = (key, isPt = pt()) => (DOMINIOS_SKILLS[key] || [key, key])[isPt ? 1 : 0];

async function loadEnglishBooks() {
  const [pad, eng, ux, teo, nar, escB, sto] = await Promise.all([
    import('./en/livros-padroes.js'),
    import('./en/livros-engine.js'),
    import('./en/livros-ux.js'),
    import('./en/livros-teoria.js'),
    import('./en/livros-narrativa.js'),
    import('./en/livros-escrita.js'),
    import('./en/livros-storytelling.js'),
  ]);
  return {
    padroes: { id: 'padroes', sigla: 'GPP', route: '/livros/padroes', mdFile: 'livros/padroes.md', authorLabel: 'Game Programming Patterns (Robert Nystrom)', livro: pad.LIVRO_PADROES, partes: pad.PARTES_PADROES, caps: pad.PADROES, map: pad.PADROES_MAP, isGpp: true },
    engine: { id: 'engine', sigla: 'GEA', route: '/livros/engine', mdFile: 'livros/engine.md', authorLabel: 'Game Engine Architecture, 2nd Ed. (Jason Gregory)', livro: eng.LIVRO_ENGINE, partes: eng.PARTES_ENGINE, caps: eng.ENGINE, map: eng.ENGINE_MAP },
    'ux-ui': { id: 'ux-ui', sigla: 'UXUI', route: '/livros/ux-ui', mdFile: 'livros/ux-ui.md', authorLabel: 'The Pocket Mentor for Video Game UX UI (Simon Brewer)', livro: ux.LIVRO_UX, partes: ux.PARTES_UX, caps: ux.CAPS_UX, map: ux.MAP_UX },
    teoria: { id: 'teoria', sigla: 'GDT', route: '/livros/teoria', mdFile: 'livros/teoria.md', authorLabel: 'Game Design Theory (Keith Burgun)', livro: teo.LIVRO_TEORIA, partes: teo.PARTES_TEORIA, caps: teo.CAPS_TEORIA, map: teo.MAP_TEORIA },
    narrativa: { id: 'narrativa', sigla: 'GNT', route: '/livros/narrativa', mdFile: 'livros/narrativa.md', authorLabel: 'The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)', livro: nar.LIVRO_NARRATIVA, partes: nar.PARTES_NARRATIVA, caps: nar.CAPS_NARRATIVA, map: nar.MAP_NARRATIVA },
    escrita: { id: 'escrita', sigla: 'GWR', route: '/livros/escrita', mdFile: 'livros/escrita.md', authorLabel: 'Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)', livro: escB.LIVRO_ESCRITA, partes: escB.PARTES_ESCRITA, caps: escB.CAPS_ESCRITA, map: escB.MAP_ESCRITA },
    storytelling: { id: 'storytelling', sigla: 'IST', route: '/livros/storytelling', mdFile: 'livros/storytelling.md', authorLabel: 'Interactive Storytelling (Andrew Glassner)', livro: sto.LIVRO_STORYTELLING, partes: sto.PARTES_STORYTELLING, caps: sto.CAPS_STORYTELLING, map: sto.MAP_STORYTELLING },
  };
}

// Generate spec-compliant agentskills.io SKILL.md (universal English, <300 lines, 1-level reference).
export function renderSkillMarkdown(skill, enBooks, enIds, enTermosMap) {
  const bk = enBooks[skill.book];
  const ch = bk.map[skill.chapterId];
  const partLabel = bk.partes[ch.parte];
  const pageUrl = `${URL_BASE}/skills/${skill.name}`;
  const rawUrl = `${URL_BASE}/skills/${skill.name}/SKILL.md`;
  const chapterUrl = `${URL_BASE}${bk.route}#${skill.chapterId}`;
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
    `  source_book: ${yamlQuote(bk.authorLabel)}`,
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
    `> Source: **${bk.authorLabel}** — Ch. ${ch.num} (${ch.paginas}).`,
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

// Render any chapter (GPP or structured book) to clean Markdown (used for both references/chapter.md and /livros/<book>.md).
export function renderChapterMarkdown(bk, ch, skill = null) {
  const partName = bk.partes[ch.parte];
  const vid = bk.isGpp ? GPP_VIDEOS[ch.id] : (bk.id === 'engine' ? GEA_VIDEOS[ch.id] : null);
  const watchUrl = bk.isGpp ? gppWatchUrl(ch.id) : (bk.id === 'engine' ? geaWatchUrl(ch.id) : null);
  const out = [
    `# Ch. ${ch.num}: ${ch.pt}`,
    '',
    `- **Book:** ${bk.authorLabel}`,
    `- **Part:** ${partName}`,
    `- **Pages:** ${ch.paginas}`,
    `- **Focus:** ${ch.foco}`,
    ...(skill ? [`- **Skill:** \`${skill.name}\` (${URL_BASE}/skills/${skill.name}/SKILL.md)`] : []),
    ...(vid ? [`- **Animated video chapter (pt-BR):** ${watchUrl} (${vid.ts}–${vid.endTs}, ${vid.dur})`] : []),
    `- **Interactive web page:** ${URL_BASE}${bk.route}#${ch.id}`,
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

  if (bk.isGpp) {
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
    out.push('## Architecture & workflow', '', '```text', ch.arquitetura, '```', '');
    out.push('## Key production decisions', '');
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
  `All ${TOTAL_SKILLS} skills follow the open <a href="https://agentskills.io/skill-creation/best-practices" target="_blank" rel="noopener">agentskills.io</a> specification (MIT license). For LLMs &amp; crawlers: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/llms-full.txt" data-raw>llms-full.txt</a> · <a href="/skills/manifest.json" data-raw>manifest.json</a>.`,
  `Todas as ${TOTAL_SKILLS} skills seguem a especificação aberta <a href="https://agentskills.io/skill-creation/best-practices" target="_blank" rel="noopener">agentskills.io</a> (licença MIT). Para LLMs e agentes: <a href="/llms.txt" data-raw>llms.txt</a> · <a href="/llms-full.txt" data-raw>llms-full.txt</a> · <a href="/skills/manifest.json" data-raw>manifest.json</a>.`
)}</p></footer>
</main><script src="/comum.js"></script><script type="module" src="/skills-busca.js"></script></body></html>`;
}

// 1. Skills Hub (/skills and /pt/skills)
export function paginaSkillsHub(estilo) {
  const isPt = pt();
  const dominiosOpcoes = Object.entries(DOMINIOS_SKILLS)
    .map(([k, [en, br]]) => `<option value="${k}">${isPt ? br : en}</option>`).join('');
  const numDominios = Object.keys(DOMINIOS_SKILLS).length;
  const countBook = id => SKILLS_DADOS.filter(s => s.book === id).length;

  const cards = SKILLS_DADOS.map(s => {
    const ch = chapterOf(s);
    const labelBook = bookSiglaOf(s);
    const title = isPt ? s.titlePt : s.title;
    const keys = [s.name, s.title, s.titlePt, s.description, s.defaultRule, ch.pt, ch.en, ch.busca, s.domain, labelBook].join(' ');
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

  const proprias = SKILLS_PROPRIAS.map(s => `<article class="skill-card" data-livro="projeto" data-dominio="${s.domain}" data-chaves="${escAttr([s.name, s.title, s.titlePt, s.description, s.descriptionPt, s.search].join(' '))}">
      <div class="cap-meta">
        <span class="pe g">${l('Real project', 'Projeto real')}</span>
        <span class="pe">${domainLabel(s.domain, isPt)}</span>
      </div>
      <h3><a href="/skills/${s.name}">${esc(isPt ? s.titlePt : s.title)}</a></h3>
      <p class="skill-slug"><code>${s.name}/SKILL.md</code></p>
      <p class="cap-resumo">${esc(isPt ? s.descriptionPt : s.description)}</p>
      <div class="skill-acoes">
        <label class="pack-check"><input type="checkbox" data-pack="${s.name}" data-arquivos="${s.arquivos.join(' ')}"><span>${l('In pack', 'No pacote')}</span></label>
        <a class="mais" href="/skills/${s.name}">${l('Open →', 'Abrir →')}</a>
        <a class="chip" href="${s.guide}">${l('Guide', 'Guia')}</a>
        <a class="chip" href="/skills/${s.name}/SKILL.md" data-raw>SKILL.md</a>
      </div>
    </article>`).join('');

  const defaultPackCmd = `for s in data-locality-soa-cache object-pool-zero-alloc spatial-partition-indexing flyweight-shared-state rendering-pipeline-culling-pbr occlusion-visibility-culling large-world-floating-origin world-streaming-handles-updates; do
  mkdir -p ~/.agents/skills/$s/references
  curl -fsSL ${URL_BASE}/skills/$s/SKILL.md -o ~/.agents/skills/$s/SKILL.md
  curl -fsSL ${URL_BASE}/skills/$s/references/chapter.md -o ~/.agents/skills/$s/references/chapter.md
done`;

  const conteudo = `
  <nav class="voltar">${voltar('/livros', l('All 9 books', 'Todos os 9 livros'))}<a class="topo" href="/llms.txt" data-raw>llms.txt (LLM Index) →</a></nav>
  <header class="livro-heroi">
    ${capaLivro('skills', isPt, true)}
    <div class="livro-heroi-info">
      <div class="livro-meta"><span class="pe g">agentskills.io · MIT</span> <span class="pe">${TOTAL_SKILLS} Skills</span> <span class="pe">7 ${l('books', 'livros')}</span></div>
      <h1>${l('Game Dev Agent Skills', 'Agent Skills de Jogos')}</h1>
      <p class="mu">${l(
        `Distilled from 7 classic books (GPP, GEA, Brewer UX/UI, Burgun Theory, Narrative Toolbox, Game Writing & Interactive Storytelling) into ${SKILLS_DADOS.length} shareable Agent Skills with checklists, LLM gotchas, 62 animated SVGs & clean Markdown twins. One more comes from making a real animated character.`,
        `Destiladas de 7 livros clássicos (GPP, GEA, Brewer UX/UI, Burgun Teoria, Narrative Toolbox, Game Writing e Interactive Storytelling) em ${SKILLS_DADOS.length} Agent Skills com checklists, armadilhas, 62 SVGs animados e espelhos em Markdown. Mais uma nasceu da criação de um personagem animado de verdade.`
      )}</p>
    </div>
  </header>

  ${SKILLS_PROPRIAS.map(s => `<a class="skill-destaque" href="${s.guide}"><img src="${s.image}" width="180" height="180" alt=""><span><strong>${l('Make an animated 3D character', 'Crie um personagem 3D animado')}</strong>${l('Turn the guard in 3D, see what he cost and follow the steps from one sentence to eleven animations.', 'Gire o guarda em 3D, veja quanto ele custou e siga os passos de uma frase a onze animações.')}</span></a>`).join('')}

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
        <button type="button" class="pack-pre" data-preset="ux" aria-pressed="false">${l('UX, HUD & Accessibility', 'UX, HUD e Acessibilidade')}</button>
        <button type="button" class="pack-pre" data-preset="design" aria-pressed="false">${l('Systems & Rule Elegance', 'Sistemas e Elegância')}</button>
        <button type="button" class="pack-pre" data-preset="narrative" aria-pressed="false">${l('Narrative, Dialogue & World', 'Narrativa, Diálogo e Mundo')}</button>
        <button type="button" class="pack-pre" data-preset="webgl" aria-pressed="false">${l('WebGL / Three.js Rescue', 'Resgate WebGL / Three.js')}</button>
        <button type="button" class="pack-pre" data-preset="llm" aria-pressed="false">${l('Zero-Slop AI Game', 'Jogo c/ IA sem Slop')}</button>
        <button type="button" class="pack-pre" data-preset="character" aria-pressed="false">${l('Animated 3D Character', 'Personagem 3D Animado')}</button>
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
        <li><a href="/llms-full.txt" data-raw><code>/llms-full.txt</code></a> — ${l(`Single-fetch Markdown digest of all 75 chapters, ${TOTAL_SKILLS} skills, 59 visuals & 61 terms`, `Digest único em Markdown com 75 capítulos, ${TOTAL_SKILLS} skills, 59 técnicas e 61 termos`)}</li>
        <li><a href="/skills/manifest.json" data-raw><code>/skills/manifest.json</code></a> — ${l(`Machine-readable JSON catalog of all ${TOTAL_SKILLS} skills & URLs`, `Catálogo JSON legível por máquinas com as ${TOTAL_SKILLS} skills e URLs`)}</li>
        <li><a href="/orcamento.md" data-raw><code>/orcamento.md</code></a> — ${l('Production frame-budget & VRAM targets in Markdown', 'Metas de quadro e VRAM em Markdown')}</li>
        <li><a href="/livros.md" data-raw><code>/livros.md</code></a> · <a href="/livros/padroes.md" data-raw><code>padroes.md</code></a> · <a href="/livros/engine.md" data-raw><code>engine.md</code></a> · <a href="/livros/ux-ui.md" data-raw><code>ux-ui.md</code></a> · <a href="/livros/teoria.md" data-raw><code>teoria.md</code></a> · <a href="/livros/narrativa.md" data-raw><code>narrativa.md</code></a> · <a href="/livros/escrita.md" data-raw><code>escrita.md</code></a> · <a href="/livros/storytelling.md" data-raw><code>storytelling.md</code></a></li>
      </ul>
      <p class="mu" style="margin-top:12px">${l('Tip: press ⌘K / Ctrl+K on any page and hit Shift+Enter on a skill to copy its SKILL.md instantly.', 'Dica: pressione ⌘K / Ctrl+K em qualquer página e use Shift+Enter em uma skill para copiar o SKILL.md na hora.')}</p>
    </div>
  </section>

  <section class="catalogo-livros">
    <h2>${l(`Browse & filter all ${TOTAL_SKILLS} Agent Skills`, `Explorar e filtrar todas as ${TOTAL_SKILLS} Agent Skills`)}</h2>
    <div class="filtros livros-filtros">
      <div class="pesquisa">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${l('Search skills by name, symptom, pattern, UX law or narrative craft', 'Buscar skills por nome, sintoma, padrão, UX ou narrativa')}" placeholder="${l('Search skills (e.g. cache, ASTC, Gestalt, WCAG, elegance, barks, foldback, cities)', 'Buscar skills (ex.: cache, ASTC, Gestalt, WCAG, elegância, barks, foldback, cidades)')}">
        <kbd aria-hidden="true">/</kbd>
      </div>
      <select disabled id="livro" aria-label="${l('Source book', 'Livro-fonte')}">
        <option value="">${l(`All sources (${TOTAL_SKILLS} skills)`, `Todas as origens (${TOTAL_SKILLS} skills)`)}</option>
        <option value="projeto">${l('Real project', 'Projeto real')} (${SKILLS_PROPRIAS.length})</option>
        <option value="padroes">Game Programming Patterns (${countBook('padroes')})</option>
        <option value="engine">Game Engine Architecture (${countBook('engine')})</option>
        <option value="ux-ui">Pocket Mentor UX UI (${countBook('ux-ui')})</option>
        <option value="teoria">Game Design Theory (${countBook('teoria')})</option>
        <option value="narrativa">Game Narrative Toolbox (${countBook('narrativa')})</option>
        <option value="escrita">Game Writing 2nd Ed. (${countBook('escrita')})</option>
        <option value="storytelling">Interactive Storytelling (${countBook('storytelling')})</option>
      </select>
      <select disabled id="dominio" aria-label="${l('Craft domain', 'Domínio')}">
        <option value="">${l(`All ${numDominios} domains`, `Todos os ${numDominios} domínios`)}</option>
        ${dominiosOpcoes}
      </select>
    </div>
    <div class="resultado"><span id="contador" role="status">${TOTAL_SKILLS} skills</span><button type="button" id="limpar" hidden>${l('Clear search and filters', 'Limpar busca e filtros')}</button></div>
    <div class="lista-skills">${proprias}${cards}</div>
  </section>`;

  return shellSkillPage({
    rota: 'skills',
    titulo: l(`Game Dev Agent Skills (${TOTAL_SKILLS} agentskills.io Skills)`, `Agent Skills de Jogos (${TOTAL_SKILLS} Skills agentskills.io)`),
    descricao: l(
      `${TOTAL_SKILLS} shareable, agentskills.io-compliant Agent Skills from 7 classic game development books (Engine, Patterns, UX/UI, Design Theory, Narrative & Storytelling) and one real 3D character, with 62 inline SVG diagrams and llms.txt.`,
      `${TOTAL_SKILLS} Agent Skills compartilháveis no padrão agentskills.io, de 7 livros clássicos de jogos (Engine, Padrões, UX/UI, Teoria de Design, Narrativa e Storytelling) e de um personagem 3D real, com 62 diagramas SVG e llms.txt.`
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
  const sigla = bookSiglaOf(skill);
  const installCmd = `mkdir -p ~/.agents/skills/${skill.name}/references && \\\ncurl -fsSL ${URL_BASE}/skills/${skill.name}/SKILL.md -o ~/.agents/skills/${skill.name}/SKILL.md && \\\ncurl -fsSL ${URL_BASE}/skills/${skill.name}/references/chapter.md -o ~/.agents/skills/${skill.name}/references/chapter.md`;

  const relFichas = (ch.fichas || []).filter(id => ids[id]).map(id => `<a class="chip" href="/t/${id}">${ids[id][2]}</a>`).join('');
  const relTermos = (ch.termos || []).filter(id => TERMOS_MAP[id]).map(id => `<a class="chip" href="/glossario#${id}">${TERMOS_MAP[id].pt}</a>`).join('');
  const siblingKeys = [
    ...(ch.engine || []).map(id => `engine:${id}`),
    ...(ch.padroes || []).map(id => `padroes:${id}`),
  ];
  const siblingMatches = [
    ...siblingKeys.map(k => SKILLS_DADOS.find(x => `${x.book}:${x.chapterId}` === k)),
    ...SKILLS_DADOS.filter(x => x.book === skill.book && x.name !== skill.name),
  ].filter(Boolean);
  const seenSib = new Set([skill.name]);
  const relSkills = siblingMatches
    .filter(x => !seenSib.has(x.name) && seenSib.add(x.name))
    .slice(0, 6)
    .map(x => `<a class="chip" href="/skills/${x.name}">${x.name}</a>`).join('');

  const firstFicha = (ch.fichas || []).find(id => ids[id]);
  const firstTermo = (ch.termos || []).find(id => TERMOS_MAP[id]);
  const masteryBar = `<nav class="barra-mestria" aria-label="${l('Learning and implementation path', 'Caminho de estudo e implementação')}">
    <a class="mestria-passo" href="${bookRouteOf(skill)}"><span class="m-num">1</span>${l('Book', 'Livro')}: ${sigla} ${l('Ch.', 'Cap.')} ${ch.num}</a>
    ${firstFicha ? `<a class="mestria-passo" href="/t/${firstFicha}"><span class="m-num">2</span>${l('Visual', 'Visual')}: ${ids[firstFicha][2]}</a>` : ''}
    ${firstTermo ? `<a class="mestria-passo" href="/glossario#${firstTermo}"><span class="m-num">3</span>${l('Lab', 'Lab')}: ${TERMOS_MAP[firstTermo].pt}</a>` : ''}
    <span class="mestria-passo ativo"><span class="m-num">4</span>${l('AI Skill', 'Skill IA')}</span>
    ${ch.prompt ? `<a class="mestria-passo" href="/prompts#${ch.prompt}"><span class="m-num">5</span>${l('Prompt', 'Prompt')} →</a>` : ''}
  </nav>`;

  const conteudo = `
  <nav class="voltar">${voltar('/skills', l(`All ${TOTAL_SKILLS} Agent Skills`, `Todas as ${TOTAL_SKILLS} Agent Skills`))}<a class="topo" href="${bookRouteOf(skill)}">${l('Open book chapter', 'Abrir capítulo do livro')} →</a></nav>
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
  ${emblemaCapitulo(skill.book, ch, isPt, 1)}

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
        <h2>${iconeExplicacao('evitar')} ${l('Gotchas & LLM anti-patterns', 'Armadilhas e erros típicos de LLMs')}</h2>
        <ul class="skill-gotchas">${skill.gotchas.map(g => `<li>${fmt(g)}</li>`).join('')}</ul>
      </div>
      <div>
        <h2>${iconeExplicacao('verificar')} ${l('Validation loop & acceptance gate', 'Loop de validação e critério de aceite')}</h2>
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

// Page of a skill written from our own project. It has several files, so it shows each one.
export function paginaSkillPropria(s, estilo) {
  const isPt = pt();
  const title = isPt ? s.titlePt : s.title;
  const instalar = comandoInstalar(s, URL_BASE);
  const conteudo = `
  <nav class="voltar">${voltar('/skills', l(`All ${TOTAL_SKILLS} Agent Skills`, `Todas as ${TOTAL_SKILLS} Agent Skills`))}<a class="topo" href="${s.guide}">${l('Open the guide', 'Abrir o guia')} →</a></nav>
  <p class="livro-meta"><span class="pe g">agentskills.io · MIT</span> <span class="pe">${l('Real project', 'Projeto real')}</span> <span class="pe">${domainLabel(s.domain, isPt)}</span></p>
  <h1>${esc(title)}</h1>
  <p class="skill-slug-lg"><code>skills/${s.name}/SKILL.md</code></p>
  <div class="skill-toolbar">
    <button type="button" class="cop" data-copiar="${escAttr(s.raw)}">${l('Copy SKILL.md', 'Copiar SKILL.md')}</button>
    <a class="btn-sec" href="${s.guide}">${l('Step by step, with pictures', 'Passo a passo, com imagens')}</a>
    <span class="mu status-cop" role="status"></span>
  </div>
  <div class="conceito livro-conceito propria">
    <h2>${l('What it is for', 'Para que serve')}</h2>
    <p class="intencao">${esc(isPt ? s.descriptionPt : s.description)}</p>
    <h2>${l('Install the whole folder', 'Instale a pasta inteira')}</h2>
    <p>${fmt(l('For Claude Code, change `~/.agents` to `~/.claude` in the first line.', 'No Claude Code, troque `~/.agents` por `~/.claude` na primeira linha.'))}</p>
    <div class="cmd-wrap">
      <pre class="esquema" tabindex="0"><code>${esc(instalar)}</code></pre>
      <button type="button" class="cop" data-copiar="${escAttr(instalar)}">${l('Copy install command', 'Copiar comando')}</button>
      <span class="mu status-cop" role="status"></span>
    </div>
    <h2>${l('Read the files', 'Leia os arquivos')}</h2>
    ${isPt ? '<p>Os arquivos estão em inglês, como nas outras skills. O agente conversa com você em português.</p>' : ''}
    ${s.arquivos.map((f, i) => `<details class="raw-skill-box"${i ? '' : ' open'}>
      <summary>${f}</summary>
      <div class="raw-pre"><pre tabindex="0" aria-label="${f}"><code>${esc(s.textos[f])}</code></pre></div>
      <p><a class="chip" href="/skills/${s.name}/${f}" data-raw>${l('Open the raw file', 'Abrir o arquivo puro')}</a></p>
    </details>`).join('')}
  </div>`;
  return shellSkillPage({
    rota: `skills/${s.name}`, titulo: `${title} · Agent Skill`, descricao: isPt ? s.descriptionPt : s.description,
    estilo, classe: 'livros-hub skill-pagina', conteudo, mdPath: `/skills/${s.name}/SKILL.md`,
  });
}

// 3. Generate ALL machine/LLM files once on the English build pass.
export async function gerarArquivosLLM(publicDir) {
  const write = (rel, text) => {
    const dest = new URL(rel, publicDir);
    fs.mkdirSync(new URL('.', dest), { recursive: true });
    fs.writeFileSync(dest, text);
  };

  const enBooks = await loadEnglishBooks();
  const enBookList = Object.values(enBooks);
  const enIds = ids;
  const enTermosMap = TERMOS_MAP;

  const manifest = [];
  const rawSkillsByName = {};

  for (const s of SKILLS_DADOS) {
    const bk = enBooks[s.book];
    const ch = bk.map[s.chapterId];
    const rawSkill = renderSkillMarkdown(s, enBooks, enIds, enTermosMap);
    const refChap = renderChapterMarkdown(bk, ch, s);
    rawSkillsByName[s.name] = rawSkill;

    write(`skills/${s.name}/SKILL.md`, rawSkill);
    write(`skills/${s.name}/references/chapter.md`, refChap);

    manifest.push({
      name: s.name,
      title: s.title,
      titlePt: s.titlePt,
      description: s.description,
      book: s.book,
      specialty: Boolean(s.specialty),
      bookTitle: bk.livro.titulo,
      chapter: ch.num,
      chapterId: s.chapterId,
      pages: ch.paginas,
      domain: s.domain,
      skillUrl: `${URL_BASE}/skills/${s.name}/SKILL.md`,
      referenceUrl: `${URL_BASE}/skills/${s.name}/references/chapter.md`,
      pageUrl: `${URL_BASE}/skills/${s.name}`,
      chapterUrl: `${URL_BASE}${bk.route}#${s.chapterId}`,
      relatedTechniques: ch.fichas || [],
      relatedGlossary: ch.termos || [],
    });
  }

  for (const s of SKILLS_PROPRIAS) manifest.push({
    name: s.name, title: s.title, titlePt: s.titlePt, description: s.description,
    source: 'project', domain: s.domain,
    skillUrl: `${URL_BASE}/skills/${s.name}/SKILL.md`,
    pageUrl: `${URL_BASE}/skills/${s.name}`,
    guideUrl: `${URL_BASE}${s.guide}`,
    files: s.arquivos.map(f => `${URL_BASE}/skills/${s.name}/${f}`),
  });
  const mdProprias = manifest.filter(m => m.source === 'project')
    .map(m => `- [${m.name}](${m.skillUrl}): ${m.title}. [Guide](${m.guideUrl}.md), files: ${m.files.slice(1).map(u => `[${u.split('/').pop()}](${u})`).join(', ')}`);

  write('skills/manifest.json', JSON.stringify({
    spec: 'https://agentskills.io/specification',
    bestPractices: 'https://agentskills.io/skill-creation/best-practices',
    library: URL_BASE,
    count: manifest.length,
    skills: manifest,
  }, null, 2) + '\n');

  // Clean Markdown index of all 60 skills (/skills.md)
  const skillsIndexMd = [
    '# Game Development Agent Skills (agentskills.io)',
    '',
    `> ${manifest.length} spec-compliant Agent Skills: ${SKILLS_DADOS.length} distilled from 7 classic game development books (Engine, Patterns, UX/UI, Design Theory, Narrative Design, Game Writing & Interactive Storytelling) and ${SKILLS_PROPRIAS.length} from a real 3D character.`,
    `> Machine catalog: ${URL_BASE}/skills/manifest.json · Full site index: ${URL_BASE}/llms.txt`,
    '',
    '## From a real project', '', ...mdProprias, '',
    ...enBookList.flatMap(bk => {
      const items = manifest.filter(m => m.book === bk.id);
      return [
        `## ${bk.authorLabel} (${items.length} skills)`,
        '',
        ...items.map(m => `- **[${m.name}](${m.skillUrl})** (${m.specialty ? 'Deep-Dive · ' : ''}Ch. ${m.chapter}, ${m.pages}) — ${m.description} ([reference](${m.referenceUrl}))`),
        '',
      ];
    }),
  ].join('\n');
  write('skills.md', skillsIndexMd);

  // Clean Markdown exports of all 7 structured books (/livros/<book>.md + /livros.md)
  const bookMdById = {};
  let totalChapters = 0;
  for (const bk of enBookList) {
    totalChapters += bk.caps.length;
    const md = [
      `# ${bk.livro.titulo} — ${bk.livro.autor}`,
      '',
      `> ${bk.livro.edicao}`,
      `> Interactive page: ${URL_BASE}${bk.route}`,
      '',
      ...bk.caps.map(ch => {
        const sk = SKILLS_DADOS.find(x => x.book === bk.id && x.chapterId === ch.id && !x.specialty)
          || SKILLS_DADOS.find(x => x.book === bk.id && x.chapterId === ch.id)
          || null;
        return renderChapterMarkdown(bk, ch, sk);
      }),
    ].join('\n---\n\n');
    bookMdById[bk.id] = md;
    write(bk.mdFile, md);
  }

  const livrosHubMd = [
    '# 9 Classic Game Development Books',
    '',
    ...enBookList.map(bk => `- [${bk.authorLabel} (${bk.caps.length} chapters)](${URL_BASE}/${bk.mdFile})`),
    `- [All ${TOTAL_SKILLS} Agent Skills (agentskills.io)](${URL_BASE}/skills.md)`,
    `- [Interactive Game Design Books — Sellers (12 ch.) & Swink (19 ch.)](${URL_BASE}/design)`,
    '',
  ].join('\n');
  write('livros.md', livrosHubMd);

  // Clean Markdown twin for all 59 visual techniques (/t/<id>.md)
  const techSummaries = [];
  for (const [id, , nome, en, use, evite, peso, jogos] of TECNICAS) {
    const x = DETALHES[id] || oficina[id];
    const relSkills = SKILLS_DADOS
      .filter(s => (enBooks[s.book].map[s.chapterId].fichas || []).includes(id))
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
  write('personagem-3d.md', renderPersonagemMarkdown());
  const deepGeaMd = renderDeepChapterMarkdownGea();
  if (deepGeaMd) write('livros/engine/motor-renderizacao.md', deepGeaMd);

  // Global bilingual search index for Cmd+K Command Palette (/search-index.json)
  const [
    ptContent, ptEng, ptPad, ptGea, ptUx, ptTeo, ptNar, ptEsc, ptSto,
    ptRoteiros, enRoteiros, { livros: designLivros }
  ] = await Promise.all([
    import('./content.js'),
    import('./engenharia.js'),
    import('./livros-padroes.js'),
    import('./livros-engine.js'),
    import('./livros-ux.js'),
    import('./livros-teoria.js'),
    import('./livros-narrativa.js'),
    import('./livros-escrita.js'),
    import('./livros-storytelling.js'),
    import('./roteiros.js'),
    import('./en/roteiros.js'),
    import('./design/livros.js'),
  ]);
  const ptBookMaps = {
    padroes: ptPad.PADROES_MAP,
    engine: ptGea.ENGINE_MAP,
    'ux-ui': ptUx.MAP_UX,
    teoria: ptTeo.MAP_TEORIA,
    narrativa: ptNar.MAP_NARRATIVA,
    escrita: ptEsc.MAP_ESCRITA,
    storytelling: ptSto.MAP_STORYTELLING,
  };
  const ptTechMap = Object.fromEntries(ptContent.TECNICAS.map(t => [t[0], t]));
  const ptTermMap = Object.fromEntries(ptEng.termos.map(t => [t.id, t]));

  const searchIndex = [
    { kind: 'tool', href: '/orcamento', tEn: 'Frame Budget & Mobile VRAM Estimator', tPt: 'Orçamento de Quadro e VRAM Mobile', sEn: '16.6ms waterfall, ASTC vs RGBA8 & 3-step game triage', sPt: 'Cascata 16,6ms, ASTC vs RGBA8 e triagem em 3 passos', k: 'fps budget calculator vram astc diagnose triage stutter mobile' },
    { kind: 'tool', href: '/skills', tEn: `${TOTAL_SKILLS} Agent Skills & Pack Builder`, tPt: `${TOTAL_SKILLS} Agent Skills e Montador de Pacotes`, sEn: 'Installable agentskills.io SKILL.md packs from 7 books and a real character', sPt: 'Pacotes SKILL.md de 7 livros clássicos e de um personagem real', k: 'skills agentskills claude codex cursor pack bundle install' },
    { kind: 'tool', href: '/livros', tEn: '9 Classic Game Dev Books Hub', tPt: 'Hub dos 9 Livros Clássicos de Jogos', sEn: 'Engine, Patterns, UX/UI, Design Theory, Narrative, Writing & Storytelling', sPt: 'Engine, Padrões, UX/UI, Teoria, Narrativa, Escrita e Storytelling', k: 'books livros gpp gea brewer burgun heussner bateman glassner sellers swink' },
    { kind: 'tool', href: '/matsynth', tEn: 'Matsynth PBR Material Studio', tPt: 'Estúdio de Materiais PBR Matsynth', sEn: 'Move light across six procedural bark and floor materials', sPt: 'Mova a luz em seis materiais procedurais', k: 'matsynth pbr textures normal roughness material' },
    { kind: 'tool', href: '/llms.txt', raw: true, tEn: 'llms.txt — LLM Discovery Index', tPt: 'llms.txt — Índice Markdown para LLMs', sEn: 'Clean Markdown endpoints for every book, skill and technique', sPt: 'Endpoints limpos em Markdown para livros, skills e técnicas', k: 'llms txt markdown raw ai crawler' },
    ...SKILLS_PROPRIAS.flatMap(s => [
      { kind: 'tool', href: s.guide, tEn: 'Make an animated 3D character', tPt: 'Crie um personagem 3D animado', sEn: 'Step by step, real cost, defects and a guard to turn in 3D', sPt: 'Passo a passo, custo real, defeitos e um guarda para girar em 3D', k: s.search },
      { kind: 'skill', slug: s.name, href: `/skills/${s.name}`, tEn: s.title, tPt: s.titlePt, sEn: `${s.name} · Real project`, sPt: `${s.name} · Projeto real`, k: `${s.name} ${s.domain} ${s.search}` },
    ]),
    ...SKILLS_DADOS.map(s => {
      const bk = enBooks[s.book];
      const ch = bk.map[s.chapterId];
      return {
        kind: 'skill', slug: s.name, href: `/skills/${s.name}`,
        tEn: s.title, tPt: s.titlePt,
        sEn: `${s.name} · ${bk.sigla} Ch. ${ch.num}`,
        sPt: `${s.name} · ${bk.sigla} Cap. ${ch.num}`,
        k: `${s.name} ${s.domain} ${bk.sigla} ${ch.busca}`,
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
    ...enBookList.flatMap(bk => bk.caps.map(ch => {
      const cPt = ptBookMaps[bk.id][ch.id];
      return {
        kind: 'book', href: `${bk.route}#${ch.id}`,
        tEn: `${bk.sigla} Ch. ${ch.num} · ${ch.pt}`,
        tPt: `${bk.sigla} Cap. ${ch.num} · ${cPt.pt}`,
        sEn: `${bk.livro.titulo} · ${ch.en}`,
        sPt: `${bk.livro.titulo} · ${cPt.en}`,
        k: `${ch.busca} ${cPt.busca} ${bk.sigla} ${bk.livro.autor}`,
      };
    })),
    ...(deepGeaMd ? [{
      kind: 'book', href: '/livros/engine/motor-renderizacao',
      tEn: 'GEA Ch. 10 Deep Edition · The Rendering Engine',
      tPt: 'GEA Cap. 10 Profundo · O Motor de Renderização',
      sEn: 'Steps 1–8 verified: 168/168 ledger, 65 inspected figures, Z-Buffer calculator & 2025–2026 updates',
      sPt: 'Etapas 1–8 verificadas: 168/168 ledger, 65 figuras inspecionadas, calculadora Z-Buffer e atualizações 2025–2026',
      k: 'rendering engine z-buffer reversed-z early-z deferred pbr shadows gamma deep chapter',
    }] : []),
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
    `> Bilingual open reference for game graphics, engine architecture, programming patterns, UX/UI, game design theory, game feel, interactive narrative, and ${TOTAL_SKILLS} installable agentskills.io Agent Skills from classic books and a real 3D character.`,
    '> Every skill, book chapter, visual technique, and glossary entry is available in clean Markdown with zero HTML chrome.',
    '',
    '## Full Digest & Machine Catalogs',
    '',
    `- [Complete Markdown digest (all 7 structured books, ${TOTAL_SKILLS} skills, 59 visuals & 61 glossary terms)](${URL_BASE}/llms-full.txt): Single-file knowledge corpus`,
    `- [Agent Skills JSON manifest](${URL_BASE}/skills/manifest.json): Machine-readable metadata for all ${TOTAL_SKILLS} skills`,
    `- [Agent Skills Markdown index](${URL_BASE}/skills.md): All ${TOTAL_SKILLS} skills grouped by source`,
    `- [Frame Budget & Diagnostics Reference](${URL_BASE}/orcamento.md): Production FPS, draw-call, VRAM & symptom triage targets`,
    `- [Guide: make an animated 3D game character](${URL_BASE}/personagem-3d.md): Steps, prompts, real cost, defects with cause and fix, limits, and a sample .glb`,
    `- [Global Search Index JSON](${URL_BASE}/search-index.json): Structured index of all ${searchIndex.length} techniques, skills, book chapters, labs & prompts`,
    '',
    '## Complete Book Guides (Markdown)',
    '',
    ...enBookList.map(bk => `- [${bk.authorLabel} (${bk.caps.length} chapters)](${URL_BASE}/${bk.mdFile}): ${bk.livro.edicao}`),
    ...(deepGeaMd ? [`- [GEA Ch. 10 Deep Edition — The Rendering Engine (168/168 Ledger · 65 Visually Inspected Figures)](${URL_BASE}/livros/engine/motor-renderizacao.md): Full 3-provenance synthesis, redrawn figures & 2025–2026 updates`] : []),
    `- [Books Hub (9 books)](${URL_BASE}/livros.md): Overview connecting engine, design, UX/UI and narrative books`,
    `- [Engineering Glossary (61 terms)](${URL_BASE}/glossario.md): Definitions, mechanics and game verification checks`,
    '',
    '## Agent Skills: from a real project', '', ...mdProprias, '',
    ...enBookList.flatMap(bk => {
      const items = manifest.filter(m => m.book === bk.id);
      return [
        `## Agent Skills — ${bk.authorLabel} (${items.length} SKILL.md files)`,
        '',
        ...items.map(m => `- [${m.name}](${m.skillUrl}): ${m.title} (${m.specialty ? 'Deep-Dive · ' : ''}Ch. ${m.chapter}, ${m.pages}) — [chapter reference](${m.referenceUrl})`),
        '',
      ];
    }),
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
    `> Contains: ${TOTAL_SKILLS} agentskills.io SKILL.md specs + ${totalChapters} structured book chapters across 7 books + 59 visual techniques + 61 glossary terms.`,
    '',
    '========================================================================',
    `PART 1: ALL ${TOTAL_SKILLS} AGENT SKILLS (AGENTSKILLS.IO FORMAT)`,
    '========================================================================',
    '',
    ...SKILLS_DADOS.map(s => rawSkillsByName[s.name]),
    ...SKILLS_PROPRIAS.flatMap(s => s.arquivos.filter(f => f.endsWith('.md')).map(f => s.textos[f])),
    renderPersonagemMarkdown(),
    '',
    ...enBookList.flatMap((bk, idx) => [
      '========================================================================',
      `PART ${idx + 2}: ${bk.livro.titulo.toUpperCase()} (${bk.caps.length} CHAPTERS)`,
      '========================================================================',
      '',
      bookMdById[bk.id],
      '',
    ]),
    '========================================================================',
    `PART ${enBookList.length + 2}: 59 VISUAL TECHNIQUES`,
    '========================================================================',
    '',
    ...techSummaries,
    '',
    '========================================================================',
    `PART ${enBookList.length + 3}: 61 ENGINEERING GLOSSARY TERMS`,
    '========================================================================',
    '',
    glossMd,
  ].join('\n');
  write('llms-full.txt', llmsFull);

  return rawSkillsByName;
}

// Compute raw SKILL.md strings in-memory for either language build (en or pt).
export async function carregarRawSkills() {
  const [enBooks, enContent, enEngTermos] = await Promise.all([
    loadEnglishBooks(),
    import('./en/content.js'),
    import('./en/engenharia.js'),
  ]);
  const enIds = Object.fromEntries(enContent.TECNICAS.map(t => [t[0], t]));
  const enTermosMap = Object.fromEntries(enEngTermos.termos.map(t => [t.id, t]));
  const map = {};
  for (const s of SKILLS_DADOS) {
    map[s.name] = renderSkillMarkdown(s, enBooks, enIds, enTermosMap);
  }
  return map;
}

export { SKILLS_DADOS, SKILLS_MAP };
