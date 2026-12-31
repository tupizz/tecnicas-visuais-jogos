// Guide /personagem-3d: how we make an animated 3D character, with the caravan guard as the example.
// The same data feeds the page in both languages and the Markdown twin. Inline marks: `code`, **strong**, [text](address).
import { cabecalho, voltar } from './guia.js';
import { marca } from './navegacao.js';
import { l, lang } from './textos.js';
import { SKILLS_PROPRIAS, comandoInstalar } from './skills-proprias.js';

const URL_BASE = 'https://tecnicas-visuais-jogos.vercel.app';
const SKILL = SKILLS_PROPRIAS[0];
const PACOTE = 'https://fluidanimation.dev';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replaceAll('"', '&quot;');
const fmt = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, texto, url) => `<a href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}${/\.(md|mjs|json|glb)$/.test(url) ? ' data-raw' : ''}>${texto}</a>`);

const TITULO = l('Make an animated 3D game character', 'Crie um personagem 3D animado para o seu jogo');
const RESUMO = l(
  'A free skill and a step-by-step guide to go from one sentence to an animated character, with the prompts, the cost and the mistakes of a real one.',
  'Uma skill gratuita e um passo a passo para ir de uma frase a um personagem animado, com os prompts, o custo e os erros de um caso real.');

// [clip, frames, frame that tells the most, name, what he does with the shield]
const CLIPES = [
  ['idle', 96, 48, l('Rest', 'Repouso'), l('He breathes and runs his eyes down the rim, looking for a scratch. The shield does not move.', 'Ele respira e percorre a borda com os olhos, procurando um risco. O escudo não se mexe.')],
  ['idle_b', 110, 46, l('Inspect', 'Inspeção'), l('A speck of dirt! He breathes on it and holds the shield up to the light.', 'Uma sujeira! Ele sopra e levanta o escudo contra a luz.')],
  ['run', 18, 4, l('Run', 'Corrida'), l('The club swings freely. The shield travels like a full tray.', 'O porrete balança à vontade. O escudo viaja como uma bandeja cheia.')],
  ['attack', 32, 12, l('Attack', 'Ataque'), l('The club comes down and the shield goes as far away as his arm allows. Then he looks at it.', 'O porrete desce e o escudo vai para o mais longe que o braço alcança. Em seguida, ele confere a borda.')],
  ['attack_b', 32, 12, l('Side attack', 'Ataque lateral'), l('A blow from the side, with the shield safe behind his back.', 'Um golpe de lado, com o escudo a salvo atrás do corpo.')],
  ['ability', 52, 28, l('Special', 'Especial'), l('He puts his own body between the blow and the shield, then answers with his helmet.', 'Ele põe o próprio corpo entre o golpe e o escudo e responde com uma cabeçada.')],
  ['hit', 12, 2, l('Hit', 'Golpe recebido'), l('He offers the metal shoulder and pulls the shield out of reach.', 'Ele oferece a ombreira e tira o escudo do alcance.')],
  ['stunned', 48, 20, l('Stunned', 'Atordoado'), l('His whole body sways. The shield stays where it is.', 'O corpo todo balança. O escudo fica parado no ar.')],
  ['spawn', 34, 9, l('Arrival', 'Chegada'), l('He jumps off the cart with the shield overhead and checks it before he looks around.', 'Ele salta da carroça com o escudo no alto e o confere antes de olhar em volta.')],
  ['death', 60, 40, l('Death', 'Morte'), l('He falls on his back holding the shield up. One last look: not a scratch.', 'Ele cai de costas com o escudo erguido. Uma última olhada: nenhum risco.')],
  ['victory', 80, 14, l('Victory', 'Vitória'), l('The club goes up and stops halfway, too close to the shield. He hugs the shield instead.', 'O porrete sobe e para no meio, perto demais do escudo. Ele prefere abraçar o escudo.')],
];

const NUMEROS = [
  ['US$ 1.20', l('in pictures and sculpture', 'em imagens e escultura')],
  [l('9,322', '9.322'), l('triangles', 'triângulos')],
  ['31', l('bones', 'ossos')],
  ['11', l('animations', 'animações')],
  ['723 kB', l('file for the web', 'arquivo para a web')],
].map(([v, n]) => [lang === 'pt-BR' ? v.replace('1.20', '1,20') : v, n]);

const FAZ = l([
  '**Turns your sentence into a brief.** Who the character is, its outline, what each hand carries and the one rule that every animation must show.',
  '**Writes the prompts** for concept, correction, views, weapons and texture, and shows them before spending.',
  '**Watches the money.** It writes down each order, adds up and stops at the ceiling you set.',
  '**Compares the views** before the sculpture, which is the expensive order.',
  '**Guides the construction:** light mesh, weapons, skeleton, weights and animations.',
  '**Measures the file** with a small program that comes with the skill. It finds loops that jump, feet under the floor and stretched skin, and names the bones that cause it.',
  '**Exports and checks** the character on a real page, on a computer and on a phone.',
], [
  '**Transforma a sua frase em um resumo do personagem.** Quem ele é, qual é o contorno, o que leva em cada mão e a regra que toda animação deve mostrar.',
  '**Escreve os prompts** de conceito, correção, vistas, armas e textura, e mostra tudo antes de gastar.',
  '**Cuida do dinheiro.** Anota cada pedido, soma e para no teto que você definiu.',
  '**Compara as vistas** antes da escultura, que é o pedido caro.',
  '**Orienta a construção:** malha leve, armas, esqueleto, pesos e animações.',
  '**Mede o arquivo** com um pequeno programa que vem na skill. Ele acha animações que pulam ao repetir, pés abaixo do chão e pele esticada, e diz quais ossos causam isso.',
  '**Exporta e confere** o personagem em uma página de verdade, no computador e no celular.',
]);

const CUSTOS = l([
  ['An agent that reads files and runs commands', 'Claude Code, Codex, Cursor or similar', 'Your own plan'],
  ['A picture service', 'Concept, views, weapons and texture', 'US$ 0.55 for the 11 pictures of the guard'],
  ['A picture-to-3D service', 'The sculpture', 'US$ 0.65 for one sculpture'],
  ['Blender, or another 3D program', 'Mesh, skeleton and animations', 'Free'],
  ['Node 18 or newer', 'The program that measures the file', 'Free'],
  ['3D Character Fluid Animation, optional', 'Automates much of the construction', 'Sold separately. US$ 39 when we looked, on 31 December 2026'],
], [
  ['Um agente que lê arquivos e roda comandos', 'Claude Code, Codex, Cursor ou parecido', 'O seu próprio plano'],
  ['Um serviço de imagens', 'Conceito, vistas, armas e textura', 'US$ 0,55 pelas 11 imagens do guarda'],
  ['Um serviço que transforma imagem em 3D', 'A escultura', 'US$ 0,65 por uma escultura'],
  ['Blender ou outro programa 3D', 'Malha, esqueleto e animações', 'Gratuito'],
  ['Node 18 ou mais novo', 'O programa que mede o arquivo', 'Gratuito'],
  ['3D Character Fluid Animation, opcional', 'Automatiza boa parte da construção', 'Vendido à parte. US$ 39 quando olhamos, em 31 de dezembro de 2026'],
]);

const PEDIDOS = l([
  ['Start from one sentence', 'Use the animated-3d-character skill. I want a lighthouse keeper on two legs who is afraid of the dark and never lets go of the lantern. The game is seen from above, on a phone, in three.js. Spend at most US$ 3. Show me the brief and the prompts before you order anything.'],
  ['Plan without spending', 'Use the animated-3d-character skill with a ceiling of zero. Write the brief, the acting rule, what each animation shows and all the prompts. Do not order pictures or models.'],
  ['Animate a model you already have', 'Use the animated-3d-character skill. The sculpture is in model/raw.glb, so start at step 7. Make rest, run and one attack, and stop so I can look at them.'],
  ['Fix a tear', 'Use the animated-3d-character skill. In hero.glb the scarf tears when the head turns during the attack. Measure the file, tell me which bones hold the stretched skin and fix the cause.'],
], [
  ['Começar de uma frase', 'Use a skill animated-3d-character. Quero um faroleiro de duas pernas que tem medo do escuro e nunca larga a lanterna. O jogo é visto de cima, no celular, em three.js. Gaste no máximo US$ 3. Mostre o resumo e os prompts antes de pedir qualquer imagem.'],
  ['Planejar sem gastar', 'Use a skill animated-3d-character com teto zero. Escreva o resumo do personagem, a regra de atuação, o que cada animação mostra e todos os prompts. Não peça imagens nem modelos.'],
  ['Animar um modelo que você já tem', 'Use a skill animated-3d-character. A escultura está em model/raw.glb, então comece no passo 7. Faça repouso, corrida e um ataque, e pare para eu ver.'],
  ['Corrigir um rasgo', 'Use a skill animated-3d-character. Em hero.glb, o cachecol rasga quando a cabeça vira durante o ataque. Meça o arquivo, diga quais ossos seguram a pele esticada e corrija a causa.'],
]);

const foto = (arq, w, h, alt, rotulo) => ({ arq, w, h, alt, rotulo });
// [title, what to do, when to go on, what happened with the guard, pictures]
const PASSOS = [
  [l('Find the rule of the character', 'Descubra a regra do personagem'),
    l('Write who it is in two sentences and what it fears or protects. Turn that into one rule of acting. Add the outline in one line, what each hand carries and what must never appear.', 'Escreva em duas frases quem ele é e o que teme ou protege. Transforme isso em uma regra de atuação. Acrescente o contorno em uma linha, o que leva em cada mão e o que nunca pode aparecer.'),
    l('you can say what each animation does with the rule.', 'você consegue dizer o que cada animação faz com a regra.'),
    l('the shield always leaves the danger first, and afterwards he checks the rim.', 'o escudo sempre sai do perigo primeiro, e depois ele confere a borda.')],
  [l('Write the prompts before ordering', 'Escreva os prompts antes de pedir'),
    l('A prompt is the written request for a picture. Describe the outline first, then the parts, then the pose and the camera. Read it with the person who decides. Changing a word here costs nothing.', 'O prompt é o pedido escrito da imagem. Descreva primeiro o contorno, depois as peças, a pose e a câmera. Leia com quem decide. Trocar uma palavra aqui não custa nada.'),
    l('the owner has approved the character and the prompts.', 'quem decide aprovou o personagem e os prompts.'),
    l('concept and prompts were shown before the first cent was spent.', 'o conceito e os prompts foram mostrados antes do primeiro centavo.')],
  [l('Set the ceiling', 'Defina o teto de gasto'),
    l('Choose the most you accept to spend. Write each order down before making it, with its highest price. If the sum would pass the ceiling, the agent stops and asks.', 'Escolha o máximo que aceita gastar. Anote cada pedido antes de fazê-lo, com o maior preço possível. Se a soma for passar do teto, o agente para e pergunta.'),
    l('the ceiling is written in the project.', 'o teto está escrito no projeto.'),
    l('the ceiling was US$ 5 and the job closed at US$ 1.20.', 'o teto era US$ 5 e o trabalho fechou em US$ 1,20.')],
  [l('Draw the concept and correct it', 'Desenhe o conceito e corrija'),
    l('Order two pictures: one at rest and one in the main action. Pick the better one. Ask for the few changes it needs and say that everything else stays the same.', 'Peça duas imagens: uma em repouso e outra na ação principal. Escolha a melhor. Peça as poucas mudanças que faltam e diga que todo o resto fica igual.'),
    l('the picture agrees with the rule and with the brief.', 'a imagem concorda com a regra e com o resumo.'),
    l('the first shield had chips on the rim, which a guard like him would never allow. The metal shoulder plate was missing too. One correction fixed both.', 'o primeiro escudo tinha lascas na borda, o que esse guarda jamais permitiria. Também faltava a ombreira de metal. Uma correção resolveu os dois.'),
    [foto('conceito-antes', 900, 1200, l('First concept: the shield rim is chipped and both shoulders are cloth', 'Primeiro conceito: a borda do escudo tem lascas e os dois ombros são de pano'), l('First', 'Primeiro')),
      foto('conceito-depois', 900, 1200, l('Corrected concept: smooth shield rim and a bronze plate on his right shoulder', 'Conceito corrigido: borda lisa e ombreira de bronze no ombro direito dele'), l('Corrected', 'Corrigido'))]],
  [l('Draw the four sides', 'Desenhe os quatro lados'),
    l('Order front, right, back and left in the same pose: arms away from the body, legs apart, hands empty. Put them side by side over horizontal lines and compare heights, parts and hands.', 'Peça frente, direita, costas e esquerda na mesma pose: braços longe do corpo, pernas afastadas e mãos vazias. Ponha lado a lado sobre linhas horizontais e compare alturas, peças e mãos.'),
    l('every part appears at the same height in every view where it should be seen.', 'cada peça aparece na mesma altura em todas as vistas em que deveria ser vista.'),
    l('a pack showed up only in the front view. It was erased before the sculpture.', 'um pacote só aparecia na vista da frente. Ele foi apagado antes da escultura.'),
    [foto('vistas', 1242, 500, l('Front, right, back and left of the guard over the same horizontal lines', 'Frente, direita, costas e esquerda do guarda sobre as mesmas linhas horizontais'))]],
  [l('Order the sculpture', 'Peça a escultura'),
    l('A picture-to-3D service turns the views into a detailed model. It is the most expensive order, so it happens once and only after the views agree. Look at the result from all sides and keep the original.', 'Um serviço transforma as vistas em um modelo 3D detalhado. É o pedido mais caro, por isso acontece uma vez, só depois de as vistas concordarem. Olhe o resultado por todos os lados e guarde o original.'),
    l('the back and the hands are as good as the front.', 'as costas e as mãos estão tão boas quanto a frente.'),
    l('one order, accepted the first time.', 'um pedido, aceito de primeira.'),
    [foto('escultura', 1280, 640, l('The sculpture seen from the front and from behind, with empty hands', 'A escultura vista de frente e de costas, com as mãos vazias'))]],
  [l('Make a light copy', 'Faça uma cópia leve'),
    l('The surface of a 3D model is made of triangles, and a sculpture has far too many for a game. Build a simpler surface, keep more triangles in the head, hands and joints, and copy the colours onto it.', 'A superfície de um modelo 3D é feita de triângulos, e uma escultura tem triângulos demais para um jogo. Monte uma superfície mais simples, deixe mais triângulos na cabeça, nas mãos e nas juntas e copie as cores para ela.'),
    l('you cannot tell the copy from the sculpture at the size of the game.', 'no tamanho do jogo, você não distingue a cópia da escultura.'),
    l('9,322 triangles, under the limit of 10,000. The texture was repainted once.', '9.322 triângulos, abaixo do limite de 10 mil. A textura foi repintada uma vez.'),
    [foto('malha', 800, 800, l('The guard drawn only with the lines of his triangles', 'O guarda desenhado só com as linhas dos seus triângulos'))]],
  [l('Build what it carries', 'Construa o que ele carrega'),
    l('Weapons and shields come out cleaner when they are built from simple shapes instead of sculpted. They also stay sharp from close by and can turn in the hand.', 'Armas e escudos ficam mais limpos quando são montados com formas simples, em vez de esculpidos. Também continuam nítidos de perto e podem girar na mão.'),
    l('the outline is smooth and each object follows one bone.', 'o contorno está liso e cada objeto segue um só osso.'),
    l('club and shield were built by code. The shield needed a rim with 36 sides to stop looking like a polygon.', 'porrete e escudo foram construídos por código. O escudo precisou de um aro de 36 lados para deixar de parecer um polígono.'),
    [foto('escudo', 1000, 563, l('Three drawings of the shield: front, side and back', 'O escudo de frente, de lado e por trás')), foto('porrete', 1000, 563, l('The club with the hub of a cart wheel, from three sides', 'O porrete com cubo de roda de carroça, de três lados'))]],
  [l('Put in the skeleton', 'Coloque o esqueleto'),
    l('Animations move bones, and the bones pull the skin. A **weight** says how much each point of the skin follows each bone. Metal follows one bone, cloth follows the body under it, and only the joints mix two.', 'As animações movem ossos, e os ossos puxam a pele. O **peso** diz quanto cada ponto da pele segue cada osso. Metal segue um osso só, pano segue o corpo que está embaixo, e só as juntas misturam dois.'),
    l('head, arms and legs reach their limits without tearing the skin.', 'cabeça, braços e pernas chegam ao limite sem rasgar a pele.'),
    l('31 bones, placed by measuring the sculpture. Most of the defects below started here.', '31 ossos, colocados com medidas tiradas da escultura. A maioria dos defeitos abaixo nasceu aqui.'),
    [foto('ossos', 800, 800, l('The guard half transparent, with his bones drawn in blue inside', 'O guarda meio transparente, com os ossos desenhados em azul por dentro'))]],
  [l('Animate with the rule', 'Anime com a regra'),
    l('Start with rest, run and one attack. A good blow has a pause that warns, a fast fall, a frame of contact and a slow return. Show these three before making the others.', 'Comece por repouso, corrida e um ataque. Um bom golpe tem uma pausa que avisa, uma queda rápida, um quadro de contato e uma volta lenta. Mostre essas três antes de fazer as outras.'),
    l('someone recognises the character without sound and without a name.', 'alguém reconhece o personagem sem som e sem nome.'),
    l('in the attack the club waits at frame 8, lands at 12, and at 19 he is already looking at the shield.', 'no ataque, o porrete espera no quadro 8, bate no 12 e no 19 ele já está olhando para o escudo.'),
    [foto('ataque', 1700, 414, l('Five frames of the attack: wind-up, pause, fall, contact and the look at the shield', 'Cinco quadros do ataque: preparo, pausa, queda, contato e a olhada no escudo'))]],
  [l('Measure, look, correct', 'Meça, olhe, corrija'),
    l('Run the measuring program and open the worst frames from close by. Find the cause, change one thing and measure again. With several suspects, test each one in its own copy and compare.', 'Rode o programa que mede e abra os piores quadros bem de perto. Ache a causa, mude uma coisa e meça de novo. Se houver vários suspeitos, teste cada um em uma cópia e compare.'),
    l('the numbers are within the limits **and** the animation looks right.', 'os números estão nos limites **e** a animação parece certa.'),
    l('the three loops close without a jump. The neck still stretches when seen from very close.', 'as três repetições fecham sem salto. O pescoço ainda estica quando visto bem de perto.')],
  [l('Export and open it in the browser', 'Exporte e abra no navegador'),
    l('Save a plain file for Blender and game engines and a compressed one for the web. Open the web file on a page, play everything, read the console and try a phone.', 'Salve um arquivo simples para o Blender e os motores de jogo e outro comprimido para a web. Abra o da web em uma página, toque tudo, leia o console e teste no celular.'),
    l('the page opens the final file without errors.', 'a página abre o arquivo final sem erros.'),
    l('3.42 MB in the plain file and 723 kB in the compressed one. It is the file running at the top of this page.', '3,42 MB no arquivo simples e 723 kB no comprimido. É ele que roda no alto desta página.')],
];

const MENTALIDADE = l([
  ['Personality before polygons', 'Each animation answers a question: what does this person fear and protect? The guard was remembered for the shield before he had a single triangle.'],
  ['Spend last, and in order', 'A mistake on paper is free. In a picture it costs cents. In the sculpture it costs more, and in the skeleton it costs your day.'],
  ['The number shows where, the eye decides', 'A clip with good measures and an ugly picture still has a defect. The opposite happens too: a stretch that nobody can see from the camera of the game.'],
  ['Look for the cause', 'The tear showed at the shoulder plate, so we changed the plate and nothing improved. The scarf was following the head. We only saw it by asking which bones held the stretched points.'],
  ['Test ideas in separate copies', 'Three copies with one change each, side by side, teach more than three attempts in a row on the same file.'],
], [
  ['Personalidade antes de polígonos', 'Cada animação responde a uma pergunta: o que esta pessoa teme e protege? O guarda já era lembrado pelo escudo antes de ter um triângulo.'],
  ['Gaste por último e em ordem', 'Errar no papel é de graça. Na imagem, custa centavos. Na escultura custa mais, e no esqueleto custa o seu dia.'],
  ['O número mostra onde, o olho decide', 'Uma animação com boas medidas e imagem feia ainda tem defeito. O contrário também acontece: um esticão que ninguém vê da câmera do jogo.'],
  ['Procure a causa', 'O rasgo aparecia na ombreira, então mexemos na ombreira e nada melhorou. Era o cachecol que seguia a cabeça. Só vimos isso ao perguntar quais ossos seguravam os pontos esticados.'],
  ['Teste ideias em cópias separadas', 'Três cópias com uma mudança em cada, lado a lado, ensinam mais do que três tentativas seguidas no mesmo arquivo.'],
]);

const DEFEITOS = l([
  ['Dark tear between shoulder plate and neck when the helmet turns', 'Scarf and plate had up to 80% of their weight on the head bone', 'Scarf and shoulders now follow the chest. Only the helmet turns'],
  ['Tip of the helmet stuck to the scarf', 'The two were separated by height alone, and the helmet hangs lower in front', 'Separate them by shape and colour too'],
  ['A long triangle in the scarf', 'One point served both helmet and scarf', 'Half of the weight to each. The error fell by half and still shows from close by'],
  ['Dented shoulder plate', 'Its dark grooves were taken for leather because of the colour', 'Each point asks its neighbours before it decides'],
  ['Wrist bent too far', 'The club was posed without thinking of the forearm', 'Club and elbow adjusted together, with a small table of values'],
  ['Shield arm tearing the shoulder', 'The shield went too far back', 'A shorter reach. His fear is still easy to read'],
  ['Shield with corners', 'Too few sides', 'A rim with 36 sides'],
  ['Shield passing through the hand in the fall', 'The body lay down and the shield did not follow', 'The shield rests further forward'],
], [
  ['Rasgo escuro entre a ombreira e o pescoço quando o elmo vira', 'O cachecol e a ombreira tinham até 80% do peso no osso da cabeça', 'Cachecol e ombros agora seguem o peito. Só o elmo vira'],
  ['Ponta do elmo presa no cachecol', 'Os dois foram separados só pela altura, e o elmo desce mais na frente', 'Separar também por forma e cor'],
  ['Um triângulo comprido no cachecol', 'Um mesmo ponto servia ao elmo e ao cachecol', 'Metade do peso para cada um. O erro caiu pela metade e ainda aparece bem de perto'],
  ['Ombreira amassada', 'Os sulcos escuros foram tomados por couro por causa da cor', 'Cada ponto consulta os vizinhos antes de decidir'],
  ['Pulso dobrado demais', 'O porrete foi posicionado sem pensar no antebraço', 'Porrete e cotovelo ajustados juntos, com uma pequena tabela de valores'],
  ['Braço do escudo rasgando o ombro', 'O escudo ia longe demais para trás', 'Menos recuo. O medo dele continua fácil de ler'],
  ['Escudo com quinas', 'Poucos lados', 'Um aro com 36 lados'],
  ['Escudo atravessando a mão na queda', 'O corpo deitava e o escudo não acompanhava', 'O escudo repousa mais à frente'],
]);

const PACOTE_TXT = l([
  `The guard was built with [3D Character Fluid Animation](${PACOTE}), a commercial skill by another author. It automates much of the work from the pictures to the final file.`,
  '**It is separate, it is not included here and you do not need it to use our skill.** This library has no affiliation with it. You can only get it from its author, at [fluidanimation.dev](https://fluidanimation.dev).',
  'If you have it installed, our skill hands the orders and the construction over to it, and keeps the character rule, the approvals and the final check. If you do not, the agent works with Blender and general tools. That takes more work and depends more on the agent.',
], [
  `O guarda foi construído com o [3D Character Fluid Animation](${PACOTE}), uma skill comercial de outro autor. Ela automatiza boa parte do trabalho, das imagens ao arquivo final.`,
  '**Ela é separada, não está incluída aqui e você não precisa dela para usar a nossa.** Esta biblioteca não tem ligação com ela. Só dá para obtê-la com o autor, em [fluidanimation.dev](https://fluidanimation.dev).',
  'Se ela estiver instalada, a nossa skill entrega a ela os pedidos e a construção e cuida da regra do personagem, das aprovações e da conferência final. Se não estiver, o agente trabalha com o Blender e ferramentas comuns. Dá mais trabalho e depende mais do agente.',
]);

const LIMITES = l([
  'We have made one character this way. We have not yet built a second one with this skill and only general tools, so expect to correct the course.',
  'The guard is not perfect. Come close to his neck in the attack and you will see the scarf stretch. In one frame of the side attack the forearm turns 60 degrees, right at the limit.',
  'He has no visual effects, no sound and no face that moves.',
  'The cost covers pictures and sculpture on 31 December 2026. It leaves out the agent, the optional pack and your time, which we did not record.',
  'The steps are for characters with two legs. The idea serves animals too, but skeleton and movement change a lot.',
  'Before publishing a game, read the terms of the services you used and check that the character does not resemble one that already exists.',
], [
  'Fizemos um personagem assim. Ainda não construímos um segundo usando esta skill só com ferramentas comuns, então espere ter que corrigir o rumo.',
  'O guarda não é perfeito. Chegue perto do pescoço no ataque e você verá o cachecol esticar. Em um quadro do ataque lateral, o antebraço gira 60 graus, bem no limite.',
  'Ele não tem efeitos visuais, som nem rosto que se move.',
  'O custo cobre imagens e escultura em 31 de dezembro de 2026. Ficam de fora o agente, o pacote opcional e o seu tempo, que não registramos.',
  'Os passos são para personagens de duas pernas. A ideia serve para animais, mas o esqueleto e o movimento mudam bastante.',
  'Antes de publicar um jogo, leia os termos dos serviços que usou e confira se o personagem não se parece com outro que já existe.',
]);

const ROTULOS = {
  siga: l('Go on when', 'Siga quando'), guarda: l('With the guard', 'No guarda'),
  viu: l('What we saw', 'O que víamos'), causa: l('Why it happened', 'Por que acontecia'), cura: l('What solved it', 'O que resolveu'),
};

const imagem = f => `<figure><img src="/guarda/${f.arq}.webp" width="${f.w}" height="${f.h}" alt="${attr(f.alt)}" loading="lazy" decoding="async">${f.rotulo ? `<figcaption>${f.rotulo}</figcaption>` : ''}</figure>`;
const copiar = (texto, rotulo) => `<div class="cmd-wrap"><pre class="esquema" tabindex="0"><code>${esc(texto)}</code></pre><button type="button" class="cop" data-copiar="${attr(texto)}">${rotulo}</button><span class="mu status-cop" role="status"></span></div>`;

function palco() {
  return `<section id="guarda" aria-label="${l('The guard in 3D', 'O guarda em 3D')}">
    <div class="g3-cena">
      <img class="g3-foto" src="/guarda/guarda.webp" width="900" height="900" alt="${l('A caravan guard with a huge helmet looks at the rim of his turquoise shield', 'Um guarda de caravana com um elmo enorme olha a borda do escudo turquesa')}" fetchpriority="high">
      <canvas aria-label="${l('The guard in 3D. Drag or use the arrow keys to turn him.', 'O guarda em 3D. Arraste ou use as setas para girar.')}" role="img"></canvas>
      <button type="button" class="cop" data-abrir disabled>${l('Open in 3D · 0.9 MB', 'Abrir em 3D · 0,9 MB')}</button>
      <p class="g3-aviso" role="status"></p>
    </div>
    <div class="g3-painel">
      <p class="g3-legenda" data-legenda aria-live="polite">${CLIPES[0][4]}</p>
      <div class="g3-clipes" role="group" aria-label="${l('Animations', 'Animações')}">${CLIPES.map(([id, q, pose, nome, texto], i) =>
    `<button type="button" disabled data-clipe="${id}" data-quadros="${q}" data-pose="${pose}" data-texto="${attr(texto)}" aria-pressed="${!i}">${nome}</button>`).join('')}</div>
      <div class="g3-vistas" role="group" aria-label="${l('View', 'Ver')}">${[['pronto', l('Finished', 'Pronto')], ['malha', l('Mesh', 'Malha')], ['ossos', l('Bones', 'Ossos')]].map(([id, nome], i) =>
    `<button type="button" disabled data-vista="${id}" aria-pressed="${!i}">${nome}</button>`).join('')}</div>
      <div class="g3-tempo">
        <button type="button" disabled data-precisa3d data-tocar>${l('Play', 'Tocar')}</button>
        <input type="range" min="0" max="96" step="1" value="0" disabled data-precisa3d aria-label="${l('Frame', 'Quadro')}">
        <output>&nbsp;</output>
      </div>
      <div class="g3-extras">
        <button type="button" disabled data-precisa3d data-lento aria-pressed="false">${l('Slow motion', 'Câmera lenta')}</button>
        <button type="button" disabled data-precisa3d data-perto aria-pressed="false">${l('Close-up', 'De perto')}</button>
      </div>
      <noscript>${l('The 3D view needs JavaScript. The film further down does not.', 'O 3D precisa de JavaScript. O filme mais abaixo, não.')}</noscript>
    </div>
  </section>`;
}

export function paginaPersonagem(estilo) {
  const can = `${URL_BASE}/personagem-3d`;
  const instalar = comandoInstalar(SKILL, URL_BASE);
  const secoes = [
    ['skill', l('The skill', 'A skill')], ['custo', l('Needs and cost', 'Material e custo')], ['usar', l('Use it', 'Como usar')], ['passos', l('Step by step', 'Passo a passo')],
    ['mentalidade', l('Mindset', 'Mentalidade')], ['defeitos', l('Defects', 'Defeitos')], ['pacote', l('Paid pack', 'Pacote pago')], ['limites', l('Limits', 'Limites')],
  ];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${TITULO} · ${marca}</title>
<meta name="description" content="${attr(RESUMO)}"><link rel="canonical" href="${can}">
<link rel="alternate" type="text/markdown" href="${can}.md">
<meta property="og:title" content="${TITULO}"><meta property="og:description" content="${attr(RESUMO)}"><meta property="og:image" content="${URL_BASE}/guarda/og.jpg"><meta property="og:url" content="${can}"><meta property="og:type" content="article"><meta name="twitter:card" content="summary_large_image">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"><link rel="stylesheet" href="/personagem-3d.css"><script src="/tema.js"></script></head><body><main class="livros-hub personagem">
${cabecalho('/personagem-3d')}
<nav class="voltar">${voltar('/skills', l('All skills', 'Todas as skills'))}<a class="topo" href="/skills/${SKILL.name}">${l('Open the skill', 'Abrir a skill')} →</a></nav>
<h1>${TITULO}</h1>
<p class="p3-lead">${l('This guard has survived every road and fears one thing: a scratch on his shield. Choose an animation and see how he protects it.', 'Este guarda sobreviveu a todas as estradas e só teme uma coisa: um risco no escudo. Escolha uma animação e veja como ele o protege.')}</p>
${palco()}
<dl class="p3-numeros">${NUMEROS.map(([v, n]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>
<nav class="p3-indice" aria-label="${l('On this page', 'Nesta página')}">${secoes.map(([id, n]) => `<a class="chip" href="#${id}">${n}</a>`).join('')}</nav>

<section id="skill" class="p3-texto"><h2>${l('What the skill does', 'O que a skill faz')}</h2>
<p>${l('A skill is a folder of instructions that an AI agent reads before it works. Install this one, describe a character, and the agent follows the same order we used with the guard:', 'Uma skill é uma pasta de instruções que um agente de IA lê antes de trabalhar. Instale esta, descreva um personagem, e o agente segue a mesma ordem que usamos com o guarda:')}</p>
<ul>${FAZ.map(t => `<li>${fmt(t)}</li>`).join('')}</ul>
<p>${l('You approve the concept, the views and the first animations. The agent does the rest and tells you what is still imperfect.', 'Você aprova o conceito, as vistas e as primeiras animações. O agente faz o restante e avisa o que ainda está imperfeito.')}</p></section>

<section id="custo"><h2>${l('What you need and what it costs', 'O que você precisa e quanto custa')}</h2>
<table class="st"><thead><tr><th>${l('You need', 'Você precisa de')}</th><th>${l('For', 'Para')}</th><th>${l('Cost', 'Custo')}</th></tr></thead><tbody>${CUSTOS.map(([a, b, c]) => `<tr><td>${a}</td><td data-l="${l('For', 'Para')}">${b}</td><td data-l="${l('Cost', 'Custo')}">${c}</td></tr>`).join('')}</tbody></table>
<p class="p3-texto">${l('Without the two paid services you can still plan the character, write the prompts, or animate and repair a model that you already have.', 'Sem os dois serviços pagos, ainda dá para planejar o personagem, escrever os prompts ou animar e consertar um modelo que você já tem.')}</p></section>

<section id="usar"><h2>${l('How to use it', 'Como usar')}</h2>
<div class="p3-duas"><div><h3>${l('1. Install', '1. Instale')}</h3>
<p>${fmt(l('Paste this into a terminal. For Claude Code, change `~/.agents` to `~/.claude` in the first line.', 'Cole isto em um terminal. No Claude Code, troque `~/.agents` por `~/.claude` na primeira linha.'))}</p>
${copiar(instalar, l('Copy command', 'Copiar comando'))}
<p>${fmt(l(`You can also [read every file of the skill](/skills/${SKILL.name}) first.`, `Se preferir, [leia antes todos os arquivos da skill](/skills/${SKILL.name}).`))}</p></div>
<div><h3>${l('2. Ask', '2. Peça')}</h3>
<p>${l('Open the agent in the folder of your game and describe the character. These requests are a good start:', 'Abra o agente na pasta do seu jogo e descreva o personagem. Estes pedidos são um bom começo:')}</p>
${PEDIDOS.map(([nome, texto], i) => `<details${i ? '' : ' open'}><summary>${nome}</summary>${copiar(texto, l('Copy request', 'Copiar pedido'))}</details>`).join('')}</div></div></section>

<section id="passos"><h2>${l('Step by step', 'Passo a passo')}</h2>
<ol class="p3-passos">${PASSOS.map(([titulo, texto, siga, caso, fotos = []]) => `<li><div><h3>${titulo}</h3><p>${fmt(texto)}</p>
<p><strong>${ROTULOS.siga}</strong> ${fmt(siga)}</p></div>
<div class="p3-guarda">${fotos.length ? `<div class="p3-fotos n${fotos.length}${fotos[0].w > fotos[0].h ? ' largas' : ''}">${fotos.map(imagem).join('')}</div>` : ''}<p class="p3-caso"><strong>${ROTULOS.guarda}</strong>, ${fmt(caso)}</p></div></li>`).join('')}</ol></section>

<section id="filme"><h2>${l('The eleven animations', 'As onze animações')}</h2>
<video controls playsinline preload="none" poster="/guarda/filme.webp" width="1280" height="720" aria-label="${l('Film of the guard with all eleven animations, 23 seconds, no sound', 'Filme do guarda com as onze animações, 23 segundos, sem som')}"><source src="/guarda/filme.mp4" type="video/mp4"></video></section>

<section id="mentalidade" class="p3-texto"><h2>${l('The mindset', 'A mentalidade')}</h2>
${MENTALIDADE.map(([t, p]) => `<h3>${t}</h3><p>${p}</p>`).join('')}</section>

<section id="defeitos"><h2>${l('What went wrong and why', 'O que deu errado e por quê')}</h2>
<div class="p3-fotos n2 p3-pescoco">${[foto('pescoco-antes', 540, 530, l('Before: a long pale triangle crosses the gap between helmet and scarf', 'Antes: um triângulo claro e comprido cruza o vão entre o elmo e o cachecol'), l('Before', 'Antes')), foto('pescoco-depois', 540, 530, l('After: the triangle is shorter and still visible', 'Depois: o triângulo está menor e ainda aparece'), l('After: smaller, not gone', 'Depois: menor, mas ainda lá'))].map(imagem).join('')}</div>
<table class="st p3-defeitos"><thead><tr><th>${ROTULOS.viu}</th><th>${ROTULOS.causa}</th><th>${ROTULOS.cura}</th></tr></thead><tbody>${DEFEITOS.map(([a, b, c]) => `<tr><td>${a}</td><td data-l="${ROTULOS.causa}">${b}</td><td data-l="${ROTULOS.cura}">${c}</td></tr>`).join('')}</tbody></table></section>

<section id="pacote" class="p3-texto"><h2>${l('The optional paid pack', 'O pacote pago, opcional')}</h2>${PACOTE_TXT.map(t => `<p>${fmt(t)}</p>`).join('')}</section>

<section id="limites" class="p3-texto"><h2>${l('Limits', 'Limites')}</h2><ul>${LIMITES.map(t => `<li>${t}</li>`).join('')}</ul></section>

<section id="arquivos" class="p3-texto"><h2>${l('Take the guard with you', 'Leve o guarda com você')}</h2>
<p>${l('Open him in your own project or use him to try the program that measures the file. He is under the MIT license, like the rest of this library.', 'Abra o guarda no seu projeto ou use o arquivo para testar o programa que mede. Ele está sob a licença MIT, como o resto desta biblioteca.')}</p>
<div class="skill-toolbar"><a class="btn-sec" href="/guarda/guarda-da-caravana-plain.glb" download data-raw>${l('Plain .glb · 3.4 MB', '.glb simples · 3,4 MB')}</a><a class="btn-sec" href="/guarda/guarda-da-caravana.glb" download data-raw>${l('Compressed .glb · 723 kB', '.glb comprimido · 723 kB')}</a><a class="btn-sec" href="/skills/${SKILL.name}/scripts/check-glb.mjs" download data-raw>check-glb.mjs</a></div>
<p>${fmt(l('To go on: [how a game mixes animations](/skills/animation-blend-trees-ik), [materials that react to light](/t/pbr) and [the frame budget](/orcamento).', 'Para continuar: [como um jogo mistura animações](/skills/animation-blend-trees-ik), [materiais que reagem à luz](/t/pbr) e [o orçamento de quadro](/orcamento).'))}</p></section>
</main><script src="/comum.js"></script><script type="module" src="/skills-busca.js"></script><script type="module" src="/guarda.js"></script></body></html>`;
}

// Markdown twin, written once by the English build.
export function renderPersonagemMarkdown() {
  const abs = s => s.replace(/\]\(\//g, `](${URL_BASE}/`);
  const tabela = (cab, linhas) => [`| ${cab.join(' | ')} |`, `| ${cab.map(() => '---').join(' | ')} |`, ...linhas.map(x => `| ${x.join(' | ')} |`), ''];
  return [
    `# ${TITULO}`, '', `> ${RESUMO}`, `> Page with the guard in 3D: ${URL_BASE}/personagem-3d · Skill: ${URL_BASE}/skills/${SKILL.name}/SKILL.md`, '',
    '## The guard', '', ...NUMEROS.map(([v, n]) => `- ${v} ${n}`), '',
    ...tabela(['Clip', 'Frames at 30 fps', 'What he does'], CLIPES.map(([id, q, , , t]) => [`\`${id}\``, q, t])),
    '## What the skill does', '', ...FAZ.map(t => `- ${t}`), '',
    '## What you need and what it costs', '', ...tabela(['You need', 'For', 'Cost'], CUSTOS),
    '## Install', '', '```bash', comandoInstalar(SKILL, URL_BASE), '```', '',
    '## Example requests', '', ...PEDIDOS.flatMap(([n, t]) => [`### ${n}`, '', t, '']),
    '## Step by step', '', ...PASSOS.flatMap(([t, p, s, c, f = []], i) => [`### ${i + 1}. ${t}`, '', p, '', `**Go on when** ${s}`, '', `**With the guard**, ${c}`, '', ...f.flatMap(x => [`![${x.alt}](${URL_BASE}/guarda/${x.arq}.webp)`, ''])]),
    '## The mindset', '', ...MENTALIDADE.flatMap(([t, p]) => [`### ${t}`, '', p, '']),
    '## What went wrong and why', '', ...tabela([ROTULOS.viu, ROTULOS.causa, ROTULOS.cura], DEFEITOS),
    '## The optional paid pack', '', ...PACOTE_TXT.flatMap(t => [t, '']),
    '## Limits', '', ...LIMITES.map(t => `- ${t}`), '',
    '## Files', '', `- Plain model: ${URL_BASE}/guarda/guarda-da-caravana-plain.glb`, `- Compressed model: ${URL_BASE}/guarda/guarda-da-caravana.glb`, `- Film: ${URL_BASE}/guarda/filme.mp4`, '',
  ].map(x => abs(String(x))).join('\n');
}
