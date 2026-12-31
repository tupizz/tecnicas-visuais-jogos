// Skills written from our own projects, not from a book. The text lives in src/skills/<name>/ exactly as people install it.
import fs from 'node:fs';
import { SKILLS_DADOS } from './skills-dados.js';
const pasta = nome => new URL(`skills/${nome}/`, import.meta.url);
const arquivosDe = (nome, sub = '') => fs.readdirSync(new URL(sub, pasta(nome)), { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? arquivosDe(nome, `${sub}${e.name}/`) : [sub + e.name])
  .filter(f => !/(^|\/)\./.test(f)).sort((a, b) => (b === 'SKILL.md') - (a === 'SKILL.md') || a.localeCompare(b));

export const SKILLS_PROPRIAS = [{
  name: 'animated-3d-character',
  title: 'Animated 3D Game Character, from One Sentence to a Checked .glb',
  titlePt: 'Personagem 3D Animado, de uma Frase ao .glb Conferido',
  descriptionPt: 'Conduz a criação de um personagem 3D animado: regra de atuação, prompts, teto de gasto, vistas, escultura por IA, malha leve, armas construídas, esqueleto e pesos, animações, medição, exportação e conferência no navegador. Use para criar um personagem do zero, animar um modelo que você já tem ou corrigir pele rasgada e animações que pulam.',
  domain: 'characters',
  guide: '/personagem-3d',
  image: '/guarda/guarda.webp',
  search: 'character personagem 3d animation animacao animar rig rigging skeleton esqueleto weights pesos glb gltf blender tripo nano banana image to 3d sculpture escultura guard guarda caravana caravan shield escudo clips idle run attack retopology malha torn skin rasgo pulso wrist',
}].map(s => {
  const arquivos = arquivosDe(s.name);
  const textos = Object.fromEntries(arquivos.map(f => [f, fs.readFileSync(new URL(f, pasta(s.name)), 'utf8')]));
  const raw = textos['SKILL.md'];
  return { ...s, arquivos, textos, raw, description: JSON.parse(raw.match(/^description: (".*")$/m)[1]) };
});

export const TOTAL_SKILLS = SKILLS_DADOS.length + SKILLS_PROPRIAS.length;

export function copiarSkillsProprias(publicDir) {
  for (const s of SKILLS_PROPRIAS) fs.cpSync(pasta(s.name), new URL(`skills/${s.name}/`, publicDir), { recursive: true });
}

export const comandoInstalar = (s, base) => {
  const subpastas = [...new Set(s.arquivos.filter(f => f.includes('/')).map(f => f.slice(0, f.lastIndexOf('/'))))];
  return `DIR=~/.agents/skills/${s.name}
mkdir -p ${subpastas.map(p => `"$DIR/${p}"`).join(' ')}
for f in ${s.arquivos.join(' ')}; do
  curl -fsSL ${base}/skills/${s.name}/$f -o "$DIR/$f"
done`;
};
