# @neural-ui/react/carousel

Published declarations from `dist/carousel.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
import { type State } from './shared.js';
export declare function Carousel({ slides, header, footer, label, numVisible, numScroll, indicatorLabel, responsive, previous, next, vertical, verticalViewPortHeight, circular, showIndicators, showNavigators, autoplayInterval, emptyLabel, pauseLabel, playLabel, ...state }: State<number> & {
    header?: ReactNode;
    footer?: ReactNode;
    slides: readonly ReactNode[];
    numVisible?: number;
    numScroll?: number;
    indicatorLabel?: string;
    responsive?: boolean;
    label: string;
    previous?: string;
    next?: string;
    vertical?: boolean;
    verticalViewPortHeight?: string | number;
    circular?: boolean;
    showIndicators?: boolean;
    showNavigators?: boolean;
    autoplayInterval?: number;
    emptyLabel?: string;
    pauseLabel?: string;
    playLabel?: string;
}): import("react").JSX.Element;
```
