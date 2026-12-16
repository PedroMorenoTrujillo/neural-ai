# @neural-ui/react/compare-handle

Published declarations from `dist/compare-handle.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
import type { ReactNode } from 'react';
export type CompareHandleProps = State<number> & {
    label: string;
    labelledBy?: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    orientation?: 'horizontal' | 'vertical';
    embedded?: boolean;
    children?: ReactNode;
    onValueChangeEnd?: (value: number) => void;
};
export declare function CompareHandle({ label, labelledBy, min, max, step, disabled, orientation, embedded, children, onValueChangeEnd, ...state }: CompareHandleProps): import("react").JSX.Element;
```
