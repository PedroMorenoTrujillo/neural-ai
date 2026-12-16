# Tree · React 1.0.0

`import { Tree } from "@neural-ui/react/tree";`

## Tree

- `label` (required) — `string`
- `indentSize` — `number | undefined`
- `invalidTreeLabel` — `string | undefined`
- `onExpand` — `((node: Branch) => void) | undefined`
- `expandLabel` — `string | undefined`
- `collapseLabel` — `string | undefined`
- `virtualScroll` — `boolean | undefined`
- `itemSize` — `number | undefined`
- `visibleRows` — `number | undefined`
- `onMove` — `((move: TreeMove) => void) | undefined`
- `moveLabel` — `string | undefined`
- `pendingKeys` — `readonly string[] | undefined`
- `failedKeys` — `readonly string[] | undefined`
- `onRetry` — `((node: Branch) => void) | undefined`
- `retryLabel` — `string | undefined`
- `renderNode` — `((node: Branch) => React.ReactNode) | undefined`
- `nodes` (required) — `readonly Branch[]`
- `emptyLabel` — `string | undefined`
- `onSelect` — `((node: Branch) => void) | undefined`
- `selected` — `string | undefined`
- `selectionMode` — `"multiple" | "none" | "single" | "checkbox" | undefined`
- `checked` — `readonly string[] | undefined`
- `onCheckedChange` — `((values: string[]) => void) | undefined`
- `defaultSelected` — `string | undefined`
- `defaultExpanded` — `readonly string[] | undefined`
