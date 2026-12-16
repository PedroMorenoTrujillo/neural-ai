# @neural-ui/react/tree

Published declarations from `dist/tree.d.ts`. Import via the public package path.

```ts
import type { Branch } from './tree-select.js';
export type TreeMove = {
    node: Branch;
    target: Branch;
    position: 'before' | 'after' | 'inside';
};
export type TreeProps = {
    label: string;
    indentSize?: number;
    invalidTreeLabel?: string;
    onExpand?: (node: Branch) => void;
    expandLabel?: string;
    collapseLabel?: string;
    virtualScroll?: boolean;
    itemSize?: number;
    visibleRows?: number;
    onMove?: (move: TreeMove) => void;
    moveLabel?: string;
    pendingKeys?: readonly string[];
    failedKeys?: readonly string[];
    onRetry?: (node: Branch) => void;
    retryLabel?: string;
    renderNode?: (node: Branch) => React.ReactNode;
    nodes: readonly Branch[];
    emptyLabel?: string;
    onSelect?: (node: Branch) => void;
    selected?: string;
    selectionMode?: 'none' | 'single' | 'multiple' | 'checkbox';
    checked?: readonly string[];
    onCheckedChange?: (values: string[]) => void;
    defaultSelected?: string;
    defaultExpanded?: readonly string[];
};
export declare function Tree({ renderNode: renderLabel, label, indentSize, invalidTreeLabel, onExpand, expandLabel, collapseLabel, virtualScroll, itemSize, visibleRows, onMove, moveLabel, pendingKeys, failedKeys, onRetry, retryLabel, nodes, emptyLabel, onSelect, selected, checked: controlled, selectionMode, onCheckedChange, defaultSelected, defaultExpanded, }: TreeProps): import("react").JSX.Element;
```
