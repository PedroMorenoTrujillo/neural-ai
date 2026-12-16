# @neural-ui/react/dock

Published declarations from `dist/dock.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type DockItem = {
    label: string;
    icon: ReactNode;
    disabled?: boolean;
    hidden?: boolean;
    badge?: ReactNode;
    badgeLabel?: string;
    active?: boolean;
} & ({
    href: string;
} | {
    onSelect: () => void;
});
export declare function Dock({ 'aria-labelledby': labelledBy, label, links, breakpoint, position, vertical, magnify, showLabels, onItemFocus, onItemBlur, onItemClick, }: {
    label: string;
    links: readonly DockItem[];
    'aria-labelledby'?: string;
    breakpoint?: string;
    position?: 'bottom' | 'top' | 'left' | 'right';
    vertical?: boolean;
    magnify?: boolean;
    showLabels?: boolean;
    onItemFocus?: (item: DockItem) => void;
    onItemBlur?: (item: DockItem) => void;
    onItemClick?: (item: DockItem) => void;
}): import("react").JSX.Element;
```
