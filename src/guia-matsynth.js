import fs from 'node:fs';
import { pagina } from './guia.js';
import { l } from './textos.js';

export const versao='5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18';
export const receita=nome=>fs.readFileSync(new URL('../render/matsynth/'+nome+'.preset',import.meta.url),'utf8').trim();
export const link=(url,nome)=>`<a href="${url}" target="_blank" rel="noopener">${nome} ↗</a>`;
export const codigo=(arq,nome)=>link('https://github.com/xirtus/Matsynth/blob/'+versao+'/'+arq,nome);
export const bloco=(texto,nome)=>`<div class="ped"><pre>${texto}</pre><button type="button" class="cop" data-codigo>${l('Copy','Copiar')} ${nome}</button><span role="status"></span></div>`;
export const botoes=(chave,rotulo,opcoes)=>`<div class="opcoes" role="group" aria-label="${rotulo}">${opcoes.map(([v,t],i)=>`<button type="button" data-chave="${chave}" value="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div>`;

const motores=[
  ['unreal','Unreal Engine',`<p>Importe a cor com sRGB e conecte a Base Color. Em ${link('https://dev.epicgames.com/documentation/unreal-engine/texture-asset-editor-in-unreal-engine','Texture Asset Editor')}, use Normalmap e marque Flip Green Channel para converter a normal +Y do Matsynth para a convenção DirectX. Confira se a importação já fez a conversão.</p>
  <p>Use Roughness com dados lineares e Metallic em zero. Para ${link('https://dev.epicgames.com/documentation/en-us/unreal-engine/using-texture-masks-in-unreal-engine','combinar máscaras')}, desligue sRGB e ligue explicitamente o canal escolhido. Teste o piso em um plano de 200 cm com uma repetição de UV. Crie instâncias do material para trocar os conjuntos seco e molhado.</p>`],
  ['unity','Unity',`<p>No URP Lit, envie a cor para Base Map com sRGB. Importe a normal como Normal Map, mantenha +Y e teste a direção com luz lateral. Use ${link('https://docs.unity3d.com/ScriptReference/TextureImporterSettings-flipGreenChannel.html','Flip Green Channel')} apenas se for necessário inverter Y.</p>
  <p>No fluxo Metallic, selecione a origem Metallic Alpha para Smoothness. Ao ${link('https://docs.unity3d.com/Manual/urp/shaders-in-universalrp-channel-packed-texture.html','empacotar canais')}, grave R = 0 para pedra, G = 1 se usar a mesma textura para oclusão sem mapa e A = 1 − rugosidade. Ajuste o multiplicador para 1. Importe a máscara como ${link('https://docs.unity3d.com/Manual/LinearRendering-LinearTextures.html','dados lineares')}. Confira o shader ativo antes de reaproveitar esse arquivo em outro pipeline.</p>`],
  ['godot','Godot',`<p>Em ${link('https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html','StandardMaterial3D')}, coloque a cor em Albedo, ative Normal Map com a normal OpenGL +Y e ligue a textura cinza a Roughness. Deixe Metallic em zero. Se vier de outra fonte com Y invertido, veja ${link('https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html','Normal Map Invert Y')}.</p>
  <p>Com ${link('https://docs.godotengine.org/en/stable/classes/class_ormmaterial3d.html','ORMMaterial3D')}, crie outra imagem linear com oclusão em R (1 na ausência), rugosidade em G e metalicidade em B. Em um piso de 8 m, use quatro repetições de 2 m em cada eixo.</p>`],
  ['three','Three.js',`<p>No ${link('https://threejs.org/docs/pages/MeshStandardMaterial.html','MeshStandardMaterial')}, use <code>map</code> com <code>THREE.SRGBColorSpace</code>. Mantenha <code>normalMap</code> e <code>roughnessMap</code> em ${link('https://threejs.org/manual/pages/color-management.html','NoColorSpace')}. Use +Y, <code>roughness = 1</code> e <code>metalness = 0</code>. O shader lê rugosidade em G e metalicidade em B quando há mapa.</p>
  <p>Aplique <code>THREE.RepeatWrapping</code> em S e T e o mesmo <code>repeat.set(4, 4)</code> nos três mapas para cobrir 8 m com o piso. Se usar <code>displacementMap</code>, subdivida a malha e calibre escala e deslocamento do zero. O contorno pode mudar sem que a colisão acompanhe.</p>`]
];

export function matsynth(estilo){
  return pagina('matsynth','Matsynth',estilo,`
  <nav class="atalhos" aria-label="Neste guia"><a href="#gerar">Gerar mapas</a><a href="#motores">Engines</a><a href="/prompts#matsynth">Prompt →</a></nav>
  <section id="amostra" aria-label="Comparar materiais do Matsynth">
    <div class="quadro">
      <canvas width="512" height="512" role="img" aria-label="Piso seco, semente 17"></canvas>
      <div class="aviso"><div role="status"></div><button id="tentar" hidden>Tentar de novo</button><noscript>Ative o JavaScript para testar os mapas.</noscript></div>
    </div>
    <div class="ajustes">
      ${botoes('tipo','Material',[['piso','Piso seco'],['chuva','Molhado'],['casca','Casca']])}
      <div class="linha"><span>Mapa</span><a hidden id="png" target="_blank" rel="noopener">Abrir PNG original ↗</a></div>
      ${botoes('mapa','Mapa',[['final','Final'],['diff','Cor'],['nor_gl','Normal'],['rough','Rugosidade'],['disp','Altura']])}
      <p id="repare"></p>
      <div id="orientacao">
        <div class="linha"><label for="luz">Luz <span aria-hidden="true" id="direcao">→</span></label><output for="luz" id="graus">135°</output><button id="girar">Girar luz</button></div>
        <input type="range" id="luz" min="0" max="359" value="135" aria-describedby="repare">
      </div>
      <div class="linha"><span>Largura visível</span><strong id="largura">2 m</strong></div>
      ${botoes('escala','Área visível',[['1','1 placa'],['0.5','De perto'],['2','2 × 2'],['4','4 × 4']])}
      <div class="linha base"><span>Semente</span>${botoes('seed','Semente',[['17','17'],['83','83']])}<button id="reiniciar">Reiniciar</button></div>
    </div>
  </section>
  <p class="nota">Mapas pré-gerados no Matsynth · 512 × 512 px · Luz simulada no navegador</p>
  <div class="leitura">
    <h2>Por que a água fica nas juntas?</h2>
    <p>Escolha Molhado e abra Rugosidade. As faixas escuras seguem as depressões entre as pedras. Volte a Final e gire a luz. Na casca, acompanhe como a luz troca de lado ao longo dos sulcos.</p>
    <p>O ${link('https://github.com/xirtus/Matsynth/tree/'+versao,'Matsynth de xirtus')} é um gerador de materiais escrito em Rust. A receita descreve como a superfície se formou. Isso permite mudar a chuva sem redesenhar as pedras. Há também um conjunto de dados chamado MatSynth, de outro projeto.</p>
    <p>No ${codigo('src/masonry.rs#L208','piso')}, o programa assenta fiadas, lasca cantos, desgasta a face e preenche pontos baixos com água. Na ${codigo('src/bark.rs#L187','casca')}, o tronco engrossa e as placas largas racham primeiro. Fendas antigas ficam mais profundas. O <a href="/t/ruido">ruído</a> ajuda a variar os detalhes. As regras de formação ligam esses detalhes à forma e à cor.</p>
    <details><summary>Quanto chove com wet 0.75?</summary>
      <p>O número escolhe um nível de água. O ${codigo('src/masonry.rs#L271-L276','cálculo')} ordena as alturas e usa 0,75 × 0,35 da lista, perto do percentil 26. Onde o relevo está abaixo desse nível, a ${codigo('src/masonry.rs#L308-L319','superfície fica plana')}. Com 1,5 mm de água ou mais, a rugosidade chega a 0,05. A cor escurece também na faixa úmida ao redor. Esse modelo serve para criar uma aparência de chuva sem simular o escoamento.</p>
    </details>
    <h2>Quatro mapas para uma superfície</h2>
    <p>Escolha Cor, Normal, Rugosidade ou Altura para abrir o PNG original. O desenho é plano. A luz gira a 28° acima do plano, em relação ao centro da placa. Calculamos uma parcela difusa pela direção da normal e aproximamos o reflexo pela rugosidade. A água aqui não reflete objetos da cena. Veja como funciona um <a href="/t/pbr">material PBR</a>.</p>
    <dl class="canais">
      <dt>Cor</dt><dd><code>diff</code> traz a cor de base em sRGB, com 8 bits por canal. A receita usa cores lineares. É na gravação do PNG que ocorre a conversão.</dd>
      <dt>Normal</dt><dd><code>nor_gl</code> codifica em RGB a inclinação calculada pela diferença de altura entre vizinhos. Usa o espaço tangente da superfície, com Y positivo para cima. O <a href="/t/normal">relevo aparente</a> muda com a luz, mas a borda continua reta.</dd>
      <dt>Rugosidade</dt><dd><code>rough</code> vai de liso a áspero em cinza de 8 bits. As áreas claras espalham o reflexo. Para um controle de lisura, use <code>1 − roughness</code>.</dd>
      <dt>Altura</dt><dd><code>disp</code> guarda 16 bits em cinza, normalizados entre os extremos de cada amostra. A prévia usa 8 bits. Para recuperar metros, registre mínimo e máximo antes de normalizar. Compare <a href="/t/parallax">paralaxe</a> com <a href="/t/deslocamento">deslocamento real</a>.</dd>
    </dl>
    <p>Importe normal, rugosidade e altura como dados lineares. A ${codigo('src/material.rs#L32-L96','saída padrão')} não traz metalicidade. Use zero para estas amostras. A opção ${codigo('src/bin/matsynth.rs#L62-L86','--stack')} cria máscaras adicionais, como cavidade e porosidade. Uma <a href="/t/splat">máscara de mistura</a> pode restringir o molhado à área exposta à chuva.</p>
    <h2 id="gerar">Reproduza as amostras</h2>
    <p>Use Rust com Cargo e Git, em uma pasta vazia. A revisão testada foi ${codigo('Cargo.toml','5a34614')}. Confira o manifesto, as dependências e o script de compilação antes de compilar. O teste usou Rust 1.100.1 e dependências já baixadas.</p>
    ${bloco(`git clone https://github.com/xirtus/Matsynth.git
cd Matsynth
git checkout --detach ${versao}
cargo build --release --locked --bin matsynth -j 3`,'comandos')}
    <p>Salve as receitas abaixo na raiz dessa cópia. O campo <code>scan</code> dá nome aos arquivos de saída. Para gerar estas duas amostras, você não precisa de fotos.</p>
    ${['piso','casca'].map(k=>`<details><summary>${k}.preset</summary>${bloco(receita(k),'receita')}</details>`).join('')}
    ${bloco(`target/release/matsynth preset piso.preset --size 512 --out seco
target/release/matsynth preset casca.preset --size 512 --out arvore
target/release/matsynth oracle piso.preset --size 512 --out teste`,'comandos')}
    <p>Em outra cópia do piso, troque <code>wet 0</code> por <code>wet 0.75</code> e escolha outra pasta de saída. Para mudar as pedras, troque <code>seed 17</code> por <code>seed 83</code>. A semente é o número de partida das escolhas do gerador. Guarde também a receita, a resolução e a versão do programa. O comando ${codigo('src/bin/matsynth.rs#L42-L61','preset')} lê a semente do arquivo. Conferimos que passar <code>--seed 83</code> só na linha de comando manteve os mapas da semente 17.</p>
    <p><code>size_m</code> é a largura em metros. Uma placa de piso cobre 2 m por lado, com cerca de 3,9 mm por pixel. A casca cobre 1 m. Mudar a repetição das <a href="/glossario#uv">UV</a> estica o resultado. Para gerar mais detalhes com a mesma medida, aumente <code>--size</code> e confira as normais.</p>
    <p>No primeiro piso, as juntas tomaram a placa inteira. A ${codigo('src/masonry.rs#L169-L179','distância até a borda')} fica limitada pelo raio do canto. Nesta receita, com raio zero, até o centro caiu na faixa de argamassa. Fixamos <code>corner 22</code> para <code>joint_w 4.5</code>. Confira sempre a imagem antes de repetir o processo em lote.</p>

    <h2 id="medidas">O que medimos</h2>
    <p>Compilar o executável levou 137,85 s no Mac com Apple Silicon, sem o recurso opcional de GPU. A tabela mostra uma execução de cada receita, em CPU, com outros trabalhos no Mac. A coluna Gerar vem do relógio interno do programa. O total inclui iniciar o processo, preparar os mapas derivados, codificar e gravar os arquivos.</p>
    <table><caption>Semente 17 · 512 × 512 · quatro PNGs</caption>
      <thead><tr><th>Amostra</th><th>Gerar</th><th>Total</th><th>PNG</th></tr></thead>
      <tbody><tr><td>Casca</td><td>1,44 s</td><td>1,88 s</td><td>1,49 MB</td></tr>
      <tr><td>Seco</td><td>3,32 s</td><td>6,40 s</td><td>1,14 MB</td></tr>
      <tr><td>Molhado</td><td>0,85 s</td><td>0,90 s</td><td>0,99 MB</td></tr></tbody>
    </table>
    <p>Houve variação entre execuções. A segunda casca levou 0,36 s para crescer. No segundo piso seco foram 3,79 s. Não use a diferença entre seco e molhado para prever velocidade. Ao repetir a semente 17, os 12 arquivos tiveram o mesmo SHA-256. Com a semente 83, os 12 mudaram.</p>
    <details><summary>Quanto pesa cada mapa?</summary>
      <table><caption>Bytes em disco · semente 17</caption>
        <thead><tr><th>Mapa</th><th>Casca</th><th>Seco</th><th>Molhado</th></tr></thead>
        <tbody><tr><td>Cor</td><td>382.233</td><td>271.616</td><td>287.476</td></tr>
        <tr><td>Normal</td><td>524.916</td><td>293.538</td><td>226.564</td></tr>
        <tr><td>Rugosidade</td><td>86.999</td><td>94.057</td><td>88.232</td></tr>
        <tr><td>Altura</td><td>491.186</td><td>479.748</td><td>384.628</td></tr></tbody>
      </table>
      <p>As receitas usadas tinham de 241 a 278 bytes, sem contar o gerador. Enviar só parâmetros exige portar ou instalar o gerador no destino e pagar o custo de síntese. Para a primeira tela de um jogo, prepare os arquivos antes e carregue apenas os canais visíveis. Aqui a altura chega quando você abre esse mapa.</p>
      <p>O PNG economiza transferência. A memória depende do formato depois da leitura. Por exemplo, três texturas RGBA8 de 512² sem compressão ocupariam 3 MiB sem mips e cerca de 4 MiB com a cadeia completa. Isso é uma conta de armazenamento, sem incluir as cópias do navegador. Compare o tempo de leitura, a decodificação, o envio à GPU e o custo de amostrar cada textura no aparelho.</p>
    </details>
    <p>O comando ${codigo('src/bin/matsynth.rs#L91-L148','oracle')} gerou iluminação a 10° e 20° e um mosaico 2 × 2. Dividimos o salto médio de altura na emenda pelo salto médio no interior. Na semente 17, horizontal e vertical deram 1,15 e 1,13 na casca, 0,47 e 0,54 no piso seco e 0,95 e 0 no molhado. Na última borda, a lâmina d’água nivelou a junta. Mesmo com a emenda discreta, as mesmas pedras e os mesmos nós voltam a cada quadrado. ${codigo('src/stack.rs#L146-L165','Como calcular a razão')}</p>

    <h2 id="motores">Leve os mapas para o jogo</h2>
    <p>Comece com um plano na medida da receita, uma luz lateral e a câmera parada. Ao girar a luz, o lado iluminado de cada junta deve mudar de forma coerente com a altura. Se virar uma saliência, verifique a convenção da normal, a orientação das UV e as tangentes antes de alterar a intensidade.</p>
    ${motores.map(([id,nome,guia])=>`<details id="${id}"><summary>${nome}</summary>${guia}
      <p><a class="pedido" href="/prompts#matsynth&amp;engine=${id}">Montar prompt para ${nome} →</a></p></details>`).join('')}
    <p>Para afastar a câmera, gere <a href="/glossario#mipmaps">mipmaps</a> e teste filtragem anisotrópica em pisos vistos de lado. Compare a compressão nativa do alvo com o original. Procure degraus na altura, blocos na normal e perda do brilho fino. Passe por 0,5, 2 e 8 m de dia e à noite. Se as juntas cintilarem, teste os mapas isolados antes de tentar esconder o efeito com pós-processamento.</p>
    <nav class="acoes" aria-label="Pedidos para o projeto"><a href="/prompts#matsynth">Adicionar</a><a href="/prompts#matsynth&amp;modo=corrigir">Corrigir</a><a href="/prompts#matsynth&amp;modo=otimizar">Otimizar</a></nav>

    <h2 id="modelos">Quando o material precisa de um interior</h2>
    <p>Um piso visto de cima pode usar os quatro mapas. Ao serrar uma tábua, porém, queremos ver na ponta os anéis que continuam pela lateral. Nessa situação, o Matsynth oferece outra forma de consultar o material.</p>
    <details><summary>Peças cortadas, tinta e metal</summary>
      <p>${codigo('src/solid.rs#L155-L198','At e Look')} descrevem um ponto da peça em metros, a normal, as meias dimensões originais, o tipo da face e o tamanho de um pixel na superfície. Para ver o mesmo veio depois de um corte, os fragmentos precisam manter a semente e as coordenadas da peça inteira. É o jogo que cria a nova face e informa, por exemplo, se ela foi serrada ou quebrada.</p>
      <p>${codigo('src/solid.rs#L928','solid::look')} devolve cor linear, normal no espaço da peça, rugosidade, altura e fração de metal exposto. Ferrugem ou fuligem podem encobrir o metal. Na ${codigo('src/solid/worn.rs#L4','madeira pintada')}, o desgaste revela primeiro as bordas. Essa normal não pode ser ligada como textura em espaço tangente sem conversão.</p>
      <p>Veja também <a href="/t/veios">veios de madeira</a> e <a href="/t/desgaste">desgaste da pintura</a>.</p>
    </details>
    <details><summary>Solo, folhas e marcas de uso</summary>
      <p>Para uma imagem repetível do chão, ${codigo('src/ground.rs#L180','grow_layers')} deposita folhas, gravetos e outras partículas sobre um leito. Para um corte no terreno, ${codigo('src/earth.rs#L65-L83','Here')} informa posição em metros no mundo, eixo Y para cima, profundidade abaixo da superfície original, terra solta, saturação, água superficial, desgaste e cobertura viva. ${codigo('src/earth.rs#L334','earth::look')} escolhe a aparência daquela camada.</p>
      <p>Para uma trilha de pneus, há ainda uma superfície com estado. Os ${codigo('src/events.rs#L124','eventos')} alteram o terreno. O programa pode ${codigo('src/events.rs#L1060-L1110','recalcular regiões alteradas')}. O jogo fornece o contato, a posição e o tempo. O piso molhado acima é uma receita fixa.</p>
    </details>
    <details><summary>O que roda em Rust e o que roda na GPU</summary>
      <p>O caminho usado aqui calcula campos em linhas na CPU e grava PNGs. Para consultar pontos diretamente no shader, há funções WGSL como ${codigo('src/shaders/solid.wgsl#L876','solid_look')} e ${codigo('src/shaders/earth.wgsl#L228','earth_look')}. Elas precisam das funções auxiliares de ${codigo('src/shaders/tools.wgsl#L39','tools.wgsl')}. A largura física do pixel ajuda a atenuar detalhes pequenos demais para a distância atual.</p>
      <p>A aplicação ainda precisa enviar parâmetros, converter coordenadas e ligar o resultado ao material. Há também ${codigo('src/shaders/horizon_bake.wgsl#L45','cálculo de horizontes')} e ${codigo('tests/solid_gpu.rs','testes de correspondência CPU/GPU')}. Rodamos 19 testes de CPU nas suítes de geração, receitas, peças, terreno e eventos. Não executamos os shaders WGSL nem instalamos um plugin de engine. ${codigo('examples/solids.rs','Exemplo de sólidos')} · ${codigo('examples/earth.rs','Exemplo de solo')}</p>
    </details>
    <h2 id="referencias">Usar uma receita ou um escaneamento?</h2>
    <p>Para uma fachada reconhecível em primeiro plano, preserve o escaneamento que já convence. Compare as duas opções sob a mesma luz, distância e exposição. Prefira a receita quando precisar de muitas variações coerentes ou de uma superfície que responda a cortes. Se uma pedra ocupa a tela toda, aumentar a resolução de uma imagem pronta não cria os poros que faltam.</p>
    <details><summary>Ajuste a uma amostra, comparação e traçado</summary>
      <p>Com uma amostra autorizada, o ${codigo('src/fit.rs#L33-L46','ajuste')} lê cor, normal e rugosidade, aproveita altura quando disponível e pode alinhar a direção dominante. O comando <code>fit</code> agrupa as cores em cinco tons e ${codigo('src/fit.rs#L120-L134','avalia cada candidato')} pelo brilho, pelas inclinações e, quando há alinhamento, pela direção das fibras. A ${codigo('src/calib.rs','calibração')} aproxima a distribuição de brilho, o balanço de cor e a rugosidade. Use uma cópia de trabalho, pois o ajuste escreve em <code>presets/</code> e <code>ab --fit</code> altera calibrações em <code>fits/</code>.</p>
      <p>O ${codigo('src/ab.rs#L216-L273','comparador ab')} dos materiais básicos monta pranchas e mede diferenças de luminosidade e inclinação em várias escalas. A ${codigo('README.md#L44-L57','primeira rodada do autor')} informa 3,22 dB de distância no espectro de brilho da casca. É uma medida de semelhança estatística daquele teste. O próprio autor aponta que as escamas da casca ainda parecem artificiais à distância de um braço.</p>
      <p>Se a posição das pedras importa, ${codigo('src/trace.rs#L1-L25','trace')} tenta preservar os contornos e cores do próprio escaneamento. É um problema diferente de gerar outra distribuição com a mesma aparência. Essas rotas exigem dados de referência e ficaram fora da prova local.</p>
    </details>
    <p>O ${codigo('LICENSE','código original')} usa MPL 2.0. Ao distribuir código ou binários, confira as obrigações sobre os arquivos cobertos na ${link('https://www.mozilla.org/en-US/MPL/2.0/FAQ/','FAQ da Mozilla')}. Os ativos de referência do ${link('https://polyhaven.com/license','Poly Haven')} são CC0. Para estes exemplos usamos receitas próprias, sem escaneamentos ou imagens da documentação. O projeto não declara licença separada para as saídas. Confira os direitos das entradas em cada novo uso.</p>
    <p class="links"><a href="#amostra">Voltar à amostra ↑</a><a href="/glossario#semente">Experimento de sementes</a><a href="/glossario#aspereza">Aspereza e metal</a></p>
  </div>`,'matsynth');
}
