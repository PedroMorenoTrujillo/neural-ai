# @neural-ui/react/nav

Published declarations from `dist/nav.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
type NavBadge = {
    badge?: string | number;
    badgeTone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
};
export type NavLink = NavBadge & {
    /** Identifies what the active link represents. Defaults to a page. */
    currentType?: 'page' | 'location' | 'step';
    external?: boolean;
    href: string;
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
};
export type NavProps = {
    label: string;
    items: readonly NavLink[];
    current?: string;
    groups?: readonly (NavBadge & {
        label: string;
        links: readonly (NavLink | {
            label: string;
            links: readonly NavLink[];
        })[];
        icon?: ReactNode;
    })[];
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    collapsible?: boolean;
    collapseLabel?: string;
    expandLabel?: string;
    brand?: ReactNode;
    brandIcon?: ReactNode;
    footer?: ReactNode;
    trailingItems?: readonly NavLink[];
};
export declare function Nav({ label, items, current, groups, collapsed: controlled, defaultCollapsed, onCollapsedChange, collapsible, collapseLabel, expandLabel, brand, brandIcon, footer, trailingItems, }: NavProps): import("react").JSX.Element;
export {};
```
