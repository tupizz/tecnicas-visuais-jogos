import {t} from './ui.js';
import {lab} from './lab.js';
import {car,line,rect,label,gold,mint,rail} from './cena.js';

lab('sellers-4',{
  goal:t('Um escudo custa 3 moedas. A oferta dura 2 segundos. Escolha quando mostrá-la e veja se ela disputa tempo com a curva.',
    'A shield costs 3 coins. The offer lasts 2 seconds. Choose when it appears and check for overlap with the turn.'),
  initial:{offer:null},buttons:[['bend',t('Na curva','At the bend')],['exit',t('Na saída','After the turn')]],
  change(s,k){s.offer=k==='bend'?0:1.5},
  duration:()=>1700,
  view({offer},p){
    const sec=offer===null?0:3.5*p,turn=Math.min(1,sec/1.5);
    const path='M22 85Q111 85 142 43H335';
    const x=sec<=1.5?22+178*turn-58*turn**2:142+(sec-1.5)*96;
    const pic=line(path,'#344a65',36)+line(path,rail,2,'6 4')+line('M142 19V68',mint,3)+
      car(x,85-42*turn**2,-32*turn*(sec<1.5))+
      label(10,20,t('Portão a 12 m','Gate at 12 m'),mint,'start',13)+
      rect(22,115,132,8,mint)+label(85,143,t('Virar · 1,5 s','Steer · 1.5 s'),mint)+
      (offer===null?'':rect(22+88*offer,103,176,8,gold)+label(22+88*offer+88,96,t('Oferta · 2 s','Offer · 2 s'),gold));
    return [pic,offer===null?t('A 8 m/s, você tem 1,5 s para virar antes do portão.','At 8 m/s you have 1.5 s to turn before the gate.'):
      offer===0?t('As tarefas coincidem por 1,5 s. Após o portão sobram 0,5 s para escolher.','The tasks overlap for 1.5 s. Only 0.5 s remain to choose after the gate.'):
        t('Sem sobreposição. Depois de virar, ainda há 2 s para escolher.','No overlap. After steering you still have 2 s to choose.')];
  }
});
