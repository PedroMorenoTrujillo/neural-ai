# @neural-ui/react/filter-bar

Published declarations from `dist/filter-bar.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function FilterBar({ label, clearable, searchable, onClear, clear, filters, ...state }: State<string> & {
    clearable?: boolean;
    label: string;
    searchable?: boolean;
    onClear?: () => void;
    clear?: string;
    filters?: readonly {
        label: string;
        active: boolean;
        onChange: (active: boolean) => void;
    }[];
}): import("react").JSX.Element;
```
