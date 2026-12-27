// English for the interactive studies. The studies stay in one place and return their own text;
// painel.js looks the words up here. "#" stands for a number, and numbers come back in order.
export const estudos={
  cpu:{dica:'Add agents to the team. The queue serves eight per round. The ones showing a clock wait for the next round.',eixo:'Agents'},
  gpu:{dica:'Each light adds one calculation to every point of the floor. See which areas get more light and check the total in the simplified model.',eixo:'Lights',modo:'Grid'},
  orcamento:{dica:'Change the frames per second target. The line marks the deadline. The bars show three sample frames.',eixo:'Target'},
  cadencia:{dica:'Both robots arrive together. Increase the unevenness to see the second one hold its pose and jump ahead. The ticks mark each delivery.',eixo:'Unevenness'},
  perfil:{dica:'Step through the frames and find the spike. The three bars on the right split the simulated cost of the tasks, run one after another.',eixo:'Frame'},
  'draw-call':{dica:'Advance one call at a time. In this drawing, each command sends one robot. The highlight shows whose turn it is.',eixo:'Call'},
  batching:{dica:'Gather the robots that use the same material. The number under each robot is the batch it was sent in. The meshes here are compatible.',eixo:'Materials grouped'},
  instancing:{dica:'Multiply the pine trees. The same mesh gets a position, a size and a tone per copy. Isolate the points where they grow.',eixo:'Copies',modo:'Origins'},
  overdraw:{dica:'Bring the translucent discs together. The heat map counts how many layers cover the same point, including the ones behind.',eixo:'Overlap',modo:'Heat map'},
  'fill-rate':{dica:'Double the width and height of the drawing. Count the points to fill per frame. Raising the resolution costs on both axes.',eixo:'Width'},
  culling:{dica:'Turn the camera. The cone shows the field of view. The wall blocks part of it. Turn occlusion off to keep what is behind the wall.',eixo:'Direction',modo:'Cone only'},
  lod:{dica:'Move the rock away. See when the outline loses faces. The enlarged mesh on the right shows the switch without changing size.',eixo:'Distance'},
  streaming:{dica:'Cross the map. Only the current sector and its neighbors stay loaded. At either end of the path there is one neighbor fewer.',eixo:'Sector',modo:'Bounds'},
  'mip-streaming':{dica:'Give the texture more room. The game keeps the smaller versions and loads more detail when the next level fits in memory.',eixo:'Memory'},
  loop:{dica:'Go through the three stages. Input asks for the jump. Physics changes the position. Only drawing brings the new pose to the screen.',eixo:'Stage',acao:'Next'},
  colisao:{dica:'Choose which layers block the player. The line ends at the first obstacle the mask accepts.',eixo:'Mask',nomes:['None','A','B','A and B']},
  raio:{dica:'Aim between the targets. The query ends at the first contact, even if another target is right behind it.',eixo:'Aim'},
  pool:{dica:'Fire in sequence. The reserve holds four projectiles. The fifth shot takes back the first one, which has already finished its trip.',eixo:'Shots',acao:'Fire'},
  fsm:{dica:'Advance the encounter. When the target comes into range, the guard changes state. When the trail goes cold, the guard returns to the post.',eixo:'Moment',acao:'Next'},
  navmesh:{dica:'Change the opening in the barrier. The robot looks for the shortest sequence of free regions to the flag. See where it can still get through.',eixo:'Gap in row',modo:'Regions'},
  checkpoint:{dica:'Reach the flag, walk, fall and respawn. Repeat without saving to see the difference in the return point.',eixo:'Stage',modo:'Ignore flag',acao:'Next'},
  uv:{dica:'Move the horizontal read. The rectangle marks the strip of the checkerboard that goes to the flag. Change the scale to see the weave stretch.',eixo:'Start on U',extra:'Strip used'},
  mipmaps:{dica:'Move the floor away. The left half takes one sample per block. The right half lowers the contrast when many squares fit in the same block.',eixo:'Distance',modo:'No filter'},
  vertices:{dica:'Raise the center of the canvas. Only the points change position. Each pair of triangles connects four neighboring points.',eixo:'Height',modo:'Mesh only'},
  fragmentos:{dica:'Raise the color frequency inside the triangle. The three vertices stay where they are.',eixo:'Bands'},
  framebuffer:{dica:'Go from the color image to the depth map and to the selected highlights. Each stage can read an image stored by the one before.',eixo:'Stage'},
  profundidade:{dica:'Bring the sphere closer. It passes behind the trees and then in front of them. On the map, light tones are nearby objects.',eixo:'Closeness',modo:'Depth'},
  'z-fighting':{dica:'Separate the plates. Once the distance exceeds the uncertainty in this example, the top drawing stops competing with the bottom one.',eixo:'Separation'},
  aliasing:{dica:'A propeller moves forward between two captures. Near one turn per capture, the mark seems to move back. The arc shows the apparent path.',eixo:'Advance'},
  taa:{dica:'Blend the previous images. A trail appears when the history does not follow the movement. Align the poses to compare.',eixo:'History',modo:'Align'},
  msaa:{dica:'Slide the diagonal through one enlarged pixel. The share of covered points sets the intensity of the resolved pixel.',eixo:'Position',modo:'16 points'},
  alfa:{dica:'Raise the cutoff and watch the thin leaflets disappear. View the mask in gray to find the points below the threshold.',eixo:'Cutoff',modo:'View mask'},
  recursao:{dica:'Add levels. Each tip splits in two. Change the angle to open the treetop.',eixo:'Levels',extra:'Spread',modo:'Structure'},
  semente:{dica:'Choose another seed. When you go back to the same number, the line of the hills and every tree reappear in the same place.',eixo:'Seed'},
  wfc:{dica:'Choose the first tile. Each exit requires an entrance on the next tile. The strokes show the connections that still fit.',eixo:'First tile'},
  atratores:{dica:'Move the cloud of points. Each tip grows in the average direction of the nearby points that are still free.',eixo:'Treetop center'},
  particulas:{dica:'Make the sparks live longer and see how far they get before they go out. Gravity bends each path.',eixo:'Emission',extra:'Life in tenths'},
  deformacao:{dica:'Strengthen the gust. The displacement grows from root to tip and reaches the clumps on the right later.',eixo:'Wind',modo:'Vertices'},
  quaternion:{dica:'Follow the arc between the two orientations. The ship crosses zero along the short path. Compare it with reading the degrees directly.',eixo:'Interpolation',modo:'Long turn'},
  passo:{dica:'Change the physics rate. Each point marks one update in a one-second jump. The continuous curve is the reference.',eixo:'Physics'},
  interpolacao:{dica:'Move time slowly. The robot on top jumps from pose to pose. The one below covers the space between the last two, one step behind.',eixo:'Time'},
  transicao:{dica:'Blend the standing pose with the running one. The in-between joints keep the feet and hands between the two extremes.',eixo:'Run'},
  pbr:{dica:'Turn the light. Compare how clay, gold and ceramic respond. The metal tints the reflection. The ceramic keeps a white highlight.',eixo:'Light'},
  aspereza:{dica:'Raise the roughness and compare the size of the light spot. Then lower the metalness. The reflection loses its golden tone.',eixo:'Roughness',extra:'Metalness'},
  normal:{dica:'Sweep the grazing light over the scales. The shadows change inside the rectangle, but the profile of the plate stays straight.',eixo:'Direction',modo:'Normals'},
  mascara:{dica:'Pull the moss into the cracks of the rock. The mask shows where it starts. White gets moss and black keeps stone.',eixo:'Moss',modo:'Mask'},
  ibl:{dica:'Turn the environment and follow the light band on the sphere. The point of view stays fixed while the reflected landscape changes.',eixo:'Environment'},
  gi:{dica:'Increase the light that comes back from the wall. Watch the color on the side of the box that faces it. Try another paint.',eixo:'Bounce',modo:'Another wall'},
  ssao:{dica:'Move the box out of the frame. Each nearby sample that finds a surface in front of it darkens the contact. The ones off screen stop contributing.',eixo:'Box',modo:'Samples'},
  gtao:{dica:'Raise the walls of the gap. The two tangent rays mark the sky that is left. This cross-section shows the idea behind the horizon search.',eixo:'Walls'},
  pcf:{dica:'Widen the filter to soften the edge. Now raise the blocker. With a fixed radius, the softness stays the same.',eixo:'Radius',extra:'Height'},
  pcss:{dica:'Move the blocker away from the ground. Distance widens the penumbra. Compare it with the fixed filter in the same framing.',eixo:'Height',modo:'Fixed radius'},
  fresnel:{dica:'Lower your gaze until it almost skims the water. The sky reflection grows and hides the rocks. The angle starts at the surface normal.',eixo:'Angle'},
  sss:{dica:'Thicken the leaf in front of the light. Compare the red that crosses the center with the easier passage at the thin edges.',eixo:'Thickness'},
  emissao:{dica:'Raise the emission and turn on the halo separately. The light on the wall has its own control. Compare the three contributions.',eixo:'Emission',extra:'Light on the wall',modo:'Halo'},
  hdr:{dica:'Raise the exposure. The numbers keep the linear intensity even when the screen already shows white. The bar saturates at 1.',eixo:'Exposure'},
  tom:{dica:'Switch between the clamp and the Reinhard curve. Watch how the brightest points stay apart. The bar shows the output value.',eixo:'Exposure',modo:'Clamp'},
  lut:{dica:'Blend a color table with the image of the valley. Notice how the same tone gets the same transformation across the scene.',eixo:'Blend',modo:'Warm up'},
  dof:{dica:'Choose the lantern that is in focus. Compare how sharp the slats are at the three distances.',eixo:'Target'},
  volume:{dica:'Thicken the fog in the woods. The beams appear in the air and the distant trunks lose contrast. Close the opening to cut the rays.',eixo:'Density',modo:'Cover'},
  fluxo:{dica:'Change the direction and see the foam go around the rock. The arrows show the local direction of the map. The current does not move the rock.',eixo:'Direction',modo:'Vectors'}
};
const um=(singular,plural)=>n=>n+' '+(n==='1'?singular:plural);
const frases={
  'Agora':'Now','Fila':'Queue','na fila':'in the queue','Uma rodada atende todos':'One round serves everyone','# rodadas para atender todos':'# rounds to serve everyone',
  'cálculos':'calculations','# pontos × # luzes':(p,n)=>p+' points × '+um('light','lights')(n),
  'Q#':'F#','ms por quadro':'ms per frame','# acima do prazo':'# over the deadline',
  'Irregular':'Uneven','Regular':'Even','ms no passo longo':'ms in the long step','Média de # ms nos dois · câmera lenta':'Both average # ms · slow motion',
  'Histórico':'History','Lógica':'Logic','Carga':'Loading','Desenho':'Drawing','Soma das três tarefas':'Sum of the three tasks',
  'de #':'of #','Uma chamada por robô neste exemplo':'One call per robot in this example',
  'lotes':'batches','# robôs · # materiais':'# robots · # materials','instâncias':'instances','# malha compartilhada':'# shared mesh',
  'camadas no pico':'layers at the peak','Amostras em uma grade de # em #':'Samples on a grid of # by #','# × # por quadro':'# × # per frame',
  'em vista':'in view','# descartados no modelo por centro':'# discarded, tested by object center',
  'Vista':'View','Malha':'Mesh','triângulos':'triangles','Nível #':'Level #',
  'setores na memória':'sectors in memory','Os contornos vazios indicam áreas liberadas':'Empty outlines are released areas',
  'KiB usados':'KiB used','Até # × # · # bytes por pixel':'Up to # × # · # bytes per pixel',
  '# · Entrada':'# · Input','# · Física':'# · Physics','# · Desenho':'# · Drawing',
  'Comando recebido':'Command received','Nova posição em memória':'New position in memory','Salto visível':'Jump visible',
  'A · para':'A · blocks','B · para':'B · blocks','A · passa':'A · passes','B · passa':'B · passes','máscara B A':'mask B A',
  'Passa pelas duas':'Passes through both','Para em A':'Stops at A','Para em B':'Stops at B','Encontra A primeiro':'Meets A first',
  'unidades':'units','Sem contato':'No contact','Primeiro alvo · A':'First target · A','Primeiro alvo · B':'First target · B','Primeiro alvo · C':'First target · C','Primeiro alvo · D':'First target · D',
  'reutilizações':'reuses','Reserva pronta':'Reserve ready','Último tiro usou o ID #':'Last shot used ID #',
  'Posto':'Post','Patrulha':'Patrol','Perseguição':'Chase','Retorno':'Return','distância ao alvo':'distance to the target','Alcance de # unidades':'Range of # units',
  'passagens':'steps','Malha simplificada em quadrados':'Mesh simplified into squares','Destino bloqueado':'Destination blocked',
  'Início':'Start','Ponto salvo':'Point saved','Sem salvar':'Not saved','Avanço':'Moving on','Queda':'Fall','ponto de retorno':'return point','Estado simulado em memória':'State simulated in memory',
  'U inicial':'U at the start','U final em #':'U ends at #','Pré-filtrado':'Prefiltered','Comparação sem filtro':'Comparison without filter','Aproximação da redução de detalhes':'Approximation of the detail reduction',
  'cm de elevação':'cm high','# vértices e # triângulos':'# vertices and # triangles','vértices':'vertices','# ciclos de cor na horizontal':n=>um('color cycle','color cycles')(n)+' across',
  'Cor':'Color','Profundidade ilustrada':'Depth, illustrated','Altas luzes':'Highlights','Composição com brilho':'Composite with glow',
  '% do percurso':'% of the path','Atrás dos pinheiros':'Behind the pine trees','À frente dos pinheiros':'In front of the pine trees',
  'partes em disputa':'contested parts','Vista lateral abaixo · erro simulado':'Side view below · simulated error',
  '° aparentes':'° apparent','Sentido ambíguo':'Ambiguous direction','Parece voltar':'Seems to go back','Parece avançar':'Seems to go forward',
  '% do quadro atual':'% from the current frame','Histórico alinhado':'History aligned','Sem compensação de movimento':'No motion compensation',
  'Amostras':'Samples','Pixel final':'Final pixel','de # amostras':'of # samples','#% de cobertura':'#% coverage','pontos mantidos':'points kept','Máscara procedural':'Procedural mask',
  'galhos':'branches','# pontas':'# tips','árvores':'trees','Mesma sequência ao repetir a semente':'Same sequence when the seed repeats',
  'opções excluídas':'options removed','Saídas para os lados':'Exits on the sides','Saídas para cima e para baixo':'Exits up and down','Curva para cima e à direita':'Curve up and to the right',
  'trechos':'segments','# pontos de atração':'# attraction points','faíscas no ciclo':'sparks per cycle','Vida máxima de # s':'Maximum life of # s',
  '% de vento':'% wind','Raízes fixas · sem deslocamento na base':'Fixed roots · no displacement at the base',
  'Ângulo linear · #°':'Linear angle · #°','Arco curto · #° em torno de um eixo':'Short arc · #° around one axis',
  'ms por passo':'ms per step','Euler semi-implícito · sem colisão com o chão':'Semi-implicit Euler · no collision with the ground',
  'Interpolado':'Interpolated','Só física':'Physics only','passos concluídos':'steps completed','# passos no trajeto':'# steps along the path','% em pé':'% standing','#% em corrida':'#% running',
  'raio do filtro':'filter radius','Penumbra estimada em unidades do desenho':'Estimated penumbra, in drawing units','Largura constante em unidades do desenho':'Constant width, in drawing units',
  'Barro':'Clay','Ouro':'Gold','Cerâmica':'Ceramic','° de luz':'° light angle','Mesma fonte nos três materiais':'Same light on the three materials',
  'aspereza':'roughness','#% de metalicidade':'#% metalness','Contorno e geometria fixos':'Fixed outline and geometry',
  '% de cobertura':'% coverage','Média dos pesos da máscara':'Average of the mask weights','° de rotação':'° of rotation','Ambiente analítico simplificado':'Simplified analytic environment',
  '% de luz indireta':'% indirect light','Aproximação por cor e distância':'Approximation by color and distance','amostras bloqueadas':'samples blocked','# de # dentro da tela':'# of # on screen',
  '° de céu visível':'° of visible sky','Um corte da cena, sem integração #D':'One slice of the scene, no #D integration','% refletido':'% reflected','Aproximação de Schlick para água':'Schlick approximation for water',
  '% de espessura':'% thickness','Transmissão ilustrada, sem transporte #D':'Illustrated transmission, no #D transport',
  'intensidade relativa':'relative intensity','Halo ligado':'Halo on','Halo desligado':'Halo off','pico linear':'linear peak','Exibição com corte em #':'Display clamped at #',
  'pico de saída':'output peak','Corte direto':'Direct clamp','Curva de Reinhard':'Reinhard curve','% de mistura':'% blend','Tabela quente · #D por canal':'Warm table · #D per channel','Tabela fria · #D por canal':'Cool table · #D per channel',
  'Primeiro plano':'Foreground','Plano médio':'Middle ground','Fundo':'Background','% de densidade':'% density','Clareira coberta':'Clearing covered','Feixes em camadas':'Layered beams',
  '° da corrente':'° current angle','Campo de direções ilustrado':'Illustrated direction field',
  // The same in both languages.
  'ms':'ms','# ms':'# ms','# KiB':'# KiB','# cm':'# cm','m':'m','pixels':'pixels','ID #':'ID #','A':'A','B':'B','C':'C','D':'D','A + B':'A + B','U →':'U →','V ↓':'V ↓','Original':'Original'
};
const singulares={
  instances:'instance',units:'unit',reuses:'reuse',steps:'step',trees:'tree',segments:'segment','sparks per cycle':'spark per cycle',calculations:'calculation',
  'samples blocked':'sample blocked','layers at the peak':'layer at the peak','steps completed':'step completed','contested parts':'contested part','points kept':'point kept','options removed':'option removed'
};
export const faltam=new Set();
export function frase(valor){
  if(typeof valor!=='string')return valor;
  const numeros=[];
  const chave=valor.replace(/-?\d+(?:[.,]\d+)*/g,n=>{
    // Studies format whole numbers as 1.234. Decimals have at most two places.
    numeros.push(/^\d{1,3}(\.\d{3})+$/.test(n)?n.replaceAll('.',','):n);
    return '#';
  });
  const ingles=Object.hasOwn(frases,chave)?frases[chave]:chave;
  if(ingles===chave&&!Object.hasOwn(frases,chave)&&/\p{L}/u.test(chave))faltam.add(valor);
  if(typeof ingles==='function')return ingles(...numeros);
  return ingles.replace(/#/g,()=>numeros.shift());
}
export function leitura(valores){
  const [n,rotulo,nota]=valores.map(frase);
  return [n,String(n)==='1'&&singulares[rotulo]||rotulo,nota];
}
export function estudo(id,modelo){
  const t=estudos[id];
  return {...modelo,dica:t.dica,eixo:[t.eixo,...modelo.eixo.slice(1)],
    extra:modelo.extra&&[t.extra,...modelo.extra.slice(1)],
    modo:modelo.modo&&t.modo,acao:modelo.acao&&t.acao,nomes:modelo.nomes&&t.nomes};
}
