# @neural-ui/react/tree-table

Published declarations from `dist/tree-table.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type TreeRow = {
    id: string;
    label: string;
    value: ReactNode;
    children?: readonly TreeRow[];
};
export type TreeTableQuery = {
    query: string;
    filters: string[];
    sort?: {
        column: number;
        desc: boolean;
    };
    searchable?: boolean;
    filterable?: boolean;
    sortable?: boolean;
};
export declare function prepareTreeRows(rows: readonly TreeRow[], { query, filters, sort, searchable, filterable, sortable }: TreeTableQuery): readonly TreeRow[];
export declare function TreeTable({ rows, dataMode, onQueryChange, toolbar, searchable, searchLabel, filterable, filterLabel, sortable, selectable: canSelect, selectionMode, checked, defaultChecked, onCheckedChange, selectionLabel, selectAllLabel, selected, defaultSelected, onSelectedChange, loading, loadingLabel, emptyLabel, error, virtualRowHeight, caption, headers, expandedKeys, defaultExpandedKeys, onExpandedChange, density, borders, striped, stickyHeader, responsive, indentSize, }: {
    toolbar?: ReactNode | ((visibleRows: readonly TreeRow[]) => ReactNode);
    searchable?: boolean;
    searchLabel?: string;
    filterable?: boolean;
    filterLabel?: string;
    sortable?: boolean;
    selectable?: boolean;
    selectionMode?: 'none' | 'single' | 'checkbox';
    checked?: readonly string[];
    defaultChecked?: readonly string[];
    onCheckedChange?: (keys: readonly string[]) => void;
    selectionLabel?: string;
    selectAllLabel?: string;
    selected?: string;
    defaultSelected?: string;
    onSelectedChange?: (value: string) => void;
    loading?: boolean;
    loadingLabel?: string;
    emptyLabel?: string;
    error?: string;
    virtualRowHeight?: number;
    expandedKeys?: string[];
    defaultExpandedKeys?: string[];
    onExpandedChange?: (keys: string[]) => void;
    density?: 'normal' | 'compact' | 'relaxed';
    borders?: 'none' | 'rows' | 'cells';
    striped?: boolean;
    stickyHeader?: boolean;
    responsive?: 'contained-scroll' | 'stacked';
    indentSize?: number;
    rows: readonly TreeRow[];
    dataMode?: 'client' | 'server';
    onQueryChange?: (query: TreeTableQuery) => void;
    caption: string;
    headers: [string, string];
}): import("react").JSX.Element;
```
