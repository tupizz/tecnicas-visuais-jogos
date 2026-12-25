# Técnicas visuais para jogos

![Quatro técnicas, sem e com](public/og.jpg)

Guia de 32 técnicas gráficas para jogos.
Cada uma traz uma imagem sem e com, quando usar, quando evitar, o peso estimado no celular e exemplos de jogos com fonte.
A página de cada técnica tem comparação de arrastar, explicação em passos, um pedido pronto para IA, um vídeo e uma leitura.

**Site:** https://tecnicas-visuais-jogos.vercel.app

## O que há aqui

- `src/content.js`: textos, situações, gêneros e fontes.
- `src/details.js`: a explicação, o pedido para IA, o vídeo e a leitura de cada técnica.
- `src/shaders.js`: um shader GLSL por técnica. A variável `ON` vale 0 na metade "sem" e 1 na metade "com".
- `build.js`: gera `public/index.html` e as páginas em `public/t/`.
- `render/`: desenha os shaders no navegador e salva as imagens.

Não há dependências. Basta o Node 20.11 ou mais novo.

## Mudar um texto

```bash
npm run build
```

## Mudar ou criar uma imagem

```bash
npm run render
```

Abra http://localhost:8791 e espere a mensagem "Pronto".
As imagens vão para `public/img`.

Para uma técnica nova, acrescente um shader em `src/shaders.js` uma linha com o mesmo nome em `TECNICAS`, dentro de `src/content.js`, e a explicação em `src/details.js`.

## Limites

- As imagens são ilustrações, não capturas dos jogos citados. Algumas simulam o resultado da técnica em vez de rodar o método completo. A de erosão, por exemplo, usa ruído, não gotas de água.
- O peso no celular é estimativa. Meça no seu jogo.

## Crédito

A ideia partiu de dois vídeos de [@ali.builds.things](https://www.instagram.com/ali.builds.things/) sobre nomes técnicos que ajudam a pedir gráficos melhores para uma IA.

## Licença

[MIT](LICENSE)
