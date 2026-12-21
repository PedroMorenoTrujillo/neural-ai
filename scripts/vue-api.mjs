import ts from 'typescript';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const name = '@neural-ui/vue';
const base = resolve(root, 'node_modules', name);
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const pkg = json(resolve(base, 'package.json'));
const lock = json(resolve(root,'package-lock.json')).packages['node_modules/'+name];
assert.equal(pkg.name, name);
assert.equal(pkg.version, lock.version);
assert.equal(pkg.version, json(resolve(root,'package.json')).devDependencies[name]);
assert.equal(lock.resolved, 'https://registry.npmjs.org/'+name+'/-/vue-'+pkg.version+'.tgz');
assert.match(lock.integrity, /^sha512-/);
assert.deepEqual(Object.keys(pkg.exports).sort(), ['.', './style.css']);
const types = pkg.exports['.'].types;
const entry = resolve(base,types);
const program = ts.createProgram([entry], { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler, strict: true, skipLibCheck: true, types: [] });
const checker = program.getTypeChecker();
const source = program.getSourceFile(entry);
const hash = data => createHash('sha256').update(data).digest('hex');
const paths = new Set();
const registry = await import(name);
const docs = json(resolve(root, 'evidence/vue-docs.json'));
const fmt = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;
function members(type, at) {
  return type ? type.getProperties().filter(p => !p.name.startsWith('__')).map(p => ({
    name:p.name, required:!(p.flags & ts.SymbolFlags.Optional),
    type:checker.typeToString(checker.getTypeOfSymbolAtLocation(p, at),at,fmt)
  })) : [];
}
const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source)).map(exp => {
  const name = exp.name;
  const s = exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
  const at = s.valueDeclaration ?? s.declarations?.[0];
  assert.ok(at,'Missing declaration for '+name);
  const from = relative(base,at.getSourceFile().fileName);
  assert.ok(!from.startsWith('..'),'Foreign declaration '+from);
  paths.add(from);
  const runtime = Object.hasOwn(registry,name);
  const t = runtime ? checker.getTypeOfSymbolAtLocation(s, at) : checker.getDeclaredTypeOfSymbol(s);
  const baseSymbol = {name, from, runtime};
  const instance = t.getConstructSignatures()[0]?.getReturnType();
  const property = (target,k) => {
    const p = target?.getProperty(k);
    return p && checker.getTypeOfSymbolAtLocation(p,at);
  };
  const constructorProps = property(instance,'$props');
  const callable = t.getCallSignatures()[0];
  const params = callable?.getParameters();
  const generic = runtime && from.endsWith('.vue.d.ts') && params?.length;
  if (runtime && (constructorProps || generic)) {
    const props = constructorProps ?? checker.getTypeOfSymbolAtLocation(params[0],at);
    const slots = property(instance,'$slots') ?? (params?.[1] && property(checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(params[1],at)),'slots'));
    const publicProps = members(props,at).filter(p => !/^(?:key|ref|ref_for|ref_key|class|style|onVnode.*)$/.test(p.name));
    const listeners = publicProps.filter(p => /^on[A-Z]/.test(p.name));
    const events = listeners.map(p => ({...p,name:p.name[2].toLowerCase()+p.name.slice(3)}));
    return {...baseSymbol,kind:'component',props:publicProps.filter(p => !listeners.includes(p)),events,
      slots:members(slots && checker.getNonNullableType(slots), at),docs:docs[name]};
  }
  const kind = !runtime ? 'type' : /^vNeu[A-Z]/.test(name) ? 'directive' : callable ? 'function' : 'value';
  const signature = runtime ? checker.typeToString(t, at, fmt) : at.getText();
  return {...baseSymbol,kind,signature,docs:docs[name]};
}).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
assert.deepEqual(symbols.filter(x=>x.runtime).map(x=>x.name).sort(),Object.keys(registry).sort());
const components = symbols.filter(s=>s.kind==='component');
const discoverable = symbols.filter(s=>s.kind==='component' || s.kind==='directive');
const missing = Object.keys(docs).filter(name=>!discoverable.some(c=>c.name===name));
assert.deepEqual(missing, [], 'Missing Vue showcase components: '+missing.join(', '));
const declarations = Object.fromEntries(program.getSourceFiles().filter(s=>s.fileName.startsWith(base+'/')).map(s=>[relative(base,s.fileName),hash(s.text)]).sort(([a],[b])=>a<b?-1:1));
for(const file of paths) assert.ok(declarations[file],file);
const api = {package:name,version:pkg.version,integrity:lock.integrity,
  entrypoints:{[name]:{types,sha256:hash(readFileSync(entry)),symbols}},
  assets:[name+'/style.css'],declarations,tokens:[]};
const writing = process.argv.includes('--write');
function emit(file, text) {
  const path = resolve(root,file);
  if(writing){mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text)}
  else assert.ok(readFileSync(path,'utf8')===text, 'Stale Vue reference: '+file);
}
emit('evidence/vue-api.json',JSON.stringify(api)+'\n');
const refs = 'skills/neural-ui-vue/references/';
const index = ['# Vue UI '+pkg.version,'','Import named exports from `@neural-ui/vue` and load `@neural-ui/vue/style.css` once.',''];
for(const c of discoverable){
  const slug=c.docs ?? c.name;
  index.push('- ['+c.name+'](api/'+slug+'.md)');
  const lines=['# '+c.name+' · Vue UI '+pkg.version,'','`import { '+c.name+' } from "@neural-ui/vue"`'];
  if(c.docs) lines.push('','[Demo EN](https://ui.neuralui.org/vue/v1/en/components/'+slug+') · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/'+slug+')');
  if (c.kind === 'directive') lines.push('', '## Directive', '', '`'+c.signature+'`');
  else for(const key of ['props','events','slots']){
    lines.push('','## '+key,'');
    if(!c[key].length)lines.push('No named '+key+' in the public declaration.');
    for(const member of c[key]) lines.push('- `'+member.name+'`'+(member.required?' (required)':'')+' — `'+member.type.replaceAll('`','\\`')+'`');
  }
  emit(refs+'api/'+slug+'.md',lines.join('\n')+'\n');
}
assert.equal(readdirSync(resolve(root,refs+'api')).length,discoverable.length,'Stale Vue reference files');
for (const kind of ['directive','function','value','type']){
  index.push('','## '+kind,'',...symbols.filter(s=>s.kind===kind).map(s=>'- `'+s.name+'`'));
}
emit(refs+'components.md',index.join('\n')+'\n');
console.log('Verified Vue UI',pkg.version,components.length,'components,',symbols.length,'public exports');
