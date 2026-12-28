import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {label,mint,blue} from './cena.js';
import {drive,stop} from './pista.js';

lab('swink-18',{
  goal:t('Pare a até 5 cm da marca de 8 m. Regule o freio e repita o toque. Depois tente o toque mais curto.',
    'Stop within 5 cm of the 8 m mark. Tune the brake and replay the press. Then try the shorter press.'),
  initial:{ms:750,brake:6,ran:false},buttons:[['go',t('Testar o freio','Test brake')],['short','500 ms'],['long','750 ms']],
  ranges:[['brake',t('Freio','Brake'),4,12,.01,' m/s²']],
  change(s,k){if(k==='short'||k==='long')s.ms=k==='short'?500:750;s.ran=k==='go'},
  duration:s=>s.ran?1000:0,
  view({ms,brake,ran},p){
    const m=stop(ms,brake),error=m.fim-8;
    return [drive(m,ran?p:0)+label(20,27,ms+' ms',blue,'start')+label(342,27,'8 m',mint,'end'),
      !ran?t('Teste para saber a distância até o alvo.','Run to see how far you are from the target.'):
        `${ms} ms · ${fmt(m.fim)} m. `+(Math.abs(error)<=.05?t('Na marca. O freio compensou a distância de aceleração.','On target. Braking matched the distance left.'):
          error>0?t(`Passou ${fmt(error)} m. Aumente o freio.`,`Overshot by ${fmt(error)} m. Increase braking.`):
            t(`Faltaram ${fmt(-error)} m. Reduza o freio.`,`Short by ${fmt(-error)} m. Reduce braking.`))];
  }
});
