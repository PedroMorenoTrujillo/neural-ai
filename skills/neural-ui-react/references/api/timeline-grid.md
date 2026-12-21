# TimelineGrid · React 1.0.3

`import { TimelineGrid } from "@neural-ui/react/timeline-grid";`

## TimelineGrid

- `label` — `string | undefined`
- `minColumnWidth` — `string | undefined`
- `periods` (required) — `readonly string[]`
- `periodDescriptions` — `readonly string[] | undefined`
- `rows` (required) — `readonly TimelineRow[]`
- `selected` — `string | undefined`
- `onSelect` — `((label: string) => void) | undefined`
- `slot` — `readonly [string, string] | undefined`
- `onSlot` — `((row: string, period: string) => void) | undefined`
- `stickyLabels` — `boolean | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
