// Uma entrada por técnica: passos, o que reparar na imagem, pedido para uma IA, vídeo e leitura.
const GL = 'https://learnopengl.com/';
const NV = 'https://developer.nvidia.com/gpugems/';
export const DETALHES = {
  ruido: {
    passos: ['Sorteie um valor para cada ponto de uma grade e suavize o caminho entre eles. O resultado é uma mancha macia, sem saltos.', 'Some várias camadas: uma grande e forte, outra com metade do tamanho e metade da força, e assim por diante.', 'Use o número final para decidir algo: a altura do chão, a cor da areia, onde nasce uma árvore.'],
    repare: 'As ondas grandes e os grãos pequenos vêm da mesma fórmula, em tamanhos diferentes.',
    pedido: 'Gere a areia com ruído fractal (fBm) de 5 camadas. Use uma camada larga para as dunas, uma média para as ondulações do vento e uma fina para os grãos. Mantenha a mesma semente para o resultado se repetir.',
    video: ['DxUY42r_6Cg', 'What is Perlin Noise?', 'Acerola', '14:22'], leitura: ['Noise Functions and Map Generation', 'Red Blob Games', 'https://www.redblobgames.com/articles/noise/introduction.html'] },
  erosao: {
    passos: ['Comece com um terreno simples, feito de ruído.', 'Solte milhares de gotas virtuais. Cada uma desce pelo lado mais inclinado e ganha velocidade.', 'Gota rápida arranca terra; gota lenta deposita. Depois de muitas gotas, surgem vales, cristas e leques de terra.'],
    repare: 'Os sulcos descem e se juntam, como a água faria. Morro de ruído puro não tem esse desenho.',
    pedido: 'Crie um mapa de altura de 512 por 512 com ruído e aplique erosão hidráulica por gotas: 70 mil gotas, com inércia, capacidade de carga, erosão, deposição e evaporação ajustáveis. Calcule uma vez, na criação do mundo, e guarde o resultado.',
    video: ['eaXk97ujbPQ', 'Coding Adventure: Hydraulic Erosion', 'Sebastian Lague', '5:19'], leitura: ['Simulating hydraulic erosion', 'Job Talle', 'https://jobtalle.com/simulating_hydraulic_erosion.html'] },
  wfc: {
    passos: ['Defina as peças e quais lados combinam: rua com rua, grama com grama.', 'No começo, cada casa do tabuleiro pode ser qualquer peça. Escolha a casa com menos opções e sorteie uma.', 'Corte das vizinhas as peças que não encaixam mais e repita. Se uma casa ficar sem opção, volte atrás ou recomece.'],
    repare: 'À esquerda as ruas morrem no meio do nada. À direita toda rua continua na peça ao lado.',
    pedido: 'Monte um bairro de 20 por 20 com wave function collapse. Peças: reta, curva, T, cruzamento, fim de rua e lote. Cada lado tem um tipo (rua ou grama), e só tipos iguais se tocam. Se houver contradição, recomece com outra semente.',
    video: ['2SuvO4Gi7uY', 'Superpositions, Sudoku, the Wave Function Collapse algorithm', 'Martin Donald', '14:28'], leitura: ['Wave Function Collapse Explained', 'Boris the Brave', 'https://www.boristhebrave.com/2020/04/13/wave-function-collapse-explained/'] },
  splat: {
    passos: ['Tenha uma textura para cada chão: grama, terra, pedra, neve.', 'Crie um mapa que diz quanto de cada uma vai em cada ponto. Ele pode ser pintado ou calculado pela altura e pela inclinação.', 'O shader lê as texturas e mistura pelos pesos. Usar também o relevo de cada uma faz a grama entrar nas frestas da pedra.'],
    repare: 'A neve fica no alto e no plano, a pedra aparece onde é íngreme e a grama fica embaixo.',
    pedido: 'Pinte o terreno com texture splatting de 4 camadas. Pedra onde a inclinação passa de 40 graus, neve acima de 70% da altura, terra na transição e grama no resto. Misture pela altura das texturas, não só por transparência.',
    video: ['jhsfdTmHi5c', 'Terrain Shaders in Shader Graph', 'Unity', '9:53'], leitura: ['Advanced Terrain Texture Splatting', 'Game Developer', 'https://www.gamedeveloper.com/programming/advanced-terrain-texture-splatting'] },
  triplanar: {
    passos: ['Projete a mesma textura no objeto por três direções: de cima, de frente e de lado.', 'Veja para onde cada ponto da superfície aponta.', 'Misture as três projeções, com mais peso para a que está de frente para aquele ponto.'],
    repare: 'À esquerda a pedra escorre em riscos nas laterais. À direita os veios têm o mesmo tamanho em todos os lados.',
    pedido: 'Use triplanar mapping na pedra, em coordenadas do mundo, com 2 metros por repetição. Deixe a transição entre os eixos firme (potência 4 a 8) e aplique também ao mapa de relevo.',
    video: ['eZqd68YaY2U', 'Triplanar Effect in Unity URP (Shader Graph Tutorial)', 'Unity', '8:34'], leitura: ['Triplanar Mapping', 'Catlike Coding', 'https://catlikecoding.com/unity/tutorials/advanced-rendering/triplanar-mapping'] },
  instancia: {
    passos: ['Envie o modelo de uma folha de capim à placa de vídeo uma vez só.', 'Envie uma lista com posição, giro, tamanho e cor de cada cópia.', 'Faça um único pedido de desenho. A placa repete o modelo para a lista inteira.'],
    repare: 'Cada folha tem altura, curva e cor um pouco diferentes. É isso que esconde a repetição.',
    pedido: 'Desenhe o capim com GPU instancing (InstancedMesh no three.js), separado em blocos de 10 metros para descartar os que estão fora da tela. Varie altura, giro e tom por cópia, balance no shader e reduza a quantidade com a distância.',
    video: ['Y0Ko0kvwfgA', 'How Do Games Render So Much Grass?', 'Acerola', '15:52'], leitura: ['GPU Instanced Grass Breakdown', 'Cyanilux', 'https://www.cyanilux.com/tutorials/gpu-instanced-grass-breakdown/'] },
  lod: {
    passos: ['Faça versões do mesmo objeto: completa, média e simples.', 'Meça o tamanho que ele ocupa na tela, ou a distância até a câmera.', 'Troque a versão quando ele ficar pequeno. Uma folga entre ida e volta evita que fique piscando na fronteira.'],
    repare: 'A bola do fundo tem poucos lados. No tamanho em que ela aparece no jogo, quase ninguém nota.',
    pedido: 'Crie 3 níveis de detalhe por objeto: 100%, 40% e 10% dos triângulos. Troque pelo tamanho na tela, com 10% de folga entre ida e volta e uma transição curta para não pular.',
    video: ['mIkIMgEVnX0', 'What is LOD? (Level of Detail & LOD Groups)', 'Game Dev Academy', '2:32'], leitura: ['Level of detail', 'Wikipedia', 'https://en.wikipedia.org/wiki/Level_of_detail_(computer_graphics)'] },
  clipmap: {
    passos: ['Ponha uma malha fina em volta da câmera.', 'Em volta dela, ponha anéis cada vez maiores. Cada anel tem quadrados com o dobro do tamanho.', 'Quando a câmera anda, os anéis andam junto e leem a altura do terreno no lugar novo.'],
    repare: 'O ponto vermelho é a câmera. Os triângulos pequenos ficam só perto dela.',
    pedido: 'Desenhe o terreno com geometry clipmaps: 6 anéis centrados na câmera, cada um com o dobro do espaçamento do anterior. Leia a altura no vertex shader, mova os anéis em passos da própria grade e una as bordas para não abrir frestas.',
    video: ['rj3dyGF_pOU', 'How do Geometry Clipmaps Actually Work?', 'Michael Jared', '6:17'], leitura: ['Geometry clipmaps: simple terrain rendering with level of detail', 'Mike Savage', 'https://mikejsavage.co.uk/geometry-clipmaps/'] },
  culling: {
    passos: ['Envolva cada objeto em uma caixa ou esfera simples.', 'Descarte os que ficam fora do cone de visão da câmera.', 'Entre os que sobraram, descarte os que estão atrás de algo grande, como um prédio.'],
    repare: 'Vista de cima: o ponto amarelo é a câmera e a barra clara é um muro. Só o que está em verde é desenhado.',
    pedido: 'Aplique frustum culling por bloco do mapa, com caixas já calculadas. Depois teste oclusão pelos prédios grandes. Mostre na tela quantos objetos foram desenhados e quantos foram descartados.',
    video: ['CHYxjpYep_M', 'How Games Have Worked for 30 Years to Do Less Work', 'SimonDev', '23:40'], leitura: ['Frustum Culling', 'Bruno Opsenica', 'https://bruop.github.io/frustum_culling/'] },
  impostor: {
    passos: ['Fotografe o modelo de vários ângulos e guarde tudo em uma imagem só.', 'No lugar da árvore distante, desenhe um cartão virado para a câmera.', 'Mostre a foto do ângulo mais próximo e misture com as vizinhas para o giro ficar suave.'],
    repare: 'A árvore da direita são dois triângulos com uma foto. O contorno vermelho mostra o cartão.',
    pedido: 'Gere impostores octaédricos das árvores, com 8 por 8 ângulos, cor e relevo. Troque o modelo pelo cartão quando a árvore ocupar menos de 10% da altura da tela, com transição suave.',
    video: ['RuXo5HORZ2o', 'What are Impostors and How Do I Use Them?', 'FinePointCGI', '17:52'], leitura: ['Octahedral Impostors', 'Ryan Brucks', 'https://shaderbits.com/blog/octahedral-impostors'] },
  interior: {
    passos: ['A janela é um retângulo plano. Imagine uma caixa atrás dela.', 'Para cada pixel, siga a linha do olhar e calcule em que parede, piso ou teto dessa caixa ela bate.', 'Pinte a cor daquele ponto. Sorteie móveis, cores e luz acesa por janela.'],
    repare: 'Cada quarto mostra o fundo, uma lateral e o piso no ângulo certo, mesmo sem existir.',
    pedido: 'Aplique interior mapping nas janelas do prédio: uma sala virtual por janela, com 4 variações de parede e móveis, 60% das luzes acesas à noite e reflexo do vidro por cima. Longe da câmera, troque por uma cor simples.',
    video: ['dUjNoIxQXAA', "Creating an Interior Mapping Shader using Unity's Shader Graph", 'Game Dev Guide', '10:52'], leitura: ['Interior Mapping: rendering real rooms without geometry', 'Game Developer', 'https://gamedeveloper.com/programming/interior-mapping-rendering-real-rooms-without-geometry'] },
  normal: {
    passos: ['Cada pixel de uma imagem especial guarda uma direção, não uma cor. Por isso ela costuma ser azulada.', 'O shader usa essa direção no lugar da direção real da superfície plana.', 'A luz clareia um lado da junta e escurece o outro. O olho entende como relevo.'],
    repare: 'A borda de cima dos tijolos pega luz e a de baixo escurece. A parede continua plana.',
    pedido: 'Adicione normal map ao tijolo, com juntas de 1 cm de fundo e textura fina na face. Confira se o relevo não está invertido: com luz vindo de cima, a borda de cima do tijolo deve ficar clara.',
    video: ['6_-NNKc4lrk', 'Shader Fundamentals: Normal Mapping', 'Dan Game Dev', '10:13'], leitura: ['Normal Mapping', 'LearnOpenGL', GL + 'Advanced-Lighting/Normal-Mapping'] },
  parallax: {
    passos: ['Use um mapa de altura junto com a textura.', 'Para cada pixel, avance em pequenos passos pela linha do olhar até bater na altura do mapa.', 'Use a cor do ponto em que bateu. O tijolo da frente passa a tapar a junta de trás.'],
    repare: 'De lado, os tijolos cobrem parte das juntas e fazem sombra nelas.',
    pedido: 'Use parallax occlusion mapping no muro, com 3 cm de profundidade: 8 passos de frente e 32 de lado, com refinamento no final. Desligue aos poucos entre 8 e 12 metros e deixe só o relevo pela luz.',
    video: ['LrnE5f3h2SU', 'OpenGL Tutorial 28: Parallax Occlusion Mapping', 'Victor Gordan', '4:34'], leitura: ['Parallax Mapping', 'LearnOpenGL', GL + 'Advanced-Lighting/Parallax-Mapping'] },
  decal: {
    passos: ['Coloque uma caixa invisível encostada na parede.', 'Tudo que estiver dentro dela recebe a imagem projetada, como um projetor de cinema.', 'A imagem pode mudar cor, relevo e brilho. Uma poça, por exemplo, muda quase só o brilho.'],
    repare: 'A mancha nasce no alto e escorre, e o reboco caiu perto do chão, onde há umidade. Sujeira com causa convence mais.',
    pedido: 'Espalhe decals no muro com motivo: escorrido abaixo da borda, umidade até 40 cm do chão, rachadura saindo do canto da janela e um cartaz rasgado. No máximo 3 sobrepostos por ponto, e somem depois de 25 metros.',
    video: ['D-PcRuzBX0E', 'Intro to Decals [UE5]', 'PrismaticaDev', '18:49'], leitura: ['DOOM (2016): Graphics Study', 'Adrian Courrèges', 'https://www.adriancourreges.com/blog/2016/09/09/doom-2016-graphics-study/'] },
  pbr: {
    passos: ['Diga se cada ponto é metal ou não. Metal reflete com a própria cor; o resto reflete branco.', 'Diga quanto cada ponto é áspero. Liso dá reflexo nítido; áspero espalha a luz.', 'O shader combina isso com a luz do ambiente. O mesmo material funciona de dia e de noite.'],
    repare: 'O metal vira espelho e a ferrugem fica fosca. À esquerda os dois brilham igual e parecem plástico.',
    pedido: 'Use material PBR com mapas de cor, metal, aspereza e relevo. Metal limpo com aspereza 0,1 a 0,3 e ferrugem com metal 0 e aspereza 0,8 a 1. Varie a aspereza dentro de cada superfície e use uma imagem HDR como ambiente.',
    video: ['_ZbkOZNgwNk', 'PBR Explained in 3 Minutes', 'GarageFarm Academy', '3:01'], leitura: ['PBR Theory', 'LearnOpenGL', GL + 'PBR/Theory'] },
  sss: {
    passos: ['Em cera, pele e folha, parte da luz entra, se espalha e sai em outro ponto.', 'Em coisas finas, some a luz que vem de trás, filtrada pela cor do material.', 'Na pele, borre só a luz, com o vermelho indo mais longe, e mantenha os poros nítidos.'],
    repare: 'A folha acende contra o sol, e as nervuras, mais grossas, ficam escuras.',
    pedido: 'Dê translucidez às folhas: quando o sol estiver atrás, some luz verde-amarelada conforme o ângulo entre a câmera e o sol, multiplicada por um mapa de espessura com nervuras escuras. Respeite as sombras.',
    video: ['72_iAlYwl0c', 'Separable Subsurface Scattering', 'Two Minute Papers', '4:38'], leitura: ['An Introduction To Real-Time Subsurface Scattering', 'MJP', 'https://therealmjp.github.io/posts/sss-intro/'] },
  toon: {
    passos: ['Calcule a luz normalmente.', 'Em vez de um degradê, use poucos degraus: claro, meio e sombra.', 'Desenhe o contorno. Um jeito comum é repetir o modelo um pouco maior, em preto e virado do avesso.'],
    repare: 'A sombra tem borda seca, e a linha preta separa o boneco do fundo mesmo em tela pequena.',
    pedido: 'Faça cel shading com 3 tons por cor. A sombra deve ser uma cor mais fria, não preta. Contorno de 2 a 3 pixels, constante na tela, e um brilho seco só no metal.',
    video: ['GGTTHOpUQDE', 'How we built the toon shading', 'Unity', '10:08'], leitura: ['Toon Shader', 'Roystan', 'https://roystan.net/articles/toon-shader/'] },
  ibl: {
    passos: ['Use uma foto do céu em 360 graus, com a força real do sol e das nuvens.', 'Faça versões borradas dela. A mais borrada vira a luz geral; as outras, reflexos.', 'Cada ponto lê a foto na direção para a qual aponta. Quanto mais áspero, mais borrada a versão usada.'],
    repare: 'A bola dourada só parece metal quando tem algo para refletir. A sombra no chão fica azulada, por causa do céu.',
    pedido: 'Ilumine a cena com uma imagem HDR do céu, pré-filtrada (PMREMGenerator no three.js). Mantenha o sol como luz separada, para ter sombra, e tire o sol da imagem para não iluminar duas vezes. Use outra imagem dentro de casa.',
    video: ['xWCZiksqCGA', 'Shader Fundamentals: Image Based Lighting', 'Dan Game Dev', '11:43'], leitura: ['Diffuse irradiance', 'LearnOpenGL', GL + 'PBR/IBL/Diffuse-irradiance'] },
  gi: {
    passos: ['A luz direta sai da lâmpada e bate na parede.', 'Parte dela volta com a cor da parede e ilumina o que está perto.', 'Se nada se move, calcule antes e grave em uma textura. Se a luz muda, use um método ao vivo, que custa bem mais.'],
    repare: 'À esquerda, o que a lâmpada não alcança fica preto. À direita, há um tom avermelhado perto da parede vermelha.',
    pedido: 'Asse a luz do quarto em lightmaps com 3 rebatidas e 20 pontos por metro. Use light probes para os objetos que se movem. A lâmpada principal continua ao vivo, só para as sombras do personagem.',
    video: ['yEkryaaAsBU', 'Tech Focus: Global Illumination', 'Digital Foundry', '35:10'], leitura: ['RTX Global Illumination Part I', 'NVIDIA', 'https://developer.nvidia.com/blog/rtx-global-illumination-part-i/'] },
  ao: {
    passos: ['Para cada ponto, olhe em volta: quanto do céu está tapado por algo próximo?', 'Muito tapado, como embaixo do carro, fica mais escuro.', 'Grave isso em uma textura ou calcule a cada quadro pela profundidade da tela (SSAO).'],
    repare: 'Olhe embaixo do carro, entre as caixas e no encontro do chão com a parede.',
    pedido: 'Adicione ambient occlusion com raio de 50 cm, só sobre a luz ambiente e nunca sobre o sol direto. No celular, grave em textura; no computador, use SSAO em meia resolução com desfoque.',
    video: ['g4or1fDadqk', 'SSAO, "Close Enough" since 2007', 'Zenteon', '10:42'], leitura: ['SSAO', 'LearnOpenGL', GL + 'Advanced-Lighting/SSAO'] },
  sombra: {
    passos: ['Desenhe a cena do ponto de vista do sol e guarde só as distâncias.', 'Ao pintar um ponto, compare: há algo mais perto do sol nessa direção? Então ele está na sombra.', 'Repita o teste em pontos vizinhos e tire a média. A borda fica suave.'],
    repare: 'Sem sombra, não dá para saber se o carro toca o chão. A borda fica mais borrada longe do carro.',
    pedido: 'Use shadow map do sol com 2048 pixels e filtro PCF, cobrindo só 40 metros em volta do jogador. Ajuste o bias para não aparecerem listras nem a sombra se soltar do pé. No celular, 1024 pixels e uma única luz com sombra.',
    video: ['TXI8rWiOF0k', 'How Shadows Work in Games', 'Dzima', '6:45'], leitura: ['Lights and Shadows, com demonstrações interativas', 'Bartosz Ciechanowski', 'https://ciechanow.ski/lights-and-shadows/'] },
  fresnel: {
    passos: ['Compare a direção da superfície com a direção do olhar.', 'De frente, o valor é baixo. Na borda, onde a superfície vira de lado, é alto.', 'Use esse valor para somar uma luz no contorno, com a cor que quiser.'],
    repare: 'O boneco é o mesmo. Só a borda acesa o separa do fundo, com azul de um lado e laranja do outro.',
    pedido: 'Adicione rim light ao personagem com expoente 3 e cor quente, mais forte do lado oposto à luz principal. Use só em personagens e inimigos, e reduza na parte de baixo do corpo.',
    video: ['7uCRubv7pmo', 'Fresnel Reflections and Rim Light Shader', 'CGcandy101', '11:22'], leitura: ['Understanding the Fresnel Effect', 'Dorian Iten', 'https://www.dorian-iten.com/fresnel/'] },
  reflexo: {
    passos: ['Reflexo plano: uma segunda câmera, espelhada embaixo da água, desenha a cena de novo.', 'Reflexo de tela (SSR): reaproveita a imagem já pronta. É mais barato, mas não reflete o que está fora da tela.', 'Distorça com as ondas e deixe mais forte onde se olha a água de lado.'],
    repare: 'A torre aparece invertida, e o reflexo treme mais quanto mais perto está de quem olha.',
    pedido: 'Faça o reflexo do lago com reflexo plano em meia resolução, só com céu, montanhas e construções grandes. Distorça com o relevo das ondas e misture por Fresnel. No celular, use uma imagem fixa do céu.',
    video: ['4wRSEmOLJ60', 'How mid 90s games pulled off perfect reflections', 'Game Tech Explained', '4:12'], leitura: ['Planar Reflections', 'Epic Games', 'https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine'] },
  causticas: {
    passos: ['As ondas agem como lentes: juntam a luz em alguns pontos e a espalham em outros.', 'No jogo, quase sempre é uma textura de linhas claras projetada no fundo.', 'Mova duas cópias em direções diferentes e fique com o menor valor. O desenho parece vivo e não se repete.'],
    repare: 'As linhas formam células, passam por cima das pedras e somem com a distância.',
    pedido: 'Projete cáusticas no fundo a partir da direção do sol: duas camadas da mesma textura, em escalas e velocidades diferentes, combinadas pelo mínimo. Enfraqueça com a profundidade e apague onde houver sombra.',
    video: ['DrDkpdxw170', 'A neat realtime water caustics technique', 'Ghislain Girardot', '6:17'], leitura: ['Rendering Water Caustics', 'NVIDIA GPU Gems', NV + 'gpugems/part-i-natural-effects/chapter-2-rendering-water-caustics'] },
  neblina: {
    passos: ['Divida o espaço na frente da câmera em pequenos blocos.', 'Em cada bloco, calcule quanta neblina existe e quanta luz chega ali.', 'Some os blocos de perto para longe. A luz do poste vira um facho e o fundo desaparece aos poucos.'],
    repare: 'O facho nasce na lâmpada, e as casas do fundo perdem contraste antes das da frente.',
    pedido: 'Use neblina volumétrica mais densa perto do chão, com ruído lento. As casas devem ser legíveis a 25 metros e sumir a 60. Só os postes próximos espalham luz. No celular, use neblina por distância e um cone transparente em cada poste.',
    video: ['G0sYTrX3VHI', 'Tech Focus: Volumetric Lighting', 'Digital Foundry', '19:45'], leitura: ['Volumetric lighting com raymarching, com demonstrações', 'Maxime Heckel', 'https://blog.maximeheckel.com/posts/shaping-light-volumetric-lighting-with-post-processing-and-raymarching/'] },
  raios: {
    passos: ['Separe a parte clara do céu do que está na frente, como troncos e folhas.', 'De cada pixel, ande em linha reta até o sol, somando a luz do caminho.', 'Onde o caminho é livre, soma muito. Onde há um tronco, soma pouco. Daí saem os raios.'],
    repare: 'Todos os raios saem do mesmo ponto, o sol, e os troncos cortam faixas escuras.',
    pedido: 'Adicione raios de sol em pós-processamento: máscara do céu em meia resolução, 40 amostras na direção do sol, queda com a distância. Só quando o sol estiver na tela ou perto da borda, com força baixa.',
    video: ['gOdTrIB5te0', 'Creating simple God Rays (light shafts) in Unreal 4', 'DaveW', '23:12'], leitura: ['Volumetric Light Scattering as a Post-Process', 'NVIDIA GPU Gems 3', NV + 'gpugems3/part-ii-light-and-shadows/chapter-13-volumetric-light-scattering-post-process'] },
  rayleigh: {
    passos: ['As moléculas do ar desviam mais a luz azul do que a vermelha.', 'Quanto mais ar entre você e a montanha, mais azul entra no caminho e mais a cor dela se perde.', 'No fim da tarde a luz atravessa muito mais ar, o azul se espalha antes de chegar e sobra o laranja.'],
    repare: 'Cada fileira de morros é mais azul e mais clara que a da frente. É isso que dá distância.',
    pedido: 'Aplique perspectiva aérea: misture a cor de cada objeto com a cor do céu na direção do olhar, em curva exponencial pela distância, com o azul entrando mais rápido que o vermelho. A cor deve acompanhar a hora do dia.',
    video: ['JMUtQcJE2Pw', 'Atmospheric Scattering (and also just faking it)', 'SimonDev', '6:33'], leitura: ['On Rendering the Sky, Sunsets, and Planets', 'Maxime Heckel', 'https://blog.maximeheckel.com/posts/on-rendering-the-sky-sunsets-and-planets/'] },
  particulas: {
    passos: ['Solte muitos cartões pequenos com uma imagem de fumaça, faísca ou brilho.', 'Dê a cada um tempo de vida, velocidade, tamanho e cor que mudam até ele sumir.', 'Junte camadas: um centro forte, chamas em volta, faíscas e fumaça. No jato, some losangos de luz em intervalos regulares.'],
    repare: 'O fogo tem centro claro, borda colorida e se desfaz no fim. Os losangos ficam mais fracos com a distância.',
    pedido: 'Crie o fogo do jato em camadas: centro branco, chama laranja e borda azulada, com losangos de choque em intervalos iguais que enfraquecem até sumir. Mistura aditiva, no máximo 60 partículas por motor e um único desenho.',
    video: ['3QKK2o5rWSQ', 'So You Wanna Make Games?? Episode 7: Game VFX', 'Riot Games', '11:50'], leitura: ['Particles', 'LearnOpenGL', GL + 'In-Practice/2D-Game/Particles'] },
  bloom: {
    passos: ['Pegue da imagem só o que é muito mais claro que o resto.', 'Borre em vários tamanhos, do pequeno ao enorme.', 'Some de volta à imagem. O olho entende que aquilo emite luz.'],
    repare: 'O tubo de néon tem centro quase branco e a cor fica no halo, como em uma foto real.',
    pedido: 'Aplique bloom só em materiais emissivos, em HDR e antes do tratamento de cor: 5 reduções com desfoque, limiar acima de 1 e força 0,3. A parede branca ao sol não pode brilhar.',
    video: ['ml-5OGZC7vE', 'How Big Budget AAA Games Render Bloom', 'SimonDev', '13:23'], leitura: ['Bloom', 'Catlike Coding', 'https://catlikecoding.com/unity/tutorials/advanced-rendering/bloom'] },
  aces: {
    passos: ['O jogo calcula luz com valores enormes: o sol pode ser milhares de vezes mais forte que a sombra.', 'A tela só vai de 0 a 1. Cortar o excesso transforma o céu em uma mancha branca.', 'Uma curva em forma de S comprime os claros, segura os escuros e mantém contraste no meio.'],
    repare: 'À esquerda o sol some em uma mancha. À direita dá para ver o disco e as cores em volta.',
    pedido: 'Renderize em HDR e aplique tone mapping ACES no fim, depois do bloom, com exposição ajustável. Compare com AgX se as cores fortes mudarem demais. A interface deve ser desenhada depois, sem passar pela curva.',
    video: ['xGArZnotM8k', 'HDR And Tone Mapping Using OpenGL', 'OGLDEV', '12:03'], leitura: ['A Closer Look At Tone Mapping', 'MJP', 'https://therealmjp.github.io/posts/a-closer-look-at-tone-mapping/'] },
  aa: {
    passos: ['Cada pixel escolhe uma cor só. Uma linha fina passa por meio pixel e vira degrau.', 'MSAA testa vários pontos por pixel nas bordas dos objetos e tira a média.', 'TAA muda um pouco o ponto a cada quadro e mistura com os anteriores. Resolve mais casos, mas pode deixar rastro.'],
    repare: 'Os fios somem em pedaços à esquerda. À direita são contínuos. O exemplo está exagerado para ficar visível.',
    pedido: 'Ative MSAA 4x. Nas folhas e grades, use alpha to coverage. Gere mipmaps e filtro anisotrópico 8x nas texturas do chão. Confira com a câmera andando devagar, porque o problema aparece no movimento.',
    video: ['WG8w9Yg5B3g', 'Tech Focus: TAA, Blessing Or Curse?', 'Digital Foundry', '28:04'], leitura: ['Anti Aliasing', 'LearnOpenGL', GL + 'Advanced-OpenGL/Anti-Aliasing'] },
  quaternion: {
    passos: ['Com três ângulos, dois eixos podem se alinhar. O avião perde um movimento e trava.', 'O quaternion guarda o giro inteiro em quatro números: em torno de que eixo e quanto.', 'Para ir de uma posição a outra, ele segue o caminho mais curto, em velocidade constante.'],
    repare: 'Os dois começam e terminam nos mesmos pontos. O da esquerda dá uma volta por cima; o da direita vai direto.',
    pedido: 'Guarde a rotação do avião em quaternion. Aplique inclinação, giro e direção como giros pequenos no eixo do próprio avião a cada quadro, normalize e use slerp para suavizar a câmera. Não converta para ângulos no meio do cálculo.',
    video: ['zjMuIxRvygQ', 'Quaternions and 3d rotation, explained interactively', '3Blue1Brown', '5:59'], leitura: ['Visualizing quaternions, lição interativa', 'Ben Eater e 3Blue1Brown', 'https://eater.net/quaternions'] },
};
