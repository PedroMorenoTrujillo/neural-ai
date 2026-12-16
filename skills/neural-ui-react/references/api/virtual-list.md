# VirtualList · React 1.0.0

`import { VirtualList } from "@neural-ui/react/virtual-list";`

## VirtualList

- `items` (required) — `readonly T[]`
- `rowHeight` (required) — `number`
- `getRowHeight` — `((item: T, index: number) => number) | undefined`
- `height` (required) — `number`
- `label` (required) — `string`
- `renderItem` (required) — `(item: T, index: number) => ReactNode`
- `getKey` (required) — `(item: T) => Key`
- `emptyLabel` — `ReactNode`
- `overscan` — `number | undefined`
- `onRangeChange` — `((range: { start: number; end: number; }) => void) | undefined`
