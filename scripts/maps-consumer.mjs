import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, copyFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';
import { root } from './api.mjs';
import { validateSkill, localLinks } from './validate.mjs';
import { analyzeSource } from '../shared/usage-validator.mjs';

const fixture=join(root,'tests/maps-consumer');
const skill=join(root,'skills/neural-maps');
const requireFixture=createRequire(join(fixture,'package.json'));
const fromFixture=name=>import(pathToFileURL(requireFixture.resolve(name)).href);
const temporary=mkdtempSync(join(fixture,'.compiled-'));
const files={core:'map-core.ts',web:'map-web.ts',angular:'map-angular.ts',react:'map-react.tsx',vue:'map-vue.vue'};
const webApi=JSON.parse(readFileSync(join(root,'evidence/maps-web-api.json'),'utf8'));
const errors=[...validateSkill(readFileSync(join(skill,'SKILL.md'),'utf8'),'neural-maps'), ...localLinks(join(skill,'SKILL.md'),readFileSync(join(skill,'SKILL.md'),'utf8'))];
try{
  for(const [adapter,filename] of Object.entries(files)){
    const source=readFileSync(join(skill,'examples',filename),'utf8');
    const reference=join(skill,'references',adapter+'.md');
    const text=readFileSync(reference,'utf8');
    errors.push(...localLinks(reference,text));
    assert.match(text,new RegExp('npm install @neural-maps/'+adapter+'\\n'));
    assert.doesNotMatch(text,/npm install[^\n]*@neural-maps\/[\w-]+@/);
    const api=JSON.parse(readFileSync(join(root,'evidence/maps-'+adapter+'-api.json'),'utf8'));
    const report=analyzeSource(source,api,filename,['angular','react','vue'].includes(adapter)?webApi:undefined);
    errors.push(...report.errors.map(error=>filename+': '+error));
    if(adapter==='angular'||adapter==='react'||adapter==='vue')assert.ok(report.templatesChecked>0,filename+' template not examined');
    copyFileSync(join(skill,'examples',filename),join(temporary,filename));
  }
  assert.deepEqual(errors,[],'Invalid Maps skill, links or examples');
  const common={target:'ES2022',module:'ESNext',moduleResolution:'Bundler',strict:true,skipLibCheck:true,noEmit:true,jsx:'react-jsx'};
  writeFileSync(join(temporary,'tsconfig.angular.json'),JSON.stringify({compilerOptions:common,angularCompilerOptions:{strictTemplates:true},files:[files.core,files.web,files.angular]}));
  writeFileSync(join(temporary,'tsconfig.adapters.json'),JSON.stringify({compilerOptions:common,files:[files.react,files.vue]}));
  execFileSync(process.execPath,[join(fixture,'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'),'-p','tsconfig.angular.json'],{cwd:temporary,stdio:'inherit'});
  execFileSync(join(fixture,'node_modules/.bin/vue-tsc'),['-p','tsconfig.adapters.json','--noEmit'],{cwd:temporary,stdio:'inherit'});
  console.log('Five skill examples compiled with strict TypeScript, Angular templates and Vue SFC typechecking.');

  const reactSource=readFileSync(join(temporary,files.react),'utf8');
  const reactJs=ts.transpileModule(reactSource,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX},fileName:files.react}).outputText;
  writeFileSync(join(temporary,'map-react.mjs'),reactJs);
  const react=await fromFixture('react');
  const reactDom=await fromFixture('react-dom/server');
  const {App}=await import(pathToFileURL(join(temporary,'map-react.mjs')).href);
  const reactHtml=reactDom.renderToString(react.createElement(App));
  assert.match(reactHtml,/<svg\b/);assert.match(reactHtml,/A \/ B/);
  const {parse,compileScript}=await fromFixture('@vue/compiler-sfc');
  const vueSource=readFileSync(join(temporary,files.vue),'utf8');
  const {descriptor,errors:parseErrors}=parse(vueSource,{filename:files.vue});assert.deepEqual(parseErrors,[]);
  const vueSsr=compileScript(descriptor,{id:'verified-maps-sfc',inlineTemplate:true,templateOptions:{ssr:true}}).content;
  const vueClient=compileScript(descriptor,{id:'verified-maps-sfc',inlineTemplate:true}).content;
  for(const [name,source] of [['map-vue-ssr.mjs',vueSsr],['map-vue-client.mjs',vueClient]])writeFileSync(join(temporary,name),ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText);
  const vue=await fromFixture('vue');const vueRenderer=await fromFixture('vue/server-renderer');
  const {default:vueMap}=await import(pathToFileURL(join(temporary,'map-vue-ssr.mjs')).href);
  const vueHtml=await vueRenderer.renderToString(vue.createSSRApp(vueMap));
  assert.match(vueHtml,/<svg\b/);assert.match(vueHtml,/A \/ B/);
  console.log('Actual React DOM and Vue SSR render the skill maps as static SVG before mounting.');

  if(process.argv.includes('--browser')){
    const {build}=await import('esbuild');
    const {createServer}=await import('node:http');
    const {chromium}=await import('@playwright/test');
    writeFileSync(join(temporary,'browser.mjs'),`import {createElement} from 'react';\nimport {createRoot} from 'react-dom/client';\nimport {createApp} from 'vue';\nimport {App} from './map-react.mjs';\nimport VueMap from './map-vue-client.mjs';\nconst react=createRoot(document.querySelector('#react'));react.render(createElement(App));\nconst vue=createApp(VueMap);vue.mount('#vue');\nwindow.disposeMaps=()=>{react.unmount();vue.unmount();};`);
    const bundled=await build({entryPoints:[join(temporary,'browser.mjs')],bundle:true,format:'esm',platform:'browser',write:false,define:{'process.env.NODE_ENV':'"production"','__VUE_OPTIONS_API__':'true','__VUE_PROD_DEVTOOLS__':'false','__VUE_PROD_HYDRATION_MISMATCH_DETAILS__':'false'}});
    const server=createServer((req,res)=>{if(req.url==='/bundle.js'){res.writeHead(200,{'Content-Type':'text/javascript'});res.end(bundled.outputFiles[0].contents);return;}res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><meta charset="utf-8"><div id="react" style="width:640px"></div><div id="vue" style="width:640px"></div><script type="module" src="/bundle.js"></script>');});
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    let browser;
    try{
      browser=await chromium.launch(process.env.NEURAL_MAPS_CHROMIUM_PATH?{executablePath:process.env.NEURAL_MAPS_CHROMIUM_PATH}:{});
      const page=await browser.newPage({viewport:{width:1000,height:950}});const pageErrors=[];page.on('pageerror',error=>pageErrors.push(error.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      for(const framework of ['react','vue']){
        const map=page.locator('#'+framework); await map.locator('.nm-map-surface').waitFor({state:'visible'});
        await map.locator('[data-feature="A"]').first().click();
        await page.waitForFunction(framework=>document.querySelector('#'+framework+' output').textContent.trim()==='A',framework);
        await map.locator('[data-feature="A"][data-region-state="selected"]').first().waitFor({state:'attached'});
        await map.locator('[data-feature="B"]').first().click();
        await page.waitForFunction(framework=>document.querySelector('#'+framework+' output').textContent.trim()==='B',framework);
        await map.locator('button').first().click();
      }
      await page.evaluate(()=>window.disposeMaps());
      assert.equal(await page.locator('.nm-map-surface').count(),0);
      assert.deepEqual(pageErrors,[]);
      console.log('Chromium: React/Vue skill examples mount actual maps, select A/B, reset view and clean up on unmount.');
    }finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
  }
}finally{rmSync(temporary,{recursive:true,force:true});}
