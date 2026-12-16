# @neural-ui/react/number-input

Published declarations from `dist/number-input.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type NumberInputProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    label: string;
    staticLabel?: boolean;
    controlSize?: 'sm' | 'md' | 'lg';
    layout?: 'stacked' | 'horizontal' | 'vertical';
    formatValue?: (value: number) => string;
    hint?: string;
    error?: string;
    increaseLabel?: string;
    decreaseLabel?: string;
    onCommit?: (value: number | null) => void;
};
export declare function NumberInput({ label, staticLabel, controlSize, layout, hint, error, id, className, onCommit, formatValue, increaseLabel, decreaseLabel, ...props }: NumberInputProps): import("react").JSX.Element;
```
