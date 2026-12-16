# Pagination · React 1.0.0

`import { Pagination } from "@neural-ui/react/pagination";`

## Pagination

- `value` — `number | undefined`
- `defaultValue` — `number | undefined`
- `onValueChange` — `((value: number) => void) | undefined`
- `label` (required) — `string`
- `compact` — `boolean | undefined`
- `visiblePages` — `number | undefined`
- `pages` (required) — `number`
- `pageSize` — `{ label: string; value: number; options: readonly number[]; onChange: (size: number) => void; } | undefined`
- `previous` — `string | undefined`
- `next` — `string | undefined`
