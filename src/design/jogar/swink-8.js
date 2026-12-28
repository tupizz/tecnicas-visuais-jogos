import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,line,rect,label,road,gold,blue} from './cena.js';

lab('swink-8',{
  goal:t('Passe por uma abertura com um carro de 2 m. Procure mais tempo para virar sem alargar o portão.',
    'Take a 2 m car through a gap. Find more time to turn without widening the gate.'),
  initial:{speed:8,gate:3,look:4},
  buttons:[['reveal',t('Ver 8 m antes','See 8 m ahead')],['near',t('Ver 4 m antes','See 4 m ahead')]],
  ranges:[['speed',t('Velocidade','Speed'),4,16,1,' m/s'],['gate',t('Abertura','Opening'),2,6,.5,' m']],
  change(s,k){if(k==='reveal'||k==='near')s.look=k==='near'?4:8},
  duration:s=>1000*s.look/s.speed,
  view({speed,gate,look},p){
    const x=40+32*look;
    return [road()+rect(x,35,13,46-5*gate,blue)+rect(x,81+5*gate,13,46-5*gate,blue)+
      car(40+32*look*p,81)+label(40,26,speed+' m/s')+label(x,26,gate+' m',blue)+
      line(`M40 135H${x}`,gold)+label(40+16*look,155,look+' m',gold),
      t(`${fmt(look/speed)} s para virar. Sobram ${fmt((gate-2)/2)} m de cada lado. A velocidade muda o prazo, a abertura muda a folga.`,
        `${fmt(look/speed)} s to turn. ${fmt((gate-2)/2)} m on each side. Speed changes the deadline. Width changes clearance.`)];
  }
});
