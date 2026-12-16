# @neural-ui/react/toggle-button-group

Published declarations from `dist/toggle-button-group.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function ToggleButtonGroup({ renderItem, label, mode, selectedValues, defaultSelectedValues, onSelectedValuesChange, size, readOnly, disabled, required, deselectable, invalid, items, disabledItems, ...state }: State<string> & {
    items: readonly string[];
    disabledItems?: readonly string[];
    renderItem?: (item: string) => React.ReactNode;
    label: string;
    mode?: 'single' | 'multiple';
    selectedValues?: readonly string[];
    defaultSelectedValues?: readonly string[];
    onSelectedValuesChange?: (values: readonly string[]) => void;
    size?: 'sm' | 'md' | 'lg';
    readOnly?: boolean;
    disabled?: boolean;
    required?: boolean;
    deselectable?: boolean;
    invalid?: boolean;
}): import("react").JSX.Element;
```
