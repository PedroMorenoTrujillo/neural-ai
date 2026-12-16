# @neural-ui/react/virtual-list

Published declarations from `dist/virtual-list.d.ts`. Import via the public package path.

```ts
import { type ReactNode, type Key } from 'react';
export declare function VirtualList<T>({ items, rowHeight, getRowHeight, height, label, renderItem, getKey, emptyLabel, overscan, onRangeChange, }: {
    items: readonly T[];
    rowHeight: number;
    /** Optional per-item size in CSS pixels. Memoize for large lists. */
    getRowHeight?: (item: T, index: number) => number;
    height: number;
    label: string;
    renderItem: (item: T, index: number) => ReactNode;
    getKey: (item: T) => Key;
    emptyLabel?: ReactNode;
    overscan?: number;
    onRangeChange?: (range: {
        start: number;
        end: number;
    }) => void;
}): import("react").JSX.Element;
```
