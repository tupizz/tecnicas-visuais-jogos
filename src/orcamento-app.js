// Interactive runtime for /orcamento and /pt/orcamento (Frame Budget Estimator + Diagnose My Game Triage).
const pt = document.documentElement.lang === 'pt-BR';
const raiz = pt ? '/pt' : '';
const l = (en, br) => (pt ? br : en);
const el = id => document.getElementById(id);
const BASE = 'https://tecnicas-visuais-jogos.vercel.app';

// 1. Frame Budget & Mobile VRAM Estimator
const TARGETS = {
  mobile60: { capMs: 16.6, vramCap: 220, cpuPerDc: 0.022, gpuPerKTri: 0.015, shdPerCasc: 1.35, postHdr: 2.8, postLdr: 1.1, dcLimit: 90, triLimit: 380, mob: true },
  mobile30: { capMs: 33.3, vramCap: 220, cpuPerDc: 0.022, gpuPerKTri: 0.015, shdPerCasc: 1.35, postHdr: 2.8, postLdr: 1.1, dcLimit: 120, triLimit: 550, mob: true },
  desktop60: { capMs: 16.6, vramCap: 768, cpuPerDc: 0.008, gpuPerKTri: 0.004, shdPerCasc: 0.65, postHdr: 1.4, postLdr: 0.5, dcLimit: 250, triLimit: 1500, mob: false },
  desktop120: { capMs: 8.3, vramCap: 768, cpuPerDc: 0.008, gpuPerKTri: 0.004, shdPerCasc: 0.65, postHdr: 1.4, postLdr: 0.5, dcLimit: 140, triLimit: 900, mob: false },
  vr90: { capMs: 11.1, vramCap: 320, cpuPerDc: 0.014, gpuPerKTri: 0.012, shdPerCasc: 1.0, postHdr: 2.2, postLdr: 0.9, dcLimit: 100, triLimit: 450, mob: true },
};

function updateBudget() {
  const cfg = TARGETS[el('orc-tgt').value];
  const dc = +el('orc-dc').value;
  const tri = +el('orc-tri').value; // in thousands
  const tex = +el('orc-tex').value;
  const astc = el('orc-fmt').value === 'astc';
  const csm = +el('orc-csm').value;
  const hdr = el('orc-post').value === 'hdr';

  el('out-dc').textContent = String(dc);
  el('out-tri').textContent = tri >= 1000 ? (tri / 1000).toFixed(2) + 'M' : tri + 'k';
  el('out-tex').textContent = String(tex);

  const cpuMs = +(1.2 + dc * cfg.cpuPerDc).toFixed(1);
  const gpuMs = +(1.4 + tri * cfg.gpuPerKTri * (astc ? 0.78 : 1.0)).toFixed(1);
  const shdMs = +(csm * cfg.shdPerCasc * (0.4 + tri / 1200)).toFixed(1);
  const pstMs = hdr ? cfg.postHdr : cfg.postLdr;
  const totalMs = +(cpuMs + gpuMs + shdMs + pstMs).toFixed(1);

  // VRAM: 2K textures (2048^2 * 4B or 1B * 1.333 mipmaps) + geometry (~28B/v) + shadow maps + RT targets
  const texMb = tex * (astc ? 5.33 : 21.33);
  const geoMb = tri * 0.045;
  const shdMb = csm * (cfg.mob ? 8 : 16);
  const rtMb = hdr ? (cfg.mob ? 48 : 36) : 14;
  const totalVram = Math.round(texMb + geoMb + shdMb + rtMb);

  const overMs = totalMs > cfg.capMs;
  const overVram = totalVram > cfg.vramCap;

  const setKpi = (id, val, bad) => {
    const box = el(id);
    box.className = 'orc-kpi ' + (bad ? 'alerta' : 'ok');
    box.querySelector('strong').textContent = val;
  };
  setKpi('kpi-ms', `${totalMs} ms`, overMs);
  setKpi('kpi-vram', `${totalVram} MB`, overVram);
  setKpi('kpi-status', overMs || overVram ? l('OVER BUDGET', 'ACIMA DO TETO') : l('HEALTHY', 'NO ORÇAMENTO'), overMs || overVram);

  el('wf-detalhe').textContent = `CPU ${cpuMs}ms · GPU ${gpuMs}ms · ${l('Shd', 'Somb')} ${shdMs}ms · Post ${pstMs}ms`;
  el('wf-teto').textContent = `${l('Cap', 'Teto')}: ${cfg.capMs} ms · VRAM ${Math.round(texMb)}MB tex + ${Math.round(rtMb + shdMb + geoMb)}MB RT/geo`;

  const scale = Math.max(cfg.capMs, totalMs);
  el('bar-cpu').style.width = `${(cpuMs / scale) * 100}%`;
  el('bar-gpu').style.width = `${(gpuMs / scale) * 100}%`;
  el('bar-shd').style.width = `${(shdMs / scale) * 100}%`;
  el('bar-pst').style.width = `${(pstMs / scale) * 100}%`;

  const recs = [];
  if (dc > cfg.dcLimit) {
    recs.push({
      msg: l('Draw calls are CPU-bound: share materials (Flyweight) and batch into InstancedMesh / BatchedMesh.', 'Draw calls saturam a CPU: compartilhe materiais (Flyweight) e agrupe em InstancedMesh / BatchedMesh.'),
      links: [
        [l('Visual: Instancing', 'Visual: Instancing'), `${raiz}/t/instancia`],
        ['flyweight-shared-state', `${raiz}/skills/flyweight-shared-state`],
      ],
    });
  }
  if (tri > cfg.triLimit) {
    recs.push({
      msg: l('Too many submitted triangles: add a 2D Spatial Grid, occlusion culling, and distance LOD/HLOD.', 'Triângulos demais enviados: adicione Grade Espacial 2D, culling de oclusão e LOD/HLOD.'),
      links: [
        [l('Visual: Culling', 'Visual: Culling'), `${raiz}/t/culling`],
        [l('Visual: LOD', 'Visual: LOD'), `${raiz}/t/lod`],
        ['spatial-partition-indexing', `${raiz}/skills/spatial-partition-indexing`],
      ],
    });
  }
  if (!astc && texMb > 100) {
    recs.push({
      msg: l(`Uncompressed RGBA8 textures consume ~${Math.round(texMb)} MB VRAM. Switch to ASTC 4×4 / BC7 (KTX2) to cut VRAM & bandwidth 4×.`, `Texturas RGBA8 sem compressão gastam ~${Math.round(texMb)} MB de VRAM. Migre para ASTC 4×4 / BC7 (KTX2) para cortar VRAM e banda em 4×.`),
      links: [
        ['GEA Ch. 10', `${raiz}/livros/engine#motor-renderizacao`],
        ['rendering-pipeline-culling-pbr', `${raiz}/skills/rendering-pipeline-culling-pbr`],
      ],
    });
  }
  if (csm >= 3 && cfg.mob) {
    recs.push({
      msg: l('3–4 shadow cascades are expensive on mobile tile GPUs: spread redraws across frames (Double Buffer) or drop to 2 cascades + baked AO.', '3–4 cascatas pesam muito em GPUs mobile: distribua redesenhos entre quadros (Double Buffer) ou use 2 cascatas + AO.'),
      links: [
        [l('Visual: Shadows', 'Visual: Sombras'), `${raiz}/t/sombra`],
        ['double-buffer-atomic-swap', `${raiz}/skills/double-buffer-atomic-swap`],
      ],
    });
  }
  if (!recs.length) {
    recs.push({
      msg: l('Frame time and VRAM fit inside target limits. Lock this baseline with paired A/B benchmarks and an opt-in ?perf=1 HUD.', 'Tempo de quadro e VRAM estão dentro do teto. Trave essa linha de base com benchmarks pareados A/B e HUD ?perf=1.'),
      links: [
        ['profiling-benchmarking-discipline', `${raiz}/skills/profiling-benchmarking-discipline`],
        ['in-game-debug-telemetry', `${raiz}/skills/in-game-debug-telemetry`],
      ],
    });
  }

  el('orc-recs').innerHTML = recs.map(r => `<div class="orc-rec">
    <p>${r.msg}</p>
    <div class="orc-rec-links">${r.links.map(([txt, href]) => `<a class="chip" href="${href}">${txt}</a>`).join('')}</div>
  </div>`).join('');
}

for (const id of ['orc-tgt', 'orc-dc', 'orc-tri', 'orc-tex', 'orc-fmt', 'orc-csm', 'orc-post']) {
  el(id).addEventListener('input', updateBudget);
  el(id).addEventListener('change', updateBudget);
}
updateBudget();

// 2. "Diagnose My Game" 3-Step Interactive Triage
const PLANS = {
  gc: {
    title: l('Eliminate Mobile GC Stutters & Frame Spikes', 'Eliminar Pausas de GC e Engasgos no Celular'),
    steps: [
      l('Audit tick()/render() and hoist every temporary Vector3, Set, Map, and string key into preallocated scratch buffers.', 'Audite tick()/render() e mova todo Vector3, Set, Map e chave string para buffers reutilizáveis.'),
      l('Convert hot culling/entity loops from OOP objects (AoS) into packed Float32Array SoA slabs kept dense via swap-and-pop.', 'Converta loops quentes de objetos OOP (AoS) para Float32Array SoA compactos com swap-and-pop.'),
      l('Slice chunk builds and GPU uploads through a budgeted Event Queue (<= 2 ms / 4 MB per frame).', 'Fatie montagem de chunks e uploads GPU numa Fila com orçamento (<= 2 ms / 4 MB por quadro).'),
    ],
    skills: ['object-pool-zero-alloc', 'data-locality-soa-cache', 'custom-memory-allocators', 'event-queue-frame-budget'],
    visuals: [['instancia', l('Instancing', 'Instancing')], ['particulas', l('Particles', 'Partículas')]],
    chapters: [[l('GPP Ch. 17 · Data Locality', 'GPP Cap. 17 · Data Locality'), '/livros/padroes#data-locality'], [l('GPP Ch. 19 · Object Pool', 'GPP Cap. 19 · Object Pool'), '/livros/padroes#object-pool'], [l('GEA Ch. 5 · Allocators', 'GEA Cap. 5 · Alocadores'), '/livros/engine#sistemas-memoria']],
    promptId: 'alocadores',
  },
  draws: {
    title: l('Collapse Draw Calls & Cull Hidden Geometry', 'Colapsar Draw Calls e Descartar Geometria Oculta'),
    steps: [
      l('Share immutable meshes/materials via Flyweight and pack repeated props into InstancedMesh / BatchedMesh.', 'Compartilhe malhas e materiais (Flyweight) e agrupe props repetidos em InstancedMesh / BatchedMesh.'),
      l('Index static world items in a 2D Spatial Grid so frustum & raycast queries test only visible cells.', 'Indexe itens estáticos numa Grade Espacial 2D para frustum e raycast testarem só células visíveis.'),
      l('Add Dirty Flag camera stamps so static frames do 0 redundant culling/sorting work, and sort opaques front-to-back for Early-Z.', 'Adicione Dirty Flag por câmera para quadros parados terem 0 custo de sort, e ordene opacos frente-para-trás (Early-Z).'),
    ],
    skills: ['flyweight-shared-state', 'spatial-partition-indexing', 'dirty-flag-lazy-eval', 'rendering-pipeline-culling-pbr'],
    visuals: [['instancia', l('Instancing', 'Instancing')], ['culling', l('Culling', 'Culling')], ['lod', 'LOD']],
    chapters: [[l('GEA Ch. 10 · Rendering Engine', 'GEA Cap. 10 · Motor de Renderização'), '/livros/engine#motor-renderizacao'], [l('GPP Ch. 20 · Spatial Partition', 'GPP Cap. 20 · Partição Espacial'), '/livros/padroes#spatial-partition'], [l('GPP Ch. 18 · Dirty Flag', 'GPP Cap. 18 · Dirty Flag'), '/livros/padroes#dirty-flag']],
    promptId: 'spatial-partition',
  },
  vram: {
    title: l('Cut Mobile VRAM 4× & Prevent iOS Safari Crashes', 'Cortar VRAM Mobile em 4× e Evitar Crashes no iOS'),
    steps: [
      l('Condition textures offline to KTX2 (ASTC 4×4 on iOS, BC7 on desktop) — cutting VRAM & texture bandwidth 4×.', 'Condicione texturas offline em KTX2 (ASTC 4×4 no iOS, BC7 no desktop) — cortando VRAM e banda em 4×.'),
      l('Free CPU ArrayBuffers immediately after GPU upload and enforce a deterministic LRU .dispose() ceiling across chunks.', 'Libere ArrayBuffers da CPU logo após upload GPU e aplique descarte determinístico LRU com .dispose().'),
      l('Add an opt-in ?perf=1 HUD tracking Textures, Geometry, Render Targets, and JS Heap on real phones.', 'Adicione HUD opcional ?perf=1 medindo Texturas, Geometria, Render Targets e Heap JS no aparelho real.'),
    ],
    skills: ['resource-manager-asset-pipeline', 'rendering-pipeline-culling-pbr', 'custom-memory-allocators', 'in-game-debug-telemetry'],
    visuals: [['lod', 'LOD'], ['impostor', 'Impostor'], ['clipmap', 'Clipmap']],
    chapters: [[l('GEA Ch. 6 · Resource Manager', 'GEA Cap. 6 · Recursos e Streaming'), '/livros/engine#recursos-streaming'], [l('GEA Ch. 9 · Memory Stats', 'GEA Cap. 9 · Depuração e Telemetria'), '/livros/engine#depuracao-profiling']],
    promptId: 'texturas-gpu',
  },
  world: {
    title: l('Stream City-Scale Open Worlds Without Stutters', 'Fazer Streaming de Mundos Enormes sem Travamentos'),
    steps: [
      l('Split the map into an always-resident LSR core (skyline + roads) plus concentric Near/Mid/Far rings with hysteresis.', 'Divida o mapa em núcleo LSR residente (horizonte + ruas) e anéis Próximo/Médio/Distante com histerese.'),
      l('Formalize chunk lifecycle in an explicit FSM (UNLOADED -> FETCHING -> DECODING -> UPLOADING -> RESIDENT -> EVICT) with AbortController.', 'Formalize o ciclo de cada chunk em uma FSM explícita com cancelamento via AbortController.'),
      l('Use 32-bit (slotIndex | generation) Handles + a recycled Slot Pool and run decode/parsing in 1 lean mobile Web Worker.', 'Use Handles 32-bit (índice | geração) + Slot Pool reciclável e mova decodificação para 1 Web Worker enxuto no celular.'),
    ],
    skills: ['world-chunks-data-driven', 'world-streaming-handles-updates', 'state-machines-hfsm', 'job-system-multicore-loop'],
    visuals: [['clipmap', 'Clipmap'], ['lod', 'LOD'], ['impostor', 'Impostor']],
    chapters: [[l('GEA Ch. 14 · World Chunks', 'GEA Cap. 14 · Anatomia do Mundo'), '/livros/engine#anatomia-mundo'], [l('GEA Ch. 15 · Streaming & Handles', 'GEA Cap. 15 · Streaming e Handles'), '/livros/engine#gameplay-chunks'], [l('GEA Ch. 7 · Job Systems', 'GEA Cap. 7 · Job Systems'), '/livros/engine#loop-multiprocessamento']],
    promptId: 'handles',
  },
  feel: {
    title: l('Lock Crisp Controls, Predictable Jumps & Stable Physics', 'Garantir Controles Responsivos, Saltos Precisos e Física Estável'),
    steps: [
      l('Switch to a clamped Fixed-Timestep accumulator (1/60s) with alpha render interpolation so 30/60/144 Hz play identically.', 'Troque para acumulador Fixed-Timestep (1/60s) com interpolação de render para 30/60/144 Hz serem idênticos.'),
      l('Add Scaled Radial Dead Zones, framerate-independent smoothing (1 - exp(-k*dt)), and latched edge inputs.', 'Adicione Dead Zones Radiais Escaladas, suavização independente de FPS (1 - exp(-k*dt)) e captura de bordas.'),
      l('Use capsule + grid broadphase + swept shape casts (CCD) for movement and anti-clip cameras, and test feel live in the Swink labs.', 'Use cápsula + grade broadphase + sweeps (CCD) para movimento e câmera anti-clip, e calibre nos labs de Game Feel.'),
    ],
    skills: ['game-loop-fixed-timestep', 'hid-input-contexts-gestures', 'collision-broadphase-physics', 'camera-feel-multiplayer-loop'],
    visuals: [['quaternion', 'Quaternion'], ['deslocamento', l('Displacement', 'Deslocamento')]],
    chapters: [[l('GPP Ch. 9 · Game Loop', 'GPP Cap. 9 · Game Loop'), '/livros/padroes#game-loop'], [l('GEA Ch. 8 · HID Input', 'GEA Cap. 8 · Entrada HID'), '/livros/engine#entrada-hid'], [l('Swink · Braking & Jump Labs', 'Swink · Labs de Freio e Salto'), '/design/atraso']],
    promptId: 'camera',
  },
  ai: {
    title: l('Stop LLM Code Slop with Data-Driven Safety Cages', 'Eliminar Slop de IA com Arquitetura Orientada a Dados'),
    steps: [
      l('Replace deep OOP subclass trees with Type Object JSON schemas + flat single-responsibility Component systems (<150 lines each).', 'Troque heranças profundas por esquemas JSON Type Object + sistemas planos de Componentes (<150 linhas).'),
      l('Expose a narrow Subclass Sandbox (12–20 safe verbs) so AI agents author gameplay safely without touching allocators or WebGL.', 'Exponha um Subclass Sandbox estreito (12–20 verbos seguros) para agentes criarem gameplay sem quebrar memória ou GPU.'),
      l('Wrap inputs as serializable Commands + expose a ?perf=1 JSON snapshot so AI agents can replay and profile fixes autonomously.', 'Encapsule entradas como Commands serializáveis e exponha JSON ?perf=1 para agentes testarem e perfilarem sozinhos.'),
    ],
    skills: ['game-architecture-tradeoffs', 'type-object-archetypes', 'subclass-sandbox-dsl', 'component-ecs-composition', 'command-pattern-replay', 'in-game-debug-telemetry'],
    visuals: [['gramatica', l('Shape grammar', 'Gramática de formas')], ['wfc', 'WFC']],
    chapters: [[l('GPP Ch. 13 · Type Object', 'GPP Cap. 13 · Type Object'), '/livros/padroes#type-object'], [l('GPP Ch. 12 · Subclass Sandbox', 'GPP Cap. 12 · Subclass Sandbox'), '/livros/padroes#subclass-sandbox'], [l('GPP Ch. 2 · Command Replay', 'GPP Cap. 2 · Command'), '/livros/padroes#command']],
    promptId: 'desacoplar',
  },
};

function updateTriage() {
  const plat = el('tri-plat').value;
  const eng = el('tri-eng').value;
  const plan = PLANS[el('tri-dor').value];
  const promptHref = `${raiz}/prompts#${plan.promptId}&engine=${eng}&plataforma=${plat === 'desktop' ? 'pc' : plat}`;
  const installCmd = `for s in ${plan.skills.join(' ')}; do\n  mkdir -p ~/.agents/skills/$s/references\n  curl -fsSL ${BASE}/skills/$s/SKILL.md -o ~/.agents/skills/$s/SKILL.md\n  curl -fsSL ${BASE}/skills/$s/references/chapter.md -o ~/.agents/skills/$s/references/chapter.md\ndone`;

  el('tri-saida').innerHTML = `
    <h3>${plan.title}</h3>
    <ol class="triage-passos">${plan.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <div class="conexoes-livro">
      <div><span class="trilha-rotulo">${l('Recommended Agent Skills', 'Agent Skills Recomendadas')}</span>${plan.skills.map(s => `<a class="chip" href="${raiz}/skills/${s}">${s}</a>`).join('')}</div>
      <div><span class="trilha-rotulo">${l('Key Book Chapters & Labs', 'Capítulos e Labs-Chave')}</span>${plan.chapters.map(([t, h]) => `<a class="chip" href="${raiz}${h}">${t}</a>`).join('')}${plan.visuals.map(([id, t]) => `<a class="chip" href="${raiz}/t/${id}">${t}</a>`).join('')}</div>
    </div>
    <div class="triage-acoes">
      <a class="btn-sec" href="${promptHref}">${l('Open pre-filled AI Prompt', 'Abrir Prompt pré-preenchido')} →</a>
      <button type="button" class="cop" id="tri-copiar">${l('Copy 1-command Skill Pack', 'Copiar pacote de Skills')}</button>
      <span class="mu status-cop" id="tri-status" role="status"></span>
    </div>
    <pre class="esquema"><code>${installCmd}</code></pre>`;

  el('tri-copiar').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      el('tri-status').textContent = l('Skill pack command copied!', 'Comando do pacote copiado!');
    } catch {
      el('tri-status').textContent = l('Select the block below to copy.', 'Selecione o bloco abaixo para copiar.');
    }
    setTimeout(() => { if (el('tri-status')) el('tri-status').textContent = ''; }, 2400);
  });
}

for (const id of ['tri-plat', 'tri-eng', 'tri-dor']) el(id).addEventListener('change', updateTriage);
updateTriage();
