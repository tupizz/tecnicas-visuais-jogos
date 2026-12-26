// Um tempo pode reunir mais de uma operação. A ordem segue o que aparece na tela.
export const cenas = [
  {
    id: 'encosta', nome: 'Grama na encosta', autor: 'bnayadev', reel: 'DhX48lMB1t9',
    capa: 'vento', intro: 'Siga uma folha do chão à ponta. Depois acompanhe a rajada por toda a encosta.',
    etapas: [
      [3, 'Raízes e terreno', 'O verde escurece junto ao chão. A terra entre os tufos acompanha esse tom.', 'raiz'],
      [6, 'Tons e folhas secas', 'Manchas de verde se misturam a algumas folhas cor de palha.', 'variacao'],
      [9, 'Vento em ondas', 'Um trecho se dobra enquanto o seguinte ainda está de pé.', 'vento'],
    ],
  },
  {
    id: 'cabine', nome: 'Cabine na estrada', autor: 'zonar_ai', reel: 'DhSbnuNoJoM', engine: 'Blender',
    capa: 'foco', intro: 'Comece nas fendas do asfalto e termine na lente. Compare o contorno de uma luz com os reflexos que aparecem longe dela.',
    etapas: [
      [4.8, 'Rachaduras no asfalto', 'As fendas ganham profundidade com deslocamento da superfície.', 'deslocamento', 'asfalto'],
      [6.8, 'Plantas na beira da pista', 'As plantas se espalham em grupos pelo acostamento.', 'dispersao'],
      [8.8, 'Planos de folhas', 'A folhagem se apoia em planos com o contorno recortado.', 'recorte'],
      [8.8, 'Folhas contra a luz', 'O sol atravessa as partes finas da folha.', 'sss'],
      [10.8, 'Pintura e ferrugem', 'Onde a tinta falha, o material de baixo aparece.', 'desgaste'],
      [12.8, 'Vidro da cabine', 'O telefone continua visível por trás dos reflexos no vidro.', 'vidro fresnel'],
      [14.8, 'Sombras suaves', 'A transição entre sol e sombra ganha largura.', 'sombra'],
      [16.8, 'Nuvens', 'Volumes claros e bases mais escuras dividem o céu.', 'nuvens'],
      [18.8, 'Bruma no horizonte', 'A distância apaga parte do contraste da paisagem.', 'bruma'],
      [20.8, 'Profundidade de campo', 'O telefone fica nítido e a estrada perde detalhe.', 'foco'],
      [22.8, 'Bloom', 'A luz se espalha numa área difusa em torno da fonte.', 'bloom', 'halo'],
      [22.8, 'Halation', 'Uma borda quente acompanha o encontro da luz forte com o escuro.', 'halation'],
      [22.8, 'Lens flare', 'A lente produz reflexos deslocados da fonte.', 'flare'],
      ['23,3 a 24,4', 'Desfoque', 'O vídeo indica blur sem especificar o método. A ficha mostra uma opção simples.', 'blur'],
      ['23,3 a 24,4', 'Pólen', 'Pontos claros ficam suspensos no ar.', 'particulas', 'polen'],
      ['23,3 a 24,4', 'Tratamento de cor', 'O ajuste muda a relação entre as cores claras e escuras.', 'cor aces'],
      ['23,3 a 24,4', 'Grão de filme', 'Uma textura fina aparece sobre a imagem inteira.', 'grao'],
    ],
  },
  {
    id: 'enseada', nome: 'Enseada pirata', autor: 'prompting.atlas', reel: 'DhOL7zZJbC-', engine: 'Three.js',
    capa: 'bioluz', intro: 'Olhe primeiro para as tábuas e o casario. Na água, procure o que pertence ao fundo, o que espelha o céu e o que acompanha o barco.',
    etapas: [
      [7, 'Veios na madeira', 'Linhas irregulares percorrem o comprimento das tábuas.', 'veios ruido'],
      [9, 'Cor das telhas', 'O tom muda de uma peça inteira para outra.', 'variacao', 'telhas'],
      [12, 'Tinta descascada', 'Lascas abrem espaço para os veios da madeira.', 'desgaste', 'madeira'],
      [14, 'Interior das janelas', 'Por trás das fachadas aparecem cômodos com profundidade aparente.', 'interior'],
      [17, 'Falésias', 'O deslocamento quebra a silhueta lisa das rochas.', 'deslocamento'],
      [20, 'Musgo nas fendas', 'Uma máscara concentra a cobertura verde nos sulcos da pedra.', 'splat', 'musgo'],
      [23, 'Palmeiras', 'O recorte alfa abre vãos entre as folhas.', 'recorte'],
      [26, 'Desenho na vela', 'Uma marca cobre apenas parte do tecido.', 'decal', 'vela'],
      [29, 'Ouro', 'O material metálico devolve reflexos tingidos pelo ouro.', 'pbr ibl'],
      [32, 'Sombras suaves', 'A borda da sombra perde o corte seco.', 'sombra'],
      [34, 'Cáusticas', 'Linhas de luz percorrem o fundo da enseada.', 'causticas', 'rede'],
      [37, 'Reflexo planar', 'Uma segunda vista invertida aparece sobre a água.', 'reflexo'],
      [39, 'Pôr do sol', 'A luz muda de cor ao atravessar a atmosfera.', 'rayleigh'],
      [42, 'Luzes do cais', 'O material das luminárias fica claro mesmo no escuro.', 'emissao'],
      [44, 'Bioluminescência', 'Uma faixa luminosa acompanha as ondas junto ao casco.', 'bioluz'],
    ],
  },
  {
    id: 'cerejeiras', nome: 'Vale das cerejeiras', autor: 'twentyai.xyz', reel: 'DhSCD86tbrs', engine: 'Three.js',
    capa: 'colonizacao', intro: 'A forma dos galhos, a repetição das flores e o movimento das pétalas têm funções diferentes. No lago, siga uma carpa enquanto a luz atravessa seu caminho.',
    etapas: [
      [7, 'Galhos e flores', 'A colonização espacial orienta a copa. As flores repetem um mesmo modelo por instâncias.', 'colonizacao instancia'],
      [11, 'Estrutura do templo', 'Regras de forma organizam os andares e as peças do edifício.', 'gramatica'],
      [15, 'Telhas e materiais', 'As telhas usam instâncias. Texturas geradas por regras controlam a aparência dos materiais PBR.', 'instancia ruido pbr', 'telhas'],
      [19, 'Lanterna de papel', 'A luz da lanterna atravessa o papel e deixa a armação marcada.', 'sss emissao', 'papel'],
      [25, 'Sombras e contato', 'A sombra projetada tem bordas suaves. Nas junções, a oclusão reduz a luz ambiente.', 'sombra ao'],
      [29, 'Refração no lago', 'As ondulações desviam a imagem do que está submerso.', 'refracao'],
      [32, 'Carpas e cáusticas', 'As caudas se dobram ao nadar. A rede de luz que cruza o fundo tem movimento próprio.', 'carpas causticas'],
      [35, 'Luz e pétalas', 'A luz desenha feixes no ar. As pétalas giram e caem por entre eles.', 'neblina raios particulas', 'petalas'],
      [39, 'Acabamento cinematográfico', 'O vídeo não detalha a receita. Como exercício, preserve os claros do papel com uma curva de tons e depois ajuste a cor das sombras.', 'aces cor'],
    ],
  },
  {
    id: 'cachoeira', nome: 'Cabana e cachoeira', autor: 'twentyai.xyz', reel: 'DhPKVtHNrFF', engine: 'Three.js',
    capa: 'fluxo', intro: 'Na água, fixe os olhos na cabana invertida. Depois acompanhe a espuma que contorna as pedras. Cada pista vem de um efeito diferente.',
    etapas: [
      [6, 'Pedra irregular', 'O deslocamento altera o perfil da rocha.', 'deslocamento normal parallax'],
      [9, 'Árvores fractais', 'As pontas voltam a se dividir em galhos menores.', 'fractal'],
      [12, 'Recorte das folhas', 'O alfa deixa o céu aparecer entre as folhas.', 'recorte'],
      [15, 'Texturas procedurais', 'Padrões calculados dão detalhe às superfícies.', 'ruido'],
      [19, 'Sombras PCSS', 'A penumbra se alarga conforme aumenta a distância entre o obstáculo e a superfície que recebe a sombra.', 'pcss sombra'],
      [23, 'Oclusão GTAO', 'Os cantos e pontos de apoio ganham sombra de contato.', 'gtao ao'],
      [26, 'Reflexão planar', 'A cabana aparece de cabeça para baixo na superfície.', 'reflexo', 'espelho'],
      [29, 'Mapa de fluxo', 'A corrente orienta as pequenas ondas e leva a espuma pelo rio.', 'fluxo'],
      [32, 'Névoa e respingos', 'Gotas sobem e voltam à água. A névoa fina demora mais para desaparecer.', 'particulas', 'respingos'],
      [36, 'Luz volumétrica', 'Feixes ficam visíveis no ar úmido.', 'neblina raios'],
      [40, 'Lanternas', 'A emissão clareia a lanterna. O bloom espalha o brilho na imagem.', 'emissao bloom', 'halo'],
    ],
  },
];

export const reelURL = cena => 'https://www.instagram.com/reel/' + cena.reel + '/';
export const tempo = s => s.toLocaleString('pt-BR') + ' s';
export function ocorrencias(id) {
  return cenas.flatMap(cena => cena.etapas.flatMap(([s, titulo, , ids, exemplo], i) =>
    ids.split(' ').includes(id) ? [{ cena, s, titulo, exemplo, etapa: i + 1 }] : []));
}
