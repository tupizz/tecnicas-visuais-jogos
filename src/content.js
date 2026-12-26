import { novas } from './oficina.js';
export const LINKS={wiki:'https://en.wikipedia.org/wiki/Model_synthesis',int:'https://gamedeveloper.com/programming/interior-mapping-rendering-real-rooms-without-geometry',forza:'https://www.gamedeveloper.com/design/game-tech-deep-dive-a-window-into-playground-games-latest-shader-development',imp:'https://dev.epicgames.com/documentation/en-us/unreal-engine/impostor-baker-plugin-in-unreal-engine',got:'https://gdcvault.com/play/1027214/',acu:'https://advances.realtimerendering.com/s2015/aaltonenhaar_siggraph2015_combined_final_footer_220dpi.pdf',doom:'https://www.adriancourreges.com/blog/2016/09/09/doom-2016-graphics-study/',mir:'https://www.slideshare.net/slideshow/henrikgdc09-compat/3128065',tf2:'https://www.cs.princeton.edu/courses/archive/fall07/cos597B/papers/mitchell-team-fortress.pdf',gg:'https://gdcvault.com/play/1022031/',ssao:'https://en.wikipedia.org/wiki/Screen_space_ambient_occlusion',gta2:'https://adriancourreges.com/blog/2015/11/02/gta-v-graphics-study-part-2',gta3:'https://www.adriancourreges.com/blog/2015/11/02/gta-v-graphics-study-part-3/',nms:'https://gdcvault.com/play/1024265/',sot:'https://history.siggraph.org/wp-content/uploads/2022/09/2018-Talks-Ang_The-Technical-Art-of-Sea-of-Thieves.pdf',clip:'https://developer.nvidia.com/gpugems/gpugems2/part-i-geometric-complexity/chapter-2-terrain-rendering-using-gpu-based-geometry',plan:'https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine',sh2:'https://www.thesixthaxis.com/2022/10/20/silent-hill-2-remake-is-using-unreal-engine-5-with-lumen-and-nanite-graphics/',nub:'https://guerrilla-games.com/read/nubis-authoring-real-time-volumetric-cloudscapes-with-the-decima-engine',ktx:'https://www.donmccurdy.com/2024/02/11/web-texture-formats/',vsm:'https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine',lum:'https://dev.epicgames.com/documentation/unreal-engine/using-lumen-global-illumination-on-mobile-in-unreal-engine',bat:'https://threejs.org/docs/pages/BatchedMesh.html',arm:'https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/it-s-just-criminal-examples-of-performance-thrown-away-in-real-apps-part-1'};
const a=(k,t)=>`<a href="${LINKS[k]}" target="_blank" rel="noopener">${t}</a>`;
// id, cat, nome pt, nome en, quando, evite, peso(0 alivia,1 leve,2 medio,3 pesado), jogos
export const TECNICAS=[
['ruido','m','Ruído procedural','procedural noise','Terreno, nuvens, areia e manchas que não podem se repetir.','Como única textura de um material realista: fica com cara de plástico.',1,`Exploração, mundo gerado. ${a('nms',"No Man's Sky")}`],
['erosao','m','Erosão hidráulica','hydraulic erosion','Montanhas vistas de longe ou exploradas a pé.','Terreno plano, ou refeito a cada quadro. Calcule uma vez e guarde.',1,'Mundo aberto, voo, estratégia'],
['wfc','m','Colapso de função de onda','wave function collapse','Cidades, vilas e masmorras montadas com peças que precisam encaixar.','Quando o lugar tem de ser igual a um real, ou contar uma história exata.',1,`Construção, estratégia, roguelike. ${a('wiki','Townscaper, Bad North, Caves of Qud')}`],
['splat','m','Mistura de texturas','texture splatting','Chão com grama, terra, pedra e neve no mesmo terreno.','Muitas camadas no mesmo ponto. No celular, comece com até 4.',2,'Quase todo jogo com terreno aberto'],
['triplanar','m','Projeção em três lados','triplanar mapping','Penhasco, caverna e pedra gerados por código, onde a textura estica.','Objetos com textura própria bem encaixada: lê até 3 vezes mais imagens.',2,'Cavernas, voxel, terreno que se escava'],
['instancia','p','Instâncias','GPU instancing','Muitas cópias da mesma peça: capim, árvores, tijolos, soldados.','Poucas peças, ou todas diferentes. Capim denso ainda enche a tela de pixels.',0,`Mundo aberto, multidões. ${a('got','Ghost of Tsushima')}, ${a('acu',"Assassin's Creed Unity")}`],
['lod','p','Níveis de detalhe','LOD','Objetos vistos de perto e também de longe.','Cena pequena com câmera fixa. Cuide da troca, que pode "pular" na tela.',0,`Mundo aberto, corrida. ${a('gta2','GTA V')}`],
['clipmap','p','Malha em anéis','geometry clipmaps','Terreno enorme com horizonte livre.','Mapa pequeno, interior ou terreno com caverna.',0,`Voo, direção, mundo aberto. ${a('clip','Artigo da NVIDIA')}`],
['culling','p','Descarte do que não se vê','frustum e occlusion culling','Cidade, interior e labirinto: paredes escondem muita coisa.','Campo aberto ganha pouco com a parte de oclusão. O teste também custa.',0,`Cidade, tiro. ${a('acu',"Assassin's Creed Unity")}`],
['impostor','p','Impostor','octahedral impostor','Árvores e prédios bem distantes viram um cartão com foto.','Perto da câmera: dá para notar que é plano.',0,`Mundo aberto, floresta. ${a('imp','Fortnite')}, sem Nanite`],
['interior','p','Interior falso','interior mapping','Centenas de janelas em que o jogador nunca entra.','Casas em que se entra, ou janela aberta bem de perto.',1,`Cidade, corrida, herói. ${a('int',"Marvel's Spider-Man")}, ${a('forza','Forza Horizon 4')}`],
['normal','s','Relevo pela luz','normal mapping','Reboco, tijolo, madeira, tecido. É o primeiro passo do realismo.','Relevo fundo visto de lado: o contorno continua plano.',1,'Praticamente todo jogo 3D realista'],
['parallax','s','Relevo com profundidade','parallax occlusion','Muro, paralelepípedo e trilha vistos de perto e de lado.','Superfícies distantes e celular fraco.',3,'Terror e tiro em primeira pessoa'],
['decal','s','Adesivos','decals','Rachadura, infiltração, cartaz, remendo, marca de tiro. Quebra a repetição.','Dezenas empilhados no mesmo lugar.',2,`Tiro, cidade, terror. ${a('doom','DOOM (2016)')}`],
['pbr','s','Aspereza e metal','PBR, roughness map','Separar cromado, ferrugem, cimento e poça. Base de qualquer material real.','Visual de desenho chapado, que pode dispensar.',1,'Corrida, terror, simulação'],
['sss','s','Luz que atravessa','subsurface scattering','Folha, pele, cera, bandeira e crista de onda.','Pedra, metal, cimento. Em folhas, use a versão simples.',2,`Personagem de perto, natureza. ${a('sot','Sea of Thieves')}, nas ondas`],
['toon','s','Desenho animado','cel shading + contorno','Estilo próprio, leitura rápida em tela pequena, envelhece bem.','Quando a meta é parecer foto.',1,`Luta, aventura. ${a('gg','Guilty Gear Xrd')}`],
['ibl','l','Luz do ambiente','image-based lighting','Todo objeto ao ar livre, e metal sempre. Barato e muda muito.','Uma imagem só para rua e interior: o quarto fica claro demais.',1,'Corrida, vitrine de produto, mundo aberto'],
['gi','l','Luz que rebate','global illumination','Interiores e becos. Gravada em textura fica leve; ao vivo, pesada.','Gravada, não serve se o sol anda ou se a parede quebra.',3,`Interior, parkour, terror. Gravada: ${a('mir',"Mirror's Edge")}`],
['ao','l','Sombra das frestas','ambient occlusion','Quando os objetos parecem soltos do chão e da parede.','Forte demais, suja tudo. No celular, prefira gravada.',2,`Quase todo gênero. Estreou em ${a('ssao','Crysis')}`],
['sombra','l','Sombra suave do sol','soft shadow maps','Sempre que há sol e objetos no chão.','Muitas luzes com sombra. No celular, uma só, com distância curta.',2,'Todo jogo 3D ao ar livre'],
['fresnel','l','Luz de contorno','fresnel rim light','Destacar personagem e inimigo de um fundo escuro.','Em cenário realista inteiro: vira plástico brilhante.',1,`Ação, multijogador, horda. ${a('tf2','Team Fortress 2')}`],
['reflexo','a','Reflexo na água','planar / screen space reflections','Lago calmo, piso molhado, espelho.','Cena cheia: o reflexo plano desenha tudo de novo. Imagem fixa do céu é a opção leve.',3,`Corrida na chuva, terror. ${a('plan','Comparação da Epic')}`],
['causticas','a','Linhas de luz na água','caustics','Piscina, rio raso e fundo do mar claro.','Água funda, turva ou vista de longe.',1,'Mergulho, ilha, aventura'],
['neblina','a','Neblina com volume','volumetric fog','Clima, facho de poste e farol, e esconder a distância.','Celular: use neblina simples por distância e cones falsos nas luzes.',3,`Terror, fantasia. ${a('sh2','Silent Hill 2')} tem a neblina como marca`],
['raios','a','Raios de sol','crepuscular rays','Floresta, janela de igreja, nascer do sol.','Meio-dia sem poeira, ou o tempo todo: cansa.',2,'Fantasia, aventura, exploração'],
['rayleigh','a','Azul da distância','Rayleigh, perspectiva aérea','Dar tamanho ao mundo e separar as montanhas.','Interior e mapa pequeno. A versão falsa por distância já resolve muito.',1,'Mundo aberto, voo, estratégia'],
['particulas','a','Partículas','VFX: fogo, vapor, rastros','Fogo, fumaça, poeira, magia, jato e rastro de asa.','Muitas transparências grandes na frente da câmera.',2,'Ação, voo, magia, horda'],
['bloom','f','Brilho que vaza','emissive bloom','Néon, fogo, lâmpada, magia, sol.','Em tudo: a imagem fica lavada. Reflexos fortes também podem ganhar halo.',2,`Ficção, terror, ação. ${a('gta3','GTA V')}`],
['aces','f','Tratamento de cor','ACES tone mapping','Cena com sol e sombra juntos, fogo, noite com lâmpadas.','Desenho com cores exatas ou interface: ele muda as cores.',1,'Todo jogo com luz realista'],
['aa','f','Bordas limpas','anti-aliasing, MSAA, TAA','Fios, grades, telhas e folhas que tremem ao andar.','TAA pode borrar movimento rápido. No celular, MSAA costuma ser boa troca.',1,`Todo jogo 3D. TAA: ${a('doom','DOOM (2016)')}`],
['quaternion','f','Giro sem travar','quaternion rotation','Avião, nave, câmera livre, ossos de personagem.','Porta ou roda que só gira em um eixo: um ângulo basta.',0,'Voo, espaço, animação'],
...novas];
export const CATEGORIAS={m:'Mundo',p:'Desempenho',s:'Superfície',l:'Luz',a:'Água e ar',f:'Acabamento'};
export const PESOS=[['Alivia','g'],['Leve','g'],['Médio','y'],['Pesado','r']];
export const ids={};TECNICAS.forEach(d=>ids[d[0]]=d);
export const SITUACOES=[
['Tudo parece plástico','pbr normal ibl','Bloom e neblina por cima: só escondem.'],
['Os objetos parecem flutuar','sombra ao','Escurecer a cena inteira.'],
['O muro ou o chão se repete','decal splat','Aumentar só a resolução da textura.'],
['O mundo parece pequeno','rayleigh erosao clipmap','Desenhar tudo com detalhe até o fim.'],
['Cidade pesada demais','instancia culling lod','Diminuir a textura sem medir antes.'],
['Janelas mortas','interior','Modelar centenas de quartos.'],
['Floresta ou capim travando','instancia lod impostor','Capim denso até o horizonte.'],
['Noite de terror','neblina bloom ao','Usar o escuro para esconder material fraco.'],
['Água sem graça','reflexo causticas ibl','Reflexo plano no celular sem medir.'],
['Personagem some no fundo','fresnel toon','Aumentar o brilho de tudo.'],
['Quarto escuro e sem vida','gi ibl','Encher de lâmpadas com sombra.'],
['A imagem treme ao andar','aa lod','Desfoque de movimento.'],
['Grama parece um tapete','raiz variacao vento','Mover todos os tufos de uma vez.'],
['Fundo disputa atenção','foco bruma','Borrar tudo, inclusive o assunto.'],
['O rio parece parado','fluxo reflexo','Mover só a imagem refletida.'],
['Fogo e magia fracos','particulas bloom aces','Uma chapa laranja maior.']];
export const GENEROS=[
['Terror na rua','neblina ao pbr decal gi','parallax'],
['Mundo aberto','lod clipmap culling instancia rayleigh','impostor'],
['Cidade','culling instancia interior decal','lod'],
['Horda e batalha','instancia lod fresnel particulas','toon'],
['Corrida','pbr ibl lod sombra','reflexo'],
['Voo','clipmap rayleigh quaternion particulas','impostor'],
['Construção e estratégia','wfc instancia ao','toon'],
['Pesca e navegação','carpas refracao causticas','fluxo bioluz'],
['Casa e arquitetura','gi pbr normal ibl','reflexo']];
export const EXTRAS=[
['Juntar desenhos (batching)','Muitas peças diferentes com o mesmo material. Reduz os pedidos à placa de vídeo.',a('bat','three.js')],
['Texturas comprimidas (KTX2)','Site e celular com muitas texturas. Usa de 4 a 8 vezes menos memória de vídeo.',a('ktx','Don McCurdy')],
['Evitar pintar o mesmo pixel várias vezes','Fumaça, folhas e vidro no celular. É uma das causas mais comuns de lentidão.',a('arm','Arm')],
['Nanite e sombras virtuais','Unreal no computador, com modelos muito detalhados. As sombras virtuais são pensadas para uso com Nanite.',a('vsm','Epic')],
['Lumen (luz que rebate ao vivo)','Unreal no computador, com sol ou lâmpadas que mudam. A documentação diz que não funciona no iPhone.',a('lum','Epic')],
['Nuvens com volume','Céu que é parte do jogo. Em Horizon Zero Dawn custavam menos de 2 ms no PS4, depois de muita otimização.',a('nub','Guerrilla')]];
