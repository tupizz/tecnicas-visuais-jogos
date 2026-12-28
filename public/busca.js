import {listar} from './lab/indice.js';
import {observar} from './lab/painel.js';
const pt=document.documentElement.lang==='pt-BR', raiz=pt?'/pt':'';
const l=(en,br)=>pt?br:en;
const um=s=>document.querySelector(s);
const lista=s=>[...document.querySelectorAll(s)];
const campo=um('.busca'), area=um('#area'), custo=um('#custo'), objetivo=um('#objetivo');
const limpar=um('#limpar'), contador=um('#contador'), home=!!objetivo;
const filtros=home?[objetivo,area,custo]:[area];
const normalizar=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,' ').trim();
const semPeso=new Set('a o as os um uma ao de da do das dos em no na nos nas por para com se que e ou como jogo meu minha quero esta fica adicionar implementar reduzir corrigir resolver otimizar mantendo the an of in on to for with my i is are and or it its when while how game want add fix reduce optimize keep keeping'.split(' '));
const sinonimos={
  grama:'capim',raizes:'raiz',fixas:'fixa',presas:'fixa',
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
const glossario=lista(home?'.acertos a':'.verbetes details').map(el=>({
  el,id:el.dataset.termo||el.id,grupo:el.parentElement,titulo:ajustar(home?el.textContent:el.querySelector('summary').textContent),
  outro:ajustar(el.dataset.outro),detalhe:ajustar(el.dataset.chaves),
  contexto:home?'':ajustar(el.querySelector('.conceito').textContent)
}));
const fichas=lista('.card').map(el=>({
  el,id:el.id.slice(2),titulo:ajustar(el.querySelector('h3 a').textContent+' '+el.querySelector('small').textContent),
  outro:ajustar(el.dataset.outro),detalhe:ajustar(el.textContent+' '+el.dataset.busca+' '+el.dataset.outro)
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
  const relevantes=glossario.map(t=>({...t,pontos:pontos(termos,t,destaques)}))
    .filter(t=>t.pontos&&(home||!area.value||area.value===t.el.dataset.area))
    .sort((a,b)=>b.pontos-a.pontos);
  if(!home){
    const painel=um('#correspondencias');
    if(!termos.length&&painel.childElementCount){
      for(const t of glossario)t.grupo.append(t.el);
    }
    exibir(relevantes,glossario,termos.length?painel:null);
    for(const s of lista('.verbetes section'))s.hidden=!s.querySelector('details:not([hidden])');
    listar(relevantes,!!termos.length||!!area.value,inicio);
    return relevantes.length;
  }
  const ids=objetivo.selectedOptions[0].dataset.ids?.split(' ')||[];
  const grupo=fichas.filter(({el,id})=>(!area.value||el.classList.contains('c-'+area.value))&&
    (!custo.value||custo.value===el.dataset.custo)&&(!ids.length||ids.includes(id)));
  const conexoes=new Map();
  const acertos=[];
  if(termos.length)for(const t of relevantes){
    const ligadas=t.el.dataset.ids.split(' ').filter(id=>grupo.some(g=>g.id===id));
    if(!ligadas.length)continue;
    acertos.push(t);
    for(const id of ligadas)if(!conexoes.has(id))conexoes.set(id,t.pontos/2);
  }
  const ordem=grupo.map(t=>{
    const consulta=termos.join(' ');
    const direto=consulta===t.id?120:consulta==='ao'?0:nota(termos,t);
    const pontos=prioridade ? (prioridade.includes(t.id)?130-prioridade.indexOf(t.id):direto) :
      Math.max(direto,conexoes.get(t.id)||0);
    return {...t,pontos};
  }).filter(t=>t.pontos).sort((a,b)=>b.pontos-a.pontos||ids.indexOf(a.id)-ids.indexOf(b.id));
  exibir(ordem,fichas,um('.cards'));
  exibir(acertos.slice(0,3),glossario,um('.acertos'));
  const primeiro=ordem[0];
  const sugerido=exemplo?.[0]||(primeiro?.pontos>=80?primeiro.id:acertos[0]?.el.dataset.pedido)||primeiro?.id;
  const convite=um('.convite');
  convite.hidden=!sugerido||!ordem.length;
  if(!convite.hidden){
    convite.href=raiz+'/prompts#'+sugerido;
    convite.textContent=l('Build a prompt','Montar prompt')+' · '+(exemplo?.[1]||ordem[0].el.querySelector('h3 a').textContent)+' →';
    if(!exemplo&&sugerido!==ordem[0].id)convite.textContent=l('Build a prompt','Montar prompt')+' · '+acertos[0].el.dataset.nome+' →';
  }
  um('.todos').hidden=!acertos.length;
  um('.todos').href=raiz+'/glossario#q='+encodeURIComponent(campo.value.trim());
  um('#sugestoes').hidden=!termos.length||!ordem.length;
  return ordem.length;
}
function filtrar(salvar=true) {
  const valor=campo.value.trim();
  const partes=ajustar(valor).split(' ').filter(Boolean);
  const termos=partes.filter(p=>!semPeso.has(p));
  const n=resultados(termos.length?termos:partes,!salvar);
  const params=new URLSearchParams();
  if(valor)params.set('q',valor);
  for(const f of filtros)if(f.value)params.set(f.id,f.value);
  limpar.hidden=!params.size;
  um('.guia-mat').hidden=!!params.size&&!/mat\s*synth/.test(ajustar(valor));
  if(home){
    const guia=um('.entrada');
    let achados=0;
    const consulta=ajustar(valor).replace(/\b(chapter|ch|capitulo|cap) /,'');
    for(const link of guia.querySelectorAll('[data-chaves]')){
      const palavras=ajustar(link.dataset.chaves+' '+link.dataset.nome).split(' ');
      const capitulos=link.dataset.indice.split('|');
      const capitulo=capitulos.find(c=>c.split('#')[0]===consulta);
      link.setAttribute('href',link.getAttribute('href').split('#')[0]+(capitulo?'#'+capitulo.split('#')[1]:''));
      const livro=capitulos.some(c=>c.split(' ')[0]===consulta);
      const bate=capitulo||livro||termos.length&&termos.every(t=>palavras.some(p=>p.startsWith(t)));
      link.hidden=params.size?!bate:!link.dataset.lab;
      link.textContent=params.size?link.dataset.nome:link.dataset.curto;
      if(bate)achados++;
    }
    guia.hidden=!!params.size&&!achados;
    guia.classList.toggle('achados',!!achados);
    um('#exemplos').hidden=!!params.size;
    um('#explorar').hidden=!!params.size;
    observar(params.size?null:um('.laboratorio'));
  }
  const item=home?l('technique','técnica'):l('term','termo');
  contador.textContent=n?n+' '+item+(n>1?'s':''):l('No results. Try another term or remove a filter.','Sem resultados. Tente outro termo ou remova um filtro.');
  if(home&&!n&&um('.entrada.achados'))contador.textContent=l('No matching graphics techniques.','Nenhuma técnica visual correspondente.');
  if(salvar)history.replaceState({passos:history.state?.passos||0},'',location.pathname+(params.size?'#'+params:''));
}
function carregar(){
  const chave=location.hash.slice(1);
  const params=new URLSearchParams(chave);
  campo.value=(params.get('q')||'').slice(0,150);
  for(const f of filtros)f.value=[...f.options].some(o=>o.value===params.get(f.id))?params.get(f.id):'';
  filtrar(false);
  const alvo=document.getElementById(chave);
  if(home&&alvo?.matches('details'))alvo.open=true;
  if(home&&alvo?.matches('.card,details,#cenas,#situacoes,#tecnicas'))alvo.scrollIntoView();
  if(history.state?.volta){
    const {y,foco,abertos}=history.state.volta;
    for(const id of abertos)document.getElementById(id).open=true;
    document.getElementById(foco)?.querySelector('summary,a')?.focus({preventScroll:true});
    scrollTo(0,y);
  }
}
limpar.addEventListener('click',()=>{
  for(const f of filtros)f.value='';
  campo.value='';
  filtrar();
  campo.focus();
});
campo.addEventListener('input',()=>filtrar());
for(const f of filtros)f.addEventListener('change',()=>filtrar());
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
    history.replaceState({passos:history.state?.passos||0},'',link.href);
    abrirAncora(link.hash);
    return;
  }
  const foco=link.closest('.card,details')?.id;
  const abertos=lista('details[id][open]').map(d=>d.id);
  history.replaceState({...history.state,volta:{y:scrollY,foco,abertos}},'',location.href);
});
function abrirAncora(hash){
  carregar();
  if(hash.startsWith('#q='))campo.focus({preventScroll:true});
  else document.getElementById(hash.slice(1))?.querySelector('summary,a')?.focus({preventScroll:true});
}
window.addEventListener('hashchange',carregar);
window.addEventListener('pageshow',e=>{if(e.persisted)carregar()});
for(const link of lista('.entrada [data-chaves]'))link.dataset.curto=link.textContent;
carregar();
for(const controle of [campo,...filtros])controle.disabled=false;
