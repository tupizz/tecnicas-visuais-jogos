import {pista,economia,espera} from './modelos.js';

const br=document.documentElement.lang==='pt-BR';
const l=(en,pt)=>br?pt:en;
const grupo=document.querySelector('[data-ensaio]');
const form=grupo.querySelector('form');
const campo=id=>form.elements.namedItem(id);
const figura=grupo.querySelector('.figura');
const medidas=grupo.querySelector('.medidas');
const historico=grupo.querySelector('.historico');
const num=(x,casas=2)=>x.toLocaleString(br?'pt-BR':'en-US',{maximumFractionDigits:casas});
const pct=x=>x>0&&x<.0001?'&lt;0.01%'.replace('.',br?',':'.'):num(x*100)+'%';
const valor=(nome,leitura)=>`<div><span>${nome}</span><strong>${leitura}</strong></div>`;
const repetir=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=arte=>`<svg viewBox="0 0 600 240" width="600" height="240" xmlns="http://www.w3.org/2000/svg">${arte}</svg>`;
const texto=(x,y,s,cor='#ffffff')=>`<text x="${x}" y="${y}" fill="${cor}">${s}</text>`;
const a='#ffce87', b='#51f7bd';
function tabela(titulo,colunas,linhas){
  const deslocamento=historico.firstElementChild?.scrollLeft||0;
  historico.innerHTML=`<div tabindex="0" role="region" aria-label="${titulo}"><table>
    <caption>${titulo}</caption>
    <thead><tr>${colunas.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${linhas.map(([primeiro,...resto])=>`<tr><th scope="row">${primeiro}</th>${resto.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  historico.firstElementChild.scrollLeft=deslocamento;
}

function oficina(opcoes){
  const serie=economia(opcoes);
  const reserva=economia({...opcoes,investir:false});
  const linha=(dados,cor,traco)=>`<polyline fill="none" stroke="${cor}" stroke-width="4" stroke-dasharray="${traco}"
    points="46,${200-opcoes.inicial*4} ${dados.map(({saldo},i)=>[46+(i+1)*44,200-saldo*4].join(',')).join(' ')}"/>`;
  figura.innerHTML=svg(
    repetir(5,i=>`<path stroke="#425067" d="M46 ${200-i*40}h528"/>`+texto(8,206-i*40,i*10))+
    repetir(13,i=>texto(41+44*i,228,i))+
    texto(46,22,'A · '+l('Save','Poupar'),a)+texto(290,22,'B · '+l('Your rule','Sua regra'),b)+
    linha(serie,b,'none')+linha(reserva,a,'8 6')+
    serie.map(({saldo},i)=>`<circle cx="${90+i*44}" cy="${200-saldo*4}" r="5" fill="${b}"/>`).join(''));
  const total=k=>serie.reduce((s,t)=>s+t[k],0);
  medidas.innerHTML=valor(l('A · Final stock','A · Saldo final'),reserva.at(-1).saldo)+
    valor(l('B · Final stock','B · Saldo final'),serie.at(-1).saldo)+valor(l('B · Unmet','B · Faltou'),total('falta'))+
    valor(l('B · Discarded','B · Descarte'),total('perda'));
  tabela(l('Stock by turn · B transactions','Estoque por turno · Movimentações de B'),
    l(['Turn','A stock','Active','In','Spent','Unmet','Buy','Lost','B stock'],
      ['Turno','Saldo A','Ativas','Entrou','Saiu','Faltou','Compra','Perda','Saldo B']),
    serie.map((t,i)=>[i+1,reserva[i].saldo,t.maquinas,t.entrada,t.pago,t.falta,t.compra,t.perda,t.saldo]));
  campo('demora').disabled=!opcoes.investir;
}

function premios({intervalo:n,sequencia:k}){
  const p=1/n;
  const {inicio,qualquer}=espera(p,k,16);
  const dados=Array.from({length:16},(_,i)=>[i+1,Number(i+1<n),(1-p)**(i+1)]);
  const barra=(x,v,cor)=>`<rect x="${x}" y="${202-v*150}" width="12" height="${v*150}" fill="${cor}"/>`;
  figura.innerHTML=svg(texto(20,28,'A · '+l('Every ','A cada ')+n,a)+texto(305,28,'B · '+pct(p),b)+
    `<path stroke="#8191a5" d="M15 202H585"/><path stroke="#48546b" d="M15 52H585M15 127H585"/>
    <rect x="${14+(k-1)*36}" y="42" width="35" height="195" fill="none" stroke="#fff"/>`+
    dados.map(([i,u,v])=>barra(i*36-18,u,a)+barra(i*36-4,v,b)+texto(i*36-11,228,i)).join(''));
  medidas.innerHTML=valor(l('A · First ','A · Primeiras ')+k,pct(Number(k<n)))+
    valor(l('B · First ','B · Primeiras ')+k,pct(inicio))+
    valor(l('A · Anywhere','A · Em qualquer ponto'),pct(Number(k<n)))+
    valor(l('B · Anywhere','B · Em qualquer ponto'),pct(qualquer));
  tabela(l('Still waiting for the first prize','Ainda sem o primeiro prêmio'),[l('Attempts','Tentativas'),'A','B'],
    dados.map(([i,u,v])=>[i,pct(u),pct(v)]));
}

const x=m=>50+32*m;
function faixa(y,letra,cor){
  return `<g transform="translate(0 ${y})">
    <path fill="#243449" d="M0 0H600V60H0Z"/>
    <path stroke="#8090a0" stroke-width="2" stroke-dasharray="13 8" d="M0 30H600"/>
    ${texto(12,37,letra,cor)}
    <g class="veiculo">
      <path fill="#07101f" d="M-22 41h26v5h-26z"/>
      <path fill="${cor}" d="M-26 21h8l5-7h8l7 9 2 12h-30z"/>
      <path fill="#1c3556" d="M-16 22l5-6h5l4 6z"/>
      <path fill="#fff" d="M1 26h3v5H1z"/>
      <circle cx="-19" cy="36" r="5" fill="#101421" stroke="#c6d0dd"/>
      <circle cx="-2" cy="36" r="5" fill="#101421" stroke="#c6d0dd"/>
    </g>
    <path class="marca" fill="none" stroke="#fff092" stroke-width="4" d="M-11 8l-8-10m18 9V-6m-29 17 12 5"/>
  </g>`;
}
function garagem(){
  const dirigir=campo('segurar');
  const reduzir=matchMedia('(prefers-reduced-motion: reduce)');
  figura.innerHTML=svg(`<defs><linearGradient id="ceu" x2="0" y2="1">
    <stop stop-color="#625088"/><stop offset="1" stop-color="#ffb47a"/></linearGradient></defs>
    <path fill="url(#ceu)" d="M0 0H600V70H0Z"/><circle cx="460" cy="39" r="21" fill="#ffedba"/>
    <path fill="#614468" d="M0 37L57 12 140 57 222 25 345 58 396 39 480 62 564 18 600 34V70H0Z"/>
    <path fill="#26324c" d="M0 48l78 11 34-17 48 18 46-10 88 12 54-9 112 10 89-26 51 18v19H0Z"/>
    ${faixa(70,'A',a)}${faixa(139,'B',b)}
    <path stroke="white" stroke-width="2" stroke-dasharray="3 5" d="M306 55V207"/>
    <path fill="white" d="M297 46h18l-9 10z"/>
    <path class="barreira" stroke="#ff996f" stroke-width="9" d="M9 64V201"/>
    ${repetir(9,i=>texto(x(i*2)-6,228,i*2))}${texto(586,228,'m')}`);
  const carros=figura.querySelectorAll('.veiculo');
  const marcas=figura.querySelectorAll('.marca');
  const barreira=figura.querySelector('.barreira');
  let quadro,ativo,config,modelos;
  function preparar(o){
    config=o;
    modelos=[pista({...o,freio:8,atraso:0}),pista(o)];
    barreira.setAttribute('transform',`translate(${x(o.parede)} 0)`);
  }
  function desenhar(t){
    modelos.forEach((m,i)=>{
      const pos=`translate(${x(m.posicao(t))} 0)`;
      carros[i].setAttribute('transform',pos);
      marcas[i].setAttribute('transform',pos);
      marcas[i].style.display=config.sinal&&m.contato&&t>=m.tempo?'':'none';
    });
  }
  function resultado(){
    medidas.innerHTML=modelos.map((m,i)=>valor((i?'B':'A')+' · '+(m.contato?l('Contact','Contato'):l('Stop','Parada')),
      num(m.fim)+' m <small>'+num(m.tempo,0)+' ms</small>')).join('');
  }
  function cancelar(){
    cancelAnimationFrame(quadro);
    ativo=null;
    dirigir.removeAttribute('data-ativo');
  }
  function atualizar(o){
    cancelar();
    preparar(o);
    desenhar(Infinity);
    resultado();
  }
  function tocar(inicio){
    const fim=Math.max(...modelos.map(m=>m.tempo));
    function animar(){
      const t=performance.now()-inicio;
      if(reduzir.matches||t>=fim){
        desenhar(Infinity);
        resultado();
        return;
      }
      desenhar(t);
      quadro=requestAnimationFrame(animar);
    }
    animar();
  }
  function soltar(chave){
    if(ativo?.chave!==chave)return;
    const {inicio}=ativo;
    const duracao=Math.min(1500,Math.round(performance.now()-inicio));
    cancelar();
    campo('gesto').value=duracao;
    preparar(ler());
    medidas.textContent=l('Released after ','Comando encerrado em ')+num(duracao,0)+' ms';
    tocar(inicio);
  }
  function pressionar(chave){
    if(ativo)return;
    cancelar();
    const inicio=performance.now();
    ativo={chave,inicio};
    dirigir.dataset.ativo='';
    preparar({...config,gesto:1500});
    medidas.textContent=l('Driving. Release to brake.','Acelerando. Solte para frear.');
    function animar(){
      const t=performance.now()-inicio;
      if(t>=1500)return soltar(chave);
      if(!reduzir.matches)desenhar(t);
      quadro=requestAnimationFrame(animar);
    }
    animar();
  }
  const parar=()=>atualizar(ler());
  dirigir.oncontextmenu=e=>e.preventDefault();
  dirigir.onpointerdown=e=>{
    if(e.button||!e.isPrimary||ativo)return;
    dirigir.setPointerCapture(e.pointerId);
    pressionar(e.pointerId);
  };
  dirigir.onpointerup=e=>soltar(e.pointerId);
  dirigir.onlostpointercapture=dirigir.onpointercancel=e=>{if(ativo?.chave===e.pointerId)parar()};
  dirigir.onkeydown=e=>{
    if([' ','Enter'].includes(e.key)){
      e.preventDefault();
      if(!e.repeat)pressionar(e.key);
    }
  };
  dirigir.onkeyup=e=>soltar(e.key);
  // Ativação por tecnologia assistiva sem eventos de tecla ou ponteiro.
  dirigir.onclick=e=>{if(e.detail===0&&!ativo)campo('repetir').click()};
  dirigir.onblur=()=>{if(ativo)parar()};
  window.addEventListener('blur',parar);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)parar()});
  campo('repetir').onclick=()=>{
    cancelar();
    preparar(ler());
    medidas.textContent=l('Replaying ','Repetindo ')+num(config.gesto,0)+' ms';
    tocar(performance.now());
  };
  return atualizar;
}

function ler(){
  const valores={};
  for(const el of form.querySelectorAll('input')){
    if(el.type==='checkbox')valores[el.id]=el.checked;
    else{
      el.setAttribute('aria-valuetext',el.value+el.dataset.unidade);
      form.querySelector(`output[for="${el.id}"]`).value=el.value+el.dataset.unidade;
      valores[el.id]=el.valueAsNumber;
    }
  }
  return valores;
}
const atualizar=({pista:garagem,economia:()=>oficina,sorte:()=>premios})[grupo.dataset.ensaio]();
form.oninput=()=>atualizar(ler());
campo('zerar').onclick=()=>{form.reset();atualizar(ler())};
atualizar(ler());
form.hidden=false;
