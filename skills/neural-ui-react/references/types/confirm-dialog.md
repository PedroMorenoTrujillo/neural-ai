# @neural-ui/react/confirm-dialog

Published declarations from `dist/confirm-dialog.d.ts`. Import via the public package path.

```ts
import { type ComponentProps } from 'react';
import type { DialogProps } from './dialog.js';
export declare function ConfirmDialog({ onConfirm, accept, cancel, acceptVariant, className, title, description, children, open, onOpenChange, initialFocus, placement, size, }: Omit<DialogProps, 'footer'> & {
    onConfirm: () => void;
    accept?: string;
    cancel?: string;
    acceptVariant?: 'primary' | 'danger';
}): import("react").JSX.Element;
export type ConfirmationOptions = Omit<ComponentProps<typeof ConfirmDialog>, 'open' | 'onOpenChange' | 'onConfirm'>;
/** Render dialog once. Requests run in order, and unmounting cancels outstanding requests. */
export declare function useConfirmDialog(): {
    confirm: (options: ConfirmationOptions) => Promise<boolean>;
    dialog: import("react").JSX.Element | null;
};
```
