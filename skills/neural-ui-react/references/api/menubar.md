# Menubar · React 1.0.0

`import { Menubar } from "@neural-ui/react/menubar";`

## Menubar

- `label` (required) — `string`
- `context` — `boolean | undefined`
- `emptyLabel` — `string | undefined`
- `items` (required) — `readonly import("./menu.js").MenuEntry[]`
- `tiered` — `boolean | undefined`
- `split` — `boolean | undefined`
- `expandedId` — `string | null | undefined`
- `defaultExpandedPath` — `readonly string[] | undefined`
- `onGroupChange` — `((id?: string) => void) | undefined`
- `onClose` — `(() => void) | undefined`
