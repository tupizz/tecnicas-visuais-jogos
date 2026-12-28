import {t} from './ui.js';
import {lab} from './lab.js';
import {rect,times,label,mint,red,white} from './cena.js';

lab('sellers-10',{
  goal:t('O jogo acaba no turno 12. Descubra se uma máquina paga o próprio preço antes do fim. Ela começa a trabalhar no turno seguinte à compra.',
    'The game ends on turn 12. Can a machine pay for itself in time? It starts work one turn after purchase.'),
  initial:{buy:8,price:6,gain:2},
  buttons:[['late',t('Comprar no turno 10','Buy on turn 10')],['early',t('Comprar no turno 8','Buy on turn 8')]],
  ranges:[['buy',t('Turno da compra','Buy on turn'),1,12],['price',t('Preço','Price'),2,12],['gain',t('Peças por turno','Parts per turn'),1,4]],
  change(s,k){if(k==='late'||k==='early')s.buy=k==='late'?10:8},
  view({buy,price,gain}){
    const n=12-buy,net=n*gain-price;
    return [times(12,i=>{
      const x=15+30*i;
      return label(x,35,i+1)+rect(x-13,52,26,44,i+1===buy?'#813a32':i+1>buy?'#206153':'#284059')+
        label(x,79,i+1===buy?'−'+price:i+1>buy?'+'+gain:'·',white,undefined,13);
    })+label(180,136,`${n} × ${gain} − ${price} = ${net}`,net<0?red:mint),
    t(`Saldo da compra · ${net}. São ${n} turnos de produção. `,`Net gain · ${net}. ${n} productive turns. `)+
      (net<0?t('Falta tempo para recuperar o gasto.','Too little time to recover the cost.'):t('A produção cobre o preço.','Production covers the price.'))];
  }
});
