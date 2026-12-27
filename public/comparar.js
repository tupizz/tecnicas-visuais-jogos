import { desenhar } from './ilustracoes.js';

const l = (en,br) => document.documentElement.lang==='pt-BR'?br:en;
const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
for (const box of document.querySelectorAll('.prancha')) {
  const range = box.querySelector('input');
  function dividir() {
    const x = Number(range.value);
    box.style.setProperty('--x', x+'%');
    box.classList.toggle('inteira', x === 0 || x === 100);
    box.querySelector('.l').hidden = x < 24;
    box.querySelector('.r').hidden = x > 76;
    for (const button of box.querySelectorAll('[data-corte]')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.corte) === x));
    }
  }
  range.addEventListener('input',dividir);
  for(const button of box.querySelectorAll('[data-corte]')) {
    button.addEventListener('click',()=>{range.value=button.dataset.corte; dividir()});
  }
  dividir();
  const play = box.querySelector('.tocar');
  if (!play) continue;
  const id = box.dataset.id;
  const lados = [...box.querySelectorAll('img')].map((img,i) => {
    const tela = document.createElement('canvas');
    tela.width = 600; tela.height = 500;
    tela.className = img.className;
    tela.setAttribute('role','img');
    tela.setAttribute('aria-label',img.alt);
    return {img,tela,com:i===0};
  });
  let visivel=false, ativo=!reduzir.matches, quadro, ultimo, segundos=0;
  function animar(agora) {
    if (ultimo===undefined || agora-ultimo>=48) {
      segundos+=ultimo===undefined ? 0 : Math.min(.12,(agora-ultimo)/1000);
      ultimo=agora;
      for (const lado of lados) {
        if (!lado.com && lado.tela.isConnected && !['carpas','fluxo'].includes(id)) continue;
        desenhar(lado.tela,id,lado.com,segundos);
        if (!lado.tela.isConnected) lado.img.replaceWith(lado.tela);
      }
    }
    quadro=requestAnimationFrame(animar);
  }
  function atualizar() {
    cancelAnimationFrame(quadro);
    ultimo=undefined;
    play.textContent=ativo?l('Pause','Pausar'):l('Animate','Animar');
    if (visivel && ativo && !document.hidden) quadro=requestAnimationFrame(animar);
  }
  const observer=new IntersectionObserver(([entry])=>{
    visivel=entry.isIntersecting;
    atualizar();
  });
  observer.observe(box);
  play.addEventListener('click',()=>{ativo=!ativo;atualizar()});
  document.addEventListener('visibilitychange',atualizar);
  reduzir.addEventListener('change',()=>{ativo=!reduzir.matches;atualizar()});
  atualizar();
}
