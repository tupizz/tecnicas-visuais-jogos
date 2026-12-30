// Progressive-enhancement motion controller for illustrated book covers, animated SVG charts,
// chapter vignettes and Replay/Pause diagram controls. Respects prefers-reduced-motion.
const pt = document.documentElement.lang === 'pt-BR';
const l = (en, br) => (pt ? br : en);

// Lazy click-to-play YouTube chapter embeds (zero iframe overhead until clicked)
document.addEventListener('click', e => {
  const btn = e.target.closest('.cap-vid-btn');
  if (!btn) return;
  const id = btn.dataset.ytId;
  if (!id) return;
  const params = new URLSearchParams({ autoplay: '1', rel: '0' });
  if (btn.dataset.ytStart) params.set('start', btn.dataset.ytStart);
  if (btn.dataset.ytEnd) params.set('end', btn.dataset.ytEnd);
  const wrap = document.createElement('div');
  wrap.className = 'cap-vid-frame';
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
  iframe.title = btn.getAttribute('aria-label') || l('Chapter video', 'Vídeo do capítulo');
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  wrap.append(iframe);
  btn.replaceWith(wrap);
});

const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const alvos = [...document.querySelectorAll('.diagrama-svg, .grafico-hub, .cap-cena, .livro-heroi')];

if (alvos.length) {
  if (!reduzido) {
    document.documentElement.classList.add('com-motion');
    const revelar = el => el.classList.add('revelado');

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            revelar(e.target);
            io.unobserve(e.target);
          }
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

      for (const el of alvos) {
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.top < window.innerHeight) revelar(el);
        else io.observe(el);
      }
    } else {
      for (const el of alvos) revelar(el);
    }
  } else {
    for (const el of alvos) el.classList.add('revelado');
  }

  // Re-trigger smooth staggered entrance when user opens or switches a chapter
  function animarBloco(container) {
    if (!container || reduzido) return;
    const itens = container.querySelectorAll('.cap-cena, .diagrama-svg, .passos-explicacao, .secoes-livro');
    for (const it of itens) {
      it.classList.remove('revelado');
      void it.offsetWidth;
      it.classList.add('revelado');
    }
  }

  document.addEventListener('capitulo-aberto', e => animarBloco(e.detail?.alvo));

  // Replay & Pause/Play buttons inside every illustrated SVG diagram caption
  document.addEventListener('click', e => {
    const replay = e.target.closest('[data-diag-replay]');
    if (replay) {
      const fig = replay.closest('.diagrama-svg');
      if (!fig) return;
      fig.classList.remove('pausado');
      const tog = fig.querySelector('[data-diag-toggle]');
      if (tog) {
        tog.setAttribute('aria-pressed', 'false');
        tog.textContent = l('Pause', 'Pausar');
      }
      fig.classList.remove('revelado');
      void fig.offsetWidth;
      fig.classList.add('revelado');
      return;
    }

    const toggle = e.target.closest('[data-diag-toggle]');
    if (toggle) {
      const fig = toggle.closest('.diagrama-svg');
      if (!fig) return;
      const pausar = !fig.classList.contains('pausado');
      fig.classList.toggle('pausado', pausar);
      toggle.setAttribute('aria-pressed', String(pausar));
      toggle.textContent = pausar ? l('Play', 'Retomar') : l('Pause', 'Pausar');
    }
  });
}
