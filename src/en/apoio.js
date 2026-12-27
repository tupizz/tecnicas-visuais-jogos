// Structure, links and ids always come from the original module. English only replaces the words.
// A missing entry stops the build, so new content cannot reach the English pages untranslated.
export function texto(grupo, nome, id) {
  if (!Object.hasOwn(grupo, id)) throw new Error(`Missing English text for "${id}" in src/en/${nome}.js`);
  return grupo[id];
}
export function conferir(original, traducao, onde) {
  if (original.length !== traducao.length) throw new Error(`English list differs in length: ${onde}`);
  return traducao;
}
