# @neural-ui/react/badge

Published declarations from `dist/badge.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
import type { Tone } from './shared.js';
export declare function Badge({ children, className, tone, pill, dot, outline, size, }: {
    children: ReactNode;
    className?: string;
    tone?: Exclude<Tone, 'brand'>;
    dot?: boolean;
    pill?: boolean;
    outline?: boolean;
    size?: 'sm' | 'md';
}): import("react").JSX.Element;
```
