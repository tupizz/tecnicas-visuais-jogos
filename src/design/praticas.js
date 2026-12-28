import { l } from '../textos.js';

// Cada par contém a versão inglesa e a brasileira. A ordem é a da leitura.
export const praticas=[];
function pratica(id,proxima,ligacoes,fontes,extras,nome,ideia,fazer,teste,limite){
  const lista=s=>s.split(' ').filter(Boolean);
  praticas.push({
    id,rota:idDaRota,proxima,ligacoes:lista(ligacoes),fontes:lista(fontes),extras:lista(extras),
    nome:l(...nome),ideia:l(...ideia),fazer:l(...fazer),teste:l(...teste),limite:l(...limite)
  });
}

let idDaRota='atraso';
pratica('previsao','fila','glossario#loop glossario#cadencia','','sellers-7 swink-17',
  ['Trace one press to the next decision','Siga um toque até a próxima decisão'],
  ['A visible rule lets players predict what happens next. A delayed correction can start anywhere between intent and perception.',
   'Uma regra visível permite prever o próximo passo. A correção pode atrasar em qualquer trecho entre a intenção e a percepção.'],
  ['Ask where the car should stop before the first run. For each press, log the device event, acceptance, first change in speed, visible cue, contact and next available choice. Use one clock and one command ID. Ask when the player decided to brake again.',
   'Pergunte onde o carro deve parar antes da primeira volta. Para cada toque, registre evento do dispositivo, aceite, primeira mudança de velocidade, sinal visível, contato e próxima escolha disponível. Use um relógio e um identificador por comando. Pergunte quando a pessoa decidiu frear de novo.'],
  ['Hold for 750 ms. Add 200 ms to B. Both edges shift, so B still hits at 9 m, now at 1,950 ms. If the first response is prompt but the next choice is late, inspect the recovery or the reward schedule.',
   'Use 750 ms de gesto. Some 200 ms a B. As duas bordas do gesto se deslocam, então B ainda bate aos 9 m, agora em 1.950 ms. Se a resposta inicial vem logo e a escolha demora, confira a recuperação ou o prazo da recompensa.'],
  ['These are simulated times. JavaScript cannot see the physical switch or the lit pixel. To estimate end-to-end latency, film both in the same high-speed shot and report the frame interval.',
   'Os tempos são simulados. O JavaScript não observa o botão físico nem o pixel aceso. Para estimar a latência de ponta a ponta, filme os dois juntos em alta velocidade e informe o intervalo entre quadros.']);

pratica('fila','passo','glossario#fsm prompts#pulo','','swink-17',
  ['Give a command one owner','Defina quem consome o comando'],
  ['A verb can have preparation, execution and recovery. Each phase needs a rule for the next input.',
   'Um verbo pode ter preparo, execução e recuperação. Cada fase precisa de uma regra para a entrada seguinte.'],
  ['Try a spring launcher. Ready accepts a fresh press and lights the latch. During 120 ms of winding, allow aim and cancel. At launch, consume the ID once and emit one impulse. During 200 ms of recovery, queue only the first new press. Show a pending dot and clear it on cancellation or focus loss.',
   'Experimente um lançador de mola. Em repouso, aceite um novo toque e acenda a trava. Durante 120 ms de preparo, deixe mirar e cancelar. No disparo, consuma o identificador uma vez e emita um impulso. Nos 200 ms de recuperação, guarde só o primeiro toque novo. Mostre um ponto de espera e limpe a fila ao cancelar ou perder o foco.'],
  ['Put durations in one configuration. Run three simulation steps in one frame, hold the key and count impulses by ID. Cancel at 119 ms for zero impulses. At 120 ms resolve launch before a tied cancel event and expect one.',
   'Guarde as durações numa só configuração. Execute três passos em um quadro, mantenha a tecla e conte impulsos por identificador. Cancele aos 119 ms e espere zero. Aos 120 ms, dê prioridade ao disparo em caso de empate e espere um impulso.'],
  ['A long queue can launch after the player changes plans. A lit latch confirms receipt only.',
   'Uma fila longa pode disparar depois que a pessoa muda de ideia. A trava acesa só confirma o recebimento.']);

pratica('passo','freio','glossario#passo glossario#interpolacao glossario#orcamento','fiedler interpolacao','sellers-8 swink-3',
  ['Separate simulation time from the picture','Separe o tempo da simulação e o da imagem'],
  ['Uneven frames can feel like sluggish steering. A human correction also takes time. Historical perception estimates cannot set a latency budget for this game.',
   'Quadros irregulares podem dar a sensação de direção lenta. Uma correção humana também leva tempo. Estimativas históricas de percepção não definem a meta de latência deste jogo.'],
  ['For a live world, accumulate frame time in seconds. While at least h = 1/60 s remains, advance one step and subtract h. Consume each timestamped edge on its first eligible step. Draw between the last two poses using remainder / h. The track here evaluates a closed formula directly at display time.',
   'Num mundo em tempo real, acumule o tempo dos quadros em segundos. Enquanto restar pelo menos h = 1/60 s, avance um passo e desconte h. Consuma cada mudança de entrada no primeiro passo elegível pelo horário. Desenhe entre as duas últimas poses usando resto / h. Nesta pista, uma fórmula dá a posição diretamente no instante da exibição.'],
  ['Replay the same input at 30 and 120 Hz. Compare contact ticks, then compare frames with interpolation off and on. Log time spent recovering after one 100 ms stall.',
   'Repita a entrada a 30 e 120 Hz. Compare os passos de contato e depois os quadros com e sem interpolação. Registre o custo de recuperar uma pausa de 100 ms.'],
  ['If only four steps fit per frame, a 100 ms gap leaves about two steps outstanding. Carry that debt or deliberately slow simulation and record the time discarded. Never extrapolate through a wall to hide it.',
   'Se só couberem quatro passos por quadro, uma pausa de 100 ms deixa cerca de dois passos pendentes. Carregue a dívida ou desacelere a simulação de propósito e registre o tempo descartado. Extrapolar pode atravessar uma parede.']);

pratica('pausa','preco','glossario#transicao','','sellers-3 swink-11',
  ['Move the choice out of the turn','Tire a escolha do meio da curva'],
  ['A steering correction and a purchase compete for attention on different time scales.',
   'Corrigir a direção e escolher uma compra disputam a atenção em escalas de tempo diferentes.'],
  ['Offer a brake upgrade or a spare shield at the bend, then offer the same deal at a stop. Freeze world time and purchase expiry together. Keep prices, stock and the following bend fixed.',
   'Ofereça uma melhoria de freio ou um escudo extra na curva. Depois faça a mesma oferta numa parada. Congele o relógio do mundo e o vencimento da oferta juntos. Mantenha preços, saldo e a curva seguinte.'],
  ['Alternate order across players. Record misses, choice time and whether people can explain what they gave up. A change in recall with identical input timing points to attention.',
   'Alterne a ordem entre jogadores. Registre erros, tempo de escolha e se a pessoa explica o que abriu mão de comprar. Se a lembrança muda com o mesmo tempo de resposta, investigue a atenção.'],
  ['Pausing can remove intended pressure. In a shared world, try a sheltered area instead of stopping everyone.',
   'A pausa pode tirar uma pressão desejada. Num mundo compartilhado, experimente uma área protegida para evitar parar todos.']);

idDaRota='controle';
pratica('eixo','freio','glossario#quaternion','eixo','sellers-6 swink-5',
  ['Check what reaches the steering code','Confira o que chega à direção'],
  ['A key, a thumb on glass and a stick expose different ranges, combinations and precision.',
   'Uma tecla, um polegar na tela e uma alavanca oferecem amplitudes, combinações e precisão diferentes.'],
  ['Log the raw stick vector at rest and through a slow circle. For length r and dead zone d below 1, output zero if r ≤ d. Otherwise multiply the unit direction by min(1, (r − d)/(1 − d)). Map touch displacement to the same range and log key press duration separately.',
   'Registre o vetor bruto da alavanca em repouso e num círculo lento. Para comprimento r e zona morta d menor que 1, retorne zero se r ≤ d. Acima disso, multiplique a direção unitária por min(1, (r − d)/(1 − d)). Leve o toque à mesma escala e registre à parte a duração da tecla.'],
  ['With d = 0.2, a 0.1 drift should disappear and 0.6 should yield 0.5. Try a slight turn while braking on all three devices. Compare the first correction distance and missed combinations.',
   'Com d = 0,2, uma deriva de 0,1 deve sumir e 0,6 deve virar 0,5. Faça uma curva leve enquanto freia nos três dispositivos. Compare a distância até a primeira correção e as combinações perdidas.'],
  ['A larger zone can erase intentional fine movement. A digital key cannot report half pressure.',
   'Uma zona maior pode apagar gestos finos. Uma tecla digital não informa meia pressão.']);

pratica('freio','margem','design/atraso#ensaio glossario#passo','','sellers-5',
  ['Plot press, hold and release','Desenhe o toque, a sustentação e a soltura'],
  ['The first visible response, the time to reach top speed and the last stretch of braking can each change the impression of weight.',
   'A primeira resposta visível, o tempo até a velocidade máxima e a frenagem podem mudar a impressão de peso.'],
  ['On the track, hold 750 ms. At 16 m/s² the first half second covers 2 m. The next quarter at 8 m/s adds 2 m. For steady braking b, add v²/(2b). With b = 8, A needs 4 more metres.',
   'Na pista, segure por 750 ms. A 16 m/s², o primeiro meio segundo cobre 2 m. Mais um quarto de segundo a 8 m/s soma 2 m. Com freio constante b, acrescente v²/(2b). Com b = 8, A precisa de mais 4 m.'],
  ['Move the wall to 16 m and lower B to 4 m/s². Expect 12 m total. In your game, plot speed on ground and in air. Compare one held second with five short taps in that second.',
   'Leve a parede a 16 m e reduza B para 4 m/s². Espere 12 m no total. No seu jogo, trace a velocidade no chão e no ar. Compare um segundo contínuo com cinco toques curtos nesse segundo.'],
  ['A fresh impulse on each tap can reward button mashing. A wall can hide the true stopping distance.',
   'Um impulso novo a cada toque pode premiar quem aperta sem parar. Uma parede pode esconder a distância de parada.']);

pratica('margem','contato','glossario#colisao design/atraso#ensaio','','swink-7',
  ['Measure usable room','Meça o espaço útil'],
  ['Speed gains meaning from scale, clearances and contact rules.',
   'A escala, o espaço livre e as regras de contato dão sentido à velocidade.'],
  ['Measure from the front of the collision shape to the wall. At 8 m/s with 8 m/s² braking, 3 m of clearance leaves a 1 m shortfall. Widen the lane before changing the controller.',
   'Meça da frente do corpo de colisão à parede. A 8 m/s, com freio de 8 m/s², faltará 1 m se houver só 3 m livres. Alargue a pista antes de mexer no controle.'],
  ['Replay a grazing hit. Keep the lane fixed this time. Compare stopping completely with removing only the inward normal velocity. Count contacts and measure time to recover direction.',
   'Repita uma batida de raspão. Desta vez fixe a largura. Compare parar por completo com retirar só a velocidade normal que aponta para dentro da parede. Conte contatos e meça o tempo para retomar a direção.'],
  ['Sliding can skip the cost of a bad turn. A wider painted road helps only if the collision boundary follows.',
   'Deslizar pode apagar o custo de uma curva ruim. Alargar a pintura só ajuda se o limite físico acompanhar.']);

pratica('vetor','terreno','glossario#quaternion','','swink-7',
  ['Draw heading and velocity separately','Desenhe rumo e velocidade em separado'],
  ['The Asteroids study invites a question about inertia. How far can a body drift while facing its target?',
   'O estudo de Asteroids sugere uma pergunta sobre inércia. Até onde o corpo deriva enquanto aponta para o alvo?'],
  ['Give a probe an eastward speed of 4 m/s. Turn its nose north and add 2 m/s² of thrust for one second. Draw the nose and the velocity vector with different tips.',
   'Dê a uma sonda velocidade de 4 m/s para leste. Aponte o nariz ao norte e aplique 2 m/s² de propulsão por um segundo. Desenhe o rumo e a velocidade com pontas diferentes.'],
  ['Without drag, expect velocity (4, 2) m/s. Try direct steering at the same speed limit in the same arena. Compare how early players begin to countersteer.',
   'Sem arrasto, espere velocidade (4, 2) m/s. Tente direção direta com o mesmo limite de velocidade na mesma arena. Compare quando as pessoas começam a corrigir o rumo.'],
  ['Turning to face home can keep carrying you away. A direction arrow alone may teach the wrong braking rule.',
   'Virar para a base ainda pode levar a sonda para longe. Uma seta de rumo sozinha pode ensinar a frear errado.']);

pratica('salto','piso','prompts#pulo glossario#colisao','celeste','swink-4 swink-8',
  ['Test how long to hold the jump button','Teste quanto tempo segurar o botão de salto'],
  ['The Super Mario Brothers study separates gesture length from the space available to land.',
   'O estudo de Super Mario Brothers separa a duração do gesto do espaço para pousar.'],
  ['Launch a bead at 6 m/s up and 3 m/s across under 10 m/s² of gravity. On early release, halve only its remaining upward speed. Test stronger downward gravity separately. Mark the legal landing interval for the centre of the bead after subtracting its radius at both edges.',
   'Lance uma esfera a 6 m/s para cima e 3 m/s na horizontal, com gravidade de 10 m/s². Ao soltar cedo, reduza pela metade só a velocidade de subida que resta. Teste à parte uma gravidade maior na descida. Para exigir apoio total, desconte o raio de cada borda e marque o intervalo válido para o centro.'],
  ['Compare 60 and 240 ms presses on two platform widths. Then allow a jump for up to six simulation ticks after leaving the edge. In a separate test, buffer a jump for up to six ticks before landing. Check ticks 5, 6 and 7 in both tests. Include tick 6, consume the press once and clear any pending input on respawn.',
   'Compare toques de 60 e 240 ms em plataformas de duas larguras. Depois, permita saltar até seis passos de simulação após sair da borda. Em outro teste, guarde o comando de salto por até seis passos antes de pousar. Nos dois casos, verifique os passos 5, 6 e 7. Aceite o sexto, execute o comando uma só vez e descarte o que ficou pendente quando o personagem renascer.'],
  ['These windows change legal actions and can open shortcuts. A trail changes what the player can see.',
   'Essas janelas mudam as ações permitidas e podem abrir atalhos. Um rastro muda a leitura do movimento.']);

pratica('destino','fila','glossario#fsm glossario#raio','','swink-4',
  ['Show the exit before locking the path','Mostre a saída antes de fixar o caminho'],
  ['The Bionic Commando study makes a directed path worth testing even when the player cannot steer halfway through.',
   'O estudo de Bionic Commando convida a testar um percurso dirigido mesmo quando a pessoa não pode mudar de rumo no meio.'],
  ['Build a one-way rail with preview, ride and release states. During preview let the camera frame the landing. Sweep the full body along each segment and mark the first blocked segment. Define whether a moving obstruction stops the ride or returns it to the start.',
   'Monte um trilho de ida com prévia, viagem e soltura. Na prévia, enquadre o pouso. Varra o trajeto com o volume do corpo e marque o primeiro trecho bloqueado. Defina se uma barreira móvel interrompe a viagem ou devolve o corpo ao início.'],
  ['Place a beam just outside the initial view. Ask where the ride ends before the player commits. Compare prediction errors with the preview on and off.',
   'Ponha uma viga logo fora da visão inicial. Antes da partida, pergunte onde a viagem termina. Compare erros de previsão com e sem a prévia.'],
  ['A ray through the centre can clear a beam that clips a shoulder. Moving the camera too soon may hide the starting hazard.',
   'Um raio central pode passar por uma viga que pega no ombro. Mover a câmera cedo demais pode esconder o risco na partida.']);

pratica('piso','peso','t/sombra t/pcss glossario#raio','','swink-8',
  ['Give depth a reference on the floor','Dê uma referência de profundidade no chão'],
  ['The Super Mario 64 study links camera-relative direction to judging a landing in depth.',
   'O estudo de Super Mario 64 relaciona a direção relativa à câmera com a estimativa do pouso em profundidade.'],
  ['Project camera forward onto the floor, normalize it and combine it with camera right for steering. Keep the last valid horizontal heading when looking straight down. Cast down from the body for a position marker independent of light direction.',
   'Projete a frente da câmera no chão, normalize e combine com a direita da câmera para guiar o corpo. Ao olhar na vertical, mantenha o último rumo horizontal válido. Lance um raio para baixo a partir do corpo para posicionar uma marca independente da luz.'],
  ['Rotate the camera a quarter turn. Keep the pad width and jump fixed. Record landing error in centimetres with and without the marker. Move the light and check that the cast shadow moves while the marker stays under the body.',
   'Gire a câmera um quarto de volta. Fixe largura e salto. Registre o erro do pouso em centímetros com e sem a marca. Mova a luz e confira se a sombra projetada muda enquanto a marca continua sob o corpo.'],
  ['A marker shows current projection, not the future landing. Hide it over a gap and test stacked floors.',
   'A marca indica a projeção atual. Ela não prevê o pouso. Oculte-a sobre vãos e teste andares sobrepostos.']);

pratica('terreno','diagnostico','matsynth t/desgaste','','swink-1 sellers-12',
  ['Tune the turn before scoring it','Ajuste a curva antes de dar pontos'],
  ['The Raptor Safari study puts the pleasure of a manoeuvre before its reward.',
   'O estudo de Raptor Safari coloca o prazer da manobra antes da recompensa.'],
  ['Try a sled on a tight loop. On contact, damp lateral speed with v = v × exp(−c × dt), dt in seconds and c in inverse seconds. Compare c = 1 and 8 with the same throttle. Test suspension damping over a bump separately.',
   'Experimente um trenó num circuito curto. Em contato, reduza a velocidade lateral com v = v × exp(−c × dt), dt em segundos e c em inversos de segundo. Compare c = 1 e 8 com a mesma aceleração. Teste à parte o amortecimento da suspensão numa lombada.'],
  ['Mark the widest drift on loose and grippy surfaces. Ask for another lap before scoring. Then award points for a clean exit and see if the chosen line changes.',
   'Marque o maior desvio nos pisos solto e aderente. Ofereça outra volta antes de dar pontos. Depois premie uma saída limpa e veja se a trajetória muda.'],
  ['Too much grip can erase the manoeuvre. A glossy map in Matsynth changes the pictured surface only. Set physical grip separately.',
   'Aderência demais pode eliminar a manobra. O brilho no Matsynth muda a aparência da superfície. Configure à parte a aderência física.']);

idDaRota='impacto';
pratica('contato','risco','design/atraso#ensaio t/particulas t/decal','xbox','sellers-8 swink-8',
  ['Attach the cue to confirmed contact','Vincule o sinal ao contato confirmado'],
  ['Impact cues help players judge material and force. Consistent feedback can acknowledge a long preparation before the action resolves.',
   'Sinais de impacto ajudam a julgar material e força. Durante um preparo longo, o jogo pode reconhecer o toque antes de resolver a ação.'],
  ['Emit one event on contact entry with an ID, tick, point, normal speed and damage. Drive a mark, sound or optional vibration from that event. Give a winding action its own quiet cue. Keep a stationary alternative to camera shake.',
   'Emita um evento no início do contato com identificador, passo, ponto, velocidade normal e dano. Use esse evento para uma marca, um som ou vibração opcional. Dê ao preparo um sinal discreto próprio. Ofereça uma alternativa estática ao tremor de câmera.'],
  ['Replay the default track with the mark off. B still reaches 9 m. Ask a newcomer to identify the hit, then ask a returning player to predict a glancing blow. Compare counts with sustained contact and after a second approach. Try a softer rebound on a new surface. Does it look plausible while preserving the timing experts learned?',
   'Repita a pista inicial sem a marca. B ainda chega a 9 m. Peça a um iniciante que identifique a batida e a um veterano que preveja um toque de raspão. Compare as contagens no contato contínuo e após nova aproximação. Tente um retorno mais suave numa superfície nova. O movimento parece natural e ainda respeita o ritmo que os veteranos aprenderam?'],
  ['Repeated effects every tick imply repeated damage. If the command was dropped, trace acceptance first.',
   'Repetir efeitos a cada passo sugere dano repetido. Se o comando se perdeu, examine o aceite primeiro.']);

pratica('peso','piso','matsynth t/pbr t/normal','','sellers-3',
  ['Change the finish, keep the mass','Troque a superfície e mantenha a massa'],
  ['Visual associations can shape expectations before the first input.',
   'Associações visuais podem criar expectativas antes do primeiro comando.'],
  ['Show the same block with porous and polished finishes, in alternating order. Lock its dimensions, mass, friction, camera and sound. Before pushing, ask which will travel farther.',
   'Mostre o mesmo bloco com acabamento poroso e polido, em ordem alternada. Fixe tamanho, massa, atrito, câmera e som. Antes do empurrão, pergunte qual irá mais longe.'],
  ['Replay the same impulse. Overlay both paths and compare the predicted distance and reported weight after the push. Check the collision shape if the paths differ.',
   'Repita o impulso. Sobreponha as trajetórias e compare a previsão de distância com o peso relatado após o empurrão. Confira a forma de colisão se os trajetos divergirem.'],
  ['The association may depend on prior experience. A reflection can also hide the contact point.',
   'A associação pode depender da experiência anterior. Um reflexo também pode ocultar o contato.']);

pratica('risco','pausa','glossario#checkpoint prompts#checkpoint','','sellers-7 swink-9',
  ['Put a price on the same collision','Mude o custo da mesma batida'],
  ['The goal and resistance of the body determine what a hit puts at risk.',
   'A meta e a resistência do corpo definem o que está em risco numa batida.'],
  ['Give a courier three seals. On the short route a collision costs zero seals in A and one in B. Losing all three spoils the delivery. Keep the detour, trajectory, knockback and impact sound constant.',
   'Dê três lacres a um entregador. Na rota curta, uma batida custa zero lacres em A e um em B. Perder os três invalida a entrega. Fixe o desvio, a trajetória, o recuo e o som.'],
  ['Replay one hit to verify equal paths and different inventories. Then allow free steering. Ask for a route prediction at three seals and at one. Compare actual detours.',
   'Repita uma batida para conferir trajetos iguais e inventários diferentes. Depois libere a direção. Peça uma previsão de rota com três lacres e com um. Compare os desvios reais.'],
  ['An invisible loss looks arbitrary. Show the count before the fork and after the hit.',
   'Uma perda invisível parece arbitrária. Mostre a contagem antes da bifurcação e depois da batida.']);

idDaRota='economia';
pratica('limiar','saldo','design/economia#ensaio','','sellers-5',
  ['Run two starts one unit apart','Compare partidas com uma unidade de diferença'],
  ['A small initial difference can change which interactions become possible.',
   'Uma pequena diferença inicial pode mudar quais interações se tornam possíveis.'],
  ['In the workshop keep production and demand at 4, turn on buying and set the wait to zero. Start B with 5 units, then 6. Compare the first three closing balances.',
   'Na oficina, mantenha produção e demanda em 4, ligue as compras e zere a espera. Comece B com 5 unidades e depois com 6. Compare os três primeiros saldos finais.'],
  ['The first run stays at 5. The second goes 0, 2, 4 because it can buy immediately. Turn buying off. Now both stay at their starting values. Ask which run a player would choose before revealing the table.',
   'A primeira fica em 5. A segunda passa por 0, 2 e 4 porque já pode comprar. Desligue as compras. Agora cada uma conserva o saldo inicial. Pergunte qual partida a pessoa escolheria antes de revelar a tabela.'],
  ['Stock alone makes the buyer look poorer. Count installed machines and future deliveries too.',
   'Olhar só o estoque faz quem compra parecer mais pobre. Conte também as máquinas instaladas e as entregas futuras.']);

pratica('saldo','ciclos','design/economia#ensaio glossario#loop','fluxo economia','sellers-8 swink-3 swink-9',
  ['Reconcile a turn before tuning prices','Feche um turno antes de mexer no preço'],
  ['A stock is measured in units. Production and demand are rates per turn. The accounting boundary determines what can go missing.',
   'O estoque se mede em unidades. Produção e demanda são taxas por turno. O limite do sistema define quais perdas precisam aparecer.'],
  ['Count stock inside the workshop. End = start + production − demand served − purchase − overflow. Track unmet demand separately. At 8 + 4 − 4 − 6 − 0, B closes with 2. Show the pending machine and its first productive turn before asking for another purchase.',
   'Conte o estoque dentro da oficina. Final = início + produção − demanda atendida − compra − excesso. Registre a falta em separado. Com 8 + 4 − 4 − 6 − 0, B fecha em 2. Mostre a máquina pendente e o primeiro turno em que produz antes de oferecer nova compra.'],
  ['Start at zero with no production and demand 4. Expect 48 unmet units after 12 turns. Then start at 40 with production 4, zero demand and buying off. Expect 48 discarded. Ask for both predictions before showing totals.',
   'Comece sem estoque nem produção e com demanda 4. Espere 48 unidades em falta após 12 turnos. Depois comece com 40, produção 4, demanda zero e compras desligadas. Espere 48 descartadas. Peça as duas previsões antes de mostrar os totais.'],
  ['A correct ledger can still hide an opportunity cost. Ask what the player could have bought with those six units.',
   'Mesmo um saldo correto pode esconder o custo de oportunidade. Pergunte o que dava para comprar com aquelas seis unidades.']);

pratica('ciclos','preco','design/economia#ensaio glossario#loop','','sellers-2 swink-11',
  ['Find the path back to the cause','Procure o caminho de volta à causa'],
  ['Distinguish changes inside the world, the player’s revised prediction, their next action and the designer’s next revision. Each cycle answers a different question from the engine update loop.',
   'Distinga a mudança no mundo, a revisão da previsão do jogador, a ação seguinte e a próxima revisão do projeto. Cada ciclo responde a uma pergunta diferente da rotina de atualização do motor.'],
  ['Use the workshop. Machines → more output → enough stock to buy → more machines is reinforcement. A constant surplus yields a straight line until the cap. For balancing feedback, try a separate paper rule that orders only the shortfall below a target of 8.',
   'Use a oficina. Máquinas → mais produção → saldo para comprar → mais máquinas é um reforço. Sobra constante gera uma reta até o teto. Para testar equilíbrio, use no papel outra regra que encomenda apenas o que falta para chegar a 8.'],
  ['On paper, start at 4 and spend 2 each turn after deliveries. Order after spending. Compare delivery next turn with delivery two turns later. Ignoring pending orders can double an adjustment. Log the peaks and dips. In the workshop, change only the machine wait and locate the first changed balance.',
   'No papel, comece com 4 e gaste 2 por turno após as entregas. Encomende depois do gasto. Compare receber no turno seguinte e dois turnos depois. Ignorar pedidos pendentes pode duplicar uma correção. Anote picos e quedas. Na oficina, mude só a espera da máquina e ache o primeiro saldo diferente.'],
  ['A cap can conceal rising waste. A fixed drain alone does not respond to a deviation.',
   'Um teto pode esconder desperdício crescente. Uma saída fixa sozinha não reage ao desvio.']);

idDaRota='sorte';
pratica('serie','preco','design/sorte#ensaio glossario#semente','','sellers-10',
  ['Count the streaks a player can encounter','Conte as sequências que alguém pode enfrentar'],
  ['The same mean wait can conceal very different experiences of fairness. Check the distribution as well as the intended reward rate.',
   'A mesma espera média pode esconder experiências de justiça bem diferentes. Confira a distribuição junto com a frequência pretendida.'],
  ['Start just after a prize. Paying every fourth attempt and independent draws at p = 1/4 both average four attempts between prizes in the long run. Only the draws can miss all four at the start. That probability is (1 − p)⁴ = 81/256, about 31.64%.',
   'Comece logo após um prêmio. Pagar a cada quatro tentativas e sortear com chance independente de 1/4 dão intervalo médio de quatro no longo prazo. Só o sorteio pode falhar nas quatro iniciais. A chance é (1 − p)⁴ = 81/256, cerca de 31,64%.'],
  ['For a streak anywhere in 16 tries, start with probability 1 at zero misses. Each success sends its share back to zero. Each miss advances one slot. Count and remove paths reaching k. Check by hand with three fair coin flips. The sequences FFS, SFF and FFF give 3/8 for two consecutive failures anywhere, against 2/8 at the start.',
   'Para uma série em qualquer ponto de 16 tentativas, comece com probabilidade 1 em zero falhas. Cada sucesso devolve sua parcela a zero. Cada falha avança uma casa. Conte e retire os caminhos que chegam a k. Confira à mão em três lançamentos de moeda justa. FFS, SFF e FFF dão 3/8 para duas falhas seguidas em qualquer posição e 2/8 no começo.'],
  ['Overlapping windows share attempts. Adding their probabilities counts some runs twice. A guarantee after repeated losses also breaks independence.',
   'Janelas que se sobrepõem dividem tentativas. Somar suas probabilidades conta algumas partidas duas vezes. Uma garantia após várias perdas também quebra a independência.']);

pratica('preco','tentativa','design/economia#ensaio','vantagem','sellers-9 sellers-4',
  ['Price the next choice','Calcule o custo da próxima escolha'],
  ['A power curve estimates what an upgrade delivers. The price sets when someone can choose it. A circular advantage needs a different comparison.',
   'A curva de poder estima o que a melhoria entrega. O preço define quando alguém pode escolhê-la. Uma vantagem circular pede outra comparação.'],
  ['A machine costs 6 and adds 2 per productive turn. It needs three productive turns to repay its cost before overflow. On paper, try output bonuses of 2, 2, 1 across three tiers while keeping prices fixed. Then change only the last price. For shield beats dart, dart beats net, net beats shield, use a matchup table instead of one power score.',
   'Uma máquina custa 6 e soma 2 por turno produtivo. Precisa de três turnos produtivos para se pagar antes de perdas. No papel, teste bônus de 2, 2 e 1 em três níveis com preços fixos. Depois mude só o último preço. Se escudo vence dardo, dardo vence rede e rede vence escudo, monte uma tabela de confrontos em vez de dar uma nota única de poder.'],
  ['For savers and frequent buyers separately, record the first turn with two affordable options, the median and the 90th percentile. Count runs with no choice by turn 12 separately. Ask which option seemed worthwhile before revealing the totals.',
   'Separe quem poupa de quem compra cedo. Anote o primeiro turno com duas opções acessíveis, a mediana e o percentil 90. Conte à parte as partidas sem escolha até o turno 12. Pergunte qual opção pareceu vantajosa antes de mostrar os totais.'],
  ['A purchase on turn 10 with no wait has only two productive turns left. A balanced price on an endless curve can be a trap near the end.',
   'Uma compra no turno 10 sem espera tem só dois turnos produtivos pela frente. Um preço equilibrado numa curva infinita pode ser uma armadilha no fim.']);

idDaRota='teste';
pratica('alcance','eixo','design/atraso#ensaio','','sellers-12',
  ['Find the movement a thumb can repeat','Encontre o movimento que cabe no polegar'],
  ['Continuous control, simulated space and sensory cues work together in Swink’s account of feel. A turn-based design can pursue different pleasures.',
   'Na definição de Swink, controle contínuo, espaço simulado e sinais sensoriais atuam juntos. Um projeto por turnos pode buscar outros prazeres.'],
  ['Set a constraint for a short phone session. With one hand, press to drive and release to stop. Test an empty stretch, add one bend, then add a contact cue. Keep the reachable control area fixed.',
   'Defina um limite para uma sessão curta no celular. Com uma mão, segure para andar e solte para parar. Teste uma reta vazia, acrescente uma curva e depois o sinal de contato. Mantenha fixa a área de alcance.'],
  ['Try each hand on a real phone. Note grip changes, accidental releases and whether the person asks for another go before a score appears. Drop a second simultaneous verb if it forces an unintended grip change.',
   'Teste cada mão num celular físico. Anote trocas de pegada, solturas involuntárias e se a pessoa pede outra tentativa antes da pontuação. Retire um segundo verbo simultâneo se ele obrigar a trocar a pegada sem querer.'],
  ['Browser emulation can check layout and events. It cannot tell you how the device feels to hold.',
   'A emulação no navegador confere layout e eventos. Só o aparelho na mão permite avaliar a pegada.']);

pratica('diagnostico','freio','glossario#perfil design/controle#terreno','','sellers-12',
  ['Turn “heavy” into a testable claim','Transforme “pesado” numa hipótese verificável'],
  ['Go from the intended experience to the repeating decision and then the component. Pair descriptions with measurements.',
   'Passe da experiência pretendida à decisão que se repete e depois ao componente. Compare descrições com medidas.'],
  ['The goal is to choose a line through a bend. If everyone takes the shortcut, ask whether the route matters before tweaking friction. Otherwise list possible causes by input, response, context, polish, metaphor and rules. Pick just one, such as the release curve.',
   'A meta é escolher a trajetória numa curva. Se todos pegam o atalho, confira se a rota importa antes de ajustar o atrito. Liste causas possíveis por entrada, resposta, contexto, acabamento, metáfora e regras. Escolha só uma, como a curva de soltura.'],
  ['Try 8 and 6 m/s² braking with the wall out of reach. Record the chosen line, stopping error in metres and the player’s own words. If the error changes and “heavy” persists, try the same paths with a different finish next.',
   'Teste freios de 8 e 6 m/s² com a parede longe. Registre a trajetória escolhida, o erro de parada em metros e as palavras da pessoa. Se o erro mudar e “pesado” persistir, experimente outro acabamento com as mesmas trajetórias.'],
  ['Asking “did that feel faster?” points to an answer. Ask what the person was trying to do first.',
   'Perguntar “ficou mais rápido?” sugere a resposta. Comece pelo que a pessoa queria fazer.']);

pratica('contrato','contato','glossario#fsm t/decal','','sellers-8 swink-9',
  ['Hand off a behaviour the team can check','Entregue à equipe um comportamento verificável'],
  ['A shared intention needs observable acceptance criteria when a feature passes between disciplines.',
   'Uma intenção comum precisa de critérios observáveis quando uma funcionalidade passa de uma área a outra.'],
  ['Write one ticket. Design wants a wall hit to be legible without shaking the camera. Engineering owns the transition from moving to blocked and emits one hit ID. Art maps that ID to a stationary mark. QA owns the replay and records build, input, expected result and observed result.',
   'Escreva uma tarefa. Design quer uma batida legível sem mexer a câmera. Engenharia cuida da transição de movimento para bloqueio e emite um identificador por batida. Arte liga esse identificador a uma marca fixa. QA assume a repetição e anota versão, entrada, previsão e resultado.'],
  ['Attach two replays with the same collision tick, one with the mark and one without. QA checks a single event and unchanged final position. Design asks which lane hit. Reopen the task if the event duplicates or the cue misleads.',
   'Anexe duas repetições com o mesmo passo de colisão, com marca e sem ela. QA confere evento único e posição final igual. Design pergunta qual pista teve batida. Reabra se o evento se repetir ou se a marca induzir ao erro.'],
  ['One person can own several checks. An automated replay cannot judge whether a player understood the cue.',
   'Uma pessoa pode assumir várias verificações. A repetição automática não avalia se o jogador entendeu o sinal.']);

pratica('tentativa','alvo','design/atraso#ensaio','pesquisa','swink-5 sellers-11',
  ['Observe the first attempt before teaching','Observe a primeira tentativa antes de ensinar'],
  ['A prototype can answer one uncertain question with a complete playable cycle. A vertical slice asks whether the team can deliver a representative piece at intended quality.',
   'Um protótipo pode responder a uma dúvida com um ciclo jogável completo. Uma fatia vertical pergunta se a equipe consegue entregar um trecho representativo na qualidade pretendida.'],
  ['Suppose a floor marker helps newcomers choose where to release. Alternate which version each newcomer sees first. Give the destination and stay quiet. Write prediction, action, obstacle and comment in separate columns. Ask where they meant to land afterwards.',
   'A hipótese é que a marca no chão ajuda iniciantes a escolher onde soltar. Alterne a primeira versão vista por cada participante. Diga o destino e observe em silêncio. Separe previsão, ação, dificuldade e comentário em colunas. Depois pergunte onde a pessoa queria pousar.'],
  ['Keep the mark for another round only if first-attempt landing errors shrink without more wrong turns. Otherwise inspect the failed attempts and change one cue. Save build, scene, input device and order with each observation.',
   'Mantenha a marca por mais uma rodada só se os erros de pouso na primeira tentativa diminuírem sem aumentar as curvas erradas. Caso contrário, examine as falhas e mude um sinal. Guarde versão, cena, dispositivo e ordem com cada observação.'],
  ['A small pilot cannot establish general preference or production cost. Time the asset pipeline and measure the target hardware separately.',
   'Um piloto pequeno não estabelece preferência geral nem custo de produção. Cronometre a criação dos recursos e meça no aparelho de destino em separado.']);

pratica('alvo','freio','design/atraso#ensaio','','swink-7 swink-17',
  ['Make tuning the challenge','Faça do ajuste o desafio'],
  ['Swink proposed experiments in which changing a parameter could be play. This target exercise is our own.',
   'Swink propôs experiências em que alterar um parâmetro poderia virar brincadeira. Este desafio de pontaria é uma proposta do guia.'],
  ['Reset the track. Keep the press at 750 ms and move the wall to 16 m. With only two changes to B braking, try to stop within 0.25 m of the 8 m marker. Before each change predict which way the car will move.',
   'Restaure a pista. Mantenha 750 ms de gesto e leve a parede a 16 m. Com apenas duas mudanças no freio de B, tente parar a até 0,25 m da marca de 8 m. Antes de cada ajuste, preveja para que lado o carro vai.'],
  ['At 8 m/s² B stops exactly on target. Now shorten the press to 500 ms. Ask whether the brake should get stronger or weaker before trying again. Look for a correct prediction even if the exact setting is unavailable.',
   'A 8 m/s² B para na marca. Agora reduza o gesto para 500 ms. Antes de tentar de novo, pergunte se o freio deve ficar mais forte ou mais fraco. Observe se a previsão faz sentido mesmo que o ajuste exato esteja fora da escala.'],
  ['Matching A by copying its number can masquerade as learning. The second press length tests transfer.',
   'Copiar o número de A pode dar a impressão de aprendizado. A segunda duração testa se a relação foi entendida.']);

pratica('gesto','alcance','glossario#orcamento glossario#perfil','','swink-6',
  ['Check the cost of a finer gesture','Confira o custo de um gesto mais fino'],
  ['Swink’s 2008 discussion of richer responses to subtle gestures was speculative. Treat extra expressiveness as a hypothesis.',
   'Em 2008, Swink especulou sobre respostas mais ricas a gestos sutis. Trate o ganho de expressão como hipótese.'],
  ['Offer two ways to steer through narrow gates, a digital tap or a continuous thumb offset. Match peak speed and route. Allow either hand and a rest between short runs. Count intended lines that players can reproduce.',
   'Ofereça duas formas de atravessar portões estreitos, toque digital ou deslocamento contínuo do polegar. Iguale velocidade máxima e rota. Permita qualquer mão e descanso entre partidas curtas. Conte quantas trajetórias pretendidas a pessoa consegue repetir.'],
  ['Log missed gates and simulation time per step in ms. Ask about fatigue and unintended corrections. Keep fine steering optional if it opens new lines but costs effort or clarity.',
   'Registre portões perdidos e tempo de simulação por passo em ms. Pergunte sobre cansaço e correções involuntárias. Deixe a direção fina como opção se abrir trajetórias ao custo de esforço ou clareza.'],
  ['Sensor noise can produce many distinct inputs without creating useful choices. Test repeatability on the device.',
   'Ruído do sensor pode produzir muitas entradas diferentes sem criar escolhas úteis. Confira a repetibilidade no aparelho.']);
