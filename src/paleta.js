// Global Cmd+K / Ctrl+K (and / on detail pages) Command Palette across all 146 pages.
// Lazily fetches /search-index.json on first open -> 0 extra bytes on initial page load.
// Ref: OpenAI Docs Search Modal (1b8055f7), Appwrite Search Flow (6017), Cloudflare "Go to...".

const pt = document.documentElement.lang === 'pt-BR';
const raiz = pt ? '/pt' : '';
const l = (en, br) => (pt ? br : en);
const norm = s => String(s || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const KINDS = [
  ['', l('All', 'Tudo')],
  ['skill', 'Skills'],
  ['visual', l('Visuals', 'Visual')],
  ['book', l('Books', 'Livros')],
  ['lab', 'Labs'],
  ['design', 'Design'],
  ['tool', l('Tools', 'Ferramentas')],
];

const KIND_BADGE = {
  skill: 'SKILL.md',
  visual: l('Visual', 'Visual'),
  book: l('Book', 'Livro'),
  lab: 'Lab',
  design: 'Design',
  prompt: 'Prompt',
  tool: l('Tool', 'Ferramenta'),
};

const STARTERS = [
  { kind: 'tool', title: l('Frame Budget & Mobile VRAM Estimator', 'Orçamento de Quadro e VRAM Mobile'), sub: l('Calculate 16.6ms waterfall, ASTC vs RGBA8 & diagnose your game', 'Calcule cascata 16,6ms, ASTC vs RGBA8 e diagnostique o jogo'), href: '/orcamento' },
  { kind: 'tool', title: l('61 Agent Skills & Pack Builder (agentskills.io)', '61 Agent Skills e Montador de Pacotes'), sub: l('Install shareable SKILL.md bundles for Claude Code, Codex & Cursor', 'Instale pacotes SKILL.md para Claude Code, Codex e Cursor'), href: '/skills' },
  { kind: 'tool', title: l('Make an animated 3D character', 'Crie um personagem 3D animado'), sub: l('Step by step, real cost and a guard to turn in 3D', 'Passo a passo, custo real e um guarda para girar em 3D'), href: '/personagem-3d' },
  { kind: 'skill', slug: 'data-locality-soa-cache', title: 'data-locality-soa-cache', sub: l('Pack hot bounds into 64B cache lines (GPP Ch. 17)', 'Empacote dados quentes em linhas de cache 64B (GPP Cap. 17)'), href: '/skills/data-locality-soa-cache' },
  { kind: 'visual', title: l('Soft sun shadows', 'Sombras suaves do sol'), sub: l('Before/after shadow maps, PCF & PCSS', 'Antes/depois de mapas de sombra, PCF e PCSS'), href: '/t/sombra' },
  { kind: 'design', title: l('Economy simulator (Sellers)', 'Simulador de economia (Sellers)'), sub: l('Test production loops and runaway inflation live', 'Teste loops de produção e inflação ao vivo'), href: '/design/economia#ensaio' },
  { kind: 'tool', title: 'llms.txt · ' + l('Full Markdown LLM Index', 'Índice Markdown para LLMs'), sub: l('Direct clean Markdown corpus for AI agents and crawlers', 'Corpus limpo em Markdown para agentes IA'), href: '/llms.txt', raw: true },
];

let dialog = null;
let items = null;
let loading = false;
let activeKind = '';
let activeIdx = 0;
let currentHits = [];

function resolveHref(it) {
  if (it.raw) return it.href;
  return raiz + it.href;
}

function ensureDialog() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.className = 'paleta-dialog';
  dialog.setAttribute('aria-label', l('Quick jump across the library', 'Busca rápida na biblioteca'));
  dialog.innerHTML = `
    <div class="paleta-topo">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input class="paleta-input" type="search" autocomplete="off" maxlength="120" placeholder="${l('Jump to any technique, book chapter, skill, lab or tool...', 'Ir para qualquer técnica, capítulo, skill, lab ou ferramenta...')}">
      <button type="button" class="paleta-fechar" aria-label="${l('Close', 'Fechar')}">Esc</button>
    </div>
    <div class="paleta-filtros" role="tablist">${KINDS.map(([k, lbl], i) => `<button type="button" role="tab" data-k="${k}" aria-selected="${i === 0}">${lbl}</button>`).join('')}</div>
    <div class="paleta-lista" role="listbox"></div>
    <div class="paleta-rodape">
      <span><kbd>↑↓</kbd> ${l('move', 'mover')} · <kbd>↵</kbd> ${l('open', 'abrir')} · <kbd>⇧↵</kbd> ${l('copy SKILL.md', 'copiar SKILL.md')}</span>
      <span class="paleta-status" role="status"></span>
    </div>`;
  document.body.appendChild(dialog);

  const input = dialog.querySelector('.paleta-input');
  const listEl = dialog.querySelector('.paleta-lista');
  const statusEl = dialog.querySelector('.paleta-status');

  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
  dialog.querySelector('.paleta-fechar').addEventListener('click', () => dialog.close());
  for (const tab of dialog.querySelectorAll('.paleta-filtros button')) {
    tab.addEventListener('click', () => {
      activeKind = tab.dataset.k;
      for (const b of dialog.querySelectorAll('.paleta-filtros button')) b.setAttribute('aria-selected', String(b === tab));
      render();
      input.focus();
    });
  }
  input.addEventListener('input', () => { activeIdx = 0; render(); });
  input.addEventListener('keydown', async e => {
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.close();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentHits.length) { activeIdx = (activeIdx + 1) % currentHits.length; highlight(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentHits.length) { activeIdx = (activeIdx - 1 + currentHits.length) % currentHits.length; highlight(); }
    } else if (e.key === 'Enter' && currentHits[activeIdx]) {
      e.preventDefault();
      const hit = currentHits[activeIdx];
      if (e.shiftKey && hit.slug) {
        await copySkill(hit.slug, statusEl);
      } else {
        dialog.close();
        location.assign(resolveHref(hit));
      }
    }
  });

  listEl.addEventListener('click', async e => {
    const copyBtn = e.target.closest('[data-copy-skill]');
    if (copyBtn) {
      e.preventDefault();
      e.stopPropagation();
      await copySkill(copyBtn.dataset.copySkill, statusEl);
      return;
    }
    const row = e.target.closest('a.paleta-item');
    if (row) dialog.close();
  });

  return dialog;
}

async function copySkill(slug, statusEl) {
  statusEl.textContent = l('Fetching SKILL.md...', 'Carregando SKILL.md...');
  try {
    const res = await fetch(`/skills/${slug}/SKILL.md`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const md = await res.text();
    await navigator.clipboard.writeText(md);
    statusEl.textContent = l(`Copied ${slug}/SKILL.md!`, `${slug}/SKILL.md copiado!`);
  } catch {
    statusEl.textContent = l('Open skill page to copy manually.', 'Abra a página da skill para copiar.');
  }
  setTimeout(() => { statusEl.textContent = ''; }, 2500);
}

function score(tokens, it) {
  const title = pt ? it.ntPt : it.ntEn;
  const alt = pt ? it.ntEn : it.ntPt;
  const hay = it.nk;
  const q = tokens.join(' ');
  if (title === q || alt === q) return 120;
  if (title.includes(q) || alt.includes(q)) return 90;
  if (tokens.every(t => title.includes(t) || alt.includes(t))) return 70;
  if (tokens.every(t => hay.includes(t))) return 35;
  return 0;
}

function highlight() {
  const rows = dialog.querySelectorAll('.paleta-item');
  rows.forEach((r, i) => {
    r.classList.toggle('ativo', i === activeIdx);
    r.setAttribute('aria-selected', String(i === activeIdx));
    if (i === activeIdx) r.scrollIntoView({ block: 'nearest' });
  });
}

function render() {
  const listEl = dialog.querySelector('.paleta-lista');
  const q = dialog.querySelector('.paleta-input').value.trim();
  const tokens = norm(q).split(' ').filter(Boolean);

  if (!tokens.length && !activeKind) {
    currentHits = STARTERS;
  } else if (!items) {
    listEl.innerHTML = `<p class="paleta-vazio">${l('Loading index...', 'Carregando índice...')}</p>`;
    return;
  } else {
    const pool = activeKind ? items.filter(it => it.kind === activeKind) : items;
    currentHits = tokens.length
      ? pool.map(it => ({ it, pts: score(tokens, it) })).filter(x => x.pts > 0).sort((a, b) => b.pts - a.pts).slice(0, 14).map(x => x.it)
      : pool.slice(0, 14);
  }

  if (!currentHits.length) {
    listEl.innerHTML = `<div class="paleta-vazio">
      <p>${l('No direct matches for', 'Nada encontrado para')} <strong>${q.replace(/</g, '&lt;')}</strong>.</p>
      <p><a href="${raiz}/">${l('Open full Explore search', 'Abrir busca completa')}</a> · <a href="${raiz}/skills">${l('Browse 61 Agent Skills', 'Ver 61 Agent Skills')}</a></p>
    </div>`;
    return;
  }

  if (activeIdx >= currentHits.length) activeIdx = 0;
  listEl.innerHTML = currentHits.map((it, i) => {
    const title = (it.title || (pt ? it.tPt : it.tEn)).replace(/</g, '&lt;');
    const sub = (it.sub || (pt ? it.sPt : it.sEn) || '').replace(/</g, '&lt;');
    const badge = KIND_BADGE[it.kind] || it.kind;
    return `<a class="paleta-item${i === activeIdx ? ' ativo' : ''}" role="option" aria-selected="${i === activeIdx}" href="${resolveHref(it)}">
      <span class="paleta-txt"><strong>${title}</strong><small>${sub}</small></span>
      <span class="paleta-dir">
        ${it.slug ? `<button type="button" class="paleta-cop" data-copy-skill="${it.slug}" title="${l('Copy SKILL.md (Shift+Enter)', 'Copiar SKILL.md (Shift+Enter)')}">${l('Copy', 'Copiar')}</button>` : ''}
        <span class="paleta-tag">${badge}</span>
      </span>
    </a>`;
  }).join('');
}

async function loadIndex() {
  if (items || loading) return;
  loading = true;
  try {
    const res = await fetch('/search-index.json');
    const raw = await res.json();
    items = raw.map(it => ({
      ...it,
      ntEn: norm(it.tEn),
      ntPt: norm(it.tPt),
      nk: norm(`${it.tEn} ${it.tPt} ${it.sEn || ''} ${it.sPt || ''} ${it.k || ''} ${it.slug || ''}`),
    }));
  } catch {
    items = [];
  } finally {
    loading = false;
    if (dialog?.open) render();
  }
}

export function openPalette() {
  const d = ensureDialog();
  if (!d.open) d.showModal();
  const input = d.querySelector('.paleta-input');
  activeIdx = 0;
  render();
  input.focus();
  input.select();
  loadIndex();
}

for (const btn of document.querySelectorAll('[data-paleta]')) {
  btn.addEventListener('click', openPalette);
}

document.addEventListener('keydown', e => {
  const inField = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog?.open) dialog.close(); else openPalette();
    return;
  }
  // On pages WITHOUT a local .busca input, pressing '/' opens the global palette.
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !inField && !document.querySelector('.busca')) {
    e.preventDefault();
    openPalette();
  }
});
