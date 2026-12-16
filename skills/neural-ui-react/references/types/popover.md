# @neural-ui/react/popover

Published declarations from `dist/popover.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export declare function Popover({ label, triggerContent, escapeClipping, onOpenChange, children, openOnFocus, confirmation, }: {
    label: string;
    triggerContent?: ReactNode;
    escapeClipping?: boolean;
    onOpenChange?: (open: boolean) => void;
    openOnFocus?: boolean;
    confirmation?: boolean;
    children: (close: () => void) => ReactNode;
}): import("react").JSX.Element;
```
