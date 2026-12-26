const busca = document.querySelector('.busca');
const filtros = [...document.querySelectorAll('[name=f]')];
const normalizar = t => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const todas = [...document.querySelectorAll('.card')].map(el=>[el,normalizar(el.textContent+' '+el.dataset.busca)]);
const contador = document.querySelector('#contador');

function filtrar() {
  const categoria = filtros.find(f=>f.checked).id.slice(2);
  const termos = normalizar(busca.value).split(/\s+/);
  let total=0;
  for(const [el,conteudo] of todas) {
    el.hidden=!termos.every(t=>conteudo.includes(t));
    if(!el.hidden && (categoria==='t'||el.classList.contains('c-'+categoria)))total++;
  }
  contador.textContent = total===1?'1 técnica':total+' técnicas';
  document.querySelector('#limpar').hidden=!busca.value && categoria==='t';
}

function limpar() {
  busca.value='';
  filtros[0].checked=true;
  filtrar();
}

document.querySelector('#limpar').addEventListener('click',()=>{limpar();busca.focus()});
document.addEventListener('click',event=>{if(event.target.closest('.chip'))limpar()});
busca.addEventListener('input',filtrar);
for(const filtro of filtros)filtro.addEventListener('change',filtrar);
window.addEventListener('pageshow',filtrar);
filtrar();
