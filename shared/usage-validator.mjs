import ts from 'typescript';
import { parse as parseVue, NodeTypes } from '@vue/compiler-dom';
import { BindingType, CssSelector, DomElementSchemaRegistry, SelectorMatcher, parseTemplate } from '@angular/compiler';

// Shared by repository verification and the MCP. Parses strings only: no resolver,
// compilation, filesystem access, eval, imports of submitted code, or execution.
// Inspect imported JSX components without evaluating expressions or resolving files.
function inspectReact(source, available, errors, warnings, maps = false, typeOnly = new Set(), nativeApi) {
  let templatesChecked = 0;
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText(source);
      const component = available.get(tag);
      if (nativeApi && /^[a-z]/.test(tag) && !tag.includes('.'))
        errors.push('Web DOM element is not a native primitive: ' + tag);
      if (nativeApi && !component && !typeOnly.has(tag) && nativeApi.entrypoints[nativeApi.package].symbols.some(s => s.kind === 'component' && s.name === tag))
        errors.push('Missing React Native import: ' + tag);
      if (typeOnly.has(tag)) errors.push('Type-only import used as JSX component: ' + tag);
      if (maps && ['NeuralMap','Map'].includes(tag) && !component) errors.push('Missing React Maps component import: ' + tag);
      if (component?.kind === 'component') {
        templatesChecked++;
        const props = new Set();
        let spread = false;
        for (const attr of node.attributes.properties) {
          if (ts.isJsxSpreadAttribute(attr)) spread = true;
          else props.add(attr.name.getText(source));
        }
        if (ts.isJsxOpeningElement(node) && node.parent.children.some(child =>
          ts.isJsxText(child) ? child.text.trim() : !ts.isJsxExpression(child) || child.expression)) props.add('children');
        if (spread) warnings.push(tag + ': spread props require TypeScript verification');
        const variants = component.variants;
        for (const key of props) {
          if (key === 'key' || (!nativeApi && /^(aria|data)-/.test(key))) continue;
          if (!variants.some(v => v.open || v.inherited.includes(key) || v.props.some(p => p.name === key)))
            errors.push('Unknown React prop: ' + tag + '.' + key);
        }
        if (nativeApi && !spread && variants.length > 1 && !variants.some(v => v.props.every(p => p.type === 'never' ? !props.has(p.name) : !p.required || props.has(p.name))))
          errors.push(tag + ': choose one valid prop combination, such as cards or defaultCards');
        if (nativeApi) for (const attr of node.attributes.properties) {
          if (!ts.isJsxAttribute(attr)) continue;
          const key = attr.name.getText(source);
          const init = attr.initializer;
          const value = init && ts.isJsxExpression(init) ? init.expression : init;
          if (component.callbacks?.includes(key) && (!value || ts.isStringLiteral(value)))
            errors.push(tag + '.' + key + ' expects a callback');
          if (key === 'tokens' && value && ts.isObjectLiteralExpression(value) && ['NeuTheme','NeuThemeScope'].includes(component.name)) {
            for (const field of value.properties) {
              if (!field.name || ts.isComputedPropertyName(field.name)) continue;
              const token = field.name.text;
              if (!nativeApi.tokens.some(t => t.name === token)) errors.push('Unknown NeuTokens key: ' + token);
            }
          }
        }
        if (!spread && variants.length) for (const p of variants[0].props) {
          if (p.required && !props.has(p.name) && variants.every(v => v.props.some(q => q.name === p.name && q.required)))
            errors.push('Missing required React prop: ' + tag + '.' + p.name);
        }
        for (const [controlled, initial] of [['value','defaultValue'],['checked','defaultChecked'],['open','defaultOpen']]) {
          if (props.has(controlled) && props.has(initial))
            errors.push(tag + ': choose either ' + controlled + ' or ' + initial);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return { errors:[...new Set(errors)], warnings:[...new Set(warnings)], templatesChecked };
}

// Parse supplied SFC text only. Never resolve external blocks or evaluate expressions.
function readVue(text, errors, warnings) {
  const onError = e => errors.push('Vue syntax: ' + e.message);
  if (!/^\s*<(?:script|template|style|!--)/m.test(text)) return { script: text };
  const doc = parseVue(text, { parseMode:'sfc', onError });
  const blocks = doc.children.filter(n => n.type === NodeTypes.ELEMENT);
  const scripts = blocks.filter(n => n.tag === 'script');
  const templates = blocks.filter(n => n.tag === 'template');
  const setupCount = scripts.filter(s => s.props.some(a => a.name === 'setup')).length;
  if (setupCount > 1 || scripts.length - setupCount > 1) errors.push('Duplicate script block');
  if (templates.length > 1) errors.push('Duplicate template block');
  for (const block of [...scripts, ...templates]) {
    if (block.props.some(a => a.name === 'src')) errors.push('External SFC blocks are not inspected');
  }
  if (scripts.some(s => !s.props.some(a => a.name === 'setup'))) warnings.push('Local registration outside script setup is not checked');
  const script = scripts.map(s => s.children.map(n=>n.loc.source).join('')).join('\n');
  return { script, template:templates[0] };
}

function inspectVue(template, available, errors, warnings, packageName, typeOnly) {
  const maps = packageName === '@neural-maps/vue';
  const ui = packageName === '@neural-ui/vue';
  const camel = s => s.replace(/-([a-z])/g, (_,c)=>c.toUpperCase());
  const upper = s => s.charAt(0).toUpperCase()+s.slice(1);
  let templatesChecked=0;
  const stack = [...(template?.children ?? [])];
  while (stack.length) {
    const node=stack.pop();
    if (node.type !== NodeTypes.ELEMENT) continue;
    stack.push(...node.children);
    const tag=upper(camel(node.tag));
    const contract=available.get(node.tag) ?? available.get(tag);
    const seen=new Set();
    let spread=false;
    for(const a of node.props){
      if(ui && a.type===NodeTypes.DIRECTIVE && /^neu-/.test(a.name)){
        const key='v'+upper(camel(a.name));
        if(available.get(key)?.kind!=='directive') errors.push('Missing Vue directive import: '+key);
      }
    }
    if (!contract) {
      if (typeOnly.has(tag)) errors.push("Type-only import used as Vue component: " + tag);
      if ((ui && /^Neu[A-Z]/.test(tag)) || (maps && ['NeuralMap','Map'].includes(tag))) errors.push('Missing Vue component import: '+node.tag);
      continue;
    }
    if(contract.kind!=='component'){errors.push('Not a Vue component: '+node.tag);continue}
    templatesChecked++;
    for(const a of node.props){
      let key=a.name;
      const directive=a.type===NodeTypes.DIRECTIVE;
      if(directive){
        if(!['bind','model','on'].includes(a.name))continue;
        if(!a.arg && a.name==='model')key='modelValue';
        else if(a.arg?.isStatic)key=a.arg.content;
        else {
          if(a.name==='bind')spread=true;
          warnings.push(tag+': dynamic bindings are not checked');
          continue;
        }
      }
      if(/^(?:aria-|data-)/.test(key)||['id','key','ref','class','style','title','tabindex','role'].includes(key)) continue;
      key=camel(key);
      if(directive && a.name==='on'){
        if(maps && contract.props.some(prop=>prop.name==='on'+upper(key)))warnings.push(tag+': prefer a function-valued :on-* prop; the adapter declares callback props, not emitted events');
        else if(!contract.events.some(e=>e.name===key))warnings.push(tag+': undeclared event or native listener '+key);
        continue;
      }
      seen.add(key);
      if(!contract.props.some(p=>p.name===key)) errors.push(tag+': unknown prop '+key);
      if(directive && a.name==='model' && !contract.events.some(e=>e.name==='update:'+key)) errors.push(tag+': unsupported model '+key);
    }
    for(const p of contract.props)if(!spread&&p.required&&!seen.has(p.name))errors.push(tag+': missing required prop '+p.name);
  }
  return {errors:[...new Set(errors)],warnings:[...new Set(warnings)],templatesChecked};
}

export function analyzeSource(text, api, filename = 'example.ts', relatedApi) {
  const errors = [];
  const warnings = [];
  let templatesChecked = 0;
  const maps = api.package.startsWith('@neural-maps/');
  const rn = api.package === '@neural-ui/react-native';
  const react = rn || api.package === '@neural-ui/react' || api.package === '@neural-maps/react' || api.package === '@neural-charts/react';
  const vue = api.package === '@neural-ui/vue' || api.package === '@neural-maps/vue' || api.package === '@neural-charts/vue';
  const sfc = vue ? readVue(text,errors,warnings) : undefined;
  if (!vue && filename.endsWith('.vue')) errors.push('Select the matching Vue library for Vue SFC files');
  const source = ts.createSourceFile(vue?'source.ts':filename,sfc?.script ?? text,ts.ScriptTarget.Latest,true,react ? ts.ScriptKind.TSX : undefined);
  for (const diagnostic of source.parseDiagnostics) errors.push(`TypeScript syntax TS${diagnostic.code}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText,' ')}`);
  const available = new Map();
  const typeOnly = new Set();
  const otherPackages = new Set();
  let checkedImports = 0;
  const componentNames = new Set();
  let hasFormField = false;
  const isCharts = api.package === '@neural-charts/native';
  const isNative = api.package === '@neural-ui/native' || isCharts;
  const ownsSelector = tag => isCharts ? /^(?:neu-c-|nc-chart)/.test(tag)
    : api.package === '@neural-maps/angular' ? tag === 'neu-maps' || tag.startsWith('nm-')
    : api.package === '@neural-charts/angular' ? tag.startsWith('nc-') : tag.startsWith('neu-');
  function entryFor(specifier) {
    // A single SFC can import UI controls and a chart/map. Only the selected
    // adapter owns its contracts. The remaining products get a scope warning.
    if (vue && /^@neural-(ui|charts|maps)\/(angular|react)(?:\/|$)/.test(specifier))
      errors.push('Incompatible Vue adapter import: ' + specifier);
    if (!vue && /^@neural-ui\/vue(?:\/|$)/.test(specifier)) errors.push('Select library vue for: '+specifier);
    if ((react || vue) && Array.isArray(api.assets) && api.assets.includes(specifier)) return null;
    if (react && /^@neural-ui\/core(?:\/|$)/.test(specifier)) errors.push('Angular import in React: ' + specifier);
    if (!rn && /^@neural-ui\/react-native(?:\/|$)/.test(specifier)) {
      errors.push('Select library react-native for: ' + specifier);
      return null;
    }
    if (rn && (/^@(?:ng-native|angular|neural-charts|neural-maps)\//.test(specifier) || /^@neural-ui\/(?:native|react|vue)(?:\/|$)/.test(specifier) || /\.css$/.test(specifier) || /^react-dom(?:\/|$)/.test(specifier))) {
      errors.push('Incompatible React Native import: ' + specifier);
      return null;
    }
    if (!rn && !isNative && /neural.*native|neural-native/.test(specifier)) errors.push(`Neural Native import forbidden: ${specifier}`);
    if (isNative && (specifier === '@neural-ui/core' || specifier.startsWith('@neural-ui/core/'))) errors.push(`Neural Web import forbidden in Native: ${specifier}`);
    if (maps && specifier.startsWith('@neural-maps/') && specifier !== api.package && !specifier.startsWith(api.package + '/')) {
      if (relatedApi?.package === '@neural-maps/web' && (specifier === relatedApi.package || specifier.startsWith(relatedApi.package + '/'))) {
        const entry=relatedApi.entrypoints[specifier];
        if(!entry)errors.push('Unsupported public Web entrypoint: '+specifier);
        return entry??null;
      }
      errors.push('Neural Maps import does not belong to selected library: '+specifier);
      return null;
    }
    if (specifier !== api.package && !specifier.startsWith(api.package + '/')) {
      const other = /^@neural-(?:ui|charts|maps)\/(?:core|native|react|vue|angular|web)(?=\/|$)/.exec(specifier);
      if (other) otherPackages.add(other[0]);
      return null;
    }
    const entry = api.entrypoints[specifier];
    if (!entry) errors.push(`Unsupported public entrypoint: ${specifier}`);
    return entry ?? null;
  }
  for (const node of source.statements) {
    if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) continue;
    const specifier = node.moduleSpecifier.text;
    const elements = node.importClause?.namedBindings?.elements ?? [];
    if (specifier==='@angular/forms/signals') hasFormField ||= elements.some(item=>(item.propertyName?.text ?? item.name.text)==='FormField');
    if (specifier==='@angular/core') for (const item of elements) if ((item.propertyName?.text ?? item.name.text)==='Component') componentNames.add(item.name.text);
    const entry = entryFor(specifier);
    if (!entry) continue;
    checkedImports++;
    if (node.importClause?.name || (node.importClause?.namedBindings && !ts.isNamedImports(node.importClause.namedBindings))) errors.push(`Use explicit named Neural imports: ${specifier}`);
    for (const item of elements) {
      const name = item.propertyName?.text ?? item.name.text;
      const contract = entry.symbols.find(s=>s.name===name);
      if (!contract) errors.push(`Unknown public export: ${specifier}#${name}`);
      else if((contract.runtime===false || vue && contract.runtime!==true) && !item.isTypeOnly && !node.importClause.isTypeOnly) errors.push('Use import type for '+name);
      else if (item.isTypeOnly || node.importClause.isTypeOnly) typeOnly.add(item.name.text);
      else available.set(item.name.text,contract);
    }
  }
  if (!checkedImports && !otherPackages.size) warnings.push('No named Neural API checked. Supply imports for ' + api.package + ' to verify its contracts.');
  if (otherPackages.size) {
    const names = [...otherPackages].join(', ');
    if (!checkedImports) errors.push('No imports for ' + api.package + '. Select the matching catalog for ' + names);
    else warnings.push('Check other imports separately with their own catalog: ' + names);
  }
  if (vue) {
    if (!sfc.template && checkedImports) warnings.push('No inline Vue template inspected. Check render functions with vue-tsc.');
    return inspectVue(sfc.template,available,errors,warnings,api.package,typeOnly);
  }
  if (react) return inspectReact(source, available, errors, warnings, maps, typeOnly, rn ? api : undefined);
  const matcher = new SelectorMatcher();
  const dom = new DomElementSchemaRegistry();
  for (const contract of available.values()) if (contract.selector) matcher.addSelectables(CssSelector.parse(contract.selector),contract);
  const nativeEvents = new Set(isNative ? [] : ['click','keydown','keyup','keypress','focus','blur','focusin','focusout','change','input','pointerdown','pointerup','mousedown','mouseup','mouseenter','mouseleave']);
  function checkElements(nodes) {
    for (const element of nodes ?? []) {
      const tag = element.name ?? element.tagName;
      if (tag) {
        if (isNative && ['div','span','button','input','textarea','select','form','section','article','h1','p'].includes(tag)) errors.push(`Web DOM element is not a native primitive: ${tag}`);
        const selector = new CssSelector();
        selector.setElement(tag);
        for (const attribute of [...(element.attributes ?? []),...(element.inputs ?? [])]) selector.addAttribute(attribute.name,typeof attribute.value==='string' ? attribute.value : '');
        const matches = [];
        matcher.match(selector,(_selector,contract)=>matches.push(contract));
        const chartTemplate = isCharts && tag === 'ng-template' && element.attributes?.some(attribute => attribute.name === 'neuChartTooltip');
        if ((ownsSelector(tag) || chartTemplate) && !matches.length) errors.push(`Unknown or unimported Neural selector: ${chartTemplate ? 'neuChartTooltip' : tag}`);
        if (matches.length) {
          const inputs = new Set(matches.flatMap(contract=>contract.inputs.map(b=>b.alias)));
          const outputs = new Set(matches.flatMap(contract=>contract.outputs.map(b=>b.alias)));
          for (const input of element.inputs ?? []) if(input.type===BindingType.Property && !inputs.has(input.name) && !(isNative ? ['style','class'].includes(input.name) : dom.hasProperty(tag,input.name,[])) && !(hasFormField && input.name==='formField')) errors.push(`Unknown input: ${tag}.${input.name}`);
          for (const output of element.outputs ?? []) if(!outputs.has(output.name) && !nativeEvents.has(output.name.split('.')[0])) errors.push(`Unknown output: ${tag}.${output.name}`);
          const supplied = new Set([...(element.inputs??[]),...(element.attributes??[])].map(attribute=>attribute.name));
          for (const contract of matches) for (const input of contract.inputs) if(input.required && !supplied.has(input.alias)) errors.push(`Missing required input: ${tag}.${input.alias}`);
          if (['ngModel','formControl','formControlName'].some(name=>supplied.has(name))) errors.push('CVA binding on a Neural signal control');
          const models = matches.flatMap(contract=>contract.inputs.filter(input=>input.type?.includes('ModelSignal<')).map(input=>input.alias));
          if (supplied.has('formField') && models.some(name=>supplied.has(name))) errors.push('Conflicting form and model owners');
        }
      }
      checkElements(element.children);
      checkElements(element.branches);
      checkElements(element.cases);
      if(element.empty) checkElements(element.empty.children);
    }
  }
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.kind===ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      const specifier = node.arguments[0].text;
      entryFor(specifier);
      if (specifier === api.package || specifier.startsWith(api.package + '/')) warnings.push('Dynamic Neural imports are not checked for named exports or template scope');
    }
    if (ts.isCallExpression(node) && componentNames.has(node.expression.getText(source))) {
      const object = node.arguments[0];
      const template = object?.properties?.find(p=>p.name?.getText(source)==='template')?.initializer;
      const templateUrl = object?.properties?.some(p=>p.name?.getText(source)==='templateUrl');
      if (template && (ts.isNoSubstitutionTemplateLiteral(template)||ts.isStringLiteral(template))) {
        templatesChecked++;
        const parsed = parseTemplate(template.text,filename);
        for (const error of parsed.errors ?? []) errors.push(String(error));
        checkElements(parsed.nodes);
      } else if (template || templateUrl) warnings.push('External or computed template not analyzed; provide a literal inline template or run the Angular compiler');
    }
    ts.forEachChild(node,visit);
  }
  visit(source);
  return { errors:[...new Set(errors)], warnings:[...new Set(warnings)], templatesChecked };
}

export function validateSource(text,api,filename = 'example.ts',relatedApi) {
  return analyzeSource(text,api,filename,relatedApi).errors;
}
