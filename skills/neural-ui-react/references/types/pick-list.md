# @neural-ui/react/pick-list

Published declarations from `dist/pick-list.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export type PickListProps = State<readonly string[]> & {
    options: readonly string[];
    renderItem?: (item: string) => React.ReactNode;
    labels: [string, string];
    /** Items that cannot be selected. They still participate in ordering, drag transfers and move-all. */
    locked?: readonly string[];
    filter?: boolean;
    filterLabels?: [string?, string?];
    defaultFilterValues?: [string, string];
    filterPlaceholder?: string;
    emptyLabel?: string;
    moveAllScope?: 'visible' | 'all';
    dragDrop?: boolean;
    disabled?: boolean;
    up?: string;
    down?: string;
    transferLabels?: [string, string, string, string];
    onItemsChange?: (lists: {
        source: readonly string[];
        target: readonly string[];
    }) => void;
};
export declare function PickList({ renderItem, options, labels, locked, filter, filterLabels, defaultFilterValues, filterPlaceholder, emptyLabel, moveAllScope, dragDrop, disabled, up, down, transferLabels, onItemsChange, ...state }: PickListProps): import("react").JSX.Element;
```
