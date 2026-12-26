import {observar} from './painel.js';

const bloco=document.querySelector('.verbetes');
const largo=matchMedia('(min-width: 930px)');
const indice=document.querySelector('.indice');
let itens=[],aberto;
const painel=d=>d?.querySelector('.laboratorio');
function mostrar(alvo,alinhar=false){
  if(aberto&&aberto!==alvo)aberto.open=false;
  aberto=alvo;
  for(const t of itens){
    if(t.open!==(t===alvo))t.open=t===alvo;
  }
  observar(painel(alvo));
  for(const a of indice.querySelectorAll('a')){
    if(a.dataset.indice===alvo?.id){
      a.setAttribute('aria-current','true');
      if(a.offsetTop<indice.scrollTop||a.offsetTop+a.offsetHeight>indice.scrollTop+indice.clientHeight)
        indice.scrollTop=a.offsetTop-indice.clientHeight/3;
    }else a.removeAttribute('aria-current');
  }
  if(alinhar&&alvo){
    const y=alvo.getBoundingClientRect().top;
    if(largo.matches){if(y<0)bloco.scrollIntoView()}
    else if(y<0||y>153)alvo.scrollIntoView();
  }
}
function escolher(d){
  const url=new URL(location.href);
  const p=new URLSearchParams(url.hash.slice(1));
  const busca=p.has('q')||p.has('area');
  if(!busca)url.hash=d?.id||'';
  const estado={termo:d?.id||'',passos:history.state?.passos||0};
  if(url.href!==location.href)history.pushState({...estado,passos:estado.passos+1},'',url);
  else history.replaceState(estado,'',url);
  mostrar(d,true);
}
export function listar(resultados,filtrando,inicio){
  itens=resultados.map(t=>t.el);
  const atalho=location.hash.slice(1);
  indice.replaceChildren();
  let grupo='';
  for(const d of itens){
    const titulo=d.closest('section')?.querySelector('h2')?.textContent;
    if(titulo&&titulo!==grupo){
      const nome=document.createElement('h2');nome.textContent=grupo=titulo;indice.append(nome);
    }
    const a=document.createElement('a');
    a.href='#'+d.id;a.dataset.indice=d.id;
    a.append(...[...d.querySelector('summary').children].map(n=>n.cloneNode(true)));
    indice.append(a);
  }
  const chave=history.state?.termo??atalho;
  const direto=inicio&&itens.find(d=>d.id===chave);
  const padrao=largo.matches?itens[0]:(!filtrando&&history.state?.termo!==''?itens[0]:null);
  mostrar(direto||padrao);
  if(direto&&!largo.matches&&!history.state?.volta)direto.scrollIntoView();
}
if(bloco){
  bloco.classList.add('interativo');
  indice.addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopPropagation();
    const alvo=document.getElementById(link.dataset.indice);
    escolher(alvo);
    if(e.detail===0)alvo.querySelector('summary').focus({preventScroll:true});
  });
  bloco.addEventListener('click',e=>{
    const linha=e.target.closest('summary');
    if(!linha)return;
    e.preventDefault();
    const d=linha.parentElement;
    escolher(d.open&&!largo.matches?null:d);
  });
  largo.addEventListener('change',()=>mostrar(aberto||itens[0]));
}
