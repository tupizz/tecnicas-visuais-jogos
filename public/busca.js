const pt=document.documentElement.lang==='pt-BR', raiz=pt?'/pt':'';
const l=(en,br)=>pt?br:en;
const um=s=>document.querySelector(s);
const lista=s=>[...document.querySelectorAll(s)];
const campo=um('.busca'), area=um('#area'), custo=um('#custo'), objetivo=um('#objetivo');
const limpar=um('#limpar'), contador=um('#contador'), home=!!objetivo;
const tipo=um('#tipo');
const {listar}=home?{}:await import('./lab/indice.js');
const filtros=home?[tipo,objetivo,area,custo]:[area];
const normalizar=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,' ').trim();
const semPeso=new Set('a o as os um uma ao de da do das dos em no na nos nas por para com se que e ou como jogo meu minha quero esta fica adicionar implementar reduzir corrigir resolver otimizar mantendo the an of in on to for with my i is are and or it its when while how game want add fix reduce optimize keep keeping'.split(' '));
const sinonimos={
  sombras:'sombra',grama:'capim',raizes:'raiz',fixas:'fixa',presas:'fixa',
  chao:'piso',pisca:'piscando',piscam:'piscando',tremendo:'treme',cintilando:'cintila',
  travando:'trava',travamento:'trava',travamentos:'trava',engasga:'trava',lentidao:'lento',
  mata:'floresta',bosque:'floresta',arvores:'arvore',shaders:'shader',vertices:'vertice',fragmentos:'fragmento',
  chamadas:'chamada',calls:'call',mipmapping:'mipmaps',mipmap:'mipmaps',pular:'pulo',salto:'pulo',
  windy:'wind',flickers:'flicker',flickering:'flicker',shimmers:'shimmer',shimmering:'shimmer',ground:'floor',floors:'floor',
  stutters:'stutter',stuttering:'stutter',lag:'stutter',lags:'stutter',laggy:'stutter',freezes:'stutter',freezing:'stutter',
  forests:'forest',woods:'forest',trees:'tree',roots:'root',leaves:'leaf',rocks:'rock',clouds:'cloud',shadows:'shadow',
  reflections:'reflection',textures:'texture',particles:'particle',edges:'edge',objects:'object',blurry:'blur',blurred:'blur',
  jumps:'jump',jumping:'jump',bullets:'bullet',shots:'shot',shooting:'shot',walking:'walk'
};
function ajustar(t){
  return normalizar(t).split(' ').map(p=>Object.hasOwn(sinonimos,p)?sinonimos[p]:p).join(' ');
}
// Cada item pode ser achado pelo nome nas duas línguas.
function nota(termos,{titulo,outro,detalhe}){
  return Math.max(pontuar(termos,titulo,detalhe),pontuar(termos,outro,detalhe));
}
function pontuar(termos,titulo,detalhe) {
  if(!termos.length)return 1;
  const juntos=termos.join(' ');
  const palavras=titulo.split(' ');
  if(titulo===juntos)return 120;
  if((' '+titulo+' ').includes(' '+juntos+' '))return 95;
  // Siglas curtas não devem encontrar sílabas dentro de palavras como “imagem”.
  if(termos.length===1 && ['uv','gi','aa','ao','ms','cpu','gpu','lod','fps','ibl','taa'].includes(juntos)){
    return detalhe.split(' ').includes(juntos)?30:0;
  }
  if(termos.every(x=>palavras.some(p=>p.startsWith(x))))return 80;
  if(termos.every(x=>(titulo+' '+detalhe).includes(x)))return 30+termos.filter(x=>palavras.includes(x)).length;
  return 0;
}
const glossario=lista('.verbetes details').map(el=>({
  el,id:el.id,grupo:el.parentElement,titulo:ajustar(el.querySelector('summary').textContent),
  outro:ajustar(el.dataset.outro),detalhe:ajustar(el.dataset.chaves),
  contexto:ajustar(el.querySelector('.conceito').textContent)
}));
const acervo=lista('.cards>article').map(el=>({
  el,id:el.id.replace(/^(t|hit)-/,''),kind:el.dataset.kind,
  titulo:ajustar(el.querySelector('h3').textContent),outro:ajustar(el.querySelector('small')?.textContent||''),
  autor:ajustar(el.querySelector('p')?.textContent||''),
  detalhe:ajustar(el.textContent+' '+el.dataset.chaves),caps:el.dataset.caps?.split(' ')||[]
}));
const exemplos=[
  ['matsynth',l('Matsynth materials','Materiais do Matsynth'),['matsynth','mat','synth','material','materiais','piso','casca','materials','floor','bark'],['pbr','normal','parallax','deslocamento','veios','ruido','desgaste','splat'],['pbr','normal','aspereza','mascara','semente','uv','mipmaps']],
  ['vento',l('Add wind to the grass','Adicionar vento ao capim'),['vento','capim','raiz','fixa','rajada','balanca'],['vento','raiz','variacao'],['deformacao','vertices','mascara']],
  ['piso',l('Fix a flickering floor','Corrigir piso piscando'),['piso','piscando','andar','treme','cintila','z','fighting','zfighting'],['aa','decal','parallax'],['z-fighting','aliasing','mipmaps']],
  ['pulo',l('Add a jump','Adicionar salto'),['pulo','pula','personagem','toque','altura','borda'],['deslocamento','quaternion'],['passo','colisao','loop']],
  ['tiros',l('Add impact marks','Adicionar marcas de impacto'),['tiros','disparos','impacto','marcas','parede'],['decal','particulas'],['raio','pool']],
  ['floresta',l('Optimize a dense forest','Otimizar floresta densa'),['floresta','trava','densa','lento','pesada','arvore','fps'],['instancia','lod','culling','recorte','dispersao'],['perfil','instancing','lod']]
];
// As mesmas situações em inglês. As duas primeiras palavras identificam cada uma.
for(const [id,...palavras] of [
  ['vento','wind','grass','root','fixed','gust','sway'],
  ['piso','floor','flicker','walk','shimmer','shake','z','fighting'],
  ['pulo','jump','leap','character','touch','height','edge'],
  ['tiros','bullet','shot','impact','mark','marks','wall'],
  ['floresta','forest','stutter','dense','slow','heavy','tree','fps']
]){
  const [,nome,,prioridade,destaques]=exemplos.find(e=>e[0]===id);
  exemplos.push([id,nome,palavras,prioridade,destaques]);
}
function exibir(hits,elementos,painel){
  const visiveis=new Set(hits.map(h=>h.el));
  for(const {el} of elementos)el.hidden=!visiveis.has(el);
  if(painel)for(const [i,{el}] of hits.entries()){
    if(painel.children[i]!==el)painel.insertBefore(el,painel.children[i]);
  }
}
function pontos(termos,item,destaques){
  // “ao” também é uma preposição portuguesa. Só a sigla isolada pede oclusão.
  if(termos.length===1&&termos[0]==='ao')return ['ssao','gtao'].includes(item.id)?95:0;
  const indice=destaques?.indexOf(item.id)??-1;
  if(indice>=0)return 160-indice;
  const valor=nota(termos,item);
  if(valor||!item.contexto||termos.every(t=>t.length<=3))return valor;
  return termos.every(t=>item.contexto.split(' ').includes(t))?5:0;
}
function resultados(termos,inicio){
  const exemplo=exemplos.find(([,,palavras])=>termos.length &&
    termos.some(p=>palavras.slice(0,2).includes(p))&&termos.every(p=>palavras.includes(p)));
  const [,,,prioridade,destaques]=exemplo||[];
  if(home)return pesquisar(termos,prioridade,destaques,exemplo);
  const relevantes=glossario.map(t=>({...t,pontos:pontos(termos,t,destaques)}))
    .filter(t=>t.pontos&&(!area.value||area.value===t.el.dataset.area))
    .sort((a,b)=>b.pontos-a.pontos);
  const painel=um('#correspondencias');
  if(!termos.length&&painel.childElementCount){
    for(const t of glossario)t.grupo.append(t.el);
  }
  exibir(relevantes,glossario,termos.length?painel:null);
  for(const s of lista('.verbetes section'))s.hidden=!s.querySelector('details:not([hidden])');
  listar(relevantes,!!termos.length||!!area.value,inicio);
  return relevantes.length;
}

// Match complete word sets, so an unrelated sentence containing "money" is not a diagnosis.
const problemas=[
  ['economia','economy economia dinheiro moedas moeda gold coins money cash', 'infinito infinita infinitas infinitos demais sobra sobram cresce dispara nunca acaba sem fim unlimited infinite endless much too keeps piling up runs away never ends', ['ciclos','saldo']],
  ['atraso','stop stopping brake braking brakes delay lag parar para frear freio demora desliza derrapa atraso',
    'slow takes too long character player car avatar movement control controls input respond slippery slides sliding keeps moving after release button buttonup late won t doesn personagem jogador carro muito demorar lento solto soltar botao continua andando comando responder resposta rapido demora pra parar', ['freio','previsao']],
  ['salto','pulo pula pouso jump landing','wrong off feels miss missing short high far floaty character player too keep platform reach can t erro errar erra alto baixo curto longe ruim personagem jogador plataforma nao alcanca flutua', ['margem']],
  ['t-sombra','sombra shadow','serrilhada serrilhadas serrilhado dente dentes serra quadrada tremida pixelada jagged pixelated blocky edge rough stair stepped look looks', ['t-pcss','term-pcf','term-pcss']],
  ['sorte','reward loot drops premio recompensa rng sorte','rare raro demora aparece never long wait too takes losing streak azar sequencia falhas', ['serie']],
  ['contato','impacto golpe pancada hit impact','fraco fraca sem peso parece weak feels feel no feedback', ['peso']]
].map(([id,principais,extras,mais])=>[id,principais.split(' '),extras.split(' '),mais]);
function diagnostico(termos){
  const caso=problemas.find(([,inicio,extra])=>termos.some(t=>inicio.includes(t))&&termos.every(t=>inicio.includes(t)||extra.includes(t)));
  return caso?[caso[0],...caso[3]]:[];
}
function pesquisar(termos,prioridade,destaques,exemplo){
  const ids=objetivo.selectedOptions[0].dataset.ids?.split(' ')||[];
  const visuais=objetivo.value||area.value||custo.value;
  const modo=visuais?'visual':tipo.value;
  const consulta=termos.join(' ');
  const chave=ajustar(campo.value).replace(/\b(chapter|ch|capitulo|cap)\b/g,'').replace(/\s+/g,' ').trim();
  const autor=chave.replace(/^game feel /,'swink ').replace(/^advanced game design /,'sellers ');
  const capitulo=autor.match(/^(?:steve |michael )?(swink|sellers) *(\d+)$/);
  const numero=/^\d+$/.test(chave)?chave:null;
  const coincide=id=>capitulo?id===capitulo.slice(1).join('-'):!numero||id.endsWith('-'+numero);
  const destaque=diagnostico(termos);
  const ordem=[];
  const conexoes=new Map();
  const peso=item=>{
    const {id,kind,el,caps}=item;
    if(capitulo||numero)return caps.some(coincide)?300:0;
    if(!termos.length)return 1;
    if(kind==='book'&&chave.length>1&&(item.titulo.includes(chave)||item.autor.includes(chave)))return 290;
    if(kind==='lab'&&id==='matsynth'&&exemplo?.[0]==='matsynth')return 290;
    const indice=destaque.indexOf(kind==='visual'?'t-'+id:id);
    if(indice!==-1)return 250-indice;
    if(kind==='term')return pontos(termos,{...item,id:el.dataset.termo},destaques);
    if(kind==='visual'){
      if(prioridade?.includes(id))return 180-prioridade.indexOf(id);
      if(consulta===id)return 125;
      return Math.max(consulta==='ao'?0:nota(termos,item),prioridade?0:conexoes.get(id)||0);
    }
    const valor=nota(termos,item);
    return valor&&kind==='lab'?valor+10:valor;
  };
  // Collect related techniques only after matching the terms. A term is a result in its own right.
  for(const item of acervo){
    if(item.kind!=='term')continue;
    const valor=peso(item);
    if(!valor)continue;
    if(termos.length)for(const id of item.el.dataset.ids.split(' ')){
      conexoes.set(id,Math.max(conexoes.get(id)||0,valor/2));
    }
    if(modo==='term'||modo==='lab'||(!modo&&termos.length))ordem.push({...item,pontos:valor});
  }
  for(const item of acervo){
    const {id,kind,el}=item;
    const leitura=modo==='book'&&kind==='practice'&&termos.length;
    if(kind==='term'||(modo&&kind!==modo&&!leitura)||(!modo&&!termos.length&&kind!=='visual'))continue;
    if(kind==='visual'&&((area.value&&!el.classList.contains('c-'+area.value))||
      (custo.value&&custo.value!==el.dataset.custo)||(ids.length&&!ids.includes(id))))continue;
    const valor=peso(item);
    if(valor){
      if(kind==='practice')for(const link of el.querySelectorAll('.aprofundar a')){
        link.hidden=!coincide(link.id.slice(4));
      }
      ordem.push({...item,pontos:valor});
    }
  }
  ordem.sort((a,b)=>b.pontos-a.pontos||Number(b.kind==='lab')-Number(a.kind==='lab')||ids.indexOf(a.id)-ids.indexOf(b.id));
  exibir(ordem,acervo,um('.cards'));
  const primeiro=ordem.find(t=>t.kind==='visual');
  const convite=um('.convite');
  convite.hidden=!termos.length||!primeiro;
  if(!convite.hidden){
    convite.href=raiz+'/prompts#'+(exemplo?.[0]||primeiro.id);
    convite.textContent=l('Build a prompt','Montar prompt')+' ↗';
  }
  um('#inicio').hidden=!!modo||!!termos.length;
  const lead=um('.lead-home');if(lead)lead.hidden=!!modo||!!termos.length;
  um('#estimativa').hidden=!primeiro;
  um('.cartas').hidden=!!termos.length||!!modo&&modo!=='visual';
  um('.cards').classList.toggle('linhas',!!termos.length||!!modo&&modo!=='visual');
  um('#vazio').hidden=!!ordem.length||!!modo;
  const catBar=um('.cat-pilulas');
  if(catBar){
    catBar.hidden=!!termos.length||(!!modo&&modo!=='visual');
    for(const b of catBar.querySelectorAll('button[data-cat]'))b.setAttribute('aria-pressed',String(b.dataset.cat===area.value));
  }
  return ordem.length;
}
function atualizarFiltros(){
  const box=um('#ativos>div');
  box.replaceChildren();
  for(const f of filtros.filter(f=>f.value)){
    if(f===tipo&&!campo.value&&['visual','lab','term'].includes(f.value))continue;
    const b=document.createElement('button');
    b.type='button';
    b.dataset.remove=f.id;
    const nome=f.selectedOptions[0].textContent;
    b.textContent=nome+' ×';
    b.setAttribute('aria-label',l('Remove ','Remover ')+nome);
    b.onclick=()=>{f.value='';um('#filtros').open=false;filtrar();campo.focus()};
    box.append(b);
  }
}
function filtrar(salvar=true) {
  const valor=campo.value.trim();
  const partes=ajustar(valor).split(' ').filter(Boolean);
  const termos=partes.filter(p=>!semPeso.has(p));
  const n=resultados(termos.length?termos:partes,!salvar);
  const params=new URLSearchParams();
  if(valor)params.set('q',valor);
  for(const f of filtros)if(f.value)params.set(f.id,f.value);
  const secao=home&&['visual','lab','term'].includes(tipo.value);
  limpar.hidden=!params.size||secao&&params.size===1;
  if(home){
    const pagina=tipo.value==='visual'?'visual':tipo.value==='lab'?'lab':tipo.value==='term'?'engineering':'explore';
    const ativo=um('[data-page="'+pagina+'"]');
    for(const a of lista('[data-page]'))a.removeAttribute('aria-current');
    ativo.setAttribute('aria-current','page');
    um('h1').textContent=ativo.dataset.titulo||ativo.textContent;
    atualizarFiltros();
    const unidade=params.size?l('result','resultado')+(n>1?'s':''):l('visual techniques','técnicas visuais');
    contador.textContent=n?n+' '+unidade:filtros.some(f=>f.value)?
      l('No matches with these filters.','Nada com estes filtros.'):l('No results','Sem resultados');
  }else{
    um('.guia-mat').hidden=!!params.size&&!/mat\s*synth/.test(ajustar(valor));
    contador.textContent=n?n+' '+l('term','termo')+(n>1?'s':''):l('No results. Try another term or remove a filter.','Sem resultados. Tente outro termo ou remova um filtro.');
  }
  if(salvar)history.replaceState({passos:history.state?.passos||0},'',location.pathname+(params.size?'#'+params:''));
}
function carregar(){
  const chave=location.hash.slice(1);
  if(home)um('#filtros').open=false;
  const params=new URLSearchParams(chave);
  if(home&&chave==='visual')params.set('tipo','visual');
  if(home&&chave==='engenharia')params.set('tipo','term');
  if(home&&chave==='laboratorio')params.set('tipo','lab');
  campo.value=(params.get('q')||'').slice(0,150);
  for(const f of filtros)f.value=[...f.options].some(o=>o.value===params.get(f.id))?params.get(f.id):'';
  filtrar(false);
  const alvo=document.getElementById(chave);
  if(home&&['visual','laboratorio','engenharia','explorar'].includes(chave))scrollTo(0,0);
  if(home&&alvo?.matches('details'))alvo.open=true;
  if(home&&chave==='cenas'){
    um('#menu [aria-current]')?.removeAttribute('aria-current');
    um('[data-page=scenes]').setAttribute('aria-current','page');
  }
  if(home&&alvo?.matches('.card,details,#cenas,#situacoes,#tecnicas'))alvo.scrollIntoView();
  if(history.state?.volta){
    const {y,foco,abertos}=history.state.volta;
    for(const id of abertos)if(document.getElementById(id))document.getElementById(id).open=true;
    const el=document.getElementById(foco);
    (el?.matches('a')?el:el?.querySelector('summary,a'))?.focus({preventScroll:true});
    scrollTo(0,y);
  }
}
limpar.addEventListener('click',()=>{
  for(const f of filtros)f.value='';
  campo.value='';
  if(home)um('#filtros').open=false;
  filtrar();
  campo.focus();
});
campo.addEventListener('input',()=>filtrar());
if(!home)area.addEventListener('change',()=>filtrar());
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.matches('input,select,textarea')){
    e.preventDefault();
    campo.focus();
  }
});
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(!link||link.origin!==location.origin||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(link.pathname===location.pathname&&link.hash){
    e.preventDefault();
    if(home&&link.hash!==location.hash&&link.closest('#menu,.problemas')){
      history.replaceState({...history.state,volta:{y:scrollY,abertos:[]}},'',location.href);
      history.pushState(null,'',link.href);
    }else history.replaceState({passos:history.state?.passos||0},'',link.href);
    abrirAncora(link.hash);
    return;
  }
  const foco=link.id||link.closest('article,details')?.id;
  const abertos=lista('details[id][open]').map(d=>d.id);
  history.replaceState({...history.state,volta:{y:scrollY,foco,abertos}},'',location.href);
});
function abrirAncora(hash){
  carregar();
  if(hash.startsWith('#q=')){scrollTo(0,0);campo.focus({preventScroll:true})}
  else document.getElementById(hash.slice(1))?.querySelector('summary,a')?.focus({preventScroll:true});
}
window.addEventListener('hashchange',carregar);
window.addEventListener('pageshow',e=>{if(e.persisted)carregar()});
if(home){
  const painel=um('#filtros');
  const pequeno=matchMedia('(max-width: 430px)');
  const dica=()=>{campo.placeholder=pequeno.matches?l('Problem, term or book','Problema, termo ou livro'):campo.getAttribute('aria-label')};
  pequeno.addEventListener('change',dica);
  dica();
  campo.addEventListener('keydown',e=>{
    if(!e.isComposing&&e.key==='Enter')um('.cards>article:not([hidden]) a')?.click();
  });

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&painel.open){painel.open=false;painel.querySelector('summary').focus()}
  });
  tipo.addEventListener('change',()=>{
    if(tipo.value!=='visual')for(const f of [objetivo,area,custo])f.value='';
    filtrar();
  });
  for(const f of [objetivo,area,custo])f.addEventListener('change',()=>{
    if(f.value&&tipo.value!=='visual')tipo.value='';
    filtrar();
  });
  for(const b of lista('.cat-pilulas button[data-cat]'))b.addEventListener('click',()=>{
    area.value=b.dataset.cat;
    if(area.value&&tipo.value!=='visual')tipo.value='';
    filtrar();
  });
}
carregar();
for(const controle of [campo,...filtros])controle.disabled=false;
