import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { inventory, root } from './api.mjs';
import { MAPS_VERSIONS } from './release-state.mjs';

const fixture = join(root, 'tests/maps-consumer');
const lock = JSON.parse(readFileSync(join(fixture, 'package-lock.json'), 'utf8'));
const requireFixture = createRequire(join(fixture,'package.json'));
// The Angular APF uses compiled declarations, and importing its public entry in
// Node must have the official Angular compiler available for its JIT dependency.
await import(pathToFileURL(requireFixture.resolve('@angular/compiler')).href);
const policy = { internalEntrypoints: [], internalDeclarations: [], publicMembers: {}, publicImperativeMembers: {} };
const typeKinds = new Set(['InterfaceDeclaration','TypeAliasDeclaration']);
const read = file=>readFileSync(file,'utf8');
const publicMember = member=>member.name && !member.name.getText().startsWith('ɵ') && !member.modifiers?.some(modifier=>[ts.SyntaxKind.PrivateKeyword,ts.SyntaxKind.ProtectedKeyword].includes(modifier.kind));
function propsFromDeclaration(source){
  const tree=ts.createSourceFile('index.d.ts',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
  const iface=tree.statements.find(node=>ts.isInterfaceDeclaration(node)&&node.name.text==='MapProps');
  assert.ok(iface,'Missing MapProps');
  return iface.members.filter(ts.isPropertySignature).map(member=>({name:member.name.getText(tree), required:!member.questionToken, type:member.type.getText(tree)}));
}
for (const adapter of ['core', 'web', 'angular', 'react', 'vue']) {
  const name = '@neural-maps/' + adapter;
  const path = 'node_modules/' + name;
  const installed = join(fixture,path);
  const pinned = lock.packages[path];
  assert.equal(pinned.version, MAPS_VERSIONS['maps-' + adapter]);
  assert.equal(pinned.resolved, `https://registry.npmjs.org/${name}/-/${adapter}-${pinned.version}.tgz`);
  assert.match(pinned.integrity, /^sha512-/);
  const manifest=JSON.parse(read(join(installed,'package.json')));
  const declaration=read(join(installed,manifest.exports['.'].types));
  const adapterPolicy={...policy};
  if(adapter==='angular'){
    const tree=ts.createSourceFile('index.d.ts',declaration,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
    const component=tree.statements.find(node=>ts.isClassDeclaration(node)&&node.name?.text==='NeuralMap');
    assert.ok(component);
    adapterPolicy.publicImperativeMembers={NeuralMap:component.members.filter(member=>publicMember(member)&&(ts.isMethodDeclaration(member)||member.name.getText()==='mounted')).map(member=>member.name.getText())};
  }
  const api = inventory(installed, { policy:adapterPolicy, inheritedBindings: true, tokens: [], assets: [] });
  api.integrity=pinned.integrity;
  // Match declaration exports to executable JS entrypoints. The adapters use
  // export type *; never advertise leaked runtime exports from this type star.
  for(const [subpath, paths] of Object.entries(manifest.exports)){
    const specifier=subpath==='.'?name:name+subpath.slice(1);
    const entry=api.entrypoints[specifier];
    assert.ok(entry,'Missing entrypoint '+specifier);
    const runtime=await import(pathToFileURL(join(installed,paths.import??paths.default)).href);
    const runtimeNames=new Set(Object.keys(runtime));
    entry.symbols=entry.symbols.filter(symbol=>runtimeNames.has(symbol.name)||typeKinds.has(symbol.kind)).map(symbol=>({...symbol,runtime:runtimeNames.has(symbol.name)}));
    assert.deepEqual(entry.symbols.filter(symbol=>symbol.runtime).map(symbol=>symbol.name).sort(),[...runtimeNames].sort(),specifier+' runtime export mismatch');
  }
  const primary=api.entrypoints[name];
  if(['angular','react','vue'].includes(adapter))assert.match(declaration,/export type \* from '@neural-maps\/web'/);
  if(adapter==='react'||adapter==='vue'){
    const props=propsFromDeclaration(declaration);
    assert.equal(props.filter(prop=>prop.required).map(prop=>prop.name).join(' '),'data');
    for(const symbol of primary.symbols.filter(symbol=>symbol.runtime)){
      assert.ok(['NeuralMap','Map'].includes(symbol.name));
      symbol.kind='component';
      if(symbol.name==='Map')symbol.aliasOf='NeuralMap';
      if(adapter==='react')symbol.variants=[{props,inherited:[],open:false}];
      else {symbol.props=props;symbol.events=[];symbol.slots=[];}
    }
    for(const symbol of ['NeuralMap','Map','MapProps','MapHandle'])assert.ok(primary.symbols.some(contract=>contract.name===symbol));
  }
  assert.equal(api.package, name);
  assert.equal(api.version, pinned.version);
  assert.ok(primary.symbols.length);
  const file = join(root, 'evidence', 'maps-' + adapter + '-api.json');
  const data = JSON.stringify(api, null, 2) + '\n';
  if (process.argv.includes('--write')) writeFileSync(file, data);
  else assert.ok(read(file) === data, 'Outdated public contract for ' + name);
  console.log(`${name}@${api.version}: ${Object.keys(api.entrypoints).length} public entrypoints, ${Object.values(api.entrypoints).reduce((s,e)=>s+e.symbols.length,0)} declaration/runtime exports verified`);
}
