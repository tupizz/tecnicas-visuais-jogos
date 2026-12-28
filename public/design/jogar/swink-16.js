import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,group,label,gold,mint,red,white,rail} from './cena.js';

lab('swink-16',{
  goal:t('Escolha um cabo que aguente a curva, mas arrebente se a boia enroscar. O limite é a força que ele suporta, em newtons (N). Nesta simulação a curva puxa com 90 N e o enrosco com 110 N.',
    'Choose a cable that survives the turn but breaks if the buoy snags. Its limit is the force it can take in newtons (N). Our turn pulls with 90 N and the snag with 110 N.'),
  initial:{load:0,limit:80},buttons:[['go',t('Fazer a curva','Take the turn')],['snag',t('Enroscar a boia','Snag the buoy')]],
  ranges:[['limit',t('Resistência','Strength'),60,140,10,' N']],
  change(s,k){if(k!=='limit')s.load=k==='go'?90:110},
  duration:()=>1000,
  view({load,limit},p){
    const snapped=load>limit,f=load?p:0;
    const boat=a=>[80+200*a,118-74*a*a];
    const [x,y]=boat(f),[u,v]=boat(Math.min(f,snapped||load===110?.7:1)-.23);
    return [line('M40 119Q195 134 280 44',rail,2,'5 5')+rect(174,123,186,34,'#a78459')+rect(174,92,28,44,'#a78459')+
      line(`M${x} ${y}L${u} ${v}`,snapped&&f>.7?red:white,3,snapped&&f>.7?'4 14':'none')+
      dot(u,v,10,gold)+dot(u,v,5,red)+group(x,y,-32*f,'<path d="M-19 -10H5L22 0L5 10H-19Z" fill="#84d9ff"/>'+dot(0,0,5,'#1c3553'))+
      label(15,25,load+' N / '+limit+' N',snapped?red:mint,'start'),
      !load?t('O cabo rompe acima do limite.','The cable breaks above the limit.'):
      `${load} N / ${limit} N. `+(snapped?t('O cabo rompeu. A força passou do limite.','Cable broke. The force exceeded the limit.'):
        load===110?t('O cabo resistiu e escondeu o enrosco.','The cable held and hid the snag.'):t('O cabo aguentou a curva.','The cable held through the turn.'))];
  }
});
