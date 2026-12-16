# @neural-ui/react/command-palette

Published declarations from `dist/command-palette.d.ts`. Import via the public package path.

```ts
import type { MenuItem } from './menu.js';
export declare function CommandPalette({ label, items, shortcut, closeLabel, locale: localeProp, }: {
    label: string;
    shortcut?: boolean;
    items: readonly (MenuItem & {
        group?: string;
        description?: string;
    })[];
    locale?: 'es' | 'en';
    closeLabel?: string;
}): import("react").JSX.Element;
```
