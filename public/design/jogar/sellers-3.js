import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,rect,label,road,mint,red,white,rail} from './cena.js';
import {stop} from './pista.js';

lab('sellers-3',{
  goal:t('Escolha uma doca e preveja onde vai parar. Solte o acelerador a tempo de evitar o muro a 9 m.',
    'Choose a bay and predict your stop. Release the throttle in time to avoid the wall at 9 m.'),
  initial:{target:8,ms:500,ran:false},buttons:[['go',t('Testar a parada','Try the stop')]],
  ranges:[['target',t('Doca','Bay'),6,8,2,' m'],['ms',t('Acelerar por','Accelerate for'),400,950,25,' ms']],
  change(s,k){s.ran=k==='go'},
  duration:()=>1000,
  view({target,ms,ran},p){
    const m=stop(ms,8,0,9),x=25+32*m.posicao(m.tempo*(ran?p:0));
    const pic=road()+[6,8].map(n=>label(25+32*n,29,n+' m',n===target?mint:white)+rect(18+32*n,54,14,53,n===target?mint:rail)).join('')+
      rect(313,42,10,74,red)+label(319,137,'9 m',red)+car(x,81);
    const match=Math.abs(m.fim-target)<.01;
    return [pic,!ran?t('A doca de 6 m rende uma caixa. A de 8 m rende duas.','The 6 m bay pays one crate. The 8 m bay pays two.'):
      t(`Previsão de ${target} m. Parou em ${fmt(m.fim)} m. `,`Predicted ${target} m. Stopped at ${fmt(m.fim)} m. `)+
      (m.contato?t('Bateu e perdeu a carga.','Hit the wall and lost the cargo.'):match?(target===8?t('Entregou duas caixas.','Delivered two crates.'):t('Entregou uma caixa.','Delivered one crate.')):
        m.fim<target?t('Faltou acelerar mais.','Stay on the throttle longer.'):t('Comece a frear antes.','Brake earlier.'))];
  }
});
