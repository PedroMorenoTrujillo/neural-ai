# @neural-ui/react/toolbar

Published declarations from `dist/toolbar.d.ts`. Import via the public package path.

```ts
import { type ButtonVariant } from './button.js';
import type { MenuItem } from './menu.js';
import { type ReactNode } from 'react';
import type { Tone, Size } from './shared.js';
export type ToolbarProps = {
    label: string;
    children?: ReactNode;
    actions?: readonly (MenuItem & {
        variant?: ButtonVariant;
    })[];
    maxVisibleActions?: number;
    moreLabel?: string;
    start?: ReactNode;
    center?: ReactNode;
    end?: ReactNode;
    secondary?: ReactNode;
    tone?: Tone;
    size?: Size;
    variant?: 'ghost' | 'soft' | 'solid';
    density?: 'compact' | 'normal' | 'relaxed';
    bordered?: boolean;
    shadow?: boolean;
    wrap?: boolean;
};
export declare function Toolbar({ start, center, end, secondary, tone, size, variant, density, bordered, shadow, wrap, label, children, actions, maxVisibleActions, moreLabel, }: ToolbarProps): import("react").JSX.Element;
```
