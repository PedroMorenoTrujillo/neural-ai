# @neural-ui/react/menu-button

Published declarations from `dist/menu-button.d.ts`. Import via the public package path.

```ts
import { type MenuProps } from './menu.js';
export declare function MenuButton({ triggerContent, items, label, onClose, onOpenChange, iconOnly, split, splitStyle, showChevron, disabled, ...menuProps }: MenuProps & {
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    splitStyle?: Pick<import('./button.js').ButtonProps, 'size' | 'variant' | 'tone'>;
    iconOnly?: boolean;
    triggerContent?: React.ReactNode;
    showChevron?: boolean;
}): import("react").JSX.Element;
```
