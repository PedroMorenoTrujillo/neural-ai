# @neural-ui/react/json-editor

Published declarations from `dist/json-editor.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type JsonEditorProps = State<string> & {
    label: string;
    rows?: number;
    readOnly?: boolean;
    error?: string;
    formatLabel?: string;
    applyLabel?: string;
    cancelLabel?: string;
    documentLabel?: string;
    upLabel?: string;
    validate?: (document: unknown) => string | null;
    onCommit?: (document: unknown) => void;
};
export declare function JsonEditor({ label, rows, readOnly, error, formatLabel, applyLabel, cancelLabel, documentLabel, upLabel, validate, onCommit, ...state }: JsonEditorProps): import("react").JSX.Element;
```
