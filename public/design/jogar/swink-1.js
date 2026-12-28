import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,line,rect,times,label,gold,mint,blue,rail} from './cena.js';

lab('swink-1',{
  goal:t('Dirija por 2 segundos a 8 m/s. Compare a pista vazia com a mesma pista marcada a cada 4 m.',
    'Drive for 2 seconds at 8 m/s. Compare an empty lane with one marked every 4 m.'),
  initial:{mode:null},buttons:[['empty',t('Pista vazia','Empty lane')],['posts',t('Com postes','Add posts')],['rail',t('Mostrar raspada','Show scrape')]],
  change(s,k){s.mode=k},duration:()=>2000,
  view({mode},p){
    const d=mode?16*p:0,marked=mode&&mode!=='empty',touch=mode==='rail'&&p>.84;
    const pic=rect(0,41,360,82,'#28405a')+line('M0 40H360M0 124H360',mint,2)+
      (marked?times(8,i=>rect(132+i*80-d*20,26,5,20,blue)+rect(132+i*80-d*20,118,5,20,blue)):'')+
      car(90,81+33*p,14)+(touch?line('M99 124l13 13m-18-10 5 17m-12-18-8 13',gold,4):'')+
      label(345,21,fmt(d,1)+' m',gold,'end');
    return [pic,!mode?t('Escolha uma pista para começar.','Choose a lane to begin.'):
      t('16 m em 2 s. ','16 m in 2 s. ')+(mode==='rail'?t('A faísca indica o contato no final.','The spark marks contact at the end.'):
        marked?t('Você passou por 4 postes, dois por segundo.','You passed 4 posts, two per second.'):t('Sem postes, só o contador indica a distância.','Only the counter shows distance without posts.'))];
  }
});
