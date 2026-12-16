# @neural-ui/react/input-otp

Published declarations from `dist/input-otp.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export declare function InputOtp({ label, length, onComplete, type, disabled, readOnly, required, id, name, minLength, maxLength, 'aria-invalid': invalid, 'aria-describedby': described, ...state }: State<string> & {
    label: string;
    length?: number;
    type?: 'numeric' | 'alphanumeric';
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    id?: string;
    name?: string;
    minLength?: number;
    maxLength?: number;
    'aria-invalid'?: boolean;
    'aria-describedby'?: string;
    onComplete?: (code: string) => void;
}): import("react").JSX.Element;
```
