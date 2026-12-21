# @neural-ui/react/order-list

Published declarations from `dist/order-list.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export type OrderListProps = State<readonly string[]> & {
    renderItem?: (item: string) => React.ReactNode;
    label: string;
    up?: string;
    down?: string;
    /** Items that cannot be selected. They still participate in ordering. */
    locked?: readonly string[];
    selection?: readonly string[];
    defaultSelection?: readonly string[];
    onSelectionChange?: (value: readonly string[]) => void;
    filter?: boolean;
    filterValue?: string;
    onFilterChange?: (value: string) => void;
    filterLabel?: string;
    defaultFilterValue?: string;
    filterPlaceholder?: string;
    emptyLabel?: string;
    dragDrop?: boolean;
    disabled?: boolean;
};
export declare function OrderList({ renderItem, label, up, down, locked, selection, defaultSelection, onSelectionChange, filter, filterValue, defaultFilterValue, filterLabel, onFilterChange, filterPlaceholder, emptyLabel, dragDrop, disabled, ...state }: OrderListProps): import("react").JSX.Element;
```
