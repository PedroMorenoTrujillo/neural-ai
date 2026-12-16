# @neural-ui/react/mention

Published declarations from `dist/mention.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type MentionProps = State<string> & {
    label: string;
    names: readonly string[];
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
    rows?: number;
    suggestionsLabel?: string;
    onMention?: (name: string) => void;
};
export declare function Mention({ label, names, disabled, readOnly, required, invalid, rows, suggestionsLabel, onMention, ...state }: MentionProps): import("react").JSX.Element;
```
