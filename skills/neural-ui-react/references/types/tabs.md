# @neural-ui/react/tabs

Published declarations from `dist/tabs.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import { type State } from './shared.js';
import { TabPanel } from './tab-panel.js';
export declare function Tabs({ label, items, flush, panel: Panel, activation, ...state }: State<string> & {
    label: string;
    panel?: typeof TabPanel;
    flush?: boolean;
    activation?: 'manual' | 'automatic';
    items: readonly {
        id: string;
        label: ReactNode;
        disabled?: boolean;
        badge?: ReactNode;
        content: ReactNode;
    }[];
}): import("react").JSX.Element;
```
