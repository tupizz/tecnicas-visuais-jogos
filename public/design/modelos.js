// Unidades públicas em ms e m. A curva contínua pode ser consultada sem
// acumular erro a cada quadro. O mesmo atraso desloca as duas bordas do gesto.
export function pista({gesto,freio,atraso,parede}){
  if(!(freio>0&&parede>=0&&atraso>=0&&gesto>=0))throw new RangeError();
  const soltar=gesto/1000;
  const acelerar=Math.min(soltar,0.5);
  const velocidade=16*acelerar;
  const antes=8*acelerar**2+velocidade*(soltar-acelerar);
  const livre=antes+velocidade**2/(2*freio);
  const contato=livre>=parede;
  const fim=Math.min(livre,parede);
  let duracao=soltar+velocidade/freio;
  if(contato){
    if(parede<=8*acelerar**2)duracao=Math.sqrt(parede/8);
    else if(parede<=antes)duracao=0.5+(parede-2)/8;
    else duracao=soltar+(velocidade-Math.sqrt(Math.max(0,velocidade**2-2*freio*(parede-antes))))/freio;
  }
  const tempo=atraso+duracao*1000;
  function posicao(ms){
    if(ms>=tempo)return fim;
    const t=Math.max(0,(ms-atraso)/1000);
    if(t<=acelerar)return 8*t*t;
    if(t<=soltar)return 2+8*(t-0.5);
    const dt=t-soltar;
    return antes+velocidade*dt-freio*dt**2/2;
  }
  return {posicao,tempo,fim,livre,contato};
}

// Cada máquina custa 6 por padrão, acrescenta 2 por turno e permanece ativa.
// A compra ocorre após o consumo, antes do descarte do excesso.
export function economia({inicial,producao,saida,investir,demora,custo=6}){
  const entregas=[];
  let saldo=inicial, maquinas=0;
  return Array.from({length:12},(_,i)=>{
    maquinas+=entregas[i]||0;
    const entrada=producao+2*maquinas;
    const pago=Math.min(saida,saldo+entrada);
    const compra=investir&&saldo+entrada-pago>=custo?custo:0;
    if(compra)entregas[i+1+demora]=1;
    const bruto=saldo+entrada-pago-compra;
    const perda=Math.max(0,bruto-40);
    saldo=bruto-perda;
    return {maquinas,entrada,pago,falta:saida-pago,compra,perda,saldo};
  });
}

// vivas[j] contém apenas caminhos que ainda não chegaram a k falhas
// consecutivas e terminam com j falhas. Somamos cada primeira ocorrência uma vez.
export function espera(p,k,n){
  const vivas=Array(k).fill(0);
  vivas[0]=1;
  let qualquer=0;
  for(let i=0;i<n;i++){
    qualquer+=vivas[k-1]*(1-p);
    const ganhou=vivas.reduce((a,b)=>a+b,0)*p;
    for(let j=k-1;j>0;j--)vivas[j]=vivas[j-1]*(1-p);
    vivas[0]=ganhou;
  }
  return {inicio:(1-p)**k,qualquer};
}

// Free flight to a landing at launch height. Only a release during ascent cuts speed.
export function salto(ms){
  const t=Math.min(.6,ms/1000);
  const h=6*t-5*t*t;
  const v=(6-10*t)/2;
  const d=(v+Math.sqrt(v*v+20*h))/10;
  return {t,h,v,d,x:3*(t+d)};
}
