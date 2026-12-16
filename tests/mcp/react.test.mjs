import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { connect, assertReact } from './helpers.mjs';
import { components, loadCatalog } from '../../packages/mcp/dist/catalog.js';
import { analyzeSource } from '../../shared/usage-validator.mjs';

const catalog = loadCatalog('react');
test('React components use real named exports and subpaths', () => {
  const published = JSON.parse(readFileSync('node_modules/@neural-ui/react/dist/catalog.json', 'utf8'));
  const items = components(catalog);
  for (const {name, entrypoint} of published.components)
    assert.ok(items.some(x => x.name === name && x.entrypoint === entrypoint), name);
  assert.equal(new Set(items.map(x => x.entrypoint+'#'+x.name)).size, items.length);
  assert.equal(components(catalog, '', 'directive').length, 0);
});

test('React validation respects native props, children, spreads and ownership', () => {
  const inspect = jsx => analyzeSource("import {Input, Dialog, Button, Select} from '@neural-ui/react'; const view = "+jsx, catalog.api);
  assert.deepEqual(inspect('<Button aria-label="Save" onClick={save}>Save</Button>').errors, []);
  assert.deepEqual(inspect('<Select multiple label="City" options={[]} toggleAll />').errors, []);
  assert.ok(inspect('<Dialog title="Info" open onOpenChange={setOpen} />').errors.some(e => e.includes('children')));
  assert.ok(inspect('<Input label="Name" value={v} defaultValue="" />').errors.length);
  assert.ok(inspect('<Input {...props} />').warnings.length);
  assert.ok(analyzeSource("import { NeuInput } from '@neural-ui/core/input'", catalog.api).errors.length);
  assert.ok(analyzeSource("import { Typo } from '@neural-ui/react/button'", catalog.api).errors.length);
});
test('React tools over stdio are distinct from chart adapters and Angular', async () => {
  const {client} = await connect();
  try {
    await assertReact(client);
    for (const entrypoint of ['@neural-charts/react', '@neural-ui/core']) {
      const bad = await client.callTool({ name:'get_api', arguments:{library:'react',entrypoint} });
      assert.equal(bad.isError,true);
    }
  } finally { await client.close(); }
});
