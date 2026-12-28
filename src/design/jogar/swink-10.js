import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,times,label,mint,rail} from './cena.js';

lab('swink-10',{
  goal:t('Qual caixa vai mais longe? Faça uma previsão para o ferro. Empurre as duas e depois varie o atrito do ferro.',
    'Which box goes farther? Predict the iron box’s travel. Push both, then change the iron box’s friction.'),
  initial:{ran:false,guess:3,drag:2},buttons:[['go',t('Empurrar as duas','Push both')]],
  ranges:[['guess',t('Previsão','Prediction'),1,8,.5,' m'],['drag',t('Freio do ferro','Iron braking'),1,4,.5,' m/s²']],
  change(s,k){s.ran=k==='go'},
  duration:s=>1000*Math.max(2,4/s.drag),
  view({ran,guess,drag},p){
    function box(y,b,c,name){
      const time=ran?Math.min(4/b,p*Math.max(2,4/drag)):0;
      const x=24+(4*time-b*time*time/2)*39;
      return label(12,y-28,name,c,'start')+line(`M10 ${y+20}H348`,rail)+
        rect(x-17,y-17,34,34,c)+times(4,i=>dot(x-11+22*(i%2),y-11+22*Math.floor(i/2),2,'#243449'))+
        (y>100?line(`M${24+39*guess} 90v57`,mint,3,'5 4'):'');
    }
    return [box(53,2,'#f5bc77',t('Cortiça','Cork'))+box(126,drag,'#abc0d4',t('Ferro','Iron')),
      !ran?t('A marca verde mostra sua previsão. As duas partem a 4 m/s.','Green shows your prediction. Both start at 4 m/s.'):
        t(`Previsão · ${fmt(guess)} m. Cortiça · 4 m. Ferro · ${fmt(8/drag)} m. `,`Prediction · ${fmt(guess)} m. Cork · 4 m. Iron · ${fmt(8/drag)} m. `)+
        (drag===2?t('O desenho muda, o movimento é igual.','Different looks, identical motion.'):t('O atrito mudou a distância.','Friction changed the distance.'))];
  }
});
