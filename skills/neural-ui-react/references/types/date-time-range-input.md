# @neural-ui/react/date-time-range-input

Published declarations from `dist/date-time-range-input.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type DateRange = readonly [string, string];
export type DateTimeRangeInputProps = State<DateRange> & {
    label: string;
    step?: number;
    invalid?: boolean;
    floatingLabel?: boolean;
    startLabel: string;
    endLabel: string;
    min?: string;
    max?: string;
    locale?: 'es' | 'en';
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
};
export declare function DateTimeRangeInput({ label, step, invalid, floatingLabel, startLabel, endLabel, min, max, locale: localeProp, required, disabled, readOnly, ...state }: DateTimeRangeInputProps): import("react").JSX.Element;
```
