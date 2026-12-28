import {l} from '../textos.js';
import {capitulos,cap,leitura,porId} from './leitura.js';
import {praticas} from './praticas.js';
import {sellers} from './sellers.js';
import {swink} from './swink.js';
import {tabelas} from './dados.js';

const textos={sellers,swink};
export const laboratorios={
  atraso:['sellers-3','swink-3','swink-5','swink-7','swink-18'],
  economia:['sellers-1','sellers-2','sellers-7','sellers-10'],
  sorte:['sellers-9']
};
function recursos(c){
  const links=porId(c.alvo).ligacoes;
  const simulador=Object.keys(laboratorios).find(id=>laboratorios[id].includes(c.id));
  return simulador?[...new Set(['design/'+simulador+'#ensaio',...links])]:links;
}
export const estudos=capitulos.map(c=>({
  ...c,...textos[c.livro.id][c.numero],tabela:tabelas[c.id],
  recursos:recursos(c),
  praticas:[porId(c.alvo),...praticas.filter(p=>p.id!==c.alvo&&leitura(p).includes(c))],
  pontes:[]
}));
export const estudo=c=>estudos.find(e=>e.id===c.id);
export const rotulos={
  ideia:l('From the chapter','Do capítulo'),
  exemplo:l('Worked example','Exemplo do guia'),
  escolha:l('Design decision','Decisão de projeto'),
  teste:l('How to test it','Como testar'),
  pratica:l('Try it','Na prática'),
  outro:l('Across the two books','Entre os dois livros'),
  fonte:l('Further reading','Outra referência'),
  indice:l('Book index','Índice do livro'),
  abrir:l('Read','Ler')
};
export const nomeEstudo=e=>cap(e)+' · '+e.titulo;

// Each connection is a single claim shown in both reading directions.
function ligar(s,w,frase){
  const a=estudo({id:'sellers-'+s}),b=estudo({id:'swink-'+w});
  a.pontes.push({outro:b,frase});
  b.pontes.push({outro:a,frase});
}
ligar(2,11,l('Losing one unit can postpone a purchase. Show the cost next to the stock so the driver can judge the risk before taking a shortcut.',
  'Perder uma unidade pode adiar a compra. O custo ao lado do estoque permite avaliar o risco antes de pegar um atalho.'));
ligar(8,13,l('A press grants one jump. The hold shapes the flight. A trail can tell the player when releasing still matters.',
  'Um toque autoriza um salto. A duração molda o voo. Um rastro pode indicar até quando soltar ainda faz diferença.'));
ligar(1,12,l('Crossing a boundary changes what can happen next. A purchase unlocks production and a screen edge brings an obstacle back into play.',
  'Ao cruzar um limite, mudam as ações possíveis. Uma compra libera a produção e a borda da tela devolve um obstáculo ao jogo.'));
ligar(2,9,l('A receipt records an order. A second cue marks the start of production. Merging those events makes the growth rate hard to predict.',
  'Um recibo registra o pedido. Outro sinal marca o início da produção. Juntar esses eventos dificulta prever o ritmo de crescimento.'));
ligar(3,3,l('Predicting a stop requires both a rule worth learning and a visible consequence the player can use on the next run.',
  'Prever uma parada exige uma regra que valha a pena aprender e uma consequência visível que ajude na próxima tentativa.'));
ligar(4,2,l('A purchase competes with steering at the moment a driver needs to see the gate and correct course.',
  'A compra disputa atenção com a direção bem quando é preciso enxergar o portão e corrigir o rumo.'));
ligar(5,5,l('Start with the escape you want the player to experience. Measure a specific part of it before changing the car.',
  'Parta da fuga que você quer proporcionar. Meça uma parte específica dessa experiência antes de mudar o carro.'));
ligar(5,1,l('An empty track isolates the pleasure of steering. Adding a gate tells you what that action contributes to the escape.',
  'Uma pista vazia isola o prazer de dirigir. Acrescentar o portão revela o que essa ação acrescenta à fuga.'));
ligar(6,6,l('A one-handed concept depends on which inputs the thumb can actually combine while moving.',
  'Um jogo para uma mão depende dos comandos que o polegar consegue combinar em movimento.'));
ligar(6,19,l('A gesture that works at a desk may be tiring on a commute. Test the concept in the posture it assumes.',
  'Um gesto confortável à mesa pode cansar no ônibus. Teste o conceito na postura que ele pressupõe.'));
ligar(7,11,l('A penalty can interrupt reinvestment. The driver must see how a lost crate changes the next purchase.',
  'Uma penalidade pode interromper o reinvestimento. Quem dirige precisa enxergar como perder uma caixa muda a compra seguinte.'));
ligar(8,4,l('An action needs a rule for the interval in which the next input can still change its course.',
  'Uma ação precisa de uma regra que delimite até quando o próximo comando altera seu rumo.'));
ligar(8,15,l('If two commands compete in one step, define the winner before tuning the camera or the jump.',
  'Se dois comandos disputam o mesmo passo, defina qual vence antes de ajustar a câmera ou o salto.'));
ligar(9,8,l('A counter only works when the arena gives it space. Measure the approach before adjusting power.',
  'Uma resposta só funciona se a arena der espaço. Meça a aproximação antes de ajustar a força.'));
ligar(9,17,l('An unpredictable opponent can reward mastery. An unpredictable brake can prevent it. Decide where uncertainty belongs.',
  'Um rival imprevisível pode premiar o domínio. Um freio imprevisível pode impedir esse domínio. Escolha onde cabe a incerteza.'));
ligar(10,7,l('To price a brake upgrade, find the stopping distance it saves and which routes that opens before the finish.',
  'Para definir o preço de um freio, veja quanto ele encurta a parada e que caminhos isso abre antes da chegada.'));
ligar(10,10,l('A costly finish may suggest more power than the item delivers. Ask what buyers expect before showing the stats.',
  'Um acabamento caro pode sugerir mais potência do que o item oferece. Pergunte o que a pessoa espera antes de revelar os atributos.'));
ligar(11,9,l('Use the same contact replay across the team. Count damage separately from sparks, sound and camera movement.',
  'Mostre a mesma colisão à equipe. Conte o dano separado das faíscas, do som e do movimento da câmera.'));
ligar(11,14,l('The animator sets the arc and the camera designer reveals the destination. Review both against the moment of release.',
  'A animação define o arco e a câmera revela o destino. Avalie as duas pelo instante de soltura.'));
ligar(12,16,l('A towing prototype can test handling before a scoring system rewards the wrong manoeuvre.',
  'Um protótipo de reboque permite testar a direção antes que a pontuação premie a manobra errada.'));
ligar(12,18,l('A prototype can show whether tuning is enjoyable. A second challenge checks whether that enjoyment survives a new target.',
  'Um protótipo pode mostrar se é divertido ajustar o controle. Um segundo desafio verifica se a graça continua com outro alvo.'));
