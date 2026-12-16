# @neural-ui/react/scroll-area

Published declarations from `dist/scroll-area.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type ScrollAreaProps = ComponentPropsWithRef<'div'> & {
    label: string;
    height?: number | string;
    maxWidth?: string;
    variant?: 'auto' | 'always' | 'hidden' | 'hover' | 'scroll';
    enhanced?: boolean;
    scrollStep?: number;
    masked?: boolean;
    axis?: 'both' | 'x' | 'y';
};
export declare function ScrollArea({ children, label, height, maxWidth, variant, enhanced, scrollStep, onKeyDown, onScroll, masked, axis, style, className, ...props }: ScrollAreaProps): import("react").JSX.Element;
```
