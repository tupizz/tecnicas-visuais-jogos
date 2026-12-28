import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {label,gold,blue} from './cena.js';
import {drive,stop} from './pista.js';

lab('swink-5',{
  goal:t('Repita um toque de 750 ms e isole duas causas de uma direção pesada. Observe a distância e o tempo.',
    'Replay a 750 ms press and isolate two causes of heavy handling. Watch distance and time.'),
  initial:{brake:8,delay:0},buttons:[['weak',t('Freio fraco','Weak brake')],['late',t('Resposta tardia','Late response')],['base',t('Original','Original')]],
  change(s,k){s.brake=k==='weak'?6:8;s.delay=k==='late'?200:0},
  duration:s=>stop(750,s.brake,s.delay).tempo,
  view({brake,delay},p){
    const m=stop(750,brake,delay);
    return [drive(m,p)+label(14,30,brake+' m/s²',blue,'start')+label(345,30,'+'+delay+' ms',gold,'end'),
      t(`Parou a ${fmt(m.fim)} m em ${Math.round(m.tempo)} ms. `,`Stopped at ${fmt(m.fim)} m in ${Math.round(m.tempo)} ms. `)+
      (delay?t('A espera deslocou o movimento inteiro.','The delay shifted the entire motion.'):brake===6?t('O freio mais fraco alongou a parada.','Weaker braking lengthened the stop.'):t('A marca verde indica a parada original.','Green marks the original stop.'))];
  }
});
