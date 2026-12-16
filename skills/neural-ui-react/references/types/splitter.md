# @neural-ui/react/splitter

Published declarations from `dist/splitter.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import { type State } from './shared.js';
export declare function Splitter({ first, minSize, maxFirstSize, vertical, second, label, ...state }: State<number> & {
    minSize?: number;
    maxFirstSize?: number;
    vertical?: boolean;
    first: ReactNode;
    second: ReactNode;
    label: string;
}): import("react").JSX.Element;
```
