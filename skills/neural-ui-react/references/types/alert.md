# @neural-ui/react/alert

Published declarations from `dist/alert.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
import type { Tone } from './shared.js';
export declare function Alert({ children, tone, title, onDismiss, closeLabel, outline, showIcon, icon, }: {
    children: ReactNode;
    title?: ReactNode;
    tone?: Exclude<Tone, 'brand'>;
    onDismiss?: () => void;
    closeLabel?: string;
    outline?: boolean;
    showIcon?: boolean;
    icon?: ReactNode;
}): import("react").JSX.Element;
```
