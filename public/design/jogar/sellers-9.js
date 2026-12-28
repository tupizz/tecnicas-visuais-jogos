import {t} from './ui.js';
import {lab} from './lab.js';
import {dot,times,label,gold,blue,rail} from './cena.js';

lab('sellers-9',{
  goal:t('Cada tentativa tem 25% de chance de dar prêmio. Em 100 partidas de 16 tentativas, quantas terão 4 falhas seguidas? Compare seu palpite com o sorteio e com um prêmio a cada 4 tentativas.',
    'Each try has a 25% chance of winning. Out of 100 games of 16 tries, how many will have 4 misses in a row? Compare your guess with random draws and a prize every fourth try.'),
  initial:{guess:35,rows:[],fixed:false},
  buttons:[['draw',t('Sortear 100 partidas','Draw 100 games')],['fixed',t('Prêmio fixo','Fixed interval')]],
  ranges:[['guess',t('Sua previsão','Your guess'),0,100]],
  change(s,k){
    if(k==='guess')return;
    s.fixed=k==='fixed';
    s.rows=Array.from({length:100},()=>{
      let run=0,longest=0;
      for(let i=1;i<=16;i++){
        run=(s.fixed?i%4===0:Math.random()<.25)?0:run+1;
        longest=Math.max(longest,run);
      }
      return longest;
    });
  },
  view({guess,rows,fixed}){
    const n=rows.filter(x=>x>=4).length;
    return [times(100,i=>dot(19+(i%20)*17,23+20*Math.floor(i/20),6,rows[i]>=4?gold:rows.length?blue:rail))+
      label(180,142,t('Previsão','Prediction')+' · '+guess+' / 100'),
      rows.length?t(`${n} de 100 em amarelo. `,`${n} of 100 in yellow. `)+(fixed?t('No máximo três falhas entre prêmios.','At most three misses between prizes.'):
        t('Com 25% de chance a cada vez, a sequência pode começar em qualquer posição.','With a 25% chance each time, a streak can start anywhere.')):
        t('Cada ponto representa uma partida inteira.','Each dot stands for one complete game.')];
  }
});
