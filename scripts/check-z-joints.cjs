// From repository root with three@0.146.0 installed: node scripts/check-z-joints.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const { gunzipSync } = require('node:zlib');
const THREE = require('three');
const { Vector3, Triangle, Box3, Ray } = THREE;
const context = { THREE };
vm.runInNewContext(fs.readFileSync('z/motion.js', 'utf8') +
  '\nthis.api = { routines, matrices, binding };', context);
const { routines, matrices, binding } = context.api;

const pairs = [
  ['Scapula', 'Humerus'], ['Humerus', 'Ulna'], ['Humerus', 'Radius'],
  ['Femur', 'Tibia'], ['Femur', 'Patella'], ['Tibia', 'Patella'], ['Tibia', 'Talus']
];
const wanted = new Set(pairs.flat());
const bones = new Map();
const files = Array.from({length: 11}, (_, i) => fs.readFileSync('z/data' + i + '.bin'));
const raw = gunzipSync(Buffer.concat(files));
const data = new Uint16Array(raw.buffer, raw.byteOffset, raw.length / 2);
let cursor = 0;
for (const [name, , count, layers] of JSON.parse(fs.readFileSync('z/meta.json'))) {
  if (!wanted.has(name.split('.')[0])) {
    cursor += count * 3 + Object.values(layers).reduce((a, b) => a + b, 0);
    continue;
  }
  const position = new Int16Array(3);
  const xyz = new Float32Array(count * 3);
  for (let i = 0; i < xyz.length; i++) {
    position[i % 3] += data[cursor++];
    xyz[i] = position[i % 3] / 10000;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(xyz, 3));
  const segment = binding({name, meshes: [{name: 'Knochen', geometry}]});
  const indices = [];
  for (const [layer, length] of Object.entries(layers)) {
    let index = 0;
    for (let i = 0; i < length; i++) {
      index = (index + data[cursor++]) & 65535;
      if (layer === 'Knochen') indices.push(index);
    }
  }
  if (!indices.length) throw Error(name);
  bones.set(name, {segment, xyz, indices});
}

function surface(bone, matrix) {
  const vertices = Array.from({length: bone.xyz.length / 3}, (_, i) =>
    new Vector3().fromArray(bone.xyz, 3 * i).applyMatrix4(matrix));
  const triangles = [];
  for (let i = 0; i < bone.indices.length; i += 3) {
    const triangle = new Triangle(...bone.indices.slice(i, i + 3).map(j => vertices[j]));
    triangle.box = new Box3().setFromPoints([triangle.a, triangle.b, triangle.c]);
    triangles.push(triangle);
  }
  return {triangles, box: new Box3().setFromPoints(vertices)};
}

const ray = new Ray();
const point = new Vector3();
function crosses(a, b, triangle) {
  ray.origin.copy(a);
  ray.direction.subVectors(b, a).normalize();
  const hit = ray.intersectTriangle(triangle.a, triangle.b, triangle.c, false, point);
  return hit && point.distanceTo(a) > 1e-8 && point.distanceTo(a) < a.distanceTo(b) - 1e-8;
}
function cuts(a, b) {
  return crosses(a.a, a.b, b) || crosses(a.b, a.c, b) || crosses(a.c, a.a, b);
}
function intersects(a, b) {
  const candidates = b.triangles.filter(t => t.box.intersectsBox(a.box));
  return a.triangles.some(t => t.box.intersectsBox(b.box) &&
    candidates.some(u => t.box.intersectsBox(u.box) && (cuts(t, u) || cuts(u, t))));
}

const cache = new Map();
const failures = new Map();
for (const mode of Object.keys(routines).filter(m => m !== 'manual')) {
  for (const side of ['l', 'r']) {
    for (let percent = 0; percent <= (mode === 'atlas' ? 0 : 100); percent += 5) {
      const pose = matrices(side, mode, percent / 100);
      for (const pair of pairs) {
        const [a, b] = pair.map(n => bones.get(n + '.' + side));
        const relative = pose[a.segment].clone().invert().multiply(pose[b.segment]);
        const key = [side, ...pair, ...relative.elements.map(x => x.toFixed(8))].join();
        if (!cache.has(key)) {
          a.rest ??= surface(a, new THREE.Matrix4());
          cache.set(key, intersects(a.rest, surface(b, relative)));
        }
        if (cache.get(key)) {
          const label = [mode, side, ...pair].join(' ');
          if (!failures.has(label)) failures.set(label, []);
          failures.get(label).push(percent);
        }
      }
    }
  }
}
for (const [label, phases] of failures) console.error(label, phases.join(','));
console.log(cache.size, 'relative poses checked,', failures.size, 'collision groups');
if (failures.size) process.exitCode = 1;
