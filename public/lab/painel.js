import {ferramentas,decimal,pt,l} from './arte.js';

const carregar={
  tempo:()=>import('./tempo.js'), imagem:()=>import('./imagem.js'),
  material:()=>import('./material.js'), mundo:()=>import('./mundo.js'), jogo:()=>import('./jogo.js')
};
const reduzir=matchMedia('(prefers-reduced-motion: reduce)');
function montar(el,modelo,ingles){
  const {eixo,extra,dica,acao,modo,animado,nomes,desenhar}=modelo;
  const eixos=[eixo,extra].filter(Boolean);
  const valores=eixos.map(x=>x[1]);
  let tecnico=!!modelo.iniciarModo,tempo=0,rodando=animado&&!reduzir.matches;
  let ultimo=0,quadro=0,canvas,ctx,arte;
  const controles=eixos.map(([nome,inicio,fim,unidade='',min=0,passo=1],i)=>`
    <div class="eixo">
      <label for="ajuste-${el.dataset.estudo}-${i}">${nome}<span></span></label>
      <div class="regua">
        <button type="button" data-passo="-1" aria-label="${l('Decrease','Diminuir')} ${nome.toLowerCase()}">−</button>
        <input type="range" id="ajuste-${el.dataset.estudo}-${i}" min="${min}" max="${fim}" step="${passo}" value="${inicio}">
        <button type="button" data-passo="1" aria-label="${l('Increase','Aumentar')} ${nome.toLowerCase()}">+</button>
      </div>
    </div>`).join('');
  el.innerHTML=`<div class="visual"></div><div class="comandos">
    <output aria-live="polite"><strong></strong> <span></span><small></small></output>
    <p>${dica}</p>
    ${controles}
    <div class="funcoes">
      ${acao?'<button type="button" data-avancar>'+acao+'</button>':''}
      ${animado?'<button type="button" data-animar></button>':''}
      ${modo?'<button type="button" data-modo>'+modo+'</button>':''}
      <button type="button" data-repor aria-label="${l('Reset example','Reiniciar exemplo')}">${l('Reset','Reiniciar')}</button>
    </div></div>`;
  const um=s=>el.querySelector(s);
  const entradas=[...el.querySelectorAll('input')];
  const legenda=um('output'),play=um('[data-animar]'),opcao=um('[data-modo]');
  function pintar(atualizar=true){
    if(!ctx)return;
    ctx.save();ctx.fillStyle='#0b131c';ctx.fillRect(0,0,720,360);
    const lidas=desenhar(arte,valores[0],valores[1],tecnico,tempo);
    const leituras=ingles?ingles.leitura(lidas):lidas;
    ctx.restore();
    if(atualizar){
      leituras.forEach((valor,k)=>legenda.children[k].textContent=valor);
      canvas.setAttribute('aria-label',dica+' '+leituras.join(' '));
    }
  }
  function atualizar(){
    entradas.forEach((input,i)=>{
      const [nome,,max,unidade='',min=0]=eixos[i];
      const label=(!i&&nomes?nomes[valores[i]]:decimal(valores[i])+(unidade&&unidade!=='°'&&unidade!=='%'?' ':'')+unidade);
      input.value=valores[i];
      input.setAttribute('aria-valuetext',label);
      input.closest('.eixo').querySelector('span').textContent=label;
      input.previousElementSibling.disabled=valores[i]===min;
      input.nextElementSibling.disabled=valores[i]===max;
    });
    if(opcao)opcao.setAttribute('aria-pressed',tecnico);
    if(play)play.textContent=rodando?l('Pause','Pausar'):l('Animate','Animar');
    pintar();
  }
  function reproduzir(instante){
    if(!rodando||!ctx)return;
    if(instante-ultimo>=32){
      tempo+=minimo(instante,ultimo);ultimo=instante;
      pintar(false);
    }
    quadro=requestAnimationFrame(reproduzir);
  }
  function minimo(t,u){return u?Math.min(.08,(t-u)/1000):0}
  function animar(valor){
    rodando=valor;
    cancelAnimationFrame(quadro);ultimo=0;
    if(valor&&ctx)quadro=requestAnimationFrame(reproduzir);
    atualizar();
  }
  entradas.forEach((input,i)=>{
    input.addEventListener('input',()=>{valores[i]=Number(input.value);atualizar()});
    for(const btn of input.parentElement.querySelectorAll('button')){
      btn.addEventListener('click',()=>{input.stepUp(Number(btn.dataset.passo));valores[i]=Number(input.value);atualizar()});
    }
  });
  opcao?.addEventListener('click',()=>{tecnico=!tecnico;atualizar()});
  um('[data-avancar]')?.addEventListener('click',()=>{
    valores[0]=valores[0]===eixo[2]?eixo[1]:valores[0]+1;atualizar();
  });
  play?.addEventListener('click',()=>animar(!rodando));
  um('[data-repor]').addEventListener('click',()=>{
    eixos.forEach((a,i)=>valores[i]=a[1]);
    tecnico=!!modelo.iniciarModo;tempo=0;animar(false);
  });
  return {
    ativar(){
      if(ctx)return;
      canvas=document.createElement('canvas');canvas.width=720;canvas.height=360;
      canvas.setAttribute('role','img');um('.visual').append(canvas);
      ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:['pbr','aspereza','normal','ibl','lut'].includes(el.dataset.estudo)});arte=ferramentas(ctx,ingles?.frase);
      animar(rodando);
    },
    liberar(){
      cancelAnimationFrame(quadro);
      if(canvas){canvas.remove();canvas.width=0;canvas=ctx=arte=null}
    },
    pausar(){if(animado)animar(false)}
  };
}

// Somente o estudo aberto entra no observador. A saída da tela descarta o bitmap.
let ativo=null;
const paineis=new WeakMap();
const observador=new IntersectionObserver(registros=>{
  for(const r of registros){
    if(r.target!==ativo?.el)continue;
    ativo.visivel=r.isIntersecting;
    sincronizar(ativo);
  }
});
async function sincronizar(item){
  if(!item)return;
  const {el}=item;
  if(!item.visivel||document.hidden){paineis.get(el)?.liberar();return}
  if(!paineis.has(el)){
    const area=el.dataset.grupo;
    let dados,ingles;
    try{[dados,ingles]=await Promise.all([carregar[area](),pt?null:import('./en.js')])}
    catch{
      if(ativo===item)el.textContent=l('The example could not be opened. Reload the page to try again.','Não foi possível abrir o exemplo. Recarregue a página para tentar de novo.');
      return;
    }
    if(item!==ativo||!item.visivel||document.hidden)return;
    if(!paineis.has(el)){
      const id=el.dataset.estudo,modelo=dados[area][id];
      paineis.set(el,montar(el,ingles?ingles.estudo(id,modelo):modelo,ingles));
    }
  }
  paineis.get(el).ativar();
}
export function observar(el){
  if(ativo?.el===el)return;
  observador.disconnect();
  if(ativo)paineis.get(ativo.el)?.liberar();
  ativo=el?{el,visivel:false}:null;
  if(el)observador.observe(el);
}
document.addEventListener('visibilitychange',()=>sincronizar(ativo));
window.addEventListener('pagehide',()=>{if(ativo)paineis.get(ativo.el)?.liberar()});
window.addEventListener('pageshow',()=>sincronizar(ativo));
reduzir.addEventListener('change',()=>{if(ativo&&reduzir.matches)paineis.get(ativo.el)?.pausar()});
