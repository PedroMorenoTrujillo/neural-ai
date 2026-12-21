import { WEB_VERSION, WEB_SKILL_VERSION } from '../scripts/release-state.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { inventory, compareApi, root } from '../scripts/api.mjs';
import { validateSource, validateSkill, validateAuthored, localLinks, walk } from '../scripts/validate.mjs';

const api = inventory();
const validSkill = fs.readFileSync(path.join(root,'skills/neural-ui/SKILL.md'),'utf8');
test('the portable Web reference retains all date overloads and public type names', () => {
  const reference = slug => fs.readFileSync(path.join(root, 'skills/neural-ui/references/api', slug + '.md'), 'utf8');
  const dates = reference('date-input');
  assert.equal(dates.match(/function emptyDateValue/g)?.length, 8);
  assert.match(dates, /'multiple'\): readonly CivilDate\[\]/);
  assert.match(reference('modal'), /open<T = unknown, R = unknown>/);
  for (const slug of ['autocomplete', 'cascade-select', 'listbox', 'menu', 'pick-list', 'select', 'toggle-button-group', 'tree-select']) {
    assert.doesNotMatch(reference(slug), /\bNeu\w+\$\d+/);
  }
});

test('only imported aliases of public symbols are normalized, leaving strings and unrelated aliases intact', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'public-types-'));
  try {
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
      name: '@neural-ui/core', version: '1.0.0', exports: { '.': { types: './index.d.ts' } },
    }));
    fs.writeFileSync(path.join(dir, 'shared.d.ts'), 'export interface Item {}\nexport interface Hidden {}');
    fs.writeFileSync(path.join(dir, 'index.d.ts'), [
      "import { Item as Item$1, Hidden as Hidden$2 } from './shared';",
      "export { Item } from './shared';",
      "export type Entry = Item$1 | Hidden$2 | 'Item$1';",
      "export declare function read(mode: 'first'): Item$1;",
      "/** @internal */ export declare function read(mode: 'internal'): Hidden$2;",
      "export declare function read(mode: 'last'): Item$1;",
    ].join('\n'));
    const symbols = inventory(dir, { tokens: [], assets: {} }).entrypoints['@neural-ui/core'].symbols;
    const signature = name => symbols.find(symbol => symbol.name === name).declaration;
    assert.match(signature('Entry'), /Item \| Hidden\$2 \| 'Item\$1'/);
    assert.equal(signature('read').split('\n').length, 2);
    assert.doesNotMatch(signature('read'), /internal|Item\$/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('portable frontmatter validates and rejects nonportable or malformed metadata', () => {
  assert.deepEqual(validateSkill(validSkill),[]);
  assert.ok(validateSkill(validSkill.replace('name: neural-ui','name: Invalid_Name')).length);
  assert.ok(validateSkill(validSkill.replace('license: MIT','context: fork')).length);
  assert.ok(validateSkill(validSkill.replace(`version: "${WEB_SKILL_VERSION}"`,'version: 123')).length);
});
test('all shipped example imports and templates are valid', () => {
  for (const file of walk(path.join(root,'skills/neural-ui/examples'))) assert.deepEqual(validateSource(fs.readFileSync(file,'utf8'),api,file),[]);
});
test('invalid exports, deep imports and Neural Native imports are rejected', () => {
  for (const text of ["import { Imaginary } from '@neural-ui/core/input';", "import { NeuInputComponent } from '@neural-ui/core/input/private';", "import { Anything } from '@neural-native/core';"]) assert.ok(validateSource(text,api).length);
});
test('legacy install instructions, wrong documentation versions and invented tokens fail', () => {
  const tokens = new Set(api.tokens.map(token=>token.name));
  assert.deepEqual(validateAuthored(`npm install @neural-ui/core@${WEB_VERSION}; --neu-bg`,api.version,tokens),[]);
  for (const route of ['angular/v2/es','v2/en']) assert.deepEqual(validateAuthored('https://ui.neuralui.org/'+route,api.version,tokens),[]);
  for(const text of ['npm install @neural-ui/core@^1.0.0','https://ui.neuralui.org/angular/v1/es','https://ui.neuralui.org/vue/v1/en','https://ui.neuralui.org/v1/en/components','--neu-imaginary-background']) assert.ok(validateAuthored(text,api.version,tokens).length);
  for(const entry of ['organization-chart','scheduler-gantt']) assert.ok(validateSource(`import { Imaginary } from '@neural-ui/core/${entry}';`,api).length);
});
test('supported public surface excludes physically exported internal entrypoints', () => {
  for (const entry of ['internal','internal-state','icon-outlet-internal','menu-shared','menu-tiered']) assert.equal(api.entrypoints[`@neural-ui/core/${entry}`],undefined);
  assert.ok(validateSource("import { Any } from '@neural-ui/core/internal';",api).length);
});
test('unknown selector, input and output fail before publication', () => {
  const base = "import { Component } from '@angular/core'; import { NeuInputComponent } from '@neural-ui/core/input'; @Component({imports:[NeuInputComponent],template:`<neu-input [value]=\"name\" />`}) class Demo {}";
  assert.deepEqual(validateSource(base,api),[]);
  for (const text of [base.replace('neu-input','neu-imaginary'), base.replace('[value]','[invented]'),base.replace('[value]=\"name\"','(invented)=\"save()\"')]) assert.ok(validateSource(text,api).length);
});
test('removed component and entrypoint are reported as breaking API drift', () => {
  const next = structuredClone(api);
  delete next.entrypoints['@neural-ui/core/input'];
  next.entrypoints['@neural-ui/core/button'].symbols = [];
  const changes = compareApi(api,next);
  assert.ok(changes.some(x=>x==='Removed entrypoint: @neural-ui/core/input'));
  assert.ok(changes.some(x=>x.includes('Removed export: @neural-ui/core/button#NeuButtonComponent')));
});
test('removed input and changed payload are contract changes', () => {
  const next = structuredClone(api);
  next.entrypoints['@neural-ui/core/input'].symbols.find(s=>s.name==='NeuInputComponent').inputs.pop();
  assert.ok(compareApi(api,next).some(x=>x==='Changed contract: @neural-ui/core/input#NeuInputComponent'));
});
test('broken references are rejected', () => {
  assert.ok(localLinks(path.join(root,'README.md'),'[bad](missing-reference.md)').length);
});
test('installable skill remains self-contained when copied into each agent directory', () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(),'neural-ai-install-'));
  try {
    for (const folder of ['.agents/skills','.claude/skills']) {
      const destination = path.join(temporary,folder,'neural-ui');
      fs.cpSync(path.join(root,'skills/neural-ui'),destination,{recursive:true,errorOnExist:true});
      assert.deepEqual(validateSkill(fs.readFileSync(path.join(destination,'SKILL.md'),'utf8')),[]);
      for (const file of walk(destination).filter(f=>f.endsWith('.md'))) assert.deepEqual(localLinks(file,fs.readFileSync(file,'utf8')),[]);
    }
  } finally { fs.rmSync(temporary,{recursive:true,force:true}); }
});
