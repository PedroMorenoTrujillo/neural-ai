import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { connect, call, assertConsumer, assertBatchConsumer, assertChartsNative, assertChartsBrowser, assertReact, assertReactNative, assertVue, assertMaps } from '../tests/mcp/helpers.mjs';
import { CHARTS_BROWSER_VERSIONS, CHARTS_VERSION, MAPS_VERSIONS, NATIVE_VERSION, VUE_VERSION, REACT_NATIVE_VERSION, REACT_VERSION, WEB_VERSION } from './release-state.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = join(root, 'dist/mcp');
mkdirSync(target, { recursive: true });
// Pack never rebuilds silently: verify expected generated files before packing.
assert.ok(readFileSync(join(root, 'packages/mcp/dist/cli.js'), 'utf8').startsWith('#!/usr/bin/env node'));
const [packed] = JSON.parse(execFileSync('npm', ['pack', './packages/mcp', '--json', '--pack-destination', target, '--ignore-scripts'], { cwd: root, encoding: 'utf8' }));
assert.equal(packed.name, 'neural-ui-mcp');
for (const file of packed.files) {
  assert.ok(/^(dist\/|data\/|README\.md$|LICENSE$|package\.json$)/.test(file.path), `Unexpected packed file: ${file.path}`);
  assert.ok(!/node_modules|\.env|package-lock/.test(file.path));
}
for (const path of ['dist/cli.js', 'dist/server.js', 'dist/server.d.ts', 'dist/usage-validator.mjs', 'data/catalog.json', 'data/sha256', 'data/react-native-catalog.json', 'data/react-native-sha256', 'data/react-catalog.json', 'data/react-sha256', 'data/vue-catalog.json', 'data/vue-sha256', 'data/native-catalog.json', 'data/native-sha256', 'data/charts-native-catalog.json', 'data/charts-native-sha256', ...Object.keys({...CHARTS_BROWSER_VERSIONS,...MAPS_VERSIONS}).flatMap(name => [`data/${name}-catalog.json`, `data/${name}-sha256`]), 'README.md', 'LICENSE']) {
  assert.ok(packed.files.some(file => file.path === path), `Missing ${path}`);
}
const archive = join(target, packed.filename);
const sha256 = createHash('sha256').update(readFileSync(archive)).digest('hex');
writeFileSync(join(target, 'SHA256SUMS'), `${sha256}  ${packed.filename}\n`);
const consumer = mkdtempSync(join(tmpdir(), 'neural-mcp-consumer-'));
let connection;
try {
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ private: true }));
  execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', archive], { cwd: consumer, stdio: 'pipe', timeout: 120000 });
  const installed = join(consumer, 'node_modules/neural-ui-mcp');
  const manifest = JSON.parse(readFileSync(join(root, 'server.json'), 'utf8'));
  const published = JSON.parse(readFileSync(join(installed, 'package.json'), 'utf8'));
  assert.equal(published.mcpName, manifest.name);
  assert.equal(published.version, manifest.version);
  assert.deepEqual(manifest.packages, [{
    registryType: 'npm', identifier: published.name, version: published.version, transport: { type: 'stdio' },
  }]);
  assert.equal(new URL(manifest.websiteUrl).protocol, 'https:');
  assert.equal(new URL(manifest.repository.url).protocol, 'https:');
  assert.equal(statSync(join(consumer, 'node_modules/.bin/neural-ui-mcp')).isFile(), true);
  assert.ok((statSync(join(installed, 'dist/cli.js')).mode & 0o111) !== 0);
  // Crash on any runtime network attempt; not just the happy path being offline.
  const guard = join(consumer, 'deny-network.cjs');
  writeFileSync(guard, `const deny=()=>{throw new Error('RUNTIME_NETWORK_FORBIDDEN')};for(const m of ['node:http','node:https']){const x=require(m);x.request=deny;x.get=deny;}require('node:net').Socket.prototype.connect=deny;globalThis.fetch=deny;`);
  connection = await connect(join(installed, 'dist/cli.js'), { command: join(consumer, 'node_modules/.bin/neural-ui-mcp'), args: [], cwd: consumer, env: { PATH: process.env.PATH, NODE_OPTIONS: `--require=${guard}` } });
  const { client } = connection;
  const protocol = client.getNegotiatedProtocolVersion();
  const tools = (await client.listTools()).tools.map(tool => tool.name).sort();
  assert.deepEqual(tools, ['get_api','get_example','list_components','search_documentation','validate_usage','validate_usage_batch']);
  const resources = (await client.listResources()).resources;
  const uris = new Set(resources.map(r => r.uri));
  assert.equal(uris.size, resources.length);
  let entrypoints = 0, examples = 0, documents = 0;
  const webCatalog = JSON.parse(readFileSync(join(installed, 'data/catalog.json'), 'utf8'));
  const versions = { web: WEB_VERSION, react: REACT_VERSION, 'react-native': REACT_NATIVE_VERSION, vue: VUE_VERSION, native: NATIVE_VERSION,
    'charts-native': CHARTS_VERSION, ...CHARTS_BROWSER_VERSIONS, ...MAPS_VERSIONS };
  for (const [library, version] of Object.entries(versions)) {
    const catalog = library === 'web' ? webCatalog :
      JSON.parse(readFileSync(join(installed, 'data', library + '-catalog.json'), 'utf8'));
    assert.equal(catalog.api.version, version);
    const scope = { library, version };
    const scheme = library === 'web' ? 'neural-ui' :
      library === 'react' || library === 'vue' ? 'neural-ui-' + library : 'neural-' + library;
    for (const [entrypoint, contract] of Object.entries(catalog.api.entrypoints)) {
      const info = await call(client, 'get_api', { ...scope, entrypoint });
      assert.deepEqual(info.exports.map(item => item.name), contract.symbols.map(item => item.name));
      assert.equal(info.nextOffset, undefined);
      assert.equal(info.sha256, contract.sha256);
      entrypoints++;
    }
    for (const [kind, entries] of [['docs', catalog.documents], ['examples', catalog.examples]]) {
      for (const item of entries) {
        const uri = scheme + '://' + kind + '/' + item.id;
        assert.ok(uris.delete(uri), uri);
        assert.match(item.source, /^skills\/[a-z-]+\/(references|examples)\/[\w./-]+$/);
        assert.ok(!item.source.includes('..'));
        const expected = readFileSync(join(root, item.source), 'utf8');
        const resource = await client.readResource({ uri });
        assert.equal(resource.contents[0].text, expected, uri);
        if (kind === 'docs') { documents++; continue; }
        const sample = await call(client, 'get_example', { ...scope, id: item.id.slice('examples/'.length) });
        assert.equal(sample.text, expected);
        const result = await call(client, 'validate_usage', { ...scope, filename: item.source.split('/').at(-1), source: sample.text });
        assert.equal(result.valid, true, JSON.stringify(result.errors));
        assert.equal(result.compilationChecked, false);
        examples++;
      }
    }
  }
  assert.equal(uris.size, 0);
  await assertConsumer(client);
  await assertBatchConsumer(client);
  const nativeScope = { library: 'native', version: NATIVE_VERSION };
  assert.equal((await call(client, 'get_api', { ...nativeScope, entrypoint: '@neural-ui/native/button', symbol: 'NeuButtonComponent' })).contract.selector, 'neu-button');
  assert.ok((await call(client, 'list_components', { ...nativeScope })).total > 0);
  assert.ok((await call(client, 'search_documentation', { ...nativeScope, query: 'safe area' })).results.length > 0);
  for (const id of ['forms', 'collections', 'navigation', 'overlays', 'theme', 'haptics', 'section-list', 'breadcrumb', 'pagination', 'detail-list', 'command-palette', 'table', 'scheduler', 'kanban', 'dashboard-grid']) {
    const example = await call(client, 'get_example', { ...nativeScope, id });
    assert.equal((await call(client, 'validate_usage', { ...nativeScope, source: example.text })).valid, true);
  }
  assert.ok((await client.readResource({ uri: 'neural-native://docs/references/forms' })).contents[0].text.length > 0);
  await assertChartsNative(client);
  await assertChartsBrowser(client);
  await assertReact(client);
  await assertReactNative(client);
  await assertVue(client);
  await assertMaps(client);
  assert.equal(connection.stderr(), '');
  await client.close();
  connection = undefined;
  // Corrupt packaged data: fail closed, never leak paths or output banners.
  const original = readFileSync(join(installed, 'data/catalog.json'));
  writeFileSync(join(installed, 'data/catalog.json'), 'corrupted');
  const { spawnSync } = await import('node:child_process');
  const broken = spawnSync(process.execPath, [join(installed, 'dist/cli.js')], { cwd: consumer, encoding: 'utf8' });
  assert.equal(broken.status, 1);
  assert.equal(broken.stdout, '');
  assert.ok(broken.stderr.includes('startup failed') && !broken.stderr.includes(consumer));
  writeFileSync(join(installed, 'data/catalog.json'), original);
  mkdirSync(join(root, 'evidence/mcp'), { recursive: true });
  const report = { testedAt: new Date().toISOString(), package: packed.name, version: packed.version,
    filename: packed.filename, sha256, packedFiles: packed.files.length, unpackedBytes: packed.unpackedSize,
    cleanInstall: true, installedBinExecuted: true, officialSdkClient: '2.3.1', protocol, tools, entrypoints, examples, documents, batchUsage: true, resources: true,
    runtimeNetworkBlocked: true, stdoutProtocolOnly: true, corruptDataFailsClosed: true,
    mapsCatalogues: MAPS_VERSIONS, webCatalogue: WEB_VERSION, reactCatalogue: REACT_VERSION, vueCatalogue: VUE_VERSION, allSixTools: true,
    reactNativeCatalogue: REACT_NATIVE_VERSION, nativeCatalogue: NATIVE_VERSION, nativeAllFiveTools: true,
    publishedToNpm: false, hostAgentSessionsTested: [] };
  writeFileSync(join(root, 'evidence/mcp/package-verification.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`Packed package verified: ${packed.filename}; ${packed.files.length} files, ${packed.unpackedSize} bytes; isolated client + network denial + integrity tests passed`);
} finally {
  if (connection) await connection.client.close();
  rmSync(consumer, { recursive: true, force: true });
}
