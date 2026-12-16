# @neural-ui/react/textarea

Published declarations from `dist/textarea.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type TextareaProps = Omit<ComponentPropsWithRef<'textarea'>, 'type' | 'children'> & {
    label: string;
    hint?: string;
    error?: string;
    controlSize?: 'sm' | 'md' | 'lg';
    autoResize?: boolean;
    resizable?: boolean;
};
export declare function Textarea({ label, hint, error, id, className, autoResize, resizable, controlSize, 'aria-describedby': described, ...props }: TextareaProps): import("react").JSX.Element;
```
