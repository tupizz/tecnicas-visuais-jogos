import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,times,group,label,mint,rail} from './cena.js';

lab('sellers-6',{
  goal:t('Guie o barco com uma mão e tente frear sem mudar a pegada. A viagem dura 90 s. Cada resgate leva 20 s.',
    'Steer the boat with one hand. Try braking without changing your grip. The trip lasts 90 s. Each rescue takes 20 s.'),
  initial:{restart:10,one:false,move:false,stopped:false},hold:'helm',
  buttons:[['helm',t('Segure e solte','Hold and release')],['brake',t('Frear','Brake')],['layout',t('Trocar controles','Switch controls')]],
  ranges:[['restart',t('Recomeçar em','Restart in'),2,10,2,' s']],
  controls({one},button){
    button('brake').hidden=one;
    button('helm').textContent=one?t('Solte para frear','Release to brake'):t('Segure e solte','Hold and release');
  },
  change(s,k){
    if(k==='layout'){s.one=!s.one;s.stopped=false;s.move=false}
    if(k==='helm'){s.move=true;s.stopped=s.one&&!s.holding}
    if(k==='brake'&&s.move)s.stopped=true;
  },
  view({one,move,stopped,restart=10}){
    const n=Math.floor(90/(20+restart)),x=!move?42:stopped?198:297;
    return [times(6,i=>line(`M0 ${47+i*12}q20 -7 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`,rail))+
      rect(186,40,28,81,'#22695f')+group(x,81,0,'<path d="M-18 -10H6L21 0L6 10H-18Z" fill="#ffda87"/>'+dot(0,0,6,'#273856'))+
      label(180,24,one?t('Soltar freia','Release brakes'):t('Freio separado','Separate brake'))+
      label(180,148,n+' × '+(20+restart)+' s = '+n*(20+restart)+' s',mint),
      (move?(stopped?t('Barco parado. ','Boat stopped. '):t('Ainda em movimento. Alcance o freio. ','Still moving. Reach the brake. ')):one?t('Solte para frear. ','Release to brake. '):t('Use o botão de freio depois de soltar. ','Use the separate brake after release. '))+
      t(`Cabem ${n} resgates com reinício.`,`Room for ${n} rescues including restarts.`)];
  }
});
