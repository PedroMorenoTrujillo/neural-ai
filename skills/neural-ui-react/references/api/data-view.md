# DataView · React 1.0.0

`import { DataView } from "@neural-ui/react/data-view";`

## DataView

- `items` (required) — `readonly T[]`
- `getKey` (required) — `(item: T) => Key`
- `renderItem` (required) — `(item: T, mode: DataMode) => ReactNode`
- `label` (required) — `string`
- `viewLabel` — `string | undefined`
- `viewSwitcher` — `boolean | undefined`
- `toolbar` — `ReactNode`
- `search` — `{ placeholder?: string; label: string; value: string; onValueChange: (value: string) => void; } | undefined`
- `sort` — `SelectProps | undefined`
- `footer` — `ReactNode`
- `labels` — `[string, string, (string | undefined)?] | undefined`
- `mode` — `DataMode | undefined`
- `defaultMode` — `DataMode | undefined`
- `onModeChange` — `((mode: DataMode) => void) | undefined`
- `loading` — `boolean | undefined`
- `emptyLabel` — `string | undefined`
- `loadingLabel` — `string | undefined`
- `columns` — `readonly { key: string; label: string; render: (item: T) => ReactNode; }[] | undefined`
