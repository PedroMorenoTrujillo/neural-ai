# @neural-ui/react/password

Published declarations from `dist/password.d.ts`. Import via the public package path.

```ts
import type { InputProps } from './input.js';
export declare function Password({ staticLabel, strength, toggleable, showLabel, hideLabel, label, hint, error, id, className, ...props }: Omit<InputProps, 'type' | 'startIcon' | 'endIcon' | 'controlSize'> & {
    toggleable?: boolean;
    strength?: {
        score: 0 | 1 | 2 | 3 | 4;
        label: string;
    };
    showLabel?: string;
    hideLabel?: string;
}): import("react").JSX.Element;
```
