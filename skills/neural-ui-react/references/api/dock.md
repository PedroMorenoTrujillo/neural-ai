# Dock · React 1.0.0

`import { Dock } from "@neural-ui/react/dock";`

## Dock

- `label` (required) — `string`
- `links` (required) — `readonly DockItem[]`
- `aria-labelledby` — `string | undefined`
- `breakpoint` — `string | undefined`
- `position` — `"bottom" | "top" | "left" | "right" | undefined`
- `vertical` — `boolean | undefined`
- `magnify` — `boolean | undefined`
- `showLabels` — `boolean | undefined`
- `onItemFocus` — `((item: DockItem) => void) | undefined`
- `onItemBlur` — `((item: DockItem) => void) | undefined`
- `onItemClick` — `((item: DockItem) => void) | undefined`
