// Search, book/domain filters, / shortcut and clipboard copy for /skills and /skills/<slug>.
const pt = document.documentElement.lang === 'pt-BR';
const l = (en, br) => (pt ? br : en);
const um = s => document.querySelector(s);
const lista = s => [...document.querySelectorAll(s)];
const normalizar = s => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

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
