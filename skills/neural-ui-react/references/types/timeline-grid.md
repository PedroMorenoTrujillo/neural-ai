# @neural-ui/react/timeline-grid

Published declarations from `dist/timeline-grid.d.ts`. Import via the public package path.

```ts
import type { Tone } from './shared.js';
export type TimelineActivity = {
    label: string;
    subtitle?: string;
    meta?: string;
    start: number;
    end: number;
    tone?: Tone;
};
export type TimelineRow = {
    label: string;
    description?: string;
} & (TimelineActivity | {
    activities: readonly TimelineActivity[];
});
export type TimelineGridProps = {
    label?: string;
    minColumnWidth?: string;
    periods: readonly string[];
    periodDescriptions?: readonly string[];
    rows: readonly TimelineRow[];
    selected?: string;
    onSelect?: (label: string) => void;
    slot?: readonly [string, string];
    onSlot?: (row: string, period: string) => void;
    stickyLabels?: boolean;
    density?: 'normal' | 'compact' | 'relaxed';
};
export declare function TimelineGrid({ minColumnWidth, periods, periodDescriptions, rows, label, selected, onSelect, slot, onSlot, stickyLabels, density, }: TimelineGridProps): import("react").JSX.Element;
```
