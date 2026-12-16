# @neural-ui/react/empty-state

Published declarations from `dist/empty-state.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
export declare function EmptyState({ size, tone, density, iconSize, title, description, icon, children, }: {
    size?: 'md' | 'sm' | 'lg';
    tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
    density?: 'normal' | 'compact' | 'relaxed';
    iconSize?: string;
    title: string;
    description?: string;
    icon?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
```
