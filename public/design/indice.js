const pt=document.documentElement.lang==='pt-BR';
const area=document.querySelector('#capitulos');
const busca=area.querySelector('input');
const numero=area.querySelector('[role=status]');
const limpar=area.querySelector('button');
const palavras=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().match(/[a-z]+|\d+/g)||[];
const indice=[...area.querySelectorAll('li')].map(el=>({
  el,termos:palavras(el.dataset.chaves+' '+el.textContent)
}));
function filtrar(){
  const termos=palavras(busca.value).filter(t=>!['cap','capitulo','ch','chapter'].includes(t));
  let n=0;
  for(const item of indice){
    item.el.hidden=!termos.every(t=>item.termos.some(p=>/^\d/.test(t)?p===t:p.startsWith(t)));
    if(!item.el.hidden)n++;
  }
  for(const s of area.querySelectorAll('.livro'))s.hidden=!s.querySelector('li:not([hidden])');
  numero.textContent=termos.length?n+' '+(pt?'capítulo':'chapter')+(n===1?'':'s'):'';
}
function carregar(){
  const q=new URLSearchParams(location.hash.slice(1)).get('q');
  busca.value=q||'';
  filtrar();
  if(q!==null)area.scrollIntoView();
  else document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
busca.oninput=()=>{
  const q=busca.value.trim();
  history.replaceState(history.state,'','#'+(q?new URLSearchParams({q}):'capitulos'));
  filtrar();
};
limpar.onclick=()=>{busca.value='';busca.oninput();busca.focus()};
busca.parentElement.hidden=false;
window.addEventListener('hashchange',carregar);
window.addEventListener('pageshow',e=>{if(e.persisted)filtrar()});
carregar();
