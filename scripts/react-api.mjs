import ts from 'typescript';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const name = '@neural-ui/react';
const base = resolve(root, 'node_modules', name);
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const pkg = json(resolve(base, 'package.json'));
const lock = json(resolve(root, 'package-lock.json')).packages['node_modules/' + name];
const catalog = json(resolve(base, 'dist/catalog.json'));
assert.equal(pkg.name, name);
assert.equal(pkg.version, catalog.version);
assert.equal(pkg.version, lock.version);
assert.equal(pkg.version, json(resolve(root, 'package.json')).devDependencies[name]);
assert.match(lock.integrity, /^sha512-/);
const files = Object.entries(pkg.exports).filter(([,v]) => v.types)
  .map(([key,v]) => [name + key.slice(1), resolve(base, v.types)]);
const program = ts.createProgram(files.map(([,f]) => f), {
  module: ts.ModuleKind.NodeNext, target: ts.ScriptTarget.ES2022,
  types: ['react','react-dom'], strict: true, noEmit: true, skipLibCheck: true
});
const check = program.getTypeChecker();
const describe = (type, where) => check.typeToString(type, where, ts.TypeFormatFlags.NoTruncation);
const origin = symbol => symbol.flags & ts.SymbolFlags.Alias ? check.getAliasedSymbol(symbol) : symbol;
const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const cache = new Map();
function contract(exported) {
  const symbol = origin(exported);
  if (cache.has(symbol)) return { ...cache.get(symbol), name: exported.name };
  const decl = symbol.valueDeclaration ?? symbol.declarations?.[0];
  assert.ok(decl, exported.name);
  const c = {name: exported.name, kind: ts.SyntaxKind[decl.kind], declaration: decl.getText()};
  const type = check.getTypeOfSymbolAtLocation(symbol, decl);
  const call = type.getCallSignatures()[0];
  if (call && /^[A-Z]/.test(symbol.name) && /(?:JSX\.Element|ReactElement|ReactNode)/.test(describe(call.getReturnType(), decl))) {
    c.kind = 'component';
    const arg = call.getParameters()[0];
    const props = arg && check.getTypeOfSymbolAtLocation(arg, decl);
    const variants = props?.isUnion() ? props.types : props ? [props] : [];
    c.variants = variants.map(variant => {
      const fields = [], inherited = [];
      for (const prop of check.getPropertiesOfType(variant)) {
        const d = prop.declarations?.[0];
        if (d && !d.getSourceFile().fileName.startsWith(base + '/')) {
          inherited.push(prop.name);
          continue;
        }
        fields.push({ name: prop.name, required: !(prop.flags & ts.SymbolFlags.Optional),
          type: describe(check.getTypeOfSymbolAtLocation(prop, decl), decl) });
      }
      return {props: fields, inherited, open: Boolean(variant.getStringIndexType())};
    });
  }
  cache.set(symbol,c);
  return c;
}
const entries = {};
for (const [id,file] of files) {
  const mod = check.getSymbolAtLocation(program.getSourceFile(file));
  entries[id] = { types: relative(base,file), sha256: hash(file), symbols: check.getExportsOfModule(mod).map(contract) };
}
const types = [];
for (const [id,file] of files.slice(1)) {
  const local = relative(base,file);
  const declarations = readFileSync(file, 'utf8').trim();
  const slug = id.slice(name.length + 1);
  assert.match(slug, /^[a-z0-9-]+$/);
  types.push('- ['+id+'](types/'+slug+'.md)');
  emit('skills/neural-ui-react/references/types/'+slug+'.md',
    '# '+id+'\n\nPublished declarations from `'+local+'`. Import via the public package path.\n\n```ts\n'+declarations+'\n```\n');
}
emit('skills/neural-ui-react/references/types.md','# React public declarations\n\n'+types.join('\n')+'\n');
const index = [];
for (const item of catalog.components) {
  const component = entries[item.entrypoint]?.symbols.find(s => s.name === item.name);
  assert.equal(component?.kind, 'component', item.name);
  index.push('- ['+item.name+'](api/'+item.slug+'.md) · `'+item.entrypoint+'`');
  const sections = component.variants.map(({props,inherited},i) =>
    ['## '+item.name+(component.variants.length>1?' · variant '+(i+1):''), '',
      ...props.map(p => '- `'+p.name+'`'+(p.required?' (required)':'')+' — `'+p.type.replaceAll('`','\\`')+'`'),
      ...(inherited.length ? ['', 'Inherited React attributes: '+inherited.map(x=>'`'+x+'`').join(', ')+'.'] : [])].join('\n'));
  emit('skills/neural-ui-react/references/api/'+item.slug+'.md',
    ['# '+item.name+' · React '+pkg.version,'`import { '+item.name+' } from "'+item.entrypoint+'";`',...sections].join('\n\n')+'\n');
}
emit('skills/neural-ui-react/references/components.md','# React components\n\n'+index.join('\n')+'\n');
emit('evidence/react-api.json',JSON.stringify({package:name,version:pkg.version,integrity:lock.integrity,
  entrypoints:entries,assets:Object.keys(pkg.exports).filter(k=>typeof pkg.exports[k]==='string').map(k=>name+k.slice(1)),
  tokens: json(resolve(base,'dist/token-manifest.json'))})+'\n');
function emit(file, value) {
  const target = resolve(root,file);
  if (process.argv.includes('--write')) {
    mkdirSync(dirname(target), {recursive:true});
    writeFileSync(target,value);
  } else assert.ok(readFileSync(target,'utf8')===value, 'Stale React reference: '+file);
}
console.log('Verified React declarations and skill for '+name+'@'+pkg.version);
