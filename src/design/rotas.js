import { l } from '../textos.js';

export const titulo=l('Game design and engineering','Design e engenharia de jogos');
export const rotas=[
  ['atraso',l('The controls feel late','O comando demora a responder'),
    l('Replay one press. When did the game notice it, and when did the world change?','Repita um gesto. Quando o jogo o reconheceu? Quando o mundo mudou?'),
    'input lag control controls delay response brake timing latency slow comando demora demorou atraso resposta freio latencia lento passo game feel', 'pista'],
  ['controle',l('I keep missing the landing','Eu erro a curva ou o pouso'),
    l('Separate steering, jump timing and room to land.','Separe direção, tempo de salto e espaço para pousar.'),
    'miss missing landing turn steering jump controller camera dead zone drift air gravity erro errar curva pulo pouso salto controle camera zona morta gravidade'],
  ['impacto',l('The hit feels weak','O impacto parece fraco'),
    l('Keep the collision. Change the cue, the material or the cost.','Mantenha a colisão e varie o sinal, o material ou o custo.'),
    'hit feels weak contact impact polish shake collision feedback damage impacto fraco colisao tremor contato dano particulas'],
  ['economia',l('The economy stalls or runs away','A economia trava ou dispara'),
    l('Follow a purchase through twelve turns of production and spending.','Acompanhe uma compra ao longo de doze turnos de produção e gastos.'),
    'economy stalls resource growth feedback loops stock sink reinvestment balance economia recursos trava dispara crescimento estoque saldo producao reinvestimento ciclos', 'economia'],
  ['sorte',l('The average hides a long wait','A média esconde uma espera longa'),
    l('Compare a regular reward with a random one at the same average rate.','Compare um prêmio regular e um aleatório com a mesma frequência média.'),
    'luck chance probability progression balance fairness waiting time streak reward rng sorte azar premio recompensa espera sequencia probabilidade progressao balanceamento', 'sorte'],
  ['teste',l('Which version plays better?','Qual versão funciona melhor?'),
    l('Turn a hunch into a playtest the team can repeat.','Transforme um palpite num teste que a equipe possa repetir.'),
    'user research team prototype playtest testing players feel hypothesis equipe teste jogadores prototipo escolha versao melhor hipotese']
].map(([id,nome,resumo,chaves,lab])=>({id,nome,resumo,chaves,lab}));

export const rota=id=>rotas.find(r=>r.id===id);
export const entrada=capitulos=>`<nav class="entrada" aria-label="${titulo}">
  <a href="/design"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 7h20M2 17h20"/><path fill="var(--panel)" d="M6 4h5v6H6zM14 14h5v6h-5z"/></svg>${titulo} →</a>
  <div>${rotas.map(({id,nome,chaves,lab})=>`<a href="/design/${id}" data-chaves="${chaves}" data-indice="${capitulos(rota(id))}" data-lab="${lab||''}" data-nome="${nome}">${({pista:l('Braking','Frenagem'),economia:l('Economy','Economia'),sorte:l('Luck','Sorte')})[lab]||nome}</a>`).join('')}</div>
</nav>`;
