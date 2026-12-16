# @neural-ui/react/cascade-select

Published declarations from `dist/cascade-select.d.ts`. Import via the public package path.

```ts
import type { Option } from './select.js';
import type { State } from './shared.js';
export type CascadeSelectProps = State<readonly [string, string]> & {
    groups: readonly (Option & {
        options: readonly Option[];
    })[];
    labels: [string, string];
    breadcrumbLabel?: string;
    rootLabel?: string;
    required?: boolean;
    invalid?: boolean;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    readOnly?: boolean;
    backLabel?: string;
    clearable?: boolean;
    clearLabel?: string;
    emptyLabel?: string;
    slots?: {
        option?: (item: Option) => React.ReactNode;
        selected?: (item: Option, group: Option) => React.ReactNode;
        header?: React.ReactNode;
        footer?: React.ReactNode;
        empty?: React.ReactNode;
    };
};
export declare function CascadeSelect({ slots, groups, breadcrumbLabel, rootLabel, required, invalid, labels, label, placeholder, disabled, readOnly, backLabel, clearable, clearLabel, emptyLabel, ...state }: CascadeSelectProps): import("react").JSX.Element;
```
