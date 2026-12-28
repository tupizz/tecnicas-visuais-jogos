// O gráfico de leitura no GitHub usa as mesmas regras da pista.
import { salto } from './dados.js';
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

// A point mass at 6 m/s upwards and 3 m/s horizontally under gravity of 10 m/s².
export function trajetorias(){
  function curva(t){
    const {h,v,d}=salto(t*1000);
    const x=18+255*t,y=145-70*h;
    return `M18 145 Q${18+127.5*t} ${145-210*t} ${x} ${y} Q${x+127.5*d} ${y-35*v*d} ${x+255*d} 145`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="16" viewBox="0 0 340 184" width="340" height="184" aria-hidden="true">
      <rect width="340" height="184" fill="#102139"/>
      <path d="M18 145H230.5" stroke="#82949e" stroke-dasharray="3 4"/>
      <path d="M0 145H18V158M230.5 158V145H340" fill="none" stroke="#eef6fa" stroke-width="3"/>
      <path d="${curva(.24)}" fill="none" stroke="#70efbb" stroke-width="3"/>
      <path d="${curva(.06)}" fill="none" stroke="#ffc172" stroke-dasharray="6 3" stroke-width="3"/>
      <text x="115" y="34" fill="#70efbb">240 ms</text>
      <text x="78" y="130" fill="#ffc172">60 ms</text>
      <text x="230.5" y="175" fill="#eef6fa" text-anchor="middle">${l('Ledge at 2.50 m','Borda a 2,50 m')}</text>
    </svg>`;
}
export const legendaSalto=l('The 60 ms tap falls 38 cm short of the 2.50 m ledge. The 240 ms press clears it by 30 cm.',
      'Com 60 ms, faltam 38 cm para alcançar a borda a 2,50 m. Com 240 ms, a esfera pousa 30 cm além dela.');
