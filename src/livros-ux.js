// Base completa de "The Pocket Mentor for Video Game UX UI" (Simon Brewer, CRC Press, © 2025, 195 páginas).
// Organiza todos os 11 capítulos do livro em 8 módulos práticos de UX, Psicologia, Gestalt, Acessibilidade,
// Pesquisa/Playtesting, Representação de UI (Diegética/Espacial/Meta/HUD), Sistemas de UI e Carreira/Portfólio.

export const LIVRO_UX = {
  id: 'ux-ui',
  rota: 'livros/ux-ui',
  sigla: 'UX',
  categoria: 'ux',
  titulo: 'The Pocket Mentor for Video Game UX UI',
  subtitulo: 'Psicologia cognitiva, percepção Gestalt, acessibilidade, representação diegética, sistemas de HUD, design patterns e playtesting de interfaces para jogos',
  autor: 'Simon Brewer (Principal UI/UX Designer, Supermassive Games)',
  edicao: '1ª Edição (CRC Press / Routledge, © 2025 · ISBN 978-1-003-36711-6 · 11 capítulos · 195 páginas)',
  url: 'https://www.routledge.com/The-Pocket-Mentor-for-Video-Game-UX-UI/Brewer/p/book/9781032433974',
};

export const PARTES_UX = {
  fundacao: 'I · Fundação de UX e Psicologia do Jogador',
  processo: 'II · Pesquisa, Acessibilidade e Playtesting',
  interface: 'III · Craft Visual, Representação e Sistemas de UI',
};

export const CAPS_UX = [
  {
    id: 'ux-vs-ui-papeis',
    num: 1,
    parte: 'fundacao',
    paginas: 'Caps. 1–3 · pp. 1–27',
    pt: 'UX vs. UI, papéis de estúdio e pensamento centrado no jogador',
    en: 'UX vs. UI, Studio Roles & Player-Centered Mindset',
    foco: 'Fundação UX/UI',
    resumo: 'Desmistifica a diferença entre UX (como o jogador pensa, sente e resolve tarefas) e UI (os elementos visuais e interativos na tela), mapeia especializações de estúdio e apresenta a regra de ouro: "não é sobre você, é sobre o jogador".',
    secoes: [
      ['1.1–1.3', 'História é experiência · Desmistificando UX e UI', 'UX (Experiência do Usuário) governa fluxo, legibilidade mental, carga cognitiva e emoção antes, durante e depois do clique; UI (Interface de Usuário) materializa esse fluxo em telas, HUDs, ícones, tipografia, animações e feedback.'],
      ['2.1–2.2', 'A busca pelo unicórnio e especializações reais', 'Em estúdios grandes, UX Designer, UI Artist, UI Technical Designer (implementação em UMG/Unity UI), UI Motion Designer e Games User Researcher são especialidades distintas — em times indie uma pessoa usa vários chapéus, mas precisa separar as etapas.'],
      ['3.1–3.3', 'Mostrar vs. Contar e desconstrução crítica', 'Aprender UX/UI exige desmontar jogos reais: contar quantos cliques/botões separam o jogador da ação principal, anotar onde a atenção falha e praticar "Mostrar, não Contar" no lugar de paredes de texto.'],
    ],
    arquitetura: `Hierarquia de decisão em UX/UI de Jogos:
  Objetivo do Jogador (UX: o que precisa decidir agora?)
    ─▶ Fluxo & Wireframe (quantos passos, qual foco do controle?)
    ─▶ Interface Visual (UI: hierarquia, contraste, cor, ícone, movimento)
    ─▶ Validação (Playtest com jogadores reais que NÃO fizeram o jogo)`,
    decisoes: [
      ['Quando começar o UX de uma mecânica?', 'Na pré-produção junto ao game design — tentar "deixar bonito" (UI Art) um fluxo confuso no fim do projeto nunca conserta uma má experiência.'],
      ['Fricção em jogos vs. aplicativos comuns', 'Como cita Jordan DeVries (Jedi Team) no livro: *"Um jogo sem fricção é apenas um protetor de tela."* Remova a **fricção acidental** (menus confusos, textos ilegíveis) para que só reste a **fricção intencional** do desafio do jogo!'],
    ],
    armadilhas: 'Tratar UI como "pintura de última hora", projetar apenas para a memória muscular do próprio desenvolvedor ou copiar interfaces de apps web sem adaptar para controle, distância da TV e ritmo de ação.',
    busca: 'ux ui diferenca papeis estudio jogador friccao acidental intencional mostrar contar wireframe fluxo',
    fichas: ['foco', 'aa'],
    termos: ['cadencia', 'loop'],
    padroes: ['arquitetura-performance', 'state'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'psicologia-ux-leis',
    num: 2,
    parte: 'fundacao',
    paginas: 'Cap. 4 · pp. 28–46',
    pt: 'Psicologia de UX e Leis Cognitivas em Jogos',
    en: 'UX Psychology, Cognitive Load & Core Behavioral Laws',
    foco: 'Psicologia',
    resumo: 'Reúne as leis psicológicas que governam atenção, memória de trabalho e decisão sob pressão em jogos: Hick, Fitts, Miller, Tesler, Jakob, Von Restorff, Doherty (< 400 ms), modelos mentais, divulgação progressiva e efeito estética-usabilidade.',
    secoes: [
      ['4.1', 'Leis de Decisão e Ação: Hick, Fitts e Doherty', '**Lei de Hick:** tempo de decisão cresce logaritmicamente com o número de opções — reduza e agrupe escolhas em combate. **Lei de Fitts:** tempo para acertar um alvo depende da distância e do tamanho — botões frequentes (ou alvos de toque no celular) precisam ser grandes e próximos ao polegar. **Limiar de Doherty:** respostas acima de **400 ms** quebram a sensação de controle (exiba feedback imediato em < 100–400 ms).'],
      ['4.2', 'Memória de Trabalho: Miller, Tesler e Carga Cognitiva', '**Lei de Miller:** a memória de trabalho segura apenas ~5–7 blocos (*chunks*) simultâneos — agrupe inventários e HUDs em blocos escaneáveis. **Lei de Tesler (Conservação da Complexidade):** toda mecânica tem complexidade irredutível; absorva o máximo no sistema para aliviar o jogador, sem esconder decisões divertidas.'],
      ['4.3', 'Modelos Mentais, Jakob e Divulgação Progressiva', '**Lei de Jakob:** jogadores chegam com convenções aprendidas em outros jogos (engrenagem = opções, verde/vermelho, raridade cinza→verde→azul→roxo→dourado) — quebre convenções só quando houver ganho claro. **Divulgação Progressiva:** revele sistemas e botões gradualmente conforme o domínio do jogador cresce.'],
      ['4.4', 'Vieses Perceptivos: Von Restorff, Estética-Usabilidade, Peak-End e Posição Serial', '**Efeito Von Restorff:** o item que destoa visualmente é lembrado e visto primeiro (use para o CTA principal ou alerta crítico!). **Estética-Usabilidade:** interfaces polidas são percebidas como mais fáceis e toleradas com mais boa vontade. **Regra Pico-Fim** e **Efeito de Posição Serial:** lembramos melhor o primeiro item, o último item e o pico emocional da sessão.'],
    ],
    arquitetura: `Orçamento Cognitivo do Jogador sob Pressão:
  [ Memória de Trabalho: 4–7 chunks ] ──▶ Agrupe & limite opções (Miller + Hick)
  [ Resposta do Sistema: < 400 ms   ] ──▶ Feedback visual/sonoro imediato (Doherty)
  [ Convenções Prévias              ] ──▶ Respeite modelos mentais (Jakob)
  [ Atenção Seletiva                ] ──▶ 1 destaque dominante por tela (Von Restorff)`,
    decisoes: [
      ['Reconhecimento vs. Recordação', 'Sempre prefira reconhecimento visual (ícone do botão na tela + prévia da ação) a exigir que o jogador memorize 18 atalhos escondidos no manual.'],
      ['Como dosar Carga Cognitiva em jogos complexos (RPG/RTS)?', 'Aplique **Divulgação Progressiva**: esconda estatísticas secundárias atrás de tooltips/abas de detalhe e destrave painéis novos apenas após o jogador dominar o loop anterior.'],
    ],
    tabela: {
      titulo: 'Leis de Psicologia UX aplicadas diretamente a Jogos (Cap. 4)',
      colunas: ['Lei / Efeito', 'Mecanismo cognitivo', 'Aplicação prática em jogos'],
      linhas: [
        ['Lei de Hick', 'Mais opções = decisão mais lenta', 'Limitar rodas de armas/habilidades a 4–8 fatias agrupadas'],
        ['Lei de Fitts', 'Alvo maior e mais perto = acerto rápido', 'Botões ≥ 44–48 px na zona do polegar; cantos da tela no PC'],
        ['Lei de Miller', 'Memória segura ~5–7 blocos', 'Agrupar atributos do personagem em 3–4 grupos claros'],
        ['Limiar de Doherty', 'Atraso > 400 ms rompe engajamento', 'Confirmar cliques, compras e loads com resposta imediata'],
        ['Lei de Jakob', 'Usuários transferem hábitos de outros jogos', 'Usar ícones/raridades/atalhos padrão (engrenagem, Esc/B)'],
        ['Efeito Von Restorff', 'O elemento diferente captura o olhar', 'Destacar só 1 CTA primário ou alerta letal por momento'],
      ],
    },
    armadilhas: 'Despejar todos os sistemas e 15 indicadores no HUD nos primeiros 2 minutos, ignorar o efeito de sobrecarga cognitiva em combate ou reinventar ícones universais sem motivo.',
    busca: 'psicologia ux hick fitts miller tesler jakob doherty von restorff estetica usabilidade peak end carga cognitiva modelo mental divulgacao progressiva',
    fichas: ['foco'],
    termos: ['cadencia', 'loop'],
    padroes: ['command', 'state'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'gestalt-percepcao-visual',
    num: 3,
    parte: 'fundacao',
    paginas: 'Cap. 4 · pp. 47–55',
    pt: 'Teoria Gestalt, Percepção Visual e Princípios de UX',
    en: 'Gestalt Theory, Visual Perception & Core UX Principles',
    foco: 'Percepção Visual',
    resumo: 'Mostra como o cérebro agrupa e lê interfaces em milissegundos pelas leis da Gestalt (Proximidade, Similaridade, Continuidade, Fechamento e Figura-Fundo) combinadas a Affordance, Significadores, Hierarquia e Feedback.',
    secoes: [
      ['4.5.1', 'Emergência, Proximidade e Similaridade', '**Proximidade:** elementos perto uns dos outros são lidos como um mesmo grupo (munição colada ao ícone da arma, sem precisar de caixas pesadas!). **Similaridade:** cor, forma e tamanho iguais sinalizam mesma função (todos os botões destrutivos ou itens equipáveis compartilham a mesma linguagem).'],
      ['4.5.2', 'Continuidade, Fechamento e Figura-Fundo', '**Continuidade:** o olhar segue linhas e alinhamentos fluídos (guias de menu e trilhas de quest). **Fechamento (Closure):** o cérebro completa formas parciais permitindo ícones limpos e minimalistas. **Figura-Fundo:** separação nítida entre HUD/menu em primeiro plano e o caos 3D do cenário ao fundo (sombras suaves, placas translúcidas, desfoque).'],
      ['4.6', 'Princípios práticos: Affordance, Hierarquia, Feedback e Ergonomia', '**Affordance:** o visual deixa óbvio que algo pode ser clicado, arrastado ou girado. **Hierarquia:** tamanho, peso, contraste e posição guiam a ordem exata de leitura. **Feedback:** toda ação gera confirmação imediata (som + micro-animação + mudança de estado).'],
    ],
    arquitetura: `Leitura Instantânea pela Gestalt (sem poluir com bordas):
  [Barra HP] [Escudo]     <── Proximidade = estado de sobrevivência
  (espaço generoso)
  [Munição] [Granada]     <── Proximidade = estado ofensivo
  Placa escura sutil / blur atrás do HUD ──▶ Figura-Fundo em qualquer iluminação 3D`,
    decisoes: [
      ['Espaçamento vs. Caixas e bordas', 'Use primeiro **Proximidade** (espaço em branco) para agrupar dados no HUD em vez de desenhar molduras grossas em volta de cada número — reduz ruído visual e abre o mundo 3D.'],
      ['Legibilidade sobre cenas 3D dinâmicas', 'Um texto branco limpo some na neve ou contra o céu claro: garanta separação **Figura-Fundo** via *scrim* translúcido, contorno fino ou sombra suave consistente em todos os biomas.'],
    ],
    armadilhas: 'Espaçar itens igualmente em toda a tela (o jogador não sabe qual rótulo pertence a qual barra), colocar texto sem fundo de contraste sobre cenários 3D claros ou desenhar botões planos que parecem texto decorativo.',
    busca: 'gestalt proximidade similaridade continuidade fechamento closure figura fundo affordance hierarquia feedback percepcao visual hud',
    fichas: ['foco', 'aces', 'bloom'],
    termos: ['tom', 'hdr'],
    padroes: ['dirty-flag'],
    engine: ['motor-renderizacao'],
    prompt: 'ux-hud',
  },
  {
    id: 'pesquisa-acessibilidade-testes',
    num: 4,
    parte: 'processo',
    paginas: 'Cap. 5 · pp. 56–76',
    pt: 'Pesquisa, Acessibilidade Universal, Wireframes e Playtesting',
    en: 'UX Research, Accessible Design, Prototyping & Playtesting',
    foco: 'Processo e Acessibilidade',
    resumo: 'Detalha o ciclo de UX antes de abrir o Photoshop: pesquisa competitiva e personas, acessibilidade desde o primeiro dia ("Acessibilidade é para todos"), wireframing/prototipagem de baixa fidelidade e playtesting de usabilidade sem induzir respostas.',
    secoes: [
      ['5.1–5.2', 'Etapas de design, Pesquisa e Personas', 'Ciclo iterativo: **Pesquisa & Planejamento → Ideação & Wireframes → Prototipagem → Playtest → Refino**. Personas baseadas em dados reais (motivações, plataforma, tempo de sessão) e análise competitiva evitam projetar no escuro.'],
      ['5.3', 'Design Acessível ("Acessibilidade é para todos")', 'Cobre 4 pilares de acessibilidade em jogos: **Visual** (contraste WCAG, modos para daltonismo/CVD, escala de fonte e alto contraste), **Auditiva** (legendas com identificador de falante, legendas direcionais/visuais de SFX críticos), **Motora** (remapeamento completo de botões, alternar "segurar vs. tocar", assistência de mira/QTE) e **Cognitiva** (dificuldade granular, lembretes de objetivo, redução de movimento).'],
      ['5.4', 'Ideação, User Flows, Wireframes e Protótipos', 'Desenhe **User Flows** (fluxo tela a tela) e **Wireframes em caixa cinza** antes de qualquer arte final — barato para jogar fora e refazer 5 vezes em 1 dia. Protótipos clicáveis (Figma/engine) testam navegação real com controle/toque antes de programar o menu final.'],
      ['5.5–5.6', 'Playtesting de Usabilidade e a Realidade de UX', 'Observe jogadores reais em silêncio (técnica *think-aloud*) sem dar dicas: se 3 de 5 testadores travam no mesmo botão, a interface falhou — não o jogador! Combine observação qualitativa com telemetria (onde abandonam, quantas vezes erram o menu).'],
    ],
    arquitetura: `Ciclo de UX (barato para errar cedo, caro para consertar tarde):
  Pesquisa & Personas ─▶ User Flow ─▶ Wireframe Cinza ─▶ Protótipo Navegável
        ▲                                                        │
        └────────── Ajustar fluxo ◀── Playtest (observar calado!) ◀┘`,
    decisoes: [
      ['Quando projetar acessibilidade?', 'No dia 1 da arquitetura de UI (escala de texto, remapeamento HID, redundância de ícone+cor). Tentar enxertar acessibilidade no mês final quase sempre resulta em corte por falta de tempo.'],
      ['Como evitar viés no playtest?', 'Nunca diga "clique ali no canto" nem pergunte "você gostou desse menu?". Dê uma tarefa realista ("equipe a armadura melhor e salve o jogo") e observe exatamente onde o olhar e o cursor hesitam.'],
    ],
    armadilhas: 'Pular direto para mockups finais bonitos sem validar fluxo/wireframe, depender só da opinião do time interno ou tratar acessibilidade como um item opcional de pós-lançamento.',
    busca: 'ux pesquisa personas acessibilidade daltonismo cvd wcag legendas remapeamento motor cognitivo wireframe user flow prototipo playtest usabilidade',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['command', 'state'],
    engine: ['entrada-hid', 'depuracao-profiling'],
    prompt: 'acessibilidade',
  },
  {
    id: 'representacao-ui-atencao',
    num: 5,
    parte: 'interface',
    paginas: 'Cap. 6 · pp. 77–95',
    pt: 'Representação de UI (Diegética/Meta/Espacial/HUD) e Atenção',
    en: 'UI Representation Matrix, Attention & Visual Direction Routes',
    foco: 'Craft de UI',
    resumo: 'Cobre a matriz clássica dos 4 tipos de representação de UI em jogos (Não-Diegética, Diegética, Espacial e Meta), plataforma (TV 10-ft vs. PC vs. Mobile), foco de atenção/UFOV/cegueira por desatenção, canais de interface e definição de Direção Visual (Route).',
    secoes: [
      ['6.1–6.3', 'Forma vs. Função, Plataforma e Princípios de Design Visual', 'Função legível primeiro, estética potencializando a função. **Conheça sua plataforma:** TV a 3 metros (fontes grandes, navegação 100% gamepad, *safe areas*), PC (cursor preciso, atalhos, telas ultrawide) e Mobile (zonas de polegar, toques ≥ 44 px, entalhes/notches e uso com uma mão).'],
      ['6.4', 'A Matriz de Representação de UI (4 Quadrantes)', 'Cruza dois eixos — **Existe na ficção do mundo?** × **Existe no espaço 3D?** — gerando: **Não-Diegética** (HUD tradicional fora do mundo), **Diegética** (existe no mundo e na ficção: coluna de vida na armadura em *Dead Space*, relógio/mapa físico), **Espacial** (no espaço 3D mas fora da ficção: barra de vida flutuando sobre inimigo, contorno de objeto) e **Meta** (na ficção mas colada na tela 2D: sangue na borda da lente, condensação no visor).'],
      ['6.5', 'Atenção, UFOV e Cegueira por Desatenção', 'Explica o **Holofote da Atenção** (*Attentional Spotlight*), atenção **endógena** (voluntária) vs. **exógena** (capturada por movimento/som), **Campo de Visão Útil (UFOV)** — em combate intenso a visão periférica encolhe drasticamente! — e **Cegueira por Desatenção** (o jogador ignora um texto piscando no canto se o olho estiver travado no chefe no centro!).'],
      ['6.6–6.7', 'Canais de Interface e Criação de Rota Visual (Style Guide)', 'Estrutura dos 5 canais (**Start Screen**, **Frontend Menus**, **Settings/Options**, **HUD** e **In-Game Overlays**) e o método de criação de direção visual (**Route**: Nome, Slogan, Pilares, Execução, Mood Boards, Style Guide, Previs e a *Regra do Legal* equilibrada pela legibilidade).'],
    ],
    arquitetura: `Matriz de Representação de UI (Fagerholt & Lorentzon / Brewer Cap. 6):
                        No espaço 3D?
                    NÃO               SIM
  Na ficção?  NÃO  [ Não-Diegética ] [ Espacial      ]  (HUD 2D · Barras sobre NPCs)
              SIM  [ Meta          ] [ Diegética     ]  (Sangue na lente · Visor/Pip-Boy)`,
    decisoes: [
      ['Quando usar UI Diegética vs. Não-Diegética?', 'UI Diegética maximiza imersão (terror, simulação, VR), mas exige leitura mais lenta e cuidado extremo com legibilidade/acessibilidade; jogos competitivos/rápidos preferem HUD Não-Diegético nítido perto do centro de ação (UFOV).'],
      ['Como vencer a Cegueira por Desatenção em combate?', 'Traga alertas vitais para perto do centro (ou ao redor do retículo/personagem via UI Espacial/Meta) combinados com pista sonora — nunca dependa de uma mensagem discreta no canto superior esquerdo durante um chefe!'],
    ],
    tabela: {
      titulo: 'Os 4 Tipos de Representação de UI em Jogos (Cap. 6)',
      colunas: ['Tipo', 'Na ficção?', 'No espaço 3D?', 'Exemplos reais', 'Trade-off principal'],
      linhas: [
        ['Não-Diegética', 'Não', 'Não (2D tela)', 'Barra de HP clássica, minimapa, inventário', 'Máxima clareza e rapidez; reduz imersão pura'],
        ['Diegética', 'Sim', 'Sim (no mundo)', 'Coluna de vida em Dead Space, Pip-Boy, painel do carro', 'Imersão extrema; mais difícil de ler/escalar'],
        ['Espacial', 'Não', 'Sim (no mundo)', 'Números de dano, setas no chão, contorno de alvo', 'Mantém o olho no centro da ação (UFOV)'],
        ['Meta', 'Sim', 'Não (2D tela)', 'Sangue/gelo na borda da tela, trincas no capacete', 'Comunica estado visceral sem números; baixa precisão'],
      ],
    },
    armadilhas: 'Colocar avisos críticos fora do UFOV do jogador, forçar UI diegética ilegível onde precisão importa ou esquecer zonas seguras de TV (*overscan*) e *notches* de celulares.',
    busca: 'ui representacao diegetica nao diegetica espacial meta hud ufov campo visao util cegueira desatencao inattentional blindness plataforma tv mobile style guide',
    fichas: ['foco', 'aa', 'bloom'],
    termos: ['cadencia', 'tom'],
    padroes: ['state', 'observer'],
    engine: ['motor-renderizacao', 'entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'sistemas-ui-padroes',
    num: 6,
    parte: 'interface',
    paginas: 'Cap. 7 · pp. 96–107',
    pt: 'Sistemas de UI, Foco de Controle e Design Patterns de Menus',
    en: 'UI Systems, Gamepad Focus Management & Menu Design Patterns',
    foco: 'Arquitetura de UI',
    resumo: 'Entra na engenharia prática de interfaces em jogos: Gerenciador de Menus (pilha), Sistema de Foco para gamepad/teclado, gerenciamento de entrada e catálogo completo dos padrões de UI (Radial, Abas, Grade, Cruz, Cards, Modais, Sliders).',
    secoes: [
      ['7.1', 'Arquitetura de Sistemas de UI: Menu Manager & Focus System', '**Menu Manager** gerencia pilha de telas, transições e pausas sem empilhar modais conflitantes. **Focus System** garante que controle/teclado sempre saibam qual botão está focado, restaurando o foco anterior ao fechar um submenu e trocando ícones de prompt dinamicamente ao alternar mouse ↔ gamepad!'],
      ['7.2.1', 'Textos, Botões, Estados e Barras de Progresso', 'Todo componente interativo precisa de **estados visuais inequívocos**: Padrão, Hover/Foco (alto contraste para gamepad!), Pressionado, Selecionado/Ativo e Desabilitado — sem depender só de cor. Barras de progresso devem indicar escala, preenchimento e feedback ao ganhar/perder valor.'],
      ['7.2.2', 'Padrões de Menus para Controle, Mouse e Toque', 'Guia de escolha: **Radial Menu** (rápido com analógico em combate, 4–8 fatias), **Tab Menu** (alternar categorias com L1/R1), **Grid Menu** (inventários/lojas — atenção à navegação D-pad), **Cross Menu** (acesso rápido pelo D-pad), **Accordion/Dropdown** (melhor no mouse, cuidado em controles), **Cards**, **Modais**, **Notificações (toasts)**, **Sliders/Steppers** e **Toggles**.'],
    ],
    arquitetura: `Arquitetura de Sistema de UI Robusto:
  Input Manager (detecta Mouse / Teclado / Gamepad / Toque ao vivo)
    ─▶ Menu Stack Manager (Push Modal / Pop & Restaurar Foco Anterior)
    ─▶ Focus Graph (navegação explícita Up/Down/Left/Right — nunca perder foco!)
    ─▶ Component States (Idle | Focus | Pressed | Active | Disabled)`,
    decisoes: [
      ['Radial Menu vs. Grid Menu em controles?', 'Use **Radial Menu** para seleções rápidas em tempo real (armas/consumíveis com o analógico); use **Grid + Abas (L1/R1)** para inventários grandes pausados com ordenação/filtro.'],
      ['Por que o Focus System quebra em tantos jogos?', 'Quando um item da lista é removido ou um modal fecha sem restaurar o ponteiro de foco, o jogador no controle fica preso sem conseguir mover nada — trate foco como máquina de estados com fallback garantido!'],
    ],
    armadilhas: 'Projetar menus de console como se fossem páginas web com mouse (cursor virtual lento no analógico!), deixar o foco sumir ao deletar um item de lista ou esquecer de trocar os glifos de botão ao mudar de controle.',
    busca: 'sistemas ui menu manager focus system foco gamepad controle padroes radial menu tab grid cross menu modal toast slider toggle estados botao',
    fichas: ['foco'],
    termos: ['fsm', 'loop'],
    padroes: ['state', 'command', 'observer'],
    engine: ['entrada-hid'],
    prompt: 'ux-hud',
  },
  {
    id: 'cor-tipografia-icones-movimento',
    num: 7,
    parte: 'interface',
    paginas: 'Cap. 7 · pp. 108–125',
    pt: 'Cor, Daltonismo (CVD), Tipografia, Iconografia, Movimento e Áudio de UI',
    en: 'Color, CVD Accessibility, Typography, Icons, UI Motion & Audio',
    foco: 'Visual e Acessibilidade',
    resumo: 'Reúne o guia de sobrevivência visual e sensorial de UI: teoria de cor e daltonismo (nunca cor sozinha!), tipografia escalável com folga de +40% para localização, iconografia inequívoca, layout/grades, micro-animações funcionais e áudio acessível de UI.',
    secoes: [
      ['7.3', 'Teoria de Cor, Contraste e Daltonismo (CVD)', 'Limite a paleta funcional de UI a **2–4 cores** com significado semântico consistente (evite carnaval de cores). Para **Deficiência de Visão de Cores (CVD)** — protanopia, deuteranopia, tritanopia — **nunca transmita informação só pela cor**: combine sempre cor + forma/ícone + padrão/texto + opção de paletas customizáveis!'],
      ['7.4', 'Tipografia, Escala e Buffer de +40% para Localização', 'Tipografia é a voz da interface: combine no máximo 2 famílias (título expressivo + corpo ultra-legível sem serifa), evite texto minúsculo na TV/mobile, considere dislexia (espaçamento generoso, evitar caixas altas longas) e reserve **+40% de espaço extra** nos botões/caixas para idiomas mais longos (alemão, português, russo).'],
      ['7.5–7.6', 'Iconografia e Layout', 'Ícones cruzam barreiras de idioma, mas ícones abstratos inventados confundem: apoie ícones novos com rótulos/tooltips na introdução, mantenha traço e grade consistentes, respeite *safe zones* de 5–10% nas bordas e alinhamento rigoroso em grade.'],
      ['7.7–7.9', 'Animação de UI, Áudio de UI e Workflow de Produção', '**Animação funcional:** comunica transição de estado, continuidade espacial (*cloning*/morph entre cards) e profundidade (desfoque do fundo), nunca travando o input do jogador com animações lentas de 1 segundo! **Áudio de UI:** reforça hover, confirmação, erro e alertas — sempre com equivalente visual para jogadores surdos. **Workflow:** convenções de nomes (`T_`, `BG_`, `IC_`), atlases enxutos e controle de memória de texturas de UI.'],
    ],
    arquitetura: `Checklist de Sobrevivência Visual de UI:
  Cor:         2–4 cores funcionais · Contraste ≥ 4.5:1 · Redundância Forma + Ícone (CVD!)
  Tipografia:  Corpo legível em 10-ft TV & 390px Mobile · +40% buffer de localização
  Movimento:   120–240 ms responsivos · Input interrompível · Respeita reduced-motion
  Áudio + Vis: Toda pista sonora crítica tem indicador visual equivalente`,
    decisoes: [
      ['Velocidade ideal de animações de UI?', 'Transições de menu e hover devem ser rápidas e interrompíveis (120–250 ms): se o jogador já apertou o próximo botão, cancele/aceite o input na hora — jamais bloqueie navegação esperando uma animação acabar!'],
      ['Texturas de UI na VRAM', 'Empacote ícones em atlases comprimidos e use *9-slice scaling* para painéis em vez de salvar dezenas de fundos 4K crus que devoram VRAM no celular.'],
    ],
    tabela: {
      titulo: 'Padrões de Redundância e Segurança em UI de Jogos (Cap. 7)',
      colunas: ['Elemento', 'Erro comum', 'Regra de ouro (Brewer)'],
      linhas: [
        ['Cor & CVD', 'Aliado verde vs. inimigo vermelho sem forma', 'Sempre parear cor + ícone/forma distinta + paletas CVD'],
        ['Tipografia', 'Botão justo ao texto em inglês', 'Reservar +40% de largura/buffer para localização + escala'],
        ['Ícones', 'Símbolo abstrato sem explicação', 'Silhueta simples + rótulo/tooltip na primeira aparição'],
        ['Animação UI', 'Menu bloqueia input por 0,8 s ao abrir', '120–240 ms, cancelável, reduzida sob prefers-reduced-motion'],
      ],
    },
    armadilhas: 'Usar apenas vermelho/verde para aliados/inimigos, estourar botões em alemão/português por falta de buffer de 40%, bloquear cliques durante animações de menu ou salvar sprites de UI gigantes sem 9-slice/atlas.',
    busca: 'cor teoria contraste daltonismo cvd tipografia localizacao 40% dislexia iconografia layout safe zone animacao ui audio workflow 9-slice atlas',
    fichas: ['aces', 'aa', 'foco'],
    termos: ['tom', 'mip-streaming'],
    padroes: ['flyweight', 'state'],
    engine: ['motor-renderizacao', 'sistema-audio'],
    prompt: 'acessibilidade',
  },
  {
    id: 'critica-portfolio-equipe-ux',
    num: 8,
    parte: 'processo',
    paginas: 'Caps. 8–11 · pp. 126–174',
    pt: 'Crítica de UI, Documentação de Processo e Colaboração em Equipe',
    en: 'UI Critique, Process Documentation & Cross-Discipline Collaboration',
    foco: 'Colaboração e Qualidade',
    resumo: 'Fecha o livro mostrando como documentar decisões de UX/UI (mostrar o *porquê* — fluxos, wireframes, iterações e testes — não só telas finais bonitas), receber feedback sem ego e colaborar com designers, artistas e engenheiros.',
    secoes: [
      ['8.1–8.4', 'Documentar o processo, não só o resultado', 'Um estudo de caso sólido (e uma boa spec para engenheiros/LLMs!) mostra o problema do jogador, o User Flow, o wireframe, as restrições da plataforma, o que falhou no playtest e a solução final implementada.'],
      ['9–11', 'Crítica construtiva, colaboração e impacto de UX/UI', 'UX/UI é o tradutor entre mecânicas do game designer, restrições de performance do engenheiro e direção de arte — boa comunicação, especificações claras de estados/margens e empatia com o jogador elevam o jogo inteiro.'],
    ],
    arquitetura: `Spec de UI clara para Engenheiros e Agentes IA:
  1. Problema do jogador & contexto (combate / pausa / mobile / controle)
  2. Estados do componente (Idle, Focus, Pressed, Disabled, Empty, Error)
  3. Hierarquia de dados, contraste CVD & buffer de +40% localização
  4. Critério de aceite testável no playtest`,
    decisoes: [
      ['Como entregar specs de UI para implementação sem retrabalho?', 'Entregue fluxo de telas + lista completa de estados (incluindo erro, vazio e textos longos) + mapa de navegação de foco antes de começar a programar.'],
    ],
    armadilhas: 'Projetar apenas o "caso feliz" (1 item no inventário, nome curto em inglês, conexão perfeita) e descobrir tarde demais que estados vazios, nomes longos e erros quebram o layout inteiro.',
    busca: 'critica ui documentacao spec portfolio estudo de caso colaboracao estados vazio erro fluxo',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['arquitetura-performance'],
    engine: ['arquitetura-runtime'],
    prompt: 'ux-hud',
  },
];

export const MAP_UX = Object.fromEntries(CAPS_UX.map(c => [c.id, c]));
