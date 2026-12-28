// Somente as preferências de idioma e de tema são persistidas.
// O endereço padrão abre em inglês e /pt abre em português. ?lang=pt e ?lang=en guardam a escolha.
(()=>{
  const pt=document.documentElement.lang==='pt-BR';
  const valido=v=>/^(pt|en)\b/i.exec(v||'')?.[1].toLowerCase();
  const guardar=v=>{try{localStorage.setItem('idioma',v)}catch{}};
  const lida=()=>{try{return valido(localStorage.getItem('idioma'))}catch{}};
  function trocar(){
    const caminho=pt?location.pathname.replace(/^\/pt(?=\/|$)/,'')||'/':'/pt'+location.pathname;
    location.replace(caminho+endereco.search+location.hash);
  }
  const endereco=new URL(location.href);
  const pedida=valido(endereco.searchParams.get('lang'));
  if(pedida)guardar(pedida);
  const pedido=endereco.searchParams.has('lang');
  endereco.searchParams.delete('lang');
  const conferir=v=>{if(v&&(v==='pt')!==pt){trocar();return true}};
  if(!conferir(pedida||lida())&&pedido)history.replaceState(history.state,'',endereco);
  window.addEventListener('pageshow',e=>{if(e.persisted)conferir(lida())});
  document.addEventListener('click',e=>{
    const link=e.target.closest?.('[data-idioma]');
    if(!link)return;
    guardar(link.dataset.idioma);
    link.hash=location.hash;
    if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopImmediatePropagation();
    trocar();
  });
})();
(()=>{
  const raiz=document.documentElement;
  const l=(en,br)=>raiz.lang==='pt-BR'?br:en;
  try{if(localStorage.getItem('tema')==='claro')raiz.dataset.tema='claro'}catch{}
  document.addEventListener('DOMContentLoaded',()=>{
    const botao=document.querySelector('button[data-tema]');
    function rotulo(){
      botao.title=raiz.dataset.tema==='claro'?l('Use dark theme','Ativar tema escuro'):l('Use light theme','Ativar tema claro');
      botao.setAttribute('aria-label',botao.title);
    }
    rotulo();
    botao.addEventListener('click',()=>{
      raiz.dataset.tema=raiz.dataset.tema==='claro'?'escuro':'claro';
      try{localStorage.setItem('tema',raiz.dataset.tema)}catch{}
      rotulo();
    });
    window.addEventListener('pageshow',e=>{
      if(e.persisted){
        try{raiz.dataset.tema=localStorage.getItem('tema')==='claro'?'claro':'escuro'}catch{}
        rotulo();
      }
    });
  });
})();
document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('[aria-controls=menu]');
  const aberto=()=>menu.getAttribute('aria-expanded')==='true';
  const fechar=()=>menu.setAttribute('aria-expanded','false');
  menu.onclick=()=>menu.setAttribute('aria-expanded',String(!aberto()));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&aberto()){fechar();menu.focus()}
  });
  document.addEventListener('click',e=>{if(!menu.contains(e.target))fechar()});
  function selecionar(){
    if(!document.querySelector('#capitulos'))return;
    const id=location.hash?'books':'design';
    document.querySelector('#menu [aria-current]')?.removeAttribute('aria-current');
    document.querySelector('[data-page="'+id+'"]').setAttribute('aria-current','page');
  }
  window.addEventListener('hashchange',selecionar);
  selecionar();
});
