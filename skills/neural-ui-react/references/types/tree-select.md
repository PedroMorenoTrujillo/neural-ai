# @neural-ui/react/tree-select

Published declarations from `dist/tree-select.d.ts`. Import via the public package path.

```ts
import type { SelectProps } from './select.js';
export type Branch = {
    hasChildren?: boolean;
    badge?: string | number;
    description?: string;
    label: string;
    value: string;
    disabled?: boolean;
    children?: readonly Branch[];
};
export type TreeSelectProps = Omit<SelectProps, 'options' | 'multiple' | 'slots'> & {
    nodes: readonly Branch[];
    slots?: {
        option?: (node: Branch) => React.ReactNode;
        selected?: (node: Branch) => React.ReactNode;
        empty?: React.ReactNode;
    };
    multiple?: boolean;
    propagateSelection?: boolean;
    selectedKeys?: readonly string[];
    defaultSelectedKeys?: readonly string[];
    onSelectedKeysChange?: (values: readonly string[]) => void;
    virtualScroll?: boolean;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    clearable?: boolean;
    clearLabel?: string;
    searchable?: boolean;
    searchPlaceholder?: string;
    emptyLabel?: string;
    expandedKeys?: readonly string[];
    defaultExpandedKeys?: readonly string[];
    onExpandedKeysChange?: (keys: readonly string[]) => void;
};
export declare function TreeSelect({ slots, nodes, multiple, propagateSelection, selectedKeys, defaultSelectedKeys, onSelectedKeysChange, label, placeholder, clearable, clearLabel, emptyLabel, searchable, searchPlaceholder, expandedKeys, defaultExpandedKeys, onExpandedKeysChange, disabled, readOnly, required, name, id, className, error, hint, virtualScroll, header, footer, ...state }: TreeSelectProps): import("react").JSX.Element;
```
