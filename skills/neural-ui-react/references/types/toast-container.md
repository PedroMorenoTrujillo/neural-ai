# @neural-ui/react/toast-container

Published declarations from `dist/toast-container.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type ToastItem = {
    id: string;
    message: ReactNode;
    title?: string;
    tone?: 'neutral' | 'success' | 'danger' | 'warning' | 'info';
    action?: {
        label: string;
        run: () => void;
    };
};
export declare function ToastContainer({ items, onDismiss, timeout, closeLabel, position, }: {
    items: readonly ToastItem[];
    onDismiss: (id: string) => void;
    timeout?: number;
    closeLabel?: string;
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}): import("react").JSX.Element;
```
