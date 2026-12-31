// Bespoke illustrated SVG book covers (all 9 classic books + Agent Skills),
// playful animated chapter vignettes (22 domain scenes covering all 75 chapters & 60 skills),
// and illustrated library charts. Zero SVG element IDs = zero DOM ID collisions.

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Distinct accent palettes per book (harmonized for both dark and light modes)
export const TEMA_LIVRO = {
  padroes:      { cor: '#60a5fa', cor2: '#f59e0b', bg: '#132036', bg2: '#1b2c4a', sigla: 'GPP' },
  engine:       { cor: '#38bdf8', cor2: '#818cf8', bg: '#102033', bg2: '#172e47', sigla: 'GEA' },
  'ux-ui':      { cor: '#34d399', cor2: '#38bdf8', bg: '#0f2523', bg2: '#153633', sigla: 'UXUI' },
  teoria:       { cor: '#fbbf24', cor2: '#fb923c', bg: '#261d0f', bg2: '#382a14', sigla: 'GDT' },
  narrativa:    { cor: '#2dd4bf', cor2: '#f472b6', bg: '#102429', bg2: '#16353c', sigla: 'GNT' },
  escrita:      { cor: '#a78bfa', cor2: '#fb7185', bg: '#1d1730', bg2: '#292045', sigla: 'GWR' },
  storytelling: { cor: '#f472b6', cor2: '#fbbf24', bg: '#281526', bg2: '#3a1d36', sigla: 'IST' },
  sellers:      { cor: '#4ade80', cor2: '#22d3ee', bg: '#10261b', bg2: '#173827', sigla: 'AGD' },
  swink:        { cor: '#fb923c', cor2: '#38bdf8', bg: '#291910', bg2: '#3b2416', sigla: 'GFL' },
  skills:       { cor: '#60a5fa', cor2: '#34d399', bg: '#111d30', bg2: '#172945', sigla: 'AI' },
};

// 1. Bespoke illustrated animated SVG book cover for each of the 9 books + Agent Skills.
export function capaLivro(id, pt = false, grande = false) {
  const t = (en, br) => (pt ? br : en);
  const th = TEMA_LIVRO[id] || TEMA_LIVRO.padroes;
  const cls = grande ? 'capa-livro capa-hero' : 'capa-livro capa-card';

  const arte = {
    // Book 1: Interlocking pattern gears, state nodes & glowing cache-line data pulse
    padroes: `
      <g transform="translate(86,58)"><g class="anim-float-slow">
        <circle r="24" fill="none" stroke="${th.cor}" stroke-width="2" stroke-dasharray="6 4" class="anim-spin-slow"/>
        <circle r="13" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.8"/>
        <circle r="4.5" fill="${th.cor2}" class="anim-pulse"/>
      </g></g>
      <g transform="translate(132,88)"><g class="anim-float-rev">
        <circle r="16" fill="none" stroke="${th.cor2}" stroke-width="2" stroke-dasharray="5 3" class="anim-spin-rev"/>
        <circle r="7.5" fill="${th.bg2}" stroke="${th.cor2}" stroke-width="1.5"/>
      </g></g>
      <g opacity=".95">
        <rect x="172" y="34" width="84" height="16" rx="4" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.2"/>
        <rect x="176" y="38" width="14" height="8" rx="2" fill="${th.cor}" class="anim-pulse"/>
        <rect x="194" y="38" width="14" height="8" rx="2" fill="${th.cor}" opacity=".75"/>
        <rect x="212" y="38" width="14" height="8" rx="2" fill="${th.cor}" opacity=".55"/>
        <rect x="230" y="38" width="22" height="8" rx="2" fill="${th.cor2}" class="anim-pulse-delay"/>
        <path d="M110 58 H148 V42 H170" fill="none" stroke="${th.cor}" stroke-width="1.6" stroke-dasharray="5 4" class="anim-flow"/>
        <path d="M148 88 H186 V74 H238" fill="none" stroke="${th.cor2}" stroke-width="1.5" stroke-dasharray="4 4" class="anim-flow"/>
        <rect x="182" y="64" width="74" height="44" rx="6" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.3"/>
        <circle cx="198" cy="86" r="5" fill="${th.cor}"/>
        <circle cx="220" cy="76" r="5" fill="${th.cor2}" class="anim-pulse"/>
        <circle cx="242" cy="92" r="5" fill="${th.cor}"/>
        <path d="M203 84 L215 78 M225 79 L237 89" stroke="#e2e8f0" stroke-width="1.4"/>
      </g>`,

    // Book 2: Isometric floating engine layers + live 16.6ms heartbeat line
    engine: `
      <g class="anim-float-slow">
        <polygon points="154,22 222,42 154,62 86,42" fill="${th.cor}" fill-opacity=".28" stroke="${th.cor}" stroke-width="1.6"/>
        <text x="154" y="45" text-anchor="middle" font-size="8.5" font-family="var(--mono)" font-weight="700" fill="#e0f2fe">WORLD &amp; GPU</text>
      </g>
      <g class="anim-float-mid">
        <polygon points="154,48 222,68 154,88 86,68" fill="${th.cor2}" fill-opacity=".24" stroke="${th.cor2}" stroke-width="1.5"/>
        <text x="154" y="71" text-anchor="middle" font-size="8.5" font-family="var(--mono)" font-weight="700" fill="#e0e7ff">JOBS &amp; STREAM</text>
      </g>
      <g class="anim-float-rev">
        <polygon points="154,74 222,94 154,114 86,94" fill="${th.bg2}" stroke="${th.cor}" stroke-opacity=".75" stroke-width="1.4"/>
        <text x="154" y="97" text-anchor="middle" font-size="8.5" font-family="var(--mono)" font-weight="600" fill="#bae6fd">CACHE &amp; ALLOC</text>
      </g>
      <path d="M46 116 H82 L90 100 L98 122 L106 110 L114 116 H262" fill="none" stroke="${th.cor}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="12 6" class="anim-flow"/>
      <circle cx="242" cy="36" r="3.5" fill="${th.cor2}" class="anim-pulse"/>
      <circle cx="64" cy="54" r="3" fill="${th.cor}" class="anim-pulse-delay"/>`,

    // Book 3: Diegetic HUD visor frame, targeting reticle, Gestalt dots & WCAG contrast badge
    'ux-ui': `
      <path d="M58 34 L72 24 H236 L250 34 V102 L236 112 H72 L58 102 Z" fill="${th.bg2}" fill-opacity=".75" stroke="${th.cor}" stroke-width="1.5"/>
      <path d="M68 42 H84 M68 42 V56 M240 42 H224 M240 42 V56 M68 94 H84 M68 94 V80 M240 94 H224 M240 94 V80" fill="none" stroke="${th.cor}" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(154,68)">
        <circle r="24" fill="none" stroke="${th.cor}" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="8 5" class="anim-spin-slow"/>
        <circle r="13" fill="none" stroke="${th.cor2}" stroke-width="1.8" class="anim-pulse"/>
        <circle r="3.5" fill="${th.cor}"/>
        <path d="M-30 0 H-18 M18 0 H30 M0 -30 V-18 M0 18 V30" stroke="${th.cor}" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <g class="anim-float-slow">
        <rect x="76" y="48" width="38" height="8" rx="4" fill="${th.cor}" fill-opacity=".3"/>
        <rect x="76" y="48" width="28" height="8" rx="4" fill="${th.cor}"/>
        <rect x="76" y="61" width="32" height="5" rx="2.5" fill="${th.cor2}" opacity=".7"/>
      </g>
      <g class="anim-float-rev">
        <rect x="192" y="46" width="40" height="20" rx="5" fill="${th.bg}" stroke="${th.cor}" stroke-width="1.2"/>
        <text x="212" y="59" text-anchor="middle" font-size="8.5" font-family="var(--mono)" font-weight="700" fill="${th.cor}">4.5:1</text>
        <circle cx="200" cy="82" r="4" fill="${th.cor}"/>
        <rect x="208" y="78" width="8" height="8" rx="1.5" fill="${th.cor2}"/>
        <polygon points="224,78 229,86 219,86" fill="#e2e8f0"/>
      </g>`,

    // Book 4: Strategy hex board, decision branches & golden core mechanism crystal
    teoria: `
      <g stroke="${th.cor}" stroke-opacity=".45" fill="${th.bg2}" stroke-width="1.2">
        <polygon points="104,36 122,46 122,66 104,76 86,66 86,46"/>
        <polygon points="140,36 158,46 158,66 140,76 122,66 122,46"/>
        <polygon points="176,36 194,46 194,66 176,76 158,66 158,46"/>
        <polygon points="122,66 140,76 140,96 122,106 104,96 104,76"/>
        <polygon points="158,66 176,76 176,96 158,106 140,96 140,76"/>
      </g>
      <g class="anim-float-slow">
        <polygon points="140,42 153,56 140,70 127,56" fill="${th.cor}" stroke="#fef3c7" stroke-width="1.5"/>
        <circle cx="140" cy="56" r="3.5" fill="#fffbeb" class="anim-pulse"/>
      </g>
      <path d="M140 70 Q158 84 188 78" fill="none" stroke="${th.cor2}" stroke-width="2" stroke-dasharray="4 3" class="anim-flow"/>
      <path d="M140 70 Q120 86 96 92" fill="none" stroke="${th.cor}" stroke-width="2" stroke-dasharray="4 3" class="anim-flow"/>
      <circle cx="192" cy="78" r="5" fill="${th.cor2}" class="anim-pulse"/>
      <circle cx="94" cy="92" r="5" fill="${th.cor}" class="anim-pulse-delay"/>
      <g class="anim-float-rev">
        <rect x="206" y="34" width="48" height="32" rx="6" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.3"/>
        <text x="230" y="48" text-anchor="middle" font-size="7.5" font-family="var(--mono)" fill="${th.cor}">DEPTH</text>
        <line x1="214" y1="52" x2="246" y2="52" stroke="${th.cor2}" stroke-width="1.3"/>
        <text x="230" y="61" text-anchor="middle" font-size="7.5" font-family="var(--mono)" fill="#fde68a">RULES</text>
      </g>`,

    // Book 5: Shimmering Worldbuilding Iceberg (10% tip / 90% lore) + dialogue bubbles
    narrativa: `
      <rect x="44" y="62" width="220" height="58" rx="6" fill="${th.cor}" fill-opacity=".11"/>
      <line x1="44" y1="62" x2="264" y2="62" stroke="${th.cor}" stroke-width="1.8" stroke-dasharray="6 4" class="anim-flow"/>
      <g class="anim-float-slow">
        <polygon points="154,20 184,62 124,62" fill="${th.cor}" fill-opacity=".38" stroke="${th.cor}" stroke-width="1.8"/>
        <polygon points="124,62 184,62 204,114 104,114" fill="${th.cor}" fill-opacity=".16" stroke="${th.cor}" stroke-opacity=".65" stroke-width="1.4"/>
        <text x="154" y="51" text-anchor="middle" font-size="8.5" font-family="var(--mono)" font-weight="700" fill="#ccfbf1">10%</text>
        <text x="154" y="92" text-anchor="middle" font-size="9" font-family="var(--mono)" font-weight="700" fill="${th.cor}">90% LORE</text>
      </g>
      <g class="anim-float-rev">
        <rect x="58" y="24" width="46" height="22" rx="8" fill="${th.bg2}" stroke="${th.cor2}" stroke-width="1.4"/>
        <circle cx="71" cy="35" r="2.3" fill="${th.cor2}" class="anim-pulse"/>
        <circle cx="81" cy="35" r="2.3" fill="${th.cor2}" class="anim-pulse-delay"/>
        <circle cx="91" cy="35" r="2.3" fill="${th.cor2}"/>
      </g>
      <g class="anim-float-mid">
        <rect x="206" y="26" width="44" height="22" rx="8" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.4"/>
        <path d="M216 37 H240" stroke="${th.cor}" stroke-width="2" stroke-linecap="round"/>
      </g>`,

    // Book 6: Illuminated City Skyline ("Stories Cities Tell") + Golden Path ribbon + Mask
    escrita: `
      <g fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.3">
        <rect x="54" y="54" width="26" height="58" rx="2"/>
        <rect x="84" y="34" width="32" height="78" rx="2"/>
        <rect x="120" y="46" width="28" height="66" rx="2"/>
        <rect x="152" y="24" width="34" height="88" rx="2"/>
        <rect x="190" y="44" width="30" height="68" rx="2"/>
        <rect x="224" y="58" width="26" height="54" rx="2"/>
      </g>
      <g fill="${th.cor2}">
        <rect x="92" y="44" width="6" height="6" rx="1" class="anim-pulse"/>
        <rect x="102" y="44" width="6" height="6" rx="1" opacity=".45"/>
        <rect x="92" y="56" width="6" height="6" rx="1" opacity=".5"/>
        <rect x="160" y="34" width="7" height="7" rx="1" class="anim-pulse-delay"/>
        <rect x="171" y="34" width="7" height="7" rx="1" class="anim-pulse"/>
        <rect x="160" y="48" width="7" height="7" rx="1" opacity=".6"/>
        <rect x="198" y="54" width="6" height="6" rx="1" class="anim-pulse"/>
        <rect x="62" y="64" width="5" height="5" rx="1" opacity=".7"/>
      </g>
      <path d="M46 112 Q96 86 144 96 T258 84" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="9 5" class="anim-flow"/>
      <circle cx="242" cy="36" r="11" fill="${th.bg}" stroke="${th.cor2}" stroke-width="1.5" class="anim-float-slow"/>
      <circle cx="238" cy="34" r="1.8" fill="${th.cor2}"/><circle cx="246" cy="34" r="1.8" fill="${th.cor2}"/>
      <path d="M238 40 Q242 43 246 40" fill="none" stroke="${th.cor2}" stroke-width="1.4" stroke-linecap="round"/>`,

    // Book 7: Foldback / Diamond Story River with glowing choice nodes
    storytelling: `
      <path d="M54 68 C82 68 92 34 128 34 C164 34 174 68 202 68" fill="none" stroke="${th.cor}" stroke-width="2.2" stroke-dasharray="6 4" class="anim-flow"/>
      <path d="M54 68 C82 68 92 102 128 102 C164 102 174 68 202 68" fill="none" stroke="${th.cor2}" stroke-width="2.2" stroke-dasharray="6 4" class="anim-flow"/>
      <path d="M54 68 H254" fill="none" stroke="#f8fafc" stroke-opacity=".35" stroke-width="1.5"/>
      <path d="M202 68 C220 68 228 46 252 46 M202 68 C220 68 228 90 252 90" fill="none" stroke="${th.cor}" stroke-width="1.8"/>
      <circle cx="56" cy="68" r="7" fill="${th.cor}" class="anim-pulse"/>
      <circle cx="128" cy="34" r="8" fill="${th.bg2}" stroke="${th.cor}" stroke-width="2" class="anim-float-slow"/>
      <circle cx="128" cy="102" r="8" fill="${th.bg2}" stroke="${th.cor2}" stroke-width="2" class="anim-float-rev"/>
      <polygon points="202,57 213,68 202,79 191,68" fill="${th.cor2}" stroke="#fffbeb" stroke-width="1.5" class="anim-pulse-delay"/>
      <circle cx="252" cy="46" r="5" fill="${th.cor}"/>
      <circle cx="252" cy="90" r="5" fill="${th.cor2}"/>`,

    // Book 8: Interlocking Feedback Loop (+ reinforcing / - balancing) economy rings
    sellers: `
      <g transform="translate(114,68)">
        <circle r="30" fill="none" stroke="${th.cor}" stroke-width="2.4" stroke-dasharray="18 7" class="anim-spin-slow"/>
        <circle r="15" fill="${th.bg2}" stroke="${th.cor}" stroke-width="1.4"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-family="var(--mono)" font-weight="700" fill="${th.cor}">+</text>
      </g>
      <g transform="translate(194,68)">
        <circle r="30" fill="none" stroke="${th.cor2}" stroke-width="2.4" stroke-dasharray="14 8" class="anim-spin-rev"/>
        <circle r="15" fill="${th.bg2}" stroke="${th.cor2}" stroke-width="1.4"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" font-family="var(--mono)" font-weight="700" fill="${th.cor2}">-</text>
      </g>
      <circle cx="154" cy="46" r="4.5" fill="#fef08a" class="anim-pulse"/>
      <circle cx="154" cy="90" r="4.5" fill="${th.cor}" class="anim-pulse-delay"/>`,

    // Book 9: Game Feel parabolic jump arc + spring character + timing ticks
    swink: `
      <line x1="50" y1="104" x2="258" y2="104" stroke="${th.cor2}" stroke-opacity=".55" stroke-width="2"/>
      <path d="M62 104 Q146 14 234 104" fill="none" stroke="${th.cor}" stroke-width="2.4" stroke-dasharray="6 4" class="anim-flow"/>
      <circle cx="62" cy="104" r="4" fill="${th.cor2}"/>
      <circle cx="104" cy="64" r="3" fill="${th.cor}" opacity=".7"/>
      <circle cx="192" cy="64" r="3" fill="${th.cor}" opacity=".7"/>
      <circle cx="234" cy="104" r="4" fill="${th.cor2}"/>
      <g transform="translate(148,46)"><g class="anim-bounce-arc">
        <rect x="-11" y="-11" width="22" height="22" rx="6" fill="${th.cor}" stroke="#fff7ed" stroke-width="1.8"/>
        <circle cx="-3.5" cy="-2" r="2" fill="#1c1917"/><circle cx="3.5" cy="-2" r="2" fill="#1c1917"/>
      </g></g>
      <rect x="60" y="24" width="46" height="16" rx="4" fill="${th.bg2}" stroke="${th.cor2}" stroke-width="1.2"/>
      <text x="83" y="35" text-anchor="middle" font-size="8" font-family="var(--mono)" font-weight="700" fill="${th.cor2}">16.6ms</text>`,

    // Skills Hub: Crystalline AI Agent core receiving 7 orbiting book satellites
    skills: `
      <g transform="translate(154,68)">
        <circle r="44" fill="none" stroke="${th.cor}" stroke-opacity=".28" stroke-width="1.3" stroke-dasharray="4 5" class="anim-spin-slow"/>
        <circle r="27" fill="none" stroke="${th.cor2}" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="9 5" class="anim-spin-rev"/>
        <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill="${th.cor}" fill-opacity=".28" stroke="${th.cor}" stroke-width="2" class="anim-pulse"/>
        <text x="0" y="4" text-anchor="middle" font-size="9" font-family="var(--mono)" font-weight="700" fill="#f0f9ff">61</text>
        <circle cx="44" cy="0" r="4" fill="${th.cor}"/>
        <circle cx="-44" cy="0" r="4" fill="${th.cor2}"/>
        <circle cx="22" cy="-38" r="3.5" fill="#fbbf24"/>
        <circle cx="-22" cy="-38" r="3.5" fill="#a78bfa"/>
        <circle cx="22" cy="38" r="3.5" fill="#f472b6"/>
        <circle cx="-22" cy="38" r="3.5" fill="#34d399"/>
      </g>`,
  };

  const badge = th.sigla;
  const sub = {
    padroes: t('PATTERNS · 20 CH', 'PADROES · 20 CAPS'),
    engine: t('ENGINE · 16 CH', 'ENGINE · 16 CAPS'),
    'ux-ui': t('UX / UI · 11 CH', 'UX / UI · 11 CAPS'),
    teoria: t('THEORY · 6 CH', 'TEORIA · 6 CAPS'),
    narrativa: t('TOOLBOX · 9 CH', 'TOOLBOX · 9 CAPS'),
    escrita: t('WRITING · 18 CH', 'ESCRITA · 18 CAPS'),
    storytelling: t('STORY · 14 CH', 'STORY · 14 CAPS'),
    sellers: t('SYSTEMS · 12 SIMS', 'SISTEMAS · 12 SIMS'),
    swink: t('FEEL · 19 SIMS', 'FEEL · 19 SIMS'),
    skills: t('AGENTSKILLS · 61', 'AGENTSKILLS · 61'),
  }[id] || badge;

  return `<div class="${cls}" style="--capa-cor:${th.cor};--capa-cor2:${th.cor2};--capa-bg:${th.bg}" aria-hidden="true">
    <svg viewBox="0 0 280 138" width="280" height="138" focusable="false">
      <rect x="0" y="0" width="280" height="138" rx="10" fill="${th.bg}"/>
      <rect x="0" y="0" width="22" height="138" rx="4" fill="#000" fill-opacity=".28"/>
      <line x1="22" y1="0" x2="22" y2="138" stroke="#fff" stroke-opacity=".14" stroke-width="1"/>
      <line x1="26" y1="0" x2="26" y2="138" stroke="#000" stroke-opacity=".22" stroke-width="1"/>
      <circle cx="256" cy="18" r="52" fill="${th.cor}" fill-opacity=".08"/>
      <circle cx="48" cy="126" r="42" fill="${th.cor2}" fill-opacity=".07"/>
      <g opacity=".22" fill="#fff">
        <circle cx="44" cy="22" r="1"/><circle cx="64" cy="22" r="1"/><circle cx="84" cy="22" r="1"/>
        <circle cx="220" cy="120" r="1"/><circle cx="240" cy="120" r="1"/><circle cx="260" cy="120" r="1"/>
      </g>
      ${arte[id] || arte.padroes}
      <rect x="34" y="10" width="84" height="16" rx="4" fill="#000" fill-opacity=".38" stroke="${th.cor}" stroke-opacity=".45" stroke-width=".9"/>
      <text x="41" y="21" font-size="7.5" font-family="var(--mono)" font-weight="700" fill="${th.cor}">${esc(sub)}</text>
    </svg>
    <span class="capa-brilho"></span>
  </div>`;
}

// 2. Playful animated illustrated chapter vignette + live structural mini-bars for EVERY chapter (75 chapters!)
function cenaCapitulo(bookId, chId) {
  const th = TEMA_LIVRO[bookId] || TEMA_LIVRO.padroes;
  const c1 = th.cor, c2 = th.cor2;
  const k = `${bookId}:${chId}`;

  // Choose an expressive animated miniature scene matching the chapter topic
  if (/cache|data-locality|memoria|aloc|object-pool|flyweight/.test(k)) {
    return `<g>
      <rect x="8" y="14" width="12" height="24" rx="3" fill="${c1}" class="anim-bar-1"/>
      <rect x="23" y="14" width="12" height="24" rx="3" fill="${c1}" opacity=".8" class="anim-bar-2"/>
      <rect x="38" y="14" width="12" height="24" rx="3" fill="${c1}" opacity=".6" class="anim-bar-3"/>
      <rect x="53" y="14" width="12" height="24" rx="3" fill="${c2}" class="anim-pulse"/>
      <path d="M8 46 H65" stroke="${c1}" stroke-width="2" stroke-dasharray="5 3" class="anim-flow"/>
    </g>`;
  }
  if (/spatial|culling|colisao|mundo|streaming|chunks/.test(k)) {
    return `<g>
      <rect x="10" y="10" width="52" height="36" rx="4" fill="none" stroke="${c1}" stroke-width="1.5"/>
      <line x1="36" y1="10" x2="36" y2="46" stroke="${c1}" stroke-opacity=".5"/>
      <line x1="10" y1="28" x2="62" y2="28" stroke="${c1}" stroke-opacity=".5"/>
      <rect x="38" y="12" width="22" height="14" rx="2" fill="${c1}" fill-opacity=".35" class="anim-pulse"/>
      <circle cx="49" cy="19" r="3" fill="${c2}"/>
      <circle cx="22" cy="37" r="2.5" fill="${c1}" opacity=".55"/>
    </g>`;
  }
  if (/loop|double-buffer|update|multiprocess|perfil|profiling/.test(k)) {
    return `<g>
      <circle cx="36" cy="28" r="18" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="16 6" class="anim-spin-slow"/>
      <path d="M22 28 H30 L34 19 L38 35 L42 25 L46 28 H50" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }
  if (/render|pbr|sombra|animacao|matematica/.test(k)) {
    return `<g>
      <polygon points="36,8 58,44 14,44" fill="${c1}" fill-opacity=".22" stroke="${c1}" stroke-width="1.8" class="anim-float-slow"/>
      <line x1="8" y1="28" x2="26" y2="28" stroke="#f8fafc" stroke-width="1.8"/>
      <line x1="46" y1="24" x2="64" y2="16" stroke="${c2}" stroke-width="1.8" class="anim-pulse"/>
      <line x1="46" y1="28" x2="64" y2="28" stroke="${c1}" stroke-width="1.8"/>
      <line x1="46" y1="32" x2="64" y2="40" stroke="#34d399" stroke-width="1.8"/>
    </g>`;
  }
  if (/audio|hid|entrada|observer|event|command|state/.test(k)) {
    return `<g>
      <circle cx="22" cy="28" r="6" fill="${c2}" class="anim-pulse"/>
      <path d="M33 18 A14 14 0 0 1 33 38" fill="none" stroke="${c1}" stroke-width="2" stroke-linecap="round" class="anim-pulse"/>
      <path d="M42 12 A22 22 0 0 1 42 44" fill="none" stroke="${c1}" stroke-opacity=".7" stroke-width="2" stroke-linecap="round" class="anim-pulse-delay"/>
      <path d="M51 8 A28 28 0 0 1 51 48" fill="none" stroke="${c1}" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }
  if (bookId === 'ux-ui') {
    return `<g>
      <rect x="10" y="10" width="52" height="36" rx="6" fill="none" stroke="${c1}" stroke-width="1.7"/>
      <circle cx="36" cy="28" r="10" fill="none" stroke="${c2}" stroke-width="1.7" stroke-dasharray="6 4" class="anim-spin-slow"/>
      <circle cx="36" cy="28" r="3" fill="${c1}" class="anim-pulse"/>
      <rect x="15" y="15" width="12" height="4" rx="2" fill="${c1}"/>
    </g>`;
  }
  if (bookId === 'teoria') {
    return `<g>
      <polygon points="36,8 54,18 54,38 36,48 18,38 18,18" fill="${c1}" fill-opacity=".18" stroke="${c1}" stroke-width="1.8" class="anim-float-slow"/>
      <polygon points="36,18 45,28 36,38 27,28" fill="${c2}" class="anim-pulse"/>
    </g>`;
  }
  if (bookId === 'narrativa') {
    return `<g>
      <line x1="10" y1="26" x2="62" y2="26" stroke="${c1}" stroke-width="1.5" stroke-dasharray="4 3" class="anim-flow"/>
      <polygon points="36,10 48,26 24,26" fill="${c1}" fill-opacity=".45" stroke="${c1}" stroke-width="1.6" class="anim-float-slow"/>
      <polygon points="24,26 48,26 55,46 17,46" fill="${c2}" fill-opacity=".22" stroke="${c2}" stroke-width="1.4"/>
    </g>`;
  }
  if (bookId === 'escrita') {
    return `<g>
      <rect x="12" y="22" width="12" height="24" rx="1.5" fill="${c1}" fill-opacity=".28" stroke="${c1}" stroke-width="1.4"/>
      <rect x="28" y="12" width="16" height="34" rx="1.5" fill="${c1}" fill-opacity=".35" stroke="${c1}" stroke-width="1.5"/>
      <rect x="48" y="20" width="12" height="26" rx="1.5" fill="${c1}" fill-opacity=".25" stroke="${c1}" stroke-width="1.4"/>
      <rect x="33" y="18" width="5" height="5" rx="1" fill="${c2}" class="anim-pulse"/>
      <path d="M10 46 Q36 32 62 40" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3" class="anim-flow"/>
    </g>`;
  }
  if (bookId === 'storytelling') {
    return `<g>
      <path d="M10 28 C22 28 24 14 36 14 C48 14 50 28 62 28" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="5 3" class="anim-flow"/>
      <path d="M10 28 C22 28 24 42 36 42 C48 42 50 28 62 28" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="5 3" class="anim-flow"/>
      <circle cx="12" cy="28" r="3.5" fill="${c1}"/>
      <circle cx="36" cy="14" r="3.5" fill="${c1}" class="anim-pulse"/>
      <circle cx="36" cy="42" r="3.5" fill="${c2}" class="anim-pulse-delay"/>
      <circle cx="60" cy="28" r="4" fill="#fbbf24"/>
    </g>`;
  }
  // Default engineering blueprint node emblem
  return `<g>
    <rect x="12" y="12" width="20" height="14" rx="3" fill="${c1}" fill-opacity=".28" stroke="${c1}" stroke-width="1.5"/>
    <rect x="40" y="30" width="20" height="14" rx="3" fill="${c2}" fill-opacity=".28" stroke="${c2}" stroke-width="1.5" class="anim-pulse"/>
    <path d="M32 19 H50 V30" fill="none" stroke="${c1}" stroke-width="1.7" stroke-dasharray="4 3" class="anim-flow"/>
  </g>`;
}

export function emblemaCapitulo(bookId, ch, pt = false, skillsCount = 0) {
  const t = (en, br) => (pt ? br : en);
  const th = TEMA_LIVRO[bookId] || TEMA_LIVRO.padroes;
  const nSec = ch.secoes?.length || ch.comoFunciona?.length || 3;
  const nDec = ch.decisoes?.length || 2;
  const nLinks = (ch.fichas?.length || 0) + (ch.termos?.length || 0) + (ch.padroes?.length || 0) + (ch.engine?.length || 0);
  const pct = (val, max) => Math.min(100, Math.max(18, Math.round((val / max) * 100)));

  return `<div class="cap-cena" style="--capa-cor:${th.cor};--capa-cor2:${th.cor2};--capa-bg:${th.bg}">
    <div class="cap-cena-art" aria-hidden="true">
      <svg viewBox="0 0 72 56" width="72" height="56" focusable="false">
        <rect x="0" y="0" width="72" height="56" rx="9" fill="${th.bg}"/>
        ${cenaCapitulo(bookId, ch.id)}
      </svg>
    </div>
    <div class="cap-cena-info">
      <div class="cap-cena-topo">
        <span class="cap-cena-sigla">${th.sigla} · ${t('Ch.', 'Cap.')} ${ch.num}</span>
        <span class="cap-cena-foco">${esc(ch.foco)}</span>
      </div>
      <div class="cap-medidores" aria-label="${t('Chapter study depth breakdown', 'Resumo de profundidade do capitulo')}">
        <div class="cap-med"><span>${t('Concepts', 'Conceitos')} <b>${nSec}</b></span><i><em style="--w:${pct(nSec, 7)}%"></em></i></div>
        <div class="cap-med"><span>${t('Decisions', 'Decisoes')} <b>${nDec}</b></span><i><em style="--w:${pct(nDec, 6)}%"></em></i></div>
        <div class="cap-med"><span>${t('Cross-links', 'Conexoes')} <b>${nLinks}</b></span><i><em style="--w:${pct(nLinks, 10)}%"></em></i></div>
        ${skillsCount ? `<div class="cap-med destaque"><span>${t('AI Skills', 'Skills IA')} <b>${skillsCount}</b></span><i><em style="--w:${pct(skillsCount * 2, 4)}%"></em></i></div>` : ''}
      </div>
    </div>
  </div>`;
}

// 3. Animated illustrated craft-pillar distribution chart for the /livros hub
export function graficoBibliotecaLivros(pt = false) {
  const t = (en, br) => (pt ? br : en);
  const barras = [
    { rotulo: t('Engine & Code (2 books)', 'Engine e Codigo (2 livros)'), val: 36, sub: t('36 chapters · 44 Agent Skills · 13 matrices', '36 capitulos · 44 Agent Skills · 13 tabelas'), w: 320, cor: '#60a5fa' },
    { rotulo: t('Design & Feel (3 books)', 'Design e Feel (3 livros)'), val: 37, sub: t('6 theory ch. + 31 playable sims · 3 skills', '6 caps. teoria + 31 sims jogaveis · 3 skills'), w: 330, cor: '#fbbf24' },
    { rotulo: t('Narrative & Story (3 books)', 'Narrativa e Historia (3 livros)'), val: 25, sub: t('25 modules (41 source ch.) · 9 Agent Skills', '25 modulos (41 caps. fonte) · 9 Agent Skills'), w: 230, cor: '#a78bfa' },
    { rotulo: t('UX, UI & Access. (1 book)', 'UX, UI e Acessib. (1 livro)'), val: 8, sub: t('8 modules (11 source ch.) · 4 Agent Skills', '8 modulos (11 caps. fonte) · 4 Agent Skills'), w: 120, cor: '#34d399' },
  ];

  return `<figure class="grafico-hub" aria-label="${t('Illustrated distribution chart of all 9 books across 4 game development craft pillars', 'Grafico ilustrado da distribuicao dos 9 livros pelos 4 pilares de desenvolvimento de jogos')}">
    <svg viewBox="0 0 680 202" role="img" aria-label="${t('9 books across 4 craft pillars bar chart', 'Grafico de barras dos 9 livros em 4 pilares')}">
      <text x="16" y="22" font-size="11" font-family="var(--mono)" font-weight="600" fill="var(--link)">${t('LIBRARY COVERAGE BY CRAFT PILLAR · 9 BOOKS · 106 CHAPTERS & SIMS · 60 AI SKILLS', 'COBERTURA DA BIBLIOTECA POR PILAR · 9 LIVROS · 106 CAPITULOS E SIMS · 60 SKILLS IA')}</text>
      ${barras.map((b, i) => {
        const y = 38 + i * 39;
        return `<g class="svg-bar-row" style="--d:${i * 75}ms">
          <text x="16" y="${y + 14}" font-size="12" font-weight="600" fill="var(--foreground)">${esc(b.rotulo)}</text>
          <rect x="218" y="${y + 1}" width="340" height="16" rx="5" fill="var(--secondary)" stroke="var(--border)"/>
          <rect x="218" y="${y + 1}" width="${b.w}" height="16" rx="5" fill="${b.cor}" fill-opacity=".85" class="svg-bar-fill"/>
          <circle cx="${218 + b.w - 6}" cy="${y + 9}" r="3" fill="#fff" opacity=".9"/>
          <text x="568" y="${y + 14}" font-size="12" font-family="var(--mono)" font-weight="700" fill="${b.cor}">${b.val} ${t('ch.', 'caps.')}</text>
          <text x="218" y="${y + 30}" font-size="10.5" font-family="var(--mono)" fill="var(--muted-foreground)">${esc(b.sub)}</text>
        </g>`;
      }).join('')}
    </svg>
  </figure>`;
}

// 4. Crisp 1.75px-stroke inline icons for explanation callout cards (When to use, Avoid, Cost, Verify)
export const iconeExplicacao = tipo => {
  const paths = {
    usar: 'M20 6L9 17l-5-5',
    evitar: 'M12 9v4m0 4h.01M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
    custo: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
    verificar: 'M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    diagrama: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  };
  return `<svg class="ex-ic ex-${tipo}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[tipo] || paths.usar}"/></svg>`;
};
