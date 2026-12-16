# @neural-ui/react/knob

Published declarations from `dist/knob.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function Knob({ label, readOnly, invalid, id, name, ariaLabel, describedBy, required, size, showValue, min, max, step, disabled, ...state }: State<number> & {
    label: string;
    readOnly?: boolean;
    invalid?: boolean;
    id?: string;
    name?: string;
    ariaLabel?: string;
    describedBy?: string;
    required?: boolean;
    size?: number;
    showValue?: boolean;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
}): import("react").JSX.Element;
```
