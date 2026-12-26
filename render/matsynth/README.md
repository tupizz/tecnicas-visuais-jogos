# Mapas do guia Matsynth

Os PNGs em `public/materiais/` são resultados gerados para esta biblioteca com [xirtus/Matsynth](https://github.com/xirtus/Matsynth/tree/5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18).
As receitas desta pasta são próprias e usam cores em luz linear.
Não entram fotos, presets de terceiros nem código do gerador no visualizador.
A licença do [programa é MPL 2.0](https://github.com/xirtus/Matsynth/blob/5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18/LICENSE).
O repositório de origem não declara uma licença específica para as saídas.
Consulte a licença de cada amostra antes de usar outros dados.

## Reproduzir em uma pasta vazia

Use a revisão acima em uma pasta externa, com Cargo e Rust 1.95 ou mais recente.
Confira o código e as dependências antes de compilar.
A partir da raiz desta biblioteca, indique em MATSYNTH o caminho absoluto para o checkout externo.
O procedimento abaixo usa Bash e compara os mapas de duas sementes.
A repetição 17b usa o mesmo arquivo de receita com um argumento extra para conferir que a semente de `preset` vem do arquivo.

```bash
set -eu
test "$(git -C "$MATSYNTH" rev-parse HEAD)" = 5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18
(cd "$MATSYNTH" && cargo build --release --locked --bin matsynth -j 3)
pasta=$(mktemp -d)
for tipo in piso chuva casca; do
  nome=piso
  agua=0
  if [ "$tipo" = casca ]; then nome=casca; fi
  if [ "$tipo" = chuva ]; then agua=0.75; fi
  for caso in 17 17b 83; do
    id="$tipo-$caso"
    sed -e "s/^seed 17$/seed ${caso%b}/" -e "s/^wet 0$/wet $agua/" "render/matsynth/$nome.preset" > "$pasta/$id.preset"
    extra=()
    if [ "$caso" = 17b ]; then extra=(--seed 83); fi
    "$MATSYNTH/target/release/matsynth" preset "$pasta/$id.preset" --size 512 --out "$pasta/png/$id" "${extra[@]}"
  done
done
node render/matsynth/importar.mjs "$pasta"
```

O importador valida tamanho, profundidade e equivalência na repetição antes de copiar os 24 arquivos.
A execução normal de `node build.js` apenas usa os mapas já incluídos.
Diferenças de arquitetura, compilador ou codificador podem mudar os bytes entre ambientes.
