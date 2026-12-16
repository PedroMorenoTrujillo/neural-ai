# @neural-ui/react/drag-drop

Published declarations from `dist/drag-drop.d.ts`. Import via the public package path.

```ts
import { type DragEvent } from 'react';
export declare function neuReorder<T>(items: readonly T[], from: number, to: number): readonly T[];
export declare function neuTransfer<T>(source: readonly T[], target: readonly T[], from: number, to: number): {
    item: NonNullable<T>;
    source: T[];
    target: T[];
} | null;
/** Each hook instance is an independent group. Use buttons for built-in touch and keyboard activation. */
export declare function useDragDrop<T, Target>({ onDrop, disabled, accept, effect, }: {
    onDrop: (item: T, target: Target) => void;
    disabled?: boolean;
    accept?: (item: T, target: Target) => boolean;
    effect?: 'move' | 'copy';
}): {
    active: T | undefined;
    cancel: () => void;
    sourceProps: (item: T) => {
        draggable: boolean;
        disabled: boolean;
        'aria-pressed': boolean;
        onClick: () => void;
        onDragStart: (event: DragEvent<HTMLElement>) => void;
        onDragEnd: () => void;
    };
    targetProps: (target: Target) => {
        'aria-disabled': boolean;
        onClick: () => void;
        onDragOver: (event: DragEvent<HTMLElement>) => void;
        onDrop: (event: DragEvent<HTMLElement>) => void;
    };
};
```
