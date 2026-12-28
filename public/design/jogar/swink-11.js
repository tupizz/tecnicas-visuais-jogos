import {t} from './ui.js';
import {lab} from './lab.js';
import {car,line,rect,label,gold,mint,red,rail} from './cena.js';

lab('swink-11',{
  goal:t('Você tem 5 peças no depósito. Leve o que falta para comprar uma máquina de 6. No atalho, o carro raspa no muro.',
    'You have 5 parts in storage. Deliver enough to buy a machine for 6. The shortcut brushes a wall.'),
  initial:{route:null,cargo:1,loss:1},
  buttons:[['fast',t('Atalho · 8 s','Shortcut · 8 s')],['safe',t('Estrada · 12 s','Road · 12 s')]],
  ranges:[['cargo',t('Carga','Cargo'),1,3],['loss',t('Perda se raspar','Scrape cost'),0,3]],
  change(s,k){if(k==='fast'||k==='safe')s.route=k},
  duration:()=>1200,
  view({route,cargo,loss},p){
    const fast=route==='fast',cost=fast?Math.min(loss,cargo):0,total=5+cargo-cost;
    const n=route?p:0;
    return [line('M32 84Q177 -34 325 84',fast?gold:rail,12)+line('M32 84V135H325V84',route==='safe'?mint:rail,12)+
      rect(168,11,23,15,red)+label(236,43,'−'+loss,red)+
      car(32+293*n,fast?84-236*n*(1-n):84+51*Math.min(1,n*8,(1-n)*8))+
      label(180,88,route?`5 + ${cargo} − ${cost} = ${total}`:'5 / 6'),
      !route?t('Escolha uma rota para levar a carga.','Choose a route to deliver the cargo.'):
        `${fast?8:12} s · ${total}/6. `+(total>=6?t('A carga que chegou basta para comprar.','Enough cargo arrived to buy the machine.'):
          t('O tempo ganho custou a compra.','Time saved cost you the purchase.'))];
  }
});
