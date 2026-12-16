# @neural-ui/react/input

Published declarations from `dist/input.d.ts`. Import via the public package path.

```ts
import { type ReactNode, type ComponentPropsWithRef } from 'react';
export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'children'> & {
    label: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    staticLabel?: boolean;
    controlSize?: 'sm' | 'md' | 'lg';
    hint?: string;
    error?: string;
};
export declare function Input({ label, startIcon, endIcon, staticLabel, controlSize, hint, error, id, className, 'aria-describedby': described, ...props }: InputProps): import("react").JSX.Element;
```
