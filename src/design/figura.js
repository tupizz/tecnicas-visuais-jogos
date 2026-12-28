// O gráfico de leitura no GitHub usa as mesmas regras da pista.
import { pista } from './modelos.js';
import { l } from '../textos.js';

export function figura(){
  const opcoes={gesto:750,atraso:0,parede:9};
  const faixa=(freio,y,cor,id)=>{
    const sim=pista({...opcoes,freio});
    const x=72+72*sim.fim;
    const nome=sim.contato?l('Hit','Batida'):l('Stop','Parada');
    return `<g transform="translate(0 ${y})">
    <text x="22" y="18" fill="${cor}" font-size="25">${id}</text>
    <path d="M72 10H720" stroke="#43556c" stroke-width="26"/>
    <path d="M72 10H360" stroke="${cor}" stroke-width="9"/>
    <path d="M360 10H${x}" stroke="${cor}" stroke-dasharray="7 5" stroke-width="9"/>
    <circle cx="${x}" cy="10" r="13" fill="${cor}" stroke="#101c30" stroke-width="4"/>
    <text x="750" y="18" fill="${cor}">${nome} · ${sim.fim} m</text>
    <text x="386" y="51" fill="#e1edff">${l('Brake','Freio')} · ${freio} m/s²</text>
  </g>`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="270" viewBox="0 0 960 270" font-family="monospace" font-size="22">
  <title>${l('The same press, two braking strengths','O mesmo gesto com dois freios')}</title>
  <rect width="960" height="270" rx="8" fill="#101c30"/>
  <g fill="#ffffff">
    <text x="72" y="43">${l('Start','Início')}</text>
    <text x="360" y="43" text-anchor="middle">${l('Release at','Solte em')} 750 ms</text>
    <text x="720" y="43">${l('Wall','Parede')}</text>
    <path d="M360 55V212M720 55V212" stroke="#e1edff" stroke-width="2"/>
    <text x="72" y="247">0 m</text>
    <text x="360" y="247" text-anchor="middle">4 m</text>
    <text x="720" y="247" text-anchor="middle">9 m</text>
  </g>
  ${faixa(8,82,'#ffce87','A')}
  ${faixa(6,160,'#51f7bd','B')}
</svg>
`;
}
