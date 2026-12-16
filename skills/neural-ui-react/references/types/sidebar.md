# @neural-ui/react/sidebar

Published declarations from `dist/sidebar.d.ts`. Import via the public package path.

```ts
import type { DialogProps } from './dialog.js';
export declare function Sidebar({ title, header, ariaLabel, persistent, collapsed, restoreFocus, children, footer, description, closeLabel, open, onOpenChange, initialFocus, className, side, closeOnEscape, hideHeader, }: Pick<DialogProps, 'open' | 'onOpenChange' | 'initialFocus' | 'className' | 'title' | 'description' | 'children' | 'footer' | 'closeLabel'> & {
    header?: React.ReactNode;
    ariaLabel?: string;
    persistent?: boolean;
    collapsed?: boolean;
    restoreFocus?: boolean;
    side?: 'start' | 'end';
    closeOnEscape?: boolean;
    hideHeader?: boolean;
}): import("react").JSX.Element | null;
```
