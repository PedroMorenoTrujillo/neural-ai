# PickList · React 1.0.0

`import { PickList } from "@neural-ui/react/pick-list";`

## PickList

- `value` — `readonly string[] | undefined`
- `defaultValue` — `readonly string[] | undefined`
- `onValueChange` — `((value: readonly string[]) => void) | undefined`
- `options` (required) — `readonly string[]`
- `renderItem` — `((item: string) => React.ReactNode) | undefined`
- `labels` (required) — `[string, string]`
- `locked` — `readonly string[] | undefined`
- `filter` — `boolean | undefined`
- `filterLabels` — `[(string | undefined)?, (string | undefined)?] | undefined`
- `defaultFilterValues` — `[string, string] | undefined`
- `filterPlaceholder` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `moveAllScope` — `"visible" | "all" | undefined`
- `dragDrop` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `up` — `string | undefined`
- `down` — `string | undefined`
- `transferLabels` — `[string, string, string, string] | undefined`
- `onItemsChange` — `((lists: { source: readonly string[]; target: readonly string[]; }) => void) | undefined`
