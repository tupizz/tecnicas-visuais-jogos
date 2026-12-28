import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {car,line,times,label,road,gold,blue,red,white} from './cena.js';

lab('swink-2',{
  goal:t('O carro percorre 10 cm a cada imagem do jogo. Deixe o desenho um passo atrás e compare com os 8 cm que restavam até o portão.',
    'The car moves 10 cm per game step. Delay its picture one step and compare the gap with 8 cm of clearance.'),
  initial:{frames:0},buttons:[['delay',t('Atrasar um quadro','Delay one frame')],['sync',t('Sincronizar','Sync')]],
  change(s,k){s.frames=Number(k==='delay')},
  view({frames}){
    const gap=frames*10;
    return [times(2,i=>road(48+72*i)+label(12,22+72*i,i?t('Na tela','On screen'):t('No jogo','In the game'),white,'start')+
      car(243-(i?gap*7:0),48+i*72,0,i?blue:gold))+line('M246 25V142',red,4)+
      label(346,22,fmt(frames*1000/60,1)+' ms',blue,'end'),
      t(`Diferença de ${gap} cm. `,`Difference · ${gap} cm. `)+(gap?t('A tela ainda mostra 8 cm livres quando o carro já avançou 2 cm além do portão.','The picture still shows 8 cm clear when the car is already 2 cm past the gate.'):
        t('A frente do carro passa do portão nas duas imagens.','Both pictures show the nose beyond the gate.'))];
  }
});
