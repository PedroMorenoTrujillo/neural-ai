# OrderList · React 1.0.3

`import { OrderList } from "@neural-ui/react/order-list";`

## OrderList

- `value` — `readonly string[] | undefined`
- `defaultValue` — `readonly string[] | undefined`
- `onValueChange` — `((value: readonly string[]) => void) | undefined`
- `renderItem` — `((item: string) => React.ReactNode) | undefined`
- `label` (required) — `string`
- `up` — `string | undefined`
- `down` — `string | undefined`
- `locked` — `readonly string[] | undefined`
- `selection` — `readonly string[] | undefined`
- `defaultSelection` — `readonly string[] | undefined`
- `onSelectionChange` — `((value: readonly string[]) => void) | undefined`
- `filter` — `boolean | undefined`
- `filterValue` — `string | undefined`
- `onFilterChange` — `((value: string) => void) | undefined`
- `filterLabel` — `string | undefined`
- `defaultFilterValue` — `string | undefined`
- `filterPlaceholder` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `dragDrop` — `boolean | undefined`
- `disabled` — `boolean | undefined`
