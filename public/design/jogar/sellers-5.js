import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,line,rect,label,mint,blue,red,rail} from './cena.js';

lab('sellers-5',{
  goal:t('Repita a curva com um carro de 2 m. Mude primeiro a largura do portão e depois a força da direção.',
    'Repeat the turn with a 2 m car. Change the gate width first, then the steering strength.'),
  initial:{gate:6,steer:1},buttons:[['narrow',t('Portão de 3 m','3 m gate')],['wide',t('Portão de 6 m','6 m gate')]],
  ranges:[['steer',t('Correção lateral','Sideways correction'),0,2,.25,' m']],
  change(s,k){if(k!=='steer')s.gate=k==='narrow'?3:6},
  duration:()=>800,
  view({gate,steer},p){
    const room=(gate-2)/2,off=2-steer,clear=off<=room;
    const y=81+10*off;
    return [line('M20 81H335',rail,2,'7 7')+rect(256,0,10,81-5*gate,blue)+rect(256,81+5*gate,10,83-5*gate,blue)+
      label(307,85,gate+' m',blue)+line(`M30 101Q145 101 260 ${y}`,clear?mint:red,3)+car(30+230*p,101-10*steer*p*p)+
      label(14,28,t('Folga por lado','Room per side')+' · '+fmt(room)+' m',mint,'start'),
      t(`Desvio de ${fmt(off)} m. A margem é ${fmt(room)} m. `,`Offset ${fmt(off)} m. Allowance ${fmt(room)} m. `)+
      (clear?t('O carro passa.','The car fits.'):t('A lateral bate. A abertura mudou o que a mesma manobra permite.','The side hits. The same turn needs more room.'))];
  }
});
