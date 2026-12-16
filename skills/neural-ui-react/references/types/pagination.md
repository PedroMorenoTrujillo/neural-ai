# @neural-ui/react/pagination

Published declarations from `dist/pagination.d.ts`. Import via the public package path.

```ts
import { type State } from './shared.js';
export declare function Pagination({ label, compact, visiblePages, pages, previous, next, pageSize, ...state }: State<number> & {
    label: string;
    compact?: boolean;
    visiblePages?: number;
    pages: number;
    pageSize?: {
        label: string;
        value: number;
        options: readonly number[];
        onChange: (size: number) => void;
    };
    previous?: string;
    next?: string;
}): import("react").JSX.Element;
```
