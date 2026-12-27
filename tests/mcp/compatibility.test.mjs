import assert from 'node:assert/strict';
import test from 'node:test';
import { connect } from './helpers.mjs';
import { loadCatalog } from '../../packages/mcp/dist/catalog.js';
import { LIBRARY_VERSIONS } from '../../packages/mcp/dist/release-versions.js';

function stdio(name, run) {
  test(name, { timeout: 30000 }, async () => {
    const { client, stderr } = await connect();
    try {
      await run(async (name, args, failure = false) => {
        const reply = await client.callTool({ name, arguments: args });
        if (failure) {
          assert.equal(reply.isError, true);
          return reply.content[0].text;
        }
        assert.ok(!reply.isError, reply.content[0].text.slice(0, 120));
        const json = JSON.parse(reply.content[0].text);
        assert.deepEqual(json, reply.structuredContent);
        assert.deepEqual(Object.keys(json).sort(), ['data', 'version']);
        assert.equal(json.version, LIBRARY_VERSIONS[args.library ?? 'web']);
        return json.data;
      });
      assert.equal(stderr(), '');
    } finally { await client.close(); }
  });
}

stdio('0.10 callers receive full inventories. Explicit pages recover the identical ordered exports at every entrypoint', async call => {
  for (const library of Object.keys(LIBRARY_VERSIONS)) {
    const { api } = loadCatalog(library);
    for (const [entrypoint, entry] of Object.entries(api.entrypoints)) {
      const args = { library, entrypoint };
      const legacy = await call('get_api', args);
      const expected = entry.symbols.map(({ name, kind, selector }) =>
        selector === undefined ? { name, kind } : { name, kind, selector });
      assert.deepEqual(legacy, { entrypoint, sha256: entry.sha256, types: entry.types, exports: expected });
      const all = [];
      let offset = 0;
      do {
        const page = await call('get_api', { ...args, offset, limit: 37 });
        assert.equal(page.total, expected.length);
        assert.equal(page.offset, all.length);
        assert.deepEqual(page.exports, expected.slice(offset, offset + 37));
        all.push(...page.exports);
        assert.equal(page.nextOffset, all.length < expected.length ? all.length : null);
        offset = page.nextOffset;
      } while (offset !== null);
      assert.deepEqual(all, legacy.exports);
    }
  }
});

stdio('pagination is opt-in, including offset zero, final pages, invalid bounds and exact symbols', async call => {
  const args = { library: 'maps-web', entrypoint: '@neural-maps/web' };
  const legacy = await call('get_api', args);
  assert.ok(legacy.exports.length > 50);
  assert.equal((await call('get_api', { ...args, offset: 0 })).nextOffset, 25);
  assert.equal((await call('get_api', { ...args, limit: 1 })).nextOffset, 1);
  const end = await call('get_api', { ...args, offset: legacy.exports.length });
  assert.deepEqual(end.exports, []);
  assert.equal(end.nextOffset, null);
  const exact = { ...args, symbol: legacy.exports.at(-1).name };
  assert.deepEqual(await call('get_api', { ...exact, limit: 1, offset: 50 }), await call('get_api', exact));
  for (const invalid of [{ limit: 0 }, { limit: 51 }, { offset: -1 }, { offset: 1.5 }, { version: '1.0.1' }]) {
    await call('get_api', { ...args, ...invalid }, true);
  }
  const components = await call('list_components', {});
  assert.deepEqual(Object.keys(components).sort(), ['items', 'offset', 'total']);
  assert.equal(components.items.length, 25);
  assert.equal(components.offset, 0);
});

stdio('0.10 single validation keeps full diagnostics or returns an explicit size error. Batch remains bounded', async call => {
  const source = Array.from({ length: 1100 }, (_, i) => "import {Fake" + i + "} from '@neural-ui/core/button';").join('');
  const legacy = await call('validate_usage', { source });
  assert.deepEqual(Object.keys(legacy).sort(), ['compilationChecked','errors','scope','templatesChecked','valid','warnings']);
  assert.equal(legacy.errors.length, 1100);
  assert.deepEqual(await call('validate_usage', { source, compact: false }), legacy);
  const brief = await call('validate_usage', { source, compact: true });
  assert.equal(brief.errorCount, legacy.errors.length);
  assert.deepEqual(brief.errors, legacy.errors.slice(0, 5));
  const batch = await call('validate_usage_batch', { files: [{ filename: 'a.ts', source }] });
  assert.deepEqual(batch.files[0].errors, brief.errors);
  const many = "import {" + Array.from({length: 6000}, (_,i) => 'X'+i).join(',') + "} from '@neural-ui/core/button';";
  assert.match(await call('validate_usage', { source: many }, true), /256 KiB.*compact/);
  assert.equal((await call('validate_usage', { source: many, compact: true })).errorCount, 6000);
});
