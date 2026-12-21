# NeuOrderList · Vue UI 1.0.0

`import { NeuOrderList } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/order-list) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/order-list)

## props

- `items` — `readonly T[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | null | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `selectionKeys` — `readonly V[] | undefined`
- `filter` — `boolean | undefined`
- `filterValue` — `string | null | undefined`
- `filterConfig` — `Readonly<NeuOptionFilterConfig<T>> | undefined`
- `filterPlaceholder` — `string | undefined`
- `filterLabel` — `string | undefined`
- `emptyFilterLabel` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `dragDrop` — `boolean | undefined`

## events

- `filterChange` — `((args_0: string) => any) | undefined`
- `selectionChange` — `((args_0: T[]) => any) | undefined`
- `orderChange` — `((args_0: T[]) => any) | undefined`
- `itemDrop` — `((args_0: NeuPickListDropEvent<T>) => any) | undefined`

## slots

- `item` — `((props: { item: T; $implicit: T; index: number; selected: boolean; }) => any) | undefined`
