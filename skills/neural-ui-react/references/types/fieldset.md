# @neural-ui/react/fieldset

Published declarations from `dist/fieldset.d.ts`. Import via the public package path.

```ts
import type { ComponentProps } from 'react';
export declare function Fieldset({ legend, children, className, collapsible, defaultCollapsed, collapsed: value, onCollapsedChange, ...props }: ComponentProps<'fieldset'> & {
    legend: string;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
    collapsed?: boolean;
    onCollapsedChange?: (value: boolean) => void;
}): import("react").JSX.Element;
```
