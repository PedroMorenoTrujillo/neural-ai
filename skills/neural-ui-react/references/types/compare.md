# @neural-ui/react/compare

Published declarations from `dist/compare.d.ts`. Import via the public package path.

```ts
import { type CSSProperties, type ReactNode } from 'react';
import { CompareHandle, type CompareHandleProps } from './compare-handle.js';
import { CompareIndicator } from './compare-indicator.js';
import { CompareItem } from './compare-item.js';
export type CompareProps = Omit<CompareHandleProps, 'embedded' | 'children'> & {
    before: ReactNode;
    after: ReactNode;
    height?: CSSProperties['height'];
    slideOnHover?: boolean;
    components?: {
        Item?: typeof CompareItem;
        Handle?: typeof CompareHandle;
        Indicator?: typeof CompareIndicator;
    };
    handle?: ReactNode;
    indicator?: ReactNode;
    className?: string;
};
export declare function Compare({ before, after, label, labelledBy, height, min, max, step, orientation, disabled, slideOnHover, components, handle, indicator, className, onValueChangeEnd, ...state }: CompareProps): import("react").JSX.Element;
```
