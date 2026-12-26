// Os passos e os pedidos de implementação são propostas da biblioteca.
export const novas = [];
export const oficina = {};

function ficha(cartao, repare, passos, pratica, pedido, fontes, extras = []) {
  novas.push(cartao);
  oficina[cartao[0]] = { repare, passos, pratica, pedido, fontes, extras };
}

ficha(['raiz','s','Raízes na sombra','grass root shading · vertex colors','Tufos de capim separados do chão por uma linha clara.','Pintar a base de preto. O solo ainda recebe luz do céu.',1,'Campo aberto, fazenda'],
  'Olhe entre as folhas. Onde elas se juntam, o verde escuro quase se confunde com o terreno.',
  ['Pinte a base de uma folha com o tom da terra à sombra e reserve o tom mais claro para a ponta.',
   'Faça uma transição curta entre as duas cores. A nova folha já nasce com essa sombra pintada.',
   'Leve parte do verde da base ao solo. Abra clareiras para conferir se a terra ainda parece terra.'],
  'No Three.js, grave o degradê no atributo color da geometria e ative vertexColors no material. Ele acompanha a folha mesmo sem uma luz móvel. Em capim ralo, reduza o escurecimento, pois ali o sol alcança o chão.',
  'Aproxime a cor da base do capim da cor do solo. Concentre a transição no terço inferior com cores nos vértices. Preserve as pontas e compare uma clareira com um tufo fechado.',
  'crysis malha grama');

ficha(['variacao','s','Cor por peça','per-instance color variation','Telhas repetidas, manchas verdes e folhas secas.','Sortear uma nova cor a cada quadro. A superfície vai piscar.',1,'Vilas, paisagem'],
  'As áreas mais amarelas juntam várias folhas. No telhado, cada peça conserva o tom do começo ao fim.',
  ['Escolha uma paleta curta. Reserve o tom mais seco para poucas folhas.',
   'Use a posição no terreno para colorir manchas grandes. Dentro de cada mancha, varie um pouco cada peça.',
   'Guarde o tom com a peça. Ao mover a câmera, confira se a mesma folha continua amarela.'],
  'Em InstancedMesh, use setColorAt em cada cópia e marque instanceColor.needsUpdate ao terminar. A cor multiplica a do material. Comece com uma base clara para ter espaço para variar. Nas folhas secas, misture também um modelo curvado.',
  'Dê a cada telha um tom de barro estável pelo índice da instância. Para o campo, misture variação por posição com folhas secas esparsas. Preserve o desenho do telhado e a posição dos tufos durante a comparação.',
  'mapa copias grama',['telhas']);

ficha(['vento','m','Rajadas no capim','wind waves · vertex animation','Vento que cruza uma encosta ou uma plantação.','Mexer todas as folhas na mesma hora ou deslocar o pé.',1,'Exploração, corrida'],
  'Pause quando a ponta de um tufo estiver inclinada. O tufo seguinte ainda está quase reto e os pés continuam no chão.',
  ['Marque a altura ao longo da folha, de zero no pé a um na ponta. Use essa marca mesmo em terreno inclinado.',
   'Faça uma onda avançar com o tempo. A posição da raiz na direção do vento decide quando a onda chega a cada tufo.',
   'Multiplique o balanço pela altura ao quadrado. A raiz recebe zero e a ponta percorre o arco maior.'],
  'No vertex shader do Three.js, passe o tempo por um uniform. Use a posição da raiz no mundo, já com a transformação de cada instância, para calcular a fase. Acrescente uma oscilação pequena por folha e repita a deformação no material de sombra. Use menos segmentos ao longe.',
  'Anime o capim com uma onda que atravesse a encosta da esquerda para a direita. Calcule a fase pela raiz no mundo e pese o desvio pelo quadrado da altura local. Fixe os pés e sincronize as sombras. Inclua pausa para inspecionar uma rajada.',
  'capim crysis shader grama');

ficha(['dispersao','m','Distribuição de plantas','object scattering · Poisson disk','Preencher um acostamento preservando a pista livre.','Espalhar com densidade uniforme ou deixar os tufos se atravessarem.',1,'Trilhas, fazenda'],
  'A faixa de terra continua livre. Os tufos se juntam mais de um lado que do outro e deixam espaços para plantas maiores.',
  ['Pinte no terreno uma máscara, uma imagem em que as partes claras aceitam mais plantas.',
   'Sorteie posições dentro dela e recuse as que ficarem perto demais de outra planta.',
   'Só então escolha o modelo para cada ponto. Distribuir decide onde plantar. Instanciar reaproveita cada modelo.'],
  'Em Geometry Nodes no Blender, ligue Distribute Points on Faces em modo Poisson Disk a Instance on Points. Use Selection para retirar a pista e Density Factor para a máscara. Confira Distance Min na escala real da planta. Para celular, salve as posições e descarte grupos distantes.',
  'Plante tufos por Poisson Disk apenas no acostamento. Deixe o asfalto fora da seleção, varie a densidade com uma máscara e reserve um raio por porte. Guarde a semente e desenhe as espécies repetidas com instâncias.',
  'capim folhas copias grama');

ficha(['recorte','s','Folhas em planos recortados','leaf cards · alpha cutout / alpha test','Ramos e palmeiras com muitos recortes pequenos.','Planos muito maiores que o ramo. Até a parte vazia exige trabalho.',1,'Selva, ilhas'],
  'O retângulo em volta do ramo desaparece. Através dos vãos dá para ver a mesma paisagem de antes.',
  ['Desenhe o ramo num plano. Guarde a silhueta em um canal chamado alfa.',
   'Nos pontos abaixo do limite de alfa, descarte o desenho. Nos demais, mostre a folha inteira.',
   'Cruze planos em ângulos diferentes para manter o volume quando a câmera passar de lado.'],
  'No Blender, use o alfa da imagem para misturar Transparent BSDF com o material da folha através de um limite. Em Three.js, use alphaTest e DoubleSide. Observe as bordas de longe e ajuste o limite nas versões menores da textura. Para ver a luz através da folha, trate a translucidez separadamente.',
  'Recorte os folíolos pelo alfa, inclusive na sombra. Mostre frente e verso, teste o perfil do plano e ajuste o corte até os vãos sobreviverem com a câmera em movimento.',
  'capim card grama');

ficha(['deslocamento','s','Deslocamento da superfície','displacement mapping','Rochas vistas contra o céu e rachaduras em primeiro plano.','Superfície com poucos vértices para o tamanho das fendas.',3,'Escalada, exploração'],
  'A linha da pedra contra o céu muda. Compare com o relevo pela luz e com o parallax, que preservam o contorno da malha.',
  ['Guarde a altura em uma imagem. Defina o nível que representa a superfície original.',
   'Divida a superfície em pontos próximos e empurre cada ponto para dentro ou para fora segundo a altura.',
   'Confira a silhueta de lado. Uma fenda menor que o espaço entre os pontos pode sumir.'],
  'No Blender, subdivida o asfalto e use o modificador Displace com o mapa de rachaduras, ajustando Midlevel e Strength. No Three.js, use displacementMap, displacementScale e displacementBias em uma malha já densa. Recalcule as normais se deslocar os pontos na CPU. Colisões exigem ajuste próprio.',
  'Desloque a rocha de verdade com um mapa de altura. Compare a silhueta em ângulo baixo com normal mapping e parallax. Preserve as emendas e use uma versão simplificada à distância.',
  'vertices malha deslocar relevo',['asfalto']);

ficha(['desgaste','s','Pintura gasta e ferrugem','wear mask · chipped paint','Portas tocadas com frequência e madeira exposta à chuva.','Espalhar ferrugem pela madeira ou corroer toda quina por igual.',1,'Exploração, cenário urbano'],
  'A tinta falha primeiro perto do fecho e nas bordas. Na versão de madeira, os riscos revelam veios por baixo.',
  ['Separe tinta e substrato em duas camadas. Uma máscara regula quanto de cada uma aparece.',
   'Comece pelos pontos de atrito. Quebre o contorno da mancha com riscos menores.',
   'No ferro exposto à umidade, acrescente óxido fosco. Na madeira, deixe aparecer a fibra.'],
  'No Substance Painter, grave os mapas da malha e use Metal Edge Wear como início da máscara. Corrija à mão as regiões de contato. No Blender, use a mesma máscara na cor, na rugosidade e na fração metálica. Para celular, exporte o resultado em texturas. Tinta e ferrugem cobrem o metal e se comportam como isolantes.',
  'Desgaste a pintura no fecho e nas quinas. Revele metal polido nos pontos de atrito, óxido fosco sob a chuva e tinta intacta no miolo. Aplique a máscara também à rugosidade e à resposta metálica.',
  'mapa metal tinta ouro',['madeira']);

ficha(['vidro','s','Vidro e reflexão angular','glass transmission · Fresnel','Vitrines que deixam ver o interior e refletem a rua.','Baixar só a opacidade. O reflexo fica igual em todos os ângulos.',3,'Arquitetura, direção'],
  'Na face frontal, veja o telefone. No painel lateral, visto de raspão, o céu refletido encobre mais do interior.',
  ['Separe a vista através da placa da paisagem refletida nela.',
   'A proporção depende do ângulo de visão. De frente, a luz atravessa mais. De raspão, o reflexo domina.',
   'Reserve o desvio forte do fundo para vidro espesso ou curvo. Uma placa fina quase plana pede sutileza.'],
  'No Blender, use Principled BSDF com Transmission Weight alto, rugosidade baixa e IOR próximo de 1,5 como ponto de partida. No Three.js, use MeshPhysicalMaterial com transmission e opacity igual a 1. Dê ao vidro um ambiente para refletir. Em tela pequena, compare com um reflexo fixo.',
  'Modele o vidro da cabine com transmissão, reflexão de Fresnel e ambiente visível. Mantenha o telefone legível de frente e confira o céu refletido na face lateral. Não pinte uma faixa branca fixa no vidro.',
  'vidro fisico placa ouro');

ficha(['veios','s','Veios de madeira','procedural wood grain','Tábuas compridas com fibras que acompanham o corte.','Trocar a direção do veio a cada face da mesma tábua.',1,'Construção, navegação'],
  'As linhas dobram ao redor dos nós e continuam na direção comprida da tábua. Nenhuma delas atravessa a junta.',
  ['Escolha a direção da fibra. Comece com faixas finas, quase paralelas.',
   'Deforme a posição das faixas com um ruído suave. Perto de um nó, faça as linhas contornarem o centro.',
   'Mude o ponto de partida de uma tábua para outra. Aproveite só parte do padrão para variar a aspereza.'],
  'No Three.js, gere o padrão uma vez em um canvas e use CanvasTexture. Para um tronco que pode ser cortado em qualquer direção, calcule a distância ao eixo em coordenadas locais e distorça os anéis antes de colorir. Reduza as linhas muito finas se elas piscarem ao longe.',
  'Crie veios procedurais no sentido de cada tábua, perturbe a posição das faixas em duas escalas e abra as fibras ao redor dos nós. Varie a origem por peça e preserve as juntas.',
  'ruido shader perlin');

ficha(['nuvens','a','Camadas de nuvens','cloud layers · volumetric clouds','Céu aberto com massas de luz e sombra.','Calcular um volume inteiro para uma janela pequena no fundo da cena.',3,'Voo, mundo aberto'],
  'O topo das nuvens recebe mais luz. Entre as massas aparecem trechos de céu limpo.',
  ['Escolha onde o vapor se concentra. Comece pela forma grande e retire pedaços pequenos nas bordas.',
   'Numa nuvem com volume, percorra trechos do ar até a câmera e estime quanta luz do sol chega a cada trecho.',
   'Para uma vista distante, pinte luz e sombra em camadas recortadas. A ilustração usa esse atalho.'],
  'No Blender, ligue um ruído tridimensional a uma rampa de contraste e use o resultado na densidade de Principled Volume dentro de um volume estreito. No Unreal, compare as amostras de Volumetric Cloud com um céu pronto. A estimativa de custo aqui vale para a versão volumétrica.',
  'Modele nuvens em uma faixa de altitude com uma máscara de cobertura e ruído menor nas bordas. Deixe vãos de céu e ilumine o topo. Prepare uma versão distante com camadas pintadas.',
  'volume nuvem nubis');

ficha(['bruma','a','Bruma por distância','distance fog · haze','Separar montanhas e clarear a estrada perto do horizonte.','Usar a mesma névoa em todos os planos ou tentar desenhar feixes com ela.',1,'Estrada, trilha'],
  'A cerca próxima mantém os tons escuros. As montanhas distantes se aproximam da cor do céu.',
  ['Escolha a cor do ar junto ao horizonte.',
   'Use a distância à câmera para aumentar a mistura dessa cor com a paisagem.',
   'Deixe uma faixa próxima livre de névoa. Aumente a distância final se o horizonte desaparecer.'],
  'No Blender, habilite o passe Mist e use o resultado como fator de Mix no compositor. No Three.js, defina Fog com a cor do horizonte e distâncias near e far. A mistura por distância custa pouco, mas não calcula sombras dentro do ar.',
  'Separe três planos de montanhas com bruma pela distância à câmera. Preserve o primeiro plano e aproxime o último do céu sem apagar a linha do horizonte. Compare com a bruma desligada.',
  'sol fog lago');

ficha(['foco','f','Profundidade de campo','depth of field · DOF','Destacar o telefone de uma estrada movimentada.','Desfocar o caminho enquanto a pessoa precisa dirigir.',2,'Fotografia, narrativa'],
  'A borda do telefone continua nítida quando as árvores do fundo se desfazem. Compare com o desfoque uniforme.',
  ['Escolha a distância que deve ficar nítida.',
   'Quanto mais um ponto se afasta da faixa de foco, maior pode ficar o círculo que ele forma na imagem.',
   'Teste os cabos finos contra o céu. Vazamentos do fundo nas bordas denunciam um filtro por profundidade mal ajustado.'],
  'Na câmera do Blender, ative Depth of Field, defina o telefone como Focus Object e reduza o F-Stop aos poucos. Em tempo real, prefira reservar o efeito para cenas dirigidas. A comparação separa apenas duas camadas.',
  'Trave o foco no telefone e abra a lente até a estrada perder detalhe. Preserve o contorno do fone e confira se as luzes distantes não vazam na frente dele. Mantenha o enquadramento.',
  'lente camera abertura filme');

ficha(['blur','f','Desfoque uniforme','blur · image filtering','Suavizar uma imagem de fundo ou uma camada de efeito.','Aplicar depois da interface ou supor que todo blur depende de movimento.',2,'Menus, transições'],
  'O telefone e a estrada perdem nitidez juntos. Esta é uma escolha para a comparação. O Reel identifica apenas desfoque.',
  ['Para cada ponto da imagem, recolha as cores vizinhas.',
   'Dê mais peso às cores próximas e faça uma média. Aumentar o raio apaga detalhes maiores.',
   'Compare uma letra e uma nuvem. A borda da letra costuma acusar o excesso primeiro.'],
  'Como exercício, no compositor do Blender adicione Blur com filtro Gaussian e o mesmo alcance em X e Y. Em tempo real, separe o filtro em uma passagem horizontal e outra vertical. Teste resolução menor para fundos muito desfocados.',
  'Mostre uma versão com desfoque gaussiano uniforme e outra limpa. Mantenha a mesma abertura e exposição. Aplique o filtro antes da interface e permita regular o raio.',
  'brilho blur glow');

ficha(['halation','f','Halo avermelhado','film halation','Contornos de contraluz em uma imagem com aspecto de película.','Pintar uma linha vermelha em cada objeto ou cobrir os meios-tons.',2,'Cinema, suspense'],
  'Procure a faixa quente bem rente à lâmpada. O bloom se estende mais pelo fundo e o flare pode surgir longe da luz.',
  ['Em alguns filmes, a luz intensa atravessa camadas da película, reflete e volta a expor uma região próxima.',
   'Para imitar a borda, separe realces que encostam em áreas escuras e faça uma cópia suavizada.',
   'Retire o miolo da cópia e misture uma parcela quente na transição. A cor e a largura dependem do filme que se quer lembrar.'],
  'No compositor do Blender, combine uma máscara de luminância com Blur e Subtract. Pinte o resíduo de vermelho alaranjado e some pouco a pouco. A referência de GPU Gems explica o filtro de brilho. A origem na película está no artigo da Dehancer.',
  'Simule halation nas bordas dos pontos mais claros sobre fundo escuro. Subtraia o núcleo da máscara borrada, aqueça o resíduo e preserve o branco da lâmpada. Desligue bloom e flare durante o teste.',
  'brilho blur halo');

ficha(['flare','f','Reflexos na lente','lens flare · ghosts','Sol baixo ou farol em uma câmera que pede reflexos de lente.','Manter os reflexos quando a fonte se esconde atrás da parede.',2,'Corrida, fotografia'],
  'Trace uma reta da lâmpada ao centro. Os discos coloridos aparecem ao longo dessa direção, separados da fonte.',
  ['Parte da luz reflete entre as superfícies da lente e chega à imagem por outros caminhos.',
   'Na imitação digital, localize a fonte forte e distribua cópias fracas ao longo do eixo que passa pelo centro do quadro.',
   'Varie tamanho e cor. Diminua as cópias quando a fonte sair do quadro ou ficar coberta.'],
  'No compositor do Blender, selecione Ghosts no nó Glare. Ajuste o limiar antes do número de reflexos. No jogo, comece com poucos discos translúcidos e confira se eles encobrem o alvo.',
  'Crie reflexos internos discretos alinhados entre a lâmpada e o centro do quadro. Faça a intensidade seguir a visibilidade da fonte e teste com uma coluna passando na frente. Desative o halo difuso.',
  'lente efeitos flare');

ficha(['cor','f','Ajuste de cor','color grading · LUT','Unificar os tons de cenas gravadas em momentos diferentes.','Aplicar a mesma tabela em imagens preparadas para espaços de cor diferentes.',1,'Aventura, cinema'],
  'A madeira ganha calor e a sombra puxa para o azul. Compare o tom do poste com o céu e confira se os dois continuam distintos.',
  ['Acerte a exposição primeiro. Separe o que precisa continuar neutro.',
   'Ajuste a relação entre as cores das sombras e as dos realces. Confira o efeito nos tons de pele e nos sinais do jogo.',
   'Guarde a transformação em uma tabela de cores, ou LUT, se ela for se repetir. A curva de tons resolve outro problema, encaixar a luminosidade na tela.'],
  'No Blender, teste Color Balance no compositor e confira a transformação de visualização escolhida. No Three.js, combine LUTPass e a transformação de saída na ordem esperada pela tabela. Evite converter a imagem para sRGB duas vezes.',
  'Faça uma versão de fim de tarde com realces quentes e sombras frias. Preserve as áreas neutras e o contraste do telefone. Compare com a imagem sem ajuste usando a mesma curva de tons.',
  'cores pos lut cor');

ficha(['grao','f','Grão de filme','film grain','Unir uma composição com elementos muito lisos.','Ruído forte sobre texto pequeno. A compressão de vídeo pode borrar o quadro.',1,'Cinema, terror'],
  'Observe uma faixa lisa do céu. Os pontos mudam de lugar entre os quadros, sem deslocar as bordas da cabine.',
  ['Na película, a estrutura do material fotossensível deixa uma textura visível.',
   'Para sugerir esse resultado, sobreponha uma variação fina de luminosidade. Ajuste a intensidade conforme a região da imagem.',
   'Troque o padrão ao longo do tempo. Se ele ficar preso à tela, lembra sujeira no monitor.'],
  'No Unreal, regule Film Grain Intensity em Post Process e compare sombras e realces. Para celular, experimente uma textura de ruído pequena com deslocamentos por quadro. A ilustração amplia o ruído digital para mostrar a diferença. O capítulo cobre a etapa de cor que o antecede.',
  'Acrescente grão monocromático fino à cena já tratada, antes de desenhar a interface. Varie a amostra no tempo e reduza o peso nos brancos. Inclua uma pausa e uma chave para comparar o céu.',
  'cores pos grao');

ficha(['emissao','l','Material emissivo','emissive material · self illumination','Fazer a lanterna aparecer mesmo sem luz externa.','Esperar que o material ilumine a parede em qualquer renderizador.',1,'Cidade à noite, fantasia'],
  'A área de papel clareia. O chão continua com a mesma luminosidade e a borda da lanterna fica definida.',
  ['Separe a área que deve parecer acesa com uma máscara. Deixe a armação fora dela.',
   'Some a cor emitida à aparência dessa área, independentemente da luz que chega de fora.',
   'Teste a parede vizinha. Para clareá-la, use uma luz ou um sistema de iluminação que leve em conta a emissão. Para espalhar o brilho pela imagem, use bloom.'],
  'Em MeshStandardMaterial, escolha uma cor emissive diferente de preto, aplique emissiveMap e ajuste emissiveIntensity. No Three.js com renderização convencional, adicione uma PointLight ou grave a luz no cenário se o cais também precisar clarear. O custo indicado cobre só o material.',
  'Acenda apenas o papel da lanterna com uma máscara emissiva. Deixe as ripas escuras e mostre primeiro o material sem halo. Permita ligar em separado a luz do entorno e o bloom.',
  'area malha luz glow');

ficha(['bioluz','a','Rastro bioluminescente','bioluminescence · emissive wake','Destacar as ondas junto a um casco à noite.','Acender a água inteira ou deixar o rastro rígido preso ao barco.',2,'Navegação, fantasia'],
  'Os pontos azuis nascem junto ao casco e apagam na esteira. O céu refletido continua escuro.',
  ['Use o encontro do casco com a água como origem. Marque os trechos em que surge espuma.',
   'Dê uma idade a cada marca e deixe a corrente levá-la enquanto o brilho diminui.',
   'Multiplique a emissão por essa máscara. É uma sugestão visual de água luminosa, sem simular organismos.'],
  'No Three.js, solte pontos perto da linha de água e passe idade e intensidade a ShaderMaterial. Outra opção é guardar a trilha numa textura pequena. Pare de criar marcas quando o barco parar. O estudo da cachoeira ajuda com a espuma, não com a biologia.',
  'Crie um rastro azul-esverdeado só na espuma tocada pelo casco. Guarde as marcas no mundo, faça cada uma apagar com a idade e teste uma curva e uma parada. Mantenha o reflexo do céu igual.',
  'pontos pontos3 luz espuma');

ficha(['colonizacao','m','Colonização espacial','space colonization algorithm','Guiar uma copa até ocupar uma região desenhada.','Calcular a árvore inteira a cada quadro ou deixar pontos longe demais do tronco.',1,'Jardins, floresta'],
  'Os pontos claros marcam espaço disponível. Os ramos se dividem para alcançar os grupos espalhados pela copa.',
  ['Distribua pontos de atração no volume que a copa deve ocupar. Inclua alguns perto do tronco.',
   'Cada ponto procura o nó mais próximo dentro de um alcance. Esse nó cresce um passo na direção média dos pontos que o escolheram.',
   'Retire os pontos alcançados e repita até o crescimento parar. Na árvore fractal, quem decide a divisão é uma regra local de ramificação.'],
  'No Three.js, guarde nós e pais em listas e converta os caminhos em TubeGeometry. Limite as rodadas e gere a copa antes de jogar. Depois coloque flores com InstancedMesh. Os pontos são guias de crescimento e podem ser retirados da versão final.',
  'Defina uma copa larga por pontos de atração, atribua cada ponto ao nó vizinho mais próximo e cresça pela direção média. Remova os pontos alcançados, limite as rodadas e mostre o esqueleto antes de instanciar flores.',
  'plantas arvore colonia');

ficha(['fractal','m','Árvore por ramificação','recursive branching · fractal trees','Gerar uma família de árvores de silhueta parecida.','Repetir o mesmo ângulo em todos os garfos ou deixar crescer sem limite.',1,'Floresta, estratégia'],
  'A primeira bifurcação reaparece em tamanho menor nas pontas. Aqui o desenho parte do próprio galho.',
  ['Comece com um tronco e divida a ponta em dois ou mais ramos.',
   'Faça cada filho mais fino e curto. Rode a direção a partir do galho de origem.',
   'Repita a regra até o ramo ficar pequeno. A colonização espacial usa pontos externos para orientar esse crescimento.'],
  'No Three.js, passe posição, direção, raio e profundidade a uma função que cria os segmentos filhos. Gere a estrutura uma vez e junte os segmentos de mesmo material. Duas pontas por ramo dobram a quantidade a cada nível. Reduza níveis à distância.',
  'Construa um pinheiro por ramificação recursiva. Diminua o comprimento e a espessura a cada nível, varie o ângulo com uma semente fixa e pare em cinco níveis. Mostre o contorno sem folhas.',
  'plantas arvore fractal');

ficha(['gramatica','m','Gramática de formas','shape grammar · CGA','Erguer variações de um templo mantendo proporções e encaixes.','Sortear cada peça solta. Pilares e beirais perdem o alinhamento.',1,'Construção, cidade'],
  'O bloco inicial vira uma base, andares e telhados. Os pilares se repetem dentro do espaço reservado a cada andar.',
  ['Dê um nome à forma inicial e defina quais partes podem substituí-la.',
   'Divida o volume em faixas. Aplique a regra de pilares só à fachada e a de beiral só ao topo.',
   'Marque as peças prontas para encerrar a divisão. Mude a largura da base e confira o encaixe nas pontas.'],
  'Em Three.js, represente cada parte com uma caixa local e uma função que gera as próximas caixas. Monte os grupos antes de desenhar e instancie peças iguais. O capítulo sobre plantas introduz reescrita de regras. Para arquitetura, veja o exemplo da Esri.',
  'Divida o templo em base, dois pavimentos e cobertura. Reserve as quinas, repita vãos iguais no espaço restante e prolongue o beiral. Teste duas larguras e confira se as colunas permanecem alinhadas.',
  'plantas cidade predio');

ficha(['refracao','a','Refração na água','water refraction','Mostrar pedras ou peixes sob uma superfície ondulada.','Distorcer objetos que estão na frente do lago.',2,'Mergulho, pesca'],
  'A faixa de pedras submersas ondula. A margem continua no lugar. No reflexo, o que aparece vem de cima da água.',
  ['Ao passar do ar para a água, a luz muda de direção. Cada pequena onda inclina a superfície de um jeito.',
   'Como aproximação, desenhe o fundo sem a água e desloque o ponto onde você lê essa imagem.',
   'Reduza o desvio nas bordas rasas. Se a amostra vier da frente da superfície, volte à posição original.'],
  'No Three.js, guarde a vista do fundo e a profundidade num WebGLRenderTarget. Use a inclinação das ondas para desviar a leitura em ShaderMaterial. A imagem só contém o que a câmera viu. Compare o custo com uma textura pronta para o fundo.',
  'Mostre o fundo do lago através das ondas com refração em espaço de tela. Use a profundidade para impedir que a margem entre no lago. Desligue reflexos e cáusticas na comparação.',
  'vidro refracao shader lago');

ficha(['carpas','m','Nado das carpas','fish swimming · vertex deformation','Dar ritmo próprio ao corpo de cada peixe.','Mover só o peixe inteiro de um lado para o outro.',1,'Aquário, pesca'],
  'A cabeça conduz a curva e a cauda oscila mais. Compare o mesmo trajeto com o corpo rígido. As pedras ficam paradas.',
  ['Escolha uma trajetória para o peixe inteiro. Oriente a cabeça na direção da viagem.',
   'Faça uma onda lateral percorrer o corpo da cabeça à cauda. Aumente o alcance da oscilação perto da ponta.',
   'Varie o momento inicial de cada peixe. Deixe a luz no fundo seguir outro ritmo.'],
  'No Three.js, use uma malha dividida ao longo da espinha. No vertex shader, calcule o atraso pela distância à cabeça e passe a fase por instância. O tutorial do Godot mostra a deformação. O artigo da Cyanilux ilustra o nado no Unity. O capítulo sobre vegetação explica o princípio dos pesos por vértice.',
  'Anime duas carpas no mesmo lago com trajetórias suaves e fases independentes. Mantenha a cabeça estável e propague a onda até a cauda. Compare com a mesma trajetória sem deformação, mantendo as cáusticas desligadas.',
  'crysis peixe shader nadar');

ficha(['pcss','l','Penumbra variável','percentage-closer soft shadows · PCSS','Sombras de pilares ou árvores que começam nítidas junto ao chão.','Aumentar o desfoque de toda a sombra, inclusive na base.',3,'Arquitetura, exploração'],
  'A sombra com filtro fixo mantém a mesma borda. Com penumbra variável, ela começa fina no pé do poste e abre perto da ponta.',
  ['Procure no mapa da luz os obstáculos entre a fonte e o chão. Estime sua distância média.',
   'Compare a posição desses obstáculos com a superfície que recebe a sombra. Aumente a largura da penumbra com a separação e o tamanho da fonte.',
   'Faça várias comparações de profundidade dentro dessa largura e tire a média. No PCF de raio fixo, a região de busca final não varia assim.'],
  'Em Three.js, comece pelo mapa de uma única luz e implemente a busca e o filtro em um shader próprio. Aumentar apenas shadow.radius não executa PCSS. Meça as leituras extras e compare com um filtro fixo no celular. O desenho aproxima as duas bordas.',
  'Compare PCF fixo e PCSS com a mesma luz, poste e chão. Busque bloqueadores, estime a penumbra pela separação e varie o raio do filtro. Mantenha o pé em contato e procure ruído no extremo da sombra.',
  'area sombra pcss filtro');

ficha(['gtao','l','Oclusão por horizontes','ground-truth ambient occlusion · GTAO','Acentuar o contato de peças móveis com o cenário.','Usar raio grande em grades finas ou escurecer o sol direto.',3,'Interiores, arquitetura'],
  'Olhe nas frestas e no pé dos blocos. A mancha acompanha o encontro das superfícies. O desenho indica onde procurar o efeito, sem calcular GTAO.',
  ['Use a profundidade da cena e a orientação da superfície para estimar quanto do ambiente ela consegue ver.',
   'Em vários cortes ao redor do ponto, procure os ângulos em que a vizinhança esconde o horizonte. Integre a parte visível levando em conta a inclinação local.',
   'Uma SSAO simples conta amostras bloqueadas. O GTAO estima a integral a partir desses horizontes. Ambos perdem o que a câmera não vê. Uma textura gravada conserva detalhes estáticos, mas ignora objetos novos.'],
  'No Three.js com WebGPU, alimente o nó GTAO com profundidade, normais e câmera. Examine a oclusão sozinha antes de aplicá-la à luz indireta. Ajuste raio, espessura e amostras em volta de objetos finos. No celular, experimente primeiro uma textura gravada.',
  'Compare oclusão desligada, SSAO e GTAO com a mesma luz e escala. Mostre a contribuição indireta isolada e gire a câmera perto de uma grade para achar halos e perda de contato nas bordas da tela.',
  'oclusao gtao intel');

ficha(['fluxo','a','Mapa de fluxo','flow map · directional flow','Levar espuma rio abaixo e desviar ondas em volta das pedras.','Mover a textura inteira na mesma direção ou deixá-la esticar sem reiniciar.',2,'Rios, corredeiras'],
  'Siga as faixas brancas. No fluxo uniforme, elas seguem retas. Com o mapa, abrem caminho ao redor das pedras. A imagem invertida da cabana permanece igual.',
  ['Desenhe setas sobre o rio. Guarde as duas componentes de cada direção nos canais vermelho e verde de uma textura.',
   'Leia a direção local para deslocar a textura de pequenas ondas e a de espuma. Perto da margem, encurte a seta para reduzir a velocidade.',
   'Misture duas cópias com tempos diferentes. Enquanto uma volta ao início, a outra aparece e esconde o salto.'],
  'Em ShaderMaterial do Three.js, leia o mapa como dados sem correção de cor. Para um mapa codificado de zero a um, multiplique cada canal por dois e subtraia um. Teste com uma grade antes de usar espuma. Aqui as trajetórias desenhadas ilustram o campo de direções, sem resolver a física do rio.',
  'Faça a corrente se dividir antes da pedra e voltar a se juntar depois dela. Use um flow map de dois canais com velocidade menor na margem e duas fases de textura. Congele o reflexo e compare com fluxo reto.',
  'mapa shader fluxo direcao');

function ampliar(id, pratica, fontes, extras = []) {
  oficina[id] = { pratica, fontes, extras };
}

ampliar('ruido', 'Para a pedra da cachoeira, comece com manchas grandes. Some grãos menores à aspereza e observe a pedra a distância. Em Three.js, calcule o padrão em coordenadas locais no ShaderMaterial ou guarde o resultado em uma textura. Se o material desliza quando a pedra gira, reveja as coordenadas.', 'ruido shader perlin');
ampliar('splat', 'Na falésia, use uma máscara clara nas fendas e escura na face exposta. No ShaderMaterial do Three.js, use esse peso para misturar a cor e a aspereza da rocha com as do musgo. Isole a máscara para encontrar vazamentos. Camadas adicionais pedem mais leituras de textura.', 'mapa shader misturar',['musgo']);
ampliar('instancia', 'Nas cerejeiras, distribua flores nas pontas dos ramos. No templo, alinhe telhas em fileiras. Em ambos os casos, use setMatrixAt em InstancedMesh e atualize instanceMatrix.needsUpdate. As posições vêm de uma regra separada. A comparação mostra a variação possível entre cópias. Só medir as chamadas de desenho revela a economia. O telhado ilustra como variar a cor depois de posicionar as cópias.', 'capim copias grama',['telhas']);
ampliar('interior', 'Para cada janela da enseada, transforme a direção do olhar para os eixos da fachada. Em ShaderMaterial, encontre a primeira parede da caixa imaginária que o olhar atinge e use a posição para escolher a textura. Teste andando de lado. Um erro no sinal inverte o quarto.', 'lente shader quarto');
ampliar('normal', 'Na rocha, compare o contorno contra o céu. O normalMap de MeshStandardMaterial altera a orientação usada na luz. O parallax também desloca a leitura da textura. Para mudar a borda da pedra, mova os vértices com displacementMap. Se o sulco parecer saltado, confira a orientação do canal verde.', 'mapa malha relevo');
ampliar('parallax', 'No ShaderMaterial, caminhe pelo mapa de altura na direção do olhar até cruzar o relevo. A leitura muda de lugar e uma saliência pode esconder a junta seguinte. O normal map só muda a luz. Reserve deslocamento real para o perfil da falésia. Limite os passos nos ângulos rasantes.', 'mapa shader relevo');
ampliar('decal', 'Na vela, use DecalGeometry do Three.js para projetar o desenho só no tecido. Mantenha a caixa fina para não marcar o mastro. Se a vela ondular, prefira misturar a marca nas coordenadas do próprio tecido. Uma projeção fixa se solta dele. O artigo compara problemas da projeção na tela.', 'mapa adesivo decal',['vela']);
ampliar('pbr', 'Para o ouro da enseada, use MeshStandardMaterial com metalness próximo de um, cor dourada e ambiente para refletir. Varie a rugosidade e observe a largura do reflexo. Para a telha de barro, zere a fração metálica e use um padrão procedural na aspereza. Amarelo sem reflexão lembra tinta.', 'condutor malha ouro');
ampliar('ibl', 'Gire o ambiente em torno do ouro. No Three.js, forneça uma imagem de ambiente a scene.environment e compare duas rugosidades com a mesma luz. Um reflexo largo deve conservar as cores do entorno. Um mapa fixo não acompanha personagens passando ao lado.', 'condutor malha ouro');
ampliar('sss', 'Na folha e no papel fino, uma aproximação barata é deixar a luz do verso se espalhar pela frente. No Blender, misture Translucent BSDF com a reflexão da face. No Three.js, use uma máscara de espessura para atenuar a luz traseira nas nervuras ou na armação. Isso difere da dispersão em profundidade na pele. Recortar o alfa apenas abre buracos.', 'crysis papel grama',['papel']);
ampliar('fresnel', 'A borda desenhada aqui é um recurso artístico. No vidro da cabine, o ângulo regula a fração refletida e a transmitida. Em MeshPhysicalMaterial, teste o painel de frente e de lado com o mesmo ambiente. Somar uma borda branca fixa pode esconder o telefone.', 'vidro fisico placa ouro');
ampliar('ao', 'Na base dos pilares do templo, compare o material sem oclusão e com aoMap no Three.js. A versão gravada serve a encaixes fixos. Uma SSAO simples testa amostras da profundidade atual. GTAO procura horizontes em várias direções. Observe o que some ao tirar parte do pilar da tela e evite somar duas vezes a sombra já gravada.', 'oclusao gtao intel');
ampliar('sombra', 'No Blender, aumente o ângulo do Sol ou a dimensão da luz de área para abrir a penumbra. No Three.js, teste primeiro PCF com filtro fixo. Ele suaviza a borda, mas não calcula o afastamento do obstáculo. PCSS faz essa estimativa. Só a cena da cachoeira identifica PCSS.', 'area sombra pcss filtro');
ampliar('reflexo', 'Para a cabana, alinhe um Reflector do Three.js ao plano da água. Ajuste o corte para não duplicar a margem e teste a imagem refletida em resolução menor. Abaixo, a corrente segue igual nos dois lados. A diferença é a vista invertida. No mapa de fluxo, faça o teste inverso.', 'vidro espelho reflexo plano',['espelho']);
ampliar('causticas', 'Na enseada e no lago, projete uma textura animada no leito usando a posição no mundo em ShaderMaterial. Atenue em água funda e fora do sol. Pare o peixe e mova a luz. Depois inverta o teste. O nado deforma o corpo, enquanto as cáusticas alteram a iluminação recebida. O artigo sobre água ajuda com profundidade e bordas.', 'agua shader lago',['rede']);
ampliar('neblina', 'Perto da queda, a névoa deixa a luz visível no ar. Para representar o volume em Three.js, amostre densidade e sombra ao longo da vista em ShaderMaterial. Reduza a resolução e procure faixas. Um degradê por distância perde os feixes de luz entre os galhos. Partículas podem complementar o vapor junto à água.', 'volume raios shader nubis');
ampliar('raios', 'No vale, faça uma máscara do céu entre os galhos numa textura e acumule amostras na direção do sol com ShaderMaterial. É uma aproximação na tela. Se o sol sair do quadro, reduza a força. Para feixes que persistem fora do enquadramento, considere luz em um volume. As pétalas se movem de forma independente.', 'raios volume shader nubis');
ampliar('rayleigh', 'Na enseada, faça a cor do céu acompanhar a altura do sol. Para uma aproximação no Three.js, use Fog com a cor junto ao horizonte e um céu em degradê. Para simular o espalhamento, estime o trajeto da luz até o ponto e depois até o olho. A bruma pronta não calcula esses dois caminhos. Nubis trata das nuvens que recebem essa luz.', 'sol volume fog nubis');
ampliar('particulas', 'Para pólen, espalhe pontos lentos que derivam com o ar. Para pétalas, gire planos recortados e varie a queda com o vento. Na cachoeira, separe as gotas que sobem e voltam sob gravidade das manchas de vapor que crescem e se dissipam. Use Points ou planos instanciados no Three.js. Recicle as partículas e corte transparências sobrepostas.', 'pontos pontos3 espuma',['polen','petalas','respingos']);
ampliar('bloom', 'No Blender, teste Fog Glow em Glare. No Three.js, ajuste o limiar de UnrealBloomPass antes da força. Uma reflexão intensa também pode passar pelo limiar. O halo amplo difere da borda quente da halation e dos discos deslocados do lens flare. Ligue a emissão da lanterna antes de somar o halo.', 'brilho bloom efeitos glow',['halo']);
ampliar('aces', 'O ajuste cinematográfico do vale não vem detalhado. Uma possibilidade no Three.js é testar ACESFilmicToneMapping, ajustar a exposição até recuperar o papel das lanternas e só então decidir a paleta. A curva comprime a luminosidade e o color grading dirige a cor. Verifique se a transformação de saída ocorre uma única vez.', 'cores pos cor');

// As fichas antigas mantêm o pedido do exemplo original e ganham um exercício com a cena.
export const exercicios = {
  particulas: 'Monte três emissores independentes. Faça o pólen derivar com o ar, as pétalas girarem na queda e as gotas da cachoeira voltarem ao rio por gravidade. Separe a névoa das gotas e permita pausar cada camada.',
  instancia: 'Distribua flores nas pontas da cerejeira e telhas ao longo dos beirais. Desenhe cada modelo por instâncias e compare com cópias individuais sem mudar as posições. Registre as chamadas de desenho e examine as sombras.',
  splat: 'Misture pedra e musgo com uma máscara de fendas. Ajuste a aspereza junto com a cor. Mostre a máscara em tons de cinza e confirme que as faces expostas continuam secas.',
  decal: 'Aplique a marca apenas no pano da vela. Faça o decalque acompanhar as dobras quando o vento soprar e verifique, de lado, se a imagem invade o mastro.',
  pbr: 'Compare o ouro da enseada com uma telha de barro sob o mesmo céu. Faça o metal refletir com cor, deixe o barro sem resposta metálica e varie a aspereza sem mudar a iluminação.',
  sss: 'Acenda uma luz dentro da lanterna. Faça o papel espalhar a luz de trás e preserve a sombra da armação. Desligue a emissão do papel e compare com uma versão opaca.',
  ruido: 'Gere pedra com ruído em duas escalas. Mantenha as manchas maiores na cor e use o detalhe fino para variar a aspereza. Gire a pedra para garantir que o padrão não desliza.',
};
