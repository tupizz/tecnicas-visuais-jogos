import {t} from './ui.js';
import {lab} from './lab.js';
import {gold,mint,blue} from './cena.js';
import {cues} from './contato.js';

lab('swink-9',{
  goal:t('Uma roda toca a cerca por 12 instantes. Faça a faísca e o sinal visual de som coincidirem com a primeira batida, sem repetir o impacto.',
    'A wheel touches a fence for 12 steps. Align the spark and the visual sound marker with the first hit without repeating it.'),
  initial:{lag:3,repeat:true},buttons:[['once',t('Uma faísca','One spark')],['all',t('A cada instante','Every step')]],
  ranges:[['lag',t('Atraso do som em passos','Sound delay in steps'),0,11]],
  change(s,k){if(k!=='lag')s.repeat=k==='all'},
  view({lag,repeat}){
    const ticks=Array.from({length:12},(_,i)=>i);
    return [cues(12,[[t('Contato','Contact'),ticks,blue],[t('Faísca','Spark'),repeat?ticks:[0],gold],[t('Som','Sound'),[lag],mint]]),
      t(`Faíscas · ${repeat?12:1}. Som · +${Math.round(lag*1000/60)} ms. `,`Sparks · ${repeat?12:1}. Sound · +${Math.round(lag*1000/60)} ms. `)+
        (repeat?t('A roda ainda encosta, mas não bate de novo.','The wheel is still touching, not hitting again.'):
          lag?t('O som chega depois da batida.','Sound follows the hit.'):t('Os dois sinais marcam uma batida.','Both cues mark one hit.'))];
  }
});
