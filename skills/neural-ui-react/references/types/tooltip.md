# @neural-ui/react/tooltip

Published declarations from `dist/tooltip.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type TooltipProps = {
    label: string;
    icon?: string;
    /** Plain text or non-interactive JSX. Use Popover for interactive content. */
    text: ReactNode;
    onClick?: () => void;
};
export declare function Tooltip({ label, icon, text, onClick }: TooltipProps): import("react").JSX.Element;
```
