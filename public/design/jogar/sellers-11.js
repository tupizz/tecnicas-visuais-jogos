import {t} from './ui.js';
import {lab} from './lab.js';
import {times,gold,blue,red} from './cena.js';
import {cues} from './contato.js';

lab('sellers-11',{
  goal:t('O carrinho raspa por 10 instantes na parede. Combine a regra da carga, o clarão e o sinal de som para comunicar uma única perda. Cada marca representa um evento.',
    'The cart scrapes the wall for 10 steps. Align cargo, flash and sound cues to communicate a single loss. Each mark represents an event.'),
  initial:{rule:false,art:true,sound:true},
  buttons:[['art',t('Mudar clarão','Change flash')],['sound',t('Mudar som','Change sound')],['rule',t('Mudar perda','Change loss')]],
  change(s,k){s[k]=!s[k]},
  view({rule,art,sound}){
    const marks=all=>all?Array.from({length:10},(_,i)=>i):[0];
    const events=[rule,art,sound].map(marks);
    return [cues(10,[[t('Caixas','Crates'),events[0],red],[t('Clarões','Flashes'),events[1],gold],[t('Som','Sound'),events[2],blue]]),
      t(`Perdas · ${events[0].length}. Clarões · ${events[1].length}. Sons · ${events[2].length}. `,
        `Losses · ${events[0].length}. Flashes · ${events[1].length}. Sounds · ${events[2].length}. `)+
        (rule?t('A regra cobra a mesma raspada dez vezes.','The rule charges ten times for one scrape.'):
          art||sound?t('Os sinais repetidos sugerem perdas extras.','Repeated cues suggest extra losses.'):t('Os três marcam só o início do contato.','All three mark only the start of contact.'))];
  }
});
