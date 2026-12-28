import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,times,label,gold,mint,red,white,rail} from './cena.js';

lab('sellers-8',{
  goal:t('Aperte no passo 100 e mantenha o botão até o segundo pouso. Um toque vale até o passo 106. Teste o que acontece quando cada instante vira um pedido novo.',
    'Press at step 100 and hold until the second landing. A press counts through step 106. Try treating every held step as a new request.'),
  initial:{land:106,repeat:false},
  buttons:[['repeat',t('Repetir enquanto segura','Repeat while held')],['once',t('Só o primeiro toque','First press only')]],
  ranges:[['land',t('Primeiro pouso','First landing'),101,110]],
  change(s,k){if(k!=='land')s.repeat=k==='repeat'},
  view({land,repeat}){
    const xs=i=>20+17*(i-100),jumps=repeat?2:Number(land<=106);
    const marks=[land,land+5].map((n,i)=>{
      const x=xs(n),ok=i<jumps;
      return label(x,145,n)+dot(x,114,5,ok?mint:red)+(ok?line(`M${x} 114q42 -96 85 0`,mint,3):'');
    }).join('');
    return [label(15,23,t('Pedido válido','Request valid'),gold,'start')+rect(20,34,repeat?324:102,8,gold)+
      line('M20 114H350',rail,3)+times(20,i=>dot(xs(i+100),114,2,white))+label(21,62,100,gold)+marks,
      t(`Saltos · ${jumps}. `,`Jumps · ${jumps}. `)+(repeat?t('Segurar gera outro pedido a cada passo.','Holding creates a request every step.'):
        jumps?t('O primeiro pouso usa o pedido e o apaga.','The first landing uses and clears the request.'):t('O pedido já venceu no pouso.','The request expired before landing.'))];
  }
});
