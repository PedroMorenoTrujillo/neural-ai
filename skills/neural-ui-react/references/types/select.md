# @neural-ui/react/select

Published declarations from `dist/select.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
import type { ComponentProps } from 'react';
export type Option = {
    label: string;
    group?: string;
    value: string;
    disabled?: boolean;
};
export type NativeSelectProps = Omit<ComponentProps<'select'>, 'children'> & {
    label: string;
    options: readonly Option[];
};
export declare function NativeSelect({ label, options, className, ...props }: NativeSelectProps): import("react").JSX.Element;
type Fields = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    filterValue?: string;
    defaultFilterValue?: string;
    onFilterChange?: (filter: string) => void;
    resetFilterOnHide?: boolean;
    autoFocusFilter?: boolean;
    autoOptionFocus?: boolean;
    focusOnHover?: boolean;
    selectOnFocus?: boolean;
    checkmark?: boolean;
    showChips?: boolean;
    autoComplete?: string;
    autoFocus?: boolean;
    tabIndex?: number;
    'aria-label'?: string;
    'aria-describedby'?: string;
    'aria-labelledby'?: string;
    'aria-invalid'?: boolean;
    filterLabel?: string;
    clearAllLabel?: string;
    noResultsLabel?: string;
    scrollHeight?: string;
    virtualScrollItemSize?: number;
    virtualScrollVisibleItems?: number;
    virtualScrollBuffer?: number;
    dataFirst?: number;
    totalItems?: number;
    onLoadMore?: () => void;
    label: string;
    options: readonly Option[];
    staticLabel?: boolean;
    placeholder?: string;
    name?: string;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    readOnly?: boolean;
    hint?: string;
    error?: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outline' | 'solid';
    fluid?: boolean;
    slots?: {
        option?: (option: Option, selected: boolean) => React.ReactNode;
        group?: (name: string) => React.ReactNode;
        filter?: React.ReactNode;
        empty?: React.ReactNode;
        noResults?: React.ReactNode;
        loader?: React.ReactNode;
        clearIcon?: React.ReactNode;
        dropdownIcon?: React.ReactNode;
        loadingIcon?: React.ReactNode;
        selected?: (option: Option) => React.ReactNode;
        filterIcon?: React.ReactNode;
    };
    header?: React.ReactNode;
    footer?: React.ReactNode;
    clearable?: boolean;
    clearLabel?: string;
    searchable?: boolean;
    searchPlaceholder?: string;
    emptyLabel?: string;
    loading?: boolean;
    loadingLabel?: string;
    virtualScroll?: boolean;
};
export type SelectProps = Fields & State<string> & {
    multiple?: false;
};
export type MultiSelectProps = Fields & State<readonly string[]> & {
    multiple: true;
    toggleAll?: boolean;
    toggleAllLabel?: string;
    removeLabel?: (option: Option) => string;
};
export declare function Select(props: SelectProps | MultiSelectProps): import("react").JSX.Element;
export {};
```
