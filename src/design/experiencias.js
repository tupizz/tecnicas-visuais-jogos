import {l} from '../textos.js';
export function experiencia(id,anchor=false){
  return `<div class="demo" ${anchor?'id="jogar" ':''}data-demo="${id}" hidden></div>
    <script type="module" src="/design/jogar/${id}.js"></script>`;
}
export function praticaInterativa(p,body){
  const id={limiar:'sellers-1',saldo:'saldo',ciclos:'sellers-7'}[p.id];
  if(!id)return body;
  return `${experiencia(id)}
    <details class="more"><summary>${l('How to use this in a game','Como usar no seu jogo')}</summary>${body}</details>`;
}
