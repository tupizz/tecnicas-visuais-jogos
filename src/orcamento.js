// Dedicated interactive Game-Dev Workbench page (/orcamento and /pt/orcamento):
// 1. Live Frame Budget & Mobile VRAM Estimator (grounded in GEA Ch. 7, 9, 10)
// 2. "Diagnose My Game" 3-step Interactive Triage -> Engineering Stack + Skill Pack
// 3. State-of-the-art Reference Budgets Table + clean Markdown export (/orcamento.md).
import { l, lang } from './textos.js';
import { cabecalho, voltar } from './guia.js';
import { marca } from './navegacao.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';

export function paginaOrcamento(estilo) {
  const titulo = l('Frame Budget & Game Diagnostics Workbench', 'Bancada de Orçamento de Quadro e Diagnóstico');
  const desc = l(
    'Interactive 16.6 ms frame-time waterfall calculator, mobile VRAM estimator (ASTC vs RGBA8), and 3-step game diagnostics linking directly to visual diffs, labs, books and agentskills.io packs.',
    'Calculadora interativa de cascata de quadro (16,6 ms), estimador de VRAM mobile (ASTC vs RGBA8) e diagnóstico em 3 passos conectado a técnicas visuais, labs, livros e pacotes agentskills.io.'
  );

  const conteudo = `
  <nav class="voltar">${voltar('/', l('Library', 'Biblioteca'))}<a class="topo" href="/skills">${l('All 36 Agent Skills', 'Todas as 36 Agent Skills')} →</a></nav>
  <h1>${titulo}</h1>
  <p class="intro-livros">${l(
    'Stress-test your frame time and GPU texture memory before writing code, or diagnose your primary bottleneck to get a tailored visual + book + <code>agentskills.io</code> action stack.',
    'Estresse seu tempo de quadro e VRAM antes de escrever código, ou diagnostique seu gargalo principal para gerar um plano sob medida de técnicas visuais, capítulos e pacote <code>agentskills.io</code>.'
  )}</p>

  <section class="orc-bloco" id="calculadora" aria-label="${l('Frame budget and VRAM estimator', 'Estimador de orçamento de quadro e VRAM')}">
    <div class="orc-topo">
      <h2>${l('1. Frame Budget & Mobile VRAM Estimator', '1. Estimador de Orçamento de Quadro e VRAM Mobile')}</h2>
      <span class="mu">${l('Teaching model grounded in Game Engine Architecture Ch. 7, 9 & 10', 'Modelo didático ancorado em Game Engine Architecture Caps. 7, 9 e 10')}</span>
    </div>
    <div class="orc-grade">
      <div class="orc-controles">
        <label class="orc-campo">${l('Target hardware & refresh rate', 'Hardware alvo e taxa de quadros')}
          <select id="orc-tgt">
            <option value="mobile60">${l('Mobile / iPhone · 60 FPS (16.6 ms, 180 MB tex cap)', 'Celular / iPhone · 60 FPS (16,6 ms, teto 180 MB tex)')}</option>
            <option value="mobile30">${l('Mobile Heavy / Battery · 30 FPS (33.3 ms, 180 MB tex cap)', 'Celular Pesado · 30 FPS (33,3 ms, teto 180 MB tex)')}</option>
            <option value="desktop60">${l('Desktop Mid-Range · 60 FPS (16.6 ms, 600 MB tex cap)', 'Desktop Médio · 60 FPS (16,6 ms, teto 600 MB tex)')}</option>
            <option value="desktop120">${l('Desktop / ProMotion · 120 FPS (8.3 ms, 600 MB tex cap)', 'Desktop / ProMotion · 120 FPS (8,3 ms, teto 600 MB tex)')}</option>
            <option value="vr90">${l('Standalone VR · 90 FPS (11.1 ms, 250 MB tex cap)', 'VR Standalone · 90 FPS (11,1 ms, teto 250 MB tex)')}</option>
          </select>
        </label>

        <label class="orc-campo"><span>${l('Draw Calls / frame', 'Draw Calls / quadro')} <output id="out-dc">320</output></span>
          <input id="orc-dc" type="range" min="20" max="1500" step="10" value="320">
        </label>

        <label class="orc-campo"><span>${l('Submitted Triangles', 'Triângulos enviados')} <output id="out-tri">450k</output></span>
          <input id="orc-tri" type="range" min="20" max="2500" step="10" value="450">
        </label>

        <label class="orc-campo"><span>${l('2K Textures (2048×2048)', 'Texturas 2K (2048×2048)')} <output id="out-tex">16</output></span>
          <input id="orc-tex" type="range" min="2" max="48" step="2" value="16">
        </label>

        <label class="orc-campo">${l('GPU Texture Compression', 'Compressão de Textura na GPU')}
          <select id="orc-fmt">
            <option value="rgba">${l('Uncompressed RGBA8 (raw PNG/WebP decoded — 4 B/px)', 'RGBA8 sem compressão (PNG/WebP cru — 4 B/px)')}</option>
            <option value="astc">${l('Block Compressed ASTC 4×4 / BC7 (KTX2 — 1 B/px, 4× smaller)', 'Compressão de Bloco ASTC 4×4 / BC7 (KTX2 — 1 B/px, 4× menor)')}</option>
          </select>
        </label>

        <div class="orc-dupla">
          <label class="orc-campo">${l('Shadow Cascades', 'Cascatas de Sombra')}
            <select id="orc-csm">
              <option value="0">${l('0 (Baked / None)', '0 (Baked / Sem sombra)')}</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3" selected>3</option>
              <option value="4">4</option>
            </select>
          </label>
          <label class="orc-campo">${l('Post & Framebuffer', 'Pós e Framebuffer')}
            <select id="orc-post">
              <option value="ldr">${l('Lean LDR (UnsignedByte)', 'LDR Enxuto (UnsignedByte)')}</option>
              <option value="hdr" selected>${l('HDR HalfFloat + TAA + Bloom', 'HDR HalfFloat + TAA + Bloom')}</option>
            </select>
          </label>
        </div>
      </div>

      <div class="orc-painel">
        <div class="orc-kpis">
          <div class="orc-kpi" id="kpi-ms"><small>${l('Estimated Frame', 'Quadro Estimado')}</small><strong>--</strong></div>
          <div class="orc-kpi" id="kpi-vram"><small>${l('Total GPU VRAM', 'VRAM Total na GPU')}</small><strong>--</strong></div>
          <div class="orc-kpi" id="kpi-status"><small>${l('Budget Status', 'Estado do Orçamento')}</small><strong>--</strong></div>
        </div>

        <div class="orc-wf-wrap">
          <div class="orc-wf-leg"><span id="wf-detalhe">--</span><span id="wf-teto">--</span></div>
          <div class="orc-wf" role="img" aria-label="${l('Stacked frame-time waterfall bar', 'Barra empilhada de tempo do quadro')}">
            <div class="wf-cpu" id="bar-cpu"></div>
            <div class="wf-gpu" id="bar-gpu"></div>
            <div class="wf-shd" id="bar-shd"></div>
            <div class="wf-pst" id="bar-pst"></div>
          </div>
          <div class="orc-wf-chaves">
            <span><i class="sw-cpu"></i>CPU Submit</span>
            <span><i class="sw-gpu"></i>GPU Raster</span>
            <span><i class="sw-shd"></i>${l('Shadows', 'Sombras')}</span>
            <span><i class="sw-pst"></i>Post / TAA</span>
          </div>
        </div>

        <h3 class="orc-sub">${l('Live Bottleneck Prescriptions', 'Prescrições para o Gargalo Atual')}</h3>
        <div class="orc-recs" id="orc-recs"></div>
      </div>
    </div>
  </section>

  <section class="orc-bloco" id="triage" aria-label="${l('Diagnose my game wizard', 'Assistente de diagnóstico de jogo')}">
    <div class="orc-topo">
      <h2>${l('2. Diagnose My Game (3-Step Triage → Custom Stack & AI Skill Pack)', '2. Diagnosticar Meu Jogo (Triagem em 3 Passos → Plano + Pacote de Skills)')}</h2>
      <span class="mu">${l('Pick platform, engine and primary pain point to generate an exact engineering plan', 'Escolha plataforma, motor e dor principal para gerar um plano exato')}</span>
    </div>
    <div class="triage-seletores">
      <label class="orc-campo">${l('Step 1 · Platform', 'Passo 1 · Plataforma')}
        <select id="tri-plat">
          <option value="web">${l('WebGL / Mobile Browser', 'WebGL / Navegador Mobile')}</option>
          <option value="mobile">${l('Native Mobile (iOS / Android)', 'Mobile Nativo (iOS / Android)')}</option>
          <option value="desktop">${l('Desktop / Console', 'Desktop / Console')}</option>
        </select>
      </label>
      <label class="orc-campo">${l('Step 2 · Engine', 'Passo 2 · Motor')}
        <select id="tri-eng">
          <option value="three">Three.js / WebGL</option>
          <option value="unity">Unity</option>
          <option value="godot">Godot</option>
          <option value="unreal">Unreal Engine</option>
          <option value="qualquer">${l('Custom Engine (C++ / Rust / JS)', 'Motor Próprio (C++ / Rust / JS)')}</option>
        </select>
      </label>
      <label class="orc-campo">${l('Step 3 · Primary Pain Point', 'Passo 3 · Principal Dor')}
        <select id="tri-dor">
          <option value="gc">${l('Frame hitches, GC pauses & mobile stutters', 'Travamentos, pausas de GC e engasgos no celular')}</option>
          <option value="draws">${l('Low FPS from too many draw calls & geometry', 'FPS baixo por excesso de draw calls e geometria')}</option>
          <option value="vram">${l('VRAM bloat, slow loads & iOS Safari crashes', 'Estouro de VRAM, abertura lenta e crash no iOS')}</option>
          <option value="world">${l('Large open world / city streaming & pop-in', 'Streaming de mundo grande / cidade e pop-in')}</option>
          <option value="feel">${l('Sluggish controls, floaty jumps or physics bugs', 'Controles atrasados, salto estranho ou bug de física')}</option>
          <option value="ai">${l('AI coding agent writes messy, slow OOP code', 'Agente de IA gera código OOP bagunçado e lento')}</option>
        </select>
      </label>
    </div>

    <div class="triage-saida" id="tri-saida"></div>
  </section>

  <section class="orc-bloco" id="referencia-metas">
    <h2>${l('3. State-of-the-Art Production Reference Budgets', '3. Metas de Referência em Produção')}</h2>
    <div class="orc-tabela-wrap">
      <table class="st">
        <thead>
          <tr>
            <th>${l('Metric', 'Métrica')}</th>
            <th>${l('Mobile / iPhone 60 FPS', 'Celular / iPhone 60 FPS')}</th>
            <th>${l('Desktop Mid 60 FPS', 'Desktop Médio 60 FPS')}</th>
            <th>${l('Desktop 120 FPS / VR', 'Desktop 120 FPS / VR')}</th>
            <th>${l('Key Book & Skill', 'Livro e Skill-Chave')}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>${l('Frame time (p95)', 'Tempo de quadro (p95)')}</td><td>&lt;= 14.5 ms (cap 16.6)</td><td>&lt;= 14.5 ms (cap 16.6)</td><td>&lt;= 7.5 ms (cap 8.3)</td><td><a href="/skills/profiling-benchmarking-discipline">profiling-benchmarking-discipline</a></td></tr>
          <tr><td>${l('Draw calls / frame', 'Draw calls / quadro')}</td><td>&lt;= 60–80</td><td>&lt;= 150–300</td><td>&lt;= 120</td><td><a href="/skills/flyweight-shared-state">flyweight-shared-state</a></td></tr>
          <tr><td>${l('Triangles (main pass)', 'Triângulos (passe principal)')}</td><td>150k–400k</td><td>1M–3M</td><td>500k–1.5M</td><td><a href="/skills/spatial-partition-indexing">spatial-partition-indexing</a></td></tr>
          <tr><td>${l('GPU Texture Format', 'Formato de Textura GPU')}</td><td>ASTC 4×4–6×6 (KTX2)</td><td>BC7 / BC5 (KTX2)</td><td>BC7 / ASTC</td><td><a href="/skills/rendering-pipeline-culling-pbr">rendering-pipeline-culling-pbr</a></td></tr>
          <tr><td>${l('Hot-loop heap allocs', 'Alocações na heap no loop')}</td><td>0 B/frame</td><td>0 B/frame</td><td>0 B/frame</td><td><a href="/skills/object-pool-zero-alloc">object-pool-zero-alloc</a></td></tr>
          <tr><td>${l('GPU upload slice / frame', 'Fatia de upload GPU / frame')}</td><td>&lt;= 2–4 MB / &lt;= 2 ms</td><td>&lt;= 8 MB / &lt;= 3 ms</td><td>&lt;= 4 MB / &lt;= 1.5 ms</td><td><a href="/skills/event-queue-frame-budget">event-queue-frame-budget</a></td></tr>
        </tbody>
      </table>
    </div>
  </section>`;

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo} · ${marca}</title>
<meta name="description" content="${desc}"><link rel="canonical" href="${URL_BASE}/orcamento">
<link rel="alternate" type="text/markdown" href="${URL_BASE}/orcamento.md">
<meta property="og:title" content="${titulo} · ${marca}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${URL_BASE}/og.jpg"><meta property="og:url" content="${URL_BASE}/orcamento"><meta property="og:type" content="website">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="livros-hub orcamento">
${cabecalho('/orcamento')}
${conteudo}
<footer class="mu"><p>${l(
  'Values are teaching estimates based on real tile-based mobile and desktop GPU behavior; always verify on target hardware. For LLMs: <a href="/orcamento.md" data-raw>orcamento.md</a> · <a href="/llms.txt" data-raw>llms.txt</a>.',
  'Os números são estimativas didáticas baseadas em GPUs móveis tile-based e desktop; meça sempre no aparelho real. Para LLMs: <a href="/orcamento.md" data-raw>orcamento.md</a> · <a href="/llms.txt" data-raw>llms.txt</a>.'
)}</p></footer>
</main><script src="/comum.js"></script><script type="module" src="/orcamento-app.js"></script></body></html>`;
}

export function renderOrcamentoMarkdown() {
  return `# Frame Budget & Game Diagnostics Reference

> Interactive workbench: ${URL_BASE}/orcamento
> Grounded in *Game Engine Architecture, 2nd Ed.* (Ch. 7, 9, 10) and *Game Programming Patterns* (Ch. 3, 15, 17, 18, 19, 20).

## Production Reference Budgets

| Metric | Mobile / iPhone 60 FPS | Desktop Mid 60 FPS | Desktop 120 FPS / VR | Primary Agent Skill |
| --- | --- | --- | --- | --- |
| Frame time (p95) | <= 14.5 ms (cap 16.6) | <= 14.5 ms (cap 16.6) | <= 7.5 ms (cap 8.3) | [profiling-benchmarking-discipline](${URL_BASE}/skills/profiling-benchmarking-discipline/SKILL.md) |
| Draw calls / frame | <= 60-80 | <= 150-300 | <= 120 | [flyweight-shared-state](${URL_BASE}/skills/flyweight-shared-state/SKILL.md) |
| Triangles (main pass) | 150k-400k | 1M-3M | 500k-1.5M | [spatial-partition-indexing](${URL_BASE}/skills/spatial-partition-indexing/SKILL.md) |
| GPU Texture Format | ASTC 4x4-6x6 (KTX2) | BC7 / BC5 (KTX2) | BC7 / ASTC | [rendering-pipeline-culling-pbr](${URL_BASE}/skills/rendering-pipeline-culling-pbr/SKILL.md) |
| Hot-loop heap allocs | 0 B/frame | 0 B/frame | 0 B/frame | [object-pool-zero-alloc](${URL_BASE}/skills/object-pool-zero-alloc/SKILL.md) |
| GPU upload slice / frame | <= 2-4 MB / <= 2 ms | <= 8 MB / <= 3 ms | <= 4 MB / <= 1.5 ms | [event-queue-frame-budget](${URL_BASE}/skills/event-queue-frame-budget/SKILL.md) |

## Symptom-to-Skill Triage Matrix

- **Mobile GC hitches & frame spikes:** \`object-pool-zero-alloc\`, \`data-locality-soa-cache\`, \`custom-memory-allocators\`, \`event-queue-frame-budget\`
- **Low FPS from draw calls & hidden geometry:** \`flyweight-shared-state\`, \`spatial-partition-indexing\`, \`dirty-flag-lazy-eval\`, \`rendering-pipeline-culling-pbr\`
- **VRAM bloat & iOS Safari crashes:** \`resource-manager-asset-pipeline\`, \`rendering-pipeline-culling-pbr\`, \`custom-memory-allocators\`, \`in-game-debug-telemetry\`
- **Open-world chunk streaming & pop-in:** \`world-chunks-data-driven\`, \`world-streaming-handles-updates\`, \`state-machines-hfsm\`, \`job-system-multicore-loop\`
- **Sluggish controls & refresh-rate physics bugs:** \`game-loop-fixed-timestep\`, \`hid-input-contexts-gestures\`, \`collision-broadphase-physics\`, \`camera-feel-multiplayer-loop\`
- **AI coding agent writing messy slow OOP code:** \`game-architecture-tradeoffs\`, \`type-object-archetypes\`, \`subclass-sandbox-dsl\`, \`component-ecs-composition\`, \`command-pattern-replay\`
`;
}
