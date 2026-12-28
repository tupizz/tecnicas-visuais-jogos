import {car,line,rect,times,label,road,mint,blue,white} from './cena.js';
import {pista} from '../modelos.js';

export const scale=m=>20+20*m;
export const stop=(gesture,brake=8,delay=0,wall=16)=>pista({gesto:gesture,freio:brake,atraso:delay,parede:wall});
export function drive(sim,progress,goal=8,y=81){
  const x=scale(sim.posicao(sim.tempo*progress));
  return road(y)+times(9,i=>label(scale(i*2),y+41,2*i,i*2===goal?mint:white,undefined,13))+
    rect(scale(goal)-5,y-24,10,48,mint)+line(`M20 ${y}H${x}`,blue,3)+car(x,y);
}
