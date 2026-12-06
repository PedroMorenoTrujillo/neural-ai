import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_VERSION, NATIVE_VERSION } from '../../scripts/release-state.mjs';
import { connect, call } from './helpers.mjs';

const validButton = `import { Component } from '@angular/core';
import { NeuButtonComponent } from '@neural-ui/core/button';
@Component({ imports: [NeuButtonComponent], template: '<button neu-button (neuClick)="save()">Guardar</button>' })
class Example { save() {} }`;
const invalidButton = validButton.replace('(neuClick)', '(pressed)');

test('batch stdio returns ordered results and the same findings as individual validation', { timeout: 30000 }, async () => {
  const { client, stderr } = await connect();
  try {
    const scope = { library: 'web', version: WEB_VERSION };
    const files = [
      { filename: 'save.ts', source: validButton },
      { filename: 'other.ts', source: invalidButton },
      { filename: 'save.ts', source: "throw new Error('NOT_EXECUTED');" },
    ];
    const report = await call(client, 'validate_usage_batch', { ...scope, files });
    assert.equal(report.valid, false);
    assert.equal(report.compilationChecked, false);
    assert.deepEqual(report.summary, { total: 3, valid: 2, invalid: 1, notAnalyzed: 0 });
    assert.deepEqual(report.files.map(item => item.filename), files.map(item => item.filename));
    for (const [index, file] of files.entries()) {
      const single = await call(client, 'validate_usage', { ...scope, ...file });
      const result = report.files[index];
      assert.equal(result.status, single.valid ? 'valid' : 'invalid');
      assert.deepEqual(result.errors, single.errors);
      assert.deepEqual(result.warnings, single.warnings);
      assert.equal(result.templatesChecked, single.templatesChecked);
    }
    assert.match(report.files[1].errors.join(), /Unknown output: button.pressed/);
    const native = await call(client, 'validate_usage_batch', { library: 'native', version: NATIVE_VERSION, files: [files[0]] });
    assert.match(native.files[0].errors.join(), /Web import forbidden in Native/);
    assert.equal(stderr(), '');
  } finally { await client.close(); }
});

test('batch limits and compact diagnostics do not block later calls', { timeout: 30000 }, async () => {
  const { client } = await connect();
  try {
    const file = { filename: 'example.ts', source: 'const x = 1;' };
    const callBatch = arguments_ => client.callTool({ name: 'validate_usage_batch', arguments: arguments_ });
    for (const args of [
      { files: [] },
      { files: Array(17).fill(file) },
      { files: [{ ...file, filename: '../hidden.ts' }] },
      { files: [{ ...file, path: '/etc/passwd' }] },
      { files: [{ ...file, source: '💡'.repeat(16385) }] },
      { files: Array(5).fill({ ...file, source: ' '.repeat(65536) }) },
      { library: 'native', version: WEB_VERSION, files: [file] },
    ]) assert.equal((await callBatch(args)).isError, true);
    const maximum = await call(client, 'validate_usage_batch', { library: 'web', version: WEB_VERSION, files: Array(16).fill(file) });
    assert.equal(maximum.summary.valid, 16);
    const noisy = Array.from({ length: 10 }, (_, index) =>
      `import { NeuMissing${index} } from '@neural-ui/core/${'x'.repeat(260)}${index}';`).join('\n');
    const bounded = await call(client, 'validate_usage_batch', { files: [{ ...file, source: noisy }] });
    assert.equal(bounded.files[0].errorCount, 10);
    assert.equal(bounded.files[0].errors.length, 5);
    assert.ok(bounded.files[0].errors.every(message => message.length === 240 && message.endsWith('…')));
  } finally { await client.close(); }
});
