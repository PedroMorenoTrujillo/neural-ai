# @neural-ui/react/radio

Published declarations from `dist/radio.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type RadioProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    label: React.ReactNode;
    hint?: string;
    error?: string;
};
export declare function Radio({ label, hint, error, id, className, 'aria-describedby': described, ...props }: RadioProps): import("react").JSX.Element;
```
