import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { LIBRARY_VERSIONS } from './release-versions.js';

export interface Contract {
  name: string;
  kind: string;
  angularKind?: 'component' | 'directive';
  selector?: string;
  inputs?: { name: string; alias: string; required: boolean; type: string }[];
  outputs?: { name: string; alias: string; type: string }[];
  [key: string]: unknown;
}
export interface Entry { types: string; sha256: string; symbols: Contract[] }
export interface Document { id: string; source: string; text: string }
export interface Catalog {
  schemaVersion: number;
  api: { package: string; version: string; entrypoints: Record<string, Entry>; tokens: unknown; assets: unknown };
  documents: Document[];
  examples: Document[];
}

export type Library = keyof typeof LIBRARY_VERSIONS;
const catalogSources = {
  'maps-web': { file: 'maps-web-', package: '@neural-maps/web', scheme: 'neural-maps-web' },
  'maps-angular': { file: 'maps-angular-', package: '@neural-maps/angular', scheme: 'neural-maps-angular' },
  'maps-react': { file: 'maps-react-', package: '@neural-maps/react', scheme: 'neural-maps-react' },
  'maps-vue': { file: 'maps-vue-', package: '@neural-maps/vue', scheme: 'neural-maps-vue' },
  'maps-core': { file: 'maps-core-', package: '@neural-maps/core', scheme: 'neural-maps-core' },
  web: { file: '', package: '@neural-ui/core', scheme: 'neural-ui' },
  vue: { file: 'vue-', package: '@neural-ui/vue', scheme: 'neural-ui-vue' },
  react: { file: 'react-', package: '@neural-ui/react', scheme: 'neural-ui-react' },
  'react-native': { file: 'react-native-', package: '@neural-ui/react-native', scheme: 'neural-react-native' },
  native: { file: 'native-', package: '@neural-ui/native', scheme: 'neural-native' },
  'charts-native': { file: 'charts-native-', package: '@neural-charts/native', scheme: 'neural-charts-native' },
  'charts-web': { file: 'charts-web-', package: '@neural-charts/web', scheme: 'neural-charts-web' },
  'charts-angular': { file: 'charts-angular-', package: '@neural-charts/angular', scheme: 'neural-charts-angular' },
  'charts-react': { file: 'charts-react-', package: '@neural-charts/react', scheme: 'neural-charts-react' },
  'charts-vue': { file: 'charts-vue-', package: '@neural-charts/vue', scheme: 'neural-charts-vue' },
} as const satisfies Record<Library, { file: string; package: string; scheme: string }>;
export function catalogScheme(catalog: Catalog): string {
  const source = Object.values(catalogSources).find(source => source.package === catalog.api.package);
  if (!source) throw new Error('Unsupported catalogue');
  return source.scheme;
}
export function loadCatalog(library: Library = 'web'): Catalog {
  if (!Object.hasOwn(catalogSources, library)) throw new Error('Unsupported library');
  const source = catalogSources[library];
  // Fixed package-relative paths only. Tool arguments never reach the filesystem.
  const bytes = readFileSync(new URL(`../data/${source.file}catalog.json`, import.meta.url));
  const expected = readFileSync(new URL(`../data/${source.file}sha256`, import.meta.url), 'utf8').trim();
  if (createHash('sha256').update(bytes).digest('hex') !== expected) throw new Error('Catalogue integrity check failed');
  const data = JSON.parse(bytes.toString()) as Catalog;
  const version = LIBRARY_VERSIONS[library];
  if (data.schemaVersion !== 1 || data.api.package !== source.package || data.api.version !== version) {
    throw new Error('Unsupported catalogue');
  }
  return data;
}

export function components(catalog: Catalog, query = '', kind = 'all') {
  const needle = query.trim().toLowerCase();
  const entries = Object.entries(catalog.api.entrypoints).filter(([entrypoint]) => catalog.api.package !== '@neural-ui/native' || entrypoint !== catalog.api.package);
  return entries.flatMap(([entrypoint, entry]) => entry.symbols.flatMap(symbol => {
    if (catalog.api.package === '@neural-ui/vue' && (symbol.kind === 'component' || symbol.kind === 'directive') && (kind === 'all' || kind === symbol.kind)) {
      return [{entrypoint, name:symbol.name, kind:symbol.kind as 'component' | 'directive', selector:undefined}];
    }
    if ((catalog.api.package === '@neural-ui/react' ||
      (catalog.api.package === '@neural-ui/react-native' && !['NeuTheme','NeuThemeScope','NeuHapticsProvider','NeuTabPanel','NeuDashboardTile'].includes(symbol.name))) && entrypoint !== catalog.api.package && symbol.kind === 'component' && kind !== 'directive') {
      return [{ entrypoint, name: symbol.name, kind: 'component' as const, selector: undefined }];
    }
    if (symbol.angularKind && (kind === 'all' || symbol.angularKind === kind)) {
      return [{ entrypoint, name: symbol.name, kind: symbol.angularKind, selector: symbol.selector }];
    }
    if ((entrypoint === '@neural-maps/react' || entrypoint === '@neural-maps/vue') && symbol.kind === 'component' && kind !== 'directive') {
      return [{ entrypoint, name: symbol.name, kind: 'component' as const, selector: undefined }];
    }
    if ((entrypoint === '@neural-charts/react' || entrypoint === '@neural-charts/vue') && symbol.name === 'Chart' && kind !== 'directive') {
      return [{ entrypoint, name: symbol.name, kind: 'component' as const, selector: undefined }];
    }
    return [];
  }))
    .filter(item => `${item.name} ${item.selector ?? ''} ${item.entrypoint}`.toLowerCase().includes(needle))
    .sort((a, b) => Number(b.name.toLowerCase() === needle) - Number(a.name.toLowerCase() === needle) || a.name.localeCompare(b.name));
}

interface Section { id: string; source: string; heading: string; text: string; body: string }
const sections = new WeakMap<Catalog, Section[]>();
function index(catalog: Catalog) {
  const cached = sections.get(catalog);
  if (cached) return cached;
  const rows = catalog.documents.flatMap(doc => {
    // Split on headings outside fenced code blocks, preserving complete examples.
    const chunks: { heading: string; text: string }[] = [];
    let heading = doc.id;
    let lines: string[] = [];
    let fenced = false;
    for (const line of doc.text.split('\n')) {
      if (/^```/.test(line)) fenced = !fenced;
      if (!fenced && /^#{1,6} /.test(line)) {
        if (lines.length) chunks.push({ heading, text: lines.join('\n') });
        heading = line.replace(/^#+ /, '');
        lines = [];
      }
      lines.push(line);
    }
    if (lines.length) chunks.push({ heading, text: lines.join('\n') });
    return chunks.map(chunk => ({ ...chunk, id: doc.id, source: doc.source, body: chunk.text.toLowerCase() }));
  });
  sections.set(catalog, rows);
  return rows;
}

export function search(catalog: Catalog, query: string, limit = 5) {
  const phrase = query.trim().toLowerCase();
  const path = /^@[\w-]+\/[\w./-]+$/.test(phrase);
  if (path && !Object.hasOwn(catalog.api.entrypoints, phrase)) return [];
  const words = [...new Set(phrase.match(/[\p{L}\p{N}_-]+/gu) ?? [])];
  if (!words.length) return [];
  const scheme = catalogScheme(catalog);
  // Only path characters reach this expression. A subpath or hyphenated
  // component must not satisfy a request for its parent or prefix.
  const exactPath = path ? new RegExp(phrase.replaceAll('.', '\\.') + '(?![\\w./-])') : undefined;
  return index(catalog).flatMap(({ id, source, heading, body, text }) => {
    const exact = exactPath ? body.search(exactPath) : body.indexOf(phrase);
    if (path && exact === -1) return [];
    const title = heading.toLowerCase();
    let score = exact >= 0 ? 8 : 0;
    let first = Infinity;
    for (const word of words) {
      const pos = body.indexOf(word);
      if (pos !== -1) { score++; first = Math.min(first, pos); }
      if (title.includes(word)) score += 3;
    }
    if (!score) return [];
    if (title === phrase || title.startsWith(phrase + ' ')) score += 12;
    const start = Math.max(0, (exact >= 0 ? exact : first) - 120);
    return [{ id, source, heading, score, uri: scheme + '://docs/' + id, excerpt: text.slice(start, start + 1800) }];
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).slice(0, limit);
}
