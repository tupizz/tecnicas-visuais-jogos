import {l} from './textos.js';
export const marca=l('Game Development Library','Biblioteca de Desenvolvimento de Jogos');
const caminhos={
  explore:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z',
  budget:'M4 19h16M7 16V9m5 7V5m5 11v-4',
  visual:'M3 5h18v14H3zM3 16l6-6 5 5 3-3 4 4M16 8h.01',
  design:'M5 7h14l3 11-2 1-4-4H8l-4 4-2-1zM7 10v4m-2-2h4m7-1h.01M18 13h.01',
  engineering:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  lab:'M9 3h6M10 3v6L4 19q-1 2 1 2h14q2 0 1-2L14 9V3M8 14h8',
  books:'M3 4q6-1 9 2 3-3 9-2v15q-6-1-9 2-3-3-9-2zM12 6v15',
  skills:'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8Z',
  character:'M12 3a4 4 0 0 1 4 4v3H8V7a4 4 0 0 1 4-4ZM9 7.5h6M5 21v-5a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v5M9 21v-5m6 5v-5',
  scenes:'M3 5h18v15H3zM3 10h18M10 5l-4 5M17 5l-4 5',
  glossary:'M4 4h16v16H4zM8 9h8M8 13h5',
  prompts:'M5 6l6 6-6 6m8 0h7',filter:'M3 7h10m4 0h4M3 17h4m4 0h10M13 4v6M7 14v6',
  search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6',
  menu:'M3 6h18M3 12h18M3 18h18',next:'M5 12h14m-6-6 6 6-6 6'
};
export const icon=id=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${caminhos[id]}"/></svg>`;
// Grouped workbench rail (Ref: OpenAI Docs 6e6c3457, Dub Docs 00923352, Reflag d26e085c, Cloudflare Refcat).
const grupos=[
  [l('Diagnose','Diagnosticar'),[
    ['explore','/',l('Explore','Explorar'),l('Game dev workbench','Bancada de jogos'),''],
    ['budget','/orcamento',l('Frame Budget','Orçamento'),'Frame Budget','16ms'],
  ]],
  [l('Visual & Labs','Visual e Labs'),[
    ['visual','/#visual',l('Visual techniques','Técnicas visuais'),l('Visual techniques','Técnicas visuais'),'59'],
    ['lab','/#laboratorio',l('Lab','Laboratório'),l('Lab','Laboratório'),'65'],
    ['scenes','/#cenas',l('Scenes','Cenas'),l('Scenes','Cenas'),'5'],
    ['glossary','/glossario',l('Glossary','Glossário'),l('Glossary','Glossário'),'61'],
  ]],
  [l('Books & Principles','Livros e Princípios'),[
    ['books','/livros',l('Books','Livros'),l('Books','Livros'),'9'],
    ['design','/design','Game Design','Game Design','31'],
    ['engineering','/#engenharia',l('Game engineering','Engenharia de jogos'),l('Game engineering','Engenharia de jogos'),'61'],
  ]],
  [l('AI & Agents','IA e Agentes'),[
    ['skills','/skills','Skills','Skills','61'],
    ['character','/personagem-3d',l('3D character','Personagem 3D'),l('3D character','Personagem 3D'),''],
    ['prompts','/prompts','Prompts','Prompts','24'],
  ]],
];
const ativoItem=(ativa,id,href)=>ativa===href||ativa.startsWith('/design/')&&id==='design'||ativa.startsWith('/livros')&&id==='books'||ativa.startsWith('/skills')&&id==='skills'||ativa==='/matsynth'&&id==='lab'||ativa==='/orcamento'&&id==='budget';
export const navegacao=ativa=>`<a href="/" class="marca-site"><svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
  <path fill="#93c5fd" d="M2 12 20 2l18 10-18 10z"/><path fill="#2563eb" d="M2 15l16.5 9v14L2 29Z"/>
  <path fill="#3b82f6" d="m38 15-16.5 9v14L38 29Z"/><path fill="#172554" d="m10 12 10-5 10 5-10 5Z"/></svg>
  <span>${marca}</span></a>
  <button type="button" aria-label="Menu" aria-controls="menu" aria-expanded="false">${icon('menu')}</button>
  <div id="menu">
    <button type="button" class="ir-rapido" data-paleta aria-label="${l('Quick jump across the library (Cmd+K)','Busca rápida na biblioteca (Cmd+K)')}">${icon('search')}<span>${l('Quick jump','Ir rápido')}</span><kbd aria-hidden="true">⌘K</kbd></button>
    ${grupos.map(([rotulo,itens])=>`<span class="nav-grupo">${rotulo}</span>${itens.map(([id,href,nome,titulo,qtd])=>
      `<a href="${href}" data-page="${id}" data-titulo="${titulo}"${ativoItem(ativa,id,href)?' aria-current="page"':''}>${icon(id)}<span class="nav-txt">${nome}</span>${qtd?`<span class="nav-cnt">${qtd}</span>`:''}</a>`).join('')}`).join('')}
  </div>`;

// Small diagrams drawn on a shared grid. A symbol is defined once, even for long result lists.
const desenhos={
  atraso:`<path fill="#2f675f" d="M0 47h80v9H0z"/><path d="M4 25h16M7 31h8M5 38h9" stroke="#73d6c5" stroke-width="2"/>
    <path d="M19 33l7-2 7-12h16l8 11 9 3v9H18z" fill="#70ecb3"/><path d="M31 30l5-8h11l6 8Z" fill="#154552"/>
    <path d="M59 34h7v4h-7z" fill="#fff3bc"/><g fill="#112833" stroke="#c4ffe4" stroke-width="3"><circle cx="29" cy="42" r="6"/><circle cx="55" cy="42" r="6"/></g>`,
  economia:`<g fill="#eea72f" stroke="#ffe2a0" stroke-width="2">${[0,1,2].map(i=>`<path d="M11 ${41-7*i}v-6h26v6c0 7-26 7-26 0Z"/>`).join('')}<ellipse cx="24" cy="21" rx="13" ry="5"/>
    <circle cx="49" cy="28" r="17" fill="#ffd474"/><circle cx="49" cy="28" r="12" stroke="#c27922"/></g><path d="m49 19 6 9-6 9-6-9Z" fill="#ad651c"/>`,
  controle:`<path fill="#7393b9" d="M0 43h23v13H0zM57 34h23v22H57z"/><path d="M0 42h23m34-8h23" stroke="#c3ebff" stroke-width="4"/>
    <path d="M13 35Q37-10 65 29" stroke="#adcafa" stroke-dasharray="3 4" stroke-width="2" fill="none"/>
    <path fill="#79fbc0" d="M31 10h15v6h4v9h-7v5h-5v-5h-8v4h-5v-9h6z"/><path d="M40 13h4v5h-4z" fill="#124d60"/>`,
  impacto:`<path fill="#ff8d64" d="M5 26l23-3-9-17 18 12L50 2l-2 19 25-6-17 15 13 15-22-5-7 14-7-16-19 10 9-14Z"/>
    <path fill="#fff0a3" d="M24 27l12-2 6-9 1 11 12 1-10 6-5 10-4-11Z"/>`,
  sorte:`<g transform="rotate(-17 40 28)"><rect x="20" y="10" width="40" height="40" rx="9" fill="#8368d6"/><rect x="20" y="6" width="40" height="38" rx="9" fill="#d3bfff"/>
    <g fill="#402b6d">${[[30,16],[50,16],[40,25],[30,34],[50,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g></g>`,
  teste:`<circle cx="40" cy="28" r="21" fill="#ffbeba"/><circle cx="40" cy="28" r="14" fill="#b94b56"/><circle cx="40" cy="28" r="7" fill="#ffe0d4"/><path d="m40 28 23-22m-8 6V4m3 10h9" stroke="#fff" fill="none" stroke-width="3"/>`,
  hitches:`<path d="M6 27h68" stroke="#60a5fa" stroke-dasharray="3 3" stroke-width="1.5" opacity=".55"/><rect x="10" y="31" width="7" height="17" rx="2" fill="#3b82f6"/><rect x="20" y="29" width="7" height="19" rx="2" fill="#60a5fa"/><rect x="30" y="33" width="7" height="15" rx="2" fill="#3b82f6"/><rect x="40" y="9" width="9" height="39" rx="2.5" fill="#f97316"/><rect x="52" y="30" width="7" height="18" rx="2" fill="#60a5fa"/><rect x="62" y="32" width="7" height="16" rx="2" fill="#3b82f6"/><circle cx="44.5" cy="9" r="3" fill="#fed7aa"/>`,
  vram:`<g fill="none" stroke-width="2"><rect x="11" y="13" width="38" height="30" rx="5" fill="#1e3a5f" stroke="#60a5fa"/><path d="M18 22h24M18 29h17M18 36h11" stroke="#bfdbfe" stroke-linecap="round"/><rect x="39" y="18" width="29" height="25" rx="5" fill="#2563eb" stroke="#dbeafe"/><path d="M46 27h15M46 34h10" stroke="#ffffff" stroke-linecap="round"/></g>`
};
export const simbolos=`<svg width="0" height="0" class="simbolos" aria-hidden="true">${Object.entries(desenhos).map(([id,d])=>`<symbol id="art-${id}" viewBox="0 0 80 56">${d}</symbol>`).join('')}</svg>`;
export const arte=id=>`<svg class="arte ${id}" width="80" height="56" aria-hidden="true"><use href="#art-${id}"/></svg>`;
