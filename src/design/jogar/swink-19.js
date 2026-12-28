import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,group,label,gold,mint,blue,rail,clamp} from './cena.js';

import {trace} from './gesto.js';

lab('swink-19',{
  goal:t('Desenhe um traço de baixo para cima. A inclinação entre as pontas vira o volante. Compare com um gesto preciso usando as setas.',
    'Draw upward. The angle between the endpoints turns the wheel. Compare with a precise gesture using the arrow keys.'),
  initial:{angle:0,max:20,points:[],short:false},
  buttons:[['gentle',t('Desvio de 2°','2° drift')],['turn',t('Curva de 20°','20° turn')]],
  ranges:[['angle',t('Inclinação','Tilt'),-90,90,1,'°'],['max',t('Giro máximo','Full lock'),10,60,5,'°']],
  change(s,k){
    if(k==='max')return;
    if(k==='gentle'||k==='turn')s.angle=k==='gentle'?2:20;
    s.points=[];s.short=false;
  },
  bind(api){
    trace(api,(s,{x,y},start)=>{
      if(start)s.points=[];
      s.points.push([clamp(x,0,360),clamp(y,0,164)]);
      const [a,b]=s.points[0],[c,d]=s.points.at(-1);
      s.short=b-d<6;
      s.angle=s.short?0:Math.round(Math.atan2(c-a,b-d)*180/Math.PI);
    });
  },
  view({points,angle,max,short}){
    const pct=clamp(Math.round(100*angle/max),-100,100);
    const traceLine=points.length?line('M'+points.map(p=>p.join(' ')).join('L'),gold,4):
      group(117,124,angle,line('M0 0V-97',gold,5)+dot(0,-97,6,gold));
    return [line('M117 21V134',rail,2,'4 4')+traceLine+dot(274,79,49,rail)+dot(274,79,43,'#102139')+
      group(274,79,pct*.8,line('M-43 0H43M0 0V44',blue,6)+dot(0,-44,6,mint))+
      label(114,151,angle+'°',gold)+label(274,151,pct+'%',mint),
      short?t('Trace para cima até separar as pontas.','Draw upward until the endpoints separate.'):
        t(`${angle}° de ${max}° · ${pct}% de direção. Aumentar o giro máximo exige um gesto maior para virar tudo.`,
          `${angle}° of ${max}° · ${pct}% steering. A larger full-lock angle takes a longer tilt to turn all the way.`)];
  }
});
