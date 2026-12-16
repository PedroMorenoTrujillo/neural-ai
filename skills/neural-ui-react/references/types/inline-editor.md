# @neural-ui/react/inline-editor

Published declarations from `dist/inline-editor.d.ts`. Import via the public package path.

```ts
import { type Option } from './select.js';
import { type State } from './shared.js';
export declare function InlineEditor({ label, save, cancel, type, options, multiline, disabled, readOnly, required, invalid, startInEdit, placeholder, emptyLabel, editLabel, saveOnBlur, size, 'aria-describedby': described, ...state }: State<string> & {
    label: string;
    save?: string;
    cancel?: string;
    type?: 'text' | 'textarea' | 'date' | 'number' | 'select';
    options?: readonly Option[];
    multiline?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
    startInEdit?: boolean;
    placeholder?: string;
    emptyLabel?: string;
    editLabel?: string;
    saveOnBlur?: boolean;
    size?: 'sm' | 'md' | 'lg';
    'aria-describedby'?: string;
}): import("react").JSX.Element;
```
