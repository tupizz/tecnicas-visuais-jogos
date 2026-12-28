import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {line,dot,group,label,gold,blue,white,rail} from './cena.js';

lab('swink-12',{
  goal:t('O drone desliza para leste a 4 m/s. Vire a frente e dê um impulso de 2 m/s. Compare a seta azul com o rumo amarelo após um segundo.',
    'The drone drifts east at 4 m/s. Turn its nose and add a 2 m/s push. Compare blue heading with yellow travel after a second.'),
  initial:{angle:0,vx:4,vy:0},
  buttons:[['turn',t('Girar 90°','Turn 90°')],['push',t('Dar impulso','Thrust')]],
  ranges:[['angle',t('Direção','Heading'),-180,180,15,'°']],
  change(s,k){
    if(k==='turn')s.angle=(s.angle+270)%360-180;
    if(k==='push'){s.vx+=2*Math.cos(s.angle*Math.PI/180);s.vy+=2*Math.sin(s.angle*Math.PI/180)}
  },
  duration:()=>650,
  view({angle,vx,vy},p){
    const speed=Math.hypot(vx,vy),unit=60/Math.max(5,speed),x=180+vx*unit*p,y=85-vy*unit*p;
    return [line('M30 85H330M180 13V153',rail,2,'4 5')+line(`M180 85L${x} ${y}`,gold,4)+dot(180,85,5,gold)+
      group(x,y,-angle,dot(0,0,12,white)+dot(0,0,8,'#264560')+line('M0 0H31L23 -6M31 0L23 6',blue,4))+
      label(15,23,fmt(speed)+' m/s',gold,'start')+label(341,80,t('L','E'),blue),
      t(`Leste · ${fmt(vx)} m. Norte · ${fmt(vy)} m. Velocidade · ${fmt(speed)} m/s. Só o impulso muda o movimento.`,
        `East · ${fmt(vx)} m. North · ${fmt(vy)} m. Speed · ${fmt(speed)} m/s. Only thrust changes motion.`)];
  }
});
