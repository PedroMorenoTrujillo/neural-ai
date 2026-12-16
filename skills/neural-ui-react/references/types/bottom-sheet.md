# @neural-ui/react/bottom-sheet

Published declarations from `dist/bottom-sheet.d.ts`. Import via the public package path.

```ts
import type { DialogProps } from './dialog.js';
export declare function BottomSheet({ title, ariaLabel, disableClose, backdrop, restoreFocus, children, description, footer, closeLabel, className, size, open, onOpenChange, initialFocus, }: Omit<DialogProps, 'placement'> & {
    backdrop?: boolean;
    ariaLabel?: string;
}): import("react").JSX.Element;
```
