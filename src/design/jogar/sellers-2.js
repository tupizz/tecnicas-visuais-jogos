import {lab} from './lab.js';
import {run} from './oficina.js';
import {t} from './ui.js';
import {label,line,dot,rect,times,blue,gold} from './cena.js';

lab('sellers-2',{
  goal:t('Você tem 6 peças. A oficina faz 4 e entrega 4 por turno. Sempre que sobram 6, compra uma máquina que fará mais 2 por turno. Atrase a entrega e acompanhe a segunda compra.',
    'Start with 6 parts. The shop makes 4 and ships 4 per turn. Whenever 6 remain, it buys a machine that makes 2 extra each turn. Delay delivery and follow the second order.'),
  initial:{turn:0,wait:0,until:false},
  buttons:[['step',t('Avançar turno','Next turn')],['finish',t('Até a 2ª máquina','Run to machine 2')]],
  ranges:[['wait',t('Turnos de espera extra','Extra turns to wait'),0,2]],
  change(s,k){
    if(k==='step'){s.until=false;s.turn=s.turn%12+1}
    if(k==='finish')s.until=true;
    if(s.until)s.turn=run(6,true,s.wait).findIndex(r=>r.maquinas>=2)+1;
  },
  view({turn,wait}){
    const all=run(6,true,wait),rows=all.slice(0,turn),now=rows.at(-1);
    const orders=rows.flatMap((r,i)=>r.compra?[i+1]:[]);
    const x=i=>16+(i-1)*29.8;
    const path=times(12,i=>label(x(i+1),27,i+1,i<turn?blue:'#abc4da')+rect(x(i+1)-11,38,22,40,i<turn?'#263e54':'#1a2d46'));
    const stock=rows.map((r,i)=>label(x(i+1),64,r.saldo)).join('');
    const machines=orders.slice(0,2).map((n,i)=>{
      const y=103+i*33,c=i?gold:blue,arrival=n+wait+1;
      return line(`M${x(n)} ${y}H${x(arrival)}`,c,3,'3 3')+rect(x(n)-6,y-6,12,12,c)+
        dot(x(arrival),y,8,c)+(arrival>turn?dot(x(arrival),y,6,'#102139'):'')+
        label(x(arrival)+14,y+5,(i+1)+' · '+(arrival>turn?t('a caminho','ordered'):t('em uso','running')),c,'start',13);
    }).join('');
    const info=turn?t(`Turno ${turn}. Fez ${now.entrada}, entregou 4, gastou ${now.compra}. Estoque de ${now.saldo}. Em uso · ${now.maquinas}.`,
      `Turn ${turn}. Made ${now.entrada}, shipped 4, spent ${now.compra}. Stock left · ${now.saldo}. Running · ${now.maquinas}.`):
      t('Avance um turno para ver a primeira compra. O número em cada casa é o estoque final.','Play a turn to place the first order. Each slot shows closing stock.');
    const when=orders[1]+wait+1;
    return [path+stock+machines,info+(orders.length>1?t(` Segunda compra no turno ${orders[1]}. A máquina começa no ${when}.`,` Second order on turn ${orders[1]}. It starts on turn ${when}.`):
      orders.length?t(` A primeira máquina começa no turno ${2+wait}. Só então ela ajuda a pagar a próxima.`,` The first starts on turn ${2+wait}. Only then does it help pay for the next one.`):'')];
  }
});
