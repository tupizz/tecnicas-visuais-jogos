import {t} from './ui.js';
import {lab} from './lab.js';
import {rect,times,label,gold,blue} from './cena.js';
import {economia} from '../modelos.js';

lab('sellers-7',{
  goal:t('A oficina começa com 6 peças. Depois das entregas, compra uma máquina por turno se puder. Cada máquina faz mais 2 peças por turno. Compare doze turnos com e sem espera.',
    'Start with 6 parts. After shipping, the shop buys one machine per turn if it can. Each machine adds 2 parts per turn. Compare twelve turns with and without a wait.'),
  initial:{made:4,cost:6,used:4,delay:0},
  buttons:[['late',t('Esperar 2 turnos','Wait 2 turns')],['early',t('Sem espera','No wait')]],
  ranges:[['made',t('Produção inicial','Base output'),1,7],['cost',t('Preço','Price'),3,10],['used',t('Pedidos por turno','Orders per turn'),0,8]],
  change(s,k){if(k==='late'||k==='early')s.delay=k==='late'?2:0},
  view({made,cost,used,delay}){
    const rows=economia({inicial:6,producao:made,saida:used,investir:true,demora:delay,custo:cost});
    const end=rows.at(-1);
    return [label(12,22,t('Máquinas em uso','Running machines'),gold,'start')+
      label(349,22,t('Peças','Parts'),blue,'end')+times(12,i=>{
        const {maquinas:n,saldo:a}=rows[i],x=17+i*28;
        return rect(x,134-8*n,12,8*n,gold)+rect(x+13,134-2*a,8,2*a,blue)+
          label(x+6,127-8*n,n,gold,undefined,12)+label(x+10,154,i+1);
      }),t(`Espera de ${delay}. No turno 12, ${end.maquinas} em uso. A oficina faz ${end.entrada} peças e entrega ${end.pago}. `,
        `Wait · ${delay}. On turn 12, ${end.maquinas} running. The shop makes ${end.entrada} and ships ${end.pago}. `)+
        (end.perda?t(`O depósito só comporta 40 peças. Perdeu ${end.perda} neste turno.`,`Storage holds 40 parts. The shop discarded ${end.perda} this turn.`):end.maquinas?t('A sobra paga novas máquinas.','Extra parts fund new machines.'):t('Faltam peças para a primeira compra.','Too few parts to make a purchase.'))];
  }
});
