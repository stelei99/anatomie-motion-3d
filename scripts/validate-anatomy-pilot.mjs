#!/usr/bin/env node
// Run: node scripts/validate-anatomy-pilot.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(resolve(root, 'data/anatomy-pilot-v1.json'), 'utf8'));
const errors = [], ids = new Set(), allowed = new Set(['bone','muscle','tendon']);
for (const s of data.structures) {
  if (!s.id || ids.has(s.id)) errors.push('Duplicate or missing ID: ' + s.id);
  ids.add(s.id);
  if (!allowed.has(s.kind) || !s.latin || !s.de || !['left','right'].includes(s.side)) errors.push('Invalid structure: ' + s.id);
}
const byId = new Map(data.structures.map(s => [s.id,s]));
for (const s of data.structures) {
  for (const [field,kind] of [['originBoneIds','bone'],['insertionBoneIds','bone'],['tendonIds','tendon'],['originMuscleIds','muscle']]) {
    for (const id of s[field] ?? []) {
      const target = byId.get(id);
      if (!target || target.kind !== kind || target.side !== s.side) errors.push(s.id + ': invalid ' + field + ' → ' + id);
    }
  }
  if (s.kind === 'muscle' && (!(s.originBoneIds?.length) || !(s.insertionBoneIds?.length) || !(s.tendonIds?.length))) errors.push('Incomplete muscle attachments: ' + s.id);
}
for (const s of data.structures) {
  if (s.kind !== 'muscle') continue;
  for (const id of s.tendonIds) if (!byId.get(id)?.originMuscleIds?.includes(s.id)) errors.push('Nonreciprocal tendon link: ' + s.id + ' → ' + id);
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Anatomy pilot valid: ' + data.structures.length + ' structures; all references and sides consistent.');
