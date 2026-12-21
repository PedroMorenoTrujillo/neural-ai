# NeuVirtualList · Vue UI 1.0.0

`import { NeuVirtualList } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/virtual-list) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/virtual-list)

## props

- `items` — `readonly T[] | undefined`
- `itemSize` — `number | undefined`
- `visibleRows` — `number | undefined`
- `itemKey` (required) — `(item: T) => K`
- `emptyLabel` — `string | undefined`
- `variableHeight` — `boolean | undefined`

## events

- `rangeChange` — `((args_0: NeuVirtualListRange) => any) | undefined`

## slots

- `item` — `((props: { $implicit: T; item: T; index: number; key: K; }) => any) | undefined`
