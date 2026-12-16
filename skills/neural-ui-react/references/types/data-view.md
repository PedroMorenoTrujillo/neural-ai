# @neural-ui/react/data-view

Published declarations from `dist/data-view.d.ts`. Import via the public package path.

```ts
import { type ReactNode, type Key } from 'react';
import { type SelectProps } from './select.js';
export type DataMode = 'list' | 'grid' | 'table';
export declare function DataView<T>({ items, getKey, renderItem, label, viewLabel, viewSwitcher, toolbar, search, sort, footer, labels, mode, defaultMode, onModeChange, loading, emptyLabel, loadingLabel, columns, }: {
    items: readonly T[];
    getKey: (item: T) => Key;
    renderItem: (item: T, mode: DataMode) => ReactNode;
    label: string;
    viewLabel?: string;
    viewSwitcher?: boolean;
    toolbar?: ReactNode;
    search?: {
        placeholder?: string;
        label: string;
        value: string;
        onValueChange: (value: string) => void;
    };
    sort?: SelectProps;
    footer?: ReactNode;
    labels?: [string, string, string?];
    mode?: DataMode;
    defaultMode?: DataMode;
    onModeChange?: (mode: DataMode) => void;
    loading?: boolean;
    emptyLabel?: string;
    loadingLabel?: string;
    columns?: readonly {
        key: string;
        label: string;
        render: (item: T) => ReactNode;
    }[];
}): import("react").JSX.Element;
```
