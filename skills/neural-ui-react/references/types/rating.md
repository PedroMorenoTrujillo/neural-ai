# @neural-ui/react/rating

Published declarations from `dist/rating.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type RatingProps = State<number> & {
    label: string;
    id?: string;
    invalid?: boolean;
    describedBy?: string;
    max?: number;
    disabled?: boolean;
    readOnly?: boolean;
    step?: 1 | 0.5;
    required?: boolean;
    name?: string;
    formatValue?: (value: number) => string;
};
export declare function Rating({ label, id, invalid, describedBy, max, disabled, readOnly, step, required, name, formatValue, ...state }: RatingProps): import("react").JSX.Element;
```
