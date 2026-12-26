import {estudo,sorteio,verde,gelo,ambar,rosa,azul,grau,sin,cos,PI,hypot,abs,round,floor,max,min} from './arte.js';

function pista({caixa,forma,grad,ponto,robo},x,y,cor=verde){
  caixa(0,0,720,360,grad(0,269,'#141635','#706599','#ee9e75'));
  ponto(520,114,54,'#ffdfad');
  const r=sorteio(24);
  for(let i=0;i<17;i++){
    const w=54,h=100*r()+37;
    caixa(i*46,276-h,w,h,'#2b2540');
    for(let j=0;j<4;j++)if(r()>.35)caixa(12+i*46,280-h+j*27,13,7,ambar);
  }
  caixa(0,269,720,91,'#111b2a');
  for(let i=0;i<15;i++)caixa(i*48,267,46,8,azul);
  robo(x,y,cor,1.4);
}
function bandeira({caixa,forma,linha},x,ativa){
  linha(x,142,x,268,'white',5);
  forma(ativa?verde:ambar,x,142,x+65,154,x+45,170,x+65,188,x,180);
}
// Busca no grafo de regiões convexas. Cada porta liga dois quadrados vizinhos.
function caminho(abertura){
  const bloqueios=new Set([14,15,26,38,50,58,69,21,33]);
  for(let j=0;j<7;j++)if(j!==abertura-1)bloqueios.add(j*12+6);
  const inicio=37,fim=46,fila=[inicio],anterior=new Map([[inicio,null]]);
  for(const atual of fila){
    if(atual===fim)break;
    for(const p of [atual+1,atual-12,atual+12,atual-1]){
      if(p<0||p>=84||abs(p%12-atual%12)>1||bloqueios.has(p)||anterior.has(p))continue;
      anterior.set(p,atual);fila.push(p);
    }
  }
  const rota=[];
  if(anterior.has(fim))for(let p=fim;p!==null;p=anterior.get(p))rota.unshift(p);
  return {bloqueios,rota};
}
export const jogo={
  loop:estudo('Passe pelas três etapas. A entrada pede o salto. A física muda a posição. Só o desenho leva a nova pose à tela.', ['Etapa',1,3,'',1],
    (d,a)=>{
      pista(d,327,a===3?126:239);
      if(a===2){d.borda(292,88,70,74,ambar,4);d.seta(327,204,327,169,ambar,4)}
      for(let i=0;i<3;i++){
        const x=15+232*i;
        d.caixa(x,18,218,51,i+1===a?verde:'#24293e');
        d.texto(['1 · Entrada','2 · Física','3 · Desenho'][i],x+109,51,i+1===a?'#071820':gelo,23,'center');
      }
      return [a,'de 3',['Comando recebido','Nova posição em memória','Salto visível'][a-1]];
    },{acao:'Avançar'}),
  colisao:estudo('Escolha que camadas bloqueiam o jogador. A linha termina no primeiro obstáculo aceito pela máscara.', ['Máscara',1,3,'',0],
    (d,a)=>{
      const {caixa,linha,texto,borda}=d,x=a&1?220:a&2?455:645;
      pista(d,x,235);
      for(let k=0;k<2;k++){
        const u=251+k*235,cor=k?rosa:azul;
        for(let i=0;i<4;i++)caixa(u,116+38*i,42,35,cor+((a&(1<<k))?'ff':'42'));
        borda(u,116,42,149,cor,3);caixa(u-69,49,180,44,'#17192c');texto((k?'B':'A')+' · '+(a&(1<<k)?'para':'passa'),u+21,79,gelo,24,'center');
      }
      linha(41,259,x,259,verde,6);
      return [a.toString(2).padStart(2,'0'),'máscara B A',['Passa pelas duas','Para em A','Para em B','Encontra A primeiro'][a]];
    },{nomes:['Nenhuma','A','B','A e B']}),
  raio:estudo('Mire entre os alvos. A consulta termina no primeiro contato, mesmo que outro alvo esteja logo atrás.', ['Mira',-9,31,'°',-31],
    ({ponto,linha,grade,robo,texto},a)=>{
      grade();const u=cos(a*grau),v=sin(a*grau),org=61;
      const objetos=[[274,139,50],[427,243,49],[575,99,69],[611,255,32]];
      let t=min((710-org)/u,176/abs(v)),acerto=-1;
      objetos.forEach(([x,y,r],i)=>{
        const dx=x-org,dy=y-180,l=dx*u+dy*v,h=r*r-(dx*v-dy*u)**2;
        if(h>=0&&l-Math.sqrt(h)<t){t=l-Math.sqrt(h);acerto=i}
      });
      objetos.forEach(([x,y,r],i)=>{
        ponto(x,y,r,acerto===i?ambar:azul);ponto(x,y,r-6,'#142738');texto('ABCD'[i],x,y+9,gelo,26,'center');
      });
      linha(org,180,org+t*u,180+t*v,verde,5);ponto(org+t*u,180+t*v,9,'white');robo(39,180);
      return [round(t),'unidades',acerto<0?'Sem contato':'Primeiro alvo · '+'ABCD'[acerto]];
    }),
  pool:estudo('Dispare em sequência. Há quatro projéteis na reserva. O quinto tiro recupera o primeiro, que já terminou a viagem.', ['Disparos',1,12],
    ({caixa,linha,texto,robo,ponto,grade},a)=>{
      grade();robo(63,177,verde,1.5);
      for(let i=0;i<4;i++){
        const y=56+i*82,idade=((a-i-1)%4+4)%4,ativo=i<a;
        caixa(131,y-31,116,59,ativo?'#245247':'#293141');texto('ID '+(i+1),189,y+8,ativo?verde:gelo,25,'center');
        linha(261,y,655,y,'#456274');
        if(ativo){
          const x=297+idade*111;
          linha(x-33,y,x,y,ambar,6);ponto(x,y,13,ambar);texto(a-idade,x,y-17,'white',20,'center');
        }
      }
      return [max(0,a-4),'reutilizações',a===0?'Reserva pronta':'Último tiro usou o ID '+((a-1)%4+1)];
    },{acao:'Disparar'}),
  fsm:estudo('Avance o encontro. Quando o alvo entra no alcance, o guarda muda de estado. Ao perder a pista, volta ao posto.', ['Momento',1,5,'',1],
    (d,a)=>{
      const x=[0,595,382,278,649,649][a],g=[0,133,152,235,197,133][a];
      pista(d,g,231);d.robo(x,234,ambar,1.25);
      d.linha(132,285,132,316,verde,6);d.texto('Posto',132,342,gelo,23,'center');
      d.linha(g,174,g+259,174,verde,2);
      d.linha(g+259,165,g+259,181,verde,4);
      if(a===4)d.seta(g,112,130,112,ambar,6);
      d.texto(['','Patrulha','Perseguição','Perseguição','Retorno','Patrulha'][a],360,58,gelo,29,'center');
      return [abs(g-x),'distância ao alvo','Alcance de 260 unidades'];
    },{acao:'Avançar'}),
  navmesh:estudo('Mude a abertura na barreira. O robô procura a menor sequência de regiões livres até a bandeira. Veja por onde ainda é possível passar.', ['Passagem na linha',4,7,'',1],
    ({caixa,borda,linha,robo,forma,ponto},a,b,m)=>{
      const {bloqueios,rota}=caminho(a),xy=i=>[118+44*(i%12),48+44*floor(i/12)];
      for(let i=0;i<84;i++){
        const [x,y]=xy(i),travado=bloqueios.has(i);
        caixa(x-22,y-22,44,44,travado?i%12===6?ambar:'#38465c':'#14514a');
        if(m||travado)borda(x-22,y-22,44,44,'#101722');
        if(m&&!travado)linha(x-22,y-22,x+22,y+22,'#20675c',1);
      }
      for(let i=1;i<rota.length;i++){
        linha(...xy(rota[i-1]),...xy(rota[i]),verde,5);
        ponto(...xy(rota[i]),5,'white');
      }
      robo(...xy(37),gelo,.85);
      const [x,y]=xy(46);linha(x,y,x,y-38,'white',4);forma(rosa,x,y-38,x+32,y-28,x,y-17);
      return [max(0,rota.length-1),'passagens',rota.length?'Malha simplificada em quadrados':'Destino bloqueado'];
    },{modo:'Regiões',iniciarModo:true}),
  checkpoint:estudo('Ative a bandeira, ande, caia e reapareça. Repita sem salvar para ver a diferença no ponto de retorno.', ['Etapa',1,5,'',1],
    (d,a,b,m)=>{
      const salvo=!m&&a>=2;
      const x=[0,89,313,493,589,salvo?313:89][a];
      pista(d,x,a===4?320:235,verde);
      d.caixa(548,267,91,96,'#070817');if(a===4)d.robo(589,321,rosa,1.35);
      bandeira(d,313,salvo);d.texto(['','Início',salvo?'Ponto salvo':'Sem salvar','Avanço','Queda','Retorno'][a],360,71,'white',27,'center');
      d.texto('A',88,321,gelo);d.texto('B',305,321,salvo?verde:gelo);
      return [salvo?'B':'A','ponto de retorno','Estado simulado em memória'];
    },{modo:'Ignorar bandeira',acao:'Avançar'})
};
