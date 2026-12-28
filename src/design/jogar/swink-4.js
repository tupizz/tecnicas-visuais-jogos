import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,line,label,gold,mint,rail} from './cena.js';

lab('swink-4',{
  goal:t('A arrancada dura 300 ms. Tente virar antes do fim. Segure e solte para pedir a curva ou repita o pedido aos 150 ms.',
    'The dash lasts 300 ms. Try to turn before it ends. Hold and release to steer or replay a turn at 150 ms.'),
  initial:{time:150,lock:300},hold:'dash',
  buttons:[['dash',t('Solte para virar','Release to turn')],['exact','150 ms']],
  ranges:[['lock',t('Travado por','Locked for'),0,300,50,' ms']],
  change(s,k,v){if(k!=='lock')s.time=k==='dash'?v:150},
  duration:()=>300,
  view({time,lock},p){
    const free=time>=lock&&time<300,bend=free?time:300;
    const x=53+.83*bend,y=138-.37*(300-bend);
    return [line('M53 138H302',rail,3,'5 4')+line(`M53 138H${x}V${y}`,mint,4)+
      car(53+.83*Math.min(300*p,bend),138-.37*Math.max(0,300*p-bend),300*p>bend?-90:0)+
      label(340,24,time+' ms',gold,'end'),
      t(`Pedido aos ${time} ms. `,`Turn at ${time} ms. `)+(free?t(`Restam ${fmt((300-time)/100)} m para virar.`,`${fmt((300-time)/100)} m left to steer.`):
        t('Seguiu reto por 3 m. O pedido caiu fora do período de controle.','Straight for 3 m. The request fell outside the steering window.'))];
  }
});
