# @neural-ui/react/key-filter

Published declarations from `dist/key-filter.d.ts`. Import via the public package path.

```ts
import { type ChangeEvent, type CompositionEvent } from 'react';
declare const patterns: {
    pint: RegExp;
    int: RegExp;
    pnum: RegExp;
    num: RegExp;
    money: RegExp;
    hex: RegExp;
    email: RegExp;
    alpha: RegExp;
    alphanum: RegExp;
};
export type KeyFilterPattern = keyof typeof patterns | RegExp;
export declare function matchesKeyFilter(text: string, pattern: KeyFilterPattern): boolean;
type Field = HTMLInputElement | HTMLTextAreaElement;
/** Controlled input bindings. Defer validation while an IME owns the text. */
export declare function useKeyFilter({ value, onValueChange, pattern, validateOnly, }: {
    value: string;
    onValueChange: (value: string) => void;
    pattern: KeyFilterPattern;
    validateOnly?: boolean;
}): {
    valid: boolean;
    inputProps: {
        value: string;
        onCompositionStart: (e: CompositionEvent<Field>) => void;
        onCompositionEnd: (e: CompositionEvent<Field>) => void;
        onChange: (e: ChangeEvent<Field>) => void;
    };
};
export {};
```
