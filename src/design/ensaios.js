import { l } from '../textos.js';

function eixo(id,nome,min,max,inicio,unidade='',passo=1){
  return `<label for="${id}">${nome}<output for="${id}">${inicio}${unidade}</output></label>
    <input id="${id}" type="range" min="${min}" max="${max}" value="${inicio}" step="${passo}" data-unidade="${unidade}">`;
}
const opcao=(id,nome)=>`<label class="opcao"><input id="${id}" type="checkbox" checked>${nome}</label>`;
const botao=(id,nome)=>`<button type="button" id="${id}">${nome}</button>`;

const ensaios={
  pista:{
    titulo:l('Stop at 8 m','Pare em 8 m'),
    acao:l('Hold to accelerate. Release to brake. Car A sets the reference. Adjust car B to hit the target.','Segure para acelerar e solte para frear. O carro A serve de referência. Ajuste o carro B para acertar o alvo.'),
    controles:eixo('freio',l('B · Braking','B · Freio'),2,16,6,' m/s²')+
      eixo('atraso',l('B · Input delay','B · Atraso do comando'),0,400,0,' ms',50)+
      eixo('parede',l('Wall in both lanes','Parede nas duas pistas'),4,16,9,' m')+
      opcao('sinal',l('Show the contact mark','Mostrar marca de contato')),
    botoes:botao('segurar',l('Hold to drive','Segure para acelerar'))+botao('repetir',l('Replay','Repetir')),
    nota:l('Car A brakes at 8 m/s² with no delay. Both lanes accelerate at 16 m/s² up to 8 m/s. Hold for up to 1,500 ms or set the duration below.','O carro A freia a 8 m/s² sem atraso. As duas pistas aceleram a 16 m/s² até 8 m/s. Segure por até 1.500 ms ou ajuste a duração abaixo.'),
    extra:eixo('gesto',l('Shared press','Gesto nas duas pistas'),0,1500,750,' ms')
  },
  economia:{
    titulo:l('The workshop','A oficina'),
    acao:l('Shop A saves parts. Shop B can trade them for machines. Compare their stocks.','A oficina A guarda as peças. A oficina B pode trocá-las por máquinas. Compare os estoques.'),
    controles:eixo('inicial',l('Starting stock','Estoque inicial'),0,40,8)+
      eixo('producao',l('Base production per turn','Produção base por turno'),0,8,4)+
      eixo('saida',l('Demand per turn','Demanda por turno'),0,8,4)+
      opcao('investir',l('B buys one machine when it can','B compra uma máquina se puder'))+
      eixo('demora',l('Full turns to wait','Turnos inteiros de espera'),0,3,0),
    nota:l('Make parts and fill orders each turn. A machine costs 6 parts and adds 2 per turn. It starts next turn plus any extra wait. Discard any stock over 40 after buying. Unmet demand expires.','A cada turno, faça as peças e entregue os pedidos. Cada máquina custa 6 peças e faz mais 2 por turno. Ela começa no turno seguinte, depois de qualquer espera extra. Descarte o que passar de 40 após a compra. A demanda pendente expira.'),
  },
  sorte:{
    titulo:l('Sixteen attempts','Dezesseis tentativas'),
    acao:l('How likely is a dry spell at the start? What if it can start anywhere?','Qual a chance de começar sem ganhar? E se a sequência puder começar em qualquer ponto?'),
    controles:eixo('intervalo',l('Mean attempts per prize','Média de tentativas por prêmio'),1,8,4)+
      eixo('sequencia',l('Consecutive misses','Falhas consecutivas'),1,16,4),
    nota:l('A pays every N attempts. B draws independently on every attempt with probability 1/N. Each bar shows the chance of still waiting for the first prize after that many attempts.','A premia a cada N tentativas. B sorteia em cada tentativa com chance de 1/N, sem depender do passado. As barras mostram a chance de ainda esperar pelo primeiro prêmio após cada tentativa.'),
  }
};
export function bancada(id){
  if(!id)return '';
  const e=ensaios[id];
  return `<section id="ensaio" data-ensaio="${id}" aria-labelledby="titulo-ensaio">
    <h2 id="titulo-ensaio">${e.titulo}</h2>
    <noscript>${l('Enable JavaScript for the controls or follow the worked example below.','Ative o JavaScript para usar os controles ou siga o exemplo abaixo.')}</noscript>
    <form hidden autocomplete="off">
      <div class="painel">
        <div class="figura" aria-hidden="true"></div>
        <div class="medidas" role="status" aria-atomic="true"></div>
        ${e.botoes?'<div class="botoes">'+e.botoes+'</div>':''}
        ${e.extra||''}

      </div>
      <div class="ajuste">
        <div class="tarefa"><p>${e.acao}</p>${botao('zerar',l('Reset','Reiniciar'))}</div>
        ${e.controles}
      </div>
    </form>
    <p class="regra">${e.nota}</p>
    <details class="registros"><summary>${l('See the numbers','Ver os dados')}</summary><div class="historico"></div></details>
  </section>`.replace(/ +$/gm, "");
}
