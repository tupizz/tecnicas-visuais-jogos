import { SKILLS_PROPRIAS } from './skills-proprias.js';
import {
  l,lang,termos,outroTermo,cenas,TECNICAS,CATEGORIAS,PESOS,outraFicha,outrosUsos,
  LIVRO_PADROES,PADROES,LIVRO_ENGINE,ENGINE,
  LIVRO_UX,CAPS_UX,LIVRO_TEORIA,CAPS_TEORIA,LIVRO_NARRATIVA,CAPS_NARRATIVA,LIVRO_ESCRITA,CAPS_ESCRITA,LIVRO_STORYTELLING,CAPS_STORYTELLING
} from './textos.js';
import { capaLivro } from './livros-capas.js';
import {praticas} from './design/praticas.js';
import {cap,leitura,livros} from './design/leitura.js';
import {rota} from './design/rotas.js';
import {estudo,rotulos} from './design/capitulos.js';
import {busca,miniatura} from './paginas.js';

import {icon,arte} from './navegacao.js';
const sims=[
  ['atraso',l('Braking simulator','Simulador de frenagem'),l('Compare stopping distances after you release the button.','Compare a distância de parada depois de soltar o botão.')],
  ['economia',l('Economy simulator','Simulador de economia'),l('Change production and see when buying machines pays off.','Mude a produção e veja quando vale a pena comprar máquinas.')],
  ['sorte',l('Reward simulator','Simulador de recompensas'),l('Compare random drops with a prize every four tries.','Compare sorteios com um prêmio a cada quatro tentativas.')]
];
const destaques=[
  ['atraso','design/atraso#ensaio',l('My character slides to a stop','O personagem demora a parar'),l('Adjust braking and input delay.','Ajuste a frenagem e o atraso do comando.')],
  ['economia','design/economia#ensaio',l('Money keeps piling up','O dinheiro nunca acaba'),l('See what happens when you reinvest.','Veja o que muda ao reinvestir.')],
  ['controle','design/controle#salto',l('I keep missing the platform','O salto não alcança a plataforma'),l('Compare a tap with a longer press.','Compare um toque curto com um longo.')],
  ['sombra','#q='+l('jagged+shadows','sombra+serrilhada'),l('Shadows look jagged','A sombra está serrilhada'),l('Compare shadow filters.','Compare os filtros de sombra.')],
  ['sorte','design/sorte#ensaio',l('Rewards take too long','O prêmio demora a sair'),l('Measure the odds of a losing streak.','Meça a chance de perder várias vezes seguidas.')],
  ['vento','#q='+l('stuttering+forest','floresta+travando'),l('The game stutters in the forest','O jogo trava na floresta'),l('Draw more trees in fewer calls.','Desenhe mais árvores com menos chamadas.')],
  ['hitches','skills/object-pool-zero-alloc',l('Mobile hitches & GC pauses','Travamentos e pausas de GC no celular'),l('Zero-alloc loops, SoA cache lines & Object Pools.','Loops sem alocação, SoA em cache e Object Pools.')],
  ['vram','orcamento',l('Frame time or VRAM over budget','Quadro ou VRAM acima do orçamento'),l('Calculate 16.6 ms waterfall, ASTC vs RGBA8 & diagnose.','Calcule 16,6 ms, ASTC vs RGBA8 e diagnostique o jogo.')]
];
export const bancadaAtalhos=`<section class="bancada-atalhos" aria-label="${l('Core game-dev tools','Ferramentas principais')}">
  <a class="atalho-ferramenta destaque" href="/orcamento">
    <span class="atalho-ic">${icon('budget')}</span>
    <div><strong>${l('Frame Budget & Triage','Orçamento e Diagnóstico')}</strong><span>${l('16.6 ms waterfall, mobile VRAM & guided fix stack','Cascata 16,6 ms, VRAM mobile e diagnóstico guiado')}</span></div>
  </a>
  <a class="atalho-ferramenta destaque" href="/skills">
    <span class="atalho-ic">${icon('skills')}</span>
    <div><strong>${l('61 Agent Skills','61 Agent Skills')}</strong><span>${l('Build a 1-command SKILL.md pack from books and a real character','Monte um pacote SKILL.md em 1 comando, com livros e um personagem real')}</span></div>
  </a>
  <a class="atalho-ferramenta" href="/#laboratorio">
    <span class="atalho-ic">${icon('lab')}</span>
    <div><strong>${l('65 Interactive Labs','65 Labs Interativos')}</strong><span>${l('Live sliders for shaders, physics, braking & economy','Controles ao vivo para shaders, física, freio e economia')}</span></div>
  </a>
  <a class="atalho-ferramenta" href="/prompts">
    <span class="atalho-ic">${icon('prompts')}</span>
    <div><strong>${l('AI Prompt Builder','Editor de Prompts')}</strong><span>${l('Engine-specific specs for Three.js, Unity, Godot, Unreal','Pedidos por motor para Three.js, Unity, Godot e Unreal')}</span></div>
  </a>
</section>`;
export const categoriasBarra=`<div class="cat-pilulas" role="group" aria-label="${l('Filter visual techniques by area','Filtrar técnicas visuais por área')}">
  <button type="button" data-cat="" aria-pressed="true">${l('All','Todas')} <span>${TECNICAS.length}</span></button>
  ${Object.entries(CATEGORIAS).map(([k,nome])=>`<button type="button" data-cat="${k}" aria-pressed="false">${nome} <span>${TECNICAS.filter(t=>t[1]===k).length}</span></button>`).join('')}
</div>`;
export const problemas=`<section class="problemas"><h2>${l('What’s going wrong?','O que está dando errado?')}</h2><div class="dupla">
  ${destaques.map(([id,url,nome,acao])=>`<a href="/${url}">${['sombra','vento'].includes(id)?`<img class="arte" width="80" height="56" src="/thumb/${id}-com.webp" alt="">`:arte(id)}<span><strong>${nome}</strong>${acao}</span>${icon('next')}</a>`).join('')}
</div></section>`;
const isPtHome = lang === 'pt-BR';
export const livrosEngenharia=`<section class="livros-home" aria-label="${l('9 classic game dev books & 61 AI Agent Skills','9 livros clássicos de jogos e 61 Agent Skills')}">
  <div class="livros-topo"><h2>${l('9 classic books & 61 AI Agent Skills','9 livros clássicos e 61 Agent Skills')}</h2><a href="/livros">${l('All 9 books & 9 tracks →','Todos os 9 livros e 9 trilhas →')}</a></div>
  <div class="livros-grade livros-grade-3">
    <a class="livro-cartao com-capa" href="/livros/padroes">
      ${capaLivro('padroes', isPtHome)}
      <span class="livro-tag">${l('20 chapters · 19 patterns','20 capítulos · 19 padrões')}</span>
      <strong>${LIVRO_PADROES.titulo}</strong>
      <span class="mu">${LIVRO_PADROES.autor} · ${l('Flyweight, Double Buffer, Game Loop, Data Locality, Dirty Flag, Object Pool, Spatial Partition and more.','Flyweight, Double Buffer, Game Loop, Data Locality, Dirty Flag, Object Pool, Spatial Partition e mais.')}</span>
    </a>
    <a class="livro-cartao com-capa" href="/livros/engine">
      ${capaLivro('engine', isPtHome)}
      <span class="livro-tag">${l('16 chapters · 5 parts','16 capítulos · 5 partes')}</span>
      <strong>${LIVRO_ENGINE.titulo} (${l('2nd ed.','2ª ed.')})</strong>
      <span class="mu">${LIVRO_ENGINE.autor} · ${l('Memory allocators, CPU caches, streaming, Job Systems, Rendering Pipeline, collision, audio & World Chunks.','Alocadores de memória, cache de CPU, streaming, Job Systems, Rendering Pipeline, colisão, áudio e World Chunks.')}</span>
    </a>
    <a class="livro-cartao com-capa" href="/skills">
      ${capaLivro('skills', isPtHome)}
      <span class="livro-tag">${l('61 skills · agentskills.io','61 skills · agentskills.io')}</span>
      <strong>${l('Agent Skills & llms.txt','Agent Skills e llms.txt')}</strong>
      <span class="mu">${l('Downloadable SKILL.md packs covering engine, patterns, UX/UI, design theory & interactive narrative — with 62 SVGs.','Pacotes SKILL.md de engine, padrões, UX/UI, teoria de design e narrativa interativa — com 62 diagramas SVG.')}</span>
    </a>
  </div>
  <div class="livros-atalhos" aria-label="${l('UX, Game Design & Narrative books','Livros de UX, Game Design e Narrativa')}">
    <a class="chip" href="/livros/ux-ui">${l('UX/UI Pocket Mentor (Brewer · 8 mod.)','UX/UI Pocket Mentor (Brewer · 8 mód.)')}</a>
    <a class="chip" href="/livros/teoria">${l('Game Design Theory (Burgun · 6 ch.)','Game Design Theory (Burgun · 6 caps.)')}</a>
    <a class="chip" href="/livros/narrativa">${l('Narrative Toolbox (Heussner · 9 ch.)','Narrative Toolbox (Heussner · 9 caps.)')}</a>
    <a class="chip" href="/livros/escrita">${l('Game Writing 2nd Ed. (Bateman · 9 mod.)','Game Writing 2ª Ed. (Bateman · 9 mód.)')}</a>
    <a class="chip" href="/livros/storytelling">${l('Interactive Storytelling (Glassner · 7 mod.)','Interactive Storytelling (Glassner · 7 mód.)')}</a>
    <a class="chip" href="/design#sellers">${l('Advanced Game Design (Sellers · 12 ch.)','Advanced Game Design (Sellers · 12 caps.)')}</a>
    <a class="chip" href="/design#swink">${l('Game Feel (Swink · 19 ch.)','Game Feel (Swink · 19 caps.)')}</a>
  </div>
</section>`;

const escapar=s=>s.replace(/<[^>]+>/g,'').replaceAll('"','&quot;');
function linha(tipo,id,caminho,imagem,titulo,texto,fonte,chaves='',dados='',links=''){
  return `<article hidden id="hit-${id}" data-kind="${tipo}" data-chaves="${escapar(chaves)}" ${dados}>
    <a href="/${caminho}"${id==='matsynth'?' class="guia-mat"':''}>${imagem}<div><h3>${titulo}</h3><p>${texto}</p>${fonte?`<small>${fonte}</small>`:''}</div>${icon('next')}</a>${links}</article>`;
}
const demos=sims.map(([id,titulo,texto])=>linha('lab',id,'design/'+id+'#ensaio',arte(id),titulo,texto,
  l('Lab','Laboratório'),rota(id).chaves+' '+rota(id).nome)).join('')+
  linha('lab','matsynth','matsynth',icon('visual'),'Matsynth',l('Move the light across six procedural materials.','Mova a luz sobre seis materiais procedurais.'),l('Lab','Laboratório'),'mat synth materials materiais')+
  linha('guide','personagem-3d','personagem-3d',`<img width="80" height="56" loading="lazy" alt="" src="/guarda/miniatura.webp">`,l('Make an animated 3D character','Crie um personagem 3D animado'),l('From one sentence to eleven animations, with a guard to turn in 3D.','De uma frase a onze animações, com um guarda para girar em 3D.'),l('Guide and skill','Guia e skill'),SKILLS_PROPRIAS[0].search);
const exercicios=praticas.map(p=>{
  const refs=leitura(p).filter(c=>c.alvo===p.id);
  return linha('practice',p.id,'design/'+p.rota+'#'+p.id,p.id==='salto'?arte('controle'):icon('books'),p.nome,refs[0].pergunta,
    '',[p.ideia,rota(p.rota).chaves,...refs.flatMap(c=>[c.livro.nome,c.livro.autor,c.nome,c.pergunta,estudo(c).termos,estudo(c).titulo])].join(' '),
    `data-caps="${refs.map(c=>c.id).join(' ')}"`,
    `<div class="aprofundar">${refs.map(c=>`<a id="ler-${c.id}" href="/design/${c.id}">${rotulos.abrir} ${cap(c)} →</a>`).join('')}</div>`);
}).join('');
const estudos=termos.map(t=>linha('term','term-'+t.id,'glossario#'+t.id,`<img class="amostra" width="240" height="120" loading="lazy" alt="" src="/thumb/lab/${t.id}.webp">`,t.pt,t.definicao,t.en,
  t.busca+' '+outroTermo(t.id).busca+' '+outroTermo(t.id).nome,
  `data-termo="${t.id}" data-ids="${t.fichas.join(' ')}"`)).join('');
const fontes=[
  ...livros.map(b=>linha('book',b.id,'design#'+b.id,icon('books'),b.nome,b.autor,
    b.capitulos.length+l(' chapters',' capítulos'))),
  linha('book','padroes','livros/padroes',icon('books'),LIVRO_PADROES.titulo,LIVRO_PADROES.autor,
    PADROES.length+l(' chapters',' capítulos'),
    [LIVRO_PADROES.autor,'gpp','patterns','padroes',...PADROES.flatMap(p=>[p.pt,p.en,p.busca])].join(' ')),
  linha('book','engine','livros/engine',icon('books'),LIVRO_ENGINE.titulo,LIVRO_ENGINE.autor,
    ENGINE.length+l(' chapters',' capítulos'),
    [LIVRO_ENGINE.autor,'gea','engine','architecture','arquitetura',...ENGINE.flatMap(e=>[e.pt,e.en,e.busca])].join(' ')),
  linha('book','ux-ui','livros/ux-ui',icon('books'),LIVRO_UX.titulo,LIVRO_UX.autor,
    CAPS_UX.length+l(' modules (11 chapters)',' módulos (11 capítulos)'),
    [LIVRO_UX.autor,'ux','ui','brewer','gestalt','hud','diegetic','wcag','accessibility','playtest',...CAPS_UX.flatMap(c=>[c.pt,c.en,c.busca])].join(' ')),
  linha('book','teoria','livros/teoria',icon('books'),LIVRO_TEORIA.titulo,LIVRO_TEORIA.autor,
    CAPS_TEORIA.length+l(' chapters',' capítulos'),
    [LIVRO_TEORIA.autor,'burgun','theory','teoria','elegance','elegancia','randomness','taxonomy',...CAPS_TEORIA.flatMap(c=>[c.pt,c.en,c.busca])].join(' ')),
  linha('book','narrativa','livros/narrativa',icon('books'),LIVRO_NARRATIVA.titulo,LIVRO_NARRATIVA.autor,
    CAPS_NARRATIVA.length+l(' chapters',' capítulos'),
    [LIVRO_NARRATIVA.autor,'heussner','finley','hepler','lemay','narrative','toolbox','bible','barks','cutscenes',...CAPS_NARRATIVA.flatMap(c=>[c.pt,c.en,c.busca])].join(' ')),
  linha('book','escrita','livros/escrita',icon('books'),LIVRO_ESCRITA.titulo,LIVRO_ESCRITA.autor,
    CAPS_ESCRITA.length+l(' modules (18 chapters)',' módulos (18 capítulos)'),
    [LIVRO_ESCRITA.autor,'bateman','writing','escrita','localization','vo','dialogue','cities','mask',...CAPS_ESCRITA.flatMap(c=>[c.pt,c.en,c.busca])].join(' ')),
  linha('book','storytelling','livros/storytelling',icon('books'),LIVRO_STORYTELLING.titulo,LIVRO_STORYTELLING.autor,
    CAPS_STORYTELLING.length+l(' modules (14 chapters)',' módulos (14 capítulos)'),
    [LIVRO_STORYTELLING.autor,'glassner','storytelling','fiction','branching','foldback','storylets',...CAPS_STORYTELLING.flatMap(c=>[c.pt,c.en,c.busca])].join(' ')),
].join('');
const exemplos=cenas.map(c=>linha('scene',c.id,'cenas/'+c.id,`<img src="/thumb/${c.capa}-com.webp" alt="" loading="lazy">`,c.nome,c.intro,
  c.etapas.length+l(' steps',' etapas'),c.autor+' '+(c.engine||''))).join('');
const visuais=TECNICAS.map(([id,cat,nome,en,use,evite,peso,jogos])=>`<article class="card c-${cat}" id="t-${id}" data-kind="visual" data-custo="${peso}" data-chaves="${escapar([busca(id),outrosUsos(id),evite,jogos,outraFicha(id)].join(' '))}">
  <a class="mais" href="/t/${id}"><div class="im">${miniatura(id,nome,true)}</div><div><h3>${nome}</h3><p>${use}</p><small>${en}</small></div></a>
  <span class="pe ${PESOS[peso][1]}">${PESOS[peso][0]}</span></article>`).join('');
export const resultados=`<div class="cards">${demos+exercicios+fontes+estudos+exemplos+visuais}</div>`;
