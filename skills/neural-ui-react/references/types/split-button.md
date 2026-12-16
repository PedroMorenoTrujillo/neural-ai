# @neural-ui/react/split-button

Published declarations from `dist/split-button.d.ts`. Import via the public package path.

```ts
import type { MenuItem } from './menu.js';
export declare function SplitButton({ primary, actionsLabel, disabled, loading, size, tone, variant, items, label, }: {
    primary: MenuItem;
    actionsLabel?: string;
    disabled?: boolean;
    loading?: boolean;
    size?: 'md' | 'sm' | 'lg';
    tone?: import('./button.js').ButtonTone;
    variant?: import('./button.js').ButtonVariant;
    items: readonly MenuItem[];
    label: string;
}): import("react").JSX.Element;
```
