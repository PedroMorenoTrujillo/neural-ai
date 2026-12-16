# @neural-ui/react/scroll-top

Published declarations from `dist/scroll-top.d.ts`. Import via the public package path.

```ts
import { type RefObject } from 'react';
export declare function ScrollTop({ iconContent, label, icon, target, container, threshold, behavior, disabled, onReturn, }: {
    label: string;
    iconContent?: React.ReactNode;
    icon?: string;
    target?: string;
    container?: RefObject<HTMLElement | null>;
    threshold?: number;
    behavior?: ScrollBehavior;
    disabled?: boolean;
    onReturn?: () => void;
}): import("react").JSX.Element | null;
```
