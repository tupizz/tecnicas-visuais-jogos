import { fontes } from './fontes.js';

const godot = 'https://docs.godotengine.org/en/stable/tutorials/';
const gl = 'https://learnopengl.com/';
const epic = 'https://dev.epicgames.com/documentation/unreal-engine/';
const unity = 'https://docs.unity3d.com/2022.3/Documentation/';
const patterns = 'https://gameprogrammingpatterns.com/';

export const bibliografia = {
  cpu:['Godot · CPU optimization',godot+'performance/cpu_optimization.html'],
  gpu:['Godot · GPU optimization',godot+'performance/gpu_optimization.html'],
  ritmo:['Android · Frame Pacing', 'https://developer.android.com/games/sdk/frame-pacing/'],
  estatisticas:['Unreal · Stat Commands',epic+'stat-commands-in-unreal-engine'],
  lote:['Unity · Draw call batching',unity+'Manual/DrawCallBatching.html'],
  memoria:['Unity · Mipmap streaming',unity+'Manual/TextureStreaming.html'],
  texturas:['LearnOpenGL · Textures',gl+'Getting-started/Textures'],
  profundidade:['LearnOpenGL · Depth testing',gl+'Advanced-OpenGL/Depth-testing'],
  precisao:['NVIDIA · Visualizing Depth Precision','https://developer.nvidia.com/blog/visualizing-depth-precision/'],
  quadro:['LearnOpenGL · Framebuffers',gl+'Advanced-OpenGL/Framebuffers'],
  programa:['LearnOpenGL · Hello Triangle',gl+'Getting-started/Hello-Triangle'],
  serrilha:['Unreal · Anti-Aliasing and Upscaling',epic+'anti-aliasing-and-upscaling-in-unreal-engine'],
  detalhe:['Godot · Mesh level of detail',godot+'3d/mesh_lod.html'],
  esconder:['Godot · Occlusion culling',godot+'3d/occlusion_culling.html'],
  tempo:['G. Fiedler · Fix Your Timestep!', 'https://gafferongames.com/post/fix_your_timestep/'],
  interpolar:['Godot · Physics interpolation',godot+'physics/interpolation/physics_interpolation_introduction.html'],
  colisao:['Godot · Physics introduction',godot+'physics/physics_introduction.html'],
  raio:['Godot · Ray-casting',godot+'physics/ray-casting.html'],
  navegar:['Godot · Using NavigationAgents',godot+'navigation/navigation_using_navigationagents.html'],
  salvar:['Godot · Saving games',godot+'io/saving_games.html'],
  reuso:['Game Programming Patterns · Object Pool',patterns+'object-pool.html'],
  estado:['Game Programming Patterns · State',patterns+'state.html'],
  ciclo:['Game Programming Patterns · Game Loop',patterns+'game-loop.html'],
  transicao:['Unreal · Transition Rules',epic+'transition-rules-in-unreal-engine'],
  carga:['Godot · Background loading',godot+'io/background_loading.html'],
  pele:["PBRT 4 · Surface Reflection, 4.3.2","https://www.pbr-book.org/4ed/Radiometry%2C_Spectra%2C_and_Color/Surface_Reflection"],
  gi:["Godot · Introduction to global illumination",godot+"3d/global_illumination/introduction_to_global_illumination.html"],
  wfc:['M. Gumin · WaveFunctionCollapse','https://github.com/mxgmn/WaveFunctionCollapse'],
  ssao:['LearnOpenGL · SSAO',gl+'Advanced-Lighting/SSAO'],
  particula:['Godot · 3D particle systems',godot+'3d/particles/properties.html'],
  normais:['LearnOpenGL · Normal Mapping',gl+'Advanced-Lighting/Normal-Mapping'],
  hdri:['LearnOpenGL · HDR',gl+'Advanced-Lighting/HDR'],
  iluminacao:['LearnOpenGL · Diffuse irradiance',gl+'PBR/IBL/Diffuse-irradiance'],
  girar:['Three.js · Quaternion','https://threejs.org/docs/pages/Quaternion.html'],
  sombraMapa:['LearnOpenGL · Shadow Mapping',gl+'Advanced-Lighting/Shadows/Shadow-Mapping'],
  semente:['Godot · Random number generation',godot+'math/random_number_generation.html'],
  ...Object.fromEntries(['crysis','camera','volume','vidro','mapa','plantas','malha','copias','luz','card','peixe','colonia','pcss','fluxo','ouro','cor','intel','lut']
    .map(k=>[k,fontes[k].slice(1,3)])),
};

export const termos=[];
export const areas={tempo:'Desempenho',imagem:'Como a imagem se forma',material:'Superfície e luz',mundo:'Mundo e animação',jogo:'Jogabilidade'};
function termo(area,id,pt,en,definicao,exemplo,teste,links,fonte,busca='',pedido=''){
  termos.push({area,id,pt,en,definicao,exemplo,teste,fichas:links.split(' '),fonte,busca,pedido});
}

termo('tempo','cpu','Processador','CPU · Central Processing Unit',
  'Executa a lógica do jogo e prepara instruções para desenhar cada quadro.',
  'Ao entrar na mata, veja quanto tempo vai para atualizar árvores, simular inimigos e preparar os desenhos.',
  'Compare os tempos da lógica e da renderização. Diminuir a resolução quase não ajuda quando o atraso está na lógica.',
  'instancia culling dispersao wfc','cpu','processamento gargalo script jogo lento','floresta');
termo('tempo','gpu','Processador gráfico','GPU · Graphics Processing Unit',
  'Processa em paralelo a geometria, a luz e as cores que formam a imagem.',
  'Se um lago ocupa a tela toda, desligue só a reflexão em uma captura. Compare com outra em resolução menor.',
  'Meça o tempo de GPU nas duas versões. CPU e GPU podem trabalhar ao mesmo tempo. Somar seus tempos costuma dar um resultado enganoso.',
  'reflexo neblina gtao bloom instancia','estatisticas','placa de video gargalo grafico','floresta');
termo('tempo','orcamento','Orçamento de quadro','Frame budget · FPS, frames per second',
  'É o tempo disponível para produzir cada imagem na cadência desejada. A 60 quadros por segundo, 1.000 ÷ 60 dá cerca de 16,7 ms por quadro.',
  'Se a meta for 30 FPS, o intervalo passa a 33,3 ms. Reserve parte desse tempo para as situações mais carregadas do jogo.',
  'Esses números são metas calculadas. Registre quantos quadros ultrapassam a meta ao correr pela mata.',
  'lod sombra reflexo neblina','ritmo','fps baixo queda de fps ms milissegundos taxa de quadros','floresta');
termo('tempo','cadencia','Cadência dos quadros','Frame pacing',
  'Descreve a regularidade com que os quadros aparecem na tela. Intervalos desiguais fazem uma câmera suave parecer dar pequenos saltos.',
  'Gire a câmera a uma velocidade constante e registre os intervalos de apresentação junto com o tempo gasto para produzir cada quadro.',
  'Compare a distribuição e os picos. A média de FPS pode esconder uma pausa longa ou uma fila de imagens prontas.',
  'quaternion lod clipmap','ritmo','stutter engasga da trancos microtravadas movimento irregular','camera');
termo('tempo','perfil','Análise de desempenho','Profiling · profiler',
  'Mede onde o jogo gasta tempo e memória durante uma ação concreta.',
  'Grave o mesmo caminho pelo bosque antes e depois de mudar a vegetação. Separe a primeira visita das seguintes, quando os arquivos já estão em memória.',
  'No alvo real, compare o tempo típico, o pior trecho e o percentil 95, valor que 95% dos quadros não ultrapassam. Anote também resolução e qualidade.',
  'instancia lod culling particulas','cpu','p95 gargalo profiler jogo lento como medir travamento floresta densa','floresta');
termo('tempo','draw-call','Chamada de desenho','Draw call',
  'É um comando para a placa desenhar geometria. Um objeto pode exigir mais de um comando se tiver vários materiais ou uma passagem para sombras.',
  'Na fileira de telhas, compare as chamadas com telhas separadas e com um grupo de instâncias do mesmo material.',
  'Registre as chamadas e o tempo de CPU. Menos comandos ainda podem desenhar a mesma quantidade de pixels.',
  'instancia dispersao culling','lote','draw calls muitos objetos repetidos','floresta');
termo('tempo','batching','Agrupamento de desenhos','Batching',
  'Reúne desenhos compatíveis para reduzir o trabalho de preparar comandos. Uma forma é juntar malhas estáticas que usam o mesmo material.',
  'Agrupe os detalhes de cada fachada. Deixe uma porta que precisa abrir fora da malha fixa.',
  'Compare memória e chamadas por rua. Um grupo grande demais pode manter peças ocultas no desenho.',
  'instancia gramatica culling','lote','lotes juntar objetos materiais renderizacao','floresta');
termo('tempo','instancing','Repetição por instâncias','GPU instancing',
  'O jogo fornece um modelo e uma lista de transformações. A placa repete a forma com posição, escala ou cor próprias.',
  'Separe as árvores por espécie e por região. A distribuição escolhe onde elas crescem e as instâncias reaproveitam o desenho.',
  'Veja se a variação de cor quebra os grupos de material. Compare o tempo com as copas perto e longe da câmera.',
  'instancia variacao dispersao colonizacao recorte','copias','instanciar copias floresta densa trava capim pesado','floresta');
termo('tempo','overdraw','Redesenho do mesmo pixel','Overdraw',
  'Várias superfícies cobrem o mesmo ponto da tela. Camadas de fumaça transparente podem exigir o cálculo de todas as cores sobrepostas.',
  'Aproxime a câmera da névoa da cachoeira e reduza só o tamanho dos planos de vapor.',
  'Compare o custo de GPU com a mesma contagem de partículas. Reduzir a área coberta pode valer mais que eliminar algumas gotas.',
  'particulas vidro recorte bioluz neblina','gpu','fumaça pesada transparencias folhas sobrepostas','tiros');
termo('tempo','fill-rate','Taxa de preenchimento','Fill rate',
  'É a capacidade de processar ou gravar pixels por unidade de tempo. Cobrir uma tela maior pode esgotá-la mesmo com pouca geometria.',
  'Compare uma explosão distante e a mesma explosão ocupando a tela inteira. Repita em resolução menor.',
  'Se o tempo cair, investigue também o custo do material e o tráfego de memória. O teste de resolução sozinho não identifica a causa.',
  'particulas blur bloom raios','gpu','pixel fillrate resolução pixels tela cheia','floresta');
termo('tempo','culling','Descarte por visibilidade','Frustum culling · occlusion culling',
  'O primeiro descarta o que fica fora do volume de visão da câmera. O segundo tenta excluir também o que uma parede ou outro obstáculo esconde.',
  'Separe a vila em quarteirões. Vire uma esquina e veja se os prédios ocultos saem do desenho sem sumir antes da hora.',
  'Compare chamadas e tempo de CPU. Em campo aberto pode haver poucos obstáculos para compensar o custo do teste.',
  'culling instancia clipmap','esconder','objeto desaparece atras da parede descarte camera frustum','floresta');
termo('tempo','lod','Nível de detalhe','LOD · Level of Detail',
  'Troca a representação de um objeto conforme o tamanho que ele ocupa na tela.',
  'Mantenha ramos perto da câmera e uma copa simplificada ao longe. Para a última faixa, teste um cartão com a imagem da árvore.',
  'Caminhe para a frente e para trás no limite da troca. Procure saltos na silhueta e compare triângulos e tempo de quadro.',
  'lod impostor clipmap fractal deslocamento','detalhe','popping objeto muda de forma de longe floresta densa engasga','floresta');
termo('tempo','streaming','Carregamento sob demanda','Asset streaming',
  'Traz recursos para a memória conforme o jogo se aproxima de onde eles serão usados.',
  'Peça o próximo setor da estrada antes da curva. Ative o setor só quando os recursos essenciais estiverem prontos.',
  'Faça a curva em velocidade máxima e volte imediatamente. Meça a pausa da primeira visita e o pico de memória ao manter dois setores.',
  'clipmap lod interior','carga','carregar mapa congela ao entrar area tela de loading','setores');
termo('tempo','mip-streaming','Residência de texturas','Mipmap streaming',
  'Escolhe quais resoluções das texturas ficam na memória. O jogo pode carregar só uma versão pequena para um objeto distante.',
  'Ao aproximar a câmera do asfalto, antecipe a chegada dos detalhes finos da rachadura.',
  'Confira memória e tempo até a superfície ficar nítida. Com um orçamento apertado, a textura pode continuar borrada perto da câmera.',
  'splat triplanar desgaste','memoria','textura demora carregar borrada vram memoria','setores');

termo('imagem','uv','Coordenadas de textura','UV · texture coordinates',
  'U e V são dois eixos que indicam onde buscar uma cor na imagem. Costumam acompanhar a largura e a altura da textura.',
  'Aplique uma grade no modelo. Para a marca acompanhar a vela ao vento, use as coordenadas do tecido.',
  'Procure quadrados esticados e linhas interrompidas nas emendas. Em rochas sem um bom mapeamento, teste projeção por três lados.',
  'triplanar decal interior fluxo veios splat','texturas','textura esticada escorre desliza costura mapeamento');
termo('imagem','mipmaps','Versões menores da textura','Mipmaps · mipmapping',
  'Uma sequência de imagens reduzidas representa a mesma superfície quando ela ocupa poucos pixels.',
  'Veja uma faixa pintada no asfalto em ângulo baixo. Compare a textura completa com a escolha filtrada das versões menores.',
  'Procure cintilação à distância e perda de detalhe de perto. A sequência usa memória extra quando fica toda carregada.',
  'aa recorte veios triplanar','texturas','piso piscando ao andar textura tremendo chao cintila serrilhado','piso');
termo('imagem','vertices','Programa de vértices','Vertex shader',
  'É a etapa que calcula a posição dos pontos da malha. Também pode passar cores e coordenadas para o desenho da superfície.',
  'No capim, dê peso zero ao pé e aumente o peso até a ponta. Use a posição da raiz para atrasar o vento em cada tufo.',
  'Congele a onda e olhe a base e a sombra. Poucos segmentos deixam a folha rígida e um limite de visibilidade estreito pode cortar o movimento.',
  'vento carpas deslocamento raiz','crysis','shader de vertices vertice balancar vegetacao vento capim raiz presa');
termo('imagem','fragmentos','Programa de fragmentos','Fragment shader · pixel shader',
  'Calcula a contribuição de uma parte da superfície para a imagem. Um pixel pode receber vários fragmentos.',
  'No musgo, leia a máscara e misture as cores da pedra e da planta nos pontos cobertos.',
  'Compare o material com uma versão de cor lisa no mesmo enquadramento. Observe o tempo de GPU quando a parede ocupa a tela.',
  'splat triplanar parallax toon interior','programa','shader de fragmentos pixel pintar material caro');
termo('imagem','framebuffer','Memória da imagem','Framebuffer · render target',
  'Agrupa destinos de desenho, como cor e profundidade. Um passe pode guardar a vista numa textura para o próximo passe ler.',
  'Desenhe o lago sem a superfície em um destino separado. Depois use essa imagem para desviar a vista do fundo.',
  'Mostre a imagem intermediária isolada e confira a escala ao redimensionar a janela. Cada cópia exige memória.',
  'reflexo refracao bloom blur','quadro','buffer de cor passe imagem intermediaria rendertexture');
termo('imagem','profundidade','Mapa de profundidade','Depth buffer · Z-buffer',
  'Guarda profundidades para decidir quais superfícies passam no teste de visibilidade. Em perspectiva, os números normalmente não representam metros diretamente.',
  'Use o mapa da câmera para distinguir o peixe submerso da margem. Converta a leitura antes de comparar distâncias reais.',
  'Inspecione o mapa sozinho e confira superfícies transparentes, que podem não gravar profundidade.',
  'ao gtao refracao foco sombra','profundidade','buffer profundidade depth test perto longe','piso');
termo('imagem','z-fighting','Superfícies em disputa','Z-fighting',
  'Duas faces quase no mesmo plano se alternam na imagem porque o teste de profundidade não consegue separá-las de modo estável.',
  'Se o piso pisca ao andar, esconda a segunda face ou a faixa pintada. Verifique também se uma textura distante continua tremendo sem essa camada.',
  'Remova duplicatas e confira os planos de corte da câmera. Repita o mesmo trajeto, inclusive de longe. Uma folga exagerada pode fazer a faixa flutuar.',
  'decal aa parallax','precisao','z fighting zfighting piso piscando ao andar chao pisca treme cintila sobreposto textura piscando ao mover camera','piso');
termo('imagem','aliasing','Cintilação no movimento','Temporal aliasing',
  'Um detalhe menor que um pixel pode aparecer em um quadro e desaparecer no seguinte quando a câmera muda de posição.',
  'Passe devagar por uma grade. Observe se os fios somem em pedaços mesmo sem uma segunda superfície sobreposta.',
  'Compare imagem parada e movimento com a mesma exposição. Confira primeiro a filtragem de texturas e depois as bordas geométricas.',
  'aa recorte grao veios','serrilha','piso piscando ao andar chao treme serrilhado aliasing temporal shimmer','piso');
termo('imagem','taa','Suavização temporal','TAA · Temporal Anti-Aliasing',
  'Combina amostras do quadro atual com o histórico de imagens anteriores para estabilizar detalhes finos.',
  'Experimente nas folhas que cintilam ao caminhar. Confira se o movimento dos galhos também chega ao cálculo que reaproveita o histórico.',
  'Procure um rastro atrás de objetos rápidos e nas bordas recém-reveladas. Compare em movimento, com a mesma resolução.',
  'aa vento carpas','serrilha','aa ghosting rastro imagem fantasma borrão','piso');
termo('imagem','msaa','Suavização por múltiplas amostras','MSAA · Multisample Anti-Aliasing',
  'Amostra a cobertura de uma borda em vários pontos do pixel. Ajuda principalmente no contorno dos triângulos.',
  'Compare o corrimão modelado com um fio pintado numa textura. Os dois podem reagir de forma diferente ao mesmo ajuste.',
  'Observe a memória dos alvos de desenho e as bordas das folhas recortadas. O filtro pode deixar a textura interna intacta.',
  'aa recorte','serrilha','aa anti aliasing serrinha borda denteada');
termo('imagem','alfa','Recorte por transparência','Alpha test · alpha cutout',
  'Usa um limite para manter ou descartar cada fragmento. Uma folha pode ter contorno recortado sem misturar o fundo em cada ponto.',
  'Deixe passar o céu entre os folíolos da palmeira e aplique o mesmo recorte na sombra.',
  'Confira a copa de longe. Ao reduzir a textura, o filtro pode apagar partes finas. Para vidro translúcido, um corte binário costuma ser insuficiente.',
  'recorte sss impostor','card','fundo preto retangulo folha transparência alpha clip');

termo('material','pbr','Materiais com base física','PBR · Physically Based Rendering',
  'A luz que o material devolve depende de propriedades da superfície. A cor da tinta fica separada da iluminação que cai sobre ela.',
  'Troque o céu de meio-dia por uma sala escura. O mesmo ouro precisa refletir o novo ambiente.',
  'Desligue os reflexos de ambiente por um instante. Um metal sem nada para refletir pode parecer preto mesmo com os mapas certos.',
  'pbr vidro veios desgaste variacao','ouro','metal preto material plastico realista');
termo('material','aspereza','Aspereza e metalicidade','Roughness · metalness',
  'A aspereza alarga e suaviza o reflexo. A metalicidade indica onde a superfície exposta se comporta como metal.',
  'Na lataria descascada, separe o metal nu, a tinta e o óxido. Tinta e ferrugem costumam agir como isolantes.',
  'Gire uma única luz. Se a parte áspera ficar espelhada, veja se o mapa traz brilho liso (smoothness), que usa a escala inversa.',
  'desgaste pbr variacao veios','malha','metallic ferrugem verniz reflexo fosco');
termo('material','normal','Mapa de normais','Normal map',
  'Muda a direção que a luz considera em cada ponto. As saliências continuam dentro do contorno original.',
  'Use na casca de uma árvore vista de frente. Para alterar a silhueta do tronco, desloque vértices.',
  'Passe uma luz de lado a lado. Se os sulcos virarem lombadas, confira o sentido do canal verde e a orientação das tangentes.',
  'normal parallax deslocamento triplanar fluxo','normais','relevo invertido normal mapping textura lisa');
termo('material','mascara','Máscara de mistura','Blend mask',
  'Um valor por ponto define quanto entra de cada camada. Entre o preto e o branco cabem transições.',
  'Na encosta, aumente o musgo só nas frestas. Use outra máscara, da base à ponta da folha, para prender a raiz ao terreno.',
  'Veja a máscara em cinza antes da mistura. Uma faixa branca na base explica por que o pé do capim sai do chão.',
  'splat desgaste raiz vento variacao','mapa','splatting peso raiz fixa grama folhas secas');
termo('material','ibl','Luz captada do ambiente','IBL · Image-Based Lighting',
  'Usa uma imagem do entorno para estimar a luz que chega de muitas direções.',
  'Coloque lado a lado uma esfera fosca e uma polida. Use a mesma captura de céu para iluminar a primeira e refletir na segunda.',
  'Gire o céu sem mover os objetos. Observe se o lado iluminado e o reflexo mudam juntos. A captura não acompanha sozinha uma porta que se abre.',
  'ibl pbr vidro','iluminacao','hdri cubemap mapa de ambiente');
termo('material','gi','Iluminação global','GI · Global Illumination',
  'Inclui a luz que encontra outras superfícies antes de chegar ao ponto observado.',
  'Compare o piso junto à parede vermelha com e sem luz indireta. Procure a cor que a parede devolve ao chão.',
  'Desligue a luz principal. Iluminação gravada em textura pode permanecer mesmo quando a lâmpada se apaga.',
  'gi emissao ao','gi','luz indireta bounce rebatimento');
termo('material','ssao','Oclusão na imagem','SSAO · Screen Space Ambient Occlusion',
  'Estima quanto da luz ambiente a vizinhança bloqueia a partir de pontos próximos na imagem e de suas profundidades.',
  'Escureça o contato entre caixas e piso. Para uma sensação de peso, mantenha as faces abertas claras.',
  'Leve a caixa até a borda da tela. A contribuição de um vizinho pode sumir quando ele sai de vista.',
  'ao gtao raiz','ssao','ao sombra de contato parece que flutua ambient occlusion');
termo('material','gtao','Oclusão por horizontes','GTAO · Ground-Truth Ambient Occlusion',
  'Estima a abertura em torno de um ponto procurando obstáculos em cortes da imagem. Continua limitada pelo que a câmera vê.',
  'Compare o encontro de duas paredes com o SSAO atual. Mantenha a escala das frestas igual e varie a quantidade de direções amostradas.',
  'Inspecione ruído em movimento, manchas atrás de objetos finos e tempo de GPU. Um filtro forte pode apagar os contatos que você queria.',
  'gtao ao','intel','ao sombra em frestas oclusao ambiente');
termo('material','pcf','Filtragem de sombra','PCF · Percentage-Closer Filtering',
  'Compara a profundidade do ponto com várias amostras do mapa de sombras e calcula a fração iluminada.',
  'Use uma área de busca fixa para suavizar os degraus na sombra de uma grade.',
  'Afaste a grade do chão. Se a faixa suave continuar da mesma largura e precisar crescer, experimente PCSS.',
  'sombra pcss','sombraMapa','shadow map borda quadrada tremendo');
termo('material','pcss','Penumbra de largura variável','PCSS · Percentage-Closer Soft Shadows',
  'Localiza quem bloqueia a luz, estima a largura da penumbra e escolhe a área que o filtro vai consultar.',
  'Observe a sombra de um poste. A borda deve ser mais definida junto ao pé que na ponta distante.',
  'Compare com PCF fixo na mesma câmera. Verifique se a busca extra cabe no quadro e se a sombra fina do fio ainda aparece.',
  'pcss sombra','pcss','sombra dura sombra suave contato');
termo('material','fresnel','Reflexo conforme o ângulo','Fresnel effect',
  'Ao olhar de raspão para a água ou para uma vidraça, vemos uma parcela maior de luz refletida.',
  'Na margem próxima, deixe ver as pedras através da água. Na direção do horizonte, confira se o céu ganha espaço.',
  'Mova a câmera em arco. Uma faixa clara sempre no mesmo ponto pode estar pintada na textura.',
  'fresnel reflexo refracao vidro','vidro','vidro invisivel reflexao angular agua espelho');
termo('material','sss','Espalhamento sob a superfície','SSS · Subsurface Scattering',
  'A luz entra no material, muda de direção e pode sair em outro ponto. Isso suaviza a passagem entre luz e sombra.',
  'Reserve o cálculo mais detalhado para pele ou cera perto da câmera. Em folha fina, teste antes uma aproximação que ilumina o verso.',
  'Gire a luz para trás da orelha. Se o rosto inteiro parecer de cera, confira a escala da distância percorrida pela luz.',
  'sss recorte emissao','pele','folhas escuras translucidez contraluz pele');
termo('material','emissao','Emissão de luz','Emissive material',
  'Faz a superfície aparecer acesa. A contribuição para a iluminação das paredes depende da técnica de luz indireta ou de uma luz separada.',
  'Acenda o papel da lanterna com o halo desligado. Depois veja se falta uma luz local para ler a placa ao lado.',
  'Alterne a emissão e confira a parede com exposição fixa. Se só o papel mudar, o material ainda não ilumina a vizinhança.',
  'emissao bloom bioluz','luz','lanterna nao ilumina escuro emissivo');
termo('material','hdr','Faixa dinâmica ampla','HDR · High Dynamic Range',
  'Guarda intensidades acima do branco comum enquanto a cena ainda está sendo calculada. Isso ajuda a distinguir uma lâmpada de uma parede branca.',
  'Separe os pontos mais fortes antes de espalhar o brilho. Compare a borda quente da película com os reflexos alinhados da lente.',
  'Inspecione a imagem antes da conversão para a tela. Se tudo já estiver limitado ao branco, o filtro perde a diferença entre as intensidades.',
  'bloom halation flare aces emissao','hdri','estourado brilho glow clarão');
termo('material','tom','Conversão de tons','Tone mapping · ACES, Academy Color Encoding System',
  'Comprime a luminosidade da cena para o que a tela consegue mostrar. Uma curva inspirada em ACES cobre só parte desse sistema de cor.',
  'Ajuste uma janela clara e um rosto à sombra na mesma tomada. Congele a exposição para comparar as curvas.',
  'Veja se ainda há detalhes nas nuvens e na pele. Duas conversões em sequência podem achatar o contraste.',
  'aces cor nuvens','cor','tone mapper cor lavada contraste branco');
termo('material','lut','Tabela de conversão de cores','LUT · Look-Up Table',
  'Guarda cores de saída para um conjunto de cores de entrada. O jogo consulta a tabela e interpola as vizinhas.',
  'Aplique um clima de fim de tarde à cena e componha os indicadores de vida depois, para manter a leitura das cores.',
  'Teste primeiro uma tabela neutra. Se a imagem mudar, confira a faixa de entrada e a etapa em que ela é aplicada.',
  'cor aces grao','lut','color grading tratamento de cor filtro');
termo('material','dof','Profundidade de campo','DOF · Depth of Field',
  'A distância ao plano de foco determina quanto cada região perde nitidez. No desfoque uniforme, a distância não participa.',
  'Ao atender o telefone, foque o aparelho e confira a estrada ao fundo. Deixe a legenda fora do efeito.',
  'Procure vazamento de cor do fundo sobre o fio do telefone. Reduza a abertura ou revise a separação entre os planos.',
  'foco blur','camera','fora de foco embaçado bokeh');
termo('material','volume','Espalhamento no ar','Volume scattering',
  'Gotículas e partículas desviam parte da luz para a câmera e parte para fora da linha de visão.',
  'Compare a bruma que clareia as montanhas com o feixe que aparece quando o sol passa entre as tábuas.',
  'Mova o obstáculo. Uma cor aplicada só pela distância pode separar planos, mas não descreve a sombra que o obstáculo lança na névoa.',
  'bruma neblina nuvens raios rayleigh','volume','fog nevoa distancia luz volumetrica');
termo('material','fluxo','Campo de direções','Flow map',
  'Dois canais de uma textura dizem para onde deslocar a leitura de outra, como a da espuma.',
  'Pinte uma corrente que se divide ao chegar à pedra. Mantenha o reflexo desligado até o sentido ficar claro.',
  'Troque a espuma por uma grade. Procure emendas na repetição e estiramento na curva. A corrente visual não arrasta o barco por conta própria.',
  'fluxo reflexo causticas bioluz','fluxo','rio parado agua corrente espuma direcao');


termo('mundo','semente','Semente de geração','Random seed',
  'Escolhe o ponto de partida da sequência de números pseudoaleatórios. Com o mesmo algoritmo, entradas e ordem de chamadas, dá para repetir um cenário.',
  'Guarde a semente da floresta em que uma árvore nasceu na trilha. Gere as árvores separadamente das pedras para que uma mudança nas pedras não altere a mata.',
  'Recarregue o mapa e compare posições. Ao trocar de versão, guarde também os parâmetros e confira se o gerador continua compatível.',
  'ruido erosao dispersao variacao veios wfc','semente','procedural geração aleatoria repetir mapa','setores');
termo('mundo','wfc','Escolha por vizinhança','WFC · Wave Function Collapse',
  'Cada casa do mapa começa com opções de peças. Uma escolha elimina possibilidades incompatíveis nas vizinhas, e a restrição se propaga.',
  'Faça as saídas de estrada coincidirem. Uma gramática de formas pode cuidar dos prédios dentro dos quarteirões.',
  'Guarde a semente se uma célula ficar sem opção. Teste também o caminho até a saída. Encaixe local não garante um mapa atravessável.',
  'wfc gramatica','wfc','tilemap labirinto cidade procedural','patrulha');
termo('mundo','recursao','Ramificação por regra','Recursion · branching',
  'Cada galho repete a regra em escala menor até atingir um limite. O número de pontas pode crescer depressa.',
  'Varie o ângulo dos filhos de um tronco. Para ocupar uma copa desenhada à mão, compare com o crescimento por pontos de atração.',
  'Conte os ramos antes de aumentar a profundidade. Dobre a distância da câmera e veja quantos ainda aparecem.',
  'fractal colonizacao gramatica','plantas','arvore fractal recursiva sistema l');
termo('mundo','atratores','Pontos de atração','Space colonization',
  'Os pontos no volume da copa indicam o espaço ainda livre. Os galhos próximos crescem na direção deles e descartam os pontos alcançados.',
  'Deixe um vão nos pontos acima de um telhado para abrir uma janela na copa.',
  'Exiba os pontos restantes. Se nenhum ramo chegar até eles, confira a distância de influência e a posição inicial do tronco.',
  'colonizacao fractal dispersao','colonia','arvores galho crescimento colonizacao espacial');
termo('mundo','particulas','Sistema de partículas','Particle system · emitter',
  'Um emissor cria elementos com duração, velocidade e aparência próprias. Ao fim da vida, cada elemento pode dar lugar a outro.',
  'Solte um pulso de gotas no impacto e mantenha uma emissão mais lenta de névoa. Para pétalas, varie a queda e o giro.',
  'Observe o pico de partículas vivas durante vários impactos. Se o custo crescer só quando a câmera chega perto, investigue a área coberta.',
  'particulas bioluz neblina','particula','vfx respingos efeitos visuais petalas fumaça polen','tiros');
termo('mundo','deformacao','Animação dos vértices','Vertex animation',
  'Deforma pontos da malha a cada quadro. Pesos diferentes ao longo do corpo controlam onde a animação faz mais força.',
  'Aumente o movimento em direção à cauda da carpa ou à ponta do capim. Desloque o instante de cada onda conforme a posição no mundo.',
  'Pause no extremo da curva. Veja se o corpo cruza a margem ou se as raízes saem do lugar. Confira a sombra e os limites usados no descarte.',
  'vento carpas raiz','peixe','adicionar vento ao capim mantendo as raizes fixas grama balanca rajada','vento');
termo('mundo','quaternion','Rotação por quatérnio','Quaternion · SLERP, Spherical Linear Interpolation',
  'Um quatérnio de comprimento unitário representa uma orientação em 3D. A interpolação esférica permite viajar entre duas orientações pelo arco curto.',
  'Suavize a câmera ao virar uma esquina. Se quiser mostrar uma volta inteira, forneça orientações intermediárias, pois a inicial e a final coincidem.',
  'Cruze a passagem de 359 para 1 grau. Confira se a câmera percorre o arco curto sem inverter o horizonte.',
  'quaternion carpas','girar','gimbal lock giro camera rodando','camera');
termo('mundo','passo','Passo da simulação','Fixed timestep · delta time',
  'O passo é o intervalo de tempo que a simulação avança por atualização. Com passo fixo, um quadro pode conter nenhuma ou várias atualizações de física.',
  'Calcule saltos em passos regulares e use segundos para expressar velocidade. Registre o toque entre atualizações para não perder o comando.',
  'Compare a altura e a duração do salto com taxas de desenho diferentes. Limite a recuperação após uma pausa longa para evitar uma fila crescente de passos.',
  'quaternion carpas vento','tempo','fps fisica velocidade pulo salto muda com fps','pulo');
termo('mundo','interpolacao','Movimento entre passos','Physics interpolation',
  'Combina duas poses conhecidas para exibir posições intermediárias quando o desenho e a física rodam em ritmos diferentes.',
  'Faça a câmera seguir a pose visual do jogador. Ao reaparecer num ponto salvo, descarte a pose anterior para evitar um voo pelo mapa.',
  'Reduza a frequência da física durante o teste. A suavização pode custar um pequeno atraso visual. Confira a resposta ao mudar de direção.',
  'quaternion carpas','interpolar','camera segue jogador tremendo jitter','camera');
termo('mundo','transicao','Transição de animação','Animation transition rule',
  'Uma condição decide quando sair de uma animação e entrar em outra. A mistura controla como as poses se encontram.',
  'Passe do nado lento à arrancada pela velocidade da carpa. Para voltar, use um limite um pouco menor.',
  'Oscile a velocidade na fronteira. Uma troca a cada quadro causa tremor mesmo quando o movimento da carpa é contínuo.',
  'carpas quaternion','transicao','blend correr andar troca pose animacao','patrulha');
termo('jogo','loop','Ciclo do jogo','Game loop',
  'Lê comandos, avança o mundo e desenha o resultado. Física, animação e desenho podem ter ritmos próprios.',
  'Ao pausar o jogo, congele o rastro na água junto com os peixes. Mantenha os comandos do menu ativos.',
  'Pause por vários segundos e retome. Confira se o primeiro quadro pula a animação ou cria uma rajada de eventos atrasados.',
  'carpas bioluz vento','ciclo','pausa update input congelar','pulo');
termo('jogo','colisao','Camadas de colisão','Collision layer · collision mask',
  'A camada identifica a qual grupo o corpo pertence. A máscara seleciona os grupos que ele procura na consulta de física.',
  'Faça o teste de chão do personagem aceitar pontes e terreno e ignorar folhas e névoa. Use formas simples para a travessia.',
  'Mostre as formas de colisão. Pule na borda de um degrau e atravesse o capim. Alterar a malha visível pode deixar a colisão antiga no lugar.',
  'deslocamento dispersao vento','colisao','hitbox collision collider atravessa chao parede obstaculo','pulo');
termo('jogo','raio','Consulta por raio','Ray casting · raycast',
  'Uma consulta verifica o que cruza um segmento, por exemplo, entre os olhos do vigia e o jogador.',
  'Antes de lançar um disparo, confirme se a parede bloqueia a linha de visão. Exclua o corpo de quem dispara.',
  'Desenhe o segmento e marque o primeiro contato. Um raio sem largura pode passar por uma fresta estreita demais para o projétil.',
  'decal particulas culling','raio','mirar tiro acerto linha de visao ray casting','tiros');
termo('jogo','pool','Reserva de objetos','Object pooling · object pool',
  'Mantém objetos disponíveis para reutilizar sem criar e destruir uma cópia a cada evento.',
  'Recicle projéteis e marcas de impacto. Restaure velocidade, dono, temporizadores e sinalizadores de dano antes de devolver cada objeto ao jogo.',
  'Faça uma rajada maior que a reserva. Defina o que acontece quando ela acaba. Compare alocações e memória retida ao fim da luta.',
  'decal particulas bioluz','reuso','pooling tiros travamento alocacoes lixo garbage collection','tiros');
termo('jogo','fsm','Máquina de estados finitos','FSM · Finite State Machine',
  'Um personagem fica em um estado por vez nessa máquina. Eventos e condições determinam as transições permitidas.',
  'Ao ouvir passos, o guarda deixa a patrulha para investigar. Se perder a pista, retoma o percurso a partir de um ponto acessível.',
  'Exiba o estado e a causa da última mudança. Teste ouvir o jogador enquanto o guarda já o persegue para evitar ordens conflitantes.',
  'carpas quaternion','estado','ia npc perseguir inimigo patrulha comportamento','patrulha');
termo('jogo','navmesh','Malha de navegação','NavMesh · Navigation Mesh',
  'Descreve a área em que o agente pode planejar uma rota. A passagem entre regiões conectadas orienta a busca de caminho.',
  'Faça o guarda contornar o lago e usar a ponte. Adeque a área livre à largura do agente.',
  'Desenhe o caminho calculado e compare com o realmente percorrido. Uma rota válida ainda precisa de movimento e tratamento de obstáculos móveis.',
  'wfc dispersao deslocamento','navegar','pathfinding npc preso encontrar caminho inimigo','patrulha');
termo('jogo','checkpoint','Ponto de retorno','Checkpoint · save state',
  'Registra o estado necessário para retomar a partida, como região, posição segura e portas que já abriram.',
  'Salve também a semente e as mudanças do jogador. Recrie o setor e espere a colisão ficar pronta antes de liberar o personagem.',
  'Feche o jogo e carregue duas vezes. Confira se o baú continua vazio e se um arquivo inválido oferece recuperação em vez de apagar o progresso.',
  'wfc ruido clipmap','salvar','save game salvar progresso renascer respawn','checkpoint');
