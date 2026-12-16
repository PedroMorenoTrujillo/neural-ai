# @neural-ui/react/tag

Published declarations from `dist/tag.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
import type { Tone } from './shared.js';
export declare function Tag({ ariaLabel, children, tone, rounded, solid, icon, }: {
    ariaLabel?: string;
    children: ReactNode;
    icon?: ReactNode;
    tone?: Exclude<Tone, 'brand'>;
    rounded?: boolean;
    solid?: boolean;
}): import("react").JSX.Element;
```
