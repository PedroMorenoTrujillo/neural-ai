# @neural-ui/react/input-mask

Published declarations from `dist/input-mask.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export declare function formatMask(mask: string, raw: string): string;
export type InputMaskProps = State<string> & {
    label: string;
    mask: string;
    placeholder?: string;
    hint?: string;
    id?: string;
    minLength?: number;
    maxLength?: number;
    error?: string;
    'aria-invalid'?: boolean;
    name?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
};
export declare function InputMask({ label, mask, placeholder, hint, id: inputId, minLength, maxLength, error, 'aria-invalid': invalid, name, disabled, readOnly, required, ...state }: InputMaskProps): import("react").JSX.Element;
```
