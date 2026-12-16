# @neural-ui/react/ripple

Published declarations from `dist/ripple.d.ts`. Import via the public package path.

```ts
import type { KeyboardEvent, PointerEvent } from 'react';
/** Spread on a button. The decorative wave does not handle activation or change focus. */
export declare function ripple({ disabled, duration, }?: {
    disabled?: boolean;
    duration?: number;
}): {
    style: {
        position: "relative";
    };
    onPointerDown: (event: PointerEvent<HTMLElement>) => void;
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};
```
