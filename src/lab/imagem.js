import {estudo,verde,gelo,ambar,rosa,azul,grau,sin,cos,PI,abs,round,floor,max,min,sqrt,limitar,decimal} from './arte.js';

function cena({caixa,grad,ponto,pinheiro,forma},p,z=0){
  caixa(0,0,720,360,p===1?'#293746':p===2?'#12141a':grad(0,260,'#184080','#fa9970'));
  ponto(530,93,49,p===1?'#374554':p===2?'#ffce79':'#fff4a2');
  forma(p===1?'#57626c':p===2?'#12141a':'#784369',0,83,228,220,372,114,566,221,720,135,720,360,0,360);
  caixa(0,248,720,112,p===1?'#88939e':p===2?'#12141a':'#235668');
  const arvores=()=>{for(let i=0;i<8;i++)pinheiro(56+i*89,265+(i%2)*38,1.4+sin(i*.9)*.63,p===1?'#c4cbd4':p===2?'#12141a':'#132739')};
  const sol=()=>{
    const x=185+z*3.45,y=166+z*.96,r=39+z*.49;
    ponto(x,y,r,p===1?'hsl(210 12% '+(32+z*.65)+'%)':rosa);
  };
  if(z&&z<66)sol();
  arvores();
  if(z>=66)sol();
}
export const imagem={
  uv:estudo('Mova a leitura horizontal. O retângulo marca a faixa do quadriculado que vai para a bandeira. Troque a escala para ver a trama esticar.', ['Início em U',15,50,'%'],
    ({caixa,forma,linha,texto,borda},u,esc)=>{
      const cor=(i,j)=>(floor(i)+floor(j))%2?'#324760':[azul,verde,ambar,rosa][floor(i/2)];
      for(let j=0;j<8;j++)for(let i=0;i<8;i++)caixa(36+33*i,43+33*j,33,33,cor(i,j));
      borda(36+u*2.64,43,esc*2.64,264,'white',5);
      linha(371,42,371,320,gelo,7);
      for(let i=0;i<75;i++)for(let j=0;j<8;j++){
        const y=73+j*24+sin(i/12)*22;
        caixa(374+4*i,y,4.2,24.5,cor(8*(u+esc*i/75)/100,j));
      }
      texto('U →',159,343);texto('V ↓',8,36);
      return [decimal(u/100),'U inicial','U final em '+decimal((u+esc)/100)];
    },{extra:['Faixa usada',42,50,'%',12]}),
  mipmaps:estudo('Afaste o piso. A metade esquerda usa uma amostra por bloco. A direita reduz o contraste quando muitos quadrados cabem no mesmo bloco.', ['Distância',10,35,'m',1],
    ({caixa,linha,texto},a,b,sem)=>{
      for(let j=0;j<61;j++){
        const d=1+(60-j)*a*.009,t=39/(d*d);
        for(let i=0;i<144;i++){
          const x=i*5,quad=(floor((i-72)*d*.24)+floor(68*d))&1;
          const fator=sem||i<72?1:limitar(t/10);
          caixa(x,54+5*j,5,5,'hsl(194 31% '+(47+(quad?29:-29)*fator)+'%)');
        }
      }
      linha(360,46,360,360,'white',4);texto('Original',180,35,gelo,23,'center');texto(sem?'Original':'Pré-filtrado',540,35,verde,23,'center');
      return [a,'m',sem?'Comparação sem filtro':'Aproximação da redução de detalhes'];
    },{modo:'Sem filtro'}),
  vertices:estudo('Levante o centro da lona. Só os pontos mudam de posição. Cada par de triângulos liga quatro pontos vizinhos.', ['Elevação',64,140,'cm'],
    ({grade,linha,ponto,forma},a,b,fio)=>{
      grade();
      const p=(x,y)=>[50+x*43+y*17,160+y*24-a*sin(x*PI/12)*sin(y*PI/6)];
      for(let j=0;j<6;j++)for(let i=0;i<12;i++){
        const u=p(i,j),v=p(i+1,j),w=p(i+1,j+1),z=p(i,j+1);
        if(!fio)forma('hsl(174 50% '+(24+27*(v[1]-u[1])/43+3*j)+'%)',...u,...v,...w,...z);
        for(const q of [u,v,w])linha(...z,...q,gelo,1.6);
        linha(...u,...v,gelo,1.6);linha(...v,...w,gelo,1.6);
      }
      for(let j=0;j<=6;j++)for(let i=0;i<=12;i++)ponto(...p(i,j),3.7,ambar);
      return [a,'cm de elevação','91 vértices e 144 triângulos'];
    },{modo:'Só malha'}),
  fragmentos:estudo('Aumente a frequência da cor dentro do triângulo. Os três vértices ficam onde estão.', ['Faixas',5,18,'',1],
    ({c,grade,forma,caixa,ponto},a)=>{
      grade();c.save();forma(gelo,76,308,388,36,653,308);c.clip();
      for(let i=0;i<580;i+=2)for(let j=0;j<277;j+=3){
        const v=sin(i*a*PI/290+j*.023+sin(j*.046)*2);
        caixa(i+76,j+35,2,3,'hsl('+(190+v*39)+' 73% '+(48+v*22)+'%)');
      }
      c.restore();for(const p of [[76,308],[388,36],[653,308]])ponto(...p,8,ambar);
      return [3,'vértices',a+' ciclos de cor na horizontal'];
    }),
  framebuffer:estudo('Passe da imagem de cor ao mapa de profundidade e à seleção de altas luzes. Cada etapa pode ler uma imagem guardada pela anterior.', ['Etapa',1,4,'',1],
    (d,a)=>{
      cena(d,a===4?0:a-1);
      if(a===4){d.halo(530,93,151,'#ffe985cb');d.halo(530,93,78,'#ffec99')}
      return [a,'de 4',['Cor','Profundidade ilustrada','Altas luzes','Composição com brilho'][a-1]];
    }),
  profundidade:estudo('Aproxime a esfera. Ela passa por trás e depois pela frente das árvores. No mapa, os tons claros correspondem a objetos próximos.', ['Proximidade',31,100,'%',1],
    (d,a,b,m)=>{
      cena(d,m?1:0,a);
      return [a,'% do percurso',a<66?'Atrás dos pinheiros':'À frente dos pinheiros'];
    },{modo:'Profundidade'}),
  'z-fighting':estudo('Separe as placas. Quando a distância supera a incerteza deste exemplo, o desenho de cima deixa de disputar pontos com o de baixo.', ['Separação',0,10,'mm'],
    ({caixa,forma,linha,texto},a)=>{
      // A incerteza na comparação de profundidade varia de célula para célula.
      // A amostra permanece fixa para evitar a cintilação no exemplo.
      const p=(u,v,z=0)=>[360+(u-v-4)*15,21+(u+v)*6.5-z*4];
      forma('#42556c',...p(0,0),...p(26,0),...p(26,17),...p(0,17));
      let conflito=0;
      for(let j=0;j<17;j++)for(let i=0;i<26;i++){
        if(abs(i-12.5)>=4&&abs(j-8)>=2)continue;
        const erro=(1-j/17)*sin(i*4.7+j*7.8+.2)*9;
        if(erro>a){conflito++;continue}
        forma(ambar,...p(i,j,a),...p(i+1,j,a),...p(i+1,j+1,a),...p(i,j+1,a));
      }
      linha(65,329,655,329,azul,9);linha(227,329-a*4,493,329-a*4,ambar,8);
      return [conflito,'partes em disputa','Vista lateral abaixo · erro simulado'];
    }),
  aliasing:estudo('Uma hélice avança entre duas capturas. Perto de uma volta por captura, a marca parece recuar. O arco indica o caminho aparente.', ['Avanço',105,355,'°',5,5],
    ({c,grade,ponto,linha,forma,texto},a)=>{
      grade();
      for(let i=0;i<3;i++){
        const x=132+i*228,v=i*a*grau;
        c.save();c.translate(x,167);
        c.beginPath();c.arc(0,0,97,(i-1)*a*grau-PI/2,v-PI/2,a>180);c.lineWidth=6;c.strokeStyle=i?verde:'#324553';c.stroke();
        c.rotate(v);
        for(let j=0;j<3;j++){forma(j?azul:ambar,0,0,-23,-56,-5,-85,13,-80,12,-12);c.rotate(2*PI/3)}
        ponto(0,0,13,gelo);c.restore();texto('Q'+i,x,315,gelo,24,'center');
      }
      return [a>180?a-360:a,'° aparentes',a===180?'Sentido ambíguo':a>180?'Parece voltar':'Parece avançar'];
    }),
  taa:estudo('Misture as imagens anteriores. O rastro aparece quando o histórico não acompanha o movimento. Alinhe as poses para comparar.', ['Histórico',41,86,'%'],
    ({c,grade,robo,linha},a,b,alinhar)=>{
      grade();linha(42,240,678,240);
      for(let i=6;i>=0;i--){
        c.globalAlpha=alinhar?1:(1-a/100)*(a/100)**i;
        robo(590-(alinhar?0:i*75),180,verde,3);
      }
      c.globalAlpha=1;
      return [100-a,'% do quadro atual',alinhar?'Histórico alinhado':'Sem compensação de movimento'];
    },{modo:'Alinhar'}),
  msaa:estudo('Desloque a diagonal por dentro de um pixel ampliado. A proporção de pontos cobertos define a intensidade do pixel resolvido.', ['Posição',36,100,'%'],
    ({caixa,borda,ponto,c,forma,texto},a,b,mais)=>{
      const n=mais?4:2;let k=0;
      caixa(62,47,256,256,'#233546');c.save();c.beginPath();c.rect(62,47,256,256);c.clip();
      forma('#247560',62,47,62+512*a/100,47,62,47+512*a/100);c.restore();
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const hit=(i+j+1)/n<=a/50;
        if(hit)k++;
        ponto(62+(i+.5)*256/n,47+(j+.5)*256/n,12,hit?verde:gelo);
      }
      borda(62,47,256,256);
      caixa(420,47,256,256,'#233546');caixa(420,47,256,256,'rgba(51,247,157,'+k/n/n+')');
      texto('Amostras',190,342,gelo,22,'center');texto('Pixel final',548,342,gelo,22,'center');
      return [k,'de '+n*n+' amostras',decimal(k*100/n/n)+'% de cobertura'];
    },{modo:'16 pontos'}),
  alfa:estudo('Suba o corte e observe os folíolos finos desaparecerem. Veja a máscara em cinza para localizar os pontos que ficam abaixo do limite.', ['Corte',32,92,'%'],
    ({caixa,grad,linha},a,b,m)=>{
      caixa(0,0,720,360,m?'#0c1217':grad(0,360,'#4a8dc2','#bce8e0','#ffdf99'));
      let cont=0;
      for(let x=30;x<690;x+=3)for(let y=12;y<350;y+=3){
        const u=(x-54)/602,v=y-238+112*sin(u*2.53);
        if(u<0||u>1)continue;
        const folio=abs(v)/(123*sin(PI*u)+.1),dist=abs(((x-v*.59+900)%38)-19);
        const alpha=max(1-abs(v)/6,max(0,1-folio)*max(0,1-dist/18));
        if(alpha>0&&alpha*100>=a){cont++;if(!m)caixa(x,y,3,3,abs(v)<4?'#3e4723':v<0?'#28644a':'#19473e')}
        if(m&&alpha>0)caixa(x,y,3,3,'hsl(0 0% '+alpha*100+'%)');
      }
      return [cont.toLocaleString('pt-BR'),'pontos mantidos','Máscara procedural'];
    },{modo:'Ver máscara'})
};
