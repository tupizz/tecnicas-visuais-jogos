// O trecho após # permanece no navegador. A cena digitada não entra no histórico.
const retorno = document.querySelector('[data-volta]');
const indice = window.navigation?.currentEntry?.index;
const anterior = indice>0?window.navigation.entries()[indice-1]:null;
const origem = window.navigation ? anterior?.url : document.referrer;
if(retorno && origem && history.length>1) {
  const url = new URL(origem);
  if(url.origin===location.origin && url.pathname!==location.pathname) {
    retorno.href=url.href;
    retorno.textContent='← '+(url.pathname==='/'?'Voltar à biblioteca':
      url.pathname==='/glossario'?'Voltar ao glossário':url.pathname==='/prompts'?'Voltar ao prompt':
      url.pathname==='/matsynth'?'Voltar ao Matsynth':url.pathname.startsWith('/cenas/')?'Voltar à cena':'Voltar à técnica');
    retorno.addEventListener('click',e=>{
      if(e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
      e.preventDefault();
      // O botão do site retorna à página de origem mesmo após navegar entre verbetes.
      // O Voltar do navegador continua andando um termo por vez.
      const distancia=anterior?window.navigation.currentEntry.index-anterior.index:1+(history.state?.passos||0);
      if(distancia>0)history.go(-distancia);
      else location.assign(url);
    });
  }
}

for(const botao of document.querySelectorAll('.cop')){
  const alvo=botao.dataset.alvo?document.getElementById(botao.dataset.alvo):botao.previousElementSibling;
  const status=botao.closest('.previa,.ped').querySelector('[role=status]');
  botao.addEventListener('click',async()=>{
    const texto=alvo.textContent;
    try {
      await navigator.clipboard.writeText(texto);
      if(alvo.textContent===texto)status.textContent=botao.hasAttribute('data-codigo')?'Código copiado.':'Prompt copiado.';
    } catch {
      const selecao=window.getSelection();
      const intervalo=document.createRange();
      intervalo.selectNodeContents(alvo);
      selecao.removeAllRanges();
      selecao.addRange(intervalo);
      status.textContent='Cópia bloqueada. Toque e segure o texto selecionado e escolha Copiar, ou use Ctrl+C ou ⌘C.';
    }
  });
}
