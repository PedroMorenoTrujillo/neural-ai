# @neural-ui/react/tour

Published declarations from `dist/tour.d.ts`. Import via the public package path.

```ts
import { type ReactNode, type RefObject } from 'react';
export type TourStep = {
    title: string;
    text: ReactNode;
    target?: RefObject<HTMLElement | null>;
    action?: {
        label: string;
        run: () => void;
    };
};
export declare function Tour({ label, steps, next, previous, done, closeLabel, step, defaultStep, startStep, onStepChange, onComplete, onDismiss, disabled, }: {
    label: string;
    steps: readonly TourStep[];
    next?: string;
    previous?: string;
    done?: string;
    closeLabel?: string;
    step?: number;
    defaultStep?: number;
    startStep?: number;
    onStepChange?: (step: number) => void;
    onComplete?: () => void;
    onDismiss?: () => void;
    disabled?: boolean;
}): import("react").JSX.Element;
```
