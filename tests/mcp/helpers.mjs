import { MAPS_VERSIONS, WEB_VERSION, REACT_NATIVE_VERSION, REACT_VERSION, VUE_VERSION, NATIVE_VERSION, CHARTS_VERSION, CHARTS_BROWSER_VERSIONS } from '../../scripts/release-state.mjs';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const cli = fileURLToPath(new URL('../../packages/mcp/dist/cli.js', import.meta.url));

export function webSkillSources(directory, extension) {
  const source = join(root, 'skills', 'neural-ui', directory);
  return readdirSync(source, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith(extension))
    .map(entry => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
}

export async function connect(path = cli, options = {}) {
  const client = new Client({ name: 'neural-ai-verification', version: '0.1.0' }, { versionNegotiation: { mode: 'auto' } });
  const transport = new StdioClientTransport({ command: process.execPath, args: [path], stderr: 'pipe', ...options });
  let stderr = '';
  transport.stderr?.on('data', data => { stderr += data.toString(); });
  await client.connect(transport);
  return { client, transport, stderr: () => stderr };
}
export async function call(client, name, args) {
  const response = await client.callTool({ name, arguments: args });
  assert.equal(response.isError, undefined, JSON.stringify(response.content));
  const versions = { web: WEB_VERSION, react: REACT_VERSION, 'react-native': REACT_NATIVE_VERSION, vue: VUE_VERSION, native: NATIVE_VERSION, 'charts-native': CHARTS_VERSION };
  assert.equal(response.structuredContent.version, args?.version ?? versions[args?.library ?? 'web']);
  assert.deepEqual(JSON.parse(response.content[0].text), response.structuredContent);
  return response.structuredContent.data;
}

export async function assertChartsBrowser(client) {
  const exported = { web: 'createChart', angular: 'NeuralChart', react: 'Chart', vue: 'Chart' };
  for (const [library, version] of Object.entries(CHARTS_BROWSER_VERSIONS)) {
    const adapter = library.replace('charts-', '');
    const entrypoint = `@neural-charts/${adapter}`;
    const chart = (name, args = {}) => call(client, name, { library, version, ...args });
    const api = await chart('get_api', { entrypoint, symbol: exported[adapter] });
    assert.equal(api.contract.name, exported[adapter]);
    if (adapter === 'web') {
      for (const [module, symbol] of [
        ['live', 'createLiveChartSource'], ['density', 'createLineEnvelope'],
        ['audio', 'createChartSonification'], ['financial', 'createFinancialViewport'],
      ]) {
        const result = await chart('get_api', { entrypoint: entrypoint + '/' + module, symbol });
        assert.equal(result.contract.name, symbol);
      }
    } else {
      const activation = await chart('get_api', { entrypoint, symbol: 'ChartPlotActivation' });
      assert.equal(activation.contract.name, 'ChartPlotActivation');
    }
    if (adapter === 'angular') {
      assert.equal(api.contract.selector, 'nc-chart');
      assert.ok(api.contract.inputs.some(field => field.alias === 'data' && field.required));
      assert.ok(api.contract.outputs.some(field => field.alias === 'pointActivate'));
    }
    if (adapter === 'react' || adapter === 'vue') {
      const list = await chart('list_components', { kind: 'component' });
      assert.ok(list.items.some(item => item.name === 'Chart' && item.entrypoint === entrypoint));
    }
    const example = await chart('get_example', { id: `line-${adapter}` });
    assert.ok(example.text.includes(entrypoint));
    const report = await chart('validate_usage', { source: example.text, filename: example.source.split('/').at(-1) });
    assert.equal(report.valid, true, JSON.stringify(report));
    if (adapter === 'angular') assert.ok(report.templatesChecked > 0);
    const docs = await chart('search_documentation', { query: 'chart' });
    assert.ok(docs.results.length && docs.results.every(item => item.uri.startsWith(`neural-${library}://`)));
    const response = await client.readResource({ uri: docs.results[0].uri });
    assert.ok(response.contents[0].text.includes(docs.results[0].excerpt));
    assert.equal((await client.callTool({ name: 'get_api', arguments: { library, version: WEB_VERSION, entrypoint } })).isError, true);
    assert.equal((await client.callTool({ name: 'get_api', arguments: { library, version, entrypoint: '@neural-charts/native' } })).isError, true);
  }
}

export async function assertChartsNative(client) {
  const scope = { library: 'charts-native', version: CHARTS_VERSION };
  const chart = (name, args = {}) => call(client, name, { ...scope, ...args });
  const list = await chart('list_components');
  assert.ok(list.items.some(item => item.name === 'NativeDataChart' && item.selector.includes('neu-c-chart')));
  const api = await chart('get_api', { entrypoint: '@neural-charts/native', symbol: 'NativeDataChart' });
  assert.ok(api.contract.inputs.some(input => input.alias === 'data' && input.required));
  assert.ok(api.contract.outputs.some(output => output.alias === 'interactionChange'));
  assert.equal((await chart('get_api', { entrypoint: '@neural-charts/native/plan', symbol: 'planNativeChart' })).contract.name, 'planNativeChart');
  assert.equal((await chart('get_api', { entrypoint: '@neural-charts/native', symbol: 'NativeStellarData' })).contract.name, 'NativeStellarData');
  for (const symbol of ['PlanSpaceOptions', 'PlanSpaceCamera']) {
    assert.equal((await chart('get_api', { entrypoint: '@neural-charts/native', symbol })).contract.name, symbol);
  }
  const docs = await chart('search_documentation', { query: 'heatmap colour' });
  assert.ok(docs.results[0].uri.startsWith('neural-charts-native://'));
  assert.ok((await client.readResource({ uri: docs.results[0].uri })).contents[0].text.includes(docs.results[0].excerpt));
  for (const id of ['line', 'customization', 'heatmap', 'panels', 'drilldown', 'navigator', 'stellar']) {
    const example = await chart('get_example', { id });
    const result = await chart('validate_usage', { source: example.text });
    assert.equal(result.valid, true, id);
    assert.equal(result.compilationChecked, false);
    assert.ok(result.templatesChecked > 0);
  }
  const example = await chart('get_example', { id: 'customization' });
  const missingDirective = await chart('validate_usage', { source: example.text.replaceAll('NativeChartTooltipTemplate, ', '') });
  assert.ok(missingDirective.errors.some(error => error.includes('neuChartTooltip')));
  const webImport = await chart('validate_usage', { source: "import { NeuButtonComponent } from '@neural-ui/core/button';" });
  assert.equal(webImport.valid, false);
  for (const [name, args] of [
    ['get_api', { ...scope, entrypoint: '@neural-ui/native/button' }],
    ['get_api', { library: 'web', entrypoint: '@neural-charts/native' }],
    ['list_components', { ...scope, version: WEB_VERSION }],
    ['get_example', { ...scope, id: 'forms' }],
  ]) assert.equal((await client.callTool({ name, arguments: args })).isError, true);
}

export async function assertConsumer(client, webVersion = WEB_VERSION, batch = true) {
  const webCall = (name, args = {}) => call(client, name, { version: webVersion, ...args });
  assert.equal(client.getNegotiatedProtocolVersion(), '2026-07-28');
  const names = ['get_api', 'get_example', 'list_components', 'search_documentation', 'validate_usage'];
  if (batch) names.push('validate_usage_batch');
  assert.deepEqual((await client.listTools()).tools.map(tool => tool.name).sort(), names);
  assert.ok((await webCall('list_components')).total > 0);
  assert.equal((await webCall('get_api', { entrypoint: '@neural-ui/core/button', symbol: 'NeuButtonComponent' })).contract.selector, 'button[neu-button]');
  assert.ok((await webCall('search_documentation', { query: 'SSR' })).results.length > 0);
  for (const id of ['forms', 'table', 'navigation', 'overlays', 'theme']) {
    const example = await webCall('get_example', { id });
    assert.equal((await webCall('validate_usage', { source: example.text })).valid, true);
  }
  assert.ok((await client.readResource({ uri: 'neural-ui://docs/references/forms' })).contents[0].text.length > 0);
}

export async function assertBatchConsumer(client, version) {
  const valid = "import { NeuButtonComponent } from '@neural-ui/core/button';";
  const report = await call(client, 'validate_usage_batch', {
    library: 'web', version, files: [
      { filename: 'valid.ts', source: valid },
      { filename: 'invalid.ts', source: valid.replace('NeuButtonComponent', 'NeuMissing') },
    ],
  });
  assert.equal(report.compilationChecked, false);
  assert.deepEqual(report.summary, { total: 2, valid: 1, invalid: 1, notAnalyzed: 0 });
  assert.match(report.files[1].errors.join(), /Unknown public export/);
}

export async function assertReact(client) {
  const request = (tool, args) => call(client, tool, { library: 'react', version: REACT_VERSION, ...args });
  const result = await request('list_components', { query: 'Button' });
  assert.ok(result.items.some(x => x.name === 'Button' && x.entrypoint === '@neural-ui/react/button'));
  const api = await request('get_api', { entrypoint: '@neural-ui/react', symbol: 'Dialog' });
  assert.ok(api.contract.variants[0].props.some(p => p.required && p.name === 'onOpenChange'));
  const search = await request('search_documentation', { query: 'Dialog' });
  assert.ok(search.results.some(x => x.uri.startsWith('neural-ui-react://')));
  const files = [];
  for (const id of ['forms','overlays','table','theme']) {
    const example = await request('get_example', { id });
    assert.ok(example.text.includes('@neural-ui/react'));
    files.push({ filename: id + '.tsx', source: example.text });
  }
  const batch = await request('validate_usage_batch', { files });
  assert.equal(batch.valid, true, JSON.stringify(batch.files));
  const invalid = await request('validate_usage', { source: "import { Input as Field } from '@neural-ui/react/input'; const x = <Field typo />;" });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.some(e => e.includes('typo')));
  assert.ok(invalid.errors.some(e => e.includes('label')));
}

export async function assertVue(client) {
  const request = (tool,args) => call(client,tool,{library:'vue',version:VUE_VERSION,...args});
  const result = await request('list_components',{query:'NeuButton'});
  assert.ok(result.items.some(x=>x.entrypoint==='@neural-ui/vue' && x.name==='NeuButton' && x.kind==='component'));
  const directives = await request('list_components',{kind:'directive',query:'Tooltip'});
  assert.deepEqual(directives.items.map(x=>x.name),['vNeuTooltip']);
  const {contract} = await request('get_api',{entrypoint:'@neural-ui/vue',symbol:'NeuInput'});
  assert.ok(contract.props.some(p=>p.name==='value'));
  assert.ok(contract.events.some(e=>e.name==='update:value'));
  assert.ok(contract.slots.some(slot => slot.name === 'start'));
  const tone = await request('get_api', {entrypoint: '@neural-ui/vue', symbol: 'NeuButtonTone'});
  assert.equal(tone.contract.kind, 'type');
  assert.match(tone.contract.signature, /'brand'/);
  const table = await request('get_api', {entrypoint: '@neural-ui/vue', symbol: 'NeuTable'});
  assert.ok(table.contract.props.some(prop => prop.name === 'rowKey' && prop.required));
  const found = await request('search_documentation',{query:'NeuInput'});
  assert.ok(found.results.length && found.results.every(x=>x.uri.startsWith('neural-ui-vue://')));
  const docs = await client.readResource({uri:'neural-ui-vue://docs/references/api/input'});
  assert.ok(docs.contents[0].text.includes('NeuInput'));
  const files = [];
  for(const id of ['forms','overlays']) {
    const example = await request('get_example',{id});
    assert.ok(example.source.endsWith('.vue'));
    const res = await client.readResource({uri:'neural-ui-vue://examples/examples/'+id});
    assert.equal(example.text,res.contents[0].text);
    files.push({filename:id+'.vue',source:example.text});
  }
  const validation = await request('validate_usage_batch',{files});
  assert.equal(validation.valid,true,JSON.stringify(validation.files));
  assert.equal(validation.files[0].templatesChecked,3);
  const bad = await request('validate_usage',{filename:'bad.vue',source:files[0].source.replace('v-model:value','v-model:typo')});
  assert.equal(bad.valid,false);
  assert.ok(bad.errors.some(e=>e.includes('typo')));
}

export async function assertMaps(client) {
  for (const [adapter, symbol] of Object.entries({ core: 'planMap', web: 'createMap', angular: 'NeuralMap', react: 'NeuralMap', vue: 'NeuralMap' })) {
    const library = 'maps-' + adapter;
    const scope = { library, version: MAPS_VERSIONS[library] };
    const entrypoint = '@neural-maps/' + adapter;
    const request = (name, args) => call(client, name, { ...scope, ...args });
    const { contract } = await request('get_api', { entrypoint, symbol });
    assert.equal(contract.name, symbol);
    assert.equal(contract.runtime, true);
    const example = await request('get_example', { id: 'map-' + adapter });
    assert.match(example.text, /prepareMap/);
    const filename = 'map-' + adapter + (adapter==='react'?'.tsx':adapter==='vue'?'.vue':'.ts');
    assert.ok(example.source.endsWith(filename));
    const resource = await client.readResource({uri:'neural-maps-'+adapter+'://examples/examples/map-'+adapter});
    assert.equal(resource.contents[0].text, example.text);
    const report = await request('validate_usage', { source: example.text, filename });
    assert.ok(report.valid, JSON.stringify(report.errors));
    assert.equal(report.compilationChecked,false);
    assert.ok((await request('search_documentation', { query: 'TopoJSON' })).results.every(hit=>hit.uri.startsWith('neural-maps-'+adapter+'://')));
    assert.ok((await request('search_documentation', { query: 'TopoJSON' })).results.length);
    assert.ok((await client.readResource({ uri: 'neural-maps-' + adapter + '://docs/references/' + adapter })).contents[0].text.includes('GeoJSON'));
    for(const args of [{...scope,entrypoint:'@neural-ui/core'},{...scope,entrypoint:'@neural-maps/'+(adapter==='react'?'vue':'react')},{...scope,version:scope.version==='1.0.0'?'1.0.1':'1.0.0',entrypoint}]){
      assert.ok((await client.callTool({name:'get_api',arguments:args})).isError,'cross-scope or wrong version accepted');
    }
    const otherExample = await client.callTool({name:'get_example',arguments:{...scope,id:'map-'+(adapter==='vue'?'react':'vue')}});
    assert.ok(otherExample.isError);
    if (adapter === 'angular') {
      assert.ok(contract.inputs.some(i => i.alias === 'data' && i.required));
      assert.ok(contract.outputs.some(o => o.alias === 'featureSelect'));
      assert.ok(contract.members.some(member=>member.includes('resetView(')));
      assert.ok((await request('list_components', { query: 'NeuralMap' })).items.some(item => item.name === symbol));
      assert.equal((await request('validate_usage', { source: example.text.replace('[data]', '[unknown]'), filename })).valid, false);
    }
    if(['angular','react','vue'].includes(adapter)){
      const invalid = await client.callTool({ name: 'get_api', arguments: { ...scope, entrypoint, symbol: 'prepareMap' } });
      assert.ok(invalid.isError);
      assert.equal((await request('validate_usage',{filename,source:example.text.replace("prepareMap } from '@neural-maps/web'",`prepareMap } from '${entrypoint}'`)})).valid,false);
      assert.equal((await request('validate_usage',{filename,source:example.text.replace(/prepareMap(?= } from '@neural-maps\/web')/,'nonexistentRuntime')})).valid,false);
    }
    if(adapter==='react'||adapter==='vue'){
      assert.equal(contract.kind,'component');
      const props=adapter==='react'?contract.variants[0].props:contract.props;
      assert.deepEqual(props.filter(prop=>prop.required).map(prop=>prop.name),['data']);
      assert.ok(props.some(prop=>prop.name==='onFeatureSelect'));
      assert.ok(props.some(prop=>prop.name==='onClusterSelect'));
      assert.ok(props.some(prop=>prop.name==='onInsetCameraChange'&&prop.type.includes('camera')));
      assert.equal((await request('get_api',{entrypoint,symbol:'Map'})).contract.aliasOf,'NeuralMap');
      const handle=(await request('get_api',{entrypoint,symbol:'MapHandle'})).contract;
      assert.equal(handle.runtime,false);assert.match(handle.declaration,/getController\(\)/);
      assert.equal((await request('get_api',{entrypoint,symbol:'MapProps'})).contract.runtime,false);
      const components=await request('list_components',{kind:'component'});
      assert.deepEqual(components.items.map(item=>item.name).sort(),['Map','NeuralMap']);
      assert.equal((await request('list_components',{kind:'directive'})).total,0);
      assert.equal(report.templatesChecked,1);
      const invalidSources=[
        example.text.replace(adapter==='react'?'data={districts}':':data="districts"',''),
        example.text.replace(adapter==='react'?'onFeatureSelect=':':on-feature-select=',adapter==='react'?'unknownCallback=':':unknown-callback='),
        example.text.replace(entrypoint,'@neural-maps/'+(adapter==='react'?'vue':'react')),
        `import { MapProps } from '${entrypoint}'`,
      ];
      for(const source of invalidSources){
        const invalid=await request('validate_usage',{filename,source});
        assert.equal(invalid.valid,false, JSON.stringify(invalid));
      }
      const batch=await request('validate_usage_batch',{files:[{filename,source:example.text},{filename:'invalid-'+filename,source:invalidSources[0]}]});
      assert.equal(batch.valid,false);assert.deepEqual(batch.files.map(file=>file.status),['valid','invalid']);
      assert.equal(batch.compilationChecked,false);
    }
  }
}

export async function assertReactNative(client) {
  const scope = { library: 'react-native', version: REACT_NATIVE_VERSION };
  const entrypoint = '@neural-ui/react-native';
  const ask = (tool, args) => call(client, tool, { ...scope, ...args });
  const result = await ask('list_components', { limit: 50 });
  const last = await ask('list_components', { offset: 50 });
  assert.equal(result.total, 73);
  assert.equal(new Set([...result.items,...last.items].map(x => x.name)).size, 73);
  const named = await ask('list_components', {query:'NeuButton'});
  assert.equal(named.items[0].entrypoint, entrypoint+'/button');
  for (const path of [entrypoint,entrypoint+'/button']) {
    const {contract} = await ask('get_api',{entrypoint:path,symbol:'NeuButton'});
    assert.ok(contract.callbacks.includes('onPressed'));
    const props = contract.variants[0].props;
    assert.equal(props.find(p=>p.name==='label').required,true);
    assert.equal(props.find(p=>p.name==='variant').default,"'solid'");
    assert.match(props.find(p=>p.name==='onPressed').type,/GestureResponderEvent/);
    const button = "import { NeuButton as Save } from '"+path+"'; export const app = <Save label=\"Save\" onPressed={() => {}} />;";
    for (const [source,valid] of [[button,true],[button.replace('label="Save"',''),false],[button.replace('onPressed','onPress'),false]]) {
      const report = await ask('validate_usage',{source,filename:'save.tsx'});
      assert.equal(report.valid,valid,JSON.stringify(report.errors));
    }
  }
  const {tokens} = await ask('get_api',{entrypoint,symbol:'NeuTokens'});
  assert.equal(tokens.length,30);
  assert.equal(tokens.find(t=>t.name==='metricLine').dark,'fontSize × 2.375');
  const docs = await ask('search_documentation',{query:'NeuButton'});
  assert.ok(docs.results.some(r=>r.uri==='neural-react-native://docs/references/api/button'));
  const files = [];
  for(const id of ['forms','button','number-input','theme','haptics']) {
    const {text} = await ask('get_example',{id});
    files.push({filename:id+'.tsx',source:text});
  }
  assert.equal((await ask('validate_usage_batch',{files})).valid,true);
  for(const [library,path] of [['react',entrypoint],['native',entrypoint],['react-native','@neural-ui/native'],['react-native','@neural-ui/react']]) {
    const bad=await client.callTool({name:'get_api',arguments:{library,entrypoint:path}});
    assert.ok(bad.isError);
    assert.match(bad.content[0].text,/Select library/);
    const report=await call(client,'validate_usage',{library,filename:'wrong.tsx', source:"import { NeuButton } from '"+path+"';"});
    assert.equal(report.valid,false);
  }
  const hint = await client.callTool({name:'get_api',arguments:{...scope,entrypoint,symbol:'Button'}});
  assert.equal(hint.isError,true);
  assert.match(hint.content[0].text,/NeuButton/);
}
