// Search, book/domain filters, / shortcut, clipboard copy and interactive AI Skill Pack Builder for /skills.
const pt = document.documentElement.lang === 'pt-BR';
const l = (en, br) => (pt ? br : en);
const um = s => document.querySelector(s);
const lista = s => [...document.querySelectorAll(s)];
const normalizar = s => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';

// Copy buttons on both /skills hub and /skills/<slug> detail pages
for (const btn of lista('[data-copiar]')) {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copiar || '';
    const box = btn.closest('.cmd-wrap, .skill-toolbar');
    const status = box?.querySelector('.status-cop');
    try {
      await navigator.clipboard.writeText(text);
      if (status) status.textContent = l('Copied!', 'Copiado!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (status) status.textContent = l('Copied!', 'Copiado!');
    }
    setTimeout(() => { if (status) status.textContent = ''; }, 2400);
  });
}

// Interactive AI Skill Pack Builder on /skills
const packCmd = um('#pack-cmd');
const packCopy = um('#pack-copy');
const packDl = um('#pack-dl');
const packTarget = um('#pack-target');
const packCount = um('#pack-count');

if (packCmd && packTarget) {
  const PRESETS = {
    city: ['data-locality-soa-cache', 'object-pool-zero-alloc', 'spatial-partition-indexing', 'flyweight-shared-state', 'rendering-pipeline-culling-pbr', 'occlusion-visibility-culling', 'large-world-floating-origin', 'world-streaming-handles-updates'],
    action: ['game-loop-fixed-timestep', 'command-pattern-replay', 'hid-input-contexts-gestures', 'animation-blend-trees-ik', 'rigid-body-integrators-constraints', 'camera-feel-multiplayer-loop'],
    llm: ['game-architecture-tradeoffs', 'type-object-archetypes', 'subclass-sandbox-dsl', 'component-ecs-composition', 'in-game-debug-telemetry', 'profiling-benchmarking-discipline'],
    webgl: ['flyweight-shared-state', 'dirty-flag-lazy-eval', 'object-pool-zero-alloc', 'spatial-partition-indexing', 'rendering-pipeline-culling-pbr', 'pbr-linear-shadows-lighting', 'resource-manager-asset-pipeline'],
    multi: ['multiplayer-prediction-lag-comp', 'save-games-phased-updates', 'acoustic-portals-dialog-music', 'command-pattern-replay', 'game-loop-fixed-timestep'],
    ux: ['game-ux-psychology-gestalt', 'game-ui-diegetic-hud-layout', 'game-ui-accessibility-contrast', 'game-ux-wireframing-playtesting', 'invisible-onboarding-teaching'],
    narrative: ['narrative-design-pillars-bible', 'nonlinear-story-structures', 'interactive-dialogue-trees-barks', 'dialogue-engines-interchangeable', 'environmental-storytelling-cities', 'game-characters-player-mask', 'participatory-story-environments'],
    design: ['game-systems-taxonomy-elegance', 'meaningful-decisions-randomness', 'invisible-onboarding-teaching', 'game-ux-wireframing-playtesting', 'game-architecture-tradeoffs'],
    character: ['animated-3d-character', 'animation-blend-trees-ik', 'pbr-linear-shadows-lighting', 'resource-manager-asset-pipeline'],
    clear: [],
  };

  let picked = new Set(PRESETS.city);
  const checks = lista('[data-pack]');
  const presetBtns = lista('[data-preset]');

  function buildScript(dir) {
    const slugs = [...picked];
    if (!slugs.length) return l('# Select at least one skill below or pick a starter preset above.', '# Selecione ao menos uma skill abaixo ou escolha um preset acima.');
    // Skills from our own projects bring several files; the ones from books always have the same two.
    const arquivos = Object.fromEntries(checks.filter(c => c.dataset.arquivos).map(c => [c.dataset.pack, c.dataset.arquivos.split(' ')]));
    const proprias = slugs.filter(s => arquivos[s]).map(s => {
      const pastas = [...new Set(arquivos[s].filter(f => f.includes('/')).map(f => `${dir}/${s}/${f.split('/')[0]}`))];
      return `mkdir -p ${pastas.join(' ')}\nfor f in ${arquivos[s].join(' ')}; do\n  curl -fsSL ${URL_BASE}/skills/${s}/$f -o ${dir}/${s}/$f\ndone`;
    });
    const livros = slugs.filter(s => !arquivos[s]);
    if (!livros.length) return proprias.join('\n');
    return `for s in ${livros.join(' ')}; do\n  mkdir -p ${dir}/$s/references\n  curl -fsSL ${URL_BASE}/skills/$s/SKILL.md -o ${dir}/$s/SKILL.md\n  curl -fsSL ${URL_BASE}/skills/$s/references/chapter.md -o ${dir}/$s/references/chapter.md\ndone` + proprias.map(c => '\n' + c).join('');
  }

  function syncPack() {
    for (const cb of checks) cb.checked = picked.has(cb.dataset.pack);
    const dir = packTarget.value;
    const cmd = buildScript(dir);
    packCmd.textContent = cmd;
    packCopy.dataset.copiar = cmd;
    packCount.textContent = `${picked.size} skill${picked.size === 1 ? '' : 's'}`;
  }

  for (const cb of checks) {
    cb.addEventListener('change', () => {
      if (cb.checked) picked.add(cb.dataset.pack); else picked.delete(cb.dataset.pack);
      for (const b of presetBtns) b.setAttribute('aria-pressed', 'false');
      syncPack();
    });
  }
  for (const b of presetBtns) {
    b.addEventListener('click', () => {
      const p = b.dataset.preset;
      picked = new Set(PRESETS[p] || []);
      for (const x of presetBtns) x.setAttribute('aria-pressed', String(x === b && p !== 'clear'));
      syncPack();
    });
  }
  packTarget.addEventListener('change', syncPack);
  if (packDl) {
    packDl.addEventListener('click', () => {
      const script = '#!/usr/bin/env bash\nset -euo pipefail\n\n' + buildScript(packTarget.value) + '\necho "Installed ' + picked.size + ' game-dev skills into ' + packTarget.value + '"\n';
      const blob = new Blob([script], { type: 'text/x-shellscript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'install-skills.sh';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
  syncPack();
}

const campo = um('.busca');
const filtroLivro = um('#livro');
const filtroDominio = um('#dominio');
const limpar = um('#limpar');
const contador = um('#contador');
const grade = um('.lista-skills');

if (campo && grade) {
  const itens = lista('.skill-card').map(el => ({
    el,
    livro: el.dataset.livro,
    dominio: el.dataset.dominio,
    titulo: normalizar(el.querySelector('h3').textContent + ' ' + el.querySelector('.skill-slug').textContent),
    chaves: normalizar(el.dataset.chaves || ''),
  }));

  function filtrar(salvar = true) {
    const valor = campo.value.trim();
    const termos = normalizar(valor).split(' ').filter(Boolean);
    const lv = filtroLivro.value;
    const dm = filtroDominio.value;
    const hits = itens
      .filter(it => (!lv || it.livro === lv) && (!dm || it.dominio === dm))
      .map(it => {
        if (!termos.length) return { ...it, pts: 1 };
        const q = termos.join(' ');
        if (it.titulo.includes(q)) return { ...it, pts: 100 };
        if (termos.every(x => it.titulo.includes(x))) return { ...it, pts: 70 };
        if (termos.every(x => it.chaves.includes(x))) return { ...it, pts: 30 };
        return { ...it, pts: 0 };
      })
      .filter(it => it.pts > 0)
      .sort((a, b) => b.pts - a.pts);

    const vis = new Set(hits.map(h => h.el));
    for (const it of itens) it.el.hidden = !vis.has(it.el);
    if (termos.length) for (const [i, { el }] of hits.entries()) if (grade.children[i] !== el) grade.insertBefore(el, grade.children[i]);

    const params = new URLSearchParams();
    if (valor) params.set('q', valor);
    if (lv) params.set('livro', lv);
    if (dm) params.set('dominio', dm);
    limpar.hidden = !params.size;
    contador.textContent = hits.length
      ? `${hits.length} skill${hits.length > 1 ? 's' : ''}`
      : l('No skills found. Try another keyword or clear filters.', 'Nenhuma skill encontrada. Tente outro termo ou limpe os filtros.');
    if (salvar) history.replaceState(history.state, '', location.pathname + (params.size ? '#' + params : ''));
  }

  function carregar() {
    const params = new URLSearchParams(location.hash.slice(1));
    campo.value = (params.get('q') || '').slice(0, 150);
    filtroLivro.value = [...filtroLivro.options].some(o => o.value === params.get('livro')) ? params.get('livro') : '';
    filtroDominio.value = [...filtroDominio.options].some(o => o.value === params.get('dominio')) ? params.get('dominio') : '';
    filtrar(false);
  }

  limpar.addEventListener('click', () => { campo.value = ''; filtroLivro.value = ''; filtroDominio.value = ''; filtrar(); campo.focus(); });
  campo.addEventListener('input', () => filtrar());
  filtroLivro.addEventListener('change', () => filtrar());
  filtroDominio.addEventListener('change', () => filtrar());
  window.addEventListener('hashchange', carregar);
  carregar();
  campo.disabled = false;
  filtroLivro.disabled = false;
  filtroDominio.disabled = false;

  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault();
      campo.focus();
      campo.select();
    }
  });
}
