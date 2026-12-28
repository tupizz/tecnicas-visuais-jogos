import { l } from '../textos.js';

// Uma entrada por capítulo. O último campo é a pergunta de projeto do guia.
export const livros=[
  {
    id:'sellers',resumo:l('Follow one choice to see how rules work together. Sellers connects the parts of a game to the experience of playing it and the work of building it together.',
      'Acompanhe uma escolha para entender como as regras se combinam. Sellers liga as peças do jogo à experiência de quem joga e ao trabalho da equipe que o cria.'),autor:'Michael Sellers',nome:'Advanced Game Design: A Systems Approach',
    edicao:l('Addison-Wesley, first edition','Addison-Wesley, primeira edição'),
    ficha:'https://www.pearson.com/en-us/subject-catalog/p/advanced-game-design-a-systems-approach/P200000009594',
    capitulos:[
      ['Foundations of Systems','limiar',l('Can a single extra unit change the entire run?','Uma unidade a mais muda a partida inteira?')],
      ['Defining Systems','saldo',l('Where did the missing stock go?','Para onde foi o estoque que sumiu?')],
      ['Foundations of Games and Game Design','previsao',l('Can the player predict what a press will do?','Dá para prever o efeito do comando?')],
      ['Interactivity and Fun','pausa',l('Is steering crowding out the purchase decision?','Fazer a curva atrapalha a escolha da compra?')],
      ['Working as a Systemic Game Designer','diagnostico',l('Should we tune the car or change the goal?','Vale ajustar o carro ou mudar o objetivo?')],
      ['Designing the Whole Experience','alcance',l('Which actions fit under one thumb?','Que ações cabem sob um polegar?')],
      ['Creating Game Loops','ciclos',l('Which purchase pays for the next one?','Que compra ajuda a pagar a próxima?')],
      ['Defining Game Parts','fila',l('Can one command fire twice?','Um comando pode disparar duas vezes?')],
      ['Game Balance Methods','serie',l('How often will a losing streak happen?','Qual a chance de passar várias rodadas sem ganhar?')],
      ['Game Balance Practice','preco',l('When does an upgrade pay for itself?','Quando a melhoria se paga?')],
      ['Working as a Team','contrato',l('Who checks the collision against the cue?','Quem confere se o sinal acompanha a colisão?')],
      ['Making Your Game Real','tentativa',l('What would make us drop this prototype?','O que nos faria abandonar este protótipo?')]
    ]
  },
  {
    id:'swink',resumo:l('Why is a turn satisfying in one game and awkward in another? Swink follows the movement from your hand to the screen and back to your next correction.',
      'Por que fazer uma curva dá gosto em um jogo e é tão difícil em outro? Swink acompanha o movimento desde o gesto da mão até a resposta na tela e a próxima correção.'),autor:'Steve Swink',nome:"Game Feel: A Game Designer’s Guide to Virtual Sensation",
    edicao:l('CRC Press, first edition, 2008','CRC Press, primeira edição, 2008'),
    ficha:'https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282',
    indice:'https://books.google.com/books/about/Game_Feel.html?id=3oFjDwAAQBAJ',
    capitulos:[
      ['Defining Game Feel','alcance',l('Is steering worth repeating on an empty track?','Dá vontade de dirigir de novo com a pista vazia?')],
      ['Game Feel and Human Perception','passo',l('Was the frame late or the correction late?','O atraso veio do quadro ou da correção?')],
      ['The Game Feel Model of Interactivity','previsao',l('Where did the action disappear?','Em que ponto a ação se perdeu?')],
      ['Mechanics of Game Feel','fila',l('During which phase can a press be cancelled?','Em que fase ainda dá para cancelar?')],
      ['Beyond Intuition: Metrics for Game Feel','diagnostico',l('What can we measure when steering feels heavy?','O que medir quando a direção parece pesada?')],
      ['Input Metrics','eixo',l('How much of a small gesture survives the dead zone?','Quanto do gesto pequeno passa pela zona morta?')],
      ['Response Metrics','freio',l('What changes when the player lets go?','O que muda na hora de soltar?')],
      ['Context Metrics','margem',l('How much room does the turn leave?','Quanto espaço sobra na curva?')],
      ['Polish Metrics','contato',l('Did the cue match the contact?','O sinal veio junto com o contato?')],
      ['Metaphor Metrics','peso',l('Can a finish make the same body feel heavier?','O acabamento faz o mesmo corpo parecer mais pesado?')],
      ['Rules Metrics','risco',l('Will a penalty change the route?','Uma penalidade muda o caminho?')],
      ['Asteroids','vetor',l('Which way is the body actually moving?','Para onde o corpo se move de fato?')],
      ['Super Mario Brothers','salto',l('How does a short press affect the landing?','Como o toque curto afeta o pouso?')],
      ['Bionic Commando','destino',l('Can you see the exit before committing?','Dá para ver a saída antes de se comprometer?')],
      ['Super Mario 64','piso',l('Does a ground marker improve depth judgment?','Uma marca no chão ajuda a perceber a profundidade?')],
      ['Raptor Safari','terreno',l('Will the same turn work on loose ground?','A mesma curva funciona em terreno solto?')],
      ['Principles of Game Feel','contato',l('Do beginners and experts read the same cue?','Iniciantes e veteranos entendem o mesmo sinal?')],
      ['Games I Want to Make','alvo',l('Can tuning the brake become the challenge?','Regular o freio pode virar o desafio?')],
      ['The Future of Game Feel','gesto',l('Is a finer gesture worth the effort?','Um gesto mais preciso compensa o esforço?')]
    ]
  }
];
export const capitulos=livros.flatMap(livro=>livro.capitulos.map(([nome,alvo,pergunta],i)=>({
  livro,numero:i+1,id:livro.id+'-'+(i+1),nome,alvo,pergunta
})));

// A fonte sustenta a frase ao lado dela. Os procedimentos são nossos.
export const fontes={
  entrada:['Xbox · XAG 107','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107',
    l('Microsoft recommends alternatives for actions that require holding, repeated presses or simultaneous inputs.','A Microsoft recomenda alternativas para ações que exigem manter, repetir ou combinar comandos simultâneos.')],
  canais:['Xbox · XAG 103','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103',
    l('Microsoft recommends conveying key information through more than one sense.','A Microsoft recomenda comunicar informações importantes por mais de um sentido.')],
  fiedler:['Glenn Fiedler','https://gafferongames.com/post/fix_your_timestep/',
    l('A fixed step can consume an accumulator. Catching up can itself overload a frame.','O passo fixo pode consumir o tempo acumulado. Recuperar o atraso pode sobrecarregar o quadro.')],
  interpolacao:['Godot','https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html',
    l('Drawing between the previous and current states presents a world one tick in the past.','Desenhar entre o estado anterior e o atual mostra o mundo de um passo atrás.')],
  eixo:['Godot','https://docs.godotengine.org/en/stable/tutorials/inputs/controllers_gamepads_joysticks.html',
    l('The controller guide explains drift and the circular dead zone in get_vector.','A documentação explica a deriva do controle e a zona morta circular de get_vector.')],
  celeste:['Maddy Thorson · Celeste','https://maddythorson.medium.com/celeste-forgiveness-31e4a40399f1',
    l('In Celeste a jump can still start just after leaving a ledge. Pressing and holding just before landing can trigger it on landing.','Em Celeste ainda dá para saltar logo depois de sair da borda. Apertar um pouco antes de pousar e manter o botão pode disparar o salto no pouso.')],
  xbox:['Xbox · XAG 117','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117',
    l('Microsoft recommends avoiding camera shake or letting players disable it.','A Microsoft recomenda evitar o tremor de câmera ou permitir que o jogador o desative.')],
  fluxo:['Machinations','https://machinations.io/docs/framework-basics',
    l('The diagram notation distinguishes sources, pools, sinks and resource connections.','A notação dos diagramas distingue fontes, reservatórios, sumidouros e conexões de recursos.')],
  economia:['Daryna Yemeliantseva · GDC 2019','https://www.gdcvault.com/play/1026465/Macroeconomics-of-a-Game',
    l('The session frames inflation as a game economy problem. Our workshop has no market or price level.','A palestra trata da inflação em economias de jogos. A oficina deste guia não tem mercado nem nível de preços.')],
  vantagem:['Ian Schreiber','https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/',
    l('Schreiber explains how a counter can keep a single strategy from dominating. Our examples describe who wins each matchup to avoid conflicting labels.','Schreiber explica como uma resposta pode impedir o domínio de uma estratégia. Como os nomes variam entre autores, nossos exemplos dizem quem vence cada confronto.')],
  pesquisa:['Ian Livingston · Ubisoft, GDC 2014','https://gdcvault.com/play/1020363/Where-are-the-Sharks-User',
    l('Livingston describes fitting player research into the Far Cry 3 production schedule.','Livingston relata como a equipe encaixou a pesquisa com jogadores no cronograma de Far Cry 3.')]
};
