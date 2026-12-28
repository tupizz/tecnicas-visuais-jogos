import {mount,btn,t,reset} from './ui.js';
import {run} from './oficina.js';

mount('saldo',root=>{
  let n=0,mode=0;
  const cases=[
    [8,4,4,true,t('Você tem 8 peças. Faça 4, entregue 4 e compre uma máquina por 6. Quantas ficam?','You have 8 parts. Make 4, ship 4 and buy a machine for 6. How many are left?')],
    [0,0,4,false,t('O estoque está vazio e a fábrica parou. Ainda chegam 4 pedidos por rodada.','The stockroom is empty and production has stopped. Orders still come in for 4 parts per round.')],
    [40,4,0,false,t('Só cabem 40 peças e o depósito está cheio. Faça mais 4 por rodada, sem pedidos.','All 40 slots are full. Make 4 more parts each round with no orders.')]
  ];
  root.innerHTML=`<p></p><div class="ledger"></div><div class="actions">${btn('go','',true)}${reset}</div>
    <p role="status"></p><div class="actions">${btn('empty',t('Parar a fábrica','Stop production'))}${btn('full',t('Encher o depósito','Fill the stockroom'))}</div>`;
  function draw(){
    const [stock,make,ship,buy,intro]=cases[mode];
    const rows=run(stock,buy,0,make,ship).slice(0,n);
    const row=rows.at(-1);
    const total=rows.reduce((sum,r)=>sum+r.perda+r.falta,0);
    root.querySelector('p').textContent=intro;
    const entries=[[t('Início','Opening'),rows.at(-2)?.saldo??stock],[t('Feitas','Made'),row?'+'+row.entrada:'?'],
      [t('Entregues','Shipped'),row?'−'+row.pago:'?'],[mode===2?t('Descarte','Waste'):t('Compra','Spent'),row?'−'+(row.compra+row.perda):'?']];
    root.querySelector('.ledger').innerHTML=entries.map(([key,v])=>`<span>${key}<b>${v}</b></span>`).join('')+
      `<span>${t('Estoque','Stock')}<b data-stock>${row?.saldo??stock}</b></span>`;
    root.querySelector('[data-act=go]').textContent=n===12?t('Jogar de novo','Play again'):t('Avançar rodada ','Play round ')+(n+1)+' →';
    root.querySelector('[role=status]').textContent=!n?t('Confira a conta de cada rodada.','Follow the numbers each round.'):
      mode?t('Rodada ','Round ')+n+' · '+total+(mode===1?t(' pedidos sem entrega até agora.',' unfilled orders so far.'):t(' peças descartadas até agora.',' parts discarded so far.')):
      `${t('Em operação','Running')} · ${row.maquinas}. ${row.compra?t('A nova máquina começa na rodada ','The new machine starts in round ')+(n+1)+'.':t('Cada máquina acrescenta 2 peças.','Each machine adds 2 parts.')}`;
  }
  root.onclick=e=>{
    const action=e.target.dataset.act;
    if(!action)return;
    if(action==='go')n=(n+1)%13;
    else{mode=action==='empty'?1:action==='full'?2:0;n=0}
    draw();
  };
  draw();
});
