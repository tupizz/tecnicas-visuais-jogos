import {salto} from '../modelos.js';
import {lab} from './lab.js';
import {t,fmt} from './ui.js';
import {label,line,dot,rect,times,blue,gold,mint,red} from './cena.js';

const point=(m,time)=>{
  const d=Math.max(0,time-m.t);
  const height=d?m.h+m.v*d-5*d*d:6*time-5*time*time;
  return [27+240*time,122-58*height];
};
lab('swink-13',{
  goal:t('Pouse do outro lado. Segure para saltar e solte para encurtar o salto. Ou repita um dos dois toques.',
    'Land across the gap. Hold to jump and release to shorten the flight. Or replay either press.'),
  initial:{ms:null},hold:'jump',
  buttons:[['jump',t('Segure para saltar','Hold to jump')],['short','60 ms'],['long','240 ms']],
  change(s,key,ms){s.ms=key==='jump'?ms:key==='short'?60:240},
  duration({ms}){return salto(ms).x/3*1000},
  view({ms},progress){
    const ledges=rect(0,130,27,40,'#316977')+rect(227,130,135,40,'#316977')+
      line('M0 130H27M227 130H360',mint,4)+line('M227 52V129',gold,2,'4 4')+
      label(227,43,t('Borda','Edge')+' · '+fmt(2.5)+' m',gold)+
      line('M28 148H225',blue,1,'4 3');
    if(ms===null)return [ledges+dot(27,122,8),t('A esfera precisa percorrer 2,50 m antes de voltar à altura da saída.','The ball has to cover 2.50 m before returning to launch height.')];
    const m=salto(ms),end=m.t+m.d,ok=m.x>=2.5;
    const trail=times(51,i=>(i?'L':'M')+point(m,end*progress*i/50).join(' '));
    const [x,y]=point(m,end*progress);
    const diff=Math.round(Math.abs(m.x-2.5)*100);
    const result=!diff?(ok?t('Na borda.','At the edge.'):t('Faltou menos de 1 cm.','Less than 1 cm short.')):ok?t(`Passou ${diff} cm.`,`Cleared by ${diff} cm.`):t(`Faltaram ${diff} cm.`,`Fell ${diff} cm short.`);
    return [ledges+line(trail,blue,2.5)+dot(x,y,8,ok?mint:red)+label(12,23,ms+' ms',blue,'start')+
      (progress===1?line(`M${x} 143H227`,gold,3)+label(290,154,fmt(m.x)+' m'):''),
      `${ms} ms · ${fmt(m.x)} m. ${result} `+(ms<600?t('Ao soltar na subida, a velocidade para cima cai pela metade.','Releasing on the way up halves upward speed.'):
        t('O ponto mais alto já passou. Segurar mais não aumenta o alcance.','Past the apex, holding longer adds no distance.'))];
  }
});
