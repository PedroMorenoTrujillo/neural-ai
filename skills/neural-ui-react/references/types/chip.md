# @neural-ui/react/chip

Published declarations from `dist/chip.d.ts`. Import via the public package path.

```ts
import type { ReactNode, KeyboardEventHandler } from 'react';
import { type Tone } from './shared.js';
export type ChipProps = {
    children: ReactNode;
    tone?: Tone;
    disabled?: boolean;
    size?: 'sm' | 'md';
    selected?: boolean;
    defaultSelected?: boolean;
    onSelectedChange?: (value: boolean) => void;
    selectable?: boolean;
    onRemove?: () => void;
    onRemoveKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    removeLabel?: string;
};
export declare function Chip({ children, tone, size, disabled, selected, defaultSelected, onSelectedChange, selectable, onRemove, onRemoveKeyDown, removeLabel, }: ChipProps): import("react").JSX.Element;
```
