import {estudo,sorteio,verde,gelo,ambar,rosa,azul,grau,sin,cos,PI,hypot,abs,round,floor,sqrt,limitar,decimal,min,max} from './arte.js';

// Superfícies de revolução, luz direcional e um ambiente analítico.
// O lóbulo de brilho é uma aproximação didática, não uma referência fotométrica.
function bola({c,oval},cx,cy,r,ang,rough,metal,base,ceu=false){
  oval(cx-19*sin(ang),cy+r*.93,r*1.05,r*.16,'#0007');
  const img=c.getImageData(cx-r,cy-r,r*2,r*2),d=img.data;
  const lx=.84*sin(ang),ly=-.5,lz=sqrt(.75-lx*lx);
  for(let y=0;y<2*r;y++)for(let x=0;x<2*r;x++){
    const u=(x+.5-r)/r,v=(y+.5-r)/r,z2=1-u*u-v*v;
    if(z2<0)continue;
    const z=sqrt(z2),cosL=u*lx+v*ly+z*lz;
    const cobertura=min(1,z2*r*.5);
    const gloss=max(0,2*z*cosL-lz)**(4+160*(1-rough)**3);
    const sky=1-2*z*v,rx=u*z*2;
    const horizonte=limitar(.5-(sky-.87)/(.016+rough*.45));
    const ambiente=.15+.28*(1-horizonte)+.14*cos(7*rx+ang)*min(1,sky);
    const janela=limitar((cos(6*rx+ang*3)-.76)*6)*(1-horizonte)*(.95-rough*.8);
    for(let j=0;j<3;j++){
      const dif=base[j]*(.12+.85*max(0,cosL))*(1-metal);
      const spec=((1-metal)*.27+metal*base[j])*(ambiente+gloss*(3-2.6*rough)+janela);
      const reflexo=ceu?(1-horizonte)*[72,144,234][j]+horizonte*[87,54,41][j]+(cos(rx*6+ang*3)>.28?45:0):0;
      const pixel=4*(2*r*y+x)+j;
      const valor=255*sqrt(max(0,dif+spec*(ceu?.34:1)))+reflexo*.58+54*(1-z)**4;
      d[pixel]+=cobertura*(valor-d[pixel]);
    }
  }
  c.putImageData(img,cx-r,cy-r);
}
function piso({caixa,grad}){
  caixa(0,0,720,360,grad(0,360,'#101729','#424e67','#1c2333'));caixa(0,259,720,101,grad(259,105,'#485773','#19202d'));
}
function sombra({c,caixa,linha,oval,texto,forma,grad},h,raio,variavel){
  const r=variavel?raio*h/(300-h):raio;
  caixa(0,0,720,360,grad(0,360,'#172435','#485672'));
  const x=271,y=300-h;
  forma('#fadd8f26',213,15,333,15,544,300,28,300);
  caixa(212,12,118,10,'#fff8b0');
  caixa(0,290,720,70,'#dfbaa0');
  // Perfil da sombra no plano. Integra a cobertura de um filtro de caixa.
  for(let i=0;i<540;i++){
    const cobertura=max(0,min(i+r,x+75)-max(i-r,x-75))/(2*r);
    caixa(i,290,1,70,'rgba(19,20,33,'+cobertura*.94+')');
  }
  linha(x-49,y,x-75-r,290,'#ffdda17a');linha(x+49,y,x+75+r,290,'#ffdda17a');
  caixa(x-54,y,108,17,'#262130');caixa(x-54,y,108,5,ambar);
  linha(507,y,507,290,gelo);linha(496,290,518,290);linha(496,y,518,y);
  texto(h+' cm',532,(y+290)/2+6);
  return [decimal(r),'raio do filtro',variavel?'Penumbra estimada em unidades do desenho':'Largura constante em unidades do desenho'];
}
function camara({c,caixa,oval,halo,grad,vale,linha,ponto},f){
  vale(true);
  for(const [i,x,y,s] of [[3,550,139,.58],[2,355,165,.82],[1,149,205,1.11]]){
    c.save();c.translate(x,y);c.scale(s,s);
    if(f!==i)c.filter='blur('+abs(f-i)*5+'px)';
    caixa(-7,22,14,240,'#161734');
    halo(0,0,129,'#ffa147aa');
    oval(0,0,53,72,grad(-76,152,'#c63834','#fff4ad','#e27933'));
    for(let j=-5;j<=5;j++)linha(-51+abs(j)*3,j*11,51-abs(j)*3,j*11,'#642b426d',2);
    for(const k of [-1,1])caixa(-34,k*68-7,68,14,'#271728');
    c.restore();
  }
}
function altas({c,caixa,halo,grad,ponto,texto},exposicao,curva){
  caixa(0,0,720,360,grad(0,330,'#10172c','#37273a'));
  const valores=[.125,.25,.5,1,2,4];
  for(let i=0;i<6;i++){
    const x=80+112*i,l=valores[i]*2**exposicao;
    halo(x,133,100,'#ffb44347');
    for(let j=0;j<80;j++){
      const radiancia=l*(.2+1.1*j/80);
      const rgb=[1,.58,.22].map(k=>{
        const v=radiancia*k;return 255*sqrt(curva?v/(1+v):limitar(v));
      });
      ponto(x,133,50-j*.62,'rgb('+rgb.join(',')+')');
    }
    texto(decimal(l),x,237,gelo,23,'center');
    caixa(x-42,283,84,13,'#554957');caixa(x-42,283,84*(curva?l/(1+l):limitar(l)),13,verde);
  }
}
export const material={
  pbr:estudo('Gire a luz. Compare a resposta do barro, do ouro e da cerâmica. O metal tinge o reflexo. A cerâmica conserva um ponto claro.', ['Luz',-26,80,'°',-80],
    (d,a)=>{
      piso(d);
      bola(d,137,170,95,a*grau,.85,0,[.74,.18,.07]);
      bola(d,360,170,95,a*grau,.22,1,[1,.52,.1]);
      bola(d,583,170,95,a*grau,.23,0,[.03,.43,.55]);
      ['Barro','Ouro','Cerâmica'].forEach((s,i)=>d.texto(s,137+i*223,323,gelo,24,'center'));
      return [a,'° de luz','Mesma fonte nos três materiais'];
    }),
  aspereza:estudo('Aumente a aspereza e compare o tamanho da mancha de luz. Depois reduza a metalicidade. O reflexo perde o tom dourado.', ['Aspereza',21,100,'%'],
    (d,a,b)=>{
      piso(d);bola(d,360,163,134,-.54,a/100,b/100,[.92,.39,.1]);
      return [decimal(a/100),'aspereza',b+'% de metalicidade'];
    },{extra:['Metalicidade',90,100,'%']}),
  normal:estudo('Passe a luz rasante sobre as escamas. As sombras mudam dentro do retângulo, mas o perfil da placa continua reto.', ['Direção',-51,75,'°',-75],
    ({c,borda},a,b,m)=>{
      const img=c.createImageData(630,290);
      for(let y=0;y<290;y++)for(let x=0;x<630;x++){
        const u=((x+floor(y/58)%2*35)%70-35)/35,v=(y%58-29)/29;
        const k=hypot(u,v),s=.76+1.4*max(0,k-.78);
        const nx=u*s,ny=v*s,nz=1/hypot(nx,ny,1);
        const l=.14+max(0,(nx*sin(a*grau)+cos(a*grau)-ny*.33)*nz)*(k>1?.4:.86);
        const rgb=m?[128+127*nx*nz,128+127*ny*nz,128+127*nz]:[35*l,182*l,186*l];
        const p=(y*630+x)*4;
        for(let i=0;i<3;i++)img.data[p+i]=rgb[i];img.data[p+3]=255;
      }
      c.putImageData(img,45,35);borda(45,35,630,290,gelo);
      return [a,'° de luz','Contorno e geometria fixos'];
    },{modo:'Normais'}),
  mascara:estudo('Puxe o musgo para dentro das fendas da rocha. A máscara revela por onde ele começa. Branco recebe musgo e preto conserva pedra.', ['Musgo',43,100,'%'],
    ({caixa},a,b,m)=>{
      const r=sorteio();let total=0;
      for(let y=0;y<360;y+=3)for(let x=0;x<720;x+=3){
        const d=sin(x*.027+sin(y*.028)*2+cos(y*.1)*.28)+.42*cos(y*.071+sin(x*.038));
        const v=r(),peso=limitar((a/63-abs(d)+v*.21-.18)*6);total+=peso;
        const cor=m?'hsl(0 0% '+100*peso+'%)':'hsl('+(26+76*peso)+' '+(14+46*peso)+'% '+(32+d*10+v*17-peso*11)+'%)';
        caixa(x,y,3,3,cor);
      }
      return [round(total/288),'% de cobertura','Média dos pesos da máscara'];
    },{modo:'Máscara'}),
  ibl:estudo('Gire o ambiente e siga a faixa clara na esfera. O ponto de vista permanece fixo enquanto a paisagem refletida muda.', ['Ambiente',20,360,'°'],
    (d,a)=>{
      piso(d);
      for(let i=0;i<720;i++)d.caixa(i,0,1,251,'rgba(86,175,223,'+max(0,cos(i/70-a*grau*3))*.55+')');
      bola(d,360,164,130,a*grau,.08,1,[.36,.36,.4],true);
      return [a,'° de rotação','Ambiente analítico simplificado'];
    }),
  gi:estudo('Aumente a luz que volta da parede. Observe a cor no lado da caixa que fica de frente para ela. Experimente outra pintura.', ['Rebatimento',42,100,'%'],
    ({c,caixa,forma,grad,halo,oval},a,b,m)=>{
      const cor=m?'#30baaa':'#fb5b44';
      caixa(0,0,720,360,grad(0,360,'#333240','#c7c3b7'));
      forma('#c9c2b6',0,360,160,238,720,238,720,360);
      forma(cor,0,0,160,0,160,238,0,360);
      oval(388,296,181,23,'#49475777');
      forma('#615d65',254,113,375,157,375,318,254,276);
      forma('#e4deca',375,157,505,117,505,278,375,318);
      forma('#fef4dc',254,113,391,80,505,117,375,157);
      c.globalAlpha=a/100;halo(163,219,282,cor);
      return [a,'% de luz indireta','Aproximação por cor e distância'];
    },{modo:'Outra parede'}),
  ssao:estudo('Mova a caixa para fora do quadro. Cada amostra próxima que encontra uma superfície mais à frente escurece o contato. As que saem da tela deixam de contribuir.', ['Caixa',52,100,'%'],
    ({caixa,ponto,grad,borda,oval},a,b,m)=>{
      const x=110+a*7;
      caixa(0,0,720,360,grad(0,340,'#485970','#dfddcc'));
      caixa(0,221,720,139,'#cabfac');
      let n=0,vis=0;
      for(let j=1;j<=21;j++)oval(x,242,76+j*3,9+j*1.7,'#100b1920');
      caixa(x-76,86,152,164,grad(86,164,'#f8edcf','#827569'));
      const u=x-96,v=244;
      for(let i=0;i<24;i++){
        const p=u+98*cos(i*2.4)*sqrt(i/24),q=v+74*sin(i*2.4)*sqrt(i/24);
        if(p<0||p>720)continue;
        vis++;const hit=p>x-76&&q<250;
        if(hit)n++;
        if(m)ponto(p,q,7,hit?rosa:'#16495a');
      }
      ponto(u,v,10,'#0d1a25');ponto(u,v,5,verde);
      return [n,'amostras bloqueadas',vis+' de 24 dentro da tela'];
    },{modo:'Amostras',iniciarModo:true}),
  gtao:estudo('Eleve as paredes da fresta. Os dois raios tangentes marcam o céu que sobra. Este corte mostra o princípio da busca de horizontes.', ['Paredes',110,231,'cm',10],
    ({caixa,forma,linha,grad,ponto},a)=>{
      const ang=Math.atan2(a,113),livre=PI-ang*2;
      caixa(0,0,720,360,grad(0,300,'#4083ab','#bfe8ee'));
      forma('#ffffff90',360,288,360-288*113/a,0,360+288*113/a,0);
      caixa(0,288,720,72,'hsl(207 28% '+(livre*20+12)+'%)');
      for(const s of [-1,1]){
        caixa(s===1?473:0,288-a,247,a+72,'#243b53');
        linha(360,288,360+s*113,288-a,ambar,5);
      }
      ponto(360,288,9,verde);
      return [round(livre/grau),'° de céu visível','Um corte da cena, sem integração 3D'];
    }),
  pcf:estudo('Alargue o filtro para suavizar a borda. Agora suba o obstáculo. Com raio fixo, a suavidade permanece igual.', ['Raio',12,66,'',1],
    (d,a,b)=>sombra(d,b,a,false),{extra:['Altura',105,215,'cm',35]}),
  pcss:estudo('Afaste o obstáculo do chão. A distância amplia a penumbra. Compare com o filtro fixo no mesmo enquadramento.', ['Altura',65,211,'cm',20],
    (d,a,b,m)=>sombra(d,a,31,!m),{modo:'Raio fixo'}),
  fresnel:estudo('Abaixe o olhar até quase raspar a água. A reflexão do céu cresce e esconde as pedras. O ângulo parte da normal à superfície.', ['Ângulo',51,89,'°'],
    (d,a)=>{
      const {c,caixa,oval,linha,seta,grad,vale}=d;
      const f=.02+.98*(1-cos(a*grau))**5;
      vale();
      caixa(0,179,720,181,grad(179,181,'#215e72','#2fa299'));
      const r=sorteio();
      for(let i=0;i<34;i++)oval(r()*720,187+r()*170,16+r()*34,8+r()*16,'#274c50');
      c.save();c.translate(0,360);c.scale(1,-1);c.beginPath();c.rect(0,0,720,180);c.clip();c.globalAlpha=f;vale();c.restore();

        linha(360,178,360,8,gelo);linha(0,179,720,179,gelo);
        seta(360-165*sin(a*grau),178-165*cos(a*grau),360,178,'#ffffff',4);
        seta(360,178,360+165*sin(a*grau),178-165*cos(a*grau),ambar,4);
      return [decimal(100*f),'% refletido','Aproximação de Schlick para água'];
    }),
  sss:estudo('Engrosse a folha diante da luz. Compare o vermelho que atravessa o centro com a passagem mais fácil nas bordas finas.', ['Espessura',33,100,'%'],
    ({c,halo,oval,linha,ponto},a)=>{
      halo(360,180,280,'#f9914c');ponto(360,180,92,'#fff8a1');
      for(let i=0;i<125;i++)oval(360,180,251-i*1.8,126-i,'hsl('+(35-a*.24)+' 89% '+(9+62*Math.exp(-a*(.009+i*.00047)))+'%)',-.22);
      c.translate(360,180);c.rotate(-.22);linha(-305,0,205,0,'#4c2117',5);
      for(let j=-4;j<=4;j++)for(const s of [-1,1])linha(j*42,0,j*42+46,s*(104-3*j*j),'#552714aa',3);
      return [a,'% de espessura','Transmissão ilustrada, sem transporte 3D'];
    }),
  emissao:estudo('Aumente a emissão e ligue o halo separadamente. A luz na parede tem outro controle. Compare as três contribuições.', ['Emissão',4,10],
    ({caixa,halo,linha,grad},a,b,m)=>{
      caixa(0,0,720,360,grad(0,360,'#12101e','#272131'));
      if(b)halo(360,184,348,'#f78740'+round(2.5*b).toString(16).padStart(2,'0'));
      for(let i=0;i<9;i++)linha(0,i*46,720,i*46,'#10092355',4);
      linha(360,0,360,105,gelo,4);
      if(m)halo(360,170,86+a*16,'#ffb54e'+(a*24).toString(16).padStart(2,'0'));
      caixa(307,87,106,169,'#100e1a');caixa(315,99,90,145,'hsl(39 100% '+(12+8*a)+'%)');
      for(let i=0;i<6;i++)linha(315,115+i*22,405,115+i*22,'#2f162661',3);
      return [a,'intensidade relativa',m?'Halo ligado':'Halo desligado'];
    },{extra:['Luz na parede',0,100,'%'],modo:'Halo'}),
  hdr:estudo('Aumente a exposição. Os números guardam a intensidade linear mesmo quando a tela já mostra branco. A barra satura em 1.', ['Exposição',0,3,'EV',-3],
    (d,a)=>{altas(d,a,false);return [decimal(4*2**a),'pico linear','Exibição com corte em 1']}),
  tom:estudo('Alterne entre o corte e a curva de Reinhard. Observe a separação dos pontos mais fortes. A barra indica o valor de saída.', ['Exposição',1,3,'EV',-3],
    (d,a,b,m)=>{altas(d,a,!m);const v=4*2**a;return [decimal(m?min(v,1):v/(1+v)),'pico de saída',m?'Corte direto':'Curva de Reinhard']},{modo:'Cortar'}),
  lut:estudo('Misture uma tabela de cor com a imagem do vale. Repare como o mesmo tom recebe a mesma transformação em toda a cena.', ['Mistura',37,100,'%'],
    ({c,vale},a,b,m)=>{
      vale();const img=c.getImageData(0,0,720,360),d=img.data;
      const tabelas=(m?[1.15,.94,.64]:[.56,1.11,1.47]).map(f=>Uint8ClampedArray.from({length:256},(_,i)=>i*(1+(f-1)*a/100)));
      for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)d[i+k]=tabelas[k][d[i+k]];
      c.putImageData(img,0,0);
      return [a,'% de mistura',m?'Tabela quente · 1D por canal':'Tabela fria · 1D por canal'];
    },{modo:'Aquecer'}),
  dof:estudo('Escolha a lanterna que fica em foco. Compare a nitidez das varetas nas três distâncias.', ['Alvo',2,3,'',1],
    (d,a)=>{camara(d,a);return [a,'de 3',['Primeiro plano','Plano médio','Fundo'][a-1]]}),
  volume:estudo('Adense a névoa no bosque. Os feixes aparecem no ar e os troncos distantes perdem contraste. Feche a abertura para cortar os raios.', ['Densidade',42,100,'%'],
    ({c,caixa,grad,pinheiro,forma,halo},a,b,m)=>{
      caixa(0,0,720,360,grad(0,360,'#ffcb82','#1c4759'));
      const r=sorteio(9);
      for(let k=0;k<4;k++){
        for(let i=0;i<17;i++)pinheiro(729*r(),253+33*k+r()*76,1+r()*4,'#0c2a36');
        caixa(0,0,720,360,'rgba(216,204,176,'+a*.005+')');
      }
      if(!m){
        for(const x of [373,412,508,589]){
          forma('rgba(255,224,148,'+a*.006+')',x,0,x+29,0,x-128,360,x-246,360);
        }
        halo(487,0,238,'#ffe799af');
      }
      pinheiro(63,397,6,'#101a27');pinheiro(678,412,7,'#101a27');
      return [a,'% de densidade',m?'Clareira coberta':'Feixes em camadas'];
    },{modo:'Cobrir'}),
  fluxo:estudo('Mude a direção e veja a espuma desviar da pedra. As setas mostram o sentido local do mapa. A corrente não move a pedra.', ['Direção',-12,80,'°',-80],
    ({c,caixa,grad,oval,linha,seta},a,b,m,t)=>{
      caixa(0,0,720,360,grad(0,360,'#183959','#087783','#0b405a'));c.translate(360,180);c.rotate(a*grau);
      for(let j=-16;j<=16;j++){
        const y=j*24,s=j<0?-1:1;
        const f=x=>y+s*87*Math.exp(-x*x/26000-abs(y)/111);
        for(let i=-5;i<5;i++){
          const x=94*i+(t*85+21*j+500)%94;
          if(m)seta(x,f(x),x+42,f(x+42),gelo,3);
          else{linha(x,f(x),x+51,f(x+51),'#b8ffefaa',3);oval(x-9,f(x-9),5,2,'#e5fff8')}
        }
      }
      c.rotate(-a*grau);oval(0,0,76,71,'#0e3143');oval(-4,-6,68,65,'#3b414f');oval(-12,-19,58,46,grad(-60,91,'#b4ada6','#565562'),.4);
      return [a,'° da corrente','Campo de direções ilustrado'];
    },{modo:'Vetores',animado:true})
};
