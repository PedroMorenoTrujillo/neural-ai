# @neural-ui/react/dialog

Published declarations from `dist/dialog.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
export type DialogProps = {
    className?: string;
    placement?: 'center' | 'bottom' | 'start' | 'end';
    initialFocus?: React.RefObject<HTMLElement | null>;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    closeLabel?: string;
    disableClose?: boolean;
    showCloseButton?: boolean;
    restoreFocus?: boolean;
    draggable?: boolean;
    defaultMaximized?: boolean;
    responsive?: boolean;
    maximizable?: boolean;
    resizable?: boolean;
    resizeLabel?: string;
    maximizeLabel?: string;
    restoreLabel?: string;
    layout?: 'auto' | 'viewport';
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
};
export declare function Dialog({ className, placement, open, initialFocus, onOpenChange, title, description, children, footer, closeLabel, disableClose, showCloseButton, restoreFocus, draggable, defaultMaximized, responsive, maximizable, resizable, resizeLabel, maximizeLabel, restoreLabel, layout, size, }: DialogProps): import("react").JSX.Element;
```
