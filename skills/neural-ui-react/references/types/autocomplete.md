# @neural-ui/react/autocomplete

Published declarations from `dist/autocomplete.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export type AutocompleteProps = State<string> & Omit<React.ComponentPropsWithRef<'input'>, 'value' | 'defaultValue' | 'type' | 'list' | 'children' | 'onSelect' | 'size'> & {
    suggestions: readonly string[];
    groupBy?: (item: string) => string;
    loading?: boolean;
    loadingLabel?: string;
    label: string;
    emptyLabel?: string;
    clearable?: boolean;
    clearLabel?: string;
    staticLabel?: boolean;
    dropdown?: boolean;
    virtualScroll?: boolean;
    slots?: {
        clearIcon?: React.ReactNode;
        dropdownIcon?: React.ReactNode;
        loadingIcon?: React.ReactNode;
        group?: (name: string) => React.ReactNode;
        option?: (item: string) => React.ReactNode;
        loader?: React.ReactNode;
        empty?: React.ReactNode;
    };
    header?: React.ReactNode;
    footer?: React.ReactNode;
    dropdownLabel?: string;
    hint?: string;
    error?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outline' | 'solid';
    fluid?: boolean;
    type?: 'text' | 'search' | 'email' | 'tel' | 'url';
    inputSize?: number;
    delay?: number;
    minQueryLength?: number;
    autoHighlight?: boolean;
    autoOptionFocus?: boolean;
    completeOnFocus?: boolean;
    dropdownMode?: 'blank' | 'current';
    focusOnHover?: boolean;
    selectOnFocus?: boolean;
    showEmptyMessage?: boolean;
    allowFreeText?: boolean;
    searchMessage?: string;
    selectionMessage?: string;
    emptySelectionMessage?: string;
    listLabel?: string;
    dataFirst?: number;
    totalItems?: number;
    virtualScrollItemSize?: number;
    virtualScrollVisibleItems?: number;
    virtualScrollBuffer?: number;
    scrollHeight?: string;
    onLoadMore?: () => void;
    onSelect?: (suggestion: string) => void;
};
export declare function Autocomplete({ suggestions, groupBy, loading, loadingLabel, label, emptyLabel, dropdownLabel, clearLabel, clearable, dropdown, staticLabel, virtualScroll, slots, header, footer, hint, error, value, defaultValue, onValueChange, size, variant, fluid, type, inputSize, delay, minQueryLength, autoHighlight, autoOptionFocus, completeOnFocus, dropdownMode, focusOnHover, selectOnFocus, showEmptyMessage, allowFreeText, searchMessage, selectionMessage, emptySelectionMessage, listLabel, dataFirst, totalItems, virtualScrollItemSize, virtualScrollVisibleItems, virtualScrollBuffer, scrollHeight, onLoadMore, onSelect, disabled, readOnly, id, onChange, onKeyDown, onFocus, onBlur, className, ...input }: AutocompleteProps): import("react").JSX.Element;
```
