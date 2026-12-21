# TreeTable · React 1.0.3

`import { TreeTable } from "@neural-ui/react/tree-table";`

## TreeTable

- `toolbar` — `ReactNode | ((visibleRows: readonly TreeRow[]) => ReactNode)`
- `searchable` — `boolean | undefined`
- `searchLabel` — `string | undefined`
- `filterable` — `boolean | undefined`
- `filterLabel` — `string | undefined`
- `sortable` — `boolean | undefined`
- `selectable` — `boolean | undefined`
- `selectionMode` — `"none" | "single" | "checkbox" | undefined`
- `checked` — `readonly string[] | undefined`
- `defaultChecked` — `readonly string[] | undefined`
- `onCheckedChange` — `((keys: readonly string[]) => void) | undefined`
- `selectionLabel` — `string | undefined`
- `selectAllLabel` — `string | undefined`
- `selected` — `string | undefined`
- `defaultSelected` — `string | undefined`
- `onSelectedChange` — `((value: string) => void) | undefined`
- `loading` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `error` — `string | undefined`
- `virtualRowHeight` — `number | undefined`
- `expandedKeys` — `string[] | undefined`
- `defaultExpandedKeys` — `string[] | undefined`
- `onExpandedChange` — `((keys: string[]) => void) | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `borders` — `"none" | "rows" | "cells" | undefined`
- `striped` — `boolean | undefined`
- `stickyHeader` — `boolean | undefined`
- `responsive` — `"stacked" | "contained-scroll" | undefined`
- `indentSize` — `number | undefined`
- `rows` (required) — `readonly TreeRow[]`
- `dataMode` — `"client" | "server" | undefined`
- `onQueryChange` — `((query: TreeTableQuery) => void) | undefined`
- `caption` (required) — `string`
- `headers` (required) — `[string, string]`
