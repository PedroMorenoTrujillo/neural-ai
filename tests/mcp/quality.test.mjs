import test from 'node:test';
import assert from 'node:assert/strict';
import { connect } from './helpers.mjs';
import { LIBRARY_VERSIONS } from '../../packages/mcp/dist/release-versions.js';
import { loadCatalog, components, search } from '../../packages/mcp/dist/catalog.js';
import { analyzeSource } from '../../shared/usage-validator.mjs';

function session(title, run) {
  test(title, { timeout: 30000 }, async () => {
    const { client, stderr } = await connect();
    try {
      const request = (name, args) => client.callTool({ name, arguments: args });
      await run(client, request);
      assert.equal(stderr(), '');
    } finally { await client.close(); }
  });
}

session('stdio publishes meaningful guidance and examples down to batch fields', async (client, request) => {
  const { tools } = await client.listTools();
  function inspect(schema) {
    for (const [field, prop] of Object.entries(schema.properties)) {
      assert.ok(prop.description?.length >= 15, field);
      assert.ok(prop.examples?.length, field);
      if (prop.items?.properties) inspect(prop.items);
    }
  }
  for (const tool of tools) {
    inspect(tool.inputSchema);
    const args = Object.fromEntries(Object.entries(tool.inputSchema.properties)
      .map(([key, prop]) => [key, prop.examples[0]]));
    const response = await request(tool.name, args);
    assert.ok(!response.isError, JSON.stringify(response.content));
    assert.deepEqual(Object.keys(response.structuredContent).sort(), ['data', 'version']);
    assert.deepEqual(JSON.parse(response.content[0].text), response.structuredContent);
  }
});

session('all primary entrypoints page losslessly and resolve exact symbols', async (_, request) => {
  for (const [library, version] of Object.entries(LIBRARY_VERSIONS)) {
    const { api } = loadCatalog(library);
    const entrypoint = api.package;
    const exports = api.entrypoints[entrypoint]?.symbols;
    if (!exports) continue;
    let offset = 0;
    const names = [];
    do {
      const response = await request('get_api', { library, entrypoint, version, offset });
      assert.ok(!response.isError);
      const { data } = response.structuredContent;
      assert.equal(data.total, exports.length);
      assert.equal(data.offset, names.length);
      assert.ok(data.exports.length <= 25);
      names.push(...data.exports.map(s => s.name));
      assert.ok(data.nextOffset === null || data.nextOffset > offset);
      offset = data.nextOffset;
    } while (offset !== null);
    assert.deepEqual(names, exports.map(e => e.name));
    if (names.length) {
      const symbol = names.at(-1);
      const response = await request('get_api', { library, entrypoint, symbol });
      assert.deepEqual(response.structuredContent.data.contract, exports.at(-1));
    }
  }
  const wrong = await request('get_api', { entrypoint: '@neural-maps/react' });
  assert.equal(wrong.isError, true);
  assert.match(wrong.content[0].text, /maps-react/);
  const bad = await request('get_example', { library: 'vue', id: 'map-vue' });
  assert.equal(bad.isError, true);
  assert.match(bad.content[0].text, /forms/);
});

test('search rejects invented paths, ranks exact names and ignores absent selectors', () => {
  const web = loadCatalog();
  assert.deepEqual(search(web, '@neural-ui/core/CompletelyImaginary'), []);
  const hits = search(web, '@neural-ui/core/button');
  assert.equal(hits[0].id, 'references/api/button');
  assert.ok(hits.every(x => x.excerpt.includes('@neural-ui/core/button') && x.excerpt.length <= 1800));
  assert.equal(components(loadCatalog('react'), ' button ')[0].name, 'Button');
  assert.deepEqual(components(loadCatalog('vue'), 'undefined'), []);
});

test('distinguish product and type-only imports from React runtime bindings', () => {
  const { api } = loadCatalog('react');
  const check = text => analyzeSource(text, api, 'Case.tsx');
  assert.ok(check("import { Ghost } from '@neural-maps/react'").errors.length);
  for (const specifier of ['type { Button as B }', '{ type Button as B }']) {
    assert.match(check("import " + specifier + " from '@neural-ui/react'; const v=<B/>").errors.join(), /Type-only/);
  }
  const mixed = check("import {Button} from '@neural-ui/react'; import {Chart} from '@neural-charts/react'; const v=<Button/>");
  assert.deepEqual(mixed.errors, []);
  assert.ok(mixed.warnings.length);
});

test('check actual Chart declarations, required props, inherited callbacks and SFC events', () => {
  const vue = loadCatalog('charts-vue').api;
  const react = loadCatalog('charts-react').api;
  const sfc = props => analyzeSource('<script setup lang="ts">import { Chart as Plot } from "@neural-charts/vue"</script><template><Plot ' + props + '/></template>', vue, 'Plot.vue');
  const jsx = props => analyzeSource("import { Chart as Plot } from '@neural-charts/react'; const view=<Plot " + props + "/>", react, 'Plot.tsx');
  const good = sfc(':data="d" :options="o" @point-activate="onPoint"');
  assert.deepEqual(good.errors, []);
  assert.deepEqual(good.warnings, []);
  assert.equal(good.templatesChecked, 1);
  assert.deepEqual(jsx('data={d} options={o} onPointActivate={onPoint}').errors, []);
  for (const check of [jsx, sfc]) {
    assert.match(check('').errors.join(), /data/);
    assert.match(check('').errors.join(), /options/);
    assert.match(check('invented').errors.join(), /invented/);
  }
});

session('single and batch diagnostics are bounded with original counts', async (_, request) => {
  const source = Array.from({ length: 1100 }, (_, i) => "import {Fake" + i + "} from '@neural-ui/core/button';").join('');
  for (const batch of [false, true]) {
    const response = batch
      ? await request('validate_usage_batch', { files: [{ filename: 'a.ts', source }] })
      : await request('validate_usage', { source, compact: true });
    const { data } = response.structuredContent;
    assert.equal(data.compilationChecked, false);
    const report = batch ? data.files[0] : data;
    assert.equal(report.errorCount, 1100);
    assert.equal(report.errors.length, 5);
    assert.ok(response.content[0].text.length < 1200);
  }
});

test('mixed SFCs validate only their selected contracts and report the other scope', () => {
  const text = '<script setup lang="ts">import {Chart} from "@neural-charts/vue";import {NeuButton} from "@neural-ui/vue"</script>' +
    '<template><Chart :data="d" :options="o"/><NeuButton/></template>';
  for (const library of ['vue', 'charts-vue']) {
    const api = loadCatalog(library).api;
    const good = analyzeSource(text, api, 'App.vue');
    assert.deepEqual(good.errors, []);
    assert.equal(good.templatesChecked, 1);
    assert.match(good.warnings.join(), /other imports/);
    const bad = analyzeSource(text.replace(library === 'vue' ? '<NeuButton' : '<Chart', '$& invented'), api, 'App.vue');
    assert.match(bad.errors.join(), /invented/);
    assert.match(analyzeSource(text + '<script setup></script>', api, 'App.vue').errors.join(), /Duplicate script/);
    assert.match(analyzeSource(text.replace('import {', 'import type {').replace('import {NeuButton', 'import type {NeuButton'), api, 'App.vue').errors.join(), /Type-only/);
  }
  assert.match(analyzeSource('const x = 1', loadCatalog().api).warnings.join(), /No named Neural/);
});
