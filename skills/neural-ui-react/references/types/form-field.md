# @neural-ui/react/form-field

Published declarations from `dist/form-field.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export declare function FormField({ id: base, forId, size, label, error, hint, children, prefix, suffix, }: {
    id?: string;
    forId?: string;
    size?: 'md' | 'sm' | 'lg';
    label: string;
    prefix?: ReactNode;
    suffix?: ReactNode;
    error?: string;
    hint?: string;
    children: (attrs: {
        id: string;
        'aria-describedby'?: string;
        'aria-invalid'?: boolean;
    }) => ReactNode;
}): import("react").JSX.Element;
```
