# Técnicas visuais para jogos

![Quatro técnicas, sem e com](public/og.jpg)

Guia de 59 técnicas gráficas para jogos.
Cinco cenas ligam os efeitos observados em cada vídeo a comparações originais.
Uma etapa pode reunir várias técnicas e uma técnica pode aparecer em mais de uma cena.
Cada ficha explica quando usar, quando evitar e o que observar na comparação.
A página de cada técnica tem comparação de arrastar, explicação em passos, um pedido pronto para IA, um vídeo e uma leitura.

**Site:** https://tecnicas-visuais-jogos.vercel.app

## O que há aqui

- `src/content.js`: textos, situações, gêneros e fontes.
- `src/details.js` guarda a explicação, o pedido para IA, o vídeo e a leitura das fichas originais.
- `src/shaders.js` guarda os shaders GLSL das 32 técnicas originais. A variável `ON` vale 0 na metade "sem" e 1 na metade "com".
- `build.js`: gera a capa, as fichas em `public/t/`, as cenas em `public/cenas/` e os módulos do comparador.
- `src/cenas.js` registra os trechos dos Reels e as fichas de cada etapa.
- `src/oficina.js` reúne as fichas novas, os exercícios e os complementos das antigas.
- `src/fontes.js` indica que parte de cada referência ajuda com a técnica.
- `src/ilustracoes.js` usa o mesmo desenho para a imagem parada e para os quadros animados.
- `render/` salva as imagens feitas por shaders ou por Canvas.

O gerador usa apenas Node 20.11 ou mais novo.

## Mudar um texto

```bash
npm run build
node test/acervo.mjs
```

## Mudar ou criar uma imagem

```bash
npm run render
```

Abra http://localhost:8791 e espere a mensagem "Pronto".
As imagens vão para `public/img`.

Para atualizar uma ilustração isolada, abra `http://localhost:8791/?only=vento`.
Use `?only=oficina` para atualizar só as comparações das cinco cenas.
Ao acrescentar uma técnica, registre a ficha e as fontes, crie a ilustração e ligue a ficha à etapa em que aparece.
As páginas em `public/` saem do gerador.

## Verificar no navegador

Com Brave e playwright-core disponíveis, execute o teste abaixo contra um servidor com URLs sem extensão.
Defina `BRAVE` com o executável do navegador.
Se o módulo estiver fora do projeto, indique o caminho do arquivo de entrada em `PLAYWRIGHT_CORE`.

```sh
node test/navegador.mjs https://tecnicas-visuais-jogos.vercel.app ../evidencias
```

O teste percorre as cinco cenas, confere os controles e a área de transferência e grava as telas e o resultado em JSON.
Ele simula as dimensões de celular, o toque e a preferência por movimento reduzido.
A reprodução dos vídeos depende do serviço de origem.

## Limites

- As imagens são ilustrações, não capturas dos jogos citados. Algumas simulam o resultado da técnica em vez de rodar o método completo. A de erosão, por exemplo, usa ruído, não gotas de água.
- O peso no celular é estimativa. Meça no seu jogo.

## Crédito

A ideia partiu de dois vídeos de [@ali.builds.things](https://www.instagram.com/ali.builds.things/) sobre nomes técnicos que ajudam a pedir gráficos melhores para uma IA.

As páginas das cenas trazem o crédito e o link direto para cada Reel.
As demonstrações e as sugestões de implementação são próprias.

## Licença

[MIT](LICENSE)
