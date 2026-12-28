import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {line,dot,group,label,gold,mint,rail} from './cena.js';

import {trace} from './gesto.js';

lab('swink-6',{
  goal:t('Arraste o ponto à esquerda ou use as setas no ajuste de deslocamento. Encontre o menor movimento que chega à direção.',
    'Drag the left dot or use arrow keys on displacement. Find the smallest movement that reaches steering.'),
  initial:{raw:.1,angle:0,zone:.2},
  buttons:[['turn',t('Curva suave','Gentle turn')],['drift',t('Em repouso','At rest')]],
  ranges:[['raw',t('Deslocamento','Displacement'),0,1,.01],['zone',t('Zona morta','Dead zone'),0,.8,.05]],
  change(s,k){if(k==='turn'||k==='drift'){s.raw=k==='turn'?.6:.1;s.angle=0}},
  bind(api){
    trace(api,(s,{x,y})=>{
      s.angle=Math.atan2(y-72,x-90);
      s.raw=Math.min(1,Math.round(100*Math.hypot(x-90,y-72)/57)/100);
    });
  },
  view({raw,angle,zone}){
    const net=Math.max(0,(raw-zone)/(1-zone));
    const dial=(x,r,c,name)=>dot(x,72,59,rail)+dot(x,72,57,'#17304d')+
      (x===90?dot(x,72,zone*57,'#8c463d'):'')+group(x,72,angle*180/Math.PI,line(`M0 0H${57*r}`,c,4)+dot(57*r,0,10,c))+
      label(x,153,name+' · '+fmt(r),c);
    return [dial(90,raw,gold,t('Gesto','Raw'))+dial(270,net,mint,t('Direção','Steering')),
      `${fmt(raw)} → ${fmt(net)}. `+(net?t('O que passa da zona morta ocupa toda a escala de direção.','Motion beyond the dead zone spans the full steering range.'):
        t('O gesto ficou dentro da faixa ignorada.','The movement stayed inside the ignored range.'))];
  }
});
