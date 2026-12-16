# @neural-ui/react/dashboard-grid

Published declarations from `dist/dashboard-grid.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import type { State } from './shared.js';
export declare function DashboardGrid({ children, columns, widePanel, minWidth, moveLabels, titles, ...state }: State<readonly number[]> & {
    children: ReactNode;
    minWidth?: number;
    columns?: number;
    widePanel?: number;
    moveLabels?: readonly string[];
    titles?: readonly string[];
}): import("react").JSX.Element;
```
