import test from 'node:test';
import assert from 'node:assert/strict';
import { connect, assertVue } from './helpers.mjs';
import { loadCatalog } from '../../packages/mcp/dist/catalog.js';
import { analyzeSource } from '../../shared/usage-validator.mjs';
import { LIBRARY_VERSIONS } from '../../packages/mcp/dist/release-versions.js';

const catalog=loadCatalog('vue');
const check = text=>analyzeSource(text,catalog.api,'Form.vue');
const form = catalog.examples.find(e=>e.id==='examples/forms').text;
test('Vue named models, aliases, directives and imports stay scoped to the real package',()=>{
  const alias=form.replace('NeuInput,','NeuInput as Field,').replace('<NeuInput','<Field');
  assert.equal(check(alias).templatesChecked,3);
  assert.deepEqual(check(alias).errors,[]);
  assert.deepEqual(check(form.replace('<NeuButton','<neu-button').replace('</NeuButton','</neu-button')).errors,[]);
  for(const text of [
    form.replace('v-model:value','v-model'),
    form.replace('v-model:checked','v-model:disabled'),
    form.replace('NeuInput,',''),
    form.replace('@neural-ui/vue','@neural-ui/vue/input'),
    form.replace('@neural-ui/vue','@neural-ui/react'),
    form.replace('@neural-ui/vue','@neural-charts/vue'),
    '<template><div v-neu-tooltip="hint" /></template>',
    '<script setup>import { NeuTable } from "@neural-ui/vue"</script><template><NeuTable /></template>',
    '<script setup src="external.ts"></script><template><NeuInput /></template>',
    '<script setup>import { NeuButtonTone } from "@neural-ui/vue"</script>',
    '<template><NeuButton></template>'
  ])assert.ok(check(text).errors.length,text);
  assert.deepEqual(check("import type { NeuButtonTone } from '@neural-ui/vue'").errors,[]);
  assert.deepEqual(check("import '@neural-ui/vue/style.css'").errors,[]);
});
test('Vue public entrypoints and resources over stdio are isolated from every other catalogue',async()=>{
  const {client}=await connect();
  try{
    await assertVue(client);
    for(const library of Object.keys(LIBRARY_VERSIONS)){
      if(library==='vue')continue;
      for(const [scope,entrypoint] of [[library,catalog.api.package],['vue',loadCatalog(library).api.package]]){
        const bad=await client.callTool({name:'get_api',arguments:{library:scope,entrypoint}});
        assert.equal(bad.isError,true,scope+' / '+entrypoint);
      }
    }
    const wrong=await client.callTool({name:'list_components',arguments:{library:'vue',version:LIBRARY_VERSIONS.web}});
    assert.equal(wrong.isError,true);
  }finally{await client.close()}
});
