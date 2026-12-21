# NeuPickList · Vue UI 1.0.0

`import { NeuPickList } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/pick-list) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/pick-list)

## props

- `source` — `readonly T[] | undefined`
- `target` — `readonly T[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | null | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `sourceHeader` — `string | undefined`
- `targetHeader` — `string | undefined`
- `filter` — `boolean | undefined`
- `filterConfig` — `Readonly<NeuOptionFilterConfig<T>> | undefined`
- `sourceFilterValue` — `string | null | undefined`
- `targetFilterValue` — `string | null | undefined`
- `filterPlaceholder` — `string | undefined`
- `sourceFilterLabel` — `string | undefined`
- `targetFilterLabel` — `string | undefined`
- `emptyFilterLabel` — `string | undefined`
- `moveAllScope` — `NeuPickListMoveAllScope | undefined`
- `dragDrop` — `boolean | undefined`
- `sourceSelectionKeys` — `readonly V[] | undefined`
- `targetSelectionKeys` — `readonly V[] | undefined`

## events

- `itemDrop` — `((args_0: NeuPickListDropEvent<T>) => any) | undefined`
- `sourceChange` — `((args_0: T[]) => any) | undefined`
- `targetChange` — `((args_0: T[]) => any) | undefined`
- `sourceSelectionChange` — `((args_0: T[]) => any) | undefined`
- `targetSelectionChange` — `((args_0: T[]) => any) | undefined`
- `sourceFilterChange` — `((args_0: string) => any) | undefined`
- `targetFilterChange` — `((args_0: string) => any) | undefined`
- `itemsChange` — `((args_0: { source: T[]; target: T[]; }) => any) | undefined`

## slots

- `item` — `((props: { item: T; $implicit: T; selected: boolean; location: NeuListLocation; }) => any) | undefined`
