# @neural-ui/react/switch

Published declarations from `dist/switch.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type SwitchProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    label: string;
    hint?: string;
    error?: string;
};
export declare function Switch({ label, hint, error, id, className, 'aria-describedby': described, ...props }: SwitchProps): import("react").JSX.Element;
```
