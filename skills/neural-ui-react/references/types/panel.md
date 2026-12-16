# @neural-ui/react/panel

Published declarations from `dist/panel.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import type { State } from './shared.js';
export declare function Panel({ collapsible, title, children, expand, collapse, ...state }: State<boolean> & {
    collapsible?: boolean;
    title: string;
    children: ReactNode;
    expand?: string;
    collapse?: string;
}): import("react").JSX.Element;
```
