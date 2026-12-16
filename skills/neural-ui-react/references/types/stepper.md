# @neural-ui/react/stepper

Published declarations from `dist/stepper.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function Stepper({ label, steps, completed, disabledSteps, descriptions, renderStep, disabled, linear, ...state }: State<number> & {
    steps: readonly string[];
    completed?: readonly number[];
    disabledSteps?: readonly number[];
    renderStep?: (index: number) => import('react').ReactNode;
    descriptions?: readonly string[];
    disabled?: boolean;
    linear?: boolean;
    label: string;
}): import("react").JSX.Element;
```
