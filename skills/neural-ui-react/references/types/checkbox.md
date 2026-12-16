# @neural-ui/react/checkbox

Published declarations from `dist/checkbox.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    indeterminate?: boolean;
    label: string;
    hint?: string;
    error?: string;
};
export declare function Checkbox({ label, ref, indeterminate, hint, error, id, className, 'aria-describedby': described, ...props }: CheckboxProps): import("react").JSX.Element;
```
