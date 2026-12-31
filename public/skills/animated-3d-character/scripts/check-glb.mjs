#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Measures a rigged .glb character: weight, bones, clips, loops, floor and stretched skin.
// Needs Node 18 or newer and nothing else. Use the uncompressed file for the full check.
//
//   node check-glb.mjs guard.glb --loops idle,run --max-triangles 10000 --max-bones 40 --max-mb 4
//
// It exits with 1 when a limit you gave is broken. A number tells you where to look; look before you fix.
import fs from 'node:fs';

const args = process.argv.slice(2);
const file = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const option = name => { const i = args.indexOf('--' + name); return i < 0 ? undefined : args[i + 1]; };
// A misspelt limit must not pass for a limit that holds.
const wrong = args.find((a, i) => a.startsWith('--') && !(a === '--loops' ? args[i + 1] : /^--max-(triangles|bones|mb|stretch|sink)$/.test(a) && Number(args[i + 1]) >= 0));
if (!file || wrong) {
  if (wrong) console.error(`Not understood: ${wrong} ${args[args.indexOf(wrong) + 1] ?? ''}`);
  console.error('Usage: node check-glb.mjs <file.glb> [--loops idle,run] [--max-triangles N] [--max-bones N] [--max-mb N] [--max-stretch PERCENT] [--max-sink PERCENT]');
  process.exit(2);
}

const bytes = fs.readFileSync(file);
if (bytes.toString('latin1', 0, 4) !== 'glTF' || bytes.readUInt32LE(4) !== 2) {
  console.error(`${file} is not a glTF 2.0 binary file (.glb).`);
  process.exit(2);
}
let json, bin;
for (let at = 12; at < bytes.length;) {
  const length = bytes.readUInt32LE(at), type = bytes.readUInt32LE(at + 4), body = bytes.subarray(at + 8, at + 8 + length);
  if (type === 0x4e4f534a) json = JSON.parse(body.toString('utf8'));
  if (type === 0x004e4942) bin = body;
  at += 8 + length;
}

const problems = [];
const limit = (name, value, max, unit = '') => {
  if (max !== undefined && value > Number(max)) problems.push(`${name}: ${+value.toFixed(2)}${unit}, limit ${max}${unit}`);
};

// ---------- what the header already tells ----------
const nodes = json.nodes || [], accessors = json.accessors || [], clips = json.animations || [];
const primitives = nodes.flatMap(n => n.mesh === undefined ? [] : json.meshes[n.mesh].primitives.map(p => ({ ...p, skin: n.skin })));
const triangles = primitives.reduce((sum, p) => sum + accessors[p.indices ?? p.attributes.POSITION].count / 3, 0);
const bones = new Set((json.skins || []).flatMap(s => s.joints)).size;
const megabytes = bytes.length / 1e6;
const duration = clip => Math.max(...clip.samplers.map(s => accessors[s.input].max[0]));

console.log(`${file}`);
console.log(`  ${megabytes.toFixed(2)} MB, ${triangles} triangles, ${bones} bones, ${(json.materials || []).length} material(s), ${(json.images || []).length} texture(s), ${clips.length} clip(s)`);
if (json.extensionsRequired?.length) console.log(`  The program that opens it must support: ${json.extensionsRequired.join(', ')}`);
limit('File size', megabytes, option('max-mb'), ' MB');
limit('Triangles', triangles, option('max-triangles'));
limit('Bones', bones, option('max-bones'));

const loops = (option('loops') || '').split(',').filter(Boolean);
for (const name of loops) if (!clips.some(c => c.name === name)) problems.push(`Clip "${name}" is missing`);

const finish = () => {
  if (problems.length) { console.log('\nTo fix:'); for (const p of problems) console.log(`  - ${p}`); process.exit(1); }
  console.log('\nNo limit broken. Now look at every clip from close by.');
};

if ((json.extensionsRequired || []).some(e => /meshopt|draco|quantization/i.test(e))) {
  for (const c of clips) console.log(`  ${c.name.padEnd(12)} ${duration(c).toFixed(2)} s`);
  console.log('\nThe geometry is compressed, so loops, floor and stretch were NOT measured. Run this again on the uncompressed file.');
  finish();
  process.exit(0);
}

// ---------- reading the numbers ----------
const TYPES = { 5120: ['readInt8', 1, 127], 5121: ['readUInt8', 1, 255], 5122: ['readInt16LE', 2, 32767], 5123: ['readUInt16LE', 2, 65535], 5125: ['readUInt32LE', 4, 1], 5126: ['readFloatLE', 4, 1] };
const WIDTH = { MAT4: 16, VEC4: 4, VEC3: 3, VEC2: 2, SCALAR: 1 };
const cache = new Map();
function read(index) {
  if (cache.has(index)) return cache.get(index);
  const a = accessors[index], view = json.bufferViews[a.bufferView], [method, size, scale] = TYPES[a.componentType], width = WIDTH[a.type];
  const start = (view.byteOffset || 0) + (a.byteOffset || 0), stride = view.byteStride || size * width;
  const out = new Float64Array(a.count * width);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < width; k++) {
    const v = bin[method](start + i * stride + k * size);
    out[i * width + k] = a.normalized ? Math.max(v / scale, -1) : v;
  }
  cache.set(index, out);
  return out;
}

// ---------- small matrix kit, column by column as glTF stores it ----------
const multiply = (a, b) => {
  const o = new Float64Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
const compose = ([tx, ty, tz], [x, y, z, w], [sx, sy, sz]) => [
  (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
  2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
  2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
  tx, ty, tz, 1
];
const parent = new Map(nodes.flatMap((n, i) => (n.children || []).map(c => [c, i])));

function valueAt(sampler, time, width, isRotation) {
  const times = read(sampler.input), values = read(sampler.output), cubic = sampler.interpolation === 'CUBICSPLINE';
  const take = (key, part = 1) => { const at = (cubic ? key * 3 + part : key) * width; return Array.from(values.subarray(at, at + width)); };
  const last = times.length - 1;
  if (time <= times[0]) return take(0);
  if (time >= times[last]) return take(last);
  let k = 0;
  while (times[k + 1] <= time) k++;
  if (sampler.interpolation === 'STEP') return take(k);
  const span = times[k + 1] - times[k], t = (time - times[k]) / span, a = take(k), b = take(k + 1);
  let out;
  if (cubic) {
    const m0 = take(k, 2), m1 = take(k + 1, 0), t2 = t * t, t3 = t2 * t;
    out = a.map((v, i) => (2 * t3 - 3 * t2 + 1) * v + span * (t3 - 2 * t2 + t) * m0[i] + (3 * t2 - 2 * t3) * b[i] + span * (t3 - t2) * m1[i]);
  } else {
    const flip = isRotation && a.reduce((s, v, i) => s + v * b[i], 0) < 0 ? -1 : 1;
    out = a.map((v, i) => v + (flip * b[i] - v) * t);
  }
  if (!isRotation) return out;
  const size = Math.hypot(...out);
  return out.map(v => v / size);
}

function worlds(clip, time) {
  const moved = new Map();
  for (const { sampler, target } of clip?.channels || []) {
    if (target.node === undefined || target.path === 'weights') continue;
    if (!moved.has(target.node)) moved.set(target.node, {});
    moved.get(target.node)[target.path] = valueAt(clip.samplers[sampler], time, target.path === 'rotation' ? 4 : 3, target.path === 'rotation');
  }
  const done = new Map();
  const world = i => {
    if (done.has(i)) return done.get(i);
    const n = nodes[i], m = moved.get(i) || {};
    const local = n.matrix && !moved.has(i) ? n.matrix
      : compose(m.translation || n.translation || [0, 0, 0], m.rotation || n.rotation || [0, 0, 0, 1], m.scale || n.scale || [1, 1, 1]);
    const out = parent.has(i) ? multiply(world(parent.get(i)), local) : local;
    done.set(i, out);
    return out;
  };
  return world;
}

// ---------- the skin, point by point ----------
const skins = primitives.filter(p => p.skin !== undefined && p.attributes.JOINTS_0 !== undefined).map(p => {
  const position = read(p.attributes.POSITION), joints = read(p.attributes.JOINTS_0), weights = read(p.attributes.WEIGHTS_0);
  const skin = json.skins[p.skin], inverse = read(skin.inverseBindMatrices), count = position.length / 3;
  const index = p.indices === undefined ? Float64Array.from({ length: count }, (_, i) => i) : read(p.indices);
  const seen = new Set(), edges = [];
  for (let i = 0; i < index.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
    const u = Math.min(index[i + a], index[i + b]), v = Math.max(index[i + a], index[i + b]), key = u * count + v;
    if (!seen.has(key)) { seen.add(key); edges.push(u, v); }
  }
  let unbalanced = 0;
  for (let i = 0; i < count; i++) if (Math.abs(weights[i * 4] + weights[i * 4 + 1] + weights[i * 4 + 2] + weights[i * 4 + 3] - 1) > 0.02) unbalanced++;
  if (unbalanced) problems.push(`${unbalanced} points have weights that do not add up to 1`);
  return { position, joints, weights, inverse, bones: skin.joints, count, edges };
});

function pose(s, world) {
  const matrices = s.bones.map((b, i) => multiply(world(b), s.inverse.subarray(i * 16, i * 16 + 16)));
  const out = new Float64Array(s.count * 3);
  for (let i = 0; i < s.count; i++) {
    const x = s.position[i * 3], y = s.position[i * 3 + 1], z = s.position[i * 3 + 2];
    for (let k = 0; k < 4; k++) {
      const w = s.weights[i * 4 + k];
      if (!w) continue;
      const m = matrices[s.joints[i * 4 + k]];
      out[i * 3] += w * (m[0] * x + m[4] * y + m[8] * z + m[12]);
      out[i * 3 + 1] += w * (m[1] * x + m[5] * y + m[9] * z + m[13]);
      out[i * 3 + 2] += w * (m[2] * x + m[6] * y + m[10] * z + m[14]);
    }
  }
  return out;
}
const span = (p, u, v) => Math.hypot(p[u * 3] - p[v * 3], p[u * 3 + 1] - p[v * 3 + 1], p[u * 3 + 2] - p[v * 3 + 2]);
const holders = (s, i) => [0, 1, 2, 3].map(k => [s.weights[i * 4 + k], nodes[s.bones[s.joints[i * 4 + k]]].name || `node ${s.bones[s.joints[i * 4 + k]]}`])
  .filter(([w]) => w > 0.05).sort((a, b) => b[0] - a[0]).map(([w, name]) => `${name} ${Math.round(w * 100)}%`).join(' + ');

if (!skins.length) { console.log('\nNo skinned mesh found: nothing bends, so there is no skin to measure.'); finish(); process.exit(0); }

const rest = skins.map(s => pose(s, worlds()));
let low = Infinity, high = -Infinity;
for (const p of rest) for (let i = 1; i < p.length; i += 3) { low = Math.min(low, p[i]); high = Math.max(high, p[i]); }
const height = high - low, percent = v => 100 * v / height;
console.log(`  ${height.toFixed(2)} units tall at rest, lowest point at ${low.toFixed(3)}\n`);
console.log('  Percentages are parts of the height at rest.');
console.log('  clip          seconds  loop gap  below floor  longest stretch');

for (const clip of clips) {
  const seconds = duration(clip), frames = Math.max(1, Math.round(seconds * 30));
  let floor = 0, floorAt = 0, worst = { grown: 0 }, first, end;
  for (let f = 0; f <= frames; f++) {
    const world = worlds(clip, seconds * f / frames), posed = skins.map(s => pose(s, world));
    if (!f) first = posed;
    if (f === frames) end = posed;
    posed.forEach((p, n) => {
      for (let i = 1; i < p.length; i += 3) if (-p[i] > floor) { floor = -p[i]; floorAt = f; }
      const s = skins[n];
      for (let e = 0; e < s.edges.length; e += 2) {
        const u = s.edges[e], v = s.edges[e + 1], grown = span(p, u, v) - span(rest[n], u, v);
        if (grown > worst.grown) worst = { grown, f, u, v, s, times: span(p, u, v) / Math.max(span(rest[n], u, v), 1e-9) };
      }
    });
  }
  let gap = 0;
  first.forEach((p, n) => { for (let i = 0; i < p.length; i += 3) gap = Math.max(gap, Math.hypot(p[i] - end[n][i], p[i + 1] - end[n][i + 1], p[i + 2] - end[n][i + 2])); });
  const isLoop = loops.includes(clip.name);
  console.log(`  ${clip.name.padEnd(12)} ${seconds.toFixed(2).padStart(8)}  ${(isLoop ? percent(gap).toFixed(2) + '%' : '-').padStart(8)}  ${(percent(floor).toFixed(1) + '%').padStart(11)}  ${percent(worst.grown).toFixed(1)}% at frame ${worst.f}`);
  if (worst.s) console.log(`${' '.repeat(16)}between [${holders(worst.s, worst.u)}] and [${holders(worst.s, worst.v)}], ${worst.times.toFixed(1)}x its length`);
  if (isLoop && percent(gap) > 0.5) problems.push(`${clip.name}: first and last frame differ by ${percent(gap).toFixed(2)}% of the height, so the loop jumps`);
  limit(`${clip.name}, frame ${floorAt}, below the floor`, percent(floor), option('max-sink'), '%');
  limit(`${clip.name}, frame ${worst.f}, stretched edge`, percent(worst.grown), option('max-stretch'), '%');
}
finish();
