import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { connect, cli, assertReactNative } from './helpers.mjs';
import { loadCatalog, components } from '../../packages/mcp/dist/catalog.js';
import { analyzeSource } from '../../shared/usage-validator.mjs';

test('React Native TSX, aliases, suggestions and platform isolation over stdio', async () => {
  const help = spawnSync(process.execPath,[cli,'--help'],{encoding:'utf8'});
  assert.equal(help.status,0);
  assert.equal(help.stdout,'');
  assert.match(help.stderr,/react-native/);
  const { client,stderr } = await connect();
  try {
    assert.ok(client.getNegotiatedProtocolVersion());
    assert.equal((await client.listTools()).tools.length,6);
    await assertReactNative(client);
    assert.equal(stderr(),'');
  } finally { await client.close(); }
});

test('every public component has a native example with a valid contract', () => {
  const catalog=loadCatalog('react-native');
  assert.equal(Object.keys(catalog.api.entrypoints).length,77);
  for(const {entrypoint,name} of components(catalog)) {
    const example=catalog.examples.find(e => e.id==='examples/'+entrypoint.split('/').pop());
    assert.ok(example?.text.includes('<'+name),name);
    assert.deepEqual(analyzeSource(example.text,catalog.api,'screen.tsx').errors,[],name);
  }
  for(const code of [
    '<div />','<NeuTheme tokens={{ "--neu-accent": "blue" }} />',
    '<NeuInput label="Email" readOnly />','<NeuButton aria-label="Save" />',
    '<NeuKanban columns={[]} />','<NeuKanban columns={[]} cards={[]} defaultCards={[]} />',
    '<NeuSwitch label="Power" checked defaultChecked />',
    '<NeuButton label="Start" onPressed="click" />',
  ]) {
    const source="import { NeuButton, NeuInput, NeuTheme, NeuKanban, NeuSwitch } from '@neural-ui/react-native'; const view="+code;
    assert.ok(analyzeSource(source,catalog.api,'screen.tsx').errors.length,code);
  }
});
