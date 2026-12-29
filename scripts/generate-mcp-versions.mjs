import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MCP_VERSION, WEB_VERSION, REACT_NATIVE_VERSION, REACT_VERSION, VUE_VERSION, NATIVE_VERSION, CHARTS_VERSION, MAPS_VERSIONS, CHARTS_BROWSER_VERSIONS } from './release-state.mjs';

const file = resolve(import.meta.dirname, '../packages/mcp/src/release-versions.ts');
export function generateMcpVersions(check = false) {
  const npm = JSON.parse(readFileSync(resolve(import.meta.dirname, '../packages/mcp/package.json'), 'utf8'));
  const manifest = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
    name: npm.mcpName,
    title: 'Neural UI MCP',
    description: 'Angular, React, Vue, Angular Native, React Native, Maps and Charts APIs, examples and checks.',
    version: MCP_VERSION,
    repository: {url:'https://github.com/PedroMorenoTrujillo/neural-ai',source:'github',subfolder:'packages/mcp'},
    websiteUrl: npm.homepage,
    packages: [{registryType:'npm',identifier:npm.name,version:MCP_VERSION,transport:{type:'stdio'}}],
  };
  const registryFile = resolve(import.meta.dirname, '../server.json');
  const registryText = JSON.stringify(manifest,null,2)+'\n';
  if (!npm.mcpName || manifest.description.length > 100) throw Error('Invalid MCP Registry metadata');
  if (check) {
    if (readFileSync(registryFile,'utf8') !== registryText) throw Error('Registry metadata differs from npm');
  } else writeFileSync(registryFile,registryText);
  const versions = { web: WEB_VERSION, react: REACT_VERSION, 'react-native': REACT_NATIVE_VERSION, vue: VUE_VERSION, native: NATIVE_VERSION, 'charts-native': CHARTS_VERSION, ...CHARTS_BROWSER_VERSIONS, ...MAPS_VERSIONS };
  const entries = Object.entries(versions).map(([library, version]) => `${JSON.stringify(library)}: '${version}'`);
  const content = `// Generated from release baselines; each product keeps its own version.\nexport const MCP_VERSION = '${MCP_VERSION}';\nexport const LIBRARY_VERSIONS = { ${entries.join(', ')} } as const;\n`;
  if (check) {
    if (readFileSync(file, 'utf8') !== content) throw new Error('MCP runtime versions differ from the package manifests');
  } else writeFileSync(file, content);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) generateMcpVersions(process.argv.includes('--check'));
