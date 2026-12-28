import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,label,gold,mint,blue,white,rail} from './cena.js';

lab('swink-14',{
  goal:t('Solte a carga aos 600 ms de um balanço de 800 ms. Mude a câmera e veja quanto tempo sobra entre avistar a doca e soltar.',
    'Release the parcel at 600 ms in an 800 ms swing. Change the camera to see how much warning you get.'),
  initial:{show:550,ms:600},hold:'swing',
  buttons:[['swing',t('Segure e solte','Hold and release')],['exact',t('Repetir 600 ms','Replay 600 ms')]],
  ranges:[['show',t('Doca aparece em','Dock visible at'),200,700,50,' ms']],
  change(s,k,v){if(k!=='show')s.ms=k==='swing'?v:600},
  duration:()=>800,
  view({show,ms,holding},p){
    const time=p*800,angle=(Math.min(ms,time)/800-.5)*2.3;
    const x=180+122*Math.sin(angle),y=10+122*Math.cos(angle);
    const detached=!holding&&time>=ms;
    const warning=600-show;
    return [line('M65 60Q180 204 295 60',rail,2,'4 5')+
      (time>=show?rect(233,127,27,37,mint)+label(301,120,t('Doca','Dock'),mint):'')+
      (detached?'':line(`M180 10L${x} ${y}`,white,2))+dot(180,10,6,blue)+
      rect(x-8,detached?Math.min(111,y-8+0.0005*(time-ms)**2):y-8,16,16,gold)+
      label(13,24,ms+' ms',gold,'start'),
      t(`Soltou em ${ms} ms. `,`Released at ${ms} ms. `)+
      (warning>=0?t(`A câmera dá ${warning} ms de aviso. `,`The camera gives ${warning} ms of warning. `):t('A doca aparece tarde demais. ','The dock appears too late. '))+
      (ms===600?t('No instante certo.','Right on time.'):ms<600?t('Soltou antes.','Too early.'):t('Soltou depois.','Too late.'))];
  }
});
