# @neural-ui/react/listbox

Published declarations from `dist/listbox.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import type { NativeSelectProps, Option } from './select.js';
export type ListboxProps = Omit<NativeSelectProps, 'onKeyDown' | 'onFocus' | 'onBlur' | 'onClick' | 'onKeyUp'> & Pick<React.ComponentProps<'div'>, 'onKeyDown' | 'onFocus' | 'onBlur' | 'onClick' | 'onKeyUp'> & {
    autoOptionFocus?: boolean;
    checkmark?: boolean;
    focusOnHover?: boolean;
    highlightOnSelect?: boolean;
    listStyleClass?: string;
    metaKeySelection?: boolean;
    selectOnFocus?: boolean;
    striped?: boolean;
    fluid?: boolean;
    dataFirst?: number;
    totalItems?: number;
    virtualScrollItemSize?: number;
    virtualScrollViewportItems?: number;
    virtualScrollBuffer?: number;
    scrollHeight?: string;
    onLoadMore?: () => void;
    filterLabel?: string;
    filterValue?: string;
    onFilterChange?: (value: string) => void;
    noResultsLabel?: string;
    onReorder?: (source: string, target: string) => void;
    onActivate?: (values: string[]) => void;
    onValueChange?: (values: string[]) => void;
    searchable?: boolean;
    searchLabel?: string;
    toggleAll?: boolean;
    toggleAllLabel?: string;
    checkbox?: boolean;
    slots?: {
        option?: (option: Option, selected: boolean) => React.ReactNode;
        group?: (name: string) => React.ReactNode;
        filter?: React.ReactNode;
        empty?: React.ReactNode;
        noResults?: React.ReactNode;
        loader?: React.ReactNode;
        indicator?: (selected: boolean) => React.ReactNode;
    };
    header?: ReactNode;
    footer?: ReactNode;
    hint?: string;
    loading?: boolean;
    loadingLabel?: string;
    emptyLabel?: string;
    virtualScroll?: boolean;
    groupBy?: (value: string) => string;
    readOnly?: boolean;
};
export declare function Listbox({ size, label, options, id, value, defaultValue, multiple, required, disabled, readOnly, slots, header, footer, hint, loading, loadingLabel, emptyLabel, searchable, searchLabel, toggleAll, toggleAllLabel, checkbox, virtualScroll, groupBy, onValueChange, autoOptionFocus, checkmark, focusOnHover, highlightOnSelect, listStyleClass, metaKeySelection, selectOnFocus, striped, fluid, dataFirst, totalItems, virtualScrollItemSize, virtualScrollViewportItems, virtualScrollBuffer, scrollHeight, onLoadMore, filterLabel, filterValue, onFilterChange, noResultsLabel, onReorder, onActivate, onChange, onClick, onKeyUp, onKeyDown, onFocus, onBlur, autoFocus, tabIndex, className, style, 'aria-describedby': described, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, ...native }: ListboxProps): import("react").JSX.Element;
```
