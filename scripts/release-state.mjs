import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = file => JSON.parse(readFileSync(resolve(root, file), 'utf8'));
const pkg = read('package.json');
const mcp = read('packages/mcp/package.json');
export const WEB_VERSION = pkg.devDependencies['@neural-ui/core'];
export const NATIVE_VERSION = pkg.devDependencies['@neural-ui/native'];
export const MCP_VERSION = mcp.version;
export const WEB_SKILL_VERSION = pkg.version;
function skillMetadata(skill, key) {
  const source = readFileSync(resolve(root, 'skills', skill, 'SKILL.md'), 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] || '';
  return new RegExp(`^  ${key}:\\s*["']([^"']+)["']\\s*$`, 'm').exec(frontmatter)?.[1];
}
export const REACT_NATIVE_SKILL_VERSION = skillMetadata('neural-react-native', 'version');
export const REACT_NATIVE_VERSION = skillMetadata('neural-react-native', 'library-version');
export const VUE_SKILL_VERSION = skillMetadata('neural-ui-vue', 'version');
export const VUE_VERSION = pkg.devDependencies['@neural-ui/vue'];
assert.equal(skillMetadata('neural-ui-vue', 'library-version'), VUE_VERSION);
export const REACT_SKILL_VERSION = skillMetadata('neural-ui-react', 'version');
export const REACT_VERSION = pkg.devDependencies['@neural-ui/react'];
assert.equal(skillMetadata('neural-ui-react', 'library-version'), REACT_VERSION);
export const NATIVE_SKILL_VERSION = skillMetadata('neural-native', 'version');
export const CHARTS_SKILL_VERSION = skillMetadata('neural-charts-native', 'version');
export const CHARTS_VERSION = skillMetadata('neural-charts-native', 'library-version');
export const MAPS_SKILL_VERSION = skillMetadata('neural-maps', 'version');
export const MAPS_VERSIONS = Object.fromEntries(['core', 'web', 'angular', 'react', 'vue'].map(adapter =>
  ['maps-' + adapter, skillMetadata('neural-maps', 'maps-' + adapter + '-version')]));
export const CHARTS_WEB_SKILL_VERSION = skillMetadata('neural-charts-web', 'version');
export const CHARTS_BROWSER_VERSIONS = Object.fromEntries(['web', 'angular', 'react', 'vue'].map(adapter =>
  [`charts-${adapter}`, skillMetadata('neural-charts-web', `charts-${adapter}-version`)]));
assert.match(WEB_VERSION || '', /^2\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/, 'The Web skill only accepts pinned stable Core v2 versions');
assert.match(NATIVE_VERSION || '', /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, 'Native must have its own pinned package version');
for (const version of [MCP_VERSION, REACT_NATIVE_VERSION, REACT_NATIVE_SKILL_VERSION, MAPS_SKILL_VERSION, ...Object.values(MAPS_VERSIONS), VUE_VERSION, VUE_SKILL_VERSION, REACT_VERSION, REACT_SKILL_VERSION, WEB_SKILL_VERSION, NATIVE_SKILL_VERSION, CHARTS_SKILL_VERSION, CHARTS_VERSION, CHARTS_WEB_SKILL_VERSION, ...Object.values(CHARTS_BROWSER_VERSIONS)]) assert.match(version || '', /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
assert.equal(mcp.name, 'neural-ui-mcp');
