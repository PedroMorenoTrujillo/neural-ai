# FilterBar · React 1.0.0

`import { FilterBar } from "@neural-ui/react/filter-bar";`

## FilterBar

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `clearable` — `boolean | undefined`
- `label` (required) — `string`
- `searchable` — `boolean | undefined`
- `onClear` — `(() => void) | undefined`
- `clear` — `string | undefined`
- `filters` — `readonly { label: string; active: boolean; onChange: (active: boolean) => void; }[] | undefined`
