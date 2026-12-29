import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { REACT_NATIVE_VERSION } from './release-state.mjs';

const root = resolve(import.meta.dirname, '..');
const modules = resolve(process.argv[2] || root, 'node_modules');
const sdk = join(modules, '@neural-ui/react-native');
const pkg = JSON.parse(readFileSync(join(sdk, 'package.json'), 'utf8'));
assert.equal(pkg.version, REACT_NATIVE_VERSION);
const paths = { 'react-native': [join(modules,'react-native/types_generated/index.d.ts')] };
for (const [key, entry] of Object.entries(pkg.exports)) paths[pkg.name+key.slice(1)] = [join(sdk, entry.types)];
const examples = join(root, 'skills/neural-react-native/examples');
const files = readdirSync(examples).filter(file => file.endsWith('.tsx')).map(file => join(examples, file));
const program = ts.createProgram(files, {
  moduleResolution: ts.ModuleResolutionKind.Bundler, module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, strict: true, noUnusedLocals: true,
  skipLibCheck: true, noEmit: true, paths,
});
const issues = ts.getPreEmitDiagnostics(program);
assert.equal(issues.length, 0, ts.formatDiagnosticsWithColorAndContext(issues, {
  getCurrentDirectory: () => root, getNewLine: () => '\n', getCanonicalFileName: f => f,
}));
console.log(files.length, 'TSX examples compiled against', pkg.name, pkg.version);
