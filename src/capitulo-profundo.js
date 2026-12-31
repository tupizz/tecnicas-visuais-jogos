// Deep Chapter Reader (Steps 1–8) for Game Dev Workbench (tecnicas-visuais-jogos).
// Renders bilingual HTML (/livros/engine/motor-renderizacao & /pt/livros/engine/motor-renderizacao)
// and clean LLM-ready Markdown (/livros/engine/motor-renderizacao.md) directly from verified
// knowledge/chapters/gea-2e-ch10.json, knowledge/ledgers/gea-2e.ledger.json,
// knowledge/qa/gea-2e-ch10.json, knowledge/concept-map.json, knowledge/updates-2025-2026.json,
// and knowledge/skill-evals.json.
import fs from 'node:fs';
import { cabecalho, voltar } from './guia.js';
import { marca } from './navegacao.js';
import { lang } from './textos.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';
const ROOT = new URL('..', import.meta.url);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replaceAll('"', '&quot;');
const fmt = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

function readJson(rel, fallback = null) {
  const url = new URL(rel, ROOT);
  if (!fs.existsSync(url)) return fallback;
  return JSON.parse(fs.readFileSync(url, 'utf8'));
}

export function loadDeepChapterBundle(bookSlug = 'gea-2e', chapterNum = 10) {
  const chTag = `ch${String(chapterNum).padStart(2, '0')}`;
  const chapter = readJson(`knowledge/chapters/${bookSlug}-${chTag}.json`);
  if (!chapter) return null;
  const ledger = readJson(`knowledge/ledgers/${bookSlug}.ledger.json`);
  const qa = readJson(`knowledge/qa/${bookSlug}-${chTag}.json`);
  const conceptMap = readJson('knowledge/concept-map.json');
  const updates = readJson('knowledge/updates-2025-2026.json');
  const skillEvals = readJson('knowledge/skill-evals.json');

  const chItems = (ledger?.items || []).filter(it => it.chapterNum === chapterNum);
  const ledgerStats = {
    total: chItems.length,
    extracted: chItems.filter(it => it.status === 'extracted').length,
    merged: chItems.filter(it => it.status === 'merged').length,
    skipped: chItems.filter(it => it.status === 'skipped').length,
  };
  return { chapter, ledger, ledgerStats, chItems, qa, conceptMap, updates, skillEvals };
}

const pick = (obj, k) => (obj && typeof obj === 'object' ? (obj[k] ?? obj.en ?? '') : String(obj ?? ''));

function renderInteractiveZBufferLab(isPt) {
  return `<section id="tradeoff-simulador" class="deep-stage-panel" aria-labelledby="zsim-titulo">
    <div class="deep-stage-head">
      <span class="deep-kicker">${isPt ? 'CONTROLE INTERATIVO DE TRADE-OFF' : 'INTERACTIVE TRADE-OFF EXPLORER'}</span>
      <h2 id="zsim-titulo">${isPt ? 'Calculadora Real de Precisão do Z-Buffer: Standard vs. Reversed-Z' : 'Live Z-Buffer Precision Calculator: Standard vs. Reversed-Z'}</h2>
      <p class="mu">${isPt
        ? 'Arraste o plano próximo (near) e o plano distante (far) e alterne o formato de profundidade para medir em tempo real o passo mínimo resolvível (em mm) usando ULP exato de float32.'
        : 'Drag the near and far clip planes and switch depth formats to measure real resolvable depth steps (in mm) computed via exact IEEE-754 float32 ULP math.'}</p>
    </div>
    <div class="sim-controls" role="group" aria-label="${isPt ? 'Formato de profundidade' : 'Depth buffer format'}">
      <button type="button" class="sim-mode active" data-z-mode="int24" aria-pressed="true">Standard 24-bit int (0→1)</button>
      <button type="button" class="sim-mode" data-z-mode="fp32std" aria-pressed="false">Standard fp32 (0→1)</button>
      <button type="button" class="sim-mode" data-z-mode="fp32rev" aria-pressed="false">Reversed-Z fp32 (1→0)</button>
    </div>
    <div class="z-sliders">
      <label for="z-near">
        <span>${isPt ? 'Plano próximo (near)' : 'Near clip plane'}: <strong id="z-near-val">0.10 m</strong></span>
        <input id="z-near" type="range" min="0.01" max="5.0" step="0.01" value="0.10">
      </label>
      <label for="z-far">
        <span>${isPt ? 'Plano distante (far)' : 'Far clip plane'}: <strong id="z-far-val">5000 m</strong></span>
        <input id="z-far" type="range" min="200" max="25000" step="100" value="5000">
      </label>
    </div>
    <div class="sim-output" id="z-output" aria-live="polite">
      <div class="sim-status" id="z-verdict">${isPt ? 'Calculando precisão...' : 'Computing depth precision...'}</div>
      <div class="z-bars" id="z-bars"></div>
    </div>
  </section>`;
}

export function paginaCapituloProfundoGea(estilo) {
  const bundle = loadDeepChapterBundle('gea-2e', 10);
  if (!bundle) throw new Error('Missing knowledge/chapters/gea-2e-ch10.json');
  const { chapter, ledger, ledgerStats, qa, conceptMap, updates, skillEvals } = bundle;
  const isPt = lang === 'pt-BR';
  const k = isPt ? 'pt' : 'en';
  const rota = 'livros/engine/motor-renderizacao';
  const mdPath = `/${rota}.md`;
  const title = pick(chapter.title, k);
  const shortAns = pick(chapter.shortAnswer, k);
  const qaScore = qa ? `${qa.score}/${qa.total}` : 'Pending';
  const hasExplainer = fs.existsSync(new URL('public/media/explainers/gea-rendering-pipeline.mp4', ROOT));

  const problemCards = (chapter.problemEntryPoints || []).map(p => `
    <a class="prob-card" href="#${escAttr(p.targetSection)}">
      <span class="prob-tag">${esc(p.sectionsRef || p.examples)}</span>
      <strong>${esc(pick(p.symptom, k))}</strong>
      <span class="prob-go">${isPt ? 'Ir para seção →' : 'Jump to section →'}</span>
    </a>`).join('');

  const tocLinks = [
    `<a href="#resumo-executivo">${isPt ? 'Resposta curta' : 'Short answer'}</a>`,
    `<a href="#entrar-por-problema">${isPt ? 'Entrar por problema' : 'Enter by problem'}</a>`,
    ...(hasExplainer ? [`<a href="#explicador-animado">${isPt ? 'Animação HyperFrames' : 'HyperFrames explainer'}</a>`] : []),
    `<a href="#tradeoff-simulador">${isPt ? 'Calculadora Z-Buffer' : 'Z-Buffer calculator'}</a>`,
    ...chapter.sections.map((s, idx) => `<a href="#${escAttr(s.id)}"><span>${String(idx + 1).padStart(2, '0')}</span> ${esc(pick(s.title, k))}</a>`),
    `<a href="#figuras-inspecionadas">${isPt ? `Figuras (${chapter.figures.length})` : `Inspected figures (${chapter.figures.length})`}</a>`,
    `<a href="#mapa-entre-livros">${isPt ? 'Mapa entre livros' : 'Cross-book map'}</a>`,
    `<a href="#atualizacoes-2025-2026">${isPt ? 'Atualizações 2025–2026' : '2025–2026 Updates'}</a>`,
    `<a href="#prova-verificacao">${isPt ? 'Auditoria &amp; Prova QA' : 'Ledger &amp; QA Proof'}</a>`,
  ].join('');

  const sectionsHtml = chapter.sections.map((s, idx) => {
    const sTitle = pick(s.title, k);
    const plain = pick(s.authorSays?.plainLanguage, k);
    const theoryArr = s.authorSays?.fullTheory?.[k] || [];
    const principles = s.authorSays?.principles || [];
    const stepsArr = s.inference?.howToApply?.steps?.[k] || [];
    const whereFits = pick(s.inference?.howToApply?.whereItFits, k);
    const whenNot = pick(s.inference?.howToApply?.whenNotToUse, k);
    const verifCheck = pick(s.inference?.howToApply?.verificationCheck, k);
    const tradeOffs = s.inference?.tradeOffs || [];
    const mistakes = s.inference?.commonMistakes?.[k] || [];
    const exTitle = pick(s.workedExample?.title, k);
    const exScenario = pick(s.workedExample?.scenario, k);
    const exOutcome = pick(s.workedExample?.outcome, k);
    const exCode = s.workedExample?.codeOrNumbers || '';
    const linksHtml = (s.links || []).map(lk => `
      <li><span class="link-badge link-${escAttr(lk.type)}">${esc(lk.type.toUpperCase())}</span>
        <strong>${esc(lk.targetRef)}</strong> — ${fmt(pick(lk.explanation, k))}</li>`).join('');
    const terms = Array.isArray(s.searchTerms)
      ? s.searchTerms
      : [...(s.searchTerms?.[k] || s.searchTerms?.en || [])];

    return `<article id="${escAttr(s.id)}" class="deep-section">
      <header class="deep-sec-hd">
        <div class="deep-sec-meta">
          <span class="pe g">${isPt ? 'SEÇÃO' : 'SECTION'} ${String(idx + 1).padStart(2, '0')}</span>
          <span class="pe">${esc(s.source?.pages || s.pages)}</span>
          <span class="mu">${esc(s.source?.book)} · Ch. ${esc(s.source?.chapter)}</span>
        </div>
        <h2>${esc(sTitle)}</h2>
      </header>

      <div class="prov-band prov-author">
        <div class="prov-head">
          <span class="prov-pill prov-pill-author">${isPt ? '1 · O QUE O AUTOR DIZ (FONTE PRIMÁRIA)' : '1 · WHAT THE AUTHOR SAYS (PRIMARY SOURCE)'}</span>
          <span class="mu">${esc(s.source?.pages || s.pages)}</span>
        </div>
        <p class="prov-plain"><strong>${isPt ? 'Em linguagem simples:' : 'In plain language:'}</strong> ${fmt(plain)}</p>
        <details class="prov-depth" open>
          <summary>${isPt ? 'Teoria completa e raciocínio do livro' : 'Full theory &amp; reasoning from the book'}</summary>
          <div class="prov-body">
            ${theoryArr.map(p => `<p>${fmt(p)}</p>`).join('')}
            ${principles.length ? `<h4>${isPt ? 'Princípios e regras do capítulo' : 'Chapter principles &amp; rules'}</h4>
            <ul class="deep-list">${principles.map(pr => `<li><strong>${esc(pick(pr.name, k) || pick(pr.rule, k))}:</strong> ${fmt(pick(pr.rule, k))} ${pr.rationale ? `<span class="mu">— ${fmt(pick(pr.rationale, k))}</span>` : ''}</li>`).join('')}</ul>` : ''}
          </div>
        </details>
      </div>

      <div class="prov-band prov-inference">
        <div class="prov-head">
          <span class="prov-pill prov-pill-infer">${isPt ? '2 · SÍNTESE DE ENGENHARIA (APLICAÇÃO &amp; TRADE-OFFS)' : '2 · ENGINEERING INFERENCE (APPLICATION &amp; TRADE-OFFS)'}</span>
        </div>
        <h4>${isPt ? 'Como aplicar passo a passo' : 'How to apply step by step'}</h4>
        <ol class="deep-steps">${stepsArr.map(st => `<li>${fmt(st)}</li>`).join('')}</ol>
        <div class="fit-grid">
          <div class="fit-box fit-yes"><strong>${isPt ? 'Onde aplicar' : 'Where it fits'}</strong><p>${fmt(whereFits)}</p></div>
          <div class="fit-box fit-no"><strong>${isPt ? 'Quando NÃO usar / limites' : 'When NOT to use / limits'}</strong><p>${fmt(whenNot)}</p></div>
        </div>
        <p class="verif-line"><strong>${isPt ? 'Como verificar se foi bem aplicado:' : 'How to verify it was applied well:'}</strong> ${fmt(verifCheck)}</p>
        ${tradeOffs.length ? `<h4>${isPt ? 'Trade-offs arquiteturais' : 'Architectural trade-offs'}</h4>
        <ul class="deep-list">${tradeOffs.map(t => `<li><strong>${esc(pick(t.decision, k))}:</strong> ${fmt(pick(t.analysis, k))}</li>`).join('')}</ul>` : ''}
        ${mistakes.length ? `<h4>${isPt ? 'Erros comuns' : 'Common mistakes'}</h4>
        <ul class="deep-list">${mistakes.map(m => `<li>${fmt(m)}</li>`).join('')}</ul>` : ''}
      </div>

      <div class="prov-band prov-example">
        <div class="prov-head">
          <span class="prov-pill prov-pill-example">${isPt ? '3 · EXEMPLO PRÁTICO ORIGINAL (CRIADO PARA A BANCADA)' : '3 · ORIGINAL WORKED EXAMPLE (SYNTHESIZED FOR WORKBENCH)'}</span>
        </div>
        <h4>${esc(exTitle)}</h4>
        <p>${fmt(exScenario)}</p>
        <pre class="deep-code"><code>${esc(exCode)}</code></pre>
        <p class="example-outcome"><strong>${isPt ? 'Resultado verificado:' : 'Verified outcome:'}</strong> ${fmt(exOutcome)}</p>
      </div>

      <footer class="deep-sec-foot">
        <div class="deep-links">
          <h4>${isPt ? 'Conexões no mapa de conhecimento' : 'Connections across the knowledge graph'}</h4>
          <ul>${linksHtml}</ul>
        </div>
        ${terms.length ? `<div class="deep-tags"><span class="mu">${isPt ? 'Termos de busca:' : 'Search terms:'}</span> ${terms.slice(0, 12).map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
      </footer>
    </article>`;
  }).join('');

  const svgFigs = (chapter.figures || []).filter(f => f.originalRedraw?.svg);
  const asciiOnlyFigs = (chapter.figures || []).filter(f => !f.originalRedraw?.svg);

  const renderFigCard = fig => `
    <article id="${escAttr(fig.id || fig.figRef)}" class="deep-fig-card">
      <div class="deep-sec-meta">
        <span class="pe g">${esc(fig.figRef)}</span>
        <span class="pe">${isPt ? 'PNG original inspecionado' : 'Original PNG inspected'}</span>
        ${fig.bookPage ? `<span class="mu">p. ${esc(fig.bookPage)}</span>` : ''}
      </div>
      <h3>${esc(pick(fig.title, k))}</h3>
      ${fig.originalRedraw?.svg ? `<div class="deep-svg-stage">${fig.originalRedraw.svg}</div>` : ''}
      ${fig.originalRedraw?.ascii ? `<details class="ascii-toggle"${fig.originalRedraw?.svg ? '' : ' open'}><summary>${isPt ? 'Diagrama ASCII (para LLMs e terminal)' : 'ASCII schematic (LLM &amp; terminal copy)'}</summary><pre class="deep-code"><code>${esc(fig.originalRedraw.ascii)}</code></pre></details>` : ''}
      <dl class="fig-dl">
        <dt>${isPt ? 'O que mostra' : 'What it shows'}</dt><dd>${fmt(pick(fig.whatItShows, k))}</dd>
        <dt>${isPt ? 'Como ler' : 'How to read'}</dt><dd>${fmt(pick(fig.howToRead, k))}</dd>
        <dt>${isPt ? 'Insight central' : 'Key insight'}</dt><dd><strong>${fmt(pick(fig.keyInsight, k))}</strong></dd>
      </dl>
    </article>`;

  const conceptsHtml = (conceptMap?.concepts || []).map(c => `
    <article class="concept-card">
      <h3>${esc(pick(c.name, k))}</h3>
      <p class="mu">${c.sources.map(src => `${esc(src.bookTitle)} (${esc(src.chapter)}, ${esc(src.pages)})`).join(' · ')}</p>
      <div class="concept-grid">
        <div><strong>${isPt ? 'Onde concordam' : 'Where authors agree'}</strong><p>${fmt(pick(c.whereAuthorsAgree, k))}</p></div>
        <div><strong>${isPt ? 'Onde divergem / tensão' : 'Where they disagree / tension'}</strong><p>${fmt(pick(c.whereAuthorsDisagree, k))}</p></div>
        <div><strong>${isPt ? 'Quando cada um está certo' : 'When each one is right'}</strong><p>${fmt(pick(c.whenEachIsRight, k))}</p></div>
      </div>
    </article>`).join('');

  const updatesHtml = (updates?.updates || []).map(u => {
    const badgeCls = u.stance === 'contradicts' ? 'r' : (u.stance === 'updates' ? 'y' : 'g');
    const stanceLbl = isPt
      ? ({ confirms: 'CONFIRMA O LIVRO', updates: 'ATUALIZA O LIVRO', contradicts: 'CONTRADIZ O LIVRO' }[u.stance] || u.stance)
      : ({ confirms: 'CONFIRMS BOOK', updates: 'UPDATES BOOK', contradicts: 'CONTRADICTS BOOK' }[u.stance] || u.stance);
    return `<article class="update-card">
      <div class="deep-sec-meta"><span class="pe ${badgeCls}">${stanceLbl}</span><span class="pe">${esc(u.date)}</span><span class="mu">${isPt ? 'Armazenado separado do livro' : 'Stored apart from book prose'}</span></div>
      <h3>${esc(pick(u.topic, k))}</h3>
      <p>${fmt(pick(u.summary, k))}</p>
      <p class="mu"><strong>${isPt ? 'Impacto no Capítulo 10:' : 'Impact on Chapter 10:'}</strong> ${fmt(pick(u.impactOnBook, k))}</p>
      <ul class="source-links">${(u.sources || []).map(src => `<li><a href="${escAttr(src.url)}" target="_blank" rel="noopener">${esc(src.title)}</a> <span class="mu">(${esc(src.org)})</span></li>`).join('')}</ul>
    </article>`;
  }).join('');

  const qaRowsHtml = (qa?.results || []).map(r => `
    <tr>
      <td><strong>${esc(r.id)}</strong></td>
      <td>${esc(r.topic || r.question)}</td>
      <td><span class="pe ${r.passed ? 'g' : 'r'}">${r.passed ? (isPt ? 'Aprovada' : 'Pass') : (isPt ? 'Revisar' : 'Gap')}</span></td>
      <td class="mu">${esc((r.citedSections || []).join(', '))}</td>
    </tr>`).join('');

  const skillEvalRowsHtml = (skillEvals?.evaluations || []).map(ev => `
    <tr>
      <td><a href="/skills/${escAttr(ev.skillName)}"><code>${esc(ev.skillName)}</code></a></td>
      <td>${esc(pick(ev.taskSummary, k))}</td>
      <td><span class="pe y">${ev.withoutSkillScore}/${ev.maxScore}</span></td>
      <td><span class="pe g">${ev.withSkillScore}/${ev.maxScore}</span></td>
      <td class="mu">${esc(pick(ev.keyDifference, k))}</td>
    </tr>`).join('');

  const understanding = ledger?.bookUnderstanding;
  const conteudo = `
  <nav class="voltar">${voltar('/livros/engine#motor-renderizacao', isPt ? 'GEA 2ª Ed. (16 capítulos)' : 'GEA 2nd Ed. (16 chapters)')}<a class="topo" href="${mdPath}" data-raw>${isPt ? 'Markdown limpo (.md)' : 'Clean Markdown (.md)'} →</a></nav>

  <header class="deep-hero">
    <div class="deep-hero-top">
      <div class="deep-sec-meta">
        <span class="pe g">GEA 2E · ${isPt ? 'CAP. 10 PROFUNDO' : 'DEEP CH. 10'}</span>
        <span class="pe">${esc(chapter.pages)}</span>
        <span class="pe">${ledgerStats.extracted + ledgerStats.merged}/${ledgerStats.total} ${isPt ? 'itens do ledger' : 'ledger items'}</span>
        <span class="pe g">QA ${esc(qaScore)}</span>
      </div>
      <div class="deep-hero-actions">
        <button type="button" class="chip chip-acao" id="copy-md-btn" data-md-url="${mdPath}">${isPt ? 'Copiar .md para LLM' : 'Copy .md for LLM'}</button>
        <a class="chip" href="${mdPath}" download="gea-ch10-rendering-engine.md" data-raw>${isPt ? 'Baixar .md' : 'Download .md'}</a>
        <a class="chip" href="/skills/rendering-pipeline-culling-pbr">SKILL.md</a>
      </div>
    </div>
    <h1>${esc(title)}</h1>
    <p class="en">${esc(chapter.bookTitle)} · ${esc(chapter.authors)} · ${isPt ? 'Lido visualmente via Gemini Neon High' : 'Visually read via Gemini Neon High'} (${chapter.inspectedPageCount} PNGs)</p>
    <div id="resumo-executivo" class="short-answer-box">
      <span class="deep-kicker">${isPt ? 'RESPOSTA CURTA (30 SEGUNDOS)' : 'SHORT ANSWER (30 SECONDS)'}</span>
      <p>${fmt(shortAns)}</p>
    </div>
    ${understanding ? `<details class="book-context-box"><summary>${isPt ? 'Etapa 2 · Como este capítulo se encaixa no livro inteiro' : 'Step 2 · How this chapter fits the whole book'}</summary><p>${fmt(pick(understanding.centralArgument, k))}</p><p class="mu">${fmt(pick(understanding.chapterProgression, k))}</p></details>` : ''}
  </header>

  <section id="entrar-por-problema" class="problem-entry-wrap">
    <h2>${isPt ? 'Entrar pelo sintoma do problema' : 'Enter by problem symptom'}</h2>
    <div class="prob-grid">${problemCards}</div>
  </section>

  ${hasExplainer ? `<section id="explicador-animado" class="deep-stage-panel">
    <div class="deep-stage-head">
      <span class="deep-kicker">HYPERFRAMES · ${isPt ? 'CONCEITO EM MOVIMENTO (12s)' : 'CONCEPT IN MOTION (12s)'}</span>
      <h2>${isPt ? 'Pipeline de GPU, Rejeição Early-Z e Precisão Reversed-Z' : 'GPU Pipeline, Early-Z Rejection &amp; Reversed-Z Precision'}</h2>
      <p class="mu">${isPt ? 'Animação determinística HTML/GSAP ilustrando culling antes da GPU, ordenação frente-para-trás e como o expoente IEEE-754 cancela a compressão 1/z. Respeita prefers-reduced-motion.' : 'Deterministic HTML/GSAP animation showing pre-GPU culling, front-to-back sorting, and how the IEEE-754 float exponent cancels 1/z depth compression. Respects prefers-reduced-motion.'}</p>
    </div>
    <div class="explainer-stage">
      <video controls playsinline preload="metadata" poster="/media/explainers/gea-rendering-pipeline.png" aria-label="${isPt ? 'Explicador animado do GEA Capítulo 10' : 'GEA Chapter 10 animated explainer'}">
        <source src="/media/explainers/gea-rendering-pipeline.mp4" type="video/mp4">
      </video>
      <img class="reduced-motion-poster" src="/media/explainers/gea-rendering-pipeline.png" alt="${isPt ? 'Quadro estático do explicador do pipeline gráfico e Reversed-Z' : 'Static poster of GPU rendering pipeline and Reversed-Z explainer'}">
    </div>
  </section>` : ''}

  ${renderInteractiveZBufferLab(isPt)}

  <div class="deep-layout">
    <aside class="deep-toc" aria-label="${isPt ? 'Navegação do capítulo' : 'Chapter navigation'}">
      <div class="deep-toc-inner">
        <span class="deep-kicker">${isPt ? 'NAVEGAÇÃO' : 'ON THIS PAGE'}</span>
        <nav>${tocLinks}</nav>
      </div>
    </aside>

    <div class="deep-main">
      ${sectionsHtml}

      <section id="figuras-inspecionadas" class="deep-block">
        <h2>${isPt ? `Figuras inspecionadas visualmente e redesenhadas (${chapter.figures.length})` : `Visually inspected &amp; originally redrawn figures (${chapter.figures.length})`}</h2>
        <p class="mu">${isPt ? 'Todas as figuras deste capítulo foram abertas em PNG renderizado pelo Gemini Neon High e redesenhadas de forma original (zero imagens originais do livro copiadas).' : 'Every figure in this chapter was opened as a rendered page PNG by Gemini Neon High and originally redrawn (zero copied book artwork).'}</p>
        <h3>${isPt ? `Diagramas estruturais em SVG + ASCII (${svgFigs.length})` : `Primary structural SVG + ASCII diagrams (${svgFigs.length})`}</h3>
        <div class="fig-stack">${svgFigs.map(renderFigCard).join('')}</div>
        ${asciiOnlyFigs.length ? `<details class="more-figs"><summary>${isPt ? `Ver todas as outras ${asciiOnlyFigs.length} figuras inspecionadas (esquemas ASCII + leitura)` : `Expand remaining ${asciiOnlyFigs.length} inspected figures (ASCII schematics &amp; reading guides)`}</summary><div class="fig-stack">${asciiOnlyFigs.map(renderFigCard).join('')}</div></details>` : ''}
      </section>

      <section id="mapa-entre-livros" class="deep-block">
        <h2>${isPt ? 'Etapa 5 · Mapa conceitual entre livros (GEA × GPP × Game Feel × UX UI)' : 'Step 5 · Cross-book concept map (GEA × GPP × Game Feel × UX UI)'}</h2>
        <p class="mu">${esc(pick(conceptMap?.description, k))}</p>
        <div class="concept-stack">${conceptsHtml}</div>
      </section>

      <section id="atualizacoes-2025-2026" class="deep-block updates-block">
        <h2>${isPt ? 'Etapa 6 · O que mudou em 2025–2026 (fontes primárias)' : 'Step 6 · What changed in 2025–2026 (primary sources)'}</h2>
        <p class="mu">${esc(pick(updates?.policy, k))}</p>
        <div class="updates-stack">${updatesHtml}</div>
      </section>

      <section id="prova-verificacao" class="deep-block">
        <h2>${isPt ? 'Etapas 4 e 7 · Prova de cobertura do Ledger, Teste Cego (10 perguntas) &amp; Benchmark A/B de Skills' : 'Steps 4 &amp; 7 · Ledger Coverage Proof, Blind 10-Question Exam &amp; 5-Skill A/B Benchmark'}</h2>
        <div class="proof-stats">
          <div><span class="mu">${isPt ? 'Itens no Ledger' : 'Ledger items'}</span><strong>${ledgerStats.total}</strong></div>
          <div><span class="mu">${isPt ? 'Extraídos' : 'Extracted'}</span><strong>${ledgerStats.extracted}</strong></div>
          <div><span class="mu">${isPt ? 'Fundidos' : 'Merged'}</span><strong>${ledgerStats.merged}</strong></div>
          <div><span class="mu">${isPt ? 'Pulados' : 'Skipped'}</span><strong>${ledgerStats.skipped}</strong></div>
          <div><span class="mu">${isPt ? 'Teste Cego QA' : 'Blind QA Score'}</span><strong>${esc(qaScore)}</strong></div>
        </div>
        ${qa ? `<h3>${isPt ? 'Resultado do Exame Cego em 3 Sessões (Gemini Neon High)' : '3-Session Blind Exam Results (Gemini Neon High)'}</h3>
        <div class="livro-tabela-wrap"><table class="livro-tabela"><thead><tr><th>ID</th><th>${isPt ? 'Tópico avaliado' : 'Evaluated topic'}</th><th>Status</th><th>${isPt ? 'Seções citadas' : 'Cited sections'}</th></tr></thead><tbody>${qaRowsHtml}</tbody></table></div>` : ''}
        ${skillEvals?.evaluations?.length ? `<h3>${isPt ? 'Etapa 7 · Benchmark real de 5 Skills (Sem vs. Com SKILL.md)' : 'Step 7 · Real-Task 5-Skill Benchmark (Without vs. With SKILL.md)'}</h3>
        <div class="livro-tabela-wrap"><table class="livro-tabela"><thead><tr><th>Skill</th><th>${isPt ? 'Tarefa real' : 'Real task'}</th><th>${isPt ? 'Sem skill' : 'Without'}</th><th>${isPt ? 'Com skill' : 'With'}</th><th>${isPt ? 'Diferença concreta' : 'Concrete delta'}</th></tr></thead><tbody>${skillEvalRowsHtml}</tbody></table></div>` : ''}
      </section>
    </div>
  </div>`;

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · ${marca}</title>
<meta name="description" content="${escAttr(shortAns.slice(0, 180))}"><link rel="canonical" href="${URL_BASE}/${rota}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e58430' d='M0 0h16v32H0z'/%3E%3Cpath fill='%23285a7a' d='M16 0h16v32H16z'/%3E%3C/svg%3E">
<link rel="alternate" type="text/markdown" href="${URL_BASE}${mdPath}">
<meta property="og:title" content="${escAttr(title)} · ${marca}"><meta property="og:description" content="${escAttr(shortAns.slice(0, 180))}"><meta property="og:url" content="${URL_BASE}/${rota}"><meta property="og:type" content="website">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="deep-reader">
${cabecalho('/livros/engine')}
${conteudo}
<footer class="mu"><p>${isPt
  ? 'Capítulo profundo verificado via ledger, inspeção visual PNG e exame cego em 3 sessões (Gemini Neon High). Nenhum PDF ou imagem original do livro é publicado.'
  : 'Deep chapter verified via ledger audit, visual PNG inspection, and 3-session blind QA (Gemini Neon High). Zero raw book text or original artwork is published.'} <a href="${mdPath}" data-raw>motor-renderizacao.md</a> · <a href="/llms.txt" data-raw>llms.txt</a></p></footer>
</main><script src="/comum.js"></script><script type="module" src="/capitulo-profundo-app.js"></script></body></html>`;
}

export function renderDeepChapterMarkdownGea() {
  const bundle = loadDeepChapterBundle('gea-2e', 10);
  if (!bundle) return '';
  const { chapter, ledgerStats, qa, conceptMap, updates, skillEvals } = bundle;
  const out = [
    `# ${chapter.title.en}`,
    '',
    `- **Book:** ${chapter.bookTitle} (${chapter.authors})`,
    `- **Pages:** ${chapter.pages} (PDF ${chapter.pdfPages}, ${chapter.inspectedPageCount} rendered PNGs visually inspected via Gemini Neon High)`,
    `- **Ledger Status:** ${ledgerStats.total} items (${ledgerStats.extracted} extracted, ${ledgerStats.merged} merged, ${ledgerStats.skipped} skipped)`,
    `- **Step 4 Blind QA Score:** ${qa ? `${qa.score}/${qa.total}` : 'Pending'}`,
    `- **Interactive URL:** ${URL_BASE}${chapter.route}`,
    '',
    '## Short Answer',
    '',
    chapter.shortAnswer.en,
    '',
    '## Problem Entry Points',
    '',
    ...(chapter.problemEntryPoints || []).map(p => `- **${p.symptom.en}** → \`#${p.targetSection}\` (${p.sectionsRef || p.examples})`),
    '',
  ];

  for (const s of chapter.sections) {
    out.push(`## ${s.title.en}`, '', `- **Source:** ${s.source.book}, Ch. ${s.source.chapter}, ${s.source.pages}`, '');
    out.push('### 1. What the Author Says (Primary Source)', '', `**Plain language:** ${s.authorSays.plainLanguage.en}`, '');
    for (const p of s.authorSays.fullTheory.en || []) out.push(p, '');
    if (s.authorSays.principles?.length) {
      out.push('**Principles & rules:**', '');
      for (const pr of s.authorSays.principles) {
        out.push(`- **${pr.name?.en || pr.rule?.en}:** ${pr.rule?.en || ''} — ${pr.rationale?.en || ''}`);
      }
      out.push('');
    }
    out.push('### 2. Engineering Inference (Application & Trade-Offs)', '', '**Steps:**', '');
    (s.inference.howToApply.steps.en || []).forEach((st, i) => out.push(`${i + 1}. ${st}`));
    out.push('', `- **Where it fits:** ${s.inference.howToApply.whereItFits.en}`, `- **When NOT to use:** ${s.inference.howToApply.whenNotToUse.en}`, `- **Verification check:** ${s.inference.howToApply.verificationCheck.en}`, '');
    if (s.inference.tradeOffs?.length) {
      out.push('**Trade-offs:**', '');
      for (const t of s.inference.tradeOffs) out.push(`- **${t.decision?.en || 'Trade-off'}:** ${t.analysis?.en || ''}`);
      out.push('');
    }
    if (s.inference.commonMistakes?.en?.length) {
      out.push('**Common mistakes:**', '');
      for (const m of s.inference.commonMistakes.en) out.push(`- ${m}`);
      out.push('');
    }
    out.push('### 3. Original Worked Example (Created for Workbench)', '', `**${s.workedExample.title.en}** — ${s.workedExample.scenario.en}`, '', '```cpp', s.workedExample.codeOrNumbers, '```', '', `**Outcome:** ${s.workedExample.outcome.en}`, '');
    out.push('### Links & Search Terms', '');
    for (const lk of s.links || []) out.push(`- [${lk.type}] **${lk.targetRef}** — ${lk.explanation?.en || ''}`);
    out.push('');
  }

  out.push('## Inspected Figures (Original Redraws)', '');
  for (const fig of chapter.figures || []) {
    out.push(`### ${fig.figRef}: ${fig.title.en}`, '', `- **What it shows:** ${fig.whatItShows.en}`, `- **How to read:** ${fig.howToRead.en}`, `- **Key insight:** ${fig.keyInsight.en}`, '');
    if (fig.originalRedraw?.ascii) out.push('```text', fig.originalRedraw.ascii, '```', '');
  }

  if (conceptMap?.concepts?.length) {
    out.push('## Cross-Book Concept Map', '');
    for (const c of conceptMap.concepts) {
      out.push(`### ${c.name.en}`, '', `- **Agree:** ${c.whereAuthorsAgree.en}`, `- **Disagree / Tension:** ${c.whereAuthorsDisagree.en}`, `- **When each is right:** ${c.whenEachIsRight.en}`, '');
    }
  }

  if (updates?.updates?.length) {
    out.push('## 2025–2026 Primary-Source Updates (Stored Apart from Book Content)', '');
    for (const u of updates.updates) {
      out.push(`### [${u.stance.toUpperCase()}] ${u.topic.en} (${u.date})`, '', u.summary.en, '', `**Impact:** ${u.impactOnBook.en}`, '');
      for (const src of u.sources || []) out.push(`- [${src.title}](${src.url}) (${src.org})`);
      out.push('');
    }
  }

  if (skillEvals?.evaluations?.length) {
    out.push('## 5-Skill Real-Task Benchmark (Without vs. With SKILL.md)', '', '| Skill | Without | With | Key Difference |', '| --- | --- | --- | --- |');
    for (const ev of skillEvals.evaluations) {
      out.push(`| \`${ev.skillName}\` | ${ev.withoutSkillScore}/${ev.maxScore} | ${ev.withSkillScore}/${ev.maxScore} | ${ev.keyDifference.en} |`);
    }
    out.push('');
  }

  return out.join('\n');
}
