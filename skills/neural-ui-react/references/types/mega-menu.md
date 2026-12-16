# @neural-ui/react/mega-menu

Published declarations from `dist/mega-menu.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
type Base = {
    label: string;
    content?: ReactNode;
    icon?: ReactNode;
    badge?: ReactNode;
    disabled?: boolean;
};
export type MegaMenuLeaf = Base & ({
    href: string;
} | {
    onSelect: () => void;
});
export type MegaMenuGroup = {
    title: string;
    links: readonly MegaMenuLeaf[];
};
export type MegaMenuItem = MegaMenuLeaf | (Base & {
    groups: readonly MegaMenuGroup[];
});
export type MegaMenuProps = {
    start?: ReactNode;
    end?: ReactNode;
    label: string;
    toggleLabel?: string;
    id?: string;
    'aria-labelledby'?: string;
    items?: readonly MegaMenuItem[];
    groups?: readonly MegaMenuGroup[];
    orientation?: 'horizontal' | 'vertical';
    breakpoint?: number;
    scrollHeight?: string;
    disabled?: boolean;
    onItemClick?: (item: MegaMenuItem) => void;
    onMobileActiveChange?: (value: boolean) => void;
};
export declare function MegaMenu({ label, start, end, toggleLabel, id: navId, 'aria-labelledby': labelledBy, items, groups, orientation, breakpoint, scrollHeight, disabled, onItemClick, onMobileActiveChange, }: MegaMenuProps): import("react").JSX.Element;
export {};
```
