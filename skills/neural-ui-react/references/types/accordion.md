# @neural-ui/react/accordion

Published declarations from `dist/accordion.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import { type State } from './shared.js';
export declare function Accordion({ items, multiple, bordered, ...state }: State<readonly string[]> & {
    items: readonly {
        id: string;
        title: ReactNode;
        content: ReactNode;
        disabled?: boolean;
    }[];
    multiple?: boolean;
    bordered?: boolean;
}): import("react").JSX.Element;
```
