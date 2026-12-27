import { compor, situacoes, modos, engines, plataformas, roteiros } from './roteiros.js';

const pt=document.documentElement.lang==='pt-BR', raiz=pt?'/pt':'';
const l=(en,br)=>pt?br:en;
const el=id=>document.getElementById(id);
const assunto=el('assunto'), cena=el('cena'), engine=el('engine'), plataforma=el('plataforma');
const botoes=[...document.querySelectorAll('[name=modo]')];
const padrao=id=>situacoes[id]?.[2]||'adicionar';
const ler=(opcoes,v,inicial)=>Object.hasOwn(opcoes,v)?v:inicial;

function atualizar() {
  const id=assunto.value;
  const modo=botoes.find(b=>b.checked).value;
  const opcoes=new URLSearchParams();
  if(modo!==padrao(id))opcoes.set('modo',modo);
  if(engine.value!=='atual')opcoes.set('engine',engine.value);
  if(plataforma.value!=='atual')opcoes.set('plataforma',plataforma.value);
  const hash='#'+id+(opcoes.size?'&'+opcoes:'');
  if(location.hash!==hash)history.replaceState(history.state,'',hash);
  el('texto').textContent=compor(id,modo,engine.value,plataforma.value,cena.value);
  el('ver').href=id==='matsynth'?raiz+'/matsynth':raiz+'/t/'+(situacoes[id]?.[1]||id);
  el('ver').textContent=id==='matsynth'?l('Test materials in Matsynth','Testar materiais no Matsynth'):situacoes[id]?l('See related comparison','Ver comparação relacionada'):l('See comparison and sources','Ver comparação e fontes');
  document.querySelector('.previa [role=status]').textContent='';
  for(const a of document.querySelectorAll('[data-exemplo]')){
    a.setAttribute('aria-current',a.dataset.exemplo===id?'true':'false');
  }
}
function carregar(){
  const [id,...pares]=location.hash.slice(1).split('&');
  const dados=new URLSearchParams(pares.join('&'));
  assunto.value=ler(roteiros,id,'vento');
  const modo=ler(modos,dados.get('modo'),padrao(assunto.value));
  for(const b of botoes)b.checked=b.value===modo;
  engine.value=ler(engines,dados.get('engine'),'atual');
  plataforma.value=ler(plataformas,dados.get('plataforma'),'atual');
  atualizar();
}
for(const a of document.querySelectorAll('[data-exemplo]'))a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  assunto.value=a.dataset.exemplo;
  assunto.dispatchEvent(new Event('change'));
});
assunto.addEventListener('change',()=>{
  for(const b of botoes)b.checked=b.value===padrao(assunto.value);
  atualizar();
});
for(const campo of [engine,plataforma,...botoes])campo.addEventListener('change',atualizar);
cena.addEventListener('input',atualizar);
window.addEventListener('hashchange',carregar);
carregar();
// Só aceite edições depois de aplicar a seleção compartilhada e preencher o texto.
for(const controle of document.querySelectorAll('.montagem [disabled]'))controle.disabled=false;
el('ver').hidden=false;
