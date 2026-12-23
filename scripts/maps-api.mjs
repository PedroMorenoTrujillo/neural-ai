import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { inventory, root } from './api.mjs';

import { MAPS_VERSIONS } from './release-state.mjs';

const fixture = join(root, 'tests/maps-consumer');
const lock = JSON.parse(readFileSync(join(fixture, 'package-lock.json'), 'utf8'));
const policy = { internalEntrypoints: [], internalDeclarations: [], publicMembers: {}, publicImperativeMembers: {} };
for (const adapter of ['core', 'web', 'angular']) {
  const name = '@neural-maps/' + adapter;
  const path = 'node_modules/' + name;
  const pinned = lock.packages[path];
  assert.equal(pinned.version, MAPS_VERSIONS['maps-' + adapter]);
  assert.match(pinned.integrity, /^sha512-/);
  const api = inventory(join(fixture, path), { policy, inheritedBindings: true, tokens: [], assets: {} });
  // Angular re-exports Web through "export type *". Only NeuralMap is a value.
  if (adapter === 'angular') {
    const entry = api.entrypoints[name];
    assert.match(readFileSync(join(fixture, path, entry.types), 'utf8'), /export type \* from '@neural-maps\/web'/);
    entry.symbols = entry.symbols.filter(symbol =>
      symbol.name === 'NeuralMap' || ['InterfaceDeclaration', 'TypeAliasDeclaration'].includes(symbol.kind));
  }
  assert.equal(api.package, name);
  assert.equal(api.version, pinned.version);
  assert.ok(api.entrypoints[name].symbols.length);
  const file = join(root, 'evidence', 'maps-' + adapter + '-api.json');
  const data = JSON.stringify(api, null, 2) + '\n';
  if (process.argv.includes('--write')) writeFileSync(file, data);
  else assert.ok(readFileSync(file, 'utf8') === data, 'Outdated public contract for ' + name);
}
