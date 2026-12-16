# @neural-ui/react/filter-builder

Published declarations from `dist/filter-builder.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type FilterRule = {
    field: string;
    op: '=' | '>' | '<' | 'between' | 'contains';
    value: string;
};
export type FilterGroup = {
    join: 'and' | 'or';
    rules: readonly (FilterRule | FilterGroup)[];
};
export declare function matchesFilter(group: FilterGroup, record: Readonly<Record<string, unknown>>): boolean;
export type FilterBuilderProps = State<readonly FilterRule[]> & {
    readOnly?: boolean;
    fields: readonly string[];
    renderEditor?: (rule: FilterRule, update: (value: string) => void, readOnly: boolean) => React.ReactNode;
    add?: string;
    remove?: string;
    locale?: 'es' | 'en';
    label?: string;
    expression?: FilterGroup;
    onExpressionChange?: (value: FilterGroup) => void;
    maxDepth?: number;
};
export declare function FilterBuilder({ readOnly, fields, renderEditor, add, remove, locale: localeProp, label, expression, onExpressionChange, maxDepth, ...state }: FilterBuilderProps): import("react").JSX.Element;
```
