import {lab} from './lab.js';
import {t} from './ui.js';
import {label,line,dot,rect,group,times,blue,gold,mint,white} from './cena.js';

const choices=[
  ['test',t('Testar com quem nunca jogou','Test with first-time players')],
  ['art',t('Finalizar a cena','Finish the art')],
  ['copy',t('Cronometrar uma nova rota','Time a new route')]
];
lab('sellers-12',{
  goal:t('Um barco resgata um passageiro. Você tem dois dias para decidir se cria mais vinte rotas. Escolha até duas tarefas de um dia. Toque de novo para trocar.',
    'A boat rescues a passenger. You have two days to decide whether to build twenty more routes. Pick up to two one-day tasks. Tap again to remove one.'),
  initial:{plan:[],full:false},buttons:choices,
  controls({plan},button){
    for(const [key,name] of choices){
      const on=plan.includes(key);
      button(key).setAttribute('aria-pressed',on);
      button(key).textContent=(on?'✓ ':'')+name;
    }
  },
  change(s,key){
    const idx=s.plan.indexOf(key);
    s.full=idx<0&&s.plan.length===2;
    if(idx>=0)s.plan.splice(idx,1);
    else if(!s.full)s.plan.push(key);
  },
  view({plan,full}){
    const art=plan.includes('art'),test=plan.includes('test'),copy=plan.includes('copy');
    const course='M-5 96H77Q110 96 110 65T150 34H203'+(copy?'Q246 34 246 65T290 96H366':'');
    const boat=group(58,95,0,'<path d="M-17 -9H6L19 0L6 9H-17Z" fill="#ffda87"/>'+rect(-11,-6,14,12,'#173650'));
    const picture=(art?rect(0,0,360,120,'#2e664e')+times(20,i=>dot(i*20,12+(i%3)*6,9,'#448864')):'')+
      line(course,art?'#debe87':'#47617d',55)+line(course,art?'#206e91':'#22334d',46)+line(course,blue,2,'6 6')+
      boat+dot(165,35,9,gold)+dot(165,35,5,'#173650')+
      (test?rect(5,10,97,26,'#102139')+label(53,28,t('1ª tentativa','First try'),mint,'middle',14):'')+
      choices.map(([k],i)=>label(60+120*i,148,(plan.includes(k)?'✓ ':'')+[t('Resgate','Rescue'),t('Arte','Art'),t('Tempo','Time')][i],plan.includes(k)?mint:white,'middle',14)).join('');
    const proof=[
      test?t('Observe se alguém volta sem ajuda para o segundo resgate.','Watch who returns for a second rescue.'):t('Ainda falta observar quem joga pela primeira vez.','First-time players remain untested.'),
      copy?t('O tempo de criar uma rota ajuda a estimar o trabalho das outras.','Use the new route’s build time to estimate the workload.'):t('Ainda falta medir quanto tempo leva criar outra rota.','You still need to time how long it takes to build a route.'),
      art&&test?t('Compare se avistam o passageiro nas duas versões.','Compare whether players spot the passenger in both versions.'):art?t('A arte pronta não comprova que alguém viu o passageiro.','Finished art alone cannot show that anyone saw the passenger.'):t('Falta conferir se a arte final deixa o passageiro à vista.','The passenger’s visibility in the finished art remains untested.')
    ];
    return [picture,(full?t('Toque em uma tarefa marcada com ✓ para liberar um dia. Depois escolha a outra. ','Tap a task marked ✓ to free a day. Then choose the other one. '):'')+
      plan.length+t('/2 dias. ','/2 days. ')+proof.join(' ').trim()];
  }
});
