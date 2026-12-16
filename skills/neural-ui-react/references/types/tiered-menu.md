# @neural-ui/react/tiered-menu

Published declarations from `dist/tiered-menu.d.ts`. Import via the public package path.

```ts
import { type MenuEntry, type MenuProps } from './menu.js';
export type MenuBranch = {
    label: string;
    href: string;
} | {
    label: string;
    items: readonly MenuBranch[];
};
export declare function TieredMenu({ items, label, emptyLabel, expandedId, onGroupChange, }: {
    items: readonly (MenuBranch | MenuEntry)[];
    label: string;
    emptyLabel?: string;
    expandedId?: MenuProps['expandedId'];
    onGroupChange?: MenuProps['onGroupChange'];
}): import("react").JSX.Element;
```
