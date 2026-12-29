// Cada roteiro inclui o resultado, três intervenções, o que preservar e um teste em jogo.
export const modos={adicionar:'Adicionar',corrigir:'Corrigir',otimizar:'Otimizar'};
export const plataformas={atual:'Plataforma do projeto',android:'Android',ios:'iPhone e iPad',web:'Navegador',pc:'PC'};
export const engines={atual:'Engine do projeto',godot:'Godot',unity:'Unity',unreal:'Unreal Engine',three:'Three.js'};
export const situacoes={
  piso:['Piso piscando ao andar','decal','corrigir'],
  floresta:['Travamento em floresta densa','instancia','otimizar'],
  pulo:['Salto com resposta consistente','deslocamento'],
  tiros:['Disparos com marcas de impacto','decal'],
  camera:['Câmera que acompanha o jogador','quaternion'],
  setores:['Carregamento por setores','clipmap'],
  patrulha:['Guarda que investiga ruídos','culling'],
  matsynth:['Materiais do Matsynth','pbr'],
  checkpoint:['Salvar e retomar a partida','wfc'],
  'data-locality':['Reorganizar dados quentes em SoA e cache','instancia','otimizar'],
  'spatial-partition':['Índice espacial 2D/3D (grade, quadtree ou BVH)','culling','otimizar'],
  'dirty-flag':['Evitar recálculos por quadro com Dirty Flag','culling','otimizar'],
  'double-buffer':['Troca atômica sem piscar com Double Buffer','sombra','adicionar'],
  'event-queue':['Fila priorizada com orçamento por quadro','lod','otimizar'],
  alocadores:['Reduzir lixo de memória e fragmentação com pools','particulas','otimizar'],
  'texturas-gpu':['Comprimir texturas para GPU (ASTC/KTX2) e carregar perto','splat','otimizar'],
  'job-system':['Dividir geração e decodificação em jobs e workers','clipmap','otimizar'],
  handles:['Referências estáveis por Handle em mundo com streaming','clipmap','corrigir'],
  desacoplar:['Desacoplar entidades com Component, Type Object e FSM','gramatica','adicionar'],
  'ux-hud':['HUD diegético/espacial, foco de menu e UFOV','blur','adicionar'],
  acessibilidade:['Contraste WCAG, legendas, remapeamento e daltonismo','cor','adicionar'],
  'elegancia-regras':['Mecanismo central, decisões reais e aleatoriedade de entrada','wfc','otimizar'],
  'dialogo-arvore':['Árvore de diálogo (Hub-and-Spoke), barks e critérios','gramatica','adicionar'],
  'narrativa-ambiente':['Narrativa ambiental e história contada pelo cenário','interior','adicionar']
};
export const roteiros={};
function plano(id,grupo,alvo,adicionar,corrigir,otimizar,preservar,teste){
  roteiros[id]={grupo,alvo,adicionar,corrigir,otimizar,preservar,teste};
}

plano('ruido','mapa','colinas contínuas entre trechos do mapa',
  'Combine ruído de baixa frequência para o vale com uma camada menor para as cristas.',
  'Reproduza o degrau na divisa e confira se ambos os lados consultam a mesma posição global e semente.',
  'Meça o tempo de geração por trecho e remova as frequências menores que o espaçamento da malha.',
  'a posição das trilhas','gere dois vizinhos em ordem inversa e compare as bordas');
plano('erosao','mapa','sulcos que convergem na encosta',
  'Acumule o escoamento em um mapa de alturas, retire sedimentos na descida e deposite onde a corrente perde força.',
  'Se aparecerem crateras, registre uma passagem da água e limite a remoção pela diferença de altura local.',
  'Compare o tempo de preparo em duas resoluções e grave o relevo pronto quando o terreno for fixo.',
  'as passagens e o leito do rio','siga um sulco até a saída e atravesse a margem com a colisão ligada');
plano('wfc','mapa','salas conectadas com portas alinhadas',
  'Defina encaixes permitidos, propague restrições e reserve uma rota entre entrada e saída.',
  'Guarde a semente da sala sem opções e volte à última escolha válida com limite de tentativas.',
  'Conte retrocessos e pré-calcule vizinhos válidos por peça e orientação.',
  'as chaves e a ordem de progressão','valide a rota em vários mapas e repita a primeira semente com falha');
plano('splat','material','musgo nas fendas e pedra nas faces abertas',
  'Misture as camadas com uma máscara de cavidades e quebre a transição com ruído fino.',
  'Isole os canais da máscara e normalize os pesos se aparecerem faixas pretas na mistura.',
  'Conte leituras de textura e compare uma versão distante com camadas já combinadas.',
  'a escala do veio da pedra','aproxime a câmera da divisa e confira se o musgo acompanha a fenda');
plano('triplanar','material','textura sem esticar nas faces verticais',
  'Projete pelos três eixos e pese cada vista pela direção da superfície.',
  'Confira sinais e orientação de cada eixo se a rocha mostrar uma costura nas diagonais.',
  'Compare o tempo da mistura tripla com uma projeção simples nas áreas quase planas.',
  'o tamanho dos grãos em metros','contorne a pedra e compare chão, quina e parede');
plano('instancia','objetos','muitas cópias de uma árvore com variação de porte',
  'Compartilhe a malha e o material por grupo e guarde posição, escala e cor por cópia.',
  'Se o lote desaparecer ao girar, desenhe os limites do conjunto e inclua a extensão das copas.',
  'Compare chamadas de desenho com tempo de GPU em grupos por setor e em um lote único.',
  'os troncos sólidos e a disposição atual','atravesse uma clareira olhando para trás e confira a contagem de árvores visíveis');
plano('lod','objetos','silhueta estável ao se afastar das árvores',
  'Escolha versões simplificadas pelo tamanho projetado da copa e alinhe os pivôs.',
  'Trate a oscilação entre dois níveis com limiares diferentes na ida e na volta.',
  'Meça triângulos e tempo de quadro por distância antes de antecipar a troca dos modelos.',
  'a colisão e a largura da copa','avance e recue devagar na distância exata da troca');
plano('clipmap','mapa','terreno detalhado ao redor do jogador',
  'Organize malhas em anéis de espaçamento crescente e conecte as bordas entre resoluções.',
  'Se aparecerem fendas, alinhe o centro à grade e confira a amostragem na junção dos anéis.',
  'Meça a transferência de alturas ao andar e atualize só as faixas que entraram em vista.',
  'a posição global das árvores','atravesse uma fronteira em diagonal e depois teste um teleporte');
plano('culling','objetos','objetos visíveis durante a passagem por uma porta',
  'Descarte volumes fora do campo de visão e teste a oclusão por paredes opacas grandes.',
  'Isole o sumiço prematuro desligando cada descarte e reveja limites de modelos animados.',
  'Compare o tempo de consulta na CPU e o de desenho na GPU com a porta aberta e fechada.',
  'a lógica dos inimigos fora da tela','espie pelas duas quinas e confira a volta de cada objeto');
plano('impostor','objetos','árvores distantes com a silhueta das próximas',
  'Capture a copa de vários ângulos e escolha a vista mais próxima para o plano distante.',
  'Se a copa girar aos saltos, confira o pivô, a ordem das vistas e a transição de ângulos.',
  'Compare memória da folha de imagens e área transparente desenhada ao reduzir vistas ou margens.',
  'a altura e a sombra percebidas','ande em círculo na transição do modelo para o plano');
plano('interior','material','profundidade aparente atrás das janelas',
  'Intercepte a direção de visão com um cômodo virtual por janela e use a face atingida para ler o interior.',
  'Se o quarto deslizar, recalcule a direção no espaço da fachada e confira os limites de cada janela.',
  'Compare o custo do quarto virtual com uma textura plana nas janelas de poucos pixels.',
  'as molduras e os vãos reais','passe de lado pela fachada e veja a parede lateral entrar em vista');
plano('normal','material','poros que respondem à luz na pedra',
  'Leia as normais como dados e transforme as direções para o espaço usado pela iluminação.',
  'Ilumine de lado para distinguir canal verde invertido de tangentes erradas numa costura.',
  'Compare memória e brilho em movimento ao reduzir o mapa usado nos objetos distantes.',
  'a silhueta da pedra','gire uma luz rasante e observe os dois lados da emenda');
plano('parallax','material','profundidade aparente entre os tijolos',
  'Desloque a leitura da textura pela altura e direção da câmera no espaço da superfície.',
  'Se o rejunte saltar para fora, confira o sentido da altura e limite o desvio em vista rasante.',
  'Varie a quantidade de passos pela distância e compare o tempo de GPU na parede em perspectiva.',
  'as bordas da parede','caminhe junto ao muro e observe o fundo do rejunte');
plano('decal','material','marcas de impacto coladas à parede certa',
  'Projete a marca orientada pela normal do contato e limite o volume à parede atingida.',
  'Ao ver a marca atravessar a quina, isole receptores e reduza a profundidade da projeção.',
  'Conte marcas ativas e recicle as mais antigas fora da vista antes de reduzir a duração das recentes.',
  'a cor do material ao redor','atinja uma quina fina e examine o verso');
plano('pbr','material','ouro polido ao lado de madeira fosca',
  'Separe cor, aspereza e metalicidade e ofereça ao ouro um ambiente para refletir.',
  'Se o ouro ficar preto, confira primeiro o ambiente e depois a leitura linear dos mapas de propriedades.',
  'Compare a memória e as leituras ao reunir mapas de dados compatíveis em canais distintos.',
  'a exposição da câmera','gire os dois objetos sob o mesmo céu e compare o reflexo');
plano('sss','material','luz suave na borda fina da orelha',
  'Use espessura para limitar quanto da contraluz atravessa o tecido.',
  'Se o rosto parecer cera, confira a escala da dispersão e retire o efeito de olhos e cabelo.',
  'Compare o tempo de GPU do detalhe próximo com uma transmissão simples no personagem distante.',
  'o contraste dos olhos','passe a luz de trás para a frente e observe nariz e orelhas');
plano('toon','material','faixas de sombra legíveis no personagem',
  'Converta a luz difusa em faixas e reserve um valor distinto para a sombra principal.',
  'Se a faixa piscar na bochecha, examine as normais e suavize só o limite de troca.',
  'Compare o custo de uma rampa pequena com o cálculo de múltiplos limiares por luz.',
  'a paleta e a expressão','gire o rosto lentamente e confira a leitura em miniatura');
plano('ibl','luz','reflexos do céu coerentes no metal',
  'Prepare o ambiente para luz difusa e reflexos com diferentes asperezas.',
  'Se o brilho vier do lado errado, alinhe rotação e exposição da captura com o céu visível.',
  'Meça memória e custo de atualização ao reduzir a resolução de capturas distantes.',
  'a direção da luz do sol','compare uma esfera polida e uma fosca sob duas rotações do céu');
plano('gi','luz','luz rebatida da parede colorida no chão',
  'Use a iluminação indireta disponível no projeto e separe geometria fixa de personagens móveis.',
  'Isole vazamentos no canto conferindo espessura da parede e posição das amostras indiretas.',
  'Compare tempo de GPU e memória ao gravar a parte estática da luz em vez de recalculá-la.',
  'a leitura da sombra direta','apague a luz e confira o que continua gravado no canto');
plano('ao','luz','contato visível entre caixas e piso',
  'Atenue a luz ambiente junto aos encontros das superfícies com raio compatível com a caixa.',
  'Procure uma segunda aplicação de oclusão se as frestas ficarem pretas mesmo sob luz direta.',
  'Compare tempo de GPU e definição do contato com a oclusão em resolução menor.',
  'a claridade das faces abertas','eleve a caixa e veja a sombra de contato diminuir');
plano('sombra','luz','borda suave na sombra da grade',
  'Filtre comparações de profundidade vizinhas no mapa de sombras com raio fixo.',
  'Se a sombra se soltar do chão, ajuste o viés pela escala da cena e confira manchas na superfície.',
  'Compare custo e serrilhado ao limitar a distância das sombras detalhadas.',
  'o contato dos pés com o solo','ande rente à grade e observe o desenho das barras no chão');
plano('fresnel','material','reflexo mais forte nos ângulos rasantes',
  'Module a parcela refletida pela orientação da superfície em relação à câmera.',
  'Se o contorno ocupar a face inteira, confira o espaço e o sentido das direções de visão e normal.',
  'Compare o custo do cálculo angular com o das leituras de reflexão antes de simplificar o material.',
  'a cor vista de frente','incline a câmera até quase tocar a superfície');
plano('reflexo','luz','reflexo da cabana alinhado à margem',
  'Espelhe a câmera no plano da água e recorte a geometria que ficou do lado indevido.',
  'Se aparecer o fundo acima da margem, confira o plano de corte com as ondulações desligadas.',
  'Meça o segundo desenho da cena e retire objetos pequenos da captura antes de reduzir sua resolução.',
  'a transparência e a corrente do rio','deslize a câmera paralela à margem e acompanhe a base refletida');
plano('causticas','material','redes de luz móveis no fundo do lago',
  'Projete o padrão animado sobre as pedras submersas e atenue com a profundidade.',
  'Se as linhas seguirem a câmera ou o peixe, ancore a projeção ao lago e isole os receptores.',
  'Compare o custo do padrão animado com uma sequência curta pré-calculada na mesma área.',
  'o nado das carpas','pause os peixes e confira se a luz continua a cruzar o fundo');
plano('neblina','luz','névoa com profundidade no bosque',
  'Distribua densidade junto ao chão e integre luz e atenuação ao longo da visão.',
  'Se houver faixas no ar, isole o espaçamento das amostras e o reaproveitamento de quadros anteriores.',
  'Compare custo e definição ao encurtar o volume detalhado e usar bruma ao longe.',
  'a silhueta dos inimigos','caminhe da clareira até a parte fechada olhando contra o sol');
plano('raios','luz','fachos de sol pelas frestas do telhado',
  'Use a abertura entre as tábuas para limitar a luz espalhada no ar.',
  'Se o feixe atravessar a madeira, confira as sombras do volume e o recorte dos obstáculos.',
  'Compare o tempo do passe em duas resoluções e observe quanto os feixes estreitos perdem.',
  'a exposição do interior','tampe uma fresta e observe se só aquele feixe desaparece');
plano('rayleigh','luz','montanhas azuladas à distância',
  'Varie a dispersão atmosférica com o caminho da luz e a altura solar.',
  'Se o primeiro plano azular, separe a contribuição do ar da correção global de cor e confira a unidade de distância.',
  'Compare o cálculo por pixel com uma tabela de consulta e meça o custo de atualizar o céu.',
  'as cores do personagem','compare dois morros a distâncias diferentes ao meio-dia e ao pôr do sol');
plano('particulas','objetos','pétalas que caem e giram em ritmos variados',
  'Distribua nascimentos na copa e varie rotação, duração e velocidade de queda por partícula.',
  'Se o conjunto sumir na borda da tela, confira os limites do emissor até a última pétala tocar o chão.',
  'Meça a área transparente sobreposta e reduza margens vazias antes de cortar a quantidade.',
  'os feixes de sol e o vento atual','olhe de baixo da copa e atravesse a queda de pétalas');
plano('bloom','tela','brilho difuso ao redor da lanterna',
  'Separe altas intensidades e espalhe a luz em escalas progressivas antes da saída para a tela.',
  'Se a parede branca também brilhar, confira a exposição e o ponto em que os valores foram limitados.',
  'Meça o custo por nível de desfoque e remova o que pouco altera o halo.',
  'os contornos do texto e a cor da lâmpada','desligue só o brilho e confirme que o núcleo continua aceso');
plano('aces','tela','detalhes na janela clara e no interior escuro',
  'Aplique a conversão de tons disponível uma única vez na saída da cena em faixa ampla.',
  'Se a cena perder contraste, confira conversões duplicadas e a ordem de exposição e saída.',
  'Verifique passes redundantes de saída e compare tempo e cor após combinar os compatíveis.',
  'as cores da interface','compare uma escala de cinza e a moldura da janela com exposição travada');
plano('aa','tela','bordas estáveis na cerca durante a caminhada',
  'Isole contornos de malha e detalhes de textura antes de escolher a suavização disponível.',
  'Se a cerca deixar rastro, inspecione os vetores de movimento e descarte o histórico inválido em cortes de câmera.',
  'Compare os modos disponíveis na mesma resolução e registre tempo de GPU e memória dos alvos.',
  'a nitidez da mira','atravesse a cerca lateralmente e pare de repente');
plano('quaternion','logica','giro curto e contínuo ao virar a mira',
  'Interpole orientações unitárias no arco curto e controle o avanço por tempo decorrido.',
  'Isole o salto na passagem por zero grau e confira a ordem das rotações locais e globais.',
  'Registre o custo das atualizações em grupo e pule o recálculo de alvos parados já alinhados.',
  'a sensibilidade da mira','mire de 359 para 1 grau e teste também uma volta completa');

plano('raiz','material','base do capim integrada à encosta',
  'Escureça o pé de cada folha com um peso de altura e aproxime a cor do solo da base.',
  'Se a ponta escurecer, visualize o peso na malha e inverta a faixa somente onde necessário.',
  'Compare o custo da textura de altura com pesos gravados nos vértices da folha.',
  'a cor das pontas e o vento','examine a junção com o terreno de frente e de cima');
plano('variacao','material','telhas e folhas com tons próximos, sem repetição óbvia',
  'Derive uma variação estável por peça e reserve os tons secos para pequenos grupos.',
  'Se a cor piscar, troque o índice transitório por uma chave persistente da peça.',
  'Compare chamadas de desenho antes e depois de passar cor por instância no material compartilhado.',
  'a paleta e a leitura das formas','afaste a câmera e volte à mesma peça depois de recarregar o setor');
plano('vento','material','rajadas que atravessam o capim com as raízes fixas',
  'Dê peso zero à base e aumente até a ponta. Use a posição da touceira no mundo para atrasar a onda ao longo da encosta.',
  'Se o pé escorregar, pinte o peso em cinza e confira o deslocamento na base. Se tudo balançar junto, revise a fase por posição.',
  'Meça o custo por vértice no trecho mais denso e simplifique as oscilações distantes mantendo a onda principal.',
  'a posição das raízes, a cor e as sombras','pause na inclinação máxima e siga a rajada de uma touceira à seguinte');
plano('dispersao','mapa','moitas concentradas fora da estrada',
  'Escolha posições com uma máscara de densidade, distância mínima e limite de inclinação. Separe essa escolha do desenho das cópias.',
  'Se nascerem plantas na pista, confira o espaço da máscara e a folga em torno das bordas.',
  'Meça o tempo para escolher pontos por setor e reutilize posições quando a superfície não mudar.',
  'a trilha livre e a semente','percorra a estrada nas duas direções e recarregue uma curva');
plano('recorte','material','folhas com céu visível entre as pontas',
  'Descarte os fragmentos fora da folha pelo canal alfa e aplique o mesmo recorte à sombra.',
  'Se a folha sumir de longe, inspecione a cobertura nos níveis menores da textura e o limite de corte.',
  'Meça a sobreposição na copa e corte áreas vazias do plano antes de diminuir o número de folhas.',
  'a sombra vazada e o verso das folhas','olhe contra o céu e recue até a última troca de detalhe');
plano('deslocamento','material','rachaduras que mudam o perfil da pedra',
  'Distribua vértices nas fendas e desloque pela altura na direção da normal. Recalcule a iluminação da nova forma.',
  'Se a pedra rachar na junção, confira amostras e posições nas bordas compartilhadas.',
  'Compare triângulos e tempo de GPU com relevo real perto e mapa de normais longe.',
  'o encaixe das pedras e a área caminhável','observe a silhueta de lado e teste a colisão com o jogador');
plano('desgaste','material','pintura lascada com material exposto nas quinas',
  'Pese o desgaste por contato e umidade e revele a madeira ou o metal da base com sua própria aspereza.',
  'Se a ferrugem brilhar como metal polido, visualize a máscara de metalicidade e separe óxido de metal nu.',
  'Compare o custo das camadas dinâmicas com uma máscara gravada nas peças imóveis.',
  'a tinta nas áreas protegidas','gire uma luz sobre uma lasca e observe a borda da tinta');
plano('vidro','material','telefone visível pelo vidro com reflexo lateral',
  'Combine transmissão e reflexão pelo ângulo de visão e trate a ordem de desenho das placas.',
  'Se o aparelho desaparecer atrás de duas placas, isole cada camada e confira profundidade e ordem das transparências.',
  'Compare o custo das camadas sobrepostas com uma aproximação simples para vitrines distantes.',
  'a leitura do teclado e as molduras','olhe de frente e de raspão pelas duas laterais');
plano('veios','material','veios contínuos no sentido da tábua',
  'Deforme faixas alongadas com ruído suave nas coordenadas locais de cada peça.',
  'Se a madeira escorregar, confira a projeção durante a rotação e fixe o padrão ao objeto.',
  'Compare o cálculo do ruído com uma textura pré-gerada e meça a memória adicional.',
  'a orientação do corte e os nós','gire uma tábua e aproxime a câmera de uma emenda');
plano('nuvens','luz','nuvens com áreas de sombra e bordas claras',
  'Modele massas grandes antes dos detalhes e module a luz pela espessura atravessada.',
  'Se o céu ferver, congele o vento e isole as mudanças de amostragem entre quadros.',
  'Compare custo e estabilidade com menos amostras nos trechos quase vazios do céu.',
  'o horizonte e a direção do sol','acompanhe uma borda de nuvem ao girar a câmera');
plano('bruma','luz','separação entre morros próximos e distantes',
  'Aproxime a cor do cenário distante da cor do horizonte conforme a distância de visão.',
  'Se o primeiro plano ficar leitoso, confira a escala da distância e a soma com a névoa local.',
  'Meça o custo de uma faixa de bruma simples no lugar do volume distante.',
  'o contraste do personagem próximo','enquadre três encostas e avance até a segunda');
plano('foco','tela','telefone nítido diante da estrada desfocada',
  'Fixe a distância de foco no aparelho e module o desfoque pela distância a esse plano.',
  'Se o fundo vazar pelo fio, separe as amostras próximas e distantes na borda do objeto.',
  'Meça o passe reduzindo o raio máximo antes de baixar a resolução das áreas desfocadas.',
  'a legenda e o visor do aparelho','aproxime a câmera e confira a transição no contorno do fone');
plano('blur','tela','fundo suavizado ao abrir o inventário',
  'Desfoque uma captura da cena antes de compor os itens do menu.',
  'Se o texto borrar, confira a ordem das camadas. Se a borda escurecer, revise a leitura fora da imagem.',
  'Meça a diferença entre dois passes por eixo e um filtro bidimensional com largura equivalente.',
  'a nitidez dos ícones e a pausa atual','abra e feche o inventário em movimento e compare os cantos da tela');
plano('halation','tela','borda quente e estreita junto às áreas claras',
  'Isole as altas luzes e devolva uma pequena parcela avermelhada às bordas de alto contraste.',
  'Se todo o quadro avermelhar, veja a máscara sem o brilho difuso e restrinja a faixa ao contorno.',
  'Compare tempo e largura do halo ao compartilhar a extração das altas luzes com o bloom.',
  'os pretos afastados da fonte','alterne o efeito numa placa branca sobre fundo escuro');
plano('flare','tela','reflexos de lente alinhados com o sol',
  'Disponha imagens secundárias no eixo entre fonte e centro da tela e module pela visibilidade da fonte.',
  'Se o reflexo aparecer através da parede, confira a oclusão e a transição ao sair da tela.',
  'Compare o custo de poucos reflexos localizados com a busca de pontos claros na tela inteira.',
  'a leitura da mira','passe o sol atrás de um poste e depois para fora do enquadramento');
plano('cor','tela','fim de tarde quente com sombras ainda legíveis',
  'Com exposição fixa, ajuste primeiro o contraste e depois as cores de luz e sombra separadamente.',
  'Se o rosto ficar laranja, confira a entrada da tabela de cor com uma tabela neutra e revise a saturação.',
  'Meça o custo de aplicar várias correções ou uma tabela combinada e compare gradientes.',
  'a sinalização de perigo e as cores do menu','compare pele, céu e sombra com a correção ligada e desligada');
plano('grao','tela','grão discreto nas áreas lisas da imagem',
  'Varie o grão em coordenadas de tela e controle a força pela luminosidade antes de compor a interface.',
  'Se surgir uma trama repetida, examine o tamanho do padrão e a mudança entre quadros.',
  'Compare o custo do ruído calculado com uma pequena textura e confira a repetição em tela cheia.',
  'a legibilidade dos textos','pause sobre um céu em degradê e volte a mover a câmera');
plano('emissao','luz','lanterna acesa com luz visível no piso',
  'Faça o papel emitir e teste a contribuição indireta antes de acrescentar uma luz local para o chão.',
  'Se só o papel acender, desligue o bloom e confira quais fontes realmente iluminam o piso.',
  'Meça o custo das luzes próximas e mantenha apenas o material aceso nas lanternas distantes quando a diferença for imperceptível.',
  'a exposição e os detalhes do papel','desligue a lanterna e compare o chão sem mudar a câmera');
plano('bioluz','material','rastro luminoso que se apaga atrás do casco',
  'Registre a passagem do casco na superfície e reduza aos poucos a emissão nos pontos antigos.',
  'Se a faixa acompanhar o barco inteira, grave as posições no mundo e reinicie o rastro no teleporte.',
  'Meça memória e tempo ao limitar a área atualizada à vizinhança da embarcação.',
  'o reflexo da água e o controle do barco','faça uma curva, pare e espere o último trecho apagar');
plano('colonizacao','mapa','galhos que preenchem a copa sem tapar a janela',
  'Distribua pontos de atração no volume permitido e estenda galhos próximos até consumir os pontos alcançados.',
  'Se o tronco parar cedo, mostre pontos sem vizinho e confira o raio de atração antes de criar mais galhos.',
  'Conte consultas de proximidade e compare o tempo da busca completa com uma divisão espacial dos pontos.',
  'o vão da janela e a base do tronco','olhe pela janela após gerar a copa com sementes distintas');
plano('fractal','mapa','árvore com bifurcações cada vez mais finas',
  'Repita a regra de divisão com comprimento e espessura decrescentes e imponha uma profundidade máxima.',
  'Se os filhos se soltarem, visualize a ponta do ramo pai e confira a transformação local de cada bifurcação.',
  'Conte ramos por nível e pare de subdividir quando o detalhe projetado deixar de aparecer.',
  'as primeiras bifurcações e a silhueta','compare a árvore de perto e do outro lado do rio');
plano('gramatica','mapa','fachada que aceita larguras variadas',
  'Divida a fachada em base, andares e cobertura. Preencha módulos inteiros e distribua a sobra nas margens.',
  'Se uma janela cortar o canto, mostre os limites de cada módulo e reserve largura mínima para a coluna.',
  'Meça o tempo de reconstrução e gere de novo só os módulos afetados pela edição.',
  'a porta utilizável e o alinhamento das telhas','aplique a regra a uma fachada estreita e outra com largura ímpar');
plano('refracao','material','pedras vistas através das ondulações do lago',
  'Desvie a leitura da cena submersa pela inclinação da superfície e limite o desvio junto à margem.',
  'Se o personagem da margem vazar para dentro da água, compare profundidades antes de aceitar a amostra desviada.',
  'Meça o custo da cópia de cor e reutilize uma captura compatível já disponível.',
  'o reflexo do céu e a silhueta da margem','aponte a câmera para baixo e siga uma pedra até a borda');
plano('carpas','material','carpas com cauda flexível e cabeça estável',
  'Separe o caminho do peixe da onda que cresce em direção à cauda. Varie a fase por peixe.',
  'Se a cabeça oscilar demais, mostre o peso ao longo do corpo e confira a orientação local da malha.',
  'Compare o tempo de atualização por peixe com deformação das cópias no processador gráfico.',
  'as cáusticas e o trajeto pelo lago','pause a luz do fundo e acompanhe uma curva do cardume');
plano('pcss','luz','sombra firme no contato e suave longe do poste',
  'Estime a distância ao bloqueador e use essa distância para variar o raio do filtro de sombra.',
  'Se a faixa suave ficar constante, mostre o bloqueador encontrado e confira as unidades da profundidade.',
  'Compare a busca de bloqueadores com o filtro fixo e limite as amostras onde a penumbra for pequena.',
  'a direção do sol e a sombra dos fios','compare a base e a ponta da sombra sob a mesma luz');
plano('gtao','luz','contato suave nas frestas entre pedras',
  'Estime horizontes em direções da imagem a partir da profundidade e limite o raio à escala das pedras.',
  'Se a silhueta ganhar uma faixa escura, verifique os saltos de profundidade e o filtro nas bordas.',
  'Compare tempo, ruído e rastros com menos direções de busca e mantenha a mesma escala de contato.',
  'as áreas expostas à luz direta','desloque a câmera devagar até a fresta sair de vista');
plano('fluxo','material','espuma que contorna a rocha e segue rio abaixo',
  'Leia as duas componentes de direção do mapa de fluxo e alterne duas fases de deslocamento para evitar estirar a espuma.',
  'Se a corrente voltar aos saltos, aplique uma grade de teste e confira o ponto neutro do mapa e a mistura entre fases.',
  'Compare o custo da leitura dupla com uma corrente simples nos trechos distantes.',
  'o reflexo e a geometria da margem','isole a espuma e acompanhe dois ciclos completos junto à pedra');

plano('matsynth','material','um piso do Matsynth com juntas fundas e reflexos de chuva nos pontos baixos',
  'Prepare fora do jogo dois conjuntos de 2 m, semente 17, wet 0 e 0.75. Troque seco e molhado juntos em cor, normal e rugosidade. Registre a receita e a revisão. Mantenha a escala das UV.',
  'Congele a câmera e alterne cor, normal e rugosidade. Compare com a altura antes de corrigir juntas salientes, reflexo fosco na água ou emenda visível. Confira se os três mapas usam a mesma semente e repetição.',
  'Compare 512 e 256 px por placa com mips e compressão do alvo. Separe tempo de geração, bytes transferidos, pico de memória e custo de desenho. Carregue a variante molhada sob demanda sem travar a primeira troca. Descarte a altura se não for amostrada.',
  'a colisão, o contorno do piso e a iluminação de referência',
  'gire a luz e atravesse quatro placas a 0,5, 2 e 8 m. Procure cintilação, saltos nas juntas e pedras que mudam de lugar ao chover');
const canais={
  atual:'Use albedo em sRGB, dados lineares e normal tangente OpenGL +Y adaptada ao motor. Pedra tem metalicidade zero.',
  three:'No MeshStandardMaterial use map em SRGBColorSpace, normalMap +Y e roughnessMap (G) sem conversão de cor. Use roughness 1 e metalness 0.',
  unreal:'Ligue Base Color em sRGB, Roughness linear e Metallic 0. Importe nor_gl como Normalmap e inverta o verde uma única vez para DirectX.',
  unity:'Se usar URP Lit com Metallic Alpha, use Base Map em sRGB, Normal Map +Y e máscara linear com R zero e A igual a 1 menos a rugosidade. Confira o pipeline antes de empacotar.',
  godot:'Em StandardMaterial3D use Albedo em sRGB, Normal Map +Y, Roughness linear e Metallic zero. No ORMMaterial3D, reserve G para rugosidade e B para metalicidade.'
};
plano('piso','material','piso estável, sem piscar ao andar',
  'Prepare uma faixa de teste com piso, marca pintada e textura detalhada. Inclua controles de diagnóstico removíveis para cada camada.',
  'Oculte a marca e procure superfícies sobrepostas (z-fighting). Se a cintilação persistir, teste cor lisa e compare mipmaps e filtragem de longe. Corrija a causa isolada antes de mudar a câmera.',
  'Compare o custo de integrar a marca ao material com o de desenhá-la por cima. Verifique a memória dos mipmaps e a estabilidade em movimento.',
  'as marcações, a altura da colisão e o alcance da câmera','grave a mesma caminhada em vista rasante, de perto e de longe, e pare sobre a marca');
plano('floresta','objetos','travessia da floresta densa sem travamentos',
  'Crie uma faixa de floresta por setores com distribuição repetível, instâncias de árvores e níveis de detalhe por distância.',
  'Separe o pico na primeira entrada da lentidão contínua. Isole carregamento, colisões, sombras e folhas transparentes uma variável por vez.',
  'Compare CPU e GPU ao repetir a trilha. Se o custo estiver nas chamadas de desenho, agrupe cópias por setor. Se estiver nos pixels, reduza sobreposição de folhas. Se só a entrada travar, investigue carregamento e preparo de materiais.',
  'a densidade aparente, a trilha livre e as colisões dos troncos','percorra a mata após abrir o jogo e depois com os recursos já carregados, incluindo uma virada rápida');
plano('pulo','logica','salto que responde ao toque perto da borda',
  'Registre o toque até o próximo passo de física, aceite uma janela curta após deixar o chão e consuma o comando uma única vez.',
  'Registre contato, toque e impulso por passo. Corrija comandos perdidos ou reaplicados durante a queda.',
  'Meça consultas de chão por passo e reutilize contatos válidos da física sem perder o instante de aterrissagem.',
  'a altura do salto, as plataformas móveis e os controles atuais','salte antes e depois da borda com duas taxas de desenho e confirme que segurar o comando não repete o salto');
plano('tiros','logica','tiros rápidos que deixam uma marca por impacto',
  'Consulte o segmento percorrido entre dois passos, ignore o atirador e reaproveite os objetos de impacto com uma reserva limitada.',
  'Registre alvo e passo de cada acerto. Evite dano duplo e limpe o estado anterior ao reciclar um disparo.',
  'Meça alocações durante rajadas e dimensione a reserva pelo pico observado. Quando ela acabar, descarte só o efeito cosmético.',
  'o dano, a cadência e a equipe de quem disparou','atire contra uma parede fina, esgote a reserva e confira os acertos mesmo sem marcas livres');
plano('camera','logica','câmera que segue o jogador sem trancos',
  'Siga a pose interpolada e suavize a rotação pelo tempo decorrido. Reinicie o acompanhamento ao teleportar.',
  'Compare o instante da física e o da câmera e procure uma segunda atualização que sobrescreva a pose interpolada.',
  'Meça consultas de obstrução e atualizações repetidas por quadro antes de reduzir a frequência.',
  'o controle manual e a distância em relação às paredes','corra em zigue-zague, atravesse uma porta e reapareça no ponto salvo');
plano('setores','mapa','entrada no próximo setor sem congelar a partida',
  'Antecipe a carga dos vizinhos e ative cada trecho quando malhas e colisões estiverem prontas. Cancele ou descarte resultados obsoletos.',
  'Marque o início da leitura, a criação de objetos e o envio à GPU para localizar o pico na travessia.',
  'Meça a memória máxima e o tempo de ativação. Distribua a criação em quadros e libere setores distantes sem uso.',
  'o progresso e os recursos compartilhados','atravesse uma fronteira, volte antes de a carga terminar e tente de novo com leitura lenta');
plano('patrulha','logica','guarda que investiga o ruído e volta à ronda',
  'Crie estados de ronda, investigação e retorno. Projete o alvo na área caminhável e use uma consulta de visão antes da perseguição.',
  'Registre as transições e trate a pista inacessível com retorno a um ponto válido, sem recalcular a rota a cada quadro.',
  'Meça rotas e consultas por guarda. Distribua verificações distantes sem atrasar o alerta de quem está perto.',
  'os obstáculos, o alcance de percepção e a prioridade da perseguição','faça ruído atrás de uma parede, atravesse a ponte e saia de vista');
plano('checkpoint','logica','retorno seguro ao último ponto salvo',
  'Grave versão, região, posição válida e mudanças persistentes. Valide a nova gravação antes de substituir a anterior.',
  'Se o jogador cair ao carregar, espere a colisão do setor e valide o ponto de retorno. Trate arquivo inválido sem sobrescrever o original.',
  'Meça tamanho e tempo de gravação e registre só as mudanças necessárias para reconstruir o setor.',
  'as partidas antigas e os itens já coletados','salve após abrir um baú, reinicie e carregue duas vezes. Simule falha só numa cópia de teste');

plano('data-locality','objetos','dados quentes contíguos em arrays planos (SoA)',
  'Separe os campos lidos todo quadro (posição, raio, visibilidade) em TypedArrays ou arrays contíguos distintos dos metadados frios.',
  'Confira o sincronismo de índices após remoções com swap-and-pop e garanta que nenhuma referência antiga aponte para o elemento trocado.',
  'Meça o tempo de CPU do laço de culling ou atualização e as pausas de GC antes e depois de remover micro-alocações e objetos dispersos.',
  'o resultado visual, a ordenação e os testes existentes','percorra o trecho mais denso do mapa comparando mediana, p95 e snapshot de heap');
plano('spatial-partition','objetos','consultas espaciais rápidas por grade 2D, quadtree ou BVH',
  'Indexe objetos estáticos ou móveis por célula espacial e percorra apenas as células dentro do frustum ou cruzadas pelo raio (DDA).',
  'Verifique objetos nas bordas das células e limites expandidos por vento ou inclinação para que nada suma ou deixe de ser clicável.',
  'Compare o tempo de culling e raycast dobrando a área do mapa; o custo por quadro na rua deve permanecer quase constante.',
  'a precisão da seleção, das sombras e das colisões','teste cliques em quinas de setores e caminhe por 10 quadras medindo CPU por quadro');
plano('dirty-flag','objetos','recálculo sob demanda apenas quando as entradas mudam',
  'Adicione um marcador de versão ou flag suja aos dados primários (câmera, lote, transformação) e reutilize a lista derivada enquanto nada mudar.',
  'Localize todos os caminhos de mutação (edição, teleporte, redimensionamento) que esqueceram de marcar sujo e causaram estado obsoleto.',
  'Meça o tempo de CPU com a câmera parada e durante movimentos curtos; frustum culling, ordenação e reconstrução de mapas parados devem zerar.',
  'a resposta imediata ao mover a câmera ou editar um objeto','fique parado 3 segundos, gire devagar e dê um salto de câmera verificando cada quadro');
plano('double-buffer','luz','troca atômica entre buffer em exibição e buffer em preparo',
  'Mantenha um buffer em leitura enquanto o próximo é preenchido ao longo de vários quadros e troque apenas as referências ao concluir.',
  'Garanta que o buffer em escrita seja limpo ou copiado integralmente antes da troca e que cancelamentos não deixem dados pela metade.',
  'Meça a memória extra do segundo buffer e distribua a escrita em fatias com teto fixo de triângulos ou bytes por quadro.',
  'a continuidade visual sem piscar nem rasgar durante a transição','caminhe continuamente enquanto o mapa ou buffer atualiza e revise quadro a quadro');
plano('event-queue','logica','fila priorizada de eventos ou uploads com orçamento por quadro',
  'Armazene pedidos em uma fila fixa (ring buffer), drene só até o limite de tempo/bytes do quadro e mescle pedidos repetidos (coalescing).',
  'Cancele pedidos obsoletos quando o jogador sair da área e proteja a fila contra estouro descartando itens cosméticos primeiro.',
  'Meça picos de tempo de quadro e bytes enviados à GPU durante chegadas simultâneas de setores ou rajadas de som.',
  'a ordem causal dos eventos críticos e a resposta imediata de controles','dispare uma rajada de eventos ou salte entre regiões conferindo p95 e zero vazamento');
plano('alocadores','logica','memória previsível com Object Pool e buffers temporários reutilizáveis',
  'Pré-alocar pools fixos com lista livre O(1) para itens recorrentes e buffers de rascunho de quadro único (Single-Frame) para cálculos temporários.',
  'Zere todo o estado ao devolver um slot ao pool e libere buffers transitórios logo após o envio à GPU para evitar retenção fantasma.',
  'Compare o pico de heap, o lixo acumulado após 15 minutos e o número de pausas de GC antes e depois de remover chaves de string e alocações por quadro.',
  'o comportamento quando o teto do pool é atingido','faça um percurso longo indo e voltando pelos mesmos setores e confirme que a memória estabiliza');
plano('texturas-gpu','material','texturas comprimidas em hardware (ASTC/KTX2) carregadas por proximidade',
  'Converta texturas no build para formato de bloco nativo (ASTC 4x4 no iOS/WebKit, BC7/ETC2 com fallback) separando mapas sRGB de mapas lineares de dados.',
  'Inspecione canais de normais, aspereza e máscaras em busca de blocos ou inversão de espaço de cor após a compressão.',
  'Meça VRAM total de texturas, largura de banda no celular e tempo de download carregando superfícies detalhadas apenas perto da câmera.',
  'a nitidez de perto e a leitura correta de normais e máscaras','compare lado a lado no aparelho real VRAM, tempo de abertura e capturas aproximadas');
plano('job-system','mapa','geração e decodificação em fila de jobs paralelos com transferência zero-copy',
  'Separe o trabalho em jobs autocontidos por setor, rode em um pool enxuto (1 worker magro no celular) e devolva TypedArrays via transferência zero-copy.',
  'Associe cada job a um identificador de geração/semente para descartar respostas atrasadas após mudança de cena ou teleporte.',
  'Meça tempo até primeiro quadro, pico simultâneo de RAM (página + workers) e tempo na thread principal durante a travessia.',
  'o determinismo do mundo independentemente da ordem em que os workers terminam','teste com 1 worker, 4 workers e sem workers e compare os resultados byte a byte');
plano('handles','logica','referências seguras por Handle (índice + geração) em setores com streaming',
  'Substitua ponteiros ou índices posicionais por um Handle compacto contendo índice de tabela e contador de geração validado a cada acesso.',
  'Reproduza a descarga e recarga de um setor enquanto uma referência antiga ainda existe e garanta retorno nulo seguro em vez de acertar outro objeto.',
  'Meça o custo de lookup O(1) na tabela densa e garanta reciclagem dos slots via free list sem vazamento.',
  'a identificação exata de cada objeto tocado ou selecionado','descarregue, recarregue em outra ordem e toque nos mesmos objetos confirmando identidade exata');
plano('desacoplar','logica','entidades modulares com Component, Type Object e máquina de estados (FSM)',
  'Separe domínios ortogonais em componentes, mova famílias/espécies para tabelas de Type Object e controle transições por uma FSM com onEnter/onExit.',
  'Elimine estados booleanos conflitantes e Singletons ocultos passando dependências explicitamente para permitir testes isolados e recarga limpa.',
  'Agrupe atualizações por domínio em lote (Batched Updates) para preservar localidade de cache mesmo com arquitetura desacoplada.',
  'todos os comportamentos atuais e a facilidade de adicionar novos tipos só por dados','adicione um novo tipo apenas na tabela e reinicie a cena duas vezes sem vazamento de estado');
plano('ux-hud','tela','HUD claro, foco consistente de controle/teclado e hierarquia visual (UFOV)',
  'Classifique cada dado do HUD (diegético, espacial, meta ou não diegético), posicione sinais críticos dentro do campo útil de visão (UFOV) e centralize a navegação em um Focus Manager.',
  'Corrija focos perdidos ao fechar modais, sobreposições fora da área segura em 16:9/ultrawide/celular e indicadores que só aparecem fora do campo de atenção.',
  'Agrupe elementos do HUD em atlas compartilhado, atualize barras só via dirty flag e oculte widgets inativos fora de combate para reduzir overdraw e carga cognitiva.',
  'a legibilidade em movimento e o acesso imediato por controle, teclado e toque','navegue todos os menus só com direcional/teclado e teste em 16:9, 21:9 e celular vertical');
plano('acessibilidade','tela','interface acessível com contraste WCAG, legendas, remapeamento e paleta segura para daltonismo',
  'Garanta contraste mínimo 4.5:1 (texto) e 3:1 (ícones), adicione formas/padrões redundantes além da cor, ofereça escala de texto, legendas com fundo legível e remapeamento completo de botões.',
  'Passe a cena em filtros de protanopia, deuteranopia e escala de cinza para corrigir sinais que dependem só de cor ou textos pequenos sem sombra nem caixa de contraste.',
  'Implemente a simulação de daltonismo e escala de fonte via tokens/uniforms leves sem duplicar layouts nem alocar materiais extras por quadro.',
  'a direção de arte, a nitidez do HUD e o tempo de resposta dos comandos','simule daltonismo e escala de cinza, teste legenda em cena clara e remapeie os comandos principais');
plano('elegancia-regras','logica','regras enxutas em torno de um mecanismo central com decisões significativas e aleatoriedade de entrada',
  'Defina um único mecanismo central de alto valor, substitua aleatoriedade de saída (rolagem pós-decisão) por aleatoriedade de entrada (estado/mapa visível antes da escolha) e corte regras acessórias.',
  'Audite escolhas dominantes, loops degenerados ou fases que viram quebra-cabeça decorado e ajuste custos/restrições até que dois estilos distintos sejam viáveis.',
  'Meça profundidade decisória por regra adicionada (elegância = complexidade emergente / regras), remova casos especiais e reduza texto de tutorial ensinando por affordances na fase 1.',
  'a clareza do objetivo principal e a sensação de agência justa do jogador','jogue 10 partidas rápidas tentando forçar a mesma estratégia e observe se um novato entende sem manual');
plano('dialogo-arvore','logica','sistema de diálogos Hub-and-Spoke, barks sensíveis ao contexto e string IDs localizáveis',
  'Separe o grafo de diálogo em dados com IDs estáveis (sem strings hardcoded), aplique estrutura Hub-and-Spoke com memória de estado e crie uma tabela de barks filtrados por regras de contexto e cooldown.',
  'Elimine nós mortos, falas repetidas em rajada e linhas longas demais para ler em combate; valide variáveis de estado e fallbacks de idioma ausente.',
  'Avalie critérios de bark em lote com cooldown por categoria e pré-indexe linhas por evento/falante para consulta O(1) sem alocações de string no laço quente.',
  'a voz distinta de cada personagem e a sincronia entre legenda, áudio e estado do mundo','teste o diálogo em ramos diferentes, dispare 5 eventos em sequência para checar cooldown e expanda strings em 35% para simular tradução');
plano('narrativa-ambiente','mapa','narrativa ambiental em camadas (arquitetura, sinais de desgaste e micro-cenas) que conta a história do lugar',
  'Organize o cenário em três camadas narrativas — macro (arquitetura/traçado), meso (desgaste, uso e placas) e micro (objetos largados e vinhetas) — ligadas ao passado recente da região.',
  'Remova contradições de escala, materiais limpos demais em áreas abandonadas e objetos decorativos sem motivo funcional que quebrem a verossimilhança do bairro.',
  'Reutilize props narrativos em instâncias/flyweight com variação por instância e concentre detalhes micro perto do caminho do jogador, mantendo silhuetas legíveis ao longe.',
  'a leitura de navegação (linhas de guia), a colisão limpa e o orçamento de draw calls do setor','percorra o trecho sem nenhum diálogo ou texto e peça a alguém descrever quem viveu ali e o que aconteceu');

// Ordem das orientações por motor: mundo, objetos, superfície, luz, imagem e jogabilidade.
const ferramentas={
  atual:['o gerador de cenário','o sistema de desenho de objetos','os materiais','a configuração de luz','a cadeia de efeitos da câmera','os componentes da simulação'],
  godot:['as cenas e os recursos do terreno','os nós da cena e o monitor de renderização','os materiais e shaders da malha','o ambiente e as luzes no editor','o ambiente da câmera e o renderizador ativo','os nós e sinais da cena, separando física de desenho'],
  unity:['os prefabs e os dados do mapa','os renderizadores e o Frame Debugger','os materiais do pipeline de renderização ativo','as luzes e os dados de iluminação da cena','os passes de câmera do pipeline ativo','os componentes e a ordem de atualização de física e imagem'],
  unreal:['os atores do nível e as regras de geração','os componentes de malha e as estatísticas de desenho','o grafo do material e suas instâncias','as luzes do nível e o modo de iluminação','o volume de pós-processamento e a câmera','os componentes e eventos do ator em Blueprint ou C++'],
  three:['a geração de geometria e o grafo da cena','o grafo da cena e as estatísticas do renderizador','o material da malha e o renderizador escolhido','as luzes e o ambiente da cena','a cadeia de passes e a conversão de saída','o laço de animação e a camada de lógica ou física do projeto']
};
const conferir={
  atual:'Teste no equipamento de destino.',
  android:'Use um aparelho Android e confira a estabilidade depois de aquecer.',
  ios:'Confira o toque e o tempo de quadro em aparelho iOS ou iPadOS.',
  web:'Use a resolução real da página e confira também após alternar de aba.',
  pc:'Fixe a resolução e o perfil gráfico no PC durante a comparação.'
};
export function compor(id,modo,engine,plataforma,cena=''){
  const r=roteiros[id];
  const onde=ferramentas[engine][['mapa','objetos','material','luz','tela','logica'].indexOf(r.grupo)];
  const acao={adicionar:'Implemente',corrigir:'Reproduza o defeito antes de corrigir. Quero',otimizar:'Otimize para obter'}[modo];
  const prova=modo==='otimizar'
    ? 'Compare antes e depois no mesmo percurso e aparelho. Relate mediana e percentil 95 do tempo por quadro em ms e o que piorou.'
    : modo==='corrigir'?'Mostre o que causava o erro e deixe um teste que falhava antes e passa depois.'
    : 'Mostre como ativar e desativar a mudança para comparar na mesma cena.';
  return [
    acao+' '+r.alvo+' no projeto existente. '+(cena.trim()?'Aplique aqui: '+cena.trim():'Use a cena atual.'),
    engines[engine]+' · '+plataformas[plataforma]+'. Confirme a versão e examine '+onde+' antes de editar. Reaproveite a estrutura existente.',
    r[modo]+(id==='matsynth'?' '+canais[engine]:'')+' Preserve '+r.preservar+'.',
    'Para verificar, '+r.teste+'. '+conferir[plataforma]+' '+prova+' Se não puder medir, indique como medir e identifique as estimativas.'
  ].join('\n\n');
}
