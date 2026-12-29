// Bilingual search, filters, sticky sidebar index and hash navigation for /livros, /livros/padroes and /livros/engine.
const pt = document.documentElement.lang === 'pt-BR';
const l = (en, br) => (pt ? br : en);
const um = s => document.querySelector(s);
const lista = s => [...document.querySelectorAll(s)];
const normalizar = s => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const semPeso = new Set('a o as os um uma ao de da do das dos em no na nos nas por para com se que e ou como no meu jogo the an of in on to for with my is are and or how game'.split(' '));
const sinonimos = {
  vram: 'memoria', gc: 'alocacao', lixo: 'alocacao',
  alocadores: 'alocador', pooling: 'pool', reserva: 'pool',
  grade: 'grid', threads: 'workers', worker: 'workers', paralelo: 'workers',
  chunks: 'streaming', setores: 'streaming',
  sombras: 'sombra', texturas: 'textura', textures: 'texture',
  renderizacao: 'rendering', oclusao: 'occlusion',
};
const ajustar = t => normalizar(t).split(' ').map(p => (Object.hasOwn(sinonimos, p) ? sinonimos[p] : p)).join(' ');

const campo = um('.busca');
const limpar = um('#limpar');
const contador = um('#contador');
const hub = !!um('.lista-capitulos');

function pontuar(termos, titulo, chaves, contexto = '') {
  if (!termos.length) return 1;
  const juntos = termos.join(' ');
  const palavras = titulo.split(' ');
  if (titulo === juntos) return 120;
  if ((' ' + titulo + ' ').includes(' ' + juntos + ' ')) return 95;
  if (termos.every(x => palavras.some(p => p.startsWith(x)))) return 80;
  if (termos.every(x => (titulo + ' ' + chaves).includes(x))) return 40;
  if (contexto && termos.every(x => contexto.includes(x))) return 15;
  return 0;
}

if (hub) {
  const filtroLivro = um('#livro');
  const filtroTrilha = um('#trilha');
  const filtros = [filtroLivro, filtroTrilha];
  const itens = lista('.cap-linha').map(el => ({
    el,
    livro: el.dataset.livro,
    trilhas: (el.dataset.trilhas || '').split(' ').filter(Boolean),
    titulo: ajustar(el.querySelector('strong').textContent + ' ' + el.querySelector('.cap-en').textContent),
    chaves: ajustar(el.dataset.chaves || ''),
  }));

  function filtrar(salvar = true) {
    const valor = campo.value.trim();
    const partes = ajustar(valor).split(' ').filter(Boolean);
    const termos = partes.filter(p => !semPeso.has(p));
    const busca = termos.length ? termos : partes;
    const lv = filtroLivro.value;
    const tr = filtroTrilha.value;
    const hits = itens
      .filter(it => (!lv || it.livro === lv) && (!tr || it.trilhas.includes(tr)))
      .map(it => ({ ...it, pts: pontuar(busca, it.titulo, it.chaves) }))
      .filter(it => it.pts > 0)
      .sort((a, b) => b.pts - a.pts);

    const visiveis = new Set(hits.map(h => h.el));
    const container = um('.lista-capitulos');
    for (const it of itens) it.el.hidden = !visiveis.has(it.el);
    if (busca.length) for (const [i, { el }] of hits.entries()) if (container.children[i] !== el) container.insertBefore(el, container.children[i]);

    const params = new URLSearchParams();
    if (valor) params.set('q', valor);
    if (lv) params.set('livro', lv);
    if (tr) params.set('trilha', tr);
    limpar.hidden = !params.size;
    contador.textContent = hits.length
      ? `${hits.length} ${l('chapter', 'capítulo')}${hits.length > 1 ? 's' : ''}`
      : l('No chapters found. Try another term or clear filters.', 'Sem capítulos encontrados. Tente outro termo ou limpe os filtros.');
    if (salvar) history.replaceState(history.state, '', location.pathname + (params.size ? '#' + params : ''));
  }

  function carregar() {
    const chave = location.hash.slice(1);
    const params = new URLSearchParams(chave);
    campo.value = (params.get('q') || '').slice(0, 150);
    filtroLivro.value = [...filtroLivro.options].some(o => o.value === params.get('livro')) ? params.get('livro') : '';
    filtroTrilha.value = [...filtroTrilha.options].some(o => o.value === params.get('trilha')) ? params.get('trilha') : '';
    filtrar(false);
    const alvo = chave && document.getElementById(chave);
    if (alvo) alvo.scrollIntoView();
  }

  limpar.addEventListener('click', () => { campo.value = ''; for (const f of filtros) f.value = ''; filtrar(); campo.focus(); });
  campo.addEventListener('input', () => filtrar());
  for (const f of filtros) f.addEventListener('change', () => filtrar());
  window.addEventListener('hashchange', carregar);
  carregar();
  for (const c of [campo, ...filtros]) c.disabled = false;
} else {
  const filtroParte = um('#parte');
  const bloco = um('.verbetes');
  const indice = um('.indice');
  const painel = um('#correspondencias');
  const largo = matchMedia('(min-width: 930px)');
  const verbetes = lista('.verbetes details').map(el => ({
    el,
    id: el.id,
    parte: el.dataset.parte,
    grupo: el.parentElement,
    titulo: ajustar(el.querySelector('summary').textContent),
    chaves: ajustar(el.dataset.chaves || ''),
    contexto: ajustar(el.querySelector('.conceito').textContent),
  }));

  bloco.classList.add('interativo');
  let visiveis = [];
  let aberto = null;

  function mostrar(alvo, alinhar = false) {
    if (aberto && aberto !== alvo) aberto.open = false;
    aberto = alvo;
    for (const d of visiveis) if (d.open !== (d === alvo)) d.open = d === alvo;
    for (const a of indice.querySelectorAll('a')) {
      if (a.dataset.indice === alvo?.id) {
        a.setAttribute('aria-current', 'true');
        if (a.offsetTop < indice.scrollTop || a.offsetTop + a.offsetHeight > indice.scrollTop + indice.clientHeight) {
          indice.scrollTop = a.offsetTop - indice.clientHeight / 3;
        }
      } else a.removeAttribute('aria-current');
    }
    if (alinhar && alvo) {
      const y = alvo.getBoundingClientRect().top;
      if (largo.matches) { if (y < 0) bloco.scrollIntoView(); }
      else if (y < 0 || y > 153) alvo.scrollIntoView();
    }
    if (alvo) document.dispatchEvent(new CustomEvent('capitulo-aberto', { detail: { alvo } }));
  }

  function escolher(d) {
    const url = new URL(location.href);
    const p = new URLSearchParams(url.hash.slice(1));
    const emBusca = p.has('q') || p.has('parte');
    if (!emBusca) url.hash = d?.id || '';
    const estado = { capitulo: d?.id || '', passos: history.state?.passos || 0 };
    if (url.href !== location.href) history.pushState({ ...estado, passos: estado.passos + 1 }, '', url);
    else history.replaceState(estado, '', url);
    mostrar(d, true);
  }

  function filtrar(salvar = true) {
    const valor = campo.value.trim();
    const partes = ajustar(valor).split(' ').filter(Boolean);
    const termos = partes.filter(p => !semPeso.has(p));
    const busca = termos.length ? termos : partes;
    const ptFiltro = filtroParte.value;

    const hits = verbetes
      .filter(v => !ptFiltro || v.parte === ptFiltro)
      .map(v => ({ ...v, pts: pontuar(busca, v.titulo, v.chaves, v.contexto) }))
      .filter(v => v.pts > 0)
      .sort((a, b) => b.pts - a.pts);

    if (!busca.length && painel.childElementCount) {
      for (const v of verbetes) v.grupo.append(v.el);
    }
    const set = new Set(hits.map(h => h.el));
    for (const v of verbetes) v.el.hidden = !set.has(v.el);
    if (busca.length) for (const [i, { el }] of hits.entries()) if (painel.children[i] !== el) painel.insertBefore(el, painel.children[i]);
    for (const s of lista('.verbetes section')) s.hidden = !s.querySelector('details:not([hidden])');

    visiveis = hits.map(h => h.el);
    indice.replaceChildren();
    let grupoAtual = '';
    for (const d of visiveis) {
      const tituloSec = d.closest('section')?.querySelector('h2')?.textContent;
      if (tituloSec && tituloSec !== grupoAtual) {
        const h = document.createElement('h2');
        h.textContent = grupoAtual = tituloSec;
        indice.append(h);
      }
      const a = document.createElement('a');
      a.href = '#' + d.id;
      a.dataset.indice = d.id;
      a.append(...[...d.querySelector('summary').children].map(n => n.cloneNode(true)));
      indice.append(a);
    }

    const params = new URLSearchParams();
    if (valor) params.set('q', valor);
    if (ptFiltro) params.set('parte', ptFiltro);
    limpar.hidden = !params.size;
    contador.textContent = hits.length
      ? `${hits.length} ${l('chapter', 'capítulo')}${hits.length > 1 ? 's' : ''}`
      : l('No chapters found. Try another term or clear the filter.', 'Sem capítulos encontrados. Tente outro termo ou limpe o filtro.');

    const atalho = location.hash.slice(1);
    const chave = history.state?.capitulo ?? atalho;
    const direto = !salvar && visiveis.find(d => d.id === chave);
    const padrao = largo.matches ? visiveis[0] : (!params.size && history.state?.capitulo !== '' ? visiveis[0] : null);
    mostrar(direto || padrao);
    if (direto && !largo.matches) direto.scrollIntoView();
    if (salvar) history.replaceState({ passos: history.state?.passos || 0 }, '', location.pathname + (params.size ? '#' + params : ''));
  }

  function carregar() {
    const chave = location.hash.slice(1);
    const params = new URLSearchParams(chave);
    campo.value = (params.get('q') || '').slice(0, 150);
    filtroParte.value = [...filtroParte.options].some(o => o.value === params.get('parte')) ? params.get('parte') : '';
    filtrar(false);
  }

  indice.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const alvo = document.getElementById(link.dataset.indice);
    escolher(alvo);
    if (e.detail === 0) alvo.querySelector('summary').focus({ preventScroll: true });
  });
  bloco.addEventListener('click', e => {
    const linha = e.target.closest('summary');
    if (!linha) return;
    e.preventDefault();
    const d = linha.parentElement;
    escolher(d.open && !largo.matches ? null : d);
  });
  largo.addEventListener('change', () => mostrar(aberto || visiveis[0]));
  limpar.addEventListener('click', () => { campo.value = ''; filtroParte.value = ''; filtrar(); campo.focus(); });
  campo.addEventListener('input', () => filtrar());
  filtroParte.addEventListener('change', () => filtrar());
  window.addEventListener('hashchange', carregar);
  carregar();
  campo.disabled = false;
  filtroParte.disabled = false;
}

document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches('input,select,textarea')) {
    e.preventDefault();
    campo?.focus();
  }
});
