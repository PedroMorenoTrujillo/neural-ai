import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import ts from 'typescript';
import { REACT_NATIVE_VERSION as version } from './release-state.mjs';
import { fetchNpmArchive } from './npm-archive.mjs';

const root = resolve(import.meta.dirname, '..');
const name = '@neural-ui/react-native';
const pin = JSON.parse(readFileSync(join(root, 'evidence/react-native-sources.json'), 'utf8'));
assert.equal(pin.version, version);
assert.equal(pin.package, name);
const url = 'https://registry.npmjs.org/' + name + '/-/react-native-' + version + '.tgz';
const response = await fetchNpmArchive(url, { attempts: 3 });
assert.ok(response, 'Missing React Native release');
const bytes = Buffer.from(await response.arrayBuffer());
assert.equal('sha512-' + createHash('sha512').update(bytes).digest('base64'), pin.integrity);
const tmp = mkdtempSync(join(tmpdir(), 'neural-rn-contract-'));
const read = f => readFileSync(join(tmp, 'package', f), 'utf8');
const emit = (f, s) => {
  const target = join(root, f);
  if (process.argv.includes('--write')) {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, s);
  } else assert.ok(readFileSync(target, 'utf8') === s, 'Regenerate ' + f);
};
const refs = 'skills/neural-react-native/references/';
const compare = (a,b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
const table = props => [
  '| Name | Type | Required | Default expression |',
  '| --- | --- | --- | --- |',
  ...props.map(p => '| ' + [p.name, p.type, p.required ? 'yes' : 'no', p.default ?? '—']
    .map(x => String(x).replaceAll('|','\\|').replace(/\s+/g,' ')).join(' | ') + ' |'),
].join('\n');

try {
  // Extract the pinned 0.1.0 archive as data only. Never load peer implementations.
  execFileSync('tar', ['-xzf','-', '-C',tmp], {input: bytes});
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.name, name);
  assert.equal(pkg.version, version);
  const files = Object.values(pkg.exports).map(entry => join(tmp,'package',entry.types));
  const program = ts.createProgram(files, {
    strict: true, skipLibCheck: true, types: [], moduleResolution: ts.ModuleResolutionKind.Bundler,
    module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022,
  });
  const checker = program.getTypeChecker();
  const entrypoints = {}, defaults = new Map(), palettes = {}, index = [], tokens = [];
  const syntax = (node) => node.getText().replace(/\s+/g,' ');
  for (const {default: file} of Object.values(pkg.exports)) {
    const source = ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
    for (const node of source.statements) {
      if (ts.isFunctionDeclaration(node) && node.name) {
        const param = node.parameters[0]?.name;
        const values = {};
        const collect = binding => {
          if (!binding || !ts.isObjectBindingPattern(binding)) return;
          for (const part of binding.elements) if (part.initializer)
            values[syntax(part.propertyName ?? part.name)] = syntax(part.initializer);
        };
        collect(param);
        for (const s of node.body?.statements ?? []) if (ts.isVariableStatement(s))
          for (const d of s.declarationList.declarations)
            if (param && d.initializer && syntax(d.initializer) === syntax(param)) collect(d.name);
        defaults.set(node.name.text, values);
      }
      if (!ts.isExpressionStatement(node) || !ts.isBinaryExpression(node.expression)) continue;
      const {left,right} = node.expression;
      const key = syntax(left).match(/^exports\.NEU_(LIGHT|DARK)_TOKENS$/)?.[1];
      if (!key || !ts.isCallExpression(right) || syntax(right.expression)!=='Object.freeze') continue;
      const colors = {};
      for (const field of right.arguments[0].properties) {
        if (ts.isSpreadAssignment(field)) {
          assert.equal(syntax(field.expression),'exports.NEU_LIGHT_TOKENS');
          Object.assign(colors,palettes.LIGHT);
        } else {
          const value = field.initializer;
          assert.ok(ts.isNumericLiteral(value) || ts.isStringLiteral(value));
          colors[syntax(field.name)] = ts.isNumericLiteral(value) ? Number(value.text) : value.text;
        }
      }
      palettes[key] = colors;
    }
  }
  function propsOf(type, component) {
    return checker.getPropertiesOfType(type).map(field => {
      const decl = field.valueDeclaration ?? field.declarations?.[0];
      const type = decl?.type ? syntax(decl.type) : checker.typeToString(checker.getTypeOfSymbolAtLocation(field,decl));
      return { name: field.name, type, required: !(field.flags & ts.SymbolFlags.Optional),
        readonly: !!decl?.modifiers?.some(m => m.kind===ts.SyntaxKind.ReadonlyKeyword),
        default: defaults.get(component)?.[field.name] };
    }).sort(compare);
  }
  const mainNames = new Set();
  for (const [path, entry] of Object.entries(pkg.exports)) {
    const source = program.getSourceFile(join(tmp,'package',entry.types));
    const key = name + path.slice(1);
    const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source)).map(exp => {
      const symbol = exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
      const decl = symbol.valueDeclaration ?? symbol.getDeclarations()[0];
      const item = { name:exp.name, kind:'type', runtime:!!(symbol.flags & ts.SymbolFlags.Value), declaration:syntax(decl) };
      if (ts.isFunctionDeclaration(decl) && /^Neu[A-Z]/.test(exp.name)) {
        const type = checker.getTypeAtLocation(decl.parameters[0]);
        const variants = (type.isUnion() ? type.types : [type]).map(t => ({open:false, inherited:[], props:propsOf(t,exp.name)}));
        item.kind = 'component';
        item.variants = variants;
        const props = variants[0].props;
        item.callbacks = props.filter(p => /^on[A-Z]/.test(p.name)).map(p=>p.name);
      } else if (item.runtime) item.kind = ts.isFunctionDeclaration(decl) ? 'function' : ts.isClassDeclaration(decl) ? 'class' : 'constant';
      if (exp.name==='NeuTokens' && path==='./foundation') {
        for(const p of propsOf(checker.getDeclaredTypeOfSymbol(symbol))) {
          const fallback = ({metricSize:'fontSize × 2',metricLine:'fontSize × 2.375'})[p.name] ?? 'resolved semantic ink';
          tokens.push({...p, light:palettes.LIGHT[p.name] ?? fallback, dark:palettes.DARK[p.name] ?? fallback});
        }
      }
      return item;
    }).sort(compare);
    const types = entry.types.replace(/^\.\//,'');
    entrypoints[key] = {types,sha256:createHash('sha256').update(read(types)).digest('hex'),symbols};
    if (path === '.') continue;
    const id = path.slice(2);
    const primary = !['foundation','theme','haptics'].includes(id);
    const doc = ['# '+key];
    for (const item of symbols) {
      doc.push('## '+item.name,item.declaration);
      if (item.kind !== 'component') continue;
      const props = item.variants[0].props;
      doc.push('import { '+item.name+' } from "'+key+'";',...item.variants.map(v => table(v.props)));
      if (primary && !['NeuDashboardTile','NeuTabPanel'].includes(item.name)) {
        mainNames.add(item.name);
        index.push('- ['+item.name+'](api/'+id+'.md) · [TSX](../examples/'+id+'.tsx)');
      }
    }
    emit(refs+'api/'+id+'.md',doc.join('\n\n')+'\n');
  }
  assert.equal(mainNames.size,73);
  assert.equal(Object.keys(entrypoints).length,77);
  assert.equal(tokens.length,30);
  emit(refs+'components.md','# React Native components\n\nA dash means no literal parameter default was found. Other defaults can depend on application state or context.\n\n'+index.sort().join('\n')+'\n');
  emit(refs+'tokens.md',['# NeuTokens','Pass a typed tokens object to NeuTheme or NeuThemeScope. Numbers are device-independent units except duration in milliseconds. Semantic ink depends on the active surface.',
    '| Token | Type | Light | Dark |','| --- | --- | --- | --- |',
    ...tokens.map(t=>'| '+[t.name,t.type.replaceAll('|','\\|'),t.light,t.dark].join(' | ')+' |')].join('\n')+'\n');
  emit('evidence/react-native-api.json',JSON.stringify({package:name,version,integrity:pin.integrity,entrypoints,tokens,assets:[]},null,2)+'\n');
  console.log(name,version,mainNames.size,'components,',tokens.length,'tokens,',Object.keys(entrypoints).length,'entrypoints');
} finally { rmSync(tmp,{recursive:true,force:true}); }
