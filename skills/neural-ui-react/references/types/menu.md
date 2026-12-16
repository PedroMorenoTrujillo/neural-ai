# @neural-ui/react/menu

Published declarations from `dist/menu.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
type Base = {
    id: string;
    label: string;
    disabled?: boolean;
    icon?: ReactNode;
    content?: ReactNode;
    trailing?: ReactNode;
    shortcut?: string;
    badge?: string | number;
    separatorBefore?: boolean;
};
export type MenuItem = Base & {
    onSelect: () => void;
};
export type MenuEntry = MenuItem | (Base & {
    items: readonly MenuEntry[];
}) | (Base & {
    href: string;
});
export type MenuProps = {
    context?: boolean;
    emptyLabel?: string;
    label: string;
    items: readonly MenuEntry[];
    horizontal?: boolean;
    tiered?: boolean;
    split?: boolean;
    expandedId?: string | null;
    defaultExpandedPath?: readonly string[];
    onGroupChange?: (id?: string) => void;
    onClose?: () => void;
};
export declare function Menu(props: MenuProps): import("react").JSX.Element;
export {};
```
