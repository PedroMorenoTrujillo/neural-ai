# @neural-ui/react/input-tags

Published declarations from `dist/input-tags.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export type InputTagsProps = State<readonly string[]> & {
    label: string;
    inputId?: string;
    name?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    tabIndex?: number;
    ariaLabel?: string;
    describedBy?: string;
    labelledBy?: string;
    ariaRequired?: boolean;
    required?: boolean;
    invalid?: boolean;
    allowDuplicates?: boolean;
    addOnBlur?: boolean;
    autoOptionFocus?: boolean;
    completeOnFocus?: boolean;
    focusOnHover?: boolean;
    loading?: boolean;
    minLength?: number;
    maxLength?: number;
    minQueryLength?: number;
    delay?: number;
    scrollHeight?: string;
    title?: string;
    variant?: 'outline' | 'solid';
    fluid?: boolean;
    size?: 'sm' | 'md' | 'lg';
    placeholder?: string;
    removeLabel?: string;
    suggestions?: readonly string[];
    groupBy?: (item: string) => string;
    hint?: string;
    emptyLabel?: string;
    slots?: {
        header?: React.ReactNode;
        footer?: React.ReactNode;
        item?: (item: string) => React.ReactNode;
        option?: (item: string) => React.ReactNode;
        group?: (name: string) => React.ReactNode;
        removeIcon?: React.ReactNode;
    };
    disabled?: boolean;
    readOnly?: boolean;
    maxTags?: number;
    onPasteResult?: (result: {
        added: string[];
        skipped: string[];
    }) => void;
};
export declare function InputTags({ label, inputId, name, autoComplete, autoFocus, tabIndex, ariaLabel, describedBy, labelledBy, ariaRequired, required, invalid, allowDuplicates, addOnBlur, autoOptionFocus, completeOnFocus, focusOnHover, loading, minLength, maxLength, minQueryLength, delay, scrollHeight, title, variant, fluid, size, placeholder, removeLabel, slots, suggestions, groupBy, hint, emptyLabel, disabled, readOnly, maxTags, onPasteResult, ...state }: InputTagsProps): import("react").JSX.Element;
```
