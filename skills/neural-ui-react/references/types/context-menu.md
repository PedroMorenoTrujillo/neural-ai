# @neural-ui/react/context-menu

Published declarations from `dist/context-menu.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import { type MenuProps } from './menu.js';
export type ContextMenuProps = MenuProps & {
    children?: (trigger: ReactNode) => ReactNode;
    triggerContent?: ReactNode;
    disabled?: boolean;
};
export declare function ContextMenu({ label, items, children, triggerContent, disabled, onClose, ...menu }: ContextMenuProps): import("react").JSX.Element;
```
