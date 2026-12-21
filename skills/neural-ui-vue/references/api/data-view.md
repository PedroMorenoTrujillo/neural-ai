# NeuDataView · Vue UI 1.0.0

`import { NeuDataView } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/data-view) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/data-view)

## props

- `items` — `readonly unknown[] | undefined`
- `mode` — `NeuDataViewMode | undefined`
- `modes` — `readonly NeuDataViewMode[] | undefined`
- `modeLabels` — `Partial<Record<NeuDataViewMode, string>> | undefined`
- `viewSwitcher` — `boolean | undefined`
- `viewAriaLabel` — `string | undefined`
- `searchable` — `boolean | undefined`
- `searchFields` — `readonly string[] | undefined`
- `searchPlaceholder` — `string | undefined`
- `searchAriaLabel` — `string | undefined`
- `sortOptions` — `readonly NeuDataViewSortOption[] | undefined`
- `sortAriaLabel` — `string | undefined`
- `pagination` — `boolean | undefined`
- `pageSize` — `number | undefined`
- `total` — `number | undefined`
- `currentPage` — `number | undefined`
- `emptyLabel` — `string | undefined`
- `loading` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `previousLabel` — `string | undefined`
- `nextLabel` — `string | undefined`
- `paginationAriaLabel` — `string | undefined`
- `trackBy` — `((index: number, item: unknown) => unknown) | undefined`

## events

- `pageChange` — `((args_0: NeuDataViewPageEvent) => any) | undefined`
- `modeChange` — `((args_0: NeuDataViewMode) => any) | undefined`
- `searchChange` — `((args_0: string) => any) | undefined`
- `sortChange` — `((args_0: string) => any) | undefined`

## slots

- `header` — `((props: {}) => any) | undefined`
- `item` — `((props: { item: unknown; $implicit: unknown; index: number; }) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
