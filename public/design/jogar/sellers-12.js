import {lab} from './lab.js';
import {t} from './ui.js';
import {label,line,dot,rect,group,times,blue,gold,mint,white} from './cena.js';

const choices=[
  ['test',t('Convidar estreantes','Invite newcomers')],
  ['art',t('Finalizar a cena','Finish the art')],
  ['copy',t('Criar outra curva','Build a second bend')]
];
lab('sellers-12',{
  goal:t('O barco já faz uma curva. Você tem dois dias para decidir se vale criar mais fases. Escolha até duas tarefas de um dia. Toque de novo para trocar.',
    'Your boat can round one bend. You have two days to decide whether to make more levels. Pick up to two one-day tasks. Tap again to remove one.'),
  initial:{plan:[],full:false},buttons:choices,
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
      (test?label(258,104,t('1ª tentativa','First try'),mint):'')+
      choices.map(([k,title],i)=>label(60+120*i,148,(plan.includes(k)?'✓ ':'')+title,plan.includes(k)?mint:white,'middle',11)).join('');
    const proof=[
      test?t('Observe quem volta para o segundo resgate.','Watch who returns for a second rescue.'):t('Ainda falta observar quem joga pela primeira vez.','First-time players remain untested.'),
      copy?t('Cronometre a segunda curva.','Time the second build.'):t('O custo de repetir a curva segue em aberto.','The cost of another bend is unknown.'),
      art&&test?t('Compare se avistam o passageiro nas duas versões.','Compare whether players spot the passenger in both versions.'):art?t('A arte pronta não comprova que alguém viu o passageiro.','Finished art alone cannot show that anyone saw the passenger.'):''
    ];
    return [picture,(full?t('Retire uma tarefa para liberar um dia. ','Remove a task to free a day. '):'')+
      plan.length+t('/2 dias. ','/2 days. ')+proof.join(' ').trim()];
  }
});
