# @neural-ui/react/speed-dial

Published declarations from `dist/speed-dial.d.ts`. Import via the public package path.

```ts
import type { MenuItem } from './menu.js';
export type SpeedDialProps = {
    triggerIcon?: React.ReactNode;
    items: readonly MenuItem[];
    label: string;
    triggerId?: string;
    describedBy?: string;
    labelledBy?: string;
    tabIndex?: number;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    direction?: 'up' | 'down' | 'left' | 'right' | 'up-left' | 'up-right' | 'down-left' | 'down-right';
    type?: 'linear' | 'circle' | 'semi-circle' | 'quarter-circle';
    radius?: number;
    mask?: boolean;
    disabled?: boolean;
    hideOnClickOutside?: boolean;
    animation?: boolean;
};
export declare function SpeedDial({ triggerIcon, items, label, triggerId, describedBy, labelledBy, tabIndex, open: controlled, defaultOpen, onOpenChange, direction, type, radius, mask, disabled, hideOnClickOutside, animation, }: SpeedDialProps): import("react").JSX.Element;
```
