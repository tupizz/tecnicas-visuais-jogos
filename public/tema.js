// Somente a preferência de tema é persistida.
(()=>{
  const raiz=document.documentElement;
  try{if(localStorage.getItem('tema')==='claro')raiz.dataset.tema='claro'}catch{}
  document.addEventListener('DOMContentLoaded',()=>{
    const botao=document.querySelector('button[data-tema]');
    function rotulo(){
      botao.title=raiz.dataset.tema==='claro'?'Ativar tema escuro':'Ativar tema claro';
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
