import {mount,btn,t,reset} from './ui.js';
import {run,workshop} from './oficina.js';

mount('sellers-1',root=>{
  let n=0,buy=true,extra=false;
  root.innerHTML=`<p>${t('Cada oficina faz 4 peças e entrega 4 por rodada. Se sobram 6, ela troca essas peças por uma máquina. A partir da próxima rodada, a máquina faz mais 2 peças por vez.',
    'Each shop makes 4 parts and ships 4 per round. With 6 left, it trades them for a machine. Starting next round, each machine makes 2 extra parts.')}</p>
    <div class="shops"></div>
    <div class="actions">${btn('go','',true)}${reset}</div>
    <p role="status"></p>
    <div class="actions">${btn('save','')}${btn('extra','')}</div>`;
  const button=id=>root.querySelector('[data-act="'+id+'"]');
  function draw(){
    const a=extra?6:5;
    root.querySelector('.shops').innerHTML=workshop(t('Oficina azul','Blue shop'),a,run(a,buy),n,'#84d9ff')+
      workshop(t('Oficina amarela','Yellow shop'),6,run(6,buy),n);
    button('go').textContent=n===12?t('Jogar de novo','Play again'):t('Avançar rodada ','Play round ')+(n+1)+' →';
    button('save').textContent=buy?t('Jogar sem comprar','Play without buying'):t('Voltar a comprar','Buy again');
    button('extra').textContent=extra?t('Azul começa com 5','Start blue at 5'):t('Dar 1 peça à azul','Give blue 1 part');
    const why=n>1&&run(6,buy)[n-1].compra?
      t('A nova máquina custou 6 peças e começa a trabalhar na próxima rodada.','The new machine cost 6 parts and starts working next round.'):!n?(!buy?t('Agora as duas guardam as peças.','Both shops will keep their parts.'):
        extra?t('Agora as duas começam com 6.','Both shops now start with 6.'):t('Quem consegue comprar na primeira rodada?','Who can afford a machine in round one?')):
      !buy?t('Sem compras, as entregas consomem toda a produção.','Without purchases, shipments use up all production.'):
      n===1?(extra?t('As duas gastaram 6. Cada máquina começa a produzir na rodada 2.','Both spent 6. Each machine starts work in round 2.'):
        t('Só a amarela tinha 6 peças. Gastou todas na máquina. A azul ficou a uma peça da compra.','Only yellow had 6 parts. It spent them all on the machine. Blue was one short.')):
      (extra?t('Com a mesma largada, as duas crescem juntas.','With the same start, both grow together.'):
        t('A azul faz só o que entrega. A amarela guarda a produção extra até poder comprar de novo.','Blue makes just enough to ship. Yellow saves the extra parts until it can buy again.'));
    root.querySelector('[role=status]').textContent=(n?t('Rodada ','Round ')+n+' · ':'')+why;
  }
  root.onclick=e=>{
    switch(e.target.dataset.act){
      case 'go': n=n===12?0:n+1;break;
      case 'save': buy=!buy;n=0;break;
      case 'extra': extra=!extra;n=0;break;
      case 'reset': buy=true;extra=false;n=0;break;
      default:return;
    }
    draw();
  };
  draw();
});
