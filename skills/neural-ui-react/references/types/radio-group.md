# @neural-ui/react/radio-group

Published declarations from `dist/radio-group.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function RadioGroup({ label, readOnly, invalid, direction, name, required, options, ...state }: State<string> & {
    label: string;
    readOnly?: boolean;
    invalid?: boolean;
    direction?: 'row' | 'column';
    name?: string;
    required?: boolean;
    options: readonly {
        value: string;
        label: React.ReactNode;
        disabled?: boolean;
    }[];
}): import("react").JSX.Element;
```
