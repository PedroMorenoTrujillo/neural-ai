import { WEB_VERSION, NATIVE_VERSION } from '../../scripts/release-state.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { connect, call, root } from './helpers.mjs';
import { loadCatalog, components, search } from '../../packages/mcp/dist/catalog.js';
import { analyzeSource } from '../../shared/usage-validator.mjs';
import { tokenDefaults } from '../../scripts/native-api.mjs';

const catalog = loadCatalog('native');
test('Native catalogue has exact npm-derived bindings, tokens and canonical references', () => {
  assert.deepEqual(catalog.api, JSON.parse(readFileSync(root+'evidence/native-api.json')));
  assert.equal(Object.keys(catalog.api.entrypoints).length,77);
  assert.equal(catalog.api.tokens.length,28);
  for(const doc of [...catalog.documents,...catalog.examples]) assert.equal(doc.text,readFileSync(root+doc.source,'utf8'));
  const input=catalog.api.entrypoints['@neural-ui/native/input'].symbols.find(x=>x.name==='NeuInputComponent');
  assert(input.inputs.some(x=>x.alias==='value'&&x.type.includes('ModelSignal<string>')));
  assert(input.outputs.some(x=>x.alias==='valueChange'));
  assert(!input.members.some(x=>x.includes('activate')||x.includes('ɵ')));
  assert.equal(components(catalog,'NeuButtonComponent').length,1);
  assert.equal(components(catalog,'NeuButtonComponent')[0].selector,'neu-button');
  const sectionList=catalog.api.entrypoints['@neural-ui/native/section-list'].symbols.find(x=>x.name==='NeuSectionListComponent');
  assert.equal(sectionList.selector,'neu-section-list');
  assert(sectionList.inputs.some(x=>x.alias==='refreshing'));
  assert(sectionList.outputs.some(x=>x.alias==='refresh'));
  const dataView=catalog.api.entrypoints['@neural-ui/native/data-view'].symbols.find(x=>x.name==='NeuDataViewComponent');
  assert(dataView.inputs.some(x=>x.alias==='virtualHeight'));
  assert(search(catalog,'safe area',3).every(x=>x.uri.startsWith('neural-native://docs/')));
});
test('Native haptics exposes the real optional adapter and service contract', () => {
  const haptics = catalog.api.entrypoints['@neural-ui/native/haptics'];
  assert(haptics.symbols.some(x => x.name === 'provideNeuHaptics'));
  const service = haptics.symbols.find(x => x.name === 'NeuHaptics');
  assert(service.members.some(x => x.includes('enabled')));
  assert(service.members.some(x => x.includes('available')));
  assert(service.members.some(x => x.includes('play(')));
  const button = catalog.api.entrypoints['@neural-ui/native/button'].symbols.find(x => x.name === 'NeuButtonComponent');
  assert(button.inputs.some(x => x.alias === 'haptic'));
  assert(catalog.examples.some(x => x.id.endsWith('haptics')));
});
test('Native validator rejects Web APIs and events, includes inherited models and keeps form ownership explicit',()=>{
  const prefix="import { Component } from '@angular/core'; import { NeuButtonComponent } from '@neural-ui/native/button'; import { NeuInputComponent } from '@neural-ui/native/input';";
  const source=template=>`${prefix} @Component({template:\`${template}\`}) class Demo {}`;
  assert.deepEqual(analyzeSource(source('<neu-input label="Name" [(value)]="name"/><neu-button label="Save" (pressed)="save()"/>'),catalog.api).errors,[]);
  for(const [template,pattern] of [
    ['<neu-button label="Save" (click)="save()"/>',/Unknown output/],
    ['<neu-button/>',/Missing required input/],
    ['<neu-input [imaginary]="1"/>',/Unknown input/],
    ['<neu-button label="Save" [title]="hint"/>',/Unknown input/],
    ['<button neu-button>Save</button>',/Web DOM/],
  ])assert.match(analyzeSource(source(template),catalog.api).errors.join(),pattern);
  assert.match(analyzeSource("import '@neural-ui/core/button';",catalog.api).errors.join(),/Web import forbidden/);
  assert.match(analyzeSource("import '@neural-ui/native/dist/foundation/mobile.js';",catalog.api).errors.join(),/Unsupported public entrypoint/);
  assert.match(analyzeSource(`${prefix} import { FormField } from '@angular/forms/signals'; @Component({template:'<neu-input [formField]="field" [value]="name"/>'}) class Demo {}`,catalog.api).errors.join(),/Conflicting form/);
});
test('Native tokens are read as literals and never executed',()=>{
  assert.throws(()=>tokenDefaults('export const NEU_LIGHT_TOKENS=Object.freeze({accent:process.exit()});'),/Nonliteral/);
  assert.deepEqual(tokenDefaults('export const NEU_LIGHT_TOKENS=Object.freeze({accent:"red"});').NEU_LIGHT_TOKENS,{accent:'red'});
});
test('real MCP client selects Native on every tool and keeps Web defaults isolated',{timeout:30000},async()=>{
  const {client,stderr}=await connect();
  try{
    const scope={library:'native',version:NATIVE_VERSION};
    const list=await call(client,'list_components',{...scope,query:'NeuButtonComponent'});
    assert.equal(list.total,1);
    assert.equal(list.items[0].entrypoint,'@neural-ui/native/button');
    const api=await call(client,'get_api',{...scope,entrypoint:'@neural-ui/native/input',symbol:'NeuInputComponent'});
    assert(api.contract.inputs.some(x=>x.alias==='value'));
    const haptics=await call(client,'get_api',{...scope,entrypoint:'@neural-ui/native/haptics',symbol:'NeuHaptics'});
    assert(haptics.contract.members.some(x=>x.includes('play(')));
    const docs=await call(client,'search_documentation',{...scope,query:'safe area'});
    const resource=await client.readResource({uri:docs.results[0].uri});
    assert(resource.contents[0].text.includes(docs.results[0].excerpt));
    for(const id of ['forms','collections','navigation','overlays','theme','haptics','section-list','breadcrumb','pagination','detail-list','command-palette','table','scheduler','kanban','dashboard-grid']){
      const example=await call(client,'get_example',{...scope,id});
      const report=await call(client,'validate_usage',{...scope,source:example.text});
      assert.equal(report.valid,true,JSON.stringify(report));
      assert.equal(report.compilationChecked,false);
    }
    for(const args of [
      {library:'native',version:WEB_VERSION}, {library:'web',version:NATIVE_VERSION},
      {library:'web',version:'2.0.1'},
      {library:'../../.env'}, {library:'native',version:'0.1.0-beta.999'},
    ])assert.equal((await client.callTool({name:'list_components',arguments:args})).isError,true);
    for(const args of [
      {library:'native',entrypoint:'@neural-ui/core/button'},
      {entrypoint:'@neural-ui/native/button'},
      {library:'native',entrypoint:'__proto__'},
    ])assert.equal((await client.callTool({name:'get_api',arguments:args})).isError,true);
    await assert.rejects(client.readResource({uri:'neural-native://docs/../../.env'}));
    assert.equal((await call(client,'get_api',{entrypoint:'@neural-ui/core/button',symbol:'NeuButtonComponent'})).contract.selector,'button[neu-button]');
    assert.equal(stderr(),'');
  }finally{await client.close();}
});
