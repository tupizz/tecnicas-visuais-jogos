import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {label,gold,mint} from './cena.js';
import {drive,stop} from './pista.js';

lab('swink-17',{
  goal:t('Use o mesmo toque de 750 ms em cada volta. Mova o alvo ou sorteie a força do freio e tente prever a próxima parada.',
    'Keep a 750 ms press every lap. Move the target or draw a brake strength. Predict the next stop.'),
  initial:{aim:8,brake:8},buttons:[['move',t('Mover alvo para 7 m','Move target to 7 m')],['vary',t('Sortear freio','Draw brake strength')]],
  change(s,k){s.aim=k==='move'?7:8;s.brake=k==='move'?8:6+Math.random()*2},
  duration:()=>1200,
  view({aim,brake},p){
    const m=stop(750,brake);
    return [drive(m,p,aim)+label(12,30,fmt(brake)+' m/s²',gold,'start')+label(345,30,t('Alvo','Target')+' · '+aim+' m',mint,'end'),
      t(`Parada em ${fmt(m.fim)} m. Alvo a ${aim} m. `,`Stop at ${fmt(m.fim)} m. Target at ${aim} m. `)+
        (aim===7?t('O alvo mudou, mas a parada conhecida continua a 8 m.','The target moved but the familiar stop is still 8 m.'):brake===8?t('A volta original acerta o alvo.','The original lap hits the target.'):t('Cada sorteio muda a parada do mesmo gesto.','Each draw changes where the same press stops.'))];
  }
});
