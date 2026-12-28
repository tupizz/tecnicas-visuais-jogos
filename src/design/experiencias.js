import {l} from '../textos.js';

// A short practice can serve several readings. Mount only its closest exercise.
const demos={
  previsao:'swink-3',fila:'sellers-8',passo:'swink-2',pausa:'sellers-4',
  eixo:'swink-6',freio:'swink-7',margem:'swink-8',vetor:'swink-12',
  salto:'swink-13',destino:'swink-14',piso:'swink-15',terreno:'swink-16',
  contato:'swink-9',peso:'swink-10',risco:'swink-11',
  limiar:'sellers-1',saldo:'saldo',ciclos:'sellers-7',serie:'sellers-9',preco:'sellers-10',
  alcance:'sellers-6',diagnostico:'swink-5',contrato:'sellers-11',tentativa:'sellers-12',
  alvo:'swink-18',gesto:'swink-19'
};
export const play=l('Try it','Experimentar');
export function experiencia(id,anchor=false){
  return `<div ${anchor?'id="jogar" ':''}class="playground">
    <div class="demo" data-demo="${id}" hidden></div>
    <script type="module" src="/design/jogar/${id}.js"></script>
    <noscript><p>${l('The interactive version needs JavaScript. Follow the example below on paper.','A versão interativa usa JavaScript. Você pode acompanhar o exemplo abaixo no papel.')}</p></noscript>
  </div>`;
}
export function praticaInterativa(p,body){
  return `${experiencia(demos[p.id])}
    <details class="more"><summary>${l('How to use this in a game','Como usar no seu jogo')}</summary>${body}</details>`;
}
