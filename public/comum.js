// O trecho após # permanece no navegador. A cena digitada não entra no histórico.
const pt = document.documentElement.lang==='pt-BR';
const l = (en,br) => pt?br:en;
// O mesmo caminho nas duas línguas, sem o prefixo /pt.
const pagina = url => url.pathname.replace(/^\/pt(?=\/|$)/,'').replace(/\/$/,'')||'/';
const retorno = document.querySelector('[data-volta]');
const indice = window.navigation?.currentEntry?.index;
const anterior = indice>0?window.navigation.entries()[indice-1]:null;
const origem = window.navigation ? anterior?.url : document.referrer;
if(retorno && origem && history.length>1) {
  const url = new URL(origem);
  if(url.origin===location.origin && pagina(url)!==pagina(location)) {
    retorno.href=url.href;
    const todos=document.querySelector('.todos-problemas');
    if(todos&&pagina(url)==='/design'&&!url.hash)todos.remove();
    retorno.textContent='← '+(pagina(url)==='/'?l('Back to the library','Voltar à biblioteca'):
      pagina(url)==='/glossario'?l('Back to the glossary','Voltar ao glossário'):pagina(url)==='/prompts'?l('Back to the prompt','Voltar ao prompt'):
      pagina(url)==='/livros'?l('Back to books','Voltar aos livros'):pagina(url)==='/livros/padroes'?'Game Programming Patterns':pagina(url)==='/livros/engine'?'Game Engine Architecture':
      pagina(url)==='/livros/ux-ui'?'Pocket Mentor UX UI':pagina(url)==='/livros/teoria'?'Game Design Theory':pagina(url)==='/livros/narrativa'?'Game Narrative Toolbox':
      pagina(url)==='/livros/escrita'?'Game Writing':pagina(url)==='/livros/storytelling'?'Interactive Storytelling':
      pagina(url)==='/skills'?l('Back to Agent Skills','Voltar às Agent Skills'):pagina(url).startsWith('/skills/')?l('Back to skill','Voltar à skill'):
      pagina(url)==='/orcamento'?l('Back to Frame Budget','Voltar ao Orçamento'):
      pagina(url).startsWith('/design')?'Game Design':
      pagina(url)==='/matsynth'?l('Back to Matsynth','Voltar ao Matsynth'):pagina(url).startsWith('/cenas/')?l('Back to the scene','Voltar à cena'):l('Back to the technique','Voltar à técnica'));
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
  const caixa=botao.closest('.previa,.ped');
  if(!caixa)continue;
  const alvo=botao.dataset.alvo?document.getElementById(botao.dataset.alvo):botao.previousElementSibling;
  const status=caixa.querySelector('[role=status]');
  botao.addEventListener('click',async()=>{
    const texto=alvo.textContent;
    try {
      await navigator.clipboard.writeText(texto);
      if(alvo.textContent===texto)status.textContent=botao.hasAttribute('data-codigo')?l('Code copied.','Código copiado.'):l('Prompt copied.','Prompt copiado.');
    } catch {
      const selecao=window.getSelection();
      const intervalo=document.createRange();
      intervalo.selectNodeContents(alvo);
      selecao.removeAllRanges();
      selecao.addRange(intervalo);
      status.textContent=l('Copy blocked. Touch and hold the selected text and choose Copy, or use Ctrl+C or ⌘C.','Cópia bloqueada. Toque e segure o texto selecionado e escolha Copiar, ou use Ctrl+C ou ⌘C.');
    }
  });
}
// Keep the chapter or practice in view when opening a deep link.
const sumario=document.querySelector('.caderno nav');
if(sumario){
  function destacar(){
    for(const link of sumario.querySelectorAll('a')){
      if(link.hash===location.hash)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  destacar();
  window.addEventListener('hashchange',destacar);
}
// Thin reading progress rail on long technical pages (respects reduced motion).
if(document.querySelector('main.tecnica,main.livro-leitor,main.skill-pagina,main.cena,main.design')){
  const bar=document.createElement('div');
  bar.className='progresso-leitura';
  bar.setAttribute('aria-hidden','true');
  document.body.append(bar);
  let raf=0;
  const sync=()=>{
    raf=0;
    const max=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform=`scaleX(${max>240?Math.min(1,Math.max(0,scrollY/max)):0})`;
  };
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(sync)},{passive:true});
  addEventListener('resize',sync,{passive:true});
  sync();
}
